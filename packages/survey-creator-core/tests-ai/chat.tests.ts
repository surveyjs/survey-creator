import { CreatorTester } from "../tests/creator-tester";
import { aiOf, createAICreator } from "./ai-test-helper";
import { PropertyGridModelTester } from "../tests/property-grid/property-grid.base";
import { AIChatModel, AIProtocolEngine, getAIChatSession, openAIChat } from "../src/plugins/ai/chat/ai-chat-model";
import { AIStepClient } from "survey-core/ai";
import { AIStepRequest } from "../src/plugins/ai/protocol/types";

export * from "../src/components/link-value";

const json = {
  elements: [
    { type: "text", name: "age", inputType: "number", title: "Your age" },
    { type: "dropdown", name: "country", choices: [{ value: "us", text: "United States" }, { value: "de", text: "Germany" }] },
    { type: "text", name: "income" },
    { type: "text", name: "householdIncome" },
    { type: "comment", name: "q" },
  ],
};
const enc = new TextEncoder();
function sse(events: Array<any>): any {
  const text = events.map(e => { const { type, ...rest } = e; return "event: " + type + "\ndata: " + JSON.stringify(rest) + "\n\n"; }).join("");
  return { ok: true, status: 200, body: new ReadableStream({ start(c) { c.enqueue(enc.encode(text)); c.close(); } }) };
}
let callId = 0;
const tc = (name: string, args: any) => ({ id: "c" + (++callId), name, args });
const setQ = (value: string) => tc("set_property", { address: { kind: "element", name: "q" }, property: "visibleIf", value });
// one model turn per step: the server streams client tool calls, then ask_user/reply, then the signed turn
function turn(calls: Array<any>): Array<any> {
  const events: Array<any> = [];
  calls.forEach(c => events.push({ type: c.name === "ask_user" ? "ask_user" : c.name === "reply" ? "reply" : "tool_call", call: c }));
  events.push({ type: "assistant", message: { role: "assistant", toolCalls: calls, sig: "s" } }, { type: "done", stepsLeft: 3 });
  return events;
}

function setup(steps: Array<any>, options: any = {}) {
  const creator = createAICreator(Object.assign({ aiServiceUrl: "http://ai.test/ai" }, options));
  creator.JSON = json;
  const requests: Array<{ body: AIStepRequest, headers: any }> = [];
  let blocker: { resolve: () => void } = undefined;
  const fetchFunc = async (url: string, init: any) => {
    requests.push({ body: JSON.parse(init.body), headers: init.headers });
    const step = steps[requests.length - 1];
    if (step === "hang") {
      return new Promise((resolve, reject) => {
        init.signal.addEventListener("abort", () => reject(Object.assign(new Error("aborted"), { name: "AbortError" })));
        blocker = { resolve: () => resolve(sse([])) };
      });
    }
    if (typeof step === "function") return step();
    return sse(step || []);
  };
  const q: any = creator.survey.getQuestionByName("q");
  const writes: Array<string> = [];
  const target = { obj: q, propertyName: "visibleIf", writeValue: (v: string) => { writes.push(v); q.visibleIf = v; }, getDisplayText: (e: string) => "reads: " + e };
  const engine = new AIProtocolEngine(creator, new AIStepClient("http://ai.test/ai", fetchFunc));
  const model = openAIChat(creator, target, engine);
  return { creator, q, model, requests, writes, getBlocker: () => blocker };
}
async function flush() {
  for (let i = 0; i < 20; i++) await new Promise(r => setTimeout(r, 0));
}

describe("AI chat window (UX.md sec. 2)", () => {
  test("opening: chip text, examples with real names, placeholder; the request carries context and restrictions", async () => {
    const { model, requests } = setup([turn([setQ("{age} >= 18")])]);
    // the separator is a middle dot (U+00B7); built from its code, the linter allows only ASCII literals
    expect(model.chipText).toBe("Question \"q\" " + String.fromCharCode(0xB7) + " Visible if");
    expect(model.examples.length).toBeGreaterThanOrEqual(2);
    expect(model.examples.join("|")).toContain("householdIncome");
    expect(model.examples.join("|")).toContain("\"United States\"");
    model.inputText = "adults";
    model.send();
    expect(model.state).toBe("sending");
    await flush();
    const user: any = requests[0].body.messages[0];
    expect(user.context.target.propertyName).toBe("visibleIf");
    expect(user.restrictions.writableProperties).toEqual(["visibleIf"]);
    expect(requests[0].body.contextType).toBe("expression");
  });
  test("2.1 write -> proposal -> Accept writes once, one undo step", async () => {
    const { creator, q, model, writes } = setup([turn([setQ("{age} >= 18"), tc("reply", { text: "Shown for adults.", kind: "info" })])]);
    model.send("show for adults");
    await flush();
    expect(model.state).toBe("proposal");
    const p = model.latestProposal.proposal;
    expect(p.value).toBe("{age} >= 18");
    expect(p.displayText).toBe("reads: {age} >= 18");
    expect(p.blocked).toBe(false);
    expect(p.note).toBe("Shown for adults.");
    expect(q.visibleIf).toBeFalsy();
    expect(model.accept()).toBe(true);
    expect(writes).toEqual(["{age} >= 18"]);
    expect(model.state).toBe("applied");
    creator.undo();
    expect(q.visibleIf).toBeFalsy();
  });
  test("2.2 stale: the target changed after the suggestion -> Review again", async () => {
    const { q, model, writes } = setup([turn([setQ("{age} >= 18")])]);
    model.send("adults");
    await flush();
    q.visibleIf = "{age} > 5";
    expect(model.accept()).toBe(false);
    expect(model.state).toBe("stale");
    expect(model.latestProposal.proposal.stale).toBe(true);
    expect(writes).toEqual([]);
  });
  test("2.3 explain: reply bubble, no Accept", async () => {
    const { model } = setup([turn([tc("reply", { text: "Shown when the age is 18+.", kind: "explanation" })])]);
    model.send("explain");
    await flush();
    expect(model.state).toBe("idle");
    expect(model.messages.map(m => m.kind)).toEqual(["user", "reply"]);
    expect(model.messages[1].replyKind).toBe("explanation");
  });
  test("2.4 ask_user -> option chosen -> answerTo sent -> proposal", async () => {
    const ask = tc("ask_user", { question: "Which income?", options: [{ id: "income", label: "income" }, { id: "householdIncome", label: "householdIncome", address: { kind: "element", name: "householdIncome" } }] });
    const { model, requests } = setup([turn([ask]), turn([setQ("{householdIncome} > 50000")])]);
    model.send("income above 50000");
    await flush();
    expect(model.state).toBe("awaiting_choice");
    const msg = model.messages[1];
    expect(msg.options).toHaveLength(2);
    model.chooseOption(msg, msg.options[1]);
    await flush();
    expect(model.state).toBe("proposal");
    const lastUser: any = requests[1].body.messages.filter(m => m.role === "user")[1];
    expect(lastUser.answerTo).toEqual({ toolCallId: ask.id, optionId: "householdIncome" });
  });
  test("2.5 a failing write is corrected automatically; 2.6 after the cap it is blocked -> Edit in property editor", async () => {
    const ok = setup([turn([setQ("{countr} = 'us'")]), turn([setQ("{country} = 'us'")])]);
    ok.model.send("only US");
    await flush();
    expect(ok.requests).toHaveLength(2);
    expect(ok.model.state).toBe("proposal");
    expect(ok.model.latestProposal.proposal.fixedAutomatically).toBe(true);
    expect(ok.model.latestProposal.proposal.blocked).toBe(false);

    const bad = setup([turn([setQ("{countr} = 'us'")]), turn([setQ("{countryy} = 'us'")]), turn([setQ("{country} = 'us'")])]);
    bad.model.send("only US");
    await flush();
    expect(bad.requests).toHaveLength(2);
    const p = bad.model.latestProposal.proposal;
    expect(p.blocked).toBe(true);
    expect(p.findings.some(f => f.severity === "error")).toBe(true);
    expect(bad.model.accept()).toBe(false);
    bad.model.editInEditor();
    expect(bad.writes).toEqual(["{countryy} = 'us'"]);
  });
  test("2.7 Stop: fetch aborted, user text back in the input, conversation unchanged", async () => {
    const { model } = setup(["hang"]);
    model.send("adults");
    await flush();
    expect(model.isBusy).toBe(true);
    model.stop();
    await flush();
    expect(model.state).toBe("idle");
    expect(model.inputText).toBe("adults");
    expect(model.messages).toHaveLength(0);
    expect(model.conversation.messages).toHaveLength(0);
    expect(model.statusText).toBe("Stopped.");
  });
  test("2.11 errors map to user texts; a rate limit blocks sending for its countdown", async () => {
    const http = (status: number, body: any) => () => ({ ok: false, status, json: async () => body });
    const cases: Array<[any, string]> = [
      [http(400, { code: "PROTOCOL_UNSUPPORTED", message: "x", supported: { protocol: ["2.0"] } }), "The assistant is not set up for this version of Survey Creator."],
      [http(401, { code: "AUTH_FAILED", message: "x" }), "You are not signed in to the assistant."],
      [() => { throw new TypeError("Failed to fetch"); }, "The assistant is not available right now."],
      [http(400, { code: "HISTORY_TAMPERED", message: "x" }), "Something went wrong. Start a new conversation."],
    ];
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    for (const [step, text] of cases) {
      const { model } = setup([step]);
      model.send("x");
      await flush();
      expect(model.state).toBe("error");
      expect(model.messages[model.messages.length - 1].text).toBe(text);
    }
    errorSpy.mockRestore();
    const rl = setup([http(429, { code: "RATE_LIMITED", message: "x", retryAfterSec: 30 })]);
    rl.model.send("x");
    await flush();
    expect(rl.model.messages[1].text).toBe("Too many requests. Try again in 30 s.");
    expect(rl.model.rateLimitSeconds).toBe(30);
    rl.model.inputText = "again";
    expect(rl.model.canSend).toBe(false);
    rl.model.dispose();
  });
  test("onAIRequestSending headers reach the transport; cancel = true sends nothing", async () => {
    const a = setup([turn([setQ("{age} > 1")])]);
    aiOf(a.creator).onRequestSending.add((_, o) => { o.headers["Authorization"] = "Bearer abc"; });
    a.model.send("x");
    await flush();
    expect(a.requests[0].headers.Authorization).toBe("Bearer abc");
    const b = setup([turn([setQ("{age} > 1")])]);
    aiOf(b.creator).onRequestSending.add((_, o) => { o.cancel = true; });
    b.model.send("x");
    await flush();
    expect(b.requests).toHaveLength(0);
  });
});

describe("AI chat window: lifetime and entry point (UX.md sec. 5, sec. 8)", () => {
  test("the property's AI button opens the AI panel with a new conversation each time; the chip goes back to the survey", async () => {
    const { creator, q, model } = setup([turn([tc("reply", { text: "hi", kind: "info" })])]);
    const panel = aiOf(creator).panel;
    expect(panel.visible).toBe(true);
    expect(panel.chat).toBe(model);
    expect(panel.isShown).toBe(true);
    expect(model.contextType).toBe("expression");
    expect(model.canLeaveContext).toBe(true);
    model.send("x");
    await flush();
    const again = openAIChat(creator, { obj: q, propertyName: "visibleIf", writeValue: () => {} });
    expect(again).not.toBe(model);
    expect(again.messages).toHaveLength(0);
    expect(model.isDisposed).toBe(true);
    expect(getAIChatSession(creator)).toBe(again);
    // the toolbar button shows the current conversation; closing and reopening keeps it
    panel.toggle();
    expect(panel.visible).toBe(false);
    panel.toggle();
    expect(panel.chat).toBe(again);
    again.leaveContext();
    expect(again.isDisposed).toBe(true);
    expect(panel.chat.contextType).toBe("survey");
    expect(panel.chat.canLeaveContext).toBe(false);
    expect(panel.visible).toBe(true);
  });
  test("New conversation resets everything: the strong context goes back to the survey, the suggestions are the survey's", async () => {
    const { creator, model } = setup([turn([tc("reply", { text: "hi", kind: "info" })])]);
    const panel = aiOf(creator).panel;
    const openings: Array<string> = [];
    aiOf(creator).onChatOpening.add((_, o) => { openings.push(o.contextType); });
    model.send("x");
    await flush();
    model.newConversation();
    expect(model.isDisposed).toBe(true);
    const survey = panel.chat;
    expect(survey.contextType).toBe("survey");
    expect(survey.messages).toHaveLength(0);
    expect(survey.canLeaveContext).toBe(false);
    expect(survey.examples.length).toBeGreaterThan(0);
    expect(survey.examples.join("|")).not.toContain("householdIncome");
    expect(panel.visible).toBe(true);
    // a survey conversation starts over as a new one: the application adjusts its suggestions again
    survey.newConversation();
    expect(survey.isDisposed).toBe(true);
    expect(panel.chat.contextType).toBe("survey");
    expect(openings).toEqual(["survey", "survey"]);
  });
  test("Accept keeps the panel open with the applied card", async () => {
    const { creator, model } = setup([turn([setQ("{age} >= 18")])]);
    model.send("adults");
    await flush();
    expect(model.accept()).toBe(true);
    expect(aiOf(creator).panel.visible).toBe(true);
    expect(model.latestProposal.proposal.closed).toBe(true);
  });
  test("the title action appears with aiServiceUrl, is hidden with aiEnabled: false, and opens the chat", () => {
    // the plugin's button exists hidden while the plugin cannot answer: it shows when the plugin can
    const actionOf = (creator: CreatorTester) => {
      const grid = new PropertyGridModelTester(creator.survey.getQuestionByName("q"), creator);
      return grid.survey.getQuestionByName("visibleIf").getTitleToolbar().getActionById("property-grid-expression-assistant");
    };
    const off = createAICreator({ aiServiceUrl: "http://x", aiEnabled: false });
    off.JSON = json;
    expect(!!actionOf(off) && actionOf(off).visible).toBe(false);
    const none = createAICreator();
    none.JSON = json;
    expect(!!actionOf(none) && actionOf(none).visible).toBe(false);
    const on = createAICreator({ aiServiceUrl: "http://x" });
    on.JSON = json;
    const action = actionOf(on);
    expect(action.visible).toBe(true);
    action.action();
    const session = getAIChatSession(on);
    expect(session).toBeInstanceOf(AIChatModel);
    expect(session.target.propertyName).toBe("visibleIf");
  });
  test("a tab switch stops a running request", async () => {
    const { creator, model } = setup(["hang"]);
    model.send("x");
    await flush();
    expect(model.isBusy).toBe(true);
    creator.makeNewViewActive("test");
    await flush();
    expect(model.isBusy).toBe(false);
  });
});
