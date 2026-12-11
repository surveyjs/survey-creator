import { vi } from "vitest";
import type { AIPromptEvent } from "survey-core/ai";
import { surveyCorePrompts } from "survey-core/ai-prompts";
import { CreatorAIPlugin, openAIChat } from "survey-creator-core/ai";
import { creatorPrompts } from "survey-creator-core/ai-prompts";
import { CreatorTester } from "../tests/creator-tester";
import { PropertyGridModelTester } from "../tests/property-grid/property-grid.base";

export * from "../src/components/link-value";

// CreatorAIPlugin({ prompts }): the creator builds the prompt of every step from the prompt bundles and onPrompt sends
// it to the application's model; there is no AI server.
async function flush() {
  for (let i = 0; i < 30; i++) await new Promise(r => setTimeout(r, 0));
}
const reply = (text: string) => ({ toolCalls: [{ name: "reply", args: { kind: "info", text: text } }] });
const filterJson = { elements: [
  { type: "matrixdynamic", name: "m", columns: [{ name: "age", cellType: "text", inputType: "number" }] },
  { type: "filter", name: "f", targetQuestion: "m", presets: [{ name: "adults", expression: "{age} > 18" }] }] };
function setup(options: any = {}) {
  const creator = new CreatorTester();
  creator.JSON = { elements: [{ type: "text", name: "age", inputType: "number" }, { type: "comment", name: "q" }] };
  const ai = new CreatorAIPlugin(creator, Object.assign({ prompts: [surveyCorePrompts, creatorPrompts] }, options));
  const q: any = creator.survey.getQuestionByName("q");
  const target = { obj: q, propertyName: "visibleIf", writeValue: (v: string) => { q.visibleIf = v; } };
  return { creator, ai, target };
}

describe("CreatorAIPlugin with prompts: the prompt is built here and goes to onPrompt", () => {
  afterEach(() => { vi.unstubAllGlobals(); });

  test("AI buttons only with an onPrompt handler; adding and removing one shows and hides them; dispose clears it", () => {
    const { ai } = setup();
    expect([ai.isLocal, ai.panel.toolbarAction.visible], "#1").toEqual([true, false]);
    const handler = () => { };
    ai.onPrompt.add(handler);
    expect(ai.panel.toolbarAction.visible, "#2").toBe(true);
    ai.onPrompt.remove(handler);
    expect(ai.panel.toolbarAction.visible, "#3").toBe(false);
    ai.onPrompt.add(handler);
    ai.dispose();
    expect(ai.onPrompt.isEmpty, "#4").toBe(true);
  });
  test("an expression editor built before the onPrompt handler: its AI button follows the handler", () => {
    const { creator, ai } = setup();
    const grid = new PropertyGridModelTester(creator.survey.getQuestionByName("age"), creator);
    const action = () => grid.survey.getQuestionByName("visibleIf").getTitleToolbar().getActionById("property-grid-expression-assistant");
    expect(!!action() && action().visible, "#1: no handler yet").toBe(false);
    const handler = () => { };
    ai.onPrompt.add(handler);
    expect(!!action() && action().visible, "#2: the handler came").toBe(true);
    ai.onPrompt.remove(handler);
    expect(!!action() && action().visible, "#3: the handler went").toBe(false);
    ai.dispose();
  });
  test("a conversation: onPrompt gets the expression context's prompt and its answer shows; prompts win over serviceUrl", async () => {
    const fetchSpy = vi.fn();
    vi.stubGlobal("fetch", fetchSpy);
    const { creator, ai, target } = setup({ serviceUrl: "http://ai.test/ai" });
    const seen: Array<[any, AIPromptEvent]> = [];
    ai.onPrompt.add((sender: any, o: AIPromptEvent) => { seen.push([sender, o]); o.callback(reply("It shows q to adults.")); });
    const sending = vi.fn();
    ai.onRequestSending.add(sending);
    const model = openAIChat(creator, target);
    model.send("show q to adults");
    await flush();
    expect(seen.length, "#1").toBe(1);
    const [sender, o] = seen[0];
    expect([sender === ai, o.contextType, o.request.mode, o.request.client.name, o.request.step], "#2")
      .toEqual([true, "expression", "propose", "survey-creator", 0]);
    expect(o.prompt.system, "#3").toContain(creatorPrompts.files["contexts/expression/root.md"].trim());
    expect(o.prompt.tools.map(t => t.name), "#4").toContain("set_property");
    expect((<any>o.prompt.messages[0]).content, "#5").toContain("show q to adults");
    expect(model.messages[model.messages.length - 1].text, "#6").toBe("It shows q to adults.");
    expect([fetchSpy.mock.calls.length, sending.mock.calls.length], "#7").toEqual([0, 0]);
    ai.dispose();
  });
  test("several steps: the creator runs the model's read tool and the next prompt carries its result", async () => {
    const { ai } = setup();
    const seen: Array<AIPromptEvent> = [];
    ai.onPrompt.add((_: any, o: AIPromptEvent) => {
      seen.push(o);
      o.callback(seen.length === 1 ? { toolCalls: [{ id: "g1", name: "get_outline", args: { budget: 1000 } }] } : reply("Two questions."));
    });
    const chat = ai.panel.open();
    chat.send("what is in the survey?");
    await flush();
    expect(seen.map(o => [o.contextType, o.request.step]), "#1").toEqual([["survey", 0], ["survey", 1]]);
    const tool: any = seen[1].prompt.messages.filter((m: any) => m.role === "tool")[0];
    expect([tool.toolCallId, tool.content.indexOf("<survey_data>"), tool.content.indexOf("age") > -1], "#2").toEqual(["g1", 0, true]);
    expect(chat.messages[chat.messages.length - 1].text, "#3").toBe("Two questions.");
    ai.dispose();
  });
  test("an error of the application's model: the chat says the assistant is unavailable and offers a retry", async () => {
    const { creator, ai, target } = setup();
    ai.onPrompt.add((_: any, o: AIPromptEvent) => o.callback({ error: "quota exceeded" }));
    const model = openAIChat(creator, target);
    model.send("show q to adults");
    await flush();
    const last: any = model.messages[model.messages.length - 1];
    expect([model.state, last.kind, last.error.code, last.error.canRetry], "#1").toEqual(["error", "error", "LLM_UNAVAILABLE", true]);
    ai.dispose();
  });
  test("a context type the prompts lack has no button: a filter preset's expression without survey-core's prompts", () => {
    const visible = (prompts: Array<any>): boolean => {
      const creator = new CreatorTester();
      creator.JSON = filterJson;
      const ai = new CreatorAIPlugin(creator, { prompts: prompts });
      ai.onPrompt.add(() => { });
      const preset = (<any>creator.survey.getQuestionByName("f")).presets[0];
      const res = ai.isContextButtonVisible(ai.createTarget("propertyTitle", preset, "expression"));
      ai.dispose();
      return res;
    };
    expect([visible([creatorPrompts]), visible([surveyCorePrompts, creatorPrompts])]).toEqual([false, true]);
  });
  test("a mistake in the prompt bundles throws at once: the creator keeps no AI plugin", () => {
    const creator = new CreatorTester();
    expect(() => new CreatorAIPlugin(creator, { prompts: [creatorPrompts, creatorPrompts] }), "#1").toThrow("expression");
    expect(creator.getPlugin("ai", false), "#2").toBeFalsy();
  });
});
