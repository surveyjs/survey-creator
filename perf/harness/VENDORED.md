# Files copied from survey-library

These files are copied from survey-library `perf/` (C02), not imported from a sibling checkout: the runner must not
change with the target, and a library bisect checks out commits that have no `perf/` folder. The rest of `perf/` is
the creator's own: `harness/scenario.ts`, `harness/ids.ts` and `harness/funnels.ts` are written for the creator and
modelled on the library's.

`node perf/harness/sync.ts --check [--from <survey-library checkout>]` (default `../survey-library`) prints, for each
file below, whether a verbatim copy is still identical and the hunks of an adapted one. It exits 0 either way. The list
in `sync.ts` (`VENDORED`) and this table must name the same files; `perf:test` checks that.

Most files come from `5f2307e29` (`SOURCE_COMMIT`). The vue3, angular and survey-creator-js suites were taken later
from the library's Vue 3, Angular and survey-js-ui suites at `eda3f9337` (`SUITES_COMMIT`): their files and the files
those suites changed name that commit.

| file | source | verbatim / adapted | what changed |
|---|---|---|---|
| `harness/stats.ts` | `perf/harness/stats.ts@5f2307e29` | verbatim | |
| `harness/sample.ts` | `perf/harness/sample.ts@5f2307e29` | verbatim | |
| `harness/counters.ts` | `perf/harness/counters.ts@5f2307e29` | verbatim | `installFunnels(module, list)` already takes the module and the list; the creator's funnels are in `harness/funnels.ts` |
| `harness/node/machine.ts` | `perf/harness/node/machine.ts@5f2307e29` | verbatim | |
| `harness/node/git.ts` | `perf/harness/node/git.ts@5f2307e29` | verbatim | |
| `harness/node/fixture-hash.ts` | `perf/harness/node/fixture-hash.ts@5f2307e29` | verbatim | |
| `harness/node/deps.ts` | `perf/harness/node/deps.ts@5f2307e29` | adapted | `jsdom`, `react` and `react-dom` added to `reportedPackages` |
| `harness/node/result.ts` | `perf/harness/node/result.ts@eda3f9337` | adapted | `Suite` is `core` / `react` / `vue3` / `angular` / `survey-creator-js` (the library's `survey-js-ui` suite is named after the creator package); `product: "creator"`; `build.creatorCore` and `build.libraryUi`; `info.versionMismatch` (00 § Result file) |
| `harness/node/env.ts` | `perf/harness/node/env.ts@5f2307e29` | adapted | `PERF_LIB_UI_DIR`, `PERF_CREATOR_CORE_DIR`, `PERF_LIB_COMMIT` added; `PERF_EXTRA_JSON` removed, as the creator has no extra fixtures |
| `harness/node/build.ts` | `perf/harness/node/build.ts@eda3f9337` | adapted | the four target directories, their variables and defaults (00 § Runner and target); the library UI and creator UI build of each browser suite (`uiTargets`) and the suite from `PERF_SUITE` (`suiteOf`, the library's `paths.ts`); `followLink`: the junction realpath, with an error naming a dangling link and its target; the creator `src` folders, the survey-core parts creator-core bundles (`creatorCoreInputs`, 04) and build hints; `resolveCoreDir` kept as `resolveTargetDir("core")` |
| `fixtures/random.ts` | `perf/fixtures/random.ts@5f2307e29` | verbatim | the seeded PRNG |
| `scenarios/revs.ts` | `perf/scenarios/revs.ts@eda3f9337` | adapted | a method call of a helper's name (`creator.selectElement(`) is not a helper call; every scenario must name `createCreator` (options.ts) in `uses`; an object's function members are hashed by their source |
| `core/run.ts` | `perf/core/run.ts@5f2307e29` | adapted | two target builds (`PERF_CORE_DIR`, `PERF_CREATOR_CORE_DIR`): survey-core only checked to exist, the runner's creator-core checked against its `src` and the survey-core parts it bundles (04); `product`, `build.creatorCore`; the library commit from `PERF_LIB_COMMIT` or its survey-library checkout (`harness/node/library-commit.ts`, shared with the browser reporter); the deps fingerprint over the runner's root and creator-core; no extra fixtures; `info.processMs` |
| `react19/package.json` | `perf/react19/package.json@5f2307e29` | adapted | the same pins (React and React DOM 19.2.0); the description names C07 |
| `vue3/package.json` | `perf/vue3/package.json@eda3f9337` | adapted | the same pin (Vue 3.5.44); the description names the vue3 suite |
| `angular/package.json` | `perf/angular/package.json@eda3f9337` | adapted | the same pins (Angular 22.2.4 and its linker's tools); the description names survey-creator-angular's partial-Ivy build |
| `browser/paths.ts` | `perf/browser/paths.ts@eda3f9337` | adapted | the four browser suites (react, vue3, angular, survey-creator-js), each with its page; the four target builds: `/core/`, `/libui/`, `/creator-core/`, `/ui/` (any file of the build folder, for the creator CSS images), the pinned frameworks `/react19/react19.js`, `/vue3/vue3.js`, `/angular/angular-app.js`, and `/page/`; `servedBuilds` per suite (for Angular the fesm2015 builds the app bundle links); `PERF_RESET` parsing |
| `browser/global-setup.ts` | `perf/browser/global-setup.ts@eda3f9337` | adapted | the build checks of the suite's four builds (the creator builds against their `src`, creator-core also against the survey-core parts it bundles, 04); the Angular app bundle links survey-angular-ui and survey-creator-angular and takes survey-creator-core from `window.SurveyCreatorCore`; the page bundle with every build external and the bundle check (size, `class SurveyCreatorModel`, `class SurveyModel`, a question of huge, fixture or package inputs in the metafile); the served files' stamps; `npm install` as one command string (Node 24's DEP0190) |
| `browser/page-helpers.ts` | `perf/browser/page-helpers.ts@eda3f9337` | adapted | `updated()`, `click`, `commit` and `type` kept; the creator mount and unmount for each framework (React `createRoot` + `SurveyCreatorComponent`, Vue `createApp` + `SurveyCreatorComponent`, Angular `SurveyNgPerf`, `renderSurveyCreator` of survey-creator-js); the theme registration; the timer tracking and the settle of 03; `until`, `inViewport`, `lazyRenderDue`, `focusEnd`, `blur`, `press`; `type` into a contenteditable |
| `browser/angular-entry.ts` | `perf/browser/angular-entry.ts@eda3f9337` | adapted | survey-creator-angular's `CreatorComponent` (`<survey-creator>`) instead of `SurveyComponent`; a new component for every creator, as a swapped `model` breaks after a selection; `unmount()` |
| `browser/page-entry.ts` | `perf/browser/page-entry.ts@eda3f9337` | adapted | `ready()` for the creator's globals of each framework; the creator funnels; the settle after setup, run and sample with its times; `domNodes` over `document.body`; resets (`restore`, `creator`, `page`); the no-op check; no `nextPageProbe`; no CDP metrics |
| `browser/suite.perf.spec.ts` | `perf/browser/suite.perf.spec.ts@eda3f9337` | adapted | viewport 1600x900 and `reducedMotion`; the console rule (`versionMismatch`); a fresh page per sample for loads and `reset: "page"`; `PERF_RESET`, `PERF_NOOP_CHECK`; the strict `jsonErrors` rule of core; the build-change check; a run that throws carries what the page said before it (04); no CDP metrics (`cdp-metrics.ts`) or leak snapshots |
| `browser/perf-reporter.ts` | `perf/browser/perf-reporter.ts@eda3f9337` | adapted | `product: "creator"`; `build.core`, `ui`, `creatorCore`, `libraryUi` with their commits (`library-commit.ts` for the library builds); the deps of the runner's root and the suite's pinned folder (`perf/react19`, `perf/vue3`, `perf/angular`), read again once globalSetup has installed it (04); no result file in the no-op check mode |
| `browser/playwright.perf.base.cjs` | `perf/browser/playwright.perf.base.cjs@eda3f9337` | adapted | the four browser suites; viewport 1600x900, `reducedMotion: "reduce"`; `reportSlowTests: null` |
| `browser/pages/react.html` | `perf/browser/pages/react.html@5f2307e29` | adapted | the creator's builds and styles, the themes UMD, `perf-page.js` first (the timer tracking), `#root` fixed to the viewport |
| `browser/pages/vue3.html` | `perf/browser/pages/vue3.html@eda3f9337` | adapted | as `react.html`: the creator's builds (survey-creator-vue) and styles, the themes UMD, `perf-page.js` first, `#root` fixed to the viewport |
| `browser/pages/angular.html` | `perf/browser/pages/angular.html@eda3f9337` | adapted | as `react.html`, with survey-creator-core before the Angular app bundle, which links survey-creator-angular |
| `browser/pages/js-ui.html` | `perf/browser/pages/js-ui.html@eda3f9337` | adapted | as `react.html`: the creator's builds (survey-creator-js, with survey-js-ui's Preact) and styles, the themes UMD, `perf-page.js` first, `#root` fixed to the viewport |

`core/scenario-process.ts` is modelled on the library's file of the same name but written for the creator (the jsdom
window, the resolve hook, the settle, the creator funnels), so it is not listed.
