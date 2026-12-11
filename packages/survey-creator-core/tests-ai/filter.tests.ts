import { ActionContainer, QuestionMatrixDynamicModel, Serializer, settings as surveySettings } from "survey-core";
import { AIStepClient } from "survey-core/ai";
import { AIProtocolEngine, getAIChatSession, getAIString, openAIChat } from "survey-creator-core/ai";
import { aiOf, createAICreator } from "./ai-test-helper";
import { PropertyGridModelTester } from "../tests/property-grid/property-grid.base";

export * from "../src/components/link-value";
export * from "../src/property-grid/matrices";
export * from "../src/property-grid/condition";

// A Filter Control preset's expression: its variables are the fields of the records the control filters, so the
// chat sends survey-core's "filter" context and checks each propose_filter with survey-core's filter check.
const json = { elements: [
  { type: "matrixdynamic", name: "m", columns: [
    { name: "country", cellType: "dropdown", choices: ["de", "fr"] },
    { name: "age", cellType: "text", inputType: "number" }] },
  { type: "filter", name: "f", targetQuestion: "m", presets: [{ name: "adults", expression: "{age} > 18" }, { name: "blank" }] }] };

const enc = new TextEncoder();
function sse(events: Array<any>): any {
  const text = events.map(e => { const { type, ...rest } = e; return "event: " + type + "\ndata: " + JSON.stringify(rest) + "\n\n"; }).join("");
  return { ok: true, status: 200, body: new ReadableStream({ start(c) { c.enqueue(enc.encode(text)); c.close(); } }) };
}
let callId = 0;
const tc = (name: string, args: any) => ({ id: "c" + (++callId), name, args });
function turn(calls: Array<any>): Array<any> {
  const events: Array<any> = [];
  calls.forEach(c => events.push({ type: c.name === "ask_user" ? "ask_user" : c.name === "reply" ? "reply" : "tool_call", call: c }));
  events.push({ type: "assistant", message: { role: "assistant", toolCalls: calls, sig: "s" } }, { type: "done", stepsLeft: 3 });
  return events;
}
async function flush() {
  for (let i = 0; i < 20; i++) await new Promise(r => setTimeout(r, 0));
}
// prepare runs before the survey is loaded (creator.readOnly rebuilds the survey: a preset taken before it is detached)
function setup(steps: Array<any>, prepare?: (creator: any) => void) {
  const creator = createAICreator({ aiServiceUrl: "http://ai.test/ai" });
  if (!!prepare) prepare(creator);
  creator.JSON = json;
  const ai = aiOf(creator);
  const requests: Array<any> = [];
  const fetchFunc = async (url: string, init: any) => {
    requests.push(JSON.parse(init.body));
    return sse(steps[requests.length - 1] || []);
  };
  const filter: any = creator.survey.getQuestionByName("f");
  const preset: any = filter.presets[0];
  const writes: Array<string> = [];
  const open = () => openAIChat(creator, { obj: preset, propertyName: "expression", writeValue: (v: string) => { writes.push(v); preset.expression = v; } },
    new AIProtocolEngine(creator, new AIStepClient("http://ai.test/ai", fetchFunc)));
  return { creator, ai, filter, preset, requests, writes, open };
}

describe("AI plugin: the filter context of a Filter Control preset's expression", () => {
  test("the filter context fits a preset's expression; a question's condition stays an expression", () => {
    const { creator, ai, preset } = setup([]);
    expect(ai.findContext(ai.createTarget("propertyTitle", preset, "expression"))?.name, "#1").toBe("filter");
    expect(ai.findContext(ai.createTarget("propertyTitle", creator.survey.getQuestionByName("m"), "visibleIf"))?.name, "#2").toBe("expression");
    // a preset no control owns has no fields to filter by
    const loose: any = Serializer.createClass("filterpreset", { name: "loose", expression: "{age} > 1" });
    expect(ai.findContext(ai.createTarget("propertyTitle", loose, "expression"))?.name, "#3").not.toBe("filter");
    expect(ai.isContextButtonVisible(ai.createTarget("propertyTitle", preset, "expression")), "#4").toBe(true);
  });
  test("a conversation about a preset's expression sends the filter context and proposes a checked filter", async () => {
    const { preset, requests, writes, open } = setup([turn([tc("propose_filter", { value: "{country} = 'de'", title: "Germany" })])]);
    const model = open();
    expect([model.contextType, model.placeholder], "#1").toEqual(["filter", getAIString("aiex.filterPlaceholder")]);
    expect(model.chipText, "#2").toContain("adults");
    model.send("only Germany");
    await flush();
    const body: any = requests[0];
    expect([body.contextType, body.mode, body.client.name], "#3").toEqual(["filter", "propose", "survey-creator"]);
    const context = body.messages[0].context;
    expect([context.kind, context.currentValue], "#4").toEqual(["filter", "{age} > 18"]);
    expect(context.fields.map((f: any) => f.name), "#5").toEqual(["country", "age"]);
    const proposal = model.latestProposal.proposal;
    expect([proposal.value, proposal.blocked, proposal.current], "#6").toEqual(["{country} = 'de'", false, "{age} > 18"]);
    expect(model.accept(), "#7").toBe(true);
    expect(writes, "#8").toEqual(["{country} = 'de'"]);
    expect(preset.expression, "#9").toBe("{country} = 'de'");
  });
  test("a filter that fails the check goes back to the model; when the fixes run out it is blocked", async () => {
    const bad = () => turn([tc("propose_filter", { value: "{country} = 'xx'", title: "XX" })]);
    const { requests, writes, open } = setup([bad(), bad()]);
    const model = open();
    model.send("only XX");
    await flush();
    expect(requests.length, "#1").toBe(2);
    const toolResult = requests[1].messages.filter((m: any) => m.role === "tool")[0];
    expect([toolResult.name, toolResult.result.data.validation.ok], "#2").toEqual(["propose_filter", false]);
    expect(model.latestProposal.proposal.blocked, "#3").toBe(true);
    expect(model.accept(), "#4").toBe(false);
    expect(writes, "#5").toEqual([]);
  });
  test("the author changes the preset's expression while the AI works: Accept reports the proposal as stale", async () => {
    const { preset, writes, open } = setup([turn([tc("propose_filter", { value: "{country} = 'de'", title: "Germany" })])]);
    const model = open();
    model.send("only Germany");
    preset.expression = "{age} > 21";
    await flush();
    expect(model.accept(), "#1").toBe(false);
    expect([model.state, model.latestProposal.proposal.stale], "#2").toEqual(["stale", true]);
    expect(writes, "#3").toEqual([]);
  });
  test("the filter context's instructions go into the context it sends", async () => {
    const { ai, requests, open } = setup([turn([tc("propose_filter", { value: "{age} > 30", title: "30+" })])]);
    ai.contexts.modify("filter", { instructions: "Ages are whole years." });
    const model = open();
    model.send("older than 30");
    await flush();
    expect(requests[0].messages[0].context.instructions).toBe("Ages are whole years.");
  });
});

describe("AI plugin: the AI button of a filter preset's expression in the property grid", () => {
  let savedShowDialog: any;
  let dialogs: Array<any>;
  beforeEach(() => {
    savedShowDialog = surveySettings.showDialog;
    dialogs = [];
    surveySettings.showDialog = <any>((options: any) => {
      const footerToolbar = new ActionContainer();
      footerToolbar.setItems([{ id: "cancel", title: "Cancel" }, { id: "apply", title: "Apply" }]);
      const popup = { options: options, footerToolbar: footerToolbar };
      dialogs.push(popup);
      return popup;
    });
  });
  afterEach(() => { surveySettings.showDialog = savedShowDialog; });
  function getExpressionEditor(creator: any, index: number): any {
    const grid = new PropertyGridModelTester(creator.survey.getQuestionByName("f"), creator);
    const row = (<QuestionMatrixDynamicModel>grid.survey.getQuestionByName("presets")).visibleRows[index];
    row.showDetailPanel();
    return row.detailPanel.getQuestionByName("expression");
  }
  function getWand(question: any): any {
    return question.getTitleActions().filter((a: any) => a.id === "property-grid-expression-assistant")[0];
  }

  test("with the plugin the button opens the AI chat about the preset, without onAIExpressionRequest", () => {
    const creator = createAICreator({ aiServiceUrl: "http://ai.test/ai" });
    creator.JSON = json;
    const wand = getWand(getExpressionEditor(creator, 0));
    expect(!!wand, "#1").toBe(true);
    wand.action();
    const chat = getAIChatSession(creator);
    const preset = (<any>creator.survey.getQuestionByName("f")).presets[0];
    expect([chat.contextType, chat.target.obj === preset, chat.target.propertyName], "#2").toEqual(["filter", true, "expression"]);
    chat.target.writeValue("{age} > 30");
    expect(preset.expression, "#3").toBe("{age} > 30");
    expect(dialogs.length, "#4").toBe(0);
  });
  test("the plugin answers before the dialog of onAIExpressionRequest; a plugin without the filter context leaves the preset to the dialog", () => {
    const creator = createAICreator({ aiServiceUrl: "http://ai.test/ai" });
    creator.JSON = json;
    creator.onAIExpressionRequest.add(() => { });
    getWand(getExpressionEditor(creator, 0)).action();
    expect([dialogs.length, getAIChatSession(creator)?.contextType], "#1").toEqual([0, "filter"]);
    const other = createAICreator({ aiServiceUrl: "http://ai.test/ai" });
    other.JSON = json;
    other.onAIExpressionRequest.add(() => { });
    aiOf(other).updateOptions({ contexts: ["survey", "expression"] });
    getWand(getExpressionEditor(other, 0)).action();
    expect([dialogs.length, getAIChatSession(other)], "#2").toEqual([1, undefined]);
  });
});

describe("AI plugin: the application's restrictions hold in a filter preset's conversation", () => {
  const proposeThenReply = () => [turn([tc("propose_filter", { value: "{country} = 'de'", title: "Germany" })]), turn([tc("reply", { kind: "info", text: "ok" })])];
  const toolResult = (request: any) => request?.messages.filter((m: any) => m.role === "tool")[0]?.result;

  test("onChatOpening without setProperty: the request says so and propose_filter is refused", async () => {
    const { ai, preset, requests, writes, open } = setup(proposeThenReply());
    ai.onChatOpening.add((_, o) => { o.operations = o.operations.filter((op: string) => op !== "setProperty"); });
    const model = open();
    expect(model.contextType, "#1").toBe("filter");
    model.send("only Germany");
    await flush();
    expect(requests[0].messages[0].restrictions?.allowedOperations, "#2").toEqual([]);
    expect(toolResult(requests[1])?.error, "#3").toBe("RESTRICTED");
    expect([model.latestProposal, writes, preset.expression], "#4").toEqual([undefined, [], "{age} > 18"]);
  });
  test("onRequestRestrictions makes a filter conversation read-only", async () => {
    const { ai, requests, writes, open } = setup(proposeThenReply());
    const fired: Array<string> = [];
    ai.onRequestRestrictions.add((_, o) => { fired.push(o.propertyName); o.restrictions.readOnly = true; });
    const model = open();
    expect(model.isExplainOnly, "#1").toBe(true);
    model.send("only Germany");
    await flush();
    expect(fired.indexOf("expression") > -1, "#2").toBe(true);
    expect(requests[0].messages[0].restrictions?.readOnly, "#3").toBe(true);
    expect([toolResult(requests[1])?.error, writes], "#4").toEqual(["RESTRICTED", []]);
  });
  test("a read-only creator: the filter conversation only explains, propose_filter is refused", async () => {
    const { requests, writes, open } = setup(proposeThenReply(), (creator: any) => { creator.readOnly = true; });
    const model = open();
    expect([model.contextType, model.isExplainOnly], "#1").toEqual(["filter", true]);
    model.send("only Germany");
    await flush();
    expect([toolResult(requests[1])?.error, writes], "#2").toEqual(["RESTRICTED", []]);
  });
});
