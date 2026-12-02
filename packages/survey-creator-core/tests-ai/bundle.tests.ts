import * as fs from "fs";
import * as path from "path";
import { ConditionsParser } from "survey-core";
import { aiBundleData } from "../src/plugins/ai/protocol/bundle.generated";
import { getToolSchemas, validateBySchema } from "../src/plugins/ai/protocol/tools";

const pkgRoot = path.resolve(__dirname, "..");

async function loadGenerator(): Promise<any> {
  return await import(/* @vite-ignore */ "file:///" + path.join(pkgRoot, "scripts/ai-bundle/build-bundle.mjs").replace(/\\/g, "/"));
}

describe("AI instruction bundle (PROTOCOL sec. 8)", () => {
  test("bundle.generated.ts is in sync with src/plugins/ai/bundle (run npm run build:ai-bundle after editing it)", async () => {
    const gen = await loadGenerator();
    const { manifest, tools } = await gen.buildBundle();
    const current = fs.readFileSync(path.join(pkgRoot, "src/plugins/ai/protocol/bundle.generated.ts"), "utf8").replace(/\r\n/g, "\n");
    expect(current).toBe(gen.renderGeneratedTs(manifest, tools));
    expect(aiBundleData.bundleVersion).toBe(manifest.bundleVersion);
  });
  test("manifest: version range, limits, hashes for every file", async () => {
    const gen = await loadGenerator();
    const { manifest, files } = await gen.buildBundle();
    expect(manifest.protocol).toEqual(["1.0"]);
    expect(manifest.creatorRange).toMatch(/^>=\d+\.\d+\.0 <\d+\.\d+\.0$/);
    expect(manifest.limits.maxSteps).toBe(8);
    expect(manifest.limits.maxLoadsPerStep).toBe(6);
    expect(Object.keys(manifest.hashes).sort()).toEqual(Object.keys(files).sort());
    const ctx = manifest.contexts.expression;
    [ctx.root, ...ctx.always, ...Object.keys(ctx.loadable).map(k => ctx.loadable[k])].forEach(f => expect(files[f]).toBeDefined());
  });
  test("survey-core's JSON guide: json:<name> files in the survey, element and property contexts, not in expression", async () => {
    const gen = await loadGenerator();
    const { manifest, files } = await gen.buildBundle();
    expect(manifest.jsonGuideVersion).toMatch(/^\d+\.\d+\.\d+/);
    ["survey", "element", "property"].forEach(c => {
      expect(manifest.contexts[c].loadable["json:rating"]).toBe("json/rating.md");
      expect(manifest.contexts[c].loadable["json:types"]).toBe("json/types.md");
      expect(manifest.contexts[c].loadable["pattern:masks"]).toBe("skills/masks.md");
    });
    expect(Object.keys(manifest.contexts.expression.loadable).filter(n => /^(json|pattern):/.test(n))).toEqual([]);
    Object.keys(manifest.contexts).forEach(c => expect(manifest.contexts[c].loadableJsonGuide).toBeUndefined());
    expect(files["json/rating.md"]).toContain("rateMax");
  });
  test("splitJsonGuide: a file per class section and per listed top section; other sections are left out", async () => {
    const gen = await loadGenerator();
    const text = "# Guide\nintro\n## Output rules\nrules\n## Question types\ntypes intro\n### `rating`\nrating body\n" +
      "### `text` (extends question)\ntext body\n## Choices\nchoices body\n## Rules\nrules body\n";
    expect(gen.splitJsonGuide(text)).toEqual({
      types: "# Question types\ntypes intro\n",
      rating: "# `rating` (Question types)\nrating body\n",
      text: "# `text` (Question types)\ntext body\n",
      choices: "# Choices\nchoices body\n",
    });
  });
  test("generated expression-syntax.md: valid examples parse, invalid ones do not", async () => {
    const gen = await loadGenerator();
    const { files } = await gen.buildBundle();
    const text: string = files["contexts/expression/expression-syntax.md"];
    const lines = text.split("\n").filter(l => /^- (valid|INVALID): `/.test(l));
    expect(lines.length).toBeGreaterThan(20);
    lines.forEach(line => {
      const isValid = line.indexOf("- valid:") === 0;
      const expression = line.substring(line.indexOf("`") + 1, line.indexOf("`", line.indexOf("`") + 1));
      const parsed = new ConditionsParser().parseExpression(expression);
      expect({ expression, parses: !!parsed }).toEqual({ expression, parses: isValid });
    });
  });
  test("tool schemas: 11 tools for expression/propose, only load_instructions on the server, enum = loadable names", () => {
    const tools = getToolSchemas("expression", "propose");
    expect(tools.map(t => t.name).sort()).toEqual(["ask_user", "get_element", "get_expression_context", "get_outline", "get_property_schema",
      "list_questions", "load_instructions", "reply", "search_elements", "select_element", "set_property"]);
    expect(tools.filter(t => t.side === "server").map(t => t.name)).toEqual(["load_instructions"]);
    const load = tools.filter(t => t.name === "load_instructions")[0];
    // the enum lists every context's names (the server accepts only the names of the request's context)
    const names: Array<string> = load.inputSchema.properties.name.enum;
    Object.keys(aiBundleData.contexts).forEach(c => Object.keys(aiBundleData.contexts[c].loadable).forEach(n => expect(names).toContain(n)));
    const check = (schema: any) => {
      if (schema.type === "object") {
        expect(schema.additionalProperties).toBe(false);
        Object.keys(schema.properties || {}).forEach(k => check(schema.properties[k]));
      }
      if (schema.type === "array") check(schema.items);
    };
    tools.forEach(t => check(t.inputSchema));
  });
  test("validateBySchema: types, caps, required, extra fields", () => {
    const setProperty = getToolSchemas("expression", "propose").filter(t => t.name === "set_property")[0].inputSchema;
    expect(validateBySchema(setProperty, { address: { kind: "element", name: "age" }, property: "visibleIf", value: "{a} > 1" })).toEqual([]);
    expect(validateBySchema(setProperty, { address: { kind: "element", name: "age" }, property: "visibleIf" }).join()).toContain("value: required");
    expect(validateBySchema(setProperty, { address: { kind: "nope" }, property: "visibleIf", value: "" }).join()).toContain("must be one of");
    expect(validateBySchema(setProperty, { address: { kind: "element" }, property: "visibleIf", value: "x".repeat(4001) }).join()).toContain("longer than");
    expect(validateBySchema(setProperty, { address: { kind: "element" }, property: "p", value: "", extra: 1 }).join()).toContain("extra: not allowed");
  });
  test("instructions: safety has the data-delimiter rule; root.md names only loadable files", () => {
    const safety = fs.readFileSync(path.join(pkgRoot, "src/plugins/ai/bundle/shared/safety.md"), "utf8");
    expect(safety).toContain("<survey_data>");
    const root = fs.readFileSync(path.join(pkgRoot, "src/plugins/ai/bundle/contexts/expression/root.md"), "utf8");
    const section = root.substring(root.indexOf("`load_instructions`"));
    const names = (section.match(/`([a-z-]+)`/g) || []).map(s => s.replace(/`/g, "")).filter(n => n !== "load_instructions");
    expect(names.sort()).toEqual(Object.keys(aiBundleData.contexts.expression.loadable).sort());
  });
});
