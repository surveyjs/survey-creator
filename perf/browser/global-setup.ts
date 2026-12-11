import * as fs from "node:fs";
import * as path from "node:path";
import { execSync } from "node:child_process";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";
import { runnerRoot, resolveTargetDir, checkBuildFresh, creatorCoreInputs, uiSrc, creatorCoreBuildHint, uiBuildHint,
  coreBuildHint, libraryUiBuildHint, suiteOf } from "../harness/node/build.ts";
import type { BrowserSuite } from "../harness/ids.ts";
import { buildStamp } from "../core/stamp.ts";
import type { BuildStamp } from "../core/stamp.ts";
import { browserDir, cacheDir, react19Dir, vue3Dir, angularDir, pinnedDirs, servedBuilds } from "./paths.ts";
import type { ServedBuild } from "./paths.ts";

// Before a browser suite (03), adapted from survey-library perf/browser/global-setup.ts: the build checks (the creator
// builds against their src, the library builds only for existence), the suite's pinned framework installed and
// bundled (React 19, Vue 3, or the Angular app with survey-angular-ui and survey-creator-angular linked in), the page
// harness bundled with the builds external, the bundle check, and the stamps of the served builds.
const require = createRequire(import.meta.url);

export const stampsFile = path.join(cacheDir, "build-stamps.json");
// The page bundle holds the harness and the scenarios only (about 0.1 MB unminified). survey-core, the creator builds
// and the huge fixture are 1.5-2.1 MB each, so any one of them inside it breaks this limit.
export const pageBundleLimit = 500 * 1024;
// What must never be in the page bundle: survey-core and creator code, and fixture data (q2187 is a question of huge
// that no scenario names; the fixtures reach the page only as evaluate arguments).
export const pageBundleForbidden: Array<{ pattern: RegExp, what: string }> = [
  { pattern: /class SurveyCreatorModel\b/, what: "survey-creator-core code (class SurveyCreatorModel)" },
  { pattern: /class SurveyModel\b/, what: "survey-core code (class SurveyModel)" },
  { pattern: /\bq2187\b/, what: "fixture data (q2187, a question of huge)" }
];

function esbuild(): any {
  try {
    return require(require.resolve("esbuild", { paths: [runnerRoot] }));
  } catch(e) {
    throw new Error("esbuild is missing from the root node_modules (a transitive dependency of rollup-plugin-esbuild): run npm install at the root");
  }
}

// Installs the exact pins of a perf/<framework> folder unless they are installed already.
export function ensurePinned(dir: string): void {
  const pins = JSON.parse(fs.readFileSync(path.join(dir, "package.json"), "utf8")).dependencies;
  const installed = (name: string): string | undefined => {
    const file = path.join(dir, "node_modules", name, "package.json");
    return fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")).version : undefined;
  };
  if (Object.keys(pins).every((name: string) => installed(name) === pins[name])) return;
  // One command string: Node 24 warns (DEP0190) when arguments are passed to a shell, which npm.cmd needs on Windows.
  execSync("npm install --prefix \"" + dir + "\" --no-package-lock --no-audit --no-fund", { stdio: "inherit" });
}

export async function bundleReact19(): Promise<void> {
  const entry = "import * as React from \"react\";\nimport * as ReactDOM from \"react-dom\";\nimport * as ReactDOMClient from \"react-dom/client\";\n" +
    "window.React = React;\nwindow.ReactDOM = ReactDOM;\nwindow.ReactDOMClient = ReactDOMClient;\n";
  await esbuild().build({ stdin: { contents: entry, resolveDir: react19Dir, loader: "js" }, bundle: true, minify: true, format: "iife",
    platform: "browser", define: { "process.env.NODE_ENV": "\"production\"" }, outfile: path.join(cacheDir, "react19.js"), logLevel: "error" });
}

export function copyVue3(): void {
  fs.copyFileSync(path.join(vue3Dir, "node_modules", "vue", "dist", "vue.global.prod.js"), path.join(cacheDir, "vue3.js"));
}

// The Angular page app: perf/browser/angular-entry.ts with the pinned Angular of perf/angular, production mode. The
// survey-angular-ui and survey-creator-angular builds are partial-Ivy (ng-packagr), so they and the Angular packages
// go through Angular's linker. Every @angular/*, rxjs, tslib and zone.js import resolves to perf/angular. survey-core
// and survey-creator-core are window.Survey and window.SurveyCreatorCore, the builds the page loads; the icons of
// survey-angular-ui come from the same survey-core build, as the other library UI builds bundle them.
export async function bundleAngular(coreDir: string, libraryUiDir: string, uiDir: string): Promise<void> {
  const builds = servedBuilds("angular");
  const ngRequire = createRequire(path.join(angularDir, "package.json"));
  const babel = ngRequire("@babel/core");
  const linker = (await import(pathToFileURL(ngRequire.resolve("@angular/compiler-cli/linker/babel")).href)).default;
  const globals: { [name: string]: string } = { "survey-core": "Survey", "survey-creator-core": "SurveyCreatorCore" };
  const plugin = {
    name: "perf-angular",
    setup(build: any): void {
      build.onResolve({ filter: /^survey-(creator-)?core$/ }, (a: any) => ({ path: a.path, namespace: "perf-global" }));
      build.onLoad({ filter: /.*/, namespace: "perf-global" }, (a: any) => ({ contents: "module.exports = window." + globals[a.path] + ";", loader: "js" }));
      build.onResolve({ filter: /^survey-core\/icons\/[\w-]+$/ }, (a: any) => ({ path: path.join(coreDir, a.path.substring("survey-core/".length) + ".js") }));
      build.onResolve({ filter: /^survey-angular-ui$/ }, () => ({ path: path.join(libraryUiDir, (builds.libui.linked as Array<string>)[0]) }));
      build.onResolve({ filter: /^survey-creator-angular$/ }, () => ({ path: path.join(uiDir, (builds.ui.linked as Array<string>)[0]) }));
      build.onResolve({ filter: /^(@angular\/|rxjs|tslib$|zone\.js)/ }, (a: any) => {
        if (a.pluginData === "pinned") return undefined;
        return build.resolve(a.path, { kind: a.kind, resolveDir: angularDir, pluginData: "pinned" });
      });
      build.onLoad({ filter: /\.m?js$/ }, async(a: any) => {
        const code = fs.readFileSync(a.path, "utf8");
        if (code.indexOf("\u0275\u0275ngDeclare") < 0) return undefined;
        const res = await babel.transformAsync(code, { filename: a.path, configFile: false, babelrc: false, compact: false, sourceMaps: false,
          plugins: [[linker, { linkerJitMode: false }]] });
        return { contents: res.code, loader: "js" };
      });
    }
  };
  // es2016: zone.js cannot see a native await, so async functions are lowered to generators as the Angular CLI does.
  await esbuild().build({ entryPoints: [path.join(browserDir, "angular-entry.ts")], bundle: true, format: "iife", platform: "browser", minify: true,
    target: "es2016", conditions: ["es2020", "es2015"], mainFields: ["es2020", "es2015", "browser", "module", "main"],
    define: { ngDevMode: "false", ngJitMode: "false", ngI18nClosureMode: "false" }, outfile: path.join(cacheDir, "angular-app.js"), logLevel: "error",
    absWorkingDir: runnerRoot, plugins: [plugin] });
}

// The problems of a page bundle: its size, the forbidden texts, and inputs from perf/fixtures or from a package
// folder (esbuild's metafile, R01-F6: huge is read at run time, so a grep alone would not see it).
export function pageBundleProblems(text: string, inputs: Array<string>): Array<string> {
  const problems: Array<string> = [];
  if (text.length > pageBundleLimit) problems.push("perf-page.js is " + text.length + " bytes, over the " + pageBundleLimit + " limit");
  pageBundleForbidden.forEach((f: { pattern: RegExp, what: string }) => {
    if (f.pattern.test(text)) problems.push("perf-page.js contains " + f.what);
  });
  inputs.map((i: string) => i.replace(/\\/g, "/")).forEach((i: string) => {
    if (/(^|\/)perf\/fixtures\//.test(i)) problems.push("perf-page.js bundles a fixture file: " + i);
    if (/(^|\/)(node_modules|packages)\//.test(i)) problems.push("perf-page.js bundles a package file: " + i);
  });
  return problems;
}

export async function bundlePage(): Promise<{ bytes: number, inputs: number }> {
  const out = path.join(cacheDir, "perf-page.js");
  const res = await esbuild().build({ entryPoints: [path.join(browserDir, "page-entry.ts")], bundle: true, format: "iife", platform: "browser",
    external: ["survey-core", "survey-creator-core", "survey-react-ui", "survey-creator-react", "react", "react-dom"], outfile: out, logLevel: "error",
    metafile: true, absWorkingDir: runnerRoot });
  const text = fs.readFileSync(out, "utf8");
  const inputs = Object.keys(res.metafile.inputs);
  const problems = pageBundleProblems(text, inputs);
  if (problems.length > 0) throw new Error(problems.join("; "));
  return { bytes: text.length, inputs: inputs.length };
}

const filesOf = (build: ServedBuild): Array<string> => build.files.concat(build.linked || []);

// The four builds of the suite (00, Runner and target): a creator build of this checkout is checked against its src;
// any other build, and the library builds always, only for existence. A dangling junction fails here, naming it.
export function checkBuilds(suite: BrowserSuite): void {
  const fresh: { [kind: string]: { src: Array<string>, hint: string } } = {
    creatorCore: { src: creatorCoreInputs(), hint: creatorCoreBuildHint },
    ui: { src: uiSrc(suite), hint: uiBuildHint(suite) }
  };
  const hints: { [kind: string]: string } = { core: coreBuildHint, libraryUi: libraryUiBuildHint(suite) };
  const builds = servedBuilds(suite);
  for (const root of Object.keys(builds)) {
    const kind = builds[root].kind;
    const target = resolveTargetDir(kind, undefined, suite);
    const files = filesOf(builds[root]).map((f: string) => path.join(target.dir, f));
    if (fresh[kind] && target.isRunnerBuild) checkBuildFresh(fresh[kind].src, files, fresh[kind].hint);
    else {
      const missing = files.filter((f: string) => !fs.existsSync(f));
      if (missing.length > 0) throw new Error("Missing build file " + missing.join(", ") + (hints[kind] ? ". Run: " + hints[kind] : ""));
    }
  }
}

// Every served (or linked) file as the suite starts; the spec compares them after each scenario (R02-F2: a build
// rebuilt during a suite mixes two builds in one result file).
export function servedStamps(suite: BrowserSuite): { [file: string]: BuildStamp } {
  const res: { [file: string]: BuildStamp } = {};
  const builds = servedBuilds(suite);
  for (const root of Object.keys(builds)) {
    const dir = resolveTargetDir(builds[root].kind, undefined, suite).dir;
    filesOf(builds[root]).forEach((f: string) => { res[path.join(dir, f)] = buildStamp(path.join(dir, f)); });
  }
  return res;
}

export default async function globalSetup(): Promise<void> {
  const suite = suiteOf();
  checkBuilds(suite);
  fs.mkdirSync(cacheDir, { recursive: true });
  const pinned = pinnedDirs[suite];
  if (pinned) ensurePinned(pinned);
  if (suite === "react") await bundleReact19();
  if (suite === "vue3") copyVue3();
  if (suite === "angular") {
    await bundleAngular(resolveTargetDir("core").dir, resolveTargetDir("libraryUi", undefined, suite).dir, resolveTargetDir("ui", undefined, suite).dir);
  }
  const bundle = await bundlePage();
  fs.writeFileSync(stampsFile, JSON.stringify(servedStamps(suite), null, 2));
  console.log(suite + ": perf-page.js " + bundle.bytes + " bytes from " + bundle.inputs + " files; the bundle check passed");
}
