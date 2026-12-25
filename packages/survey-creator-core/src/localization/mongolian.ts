import { setupLocale } from "survey-creator-core";

export var mnStrings = {
  // survey templates
  survey: {
    // "Duplicate"
    duplicate: "Хуулбарлах"
  },
  // Creator tabs
  tabs: {
    // "Preview"
    preview: "Урьдчилан харах",
    // "Themes"
    theme: "Сэдвүүд",
    // "Translations"
    translation: "Орчуулга",
    // "Designer"
    designer: "Удирдлага",
    // "JSON Editor"
    json: "JSON засварлагч",
    // "Logic"
    logic: "Логик"
  },
  // Question types
  qt: {
    // "Default"
    default: "Нэг сонголттой",
    // "Checkboxes"
    checkbox: "Олон сонголттой",
    // "Long Text"
    comment: "Нээлттэй",
    // [Auto-translated] "Rich Text"
    richtext: "Баялаг текст",
    // "Image Picker"
    imagepicker: "Зураг сонгох",
    // "Ranking"
    ranking: "Дэс дараалалд оруулах",
    // "Image"
    image: "Зураг",
    // "Dropdown"
    dropdown: "Сонголттой асуумж",
    // "Multi-Select Dropdown"
    tagbox: "Tag Box",
    // "File Upload"
    file: "Файл",
    // [Auto-translated] "HTML"
    html: "HTML",
    // "Single-Select Matrix"
    matrix: "Нэг сонголттот матриц",
    // "Multi-Select Matrix"
    matrixdropdown: "Олон сонголтот матриц",
    // "Dynamic Matrix"
    matrixdynamic: "Динамик матриц",
    // "Multiple Textboxes"
    multipletext: "Олон бичилт",
    // "Panel"
    panel: "Панел",
    // "Dynamic Panel"
    paneldynamic: "Динамик панел",
    // "Radio Button Group"
    radiogroup: "Radiogroup",
    // "Rating Scale"
    rating: "Үнэлэх",
    // [Auto-translated] "Slider"
    slider: "Слайдер",
    // "Single-Line Input"
    text: "Богино хариулттай ",
    // "Yes/No (Boolean)"
    boolean: "Тийм/Үгүй",
    // "Expression (read-only)"
    expression: "Илэрхийлэл (зөвхөн унших)",
    // "Signature"
    signaturepad: "Гарын үсэг",
    // [Auto-translated] "Filter"
    filter: "Шүүлтүүр",
    // "Button Group"
    buttongroup: "Багц товч"
  },
  toolboxCategories: {
    // "General"
    general: "Ерөнхий",
    // "Choice Questions"
    choice: "Сонголттой асуултууд",
    // "Text Input Questions"
    text: "Хариулт бичих асуултууд",
    // "Containers"
    containers: "Сав",
    // "Matrix Questions"
    matrix: "Матрицан асуултууд",
    // "Misc"
    misc: "Бусад"
  },
  // Strings in SurveyJS Creator
  ed: {
    // "Default ({0})"
    defaultLocale: "Үндсэн ({0})",
    // "Settings"
    settings: "Тохиргоо",
    // "Open settings"
    settingsTooltip: "Тохиргоог нээх",
    // "Survey Settings"
    surveySettings: "Санал асуулгын тохиргоо",
    // "Survey settings"
    surveySettingsTooltip: "Судалгааны тохиргоо",
    // [Auto-translated] "Theme Settings"
    themeSettings: "Сэдвийн тохиргоо",
    // [Auto-translated] "Theme settings"
    themeSettingsTooltip: "Сэдвийн тохиргоо",
    // [Auto-translated] "Creator Settings"
    creatorSettingTitle: "Зохион бүтээгчийн тохиргуулууд",
    // "Show Panel"
    showPanel: "Панел харуулах",
    // "Hide Panel"
    hidePanel: "Панел нуух",
    // "Select previous"
    prevSelected: "Өмнөхийг сонгох",
    // "Select next"
    nextSelected: "Дараагийнхыг сонгох",
    // [Auto-translated] "Focus previous"
    prevFocus: "Өмнөх анхаарлаа төвлөрүүлэх",
    // [Auto-translated] "Focus next"
    nextFocus: "Дараа нь анхаарлаа төвлөрүүл",
    // "Survey"
    surveyTypeName: "Санал асуулга",
    // "Page"
    pageTypeName: "Хуудас",
    // "page"
    newPageName: "Хуудас",
    // "question"
    newQuestionName: "Асуулт",
    // "panel"
    newPanelName: "Панелийн нэр",
    // "Preview Survey Again"
    testSurveyAgain: "Санал асуулгыг дахин урьдчилан харах",
    // [Auto-translated] "You had to navigate to"
    navigateToMsg: "Чи чиглүүлэх ёстой байсан",
    // "Save Survey"
    saveSurvey: "Санал асуулга хадгалах",
    // "Save Survey"
    saveSurveyTooltip: "Санал асуулга хадгалах",
    // [Auto-translated] "Save Theme"
    saveTheme: "Сэдэв хадгалах",
    // [Auto-translated] "Save Theme"
    saveThemeTooltip: "Сэдэв хадгалах",
    // "Hide errors"
    jsonHideErrors: "Алдааг нуух",
    // "Show errors"
    jsonShowErrors: "Алдааг харуулах",
    // [Auto-translated] "Fix error"
    jsonFixError: "Засах алдаа",
    // [Auto-translated] "The survey JSON must be an object."
    jsonRootNotObject: "Судалгааны JSON нь объект байх ёстой.",
    // "Undo"
    undo: "Буцаах",
    // "Redo"
    redo: "Дахих",
    // [Auto-translated] "Expand"
    expandTooltip: "Өргөтгөх",
    // [Auto-translated] "Collapse"
    collapseTooltip: "Нуралт",
    // "Expand All"
    expandAllTooltip: "Бүх хүрээгээ тэлнэ",
    // "Collapse All"
    collapseAllTooltip: "Бүх нуралт",
    // [Auto-translated] "Zoom In"
    zoomInTooltip: "Томруулах",
    // [Auto-translated] "Zoom to 100%"
    zoom100Tooltip: "100% хүртэл томруулах",
    // [Auto-translated] "Zoom Out"
    zoomOutTooltip: "Томруулах",
    // [Auto-translated] "Lock expand/collapse state for questions"
    lockQuestionsTooltip: "Асуултын үед lock/expand/collapse state",
    // "Show more"
    showMoreChoices: "Дэлгэрэнгүй харуулах",
    // "Show less"
    showLessChoices: "Бага мэдээлэл харуулах",
    // [Auto-translated] "Unknown function: \"{0}\"."
    expressionUnknownFunction: "Тодорхойгүй үүрэг: \"{0}\".",
    // [Auto-translated] "Unknown functions: \"{0}\"."
    expressionUnknownFunctions: "Тодорхойгүй үүргүүд: \"{0}\".",
    // [Auto-translated] "Unknown variable: \"{0}\"."
    expressionUnknownVariable: "Тодорхойгүй хувьсагч: \"{0}\".",
    // [Auto-translated] "Unknown variables: \"{0}\"."
    expressionUnknownVariables: "Тодорхойгүй хувьсагч: \"{0}\".",
    // [Auto-translated] "Syntax error."
    expressionSyntaxError: "Синтаксын алдаа.",
    // [Auto-translated] "Semantic error."
    expressionSemanticsError: "Семантик алдаа.",
    // [Auto-translated] "Did you mean {0}?"
    expressionDidYouMean: "Чи {0} гэсэн үг үү?",
    // [Auto-translated] "Insert question or variable"
    expressionInsertVariable: "Асуулт эсвэл хувьсагч оруулах",
    // [Auto-translated] "Insert function"
    expressionInsertFunction: "Оруулах функц",
    // [Auto-translated] "Type to search..."
    expressionPickerSearchPlaceholder: "Хайлт хийхийн тулд бичнэ үү...",
    // [Auto-translated] "Suggestions"
    expressionSuggestions: "Зөвлөмжүүд",
    // [Auto-translated] "Returns: {0}"
    expressionFunctionReturns: "Буцаалт: {0}", // {0} the function's return type
    // [Auto-translated] "Show details"
    expressionShowDetails: "Дэлгэрэнгүй үзэх",
    // [Auto-translated] "Hide details"
    expressionHideDetails: "Дэлгэрэнгүйг нуух",
    // "Toolbox"
    toolbox: "Хэрэглүүр",
    // [Auto-translated] "Search"
    toolboxSearch: "Хайх",
    // [Auto-translated] "Type to search..."
    toolboxFilteredTextPlaceholder: "Хайлт хийх төрөл...",
    // [Auto-translated] "No results found"
    toolboxNoResultsFound: "Ямар ч үр дүн олдсонгүй",
    // [Auto-translated] "No properties to display"
    propertyGridEmptySurveyText: "Харуулах шинж чанаргүй",
    // "Type to search..."
    propertyGridFilteredTextPlaceholder: "Хайхын тулд бичнэ үү.....",
    // [Auto-translated] "No results found"
    propertyGridNoResultsFound: "Ямар ч үр дүн олдсонгүй",
    // [Auto-translated] "Start configuring your form"
    propertyGridPlaceholderTitle: "Формоо тохируулж эхлэх",
    // [Auto-translated] "Click any category icon to explore survey settings. Additional settings will become available once you add a survey element to the design surface."
    propertyGridPlaceholderDescription: "Судалгааны тохиргоог судлахын тулд ямар ч категорийн зургыг дарна уу. Дизайны гадаргуу дээр судалгааны элемент нэмсний дараа нэмэлт тохиргоо хийх боломжтой болно.",
    // "Survey Results "
    surveyResults: "Санал асуулгын хариу",
    // "As Table"
    surveyResultsTable: "Санал асуулгын хариултыг хүснэгтээр харуулах",
    // [Auto-translated] "As JSON"
    surveyResultsJson: "JSON нэрээр",
    // "Question Title"
    resultsTitle: "Асуултын гарчиг",
    // "Question Name"
    resultsName: "Асуултын нэр",
    // "Answer Value"
    resultsValue: "Хариултын утга",
    // "Display Value"
    resultsDisplayValue: "Утга харуулах",
    // "Modified"
    modified: "Өөрчлөлт орсон",
    // "Saving"
    saving: "Хадгалж байна",
    // "Saved"
    saved: "Хадгалсан",
    // "Error! Editor content is not saved."
    saveError: "Алдаа! Зассан агуулга хадгалагдаагүй байна.",
    // [Auto-translated] "Theme Settings"
    themePropertyGridTitle: "Сэдвийн тохиргоо",
    // [Auto-translated] "Add Language"
    addLanguageTooltip: "Хэл нэмэх",
    // "Languages"
    translationLanguages: "Хэл",
    // [Auto-translated] "Are you certain you wish to delete all strings for this language?"
    translationDeleteLanguage: "Та энэ хэлний бүх уяаг арилгахыг хүсэж байгаа гэдэгтээ итгэлтэй байна уу?",
    // "Select language to translate"
    translationAddLanguage: "Орчуулах хэлийг сонгоно уу",
    // "All Strings"
    translationShowAllStrings: "Бүх текст",
    // "Used Strings Only"
    translationShowUsedStringsOnly: "Зөвхөн байгаа текстүүд",
    // [Auto-translated] "Used Strings"
    translationUsedStrings: "Ашигласан утаснууд",
    // [Auto-translated] "Strings to show"
    translationStringsFilter: "Харуулах мөрүүд",
    // "All Pages"
    translationShowAllPages: "Бүх хуудас",
    // "No strings to translate. Please change the filter."
    translationNoStrings: "Орчуулах зүйл байхгүй. Шүүлтийг өөрчилнө үү.",
    // "Export to CSV"
    translationExportToSCVButton: "CSV экспорт хийх",
    // "Import from CSV"
    translationImportFromSCVButton: "CSV импорт хийх",
    // [Auto-translated] "Auto-translate All"
    translateUsigAI: "Авто-орчуулга Бүгд",
    // [Auto-translated] "Translate from: "
    translateUsigAIFrom: "Аас орчуул: ",
    // [Auto-translated] "Translate remaining strings"
    translateRemainingStrings: "Үлдсэн мөрүүдийг орчуулах",
    // [Auto-translated] "Untranslated strings"
    translationDialogTitle: "Огт орчуулагдаагүй уяанууд",
    // "Merge {0} with default locale"
    translationMergeLocaleWithDefault: "{0}-г суурь хэлтэй нэгтгэх",
    // "Translation..."
    translationPlaceHolder: "Орчуулга...",
    // [Auto-translated] "Source: "
    translationSource: "Эх сурвалж: ",
    // [Auto-translated] "Target: "
    translationTarget: "Зорилго: ",
    // [Auto-translated] "Element"
    translationColumnElement: "Элемент",
    // [Auto-translated] "String"
    translationColumnString: "Утас",
    // [Auto-translated] "Source language"
    translationSourceLanguage: "Эх хэл",
    // [Auto-translated] "Target language"
    translationTargetLanguage: "Зорилтот хэл",
    // [Auto-translated] "{0} of {1} strings translated"
    translationProgress: "{0} {1} утсыг орчуулсан",
    // [Auto-translated] "Are you certain you wish to delete all translated strings for the selected language?"
    translationClearProgress: "Та сонгосон хэлний бүх орчуулсан мөрүүдийг устгахыг хүсэж байгаа гэдэгтээ итгэлтэй байна уу?",
    // [Auto-translated] "Form"
    translationSideBySideViewForm: "Хэлбэр",
    // [Auto-translated] "Grid"
    translationSideBySideViewGrid: "Тор",
    // [Auto-translated] "View"
    translationView: "Үзэх",
    // [Auto-translated] "Translate Manually"
    translationTranslateManually: "Гараар орчуулах",
    // [Auto-translated] "Clear All"
    translationClearAll: "Бүгдийг арилгах",
    // [Auto-translated] "Clear all translations for {0}?"
    translationClearAllTitle: "Бүх орчуулгыг цэвэрлэх {0}?",
    // [Auto-translated] "You can restore these translations with Undo."
    translationClearAllMessage: "Та эдгээр орчуулгыг «Буцаах» үйлдлээр сэргээж болно.",
    // [Auto-translated] "Actions"
    translationActions: "Үйл ажиллагаа",
    // [Auto-translated] "Download as CSV"
    translationDownloadCSV: "CSV хэлбэрээр татаж авах",
    // [Auto-translated] "Translate strings"
    translateStrings: "Strings-ийг орчуулах",
    // [Auto-translated] "Survey Strings"
    translationSurveyStrings: "Судалгааны утасны утаснууд",
    // [Auto-translated] "No strings to translate"
    translationStateNothingToTranslate: "Орчуулах уяаг байхгүй",
    // [Auto-translated] "All strings are translated"
    translationStateAllTranslated: "Бүх утсыг орчуулсан",
    // [Auto-translated] "{0} strings are not translated"
    translationStateUntranslated: "{0} утсыг орчуулдаггүй",
    // [Auto-translated] "YouTube links are not supported."
    translationYouTubeNotSupported: "YouTube-ийн холбоосууд дэмжигдээгүй.",
    // [Auto-translated] "Export"
    themeExportButton: "Экспорт",
    // [Auto-translated] "Import"
    themeImportButton: "Импорт",
    // [Auto-translated] "Export"
    surveyJsonExportButton: "Экспорт",
    // [Auto-translated] "Import"
    surveyJsonImportButton: "Импорт",
    // [Auto-translated] "Copy to clipboard"
    surveyJsonCopyButton: "Хавчуургыг хуулах",
    // [Auto-translated] "Format JSON"
    surveyJsonFormatButton: "JSON формат",
    // [Auto-translated] "Reset theme settings to default"
    themeResetButton: "Дахин сэдэвчилсэн тохиргоог default хийх",
    // [Auto-translated] "Do you really want to reset the theme? All your customizations will be lost."
    themeResetConfirmation: "Та сэдвийг дахин хөндөхийг үнэхээр хүсэж байна уу? Таны бүх тохируулга үгүй болно.",
    // [Auto-translated] "Yes, reset the theme"
    themeResetConfirmationOk: "Тийм ээ, сэдвийг дахин тохируулах",
    // "Add Question"
    addNewQuestion: "Асуулт нэмэх",
    // [Auto-translated] "Select question type"
    selectQuestionType: "Асуултын төрөл сонгох",
    // "Select page..."
    selectPage: "Хуудас сонгох...",
    // [Auto-translated] "Choices are copied from"
    carryForwardChoicesCopied: "Сонголтыг хуулбарладаг",
    // [Auto-translated] "Choices are loaded from a web service."
    choicesLoadedFromWebText: "Сонголтыг вэбийн үйлчилгээнээс ачаалдаг.",
    // [Auto-translated] "Go to settings"
    choicesLoadedFromWebLinkText: "Тохиргоо руу явах",
    // [Auto-translated] "Preview of loaded choice options"
    choicesLoadedFromWebPreviewTitle: "Ачаалагдсан сонголтын урьдчилсан үзүүлэлт",
    // [Auto-translated] "Edit expression"
    expressionBannerLinkText: "Илэрхийллийг засварлах",
    // "HTML content will be here."
    htmlPlaceHolder: "HTML агуулга энд байрлана.",
    // "Drop a question from the toolbox here."
    panelPlaceHolder: "Энд хэрэглүүрээс асуулт чирнэ үү.",
    // "The survey is empty. Drag an element from the toolbox or click the button below."
    surveyPlaceHolder: "Санал асуулга хоосон байна. Хэрэглүүрээс асуулт чирнэ үү эсвэл доорх товчийг дарна уу.",
    // [Auto-translated] "The page is empty. Drag an element from the toolbox or click the button below."
    pagePlaceHolder: "Хуудас хоосон байна. Багажны хайрцагнаас элементийг чирэх эсвэл доорх товчийг дарна уу.",
    // [Auto-translated] "Drag and drop an image here or click the button below and choose an image to upload"
    imagePlaceHolder: "Энд зураг чирж унагаах эсвэл доорх товчийг дарж татаж авах зургийг сонгоно уу",
    // "Click the \"Add Question\" button below to start creating your form."
    surveyPlaceHolderMobile: "Доорх \"Асуулт нэмэх\" товчийг дарж формоо үүсгэж эхэлнэ.",
    // [Auto-translated] "Your form is empty"
    surveyPlaceholderTitle: "Таны маягт хоосон байна",
    // [Auto-translated] "Your form is empty"
    surveyPlaceholderTitleMobile: "Таны маягт хоосон байна",
    // [Auto-translated] "Drag an element from the toolbox or click the button below."
    surveyPlaceholderDescription: "Toolbox-аас элементийг чирч авах эсвэл доорх товчийг дар.",
    // [Auto-translated] "Drag an element from the toolbox or click the button below."
    surveyPlaceholderDescriptionMobile: "Toolbox-аас элементийг чирч авах эсвэл доорх товчийг дар.",
    // [Auto-translated] "No preview"
    previewPlaceholderTitle: "Урьдчилсан танилцуулга байхгүй",
    // [Auto-translated] "No preview"
    previewPlaceholderTitleMobile: "Урьдчилсан танилцуулга байхгүй",
    // [Auto-translated] "The survey doesn't contain any visible elements."
    previewPlaceholderDescription: "Судалгаанд ямар ч үзэгдэх зүйл байдаггүй.",
    // [Auto-translated] "The survey doesn't contain any visible elements."
    previewPlaceholderDescriptionMobile: "Судалгаанд ямар ч үзэгдэх зүйл байдаггүй.",
    // [Auto-translated] "No strings to translate"
    translationsPlaceholderTitle: "Орчуулах мөр байхгүй",
    // [Auto-translated] "No strings to translate"
    translationsPlaceholderTitleMobile: "Орчуулах мөр байхгүй",
    // [Auto-translated] "Add elements to your form or change the strings filter in the toolbar."
    translationsPlaceholderDescription: "Маягт дээрээ элементүүдийг нэмэх эсвэл toolbar дээрх strings шүүлтүүрийг өөрчил.",
    // [Auto-translated] "Add elements to your form or change the strings filter in the toolbar."
    translationsPlaceholderDescriptionMobile: "Маягт дээрээ элементүүдийг нэмэх эсвэл toolbar дээрх strings шүүлтүүрийг өөрчил.",
    // "Click the \"Add Question\" button below to add a new element to the page."
    pagePlaceHolderMobile: "Хуудас дээр шинэ элемент нэмэхийн тулд доорх \"Асуулт нэмэх\" товчийг дарна уу.",
    // "Click the \"Add Question\" button below to add a new element to the panel."
    panelPlaceHolderMobile: "Доорх \"Асуулт нэмэх\" товчийг дарж панел дээр шинэ элемент нэмнэ.",
    // [Auto-translated] "Click the button below and choose an image to upload"
    imagePlaceHolderMobile: "Доорх товчийг дарж татаж авах зургийг сонгоно уу",
    // [Auto-translated] "Choose Image"
    imageChooseImage: "Зураг сонгох",
    // "Add {0}"
    addNewTypeQuestion: "{0} нэмэх", // {0} is localizable question type
    // "[LOGO]"
    chooseLogoPlaceholder: "[Лого]",
    // [Auto-translated] "Upload logo"
    chooseLogoAriaLabel: "Upload лого",
    // "Item "
    choices_Item: "Хэсэг ",
    // [Auto-translated] "Select a file"
    selectFile: "Файлыг сонгох",
    // [Auto-translated] "Remove the file"
    removeFile: "Файлыг хасах",
    lg: {
      // "Add New Rule"
      addNewItem: "Шинэ дүрэм нэмэх",
      // "Create a rule to customize the flow of the survey."
      empty_tab: "Санал асуулгын урсгалыг өөрчлөх дүрэм үүсгэнэ үү.",
      // [Auto-translated] "No logical rules"
      logicPlaceholderTitle: "Логик дүрэм байхгүй",
      // [Auto-translated] "No logical rules"
      logicPlaceholderTitleMobile: "Логик дүрэм байхгүй",
      // [Auto-translated] "Create a rule to customize the flow of the survey."
      logicPlaceholderDescription: "Судалгааны явцыг тохируулах дүрэм зохио.",
      // [Auto-translated] "Create a rule to customize the flow of the survey."
      logicPlaceholderDescriptionMobile: "Судалгааны явцыг тохируулах дүрэм зохио.",
      // "Show/hide page"
      page_visibilityName: "Хуудас харуулах (нуух)",
      // "Enable/disable page"
      page_enableName: "Хуудас идэвхжүүлэх (идэвхгүй болгох)",
      // [Auto-translated] "Make page required"
      page_requireName: "Шаардлагатай хуудас хийх",
      // "Show/hide panel"
      panel_visibilityName: "Панел (нуух) харуулах",
      // "Enable/disable panel"
      panel_enableName: "Панел (идэвхгүй болгох) идэвхжүүлэх",
      // [Auto-translated] "Make panel required"
      panel_requireName: "Панелийг шаардлагатай болго",
      // "Show/hide question"
      question_visibilityName: "Асуулт харуулах (нуух)",
      // "Enable/disable question"
      question_enableName: "Асуулт идэвхжүүлэх (идэвхгүй болгох)",
      // "Make question required"
      question_requireName: "Асуултыг заавал бөглөөөөх болгох",
      // [Auto-translated] "Reset question value"
      question_resetValueName: "Асуултын үнэ цэнийг дахин тогтоох",
      // [Auto-translated] "Set question value"
      question_setValueName: "Асуултын үнэ цэнийг тогтоох",
      // "Show/hide column"
      column_visibilityName: "Багана харуулах (нуух).",
      // "Enable/disable column"
      column_enableName: "Багана идэвхжүүлэх (идэвхгүй болгох).",
      // "Make column required"
      column_requireName: "Баганыг заавал бөглөөөөх болгох",
      // [Auto-translated] "Reset column value"
      column_resetValueName: "Reset баганын үнэ цэнэ",
      // [Auto-translated] "Set column value"
      column_setValueName: "Баганын үнэ цэнийг тогтоох",
      // "Complete survey"
      trigger_completeName: "Санал асуулга дуусгах",
      // "Set answer"
      trigger_setvalueName: "Хариулт оруулах",
      // "Copy answer"
      trigger_copyvalueName: "Хариулт хуулах",
      // "Skip to question"
      trigger_skipName: "Асуулт руу алгасах",
      // "Run expression"
      trigger_runExpressionName: "Илэрхийллийг ажиллуулах",
      // "Set \"Thank You\" page markup"
      completedHtmlOnConditionName: "\"Санал асуулга амжилттай бөглөгдсөн\" хуудсын тэмдэглэгээг оруулах",
      // "Make the page visible when the logical expression evaluates to true. Otherwise, keep the page invisible."
      page_visibilityDescription: "Логик илэрхийлэл биелэгдсэн тохиолдолд хуудсыг харуулах. Бусад үед нуух.",
      // "Make the page visible when the logical expression evaluates to true. Otherwise, keep the panel invisible."
      panel_visibilityDescription: "Логик илэрхийлэл биелэгдсэн тохиолдолд панелийг харуулах. Бусад үед нуух.",
      // "Make the panel and all elements inside it enabled when the logical expression evaluates to true. Otherwise, keep them disabled."
      panel_enableDescription: "Логик илэрхийлэл биелэгдсэн тохиолдолд панел ба түүн доторх бүх элементийг идэвхжүүлэх. Бусад үед бүгдийг идэвхгүй байлгах.",
      // "Make the question visible when the logical expression evaluates to true. Otherwise, keep the question invisible."
      question_visibilityDescription: "Логик илэрхийлэл биелэгдсэн тохиолдолд асуултыг харуулах. Бусад үед нуух.",
      // "Make the question enabled when the logical expression evaluates to true. Otherwise, keep the question disabled."
      question_enableDescription: "Логик илэрхийлэл биелэгдсэн тохиолдолд хуудсыг идэвхжүүлэх. Бусад үед идэвхгүй болгох.",
      // "Question becomes required when the logical expression evaluates to true."
      question_requireDescription: "Логик илэрхийлэл биелэгдсэн тохиолдолд асуулт нь заавал бөглөх болох.",
      // "When the logical expression evaluates to true, the survey ends, and the respondent sees the \"Thank you\" page."
      trigger_completeDescription: "Логик илэрхийлэл биелэгдсэн тохиолдолд санал асуулга амжилттай бөглөн хэрэглэгч 'Баярлалаа' хуудсыг харна.",
      // "When question values used in the logical expression are changed, and the expression evaluates to true, the specified value is assigned to the selected question."
      trigger_setvalueDescription: "Логик илэрхийлэл биелэгдсэн тохиолдолд сонгосон асуултын утгыг тохируулна.",
      // "When question values used in the logical expression are changed, and the expression evaluates to true, the value of the selected question is copied to another question."
      trigger_copyvalueDescription: "Логик илэрхийлэл биелэгдсэн тохиолдолд сонгосон асуултын утгыг өөр сонгосон асуултын хариулт болгон харуулна.",
      // "When the logical expression evaluates to true, the survey focuses/jumps to the selected question."
      trigger_skipDescription: "Логик илэрхийлэл биелэгдсэн тохиолдолд санал асуулга сонгосон асуултыг алгасна / харуулна.",
      // "When the logical expression evaluates to true, the survey evaluates another expression. Optionally, the result of the latter expression can be assigned as a value to the selected question"
      trigger_runExpressionDescription: "Логик илэрхийлэл биелэгдсэн тохиолдолд хэрэглэгчийн илэрхийллийг ажиллуулна. Та энэ илэрхийллийн үр дүнг  сонгосон асуултын хариулт болгоно.",
      // "If the logical expression evaluates to true, the \"Thank You\" page displays the specified content."
      completedHtmlOnConditionDescription: "Хэрэв логик илэрхийлэл биелэгдсэн тохиолдолд үндсэн 'Баярлалаа' хуудас зааж өгсөн хуудсаар солигдоно.",
      // "New rule"
      itemEmptyExpressionText: "Шинэ дүрэм",
      // "make page {0} visible"
      page_visibilityText: "Хуудсыг {0} харагддаг болгох", // {0} page name
      // "make panel {0} visible"
      panel_visibilityText: "{0} панелийг харагддаг болгох", // {0} panel name
      // "make panel {0} enable"
      panel_enableText: "{0} панелийг идэвхжүүлэх", // {0} panel name
      // "make question {0} visible"
      question_visibilityText: "{0} асуултыг харагддаг болгох", // {0} question name
      // "make question {0} enable"
      question_enableText: "{0} асуултыг идэвхжүүлэх", // {0} question name
      // "make question {0} required"
      question_requireText: "{0} асуултыг заавал бөглөх болгох", // {0} question name
      // [Auto-translated] "reset value for question: {0}"
      question_resetValueText: "асуултын үнэ цэнийг дахин тогтоох нь: {0}", // {0} question name.
      // [Auto-translated] "assign value: {1} to question: {0}"
      question_setValueText: "үнэ цэнийг даалгах нь: {1} асуулт: {0}", // {0} question name and {1} setValueExpression
      // "make column {0} of question {1} visible"
      column_visibilityText: "{0} баганын {1} асуултыг харагддаг болгох", // {0} column name, {1} question name
      // "make column {0} of question {1} enable"
      column_enableText: "{0} баганын {1} асуултыг идэвхжүүлэх", // {0} column name, {1} question name
      // "make column {0} of question {1} required"
      column_requireText: "{0} баганын {1} асуултыг заавал бөглөх болгох", // {0} column name, {1} question name
      // [Auto-translated] "reset cell value for column: {0}"
      column_resetValueText: "баганын эсийн үнэ цэнийг дахин тогтоох: {0}", // {0} column name
      // [Auto-translated] "assign cell value: {1} to column: {0}"
      column_setValueText: "эсийн үнэ цэнийг хуваарил: {1} багана: {0}", // {0} column name and {1} setValueExpression
      // [Auto-translated] "An expression whose result will be assigned to the target question."
      setValueExpressionPlaceholder: "Үр дүн нь бай асуултанд оногдох илэрхийлэлт.",
      // [Auto-translated] "Enter a value..."
      calculatedValuePlaceholder: "Утга оруул...",
      // "survey becomes completed"
      trigger_completeText: "Санал асуулга амжилттай бөглөсөн.",
      // "set into question: {0} value {1}"
      trigger_setvalueText: "{0} Асуултад оруулах утга: {1}", // {0} question name, {1} setValue
      // [Auto-translated] "clear question value: {0}"
      trigger_setvalueEmptyText: "тодорхой асуултын үнэ цэнэ: {0}", // {0} question name
      // "copy into question: {0} value from question {1}"
      trigger_copyvalueText: "{0} Асуулт руу хуулах утга: {1}", // {0} and {1} question names
      // "survey skip to the question {0}"
      trigger_skipText: "{0} Санал асуулгын асуулт руу үсрэх", // {0} question name
      // "run expression: '{0}'"
      trigger_runExpressionText1: "'{0}' илэрхийлэлг ажиллуулах: ", // {0} the expression
      // " and set its result into question: {0}"
      trigger_runExpressionText2: " Түүний хариултыг асуултад оруулах: {0}", // {0} question name
      // "show custom text for the \"Thank You\" page."
      completedHtmlOnConditionText: "'Баярлалаа' хуудсанд тусгай текст харуулах.",
      // "All Questions"
      showAllQuestions: "Бүх асуулт",
      // "All Action Types"
      showAllActionTypes: "Бүх үйлдлийн төрлүүд",
      // "Condition(s)"
      conditions: "Нөхцөл(үүд)",
      // "Action(s)"
      actions: "Үйлдэл(үүд)",
      // "Define action(s)"
      actionsEditorTitle: "Үйлдэл(үүд) тодорхойлох",
      // "Delete Action"
      deleteAction: "Үйлдлийг устгах",
      // "Add Action"
      addNewAction: "Үйлдэл нэмэх",
      // "Select action..."
      selectedActionCaption: "Үйлдэл сонгох...",
      // "The logic expression is empty or invalid. Please correct it."
      expressionInvalid: "Логик илэрхийлэл хоосон эсвэл алдаатай байна. Засна уу.",
      // "Please fix issues in your action(s)."
      actionInvalid: "Үйлдэл(үүд)-ийнхээ асуудлыг шийднэ үү.",
      // "Logical rules are incomplete"
      uncompletedRule_title: "Табыг орхих уу?",
      // "You have not completed some of the logical rules. If you leave the tab now, the changes will be lost. Do you still want to leave the tab without completing the changes?"
      uncompletedRule_text: "Нэг эсвэл олон логик дүрэм дутуу бичигдсэн байна. Табыг хаавал, оруулсан засварууд арилна. Та табыг хаахдаа итгэлтэй байна уу?",
      // "Yes"
      uncompletedRule_apply: "Тийм",
      // "No, I want to complete the rules"
      uncompletedRule_cancel: "Үгүй, дүрмийг үргэлжлүүлж бичиж дуусгах."
    }
  },
  // Host application variables
  vp: {
    // [Auto-translated] "Variable preset"
    selectorTitle: "Хувьсах урьдчилсан тохиргоо",
    // [Auto-translated] "None"
    noPreset: "Байхгүй",
    // [Auto-translated] "View variable values"
    view: "Хувьсагчийн утгуудыг үзэх",
    // [Auto-translated] "Variable values"
    viewTitle: "Хувьсах утгууд",
    // [Auto-translated] "Manage presets"
    edit: "Урьдчилсан тохиргоог удирдах",
    // [Auto-translated] "Variable Presets"
    editorTitle: "Хувьсах урьдчилсан төхөөрөмжүүд",
    // [Auto-translated] "Preset"
    presetName: "Урьдчилсан тохиргоо",
    // [Auto-translated] "Description"
    presetDescription: "Тайлбар",
    // [Auto-translated] "Add preset"
    addPreset: "Урьдчилсан тохиргоо нэмэх",
    // [Auto-translated] "New preset"
    newPresetName: "Шинэ preset",
    // [Auto-translated] "Delete preset"
    deletePreset: "Устгах урьдчилсан төзийг устгах",
    // [Auto-translated] "Back"
    back: "Буцах",
    // [Auto-translated] "A preset with this name already exists"
    presetNameIsNotUnique: "Энэ нэртэй урьдчилсан тохиргоо аль хэдийн байдаг",
    // [Auto-translated] "Enter a preset name"
    presetNameIsEmpty: "Урьдчилан тохируулсан нэрийг оруулна",
    // [Auto-translated] "Preset"
    listNameColumn: "Урьдчилсан тохиргоо",
    // [Auto-translated] "Description"
    listDescriptionColumn: "Тайлбар"
  },
  // AI assistant for expressions and conditions
  aiex: {
    // [Auto-translated] "Expression Assistant"
    title: "Илэрхийллийн туслах",
    // [Auto-translated] "Write with AI"
    actionTitle: "AI-ээр бичих",
    // [Auto-translated] "Describe what the expression should do"
    promptTitle: "Энэ хэллэг юу хийх ёстойг тодорхойл",
    // [Auto-translated] "For example: show this question when the respondent is 18 or older"
    promptPlaceholder: "Жишээ нь: хариуцагч 18 ба түүнээс дээш насны үед энэ асуултыг харуулна уу",
    // [Auto-translated] "Describe the condition in words"
    promptLineTitle: "Энэ нөхцөл байдлыг үгээр тодорхойл",
    // [Auto-translated] "Generate"
    generate: "Үүсгэх",
    // [Auto-translated] "Refine"
    refine: "Сайжруулна",
    // [Auto-translated] "Explain"
    explain: "Тайлбарла",
    // [Auto-translated] "Stop"
    stop: "Зогс",
    // [Auto-translated] "Accept"
    accept: "Хүлээн авна",
    // [Auto-translated] "Reject"
    reject: "Татгалзах",
    // [Auto-translated] "Apply fix: {0}"
    applyFix: "Засвар хэрэглэх: {0}",
    // [Auto-translated] "Current expression"
    currentExpression: "Одоогийн илэрхийлэл",
    // [Auto-translated] "Suggested expression"
    newExpression: "Санал болгосон илэрхийлэл",
    // [Auto-translated] "Reads as"
    readsAs: "Дараах байдлаар уншигддаг",
    // [Auto-translated] "The assistant's explanation"
    explanation: "Туслахын тайлбар",
    // [Auto-translated] "Check results"
    findings: "Үр дүнг шалгах",
    // [Auto-translated] "Error"
    severityError: "Алдаа",
    // [Auto-translated] "Warning"
    severityWarning: "Анхааруулга",
    // [Auto-translated] "Info"
    severityInfo: "Мэдээлэл",
    // [Auto-translated] "in \"{0}\""
    inAction: "\"{0}\" ангид.",
    // [Auto-translated] "Describe the expression and select Generate."
    statusReady: "Илэрхийллийг тодорхойлж, Generate гэж сонгоорой.",
    // [Auto-translated] "Waiting for the assistant..."
    statusLoading: "Туслахыг хүлээж байна...",
    // [Auto-translated] "The request was cancelled."
    statusCancelled: "Хүсэлтийг цуцалсан.",
    // [Auto-translated] "The assistant reported: {0}"
    statusError: "Туслах ажилтан мэдээлсэн: {0}",
    // [Auto-translated] "The assistant did not suggest an expression."
    statusEmpty: "Туслах нь ямар нэгэн илэрхийлэл илэрхийлээгүй.",
    // [Auto-translated] "Review the suggested expression."
    statusReview: "Санал болгосон илэрхийллийг дахин шалгаарай.",
    // [Auto-translated] "The assistant explained the current expression."
    statusExplained: "Туслах нь одоогийн илэрхийллийг тайлбарлав.",
    // [Auto-translated] "The suggested expression has errors and cannot be accepted."
    blockedByErrors: "Санал болгосон илэрхийлэл нь алдаатай тул хүлээн зөвшөөрөгдөхгүй.",
    // [Auto-translated] "The suggested expression could not be checked for every place it is written to, so it cannot be accepted."
    notChecked: "Санал болгосон илэрхийллийг бичигдсэн бүх газарт шалгаж болохгүй тул хүлээн авах боломжгүй.",
    // [Auto-translated] "Add an action to the rule before asking the assistant."
    noActions: "Туслахаас асуухаасаа өмнө дүрэмд үйлдэл нэмээрэй.",
    // [Auto-translated] "The first suggestion had errors and was corrected automatically."
    fixedAutomatically: "Эхний санал алдаатай байсан бөгөөд автоматаар засагдсан."
  },
  // Property Editors
  pe: {
    panel: {
      // [Auto-translated] "Panel name"
      name: "Панелийн нэр",
      // [Auto-translated] "Panel title"
      title: "Панел цол",
      // [Auto-translated] "Panel description"
      description: "Панел дүрслэл",
      // [Auto-translated] "Make the panel visible if"
      visibleIf: "Хэрэв панелыг ил гаргах",
      // [Auto-translated] "Make the panel required if"
      requiredIf: "Шаардлагатай бол панел хий",
      // [Auto-translated] "Question order within the panel"
      questionOrder: "Хяналтын шатны доторх асуултын дараалал",
      // [Auto-translated] "Move the panel to page"
      page: "Панелийг хуудас руу шилжүүл",
      // [Auto-translated] "Display the panel on a new line"
      startWithNewLine: "Самбарыг шинэ шугам дээр үзүүл",
      // [Auto-translated] "Panel collapse state"
      state: "Панел нурах байдал",
      // [Auto-translated] "Inline panel width"
      width: "Инлин хавтан өргөн",
      // [Auto-translated] "Minimum panel width"
      minWidth: "Хамгийн бага хавтан өргөн",
      // [Auto-translated] "Maximum panel width"
      maxWidth: "Хамгийн их хавтан өргөн",
      // [Auto-translated] "Number this panel"
      showNumber: "Энэ хавсралтыг дугаарлах"
    },
    panellayoutcolumn: {
      // [Auto-translated] "Effective width, %"
      effectiveWidth: "Үр дүнтэй өргөн, %",
      // [Auto-translated] "Question title width, px"
      questionTitleWidth: "Асуултын гарчиг өргөн, px"
    },
    paneldynamic: {
      // [Auto-translated] "Panel name"
      name: "Панелийн нэр",
      // [Auto-translated] "Panel title"
      title: "Панел цол",
      // [Auto-translated] "Panel description"
      description: "Панел дүрслэл",
      // [Auto-translated] "Entry display mode"
      displayMode: "Оролт үзүүлэх режим",
      // [Auto-translated] "Make the panel visible if"
      visibleIf: "Хэрэв панелыг ил гаргах",
      // [Auto-translated] "Make the panel required if"
      requiredIf: "Шаардлагатай бол панел хий",
      // [Auto-translated] "Move the panel to page"
      page: "Самбарыг хуудас руу зөөх",
      // [Auto-translated] "Display the panel on a new line"
      startWithNewLine: "Самбарыг шинэ шугам дээр үзүүл",
      // [Auto-translated] "Panel collapse state"
      state: "Панел нурах байдал",
      // [Auto-translated] "Inline panel width"
      width: "Инлин хавтан өргөн",
      // [Auto-translated] "Minimum panel width"
      minWidth: "Хамгийн бага хавтан өргөн",
      // [Auto-translated] "Maximum panel width"
      maxWidth: "Хамгийн их хавтан өргөн",
      // [Auto-translated] "Confirm entry removal"
      confirmDelete: "Оролтыг устгахыг баталгаажуулах",
      // [Auto-translated] "Entry description pattern"
      templateDescription: "Оролтын тодорхойлолтын загвар",
      // [Auto-translated] "Entry title pattern"
      templateTitle: "Оролт гарчгийн загвар",
      // [Auto-translated] "Entry title placeholder"
      templateTitlePlaceholder: "Оролцогчийн цолны оролцоо",
      // [Auto-translated] "Empty panel text"
      noEntriesText: "Хоосон хавтан текст",
      // [Auto-translated] "Tab title pattern"
      templateTabTitle: "Таб нэрийн загвар",
      // [Auto-translated] "Tab title placeholder"
      tabTitlePlaceholder: "Таб нэрийн хуудас эзэмшигч",
      // [Auto-translated] "Make an individual entry visible if"
      templateVisibleIf: "Хэрэв хувь хүний оролтыг ил харагдах болго",
      // [Auto-translated] "Number the panel"
      showNumber: "Хавтангийн дугаар",
      // [Auto-translated] "Panel title alignment"
      titleLocation: "Панел цолны зохицуулалт",
      // [Auto-translated] "Panel description alignment"
      descriptionLocation: "Панел дүрслэлийн зохицуулалт",
      // [Auto-translated] "Question title alignment"
      templateQuestionTitleLocation: "Асуулт нэрийн уялдаа",
      // [Auto-translated] "Question title width"
      templateQuestionTitleWidth: "Асуултын гарчгийн өргөн",
      // [Auto-translated] "Error message alignment"
      templateErrorLocation: "Алдааны мессежийн зохицуулалт",
      // [Auto-translated] "New entry location"
      newPanelPosition: "Шинэ оролцооны байршил",
      // [Auto-translated] "Entries per page"
      pageSize: "Хуудас бүрт бичлэг тоо",
      // [Auto-translated] "Allow users to sort entries"
      allowSort: "Хэрэглэгчдэд бичлэгүүдийг эрэмбэлэх боломж олгох",
      // [Auto-translated] "Prevent duplicate responses in the following question"
      keyName: "Дараах асуултад хувилж хариулахаас сэргийлье"
    },
    question: {
      // [Auto-translated] "Question name"
      name: "Асуулт нэр",
      // [Auto-translated] "Question title"
      title: "Асуулт гарчиг",
      // [Auto-translated] "Question description"
      description: "Асуултын тодорхойлолт",
      // [Auto-translated] "Show the title and description"
      showTitle: "Гарчиг, тайлбарыг харуул",
      // [Auto-translated] "Make the question visible if"
      visibleIf: "Асуултыг ил тод болгох",
      // [Auto-translated] "Make the question required if"
      requiredIf: "Шаардлагатай асуултыг тавих",
      // [Auto-translated] "Move the question to page"
      page: "Асуултыг хуудас руу шилжүүл",
      // [Auto-translated] "Question box collapse state"
      state: "Асуултын хайрцаг нурах байдал",
      // [Auto-translated] "Number this question"
      showNumber: "Энэ асуултыг дугаарла.",
      // [Auto-translated] "Question title alignment"
      titleLocation: "Асуулт нэрийн уялдаа",
      // [Auto-translated] "Question description alignment"
      descriptionLocation: "Асуулт тодорхойлолтын зохицуулалт",
      // [Auto-translated] "Error message alignment"
      errorLocation: "Алдааны мессежийн зохицуулалт",
      // [Auto-translated] "Increase the inner indent"
      indent: "Дотоод индентийг нэмэгдүүлэх",
      // [Auto-translated] "Inline question width"
      width: "Инлайн асуултын өргөн",
      // [Auto-translated] "Minimum question width"
      minWidth: "Хамгийн бага асуултын өргөн",
      // [Auto-translated] "Maximum question width"
      maxWidth: "Хамгийн их асуултын өргөн",
      // [Auto-translated] "Update input field value"
      textUpdateMode: "Оролтын талбайн үнэ цэнийг шинэчлэх"
    },
    signaturepad: {
      // [Auto-translated] "Signature area width"
      signatureWidth: "Гарын үсэг зурах хэсгийн өргөн",
      // [Auto-translated] "Signature area height"
      signatureHeight: "Гарын үсэг зурах хэсгийн өндөр",
      // [Auto-translated] "Auto-scale the signature area"
      signatureAutoScaleEnabled: "Авто замын тэмдэг тэмдэглэгээний талбай",
      // [Auto-translated] "Show a placeholder within signature area"
      showPlaceholder: "Гарын үсгийн талбайн дотор байрлуулагчийг үзүүлэх",
      // [Auto-translated] "Placeholder text"
      placeholder: "Placeholder текст",
      // [Auto-translated] "Placeholder text in read-only or preview mode"
      placeholderReadOnly: "Зөвхөн унших эсвэл урьдчилан харах хэлбэрээр placeholder текст",
      // [Auto-translated] "Show the Clear button within signature area"
      allowClear: "Гарын үсэг зурах хэсэгт Clear товчийг харуул",
      // [Auto-translated] "Minimum stroke width"
      penMinWidth: "Хамгийн бага хэмжээний өргөнүүд",
      // [Auto-translated] "Maximum stroke width"
      penMaxWidth: "Stroke-ийн хамгийн их өргөнүүд",
      // [Auto-translated] "Stroke color"
      penColor: "Судасны өнгө"
    },
    comment: {
      // [Auto-translated] "Input field height (in lines)"
      rows: "Оролтын талбайн өндөр (шугамд)"
    },
    // "Question numbering"
    showQuestionNumbers: "Асуултын дугаарлалт",
    // "Question indexing type"
    questionStartIndex: "Эхлэх индекс (тоо эсвэл үсэг)",
    expression: {
      // [Auto-translated] "Expression name"
      name: "Илэрхийллийн нэр",
      // [Auto-translated] "Expression title"
      title: "Өгүүлбэрийн гарчиг",
      // [Auto-translated] "Expression description"
      description: "Илэрхийллийн тодорхойлолт",
      // [Auto-translated] "Expression"
      expression: "Өгүүлбэр"
    },
    trigger: {
      // [Auto-translated] "Expression"
      expression: "Өгүүлбэр"
    },
    calculatedvalue: {
      // [Auto-translated] "Expression"
      expression: "Өгүүлбэр"
    },
    filter: {
      // [Auto-translated] "Question to filter"
      targetQuestion: "Шүүлтүүр хийх асуулт",
      // [Auto-translated] "Filter fields"
      fields: "Талбаруудыг шүүх",
      // [Auto-translated] "Show quick filters"
      showQuickFilters: "Хурдан шүүлтүүрүүдийг харуулах",
      // [Auto-translated] "Show search bar"
      showSearchBar: "Хайлтын мөрийг харуулах",
      // [Auto-translated] "Fields to search"
      searchFields: "Хайх талбарууд",
      // [Auto-translated] "Search placeholder text"
      searchPlaceholder: "Орлуулагч текстийг хайх",
      // [Auto-translated] "Show the All Filters button"
      showAllFiltersButton: "Бүх шүүлтүүрүүд товчийг харуулах",
      // [Auto-translated] "Filter presets"
      presets: "Шүүлтүүрийн урьдчилсан тохиргоонууд",
      // [Auto-translated] "Default preset"
      defaultPreset: "Анхдагч урьдчилсан тохиргоо",
      // [Auto-translated] "Show presets"
      showPresets: "Урьдчилсан тохиргоог харуулах",
      // [Auto-translated] "Allow users to edit presets"
      allowEditPresets: "Хэрэглэгчдэд урьдчилсан тохиргоог засварлахыг зөвшөөрөх",
      // [Auto-translated] "Allow users to add presets"
      allowAddPresets: "Хэрэглэгчдэд урьдчилсан тохиргоо нэмэхийг зөвшөөрөх",
      // [Auto-translated] "Allow users to delete presets"
      allowDeletePresets: "Хэрэглэгчдэд урьдчилсан тохиргоог устгахыг зөвшөөрөх"
    },
    filterpreset: {
      // [Auto-translated] "Preset name"
      name: "Урьдчилсан тохиргооны нэр",
      // [Auto-translated] "Preset title"
      title: "Урьдчилсан тохиргооны гарчиг",
      // [Auto-translated] "Filter expression"
      expression: "Шүүлтүүрийн илэрхийлэл",
      // [Auto-translated] "Allow users to edit this preset"
      allowEdit: "Хэрэглэгчдэд энэ тохиргоог засварлахыг зөвшөөрөх",
      // [Auto-translated] "Allow users to delete this preset"
      allowDelete: "Хэрэглэгчдэд энэ тохиргоог устгахыг зөвшөөрөх"
    },
    filterfield: {
      // [Auto-translated] "Field name"
      name: "Талбарын нэр",
      // [Auto-translated] "Field title"
      title: "Талбайн аварга",
      // [Auto-translated] "Available operators"
      operators: "Боломжит операторууд",
      // [Auto-translated] "Show in quick filters"
      showInQuickFilters: "Хурдан шүүлтүүрээр харуулах"
    },
    sortcriterion: {
      // [Auto-translated] "Sort by"
      field: "Эрэмбэл",
      // [Auto-translated] "Order"
      direction: "Дараалал"
    },
    urlconditionitem: {
      // [Auto-translated] "Expression"
      expression: "Илэрхийлэл"
    },
    htmlconditionitem: {
      // [Auto-translated] "Expression"
      expression: "Илэрхийлэл"
    },
    // survey templates
    survey: {
      // [Auto-translated] "Survey title"
      title: "Судалгааны гарчиг",
      // [Auto-translated] "Survey description"
      description: "Судалгааны тодорхойлолт",
      // [Auto-translated] "Make the survey read-only"
      readOnly: "Судалгааг зөвхөн унших хэлбэртэй болго",
      // [Auto-translated] "Regional formats"
      regionalFormat: "Бүс нутгийн форматууд"
    },
    page: {
      // [Auto-translated] "Page name"
      name: "Хуудасны нэр",
      // [Auto-translated] "Page title"
      title: "Хуудасны гарчиг",
      // [Auto-translated] "Page description"
      description: "Хуудасны тодорхойлолт",
      // [Auto-translated] "Make the page visible if"
      visibleIf: "Хуудсыг ил тод болгох",
      // [Auto-translated] "Make the page required if"
      requiredIf: "Шаардлагатай хуудсыг хий",
      // [Auto-translated] "Time limit to complete the page"
      timeLimit: "Хуудсыг үзэж дуусгах хугацаа",
      // [Auto-translated] "Question order on the page"
      questionOrder: "Асуулт самбар хуудсан дээр"
    },
    matrixdropdowncolumn: {
      // [Auto-translated] "Column name"
      name: "Баганын нэр",
      // [Auto-translated] "Column title"
      title: "Баганын нэр",
      // [Auto-translated] "Prevent duplicate responses"
      isUnique: "Хуулбарласан хариу үйлдэл үзүүлэхээс сэргийлье",
      // [Auto-translated] "Column width"
      width: "Баганын өргөн",
      // [Auto-translated] "Minimum column width"
      minWidth: "Баганын хамгийн бага өргөн",
      // [Auto-translated] "Input field height (in lines)"
      rows: "Оролтын талбайн өндөр (шугамд)",
      // [Auto-translated] "Make the column visible if"
      visibleIf: "Хэрэв баганыг харах боломжтой болго",
      // [Auto-translated] "Make the column required if"
      requiredIf: "Шаардлагатай баганыг хий",
      // [Auto-translated] "Each option in a separate column"
      showInMultipleColumns: "Тус тусдаа баганад байгаа сонголт бүр",
      // [Auto-translated] "Allow sorting by this column"
      allowSort: "Энэ баганаар эрэмбэлэхийг зөвшөөрнө"
    },
    matrixcolumn: {
      // [Auto-translated] "Clear others in the same row"
      isExclusive: "Нэг эгнээнд байгаа бусад хүмүүсийг цэвэрлэ"
    },
    multipletextitem: {
      // [Auto-translated] "Name"
      name: "Нэр",
      // [Auto-translated] "Title"
      title: "Нүүр"
    },
    masksettings: {
      // [Auto-translated] "Save masked value in survey results"
      saveMaskedValue: "Судалгааны үр дүнд багласан үнэ цэнийг хэмнэх"
    },
    regionalformat: {
      // [Auto-translated] "Region"
      locale: "Бүс нутаг",
      // [Auto-translated] "Date pattern"
      datePattern: "Огнооны хэв маяг",
      // [Auto-translated] "Time pattern"
      timePattern: "Цагийн хэв маяг",
      // [Auto-translated] "Decimal separator"
      decimalSeparator: "Арвантын хуваагч",
      // [Auto-translated] "Thousands separator"
      thousandsSeparator: "Мянга салгагч",
      // [Auto-translated] "Currency symbol"
      currencySymbol: "Валютын тэмдэг",
      // [Auto-translated] "Currency pattern"
      currencyPattern: "Валютын хэв маяг"
    },
    patternmask: {
      // [Auto-translated] "Value pattern"
      pattern: "Үнэ цэнийн загвар"
    },
    datetimemask: {
      // [Auto-translated] "Minimum value"
      min: "Хамгийн бага үнэ цэнэ",
      // [Auto-translated] "Maximum value"
      max: "Хамгийн их үнэ цэнэ"
    },
    numericmask: {
      // [Auto-translated] "Allow negative values"
      allowNegativeValues: "Сөрөг үнэт зүйлсийг зөвшөөр",
      // [Auto-translated] "Thousands separator"
      thousandsSeparator: "Мянга мянган тусгаарлагч",
      // [Auto-translated] "Decimal separator"
      decimalSeparator: "Decimal тусгаарлагч",
      // [Auto-translated] "Value precision"
      precision: "Үнэ цэнийн нарийвчлал",
      // [Auto-translated] "Show trailing zeros"
      showTrailingZeros: "Үзүүлэлтийн ард байгаа тэгүүд",
      // [Auto-translated] "Minimum value"
      min: "Хамгийн бага үнэ цэнэ",
      // [Auto-translated] "Maximum value"
      max: "Хамгийн их үнэ цэнэ"
    },
    currencymask: {
      // [Auto-translated] "Currency symbol"
      currencySymbol: "Валютын тэмдэг",
      // [Auto-translated] "Currency pattern"
      currencyPattern: "Валютын хэв маяг"
    },
    // [Auto-translated] "Clear others when selected"
    isExclusive: "Сонгогдсон үедээ бусдыг цэвэрлэ",
    // [Auto-translated] "Display both text and value"
    showValue: "Текст болон үнэ цэнийг аль алиныг нь харуул",
    // [Auto-translated] "Require user to enter a comment"
    isCommentRequired: "Хэрэглэгчээс тайлбар оруулахыг шаардах",
    // "Display area height"
    imageHeight: "Зургийн өндөр",
    // "Display area width"
    imageWidth: "Зургийн өргөн",
    // "Join identifier"
    valueName: "Хариултыг дараагийн JSON талбарт хадгалах",
    // [Auto-translated] "Default display value for dynamic texts"
    defaultDisplayValue: "Динамик текстүүдийн стандарт үзүүлэлтийн үнэ",
    // [Auto-translated] "Label alignment"
    rateDescriptionLocation: "Шошгоны зохицл",
    // [Auto-translated] "Cell error message alignment"
    cellErrorLocation: "Эсийн алдааны мессежийн зохицуулалт",
    // [Auto-translated] "Enabled"
    enabled: "Боломжтой болсон",
    // [Auto-translated] "Disabled"
    disabled: "Хөгжлийн бэрхшээлтэй",
    // [Auto-translated] "Inherit"
    inherit: "Өв залгамжл",
    // "Clear"
    clear: "Цэвэрлэх",
    // "Set"
    set: "Тааруулах",
    // "Change"
    change: "Солих",
    // "Close"
    close: "Хаах",
    // "Delete"
    delete: "Устгах",
    // "Add New"
    addNew: "Нэмэх",
    // "Click to add an item..."
    addItem: "Хэсэг нэмэх бол дарах...",
    // "Click to remove the item..."
    removeItem: "Хэсэг устгах бол дарах...",
    // [Auto-translated] "Add {0}"
    addItemAriaLabel: "Нэмэх {0}",
    // [Auto-translated] "Remove {0}"
    removeItemAriaLabel: "Устгах {0}",
    // "Drag the item"
    dragItem: "Хэсгийг чирэх",
    // [Auto-translated] "Expand nested choices"
    expandNestedChoices: "Nested сонголтуудыг өргөжүүлэх",
    // [Auto-translated] "Collapse nested choices"
    collapseNestedChoices: "Уналтад орсон сонголтууд",
    // [Auto-translated] "Expand nested choices of {0}"
    expandNestedChoicesAriaLabel: "Үргэлжилсэн сонголтуудыг өргөтгөх {0}",
    // [Auto-translated] "Collapse nested choices of {0}"
    collapseNestedChoicesAriaLabel: "Уналтад орсон сонголтууд {0}",
    // [Auto-translated] "Show description"
    showDescription: "Нэвтрүүлгийн тайлбар",
    // [Auto-translated] "Hide description"
    hideDescription: "Тайлбарыг нуух",
    // "Edit"
    edit: "Засах",
    // "Done"
    doneEditing: "Болсон",
    // "Value is empty"
    emptyValue: "Утга хоосон байна",
    // "Manual Entry"
    fastEntry: "Гараар оруулах",
    // "Value '{0}' is not unique"
    fastEntryNonUniqueError: "'{0}' утга давтагдаж байна!",
    // "Please limit the number of items from {0} to {1}"
    fastEntryChoicesCountError: "Хэсгийг {0}-оос {1} хүртэл хязгаарлах",
    // [Auto-translated] "Please enter at least {0} items"
    fastEntryChoicesMinCountError: "Наад зах нь {0} зүйлс оруулна уу",
    // "Enter the list of choice options and their IDs in the following format:\n\nid|option\n\nA choice option ID is not visible to respondents and can be used in conditional rules."
    fastEntryPlaceholder: "Та дараах форматын дагуу өгөгдлийг оруулж болно:\nvalue1|text\nvalue2",
    // "Please select the action"
    conditionActionEmpty: "Үйлдэл сонгоно уу",
    // "Select a question..."
    conditionSelectQuestion: "Асуулт сонгох...",
    // "Select a page..."
    conditionSelectPage: "Хуудас сонгох...",
    // "Select a panel..."
    conditionSelectPanel: "Панел сонгох...",
    // "Press ctrl+space to get expression completion hint"
    aceEditorHelp: "ctrl+space дарж илэрхийлэл биелэгдэх сануулга харах.",
    // "Review before submit"
    showPreviewBeforeComplete: "Санал асуулга явуулхаас өмнө хариултуудыг урьдчилж харах",
    // [Auto-translated] "Enabled by a condition"
    overridingPropertyPrefix: "Нөхцөлөөр боломжтой",
    // [Auto-translated] "Reset"
    resetToDefaultCaption: "Дахин тохируулах",
    // "Please enter a value"
    propertyIsEmpty: "Утга оруулна уу",
    // "Please enter a unique value"
    propertyIsNoUnique: "Дахин давтагдахгүй утга оруулна уу",
    // "Please enter a unique name"
    propertyNameIsNotUnique: "Өөр нэр оруулна уу",
    // "Do not use reserved words: \"item\", \"choice\", \"panel\", \"row\"."
    propertyNameIsIncorrect: "\"Item\", \"монгол\", \"panel\", \"row\" гэсэн үгсийн нөөц үгийг бүү хэрэглэ.",
    // "You don't have any items yet"
    listIsEmpty: "Одоогоор ямар ч зүйл ороогүй байна",
    // "You don't have any choices yet"
    "listIsEmpty@choices": "Одоогор ямар ч сонголт ороогүй байна",
    // [Auto-translated] "No custom rating values"
    "listIsEmpty@rateValues": "Захиалгат үнэлгээний утга байхгүй",
    // [Auto-translated] "No custom labels"
    "listIsEmpty@customLabels": "Захиалгат шошго байхгүй",
    // [Auto-translated] "No areas"
    "listIsEmpty@areas": "Бүс нутаг байхгүй",
    // [Auto-translated] "No columns"
    "listIsEmpty@columns": "Баганагүй",
    // [Auto-translated] "No layout columns"
    "listIsEmpty@gridLayoutColumns": "Зохион байгуулалтын баганууд байхгүй",
    // [Auto-translated] "No rows"
    "listIsEmpty@rows": "Маргаангүй",
    // [Auto-translated] "No validation rules"
    "listIsEmpty@validators": "Баталгаажуулалтын дүрэмгүй",
    // [Auto-translated] "No custom variables"
    "listIsEmpty@calculatedValues": "Захиалгат хувьсагч байхгүй",
    // [Auto-translated] "No triggers"
    "listIsEmpty@triggers": "Триггергүй",
    // [Auto-translated] "No conditional markup"
    "listIsEmpty@completedHtmlOnCondition": "Нөхцөлт тэмдэглэгээ байхгүй",
    // [Auto-translated] "No links"
    "listIsEmpty@navigateToUrlOnCondition": "Холбоос байхгүй",
    // [Auto-translated] "No pages"
    "listIsEmpty@pages": "Хуудас байхгүй",
    // [Auto-translated] "No sort levels"
    "listIsEmpty@sortCriteria": "Сортлох түвшин байхгүй",
    // [Auto-translated] "No presets"
    "listIsEmpty@filterPresets": "Урьдчилсан тохиргоо байхгүй",
    // [Auto-translated] "No fields"
    "listIsEmpty@filterFields": "Талбар байхгүй",
    // "Add new choice"
    "addNew@choices": "Сонголт оруулах",
    // [Auto-translated] "Add rating value"
    "addNew@rateValues": "Үнэлгээний үнэ цэнийг нэмэх",
    // [Auto-translated] "Add label"
    "addNew@customLabels": "Шошго нэмэх",
    // [Auto-translated] "Add area"
    "addNew@areas": "Талбай нэмэх",
    // [Auto-translated] "Add column"
    "addNew@columns": "Багана нэмэх",
    // [Auto-translated] "Add row"
    "addNew@rows": "Мөр нэмэх",
    // [Auto-translated] "Add rule"
    "addNew@validators": "Дүрэм нэмэх",
    // [Auto-translated] "Add variable"
    "addNew@calculatedValues": "Хувьсагч нэмэх",
    // [Auto-translated] "Add trigger"
    "addNew@triggers": "Триггер нэмэх",
    // [Auto-translated] "Add markup"
    "addNew@completedHtmlOnCondition": "Тэмдэглэгээ нэмэх",
    // [Auto-translated] "Add link"
    "addNew@navigateToUrlOnCondition": "Холбоос нэмэх",
    // [Auto-translated] "Add page"
    "addNew@pages": "Хуудас нэмэх",
    // [Auto-translated] "Add sort level"
    "addNew@sortCriteria": "Сорт түвшин нэмэх",
    // [Auto-translated] "Add preset"
    "addNew@filterPresets": "Урьдчилсан тохиргоо нэмэх",
    // [Auto-translated] "Add field"
    "addNew@filterFields": "Талбар нэмэх",
    // "Value"
    value: "Утга",
    // "Text"
    text: "Текст",
    // "Image or video file URL"
    imageLink: "Зураг эсвэл видео линк",
    // "URL"
    url: "Үйлчилгээний линк",
    // "Path to data"
    path: "Үйлчилгэний хүрээнд өгөгдөлд хүрэх зам",
    choicesbyurl: {
      // [Auto-translated] "Web service URL"
      url: "Вэб үйлчилгээний URL",
      // "Get value to store from the following property"
      valueName: "Утгуудыг дарагийн JSON талбараас авах"
    },
    // "Get value to display from the following property"
    titleName: "Үзүүлэн текстүүдийг дараагийн JSON талбараас авах",
    // "Get file URLs from the following property"
    imageLinkName: "Зургийн линкийг дараагийн JSON талбараас",
    // "Accept empty response"
    allowEmptyResponse: "Хоосон хариулт зөвшөөрөх",
    // "Survey Title"
    surveyTitlePlaceholder: "Санал асуулгын гарчиг",
    // "Page {num}"
    pageTitlePlaceholder: "Хуудас {num}",
    // [Auto-translated] "Panel Title"
    panelTitlePlaceholder: "Панелийн гарчиг",
    // [Auto-translated] "Start Page"
    startPageTitlePlaceholder: "Эхлэх хуудас",
    // "Description"
    descriptionPlaceholder: "Тайлбар",
    // "Description"
    surveyDescriptionPlaceholder: "Тайлбар",
    // "Description"
    pageDescriptionPlaceholder: "Тайлбар",
    // [Auto-translated] "Wrap choices"
    textWrapEnabled: "Боолт сонголт",
    // "Enable the \"Other\" option"
    showOtherItem: "Өөр сонголт зөвшөөрөх",
    // "Rename the \"Other\" option"
    otherText: "Өөр сонголтын текст",
    // "Enable the \"None\" option"
    showNoneItem: "None сонголтыг зөвшөөрөх",
    // [Auto-translated] "Enable the \"Refuse to Answer\" option"
    showRefuseItem: "\"Хариулахаас татгалзах\" сонголтыг идэвхжүүл",
    // [Auto-translated] "Enable the \"Don't Know\" option"
    showDontKnowItem: "\"Don't Know\" сонголтыг идэвхжүүл",
    // "Rename the \"None\" option"
    noneText: "None сонголтын текст",
    // "Enable the \"Select All\" option"
    showSelectAllItem: "Бүгдийг сонгохыг зөвшөөрөх",
    // "Rename the \"Select All\" option"
    selectAllText: "Бүгдийг сонгох",
    // "Minimum value for auto-generated items"
    choicesMin: "Автоматаар үүсэх элементийн хамгийн бага утга",
    // "Maximum value for auto-generated items"
    choicesMax: "Автоматаар үүсэх элементийн хамгийн их утга",
    // "Step value for auto-generated items"
    choicesStep: "Автоматаар үүсэх элементийн алхам",
    // "Name"
    name: "Нэр",
    // "Title"
    title: "Гарчиг",
    // "Cell input type"
    cellType: "Нүдний төрөл",
    // "Column count"
    colCount: "Баганы тоо",
    // "Choice order"
    choicesOrder: "Сонголтыг эрэмбэлэх дараалал",
    // [Auto-translated] "Allow custom choices"
    allowCustomChoices: "Өөрийн сонголтыг хийх боломж олгох",
    // [Auto-translated] "\"Create Custom Choice\" command text"
    createCustomChoiceText: "\"Create Custom Choice\" командын текст",
    // "Visible"
    visible: "Харагдана",
    // "Required"
    isRequired: "Заавал бөглөх",
    // [Auto-translated] "Require a positive answer"
    requireTrue: "Эерэг хариулт шаардаарай",
    // [Auto-translated] "Mark as required"
    markRequired: "Шаардлагын дагуу тэмдэглэгээ хийх",
    // [Auto-translated] "Remove the required mark"
    removeRequiredMark: "Шаардлагатай тэмдэглэгээг хасах",
    // "Require an answer in each row"
    eachRowRequired: "Бүх мөрөнд хариулт шаардах",
    // [Auto-translated] "Prevent duplicate responses in rows"
    eachRowUnique: "Дараалалд хувилж хариу үйлдэл үзүүлэхээс сэргийлнэ",
    // "Error message for required questions"
    requiredErrorText: "Заавал бөглөх талбарыг бөглөөгүй байна",
    // [Auto-translated] "Error message when Yes is required"
    requireTrueErrorText: "Шаардлагатай үед алдааны мессеж гарах",
    // "Display the question on a new line"
    startWithNewLine: "Асуултыг шинэ мөрөнд харуулах",
    // "Rows"
    rows: "Мөр",
    // "Columns"
    cols: "Багана",
    // "Placeholder text within input field"
    placeholder: "Оролтын жишээ утга",
    // "Show preview area"
    showPreview: "Урьдчилан харах хэсгийг харуулах",
    // "Store file content in JSON result as text"
    storeDataAsText: "JSON үр дүнд файлын агуулгыг текст хэлбэрээр хадгалах",
    // "Maximum file size (in bytes)"
    maxSize: "Файлын дээд хэмжээ (байтаар)",
    // [Auto-translated] "Maximum number of files"
    maxFiles: "Файлын хамгийн их тоо",
    // "Row count"
    rowCount: "Мөрний тоо",
    // [Auto-translated] "Rows per page"
    pageSize: "Хуудас тутамд мөр",
    // [Auto-translated] "Allow users to sort rows"
    allowSort: "Хэрэглэгчдэд мөрүүдийг эрэмбэлэх боломж олгох",
    // [Auto-translated] "Maximum sort levels"
    maxSortLevel: "Хамгийн их ангиллын түвшин",
    // [Auto-translated] "Default sort order"
    sortCriteria: "Анхдагч эрэмбэрийн дараалал",
    // [Auto-translated] "Show sort bar"
    showSortBar: "Шоу ангиллын бар",
    // "Columns layout"
    columnLayout: "Баганы зохион байгуулалт",
    // "\"Add Row\" button alignment"
    addRowButtonLocation: "Мөр нэмэх товчны байршил",
    // [Auto-translated] "Transpose rows to columns"
    transposeData: "Багануудад транспозын эгнээ",
    // "\"Add Row\" button text"
    addRowText: "Мөр нэмэх",
    // "\"Remove Row\" button text"
    removeRowText: "Мөр устгах",
    // [Auto-translated] "Input field title pattern"
    singleInputTitleTemplate: "Оролт талбайн гарчгийн загвар",
    // "Minimum rating value"
    rateMin: "Хамгийн бага утга",
    // "Maximum rating value"
    rateMax: "Хамгийн их утга",
    // "Step value"
    rateStep: "Алхам",
    // "Minimum value label"
    minRateDescription: "Хамгийн бага утгын тайлбар",
    // "Maximum value label"
    maxRateDescription: "Хамгийн их утгын тайлбар",
    // "Input type"
    inputType: "Оролтын төрөл",
    // "Default Answer"
    defaultValue: "Үндсэн хариулт",
    // "Default texts"
    cellsDefaultRow: "Үндсэн текст",
    // "Maximum character limit"
    maxLength: "Дээд урт (тэмдэгтээр)",
    // "and"
    and: "бас",
    // "or"
    or: "эсвэл",
    // "Remove"
    remove: "Устгах",
    // "Add Condition"
    addCondition: "Нөхцөл нэмэх",
    // "Select a question to start configuring conditions."
    emptyLogicPopupMessage: "Нөхцөл тохируулахын тулд асуултыг сонгоно уу.",
    // "If"
    if: "Хэрэв",
    // "then"
    then: "бол",
    // "Target question"
    setToName: "Зорилтот асуулт",
    // "Question to copy answer from"
    fromName: "Хариулт хуулах асуулт",
    // "Question to skip to"
    gotoName: "Үсэрч очих асуулт",
    // "Rule is incorrect"
    ruleIsNotSet: "Дүрэм буруу байна",
    // "Add to the survey results"
    includeIntoResult: "Санал асуулгын үр дүнд оруулах",
    // [Auto-translated] "Calculate only on survey completion"
    calculateOnComplete: "Зөвхөн судалгаа дууссан үед тооцоолох",
    // "Make the title and description visible"
    showTitle: "Гарчиг харуулах",
    // "Select a survey language"
    locale: "Санал асуулгын хэл",
    // "Select device type"
    simulator: "Төхөөрөмжийн төрөл сонгоно уу",
    // "Switch to landscape orientation"
    landscapeOrientation: "Хэвтээ байрлалд шилжих",
    // "Switch to portrait orientation"
    portraitOrientation: "Босоо байрлалд шилжих",
    // "Clear hidden question values"
    clearInvisibleValues: "Харагдахгүй утгыг цэвэрлэх",
    // "Limit to one response"
    cookieName: "Cookie name",
    // "Auto-save survey progress on page change"
    partialSendEnabled: "Хэсэгчилсэн санал асуулгын явцыг хадгалах",
    // "Save the \"Other\" option value as a separate property"
    storeOthersAsComment: "Бусад утгыг тусдаа талбарт хадгалах",
    // "Show page titles"
    showPageTitles: "Хуудасны гарчиг харуулах",
    // "Show page numbers"
    showPageNumbers: "Хуудасны тоо харуулах",
    // "\"Previous Page\" button text"
    pagePrevText: "Өмнөх хуудас - харагдах бичиг",
    // "\"Next Page\" button text"
    pageNextText: "Дараагийн хуудас - харагдах бичиг",
    // "\"Complete Survey\" button text"
    completeText: "Санал асуулга амжиллттай бөглөгдсөн - харагдах бичиг",
    // "\"Review Answers\" button text"
    previewText: "Хариулт урьдчилж харах - харагдах бичиг",
    // [Auto-translated] "Show the preview page in navigation"
    showPreviewInNavigation: "Навигацид урьдчилан харах хуудсыг харуулах",
    // [Auto-translated] "Preview page title in navigation"
    previewNavigationTitle: "Навигацид хуудасны гарчгийг урьдчилан харах",
    // "\"Edit Answer\" button text"
    editText: "Хариулт засах харагдах бичиг",
    // "\"Start Survey\" button text"
    startSurveyText: "Санал асуулга эхлэх үед харагдах бичиг",
    // "Show navigation buttons"
    showNavigationButtons: "Чиглүүлгийн товчийн байрлал",
    // [Auto-translated] "Navigation buttons alignment"
    navigationButtonsLocation: "Навигацийн товчлууруудын байрлал",
    // "Show the \"Previous Page\" button"
    showPrevButton: "Өмнөх хуудасны товч харуулах",
    // "First page is a start page"
    firstPageIsStartPage: "Эхлэх хуудас нь эхний хуудас байна",
    // "Show the \"Thank You\" page"
    showCompletePage: "Санал асуулга амжилттай бөглөгдсөн хуудсыг харуулах",
    // "Auto-advance to the next page"
    autoAdvanceEnabled: "Дараагийн хуудас руу автоматаар шилжих",
    // [Auto-translated] "Complete the survey automatically"
    autoAdvanceAllowComplete: "Судалгааг автоматаар дуусгах",
    // "Show the progress bar"
    showProgressBar: "Явцын мөрний байршил",
    // [Auto-translated] "Progress bar alignment"
    progressBarLocation: "Progress bar alignment",
    // "Question title alignment"
    questionTitleLocation: "Асуултын гарчгийн байршил",
    // "Question title width"
    questionTitleWidth: "Асуулт нэрийн өргөн",
    // "Required symbol(s)"
    requiredMark: "Шаардлагатай тэмдэг(үүд)",
    // "Question title template, default is: '{no}. {require} {title}'"
    questionTitleTemplate: "Асуултын гарчигны загвар, үндсэн нь: '{үгүй}. {шаардах} {гарчиг}'",
    // "Error message alignment"
    questionErrorLocation: "Алдааны мэдэгдлийн байршил",
    // "Focus first question on a new page"
    autoFocusFirstQuestion: "Эхний асуултыг шинэ хуудсанд төвлөрүүлэх",
    // [Auto-translated] "Enable choice shortcuts"
    choiceShortcutsEnabled: "Сонголтын богино замыг идэвхжүүлэх",
    // [Auto-translated] "Show formatting toolbar"
    toolbarVisibility: "Форматлах хэрэгслийн самбарыг харуулах",
    // [Auto-translated] "Show keyboard hints"
    showKeyboardHints: "Гарын таавар үзүүл",
    // "Question order"
    questionOrder: "Хуудас дээрх элементийн дараалал",
    // "Time limit to complete the survey"
    timeLimit: "Санал асуулга бөглөж дуусах хугацаа (секундээр)",
    // "Time limit to complete one page"
    timeLimitPerPage: "Нэг хуудас бөглөж дуусах хугацаа (секундээр)",
    // [Auto-translated] "Use a timer"
    showTimer: "Цаг хэмжигч ашигла",
    // "Timer alignment"
    timerLocation: "Тоолуурын байршил",
    // "Timer mode"
    timerInfoMode: "Тоолуурын горим",
    // "Enable entry addition"
    allowAddPanel: "Панел нэмэхийг зөвшөөрөх",
    // "Enable entry removal"
    allowRemovePanel: "Панел хасахыг зөвшөөрөх",
    // "\"Add Entry\" button text"
    addPanelText: "Панел товчийн текст нэмэх",
    // "\"Remove Entry\" button text"
    removePanelText: "Панел товчийн текст хасах",
    // "Show all elements on one page"
    isSinglePage: "Бүх элементийг нэг хуудас дээр харуулах",
    // "HTML markup"
    html: "HTML тэмдэглэгээ",
    // "Answer"
    setValue: "Хариулт",
    // "Storage format"
    dataFormat: "Зургийн формат",
    // "Enable row addition"
    allowAddRows: "Мөр нэмэхийг зөвшөөрөх",
    // "Enable row removal"
    allowRemoveRows: "Мөр хасахыг зөвшөөрөх",
    // "Enable row reordering"
    allowRowReorder: "Мөр чирэхийг зөвшөөрөх",
    // "Does not apply if you specify the exact display area width or height."
    responsiveImageSizeHelp: "Зургийн өндөр, өргөнийг зааж өгсөн үед хамаарахгүй.",
    // "Minimum display area width"
    minImageWidth: "Зургийн өргөний хамгийн бага хэмжээ",
    // "Maximum display area width"
    maxImageWidth: "Зургийн өргөний хамгийн их хэмжээ",
    // "Minimum display area height"
    minImageHeight: "Зургийн өндрийн хамгийн бага хэмжээ",
    // "Maximum display area height"
    maxImageHeight: "Зургийн өндрийн хамгийн их хэмжээ",
    // "Minimum value"
    minValue: "Хамгийн бага утга",
    // "Maximum value"
    maxValue: "Хамгийн их утга",
    // [Auto-translated] "Case insensitive"
    caseInsensitive: "Кейс үл мэдрэмтгий",
    // "Minimum length (in characters)"
    minLength: "Хамгийн бага урт (тэмдэгтээр)",
    // "Allow digits"
    allowDigits: "Тоо зөвшөөрөх",
    // "Minimum count"
    minCount: "Хамгийн бага тоо",
    // "Maximum count"
    maxCount: "Хамгийн их тоо",
    // "Regular expression"
    regex: "Тогтмол илэрхийлэл",
    surveyvalidator: {
      // [Auto-translated] "Notification message for invalid input"
      text: "Буруу оролтод мэдэгдэл",
      // [Auto-translated] "Valid when"
      expression: "Хүчинтэй үед",
      // [Auto-translated] "Notification type"
      notificationType: "Мэдэгдлийн төрөл",
      // [Auto-translated] "Maximum length (in characters)"
      maxLength: "Хамгийн их урт (үсгээр)"
    },
    // "Total row header"
    totalText: "Нийт мөр",
    // "Aggregation method"
    totalType: "Нийт төрөл",
    // "Total value expression"
    totalExpression: "Нийт илэрхийлэл",
    // "Total value display format"
    totalDisplayStyle: "Нийт утгыг харуулах загвар",
    // "Currency"
    totalCurrency: "Мөнгөн тэмдэгт",
    // "Formatted string"
    totalFormat: "Хэлбэржүүлсэн текст",
    // "Survey logo"
    logo: "Лого (URL эсвэл base64 кодлосон мөр)",
    // "Survey layout"
    questionsOnPageMode: "Санал асуулгын бүтэц",
    // "Restrict answer length"
    maxTextLength: "Хариултын хамгийн их урт(тэмдэгтээр)",
    // "Restrict comment length"
    maxCommentLength: "Хариултын хамгийн бага урт(тэмдэгтээр)",
    // [Auto-translated] "Comment area height (in lines)"
    commentAreaRows: "Тайлбар хэсгийн өндөр (мөрөнд)",
    // "Auto-expand text areas"
    autoGrowComment: "Шаардлагатай үед санал сэтгэгдлийн хэсгийг өргөсгөх",
    // [Auto-translated] "Allow users to resize text areas"
    allowResizeComment: "Хэрэглэгчдэд текстийн газруудыг дахин ашиглах боломж олго",
    // "Update input field values"
    textUpdateMode: "Текст асуултын утгыг шинэчлэх",
    // [Auto-translated] "Input mask type"
    maskType: "Оролтын багны төрөл",
    // "Set focus on the first invalid answer"
    autoFocusFirstError: "Анхны буруу хариулт руу чиглүүлэх",
    // "Run validation"
    checkErrorsMode: "Баталгаажуулалт ажиллуулах",
    // [Auto-translated] "Validate empty fields on lost focus"
    validateVisitedEmptyFields: "Алдагдсан фокус дээр хоосон талбайг баталгаажуулах",
    // "Redirect to an external link after submission"
    navigateToUrl: "URL-рүү чиглүүлэх",
    // "Dynamic external link"
    navigateToUrlOnCondition: "Динамик URL",
    // "Markup to show if the user already filled out this survey"
    completedBeforeHtml: "Хэрэглэгч санал асуулгыг бөглөсөн байх үед харуулах тэмдэглэгээ",
    // "\"Thank You\" page markup"
    completedHtml: "Санал асуулга амжилттай бөглөгдсөн үед харуулах тэмдэглэгээ",
    // "Dynamic \"Thank You\" page markup"
    completedHtmlOnCondition: "Санал асуулга амжилттай бөглөгдсөн үед харуулах динамик тэмдэглэгээ",
    // "Markup to show while survey model is loading"
    loadingHtml: "Судалгааны загвар ачааллаж байх үед харуулах тэмдэглэгээ",
    // "Comment area text"
    commentText: "Санал сэтгэгдлийн хэсгийн текст",
    // "Autocomplete type"
    autocomplete: "Автоматаар бөглөх төрөл",
    // "Label for \"True\""
    labelTrue: "\"Тийм\" шошго",
    // "Label for \"False\""
    labelFalse: "\"Үгүй\" шошго",
    // "Show the Clear button"
    allowClear: "Цэвэрлэх товч харуулах",
    // [Auto-translated] "Search mode"
    searchMode: "Хайлтын режим",
    // "Display format"
    displayStyle: "Утга харуулах хэв маяг",
    // "Formatted string"
    format: "Хэлбэржүүлсэн текст",
    // "Maximum fractional digits"
    maximumFractionDigits: "Оронгийн нарийвчлалын дээд утга",
    // "Minimum fractional digits"
    minimumFractionDigits: "Оронгийн нарийвчлалын доод утга",
    // "Display grouping separators"
    useGrouping: "Бүлэг тусгаарлагчийг харуулах",
    // "Enable multiple file upload"
    allowMultiple: "Олон файл зөвшөөрөх",
    // "Preview uploaded images"
    allowImagesPreview: "Зургуудыг урьдчилж харах",
    // [Auto-translated] "Accepted file categories"
    acceptedCategories: "Хүлээн зөвшөөрөгдсөн файлын ангилал",
    // [Auto-translated] "Additional file extensions"
    acceptedTypes: "Нэмэлт файлын өргөтгөлүүд",
    // "Wait for upload to complete"
    waitForUpload: "Файл байршуулж дуустал хүлээх",
    // "Row details alignment"
    detailPanelMode: "Нарийвчилсан панелийн байршил",
    // "Minimum row count"
    minRowCount: "Хамгийн бага мөрний тоо",
    // "Maximum row count"
    maxRowCount: "Хамгийн их мөрний тоо",
    // [Auto-translated] "Row count expression"
    rowCountExpression: "Мөрийн тооны илэрхийлэл",
    // "Confirm row removal"
    confirmDelete: "Мөр устгахыг батлах",
    // "Confirmation message"
    confirmDeleteText: "Баталгаажуулах мессеж",
    // "Initial number of entries"
    panelCount: "Панелийн эхлэх тоо",
    // "Minimum number of entries"
    minPanelCount: "Хамгийн бага панелийн тоо",
    // "Maximum number of entries"
    maxPanelCount: "Хамгийн их панелийн тоо",
    // [Auto-translated] "Entry count expression"
    panelCountExpression: "Оролт тооны илэрхийлэл",
    // "Initial entry state"
    panelsState: "Дотоод панелийн өргөссөн төлөв",
    // "\"Previous Entry\" button text"
    prevPanelText: "Өмнөх панелийн товч",
    // "\"Next Entry\" button text"
    nextPanelText: "Дараагийн панелийн товч",
    // "\"Remove Entry\" button alignment"
    removePanelButtonLocation: "Панел устгах товчны байршил",
    // "Hide the question if it has no rows"
    hideIfRowsEmpty: "Мөр байхгүй тохиолдолд асуултыг нуух",
    // "Hide columns if there are no rows"
    hideColumnsIfEmpty: "Мөр байхгүй тохиолдолд баганыг нуух",
    // "Custom rating values"
    rateValues: "Хэрэглэгчийн үнэлгээний утгууд",
    // [Auto-translated] "Rating count"
    rateCount: "Рейтингийн тоо",
    // [Auto-translated] "Rating configuration"
    autoGenerate: "Рейтингийн тохиргоо",
    slider: {
      // [Auto-translated] "Min value"
      min: "Хамгийн бага үнэ",
      // [Auto-translated] "Max value"
      max: "Дээд хэмжээний хэмжээ",
      // [Auto-translated] "Step value"
      step: "Алхамын үнэ цэнэ",
      // [Auto-translated] "Show scale labels"
      showLabels: "Жинлүүрийн шошгыг үзүүлэх",
      // [Auto-translated] "Show tooltips"
      tooltipVisibility: "Tooltips",
      // [Auto-translated] "Allow thumb crossing"
      allowSwap: "Эрхий хуруугаа гаталахыг зөвшөөрөх",
      // [Auto-translated] "Number of auto-generated labels"
      labelCount: "Автоматаар үүсгэсэн шошгоны тоо",
      // [Auto-translated] "Min value expression"
      minValueExpression: "Хамгийн бага илэрхийлэл",
      // [Auto-translated] "Max value expression"
      maxValueExpression: "Хамгийн их хэмжээний илэрхийлэл",
      // [Auto-translated] "Scale labels configuration"
      autoGenerate: "Шошгоны тохиргоог хэмжих",
      // [Auto-translated] "Slider type"
      sliderType: "Слайдерын төрөл",
      // [Auto-translated] "Min range length"
      minRangeLength: "Хамгийн бага диапазонын урт",
      // [Auto-translated] "Max range length"
      maxRangeLength: "Хамгийн их зайны урт",
      // [Auto-translated] "Custom labels"
      customLabels: "Custom labels",
      // [Auto-translated] "Label format"
      labelFormat: "Шошгоны хэлбэр",
      // [Auto-translated] "Tooltip format"
      tooltipFormat: "Tooltip формат"
    },
    imagemap: {
      // [Auto-translated] "Image URL"
      imageLink: "Зурагны URL",
      // [Auto-translated] "Areas"
      areas: "Бүс нутгууд",
      // [Auto-translated] "Allow multiple selections"
      multiSelect: "Олон сонголтыг зөвшөөрөх",
      // [Auto-translated] "Value property name"
      valuePropertyName: "Үнэ цэнийн өмчийн нэр",
      // [Auto-translated] "Shape"
      shape: "Хэлбэр",
      // [Auto-translated] "Idle fill color"
      idleFillColor: "Чөлөөт дүүргэлтийн өнгө",
      // [Auto-translated] "Idle stroke color"
      idleStrokeColor: "Сул өнгийн өнгө",
      // [Auto-translated] "Idle stroke width"
      idleStrokeWidth: "Хоосон цохилтын өргөн",
      // [Auto-translated] "Hover fill color"
      hoverFillColor: "Хөвөх хавчны дүүргэлтийн өнгө",
      // [Auto-translated] "Hover stroke color"
      hoverStrokeColor: "Хөвөх зургийн өнгө",
      // [Auto-translated] "Hover stroke width"
      hoverStrokeWidth: "Хөвөх цохилтын өргөн",
      // [Auto-translated] "Selected fill color"
      selectedFillColor: "Сонгогдсон дүүргэлтийн өнгө",
      // [Auto-translated] "Selected stroke color"
      selectedStrokeColor: "Сонгогдсон зургийн өнгө",
      // [Auto-translated] "Selected stroke width"
      selectedStrokeWidth: "Сонгогдсон цохилтын өргөн",
      // [Auto-translated] "Maximum selected areas"
      maxSelectedAreas: "Хамгийн их сонгогдсон бүсүүд",
      // [Auto-translated] "Minimum selected areas"
      minSelectedAreas: "Хамгийн бага сонгогдсон бүсүүд"
    },
    imagemaparea: {
      // [Auto-translated] "Value"
      value: "Үнэ цэн",
      // [Auto-translated] "Shape"
      shape: "Хэлбэр",
      // [Auto-translated] "Coordinates"
      coords: "Координатууд",
      // [Auto-translated] "Idle fill color"
      idleFillColor: "Чөлөөт дүүргэлтийн өнгө",
      // [Auto-translated] "Idle stroke color"
      idleStrokeColor: "Сул өнгийн өнгө",
      // [Auto-translated] "Idle stroke width"
      idleStrokeWidth: "Хоосон цохилтын өргөн",
      // [Auto-translated] "Hover fill color"
      hoverFillColor: "Хөвөх хавчны дүүргэлтийн өнгө",
      // [Auto-translated] "Hover stroke color"
      hoverStrokeColor: "Хөвөх зургийн өнгө",
      // [Auto-translated] "Hover stroke width"
      hoverStrokeWidth: "Хөвөх цохилтын өргөн",
      // [Auto-translated] "Selected fill color"
      selectedFillColor: "Сонгогдсон дүүргэлтийн өнгө",
      // [Auto-translated] "Selected stroke color"
      selectedStrokeColor: "Сонгогдсон зургийн өнгө",
      // [Auto-translated] "Selected stroke width"
      selectedStrokeWidth: "Сонгогдсон цохилтын өргөн"
    },
    file: {
      // [Auto-translated] "Image height"
      imageHeight: "Зургийн өндөр",
      // [Auto-translated] "Image width"
      imageWidth: "Зургийн өргөн",
      // [Auto-translated] "Confirm file deletion"
      confirmDelete: "Файл устгахыг баталгаажуулна"
    },
    // "Hide the question if it has no choices"
    hideIfChoicesEmpty: "Сонголтгүй бол асуултыг нуух",
    // "Minimum width"
    minWidth: "Хамгийн бага өргөн (CSS хүлээн зөвшөөрсөн утга)",
    // "Maximum width"
    maxWidth: "Хамгийн их өргөн (CSS хүлээн зөвшөөрсөн утга)",
    // "Width"
    width: "Өргөн (CSS хүлээн зөвшөөрсөн утга)",
    // "Show column headers"
    showHeader: "Баганы гарчигийг харуулах",
    // "Show horizontal scrollbar"
    horizontalScroll: "Хэвтээ гүйлгэх мөр харуулах",
    // "Minimum column width"
    columnMinWidth: "Баганы хамгийн бага утга (CSS хүлээн зөвшөөрсөн утга)",
    // "Row header width"
    rowTitleWidth: "Мөрийн гарчгийн утга (CSS хүлээн зөвшөөрсөн утга)",
    // "Value to store when \"True\" is selected"
    valueTrue: "Үнэн утга",
    // "Value to store when \"False\" is selected"
    valueFalse: "Худал утга",
    // "\"Value is below minimum\" error message"
    minErrorText: "Хамгийн бага утгаас бага байна! алдааны мэдэгдэл",
    // "\"Value exceeds maximum\" error message"
    maxErrorText: "Хамгийн их утгаас их байна! алдааны мэдэгдэл",
    // [Auto-translated] "\"Value does not match step size\" error message"
    stepErrorText: "\"Утга алхмын хэмжээтэй таарахгүй байна\" алдааны мэдэгдэл",
    // "\"Empty comment\" error message"
    otherErrorText: "Хоосон санал хүсэлт! алдааны мэдэгдэл",
    // "Error message for duplicate responses"
    keyDuplicationError: "Давтагдсан утга! алдааны мэдэгдэл",
    // [Auto-translated] "Minimum choices to select"
    minSelectedChoices: "Хамгийн бага сонголтууд",
    // "Maximum choices to select"
    maxSelectedChoices: "Хамгийн ихдээ сонгох боломжийн тоо",
    // "Logo width"
    logoWidth: "Логоны өргөн (CSS хүлээн зөвшөөрсөн утга)",
    // "Logo height"
    logoHeight: "Логөны өндөр (CSS хүлээн зөвшөөрсөн утга)",
    // "Read-only"
    readOnly: "Зөвхөн унших",
    // [Auto-translated] "Read-only mode"
    readOnlyMode: "Зөвхөн унших горим",
    // "Disable the read-only mode if"
    enableIf: "Засах боломжтой хэрэв",
    // "\"No rows\" message"
    noRowsText: "\"Мөр байхгүй байна!\" мэдэгдэл",
    // "Separate special choices"
    separateSpecialChoices: "Тусгай сонголтуудыг салгах (Аль нь ч биш, Бусад, Бүгдийг сонгох)",
    // "Copy choices from the following question"
    choicesFromQuestion: "Дараах асуултаас сонголтуудыг хуулах.",
    // "Which choice options to copy"
    choicesFromQuestionMode: "Аль сонголтуудыг хуулах вэ?",
    // [Auto-translated] "Use values from the following matrix column or panel question as choice IDs"
    choiceValuesFromQuestion: "Дараах матрицын багана эсвэл панелийн асуултын үнэт зүйлсийг сонголтын ID болгон ашигла",
    // [Auto-translated] "Use values from the following matrix column or panel question as choice texts"
    choiceTextsFromQuestion: "Дараах матрицын багана эсвэл панелийн асуултын үнэт зүйлсийг сонголтын текст болгон ашигла",
    // [Auto-translated] "Display page titles in the progress bar"
    progressBarShowPageTitles: "Явцын самбар дээр хуудасны гарчгийг харуул",
    // [Auto-translated] "Display navigation text in the progress bar"
    progressBarShowNavigationText: "Навигацийн текстийг явцын самбар дээр харуулна уу",
    // [Auto-translated] "Navigation text alignment"
    progressBarNavigationTextLocation: "Навигацийн текстийн тэнцвэржүүлэлт",
    // [Auto-translated] "Display page numbers in the progress bar"
    progressBarShowPageNumbers: "Явцын самбар дээр хуудасны дугаарыг харуул",
    // "Add a comment box"
    showCommentArea: "Санал хүсэлтийн хэсэг харуулах",
    // "Placeholder text for the comment box"
    commentPlaceholder: "Санал хүсэлтийн хэсэг",
    // "Show the labels as extreme values"
    displayRateDescriptionsAsExtremeItems: "Display rate descriptions as extreme values",
    // "Row order"
    rowOrder: "Мөрний дараалал",
    // "Nested column count"
    columnColCount: "Шаталсан баганын тоо",
    // "Correct Answer"
    correctAnswer: "Зөв хариулт",
    // "Default Values"
    defaultPanelValue: "Үндсэн утга",
    // "Cell Texts"
    cells: "Нүдний текст",
    // [Auto-translated] "Select a file or paste a file link..."
    fileInputPlaceholder: "Файл сонгох эсвэл файлын холбоосыг наа...",
    // "Prevent duplicate responses in the following column"
    keyName: "Түлхүүр багана",
    itemvalue: {
      // [Auto-translated] "Make the option visible if"
      visibleIf: "Хэрэв сонголтыг ил тод болго",
      // [Auto-translated] "Make the option selectable if"
      enableIf: "Сонголтыг сонговол"
    },
    "itemvalue@rows": {
      // [Auto-translated] "Make the row visible if"
      visibleIf: "Хэрэв эгнээг ил гаргах",
      // [Auto-translated] "Make the row editable if"
      enableIf: "Хэрэв эгнээг хянан засварлах боломжтой болго"
    },
    imageitemvalue: {
      // "Alt text"
      text: "Тайлбар"
    },
    // "Logo alignment"
    logoPosition: "Логоны байршил",
    // [Auto-translated] "Preview mode"
    previewMode: "Урьдчилан харах хэлбэр",
    // [Auto-translated] "Enable grid layout"
    gridLayoutEnabled: "Grid layout-ийг идэвхжүүлэх",
    // [Auto-translated] "Grid columns"
    gridLayoutColumns: "Хүснэгтийн баганууд",
    // [Auto-translated] "Mask settings"
    maskSettings: "Маскийн тохиргоо",
    // [Auto-translated] "Row details error message alignment"
    detailErrorLocation: "Мөрийн нарийн ширийн зүйлс error message alignment",
    // Creator tabs
    tabs: {
      // "General"
      general: "Ерөнхий",
      // "HTML Editor"
      html: "HTML засварлагч",
      // "Columns"
      columns: "Багана",
      // "Rows"
      rows: "Мөр",
      // [Auto-translated] "Entries"
      entries: "Оролцогчид",
      // "Choice Options"
      choices: "Сонголт",
      // "Items"
      items: "Элемент",
      // "Visible If"
      visibleIf: "Харагдана хэрэв",
      // "Editable If"
      enableIf: "Засварлаж болно хэрэв",
      // "Required If"
      requiredIf: "Заавал бөглөх болох хэрэв",
      // "Rating Values"
      rateValues: "Утгыг үнэлэх",
      // [Auto-translated] "Slider Settings"
      sliderSettings: "Слайдерын тохиргоо",
      // [Auto-translated] "Filter Settings"
      filterSettings: "Шүүлтүүрийн тохиргоо",
      // [Auto-translated] "Filter Presets"
      filterPresets: "Шүүлтүүрийн урьдчилсан тохиргоонууд",
      // "Choices from a Web Service"
      choicesByUrl: "RESTful сервисийн сонголтууд",
      // "Numbering"
      numbering: "Дугаарлалт",
      // "Validators"
      validators: "Батлагч",
      // "Navigation"
      navigation: "Чиглүүлэгч",
      // "Question Settings"
      question: "Асуулт",
      // "Pages"
      pages: "Хуудас",
      // [Auto-translated] "Regional Formats"
      regionalFormat: "Бүс нутгийн форматууд",
      // "Quiz Mode"
      timer: "Тоолуур/Асуулт хариулт",
      // "Calculated Values"
      calculatedValues: "Тооцоолсон утга",
      // "Triggers"
      triggers: "Схемүүд",
      // "Title template"
      templateTitle: "Гарчигны загвар",
      // "Totals"
      totals: "Нийт",
      // "Conditions"
      logic: "Логик",
      // [Auto-translated] "Input Mask Settings"
      mask: "Оролт Маск тохиргоо",
      layout: {
        // [Auto-translated] "Panel Layout"
        panel: "Хавтангийн загвар",
        // [Auto-translated] "Layout"
        question: "Layout",
        // [Auto-translated] "Layout"
        base: "Layout"
      },
      // "Data"
      data: "Өгөгдөл",
      // "Validation"
      validation: "Батлах",
      // "Individual Cell Texts"
      cells: "Нүдний текст",
      // "\"Thank You\" Page"
      showOnCompleted: "Санал асуулга амжилттай бөглөгдлөө.",
      // "Logo in the Survey Header"
      logo: "Санал асуулгын гарчиг дахь лого",
      // "Expression"
      expression: "илэрхийлэл",
      // [Auto-translated] "Question Settings"
      questionSettings: "Асуултын тохиргоо",
      // "Header"
      header: "Толгойлогч",
      // "Background"
      background: "Ар талын",
      // "Appearance"
      appearance: "Харагдах байдал",
      // [Auto-translated] "Accent colors"
      accentColors: "Акцентын өнгө",
      // [Auto-translated] "Surface background"
      surfaceBackground: "Гадаргуу��ийн фон",
      // [Auto-translated] "Scaling"
      scaling: "Масштаблах",
      // "Others"
      others: "Бусад"
    },
    // "Items"
    items: "Элементүүд",
    // "Make choices visible if"
    choicesVisibleIf: "Сонголтууд харагдана хэрэв",
    // "Make choices selectable if"
    choicesEnableIf: "Сонголтууд сонгогдоно хэрэв",
    // "Increase the inner indent"
    innerIndent: "Дотоод догол мөр нэмэх",
    // [Auto-translated] "Use answers from the last entry as default"
    copyDefaultValueFromLastEntry: "Сүүлийн тайлбарын хариултуудыг стандарт болгон ашигла",
    // "Type expression here..."
    emptyExpressionPlaceHolder: "илэрхийлэлг энд бичнэ үү...",
    // "Clear hidden question values"
    clearIfInvisible: "Асуулт нуувал утгыг цэвэрлэх.",
    // "Store values in the following property"
    valuePropertyName: "Утгын шинж чанарын нэр",
    // "Enable search-as-you-type"
    searchEnabled: "Хайлтыг идэвхжүүлэх",
    // "Hide selected items"
    hideSelectedItems: "Сонгогдсон хэсгийг нуух",
    // "Collapse the dropdown upon selection"
    closeOnSelect: "Сонголт хийсэн үед доош буусан сонголтуудыг хаах",
    // "Vertical alignment within cells"
    verticalAlign: "Босоо эгнүүлэх",
    // "Alternate row colors"
    alternateRows: "Хувилбар мөрнүүд",
    // "Make columns visible if"
    columnsVisibleIf: "Баганууд харагдана хэрэв",
    // "Make rows visible if"
    rowsVisibleIf: "Мөрнүүд харагдана хэрэв",
    // "Placeholder text for the comment box"
    otherPlaceholder: "Санал асуулгын хэсэг",
    // [Auto-translated] "Placeholder text for Local file"
    filePlaceholder: "Local file-ийн placeholder text",
    // [Auto-translated] "Placeholder text for Camera"
    photoPlaceholder: "Camera-ийн placeholder text",
    // [Auto-translated] "Placeholder text for Local file or Camera"
    fileOrPhotoPlaceholder: "Local file эсвэл Camera-ийн placeholder text",
    // [Auto-translated] "Rating icon"
    rateType: "Рейтингийн тэмдэг",
    // [Auto-translated] "Ex.: https://api.example.com/books"
    url_placeholder: "Экс.: https://api.example.com/books",
    // [Auto-translated] "Ex.: categories.fiction"
    path_placeholder: "Экс.: categories.fiction",
    // [Auto-translated] "Ex.: a)"
    questionStartIndex_placeholder: "Экс.: а)",
    // [Auto-translated] "Ex.: 6in"
    width_placeholder: "Экс.: 6ин",
    // [Auto-translated] "Ex.: 600px"
    minWidth_placeholder: "Экс: 600px",
    // [Auto-translated] "Ex.: 50%"
    maxWidth_placeholder: "Экс: 50%",
    // "auto"
    imageHeight_placeholder: "автомат",
    // "auto"
    imageWidth_placeholder: "автомат",
    // [Auto-translated] "Ex.: 100px"
    itemTitleWidth_placeholder: "Жишээ нь: 100px",
    theme: {
      // [Auto-translated] "Theme"
      themeName: "Сэдэв",
      // [Auto-translated] "Question appearance"
      isPanelless: "Асуулт хариултын төрх",
      // [Auto-translated] "Background and corner radius"
      editorPanel: "Ар тал ба булангийн радиус",
      // [Auto-translated] "Background and corner radius"
      questionPanel: "Ар тал ба булангийн радиус",
      // [Auto-translated] "Accent color"
      primaryColor: "Акцент өнгө",
      // [Auto-translated] "Panel and question box opacity"
      panelBackgroundTransparency: "Панел болон асуултын хайрцгийн тунгалаг байдал",
      // [Auto-translated] "Input element opacity"
      questionBackgroundTransparency: "Оролт элементийн тунгалаг байдал",
      // [Auto-translated] "Survey font size"
      fontSize: "Судалгааны фонтын хэмжээ",
      // [Auto-translated] "Survey scale factor"
      scale: "Судалгааны масштабын фактор",
      // [Auto-translated] "Corner radius"
      cornerRadius: "Булангийн радиус",
      // [Auto-translated] "Advanced mode"
      advancedMode: "Дэвшилтэт режим",
      // [Auto-translated] "Title font"
      pageTitle: "Гарчиг фонт",
      // [Auto-translated] "Description font"
      pageDescription: "Тайлбар фонт",
      // [Auto-translated] "Title font"
      questionTitle: "Гарчиг фонт",
      // [Auto-translated] "Description font"
      questionDescription: "Тайлбар фонт",
      // [Auto-translated] "Font"
      inputContent: "Фонт",
      // [Auto-translated] "Opacity"
      backgroundOpacity: "Бүдүүлэг байдал", // Auto-generated string
      // [Auto-translated] "Survey font family"
      "--sjs2-typography-font-family-text": "Судалгааны фонтын гэр бүл",
      // [Auto-translated] "Background color"
      "--sjs2-color-utility-surface-survey": "Арын өнгө",
      // [Auto-translated] "Accent background colors"
      "--sjs2-color-project-brand-600": "Акцент арын өнгө",
      // [Auto-translated] "Accent foreground colors"
      "--sjs2-color-fg-brand-on-primary": "Акцент урд өнгүүд",
      // [Auto-translated] "Error message colors"
      "--sjs2-color-bg-alert-primary": "Алдааны мессежийн өнгө",
      // [Auto-translated] "Shadow effects"
      "--sjs2-border-effect-surface-default": "Сүүдрийн эффектүүд",
      // [Auto-translated] "Shadow effects"
      "--sjs2-border-effect-component-formbox-default": "Сүүдрийн эффектүүд",
      // [Auto-translated] "Colors"
      "--sjs2-color-component-input-default-line": "Өнгө"
    },
    "header@header": {
      // [Auto-translated] "View"
      headerView: "Үзэх",
      // [Auto-translated] "Logo alignment"
      logoPosition: "Логог тохируулах",
      // [Auto-translated] "Survey title font"
      surveyTitle: "Судалгааны нэрийн фонт",
      // [Auto-translated] "Survey description font"
      surveyDescription: "Судалгааны тодорхойлолтын фонт",
      // [Auto-translated] "Survey title font"
      headerTitle: "Судалгааны нэрийн фонт",
      // [Auto-translated] "Survey description font"
      headerDescription: "Судалгааны тодорхойлолтын фонт",
      // [Auto-translated] "Content area width"
      inheritWidthFrom: "Агуулгын бүсийн өргөн",
      // [Auto-translated] "Text width"
      textAreaWidth: "Текстийн өргөн",
      // [Auto-translated] "Background color"
      backgroundColorSwitch: "Ар талын өнгө",
      // [Auto-translated] "Background image"
      backgroundImage: "Ар талын зураг",
      // [Auto-translated] "Opacity"
      backgroundImageOpacity: "Бүдүүлэг байдал",
      // [Auto-translated] "Overlap"
      overlapEnabled: "Давхар",
      // [Auto-translated] "Logo alignment"
      logoPositionX: "Логог тохируулах",
      // [Auto-translated] "Survey title alignment"
      titlePositionX: "Судалгааны нэрийн тохируулга",
      // [Auto-translated] "Survey description alignment"
      descriptionPositionX: "Судалгааны тодорхойлолт тохируулга"
    }
  },
  // Property values
  pv: {
    // "true"
    "true": "Үнэн",
    // "false"
    "false": "Худал",
    // [Auto-translated] "Local file"
    file: "Орон нутгийн файл",
    // [Auto-translated] "Camera"
    camera: "Камер",
    // [Auto-translated] "Local file or Camera"
    "file-camera": "Орон нутгийн файл эсвэл Камер",
    // "Inherit"
    inherit: "Удамших",
    // "Inherit"
    default: "Үндсэн",
    // "Initial"
    initial: "Анхны",
    // "Random"
    random: "Санамсаргүй",
    // "Collapsed"
    collapsed: "Багассан",
    // "Expanded"
    expanded: "Өргөтгөсөн",
    // "None"
    none: "Аль нь ч биш",
    // "Ascending"
    asc: "Өгсөж байгаа",
    // "Descending"
    desc: "Буурч байгаа",
    // [Auto-translated] "Selected"
    selected: "Сонгосон",
    // [Auto-translated] "Unselected"
    unselected: "Сонгогдоогүй",
    // "decimal"
    decimal: "Бутархай",
    // "currency"
    currency: "Мөнгөн тэмдэгт",
    // "percent"
    percent: "Хувь",
    // "First panel is expanded"
    firstExpanded: "Эхний панел өргөссөн",
    // "Hide question numbers"
    off: "Асуултын тоог нуух",
    // "List"
    list: "Жагсаалт",
    // [Auto-translated] "Carousel"
    carousel: "Карусел",
    // [Auto-translated] "Tabs"
    tab: "Табууд",
    // "Horizontal"
    horizontal: "Хэвтээ",
    // "Vertical"
    vertical: "Босоо",
    // "Top"
    top: "Дээд",
    // "Bottom"
    bottom: "Доод",
    // "Top and bottom"
    topBottom: "Дээд ба доод",
    // "Left"
    left: "Зүүн",
    // "Right"
    right: "Баруун",
    // [Auto-translated] "Center"
    center: "Төв",
    // [Auto-translated] "Left and right"
    leftRight: "Зүүн, баруун",
    // [Auto-translated] "Middle"
    middle: "Дунд",
    // "color"
    color: "өнгө",
    // "date"
    date: "огноо",
    // [Auto-translated] "datetime"
    datetime: "Огноо",
    // [Auto-translated] "datetime-local"
    "datetime-local": "Огноо-Орон нутгийн",
    // "email"
    email: "цахим шуудан",
    // "month"
    month: "сар",
    // "number"
    number: "тоо",
    // "password"
    password: "нууц үг",
    // [Auto-translated] "range"
    range: "Хүрээ",
    // "tel"
    tel: "Дугаар",
    // "text"
    text: "Текст",
    // "time"
    time: "цаг",
    // [Auto-translated] "url"
    url: "url",
    // "week"
    week: "долоо хоног",
    // "Hidden"
    hidden: "Нуусан",
    // [Auto-translated] "Contain"
    contain: "Агуулах",
    // [Auto-translated] "Cover"
    cover: "Хөшиг",
    // [Auto-translated] "Fill"
    fill: "Дүүргэлт",
    // [Auto-translated] "Next"
    next: "Дараа нь",
    // [Auto-translated] "Last"
    last: "Сүүлчийнх нь",
    // "Upon survey completion"
    onComplete: "Санал асуулга амжилттай бөглөгдсөн үед.",
    // "When question gets hidden"
    onHidden: "Асуулт нуугдсан үед",
    // "When question or its panel/page gets hidden"
    onHiddenContainer: "Асуулт, панел эсвэл хуудас нуугдсан үед",
    clearInvisibleValues: {
      // "Never"
      none: "Хэзээ ч үгүй"
    },
    clearIfInvisible: {
      // [Auto-translated] "Never"
      none: "Хэзээ ч"
    },
    readOnlyMode: {
      // [Auto-translated] "Read-only"
      readonly: "Зөвхөн унших зориулалттай",
      // [Auto-translated] "View"
      view: "Үзэмж"
    },
    // [Auto-translated] "Radio buttons"
    radio: "Радио товчлуурууд",
    inputType: {
      // [Auto-translated] "Color"
      color: "Өнгө",
      // [Auto-translated] "Date"
      date: "Огноо",
      // [Auto-translated] "Date and Time"
      "datetime-local": "Огноо, цаг",
      // [Auto-translated] "Email"
      email: "И-мэйл",
      // [Auto-translated] "Month"
      month: "Сар",
      // [Auto-translated] "Number"
      number: "Тоо хэмжээ",
      // [Auto-translated] "Password"
      password: "Нууц үг",
      // [Auto-translated] "Range"
      range: "Хамрах хүрээ",
      // [Auto-translated] "Phone Number"
      tel: "Утасны дугаар",
      // [Auto-translated] "Text"
      text: "Текст",
      // [Auto-translated] "Time"
      time: "Цаг хугацаа",
      // [Auto-translated] "URL"
      url: "URL",
      // [Auto-translated] "Week"
      week: "Долоо хоног"
    },
    sliderType: {
      // [Auto-translated] "Single-Value"
      single: "Ганц үнэ цэнэтэй",
      // [Auto-translated] "Range"
      range: "Диапазон"
    },
    tooltipVisibility: {
      // [Auto-translated] "Auto"
      auto: "Авто",
      // [Auto-translated] "Always"
      always: "Үргэлж",
      // [Auto-translated] "Never"
      never: "Хэзээ ч"
    },
    notificationType: {
      // [Auto-translated] "Error"
      error: "Алдаа",
      // [Auto-translated] "Warning"
      warning: "Анхааруулга",
      // [Auto-translated] "Informational"
      info: "Мэдээлэл"
    },
    cameraFacingMode: {
      // [Auto-translated] "Front"
      user: "Урд тал",
      // [Auto-translated] "Rear"
      environment: "Ар тал"
    },
    acceptedCategories: {
      // [Auto-translated] "Images"
      image: "Зургууд",
      // [Auto-translated] "Videos"
      video: "Видеонууд",
      // [Auto-translated] "Audio"
      audio: "Аудио",
      // [Auto-translated] "Documents"
      document: "Баримт бичгүүд",
      // [Auto-translated] "Archives"
      archive: "Архив",
      // [Auto-translated] "Custom"
      custom: "Custom"
    },
    autocomplete: {
      // [Auto-translated] "Full Name"
      name: "Бүтэн нэр",
      // [Auto-translated] "Prefix"
      "honorific-prefix": "Угтвар",
      // [Auto-translated] "First Name"
      "given-name": "Овог нэр",
      // [Auto-translated] "Middle Name"
      "additional-name": "Овгийн нэр",
      // [Auto-translated] "Last Name"
      "family-name": "Овгийн нэр",
      // [Auto-translated] "Suffix"
      "honorific-suffix": "Суффикс",
      // [Auto-translated] "Nickname"
      nickname: "Хоч нэр",
      // [Auto-translated] "Job Title"
      "organization-title": "Ажлын нэр",
      // [Auto-translated] "User Name"
      username: "Хэрэглэгчийн нэр",
      // [Auto-translated] "New Password"
      "new-password": "Шинэ нууц үг",
      // [Auto-translated] "Current Password"
      "current-password": "Одоогийн нууц үг",
      // [Auto-translated] "Organization Name"
      organization: "Байгууллагын нэр",
      // [Auto-translated] "Full Street Address"
      "street-address": "Гудамжны бүрэн хаяг",
      // [Auto-translated] "Address Line 1"
      "address-line1": "Хаягийн шугам 1",
      // [Auto-translated] "Address Line 2"
      "address-line2": "Хаягийн мөр 2",
      // [Auto-translated] "Address Line 3"
      "address-line3": "Хаягийн мөр 3",
      // [Auto-translated] "Level 4 Address"
      "address-level4": "4-р түвшингийн хаяг",
      // [Auto-translated] "Level 3 Address"
      "address-level3": "3-р түвшингийн хаяг",
      // [Auto-translated] "Level 2 Address"
      "address-level2": "2-р түвшингийн хаяг",
      // [Auto-translated] "Level 1 Address"
      "address-level1": "1-р түвшингийн хаяг",
      // [Auto-translated] "Country Code"
      country: "Улсын код",
      // [Auto-translated] "Country Name"
      "country-name": "Улсын нэр",
      // [Auto-translated] "Postal Code"
      "postal-code": "Шуудангийн код",
      // [Auto-translated] "Cardholder Name"
      "cc-name": "Карт эзэмшигчийн нэр",
      // [Auto-translated] "Cardholder First Name"
      "cc-given-name": "Карт эзэмшигчийн нэр",
      // [Auto-translated] "Cardholder Middle Name"
      "cc-additional-name": "Карт эзэмшигчийн овгийн нэр",
      // [Auto-translated] "Cardholder Last Name"
      "cc-family-name": "Карт эзэмшигчийн овгийн нэр",
      // [Auto-translated] "Credit Card Number"
      "cc-number": "Кредит картын дугаар",
      // [Auto-translated] "Expiration Date"
      "cc-exp": "Хүчингүй болох хугацаа",
      // [Auto-translated] "Expiration Month"
      "cc-exp-month": "Хугацаа дуусах сар",
      // [Auto-translated] "Expiration Year"
      "cc-exp-year": "Хугацаа дуусах жил",
      // [Auto-translated] "Card Security Code"
      "cc-csc": "Картын аюулгүй байдлын код",
      // [Auto-translated] "Credit Card Type"
      "cc-type": "Кредит картын төрөл",
      // [Auto-translated] "Transaction Currency"
      "transaction-currency": "Транзакцийн валют",
      // [Auto-translated] "Transaction Amount"
      "transaction-amount": "Транзакцийн хэмжээ",
      // [Auto-translated] "Preferred Language"
      language: "Санал болгосон хэл",
      // [Auto-translated] "Birthday"
      bday: "Төрсөн өдөр",
      // [Auto-translated] "Birthday Day"
      "bday-day": "Төрсөн өдрийн өдөр",
      // [Auto-translated] "Birthday Month"
      "bday-month": "Төрсөн өдрийн сар",
      // [Auto-translated] "Birthday Year"
      "bday-year": "Төрсөн өдөр",
      // [Auto-translated] "Gender"
      sex: "Хүйс",
      // [Auto-translated] "Website URL"
      url: "Вэбсайтын URL",
      // [Auto-translated] "Profile Photo"
      photo: "Профайл зураг",
      // [Auto-translated] "Telephone Number"
      tel: "Утасны дугаар",
      // [Auto-translated] "Country Code for Phone"
      "tel-country-code": "Утасны улсын код",
      // [Auto-translated] "National Telephone Number"
      "tel-national": "Үндэсний утасны дугаар",
      // [Auto-translated] "Area Code"
      "tel-area-code": "Бүсийн код",
      // [Auto-translated] "Local Phone Number"
      "tel-local": "Орон нутгийн утасны дугаар",
      // [Auto-translated] "Local Phone Prefix"
      "tel-local-prefix": "Орон нутгийн утасны угтвар",
      // [Auto-translated] "Local Phone Suffix"
      "tel-local-suffix": "Орон нутгийн утасны суффикс",
      // [Auto-translated] "Phone Extension"
      "tel-extension": "Утасны өргөтгөл",
      // [Auto-translated] "Email Address"
      email: "Э-мэйл хаяг",
      // [Auto-translated] "Instant Messaging Protocol"
      impp: "Мессежийн протокол"
    },
    maskType: {
      // [Auto-translated] "None"
      none: "Хэн ч биш",
      // [Auto-translated] "Pattern"
      pattern: "Загвар",
      // [Auto-translated] "Numeric"
      numeric: "Тоо нь",
      // [Auto-translated] "Date and Time"
      datetime: "Огноо, цаг",
      // [Auto-translated] "Currency"
      currency: "Валютын ханш"
    },
    inputTextAlignment: {
      // [Auto-translated] "Auto"
      auto: "Авто",
      // [Auto-translated] "Left"
      left: "Зүүн",
      // [Auto-translated] "Right"
      right: "Баруун талд"
    },
    // "All"
    all: "Бүх",
    // "Page"
    page: "Хуудас",
    // "Survey"
    survey: "Санал асуулга",
    // "When switching to the next page"
    onNextPage: "Дараагийн хуудас руу шилжих үед",
    // "After an answer is changed"
    onValueChanged: "Асуулт солигдсоны дараа",
    questionsOnPageMode: {
      // [Auto-translated] "Original structure"
      standard: "Оригинал бүтэц",
      // [Auto-translated] "Show all questions on one page"
      singlePage: "Бүх асуултыг нэг хуудсан дээр харуул",
      // [Auto-translated] "Show single question per page"
      questionPerPage: "Хуудас тус бүрт ганц асуултыг харуул",
      // [Auto-translated] "Show single input field per page"
      inputPerPage: "Хуудас бүрт нэг оролт талбарыг үзүүлэх"
    },
    // [Auto-translated] "Show all questions"
    allQuestions: "Бүх асуултыг үзүүл",
    // [Auto-translated] "Show answered questions only"
    answeredQuestions: "Зөвхөн хариулсан асуултуудыг үзүүлэх",
    // "Completed pages"
    pages: "Бөглөгдсөн хуудсууд",
    // "Answered questions"
    questions: "Хариулсан асуултууд",
    // "Answered required questions"
    requiredQuestions: "Заавал бөглөх асуултууд",
    // "Valid answers"
    correctQuestions: "Зөв хариултууд",
    // "Completed pages (button UI)"
    buttons: "Бөглөгдсөн хуудсууд (UI товч)",
    // "Under the input field"
    underInput: "Оролтын доор",
    // "Under the question title"
    underTitle: "Гарчгийн доор",
    // "On lost focus"
    onBlur: "Бүдгэрүүлсэн үед",
    // "While typing"
    onTyping: "Бичиж байх үед",
    // "Under the row"
    underRow: "Мөрийн доор",
    // "Under the row, display one section only"
    underRowSingle: "Мөрийн доор, зөвхөн ганц панел харагдана",
    // "Auto"
    auto: "Авто",
    // [Auto-translated] "Always"
    always: "Үргэлж",
    timerInfoMode: {
      // "Both"
      combined: "Аль аль нь"
    },
    addRowButtonLocation: {
      // "Based on matrix layout"
      default: "Матрицын загвараас шалтгаалах"
    },
    panelsState: {
      // "Locked"
      default: "Хэрэглэгчид панелийг өргөсгөж багасгаж чадахгүй",
      // "Collapse all"
      collapsed: "Бүх панел багассан",
      // "Expand all"
      expanded: "Бүх панел өргөтгөссөн",
      // [Auto-translated] "First expanded"
      firstExpanded: "Анх өргөтгөн"
    },
    widthMode: {
      // "Static"
      static: "Статик",
      // "Responsive"
      responsive: "Уян хатан"
    },
    contentMode: {
      // "Image"
      image: "Зураг",
      // "Video"
      video: "Видео",
      // [Auto-translated] "YouTube"
      youtube: "YouTube"
    },
    displayMode: {
      // "Buttons"
      buttons: "Товчнууд",
      // "Dropdown"
      dropdown: "Доош задрах",
      // [Auto-translated] "Segmented toggle"
      segmented: "Сегментчилсэн унтраалга",
      // [Auto-translated] "Radio buttons"
      radio: "Радио товчлуурууд",
      // [Auto-translated] "Checkbox"
      checkbox: "Шалгах хуудас",
      // [Auto-translated] "Switch"
      switch: "Шилж",
      // [Auto-translated] "Custom"
      custom: "Custom"
    },
    rateColorMode: {
      // [Auto-translated] "Default"
      default: "Дефолт",
      // [Auto-translated] "Scale"
      scale: "Хэмжүүр"
    },
    scaleColorMode: {
      // [Auto-translated] "Monochrome"
      monochrome: "Монхор",
      // [Auto-translated] "Colored"
      colored: "Өнгөлсөн"
    },
    autoGenerate: {
      // [Auto-translated] "Auto-generate"
      "true": "Автоматаар үүсгэх",
      // [Auto-translated] "Manual"
      "false": "Гарын авлага"
    },
    rateType: {
      // [Auto-translated] "Labels"
      labels: "Labels",
      // [Auto-translated] "Stars"
      stars: "Одод",
      // [Auto-translated] "Smileys"
      smileys: "Инээмсэглэл"
    },
    state: {
      // [Auto-translated] "Locked"
      default: "Цоожтой"
    },
    showQuestionNumbers: {
      // [Auto-translated] "Auto-numbering"
      default: "Авто машины дугаар олгох",
      // [Auto-translated] "Auto-numbering"
      on: "Авто машины дугаар олгох",
      // [Auto-translated] "Reset on each page"
      onPage: "Хуудас бүр дээр дахин тохируулах",
      // [Auto-translated] "Reset on each panel"
      onpanel: "Тавиур бүр дээр дахин тавих",
      // [Auto-translated] "Recursive numbering"
      recursive: "Рекурсив дугаарлалт",
      // [Auto-translated] "No numbering"
      off: "Дугаарлахгүй"
    },
    descriptionLocation: {
      // [Auto-translated] "Under the question title"
      underTitle: "Асуултын нэрийн дор",
      // [Auto-translated] "Under the input field"
      underInput: "Оролтын талбарын дор"
    },
    selectToRankAreasLayout: {
      // [Auto-translated] "Next to choices"
      horizontal: "Дараа нь сонголт",
      // [Auto-translated] "Above choices"
      vertical: "Дээрх сонголтууд"
    },
    displayStyle: {
      // [Auto-translated] "Decimal"
      decimal: "Decimal",
      // [Auto-translated] "Currency"
      currency: "Валютын ханш",
      // [Auto-translated] "Percentage"
      percent: "Хувь",
      // [Auto-translated] "Date"
      date: "Огноо"
    },
    totalDisplayStyle: {
      // [Auto-translated] "Decimal"
      decimal: "Decimal",
      // [Auto-translated] "Currency"
      currency: "Валютын ханш",
      // [Auto-translated] "Percentage"
      percent: "Хувь",
      // [Auto-translated] "Date"
      date: "Огноо"
    },
    rowOrder: {
      // [Auto-translated] "Original"
      initial: "Оргил"
    },
    questionOrder: {
      // [Auto-translated] "Original"
      initial: "Оргил"
    },
    progressBarLocation: {
      // [Auto-translated] "Top"
      top: "Дээд",
      // [Auto-translated] "Bottom"
      bottom: "Доод",
      // [Auto-translated] "Top and bottom"
      topbottom: "Дээд ба доод",
      // [Auto-translated] "Above the header"
      aboveheader: "Гарчгийн дээр",
      // [Auto-translated] "Below the header"
      belowheader: "Гарчгийн доод талд",
      // [Auto-translated] "Hidden"
      off: "Нуугдмал"
    },
    progressBarNavigationTextLocation: {
      // [Auto-translated] "Inline"
      inline: "Inline"
    },
    // [Auto-translated] "Sum"
    sum: "Сум",
    // [Auto-translated] "Count"
    count: "Тооллого",
    // [Auto-translated] "Min"
    min: "Мин",
    // [Auto-translated] "Max"
    max: "Макс",
    // [Auto-translated] "Avg"
    avg: "Авг",
    searchMode: {
      // [Auto-translated] "Contains"
      contains: "Агуулах",
      // [Auto-translated] "Starts with"
      startsWith: "Эхлэл"
    },
    backgroundImageFit: {
      // [Auto-translated] "Auto"
      auto: "Авто",
      // [Auto-translated] "Cover"
      cover: "Хөшиг",
      // [Auto-translated] "Contain"
      contain: "Агуулах",
      // [Auto-translated] "Stretch"
      fill: "Шээс",
      // [Auto-translated] "Tile"
      tile: "Тил"
    },
    backgroundImageAttachment: {
      // [Auto-translated] "Fixed"
      fixed: "Зассан",
      // [Auto-translated] "Scroll"
      scroll: "Хуйлмал бичиг"
    },
    headerView: {
      // [Auto-translated] "Basic"
      basic: "Үндсэн",
      // [Auto-translated] "Advanced"
      advanced: "Өндөр хөгжсөн"
    },
    inheritWidthFrom: {
      // [Auto-translated] "Same as survey"
      survey: "Судалгаатай адил",
      // [Auto-translated] "Same as container"
      container: "Контейнертэй адил"
    },
    backgroundColorSwitch: {
      // [Auto-translated] "None"
      none: "Хэн ч биш",
      // [Auto-translated] "Accent color"
      accentColor: "Акцент өнгө",
      // [Auto-translated] "Custom"
      custom: "Үйлчилгээ"
    },
    colorPalette: {
      // [Auto-translated] "Light"
      light: "Гэрэл",
      // [Auto-translated] "Dark"
      dark: "Харанхуй"
    },
    isPanelless: {
      // [Auto-translated] "Default"
      "false": "Дефолт",
      // [Auto-translated] "Without Panels"
      "true": "Панелгүйгээр"
    },
    progressBarInheritWidthFrom: {
      // [Auto-translated] "Same as survey"
      survey: "Судалгаатай адил",
      // [Auto-translated] "Same as container"
      container: "Савтай адил"
    },
    toolbarVisibility: {
      // [Auto-translated] "Always"
      always: "Үргэлж",
      // [Auto-translated] "When the editor has focus"
      onFocus: "Засварлагч төвлөрсөн үед",
      // [Auto-translated] "When text is selected"
      onTextSelection: "Текст сонгогдсон үед",
      // [Auto-translated] "Never (keyboard shortcuts only)"
      never: "Хэзээ ч (зөвхөн товчлуурын товчлолууд)"
    },
    showKeyboardHints: {
      // [Auto-translated] "Inherit"
      auto: "Өв залгамжлах",
      // [Auto-translated] "Hide"
      "false": "Нуух",
      // [Auto-translated] "Show"
      "true": "Шоу"
    }
  },
  // Regions of the "Regional Formats" category. Unlike survey languages, a region can be
  regionLocales: {
    // [Auto-translated] "Arabic"
    ar: "Араб хэл",
    // [Auto-translated] "Bulgarian"
    bg: "Болгар хэл",
    // [Auto-translated] "Catalan"
    ca: "Каталан хэл",
    // [Auto-translated] "Czech"
    cs: "Чех хэл",
    // [Auto-translated] "Welsh"
    cy: "Уэлс хэл",
    // [Auto-translated] "Danish"
    da: "Дани хэл",
    // [Auto-translated] "German"
    de: "Герман хэл",
    // [Auto-translated] "Greek"
    el: "Грек хэл",
    // [Auto-translated] "English"
    en: "Англи хэл",
    // [Auto-translated] "English (Australia)"
    "en-AU": "Англи (Австрали)",
    // [Auto-translated] "English (Canada)"
    "en-CA": "Англи (Канад)",
    // [Auto-translated] "English (United Kingdom)"
    "en-GB": "Англи (Их Британи)",
    // [Auto-translated] "English (Ireland)"
    "en-IE": "Англи (Ирланд)",
    // [Auto-translated] "English (India)"
    "en-IN": "Англи (Энэтхэг)",
    // [Auto-translated] "English (New Zealand)"
    "en-NZ": "Англи (Шинэ Зеланд)",
    // [Auto-translated] "English (South Africa)"
    "en-ZA": "Англи (Өмнөд Африк)",
    // [Auto-translated] "Spanish"
    es: "Испани хэл",
    // [Auto-translated] "Estonian"
    et: "Эстон хэл",
    // [Auto-translated] "Basque"
    eu: "Бахрейн хэл",
    // [Auto-translated] "Persian"
    fa: "Перс",
    // [Auto-translated] "Finnish"
    fi: "Финланд хүн",
    // [Auto-translated] "Filipino"
    fil: "Филиппин хэл",
    // [Auto-translated] "French"
    fr: "Франц хэл",
    // [Auto-translated] "French (Canada)"
    "fr-CA": "Франц (Канад)",
    // [Auto-translated] "French (Switzerland)"
    "fr-CH": "Франц хэл (Швейцарь)",
    // [Auto-translated] "Hebrew"
    he: "Хебри хэл",
    // [Auto-translated] "Hindi"
    hi: "Энэтхэг хэл",
    // [Auto-translated] "Croatian"
    hr: "Хорват хэл",
    // [Auto-translated] "Haitian Creole"
    ht: "Гайтийн Креол хэл",
    // [Auto-translated] "Hungarian"
    hu: "Унгар хэл",
    // [Auto-translated] "Indonesian"
    id: "Индонез хэл",
    // [Auto-translated] "Icelandic"
    is: "Исланд хэл",
    // [Auto-translated] "Italian"
    it: "Итали хэл",
    // [Auto-translated] "Japanese"
    ja: "Япон хэл",
    // [Auto-translated] "Georgian"
    ka: "Гүрж хэл",
    // [Auto-translated] "Kazakh"
    kk: "Казах хэл",
    // [Auto-translated] "Korean"
    ko: "Солонгос хэл",
    // [Auto-translated] "Lithuanian"
    lt: "Литв хэл",
    // [Auto-translated] "Latvian"
    lv: "Латви хэл",
    // [Auto-translated] "Macedonian"
    mk: "Македони хэл",
    // [Auto-translated] "Burmese"
    mm: "Бирмийн хэл",
    // [Auto-translated] "Malay"
    ms: "Малай хэл",
    // [Auto-translated] "Dutch"
    nl: "Герман хэл",
    // [Auto-translated] "Dutch (Belgium)"
    "nl-BE": "Датч (Бельги)",
    // [Auto-translated] "Norwegian"
    no: "Норвеги хэл",
    // [Auto-translated] "Polish"
    pl: "Польш хэл",
    // [Auto-translated] "Portuguese"
    pt: "Португали хэл",
    // [Auto-translated] "Portuguese (Brazil)"
    "pt-BR": "Португал хэл (Бразил)",
    // [Auto-translated] "Romanian"
    ro: "Румын хэл",
    // [Auto-translated] "Russian"
    ru: "Орос хэл",
    // [Auto-translated] "Slovak"
    sk: "Словак хэл",
    // [Auto-translated] "Slovenian"
    sl: "Словени хэл",
    // [Auto-translated] "Serbian"
    sr: "Серби хэл",
    // [Auto-translated] "Swedish"
    sv: "Швед хэл",
    // [Auto-translated] "Swahili"
    sw: "Свахили",
    // [Auto-translated] "Telugu"
    tel: "Телугу хэл",
    // [Auto-translated] "Tajik"
    tg: "Тажик хэл",
    // [Auto-translated] "Thai"
    th: "Тай хэл",
    // [Auto-translated] "Turkish"
    tr: "Турк хэл",
    // [Auto-translated] "Ukrainian"
    uk: "Украйн хэл",
    // [Auto-translated] "Urdu"
    ur: "Урду хэл",
    // [Auto-translated] "Vietnamese"
    vi: "Вьетнам хэл",
    // [Auto-translated] "Chinese"
    zh: "Хятад хэл",
    // [Auto-translated] "Chinese (Simplified)"
    "zh-CN": "Хятад хэл (Хялбаршуулсан)",
    // [Auto-translated] "Chinese (Traditional)"
    "zh-TW": "Хятад (уламжлалт)"
  },
  // Operators
  op: {
    // "Empty"
    empty: "Хоосон",
    // "Not empty"
    notempty: "Хоосон биш",
    // "Equals"
    equal: "Тэнцэх",
    // "Does not equal"
    notequal: "Тэнцэхгүй байх",
    // "Contains"
    contains: "Агуулсан",
    // "Does not contain"
    notcontains: "Агуулаагүй",
    // "Any of"
    anyof: "Аль нэгийг нь",
    // [Auto-translated] "None of"
    noneof: "Ямар ч",
    // "All of"
    allof: "Бүгдийг нь",
    // "Greater than"
    greater: "-аас их",
    // "Less than"
    less: "-аас бага",
    // "Greater than or equal to"
    greaterorequal: "-аас их эсвэл тэнцүү байх",
    // "Less than or equal to"
    lessorequal: "-аас бага эсвэл тэнцүү байх",
    // "and"
    and: "ба",
    // "or"
    or: "эсвэл"
  },
  // Preview (Survey)
  ts: {
    // "Select the page to test it"
    selectPage: "Тест хийх хуудсыг сонгох.",
    // "Show invisible elements"
    showInvisibleElements: "Харагдахгүй элементүүдийг харуулах.",
    // "Hide invisible elements"
    hideInvisibleElements: "Харагдахгүй элементүүдийг нуух.",
    // [Auto-translated] "Previous"
    prevPage: "Өмнөх",
    // [Auto-translated] "Next"
    nextPage: "Дараагийн"
  },
  validators: {
    // "Answer count"
    answercountvalidator: "Хариултын тоо",
    // "Email"
    emailvalidator: "Цахим шууудан",
    // "Expression"
    expressionvalidator: "илэрхийлэл",
    // "Number"
    numericvalidator: "Тоо",
    // [Auto-translated] "Regex"
    regexvalidator: "Regex",
    // "Text"
    textvalidator: "Текст"
  },
  triggers: {
    // "Complete survey"
    completetrigger: "Санал асуулга дуусгах.",
    // "Set answer"
    setvaluetrigger: "Хариулт тавих",
    // "Copy answer"
    copyvaluetrigger: "Хариулт хуулах",
    // "Skip to question"
    skiptrigger: "Асуулт руу үсрэх",
    // "Run expression"
    runexpressiontrigger: "илэрхийлэл ажлуулах",
    // "change visibility (deprecated)"
    visibletrigger: "Харагдах байдлыг өөрчлөх"
  },
  peplaceholder: {
    regionalformat: {
      // [Auto-translated] "Same as survey language"
      locale: "Судалгааны хэлтэй адил"
    },
    patternmask: {
      // "Ex.: +1(999)-999-99-99"
      pattern: "Экс.: +1(999)-999-99-99"
    },
    datetimemask: {
      // [Auto-translated] "Ex.: mm/dd/yyyy HH:MM:ss"
      pattern: "Жишээ нь: мм/дд/гггг ХХ:ММ:сс"
    },
    panelbase: {
      // [Auto-translated] "Ex.: 200px"
      questionTitleWidth: "Экс: 200px"
    },
    panellayoutcolumn: {
      // "Ex.: 30%"
      effectiveWidth: "Экс. : 30 %",
      // "Ex.: 200px"
      questionTitleWidth: "Экс: 200px"
    }
  },
  pehelp: {
    panel: {
      // "A panel ID that is not visible to respondents."
      name: "Хариулагчдад харагдахгүй панелийн ID.",
      // [Auto-translated] "Type a panel subtitle."
      description: "Панелийн дэд гарчиг гэж бич.",
      // "Use the magic wand icon to set a conditional rule that determines panel visibility."
      visibleIf: "Ид шидийн wand зургыг ашиглан панелийн харагдах байдлыг тодорхойлох нөхцөлийн дүрмийг тогтоо.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the panel."
      enableIf: "Зөвхөн унших хэв маягийг хаах нөхцөлтэй дүрмийг тогтоохын тулд шидэт туузны зургыг ашигла.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "Наад зах нь нэг үүрээ засах асуулт хариулт байхгүй л бол судалгаа явуулахаас сэргийлдэг нөхцөлийн дүрмийг тогтоохын тулд шидэт туузны зургыг ашигла.",
      // [Auto-translated] "Applies to all questions within this panel. When set to \"Hidden\", it also hides question descriptions. If you want to override this setting, define title alignment rules for individual questions. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default). "
      questionTitleLocation: "Энэ хэлэлцүүлгийн бүх асуултанд хамаарна. \"Hidden\" гэж тохируулбал асуултын тайлбарыг бас нуудаг. Хэрэв та энэ тохиргоог хүчингүй болгохыг хүсвэл асуулт бүрийн гарчиг тохируулах дүрмийг тодорхойл. \"Өвлөх\" сонголт нь хуудасны түвшинд (хэрэв тохирсон бол) эсвэл судалгааны түвшинд (\"Top\" default) тохируулгыг хэрэглэнэ. ",
      // [Auto-translated] "Sets consistent width for question titles when they are aligned to the left of their question boxes. Accepts CSS values (px, %, in, pt, etc.)."
      questionTitleWidth: "Асуултын хайрцгуудынхаа зүүн талд эгнэн зогсож байх үед асуултын нэрний тогтмол өргөнийг тогтоо. CSS-ийн үнэт зүйлсийг (px, %, in, pt г.м) хүлээн зөвшөөрдөг.",
      // "Sets the location of an error message in relation to all questions within the panel. The \"Inherit\" option applies the page-level (if set) or survey-level setting."
      questionErrorLocation: "Хяналтын шатны бүх асуулттай холбогдуулан алдааны мессежийн байршлыг тогтооно. \"Өв залгамжлах\" сонголт нь хуудасны түвшин (хэрэв set) эсвэл судалгааны түвшний тохиргоог хэрэгжүүлдэг.",
      // [Auto-translated] "Keeps the original order of questions or randomizes them. The \"Inherit\" option applies the page-level (if set) or survey-level setting."
      questionOrder: "Асуултын анхны дарааллыг хадгалах эсвэл санамсаргүй болгоно. \"Өвлөх\" сонголт нь хуудасны түвшинд (хэрэв тохируулсан бол) эсвэл судалгааны түвшинд тохируулгыг хэрэглэнэ.",
      // "Repositions the panel to the end of a selected page."
      page: "Сонгосон хуудасны төгсгөлд панелийг дахин байршуулах.",
      // [Auto-translated] "Adds space or margin between the panel content and the left border of the panel box."
      innerIndent: "Панелийн агуулга болон панелийн хайрцагны зүүн хилийн хооронд зай эсвэл зай нэмнэ.",
      // "Unselect to display the panel in one line with the previous question or panel. The setting doesn't apply if the panel is the first element in your form."
      startWithNewLine: "Өмнөх асуулт эсвэл панелтай нэг мөрт үзүүлэхээр сонгогдоогүй. Хэрэв панел нь таны маягт дахь анхны элемент бол тохиргоо хамаарахгүй.",
      // "Choose from: \"Expanded\" - the panel is displayed in full and can be collapsed; \"Collapsed\" - the panel displays only the title and description and can be expanded; \"Locked\" - the panel is displayed in full and cannot be collapsed."
      state: "Сонголтоос: \"Өргөтгөсөн\" - хавтанг бүрэн харуулж, нурааж болно; \"Нурсан\" - панел нь зөвхөн гарчиг, тодорхойлолтыг харуулж, өргөтгөх боломжтой; \"Цоожтой\" - панелыг бүрэн харуулсан бөгөөд нурааж болохгүй.",
      // [Auto-translated] "Sets the width of the panel in proportion to other survey elements in the same line. Accepts CSS values (px, %, in, pt, etc.)."
      width: "Хавтангийн өргөнийг нэг шугамын бусад судалгааны элементүүдтэй пропорциональ байдлаар тохируулна. CSS-ийн үнэ цэнийг (px, %, in, pt гэх мэт) хүлээн авна.",
      // [Auto-translated] "Assigns numbers to questions nested within this panel."
      showQuestionNumbers: "Энэ самбарт байрлуулсан асуултуудад дугаар өгнө.",
      // [Auto-translated] "Specifies how many columns this panel spans within the grid layout."
      effectiveColSpan: "Энэ панел grid загварт хэдэн багана багтаахыг тодорхойлно.",
      // [Auto-translated] "This table lets you configure each grid column within the panel. It automatically sets the width percentage for each column based on the maximum number of elements in a row. To customize the grid layout, manually adjust these values and define the title width for all questions in each column."
      gridLayoutColumns: "Энэ хүснэгт нь панел доторх grid багана бүрийг тохируулах боломжийг олгодог. Энэ нь нэг мөр дэх элементүүдийн хамгийн их тооноос шалтгаалан багана бүрийн өргөнийн хувийг автоматаар тогтоодог. Хүснэгтийн байрлалыг тохируулахын тулд эдгээр үнэ цэнийг гараар тохируулж, багана бүр дэх бүх асуултын гарчгийн өргөнийг тодорхойл.",
      // [Auto-translated] "Specifies how questions inside this panel appear when they are read-only. \"Read-Only\" displays the questions with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the parent panel, page, or survey (\"Read-Only\" by default)."
      readOnlyMode: "Энэ самбар доторх асуултууд зөвхөн унших боломжтой үед хэрхэн харагдахыг тодорхойлдог. \"Зөвхөн унших\" нь асуултуудыг ердийн оролтын удирдлагуудтай харуулдаг боловч засварлах үед идэвхгүй болгодог. \"View\" нь хариултыг текст эсвэл бусад харилцан үйлчлэлгүй элементээр харуулдаг. \"Inherit\" нь эцэг самбар, хуудас эсвэл судалгааны горимыг ашигладаг (\"Зөвхөн унших\" нь анхдагчаар)."
    },
    paneldynamic: {
      // "A panel ID that is not visible to respondents."
      name: "Хариулагчдад харагдахгүй панелийн ID.",
      // "Type a panel subtitle."
      description: "Панелийн дэд гарчиг бичнэ.",
      // "Use the magic wand icon to set a conditional rule that determines panel visibility."
      visibleIf: "Ид шидийн wand зургыг ашиглан панелийн харагдах байдлыг тодорхойлох нөхцөлийн дүрмийг тогтоо.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the panel."
      enableIf: "Зөвхөн унших хэв маягийг хаах нөхцөлтэй дүрмийг тогтоохын тулд шидэт туузны зургыг ашигла.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "Наад зах нь нэг үүрээ засах асуулт хариулт байхгүй л бол судалгаа явуулахаас сэргийлдэг нөхцөлийн дүрмийг тогтоохын тулд шидэт туузны зургыг ашигла.",
      // "Applies to all questions within this dynamic panel. If you want to override this setting, define title alignment rules for individual questions. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default)."
      templateQuestionTitleLocation: "Энэ хэлэлцүүлгийн бүх асуултад хамаарна. Хэрэв та энэ тохиргоог хүчингүй болгохыг хүсвэл хувь хүний асуултуудад зориулсан нэрийн зохицуулах дүрмүүдийг тодорхойл. \"Өв залгамжлах\" сонголт нь хуудасны түвшин (хэрэв set) эсвэл судалгааны түвшний тохиргоог (\"Top\" нь default-аар) хэрэгжүүлдэг.",
      // "Sets consistent width for question titles when they are aligned to the left of their question boxes. Accepts CSS values (px, %, in, pt, etc.)."
      templateQuestionTitleWidth: "Асуултын гарчгийг асуултын хайрцгийн зүүн тийш байрлуулсан үед ижил өргөнийг тогтооно. CSS-ийн үнэ цэнийг (px, %, in, pt гэх мэт) хүлээн авна.",
      // "Sets the location of an error message in relation to a question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default)."
      templateErrorLocation: "Алдааны мессежийн байршлыг хүчингүй оруулсан асуулттай холбон тогтооно. Аль нэгийг сонгоно уу: \"Топ\" - асуултын хайрцагны дээд хэсэгт алдаа текст байрлуулсан байна; \"Bottom\" - асуултын хайрцагны доод хэсэгт алдаа текст байрлуулна. \"Өв залгамжлах\" сонголт нь хуудасны түвшин (хэрэв set) эсвэл судалгааны түвшний тохиргоог (\"Top\" нь default-аар) хэрэгжүүлдэг.",
      // "Sets the location of an error message in relation to all questions within the panel. The \"Inherit\" option applies the page-level (if set) or survey-level setting."
      errorLocation: "Хяналтын шатны бүх асуулттай холбогдуулан алдааны мессежийн байршлыг тогтооно. \"Өв залгамжлах\" сонголт нь хуудасны түвшин (хэрэв set) эсвэл судалгааны түвшний тохиргоог хэрэгжүүлдэг.",
      // "Repositions the panel to the end of a selected page."
      page: "Сонгосон хуудасны төгсгөлд панелийг дахин байршуулах.",
      // [Auto-translated] "Adds space or margin between the panel content and the left border of the panel box."
      indent: "Панелийн агуулга болон панелийн хайрцгийн зүүн хилийн хооронд зай эсвэл зай нэмнэ.",
      // "Unselect to display the panel in one line with the previous question or panel. The setting doesn't apply if the panel is the first element in your form."
      startWithNewLine: "Өмнөх асуулт эсвэл панелтай нэг мөрт үзүүлэхээр сонгогдоогүй. Хэрэв панел нь таны маягт дахь анхны элемент бол тохиргоо хамаарахгүй.",
      // "Choose from: \"Expanded\" - the panel is displayed in full and can be collapsed; \"Collapsed\" - the panel displays only the title and description and can be expanded; \"Locked\" - the panel is displayed in full and cannot be collapsed."
      state: "Сонголтоос: \"Өргөтгөсөн\" - хавтанг бүрэн харуулж, нурааж болно; \"Нурсан\" - панел нь зөвхөн гарчиг, тодорхойлолтыг харуулж, өргөтгөх боломжтой; \"Цоожтой\" - панелыг бүрэн харуулсан бөгөөд нурааж болохгүй.",
      // "Sets the width of the panel in proportion to other survey elements in the same line. Accepts CSS values (px, %, in, pt, etc.)."
      width: "Панелийн өргөнийг ижил шугамаар бусад судалгааны элементүүдтэй тэнцүү тогтооно. CSS-ийн үнэт зүйлсийг (px, %, in, pt г.м) хүлээн зөвшөөрдөг.",
      // "Type in a template for entry titles. Use {panelIndex} for the entry's general position and {visiblePanelIndex} for its order among visible entries. Insert these placeholders into the pattern to add automatic numbering."
      templateTitle: "Динамик панел цолны темплэйтэд бичнэ. Харагдах панелуудын дунд түүний дарааллыг {panelIndex} болон {visiblePanelIndex} -ийг ашиглана уу. Автомат дугаар нэмэхийн тулд эдгээр байрлагчдыг загварт оруул.",
      // [Auto-translated] "A fallback text for entry titles that applies when the entry title pattern doesn't produce a meaningful value. Use {panelIndex} for the entry's general position and {visiblePanelIndex} for its order among visible entries."
      templateTitlePlaceholder: "Бичлэгийн гарчгийн хэв маяг утга утга гаргахгүй үед хэрэглэгддэг нөөц текст. Бичлэгийн ерөнхий байрлалыг {panelIndex}, харагдах бичлэгүүдийн дарааллыг {visiblePanelIndex} гэж ашиглана.",
      // "Type in a template for tab titles. Use {panelIndex} for an entry's general position and {visiblePanelIndex} for its order among visible entries. Insert these placeholders into the pattern to add automatic numbering."
      templateTabTitle: "Таб нэрний темплэйтэд бичнэ. {panelIndex} нь панелийн ерөнхий байрлал болон {visiblePanelIndex} -ийг ил харагдах панелуудын дунд эмх цэгцтэй байлгахад ашиглана. Автомат дугаар нэмэхийн тулд эдгээр байрлагчдыг загварт оруул.",
      // "A fallback text for tab titles that applies when the tab title pattern doesn't produce a meaningful value."
      tabTitlePlaceholder: "Таб нэрийн загвар утга учиртай үнэ цэнийг бий болгодоггүй үед хамаарах tab title-ийн уналтын текст.",
      // "This setting allows you to control the visibility of individual entries within the dynamic panel. Use the `{panel}` placeholder to reference the current entry in your expression."
      templateVisibleIf: "Энэ тохиргоо нь динамик панелын доторх хувь хүний панелын харагдах байдлыг хянах боломжийг олгодог. '{panel}' байрлуулагчийг ашиглан одоогийн панелийг өөрийн илэрхийлэлд эш татна уу.",
      // "This setting is automatically inherited by all questions within this dynamic panel. If you want to override this setting, define title alignment rules for individual questions. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default)."
      titleLocation: "Энэ тохиргоо нь энэ панел доторх бүх асуултаар автоматаар өвлөгддөг. Хэрэв та энэ тохиргоог хүчингүй болгохыг хүсвэл хувь хүний асуултуудад зориулсан нэрийн зохицуулах дүрмүүдийг тодорхойл. \"Өв залгамжлах\" сонголт нь хуудасны түвшин (хэрэв set) эсвэл судалгааны түвшний тохиргоог (\"Top\" нь default-аар) хэрэгжүүлдэг.",
      // "The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Under the panel title\" by default)."
      descriptionLocation: "\"Өв залгамжлах\" сонголт нь хуудасны түвшин (хэрэв set) эсвэл судалгааны түвшний тохиргоог (\"Under the panel title\" -ийг default-аар) хэрэгжүүлдэг.",
      // "Defines the position of a newly added entry. By default, new entries are added to the end. Select \"Next\" to insert a new entry after the current one."
      newPanelPosition: "Шинээр нэмэгдсэн панелийн байр суурийг тодорхойлно. Default-ээр төгсгөл рүү шинэ панелуудыг нэмдэг. Одоогийн панел дараа нь шинэ панел оруулахын тулд \"Next\"-ийг сонго.",
      // [Auto-translated] "Duplicates answers from the last entry and assigns them to the next added entry."
      copyDefaultValueFromLastEntry: "Сүүлийн тайлбарын хариултуудыг хувилж дараагийн нэмж оруулсан тайлбарт онооно.",
      // "Reference a question name to require a user to provide a unique response for this question in each entry."
      keyName: "Энэ асуултад хэрэглэгчээс панел бүрт өвөрмөц хариулт өгөхийг шаардахын тулд асуултын нэрийг эш тат.",
      // [Auto-translated] "Triggers a confirmation prompt before removing an entry."
      confirmDelete: "Тайлбарыг арилгахаас өмнө баталгааны өдөөлт үүсгэнэ.",
      // [Auto-translated] "Specify an expression that calculates the number of entries. This expression overrides the \"Initial number of entries\" setting and is reevaluated whenever the values it references change. The result is limited by the \"Minimum number of entries\" and \"Maximum number of entries\" settings. While this expression is set, respondents cannot add or remove entries manually."
      panelCountExpression: "Бичлэгийн тоог тооцоолдог илэрхийллийг тодорхойл. Энэ илэрхийлэл нь \"Эхний оролтын тоо\" тохиргоог давж, хамаарах утгууд өөрчлөгдөхөд дахин үнэлэгддэг. Үр дүн нь \"Хамгийн бага оруулалтын тоо\" болон \"Хамгийн их оруулалтын тоо\" тохиргоогоор хязгаарлагддаг. Энэ илэрхийлэл тохируулсан үед хариуцагчид гараар нэмэх эсвэл хасах боломжгүй.",
      // [Auto-translated] "Specifies the number of entries displayed on each page of the panel. `0` disables pagination and displays all entries."
      pageSize: "Панелийн хуудас бүрт харагдах бичлэгийн тоог заадаг. '0' нь хуудаслалыг идэвхгүй болгож, бүх бичлэгийг харуулдаг.",
      // [Auto-translated] "Allows respondents to sort entries using the sort bar."
      allowSort: "Хариуцалд оролцогчдыг sort bar ашиглан эрэмбэлэх боломж олгодог.",
      // [Auto-translated] "Defines the initial entry order. Respondents can change it if sorting is allowed. When sorting by multiple questions, each question sorts entries within the order established by the preceding question. Drag questions to change their priority."
      sortCriteria: "Эхний оруулалтын дарааллыг тодорхойлно. Хэрэв эрэмбэлэх зөвшөөрөгдсөн бол хариулагчид үүнийг өөрчилж болно. Олон асуултаар эрэмбэлэхэд асуулт бүр өмнөх асуултын дарааллын дагуу бичлэгүүдийг эрэмбэлдэг. Асуултыг чирж тэргүүлж тэргүүлэхийг нь өөрчилнө.",
      // [Auto-translated] "Assigns numbers to questions nested within the dynamic panel."
      showQuestionNumbers: "Динамик панел дотор байрласан асуултуудад дугаар онооно."
    },
    matrixdynamic: {
      // [Auto-translated] "Allows respondents to sort rows by clicking column headers or using the sort bar."
      allowSort: "Хариуцагчдад баганын толгойг дарж эсвэл sort bar ашиглан мөрүүдийг эрэмбэлэх боломж олгодог.",
      // [Auto-translated] "Defines the initial row order. Respondents can change it if sorting is allowed. When sorting by multiple columns, each column sorts rows within the order established by the preceding column. Drag columns to change their priority."
      sortCriteria: "Эхний мөрийн дарааллыг тодорхойлно. Хэрэв эрэмбэл хариуцагчид үүнийг өөрчилж болно. Олон баганаар эрэмбэлэхэд багана бүр мөрүүдийг өмнөх баганын дарааллаар эрэмбэлдэг. Багануудыг чирж тэргүүлэн тэдгээрийн давуу талаа өөрчилнө.",
      // [Auto-translated] "\"Auto\" displays the sort bar only when the matrix has no sortable column headers: the headers are hidden, the matrix uses the mobile layout, or rows are transposed to columns. \"Always\" displays the sort bar even when sortable column headers are visible."
      showSortBar: "\"Auto\" нь зөвхөн матриц дээр эрэглэх боломжтой баганын толгойгүй үед л сортлох самбарыг харуулдаг: толгой нь нуугдсан, матриц нь гар утасны зохион байгуулалтыг ашигладаг, эсвэл мөрүүдийг багана руу шилжүүлдэг. \"Always\" нь эргэж ангилах баганын толгой харагдаж байхад ч сортлох самбарыг харуулдаг.",
      // [Auto-translated] "Specify an expression that calculates the number of rows. This expression overrides the \"Initial number of rows\" setting and is reevaluated whenever the values it references change. The result is limited by the \"Minimum number of rows\" and \"Maximum number of rows\" settings. While this expression is set, respondents cannot add or remove rows manually."
      rowCountExpression: "Мөрийн тоог тооцох илэрхийллийг тодорхойлно. Энэ илэрхийлэл нь \"Эхний мөрийн тоо\" тохиргоог даван туулж, иш татсан утгууд өөрчлөгдөхөд дахин үнэлэгддэг. Үр дүн нь \"Хамгийн бага мөрийн тоо\" болон \"Хамгийн их мөрийн тоо\" тохиргоогоор хязгаарлагддаг. Энэ илэрхийллийг тохируулсан үед хариу өгөх хүмүүс мөрүүдийг гараар нэмэх эсвэл хасах боломжгүй.",
      // [Auto-translated] "Triggers a confirmation prompt before removing a row."
      confirmDelete: "Мөрийг арилгахаас өмнө баталгааны хүсэлтийг өдөөнө.",
      // [Auto-translated] "Automatically expands the detail section when a new row is added to the matrix."
      detailPanelShowOnAdding: "Матрицад шинэ мөр нэмэх үед нарийвчилсан хэсгийг автоматаар өргөжүүлнэ."
    },
    // [Auto-translated] "Specifies the number of rows displayed on each page of the matrix. `0` disables pagination and displays all rows."
    pageSize: "Матрицын хуудас бүрт харагдах мөрийн тоог заана. '0' нь хуудаслалыг идэвхгүй болгож, бүх мөрүүдийг харуулдаг.",
    // [Auto-translated] "Specifies how many fields a respondent can sort by at once."
    maxSortLevel: "Хариулагч нэг дор хэдэн талбараар эрэмбэлж болохыг заана.",
    // "Duplicates answers from the last row and assigns them to the next added dynamic row."
    copyDefaultValueFromLastEntry: "Сүүлийн мөрнөөс хариултуудыг хуулбарлаж, дараагийн нэмэлт динамик мөрөнд хуваарилна.",
    // [Auto-translated] "This setting allows you to assign a default answer value based on an expression. The expression can include basic calculations - `{q1_id} + {q2_id}`, Boolean expressions, such as `{age} > 60`, and functions: `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc. The value determined by this expression serves as the initial default value that can be overridden by a respondent's manual input."
    defaultValueExpression: "Энэ тохиргоо нь илэрхийллийн үндсэн дээр дефолт хариултын үнэ цэнийг даалгах боломжийг олгодог. Илэрхийлэл нь үндсэн тооцоо - '{q1_id} + {q2_id}', Бөүлийн илэрхийллүүд, тухайлбал '{age} > 60', функц: 'iif()', 'өнөөдөр()', 'мин()', 'мин()', 'max()', 'avg()', г.м. Энэ илэрхийлэлээр тодорхойлогддог үнэ цэнэ нь хариулагчийн гарын авлагын оролтоор давхардуулан авч болох анхны дефолтын үнэ цэнэ болж өгдөг.",
    // "Use the magic wand icon to set a conditional rule that determines when a respondent's input is reset to the value based on the \"Default value expression\" or \"Set value expression\" or to the \"Default answer\" value (if either is set)."
    resetValueIf: "\"Default value expression\" эсвэл \"Set value expression\" эсвэл \"Default answer\" value (хэрэв аль нэгийг нь тогтоосон бол) үнэ цэнэд үндэслэн хариулагчийн оруулсан хувь нэмрийг үнэ цэнэд хэзээ дахин тохируулахыг тодорхойлох нөхцөлтэй дүрмийг тогтоохын тулд шидэт wand зургыг ашигла.",
    // "Use the magic wand icon to set a conditional rule that determines when to run the \"Set value expression\" and dynamically assign the resulting value as a response."
    setValueIf: "Ид шидийн wand зургыг ашиглан \"Set value expression\"-ийг хэзээ ажиллуулахыг тодорхойлох нөхцөлтэй дүрмийг тогтоож, үр дүнд хүрсэн үнэ цэнийг хариу болгон динамикаар даалга.",
    // "Specify an expression that defines the value to be set when the conditions in the \"Set value if\" rule are met. The expression can include basic calculations - `{q1_id} + {q2_id}`, Boolean expressions, such as `{age} > 60`, and functions: `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc. The value determined by this expression can be overridden by a respondent's manual input."
    setValueExpression: "\"Set value if\" дүрмийн нөхцөл хангагдсан үед тогтоох үнэ цэнийг тодорхойлсон илэрхийллийг тодорхойл. Илэрхийлэл нь үндсэн тооцоо - '{q1_id} + {q2_id}', Бөүлийн илэрхийллүүд, тухайлбал '{age} > 60', функц: 'iif()', 'өнөөдөр()', 'мин()', 'мин()', 'max()', 'avg()', г.м. Энэ илэрхийлэлээр тогтоосон үнэ цэнийг хариулагчийн гарын авлагын оролтоор давхардуулан авч болно.",
    // "Survey Creator allows you to manually adjust the inline widths of form elements to control the layout. If this doesn't produce the desired outcome, you can enable the grid layout, which structures form elements using a column-based system. To configure layout columns, select a page or panel and use the \"Question Settings\" → \"Grid columns\" table. To adjust how many columns a question spans, select it and set the desired value in the \"Layout\" → \"Column span\" field."
    gridLayoutEnabled: "Survey Creator нь загварыг хянахын тулд хэлбэрийн элементүүдийн inline өргөнийг гараар тохируулах боломжийг олгодог. Хэрэв энэ нь хүссэн үр дүнг өгөхгүй бол баган дээр суурилсан системийг ашиглан элементүүдийг бүрдүүлдэг grid layout-ийг идэвхжүүлж болно. Загварын багануудыг тохируулахын тулд хуудас эсвэл панелийг сонгоод \"Асуултын тохиргоо\" → \"Grid columns\" хүснэгтийг ашиглана. Асуулт хэдэн багана багтаахыг тохируулахын тулд үүнийг сонгоод \"Layout\" → \"Column span\" талбарт хүссэн утгыг тохируул.",
    question: {
      // "A question ID that is not visible to respondents."
      name: "Асуултад хариулагчдад харагдахгүй асуултын ID.",
      // "Type a question subtitle."
      description: "Асуултын дэд гарчиг бичнэ үү.",
      // "Use the magic wand icon to set a conditional rule that determines question visibility."
      visibleIf: "Асуултын харагдах байдлыг тодорхойлох нөхцөлийн дүрмийг тогтоохын тулд шидэт туузны зургыг ашигла.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the question."
      enableIf: "Асуултын зөвхөн унших хэв маягийг хаах нөхцөлтэй дүрмийг тогтоохын тулд шидэт туузны зургыг ашигла.",
      // "Use the magic wand icon to set a conditional rule that prevents survey advancing or submission unless the question received an answer."
      requiredIf: "Асуулт хариулт аваагүй л бол судалгааг урагшлуулах эсвэл ирүүлэхэд саад болох нөхцөлийн дүрмийг тогтоохын тулд шидэт туузны зургыг ашигла.",
      // [Auto-translated] "Unselect to display the question in one line with the previous question or panel. The setting doesn't apply if the question is the first element in your form."
      startWithNewLine: "Асуултыг өмнөх асуулт эсвэл панелтай нэг мөрт харуулахаар сонгогдоогүй. Асуулт нь таны маягт дахь анхны элемент бол тохиргоо хамаарахгүй.",
      // "Repositions the question to the end of a selected page."
      page: "Асуултыг сонгосон хуудасны төгсгөлд буцааж тавих.",
      // "Choose from: \"Expanded\" - the question box is displayed in full and can be collapsed; \"Collapsed\" - the question box displays only the title and description and can be expanded; \"Locked\" - the question box is displayed in full and cannot be collapsed."
      state: "Сонгох: \"Өргөтгөсөн\" - асуултын хайрцгийг бүрэн харуулсан бөгөөд нурж болно; \"Нурж унасан\" - асуултын хайрцаг нь зөвхөн гарчиг, дүрслэлийг харуулж, өргөтгөх боломжтой; \"Locked\" - асуултын хайрцгийг бүрэн харуулсан бөгөөд нурж болохгүй.",
      // "Overrides title alignment rules defined on a panel, page, or survey level. When set to \"Hidden\", it also hides question descriptions. The \"Inherit\" option applies any higher-level settings (if set) or survey-level setting (\"Top\" by default)."
      titleLocation: "Нэрийн зохицлын дүрмүүдийг панел, хуудас эсвэл судалгааны түвшин дээр тодорхойлсон байдаг. \"Өв залгамжлах\" сонголт нь ямар ч өндөр түвшний тохиргоог (хэрэв set) эсвэл судалгааны түвшний тохиргоог (\"Top\" нь default-аар) хэрэгжүүлдэг.",
      // "The \"Inherit\" option applies the survey-level setting (\"Under the question title\" by default)."
      descriptionLocation: "\"Өв залгамж\" сонголт нь судалгааны түвшний тохиргоог хэрэгжүүлдэг (\"Асуултын гарчиг доор\" гэсэн сонголтыг сонголтоор).",
      // "Sets the location of an error message in relation to the question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box. The \"Inherit\" option applies the survey-level setting (\"Top\" by default)."
      errorLocation: "Асуулттай холбоотой алдааны мессежийн байршлыг хүчингүй оруулсан байдлаар тогтооно. Аль нэгийг сонгоно уу: \"Топ\" - асуултын хайрцагны дээд хэсэгт алдаа текст байрлуулсан байна; \"Bottom\" - асуултын хайрцагны доод хэсэгт алдаа текст байрлуулна. \"Өв залгамж\" сонголт нь судалгааны түвшний тохиргоог (\"Top\" by default) хэрэгжүүлдэг.",
      // "Adds space or margin between the question content and the left border of the question box."
      indent: "Асуултын агуулга болон асуултын хайрцагны зүүн хил хоёрын хооронд зай эсвэл зай нэмнэ.",
      // "Sets the width of the question in proportion to other survey elements in the same line. Accepts CSS values (px, %, in, pt, etc.)."
      width: "Асуултын өргөнийг нэг мөрт бусад судалгааны элементүүдтэй тэнцүү байдлаар тогтооно. CSS-ийн үнэт зүйлсийг (px, %, in, pt г.м) хүлээн зөвшөөрдөг.",
      // "Choose from: \"On lost focus\" - the value is updated when the input field loses focus; \"While typing\" - the value is updated in real-time, as users are typing. The \"Inherit\" option applies the survey-level setting (\"On lost focus\" by default)."
      textUpdateMode: "Сонгоно уу: \"Алдагдсан фокус дээр\" - оролтын талбар анхаарлаа алдсан үед үнэ цэнэ нь шинэчлэгддэг; \"Цахимаар бичих\" - хэрэглэгчид бичихийн хэрээр үнэ цэнэ нь бодит цаг хугацаанд шинэчлэгддэг. \"Өв залгамж\" сонголт нь судалгааны түвшний тохиргоог (\"Алдагдсан фокус дээр\" дефолтоор) хэрэгжүүлдэг.",
      // [Auto-translated] "You can use any web service as a data source for multiple-choice questions. To populate choice values, enter the URL of the service providing the data."
      url: "Та ямар ч вэб үйлчилгээг олон сонголттой асуултуудад мэдээллийн эх сурвалж болгон ашиглаж болно. Сонголтын үнэт зүйлсийг хүн амлахын тулд өгөгдөл өгөх үйлчилгээний URL-ийг оруулна уу.",
      // [Auto-translated] "A comparison operation used to filter the drop-down list."
      searchMode: "Дуслын жагсаалтыг шүүлт хийхэд ашигладаг харьцуулах мэс засал.",
      // [Auto-translated] "Long texts in choice options will automatically generate line breaks to fit within the drop-down menu. Unselect if you want the texts to clip."
      textWrapEnabled: "Сонголтын сонголтуудын урт текстүүд нь дусал цэсний дотор багтахын тулд автоматаар шугамын завсар үүсгэх болно. Хэрэв та бичвэрүүдийг хайчлахыг хүсвэл сонгогдоогүй.",
      // [Auto-translated] "Specifies how many columns this question spans within the grid layout."
      effectiveColSpan: "Энэ асуулт хүснэгтийн загварт хэдэн багана багтаахыг тодорхойлно.",
      // [Auto-translated] "Specifies how the question appears when it is read-only. \"Read-Only\" displays the question with its usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the parent panel, page, or survey (\"Read-Only\" by default)."
      readOnlyMode: "Зөвхөн унших боломжтой үед асуулт хэрхэн харагдахыг зааж өгдөг. \"Зөвхөн унших\" нь асуултыг ердийн оролтын удирдлагуудтай харуулдаг боловч засварлах үед идэвхгүй болгодог. \"View\" нь хариултыг текст эсвэл бусад харилцан үйлчлэлгүй элементээр харуулдаг. \"Inherit\" нь эцэг самбар, хуудас эсвэл судалгааны горимыг ашигладаг (\"Зөвхөн унших\" нь анхдагчаар).",
      // [Auto-translated] "Displays hints for available keyboard actions below this question. The \"Inherit\" option applies the survey-level setting."
      showKeyboardHints: "Энэ асуултын доор гарын үйлдлүүдийн зөвлөмжийг харуулна. \"Inherit\" сонголт нь судалгааны түвшний тохиргоог хэрэгжүүлдэг."
    },
    surveyvalidator: {
      // "Use the magic wand icon to define when the question's value is considered valid."
      expression: "Асуултын үнэ цэн хэзээ хүчин төгөлдөр болохыг тодорхойлохын тулд ид шидийн саваа тэмдгийг ашигла.",
      // [Auto-translated] "Errors block progress until resolved. Warnings highlight issues but allow to continue. Informational notes offer additional context or neutral guidance. When using warnings or informational notes, we recommend enabling immediate validation: \"Survey\" → \"Validation\" → \"Run validation\" → \"After an answer has changed\"."
      notificationType: "Алдаа нь шийдвэрлэгдэх хүртэл хөгжил дэвшлийг зогсоодог. Сэрэмжлүүлэг нь асуудлуудыг тодотгож байгаа ч үргэлжлүүлэхийг зөвшөөрдөг. Мэдээллийн тэмдэглэл нь нэмэлт хам сэдэв эсвэл төвийг сахисан удирдамжийг санал болгодог. Сэрэмжлүүлэг, мэдээллийн тэмдэглэл ашиглахдаа \"Survey\" → \"Validation\" → \"Run validation\" → \"Answer has changed\" зэрэг шууд баталгаажуулалтыг идэвхжүүлэхийг зөвлөж байна."
    },
    signaturepad: {
      // "Sets the width of the displayed signature area and the resulting image."
      signatureWidth: "Үзүүлсэн гарын үсэг зурсан хэсгийн өргөнийг болон үүний үр дүнд бий болсон зургийг тогтоо.",
      // "Sets the height of the displayed signature area and the resulting image."
      signatureHeight: "Үзүүлсэн гарын үсэг зурсан хэсгийн өндрийг болон үүний үр дүнд бий болсон зургийг тогтооно.",
      // "Select if you want the signature area to fill all available space within the question box while maintaining the default 3:2 aspect ratio. When custom width and height values are set, the setting will keep the aspect ratio of these dimensions."
      signatureAutoScaleEnabled: "Хэрэв та гарын үсэг зурах талбайгаа асуултын хайрцаг доторх бүх боломжит зайг бөглөж, стандарт 3:2 талын харьцааг хадгалахыг хүсэж байвал сонго. Custom өргөн, өндөр үнэ цэнийг тогтоох үед тохиргоо нь эдгээр хэмжээсийн тал харьцааг хадгална."
    },
    file: {
      // "Specifies the display height of uploaded images in the preview and the actual height of images taken with the camera. In single file upload mode, the display height is limited by the preview area; in multiple file upload mode, it is limited by the thumbnail area."
      imageHeight: "Урьдчилан харах хэсэгт оруулсан зургуудын үзүүлэх өндрийг болон камераар авсан зургуудын бодит өндрийг тодорхойлно. Нэг файл upload mode-д дэлгэцийн өндрийг урьдчилан харах талбайгаар хязгаарладаг. Multiple file upload mode-д thumbnail хэсгээр хязгаарлагддаг.",
      // "Specifies the display width of uploaded images in the preview and the actual width of images taken with the camera. In single file upload mode, the display width is limited by the preview area; in multiple file upload mode, it is limited by the thumbnail area."
      imageWidth: "Урьдчилан харах хэсэгт оруулсан зургуудын дэлгэцийн өргөнийг болон камераар авсан зургуудын бодит өргөнийг тодорхойлно. Нэг файл upload mode-д дэлгэцийн өргөнийг урьдчилан харах талбайгаар хязгаарладаг. Multiple file upload mode-д thumbnail хэсгээр хязгаарлагддаг.",
      // [Auto-translated] "Displays thumbnail previews for uploaded files when possible. Unselect if you want to show file icons instead."
      allowImagesPreview: "Боломжтой бол татаж авсан файлуудад зориулсан эрхий хурууны урьдчилсан үзүүлэлтийг үзүүлнэ. Оронд нь файлын зургуудыг үзүүлэхийг хүсвэл сонгогдоогүй.",
      // [Auto-translated] "Triggers a prompt asking to confirm the file deletion."
      confirmDelete: "Файл устгахыг баталгаажуулах хүсэлт үүсдэг."
    },
    image: {
      // "The \"Auto\" option automatically determines the suitable mode for display - Image, Video, or YouTube - based on the source URL provided."
      contentMode: "\"Авто\" сонголт нь эх сурвалж URL-д суурилсан зураг, видео, эсвэл YouTube - харуулах тохиромжтой хэв маягийг автоматаар тодорхойлдог."
    },
    imagepicker: {
      // [Auto-translated] "Overrides the minimum and maximum height values."
      imageHeight: "Хамгийн бага болон хамгийн их өндөр үнэ цэнийг давхардна.",
      // [Auto-translated] "Overrides the minimum and maximum width values."
      imageWidth: "Хамгийн бага, хамгийн их өргөний үнэ цэнийг давхардалд оруулах.",
      // [Auto-translated] "\"Value\" serves as an item ID used in conditional rules; \"Text\" is displayed to respondents."
      choices: "\"Value\" нь нөхцөлийн дүрэмд хэрэглэгддэг item ID юм; \"Текст\" нь хариулагчдад харагдана.",
      // "Choose between \"Image\" and \"Video\" to set the content mode of the media selector. If \"Image\" is selected, ensure that all options provided are image files in the following formats: JPEG, GIF, PNG, APNG, SVG, BMP, ICO. Similarly, if \"Video\" is selected, ensure that all options are direct links to video files in the following formats: MP4, MOV, WMV, FLV, AVI, MKV. Please note that YouTube links are not supported for video options."
      contentMode: "Хэвлэл мэдээллийн хэрэгслийн сонгогчийн агуулгын хэв маягийг тогтоохын тулд \"Image\" болон \"Video\" хоёрын аль нэгийг сонго. Хэрэв \"Зураг\" гэж сонгосон бол өгөгдсөн бүх хувилбарууд нь дараах форматаар зургийн файлууд болохыг анхаарна уу: JPEG, GIF, PNG, APNG, SVG, BMP, ICO. Үүнтэй адилаар \"Video\" нь сонгогдвол бүх сонголт нь дараах форматаар видео файлуудын шууд холбоосууд болох MP4, MOV, WMV, FLV, AVI, MKV гэсэн форматаар байгаа эсэхийг баталгаажуулаарай. YouTube-ийн холбоосууд видео хувилбараар дэмжигдээгүйг анхаарна уу."
    },
    comment: {
      // [Auto-translated] "Sets the number of displayed lines in the input field. If the input takes up more lines, the scroll bar will appear."
      rows: "Оролт талбарт харагдах мөрүүдийн тоог тохируулна. Хэрвээ оролт илүү олон мөр эзэлбэл гүйлгэх бар гарч ирнэ."
    },
    // survey templates
    survey: {
      // "Select if you want to prevent respondents from filling out your survey."
      readOnly: "Хэрэв та хариулагчдыг таны судалгааг бөглөхөд саад болохыг хүсвэл сонго.",
      // [Auto-translated] "Specifies how read-only questions appear, including on the preview page. \"Read-Only\" (default) displays questions with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements."
      readOnlyMode: "Зөвхөн унших асуултууд хэрхэн харагдахыг заасан, урьдчилсан үзэх хуудсанд ч багтана. \"Зөвхөн унших\" (анхдагч) нь асуултыг ердийн оролтын удирдлагуудтай харуулдаг боловч засварлах үед идэвхгүй болгодог. \"Харах\" нь хариултыг текст эсвэл бусад харилцан үйлчлэлгүй элементээр харуулдаг.",
      // "Sets the location of the progress bar. The \"Auto\" value displays the progress bar above or below the survey header."
      progressBarLocation: "Явцын барын байршлыг тогтооно. \"Auto\" value нь судалгааны гарчгийн дээр эсвэл доод тал дахь явцын барыг харуулна."
    },
    filter: {
      // [Auto-translated] "Select a Multi-Select Matrix or Dynamic Matrix to filter its rows, or a Dynamic Panel to filter its entries."
      targetQuestion: "Олон сонголтын матриц эсвэл Динамик матрицыг мөрүүдийг шүүхийн тулд сонгоно, эсвэл Динамик самбарыг сонгон бичвэрүүдийг шүүж болно.",
      // [Auto-translated] "When you select a question under **Question to filter**, Survey Creator adds its visible matrix columns or panel questions as filter fields. Remove fields to exclude them from filtering and search. You can also add fields based on hidden columns or questions."
      fields: "**Шүүлтүүрт асуулт** дор асуулт сонгох үед Survey Creator нь харагдах матриц баганууд эсвэл самбарын асуултуудыг шүүлтүүрийн талбар болгон нэмдэг. Талбаруудыг шүүлтүүр болон хайлтаас хасахын тулд устгана уу. Мөн нуусан баганууд эсвэл асуултууд дээр үндэслэн талбар нэмэх боломжтой.",
      // [Auto-translated] "The preset applied when the survey starts."
      defaultPreset: "Судалгаа эхлэх үед хэрэгжсэн урьдчилсан тохиргоо.",
      // [Auto-translated] "The search bar looks for matches in the selected fields. Leave empty to search in all available fields."
      searchFields: "Хайлтын мөр сонгогдсон талбаруудаас тохирох зүйлсийг хайна. Бүх боломжит талбаруудад хайхад хоосон үлдээнэ үү."
    },
    filterpreset: {
      // [Auto-translated] "Use field names in curly brackets, for example: {price} < 20 and {category} anyof ['Beverages']."
      expression: "Талбарын нэрийг мушгирсан хаалтанд ашиглана уу, жишээ нь: {price} < 20 ба {category} ['Ундаан'] аль нэгэн."
    },
    filterfield: {
      // [Auto-translated] "Select the operators users can apply when filtering by this field. Leave empty to offer all operators supported by the field type."
      operators: "Энэ талбараар шүүх үед хэрэглэгчид ашиглаж болох операторуудыг сонгоно уу. Талбарын төрлөөр дэмжигдсэн бүх операторуудыг санал болгохын тулд хоосон үлдээнэ үү."
    },
    matrixdropdowncolumn: {
      // "A column ID that is not visible to respondents."
      name: "Хариулагчдад харагдахгүй байгаа баганын ID.",
      // "When enabled for a column, a respondent is required to provide a unique response for each question within this column."
      isUnique: "Баганыг авах боломжтой бол асуултад хариулагч нь энэ баганан доторх асуулт бүрд өвөрмөц хариулт өгөх шаардлагатай.",
      // "Sets the number of displayed lines in the input field. If the input takes up more lines, the scroll bar will appear."
      rows: "Оролтын талбар дахь харуулсан мөрүүдийн тоог тогтооно. Хэрэв оролт нь илүү олон мөртэй бол хуйлмал тавиур гарч ирнэ.",
      // "Use the magic wand icon to set a conditional rule that determines column visibility."
      visibleIf: "Ид шидийн wand icon-ийг ашиглан баганын харагдах байдлыг тодорхойлох нөхцөлтэй дүрмийг тогтоо.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the column."
      enableIf: "Шидэт wand зургыг ашиглан баганын зөвхөн унших хэв маягийг хаах нөхцөлтэй дүрмийг тогтоо.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "Наад зах нь нэг үүрээ засах асуулт хариулт байхгүй л бол судалгаа явуулахаас сэргийлдэг нөхцөлийн дүрмийг тогтоохын тулд шидэт туузны зургыг ашигла.",
      // "When selected, creates an individual column for each choice option."
      showInMultipleColumns: "Сонгогдсон тохиолдолд сонголт бүрд зориулж багана үүсгэнэ.",
      // [Auto-translated] "Arranges choice options in a multi-column layout. When set to 0, the options are displayed in a single line. When set to -1, the actual value is inherited from the \"Nested column count\" property of the parent matrix."
      colCount: "Сонголтын хувилбаруудыг олон баганатай загвараар байрлуулна. 0 болговол сонголтууд нэг мөр хэлбэрээр харагдана. -1 болговол бодит үнэ нь эцэг матрицын \"Nested column count\" шинж чанараас өвлөгдэнэ.",
      // [Auto-translated] "Specifies how cells in this column appear when they are read-only. \"Read-Only\" displays the cells with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the matrix or survey (\"Read-Only\" by default)."
      readOnlyMode: "Энэ баганын эсүүд зөвхөн унших үед хэрхэн харагдахыг заадаг. \"Зөвхөн унших\" нь эсүүдийг ердийн оролтын удирдлагуудтай харуулдаг боловч засварлах үед идэвхгүй болгодог. \"View\" нь хариултыг текст эсвэл бусад харилцан үйлчлэлгүй элементээр харуулдаг. \"Inherit\" нь матриц эсвэл судалгааны горимыг ашигладаг (\"Зөвхөн унших\" нь анхдагчаар)."
    },
    slider: {
      // "The lowest number that users can select."
      min: "Хэрэглэгчдийн сонгож болох хамгийн бага тоо.",
      // "The highest number that users can select."
      max: "Хэрэглэгчдийн сонгож болох хамгийн өндөр тоо.",
      // "The interval between selectable scale values. For example, a step of 5 will allow users to select 0, 5, 10, etc."
      step: "Сонгож болох масштабын хоорондох интервал. Жишээ нь, 5-ын алхам нь хэрэглэгчдэд 0, 5, 10 гэх мэтийг сонгох боломжийг олгоно.",
      // "The minimum distance between the slider thumbs a user can set."
      minRangeLength: "Хэрэглэгчийн тохируулж болох слайдерын эрхий хурууны хоорондох хамгийн бага зай.",
      // "The maximum distance between the slider thumbs a user can set."
      maxRangeLength: "Хэрэглэгчийн тохируулж болох слайдер эрхий хурууны хоорондох зай.",
      // "Specifies how many scale labels to generate. A value of -1 means the number is calculated automatically based on the Min value and Max value."
      labelCount: "Хэдэн хэмжээний шошго үүсгэхийг тодорхойлно. -1 гэдэг нь тоо нь Min value болон Max value дээр үндэслэн автоматаар тооцогдоно гэсэн үг.",
      // "Use `{0}` as a placeholder for the actual value."
      labelFormat: "Бодит үнэ цэнийг '{0}' болгон ашигла.",
      // "Allows you to define custom labels at specific values and optionally assign corresponding text to them (e.g., 0 = \"Poor\", 100 = \"Excellent\")."
      customLabels: "Тодорхой хэмжээгээр тусгай шошго тодорхойлох болон тэдгээрт тохирох текстийг томилох боломжийг олгодог (жишээ нь, 0 = \"Муу\", 100 = \"Маш сайн\").",
      // "Use `{0}` as a placeholder for the actual value."
      tooltipFormat: "Бодит үнэ цэнийг '{0}' болгон ашигла.",
      // "Allows users to move one thumb past the other."
      allowSwap: "Хэрэглэгчдэд нэг эрхий хуруугаа нөгөөгийнхөө хажуугаар өнгөрөх боломжийг олгоно.",
      // [Auto-translated] "Displays a button that clears the selected slider value and sets it to undefined."
      allowClear: "Сонгосон слайдерын утгыг цэвэрлэж undefined болгох товчлуурыг харуулна.",
      // "Defines the slider's minimum value dynamically using an expression. Supports basic calculations (e.g, `{q1_id} + {q2_id}`), Boolean logic (e.g., `{age} > 60`), and functions like `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, and more."
      minValueExpression: "Слайдерын хамгийн бага үнэ цэнийг илэрхийлэл ашиглан динамик байдлаар тодорхойлно. Үндсэн тооцоолол (жишээ нь, '{q1_id} + {q2_id}'), Boolean logic (жишээ нь, '{age} > 60'), мөн 'iif()', 'today()', 'age()', 'min()', 'max()', 'avg()' зэрэг функц��удыг дэмждэг.",
      // "Defines the slider's maximum value dynamically using an expression. Supports basic calculations (e.g, `{q1_id} + {q2_id}`), Boolean logic (e.g., `{age} > 60`), and functions like `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, and more."
      maxValueExpression: "Слайдерын хамгийн их үнэ цэнийг илэрхийлэл ашиглан динамик байдлаар тодорхойлно. Үндсэн тооцоолол (жишээ нь, '{q1_id} + {q2_id}'), Boolean logic (жишээ нь, '{age} > 60'), мөн 'iif()', 'today()', 'age()', 'min()', 'max()', 'avg()' зэрэг функцуудыг дэмждэг."
    },
    // [Auto-translated] "Makes this choice exclusive. When selected by a user, it will automatically deselect all other options in the question."
    isExclusive: "Энэ сонголтыг онцгой болгодог. Хэрэглэгч сонговол асуултын бусад бүх сонголтыг автоматаар хасна.",
    matrixcolumn: {
      // [Auto-translated] "Makes checkboxes in this column exclusive. When selected by a user, they will automatically deselect all other checkboxes in the same row."
      isExclusive: "Энэ багананд байгаа чекбоксуудыг онцгой болгосон. Хэрэглэгч сонговол ижил мөрөн дэх бусад бүх тэмдэглэгээг автоматаар хасна."
    },
    // [Auto-translated] "Select if uppercase and lowercase letters in the regular expression must be treated as equivalent."
    caseInsensitive: "Тогтмол илэрхийлэлд байгаа uppercase болон lowercase үсгийг эн тэнцүү гэж үзэх ёстой эсэхийг сонгоно уу.",
    // "Choose from: \"Static\" - sets a fixed width; \"Responsive\" - makes the survey occupy the full width of the screen; \"Auto\" - applies either of the two depending on the question types used."
    widthMode: "Сонгоно уу: \"Статик\" - тогтмол өргөнийг тогтоох; \"Responsive\" - судалгааг дэлгэцийн бүрэн өргөнийг эзэлдэг болгодог; \"Авто\" - ашигласан асуултын төрлөөс хамааран аль нэгийг нь хэрэглэнэ.",
    // "Assign a unique cookie value for your survey. The cookie will be set in a respondent's browser upon survey completion to prevent repetitive survey submissions."
    cookieName: "Хэрэглэгч нэг судалгааг хоёр удаа бөглөхөөс Күүки сэргийлнэ.",
    // [Auto-translated] "Paste an image link (no size limits) or click the folder icon to browse a file from your computer (up to 64KB)."
    logo: "Зургийн холбоосыг (хэмжээ хязгаар байхгүй) эсвэл фолдерын icon дарж компьютерээсээ файлыг (64KB хүртэл) харна уу.",
    // [Auto-translated] "Sets a logo width in CSS units (px, %, in, pt, etc.)."
    logoWidth: "CSS нэгж (px, %, in, pt, гэх мэт) дээр логоны өргөнийг тогтооно.",
    // [Auto-translated] "Sets a logo height in CSS units (px, %, in, pt, etc.)."
    logoHeight: "CSS нэгж (px, %, in, pt г.м) дээр логоны өндрийг тогтооно.",
    // "Choose from: \"None\" - image maintains its original size; \"Contain\" - image is resized to fit while maintaining its aspect ratio; \"Cover\" - image fills the entire box while maintaining its aspect ratio; \"Fill\" - image is stretched to fill the box without maintaining its aspect ratio."
    logoFit: "Сонгоно уу: \"None\" - зураг анхны хэмжээгээ хадгалдаг; \"Агуулах\" - дүрсийг тал харьцаагаа хадгалахын зэрэгцээ тохируулахын тулд дахин тохируулдаг; \"Cover\" - дүрс нь тал харьцаагаа хадгалахын зэрэгцээ хайрцгийг бүхэлд нь дүүргэдэг; \"Fill\" - дүрс нь тал харьцаагаа хадгалахгүйгээр хайрцгийг дүүргэхийн тулд сунаж тогтсон.",
    // [Auto-translated] "Select if you want the survey to auto-advance to the next page once a respondent has answered all questions on the current page. This feature won't apply if the last question on the page is open-ended or allows multiple answers."
    autoAdvanceEnabled: "Оролцогч одоогийн хуудсан дээрх бүх асуултад хариулсны дараа судалгааг дараагийн хуудас руу автоматаар шилжүүлэхийг хүсч байгаа эсэхээ сонго. Хуудасны хамгийн сүүлийн асуулт нээлттэй эсвэл олон хариулт өгөх боломж олгодог бол энэ онцлог хэрэгжихгүй.",
    // [Auto-translated] "Select if you want the survey to complete automatically after a respondent answers all questions."
    autoAdvanceAllowComplete: "Асуултад хариулсан хүн бүх асуултанд хариулсны дараа судалгааг автоматаар дуусгахыг хүсвэл сонго.",
    // [Auto-translated] "Sets the visibility of navigation buttons on a page."
    showNavigationButtons: "Хуудас дээрх навигацийн товчлууруудын харагдах байдлыг тохируулна.",
    // [Auto-translated] "Sets the location of navigation buttons on a page."
    navigationButtonsLocation: "Хуудас дээрх навигацийн товчлууруудын байрлалыг тогтооно.",
    // [Auto-translated] "Enable the preview page with all or answered questions only."
    showPreviewBeforeComplete: "Зөвхөн бүх асуултаар эсвэл хариулт бүхий урьдчилан харах хуудсыг боломжтой болго.",
    // [Auto-translated] "Adds the preview page as the last step to the table of contents and to the progress bar of the \"Completed pages\" type."
    showPreviewInNavigation: "Агуулгын хүснэгт болон \"Дууссан хуудсууд\" төрлийн явцын мөр рүү урьдчилсан харах хуудсыг сүүлийн алхам болгон нэмнэ.",
    // "Applies to all questions within the survey. This setting can be overridden by title alignment rules at lower levels: panel, page, or question. A lower-level setting will override those on a higher level."
    questionTitleLocation: "Судалгааны бүх асуултад хамаарна. Энэ тохиргоог доод түвшний нэрийн зохицуулах дүрмээр давамгайлах боломжтой: panel, хуудас, эсвэл асуулт. Доод түвшний тохиргоо нь илүү өндөр түвшинд байгаа хүмүүсийг хүчингүй болгоно.",
    // [Auto-translated] "A symbol or a sequence of symbols indicating that an answer is required."
    requiredMark: "Хариу шаардлагатайг заасан бэлгэдэл буюу бэлгэ тэмдгийн дараалал.",
    // [Auto-translated] "Enter a number or letter with which you want to start numbering."
    questionStartIndex: "Дугаарлахыг хүссэн дугаар эсвэл захидлаа оруул.",
    // "Sets the location of an error message in relation to the question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box."
    questionErrorLocation: "Асуулттай холбоотой алдааны мессежийн байршлыг хүчингүй оруулсан байдлаар тогтооно. Аль нэгийг сонгоно уу: \"Топ\" - асуултын хайрцагны дээд хэсэгт алдаа текст байрлуулсан байна; \"Bottom\" - асуултын хайрцагны доод хэсэгт алдаа текст байрлуулна.",
    // [Auto-translated] "Select if you want the first input field on each page ready for text entry."
    autoFocusFirstQuestion: "Текст оруулахад бэлэн болсон хуудас бүр дээрх эхний оролтын талбарыг хүсвэл сонгоно уу.",
    // [Auto-translated] "Displays letters (A, B, C, ...) next to choices in Radio Button Group, Checkboxes, and Image Picker questions. Respondents can select choices by pressing the corresponding letter keys. You can override this setting for individual questions."
    choiceShortcutsEnabled: "Radio Button Group, Checkboxes, Image Picker асуултуудын сонголтуудын хажууд (A, B, C, ...) үсгийг харуулдаг. Хариулагчид тохирох үсгийн товчлуурыг дарж сонголтоо сонгож болно. Та энэ тохиргоог тус бүрийн асуултад давж болно.",
    checkboxbase: {
      // [Auto-translated] "Displays letters (A, B, C, ...) next to choices and lets respondents select them by pressing the corresponding letter keys. The \"Inherit\" option uses the survey-level setting."
      choiceShortcutsEnabled: "Сонголтын хажууд үсгүүдийг (A, B, C, ...) харуулж, хариулагчид тохирох үсгийн товчийг дарж сонгох боломж олгодог. \"Inherit\" сонголт нь судалгааны түвшний тохиргоог ашигладаг."
    },
    // [Auto-translated] "Displays hints for available keyboard actions below questions. You can override this setting for individual questions."
    showKeyboardHints: "Асуултын доор гарын үйлдлийн боломжит зөвлөмжүүдийг харуулна. Та энэ тохиргоог хувь хүний асуултад өөрчилж болно.",
    // "Keeps the original order of questions or randomizes them. The effect of this setting is only visible in the Preview tab."
    questionOrder: "Асуултуудын анхны дарааллыг хадгалах эсвэл санамсаргүйгээр авч явдаг. Энэ тохиргооны үр нөлөө нь зөвхөн Preview таб-д харагдана.",
    // [Auto-translated] "For text entry questions only."
    maxTextLength: "Зөвхөн текст оруулах асуултуудад зориулна.",
    // [Auto-translated] "For question comments only."
    maxCommentLength: "Асуулт хариултын хувьд зөвхөн.",
    // [Auto-translated] "Sets the number of displayed lines in text areas for question comments. If the input takes up more lines, the scroll bar appears."
    commentAreaRows: "Асуултын тайлбар бичвэрийн хэсэгт харагдах мөрийн тоог тогтооно. Хэрвээ оролт илүү олон мөр эзэлбэл гүйлгэх бар гарч ирнэ.",
    // [Auto-translated] "Select if you want question comments and Long Text questions to auto-grow in height based on the entered text length."
    autoGrowComment: "Асуулт хариулт болон Урт Текст асуултыг орсон текст урт дээр үндэслэн өндрөөс автоматаар өсгөхийг хүсвэл сонгоно уу.",
    // [Auto-translated] "For question comments and Long Text questions only."
    allowResizeComment: "Асуулт хариулт болон Урт текстийн асуултуудад зөвхөн.",
    // [Auto-translated] "Custom variables serve as intermediate or auxiliary variables used in form calculations. They take respondent inputs as source values. Each custom variable has a unique name and an expression it's based on."
    calculatedValues: "Үйлчилгээний хувьсагчид нь форм тооцоололд хэрэглэгддэг дундын буюу туслах хувьсагчид болж үйлчилдэг. Тэд хариулагчийн оруулсан хувь нэмрийг эх сурвалжийн үнэт зүйлс гэж үздэг. Custom хувьсагч бүр өвөрмөц нэртэй, дээр нь суурилсан илэрхийлэлтэй байдаг.",
    // [Auto-translated] "Select if you wish the calculated value of the expression to be saved along with survey results."
    includeIntoResult: "Тухайн илэрхийллийн тооцоолсон үнэ цэнийг судалгааны үр дүнгийн хамт хадгалахыг хүсвэл сонгоорой.",
    // [Auto-translated] "When selected, the value stays empty until the respondent completes the survey. Leave this setting off if the value needs to update as answers change, or if a condition, trigger, or other expression uses it during the survey."
    calculateOnComplete: "Сонгогдсон үед утга нь судалгааг дуусгах хүртэл хоосон хэвээр үлдэнэ. Хариулт өөрчлөгдөхөд утга шинэчлэгдэх шаардлагатай бол, эсвэл судалгааны явцад нөхцөл, триггер эсвэл өөр илэрхийлэл үүнийг ашиглаж байвал энэ тохиргоог унтраасан.",
    // "A trigger is an event or condition that is based on an expression. Once the expression is evaluated to \"true\", a trigger sets off an action. Such an action can optionally have a target question it affects."
    triggers: "Триггер гэдэг нь илэрхийлэлд тулгуурласан үйл явдал буюу нөхцөл байдлыг хэлж байгаа юм. Илэрхийлэлийг \"үнэн\" гэж үнэлсний дараа триггер үйлдэл гаргадаг. Ийм үйлдэл нь үүнд нөлөөлдөг байны асуултыг сонголтоор тавьж болно.",
    // [Auto-translated] "Choose whether or not to clear values for questions hidden by conditional logic and when to do it."
    clearInvisibleValues: "Нөхцөл байдлын логикоор нуусан асуултуудын үнэ цэнийг тодорхой болгох уу, хэзээ хийх үү гэдгийг сонго.",
    // "Choose from: \"On lost focus\" - the value is updated when the input field loses focus; \"While typing\" - the value is updated in real-time, as users are typing."
    textUpdateMode: "Сонгоно уу: \"Алдагдсан фокус дээр\" - оролтын талбар анхаарлаа алдсан үед үнэ цэнэ нь шинэчлэгддэг; \"Цахимаар бичих\" - хэрэглэгчид бичихийн хэрээр үнэ цэнэ нь бодит цаг хугацаанд шинэчлэгддэг.",
    // [Auto-translated] "The left value serves as a column ID used in conditional rules, the right value is displayed to respondents."
    columns: "Зүүн үнэ цэнэ нь нөхцөлийн дүрэмд хэрэглэгддэг баганын ID болж үйлчилдэг бөгөөд зөв үнэ цэнийг хариулагчдад үзүүлдэг.",
    // "The left value serves as a row ID used in conditional rules, the right value is displayed to respondents."
    rows: "Зүүн үнэ цэнэ нь нөхцөлийн дүрэмд хэрэглэгддэг мөрийн ID болж үйлчилдэг, зөв үнэ цэнийг хариулагчдад үзүүлдэг.",
    // [Auto-translated] "Accepts CSS values (px, %, in, pt, etc.)."
    columnMinWidth: "CSS-ийн үнэт зүйлсийг (px, %, in, pt г.м) хүлээн зөвшөөрдөг.",
    // [Auto-translated] "Accepts CSS values (px, %, in, pt, etc.)."
    rowTitleWidth: "CSS-ийн үнэт зүйлсийг (px, %, in, pt г.м) хүлээн зөвшөөрдөг.",
    // "Visible only if at least one column displays total values set with \"Aggregation method\" or \"Total value expression\"."
    totalText: "Хамгийн багадаа нэг багана Нэмэх төрлийн эвсэл нэмэх үйлдэлтэй үед л харагдах боломжтой.",
    // "Sets the location of an error message in relation to a cell with invalid input. The \"Inherit\" option applies the setting from the \"Error message alignment\" property."
    cellErrorLocation: "Хүчингүй оруулсан эстэй холбоотой алдааны мессежийн байршлыг тогтооно. \"Өв залгамж\" сонголт нь \"Error message alignment\" өмчийн тохиргоог хэрэгжүүлдэг.",
    // "Sets the location of error messages for questions nested in detail sections. The \"Inherit\" option applies the setting from the \"Error message alignment\" property."
    detailErrorLocation: "Нарийвчилсан хэсгүүдэд байрласан асуултуудын алдааны мессежүүдийн байршлыг тохируулна. \"Inherit\" сонголт нь \"Error message alignment\" шинж чанарын тохиргоог хэрэглэнэ.",
    // "When the \"Prevent duplicate responses\" property is enabled, a respondent attempting to submit a duplicate entry will receive the following error message."
    keyDuplicationError: "\"Хуулбарласан хариу арга хэмжээ авахаас урьдчилан сэргийлье\" өмчийг боломжтой болгоход хуулбарлан оруулахыг оролдсон хариулагч дараах алдааны мэдээг хүлээн авна.",
    matrixdropdown: {
      // [Auto-translated] "When the \"Prevent duplicate responses\" property is enabled for a matrix column, a respondent attempting to submit a duplicate entry will receive the following error message."
      keyDuplicationError: "Матриц багананд \"Prevent duplicate responses\" свойствийг идэвхжүүлбэл давхар тайлбар илгээх гэж оролдсон респондент дараах алдааны мессеж хүлээн авна."
    },
    // [Auto-translated] "Allows you to calculate total values based on an expression. The expression can include basic calculations (`{q1_id} + {q2_id}`), Boolean expressions (`{age} > 60`) and functions ('iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc.)."
    totalExpression: "Илэрхийллийн үндсэн дээр нийт үнэт зүйлсийг тооцох боломжийг танд олгож байна. Илэрхийлэл нь үндсэн тооцоо ('{q1_id} + {q2_id}'), Бөүлийн илэрхийллүүд ('{нас} > 60') функцууд ('iif()', 'өнөөдөр()', 'мин()', 'мин()', 'max()', 'avg()', г.м.",
    // "Reference a column ID to require a user to provide a unique response for each question within the specified column."
    keyName: "Хэрэв өгөгдсөн багана адил утгатай бол санал асуулга \"Давтагдсан утга\" гэсэн алдааг харуулна.",
    // "Type a subtitle."
    description: "Дэд гарчиг бичнэ.",
    // [Auto-translated] "Choose a language to begin creating your survey. To add a translation, switch to a new language and translate the original text here or in the Translations tab."
    locale: "Судалгаагаа хийж эхлэх хэл сонго. Орчуулга нэмэхийн тулд шинэ хэл рүү шилжиж, эх бичвэрийг энд эсвэл Translations tab-д орчуулна.",
    // "Sets the location of a detail section in relation to a row. Choose from: \"None\" - no detail section is added; \"Under the row\" - a detail section is placed under each row of the matrix; \"Under the row, display one detail section only\" - a detail section is displayed under a single row only, the remaining sections are collapsed."
    detailPanelMode: "Нарийвчилсан хэсгийн байршлыг дараалалтай холбон тогтооно. Сонголтоос: \"Үгүй\" - ямар ч өргөтгөл нэмэгдсэнгүй; \"Мөрийн доор\" - матрицын мөр бүрийн доор эгнээний өргөтгөл байрлуулна; \"Мөрийн доор зөвхөн нэг эгнээний өргөтгөлийг үзүүл\" - зөвхөн нэг эгнээний дор өргөтгөл үзүүлдэг, үлдсэн эгнээний өргөтгөлүүд нь нурдаг.",
    // "Choose from: \"None\" - image maintains its original size; \"Contain\" - image is resized to fit while maintaining its aspect ratio; \"Cover\" - image fills the entire box while maintaining its aspect ratio; \"Fill\" - image is stretched to fill the box without maintaining its aspect ratio."
    imageFit: "Сонгоно уу: \"None\" - зураг анхны хэмжээгээ хадгалдаг; \"Агуулах\" - дүрсийг тал харьцаагаа хадгалахын зэрэгцээ тохируулахын тулд дахин тохируулдаг; \"Cover\" - дүрс нь тал харьцаагаа хадгалахын зэрэгцээ хайрцгийг бүхэлд нь дүүргэдэг; \"Fill\" - дүрс нь тал харьцаагаа хадгалахгүйгээр хайрцгийг дүүргэхийн тулд сунаж тогтсон.",
    // "The \"Inherit\" option applies a survey-level setting (\"Disabled\" by default)."
    autoGrow: "Өгөгдлийг оруулж байгаа үед оролтын талбайн өндрийг аажмаар нэмэгдүүлдэг. \"Input талбарын өндрийг (in lines)\" тохиргоог давхардна.",
    // [Auto-translated] "The \"Inherit\" option applies a survey-level setting (\"Enabled\" by default)."
    allowResize: "\"Inherit\" сонголт нь судалгааны түвшинд тохируулгыг хэрэглэдэг (\"Enabled\" default).",
    // "A time interval in seconds after which the survey auto-advances to the \"Thank You\" page. When set to 0, counts the time spent on the survey."
    timeLimit: "Цаг хугацааны интервал секундын дотор. Үүний дараа судалгаа автоматаар \"Thank You\" хуудас руу орж байна.",
    // [Auto-translated] "A time interval in seconds after which the survey auto-advances to the next page. Hides the \"Previous\" navigation button. When set to 0, counts the time spent on the current page."
    timeLimitPerPage: "Секундын хугацааны дараа судалгаа автоматаар дараагийн хуудас руу шилждэг. \"Өмнөх\" навигацийн товчийг нууна. 0 болговол тухайн хуудсанд зарцуулсан хугацааг тооцно.",
    // [Auto-translated] "Enable this option to trigger validation when a user focuses on an empty input field and then leaves it without making any changes."
    validateVisitedEmptyFields: "Хэрэглэгч хоосон оролтын талбар дээр төвлөрч, дараа нь ямар нэгэн өөрчлөлт хийхгүйгээр орхих үед баталгаажуулалтыг өдөөх боломжийг энэ боломжийг олго.",
    page: {
      // "A page ID that is not visible to respondents."
      name: "Оролцогчдод харагдахгүй хуудасны ID.",
      // "Type a page subtitle."
      description: "Хуудасны дэд гарчиг гэж бич.",
      // "A caption displayed on a navigation button in the progress bar or table of contents (TOC). If you leave this field empty, the navigation button will use the page title or page name. To enable the progress bar or TOC, go to \"Survey\" → \"Navigation\"."
      navigationTitle: "Progress bar эсвэл table of contents (TOC) дахь навигацийн товчлуур дээр харагдах тайлбар. Энэ талбарыг хоосон үлдээвэл навигацийн товчлуур хуудасны гарчиг эсвэл хуудасны нэрийг ашиглана. Progress bar эсвэл TOC-г идэвхжүүлэхийн тулд \"Survey\" → \"Navigation\" руу орно.",
      // "A time interval in seconds after which the survey auto-advances to the next page. Hides the \"Previous\" navigation button. When set to 0, counts the time spent on the current page."
      timeLimit: "Судалгааны автоматаар дараагийн хуудас руу урагшлах секундын дотор цаг хугацаа.",
      // "Use the magic wand icon to set a conditional rule that determines page visibility."
      visibleIf: "Илбийн wand icon-ийг ашиглан хуудасны харагдах байдлыг тодорхойлох нөхцөлтэй дүрэм тогтооно.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the page."
      enableIf: "Зөвхөн хуудсанд зориулсан унших хэв маягийг хаах нөхцөлтэй дүрмийг тогтоохын тулд шидэт wand зургыг ашигла.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "Наад зах нь нэг үүрээ засах асуулт хариулт байхгүй л бол судалгаа явуулахаас сэргийлдэг нөхцөлийн дүрмийг тогтоохын тулд шидэт туузны зургыг ашигла.",
      // "Applies to all questions within this page. When set to \"Hidden\", it also hides question descriptions. If you want to override this setting, define title alignment rules for individual questions or panels. The \"Inherit\" option applies the survey-level setting (\"Top\" by default)."
      questionTitleLocation: "Энэ хуудсан дахь бүх асуултад хамаарна. Хэрэв та энэ тохиргоог хүчингүй болгохыг хүсвэл хувь хүний асуулт эсвэл панелуудын нэрийн зохицуулах дүрмүүдийг тодорхойл. \"Өв залгамж\" сонголт нь судалгааны түвшний тохиргоог (\"Top\" by default) хэрэгжүүлдэг.",
      // [Auto-translated] "Sets consistent width for question titles when they are aligned to the left of their question boxes. Accepts CSS values (px, %, in, pt, etc.)."
      questionTitleWidth: "Асуултын хайрцгуудынхаа зүүн талд эгнэн зогсож байх үед асуултын нэрний тогтмол өргөнийг тогтоо. CSS-ийн үнэт зүйлсийг (px, %, in, pt г.м) хүлээн зөвшөөрдөг.",
      // "Sets the location of an error message in relation to the question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box. The \"Inherit\" option applies the survey-level setting (\"Top\" by default)."
      questionErrorLocation: "Асуулттай холбоотой алдааны мессежийн байршлыг хүчингүй оруулсан байдлаар тогтооно. Аль нэгийг сонгоно уу: \"Топ\" - асуултын хайрцагны дээд хэсэгт алдаа текст байрлуулсан байна; \"Bottom\" - асуултын хайрцагны доод хэсэгт алдаа текст байрлуулна. \"Өв залгамж\" сонголт нь судалгааны түвшний тохиргоог (\"Top\" by default) хэрэгжүүлдэг.",
      // "Keeps the original order of questions or randomizes them. The \"Inherit\" option applies the survey-level setting (\"Original\" by default). The effect of this setting is only visible in the Preview tab."
      questionOrder: "Асуултуудын анхны дарааллыг хадгалах эсвэл санамсаргүйгээр авч явдаг. \"Өв залгамж\" сонголт нь судалгааны түвшний тохиргоог (\"Оригинал\" дефолтоор) хэрэгжүүлдэг. Энэ тохиргооны үр нөлөө нь зөвхөн Preview таб-д харагдана.",
      // "Sets the visibility of navigation buttons on the page. The \"Inherit\" option applies the survey-level setting, which defaults to \"Visible\"."
      showNavigationButtons: "Хуудсан дээр навигацийн товчны харагдах байдлыг тогтоо. \"Өв залгамжлах\" хувилбар нь \"Үзэгдэх\" гэсэн сонголт бүхий судалгааны түвшний тохиргоог хэрэгжүүлдэг.",
      // [Auto-translated] "This table lets you configure each grid column on the page. It automatically sets the width percentage for each column based on the maximum number of elements in a row. To customize the grid layout, manually adjust these values and define the title width for all questions in each column."
      gridLayoutColumns: "Энэ хүснэгт нь хуудас дээрх grid багана бүрийг тохируулах боломжийг олгодог. Энэ нь нэг мөр дэх элементүүдийн хамгийн их тооноос шалтгаалан багана бүрийн өргөнийн хувийг автоматаар тогтоодог. Хүснэгтийн байрлалыг тохируулахын тулд эдгээр үнэ цэнийг гараар тохируулж, багана бүр дэх бүх асуултын гарчгийн өргөнийг тодорхойл.",
      // [Auto-translated] "Specifies how questions on this page appear when they are read-only. \"Read-Only\" displays the questions with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the survey (\"Read-Only\" by default)."
      readOnlyMode: "Энэ хуудсан дээрх асуултууд зөвхөн унших үед хэрхэн харагдахыг заана. \"Зөвхөн унших\" нь асуултуудыг ердийн оролтын удирдлагуудтай харуулдаг боловч засварлах үед идэвхгүй болгодог. \"View\" нь хариултыг текст эсвэл бусад харилцан үйлчлэлгүй элементээр харуулдаг. \"Inherit\" нь судалгааны горимыг ашигладаг (\"Зөвхөн унших\" нь анхдагчаар)."
    },
    // [Auto-translated] "Sets the location of a timer on a page."
    timerLocation: "Хуудас дээрх цаг хэмжигчийн байрлалыг тогтооно.",
    // "Choose from: \"Locked\" - users cannot expand or collapse entries; \"Collapse all\" - all entries start in a collapsed state; \"Expand all\" - all entries start in an expanded state; \"First expanded\" - only the first entry is initially expanded. Applies if \"Entry display mode\" is set to \"List\" and the \"Entry title pattern\" property is specified."
    panelsState: "Сонгоно уу: \"Locked\" - хэрэглэгчид панелуудыг өргөтгөх, нураах боломжгүй; \"Бүх нуралт\" - бүх панел нурсан байдлаас эхэлнэ; \"Бүх хүрээг өргөтгөнө\" - бүх панелууд өргөтгөсөн байдлаас эхэлнэ; \"First expanded\" - зөвхөн эхний панел нь эхэндээ өргөжсөн.",
    // [Auto-translated] "Enter a shared property name within the array of objects that contains the image or video file URLs you want to display in the choice list."
    imageLinkName: "Сонгосон жагсаалтанд харуулахыг хүссэн зураг эсвэл видео файл URL-уудыг агуулсан олон тооны эд зүйлсийн дотор хуваалцсан өмчийн нэрийг оруулна уу.",
    // "The left value serves as an item ID used in conditional rules, the right value is displayed to respondents."
    choices: "Зүүн үнэ цэнэ нь нөхцөлийн дүрэмд хэрэглэгддэг зүйл ID, зөв үнэ цэнийг хариулагчдад үзүүлдэг.",
    // [Auto-translated] "Type a user-friendly title to display."
    title: "Хэрэглэгчдэд тохиромжтой нэр бичиж харуулах.",
    // [Auto-translated] "Ensures that users won't complete the survey until files are uploaded."
    waitForUpload: "Файлуудыг татаж авах хүртэл хэрэглэгчид судалгааг хийж дуусгахгүй байхыг анхаарна.",
    // [Auto-translated] "Accepts CSS values (px, %, in, pt, etc.)."
    minWidth: "CSS-ийн үнэт зүйлсийг (px, %, in, pt г.м) хүлээн зөвшөөрдөг.",
    // [Auto-translated] "Accepts CSS values (px, %, in, pt, etc.)."
    maxWidth: "CSS-ийн үнэт зүйлсийг (px, %, in, pt г.м) хүлээн зөвшөөрдөг.",
    // "Accepts CSS values (px, %, in, pt, etc.)."
    width: "CSS-ийн үнэт зүйлсийг (px, %, in, pt г.м) хүлээн зөвшөөрдөг.",
    // "A join identifier is a custom key that you can assign to several questions to link them together and sync their values. These values will be merged into a single array or object and stored in survey results using the key as the property name."
    valueName: "Хэрэв энэ талбарын утгыг оруулаагүй бол хариулт нь автоматаар Нэр талбарт хадгална.",
    // [Auto-translated] "A value displayed in HTML questions and in the dynamic titles and descriptions of survey elements when the question value is empty."
    defaultDisplayValue: "HTML асуулт болон асуултын үнэ хоосон үед судалгааны элементүүдийн динамик гарчиг болон тайлбарт харагдах утга.",
    // [Auto-translated] "In single- and multiple-selection question types, each choice option has an ID and display value. When selected, this setting shows a display value instead of an ID value in HTML questions and dynamic titles and descriptions of survey elements."
    useDisplayValuesInDynamicTexts: "Ганц болон олон сонголттой асуултын төрлүүдэд сонголт бүр ID болон харуулах үнэ цэнэтэй байдаг. Энэ тохиргоо нь сонгогдсон тохиолдолд HTML асуулт болон динамик гарчиг, судалгааны элементүүдийн тодорхойлолтод ID үнэ цэнийн оронд харуулах үнэ цэнийг харуулдаг.",
    // "Choose whether or not to clear question values hidden by conditional logic and when to do it. The \"Inherit\" option applies the survey-level setting (\"Upon survey completion\" by default)."
    clearIfInvisible: "Нөхцөл байдлын логикоор нуусан үнэт зүйлсийг тодорхой болгох уу, хэзээ хийх вэ гэдгийг сонго. \"Өв залгамж\" сонголт нь судалгааны түвшний тохиргоог (\"Upon survey completion\" -ийг дефолтоор) хэрэгжүүлдэг.",
    // "Choose from: \"All\" - copies all choice options from the selected question; \"Selected\" - dynamically copies only selected choice options; \"Unselected\" - dynamically copies only unselected choice options. The \"None\" and \"Other\" options are copied by default if enabled in the source question."
    choicesFromQuestionMode: "Сонгоно уу: \"Бүгд\" - сонгосон асуултаас сонголт хийх бүх сонголтыг хуулбарласан; \"Сонгосон\" - динамикаар зөвхөн сонгосон сонголтын хувилбаруудыг хуулбарласан; \"Сонгогдоогүй\" - динамикаар зөвхөн сонгогдоогүй сонголтыг хувилдаг. \"None\" болон \"Бусад\" сонголтууд нь эх сурвалжийн асуулгад боломжтой бол default-ээр хуулагддаг.",
    // [Auto-translated] "In single- and multiple-selection question types, each choice option has an ID and display value. This setting specifies which matrix column or panel question should provide the IDs."
    choiceValuesFromQuestion: "Нэг болон олон сонголттой асуултын төрлүүдэд сонголт бүр ID болон display value-тэй байдаг. Энэ тохиргоо нь ямар матрицын багана эсвэл панелийн асуулт ID-г өгөхийг тодорхойлдог.",
    // [Auto-translated] "In single- and multiple-selection question types, each choice option has an ID and display value. This setting specifies which matrix column or panel question should provide the display texts."
    choiceTextsFromQuestion: "Нэг болон олон сонголттой асуултын төрлүүдэд сонголт бүр ID болон display value-тэй байдаг. Энэ тохиргоо нь ямар матрицын багана эсвэл панелийн асуулт үзүүлбэрийн текстийг хангахыг тодорхойлдог.",
    // [Auto-translated] "Select to let respondents add their own choices if the desired option isn't available in the dropdown. Custom choices will only be stored temporarily for the duration of the current browser session."
    allowCustomChoices: "Хэрэв хүссэн хувилбар нь доош хаягдалд байхгүй бол оролцогчдод өөрсдийн сонголтыг нэмж оруулах боломжийг олго. Custom сонголтууд нь тухайн браузерын хуралдааны туршид зөвхөн түр хугацаагаар хадгалагдах болно.",
    // [Auto-translated] "When selected, users can include additional input in a separate comment box."
    showOtherItem: "Сонгогдсон тохиолдолд хэрэглэгчид тусад нь тайлбарын хайрцагт нэмэлт оруулах боломжтой.",
    // "Displays each special choice option (\"None\", \"Other\", \"Select All\") on a new line, even when using a multiple-column layout."
    separateSpecialChoices: "Тусгай сонголт бүрийг (\"None\", \"Other\", \"Select All\") шинэ мөр дээр, бүр олон баганатай загварыг ашиглахдаа ч үзүүлдэг.",
    // [Auto-translated] "Specify the location within the service dataset where the target array of objects is located. Leave empty if the URL already points to the array."
    path: "Зорилтот олон тооны объект байрладаг үйлчилгээний мэдээллийн сан доторх байршлыг тодорхойл. URL аль хэдийн багц руу зааж байгаа бол хоосон орхи.",
    choicesbyurl: {
      // "Enter a uniform property name within the array of objects whose value will be stored as a response in survey results."
      valueName: " "
    },
    // [Auto-translated] "Enter a uniform property name within the array of objects that contains the values you want to display in the choice list."
    titleName: "Сонголтын жагсаалтад харуулахыг хүссэн үнэт зүйлсээ агуулсан олон тооны эд зүйлсийн дотор дүрэмт өмчийн нэрийг оруулна уу.",
    // [Auto-translated] "Select to allow the service to return an empty response or array."
    allowEmptyResponse: "Хоосон хариу эсвэл багцыг үйлчлэлд буцааж өгөхийг сонго.",
    // [Auto-translated] "Use the magic wand icon to set a conditional rule that determines the visibility of all choice options."
    choicesVisibleIf: "Бүх сонголтын харагдах байдлыг тодорхойлох нөхцөлтэй дүрмийг тогтоохын тулд шидэт wand зургыг ашиглана уу.",
    // [Auto-translated] "The left value serves as an item ID used in conditional rules, the right value is displayed to respondents."
    rateValues: "Зүүн үнэ цэнэ нь нөхцөлийн дүрэмд хэрэглэгддэг зүйл ID, зөв үнэ цэнийг хариулагчдад үзүүлдэг.",
    rating: {
      // "\"Auto\" selects between the \"Buttons\" and \"Dropdown\" modes based on the available width. When the width is insufficient to display buttons, the question displays a dropdown."
      displayMode: "\"Auto\" нь боломжит өргөн дээр суурилсан \"Buttons\" болон \"Dropdown\" загваруудын хооронд сонголт хийнэ. Өргөн нь товчлууруудыг харуулахад хангалтгүй үед асуулт нь дусал дуслыг харуулдаг."
    },
    // [Auto-translated] "Allows you to connect questions that produce results in different formats. When such questions are linked together using a join identifier, this shared property stores selected question values."
    valuePropertyName: "Өөр өөр форматаар үр дүн гаргадаг асуултуудыг холбох боломжийг танд олгож байна. Ийм асуултуудыг join identifier ашиглан холбох үед энэ хуваалцсан өмч хөрөнгийн дэлгүүрүүд нь сонгосон асуултын үнэ цэнийг хадгалдаг.",
    // [Auto-translated] "Select if you want to update the drop-down menu contents to match the search query that a user is typing in the input field."
    searchEnabled: "Хэрэглэгчийн оролтын талбарт бичиж байгаа хайлтын query-тэй тохируулахын тулд дусал цэсний агуулгыг шинэчлэхийг хүсвэл сонгоно уу.",
    // [Auto-translated] "A value to save in survey results when respondents give a positive answer."
    valueTrue: "Асуултад хариулсан хүмүүс эерэг хариулт өгөхөд судалгааны үр дүнг хадгалах нь үнэ цэнэтэй.",
    // [Auto-translated] "A value to save in survey results when respondents give a negative answer."
    valueFalse: "Судалгаанд оролцогчдын сөрөг хариулт өгөхөд судалгааны үр дүнг хадгалах үнэ цэнэ.",
    // [Auto-translated] "It's not recommended that you disable this option as it overrides the Preview image and makes it hard for a user to understand whether the files have been uploaded."
    showPreview: "Энэ сонголтыг унтраахыг зөвлөхгүй. Учир нь энэ нь Preview зургийг давамгайлж, файлуудыг оруулсан эсэхийг ойлгоход хэрэглэгчдэд хэцүү болгодог.",
    // [Auto-translated] "Adds a dropdown to each ranked choice to set its position without dragging."
    rankDropdownEnabled: "Зэрэглэсэн сонголт бүрт байрлалыг чирэлгүйгээр тохируулах унадаг цэс нэмнэ.",
    // [Auto-translated] "Enable to rank only selected choices. Users will drag selected items from the choice list to order them within the ranking area."
    selectToRankEnabled: "Зөвхөн сонгосон сонголтуудыг зэрэгцүүлэх боломжийг олгоно. Хэрэглэгчид сонгосон зүйлсийг сонгосон жагсаалтаас чирч, зэрэглэлийн бүс дотор тушаана.",
    // [Auto-translated] "Enter a list of choices that will be suggested to the respondent during input."
    dataList: "Санал болгох сонголтуудын жагсаалтыг оруулах үед хариулагчид санал болгох болно.",
    // [Auto-translated] "The setting only resizes the input fields and doesn't affect the width of the question box."
    inputSize: "Тохиргоо нь зөвхөн оролтын талбаруудыг дахин тохируулдаг бөгөөд асуултын хайрцагны өргөнд нөлөөлдөггүй.",
    // [Auto-translated] "Sets consistent width for all item labels. Accepts CSS values (px, %, in, pt, etc.)."
    itemTitleWidth: "Бүх барааны шошгоны өргөнийг тогтвортой болгоно. CSS-ийн үнэ цэнийг (px, %, in, pt гэх мэт) хүлээн авна.",
    // "Select how to align input value within the field. The default setting \"Auto\" aligns the input value to the right if currency or numeric masking is applied and to the left if not."
    inputTextAlignment: "Талбар доторх оролтын үнэ цэнийг хэрхэн уялдуулахыг сонго. \"Авто\" гэсэн дефолт тохиргоо нь валют эсвэл тоон маск хэрэглэх бол оролтын үнэ цэнийг баруун тийш, хэрэв үгүй бол зүүн тийш нь уялдуулна.",
    // [Auto-translated] "Serves as a substitute when the image cannot be displayed on a user's device and for accessibility purposes."
    altText: "Хэрэглэгчийн төхөөрөмж дээр болон хүртээмжийн зорилгоор дүрсийг харуулах боломжгүй үед орлуулагчаар үйлчилнэ.",
    // "Defines the color of the selected emoji when the Rating icon type is set to \"Smileys\". Choose between: \"Default\" - the selected emoji appears in default survey color; \"Scale\" - the selected emoji inherits color from the rating scale."
    rateColorMode: "Rating icon төрлийн \"Smileys\" гэж тогтооход сонгосон эможигийн өнгийг тодорхойлно. Аль нэгийг нь сонгоно уу: \"Default\" - сонгосон эможи нь стандарт судалгааны өнгөөр гарч ирдэг; \"Scale\" - сонгосон эможи нь үнэлгээний хэмжүүрээс өнгийг өвлөн авдаг.",
    expression: {
      // "An expression ID that is not visible to respondents."
      name: "Хариулагчдад харагдахгүй илэрхийлэл ID.",
      // "Type an expression subtitle."
      description: "Өгүүлбэрийн дэд гарчиг бичнэ.",
      // "An expression can include basic calculations (`{q1_id} + {q2_id}`), conditions (`{age} > 60`), and functions ('iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc.)."
      expression: "Илэрхийлэл нь үндсэн тооцоо ('{q1_id} + {q2_id}'), нөхцөл ('{age} > 60'' болон функцууд ('iif()', 'өнөөдөр()', 'мин()', 'мин()', 'max()', 'avg()', г.м."
    },
    // "Select to store the \"Other\" option value as a separate property in survey results."
    storeOthersAsComment: "\"Бусад\" сонголтын үнэ цэнийг судалгааны үр дүнд тусад нь өмч болгон хадгалахыг сонго.",
    // "Use {0} as a placeholder for the actual value."
    format: "{0} нь тухайн утгын жишээ болно.",
    // [Auto-translated] "Select \"Custom\" to add your own file extensions on top of the predefined categories."
    acceptedCategories: "\"Custom\" гэж сонгож, урьдчилан тодорхойлсон ангиллын дээр өөрийн файл өргөтгөлүүдийг нэмнэ.",
    // [Auto-translated] "Enter file extensions separated by commas (e.g., .csv, .xml)."
    acceptedTypes: "Файлын өргөтгөлүүдийг тасалтайгаар (жишээ нь, .csv, .xml) оруулна.",
    // "Arranges choice options in a multi-column layout. When set to 0, the options are displayed in a single line. Applies only to columns with \"Cell input type\" set to Radio Button Group or Checkboxes."
    columnColCount: "Зөвхөн олон сонголттой эсвэл Radiogroup -д ашиглана.",
    // "Select the data type that the user's browser can retrieve. This data is sourced either from past values entered by the user or from pre-configured values if any have been saved by the user for autocompletion."
    autocomplete: "Аттрибутын талаар дэлгэрэнгүй мэдээллийг [autocomplete](https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/autocomplete)-ээс авна уу .",
    // "Applies when \"File source type\" is \"Local file\" or when camera is unavailable"
    filePlaceholder: "\"Эх сурвалжийн төрөл\" нь \"Орон нутгийн файлууд\" эсвэл камер байхгүй үед хамаарна",
    // "Applies when \"File source type\" is \"Camera\"."
    photoPlaceholder: "\"Эх сурвалжийн төрөл\" \"Камер\" байхад хамаарна.",
    // "Applies when \"File source type\" is \"Local file or camera\"."
    fileOrPhotoPlaceholder: "\"Эх сурвалжийн төрөл\" нь \"Орон нутгийн файлууд буюу камер\" байхад хамаарна.",
    // "Arranges choice options in a multi-column layout. When set to 0, the options are displayed in a single line."
    colCount: "Сонголт хийх сонголтуудыг олон баганатай загвараар зохион байгуулна. 0-д тавихад сонголтуудыг нэг мөр харуулдаг.",
    multipletext: {
      // [Auto-translated] "Arranges text boxes in a multi-column layout."
      colCount: "Текстийн хайрцгуудыг олон баганатай байрлуулна."
    },
    masksettings: {
      // "Select if you want to store the question value with an applied mask in survey results."
      saveMaskedValue: "Асуултын үнэ цэнийг судалгааны үр дүнд хэрэгжүүлсэн багаар хадгалахыг хүсэж байгаа эсэхээ сонго."
    },
    regionalformat: {
      // [Auto-translated] "A region whose formats apply to date-time, numeric, and currency input masks. If not specified, the survey language is used."
      locale: "Формат нь огноо-цаг, тоон болон валютын оролт маскад хамаарах бүс. Хэрэв заагдаагүй бол судалгааны хэл ашиглагддаг.",
      // [Auto-translated] "Overrides the region's date format used in input masks. The pattern can contain separator characters and the following placeholders:<br>`m` - Month number.<br>`mm` - Month number, with a leading zero for single-digit values.<br>`d` - Day of the month.<br>`dd` - Day of the month, with a leading zero for single-digit values.<br>`yy` - The last two digits of the year.<br>`yyyy` - Four-digit year."
      datePattern: "Оролт масканд ашиглагддаг бүс нутгийн огнооны форматыг өөрчилнө. Хээ нь салгагч тэмдэгтүүд болон дараах түргэн тэмдэглэгчдийг агуулж болно: <br>'m' - Сарын дугаар.<br> 'mm' - Сарын дугаар, нэг оронтой утгуудыг эхлүүлсэн тэг. <br>'d' - Сарын өдөр. <br>'dd' - Сарын өдөр, нэг оронтой утгуудыг тэргүүлэгч тэг. <br>'yy' - Жилийн сүүлийн хоёр оронтой. <br>'yyyy' - Дөрвөн оронтой жил.",
      // [Auto-translated] "Overrides the region's time format used in input masks. The pattern can contain separator characters and the following placeholders:<br>`H` - Hours in 24-hour format.<br>`HH` - Hours in 24-hour format, with a leading zero for single-digit values.<br>`h` - Hours in 12-hour format.<br>`hh` - Hours in 12-hour format, with a leading zero for single-digit values.<br>`MM` - Minutes.<br>`ss` - Seconds.<br>`TT` - 12-hour clock period in uppercase (AM/PM).<br>`tt` - 12-hour clock period in lowercase (am/pm)."
      timePattern: "Оролт масканд ашиглагддаг бүс нутгийн цагийн форматыг давхарладаг. Хээ нь салгагч тэмдэгтүүд болон дараах түргэн тэмдэглэгээтэй байж болно: <br>'H' - 24 цагийн формат дахь цагууд.<br> 'HH' - 24 цагийн формат дахь цагууд, нэг оронтой утгуудыг эхлүүлсэн тэг. <br>'h' - 12 цагийн форматын цагууд. <br>'hh' - 12 цагийн форматын цагууд, нэг оронтой утгуудыг эхлүүлсэн тэг. <br>'MM' - Минутууд. <br>'ss' - Секундууд. <br>'TT' - 12 цагийн цагийн хугацаа том үсгээр (AM/PM). <br>'tt' - жижиг үсгээр 12 цагийн хугацаа (am/pm).",
      // [Auto-translated] "Overrides the symbol the region uses to separate the fractional part from the integer part of a displayed number in input masks."
      decimalSeparator: "Оролт маск дахь тооны хуваархай хэсгийг бүхэл тооны бүхэл хэсгээс тусгаарлахад ашигладаг тэмдэгтийг даван туулна.",
      // [Auto-translated] "Overrides the symbol the region uses to separate the digits of a large number into groups of three in input masks."
      thousandsSeparator: "Оролт маск дахь олон тооны цифруудыг гурван бүлэглэлд хуваахад бүс нутгийн хэрэглэдэг тэмдэгтийг өөрчилдөг.",
      // [Auto-translated] "Overrides the region's currency symbol or code used in input masks."
      currencySymbol: "Оролт масканд ашиглагддаг бүс нутгийн валютын тэмдэг эсвэл кодыг өөрчилдөг.",
      // [Auto-translated] "Overrides the region's currency pattern used in input masks. The pattern can contain the following placeholders:<br>`@` - Currency symbol or code.<br>`#` - Number.<br>`-` - Position of the minus sign in negative values (if omitted, the minus sign is placed at the beginning)."
      currencyPattern: "Оролт масканд ашиглагддаг бүс нутгийн валютын хэв маягийг даван туулна. Загвар дараах товчлолуудыг агуулж болно: <br>'@' - Валютын тэмдэг эсвэл код.<br> '#' - Тоо. <br>'-' - Минус тэмдэгийн сөрөг утгууд дахь байрлал (хассан бол минус тэмдэгийг эхэнд байрлуулна)."
    },
    patternmask: {
      // "The pattern can contain string literals and the following placeholders: `9` - for a digit; `a` - for an upper- or lower-case letter; `#` - for a digit or an upper- or lower-case letter. Use backslash `\\` to escape a character."
      pattern: "Загвар нь уянгын шууд болон дараах байрлагчийг агуулж болно: '9' - тоон хувьд; 'a' - дээд буюу доод талын үсгийн хувьд; '#' - цифр эсвэл дээд, эсвэл доод кейс үсгийн хувьд. Дүрээс зугтахын тулд backslash '\\' ашигла."
    },
    datetimemask: {
      // "The pattern can contain separator characters and the following placeholders:<br>`m` - Month number.<br>`mm` - Month number, with leading zero for single-digit values.<br>`d` - Day of the month.<br>`dd` - Day of the month, with leading zero for single-digit values.<br>`yy` - The last two digits of the year.<br>`yyyy` - Four-digit year.<br>`H` - Hours in 24-hour format.<br>`HH` - Hours in 24-hour format, with leading zero for single-digit values.<br>`h` - Hours in 12-hour format.<br>`hh` - Hours in 12-hour format, with leading zero for single-digit values.<br>`MM` - Minutes.<br>`ss` - Seconds.<br>`TT` - 12-hour clock period in upper case (AM/PM).<br>`tt` - 12-hour clock period in lower case (am/pm)."
      pattern: "Загвар нь тусгаарлагч үсэг болон дараах байрлагчуудыг агуулж болно:<br>'m' - Сарын дугаар.<br>'мм' - Сарын дугаар, ганц цифрээр үнэ цэнэтэй тэргүүлэх нөлөө бүхий. <br>''д'' - Сарын нэг өдөр. <br>'dd' - Ганц цифрээр үнэ цэнэд тэргүүлэх нөлөө бүхий сарын өдөр. <br>'yy' - Жилийн сүүлийн хоёр цифр. <br>''yyyy'' - Дөрвөн цифр бүхий жил. <br>'H' - 24 цагийн форматаар цаг. <br>'HH' - 24 цагийн форматаар хэдэн цаг, ганц цифрээр үнэ цэнэтэй тэргүүлэх нөлөө. <br>'h' - 12 цагийн форматаар цаг. <br>'hh' - 12 цагийн форматаар хэдэн цаг, ганц цифрээр үнэ цэнэд тэргүүлэх нөлөөгүй. <br>'ММ' - Минут. <br>'ss' - Секунд. <br>'ТТ' - Дээд тохиолдолд 12 цагийн цаг (АМ/ЦАГ). <br>'tt' - доод тохиолдолд 12 цагийн цаг (ам/цаг) цаг."
    },
    numericmask: {
      // "A symbol used to separate the fractional part from the integer part of a displayed number."
      decimalSeparator: "Жижиг хэсгийг үзүүлсэн дугаарын интежер хэсгээс салгахад ашигладаг бэлгэдэл.",
      // "A symbol used to separate the digits of a large number into groups of three."
      thousandsSeparator: "Том тооны тоонуудыг 3 бүлэг болгон салгахад хэрэглэгддэг бэлгэдэл.",
      // "Limits how many digits to retain after the decimal point for a displayed number."
      precision: "Үзүүлсэн дугаарын хувьд decimal цэгийн дараа хэдэн цифрийг хадгалахыг хязгаарлана.",
      // [Auto-translated] "Displays trailing zeros in the fractional part up to the specified precision. For example, with a precision of 2, an input value of 1.2 is displayed as 1.20."
      showTrailingZeros: "Хуваарьтай хэсэгт заасан нарийвчлалд хүрсэн тэгүүдийг харуулна. Жишээ нь, 2 нарийвчлалтай үед 1.2 оролтын утга 1.20 гэж харагдана."
    },
    currencymask: {
      // [Auto-translated] "A currency symbol or code displayed with the value. The region's symbol is used by default. Clear this property to display no symbol."
      currencySymbol: "Валютын тэмдэг эсвэл код, утгаараа илэрхийлэгдсэн. Бүс нутгийн тэмдэг анхдагчаар ашиглагддаг. Энэ шинж чанарыг устгаж, тэмдэг харагдахгүй болно.",
      // [Auto-translated] "Specifies the positions of the number, currency symbol, and minus sign. The pattern can contain the following placeholders:<br>`@` - Currency symbol or code.<br>`#` - Number.<br>`-` - Position of the minus sign in negative values (if omitted, the minus sign is placed at the beginning)."
      currencyPattern: "Дугаар, валютын тэмдэг, минус тэмдэгний байрлалыг заана. Загвар дараах орлуулалтуудыг агуулж болно: <br>'@' - Валютын тэмдэг эсвэл код.<br> '#' - Тоо. <br>'-' - Минус тэмдэгтийн сөрөг утгууд дахь байрлал (хассан бол минус тэмдэгийг эхэнд байрлуулна)."
    },
    theme: {
      // "This setting applies only to questions outside of a panel."
      isPanelless: "Энэ тохиргоо нь зөвхөн панелын гаднах асуултуудад хамаарна.",
      // "Sets a supplementary color that highlights key survey elements."
      primaryColor: "Судалгааны гол элементүүдийг тодотгох нэмэлт өнгө тогтооно.",
      // "Adjusts the transparency of panels and question boxes relative to the survey background."
      panelBackgroundTransparency: "Судалгааны нөхцөл байдлыг харьцуулан панел, асуултын хайрцгуудын ил тод байдлыг тохируулна.",
      // "Adjusts the transparency of input elements relative to the survey background."
      questionBackgroundTransparency: "Судалгааны нөхцөлтэй харьцуулахад оруулах элементүүдийн ил тод байдлыг тохируулна.",
      // "Sets the corner radius for all rectangular elements. Enable the Advanced Mode if you want to set individual corner radius values for input elements or panels and question boxes."
      cornerRadius: "Бүх тэгш өнцөгт элементүүдэд булангийн радиусыг тогтооно. Оролтын элементүүд эсвэл панел, асуултын хайрцгуудад зориулсан хувь хүний булангийн радиус үнэт зүйлсийг тогтоохыг хүсвэл Advanced Mode-г боломжтой болго.",
      // [Auto-translated] "Sets the main background color of the survey."
      "--sjs2-color-utility-surface-survey": "Судалгааны үндсэн арын өнгийг тогтоодог."
    },
    header: {
      // "The \"Same as container\" option auto-adjusts the header content area width to fit into the HTML element the survey is placed in."
      inheritWidthFrom: "\"As as container\" сонголт автоматаар судалгаа хийсэн HTML элементэд тохируулахын тулд толгойн агуулгын хэсгийн өргөнийг тохируулдаг.",
      // [Auto-translated] "The width of the header area that contains the survey title and description, measured in pixels."
      textAreaWidth: "Пикселээр хэмжсэн судалгааны нэр, тодорхойлолт бүхий толгойн хэсгийн өргөн.",
      // [Auto-translated] "When enabled, the top of the survey overlays the bottom of the header."
      overlapEnabled: "Идэвхжүүлбэл судалгааны дээд хэсэг нь header-ийн доод хэсгийг давхарладаг.",
      // [Auto-translated] "When set to 0, the height is calculated automatically to accommodate the header's content."
      mobileHeight: "0 гэж тохируулбал өндөрийг гарчгийн агуулгад тохируулахын тулд автоматаар тооцоолдог."
    },
    // "The \"Same as container\" option auto-adjusts the progress bar area width to fit into the HTML element the survey is placed in."
    progressBarInheritWidthFrom: "\"As as container\" сонголт автоматаар судалгаанд байрлуулсан HTML элементэд тохируулахын тулд progress bar area өргөнийг тохируулдаг.",
    // [Auto-translated] "Used when the 'Survey layout' is set to 'Single input field per page'. In this layout, the matrix is split so that each input field appears on a separate page. Use the {rowIndex} placeholder to insert auto numbering, {rowTitle} or {rowName} to reference the row's title or ID, and {row.columnid} to include the value of a specific matrix column."
    singleInputTitleTemplate: "'Survey layout' нь 'Single input field per page' болгож тохируулсан үед ашиглана. Энэ загварт матриц хуваагдан оролт талбар бүр тусдаа хуудас дээр харагдана. Автомат дугаарлалт оруулахын тулд {rowIndex} placeholder, мөрийн гарчиг эсвэл ID-г эш татахын тулд {rowTitle} эсвэл {rowName}, тодорхой матрицын баганын үнэ цэнийг оруулахын тулд {row.columnid} ашигла."
  },
  // Properties
  p: {
    title: {
      // "title"
      name: "Гарчиг",
      // "Leave it empty, if it is the same as 'Name'"
      title: "'Нэр'-тэй адилхан бол хоосон орхих."
    },
    // "Allow multiple selection"
    multiSelect: "Олон сонголтыг зөвшөөрөх",
    // "Show image and video captions"
    showLabel: "Зургийн тайлбар харуулах",
    // [Auto-translated] "Swap the order of Yes and No"
    swapOrder: "Тийм, Үгүй гэсэн дарааллыг соль",
    // "Value"
    value: "Утга",
    // "Tab alignment"
    tabAlign: "Хавтас байрлуулах",
    // [Auto-translated] "File source type"
    sourceType: "Файлын эх сурвалжийн төрөл",
    // [Auto-translated] "Default camera"
    cameraFacingMode: "Анхдагч камер",
    // [Auto-translated] "Fit to container"
    fitToContainer: "Сав баглаа боодолд тохирно",
    // [Auto-translated] "Set value expression"
    setValueExpression: "Эрхэмлэх чанарыг илэрхийлэхийг тогтоо",
    // "Description"
    description: "Тайлбар", // Auto-generated string
    // "Logo fit"
    logoFit: "Лого",
    // "Pages"
    pages: "Хуудаснууд", // Auto-generated string
    // "Questions"
    questions: "Асуултууд", // Auto-generated string
    // "Triggers"
    triggers: "Схемүүд",
    // "Custom variables"
    calculatedValues: "Тооцоолсон утгууд",
    // "Survey id"
    surveyId: "Санал асуулгын ID", // Auto-generated string
    // "Survey post id"
    surveyPostId: "Санал асуулгын нийтлэлийн ID", // Auto-generated string
    // "Survey show data saving"
    surveyShowDataSaving: "Санал асуулга өгөгдөл хадгалж байхад харуулах", // Auto-generated string
    // "Question description alignment"
    questionDescriptionLocation: "Асуултын тайлбарын байршил",
    // "Progress bar type"
    progressBarType: "Явцын мөрний төрөл", // Auto-generated string
    // "Show table of contents (TOC)"
    showTOC: "TOC харуулах",
    // "TOC alignment"
    tocLocation: "Toc байршил",
    // "Question title pattern"
    questionTitlePattern: "Асуултын гарчгийн загвар", // Auto-generated string
    // "Survey width mode"
    widthMode: "Өргөн горим",
    // "Show brand info"
    showBrandInfo: "Брэнд мэдээллийг харуулах", // Auto-generated string
    // "Use display values in dynamic texts"
    useDisplayValuesInDynamicTexts: "Динамик текстэд харуулах утгыг хэрэглэх",
    // "Visible if"
    visibleIf: "Харагдана хэрэв", // Auto-generated string
    // "Default value expression"
    defaultValueExpression: "Үндсэн утгын илэрхийлэл",
    // "Required if"
    requiredIf: "Заавал бөглөх хэрэв", // Auto-generated string
    // [Auto-translated] "Reset value if"
    resetValueIf: "Хэрэв үнэ цэнээ дахин тогтоох",
    // [Auto-translated] "Set value if"
    setValueIf: "Хэрэв үнэ цэнийг тогтоо",
    // "Validation rules"
    validators: "Батлагч",
    // "Bindings"
    bindings: "Холбогч", // Auto-generated string
    // "Render as"
    renderAs: "руу хөрвүүлэх", // Auto-generated string
    // "Attach original items"
    attachData: "Эх элементүүдийг хавсаргах", // Auto-generated string
    // "Choices"
    choices: "Сонголтууд",
    // "Choices by url"
    choicesByUrl: "Url сонолтууд", // Auto-generated string
    // "Currency"
    currency: "Мөнгөн тэмдэгт", // Auto-generated string
    // "Cell hint"
    cellHint: "Жишээ утга", // Auto-generated string
    // "Total maximum fraction digits"
    totalMaximumFractionDigits: "Нийт хамгийн их бутархай тоонууд", // Auto-generated string
    // "Total minimum fraction digits"
    totalMinimumFractionDigits: "Нийт хамгийн бага бутархай тоонууд", // Auto-generated string
    // "Columns"
    columns: "Баганууд", // Auto-generated string
    // "Detail elements"
    detailElements: "Дэлгэрэнгүй элементүүд", // Auto-generated string
    // "Allow adaptive actions"
    allowAdaptiveActions: "Дасан зохицох үйлдлийг зөвшөөрөх", // Auto-generated string
    // "Default row value"
    defaultRowValue: "Үндсэн мөрийн утга", // Auto-generated string
    // [Auto-translated] "Auto-expand new row details"
    detailPanelShowOnAdding: "Шинэ мөрийн нарийн ширийн зүйлсийг автоматаар тэлэх",
    // [Auto-translated] "Choices lazy load enabled"
    choicesLazyLoadEnabled: "Сонголтууд lazy load идэвхжсэн", // Auto-generated string
    // [Auto-translated] "Choices lazy load page size"
    choicesLazyLoadPageSize: "Сонголтууд: залхуу ачаалах хуудасны хэмжээ", // Auto-generated string
    // "Input field component"
    inputFieldComponent: "Оролтын утгын бүрэлдэхүүн", // Auto-generated string
    // "Item component"
    itemComponent: "Элементийн бүрэлдэхүүн", // Auto-generated string
    // "Min"
    min: "Хамгийн бага", // Auto-generated string
    // "Max"
    max: "Хамгийн их", // Auto-generated string
    // "Min value expression"
    minValueExpression: "Хамгийн бага утгын илэрхийлэл", // Auto-generated string
    // "Max value expression"
    maxValueExpression: "Хамгийн их утгын илэрхийлэл", // Auto-generated string
    // "Step"
    step: "Алхам", // Auto-generated string
    // "Items for auto-suggest"
    dataList: "Өгөгдлийн жагсаалт",
    // "Input field width (in characters)"
    inputSize: "Элементийн хэмжээ",
    // [Auto-translated] "Item label width"
    itemTitleWidth: "Элементийн шошгоны өргөнийг",
    // [Auto-translated] "Input value alignment"
    inputTextAlignment: "Оролтын үнэ цэнийн зохицуулалт",
    // "Elements"
    elements: "Элементүүд", // Auto-generated string
    // "Content"
    content: "Контент", // Auto-generated string
    // "Navigation title"
    navigationTitle: "Чиглүүлэгчийн гарчиг", // Auto-generated string
    // "Navigation description"
    navigationDescription: "Чиглүүлэгчийн тайлбар", // Auto-generated string
    // [Auto-translated] "Long tap"
    longTap: "Урт цохилт", // Auto-generated string
    // "Expand input field dynamically"
    autoGrow: "Автоматаар нэмэх",
    // [Auto-translated] "Enable resize handle"
    allowResize: "Дахин хэмжээ өөрчлөх хандлагыг идэвхжүүлэх",
    // [Auto-translated] "Accept carriage return"
    acceptCarriageReturn: "Тэрэгний буцаалтыг хүлээн авна", // Auto-generated string
    // "Display mode"
    displayMode: "Дэлгэцийн горим",
    // "Rate type"
    rateType: "Дамжуулах хурд", // Auto-generated string
    // "Label"
    label: "Шошго", // Auto-generated string
    // "Content mode"
    contentMode: "Контентийн горим",
    // "Image and thumbnail fit"
    imageFit: "Зураг багтаах",
    // "Alt text"
    altText: "Тайлбар",
    // "Height"
    height: "Өндөр", // Auto-generated string
    // [Auto-translated] "Height on smartphones"
    mobileHeight: "Ухаалаг гар утасны өндөр",
    // "Pen color"
    penColor: "Балны өнгө", // Auto-generated string
    // "Background color"
    backgroundColor: "Дэвсгэр өнгө",
    // "Template elements"
    templateElements: "Загварын элементүүд", // Auto-generated string
    // [Auto-translated] "Operator"
    operator: "Оператор", // Auto-generated string
    // "Is variable"
    isVariable: "Хувьсах чадвартай", // Auto-generated string
    // "Run expression"
    runExpression: "илэрхийлэлг ажиллуулах", // Auto-generated string
    // "Show caption"
    showCaption: "Тайлбар харуулах", // Auto-generated string
    // "Icon name"
    iconName: "Дүрсийн нэр", // Auto-generated string
    // "Icon size"
    iconSize: "Дүрсийн хэмжээ", // Auto-generated string
    // [Auto-translated] "Precision"
    precision: "Нарийвчлал", // Auto-generated string
    // [Auto-translated] "Matrix drag handle area"
    matrixDragHandleArea: "Матриц чирэх бариулын талбай", // Auto-generated string
    // [Auto-translated] "Background image"
    backgroundImage: "Ар талын зураг",
    // [Auto-translated] "Background image fit"
    backgroundImageFit: "Ар талын зураг тохирно", // Auto-generated string
    // [Auto-translated] "Background image attachment"
    backgroundImageAttachment: "Ар талын зургийн хавсралт", // Auto-generated string
    // [Auto-translated] "Background opacity"
    backgroundOpacity: "Ар талын харанхуй байдал", // Auto-generated string
    // [Auto-translated] "Enable rank dropdown"
    rankDropdownEnabled: "Зэрэглэлийн унах цэсийг идэвхжүүлэх",
    // [Auto-translated] "Allow selective ranking"
    selectToRankEnabled: "Сонгон шалгаруулах боломж олгох",
    // [Auto-translated] "Ranking area alignment"
    selectToRankAreasLayout: "Рейтингийн бүсийн тохиролцоо",
    // [Auto-translated] "Text to show if all options are selected"
    selectToRankEmptyRankedAreaText: "Бүх сонголтыг сонгосон эсэхийг харуулах текст",
    // [Auto-translated] "Placeholder text for the ranking area"
    selectToRankEmptyUnrankedAreaText: "Хаягийн бүсэд байрлах газар эзэмшигчийн текст",
    // [Auto-translated] "Allow camera access"
    allowCameraAccess: "Камераар нэвтрэх боломж олгох", // Auto-generated string
    // [Auto-translated] "Rating icon color mode"
    scaleColorMode: "Үнэлгээний тэмдгийн өнгөний режим",
    // [Auto-translated] "Smileys color scheme"
    rateColorMode: "Смайликийн өнгийн схем",
    // [Auto-translated] "Copy display value"
    copyDisplayValue: "Copy display value", // Auto-generated string
    // [Auto-translated] "Column span"
    effectiveColSpan: "Баганын хугацаа",
    // [Auto-translated] "Progress bar area width"
    progressBarInheritWidthFrom: "Прогресс барын бүсийн өргөн",
    // [Auto-translated] "Theme name"
    themeName: "Сэдвийн нэр"
  },
  theme: {
    // "Advanced mode"
    advancedMode: "Дэвшилтэт хэв маяг",
    // "Page"
    pageTitle: "Хуудасны нэрийн фонт",
    // "Question box"
    questionTitle: "Асуулт нэрийн фонт",
    // "Input element"
    editorPanel: "Оролтын элемент",
    // [Auto-translated] "Lines"
    lines: "Шугам",
    // [Auto-translated] "Default"
    primaryDefaultColor: "Дефолт",
    // [Auto-translated] "Hover"
    primaryDarkColor: "Ховер",
    // [Auto-translated] "Selected"
    primaryLightColor: "Сонгосон",
    // "Corner radius"
    cornerRadius: "Булангийн радиус",
    // [Auto-translated] "Default background"
    backcolor: "Дефолт нөхцөл байдал",
    // [Auto-translated] "Hover background"
    hovercolor: "Hover-ийн гарал үүсэл",
    // [Auto-translated] "Font color"
    fontColor: "Фонтын өнгө",
    // [Auto-translated] "Background color"
    backgroundColor: "Ар талын өнгө",
    // [Auto-translated] "Default color"
    primaryForecolor: "Дефолт өнгө",
    // [Auto-translated] "Disabled color"
    primaryForecolorLight: "Хөгжлийн бэрхшээлтэй хүний өнгө",
    // [Auto-translated] "Darker"
    borderDefault: "Илүү харанхуй",
    // [Auto-translated] "Lighter"
    borderLight: "Гэрэлтэй",
    // [Auto-translated] "Font family"
    fontFamily: "Фонтын гэр бүл",
    // [Auto-translated] "Regular"
    fontWeightRegular: "Тогтмол",
    // [Auto-translated] "Heavy"
    fontWeightHeavy: "Хүнд",
    // [Auto-translated] "Semi-bold"
    fontWeightSemiBold: "Хагас зоригтой",
    // [Auto-translated] "Bold"
    fontWeightBold: "Болд",
    // [Auto-translated] "Color"
    color: "Өнгө",
    // [Auto-translated] "Placeholder color"
    placeholderColor: "Газар эзэмшигчийн өнгө",
    // [Auto-translated] "Size"
    size: "Хэмжээ",
    // [Auto-translated] "Line height"
    lineHeight: "Шугамын өндөр",
    // [Auto-translated] "Opacity"
    opacity: "Бүдүүлэг байдал",
    // [Auto-translated] "X"
    boxShadowX: "X",
    // [Auto-translated] "Y"
    boxShadowY: "Y",
    // [Auto-translated] "Add Shadow Effect"
    boxShadowAddRule: "Сүүдрийн эффект нэмэх",
    // [Auto-translated] "Blur"
    boxShadowBlur: "Блур",
    // [Auto-translated] "Spread"
    boxShadowSpread: "Тархалт",
    // [Auto-translated] "Drop"
    boxShadowDrop: "Дусал",
    // [Auto-translated] "Inner"
    boxShadowInner: "Дотоод",
    names: {
      // [Auto-translated] "Default"
      default: "Дефолт",
      // [Auto-translated] "Contrast"
      contrast: "Эсрэг тэсрэг",
      // [Auto-translated] "Borderless"
      borderless: "Хил хязгааргүй",
      // [Auto-translated] "Flat"
      flat: "Хавтгай",
      // [Auto-translated] "Plain"
      plain: "Энгийн",
      // [Auto-translated] "Soft"
      soft: "Зөөлөн",
      // [Auto-translated] "3D"
      threedimensional: ".3D",
      // [Auto-translated] "Monochrome"
      monochrome: "Хар цагаан"
    },
    colors: {
      // [Auto-translated] "Teal"
      teal: "Цайл",
      // [Auto-translated] "Blue"
      blue: "Цэнхэр",
      // [Auto-translated] "Purple"
      purple: "Пүрвээ",
      // [Auto-translated] "Orchid"
      orchid: "Орхон",
      // [Auto-translated] "Tulip"
      tulip: "Тюлип",
      // [Auto-translated] "Brown"
      brown: "Браун",
      // [Auto-translated] "Green"
      green: "Ногоон",
      // [Auto-translated] "Gray"
      gray: "Саарал"
    }
  },
  creatortheme: {
    // [Auto-translated] "Primary"
    "--sjs-primary-background-500": "Хүүхдийн хэсэг",
    // [Auto-translated] "Secondary"
    "--sjs-secondary-background-500": "Хоёрдугаар зэргийн",
    // [Auto-translated] "UI elements"
    userInterfaceBaseUnit: "UI элементүүд",
    // [Auto-translated] "Font"
    fontScale: "Фонт",
    names: {

    }
  },
  preset: {
    names: {
      // [Auto-translated] "Basic"
      basic: "Үндсэн",
      // [Auto-translated] "Advanced"
      advanced: "Дэвшилтэт",
      // [Auto-translated] "Expert"
      expert: "Мэргэжилтэн"
    },
    // [Auto-translated] "Preset applied"
    presetApplied: "Урьдчилсан тохируулга хэрэглээ"
  },
  // Results of survey-core/linter, shown in the JSON tab. A message key is composed as
  linter: {
    // [Auto-translated] "Line: {0}. "
    lineNumber: "Шугам: {0}.", // {0} 1-based line number, prefixes an entry of the error list
    fixes: {
      "choices/dead-source": {
        // [Auto-translated] "Use the suggested name"
        setName: "Санал болгосон нэрийг ашигла"
      },
      "choices/duplicate": {
        // [Auto-translated] "Remove the repeated item"
        removeItem: "Давтагдсан элементийг устга"
      },
      "element/unknown-type": {
        // [Auto-translated] "Use the suggested type"
        setType: "Санал болгосон төрлийг ашигла"
      },
      "expression/unknown-function": {
        // [Auto-translated] "Use the suggested function"
        renameFunction: "Санал болгосон функцийг ашигла"
      },
      "mask/mismatch": {
        // [Auto-translated] "Use the suggested mask"
        setMaskType: "Санал болгосон маск ашигла"
      },
      "name/duplicate": {
        // [Auto-translated] "Give the element a free name"
        renameElement: "Элементэд үнэгүй нэр өгнө"
      },
      "name/reserved": {
        // [Auto-translated] "Give the element a free name"
        renameElement: "Элементэд үнэгүй нэр өгнө"
      },
      "property/dead": {
        // [Auto-translated] "Remove the property"
        removeKey: "Эд хөрөнгөө устгах"
      },
      "property/invalid-value": {
        // [Auto-translated] "Use the nearest allowed value"
        clampToRange: "Хамгийн ойрын зөвшөөрөгдсөн утгыг ашигла",
        // [Auto-translated] "Remove the property"
        removeKey: "Эд хөрөнгөө устгах",
        // [Auto-translated] "Use the suggested value"
        useAllowedValue: "Санал болгосон утгыг ашигла"
      },
      "property/not-an-array": {
        // [Auto-translated] "Turn the value into a list"
        wrapInArray: "Утгыг жагсаалт болгох"
      },
      "property/required": {
        // [Auto-translated] "Give the element a name"
        setName: "Элементэд нэр өг"
      },
      "property/unknown": {
        // [Auto-translated] "Remove the property"
        removeKey: "Эд хөрөнгөө устгах",
        // [Auto-translated] "Rename the property"
        renameKey: "Үл хөдлөх хөрөнгийг дахин нэрлэх"
      },
      "reference/unknown": {
        // [Auto-translated] "Use the suggested name"
        renameReference: "Санал болгосон нэрийг ашигла",
        // [Auto-translated] "Use the suggested name"
        setKeyName: "Санал болгосон нэрийг ашигла"
      },
      "trigger/unknown-target": {
        // [Auto-translated] "Use the suggested name"
        setName: "Санал болгосон нэрийг ашигла"
      },
      "trigger/unknown-type": {
        // [Auto-translated] "Use the suggested type"
        setType: "Санал болгосон төрлийг ашигла"
      },
      "validator/unknown-type": {
        // [Auto-translated] "Use the suggested type"
        setType: "Санал болгосон төрлийг ашигла"
      }
    },
    messages: {
      "expression/syntax": {
        // [Auto-translated] "The expression \"{expression}\" cannot be parsed."
        unparsable: "\"{expression}\" илэрхийллийг задлах боломжгүй."
      },
      "reference/unknown": {
        // [Auto-translated] "\"{name}\" is not found - no question, panel, page, calculated value, or variable with that name exists."
        notFound: "\"{name}\" олдохгүй - энэ нэртэй асуулт, самбар, хуудас, тооцоолсон утга эсвэл хувьсагч байхгүй.",
        // [Auto-translated] "\"{segment}\" is not found in {containerType} \"{root}\" (reference: {name})."
        inContainer: "\"{segment}\" нь {containerType} \"{root}\" (эх сурвалж: {name}) дээр байдаггүй.",
        // [Auto-translated] "\"{segment}\" is not found in the \"{scopePrefix}\" scope (reference: {name})."
        scopedUnknown: "\"{segment}\" нь \"{scopePrefix}\" хүрээнд (эх сурвалж: {name}) байхгүй.",
        // [Auto-translated] "The keyName of \"{name}\" names \"{key}\" - \"{name}\" has no {keyNoun} with that name, so duplicate-key validation never runs."
        keyNameNotFound: "\"{name}\" нэрсийн keyName нь \"{key}\" - \"{name}\" нэртэй {keyNoun} байдаггүй тул давхар түлхүүрийн баталгаажуулалт хэзээ ч явагддаггүй.",
        // [Auto-translated] "\"{name}\" is not found."
        functionArgNotFound: "\"{name}\" олдсонгүй."
      },
      "reference/self": {
        // [Auto-translated] "The {prop} of \"{name}\" references the element itself (reference: {reference})."
        selfReference: "\"{name}\"-ийн {prop} нь элементийг өөрөө илэрхийлнэ (лататлага: {reference})."
      },
      "name/duplicate": {
        // [Auto-translated] "The name \"{name}\" is duplicated."
        elementNames: "\"{name}\" нэр давхарддаг.",
        // [Auto-translated] "The calculated value name \"{name}\" is already used by another calculated value."
        calculatedValueNames: "Тооцоолсон утгын нэр \"{name}\" аль хэдийн өөр тооцоолсон утгаар ашиглагдаж байна.",
        // [Auto-translated] "The calculated value \"{name}\" shares its name with another element, so one of them shadows the other."
        calculatedValueShadowsElement: "Тооцоолсон утга \"{name}\" нь өөр элементтэй нэрээ хуваалцдаг тул нэг нь нөгөөгөө сүүдэрлүүлдэг."
      },
      "name/shadowing": {
        // [Auto-translated] "The {nameKindText} \"{name}\" of this {ownerText} is also the built-in survey variable {{builtIn}} - the survey answers {{name}} first, so this one is unreachable in expressions."
        builtInVariable: "Энэ {ownerText}-ийн {nameKindText} \"{name}\" нь мөн {{builtIn}} суурилуулсан судалгааны хувьсагч бөгөөд судалгаа нь {{name}}-д эхэлж хариулдаг тул энэ нь илэрхийлэлд хүрч чадахгүй.",
        // [Auto-translated] "The valueName \"{valueName}\" of \"{name}\" shares the value of {otherType} \"{otherName}\", which has no valueName of its own - \"{otherName}\" treats the fields \"{name}\" adds as unknown, and clearIncorrectValues() deletes them. Set its valueName to \"{valueName}\" too."
        valueNameShadowsElement: "\"{name}\"-ийн valueName \"{valueName}\" нь {otherType} \"{otherName}-ийн утгыг хуваалцдаг бөгөөд энэ нь өөрийн гэсэн valueName-гүй - \"{otherName}\" нь \"{name}\" нэмэх талбаруудыг үл мэдэгддэг гэж үзэж, clearIncorrectValues() устгана. ValueName-г мөн \"{valueName}\" болгож тохируулна.",
        // [Auto-translated] "The row \"{key}\" of matrixdropdown \"{otherName}\" is also {sharedKeyText} \"{name}\" sharing its value - a cell object and a single value cannot both live under one key; the runtime keeps one and deletes the other."
        dropdownRowConflict: "Matrixdropdown-ийн \"{otherName}\" мөр нь мөн {sharedKeyText} \"{name}\" гэсэн утгатай бөгөөд үүний утгыг хуваалцдаг - эсийн объект болон нэг утга нэг түлхүүр дор хоёулаа орших боломжгүй; runtime нь нэгийг нь хадгалж, нөгөөг устгадаг.",
        // [Auto-translated] "The {type} \"{name}\" shares the data key \"{dataKey}\" with {otherType} \"{otherName}\" - it keeps {shapeText} there, while \"{otherName}\" keeps {otherShapeText}; one cannot hold the other's value, so clearIncorrectValues() deletes it."
        valueShapeConflict: "{type} \"{name} нь өгөгдлийн түлхүүр \"{dataKey}\"-ийг {otherType} \"{otherName}\"-тэй хуваалцдаг - энэ нь {shapeText}-ийг хадгалдаг, харин \"{otherName}\" нь {otherShapeText}-ийг хадгалдаг; нэг нь нөгөө утгыг хадгалж чадахгүй тул clearIncorrectValues() нь устгана.",
        // [Auto-translated] "The data key \"{dataName}\" is also the comment key of \"{base}\" (its data key plus \"{suffix}\") - one write silently overwrites the other."
        commentKeyCollision: "Өгөгдлийн түлхүүр \"{dataName}\" нь мөн \"{base}\" (өгөгдлийн түлхүүр болон \"{suffix}\") сэтгэгдлийн түлхүүр бөгөөд нэг бичлэг нөгөөг чимээгүй давтдаг.",
        // [Auto-translated] "The data key \"{dataName}\" is also the totals key of \"{base}\" (its data key plus \"{suffix}\") - one write silently overwrites the other."
        totalKeyCollision: "Өгөгдлийн түлхүүр \"{dataName}\" нь мөн \"{base}\" (өгөгдлийн түлхүүр болон \"{suffix}\") нийт тооны түлхүүр юм - нэг бичлэг нөгөөг чимээгүйхэн давтдаг.",
        // [Auto-translated] "The {trigger} trigger sets the variable \"{name}\", which is also the data key of question \"{questionName}\" - the variable answers {{name}} from then on, not the question."
        variableShadowsQuestion: "{trigger} триггер нь \"{name}\" хувьсагчийг тохируулдаг бөгөөд энэ нь мөн \"{questionName}\" асуултын өгөгдлийн түлхүүр юм - тэр хувьсагч нь {{name}} гэж хариулдаг, асуулт биш."
      },
      "name/reserved": {
        // [Auto-translated] "The name \"{name}\" is reserved - a member of Object.prototype."
        questionName: "\"{name}\" нэр нь Object.prototype-ийн гишүүн хэвээр хадгалагдсан.",
        // [Auto-translated] "The valueName \"{valueName}\" of \"{name}\" is reserved - a member of Object.prototype."
        valueName: "\"{name}\"-ийн valueName \"{valueName}\" нь Object.prototype-ийн гишүүн нь захиалагдсан.",
        // [Auto-translated] "The column \"{name}\" of \"{matrixName}\" is reserved - a member of Object.prototype."
        columnName: "\"{matrixName}\"-ийн \"{name}\" багана нь Object.prototype-ийн гишүүн хэвээр хадгалагдсан.",
        // [Auto-translated] "The item \"{name}\" of \"{questionName}\" is reserved - a member of Object.prototype."
        itemName: "\"{questionName}\"-ийн \"{name}\" зүйл нь Object.prototype-ийн гишүүн гэсэн захиалгатай байдаг.",
        // [Auto-translated] "The row \"{rowValue}\" of \"{name}\" is reserved - a member of Object.prototype."
        rowValue: "\"{name}\"-ийн \"{rowValue}\" мөр нь Object.prototype-ийн гишүүн хэвээр хадгалагдсан.",
        // [Auto-translated] "The calculated value \"{name}\" is reserved - a member of Object.prototype."
        calculatedValueName: "Тооцоолсон \"{name}\" утга нь Object.prototype-ийн гишүүн болох захиалгатай байдаг."
      },
      "element/unknown-type": {
        // [Auto-translated] "\"{name}\" has an unknown type \"{type}\"."
        unknownType: "\"{нэр}\" нь тодорхойгүй \"{type}\" гэсэн утгатай.",
        // [Auto-translated] "\"{name}\" has no type - an element without a type is dropped."
        missingType: "\"{name}\" нь төрөлгүй - төрөлгүй элементийг хасдаг."
      },
      "property/unknown": {
        // [Auto-translated] "\"{key}\" is not a property of {ownerText} ({className})."
        unknownProperty: "\"{key}\" нь {ownerText} ({className})-ийн шинж чанар биш."
      },
      "property/dead": {
        // [Auto-translated] "\"{key}\" of {ownerText} is not serializable - it takes effect on load, and is dropped from the JSON whenever the survey is saved again."
        notSerializable: "{ownerText}-ийн \"{key}\" нь сериалжих боломжгүй бөгөөд ачаалах үед хүчин үзүүлэх бөгөөд судалгааг дахин хадгалах бүрт JSON-оос хасдаг.",
        // [Auto-translated] "\"{key}\" and \"{aliasKey}\" of {ownerText} are two names of one property - the run time applies them in the order the JSON writes them, so \"{winner}\" wins."
        aliasDuplicate: "{ownerText}-ийн \"{key}\" ба \"{aliasKey}\" нь нэг шинж чанарын хоёр нэр бөгөөд гүйцэтгэлийн хугацаа нь JSON-ийн бичдэг дарааллаар ашиглагддаг тул \"{winner}\" ялна.",
        // [Auto-translated] "\"{key}\" is set on \"{name}\", but inputType \"{inputType}\" has no bounds - the run time ignores it."
        inertMinMax: "\"{key}\" нь \"{name}\" дээр тавигдсан боловч inputType \"{inputType}\" нь хязгааргүй - гүйцэтгэлийн хугацаа үүнийг үл тоомсорлодог."
      },
      "property/invalid-value": {
        // [Auto-translated] "The {key} of {ownerText} is {valueText} - not one of the allowed values ({allowedText})."
        notInChoices: "{ownerText}-ийн {key} нь {valueText} бөгөөд зөвшөөрөгдсөн утгуудын нэг биш ({allowedText}.",
        // [Auto-translated] "The {key} of {ownerText} is {value}, outside its allowed range {rangeText}."
        outOfRange: "{ownerText}-ийн {key} нь {value} бөгөөд зөвшөөрөгдсөн {rangeText} хүрээнээс гадуур байна.",
        // [Auto-translated] "The valueName \"{valueName}\" of \"{name}\" contains a \".\" - expressions read {{valueName}} as a path into \"{rootKey}\", so the data key itself can never be addressed."
        valueNameDotted: "\"{name}\"-ийн valueName \"{valueName}\" нь \".\" агуулдаг - илэрхийлэлүүд {{valueName}} нь \"{rootKey} руу орох зам гэж уншдаг тул өгөгдлийн түлхүүр өөрөө хэзээ ч хаяглахгүй."
      },
      "property/required": {
        // [Auto-translated] "{ownerText} has no \"{key}\" - the property is required for a {className}."
        missing: "{ownerText} нь \"{key}\" гэж байхгүй - энэ шинж чанар нь {className}-д шаардлагатай.",
        // [Auto-translated] "The name of the {className} is {valueText}, not a string - the survey cannot load it."
        notAString: "{className}-ийн нэр нь {valueText} бөгөөд мөр биш - судалгаа үүнийг ачаалах боломжгүй."
      },
      "property/not-an-array": {
        // [Auto-translated] "The \"{key}\" of {ownerText} is not an array - the property holds a list, and the run time wraps the value into a one-item array."
        notAnArray: "{ownerText}-ийн \"{key}\" нь массив биш - шинж чанар нь жагсаалтыг агуулдаг бөгөөд гүйцэтгэх хугацаа нь утгыг нэг элементтэй массив руу боодог."
      },
      "variable/collision": {
        // [Auto-translated] "The variable definition declares \"{variable}\", which is also the data key of question \"{name}\" - setting the variable deletes the answer stored under that key, and {{name}} answers the host value from then on."
        questionShadowed: "Хувьсагчийн тодорхойлолт нь \"{variable}\" гэж зарладаг бөгөөд энэ нь мөн \"{name}\" асуултын өгөгдлийн түлхүүр бөгөөд хувьсагчийг тохируулахад тухайн түлхүүр доор хадгалагдсан хариултыг устгана, тэгээд {{name}} нь хостын утгыг хариулдаг.",
        // [Auto-translated] "The variable definition declares \"{variable}\", which is also the name of calculated value \"{name}\" - both write the same slot, and whichever runs last wins."
        calculatedValueShadowed: "Хувьсагчийн тодорхойлолт нь \"{variable}\" гэж зарладаг бөгөөд энэ нь тооцоолсон утга \"{name}\"-ийн нэр бөгөөд хоёулаа ижил оролтыг бичиж, хамгийн сүүлд гүйсэн нь ялна."
      },
      "variable/preset": {
        // [Auto-translated] "variablePresets.definition is not a survey JSON object, so no variable is declared and no preset value can be checked."
        definitionNotAnObject: "variablePresets.definition нь судалгааны JSON объект биш тул хувьсагчийг зарлахгүй, урьдчилсан тохиргооны утгыг шалгах боломжгүй.",
        // [Auto-translated] "variablePresets.presets is not an array, so no preset is declared."
        presetsNotAnArray: "variablePresets.presets нь массив биш тул урьдчилсан сет зарлагдахгүй.",
        // [Auto-translated] "Preset #{index} is not an object."
        presetNotAnObject: "#{index} preset нь объект биш юм.",
        // [Auto-translated] "Preset #{index} has no name, so nothing can reference it."
        presetNameMissing: "#{index} урьдчилсан тохируулгад нэр байхгүй тул ямар ч зүйл үүнийг иш татаж чадахгүй.",
        // [Auto-translated] "Preset \"{preset}\" carries no variables object, so it sets nothing."
        presetVariablesNotAnObject: "Урьдчилсан \"{preset}\" нь хувьсагч объектгүй тул юу ч тохируулахгүй.",
        // [Auto-translated] "Preset \"{preset}\" is declared twice - a lookup by that name answers with the first one."
        duplicateName: "\"{preset}\" preset-ийг хоёр удаа зарладаг - энэ нэртэй хайлт эхний хэсэгт хариулна.",
        // [Auto-translated] "Preset \"{preset}\" sets \"{variable}\", which the variable definition does not declare."
        unknownVariable: "\"{preset}\" урьдчилсан тохиргоог \"{variable} гэж тогтоодог бөгөөд хувьсагчийн тодорхойлолт үүнийг зарладаггүй.",
        // [Auto-translated] "Preset \"{preset}\" sets \"{variable}\" to a value the variable definition rejects: {errors}"
        invalidValue: "Preset \"{preset}\" нь \"{variable}\"-ийг хувьсагчийн тодорхойлолт татгалздаг утга болгон тогтоодог: {errors}"
      },
      "expression/unknown-function": {
        // [Auto-translated] "The function \"{functionName}\" is not registered."
        notRegistered: "\"{functionName}\" функц бүртгэгдээгүй."
      },
      "cycle/calculated-value": {
        // [Auto-translated] "The calculated value \"{names}\" references itself in its own expression."
        self: "Тооцоолсон утга \"{names}\" нь өөрийн илэрхийллээр өөрийгөө илэрхийлдэг.",
        // [Auto-translated] "Calculated values {names} depend on each other."
        loop: "Тооцоолсон утгууд {нэрс} хоорондоо хамаардаг."
      },
      "cycle/trigger": {
        // [Auto-translated] "The trigger reacts to the value it sets itself (\"{setToName}\")."
        self: "Триггер өөрөө тогтоосон утгаараа хариу үйлдэл үзүүлдэг (\"{setToName}\").",
        // [Auto-translated] "Triggers form a loop through the values they set: {setRoots}."
        loop: "Триггерүүд өөрсдийн тогтоосон утгуудаар дамжуулан давталт үүсгэдэг: {setRoots}."
      },
      "cycle/value-write": {
        // [Auto-translated] "The {label} computes the value it writes from that value itself - each run starts from the previous result, so the value depends on how many times it runs."
        self: "{label} нь тухайн утгаас өөрөө бичсэн утгыг тооцоолдог - гүйцэтгэл бүр өмнөх үр дүнгээс эхэлдэг тул утга нь хэдэн удаа ажилласнаас хамаарна.",
        // [Auto-translated] "The {label} only copies the value it writes, so it never sets a value."
        copiesItself: "{label} зөвхөн бичсэн утгыг хуулдаг тул утга тохируулдаггүй.",
        // [Auto-translated] "Values are written in a loop: {chain}. Each write reruns the expressions that read it, so the final values depend on the order the questions are answered in."
        loop: "Утгуудыг дараах давталтад бичдэг: {chain}. Бичих бүрт уншсан илэрхийлэлүүдийг дахин давтан гүйцэтгэдэг тул эцсийн утгууд нь асуултын хариултын дарааллаар хамаарна."
      },
      "expression/unknown-choice": {
        // [Auto-translated] "The condition compares \"{name}\" to {values} - not among its choices. Available: {available}."
        notAmongChoices: "Энэ нөхцөл нь \"{нэр}\"-ийг {утга}-тай харьцуулдаг - сонголтуудын дунд байхгүй. Боломжтой: {available}.",
        // [Auto-translated] "The condition compares \"{name}\" to {values} - no choice value contains it. Available: {available}."
        noChoiceContains: "Энэ нөхцөл нь \"{нэр}\"-ийг {утга}-тай харьцуулдаг - сонголтын утга агуулахгүй. Боломжтой: {боломжтой}."
      },
      "expression/type-mismatch": {
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" ({questionType}) has no value to compare."
        "no-value": "Энэхүү нөхцөл нь \"{operator}\"-ийг \"{name}\"-д хамаарна: \"{recordName}\" ({questionType}) нь харьцуулах үнэ цэнгүй.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" holds {valueShapeText} - ordering and arithmetic operators do not apply to it."
        "non-scalar": "Энэхүү нөхцөл нь \"{operator}\"-ийг \"{name}\"-д хамаарна: \"{recordName}\" нь {valueShapeText}-ийг агуулдаг - дараалал болон арифметик операторууд үүнд хамаарахгүй.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is a boolean question - ordering operators do not apply to it."
        "boolean-ordering": "Энэ нөхцөл нь \"{operator}\"-д \"{name}\"-д хамаарна: \"{recordName}\" нь boolean асуулт бөгөөд дарааллын операторууд үүнд хамаарахгүй.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is a text question - its value is a string, so numeric comparison relies on implicit conversion."
        "text-ordering": "Энэ нөхцөл нь \"{operator}\"-д \"{operator}\" хэрэглэдэг: \"{recordName}\" нь текстийн асуулт бөгөөд утга нь мөр тул тоон харьцуулалт нь далд хөрвүүлэлт дээр тулгуурладаг.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" holds a date string - comparing it to the number {constValue} cannot hold."
        "date-vs-number": "Энэ нөхцөл нь \"{operator}\"-д \"{name}\"-д хамаарна: \"{recordName}\" нь огнооны мөртэй бөгөөд үүнийг {constValue} хадгалж чадахгүй тоотой харьцуулахад болно.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is numeric - comparing it to the string \"{constValue}\" cannot hold."
        "number-vs-string": "Энэ нөхцөл нь \"{operator}\"-д \"{name}\"-д хамаарна: \"{recordName}\" нь тоон бөгөөд \"{constValue}\" мөртэй харьцуулахад нийтлэхгүй.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" holds an array of selected values, so \"=\" compares the whole array."
        "array-vs-scalar": "Энэ нөхцөл нь \"{operator}\"-ийг \"{name}\"-д хамаарна: \"{recordName}\" нь сонгосон утгуудын массив агуулдаг тул \"=\" нь бүх массивыг харьцуулдаг.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is a boolean question - comparing it to {constValue} cannot hold."
        "boolean-vs-const": "Энэхүү нөхцөл нь \"{operator}\"-ийг \"{name}\"-д хамаарна: \"{recordName}\" нь булийн асуулт бөгөөд {constValue}-тай харьцуулахад үр дүнгүй."
      },
      "expression/contradiction": {
        // [Auto-translated] "The {prop} \"{expression}\" is always false, so \"{name}\" is never shown."
        alwaysFalse: "{prop} \"{expression}\" үргэлж худал тул \"{name}\" хэзээ ч харуулдаггүй.",
        // [Auto-translated] "The {prop} \"{expression}\" never holds, because {facts}."
        alwaysFalseViaConstants: "{prop} \"{expression}\" хэзээ ч ажилладаггүй, учир нь {facts}.",
        // [Auto-translated] "The {prop} \"{expression}\" never holds - no allowed value satisfies it: {facts}."
        outOfRange: "{prop} \"{expression}\" хэзээ ч ажилладаггүй - ямар ч зөвшөөрөгдсөн утга түүнийг хангахгүй: {facts}.",
        // [Auto-translated] "The {prop} \"{expression}\" contradicts itself: {facts}."
        unsatisfiable: "{prop} \"{expression} нь өөртэйгөө зөрчилдөж байна: {facts}."
      },
      "expression/meaningless-condition": {
        // [Auto-translated] "The {prop} \"{expression}\" is always true, so it decides nothing."
        alwaysTrue: "{prop} \"{expression}\" нь үргэлж үнэн тул юу ч шийдэхгүй.",
        // [Auto-translated] "The {prop} \"{expression}\" is arithmetic, not a comparison, so it never gives a yes or no."
        notABoolean: "{prop} \"{expression} нь арифметик бөгөөд харьцуулалт биш, тиймээс тийм эсвэл үгүй гэж хэзээ ч хариулдаггүй.",
        // [Auto-translated] "Part of the {prop} \"{expression}\" has a result that is known upfront."
        meaninglessFragment: "{prop} \"{expression}-ийн нэг хэсэг нь урьдчилан мэдэгдэж буй үр дүнтэй.",
        // [Auto-translated] "The {prop} \"{expression}\" always holds, because {facts} - it decides nothing."
        alwaysTrueViaConstants: "{prop} \"{expression}\" үргэлж хүчинтэй, учир нь {facts} - юу ч шийдэхгүй."
      },
      "expression/no-reference": {
        // [Auto-translated] "The {prop} \"{expression}\" does not read any question or variable."
        noReference: "{prop} \"{expression}\" нь ямар ч асуулт эсвэл хувьсагчийг уншдаггүй."
      },
      "value/not-a-choice": {
        // [Auto-translated] "The default value of \"{name}\" is {valuesText}, which it can never hold. Allowed: {availableText}."
        defaultValue: "\"{name}\"-ийн анхдагч утга нь {valuesText} бөгөөд үүнийг хэзээ ч барьж чадахгүй. Зөвшөөрсөн: {availableText}.",
        // [Auto-translated] "The correct answer of \"{name}\" is {valuesText}, which it can never hold. Allowed: {availableText}."
        correctAnswer: "\"{name}\"-ийн зөв хариулт нь {valuesText} бөгөөд үүнийг хэзээ ч барьж чадахгүй. Зөвшөөрөгдсөн: {availableText}.",
        // [Auto-translated] "The trigger sets \"{name}\" to {valuesText}, which it can never hold. Allowed: {availableText}."
        triggerSetValue: "Триггер нь \"{name}\"-ийг {valuesText} болгон тохируулдаг боловч хэзээ ч барьж чадахгүй. Зөвшөөрөгдсөн: {availableText}.",
        // [Auto-translated] "The default row value sets \"{name}\" to {valuesText}, which it can never hold. Allowed: {availableText}."
        defaultRowValue: "Анхдагч мөрийн утга нь \"{name}\"-ийг {valuesText} болгон тохируулдаг боловч үүнийг хэзээ ч барьж чадахгүй. Зөвшөөрөгдсөн: {availableText}.",
        // [Auto-translated] "The default panel value sets \"{name}\" to {valuesText}, which it can never hold. Allowed: {availableText}."
        defaultPanelValue: "Анхдагч панелийн утга нь \"{name}\"-ийг {valuesText} болгон тохируулдаг бөгөөд үүнийг хэзээ ч барьж чадахгүй. Зөвшөөрөгдсөн: {availableText}.",
        // [Auto-translated] "The {prop} of \"{name}\" names \"{key}\" - no such row. Available: {availableText}."
        unknownRowKey: "\"{name}\"-ийн {prop} нь \"{key}\" гэж нэрлэгддэг - ийм мөр байхгүй. Боломжтой: {availableText}.",
        // [Auto-translated] "The {prop} of \"{name}\" names \"{key}\" - no such column. Available: {availableText}."
        unknownColumnKey: "\"{name}\"-ийн {prop} нь \"{key}\" гэж нэрлэгддэг - ийм багана байхгүй. Боломжтой: {availableText}.",
        // [Auto-translated] "The {prop} of \"{name}\" names \"{key}\" - no such template question. Available: {availableText}."
        unknownQuestionKey: "\"{name}\"-ийн {prop} нь \"{key}\" гэж нэрлэгдсэн - ийм загварын асуулт байхгүй. Боломжтой: {availableText}.",
        // [Auto-translated] "The copyvalue trigger copies \"{fromName}\" into \"{setToName}\", but \"{fromName}\" holds {sourceShapeText} and \"{setToName}\" holds {targetShapeText}."
        copyValueShape: "Copyvalue нь \"{fromName}\"-ийг \"{setToName} руу хуулбарладаг боловч \"{fromName}\" нь {sourceShapeText}, \"{setToName}\" нь {targetShapeText} гэсэн утгатай.",
        // [Auto-translated] "The copyvalue trigger copies \"{fromName}\" into \"{setToName}\", but no value of \"{fromName}\" is among the values \"{setToName}\" can hold. Allowed: {availableText}."
        copyValueNoOverlap: "Copyvalue trigger нь \"{fromName}\"-ийг \"{setToName}\" руу хуулбарладаг боловч \"{setToName}\" утгуудын дунд \"{fromName}\"-ийн утга байхгүй. Зөвшөөрөгдсөн: {availableText}."
      },
      "choices/dead-source": {
        // [Auto-translated] "\"{name}\" copies its choices from \"{source}\", but no question with that name exists."
        missing: "\"{name}\" нь \"{source}\"-оос сонголтоо хуулбарладаг боловч энэ нэрэнд ямар ч эргэлзээ байхгүй.",
        // [Auto-translated] "\"{name}\" copies its choices from itself."
        self: "\"{name}\" өөрийн сонголтоо өөрөөсөө хуулбарладаг.",
        // [Auto-translated] "\"{name}\" copies its choices from \"{source}\" ({sourceType}), which provides neither choices nor an array of values."
        "not-a-source": "\"{name}\" нь сонголтоо \"{source}\" ({sourceType})-оос хуулбарладаг бөгөөд энэ нь сонголт эсвэл утгуудын массив өгдөггүй.",
        // [Auto-translated] "\"{name}\" reads {prop} \"{field}\" from \"{source}\", but {sourceType} \"{source}\" has no such {fieldNoun}."
        "missing-field": "\"{name}\" нь {prop} \"{field}\" гэж \"{source}\" гэж уншигддаг боловч {sourceType} \"{source}\" нь ийм {fieldNoun} гэж байдаггүй."
      },
      "choices/duplicate": {
        // [Auto-translated] "Another item of the {prop} of \"{name}\" already has the value {valueText} - the run time keeps both items."
        duplicateValue: "\"{name}\"-ийн {prop}-ийн өөр нэг элемент аль хэдийн {valueText} утгыг агуулдаг - гүйцэтгэлийн хугацаа хоёуланг нь хадгалдаг.",
        // [Auto-translated] "The choices of \"{name}\" contain {valueText} while {toggleProp} is on - it collides with the built-in {specialItemText} item."
        specialItemCollision: "\"{name}\" сонголтууд {valueText} агуулдаг бөгөөд {toggleProp} нь асаалттай байдаг - энэ нь дотоод {specialItemText} элементтэй мөргөлдөж байна."
      },
      "trigger/unknown-target": {
        // [Auto-translated] "The {trigger} trigger targets page \"{name}\", which does not exist."
        pageNotFound: "{trigger} триггер нь \"{name} хуудсанд чиглүүлдэг бөгөөд энэ нь байхгүй.",
        // [Auto-translated] "The {trigger} trigger targets \"{name}\", but {containerType} \"{root}\" has no {segmentNoun} \"{segment}\"."
        segmentNotFound: "{trigger} триггер нь \"{name}\"-ийг чиглүүлдэг боловч {containerType} \"{root}\" нь {segmentNoun} \"{segment}\" гэж байхгүй.",
        // [Auto-translated] "The {trigger} trigger {verb} \"{name}\", but no {kindText} with that name exists."
        rootNotFound: "{trigger} триггер {verb} \"{name}\" гэсэн утгатай боловч тэр нэртэй {kindText} байхгүй."
      },
      "trigger/unknown-type": {
        // [Auto-translated] "The trigger type \"{type}\" is not known."
        unknownType: "\"{type}\" гэх триггерийн төрөл тодорхойгүй.",
        // [Auto-translated] "The trigger has no type."
        noType: "Гохны төрөл байхгүй."
      },
      "validator/unknown-type": {
        // [Auto-translated] "The validator type \"{type}\" of \"{name}\" is not known."
        unknownType: "\"{name}\"-ийн баталгаажуулалтын төрөл \"{type}\" тодорхойгүй.",
        // [Auto-translated] "A validator of \"{name}\" has no type."
        noType: "\"{name}\"-ийн баталгаажуулагч төрөлгүй."
      },
      "validator/dead": {
        // [Auto-translated] "The {validatorType} validator of \"{name}\" {effectText}: {causeText} ({questionType})."
        wrongValueShape: "\"{name}\" {effectText}-ийн {validatorType} баталгаажуулагч: {causeText} ({questionType}).",
        // [Auto-translated] "The {validatorType} validator of \"{name}\" requires at least {min} and at most {max} - no answer satisfies it."
        minAboveMax: "\"{name}\"-ийн {validatorType} баталгаажуулагч нь дор хаяж {min}, хамгийн ихдээ {max} шаарддаг - ямар ч хариулт хангалтгүй.",
        // [Auto-translated] "The answercount validator of \"{name}\" requires at least {minCount} answers, above the {selectable} choices that can be selected together."
        minCountAboveChoices: "\"{name}\"-ийн хариултын тооны баталгаажуулагч нь дор хаяж {minCount} хариултыг шаарддаг бөгөөд эдгээр нь хамтдаа сонгож болох {selectable} сонголтуудаас дээш.",
        // [Auto-translated] "The regex validator of \"{name}\" has a pattern the engine rejects: {error}."
        invalidRegex: "\"{name}\"-ийн regex validator нь хөдөлгүүр үүнийг хаадаг: {error}.",
        // [Auto-translated] "The expression validator of \"{name}\" has no expression, so it always passes."
        emptyExpression: "\"{name}\"-ийн илэрхийллийн баталгаажуулагч нь илэрхийлэлгүй тул үргэлж дамждаг."
      },
      "element/count-contradiction": {
        // [Auto-translated] "The {minProp} of \"{name}\" is {min}, above its {maxProp} of {max} - the run time silently adjusts one of them."
        minAboveMax: "\"{name}\"-ийн {minProp} нь {min} бөгөөд {maxProp}-ийн {max}-оос дээгүүр - гүйцэтгэх хугацаа нь нэг нь чимээгүй тохируулдаг.",
        // [Auto-translated] "The {countProp} of \"{name}\" is {count}, {direction} its {boundProp} of {bound} - the run time clamps it."
        countOutOfBounds: "\"{name}\"-ийн {countProp} нь {count}, {direction} нь {boundProp} нь {bound} нь {bound} гэсэн утгатай бөгөөд гүйцэтгэлийн хугацаа нь түүнийг хязгаарладаг.",
        // [Auto-translated] "The {stepProp} of \"{name}\" is {step}, but the range it steps through ({minProp}..{maxProp}) spans only {range} - the run time clamps it."
        stepAboveRange: "\"{name}\"-ийн {stepProp} нь {step} боловч дамжин өнгөрдөг хүрээ нь ({minProp}.. {maxProp}) зөвхөн {хүрээ} хамардаг - гүйцэтгэх хугацаа нь үүнийг хязгаарладаг.",
        // [Auto-translated] "The minSelectedChoices of \"{name}\" is {min}, above the {selectable} choices that can be selected together - the question can never be answered."
        minAboveChoicesCount: "\"{name}\"-ийн minSelectedChoices нь {min} бөгөөд хамтдаа сонгож болох {selectable} сонголтуудын дээр байрладаг - асуултад хэзээ ч хариулт авах боломжгүй."
      },
      "element/never-visible": {
        // [Auto-translated] "\"{name}\" can never become visible: its visibleIf reads {reads}, which {deadClause}, so the condition never holds."
        dependsOnDeadValue: "\"{name}\" хэзээ ч харагдах ёсгүй: түүний visibleIf нь {reads} уншдаг, энэ {deadClause} тул нөхцөл хэзээ ч үргэлжлэхгүй."
      },
      "mask/mismatch": {
        // [Auto-translated] "The maskType \"{maskType}\" of \"{name}\" is not a known mask - the run time falls back to no mask at all."
        unknownMaskType: "\"{name}\"-ийн maskType \"{maskType}\" маск нь мэдэгдсэн маск биш бөгөөд гүйцэтгэх хугацаа нь маскгүй болдог.",
        // [Auto-translated] "The maskSettings of \"{name}\" set \"{key}\", which is not a property of the \"{maskType}\" mask - the run time drops it silently."
        unknownSettingsKey: "\"{name}\"-ийн maskSettings нь \"{key} тохируулдаг бөгөөд энэ нь \"{maskType}\" маскны шинж чанар биш - гүйцэтгэх хугацаа нь чимээгүй ундаг.",
        // [Auto-translated] "The maskSettings of \"{name}\" are set without a maskType - the run time keeps only \"saveMaskedValue\" and drops the rest."
        settingsWithoutMask: "\"{name}\"-ийн maskSettings-ийг maskType-гүйгээр тохируулдаг - гүйцэтгэлийн хугацаа зөвхөн \"saveMaskedValue\"-г хадгалж, бусдыг хасдаг.",
        // [Auto-translated] "The {maskType} mask of \"{name}\" applies to no input: inputType \"{inputType}\" is masked only for text and tel."
        maskInertForInputType: "\"{name}\"-ийн {maskType} маск оролтод хэрэглэгддэггүй: inputType \"{inputType}\" нь зөвхөн текст болон tel-д масклагддаг.",
        // [Auto-translated] "The datetime mask of \"{name}\" sets min/max without a pattern - the bounds apply to the pattern's date parts, so without one they do nothing."
        minMaxWithoutPattern: "\"{name}\"-ийн datetime маск нь min/max-ийг хээгүйгээр тогтоодог - хязгаар нь хээний огнооны хэсэгт хамаарна, тиймээс хээгүйгээр ямар ч үйлдэл хийхгүй.",
        // [Auto-translated] "The {maskType} mask of \"{name}\" allows at least {min} and at most {max} - no value satisfies it."
        minAboveMax: "\"{name}\"-ийн {maskType} маск нь дор хаяж {min}, хамгийн ихдээ {max} боломж олгодог - ямар ч утга хангахгүй."
      },
      "page/empty": {
        // [Auto-translated] "The dynamic panel \"{name}\" has an empty template - its panels have nothing to render."
        emptyTemplate: "Динамик панел \"{name}\" нь хоосон загвартай бөгөөд түүний самбарууд дүрслэх ямар ч зүйлгүй.",
        // [Auto-translated] "The {kindText} \"{name}\" has no elements."
        noElements: "{kindText} \"{name}\" нь ямар ч элементгүй.",
        // [Auto-translated] "The {kindText} \"{name}\" has no elements that can ever render - every element is hidden, guarded by a condition that never holds, or empty."
        noRenderableElements: "{kindText} \"{name}\" нь хэзээ ч дүрслэх боломжгүй элементтэй - бүх элементүүд нуугдсан, хэзээ ч үргэлжлэхгүй нөхцөлөөр хамгаалагдсан, эсвэл хоосон.",
        // [Auto-translated] "The detail elements of \"{name}\" are never shown: its detailPanelMode is \"none\", which is the default."
        detailElementsHidden: "\"{name}\"-ийн дэлгэрэнгүй элементүүд хэзээ ч харагддаггүй: түүний detailPanelMode нь анхдагч \"none\" буюу анхдагч байдаг."
      }
    },
    // Clauses appended to a base message, in this order
    suffixes: {
      // [Auto-translated] "Position: {0}."
      atPosition: "Байрлал: {0}.", // {0} character offset
      // [Auto-translated] "It was built from the legacy name, operator and value properties of the trigger."
      fromLegacyTrigger: "Энэ нь триггерийн хуучин нэр, оператор болон утгын шинж чанаруудаас бүтээгдсэн.",
      // [Auto-translated] "Inside: {0}."
      inScope: "Дотор: {0}.", // {0} name of the namespace
      // [Auto-translated] "Did you mean \"{0}\"?"
      didYouMean: "Чи \"{0}\" гэж хэлсэн үү?",
      // [Auto-translated] "If it is a custom component, pass its definition to the linter to enable full analysis."
      customComponentHint: "Хэрвээ энэ нь өөрийн бүрэлдэхүүн хэсэг бол түүний тодорхойлолтыг линтер рүү дамжуулж, бүрэн шинжилгээг боломжтой болгоно.",
      // [Auto-translated] "Register the function before linting, or list it in the linter options."
      registerFunctionHint: "Функцийг линтингээс өмнө бүртгээрэй, эсвэл linter сонголтуудад жагсаана.",
      // [Auto-translated] "A misspelled type is silently dropped at run time, and a custom trigger is not covered by the target and cycle checks."
      triggerTypeDroppedHint: "Буруу бичигдсэн төрөл нь гүйцэтгэлийн үед чимээгүй хаягддаг бөгөөд тусгай триггерийг зорилтот болон цикл шалгалтууд хамардаггүй.",
      // [Auto-translated] "If it is a variable set at run time, list it in the linter options."
      knownVariablesHint: "Хэрвээ энэ нь ажиллах үед хувьсагч багтсан бол linter options-д жагсаана.",
      // [Auto-translated] "The loop may be unreachable if the trigger conditions never hold together - verify the expressions."
      loopMayBeUnreachable: "Хэрвээ триггерийн нөхцөлүүд хэзээ ч нийцэж болохгүй бол давталт хүрч чадахгүй байж магадгүй - илэрхийлэлүүдийг шалгаарай.",
      // [Auto-translated] "A defaultValueExpression applies only until its question is answered."
      defaultValueExpressionNote: "defaultValueExpression нь зөвхөн асуултаа хариулт авах хүртэл хэрэглэгддэг.",
      // [Auto-translated] "In expression: {0}"
      inExpression: "Илэрхийлэлээр: {0}", // {0} the expression the defect was found in
      // [Auto-translated] "Referenced in bindings."
      inBindings: "Хавтас дээр дурдагдсан.",
      // [Auto-translated] "Referenced in the choicesByUrl {0}."
      inChoicesByUrl: "Сонголтуудын ByUrl {0}-д иш татагдсан.", // {0} the url or the path property
      // [Auto-translated] "Referenced in the \"{0}\" text."
      inText: "\"{0}\" текстэд дурдагдсан.", // {0} the localizable property the text belongs to
      // [Auto-translated] "{0}() reads that name from every entry of {1} \"{2}\"."
      functionArgInContainer: "{0} () энэ нэрийг {1} \"{2}\" гэсэн бүх бичлэгээс уншдаг.",
      // [Auto-translated] "The {0}() argument names no question, panel or page."
      functionArgStandalone: "{0}() аргумент нь асуулт, панел эсвэл хуудас гэж нэрлэдэггүй.",
      // [Auto-translated] "The deserializer drops a key it does not know."
      deserializerDropsKey: "Десериализатор мэдэхгүй түлхүүрээ унагадаг.",
      // [Auto-translated] "The deserializer drops a validator it cannot resolve, so nothing validates."
      validatorDroppedHint: "Deserializer нь шийдэж чадахгүй валидаторыг хаядаг тул юу ч баталгаажуулдаггүй.",
      // [Auto-translated] "The inputType is \"{0}\"."
      validatorInputType: "InputType нь \"{0}\" юм.",
      // [Auto-translated] "It is the data key of \"{0}\"."
      dataKeyOwner: "Энэ нь \"{0}\"-ийн өгөгдлийн түлхүүр юм." // {0} the element that answers under it
    },
    // The facts a contradiction rests on. {ref} is a reference as an expression writes it,
    facts: {
      // [Auto-translated] ", "
      separator: ",",
      // [Auto-translated] " and "
      and: "мөн",
      // [Auto-translated] "{ref} is always {value}"
      constant: "{ref} нь үргэлж {утга}",
      // [Auto-translated] "{ref} is {bounds}"
      range: "{ref} нь {хязгаар}",
      // [Auto-translated] "at least {0}"
      atLeast: "Ядаж {0}",
      // [Auto-translated] "at most {0}"
      atMost: "хамгийн ихдээ {0}",
      conflict: {
        // [Auto-translated] "{ref} cannot be both {values}"
        equalValues: "{ref} нь аль аль {утгууд} байж чадахгүй.",
        // [Auto-translated] "{ref} cannot be {value} and not be it"
        equalAndNotEqual: "{ref} {утга} байж чадахгүй байж чадахгүй",
        // [Auto-translated] "{ref} cannot be empty and be {value}"
        emptyAndValue: "{ref} хоосон байж {утга} байж болохгүй.",
        // [Auto-translated] "{ref} cannot be empty and not empty"
        emptyAndNotEmpty: "{ref} хоосон байж болохгүй",
        // [Auto-translated] "{ref} cannot be above {min} and below {max}"
        impossibleBounds: "{ref} нь {min}-ээс дээш, {max}-ээс доош байж болохгүй",
        // [Auto-translated] "{ref} is asked to be one of no value at all"
        emptySet: "{ref} нь огт үнэ цэнгүй байх ёстой гэж хүсдэг"
      }
    },
    // Scope hints of reference/unknown. {0} is the expression variable the hint is about.
    hints: {
      // [Auto-translated] "\"{0}.\" references are only available inside a matrix cell or a matrix detail panel."
      rowScopePrefix: "\"{0}.\" ишлэлүүд зөвхөн матриц эс эсвэл матриц дэлгэрэнгүй хавтангийн дотор байдаг.",
      // [Auto-translated] "\"{0}\" is only available inside a matrix cell or a matrix detail panel."
      rowScopeStandalone: "\"{0}\" нь зөвхөн матриц эс эсвэл матриц дэлгэрэнгүй самбар дотор байдаг.",
      // [Auto-translated] "\"{0}.\" references are only available inside a dynamic panel or a panel container."
      panelScopePrefix: "\"{0}.\" лавлагаа нь зөвхөн динамик самбар эсвэл панелийн контейнер дотор байдаг.",
      // [Auto-translated] "\"{0}.\" references are only available inside a dynamic panel."
      panelSiblingPrefix: "\"{0}.\" лавлагаа зөвхөн динамик самбар дотор байдаг.",
      // [Auto-translated] "\"{0}\" is only available inside a dynamic panel."
      panelStandalone: "\"{0}\" нь зөвхөн динамик самбар дотор байдаг.",
      // [Auto-translated] "\"{0}\" is only available inside choice, row and column conditions."
      itemScope: "\"{0}\" нь зөвхөн сонголт, мөр болон баганын нөхцөлд л байдаг.",
      // [Auto-translated] "\"{0}.\" references are only available inside a composite question."
      compositeScopePrefix: "\"{0}.\" лавлагаа зөвхөн нийлмэл асуултын дотор байдаг.",
      // [Auto-translated] "\"{0}\" is not available inside an inArray filter, which runs against the item and then the survey."
      inArrayFilterScope: "\"{0}\" нь inArray шүүлтүүр дотор байхгүй бөгөөд энэ шүүлтүүр нь тухайн зүйл болон судалгаатай холбогддог.",
      // [Auto-translated] "\"{0}\" is a column of this matrix - reference it with the row prefix."
      matrixColumn: "\"{0}\" нь энэ матрицын багана бөгөөд мөрийн урьдчилсан хуудсаар иш тат.",
      // [Auto-translated] "\"{0}\" is a question of this dynamic panel - reference it with the panel prefix."
      panelQuestion: "\"{0}\" гэдэг нь энэ динамик самбарын асуулт бөгөөд үүнийг самбарын урьдчилсан хэсгээр илэрхийлнэ."
    },
    // Prose the linter reports as a "suggestion" instead of an identifier
    suggestions: {
      // [Auto-translated] "Set inputType: \"number\" on \"{0}\" if it collects numbers."
      setNumberInputType: "\"{0}\" дээр inputType: \"number\" гэж тохируулаад тоог цуглуулахгүй бол.",
      // [Auto-translated] "Use \"contains\" or \"anyof\" for multi-select values."
      useContainsOrAnyof: "Олон сонголтын утгуудыг \"contains\" эсвэл \"anyof\" ашигла."
    },
    // Terms the linter splices into a message as a raw code identifier
    terms: {
      containerKind: {
        // [Auto-translated] "page"
        page: "Хуудас",
        // [Auto-translated] "panel"
        panel: "Самбар"
      },
      // which of the three name properties shadows a built-in variable
      nameKind: {
        // [Auto-translated] "name"
        name: "Нэр",
        // [Auto-translated] "valueName"
        valueName: "valueName",
        // [Auto-translated] "name"
        calculatedValue: "Нэр"
      },
      // the owner of a shadowed name, when the finding carries no element type
      nameOwner: {
        // [Auto-translated] "calculated value"
        calculatedValue: "Тооцоолсон утга",
        // [Auto-translated] "element"
        default: "элемент"
      },
      // the owner of a property, when the JSON gives it no name of its own
      owner: {
        // [Auto-translated] "the survey"
        survey: "Судалгаа",
        // [Auto-translated] "the {0}"
        className: "The {0}"
      },
      specialItem: {
        // [Auto-translated] "Other"
        other: "Бусад",
        // [Auto-translated] "None"
        none: "Байхгүй",
        // [Auto-translated] "Refuse to answer"
        refuse: "Хариу өгөхөөс татгалзаарай",
        // [Auto-translated] "Don't know"
        dontknow: "Мэдэхгүй"
      },
      deadValidatorEffect: {
        // [Auto-translated] "never fires"
        neverFires: "Хэзээ ч бууддаггүй",
        // [Auto-translated] "rejects every answer"
        rejectsEveryAnswer: "бүх хариултыг татгалзаж байна",
        // [Auto-translated] "cannot validate"
        default: "баталгаажуулж чадахгүй"
      },
      // what the answer's shape does to the validator
      deadValidatorCause: {
        // [Auto-translated] "the question holds no answer to validate"
        noAnswer: "Энэ асуултад баталгаажуулах хариулт байхгүй",
        // [Auto-translated] "a length is read off a text value, and this answer has none"
        textLength: "урт нь текстийн утгаас уншигддаг бөгөөд энэ хариулт нь ямар ч утга байхгүй",
        // [Auto-translated] "the answer is not a number and never can be"
        notANumber: "Хариулт нь тоо биш бөгөөд хэзээ ч байж болохгүй",
        // [Auto-translated] "a number never matches an e-mail address"
        numberVsEmail: "дугаар хэзээ ч и-мэйл хаягтай таарахгүй",
        // [Auto-translated] "the answer is not a list of values"
        notAList: "Хариулт нь утгуудын жагсаалт биш",
        // [Auto-translated] "the answer is not a value it can check"
        default: "Хариулт нь шалгаж чадах утга биш"
      },
      valueShape: {
        // [Auto-translated] "an array"
        array: "массив",
        // [Auto-translated] "an object"
        object: "объект"
      },
      dropdownRowSharer: {
        // [Auto-translated] "a row of matrix"
        matrix: "матрицын мөр",
        // [Auto-translated] "an item of multipletext"
        multipletext: "Олон тексттэй элемент",
        // [Auto-translated] "a row or item of a question"
        default: "Асуултын мөр эсвэл зүйл"
      },
      sharedValueShape: {
        // [Auto-translated] "an array of objects"
        records: "объектуудын массив",
        // [Auto-translated] "an object"
        object: "объект",
        // [Auto-translated] "a plain value"
        plain: "энгийн үнэ цэн",
        // [Auto-translated] "a value"
        default: "a үнэ цэн"
      },
      // the shapes the two ends of a copyvalue trigger hold
      copyShape: {
        // [Auto-translated] "an array of selected values"
        array: "сонгогдсон утгуудын массив",
        // [Auto-translated] "a single value"
        scalar: "Нэг утга",
        // [Auto-translated] "a value"
        default: "a үнэ цэн"
      },
      // whether a row/panel count falls below its minimum or above its maximum
      countDirection: {
        // [Auto-translated] "below"
        below: "доор",
        // [Auto-translated] "above"
        above: "дээр"
      },
      // the verb of element/never-visible, by the number of questions the condition reads
      deadValueClause: {
        // [Auto-translated] "is never visible and never receives a value"
        one: "хэзээ ч харагдахгүй бөгөөд утга хүлээн авдаггүй",
        // [Auto-translated] "are never visible and never receive a value"
        many: "хэзээ ч харагдахгүй, утга хүлээн авдаггүй"
      },
      targetKind: {
        // [Auto-translated] "question"
        question: "Асуулт",
        // [Auto-translated] "question or variable"
        questionvalue: "Асуулт эсвэл хувьсагч",
        // [Auto-translated] "page"
        page: "Хуудас"
      },
      triggerVerb: {
        // [Auto-translated] "reads"
        fromName: "Уншлага",
        // [Auto-translated] "navigates to"
        gotoName: "чиглэл рүү чиглүүлэх",
        // [Auto-translated] "sets"
        default: "Багцууд"
      },
      // no "operator" table on purpose: an operator stays the identifier the JSON spells,
      sourceField: {
        // [Auto-translated] "template question"
        paneldynamic: "Загварын асуулт",
        // [Auto-translated] "column"
        default: "Багана"
      },
      // the noun for the container level an unknown trigger-target segment belongs to
      segmentNoun: {
        // [Auto-translated] "template question"
        paneldynamic: "Загварын асуулт",
        // [Auto-translated] "column"
        matrixdynamic: "Багана",
        // [Auto-translated] "item"
        multipletext: "Эд зүйл",
        // [Auto-translated] "row"
        matrix: "Сэлүүр",
        // [Auto-translated] "row"
        matrixdropdownRow: "Сэлүүр",
        // [Auto-translated] "column"
        matrixdropdownColumn: "Багана",
        // [Auto-translated] "field"
        default: "Талбай"
      }
    }
  },
  // Localized default JSON for new questions (see settings.toolbox.defaultJSON)
  defaultJson: {
    choices: [
      {
        value: "item1",
        // "Item 1"
        text: "Хэсэг 1"
      },
      {
        value: "item2",
        // "Item 2"
        text: "Хэсэг 2"
      },
      {
        value: "item3",
        // "Item 3"
        text: "Хэсэг 3"
      }
    ],
    columns: [
      {
        value: "column1",
        // [Auto-translated] "Column 1"
        text: "1-р багана"
      },
      {
        value: "column2",
        // [Auto-translated] "Column 2"
        text: "2-р багана"
      },
      {
        value: "column3",
        // [Auto-translated] "Column 3"
        text: "3-р багана"
      }
    ],
    rows: [
      {
        value: "row1",
        // [Auto-translated] "Row 1"
        text: "1-р эгнээ"
      },
      {
        value: "row2",
        // [Auto-translated] "Row 2"
        text: "2-р мөр"
      }
    ],
    matrixColumns: [
      {
        name: "column1",
        // [Auto-translated] "Column 1"
        title: "1-р багана"
      },
      {
        name: "column2",
        // [Auto-translated] "Column 2"
        title: "2-р багана"
      },
      {
        name: "column3",
        // [Auto-translated] "Column 3"
        title: "3-р багана"
      }
    ]
  },
  expressionFunctions: {
    age: {
      // [Auto-translated] "Calculates the number of full years since a birth date."
      description: "Төрсөн өдрөөс хойшхи бүтэн жилийн тоог тооцоолно.",
      params: {
        // [Auto-translated] "The date of birth, usually read from a question such as {birthdate}."
        birthdate: "Төрсөн огноо нь ихэвчлэн {төрсөн огноо} гэх мэт асуултаас уншина."
      }
    },
    avg: {
      // [Auto-translated] "Calculates the average of numbers provided individually or in arrays."
      description: "Тоонуудын дундажийг тус тусад нь эсвэл массив хэлбэрээр тооцоолно.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to average."
        values: "Дундажлах тоонууд эсвэл тоонуудын массив тус бүр."
      }
    },
    avgInArray: {
      // [Auto-translated] "Calculates the average of the numbers from a specified data field in a collection of items."
      description: "Зүйлсийн цуглуулгад тодорхой өгөгдлийн талбараас тоонуудын дундажийг тооцоолно.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "Унших зүйлсийн цуглуулга, жишээ нь Multi-Select Matrix, Dynamic Matrix, эсвэл Dynamic Panel-ийн хариулт '{orders}' гэж нэрлэгддэг.",
        // [Auto-translated] "The quoted name of the data field to average, such as a matrix column or panel question named `'quantity'`."
        valueField: "Өгөгдлийн талбарын дундаж нэр, жишээ нь ''quantity'' нэртэй матриц багана эсвэл самбарын асуулт.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`."
        filter: "'{price} > 0' гэх мэт талбарын утгаар нь зүйлсийг сонгодог илэрхийлэл."
      }
    },
    count: {
      // [Auto-translated] "Counts individual values and array items together, including items in nested arrays. Skips `null` and `undefined`."
      description: "Тус бүрийн утгууд болон массив элементүүдийг хамтад нь тоолно, үүнд давхарласан массив дахь зүйлсийг багтаана. 'null' болон 'undefinitionned'-ийг алгасна.",
      params: {
        // [Auto-translated] "Individual values or arrays of values to count."
        values: "Тоолох утгуудын хувь хүн эсвэл массив."
      }
    },
    countInArray: {
      // [Auto-translated] "Counts how many items have a nonempty value in the specified data field."
      description: "Тодорхойлсон өгөгдлийн талбарт хоосон бус утгатай хэдэн зүйл байгааг тоолох.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "Унших зүйлсийн цуглуулга, жишээ нь Multi-Select Matrix, Dynamic Matrix, эсвэл Dynamic Panel-ийн хариулт '{orders}' гэж нэрлэгддэг.",
        // [Auto-translated] "The quoted name of the data field to check for a value, such as a matrix column or panel question named `'quantity'`."
        valueField: "Утгыг шалгах өгөгдлийн талбарын ишлэгдсэн нэр, жишээ нь матриц багана эсвэл ''quantity'' нэртэй самбарын асуулт.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`."
        filter: "'{price} > 0' гэх мэт талбарын утгаар нь зүйлсийг сонгодог илэрхийлэл."
      }
    },
    currentDate: {
      // [Auto-translated] "Returns the current date and time."
      description: "Одоогийн огноо, цагийг буцаана."
    },
    currentYear: {
      // [Auto-translated] "Obsolete. Use the year() function instead."
      description: "Хуучирсан. Оронд нь year() функцийг ашиглаарай."
    },
    dateAdd: {
      // [Auto-translated] "Shifts a date by a given number of time units."
      description: "Огноог өгөгдсөн хугацааны нэгжээр шилжүүлнэ.",
      params: {
        // [Auto-translated] "The date to shift."
        date: "Шилжих огноо.",
        // [Auto-translated] "Number of units to add. Use a negative number to subtract."
        numberToAdd: "Нэмэх нэгжийн тоо. Хасахад сөрөг тоо ашиглана.",
        // [Auto-translated] "Unit to add or subtract. Use 'days' (default), 'hours', 'minutes', 'seconds', 'months', or 'years'."
        interval: "Нэмэх эсвэл хасах нэгж. 'Өдөр' (анхдагч), 'цаг', 'минут', 'секунд', 'сар', эсвэл 'жил' ашиглана."
      }
    },
    dateDiff: {
      // [Auto-translated] "Measures the difference between two dates in the requested unit."
      description: "Хүссэн нэгжийн хоёр огнооны зөрүүг хэмждэг.",
      params: {
        // [Auto-translated] "The start date for the comparison."
        fromDate: "Харьцуулалтын эхлэх огноо.",
        // [Auto-translated] "The end date for the comparison."
        toDate: "Харьцуулалтын дуусах огноо.",
        // [Auto-translated] "Unit of the result. Use 'days' (default), 'hours', 'minutes', 'seconds', 'months', or 'years'."
        interval: "Үр дүнгийн нэгж. 'days' (анхдагч), 'hours', 'minutes', 'seconds', 'months', 'years' ашиглана."
      }
    },
    day: {
      // [Auto-translated] "Extracts the day of the month from a date as a number from 1 to 31."
      description: "Сарын өдрийг огнооноос 1-ээс 31 хүртэлх тоо болгон гаргаж авна.",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "Огнооны утга, жишээ нь {startDate}. Хэрэв орхигдсон эсвэл хоосон бол өнөөдрийн огноог ашиглана."
      }
    },
    diffDays: {
      // [Auto-translated] "Obsolete. Use the diffDays() function instead."
      description: "Хуучирсан. Үүний оронд diffDays() функцийг ашиглаарай."
    },
    displayValue: {
      // [Auto-translated] "Looks up the display text for a question's answer."
      description: "Асуултын хариултыг дэлгэцийн текстээс хайдаг.",
      params: {
        // [Auto-translated] "The quoted name of the question, such as 'q1'."
        questionName: "Асуултын иш татсан нэр, жишээ нь 'q1'.",
        // [Auto-translated] "The answer to look up, such as a choice's stored value. Uses the current answer if omitted or empty."
        value: "Хайх хариулт, жишээ нь сонголтын хадгалсан утга. Хэрэв орхигдсон эсвэл хоосон бол одоогийн хариултыг ашиглана."
      }
    },
    getComment: {
      // [Auto-translated] "Returns the comment a respondent entered for a question: the one of a given choice, or of the 'Other' item and the question comment."
      description: "Хариулагч асуултад оруулсан сэтгэгдлийг буцаана: тодорхой сонголтын сэтгэгдэл эсвэл 'Бусад' зүйл болон асуултын сэтгэгдлийн сэтгэгдэл.",
      params: {
        // [Auto-translated] "Quoted: 'q1'"
        questionName: "Ишлэл: 'q1'"
      }
    },
    getDate: {
      // [Auto-translated] "Converts a value to a JavaScript Date."
      description: "Утгыг JavaScript огноо болгон хөрвүүлнэ.",
      params: {
        // [Auto-translated] "A date question's answer or a date string, such as '2026-01-15'."
        value: "Огнооны асуултын хариулт эсвэл '2026-01-15' гэх мэт огнооны мөр."
      }
    },
    getYear: {
      // [Auto-translated] "Obsolete. Use the year() function instead."
      description: "Хуучирсан. Оронд нь year() функцийг ашиглаарай."
    },
    hasValue: {
      // [Auto-translated] "Returns true when the survey data holds the key, even when its value is empty (\"\", null, {} or []), and false when the key is missing."
      description: "Судалгааны өгөгдөл түлхүүрийг агуулж байгаа үед, утга нь хоосон (\"\", null, {} эсвэл []), түлхүүр байхгүй үед үнэн буцаана.",
      params: {
        // [Auto-translated] "A value name or a path, quoted: 'q1', 'panel.q1', 'matrix.row1.col1'"
        name: "Утгын нэр эсвэл зам, ишлэгдсэн: 'q1', 'panel.q1', 'matrix.row1.col1'"
      }
    },
    iif: {
      // [Auto-translated] "Chooses between two values based on a condition."
      description: "Нөхцөлд үндэслэн хоёр утгын аль нэгийг сонгоно.",
      params: {
        // [Auto-translated] "An expression that determines which value to return."
        condition: "Ямар утгыг буцаахыг тодорхойлдог илэрхийлэл.",
        // [Auto-translated] "The result when the condition is truthy."
        valueIfTrue: "Нөхцөл үнэн байх үед үр дүн.",
        // [Auto-translated] "The result when the condition is falsy."
        valueIfFalse: "Нөхцөл худал бол үр дүн."
      }
    },
    isContainerReady: {
      // [Auto-translated] "Returns true if every question in the specified page or panel passes validation."
      description: "Тодорхойлсон хуудас эсвэл самбар дахь бүх асуулт баталгаажуулалтад тэнцвэл true буцаана.",
      params: {
        // [Auto-translated] "The quoted name of the page or panel to validate, such as 'page1'."
        nameOfPanelOrPage: "Баталгаажуулах хуудас эсвэл самбарын ишлэгдсэн нэр, жишээ нь 'page1'."
      }
    },
    isDisplayMode: {
      // [Auto-translated] "Returns true when the survey is in read-only display mode or preview mode."
      description: "Судалгаа зөвхөн унших эсвэл урьдчилан харах горимд байх үед true утгыг буцаана."
    },
    max: {
      // [Auto-translated] "Finds the largest number among individual arguments and array items."
      description: "Тус тусын аргумент болон массив элементүүдийн дунд хамгийн их тоог олно.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to compare."
        values: "Харьцуулах тоонууд эсвэл тоонуудын массив тус тус."
      }
    },
    maxInArray: {
      // [Auto-translated] "Finds the largest number in a data field. Returns that number or a value from another field in the same item."
      description: "Өгөгдлийн талбарт хамгийн том тоог олно. Тухайн зүйл дэх өөр талбараас тэр тоо эсвэл утгыг буцаана.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "Унших зүйлсийн цуглуулга, жишээ нь Multi-Select Matrix, Dynamic Matrix, эсвэл Dynamic Panel-ийн хариулт '{orders}' гэж нэрлэгддэг.",
        // [Auto-translated] "The quoted name of the data field to compare, such as a matrix column or panel question named `'price'`."
        valueField: "Харьцуулах өгөгдлийн талбарын иш татсан нэр, жишээ нь матриц багана эсвэл ''үнэ'' нэртэй панелийн асуулт.",
        // [Auto-translated] "A quoted data field name or a filter expression. If you pass a field name, the result comes from the item with the largest number."
        returnFieldOrFilter: "Ишлэлтэй өгөгдлийн талбарын нэр эсвэл шүүлтүүрийн илэрхийлэл. Хэрэв та талбарын нэр дамжуулбал, үр дүн нь хамгийн их тоотой зүйлээс гарна.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`. Use this parameter when `returnFieldOrFilter` specifies a data field."
        filter: "'{price} > 0' гэх мэт талбарын утгаар нь зүйлсийг сонгодог илэрхийлэл. 'returnFieldOrFilter' өгөгдлийн талбар заахад энэ параметрийг ашиглана уу."
      }
    },
    min: {
      // [Auto-translated] "Finds the smallest number among individual arguments and array items."
      description: "Тус бүрийн аргумент болон массивын элементүүдийн дунд хамгийн бага тоог олно.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to compare."
        values: "Харьцуулах тоонууд эсвэл тоонуудын массив тус тус."
      }
    },
    minInArray: {
      // [Auto-translated] "Finds the smallest number in a data field. Returns that number or a value from another field in the same item."
      description: "Өгөгдлийн талбарт хамгийн бага тоог олно. Тухайн зүйл дэх өөр талбараас тэр тоо эсвэл утгыг буцаана.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "Унших зүйлсийн цуглуулга, жишээ нь Multi-Select Matrix, Dynamic Matrix, эсвэл Dynamic Panel-ийн хариулт '{orders}' гэж нэрлэгддэг.",
        // [Auto-translated] "The quoted name of the data field to compare, such as a matrix column or panel question named `'price'`."
        valueField: "Харьцуулах өгөгдлийн талбарын иш татсан нэр, жишээ нь матриц багана эсвэл ''үнэ'' нэртэй панелийн асуулт.",
        // [Auto-translated] "A quoted data field name or a filter expression. If you pass a field name, the result comes from the item with the smallest number."
        returnFieldOrFilter: "Ишлэлтэй өгөгдлийн талбарын нэр эсвэл шүүлтүүрийн илэрхийлэл. Хэрэв та талбарын нэрийг дамжуулбал, үр дүн нь хамгийн бага тоотой зүйлээс гарна.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`. Use this parameter when `returnFieldOrFilter` specifies a data field."
        filter: "'{price} > 0' гэх мэт талбарын утгаар нь зүйлсийг сонгодог илэрхийлэл. 'returnFieldOrFilter' өгөгдлийн талбар заахад энэ параметрийг ашиглана уу."
      }
    },
    month: {
      // [Auto-translated] "Extracts the month from a date as a number from 1 (January) to 12 (December)."
      description: "Сарыг огнооноос 1 (нэгдүгээр сар)-аас 12 (арванхоёрдугаар сар) хүртэл тоогоор гаргаж авна.",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "Огнооны утга, жишээ нь {startDate}. Хэрэв орхигдсон эсвэл хоосон бол өнөөдрийн огноог ашиглана."
      }
    },
    propertyValue: {
      // [Auto-translated] "Obsolete. Use a property reference such as `{$q1.visible}` instead."
      description: "Хуучирсан. Оронд нь '{$q 1.visible}' гэх мэт шинж чанарын лавлагааг ашиглана.",
      params: {
        // [Auto-translated] "The quoted name of the question, such as 'q1'."
        questionName: "Асуултын иш татсан нэр, жишээ нь 'q1'.",
        // [Auto-translated] "The quoted name of the property to read, such as 'visible'."
        propertyName: "Унших шинж чанарын ишлэгдсэн нэр, жишээ нь 'харагдах'."
      }
    },
    round: {
      // [Auto-translated] "Rounds a number to the nearest value at the specified precision."
      description: "Тоог заасан нарийвчлалтай хамгийн ойрын утгад тойруулна.",
      params: {
        // [Auto-translated] "The number to round."
        num: "Дугуйлах тоо.",
        // [Auto-translated] "Number of decimal places. Defaults to 0 for rounding to a whole number."
        precision: "Аравтын тоо. Бүхэл тоо болгон дугуйруулахад анхдагчаар 0 гэж тохирно."
      }
    },
    substring: {
      // [Auto-translated] "Extracts a portion of text using zero-based character positions."
      description: "Тэг суурилсан тэмдэгтийн байрлалыг ашиглан текстийн хэсгийг гаргаж авна.",
      params: {
        // [Auto-translated] "The text to extract from. Numbers are converted to strings before characters are extracted."
        text: "Гаргаж авах текст. Тэмдэгтүүдийг гаргаж авахын өмнө тоонуудыг мөр болгон хөрвүүлнэ.",
        // [Auto-translated] "Zero-based position of the first character to include."
        start: "Оруулах эхний тэмдэгтийн байрлал тэг дээр суурилсан.",
        // [Auto-translated] "Zero-based position of the first character to leave out. Defaults to the end of the text."
        end: "Эхний үсгийн байрлал тэг дээр суурилсан. Текстийн төгсгөлд анхдагчаар тохируулна."
      }
    },
    sum: {
      // [Auto-translated] "Adds numbers from individual arguments and arrays, including nested arrays."
      description: "Тус тусын аргумент болон массивуудаас, үүнд давхарласан массивуудаас тоо нэмнэ.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to add."
        values: "Нэмэх тоонуудын массив эсвэл тус тусын тоонууд."
      }
    },
    sumInArray: {
      // [Auto-translated] "Adds the numbers from a specified data field in a collection of items."
      description: "Зүйлсийн цуглуулгад тодорхой өгөгдлийн талбараас тоонуудыг нэмнэ.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "Унших зүйлсийн цуглуулга, жишээ нь Multi-Select Matrix, Dynamic Matrix, эсвэл Dynamic Panel-ийн хариулт '{orders}' гэж нэрлэгддэг.",
        // [Auto-translated] "The quoted name of the data field to sum, such as a matrix column or panel question named `'total'`."
        dataFieldName: "Нийлбэрлэх өгөгдлийн талбарын ишлэгдсэн нэр, жишээ нь матриц багана эсвэл ''нийт'' нэртэй самбарын асуулт.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`."
        filter: "'{price} > 0' гэх мэт талбарын утгаар нь зүйлсийг сонгодог илэрхийлэл."
      }
    },
    today: {
      // [Auto-translated] "Returns today's date with the time set to `00:00:00.000`. You can add or subtract days."
      description: "Өнөөдрийн огноог '00:00:00.000' гэж тохируулан буцаана. Та өдрүүдийг нэмэх эсвэл хасах боломжтой.",
      params: {
        // [Auto-translated] "Days to shift from today. Defaults to 0. Use -1 for yesterday."
        daysToAdd: "Өнөөдрөөс шилжих өдрүүд. Анхдагчаар 0 гэж тохирно. Өчигдөрт -1 ашигла."
      }
    },
    trunc: {
      // [Auto-translated] "Discards digits beyond the specified number of decimal places."
      description: "Заасан аравтын тооноос давсан тоог хаяна.",
      params: {
        // [Auto-translated] "The number to truncate."
        num: "Таслах тоо.",
        // [Auto-translated] "Number of decimal places to keep. Defaults to 0 to keep only the integer part."
        precision: "Хадгалах аравтын тоо. Зөвхөн бүхэл тооны хэсгийг хадгалахын тулд анхдагчаар 0 гэж тохирно."
      }
    },
    weekday: {
      // [Auto-translated] "Extracts the day of the week from a date as a number from 0 (Sunday) to 6 (Saturday)."
      description: "Долоо хоногийн өдрийг огнооноос 0 (Ням) -аас 6 (Бямба) хүртэл тоо болгон гаргаж авна.",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "Огнооны утга, жишээ нь {startDate}. Хэрэв орхигдсон эсвэл хоосон бол өнөөдрийн огноог ашиглана."
      }
    },
    year: {
      // [Auto-translated] "Extracts the calendar year from a date."
      description: "Огнооноос хуанлийн жилийг гаргаж авна.",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "Огнооны утга, жишээ нь {startDate}. Хэрэв орхигдсон эсвэл хоосон бол өнөөдрийн огноог ашиглана."
      }
    }
  }
};

setupLocale({ localeCode: "mn", strings: mnStrings });