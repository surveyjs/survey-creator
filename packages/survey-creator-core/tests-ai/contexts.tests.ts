import { AIStepClient } from "survey-core/ai";
import { CreatorAIPlugin, AIProtocolEngine } from "survey-creator-core/ai";
import type { AIStepRequest, IAIContextTarget } from "survey-creator-core/ai";
import { CreatorTester } from "../tests/creator-tester";
import { PropertyGridModelTester } from "../tests/property-grid/property-grid.base";
import { QuestionAdornerViewModel } from "../src/components/question";
import { SurveyLogicUI } from "../src/components/tabs/logic-ui";

export * from "../src/property-grid/condition-survey";
export * from "../src/components/link-value";
export * from "../src/property-grid/values";

const json = {
  pages: [{
    name: "page1", elements: [
      { type: "text", name: "age", inputType: "number" },
      { type: "dropdown", name: "country", choices: ["us", "de"] },
      { type: "rating", name: "score" },
      { type: "slider", name: "budget", min: 0, max: 100, step: 1 },
      { type: "panel", name: "panel1", elements: [{ type: "text", name: "inner" }] },
    ]
  }],
  triggers: [{ type: "complete", expression: "{age} > 10" }],
};

function create(options: any = {}): { creator: CreatorTester, ai: CreatorAIPlugin } {
  const creator = new CreatorTester({ showLogicTab: true, showTranslationTab: true });
  creator.JSON = json;
  const ai = new CreatorAIPlugin(creator, Object.assign({ serviceUrl: "http://ai.test/ai" }, options));
  return { creator, ai };
}
function el(creator: CreatorTester, name: string): any {
  return name === "page1" ? creator.survey.getPageByName(name) : creator.survey.getQuestionByName(name) || creator.survey.getPanelByName(name);
}
function adornerAction(creator: CreatorTester, name: string): any {
  const adorner = new QuestionAdornerViewModel(creator, el(creator, name), <any>{});
  return adorner.actionContainer.getActionById("svc-ai-element");
}
const shows = (action: any): boolean => !!action && action.visible;
function titleAction(creator: CreatorTester, name: string, propertyName: string): any {
  const grid = new PropertyGridModelTester(el(creator, name), creator);
  const q = grid.survey.getQuestionByName(propertyName);
  return q.getTitleToolbar().getActionById("property-grid-ai-property");
}
const toolbarShows = (creator: CreatorTester): boolean => shows(creator.toolbar.getActionById("svc-ai-assistant"));

describe("AI plugin options (P7 acceptance 3)", () => {
  test("contexts: [\"survey\"] shows only the toolbar button", () => {
    const { creator } = create({ contexts: ["survey"] });
    expect(toolbarShows(creator)).toBe(true);
    expect(shows(adornerAction(creator, "age"))).toBe(false);
    expect(shows(titleAction(creator, "country", "choices"))).toBe(false);
    const row: Array<any> = [];
    creator.onLogicGetActionsCallback("row", row, () => undefined);
    expect(row.filter(a => a.visible)).toHaveLength(0);
  });
  test("contexts by context type: [\"property\"] keeps every property context, no element buttons", () => {
    const { creator } = create({ contexts: ["property"] });
    expect(toolbarShows(creator)).toBe(false);
    expect(shows(adornerAction(creator, "age"))).toBe(false);
    expect(shows(titleAction(creator, "country", "choices"))).toBe(true);
  });
  test("tabs: [\"designer\"] hides the toolbar button on logic", () => {
    const { creator } = create({ tabs: ["designer"] });
    expect(toolbarShows(creator)).toBe(true);
    creator.makeNewViewActive("logic");
    expect(toolbarShows(creator)).toBe(false);
    creator.makeNewViewActive("designer");
    expect(toolbarShows(creator)).toBe(true);
  });
  test("elements: [\"dropdown\"] shows the adorner button only on dropdowns; the function form", () => {
    const { creator, ai } = create({ elements: ["dropdown"] });
    expect(shows(adornerAction(creator, "country"))).toBe(true);
    expect(shows(adornerAction(creator, "age"))).toBe(false);
    expect(shows(adornerAction(creator, "page1"))).toBe(false);
    // descendants count: "selectbase" covers dropdown, not text
    ai.updateOptions({ elements: ["selectbase"] });
    expect(shows(adornerAction(creator, "country"))).toBe(true);
    expect(shows(adornerAction(creator, "age"))).toBe(false);
    ai.updateOptions({ elements: (element: any) => element.isPanel === true });
    expect(shows(adornerAction(creator, "panel1"))).toBe(true);
    expect(shows(adornerAction(creator, "country"))).toBe(false);
  });
  test("properties: { dropdown: [\"choices\"] } shows only that title action; the function form", () => {
    const { creator, ai } = create({ properties: { dropdown: ["choices"] } });
    expect(shows(titleAction(creator, "country", "choices"))).toBe(true);
    expect(shows(titleAction(creator, "country", "validators"))).toBe(false);
    expect(shows(titleAction(creator, "country", "title"))).toBe(false);
    expect(shows(titleAction(creator, "age", "validators"))).toBe(false);
    ai.updateOptions({ properties: (obj: any, propertyName: string) => propertyName === "validators" });
    expect(shows(titleAction(creator, "age", "validators"))).toBe(true);
    expect(shows(titleAction(creator, "country", "choices"))).toBe(false);
  });
  test("updateOptions changes the visibility of buttons already built, at once", () => {
    const { creator, ai } = create();
    const action = adornerAction(creator, "age");
    const choices = titleAction(creator, "country", "choices");
    expect(shows(action)).toBe(true);
    expect(shows(choices)).toBe(true);
    ai.updateOptions({ contexts: ["survey"] });
    expect(shows(action)).toBe(false);
    expect(shows(choices)).toBe(false);
    ai.updateOptions({ contexts: true, enabled: false });
    expect(toolbarShows(creator)).toBe(false);
    ai.updateOptions({ enabled: true });
    expect(shows(action)).toBe(true);
    expect(toolbarShows(creator)).toBe(true);
  });
});

const enc = new TextEncoder();
function sse(events: Array<any>): any {
  const text = events.map(e => { const { type, ...rest } = e; return "event: " + type + "\ndata: " + JSON.stringify(rest) + "\n\n"; }).join("");
  return { ok: true, status: 200, body: new ReadableStream({ start(c) { c.enqueue(enc.encode(text)); c.close(); } }) };
}
const replyStep = [{ type: "reply", call: { id: "r1", name: "reply", args: { text: "ok" } } },
  { type: "assistant", message: { role: "assistant", toolCalls: [{ id: "r1", name: "reply", args: { text: "ok" } }], sig: "s" } }, { type: "done", stepsLeft: 3 }];
async function flush() {
  for (let i = 0; i < 40; i++) await new Promise(r => setTimeout(r, 0));
}
function withTransport(creator: CreatorTester, ai: CreatorAIPlugin): Array<AIStepRequest> {
  const requests: Array<AIStepRequest> = [];
  const fetchFunc = async (url: string, init: any) => { requests.push(JSON.parse(init.body)); return sse(replyStep); };
  ai.panel.engineFactory = () => new AIProtocolEngine(creator, new AIStepClient("http://ai.test/ai", fetchFunc));
  return requests;
}
const sliderRange = {
  name: "property:sliderRange",
  contextType: <any>"property",
  propertyKind: "sliderRange",
  entryPoints: <any>["propertyTitle"],
  fits: (t: IAIContextTarget) => !!t.element && t.element.getType() === "slider" && ["min", "max", "step"].indexOf(t.propertyName) > -1,
  suggestions: () => ["Use 0 to 1000 in steps of 50", "Make the step finer"],
  operations: () => <any>["setProperty"],
  instructions: "The value is { min, max, step }; keep min < max and step > 0.",
  getValue: (creator: any, t: any) => ({ min: t.obj.min, max: t.obj.max, step: t.obj.step }),
  write: (creator: any, t: any, v: any) => { t.obj.min = v.min; t.obj.max = v.max; t.obj.step = v.step; },
};

describe("AI context registry (P7 acceptance 5)", () => {
  test("a custom property:sliderRange: title action, suggestions, operations, instructions in the request", async () => {
    const { creator, ai } = create();
    expect(shows(titleAction(creator, "budget", "min"))).toBe(false);
    ai.contexts.register(Object.assign({}, sliderRange));
    const action = titleAction(creator, "budget", "min");
    expect(shows(action)).toBe(true);
    expect(shows(titleAction(creator, "budget", "max"))).toBe(true);
    const requests = withTransport(creator, ai);
    action.action();
    const chat = ai.panel.chat;
    expect(chat.contextType).toBe("property");
    expect(chat.contextDefinition.name).toBe("property:sliderRange");
    expect(chat.examples).toEqual(["Use 0 to 1000 in steps of 50", "Make the step finer"]);
    chat.inputText = "0 to 1000 by 50";
    chat.send();
    await flush();
    expect(requests.length).toBeGreaterThan(0);
    const user: any = requests[0].messages.filter((m: any) => m.role === "user")[0];
    expect(user.context.propertyKind).toBe("sliderRange");
    expect(user.context.instructions).toBe(sliderRange.instructions);
    expect(user.context.target.currentValue).toEqual({ min: 0, max: 100, step: 1 });
    expect(user.restrictions.allowedOperations).toEqual(["setProperty"]);
  });
  test("instructions are cut to 2000 characters", async () => {
    const { creator, ai } = create();
    ai.contexts.register(Object.assign({}, sliderRange, { instructions: () => "x".repeat(2500) }));
    const requests = withTransport(creator, ai);
    titleAction(creator, "budget", "min").action();
    ai.panel.chat.inputText = "go";
    ai.panel.chat.send();
    await flush();
    const user: any = requests[0].messages.filter((m: any) => m.role === "user")[0];
    expect(user.context.instructions.length).toBe(2000);
  });
  test("get(...).suggestions = ... and modify(...) change a built-in; get returns the live definition", () => {
    const { creator, ai } = create();
    ai.contexts.get("property:itemvalues").suggestions = () => ["Sort the choices backwards"];
    titleAction(creator, "country", "choices").action();
    expect(ai.panel.chat.examples).toEqual(["Sort the choices backwards"]);
    ai.contexts.modify("element", { suggestions: () => ["Rewrite {q1} in plain words"] });
    adornerAction(creator, "country").action();
    expect(ai.panel.chat.contextType).toBe("element");
    expect(ai.panel.chat.examples).toEqual(["Rewrite age in plain words"]);
    expect(ai.contexts.get("element").contextType).toBe("element");
  });
  test("remove(\"element\") hides every adorner button; register brings it back; getAll and find", () => {
    const { creator, ai } = create();
    const action = adornerAction(creator, "age");
    expect(shows(action)).toBe(true);
    const def = ai.contexts.get("element");
    ai.contexts.remove("element");
    expect(shows(action)).toBe(false);
    expect(adornerAction(creator, "country")).toBeFalsy();
    ai.contexts.register(def);
    expect(shows(adornerAction(creator, "country"))).toBe(true);
    const names = ai.contexts.getAll().map(d => d.name);
    ["survey", "element", "expression", "property:itemvalues", "property:columns", "property:validators", "property:mask",
      "property:text", "property:value", "property:logicItem"].forEach(n => expect(names).toContain(n));
    expect(ai.contexts.find(ai.createTarget("toolbar")).name).toBe("survey");
    expect(ai.contexts.find(ai.createTarget("propertyTitle", el(creator, "age"), "visibleIf")).name).toBe("expression");
  });
  test("a custom definition comes before a built-in for the same target (priority)", () => {
    const { creator, ai } = create();
    ai.contexts.register({ name: "choicesOwn", contextType: "property", propertyKind: "itemvalues", entryPoints: ["propertyTitle"],
      fits: (t) => t.propertyName === "choices", suggestions: () => ["Own suggestion"] });
    titleAction(creator, "country", "choices").action();
    expect(ai.panel.chat.contextDefinition.name).toBe("choicesOwn");
    expect(ai.panel.chat.examples).toEqual(["Own suggestion"]);
  });
  test("the logic tab buttons come from property:logicItem", () => {
    const { creator, ai } = create();
    const logic = new SurveyLogicUI(creator.survey, creator);
    const row: Array<any> = [];
    creator.makeNewViewActive("logic");
    creator.onLogicGetActionsCallback("row", row, () => logic.items[0]);
    expect(row.map(a => a.id)).toEqual(["svc-ai-logic-item"]);
    expect(row[0].visible).toBe(true);
    ai.contexts.remove("property:logicItem");
    expect(row[0].visible).toBe(false);
  });
});
