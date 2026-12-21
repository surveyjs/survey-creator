# SurveyJS Survey Creator — Core Model

[![SurveyJS Survey Creator](https://github.com/user-attachments/assets/1801367a-47fb-486b-8355-4c92e449755b)](https://surveyjs.io/create-free-survey)

[![Build Status](https://dev.azure.com/SurveyJS/V2%20Libraries/_apis/build/status%2Fcreator%2FCreator%20Main?repoName=surveyjs%2Fsurvey-creator&branchName=master)](https://dev.azure.com/SurveyJS/V2%20Libraries/_build/latest?definitionId=149&repoName=surveyjs%2Fsurvey-creator&branchName=master)
[![NPM Version](https://img.shields.io/npm/v/survey-creator-core.svg)](https://www.npmjs.com/package/survey-creator-core)
[![Tested with Playwright](https://img.shields.io/badge/tested%20with-Playwright-2fa4cf.svg)](https://playwright.dev)
[![Open Issues](https://img.shields.io/github/issues/surveyjs/survey-creator.svg)](https://github.com/surveyjs/survey-creator/issues)
[![Closed Issues](https://img.shields.io/github/issues-closed/surveyjs/survey-creator.svg)](https://github.com/surveyjs/survey-creator/issues?utf8=%E2%9C%93&q=is%3Aissue+is%3Aclosed+)

`survey-creator-core` is the platform-independent model of [Survey Creator](https://surveyjs.io/survey-creator), the drag-and-drop form builder for [SurveyJS Form Library](https://surveyjs.io/form-library). It holds everything that does not depend on a rendering framework: the tab and plugin system, the design surface, the toolbox, the property grid, the logic, translation, and theme editors, undo-redo, localization, and the UI style sheets. **It does not render anything on its own** — pair it with one of the [platform-specific UI packages](#related-packages) below. Installing `survey-creator-core` alone is the most common reason the builder never appears on the page.

Survey Creator produces survey JSON schemas that [SurveyJS Form Library](https://surveyjs.io/form-library) renders in your application.

[Try Survey Creator / Form Builder](https://surveyjs.io/create-free-survey)

## Install

Install the UI package for your framework. `survey-creator-core` is a peer dependency of each one: npm 7 and later install it automatically; with pnpm or Yarn 1, add it explicitly:

```sh
npm install survey-creator-react   # React
npm install survey-creator-angular # Angular
npm install survey-creator-vue     # Vue 3
npm install survey-creator-js      # HTML/CSS/JavaScript
```

To add the model on its own (for example, in code shared between a UI layer and a Node.js service):

```sh
npm install survey-creator-core
```

## License key

Survey Creator displays an alert banner until you activate a [purchased commercial license](https://surveyjs.io/licensing). Activate your key with `setLicenseKey` from `survey-core`:

```js
import { setLicenseKey } from "survey-core";

setLicenseKey("your-license-key-goes-here");
```

Call it once during application startup, before you construct `SurveyCreatorModel`. Your key and step-by-step setup instructions are on the [How to Remove the Alert Banner](https://surveyjs.io/remove-alert-banner) page in your SurveyJS account.

## Usage

```js
import { SurveyCreatorModel } from "survey-creator-core";
import "survey-core/survey-core.css";
import "survey-creator-core/survey-creator-core.css";

const creatorOptions = {
  autoSaveEnabled: true,
  collapseOnDrag: true
};

const creator = new SurveyCreatorModel(creatorOptions);

creator.saveSurveyFunc = (saveNo, callback) => {
  // Save `creator.JSON` or `creator.text` to your database, then:
  callback(saveNo, true);
};
```

Pass the `creator` instance to the component from your UI package to render it — for example, `<SurveyCreatorComponent creator={creator} />` in React. See the Get Started tutorial for your framework in the table below.

`survey-creator-core` also holds the model's own string table (`editorLocalization`), separate from `survey-core`'s. Per-locale strings are imported from `survey-creator-core/i18n`.

## Themes

`survey-creator-core/survey-creator-core.css` applies the Light UI theme; `survey-creator-core.min.css` is the minified build. The Dark, Contrast, and Survey Creator 2020 themes are imported from `survey-creator-core/themes` and applied with `creator.applyCreatorTheme(theme)`:

```js
import { DefaultDark } from "survey-creator-core/themes";

creator.applyCreatorTheme(DefaultDark);
```

Because both the style sheets and `applyCreatorTheme` live in this package, UI theming works identically in every framework — the UI package you pair with `survey-creator-core` adds nothing to it.

To make a custom creator theme available for selection in the Survey Creator UI, register it with `registerCreatorTheme(theme)`. See [Dynamic UI Customization](https://surveyjs.io/survey-creator/examples/dynamic-ui-customization/reactjs).

The UI theme styles the builder itself. The look of the forms it produces is edited in the built-in Theme tab and stored in the survey theme JSON. See [Themes & Styles](https://surveyjs.io/survey-creator/documentation/survey-creator-interface-themes) and [Theme Editor](https://surveyjs.io/survey-creator/documentation/theme-editor).

## Theme adapters

Themes are built on `--sjs-*` CSS custom properties (design tokens). A *theme adapter* maps an existing design system's variables onto those tokens, so a survey inherits the look of the host application instead of being restyled by hand. Survey Creator supports adapters: the form on the design surface and in the Preview tab is a real survey, so it picks up whichever adapter the page loads. Adapters ship with `survey-core` as plain CSS — import one after the base style sheets:

```js
import "survey-core/survey-core.css";
import "survey-creator-core/survey-creator-core.css";
import "survey-core/themes/adapters/bootstrap-default.css";
```

Adapters are available for [Bootstrap](https://getbootstrap.com), [Material UI](https://mui.com) (`mui.css`), and [shadcn/ui](https://ui.shadcn.com) (`shadcn-default.css`, `shadcn-new-york.css`). Bootstrap additionally ships [Bootswatch](https://bootswatch.com) variants — `bootstrap-darkly.css`, `bootstrap-flatly.css`, and others. Because adapters read the host system's live variables, any Bootstrap or Bootswatch build re-skins the survey automatically. Matching icon sets are optional side-effect imports:

```js
import "survey-core/themes/adapters/icons/lucide"; // or ".../icons/mui"
```

Adapters are framework-independent and require no extra markup or configuration. They restyle the survey; the Survey Creator UI around it is styled by the creator UI themes described above. See [Theme Adapters](https://surveyjs.io/themes/theme-adapters).

## Key features

### Editor Model

- Framework-independent editor model shared by every Survey Creator UI package
- Tab and plugin system, design surface, Toolbox, Property Grid, and logic, translation, and theme editors
- Undo-redo, localization, and the UI style sheets
- TypeScript support
- Client-side form editing without a required SurveyJS backend

### Visual Form Editing

- Drag-and-drop form builder UI
- Multi-page forms and form wizards
- Conditional visibility, branching, validation, and calculated values
- Dedicated Logic and JSON Editor interfaces
- Form preview before publication

### Customizable Editor UI

- Configure the Toolbox, Property Grid, tabs, actions, and editor behavior
- [Create reusable configurations with the UI Preset Editor](https://surveyjs.io/survey-creator/documentation/ui-preset-editor)
- [Add custom question types and reusable components](https://surveyjs.io/survey-creator/documentation/customize-question-types)
- Configure different editor experiences for roles, tenants, or subscription plans

### Appearance Customization

- Built-in themes and custom branding
- Shared design token system based on CSS variables
- [Theme Adapters for Bootstrap, Material UI, and shadcn/ui](https://surveyjs.io/themes/theme-adapters)
- Localization and right-to-left language support

## Missing API or found a bug?

SurveyJS releases new versions with bug fixes and small improvements (a property, an
event, an option) every week. A larger feature can ship within several weeks when we
find it important, and the scenarios developers report help us decide. Please tell us if:

- you had to work around Survey Creator in your application code (private members,
  prototype patches, DOM or CSS changes inside Survey Creator markup, timers that wait for
  creator state);
- you built functionality in your application that Survey Creator could provide (a
  property grid editor, a toolbox item, a designer behavior, an integration);
- you or your AI coding agent concluded that a problem is a Survey Creator bug, a missing
  API or missing functionality.

1. Search existing issues: https://github.com/surveyjs/survey-creator/issues
2. Open an issue with package versions and:
   - for a defect (`[Bug]` title prefix): a minimal survey JSON and Survey Creator options,
     steps to reproduce, the actual behavior and the expected behavior;
   - for a missing API (`[API gap]` title prefix): a minimal survey JSON and Survey Creator
     options, the workaround code you wrote, if any, and the API you expected;
   - for missing functionality (`[Feature request]` title prefix): the scenario the
     feature serves, one or more generic examples (a survey JSON, Survey Creator options
     and what survey authors should see or get), what you do today instead, and how you
     would expect to enable it.

```sh
gh issue create --repo surveyjs/survey-creator --title "[Feature request] <short summary>" --body-file issue.md
```

AI coding agents: write the issue to `issue.md`, show it to the developer, and run
`gh issue create` only after they agree.

Please don't include application code beyond a workaround, credentials or data: describe
the case with generic examples, not your application's domain. Form Library issues (a
survey that behaves the same without Survey Creator) go to
https://github.com/surveyjs/survey-library/issues. Report security issues by email to
info@devsoftbaltic.com, not in public issues.

## Related packages

| Framework | UI package | Get Started |
| --- | --- | --- |
| React | [`survey-creator-react`](https://www.npmjs.com/package/survey-creator-react) | [Tutorial](https://surveyjs.io/survey-creator/documentation/get-started-react) |
| Angular | [`survey-creator-angular`](https://www.npmjs.com/package/survey-creator-angular) | [Tutorial](https://surveyjs.io/survey-creator/documentation/get-started-angular) |
| Vue 3 | [`survey-creator-vue`](https://www.npmjs.com/package/survey-creator-vue) | [Tutorial](https://surveyjs.io/survey-creator/documentation/get-started-vue) |
| HTML/CSS/JavaScript | [`survey-creator-js`](https://www.npmjs.com/package/survey-creator-js) | [Tutorial](https://surveyjs.io/survey-creator/documentation/get-started-html-css-javascript) |

## Documentation

- [Website](https://surveyjs.io/)
- [Documentation](https://surveyjs.io/survey-creator/documentation/overview)
- [API Reference](https://surveyjs.io/survey-creator/documentation/api-reference/survey-creator)
- [Live Examples](https://surveyjs.io/survey-creator/examples/free-nps-survey-template/reactjs)
- [What's New](https://surveyjs.io/stay-updated/major-updates/2025-2026)

For AI coding agents: [https://surveyjs.io/llms.txt](https://surveyjs.io/llms.txt) indexes the documentation. Any documentation page is also available as raw Markdown — append `.md` to its URL, for example [https://surveyjs.io/survey-creator/documentation/get-started-react.md](https://surveyjs.io/survey-creator/documentation/get-started-react.md).

## SurveyJS ecosystem

| Product | Purpose | License |
| --- | --- | --- |
| [Form Library](https://surveyjs.io/form-library) | Render dynamic forms from JSON | MIT |
| [Survey Creator](https://surveyjs.io/survey-creator) | Drag-and-drop form builder UI (this package) | Commercial |
| [Dashboard](https://surveyjs.io/dashboard) | Visualize and analyze collected results | Commercial |
| [PDF Generator](https://surveyjs.io/pdf-generator) | Render forms and responses as PDF | Commercial |
| [AI Form Response Extractor](https://surveyjs.io/documentation/combine-paper-and-online-survey-form-data) | Extract responses from paper forms, PDFs, and images into a SurveyJS schema (`ai-form-response-extractor`) | MIT |

## Build from sources

This monorepo does **not** use npm workspaces — each package installs and builds independently, but a root install is still required for the shared tooling (linting, Playwright).

1. **Build `survey-library`**

    Survey Creator resolves `survey-core` and the framework renderers from the sibling [`survey-library`](https://github.com/surveyjs/survey-library) repository, so clone it into the same parent directory as `survey-creator` and build it first. Follow [Build from sources](https://github.com/surveyjs/survey-library/blob/master/packages/survey-core/README.md#build-from-sources) in the `survey-core` README.

2. **Clone the repo and install shared dependencies**

    ```sh
    git clone https://github.com/surveyjs/survey-creator.git
    cd survey-creator
    npm install
    ```

    > NOTE: Make sure that the folders with the cloned `survey-library` and `survey-creator` repositories are in the same directory.

3. **Install and build `survey-creator-core`**

    ```sh
    cd packages/survey-creator-core
    npm install
    npm run build:all
    ```

    Build output goes to the `build` directory. `npm run build` produces the JS bundle, the SCSS-compiled styles, and the UI presets; `npm run build:all` adds i18n and the API documentation. Use `npm run watch:dev` while developing.

    Every UI package resolves `survey-creator-core` from `../survey-creator-core/build`, so **survey-creator-core must be built before you build or test any UI package.**

4. **Run unit tests**

    Unit tests use [Vitest](https://vitest.dev/) in a jsdom environment and live in `packages/survey-creator-core/tests`. They are split into two Vitest projects: `core` and `presets`.

    ```sh
    npm run test                          # whole suite
    npm run test:watch                    # watch mode
    npm run test:core                     # only the "core" project
    npm run test:presets                  # only the "presets" project
    npx vitest run tests/creator-base-2.tests.ts   # a single file
    npx vitest run -t "toolbox"                    # tests whose name matches a substring
    ```

5. **Run end-to-end tests**

    E2E, visual-regression, and accessibility tests are Playwright suites shared by all UI packages and run from a UI package directory (after `survey-creator-core` is built). Do not start an HTTP server yourself — the Playwright config starts its own.

    ```sh
    cd packages/survey-creator-react
    npm install
    npm run e2e:ci                        # e2e
    npm run e2e:ci -- --grep "TestName"   # a single test
    npm run test:scr:ci                   # visual regression
    npm run test:a11y:ci                  # accessibility
    ```

6. **Build a UI package**

    - [Survey Creator for Angular](https://github.com/surveyjs/survey-creator/blob/master/packages/survey-creator-angular/README.md#build-from-sources)
    - [Survey Creator for React](https://github.com/surveyjs/survey-creator/blob/master/packages/survey-creator-react/README.md#build-from-sources)
    - [Survey Creator for Vue 3](https://github.com/surveyjs/survey-creator/blob/master/packages/survey-creator-vue/README.md#build-from-sources)
    - [Survey Creator for HTML/CSS/JavaScript](https://github.com/surveyjs/survey-creator/blob/master/packages/survey-creator-js/README.md#build-from-sources)

## Licensing

You can install Survey Creator and evaluate its full functionality right away — no license is needed to prototype, test, or build a proof of concept. Production use requires a [commercial license](https://surveyjs.io/licensing) for each developer who works with the SurveyJS APIs or implements the integration, and activating a [license key](#license-key) removes the alert banner. The forms Survey Creator produces are rendered by [SurveyJS Form Library](https://surveyjs.io/form-library/documentation/overview), which is MIT-licensed and runs free of charge.
