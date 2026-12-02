/* eslint-env node */
/* eslint-disable no-console */
// Builds the AI instruction bundle (PROTOCOL.md section 8): copies src/plugins/ai/bundle to build/ai/bundle, generates
// expression-syntax.md from survey-core's parser-tested guide, fills the load_instructions enum, hashes
// every file and writes manifest.json. Also writes src/plugins/ai/protocol/bundle.generated.ts, so the
// browser bundle carries the same tool schemas and bundleVersion the server loads.
// Usage: node scripts/ai-bundle/build-bundle.mjs [--check]   (--check: fail when the generated TS is stale)
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const pkgRoot = path.resolve(__dirname, "../..");
const srcRoot = path.join(pkgRoot, "src/plugins/ai/bundle");
const generatedTs = path.join(pkgRoot, "src/plugins/ai/protocol/bundle.generated.ts");

const lf = (text) => text.replace(/\r\n/g, "\n");
const sha256 = (text) => crypto.createHash("sha256").update(text, "utf8").digest("hex");

function listFiles(dir, base = dir) {
  const res = [];
  for (const name of fs.readdirSync(dir).sort()) {
    const full = path.join(dir, name);
    if (fs.statSync(full).isDirectory()) res.push(...listFiles(full, base));
    else res.push(path.relative(base, full).replace(/\\/g, "/"));
  }
  return res;
}

export function renderExpressionSyntax(sections, guideVersion) {
  const lines = [
    "# Expression syntax",
    "",
    `Generated from survey-core expressionGuideSections (guide version ${guideVersion}). Every example marked`,
    "valid parses with the SurveyJS expression parser; every example marked invalid does not.",
    "",
  ];
  for (const section of sections) {
    lines.push(`## ${section.title}`, "", section.text, "");
    for (const ex of section.examples) {
      const note = ex.note ? ` - ${ex.note}` : "";
      lines.push(`- ${ex.isValid ? "valid" : "INVALID"}: \`${ex.expression}\`${note}`);
    }
    lines.push("");
  }
  return lines.join("\n");
}

// survey-core's survey JSON authoring guide (build/llms/survey-json-authoring.md, generated from the library's own
// sources on every release by `survey-utils generate-doc`). Every "### `name`" section becomes json/<name>.md; the
// top-level sections below become json/<slug>.md. "Output rules" is left out: it is about answering with a whole
// survey, while the assistant changes the survey through tools.
const jsonGuideTopSections = {
  "The shape of a survey": "survey-shape",
  "Question types": "types",
  "Choices": "choices",
  "Localizable strings": "localizable",
  "Expressions": "expressions",
  "Composite structures": "composite",
};

export function splitJsonGuide(text) {
  const out = {};
  let top = "";
  let key = undefined;
  let lines = [];
  const flush = () => {
    const body = lines.join("\n").trim();
    if (key && body) {
      if (out[key] !== undefined) throw new Error("ai-bundle: duplicate JSON guide section " + key);
      out[key] = body + "\n";
    }
    key = undefined;
    lines = [];
  };
  for (const line of text.split("\n")) {
    const h2 = /^## (.+)$/.exec(line);
    const h3 = /^### `([^`]+)`/.exec(line);
    if (h2) {
      flush();
      top = h2[1].trim();
      key = jsonGuideTopSections[top];
      if (key) lines.push("# " + top);
      continue;
    }
    if (h3) {
      flush();
      key = h3[1];
      lines.push("# `" + key + "` (" + top + ")");
      continue;
    }
    if (key) lines.push(line);
  }
  flush();
  return out;
}

export async function buildBundle() {
  const pkg = JSON.parse(fs.readFileSync(path.join(pkgRoot, "package.json"), "utf8"));
  const surveyCore = await import(pathToFileURL(path.join(pkgRoot, "node_modules/survey-core/fesm/survey-core.mjs")).href);
  const source = JSON.parse(fs.readFileSync(path.join(srcRoot, "manifest.source.json"), "utf8"));
  const files = {};
  for (const rel of listFiles(srcRoot)) {
    if (rel === "manifest.source.json") continue;
    files[rel] = lf(fs.readFileSync(path.join(srcRoot, rel), "utf8"));
  }
  files["contexts/expression/expression-syntax.md"] = renderExpressionSyntax(surveyCore.expressionGuideSections, surveyCore.expressionGuideVersion);

  // contexts with "loadableJsonGuide": true can load every section of survey-core's JSON guide as json:<name>
  const jsonGuidePath = path.join(pkgRoot, "node_modules/survey-core/llms/survey-json-authoring.md");
  if (!fs.existsSync(jsonGuidePath)) {
    throw new Error("ai-bundle: missing " + jsonGuidePath + ": run `npm run build:doc` (or `npm run build:all`) in survey-library's packages/survey-core");
  }
  const jsonGuide = lf(fs.readFileSync(jsonGuidePath, "utf8"));
  const jsonGuideVersion = (/Generated from survey-core (\S+)/.exec(jsonGuide) || [])[1] || "unknown";
  const jsonSections = splitJsonGuide(jsonGuide);
  Object.keys(jsonSections).forEach(name => { files["json/" + name + ".md"] = jsonSections[name]; });
  Object.values(source.contexts).forEach(ctx => {
    if (ctx.loadableJsonGuide) Object.keys(jsonSections).forEach(name => { ctx.loadable["json:" + name] = "json/" + name + ".md"; });
    delete ctx.loadableJsonGuide;
  });

  const tools = [];
  for (const rel of Object.keys(files).filter(f => f.startsWith("tools/")).sort()) {
    const tool = JSON.parse(files[rel]);
    if (tool.name === "load_instructions") {
      // every context's names; the server accepts only the names of the request's context
      const names = [];
      Object.values(source.contexts).forEach(ctx => Object.keys(ctx.loadable).forEach(n => { if (!names.includes(n)) names.push(n); }));
      tool.inputSchema.properties.name.enum = names;
      files[rel] = JSON.stringify(tool, null, 2) + "\n";
    }
    tools.push(tool);
  }
  for (const ctx of Object.values(source.contexts)) {
    // variants: files the server adds by a field of the context (the property context: one file per propertyKind)
    const variants = ctx.variants ? Object.values(ctx.variants.files) : [];
    for (const file of [ctx.root, ...ctx.always, ...Object.values(ctx.loadable), ...variants]) {
      if (files[file] === undefined) throw new Error("ai-bundle: missing file " + file);
    }
  }
  const hashes = {};
  Object.keys(files).sort().forEach(rel => { hashes[rel] = sha256(files[rel]); });
  const allHash = sha256(Object.keys(hashes).sort().map(k => k + ":" + hashes[k]).join("\n"));
  const [major, minor] = pkg.version.split(".").map(Number);
  const manifest = {
    bundleVersion: pkg.version + "+" + allHash.substring(0, 8),
    protocol: source.protocol,
    creatorRange: `>=${major}.${minor}.0 <${major}.${minor + 1}.0`,
    guideVersion: surveyCore.expressionGuideVersion,
    jsonGuideVersion,
    contexts: source.contexts,
    limits: source.limits,
    hashes,
  };
  return { manifest, files, tools };
}

export function renderGeneratedTs(manifest, tools) {
  const data = {
    bundleVersion: manifest.bundleVersion,
    protocol: manifest.protocol,
    creatorRange: manifest.creatorRange,
    guideVersion: manifest.guideVersion,
    limits: manifest.limits,
    contexts: manifest.contexts,
    tools,
  };
  return "/* eslint-disable */\n" +
    "// GENERATED by scripts/ai-bundle/build-bundle.mjs from src/plugins/ai/bundle. Do not edit; run `npm run build:ai-bundle`.\n" +
    "export const aiBundleData: any = " + JSON.stringify(data, null, 2) + ";\n";
}

async function main() {
  const check = process.argv.includes("--check");
  const { manifest, files, tools } = await buildBundle();
  const ts = renderGeneratedTs(manifest, tools);
  if (check) {
    const current = fs.existsSync(generatedTs) ? lf(fs.readFileSync(generatedTs, "utf8")) : "";
    if (current !== ts) {
      console.error("ai-bundle: src/plugins/ai/protocol/bundle.generated.ts is stale. Run npm run build:ai-bundle.");
      process.exit(1);
    }
    console.log("ai-bundle: up to date", manifest.bundleVersion);
    return;
  }
  const out = path.join(pkgRoot, "build/ai/bundle");
  fs.rmSync(out, { recursive: true, force: true });
  for (const [rel, text] of Object.entries(files)) {
    fs.mkdirSync(path.dirname(path.join(out, rel)), { recursive: true });
    fs.writeFileSync(path.join(out, rel), text, "utf8");
  }
  fs.writeFileSync(path.join(out, "manifest.json"), JSON.stringify(manifest, null, 2) + "\n", "utf8");
  fs.writeFileSync(generatedTs, ts, "utf8");
  console.log("ai-bundle:", manifest.bundleVersion, Object.keys(files).length, "files");
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch(e => { console.error(e); process.exit(1); });
}
