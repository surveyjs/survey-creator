import fs from "fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { createEsmConfig, createUmdConfig } from "../../rollup.helpers.mjs";
import process from "process";
import pkg from "./package.json" with { type: "json" };

const __dirname = dirname(fileURLToPath(import.meta.url));
const buildPath = resolve(__dirname, "build");

// survey-creator-core/ai/prompts: the prompts of Survey Creator's AI assistant, data only, for an AI server and for a
// creator that builds the prompts itself. It imports no Survey Creator code: survey-core and survey-core/ai/prompts are
// external (the expression guide and the shared tools come from the caller's survey-core). Same typings contract as
// rollup.ai.config.mjs: the root index.d.ts is written by hand.
const typingsPath = resolve(buildPath, "ai", "prompts");
fs.mkdirSync(typingsPath, { recursive: true });
fs.writeFileSync(resolve(typingsPath, "index.d.ts"), "export * from \"./entries/ai/prompts\";\n", "utf8");

// md and json of the prompts are imported as text ("./root.md?raw", as Vite reads them in the tests), with LF line
// ends whatever git checked out
function rawText() {
  return {
    name: "survey-raw-text",
    resolveId(source, importer) {
      if (!source.endsWith("?raw") || !importer) return null;
      return resolve(dirname(importer), source.slice(0, -"?raw".length)) + "?raw";
    },
    load(id) {
      if (!id.endsWith("?raw")) return null;
      const text = fs.readFileSync(id.slice(0, -"?raw".length), "utf8").replace(/\r\n/g, "\n");
      return "export default " + JSON.stringify(text) + ";";
    },
  };
}
// the helpers take no extra plugins: the text plugin goes first, before any other resolves the imports
const withRawText = (config) => Object.assign(config, { plugins: [rawText()].concat(config.plugins) });
const input = { "ai/prompts": resolve(__dirname, "./src/entries/ai/prompts.ts") };
const external = ["survey-core", "survey-core/ai/prompts"];

export default () => {
  return [
    withRawText(createEsmConfig({
      input: input,
      dir: resolve(buildPath, "fesm"),
      external: external,
      tsconfig: resolve(__dirname, "tsconfig.ai.prompts.json"),
      version: pkg.version,
      useEsbuild: true
    })),
    withRawText(createUmdConfig({
      input: input,
      tsconfig: resolve(__dirname, "tsconfig.ai.prompts.json"),
      external: external,
      dir: resolve(buildPath),
      declarationDir: resolve(buildPath, "ai", "prompts"),
      globals: { "survey-core": "Survey", "survey-core/ai/prompts": "SurveyAIPrompts" },
      globalName: "SurveyCreatorAIPrompts",
      emitMinified: process.env.emitMinified === "true",
      version: pkg.version,
    }))
  ];
};
