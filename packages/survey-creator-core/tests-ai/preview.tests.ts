import { vi } from "vitest";
import { SurveyAIPlugin } from "survey-core/ai";
import type { AIPromptEvent } from "survey-core/ai";
import { surveyCorePrompts } from "survey-core/ai/prompts";
import { CreatorAIPlugin } from "survey-creator-core/ai";
import { creatorPrompts } from "survey-creator-core/ai/prompts";
import { CreatorTester } from "../tests/creator-tester";
import { TabTestPlugin } from "../src/components/tabs/test-plugin";

export * from "../src/components/link-value";

// A Filter Control in Preview asks AI as a form would: the creator's AI plugin puts a SurveyAIPlugin of its own AI
// server or prompts on the Preview's survey, and the steps go through the creator's onRequestSending and onPrompt.
const json = { elements: [
  { type: "matrixdynamic", name: "m", columns: [{ name: "age", cellType: "text", inputType: "number" }] },
  { type: "filter", name: "f", targetQuestion: "m" }] };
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
  for (let i = 0; i < 30; i++) await new Promise(r => setTimeout(r, 0));
}
function setup(options: any) {
  const creator = new CreatorTester();
  creator.JSON = json;
  const ai = new CreatorAIPlugin(creator, options);
  return { creator, ai };
}
// the Filter Control of a new Preview
function previewFilter(creator: CreatorTester): any {
  if (creator.activeTab === "test") creator.activeTab = "designer";
  creator.activeTab = "test";
  return (<TabTestPlugin>creator.getPlugin("test")).model.survey.getQuestionByName("f");
}

describe("AI plugin: a Filter Control in Preview", () => {
  afterEach(() => { vi.unstubAllGlobals(); });

  test("an AI server: the Preview's Filter Control asks it; the creator's onRequestSending adds the headers", async () => {
    const calls: Array<{ url: string, init: any }> = [];
    vi.stubGlobal("fetch", async (url: string, init: any) => { calls.push({ url: url, init: init }); return sse(replyTurn("ok")); });
    const { creator, ai } = setup({ serviceUrl: "http://ai.test/ai" });
    const senders: Array<any> = [];
    ai.onRequestSending.add((sender: any, o: any) => { senders.push(sender); o.headers["Authorization"] = "Bearer t"; });
    const q = previewFilter(creator);
    expect(q.canRequestAI, "#1").toBe(true);
    q.createAIRequest().generate("adults", () => { });
    await flush();
    expect(calls.map(c => c.url), "#2").toEqual(["http://ai.test/ai/step"]);
    expect([JSON.parse(calls[0].init.body).contextType, calls[0].init.headers["Authorization"], senders[0] === ai], "#3")
      .toEqual(["filter", "Bearer t", true]);
    ai.dispose();
  });
  test("prompts: the Preview's Filter Control builds the filter prompt and the creator's onPrompt sends it", async () => {
    const { creator, ai } = setup({ prompts: [surveyCorePrompts, creatorPrompts] });
    const seen: Array<[any, AIPromptEvent]> = [];
    ai.onPrompt.add((sender: any, o: AIPromptEvent) => {
      seen.push([sender, o]);
      o.callback({ toolCalls: [{ name: "propose_filter", args: { value: "{age} > 18", title: "Adults" } }] });
    });
    const q = previewFilter(creator);
    const res: any = await new Promise(resolve => q.createAIRequest().generate("adults", resolve));
    expect([res.status, res.title], "#1").toEqual(["answer", "Adults"]);
    expect([seen.length, seen[0][0] === ai, seen[0][1].contextType], "#2").toEqual([1, true, "filter"]);
    ai.dispose();
  });
  test("AI in Preview only while the creator's onPrompt has a handler, the plugin is on and Preview is one of its tabs", () => {
    const { creator, ai } = setup({ prompts: [surveyCorePrompts, creatorPrompts] });
    const q = previewFilter(creator);
    expect(q.canRequestAI, "#1: no handler").toBe(false);
    const handler = () => { };
    ai.onPrompt.add(handler);
    expect(q.canRequestAI, "#2").toBe(true);
    ai.updateOptions({ enabled: false });
    expect(q.canRequestAI, "#3: disabled").toBe(false);
    ai.updateOptions({ enabled: true, tabs: ["designer"] });
    expect(q.canRequestAI, "#4: not in Preview").toBe(false);
    ai.updateOptions({ tabs: ["designer", "preview"] });
    expect(q.canRequestAI, "#5").toBe(true);
    ai.onPrompt.remove(handler);
    expect(q.canRequestAI, "#6").toBe(false);
    ai.dispose();
  });
  test("prompts without survey-core's: the Preview's Filter Control offers no AI", () => {
    const { creator, ai } = setup({ prompts: [creatorPrompts] });
    ai.onPrompt.add(() => { });
    expect(previewFilter(creator).canRequestAI).toBe(false);
    ai.dispose();
  });
  test("neither an AI server nor prompts: the Preview's survey gets no AI plugin", () => {
    const { creator, ai } = setup({});
    expect(previewFilter(creator).survey.aiPlugin).toBeUndefined();
    ai.dispose();
  });
  test("a new Preview releases the previous survey's AI plugin; dispose of the creator's plugin releases the current one", () => {
    const { creator, ai } = setup({ serviceUrl: "http://ai.test/ai" });
    const first = previewFilter(creator).survey;
    const firstPlugin = first.aiPlugin;
    expect(firstPlugin instanceof SurveyAIPlugin, "#1").toBe(true);
    const second = previewFilter(creator).survey;
    expect([second !== first, first.aiPlugin, second.aiPlugin instanceof SurveyAIPlugin, firstPlugin.isFilterAIAvailable()], "#2")
      .toEqual([true, undefined, true, false]);
    ai.dispose();
    expect(second.aiPlugin, "#3").toBeUndefined();
  });
});
