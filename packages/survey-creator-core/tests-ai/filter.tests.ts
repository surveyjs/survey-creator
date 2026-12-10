import { AIStepClient, Serializer } from "survey-core";
import { AIProtocolEngine, getAIString, openAIChat } from "survey-creator-core/ai";
import { aiOf, createAICreator } from "./ai-test-helper";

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
function setup(steps: Array<any>) {
  const creator = createAICreator({ aiServiceUrl: "http://ai.test/ai" });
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
