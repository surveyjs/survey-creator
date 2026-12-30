export interface IPropertyEditorInfo {
  name: string;
  index?: number;
  title?: string;
  tab?: string;
}

export interface IPropertyTabInfo {
  name: string;
  index?: number;
  title?: string;
  visible?: boolean;
  parent?: string;
  iconName?: string;
}

export interface ISurveyQuestionEditorDefinition {
  title?: string;
  properties?: Array<string | IPropertyEditorInfo>;
  tabs?: Array<IPropertyTabInfo>;
  invisibleGeneratedProperties?: Array<string>;
}

export interface ISurveyPropertiesDefinition {
  [key: string]: ISurveyQuestionEditorDefinition;
}

export interface ISurveyPropertyGridDefinition {
  generateOtherTab: boolean;
  classes: ISurveyPropertiesDefinition;
}

const defaultProperties: ISurveyPropertiesDefinition = {
  question: {
    properties: [
      "name",
      "title",
      "description",
      "visible",
      "readOnly",
      "readOnlyMode",
      "isRequired",
      "requireTrue",
      "showTitle",
      "allowClear",
      "showCommentArea",
      "commentText",
      "commentPlaceholder",
      "toolbarVisibility",
      "showKeyboardHints",
      { name: "page", tab: "layout" },
      { name: "startWithNewLine", tab: "layout" },
      { name: "showNumber", tab: "layout" },
      { name: "state", tab: "layout" },
      { name: "titleLocation", tab: "layout" },
      { name: "descriptionLocation", tab: "layout" },
      { name: "errorLocation", tab: "layout" },
      { name: "indent", tab: "layout" },
      {
        name: "width",
        tab: "layout",
      },
      {
        name: "minWidth",
        tab: "layout",
      },
      {
        name: "maxWidth",
        tab: "layout",
      },
      { name: "effectiveColSpan", tab: "layout" },
      { name: "visibleIf", tab: "logic", index: 100 },
      { name: "enableIf", tab: "logic", index: 200 },
      { name: "requiredIf", tab: "logic", index: 300 },
      { name: "bindings", tab: "logic", index: 400 },
      { name: "defaultValueExpression", tab: "logic", index: 500 },
      { name: "resetValueIf", tab: "logic", index: 600 },
      { name: "setValueIf", tab: "logic", index: 700 },
      { name: "setValueExpression", tab: "logic", index: 800 },
      { name: "valueName", tab: "data" },
      { name: "defaultValue", tab: "data" },
      { name: "correctAnswer", tab: "data" },
      { name: "useDisplayValuesInDynamicTexts", tab: "data" },
      { name: "defaultDisplayValue", tab: "data" },
      { name: "clearIfInvisible", tab: "data" },
      { name: "validators", tab: "validation" },
      { name: "requiredErrorText", tab: "validation" },
      { name: "requireTrueErrorText", tab: "validation" }
    ],
    tabs: [
      { name: "layout", index: 100 },
      { name: "logic", index: 200 },
      { name: "data", index: 300 },
      { name: "validation", index: 400 }
    ]
  },
  comment: {
    properties: [
      "placeholder",
      { name: "rows", tab: "layout" },
      { name: "autoGrow", tab: "layout" },
      { name: "allowResize", tab: "layout" },
      { name: "textUpdateMode", tab: "data" },
      { name: "maxLength", tab: "validation" },
    ]
  },
  file: {
    properties: [
      "sourceType",
      "cameraFacingMode",
      "allowMultiple",
      "maxFiles",
      "showPreview",
      "allowImagesPreview",
      "waitForUpload",
      "confirmDelete",
      "storeDataAsText",
      "allowCameraAccess",
      "acceptedCategories",
      "acceptedTypes",
      "maxSize",
      "imageHeight",
      "imageWidth",
      "filePlaceholder",
      "photoPlaceholder",
      "fileOrPhotoPlaceholder"
    ]
  },
  signaturepad: {
    properties: [
      "dataFormat",
      "signatureWidth",
      "signatureHeight",
      "signatureAutoScaleEnabled",
      "showPlaceholder",
      "placeholder",
      "placeholderReadOnly",
      "allowClear",
      "backgroundImage",
      "backgroundColor",
      "penMinWidth",
      "penMaxWidth",
      "penColor",
      "waitForUpload",
      { name: "storeDataAsText" },
    ]
  },
  html: {
    properties: ["html"]
  },
  filter: {
    properties: [
      { name: "targetQuestion", tab: "filterSettings" },
      { name: "fields", tab: "filterSettings" },
      { name: "showQuickFilters", tab: "filterSettings" },
      { name: "showSearchBar", tab: "filterSettings" },
      { name: "searchFields", tab: "filterSettings" },
      { name: "searchPlaceholder", tab: "filterSettings" },
      { name: "showAllFiltersButton", tab: "filterSettings" },
      { name: "presets", tab: "filterPresets" },
      { name: "defaultPreset", tab: "filterPresets" },
      { name: "showPresets", tab: "filterPresets" },
      { name: "allowEditPresets", tab: "filterPresets" },
      { name: "allowAddPresets", tab: "filterPresets" },
      { name: "allowDeletePresets", tab: "filterPresets" }
    ],
    tabs: [{ name: "filterSettings", index: 10 }, { name: "filterPresets", index: 20 }]
  },
  matrixdropdownbase: {
    properties: [
      "cellType",
      "detailPanelMode",
      "detailPanelShowOnAdding",
      "singleInputTitleTemplate",
      { name: "columnMinWidth", tab: "layout" },
      { name: "rowTitleWidth", tab: "layout" },
      { name: "verticalAlign", tab: "layout" },
      { name: "cellErrorLocation", tab: "layout" },
      { name: "detailErrorLocation", tab: "layout" },
      { name: "columnsVisibleIf", tab: "logic", index: 1000 },
      { name: "rowsVisibleIf", tab: "logic", index: 1100 },
      { name: "columns", tab: "columns" },
      { name: "showHeader", tab: "columns" },
      { name: "rows", tab: "rows" },
      { name: "alternateRows", tab: "rows" },
      { name: "transposeData", tab: "rows" },
      { name: "choices", tab: "choices" },
      { name: "columnColCount", tab: "choices" }
    ],
    tabs: [
      { name: "columns", index: 10 },
      { name: "rows", index: 11 },
      { name: "choices", index: 12 }
    ]
  },
  matrixdynamic: {
    properties: [
      { name: "rowCount", tab: "rows" },
      { name: "minRowCount", tab: "rows" },
      { name: "maxRowCount", tab: "rows" },
      { name: "allowAddRows", tab: "rows" },
      { name: "addRowText", tab: "rows" },
      { name: "allowRemoveRows", tab: "rows" },
      { name: "removeRowText", tab: "rows" },
      { name: "confirmDelete", tab: "rows" },
      { name: "confirmDeleteText", tab: "rows" },
      { name: "allowRowReorder", tab: "rows" },
      { name: "pageSize", tab: "rows" },
      { name: "sortCriteria", tab: "rows" },
      { name: "allowSort", tab: "rows" },
      { name: "maxSortLevel", tab: "rows" },
      { name: "showSortBar", tab: "rows" },
      { name: "alternateRows", tab: "rows" },
      { name: "transposeData", tab: "rows" },
      { name: "detailPanelMode", tab: "rows" },
      { name: "detailPanelShowOnAdding", tab: "rows" },
      { name: "addRowButtonLocation", tab: "layout" },
      { name: "rowCountExpression", tab: "logic", index: 350 },
      { name: "placeholder", tab: "choices" },
      { name: "hideColumnsIfEmpty", tab: "columns" },
      { name: "noRowsText", tab: "columns" },
      { name: "defaultRowValue", tab: "data" },
      { name: "copyDefaultValueFromLastEntry", tab: "data" },
      { name: "keyName", tab: "validation" },
      { name: "keyDuplicationError", tab: "validation" }
    ]
  },
  matrixdropdown: {
    properties: [
      { name: "rowOrder", tab: "rows" },
      { name: "pageSize", tab: "rows" },
      { name: "alternateRows", tab: "rows" },
      { name: "hideIfRowsEmpty", tab: "rows" },
      { name: "transposeData", tab: "rows" },
      { name: "detailPanelMode", tab: "rows" },
      { name: "totalText", tab: "rows" },
      { name: "placeholder", tab: "choices" },
      { name: "keyDuplicationError", tab: "validation" },
    ]
  },
  matrix: {
    properties: [
      "cellType",
      { name: "columnMinWidth", tab: "layout" },
      { name: "rowTitleWidth", tab: "layout" },
      { name: "verticalAlign", tab: "layout" },

      { name: "columnsVisibleIf", tab: "logic", index: 1000 },
      { name: "rowsVisibleIf", tab: "logic", index: 1100 },
      { name: "eachRowRequired", tab: "validation" },
      { name: "eachRowUnique", tab: "validation" },
      { name: "columns", tab: "columns" },
      { name: "showHeader", tab: "columns" },
      { name: "rows", tab: "rows" },
      { name: "rowOrder", tab: "rows" },
      { name: "alternateRows", tab: "rows" },
      { name: "hideIfRowsEmpty", tab: "rows" },
      { name: "cells", tab: "cells" }
    ],
    tabs: [
      { name: "columns", index: 10 },
      { name: "rows", index: 11 },
      { name: "cells", index: 500 }
    ]
  },
  multipletext: {
    properties: [
      { name: "colCount", tab: "layout" },
      { name: "inputSize", tab: "layout" },
      { name: "itemErrorLocation", tab: "layout" },
      { name: "items", tab: "items" },
      { name: "itemTitleWidth", tab: "layout" },
    ],
    tabs: [{ name: "items", index: 10 }]
  },
  rating: {
    properties: [
      { name: "displayMode", tab: "rateValues" },
      { name: "rateType", tab: "rateValues" },
      { name: "rateColorMode", tab: "rateValues" },
      { name: "scaleColorMode", tab: "rateValues" },
      { name: "rateCount", tab: "rateValues" },
      { name: "autoGenerate", tab: "rateValues" },
      { name: "rateValues", tab: "rateValues" },
      { name: "rateMin", tab: "rateValues" },
      { name: "rateMax", tab: "rateValues" },
      { name: "rateStep", tab: "rateValues" },
      { name: "minRateDescription", tab: "rateValues" },
      { name: "maxRateDescription", tab: "rateValues" },
      { name: "rateDescriptionLocation", tab: "rateValues" },
      { name: "displayRateDescriptionsAsExtremeItems", tab: "rateValues" },
    ],
    tabs: [{ name: "rateValues", index: 10 }]
  },
  slider: {
    properties: [
      { name: "sliderType", tab: "sliderSettings" },
      { name: "min", tab: "sliderSettings" },
      { name: "max", tab: "sliderSettings" },
      { name: "step", tab: "sliderSettings" },
      // { name: "segmentCount", tab: "sliderSettings" },
      { name: "minRangeLength", tab: "sliderSettings" },
      { name: "maxRangeLength", tab: "sliderSettings" },
      { name: "showLabels", tab: "sliderSettings" },
      { name: "autoGenerate", tab: "sliderSettings" },
      { name: "labelCount", tab: "sliderSettings" },
      { name: "customLabels", tab: "sliderSettings" },
      { name: "labelFormat", tab: "sliderSettings" },
      { name: "tooltipVisibility", tab: "sliderSettings" },
      { name: "tooltipFormat", tab: "sliderSettings" },
      { name: "allowSwap", tab: "sliderSettings" },
      { name: "minValueExpression", tab: "logic", index: 410 },
      { name: "maxValueExpression", tab: "logic", index: 420 },
    ],
    tabs: [{ name: "sliderSettings", index: 10 }]
  },
  selectbase: {
    properties: [
      { name: "choices", tab: "choices" },
      { name: "choicesFromQuestion", tab: "choices" },
      { name: "choicesFromQuestionMode", tab: "choices" },
      { name: "choiceValuesFromQuestion", tab: "choices" },
      { name: "choiceTextsFromQuestion", tab: "choices" },
      { name: "choicesOrder", tab: "choices" },
      { name: "allowCustomChoices", tab: "choices" },
      { name: "createCustomChoiceText", tab: "choices" },
      { name: "textWrapEnabled", tab: "choices" },
      { name: "showOtherItem", tab: "choices" },
      { name: "otherText", tab: "choices" },
      { name: "otherPlaceholder", tab: "choices" },
      { name: "showNoneItem", tab: "choices" },
      { name: "noneText", tab: "choices" },
      { name: "showRefuseItem", tab: "choices" },
      { name: "refuseText", tab: "choices" },
      { name: "showDontKnowItem", tab: "choices" },
      { name: "dontKnowText", tab: "choices" },
      { name: "separateSpecialChoices", tab: "choices" },
      { name: "choiceShortcutsEnabled", tab: "choices" },
      { name: "choicesByUrl", tab: "choicesByUrl" },
      { name: "colCount", tab: "layout" },
      { name: "hideIfChoicesEmpty", tab: "logic", index: 1000 },
      { name: "choicesVisibleIf", tab: "logic", index: 1100 },
      { name: "choicesEnableIf", tab: "logic", index: 1200 },
      { name: "otherErrorText", tab: "validation" },
    ],
    tabs: [
      { name: "choices", index: 10 },
      { name: "choicesByUrl", index: 11 }
    ]
  },
  checkbox: {
    properties: [
      { name: "showSelectAllItem", tab: "choices" },
      { name: "selectAllText", tab: "choices" },
      { name: "minSelectedChoices", tab: "choices" },
      { name: "maxSelectedChoices", tab: "choices" },
      { name: "separateSpecialChoices", tab: "choices" },
      { name: "choiceShortcutsEnabled", tab: "choices" },
      { name: "valuePropertyName", tab: "data" }
    ]
  },
  ranking: {
    properties: [
      { name: "rankDropdownEnabled" },
      { name: "selectToRankEnabled" },
      { name: "selectToRankAreasLayout" },
      "selectToRankEmptyRankedAreaText",
      "selectToRankEmptyUnrankedAreaText",
      { name: "minSelectedChoices", tab: "choices" },
      { name: "maxSelectedChoices", tab: "choices" },
    ]
  },
  radiogroup: {
    properties: [
      { name: "separateSpecialChoices", tab: "choices" },
      { name: "choiceShortcutsEnabled", tab: "choices" },
    ]
  },
  dropdown: {
    properties: [
      "placeholder",
      "autocomplete",
      { name: "choicesMin", tab: "choices" },
      { name: "choicesMax", tab: "choices" },
      { name: "choicesStep", tab: "choices" },
      { name: "searchMode", tab: "choices" },
    ]
  },
  tagbox: {
    properties: [
      "closeOnSelect",
      "placeholder",
      { name: "searchEnabled", tab: "choices" },
      { name: "searchMode", tab: "choices" },
      { name: "hideSelectedItems", tab: "choices" },
    ]
  },
  imagepicker: {
    properties: [
      "contentMode",
      "imageFit",
      "minImageWidth",
      "maxImageWidth",
      "minImageHeight",
      "maxImageHeight",
      "imageHeight",
      "imageWidth",
      "multiSelect",
      "showLabel",
    ]
  },
  image: {
    properties: [
      "imageLink",
      "contentMode",
      "imageFit",
      "imageHeight",
      "imageWidth",
      "altText"
    ]
  },
  "itemvalue[]@choices": {
    properties: ["visibleIf", "enableIf"],
    tabs: [{ name: "general" }]
  },
  "choiceitem[]@choices": {
    properties: ["visibleIf", "enableIf", "showCommentArea", "isCommentRequired", "commentPlaceholder"],
    tabs: [{ name: "general" }]
  },
  "imageitemvalue[]@choices": {
    properties: ["value", "text", "visibleIf", "enableIf", "imageLink"]
  },
  "itemvalue[]@rows": {
    properties: [{ name: "visibleIf" }, { name: "enableIf" }],
    tabs: [{ name: "general" }]
  },
  "itemvalue[]@columns": {
    properties: [{ name: "visibleIf" }, { name: "enableIf" }],
    tabs: [{ name: "general" }]
  },
  text: {
    properties: [
      "inputType",
      "min",
      "max",
      "step",
      "placeholder",
      "autocomplete",
      "dataList",
      { name: "minValueExpression", tab: "logic", index: 1000 },
      { name: "maxValueExpression", tab: "logic", index: 1100 },
      { name: "inputSize", tab: "layout" },
      { name: "inputTextAlignment", tab: "layout" },
      { name: "maxLength", tab: "validation" },
      { name: "minErrorText", tab: "validation" },
      { name: "maxErrorText", tab: "validation" },
      { name: "stepErrorText", tab: "validation" },
      { name: "textUpdateMode", tab: "data" },
      { name: "maskType", tab: "mask" },
      { name: "maskSettings", tab: "mask" },
    ],
    tabs: [
      { name: "mask", index: 250 }
    ]
  },
  datetimepicker: {
    properties: [
      { name: "pickerType", tab: "dateTimePickerSettings" },
      { name: "selectionMode", tab: "dateTimePickerSettings" },
      { name: "datePattern", tab: "dateTimePickerSettings" },
      { name: "firstDayOfWeek", tab: "dateTimePickerSettings" },
      { name: "timePattern", tab: "dateTimePickerSettings" },
      { name: "timeView", tab: "dateTimePickerSettings" },
      { name: "timeStep", tab: "dateTimePickerSettings" },
      { name: "showTimeList", tab: "dateTimePickerSettings" },
      { name: "min", tab: "dateTimePickerSettings" },
      { name: "max", tab: "dateTimePickerSettings" },
      { name: "placeholder", tab: "dateTimePickerSettings" },
      { name: "showRangeLabels", tab: "dateTimePickerSettings" },
      { name: "rangeStartLabel", tab: "dateTimePickerSettings" },
      { name: "rangeStartPlaceholder", tab: "dateTimePickerSettings" },
      { name: "rangeEndLabel", tab: "dateTimePickerSettings" },
      { name: "rangeEndPlaceholder", tab: "dateTimePickerSettings" },
      { name: "allowClear", tab: "dateTimePickerSettings" },
      { name: "minValueExpression", tab: "logic", index: 310 },
      { name: "maxValueExpression", tab: "logic", index: 320 },
      { name: "minErrorText", tab: "validation" },
      { name: "maxErrorText", tab: "validation" },
      { name: "rangeErrorText", tab: "validation" },
    ],
    tabs: [{ name: "dateTimePickerSettings", index: 10 }]
  },
  boolean: {
    properties: [
      "displayMode",
      "label",
      "labelTrue",
      "labelFalse",
      "swapOrder",
      { name: "valueTrue", tab: "data" },
      { name: "valueFalse", tab: "data" }
    ]
  },
  expression: {
    properties: [
      "expression",
      "displayStyle",
      "currency",
      "format",
      "maximumFractionDigits",
      "minimumFractionDigits",
      "useGrouping",
      { name: "precision", tab: "data" }
    ]
  },
  "panellayoutcolumn": {
    properties: ["effectiveWidth", "questionTitleWidth"]
  },
  matrixdropdowncolumn: {
    properties: ["name", "title"]
  },
  "matrixdropdowncolumn@default": {
    properties: [
      "name",
      "title",
      "cellType",
      "visible",
      "readOnly",
      "readOnlyMode",
      "isRequired",
      "requireTrue",
      "isUnique",
      "showInMultipleColumns",
      "allowSort",
      "width",
      "minWidth",
      { name: "visibleIf", tab: "logic" },
      { name: "enableIf", tab: "logic" },
      { name: "requiredIf", tab: "logic" },
      { name: "defaultValueExpression", tab: "logic" },
      { name: "resetValueIf", tab: "logic" },
      { name: "setValueIf", tab: "logic" },
      { name: "setValueExpression", tab: "logic" },
      { name: "totalType", tab: "totals" },
      { name: "totalDisplayStyle", tab: "totals" },
      { name: "totalCurrency", tab: "totals" },
      { name: "totalFormat", tab: "totals" },
      { name: "totalExpression", tab: "totals" },
      { name: "validators", tab: "validation" },
      { name: "requiredErrorText", tab: "validation" },
      { name: "requireTrueErrorText", tab: "validation" },
      { name: "defaultDisplayValue", tab: "data" }
    ],
    tabs: [
      { name: "general", index: 5 },
      { name: "logic", index: 20 },
      { name: "data", index: 25 },
      { name: "totals", index: 40 },
      { name: "validation", index: 60 }
    ]
  },
  "matrixdropdowncolumn@checkbox": {
    properties: [
      { name: "choices", tab: "choices", index: 0 },
      { name: "choicesFromQuestion", tab: "choices" },
      { name: "choicesFromQuestionMode", tab: "choices" },
      { name: "choiceValuesFromQuestion", tab: "choices" },
      { name: "choiceTextsFromQuestion", tab: "choices" },
      { name: "showOtherItem", tab: "choices" },
      { name: "otherText", tab: "choices" },
      { name: "otherPlaceholder", tab: "choices" },
      { name: "choicesOrder", tab: "choices" },
      { name: "colCount", tab: "choices" },
      { name: "showSelectAllItem", tab: "choices" },
      { name: "showNoneItem", tab: "choices" },
      { name: "noneText", tab: "choices" },
      { name: "showRefuseItem", tab: "choices" },
      { name: "refuseText", tab: "choices" },
      { name: "showDontKnowItem", tab: "choices" },
      { name: "dontKnowText", tab: "choices" },
      { name: "minSelectedChoices", tab: "choices" },
      { name: "maxSelectedChoices", tab: "choices" },
      { name: "selectAllText", tab: "choices" },
      { name: "choicesVisibleIf", tab: "logic" },
      { name: "choicesEnableIf", tab: "logic" },
      { name: "choicesByUrl", tab: "choicesByUrl" },
    ],
    tabs: [
      { name: "choices", index: 10 },
      { name: "choicesByUrl", index: 11 }
    ]
  },
  "matrixdropdowncolumn@radiogroup": {
    properties: [
      { name: "choices", tab: "choices", index: 0 },
      { name: "choicesFromQuestion", tab: "choices" },
      { name: "choicesFromQuestionMode", tab: "choices" },
      { name: "choiceValuesFromQuestion", tab: "choices" },
      { name: "choiceTextsFromQuestion", tab: "choices" },
      { name: "showOtherItem", tab: "choices" },
      { name: "otherText", tab: "choices" },
      { name: "otherPlaceholder", tab: "choices" },
      { name: "choicesOrder", tab: "choices" },
      { name: "colCount", tab: "choices" },
      { name: "showNoneItem", tab: "choices" },
      { name: "noneText", tab: "choices" },
      { name: "showRefuseItem", tab: "choices" },
      { name: "refuseText", tab: "choices" },
      { name: "showDontKnowItem", tab: "choices" },
      { name: "dontKnowText", tab: "choices" },
      { name: "choicesVisibleIf", tab: "logic" },
      { name: "choicesEnableIf", tab: "logic" },
      { name: "choicesByUrl", tab: "choicesByUrl" },
    ],
    tabs: [
      { name: "choices", index: 10 },
      { name: "choicesByUrl", index: 11 }
    ]
  },
  "matrixdropdowncolumn@dropdown": {
    properties: [
      "placeholder",
      { name: "choices", tab: "choices", index: 0 },
      { name: "choicesFromQuestion", tab: "choices" },
      { name: "choicesFromQuestionMode", tab: "choices" },
      { name: "choiceValuesFromQuestion", tab: "choices" },
      { name: "choiceTextsFromQuestion", tab: "choices" },
      { name: "showOtherItem", tab: "choices" },
      { name: "otherText", tab: "choices" },
      { name: "otherPlaceholder", tab: "choices" },
      { name: "choicesOrder", tab: "choices" },
      { name: "showNoneItem", tab: "choices" },
      { name: "noneText", tab: "choices" },
      { name: "showRefuseItem", tab: "choices" },
      { name: "refuseText", tab: "choices" },
      { name: "showDontKnowItem", tab: "choices" },
      { name: "dontKnowText", tab: "choices" },
      { name: "choicesMin", tab: "choices" },
      { name: "choicesMax", tab: "choices" },
      { name: "choicesStep", tab: "choices" },
      { name: "allowClear", tab: "choices" },
      { name: "choicesVisibleIf", tab: "logic" },
      { name: "choicesEnableIf", tab: "logic" },
      { name: "choicesByUrl", tab: "choicesByUrl" },
    ],
    tabs: [
      { name: "choices", index: 10 },
      { name: "choicesByUrl", index: 11 }
    ]
  },
  "matrixdropdowncolumn@tagbox": {
    properties: [
      "placeholder",
      { name: "choices", tab: "choices", index: 0 },
      { name: "choicesFromQuestion", tab: "choices" },
      { name: "choicesFromQuestionMode", tab: "choices" },
      { name: "choiceValuesFromQuestion", tab: "choices" },
      { name: "choiceTextsFromQuestion", tab: "choices" },
      { name: "showOtherItem", tab: "choices" },
      { name: "otherText", tab: "choices" },
      { name: "otherPlaceholder", tab: "choices" },
      { name: "choicesOrder", tab: "choices" },
      { name: "showNoneItem", tab: "choices" },
      { name: "noneText", tab: "choices" },
      { name: "showRefuseItem", tab: "choices" },
      { name: "refuseText", tab: "choices" },
      { name: "showDontKnowItem", tab: "choices" },
      { name: "dontKnowText", tab: "choices" },
      { name: "choicesMin", tab: "choices" },
      { name: "choicesMax", tab: "choices" },
      { name: "choicesStep", tab: "choices" },
      { name: "allowClear", tab: "choices" },
      { name: "choicesVisibleIf", tab: "logic" },
      { name: "choicesEnableIf", tab: "logic" },
      { name: "choicesByUrl", tab: "choicesByUrl" },
    ],
    tabs: [
      { name: "choices", index: 10 },
      { name: "choicesByUrl", index: 11 }
    ]
  },
  "matrixdropdowncolumn@text": {
    properties: [
      "inputType",
      "min",
      "max",
      "step",
      "placeholder",
      "dataList",
      "maxLength",
      { name: "maskType", tab: "mask" },
      { name: "maskSettings", tab: "mask" },
    ],
    tabs: [
      { name: "mask", index: 20 }
    ]
  },
  "matrixdropdowncolumn@comment": {
    properties: ["rows", "placeholder", "maxLength"]
  },
  "matrixdropdowncolumn@boolean": {
    properties: [
      "displayMode",
      { name: "labelTrue", tab: "data" },
      { name: "labelFalse", tab: "data" },
      { name: "valueTrue", tab: "data" },
      { name: "valueFalse", tab: "data" },
      { name: "defaultValue", tab: "data" }
    ],
    tabs: [{ name: "data", index: 25 }]
  },
  "matrixdropdowncolumn@expression": {
    properties: [
      "expression",
      "displayStyle",
      "currency"
    ]
  },
  "matrixdropdowncolumn@rating": {
    properties: [
      { name: "displayMode", tab: "rateValues" },
      { name: "rateType", tab: "rateValues" },
      { name: "rateColorMode", tab: "rateValues" },
      { name: "scaleColorMode", tab: "rateValues" },
      { name: "rateCount", tab: "rateValues" },
      { name: "autoGenerate", tab: "rateValues" },
      { name: "rateValues", tab: "rateValues" },
      { name: "rateMin", tab: "rateValues" },
      { name: "rateMax", tab: "rateValues" },
      { name: "rateStep", tab: "rateValues" },
      { name: "minRateDescription", tab: "rateValues" },
      { name: "maxRateDescription", tab: "rateValues" },
      { name: "rateDescriptionLocation", tab: "rateValues" },
      { name: "displayRateDescriptionsAsExtremeItems", tab: "rateValues" },

    ],
    tabs: [{ name: "rateValues", index: 5 }]
  },
  "matrixdropdowncolumn@slider": {
    properties: [
      { name: "sliderType", tab: "sliderSettings" },
      { name: "min", tab: "sliderSettings" },
      { name: "max", tab: "sliderSettings" },
      { name: "step", tab: "sliderSettings" },
      { name: "minRangeLength", tab: "sliderSettings" },
      { name: "maxRangeLength", tab: "sliderSettings" },
      { name: "showLabels", tab: "sliderSettings" },
      { name: "autoGenerate", tab: "sliderSettings" },
      { name: "labelCount", tab: "sliderSettings" },
      { name: "customLabels", tab: "sliderSettings" },
      { name: "labelFormat", tab: "sliderSettings" },
      { name: "tooltipVisibility", tab: "sliderSettings" },
      { name: "tooltipFormat", tab: "sliderSettings" },
      { name: "allowSwap", tab: "sliderSettings" },
      { name: "minValueExpression", tab: "logic", index: 410 },
      { name: "maxValueExpression", tab: "logic", index: 420 },
    ],
    tabs: [{ name: "sliderSettings", index: 10 }]
  },
  multipletextitem: {
    properties: [
      "name",
      "title",
      "inputType",
      "isRequired",
      "inputSize",
      "placeholder",
      "inputTextAlignment",
      { name: "maxLength", tab: "validation" },
      { name: "requiredErrorText", tab: "validation" },
      { name: "validators", tab: "validation" },
      { name: "defaultValueExpression", tab: "logic", index: 1000 },
      { name: "minValueExpression", tab: "logic", index: 1100 },
      { name: "maxValueExpression", tab: "logic", index: 1200 },
      { name: "maskType", tab: "mask" },
      { name: "maskSettings", tab: "mask" },
    ],
    tabs: [
      { name: "logic", index: 200 },
      { name: "mask", index: 250 },
      { name: "validation", index: 300 }
    ]
  },
  "multipletext@items": {
    properties: ["name", "title"]
  },
  calculatedvalue: {
    properties: ["name", "expression", "includeIntoResult", "calculateOnComplete"]
  },
  "calculatedvalue@items": {
    properties: ["name", "expression"]
  },
  // The Filter Control's fields: the row of the matrix, then its detail panel
  "filter@fields": {
    properties: ["name", "title"]
  },
  "filterfield@fields": {
    properties: ["operators", "showInQuickFilters"]
  },
  // The Filter Control's presets: the row of the matrix, then its detail panel
  "filter@presets": {
    properties: ["name", "title"]
  },
  "filterpreset@presets": {
    properties: ["expression", "allowEdit", "allowDelete"]
  },
  paneldynamic: {
    properties: [
      { name: "panelCount", tab: "entries" },
      { name: "minPanelCount", tab: "entries" },
      { name: "maxPanelCount", tab: "entries" },
      { name: "allowAddPanel", tab: "entries" },
      { name: "addPanelText", tab: "entries" },
      { name: "allowRemovePanel", tab: "entries" },
      { name: "removePanelText", tab: "entries" },
      { name: "confirmDelete", tab: "entries" },
      { name: "confirmDeleteText", tab: "entries" },
      { name: "pageSize", tab: "entries" },
      { name: "sortCriteria", tab: "entries" },
      { name: "allowSort", tab: "entries" },
      { name: "maxSortLevel", tab: "entries" },
      { name: "displayMode", tab: "entries" },
      { name: "templateTitle", tab: "entries" },
      { name: "templateTitlePlaceholder", tab: "entries" },
      { name: "templateDescription", tab: "entries" },
      { name: "panelsState", tab: "entries" },
      { name: "templateTabTitle", tab: "entries" },
      { name: "tabTitlePlaceholder", tab: "entries" },
      { name: "tabAlign", tab: "entries" },
      { name: "noEntriesText", tab: "entries" },
      { name: "prevPanelText", tab: "entries" },
      { name: "nextPanelText", tab: "entries" },
      { name: "showProgressBar", tab: "entries" },
      { name: "progressBarLocation", tab: "entries" },
      { name: "panelCountExpression", tab: "logic", index: 350 },
      { name: "defaultPanelValue", tab: "data" },
      { name: "copyDefaultValueFromLastEntry", tab: "data" },
      { name: "templateQuestionTitleLocation", tab: "questionSettings" },
      { name: "templateQuestionTitleWidth", tab: "questionSettings" },
      { name: "templateErrorLocation", tab: "questionSettings" },
      { name: "templateVisibleIf", tab: "logic" },
      { name: "removePanelButtonLocation", tab: "layout" },
      { name: "newPanelPosition", tab: "layout" },
      { name: "showNumber", tab: "numbering" },
      { name: "showQuestionNumbers", tab: "numbering" },
      { name: "questionStartIndex", tab: "numbering" },
      { name: "keyName", tab: "validation" },
      { name: "keyDuplicationError", tab: "validation" }
    ],
    tabs: [
      { name: "entries", index: 10 },
      { name: "questionSettings", index: 20 },
      { name: "numbering", index: 350 }
    ]
  },
  panelbase: {
    properties: [
      "name",
      "title",
      "description",
      "visible",
      "readOnly",
      "readOnlyMode",
      { name: "visibleIf", tab: "logic" },
      { name: "enableIf", tab: "logic" },
      { name: "requiredIf", tab: "logic" },
      { name: "questionTitleLocation", tab: "questionSettings" },
      { name: "questionTitleWidth", tab: "questionSettings" },
      { name: "questionErrorLocation", tab: "questionSettings" },
      { name: "gridLayoutColumns", tab: "questionSettings", index: 900 },
      { name: "questionOrder", tab: "questionSettings" },
    ],
    tabs: [
      { name: "questionSettings", index: 100 },
      { name: "logic", index: 200 },
      { name: "data", index: 300 },
      { name: "validation", index: 400 }
    ]
  },
  panel: {
    properties: [
      "isRequired",
      { name: "innerIndent", tab: "questionSettings" },
      { name: "requiredErrorText", tab: "validation" },
      { name: "page", tab: "layout" },
      { name: "startWithNewLine", tab: "layout" },
      { name: "state", tab: "layout" },
      { name: "width", tab: "layout" },
      { name: "minWidth", tab: "layout" },
      { name: "maxWidth", tab: "layout" },
      { name: "effectiveColSpan", tab: "layout" },
      { name: "showNumber", tab: "numbering" },
      { name: "showQuestionNumbers", tab: "numbering" },
      { name: "questionStartIndex", tab: "numbering" }
    ],
    tabs: [
      { name: "layout", index: 150 },
      { name: "numbering", index: 350 }
    ]
  },
  page: {
    properties: [
      "navigationTitle",
      "navigationDescription",
      "timeLimit",
      { name: "questionStartIndex", tab: "questionSettings" },
      { name: "showNavigationButtons", tab: "navigation" }
    ],
    tabs: [{ name: "navigation", index: 350 }, { name: "layout", visible: false }]
  },
  survey: {
    properties: [
      "title",
      "description",
      "showTitle",
      "readOnly",
      "readOnlyMode",
      "locale",
      "cookieName",
      "widthMode",
      "width",

      { name: "questionsOnPageMode", tab: "navigation" },
      { name: "firstPageIsStartPage", tab: "navigation" },
      { name: "autoAdvanceEnabled", tab: "navigation" },
      { name: "autoAdvanceAllowComplete", tab: "navigation" },
      { name: "showNavigationButtons", tab: "navigation" },
      { name: "navigationButtonsLocation", tab: "navigation" },
      { name: "showPrevButton", tab: "navigation" },
      { name: "showProgressBar", tab: "navigation" },
      { name: "progressBarType", tab: "navigation" },
      { name: "progressBarLocation", tab: "navigation" },
      { name: "progressBarShowNavigationText", tab: "navigation" },
      { name: "progressBarNavigationTextLocation", tab: "navigation" },
      { name: "progressBarShowPageNumbers", tab: "navigation" },
      { name: "progressBarInheritWidthFrom", tab: "navigation" },
      { name: "showTOC", tab: "navigation" },
      { name: "tocLocation", tab: "navigation" },
      { name: "showPreviewBeforeComplete", tab: "navigation" },
      { name: "previewMode", tab: "navigation" },
      { name: "showPreviewInNavigation", tab: "navigation" },
      { name: "previewNavigationTitle", tab: "navigation" },
      { name: "previewText", tab: "navigation" },
      { name: "editText", tab: "navigation" },
      { name: "startSurveyText", tab: "navigation" },
      { name: "pagePrevText", tab: "navigation" },
      { name: "pageNextText", tab: "navigation" },
      { name: "completeText", tab: "navigation" },

      { name: "questionOrder", tab: "question" },
      { name: "questionTitleLocation", tab: "question" },
      { name: "questionDescriptionLocation", tab: "question" },
      { name: "showQuestionNumbers", tab: "question" },
      { name: "questionTitlePattern", tab: "question" },
      { name: "requiredMark", tab: "question" },
      { name: "questionStartIndex", tab: "question" },
      { name: "questionErrorLocation", tab: "question" },
      {
        name: "autoFocusFirstQuestion",
        tab: "question"
      },
      { name: "choiceShortcutsEnabled", tab: "question" },
      { name: "showKeyboardHints", tab: "question" },
      { name: "maxTextLength", tab: "question" },
      { name: "maxCommentLength", tab: "question" },
      { name: "commentAreaRows", tab: "question" },
      { name: "autoGrowComment", tab: "question" },
      { name: "allowResizeComment", tab: "question" },
      { name: "pages", tab: "pages" },
      { name: "showPageTitles", tab: "pages" },
      { name: "showPageNumbers", tab: "pages" },
      { name: "gridLayoutEnabled", tab: "pages" },

      { name: "regionalFormat", tab: "regionalFormat" },

      { name: "calculatedValues", tab: "logic" },
      { name: "triggers", tab: "logic" },

      { name: "clearInvisibleValues", tab: "data" },
      { name: "textUpdateMode", tab: "data" },
      { name: "partialSendEnabled", tab: "data" },
      { name: "storeOthersAsComment", tab: "data" },

      { name: "autoFocusFirstError", tab: "validation" },
      { name: "checkErrorsMode", tab: "validation" },
      { name: "validateVisitedEmptyFields", tab: "validation" },

      { name: "navigateToUrl", tab: "showOnCompleted" },
      { name: "navigateToUrlOnCondition", tab: "showOnCompleted" },
      { name: "showCompletePage", tab: "showOnCompleted" },
      { name: "completedHtml", tab: "showOnCompleted" },
      { name: "completedHtmlOnCondition", tab: "showOnCompleted" },
      { name: "loadingHtml", tab: "showOnCompleted" },
      { name: "completedBeforeHtml", tab: "showOnCompleted" },

      { name: "showTimer", tab: "timer" },
      { name: "timerLocation", tab: "timer" },
      { name: "timeLimit", tab: "timer" },
      { name: "timeLimitPerPage", tab: "timer" },
      { name: "timerInfoMode", tab: "timer" },

      { name: "logo", tab: "logo" },
      { name: "logoPosition", tab: "logo" },
      { name: "logoWidth", tab: "logo" },
      { name: "logoHeight", tab: "logo" },
      { name: "logoFit", tab: "logo" }
    ],
    tabs: [
      { name: "logo", index: 50 },
      { name: "navigation", index: 100 },
      { name: "question", index: 200 },
      { name: "pages", index: 250 },
      { name: "regionalFormat", index: 260 },
      { name: "logic", index: 300 },
      { name: "data", index: 400 },
      { name: "validation", index: 500 },
      { name: "showOnCompleted", index: 600 },
      { name: "timer", index: 700 }
    ]
  },
  "page@survey": {
    properties: ["name", "title"]
  },
  choicesByUrl: {
    properties: [
      "url",
      "path",
      "valueName",
      "titleName",
      "allowEmptyResponse"
    ]
  },
  "patternmask@maskSettings": {
    properties: [
      "pattern",
      "saveMaskedValue",
    ]
  },
  "datetimemask@maskSettings": {
    properties: [
      "pattern",
      "min",
      "max",
      "saveMaskedValue",
    ]
  },
  "numericmask@maskSettings": {
    properties: [
      "min",
      "max",
      "precision",
      "showTrailingZeros",
      "decimalSeparator",
      "thousandsSeparator",
      "allowNegativeValues",
      "saveMaskedValue",
    ]
  },
  "currencymask@maskSettings": {
    properties: [
      "currencySymbol",
      "currencyPattern",
      "min",
      "max",
      "precision",
      "showTrailingZeros",
      "decimalSeparator",
      "thousandsSeparator",
      "allowNegativeValues",
      "saveMaskedValue",
    ]
  },
  "patternmask": {
    properties: ["pattern"]
  },
  "datetimemask": {
    properties: ["pattern"]
  },
  "currencymask": {
    properties: ["currencySymbol", "currencyPattern"]
  }
};

export const defaultPropertyGridDefinition: ISurveyPropertyGridDefinition = {
  generateOtherTab: true,
  classes: defaultProperties
};

export class SurveyQuestionEditorDefinition {
  public static definition: ISurveyPropertiesDefinition = defaultProperties;
}
