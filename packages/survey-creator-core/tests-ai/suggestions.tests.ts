import { AIStepClient } from "survey-core/ai";
import { CreatorAIPlugin, AIProtocolEngine } from "survey-creator-core/ai";
import type { AIStepRequest } from "survey-creator-core/ai";
import { CreatorTester } from "../tests/creator-tester";
import { PropertyGridModelTester } from "../tests/property-grid/property-grid.base";

export * from "../src/property-grid/condition-survey";
export * from "../src/components/link-value";
export * from "../src/property-grid/values";

const json = {
  pages: [{
    name: "page1", elements: [
      { type: "text", name: "age", inputType: "number" },
      { type: "dropdown", name: "country", choices: ["us", "de"] },
      { type: "rating", name: "score" },
      { type: "matrix", name: "grid", columns: ["a", "b"], rows: ["r1"] },
      { type: "matrixdynamic", name: "items", columns: [{ name: "product" }, { name: "qty", cellType: "text" }] },
      { type: "paneldynamic", name: "kids", templateElements: [{ type: "text", name: "kidName" }] },
      { type: "slider", name: "budget" },
      { type: "comment", name: "notes" },
      { type: "panel", name: "panel1", elements: [{ type: "text", name: "inner" }] },
    ]
  }],
  triggers: [{ type: "complete", expression: "{age} > 10" }],
};
let callId = 0;
const tc = (name: string, args: any) => ({ id: "c" + (++callId), name, args });
const enc = new TextEncoder();
function sse(events: Array<any>): any {
  const text = events.map(e => { const { type, ...rest } = e; return "event: " + type + "\ndata: " + JSON.stringify(rest) + "\n\n"; }).join("");
  return { ok: true, status: 200, body: new ReadableStream({ start(c) { c.enqueue(enc.encode(text)); c.close(); } }) };
}
function turn(calls: Array<any>): Array<any> {
  const events: Array<any> = [];
  calls.forEach(c => events.push({ type: c.name === "reply" ? "reply" : "tool_call", call: c }));
  events.push({ type: "assistant", message: { role: "assistant", toolCalls: calls, sig: "s" } }, { type: "done", stepsLeft: 3 });
  return events;
}
async function flush() {
  for (let i = 0; i < 40; i++) await new Promise(r => setTimeout(r, 0));
}
function create(steps: Array<any> = []): { creator: CreatorTester, ai: CreatorAIPlugin, requests: Array<AIStepRequest> } {
  const creator = new CreatorTester({ showLogicTab: true, showTranslationTab: true });
  creator.JSON = json;
  const ai = new CreatorAIPlugin(creator, { serviceUrl: "http://ai.test/ai" });
  const requests: Array<AIStepRequest> = [];
  const fetchFunc = async (url: string, init: any) => { requests.push(JSON.parse(init.body)); return sse(steps[requests.length - 1] || []); };
  ai.panel.engineFactory = () => new AIProtocolEngine(creator, new AIStepClient("http://ai.test/ai", fetchFunc));
  return { creator, ai, requests };
}
function el(creator: CreatorTester, name: string): any {
  return name === "page1" ? creator.survey.getPageByName(name) : creator.survey.getQuestionByName(name) || creator.survey.getPanelByName(name);
}
function elementSuggestions(ai: CreatorAIPlugin, creator: CreatorTester, name: string): Array<string> {
  return ai.panel.openElement(el(creator, name)).examples;
}
const userOf = (r: AIStepRequest): any => r.messages.filter((m: any) => m.role === "user")[0];

describe("AI suggestions per context and type (P7 acceptance 6)", () => {
  test("element contexts: rating, matrixdynamic, dropdown, panel and page each have their own suggestions", () => {
    const { creator, ai } = create();
    const names = ["score", "items", "country", "panel1", "page1", "grid", "kids", "age", "budget", "notes"];
    const lists = names.map(n => elementSuggestions(ai, creator, n));
    lists.forEach(list => { expect(list.length).toBeGreaterThan(1); expect(list.length).toBeLessThanOrEqual(6); });
    const firsts = lists.map(l => l[0]);
    // rating / matrixdynamic / dropdown / panel / page / matrix / paneldynamic / text / slider: all different
    expect(new Set(firsts.slice(0, 9)).size).toBe(9);
    // a question type without its own list: the generic question suggestions
    expect(lists[9][0]).toBe(ai.panel.openElement(el(creator, "notes")).examples[0]);
  });
  test("the survey context's suggestions follow the tab", () => {
    const { creator, ai } = create();
    const designer = ai.panel.open().examples.slice();
    creator.makeNewViewActive("logic");
    const logic = ai.panel.chat.examples.slice();
    creator.makeNewViewActive("translation");
    const translation = ai.panel.chat.examples.slice();
    expect(designer).not.toEqual(logic);
    expect(logic).not.toEqual(translation);
    expect(designer.length).toBeGreaterThan(0);
  });
  test("property contexts: choices, validators and the expression context have their own suggestions", () => {
    const { creator, ai } = create();
    const grid = new PropertyGridModelTester(el(creator, "country"), creator);
    grid.survey.getQuestionByName("choices").getTitleToolbar().getActionById("property-grid-ai-property").action();
    const choices = ai.panel.chat.examples.slice();
    grid.survey.getQuestionByName("validators").getTitleToolbar().getActionById("property-grid-ai-property").action();
    const validators = ai.panel.chat.examples.slice();
    grid.survey.getQuestionByName("visibleIf").getTitleActions().filter((a: any) => a.id === "property-grid-expression-assistant")[0].action();
    const expression = ai.panel.chat.examples.slice();
    expect(ai.panel.chat.contextType).toBe("expression");
    expect(choices[0]).not.toBe(validators[0]);
    expect(expression.length).toBeGreaterThan(0);
    expect(expression[0]).not.toBe(choices[0]);
  });
  test("property:text fits a short whitelist only; developers widen it with modify", () => {
    const { creator, ai } = create();
    const has = (name: string, prop: string) => {
      const grid = new PropertyGridModelTester(el(creator, name), creator);
      const q = grid.survey.getQuestionByName(prop);
      const a = !!q ? q.getTitleToolbar().getActionById("property-grid-ai-property") : undefined;
      return !!a && a.visible;
    };
    expect(has("age", "title")).toBe(true);
    expect(has("age", "description")).toBe(true);
    expect(has("age", "placeholder")).toBe(true);
    expect(has("age", "requiredErrorText")).toBe(true);
    expect(has("country", "otherText")).toBe(false);
    const def = ai.contexts.get("property:text");
    const fits = def.fits;
    ai.contexts.modify("property:text", { fits: t => fits(t) || t.propertyName === "otherText" });
    expect(has("country", "otherText")).toBe(true);
  });
});

describe("AI operations per context (P7 acceptance 7)", () => {
  test("a page element context allows addElement; a question element context does not (RESTRICTED)", async () => {
    const add = (parent: string) => tc("add_elements", { parent: { kind: "page", name: parent }, elements: [{ type: "text", name: "added_" + parent }] });
    const page = create([turn([add("page1")]), turn([tc("reply", { kind: "info", text: "done" })])]);
    const pageChat = page.ai.panel.openElement(el(page.creator, "page1"));
    expect(userOf).toBeDefined();
    pageChat.send("add a question");
    await flush();
    expect(userOf(page.requests[0]).restrictions.allowedOperations).toContain("addElement");
    expect(page.creator.survey.getQuestionByName("added_page1")).toBeTruthy();

    const q = create([turn([add("page1")]), turn([tc("reply", { kind: "info", text: "done" })])]);
    const qChat = q.ai.panel.openElement(el(q.creator, "age"));
    qChat.send("add a question");
    await flush();
    expect(userOf(q.requests[0]).restrictions.allowedOperations).not.toContain("addElement");
    const results = q.requests[1].messages.filter((m: any) => m.role === "tool").map((m: any) => m.result);
    expect(results[0].ok).toBe(false);
    expect(results[0].error).toBe("RESTRICTED");
    expect(q.creator.survey.getQuestionByName("added_page1")).toBeFalsy();
  });
  test("the survey context: designer allows addElement, logic does not, preview only selects", async () => {
    const steps = [turn([tc("reply", { kind: "info", text: "ok" })])];
    const d = create(steps);
    d.ai.panel.open().send("x");
    await flush();
    expect(userOf(d.requests[0]).restrictions.allowedOperations).toContain("addElement");
    const l = create(steps);
    l.creator.makeNewViewActive("logic");
    l.ai.panel.open().send("x");
    await flush();
    expect(userOf(l.requests[0]).restrictions.allowedOperations).toEqual(["setProperty", "select"]);
    const p = create(steps);
    p.creator.makeNewViewActive("test");
    p.ai.panel.open().send("x");
    await flush();
    expect(userOf(p.requests[0]).restrictions.allowedOperations).toEqual(["select"]);
  });
  test("onChatOpening narrows the operations; widening is ignored", async () => {
    const steps = [turn([tc("reply", { kind: "info", text: "ok" })])];
    const a = create(steps);
    a.ai.onChatOpening.add((_, o) => { o.operations = ["setProperty", "select"]; });
    a.ai.panel.openElement(el(a.creator, "page1")).send("x");
    await flush();
    expect(userOf(a.requests[0]).restrictions.allowedOperations).toEqual(["setProperty", "select"]);
    const b = create(steps);
    b.ai.onChatOpening.add((_, o) => { o.operations = ["setProperty", "addElement", "removeElement", "select"]; });
    b.ai.panel.openElement(el(b.creator, "age")).send("x");
    await flush();
    expect(userOf(b.requests[0]).restrictions.allowedOperations).toEqual(["setProperty", "select"]);
  });
});
