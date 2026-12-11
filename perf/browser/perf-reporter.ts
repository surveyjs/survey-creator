import * as fs from "node:fs";
import * as path from "node:path";
import { splitOnly } from "../harness/ids.ts";
import { fixtureOfId } from "../harness/scenario.ts";
import { getFixture } from "../fixtures/index.ts";
import { readEnv } from "../harness/node/env.ts";
import { runnerRoot, resolveTargetDir, suiteOf, uiTargets } from "../harness/node/build.ts";
import { headCommit } from "../harness/node/git.ts";
import { libraryCheckoutCommit } from "../harness/node/library-commit.ts";
import { machineInfo } from "../harness/node/machine.ts";
import { dependencyInfo } from "../harness/node/deps.ts";
import { fixtureHashes } from "../harness/node/fixture-hash.ts";
import { buildPart, resultFilePath, writeJsonAtomic } from "../harness/node/result.ts";
import type { ResultFile } from "../harness/node/result.ts";
import type { BrowserSuite } from "../harness/ids.ts";
import { servedBuilds, pinnedDirs } from "./paths.ts";
import { resultSchema } from "../manifest.ts";

// The pinned framework packages of a suite, recorded in build.ui.framework (names: the key there, when it differs), as
// in survey-library.
const pinnedPackages: { [suite in BrowserSuite]?: { packages: Array<string>, names: { [pkg: string]: string } } } = {
  "react": { packages: ["react"], names: {} },
  "vue3": { packages: ["vue"], names: {} },
  "angular": { packages: ["@angular/core", "zone.js"], names: { "@angular/core": "angular" } }
};

// Collects each test's "perf-result" attachment and writes one result file (00, Result file) in onEnd, or on
// SIGTERM (a caller or a person may stop a suite) with incomplete: { reason, unrun }. Adapted from survey-library
// perf/browser/perf-reporter.ts: product "creator", the four builds of the suite, the framework's version from its
// pinned folder (Preact's from survey-js-ui), and no result file in the no-op check mode (PERF_NOOP_CHECK=1).
export default class PerfReporter {
  private result: ResultFile;
  private file: string;
  private ids: Array<string>;
  private done = new Set<string>();
  private written = false;
  private unrun: Array<string> = [];
  private setupError: string | undefined;
  private noopMode = process.env.PERF_NOOP_CHECK === "1";
  private noopPassed = 0;
  private suite: BrowserSuite;
  private libraryUiDir: string;

  // The runner's root (esbuild, Playwright) and the suite's pinned framework folder, the only folder its framework is
  // reported from (R01-F2).
  private deps(): ResultFile["build"]["deps"] {
    const pinned = pinnedDirs[this.suite];
    return dependencyInfo(pinned ? [runnerRoot, pinned] : [runnerRoot]);
  }

  constructor() {
    const env = readEnv();
    this.suite = suiteOf();
    const split = splitOnly(env.only, this.suite);
    this.ids = split.run;
    const runnerCommit = headCommit(runnerRoot);
    const fixtures: ResultFile["fixtures"] = {};
    Array.from(new Set(this.ids.map(fixtureOfId))).sort().forEach((key: string) => {
      const f = getFixture(key);
      fixtures[key] = Object.assign(fixtureHashes(f), { options: f.options });
    });
    const core = resolveTargetDir("core");
    const libraryUi = resolveTargetDir("libraryUi", undefined, this.suite);
    const creatorCore = resolveTargetDir("creatorCore");
    const ui = resolveTargetDir("ui", undefined, this.suite);
    this.libraryUiDir = libraryUi.dir;
    const builds = servedBuilds(this.suite);
    const mainFile = (root: string): string => builds[root].files.concat(builds[root].linked || [])[0];
    // The library builds: PERF_LIB_COMMIT, else their survey-library checkout (library-commit.ts). The creator
    // builds: PERF_TARGET_COMMIT, else the runner's commit for the runner's own builds.
    const libCommit = (dir: string, root: string, pkg: string): string | null => env.libCommit || libraryCheckoutCommit(dir, path.join(dir, mainFile(root)), pkg);
    const creatorCommit = (isRunnerBuild: boolean): string | null => env.targetCommit || (isRunnerBuild ? runnerCommit : null);
    const date = new Date();
    this.result = {
      schema: resultSchema, product: "creator", suite: this.suite, kind: env.kind, label: env.label, ref: env.ref, commit: runnerCommit,
      previousCommit: env.previousCommit, date: date.toISOString(), requested: { only: env.only, notInSuite: split.notInSuite }, incomplete: null,
      build: {
        core: buildPart(core.dir, mainFile("core"), libCommit(core.dir, "core", "survey-core")),
        ui: buildPart(ui.dir, mainFile("ui"), creatorCommit(ui.isRunnerBuild)),
        creatorCore: buildPart(creatorCore.dir, mainFile("creator-core"), creatorCommit(creatorCore.isRunnerBuild)),
        libraryUi: buildPart(libraryUi.dir, mainFile("libui"), libCommit(libraryUi.dir, "libui", uiTargets[this.suite].libraryUi)),
        deps: this.deps()
      },
      machine: machineInfo({ extra: env.machineExtra }), environment: null, fixtures: fixtures, skipped: [], failed: [], results: []
    };
    this.file = resultFilePath(env, this.suite, date);
    const stop = (): void => {
      this.result.incomplete = { reason: "timeout", unrun: this.ids.filter((id: string) => !this.done.has(id)) };
      this.write();
      process.exit(143);
    };
    process.on("SIGTERM", stop);
  }

  private write(): void {
    // playwright test --list runs nothing, and the no-op check measures nothing: no result file.
    if (this.written || this.noopMode || process.argv.indexOf("--list") > -1) return;
    this.written = true;
    writeJsonAtomic(this.file, this.result);
  }

  onTestEnd(test: any, result: any): void {
    const id = test.title;
    const browserInfo = result.attachments.filter((a: any) => a.name === "perf-browser")[0];
    if (browserInfo)this.result.machine = machineInfo({ chromium: JSON.parse(browserInfo.body.toString()).chromium, extra: readEnv().machineExtra });
    if (id === "environment" && result.status !== "passed") {
      this.result.failed.push({ id: "environment", error: (result.errors || []).map((e: any) => e.message || String(e)).join("\n").substring(0, 2000) || result.status });
    }
    const envInfo = result.attachments.filter((a: any) => a.name === "perf-environment")[0];
    if (envInfo) {
      const info = JSON.parse(envInfo.body.toString());
      this.result.machine = machineInfo({ chromium: info.chromium, extra: readEnv().machineExtra });
      const framework: { [name: string]: string } = {};
      ["react", "vue", "angular"].forEach((name: string) => { if (info.framework[name]) framework[name] = info.framework[name]; });
      if (this.suite === "survey-creator-js") framework.preact = this.preactVersion();
      if (this.result.build.ui)this.result.build.ui.framework = framework;
      // The reporter is made before globalSetup, which installs the pinned framework on a fresh runner: read the deps
      // again now, or the first result file of a new runner lacks react / react-dom and has another fingerprint (04).
      this.result.build.deps = this.deps();
      return;
    }
    if (id === "environment" || !test.title || this.ids.indexOf(id) < 0) return;
    // A test that never ran (after a worker crash, or interrupted) is unrun, not failed.
    if ((result.status === "skipped" || result.status === "interrupted") && !result.attachments.some((a: any) => a.name === "perf-result")) {
      this.unrun.push(id);
      return;
    }
    this.done.add(id);
    const att = result.attachments.filter((a: any) => a.name === "perf-result")[0];
    const res = att ? JSON.parse(att.body.toString()) : undefined;
    if (res && res.skipped)this.result.skipped.push({ id: id, reason: res.skipped });
    else if (res && res.entry && result.status === "passed")this.result.results.push(res.entry);
    else if (this.noopMode && res && res.noop && result.status === "passed")this.noopPassed++;
    else this.result.failed.push({ id: id, error: (result.errors || []).map((e: any) => e.message || String(e)).join("\n").substring(0, 2000) || result.status });
  }

  // survey-js-ui bundles Preact: the version its survey-library checkout installs, when the build is a checkout's.
  private preactVersion(): string {
    try {
      return JSON.parse(fs.readFileSync(path.join(this.libraryUiDir, "..", "node_modules", "preact", "package.json"), "utf8")).version;
    } catch(e) {
      return "bundled";
    }
  }

  onError(error: any): void {
    this.setupError = this.setupError || String((error && (error.message || error.stack)) || error).substring(0, 2000);
  }

  onEnd(result: any): void {
    const unrun = this.ids.filter((id: string) => !this.done.has(id)).concat(this.unrun.filter((id: string) => this.done.has(id) === false));
    const notRun = Array.from(new Set(unrun));
    if (notRun.length > 0)this.result.incomplete = { reason: "killed", unrun: notRun };
    if (this.done.size === 0 && result && result.status !== "passed") {
      this.result.failed.push({ id: "setup", error: this.setupError || "the run ended " + result.status + " before any scenario ran" });
    }
    // The installed pins, also when the environment test did not run.
    const pinned = pinnedPackages[this.suite];
    const pinnedDir = pinnedDirs[this.suite];
    if (pinned && pinnedDir && this.result.build.ui) {
      const versions: { [name: string]: string } = {};
      try {
        pinned.packages.forEach((name: string) => {
          versions[pinned.names[name] || name] = JSON.parse(fs.readFileSync(path.join(pinnedDir, "node_modules", name, "package.json"), "utf8")).version;
        });
        this.result.build.ui.framework = Object.assign(versions, this.result.build.ui.framework || {});
      } catch(e) {
        // The pins are not installed: globalSetup failed, and the run has no results.
      }
    }
    this.result.results.sort((a: any, b: any) => (a.id < b.id ? -1 : 1));
    this.write();
    if (this.noopMode) {
      console.log(this.suite + " no-op check: " + this.noopPassed + " passed, " + this.result.skipped.length + " skipped, " + this.result.failed.length + " failed");
      return;
    }
    console.log(this.result.suite + ": " + this.result.results.length + " measured, " + this.result.skipped.length + " skipped, " +
      this.result.failed.length + " failed; " + this.file);
  }

  printsToStdio(): boolean {
    return true;
  }
}
