import { setupLocale } from "survey-creator-core";

export var htStrings = {
  // survey templates
  survey: {
    // "Duplicate"
    duplicate: "Diplike"
  },
  // Creator tabs
  tabs: {
    // "Preview"
    preview: "Aperçu",
    // "Themes"
    theme: "Tèm",
    // "Translations"
    translation: "Tradiksyon",
    // [Auto-translated] "Designer"
    designer: "Designer",
    // "JSON Editor"
    json: "JSON Editè",
    // "Logic"
    logic: "Lojik"
  },
  // Question types
  qt: {
    // [Auto-translated] "Default"
    default: "Default",
    // "Checkboxes"
    checkbox: "Bwat chèk",
    // "Long Text"
    comment: "Tèks Long",
    // [Auto-translated] "Rich Text"
    richtext: "Rich Text",
    // "Image Picker"
    imagepicker: "Seleksyon imaj",
    // "Ranking"
    ranking: "Klasman",
    // "Image"
    image: "Imaj",
    // [Auto-translated] "Dropdown"
    dropdown: "Dropdown",
    // "Multi-Select Dropdown"
    tagbox: "Multi-Chwazi Dropdown",
    // "File Upload"
    file: "Fichye Upload",
    // [Auto-translated] "HTML"
    html: "HTML",
    // "Single-Select Matrix"
    matrix: "Single-Chwazi Matrice",
    // "Multi-Select Matrix"
    matrixdropdown: "Multi-Chwazi Matris",
    // "Dynamic Matrix"
    matrixdynamic: "Matrice dinamik",
    // "Multiple Textboxes"
    multipletext: "Bwat tèks miltip",
    // "Panel"
    panel: "Panèl",
    // "Dynamic Panel"
    paneldynamic: "Panèl dinamik",
    // "Radio Button Group"
    radiogroup: "Gwoup bouton radyo",
    // "Rating Scale"
    rating: "Echèl Rating",
    // [Auto-translated] "Slider"
    slider: "Glise",
    // "Single-Line Input"
    text: "Yon sèl-liy Antre",
    // "Yes/No (Boolean)"
    boolean: "Wi/Non (Boolean)",
    // "Expression (read-only)"
    expression: "Ekspresyon (li sèlman)",
    // "Signature"
    signaturepad: "Siyati",
    // [Auto-translated] "Filter"
    filter: "Filtè",
    // "Button Group"
    buttongroup: "Gwoup bouton"
  },
  toolboxCategories: {
    // "General"
    general: "Jeneral",
    // "Choice Questions"
    choice: "Kesyon chwa",
    // "Text Input Questions"
    text: "Kesyon Antre Tèks",
    // "Containers"
    containers: "Kontenè",
    // "Matrix Questions"
    matrix: "Kesyon Matris",
    // "Misc"
    misc: "Misk"
  },
  // Strings in SurveyJS Creator
  ed: {
    // [Auto-translated] "Default ({0})"
    defaultLocale: "Default ({0})",
    // "Settings"
    settings: "Anviwònman",
    // "Open settings"
    settingsTooltip: "Louvri paramèt yo",
    // "Survey Settings"
    surveySettings: "Anviwònman Sondaj",
    // "Survey settings"
    surveySettingsTooltip: "Anviwònman sondaj",
    // "Theme Settings"
    themeSettings: "Anviwònman tèm",
    // "Theme settings"
    themeSettingsTooltip: "Anviwònman tèm",
    // "Creator Settings"
    creatorSettingTitle: "Anviwònman kreyatè",
    // "Show Panel"
    showPanel: "Montre Panel",
    // "Hide Panel"
    hidePanel: "Kache Panel",
    // "Select previous"
    prevSelected: "Chwazi anvan",
    // "Select next"
    nextSelected: "Chwazi pwochen",
    // "Focus previous"
    prevFocus: "Konsantre anvan",
    // "Focus next"
    nextFocus: "Konsantre pwochen",
    // "Survey"
    surveyTypeName: "Sondaj",
    // "Page"
    pageTypeName: "Paj",
    // "page"
    newPageName: "paj",
    // "question"
    newQuestionName: "kesyon",
    // "panel"
    newPanelName: "panèl",
    // "Preview Survey Again"
    testSurveyAgain: "Preview Sondaj Ankò",
    // "You had to navigate to"
    navigateToMsg: "Ou te oblije navige nan",
    // "Save Survey"
    saveSurvey: "Save Sondaj",
    // "Save Survey"
    saveSurveyTooltip: "Save Sondaj",
    // "Save Theme"
    saveTheme: "Sove tèm",
    // "Save Theme"
    saveThemeTooltip: "Sove tèm",
    // "Hide errors"
    jsonHideErrors: "Kache erè",
    // "Show errors"
    jsonShowErrors: "Montre erè",
    // [Auto-translated] "Fix error"
    jsonFixError: "Ranje erè",
    // [Auto-translated] "The survey JSON must be an object."
    jsonRootNotObject: "JSON sondaj la dwe yon objè.",
    // "Undo"
    undo: "Defèt",
    // "Redo"
    redo: "Refè",
    // "Expand"
    expandTooltip: "Elaji",
    // "Collapse"
    collapseTooltip: "Tonbe",
    // "Expand All"
    expandAllTooltip: "Elaji tout",
    // "Collapse All"
    collapseAllTooltip: "Efondre tout",
    // "Zoom In"
    zoomInTooltip: "Zoom nan",
    // "Zoom to 100%"
    zoom100Tooltip: "Zoom a 100%",
    // [Auto-translated] "Zoom Out"
    zoomOutTooltip: "Rale soti",
    // "Lock expand/collapse state for questions"
    lockQuestionsTooltip: "Fèmen eta agrandi/effondreman pou kesyon yo",
    // "Show more"
    showMoreChoices: "Montre plis",
    // "Show less"
    showLessChoices: "Montre mwens",
    // [Auto-translated] "Unknown function: \"{0}\"."
    expressionUnknownFunction: "Fonksyon enkoni: \"{0}\".",
    // [Auto-translated] "Unknown functions: \"{0}\"."
    expressionUnknownFunctions: "Fonksyon enkoni: \"{0}\".",
    // [Auto-translated] "Unknown variable: \"{0}\"."
    expressionUnknownVariable: "Varyab enkoni: \"{0}\".",
    // [Auto-translated] "Unknown variables: \"{0}\"."
    expressionUnknownVariables: "Varyab enkoni: \"{0}\".",
    // [Auto-translated] "Syntax error."
    expressionSyntaxError: "Erè sentaks",
    // [Auto-translated] "Semantic error."
    expressionSemanticsError: "Erè semantik",
    // [Auto-translated] "Did you mean {0}?"
    expressionDidYouMean: "Ou te vle di {0}?",
    // [Auto-translated] "Insert question or variable"
    expressionInsertVariable: "Mete kesyon oswa varyab",
    // [Auto-translated] "Insert function"
    expressionInsertFunction: "Fonksyon insert",
    // [Auto-translated] "Type to search..."
    expressionPickerSearchPlaceholder: "Tape pou chèche...",
    // [Auto-translated] "Suggestions"
    expressionSuggestions: "Sijesyon",
    // [Auto-translated] "Returns: {0}"
    expressionFunctionReturns: "Retounen: {0}", // {0} the function's return type
    // [Auto-translated] "Show details"
    expressionShowDetails: "Detay montre a",
    // [Auto-translated] "Hide details"
    expressionHideDetails: "Kache detay yo",
    // "Toolbox"
    toolbox: "Bwat zouti",
    // [Auto-translated] "Search"
    toolboxSearch: "Fouye",
    // "Type to search..."
    toolboxFilteredTextPlaceholder: "Tape pou chèche...",
    // "No results found"
    toolboxNoResultsFound: "Pa gen rezilta yo jwenn",
    // [Auto-translated] "No properties to display"
    propertyGridEmptySurveyText: "Pa gen pwopriyete yo montre",
    // "Type to search..."
    propertyGridFilteredTextPlaceholder: "Tape pou chèche...",
    // "No results found"
    propertyGridNoResultsFound: "Pa gen rezilta yo jwenn",
    // "Start configuring your form"
    propertyGridPlaceholderTitle: "Kòmanse konfigirasyon fòm ou a",
    // "Click any category icon to explore survey settings. Additional settings will become available once you add a survey element to the design surface."
    propertyGridPlaceholderDescription: "Klike sou nenpòt ikòn kategori pou eksplore anviwònman sondaj la. Anviwònman adisyonèl yo ap disponib yon fwa ou ajoute yon eleman sondaj sou sifas konsepsyon an.",
    // "Survey Results "
    surveyResults: "Rezilta Sondaj",
    // "As Table"
    surveyResultsTable: "Kòm Tablo",
    // "As JSON"
    surveyResultsJson: "Kòm JSON",
    // "Question Title"
    resultsTitle: "Tit kesyon",
    // "Question Name"
    resultsName: "Non Kesyon an",
    // "Answer Value"
    resultsValue: "Valè Repons",
    // "Display Value"
    resultsDisplayValue: "Montre valè",
    // "Modified"
    modified: "Modifye",
    // "Saving"
    saving: "Ekonomize",
    // "Saved"
    saved: "Sove",
    // "Error! Editor content is not saved."
    saveError: "Erè! Kontni editè a pa sove.",
    // "Theme Settings"
    themePropertyGridTitle: "Anviwònman tèm",
    // "Add Language"
    addLanguageTooltip: "Ajoute Lang",
    // "Languages"
    translationLanguages: "Lang",
    // "Are you certain you wish to delete all strings for this language?"
    translationDeleteLanguage: "Èske w sèten ou vle efase tout kòd pou lang sa a?",
    // "Select language to translate"
    translationAddLanguage: "Chwazi lang pou tradui",
    // "All Strings"
    translationShowAllStrings: "Tout fisèl",
    // "Used Strings Only"
    translationShowUsedStringsOnly: "Itilize kòd sèlman",
    // [Auto-translated] "Used Strings"
    translationUsedStrings: "Kòd Itilize",
    // [Auto-translated] "Strings to show"
    translationStringsFilter: "Kòd pou montre",
    // "All Pages"
    translationShowAllPages: "Tout Paj",
    // "No strings to translate. Please change the filter."
    translationNoStrings: "Pa gen kòd pou tradui. Tanpri chanje filtè a.",
    // "Export to CSV"
    translationExportToSCVButton: "Ekspòte nan CSV",
    // "Import from CSV"
    translationImportFromSCVButton: "Enpòte soti nan CSV",
    // "Auto-translate All"
    translateUsigAI: "Oto-tradui Tout",
    // "Translate from: "
    translateUsigAIFrom: "Tradui soti nan:",
    // [Auto-translated] "Translate remaining strings"
    translateRemainingStrings: "Tradwi fisèl ki rete yo",
    // "Untranslated strings"
    translationDialogTitle: "Fisèl ki pa tradui",
    // "Merge {0} with default locale"
    translationMergeLocaleWithDefault: "Rantre {0} ak lokalizasyon default",
    // "Translation..."
    translationPlaceHolder: "Tradiksyon...",
    // "Source: "
    translationSource: "Sous:",
    // "Target: "
    translationTarget: "Sib:",
    // [Auto-translated] "Element"
    translationColumnElement: "Eleman",
    // [Auto-translated] "String"
    translationColumnString: "String",
    // [Auto-translated] "Source language"
    translationSourceLanguage: "Lang sous la",
    // [Auto-translated] "Target language"
    translationTargetLanguage: "Lang sib",
    // [Auto-translated] "{0} of {1} strings translated"
    translationProgress: "{0} nan {1} strings tradui",
    // [Auto-translated] "Are you certain you wish to delete all translated strings for the selected language?"
    translationClearProgress: "Èske ou sèten ou vle efase tout fisèl tradui pou lang lan chwazi?",
    // [Auto-translated] "Form"
    translationSideBySideViewForm: "Fòm",
    // [Auto-translated] "Grid"
    translationSideBySideViewGrid: "Kadriyaj",
    // [Auto-translated] "View"
    translationView: "Gade",
    // [Auto-translated] "Translate Manually"
    translationTranslateManually: "Tradui Manyèlman",
    // [Auto-translated] "Clear All"
    translationClearAll: "Efase Tout",
    // [Auto-translated] "Clear all translations for {0}?"
    translationClearAllTitle: "Efase tout tradiksyon pou {0}?",
    // [Auto-translated] "You can restore these translations with Undo."
    translationClearAllMessage: "Ou ka retabli tradiksyon sa yo ak “Defèt”.",
    // [Auto-translated] "Actions"
    translationActions: "Aksyon",
    // [Auto-translated] "Download as CSV"
    translationDownloadCSV: "Telechaje kòm CSV",
    // [Auto-translated] "Translate strings"
    translateStrings: "Tradwi strings",
    // [Auto-translated] "Survey Strings"
    translationSurveyStrings: "Sondaj strings",
    // [Auto-translated] "No strings to translate"
    translationStateNothingToTranslate: "Pa gen strings pou tradui",
    // [Auto-translated] "All strings are translated"
    translationStateAllTranslated: "Tout strings yo tradui",
    // [Auto-translated] "{0} strings are not translated"
    translationStateUntranslated: "{0} strings yo pa tradui",
    // "YouTube links are not supported."
    translationYouTubeNotSupported: "Lyen YouTube yo pa sipòte.",
    // "Export"
    themeExportButton: "Ekspòtasyon",
    // "Import"
    themeImportButton: "Enpòte",
    // "Export"
    surveyJsonExportButton: "Ekspòtasyon",
    // "Import"
    surveyJsonImportButton: "Enpòte",
    // "Copy to clipboard"
    surveyJsonCopyButton: "Kopi nan clipboard",
    // [Auto-translated] "Format JSON"
    surveyJsonFormatButton: "Fòma JSON",
    // "Reset theme settings to default"
    themeResetButton: "Reyajiste anviwònman tèm nan default",
    // "Do you really want to reset the theme? All your customizations will be lost."
    themeResetConfirmation: "Ou reyèlman vle Reyajiste tèm nan? Tout personnalisation ou yo pral pèdi.",
    // "Yes, reset the theme"
    themeResetConfirmationOk: "Wi, reset tèm nan",
    // "Add Question"
    addNewQuestion: "Ajoute Kesyon",
    // [Auto-translated] "Select question type"
    selectQuestionType: "Chwazi kalite kesyon",
    // "Select page..."
    selectPage: "Chwazi paj...",
    // "Choices are copied from"
    carryForwardChoicesCopied: "Chwa yo kopye nan",
    // "Choices are loaded from a web service."
    choicesLoadedFromWebText: "Chwa yo chaje nan yon sèvis entènèt.",
    // "Go to settings"
    choicesLoadedFromWebLinkText: "Ale nan paramèt",
    // "Preview of loaded choice options"
    choicesLoadedFromWebPreviewTitle: "Preview nan opsyon chwa chaje",
    // [Auto-translated] "Edit expression"
    expressionBannerLinkText: "Edit ekspresyon",
    // "HTML content will be here."
    htmlPlaceHolder: "Kontni HTML yo pral isit la.",
    // "Drop a question from the toolbox here."
    panelPlaceHolder: "Depoze yon kesyon nan bwat zouti a isit la.",
    // "The survey is empty. Drag an element from the toolbox or click the button below."
    surveyPlaceHolder: "Sondaj la vid. Trennen yon eleman nan bwat zouti a oswa klike sou bouton ki anba a.",
    // "The page is empty. Drag an element from the toolbox or click the button below."
    pagePlaceHolder: "Paj la vid. Trennen yon eleman nan bwat zouti a oswa klike sou bouton ki anba a.",
    // "Drag and drop an image here or click the button below and choose an image to upload"
    imagePlaceHolder: "Trennen epi depoze yon imaj isit la oswa klike sou bouton ki anba a epi chwazi yon imaj pou telechaje",
    // "Click the \"Add Question\" button below to start creating your form."
    surveyPlaceHolderMobile: "Klike sou bouton \"Ajoute Kesyon\" ki anba a pou kòmanse kreye fòm ou a.",
    // "Your form is empty"
    surveyPlaceholderTitle: "Fòm ou a vid",
    // "Your form is empty"
    surveyPlaceholderTitleMobile: "Fòm ou a vid",
    // "Drag an element from the toolbox or click the button below."
    surveyPlaceholderDescription: "Trennen yon eleman nan bwat zouti a oswa klike sou bouton ki anba a.",
    // "Drag an element from the toolbox or click the button below."
    surveyPlaceholderDescriptionMobile: "Trennen yon eleman nan bwat zouti a oswa klike sou bouton ki anba a.",
    // "No preview"
    previewPlaceholderTitle: "Pa gen preview",
    // "No preview"
    previewPlaceholderTitleMobile: "Pa gen preview",
    // "The survey doesn't contain any visible elements."
    previewPlaceholderDescription: "Sondaj la pa genyen okenn eleman vizib.",
    // "The survey doesn't contain any visible elements."
    previewPlaceholderDescriptionMobile: "Sondaj la pa genyen okenn eleman vizib.",
    // "No strings to translate"
    translationsPlaceholderTitle: "Pa gen kòd pou tradui",
    // "No strings to translate"
    translationsPlaceholderTitleMobile: "Pa gen kòd pou tradui",
    // "Add elements to your form or change the strings filter in the toolbar."
    translationsPlaceholderDescription: "Ajoute eleman nan fòm ou a oswa chanje filtè fisèl yo nan ba zouti a.",
    // "Add elements to your form or change the strings filter in the toolbar."
    translationsPlaceholderDescriptionMobile: "Ajoute eleman nan fòm ou a oswa chanje filtè fisèl yo nan ba zouti a.",
    // "Click the \"Add Question\" button below to add a new element to the page."
    pagePlaceHolderMobile: "Klike sou bouton \"Ajoute Kesyon\" ki anba a pou ajoute yon nouvo eleman nan paj la.",
    // "Click the \"Add Question\" button below to add a new element to the panel."
    panelPlaceHolderMobile: "Klike sou bouton \"Ajoute Kesyon\" ki anba a pou ajoute yon nouvo eleman nan panèl la.",
    // "Click the button below and choose an image to upload"
    imagePlaceHolderMobile: "Klike sou bouton ki anba a epi chwazi yon imaj pou w telechaje",
    // "Choose Image"
    imageChooseImage: "Chwazi Imaj",
    // "Add {0}"
    addNewTypeQuestion: "Ajoute {0}", // {0} is localizable question type
    // [Auto-translated] "[LOGO]"
    chooseLogoPlaceholder: "[LOGO]",
    // [Auto-translated] "Upload logo"
    chooseLogoAriaLabel: "Voye logo",
    // "Item "
    choices_Item: "Atik",
    // "Select a file"
    selectFile: "Chwazi yon fichye",
    // "Remove the file"
    removeFile: "Retire fichye a",
    lg: {
      // "Add New Rule"
      addNewItem: "Ajoute Nouvo Règ",
      // "Create a rule to customize the flow of the survey."
      empty_tab: "Kreye yon règ pou personnaliser flux sondaj la.",
      // "No logical rules"
      logicPlaceholderTitle: "Pa gen règ ki lojik",
      // "No logical rules"
      logicPlaceholderTitleMobile: "Pa gen règ ki lojik",
      // "Create a rule to customize the flow of the survey."
      logicPlaceholderDescription: "Kreye yon règ pou personnaliser flux sondaj la.",
      // "Create a rule to customize the flow of the survey."
      logicPlaceholderDescriptionMobile: "Kreye yon règ pou personnaliser flux sondaj la.",
      // "Show/hide page"
      page_visibilityName: "Montre/kache paj",
      // "Enable/disable page"
      page_enableName: "Aktive/enfim paj",
      // "Make page required"
      page_requireName: "Fè paj obligatwa",
      // "Show/hide panel"
      panel_visibilityName: "Montre/kache panèl",
      // "Enable/disable panel"
      panel_enableName: "Pèmèt/enfim panèl",
      // "Make panel required"
      panel_requireName: "Fè panèl obligatwa",
      // "Show/hide question"
      question_visibilityName: "Montre/kache kesyon",
      // "Enable/disable question"
      question_enableName: "Aktive/enfim kesyon",
      // "Make question required"
      question_requireName: "Fè kesyon yo mande yo",
      // "Reset question value"
      question_resetValueName: "Reyajiste valè kesyon an",
      // "Set question value"
      question_setValueName: "Mete valè kesyon an",
      // "Show/hide column"
      column_visibilityName: "Montre/kache kolòn",
      // "Enable/disable column"
      column_enableName: "Pèmèt/enfim kolòn",
      // "Make column required"
      column_requireName: "Fè kolòn obligatwa",
      // "Reset column value"
      column_resetValueName: "Reyajiste valè kolòn",
      // "Set column value"
      column_setValueName: "Mete valè kolòn",
      // "Complete survey"
      trigger_completeName: "Ranpli sondaj",
      // "Set answer"
      trigger_setvalueName: "Mete repons",
      // "Copy answer"
      trigger_copyvalueName: "Kopi repons",
      // "Skip to question"
      trigger_skipName: "Ale nan kesyon",
      // "Run expression"
      trigger_runExpressionName: "Kouri ekspresyon",
      // "Set \"Thank You\" page markup"
      completedHtmlOnConditionName: "Mete makè paj \"Mèsi\".",
      // "Make the page visible when the logical expression evaluates to true. Otherwise, keep the page invisible."
      page_visibilityDescription: "Fè paj la vizib lè ekspresyon lojik la evalye vre. Sinon, kenbe paj la envizib.",
      // "Make the page visible when the logical expression evaluates to true. Otherwise, keep the panel invisible."
      panel_visibilityDescription: "Fè paj la vizib lè ekspresyon lojik la evalye vre. Sinon, kenbe panèl la envizib.",
      // "Make the panel and all elements inside it enabled when the logical expression evaluates to true. Otherwise, keep them disabled."
      panel_enableDescription: "Fè panèl la ak tout eleman andedan li yo aktive lè ekspresyon lojik la evalye vre. Sinon, kenbe yo enfim.",
      // "Make the question visible when the logical expression evaluates to true. Otherwise, keep the question invisible."
      question_visibilityDescription: "Fè kesyon an vizib lè ekspresyon lojik la evalye vre. Sinon, kenbe kesyon an envizib.",
      // "Make the question enabled when the logical expression evaluates to true. Otherwise, keep the question disabled."
      question_enableDescription: "Fè kesyon an aktive lè ekspresyon lojik la evalye a vre. Sinon, kenbe kesyon an enfim.",
      // "Question becomes required when the logical expression evaluates to true."
      question_requireDescription: "Kesyon an vin obligatwa lè ekspresyon lojik la evalye a vre.",
      // "When the logical expression evaluates to true, the survey ends, and the respondent sees the \"Thank you\" page."
      trigger_completeDescription: "Lè ekspresyon lojik la evalye a vre, sondaj la fini, epi moun ki reponn a wè paj \"Mèsi\" la.",
      // "When question values used in the logical expression are changed, and the expression evaluates to true, the specified value is assigned to the selected question."
      trigger_setvalueDescription: "Lè valè kesyon yo itilize nan ekspresyon lojik la chanje, epi ekspresyon an evalye a vre, valè espesifye yo asiyen nan kesyon yo chwazi a.",
      // "When question values used in the logical expression are changed, and the expression evaluates to true, the value of the selected question is copied to another question."
      trigger_copyvalueDescription: "Lè valè kesyon yo itilize nan ekspresyon lojik la chanje, epi ekspresyon an evalye a vre, valè kesyon yo chwazi a kopye nan yon lòt kesyon.",
      // "When the logical expression evaluates to true, the survey focuses/jumps to the selected question."
      trigger_skipDescription: "Lè ekspresyon lojik la evalye a vre, sondaj la konsantre/sote sou kesyon yo chwazi a.",
      // "When the logical expression evaluates to true, the survey evaluates another expression. Optionally, the result of the latter expression can be assigned as a value to the selected question"
      trigger_runExpressionDescription: "Lè ekspresyon lojik la evalye a vre, sondaj la evalye yon lòt ekspresyon. Opsyonèlman, rezilta dènye ekspresyon an ka bay kòm yon valè nan kesyon yo chwazi a",
      // "If the logical expression evaluates to true, the \"Thank You\" page displays the specified content."
      completedHtmlOnConditionDescription: "Si ekspresyon lojik la evalye vre, paj \"Mèsi\" montre kontni espesifye a.",
      // "New rule"
      itemEmptyExpressionText: "Nouvo règ",
      // "make page {0} visible"
      page_visibilityText: "fè paj {0} vizib", // {0} page name
      // "make panel {0} visible"
      panel_visibilityText: "fè panèl {0} vizib", // {0} panel name
      // "make panel {0} enable"
      panel_enableText: "fè panèl {0} pèmèt", // {0} panel name
      // "make question {0} visible"
      question_visibilityText: "fè kesyon {0} vizib", // {0} question name
      // "make question {0} enable"
      question_enableText: "fè kesyon {0} pèmèt", // {0} question name
      // "make question {0} required"
      question_requireText: "fè kesyon {0} obligatwa", // {0} question name
      // "reset value for question: {0}"
      question_resetValueText: "Reyajiste valè pou kesyon: {0}", // {0} question name.
      // "assign value: {1} to question: {0}"
      question_setValueText: "bay valè: {1} poze kesyon: {0}", // {0} question name and {1} setValueExpression
      // "make column {0} of question {1} visible"
      column_visibilityText: "fè kolòn {0} nan kesyon {1} vizib", // {0} column name, {1} question name
      // "make column {0} of question {1} enable"
      column_enableText: "fè kolòn {0} nan kesyon {1} pèmèt", // {0} column name, {1} question name
      // "make column {0} of question {1} required"
      column_requireText: "fè kolòn {0} nan kesyon {1} obligatwa", // {0} column name, {1} question name
      // "reset cell value for column: {0}"
      column_resetValueText: "Reyajiste valè selilè pou kolòn: {0}", // {0} column name
      // "assign cell value: {1} to column: {0}"
      column_setValueText: "bay valè selilè: {1} nan kolòn: {0}", // {0} column name and {1} setValueExpression
      // "An expression whose result will be assigned to the target question."
      setValueExpressionPlaceholder: "Yon ekspresyon ki gen rezilta yo pral asiyen nan kesyon sib la.",
      // [Auto-translated] "Enter a value..."
      calculatedValuePlaceholder: "Antre yon valè...",
      // "survey becomes completed"
      trigger_completeText: "sondaj la fini",
      // "set into question: {0} value {1}"
      trigger_setvalueText: "mete an kesyon: {0} valè {1}", // {0} question name, {1} setValue
      // "clear question value: {0}"
      trigger_setvalueEmptyText: "valè kesyon klè: {0}", // {0} question name
      // "copy into question: {0} value from question {1}"
      trigger_copyvalueText: "kopye nan kesyon: {0} valè nan kesyon an {1}", // {0} and {1} question names
      // "survey skip to the question {0}"
      trigger_skipText: "sondaj ale nan kesyon an {0}", // {0} question name
      // "run expression: '{0}'"
      trigger_runExpressionText1: "kouri ekspresyon: '{0}'", // {0} the expression
      // " and set its result into question: {0}"
      trigger_runExpressionText2: "epi mete rezilta li an kesyon: {0}", // {0} question name
      // "show custom text for the \"Thank You\" page."
      completedHtmlOnConditionText: "montre tèks koutim pou paj \"Mèsi\".",
      // "All Questions"
      showAllQuestions: "Tout Kesyon",
      // "All Action Types"
      showAllActionTypes: "Tout kalite aksyon",
      // "Condition(s)"
      conditions: "Kondisyon (yo)",
      // "Action(s)"
      actions: "Aksyon (yo)",
      // "Define action(s)"
      actionsEditorTitle: "Defini aksyon (yo)",
      // "Delete Action"
      deleteAction: "Efase Aksyon",
      // "Add Action"
      addNewAction: "Ajoute Aksyon",
      // "Select action..."
      selectedActionCaption: "Chwazi aksyon...",
      // "The logic expression is empty or invalid. Please correct it."
      expressionInvalid: "Ekspresyon lojik la vid oswa envalid. Tanpri korije li.",
      // "Please fix issues in your action(s)."
      actionInvalid: "Tanpri ranje pwoblèm nan aksyon ou (yo).",
      // "Logical rules are incomplete"
      uncompletedRule_title: "Règ lojik yo enkonplè",
      // "You have not completed some of the logical rules. If you leave the tab now, the changes will be lost. Do you still want to leave the tab without completing the changes?"
      uncompletedRule_text: "Ou poko ranpli kèk nan règ lojik yo. Si ou kite tab la kounye a, chanjman yo pral pèdi. Èske ou toujou vle kite tab la san w pa konplete chanjman yo?",
      // "Yes"
      uncompletedRule_apply: "Wi",
      // "No, I want to complete the rules"
      uncompletedRule_cancel: "Non, mwen vle ranpli règ yo"
    }
  },
  // Host application variables
  vp: {
    // [Auto-translated] "Variable preset"
    selectorTitle: "Varyab prereglaj",
    // [Auto-translated] "None"
    noPreset: "Pa gen yonn",
    // [Auto-translated] "View variable values"
    view: "Gade valè varyab yo",
    // [Auto-translated] "Variable values"
    viewTitle: "Valè varyab yo",
    // [Auto-translated] "Manage presets"
    edit: "Jere prereglaj",
    // [Auto-translated] "Variable Presets"
    editorTitle: "Varyab Prereglaj",
    // [Auto-translated] "Preset"
    presetName: "Prereglaj",
    // [Auto-translated] "Description"
    presetDescription: "Deskripsyon",
    // [Auto-translated] "Add preset"
    addPreset: "Ajoute prereglaj",
    // [Auto-translated] "New preset"
    newPresetName: "Nouvo prereglaj",
    // [Auto-translated] "Delete preset"
    deletePreset: "Efase prereglaj",
    // [Auto-translated] "Back"
    back: "Do",
    // [Auto-translated] "A preset with this name already exists"
    presetNameIsNotUnique: "Yon prereglaj ki gen non sa a deja egziste",
    // [Auto-translated] "Enter a preset name"
    presetNameIsEmpty: "Antre yon non prereglaj",
    // [Auto-translated] "Preset"
    listNameColumn: "Prereglaj",
    // [Auto-translated] "Description"
    listDescriptionColumn: "Deskripsyon"
  },
  // AI assistant for expressions and conditions
  aiex: {
    // [Auto-translated] "Expression Assistant"
    title: "Asistan ekspresyon",
    // [Auto-translated] "Write with AI"
    actionTitle: "Ekri ak AI",
    // [Auto-translated] "Describe what the expression should do"
    promptTitle: "Dekri sa ekspresyon an dwe fè",
    // [Auto-translated] "For example: show this question when the respondent is 18 or older"
    promptPlaceholder: "Pa egzanp: montre kesyon sa a lè moun ki repond la gen 18 ane oswa plis",
    // [Auto-translated] "Describe the condition in words"
    promptLineTitle: "Dekri kondisyon an mo",
    // [Auto-translated] "Generate"
    generate: "Jenere",
    // [Auto-translated] "Refine"
    refine: "Rafine",
    // [Auto-translated] "Explain"
    explain: "Eksplike",
    // [Auto-translated] "Stop"
    stop: "Rete",
    // [Auto-translated] "Accept"
    accept: "Aksepte",
    // [Auto-translated] "Reject"
    reject: "Rejte",
    // [Auto-translated] "Apply fix: {0}"
    applyFix: "Aplike ranje: {0}",
    // [Auto-translated] "Current expression"
    currentExpression: "Ekspresyon aktyèl",
    // [Auto-translated] "Suggested expression"
    newExpression: "Sijere ekspresyon",
    // [Auto-translated] "Reads as"
    readsAs: "li kòm",
    // [Auto-translated] "The assistant's explanation"
    explanation: "Eksplikasyon asistan an",
    // [Auto-translated] "Check results"
    findings: "Tcheke rezilta yo",
    // [Auto-translated] "Error"
    severityError: "Erè",
    // [Auto-translated] "Warning"
    severityWarning: "Avètisman",
    // [Auto-translated] "Info"
    severityInfo: "Enfòmasyon sou",
    // [Auto-translated] "in \"{0}\""
    inAction: "nan \"{0}\"",
    // [Auto-translated] "Describe the expression and select Generate."
    statusReady: "Dekri ekspresyon an epi chwazi jenere",
    // [Auto-translated] "Waiting for the assistant..."
    statusLoading: "Ap tann pou asistan an...",
    // [Auto-translated] "The request was cancelled."
    statusCancelled: "Demann lan te anile",
    // [Auto-translated] "The assistant reported: {0}"
    statusError: "Asistan an rapòte: {0}",
    // [Auto-translated] "The assistant did not suggest an expression."
    statusEmpty: "Asistan an pa t 'sijere yon ekspresyon.",
    // [Auto-translated] "Review the suggested expression."
    statusReview: "Revize ekspresyon sijere a.",
    // [Auto-translated] "The assistant explained the current expression."
    statusExplained: "Asistan an eksplike ekspresyon aktyèl la.",
    // [Auto-translated] "The suggested expression has errors and cannot be accepted."
    blockedByErrors: "Ekspresyon an sijere gen erè epi yo pa ka aksepte.",
    // [Auto-translated] "The suggested expression could not be checked for every place it is written to, so it cannot be accepted."
    notChecked: "Ekspresyon an sijere pa t 'kapab tcheke pou chak kote li ekri pou li pa ka aksepte.",
    // [Auto-translated] "Add an action to the rule before asking the assistant."
    noActions: "Ajoute yon aksyon nan règ la anvan ou mande asistan an.",
    // [Auto-translated] "The first suggestion had errors and was corrected automatically."
    fixedAutomatically: "Sijesyon an premye te gen erè epi li te korije otomatikman."
  },
  // Property Editors
  pe: {
    panel: {
      // "Panel name"
      name: "Non panèl",
      // "Panel title"
      title: "Tit panèl",
      // "Panel description"
      description: "Deskripsyon panèl",
      // "Make the panel visible if"
      visibleIf: "Fè panèl la vizib si",
      // "Make the panel required if"
      requiredIf: "Fè panèl la mande si",
      // "Question order within the panel"
      questionOrder: "Kesyon lòd nan panèl la",
      // "Move the panel to page"
      page: "Deplase panèl la nan paj",
      // "Display the panel on a new line"
      startWithNewLine: "Montre panèl la sou yon nouvo liy",
      // "Panel collapse state"
      state: "Eta panèl tonbe",
      // "Inline panel width"
      width: "Inline panèl lajè",
      // "Minimum panel width"
      minWidth: "Minimòm lajè panèl",
      // "Maximum panel width"
      maxWidth: "Maksimòm lajè panèl",
      // "Number this panel"
      showNumber: "Nimewo panèl sa a"
    },
    panellayoutcolumn: {
      // "Effective width, %"
      effectiveWidth: "Lajè efikas, %",
      // "Question title width, px"
      questionTitleWidth: "Tit kesyon lajè, px"
    },
    paneldynamic: {
      // "Panel name"
      name: "Non panèl",
      // "Panel title"
      title: "Tit panèl",
      // "Panel description"
      description: "Deskripsyon panèl",
      // [Auto-translated] "Entry display mode"
      displayMode: "Antre ekspozisyon mòd",
      // "Make the panel visible if"
      visibleIf: "Fè panèl la vizib si",
      // "Make the panel required if"
      requiredIf: "Fè panèl la mande si",
      // "Move the panel to page"
      page: "Deplase panèl la nan paj",
      // "Display the panel on a new line"
      startWithNewLine: "Montre panèl la sou yon nouvo liy",
      // "Panel collapse state"
      state: "Eta panèl tonbe",
      // "Inline panel width"
      width: "Inline panèl lajè",
      // "Minimum panel width"
      minWidth: "Minimòm lajè panèl",
      // "Maximum panel width"
      maxWidth: "Maksimòm lajè panèl",
      // [Auto-translated] "Confirm entry removal"
      confirmDelete: "Konfime retire antre konfime",
      // "Entry description pattern"
      templateDescription: "Modèl deskripsyon panèl",
      // "Entry title pattern"
      templateTitle: "Modèl tit panèl",
      // [Auto-translated] "Entry title placeholder"
      templateTitlePlaceholder: "Antre placeholder",
      // "Empty panel text"
      noEntriesText: "Tèks panèl vid",
      // "Tab title pattern"
      templateTabTitle: "Modèl tit tab",
      // "Tab title placeholder"
      tabTitlePlaceholder: "Tab Tit anplasman",
      // "Make an individual entry visible if"
      templateVisibleIf: "Fè yon panèl endividyèl vizib si",
      // "Number the panel"
      showNumber: "Nimewo panèl la",
      // "Panel title alignment"
      titleLocation: "Aliyman tit panèl",
      // "Panel description alignment"
      descriptionLocation: "Panèl deskripsyon aliyman",
      // "Question title alignment"
      templateQuestionTitleLocation: "Kesyon aliyman tit",
      // "Question title width"
      templateQuestionTitleWidth: "Kesyon tit lajè",
      // "Error message alignment"
      templateErrorLocation: "Erè mesaj aliyman",
      // "New entry location"
      newPanelPosition: "Nouvo kote panèl",
      // [Auto-translated] "Entries per page"
      pageSize: "Entries pou chak paj",
      // [Auto-translated] "Allow users to sort entries"
      allowSort: "Pèmèt itilizatè yo sòt antre yo",
      // "Prevent duplicate responses in the following question"
      keyName: "Anpeche repons doub nan kesyon sa a"
    },
    question: {
      // "Question name"
      name: "Non kesyon an",
      // "Question title"
      title: "Tit kesyon an",
      // "Question description"
      description: "Deskripsyon kesyon",
      // [Auto-translated] "Show the title and description"
      showTitle: "Montre la ak deskripsyon an",
      // "Make the question visible if"
      visibleIf: "Fè kesyon an vizib si",
      // "Make the question required if"
      requiredIf: "Fè kesyon an mande si",
      // "Move the question to page"
      page: "Deplase kesyon an nan paj la",
      // "Question box collapse state"
      state: "Kesyon bwat efondreman eta",
      // "Number this question"
      showNumber: "Nimewo kesyon sa a",
      // "Question title alignment"
      titleLocation: "Kesyon aliyman tit",
      // "Question description alignment"
      descriptionLocation: "Kesyon deskripsyon aliyman",
      // "Error message alignment"
      errorLocation: "Erè mesaj aliyman",
      // "Increase the inner indent"
      indent: "Ogmante endentasyon anndan an",
      // "Inline question width"
      width: "Lajè kesyon an liy",
      // "Minimum question width"
      minWidth: "Lajè minimòm kesyon an",
      // "Maximum question width"
      maxWidth: "Maksimòm lajè kesyon an",
      // "Update input field value"
      textUpdateMode: "Mete ajou valè jaden opinyon"
    },
    signaturepad: {
      // "Signature area width"
      signatureWidth: "Siyati zòn lajè",
      // "Signature area height"
      signatureHeight: "Wotè zòn siyati",
      // "Auto-scale the signature area"
      signatureAutoScaleEnabled: "Auto-echèl zòn siyati a",
      // "Show a placeholder within signature area"
      showPlaceholder: "Montre yon emplacement nan zòn siyati",
      // "Placeholder text"
      placeholder: "Tèks anplasman",
      // "Placeholder text in read-only or preview mode"
      placeholderReadOnly: "Tèks anplasman nan mòd lekti sèlman oswa aperçu",
      // "Show the Clear button within signature area"
      allowClear: "Montre bouton Clear la nan zòn siyati a",
      // "Minimum stroke width"
      penMinWidth: "Lajè konjesyon serebral minimòm",
      // "Maximum stroke width"
      penMaxWidth: "Maksimòm lajè kou",
      // "Stroke color"
      penColor: "Koulè konjesyon serebral"
    },
    comment: {
      // "Input field height (in lines)"
      rows: "Antre wotè jaden (an liy)"
    },
    // "Question numbering"
    showQuestionNumbers: "Kesyon nimero",
    // "Question indexing type"
    questionStartIndex: "Kalite Indexing kesyon",
    expression: {
      // "Expression name"
      name: "Non ekspresyon",
      // "Expression title"
      title: "Tit ekspresyon",
      // "Expression description"
      description: "Ekspresyon deskripsyon",
      // "Expression"
      expression: "Ekspresyon"
    },
    trigger: {
      // "Expression"
      expression: "Ekspresyon"
    },
    calculatedvalue: {
      // "Expression"
      expression: "Ekspresyon"
    },
    filter: {
      // [Auto-translated] "Question to filter"
      targetQuestion: "Kesyon pou filtre",
      // [Auto-translated] "Filter fields"
      fields: "Chan filtè yo",
      // [Auto-translated] "Show quick filters"
      showQuickFilters: "Montre filtè rapid",
      // [Auto-translated] "Show search bar"
      showSearchBar: "Montre ba rechèch",
      // [Auto-translated] "Fields to search"
      searchFields: "Chan pou chèche",
      // [Auto-translated] "Search placeholder text"
      searchPlaceholder: "Chèche tèks ranplasan",
      // [Auto-translated] "Show the All Filters button"
      showAllFiltersButton: "Montre bouton Tout Filtè yo",
      // [Auto-translated] "Filter presets"
      presets: "Predefini filtè",
      // [Auto-translated] "Default preset"
      defaultPreset: "Predefini default",
      // [Auto-translated] "Show presets"
      showPresets: "Montre preset yo",
      // [Auto-translated] "Allow users to edit presets"
      allowEditPresets: "Pèmèt itilizatè yo modifye predefini",
      // [Auto-translated] "Allow users to add presets"
      allowAddPresets: "Pèmèt itilizatè yo ajoute predefini",
      // [Auto-translated] "Allow users to delete presets"
      allowDeletePresets: "Pèmèt itilizatè yo efase predefini"
    },
    filterpreset: {
      // [Auto-translated] "Preset name"
      name: "Non predefini",
      // [Auto-translated] "Preset title"
      title: "predefini",
      // [Auto-translated] "Filter expression"
      expression: "Ekspresyon filtè",
      // [Auto-translated] "Allow users to edit this preset"
      allowEdit: "Pèmèt itilizatè yo modifye preset sa a",
      // [Auto-translated] "Allow users to delete this preset"
      allowDelete: "Pèmèt itilizatè yo efase preset sa a"
    },
    filterfield: {
      // [Auto-translated] "Field name"
      name: "Non chan an",
      // [Auto-translated] "Field title"
      title: "teren an",
      // [Auto-translated] "Available operators"
      operators: "Operatè ki disponib",
      // [Auto-translated] "Show in quick filters"
      showInQuickFilters: "Montre nan filtè rapid"
    },
    sortcriterion: {
      // [Auto-translated] "Sort by"
      field: "Triye pa",
      // [Auto-translated] "Order"
      direction: "Lòd"
    },
    urlconditionitem: {
      // [Auto-translated] "Expression"
      expression: "Ekspresyon"
    },
    htmlconditionitem: {
      // [Auto-translated] "Expression"
      expression: "Ekspresyon"
    },
    // survey templates
    survey: {
      // "Survey title"
      title: "Tit sondaj la",
      // "Survey description"
      description: "Deskripsyon sondaj la",
      // "Make the survey read-only"
      readOnly: "Fè sondaj la lekti sèlman",
      // [Auto-translated] "Regional formats"
      regionalFormat: "Fòma rejyonal yo"
    },
    page: {
      // "Page name"
      name: "Non paj la",
      // "Page title"
      title: "Tit paj la",
      // "Page description"
      description: "Deskripsyon paj la",
      // "Make the page visible if"
      visibleIf: "Fè paj la vizib si",
      // "Make the page required if"
      requiredIf: "Fè paj la mande si",
      // "Time limit to complete the page"
      timeLimit: "Tan limit pou konplete paj la",
      // "Question order on the page"
      questionOrder: "Lòd kesyon sou paj la"
    },
    matrixdropdowncolumn: {
      // "Column name"
      name: "Non kolòn",
      // "Column title"
      title: "Tit kolòn",
      // "Prevent duplicate responses"
      isUnique: "Anpeche repons doub",
      // "Column width"
      width: "Lajè kolòn",
      // "Minimum column width"
      minWidth: "Lajè kolòn minimòm",
      // "Input field height (in lines)"
      rows: "Antre wotè jaden (an liy)",
      // "Make the column visible if"
      visibleIf: "Fè kolòn nan vizib si",
      // "Make the column required if"
      requiredIf: "Fè kolòn ki nesesè si",
      // "Each option in a separate column"
      showInMultipleColumns: "Chak opsyon nan yon kolòn separe",
      // [Auto-translated] "Allow sorting by this column"
      allowSort: "Pèmèt klasman pa kolòn sa a"
    },
    matrixcolumn: {
      // [Auto-translated] "Clear others in the same row"
      isExclusive: "Klè lòt moun nan menm ranje a"
    },
    multipletextitem: {
      // "Name"
      name: "Non",
      // "Title"
      title: "Tit"
    },
    masksettings: {
      // "Save masked value in survey results"
      saveMaskedValue: "Sove valè maske nan rezilta sondaj yo"
    },
    regionalformat: {
      // [Auto-translated] "Region"
      locale: "Rejyon an",
      // [Auto-translated] "Date pattern"
      datePattern: "Modèl dat",
      // [Auto-translated] "Time pattern"
      timePattern: "Modèl tan",
      // [Auto-translated] "Decimal separator"
      decimalSeparator: "Separateur desimal",
      // [Auto-translated] "Thousands separator"
      thousandsSeparator: "Dè milye de separateur",
      // [Auto-translated] "Currency symbol"
      currencySymbol: "senbòl lajan",
      // [Auto-translated] "Currency pattern"
      currencyPattern: "Modèl lajan"
    },
    patternmask: {
      // "Value pattern"
      pattern: "Modèl valè"
    },
    datetimemask: {
      // "Minimum value"
      min: "Valè minimòm",
      // "Maximum value"
      max: "Valè maksimòm"
    },
    numericmask: {
      // "Allow negative values"
      allowNegativeValues: "Pèmèt valè negatif",
      // "Thousands separator"
      thousandsSeparator: "Dè milye séparateur",
      // "Decimal separator"
      decimalSeparator: "Desimal séparateur",
      // "Value precision"
      precision: "Valè presizyon",
      // [Auto-translated] "Show trailing zeros"
      showTrailingZeros: "Montre zewo yo dout",
      // "Minimum value"
      min: "Valè minimòm",
      // "Maximum value"
      max: "Valè maksimòm"
    },
    currencymask: {
      // [Auto-translated] "Currency symbol"
      currencySymbol: "senbòl lajan",
      // [Auto-translated] "Currency pattern"
      currencyPattern: "Modèl lajan"
    },
    // [Auto-translated] "Clear others when selected"
    isExclusive: "Klè lòt moun lè yo chwazi yo",
    // [Auto-translated] "Display both text and value"
    showValue: "Montre tou de tèks ak valè",
    // [Auto-translated] "Require user to enter a comment"
    isCommentRequired: "Mande pou itilizatè antre nan yon kòmantè",
    // "Display area height"
    imageHeight: "Montre wotè zòn nan",
    // "Display area width"
    imageWidth: "Montre lajè zòn nan",
    // "Join identifier"
    valueName: "Antre nan idantifyan",
    // "Default display value for dynamic texts"
    defaultDisplayValue: "Valè ekspozisyon defo pou tèks dinamik",
    // "Label alignment"
    rateDescriptionLocation: "Aliyman etikèt",
    // "Cell error message alignment"
    cellErrorLocation: "Aliyman mesaj erè selilè",
    // "Enabled"
    enabled: "Pèmèt",
    // "Disabled"
    disabled: "Andikape",
    // "Inherit"
    inherit: "Eritye",
    // "Clear"
    clear: "Klè",
    // "Set"
    set: "Mete",
    // "Change"
    change: "Chanje",
    // "Close"
    close: "Fèmen",
    // "Delete"
    delete: "Efase",
    // "Add New"
    addNew: "Ajoute Nouvo",
    // "Click to add an item..."
    addItem: "Klike pou ajoute yon atik...",
    // "Click to remove the item..."
    removeItem: "Klike pou retire atik la...",
    // [Auto-translated] "Add {0}"
    addItemAriaLabel: "Add {0}",
    // [Auto-translated] "Remove {0}"
    removeItemAriaLabel: "Retire {0}",
    // "Drag the item"
    dragItem: "Trennen atik la",
    // [Auto-translated] "Expand nested choices"
    expandNestedChoices: "Elaji chwa imbriqué",
    // [Auto-translated] "Collapse nested choices"
    collapseNestedChoices: "Efondreman chwa enbrike",
    // [Auto-translated] "Expand nested choices of {0}"
    expandNestedChoicesAriaLabel: "Elaji chwa enbrikasyon {0}",
    // [Auto-translated] "Collapse nested choices of {0}"
    collapseNestedChoicesAriaLabel: "Efondreman chwa enbrikasyon nan {0}",
    // [Auto-translated] "Show description"
    showDescription: "Montre deskripsyon",
    // [Auto-translated] "Hide description"
    hideDescription: "Kache deskripsyon",
    // "Edit"
    edit: "Modifye",
    // "Done"
    doneEditing: "Fè",
    // "Value is empty"
    emptyValue: "Valè a vid",
    // "Manual Entry"
    fastEntry: "Antre Manyèl",
    // "Value '{0}' is not unique"
    fastEntryNonUniqueError: "Valè '{0}' se pa inik",
    // "Please limit the number of items from {0} to {1}"
    fastEntryChoicesCountError: "Tanpri limite kantite atik ki soti nan {0} pou {1}",
    // "Please enter at least {0} items"
    fastEntryChoicesMinCountError: "Tanpri antre omwen {0} atik yo",
    // "Enter the list of choice options and their IDs in the following format:\n\nid|option\n\nA choice option ID is not visible to respondents and can be used in conditional rules."
    fastEntryPlaceholder: "Antre lis opsyon chwa yo ak idantite yo nan fòma sa a:",
    // "Please select the action"
    conditionActionEmpty: "Tanpri chwazi aksyon an",
    // "Select a question..."
    conditionSelectQuestion: "Chwazi yon kesyon...",
    // "Select a page..."
    conditionSelectPage: "Chwazi yon paj...",
    // "Select a panel..."
    conditionSelectPanel: "Chwazi yon panèl...",
    // "Press ctrl+space to get expression completion hint"
    aceEditorHelp: "Peze ctrl + espas pou jwenn sijesyon pou fini ekspresyon",
    // "Review before submit"
    showPreviewBeforeComplete: "Revize anvan soumèt",
    // "Enabled by a condition"
    overridingPropertyPrefix: "Pèmèt pa yon kondisyon",
    // "Reset"
    resetToDefaultCaption: "Reyajiste",
    // "Please enter a value"
    propertyIsEmpty: "Tanpri antre yon valè",
    // "Please enter a unique value"
    propertyIsNoUnique: "Tanpri antre yon valè inik",
    // "Please enter a unique name"
    propertyNameIsNotUnique: "Tanpri antre yon non inik",
    // "Do not use reserved words: \"item\", \"choice\", \"panel\", \"row\"."
    propertyNameIsIncorrect: "Pa sèvi ak mo rezève: \"item\", \"chwa\", \"panel\", \"ranje\".",
    // "You don't have any items yet"
    listIsEmpty: "Ou pa gen okenn atik ankò",
    // "You don't have any choices yet"
    "listIsEmpty@choices": "Ou pa gen okenn chwa ankò",
    // [Auto-translated] "No custom rating values"
    "listIsEmpty@rateValues": "Pa gen valè Rating koutim",
    // [Auto-translated] "No custom labels"
    "listIsEmpty@customLabels": "Pa gen etikèt koutim",
    // [Auto-translated] "No areas"
    "listIsEmpty@areas": "Pa gen zòn",
    // "You don't have any columns yet"
    "listIsEmpty@columns": "Ou poko gen okenn kolòn",
    // "You don't have layout columns yet"
    "listIsEmpty@gridLayoutColumns": "Ou poko gen kolòn layout",
    // "You don't have any rows yet"
    "listIsEmpty@rows": "Ou poko gen okenn ranje",
    // "You don't have any validation rules yet"
    "listIsEmpty@validators": "Ou pa gen okenn règ validation ankò",
    // "You don't have any custom variables yet"
    "listIsEmpty@calculatedValues": "Ou pa gen okenn varyab koutim ankò",
    // "You don't have any triggers yet"
    "listIsEmpty@triggers": "Ou pa gen okenn deklanche ankò",
    // [Auto-translated] "No conditional markup"
    "listIsEmpty@completedHtmlOnCondition": "Pa gen okenn markeup kondisyonèl",
    // "You don't have any links yet"
    "listIsEmpty@navigateToUrlOnCondition": "Ou poko gen okenn lyen",
    // "You don't have any pages yet"
    "listIsEmpty@pages": "Ou poko gen okenn paj",
    // [Auto-translated] "No sort levels"
    "listIsEmpty@sortCriteria": "Pa gen nivo sòt",
    // [Auto-translated] "No presets"
    "listIsEmpty@filterPresets": "Pa gen predefinisyon",
    // [Auto-translated] "No fields"
    "listIsEmpty@filterFields": "Pa gen chan",
    // "Add new choice"
    "addNew@choices": "Ajoute nouvo chwa",
    // [Auto-translated] "Add rating value"
    "addNew@rateValues": "Add valè rating",
    // [Auto-translated] "Add label"
    "addNew@customLabels": "Ajoute etikèt",
    // [Auto-translated] "Add area"
    "addNew@areas": "Ajoute zòn",
    // "Add new column"
    "addNew@columns": "Ajoute nouvo kolòn",
    // "Add new row"
    "addNew@rows": "Ajoute nouvo ranje",
    // "Add new rule"
    "addNew@validators": "Ajoute nouvo règ",
    // "Add new variable"
    "addNew@calculatedValues": "Ajoute nouvo varyab",
    // "Add new trigger"
    "addNew@triggers": "Ajoute nouvo deklanche",
    // [Auto-translated] "Add markup"
    "addNew@completedHtmlOnCondition": "Ajoute marke-up",
    // "Add new URL"
    "addNew@navigateToUrlOnCondition": "Ajoute nouvo URL",
    // "Add new page"
    "addNew@pages": "Ajoute nouvo paj",
    // [Auto-translated] "Add sort level"
    "addNew@sortCriteria": "Ajoute triye nivo",
    // [Auto-translated] "Add preset"
    "addNew@filterPresets": "Ajoute preset",
    // [Auto-translated] "Add field"
    "addNew@filterFields": "Ajoute chan",
    // "Value"
    value: "Valè",
    // "Text"
    text: "Tèks",
    // "Image or video file URL"
    imageLink: "URL dosye imaj oswa videyo",
    // [Auto-translated] "URL"
    url: "adrès entènèt",
    // "Path to data"
    path: "Chemen done yo",
    choicesbyurl: {
      // "Web service URL"
      url: "URL sèvis entènèt",
      // "Get value to store from the following property"
      valueName: "Jwenn valè nan magazen nan pwopriyete sa a"
    },
    // "Get value to display from the following property"
    titleName: "Jwenn valè pou montre nan pwopriyete sa a",
    // "Get file URLs from the following property"
    imageLinkName: "Jwenn adrès URL dosye ki soti nan pwopriyete sa a",
    // "Accept empty response"
    allowEmptyResponse: "Aksepte repons vid",
    // "Survey Title"
    surveyTitlePlaceholder: "Tit Sondaj",
    // "Page {num}"
    pageTitlePlaceholder: "Paj {num}",
    // [Auto-translated] "Panel Title"
    panelTitlePlaceholder: "Panel",
    // "Start Page"
    startPageTitlePlaceholder: "Kòmanse Paj",
    // "Description"
    descriptionPlaceholder: "Deskripsyon",
    // "Description"
    surveyDescriptionPlaceholder: "Deskripsyon",
    // "Description"
    pageDescriptionPlaceholder: "Deskripsyon",
    // "Wrap choices"
    textWrapEnabled: "Wrap chwa yo",
    // "Enable the \"Other\" option"
    showOtherItem: "Aktive opsyon \"Lòt\" la",
    // "Rename the \"Other\" option"
    otherText: "Chanje non opsyon \"Lòt\" la",
    // "Enable the \"None\" option"
    showNoneItem: "Aktive opsyon \"Okenn\".",
    // "Enable the \"Refuse to Answer\" option"
    showRefuseItem: "Aktive opsyon \"Refize reponn\".",
    // "Enable the \"Don't Know\" option"
    showDontKnowItem: "Aktive opsyon \"Pa konnen\".",
    // "Rename the \"None\" option"
    noneText: "Chanje non opsyon \"Okenn\" la",
    // "Enable the \"Select All\" option"
    showSelectAllItem: "Aktive opsyon \"Chwazi tout\".",
    // "Rename the \"Select All\" option"
    selectAllText: "Chanje non opsyon \"Chwazi tout\" la",
    // "Minimum value for auto-generated items"
    choicesMin: "Valè minimòm pou atik oto-pwodwi",
    // "Maximum value for auto-generated items"
    choicesMax: "Valè maksimòm pou atik oto-pwodwi",
    // "Step value for auto-generated items"
    choicesStep: "Valè etap pou atik oto-pwodwi",
    // "Name"
    name: "Non",
    // "Title"
    title: "Tit",
    // "Cell input type"
    cellType: "Kalite antre selilè",
    // "Column count"
    colCount: "Konte kolòn",
    // "Choice order"
    choicesOrder: "Lòd chwa",
    // "Allow custom choices"
    allowCustomChoices: "Pèmèt chwa koutim",
    // [Auto-translated] "\"Create Custom Choice\" command text"
    createCustomChoiceText: "\"Kreye Custom Chwa\" tèks kòmandman",
    // "Visible"
    visible: "Vizib",
    // "Required"
    isRequired: "Obligatwa",
    // [Auto-translated] "Require a positive answer"
    requireTrue: "Mande pou yon repons pozitif",
    // "Mark as required"
    markRequired: "Make jan sa nesesè",
    // "Remove the required mark"
    removeRequiredMark: "Retire mak ki nesesè yo",
    // "Require an answer in each row"
    eachRowRequired: "Mande yon repons nan chak ranje",
    // "Prevent duplicate responses in rows"
    eachRowUnique: "Anpeche repons doub nan ranje",
    // "Error message for required questions"
    requiredErrorText: "Mesaj erè pou kesyon obligatwa yo",
    // [Auto-translated] "Error message when Yes is required"
    requireTrueErrorText: "Mesaj erè lè Wi mande",
    // "Display the question on a new line"
    startWithNewLine: "Montre kesyon an sou yon nouvo liy",
    // "Rows"
    rows: "Ranje",
    // "Columns"
    cols: "Kolòn",
    // "Placeholder text within input field"
    placeholder: "Tèks anplasman nan jaden antre",
    // "Show preview area"
    showPreview: "Montre zòn preview",
    // "Store file content in JSON result as text"
    storeDataAsText: "Sere kontni fichye a nan rezilta JSON kòm tèks",
    // "Maximum file size (in bytes)"
    maxSize: "Gwosè maksimòm dosye (an byte)",
    // [Auto-translated] "Maximum number of files"
    maxFiles: "Maksimòm kantite dosye",
    // "Row count"
    rowCount: "Konte ranje",
    // [Auto-translated] "Rows per page"
    pageSize: "Ranje pou chak paj",
    // [Auto-translated] "Allow users to sort rows"
    allowSort: "Pèmèt itilizatè yo sòt ranje ranje",
    // [Auto-translated] "Maximum sort levels"
    maxSortLevel: "Nivo maksimòm sòt",
    // [Auto-translated] "Default sort order"
    sortCriteria: "Lòd sòt default",
    // [Auto-translated] "Show sort bar"
    showSortBar: "Montre triye ba",
    // "Columns layout"
    columnLayout: "Layout kolòn yo",
    // "\"Add Row\" button alignment"
    addRowButtonLocation: "Aliyman bouton \"Ajoute Ranje\".",
    // "Transpose rows to columns"
    transposeData: "Transpoze ranje nan kolòn",
    // "\"Add Row\" button text"
    addRowText: "Tèks bouton \"Ajoute Ranje\".",
    // "\"Remove Row\" button text"
    removeRowText: "Tèks bouton \"Retire Ranje\".",
    // [Auto-translated] "Input field title pattern"
    singleInputTitleTemplate: "Input jaden modèl",
    // "Minimum rating value"
    rateMin: "Valè evalyasyon minimòm",
    // "Maximum rating value"
    rateMax: "Maksimòm valè Rating",
    // "Step value"
    rateStep: "Valè etap la",
    // "Minimum value label"
    minRateDescription: "Etikèt valè minimòm",
    // "Maximum value label"
    maxRateDescription: "Maksimòm valè etikèt",
    // "Input type"
    inputType: "Kalite Antre",
    // "Default Answer"
    defaultValue: "Repons Default",
    // "Default texts"
    cellsDefaultRow: "Tèks default",
    // "Maximum character limit"
    maxLength: "Limit maksimòm karaktè",
    // "and"
    and: "epi",
    // "or"
    or: "oswa",
    // "Remove"
    remove: "Retire",
    // "Add Condition"
    addCondition: "Ajoute Kondisyon",
    // "Select a question to start configuring conditions."
    emptyLogicPopupMessage: "Chwazi yon kesyon pou kòmanse konfigirasyon kondisyon yo.",
    // "If"
    if: "Si",
    // "then"
    then: "lè sa a",
    // "Target question"
    setToName: "Kesyon sib",
    // "Question to copy answer from"
    fromName: "Kesyon pou kopye repons nan",
    // "Question to skip to"
    gotoName: "Kesyon pou pase",
    // "Rule is incorrect"
    ruleIsNotSet: "Règ pa kòrèk",
    // "Add to the survey results"
    includeIntoResult: "Ajoute nan rezilta sondaj yo",
    // [Auto-translated] "Calculate only on survey completion"
    calculateOnComplete: "Kalkile sèlman lè sondaj la fini",
    // "Make the title and description visible"
    showTitle: "Fè tit la ak deskripsyon vizib",
    // "Select a survey language"
    locale: "Chwazi yon lang pou sondaj",
    // "Select device type"
    simulator: "Chwazi kalite aparèy",
    // "Switch to landscape orientation"
    landscapeOrientation: "Chanje nan oryantasyon jaden flè",
    // "Switch to portrait orientation"
    portraitOrientation: "Chanje nan oryantasyon pòtrè",
    // "Clear hidden question values"
    clearInvisibleValues: "Klè valè kesyon kache yo",
    // "Limit to one response"
    cookieName: "Limite nan yon repons",
    // "Auto-save survey progress on page change"
    partialSendEnabled: "Sove otomatik pwogrè sondaj sou chanjman paj la",
    // "Save the \"Other\" option value as a separate property"
    storeOthersAsComment: "Sove valè opsyon \"Lòt\" kòm yon pwopriyete separe",
    // "Show page titles"
    showPageTitles: "Montre tit paj yo",
    // "Show page numbers"
    showPageNumbers: "Montre nimewo paj yo",
    // "\"Previous Page\" button text"
    pagePrevText: "Tèks bouton \"Paj Previous\".",
    // "\"Next Page\" button text"
    pageNextText: "Tèks bouton \"Next Page\".",
    // "\"Complete Survey\" button text"
    completeText: "Tèks bouton \"Ranpli Sondaj\".",
    // "\"Review Answers\" button text"
    previewText: "Tèks bouton \"Revize Repons\".",
    // [Auto-translated] "Show the preview page in navigation"
    showPreviewInNavigation: "Montre paj aperçu a nan navigasyon",
    // [Auto-translated] "Preview page title in navigation"
    previewNavigationTitle: "Previzyon paj la nan navigasyon",
    // "\"Edit Answer\" button text"
    editText: "Tèks bouton \"Edite Repons\".",
    // "\"Start Survey\" button text"
    startSurveyText: "Tèks bouton \"Kòmanse Sondaj\".",
    // "Show navigation buttons"
    showNavigationButtons: "Montre bouton navigasyon yo",
    // "Navigation buttons alignment"
    navigationButtonsLocation: "Bouton navigasyon aliyman",
    // "Show the \"Previous Page\" button"
    showPrevButton: "Montre bouton \"Paj Previous\".",
    // "First page is a start page"
    firstPageIsStartPage: "Premye paj se yon paj kòmanse",
    // "Show the \"Thank You\" page"
    showCompletePage: "Montre paj \"Mèsi\" la",
    // "Auto-advance to the next page"
    autoAdvanceEnabled: "Avanse otomatikman nan pwochen paj la",
    // "Complete the survey automatically"
    autoAdvanceAllowComplete: "Ranpli sondaj la otomatikman",
    // "Show the progress bar"
    showProgressBar: "Montre ba pwogrè a",
    // "Progress bar alignment"
    progressBarLocation: "Pwogrè ba aliyman",
    // "Question title alignment"
    questionTitleLocation: "Kesyon aliyman tit",
    // "Question title width"
    questionTitleWidth: "Kesyon tit lajè",
    // "Required symbol(s)"
    requiredMark: "Senbòl obligatwa (yo)",
    // "Question title template, default is: '{no}. {require} {title}'"
    questionTitleTemplate: "Modèl tit kesyon, default se: '{no}. {require} {title}'",
    // "Error message alignment"
    questionErrorLocation: "Erè mesaj aliyman",
    // "Focus first question on a new page"
    autoFocusFirstQuestion: "Konsantre premye kesyon sou yon nouvo paj",
    // [Auto-translated] "Enable choice shortcuts"
    choiceShortcutsEnabled: "Pèmèt rakoursi chwa",
    // [Auto-translated] "Show formatting toolbar"
    toolbarVisibility: "Montre ba zouti fòma",
    // [Auto-translated] "Show keyboard hints"
    showKeyboardHints: "Montre endikasyon klavye",
    // "Question order"
    questionOrder: "Kesyon lòd",
    // "Time limit to complete the survey"
    timeLimit: "Limit tan pou ranpli sondaj la",
    // "Time limit to complete one page"
    timeLimitPerPage: "Limit tan pou konplete yon paj",
    // "Use a timer"
    showTimer: "Sèvi ak yon revèy",
    // "Timer alignment"
    timerLocation: "Aliyman revèy",
    // "Timer mode"
    timerInfoMode: "Mòd revèy",
    // "Enable entry addition"
    allowAddPanel: "Pèmèt adisyon panèl",
    // "Enable entry removal"
    allowRemovePanel: "Pèmèt retire panèl",
    // "\"Add Entry\" button text"
    addPanelText: "Tèks bouton \"Ajoute Panel\".",
    // "\"Remove Entry\" button text"
    removePanelText: "Tèks bouton \"Retire Panel\".",
    // "Show all elements on one page"
    isSinglePage: "Montre tout eleman sou yon paj",
    // "HTML markup"
    html: "HTML maketing",
    // "Answer"
    setValue: "Repons",
    // "Storage format"
    dataFormat: "Fòma depo",
    // "Enable row addition"
    allowAddRows: "Pèmèt adisyon ranje",
    // "Enable row removal"
    allowRemoveRows: "Pèmèt retire ranje",
    // "Enable row reordering"
    allowRowReorder: "Pèmèt ranje ranje",
    // "Does not apply if you specify the exact display area width or height."
    responsiveImageSizeHelp: "Pa aplike si ou presize egzak lajè oswa wotè zòn ekspozisyon an.",
    // "Minimum display area width"
    minImageWidth: "Lajè zòn ekspozisyon minimòm",
    // "Maximum display area width"
    maxImageWidth: "Lajè zòn maksimòm ekspozisyon",
    // "Minimum display area height"
    minImageHeight: "Minimòm wotè zòn ekspozisyon",
    // "Maximum display area height"
    maxImageHeight: "Maksimòm wotè zòn ekspozisyon",
    // "Minimum value"
    minValue: "Valè minimòm",
    // "Maximum value"
    maxValue: "Valè maksimòm",
    // "Case insensitive"
    caseInsensitive: "Ka ensansib",
    // "Minimum length (in characters)"
    minLength: "Longè minimòm (nan karaktè)",
    // "Allow digits"
    allowDigits: "Pèmèt chif yo",
    // "Minimum count"
    minCount: "Konte minimòm",
    // "Maximum count"
    maxCount: "Konte maksimòm",
    // "Regular expression"
    regex: "Ekspresyon regilye",
    surveyvalidator: {
      // [Auto-translated] "Notification message for invalid input"
      text: "Mesaj notifikasyon pou opinyon envalid",
      // [Auto-translated] "Valid when"
      expression: "Valid lè",
      // [Auto-translated] "Notification type"
      notificationType: "Kalite notifikasyon",
      // [Auto-translated] "Maximum length (in characters)"
      maxLength: "Longè maksimòm (nan karaktè)"
    },
    // "Total row header"
    totalText: "Total ranje tèt",
    // "Aggregation method"
    totalType: "Metòd agrégation",
    // "Total value expression"
    totalExpression: "Ekspresyon valè total",
    // "Total value display format"
    totalDisplayStyle: "Fòma total ekspozisyon valè",
    // "Currency"
    totalCurrency: "Lajan",
    // "Formatted string"
    totalFormat: "Fòma fisèl",
    // "Survey logo"
    logo: "Sondaj logo",
    // "Survey layout"
    questionsOnPageMode: "Layout sondaj",
    // "Restrict answer length"
    maxTextLength: "Limite longè repons",
    // "Restrict comment length"
    maxCommentLength: "Limite longè kòmantè",
    // "Comment area height (in lines)"
    commentAreaRows: "Wotè zòn kòmantè (nan liy)",
    // "Auto-expand text areas"
    autoGrowComment: "Oto-agrandi zòn tèks yo",
    // "Allow users to resize text areas"
    allowResizeComment: "Pèmèt itilizatè yo redimansyonman zòn tèks yo",
    // "Update input field values"
    textUpdateMode: "Mete ajou valè jaden antre yo",
    // "Input mask type"
    maskType: "Antre kalite mask",
    // "Set focus on the first invalid answer"
    autoFocusFirstError: "Mete konsantre sou premye repons ki pa valab",
    // "Run validation"
    checkErrorsMode: "Kouri validation",
    // "Validate empty fields on lost focus"
    validateVisitedEmptyFields: "Valide jaden vid sou konsantre pèdi",
    // "Redirect to an external link after submission"
    navigateToUrl: "Redireksyon nan yon lyen ekstèn apre soumèt",
    // "Dynamic external link"
    navigateToUrlOnCondition: "Lyen ekstèn dinamik",
    // "Markup to show if the user already filled out this survey"
    completedBeforeHtml: "Mak pou montre si itilizatè a te deja ranpli sondaj sa a",
    // "\"Thank You\" page markup"
    completedHtml: "Marke paj \"Mèsi\".",
    // "Dynamic \"Thank You\" page markup"
    completedHtmlOnCondition: "Koleksyon dinamik paj \"Mèsi\".",
    // "Markup to show while survey model is loading"
    loadingHtml: "Mak pou montre pandan modèl sondaj la ap chaje",
    // "Comment area text"
    commentText: "Tèks zòn kòmantè",
    // "Autocomplete type"
    autocomplete: "Kalite Autocomplete",
    // "Label for \"True\""
    labelTrue: "Mete etikèt sou \"Vre\"",
    // "Label for \"False\""
    labelFalse: "Mete etikèt sou \"Fo\"",
    // "Show the Clear button"
    allowClear: "Montre bouton an klè",
    // [Auto-translated] "Search mode"
    searchMode: "Rechèch mòd",
    // "Display format"
    displayStyle: "Fòma ekspozisyon",
    // "Formatted string"
    format: "Fòma fisèl",
    // "Maximum fractional digits"
    maximumFractionDigits: "Chif fraksyon maksimòm",
    // "Minimum fractional digits"
    minimumFractionDigits: "Chif fraksyon minimòm",
    // "Display grouping separators"
    useGrouping: "Montre gwoupman séparateurs",
    // "Enable multiple file upload"
    allowMultiple: "Pèmèt telechaje fichye miltip",
    // "Preview uploaded images"
    allowImagesPreview: "Preview imaj telechaje yo",
    // [Auto-translated] "Accepted file categories"
    acceptedCategories: "Kategori dosye aksepte",
    // "Accepted file types"
    acceptedTypes: "Aksepte kalite dosye",
    // "Wait for upload to complete"
    waitForUpload: "Rete tann pou telechaje yo fini",
    // "Row details alignment"
    detailPanelMode: "Aliyman ekspansyon ranje",
    // "Minimum row count"
    minRowCount: "Konte minimòm ranje",
    // "Maximum row count"
    maxRowCount: "Konte maksimòm ranje",
    // [Auto-translated] "Row count expression"
    rowCountExpression: "Ekspresyon konte ranje",
    // "Confirm row removal"
    confirmDelete: "Konfime efase ranje",
    // "Confirmation message"
    confirmDeleteText: "Mesaj konfimasyon",
    // "Initial number of entries"
    panelCount: "Inisyal konte panèl",
    // "Minimum number of entries"
    minPanelCount: "Kantite minimòm panèl",
    // "Maximum number of entries"
    maxPanelCount: "Kantite maksimòm panèl",
    // [Auto-translated] "Entry count expression"
    panelCountExpression: "Ekspresyon konte antre",
    // "Initial entry state"
    panelsState: "Eta panèl enteryè tonbe",
    // "\"Previous Entry\" button text"
    prevPanelText: "Tèks bouton \"Previous Panel\".",
    // "\"Next Entry\" button text"
    nextPanelText: "Tèks bouton \"Next Panel\".",
    // "\"Remove Entry\" button alignment"
    removePanelButtonLocation: "Aliyman bouton \"Retire Panel\".",
    // "Hide the question if it has no rows"
    hideIfRowsEmpty: "Kache kesyon an si li pa gen ranje",
    // "Hide columns if there are no rows"
    hideColumnsIfEmpty: "Kache kolòn si pa gen ranje",
    // "Custom rating values"
    rateValues: "Valè evalyasyon koutim",
    // "Rating count"
    rateCount: "Kantite evalyasyon",
    // "Rating configuration"
    autoGenerate: "Evalyasyon konfigirasyon",
    slider: {
      // [Auto-translated] "Min value"
      min: "Valè min",
      // [Auto-translated] "Max value"
      max: "Valè maks",
      // [Auto-translated] "Step value"
      step: "Valè etap",
      // [Auto-translated] "Show scale labels"
      showLabels: "Montre etikèt echèl",
      // [Auto-translated] "Show tooltips"
      tooltipVisibility: "Montre zouti",
      // [Auto-translated] "Allow thumb crossing"
      allowSwap: "Pèmèt travèse gwo pous",
      // [Auto-translated] "Number of auto-generated labels"
      labelCount: "Nimewo nan etikèt oto-pwodwi",
      // [Auto-translated] "Min value expression"
      minValueExpression: "Min ekspresyon",
      // [Auto-translated] "Max value expression"
      maxValueExpression: "Max ekspresyon valè",
      // [Auto-translated] "Scale labels configuration"
      autoGenerate: "Echèl etikèt konfigirasyon",
      // [Auto-translated] "Slider type"
      sliderType: "kalite koulis",
      // [Auto-translated] "Min range length"
      minRangeLength: "Longè ranje min",
      // [Auto-translated] "Max range length"
      maxRangeLength: "Max ranje longè",
      // [Auto-translated] "Custom labels"
      customLabels: "Etikèt koutim",
      // [Auto-translated] "Label format"
      labelFormat: "Fòma etikèt",
      // [Auto-translated] "Tooltip format"
      tooltipFormat: "Fòma zouti"
    },
    imagemap: {
      // [Auto-translated] "Image URL"
      imageLink: "URL imaj",
      // [Auto-translated] "Areas"
      areas: "Zòn yo",
      // [Auto-translated] "Allow multiple selections"
      multiSelect: "Pèmèt seleksyon miltip",
      // [Auto-translated] "Value property name"
      valuePropertyName: "Valè non pwopriyete",
      // [Auto-translated] "Shape"
      shape: "Fòm",
      // [Auto-translated] "Idle fill color"
      idleFillColor: "Koulè ranpli san fè anyen konsa.",
      // [Auto-translated] "Idle stroke color"
      idleStrokeColor: "Koulè konjesyon serebral san fè anyen konsa",
      // [Auto-translated] "Idle stroke width"
      idleStrokeWidth: "Lajè konjesyon serebral san fè anyen konsa",
      // [Auto-translated] "Hover fill color"
      hoverFillColor: "Hover koulè ranpli",
      // [Auto-translated] "Hover stroke color"
      hoverStrokeColor: "Hover koulè konjesyon serebral",
      // [Auto-translated] "Hover stroke width"
      hoverStrokeWidth: "Hover lajè konjesyon serebral",
      // [Auto-translated] "Selected fill color"
      selectedFillColor: "Chwazi koulè ranpli",
      // [Auto-translated] "Selected stroke color"
      selectedStrokeColor: "Koulè konjesyon serebral chwazi",
      // [Auto-translated] "Selected stroke width"
      selectedStrokeWidth: "Lajè konjesyon serebral chwazi",
      // [Auto-translated] "Maximum selected areas"
      maxSelectedAreas: "Maksimòm zòn chwazi",
      // [Auto-translated] "Minimum selected areas"
      minSelectedAreas: "Minimòm zòn chwazi"
    },
    imagemaparea: {
      // [Auto-translated] "Value"
      value: "Valè",
      // [Auto-translated] "Shape"
      shape: "Fòm",
      // [Auto-translated] "Coordinates"
      coords: "Kowòdone yo",
      // [Auto-translated] "Idle fill color"
      idleFillColor: "Koulè ranpli san fè anyen konsa.",
      // [Auto-translated] "Idle stroke color"
      idleStrokeColor: "Koulè konjesyon serebral san fè anyen konsa",
      // [Auto-translated] "Idle stroke width"
      idleStrokeWidth: "Lajè konjesyon serebral san fè anyen konsa",
      // [Auto-translated] "Hover fill color"
      hoverFillColor: "Hover koulè ranpli",
      // [Auto-translated] "Hover stroke color"
      hoverStrokeColor: "Hover koulè konjesyon serebral",
      // [Auto-translated] "Hover stroke width"
      hoverStrokeWidth: "Hover lajè konjesyon serebral",
      // [Auto-translated] "Selected fill color"
      selectedFillColor: "Chwazi koulè ranpli",
      // [Auto-translated] "Selected stroke color"
      selectedStrokeColor: "Koulè konjesyon serebral chwazi",
      // [Auto-translated] "Selected stroke width"
      selectedStrokeWidth: "Lajè konjesyon serebral chwazi"
    },
    file: {
      // [Auto-translated] "Image height"
      imageHeight: "Wotè imaj",
      // [Auto-translated] "Image width"
      imageWidth: "Lajè imaj",
      // [Auto-translated] "Confirm file deletion"
      confirmDelete: "Konfime efase dosye"
    },
    // "Hide the question if it has no choices"
    hideIfChoicesEmpty: "Kache kesyon an si li pa gen chwa",
    // "Minimum width"
    minWidth: "Lajè minimòm",
    // "Maximum width"
    maxWidth: "Maksimòm lajè",
    // "Width"
    width: "Lajè",
    // "Show column headers"
    showHeader: "Montre tèt kolòn yo",
    // "Show horizontal scrollbar"
    horizontalScroll: "Montre defile orizontal",
    // "Minimum column width"
    columnMinWidth: "Lajè kolòn minimòm",
    // "Row header width"
    rowTitleWidth: "Lajè header ranje",
    // "Value to store when \"True\" is selected"
    valueTrue: "Valè pou sere lè yo chwazi \"Vrè\".",
    // "Value to store when \"False\" is selected"
    valueFalse: "Valè pou sere lè yo chwazi \"False\".",
    // "\"Value is below minimum\" error message"
    minErrorText: "Mesaj erè \"Valè pi ba pase minimòm\".",
    // "\"Value exceeds maximum\" error message"
    maxErrorText: "Mesaj erè \"Valè depase maksimòm\".",
    // [Auto-translated] "\"Value does not match step size\" error message"
    stepErrorText: "\"Valè pa matche ak gwosè etap\" mesaj erè",
    // "\"Empty comment\" error message"
    otherErrorText: "Mesaj erè \"Komantè vid\".",
    // "Error message for duplicate responses"
    keyDuplicationError: "Mesaj erè pou repons doub",
    // "Minimum choices to select"
    minSelectedChoices: "Chwa minimòm pou chwazi",
    // "Maximum choices to select"
    maxSelectedChoices: "Chwa maksimòm pou chwazi",
    // "Logo width"
    logoWidth: "Lajè logo",
    // "Logo height"
    logoHeight: "Wotè logo",
    // "Read-only"
    readOnly: "Lekti sèlman",
    // [Auto-translated] "Read-only mode"
    readOnlyMode: "Mòd li sèlman",
    // "Disable the read-only mode if"
    enableIf: "Enfim mòd lekti sèlman si",
    // "\"No rows\" message"
    noRowsText: "Mesaj \"Pa gen ranje\".",
    // "Separate special choices"
    separateSpecialChoices: "Separe chwa espesyal yo",
    // "Copy choices from the following question"
    choicesFromQuestion: "Kopi chwa nan kesyon sa a",
    // "Which choice options to copy"
    choicesFromQuestionMode: "Ki chwa chwa pou kopye",
    // "Use values from the following matrix column or panel question as choice IDs"
    choiceValuesFromQuestion: "Sèvi ak valè nan kolòn matris sa a oswa kesyon panèl la kòm idantite chwa",
    // "Use values from the following matrix column or panel question as choice texts"
    choiceTextsFromQuestion: "Sèvi ak valè nan kolòn matris sa a oswa kesyon panèl la kòm tèks chwa",
    // "Display page titles in the progress bar"
    progressBarShowPageTitles: "Montre tit paj nan ba pwogrè a",
    // [Auto-translated] "Display navigation text in the progress bar"
    progressBarShowNavigationText: "Montre tèks navigasyon nan ba pwogrè a",
    // [Auto-translated] "Navigation text alignment"
    progressBarNavigationTextLocation: "Navigasyon nan aliyman tèks",
    // "Display page numbers in the progress bar"
    progressBarShowPageNumbers: "Montre nimewo paj nan ba pwogrè a",
    // "Add a comment box"
    showCommentArea: "Ajoute yon bwat kòmantè",
    // "Placeholder text for the comment box"
    commentPlaceholder: "Tèks anplasman pou bwat kòmantè a",
    // "Show the labels as extreme values"
    displayRateDescriptionsAsExtremeItems: "Montre etikèt yo kòm valè ekstrèm",
    // "Row order"
    rowOrder: "Lòd ranje",
    // "Nested column count"
    columnColCount: "Konte kolòn nich",
    // "Correct Answer"
    correctAnswer: "Repons kòrèk",
    // "Default Values"
    defaultPanelValue: "Valè Default",
    // "Cell Texts"
    cells: "Tèks selil yo",
    // "Select a file or paste a file link..."
    fileInputPlaceholder: "Chwazi yon fichye oswa kole yon lyen dosye...",
    // "Prevent duplicate responses in the following column"
    keyName: "Anpeche repons doub nan kolòn sa a",
    itemvalue: {
      // "Make the option visible if"
      visibleIf: "Fè opsyon a vizib si",
      // "Make the option selectable if"
      enableIf: "Fè opsyon a chwazi si"
    },
    "itemvalue@rows": {
      // "Make the row visible if"
      visibleIf: "Fè ranje a vizib si",
      // "Make the row editable if"
      enableIf: "Fè ranje a editable si"
    },
    imageitemvalue: {
      // "Alt text"
      text: "Alt tèks"
    },
    // "Logo alignment"
    logoPosition: "Logo aliyman",
    // "Preview mode"
    previewMode: "Aperçu mòd",
    // "Enable grid layout"
    gridLayoutEnabled: "Pèmèt Layout kadriyaj",
    // "Grid columns"
    gridLayoutColumns: "Kolòn kadriyaj",
    // "Mask settings"
    maskSettings: "Anviwònman mask",
    // "Row details error message alignment"
    detailErrorLocation: "Ranje ekspansyon mesaj erè aliyman",
    // Creator tabs
    tabs: {
      // "General"
      general: "Jeneral",
      // "HTML Editor"
      html: "Editè HTML",
      // "Columns"
      columns: "Kolòn",
      // "Rows"
      rows: "Ranje",
      // [Auto-translated] "Entries"
      entries: "Antre yo",
      // "Choice Options"
      choices: "Opsyon Chwa",
      // "Items"
      items: "Atik",
      // "Visible If"
      visibleIf: "Vizib Si",
      // "Editable If"
      enableIf: "Editab Si",
      // "Required If"
      requiredIf: "Obligatwa Si",
      // "Rating Values"
      rateValues: "Valè Rating",
      // [Auto-translated] "Slider Settings"
      sliderSettings: "Anviwònman koulis",
      // [Auto-translated] "Filter Settings"
      filterSettings: "Anviwònman Filtè",
      // [Auto-translated] "Filter Presets"
      filterPresets: "Predefini Filtè",
      // "Choices from a Web Service"
      choicesByUrl: "Chwa nan yon sèvis entènèt",
      // "Numbering"
      numbering: "Nimerasyon",
      // "Validators"
      validators: "Validatè",
      // "Navigation"
      navigation: "Navigasyon",
      // "Question Settings"
      question: "Anviwònman kesyon yo",
      // "Pages"
      pages: "Paj",
      // [Auto-translated] "Regional Formats"
      regionalFormat: "Fòma Rejyonal yo",
      // "Quiz Mode"
      timer: "Mòd egzamen",
      // "Calculated Values"
      calculatedValues: "Valè Kalkile",
      // "Triggers"
      triggers: "Deklanche",
      // "Title template"
      templateTitle: "Modèl Tit",
      // "Totals"
      totals: "Total",
      // "Conditions"
      logic: "Kondisyon yo",
      // "Input Mask Settings"
      mask: "Antre Anviwònman Mask",
      layout: {
        // "Panel Layout"
        panel: "Layout panèl",
        // [Auto-translated] "Layout"
        question: "Layout",
        // [Auto-translated] "Layout"
        base: "Layout"
      },
      // "Data"
      data: "Done",
      // "Validation"
      validation: "Validasyon",
      // "Individual Cell Texts"
      cells: "Tèks selil endividyèl yo",
      // "\"Thank You\" Page"
      showOnCompleted: "Paj \"Mèsi\".",
      // "Logo in the Survey Header"
      logo: "Logo nan Header Sondaj la",
      // "Expression"
      expression: "Ekspresyon",
      // "Question Settings"
      questionSettings: "Anviwònman kesyon yo",
      // "Header"
      header: "Tèt",
      // "Background"
      background: "Jan nou koumanse",
      // "Appearance"
      appearance: "Aparans",
      // "Accent colors"
      accentColors: "Koulè aksan",
      // "Surface background"
      surfaceBackground: "Fond sifas",
      // "Scaling"
      scaling: "Eskalad",
      // "Others"
      others: "Lòt moun"
    },
    // "Items"
    items: "Atik",
    // "Make choices visible if"
    choicesVisibleIf: "Fè chwa vizib si",
    // "Make choices selectable if"
    choicesEnableIf: "Fè chwa sélectionnable si",
    // "Increase the inner indent"
    innerIndent: "Ogmante endentasyon anndan an",
    // "Use answers from the last entry as default"
    copyDefaultValueFromLastEntry: "Sèvi ak repons ki soti nan dènye antre a kòm default",
    // "Type expression here..."
    emptyExpressionPlaceHolder: "Tape ekspresyon isit la...",
    // "Clear hidden question values"
    clearIfInvisible: "Klè valè kesyon kache yo",
    // "Store values in the following property"
    valuePropertyName: "Sere valè nan pwopriyete sa a",
    // "Enable search-as-you-type"
    searchEnabled: "Pèmèt rechèch-jan-ou-tape",
    // "Hide selected items"
    hideSelectedItems: "Kache atik yo chwazi yo",
    // "Collapse the dropdown upon selection"
    closeOnSelect: "Ranpli deroule a lè seleksyon an",
    // "Vertical alignment within cells"
    verticalAlign: "Aliyman vètikal nan selil yo",
    // "Alternate row colors"
    alternateRows: "Altène koulè ranje",
    // "Make columns visible if"
    columnsVisibleIf: "Fè kolòn vizib si",
    // "Make rows visible if"
    rowsVisibleIf: "Fè ranje vizib si",
    // "Placeholder text for the comment box"
    otherPlaceholder: "Tèks anplasman pou bwat kòmantè a",
    // "Placeholder text for Local file"
    filePlaceholder: "Tèks anplasman pou dosye lokal",
    // "Placeholder text for Camera"
    photoPlaceholder: "Tèks anplasman pou Kamera",
    // "Placeholder text for Local file or Camera"
    fileOrPhotoPlaceholder: "Tèks anplasman pou dosye lokal oswa kamera",
    // "Rating icon"
    rateType: "Evalyasyon icon",
    // "Ex.: https://api.example.com/books"
    url_placeholder: "Egz.: https://api.example.com/books",
    // "Ex.: categories.fiction"
    path_placeholder: "Egz.: kategori.fiksyon",
    // "Ex.: a)"
    questionStartIndex_placeholder: "Egz.: a)",
    // "Ex.: 6in"
    width_placeholder: "Egz.: 6 pous",
    // "Ex.: 600px"
    minWidth_placeholder: "Egz.: 600px",
    // "Ex.: 50%"
    maxWidth_placeholder: "Egz.: 50%",
    // "auto"
    imageHeight_placeholder: "oto",
    // "auto"
    imageWidth_placeholder: "oto",
    // "Ex.: 100px"
    itemTitleWidth_placeholder: "Egz.: 100px",
    theme: {
      // "Theme"
      themeName: "Tèm",
      // "Question appearance"
      isPanelless: "Kesyon aparans",
      // "Background and corner radius"
      editorPanel: "Background ak reyon kwen",
      // "Background and corner radius"
      questionPanel: "Background ak reyon kwen",
      // "Accent color"
      primaryColor: "Koulè aksan",
      // "Panel and question box opacity"
      panelBackgroundTransparency: "Panel ak bwat kesyon opakite",
      // "Input element opacity"
      questionBackgroundTransparency: "Opakite eleman antre",
      // "Survey font size"
      fontSize: "Gwosè font sondaj",
      // "Survey scale factor"
      scale: "Faktè echèl sondaj la",
      // "Corner radius"
      cornerRadius: "Reyon kwen",
      // "Advanced mode"
      advancedMode: "Mòd avanse",
      // "Title font"
      pageTitle: "Font Tit",
      // "Description font"
      pageDescription: "Deskripsyon font",
      // "Title font"
      questionTitle: "Font Tit",
      // "Description font"
      questionDescription: "Deskripsyon font",
      // [Auto-translated] "Font"
      inputContent: "Font",
      // "Opacity"
      backgroundOpacity: "Opakite", // Auto-generated string
      // [Auto-translated] "Survey font family"
      "--sjs2-typography-font-family-text": "Sondaj font fanmi",
      // [Auto-translated] "Background color"
      "--sjs2-color-utility-surface-survey": "Koulè background",
      // [Auto-translated] "Accent background colors"
      "--sjs2-color-project-brand-600": "Koulè background aksan",
      // [Auto-translated] "Accent foreground colors"
      "--sjs2-color-fg-brand-on-primary": "Koulè premye plan aksan",
      // [Auto-translated] "Error message colors"
      "--sjs2-color-bg-alert-primary": "Erè mesaj koulè",
      // [Auto-translated] "Shadow effects"
      "--sjs2-border-effect-surface-default": "Efè lonbraj",
      // [Auto-translated] "Shadow effects"
      "--sjs2-border-effect-component-formbox-default": "Efè lonbraj",
      // [Auto-translated] "Colors"
      "--sjs2-color-component-input-default-line": "Koulè"
    },
    "header@header": {
      // "View"
      headerView: "Gade",
      // "Logo alignment"
      logoPosition: "Logo aliyman",
      // "Survey title font"
      surveyTitle: "Font tit sondaj la",
      // "Survey description font"
      surveyDescription: "Polis deskripsyon sondaj la",
      // "Survey title font"
      headerTitle: "Font tit sondaj la",
      // "Survey description font"
      headerDescription: "Polis deskripsyon sondaj la",
      // "Content area width"
      inheritWidthFrom: "Lajè zòn kontni",
      // "Text width"
      textAreaWidth: "Lajè tèks",
      // "Background color"
      backgroundColorSwitch: "Koulè background",
      // "Background image"
      backgroundImage: "Imaj background",
      // "Opacity"
      backgroundImageOpacity: "Opakite",
      // "Overlap"
      overlapEnabled: "Sipèpoze",
      // "Logo alignment"
      logoPositionX: "Logo aliyman",
      // "Survey title alignment"
      titlePositionX: "Aliyman tit sondaj la",
      // "Survey description alignment"
      descriptionPositionX: "Sondaj deskripsyon aliyman"
    }
  },
  // Property values
  pv: {
    // "true"
    "true": "vre",
    // "false"
    "false": "fo",
    // "Local file"
    file: "Dosye lokal la",
    // "Camera"
    camera: "Kamera",
    // "Local file or Camera"
    "file-camera": "Dosye lokal oswa Kamera",
    // "Inherit"
    inherit: "Eritye",
    // "Inherit"
    default: "Eritye",
    // "Initial"
    initial: "Inisyal",
    // "Random"
    random: "O aza",
    // "Collapsed"
    collapsed: "Efondre",
    // "Expanded"
    expanded: "Elaji",
    // "None"
    none: "Okenn",
    // "Ascending"
    asc: "Asandan",
    // "Descending"
    desc: "Desandan",
    // "Selected"
    selected: "Chwazi",
    // "Unselected"
    unselected: "Pa seleksyone",
    // "decimal"
    decimal: "desimal",
    // "currency"
    currency: "lajan",
    // "percent"
    percent: "pousan",
    // "First panel is expanded"
    firstExpanded: "Premye panèl agrandi",
    // "Hide question numbers"
    off: "Kache nimewo kesyon yo",
    // "List"
    list: "Lis",
    // [Auto-translated] "Carousel"
    carousel: "Carousel",
    // [Auto-translated] "Tabs"
    tab: "Onglè yo",
    // "Horizontal"
    horizontal: "Orizontal",
    // "Vertical"
    vertical: "Vètikal",
    // [Auto-translated] "Top"
    top: "Tèt",
    // "Bottom"
    bottom: "Anba",
    // "Top and bottom"
    topBottom: "Anlè ak anba",
    // "Left"
    left: "Goch",
    // "Right"
    right: "Dwa",
    // "Center"
    center: "Sant",
    // "Left and right"
    leftRight: "Goch ak dwa",
    // "Middle"
    middle: "Mwayen",
    // "color"
    color: "koulè",
    // "date"
    date: "dat",
    // "datetime"
    datetime: "dat lè",
    // "datetime-local"
    "datetime-local": "dattime-lokal",
    // "email"
    email: "imel",
    // "month"
    month: "mwa",
    // "number"
    number: "nimewo",
    // "password"
    password: "modpas",
    // "range"
    range: "ranje",
    // [Auto-translated] "tel"
    tel: "tel",
    // "text"
    text: "tèks",
    // "time"
    time: "tan",
    // [Auto-translated] "url"
    url: "adrès entènèt",
    // "week"
    week: "semèn",
    // "Hidden"
    hidden: "Kache",
    // "Contain"
    contain: "Genyen",
    // "Cover"
    cover: "Kouvri",
    // "Fill"
    fill: "Ranpli",
    // "Next"
    next: "Pwochen",
    // "Last"
    last: "Denye",
    // "Upon survey completion"
    onComplete: "Lè sondaj fini",
    // "When question gets hidden"
    onHidden: "Lè kesyon vin kache",
    // "When question or its panel/page gets hidden"
    onHiddenContainer: "Lè kesyon oswa panèl/paj li yo vin kache",
    clearInvisibleValues: {
      // "Never"
      none: "Pa janm"
    },
    clearIfInvisible: {
      // "Never"
      none: "Pa janm"
    },
    readOnlyMode: {
      // [Auto-translated] "Read-only"
      readonly: "Li sèlman",
      // [Auto-translated] "View"
      view: "Gade"
    },
    // [Auto-translated] "Radio buttons"
    radio: "Bouton radyo",
    inputType: {
      // "Color"
      color: "Koulè",
      // "Date"
      date: "Dat",
      // "Date and Time"
      "datetime-local": "Dat ak Lè",
      // "Email"
      email: "Imèl",
      // "Month"
      month: "Mwa",
      // "Number"
      number: "Nimewo",
      // "Password"
      password: "Modpas",
      // [Auto-translated] "Range"
      range: "Ranje",
      // "Phone Number"
      tel: "Nimewo Telefòn",
      // "Text"
      text: "Tèks",
      // "Time"
      time: "Tan",
      // [Auto-translated] "URL"
      url: "adrès entènèt",
      // "Week"
      week: "Semèn"
    },
    sliderType: {
      // [Auto-translated] "Single-Value"
      single: "Yon sèl-Valè",
      // [Auto-translated] "Range"
      range: "Pòte"
    },
    tooltipVisibility: {
      // [Auto-translated] "Auto"
      auto: "Oto",
      // [Auto-translated] "Always"
      always: "Toujou",
      // [Auto-translated] "Never"
      never: "Janm"
    },
    notificationType: {
      // [Auto-translated] "Error"
      error: "Erè",
      // [Auto-translated] "Warning"
      warning: "Avètisman",
      // [Auto-translated] "Informational"
      info: "Enfòmasyon"
    },
    cameraFacingMode: {
      // [Auto-translated] "Front"
      user: "Devan",
      // [Auto-translated] "Rear"
      environment: "Dèyè"
    },
    acceptedCategories: {
      // [Auto-translated] "Images"
      image: "Imaj yo",
      // [Auto-translated] "Videos"
      video: "Videyo",
      // [Auto-translated] "Audio"
      audio: "Odyo",
      // [Auto-translated] "Documents"
      document: "Dokiman yo",
      // [Auto-translated] "Archives"
      archive: "Achiv yo",
      // [Auto-translated] "Custom"
      custom: "Koutim"
    },
    autocomplete: {
      // "Full Name"
      name: "Non konplè",
      // "Prefix"
      "honorific-prefix": "Prefiks",
      // "First Name"
      "given-name": "Premye Non",
      // "Middle Name"
      "additional-name": "Mwayen Non",
      // "Last Name"
      "family-name": "Siyati",
      // "Suffix"
      "honorific-suffix": "Sifiks",
      // "Nickname"
      nickname: "Ti non",
      // "Job Title"
      "organization-title": "Tit travay",
      // "User Name"
      username: "Non itilizatè",
      // "New Password"
      "new-password": "Nouvo Modpas",
      // "Current Password"
      "current-password": "Modpas aktyèl la",
      // "Organization Name"
      organization: "Non òganizasyon an",
      // "Full Street Address"
      "street-address": "Adrès Ri konplè",
      // "Address Line 1"
      "address-line1": "Liy adrès 1",
      // "Address Line 2"
      "address-line2": "Liy adrès 2",
      // "Address Line 3"
      "address-line3": "Liy adrès 3",
      // "Level 4 Address"
      "address-level4": "Adrès Nivo 4",
      // "Level 3 Address"
      "address-level3": "Adrès Nivo 3",
      // "Level 2 Address"
      "address-level2": "Adrès Nivo 2",
      // "Level 1 Address"
      "address-level1": "Adrès Nivo 1",
      // "Country Code"
      country: "Kòd Peyi",
      // "Country Name"
      "country-name": "Non Peyi a",
      // "Postal Code"
      "postal-code": "Kòd Postal",
      // "Cardholder Name"
      "cc-name": "Non moun ki gen kat la",
      // "Cardholder First Name"
      "cc-given-name": "Non moun ki gen kat la",
      // "Cardholder Middle Name"
      "cc-additional-name": "Mwayen Non Titular Kat la",
      // "Cardholder Last Name"
      "cc-family-name": "Non moun ki gen kat la",
      // "Credit Card Number"
      "cc-number": "Nimewo Kat Kredi",
      // "Expiration Date"
      "cc-exp": "Dat ekspirasyon",
      // "Expiration Month"
      "cc-exp-month": "Mwa ekspirasyon",
      // "Expiration Year"
      "cc-exp-year": "Ane ekspirasyon",
      // "Card Security Code"
      "cc-csc": "Kòd Sekirite Kat",
      // "Credit Card Type"
      "cc-type": "Kalite kat kredi",
      // "Transaction Currency"
      "transaction-currency": "Tranzaksyon Lajan",
      // "Transaction Amount"
      "transaction-amount": "Kantite Tranzaksyon",
      // "Preferred Language"
      language: "Lang Prefere",
      // "Birthday"
      bday: "anivèsè nesans",
      // "Birthday Day"
      "bday-day": "Jou anivèsè nesans",
      // "Birthday Month"
      "bday-month": "Mwa anivèsè nesans",
      // "Birthday Year"
      "bday-year": "Ane anivèsè nesans",
      // "Gender"
      sex: "Sèks",
      // "Website URL"
      url: "URL sit entènèt",
      // "Profile Photo"
      photo: "Foto pwofil",
      // "Telephone Number"
      tel: "Nimewo Telefòn",
      // "Country Code for Phone"
      "tel-country-code": "Kòd Peyi pou Telefòn",
      // "National Telephone Number"
      "tel-national": "Nimewo Telefòn Nasyonal",
      // "Area Code"
      "tel-area-code": "Kòd zòn",
      // "Local Phone Number"
      "tel-local": "Nimewo Telefòn lokal",
      // "Local Phone Prefix"
      "tel-local-prefix": "Prefiks telefòn lokal yo",
      // "Local Phone Suffix"
      "tel-local-suffix": "Sifiks telefòn lokal yo",
      // "Phone Extension"
      "tel-extension": "Ekstansyon Telefòn",
      // "Email Address"
      email: "Adrès Imèl",
      // "Instant Messaging Protocol"
      impp: "Pwotokòl Instant Messaging"
    },
    maskType: {
      // "None"
      none: "Okenn",
      // "Pattern"
      pattern: "Modèl",
      // "Numeric"
      numeric: "Nimerik",
      // "Date and Time"
      datetime: "Dat ak Lè",
      // "Currency"
      currency: "Lajan"
    },
    inputTextAlignment: {
      // "Auto"
      auto: "Oto",
      // "Left"
      left: "Goch",
      // "Right"
      right: "Dwa"
    },
    // "All"
    all: "Tout",
    // "Page"
    page: "Paj",
    // "Survey"
    survey: "Sondaj",
    // "When switching to the next page"
    onNextPage: "Lè w ap chanje nan pwochen paj la",
    // "After an answer is changed"
    onValueChanged: "Apre yon repons chanje",
    questionsOnPageMode: {
      // "Original structure"
      standard: "Estrikti orijinal la",
      // "Show all questions on one page"
      singlePage: "Montre tout kesyon sou yon paj",
      // "Show single question per page"
      questionPerPage: "Montre yon sèl kesyon pou chak paj",
      // [Auto-translated] "Show single input field per page"
      inputPerPage: "Montre jaden sèl pou chak paj"
    },
    // "Show all questions"
    allQuestions: "Montre tout kesyon yo",
    // "Show answered questions only"
    answeredQuestions: "Montre kesyon repons yo sèlman",
    // "Completed pages"
    pages: "Paj ranpli",
    // "Answered questions"
    questions: "Kesyon reponn",
    // "Answered required questions"
    requiredQuestions: "Reponn kesyon obligatwa yo",
    // "Valid answers"
    correctQuestions: "Repons valab",
    // "Completed pages (button UI)"
    buttons: "Paj ranpli (bouton UI)",
    // "Under the input field"
    underInput: "Anba jaden an opinyon",
    // "Under the question title"
    underTitle: "Anba tit kesyon an",
    // "On lost focus"
    onBlur: "Sou konsantre pèdi",
    // "While typing"
    onTyping: "Pandan w ap tape",
    // "Under the row"
    underRow: "Anba ranje a",
    // "Under the row, display one section only"
    underRowSingle: "Anba ranje a, montre yon sèl ekspansyon ranje sèlman",
    // "Auto"
    auto: "Oto",
    // [Auto-translated] "Always"
    always: "Toujou",
    timerInfoMode: {
      // "Both"
      combined: "Tou de"
    },
    addRowButtonLocation: {
      // "Based on matrix layout"
      default: "Ki baze sou layout matris"
    },
    panelsState: {
      // "Locked"
      default: "Fèmen",
      // "Collapse all"
      collapsed: "Tonbe tout",
      // "Expand all"
      expanded: "Elaji tout",
      // "First expanded"
      firstExpanded: "Premye elaji"
    },
    widthMode: {
      // "Static"
      static: "Estatik",
      // "Responsive"
      responsive: "Reponn"
    },
    contentMode: {
      // "Image"
      image: "Imaj",
      // "Video"
      video: "Videyo",
      // [Auto-translated] "YouTube"
      youtube: "Youtube"
    },
    displayMode: {
      // "Buttons"
      buttons: "Bouton",
      // "Dropdown"
      dropdown: "depoze",
      // [Auto-translated] "Segmented toggle"
      segmented: "Segmented baskile",
      // [Auto-translated] "Radio buttons"
      radio: "Bouton radyo",
      // [Auto-translated] "Checkbox"
      checkbox: "Kaz chèk",
      // [Auto-translated] "Switch"
      switch: "Chanje",
      // [Auto-translated] "Custom"
      custom: "Koutim"
    },
    rateColorMode: {
      // "Default"
      default: "Defo",
      // "Scale"
      scale: "Echèl"
    },
    scaleColorMode: {
      // "Monochrome"
      monochrome: "Monokrom",
      // "Colored"
      colored: "Koulè"
    },
    autoGenerate: {
      // "Auto-generate"
      "true": "Oto-jenere",
      // "Manual"
      "false": "Manyèl"
    },
    rateType: {
      // "Labels"
      labels: "Etikèt",
      // "Stars"
      stars: "Zetwal",
      // "Smileys"
      smileys: "Smie"
    },
    state: {
      // "Locked"
      default: "Fèmen"
    },
    showQuestionNumbers: {
      // "Auto-numbering"
      default: "Oto-nimero",
      // "Auto-numbering"
      on: "Oto-nimero",
      // "Reset on each page"
      onPage: "Reyajiste sou chak paj",
      // "Reset on each panel"
      onpanel: "Reyajiste sou chak panèl",
      // "Recursive numbering"
      recursive: "Nimero rekursif",
      // "No numbering"
      off: "Pa gen nimero"
    },
    descriptionLocation: {
      // "Under the question title"
      underTitle: "Anba tit kesyon an",
      // "Under the input field"
      underInput: "Anba jaden an opinyon"
    },
    selectToRankAreasLayout: {
      // "Next to choices"
      horizontal: "Akote chwa yo",
      // "Above choices"
      vertical: "Pi wo pase chwa yo"
    },
    displayStyle: {
      // "Decimal"
      decimal: "Desimal",
      // "Currency"
      currency: "Lajan",
      // "Percentage"
      percent: "Pousantaj",
      // "Date"
      date: "Dat"
    },
    totalDisplayStyle: {
      // "Decimal"
      decimal: "Desimal",
      // "Currency"
      currency: "Lajan",
      // "Percentage"
      percent: "Pousantaj",
      // "Date"
      date: "Dat"
    },
    rowOrder: {
      // "Original"
      initial: "Orijinal"
    },
    questionOrder: {
      // "Original"
      initial: "Orijinal"
    },
    progressBarLocation: {
      // "Top"
      top: "Tèt",
      // "Bottom"
      bottom: "Anba",
      // "Top and bottom"
      topbottom: "Anlè ak anba",
      // "Above the header"
      aboveheader: "Anwo tèt la",
      // "Below the header"
      belowheader: "Anba tèt la",
      // "Hidden"
      off: "Kache"
    },
    progressBarNavigationTextLocation: {
      // [Auto-translated] "Inline"
      inline: "An liy"
    },
    // "Sum"
    sum: "Sòm",
    // "Count"
    count: "Konte",
    // [Auto-translated] "Min"
    min: "Min",
    // [Auto-translated] "Max"
    max: "Max",
    // "Avg"
    avg: "Mwayèn",
    searchMode: {
      // "Contains"
      contains: "Gen ladann",
      // "Starts with"
      startsWith: "Kòmanse ak"
    },
    backgroundImageFit: {
      // "Auto"
      auto: "Oto",
      // "Cover"
      cover: "Kouvri",
      // "Contain"
      contain: "Genyen",
      // "Stretch"
      fill: "Detire",
      // "Tile"
      tile: "Mozayik"
    },
    backgroundImageAttachment: {
      // "Fixed"
      fixed: "Fiks",
      // [Auto-translated] "Scroll"
      scroll: "Woulo liv"
    },
    headerView: {
      // "Basic"
      basic: "Debaz",
      // "Advanced"
      advanced: "Avanse"
    },
    inheritWidthFrom: {
      // "Same as survey"
      survey: "Menm jan ak sondaj",
      // "Same as container"
      container: "Menm jan ak veso"
    },
    backgroundColorSwitch: {
      // "None"
      none: "Okenn",
      // "Accent color"
      accentColor: "Koulè aksan",
      // [Auto-translated] "Custom"
      custom: "Koutim"
    },
    colorPalette: {
      // "Light"
      light: "Limyè",
      // "Dark"
      dark: "Fè nwa"
    },
    isPanelless: {
      // "Default"
      "false": "Defo",
      // "Without Panels"
      "true": "San Panno"
    },
    progressBarInheritWidthFrom: {
      // "Same as survey"
      survey: "Menm jan ak sondaj",
      // "Same as container"
      container: "Menm jan ak veso"
    },
    toolbarVisibility: {
      // [Auto-translated] "Always"
      always: "Toujou",
      // [Auto-translated] "When the editor has focus"
      onFocus: "Lè editè a gen konsantrasyon",
      // [Auto-translated] "When text is selected"
      onTextSelection: "Lè tèks la chwazi",
      // [Auto-translated] "Never (keyboard shortcuts only)"
      never: "Never (sèlman rakoursi klavye)"
    },
    showKeyboardHints: {
      // [Auto-translated] "Inherit"
      auto: "Eritye",
      // [Auto-translated] "Hide"
      "false": "Kache",
      // [Auto-translated] "Show"
      "true": "Montre"
    }
  },
  // Regions of the "Regional Formats" category. Unlike survey languages, a region can be
  regionLocales: {
    // [Auto-translated] "Arabic"
    ar: "arab",
    // [Auto-translated] "Bulgarian"
    bg: "Bilgari",
    // [Auto-translated] "Catalan"
    ca: "Catalan",
    // [Auto-translated] "Czech"
    cs: "Tchekoslovaki",
    // [Auto-translated] "Welsh"
    cy: "Welsh",
    // [Auto-translated] "Danish"
    da: "Danwa",
    // [Auto-translated] "German"
    de: "Alman",
    // [Auto-translated] "Greek"
    el: "Grèk",
    // [Auto-translated] "English"
    en: "Angle",
    // [Auto-translated] "English (Australia)"
    "en-AU": "Angle (Ostrali)",
    // [Auto-translated] "English (Canada)"
    "en-CA": "Angle (Kanada)",
    // [Auto-translated] "English (United Kingdom)"
    "en-GB": "Angle (Wayòm Ini)",
    // [Auto-translated] "English (Ireland)"
    "en-IE": "Angle (Iland)",
    // [Auto-translated] "English (India)"
    "en-IN": "Angle (peyi Zend)",
    // [Auto-translated] "English (New Zealand)"
    "en-NZ": "Angle (New Zeland)",
    // [Auto-translated] "English (South Africa)"
    "en-ZA": "Angle (Lafrik di sid)",
    // [Auto-translated] "Spanish"
    es: "Panyòl",
    // [Auto-translated] "Estonian"
    et: "Estonyen",
    // [Auto-translated] "Basque"
    eu: "Basque",
    // [Auto-translated] "Persian"
    fa: "Pèsik",
    // [Auto-translated] "Finnish"
    fi: "Finnish",
    // [Auto-translated] "Filipino"
    fil: "Filipin",
    // [Auto-translated] "French"
    fr: "Franse",
    // [Auto-translated] "French (Canada)"
    "fr-CA": "Franse (Kanada)",
    // [Auto-translated] "French (Switzerland)"
    "fr-CH": "Franse ( Swis )",
    // [Auto-translated] "Hebrew"
    he: "Ebre",
    // [Auto-translated] "Hindi"
    hi: "Hindi",
    // [Auto-translated] "Croatian"
    hr: "Kwoasyen",
    // [Auto-translated] "Haitian Creole"
    ht: "Kreyòl Ayisyen",
    // [Auto-translated] "Hungarian"
    hu: "Ongwa",
    // [Auto-translated] "Indonesian"
    id: "Endonezi",
    // [Auto-translated] "Icelandic"
    is: "Islann",
    // [Auto-translated] "Italian"
    it: "Italyen",
    // [Auto-translated] "Japanese"
    ja: "Japonè",
    // [Auto-translated] "Georgian"
    ka: "Jòjyen",
    // [Auto-translated] "Kazakh"
    kk: "Kazak",
    // [Auto-translated] "Korean"
    ko: "Koreyen",
    // [Auto-translated] "Lithuanian"
    lt: "Lityanyen",
    // [Auto-translated] "Latvian"
    lv: "Leton",
    // [Auto-translated] "Macedonian"
    mk: "Masedwan",
    // [Auto-translated] "Burmese"
    mm: "Birman",
    // [Auto-translated] "Malay"
    ms: "Malay",
    // [Auto-translated] "Dutch"
    nl: "Olandè",
    // [Auto-translated] "Dutch (Belgium)"
    "nl-BE": "Olandè ( Bèljik )",
    // [Auto-translated] "Norwegian"
    no: "Nòvejyen",
    // [Auto-translated] "Polish"
    pl: "Polonè",
    // [Auto-translated] "Portuguese"
    pt: "Pòtigè",
    // [Auto-translated] "Portuguese (Brazil)"
    "pt-BR": "Pòtigè ( Brezil )",
    // [Auto-translated] "Romanian"
    ro: "Romanian",
    // [Auto-translated] "Russian"
    ru: "Ris",
    // [Auto-translated] "Slovak"
    sk: "Slovak",
    // [Auto-translated] "Slovenian"
    sl: "Sloveni",
    // [Auto-translated] "Serbian"
    sr: "Sèb",
    // [Auto-translated] "Swedish"
    sv: "Swedish",
    // [Auto-translated] "Swahili"
    sw: "Swahili",
    // [Auto-translated] "Telugu"
    tel: "Telugu",
    // [Auto-translated] "Tajik"
    tg: "Tajik",
    // [Auto-translated] "Thai"
    th: "Thai",
    // [Auto-translated] "Turkish"
    tr: "Tik",
    // [Auto-translated] "Ukrainian"
    uk: "Ikrenyen",
    // [Auto-translated] "Urdu"
    ur: "Oudou",
    // [Auto-translated] "Vietnamese"
    vi: "Vyetnamyen",
    // [Auto-translated] "Chinese"
    zh: "Chinwa",
    // [Auto-translated] "Chinese (Simplified)"
    "zh-CN": "Chinwa (Senplifye)",
    // [Auto-translated] "Chinese (Traditional)"
    "zh-TW": "Chinwa (tradisyonèl)"
  },
  // Operators
  op: {
    // "Empty"
    empty: "Vide",
    // "Not empty"
    notempty: "Pa vid",
    // "Equals"
    equal: "Egal",
    // "Does not equal"
    notequal: "Pa egal",
    // "Contains"
    contains: "Gen ladann",
    // "Does not contain"
    notcontains: "Pa genyen",
    // "Any of"
    anyof: "Nenpòt nan",
    // [Auto-translated] "None of"
    noneof: "Okenn nan",
    // "All of"
    allof: "Tout",
    // "Greater than"
    greater: "Pi gran pase",
    // "Less than"
    less: "Mwens pase",
    // "Greater than or equal to"
    greaterorequal: "Pi gran pase oswa egal a",
    // "Less than or equal to"
    lessorequal: "Mwens pase oswa egal a",
    // "and"
    and: "epi",
    // "or"
    or: "oswa"
  },
  // Preview (Survey)
  ts: {
    // "Select the page to test it"
    selectPage: "Chwazi paj la pou teste li",
    // "Show invisible elements"
    showInvisibleElements: "Montre eleman envizib yo",
    // "Hide invisible elements"
    hideInvisibleElements: "Kache eleman envizib yo",
    // "Previous"
    prevPage: "Anvan yo",
    // "Next"
    nextPage: "Pwochen"
  },
  validators: {
    // "Answer count"
    answercountvalidator: "Konte repons",
    // "Email"
    emailvalidator: "Imèl",
    // "Expression"
    expressionvalidator: "Ekspresyon",
    // "Number"
    numericvalidator: "Nimewo",
    // [Auto-translated] "Regex"
    regexvalidator: "Regex",
    // "Text"
    textvalidator: "Tèks"
  },
  triggers: {
    // "Complete survey"
    completetrigger: "Ranpli sondaj",
    // "Set answer"
    setvaluetrigger: "Mete repons",
    // "Copy answer"
    copyvaluetrigger: "Kopi repons",
    // "Skip to question"
    skiptrigger: "Ale nan kesyon",
    // "Run expression"
    runexpressiontrigger: "Kouri ekspresyon",
    // "change visibility (deprecated)"
    visibletrigger: "chanje vizibilite (depreche)"
  },
  peplaceholder: {
    regionalformat: {
      // [Auto-translated] "Same as survey language"
      locale: "Menm jan ak lang sondaj"
    },
    patternmask: {
      // "Ex.: +1(999)-999-99-99"
      pattern: "Egz.: +1(999)-999-99-99"
    },
    datetimemask: {
      // "Ex.: mm/dd/yyyy HH:MM:ss"
      pattern: "Egz.: mm/jj/aaaa HH:MM:ss"
    },
    panelbase: {
      // "Ex.: 200px"
      questionTitleWidth: "Egzanp: 200px"
    },
    panellayoutcolumn: {
      // "Ex.: 30%"
      effectiveWidth: "Egz.: 30%",
      // "Ex.: 200px"
      questionTitleWidth: "Egzanp: 200px"
    }
  },
  pehelp: {
    panel: {
      // "A panel ID that is not visible to respondents."
      name: "Yon ID panèl ki pa vizib pou moun ki reponn yo.",
      // "Type a panel subtitle."
      description: "Tape yon sous-titre panèl.",
      // "Use the magic wand icon to set a conditional rule that determines panel visibility."
      visibleIf: "Sèvi ak icon ralonj majik la pou mete yon règ kondisyonèl ki detèmine vizibilite panèl la.",
      // "Use the magic wand icon to set a conditional rule that disables the read-only mode for the panel."
      enableIf: "Sèvi ak icon ralonj majik la pou mete yon règ kondisyonèl ki enfim mòd lekti sèlman pou panèl la.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "Sèvi ak icon ralonj majik la pou mete yon règ kondisyonèl ki anpeche soumèt sondaj sof si omwen yon kesyon anbrike gen yon repons.",
      // "Applies to all questions within this panel. When set to \"Hidden\", it also hides question descriptions. If you want to override this setting, define title alignment rules for individual questions. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default). "
      questionTitleLocation: "Aplike pou tout kesyon ki nan panèl sa a. Lè yo mete sou \"Hidden\", li kache tou deskripsyon kesyon yo. Si ou vle chanje paramèt sa a, defini règ aliyman tit pou kesyon endividyèl yo. Opsyon \"Eritye\" aplike nivo paj (si yo mete) oswa nivo sondaj (\"Top\" pa default).",
      // "Sets consistent width for question titles when they are aligned to the left of their question boxes. Accepts CSS values (px, %, in, pt, etc.)."
      questionTitleWidth: "Mete lajè ki konsistan pou tit kesyon yo lè yo aliyen sou bò gòch bwat kesyon yo. Aksepte valè CSS (px, %, in, pt, elatriye).",
      // "Sets the location of an error message in relation to all questions within the panel. The \"Inherit\" option applies the page-level (if set) or survey-level setting."
      questionErrorLocation: "Mete kote yon mesaj erè an relasyon ak tout kesyon ki nan panèl la. Opsyon \"Eritite\" aplike paramèt nivo paj (si yo tabli) oswa nivo sondaj la.",
      // "Keeps the original order of questions or randomizes them. The \"Inherit\" option applies the page-level (if set) or survey-level setting."
      questionOrder: "Kenbe lòd orijinal la nan kesyon oswa randomize yo. Opsyon \"Eritite\" aplike paramèt nivo paj (si yo tabli) oswa nivo sondaj la.",
      // "Repositions the panel to the end of a selected page."
      page: "Repositionne panèl la nan fen yon paj chwazi.",
      // "Adds space or margin between the panel content and the left border of the panel box."
      innerIndent: "Ajoute espas oswa maj ant kontni panèl la ak fwontyè gòch bwat panèl la.",
      // "Unselect to display the panel in one line with the previous question or panel. The setting doesn't apply if the panel is the first element in your form."
      startWithNewLine: "Deseleksyone pou montre panèl la nan yon liy ak kesyon oswa panèl anvan an. Anviwònman an pa aplike si panèl la se premye eleman nan fòm ou a.",
      // "Choose from: \"Expanded\" - the panel is displayed in full and can be collapsed; \"Collapsed\" - the panel displays only the title and description and can be expanded; \"Locked\" - the panel is displayed in full and cannot be collapsed."
      state: "Chwazi nan: \"Elaji\" - panèl la parèt an antye epi yo ka tonbe; \"Efondre\" - panèl la montre sèlman tit la ak deskripsyon epi li ka elaji; \"Kloke\" - panèl la parèt an antye epi yo pa ka tonbe.",
      // "Sets the width of the panel in proportion to other survey elements in the same line. Accepts CSS values (px, %, in, pt, etc.)."
      width: "Mete lajè panèl la an pwopòsyon ak lòt eleman sondaj nan menm liy lan. Aksepte valè CSS (px, %, in, pt, elatriye).",
      // "Assigns numbers to questions nested within this panel."
      showQuestionNumbers: "Bay nimewo pou kesyon ki enbrike nan panèl sa a.",
      // "Specifies how many columns this panel spans within the grid layout."
      effectiveColSpan: "Espesifye konbyen kolòn panèl sa a kouvri nan layout kadriyaj la.",
      // "This table lets you configure each grid column within the panel. It automatically sets the width percentage for each column based on the maximum number of elements in a row. To customize the grid layout, manually adjust these values and define the title width for all questions in each column."
      gridLayoutColumns: "Tablo sa a pèmèt ou konfigirasyon chak kolòn kadriyaj nan panèl la. Li otomatikman fikse pousantaj lajè pou chak kolòn ki baze sou kantite maksimòm eleman nan yon ranje. Pou personnaliser layout kadriyaj la, ajiste valè sa yo manyèlman epi defini lajè tit la pou tout kesyon ki nan chak kolòn.",
      // [Auto-translated] "Specifies how questions inside this panel appear when they are read-only. \"Read-Only\" displays the questions with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the parent panel, page, or survey (\"Read-Only\" by default)."
      readOnlyMode: "Espesifye ki jan kesyon yo andedan panèl sa a parèt lè yo se li sèlman. \"Li sèlman\" montre kesyon yo ak kontwòl opinyon abityèl yo, men enfim pou koreksyon. \"View\" montre repons kòm tèks oswa lòt eleman ki pa entèaktif. \"Eritye\" itilize mòd ki mete pou panèl paran, paj, oswa sondaj (\"Li sèlman\" pa default)."
    },
    paneldynamic: {
      // "A panel ID that is not visible to respondents."
      name: "Yon ID panèl ki pa vizib pou moun ki reponn yo.",
      // "Type a panel subtitle."
      description: "Tape yon sous-titre panèl.",
      // "Use the magic wand icon to set a conditional rule that determines panel visibility."
      visibleIf: "Sèvi ak icon ralonj majik la pou mete yon règ kondisyonèl ki detèmine vizibilite panèl la.",
      // "Use the magic wand icon to set a conditional rule that disables the read-only mode for the panel."
      enableIf: "Sèvi ak icon ralonj majik la pou mete yon règ kondisyonèl ki enfim mòd lekti sèlman pou panèl la.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "Sèvi ak icon ralonj majik la pou mete yon règ kondisyonèl ki anpeche soumèt sondaj sòf si omwen yon kesyon anbrike gen yon repons.",
      // "Applies to all questions within this dynamic panel. If you want to override this setting, define title alignment rules for individual questions. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default)."
      templateQuestionTitleLocation: "Aplike pou tout kesyon ki nan panèl sa a. Si ou vle chanje paramèt sa a, defini règ aliyman tit pou kesyon endividyèl yo. Opsyon \"Eritye\" aplike nivo paj (si yo mete) oswa nivo sondaj (\"Top\" pa default).",
      // "Sets consistent width for question titles when they are aligned to the left of their question boxes. Accepts CSS values (px, %, in, pt, etc.)."
      templateQuestionTitleWidth: "Mete lajè ki konsistan pou tit kesyon yo lè yo aliyen sou bò gòch bwat kesyon yo. Aksepte valè CSS (px, %, in, pt, elatriye).",
      // "Sets the location of an error message in relation to a question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default)."
      templateErrorLocation: "Mete kote yon mesaj erè an relasyon ak yon kesyon ki pa valab. Chwazi ant: \"Top\" - yo mete yon tèks erè nan tèt bwat kesyon an; \"Anba\" - yo mete yon tèks erè nan pati anba bwat kesyon an. Opsyon \"Eritye\" aplike nivo paj (si yo mete) oswa nivo sondaj (\"Top\" pa default).",
      // "Sets the location of an error message in relation to all questions within the panel. The \"Inherit\" option applies the page-level (if set) or survey-level setting."
      errorLocation: "Mete kote yon mesaj erè an relasyon ak tout kesyon ki nan panèl la. Opsyon \"Eritite\" aplike paramèt nivo paj (si yo tabli) oswa nivo sondaj la.",
      // "Repositions the panel to the end of a selected page."
      page: "Repositionne panèl la nan fen yon paj chwazi.",
      // [Auto-translated] "Adds space or margin between the panel content and the left border of the panel box."
      indent: "Ajoute espas oswa maj ant kontni an panèl ak fwontyè a gòch nan bwat panèl la.",
      // "Unselect to display the panel in one line with the previous question or panel. The setting doesn't apply if the panel is the first element in your form."
      startWithNewLine: "Deseleksyone pou montre panèl la nan yon liy ak kesyon oswa panèl anvan an. Anviwònman an pa aplike si panèl la se premye eleman nan fòm ou a.",
      // "Choose from: \"Expanded\" - the panel is displayed in full and can be collapsed; \"Collapsed\" - the panel displays only the title and description and can be expanded; \"Locked\" - the panel is displayed in full and cannot be collapsed."
      state: "Chwazi nan: \"Elaji\" - panèl la parèt an antye epi yo ka tonbe; \"Efondre\" - panèl la montre sèlman tit la ak deskripsyon epi li ka elaji; \"Kloke\" - panèl la parèt an antye epi yo pa ka tonbe.",
      // "Sets the width of the panel in proportion to other survey elements in the same line. Accepts CSS values (px, %, in, pt, etc.)."
      width: "Mete lajè panèl la an pwopòsyon ak lòt eleman sondaj nan menm liy lan. Aksepte valè CSS (px, %, in, pt, elatriye).",
      // "Type in a template for entry titles. Use {panelIndex} for the entry's general position and {visiblePanelIndex} for its order among visible entries. Insert these placeholders into the pattern to add automatic numbering."
      templateTitle: "Tape yon modèl pou tit panèl dinamik. Sèvi ak {panelIndex} pou pozisyon jeneral panèl la ak {visiblePanelIndex} pou lòd li nan mitan panno vizib. Mete espas sa yo nan modèl la pou ajoute nimero otomatik.",
      // [Auto-translated] "A fallback text for entry titles that applies when the entry title pattern doesn't produce a meaningful value. Use {panelIndex} for the entry's general position and {visiblePanelIndex} for its order among visible entries."
      templateTitlePlaceholder: "Yon tèks fallback pou antre ki aplike lè modèl antre a pa pwodwi yon valè siyifikatif. Sèvi ak {panelIndex} pou pozisyon jeneral antre a ak {visiblePanelIndex} pou lòd li yo nan mitan antre vizib.",
      // "Type in a template for tab titles. Use {panelIndex} for an entry's general position and {visiblePanelIndex} for its order among visible entries. Insert these placeholders into the pattern to add automatic numbering."
      templateTabTitle: "Tape yon modèl pou tit tab yo. Sèvi ak {panelIndex} pou pozisyon jeneral yon panèl ak {visiblePanelIndex} pou lòd li nan mitan panno vizib. Mete espas sa yo nan modèl la pou ajoute nimero otomatik.",
      // "A fallback text for tab titles that applies when the tab title pattern doesn't produce a meaningful value."
      tabTitlePlaceholder: "Yon tèks sekou pou tit tab ki aplike lè modèl tit tab la pa pwodui yon valè ki gen sans.",
      // "This setting allows you to control the visibility of individual entries within the dynamic panel. Use the `{panel}` placeholder to reference the current entry in your expression."
      templateVisibleIf: "Anviwònman sa a pèmèt ou kontwole vizibilite panno endividyèl yo nan panèl dinamik la. Sèvi ak `{panel}` anplasman pou fè referans a panèl aktyèl la nan ekspresyon ou.",
      // "This setting is automatically inherited by all questions within this dynamic panel. If you want to override this setting, define title alignment rules for individual questions. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default)."
      titleLocation: "Anviwònman sa a otomatikman eritye pa tout kesyon ki nan panèl sa a. Si ou vle chanje paramèt sa a, defini règ aliyman tit pou kesyon endividyèl yo. Opsyon \"Eritye\" aplike nivo paj (si yo mete) oswa nivo sondaj (\"Top\" pa default).",
      // "The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Under the panel title\" by default)."
      descriptionLocation: "Opsyon \"Eritite\" aplike nivo paj la (si yo tabli) oswa nivo sondaj (\"Anba tit panèl la\" pa default).",
      // "Defines the position of a newly added entry. By default, new entries are added to the end. Select \"Next\" to insert a new entry after the current one."
      newPanelPosition: "Defini pozisyon yon panèl ki fèk ajoute. Pa default, nouvo panno yo ajoute nan fen an. Chwazi \"Next\" pou mete yon nouvo panèl apre youn aktyèl la.",
      // "Duplicates answers from the last entry and assigns them to the next added entry."
      copyDefaultValueFromLastEntry: "Duplike repons ki soti nan dènye panèl la epi asiyen yo nan pwochen panèl dinamik ajoute a.",
      // "Reference a question name to require a user to provide a unique response for this question in each entry."
      keyName: "Referans yon non kesyon pou mande pou yon itilizatè bay yon repons inik pou kesyon sa a nan chak panèl.",
      // "Triggers a confirmation prompt before removing an entry."
      confirmDelete: "Deklanche yon konfimasyon pouse anvan ou retire yon panèl.",
      // [Auto-translated] "Specify an expression that calculates the number of entries. This expression overrides the \"Initial number of entries\" setting and is reevaluated whenever the values it references change. The result is limited by the \"Minimum number of entries\" and \"Maximum number of entries\" settings. While this expression is set, respondents cannot add or remove entries manually."
      panelCountExpression: "Espesifye yon ekspresyon ki kalkile kantite antre yo. Ekspresyon sa a depase anviwònman an \"Premye kantite antre\" epi li re-evalye chak fwa valè yo li referans chanje. Rezilta a limite pa \"Kantite minimòm antre yo\" ak \"Maksimòm kantite antre\". Pandan ke ekspresyon sa a mete, moun ki repond yo pa ka ajoute oswa retire antre manyèlman.",
      // [Auto-translated] "Specifies the number of entries displayed on each page of the panel. `0` disables pagination and displays all entries."
      pageSize: "Espesifye kantite antre yo montre sou chak paj nan panèl la. '0' enfim paginasyon ak montre tout antre yo.",
      // [Auto-translated] "Allows respondents to sort entries using the sort bar."
      allowSort: "Pèmèt moun ki repond sòt antre lè l sèvi avèk ba a sòt.",
      // [Auto-translated] "Defines the initial entry order. Respondents can change it if sorting is allowed. When sorting by multiple questions, each question sorts entries within the order established by the preceding question. Drag questions to change their priority."
      sortCriteria: "Defini lòd antre inisyal la. Moun ki repond yo ka chanje li si klasman pèmèt. Lè triye pa kesyon miltip, chak kesyon sòt antre nan lòd la etabli pa kesyon anvan an. Trennen kesyon yo chanje priyorite yo.",
      // [Auto-translated] "Assigns numbers to questions nested within the dynamic panel."
      showQuestionNumbers: "Asiyen nimewo nan kesyon ki enbrike nan panèl dinamik la."
    },
    matrixdynamic: {
      // [Auto-translated] "Allows respondents to sort rows by clicking column headers or using the sort bar."
      allowSort: "Pèmèt moun ki repond sòt ranje ranje pa klike sou kolòn oswa lè l sèvi avèk ba a sòt.",
      // [Auto-translated] "Defines the initial row order. Respondents can change it if sorting is allowed. When sorting by multiple columns, each column sorts rows within the order established by the preceding column. Drag columns to change their priority."
      sortCriteria: "Defini lòd premye ranje a. Moun ki repond yo ka chanje li si se klasman pèmèt. Lè triye pa kolòn miltip, chak kolòn sòt ranje ranje nan lòd la etabli pa kolòn anvan an. Trennen kolòn yo chanje priyorite yo.",
      // [Auto-translated] "\"Auto\" displays the sort bar only when the matrix has no sortable column headers: the headers are hidden, the matrix uses the mobile layout, or rows are transposed to columns. \"Always\" displays the sort bar even when sortable column headers are visible."
      showSortBar: "\"Auto\" montre ba a sòt sèlman lè matris la pa gen okenn kolòn triyabl: yo kache, matris la itilize Layout mobil lan, oswa ranje yo transpoze nan kolòn. \"Toujou\" montre ba a sòt menm lè kolòn triyabl yo vizib.",
      // [Auto-translated] "Specify an expression that calculates the number of rows. This expression overrides the \"Initial number of rows\" setting and is reevaluated whenever the values it references change. The result is limited by the \"Minimum number of rows\" and \"Maximum number of rows\" settings. While this expression is set, respondents cannot add or remove rows manually."
      rowCountExpression: "Presize yon ekspresyon ki kalkile kantite ranje. Ekspresyon sa a depase anviwònman an \"Nimewo inisyal ranje\" epi li re-evalye chak fwa valè yo li referans chanje. Rezilta a limite pa \"Kantite minimòm\" ak \"Maksimòm kantite ranje\" anviwònman. Pandan ke ekspresyon sa a mete, moun ki repond yo pa ka ajoute oswa retire ranje manyèlman.",
      // [Auto-translated] "Triggers a confirmation prompt before removing a row."
      confirmDelete: "Deklanche yon konfimasyon pouse anvan ou retire yon ranje.",
      // [Auto-translated] "Automatically expands the detail section when a new row is added to the matrix."
      detailPanelShowOnAdding: "Otomatikman ogmante seksyon an detay lè yon nouvo ranje ajoute nan matris la."
    },
    // [Auto-translated] "Specifies the number of rows displayed on each page of the matrix. `0` disables pagination and displays all rows."
    pageSize: "Espesifye kantite ranje ki parèt sou chak paj nan matris la. '0' enfim paginasyon ak montre tout ranje.",
    // [Auto-translated] "Specifies how many fields a respondent can sort by at once."
    maxSortLevel: "Espesifye konbyen jaden yon moun ki repond ka sòt pa nan yon fwa.",
    // "Duplicates answers from the last row and assigns them to the next added dynamic row."
    copyDefaultValueFromLastEntry: "Duplike repons ki soti nan dènye ranje a epi asiyen yo nan pwochen ranje dinamik ajoute a.",
    // "This setting allows you to assign a default answer value based on an expression. The expression can include basic calculations - `{q1_id} + {q2_id}`, Boolean expressions, such as `{age} > 60`, and functions: `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc. The value determined by this expression serves as the initial default value that can be overridden by a respondent's manual input."
    defaultValueExpression: "Anviwònman sa a pèmèt ou bay yon valè repons default ki baze sou yon ekspresyon. Ekspresyon an ka gen ladan kalkil debaz - `{q1_id} + {q2_id}`, ekspresyon Boolean, tankou `{age} > 60`, ak fonksyon: `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, elatriye. Valè ki detèmine pa ekspresyon sa a sèvi kòm valè defo inisyal ki ka pase sou plas pa manyèl yon moun ki reponn.",
    // "Use the magic wand icon to set a conditional rule that determines when a respondent's input is reset to the value based on the \"Default value expression\" or \"Set value expression\" or to the \"Default answer\" value (if either is set)."
    resetValueIf: "Sèvi ak icon ralonj majik la pou mete yon règ kondisyonèl ki detèmine lè opinyon yon repondan yo reset sou valè a ki baze sou \"Espresyon valè default\" oswa \"Mete ekspresyon valè \" oswa nan valè \"Repons Default\" (si youn nan yo mete).",
    // "Use the magic wand icon to set a conditional rule that determines when to run the \"Set value expression\" and dynamically assign the resulting value as a response."
    setValueIf: "Sèvi ak icon ralonj majik la pou tabli yon règ kondisyonèl ki detèmine lè pou w kouri \"Mete ekspresyon valè a\" epi bay dinamik valè ki lakòz kòm yon repons.",
    // "Specify an expression that defines the value to be set when the conditions in the \"Set value if\" rule are met. The expression can include basic calculations - `{q1_id} + {q2_id}`, Boolean expressions, such as `{age} > 60`, and functions: `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc. The value determined by this expression can be overridden by a respondent's manual input."
    setValueExpression: "Espesifye yon ekspresyon ki defini valè yo dwe mete lè kondisyon yo nan règ \"Mete valè si\" yo satisfè. Ekspresyon an ka gen ladan kalkil debaz - `{q1_id} + {q2_id}`, ekspresyon Boolean, tankou `{age} > 60`, ak fonksyon: `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, elatriye. Valè ki detèmine pa ekspresyon sa a ka pase sou valè pa manyèl yon moun ki reponn.",
    // "Survey Creator allows you to manually adjust the inline widths of form elements to control the layout. If this doesn't produce the desired outcome, you can enable the grid layout, which structures form elements using a column-based system. To configure layout columns, select a page or panel and use the \"Question Settings\" → \"Grid columns\" table. To adjust how many columns a question spans, select it and set the desired value in the \"Layout\" → \"Column span\" field."
    gridLayoutEnabled: "Sondaj Kreyatè pèmèt ou ajiste manyèlman lajè inline eleman fòm yo pou kontwole layout la. Si sa a pa pwodui rezilta vle a, ou ka pèmèt Layout kadriyaj la, ki estrikti fòme eleman lè l sèvi avèk yon sistèm ki baze sou kolòn. Pou konfigirasyon kolòn layout, chwazi yon paj oswa yon panèl epi sèvi ak tab \"Anviwònman Kesyon\" → \"Kolòn Grid\". Pou ajiste konbyen kolòn yon kesyon span, chwazi li epi mete valè ou vle a nan jaden \"Layout\" → \"Column span\".",
    question: {
      // "A question ID that is not visible to respondents."
      name: "Yon ID kesyon ki pa vizib pou moun ki reponn yo.",
      // "Type a question subtitle."
      description: "Tape yon soustit kesyon.",
      // "Use the magic wand icon to set a conditional rule that determines question visibility."
      visibleIf: "Sèvi ak icon ralonj majik la pou mete yon règ kondisyonèl ki detèmine vizibilite kesyon an.",
      // "Use the magic wand icon to set a conditional rule that disables the read-only mode for the question."
      enableIf: "Sèvi ak icon ralonj majik la pou mete yon règ kondisyonèl ki enfim mòd lekti sèlman pou kesyon an.",
      // "Use the magic wand icon to set a conditional rule that prevents survey advancing or submission unless the question received an answer."
      requiredIf: "Sèvi ak icon ralonj majik la pou mete yon règ kondisyonèl ki anpeche sondaj avanse oswa soumèt sòf si kesyon an te resevwa yon repons.",
      // "Unselect to display the question in one line with the previous question or panel. The setting doesn't apply if the question is the first element in your form."
      startWithNewLine: "Dezeleksyone pou montre kesyon an nan yon liy ak kesyon anvan an oswa panèl la. Anviwònman an pa aplike si kesyon an se premye eleman nan fòm ou a.",
      // "Repositions the question to the end of a selected page."
      page: "Repoze kesyon an nan fen yon paj chwazi.",
      // "Choose from: \"Expanded\" - the question box is displayed in full and can be collapsed; \"Collapsed\" - the question box displays only the title and description and can be expanded; \"Locked\" - the question box is displayed in full and cannot be collapsed."
      state: "Chwazi nan: \"Elaji\" - bwat kesyon an parèt an antye epi yo ka tonbe; \"Efondre\" - bwat kesyon an montre sèlman tit la ak deskripsyon epi yo ka elaji; \"Kloke\" - bwat kesyon an parèt an antye epi yo pa ka tonbe.",
      // "Overrides title alignment rules defined on a panel, page, or survey level. When set to \"Hidden\", it also hides question descriptions. The \"Inherit\" option applies any higher-level settings (if set) or survey-level setting (\"Top\" by default)."
      titleLocation: "Ranplase règ aliyman tit defini sou yon panèl, paj, oswa nivo sondaj. Lè yo mete sou \"Hidden\", li kache tou deskripsyon kesyon yo. Opsyon \"Eritite\" aplike nenpòt paramèt ki pi wo nivo (si yo mete) oswa anviwònman nivo sondaj (\"Top\" pa default).",
      // "The \"Inherit\" option applies the survey-level setting (\"Under the question title\" by default)."
      descriptionLocation: "Opsyon \"Eritye\" aplike anviwònman nivo sondaj la (\"Anba tit kesyon an\" pa default).",
      // "Sets the location of an error message in relation to the question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box. The \"Inherit\" option applies the survey-level setting (\"Top\" by default)."
      errorLocation: "Mete kote yon mesaj erè an relasyon ak kesyon an ki pa valab. Chwazi ant: \"Top\" - yo mete yon tèks erè nan tèt bwat kesyon an; \"Anba\" - yo mete yon tèks erè nan pati anba bwat kesyon an. Opsyon \"Eritite\" aplike anviwònman nivo sondaj la (\"Top\" pa default).",
      // "Adds space or margin between the question content and the left border of the question box."
      indent: "Ajoute espas oswa maj ant kontni kesyon an ak fwontyè gòch bwat kesyon an.",
      // "Sets the width of the question in proportion to other survey elements in the same line. Accepts CSS values (px, %, in, pt, etc.)."
      width: "Mete lajè kesyon an nan pwopòsyon ak lòt eleman sondaj nan menm liy lan. Aksepte valè CSS (px, %, in, pt, elatriye).",
      // "Choose from: \"On lost focus\" - the value is updated when the input field loses focus; \"While typing\" - the value is updated in real-time, as users are typing. The \"Inherit\" option applies the survey-level setting (\"On lost focus\" by default)."
      textUpdateMode: "Chwazi nan: \"Sou pèdi konsantre\" - valè a mete ajou lè jaden an opinyon konsantre; \"Pandan ke tape\" - valè a mete ajou nan tan reyèl, kòm itilizatè yo ap tape. Opsyon \"Eritaj\" aplike anviwònman an sondaj-nivo (\"Sou pèdi konsantre\" pa default).",
      // [Auto-translated] "You can use any web service as a data source for multiple-choice questions. To populate choice values, enter the URL of the service providing the data."
      url: "Ou ka itilize nenpòt sèvis entènèt kòm yon sous done pou kesyon chwa miltip. Pou popilasyon valè chwa, antre nan URL la nan sèvis la bay done yo.",
      // [Auto-translated] "A comparison operation used to filter the drop-down list."
      searchMode: "Yon operasyon konparezon itilize pou filtre lis la gout-desann.",
      // [Auto-translated] "Long texts in choice options will automatically generate line breaks to fit within the drop-down menu. Unselect if you want the texts to clip."
      textWrapEnabled: "Long tèks nan opsyon chwa pral otomatikman jenere liy liy yo anfòm nan meni an gout-desann. Sòf si ou vle tèks yo klip.",
      // [Auto-translated] "Specifies how many columns this question spans within the grid layout."
      effectiveColSpan: "Espesifye konbyen kolòn kesyon sa a kouvri nan layout la kadriyaj.",
      // [Auto-translated] "Specifies how the question appears when it is read-only. \"Read-Only\" displays the question with its usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the parent panel, page, or survey (\"Read-Only\" by default)."
      readOnlyMode: "Espesifye ki jan kesyon an parèt lè li se li sèlman. \"Li sèlman\" montre kesyon an ak kontwòl opinyon abityèl li yo, men enfim pou koreksyon. \"View\" montre repons kòm tèks oswa lòt eleman ki pa entèaktif. \"Eritye\" itilize mòd la mete pou panèl paran, paj, oswa sondaj (\"Read-Only\" pa default).",
      // [Auto-translated] "Displays hints for available keyboard actions below this question. The \"Inherit\" option applies the survey-level setting."
      showKeyboardHints: "Montre allusion pou aksyon klavye ki disponib anba kesyon sa a. Opsyon \"Eritye\" aplike anviwònman sondaj nivo a."
    },
    surveyvalidator: {
      // "Use the magic wand icon to define when the question's value is considered valid."
      expression: "Sèvi ak icon majik la pou defini lè valè kesyon an konsidere valab.",
      // [Auto-translated] "Errors block progress until resolved. Warnings highlight issues but allow to continue. Informational notes offer additional context or neutral guidance. When using warnings or informational notes, we recommend enabling immediate validation: \"Survey\" → \"Validation\" → \"Run validation\" → \"After an answer has changed\"."
      notificationType: "Erè bloke pwogrè jiskaske rezoud Avètisman mete aksan sou pwoblèm men pèmèt yo kontinye Nòt enfòmasyon yo ofri kontèks adisyonèl oswa konsèy net. Lè w ap itilize avètisman oswa nòt enfòmasyon, nou rekòmande pou pèmèt validasyon imedyat: \"Sondaj\" → \"Validasyon\" → \"Kouri validasyon\" → \"Apre yon repons te chanje\"."
    },
    signaturepad: {
      // "Sets the width of the displayed signature area and the resulting image."
      signatureWidth: "Mete lajè zòn siyati ki parèt la ak imaj ki kapab lakòz.",
      // "Sets the height of the displayed signature area and the resulting image."
      signatureHeight: "Mete wotè zòn siyati ki parèt la ak imaj ki kapab lakòz.",
      // "Select if you want the signature area to fill all available space within the question box while maintaining the default 3:2 aspect ratio. When custom width and height values are set, the setting will keep the aspect ratio of these dimensions."
      signatureAutoScaleEnabled: "Chwazi si ou vle zòn siyati a ranpli tout espas ki disponib nan bwat kesyon an pandan w ap kenbe rapò aspè 3:2 default la. Lè yo mete valè koutim lajè ak wotè, anviwònman an ap kenbe rapò aspè dimansyon sa yo."
    },
    file: {
      // "Specifies the display height of uploaded images in the preview and the actual height of images taken with the camera. In single file upload mode, the display height is limited by the preview area; in multiple file upload mode, it is limited by the thumbnail area."
      imageHeight: "Espesifye wotè a ekspozisyon nan imaj Uploaded nan preview la ak wotè aktyèl la nan imaj pran ak kamera a. Nan yon sèl mòd dosye Upload, wotè a ekspozisyon limite pa zòn nan preview; nan mòd miltip Upload, li limite pa zòn nan thumbnail.",
      // "Specifies the display width of uploaded images in the preview and the actual width of images taken with the camera. In single file upload mode, the display width is limited by the preview area; in multiple file upload mode, it is limited by the thumbnail area."
      imageWidth: "Espesifye lajè a nan imaj Uploaded nan preview la ak lajè aktyèl la nan imaj pran ak kamera a. Nan yon sèl mòd dosye Upload, lajè a ekspozisyon limite pa zòn nan preview; nan mòd miltip Upload, li limite pa zòn nan thumbnail.",
      // "Displays thumbnail previews for uploaded files when possible. Unselect if you want to show file icons instead."
      allowImagesPreview: "Montre aperçu miniatures pou fichye telechaje lè sa posib. Dezeleksyone si ou vle montre ikon dosye pito.",
      // [Auto-translated] "Triggers a prompt asking to confirm the file deletion."
      confirmDelete: "Deklanche yon èd lè mande pou konfime suplera dosye a."
    },
    image: {
      // "The \"Auto\" option automatically determines the suitable mode for display - Image, Video, or YouTube - based on the source URL provided."
      contentMode: "Opsyon \"Oto\" otomatikman detèmine mòd apwopriye pou ekspozisyon an - Imaj, Videyo, oswa YouTube - ki baze sou URL sous yo bay la."
    },
    imagepicker: {
      // "Overrides the minimum and maximum height values."
      imageHeight: "Anile valè minimòm ak maksimòm wotè.",
      // "Overrides the minimum and maximum width values."
      imageWidth: "Ranplase valè minimòm ak maksimòm lajè.",
      // "\"Value\" serves as an item ID used in conditional rules; \"Text\" is displayed to respondents."
      choices: "\"Valè\" sèvi kòm yon ID atik yo itilize nan règ kondisyonèl; \"Tèks\" parèt pou moun ki repond yo.",
      // "Choose between \"Image\" and \"Video\" to set the content mode of the media selector. If \"Image\" is selected, ensure that all options provided are image files in the following formats: JPEG, GIF, PNG, APNG, SVG, BMP, ICO. Similarly, if \"Video\" is selected, ensure that all options are direct links to video files in the following formats: MP4, MOV, WMV, FLV, AVI, MKV. Please note that YouTube links are not supported for video options."
      contentMode: "Chwazi ant \"Imaj\" ak \"Videyo\" pou mete mòd kontni seleksyon medya a. Si yo chwazi \"Imaj\", asire w ke tout opsyon yo bay yo se fichye imaj nan fòma sa yo: JPEG, GIF, PNG, APNG, SVG, BMP, ICO. Menm jan an tou, si yo chwazi \"Videyo\", asire w ke tout opsyon yo se lyen dirèk nan dosye videyo nan fòma sa yo: MP4, MOV, WMV, FLV, AVI, MKV. Tanpri sonje ke lyen YouTube yo pa sipòte pou opsyon videyo."
    },
    comment: {
      // "Sets the number of displayed lines in the input field. If the input takes up more lines, the scroll bar will appear."
      rows: "Fikse kantite liy ki parèt nan jaden an antre. Si opinyon an pran plis liy, ba woulo liv la ap parèt."
    },
    // survey templates
    survey: {
      // "Select if you want to prevent respondents from filling out your survey."
      readOnly: "Chwazi si ou vle anpeche moun ki repond ranpli sondaj ou a.",
      // [Auto-translated] "Specifies how read-only questions appear, including on the preview page. \"Read-Only\" (default) displays questions with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements."
      readOnlyMode: "Espesifye ki jan kesyon li sèlman parèt, ki gen ladan sou paj la preview \"Li sèlman\" (default) montre kesyon ak kontwòl opinyon abityèl yo, men enfim pou koreksyon. \"View\" montre repons kòm tèks oswa lòt eleman ki pa entèaktif.",
      // "Sets the location of the progress bar. The \"Auto\" value displays the progress bar above or below the survey header."
      progressBarLocation: "Mete kote ba pwogrè a. Valè \"Oto\" a montre ba pwogrè a anwo oswa anba tèt sondaj la."
    },
    filter: {
      // [Auto-translated] "Select a Multi-Select Matrix or Dynamic Matrix to filter its rows, or a Dynamic Panel to filter its entries."
      targetQuestion: "Chwazi yon Matris Multi-Seleksyon oswa Matris Dinamik pou filtre ranje li yo, oswa yon Panèl Dinamik pou filtre antre li yo.",
      // [Auto-translated] "When you select a question under **Question to filter**, Survey Creator adds its visible matrix columns or panel questions as filter fields. Remove fields to exclude them from filtering and search. You can also add fields based on hidden columns or questions."
      fields: "Lè ou chwazi yon kesyon anba **Kesyon pou filtre**, Survey Creator ajoute kolòn matris vizib oswa kesyon panèl li yo kòm chan filtè. Retire chan pou ekskli yo nan filtraj ak rechèch. Ou ka ajoute tou chan ki baze sou kolòn kache oswa kesyon.",
      // [Auto-translated] "The preset applied when the survey starts."
      defaultPreset: "Preset la aplike lè sondaj la kòmanse.",
      // [Auto-translated] "The search bar looks for matches in the selected fields. Leave empty to search in all available fields."
      searchFields: "Ba rechèch la chèche matche nan chan ki chwazi yo. Kite vid pou chèche nan tout chan ki disponib yo."
    },
    filterpreset: {
      // [Auto-translated] "Use field names in curly brackets, for example: {price} < 20 and {category} anyof ['Beverages']."
      expression: "Sèvi ak non chan yo nan parantèz, pa egzanp: {price} < 20 ak {category} anyof ['Drinks']."
    },
    filterfield: {
      // [Auto-translated] "Select the operators users can apply when filtering by this field. Leave empty to offer all operators supported by the field type."
      operators: "Chwazi operatè itilizatè yo ka aplike lè w ap filtre pa chan sa a. Kite vid pou ofri tout operatè ki sipòte pa tip chan an."
    },
    matrixdropdowncolumn: {
      // "A column ID that is not visible to respondents."
      name: "Yon ID kolòn ki pa vizib pou moun ki reponn yo.",
      // "When enabled for a column, a respondent is required to provide a unique response for each question within this column."
      isUnique: "Lè yo aktive pou yon kolòn, yon moun ki reponn yo oblije bay yon repons inik pou chak kesyon ki nan kolòn sa a.",
      // "Sets the number of displayed lines in the input field. If the input takes up more lines, the scroll bar will appear."
      rows: "Fikse kantite liy ki parèt nan jaden an antre. Si opinyon an pran plis liy, ba woulo liv la ap parèt.",
      // "Use the magic wand icon to set a conditional rule that determines column visibility."
      visibleIf: "Sèvi ak icon ralonj majik la pou mete yon règ kondisyonèl ki detèmine vizibilite kolòn.",
      // "Use the magic wand icon to set a conditional rule that disables the read-only mode for the column."
      enableIf: "Sèvi ak icon ralonj majik la pou mete yon règ kondisyonèl ki enfim mòd lekti sèlman pou kolòn nan.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "Sèvi ak icon ralonj majik la pou mete yon règ kondisyonèl ki anpeche soumèt sondaj sòf si omwen yon kesyon anbrike gen yon repons.",
      // "When selected, creates an individual column for each choice option."
      showInMultipleColumns: "Lè yo chwazi, kreye yon kolòn endividyèl pou chak opsyon chwa.",
      // "Arranges choice options in a multi-column layout. When set to 0, the options are displayed in a single line. When set to -1, the actual value is inherited from the \"Nested column count\" property of the parent matrix."
      colCount: "Fè aranjman pou chwa chwa nan yon layout milti-kolòn. Lè yo mete sou 0, opsyon yo parèt sou yon sèl liy. Lè yo mete sou -1, valè aktyèl la eritye nan pwopriyete \"Konte kolòn ki nichye\" nan matris paran an.",
      // [Auto-translated] "Specifies how cells in this column appear when they are read-only. \"Read-Only\" displays the cells with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the matrix or survey (\"Read-Only\" by default)."
      readOnlyMode: "Espesifye ki jan selil yo nan kolòn sa a parèt lè yo ap li sèlman. \"Li sèlman\" montre selil yo ak kontwòl opinyon abityèl yo, men enfim pou koreksyon. \"View\" montre repons kòm tèks oswa lòt eleman ki pa entèaktif. \"Eritye\" sèvi ak mòd la mete pou matris la oswa sondaj (\"Li sèlman\" pa default)."
    },
    slider: {
      // "The lowest number that users can select."
      min: "Nimewo ki pi ba ke itilizatè yo ka chwazi.",
      // "The highest number that users can select."
      max: "Nimewo ki pi wo ke itilizatè yo ka chwazi.",
      // "The interval between selectable scale values. For example, a step of 5 will allow users to select 0, 5, 10, etc."
      step: "Entèval la ant valè echèl chwazi. Pou egzanp, yon etap nan 5 pral pèmèt itilizatè yo chwazi 0, 5, 10, elatriye.",
      // "The minimum distance between the slider thumbs a user can set."
      minRangeLength: "Distans minimòm ant gwo pous glise yon itilizatè ka mete.",
      // "The maximum distance between the slider thumbs a user can set."
      maxRangeLength: "Distans maksimòm ant glise yon itilizatè ka mete.",
      // "Specifies how many scale labels to generate. A value of -1 means the number is calculated automatically based on the Min value and Max value."
      labelCount: "Espesifye konbyen etikèt echèl jenere. Yon valè de-1 vle di nimewo a kalkile otomatikman ki baze sou valè a Min ak Max valè.",
      // "Use `{0}` as a placeholder for the actual value."
      labelFormat: "Sèvi ak '{0}' kòm yon plas pou valè aktyèl la.",
      // "Allows you to define custom labels at specific values and optionally assign corresponding text to them (e.g., 0 = \"Poor\", 100 = \"Excellent\")."
      customLabels: "Pèmèt ou defini etikèt koutim nan valè espesifik ak opsyonèlman bay tèks korespondan yo (egzanp, 0 = \"Pòv\", 100 = \"Ekselan\").",
      // "Use `{0}` as a placeholder for the actual value."
      tooltipFormat: "Sèvi ak '{0}' kòm yon plas pou valè aktyèl la.",
      // "Allows users to move one thumb past the other."
      allowSwap: "Pèmèt itilizatè yo pou avanse pou pi yon gwo pous sot pase lòt la.",
      // [Auto-translated] "Displays a button that clears the selected slider value and sets it to undefined."
      allowClear: "Montre yon bouton ki klè valè a glise chwazi epi li etabli li nan defini.",
      // "Defines the slider's minimum value dynamically using an expression. Supports basic calculations (e.g, `{q1_id} + {q2_id}`), Boolean logic (e.g., `{age} > 60`), and functions like `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, and more."
      minValueExpression: "Defini valè minimòm slider a dinamikman lè l sèvi avèk yon ekspresyon. Sipòte kalkil debaz (e.g, '{q1_id} + {q2_id}'), Boolean lojik (tankou g., '{laj} > 60'), ak fonksyon tankou 'iif(), 'jodi a(), 'laj(), 'min(),', 'max(), 'avg(), 'avg(), ak plis ankò.",
      // "Defines the slider's maximum value dynamically using an expression. Supports basic calculations (e.g, `{q1_id} + {q2_id}`), Boolean logic (e.g., `{age} > 60`), and functions like `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, and more."
      maxValueExpression: "Defini valè maksimòm slider a dinamikman lè l sèvi avèk yon ekspresyon. Sipòte kalkil debaz (e.g, '{q1_id} + {q2_id}'), Boolean lojik (tankou g., '{laj} > 60'), ak fonksyon tankou 'iif(), 'jodi a(), 'laj(), 'min(),', 'max(), 'avg(), 'avg(), ak plis ankò."
    },
    // [Auto-translated] "Makes this choice exclusive. When selected by a user, it will automatically deselect all other options in the question."
    isExclusive: "Fè chwa sa a san konte. Lè chwazi pa yon itilizatè, li pral otomatikman deselere tout lòt opsyon nan kesyon an.",
    matrixcolumn: {
      // [Auto-translated] "Makes checkboxes in this column exclusive. When selected by a user, they will automatically deselect all other checkboxes in the same row."
      isExclusive: "Fè kaz chèk nan kolòn sa a san konte Lè yo chwazi pa yon itilizatè, yo pral otomatikman deklase, tout lòt bwat nan ranje a menm."
    },
    // "Select if uppercase and lowercase letters in the regular expression must be treated as equivalent."
    caseInsensitive: "Chwazi si lèt majiskil ak miniskil nan ekspresyon regilye a dwe trete kòm ekivalan.",
    // "Choose from: \"Static\" - sets a fixed width; \"Responsive\" - makes the survey occupy the full width of the screen; \"Auto\" - applies either of the two depending on the question types used."
    widthMode: "Chwazi nan: \"Static\" - fikse yon lajè fiks; \"Reponsive\" - fè sondaj la okipe tout lajè ekran an; \"Oto\" - aplike youn nan de yo depann de kalite kesyon yo itilize yo.",
    // "Assign a unique cookie value for your survey. The cookie will be set in a respondent's browser upon survey completion to prevent repetitive survey submissions."
    cookieName: "Bay yon valè bonbon inik pou sondaj ou a. Yo pral mete bonbon an nan navigatè yon moun ki reponn lè sondaj fini pou anpeche soumèt sondaj repete.",
    // "Paste an image link (no size limits) or click the folder icon to browse a file from your computer (up to 64KB)."
    logo: "Kole yon lyen imaj (pa gen limit gwosè) oswa klike sou ikòn nan katab pou browse yon fichye nan òdinatè w lan (jiska 64KB).",
    // "Sets a logo width in CSS units (px, %, in, pt, etc.)."
    logoWidth: "Mete yon lajè logo nan inite CSS (px, %, in, pt, elatriye).",
    // "Sets a logo height in CSS units (px, %, in, pt, etc.)."
    logoHeight: "Mete yon wotè logo nan inite CSS (px, %, in, pt, elatriye).",
    // "Choose from: \"None\" - image maintains its original size; \"Contain\" - image is resized to fit while maintaining its aspect ratio; \"Cover\" - image fills the entire box while maintaining its aspect ratio; \"Fill\" - image is stretched to fill the box without maintaining its aspect ratio."
    logoFit: "Chwazi nan: \"Okenn\" - imaj kenbe gwosè orijinal li; \"Contain\" - imaj la redimansyone pou l anfòm pandan l ap kenbe rapò aspè li yo; \"Kouvri\" - imaj ranpli tout bwat la pandan w ap kenbe rapò aspè li yo; \"Ranpli\" - imaj la lonje pou ranpli bwat la san yo pa kenbe rapò aspè li yo.",
    // "Select if you want the survey to auto-advance to the next page once a respondent has answered all questions on the current page. This feature won't apply if the last question on the page is open-ended or allows multiple answers."
    autoAdvanceEnabled: "Chwazi si w vle sondaj la avanse otomatikman nan pwochen paj la yon fwa yon moun ki reponn reponn tout kesyon ki nan paj aktyèl la. Karakteristik sa a p ap aplike si dènye kesyon ki sou paj la louvri oswa si li pèmèt plizyè repons.",
    // "Select if you want the survey to complete automatically after a respondent answers all questions."
    autoAdvanceAllowComplete: "Chwazi si ou vle sondaj la ranpli otomatikman apre yon moun ki reponn tout kesyon yo.",
    // "Sets the visibility of navigation buttons on a page."
    showNavigationButtons: "Mete vizibilite bouton navigasyon yo sou yon paj.",
    // "Sets the location of navigation buttons on a page."
    navigationButtonsLocation: "Mete kote bouton navigasyon yo sou yon paj.",
    // "Enable the preview page with all or answered questions only."
    showPreviewBeforeComplete: "Aktive paj preview la ak tout kesyon oswa kesyon yo reponn sèlman.",
    // [Auto-translated] "Adds the preview page as the last step to the table of contents and to the progress bar of the \"Completed pages\" type."
    showPreviewInNavigation: "Ajoute paj aperçu a kòm dènye etap nan tab kontni an ak nan ba pwogrè tip \"Paj Konplete\" a.",
    // "Applies to all questions within the survey. This setting can be overridden by title alignment rules at lower levels: panel, page, or question. A lower-level setting will override those on a higher level."
    questionTitleLocation: "Aplike pou tout kesyon ki nan sondaj la. Anviwònman sa a ka pase sou règ aliyman tit nan nivo ki pi ba yo: panèl, paj, oswa kesyon. Yon anviwònman ki pi ba yo pral pase sou tèt moun ki sou yon nivo ki pi wo.",
    // "A symbol or a sequence of symbols indicating that an answer is required."
    requiredMark: "Yon senbòl oswa yon sekans senbòl ki endike ke yon repons obligatwa.",
    // "Enter a number or letter with which you want to start numbering."
    questionStartIndex: "Antre yon nimewo oswa yon lèt ak ki ou vle kòmanse nimewote.",
    // "Sets the location of an error message in relation to the question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box."
    questionErrorLocation: "Mete kote yon mesaj erè an relasyon ak kesyon an ki pa valab. Chwazi ant: \"Top\" - yo mete yon tèks erè nan tèt bwat kesyon an; \"Anba\" - yo mete yon tèks erè nan pati anba bwat kesyon an.",
    // "Select if you want the first input field on each page ready for text entry."
    autoFocusFirstQuestion: "Chwazi si ou vle premye jaden antre nan chak paj pare pou antre tèks.",
    // [Auto-translated] "Displays letters (A, B, C, ...) next to choices in Radio Button Group, Checkboxes, and Image Picker questions. Respondents can select choices by pressing the corresponding letter keys. You can override this setting for individual questions."
    choiceShortcutsEnabled: "Montre lèt(A, B, C, ...) akote chwa nan Gwoup bouton radyo, Checkboxes, ak kesyon Picker Imaj. Moun ki repond yo ka chwazi chwa pa peze kle lèt ki koresponn lan. Ou ka ranplase anviwònman sa a pou kesyon endividyèl yo.",
    checkboxbase: {
      // [Auto-translated] "Displays letters (A, B, C, ...) next to choices and lets respondents select them by pressing the corresponding letter keys. The \"Inherit\" option uses the survey-level setting."
      choiceShortcutsEnabled: "Montre lèt (A, B, C, ...) akote chwa yo epi kite moun ki repond yo chwazi yo pa peze kle lèt ki koresponn lan. Opsyon \"Eritye\" itilize anviwònman sondaj nivo."
    },
    // [Auto-translated] "Displays hints for available keyboard actions below questions. You can override this setting for individual questions."
    showKeyboardHints: "Montre allusion pou aksyon klavye ki disponib anba kesyon Ou ka ranplase anviwònman sa a pou kesyon endividyèl yo.",
    // "Keeps the original order of questions or randomizes them. The effect of this setting is only visible in the Preview tab."
    questionOrder: "Kenbe lòd orijinal la nan kesyon oswa randomize yo. Efè anviwònman sa a vizib sèlman nan tab la Preview.",
    // "For text entry questions only."
    maxTextLength: "Pou kesyon tèks sèlman.",
    // "For question comments only."
    maxCommentLength: "Pou kòmantè kesyon sèlman.",
    // "Sets the number of displayed lines in text areas for question comments. If the input takes up more lines, the scroll bar appears."
    commentAreaRows: "Fikse kantite liy ki parèt nan zòn tèks pou kòmantè kesyon yo. Si opinyon an pran plis liy, ba woulo liv la parèt.",
    // "Select if you want question comments and Long Text questions to auto-grow in height based on the entered text length."
    autoGrowComment: "Chwazi si ou vle kòmantè kesyon ak kesyon Tèks Long yo oto-grandi nan wotè ki baze sou longè tèks la antre.",
    // "For question comments and Long Text questions only."
    allowResizeComment: "Pou kòmantè kesyon ak kesyon Tèks Long sèlman.",
    // "Custom variables serve as intermediate or auxiliary variables used in form calculations. They take respondent inputs as source values. Each custom variable has a unique name and an expression it's based on."
    calculatedValues: "Varyab koutim sèvi kòm varyab entèmedyè oswa oksilyè yo itilize nan kalkil fòm. Yo pran entrées repond kòm valè sous. Chak varyab koutim gen yon non inik ak yon ekspresyon li baze sou.",
    // "Select if you wish the calculated value of the expression to be saved along with survey results."
    includeIntoResult: "Chwazi si ou vle valè kalkile ekspresyon an sove ansanm ak rezilta sondaj la.",
    // [Auto-translated] "When selected, the value stays empty until the respondent completes the survey. Leave this setting off if the value needs to update as answers change, or if a condition, trigger, or other expression uses it during the survey."
    calculateOnComplete: "Lè li chwazi, valè a rete vid jiskaske moun k ap reponn lan fini sondaj la. Kite anviwònman sa a etenn si valè a bezwen mete ajou lè repons yo chanje, oswa si yon kondisyon, deklanche, oswa lòt ekspresyon itilize li pandan sondaj la.",
    // "A trigger is an event or condition that is based on an expression. Once the expression is evaluated to \"true\", a trigger sets off an action. Such an action can optionally have a target question it affects."
    triggers: "Yon deklanche se yon evènman oswa kondisyon ki baze sou yon ekspresyon. Yon fwa ke ekspresyon an evalye a \"vrè\", yon deklanche deklanche yon aksyon. Yon aksyon sa yo ka opsyonèlman gen yon kesyon sib li afekte.",
    // "Choose whether or not to clear values for questions hidden by conditional logic and when to do it."
    clearInvisibleValues: "Chwazi si ou pa klè valè pou kesyon lojik kondisyonèl kache ak ki lè pou fè li.",
    // "Choose from: \"On lost focus\" - the value is updated when the input field loses focus; \"While typing\" - the value is updated in real-time, as users are typing."
    textUpdateMode: "Chwazi nan: \"On lost focus\" - valè a mete ajou lè jaden an antre pèdi konsantre; \"Pandan w ap tape\" - valè a mete ajou an tan reyèl, jan itilizatè yo ap tape.",
    // "The left value serves as a column ID used in conditional rules, the right value is displayed to respondents."
    columns: "Valè gòch la sèvi kòm yon ID kolòn yo itilize nan règ kondisyonèl, valè dwat la parèt pou moun ki repond yo.",
    // "The left value serves as a row ID used in conditional rules, the right value is displayed to respondents."
    rows: "Valè gòch la sèvi kòm yon ID ranje yo itilize nan règ kondisyonèl, valè dwat la parèt pou moun ki repond yo.",
    // "Accepts CSS values (px, %, in, pt, etc.)."
    columnMinWidth: "Aksepte valè CSS (px, %, in, pt, elatriye).",
    // "Accepts CSS values (px, %, in, pt, etc.)."
    rowTitleWidth: "Aksepte valè CSS (px, %, in, pt, elatriye).",
    // "Visible only if at least one column displays total values set with \"Aggregation method\" or \"Total value expression\"."
    totalText: "Vizib sèlman si omwen yon kolòn montre valè total ki tabli ak \"Metòd agrégation\" oswa \"Espresyon valè total\".",
    // "Sets the location of an error message in relation to a cell with invalid input. The \"Inherit\" option applies the setting from the \"Error message alignment\" property."
    cellErrorLocation: "Mete kote yon mesaj erè an relasyon ak yon selil ki gen opinyon ki pa valab. Opsyon \"Eritye\" aplike paramèt ki soti nan pwopriyete \"Aliyman mesaj erè\".",
    // "Sets the location of error messages for questions nested in detail sections. The \"Inherit\" option applies the setting from the \"Error message alignment\" property."
    detailErrorLocation: "Fikse kote mesaj erè yo pou kesyon ki enbrike nan seksyon detay yo. Opsyon \"Eritye\" aplike paramèt ki soti nan pwopriyete \"Aliyman mesaj erè\".",
    // "When the \"Prevent duplicate responses\" property is enabled, a respondent attempting to submit a duplicate entry will receive the following error message."
    keyDuplicationError: "Lè pwopriyete \"Anpeche repons kopi\" yo aktive, yon moun ki reponn ap eseye soumèt yon kopi kopi ap resevwa mesaj erè sa a.",
    matrixdropdown: {
      // [Auto-translated] "When the \"Prevent duplicate responses\" property is enabled for a matrix column, a respondent attempting to submit a duplicate entry will receive the following error message."
      keyDuplicationError: "Lè pwopriyete \"Anpeche repons kopi\" pèmèt pou yon kolòn matris, yon repond ki ap eseye soumèt yon antre kopi ap resevwa mesaj erè sa a."
    },
    // "Allows you to calculate total values based on an expression. The expression can include basic calculations (`{q1_id} + {q2_id}`), Boolean expressions (`{age} > 60`) and functions ('iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc.)."
    totalExpression: "Pèmèt ou kalkile valè total ki baze sou yon ekspresyon. Ekspresyon an ka gen ladan kalkil debaz (`{q1_id} + {q2_id}`), ekspresyon booleyen (`{age} > 60`) ak fonksyon ('iif()`, `jodi a ()`, `age ()`, `min()`, `max()`, `avg()`, elatriye).",
    // "Reference a column ID to require a user to provide a unique response for each question within the specified column."
    keyName: "Referans yon ID kolòn pou mande pou yon itilizatè bay yon repons inik pou chak kesyon nan kolòn espesifye a.",
    // "Type a subtitle."
    description: "Tape yon sous-titre.",
    // "Choose a language to begin creating your survey. To add a translation, switch to a new language and translate the original text here or in the Translations tab."
    locale: "Chwazi yon lang pou kòmanse kreye sondaj ou a. Pou ajoute yon tradiksyon, chanje nan yon nouvo lang epi tradui tèks orijinal la isit la oswa nan tab la Tradiksyon.",
    // "Sets the location of a detail section in relation to a row. Choose from: \"None\" - no detail section is added; \"Under the row\" - a detail section is placed under each row of the matrix; \"Under the row, display one detail section only\" - a detail section is displayed under a single row only, the remaining sections are collapsed."
    detailPanelMode: "Mete kote yon seksyon detay an relasyon ak yon ranje. Chwazi nan: \"Okenn\" - pa gen okenn ekspansyon ajoute; \"Anba ranje a\" - yo mete yon ekspansyon ranje anba chak ranje nan matris la; \"Anba ranje a, montre yon sèl ekspansyon ranje sèlman\" - yon ekspansyon parèt anba yon sèl ranje sèlman, ekspansyon ranje ki rete yo tonbe.",
    // "Choose from: \"None\" - image maintains its original size; \"Contain\" - image is resized to fit while maintaining its aspect ratio; \"Cover\" - image fills the entire box while maintaining its aspect ratio; \"Fill\" - image is stretched to fill the box without maintaining its aspect ratio."
    imageFit: "Chwazi nan: \"Okenn\" - imaj kenbe gwosè orijinal li; \"Contain\" - imaj la redimansyone pou l anfòm pandan l ap kenbe rapò aspè li yo; \"Kouvri\" - imaj ranpli tout bwat la pandan w ap kenbe rapò aspè li yo; \"Ranpli\" - imaj la lonje pou ranpli bwat la san yo pa kenbe rapò aspè li yo.",
    // "The \"Inherit\" option applies a survey-level setting (\"Disabled\" by default)."
    autoGrow: "Opsyon \"Eritite\" aplike yon anviwònman nivo sondaj (\"Enfim\" pa default).",
    // "The \"Inherit\" option applies a survey-level setting (\"Enabled\" by default)."
    allowResize: "Opsyon \"Erite\" aplike yon anviwònman nivo sondaj (\"Enabled\" pa default).",
    // "A time interval in seconds after which the survey auto-advances to the \"Thank You\" page. When set to 0, counts the time spent on the survey."
    timeLimit: "Yon entèval tan an segonn apre ke sondaj la ap avanse oto nan paj \"Mèsi\" la. Lè mete a 0, konte tan ki pase nan sondaj la.",
    // "A time interval in seconds after which the survey auto-advances to the next page. Hides the \"Previous\" navigation button. When set to 0, counts the time spent on the current page."
    timeLimitPerPage: "Yon entèval tan an segonn apre ke sondaj la ap avanse oto nan paj \"Mèsi\" la. Lè mete a 0, konte tan ki pase nan sondaj la.",
    // "Enable this option to trigger validation when a user focuses on an empty input field and then leaves it without making any changes."
    validateVisitedEmptyFields: "Pèmèt opsyon sa a pou deklanche validation lè yon itilizatè konsantre sou yon jaden antre vid epi li kite l san fè okenn chanjman.",
    page: {
      // "A page ID that is not visible to respondents."
      name: "Yon ID paj ki pa vizib pou moun ki reponn yo.",
      // "Type a page subtitle."
      description: "Tape yon sous-titre paj.",
      // "A caption displayed on a navigation button in the progress bar or table of contents (TOC). If you leave this field empty, the navigation button will use the page title or page name. To enable the progress bar or TOC, go to \"Survey\" → \"Navigation\"."
      navigationTitle: "tit ki parèt sou yon bouton navigasyon nan ba pwogrè oswa tab matyè (TOC). Si ou kite jaden sa a vid, bouton navigasyon an pral sèvi ak tit paj la oswa non paj la. Pou pèmèt ba pwogrè oswa TOC, ale nan \"Sondaj\" → \"Navigasyon\".",
      // "A time interval in seconds after which the survey auto-advances to the next page. Hides the \"Previous\" navigation button. When set to 0, counts the time spent on the current page."
      timeLimit: "Yon entèval tan an segonn apre sondaj la ap avanse otomatikman nan pwochen paj la. Kache bouton navigasyon \"Previous\". Lè mete a 0, konte tan ki pase sou paj aktyèl la.",
      // "Use the magic wand icon to set a conditional rule that determines page visibility."
      visibleIf: "Sèvi ak icon ralonj majik la pou mete yon règ kondisyonèl ki detèmine vizibilite paj la.",
      // "Use the magic wand icon to set a conditional rule that disables the read-only mode for the page."
      enableIf: "Sèvi ak icon ralonj majik la pou mete yon règ kondisyonèl ki enfim mòd lekti sèlman pou paj la.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "Sèvi ak icon ralonj majik la pou mete yon règ kondisyonèl ki anpeche soumèt sondaj sòf si omwen yon kesyon anbrike gen yon repons.",
      // "Applies to all questions within this page. When set to \"Hidden\", it also hides question descriptions. If you want to override this setting, define title alignment rules for individual questions or panels. The \"Inherit\" option applies the survey-level setting (\"Top\" by default)."
      questionTitleLocation: "Aplike pou tout kesyon ki nan paj sa a. Lè yo mete sou \"Hidden\", li kache tou deskripsyon kesyon yo. Si ou vle chanje paramèt sa a, defini règ aliyman tit pou kesyon endividyèl oswa panno. Opsyon \"Eritye\" aplike anviwònman sondaj la (\"Top\" pa default).",
      // "Sets consistent width for question titles when they are aligned to the left of their question boxes. Accepts CSS values (px, %, in, pt, etc.)."
      questionTitleWidth: "Mete lajè ki konsistan pou tit kesyon yo lè yo aliyen sou bò gòch bwat kesyon yo. Aksepte valè CSS (px, %, in, pt, elatriye).",
      // "Sets the location of an error message in relation to the question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box. The \"Inherit\" option applies the survey-level setting (\"Top\" by default)."
      questionErrorLocation: "Mete kote yon mesaj erè an relasyon ak kesyon an ki pa valab. Chwazi ant: \"Top\" - yo mete yon tèks erè nan tèt bwat kesyon an; \"Anba\" - yo mete yon tèks erè nan pati anba bwat kesyon an. Opsyon \"Eritye\" aplike anviwònman sondaj la (\"Top\" pa default).",
      // "Keeps the original order of questions or randomizes them. The \"Inherit\" option applies the survey-level setting (\"Original\" by default). The effect of this setting is only visible in the Preview tab."
      questionOrder: "Kenbe lòd orijinal la nan kesyon oswa randomize yo. Opsyon \"Eritye\" aplike anviwònman sondaj la (\"Original\" pa defo). Efè anviwònman sa a vizib sèlman nan tab la Preview.",
      // "Sets the visibility of navigation buttons on the page. The \"Inherit\" option applies the survey-level setting, which defaults to \"Visible\"."
      showNavigationButtons: "Mete vizibilite bouton navigasyon yo sou paj la. Opsyon \"Eritite\" aplike paramèt nivo sondaj la, ki se \"Vizib\".",
      // "This table lets you configure each grid column on the page. It automatically sets the width percentage for each column based on the maximum number of elements in a row. To customize the grid layout, manually adjust these values and define the title width for all questions in each column."
      gridLayoutColumns: "Tablo sa a pèmèt ou konfigirasyon chak kolòn kadriyaj sou paj la. Li otomatikman fikse pousantaj lajè pou chak kolòn ki baze sou kantite maksimòm eleman nan yon ranje. Pou personnaliser layout griy la, ajiste valè sa yo manyèlman epi defini lajè tit la pou tout kesyon ki nan chak kolòn.",
      // [Auto-translated] "Specifies how questions on this page appear when they are read-only. \"Read-Only\" displays the questions with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the survey (\"Read-Only\" by default)."
      readOnlyMode: "Espesifye ki jan kesyon yo nan paj sa a parèt lè yo ap li sèlman. \"Li sèlman\" montre kesyon yo ak kontwòl opinyon abityèl yo, men enfim pou koreksyon. \"View\" montre repons kòm tèks oswa lòt eleman ki pa entèaktif. \"Eritye\" sèvi ak mòd ki mete pou sondaj la (\"Read-Only\" pa default)."
    },
    // "Sets the location of a timer on a page."
    timerLocation: "Mete kote yon revèy sou yon paj.",
    // "Choose from: \"Locked\" - users cannot expand or collapse entries; \"Collapse all\" - all entries start in a collapsed state; \"Expand all\" - all entries start in an expanded state; \"First expanded\" - only the first entry is initially expanded. Applies if \"Entry display mode\" is set to \"List\" and the \"Entry title pattern\" property is specified."
    panelsState: "Chwazi nan: \"Locked\" - itilizatè yo pa kapab elaji oswa efondre panno yo; \"Collapse all\" - tout panno kòmanse nan yon eta tonbe; \"Elaji tout\" - tout panno kòmanse nan yon eta agrandi; \"Premye elaji\" - se sèlman premye panèl la okòmansman elaji. Aplike si \"Modèl ekspozisyon panèl\" mete sou \"Lis\" epi yo espesifye pwopriyete \"Modèl tit panèl la\".",
    // "Enter a shared property name within the array of objects that contains the image or video file URLs you want to display in the choice list."
    imageLinkName: "Antre yon non pwopriyete pataje nan etalaj la nan objè ki gen imaj oswa URL dosye videyo ou vle montre nan lis chwa a.",
    // "The left value serves as an item ID used in conditional rules, the right value is displayed to respondents."
    choices: "Valè gòch la sèvi kòm yon ID atik yo itilize nan règ kondisyonèl, valè dwat la parèt pou moun ki repond yo.",
    // "Type a user-friendly title to display."
    title: "Tape yon tit ki fasil pou w montre w.",
    // "Ensures that users won't complete the survey until files are uploaded."
    waitForUpload: "Asire ke itilizatè yo pa pral ranpli sondaj la jiskaske yo telechaje dosye yo.",
    // "Accepts CSS values (px, %, in, pt, etc.)."
    minWidth: "Aksepte valè CSS (px, %, in, pt, elatriye).",
    // "Accepts CSS values (px, %, in, pt, etc.)."
    maxWidth: "Aksepte valè CSS (px, %, in, pt, elatriye).",
    // "Accepts CSS values (px, %, in, pt, etc.)."
    width: "Aksepte valè CSS (px, %, in, pt, elatriye).",
    // "A join identifier is a custom key that you can assign to several questions to link them together and sync their values. These values will be merged into a single array or object and stored in survey results using the key as the property name."
    valueName: "Yon idantifyan rantre se yon kle koutim ke ou ka bay plizyè kesyon pou konekte yo ansanm ak senkronize valè yo. Valè sa yo pral fizyone nan yon sèl etalaj oswa objè epi estoke nan rezilta sondaj yo lè l sèvi avèk kle a kòm non pwopriyete a.",
    // "A value displayed in HTML questions and in the dynamic titles and descriptions of survey elements when the question value is empty."
    defaultDisplayValue: "Yon valè ki parèt nan kesyon HTML ak nan tit dinamik ak deskripsyon eleman sondaj yo lè valè kesyon an vid.",
    // "In single- and multiple-selection question types, each choice option has an ID and display value. When selected, this setting shows a display value instead of an ID value in HTML questions and dynamic titles and descriptions of survey elements."
    useDisplayValuesInDynamicTexts: "Nan kalite kesyon yon sèl ak seleksyon miltip, chak opsyon chwa gen yon ID ak valè ekspozisyon. Lè yo chwazi, paramèt sa a montre yon valè ekspozisyon olye de yon valè ID nan kesyon HTML ak tit dinamik ak deskripsyon eleman sondaj yo.",
    // "Choose whether or not to clear question values hidden by conditional logic and when to do it. The \"Inherit\" option applies the survey-level setting (\"Upon survey completion\" by default)."
    clearIfInvisible: "Chwazi si ou pa klè valè kesyon ki kache pa lojik kondisyonèl ak ki lè pou fè li. Opsyon \"Eritye\" aplike anviwònman nivo sondaj la (\"Lè sondaj fini\" pa default).",
    // "Choose from: \"All\" - copies all choice options from the selected question; \"Selected\" - dynamically copies only selected choice options; \"Unselected\" - dynamically copies only unselected choice options. The \"None\" and \"Other\" options are copied by default if enabled in the source question."
    choicesFromQuestionMode: "Chwazi nan: \"Tout\" - kopye tout opsyon chwa nan kesyon yo chwazi a; \"Selected\" - kopye dinamik sèlman opsyon chwa chwazi; \"Unselected\" - kopi dinamik sèlman opsyon chwa ki pa seleksyone yo. Opsyon \"Okenn\" ak \"Lòt\" yo kopye pa default si yo aktive nan kesyon sous la.",
    // "In single- and multiple-selection question types, each choice option has an ID and display value. This setting specifies which matrix column or panel question should provide the IDs."
    choiceValuesFromQuestion: "Nan kalite kesyon yon sèl ak seleksyon miltip, chak opsyon chwa gen yon ID ak valè ekspozisyon. Anviwònman sa a presize ki kolòn matris oswa kesyon panèl ki ta dwe bay ID yo.",
    // "In single- and multiple-selection question types, each choice option has an ID and display value. This setting specifies which matrix column or panel question should provide the display texts."
    choiceTextsFromQuestion: "Nan kalite kesyon yon sèl ak seleksyon miltip, chak opsyon chwa gen yon ID ak valè ekspozisyon. Anviwònman sa a presize ki kolòn matris oswa kesyon panèl ki ta dwe bay tèks ekspozisyon yo.",
    // "Select to let respondents add their own choices if the desired option isn't available in the dropdown. Custom choices will only be stored temporarily for the duration of the current browser session."
    allowCustomChoices: "Chwazi pou kite moun ki reponn yo ajoute pwòp chwa pa yo si opsyon ou vle a pa disponib nan deroule a. Chwa koutim yo pral sèlman estoke tanporèman pou dire sesyon navigatè aktyèl la.",
    // "When selected, users can include additional input in a separate comment box."
    showOtherItem: "Lè yo chwazi yo, itilizatè yo ka mete opinyon adisyonèl nan yon bwat kòmantè separe.",
    // "Displays each special choice option (\"None\", \"Other\", \"Select All\") on a new line, even when using a multiple-column layout."
    separateSpecialChoices: "Montre chak opsyon chwa espesyal (\"Okenn\", \"Lòt\", \"Chwazi tout\") sou yon nouvo liy, menm lè w ap itilize yon layout plizyè kolòn.",
    // "Specify the location within the service dataset where the target array of objects is located. Leave empty if the URL already points to the array."
    path: "Espesifye kote yo ye nan seri done sèvis la kote etalaj sib objè yo ye. Kite vid si URL la deja lonje dwèt sou etalaj la.",
    choicesbyurl: {
      // "Enter a uniform property name within the array of objects whose value will be stored as a response in survey results."
      valueName: "Antre yon non pwopriyete inifòm nan etalaj la nan objè ki gen valè yo pral estoke kòm yon repons nan rezilta sondaj la."
    },
    // [Auto-translated] "Enter a uniform property name within the array of objects that contains the values you want to display in the choice list."
    titleName: "Antre nan yon non pwopriyete inifòm nan etalaj la nan objè ki gen valè ou vle montre nan lis la chwa.",
    // [Auto-translated] "Select to allow the service to return an empty response or array."
    allowEmptyResponse: "Chwazi pou pèmèt sèvis la retounen yon repons vid oswa etalaj.",
    // [Auto-translated] "Use the magic wand icon to set a conditional rule that determines the visibility of all choice options."
    choicesVisibleIf: "Sèvi ak icon nan majik yo mete yon règ kondisyonèl ki detèmine vizibilite a nan tout opsyon chwa.",
    // "The left value serves as an item ID used in conditional rules, the right value is displayed to respondents."
    rateValues: "Valè gòch la sèvi kòm yon ID atik yo itilize nan règ kondisyonèl, valè dwat la parèt pou moun ki repond yo.",
    rating: {
      // "\"Auto\" selects between the \"Buttons\" and \"Dropdown\" modes based on the available width. When the width is insufficient to display buttons, the question displays a dropdown."
      displayMode: "\"Oto\" chwazi ant mòd \"Bouton\" ak \"Dropdown\" ki baze sou lajè ki disponib. Lè lajè a pa ase pou montre bouton, kesyon an montre yon deroulan."
    },
    // "Allows you to connect questions that produce results in different formats. When such questions are linked together using a join identifier, this shared property stores selected question values."
    valuePropertyName: "Pèmèt ou konekte kesyon ki pwodui rezilta nan diferan fòma. Lè kesyon sa yo lye ansanm avèk yon idantifyan rantre, pwopriyete pataje sa a estoke valè kesyon yo chwazi yo.",
    // "Select if you want to update the drop-down menu contents to match the search query that a user is typing in the input field."
    searchEnabled: "Chwazi si ou vle mete ajou sa ki nan meni dewoulman an pou matche ak rechèch rechèch ke yon itilizatè ap tape nan jaden an D '.",
    // "A value to save in survey results when respondents give a positive answer."
    valueTrue: "Yon valè pou sove nan rezilta sondaj yo lè moun ki repond bay yon repons pozitif.",
    // "A value to save in survey results when respondents give a negative answer."
    valueFalse: "Yon valè pou sove nan rezilta sondaj yo lè moun ki repond bay yon repons negatif.",
    // "It's not recommended that you disable this option as it overrides the Preview image and makes it hard for a user to understand whether the files have been uploaded."
    showPreview: "Li pa rekòmande pou ou enfim opsyon sa a paske li depase imaj Preview la epi li fè li difisil pou yon itilizatè konprann si wi ou non dosye yo te Uploaded.",
    // [Auto-translated] "Adds a dropdown to each ranked choice to set its position without dragging."
    rankDropdownEnabled: "Ajoute yon meni desann pou chak chwa klase pou mete pozisyon li san trennen.",
    // "Enable to rank only selected choices. Users will drag selected items from the choice list to order them within the ranking area."
    selectToRankEnabled: "Pèmèt yo klase sèlman chwa chwazi yo. Itilizatè yo pral trennen atik yo chwazi nan lis chwa a pou kòmande yo nan zòn klasman an.",
    // "Enter a list of choices that will be suggested to the respondent during input."
    dataList: "Antre yon lis chwa ke yo pral sijere bay moun ki reponn a pandan opinyon.",
    // "The setting only resizes the input fields and doesn't affect the width of the question box."
    inputSize: "Anviwònman an sèlman redimansyone jaden yo antre epi li pa afekte lajè bwat kesyon an.",
    // "Sets consistent width for all item labels. Accepts CSS values (px, %, in, pt, etc.)."
    itemTitleWidth: "Mete lajè konsistan pou tout etikèt atik yo. Aksepte valè CSS (px, %, in, pt, elatriye).",
    // "Select how to align input value within the field. The default setting \"Auto\" aligns the input value to the right if currency or numeric masking is applied and to the left if not."
    inputTextAlignment: "Chwazi kijan pou fè aliman valè antre nan jaden an. Anviwònman default \"Oto\" aliman valè D 'a adwat si yo aplike lajan oswa nimerik mask ak sou bò gòch la si se pa.",
    // "Serves as a substitute when the image cannot be displayed on a user's device and for accessibility purposes."
    altText: "Sèvi kòm yon ranplasan lè imaj la pa ka parèt sou aparèy yon itilizatè ak pou rezon aksè.",
    // "Defines the color of the selected emoji when the Rating icon type is set to \"Smileys\". Choose between: \"Default\" - the selected emoji appears in default survey color; \"Scale\" - the selected emoji inherits color from the rating scale."
    rateColorMode: "Defini koulè emoji yo chwazi a lè kalite icon Rating yo mete sou \"Smileys\". Chwazi ant: \"Default\" - emoji chwazi a parèt nan koulè sondaj default; \"Echèl\" - emoji chwazi a eritye koulè nan echèl evalyasyon an.",
    expression: {
      // "An expression ID that is not visible to respondents."
      name: "Yon idantite ekspresyon ki pa vizib pou moun ki reponn yo.",
      // "Type an expression subtitle."
      description: "Tape yon sous-titre ekspresyon.",
      // "An expression can include basic calculations (`{q1_id} + {q2_id}`), conditions (`{age} > 60`), and functions ('iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc.)."
      expression: "Yon ekspresyon ka gen ladan kalkil debaz (`{q1_id} + {q2_id}`), kondisyon (`{age} > 60`), ak fonksyon ('iif()`, `jodi a ()`, `age ()`, `min()`, `max()`, `avg()`, elatriye)."
    },
    // "Select to store the \"Other\" option value as a separate property in survey results."
    storeOthersAsComment: "Chwazi pou estoke valè opsyon \"Lòt\" kòm yon pwopriyete apa nan rezilta sondaj yo.",
    // "Use {0} as a placeholder for the actual value."
    format: "Sèvi ak {0} kòm yon anplasman pou valè aktyèl la.",
    // [Auto-translated] "Select \"Custom\" to add your own file extensions on top of the predefined categories."
    acceptedCategories: "Chwazi \"Custom\" yo ajoute ekstansyon dosye pwòp ou yo sou tèt kategori yo predefini.",
    // "Refer to the [accept](https://www.w3schools.com/tags/att_input_accept.asp) attribute description for more information."
    acceptedTypes: "Gade deskripsyon atribi [accept](https://www.w3schools.com/tags/att_input_accept.asp) pou plis enfòmasyon.",
    // "Arranges choice options in a multi-column layout. When set to 0, the options are displayed in a single line. Applies only to columns with \"Cell input type\" set to Radio Button Group or Checkboxes."
    columnColCount: "Fè aranjman pou chwa chwa nan yon layout milti-kolòn. Lè yo mete sou 0, opsyon yo parèt sou yon sèl liy. Aplike sèlman nan kolòn ki gen \"Tip antre selil\" mete sou Gwoup bouton radyo oswa kaz.",
    // "Select the data type that the user's browser can retrieve. This data is sourced either from past values entered by the user or from pre-configured values if any have been saved by the user for autocompletion."
    autocomplete: "Chwazi kalite done ke navigatè itilizatè a ka rekipere. Done sa yo soti swa nan valè sot pase yo te antre pa itilizatè a oswa nan valè pre-konfigirasyon si itilizatè a te sove nenpòt ki pou ranpli oto.",
    // "Applies when \"File source type\" is \"Local file\" or when camera is unavailable"
    filePlaceholder: "Aplike lè \"Tip sous dosye\" se \"Fichiye lokal\" oswa lè kamera pa disponib.",
    // "Applies when \"File source type\" is \"Camera\"."
    photoPlaceholder: "Aplike lè \"Tip sous dosye\" se \"Kamera\".",
    // "Applies when \"File source type\" is \"Local file or camera\"."
    fileOrPhotoPlaceholder: "Aplike lè \"Tip sous dosye\" se \"Fichiye lokal oswa kamera\".",
    // "Arranges choice options in a multi-column layout. When set to 0, the options are displayed in a single line."
    colCount: "Fè aranjman pou chwa chwa nan yon layout milti-kolòn. Lè yo mete sou 0, opsyon yo parèt sou yon sèl liy.",
    multipletext: {
      // [Auto-translated] "Arranges text boxes in a multi-column layout."
      colCount: "Ranje bwat tèks nan yon Layout milti-kolòn"
    },
    masksettings: {
      // "Select if you want to store the question value with an applied mask in survey results."
      saveMaskedValue: "Chwazi si ou vle estoke valè kesyon an ak yon mask aplike nan rezilta sondaj yo."
    },
    regionalformat: {
      // [Auto-translated] "A region whose formats apply to date-time, numeric, and currency input masks. If not specified, the survey language is used."
      locale: "Yon rejyon ki gen fòma aplike nan dat-lè, nimerik ak mask opinyon lajan. Si se pa espesifye, yo itilize lang sondaj la.",
      // [Auto-translated] "Overrides the region's date format used in input masks. The pattern can contain separator characters and the following placeholders:<br>`m` - Month number.<br>`mm` - Month number, with a leading zero for single-digit values.<br>`d` - Day of the month.<br>`dd` - Day of the month, with a leading zero for single-digit values.<br>`yy` - The last two digits of the year.<br>`yyyy` - Four-digit year."
      datePattern: "Ranplase fòma dat rejyon an itilize nan mask opinyon. Modèl la ka gen karaktè séparateur ak placeholder sa yo: <br>'m' - Nimewo mwa.<br> 'mm' - Nimewo mwa, ak yon zewo ki mennen pou yon sèl valè chif. <br>'d' - Jou nan mwa a<br>. 'dd' - Jou nan mwa a, ak yon zewo dirijan pou yon sèl valè chif. <br>'yyy' - De dènye chif nan ane a. <br>'yyyy' - Kat chif ane",
      // [Auto-translated] "Overrides the region's time format used in input masks. The pattern can contain separator characters and the following placeholders:<br>`H` - Hours in 24-hour format.<br>`HH` - Hours in 24-hour format, with a leading zero for single-digit values.<br>`h` - Hours in 12-hour format.<br>`hh` - Hours in 12-hour format, with a leading zero for single-digit values.<br>`MM` - Minutes.<br>`ss` - Seconds.<br>`TT` - 12-hour clock period in uppercase (AM/PM).<br>`tt` - 12-hour clock period in lowercase (am/pm)."
      timePattern: "Pase fòma tan rejyon an itilize nan mask opinyon Modèl la ka gen karaktè séparateur ak placeholder sa yo: <br>'H' - èdtan nan fòma 24 èdtan.<br> 'HH' - èdtan nan fòma 24 èdtan, ak yon zewo dirijan pou valè chif sèl. <br>'h' - èdtan nan fòma 12 èdtan. <br>'hh' - èdtan fòma 12 èdtan, ak yon zèwo dirijan pou valè chif sèl. <br>'MM' - Minit <br>'ss' - Segonn <br>'TT' - 12 èdtan revèy peryòd nan majiskil (AM / PM) <br>'TT' - 12 èdtan revèy peryòd nan miniskil (AM / PM)",
      // [Auto-translated] "Overrides the symbol the region uses to separate the fractional part from the integer part of a displayed number in input masks."
      decimalSeparator: "Ranplase senbòl rejyon an itilize separe pati fraksyon an soti nan pati a antye nan yon nimewo montre nan mask opinyon.",
      // [Auto-translated] "Overrides the symbol the region uses to separate the digits of a large number into groups of three in input masks."
      thousandsSeparator: "Ranplase senbòl rejyon an itilize pou separe chif yo nan yon gwo kantite nan gwoup twa nan mask opinyon.",
      // [Auto-translated] "Overrides the region's currency symbol or code used in input masks."
      currencySymbol: "Ranplase senbòl lajan rejyon an oswa kòd yo itilize nan mask opinyon.",
      // [Auto-translated] "Overrides the region's currency pattern used in input masks. The pattern can contain the following placeholders:<br>`@` - Currency symbol or code.<br>`#` - Number.<br>`-` - Position of the minus sign in negative values (if omitted, the minus sign is placed at the beginning)."
      currencyPattern: "Ranplase modèl lajan rejyon an itilize nan mask opinyon. Modèl la ka gen ladan placeholder sa yo: <br>'@' - Senbòl lajan oswa kòd.<br> '#' - Nimewo <br>'-' - Pozisyon nan siy la mwens nan valè negatif (si omis, se siy la mwens mete nan kòmansman an)."
    },
    patternmask: {
      // "The pattern can contain string literals and the following placeholders: `9` - for a digit; `a` - for an upper- or lower-case letter; `#` - for a digit or an upper- or lower-case letter. Use backslash `\\` to escape a character."
      pattern: "Modèl la ka gen ladan literèl fisèl ak espas sa yo: `9` - pou yon chif; `a` - pou yon lèt majiskil oswa miniskil; `#` - pou yon chif oswa yon lèt majiskil oswa miniskil. Sèvi ak backslash `\\` pou sove yon karaktè."
    },
    datetimemask: {
      // "The pattern can contain separator characters and the following placeholders:<br>`m` - Month number.<br>`mm` - Month number, with leading zero for single-digit values.<br>`d` - Day of the month.<br>`dd` - Day of the month, with leading zero for single-digit values.<br>`yy` - The last two digits of the year.<br>`yyyy` - Four-digit year.<br>`H` - Hours in 24-hour format.<br>`HH` - Hours in 24-hour format, with leading zero for single-digit values.<br>`h` - Hours in 12-hour format.<br>`hh` - Hours in 12-hour format, with leading zero for single-digit values.<br>`MM` - Minutes.<br>`ss` - Seconds.<br>`TT` - 12-hour clock period in upper case (AM/PM).<br>`tt` - 12-hour clock period in lower case (am/pm)."
      pattern: "Modèl la kapab genyen karaktè séparateur ak anplasman sa yo:<br>`m` - Nimewo mwa.<br>`mm` - Nimewo mwa, ak premye zewo pou valè yon sèl chif.<br>`d` - Jou nan mwa a.<br>`dd` - Jou nan mwa a, ak premye zewo pou valè yon sèl chif.<br>`yy` - De dènye chif yo. ane.<br>`H` - Orè nan fòma 24 èdtan.<br>`HH` - Lè nan fòma 24 èdtan, ak zewo dirijan pou valè yon sèl chif.<br>`h` - Lè nan fòma 12 èdtan.<br>`hh` - Lè nan fòma 12 èdtan, ak zewo prensipal pou valè yon sèl chif. Segond.<br>`TT` - peryòd 12 èdtan nan majiskil (AM/PM).<br>`tt` - peryòd revèy 12 èdtan nan minuskil (am/pm)."
    },
    numericmask: {
      // "A symbol used to separate the fractional part from the integer part of a displayed number."
      decimalSeparator: "Yon senbòl yo itilize pou separe pati fraksyon nan pati nonb antye relatif yon nonm ki parèt.",
      // "A symbol used to separate the digits of a large number into groups of three."
      thousandsSeparator: "Yon senbòl yo itilize pou separe chif yon gwo kantite an gwoup twa.",
      // "Limits how many digits to retain after the decimal point for a displayed number."
      precision: "Limite konbyen chif yo kenbe apre pwen desimal la pou yon nimewo ki parèt.",
      // [Auto-translated] "Displays trailing zeros in the fractional part up to the specified precision. For example, with a precision of 2, an input value of 1.2 is displayed as 1.20."
      showTrailingZeros: "Montre zewo yo fin nan pati fraksyon jiska presizyon espesifye a. Pou egzanp, ak yon presizyon nan 2, se yon valè opinyon nan 1.2 montre kòm 1.20."
    },
    currencymask: {
      // [Auto-translated] "A currency symbol or code displayed with the value. The region's symbol is used by default. Clear this property to display no symbol."
      currencySymbol: "Yon senbòl lajan oswa kòd ki montre ak valè a. Senbòl rejyon an itilize pa default. Klè pwopriyete sa a pou montre okenn senbòl.",
      // [Auto-translated] "Specifies the positions of the number, currency symbol, and minus sign. The pattern can contain the following placeholders:<br>`@` - Currency symbol or code.<br>`#` - Number.<br>`-` - Position of the minus sign in negative values (if omitted, the minus sign is placed at the beginning)."
      currencyPattern: "Espesifye pozisyon yo nan nimewo a, senbòl lajan, ak siy mwens. Modèl la ka gen placeholder sa yo: <br>'@' - Senbòl lajan oswa kòd.<br> '#' - Nimewo <br>'-' - Pozisyon nan siy la mwens nan valè negatif (si omis, se siy la mwens mete nan kòmansman an)."
    },
    theme: {
      // "This setting applies only to questions outside of a panel."
      isPanelless: "Anviwònman sa a aplike sèlman pou kesyon deyò yon panèl.",
      // "Sets a supplementary color that highlights key survey elements."
      primaryColor: "Mete yon koulè siplemantè ki mete aksan sou eleman kle sondaj yo.",
      // "Adjusts the transparency of panels and question boxes relative to the survey background."
      panelBackgroundTransparency: "Ajiste transparans panno yo ak bwat kesyon yo anrapò ak background nan sondaj la.",
      // "Adjusts the transparency of input elements relative to the survey background."
      questionBackgroundTransparency: "Ajiste transparans eleman opinyon yo parapò ak background sondaj la.",
      // "Sets the corner radius for all rectangular elements. Enable the Advanced Mode if you want to set individual corner radius values for input elements or panels and question boxes."
      cornerRadius: "Mete reyon kwen an pou tout eleman rektangilè. Pèmèt Mòd Avanse a si ou vle mete valè reyon kwen endividyèl pou eleman opinyon oswa panno ak bwat kesyon.",
      // [Auto-translated] "Sets the main background color of the survey."
      "--sjs2-color-utility-surface-survey": "Mete koulè background prensipal sondaj la"
    },
    header: {
      // "The \"Same as container\" option auto-adjusts the header content area width to fit into the HTML element the survey is placed in."
      inheritWidthFrom: "Opsyon \"Menm ak kontenè\" ajiste otomatikman lajè zòn kontni antèt la pou l anfòm nan eleman HTML kote sondaj la mete.",
      // "The width of the header area that contains the survey title and description, measured in pixels."
      textAreaWidth: "Lajè zòn header ki gen tit sondaj la ak deskripsyon an, mezire an piksèl.",
      // "When enabled, the top of the survey overlays the bottom of the header."
      overlapEnabled: "Lè yo aktive, tèt sondaj la kouvri anba header la.",
      // "When set to 0, the height is calculated automatically to accommodate the header's content."
      mobileHeight: "Lè yo mete a 0, wotè a kalkile otomatikman pou akomode kontni header la."
    },
    // "The \"Same as container\" option auto-adjusts the progress bar area width to fit into the HTML element the survey is placed in."
    progressBarInheritWidthFrom: "Opsyon \"Menm ak kontenè\" ajiste otomatikman lajè zòn ba pwogrè a pou l anfòm nan eleman HTML kote sondaj la mete.",
    // [Auto-translated] "Used when the 'Survey layout' is set to 'Single input field per page'. In this layout, the matrix is split so that each input field appears on a separate page. Use the {rowIndex} placeholder to insert auto numbering, {rowTitle} or {rowName} to reference the row's title or ID, and {row.columnid} to include the value of a specific matrix column."
    singleInputTitleTemplate: "Itilize lè 'Layout sondaj la' mete nan 'yon sèl jaden opinyon pou chak paj'. Nan kouman sa a, matris la se divize pou chak jaden opinyon parèt sou yon paj separe. Use {rowIndex} placeholder to insert auto nimewo, {rowTitle} or {rowName} to referans la row a oswa ID, ak {row.columnid} to include valè a nan yon kolòn matris espesifik."
  },
  // Properties
  p: {
    title: {
      // "title"
      name: "Tit",
      // "Leave it empty, if it is the same as 'Name'"
      title: "Kite li vid, si li se menm jan ak 'Non'"
    },
    // "Allow multiple selection"
    multiSelect: "Pèmèt seleksyon miltip",
    // "Show image and video captions"
    showLabel: "Montre tit imaj ak videyo",
    // "Swap the order of Yes and No"
    swapOrder: "Boukante lòd Wi ak Non",
    // "Value"
    value: "Valè",
    // "Tab alignment"
    tabAlign: "Tab aliyman",
    // "File source type"
    sourceType: "Kalite sous dosye",
    // [Auto-translated] "Default camera"
    cameraFacingMode: "Kamera default",
    // "Fit to container"
    fitToContainer: "Anfòm nan veso",
    // "Set value expression"
    setValueExpression: "Mete ekspresyon valè",
    // "Description"
    description: "Deskripsyon", // Auto-generated string
    // "Logo fit"
    logoFit: "Logo anfòm",
    // "Pages"
    pages: "Paj", // Auto-generated string
    // "Questions"
    questions: "Kesyon", // Auto-generated string
    // "Triggers"
    triggers: "Deklanche",
    // "Custom variables"
    calculatedValues: "Varyab koutim",
    // "Survey id"
    surveyId: "Sondaj id", // Auto-generated string
    // "Survey post id"
    surveyPostId: "ID pòs sondaj la", // Auto-generated string
    // "Survey show data saving"
    surveyShowDataSaving: "Sondaj montre ekonomize done", // Auto-generated string
    // "Question description alignment"
    questionDescriptionLocation: "Kesyon deskripsyon aliyman",
    // "Progress bar type"
    progressBarType: "Kalite ba pwogrè", // Auto-generated string
    // "Show table of contents (TOC)"
    showTOC: "Montre tab la (TOC)",
    // "TOC alignment"
    tocLocation: "TOC aliyman",
    // "Question title pattern"
    questionTitlePattern: "Kesyon tit modèl", // Auto-generated string
    // "Survey width mode"
    widthMode: "Mòd lajè sondaj",
    // "Show brand info"
    showBrandInfo: "Montre enfòmasyon sou mak", // Auto-generated string
    // "Use display values in dynamic texts"
    useDisplayValuesInDynamicTexts: "Sèvi ak valè ekspozisyon nan tèks dinamik",
    // "Visible if"
    visibleIf: "Vizib si", // Auto-generated string
    // "Default value expression"
    defaultValueExpression: "Ekspresyon valè default",
    // "Required if"
    requiredIf: "Obligatwa si", // Auto-generated string
    // "Reset value if"
    resetValueIf: "Reyajiste valè si",
    // "Set value if"
    setValueIf: "Mete valè si",
    // "Validation rules"
    validators: "Règ validation",
    // "Bindings"
    bindings: "Liaisons", // Auto-generated string
    // "Render as"
    renderAs: "Rann kòm", // Auto-generated string
    // "Attach original items"
    attachData: "Tache atik orijinal yo", // Auto-generated string
    // "Choices"
    choices: "Chwa",
    // "Choices by url"
    choicesByUrl: "Chwa pa url", // Auto-generated string
    // "Currency"
    currency: "Lajan", // Auto-generated string
    // "Cell hint"
    cellHint: "Sijesyon selilè", // Auto-generated string
    // "Total maximum fraction digits"
    totalMaximumFractionDigits: "Total maksimòm chif fraksyon", // Auto-generated string
    // "Total minimum fraction digits"
    totalMinimumFractionDigits: "Total chif fraksyon minimòm", // Auto-generated string
    // "Columns"
    columns: "Kolòn", // Auto-generated string
    // "Detail elements"
    detailElements: "Eleman detay", // Auto-generated string
    // "Allow adaptive actions"
    allowAdaptiveActions: "Pèmèt aksyon adaptasyon", // Auto-generated string
    // "Default row value"
    defaultRowValue: "Valè ranje default", // Auto-generated string
    // [Auto-translated] "Auto-expand new row details"
    detailPanelShowOnAdding: "Oto-elaji nouvo detay ranje",
    // "Choices lazy load enabled"
    choicesLazyLoadEnabled: "Chwa chaj parese pèmèt", // Auto-generated string
    // "Choices lazy load page size"
    choicesLazyLoadPageSize: "Chwa gwosè paj chaj parese", // Auto-generated string
    // "Input field component"
    inputFieldComponent: "Antre eleman jaden", // Auto-generated string
    // "Item component"
    itemComponent: "Eleman atik", // Auto-generated string
    // [Auto-translated] "Min"
    min: "Min", // Auto-generated string
    // [Auto-translated] "Max"
    max: "Max", // Auto-generated string
    // "Min value expression"
    minValueExpression: "Min valè ekspresyon", // Auto-generated string
    // "Max value expression"
    maxValueExpression: "Ekspresyon valè maksimòm", // Auto-generated string
    // "Step"
    step: "Etap", // Auto-generated string
    // "Items for auto-suggest"
    dataList: "Atik pou oto-sijere",
    // "Input field width (in characters)"
    inputSize: "Antre lajè jaden (an karaktè)",
    // "Item label width"
    itemTitleWidth: "Lajè etikèt atik la",
    // "Input value alignment"
    inputTextAlignment: "Antre valè aliyman",
    // "Elements"
    elements: "Eleman", // Auto-generated string
    // "Content"
    content: "Kontni", // Auto-generated string
    // "Navigation title"
    navigationTitle: "Tit navigasyon", // Auto-generated string
    // "Navigation description"
    navigationDescription: "Deskripsyon navigasyon", // Auto-generated string
    // "Long tap"
    longTap: "Tape long", // Auto-generated string
    // "Expand input field dynamically"
    autoGrow: "Elaji jaden opinyon dinamik",
    // "Enable resize handle"
    allowResize: "Pèmèt manch redimensionner",
    // "Accept carriage return"
    acceptCarriageReturn: "Aksepte retounen cha", // Auto-generated string
    // "Display mode"
    displayMode: "Mòd ekspozisyon",
    // "Rate type"
    rateType: "Kalite pousantaj", // Auto-generated string
    // "Label"
    label: "Mete etikèt sou", // Auto-generated string
    // "Content mode"
    contentMode: "Mòd kontni",
    // "Image and thumbnail fit"
    imageFit: "Imaj ak miniature anfòm",
    // "Alt text"
    altText: "Alt tèks",
    // "Height"
    height: "Wotè", // Auto-generated string
    // "Height on smartphones"
    mobileHeight: "Wotè sou smartphones",
    // "Pen color"
    penColor: "Koulè plim", // Auto-generated string
    // "Background color"
    backgroundColor: "Koulè background",
    // "Template elements"
    templateElements: "Eleman modèl", // Auto-generated string
    // "Operator"
    operator: "Operatè", // Auto-generated string
    // "Is variable"
    isVariable: "Èske varyab", // Auto-generated string
    // "Run expression"
    runExpression: "Kouri ekspresyon", // Auto-generated string
    // "Show caption"
    showCaption: "Montre tit", // Auto-generated string
    // "Icon name"
    iconName: "Non ikon", // Auto-generated string
    // "Icon size"
    iconSize: "Gwosè ikon", // Auto-generated string
    // "Precision"
    precision: "Presizyon", // Auto-generated string
    // "Matrix drag handle area"
    matrixDragHandleArea: "Zòn manch trennen matris", // Auto-generated string
    // "Background image"
    backgroundImage: "Imaj background",
    // "Background image fit"
    backgroundImageFit: "Imaj background anfòm", // Auto-generated string
    // "Background image attachment"
    backgroundImageAttachment: "Tachman imaj background", // Auto-generated string
    // "Background opacity"
    backgroundOpacity: "Opakite background", // Auto-generated string
    // [Auto-translated] "Enable rank dropdown"
    rankDropdownEnabled: "Aktive meni desann klasman",
    // "Allow selective ranking"
    selectToRankEnabled: "Pèmèt klasman selektif",
    // "Ranking area alignment"
    selectToRankAreasLayout: "Aliyman zòn klasman",
    // "Text to show if all options are selected"
    selectToRankEmptyRankedAreaText: "Tèks pou montre si yo chwazi tout opsyon",
    // "Placeholder text for the ranking area"
    selectToRankEmptyUnrankedAreaText: "Tèks anplasman pou zòn klasman an",
    // "Allow camera access"
    allowCameraAccess: "Pèmèt aksè kamera", // Auto-generated string
    // "Rating icon color mode"
    scaleColorMode: "Rating mòd koulè icon",
    // "Smileys color scheme"
    rateColorMode: "Konplo koulè Smileys",
    // "Copy display value"
    copyDisplayValue: "Kopi valè ekspozisyon", // Auto-generated string
    // "Column span"
    effectiveColSpan: "span kolòn",
    // "Progress bar area width"
    progressBarInheritWidthFrom: "Lajè zòn ba pwogrè",
    // [Auto-translated] "Theme name"
    themeName: "Non tèm"
  },
  theme: {
    // "Advanced mode"
    advancedMode: "Mòd avanse",
    // "Page"
    pageTitle: "Paj",
    // "Question box"
    questionTitle: "Bwat kesyon",
    // "Input element"
    editorPanel: "Eleman Antre",
    // "Lines"
    lines: "Liy",
    // [Auto-translated] "Default"
    primaryDefaultColor: "Default",
    // [Auto-translated] "Hover"
    primaryDarkColor: "Hover",
    // "Selected"
    primaryLightColor: "Chwazi",
    // "Corner radius"
    cornerRadius: "Reyon kwen",
    // [Auto-translated] "Default background"
    backcolor: "Default background",
    // [Auto-translated] "Hover background"
    hovercolor: "Hover background",
    // "Font color"
    fontColor: "Koulè font",
    // "Background color"
    backgroundColor: "Koulè background",
    // "Default color"
    primaryForecolor: "Koulè default",
    // "Disabled color"
    primaryForecolorLight: "Koulè andikape",
    // "Darker"
    borderDefault: "Pi fonse",
    // "Lighter"
    borderLight: "Pi lejè",
    // "Font family"
    fontFamily: "Fanmi font",
    // "Regular"
    fontWeightRegular: "Regilye",
    // "Heavy"
    fontWeightHeavy: "Lou",
    // "Semi-bold"
    fontWeightSemiBold: "Semi-gras",
    // "Bold"
    fontWeightBold: "Fonse",
    // "Color"
    color: "Koulè",
    // "Placeholder color"
    placeholderColor: "Koulè placeholder",
    // "Size"
    size: "Gwosè",
    // [Auto-translated] "Line height"
    lineHeight: "Wotè liy",
    // "Opacity"
    opacity: "Opakite",
    // [Auto-translated] "X"
    boxShadowX: "X",
    // [Auto-translated] "Y"
    boxShadowY: "Y",
    // "Add Shadow Effect"
    boxShadowAddRule: "Ajoute efè lonbraj",
    // "Blur"
    boxShadowBlur: "Flou",
    // "Spread"
    boxShadowSpread: "Gaye",
    // [Auto-translated] "Drop"
    boxShadowDrop: "Gout",
    // "Inner"
    boxShadowInner: "Enteryè",
    names: {
      // "Default"
      default: "Defo",
      // "Contrast"
      contrast: "Kontras",
      // "Borderless"
      borderless: "San fwontyè",
      // "Flat"
      flat: "Plat",
      // "Plain"
      plain: "Plenn",
      // [Auto-translated] "Soft"
      soft: "Mou",
      // [Auto-translated] "3D"
      threedimensional: "3D",
      // [Auto-translated] "Monochrome"
      monochrome: "Monochrome"
    },
    colors: {
      // [Auto-translated] "Teal"
      teal: "Teal",
      // [Auto-translated] "Blue"
      blue: "Blè",
      // [Auto-translated] "Purple"
      purple: "Koulè wouj violèt",
      // [Auto-translated] "Orchid"
      orchid: "Orchid",
      // [Auto-translated] "Tulip"
      tulip: "Tulip",
      // [Auto-translated] "Brown"
      brown: "Mawon",
      // [Auto-translated] "Green"
      green: "Vèt",
      // [Auto-translated] "Gray"
      gray: "Gray"
    }
  },
  creatortheme: {
    // "Primary"
    "--sjs-primary-background-500": "Prensipal",
    // "Secondary"
    "--sjs-secondary-background-500": "Segondè",
    // "UI elements"
    userInterfaceBaseUnit: "Eleman UI",
    // [Auto-translated] "Font"
    fontScale: "Font",
    names: {

    }
  },
  preset: {
    names: {
      // [Auto-translated] "Basic"
      basic: "Debaz",
      // [Auto-translated] "Advanced"
      advanced: "Avanse",
      // [Auto-translated] "Expert"
      expert: "Ekspè"
    },
    // [Auto-translated] "Preset applied"
    presetApplied: "Prereglaj aplike"
  },
  // Results of survey-core/linter, shown in the JSON tab. A message key is composed as
  linter: {
    // [Auto-translated] "Line: {0}. "
    lineNumber: "Liy: {0}", // {0} 1-based line number, prefixes an entry of the error list
    fixes: {
      "choices/dead-source": {
        // [Auto-translated] "Use the suggested name"
        setName: "Sèvi ak non sijere a"
      },
      "choices/duplicate": {
        // [Auto-translated] "Remove the repeated item"
        removeItem: "Retire atik la repete"
      },
      "element/unknown-type": {
        // [Auto-translated] "Use the suggested type"
        setType: "Sèvi ak kalite a sijere"
      },
      "expression/unknown-function": {
        // [Auto-translated] "Use the suggested function"
        renameFunction: "Sèvi ak sijere fonksyon an"
      },
      "mask/mismatch": {
        // [Auto-translated] "Use the suggested mask"
        setMaskType: "Sèvi ak mask la sijere"
      },
      "name/duplicate": {
        // [Auto-translated] "Give the element a free name"
        renameElement: "Bay eleman an yon non gratis"
      },
      "name/reserved": {
        // [Auto-translated] "Give the element a free name"
        renameElement: "Bay eleman an yon non gratis"
      },
      "property/dead": {
        // [Auto-translated] "Remove the property"
        removeKey: "Retire pwopriyete a"
      },
      "property/invalid-value": {
        // [Auto-translated] "Use the nearest allowed value"
        clampToRange: "Sèvi ak valè ki pi pre a pèmèt",
        // [Auto-translated] "Remove the property"
        removeKey: "Retire pwopriyete a",
        // [Auto-translated] "Use the suggested value"
        useAllowedValue: "Sèvi ak valè a sijere"
      },
      "property/not-an-array": {
        // [Auto-translated] "Turn the value into a list"
        wrapInArray: "Vire valè a nan yon lis"
      },
      "property/required": {
        // [Auto-translated] "Give the element a name"
        setName: "Bay eleman an yon non"
      },
      "property/unknown": {
        // [Auto-translated] "Remove the property"
        removeKey: "Retire pwopriyete a",
        // [Auto-translated] "Rename the property"
        renameKey: "Chanje non pwopriyete a"
      },
      "reference/unknown": {
        // [Auto-translated] "Use the suggested name"
        renameReference: "Sèvi ak non sijere a",
        // [Auto-translated] "Use the suggested name"
        setKeyName: "Sèvi ak non sijere a"
      },
      "trigger/unknown-target": {
        // [Auto-translated] "Use the suggested name"
        setName: "Sèvi ak non sijere a"
      },
      "trigger/unknown-type": {
        // [Auto-translated] "Use the suggested type"
        setType: "Sèvi ak kalite a sijere"
      },
      "validator/unknown-type": {
        // [Auto-translated] "Use the suggested type"
        setType: "Sèvi ak kalite a sijere"
      }
    },
    messages: {
      "expression/syntax": {
        // [Auto-translated] "The expression \"{expression}\" cannot be parsed."
        unparsable: "Ekspresyon \"{ekspresyon}\" pa ka analize."
      },
      "reference/unknown": {
        // [Auto-translated] "\"{name}\" is not found - no question, panel, page, calculated value, or variable with that name exists."
        notFound: "\"{non}\" pa jwenn - pa gen okenn kesyon, panèl, paj, valè kalkile oswa varyab ak non sa a egziste.",
        // [Auto-translated] "\"{segment}\" is not found in {containerType} \"{root}\" (reference: {name})."
        inContainer: "\"{segment}\" pa jwenn nan {containerType} \"{root}\" (referans: {non}).",
        // [Auto-translated] "\"{segment}\" is not found in the \"{scopePrefix}\" scope (reference: {name})."
        scopedUnknown: "\"{segment}\" pa jwenn nan sijè ki abòde lan \"{scopePrefix}\" (referans: {non}).",
        // [Auto-translated] "The keyName of \"{name}\" names \"{key}\" - \"{name}\" has no {keyNoun} with that name, so duplicate-key validation never runs."
        keyNameNotFound: "KeyName nan \"{non}\" non \"{key}\" - \"{non}\" pa gen okenn {keyNoun} ak non sa a, kidonk validasyon kle kopi pa janm kouri.",
        // [Auto-translated] "\"{name}\" is not found."
        functionArgNotFound: "\"{non}\" pa jwenn."
      },
      "reference/self": {
        // [Auto-translated] "The {prop} of \"{name}\" references the element itself (reference: {reference})."
        selfReference: "{prop} nan \"{non}\" refere eleman nan tèt li (referans: {referans})."
      },
      "name/duplicate": {
        // [Auto-translated] "The name \"{name}\" is duplicated."
        elementNames: "Non \"{non}\" se kopi",
        // [Auto-translated] "The calculated value name \"{name}\" is already used by another calculated value."
        calculatedValueNames: "Non valè kalkile \"{non}\" deja itilize pa yon lòt valè kalkile.",
        // [Auto-translated] "The calculated value \"{name}\" shares its name with another element, so one of them shadows the other."
        calculatedValueShadowsElement: "Valè kalkile a \"{non}\" pataje non li ak yon lòt eleman, se konsa youn nan yo lonbraj lòt la."
      },
      "name/shadowing": {
        // [Auto-translated] "The {nameKindText} \"{name}\" of this {ownerText} is also the built-in survey variable {{builtIn}} - the survey answers {{name}} first, so this one is unreachable in expressions."
        builtInVariable: "{nameKindText} \"{non}\" nan sa a {ownerText} se tou bati-an sondaj varyab {{builtIn}} - sondaj la reponn {{non}} an premye, se konsa yon sèl sa a se inaccessible nan ekspresyon yo.",
        // [Auto-translated] "The valueName \"{valueName}\" of \"{name}\" shares the value of {otherType} \"{otherName}\", which has no valueName of its own - \"{otherName}\" treats the fields \"{name}\" adds as unknown, and clearIncorrectValues() deletes them. Set its valueName to \"{valueName}\" too."
        valueNameShadowsElement: "valueName \"{valueName}\" nan \"{name}\" pataje valè a nan {otherType} \"{otherName}\", ki pa gen okenn valè Nome pwòp li yo - \"{otherName}\" trete jaden yo \"{name}\" ajoute kòm enkoni, ak clearIncorrectValues() efase yo. Mete valè li yo nan \"{valueName}\" tou.",
        // [Auto-translated] "The row \"{key}\" of matrixdropdown \"{otherName}\" is also {sharedKeyText} \"{name}\" sharing its value - a cell object and a single value cannot both live under one key; the runtime keeps one and deletes the other."
        dropdownRowConflict: "Ranje a \"{kle}\" nan matrixdropdown \"{otherName}\" se tou {sharedKeyText} \"{non}\" pataje valè li yo - yon objè selil ak yon valè sèl pa ka tou de viv anba yon sèl kle; tan an kenbe youn ak efase lòt la.",
        // [Auto-translated] "The {type} \"{name}\" shares the data key \"{dataKey}\" with {otherType} \"{otherName}\" - it keeps {shapeText} there, while \"{otherName}\" keeps {otherShapeText}; one cannot hold the other's value, so clearIncorrectValues() deletes it."
        valueShapeConflict: "{type} \"{non}\" pataje kle done a \"{dataKey}\" ak {otherType} \"{otherName}\" - li kenbe {shapeText} la, pandan y ap \"{otherName}\" kenbe {otherShapeText}; youn pa ka kenbe valè lòt la, kidonk clearIncorrectValues () efase li.",
        // [Auto-translated] "The data key \"{dataName}\" is also the comment key of \"{base}\" (its data key plus \"{suffix}\") - one write silently overwrites the other."
        commentKeyCollision: "Done kle a \"{dataName}\" se tou kle a kòmantè nan \"{baz}\" (kle done li yo plis \"{sifiks}\") - yon ekri an silans ranplase lòt la.",
        // [Auto-translated] "The data key \"{dataName}\" is also the totals key of \"{base}\" (its data key plus \"{suffix}\") - one write silently overwrites the other."
        totalKeyCollision: "Done kle a \"{dataName}\" se tou kle a total nan \"{baz}\" (kle done li yo plis \"{sifiks}\") - yon ekri an silans remplacé lòt la.",
        // [Auto-translated] "The {trigger} trigger sets the variable \"{name}\", which is also the data key of question \"{questionName}\" - the variable answers {{name}} from then on, not the question."
        variableShadowsQuestion: "Deklanche a {deklanche} mete varyab la \"{non}\", ki se tou kle a done nan kesyon \"{questionName}\" - repons yo varyab {{non}} soti nan Lè sa a, pa kesyon an."
      },
      "name/reserved": {
        // [Auto-translated] "The name \"{name}\" is reserved - a member of Object.prototype."
        questionName: "Non \"{non}\" se rezève - yon manm nan Object.prototype.",
        // [Auto-translated] "The valueName \"{valueName}\" of \"{name}\" is reserved - a member of Object.prototype."
        valueName: "valè Name\"{valueName}\" nan \"{non}\" se rezève - yon manm nan Object.prototype.",
        // [Auto-translated] "The column \"{name}\" of \"{matrixName}\" is reserved - a member of Object.prototype."
        columnName: "Kolòn \"{non}\" nan \"{matrixName}\" se rezève - yon manm nan Object.prototype.",
        // [Auto-translated] "The item \"{name}\" of \"{questionName}\" is reserved - a member of Object.prototype."
        itemName: "Atik la \"{non}\" nan \"{questionName}\" se rezève - yon manm nan Object.prototype.",
        // [Auto-translated] "The row \"{rowValue}\" of \"{name}\" is reserved - a member of Object.prototype."
        rowValue: "Ranje a \"{rowValue}\" nan \"{non}\" se rezève - yon manm nan Object.prototype.",
        // [Auto-translated] "The calculated value \"{name}\" is reserved - a member of Object.prototype."
        calculatedValueName: "Valè a kalkile \"{non}\" se rezève - yon manm nan Object.prototype."
      },
      "element/unknown-type": {
        // [Auto-translated] "\"{name}\" has an unknown type \"{type}\"."
        unknownType: "\"{non}\" gen yon kalite enkoni \"{tip}\".",
        // [Auto-translated] "\"{name}\" has no type - an element without a type is dropped."
        missingType: "\"{non}\" pa gen okenn kalite - se yon eleman ki pa gen yon kalite jete."
      },
      "property/unknown": {
        // [Auto-translated] "\"{key}\" is not a property of {ownerText} ({className})."
        unknownProperty: "\"{kle} se pa yon pwopriyete nan {ownerText} ({className})."
      },
      "property/dead": {
        // [Auto-translated] "\"{key}\" of {ownerText} is not serializable - it takes effect on load, and is dropped from the JSON whenever the survey is saved again."
        notSerializable: "\"{kle}\" nan {ownerText} se pa serializabl - li pran efè sou chaj, epi li tonbe soti nan JSON a chak fwa sondaj la sove ankò.",
        // [Auto-translated] "\"{key}\" and \"{aliasKey}\" of {ownerText} are two names of one property - the run time applies them in the order the JSON writes them, so \"{winner}\" wins."
        aliasDuplicate: "\"{kle}\" ak \"{aliasKey}\" nan {ownerText} se de non yon sèl pwopriyete - tan an kouri aplike yo nan lòd la JSON ekri yo, se konsa \"{gayan}\" ranport.",
        // [Auto-translated] "\"{key}\" is set on \"{name}\", but inputType \"{inputType}\" has no bounds - the run time ignores it."
        inertMinMax: "\"{key}\" se mete sou \"{non}\", men inputType \"{inputType}\" pa gen okenn limit - tan an kouri inyore li."
      },
      "property/invalid-value": {
        // [Auto-translated] "The {key} of {ownerText} is {valueText} - not one of the allowed values ({allowedText})."
        notInChoices: "{kle} nan {ownerText} se {valueText} - pa youn nan valè yo pèmèt ({permètText}).",
        // [Auto-translated] "The {key} of {ownerText} is {value}, outside its allowed range {rangeText}."
        outOfRange: "{kle a} nan {ownerText} se {valè}, deyò ranje pèmèt li yo {rangeText}.",
        // [Auto-translated] "The valueName \"{valueName}\" of \"{name}\" contains a \".\" - expressions read {{valueName}} as a path into \"{rootKey}\", so the data key itself can never be addressed."
        valueNameDotted: "valueName \"{valueName}\" nan \"{non}\" gen yon \".\" - ekspresyon li {{valueName}} kòm yon chemen nan \"{rootKey}\", se konsa kle done nan tèt li pa janm ka adrese."
      },
      "property/required": {
        // [Auto-translated] "{ownerText} has no \"{key}\" - the property is required for a {className}."
        missing: "{ownerText} pa gen okenn \"{kle}\" - pwopriyete a oblije pou yon {className}.",
        // [Auto-translated] "The name of the {className} is {valueText}, not a string - the survey cannot load it."
        notAString: "Non an nan {className} se {valueText}, pa yon fisèl - sondaj la pa ka chaje li."
      },
      "property/not-an-array": {
        // [Auto-translated] "The \"{key}\" of {ownerText} is not an array - the property holds a list, and the run time wraps the value into a one-item array."
        notAnArray: "\"{kle} nan {ownerText} se pa yon etalaj - pwopriyete a kenbe yon lis, ak tan an kouri vlope valè a nan yon etalaj yon sèl-atik."
      },
      "variable/collision": {
        // [Auto-translated] "The variable definition declares \"{variable}\", which is also the data key of question \"{name}\" - setting the variable deletes the answer stored under that key, and {{name}} answers the host value from then on."
        questionShadowed: "Definisyon varyab la deklare \"{varyab}\", ki se tou kle done kesyon \"{non}\" - mete varyab la efase repons lan ki estoke anba kle sa a, epi {{non}} reponn valè lame a soti nan Lè sa a.",
        // [Auto-translated] "The variable definition declares \"{variable}\", which is also the name of calculated value \"{name}\" - both write the same slot, and whichever runs last wins."
        calculatedValueShadowed: "Definisyon varyab la deklare \"{varyab}\", ki se tou non an nan valè kalkile \"{non}\" - tou de ekri plas la menm, ak kèlkeswa sa ki kouri dènye ranport."
      },
      "variable/preset": {
        // [Auto-translated] "variablePresets.definition is not a survey JSON object, so no variable is declared and no preset value can be checked."
        definitionNotAnObject: "variablePresets.definition se pa yon objè JSON sondaj, kidonk pa gen okenn varyab deklare epi pa gen valè prereglaj ka tcheke.",
        // [Auto-translated] "variablePresets.presets is not an array, so no preset is declared."
        presetsNotAnArray: "variablePresets.presets se pa yon etalaj kidonk pa gen okenn prereglaj deklare.",
        // [Auto-translated] "Preset #{index} is not an object."
        presetNotAnObject: "Prereglaj #{endèks} se pa yon objè.",
        // [Auto-translated] "Preset #{index} has no name, so nothing can reference it."
        presetNameMissing: "Prereglaj #{endèks} pa gen okenn non, kidonk pa gen anyen ki ka refere li.",
        // [Auto-translated] "Preset \"{preset}\" carries no variables object, so it sets nothing."
        presetVariablesNotAnObject: "Prereglaj \"{prereglaj}\" pa pote okenn objè varyab, kidonk li pa mete anyen.",
        // [Auto-translated] "Preset \"{preset}\" is declared twice - a lookup by that name answers with the first one."
        duplicateName: "Prereglaj \"{prereglaj}\" deklare de fwa - yon rechèch pa non sa a reponn ak premye a.",
        // [Auto-translated] "Preset \"{preset}\" sets \"{variable}\", which the variable definition does not declare."
        unknownVariable: "Prereglaj \"{prereglaj}\" mete \"{varyab}\", ke definisyon varyab la pa deklare.",
        // [Auto-translated] "Preset \"{preset}\" sets \"{variable}\" to a value the variable definition rejects: {errors}"
        invalidValue: "Prereglaj \"{prereglaj}\" mete \"{varyab}\" nan yon valè definisyon varyab rejte: {erè}"
      },
      "expression/unknown-function": {
        // [Auto-translated] "The function \"{functionName}\" is not registered."
        notRegistered: "Fonksyon \"{functionName}\" pa anrejistre."
      },
      "cycle/calculated-value": {
        // [Auto-translated] "The calculated value \"{names}\" references itself in its own expression."
        self: "Valè kalkile a \"{non}\" referans tèt li nan pwòp ekspresyon li yo.",
        // [Auto-translated] "Calculated values {names} depend on each other."
        loop: "Valè kalkile {non} depann youn ak lòt."
      },
      "cycle/trigger": {
        // [Auto-translated] "The trigger reacts to the value it sets itself (\"{setToName}\")."
        self: "Deklanche a reyaji nan valè li mete tèt li (\"{setToName}\").",
        // [Auto-translated] "Triggers form a loop through the values they set: {setRoots}."
        loop: "Deklannche fòme yon bouk nan valè yo mete: {setRoots}."
      },
      "cycle/value-write": {
        // [Auto-translated] "The {label} computes the value it writes from that value itself - each run starts from the previous result, so the value depends on how many times it runs."
        self: "{label} la kalkile valè li ekri a soti nan valè sa a li menm - chak kouri kòmanse ak rezilta anvan an, kidonk valè a depann de konbyen fwa li kouri.",
        // [Auto-translated] "The {label} only copies the value it writes, so it never sets a value."
        copiesItself: "{label} la sèlman kopye valè li ekri a, kidonk li pa janm fikse yon valè.",
        // [Auto-translated] "Values are written in a loop: {chain}. Each write reruns the expressions that read it, so the final values depend on the order the questions are answered in."
        loop: "Valè yo ekri nan yon bouk: {chèn}. Chak ekri repete ekspresyon yo ki li li, kidonk valè final yo depann sou lòd la kesyon yo reponn nan."
      },
      "expression/unknown-choice": {
        // [Auto-translated] "The condition compares \"{name}\" to {values} - not among its choices. Available: {available}."
        notAmongChoices: "Kondisyon an konpare \"{non}\" ak {valè} - pa nan mitan chwa li yo. Disponib: {disponib}.",
        // [Auto-translated] "The condition compares \"{name}\" to {values} - no choice value contains it. Available: {available}."
        noChoiceContains: "Kondisyon an konpare \"{non}\" ak {valè} - pa gen okenn valè chwa ki genyen li. Disponib: {disponib}."
      },
      "expression/type-mismatch": {
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" ({questionType}) has no value to compare."
        "no-value": "Kondisyon an aplike \"{operatè}\" nan \"{non}\": \"{recordName}\" ({questionType}) pa gen okenn valè pou konpare.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" holds {valueShapeText} - ordering and arithmetic operators do not apply to it."
        "non-scalar": "Kondisyon an aplike \"{operatè}\" nan \"{non}\": \"{recordName}\" kenbe {valueShapeText} - kòmann-nan ak operatè aritmetik pa aplike pou li.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is a boolean question - ordering operators do not apply to it."
        "boolean-ordering": "Kondisyon an aplike \"{operatè}\" nan \"{non}\": \"{recordName}\" se yon kesyon boolean - kòmann-nan operatè yo pa aplike nan li.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is a text question - its value is a string, so numeric comparison relies on implicit conversion."
        "text-ordering": "Kondisyon an aplike \"{operatè}\" nan \"{non}\": \"{recordName}\" se yon kesyon tèks - valè li se yon string, kidonk konparezon nimerik depann sou konvèsyon enplisit.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" holds a date string - comparing it to the number {constValue} cannot hold."
        "date-vs-number": "Kondisyon an aplike \"{operatè}\" nan \"{non}\": \"{recordName}\" kenbe yon kòd dat - konpare li ak nimewo a {constValue} pa ka kenbe.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is numeric - comparing it to the string \"{constValue}\" cannot hold."
        "number-vs-string": "Kondisyon an aplike \"{operatè}\" nan \"{non}\": \"{recordName}\" se nimerik - konpare li ak fisèl la \"{constValue}\" pa ka kenbe.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" holds an array of selected values, so \"=\" compares the whole array."
        "array-vs-scalar": "Kondisyon an aplike \"{operatè}\" nan \"{non}\": \"{recordName}\" kenbe yon etalaj nan valè chwazi, se konsa \"=\" konpare etalaj la tout antye.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is a boolean question - comparing it to {constValue} cannot hold."
        "boolean-vs-const": "Kondisyon an aplike \"{operatè}\" nan \"{non}\": \"{recordName}\" se yon kesyon boolean - konpare li ak {constValue} pa ka kenbe."
      },
      "expression/contradiction": {
        // [Auto-translated] "The {prop} \"{expression}\" is always false, so \"{name}\" is never shown."
        alwaysFalse: "{prop} \"{ekspresyon}\" toujou fo, kidonk \"{non}\" pa janm montre.",
        // [Auto-translated] "The {prop} \"{expression}\" never holds, because {facts}."
        alwaysFalseViaConstants: "{prop} \"{ekspresyon}\" pa janm kenbe, paske {reyalite}.",
        // [Auto-translated] "The {prop} \"{expression}\" never holds - no allowed value satisfies it: {facts}."
        outOfRange: "{prop} \"{ekspresyon}\" pa janm kenbe - pa gen okenn valè pèmèt satisfè li: {facts}.",
        // [Auto-translated] "The {prop} \"{expression}\" contradicts itself: {facts}."
        unsatisfiable: "{prop} \"{ekspresyon}\" a kontredi tèt li: {reyalite}."
      },
      "expression/meaningless-condition": {
        // [Auto-translated] "The {prop} \"{expression}\" is always true, so it decides nothing."
        alwaysTrue: "{prop} \"{ekspresyon}\" toujou vre, kidonk li pa deside anyen.",
        // [Auto-translated] "The {prop} \"{expression}\" is arithmetic, not a comparison, so it never gives a yes or no."
        notABoolean: "{prop} \"{ekspresyon}\" la se aritmetik, se pa yon konparezon, donk li pa janm bay yon wi oswa non.",
        // [Auto-translated] "Part of the {prop} \"{expression}\" has a result that is known upfront."
        meaninglessFragment: "Pati nan {prop} \"{ekspresyon}\" la gen yon rezilta ki se li te ye davans.",
        // [Auto-translated] "The {prop} \"{expression}\" always holds, because {facts} - it decides nothing."
        alwaysTrueViaConstants: "{prop} \"{ekspresyon}\" toujou kenbe paske {reyalite} - li pa deside anyen."
      },
      "expression/no-reference": {
        // [Auto-translated] "The {prop} \"{expression}\" does not read any question or variable."
        noReference: "{prop} \"{ekspresyon}\" pa li okenn kesyon oswa varyab."
      },
      "value/not-a-choice": {
        // [Auto-translated] "The default value of \"{name}\" is {valuesText}, which it can never hold. Allowed: {availableText}."
        defaultValue: "Valè default \"{non}\" se {valuesText}, ki li pa janm ka kenbe. Pèmèt: {availableText}.",
        // [Auto-translated] "The correct answer of \"{name}\" is {valuesText}, which it can never hold. Allowed: {availableText}."
        correctAnswer: "Repons ki kòrèk la nan \"{non}\" se {valuesText}, ki li pa janm ka kenbe. Pèmèt: {availableText}.",
        // [Auto-translated] "The trigger sets \"{name}\" to {valuesText}, which it can never hold. Allowed: {availableText}."
        triggerSetValue: "Deklanche a mete \"{non}\" nan {valuesText}, ki li pa ka janm kenbe. Pèmèt: {availableText}.",
        // [Auto-translated] "The default row value sets \"{name}\" to {valuesText}, which it can never hold. Allowed: {availableText}."
        defaultRowValue: "Valè ranje default la mete \"{non}\" nan {valuesText}, ki li pa janm ka kenbe. Pèmèt: {availableText}.",
        // [Auto-translated] "The default panel value sets \"{name}\" to {valuesText}, which it can never hold. Allowed: {availableText}."
        defaultPanelValue: "Valè panèl default la mete \"{non}\" nan {valuesText}, ki li pa janm ka kenbe. Pèmèt: {availableText}.",
        // [Auto-translated] "The {prop} of \"{name}\" names \"{key}\" - no such row. Available: {availableText}."
        unknownRowKey: "{prop} nan \"{non}\" non \"{kle}\" - pa gen okenn ranje konsa. Disponib: {availableText}.",
        // [Auto-translated] "The {prop} of \"{name}\" names \"{key}\" - no such column. Available: {availableText}."
        unknownColumnKey: "{prop} nan \"{non}\" non \"{kle}\" - pa gen kolòn konsa. Disponib: {availableText}.",
        // [Auto-translated] "The {prop} of \"{name}\" names \"{key}\" - no such template question. Available: {availableText}."
        unknownQuestionKey: "{prop} nan \"{non}\" non \"{kle}\" - pa gen okenn kesyon modèl sa yo. Disponib: {availableText}.",
        // [Auto-translated] "The copyvalue trigger copies \"{fromName}\" into \"{setToName}\", but \"{fromName}\" holds {sourceShapeText} and \"{setToName}\" holds {targetShapeText}."
        copyValueShape: "Deklanche copyvalue kopye \"{fromName}\" nan \"{setToName}\", men \"{fromName}\" kenbe {sourceShapeText} ak \"{setToName}\" kenbe {targetShapeText}.",
        // [Auto-translated] "The copyvalue trigger copies \"{fromName}\" into \"{setToName}\", but no value of \"{fromName}\" is among the values \"{setToName}\" can hold. Allowed: {availableText}."
        copyValueNoOverlap: "Deklanche copyvalue kopye \"{fromName}\" nan \"{setToName}\", men pa gen okenn valè nan \"{fromName}\" se nan mitan valè \"{setToName}\" yo ka kenbe. Pèmèt: {availableText}."
      },
      "choices/dead-source": {
        // [Auto-translated] "\"{name}\" copies its choices from \"{source}\", but no question with that name exists."
        missing: "\"{non}\" kopye chwa li yo nan \"{sous}\", men pa gen okenn kesyon ak non sa a egziste.",
        // [Auto-translated] "\"{name}\" copies its choices from itself."
        self: "\"{non}\" kopye chwa li yo nan tèt li.",
        // [Auto-translated] "\"{name}\" copies its choices from \"{source}\" ({sourceType}), which provides neither choices nor an array of values."
        "not-a-source": "\"{name}\" kopye chwa li yo soti nan \"{sous}\" ({sourceType}), ki pa bay ni chwa ni etalaj valè.",
        // [Auto-translated] "\"{name}\" reads {prop} \"{field}\" from \"{source}\", but {sourceType} \"{source}\" has no such {fieldNoun}."
        "missing-field": "\"{non}\" li {prop} \"{jaden}\" soti nan \"{sous}\", men {sourceType} \"{sous}\" pa gen tankou {fieldNoun}."
      },
      "choices/duplicate": {
        // [Auto-translated] "Another item of the {prop} of \"{name}\" already has the value {valueText} - the run time keeps both items."
        duplicateValue: "Yon lòt atik nan {prop} nan \"{non}\" deja gen valè a {valueText} - tan an kouri kenbe tou de atik yo.",
        // [Auto-translated] "The choices of \"{name}\" contain {valueText} while {toggleProp} is on - it collides with the built-in {specialItemText} item."
        specialItemCollision: "Chwa yo nan \"{non}\" gen {valueText} pandan y ap {toggleProp} se sou - li fè kolizyon ak atik la bati-an {specialItemText}."
      },
      "trigger/unknown-target": {
        // [Auto-translated] "The {trigger} trigger targets page \"{name}\", which does not exist."
        pageNotFound: "{deklanche} deklanche sib paj \"{non}\", ki pa egziste.",
        // [Auto-translated] "The {trigger} trigger targets \"{name}\", but {containerType} \"{root}\" has no {segmentNoun} \"{segment}\"."
        segmentNotFound: "{deklanche} deklanche sib \"{non}\", men {containerType} \"{rasin}\" pa gen okenn {segmentNoun} \"{segment}\".",
        // [Auto-translated] "The {trigger} trigger {verb} \"{name}\", but no {kindText} with that name exists."
        rootNotFound: "{deklanche} deklanche {vèb} \"{non}\", men pa gen okenn {kindText} ki gen non sa a egziste."
      },
      "trigger/unknown-type": {
        // [Auto-translated] "The trigger type \"{type}\" is not known."
        unknownType: "Kalite deklanche \"{tip}\" se pa li te ye.",
        // [Auto-translated] "The trigger has no type."
        noType: "Deklanche a pa gen okenn kalite."
      },
      "validator/unknown-type": {
        // [Auto-translated] "The validator type \"{type}\" of \"{name}\" is not known."
        unknownType: "Kalite validatè a \"{tip}\" nan \"{non}\" pa li te ye.",
        // [Auto-translated] "A validator of \"{name}\" has no type."
        noType: "Yon validatè nan \"{non}\" pa gen okenn kalite."
      },
      "validator/dead": {
        // [Auto-translated] "The {validatorType} validator of \"{name}\" {effectText}: {causeText} ({questionType})."
        wrongValueShape: "{validatorType} validatè nan \"{non}\" {effectText}: {causeText} ({questionType}).",
        // [Auto-translated] "The {validatorType} validator of \"{name}\" requires at least {min} and at most {max} - no answer satisfies it."
        minAboveMax: "{validatorType} validatè nan \"{non}\" mande pou omwen {min} ak maksimòm {max} - pa gen repons satisfè li.",
        // [Auto-translated] "The answercount validator of \"{name}\" requires at least {minCount} answers, above the {selectable} choices that can be selected together."
        minCountAboveChoices: "Validatè answercount nan \"{non}\" mande pou omwen {minCount} repons, pi wo a chwa yo {sélectionnabl} ki ka chwazi ansanm.",
        // [Auto-translated] "The regex validator of \"{name}\" has a pattern the engine rejects: {error}."
        invalidRegex: "Validatè a regex nan \"{non}\" gen yon modèl motè rejte: {erè}.",
        // [Auto-translated] "The expression validator of \"{name}\" has no expression, so it always passes."
        emptyExpression: "Validatè ekspresyon nan \"{non}\" pa gen okenn ekspresyon, kidonk li toujou pase."
      },
      "element/count-contradiction": {
        // [Auto-translated] "The {minProp} of \"{name}\" is {min}, above its {maxProp} of {max} - the run time silently adjusts one of them."
        minAboveMax: "{minProp} nan \"{non}\" se {min}, pi wo a li yo {maxProp} nan {max} - tan an kouri an silans ajiste youn nan yo.",
        // [Auto-translated] "The {countProp} of \"{name}\" is {count}, {direction} its {boundProp} of {bound} - the run time clamps it."
        countOutOfBounds: "{countProp} nan \"{non}\" se {konte}, {direksyon} li yo {boundProp} nan {bound} - tan an kouri kranpon li.",
        // [Auto-translated] "The {stepProp} of \"{name}\" is {step}, but the range it steps through ({minProp}..{maxProp}) spans only {range} - the run time clamps it."
        stepAboveRange: "{stepProp} nan \"{non}\" se {etap}, men seri a li etap nan ({minProp}.. {maxProp}) spans sèlman {range} - tan an kouri kranpon li.",
        // [Auto-translated] "The minSelectedChoices of \"{name}\" is {min}, above the {selectable} choices that can be selected together - the question can never be answered."
        minAboveChoicesCount: "minSelectedChoices nan \"{non}\" se {min}, pi wo a chwa yo {sélectionnabl} ki ka chwazi ansanm - kesyon an pa janm ka reponn."
      },
      "element/never-visible": {
        // [Auto-translated] "\"{name}\" can never become visible: its visibleIf reads {reads}, which {deadClause}, so the condition never holds."
        dependsOnDeadValue: "\"{non}\" pa janm ka vin vizib: vizib li li {li}, ki {deadClause}, kidonk kondisyon an pa janm kenbe."
      },
      "mask/mismatch": {
        // [Auto-translated] "The maskType \"{maskType}\" of \"{name}\" is not a known mask - the run time falls back to no mask at all."
        unknownMaskType: "Mask la Kalite \"{maskType}\" nan \"{non}\" se pa yon mask li te ye - tan an kouri tonbe tounen nan pa gen mask nan tout.",
        // [Auto-translated] "The maskSettings of \"{name}\" set \"{key}\", which is not a property of the \"{maskType}\" mask - the run time drops it silently."
        unknownSettingsKey: "maskSettings nan \"{non}\" mete \"{kle}\", ki se pa yon pwopriyete nan mask la \"{maskType}\" - tan an kouri lage li an silans.",
        // [Auto-translated] "The maskSettings of \"{name}\" are set without a maskType - the run time keeps only \"saveMaskedValue\" and drops the rest."
        settingsWithoutMask: "MaskSettings nan \"{non}\" yo mete san yon maskType - tan an kouri kenbe sèlman \"saveMaskedValue\" ak gout rès la.",
        // [Auto-translated] "The {maskType} mask of \"{name}\" applies to no input: inputType \"{inputType}\" is masked only for text and tel."
        maskInertForInputType: "Mask {maskType} nan \"{non}\" aplike nan pa gen opinyon: inputType \"{inputType}\" se maske sèlman pou tèks ak tel.",
        // [Auto-translated] "The datetime mask of \"{name}\" sets min/max without a pattern - the bounds apply to the pattern's date parts, so without one they do nothing."
        minMaxWithoutPattern: "Mask la datetime nan \"{non}\" kouche min / max san yo pa yon modèl - limit yo aplike nan pati dat modèl la, se konsa san yo pa fè anyen.",
        // [Auto-translated] "The {maskType} mask of \"{name}\" allows at least {min} and at most {max} - no value satisfies it."
        minAboveMax: "Mask {maskType} nan \"{non}\" pèmèt omwen {min} ak maksimòm {max} - pa gen valè satisfè li."
      },
      "page/empty": {
        // [Auto-translated] "The dynamic panel \"{name}\" has an empty template - its panels have nothing to render."
        emptyTemplate: "Panèl dinamik la \"{non}\" gen yon modèl vid - panno li yo pa gen anyen rann.",
        // [Auto-translated] "The {kindText} \"{name}\" has no elements."
        noElements: "{kindText} \"{non}\" pa gen okenn eleman.",
        // [Auto-translated] "The {kindText} \"{name}\" has no elements that can ever render - every element is hidden, guarded by a condition that never holds, or empty."
        noRenderableElements: "{kindText} \"{non}\" pa gen okenn eleman ki ka janm rann - chak eleman kache, veye pa yon kondisyon ki pa janm kenbe, oswa vid.",
        // [Auto-translated] "The detail elements of \"{name}\" are never shown: its detailPanelMode is \"none\", which is the default."
        detailElementsHidden: "Eleman detay yo nan \"{non}\" yo pa janm montre: detailPanelMode li yo se \"okenn\", ki se default la."
      }
    },
    // Clauses appended to a base message, in this order
    suffixes: {
      // [Auto-translated] "Position: {0}."
      atPosition: "Pozisyon: {0}", // {0} character offset
      // [Auto-translated] "It was built from the legacy name, operator and value properties of the trigger."
      fromLegacyTrigger: "Li te bati soti nan non an eritaj, operatè ak pwopriyete valè nan deklanche la.",
      // [Auto-translated] "Inside: {0}."
      inScope: "Andedan: {0}.", // {0} name of the namespace
      // [Auto-translated] "Did you mean \"{0}\"?"
      didYouMean: "Eske ou vle di \"{0}\"?",
      // [Auto-translated] "If it is a custom component, pass its definition to the linter to enable full analysis."
      customComponentHint: "Si li se yon eleman koutim, pase definisyon li yo nan linter la pou pèmèt analiz konplè.",
      // [Auto-translated] "Register the function before linting, or list it in the linter options."
      registerFunctionHint: "Enskri fonksyon an anvan linting, oswa lis li nan opsyon linter yo.",
      // [Auto-translated] "A misspelled type is silently dropped at run time, and a custom trigger is not covered by the target and cycle checks."
      triggerTypeDroppedHint: "Yon kalite mal ekri an silans tonbe nan kouri tan, ak yon deklanche koutim pa kouvri pa sib la ak chèk sik.",
      // [Auto-translated] "If it is a variable set at run time, list it in the linter options."
      knownVariablesHint: "Si li se yon varyab mete nan kouri tan, lis li nan opsyon linter yo.",
      // [Auto-translated] "The loop may be unreachable if the trigger conditions never hold together - verify the expressions."
      loopMayBeUnreachable: "Loop la ka rive jwenn si kondisyon deklanche yo pa janm kenbe ansanm - verifye ekspresyon yo.",
      // [Auto-translated] "A defaultValueExpression applies only until its question is answered."
      defaultValueExpressionNote: "Yon defaultValueExpression aplike sèlman jiskaske kesyon li yo reponn.",
      // [Auto-translated] "In expression: {0}"
      inExpression: "Nan ekspresyon: {0}", // {0} the expression the defect was found in
      // [Auto-translated] "Referenced in bindings."
      inBindings: "Referansye nan lyazon.",
      // [Auto-translated] "Referenced in the choicesByUrl {0}."
      inChoicesByUrl: "Referenced nan choicesByUrl {0}.", // {0} the url or the path property
      // [Auto-translated] "Referenced in the \"{0}\" text."
      inText: "Refere nan tèks la \"{0}\".", // {0} the localizable property the text belongs to
      // [Auto-translated] "{0}() reads that name from every entry of {1} \"{2}\"."
      functionArgInContainer: "{0} () li non sa a nan chak antre nan {1} \"{2}\".",
      // [Auto-translated] "The {0}() argument names no question, panel or page."
      functionArgStandalone: "Agiman {0}() pa nonmen okenn kesyon, panèl oswa paj.",
      // [Auto-translated] "The deserializer drops a key it does not know."
      deserializerDropsKey: "Deserializer a lage yon kle li pa konnen",
      // [Auto-translated] "The deserializer drops a validator it cannot resolve, so nothing validates."
      validatorDroppedHint: "Deserializer a lage yon validateur li pa ka rezoud, kidonk pa gen anyen valide.",
      // [Auto-translated] "The inputType is \"{0}\"."
      validatorInputType: "A inputType se \"{0}\".",
      // [Auto-translated] "It is the data key of \"{0}\"."
      dataKeyOwner: "Li se kle a done nan \"{0}\"." // {0} the element that answers under it
    },
    // The facts a contradiction rests on. {ref} is a reference as an expression writes it,
    facts: {
      // [Auto-translated] ", "
      separator: ",",
      // [Auto-translated] " and "
      and: "ak",
      // [Auto-translated] "{ref} is always {value}"
      constant: "{ref} se toujou {valè}",
      // [Auto-translated] "{ref} is {bounds}"
      range: "{ref} is {bounds}",
      // [Auto-translated] "at least {0}"
      atLeast: "omwen {0}",
      // [Auto-translated] "at most {0}"
      atMost: "nan pifò {0}",
      conflict: {
        // [Auto-translated] "{ref} cannot be both {values}"
        equalValues: "{ref} pa ka tou de {valè}",
        // [Auto-translated] "{ref} cannot be {value} and not be it"
        equalAndNotEqual: "{ref} pa ka {valè} epi yo pa dwe li",
        // [Auto-translated] "{ref} cannot be empty and be {value}"
        emptyAndValue: "{ref} pa ka vid epi yo dwe {valè}",
        // [Auto-translated] "{ref} cannot be empty and not empty"
        emptyAndNotEmpty: "{ref} pa ka vid epi yo pa vid",
        // [Auto-translated] "{ref} cannot be above {min} and below {max}"
        impossibleBounds: "{ref} pa ka pi wo a {min} ak anba {max}",
        // [Auto-translated] "{ref} is asked to be one of no value at all"
        emptySet: "{ref} yo mande yo dwe youn ki pa gen okenn valè nan tout"
      }
    },
    // Scope hints of reference/unknown. {0} is the expression variable the hint is about.
    hints: {
      // [Auto-translated] "\"{0}.\" references are only available inside a matrix cell or a matrix detail panel."
      rowScopePrefix: "\"{0}.\" Referans yo disponib sèlman andedan yon selil matris oswa yon panèl detay matris.",
      // [Auto-translated] "\"{0}\" is only available inside a matrix cell or a matrix detail panel."
      rowScopeStandalone: "\"{0}\" se sèlman ki disponib andedan yon selil matris oswa yon panèl detay matris.",
      // [Auto-translated] "\"{0}.\" references are only available inside a dynamic panel or a panel container."
      panelScopePrefix: "\"{0}.\" Referans yo disponib sèlman andedan yon panèl dinamik oswa yon veso panèl.",
      // [Auto-translated] "\"{0}.\" references are only available inside a dynamic panel."
      panelSiblingPrefix: "\"{0}.\" Referans yo disponib sèlman andedan yon panèl dinamik.",
      // [Auto-translated] "\"{0}\" is only available inside a dynamic panel."
      panelStandalone: "\"{0}\" se sèlman ki disponib andedan yon panèl dinamik.",
      // [Auto-translated] "\"{0}\" is only available inside choice, row and column conditions."
      itemScope: "\"{0}\" se sèlman ki disponib andedan chwa, ranje ak kolòn kondisyon.",
      // [Auto-translated] "\"{0}.\" references are only available inside a composite question."
      compositeScopePrefix: "\"{0}.\" Referans yo disponib sèlman andedan yon kesyon konpoze.",
      // [Auto-translated] "\"{0}\" is not available inside an inArray filter, which runs against the item and then the survey."
      inArrayFilterScope: "\"{0}\" pa disponib andedan yon filtre inArray ki kouri kont atik la ak Lè sa a, sondaj la.",
      // [Auto-translated] "\"{0}\" is a column of this matrix - reference it with the row prefix."
      matrixColumn: "\"{0}\" se yon kolòn nan matris sa a - referans li ak ranje prefiks la.",
      // [Auto-translated] "\"{0}\" is a question of this dynamic panel - reference it with the panel prefix."
      panelQuestion: "\"{0}\" se yon kesyon nan panèl dinamik sa a - referans li ak prefiks panèl la."
    },
    // Prose the linter reports as a "suggestion" instead of an identifier
    suggestions: {
      // [Auto-translated] "Set inputType: \"number\" on \"{0}\" if it collects numbers."
      setNumberInputType: "Mete inputType: \"nimewo\" sou \"{0}\" si li kolekte nimewo.",
      // [Auto-translated] "Use \"contains\" or \"anyof\" for multi-select values."
      useContainsOrAnyof: "Sèvi ak \"gen ladan\" oswa \"nenpòt de\" pou valè milti-chwazi"
    },
    // Terms the linter splices into a message as a raw code identifier
    terms: {
      containerKind: {
        // [Auto-translated] "page"
        page: "paj",
        // [Auto-translated] "panel"
        panel: "panèl"
      },
      // which of the three name properties shadows a built-in variable
      nameKind: {
        // [Auto-translated] "name"
        name: "fe-apel",
        // [Auto-translated] "valueName"
        valueName: "valèNon",
        // [Auto-translated] "name"
        calculatedValue: "fe-apel"
      },
      // the owner of a shadowed name, when the finding carries no element type
      nameOwner: {
        // [Auto-translated] "calculated value"
        calculatedValue: "Valè kalkile",
        // [Auto-translated] "element"
        default: "eleman"
      },
      // the owner of a property, when the JSON gives it no name of its own
      owner: {
        // [Auto-translated] "the survey"
        survey: "Sondaj la",
        // [Auto-translated] "the {0}"
        className: "{0}"
      },
      specialItem: {
        // [Auto-translated] "Other"
        other: "Lòt",
        // [Auto-translated] "None"
        none: "Pa gen yonn",
        // [Auto-translated] "Refuse to answer"
        refuse: "Refize reponn",
        // [Auto-translated] "Don't know"
        dontknow: "Pa konnen"
      },
      deadValidatorEffect: {
        // [Auto-translated] "never fires"
        neverFires: "Pa janm tire",
        // [Auto-translated] "rejects every answer"
        rejectsEveryAnswer: "rejte tout repons",
        // [Auto-translated] "cannot validate"
        default: "pa ka valide"
      },
      // what the answer's shape does to the validator
      deadValidatorCause: {
        // [Auto-translated] "the question holds no answer to validate"
        noAnswer: "Kesyon an pa gen okenn repons pou valide",
        // [Auto-translated] "a length is read off a text value, and this answer has none"
        textLength: "Yon longè li sou yon valè tèks e repons sa a pa gen okenn",
        // [Auto-translated] "the answer is not a number and never can be"
        notANumber: "Repons lan se pa yon nimewo epi pa janm ka",
        // [Auto-translated] "a number never matches an e-mail address"
        numberVsEmail: "Yon nimewo pa janm matche ak yon adrès imèl",
        // [Auto-translated] "the answer is not a list of values"
        notAList: "Repons lan se pa yon lis valè",
        // [Auto-translated] "the answer is not a value it can check"
        default: "Repons lan se pa yon valè li ka tcheke"
      },
      valueShape: {
        // [Auto-translated] "an array"
        array: "yon etalaj",
        // [Auto-translated] "an object"
        object: "yon objè"
      },
      dropdownRowSharer: {
        // [Auto-translated] "a row of matrix"
        matrix: "yon ranje nan matris",
        // [Auto-translated] "an item of multipletext"
        multipletext: "Yon atik nan Multipletext",
        // [Auto-translated] "a row or item of a question"
        default: "yon ranje oswa atik nan yon kesyon"
      },
      sharedValueShape: {
        // [Auto-translated] "an array of objects"
        records: "yon etalaj de objè",
        // [Auto-translated] "an object"
        object: "yon objè",
        // [Auto-translated] "a plain value"
        plain: "yon valè plenn",
        // [Auto-translated] "a value"
        default: "yon valè"
      },
      // the shapes the two ends of a copyvalue trigger hold
      copyShape: {
        // [Auto-translated] "an array of selected values"
        array: "Etalaj de valè chwazi",
        // [Auto-translated] "a single value"
        scalar: "yon sèl valè",
        // [Auto-translated] "a value"
        default: "yon valè"
      },
      // whether a row/panel count falls below its minimum or above its maximum
      countDirection: {
        // [Auto-translated] "below"
        below: "Anba",
        // [Auto-translated] "above"
        above: "An ro"
      },
      // the verb of element/never-visible, by the number of questions the condition reads
      deadValueClause: {
        // [Auto-translated] "is never visible and never receives a value"
        one: "pa janm vizib epi pa janm resevwa yon valè",
        // [Auto-translated] "are never visible and never receive a value"
        many: "yo pa janm vizib epi yo pa janm resevwa yon valè"
      },
      targetKind: {
        // [Auto-translated] "question"
        question: "Kesyon",
        // [Auto-translated] "question or variable"
        questionvalue: "kesyon oswa varyab",
        // [Auto-translated] "page"
        page: "paj"
      },
      triggerVerb: {
        // [Auto-translated] "reads"
        fromName: "li",
        // [Auto-translated] "navigates to"
        gotoName: "navige nan",
        // [Auto-translated] "sets"
        default: "Ansanm"
      },
      // no "operator" table on purpose: an operator stays the identifier the JSON spells,
      sourceField: {
        // [Auto-translated] "template question"
        paneldynamic: "Kesyon modèl",
        // [Auto-translated] "column"
        default: "kolòn"
      },
      // the noun for the container level an unknown trigger-target segment belongs to
      segmentNoun: {
        // [Auto-translated] "template question"
        paneldynamic: "Kesyon modèl",
        // [Auto-translated] "column"
        matrixdynamic: "kolòn",
        // [Auto-translated] "item"
        multipletext: "Atik",
        // [Auto-translated] "row"
        matrix: "Ranje",
        // [Auto-translated] "row"
        matrixdropdownRow: "Ranje",
        // [Auto-translated] "column"
        matrixdropdownColumn: "kolòn",
        // [Auto-translated] "field"
        default: "jaden"
      }
    }
  },
  // Localized default JSON for new questions (see settings.toolbox.defaultJSON)
  defaultJson: {
    choices: [
      {
        value: "item1",
        // "Item 1"
        text: "Atik1"
      },
      {
        value: "item2",
        // "Item 2"
        text: "Atik2"
      },
      {
        value: "item3",
        // "Item 3"
        text: "Atik3"
      }
    ],
    columns: [
      {
        value: "column1",
        // "Column 1"
        text: "Kolòn 1"
      },
      {
        value: "column2",
        // "Column 2"
        text: "Kolòn 2"
      },
      {
        value: "column3",
        // "Column 3"
        text: "Kolòn 3"
      }
    ],
    rows: [
      {
        value: "row1",
        // "Row 1"
        text: "Ranje 1"
      },
      {
        value: "row2",
        // "Row 2"
        text: "Ranje 2"
      }
    ],
    matrixColumns: [
      {
        name: "column1",
        // "Column 1"
        title: "Kolòn 1"
      },
      {
        name: "column2",
        // "Column 2"
        title: "Kolòn 2"
      },
      {
        name: "column3",
        // "Column 3"
        title: "Kolòn 3"
      }
    ]
  },
  expressionFunctions: {
    age: {
      // [Auto-translated] "Calculates the number of full years since a birth date."
      description: "Kalkile kantite ane konplè depi dat nesans.",
      params: {
        // [Auto-translated] "The date of birth, usually read from a question such as {birthdate}."
        birthdate: "Dat nesans lan, anjeneral li soti nan yon kesyon tankou {dat nesans}."
      }
    },
    avg: {
      // [Auto-translated] "Calculates the average of numbers provided individually or in arrays."
      description: "Kalkile mwayèn nimewo yo bay youn pa youn oswa nan tab.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to average."
        values: "Nimewo endividyèl oswa tablo nimewo pou mwayèn."
      }
    },
    avgInArray: {
      // [Auto-translated] "Calculates the average of the numbers from a specified data field in a collection of items."
      description: "Kalkile mwayèn nimewo yo soti nan yon chan done espesifye nan yon koleksyon atik.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "Koleksyon atik pou li, tankou yon repons Multi-Select Matrix, Dynamic Matrix, oswa Dynamic Panel ki refere kòm '{orders}'.",
        // [Auto-translated] "The quoted name of the data field to average, such as a matrix column or panel question named `'quantity'`."
        valueField: "Non chan done a ki site pou mwayèn, tankou yon kolòn matris oswa kesyon panèl ki rele ''quantity''.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`."
        filter: "Yon ekspresyon ki chwazi atik yo selon valè chan yo, tankou '{price} > 0'."
      }
    },
    count: {
      // [Auto-translated] "Counts individual values and array items together, including items in nested arrays. Skips `null` and `undefined`."
      description: "Konte valè endividyèl ak atik tablo ansanm, enkli atik nan tablo anndan yo. Sote 'null' ak 'undefined'.",
      params: {
        // [Auto-translated] "Individual values or arrays of values to count."
        values: "Valè endividyèl oswa tablo valè pou konte."
      }
    },
    countInArray: {
      // [Auto-translated] "Counts how many items have a nonempty value in the specified data field."
      description: "Konte konbyen atik ki gen yon valè ki pa vid nan chan done espesifye a.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "Koleksyon atik pou li, tankou yon repons Multi-Select Matrix, Dynamic Matrix, oswa Dynamic Panel ki refere kòm '{orders}'.",
        // [Auto-translated] "The quoted name of the data field to check for a value, such as a matrix column or panel question named `'quantity'`."
        valueField: "Non chan done a site pou verifye yon valè, tankou yon kolòn matris oswa kesyon panèl ki rele ''quantity''.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`."
        filter: "Yon ekspresyon ki chwazi atik yo selon valè chan yo, tankou '{price} > 0'."
      }
    },
    currentDate: {
      // [Auto-translated] "Returns the current date and time."
      description: "Retounen dat ak lè aktyèl la."
    },
    currentYear: {
      // [Auto-translated] "Obsolete. Use the year() function instead."
      description: "Demode. Sèvi ak fonksyon year() pito."
    },
    dateAdd: {
      // [Auto-translated] "Shifts a date by a given number of time units."
      description: "Chanje yon dat pa yon kantite inite tan bay.",
      params: {
        // [Auto-translated] "The date to shift."
        date: "Dat pou chanje.",
        // [Auto-translated] "Number of units to add. Use a negative number to subtract."
        numberToAdd: "Kantite inite pou ajoute. Itilize yon nimewo negatif pou soustra.",
        // [Auto-translated] "Unit to add or subtract. Use 'days' (default), 'hours', 'minutes', 'seconds', 'months', or 'years'."
        interval: "Inite pou ajoute oswa soustra. Itilize 'jou' (default), 'èdtan', 'minit', 'segonn', 'mwa', oswa 'ane'."
      }
    },
    dateDiff: {
      // [Auto-translated] "Measures the difference between two dates in the requested unit."
      description: "Mezire diferans ki genyen ant de dat nan inite mande a.",
      params: {
        // [Auto-translated] "The start date for the comparison."
        fromDate: "Dat kòmansman konparezon an.",
        // [Auto-translated] "The end date for the comparison."
        toDate: "Dat fen konparezon an.",
        // [Auto-translated] "Unit of the result. Use 'days' (default), 'hours', 'minutes', 'seconds', 'months', or 'years'."
        interval: "Inite rezilta a. Itilize 'jou' (default), 'èdtan', 'minit', 'segonn', 'mwa', oswa 'ane'."
      }
    },
    day: {
      // [Auto-translated] "Extracts the day of the month from a date as a number from 1 to 31."
      description: "Ekstrè jou mwa a nan yon dat kòm yon nimewo soti nan 1 rive 31.",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "Yon valè dat, tankou {startDate}. Sèvi ak dat jodi a si li te omèt oswa vid."
      }
    },
    diffDays: {
      // [Auto-translated] "Obsolete. Use the diffDays() function instead."
      description: "Demode. Sèvi ak fonksyon diffDays() pito."
    },
    displayValue: {
      // [Auto-translated] "Looks up the display text for a question's answer."
      description: "Li chèche tèks ekspozisyon an pou jwenn repons yon kesyon.",
      params: {
        // [Auto-translated] "The quoted name of the question, such as 'q1'."
        questionName: "Non kesyon an site, tankou 'q1'.",
        // [Auto-translated] "The answer to look up, such as a choice's stored value. Uses the current answer if omitted or empty."
        value: "Repons pou chèche, tankou valè ki estoke yon chwa. Itilize repons aktyèl la si li te omèt oswa vid."
      }
    },
    getComment: {
      // [Auto-translated] "Returns the comment a respondent entered for a question: the one of a given choice, or of the 'Other' item and the question comment."
      description: "Retounen kòmantè yon repondan te antre pou yon kesyon: sa ki gen yon chwa, oswa atik 'Lòt' la ak kòmantè kesyon an.",
      params: {
        // [Auto-translated] "Quoted: 'q1'"
        questionName: "Sitou: 'q1'"
      }
    },
    getDate: {
      // [Auto-translated] "Converts a value to a JavaScript Date."
      description: "Konvèti yon valè an yon Dat JavaScript.",
      params: {
        // [Auto-translated] "A date question's answer or a date string, such as '2026-01-15'."
        value: "Repons yon kesyon dat oswa yon chèn dat, tankou '2026-01-15'."
      }
    },
    getYear: {
      // [Auto-translated] "Obsolete. Use the year() function instead."
      description: "Demode. Sèvi ak fonksyon year() pito."
    },
    hasValue: {
      // [Auto-translated] "Returns true when the survey data holds the key, even when its value is empty (\"\", null, {} or []), and false when the key is missing."
      description: "Retounen vre lè done sondaj la kenbe kle a, menm lè valè li vid (\"\", null, {} oswa []), epi fo lè kle a manke.",
      params: {
        // [Auto-translated] "A value name or a path, quoted: 'q1', 'panel.q1', 'matrix.row1.col1'"
        name: "Yon non valè oswa yon chemen, site: 'q1', 'panel.q1', 'matrix.row1.col1'"
      }
    },
    iif: {
      // [Auto-translated] "Chooses between two values based on a condition."
      description: "Chwazi ant de valè selon yon kondisyon.",
      params: {
        // [Auto-translated] "An expression that determines which value to return."
        condition: "Yon ekspresyon ki detèmine ki valè pou retounen.",
        // [Auto-translated] "The result when the condition is truthy."
        valueIfTrue: "Rezilta a se lè kondisyon an se verite.",
        // [Auto-translated] "The result when the condition is falsy."
        valueIfFalse: "Rezilta a lè kondisyon an fo."
      }
    },
    isContainerReady: {
      // [Auto-translated] "Returns true if every question in the specified page or panel passes validation."
      description: "Retounen vre si chak kesyon nan paj oswa panèl espesifye a pase validasyon.",
      params: {
        // [Auto-translated] "The quoted name of the page or panel to validate, such as 'page1'."
        nameOfPanelOrPage: "Non paj oswa panèl ki site a, tankou 'page1'."
      }
    },
    isDisplayMode: {
      // [Auto-translated] "Returns true when the survey is in read-only display mode or preview mode."
      description: "Retounen vre lè sondaj la nan mòd ekspozisyon sèlman lekti oswa mòd previzyon."
    },
    max: {
      // [Auto-translated] "Finds the largest number among individual arguments and array items."
      description: "Jwenn pi gwo kantite nan mitan agiman endividyèl ak atik tablo yo.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to compare."
        values: "Nimewo endividyèl oswa seri nimewo pou konpare."
      }
    },
    maxInArray: {
      // [Auto-translated] "Finds the largest number in a data field. Returns that number or a value from another field in the same item."
      description: "Jwenn nimewo ki pi gwo nan yon chan done. Retounen nimewo sa a oswa yon valè ki soti nan yon lòt chan nan menm atik la.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "Koleksyon atik pou li, tankou yon repons Multi-Select Matrix, Dynamic Matrix, oswa Dynamic Panel ki refere kòm '{orders}'.",
        // [Auto-translated] "The quoted name of the data field to compare, such as a matrix column or panel question named `'price'`."
        valueField: "Non chan done a site pou konpare, tankou yon kolòn matris oswa yon kesyon panèl ki rele ''pri''.",
        // [Auto-translated] "A quoted data field name or a filter expression. If you pass a field name, the result comes from the item with the largest number."
        returnFieldOrFilter: "Yon non chan done ak sitasyon oswa yon ekspresyon filtè. Si ou pase yon non chan, rezilta a soti nan atik ki gen pi gwo nimewo a.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`. Use this parameter when `returnFieldOrFilter` specifies a data field."
        filter: "Yon ekspresyon ki chwazi atik selon valè chan yo, tankou '{price} > 0'. Sèvi ak paramèt sa a lè 'returnFieldOrFilter' presize yon chan done."
      }
    },
    min: {
      // [Auto-translated] "Finds the smallest number among individual arguments and array items."
      description: "Jwenn pi piti kantite nan agiman endividyèl ak atik tablo yo.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to compare."
        values: "Nimewo endividyèl oswa seri nimewo pou konpare."
      }
    },
    minInArray: {
      // [Auto-translated] "Finds the smallest number in a data field. Returns that number or a value from another field in the same item."
      description: "Jwenn nimewo ki pi piti nan yon chan done. Retounen nimewo sa a oswa yon valè ki soti nan yon lòt chan nan menm atik la.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "Koleksyon atik pou li, tankou yon repons Multi-Select Matrix, Dynamic Matrix, oswa Dynamic Panel ki refere kòm '{orders}'.",
        // [Auto-translated] "The quoted name of the data field to compare, such as a matrix column or panel question named `'price'`."
        valueField: "Non chan done a site pou konpare, tankou yon kolòn matris oswa yon kesyon panèl ki rele ''pri''.",
        // [Auto-translated] "A quoted data field name or a filter expression. If you pass a field name, the result comes from the item with the smallest number."
        returnFieldOrFilter: "Yon non chan done sitasyon oswa yon ekspresyon filtè. Si ou pase yon non chan, rezilta a soti nan atik ki gen nimewo ki pi piti a.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`. Use this parameter when `returnFieldOrFilter` specifies a data field."
        filter: "Yon ekspresyon ki chwazi atik selon valè chan yo, tankou '{price} > 0'. Sèvi ak paramèt sa a lè 'returnFieldOrFilter' presize yon chan done."
      }
    },
    month: {
      // [Auto-translated] "Extracts the month from a date as a number from 1 (January) to 12 (December)."
      description: "Ekstrè mwa a soti nan yon dat kòm yon nimewo soti 1 (janvye) rive 12 (desanm).",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "Yon valè dat, tankou {startDate}. Sèvi ak dat jodi a si li te omèt oswa vid."
      }
    },
    propertyValue: {
      // [Auto-translated] "Obsolete. Use a property reference such as `{$q1.visible}` instead."
      description: "Demode. Itilize yon referans pwopriyete tankou '$q 1.visible}' pito.",
      params: {
        // [Auto-translated] "The quoted name of the question, such as 'q1'."
        questionName: "Non kesyon an site, tankou 'q1'.",
        // [Auto-translated] "The quoted name of the property to read, such as 'visible'."
        propertyName: "Non pwopriyete a site a, tankou 'vizib'."
      }
    },
    round: {
      // [Auto-translated] "Rounds a number to the nearest value at the specified precision."
      description: "Awondi yon nimewo nan valè ki pi pre a nan presizyon espesifye a.",
      params: {
        // [Auto-translated] "The number to round."
        num: "Nimewo pou wonn.",
        // [Auto-translated] "Number of decimal places. Defaults to 0 for rounding to a whole number."
        precision: "Kantite desimal yo. Default a 0 pou awondi nan yon nimewo antye."
      }
    },
    substring: {
      // [Auto-translated] "Extracts a portion of text using zero-based character positions."
      description: "Ekstrè yon pati tèks lè l sèvi avèk pozisyon karaktè ki baze sou zewo.",
      params: {
        // [Auto-translated] "The text to extract from. Numbers are converted to strings before characters are extracted."
        text: "Tèks pou ekstrè ladan l. Nimewo yo konvèti an chèn anvan yo ekstrè karaktè yo.",
        // [Auto-translated] "Zero-based position of the first character to include."
        start: "Pozisyon zewo pou premye karaktè ki enkli a.",
        // [Auto-translated] "Zero-based position of the first character to leave out. Defaults to the end of the text."
        end: "Pozisyon zewo pou premye karaktè pou kite deyò. Default nan fen tèks la."
      }
    },
    sum: {
      // [Auto-translated] "Adds numbers from individual arguments and arrays, including nested arrays."
      description: "Ajoute nimewo ki soti nan agiman endividyèl ak tablo, enkli tablo anndan yo.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to add."
        values: "Nimewo endividyèl oswa tablo nimewo pou ajoute."
      }
    },
    sumInArray: {
      // [Auto-translated] "Adds the numbers from a specified data field in a collection of items."
      description: "Ajoute nimewo ki soti nan yon chan done espesifye nan yon koleksyon atik.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "Koleksyon atik pou li, tankou yon repons Multi-Select Matrix, Dynamic Matrix, oswa Dynamic Panel ki refere kòm '{orders}'.",
        // [Auto-translated] "The quoted name of the data field to sum, such as a matrix column or panel question named `'total'`."
        dataFieldName: "Non chan done a site pou sòm, tankou yon kolòn matris oswa kesyon panèl ki rele 'total''.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`."
        filter: "Yon ekspresyon ki chwazi atik yo selon valè chan yo, tankou '{price} > 0'."
      }
    },
    today: {
      // [Auto-translated] "Returns today's date with the time set to `00:00:00.000`. You can add or subtract days."
      description: "Retounen dat jodi a ak lè a fikse sou '00:00:00.000'. Ou ka ajoute oswa retire jou.",
      params: {
        // [Auto-translated] "Days to shift from today. Defaults to 0. Use -1 for yesterday."
        daysToAdd: "Jou pou chanje soti jodi a. Default a 0. Itilize -1 pou yè."
      }
    },
    trunc: {
      // [Auto-translated] "Discards digits beyond the specified number of decimal places."
      description: "Li jete chif ki depase kantite desimal espesifye a.",
      params: {
        // [Auto-translated] "The number to truncate."
        num: "Nimewo pou koupe a.",
        // [Auto-translated] "Number of decimal places to keep. Defaults to 0 to keep only the integer part."
        precision: "Kantite desimal pou kenbe. Default sou 0 pou kenbe sèlman pati antye a."
      }
    },
    weekday: {
      // [Auto-translated] "Extracts the day of the week from a date as a number from 0 (Sunday) to 6 (Saturday)."
      description: "Ekstrè jou semèn nan soti nan yon dat kòm yon nimewo soti 0 (Dimanch) rive 6 (Samdi).",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "Yon valè dat, tankou {startDate}. Sèvi ak dat jodi a si li te omèt oswa vid."
      }
    },
    year: {
      // [Auto-translated] "Extracts the calendar year from a date."
      description: "Ekstrè ane kalandriye a nan yon dat.",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "Yon valè dat, tankou {startDate}. Sèvi ak dat jodi a si li te omèt oswa vid."
      }
    }
  }
};

// Uncomment the line below if you create a custom dictionary.
// Replace "en" with a custom locale code (for example, "fr" or "de"),
// Replace `enStrings` with the name of the variable that contains the custom dictionary.
setupLocale({ localeCode: "ht", strings: htStrings });