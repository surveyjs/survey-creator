import {
  Base, IAction, ItemValue,
  JsonObjectProperty, MatrixDropdownColumn, Question,
  SurveyModel, ILocalizableString, PopupBaseViewModel, PageModel, ILocalizableOwner, LocalizableString,
  settings as surveyLibSettings, SurveyVariablePresets
} from "survey-core";
import { localizableJSON } from "./localizable-json";
import { SurveyHelper } from "./survey-helper";

/*
 * List available question convert modes
 */
export enum QuestionConvertMode {
  AllTypes,
  CompatibleTypes
}
var openBracketValue = "";
var closeBracketValue = "";
export var settings = {
  translation: {
    sortByName: false,
    //Set it to \xef\xbb\xbf; to tell system that it is UTF8 file. You can use other prefix as well
    exportPrefix: "",
    /*
     * The maximum number of locales that user can select at once for translation
     */
    maximumSelectedLocales: 7,
    /*
     * The name of the translation export file in csv format
     */
    exportFileName: "survey_translation.csv",
    /*
     * On a multi-page survey with more elements (questions and panels, nested ones included) the
     * Translation tab offers no "All Pages" choice and always shows a single page: the strings grid
     * of the whole survey takes about 1 ms per element to build and render. 0 removes the limit.
     */
    maxElementsForAllPages: 500
  },
  themeEditor: {
    exportFileName: "survey_theme.json",
    defaultFontFamily: "Open Sans",
  },
  // The operator table lives in survey-core now (settings.logic.operators), shared with the Filter
  // Control. The name stays for existing code and customizations.
  get operators(): { [operator: string]: Array<string> } { return surveyLibSettings.logic.operators; },
  set operators(val: { [operator: string]: Array<string> }) { surveyLibSettings.logic.operators = val; },
  defaultNewSurveyJSON: {},
  designer: {
    /*
     * The default question type on clicking Add Question button.
     */
    defaultAddQuestionType: "text",
    /*
     * Set this property to false, to hide "Add Question" button on designer surface
     */
    showAddQuestionButton: true
  },
  logic: {
    questionSortOrder: "asc",
    // The defaults live in survey-core now (settings.logic.defaultOperators).
    get defaultOperator(): string { return surveyLibSettings.logic.defaultOperators.default; },
    set defaultOperator(val: string) { surveyLibSettings.logic.defaultOperators.default = val; },
    get defaultOperators(): { [questionType: string]: string } { return surveyLibSettings.logic.defaultOperators; },
    set defaultOperators(val: { [questionType: string]: string }) { surveyLibSettings.logic.defaultOperators = val; },
    includeComplexQuestions: false,
    visibleActions: new Array<string>(),
    invisibleTriggers: new Array<string>(),
    logicItemTitleMaxChars: 50,
    get openBracket(): string { return openBracketValue || surveyLibSettings.expressionVariableDelimiters.start; },
    set openBracket(val: string) { openBracketValue = val; },
    get closeBracket(): string { return closeBracketValue || surveyLibSettings.expressionVariableDelimiters.end; },
    set closeBracket(val: string) { closeBracketValue = val; },
    /*
     * Set these properties to false if you don't want to update expressions on changing question and column names and on changing choices values
     */
    updateExpressionsOnChanging: {
      questionName: true,
      columnName: true,
      choiceValue: true
    },
    /*
     * Set these properties to false if you don't want to update expressions on deleting question
     */
    updateExpressionsOnDeleting: {
      question: true
    }
  },
  // How much of a large survey the AI context of the expression assistant describes. Questions the
  // current expression reads are never cut; the rest is cut in the order: the target's page, then
  // calculated values and variables, then the other questions.
  expressionAssistant: {
    maxVariables: 150,
    maxChoicesPerQuestion: 30,
    maxExamples: 8,
  },
  /*
   * Determines which types of questions the conversion will be available for.
   */
  questionConvertMode: QuestionConvertMode.AllTypes,
  propertyGrid: {
    useButtonGroup: true,
    maxCharsInButtonGroup: 25,
    showNavigationButtons: false,
    enableSearch: true,
    maxColumns: 0,
    minChoices: 0,
    maxChoices: 0,
    maxRows: 0,
    maxRateValues: 0,
    maximumColumnsCount: 0,
    minimumChoicesCount: 0,
    maximumChoicesCount: 0,
    maximumRowsCount: 0,
    maximumRateValues: 0,
    generalTabName: "general",
    defaultExpandedTabName: "general",
    allowExpandMultipleCategories: false,
    // the expression editor grows with its content up to this many rows, then scrolls
    expressionEditorMaxRows: 5
  },
  toolbox: {
    /*
     * Use it to change the default question JSON on dropping it into designer or converting questions
     *
     * A part of the JSON can be localizable. Mark it with the `localizableJSON` function and it is replaced
     * with the JSON from the localization dictionary of the current Creator UI locale, `defaultJson.choices`
     * in the example below, when the question is created.
     */
    defaultJSON: <{ [index: string]: any }>{
      dropdown: {
        choices: localizableJSON("defaultJson.choices")
      },
      tagbox: {
        choices: localizableJSON("defaultJson.choices")
      },
      checkbox: {
        choices: localizableJSON("defaultJson.choices")
      },
      radiogroup: {
        choices: localizableJSON("defaultJson.choices")
      },
      ranking: {
        choices: localizableJSON("defaultJson.choices")
      },
      imagepicker: {
        imageFit: "cover"
      },
      image: {
        imageFit: "cover",
        imageHeight: "auto",
        imageWidth: "100%"
      },
      matrix: {
        columns: localizableJSON("defaultJson.columns"),
        rows: localizableJSON("defaultJson.rows")
      },
      matrixdropdown: {
        columns: localizableJSON("defaultJson.matrixColumns"),
        rows: localizableJSON("defaultJson.rows"),
        choices: [1, 2, 3, 4, 5]
      },
      matrixdynamic: {
        columns: localizableJSON("defaultJson.matrixColumns"),
        choices: [1, 2, 3, 4, 5]
      }
    }
  },
  /*
   * Notification settings
   */
  notifications: {
    lifetime: 2000
  },
  /*
   * Auto save parameters
   */
  autoSave: {
    delay: 500
  },
  /*
   * Drag Drop Settings
   */
  dragDrop: {
    restrictDragQuestionBetweenPages: false,
    allowDragToTheSameLine: true
  },
  /*
   * Creator layout settings
   */
  layout: {
    showTabs: true,
    showToolbar: true,
    allowCollapseSidebar: true
  },
  jsonEditor: {
    indentation: 2,
    exportFileName: "survey.json"
  },
  useLegacyIcons: false,
  pageContentLazyRendering: true,
};
export interface ICollectionItemAllowOperations {
  allowDelete: boolean;
  allowEdit: boolean;
  allowAdd: boolean;
  allowDrag?: boolean;
}

export interface ICreatorPlugin {
  activate: () => void;
  update?: () => void;
  deactivate?: () => boolean;
  canDeactivateAsync?: (onSuccess: () => void) => void;
  applyPendingChanges?: () => boolean;
  defaultAllowingDeactivate?: () => boolean | undefined;
  dispose?: () => void;
  onDesignerSurveyPropertyChanged?: (obj: Base, propName: string) => void;
  onLocaleChanged?: () => void;
  // Called on every registered plugin, active or not, after creator.readOnly changes.
  onReadOnlyChanged?: () => void;
  getLicenseText?: (hasCreatorLicense: boolean, creatorKeyDateString: string) => string;
  addFooterActions?: () => void;
  model: Base;
}

// The target of an expression editor's AI button (creator.expressionAssistantProvider)
export interface IExpressionAssistantTarget {
  obj: Base;
  propertyName: string;
  getDisplayText?: (expression: string) => string;
  writeValue: (expression: string) => void;
  focusEditor?: () => void;
}
// Answers the AI button of expression editors instead of the released dialog (set by a plugin)
export interface IExpressionAssistantProvider {
  // without a target: whether the provider is on at all; with one: whether it answers that property
  isAvailable(target?: { obj: Base, propertyName: string }): boolean;
  open(target: IExpressionAssistantTarget): void;
}
// A panel a plugin docks next to the side bar (creator.layoutPanels)
export interface ICreatorLayoutPanel {
  id: string;
  component: string;
  model: any;
}

export interface ITabOptions {
  name: string;
  plugin?: ICreatorPlugin;
  pluginCreator?: () => ICreatorPlugin;
  title?: string;
  iconName?: string;
  componentName?: string;
  index?: number;
  isInternal?: boolean;
}

export interface ISurveyCreatorOptions {
  isMobileView: boolean;
  alwaySaveTextInPropertyEditors: boolean;
  readOnly: boolean;
  logicMaxItemsInCondition: number;
  logicAllowTextEditExpressions: boolean;
  useElementTitles: boolean;
  maxColumns: number;
  minChoices: number;
  maxChoices: number;
  maxRows: number;
  maxRateValues: number;

  maxPanelNestingLevel: number;
  forbiddenNestedElements: { panel: string[], paneldynamic: string[] };

  enableLinkFileEditor: boolean;
  enableRichTextEdit: boolean;
  inplaceEditChoiceValues: boolean;
  rootElement?: HTMLElement;
  previewShowResults: boolean;
  showOneCategoryInPropertyGrid: boolean;
  trimValues: boolean;
  getObjectDisplayName(obj: Base, area: string, reason: string, displayName?: string): string;
  getElementAddornerCssCallback(obj: Base, className: string): string;
  onCanShowPropertyCallback(
    object: any,
    property: JsonObjectProperty,
    showMode: string,
    parentObj: any,
    parentProperty: JsonObjectProperty
  ): boolean;
  onPropertyEditorCreatedCallback(
    object: any,
    property: JsonObjectProperty,
    editor: Question
  );
  onPropertyGridSurveyCreatedCallback(
    object: any,
    survey: SurveyModel
  );
  onPropertyEditorUpdateTitleActionsCallback(
    object: any,
    property: JsonObjectProperty,
    editor: Question,
    titleActions: IAction[]
  );
  onLogicGetActionsCallback?(kind: "row" | "content", actions: Array<IAction>, getItem?: () => any): void;
  onPropertyGridShowModalCallback(object: any,
    property: JsonObjectProperty,
    editor: Question,
    popupEditor: any,
    popupModel: PopupBaseViewModel);
  onIsPropertyReadOnlyCallback(
    obj: Base,
    property: JsonObjectProperty,
    readOnly: boolean,
    parentObj: Base,
    parentProperty: JsonObjectProperty
  ): boolean;
  onCanDeleteItemCallback(
    object: any,
    item: Base,
    allowDelete: boolean
  ): boolean;
  onCollectionItemDeletingCallback(
    obj: Base,
    property: JsonObjectProperty,
    collection: Array<Base>,
    item: Base
  ): boolean;
  onCollectionItemAllowingCallback(
    obj: Base,
    property: JsonObjectProperty,
    collection: Array<Base>,
    item: Base,
    options: ICollectionItemAllowOperations
  ): void;
  onItemValueAddedCallback(
    obj: Base,
    propertyName: string,
    itemValue: ItemValue,
    itemValues: Array<ItemValue>
  );
  onFastEntryCallback(items: Array<ItemValue>, lines: Array<string>): Array<ItemValue>;
  onMatrixDropdownColumnAddedCallback(
    matrix: Question,
    column: MatrixDropdownColumn,
    columns: Array<MatrixDropdownColumn>
  );
  onSetPropertyEditorOptionsCallback(
    propertyName: string,
    obj: Base,
    editorOptions: any
  );
  onGetErrorTextOnValidationCallback(
    propertyName: string,
    obj: Base,
    value: any
  ): string;
  onValueChangingCallback(options: any): void;
  onGetElementEditorTitleCallback(obj: Base, title: string): string;
  startUndoRedoTransaction(name?: string): void;
  stopUndoRedoTransaction(): void;
  createSurvey(json: any, reason: string, model?: any, callback?: (survey: SurveyModel) => void, area?: string): SurveyModel;
  onConditionQuestionsGetListCallback(
    propertyName: string,
    obj: Base,
    editor: any,
    list: any[],
    variables: string[]
  ): string;
  // The read side of the host variables (issue #7982), so that the condition editor can list them.
  // Optional: only the creator model has a container to read.
  variablePresetsModel?: SurveyVariablePresets;
  isConditionOperatorEnabled(questionName: string, question: Question, operator: string, isEnabled: boolean): boolean;
  onLogicGetTitleCallback(
    expression: string,
    displayExpression: string,
    text: string,
    logicItem: any
  ): string;
  getProcessedTranslationItemText(
    locale: string, locString: ILocalizableString, newText: string, obj: any
  ): string;
  getTranslationExportedText(obj: Base, name: string, locString: ILocalizableString, locale: string, text: string): string;
  uploadFiles(
    files: File[],
    question: Question,
    callback: (status: string, data: any) => any,
    context?: { element: Base, item?: any, elementType?: string, propertyName?: string }
  ): void;
  clearFiles(
    value: any,
    question: Question,
    callback: (status: string, data: any) => any,
    context?: { element: Base, item?: any, elementType?: string, propertyName?: string }
  ): void;
  getHasMachineTranslation(): boolean;
  doMachineTranslation(fromLocale: string, toLocale: string, strings: Array<string>, callback: (translated: Array<string>) => void): void;
  chooseFiles(
    input: HTMLInputElement,
    callback: (files: File[]) => void,
    context?: { element: Base, item?: any, elementType?: string, propertyName?: string }
  ): void;
  translationLocalesOrder: Array<string>;
  canAddPage(pageToAdd?: PageModel): boolean;
  expressionsValidateFunctions?: boolean;
  expressionsValidateVariables?: boolean;
  expressionsValidateSyntax?: boolean;
  expressionsValidateSemantics?: boolean;
}

export class EmptySurveyCreatorOptions implements ISurveyCreatorOptions, ILocalizableOwner {
  logicMaxItemsInCondition: number;
  previewShowResults: boolean;
  rootElement: HTMLElement;
  enableLinkFileEditor: boolean;
  enableRichTextEdit: boolean = true;
  getProcessedTranslationItemText(locale: string, locString: ILocalizableString, newText: string, obj: any): string {
    return newText;
  }
  isMobileView: boolean = false;
  alwaySaveTextInPropertyEditors: boolean;
  readOnly: boolean;
  useElementTitles: boolean;
  logicAllowTextEditExpressions: boolean = true;
  maxColumns: number = settings.propertyGrid.maxColumns;
  minChoices: number = settings.propertyGrid.minChoices;
  maxChoices: number = settings.propertyGrid.maxChoices;
  maxRows: number = settings.propertyGrid.maxRows;
  maxRateValues: number = settings.propertyGrid.maxRateValues;
  machineTranslationValue: boolean = false;
  inplaceEditChoiceValues: boolean = false;
  maxPanelNestingLevel: number = -1;
  forbiddenNestedElements: { panel: string[], paneldynamic: string[] };

  showOneCategoryInPropertyGrid: boolean;
  trimValues: boolean;

  //An empty displayName means the caller has no better text than the default one,
  //so the default is derived here and not in every calling place
  getObjectDisplayName(obj: Base, area: string, reason: string, displayName?: string): string {
    return displayName || SurveyHelper.getObjectName(obj, this.useElementTitles);
  }
  onCanShowPropertyCallback(
    object: any,
    property: JsonObjectProperty,
    showMode: string,
    parentObj: any,
    parentProperty: JsonObjectProperty
  ): boolean {
    return true;
  }
  getElementAddornerCssCallback(obj: Base, className: string): string { return className; }
  onPropertyGridSurveyCreatedCallback(
    object: any,
    survey: SurveyModel
  ) { }
  onPropertyEditorCreatedCallback(
    object: any,
    property: JsonObjectProperty,
    editor: Question
  ) { }
  onPropertyEditorUpdateTitleActionsCallback(
    object: any,
    property: JsonObjectProperty,
    editor: Question,
    titleActions: IAction[]
  ): void { }
  onPropertyGridShowModalCallback(object: any,
    property: JsonObjectProperty,
    editor: Question,
    popupEditor: any,
    popupModel: PopupBaseViewModel): void { }
  onIsPropertyReadOnlyCallback(
    obj: Base,
    property: JsonObjectProperty,
    readOnly: boolean,
    parentObj: Base,
    parentProperty: JsonObjectProperty
  ): boolean {
    return readOnly;
  }

  onCanDeleteItemCallback(
    object: any,
    item: Base,
    allowDelete: boolean
  ): boolean {
    return allowDelete;
  }
  onCollectionItemDeletingCallback(
    obj: Base,
    property: JsonObjectProperty,
    collection: Array<Base>,
    item: Base
  ): boolean {
    return true;
  }
  onCollectionItemAllowingCallback(
    obj: Base,
    property: JsonObjectProperty,
    collection: Array<Base>,
    item: Base,
    options: ICollectionItemAllowOperations
  ): void { }
  onItemValueAddedCallback(
    obj: Base,
    propertyName: string,
    itemValue: ItemValue,
    itemValues: Array<ItemValue>
  ) { }
  onFastEntryCallback(items: Array<ItemValue>, lines: Array<string>): Array<ItemValue> {
    return items;
  }
  onMatrixDropdownColumnAddedCallback(
    matrix: Question,
    column: MatrixDropdownColumn,
    columns: Array<MatrixDropdownColumn>
  ) { }
  onSetPropertyEditorOptionsCallback(
    propertyName: string,
    obj: Base,
    editorOptions: any
  ) { }
  onGetErrorTextOnValidationCallback(
    propertyName: string,
    obj: Base,
    value: any
  ): string {
    return null;
  }
  onValueChangingCallback(options: any) { }
  onGetElementEditorTitleCallback(obj: Base, title: string): string {
    return title;
  }
  startUndoRedoTransaction(name?: string): void { }
  stopUndoRedoTransaction(): void { }
  createSurvey(json: any, reason: string, model?: any, callback?: (survey: SurveyModel) => void, area?: string): SurveyModel {
    const survey = new SurveyModel(json);
    if (!!callback) {
      callback(survey);
    }
    return survey;
  }
  onConditionQuestionsGetListCallback(
    propertyName: string,
    obj: Base,
    editor: any,
    list: any[],
    variables: string[]
  ): string { return "asc"; }
  isConditionOperatorEnabled(questionName: string, question: Question, operator: string, isEnabled: boolean): boolean { return isEnabled; }
  onLogicGetTitleCallback(
    expression: string,
    displayExpression: string,
    text: string,
    logicItem: any
  ): string { return text; }
  getTranslationExportedText(obj: Base, name: string, locString: ILocalizableString, locale: string, text: string): string { return text; }
  uploadFiles(
    files: File[],
    question: Question,
    callback: (status: string, data: any) => any
  ): void { }
  clearFiles(value: any, question: Question, callback: (status: string, data: any) => any, context?: { element: Base, item?: any, elementType?: string, propertyName?: string }): void {
  }
  getHasMachineTranslation(): boolean { return this.machineTranslationValue; }
  doMachineTranslation(fromLocale: string, toLocale: string, strings: Array<string>, callback: (translated: Array<string>) => void): void { }
  chooseFiles(input: HTMLInputElement, callback: (files: File[]) => void, context?: { element: Base, item?: any, elementType?: string, propertyName?: string }): void { }
  translationLocalesOrder: Array<string> = [];
  canAddPage(pageToAdd?: PageModel): boolean { return true; }

  // ILocalizableOwner implemented
  getLocale(): string {
    return "";
  }
  getMarkdownHtml(text: string, name: string, item?: any): string {
    return text;
  }
  getProcessedText(text: string): string {
    return text;
  }
  getRenderer(name: string): string {
    return name;
  }
  getRendererContext(locStr: LocalizableString) {
    return locStr;
  }
  expressionsValidateFunctions: boolean = true;
  expressionsValidateVariables: boolean = false;
  expressionsValidateSyntax: boolean = true;
  expressionsValidateSemantics: boolean = true;
}