import { ISurveyVariablePresets } from "survey-core";
import type { ISurveyOptions } from "survey-core";

/**
 * Survey Creator configuration. Pass it as an argument to the `SurveyCreator`/`SurveyCreatorModel` constructor:
 *
 * ```js
 * const creatorOptions = { ... };
 * const creator = new SurveyCreator.SurveyCreator(creatorOptions);
 *
 * // In modular applications:
 * import { SurveyCreatorModel } from "survey-creator-core";
 *
 * const creatorOptions = { ... };
 * const creator = new SurveyCreatorModel(creatorOptions);
 * ```
 */
export interface ICreatorOptions {
  [index: string]: any;
  /**
   * Specifies whether to display the [Designer](https://surveyjs.io/survey-creator/documentation/end-user-guide/user-interface#designer-tab) tab.
   *
   * Default value: `true`
   */
  showDesignerTab?: boolean;
  /**
   * Specifies whether to display the [Preview](https://surveyjs.io/survey-creator/documentation/end-user-guide/user-interface#preview-tab) tab.
   *
   * Default value: `true`
   */
  showPreviewTab?: boolean;
  /**
   * Specifies whether to display the [JSON Editor](https://surveyjs.io/survey-creator/documentation/end-user-guide/user-interface#json-editor-tab) tab.
   *
   * Default value: `true`
   */
  showJSONEditorTab?: boolean;
  /**
   * Specifies whether to display the [Logic](https://surveyjs.io/survey-creator/documentation/end-user-guide/user-interface#logic-tab) tab.
   *
   * Default value: `true`
   */
  showLogicTab?: boolean;
  /**
   * Specifies whether to display the [Translation](https://surveyjs.io/survey-creator/documentation/end-user-guide/user-interface#translation-tab) tab.
   *
   * Default value: `false`
   *
   * [View Demo](https://surveyjs.io/survey-creator/examples/create-multilingual-forms/ (linkStyle))
   * @see clearTranslationsOnSourceTextChange
   */
  showTranslationTab?: boolean;
  // Specifies how the Translation tab edits translations:
  // "multipleLanguages" - a grid of translatable strings with a column per selected language,
  // "sideBySide" - two design-mode instances of the edited survey rendered side by side:
  // a read-only source language on the left and an inline-editable target language on the right.
  translationMode?: "multipleLanguages" | "sideBySide";
  // How the side-by-side Translation tab renders its editing surface; applies only if
  // translationMode is "sideBySide": "form" - two design-mode survey instances side by side,
  // "grid" - a translation grid with a source and a target locale column.
  translationSideBySideView?: "form" | "grid";
  /**
   * Specifies whether to display the [Themes](https://surveyjs.io/survey-creator/documentation/end-user-guide/user-interface#themes-tab) tab.
   *
   * Default value: `false`
   *
   * [Theme Editor](https://surveyjs.io/survey-creator/documentation/theme-editor (linkStyle))
   */
  showThemeTab?: boolean;
  /**
   * Specifies whether users can modify the [Survey Creator theme](https://surveyjs.io/survey-creator/documentation/api-reference/survey-creator#creatorTheme). Applies only if [`propertyGridNavigationMode`](https://surveyjs.io/survey-creator/documentation/api-reference/icreatoroptions#propertyGridNavigationMode) is `"buttons"`.
   *
   * Default value: `true`
   */
  showCreatorThemeSettings?: boolean;
  /**
   * Specifies whether the "Zoom In", "Zoom Out", and "Zoom to 100%" buttons are available.
   *
   * Default value: `true`
   *
   * [View Demo](https://surveyjs.io/survey-creator/examples/expand-and-collapse-survey-elements/ (linkStyle))
   * @since 2.0.0
   */
  allowZoom?: boolean;
  /**
   * Specifies whether to call the [`saveSurveyFunc`](https://surveyjs.io/survey-creator/documentation/api-reference/survey-creator#saveSurveyFunc) and [`saveThemeFunc`](https://surveyjs.io/survey-creator/documentation/api-reference/survey-creator#saveThemeFunc) functions each time survey or theme settings are changed.
   *
   * Default value: `false`
   * @since 2.0.0
   */
  autoSaveEnabled?: boolean;
  /**
   * @deprecated Use the [`autoSaveEnabled`](https://surveyjs.io/survey-creator/documentation/api-reference/icreatoroptions#autoSaveEnabled) property instead.
   * @hidden
   */
  isAutoSave?: boolean;
  /**
   * Specifies whether to enable support for right-to-left languages.
   *
   * Default value: `false`
   */
  isRTL?: boolean;
  /**
   * Specifies whether users can see and edit the survey header and related survey properties.
   *
   * Default value: `true`
   * @since 2.0.0
   */
  showSurveyHeader?: boolean;
  /**
   * @deprecated Use the [`showSurveyHeader`](https://surveyjs.io/survey-creator/documentation/api-reference/icreatoroptions#showSurveyHeader) property instead.
   * @hidden
   */
  showSurveyTitle?: boolean;
  /**
   * Specifies whether users can edit expressions in the Logic tab as plain text.
   *
   * If you set this property to `false`, users can only use UI elements to edit logical expressions.
   *
   * Default value: `true`
   *
   * @see showLogicTab
   * @since 2.0.0
   */
  logicAllowTextEditExpressions?: boolean;
  /**
   * @deprecated Use the [`logicAllowTextEditExpressions`](https://surveyjs.io/survey-creator/documentation/api-reference/icreatoroptions#logicAllowTextEditExpressions) property instead.
   * @hidden
   */
  allowEditExpressionsInTextEditor?: boolean;
  /**
   * Specifies whether to show an error message if a survey is not saved in the database.
   *
   * Default value: `true`
   */
  showErrorOnFailedSave?: boolean;
  /**
   * Specifies whether the Survey Creator generates the survey definition as a valid JSON object or JavaScript object.
   *
   * Default value: `true`
   *
   * Refer to the following MDN topic for information on differences between JSON and JavaScript objects: [JavaScript and JSON Differences](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON#javascript_and_json_differences)
   */
  generateValidJSON?: boolean;
  /**
   * Specifies whether to validate property values against their definitions.
   *
   * Default value: `true`
   *
   * > Disabling property validation may be useful if you add custom properties that accept complex or hierarchical objects. However, this also allows invalid values to be assigned in the JSON Editor tab. Use with caution.
   * @since 2.5.2
   */
  validateJsonPropertyValues?: boolean;
  /**
   * Enables the read-only mode. If you set this property to `true`, users cannot change the initial survey configuration.
   *
   * Default value: `false`
   */
  readOnly?: boolean;
  /**
   * Specifies whether to show the page selector at the bottom of the Preview tab.
   *
   * Default value: `true`
   * @since 2.0.0
   */
  previewAllowSelectPage?: boolean;
  /**
   * @deprecated Use the [`previewAllowSelectPage`](https://surveyjs.io/survey-creator/documentation/api-reference/icreatoroptions#previewAllowSelectPage) property instead.
   * @hidden
   */
  showPagesInPreviewTab?: boolean;
  /**
   * @deprecated Survey Creator no longer supports switching between UI themes in the Preview tab.
   * @hidden
   */
  previewTheme?: string;
  /**
   * @deprecated Survey Creator no longer supports switching between UI themes in the Preview tab.
   * @hidden
   */
  themeForPreview?: string;
  /**
   * Specifies whether the Preview tab displays the Device button that allows users to preview the survey on different device types.
   *
   * Default value: `true`
   * @since 2.0.0
   */
  previewAllowSimulateDevices?: boolean;
  /**
   * @deprecated Use the [`previewAllowSimulateDevices`](https://surveyjs.io/survey-creator/documentation/api-reference/icreatoroptions#previewAllowSimulateDevices) property instead.
   * @hidden
   */
  showSimulatorInPreviewTab?: boolean;
  /**
   * Specifies whether the Preview tab displays the language selector.
   *
   * Accepted values:
   *
   * - `"auto"` (default)\
   * Display the language selector only if the survey is translated into more than one language.
   *
   * - `true`\
   * Always display the language selector regardless of how many languages are used in the survey.
   *
   * - `false`\
   * Never display the language selector.
   *
   * - `"all"`\
   * Always display the language selector with [all supported languages](https://github.com/surveyjs/survey-creator/tree/90de47d2c9da49b06a7f97414026d70f7acf05c6/packages/survey-creator-core/src/localization).
   *
   * [Localization & Globalization](https://surveyjs.io/Documentation/Survey-Creator?id=localization)
   * @since 2.0.0
   */
  previewAllowSelectLanguage?: boolean | string;
  /**
   * @deprecated Use the [`previewAllowSelectLanguage`](https://surveyjs.io/survey-creator/documentation/api-reference/icreatoroptions#previewAllowSelectLanguage) property instead.
   * @hidden
   */
  showDefaultLanguageInPreviewTab?: boolean | string;
  /**
   * Specifies whether the Preview tab displays a checkbox that allows users to show or hide invisible survey elements.
   *
   * Default value: `true`
   * @since 2.0.0
   */
  previewAllowHiddenElements?: boolean;
  /**
   * @deprecated Use the [`previewAllowHiddenElements`](https://surveyjs.io/survey-creator/documentation/api-reference/icreatoroptions#previewAllowHiddenElements) property instead.
   * @hidden
   */
  showInvisibleElementsInPreviewTab?: boolean;
  /**
   * @deprecated Use the [`useElementTitles`](https://surveyjs.io/survey-creator/documentation/api-reference/icreatoroptions#useElementTitles) property instead.
   * @hidden
   */
  showObjectTitles?: boolean;
  /**
   * @deprecated Use the [`useElementTitles`](https://surveyjs.io/survey-creator/documentation/api-reference/icreatoroptions#useElementTitles) property instead.
   * @hidden
   */
  showTitlesInExpressions?: boolean;
  /**
   * Specifies whether Survey Creator UI elements display survey, page, and question titles instead of their names.
   *
   * Default value: `false`
   *
   * [View Demo](https://surveyjs.io/survey-creator/examples/dynamically-modify-newly-added-questions/ (linkStyle))
   * @since 2.0.0
   */
  useElementTitles?: boolean;
  /**
   * Limits the number of visible choices. Users can click "Show more" to view hidden choices.
   *
   * Set this property to -1 if you do not want to hide any choices.
   *
   * Default value: 10
   */
  maxVisibleChoices?: number;
  /**
   * Specifies whether the design surface displays the survey title and description when the survey does not contain any elements.
   *
   * Default value: `false`
   */
  showHeaderInEmptySurvey?: boolean;
  /**
   * Specifies whether users can add, edit, and delete survey pages.
   *
   * Default value: `true`
   */
  allowModifyPages?: boolean;
  /**
   * Limits the number of columns that users can add to [Single-Select Matrix](https://surveyjs.io/Documentation/Library?id=questionmatrixmodel), [Multi-Select Matrix](https://surveyjs.io/Documentation/Library?id=questionmatrixdropdownmodel), and [Dynamic Matrix](https://surveyjs.io/Documentation/Library?id=questionmatrixdynamicmodel) questions.
   *
   * Default value: 0 (unlimited, taken from `settings.propertyGrid.maxColumns`)
   * @since 2.0.0
   */
  maxColumns?: number;
  /**
   * Limits the minimum number of choices in [Checkboxes](https://surveyjs.io/Documentation/Library?id=questioncheckboxmodel), [Dropdown](https://surveyjs.io/Documentation/Library?id=questiondropdownmodel), and [Radio Button Group](https://surveyjs.io/Documentation/Library?id=questionradiogroupmodel) questions. Set this property if users should not delete choices below the specified limit.
   *
   * Default value: 0 (unlimited, taken from `settings.propertyGrid.minChoices`)
   * @since 2.0.0
   */
  minChoices?: number;
  /**
   * Limits the number of choices that users can add to [Checkboxes](https://surveyjs.io/Documentation/Library?id=questioncheckboxmodel), [Dropdown](https://surveyjs.io/Documentation/Library?id=questiondropdownmodel), and [Radio Button Group](https://surveyjs.io/Documentation/Library?id=questionradiogroupmodel) questions.
   *
   * Default value: 0 (unlimited, taken from `settings.propertyGrid.maxChoices`)
   * @since 2.0.0
   */
  maxChoices?: number;
  /**
   * Limits the number of rows that users can add to [Single-Select Matrix](https://surveyjs.io/Documentation/Library?id=questionmatrixmodel) and [Multi-Select Matrix](https://surveyjs.io/Documentation/Library?id=questionmatrixdropdownmodel) questions.
   *
   * Default value: 0 (unlimited, taken from `settings.propertyGrid.maxRows`)
   * @since 2.0.0
   */
  maxRows?: number;
  /**
   * Limits the number of rate values that users can add to [Rating Scale](https://surveyjs.io/Documentation/Library?id=questionratingmodel) questions.
   *
   * Default value: 0 (unlimited, taken from `settings.propertyGrid.maxRateValues`)
   * @since 2.0.0
   */
  maxRateValues?: number;
  /**
   * @deprecated Use the [`maxColumns`](https://surveyjs.io/survey-creator/documentation/api-reference/icreatoroptions#maxColumns) property instead.
   * @hidden
   */
  maximumColumnsCount?: number;
  /**
   * @deprecated Use the [`minChoices`](https://surveyjs.io/survey-creator/documentation/api-reference/icreatoroptions#minChoices) property instead.
   * @hidden
   */
  minimumChoicesCount?: number;
  /**
   * @deprecated Use the [`maxChoices`](https://surveyjs.io/survey-creator/documentation/api-reference/icreatoroptions#maxChoices) property instead.
   * @hidden
   */
  maximumChoicesCount?: number;
  /**
   * @deprecated Use the [`maxRows`](https://surveyjs.io/survey-creator/documentation/api-reference/icreatoroptions#maxRows) property instead.
   * @hidden
   */
  maximumRowsCount?: number;
  /**
   * @deprecated Use the [`maxRateValues`](https://surveyjs.io/survey-creator/documentation/api-reference/icreatoroptions#maxRateValues) property instead.
   * @hidden
   */
  maximumRateValues?: number;

  /**
   * Limits the number of items in a logical condition.
   *
   * Default value: -1 (unlimited)
   * @since 2.0.0
   */
  logicMaxItemsInCondition?: number;
  /**
   * @deprecated Use the [`logicMaxItemsInCondition`](https://surveyjs.io/survey-creator/documentation/api-reference/icreatoroptions#logicMaxItemsInCondition) property instead.
   * @hidden
   */
  maxLogicItemsInCondition?: number;

  /**
   * @deprecated Use the [`maxPanelNestingLevel`](https://surveyjs.io/survey-creator/documentation/api-reference/icreatoroptions#maxPanelNestingLevel) property instead.
   */
  maxNestedPanels?: number;

  /**
   * Specifies the maximum depth allowed for nested [Panels](https://surveyjs.io/form-library/documentation/api-reference/panel-model) and [Dynamic Panels](https://surveyjs.io/form-library/documentation/api-reference/dynamic-panel-model) in the survey.
   *
   * This property behaves as follows:
   *
   * - A value of -1 applies no restriction on nesting depth.
   * - A value of 0 means that Panels and Dynamic Panels cannot contain other panels&mdash;only questions are allowed.
   * - Positive integers specify the maximum nesting level.
   *
   * Default value: -1 (unlimited)
   *
   * [View Demo](https://surveyjs.io/survey-creator/examples/limit-number-of-survey-elements/ (linkStyle))
   *
   * If you don't want users to nest certain element types within panels, specify the [`forbiddenNestedElements`](https://surveyjs.io/survey-creator/documentation/api-reference/icreatoroptions#forbiddenNestedElements) property.
   * @since 2.2.0
   */
  maxPanelNestingLevel?: number;

  /**
   * Specifies which element types are forbidden from being nested inside [Panels](https://surveyjs.io/form-library/documentation/api-reference/panel-model) and [Dynamic Panels](https://surveyjs.io/form-library/documentation/api-reference/dynamic-panel-model).
   *
   * This property is an object with the following structure:
   *
   * - `panel`: An array of element types that cannot be nested within a regular panel.
   * - `paneldynamic`: An array of element types that cannot be nested within a dynamic panel.
   *
   * In the following example, dynamic panels are disallowed inside regular panels, and both regular and dynamic panels are disallowed inside a dynamic panel:
   *
   * ```js
   * import { SurveyCreatorModel } from "survey-creator-core";
   * const creatorOptions = {
   *   // ...
   *   forbiddenNestedElements: {
   *     panel: [ "paneldynamic" ],
   *     paneldynamic: [ "panel", "paneldynamic" ]
   *   }
   * };
   * const creator = new SurveyCreatorModel(creatorOptions);
   * ```
   *
   * [View Demo](https://surveyjs.io/survey-creator/examples/limit-number-of-survey-elements/ (linkStyle))
   * @see maxPanelNestingLevel
   * @since 2.2.0
   */
  forbiddenNestedElements?: { panel: string[], paneldynamic: string[] };

  /**
   * @deprecated Survey Creator no longer supports switching between UI themes in the Preview tab.
   * @hidden
   */
  previewAllowSelectTheme?: boolean;
  /**
   * @deprecated Survey Creator no longer supports switching between UI themes in the Preview tab.
   * @hidden
   */
  allowChangeThemeInPreview?: boolean;
  /**
   * Specifies a default device for survey preview in the Preview tab.
   *
   * Accepted values:
   *
   * - `"desktop"` (default)
   * - `"iPhoneSE"`
   * - `"iPhone15"`
   * - `"iPhone15Plus"`
   * - `"iPad"`
   * - `"iPadMini"`
   * - `"androidPhone"`
   * - `"androidTablet"`
   * - `"microsoftSurface"`
   */
  previewDevice?: string;
  /**
   * Specifies the orientation of the selected device in the Preview tab.
   *
   * Accepted values:
   * - `"landscape"` (default)
   * - `"portrait"`
   */
  previewOrientation?: "landscape" | "portrait";
  /**
   * Limits question and panel types available in the Toolbox and Add Question menu.
   *
   * Refer to the [Limit Available Question and Panel Types](https://surveyjs.io/Documentation/Survey-Creator?id=toolbox#limit-available-question-and-panel-types) help topic for more information.
   *
   * [View Demo](https://surveyjs.io/survey-creator/examples/survey-toolbox-customization/ (linkStyle))
   */
  questionTypes?: Array<string>;
  /**
   * Specifies where to add new questions when users click the "Add Question" button.
   *
   * Accepted values:
   *
   * - `true` (default) - New questions are added to the end of a survey page.
   * - `false` - New questions are added after the currently selected question on the design surface.
   */
  addNewQuestionLast?: boolean;
  /**
   * Specifies the [question type](https://surveyjs.io/form-library/documentation/api-reference/question#getType) to use by default when users click the "Add Question" button on the design surface.
   *
   * Default value: `"text"`
   * @since 2.4.1
   */
  defaultAddQuestionType?: string;
  /**
   * Specifies how Survey Creator users edit survey pages.
   *
   * Accepted values:
   *
   * - `"standard"` (default)\
   * Questions and panels are divided between pages. Users can scroll the design surface to reach a required page.
   *
   * - `"single"`\
   * All questions and panels belong to a single page. Users cannot add or remove pages.
   *
   * - `"bypage"`\
   * Questions and panels are divided between pages. Users can use the page navigator to switch to a required page.
   *
   * [View Page-By-Page Mode Demo](https://surveyjs.io/survey-creator/examples/page-level-editing/ (linkStyle))
   */
  pageEditMode?: "standard" | "single" | "bypage";
  enableLinkFileEditor?: boolean;
  /**
   * Specifies whether form authors can edit rich text on the design surface, in the Property Grid, and on the Translations tab.
   *
   * Default value: `true` (applies to properties configured for rich text)
   *
   * To enable rich text for supported titles, descriptions, and choice labels, call `setupRichContent()` before creating the Survey Creator instance:
   *
   * ```js
   * import { setupRichContent } from "survey-core";
   * import { SurveyCreatorModel } from "survey-creator-core";
   *
   * setupRichContent();
   *
   * const creator = new SurveyCreatorModel();
   * ```
   *
   * [Demo: Rich Text Editing](https://surveyjs.io/survey-creator/examples/rich-text-editing/ (linkStyle))
   */
  enableRichTextEdit?: boolean;
  /**
   * Specifies the visibility of the buttons that expand and collapse survey elements on the design surface.
   *
   * Accepted values:
   *
   * - `"onhover"` (default) - Displays an expand/collapse button when a survey element is hovered over or selected.
   * - `"always"` - Displays the expand/collapse buttons permanently.
   * - `"never"` - Hides the expand/collapse buttons.
   *
   * [View Demo](https://surveyjs.io/survey-creator/examples/expand-and-collapse-survey-elements/ (linkStyle))
   * @see [SurveyCreatorModel.onElementGetExpandCollapseState](https://surveyjs.io/survey-creator/documentation/api-reference/survey-creator#onElementGetExpandCollapseState)
   * @see collapseOnDrag
   */
  expandCollapseButtonVisibility?: "never" | "onhover" | "always";

  /**
   * Specifies whether survey pages appear collapsed on the design surface by default.
   *
   * Default value: `false`
   *
   * [View Demo](https://surveyjs.io/survey-creator/examples/expand-and-collapse-survey-elements/ (linkStyle))
   *
   * This property specifies the expand/collapse state of all survey pages at once. To adjust the state of individual pages, handle the [`onElementGetExpandCollapseState`](https://surveyjs.io/survey-creator/documentation/api-reference/survey-creator#onElementGetExpandCollapseState) event.
   * @see expandCollapseButtonVisibility
   */
  collapsePages?: boolean;
  /**
   * Specifies whether panels appear collapsed on the design surface by default.
   *
   * Default value: `false`
   *
   * [View Demo](https://surveyjs.io/survey-creator/examples/expand-and-collapse-survey-elements/ (linkStyle))
   *
   * This property specifies the expand/collapse state of all panels at once. To adjust the state of individual panels, handle the [`onElementGetExpandCollapseState`](https://surveyjs.io/survey-creator/documentation/api-reference/survey-creator#onElementGetExpandCollapseState) event.
   * @see expandCollapseButtonVisibility
   */
  collapsePanels?: boolean;
  /**
   * Specifies whether survey questions appear collapsed on the design surface by default.
   *
   * Default value: `false`
   *
   * [View Demo](https://surveyjs.io/survey-creator/examples/expand-and-collapse-survey-elements/ (linkStyle))
   *
   * This property specifies the expand/collapse state of all survey questions at once. To adjust the state of individual questions, handle the [`onElementGetExpandCollapseState`](https://surveyjs.io/survey-creator/documentation/api-reference/survey-creator#onElementGetExpandCollapseState) event.
   * @see expandCollapseButtonVisibility
   */
  collapseQuestions?: boolean;
  /**
   * Specifies how users navigate categories in the Property Grid.
   *
   * Accepted values:
   *
   * - `"accordion"`\
   * The Property Grid displays a stacked list of categories that users can expand or collapse to reveal nested properties.
   *
   * - `"buttons"` (default)\
   * The Property Grid displays the properties of a currently selected category. Users can switch between categories using buttons on the right side of the Property Grid.
   *
   * [Accordion Mode Demo](https://surveyjs.io/survey-creator/examples/property-grid-accordion-view/ (linkStyle))
   *
   * [Buttons Mode Demo](https://surveyjs.io/survey-creator/examples/free-nps-survey-template/ (linkStyle))
   */
  propertyGridNavigationMode?: "buttons" | "accordion";
  /**
   * Specifies whether users can drag and drop pages on the design surface.
   *
   * Default value: `true` if [`pageEditMode`](https://surveyjs.io/survey-creator/documentation/api-reference/icreatoroptions#pageEditMode) is `"standard"`; `false` otherwise.
   * @see collapseOnDrag
   * @since 2.0.0
   */
  allowDragPages?: boolean;
  /**
   * Specifies whether to collapse pages on the design surface when users start dragging a survey element.
   *
   * Default value: `false`
   * @since 2.0.0
   */
  collapseOnDrag?: boolean;
  /**
   * Specifies whether to clear translations to other languages when a source language translation is changed.
   *
   * Default value: `false`
   *
   * [View Demo](https://surveyjs.io/survey-creator/examples/ai-translation/ (linkStyle))
   * @see showTranslationTab
   * @since 2.0.2
   */
  clearTranslationsOnSourceTextChange?: boolean;
  /**
   * Specifies how deeply choice options in Radio Button Group and Checkboxes questions can contain nested survey content such as questions or panels.
   *
   * - 0 - Disables content nesting for choice options.
   * - 1 - Allows first-level choice options to contain survey elements.
   * - 2 - Allows first- and second-level choice options to contain survey elements, and so on (default).
   *
   * Default value: 2
   *
   * [View Demo](https://surveyjs.io/survey-creator/examples/nest-sub-questions-within-choice-options/ (linkStyle))
   * @since 2.3.11
   */
  maxChoiceContentNestingLevel?: number;
  /**
   * Specifies whether to validate that functions referenced in expressions exist.
   *
   * This check is performed only if [`expressionsValidateSyntax`](#expressionsValidateSyntax) is `true`.
   *
   * Default value: `true`
   * @since 2.5.6
   */
  expressionsValidateFunctions?: boolean;
  /**
   * Specifies whether to validate that variables and question, panel, or page names referenced in expressions exist.
   *
   * This check is performed only if [`expressionsValidateSyntax`](#expressionsValidateSyntax) is `true`.
   *
   * Default value: `false`
   * @since 2.5.6
   */
  expressionsValidateVariables?: boolean;
  /**
   * Specifies whether to validate the expression syntax (for example, unmatched parentheses, missing operands, or invalid operators).
   *
   * Default value: `true`
   * @since 2.5.6
   */
  expressionsValidateSyntax?: boolean;
  /**
   * Specifies whether to validate expressions that are syntactically valid but have no meaningful effect because they always evaluate to the same value.
   *
   * This check is performed only if [`expressionsValidateSyntax`](#expressionsValidateSyntax) is `true`.
   *
   * Default value: `true`
   * @since 2.5.7
   */
  expressionsValidateSemantics?: boolean;
  // how many times an AI feature sends back an answer with errors (default: 1)
  aiFixAttempts?: number;
  /**
   * Specifies whether to display language names in English rather than in their native form.
   *
   * Default value: `false` (language names are displayed in their native form)
   * @since 2.5.19
   */
  useEnglishLanguageNames?: boolean;
  /**
   * Defines custom survey variables and named presets that assign values to them.
   *
   * Survey Creator makes the variables available in condition editors. In the Preview tab, users can select a preset to test the survey with the corresponding variable values. If the configuration includes a variable definition, users can also view and edit presets in a structured UI.
   *
   * The `variablePresets` object can include the following properties:
   *
   * - `definition`: `object`\
   * A survey JSON definition whose questions describe the variables. Question names identify variables, while question types, choices, and validators configure the preset editor. If omitted, users can only view the active preset as a raw JSON object.
   *
   * - `presets`: `Array<{ name: string, description?: string, variables: object }>`\
   * An array of named variable presets. Presets can be hard-coded in the application or stored on a server and loaded on the client.
   *
   * The following example configures `variablePresets` with two variables&mdash;`customerTier` and `isAccountAdmin`&mdash;and three presets&mdash;"Basic member", "Premium member", and "Premium administrator". In the preset editor UI, `customerTier` is displayed as a dropdown with two choice options, and `isAccountAdmin` is displayed as a Boolean editor.
   *
   * ```js
   * import { SurveyCreatorModel } from "survey-creator-core";
   *
   * const variablePresets = {
   *   "definition": {
   *     "elements": [
   *       {
   *         "type": "dropdown",
   *         "name": "customerTier",
   *         "title": "Customer plan",
   *         "isRequired": true,
   *         "choices": [
   *           {
   *             "value": "basic",
   *             "text": "Basic"
   *           },
   *           {
   *             "value": "premium",
   *             "text": "Premium"
   *           }
   *         ]
   *       },
   *       {
   *         "type": "boolean",
   *         "name": "isAccountAdmin",
   *         "title": "Account administrator",
   *         "isRequired": true
   *       }
   *     ]
   *   },
   *   "presets": [
   *     {
   *       "name": "Basic member",
   *       "description": "A Basic customer without access to account billing.",
   *       "variables": {
   *         "customerTier": "basic",
   *         "isAccountAdmin": false
   *       }
   *     },
   *     {
   *       "name": "Premium member",
   *       "description": "A Premium customer with priority support, but no access to account billing.",
   *       "variables": {
   *         "customerTier": "premium",
   *         "isAccountAdmin": false
   *       }
   *     },
   *     {
   *       "name": "Premium administrator",
   *       "description": "A Premium customer with priority support and access to account billing.",
   *       "variables": {
   *         "customerTier": "premium",
   *         "isAccountAdmin": true
   *       }
   *     }
   *   ]
   * };
   *
   * const creatorOptions = {
   *   // ...
   *   variablePresets: variablePresets
   * };
   * const creator = new SurveyCreatorModel(creatorOptions);
   * ```
   *
   * [Demo: Preview Surveys with Runtime Variables](/survey-creator/examples/test-runtime-dependent-survey-logic/ (linkStyle))
   * @see [SurveyCreatorModel.onVariablePresetsChanged](https://surveyjs.io/survey-creator/documentation/api-reference/survey-creator#onVariablePresetsChanged)
   * @see [SurveyCreatorModel.onVariablePresetEditing](https://surveyjs.io/survey-creator/documentation/api-reference/survey-creator#onVariablePresetEditing)
   * @since 3.1.1
   */
  variablePresets?: ISurveyVariablePresets;
  /**
   * Specifies runtime settings, property defaults, and event handlers for the survey being edited.
   *
   * When rendering the survey, pass the same [`ISurveyOptions`](https://surveyjs.io/form-library/documentation/api-reference/isurveyoptions) object as the second argument to the [`SurveyModel`](https://surveyjs.io/form-library/documentation/api-reference/survey-data-model) constructor.
   * @see [SurveyCreatorModel.surveyOptions](https://surveyjs.io/survey-creator/documentation/api-reference/survey-creator#surveyOptions)
   */
  surveyOptions?: ISurveyOptions;
}
