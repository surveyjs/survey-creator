import { CreatorTester } from "../tests/creator-tester";
import { aiOf, createAICreator } from "./ai-test-helper";
import { AIChatModel, AIProtocolEngine } from "../src/plugins/ai/chat/ai-chat-model";
import { AIChatPanelModel } from "../src/plugins/ai/chat/ai-chat-panel";
import { AIStepClient } from "survey-core/ai";
import { AIStepRequest } from "../src/plugins/ai/protocol/types";
import { createAISurveyToolExecutor } from "../src/plugins/ai/tools/executor";
import { AIChangeLog, buildAISurveyContext, deriveSurveyRestrictions } from "../src/plugins/ai/tools/survey-tools";
import { getExpressionLintOptions } from "../src/expression-assistant/expression-check";

export * from "../src/components/link-value";

const json = {
  title: "Household",
  pages: [
    {
      name: "about", title: "About you",
      elements: [
        { type: "text", name: "age", inputType: "number", title: "Your age" },
        { type: "dropdown", name: "country", choices: [{ value: "us", text: "United States" }, { value: "de", text: "Germany" }] },
        { type: "comment", name: "comments", visibleIf: "{age} >= 18" },
      ],
    },
    {
      name: "family", elements: [
        { type: "paneldynamic", name: "kids", templateElements: [{ type: "text", name: "kidAge", inputType: "number" }] },
      ],
    },
  ],
};
let callId = 0;
const tc = (name: string, args: any) => ({ id: "c" + (++callId), name, args });

function createTools(options: any = {}) {
  const creator = createAICreator(Object.assign({ aiServiceUrl: "http://ai.test/ai" }, options));
  creator.JSON = json;
  const changes = new AIChangeLog();
  const context = buildAISurveyContext(creator);
  const restrictions = deriveSurveyRestrictions(creator, context);
  const executor = createAISurveyToolExecutor(creator, { restrictions, changes, lintOptions: getExpressionLintOptions(creator) });
  const run = (name: string, args: any) => executor.execute(tc(name, args), <any>{});
  return { creator, changes, context, restrictions, executor, run };
}

const enc = new TextEncoder();
function sse(events: Array<any>): any {
  const text = events.map(e => { const { type, ...rest } = e; return "event: " + type + "\ndata: " + JSON.stringify(rest) + "\n\n"; }).join("");
  return { ok: true, status: 200, body: new ReadableStream({ start(c) { c.enqueue(enc.encode(text)); c.close(); } }) };
}
function turn(calls: Array<any>): Array<any> {
  const events: Array<any> = [];
  calls.forEach(c => events.push({ type: c.name === "ask_user" ? "ask_user" : c.name === "reply" ? "reply" : "tool_call", call: c }));
  events.push({ type: "assistant", message: { role: "assistant", toolCalls: calls, sig: "s" } }, { type: "done", stepsLeft: 3 });
  return events;
}
async function flush() {
  for (let i = 0; i < 30; i++) await new Promise(r => setTimeout(r, 0));
}
function setupChat(steps: Array<any>) {
  const creator = createAICreator({ aiServiceUrl: "http://ai.test/ai" });
  creator.JSON = json;
  const requests: Array<AIStepRequest> = [];
  const fetchFunc = async (url: string, init: any) => {
    requests.push(JSON.parse(init.body));
    return sse(steps[requests.length - 1] || []);
  };
  const panel: AIChatPanelModel = aiOf(creator).panel;
  panel.engineFactory = () => new AIProtocolEngine(creator, new AIStepClient("http://ai.test/ai", fetchFunc));
  const model: AIChatModel = panel.open();
  return { creator, panel, model, requests };
}

describe("AI survey assistant (contextType survey, apply mode)", () => {
  test("context: a summary of the survey - no JSON, no outline: its pages with their question counts; selection, toolbox types, locales", () => {
    const { creator, context } = createTools();
    expect(context.kind, "#1").toBe("survey");
    expect([(<any>context.survey).json, (<any>context.survey).outline, (<any>context.survey).truncated], "#2").toEqual([undefined, undefined, undefined]);
    expect([context.survey.title, context.survey.pageCount, context.survey.pages], "#3")
      .toEqual(["Household", 2, [{ name: "about", title: "About you", questions: 3 }, { name: "family", questions: 1 }]]);
    expect(context.questionTypes.indexOf("text"), "#4").toBeGreaterThan(-1);
    expect(context.questionTypes.indexOf("page"), "#5").toBeGreaterThan(-1);
    creator.selectElement(creator.survey.getQuestionByName("age"));
    expect(buildAISurveyContext(creator).selection, "#6").toEqual({ address: { kind: "element", name: "age" }, type: "text", name: "age", title: "Your age" });
  });
  test("context: the summary does not grow with the survey - at most 30 pages, the rest counted", () => {
    const creator = createAICreator({ aiServiceUrl: "http://ai.test/ai" });
    creator.JSON = { pages: Array.from({ length: 45 }, (_, i) => ({ name: "p" + i, elements: [{ type: "text", name: "q" + i, title: "Question " + i }] })) };
    const context = buildAISurveyContext(creator);
    expect([context.survey.pageCount, context.survey.pages.length, context.survey.pagesOmitted, context.survey.questionCount]).toEqual([45, 30, 15, 45]);
  });
  test("get_element: the element's JSON within the plugin's contextTokens; larger properties omitted and named; properties reads them within it", async () => {
    const big = { type: "checkbox", name: "pets", title: "Pets", visibleIf: "{age} > 1", description: "A long note. ".repeat(200),
      choices: Array.from({ length: 20 }, (_, i) => ({ value: "pet" + i, text: "A pet number " + i })) };
    const { creator, run } = createTools({ aiContextTokens: 400 });
    creator.JSON = { pages: [{ name: "about", elements: json.pages[0].elements.concat([<any>big]) }] };
    const r: any = await run("get_element", { address: { kind: "element", name: "pets" } });
    expect([r.ok, r.data.name, r.data.page, r.data.properties], "#1").toEqual([true, "pets", "about", undefined]);
    expect([r.data.json.visibleIf, r.data.json.description, r.data.json.choices.length, r.data.omitted], "#2").toEqual(["{age} > 1", undefined, 20, ["description"]]);
    const one: any = await run("get_element", { address: { kind: "element", name: "pets" }, properties: ["choices"] });
    expect([Object.keys(one.data.json), one.data.json.choices.length, one.data.omitted], "#3").toEqual([["choices"], 20, undefined]);
    const tooLarge: any = await run("get_element", { address: { kind: "element", name: "pets" }, properties: ["title", "description"] });
    expect([tooLarge.data.json, tooLarge.data.omitted], "#3b").toEqual([{ title: "Pets" }, ["description"]]);
    const small: any = await run("get_element", { address: { kind: "element", name: "country" } });
    expect([small.data.json.choices, small.data.omitted], "#4").toEqual([[{ value: "us", text: "United States" }, { value: "de", text: "Germany" }], undefined]);
  });
  test("get_outline: the budget is the plugin's contextTokens at most; without a budget, that budget", async () => {
    const { creator, run } = createTools({ aiContextTokens: 600 });
    creator.JSON = { pages: Array.from({ length: 40 }, (_, i) => ({ name: "page" + i, elements: [{ type: "text", name: "question" + i, title: "A longer title of question " + i }] })) };
    const within = (r: any) => JSON.stringify(r.data).length / 4 <= 600;
    const free: any = await run("get_outline", {});
    const asked: any = await run("get_outline", { budget: 4000 });
    expect([free.ok, within(free), free.data.omitted.elements > 0, asked.ok, within(asked)]).toEqual([true, true, true, true, true]);
  });
  // five pages; the fourth has a panel in a panel, a dynamic panel, an html and an expression question
  const fivePages = {
    pages: [
      { name: "p1", elements: [{ type: "text", name: "q1" }] },
      { name: "p2", elements: [{ type: "text", name: "q2" }] },
      { name: "p3", elements: [{ type: "text", name: "q3" }] },
      {
        name: "details", title: "Your details", elements: [
          { type: "text", name: "first" },
          { type: "panel", name: "outer", elements: [
            { type: "panel", name: "inner", elements: [{ type: "dropdown", name: "deep", choices: ["a", "b"] }] },
            { type: "text", name: "inOuter" },
          ] },
          { type: "paneldynamic", name: "kids", templateElements: [{ type: "text", name: "kidName" }] },
          { type: "html", name: "note", html: "<b>Hi</b>" },
          { type: "expression", name: "total", expression: "1 + 1" },
        ],
      },
      { name: "p5", elements: [{ type: "text", name: "q5" }] },
    ],
  };
  test("get_outline {page}: by its number, title or name; every level in document order with parent, a template element with its address; an unknown page lists the pages", async () => {
    const { creator, run } = createTools();
    creator.JSON = fivePages;
    const r: any = await run("get_outline", { page: "4" });
    expect([r.ok, r.data.page, r.data.total, r.data.next], "#1").toEqual([true, { name: "details", title: "Your details", number: 4 }, 9, undefined]);
    expect(r.data.elements.map((e: any) => e.name + (e.parent ? " < " + e.parent : "")), "#2").toEqual(
      ["first", "outer", "inner < outer", "deep < inner", "inOuter < outer", "kids", "kidName < kids", "note", "total"]);
    expect([r.data.elements[6].address, r.data.elements[0].address, r.data.elements[8].logic], "#3")
      .toEqual([{ kind: "templateElement", container: "kids", name: "kidName" }, undefined, { expression: "1 + 1" }]);
    const byTitle: any = await run("get_outline", { page: "your DETAILS" });
    const byName: any = await run("get_outline", { page: "Details" });
    expect([byTitle.data.page.number, byName.data.page.number], "#4").toEqual([4, 4]);
    const missing: any = await run("get_outline", { page: "9" });
    expect([missing.ok, missing.error, missing.message.indexOf("1-5") > -1, missing.details.pages[3]], "#5").toEqual([false, "NOT_FOUND", true, "4. details - Your details"]);
    const overview: any = await run("get_outline", {});
    expect(overview.data.pages.map((p: any) => p.name), "#6").toEqual(["p1", "p2", "p3", "details", "p5"]);
  });
  test("get_outline {page, from}: a page larger than the budget is read to its end with next", async () => {
    const { creator, run } = createTools({ aiContextTokens: 300 });
    creator.JSON = { pages: [{ name: "long", elements: Array.from({ length: 120 }, (_, i) => ({ type: "text", name: "question" + i, title: "The title of question " + i })) }] };
    const names: Array<string> = [];
    let from: number = 0;
    let reads = 0;
    while(from !== undefined && reads < 60) {
      const r: any = await run("get_outline", { page: "1", from: from });
      expect(JSON.stringify(r.data).length / 4, "#within the budget").toBeLessThanOrEqual(300);
      r.data.elements.forEach((e: any) => names.push(e.name));
      from = r.data.next;
      reads++;
    }
    expect([names.length, names[0], names[119], reads > 2], "#1").toEqual([120, "question0", "question119", true]);
  });
  test("update_elements {select}: one call sets every question of page 4 on every level, a template's too; html and expression are skipped and listed", async () => {
    const { creator, changes, run } = createTools();
    creator.JSON = fivePages;
    const r: any = await run("update_elements", { select: { page: "4" }, properties: { isRequired: true } });
    const kidName: any = (<any>creator.survey.getQuestionByName("kids")).template.getQuestionByName("kidName");
    expect([r.ok, r.data.selected, r.data.applied, r.data.skipped], "#1").toEqual([true, 7, 5, { count: 2, names: ["note (html)", "total (expression)"] }]);
    expect(["first", "deep", "inOuter", "kids"].map(n => creator.survey.getQuestionByName(n).isRequired).concat([kidName.isRequired]), "#2").toEqual([true, true, true, true, true]);
    expect([creator.survey.getQuestionByName("q1").isRequired, (<any>creator.survey.getPanelByName("outer")).isRequired], "#3").toEqual([false, false]);
    expect([changes.changes.length, r.data.sample[4]], "#4").toEqual([5, { kind: "templateElement", container: "kids", name: "kidName" }]);
  });
  test("update_elements {select}: types and container narrow it; a property that applies to none, an empty selection, a wrong container and neither or both of changes and select are errors", async () => {
    const { creator, run } = createTools();
    creator.JSON = fivePages;
    const typed: any = await run("update_elements", { select: { page: "details", types: ["text"] }, properties: { placeholder: "Type here" } });
    expect([typed.ok, typed.data.applied], "#1").toEqual([true, 3]);
    const panels: any = await run("update_elements", { select: { page: "4", types: ["panel"] }, properties: { state: "collapsed" } });
    expect([panels.ok, panels.data.applied, (<any>creator.survey.getPanelByName("inner")).state], "#2").toEqual([true, 2, "collapsed"]);
    const inside: any = await run("update_elements", { select: { container: "outer" }, properties: { description: "Inside" } });
    expect([inside.data.selected, creator.survey.getQuestionByName("deep").description, creator.survey.getQuestionByName("first").description], "#3").toEqual([2, "Inside", ""]);
    const unknown: any = await run("update_elements", { select: { page: "4" }, properties: { isRequird: true } });
    expect([unknown.ok, unknown.details.applied, unknown.details.problems[0].message.indexOf("Similar: isRequired") > -1], "#4").toEqual([false, 0, true]);
    const none: any = await run("update_elements", { select: { page: "4", types: ["rating"] }, properties: { isRequired: true } });
    const offPage: any = await run("update_elements", { select: { page: "1", container: "outer" }, properties: { isRequired: true } });
    const notPanel: any = await run("update_elements", { select: { container: "first" }, properties: { isRequired: true } });
    const neither: any = await run("update_elements", { locale: "de" });
    const both: any = await run("update_elements", { select: { page: "4" }, properties: { isRequired: true }, changes: [{ address: { kind: "element", name: "q1" }, properties: { isRequired: true } }] });
    const renameAll: any = await run("update_elements", { select: { page: "4" }, properties: { name: "same" } });
    expect([none.error, offPage.error, notPanel.error, neither.error, both.error, renameAll.error], "#5")
      .toEqual(["NOT_FOUND", "NOT_FOUND", "INVALID_ARGS", "INVALID_ARGS", "INVALID_ARGS", "INVALID_ARGS"]);
    expect(creator.survey.getQuestionByName("q1").isRequired, "#6").toBe(false);
  });
  test("update_elements {select} in an element conversation: the element's questions change, the rest of the page is outside", async () => {
    const creator = createAICreator({ aiServiceUrl: "http://ai.test/ai" });
    creator.JSON = fivePages;
    const restrictions = deriveSurveyRestrictions(creator, buildAISurveyContext(creator));
    const executor = createAISurveyToolExecutor(creator, { restrictions, changes: new AIChangeLog(), lintOptions: getExpressionLintOptions(creator),
      scopeElement: creator.survey.getPanelByName("outer") });
    const own: any = await executor.execute(tc("update_elements", { select: { container: "outer" }, properties: { isRequired: true } }), <any>{});
    expect([own.ok, own.data.applied], "#1").toEqual([true, 2]);
    const page: any = await executor.execute(tc("update_elements", { select: { page: "4" }, properties: { isRequired: true } }), <any>{});
    expect([page.ok, page.error, page.details.applied, page.details.problems[0].message.indexOf("5 selected elements are outside") > -1], "#2")
      .toEqual([false, "RESTRICTED", 2, true]);
    expect(creator.survey.getQuestionByName("first").isRequired, "#3").toBe(false);
  });
  test("update_elements {select}: 300 questions in one call - the result stays small, one change per question", async () => {
    const { creator, changes, run } = createTools();
    creator.JSON = { pages: [{ name: "big", elements: Array.from({ length: 300 }, (_, i) => ({ type: "text", name: "question" + i })) }] };
    const r: any = await run("update_elements", { select: { page: "big" }, properties: { isRequired: true } });
    expect([r.ok, r.data.applied, r.data.sample.length, JSON.stringify(r).length < 16384, changes.changes.length]).toEqual([true, 300, 20, true, 300]);
  });
  test("add_elements: adds to a page at an index, renames a taken name, checks types, JSON and logic", async () => {
    const { creator, changes, run } = createTools();
    let r: any = await run("add_elements", { parent: { kind: "page", name: "about" }, index: 1, elements: [
      { type: "text", name: "email", inputType: "email", title: "E-mail" },
      { type: "text", name: "age", title: "Second age" },
    ] });
    expect(r.ok).toBe(true);
    const page = creator.survey.getPageByName("about");
    expect(page.elements.map(e => e.name)).toEqual(["age", "email", "question1", "country", "comments"].map((n, i) => i === 2 ? r.data.added[1].name : n));
    expect(r.data.added[1].note).toContain("was taken");
    expect(changes.changes.length).toBe(2);

    r = await run("add_elements", { parent: { kind: "page", name: "about" }, elements: [{ type: "text", name: "x1", requried: true }] });
    expect(r.ok).toBe(false);
    expect(JSON.stringify(r.details.failed)).toContain("requried");
    r = await run("add_elements", { parent: { kind: "page", name: "about" }, elements: [{ type: "nosuchtype", name: "x2" }] });
    expect(r.ok).toBe(false);
    r = await run("add_elements", { parent: { kind: "page", name: "about" }, elements: [{ type: "text", name: "x3", visibleIf: "{agee} > 1" }] });
    expect(r.ok).toBe(false);
    expect(r.details.failed[0].problems.length).toBe(1);
    expect(creator.survey.getQuestionByName("x3")).toBeFalsy();
    r = await run("add_elements", { parent: { kind: "survey" }, elements: [{ type: "page", name: "contact", title: "Contact", elements: [{ type: "text", name: "phone" }] }] });
    expect(r.ok).toBe(true);
    expect(creator.survey.pages.map(p => p.name)).toEqual(["about", "family", "contact"]);
    r = await run("add_elements", { parent: { kind: "element", name: "kids" }, elements: [{ type: "text", name: "kidName", visibleIf: "{panel.kidAge} > 3" }] });
    expect(r.ok).toBe(true);
    expect((<any>creator.survey.getQuestionByName("kids")).template.elements.map((e: any) => e.name)).toEqual(["kidAge", "kidName"]);
  });
  test("add_elements: a type that is not in the toolbox is restricted", async () => {
    const { creator, run } = createTools({ questionTypes: ["text", "comment"] });
    const r: any = await run("add_elements", { parent: { kind: "page", name: "about" }, elements: [{ type: "rating", name: "r1" }] });
    expect(r.ok).toBe(false);
    expect(r.error).toBe("RESTRICTED");
    expect(creator.survey.getQuestionByName("r1")).toBeFalsy();
  });
  test("update_elements: properties, expressions validated before writing, arrays of objects, locale texts", async () => {
    const { creator, run } = createTools();
    let r: any = await run("update_elements", { changes: [
      { address: { kind: "element", name: "age" }, properties: { isRequired: true, title: "Age in years" } },
      { address: { kind: "element", name: "comments" }, properties: { visibleIf: "{country} = 'de'" } },
    ] });
    expect(r.ok).toBe(true);
    const age: any = creator.survey.getQuestionByName("age");
    expect(age.isRequired).toBe(true);
    expect(age.title).toBe("Age in years");
    expect(creator.survey.getQuestionByName("comments").visibleIf).toBe("{country} = 'de'");

    r = await run("update_elements", { changes: [{ address: { kind: "element", name: "comments" }, properties: { visibleIf: "{countryy} = 'de'", requried: true } }] });
    expect(r.ok).toBe(false);
    expect(r.details.problems.length).toBe(2);
    expect(JSON.stringify(r.details.problems)).toContain("isRequired");
    expect(creator.survey.getQuestionByName("comments").visibleIf).toBe("{country} = 'de'");

    r = await run("update_elements", { changes: [{ address: { kind: "survey" }, properties: {
      triggers: [{ type: "complete", expression: "{age} < 16" }], calculatedValues: [{ name: "adult", expression: "{age} >= 18" }],
    } }] });
    expect(r.ok).toBe(true);
    expect(creator.survey.triggers.length).toBe(1);
    expect(creator.survey.triggers[0].getType()).toBe("completetrigger");
    expect(creator.survey.calculatedValues[0].name).toBe("adult");
    r = await run("update_elements", { changes: [{ address: { kind: "survey" }, properties: { triggers: [{ type: "complete", expression: "{nosuch} < 16" }] } }] });
    expect(r.ok).toBe(false);
    expect(creator.survey.triggers[0].expression).toBe("{age} < 16");

    r = await run("update_elements", { locale: "de", changes: [
      { address: { kind: "element", name: "age" }, properties: { title: "Alter" } },
      { address: { kind: "element", name: "country" }, properties: { choices: [{ value: "de", text: "Deutschland" }] } },
    ] });
    expect(r.ok).toBe(true);
    expect(age.locTitle.getLocaleText("de")).toBe("Alter");
    expect(age.title).toBe("Age in years");
    expect((<any>creator.survey.getQuestionByName("country")).choices[1].locText.getLocaleText("de")).toBe("Deutschland");
  });
  test("remove_elements and move_element; onElementAllowOperations is respected", async () => {
    const { creator, run } = createTools();
    creator.onElementAllowOperations.add((_, options) => { if (options.obj.name === "age") options.allowDelete = false; });
    let r: any = await run("remove_elements", { addresses: [{ kind: "element", name: "country" }, { kind: "element", name: "age" }] });
    expect(r.ok).toBe(false);
    expect(r.details.removed.map((x: any) => x.name)).toEqual(["country"]);
    expect(creator.survey.getQuestionByName("country")).toBeFalsy();
    expect(creator.survey.getQuestionByName("age")).toBeTruthy();
    r = await run("move_element", { address: { kind: "element", name: "comments" }, parent: { kind: "page", name: "family" }, index: 0 });
    expect(r.ok).toBe(true);
    expect(creator.survey.getPageByName("family").elements.map(e => e.name)).toEqual(["comments", "kids"]);
    r = await run("move_element", { address: { kind: "page", name: "family" }, parent: { kind: "survey" }, index: 0 });
    expect(r.ok).toBe(true);
    expect(creator.survey.pages[0].name).toBe("family");
  });
  test("addresses: a field of another kind is an error; a page address with a question field does not remove the page", async () => {
    const { creator, run } = createTools();
    let r: any = await run("remove_elements", { addresses: [{ kind: "page", name: "about", question: "age" }] });
    expect(r.ok).toBe(false);
    expect(r.details.problems[0].message).toContain("takes {name}; this one also has question");
    expect(creator.survey.getPageByName("about")).toBeTruthy();
    expect(creator.survey.getQuestionByName("age")).toBeTruthy();
    r = await run("update_elements", { changes: [{ address: { kind: "element", name: "age", matrix: "kids" }, properties: { title: "x" } }] });
    expect(r.ok).toBe(false);
    expect(creator.survey.getQuestionByName("age").title).toBe("Your age");
    r = await run("move_element", { address: { kind: "survey", name: "about" }, parent: { kind: "survey" } });
    expect(r.error).toBe("INVALID_ARGS");
    r = await run("remove_elements", { addresses: [{ kind: "element", name: "age" }] });
    expect(r.ok).toBe(true);
  });
  test("update_elements: dependsOn order; a property that does not apply now is written after the others or says why", async () => {
    let { creator, run } = createTools();
    let age: any = creator.survey.getQuestionByName("age");
    let r: any = await run("update_elements", { changes: [{ address: { kind: "element", name: "age" }, properties: { maskType: "numeric" } }] });
    expect(r.ok).toBe(false);
    expect(r.error).toBe("INVALID_VALUE");
    expect(r.details.problems[0].message).toContain("maskType does not apply to this text while inputType is \"number\"");
    expect(r.details.problems[0].message).toContain("Call get_property_schema({type: \"text\"})");
    expect(age.maskType).toBe("none");
    // maskSettings first in the JSON: inputType and maskType are written before it
    r = await run("update_elements", { changes: [{ address: { kind: "element", name: "age" }, properties: {
      maskSettings: { currencySymbol: "$" }, maskType: "currency", inputType: "text" } }] });
    expect(r.ok).toBe(true);
    expect(r.data.applied[0].properties).toEqual(["inputType", "maskType", "maskSettings"]);
    expect(age.maskSettings.getType()).toBe("currencymask");
    expect(age.toJSON().maskSettings).toEqual({ currencySymbol: "$" });
    // the property that makes it apply comes in another change of the same call
    ({ creator, run } = createTools());
    age = creator.survey.getQuestionByName("age");
    r = await run("update_elements", { changes: [
      { address: { kind: "element", name: "age" }, properties: { maskType: "pattern", maskSettings: { pattern: "999" } } },
      { address: { kind: "element", name: "age" }, properties: { inputType: "tel" } },
    ] });
    expect(r.ok).toBe(true);
    expect(r.data.applied).toEqual([{ address: { kind: "element", name: "age" }, properties: ["inputType", "maskType", "maskSettings"] }]);
    expect(age.maskSettings.pattern).toBe("999");
  });
  test("update_elements and add_elements: object values load like JSON; wrong values and unknown properties say what is allowed", async () => {
    const { creator, run } = createTools();
    const age: any = creator.survey.getQuestionByName("age");
    let r: any = await run("update_elements", { changes: [{ address: { kind: "element", name: "age" }, properties: { inputType: "currency" } }] });
    expect(r.ok).toBe(false);
    expect(r.details.problems[0].message).toContain("is not one of the values of inputType");
    expect(r.details.problems[0].message).toContain("\"number\"");
    expect(age.inputType).toBe("number");
    r = await run("update_elements", { changes: [{ address: { kind: "element", name: "age" }, properties: {
      inputType: "tel", maskType: "pattern", maskSettings: { mask: "+1 (999) 999-9999" } } }] });
    expect(r.ok).toBe(false);
    const message: string = r.details.problems.map((p: any) => p.message).join(" ");
    expect(message).toContain("patternmask");
    expect(message).toContain("Properties of patternmask: ");
    expect(message).toMatch(/Properties of patternmask: [^.]*\bpattern\b/);
    expect(message).toContain("Call get_property_schema({type: \"patternmask\"})");
    expect(age.maskType).toBe("pattern");
    expect(age.toJSON().maskSettings).toBeUndefined();
    r = await run("update_elements", { changes: [{ address: { kind: "element", name: "age" }, properties: { maskSettings: { pattern: "+1 (999) 999-9999" } } }] });
    expect(r.ok).toBe(true);
    expect(age.toJSON().maskSettings).toEqual({ pattern: "+1 (999) 999-9999" });
    r = await run("update_elements", { changes: [{ address: { kind: "element", name: "age" }, properties: { showTotals: true } }] });
    expect(r.details.problems[0].message).toContain("text has no property showTotals.");
    expect(r.details.problems[0].message).toContain("Call get_property_schema({type: \"text\"})");
    r = await run("add_elements", { parent: { kind: "page", name: "about" }, elements: [
      { type: "text", name: "phone", inputType: "tel", maskType: "pattern", maskSettings: { mask: "999" } }] });
    expect(r.ok).toBe(false);
    expect(r.details.failed[0].message).toContain("Properties of patternmask: ");
    expect(creator.survey.getQuestionByName("phone")).toBeFalsy();
  });
  test("matrix columns: the properties of the cellType (choices) and translations of column titles and choices", async () => {
    const { creator, run } = createTools();
    let r: any = await run("add_elements", { parent: { kind: "page", name: "family" }, elements: [
      { type: "matrixdynamic", name: "costs", columns: [
        { name: "category", title: "Category", cellType: "dropdown", choices: [{ value: "rent", text: "Rent" }, { value: "food", text: "Food" }] },
        { name: "amount", cellType: "text", inputType: "number" }] }] });
    expect(r.ok).toBe(true);
    const col = () => (<any>creator.survey.getQuestionByName("costs")).columns[0];
    r = await run("update_elements", { changes: [{ address: { kind: "column", matrix: "costs", name: "category" }, properties: {
      choices: [{ value: "rent", text: "Rent" }, { value: "food", text: "Food" }, { value: "other", text: "Other" }] } }] });
    expect(r.ok).toBe(true);
    expect(col().choices.map((c: any) => c.value)).toEqual(["rent", "food", "other"]);
    r = await run("update_elements", { locale: "de", changes: [{ address: { kind: "column", matrix: "costs", name: "category" }, properties: {
      title: "Kategorie", choices: [{ value: "rent", text: "Miete" }, { value: "food", text: "Essen" }] } }] });
    expect(r.ok).toBe(true);
    expect(col().locTitle.getLocaleText("de")).toBe("Kategorie");
    expect(col().locTitle.getLocaleText("")).toBe("Category");
    expect(col().choices[0].locText.getLocaleText("de")).toBe("Miete");
    expect(col().choices[0].locText.getLocaleText("")).toBe("Rent");
    expect(col().choices.map((c: any) => c.value)).toEqual(["rent", "food", "other"]);
  });
  test("unknown properties: the nested object that has it (matrix columns, maskSettings) and the class's own properties", async () => {
    const { creator, run } = createTools();
    let r: any = await run("add_elements", { parent: { kind: "page", name: "family" }, elements: [
      { type: "matrixdynamic", name: "costs", columns: [{ name: "item", cellType: "text" }, { name: "amount", cellType: "text", inputType: "number" }] }] });
    expect(r.ok).toBe(true);
    r = await run("update_elements", { changes: [{ address: { kind: "element", name: "costs" }, properties: { totalType: "sum" } }] });
    expect(r.ok).toBe(false);
    const message: string = r.details.problems[0].message;
    expect(message).toContain("totalType is a property of the items of columns (matrixdropdowncolumn). For one column use the address {kind: \"column\", matrix, name}.");
    expect(message).toContain("Call get_property_schema({type: \"matrixdropdowncolumn\"})");
    r = await run("update_elements", { changes: [{ address: { kind: "column", matrix: "costs", name: "amount" }, properties: { totalType: "sum" } }] });
    expect(r.ok).toBe(true);
    expect((<any>creator.survey.getQuestionByName("costs")).columns[1].totalType).toBe("sum");
    // a name no class has: the properties that share a word with it, here and in the nested objects
    r = await run("update_elements", { changes: [{ address: { kind: "element", name: "costs" }, properties: { showTotals: true } }] });
    expect(r.details.problems[0].message).toMatch(/Related: in columns \(matrixdropdowncolumn\): [^.]*\btotalType\b/);
    expect(r.details.problems[0].message).not.toContain("detailElements");
    r = await run("update_elements", { changes: [{ address: { kind: "element", name: "age" }, properties: { inputMask: "999" } }] });
    expect(r.details.problems[0].message).toMatch(/Related: [^.]*\bmaskType\b/);
    expect(r.details.problems[0].message).toContain("Call get_property_schema({type: \"text\"})");
    r = await run("add_elements", { parent: { kind: "page", name: "about" }, elements: [{ type: "text", name: "phone", inputType: "tel", pattern: "999" }] });
    expect(r.ok).toBe(false);
    const failed: string = r.details.failed[0].message;
    expect(failed).toContain("pattern is a property of maskSettings (patternmask).");
    expect(failed).toMatch(/Properties of text: [^.]*\bmaskType\b/);
    expect(failed).not.toMatch(/Properties of text: [^.]*\bvisibleIf\b/);
  });
  test("after and before: next to an anchor in its own page, panel or template; pages; argument conflicts", async () => {
    const { creator, run } = createTools();
    const names = (page: string) => creator.survey.getPageByName(page).elements.map(e => e.name);
    // to another page: the anchor's page, without naming it
    let r: any = await run("move_element", { address: { kind: "element", name: "kids" }, after: { kind: "element", name: "age" } });
    expect(r.ok).toBe(true);
    expect(r.data.parent).toBe("about");
    expect(names("about")).toEqual(["age", "kids", "country", "comments"]);
    expect(names("family")).toEqual([]);
    r = await run("move_element", { address: { kind: "element", name: "comments" }, before: { kind: "element", name: "age" } });
    expect(names("about")).toEqual(["comments", "age", "kids", "country"]);
    r = await run("move_element", { address: { kind: "element", name: "comments" }, after: { kind: "element", name: "country" } });
    expect(names("about")).toEqual(["age", "kids", "country", "comments"]);
    // several new elements keep their order
    r = await run("add_elements", { after: { kind: "element", name: "age" }, elements: [{ type: "text", name: "email" }, { type: "text", name: "phone" }] });
    expect(r.ok).toBe(true);
    expect(names("about")).toEqual(["age", "email", "phone", "kids", "country", "comments"]);
    r = await run("add_elements", { before: { kind: "element", name: "age" }, elements: [{ type: "text", name: "first" }, { type: "text", name: "second" }] });
    expect(names("about").slice(0, 3)).toEqual(["first", "second", "age"]);
    // an anchor in a dynamic panel template
    r = await run("add_elements", { after: { kind: "templateElement", container: "kids", name: "kidAge" }, elements: [{ type: "text", name: "kidName" }] });
    expect(r.ok).toBe(true);
    expect((<any>creator.survey.getQuestionByName("kids")).template.elements.map((e: any) => e.name)).toEqual(["kidAge", "kidName"]);
    // pages
    r = await run("add_elements", { before: { kind: "page", name: "about" }, elements: [{ type: "page", name: "intro" }] });
    expect(r.ok).toBe(true);
    expect(creator.survey.pages.map(p => p.name)).toEqual(["intro", "about", "family"]);
    r = await run("move_element", { address: { kind: "page", name: "intro" }, after: { kind: "page", name: "family" } });
    expect(creator.survey.pages.map(p => p.name)).toEqual(["about", "family", "intro"]);
    // exactly one of parent, after, before; index only with parent; not next to itself; a question next to a page
    const bad = [
      { address: { kind: "element", name: "age" }, parent: { kind: "page", name: "about" }, after: { kind: "element", name: "country" } },
      { address: { kind: "element", name: "age" }, after: { kind: "element", name: "country" }, index: 1 },
      { address: { kind: "element", name: "age" } },
      { address: { kind: "element", name: "age" }, after: { kind: "element", name: "age" } },
      { address: { kind: "element", name: "age" }, after: { kind: "page", name: "about" } },
    ];
    for (const args of bad) {
      r = await run("move_element", args);
      expect({ args, error: r.error }).toEqual({ args, error: "INVALID_ARGS" });
    }
    expect(names("about").indexOf("age")).toBe(2);
  });
  test("update_elements: a choice list that drops values the logic uses is refused; unused values and translations are written", async () => {
    const { creator, run } = createTools();
    const values = () => (<any>creator.survey.getQuestionByName("country")).choices.map((c: any) => c.value);
    let r: any = await run("update_elements", { changes: [{ address: { kind: "element", name: "comments" }, properties: { visibleIf: "{country} = 'de'" } }] });
    expect(r.ok).toBe(true);
    // a translation without a locale: German values instead of the ones the condition compares with
    r = await run("update_elements", { changes: [{ address: { kind: "element", name: "country" }, properties: {
      choices: [{ value: "vereinigte-staaten", text: "Vereinigte Staaten" }, { value: "deutschland", text: "Deutschland" }] } }] });
    expect(r.ok).toBe(false);
    expect(r.details.problems[0].message).toContain("the survey's logic uses the values de of country");
    expect(r.details.problems[0].message).toContain("pass locale");
    expect(values()).toEqual(["us", "de"]);
    r = await run("update_elements", { changes: [{ address: { kind: "element", name: "country" }, properties: { choices: [{ value: "usa", text: "USA" }, { value: "de", text: "Germany" }] } }] });
    expect(r.ok).toBe(true);
    expect(values()).toEqual(["usa", "de"]);
    r = await run("update_elements", { locale: "de", changes: [{ address: { kind: "element", name: "country" }, properties: { choices: [{ value: "de", text: "Deutschland" }] } }] });
    expect(r.ok).toBe(true);
  });
  test("restrictions: read-only creator and a handler that narrows the writable properties", async () => {
    const ro = createTools({ readOnly: true });
    expect(ro.restrictions.readOnly).toBe(true);
    let r: any = await ro.run("update_elements", { changes: [{ address: { kind: "element", name: "age" }, properties: { title: "x" } }] });
    expect(r.error).toBe("RESTRICTED");

    const creator = createAICreator({ aiServiceUrl: "http://ai.test/ai" });
    creator.JSON = json;
    aiOf(creator).onRequestRestrictions.add((_, options) => { options.restrictions.writableProperties = ["title"]; });
    const restrictions = deriveSurveyRestrictions(creator);
    expect(restrictions.writableProperties).toEqual(["title"]);
    const executor = createAISurveyToolExecutor(creator, { restrictions, changes: new AIChangeLog(), lintOptions: getExpressionLintOptions(creator) });
    r = await executor.execute(tc("update_elements", { changes: [{ address: { kind: "element", name: "age" }, properties: { title: "x", isRequired: true } }] }), <any>{});
    expect(r.ok).toBe(false);
    expect(creator.survey.getQuestionByName("age").title).toBe("x");
    expect(creator.survey.getQuestionByName("age").isRequired).toBe(false);
  });

  test("toolbar action and panel: visible in designer/logic/translation/preview with aiServiceUrl, toggles the panel", () => {
    const creator = createAICreator({ aiServiceUrl: "http://ai.test/ai", showLogicTab: true, showTranslationTab: true });
    const panel = aiOf(creator).panel;
    const action = creator.toolbar.getActionById("svc-ai-assistant");
    expect(action).toBeTruthy();
    expect(action.visible).toBe(true);
    action.action();
    expect(panel.visible).toBe(true);
    expect(panel.chat.contextType).toBe("survey");
    expect(panel.chat.examples.length).toBeGreaterThan(0);
    expect(action.active).toBe(true);
    creator.makeNewViewActive("logic");
    expect(panel.isShown).toBe(true);
    creator.makeNewViewActive("json");
    expect(action.visible).toBe(false);
    expect(panel.isShown).toBe(false);
    creator.makeNewViewActive("designer");
    action.action();
    expect(panel.visible).toBe(false);
    const noAI = createAICreator();
    expect(noAI.toolbar.getActionById("svc-ai-assistant")).toBeFalsy();
  });
  test("chat: one request = one undo step; the changes card lists the changes and Undo reverts them", async () => {
    const add = tc("add_elements", { parent: { kind: "page", name: "about" }, elements: [{ type: "text", name: "email", inputType: "email" }] });
    const upd = tc("update_elements", { changes: [{ address: { kind: "element", name: "age" }, properties: { isRequired: true } }] });
    const { creator, model, requests } = setupChat([turn([add, upd, tc("reply", { kind: "info", text: "Added an e-mail question." })])]);
    model.send("add an email question and make age required");
    await flush();
    expect(requests[0].contextType).toBe("survey");
    expect(requests[0].mode).toBe("apply");
    expect((<any>requests[0].messages[0]).context.kind).toBe("survey");
    expect(creator.survey.getQuestionByName("email")).toBeTruthy();
    const card = model.messages[model.messages.length - 1];
    expect(card.kind).toBe("changes");
    expect(card.text).toBe("Added an e-mail question.");
    expect(card.changes.items.map(i => i.op)).toEqual(["add", "update"]);
    expect(card.changes.items[0].text).toContain("email");
    expect(model.state).toBe("idle");
    expect(model.undoChanges(card)).toBe(true);
    expect(creator.survey.getQuestionByName("email")).toBeFalsy();
    expect(creator.survey.getQuestionByName("age").isRequired).toBe(false);
    expect(model.messages[model.messages.length - 1].changes.undone).toBe(true);
  });
  test("chat: a selection is one request's changes - the card lists each question, Undo reverts them all", async () => {
    const upd = tc("update_elements", { select: { page: "1" }, properties: { isRequired: true } });
    const { creator, model } = setupChat([turn([upd, tc("reply", { kind: "info", text: "Every question on the first page is required." })])]);
    model.send("make all questions on the first page required");
    await flush();
    const names = ["age", "country", "comments"];
    const card = model.messages[model.messages.length - 1];
    expect([card.kind, card.changes.items.length, names.every(n => creator.survey.getQuestionByName(n).isRequired)]).toEqual(["changes", 3, true]);
    expect(model.undoChanges(card)).toBe(true);
    expect(names.some(n => creator.survey.getQuestionByName(n).isRequired)).toBe(false);
  });
  test("chat: a failed write drops the same-step reply, the model fixes it in the next step; later edits make Undo stale", async () => {
    const bad = tc("update_elements", { changes: [{ address: { kind: "element", name: "comments" }, properties: { visibleIf: "{agee} > 20" } }] });
    const good = tc("update_elements", { changes: [{ address: { kind: "element", name: "comments" }, properties: { visibleIf: "{age} > 20" } }] });
    const { creator, model, requests } = setupChat([turn([bad, tc("reply", { kind: "info", text: "too early" })]), turn([good, tc("reply", { kind: "info", text: "Done." })])]);
    model.send("show comments for people over 20");
    await flush();
    expect(requests.length).toBe(2);
    const toolMessages = requests[1].messages.filter(m => m.role === "tool");
    expect(toolMessages.map((m: any) => m.result.ok)).toEqual([false, false]);
    const card = model.messages[model.messages.length - 1];
    expect(card.text).toBe("Done.");
    expect(creator.survey.getQuestionByName("comments").visibleIf).toBe("{age} > 20");
    creator.survey.getQuestionByName("age").title = "Changed by the author";
    expect(model.undoChanges(card)).toBe(false);
    expect(model.messages[model.messages.length - 1].changes.stale).toBe(true);
  });
});
