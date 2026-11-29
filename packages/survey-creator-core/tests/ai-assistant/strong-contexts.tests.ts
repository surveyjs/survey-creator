import { CreatorTester } from "../creator-tester";
import { aiOf, createAICreator } from "./ai-test-helper";
import { AIChatModel, AIProtocolEngine } from "../../src/plugins/ai/chat/ai-chat-model";
import { AIChatPanelModel } from "../../src/plugins/ai/chat/ai-chat-panel";
import { AIStepClient } from "../../src/plugins/ai/transport/step-client";
import { AIStepRequest } from "../../src/plugins/ai/protocol/types";
import { getToolSchemas } from "../../src/plugins/ai/protocol/tools";
import { findAIPropertyKind, getAIPropertyKind } from "../../src/plugins/ai/kinds/property-kinds";
import { buildAIPropertyContext } from "../../src/plugins/ai/tools/property-tools";
import { SurveyLogic } from "../../src/components/tabs/logic";
import { addAIElementAction } from "../../src/plugins/ai/chat/ai-entry-points";
import { getAILogicOpenExpression } from "../../src/plugins/ai/chat/ai-reveal";
import { describeAIChanges } from "../../src/plugins/ai/chat/ai-chat-model";

export * from "../../src/components/link-value";
export * from "../../src/property-grid/matrices";
export * from "../../src/property-grid/maskSettings";
export * from "../../src/components/embedded-survey";
export * from "../../src/property-grid/condition";

// PROTO: the strong contexts "property" (property kinds, propose mode) and "element" (apply mode, scoped writes)

const json = {
  pages: [
    {
      name: "about",
      elements: [
        { type: "text", name: "age", inputType: "number", title: "Your age" },
        { type: "dropdown", name: "country", choices: [{ value: "us", text: "United States" }, { value: "de", text: "Germany" }] },
        { type: "comment", name: "comments", visibleIf: "{country} = 'de'" },
        { type: "text", name: "postcode" },
        { type: "panel", name: "contact", elements: [{ type: "text", name: "email" }, { type: "text", name: "phone" }] },
        { type: "matrixdynamic", name: "items", columns: [{ name: "product" }, { name: "qty", cellType: "text" }] },
      ],
    },
  ],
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
  calls.forEach(c => events.push({ type: c.name === "ask_user" ? "ask_user" : c.name === "reply" ? "reply" : "tool_call", call: c }));
  events.push({ type: "assistant", message: { role: "assistant", toolCalls: calls, sig: "s" } }, { type: "done", stepsLeft: 3 });
  return events;
}
async function flush() {
  for (let i = 0; i < 40; i++) await new Promise(r => setTimeout(r, 0));
}
function setup(steps: Array<any>) {
  const creator = createAICreator({ aiServiceUrl: "http://ai.test/ai" });
  creator.JSON = json;
  const requests: Array<AIStepRequest> = [];
  const fetchFunc = async (url: string, init: any) => {
    requests.push(JSON.parse(init.body));
    return sse(steps[requests.length - 1] || []);
  };
  const panel: AIChatPanelModel = aiOf(creator).panel;
  panel.engineFactory = () => new AIProtocolEngine(creator, new AIStepClient("http://ai.test/ai", fetchFunc));
  return { creator, panel, requests };
}

describe("AI strong contexts (PROTO)", () => {
  test("bundle: property context offers propose_value in propose mode; element context the scoped write tools", () => {
    const property = getToolSchemas("property", "propose").map(t => t.name);
    expect(property).toContain("propose_value");
    expect(property.indexOf("set_property")).toBe(-1);
    expect(property.indexOf("add_elements")).toBe(-1);
    const element = getToolSchemas("element", "apply").map(t => t.name);
    expect(element).toContain("update_elements");
    expect(element.indexOf("propose_value")).toBe(-1);
  });
  test("kinds by property: choices, columns, validators, mask, texts, default value; conditions are not a kind", () => {
    const creator = createAICreator();
    creator.JSON = json;
    const q = (n: string) => creator.survey.getQuestionByName(n);
    expect(findAIPropertyKind(q("country"), "choices").kind).toBe("itemvalues");
    expect(findAIPropertyKind(q("items"), "columns").kind).toBe("columns");
    expect(findAIPropertyKind(q("age"), "validators").kind).toBe("validators");
    expect(findAIPropertyKind(q("age"), "maskSettings").kind).toBe("mask");
    expect(findAIPropertyKind(q("age"), "title").kind).toBe("text");
    expect(findAIPropertyKind(q("country"), "defaultValue").kind).toBe("value");
    expect(findAIPropertyKind(q("comments"), "visibleIf")).toBeUndefined();
  });
  test("itemvalues: duplicates block; a removed value used in a condition is a warning; rows by value", () => {
    const creator = createAICreator();
    creator.JSON = json;
    const target = { obj: creator.survey.getQuestionByName("country"), propertyName: "choices", kind: <any>"itemvalues" };
    const kind = getAIPropertyKind("itemvalues");
    expect(kind.check(creator, target, [{ value: "us" }, { value: "US" }]).ok).toBe(false);
    const res = kind.check(creator, target, [{ value: "us", text: "USA" }, { value: "fr", text: "France" }]);
    expect(res.ok).toBe(true);
    expect(res.rows.map(r => r.label + ":" + r.status)).toEqual(["us:changed", "fr:added", "de:removed"]);
    expect(res.findings.some(f => f.code === "kind:removed-value-used" && f.message.indexOf("comments.visibleIf") > -1)).toBe(true);
  });
  test("validators: the model's test answers run on a copy of the question; a failing test blocks", () => {
    const creator = createAICreator();
    creator.JSON = json;
    const target = { obj: creator.survey.getQuestionByName("postcode"), propertyName: "validators", kind: <any>"validators" };
    const kind = getAIPropertyKind("validators");
    const good = kind.check(creator, target, [{ type: "regexvalidator", regex: "^[0-9]{4} ?[A-Z]{2}$", text: "Like 1234 AB" }],
      { valid: ["1234 AB", "1234AB"], invalid: ["12345", "AB 1234"] });
    expect(good.samples.map(s => s.ok)).toEqual([true, true, true, true]);
    expect(good.ok).toBe(true);
    const loose = kind.check(creator, target, [{ type: "regexvalidator", regex: "[0-9]{4}" }], { valid: ["1234 AB"], invalid: ["12345"] });
    expect(loose.ok).toBe(false);
    expect(loose.findings.some(f => f.code === "kind:test-failed")).toBe(true);
    expect(kind.check(creator, target, [{ type: "regexvalidator", regex: "([" }]).ok).toBe(false);
  });
  test("text: a locale map; unknown {placeholder} blocks; translations keep placeholders; write sets each locale", () => {
    const creator = createAICreator();
    creator.JSON = json;
    const q: any = creator.survey.getQuestionByName("comments");
    const target = { obj: q, propertyName: "title", kind: <any>"text" };
    const kind = getAIPropertyKind("text");
    expect(kind.check(creator, target, "Tell us more, {nme}").ok).toBe(false);
    const res = kind.check(creator, target, { default: "Anything else about {country}?", de: "Noch etwas zu {country}?" });
    expect(res.ok).toBe(true);
    kind.write(creator, target, res.value);
    expect(q.locTitle.getLocaleText("de")).toBe("Noch etwas zu {country}?");
    expect(q.locTitle.getLocaleText("")).toBe("Anything else about {country}?");
  });
  test("value: a choice question keeps only choice values", () => {
    const creator = createAICreator();
    creator.JSON = json;
    const target = { obj: creator.survey.getQuestionByName("country"), propertyName: "defaultValue", kind: <any>"value" };
    const kind = getAIPropertyKind("value");
    expect(kind.check(creator, target, "fr").ok).toBe(false);
    expect(kind.check(creator, target, "de").ok).toBe(true);
  });
  test("logicItem: writes the condition into the element actions and a trigger; old actions are cleared", () => {
    const creator = createAICreator();
    creator.JSON = json;
    const logic = new SurveyLogic(creator.survey, creator);
    const item = logic.items.filter(i => i.expression === "{country} = 'de'")[0];
    const target = { obj: creator.survey, propertyName: "logicItem", kind: <any>"logicItem", logicItem: item };
    const kind = getAIPropertyKind("logicItem");
    expect(kind.getValue(creator, target)).toEqual({ expression: "{country} = 'de'", actions: [{ type: "question_visibility", target: "comments" }] });
    const value = { expression: "{country} = 'us'", actions: [{ type: "question_visibility", target: "postcode" }, { type: "trigger_complete" }] };
    const res = kind.check(creator, target, value);
    expect(res.ok).toBe(true);
    kind.write(creator, target, res.value);
    expect(creator.survey.getQuestionByName("comments").visibleIf).toBeFalsy();
    expect(creator.survey.getQuestionByName("postcode").visibleIf).toBe("{country} = 'us'");
    expect(creator.survey.triggers.length).toBe(1);
    expect(creator.survey.triggers[0].getType()).toBe("completetrigger");
    expect(kind.check(creator, target, { expression: "{cuntry} = 'us'", actions: [{ type: "question_visibility", target: "postcode" }] }).ok).toBe(false);
  });
  test("property chat: propose_value -> rows card -> Accept writes once (one undo step); the request carries the kind", async () => {
    const { creator, panel, requests } = setup([turn([tc("propose_value", { value: [{ value: "us", text: "United States" }, { value: "de", text: "Germany" }, { value: "fr", text: "France" }], summary: "Adds France." })])]);
    const q: any = creator.survey.getQuestionByName("country");
    const chat: AIChatModel = panel.openProperty({ obj: q, propertyName: "choices", kind: "itemvalues" });
    expect(chat.chipText).toContain("country");
    expect(chat.examples.length).toBeGreaterThan(0);
    chat.send("add France");
    await flush();
    expect(requests[0].contextType).toBe("property");
    expect(requests[0].mode).toBe("propose");
    const ctx: any = requests[0].messages[0]["context"];
    expect(ctx.propertyKind).toBe("itemvalues");
    expect(ctx.target.currentValue.length).toBe(2);
    expect(q.choices.length).toBe(2);
    const card = chat.latestProposal;
    expect(card.proposal.rows.filter(r => r.status === "added").map(r => r.label)).toEqual(["fr"]);
    expect(card.proposal.note).toBe("Adds France.");
    expect(chat.accept()).toBe(true);
    expect(q.choices.length).toBe(3);
    creator.undo();
    expect(q.choices.length).toBe(2);
  });
  test("property chat: a failed check goes back to the model, the second proposal passes", async () => {
    const { creator, panel, requests } = setup([
      turn([tc("propose_value", { value: [{ type: "regexvalidator", regex: "[0-9]{4}" }], tests: { valid: ["1234 AB"], invalid: ["12345"] } })]),
      turn([tc("propose_value", { value: [{ type: "regexvalidator", regex: "^[0-9]{4} ?[A-Z]{2}$" }], tests: { valid: ["1234 AB"], invalid: ["12345"] } })]),
    ]);
    const q: any = creator.survey.getQuestionByName("postcode");
    const chat = panel.openProperty({ obj: q, propertyName: "validators", kind: "validators" });
    chat.send("only dutch postcodes");
    await flush();
    expect(requests.length).toBe(2);
    const p = chat.latestProposal.proposal;
    expect(p.blocked).toBe(false);
    expect(p.samples.every(s => s.ok)).toBe(true);
    expect(chat.accept()).toBe(true);
    expect(q.validators[0].regex).toBe("^[0-9]{4} ?[A-Z]{2}$");
  });
  test("property chat: Accept after the author changed the property is stale", async () => {
    const { creator, panel } = setup([turn([tc("propose_value", { value: { default: "Age" } })])]);
    const q: any = creator.survey.getQuestionByName("age");
    const chat = panel.openProperty({ obj: q, propertyName: "title", kind: "text" });
    chat.send("shorter");
    await flush();
    q.title = "Typed by the author";
    expect(chat.accept()).toBe(false);
    expect(chat.latestProposal.proposal.stale).toBe(true);
    expect(q.title).toBe("Typed by the author");
  });
  test("apply beyond: an info reply in a property chat moves the request to the element chat", async () => {
    const { creator, panel, requests } = setup([
      turn([tc("reply", { kind: "info", text: "Making it required is outside the choices." })]),
      turn([tc("update_elements", { changes: [{ address: { kind: "element", name: "country" }, properties: { isRequired: true } }] }), tc("reply", { kind: "info", text: "Done." })]),
    ]);
    const q: any = creator.survey.getQuestionByName("country");
    const chat = panel.openProperty({ obj: q, propertyName: "choices", kind: "itemvalues" });
    chat.send("and make it required");
    await flush();
    const reply = chat.messages[chat.messages.length - 1];
    expect(reply.showApplyBeyond).toBe(true);
    chat.applyBeyond();
    await flush();
    expect(panel.chat.contextType).toBe("element");
    expect(requests[1].contextType).toBe("element");
    expect(requests[1].messages[0]["text"]).toBe("and make it required");
    expect(q.isRequired).toBe(true);
  });
  test("element chat: writes inside the element apply; outside are RESTRICTED", async () => {
    const { creator, panel, requests } = setup([
      turn([
        tc("update_elements", { changes: [{ address: { kind: "element", name: "email" }, properties: { isRequired: true } }] }),
        tc("update_elements", { changes: [{ address: { kind: "element", name: "age" }, properties: { isRequired: true } }] }),
      ]),
      turn([tc("reply", { kind: "info", text: "Made e-mail required; age is outside this panel." })]),
    ]);
    const panelEl: any = creator.survey.getPanelByName("contact");
    const chat = panel.openElement(panelEl);
    expect(chat.chipText).toContain("contact");
    chat.send("make email and age required");
    await flush();
    expect(requests[0].contextType).toBe("element");
    expect(requests[0].mode).toBe("apply");
    expect((<any>requests[0].messages[0]).restrictions.scope.kind).toBe("element");
    expect(creator.survey.getQuestionByName("email").isRequired).toBe(true);
    expect(creator.survey.getQuestionByName("age").isRequired).toBe(false);
    const results = requests[1].messages.filter((m: any) => m.role === "tool").map((m: any) => m.result);
    expect(results[1].ok).toBe(false);
    expect(results[1].error).toBe("RESTRICTED");
    const card = chat.messages[chat.messages.length - 1];
    expect(card.kind).toBe("changes");
  });
  test("entry points: the element action is added with an AI server", () => {
    const creator = createAICreator({ aiServiceUrl: "http://ai.test/ai" });
    creator.JSON = json;
    const actions: Array<any> = [];
    addAIElementAction(creator, creator.survey.getQuestionByName("age"), actions);
    expect(actions.map(a => a.id)).toEqual(["svc-ai-element"]);
    const noAI = createAICreator();
    const none: Array<any> = [];
    addAIElementAction(noAI, creator.survey.getQuestionByName("age"), none);
    expect(none.length).toBe(0);
  });
  test("property context: target, kindInfo, owner element JSON, variables for texts", () => {
    const creator = createAICreator();
    creator.JSON = json;
    const ctx = buildAIPropertyContext(creator, { obj: creator.survey.getQuestionByName("comments"), propertyName: "title", kind: "text" }, 6000);
    expect(ctx.kind).toBe("property");
    expect(ctx.target.address).toEqual({ kind: "element", name: "comments" });
    expect(ctx.kindInfo.piping).toBeTruthy();
    expect(ctx.element.name).toBe("comments");
    expect(ctx.variables.map(v => v.name)).toContain("country");
  });
  test("reveal: Accept keeps the property grid (no rebuild, categories stay open) and the grid shows the new value", async () => {
    const { creator, panel } = setup([turn([tc("propose_value", { value: [{ value: "us", text: "United States" }, { value: "de", text: "Germany" }, { value: "fr", text: "France" }] })])]);
    const q: any = creator.survey.getQuestionByName("country");
    creator.propertyGridNavigationMode = "accordion";
    creator.selectElement(q);
    const grid: any = creator.propertyGrid;
    const choicesQ: any = grid.getQuestionByName("choices");
    // the accordion keeps one category open: the author works in Choices
    choicesQ.parent.expand();
    const chat = panel.openProperty({ obj: q, propertyName: "choices", kind: "itemvalues" });
    chat.send("add France");
    await flush();
    chat.highlightTarget(true);
    expect(chat.accept()).toBe(true);
    expect(creator.propertyGrid).toBe(grid);
    expect(choicesQ.parent.isExpanded).toBe(true);
    expect(choicesQ.visibleRows.length).toBe(3);
    expect(chat.latestProposal.proposal.applied).toBe(true);
    chat.revealApplied();
  });
  test("reveal: in the buttons mode the property grid stays on the category of the property after Accept", async () => {
    const { creator, panel } = setup([turn([tc("propose_value", { value: [{ value: "us", text: "United States" }, { value: "de", text: "Germany" }, { value: "fr", text: "France" }] })])]);
    const q: any = creator.survey.getQuestionByName("country");
    creator.propertyGridNavigationMode = "buttons";
    creator.selectElement(q, "choices");
    const grid: any = creator.propertyGrid;
    const page = grid.getQuestionByName("choices").page;
    expect(grid.currentPage).toBe(page);
    const chat = panel.openProperty({ obj: q, propertyName: "choices", kind: "itemvalues" });
    chat.send("add France");
    await flush();
    expect(chat.accept()).toBe(true);
    expect(creator.propertyGrid).toBe(grid);
    expect(grid.currentPage).toBe(page);
  });
  test("reveal: the mask is written through the property grid's mask editor, its panel shows the pattern", async () => {
    const { creator, panel } = setup([turn([tc("propose_value", { value: { maskType: "pattern", maskSettings: { pattern: "99-99" } }, tests: { valid: ["1234"], invalid: [] } })])]);
    const q: any = creator.survey.getQuestionByName("postcode");
    creator.selectElement(q);
    const grid: any = creator.propertyGrid;
    const chat = panel.openProperty({ obj: q, propertyName: "maskSettings", kind: "mask" });
    chat.send("two digits, dash, two digits");
    await flush();
    expect(chat.accept()).toBe(true);
    expect(creator.propertyGrid).toBe(grid);
    expect(q.maskType).toBe("pattern");
    expect(q.maskSettings.pattern).toBe("99-99");
    expect(grid.getQuestionByName("maskSettings").contentPanel.getQuestionByName("pattern").value).toBe("99-99");
  });
  test("reveal: the Logic tab keeps the written item open after Accept", async () => {
    const { creator, panel } = setup([turn([tc("propose_value", { value: { expression: "{country} = 'de'", actions: [{ type: "question_visibility", target: "comments" }, { type: "question_require", target: "postcode" }] } })])]);
    creator.makeNewViewActive("logic");
    const logic: any = creator.getPlugin("logic").model;
    const items: Array<any> = logic["visibleItems"];
    const index = items.map(i => i.expression).indexOf("{country} = 'de'");
    expect(index).toBeGreaterThan(-1);
    logic.matrixItems.visibleRows[index].showDetailPanel();
    expect(getAILogicOpenExpression(creator)).toBe("{country} = 'de'");
    const chat = panel.openProperty({ obj: creator.survey, propertyName: "logicItem", kind: "logicItem", logicItem: items[index] });
    chat.send("also make postcode required");
    await flush();
    expect(chat.accept()).toBe(true);
    expect(creator.survey.getQuestionByName("postcode").requiredIf).toBe("{country} = 'de'");
    const logic2: any = creator.getPlugin("logic").model;
    const index2 = logic2["visibleItems"].map(i => i.expression).indexOf("{country} = 'de'");
    expect(logic2.matrixItems.visibleRows[index2].isDetailPanelShowing).toBe(true);
    expect(getAILogicOpenExpression(creator)).toBe("{country} = 'de'");
  });
  test("reveal: a change line knows the changed properties", () => {
    const items = describeAIChanges([{ op: "update", kind: "question", name: "age", address: <any>{ kind: "element", name: "age" }, properties: ["isRequired"] },
      { op: "update", kind: "question", name: "age", address: <any>{ kind: "element", name: "age" }, properties: ["description"] }]);
    expect(items.length).toBe(1);
    expect(items[0].properties).toEqual(["isRequired", "description"]);
  });
});
