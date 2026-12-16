import { expressionGuideSections } from "survey-core";
import { buildAIPrompt, mergeAIPrompts, prepareAIStep } from "survey-core/ai";
import { surveyCorePrompts } from "survey-core/ai/prompts";
import { creatorPrompts } from "survey-creator-core/ai/prompts";

// survey-creator-core/ai/prompts: the prompts of Survey Creator's AI assistant, data only, for an AI server and for a
// creator that builds the prompts itself.
const files = creatorPrompts.files;
const request = (contextType: string, context: any): any => ({ protocol: "1.0", client: { name: "survey-creator" }, contextType: contextType,
  mode: contextType === "survey" || contextType === "element" ? "apply" : "propose", requestId: "q1", conversationId: "c1", step: 0,
  locale: { ui: "en", editing: "" }, messages: [{ role: "user", text: "hi", context: context }] });
const promptOf = (contextType: string, context: any = {}) => {
  const r = request(contextType, context);
  return buildAIPrompt(prepareAIStep(mergeAIPrompts([surveyCorePrompts, creatorPrompts]), r).plan, r);
};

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
      "question-types", "logic", "localization", "pattern:masks", "pattern:other-choice", "pattern:slider-binding"]);
  });
  test("the texts have LF line ends whatever git checked out", () => {
    Object.keys(files).forEach(f => expect(files[f].indexOf("\r"), f).toBe(-1));
  });
});
