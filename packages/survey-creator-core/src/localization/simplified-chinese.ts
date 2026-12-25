import { setupLocale } from "survey-creator-core";

export var simplifiedChineseTranslation = {
  // survey templates
  survey: {
    // [Auto-translated] "Duplicate"
    duplicate: "重复"
  },
  // Creator tabs
  tabs: {
    // "Preview"
    preview: "测试问卷",
    // "Themes"
    theme: "主题",
    // "Translations"
    translation: "转换",
    // "Designer"
    designer: "问卷设计器",
    // "JSON Editor"
    json: "JSON 编辑器",
    // [Auto-translated] "Logic"
    logic: "逻辑"
  },
  // Question types
  qt: {
    // "Default"
    default: "默认",
    // "Checkboxes"
    checkbox: "多项选择",
    // "Long Text"
    comment: "多行文本",
    // [Auto-translated] "Rich Text"
    richtext: "富文本",
    // "Image Picker"
    imagepicker: "选图片",
    // [Auto-translated] "Ranking"
    ranking: "排名",
    // [Auto-translated] "Image"
    image: "图像",
    // "Dropdown"
    dropdown: "下拉框",
    // [Auto-translated] "Multi-Select Dropdown"
    tagbox: "多选下拉列表",
    // "File Upload"
    file: "文件上传",
    // "HTML"
    html: "Html 代码",
    // "Single-Select Matrix"
    matrix: "矩阵 (单选题)",
    // "Multi-Select Matrix"
    matrixdropdown: "矩阵 (下拉框)",
    // "Dynamic Matrix"
    matrixdynamic: "矩阵 (动态问题)",
    // "Multiple Textboxes"
    multipletext: "文本框组",
    // "Panel"
    panel: "面板",
    // "Dynamic Panel"
    paneldynamic: "面板(动态)",
    // "Radio Button Group"
    radiogroup: "单项选择",
    // "Rating Scale"
    rating: "评分",
    // [Auto-translated] "Slider"
    slider: "滑 块",
    // "Single-Line Input"
    text: "单行文本",
    // "Yes/No (Boolean)"
    boolean: "逻辑项",
    // "Expression (read-only)"
    expression: "表达式(只读)",
    // [Auto-translated] "Signature"
    signaturepad: "签名",
    // [Auto-translated] "Filter"
    filter: "筛选",
    // [Auto-translated] "Button Group"
    buttongroup: "按钮组"
  },
  toolboxCategories: {
    // "General"
    general: "一般",
    // "Choice Questions"
    choice: "选择题",
    // "Text Input Questions"
    text: "文本输入问题",
    // "Containers"
    containers: "器皿",
    // "Matrix Questions"
    matrix: "矩阵问题",
    // "Misc"
    misc: "杂项"
  },
  // Strings in SurveyJS Creator
  ed: {
    // "Default ({0})"
    defaultLocale: "默认语言 ({0})",
    // "Settings"
    settings: "问卷设置",
    // [Auto-translated] "Open settings"
    settingsTooltip: "打开设置",
    // [Auto-translated] "Survey Settings"
    surveySettings: "调查设置",
    // [Auto-translated] "Survey settings"
    surveySettingsTooltip: "调查设置",
    // [Auto-translated] "Theme Settings"
    themeSettings: "主题设置",
    // [Auto-translated] "Theme settings"
    themeSettingsTooltip: "主题设置",
    // [Auto-translated] "Creator Settings"
    creatorSettingTitle: "Creator 设置",
    // [Auto-translated] "Show Panel"
    showPanel: "显示面板",
    // [Auto-translated] "Hide Panel"
    hidePanel: "“隐藏”面板",
    // [Auto-translated] "Select previous"
    prevSelected: "选择上一个",
    // [Auto-translated] "Select next"
    nextSelected: "选择下一步",
    // [Auto-translated] "Focus previous"
    prevFocus: "焦点 上一页",
    // [Auto-translated] "Focus next"
    nextFocus: "接下来的重点",
    // [Auto-translated] "Survey"
    surveyTypeName: "调查",
    // [Auto-translated] "Page"
    pageTypeName: "页",
    // "page"
    newPageName: "页面",
    // "question"
    newQuestionName: "问题",
    // "panel"
    newPanelName: "面板",
    // "Preview Survey Again"
    testSurveyAgain: "再次测试问卷",
    // [Auto-translated] "You had to navigate to"
    navigateToMsg: "你必须导航到",
    // "Save Survey"
    saveSurvey: "保存问卷",
    // [Auto-translated] "Save Survey"
    saveSurveyTooltip: "保存调查",
    // [Auto-translated] "Save Theme"
    saveTheme: "保存主题",
    // [Auto-translated] "Save Theme"
    saveThemeTooltip: "保存主题",
    // [Auto-translated] "Hide errors"
    jsonHideErrors: "隐藏错误",
    // [Auto-translated] "Show errors"
    jsonShowErrors: "显示错误",
    // [Auto-translated] "Fix error"
    jsonFixError: "修正错误",
    // [Auto-translated] "The survey JSON must be an object."
    jsonRootNotObject: "调查JSON必须是一个对象。",
    // "Undo"
    undo: "撤销",
    // "Redo"
    redo: "恢复",
    // [Auto-translated] "Expand"
    expandTooltip: "扩大",
    // [Auto-translated] "Collapse"
    collapseTooltip: "崩溃",
    // "Expand All"
    expandAllTooltip: "全部展开",
    // "Collapse All"
    collapseAllTooltip: "全部折叠",
    // [Auto-translated] "Zoom In"
    zoomInTooltip: "放大",
    // [Auto-translated] "Zoom to 100%"
    zoom100Tooltip: "缩放到 100%",
    // [Auto-translated] "Zoom Out"
    zoomOutTooltip: "缩小",
    // [Auto-translated] "Lock expand/collapse state for questions"
    lockQuestionsTooltip: "锁定问题的展开/折叠状态",
    // [Auto-translated] "Show more"
    showMoreChoices: "显示更多",
    // [Auto-translated] "Show less"
    showLessChoices: "显示更少",
    // [Auto-translated] "Unknown function: \"{0}\"."
    expressionUnknownFunction: "未知功能：“{0}”。",
    // [Auto-translated] "Unknown functions: \"{0}\"."
    expressionUnknownFunctions: "未知功能：“{0}”。",
    // [Auto-translated] "Unknown variable: \"{0}\"."
    expressionUnknownVariable: "未知变量：“{0}”。",
    // [Auto-translated] "Unknown variables: \"{0}\"."
    expressionUnknownVariables: "未知变量：“{0}”。",
    // [Auto-translated] "Syntax error."
    expressionSyntaxError: "语法错误。",
    // [Auto-translated] "Semantic error."
    expressionSemanticsError: "语义错误。",
    // [Auto-translated] "Did you mean {0}?"
    expressionDidYouMean: "你是说{0}吗？",
    // [Auto-translated] "Insert question or variable"
    expressionInsertVariable: "插入问题或变量",
    // [Auto-translated] "Insert function"
    expressionInsertFunction: "插入函数",
    // [Auto-translated] "Type to search..."
    expressionPickerSearchPlaceholder: "输入以进行搜索...",
    // [Auto-translated] "Suggestions"
    expressionSuggestions: "建议",
    // [Auto-translated] "Returns: {0}"
    expressionFunctionReturns: "退货次数：{0}", // {0} the function's return type
    // [Auto-translated] "Show details"
    expressionShowDetails: "展示详情",
    // [Auto-translated] "Hide details"
    expressionHideDetails: "隐藏详细信息",
    // "Toolbox"
    toolbox: "工具箱",
    // [Auto-translated] "Search"
    toolboxSearch: "搜索",
    // [Auto-translated] "Type to search..."
    toolboxFilteredTextPlaceholder: "键入以搜索...",
    // [Auto-translated] "No results found"
    toolboxNoResultsFound: "未找到结果",
    // [Auto-translated] "No properties to display"
    propertyGridEmptySurveyText: "没有属性可显示",
    // [Auto-translated] "Type to search..."
    propertyGridFilteredTextPlaceholder: "键入以搜索...",
    // [Auto-translated] "No results found"
    propertyGridNoResultsFound: "未找到结果",
    // [Auto-translated] "Start configuring your form"
    propertyGridPlaceholderTitle: "开始配置表单",
    // [Auto-translated] "Click any category icon to explore survey settings. Additional settings will become available once you add a survey element to the design surface."
    propertyGridPlaceholderDescription: "单击任何类别图标以浏览调查设置。将测量元素添加到设计图面后，其他设置将变为可用。",
    // "Survey Results "
    surveyResults: "问卷结果: ",
    // "As Table"
    surveyResultsTable: "表格形式",
    // "As JSON"
    surveyResultsJson: "JSON形式",
    // "Question Title"
    resultsTitle: "问题标题",
    // "Question Name"
    resultsName: "问题名称",
    // "Answer Value"
    resultsValue: "答案名称",
    // "Display Value"
    resultsDisplayValue: "显示答案",
    // "Modified"
    modified: "已修改",
    // "Saving"
    saving: "保存中...",
    // "Saved"
    saved: "已保存",
    // "Error! Editor content is not saved."
    saveError: "错误，未保存",
    // [Auto-translated] "Theme Settings"
    themePropertyGridTitle: "主题设置",
    // [Auto-translated] "Add Language"
    addLanguageTooltip: "添加语言",
    // [Auto-translated] "Languages"
    translationLanguages: "语言",
    // [Auto-translated] "Are you certain you wish to delete all strings for this language?"
    translationDeleteLanguage: "您确定要删除此语言的所有字符串吗？",
    // "Select language to translate"
    translationAddLanguage: "语言选择",
    // "All Strings"
    translationShowAllStrings: "全部名词",
    // [Auto-translated] "Used Strings Only"
    translationShowUsedStringsOnly: "仅使用的字符串",
    // [Auto-translated] "Used Strings"
    translationUsedStrings: "已用弦",
    // [Auto-translated] "Strings to show"
    translationStringsFilter: "显示字符串",
    // "All Pages"
    translationShowAllPages: "全部页面",
    // "No strings to translate. Please change the filter."
    translationNoStrings: "未翻译，重新选",
    // "Export to CSV"
    translationExportToSCVButton: "导出CSV",
    // "Import from CSV"
    translationImportFromSCVButton: "导入CSV",
    // [Auto-translated] "Auto-translate All"
    translateUsigAI: "自动翻译全部",
    // [Auto-translated] "Translate from: "
    translateUsigAIFrom: "翻译语言组合：",
    // [Auto-translated] "Translate remaining strings"
    translateRemainingStrings: "翻译剩余字符串",
    // [Auto-translated] "Untranslated strings"
    translationDialogTitle: "未翻译的字符串",
    // "Merge {0} with default locale"
    translationMergeLocaleWithDefault: "同默认合并 {0} ",
    // [Auto-translated] "Translation..."
    translationPlaceHolder: "译本。。。",
    // [Auto-translated] "Source: "
    translationSource: "源：",
    // [Auto-translated] "Target: "
    translationTarget: "目标：",
    // [Auto-translated] "Element"
    translationColumnElement: "元素",
    // [Auto-translated] "String"
    translationColumnString: "弦",
    // [Auto-translated] "Source language"
    translationSourceLanguage: "源语言",
    // [Auto-translated] "Target language"
    translationTargetLanguage: "目标语言",
    // [Auto-translated] "{0} of {1} strings translated"
    translationProgress: "翻译{1}弦的{0}",
    // [Auto-translated] "Are you certain you wish to delete all translated strings for the selected language?"
    translationClearProgress: "你确定要删除所选语言的所有翻译字符串吗？",
    // [Auto-translated] "Form"
    translationSideBySideViewForm: "形式",
    // [Auto-translated] "Grid"
    translationSideBySideViewGrid: "网格",
    // [Auto-translated] "View"
    translationView: "查看",
    // [Auto-translated] "Translate Manually"
    translationTranslateManually: "手动翻译",
    // [Auto-translated] "Clear All"
    translationClearAll: "清除所有",
    // [Auto-translated] "Clear all translations for {0}?"
    translationClearAllTitle: "清除所有翻译{0}？",
    // [Auto-translated] "You can restore these translations with Undo."
    translationClearAllMessage: "你可以使用“撤销”恢复这些翻译。",
    // [Auto-translated] "Actions"
    translationActions: "行动",
    // [Auto-translated] "Download as CSV"
    translationDownloadCSV: "下载为 CSV",
    // [Auto-translated] "Translate strings"
    translateStrings: "平译字符串",
    // [Auto-translated] "Survey Strings"
    translationSurveyStrings: "调查字符串",
    // [Auto-translated] "No strings to translate"
    translationStateNothingToTranslate: "无需翻译附加条件",
    // [Auto-translated] "All strings are translated"
    translationStateAllTranslated: "所有字符串都经过翻译",
    // [Auto-translated] "{0} strings are not translated"
    translationStateUntranslated: "{0}字符串不被翻译",
    // [Auto-translated] "YouTube links are not supported."
    translationYouTubeNotSupported: "不支持 YouTube 链接。",
    // [Auto-translated] "Export"
    themeExportButton: "出口",
    // [Auto-translated] "Import"
    themeImportButton: "进口",
    // [Auto-translated] "Export"
    surveyJsonExportButton: "出口",
    // [Auto-translated] "Import"
    surveyJsonImportButton: "进口",
    // [Auto-translated] "Copy to clipboard"
    surveyJsonCopyButton: "复制到剪贴板",
    // [Auto-translated] "Format JSON"
    surveyJsonFormatButton: "格式化 JSON",
    // [Auto-translated] "Reset theme settings to default"
    themeResetButton: "将主题设置重置为默认值",
    // [Auto-translated] "Do you really want to reset the theme? All your customizations will be lost."
    themeResetConfirmation: "你真的要重置主题吗？您的所有自定义项都将丢失。",
    // [Auto-translated] "Yes, reset the theme"
    themeResetConfirmationOk: "是，重置主题",
    // "Add Question"
    addNewQuestion: "添加问题",
    // [Auto-translated] "Select question type"
    selectQuestionType: "选择题型",
    // [Auto-translated] "Select page..."
    selectPage: "选择页面...",
    // [Auto-translated] "Choices are copied from"
    carryForwardChoicesCopied: "选择是从",
    // [Auto-translated] "Choices are loaded from a web service."
    choicesLoadedFromWebText: "选项是从 Web 服务加载的。",
    // [Auto-translated] "Go to settings"
    choicesLoadedFromWebLinkText: "前往“设置”",
    // [Auto-translated] "Preview of loaded choice options"
    choicesLoadedFromWebPreviewTitle: "加载选项的预览",
    // [Auto-translated] "Edit expression"
    expressionBannerLinkText: "编辑表达式",
    // [Auto-translated] "HTML content will be here."
    htmlPlaceHolder: "HTML内容将在这里。",
    // [Auto-translated] "Drop a question from the toolbox here."
    panelPlaceHolder: "在此处从工具箱中删除问题。",
    // [Auto-translated] "The survey is empty. Drag an element from the toolbox or click the button below."
    surveyPlaceHolder: "调查为空。从工具箱中拖动元素或单击下面的按钮。",
    // [Auto-translated] "The page is empty. Drag an element from the toolbox or click the button below."
    pagePlaceHolder: "页面为空。从工具箱中拖动元素或单击下面的按钮。",
    // [Auto-translated] "Drag and drop an image here or click the button below and choose an image to upload"
    imagePlaceHolder: "将图像拖放到此处或单击下面的按钮并选择要上传的图像",
    // "Click the \"Add Question\" button below to start creating your form."
    surveyPlaceHolderMobile: "单击下面的“添加问题”按钮开始创建表单。",
    // [Auto-translated] "Your form is empty"
    surveyPlaceholderTitle: "您的表单为空",
    // [Auto-translated] "Your form is empty"
    surveyPlaceholderTitleMobile: "您的表单为空",
    // [Auto-translated] "Drag an element from the toolbox or click the button below."
    surveyPlaceholderDescription: "从工具箱中拖动元素或单击下面的按钮。",
    // [Auto-translated] "Drag an element from the toolbox or click the button below."
    surveyPlaceholderDescriptionMobile: "从工具箱中拖动元素或单击下面的按钮。",
    // [Auto-translated] "No preview"
    previewPlaceholderTitle: "无预览",
    // [Auto-translated] "No preview"
    previewPlaceholderTitleMobile: "无预览",
    // [Auto-translated] "The survey doesn't contain any visible elements."
    previewPlaceholderDescription: "调查不包含任何可见元素。",
    // [Auto-translated] "The survey doesn't contain any visible elements."
    previewPlaceholderDescriptionMobile: "调查不包含任何可见元素。",
    // [Auto-translated] "No strings to translate"
    translationsPlaceholderTitle: "无需翻译字符串",
    // [Auto-translated] "No strings to translate"
    translationsPlaceholderTitleMobile: "无需翻译字符串",
    // [Auto-translated] "Add elements to your form or change the strings filter in the toolbar."
    translationsPlaceholderDescription: "将元素添加到表单或更改工具栏中的字符串筛选器。",
    // [Auto-translated] "Add elements to your form or change the strings filter in the toolbar."
    translationsPlaceholderDescriptionMobile: "将元素添加到表单或更改工具栏中的字符串筛选器。",
    // "Click the \"Add Question\" button below to add a new element to the page."
    pagePlaceHolderMobile: "单击下面的“添加问题”按钮，向页面添加新元素。",
    // "Click the \"Add Question\" button below to add a new element to the panel."
    panelPlaceHolderMobile: "单击下面的“添加问题”按钮，将新元素添加到面板中。",
    // [Auto-translated] "Click the button below and choose an image to upload"
    imagePlaceHolderMobile: "点击下面的按钮，选择要上传的图片",
    // [Auto-translated] "Choose Image"
    imageChooseImage: "选择图像",
    // [Auto-translated] "Add {0}"
    addNewTypeQuestion: "添加{0}", // {0} is localizable question type
    // [Auto-translated] "[LOGO]"
    chooseLogoPlaceholder: "[徽标]",
    // [Auto-translated] "Upload logo"
    chooseLogoAriaLabel: "上传标志",
    // [Auto-translated] "Item "
    choices_Item: "项目",
    // [Auto-translated] "Select a file"
    selectFile: "选择文件",
    // [Auto-translated] "Remove the file"
    removeFile: "删除文件",
    lg: {
      // [Auto-translated] "Add New Rule"
      addNewItem: "添加新规则",
      // [Auto-translated] "Create a rule to customize the flow of the survey."
      empty_tab: "创建规则以自定义调查流。",
      // [Auto-translated] "No logical rules"
      logicPlaceholderTitle: "无逻辑规则",
      // [Auto-translated] "No logical rules"
      logicPlaceholderTitleMobile: "无逻辑规则",
      // [Auto-translated] "Create a rule to customize the flow of the survey."
      logicPlaceholderDescription: "创建规则以自定义调查流程。",
      // [Auto-translated] "Create a rule to customize the flow of the survey."
      logicPlaceholderDescriptionMobile: "创建规则以自定义调查流程。",
      // [Auto-translated] "Show/hide page"
      page_visibilityName: "显示/隐藏页面",
      // [Auto-translated] "Enable/disable page"
      page_enableName: "启用/禁用页面",
      // [Auto-translated] "Make page required"
      page_requireName: "将页面设为必填项",
      // [Auto-translated] "Show/hide panel"
      panel_visibilityName: "显示/隐藏面板",
      // [Auto-translated] "Enable/disable panel"
      panel_enableName: "启用/禁用面板",
      // [Auto-translated] "Make panel required"
      panel_requireName: "使面板成为必填项",
      // [Auto-translated] "Show/hide question"
      question_visibilityName: "显示/隐藏问题",
      // [Auto-translated] "Enable/disable question"
      question_enableName: "启用/禁用问题",
      // [Auto-translated] "Make question required"
      question_requireName: "提出必填题",
      // [Auto-translated] "Reset question value"
      question_resetValueName: "重置问题值",
      // [Auto-translated] "Set question value"
      question_setValueName: "设置问题值",
      // [Auto-translated] "Show/hide column"
      column_visibilityName: "显示/隐藏列",
      // [Auto-translated] "Enable/disable column"
      column_enableName: "启用/禁用列",
      // [Auto-translated] "Make column required"
      column_requireName: "使列成为必填项",
      // [Auto-translated] "Reset column value"
      column_resetValueName: "重置列值",
      // [Auto-translated] "Set column value"
      column_setValueName: "设置列值",
      // [Auto-translated] "Complete survey"
      trigger_completeName: "完成调查",
      // [Auto-translated] "Set answer"
      trigger_setvalueName: "设置答案",
      // [Auto-translated] "Copy answer"
      trigger_copyvalueName: "复制答案",
      // [Auto-translated] "Skip to question"
      trigger_skipName: "跳至问题",
      // [Auto-translated] "Run expression"
      trigger_runExpressionName: "运行表达式",
      // "Set \"Thank You\" page markup"
      completedHtmlOnConditionName: "设置“调查完成”页面标记",
      // [Auto-translated] "Make the page visible when the logical expression evaluates to true. Otherwise, keep the page invisible."
      page_visibilityDescription: "当逻辑表达式计算结果为 true 时，使页面可见。否则，请保持页面不可见。",
      // [Auto-translated] "Make the page visible when the logical expression evaluates to true. Otherwise, keep the panel invisible."
      panel_visibilityDescription: "当逻辑表达式计算结果为 true 时，使页面可见。否则，请保持面板不可见。",
      // [Auto-translated] "Make the panel and all elements inside it enabled when the logical expression evaluates to true. Otherwise, keep them disabled."
      panel_enableDescription: "当逻辑表达式计算结果为 true 时，启用面板及其中的所有元素。否则，请禁用它们。",
      // [Auto-translated] "Make the question visible when the logical expression evaluates to true. Otherwise, keep the question invisible."
      question_visibilityDescription: "当逻辑表达式的计算结果为 true 时，使问题可见。否则，请保持问题不可见。",
      // [Auto-translated] "Make the question enabled when the logical expression evaluates to true. Otherwise, keep the question disabled."
      question_enableDescription: "当逻辑表达式的计算结果为 true 时启用问题。否则，请禁用该问题。",
      // [Auto-translated] "Question becomes required when the logical expression evaluates to true."
      question_requireDescription: "当逻辑表达式的计算结果为 true 时，Question 变为必填项。",
      // [Auto-translated] "When the logical expression evaluates to true, the survey ends, and the respondent sees the \"Thank you\" page."
      trigger_completeDescription: "当逻辑表达式的计算结果为 true 时，调查结束，受访者将看到“谢谢”页面。",
      // [Auto-translated] "When question values used in the logical expression are changed, and the expression evaluates to true, the specified value is assigned to the selected question."
      trigger_setvalueDescription: "当逻辑表达式中使用的问题值发生更改，并且表达式的计算结果为 true 时，将指定值分配给所选问题。",
      // [Auto-translated] "When question values used in the logical expression are changed, and the expression evaluates to true, the value of the selected question is copied to another question."
      trigger_copyvalueDescription: "当逻辑表达式中使用的问题值发生更改，并且表达式的计算结果为 true 时，所选问题的值将复制到另一个问题中。",
      // [Auto-translated] "When the logical expression evaluates to true, the survey focuses/jumps to the selected question."
      trigger_skipDescription: "当逻辑表达式的计算结果为 true 时，调查将聚焦/跳转到所选问题。",
      // [Auto-translated] "When the logical expression evaluates to true, the survey evaluates another expression. Optionally, the result of the latter expression can be assigned as a value to the selected question"
      trigger_runExpressionDescription: "当逻辑表达式的计算结果为 true 时，调查将计算另一个表达式。可选地，可以将后一个表达式的结果作为值分配给所选问题",
      // [Auto-translated] "If the logical expression evaluates to true, the \"Thank You\" page displays the specified content."
      completedHtmlOnConditionDescription: "如果逻辑表达式的计算结果为 true，则“谢谢”页面将显示指定的内容。",
      // [Auto-translated] "New rule"
      itemEmptyExpressionText: "新规则",
      // [Auto-translated] "make page {0} visible"
      page_visibilityText: "使页面{0}可见", // {0} page name
      // [Auto-translated] "make panel {0} visible"
      panel_visibilityText: "使面板{0}可见", // {0} panel name
      // [Auto-translated] "make panel {0} enable"
      panel_enableText: "使面板{0}启用", // {0} panel name
      // [Auto-translated] "make question {0} visible"
      question_visibilityText: "使问题{0}可见", // {0} question name
      // [Auto-translated] "make question {0} enable"
      question_enableText: "使问题{0}启用", // {0} question name
      // [Auto-translated] "make question {0} required"
      question_requireText: "将问题{0}为必填项", // {0} question name
      // [Auto-translated] "reset value for question: {0}"
      question_resetValueText: "重置问题的值：{0}", // {0} question name.
      // [Auto-translated] "assign value: {1} to question: {0}"
      question_setValueText: "分配值：{1}问题：{0}", // {0} question name and {1} setValueExpression
      // [Auto-translated] "make column {0} of question {1} visible"
      column_visibilityText: "使问题{1}的列{0}可见", // {0} column name, {1} question name
      // [Auto-translated] "make column {0} of question {1} enable"
      column_enableText: "使问题{1}列{0}启用", // {0} column name, {1} question name
      // [Auto-translated] "make column {0} of question {1} required"
      column_requireText: "{0}将问题{1}列为必填项", // {0} column name, {1} question name
      // [Auto-translated] "reset cell value for column: {0}"
      column_resetValueText: "重置列的单元格值：{0}", // {0} column name
      // [Auto-translated] "assign cell value: {1} to column: {0}"
      column_setValueText: "将单元格值：{1}分配给列：{0}", // {0} column name and {1} setValueExpression
      // [Auto-translated] "An expression whose result will be assigned to the target question."
      setValueExpressionPlaceholder: "一个表达式，其结果将分配给目标问题。",
      // [Auto-translated] "Enter a value..."
      calculatedValuePlaceholder: "输入一个数值......",
      // [Auto-translated] "survey becomes completed"
      trigger_completeText: "调查完成",
      // [Auto-translated] "set into question: {0} value {1}"
      trigger_setvalueText: "受到质疑：{0}价值{1}", // {0} question name, {1} setValue
      // [Auto-translated] "clear question value: {0}"
      trigger_setvalueEmptyText: "明确问题值：{0}", // {0} question name
      // [Auto-translated] "copy into question: {0} value from question {1}"
      trigger_copyvalueText: "复制到问题：{0}问题 {1} 的值", // {0} and {1} question names
      // [Auto-translated] "survey skip to the question {0}"
      trigger_skipText: "调查 跳至问题{0}", // {0} question name
      // [Auto-translated] "run expression: '{0}'"
      trigger_runExpressionText1: "运行表达式：“{0}”", // {0} the expression
      // [Auto-translated] " and set its result into question: {0}"
      trigger_runExpressionText2: "并质疑其结果：{0}", // {0} question name
      // [Auto-translated] "show custom text for the \"Thank You\" page."
      completedHtmlOnConditionText: "显示“谢谢”页面的自定义文本。",
      // [Auto-translated] "All Questions"
      showAllQuestions: "所有问题",
      // [Auto-translated] "All Action Types"
      showAllActionTypes: "所有操作类型",
      // [Auto-translated] "Condition(s)"
      conditions: "条件",
      // [Auto-translated] "Action(s)"
      actions: "操作 （s）",
      // [Auto-translated] "Define action(s)"
      actionsEditorTitle: "定义操作",
      // [Auto-translated] "Delete Action"
      deleteAction: "删除操作",
      // [Auto-translated] "Add Action"
      addNewAction: "添加操作",
      // [Auto-translated] "Select action..."
      selectedActionCaption: "选择操作...",
      // [Auto-translated] "The logic expression is empty or invalid. Please correct it."
      expressionInvalid: "逻辑表达式为空或无效。请更正。",
      // [Auto-translated] "Please fix issues in your action(s)."
      actionInvalid: "请解决作中的问题。",
      // [Auto-translated] "Logical rules are incomplete"
      uncompletedRule_title: "逻辑规则不完整",
      // [Auto-translated] "You have not completed some of the logical rules. If you leave the tab now, the changes will be lost. Do you still want to leave the tab without completing the changes?"
      uncompletedRule_text: "您尚未完成某些逻辑规则。如果现在离开该选项卡，更改将丢失。是否仍要离开选项卡而不完成更改？",
      // [Auto-translated] "Yes"
      uncompletedRule_apply: "是的",
      // [Auto-translated] "No, I want to complete the rules"
      uncompletedRule_cancel: "不，我想完成规则"
    }
  },
  // Host application variables
  vp: {
    // [Auto-translated] "Variable preset"
    selectorTitle: "变量预设",
    // [Auto-translated] "None"
    noPreset: "没有",
    // [Auto-translated] "View variable values"
    view: "查看变量值",
    // [Auto-translated] "Variable values"
    viewTitle: "变量值",
    // [Auto-translated] "Manage presets"
    edit: "管理预设",
    // [Auto-translated] "Variable Presets"
    editorTitle: "可变预设",
    // [Auto-translated] "Preset"
    presetName: "预设",
    // [Auto-translated] "Description"
    presetDescription: "描述",
    // [Auto-translated] "Add preset"
    addPreset: "添加预设",
    // [Auto-translated] "New preset"
    newPresetName: "新预设",
    // [Auto-translated] "Delete preset"
    deletePreset: "删除预设",
    // [Auto-translated] "Back"
    back: "返回",
    // [Auto-translated] "A preset with this name already exists"
    presetNameIsNotUnique: "已有同名预设存在",
    // [Auto-translated] "Enter a preset name"
    presetNameIsEmpty: "输入预设名称",
    // [Auto-translated] "Preset"
    listNameColumn: "预设",
    // [Auto-translated] "Description"
    listDescriptionColumn: "描述"
  },
  // AI assistant for expressions and conditions
  aiex: {
    // [Auto-translated] "Expression Assistant"
    title: "表达助理",
    // [Auto-translated] "Write with AI"
    actionTitle: "用AI写作",
    // [Auto-translated] "Describe what the expression should do"
    promptTitle: "描述表达式应该做什么",
    // [Auto-translated] "For example: show this question when the respondent is 18 or older"
    promptPlaceholder: "例如：当受访者年满18岁时，请展示此问题",
    // [Auto-translated] "Describe the condition in words"
    promptLineTitle: "用语言描述这种状况",
    // [Auto-translated] "Generate"
    generate: "生成",
    // [Auto-translated] "Refine"
    refine: "精炼",
    // [Auto-translated] "Explain"
    explain: "解释一下",
    // [Auto-translated] "Stop"
    stop: "停下",
    // [Auto-translated] "Accept"
    accept: "接受",
    // [Auto-translated] "Reject"
    reject: "拒绝",
    // [Auto-translated] "Apply fix: {0}"
    applyFix: "应用修正：{0}",
    // [Auto-translated] "Current expression"
    currentExpression: "现行表达",
    // [Auto-translated] "Suggested expression"
    newExpression: "建议表达",
    // [Auto-translated] "Reads as"
    readsAs: "读作",
    // [Auto-translated] "The assistant's explanation"
    explanation: "助理的解释",
    // [Auto-translated] "Check results"
    findings: "检查结果",
    // [Auto-translated] "Error"
    severityError: "错误",
    // [Auto-translated] "Warning"
    severityWarning: "警告",
    // [Auto-translated] "Info"
    severityInfo: "信息",
    // [Auto-translated] "in \"{0}\""
    inAction: "在《{0}》中",
    // [Auto-translated] "Describe the expression and select Generate."
    statusReady: "描述表达式并选择生成。",
    // [Auto-translated] "Waiting for the assistant..."
    statusLoading: "等助理......",
    // [Auto-translated] "The request was cancelled."
    statusCancelled: "该请求被取消。",
    // [Auto-translated] "The assistant reported: {0}"
    statusError: "助理报告说：{0}",
    // [Auto-translated] "The assistant did not suggest an expression."
    statusEmpty: "助理没有提出任何表情。",
    // [Auto-translated] "Review the suggested expression."
    statusReview: "请审阅建议表达。",
    // [Auto-translated] "The assistant explained the current expression."
    statusExplained: "助理解释了当时的表情。",
    // [Auto-translated] "The suggested expression has errors and cannot be accepted."
    blockedByErrors: "建议表达式存在错误，无法接受。",
    // [Auto-translated] "The suggested expression could not be checked for every place it is written to, so it cannot be accepted."
    notChecked: "建议表达式无法在每个写入点都被检查，因此无法接受。",
    // [Auto-translated] "Add an action to the rule before asking the assistant."
    noActions: "在询问助理之前，先在规则中添加一个动作。",
    // [Auto-translated] "The first suggestion had errors and was corrected automatically."
    fixedAutomatically: "第一个建议有错误，自动被纠正。"
  },
  // Property Editors
  pe: {
    panel: {
      // [Auto-translated] "Panel name"
      name: "面板名称",
      // [Auto-translated] "Panel title"
      title: "面板标题",
      // [Auto-translated] "Panel description"
      description: "面板说明",
      // [Auto-translated] "Make the panel visible if"
      visibleIf: "如果出现以下情况，则使面板可见",
      // [Auto-translated] "Make the panel required if"
      requiredIf: "如果出现以下情况，则使面板成为必需的",
      // [Auto-translated] "Question order within the panel"
      questionOrder: "小组内的问题顺序",
      // [Auto-translated] "Move the panel to page"
      page: "将面板移动到页面",
      // [Auto-translated] "Display the panel on a new line"
      startWithNewLine: "在新行上显示面板",
      // [Auto-translated] "Panel collapse state"
      state: "面板折叠状态",
      // [Auto-translated] "Inline panel width"
      width: "内联面板宽度",
      // [Auto-translated] "Minimum panel width"
      minWidth: "最小面板宽度",
      // [Auto-translated] "Maximum panel width"
      maxWidth: "最大面板宽度",
      // [Auto-translated] "Number this panel"
      showNumber: "对此面板进行编号"
    },
    panellayoutcolumn: {
      // [Auto-translated] "Effective width, %"
      effectiveWidth: "有效宽度，%",
      // [Auto-translated] "Question title width, px"
      questionTitleWidth: "问题标题宽度，像素"
    },
    paneldynamic: {
      // [Auto-translated] "Panel name"
      name: "面板名称",
      // [Auto-translated] "Panel title"
      title: "面板标题",
      // [Auto-translated] "Panel description"
      description: "面板说明",
      // [Auto-translated] "Entry display mode"
      displayMode: "入口显示模式",
      // [Auto-translated] "Make the panel visible if"
      visibleIf: "如果出现以下情况，则使面板可见",
      // [Auto-translated] "Make the panel required if"
      requiredIf: "如果出现以下情况，则使面板成为必需的",
      // [Auto-translated] "Move the panel to page"
      page: "将面板移动到页面",
      // [Auto-translated] "Display the panel on a new line"
      startWithNewLine: "在新行上显示面板",
      // [Auto-translated] "Panel collapse state"
      state: "面板折叠状态",
      // [Auto-translated] "Inline panel width"
      width: "内嵌面板宽度",
      // [Auto-translated] "Minimum panel width"
      minWidth: "最小面板宽度",
      // [Auto-translated] "Maximum panel width"
      maxWidth: "最大面板宽度",
      // [Auto-translated] "Confirm entry removal"
      confirmDelete: "确认条目移除",
      // [Auto-translated] "Entry description pattern"
      templateDescription: "条目描述模式",
      // [Auto-translated] "Entry title pattern"
      templateTitle: "条目标题模式",
      // [Auto-translated] "Entry title placeholder"
      templateTitlePlaceholder: "条目标题占位符",
      // [Auto-translated] "Empty panel text"
      noEntriesText: "空面板文本",
      // [Auto-translated] "Tab title pattern"
      templateTabTitle: "选项卡标题模式",
      // [Auto-translated] "Tab title placeholder"
      tabTitlePlaceholder: "选项卡标题占位符",
      // [Auto-translated] "Make an individual entry visible if"
      templateVisibleIf: "如果出现以下情况，则单个条目可见",
      // [Auto-translated] "Number the panel"
      showNumber: "为面板编号",
      // [Auto-translated] "Panel title alignment"
      titleLocation: "面板标题对齐方式",
      // [Auto-translated] "Panel description alignment"
      descriptionLocation: "面板描述对齐方式",
      // [Auto-translated] "Question title alignment"
      templateQuestionTitleLocation: "问题标题对齐",
      // [Auto-translated] "Question title width"
      templateQuestionTitleWidth: "问题标题宽度",
      // [Auto-translated] "Error message alignment"
      templateErrorLocation: "错误消息对齐",
      // [Auto-translated] "New entry location"
      newPanelPosition: "新入场地点",
      // [Auto-translated] "Entries per page"
      pageSize: "每页条目",
      // [Auto-translated] "Allow users to sort entries"
      allowSort: "允许用户排序条目",
      // [Auto-translated] "Prevent duplicate responses in the following question"
      keyName: "防止以下问题中的重复回答"
    },
    question: {
      // [Auto-translated] "Question name"
      name: "问题名称",
      // [Auto-translated] "Question title"
      title: "问题标题",
      // [Auto-translated] "Question description"
      description: "问题描述",
      // [Auto-translated] "Show the title and description"
      showTitle: "显示标题和描述",
      // [Auto-translated] "Make the question visible if"
      visibleIf: "如果出现以下情况，请使问题可见",
      // [Auto-translated] "Make the question required if"
      requiredIf: "如果出现以下情况，则将问题设为必填项",
      // [Auto-translated] "Move the question to page"
      page: "将问题移至页面",
      // [Auto-translated] "Question box collapse state"
      state: "问题框折叠状态",
      // [Auto-translated] "Number this question"
      showNumber: "为这个问题编号",
      // [Auto-translated] "Question title alignment"
      titleLocation: "问题标题对齐方式",
      // [Auto-translated] "Question description alignment"
      descriptionLocation: "问题描述对齐方式",
      // [Auto-translated] "Error message alignment"
      errorLocation: "错误消息对齐",
      // [Auto-translated] "Increase the inner indent"
      indent: "增加内缩进",
      // [Auto-translated] "Inline question width"
      width: "内联问题宽度",
      // [Auto-translated] "Minimum question width"
      minWidth: "最小问题宽度",
      // [Auto-translated] "Maximum question width"
      maxWidth: "最大问题宽度",
      // [Auto-translated] "Update input field value"
      textUpdateMode: "更新输入字段值"
    },
    signaturepad: {
      // [Auto-translated] "Signature area width"
      signatureWidth: "签名区域宽度",
      // [Auto-translated] "Signature area height"
      signatureHeight: "签名区高度",
      // [Auto-translated] "Auto-scale the signature area"
      signatureAutoScaleEnabled: "自动缩放签名区域",
      // [Auto-translated] "Show a placeholder within signature area"
      showPlaceholder: "在签名区域内显示占位符",
      // [Auto-translated] "Placeholder text"
      placeholder: "占位符文本",
      // [Auto-translated] "Placeholder text in read-only or preview mode"
      placeholderReadOnly: "只读或预览模式下的占位符文本",
      // [Auto-translated] "Show the Clear button within signature area"
      allowClear: "在签名区域内显示“清除”按钮",
      // [Auto-translated] "Minimum stroke width"
      penMinWidth: "最小笔画宽度",
      // [Auto-translated] "Maximum stroke width"
      penMaxWidth: "最大行程宽度",
      // [Auto-translated] "Stroke color"
      penColor: "描边颜色"
    },
    comment: {
      // [Auto-translated] "Input field height (in lines)"
      rows: "输入字段高度（以行为单位）"
    },
    // "Question numbering"
    showQuestionNumbers: "显示问题编号",
    // "Question indexing type"
    questionStartIndex: "问题起始标志 (1, 2 or 'A', 'a')",
    expression: {
      // [Auto-translated] "Expression name"
      name: "表达式名称",
      // [Auto-translated] "Expression title"
      title: "表达式标题",
      // [Auto-translated] "Expression description"
      description: "表达式说明",
      // [Auto-translated] "Expression"
      expression: "表达"
    },
    trigger: {
      // [Auto-translated] "Expression"
      expression: "表达"
    },
    calculatedvalue: {
      // [Auto-translated] "Expression"
      expression: "表达"
    },
    filter: {
      // [Auto-translated] "Question to filter"
      targetQuestion: "筛选问题",
      // [Auto-translated] "Filter fields"
      fields: "筛选字段",
      // [Auto-translated] "Show quick filters"
      showQuickFilters: "显示快速筛选",
      // [Auto-translated] "Show search bar"
      showSearchBar: "显示搜索栏",
      // [Auto-translated] "Fields to search"
      searchFields: "要搜索的字段",
      // [Auto-translated] "Search placeholder text"
      searchPlaceholder: "搜索占位符文本",
      // [Auto-translated] "Show the All Filters button"
      showAllFiltersButton: "显示“所有筛选器”按钮",
      // [Auto-translated] "Filter presets"
      presets: "滤镜预设",
      // [Auto-translated] "Default preset"
      defaultPreset: "默认预设",
      // [Auto-translated] "Show presets"
      showPresets: "显示预设",
      // [Auto-translated] "Allow users to edit presets"
      allowEditPresets: "允许用户编辑预设",
      // [Auto-translated] "Allow users to add presets"
      allowAddPresets: "允许用户添加预设",
      // [Auto-translated] "Allow users to delete presets"
      allowDeletePresets: "允许用户删除预设"
    },
    filterpreset: {
      // [Auto-translated] "Preset name"
      name: "预设名称",
      // [Auto-translated] "Preset title"
      title: "预设标题",
      // [Auto-translated] "Filter expression"
      expression: "过滤器表达式",
      // [Auto-translated] "Allow users to edit this preset"
      allowEdit: "允许用户编辑此预设",
      // [Auto-translated] "Allow users to delete this preset"
      allowDelete: "允许用户删除此预设"
    },
    filterfield: {
      // [Auto-translated] "Field name"
      name: "田名",
      // [Auto-translated] "Field title"
      title: "赛场名称",
      // [Auto-translated] "Available operators"
      operators: "可用运营商",
      // [Auto-translated] "Show in quick filters"
      showInQuickFilters: "在快速筛选中显示"
    },
    sortcriterion: {
      // [Auto-translated] "Sort by"
      field: "排序",
      // [Auto-translated] "Order"
      direction: "秩序"
    },
    urlconditionitem: {
      // [Auto-translated] "Expression"
      expression: "表达"
    },
    htmlconditionitem: {
      // [Auto-translated] "Expression"
      expression: "表达"
    },
    // survey templates
    survey: {
      // [Auto-translated] "Survey title"
      title: "调查标题",
      // [Auto-translated] "Survey description"
      description: "调查说明",
      // [Auto-translated] "Make the survey read-only"
      readOnly: "将调查设为只读",
      // [Auto-translated] "Regional formats"
      regionalFormat: "地区赛制"
    },
    page: {
      // [Auto-translated] "Page name"
      name: "页面名称",
      // [Auto-translated] "Page title"
      title: "页面标题",
      // [Auto-translated] "Page description"
      description: "页面描述",
      // [Auto-translated] "Make the page visible if"
      visibleIf: "如果出现以下情况，则使页面可见",
      // [Auto-translated] "Make the page required if"
      requiredIf: "如果出现以下情况，则使页面为必填项",
      // [Auto-translated] "Time limit to complete the page"
      timeLimit: "完成页面的时间限制",
      // [Auto-translated] "Question order on the page"
      questionOrder: "页面上的问题顺序"
    },
    matrixdropdowncolumn: {
      // [Auto-translated] "Column name"
      name: "列名称",
      // [Auto-translated] "Column title"
      title: "专栏标题",
      // [Auto-translated] "Prevent duplicate responses"
      isUnique: "防止重复响应",
      // [Auto-translated] "Column width"
      width: "列宽",
      // [Auto-translated] "Minimum column width"
      minWidth: "最小列宽",
      // [Auto-translated] "Input field height (in lines)"
      rows: "输入字段高度（以行为单位）",
      // [Auto-translated] "Make the column visible if"
      visibleIf: "如果出现以下情况，则使列可见",
      // [Auto-translated] "Make the column required if"
      requiredIf: "如果满足以下条件，则使该列为必填项",
      // [Auto-translated] "Each option in a separate column"
      showInMultipleColumns: "每个选项都在单独的列中",
      // [Auto-translated] "Allow sorting by this column"
      allowSort: "允许按此列排序"
    },
    matrixcolumn: {
      // [Auto-translated] "Clear others in the same row"
      isExclusive: "清除同一行中的其他人"
    },
    multipletextitem: {
      // [Auto-translated] "Name"
      name: "名字",
      // [Auto-translated] "Title"
      title: "标题"
    },
    masksettings: {
      // [Auto-translated] "Save masked value in survey results"
      saveMaskedValue: "在调查结果中保存掩码值"
    },
    regionalformat: {
      // [Auto-translated] "Region"
      locale: "地区",
      // [Auto-translated] "Date pattern"
      datePattern: "日期模式",
      // [Auto-translated] "Time pattern"
      timePattern: "时间模式",
      // [Auto-translated] "Decimal separator"
      decimalSeparator: "十进制分隔符",
      // [Auto-translated] "Thousands separator"
      thousandsSeparator: "千分音符",
      // [Auto-translated] "Currency symbol"
      currencySymbol: "货币符号",
      // [Auto-translated] "Currency pattern"
      currencyPattern: "货币模式"
    },
    patternmask: {
      // [Auto-translated] "Value pattern"
      pattern: "价值模式"
    },
    datetimemask: {
      // [Auto-translated] "Minimum value"
      min: "最小值",
      // [Auto-translated] "Maximum value"
      max: "最大值"
    },
    numericmask: {
      // [Auto-translated] "Allow negative values"
      allowNegativeValues: "允许负值",
      // [Auto-translated] "Thousands separator"
      thousandsSeparator: "千分隔符",
      // [Auto-translated] "Decimal separator"
      decimalSeparator: "小数点分隔符",
      // [Auto-translated] "Value precision"
      precision: "值精度",
      // [Auto-translated] "Show trailing zeros"
      showTrailingZeros: "显示尾随零",
      // [Auto-translated] "Minimum value"
      min: "最小值",
      // [Auto-translated] "Maximum value"
      max: "最大值"
    },
    currencymask: {
      // [Auto-translated] "Currency symbol"
      currencySymbol: "货币符号",
      // [Auto-translated] "Currency pattern"
      currencyPattern: "货币模式"
    },
    // [Auto-translated] "Clear others when selected"
    isExclusive: "选中时清除其他",
    // [Auto-translated] "Display both text and value"
    showValue: "同时显示文本和值",
    // [Auto-translated] "Require user to enter a comment"
    isCommentRequired: "要求用户输入注释",
    // "Display area height"
    imageHeight: "图片高度",
    // "Display area width"
    imageWidth: "图片宽度",
    // "Join identifier"
    valueName: "值名",
    // [Auto-translated] "Default display value for dynamic texts"
    defaultDisplayValue: "动态文本的默认显示值",
    // [Auto-translated] "Label alignment"
    rateDescriptionLocation: "标签对齐",
    // [Auto-translated] "Cell error message alignment"
    cellErrorLocation: "单元格错误消息对齐方式",
    // [Auto-translated] "Enabled"
    enabled: "启用",
    // [Auto-translated] "Disabled"
    disabled: "禁用",
    // [Auto-translated] "Inherit"
    inherit: "继承",
    // [Auto-translated] "Clear"
    clear: "清楚",
    // [Auto-translated] "Set"
    set: "设置",
    // [Auto-translated] "Change"
    change: "改变",
    // "Close"
    close: "关闭",
    // "Delete"
    delete: "删除",
    // "Add New"
    addNew: "新建",
    // "Click to add an item..."
    addItem: "添加项...",
    // [Auto-translated] "Click to remove the item..."
    removeItem: "单击以删除该项目...",
    // [Auto-translated] "Add {0}"
    addItemAriaLabel: "添加{0}",
    // [Auto-translated] "Remove {0}"
    removeItemAriaLabel: "把{0}",
    // [Auto-translated] "Drag the item"
    dragItem: "拖动项目",
    // [Auto-translated] "Expand nested choices"
    expandNestedChoices: "扩展嵌套选项",
    // [Auto-translated] "Collapse nested choices"
    collapseNestedChoices: "折叠嵌套选择",
    // [Auto-translated] "Expand nested choices of {0}"
    expandNestedChoicesAriaLabel: "扩展嵌套的选择，{0}",
    // [Auto-translated] "Collapse nested choices of {0}"
    collapseNestedChoicesAriaLabel: "{0}的嵌套选择崩溃",
    // [Auto-translated] "Show description"
    showDescription: "节目简介",
    // [Auto-translated] "Hide description"
    hideDescription: "隐蔽描述",
    // "Edit"
    edit: "编辑器",
    // [Auto-translated] "Done"
    doneEditing: "做",
    // [Auto-translated] "Value is empty"
    emptyValue: "值为空",
    // "Manual Entry"
    fastEntry: "快速输入",
    // [Auto-translated] "Value '{0}' is not unique"
    fastEntryNonUniqueError: "值“{0}”不是唯一的",
    // [Auto-translated] "Please limit the number of items from {0} to {1}"
    fastEntryChoicesCountError: "请将项目数量限制在{0}到{1}",
    // [Auto-translated] "Please enter at least {0} items"
    fastEntryChoicesMinCountError: "请输入至少{0}项目",
    // [Auto-translated] "Enter the list of choice options and their IDs in the following format:\n\nid|option\n\nA choice option ID is not visible to respondents and can be used in conditional rules."
    fastEntryPlaceholder: "按以下格式输入选择选项列表及其 ID：\n\nid|选项\n\n选择选项 ID 对受访者不可见，可用于条件规则。",
    // [Auto-translated] "Please select the action"
    conditionActionEmpty: "请选择操作",
    // "Select a question..."
    conditionSelectQuestion: "选择问题...",
    // [Auto-translated] "Select a page..."
    conditionSelectPage: "选择一个页面...",
    // [Auto-translated] "Select a panel..."
    conditionSelectPanel: "选择面板...",
    // "Press ctrl+space to get expression completion hint"
    aceEditorHelp: "trl+space公式补完提示",
    // [Auto-translated] "Preview answers before submitting"
    showPreviewBeforeComplete: "提交前预览答案",
    // [Auto-translated] "Enabled by a condition"
    overridingPropertyPrefix: "由条件启用",
    // [Auto-translated] "Reset"
    resetToDefaultCaption: "重置",
    // "Please enter a value"
    propertyIsEmpty: "请为该属性设定一个值",
    // [Auto-translated] "Please enter a unique value"
    propertyIsNoUnique: "请输入唯一值",
    // [Auto-translated] "Please enter a unique name"
    propertyNameIsNotUnique: "请输入唯一名称",
    // "Do not use reserved words: \"item\", \"choice\", \"panel\", \"row\"."
    propertyNameIsIncorrect: "不要使用保留字：“项目”、“选项”、“面板”、“行”。",
    // [Auto-translated] "No items"
    listIsEmpty: "没有物品",
    // [Auto-translated] "No choices"
    "listIsEmpty@choices": "别无选择",
    // [Auto-translated] "No custom rating values"
    "listIsEmpty@rateValues": "没有自定义评级值",
    // [Auto-translated] "No custom labels"
    "listIsEmpty@customLabels": "没有自定义标签",
    // [Auto-translated] "No areas"
    "listIsEmpty@areas": "没有区域",
    // [Auto-translated] "No columns"
    "listIsEmpty@columns": "无柱",
    // [Auto-translated] "No layout columns"
    "listIsEmpty@gridLayoutColumns": "无布局列",
    // [Auto-translated] "No rows"
    "listIsEmpty@rows": "没有排队",
    // [Auto-translated] "No validation rules"
    "listIsEmpty@validators": "没有验证规则",
    // [Auto-translated] "No custom variables"
    "listIsEmpty@calculatedValues": "没有自定义变量",
    // [Auto-translated] "No triggers"
    "listIsEmpty@triggers": "没有触发因素",
    // [Auto-translated] "No conditional markup"
    "listIsEmpty@completedHtmlOnCondition": "无条件标记",
    // [Auto-translated] "No links"
    "listIsEmpty@navigateToUrlOnCondition": "没有链接",
    // [Auto-translated] "No pages"
    "listIsEmpty@pages": "没有页面",
    // [Auto-translated] "No sort levels"
    "listIsEmpty@sortCriteria": "无等级",
    // [Auto-translated] "No presets"
    "listIsEmpty@filterPresets": "无预设",
    // [Auto-translated] "No fields"
    "listIsEmpty@filterFields": "无字段",
    // [Auto-translated] "Add choice"
    "addNew@choices": "增加选择",
    // [Auto-translated] "Add rating value"
    "addNew@rateValues": "增加评级值",
    // [Auto-translated] "Add label"
    "addNew@customLabels": "添加标签",
    // [Auto-translated] "Add area"
    "addNew@areas": "添加面积",
    // [Auto-translated] "Add column"
    "addNew@columns": "添加列",
    // [Auto-translated] "Add row"
    "addNew@rows": "添加行",
    // [Auto-translated] "Add rule"
    "addNew@validators": "添加规则",
    // [Auto-translated] "Add variable"
    "addNew@calculatedValues": "添加变量",
    // [Auto-translated] "Add trigger"
    "addNew@triggers": "添加触发器",
    // [Auto-translated] "Add markup"
    "addNew@completedHtmlOnCondition": "加价",
    // [Auto-translated] "Add link"
    "addNew@navigateToUrlOnCondition": "添加链接",
    // [Auto-translated] "Add page"
    "addNew@pages": "添加页面",
    // [Auto-translated] "Add sort level"
    "addNew@sortCriteria": "添加排序层级",
    // [Auto-translated] "Add preset"
    "addNew@filterPresets": "添加预设",
    // [Auto-translated] "Add field"
    "addNew@filterFields": "添加字段",
    // "Value"
    value: "值",
    // "Text"
    text: "显示文本",
    // "Image or video file URL"
    imageLink: "图片链接",
    // [Auto-translated] "URL"
    url: "网址",
    // "Path to data"
    path: "路径",
    choicesbyurl: {
      // [Auto-translated] "Web service URL"
      url: "Web 服务 URL",
      // [Auto-translated] "Get value to store from the following property"
      valueName: "从以下属性获取要存储的值"
    },
    // "Get value to display from the following property"
    titleName: "标题名",
    // [Auto-translated] "Get file URLs from the following property"
    imageLinkName: "从以下属性获取文件 URL",
    // [Auto-translated] "Accept empty response"
    allowEmptyResponse: "接受空响应",
    // [Auto-translated] "Survey Title"
    surveyTitlePlaceholder: "调查标题",
    // [Auto-translated] "Page {num}"
    pageTitlePlaceholder: "页数 {num}",
    // [Auto-translated] "Panel Title"
    panelTitlePlaceholder: "面板标题",
    // [Auto-translated] "Start Page"
    startPageTitlePlaceholder: "起始页",
    // [Auto-translated] "Description"
    descriptionPlaceholder: "描述",
    // [Auto-translated] "Description"
    surveyDescriptionPlaceholder: "描述",
    // [Auto-translated] "Description"
    pageDescriptionPlaceholder: "描述",
    // [Auto-translated] "Wrap choices"
    textWrapEnabled: "换行选项",
    // "Enable the \"Other\" option"
    showOtherItem: "可添加其他答案?",
    // "Rename the \"Other\" option"
    otherText: "其他答案文本",
    // "Enable the \"None\" option"
    showNoneItem: "无",
    // [Auto-translated] "Enable the \"Refuse to Answer\" option"
    showRefuseItem: "启用“拒绝接听”选项",
    // [Auto-translated] "Enable the \"Don't Know\" option"
    showDontKnowItem: "启用“不知道”选项",
    // "Rename the \"None\" option"
    noneText: "无文本",
    // "Enable the \"Select All\" option"
    showSelectAllItem: "有全选项",
    // "Rename the \"Select All\" option"
    selectAllText: "选择全部文本",
    // "Minimum value for auto-generated items"
    choicesMin: "选项最小值",
    // "Maximum value for auto-generated items"
    choicesMax: "选项最大值",
    // "Step value for auto-generated items"
    choicesStep: "选项间隔",
    // "Name"
    name: "题目名",
    // "Title"
    title: "题目文本",
    // "Cell input type"
    cellType: "单元格类型",
    // "Column count"
    colCount: "列数",
    // "Choice order"
    choicesOrder: "设置选项顺序",
    // [Auto-translated] "Allow custom choices"
    allowCustomChoices: "允许自定义选项",
    // [Auto-translated] "\"Create Custom Choice\" command text"
    createCustomChoiceText: "“创建自定义选择”命令文本",
    // "Visible"
    visible: "是否可见?",
    // "Required"
    isRequired: "是否为必填项?",
    // [Auto-translated] "Require a positive answer"
    requireTrue: "要求一个积极的答案",
    // [Auto-translated] "Mark as required"
    markRequired: "标记为必填",
    // [Auto-translated] "Remove the required mark"
    removeRequiredMark: "删除所需的标记",
    // [Auto-translated] "Require an answer in each row"
    eachRowRequired: "要求在每一行中都有答案",
    // [Auto-translated] "Prevent duplicate responses in rows"
    eachRowUnique: "防止行中出现重复响应",
    // "Error message for required questions"
    requiredErrorText: "错误文字",
    // [Auto-translated] "Error message when Yes is required"
    requireTrueErrorText: "需要“是”时出现错误信息",
    // "Display the question on a new line"
    startWithNewLine: "问题是否新起一行?",
    // "Rows"
    rows: "文本框行数",
    // [Auto-translated] "Columns"
    cols: "列",
    // "Placeholder text within input field"
    placeholder: "占位文本",
    // "Show preview area"
    showPreview: "是否显示图像预览?",
    // "Store file content in JSON result as text"
    storeDataAsText: "以 JSON 文本方式存储文件",
    // "Maximum file size (in bytes)"
    maxSize: "文件最大尺寸 (Bytes)",
    // [Auto-translated] "Maximum number of files"
    maxFiles: "最大文件数量",
    // "Row count"
    rowCount: "默认行数",
    // [Auto-translated] "Rows per page"
    pageSize: "每页行数",
    // [Auto-translated] "Allow users to sort rows"
    allowSort: "允许用户排序行",
    // [Auto-translated] "Maximum sort levels"
    maxSortLevel: "最高排序等级",
    // [Auto-translated] "Default sort order"
    sortCriteria: "默认排序顺序",
    // [Auto-translated] "Show sort bar"
    showSortBar: "显示排序栏",
    // "Columns layout"
    columnLayout: "列布局",
    // "\"Add Row\" button alignment"
    addRowButtonLocation: "添加行按钮位置",
    // [Auto-translated] "Transpose rows to columns"
    transposeData: "将行转置为列",
    // "\"Add Row\" button text"
    addRowText: "添加条目按钮文本",
    // "\"Remove Row\" button text"
    removeRowText: "删除条目按钮文本",
    // [Auto-translated] "Input field title pattern"
    singleInputTitleTemplate: "输入字段标题模式",
    // "Minimum rating value"
    rateMin: "最小评分",
    // "Maximum rating value"
    rateMax: "最大评分",
    // "Step value"
    rateStep: "评分间隔",
    // "Minimum value label"
    minRateDescription: "最小值提示",
    // "Maximum value label"
    maxRateDescription: "最大值提示",
    // "Input type"
    inputType: "文本框类型",
    // "Default Answer"
    defaultValue: "默认值",
    // "Default texts"
    cellsDefaultRow: "Default cells texts",
    // "Maximum character limit"
    maxLength: "最大长度",
    // [Auto-translated] "and"
    and: "和",
    // [Auto-translated] "or"
    or: "或",
    // [Auto-translated] "Remove"
    remove: "删除",
    // [Auto-translated] "Add Condition"
    addCondition: "添加条件",
    // [Auto-translated] "Select a question to start configuring conditions."
    emptyLogicPopupMessage: "选择一个问题以开始配置条件。",
    // [Auto-translated] "If"
    if: "如果",
    // [Auto-translated] "then"
    then: "然后",
    // [Auto-translated] "Target question"
    setToName: "目标问题",
    // [Auto-translated] "Question to copy answer from"
    fromName: "要从中复制答案的问题",
    // [Auto-translated] "Question to skip to"
    gotoName: "要跳到的问题",
    // [Auto-translated] "Rule is incorrect"
    ruleIsNotSet: "规则不正确",
    // [Auto-translated] "Add to the survey results"
    includeIntoResult: "添加到调查结果",
    // [Auto-translated] "Calculate only on survey completion"
    calculateOnComplete: "仅在调查完成时计算",
    // "Make the title and description visible"
    showTitle: "显示/隐藏 标题",
    // "Select a survey language"
    locale: "默认语言",
    // [Auto-translated] "Select device type"
    simulator: "选择设备类型",
    // [Auto-translated] "Switch to landscape orientation"
    landscapeOrientation: "切换到横向",
    // [Auto-translated] "Switch to portrait orientation"
    portraitOrientation: "切换到纵向",
    // "Clear hidden question values"
    clearInvisibleValues: "清除隐藏值",
    // "Limit to one response"
    cookieName: "Cookie名，避免多次运行)",
    // "Auto-save survey progress on page change"
    partialSendEnabled: "切换页时保存结果",
    // "Save the \"Other\" option value as a separate property"
    storeOthersAsComment: "其他值单独储存",
    // "Show page titles"
    showPageTitles: "显示页面标题",
    // "Show page numbers"
    showPageNumbers: "显示页数",
    // "\"Previous Page\" button text"
    pagePrevText: "前一页按钮文本",
    // "\"Next Page\" button text"
    pageNextText: "后一页按钮文本",
    // "\"Complete Survey\" button text"
    completeText: "完成按钮文本",
    // [Auto-translated] "\"Preview Answers\" button text"
    previewText: "“预览答案”按钮文本",
    // [Auto-translated] "Show the preview page in navigation"
    showPreviewInNavigation: "在导航中显示预览页面",
    // [Auto-translated] "Preview page title in navigation"
    previewNavigationTitle: "在导航中预览页面标题",
    // [Auto-translated] "\"Edit Answer\" button text"
    editText: "“编辑答案”按钮文本",
    // "\"Start Survey\" button text"
    startSurveyText: "开始按钮文本",
    // "Show navigation buttons"
    showNavigationButtons: "显示导航按钮 (默认导航)",
    // [Auto-translated] "Navigation buttons alignment"
    navigationButtonsLocation: "导航按钮对齐",
    // "Show the \"Previous Page\" button"
    showPrevButton: "显示前一页按钮 (用户可返回至前一页面)",
    // "First page is a start page"
    firstPageIsStartPage: "调查的第一页面为起始页.",
    // "Show the \"Thank You\" page"
    showCompletePage: "结尾展示完成后的页面 (completedHtml)",
    // "Auto-advance to the next page"
    autoAdvanceEnabled: "回答本页所有问题后，自动跳转到下一页",
    // [Auto-translated] "Complete the survey automatically"
    autoAdvanceAllowComplete: "自动完成调查",
    // "Show the progress bar"
    showProgressBar: "显示进度条",
    // [Auto-translated] "Progress bar alignment"
    progressBarLocation: "进度条对齐",
    // "Question title alignment"
    questionTitleLocation: "问题的标题位置",
    // "Question title width"
    questionTitleWidth: "问题标题宽度",
    // "Required symbol(s)"
    requiredMark: "问题必填标志",
    // "Question title template, default is: '{no}. {require} {title}'"
    questionTitleTemplate: "问题标题模板, 默认为: '{no}. {require} {title}'",
    // "Error message alignment"
    questionErrorLocation: "问题错误定位",
    // "Focus first question on a new page"
    autoFocusFirstQuestion: "改变页面时聚焦在第一个问题",
    // [Auto-translated] "Enable choice shortcuts"
    choiceShortcutsEnabled: "启用选择快捷方式",
    // [Auto-translated] "Show formatting toolbar"
    toolbarVisibility: "显示格式工具栏",
    // [Auto-translated] "Show keyboard hints"
    showKeyboardHints: "显示键盘提示",
    // "Question order"
    questionOrder: "页内问题顺序",
    // "Time limit to complete the survey"
    timeLimit: "完成调查的最长时间",
    // "Time limit to complete one page"
    timeLimitPerPage: "完成调查中页面的最长时间",
    // [Auto-translated] "Use a timer"
    showTimer: "使用计时器",
    // "Timer alignment"
    timerLocation: "显示计时器面板",
    // "Timer mode"
    timerInfoMode: "显示计时器面板模式",
    // "Enable entry addition"
    allowAddPanel: "允许添加面板",
    // "Enable entry removal"
    allowRemovePanel: "允许删除面板",
    // "\"Add Entry\" button text"
    addPanelText: "添加面板文本",
    // "\"Remove Entry\" button text"
    removePanelText: "删除面板文本",
    // "Show all elements on one page"
    isSinglePage: "在一个页面上展示所有元素",
    // "HTML markup"
    html: "Html",
    // [Auto-translated] "Answer"
    setValue: "答",
    // [Auto-translated] "Storage format"
    dataFormat: "存储格式",
    // [Auto-translated] "Enable row addition"
    allowAddRows: "启用行添加",
    // [Auto-translated] "Enable row removal"
    allowRemoveRows: "启用行删除",
    // [Auto-translated] "Enable row reordering"
    allowRowReorder: "启用行重新排序",
    // [Auto-translated] "Does not apply if you specify the exact display area width or height."
    responsiveImageSizeHelp: "如果指定了确切的显示区域宽度或高度，则不适用。",
    // [Auto-translated] "Minimum display area width"
    minImageWidth: "最小显示区域宽度",
    // [Auto-translated] "Maximum display area width"
    maxImageWidth: "最大显示区域宽度",
    // [Auto-translated] "Minimum display area height"
    minImageHeight: "最小显示区域高度",
    // [Auto-translated] "Maximum display area height"
    maxImageHeight: "最大显示区域高度",
    // "Minimum value"
    minValue: "最小值",
    // "Maximum value"
    maxValue: "最大值",
    // [Auto-translated] "Case insensitive"
    caseInsensitive: "不区分大小写",
    // "Minimum length (in characters)"
    minLength: "最小长度",
    // "Allow digits"
    allowDigits: "允许的位数",
    // "Minimum count"
    minCount: "最小数量",
    // "Maximum count"
    maxCount: "最大数量",
    // "Regular expression"
    regex: "正则表达式",
    surveyvalidator: {
      // [Auto-translated] "Notification message for invalid input"
      text: "无效输入通知消息",
      // [Auto-translated] "Valid when"
      expression: "当",
      // [Auto-translated] "Notification type"
      notificationType: "通知类型",
      // [Auto-translated] "Maximum length (in characters)"
      maxLength: "最大长度（以字符为单位）"
    },
    // "Total row header"
    totalText: "总文本",
    // "Aggregation method"
    totalType: "总类型",
    // "Total value expression"
    totalExpression: "总公式",
    // "Total value display format"
    totalDisplayStyle: "总显示风格",
    // "Currency"
    totalCurrency: "总currency",
    // "Formatted string"
    totalFormat: "总格式",
    // [Auto-translated] "Survey logo"
    logo: "调查标志",
    // [Auto-translated] "Survey layout"
    questionsOnPageMode: "测量布局",
    // [Auto-translated] "Restrict answer length"
    maxTextLength: "限制答案长度",
    // [Auto-translated] "Restrict comment length"
    maxCommentLength: "限制注释长度",
    // [Auto-translated] "Comment area height (in lines)"
    commentAreaRows: "评论区高度（以行为单位）",
    // [Auto-translated] "Auto-expand text areas"
    autoGrowComment: "自动展开文本区域",
    // [Auto-translated] "Allow users to resize text areas"
    allowResizeComment: "允许用户调整文本区域的大小",
    // "Update input field values"
    textUpdateMode: "更新文本问题值",
    // [Auto-translated] "Input mask type"
    maskType: "输入掩码类型",
    // [Auto-translated] "Set focus on the first invalid answer"
    autoFocusFirstError: "将焦点放在第一个无效答案上",
    // [Auto-translated] "Run validation"
    checkErrorsMode: "运行验证",
    // [Auto-translated] "Validate empty fields on lost focus"
    validateVisitedEmptyFields: "验证失去焦点时的空字段",
    // [Auto-translated] "Redirect to an external link after submission"
    navigateToUrl: "提交后重定向到外部链接",
    // [Auto-translated] "Dynamic external link"
    navigateToUrlOnCondition: "动态外部链接",
    // [Auto-translated] "Markup to show if the user already filled out this survey"
    completedBeforeHtml: "用于显示用户是否已填写此调查的标记",
    // [Auto-translated] "\"Thank You\" page markup"
    completedHtml: "“谢谢”页面标记",
    // [Auto-translated] "Dynamic \"Thank You\" page markup"
    completedHtmlOnCondition: "动态“谢谢”页面标记",
    // [Auto-translated] "Markup to show while survey model is loading"
    loadingHtml: "加载调查模型时要显示的标记",
    // [Auto-translated] "Comment area text"
    commentText: "注释区文本",
    // [Auto-translated] "Autocomplete type"
    autocomplete: "自动完成类型",
    // "Label for \"True\""
    labelTrue: "“真实”标签",
    // "Label for \"False\""
    labelFalse: "“虚假”标签",
    // "Show the Clear button"
    allowClear: "显示“清除”按钮",
    // [Auto-translated] "Search mode"
    searchMode: "搜索模式",
    // [Auto-translated] "Display format"
    displayStyle: "显示格式",
    // [Auto-translated] "Formatted string"
    format: "带格式的字符串",
    // [Auto-translated] "Maximum fractional digits"
    maximumFractionDigits: "最大小数位数",
    // [Auto-translated] "Minimum fractional digits"
    minimumFractionDigits: "最小小数位数",
    // [Auto-translated] "Display grouping separators"
    useGrouping: "显示分组分隔符",
    // [Auto-translated] "Enable multiple file upload"
    allowMultiple: "启用多个文件上传",
    // [Auto-translated] "Preview uploaded images"
    allowImagesPreview: "预览上传的图片",
    // [Auto-translated] "Accepted file categories"
    acceptedCategories: "接受的文件类别",
    // [Auto-translated] "Additional file extensions"
    acceptedTypes: "附加文件扩展名",
    // [Auto-translated] "Wait for upload to complete"
    waitForUpload: "等待上传完成",
    // [Auto-translated] "Row details alignment"
    detailPanelMode: "行详细信息对齐方式",
    // [Auto-translated] "Minimum number of rows"
    minRowCount: "最小行数",
    // [Auto-translated] "Maximum number of rows"
    maxRowCount: "最大行数",
    // [Auto-translated] "Row count expression"
    rowCountExpression: "行计数表达式",
    // "Confirm row removal"
    confirmDelete: "确认删除行",
    // [Auto-translated] "Confirmation message"
    confirmDeleteText: "确认消息",
    // [Auto-translated] "Initial number of entries"
    panelCount: "初始条目数",
    // [Auto-translated] "Minimum number of entries"
    minPanelCount: "最少参赛作品数量",
    // [Auto-translated] "Maximum number of entries"
    maxPanelCount: "最大条目数",
    // [Auto-translated] "Entry count expression"
    panelCountExpression: "条目计数表达式",
    // [Auto-translated] "Initial entry state"
    panelsState: "初始进入状态",
    // [Auto-translated] "\"Previous Entry\" button text"
    prevPanelText: "“上一个条目”按钮文本",
    // [Auto-translated] "\"Next Entry\" button text"
    nextPanelText: "“下一个条目”按钮文本",
    // [Auto-translated] "\"Remove Entry\" button alignment"
    removePanelButtonLocation: "“删除条目”按钮对齐方式",
    // [Auto-translated] "Hide the question if it has no rows"
    hideIfRowsEmpty: "如果问题没有行，则隐藏问题",
    // [Auto-translated] "Hide columns if there are no rows"
    hideColumnsIfEmpty: "如果没有行，则隐藏列",
    // [Auto-translated] "Custom rating values"
    rateValues: "自定义评分值",
    // [Auto-translated] "Rating count"
    rateCount: "评分计数",
    // [Auto-translated] "Rating configuration"
    autoGenerate: "评级配置",
    slider: {
      // [Auto-translated] "Min value"
      min: "最小值",
      // [Auto-translated] "Max value"
      max: "最大值",
      // [Auto-translated] "Step value"
      step: "步长值",
      // [Auto-translated] "Show scale labels"
      showLabels: "显示刻度标签",
      // [Auto-translated] "Show tooltips"
      tooltipVisibility: "显示工具提示",
      // [Auto-translated] "Allow thumb crossing"
      allowSwap: "允许 Thumb Crossing",
      // [Auto-translated] "Number of auto-generated labels"
      labelCount: "自动生成的标签数量",
      // [Auto-translated] "Min value expression"
      minValueExpression: "最小值表达式",
      // [Auto-translated] "Max value expression"
      maxValueExpression: "最大值表达式",
      // [Auto-translated] "Scale labels configuration"
      autoGenerate: "刻度标签配置",
      // [Auto-translated] "Slider type"
      sliderType: "滑块类型",
      // [Auto-translated] "Min range length"
      minRangeLength: "最小范围长度",
      // [Auto-translated] "Max range length"
      maxRangeLength: "最大范围长度",
      // [Auto-translated] "Custom labels"
      customLabels: "自定义标签",
      // [Auto-translated] "Label format"
      labelFormat: "标签格式",
      // [Auto-translated] "Tooltip format"
      tooltipFormat: "工具提示格式"
    },
    imagemap: {
      // [Auto-translated] "Image URL"
      imageLink: "图片网址",
      // [Auto-translated] "Areas"
      areas: "地区",
      // [Auto-translated] "Allow multiple selections"
      multiSelect: "允许多重选择",
      // [Auto-translated] "Value property name"
      valuePropertyName: "价值财产名称",
      // [Auto-translated] "Shape"
      shape: "形状",
      // [Auto-translated] "Idle fill color"
      idleFillColor: "空闲填充颜色",
      // [Auto-translated] "Idle stroke color"
      idleStrokeColor: "闲置笔画颜色",
      // [Auto-translated] "Idle stroke width"
      idleStrokeWidth: "怠速行程宽度",
      // [Auto-translated] "Hover fill color"
      hoverFillColor: "悬浮填充颜色",
      // [Auto-translated] "Hover stroke color"
      hoverStrokeColor: "悬浮笔画颜色",
      // [Auto-translated] "Hover stroke width"
      hoverStrokeWidth: "悬停笔画宽度",
      // [Auto-translated] "Selected fill color"
      selectedFillColor: "选定的填充颜色",
      // [Auto-translated] "Selected stroke color"
      selectedStrokeColor: "选定笔画颜色",
      // [Auto-translated] "Selected stroke width"
      selectedStrokeWidth: "选择笔画宽度",
      // [Auto-translated] "Maximum selected areas"
      maxSelectedAreas: "最大选区",
      // [Auto-translated] "Minimum selected areas"
      minSelectedAreas: "最小选定区域"
    },
    imagemaparea: {
      // [Auto-translated] "Value"
      value: "价值",
      // [Auto-translated] "Shape"
      shape: "形状",
      // [Auto-translated] "Coordinates"
      coords: "坐标",
      // [Auto-translated] "Idle fill color"
      idleFillColor: "空闲填充颜色",
      // [Auto-translated] "Idle stroke color"
      idleStrokeColor: "闲置笔画颜色",
      // [Auto-translated] "Idle stroke width"
      idleStrokeWidth: "怠速行程宽度",
      // [Auto-translated] "Hover fill color"
      hoverFillColor: "悬浮填充颜色",
      // [Auto-translated] "Hover stroke color"
      hoverStrokeColor: "悬浮笔画颜色",
      // [Auto-translated] "Hover stroke width"
      hoverStrokeWidth: "悬停笔画宽度",
      // [Auto-translated] "Selected fill color"
      selectedFillColor: "选定的填充颜色",
      // [Auto-translated] "Selected stroke color"
      selectedStrokeColor: "选定笔画颜色",
      // [Auto-translated] "Selected stroke width"
      selectedStrokeWidth: "选择笔画宽度"
    },
    file: {
      // [Auto-translated] "Image height"
      imageHeight: "图像高度",
      // [Auto-translated] "Image width"
      imageWidth: "图像宽度",
      // [Auto-translated] "Confirm file deletion"
      confirmDelete: "确认文件删除"
    },
    // [Auto-translated] "Hide the question if it has no choices"
    hideIfChoicesEmpty: "如果没有选择，则隐藏问题",
    // "Minimum width"
    minWidth: "最小宽度（以 CSS 接受的值为单位）",
    // "Maximum width"
    maxWidth: "最大宽度（以 CSS 接受的值为单位）",
    // "Width"
    width: "宽度（以 CSS 接受的值为单位）",
    // [Auto-translated] "Show column headers"
    showHeader: "显示列标题",
    // [Auto-translated] "Show horizontal scrollbar"
    horizontalScroll: "显示水平滚动条",
    // [Auto-translated] "Minimum column width"
    columnMinWidth: "最小列宽",
    // [Auto-translated] "Row header width"
    rowTitleWidth: "行标题宽度",
    // "Value to store when \"True\" is selected"
    valueTrue: "“真”值",
    // "Value to store when \"False\" is selected"
    valueFalse: "“假”值",
    // "\"Value is below minimum\" error message"
    minErrorText: "“值低于最小值”错误消息",
    // "\"Value exceeds maximum\" error message"
    maxErrorText: "“值超过最大值”错误消息",
    // [Auto-translated] "\"Value does not match step size\" error message"
    stepErrorText: "“值与步长不匹配”错误提示",
    // "\"Empty comment\" error message"
    otherErrorText: "“空评论”错误消息",
    // "Error message for duplicate responses"
    keyDuplicationError: "“非唯一键值”错误消息",
    // [Auto-translated] "Minimum choices to select"
    minSelectedChoices: "要选择的最少选项",
    // [Auto-translated] "Maximum choices to select"
    maxSelectedChoices: "可供选择的最大选择",
    // [Auto-translated] "Logo width"
    logoWidth: "徽标宽度",
    // [Auto-translated] "Logo height"
    logoHeight: "标志高度",
    // "Read-only"
    readOnly: "只读",
    // [Auto-translated] "Read-only mode"
    readOnlyMode: "只读模式",
    // [Auto-translated] "Disable the read-only mode if"
    enableIf: "在以下情况下禁用只读模式",
    // "\"No rows\" message"
    noRowsText: "“无行”消息",
    // [Auto-translated] "Separate special choices"
    separateSpecialChoices: "单独的特殊选择",
    // [Auto-translated] "Copy choices from the following question"
    choicesFromQuestion: "复制以下问题的选项",
    // [Auto-translated] "Which choice options to copy"
    choicesFromQuestionMode: "要复制哪些选择选项",
    // [Auto-translated] "Use values from the following matrix column or panel question as choice IDs"
    choiceValuesFromQuestion: "使用以下矩阵、列或面板问题中的值作为选项 ID",
    // [Auto-translated] "Use values from the following matrix column or panel question as choice texts"
    choiceTextsFromQuestion: "使用以下矩阵、列或面板问题中的值作为选择文本",
    // [Auto-translated] "Display page titles in the progress bar"
    progressBarShowPageTitles: "在进度条中显示页面标题",
    // [Auto-translated] "Display navigation text in the progress bar"
    progressBarShowNavigationText: "在进度栏中显示导航文字",
    // [Auto-translated] "Navigation text alignment"
    progressBarNavigationTextLocation: "导航文本对齐",
    // [Auto-translated] "Display page numbers in the progress bar"
    progressBarShowPageNumbers: "在进度条中显示页码",
    // [Auto-translated] "Add a comment box"
    showCommentArea: "添加注释框",
    // [Auto-translated] "Placeholder text for the comment box"
    commentPlaceholder: "注释框的占位符文本",
    // [Auto-translated] "Show the labels as extreme values"
    displayRateDescriptionsAsExtremeItems: "将标签显示为极值",
    // [Auto-translated] "Row order"
    rowOrder: "行顺序",
    // [Auto-translated] "Nested column count"
    columnColCount: "嵌套列计数",
    // [Auto-translated] "Correct Answer"
    correctAnswer: "正确答案",
    // [Auto-translated] "Default Values"
    defaultPanelValue: "默认值",
    // [Auto-translated] "Cell Texts"
    cells: "单元格文本",
    // [Auto-translated] "Select a file or paste a file link..."
    fileInputPlaceholder: "选择文件或粘贴文件链接...",
    // "Prevent duplicate responses in the following column"
    keyName: "键列",
    itemvalue: {
      // [Auto-translated] "Make the option visible if"
      visibleIf: "如果出现以下情况，则使该选项可见",
      // [Auto-translated] "Make the option selectable if"
      enableIf: "如果出现以下情况，则使该选项可选"
    },
    "itemvalue@rows": {
      // [Auto-translated] "Make the row visible if"
      visibleIf: "如果出现以下情况，则使行可见",
      // [Auto-translated] "Make the row editable if"
      enableIf: "如果出现以下情况，则使行可编辑"
    },
    imageitemvalue: {
      // "Alt text"
      text: "可选文字"
    },
    // [Auto-translated] "Logo alignment"
    logoPosition: "徽标对齐",
    // [Auto-translated] "Preview mode"
    previewMode: "预览模式",
    // [Auto-translated] "Enable grid layout"
    gridLayoutEnabled: "启用网格布局",
    // [Auto-translated] "Grid columns"
    gridLayoutColumns: "网格列",
    // [Auto-translated] "Mask settings"
    maskSettings: "蒙版设置",
    // [Auto-translated] "Row details error message alignment"
    detailErrorLocation: "行详细信息错误消息对齐方式",
    // Creator tabs
    tabs: {
      // "General"
      general: "一般",
      // "HTML Editor"
      html: "HTML 编辑器",
      // "Columns"
      columns: "设置列",
      // "Rows"
      rows: "设置行",
      // [Auto-translated] "Entries"
      entries: "参赛作品",
      // "Choice Options"
      choices: "设置选项",
      // [Auto-translated] "Items"
      items: "项目",
      // "Visible If"
      visibleIf: "设置可见条件",
      // "Editable If"
      enableIf: "设置有效条件",
      // [Auto-translated] "Required If"
      requiredIf: "如果",
      // "Rating Values"
      rateValues: "设置评分值",
      // [Auto-translated] "Slider Settings"
      sliderSettings: "滑块设置",
      // [Auto-translated] "Filter Settings"
      filterSettings: "筛选设置",
      // [Auto-translated] "Filter Presets"
      filterPresets: "滤镜预设",
      // "Choices from a Web Service"
      choicesByUrl: "通过 URL 导入选项",
      // [Auto-translated] "Numbering"
      numbering: "编号",
      // "Validators"
      validators: "校验规则",
      // "Navigation"
      navigation: "导航",
      // "Question Settings"
      question: "问题",
      // [Auto-translated] "Pages"
      pages: "页面",
      // [Auto-translated] "Regional Formats"
      regionalFormat: "地区节目格式",
      // "Quiz Mode"
      timer: "问卷计时器",
      // [Auto-translated] "Calculated Values"
      calculatedValues: "计算值",
      // [Auto-translated] "Triggers"
      triggers: "触发器",
      // [Auto-translated] "Title template"
      templateTitle: "标题模板",
      // [Auto-translated] "Totals"
      totals: "总数",
      // "Conditions"
      logic: "逻辑",
      // [Auto-translated] "Input Mask Settings"
      mask: "输入掩码设置",
      layout: {
        // [Auto-translated] "Panel Layout"
        panel: "面板布局",
        // [Auto-translated] "Layout"
        question: "布局",
        // [Auto-translated] "Layout"
        base: "布局"
      },
      // [Auto-translated] "Data"
      data: "数据",
      // [Auto-translated] "Validation"
      validation: "验证",
      // [Auto-translated] "Individual Cell Texts"
      cells: "单个单元格文本",
      // [Auto-translated] "\"Thank You\" Page"
      showOnCompleted: "“谢谢”页面",
      // [Auto-translated] "Logo in the Survey Header"
      logo: "调查标题中的徽标",
      // [Auto-translated] "Expression"
      expression: "表达",
      // [Auto-translated] "Question Settings"
      questionSettings: "问题设置",
      // "Header"
      header: "页眉",
      // "Background"
      background: "背景",
      // "Appearance"
      appearance: "外观",
      // [Auto-translated] "Accent colors"
      accentColors: "强调色",
      // [Auto-translated] "Surface background"
      surfaceBackground: "表面背景",
      // [Auto-translated] "Scaling"
      scaling: "缩放",
      // [Auto-translated] "Others"
      others: "别人"
    },
    // "Items"
    items: "[ 项目数量: {0} ]",
    // [Auto-translated] "Make choices visible if"
    choicesVisibleIf: "在以下情况下使选择可见",
    // [Auto-translated] "Make choices selectable if"
    choicesEnableIf: "在以下情况下选择选项",
    // [Auto-translated] "Increase the inner indent"
    innerIndent: "增加内缩进",
    // [Auto-translated] "Use answers from the last entry as default"
    copyDefaultValueFromLastEntry: "使用最后一个条目中的答案作为默认值",
    // [Auto-translated] "Type expression here..."
    emptyExpressionPlaceHolder: "在此处键入表达式...",
    // [Auto-translated] "Clear hidden question values"
    clearIfInvisible: "清除隐藏的问题值",
    // [Auto-translated] "Store values in the following property"
    valuePropertyName: "在以下属性中存储值",
    // [Auto-translated] "Enable search-as-you-type"
    searchEnabled: "启用键入时搜索",
    // [Auto-translated] "Hide selected items"
    hideSelectedItems: "隐藏所选项目",
    // [Auto-translated] "Collapse the dropdown upon selection"
    closeOnSelect: "选择时折叠下拉列表",
    // [Auto-translated] "Vertical alignment within cells"
    verticalAlign: "单元格内的垂直对齐",
    // [Auto-translated] "Alternate row colors"
    alternateRows: "替代行颜色",
    // [Auto-translated] "Make columns visible if"
    columnsVisibleIf: "在以下情况下使列可见",
    // [Auto-translated] "Make rows visible if"
    rowsVisibleIf: "在以下情况下使行可见",
    // [Auto-translated] "Placeholder text for the comment box"
    otherPlaceholder: "注释框的占位符文本",
    // [Auto-translated] "Placeholder text for Local file"
    filePlaceholder: "本地文件的占位符文本",
    // [Auto-translated] "Placeholder text for Camera"
    photoPlaceholder: "相机的占位符文本",
    // [Auto-translated] "Placeholder text for Local file or Camera"
    fileOrPhotoPlaceholder: "本地文件或相机的占位符文本",
    // [Auto-translated] "Rating icon"
    rateType: "评级图标",
    // [Auto-translated] "Ex.: https://api.example.com/books"
    url_placeholder: "例如：https://api.example.com/books",
    // [Auto-translated] "Ex.: categories.fiction"
    path_placeholder: "例如：categories.fiction",
    // [Auto-translated] "Ex.: a)"
    questionStartIndex_placeholder: "例如：a）",
    // [Auto-translated] "Ex.: 6in"
    width_placeholder: "例：6in",
    // [Auto-translated] "Ex.: 600px"
    minWidth_placeholder: "例如：600px",
    // [Auto-translated] "Ex.: 50%"
    maxWidth_placeholder: "例：50%",
    // "auto"
    imageHeight_placeholder: "自动",
    // "auto"
    imageWidth_placeholder: "自动",
    // [Auto-translated] "Ex.: 100px"
    itemTitleWidth_placeholder: "例：100px",
    theme: {
      // [Auto-translated] "Theme"
      themeName: "主题",
      // [Auto-translated] "Question appearance"
      isPanelless: "问题外观",
      // [Auto-translated] "Background and corner radius"
      editorPanel: "背景和角半径",
      // [Auto-translated] "Background and corner radius"
      questionPanel: "背景和角半径",
      // [Auto-translated] "Accent color"
      primaryColor: "强调色",
      // [Auto-translated] "Panel and question box opacity"
      panelBackgroundTransparency: "面板和问题框的不透明��",
      // [Auto-translated] "Input element opacity"
      questionBackgroundTransparency: "输入元素不透明度",
      // [Auto-translated] "Survey font size"
      fontSize: "调查字体大小",
      // [Auto-translated] "Survey scale factor"
      scale: "调查比例因子",
      // [Auto-translated] "Corner radius"
      cornerRadius: "拐角半径",
      // [Auto-translated] "Advanced mode"
      advancedMode: "高级模式",
      // [Auto-translated] "Title font"
      pageTitle: "标题字体",
      // [Auto-translated] "Description font"
      pageDescription: "描述字体",
      // [Auto-translated] "Title font"
      questionTitle: "标题字体",
      // [Auto-translated] "Description font"
      questionDescription: "描述字体",
      // [Auto-translated] "Font"
      inputContent: "字体",
      // [Auto-translated] "Opacity"
      backgroundOpacity: "不透明度", // Auto-generated string
      // [Auto-translated] "Survey font family"
      "--sjs2-typography-font-family-text": "调查字体家族",
      // [Auto-translated] "Background color"
      "--sjs2-color-utility-surface-survey": "背景色",
      // [Auto-translated] "Accent background colors"
      "--sjs2-color-project-brand-600": "点缀背景色",
      // [Auto-translated] "Accent foreground colors"
      "--sjs2-color-fg-brand-on-primary": "强调前景色",
      // [Auto-translated] "Error message colors"
      "--sjs2-color-bg-alert-primary": "错误消息颜色",
      // [Auto-translated] "Shadow effects"
      "--sjs2-border-effect-surface-default": "阴影效应",
      // [Auto-translated] "Shadow effects"
      "--sjs2-border-effect-component-formbox-default": "阴影效应",
      // [Auto-translated] "Colors"
      "--sjs2-color-component-input-default-line": "颜色"
    },
    "header@header": {
      // [Auto-translated] "View"
      headerView: "视图",
      // [Auto-translated] "Logo alignment"
      logoPosition: "徽标对齐",
      // [Auto-translated] "Survey title font"
      surveyTitle: "调查标题字体",
      // [Auto-translated] "Survey description font"
      surveyDescription: "调查描述字体",
      // [Auto-translated] "Survey title font"
      headerTitle: "调查标题字体",
      // [Auto-translated] "Survey description font"
      headerDescription: "调查描述字体",
      // [Auto-translated] "Content area width"
      inheritWidthFrom: "内容区宽度",
      // [Auto-translated] "Text width"
      textAreaWidth: "文本宽度",
      // [Auto-translated] "Background color"
      backgroundColorSwitch: "背景颜色",
      // [Auto-translated] "Background image"
      backgroundImage: "背景图片",
      // [Auto-translated] "Opacity"
      backgroundImageOpacity: "不透明度",
      // [Auto-translated] "Overlap"
      overlapEnabled: "重叠",
      // [Auto-translated] "Logo alignment"
      logoPositionX: "徽标对齐",
      // [Auto-translated] "Survey title alignment"
      titlePositionX: "调查标题对齐",
      // [Auto-translated] "Survey description alignment"
      descriptionPositionX: "调查描述对齐"
    }
  },
  // Property values
  pv: {
    // [Auto-translated] "true"
    "true": "真",
    // [Auto-translated] "false"
    "false": "假",
    // [Auto-translated] "Local file"
    file: "本地文件",
    // [Auto-translated] "Camera"
    camera: "照相机",
    // [Auto-translated] "Local file or Camera"
    "file-camera": "本地文件或摄像机",
    // "Inherit"
    inherit: "继承",
    // "Inherit"
    default: "默认",
    // "Initial"
    initial: "初始化",
    // "Random"
    random: "随机",
    // "Collapsed"
    collapsed: "折叠",
    // "Expanded"
    expanded: "扩展",
    // "None"
    none: "无",
    // "Ascending"
    asc: "升序",
    // "Descending"
    desc: "降序",
    // [Auto-translated] "Selected"
    selected: "选择",
    // [Auto-translated] "Unselected"
    unselected: "未选中",
    // [Auto-translated] "decimal"
    decimal: "十进制",
    // [Auto-translated] "currency"
    currency: "货币",
    // [Auto-translated] "percent"
    percent: "百分之",
    // "First panel is expanded"
    firstExpanded: "firstExpanded",
    // "Hide question numbers"
    off: "关闭",
    // "List"
    list: "列表",
    // [Auto-translated] "Carousel"
    carousel: "旋转 木马",
    // [Auto-translated] "Tabs"
    tab: "制表符",
    // "Horizontal"
    horizontal: "水平",
    // "Vertical"
    vertical: "垂直",
    // "Top"
    top: "顶",
    // "Bottom"
    bottom: "底",
    // "Top and bottom"
    topBottom: "顶和底",
    // "Left"
    left: "左",
    // [Auto-translated] "Right"
    right: "右",
    // [Auto-translated] "Center"
    center: "中心",
    // [Auto-translated] "Left and right"
    leftRight: "左和右",
    // [Auto-translated] "Middle"
    middle: "中间",
    // [Auto-translated] "color"
    color: "颜色",
    // [Auto-translated] "date"
    date: "日期",
    // [Auto-translated] "datetime"
    datetime: "日期时间",
    // [Auto-translated] "datetime-local"
    "datetime-local": "日期时间-本地",
    // [Auto-translated] "email"
    email: "电子邮件",
    // [Auto-translated] "month"
    month: "月",
    // [Auto-translated] "number"
    number: "数",
    // [Auto-translated] "password"
    password: "密码",
    // [Auto-translated] "range"
    range: "范围",
    // [Auto-translated] "tel"
    tel: "电话",
    // [Auto-translated] "text"
    text: "发短信",
    // [Auto-translated] "time"
    time: "时间",
    // [Auto-translated] "url"
    url: "网址",
    // [Auto-translated] "week"
    week: "周",
    // "Hidden"
    hidden: "隐藏",
    // [Auto-translated] "Contain"
    contain: "包含",
    // [Auto-translated] "Cover"
    cover: "盖",
    // [Auto-translated] "Fill"
    fill: "填补",
    // [Auto-translated] "Next"
    next: "下一个",
    // [Auto-translated] "Last"
    last: "最后",
    // "Upon survey completion"
    onComplete: "完成时",
    // "When question gets hidden"
    onHidden: "隐藏中",
    // [Auto-translated] "When question or its panel/page gets hidden"
    onHiddenContainer: "当问题或其面板/页面被隐藏时",
    clearInvisibleValues: {
      // [Auto-translated] "Never"
      none: "从不"
    },
    clearIfInvisible: {
      // [Auto-translated] "Never"
      none: "从不"
    },
    readOnlyMode: {
      // [Auto-translated] "Read-only"
      readonly: "只读",
      // [Auto-translated] "View"
      view: "景观"
    },
    // [Auto-translated] "Radio buttons"
    radio: "单选按钮",
    inputType: {
      // [Auto-translated] "Color"
      color: "颜色",
      // [Auto-translated] "Date"
      date: "日期",
      // [Auto-translated] "Date and Time"
      "datetime-local": "日期和时间",
      // [Auto-translated] "Email"
      email: "电子邮件",
      // [Auto-translated] "Month"
      month: "月",
      // [Auto-translated] "Number"
      number: "数",
      // [Auto-translated] "Password"
      password: "密码",
      // [Auto-translated] "Range"
      range: "范围",
      // [Auto-translated] "Phone Number"
      tel: "电话号码",
      // [Auto-translated] "Text"
      text: "发短信",
      // [Auto-translated] "Time"
      time: "时间",
      // [Auto-translated] "URL"
      url: "网址",
      // [Auto-translated] "Week"
      week: "周"
    },
    sliderType: {
      // [Auto-translated] "Single-Value"
      single: "单值",
      // [Auto-translated] "Range"
      range: "范围"
    },
    tooltipVisibility: {
      // [Auto-translated] "Auto"
      auto: "自动",
      // [Auto-translated] "Always"
      always: "总是",
      // [Auto-translated] "Never"
      never: "从不"
    },
    notificationType: {
      // [Auto-translated] "Error"
      error: "错误",
      // [Auto-translated] "Warning"
      warning: "警告",
      // [Auto-translated] "Informational"
      info: "信息"
    },
    cameraFacingMode: {
      // [Auto-translated] "Front"
      user: "前方",
      // [Auto-translated] "Rear"
      environment: "后部"
    },
    acceptedCategories: {
      // [Auto-translated] "Images"
      image: "图片",
      // [Auto-translated] "Videos"
      video: "视频",
      // [Auto-translated] "Audio"
      audio: "音频",
      // [Auto-translated] "Documents"
      document: "文献",
      // [Auto-translated] "Archives"
      archive: "档案",
      // [Auto-translated] "Custom"
      custom: "习俗"
    },
    autocomplete: {
      // [Auto-translated] "Full Name"
      name: "全名",
      // [Auto-translated] "Prefix"
      "honorific-prefix": "前缀",
      // [Auto-translated] "First Name"
      "given-name": "名字",
      // [Auto-translated] "Middle Name"
      "additional-name": "中间名",
      // [Auto-translated] "Last Name"
      "family-name": "姓",
      // [Auto-translated] "Suffix"
      "honorific-suffix": "后缀",
      // [Auto-translated] "Nickname"
      nickname: "昵称",
      // [Auto-translated] "Job Title"
      "organization-title": "职称",
      // [Auto-translated] "User Name"
      username: "用户名",
      // [Auto-translated] "New Password"
      "new-password": "新密码",
      // [Auto-translated] "Current Password"
      "current-password": "当前密码",
      // [Auto-translated] "Organization Name"
      organization: "组织名称",
      // [Auto-translated] "Full Street Address"
      "street-address": "全街地址",
      // [Auto-translated] "Address Line 1"
      "address-line1": "地址行 1",
      // [Auto-translated] "Address Line 2"
      "address-line2": "地址行 2",
      // [Auto-translated] "Address Line 3"
      "address-line3": "地址行 3",
      // [Auto-translated] "Level 4 Address"
      "address-level4": "4 级地址",
      // [Auto-translated] "Level 3 Address"
      "address-level3": "3 级地址",
      // [Auto-translated] "Level 2 Address"
      "address-level2": "2 级地址",
      // [Auto-translated] "Level 1 Address"
      "address-level1": "1 级地址",
      // [Auto-translated] "Country Code"
      country: "国家代码",
      // [Auto-translated] "Country Name"
      "country-name": "国家/地区名称",
      // [Auto-translated] "Postal Code"
      "postal-code": "邮政编码",
      // [Auto-translated] "Cardholder Name"
      "cc-name": "持卡人姓名",
      // [Auto-translated] "Cardholder First Name"
      "cc-given-name": "持卡人名字",
      // [Auto-translated] "Cardholder Middle Name"
      "cc-additional-name": "持卡人中间名",
      // [Auto-translated] "Cardholder Last Name"
      "cc-family-name": "持卡人姓氏",
      // [Auto-translated] "Credit Card Number"
      "cc-number": "信用卡号",
      // [Auto-translated] "Expiration Date"
      "cc-exp": "有效期",
      // [Auto-translated] "Expiration Month"
      "cc-exp-month": "到期月份",
      // [Auto-translated] "Expiration Year"
      "cc-exp-year": "到期年份",
      // [Auto-translated] "Card Security Code"
      "cc-csc": "卡安全码",
      // [Auto-translated] "Credit Card Type"
      "cc-type": "信用卡类型",
      // [Auto-translated] "Transaction Currency"
      "transaction-currency": "交易货币",
      // [Auto-translated] "Transaction Amount"
      "transaction-amount": "交易金额",
      // [Auto-translated] "Preferred Language"
      language: "首选语言",
      // [Auto-translated] "Birthday"
      bday: "生日",
      // [Auto-translated] "Birthday Day"
      "bday-day": "生日",
      // [Auto-translated] "Birthday Month"
      "bday-month": "生日月份",
      // [Auto-translated] "Birthday Year"
      "bday-year": "生日年份",
      // [Auto-translated] "Gender"
      sex: "性",
      // [Auto-translated] "Website URL"
      url: "网站 URL",
      // [Auto-translated] "Profile Photo"
      photo: "个人头像",
      // [Auto-translated] "Telephone Number"
      tel: "电话号码",
      // [Auto-translated] "Country Code for Phone"
      "tel-country-code": "电话的国家代码",
      // [Auto-translated] "National Telephone Number"
      "tel-national": "全国电话号码",
      // [Auto-translated] "Area Code"
      "tel-area-code": "区号",
      // [Auto-translated] "Local Phone Number"
      "tel-local": "本地电话号码",
      // [Auto-translated] "Local Phone Prefix"
      "tel-local-prefix": "本地电话前缀",
      // [Auto-translated] "Local Phone Suffix"
      "tel-local-suffix": "本地电话后缀",
      // [Auto-translated] "Phone Extension"
      "tel-extension": "电话分机",
      // [Auto-translated] "Email Address"
      email: "电子邮件地址",
      // [Auto-translated] "Instant Messaging Protocol"
      impp: "即时通讯协议"
    },
    maskType: {
      // [Auto-translated] "None"
      none: "没有",
      // [Auto-translated] "Pattern"
      pattern: "模式",
      // [Auto-translated] "Numeric"
      numeric: "数值的",
      // [Auto-translated] "Date and Time"
      datetime: "日期和时间",
      // [Auto-translated] "Currency"
      currency: "货币"
    },
    inputTextAlignment: {
      // [Auto-translated] "Auto"
      auto: "自动",
      // [Auto-translated] "Left"
      left: "左",
      // [Auto-translated] "Right"
      right: "右"
    },
    // "All"
    all: "全部",
    // "Page"
    page: "页",
    // "Survey"
    survey: "问卷",
    // "When switching to the next page"
    onNextPage: "下一页时",
    // "After an answer is changed"
    onValueChanged: "值变动时",
    questionsOnPageMode: {
      // [Auto-translated] "Original structure"
      standard: "原始结构",
      // [Auto-translated] "Show all questions on one page"
      singlePage: "在一页上显示所有问题",
      // [Auto-translated] "Show single question per page"
      questionPerPage: "每页显示一个问题",
      // [Auto-translated] "Show single input field per page"
      inputPerPage: "每页显示单个输入字段"
    },
    // [Auto-translated] "Show all questions"
    allQuestions: "显示所有问题",
    // [Auto-translated] "Show answered questions only"
    answeredQuestions: "仅显示已回答的问题",
    // [Auto-translated] "Completed pages"
    pages: "已完成的页面",
    // [Auto-translated] "Answered questions"
    questions: "已回答的问题",
    // [Auto-translated] "Answered required questions"
    requiredQuestions: "回答必填问题",
    // [Auto-translated] "Valid answers"
    correctQuestions: "有效答案",
    // [Auto-translated] "Completed pages (button UI)"
    buttons: "已完成的页面（按钮 UI）",
    // [Auto-translated] "Under the input field"
    underInput: "在输入字段下",
    // [Auto-translated] "Under the question title"
    underTitle: "在问题标题下",
    // [Auto-translated] "On lost focus"
    onBlur: "关于失去焦点",
    // [Auto-translated] "While typing"
    onTyping: "打字时",
    // [Auto-translated] "Under the row"
    underRow: "在行下",
    // [Auto-translated] "Under the row, display one section only"
    underRowSingle: "在行下，仅显示一个部分",
    // "Auto"
    auto: "自动",
    // [Auto-translated] "Always"
    always: "总是这样",
    timerInfoMode: {
      // "Both"
      combined: "双"
    },
    addRowButtonLocation: {
      // [Auto-translated] "Based on matrix layout"
      default: "基于矩阵布局"
    },
    panelsState: {
      // [Auto-translated] "Locked"
      default: "锁",
      // [Auto-translated] "Collapse all"
      collapsed: "全部折叠",
      // [Auto-translated] "Expand all"
      expanded: "全部展开",
      // [Auto-translated] "First expanded"
      firstExpanded: "首次扩展"
    },
    widthMode: {
      // [Auto-translated] "Static"
      static: "静态的",
      // [Auto-translated] "Responsive"
      responsive: "响应"
    },
    contentMode: {
      // [Auto-translated] "Image"
      image: "图像",
      // [Auto-translated] "Video"
      video: "视频",
      // [Auto-translated] "YouTube"
      youtube: "优酷"
    },
    displayMode: {
      // [Auto-translated] "Buttons"
      buttons: "按钮",
      // [Auto-translated] "Dropdown"
      dropdown: "下拉列表",
      // [Auto-translated] "Segmented toggle"
      segmented: "分段切换",
      // [Auto-translated] "Radio buttons"
      radio: "单选按钮",
      // [Auto-translated] "Checkbox"
      checkbox: "复选框",
      // [Auto-translated] "Switch"
      switch: "切换",
      // [Auto-translated] "Custom"
      custom: "习俗"
    },
    rateColorMode: {
      // [Auto-translated] "Default"
      default: "违约",
      // [Auto-translated] "Scale"
      scale: "规模"
    },
    scaleColorMode: {
      // [Auto-translated] "Monochrome"
      monochrome: "单色",
      // [Auto-translated] "Colored"
      colored: "彩色"
    },
    autoGenerate: {
      // [Auto-translated] "Auto-generate"
      "true": "自动生成",
      // [Auto-translated] "Manual"
      "false": "手动"
    },
    rateType: {
      // [Auto-translated] "Labels"
      labels: "标签",
      // [Auto-translated] "Stars"
      stars: "星星",
      // [Auto-translated] "Smileys"
      smileys: "笑脸"
    },
    state: {
      // [Auto-translated] "Locked"
      default: "锁"
    },
    showQuestionNumbers: {
      // [Auto-translated] "Auto-numbering"
      default: "自动编号",
      // [Auto-translated] "Auto-numbering"
      on: "自动编号",
      // [Auto-translated] "Reset on each page"
      onPage: "在每个页面上重置",
      // [Auto-translated] "Reset on each panel"
      onpanel: "在每个面板上重置",
      // [Auto-translated] "Recursive numbering"
      recursive: "递归编号",
      // [Auto-translated] "No numbering"
      off: "无编号"
    },
    descriptionLocation: {
      // [Auto-translated] "Under the question title"
      underTitle: "在问题标题下",
      // [Auto-translated] "Under the input field"
      underInput: "在输入字段下"
    },
    selectToRankAreasLayout: {
      // [Auto-translated] "Next to choices"
      horizontal: "在选项旁边",
      // [Auto-translated] "Above choices"
      vertical: "以上选择"
    },
    displayStyle: {
      // [Auto-translated] "Decimal"
      decimal: "十进制",
      // [Auto-translated] "Currency"
      currency: "货币",
      // [Auto-translated] "Percentage"
      percent: "百分比",
      // [Auto-translated] "Date"
      date: "日期"
    },
    totalDisplayStyle: {
      // [Auto-translated] "Decimal"
      decimal: "十进制",
      // [Auto-translated] "Currency"
      currency: "货币",
      // [Auto-translated] "Percentage"
      percent: "百分比",
      // [Auto-translated] "Date"
      date: "日期"
    },
    rowOrder: {
      // [Auto-translated] "Original"
      initial: "源语言"
    },
    questionOrder: {
      // [Auto-translated] "Original"
      initial: "源语言"
    },
    progressBarLocation: {
      // [Auto-translated] "Top"
      top: "返回页首",
      // [Auto-translated] "Bottom"
      bottom: "底",
      // [Auto-translated] "Top and bottom"
      topbottom: "顶部和底部",
      // [Auto-translated] "Above the header"
      aboveheader: "标题上方",
      // [Auto-translated] "Below the header"
      belowheader: "标题下方",
      // [Auto-translated] "Hidden"
      off: "隐藏"
    },
    progressBarNavigationTextLocation: {
      // [Auto-translated] "Inline"
      inline: "直排"
    },
    // [Auto-translated] "Sum"
    sum: "和",
    // [Auto-translated] "Count"
    count: "计数",
    // [Auto-translated] "Min"
    min: "最小值",
    // [Auto-translated] "Max"
    max: "麦克斯",
    // [Auto-translated] "Avg"
    avg: "平均",
    searchMode: {
      // [Auto-translated] "Contains"
      contains: "包含",
      // [Auto-translated] "Starts with"
      startsWith: "开头为"
    },
    backgroundImageFit: {
      // [Auto-translated] "Auto"
      auto: "自动",
      // [Auto-translated] "Cover"
      cover: "盖",
      // [Auto-translated] "Contain"
      contain: "包含",
      // [Auto-translated] "Stretch"
      fill: "伸展",
      // [Auto-translated] "Tile"
      tile: "瓦"
    },
    backgroundImageAttachment: {
      // [Auto-translated] "Fixed"
      fixed: "固定",
      // [Auto-translated] "Scroll"
      scroll: "滚动"
    },
    headerView: {
      // [Auto-translated] "Basic"
      basic: "基本",
      // [Auto-translated] "Advanced"
      advanced: "高深"
    },
    inheritWidthFrom: {
      // [Auto-translated] "Same as survey"
      survey: "与调查相同",
      // [Auto-translated] "Same as container"
      container: "与容器相同"
    },
    backgroundColorSwitch: {
      // [Auto-translated] "None"
      none: "没有",
      // [Auto-translated] "Accent color"
      accentColor: "强调色",
      // [Auto-translated] "Custom"
      custom: "习惯"
    },
    colorPalette: {
      // [Auto-translated] "Light"
      light: "光",
      // [Auto-translated] "Dark"
      dark: "黑暗"
    },
    isPanelless: {
      // [Auto-translated] "Default"
      "false": "违约",
      // [Auto-translated] "Without Panels"
      "true": "不带面板"
    },
    progressBarInheritWidthFrom: {
      // [Auto-translated] "Same as survey"
      survey: "与调查相同",
      // [Auto-translated] "Same as container"
      container: "与容器相同"
    },
    toolbarVisibility: {
      // [Auto-translated] "Always"
      always: "永远如此",
      // [Auto-translated] "When the editor has focus"
      onFocus: "当编辑者有焦点时",
      // [Auto-translated] "When text is selected"
      onTextSelection: "当文本被选中时",
      // [Auto-translated] "Never (keyboard shortcuts only)"
      never: "从不（仅限键盘快捷键）"
    },
    showKeyboardHints: {
      // [Auto-translated] "Inherit"
      auto: "继承",
      // [Auto-translated] "Hide"
      "false": "藏起来",
      // [Auto-translated] "Show"
      "true": "节目"
    }
  },
  // Regions of the "Regional Formats" category. Unlike survey languages, a region can be
  regionLocales: {
    // [Auto-translated] "Arabic"
    ar: "阿拉伯语",
    // [Auto-translated] "Bulgarian"
    bg: "保加利亚语",
    // [Auto-translated] "Catalan"
    ca: "加泰罗尼亚语",
    // [Auto-translated] "Czech"
    cs: "捷克语",
    // [Auto-translated] "Welsh"
    cy: "威尔士语",
    // [Auto-translated] "Danish"
    da: "丹麦语",
    // [Auto-translated] "German"
    de: "德语",
    // [Auto-translated] "Greek"
    el: "希腊语",
    // [Auto-translated] "English"
    en: "英语",
    // [Auto-translated] "English (Australia)"
    "en-AU": "英语（澳大利亚）",
    // [Auto-translated] "English (Canada)"
    "en-CA": "英语（加拿大）",
    // [Auto-translated] "English (United Kingdom)"
    "en-GB": "英语（英国）",
    // [Auto-translated] "English (Ireland)"
    "en-IE": "英格兰（爱尔兰）",
    // [Auto-translated] "English (India)"
    "en-IN": "英语（印度）",
    // [Auto-translated] "English (New Zealand)"
    "en-NZ": "英语（新西兰）",
    // [Auto-translated] "English (South Africa)"
    "en-ZA": "英语（南非）",
    // [Auto-translated] "Spanish"
    es: "西班牙语",
    // [Auto-translated] "Estonian"
    et: "爱沙尼亚语",
    // [Auto-translated] "Basque"
    eu: "巴士克语",
    // [Auto-translated] "Persian"
    fa: "波斯语",
    // [Auto-translated] "Finnish"
    fi: "芬兰语",
    // [Auto-translated] "Filipino"
    fil: "菲律宾语",
    // [Auto-translated] "French"
    fr: "法语",
    // [Auto-translated] "French (Canada)"
    "fr-CA": "法语（加拿大）",
    // [Auto-translated] "French (Switzerland)"
    "fr-CH": "法语（瑞士）",
    // [Auto-translated] "Hebrew"
    he: "希伯来语",
    // [Auto-translated] "Hindi"
    hi: "印地语",
    // [Auto-translated] "Croatian"
    hr: "克罗地亚语",
    // [Auto-translated] "Haitian Creole"
    ht: "海地克里奥尔语",
    // [Auto-translated] "Hungarian"
    hu: "匈牙利语",
    // [Auto-translated] "Indonesian"
    id: "印尼",
    // [Auto-translated] "Icelandic"
    is: "冰岛语",
    // [Auto-translated] "Italian"
    it: "意大利语",
    // [Auto-translated] "Japanese"
    ja: "日本",
    // [Auto-translated] "Georgian"
    ka: "乔治亚语",
    // [Auto-translated] "Kazakh"
    kk: "哈萨克语",
    // [Auto-translated] "Korean"
    ko: "朝鲜语",
    // [Auto-translated] "Lithuanian"
    lt: "立陶宛语",
    // [Auto-translated] "Latvian"
    lv: "拉脱维亚语",
    // [Auto-translated] "Macedonian"
    mk: "马其顿语",
    // [Auto-translated] "Burmese"
    mm: "缅甸语",
    // [Auto-translated] "Malay"
    ms: "马来语",
    // [Auto-translated] "Dutch"
    nl: "荷兰语",
    // [Auto-translated] "Dutch (Belgium)"
    "nl-BE": "荷兰语（比利时）",
    // [Auto-translated] "Norwegian"
    no: "挪威语",
    // [Auto-translated] "Polish"
    pl: "波兰语",
    // [Auto-translated] "Portuguese"
    pt: "葡萄牙语",
    // [Auto-translated] "Portuguese (Brazil)"
    "pt-BR": "葡萄牙（巴西）",
    // [Auto-translated] "Romanian"
    ro: "罗马尼亚语",
    // [Auto-translated] "Russian"
    ru: "俄语",
    // [Auto-translated] "Slovak"
    sk: "斯洛伐克语",
    // [Auto-translated] "Slovenian"
    sl: "斯洛文尼亚语",
    // [Auto-translated] "Serbian"
    sr: "塞尔维亚语",
    // [Auto-translated] "Swedish"
    sv: "瑞典语",
    // [Auto-translated] "Swahili"
    sw: "斯瓦希里语",
    // [Auto-translated] "Telugu"
    tel: "泰卢固语",
    // [Auto-translated] "Tajik"
    tg: "塔吉克",
    // [Auto-translated] "Thai"
    th: "泰语",
    // [Auto-translated] "Turkish"
    tr: "土耳其语",
    // [Auto-translated] "Ukrainian"
    uk: "乌克兰语",
    // [Auto-translated] "Urdu"
    ur: "乌尔都语",
    // [Auto-translated] "Vietnamese"
    vi: "越南语",
    // [Auto-translated] "Chinese"
    zh: "中文",
    // [Auto-translated] "Chinese (Simplified)"
    "zh-CN": "中文（简体）",
    // [Auto-translated] "Chinese (Traditional)"
    "zh-TW": "中文（繁体）"
  },
  // Operators
  op: {
    // "Empty"
    empty: "为空",
    // "Not empty"
    notempty: "不为空",
    // "Equals"
    equal: "等于",
    // "Does not equal"
    notequal: "不等于",
    // "Contains"
    contains: "包含",
    // "Does not contain"
    notcontains: "不包含",
    // "Any of"
    anyof: "任意",
    // [Auto-translated] "None of"
    noneof: "没有",
    // "All of"
    allof: "全部",
    // "Greater than"
    greater: "大于",
    // "Less than"
    less: "小于",
    // "Greater than or equal to"
    greaterorequal: "大于等于",
    // "Less than or equal to"
    lessorequal: "小于等于",
    // [Auto-translated] "and"
    and: "和",
    // [Auto-translated] "or"
    or: "或"
  },
  // Preview (Survey)
  ts: {
    // "Select the page to test it"
    selectPage: "选择测试页",
    // "Show invisible elements"
    showInvisibleElements: "显示隐藏元件",
    // [Auto-translated] "Hide invisible elements"
    hideInvisibleElements: "隐藏不可见元素",
    // [Auto-translated] "Previous"
    prevPage: "以前",
    // [Auto-translated] "Next"
    nextPage: "下一个"
  },
  validators: {
    // "Answer count"
    answercountvalidator: "数量检查",
    // [Auto-translated] "Email"
    emailvalidator: "电子邮件",
    // "Expression"
    expressionvalidator: "公式",
    // "Number"
    numericvalidator: "数字",
    // "Regex"
    regexvalidator: "正则表达式",
    // "Text"
    textvalidator: "文本"
  },
  triggers: {
    // "Complete survey"
    completetrigger: "完成问卷",
    // "Set answer"
    setvaluetrigger: "设置问题值",
    // "Copy answer"
    copyvaluetrigger: "复制值",
    // [Auto-translated] "Skip to question"
    skiptrigger: "跳至问题",
    // "Run expression"
    runexpressiontrigger: "运行公式",
    // "change visibility (deprecated)"
    visibletrigger: "修改可见性"
  },
  peplaceholder: {
    regionalformat: {
      // [Auto-translated] "Same as survey language"
      locale: "和调查语言一样"
    },
    patternmask: {
      // "Ex.: +1(999)-999-99-99"
      pattern: "例如：+1（999）-999-99-99"
    },
    datetimemask: {
      // [Auto-translated] "Ex.: mm/dd/yyyy HH:MM:ss"
      pattern: "例如：mm/dd/yyyy HH：MM：ss"
    },
    panelbase: {
      // [Auto-translated] "Ex.: 200px"
      questionTitleWidth: "例如：200px"
    },
    panellayoutcolumn: {
      // "Ex.: 30%"
      effectiveWidth: "例如：30%",
      // "Ex.: 200px"
      questionTitleWidth: "例如：200px"
    }
  },
  pehelp: {
    panel: {
      // "A panel ID that is not visible to respondents."
      name: "受访者不可见的面板 ID。",
      // [Auto-translated] "Type a panel subtitle."
      description: "键入面板字幕。",
      // "Use the magic wand icon to set a conditional rule that determines panel visibility."
      visibleIf: "使用魔棒图标设置确定面板可见性的条件规则。",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the panel."
      enableIf: "使用魔棒图标设置禁用面板只读模式的条件规则。",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "使用魔杖图标设置条件规则，除非至少有一个嵌套问题有答案，否则该规则将阻止调查提交。",
      // [Auto-translated] "Applies to all questions within this panel. When set to \"Hidden\", it also hides question descriptions. If you want to override this setting, define title alignment rules for individual questions. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default). "
      questionTitleLocation: "适用于此面板中的所有问题。当设置为“隐藏”时，它还会隐藏问题描述。如果要覆盖此设置，请为各个问题定义标题对齐规则。“继承”选项应用页面级别（如果设置）或调查级别设置（默认为“顶部”）。",
      // [Auto-translated] "Sets consistent width for question titles when they are aligned to the left of their question boxes. Accepts CSS values (px, %, in, pt, etc.)."
      questionTitleWidth: "当问题标题与问题框左侧对齐时，为问题标题设置一致的宽度。接受 CSS 值（px、%、in、pt 等）。",
      // "Sets the location of an error message in relation to all questions within the panel. The \"Inherit\" option applies the page-level (if set) or survey-level setting."
      questionErrorLocation: "设置与面板中所有问题相关的错误消息的位置。“继承”选项应用页面级别（如果已设置）或调查级别设置。",
      // [Auto-translated] "Keeps the original order of questions or randomizes them. The \"Inherit\" option applies the page-level (if set) or survey-level setting."
      questionOrder: "保留问题的原始顺序或随机化问题。“继承”选项应用页面级（如果已设置）或调查级设置。",
      // "Repositions the panel to the end of a selected page."
      page: "将面板重新定位到所选页面的末尾。",
      // [Auto-translated] "Adds space or margin between the panel content and the left border of the panel box."
      innerIndent: "在面板内容和面板框的左边框之间添加空格或边距。",
      // "Unselect to display the panel in one line with the previous question or panel. The setting doesn't apply if the panel is the first element in your form."
      startWithNewLine: "取消选择以将面板与上一个问题或面板显示在一行中。如果面板是窗体中的第一个元素，则该设置不适用。",
      // "Choose from: \"Expanded\" - the panel is displayed in full and can be collapsed; \"Collapsed\" - the panel displays only the title and description and can be expanded; \"Locked\" - the panel is displayed in full and cannot be collapsed."
      state: "从中选择：“展开” - 面板完整显示，可以折叠;“已折叠” - 面板仅显示标题和描述，可以展开;“已锁定” - 面板完整显示，无法折叠。",
      // [Auto-translated] "Sets the width of the panel in proportion to other survey elements in the same line. Accepts CSS values (px, %, in, pt, etc.)."
      width: "设置面板的宽度，与同一条线中的其他测量元素成比例。接受 CSS 值（px、%、in、pt 等）。",
      // [Auto-translated] "Assigns numbers to questions nested within this panel."
      showQuestionNumbers: "为嵌套在此面板中的问题分配编号。",
      // [Auto-translated] "Specifies how many columns this panel spans within the grid layout."
      effectiveColSpan: "指定此面板在网格布局中跨越的列数。",
      // [Auto-translated] "This table lets you configure each grid column within the panel. It automatically sets the width percentage for each column based on the maximum number of elements in a row. To customize the grid layout, manually adjust these values and define the title width for all questions in each column."
      gridLayoutColumns: "此表允许您配置面板中的每个网格列。它根据行中的最大元素数自动设置每列的宽度百分比。要自定义网格布局，请手动调整这些值并定义每列中所有问题的标题宽度。",
      // [Auto-translated] "Specifies how questions inside this panel appear when they are read-only. \"Read-Only\" displays the questions with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the parent panel, page, or survey (\"Read-Only\" by default)."
      readOnlyMode: "指定该面板内问题在只读时的显示方式。“只读”显示问题及其常用输入控件，但禁用编辑功能。“查看”以文本或其他非交互元素显示答案。“继承”使用父面板、页面或调查设置的模式（“默认为”只读“）。"
    },
    paneldynamic: {
      // "A panel ID that is not visible to respondents."
      name: "受访者不可见的面板 ID。",
      // "Type a panel subtitle."
      description: "键入面板字幕。",
      // "Use the magic wand icon to set a conditional rule that determines panel visibility."
      visibleIf: "使用魔棒图标设置确定面板可见性的条件规则。",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the panel."
      enableIf: "使用魔棒图标设置禁用面板只读模式的条件规则。",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "使用魔杖图标设置条件规则，除非至少有一个嵌套问题有答案，否则该规则将阻止调查提交。",
      // "Applies to all questions within this dynamic panel. If you want to override this setting, define title alignment rules for individual questions. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default)."
      templateQuestionTitleLocation: "适用于此面板中的所有问题。如果要覆盖此设置，请为单个问题定义标题对齐规则。“继承”选项应用页面级别（如果已设置）或调查级别设置（默认为“顶部”）。",
      // "Sets consistent width for question titles when they are aligned to the left of their question boxes. Accepts CSS values (px, %, in, pt, etc.)."
      templateQuestionTitleWidth: "当问题标题与问题框的左侧对齐时，为问题标题设置一致的宽度。接受 CSS 值（px、%、in、pt 等）。",
      // "Sets the location of an error message in relation to a question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default)."
      templateErrorLocation: "设置与输入无效的问题相关的错误消息的位置。选择：“顶部” - 错误文本放置在问题框的顶部;“底部” - 错误文本放置在问题框的底部。“继承”选项应用页面级别（如果已设置）或调查级别设置（默认为“顶部”）。",
      // "Sets the location of an error message in relation to all questions within the panel. The \"Inherit\" option applies the page-level (if set) or survey-level setting."
      errorLocation: "设置与面板中所有问题相关的错误消息的位置。“继承”选项应用页面级别（如果已设置）或调查级别设置。",
      // "Repositions the panel to the end of a selected page."
      page: "将面板重新定位到所选页面的末尾。",
      // [Auto-translated] "Adds space or margin between the panel content and the left border of the panel box."
      indent: "在面板内容和面板框的左边框之间添加空间或边距。",
      // "Unselect to display the panel in one line with the previous question or panel. The setting doesn't apply if the panel is the first element in your form."
      startWithNewLine: "取消选择以将面板与上一个问题或面板显示在一行中。如果面板是窗体中的第一个元素，则该设置不适用。",
      // "Choose from: \"Expanded\" - the panel is displayed in full and can be collapsed; \"Collapsed\" - the panel displays only the title and description and can be expanded; \"Locked\" - the panel is displayed in full and cannot be collapsed."
      state: "从中选择：“展开” - 面板完整显示，可以折叠;“已折叠” - 面板仅显示标题和描述，可以展开;“已锁定” - 面板完整显示，无法折叠。",
      // "Sets the width of the panel in proportion to other survey elements in the same line. Accepts CSS values (px, %, in, pt, etc.)."
      width: "设置面板的宽度，使其与同一行中的其他测量图元成比例。接受 CSS 值（px、%、in、pt 等）。",
      // "Type in a template for entry titles. Use {panelIndex} for the entry's general position and {visiblePanelIndex} for its order among visible entries. Insert these placeholders into the pattern to add automatic numbering."
      templateTitle: "键入动态面板标题的模板。使用 {panelIndex} 作为面板的常规位置，使用 {visiblePanelIndex} 作为其在可见面板中的顺序。将这些占位符插入到图案中以添加自动编号。",
      // [Auto-translated] "A fallback text for entry titles that applies when the entry title pattern doesn't produce a meaningful value. Use {panelIndex} for the entry's general position and {visiblePanelIndex} for its order among visible entries."
      templateTitlePlaceholder: "当条目标题模式不产生有意义值时，应用的备用文本。使用 {panelIndex} 表示条目的一般位置，{visiblePanelIndex} 表示其在可见条目中的顺序。",
      // "Type in a template for tab titles. Use {panelIndex} for an entry's general position and {visiblePanelIndex} for its order among visible entries. Insert these placeholders into the pattern to add automatic numbering."
      templateTabTitle: "键入选项卡标题的模板。使用 {panelIndex} 表示面板的大致位置，使用 {visiblePanelIndex} 表示其在可见面板中的顺序。将这些占位符插入到图案中以添加自动编号。",
      // "A fallback text for tab titles that applies when the tab title pattern doesn't produce a meaningful value."
      tabTitlePlaceholder: "选项卡标题的回退文本，当选项卡标题模式未生成有意义的值时应用。",
      // "This setting allows you to control the visibility of individual entries within the dynamic panel. Use the `{panel}` placeholder to reference the current entry in your expression."
      templateVisibleIf: "此设置允许您控制动态面板中各个面板的可见性。使用“{panel}”占位符在表达式中引用当前面板。",
      // "This setting is automatically inherited by all questions within this dynamic panel. If you want to override this setting, define title alignment rules for individual questions. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default)."
      titleLocation: "此面板中的所有问题都会自动继承此设置。如果要覆盖此设置，请为单个问题定义标题对齐规则。“继承”选项应用页面级别（如果已设置）或调查级别设置（默认为“顶部”）。",
      // "The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Under the panel title\" by default)."
      descriptionLocation: "“继承”选项应用页面级别（如果已设置）或调查级别设置（默认为“在面板标题下”）。",
      // "Defines the position of a newly added entry. By default, new entries are added to the end. Select \"Next\" to insert a new entry after the current one."
      newPanelPosition: "定义新添加的面板的位置。默认情况下，新面板将添加到末尾。选择“下一步”以在当前面板之后插入新面板。",
      // [Auto-translated] "Duplicates answers from the last entry and assigns them to the next added entry."
      copyDefaultValueFromLastEntry: "复制上一个条目的答案，并将它们分配给下一个添加的条目。",
      // "Reference a question name to require a user to provide a unique response for this question in each entry."
      keyName: "引用问题名称以要求用户在每个面板中为此问题提供唯一的答案。",
      // [Auto-translated] "Triggers a confirmation prompt before removing an entry."
      confirmDelete: "在删除条目之前触发确认提示。",
      // [Auto-translated] "Specify an expression that calculates the number of entries. This expression overrides the \"Initial number of entries\" setting and is reevaluated whenever the values it references change. The result is limited by the \"Minimum number of entries\" and \"Maximum number of entries\" settings. While this expression is set, respondents cannot add or remove entries manually."
      panelCountExpression: "指定一个计算条目数量的表达式。该表达式覆盖“初始条目数”设置，并在引用值变化时重新评估。结果受限于“最小条目数”和“最大条目数”设置。在此表达式设置期间，受访者无法手动添加或删除条目。",
      // [Auto-translated] "Specifies the number of entries displayed on each page of the panel. `0` disables pagination and displays all entries."
      pageSize: "指定面板每页显示的条目数量。“0”禁用分页，显示所有条目。",
      // [Auto-translated] "Allows respondents to sort entries using the sort bar."
      allowSort: "允许受访者使用排序栏对条目进行排序。",
      // [Auto-translated] "Defines the initial entry order. Respondents can change it if sorting is allowed. When sorting by multiple questions, each question sorts entries within the order established by the preceding question. Drag questions to change their priority."
      sortCriteria: "定义初始输入顺序。如果允许排序，受访者可以更改。在按多个问题排序时，每个问题会按照前一个问题确定的顺序排序条目。拖拽问题以改变其优先级。",
      // [Auto-translated] "Assigns numbers to questions nested within the dynamic panel."
      showQuestionNumbers: "为嵌套在动态面板中的问题分配编号。"
    },
    matrixdynamic: {
      // [Auto-translated] "Allows respondents to sort rows by clicking column headers or using the sort bar."
      allowSort: "允许受访者通过点击列头或使用排序栏来排序行。",
      // [Auto-translated] "Defines the initial row order. Respondents can change it if sorting is allowed. When sorting by multiple columns, each column sorts rows within the order established by the preceding column. Drag columns to change their priority."
      sortCriteria: "定义初始行顺序。如果允许排序，受访者可以更改顺序。在多列排序时，每列排序顺序与前一列确定的顺序相同。拖动列以更改优先级。",
      // [Auto-translated] "\"Auto\" displays the sort bar only when the matrix has no sortable column headers: the headers are hidden, the matrix uses the mobile layout, or rows are transposed to columns. \"Always\" displays the sort bar even when sortable column headers are visible."
      showSortBar: "“自动”仅在矩阵没有可排序列头时显示排序栏：标题隐藏、矩阵使用移动版布局，或行被转为列时。“始终”显示排序栏，即使可排序列头可见。",
      // [Auto-translated] "Specify an expression that calculates the number of rows. This expression overrides the \"Initial number of rows\" setting and is reevaluated whenever the values it references change. The result is limited by the \"Minimum number of rows\" and \"Maximum number of rows\" settings. While this expression is set, respondents cannot add or remove rows manually."
      rowCountExpression: "指定一个计算行数的表达式。该表达式覆盖“初始行数”设置，并在引用值变化时重新评估。结果受限于“最小行数”和“最大行数”设置。在此表达式设置期间，受访者无法手动添加或删除行数。",
      // [Auto-translated] "Triggers a confirmation prompt before removing a row."
      confirmDelete: "在删除行之前触发确认提示。",
      // [Auto-translated] "Automatically expands the detail section when a new row is added to the matrix."
      detailPanelShowOnAdding: "在向矩阵添加新行时自动展开详细信息部分。"
    },
    // [Auto-translated] "Specifies the number of rows displayed on each page of the matrix. `0` disables pagination and displays all rows."
    pageSize: "指定矩阵每页显示的行数。“0”关闭分码，显示所有行。",
    // [Auto-translated] "Specifies how many fields a respondent can sort by at once."
    maxSortLevel: "指定受访者一次可排序的字段数量。",
    // "Duplicates answers from the last row and assigns them to the next added dynamic row."
    copyDefaultValueFromLastEntry: "复制最后一行的答案，并将其分配给下一个添加的动态行。",
    // [Auto-translated] "This setting allows you to assign a default answer value based on an expression. The expression can include basic calculations - `{q1_id} + {q2_id}`, Boolean expressions, such as `{age} > 60`, and functions: `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc. The value determined by this expression serves as the initial default value that can be overridden by a respondent's manual input."
    defaultValueExpression: "此设置允许您根据表达式分配默认答案值。表达式可以包括基本计算 - '{q1_id} + {q2_id}'、布尔表达式，例如 '{age} > 60'，以及函数：'iif（）'、'today（）'、'age（）'、'min（）'、'max（）'、'avg（）'等。此表达式确定的值用作初始默认值，可由响应者的手动输入覆盖。",
    // "Use the magic wand icon to set a conditional rule that determines when a respondent's input is reset to the value based on the \"Default value expression\" or \"Set value expression\" or to the \"Default answer\" value (if either is set)."
    resetValueIf: "使用魔杖图标设置条件规则，该规则确定何时将受访者的输入重置为基于“默认值表达式”或“设置值表达式”的值，或重置为“默认答案”值（如果设置了其中任何一个）。",
    // "Use the magic wand icon to set a conditional rule that determines when to run the \"Set value expression\" and dynamically assign the resulting value as a response."
    setValueIf: "使用魔杖图标设置条件规则，该规则确定何时运行“设置值表达式”，并将结果值动态分配为响应。",
    // "Specify an expression that defines the value to be set when the conditions in the \"Set value if\" rule are met. The expression can include basic calculations - `{q1_id} + {q2_id}`, Boolean expressions, such as `{age} > 60`, and functions: `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc. The value determined by this expression can be overridden by a respondent's manual input."
    setValueExpression: "指定一个表达式，该表达式定义在满足“如果设置值”规则中的条件时要设置的值。表达式可以包括基本计算 - '{q1_id} + {q2_id}'、布尔表达式，例如 '{age} > 60'，以及函数：'iif（）'、'today（）'、'age（）'、'min（）'、'max（）'、'avg（）'等。由此表达式确定的值可以被受访者的手动输入覆盖。",
    // "Survey Creator allows you to manually adjust the inline widths of form elements to control the layout. If this doesn't produce the desired outcome, you can enable the grid layout, which structures form elements using a column-based system. To configure layout columns, select a page or panel and use the \"Question Settings\" → \"Grid columns\" table. To adjust how many columns a question spans, select it and set the desired value in the \"Layout\" → \"Column span\" field."
    gridLayoutEnabled: "Survey Creator 允许您手动调整表单元素的内联宽度以控制布局。如果这没有产生所需的结果，您可以启用网格布局，该布局使用基于列的系统构建表单元素。要配置布局列，请选择一个页面或面板，然后使用 “Question Settings” → “Grid columns” 表格。要调整问题跨越的列数，请选择它并在 “Layout” → “Column span” 字段中设置所需的值。",
    question: {
      // "A question ID that is not visible to respondents."
      name: "受访者不可见的问题 ID。",
      // "Type a question subtitle."
      description: "键入问题副标题。",
      // "Use the magic wand icon to set a conditional rule that determines question visibility."
      visibleIf: "使用魔杖图标设置确定问题可见性的条件规则。",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the question."
      enableIf: "使用魔杖图标设置条件规则，以禁用问题的只读模式。",
      // "Use the magic wand icon to set a conditional rule that prevents survey advancing or submission unless the question received an answer."
      requiredIf: "使用魔杖图标设置条件规则，除非问题得到答案，否则阻止调查推进或提交。",
      // [Auto-translated] "Unselect to display the question in one line with the previous question or panel. The setting doesn't apply if the question is the first element in your form."
      startWithNewLine: "取消选择以将问题与上一个问题或面板显示在一行中。如果问题是表单中的第一个元素，则该设置不适用。",
      // "Repositions the question to the end of a selected page."
      page: "将问题重新定位到所选页面的末尾。",
      // "Choose from: \"Expanded\" - the question box is displayed in full and can be collapsed; \"Collapsed\" - the question box displays only the title and description and can be expanded; \"Locked\" - the question box is displayed in full and cannot be collapsed."
      state: "从以下选项中选择：“展开” - 问题框完整显示，可以折叠;“已折叠” - 问题框仅显示标题和描述，可以展开;“已锁定” - 问题框完整显示，无法折叠。",
      // "Overrides title alignment rules defined on a panel, page, or survey level. When set to \"Hidden\", it also hides question descriptions. The \"Inherit\" option applies any higher-level settings (if set) or survey-level setting (\"Top\" by default)."
      titleLocation: "覆盖在面板、页面或调查级别上定义的标题对齐规则。“继承”选项将应用任何更高级别的设置（如果已设置）或调查级别的设置（默认为“顶部”）。",
      // "The \"Inherit\" option applies the survey-level setting (\"Under the question title\" by default)."
      descriptionLocation: "“继承”选项应用调查级别设置（默认为“在问题标题下”）。",
      // "Sets the location of an error message in relation to the question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box. The \"Inherit\" option applies the survey-level setting (\"Top\" by default)."
      errorLocation: "设置与输入无效的问题相关的错误消息的位置。选择：“顶部” - 错误文本放置在问题框的顶部;“底部” - 错误文本放置在问题框的底部。“继承”选项将应用调查级别设置（默认为“顶部”）。",
      // "Adds space or margin between the question content and the left border of the question box."
      indent: "在问题内容和问题框的左边框之间添加空格或边距。",
      // "Sets the width of the question in proportion to other survey elements in the same line. Accepts CSS values (px, %, in, pt, etc.)."
      width: "设置问题的宽度，使其与同一行中的其他调查元素成比例。接受 CSS 值（px、%、in、pt 等）。",
      // "Choose from: \"On lost focus\" - the value is updated when the input field loses focus; \"While typing\" - the value is updated in real-time, as users are typing. The \"Inherit\" option applies the survey-level setting (\"On lost focus\" by default)."
      textUpdateMode: "从中选择：“失焦时” - 当输入字段失去焦点时，该值会更新;“键入时” - 当用户键入时，该值会实时更新。“继承”选项将应用调查级别设置（默认为“失去焦点时”）。",
      // [Auto-translated] "You can use any web service as a data source for multiple-choice questions. To populate choice values, enter the URL of the service providing the data."
      url: "您可以使用任何 Web 服务作为多项选择题的数据源。要填充选项值，请输入提供数据的服务的 URL。",
      // [Auto-translated] "A comparison operation used to filter the drop-down list."
      searchMode: "用于筛选下拉列表的比较操作。",
      // [Auto-translated] "Long texts in choice options will automatically generate line breaks to fit within the drop-down menu. Unselect if you want the texts to clip."
      textWrapEnabled: "选项选项中的长文本将自动生成换行符以适合下拉菜单。如果要剪裁文本，请取消选择。",
      // [Auto-translated] "Specifies how many columns this question spans within the grid layout."
      effectiveColSpan: "指定此问题在网格布局中跨越多少列。",
      // [Auto-translated] "Specifies how the question appears when it is read-only. \"Read-Only\" displays the question with its usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the parent panel, page, or survey (\"Read-Only\" by default)."
      readOnlyMode: "指定问题在只读时的显示方式。“只读”显示问题及其常用输入控件，但禁用编辑功能。“查看”以文本或其他非交互元素显示答案。“继承”使用父面板、页面或调查设置的模式（“默认为”仅读“）。",
      // [Auto-translated] "Displays hints for available keyboard actions below this question. The \"Inherit\" option applies the survey-level setting."
      showKeyboardHints: "在此问题下方显示可用键盘操作的提示。“继承”选项应用了调查层级设置。"
    },
    surveyvalidator: {
      // "Use the magic wand icon to define when the question's value is considered valid."
      expression: "使用魔杖图标定义问题值何时被视为有效。",
      // [Auto-translated] "Errors block progress until resolved. Warnings highlight issues but allow to continue. Informational notes offer additional context or neutral guidance. When using warnings or informational notes, we recommend enabling immediate validation: \"Survey\" → \"Validation\" → \"Run validation\" → \"After an answer has changed\"."
      notificationType: "错误会阻止进度，直到解决。警告突出显示问题，但允许继续。信息性说明提供额外的背景信息或中立指导。使用警告或信息性注释时，建议启用即时验证：“调查”→“验证”→“运行验证”→“答案更改后”。"
    },
    signaturepad: {
      // "Sets the width of the displayed signature area and the resulting image."
      signatureWidth: "设置显示的签名区域和生成的图像的宽度。",
      // "Sets the height of the displayed signature area and the resulting image."
      signatureHeight: "设置显示的签名区域和生成的图像的高度。",
      // "Select if you want the signature area to fill all available space within the question box while maintaining the default 3:2 aspect ratio. When custom width and height values are set, the setting will keep the aspect ratio of these dimensions."
      signatureAutoScaleEnabled: "选择是否希望签名区域填充问题框中的所有可用空间，同时保持默认的 3：2 纵横比。设置自定义宽度和高度值后，该设置将保留这些尺寸的纵横比。"
    },
    file: {
      // "Specifies the display height of uploaded images in the preview and the actual height of images taken with the camera. In single file upload mode, the display height is limited by the preview area; in multiple file upload mode, it is limited by the thumbnail area."
      imageHeight: "指定预览中上传图像的显示高度以及使用相机拍摄的图像的实际高度。在单个文件上传模式下，显示高度受预览区域限制;在多文件上传模式下，它受缩略图区域限制。",
      // "Specifies the display width of uploaded images in the preview and the actual width of images taken with the camera. In single file upload mode, the display width is limited by the preview area; in multiple file upload mode, it is limited by the thumbnail area."
      imageWidth: "指定预览中上传图像的显示宽度以及使用相机拍摄的图像的实际宽度。在单个文件上传模式下，显示宽度受预览区域限制;在多文件上传模式下，它受缩略图区域限制。",
      // [Auto-translated] "Displays thumbnail previews for uploaded files when possible. Unselect if you want to show file icons instead."
      allowImagesPreview: "尽可能显示已上传文件的缩略图预览。取消选择是否要显示文件图标。",
      // [Auto-translated] "Triggers a prompt asking to confirm the file deletion."
      confirmDelete: "触发一个提示，要求确认文件删除。"
    },
    image: {
      // "The \"Auto\" option automatically determines the suitable mode for display - Image, Video, or YouTube - based on the source URL provided."
      contentMode: "“自动”选项会根据提供的源 URL 自动确定适合的显示模式 - 图像、视频或 YouTube。"
    },
    imagepicker: {
      // [Auto-translated] "Overrides the minimum and maximum height values."
      imageHeight: "覆盖最小和最大高度值。",
      // [Auto-translated] "Overrides the minimum and maximum width values."
      imageWidth: "覆盖最小和最大宽度值。",
      // [Auto-translated] "\"Value\" serves as an item ID used in conditional rules; \"Text\" is displayed to respondents."
      choices: "“值”用作条件规则中使用的项目 ID;“文本”将显示给受访者。",
      // "Choose between \"Image\" and \"Video\" to set the content mode of the media selector. If \"Image\" is selected, ensure that all options provided are image files in the following formats: JPEG, GIF, PNG, APNG, SVG, BMP, ICO. Similarly, if \"Video\" is selected, ensure that all options are direct links to video files in the following formats: MP4, MOV, WMV, FLV, AVI, MKV. Please note that YouTube links are not supported for video options."
      contentMode: "在“图像”和“视频”之间进行选择以设置媒体选择器的内容模式。如果选择“图像”，请确保提供的所有选项都是以下格式的图像文件：JPEG、GIF、PNG、APNG、SVG、BMP、ICO。同样，如果选择“视频”，请确保所有选项都是指向以下格式的视频文件的直接链接：MP4、MOV、WMV、FLV、AVI、MKV。请注意，视频选项不支持 YouTube 链接。"
    },
    comment: {
      // [Auto-translated] "Sets the number of displayed lines in the input field. If the input takes up more lines, the scroll bar will appear."
      rows: "设置输入字段中显示的行数。如果输入占用更多行，则会出现滚动条。"
    },
    // survey templates
    survey: {
      // "Select if you want to prevent respondents from filling out your survey."
      readOnly: "选择是否要阻止受访者填写您的调查。",
      // [Auto-translated] "Specifies how read-only questions appear, including on the preview page. \"Read-Only\" (default) displays questions with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements."
      readOnlyMode: "指定只读题的呈现方式，包括预览页面。“只读”（默认）显示带有常规输入控制但禁用编辑的题目。“查看”以文本或其他非交互元素显示答案。",
      // "Sets the location of the progress bar. The \"Auto\" value displays the progress bar above or below the survey header."
      progressBarLocation: "设置进度条的位置。“自动”值在调查标题的上方或下方显示进度条。"
    },
    filter: {
      // [Auto-translated] "Select a Multi-Select Matrix or Dynamic Matrix to filter its rows, or a Dynamic Panel to filter its entries."
      targetQuestion: "选择多重选择矩阵或动态矩阵以筛选其行，或选择动态面板以筛选其条目。",
      // [Auto-translated] "When you select a question under **Question to filter**, Survey Creator adds its visible matrix columns or panel questions as filter fields. Remove fields to exclude them from filtering and search. You can also add fields based on hidden columns or questions."
      fields: "当您在**要筛选的问题**下选择问题时，调查创建器会将其可见矩阵列或面板问题添加为筛选字段。移除字段以排除其过滤和搜索功能。您还可以根据隐藏列或问题添加字段。",
      // [Auto-translated] "The preset applied when the survey starts."
      defaultPreset: "调查开始时应用的预设。",
      // [Auto-translated] "The search bar looks for matches in the selected fields. Leave empty to search in all available fields."
      searchFields: "搜索栏会在所选字段中寻找匹配。保持空值，可在所有可用字段中搜索。"
    },
    filterpreset: {
      // [Auto-translated] "Use field names in curly brackets, for example: {price} < 20 and {category} anyof ['Beverages']."
      expression: "使用大括号中的字段名称，例如：{price} < 20 和 {category} 任意 ['Beverages']。"
    },
    filterfield: {
      // [Auto-translated] "Select the operators users can apply when filtering by this field. Leave empty to offer all operators supported by the field type."
      operators: "选择用户在此字段筛选时可以应用的操作符。保持空，以提供该字段类型支持的所有操作符。"
    },
    matrixdropdowncolumn: {
      // "A column ID that is not visible to respondents."
      name: "受访者不可见的列 ID。",
      // "When enabled for a column, a respondent is required to provide a unique response for each question within this column."
      isUnique: "为列启用后，受访者需要为此列中的每个问题提供唯一的回答。",
      // "Sets the number of displayed lines in the input field. If the input takes up more lines, the scroll bar will appear."
      rows: "设置输入字段中显示的行数。如果输入占用更多行，则会出现滚动条。",
      // "Use the magic wand icon to set a conditional rule that determines column visibility."
      visibleIf: "使用魔杖图标设置确定列可见性的条件规则。",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the column."
      enableIf: "使用魔杖图标设置禁用列只读模式的条件规则。",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "使用魔杖图标设置条件规则，除非至少有一个嵌套问题有答案，否则该规则将阻止调查提交。",
      // "When selected, creates an individual column for each choice option."
      showInMultipleColumns: "选中后，为每个选项创建一个单独的列。",
      // [Auto-translated] "Arranges choice options in a multi-column layout. When set to 0, the options are displayed in a single line. When set to -1, the actual value is inherited from the \"Nested column count\" property of the parent matrix."
      colCount: "在多列布局中排列选择选项。设置为 0 时，选项将显示在一行中。当设置为 -1 时，实际值将继承自父矩阵的“嵌套列计数”属性。",
      // [Auto-translated] "Specifies how cells in this column appear when they are read-only. \"Read-Only\" displays the cells with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the matrix or survey (\"Read-Only\" by default)."
      readOnlyMode: "指定该列单元格在只读时的显示方式。“只读”显示单元格及其常规输入控件，但禁用编辑功能。“视图”以文本或其他非交互元素形式显示答案。“继承”使用矩阵或调查设置的模式（“默认为”唯读“）。"
    },
    slider: {
      // "The lowest number that users can select."
      min: "用户可以选择的最小数字。",
      // "The highest number that users can select."
      max: "用户可以选择的最大数字。",
      // "The interval between selectable scale values. For example, a step of 5 will allow users to select 0, 5, 10, etc."
      step: "可选刻度值之间的间隔。例如，步长 5 将允许用户选择 0、5、10 等。",
      // "The minimum distance between the slider thumbs a user can set."
      minRangeLength: "用户可以设置的滑块块之间的最小距离。",
      // "The maximum distance between the slider thumbs a user can set."
      maxRangeLength: "用户可以设置滑块滑块之间的最大距离。",
      // "Specifies how many scale labels to generate. A value of -1 means the number is calculated automatically based on the Min value and Max value."
      labelCount: "指定要生成的刻度标签数量。值 -1 表示该数字是根据 最小值 和 最大值 自动计算的。",
      // "Use `{0}` as a placeholder for the actual value."
      labelFormat: "使用 '{0}' 作为实际值的占位符。",
      // "Allows you to define custom labels at specific values and optionally assign corresponding text to them (e.g., 0 = \"Poor\", 100 = \"Excellent\")."
      customLabels: "允许您定义特定值的自定义标签，并可选择为其分配相应的文本（例如，0 = “差”，100 = “优秀”）。",
      // "Use `{0}` as a placeholder for the actual value."
      tooltipFormat: "使用 '{0}' 作为实际值的占位符。",
      // "Allows users to move one thumb past the other."
      allowSwap: "允许用户将一个滑块移过另一个滑块。",
      // [Auto-translated] "Displays a button that clears the selected slider value and sets it to undefined."
      allowClear: "显示一个按钮，用于清除选定的滑块值并将其设置为 undefined。",
      // "Defines the slider's minimum value dynamically using an expression. Supports basic calculations (e.g, `{q1_id} + {q2_id}`), Boolean logic (e.g., `{age} > 60`), and functions like `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, and more."
      minValueExpression: "使用表达式动态定义滑块的最小值。支持基本计算（例如 '{q1_id} + {q2_id}'）、布尔逻辑（例如 '{age} > 60'），以及 'iif（）'、'today（）'、'age（）'、'min（）'、'max（）'、'avg（）' 等函数。",
      // "Defines the slider's maximum value dynamically using an expression. Supports basic calculations (e.g, `{q1_id} + {q2_id}`), Boolean logic (e.g., `{age} > 60`), and functions like `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, and more."
      maxValueExpression: "使用表达式动态定义滑块的最大值。支持基本计算（例如 '{q1_id} + {q2_id}'）、布尔逻辑（例如 '{age} > 60'），以及 'iif（）'、'today（）'、'age（）'、'min（）'、'max（）'、'avg（）' 等函数。"
    },
    // [Auto-translated] "Makes this choice exclusive. When selected by a user, it will automatically deselect all other options in the question."
    isExclusive: "将此选择设为独占。当用户选择时，它将自动取消选择问题中的所有其他选项。",
    matrixcolumn: {
      // [Auto-translated] "Makes checkboxes in this column exclusive. When selected by a user, they will automatically deselect all other checkboxes in the same row."
      isExclusive: "使此列中的复选框独占。当用户选择时，他们将自动取消选中同一行中的所有其他复选框。"
    },
    // [Auto-translated] "Select if uppercase and lowercase letters in the regular expression must be treated as equivalent."
    caseInsensitive: "如果必须将正则表达式中的大写字母和小写字母视为等效字母，请选择此项。",
    // "Choose from: \"Static\" - sets a fixed width; \"Responsive\" - makes the survey occupy the full width of the screen; \"Auto\" - applies either of the two depending on the question types used."
    widthMode: "从以下选项中选择： “静态” - 设置固定宽度;“响应式” - 使调查占据屏幕的整个宽度;“自动” - 根据所使用的问题类型应用两者中的任何一个。",
    // [Auto-translated] "Assign a unique cookie value for your survey. The cookie will be set in a respondent's browser upon survey completion to prevent repetitive survey submissions."
    cookieName: "为您的调查分配一个唯一的 Cookie 值。调查完成后，Cookie 将在受访者的浏览器中设置，以防止重复提交调查。",
    // [Auto-translated] "Paste an image link (no size limits) or click the folder icon to browse a file from your computer (up to 64KB)."
    logo: "粘贴图像链接（无大小限制）或单击文件夹图标以浏览计算机中的文件（最大 64KB）。",
    // [Auto-translated] "Sets a logo width in CSS units (px, %, in, pt, etc.)."
    logoWidth: "以 CSS 单位（px、%、in、pt 等）设置徽标宽度。",
    // [Auto-translated] "Sets a logo height in CSS units (px, %, in, pt, etc.)."
    logoHeight: "以 CSS 单位（px、%、in、pt 等）设置徽标高度。",
    // "Choose from: \"None\" - image maintains its original size; \"Contain\" - image is resized to fit while maintaining its aspect ratio; \"Cover\" - image fills the entire box while maintaining its aspect ratio; \"Fill\" - image is stretched to fill the box without maintaining its aspect ratio."
    logoFit: "从以下选项中选择：“无” - 图像保持其原始大小;“包含” - 调整图像大小以适应其纵横比;“封面” - 图像填充整个框，同时保持其纵横比;“填充” - 拉伸图像以填充框，而不保持其纵横比。",
    // [Auto-translated] "Select if you want the survey to auto-advance to the next page once a respondent has answered all questions on the current page. This feature won't apply if the last question on the page is open-ended or allows multiple answers."
    autoAdvanceEnabled: "选择是否希望调查在受访者回答了当前页面上的所有问题后自动前进到下一页。如果页面上的最后一个问题是开放式的或允许多个答案，则此功能将不适用。",
    // [Auto-translated] "Select if you want the survey to complete automatically after a respondent answers all questions."
    autoAdvanceAllowComplete: "选择是否希望在受访者回答所有问题后自动完成调查。",
    // [Auto-translated] "Sets the visibility of navigation buttons on a page."
    showNavigationButtons: "设置页面上导航按钮的可见性。",
    // [Auto-translated] "Sets the location of navigation buttons on a page."
    navigationButtonsLocation: "设置页面上导航按钮的位置。",
    // [Auto-translated] "Enable the preview page with all or answered questions only."
    showPreviewBeforeComplete: "启用仅包含所有问题或已回答问题的预览页面。",
    // [Auto-translated] "Adds the preview page as the last step to the table of contents and to the progress bar of the \"Completed pages\" type."
    showPreviewInNavigation: "将预览页作为目录的最后一步添加到“已完成页面”类型的进度条中。",
    // "Applies to all questions within the survey. This setting can be overridden by title alignment rules at lower levels: panel, page, or question. A lower-level setting will override those on a higher level."
    questionTitleLocation: "适用于调查中的所有问题。此设置可以被较低级别的标题对齐规则覆盖：面板、页面或问题。较低级别的设置将覆盖较高级别的设置。",
    // [Auto-translated] "A symbol or a sequence of symbols indicating that an answer is required."
    requiredMark: "一个符号或一系列符号，表示需要答案。",
    // [Auto-translated] "Enter a number or letter with which you want to start numbering."
    questionStartIndex: "输入要开始编号的数字或字母。",
    // "Sets the location of an error message in relation to the question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box."
    questionErrorLocation: "设置与输入无效的问题相关的错误消息的位置。选择：“顶部” - 错误文本放置在问题框的顶部;“底部” - 错误文本放置在问题框的底部。",
    // [Auto-translated] "Select if you want the first input field on each page ready for text entry."
    autoFocusFirstQuestion: "选择是否希望每个页面上的第一个输入字段准备好进行文本输入。",
    // [Auto-translated] "Displays letters (A, B, C, ...) next to choices in Radio Button Group, Checkboxes, and Image Picker questions. Respondents can select choices by pressing the corresponding letter keys. You can override this setting for individual questions."
    choiceShortcutsEnabled: "在无线按钮组、复选框和图片选择器问题的选项旁边显示字母（A、B、C、等）。回答者可以通过按相应的字母键选择选项。你可以针对单个问题覆盖此设置。",
    checkboxbase: {
      // [Auto-translated] "Displays letters (A, B, C, ...) next to choices and lets respondents select them by pressing the corresponding letter keys. The \"Inherit\" option uses the survey-level setting."
      choiceShortcutsEnabled: "在选项旁显示字母（A、B、C、......），让受访者通过按相应的字母键选择。“继承”选项使用调查级别设置。"
    },
    // [Auto-translated] "Displays hints for available keyboard actions below questions. You can override this setting for individual questions."
    showKeyboardHints: "在问题下方显示可用键盘操作的提示。你可以针对单个问题覆盖此设置。",
    // "Keeps the original order of questions or randomizes them. The effect of this setting is only visible in the Preview tab."
    questionOrder: "保持问题的原始顺序或随机化问题。此设置的效果仅在“预览”选项卡中可见。",
    // [Auto-translated] "For text entry questions only."
    maxTextLength: "仅适用于文本输入问题。",
    // [Auto-translated] "For question comments only."
    maxCommentLength: "仅供问题评论。",
    // [Auto-translated] "Sets the number of displayed lines in text areas for question comments. If the input takes up more lines, the scroll bar appears."
    commentAreaRows: "设置问题注释在文本区域中显示的行数。如果输入占用更多行，则会出现滚动条。",
    // [Auto-translated] "Select if you want question comments and Long Text questions to auto-grow in height based on the entered text length."
    autoGrowComment: "选择是否希望问题注释和长文本问题根据输入的文本长度自动增加高度。",
    // [Auto-translated] "For question comments and Long Text questions only."
    allowResizeComment: "仅适用于问题评论和长文本问题。",
    // [Auto-translated] "Custom variables serve as intermediate or auxiliary variables used in form calculations. They take respondent inputs as source values. Each custom variable has a unique name and an expression it's based on."
    calculatedValues: "自定义变量用作表单计算中使用的中间变量或辅助变量。他们将受访者的输入作为源值。每个自定义变量都有一个唯一的名称和它所基于的表达式。",
    // [Auto-translated] "Select if you wish the calculated value of the expression to be saved along with survey results."
    includeIntoResult: "选择是否希望将表达式的计算值与调查结果一起保存。",
    // [Auto-translated] "When selected, the value stays empty until the respondent completes the survey. Leave this setting off if the value needs to update as answers change, or if a condition, trigger, or other expression uses it during the survey."
    calculateOnComplete: "选中后，值保持空，直到受访者完成调查。如果值需要随着回答变化而更新，或者在调查中条件、触发器或其他表达式使用该值，请关闭此设置。",
    // "A trigger is an event or condition that is based on an expression. Once the expression is evaluated to \"true\", a trigger sets off an action. Such an action can optionally have a target question it affects."
    triggers: "触发器是基于表达式的事件或条件。一旦表达式被计算为“true”，触发器就会触发一个操作。这样的操作可以选择性地影响它的目标问题。",
    // [Auto-translated] "Choose whether or not to clear values for questions hidden by conditional logic and when to do it."
    clearInvisibleValues: "选择是否清除条件逻辑隐藏的问题的值以及何时清除。",
    // "Choose from: \"On lost focus\" - the value is updated when the input field loses focus; \"While typing\" - the value is updated in real-time, as users are typing."
    textUpdateMode: "从中选择：“失焦时” - 当输入字段失去焦点时，该值会更新;“键入时” - 当用户键入时，该值会实时更新。",
    // [Auto-translated] "The left value serves as a column ID used in conditional rules, the right value is displayed to respondents."
    columns: "左边的值用作条件规则中使用的列 ID，右边的值显示给受访者。",
    // "The left value serves as a row ID used in conditional rules, the right value is displayed to respondents."
    rows: "左边的值用作条件规则中使用的行 ID，右边的值显示给受访者。",
    // [Auto-translated] "Accepts CSS values (px, %, in, pt, etc.)."
    columnMinWidth: "接受 CSS 值（px、%、in、pt 等）。",
    // [Auto-translated] "Accepts CSS values (px, %, in, pt, etc.)."
    rowTitleWidth: "接受 CSS 值（px、%、in、pt 等）。",
    // [Auto-translated] "Visible only if at least one column displays total values set with \"Aggregation method\" or \"Total value expression\"."
    totalText: "仅当至少一列显示使用“聚合方法”或“总值表���式���设置的总计值时才可见。",
    // "Sets the location of an error message in relation to a cell with invalid input. The \"Inherit\" option applies the setting from the \"Error message alignment\" property."
    cellErrorLocation: "设置与输入无效的单元格相关的错误消息的位置。“继承”选项应用“错误消息对齐”属性中的设置。",
    // "Sets the location of error messages for questions nested in detail sections. The \"Inherit\" option applies the setting from the \"Error message alignment\" property."
    detailErrorLocation: "设置嵌套在详细信息部分中的问题的错误消息的位置。“Inherit” 选项应用“Error message alignment” 属性中的设置。",
    // "When the \"Prevent duplicate responses\" property is enabled, a respondent attempting to submit a duplicate entry will receive the following error message."
    keyDuplicationError: "启用“防止重复响应”属性后，尝试提交重复条目的受访者将收到以下错误消息。",
    matrixdropdown: {
      // [Auto-translated] "When the \"Prevent duplicate responses\" property is enabled for a matrix column, a respondent attempting to submit a duplicate entry will receive the following error message."
      keyDuplicationError: "当为矩阵列启用“防止重复响应”属性时，尝试提交重复条目的受访者将收到以下错误消息。"
    },
    // [Auto-translated] "Allows you to calculate total values based on an expression. The expression can include basic calculations (`{q1_id} + {q2_id}`), Boolean expressions (`{age} > 60`) and functions ('iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc.)."
    totalExpression: "允许您根据表达式计算总值。表达式可以包括基本计算 （'{q1_id} + {q2_id}'）、布尔表达式 （'{age} > 60'） 和函数 （'iif（）'、'today（）'、'age（）'、'min（）'、'max（）'、'avg（）' 等）。",
    // "Reference a column ID to require a user to provide a unique response for each question within the specified column."
    keyName: "如果指定的列包含相同的值，则调查将引发“非唯一键值”错误。",
    // "Type a subtitle."
    description: "键入副标题。",
    // [Auto-translated] "Choose a language to begin creating your survey. To add a translation, switch to a new language and translate the original text here or in the Translations tab."
    locale: "选择一种语言以开始创建调查。要添加翻译，请切换到新语言，然后在此处或“翻译”选项卡中翻译原始文本。",
    // "Sets the location of a detail section in relation to a row. Choose from: \"None\" - no detail section is added; \"Under the row\" - a detail section is placed under each row of the matrix; \"Under the row, display one detail section only\" - a detail section is displayed under a single row only, the remaining sections are collapsed."
    detailPanelMode: "设置详细信息部分相对于行的位置。从中选择：“无” - 不添加扩展;“Under the row” - 矩阵的每一行下都放置一个行扩展;“在行下，仅显示一行扩展” - 仅在单行下显示扩展，其余行展开将折叠。",
    // "Choose from: \"None\" - image maintains its original size; \"Contain\" - image is resized to fit while maintaining its aspect ratio; \"Cover\" - image fills the entire box while maintaining its aspect ratio; \"Fill\" - image is stretched to fill the box without maintaining its aspect ratio."
    imageFit: "从以下选项中选择：“无” - 图像保持其原始大小;“包含” - 调整图像大小以适应其纵横比;“封面” - 图像填充整个框，同时保持其纵横比;“填充” - 拉伸图像以填充框，而不保持其纵横比。",
    // "The \"Inherit\" option applies a survey-level setting (\"Disabled\" by default)."
    autoGrow: "在输入数据时逐渐增加输入字段的高度。覆盖“输入字段高度（以行为单位）”设置。",
    // [Auto-translated] "The \"Inherit\" option applies a survey-level setting (\"Enabled\" by default)."
    allowResize: "“继承”选项应用调查级别设置（默认为“启用”）。",
    // [Auto-translated] "A time interval in seconds after which the survey auto-advances to the \"Thank You\" page. When set to 0, counts the time spent on the survey."
    timeLimit: "调查自动前进到“谢谢”页面的时间间隔（以秒为单位）。设置为 0 时，计算在调查上花费的时间。",
    // [Auto-translated] "A time interval in seconds after which the survey auto-advances to the next page. Hides the \"Previous\" navigation button. When set to 0, counts the time spent on the current page."
    timeLimitPerPage: "调查自动前进到下一页的时间间隔（以秒为单位）。隐藏“上一个”导航按钮。设置为 0 时，计算在当前页面上花费的时间。",
    // [Auto-translated] "Enable this option to trigger validation when a user focuses on an empty input field and then leaves it without making any changes."
    validateVisitedEmptyFields: "启用此选项可在用户将焦点放在空输入字段上，然后离开该字段而不进行任何更改时触发验证。",
    page: {
      // "A page ID that is not visible to respondents."
      name: "受访者不可见的页面 ID。",
      // "Type a page subtitle."
      description: "键入页面副标题。",
      // "A caption displayed on a navigation button in the progress bar or table of contents (TOC). If you leave this field empty, the navigation button will use the page title or page name. To enable the progress bar or TOC, go to \"Survey\" → \"Navigation\"."
      navigationTitle: "显示在进度条或目录 （TOC） 中的导航按钮上的说明。如果将此字段留空，则导航按钮将使用页面标题或页面名称。要启用进度条或 TOC，请转到“调查”→“导航”。",
      // "A time interval in seconds after which the survey auto-advances to the next page. Hides the \"Previous\" navigation button. When set to 0, counts the time spent on the current page."
      timeLimit: "以秒为单位的时间间隔，在此时间间隔之后，调查将自动前进到下一页。",
      // "Use the magic wand icon to set a conditional rule that determines page visibility."
      visibleIf: "使用魔杖图标设置确定页面可见性的条件规则。",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the page."
      enableIf: "使用魔杖图标设置禁用页面只读模式的条件规则。",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "使用魔杖图标设置条件规则，除非至少有一个嵌套问题有答案，否则该规则将阻止调查提交。",
      // "Applies to all questions within this page. When set to \"Hidden\", it also hides question descriptions. If you want to override this setting, define title alignment rules for individual questions or panels. The \"Inherit\" option applies the survey-level setting (\"Top\" by default)."
      questionTitleLocation: "适用于本页中的所有问题。如果要覆盖此设置，请为单个问题或面板定义标题对齐规则。“继承”选项将应用调查级别设置（默认为“顶部”）。",
      // [Auto-translated] "Sets consistent width for question titles when they are aligned to the left of their question boxes. Accepts CSS values (px, %, in, pt, etc.)."
      questionTitleWidth: "当问题标题与问题框左侧对齐时，为问题标题设置一致的宽度。接受 CSS 值（px、%、in、pt 等）。",
      // "Sets the location of an error message in relation to the question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box. The \"Inherit\" option applies the survey-level setting (\"Top\" by default)."
      questionErrorLocation: "设置与输入无效的问题相关的错误消息的位置。选择：“顶部” - 错误文本放置在问题框的顶部;“底部” - 错误文本放置在问题框的底部。“继承”选项将应用调查级别设置（默认为“顶部”）。",
      // "Keeps the original order of questions or randomizes them. The \"Inherit\" option applies the survey-level setting (\"Original\" by default). The effect of this setting is only visible in the Preview tab."
      questionOrder: "保持问题的原始顺序或随机化问题。“继承”选项应用调查级别设置（默认为“原始”）。此设置的效果仅在“预览”选项卡中可见。",
      // "Sets the visibility of navigation buttons on the page. The \"Inherit\" option applies the survey-level setting, which defaults to \"Visible\"."
      showNavigationButtons: "设置导航按钮在页面上的可见性。“继承”选项应用调查级别设置，默认为“可见”。",
      // [Auto-translated] "This table lets you configure each grid column on the page. It automatically sets the width percentage for each column based on the maximum number of elements in a row. To customize the grid layout, manually adjust these values and define the title width for all questions in each column."
      gridLayoutColumns: "此表允许您配置页面上的每个网格列。它根据行中的最大元素数自动设置每列的宽度百分比。要自定义网格布局，请手动调整这些值并定义每列中所有问题的标题宽度。",
      // [Auto-translated] "Specifies how questions on this page appear when they are read-only. \"Read-Only\" displays the questions with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the survey (\"Read-Only\" by default)."
      readOnlyMode: "指定本页问题在只读时的显示方式。“只读”显示问题及其常用输入控件，但禁用编辑功能。“查看”以文本或其他非交互元素显示答案。“继承”使用调查设置的模式（“默认为”仅读“）。"
    },
    // [Auto-translated] "Sets the location of a timer on a page."
    timerLocation: "设置计时器在页面上的位置。",
    // "Choose from: \"Locked\" - users cannot expand or collapse entries; \"Collapse all\" - all entries start in a collapsed state; \"Expand all\" - all entries start in an expanded state; \"First expanded\" - only the first entry is initially expanded. Applies if \"Entry display mode\" is set to \"List\" and the \"Entry title pattern\" property is specified."
    panelsState: "从以下选项中选择：“锁定” - 用户无法展开或折叠面板;“全部折叠” - 所有面板都以折叠状态启动;“全部展开” - 所有面板都以展开状态启动;“首先展开” - 最初只有第一个面板被展开。",
    // [Auto-translated] "Enter a shared property name within the array of objects that contains the image or video file URLs you want to display in the choice list."
    imageLinkName: "在对象数组中输入共享属性名称，该数组包含要在选项列表中显示的图像或视频文件 URL。",
    // "The left value serves as an item ID used in conditional rules, the right value is displayed to respondents."
    choices: "左边的值用作条件规则中使用的项目 ID，右边的值显示给受访者。",
    // [Auto-translated] "Type a user-friendly title to display."
    title: "键入要显示的用户友好标题。",
    // [Auto-translated] "Ensures that users won't complete the survey until files are uploaded."
    waitForUpload: "确保用户在上传文件之前不会完成调查。",
    // [Auto-translated] "Accepts CSS values (px, %, in, pt, etc.)."
    minWidth: "接受 CSS 值（px、%、in、pt 等）。",
    // [Auto-translated] "Accepts CSS values (px, %, in, pt, etc.)."
    maxWidth: "接受 CSS 值（px、%、in、pt 等）。",
    // "Accepts CSS values (px, %, in, pt, etc.)."
    width: "接受 CSS 值（px、%、in、pt 等）。",
    // [Auto-translated] "A join identifier is a custom key that you can assign to several questions to link them together and sync their values. These values will be merged into a single array or object and stored in survey results using the key as the property name."
    valueName: "联接标识符是一个自定义键，您可以将其分配给多个问题以将它们链接在一起并同步其值。这些值将合并到单个数组或对象中，并使用键作为属性名称存储在测量结果中。",
    // [Auto-translated] "A value displayed in HTML questions and in the dynamic titles and descriptions of survey elements when the question value is empty."
    defaultDisplayValue: "当问题值为空时，显示在 HTML 问题以及调查元素的动态标题和描述中的值。",
    // [Auto-translated] "In single- and multiple-selection question types, each choice option has an ID and display value. When selected, this setting shows a display value instead of an ID value in HTML questions and dynamic titles and descriptions of survey elements."
    useDisplayValuesInDynamicTexts: "在单选题和多选题类型中，每个选项都有一个 ID 和显示值。选中此设置后，将在 HTML 问题以及调查元素的动态标题和描述中显示显示值，而不是 ID 值。",
    // "Choose whether or not to clear question values hidden by conditional logic and when to do it. The \"Inherit\" option applies the survey-level setting (\"Upon survey completion\" by default)."
    clearIfInvisible: "选择是否清除条件逻辑隐藏的问题值以及何时清除。“继承”选项应用调查级别设置（默认为“完成调查后”）。",
    // "Choose from: \"All\" - copies all choice options from the selected question; \"Selected\" - dynamically copies only selected choice options; \"Unselected\" - dynamically copies only unselected choice options. The \"None\" and \"Other\" options are copied by default if enabled in the source question."
    choicesFromQuestionMode: "从以下选项中选择：“全部” - 复制所选问题中的所有选项;“Selected” - 仅动态复制选定的选项选项;“未选择” - 仅动态复制未选择的选项。默认情况下，如果在源问题中启用了“无”和“其他”选项，则会复制该选项。",
    // [Auto-translated] "In single- and multiple-selection question types, each choice option has an ID and display value. This setting specifies which matrix column or panel question should provide the IDs."
    choiceValuesFromQuestion: "在单选和多选问题类型中，每个选项都有一个 ID 和显示值。此设置指定哪个矩阵、列或面板问题应提供 ID。",
    // [Auto-translated] "In single- and multiple-selection question types, each choice option has an ID and display value. This setting specifies which matrix column or panel question should provide the display texts."
    choiceTextsFromQuestion: "在单选和多选问题类型中，每个选项都有一个 ID 和显示值。此设置指定哪个矩阵列或面板问题应提供显示文本。",
    // [Auto-translated] "Select to let respondents add their own choices if the desired option isn't available in the dropdown. Custom choices will only be stored temporarily for the duration of the current browser session."
    allowCustomChoices: "如果下拉列表中没有所需的选项，则选择以允许受访者添加自己的选择。自定义选项将仅在当前浏览器会话期间临时存储。",
    // [Auto-translated] "When selected, users can include additional input in a separate comment box."
    showOtherItem: "选中后，用户可以在单独的注释框中包含其他输入。",
    // "Displays each special choice option (\"None\", \"Other\", \"Select All\") on a new line, even when using a multiple-column layout."
    separateSpecialChoices: "在新行上显示每个特殊选项（“无”、“其他”、“全选”），即使使用多列布局也是如此。",
    // [Auto-translated] "Specify the location within the service dataset where the target array of objects is located. Leave empty if the URL already points to the array."
    path: "指定服务数据集中目标对象数组所在的位置。如果 URL 已指向数组，则留空。",
    choicesbyurl: {
      // "Enter a uniform property name within the array of objects whose value will be stored as a response in survey results."
      valueName: " "
    },
    // [Auto-translated] "Enter a uniform property name within the array of objects that contains the values you want to display in the choice list."
    titleName: "在对象数组中输入一个统一的属性名称，该数组包含要在选项列表中显示的值。",
    // [Auto-translated] "Select to allow the service to return an empty response or array."
    allowEmptyResponse: "选择此选项可允许服务返回空响应或数组。",
    // [Auto-translated] "Use the magic wand icon to set a conditional rule that determines the visibility of all choice options."
    choicesVisibleIf: "使用魔杖图标设置条件规则，以确定所有选项的可见性。",
    // [Auto-translated] "The left value serves as an item ID used in conditional rules, the right value is displayed to respondents."
    rateValues: "左边的值用作条件规则中使用的项目 ID，右边的值显示给受访者。",
    rating: {
      // "\"Auto\" selects between the \"Buttons\" and \"Dropdown\" modes based on the available width. When the width is insufficient to display buttons, the question displays a dropdown."
      displayMode: "“自动”根据可用宽度在“按钮”和“下拉”模式之间进行选择。当宽度不足以显示按钮时，问题将显示一个下拉列表。"
    },
    // [Auto-translated] "Allows you to connect questions that produce results in different formats. When such questions are linked together using a join identifier, this shared property stores selected question values."
    valuePropertyName: "允许您连接以不同格式生成结果的问题。当使用联接标识符将此类问题链接在一起时，此共享属性将存储选定的问题值。",
    // [Auto-translated] "Select if you want to update the drop-down menu contents to match the search query that a user is typing in the input field."
    searchEnabled: "选择是否要更新下拉菜单内容以匹配用户在输入字段中键入的搜索查询。",
    // [Auto-translated] "A value to save in survey results when respondents give a positive answer."
    valueTrue: "当受访者给出肯定答案时保存在调查结果中的值。",
    // [Auto-translated] "A value to save in survey results when respondents give a negative answer."
    valueFalse: "当受访者给出否定答案时保存在调查结果中的值。",
    // [Auto-translated] "It's not recommended that you disable this option as it overrides the Preview image and makes it hard for a user to understand whether the files have been uploaded."
    showPreview: "不建议禁用此选项，因为它会覆盖预览图像，并使用户难以了解文件是否已上传。",
    // [Auto-translated] "Adds a dropdown to each ranked choice to set its position without dragging."
    rankDropdownEnabled: "为每个排名选项添加下拉菜单，可在不拖动的情况下设置其位置。",
    // [Auto-translated] "Enable to rank only selected choices. Users will drag selected items from the choice list to order them within the ranking area."
    selectToRankEnabled: "启用此选项可仅对选定的选项进行排名。用户将从选项列表中拖动所选项目，以在排名区域内对它们进行排序。",
    // [Auto-translated] "Enter a list of choices that will be suggested to the respondent during input."
    dataList: "输入将在输入期间向受访者建议的选项列表。",
    // [Auto-translated] "The setting only resizes the input fields and doesn't affect the width of the question box."
    inputSize: "该设置仅调整输入字段的大小，不会影响问题框的宽度。",
    // [Auto-translated] "Sets consistent width for all item labels. Accepts CSS values (px, %, in, pt, etc.)."
    itemTitleWidth: "为所有项目标签设置一致的宽度。接受 CSS 值（px、%、in、pt 等）。",
    // "Select how to align input value within the field. The default setting \"Auto\" aligns the input value to the right if currency or numeric masking is applied and to the left if not."
    inputTextAlignment: "选择如何在字段中对齐输入值。默认设置 “Auto” 如果应用了货币或数字掩码，则将输入值向右对齐，如果未应用，则向左对齐。",
    // [Auto-translated] "Serves as a substitute when the image cannot be displayed on a user's device and for accessibility purposes."
    altText: "当图像无法在用户设备上显示时，出于辅助功能的目的，可作为替代。",
    // "Defines the color of the selected emoji when the Rating icon type is set to \"Smileys\". Choose between: \"Default\" - the selected emoji appears in default survey color; \"Scale\" - the selected emoji inherits color from the rating scale."
    rateColorMode: "定义当评级图标类型设置为“笑脸”时所选表情符号的颜色。选择：“默认” - 所选表情符号以默认调查颜色显示;“比例” - 所选的表情符号继承了评分量表的颜色。",
    expression: {
      // "An expression ID that is not visible to respondents."
      name: "受访者不可见的表达式 ID。",
      // "Type an expression subtitle."
      description: "键入表达式副标题。",
      // "An expression can include basic calculations (`{q1_id} + {q2_id}`), conditions (`{age} > 60`), and functions ('iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc.)."
      expression: "表达式可以包括基本计算 （'{q1_id} + {q2_id}'）、条件 （'{age} > 60'） 和函数 （'iif（）'、'today（）'、'age（）'、'min（）'、'max（）'、'avg（）' 等）。"
    },
    // "Select to store the \"Other\" option value as a separate property in survey results."
    storeOthersAsComment: "选择此选项可将“其他”选项值作为单独的属性存储在调查结果中。",
    // [Auto-translated] "Use {0} as a placeholder for the actual value."
    format: "使用 {0} 作为实际值的占位符。",
    // [Auto-translated] "Select \"Custom\" to add your own file extensions on top of the predefined categories."
    acceptedCategories: "选择“自定义”，在预设类别顶部添加你自己的文件扩展名。",
    // [Auto-translated] "Enter file extensions separated by commas (e.g., .csv, .xml)."
    acceptedTypes: "输入用逗号分隔的文件扩展名（例如，.csv，.xml）。",
    // [Auto-translated] "Arranges choice options in a multi-column layout. When set to 0, the options are displayed in a single line. Applies only to columns with \"Cell input type\" set to Radio Button Group or Checkboxes."
    columnColCount: "在多列布局中排列选择选项。设置为 0 时，选项将显示在一行中。仅适用于将“单元格输入类型”设置为单选按钮组或复选框的列。",
    // [Auto-translated] "Select the data type that the user's browser can retrieve. This data is sourced either from past values entered by the user or from pre-configured values if any have been saved by the user for autocompletion."
    autocomplete: "选择用户浏览器可以检索的数据类型。此数据来自用户输入的过去值或预配置值（如果用户已保存用于自动完成）。",
    // "Applies when \"File source type\" is \"Local file\" or when camera is unavailable"
    filePlaceholder: "当“源类型”为“本地文件”或相机不可用时适用",
    // "Applies when \"File source type\" is \"Camera\"."
    photoPlaceholder: "当“源类型”为“相机”时适用。",
    // "Applies when \"File source type\" is \"Local file or camera\"."
    fileOrPhotoPlaceholder: "当“源类型”为“本地文件或相机”时适用。",
    // "Arranges choice options in a multi-column layout. When set to 0, the options are displayed in a single line."
    colCount: "在多列布局中排列选项。当设置为 0 时，选项将显示在一行中。",
    multipletext: {
      // [Auto-translated] "Arranges text boxes in a multi-column layout."
      colCount: "以多列布局排列文本框。"
    },
    masksettings: {
      // "Select if you want to store the question value with an applied mask in survey results."
      saveMaskedValue: "选择是否要在调查结果中存储带有应用掩码的问题值。"
    },
    regionalformat: {
      // [Auto-translated] "A region whose formats apply to date-time, numeric, and currency input masks. If not specified, the survey language is used."
      locale: "该区域的格式适用于日期时间、数字和货币输入掩码。如未指定，则使用调查语言。",
      // [Auto-translated] "Overrides the region's date format used in input masks. The pattern can contain separator characters and the following placeholders:<br>`m` - Month number.<br>`mm` - Month number, with a leading zero for single-digit values.<br>`d` - Day of the month.<br>`dd` - Day of the month, with a leading zero for single-digit values.<br>`yy` - The last two digits of the year.<br>`yyyy` - Four-digit year."
      datePattern: "覆盖输入掩码中使用的区域日期格式。模式可包含分隔符和以下占位符：<br>'m' - 月份编号。<br>'mm' - 月份数字，个位数值前置零。<br>'d' - 月份日期。<br>'dd' - 月份日期，个位数值前置零。<br>'yy' - 年份的最后两位数字。<br>'yyyy' - 四位数年份。",
      // [Auto-translated] "Overrides the region's time format used in input masks. The pattern can contain separator characters and the following placeholders:<br>`H` - Hours in 24-hour format.<br>`HH` - Hours in 24-hour format, with a leading zero for single-digit values.<br>`h` - Hours in 12-hour format.<br>`hh` - Hours in 12-hour format, with a leading zero for single-digit values.<br>`MM` - Minutes.<br>`ss` - Seconds.<br>`TT` - 12-hour clock period in uppercase (AM/PM).<br>`tt` - 12-hour clock period in lowercase (am/pm)."
      timePattern: "覆盖输入掩码中使用的区域时间格式。模式可包含分隔符和以下占位符：<br>'H' - 24小时制的小时。<br>'HH' - 24小时制小时，个位数值前置零。<br>'h' - 12小时制小时。<br>'hh' - 12小时制小时，个位数值前置零。<br>'MM' - 分钟。<br>'ss' - 秒。<br>'TT' - 大写12小时制（AM/PM）。<br>'TT' - 12小时制（小写）时钟（am/pm）。",
      // [Auto-translated] "Overrides the symbol the region uses to separate the fractional part from the integer part of a displayed number in input masks."
      decimalSeparator: "覆盖该区域用于在输入掩码中区分分数部分与整数部分的符号。",
      // [Auto-translated] "Overrides the symbol the region uses to separate the digits of a large number into groups of three in input masks."
      thousandsSeparator: "覆盖该区域用于将大量数字数字分成三组的符号，在输入掩码中。",
      // [Auto-translated] "Overrides the region's currency symbol or code used in input masks."
      currencySymbol: "覆盖输入掩码中使用的区域货币符号或代码。",
      // [Auto-translated] "Overrides the region's currency pattern used in input masks. The pattern can contain the following placeholders:<br>`@` - Currency symbol or code.<br>`#` - Number.<br>`-` - Position of the minus sign in negative values (if omitted, the minus sign is placed at the beginning)."
      currencyPattern: "覆盖输入掩码中使用的区域货币模式。模式可以包含以下占位符：<br>'@' - 货币符号或代码。<br>'#' - 数字。<br>'-' - 负号的位置（如果省略，负号置于开头）。"
    },
    patternmask: {
      // "The pattern can contain string literals and the following placeholders: `9` - for a digit; `a` - for an upper- or lower-case letter; `#` - for a digit or an upper- or lower-case letter. Use backslash `\\` to escape a character."
      pattern: "该模式可以包含字符串文字和以下占位符： '9' - 表示数字;“a” - 表示大写或小写字母;'#' - 表示数字或大写或小写字母。使用反斜杠“\\”转义字符。"
    },
    datetimemask: {
      // "The pattern can contain separator characters and the following placeholders:<br>`m` - Month number.<br>`mm` - Month number, with leading zero for single-digit values.<br>`d` - Day of the month.<br>`dd` - Day of the month, with leading zero for single-digit values.<br>`yy` - The last two digits of the year.<br>`yyyy` - Four-digit year.<br>`H` - Hours in 24-hour format.<br>`HH` - Hours in 24-hour format, with leading zero for single-digit values.<br>`h` - Hours in 12-hour format.<br>`hh` - Hours in 12-hour format, with leading zero for single-digit values.<br>`MM` - Minutes.<br>`ss` - Seconds.<br>`TT` - 12-hour clock period in upper case (AM/PM).<br>`tt` - 12-hour clock period in lower case (am/pm)."
      pattern: "模式可以包含分隔符和以下占位符：“<br>m”- 月份编号。<br>'mm' - 月份编号，前导零表示个位数值。<br>'d' - 月份中的某一天。<br>'dd' - 月份的某一天，个位数值的前导为零。<br>'yy' - 年份的最后两位数字。<br>'yyyy' - 四位数年份。<br>“H” - 24 小时制的小时数。<br>“HH” - 24 小时制的小时数，个位数值的前导为零。<br>'h' - 以 12 小时为制的小时数。<br>'hh' - 12 小时制的小时数，个位数值的前导为零。<br>'MM' - 分钟。<br>'ss' - 秒。<br>“TT” - 大写 （AM/PM） 的 12 小时制周期。<br>'tt' - 小写 （am/pm） 的 12 小时制周期。"
    },
    numericmask: {
      // "A symbol used to separate the fractional part from the integer part of a displayed number."
      decimalSeparator: "用于将显示数字的小数部分与整数部分分开的符号。",
      // "A symbol used to separate the digits of a large number into groups of three."
      thousandsSeparator: "用于将大数的数字分成三组的符号。",
      // "Limits how many digits to retain after the decimal point for a displayed number."
      precision: "限制显示数字的小数点后要保留的位数。",
      // [Auto-translated] "Displays trailing zeros in the fractional part up to the specified precision. For example, with a precision of 2, an input value of 1.2 is displayed as 1.20."
      showTrailingZeros: "在分数部分显示尾部零，直到指定精度。例如，当精度为2时，输入值1.2会显示为1.20。"
    },
    currencymask: {
      // [Auto-translated] "A currency symbol or code displayed with the value. The region's symbol is used by default. Clear this property to display no symbol."
      currencySymbol: "一个货币符号或代码，显示为该数值。默认使用该区域的符号。清除该属性以显示任何符号。",
      // [Auto-translated] "Specifies the positions of the number, currency symbol, and minus sign. The pattern can contain the following placeholders:<br>`@` - Currency symbol or code.<br>`#` - Number.<br>`-` - Position of the minus sign in negative values (if omitted, the minus sign is placed at the beginning)."
      currencyPattern: "指定数字、货币符号和负号的位置。该模式可以包含以下占位符：<br>'@' - 货币符号或代码。<br>'#' - 数字。<br>'-' - 负号在负值中的位置（如果省略，负号放在开头）。"
    },
    theme: {
      // "This setting applies only to questions outside of a panel."
      isPanelless: "此设置仅适用于面板之外的问题。",
      // "Sets a supplementary color that highlights key survey elements."
      primaryColor: "设置一种补充颜色，用于突出显示关键调查元素。",
      // "Adjusts the transparency of panels and question boxes relative to the survey background."
      panelBackgroundTransparency: "调整面板和问题框相对于调查背景的透明度。",
      // "Adjusts the transparency of input elements relative to the survey background."
      questionBackgroundTransparency: "调整输入元素相对于调查背景的透明度。",
      // "Sets the corner radius for all rectangular elements. Enable the Advanced Mode if you want to set individual corner radius values for input elements or panels and question boxes."
      cornerRadius: "设置所有矩形元素的圆角半径。如果要为输入元素或面板和问题框设置单独的角半径值，请启用高级模式。",
      // [Auto-translated] "Sets the main background color of the survey."
      "--sjs2-color-utility-surface-survey": "设定调查的主要背景色。"
    },
    header: {
      // "The \"Same as container\" option auto-adjusts the header content area width to fit into the HTML element the survey is placed in."
      inheritWidthFrom: "“与容器相同”选项会自动调整标题内容区域的宽度，以适应放置调查的 HTML 元素。",
      // [Auto-translated] "The width of the header area that contains the survey title and description, measured in pixels."
      textAreaWidth: "包含调查标题和描述的标题区域的宽度，以像素为单位。",
      // [Auto-translated] "When enabled, the top of the survey overlays the bottom of the header."
      overlapEnabled: "启用后，调查的顶部将覆盖页眉的底部。",
      // [Auto-translated] "When set to 0, the height is calculated automatically to accommodate the header's content."
      mobileHeight: "设置为 0 时，将自动计算高度以适应标题的内容。"
    },
    // "The \"Same as container\" option auto-adjusts the progress bar area width to fit into the HTML element the survey is placed in."
    progressBarInheritWidthFrom: "“与容器相同”选项会自动调整进度条区域的宽度，以适应放置调查的 HTML 元素。",
    // [Auto-translated] "Used when the 'Survey layout' is set to 'Single input field per page'. In this layout, the matrix is split so that each input field appears on a separate page. Use the {rowIndex} placeholder to insert auto numbering, {rowTitle} or {rowName} to reference the row's title or ID, and {row.columnid} to include the value of a specific matrix column."
    singleInputTitleTemplate: "当“调查布局”设置为“每页单个输入字段”时使用。在此布局中，矩阵被拆分，以便每个输入字段都显示在单独的页面上。使用 {rowIndex} 占位符插入自动编号，使用 {rowTitle} 或 {rowName} 引用行的标题或 ID，使用 {row.columnid} 包含特定矩阵列的值。"
  },
  // Properties
  p: {
    title: {
      // "title"
      name: "标题",
      // "Leave it empty, if it is the same as 'Name'"
      title: "如果与名字相同，请设置为空值"
    },
    // [Auto-translated] "Allow multiple selection"
    multiSelect: "允许多项选择",
    // [Auto-translated] "Show image and video captions"
    showLabel: "显示图像和视频字幕",
    // [Auto-translated] "Swap the order of Yes and No"
    swapOrder: "交换“是”和“否”的顺序",
    // [Auto-translated] "Value"
    value: "价值",
    // [Auto-translated] "Tab alignment"
    tabAlign: "制表符对齐方式",
    // [Auto-translated] "File source type"
    sourceType: "文件源类型",
    // [Auto-translated] "Default camera"
    cameraFacingMode: "默认相机",
    // [Auto-translated] "Fit to container"
    fitToContainer: "适合容器",
    // [Auto-translated] "Set value expression"
    setValueExpression: "设置值表达式",
    // "Description"
    description: "说明", // Auto-generated string
    // [Auto-translated] "Logo fit"
    logoFit: "徽标合身",
    // [Auto-translated] "Pages"
    pages: "页面", // Auto-generated string
    // [Auto-translated] "Questions"
    questions: "问题", // Auto-generated string
    // "Triggers"
    triggers: "触发器",
    // [Auto-translated] "Custom variables"
    calculatedValues: "自定义变量",
    // [Auto-translated] "Survey id"
    surveyId: "调查编号", // Auto-generated string
    // [Auto-translated] "Survey post id"
    surveyPostId: "调查帖子编号", // Auto-generated string
    // [Auto-translated] "Survey show data saving"
    surveyShowDataSaving: "调查显示数据保存", // Auto-generated string
    // [Auto-translated] "Question description alignment"
    questionDescriptionLocation: "问题描述对齐",
    // [Auto-translated] "Progress bar type"
    progressBarType: "进度条类型", // Auto-generated string
    // [Auto-translated] "Show table of contents (TOC)"
    showTOC: "显示目录 （TOC）",
    // [Auto-translated] "TOC alignment"
    tocLocation: "目录对齐",
    // [Auto-translated] "Question title pattern"
    questionTitlePattern: "问题标题模式", // Auto-generated string
    // [Auto-translated] "Survey width mode"
    widthMode: "测量宽度模式",
    // [Auto-translated] "Show brand info"
    showBrandInfo: "显示品牌信息", // Auto-generated string
    // [Auto-translated] "Use display values in dynamic texts"
    useDisplayValuesInDynamicTexts: "在动态文本中使用显示值",
    // "Visible if"
    visibleIf: "条件可见", // Auto-generated string
    // [Auto-translated] "Default value expression"
    defaultValueExpression: "默认值表达式",
    // "Required if"
    requiredIf: "是否必选", // Auto-generated string
    // [Auto-translated] "Reset value if"
    resetValueIf: "如果出现以下情况，则重置值",
    // [Auto-translated] "Set value if"
    setValueIf: "设置值，如果",
    // "Validation rules"
    validators: "有效性",
    // [Auto-translated] "Bindings"
    bindings: "绑定", // Auto-generated string
    // [Auto-translated] "Render as"
    renderAs: "渲染为", // Auto-generated string
    // [Auto-translated] "Attach original items"
    attachData: "附加原始项目", // Auto-generated string
    // "Choices"
    choices: "选项",
    // "Choices by url"
    choicesByUrl: "Url选项", // Auto-generated string
    // "Currency"
    currency: "货币", // Auto-generated string
    // [Auto-translated] "Cell hint"
    cellHint: "单元格提示", // Auto-generated string
    // [Auto-translated] "Total maximum fraction digits"
    totalMaximumFractionDigits: "最大小数位数总数", // Auto-generated string
    // [Auto-translated] "Total minimum fraction digits"
    totalMinimumFractionDigits: "最小小数位数总数", // Auto-generated string
    // "Columns"
    columns: "columns", // Auto-generated string
    // [Auto-translated] "Detail elements"
    detailElements: "细节元素", // Auto-generated string
    // [Auto-translated] "Allow adaptive actions"
    allowAdaptiveActions: "允许自适应操作", // Auto-generated string
    // "Default row value"
    defaultRowValue: "默认行值", // Auto-generated string
    // [Auto-translated] "Auto-expand new row details"
    detailPanelShowOnAdding: "自动展开新行详细信息",
    // [Auto-translated] "Choices lazy load enabled"
    choicesLazyLoadEnabled: "选项延迟加载已启用", // Auto-generated string
    // [Auto-translated] "Choices lazy load page size"
    choicesLazyLoadPageSize: "选择延迟加载页面大小", // Auto-generated string
    // [Auto-translated] "Input field component"
    inputFieldComponent: "输入字段组件", // Auto-generated string
    // [Auto-translated] "Item component"
    itemComponent: "项目组件", // Auto-generated string
    // [Auto-translated] "Min"
    min: "最小值", // Auto-generated string
    // [Auto-translated] "Max"
    max: "麦克斯", // Auto-generated string
    // [Auto-translated] "Min value expression"
    minValueExpression: "最小值表达式", // Auto-generated string
    // [Auto-translated] "Max value expression"
    maxValueExpression: "最大值表达式", // Auto-generated string
    // [Auto-translated] "Step"
    step: "步", // Auto-generated string
    // [Auto-translated] "Items for auto-suggest"
    dataList: "自动建议的项目",
    // "Input field width (in characters)"
    inputSize: "inputSize",
    // [Auto-translated] "Item label width"
    itemTitleWidth: "项目标签宽度",
    // [Auto-translated] "Input value alignment"
    inputTextAlignment: "输入值对齐",
    // [Auto-translated] "Elements"
    elements: "元素", // Auto-generated string
    // [Auto-translated] "Content"
    content: "内容", // Auto-generated string
    // [Auto-translated] "Navigation title"
    navigationTitle: "导航标题", // Auto-generated string
    // [Auto-translated] "Navigation description"
    navigationDescription: "导航说明", // Auto-generated string
    // [Auto-translated] "Long tap"
    longTap: "长按", // Auto-generated string
    // [Auto-translated] "Expand input field dynamically"
    autoGrow: "动态扩展输入字段",
    // [Auto-translated] "Enable resize handle"
    allowResize: "启用调整大小句柄",
    // [Auto-translated] "Accept carriage return"
    acceptCarriageReturn: "接受回车", // Auto-generated string
    // [Auto-translated] "Display mode"
    displayMode: "显示模式",
    // [Auto-translated] "Rate type"
    rateType: "费率类型", // Auto-generated string
    // "Label"
    label: "标签", // Auto-generated string
    // [Auto-translated] "Content mode"
    contentMode: "内容模式",
    // [Auto-translated] "Image and thumbnail fit"
    imageFit: "图片和缩略图适合",
    // [Auto-translated] "Alt text"
    altText: "可选文字",
    // [Auto-translated] "Height"
    height: "高度", // Auto-generated string
    // [Auto-translated] "Height on smartphones"
    mobileHeight: "智能手机上的身高",
    // [Auto-translated] "Pen color"
    penColor: "笔颜色", // Auto-generated string
    // [Auto-translated] "Background color"
    backgroundColor: "背景色",
    // [Auto-translated] "Template elements"
    templateElements: "模板元素", // Auto-generated string
    // [Auto-translated] "Operator"
    operator: "算子", // Auto-generated string
    // [Auto-translated] "Is variable"
    isVariable: "是可变的", // Auto-generated string
    // [Auto-translated] "Run expression"
    runExpression: "运行表达式", // Auto-generated string
    // [Auto-translated] "Show caption"
    showCaption: "显示标题", // Auto-generated string
    // [Auto-translated] "Icon name"
    iconName: "图标名称", // Auto-generated string
    // [Auto-translated] "Icon size"
    iconSize: "图标大小", // Auto-generated string
    // [Auto-translated] "Precision"
    precision: "精度", // Auto-generated string
    // [Auto-translated] "Matrix drag handle area"
    matrixDragHandleArea: "矩阵拖动手柄区域", // Auto-generated string
    // [Auto-translated] "Background image"
    backgroundImage: "背景图片",
    // [Auto-translated] "Background image fit"
    backgroundImageFit: "背景图像适合", // Auto-generated string
    // [Auto-translated] "Background image attachment"
    backgroundImageAttachment: "背景图像附件", // Auto-generated string
    // [Auto-translated] "Background opacity"
    backgroundOpacity: "背景不透明度", // Auto-generated string
    // [Auto-translated] "Enable rank dropdown"
    rankDropdownEnabled: "启用排名下拉菜单",
    // [Auto-translated] "Allow selective ranking"
    selectToRankEnabled: "允许选择性排名",
    // [Auto-translated] "Ranking area alignment"
    selectToRankAreasLayout: "排名区域对齐",
    // [Auto-translated] "Text to show if all options are selected"
    selectToRankEmptyRankedAreaText: "显示是否选择了所有选项的文本",
    // [Auto-translated] "Placeholder text for the ranking area"
    selectToRankEmptyUnrankedAreaText: "排名区域的占位符文本",
    // [Auto-translated] "Allow camera access"
    allowCameraAccess: "允许摄像头访问", // Auto-generated string
    // [Auto-translated] "Rating icon color mode"
    scaleColorMode: "评级图标颜色模式",
    // [Auto-translated] "Smileys color scheme"
    rateColorMode: "Smileys 配色方案",
    // [Auto-translated] "Copy display value"
    copyDisplayValue: "复制显示值", // Auto-generated string
    // [Auto-translated] "Column span"
    effectiveColSpan: "柱跨度",
    // [Auto-translated] "Progress bar area width"
    progressBarInheritWidthFrom: "进度条区域宽度",
    // [Auto-translated] "Theme name"
    themeName: "主题名称"
  },
  theme: {
    // "Advanced mode"
    advancedMode: "高级模式",
    // "Page"
    pageTitle: "页面标题字体",
    // "Question box"
    questionTitle: "问题标题字体",
    // "Input element"
    editorPanel: "输入元素",
    // [Auto-translated] "Lines"
    lines: "线",
    // [Auto-translated] "Default"
    primaryDefaultColor: "违约",
    // [Auto-translated] "Hover"
    primaryDarkColor: "悬停",
    // [Auto-translated] "Selected"
    primaryLightColor: "选择",
    // "Corner radius"
    cornerRadius: "拐角半径",
    // [Auto-translated] "Default background"
    backcolor: "默认背景",
    // [Auto-translated] "Hover background"
    hovercolor: "悬停背景",
    // [Auto-translated] "Font color"
    fontColor: "字体颜色",
    // [Auto-translated] "Background color"
    backgroundColor: "背景颜色",
    // [Auto-translated] "Default color"
    primaryForecolor: "默认颜色",
    // [Auto-translated] "Disabled color"
    primaryForecolorLight: "禁用颜色",
    // [Auto-translated] "Darker"
    borderDefault: "暗",
    // [Auto-translated] "Lighter"
    borderLight: "打火机",
    // [Auto-translated] "Font family"
    fontFamily: "字体家族",
    // [Auto-translated] "Regular"
    fontWeightRegular: "定期",
    // [Auto-translated] "Heavy"
    fontWeightHeavy: "重",
    // [Auto-translated] "Semi-bold"
    fontWeightSemiBold: "半粗体",
    // [Auto-translated] "Bold"
    fontWeightBold: "大胆",
    // [Auto-translated] "Color"
    color: "颜色",
    // [Auto-translated] "Placeholder color"
    placeholderColor: "占位符颜色",
    // [Auto-translated] "Size"
    size: "大小",
    // [Auto-translated] "Line height"
    lineHeight: "线路高度",
    // [Auto-translated] "Opacity"
    opacity: "不透明度",
    // [Auto-translated] "X"
    boxShadowX: "X",
    // [Auto-translated] "Y"
    boxShadowY: "Y",
    // [Auto-translated] "Add Shadow Effect"
    boxShadowAddRule: "添加阴影效果",
    // [Auto-translated] "Blur"
    boxShadowBlur: "模糊",
    // [Auto-translated] "Spread"
    boxShadowSpread: "传播",
    // [Auto-translated] "Drop"
    boxShadowDrop: "落",
    // [Auto-translated] "Inner"
    boxShadowInner: "内",
    names: {
      // [Auto-translated] "Default"
      default: "违约",
      // [Auto-translated] "Contrast"
      contrast: "反差",
      // [Auto-translated] "Borderless"
      borderless: "无国界",
      // [Auto-translated] "Flat"
      flat: "平",
      // [Auto-translated] "Plain"
      plain: "平原",
      // [Auto-translated] "Soft"
      soft: "软",
      // [Auto-translated] "3D"
      threedimensional: ".3D",
      // [Auto-translated] "Monochrome"
      monochrome: "单色"
    },
    colors: {
      // [Auto-translated] "Teal"
      teal: "水鸭",
      // [Auto-translated] "Blue"
      blue: "蓝",
      // [Auto-translated] "Purple"
      purple: "紫色",
      // [Auto-translated] "Orchid"
      orchid: "兰花",
      // [Auto-translated] "Tulip"
      tulip: "郁金香",
      // [Auto-translated] "Brown"
      brown: "棕色",
      // [Auto-translated] "Green"
      green: "绿",
      // [Auto-translated] "Gray"
      gray: "灰色"
    }
  },
  creatortheme: {
    // [Auto-translated] "Primary"
    "--sjs-primary-background-500": "主要",
    // [Auto-translated] "Secondary"
    "--sjs-secondary-background-500": "二 次",
    // [Auto-translated] "UI elements"
    userInterfaceBaseUnit: "UI 元素",
    // [Auto-translated] "Font"
    fontScale: "字体",
    names: {

    }
  },
  preset: {
    names: {
      // [Auto-translated] "Basic"
      basic: "基础",
      // [Auto-translated] "Advanced"
      advanced: "高级",
      // [Auto-translated] "Expert"
      expert: "专家"
    },
    // [Auto-translated] "Preset applied"
    presetApplied: "预设应用"
  },
  // Results of survey-core/linter, shown in the JSON tab. A message key is composed as
  linter: {
    // [Auto-translated] "Line: {0}. "
    lineNumber: "台词：{0}。", // {0} 1-based line number, prefixes an entry of the error list
    fixes: {
      "choices/dead-source": {
        // [Auto-translated] "Use the suggested name"
        setName: "使用建议名称"
      },
      "choices/duplicate": {
        // [Auto-translated] "Remove the repeated item"
        removeItem: "删除重复出现的项目"
      },
      "element/unknown-type": {
        // [Auto-translated] "Use the suggested type"
        setType: "使用建议类型"
      },
      "expression/unknown-function": {
        // [Auto-translated] "Use the suggested function"
        renameFunction: "请使用建议的功能"
      },
      "mask/mismatch": {
        // [Auto-translated] "Use the suggested mask"
        setMaskType: "使用推荐的口罩"
      },
      "name/duplicate": {
        // [Auto-translated] "Give the element a free name"
        renameElement: "给元素一个自由名称"
      },
      "name/reserved": {
        // [Auto-translated] "Give the element a free name"
        renameElement: "给元素一个自由名称"
      },
      "property/dead": {
        // [Auto-translated] "Remove the property"
        removeKey: "移除该财产"
      },
      "property/invalid-value": {
        // [Auto-translated] "Use the nearest allowed value"
        clampToRange: "使用最接近的允许值",
        // [Auto-translated] "Remove the property"
        removeKey: "移除该财产",
        // [Auto-translated] "Use the suggested value"
        useAllowedValue: "请使用建议值"
      },
      "property/not-an-array": {
        // [Auto-translated] "Turn the value into a list"
        wrapInArray: "把数值变成列表"
      },
      "property/required": {
        // [Auto-translated] "Give the element a name"
        setName: "给元素起个名字"
      },
      "property/unknown": {
        // [Auto-translated] "Remove the property"
        removeKey: "移除该财产",
        // [Auto-translated] "Rename the property"
        renameKey: "更名该物业"
      },
      "reference/unknown": {
        // [Auto-translated] "Use the suggested name"
        renameReference: "使用建议名称",
        // [Auto-translated] "Use the suggested name"
        setKeyName: "使用建议名称"
      },
      "trigger/unknown-target": {
        // [Auto-translated] "Use the suggested name"
        setName: "使用建议名称"
      },
      "trigger/unknown-type": {
        // [Auto-translated] "Use the suggested type"
        setType: "使用建议类型"
      },
      "validator/unknown-type": {
        // [Auto-translated] "Use the suggested type"
        setType: "使用建议类型"
      }
    },
    messages: {
      "expression/syntax": {
        // [Auto-translated] "The expression \"{expression}\" cannot be parsed."
        unparsable: "表达式“{expression}”无法解析。"
      },
      "reference/unknown": {
        // [Auto-translated] "\"{name}\" is not found - no question, panel, page, calculated value, or variable with that name exists."
        notFound: "找不到“{name}”——没有带有该名称的问题、面板、页面、计算值或变量。",
        // [Auto-translated] "\"{segment}\" is not found in {containerType} \"{root}\" (reference: {name})."
        inContainer: "“{segment}” 不存在于 {containerType} “{root}”（参考：{name}）。",
        // [Auto-translated] "\"{segment}\" is not found in the \"{scopePrefix}\" scope (reference: {name})."
        scopedUnknown: "“{segment}” 不在“{scopePrefix}” 作用域中（参考：{name}）。",
        // [Auto-translated] "The keyName of \"{name}\" names \"{key}\" - \"{name}\" has no {keyNoun} with that name, so duplicate-key validation never runs."
        keyNameNotFound: "“{name} 的键名叫 ”{key}“ - ”{name}“ 没有带有该名称的 {keyNoun}，因此重复密钥验证永远不会运行。",
        // [Auto-translated] "\"{name}\" is not found."
        functionArgNotFound: "“{name}” 未被找到。"
      },
      "reference/self": {
        // [Auto-translated] "The {prop} of \"{name}\" references the element itself (reference: {reference})."
        selfReference: "“{name}”中的{prop}引用了该元素本身（reference： {reference}）。"
      },
      "name/duplicate": {
        // [Auto-translated] "The name \"{name}\" is duplicated."
        elementNames: "“{name}”这个名字是重复的。",
        // [Auto-translated] "The calculated value name \"{name}\" is already used by another calculated value."
        calculatedValueNames: "计算值名称“{name}”已被另一个计算值使用。",
        // [Auto-translated] "The calculated value \"{name}\" shares its name with another element, so one of them shadows the other."
        calculatedValueShadowsElement: "计算出的值“{name}”与另一个元素共享名称，因此其中一个元素会有另一个的阴影。"
      },
      "name/shadowing": {
        // [Auto-translated] "The {nameKindText} \"{name}\" of this {ownerText} is also the built-in survey variable {{builtIn}} - the survey answers {{name}} first, so this one is unreachable in expressions."
        builtInVariable: "该{ownerText}的{nameKindText} “{name}”也是内置的调查变量{{builtIn}}——调查先回答{{name}}，因此该变量在表达式中不可达。",
        // [Auto-translated] "The valueName \"{valueName}\" of \"{name}\" shares the value of {otherType} \"{otherName}\", which has no valueName of its own - \"{otherName}\" treats the fields \"{name}\" adds as unknown, and clearIncorrectValues() deletes them. Set its valueName to \"{valueName}\" too."
        valueNameShadowsElement: "“{name}”的值名“{valueName}”与{otherType}“{otherName}”共享值，后者没有自身的valueName——“{otherName}”将“{name}”加法“视为未知字段，且clearIncorrectValues（）会删除它们。也将其值Name设置为”{valueName}“。",
        // [Auto-translated] "The row \"{key}\" of matrixdropdown \"{otherName}\" is also {sharedKeyText} \"{name}\" sharing its value - a cell object and a single value cannot both live under one key; the runtime keeps one and deletes the other."
        dropdownRowConflict: "矩阵下拉选单“{otherName}”的行“{key}”也是{sharedKeyText} “{name}”共享其值——单元对象和单个值不能同时存在于一个键下;运行时保留其中一个并删除另一个。",
        // [Auto-translated] "The {type} \"{name}\" shares the data key \"{dataKey}\" with {otherType} \"{otherName}\" - it keeps {shapeText} there, while \"{otherName}\" keeps {otherShapeText}; one cannot hold the other's value, so clearIncorrectValues() deletes it."
        valueShapeConflict: "{type} “{name}” 与 {otherType} “{otherName}” 共享数据键 “{dataKey}” ——它保留 {shapeText}，而“{otherName}” 保留 {otherShapeText};其中一个不能保留另一个的值，因此 clearIncorrectValues（） 会删除它。",
        // [Auto-translated] "The data key \"{dataName}\" is also the comment key of \"{base}\" (its data key plus \"{suffix}\") - one write silently overwrites the other."
        commentKeyCollision: "数据键“{dataName}”也是“{base}”的注释键（其数据键加上“{suffix}”）——一个写入静默覆盖另一个。",
        // [Auto-translated] "The data key \"{dataName}\" is also the totals key of \"{base}\" (its data key plus \"{suffix}\") - one write silently overwrites the other."
        totalKeyCollision: "数据键“{dataName}”也是“{base}”的总键（其数据键加上“{suffix}”）——一个写入静默覆盖另一个。",
        // [Auto-translated] "The {trigger} trigger sets the variable \"{name}\", which is also the data key of question \"{questionName}\" - the variable answers {{name}} from then on, not the question."
        variableShadowsQuestion: "{trigger} 触发器设置变量 “{name}”，这也是问题 “{questionName}” 的数据键——变量从此回答 {{name}}，而不是问题。"
      },
      "name/reserved": {
        // [Auto-translated] "The name \"{name}\" is reserved - a member of Object.prototype."
        questionName: "“{name}”这个名字是保留的——Object.prototype的成员。",
        // [Auto-translated] "The valueName \"{valueName}\" of \"{name}\" is reserved - a member of Object.prototype."
        valueName: "“{name}”的值名“{valueName}”是保留的——Object.prototype的成员。",
        // [Auto-translated] "The column \"{name}\" of \"{matrixName}\" is reserved - a member of Object.prototype."
        columnName: "“{matrixName}”中的“{name}”列是保留的——Object.prototype的成员。",
        // [Auto-translated] "The item \"{name}\" of \"{questionName}\" is reserved - a member of Object.prototype."
        itemName: "“{questionName}”中的项“{name}”是保留的——Object.prototype的成员。",
        // [Auto-translated] "The row \"{rowValue}\" of \"{name}\" is reserved - a member of Object.prototype."
        rowValue: "“{name}”中的“{rowValue}”行是保留的——Object.prototype的成员。",
        // [Auto-translated] "The calculated value \"{name}\" is reserved - a member of Object.prototype."
        calculatedValueName: "计算值“{name}”被保留——Object.prototype的成员。"
      },
      "element/unknown-type": {
        // [Auto-translated] "\"{name}\" has an unknown type \"{type}\"."
        unknownType: "“{name}” 的类型未知。",
        // [Auto-translated] "\"{name}\" has no type - an element without a type is dropped."
        missingType: "“{name}” 没有类型——没有类型元素会被丢弃。"
      },
      "property/unknown": {
        // [Auto-translated] "\"{key}\" is not a property of {ownerText} ({className})."
        unknownProperty: "“{key}” 不是 {ownerText} （{className}） 的属性。"
      },
      "property/dead": {
        // [Auto-translated] "\"{key}\" of {ownerText} is not serializable - it takes effect on load, and is dropped from the JSON whenever the survey is saved again."
        notSerializable: "{ownerText} 中的“{key}” 不可序列化——加载时生效，且每次重新保存调查时都会从 JSON 中删除。",
        // [Auto-translated] "\"{key}\" and \"{aliasKey}\" of {ownerText} are two names of one property - the run time applies them in the order the JSON writes them, so \"{winner}\" wins."
        aliasDuplicate: "{ownerText} 中的“{key}” 和 “{aliasKey}} 是同一个属性的两个名称——运行时会按 JSON 写入顺序应用它们，所以”{winner}“ 获胜。",
        // [Auto-translated] "\"{key}\" is set on \"{name}\", but inputType \"{inputType}\" has no bounds - the run time ignores it."
        inertMinMax: "“{key}” 设置在 “{name}” 上，但 inputType “{inputType}” 没有边界——运行时会忽略它。"
      },
      "property/invalid-value": {
        // [Auto-translated] "The {key} of {ownerText} is {valueText} - not one of the allowed values ({allowedText})."
        notInChoices: "{ownerText} 的 {key} 是 {valueText}——不是允许的值之一（{allowedText}）。",
        // [Auto-translated] "The {key} of {ownerText} is {value}, outside its allowed range {rangeText}."
        outOfRange: "{ownerText} 的 {key} 是 {value}，超出其允许的 {rangeText} 范围。",
        // [Auto-translated] "The valueName \"{valueName}\" of \"{name}\" contains a \".\" - expressions read {{valueName}} as a path into \"{rootKey}\", so the data key itself can never be addressed."
        valueNameDotted: "“{name}”的值名“{valueName}”包含一个“.”。- 表达式将 {{valueName}} 读作进入“{rootKey}}”的路径，因此数据键本身永远无法被寻址。"
      },
      "property/required": {
        // [Auto-translated] "{ownerText} has no \"{key}\" - the property is required for a {className}."
        missing: "{ownerText} 没有“{key}”——该属性是 {className} 所必需的。",
        // [Auto-translated] "The name of the {className} is {valueText}, not a string - the survey cannot load it."
        notAString: "{className} 的名称是 {valueText}，不是字符串——调查无法加载它。"
      },
      "property/not-an-array": {
        // [Auto-translated] "The \"{key}\" of {ownerText} is not an array - the property holds a list, and the run time wraps the value into a one-item array."
        notAnArray: "{ownerText} 的“{key}” 不是数组——该属性包含一个列表，运行时将该值包裹成一个单项数组。"
      },
      "variable/collision": {
        // [Auto-translated] "The variable definition declares \"{variable}\", which is also the data key of question \"{name}\" - setting the variable deletes the answer stored under that key, and {{name}} answers the host value from then on."
        questionShadowed: "变量定义声明“{variable}”，这也是问题“{name}”的数据键——设置该变量会删除该键下存储的答案，{{name}} 从此回答主机值。",
        // [Auto-translated] "The variable definition declares \"{variable}\", which is also the name of calculated value \"{name}\" - both write the same slot, and whichever runs last wins."
        calculatedValueShadowed: "变量定义声明“{variable}”，这也是计算值“{name}”的名称——两者写入同一个槽位，最后完成者获胜。"
      },
      "variable/preset": {
        // [Auto-translated] "variablePresets.definition is not a survey JSON object, so no variable is declared and no preset value can be checked."
        definitionNotAnObject: "variablePresets.definition 不是 survey JSON 对象，因此不会声明变量，也无法检查预设值。",
        // [Auto-translated] "variablePresets.presets is not an array, so no preset is declared."
        presetsNotAnArray: "variablePresets.presets 不是数组，因此不会声明预设。",
        // [Auto-translated] "Preset #{index} is not an object."
        presetNotAnObject: "预设 #{index} 不是对象。",
        // [Auto-translated] "Preset #{index} has no name, so nothing can reference it."
        presetNameMissing: "预设 #{index} 没有名字，所以没有任何东西能引用它。",
        // [Auto-translated] "Preset \"{preset}\" carries no variables object, so it sets nothing."
        presetVariablesNotAnObject: "预设“{preset}”不携带变量对象，因此不设置任何变量。",
        // [Auto-translated] "Preset \"{preset}\" is declared twice - a lookup by that name answers with the first one."
        duplicateName: "预设“{preset}”会声明两次——用该名称查找会回答第一次。",
        // [Auto-translated] "Preset \"{preset}\" sets \"{variable}\", which the variable definition does not declare."
        unknownVariable: "预设“{preset}”设置“{variable}”，但变量定义未声明该变量。",
        // [Auto-translated] "Preset \"{preset}\" sets \"{variable}\" to a value the variable definition rejects: {errors}"
        invalidValue: "预设“{preset}”将“{variable}”设置为变量定义拒绝的值：{errors}"
      },
      "expression/unknown-function": {
        // [Auto-translated] "The function \"{functionName}\" is not registered."
        notRegistered: "函数“{functionName}”未被注册。"
      },
      "cycle/calculated-value": {
        // [Auto-translated] "The calculated value \"{names}\" references itself in its own expression."
        self: "计算出的值“{names}”在自己的表达式中引用自身。",
        // [Auto-translated] "Calculated values {names} depend on each other."
        loop: "计算出的{names}值相互依赖。"
      },
      "cycle/trigger": {
        // [Auto-translated] "The trigger reacts to the value it sets itself (\"{setToName}\")."
        self: "触发器会根据它自己设定的值（“{setToName}”）做出反应。",
        // [Auto-translated] "Triggers form a loop through the values they set: {setRoots}."
        loop: "触发器通过它们设置的值形成一个循环：{setRoots}。"
      },
      "cycle/value-write": {
        // [Auto-translated] "The {label} computes the value it writes from that value itself - each run starts from the previous result, so the value depends on how many times it runs."
        self: "{label} 会从该值本身计算出它写入的值——每次运行都从上一个结果开始，因此值取决于它运行了多少次。",
        // [Auto-translated] "The {label} only copies the value it writes, so it never sets a value."
        copiesItself: "{label}只复制它写入的值，因此从不设置值。",
        // [Auto-translated] "Values are written in a loop: {chain}. Each write reruns the expressions that read it, so the final values depend on the order the questions are answered in."
        loop: "值以循环形式写入：{chain}。每次写入都会重运行读取该表达式，因此最终值取决于问题的回答顺序。"
      },
      "expression/unknown-choice": {
        // [Auto-translated] "The condition compares \"{name}\" to {values} - not among its choices. Available: {available}."
        notAmongChoices: "该条件比较“{name}”与{values}——不在其选项中。可用：{available}。",
        // [Auto-translated] "The condition compares \"{name}\" to {values} - no choice value contains it. Available: {available}."
        noChoiceContains: "该条件比较“{name}”与{values}——没有任何选项值包含该条件。可用：{available}。"
      },
      "expression/type-mismatch": {
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" ({questionType}) has no value to compare."
        "no-value": "该条件将“{operator}”应用于“{name}”：“{recordName}”（{questionType}）没有可比较的值。",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" holds {valueShapeText} - ordering and arithmetic operators do not apply to it."
        "non-scalar": "条件将“{operator}”应用于“{name}”：“{recordName}”保持{valueShapeText}——不适用于排序和算术运算符。",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is a boolean question - ordering operators do not apply to it."
        "boolean-ordering": "条件将“{operator}”应用于“{name}”：“{recordName}”是一个布尔问题——顺序运算符不适用于它。",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is a text question - its value is a string, so numeric comparison relies on implicit conversion."
        "text-ordering": "条件将“{operator}”应用于“{name}”：“{recordName}”是一个文本问题——其值是一个字符串，因此数值比较依赖于隐式转换。",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" holds a date string - comparing it to the number {constValue} cannot hold."
        "date-vs-number": "条件将“{operator}”应用于“{name}”：“{recordName}”包含一个日期字符串——将其与{constValue}无法持有的数字进行比较。",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is numeric - comparing it to the string \"{constValue}\" cannot hold."
        "number-vs-string": "条件将“{operator}”应用于“{name}”：“{recordName}”是数字——与字符串“{constValue}”进行比较无法成立。",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" holds an array of selected values, so \"=\" compares the whole array."
        "array-vs-scalar": "条件将“{operator}”应用于“{name}”：“{recordName}”包含一个选定值的数组，因此“=”比较整个数组。",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is a boolean question - comparing it to {constValue} cannot hold."
        "boolean-vs-const": "条件将“{operator}”应用于“{name}”：“{recordName}”是一个布尔问题——与{constValue}进行比较是不成立的。"
      },
      "expression/contradiction": {
        // [Auto-translated] "The {prop} \"{expression}\" is always false, so \"{name}\" is never shown."
        alwaysFalse: "{prop} “{expression}” 总是虚的，因此“{name}” 从未显示。",
        // [Auto-translated] "The {prop} \"{expression}\" never holds, because {facts}."
        alwaysFalseViaConstants: "{prop} “{expression}” 永远不成立，因为 {facts}。",
        // [Auto-translated] "The {prop} \"{expression}\" never holds - no allowed value satisfies it: {facts}."
        outOfRange: "{prop} “{expression}” 永远不成立——没有允许的值满足它：{facts}。",
        // [Auto-translated] "The {prop} \"{expression}\" contradicts itself: {facts}."
        unsatisfiable: "{prop} “{expression}” 自相矛盾：{facts}。"
      },
      "expression/meaningless-condition": {
        // [Auto-translated] "The {prop} \"{expression}\" is always true, so it decides nothing."
        alwaysTrue: "{prop} “{expression}” 总是为真，因此它不决定任何事。",
        // [Auto-translated] "The {prop} \"{expression}\" is arithmetic, not a comparison, so it never gives a yes or no."
        notABoolean: "{prop} “{expression}”是算术，不是比较，所以从不给出是或否。",
        // [Auto-translated] "Part of the {prop} \"{expression}\" has a result that is known upfront."
        meaninglessFragment: "{prop} “{expression}” 的一部分结果是事先已知的。",
        // [Auto-translated] "The {prop} \"{expression}\" always holds, because {facts} - it decides nothing."
        alwaysTrueViaConstants: "{prop} “{expression}” 总是成立，因为 {facts} - 它不决定任何事。"
      },
      "expression/no-reference": {
        // [Auto-translated] "The {prop} \"{expression}\" does not read any question or variable."
        noReference: "{prop} “{expression}” 不读取任何问题或变量。"
      },
      "value/not-a-choice": {
        // [Auto-translated] "The default value of \"{name}\" is {valuesText}, which it can never hold. Allowed: {availableText}."
        defaultValue: "“{name}”的默认值是{valuesText}，但它永远无法保持。允许：{availableText}。",
        // [Auto-translated] "The correct answer of \"{name}\" is {valuesText}, which it can never hold. Allowed: {availableText}."
        correctAnswer: "“{name}”的正确答案是{valuesText}，但它永远无法保持。允许：{availableText}。",
        // [Auto-translated] "The trigger sets \"{name}\" to {valuesText}, which it can never hold. Allowed: {availableText}."
        triggerSetValue: "触发器将“{name}”设置为{valuesText}，但永远无法持有。允许：{availableText}。",
        // [Auto-translated] "The default row value sets \"{name}\" to {valuesText}, which it can never hold. Allowed: {availableText}."
        defaultRowValue: "默认行值将“{name}”设置为{valuesText}，且永远无法保持。允许：{availableText}。",
        // [Auto-translated] "The default panel value sets \"{name}\" to {valuesText}, which it can never hold. Allowed: {availableText}."
        defaultPanelValue: "默认面板值将“{name}”设置为{valuesText}，永远无法保持。允许：{availableText}。",
        // [Auto-translated] "The {prop} of \"{name}\" names \"{key}\" - no such row. Available: {availableText}."
        unknownRowKey: "“{name}”中的{prop}命名为“{key}”——没有这样的行。可用：{availableText}。",
        // [Auto-translated] "The {prop} of \"{name}\" names \"{key}\" - no such column. Available: {availableText}."
        unknownColumnKey: "“{name}”中的{prop}中标注为“{key}”——没有这样的列。可用：{availableText}。",
        // [Auto-translated] "The {prop} of \"{name}\" names \"{key}\" - no such template question. Available: {availableText}."
        unknownQuestionKey: "“{name}”的{prop}中命名为“{key}”——没有这样的模板问题。可用：{availableText}。",
        // [Auto-translated] "The copyvalue trigger copies \"{fromName}\" into \"{setToName}\", but \"{fromName}\" holds {sourceShapeText} and \"{setToName}\" holds {targetShapeText}."
        copyValueShape: "copyvalue 触发器将“{fromName}”复制到“{setToName}”中，但“{fromName}”保留 {sourceShapeText}，“{setToName}” 保留 {targetShapeText}。",
        // [Auto-translated] "The copyvalue trigger copies \"{fromName}\" into \"{setToName}\", but no value of \"{fromName}\" is among the values \"{setToName}\" can hold. Allowed: {availableText}."
        copyValueNoOverlap: "copyvalue 触发器将“{fromName}”复制到“{setToName}”中，但“{setToName}} 不能包含任何”{fromName}“ 的值。允许：{availableText}。"
      },
      "choices/dead-source": {
        // [Auto-translated] "\"{name}\" copies its choices from \"{source}\", but no question with that name exists."
        missing: "“{name}”是从“{source}”复制的，但这个名字没有任何疑问。",
        // [Auto-translated] "\"{name}\" copies its choices from itself."
        self: "“{name}”会从自身复制选择。",
        // [Auto-translated] "\"{name}\" copies its choices from \"{source}\" ({sourceType}), which provides neither choices nor an array of values."
        "not-a-source": "“{name}” 是从 “{source}” （{sourceType}） 复制其选择，后者既不提供选项，也不提供数组值。",
        // [Auto-translated] "\"{name}\" reads {prop} \"{field}\" from \"{source}\", but {sourceType} \"{source}\" has no such {fieldNoun}."
        "missing-field": "“{name}” 读作 {prop} “{field}”，来自“{source}”，但 {sourceType} “{source}” 没有这样的 {fieldNoun}。"
      },
      "choices/duplicate": {
        // [Auto-translated] "Another item of the {prop} of \"{name}\" already has the value {valueText} - the run time keeps both items."
        duplicateValue: "{name} 的 {prop} 中的另一个项已经有 {valueText} 值——运行时间会保留这两个项。",
        // [Auto-translated] "The choices of \"{name}\" contain {valueText} while {toggleProp} is on - it collides with the built-in {specialItemText} item."
        specialItemCollision: "“{name}”的选项包含{valueText}，而{toggleProp}开启——它与内置的{specialItemText}项目发生冲突。"
      },
      "trigger/unknown-target": {
        // [Auto-translated] "The {trigger} trigger targets page \"{name}\", which does not exist."
        pageNotFound: "{trigger} 触发器指向页面“{name}”，但该页面不存在。",
        // [Auto-translated] "The {trigger} trigger targets \"{name}\", but {containerType} \"{root}\" has no {segmentNoun} \"{segment}\"."
        segmentNotFound: "{trigger} 触发器针对“{name}”，但{containerType} “{root}” 没有 {segmentNoun} “{segment}”。",
        // [Auto-translated] "The {trigger} trigger {verb} \"{name}\", but no {kindText} with that name exists."
        rootNotFound: "{trigger} 触发动词 {{name}“，但没有该名称的 {kindText}。"
      },
      "trigger/unknown-type": {
        // [Auto-translated] "The trigger type \"{type}\" is not known."
        unknownType: "触发类型“{type}”尚不清楚。",
        // [Auto-translated] "The trigger has no type."
        noType: "触发器没有类型。"
      },
      "validator/unknown-type": {
        // [Auto-translated] "The validator type \"{type}\" of \"{name}\" is not known."
        unknownType: "验证者类型“{type}”的“{name}”尚不清楚。",
        // [Auto-translated] "A validator of \"{name}\" has no type."
        noType: "“{name}” 的验证器没有类型。"
      },
      "validator/dead": {
        // [Auto-translated] "The {validatorType} validator of \"{name}\" {effectText}: {causeText} ({questionType})."
        wrongValueShape: "{validatorType} 验证器 “{name}” {effectText}： {causeText} （{questionType}）。",
        // [Auto-translated] "The {validatorType} validator of \"{name}\" requires at least {min} and at most {max} - no answer satisfies it."
        minAboveMax: "{name}的{validatorType}验证子至少要求{min}，最多{max}——没有答案满足它。",
        // [Auto-translated] "The answercount validator of \"{name}\" requires at least {minCount} answers, above the {selectable} choices that can be selected together."
        minCountAboveChoices: "“{name}”的答案计数验证器至少要求{minCount}答案，超过可同时选择的{selectable}选项。",
        // [Auto-translated] "The regex validator of \"{name}\" has a pattern the engine rejects: {error}."
        invalidRegex: "“{name}”的正则表达式验证器有一个模式，但引擎会拒绝：{error}。",
        // [Auto-translated] "The expression validator of \"{name}\" has no expression, so it always passes."
        emptyExpression: "表达式验证子“{name}”没有表达式，因此总是通过。"
      },
      "element/count-contradiction": {
        // [Auto-translated] "The {minProp} of \"{name}\" is {min}, above its {maxProp} of {max} - the run time silently adjusts one of them."
        minAboveMax: "“{name}”的{minProp}是{min}，高于其{maxProp}的{max}——运行时间静默地调整其中一个。",
        // [Auto-translated] "The {countProp} of \"{name}\" is {count}, {direction} its {boundProp} of {bound} - the run time clamps it."
        countOutOfBounds: "“{name}”的{countProp}是{count}，{direction}是{bound}的{boundProp}——运行时间限制了它。",
        // [Auto-translated] "The {stepProp} of \"{name}\" is {step}, but the range it steps through ({minProp}..{maxProp}) spans only {range} - the run time clamps it."
        stepAboveRange: "“{name}”的{stepProp}是{step}，但它所跨的范围（{minProp}..{maxProp}）只跨越{range}——运行时间限制了它。",
        // [Auto-translated] "The minSelectedChoices of \"{name}\" is {min}, above the {selectable} choices that can be selected together - the question can never be answered."
        minAboveChoicesCount: "“{name}”的minSelectedChoices是{min}，高于可同时选择的{selectable}——这个问题永远无法回答。"
      },
      "element/never-visible": {
        // [Auto-translated] "\"{name}\" can never become visible: its visibleIf reads {reads}, which {deadClause}, so the condition never holds."
        dependsOnDeadValue: "“{name}” 永远不会变得可见：它的 visibleIf 读作 {reads}，也就是 {deadClause}，因此该条件永远不成立。"
      },
      "mask/mismatch": {
        // [Auto-translated] "The maskType \"{maskType}\" of \"{name}\" is not a known mask - the run time falls back to no mask at all."
        unknownMaskType: "“{name}”的maskType“{maskType}”不是已知掩码——运行时间会退回到无遮罩。",
        // [Auto-translated] "The maskSettings of \"{name}\" set \"{key}\", which is not a property of the \"{maskType}\" mask - the run time drops it silently."
        unknownSettingsKey: "maskSettings 中的 “{name}” 设置了 “{key}”，这不是“{maskType}” 掩码的属性——运行时会静默地丢弃它。",
        // [Auto-translated] "The maskSettings of \"{name}\" are set without a maskType - the run time keeps only \"saveMaskedValue\" and drops the rest."
        settingsWithoutMask: "“{name}” 的maskSettings设置时没有maskType——运行时间只保留“saveMaskedValue”，其余部分被删除。",
        // [Auto-translated] "The {maskType} mask of \"{name}\" applies to no input: inputType \"{inputType}\" is masked only for text and tel."
        maskInertForInputType: "{maskType} 掩码中的“{name} 适用于无输入：inputType ”{inputType}“ 仅对文本和 tel 进行掩��。",
        // [Auto-translated] "The datetime mask of \"{name}\" sets min/max without a pattern - the bounds apply to the pattern's date parts, so without one they do nothing."
        minMaxWithoutPattern: "“{name}”的日期时间掩码设置最小值/最大值，没有模式——界限作用于模式的日期部分，没有一个则无效。",
        // [Auto-translated] "The {maskType} mask of \"{name}\" allows at least {min} and at most {max} - no value satisfies it."
        minAboveMax: "{maskType} 掩码 “{name} 至少允许 {min}，最多 {max}——没有任何值满足它。"
      },
      "page/empty": {
        // [Auto-translated] "The dynamic panel \"{name}\" has an empty template - its panels have nothing to render."
        emptyTemplate: "动态面板“{name}”有一个空模板——它的面板没有任何可渲染的空间。",
        // [Auto-translated] "The {kindText} \"{name}\" has no elements."
        noElements: "{kindText} “{name}” 没有元素。",
        // [Auto-translated] "The {kindText} \"{name}\" has no elements that can ever render - every element is hidden, guarded by a condition that never holds, or empty."
        noRenderableElements: "{kindText} “{name}” 没有任何可以渲染的元素——每个元素都被隐藏，被一个永远不成立的条件保护，或者为空。",
        // [Auto-translated] "The detail elements of \"{name}\" are never shown: its detailPanelMode is \"none\", which is the default."
        detailElementsHidden: "“{name}” 的细节元素从未显示：其 detailPanelMode 是“none”，这是默认设置。"
      }
    },
    // Clauses appended to a base message, in this order
    suffixes: {
      // [Auto-translated] "Position: {0}."
      atPosition: "位置：{0}。", // {0} character offset
      // [Auto-translated] "It was built from the legacy name, operator and value properties of the trigger."
      fromLegacyTrigger: "它是基于触发器的遗留名称、操作符和值属性构建的。",
      // [Auto-translated] "Inside: {0}."
      inScope: "内部：{0}。", // {0} name of the namespace
      // [Auto-translated] "Did you mean \"{0}\"?"
      didYouMean: "你是说“{0}”吗？",
      // [Auto-translated] "If it is a custom component, pass its definition to the linter to enable full analysis."
      customComponentHint: "如果是自定义组件，将其定义传递给linter以实现完整分析。",
      // [Auto-translated] "Register the function before linting, or list it in the linter options."
      registerFunctionHint: "在linting前注册该函数，或者在linter选项中列出。",
      // [Auto-translated] "A misspelled type is silently dropped at run time, and a custom trigger is not covered by the target and cycle checks."
      triggerTypeDroppedHint: "拼写错误的类型会在运行时无声地丢弃，自定义触发器不被目标和循环检定覆盖。",
      // [Auto-translated] "If it is a variable set at run time, list it in the linter options."
      knownVariablesHint: "如果运行时变量是设置的，请在衬里选项中列出。",
      // [Auto-translated] "The loop may be unreachable if the trigger conditions never hold together - verify the expressions."
      loopMayBeUnreachable: "如果触发条件不一致，循环可能无法到达——请验证表达式。",
      // [Auto-translated] "A defaultValueExpression applies only until its question is answered."
      defaultValueExpressionNote: "defaultValueExpression 仅适用于其问题被回答。",
      // [Auto-translated] "In expression: {0}"
      inExpression: "表达方式：{0}", // {0} the expression the defect was found in
      // [Auto-translated] "Referenced in bindings."
      inBindings: "在装订书中被提及。",
      // [Auto-translated] "Referenced in the choicesByUrl {0}."
      inChoicesByUrl: "参考于choicesByUrl {0}。", // {0} the url or the path property
      // [Auto-translated] "Referenced in the \"{0}\" text."
      inText: "在“{0}”文本中被提及。", // {0} the localizable property the text belongs to
      // [Auto-translated] "{0}() reads that name from every entry of {1} \"{2}\"."
      functionArgInContainer: "{0}（）从{1}“{2}”的每个条目中读出这个名字。",
      // [Auto-translated] "The {0}() argument names no question, panel or page."
      functionArgStandalone: "{0}（）论证不点名问题、面板或页码。",
      // [Auto-translated] "The deserializer drops a key it does not know."
      deserializerDropsKey: "解串器会丢弃一个它不知道的密钥。",
      // [Auto-translated] "The deserializer drops a validator it cannot resolve, so nothing validates."
      validatorDroppedHint: "反串化器会丢弃无法解析的验证器，因此什么都无法验证。",
      // [Auto-translated] "The inputType is \"{0}\"."
      validatorInputType: "输入类型是“{0}”。",
      // [Auto-translated] "It is the data key of \"{0}\"."
      dataKeyOwner: "它是“{0}”的数据键。" // {0} the element that answers under it
    },
    // The facts a contradiction rests on. {ref} is a reference as an expression writes it,
    facts: {
      // [Auto-translated] ", "
      separator: ",",
      // [Auto-translated] " and "
      and: "以及",
      // [Auto-translated] "{ref} is always {value}"
      constant: "{ref} 总是 {value}",
      // [Auto-translated] "{ref} is {bounds}"
      range: "{ref} 是 {bounds}",
      // [Auto-translated] "at least {0}"
      atLeast: "至少{0}",
      // [Auto-translated] "at most {0}"
      atMost: "最多{0}",
      conflict: {
        // [Auto-translated] "{ref} cannot be both {values}"
        equalValues: "{ref} 不可能同时是两个 {value}",
        // [Auto-translated] "{ref} cannot be {value} and not be it"
        equalAndNotEqual: "{ref} 不能是 {value} 又不是 它",
        // [Auto-translated] "{ref} cannot be empty and be {value}"
        emptyAndValue: "{ref} 不能空且是 {value}",
        // [Auto-translated] "{ref} cannot be empty and not empty"
        emptyAndNotEmpty: "{ref} 既不能是空的，也不能是空的",
        // [Auto-translated] "{ref} cannot be above {min} and below {max}"
        impossibleBounds: "{ref} 不能高于 {min} 且低于 {max}",
        // [Auto-translated] "{ref} is asked to be one of no value at all"
        emptySet: "{ref} 被要求成为一个毫无价值的人"
      }
    },
    // Scope hints of reference/unknown. {0} is the expression variable the hint is about.
    hints: {
      // [Auto-translated] "\"{0}.\" references are only available inside a matrix cell or a matrix detail panel."
      rowScopePrefix: "“{0}.”的引用仅在矩阵单元或矩阵细节面板内出现。",
      // [Auto-translated] "\"{0}\" is only available inside a matrix cell or a matrix detail panel."
      rowScopeStandalone: "“{0}”仅在矩阵单元或矩阵细节面板内可用。",
      // [Auto-translated] "\"{0}.\" references are only available inside a dynamic panel or a panel container."
      panelScopePrefix: "“{0}.”引用仅在动态面板或面板容器内可用。",
      // [Auto-translated] "\"{0}.\" references are only available inside a dynamic panel."
      panelSiblingPrefix: "“{0}.”的引用仅在动态面板内可用。",
      // [Auto-translated] "\"{0}\" is only available inside a dynamic panel."
      panelStandalone: "“{0}”仅在动态面板内提供。",
      // [Auto-translated] "\"{0}\" is only available inside choice, row and column conditions."
      itemScope: "“{0}”仅在选择、行和列条件内可用。",
      // [Auto-translated] "\"{0}.\" references are only available inside a composite question."
      compositeScopePrefix: "“{0}.”的引用仅存在于综合问题中。",
      // [Auto-translated] "\"{0}\" is not available inside an inArray filter, which runs against the item and then the survey."
      inArrayFilterScope: "“{0}”在 inArray 筛选中不可用，这个筛选器先对项目运行，再对调查结果。",
      // [Auto-translated] "\"{0}\" is a column of this matrix - reference it with the row prefix."
      matrixColumn: "“{0}”是该矩阵中的一列——用行前缀引用它。",
      // [Auto-translated] "\"{0}\" is a question of this dynamic panel - reference it with the panel prefix."
      panelQuestion: "“{0}”是动态面板的问题——用面板前缀来引用它。"
    },
    // Prose the linter reports as a "suggestion" instead of an identifier
    suggestions: {
      // [Auto-translated] "Set inputType: \"number\" on \"{0}\" if it collects numbers."
      setNumberInputType: "如果它收集数字，则将输入类型：“number”设置为“{0}”。",
      // [Auto-translated] "Use \"contains\" or \"anyof\" for multi-select values."
      useContainsOrAnyof: "多重选择的值使用“包含”或“任意”。"
    },
    // Terms the linter splices into a message as a raw code identifier
    terms: {
      containerKind: {
        // [Auto-translated] "page"
        page: "页面",
        // [Auto-translated] "panel"
        panel: "小组"
      },
      // which of the three name properties shadows a built-in variable
      nameKind: {
        // [Auto-translated] "name"
        name: "名称",
        // [Auto-translated] "valueName"
        valueName: "valueName",
        // [Auto-translated] "name"
        calculatedValue: "名称"
      },
      // the owner of a shadowed name, when the finding carries no element type
      nameOwner: {
        // [Auto-translated] "calculated value"
        calculatedValue: "计算价值",
        // [Auto-translated] "element"
        default: "元素"
      },
      // the owner of a property, when the JSON gives it no name of its own
      owner: {
        // [Auto-translated] "the survey"
        survey: "调查",
        // [Auto-translated] "the {0}"
        className: "{0}"
      },
      specialItem: {
        // [Auto-translated] "Other"
        other: "其他",
        // [Auto-translated] "None"
        none: "没有",
        // [Auto-translated] "Refuse to answer"
        refuse: "拒绝回答",
        // [Auto-translated] "Don't know"
        dontknow: "不知道"
      },
      deadValidatorEffect: {
        // [Auto-translated] "never fires"
        neverFires: "永远不会开火",
        // [Auto-translated] "rejects every answer"
        rejectsEveryAnswer: "拒绝所有答案",
        // [Auto-translated] "cannot validate"
        default: "无法验证"
      },
      // what the answer's shape does to the validator
      deadValidatorCause: {
        // [Auto-translated] "the question holds no answer to validate"
        noAnswer: "这个问题没有答案可以验证",
        // [Auto-translated] "a length is read off a text value, and this answer has none"
        textLength: "文本值读取长度，而这个答案没有",
        // [Auto-translated] "the answer is not a number and never can be"
        notANumber: "答案不是数字，也永远不可能",
        // [Auto-translated] "a number never matches an e-mail address"
        numberVsEmail: "号码永远不会和电子邮件地址匹配",
        // [Auto-translated] "the answer is not a list of values"
        notAList: "答案不是价值观的清单",
        // [Auto-translated] "the answer is not a value it can check"
        default: "答案不是它能验证的数值"
      },
      valueShape: {
        // [Auto-translated] "an array"
        array: "一个数组",
        // [Auto-translated] "an object"
        object: "一个物体"
      },
      dropdownRowSharer: {
        // [Auto-translated] "a row of matrix"
        matrix: "一排矩阵",
        // [Auto-translated] "an item of multipletext"
        multipletext: "多重文本的一项",
        // [Auto-translated] "a row or item of a question"
        default: "问题的一行或一项"
      },
      sharedValueShape: {
        // [Auto-translated] "an array of objects"
        records: "一组对象",
        // [Auto-translated] "an object"
        object: "一个物体",
        // [Auto-translated] "a plain value"
        plain: "一个普通值",
        // [Auto-translated] "a value"
        default: "一个值"
      },
      // the shapes the two ends of a copyvalue trigger hold
      copyShape: {
        // [Auto-translated] "an array of selected values"
        array: "一组选定的数值",
        // [Auto-translated] "a single value"
        scalar: "一个单一的值",
        // [Auto-translated] "a value"
        default: "一个值"
      },
      // whether a row/panel count falls below its minimum or above its maximum
      countDirection: {
        // [Auto-translated] "below"
        below: "下图",
        // [Auto-translated] "above"
        above: "上图"
      },
      // the verb of element/never-visible, by the number of questions the condition reads
      deadValueClause: {
        // [Auto-translated] "is never visible and never receives a value"
        one: "永远不可见，也永远不接收值",
        // [Auto-translated] "are never visible and never receive a value"
        many: "永远不可见，也永远不接收值"
      },
      targetKind: {
        // [Auto-translated] "question"
        question: "问题",
        // [Auto-translated] "question or variable"
        questionvalue: "问题或变量",
        // [Auto-translated] "page"
        page: "页面"
      },
      triggerVerb: {
        // [Auto-translated] "reads"
        fromName: "阅读次数",
        // [Auto-translated] "navigates to"
        gotoName: "导航至：",
        // [Auto-translated] "sets"
        default: "集合"
      },
      // no "operator" table on purpose: an operator stays the identifier the JSON spells,
      sourceField: {
        // [Auto-translated] "template question"
        paneldynamic: "模板问题",
        // [Auto-translated] "column"
        default: "柱"
      },
      // the noun for the container level an unknown trigger-target segment belongs to
      segmentNoun: {
        // [Auto-translated] "template question"
        paneldynamic: "模板问题",
        // [Auto-translated] "column"
        matrixdynamic: "柱",
        // [Auto-translated] "item"
        multipletext: "项目",
        // [Auto-translated] "row"
        matrix: "划船",
        // [Auto-translated] "row"
        matrixdropdownRow: "划船",
        // [Auto-translated] "column"
        matrixdropdownColumn: "柱",
        // [Auto-translated] "field"
        default: "场地"
      }
    }
  },
  // Localized default JSON for new questions (see settings.toolbox.defaultJSON)
  defaultJson: {
    choices: [
      {
        value: "item1",
        // "Item 1"
        text: "项目1"
      },
      {
        value: "item2",
        // "Item 2"
        text: "项目2"
      },
      {
        value: "item3",
        // "Item 3"
        text: "项目3"
      }
    ],
    columns: [
      {
        value: "column1",
        // "Column 1"
        text: "列 1"
      },
      {
        value: "column2",
        // "Column 2"
        text: "列 2"
      },
      {
        value: "column3",
        // "Column 3"
        text: "列 3"
      }
    ],
    rows: [
      {
        value: "row1",
        // "Row 1"
        text: "行 1"
      },
      {
        value: "row2",
        // "Row 2"
        text: "行 2"
      }
    ],
    matrixColumns: [
      {
        name: "column1",
        // "Column 1"
        title: "列 1"
      },
      {
        name: "column2",
        // "Column 2"
        title: "列 2"
      },
      {
        name: "column3",
        // "Column 3"
        title: "列 3"
      }
    ]
  },
  expressionFunctions: {
    age: {
      // [Auto-translated] "Calculates the number of full years since a birth date."
      description: "计算自出生日期起的完整年数。",
      params: {
        // [Auto-translated] "The date of birth, usually read from a question such as {birthdate}."
        birthdate: "出生日期，通常通过诸如{birthdate}这样的问题读出。"
      }
    },
    avg: {
      // [Auto-translated] "Calculates the average of numbers provided individually or in arrays."
      description: "计算单个或数组中提供的数字的平均值。",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to average."
        values: "单个数字或数组进行平均值。"
      }
    },
    avgInArray: {
      // [Auto-translated] "Calculates the average of the numbers from a specified data field in a collection of items."
      description: "计算指定数据字段中项目集合中数字的平均值。",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "要读取的项目集合，例如多选矩阵、动态矩阵或动态面板答案，引用为“{orders}”。",
        // [Auto-translated] "The quoted name of the data field to average, such as a matrix column or panel question named `'quantity'`."
        valueField: "数据字段的引号名称，例如名为“quantity”的矩阵列或面板问题。",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`."
        filter: "一个通过字段值选择项目的表达式，例如 '{price} > 0'。"
      }
    },
    count: {
      // [Auto-translated] "Counts individual values and array items together, including items in nested arrays. Skips `null` and `undefined`."
      description: "将单个值和数组项一起计数，包括嵌套数组中的项。跳过“null”和“undefined”。",
      params: {
        // [Auto-translated] "Individual values or arrays of values to count."
        values: "要计数的单个值或数组。"
      }
    },
    countInArray: {
      // [Auto-translated] "Counts how many items have a nonempty value in the specified data field."
      description: "统计指定数据字段中有多少项值非空。",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "要读取的项目集合，例如多选矩阵、动态矩阵或动态面板答案，引用为“{orders}”。",
        // [Auto-translated] "The quoted name of the data field to check for a value, such as a matrix column or panel question named `'quantity'`."
        valueField: "用于检查值的数据字段的引号名称，例如名为“quantity”的矩阵列或面板问题。",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`."
        filter: "一个通过字段值选择项目的表达式，例如 '{price} > 0'。"
      }
    },
    currentDate: {
      // [Auto-translated] "Returns the current date and time."
      description: "返回当前日期和时间。"
    },
    currentYear: {
      // [Auto-translated] "Obsolete. Use the year() function instead."
      description: "已过时。请改用 year（） 函数。"
    },
    dateAdd: {
      // [Auto-translated] "Shifts a date by a given number of time units."
      description: "将日期偏移给定的时间单位。",
      params: {
        // [Auto-translated] "The date to shift."
        date: "要调整的日期。",
        // [Auto-translated] "Number of units to add. Use a negative number to subtract."
        numberToAdd: "要加的单位数。使用负数来减。",
        // [Auto-translated] "Unit to add or subtract. Use 'days' (default), 'hours', 'minutes', 'seconds', 'months', or 'years'."
        interval: "要加或减的单位。使用“天”（默认）“、”小时“、”分钟“、”秒“、”月“或”年“。"
      }
    },
    dateDiff: {
      // [Auto-translated] "Measures the difference between two dates in the requested unit."
      description: "衡量请求单元中两个日期之间的差值。",
      params: {
        // [Auto-translated] "The start date for the comparison."
        fromDate: "比较的开始日期。",
        // [Auto-translated] "The end date for the comparison."
        toDate: "比较的结束日期。",
        // [Auto-translated] "Unit of the result. Use 'days' (default), 'hours', 'minutes', 'seconds', 'months', or 'years'."
        interval: "结果的单位。使用“days”（默认）、“hours”、“minutes”、“seconds”、“month”或“years”。"
      }
    },
    day: {
      // [Auto-translated] "Extracts the day of the month from a date as a number from 1 to 31."
      description: "从日期中提取月份中的日期，数字为 1 到 31。",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "日期值，例如 {startDate}。如果省略或空，则使用今天的日期。"
      }
    },
    diffDays: {
      // [Auto-translated] "Obsolete. Use the diffDays() function instead."
      description: "已过时。请改用 diffDays（） 函数。"
    },
    displayValue: {
      // [Auto-translated] "Looks up the display text for a question's answer."
      description: "查找问题答案的显示文本。",
      params: {
        // [Auto-translated] "The quoted name of the question, such as 'q1'."
        questionName: "问题的引用名称，例如“q1”。",
        // [Auto-translated] "The answer to look up, such as a choice's stored value. Uses the current answer if omitted or empty."
        value: "要查找的答案，例如选项的存储值。如果省略或为空，则使用当前答案。"
      }
    },
    getComment: {
      // [Auto-translated] "Returns the comment a respondent entered for a question: the one of a given choice, or of the 'Other' item and the question comment."
      description: "返回受访者为问题输入的评论：即给定选项的评论，或“其他”项目与问题评论的评论。",
      params: {
        // [Auto-translated] "Quoted: 'q1'"
        questionName: "引用：“q1”"
      }
    },
    getDate: {
      // [Auto-translated] "Converts a value to a JavaScript Date."
      description: "将值转换为 JavaScript 日期。",
      params: {
        // [Auto-translated] "A date question's answer or a date string, such as '2026-01-15'."
        value: "日期问题的答案或日期字符串，例如“2026-01-15”。"
      }
    },
    getYear: {
      // [Auto-translated] "Obsolete. Use the year() function instead."
      description: "已过时。请改用 year（） 函数。"
    },
    hasValue: {
      // [Auto-translated] "Returns true when the survey data holds the key, even when its value is empty (\"\", null, {} or []), and false when the key is missing."
      description: "当调查数据持有该键时返回 true，即使其值为空（“”， null， {} 或 []），则返回 false 索引。",
      params: {
        // [Auto-translated] "A value name or a path, quoted: 'q1', 'panel.q1', 'matrix.row1.col1'"
        name: "一个值名或路径，引号为：'q1'， 'panel.q1'， 'matrix.row1.col1'"
      }
    },
    iif: {
      // [Auto-translated] "Chooses between two values based on a condition."
      description: "根据条件在两个值之间选择。",
      params: {
        // [Auto-translated] "An expression that determines which value to return."
        condition: "一个用于确定要返回哪个值的表达式。",
        // [Auto-translated] "The result when the condition is truthy."
        valueIfTrue: "当条件为真时的结果。",
        // [Auto-translated] "The result when the condition is falsy."
        valueIfFalse: "当条件为“falsy”时的结果。"
      }
    },
    isContainerReady: {
      // [Auto-translated] "Returns true if every question in the specified page or panel passes validation."
      description: "如果指定页面或面板中的每个问题都通过验证，则返回 true。",
      params: {
        // [Auto-translated] "The quoted name of the page or panel to validate, such as 'page1'."
        nameOfPanelOrPage: "要验证的页面或面板的引号名称，例如“page1”。"
      }
    },
    isDisplayMode: {
      // [Auto-translated] "Returns true when the survey is in read-only display mode or preview mode."
      description: "当调查处于只读显示模式或预览模式时返回 true。"
    },
    max: {
      // [Auto-translated] "Finds the largest number among individual arguments and array items."
      description: "在单个参数和数组项中查找数量最多的。",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to compare."
        values: "单个数字或数组进行比较。"
      }
    },
    maxInArray: {
      // [Auto-translated] "Finds the largest number in a data field. Returns that number or a value from another field in the same item."
      description: "查找数据字段中最大的数字。返回该数字或同一项目中其他字段中的值。",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "要读取的项目集合，例如多选矩阵、动态矩阵或动态面板答案，引用为“{orders}”。",
        // [Auto-translated] "The quoted name of the data field to compare, such as a matrix column or panel question named `'price'`."
        valueField: "要比较的数据字段的引用名称，例如名为“价格”的矩阵列或面板问题。",
        // [Auto-translated] "A quoted data field name or a filter expression. If you pass a field name, the result comes from the item with the largest number."
        returnFieldOrFilter: "带引号的数据字段名称或筛选表达式。如果传入字段名称，结果来自数字最大的项目。",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`. Use this parameter when `returnFieldOrFilter` specifies a data field."
        filter: "一个通过字段值选择项目的表达式，例如 '{price} > 0'。当 'returnFieldOrFilter' 指定数据字段时，请使用此参数。"
      }
    },
    min: {
      // [Auto-translated] "Finds the smallest number among individual arguments and array items."
      description: "在单个参数和数组项中查找最小的数字。",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to compare."
        values: "单个数字或数组进行比较。"
      }
    },
    minInArray: {
      // [Auto-translated] "Finds the smallest number in a data field. Returns that number or a value from another field in the same item."
      description: "查找数据字段中的最小数字。返回该数字或同一项目中其他字段的值。",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "要读取的项目集合，例如多选矩阵、动态矩阵或动态面板答案，引用为“{orders}”。",
        // [Auto-translated] "The quoted name of the data field to compare, such as a matrix column or panel question named `'price'`."
        valueField: "要比较的数据字段的引用名称，例如名为“价格”的矩阵列或面板问题。",
        // [Auto-translated] "A quoted data field name or a filter expression. If you pass a field name, the result comes from the item with the smallest number."
        returnFieldOrFilter: "带引号的数据字段名称或筛选表达式。如果传入字段名称，结果来自数字最小的项目。",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`. Use this parameter when `returnFieldOrFilter` specifies a data field."
        filter: "一个通过字段值选择项目的表达式，例如 '{price} > 0'。当 'returnFieldOrFilter' 指定数据字段时，请使用此参数。"
      }
    },
    month: {
      // [Auto-translated] "Extracts the month from a date as a number from 1 (January) to 12 (December)."
      description: "从日期中提取月份，作为数字，时间范围为 1（1 月）到 12 日（12 月）。",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "日期值，例如 {startDate}。如果省略或空，则使用今天的日期。"
      }
    },
    propertyValue: {
      // [Auto-translated] "Obsolete. Use a property reference such as `{$q1.visible}` instead."
      description: "已过时。请使用属性引用，例如 '{$q 1.visible}'。",
      params: {
        // [Auto-translated] "The quoted name of the question, such as 'q1'."
        questionName: "问题的引用名称，例如“q1”。",
        // [Auto-translated] "The quoted name of the property to read, such as 'visible'."
        propertyName: "要读取的属性的引用名称，例如“可见”。"
      }
    },
    round: {
      // [Auto-translated] "Rounds a number to the nearest value at the specified precision."
      description: "将数字四舍五入到指定精度下的最接近值。",
      params: {
        // [Auto-translated] "The number to round."
        num: "要四舍五入的数字。",
        // [Auto-translated] "Number of decimal places. Defaults to 0 for rounding to a whole number."
        precision: "小数位数。四舍五入为整数时默认为 0。"
      }
    },
    substring: {
      // [Auto-translated] "Extracts a portion of text using zero-based character positions."
      description: "使用零基字符位置提取部分文本。",
      params: {
        // [Auto-translated] "The text to extract from. Numbers are converted to strings before characters are extracted."
        text: "要提取的文本。数字在提取字符之前先转换为字符串。",
        // [Auto-translated] "Zero-based position of the first character to include."
        start: "第一个要包含的字符的零基位置。",
        // [Auto-translated] "Zero-based position of the first character to leave out. Defaults to the end of the text."
        end: "第一个要省略的字符的零基位置。默认为文本结尾。"
      }
    },
    sum: {
      // [Auto-translated] "Adds numbers from individual arguments and arrays, including nested arrays."
      description: "从单个参数和数组（包括嵌套数组）中添加数字。",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to add."
        values: "要加的单个数字或数字数组。"
      }
    },
    sumInArray: {
      // [Auto-translated] "Adds the numbers from a specified data field in a collection of items."
      description: "将指定数据字段中的数字相加于一组项目中的数据。",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "要读取的项目集合，例如多选矩阵、动态矩阵或动态面板答案，引用为“{orders}”。",
        // [Auto-translated] "The quoted name of the data field to sum, such as a matrix column or panel question named `'total'`."
        dataFieldName: "要求和的数据字段的引号名称，例如名为“total”的矩阵列或面板问题。",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`."
        filter: "一个通过字段值选择项目的表达式，例如 '{price} > 0'。"
      }
    },
    today: {
      // [Auto-translated] "Returns today's date with the time set to `00:00:00.000`. You can add or subtract days."
      description: "返回今天的日期，时间设置为“00：00：00.000”。您可以添加或减去天数。",
      params: {
        // [Auto-translated] "Days to shift from today. Defaults to 0. Use -1 for yesterday."
        daysToAdd: "从今天起调整天数。默认为 0。昨天使用 -1。"
      }
    },
    trunc: {
      // [Auto-translated] "Discards digits beyond the specified number of decimal places."
      description: "丢弃超过指定小数位数的数字。",
      params: {
        // [Auto-translated] "The number to truncate."
        num: "要截断的数字。",
        // [Auto-translated] "Number of decimal places to keep. Defaults to 0 to keep only the integer part."
        precision: "保留小数点数。默认为 0，只保留整数部分。"
      }
    },
    weekday: {
      // [Auto-translated] "Extracts the day of the week from a date as a number from 0 (Sunday) to 6 (Saturday)."
      description: "从日期中提取星期几，数字从 0（周日）到 6（周六）。",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "日期值，例如 {startDate}。如果省略或空，则使用今天的日期。"
      }
    },
    year: {
      // [Auto-translated] "Extracts the calendar year from a date."
      description: "从日期提取日历年份。",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "日期值，例如 {startDate}。如果省略或空，则使用今天的日期。"
      }
    }
  }
};

setupLocale({ localeCode: "zh-cn", strings: simplifiedChineseTranslation });