import { expressionGuideSections } from "survey-core";
import { buildAIPrompt, mergeAIPrompts, prepareAIStep } from "survey-core/ai";
import { surveyCorePrompts } from "survey-core/ai/prompts";
import { creatorPrompts } from "survey-creator-core/ai/prompts";

// survey-creator-core/ai/prompts: the prompts of Survey Creator's AI assistant, data only, for an AI server and for a
// creator that builds the prompts itself.
const files = creatorPrompts.files;
// loaded: the instruction names loaded at an earlier step of the request (a skill brings its tools)
const request = (contextType: string, context: any, loaded: Array<string> = [], restrictions?: any): any => ({ protocol: "1.0",
  client: { name: "survey-creator" }, contextType: contextType, mode: contextType === "survey" || contextType === "element" ? "apply" : "propose",
  requestId: "q1", conversationId: "c1", step: loaded.length > 0 ? 1 : 0, locale: { ui: "en", editing: "" },
  messages: [{ role: "user", text: "hi", context: context, restrictions: restrictions }].concat(loaded.length === 0 ? [] : <any>[
    { role: "assistant", toolCalls: [{ id: "g1", name: "get_outline", args: {} }], loadedInstructions: loaded, sig: "" },
    { role: "tool", toolCallId: "g1", name: "get_outline", result: { ok: true, data: {} } }]) });
const promptOf = (contextType: string, context: any = {}, loaded: Array<string> = [], restrictions?: any) => {
  const r = request(contextType, context, loaded, restrictions);
  return buildAIPrompt(prepareAIStep(mergeAIPrompts([surveyCorePrompts, creatorPrompts]), r).plan, r);
};
const toolNames = (prompt: any): Array<string> => prompt.tools.map((t: any) => t.name);
// the skills of the survey assistant and the tools each brings
const skills: { [name: string]: Array<string> } = {
  "add": ["add_elements", "get_property_schema", "select_element"],
  "change": ["get_property_schema", "select_element", "update_elements"],
  "move-remove": ["move_element", "remove_elements", "select_element"],
  "logic": ["get_expression_context", "update_elements"],
  "translate": ["update_elements"],
};
const baseTools = ["ask_user", "get_element", "get_outline", "load_instructions", "reply", "search_elements"];
// about 4 characters a token, as the checks of the browser's prompts count
const tokens = (prompt: any): number => Math.ceil((prompt.system.length + JSON.stringify(prompt.tools).length) / 4);

describe("survey-creator-core/ai/prompts: the prompts of Survey Creator's contexts", () => {
  test("Survey Creator's four contexts; with survey-core's prompts the filter too", () => {
    expect([creatorPrompts.name, creatorPrompts.protocol, Object.keys(mergeAIPrompts(creatorPrompts).contexts)], "#1")
      .toEqual(["survey-creator", ["1.0"], ["expression", "survey", "property", "element"]]);
    expect(Object.keys(mergeAIPrompts([surveyCorePrompts, creatorPrompts]).contexts), "#2")
      .toEqual(["filter", "expression", "survey", "property", "element"]);
  });
  test("the safety text first, then the context's root, then the locale line of the Creator UI", () => {
    const system = promptOf("expression").system;
    expect(system.indexOf(files["shared/safety.md"].trim()), "#1").toBe(0);
    expect(system, "#2").toContain(files["contexts/expression/root.md"].trim());
    expect(system.endsWith("The Creator UI locale is \"en\"; the survey editing locale is \"default\"."), "#3").toBe(true);
  });
  test("a property context gets the file of its propertyKind", () => {
    expect(promptOf("property", { propertyKind: "mask" }).system, "#1").toContain(files["contexts/property/mask.md"].trim());
    expect(promptOf("property", { propertyKind: "mask" }).system, "#2").not.toContain(files["contexts/property/itemvalues.md"].trim());
  });
  test("the full expression syntax of survey-core's guide", () => {
    const text = files["contexts/expression/expression-syntax.md"];
    expect(text.indexOf("# Expression syntax\n"), "#1").toBe(0);
    expressionGuideSections.forEach(s => expect(text, s.title).toContain("## " + s.title + "\n"));
  });
  test("ask_user and reply are survey-core's own schemas", () => {
    ["ask_user", "reply"].forEach(name => expect(creatorPrompts.tools["1.0"].filter(t => t.name === name)[0], name)
      .toBe(surveyCorePrompts.tools["1.0"].filter(t => t.name === name)[0]));
  });
  test("load_instructions offers the names every context may load", () => {
    const tool = promptOf("expression").tools.filter(t => t.name === "load_instructions")[0];
    expect(tool.parameters.properties.name.enum).toEqual(["expression-syntax", "functions", "scopes", "clarify", "explain", "refusal",
      "add", "change", "move-remove", "logic", "translate", "question-types", "pattern:masks", "pattern:other-choice", "pattern:slider-binding"]);
  });
  test("the survey assistant's first prompt offers the reads, ask_user, reply and load_instructions only", () => {
    ["survey", "element"].forEach(type => expect(toolNames(promptOf(type)), type).toEqual(baseTools));
  });
  test("each skill brings its instructions and its tools", () => {
    ["survey", "element"].forEach(type => Object.keys(skills).forEach(skill => {
      const prompt = promptOf(type, {}, [skill]);
      expect(toolNames(prompt).filter(n => baseTools.indexOf(n) < 0), type + " " + skill + " tools").toEqual(skills[skill]);
      expect(prompt.system, type + " " + skill + " file").toContain(files["contexts/survey/skills/" + skill + ".md"].trim());
    }));
  });
  test("a tool whose operation the restrictions do not allow is not offered", () => {
    const names = toolNames(promptOf("survey", {}, ["move-remove"], { allowedOperations: ["setProperty", "addElement", "moveElement", "select"] }));
    expect([names.indexOf("move_element") > -1, names.indexOf("remove_elements")]).toEqual([true, -1]);
  });
  test("the write and navigation tools name their operation", () => {
    const operation = (name: string) => creatorPrompts.tools["1.0"].filter(t => t.name === name)[0].operation;
    expect(["add_elements", "update_elements", "remove_elements", "move_element", "select_element", "set_property", "propose_value"].map(operation))
      .toEqual(["addElement", "setProperty", "removeElement", "moveElement", "select", "setProperty", "setProperty"]);
  });
  test("small enough for a model on the device: the first prompt at most 2500 tokens, a skill adds at most 1500", () => {
    ["survey", "element"].forEach(type => {
      const base = tokens(promptOf(type));
      expect(base, type).toBeLessThanOrEqual(2500);
      Object.keys(skills).forEach(skill => expect(tokens(promptOf(type, {}, [skill])) - base, type + " " + skill).toBeLessThanOrEqual(1500));
    });
  });
  test("the texts have LF line ends whatever git checked out", () => {
    Object.keys(files).forEach(f => expect(files[f].indexOf("\r"), f).toBe(-1));
  });
});
