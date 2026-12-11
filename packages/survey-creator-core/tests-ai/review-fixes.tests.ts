import { AIStepClient } from "survey-core/ai";
import { CreatorAIPlugin, AIProtocolEngine, fillAISuggestions } from "survey-creator-core/ai";
import type { AIStepRequest, IAIContextTarget } from "survey-creator-core/ai";
import { CreatorTester } from "../tests/creator-tester";
import { PropertyGridModelTester } from "../tests/property-grid/property-grid.base";

export * from "../src/property-grid/condition-survey";
export * from "../src/components/link-value";
export * from "../src/property-grid/values";

// P7 M7: the findings of the review that survived the challenge
const json = {
  pages: [{
    name: "page1", title: "Start", elements: [
      { type: "text", name: "age", inputType: "number" },
      { type: "dropdown", name: "country", choices: [{ value: "us", text: "United States" }] },
    ]
  }],
};
const enc = new TextEncoder();
function sse(events: Array<any>): any {
  const text = events.map(e => { const { type, ...rest } = e; return "event: " + type + "\ndata: " + JSON.stringify(rest) + "\n\n"; }).join("");
  return { ok: true, status: 200, body: new ReadableStream({ start(c) { c.enqueue(enc.encode(text)); c.close(); } }) };
}
const replyStep = [{ type: "reply", call: { id: "r1", name: "reply", args: { kind: "info", text: "ok" } } },
  { type: "assistant", message: { role: "assistant", toolCalls: [{ id: "r1", name: "reply", args: { kind: "info", text: "ok" } }], sig: "s" } }, { type: "done", stepsLeft: 3 }];
async function flush() {
  for (let i = 0; i < 40; i++) await new Promise(r => setTimeout(r, 0));
}
function create(options: any = {}): { creator: CreatorTester, ai: CreatorAIPlugin, requests: Array<AIStepRequest> } {
  const creator = new CreatorTester({ showLogicTab: true });
  creator.JSON = json;
  const ai = new CreatorAIPlugin(creator, Object.assign({ serviceUrl: "http://ai.test/ai" }, options));
  const requests: Array<AIStepRequest> = [];
  const fetchFunc = async (url: string, init: any) => { requests.push(JSON.parse(init.body)); return sse(replyStep); };
  ai.panel.engineFactory = () => new AIProtocolEngine(creator, new AIStepClient("http://ai.test/ai", fetchFunc));
  return { creator, ai, requests };
}
const userOf = (r: AIStepRequest): any => r.messages.filter((m: any) => m.role === "user")[0];
function exprAction(creator: CreatorTester): any {
  const grid = new PropertyGridModelTester(creator.survey.getQuestionByName("age"), creator);
  return grid.survey.getQuestionByName("visibleIf").getTitleToolbar().getActionById("property-grid-expression-assistant");
}

describe("AI plugin review fixes (P7 M7)", () => {
  test("#1 onChatOpening narrowing applies to a conversation without a definition", async () => {
    const { ai, requests } = create();
    ai.contexts.remove("survey");
    ai.onChatOpening.add((_, o) => { o.operations = ["select"]; });
    // the toolbar has no definition now, but the API can still open a survey conversation
    const chat = ai.panel.open();
    chat.send("x");
    await flush();
    expect(userOf(requests[0]).restrictions.allowedOperations).toEqual(["select"]);
  });
  test("#2 a conversation started from inside the chat respects the options", () => {
    const { creator, ai } = create({ contexts: ["property"] });
    const grid = new PropertyGridModelTester(creator.survey.getQuestionByName("country"), creator);
    grid.survey.getQuestionByName("choices").getTitleToolbar().getActionById("property-grid-ai-property").action();
    const chat = ai.panel.chat;
    expect(chat.contextType).toBe("property");
    // "New conversation" would start the survey assistant, which the options do not allow
    expect(ai.panel.startSurveyConversation()).toBeUndefined();
    expect(ai.panel.openElement(creator.survey.getQuestionByName("age"))).toBeUndefined();
    expect(ai.panel.chat).toBe(chat);
  });
  test("#3 the expression button follows the plugin's visibility and does not throw after dispose", () => {
    const { creator, ai } = create();
    const action = exprAction(creator);
    expect(action.visible).toBe(true);
    ai.updateOptions({ contexts: ["survey"] });
    expect(action.visible).toBe(false);
    ai.updateOptions({ contexts: true });
    expect(action.visible).toBe(true);
    ai.dispose();
    expect(() => action.action()).not.toThrow();
    expect(action.visible).toBe(false);
  });
  test("#4 creator.removePlugin(\"ai\") clears the expression provider", () => {
    const { creator } = create();
    expect(creator.expressionAssistantProvider).toBeTruthy();
    creator.removePlugin("ai");
    expect(creator.expressionAssistantProvider).toBeUndefined();
  });
  test("#5 a conversation uses its own definition's kind handler", () => {
    const { creator, ai } = create();
    const written: Array<any> = [];
    ai.contexts.register({ name: "rowsOwn", contextType: "property", propertyKind: "itemvalues", entryPoints: ["propertyTitle"],
      fits: (t: IAIContextTarget) => t.propertyName === "rows", write: (c: any, t: any, v: any) => { written.push(v); } });
    const grid = new PropertyGridModelTester(creator.survey.getQuestionByName("country"), creator);
    grid.survey.getQuestionByName("choices").getTitleToolbar().getActionById("property-grid-ai-property").action();
    expect(ai.panel.chat.contextDefinition.name).toBe("property:itemvalues");
    const kind = (<any>ai.panel.chat).getPropertyKindHandler();
    kind.write(creator, ai.panel.chat.propertyTarget, [{ value: "x" }]);
    expect(written).toHaveLength(0);
    expect(creator.survey.getQuestionByName("country").choices.map((c: any) => c.value)).toEqual(["x"]);
  });
  test("#6 a toolbar button the event shows on an excluded tab opens the panel", () => {
    const { creator, ai } = create({ tabs: ["designer"] });
    ai.onContextButtonShowing.add((_, o) => { if (o.entryPoint === "toolbar") o.visible = true; });
    creator.makeNewViewActive("logic");
    const action = creator.toolbar.getActionById("svc-ai-assistant");
    expect(action.visible).toBe(true);
    action.action();
    expect(ai.panel.isShown).toBe(true);
  });
  test("#7 the contexts option picks among the fitting definitions", () => {
    const { creator, ai } = create({ contexts: ["property:itemvalues"] });
    ai.contexts.register({ name: "choicesOwn", contextType: "property", propertyKind: "itemvalues", entryPoints: ["propertyTitle"],
      fits: (t: IAIContextTarget) => t.propertyName === "choices" });
    const grid = new PropertyGridModelTester(creator.survey.getQuestionByName("country"), creator);
    const action = grid.survey.getQuestionByName("choices").getTitleToolbar().getActionById("property-grid-ai-property");
    expect(!!action && action.visible).toBe(true);
    action.action();
    expect(ai.panel.chat.contextDefinition.name).toBe("property:itemvalues");
  });
  test("#9 a second plugin on the same creator replaces the first", () => {
    const { creator, ai } = create();
    const second = new CreatorAIPlugin(creator, { serviceUrl: "http://ai.test/ai" });
    expect(ai.isDisposed).toBe(true);
    expect(creator.getPlugin("ai")).toBe(second);
    expect(creator.toolbar.actions.filter(a => a.id === "svc-ai-assistant")).toHaveLength(1);
    expect(creator.layoutPanels.length).toBe(1);
  });
  test("#10 the shared filling helper fills {p1} and {c1}", () => {
    const { creator } = create();
    expect(fillAISuggestions(creator, ["Add a question to {p1}", "Show {q1} if {q2} is {c1}"])).toEqual(
      ["Add a question to Start", "Show age if country is United States"]);
  });
  test("#11 removePlugin does not remove a tab plugin", () => {
    const { creator } = create();
    const logic = creator.getPlugin("logic");
    creator.removePlugin("logic");
    expect(creator.getPlugin("logic")).toBe(logic);
    expect((<any>logic).isDisposed === true).toBe(false);
  });
  test("P8 review #1: onChatOpening narrowing follows a survey chat across tabs (removed operations stay removed)", async () => {
    const { creator, ai, requests } = create();
    ai.onChatOpening.add((_, o) => { if (o.contextType === "survey") o.operations = o.operations.filter(op => op !== "removeElement"); });
    creator.makeNewViewActive("logic");
    const chat = ai.panel.open();
    creator.makeNewViewActive("designer");
    chat.send("x");
    await flush();
    const ops = userOf(requests[0]).restrictions.allowedOperations;
    expect(ops).toContain("addElement");
    expect(ops).not.toContain("removeElement");
  });
});
