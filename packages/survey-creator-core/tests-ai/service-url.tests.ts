import { CreatorAIPlugin, openAIChat } from "survey-creator-core/ai";
import { CreatorTester } from "../tests/creator-tester";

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

// The plugin's AI server is its own serviceUrl: survey-core has no global AI server (settings.ai went with survey-core/ai).
describe("AI plugin: the AI server of serviceUrl", () => {
  test("no AI server: no AI button", () => {
    const creator = new CreatorTester();
    const ai = new CreatorAIPlugin(creator);
    expect(ai.panel.toolbarAction.visible).toBe(false);
    ai.dispose();
  });
  test("a request goes to the plugin's serviceUrl, the new one after updateOptions", async () => {
    const urls: Array<string> = [];
    const savedFetch = globalThis.fetch;
    globalThis.fetch = <any>(async (url: string) => { urls.push(url); return sse(replyTurn("ok")); });
    try {
      const creator = new CreatorTester();
      creator.JSON = { elements: [{ type: "comment", name: "q" }] };
      const ai = new CreatorAIPlugin(creator, { serviceUrl: "http://ai.test/first/" });
      const q: any = creator.survey.getQuestionByName("q");
      const target = { obj: q, propertyName: "visibleIf", writeValue: (v: string) => { q.visibleIf = v; } };
      openAIChat(creator, target).send("show q");
      await flush();
      ai.updateOptions({ serviceUrl: "http://ai.test/own" });
      openAIChat(creator, target).send("show q");
      await flush();
      expect(urls).toEqual(["http://ai.test/first/step", "http://ai.test/own/step"]);
      ai.dispose();
    } finally {
      globalThis.fetch = savedFetch;
    }
  });
});
