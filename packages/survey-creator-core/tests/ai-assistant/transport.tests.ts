import { parseSSE, parseSSEFrame } from "../../src/ai-assistant/transport/sse-parser";
import { AIStepClient } from "../../src/ai-assistant/transport/step-client";
import { AIAgentLoop, AIConversation, IAIToolExecutor } from "../../src/ai-assistant/transport/agent-loop";
import { AIStepRequest, AIStreamEvent, AIToolCall, AIToolResult } from "../../src/ai-assistant/protocol/types";

const enc = new TextEncoder();
function frame(e: any): string {
  const { type, ...rest } = e;
  return "event: " + type + "\ndata: " + JSON.stringify(rest) + "\n\n";
}
function streamOf(chunks: Array<Uint8Array>): ReadableStream<Uint8Array> {
  return new ReadableStream({
    start(controller) {
      chunks.forEach(c => controller.enqueue(c));
      controller.close();
    }
  });
}
function sseResponse(events: Array<any>): any {
  return { ok: true, status: 200, body: streamOf([enc.encode(events.map(frame).join(""))]), json: async () => ({}) };
}
const assistant = (calls: Array<AIToolCall>, sig = "sig") => ({ type: "assistant", message: { role: "assistant", toolCalls: calls, sig: sig } });
const done = { type: "done", stepsLeft: 5 };

// a fake server: one array of events per step; records the requests
function fakeFetch(steps: Array<Array<any> | ((req: AIStepRequest) => any)>) {
  const requests: Array<{ body: AIStepRequest, headers: any, signal: AbortSignal }> = [];
  const fetchFunc = async (url: string, init: any) => {
    const body = JSON.parse(init.body);
    requests.push({ body: body, headers: init.headers, signal: init.signal });
    const step = steps[requests.length - 1];
    if (typeof step === "function") return step(body);
    return sseResponse(step || []);
  };
  return { fetchFunc, requests };
}
function fakeExecutor(results: { [name: string]: (call: AIToolCall, attempt: number) => AIToolResult }): IAIToolExecutor & { calls: Array<AIToolCall> } {
  const calls: Array<AIToolCall> = [];
  return {
    calls,
    isWrite: (name: string) => name === "set_property",
    execute: async (call, ctx) => { calls.push(call); return results[call.name](call, ctx.attempt); },
  };
}
const validation = (ok: boolean) => ({ ok: ok, stage: "lint", findings: ok ? [] : [{ severity: "error", code: "x", message: "bad" }], attempt: 0, attemptsLeft: 0 });
function createLoop(fetchFunc: any, executor: IAIToolExecutor, fixAttempts = 1, getHeaders?: any) {
  const statuses: Array<string> = [];
  const loop = new AIAgentLoop({
    serviceUrl: "http://x/ai", client: new AIStepClient("http://x/ai", fetchFunc), executor,
    getFixAttempts: () => fixAttempts, versions: { creator: "3.2.8", bundle: "b" }, onStatus: s => statuses.push(s.phase), getHeaders,
  });
  return { loop, statuses };
}
const locale = { ui: "en", editing: "" };

// a value with 2- and 3-byte UTF-8 characters, built from char codes (the linter allows only ASCII literals)
const multiByteValue = "{" + String.fromCharCode(0x432, 0x43e, 0x437, 0x440, 0x430, 0x441, 0x442) + "} >= 18 " + String.fromCharCode(0x2713);

describe("AI transport: SSE parser (PROTOCOL sec. 2.2)", () => {
  const events = [
    { type: "status", phase: "thinking" },
    { type: "tool_call", call: { id: "1", name: "set_property", args: { value: multiByteValue } } },
    assistant([{ id: "1", name: "set_property", args: {} }]),
    done,
  ];
  const text = ": comment\n\n" + events.map(frame).join("") + "event: future_event\ndata: {\"x\":1}\n\n";
  test("a stream split at every byte offset yields the same events (UTF-8 included)", async () => {
    const bytes = enc.encode(text);
    const expected: Array<AIStreamEvent> = [];
    await parseSSE(streamOf([bytes]), e => expected.push(e));
    expect(expected.map(e => e.type)).toEqual(["status", "tool_call", "assistant", "done"]);
    expect((<any>expected[1]).call.args.value).toBe(multiByteValue);
    for (let i = 1; i < bytes.length; i++) {
      const got: Array<AIStreamEvent> = [];
      await parseSSE(streamOf([bytes.slice(0, i), bytes.slice(i)]), e => got.push(e));
      expect(got).toEqual(expected);
    }
  });
  test("CRLF frames, unknown events and fields are ignored safely", () => {
    expect(parseSSEFrame("event: done\r\ndata: {\"stepsLeft\":1,\"extra\":true}")).toEqual({ type: "done", stepsLeft: 1, extra: true });
    expect(parseSSEFrame("event: unknown\ndata: {}")).toBeUndefined();
    expect(parseSSEFrame("event: done\ndata: not json")).toBeUndefined();
  });
});

describe("AI transport: agent loop (PROTOCOL sec. 2.2 client loop rule, sec. 7.3)", () => {
  test("two steps (read, then write) end in a proposal; step 2 carries the signed turn untouched and the tool result", async () => {
    const getCall = { id: "c1", name: "get_element", args: { address: { kind: "element", name: "age" } } };
    const setCall = { id: "c2", name: "set_property", args: { address: { kind: "element", name: "q" }, property: "visibleIf", value: "{age} >= 18" } };
    const { fetchFunc, requests } = fakeFetch([
      [{ type: "tool_call", call: getCall }, assistant([getCall], "SIG-1"), done],
      [{ type: "tool_call", call: setCall }, assistant([setCall], "SIG-2"), done],
    ]);
    const executor = fakeExecutor({ get_element: () => ({ ok: true, data: { name: "age" } }), set_property: () => ({ ok: true, data: { staged: true, validation: validation(true) } }) });
    const { loop } = createLoop(fetchFunc, executor);
    const conversation = new AIConversation();
    const outcome = await loop.run({ conversation, userText: "adults only", locale });
    expect(outcome.kind).toBe("proposal");
    expect((<any>outcome).value).toBe("{age} >= 18");
    expect(requests).toHaveLength(2);
    const second = requests[1].body;
    expect(second.step).toBe(1);
    expect(second.requestId).toBe(requests[0].body.requestId);
    expect(second.messages.map(m => m.role)).toEqual(["user", "assistant", "tool"]);
    expect((<any>second.messages[1]).sig).toBe("SIG-1");
    expect((<any>second.messages[1]).toolCalls).toEqual([getCall]);
    expect(conversation.messages.map(m => m.role)).toEqual(["user", "assistant", "tool", "assistant", "tool"]);
  });
  test("ask_user ends the request; the next run sends answerTo", async () => {
    const ask = { id: "a1", name: "ask_user", args: { question: "Which?", options: [{ id: "income", label: "income" }] } };
    const { fetchFunc, requests } = fakeFetch([[{ type: "ask_user", call: ask }, assistant([ask]), done], [{ type: "reply", call: { id: "r", name: "reply", args: { text: "ok", kind: "info" } } }, assistant([]), done]]);
    const { loop } = createLoop(fetchFunc, fakeExecutor({}));
    const conversation = new AIConversation();
    expect((await loop.run({ conversation, userText: "income > 5", locale })).kind).toBe("ask_user");
    const next = await loop.run({ conversation, userText: "income", answerTo: { toolCallId: "a1", optionId: "income" }, locale });
    expect(next.kind).toBe("reply");
    const lastUser: any = requests[1].body.messages[2];
    expect(lastUser.answerTo).toEqual({ toolCallId: "a1", optionId: "income" });
  });
  test("aiFixAttempts = 1: a failing write retries once, a second failure is blocked without a third step", async () => {
    const set = (id: string) => ({ id, name: "set_property", args: { address: { kind: "element", name: "q" }, property: "visibleIf", value: "{x" + id + "} = 1" } });
    const { fetchFunc, requests } = fakeFetch([
      [{ type: "tool_call", call: set("1") }, assistant([set("1")]), done],
      [{ type: "tool_call", call: set("2") }, assistant([set("2")]), done],
      [{ type: "tool_call", call: set("3") }, assistant([set("3")]), done],
    ]);
    const executor = fakeExecutor({ set_property: () => ({ ok: true, data: { staged: true, validation: validation(false) } }) });
    const { loop, statuses } = createLoop(fetchFunc, executor, 1);
    const outcome: any = await loop.run({ conversation: new AIConversation(), userText: "x", locale });
    expect(outcome.kind).toBe("blocked");
    expect(outcome.validation.attempt).toBe(2);
    expect(outcome.validation.attemptsLeft).toBe(0);
    expect(requests).toHaveLength(2);
    expect(statuses).toContain("retrying");
  });
  test("cancel during step 2 aborts the fetch and restores the conversation", async () => {
    const getCall = { id: "c1", name: "get_element", args: {} };
    let signal: AbortSignal;
    let loopRef: AIAgentLoop;
    const { fetchFunc } = fakeFetch([
      [{ type: "tool_call", call: getCall }, assistant([getCall]), done],
      (req: any) => new Promise((resolve, reject) => {
        loopRef.cancel();
        setTimeout(() => (signal && signal.aborted) ? reject(Object.assign(new Error("aborted"), { name: "AbortError" })) : resolve(sseResponse([])), 0);
      }),
    ]);
    const wrapped = async (url: string, init: any) => { signal = init.signal; return fetchFunc(url, init); };
    const { loop } = createLoop(wrapped, fakeExecutor({ get_element: () => ({ ok: true, data: {} }) }));
    loopRef = loop;
    const conversation = new AIConversation();
    conversation.messages.push({ role: "user", text: "earlier" });
    const before = JSON.stringify(conversation.messages);
    const outcome = await loop.run({ conversation, userText: "x", locale });
    expect(outcome.kind).toBe("cancelled");
    expect(signal.aborted).toBe(true);
    expect(JSON.stringify(conversation.messages)).toBe(before);
  });
  test("HTTP 429 with an AIErrorBody -> error RATE_LIMITED with retryAfterSec; headers from getHeaders on every step", async () => {
    const { fetchFunc, requests } = fakeFetch([() => ({ ok: false, status: 429, json: async () => ({ code: "RATE_LIMITED", message: "slow", retryAfterSec: 7 }) })]);
    const { loop } = createLoop(fetchFunc, fakeExecutor({}), 1, () => ({ Authorization: "Bearer t" }));
    const outcome: any = await loop.run({ conversation: new AIConversation(), userText: "x", locale });
    expect(outcome.kind).toBe("error");
    expect(outcome.error).toEqual({ code: "RATE_LIMITED", message: "slow", retryAfterSec: 7 });
    expect(requests[0].headers.Authorization).toBe("Bearer t");
  });
  test("getHeaders returning undefined cancels without sending", async () => {
    const { fetchFunc, requests } = fakeFetch([]);
    const { loop } = createLoop(fetchFunc, fakeExecutor({}), 1, () => undefined);
    expect((await loop.run({ conversation: new AIConversation(), userText: "x", locale })).kind).toBe("cancelled");
    expect(requests).toHaveLength(0);
  });
});
