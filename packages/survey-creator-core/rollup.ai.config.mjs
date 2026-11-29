import fs from "fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { createEsmConfig, createUmdConfig } from "../../rollup.helpers.mjs";
import process from "process";
import pkg from "./package.json" with { type: "json" };

const __dirname = dirname(fileURLToPath(import.meta.url));
const buildPath = resolve(__dirname, "build");

// Same contract as rollup.collaboration.config.mjs: consumers compiled with "moduleResolution": "node" resolve
// "survey-creator-core/ai" as a directory, so the root index.d.ts is written by hand. build/ai/ also holds the
// instruction bundle the AI server loads (build/ai/bundle, written by scripts/ai-bundle/build-bundle.mjs).
const typingsPath = resolve(buildPath, "ai");
fs.mkdirSync(typingsPath, { recursive: true });
fs.writeFileSync(resolve(typingsPath, "index.d.ts"), "export * from \"./entries/ai\";\n", "utf8");

// The AI assistant is bundled apart from the main entry: a creator without it ships neither its JS nor its CSS.
// `survey-creator-core` is external, so the plugin shares the creator's classes (instanceof checks).
export default () => {
  return [
    createEsmConfig({
      input: { "ai": resolve(__dirname, "./src/entries/ai.ts") },
      dir: resolve(buildPath, "fesm"),
      external: ["survey-core", "survey-creator-core"],
      tsconfig: resolve(__dirname, "tsconfig.ai.json"),
      version: pkg.version,
      useEsbuild: true
    }),
    createUmdConfig({
      input: { "ai": resolve(__dirname, "./src/entries/ai.ts") },
      tsconfig: resolve(__dirname, "tsconfig.ai.json"),
      external: ["survey-core", "survey-creator-core"],
      dir: resolve(buildPath),
      declarationDir: resolve(buildPath, "ai"),
      globals: { "survey-core": "Survey", "survey-creator-core": "SurveyCreatorCore" },
      globalName: "SurveyCreatorAI",
      emitCss: true,
      emitMinified: process.env.emitMinified === "true",
      version: pkg.version,
    })
  ];
};
