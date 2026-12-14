import * as fs from "node:fs";
import * as path from "node:path";
import { runnerRoot, resolveTargetDir } from "../harness/node/build.ts";
import type { TargetKind } from "../harness/node/build.ts";
import type { BrowserSuite } from "../harness/ids.ts";
import type { BrowserReset } from "../harness/scenario.ts";

// The directories a browser suite serves (00, Runner and target): the four target builds of the suite and the
// runner's page files. Adapted from survey-library perf/browser/paths.ts: the creator's four builds per suite.
export const browserDir = path.join(runnerRoot, "perf", "browser");
export const cacheDir = path.join(runnerRoot, "perf", "results", ".cache");
// The pinned frameworks of the browser suites, each installed into its own node_modules by global-setup.ts.
// survey-creator-js has none: survey-js-ui bundles Preact.
export const react19Dir = path.join(runnerRoot, "perf", "react19");
export const vue3Dir = path.join(runnerRoot, "perf", "vue3");
export const angularDir = path.join(runnerRoot, "perf", "angular");
export const pinnedDirs: { [suite in BrowserSuite]?: string } = { "react": react19Dir, "vue3": vue3Dir, "angular": angularDir };
// The framework file global-setup.ts writes into the cache for a suite's page: React 19, Vue 3, or the Angular app with
// survey-angular-ui and survey-creator-angular linked in.
export const frameworkBundles: { [suite in BrowserSuite]?: string } = { "react": "/react19/react19.js", "vue3": "/vue3/vue3.js", "angular": "/angular/angular-app.js" };

// The files a suite needs from each build (03, The page), relative to the build folder: `files` the page loads,
// `linked` the ones global-setup.ts links into the Angular app. global-setup.ts checks both exist and stamps them; the
// reporter names a build by its first one.
export interface ServedBuild {
  kind: TargetKind;
  files: Array<string>;
  linked?: Array<string>;
}
export interface SuitePage {
  page: string;
  builds: { [root: string]: ServedBuild };
}
const coreFiles = ["survey.core.min.js", path.join("themes", "index.min.js"), "survey-core.min.css"];
const creatorCore: ServedBuild = { kind: "creatorCore", files: ["survey-creator-core.min.js", "survey-creator-core.min.css"] };
const umd = (core: Array<string>, libraryUi: string, ui: string): { [root: string]: ServedBuild } => ({
  "core": { kind: "core", files: core }, "libui": { kind: "libraryUi", files: [libraryUi] }, "creator-core": creatorCore, "ui": { kind: "ui", files: [ui] }
});
export const suitePages: { [suite in BrowserSuite]: SuitePage } = {
  "react": { page: "react.html", builds: umd(coreFiles, "survey-react-ui.min.js", "survey-creator-react.min.js") },
  // survey-vue3-ui and survey-creator-vue name their minified UMD builds *.umd.js.
  "vue3": { page: "vue3.html", builds: umd(coreFiles, "survey-vue3-ui.umd.js", "survey-creator-vue.umd.js") },
  // Partial-Ivy builds (ng-packagr): linked into the app with the pinned Angular. survey-angular-ui imports
  // survey-core/icons/iconsV2, which the app takes from the core build (the other UI builds bundle the icons).
  "angular": { page: "angular.html", builds: {
    "core": { kind: "core", files: coreFiles, linked: [path.join("icons", "iconsV2.js")] },
    "libui": { kind: "libraryUi", files: [], linked: [path.join("fesm2015", "survey-angular-ui.js")] },
    "creator-core": creatorCore,
    "ui": { kind: "ui", files: [], linked: [path.join("fesm2015", "survey-creator-angular.js")] }
  } },
  "survey-creator-js": { page: "js-ui.html", builds: umd(coreFiles, "survey-js-ui.min.js", "survey-creator-js.min.js") }
};

export function servedBuilds(suite: BrowserSuite): { [root: string]: ServedBuild } {
  return suitePages[suite].builds;
}

export function pageUrl(suite: BrowserSuite): string {
  return "http://perf.local/page/" + suitePages[suite].page;
}

// The file behind a perf.local URL, or undefined (the request fails). A build root serves any file of its build
// folder (survey-creator-core.min.css loads images/*.png from it); the framework bundles and /page/perf-page.js come
// from the cache, the rest of /page/ from perf/browser/pages.
export function resolveUrl(url: string, suite: BrowserSuite, dirOf: (kind: TargetKind) => string = (kind: TargetKind) => resolveTargetDir(kind, undefined, suite).dir): string | undefined {
  const u = new URL(url);
  if (u.protocol !== "http:" || u.host !== "perf.local") return undefined;
  const [, root, ...rest] = u.pathname.split("/");
  const rel = decodeURIComponent(rest.join("/"));
  if (!rel || rel.split(/[\\/]/).indexOf("..") > -1) return undefined;
  const builds = servedBuilds(suite);
  let dir: string | undefined;
  if (builds[root]) dir = dirOf(builds[root].kind);
  const bundles = Object.keys(frameworkBundles).map((s: string) => frameworkBundles[s as BrowserSuite]);
  if (bundles.indexOf("/" + root + "/" + rel) > -1) dir = cacheDir;
  if (root === "page") dir = rel === "perf-page.js" ? cacheDir : path.join(browserDir, "pages");
  if (!dir) return undefined;
  const file = path.join(dir, rel);
  return fs.existsSync(file) && fs.statSync(file).isFile() ? file : undefined;
}

// PERF_RESET (local diagnostics, never set by the perf server): "<reset>:<id>,<id>[;<reset>:<id>...]" runs those ids
// with another reset, for 03's restored-against-fresh and tab comparisons.
export function parseResetOverride(text: string | undefined): { [id: string]: BrowserReset } {
  const res: { [id: string]: BrowserReset } = {};
  (text || "").split(";").map((s: string) => s.trim()).filter((s: string) => !!s).forEach((part: string) => {
    const at = part.indexOf(":");
    const reset = at > 0 ? part.substring(0, at) : "";
    if (reset !== "restore" && reset !== "creator" && reset !== "page") throw new Error("PERF_RESET: \"" + part + "\" is not <restore|creator|page>:<ids>");
    part.substring(at + 1).split(",").map((id: string) => id.trim()).filter((id: string) => !!id).forEach((id: string) => { res[id] = reset as BrowserReset; });
  });
  return res;
}
