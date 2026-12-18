import { AIStepClient, aiProtocolVersion } from "survey-core/ai";
import type { AIStepRequest } from "survey-core/ai";
import { AIProtocolEngine, openAIChat } from "survey-creator-core/ai";
import { createAICreator } from "./ai-test-helper";

export * from "../src/components/link-value";

const enc = new TextEncoder();
function sse(events: Array<any>): any {
  const text = events.map(e => { const { type, ...rest } = e; return "event: " + type + "\ndata: " + JSON.stringify(rest) + "\n\n"; }).join("");
  return { ok: true, status: 200, body: new ReadableStream({ start(c) { c.enqueue(enc.encode(text)); c.close(); } }) };
}
function replyTurn(text: string): Array<any> {
  const call = { id: "r1", name: "reply", args: { text: text, kind: "info" } };
  return [{ type: "reply", call: call }, { type: "assistant", message: { role: "assistant", toolCalls: [call], sig: "s" } }, { type: "done", stepsLeft: 3 }];
}
async function flush() {
  for (let i = 0; i < 20; i++) await new Promise(r => setTimeout(r, 0));
}

describe("AI plugin: the SurveyJS AI protocol of survey-core", () => {
  test("a step names the protocol and the client, not the creator's and the bundle's versions", async () => {
    const creator = createAICreator({ aiServiceUrl: "http://ai.test/ai" });
    creator.JSON = { elements: [{ type: "text", name: "age", inputType: "number" }, { type: "comment", name: "q" }] };
    const requests: Array<AIStepRequest> = [];
    const fetchFunc = async (url: string, init: any) => { requests.push(JSON.parse(init.body)); return sse(replyTurn("It shows q to adults.")); };
    const q: any = creator.survey.getQuestionByName("q");
    const target = { obj: q, propertyName: "visibleIf", writeValue: (v: string) => { q.visibleIf = v; } };
    const model = openAIChat(creator, target, new AIProtocolEngine(creator, new AIStepClient("http://ai.test/ai", fetchFunc)));
    model.send("show q to adults");
    await flush();
    expect(requests.length, "#1").toBe(1);
    const body: any = requests[0];
    expect([body.protocol, body.client && body.client.name, body.contextType, body.mode], "#2")
      .toEqual([aiProtocolVersion, "survey-creator", "expression", "propose"]);
    expect([body.creatorVersion, body.bundleVersion], "#3").toEqual([undefined, undefined]);
    expect(model.messages[model.messages.length - 1].text, "#4").toBe("It shows q to adults.");
  });
});
