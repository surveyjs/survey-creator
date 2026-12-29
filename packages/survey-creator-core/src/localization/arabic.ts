import { setupLocale } from "survey-creator-core";

export var arStrings = {
  // survey templates
  survey: {
    // "Duplicate"
    duplicate: "نسخة طبق الأصل"
  },
  // Creator tabs
  tabs: {
    // "Preview"
    preview: "تجربة الإستبيان",
    // "Themes"
    theme: "المواضيع",
    // "Translations"
    translation: "Translation",
    // "Designer"
    designer: "تصميم الإستبيان",
    // [Auto-translated] "JSON Editor"
    json: "محرر JSON",
    // "Logic"
    logic: "منطق الإستبيان"
  },
  // Question types
  qt: {
    // "Default"
    default: "الإفتراضي",
    // "Checkboxes"
    checkbox: "إختيار من متعدد",
    // "Long Text"
    comment: "تعليق",
    // [Auto-translated] "Rich Text"
    richtext: "نص منسق",
    // "Image Picker"
    imagepicker: "إنتقاء الصور",
    // "Ranking"
    ranking: "تصنيف",
    // "Image"
    image: "صورة",
    // "Dropdown"
    dropdown: "قائمة منسدلة",
    // [Auto-translated] "Multi-Select Dropdown"
    tagbox: "قائمة منسدلة متعددة التحديد",
    // "File Upload"
    file: "ملف",
    // "HTML"
    html: "لغة ترميز النصوص HTML",
    // "Single-Select Matrix"
    matrix: "مصفوفة (إختيار واحد)",
    // "Multi-Select Matrix"
    matrixdropdown: "مصفوفة (إختيار متعدد)",
    // "Dynamic Matrix"
    matrixdynamic: "مصفوفة (صفوف ديناميكية)",
    // "Multiple Textboxes"
    multipletext: "مدخل متعدد",
    // "Panel"
    panel: "لوحة",
    // "Dynamic Panel"
    paneldynamic: "لوحة ديناميكية",
    // "Radio Button Group"
    radiogroup: "إختيار فردي",
    // "Rating Scale"
    rating: "تقييم",
    // [Auto-translated] "Slider"
    slider: "شريط التمرير",
    // "Single-Line Input"
    text: "مٌدخل فردي",
    // "Yes/No (Boolean)"
    boolean: "قيمة منطقية",
    // "Expression (read-only)"
    expression: "عملية حسابية (للقرائة فقط)",
    // "Signature"
    signaturepad: "لوحة توقيع",
    // [Auto-translated] "Filter"
    filter: "فلتر",
    // "Button Group"
    buttongroup: "Button group"
  },
  toolboxCategories: {
    // "General"
    general: "قائمة العام",
    // "Choice Questions"
    choice: "أسئلة الاختيار",
    // "Text Input Questions"
    text: "أسئلة إدخال النص",
    // "Containers"
    containers: "حاويات",
    // "Matrix Questions"
    matrix: "أسئلة المصفوفة",
    // "Misc"
    misc: "متفرقات"
  },
  // Strings in SurveyJS Creator
  ed: {
    // "Default ({0})"
    defaultLocale: "إفتراضي ({0})",
    // "Settings"
    settings: "Survey Settings",
    // "Open settings"
    settingsTooltip: "Open survey settings",
    // [Auto-translated] "Survey Settings"
    surveySettings: "إعدادات الاستطلاع",
    // [Auto-translated] "Survey settings"
    surveySettingsTooltip: "إعدادات الاستطلاع",
    // [Auto-translated] "Theme Settings"
    themeSettings: "إعدادات النسق",
    // [Auto-translated] "Theme settings"
    themeSettingsTooltip: "إعدادات السمة",
    // [Auto-translated] "Creator Settings"
    creatorSettingTitle: "إعدادات منشئي المحتوى",
    // "Show Panel"
    showPanel: "إظهار اللوحة",
    // "Hide Panel"
    hidePanel: "إخفاء اللوحة",
    // [Auto-translated] "Select previous"
    prevSelected: "اختر سابقا",
    // [Auto-translated] "Select next"
    nextSelected: "اختر التالي",
    // [Auto-translated] "Focus previous"
    prevFocus: "التركيز السابق",
    // [Auto-translated] "Focus next"
    nextFocus: "التركيز التالي",
    // "Survey"
    surveyTypeName: "الإستبيان",
    // "Page"
    pageTypeName: "الصفحة",
    // "page"
    newPageName: "الصفحة",
    // "question"
    newQuestionName: "السؤال",
    // "panel"
    newPanelName: "اللوحة",
    // "Preview Survey Again"
    testSurveyAgain: "Test Survey Again",
    // "You had to navigate to"
    navigateToMsg: "You had to navigate to:",
    // [Auto-translated] "Save Survey"
    saveSurvey: "حفظ المسح",
    // [Auto-translated] "Save Survey"
    saveSurveyTooltip: "حفظ المسح",
    // [Auto-translated] "Save Theme"
    saveTheme: "حفظ السمة",
    // [Auto-translated] "Save Theme"
    saveThemeTooltip: "حفظ السمة",
    // [Auto-translated] "Hide errors"
    jsonHideErrors: "إخفاء الأخطاء",
    // [Auto-translated] "Show errors"
    jsonShowErrors: "أخطاء العرض",
    // [Auto-translated] "Fix error"
    jsonFixError: "خطأ في الإصلاح",
    // [Auto-translated] "The survey JSON must be an object."
    jsonRootNotObject: "يجب أن يكون JSON الخاص بالمسح كائنا.",
    // [Auto-translated] "Undo"
    undo: "التراجع",
    // [Auto-translated] "Redo"
    redo: "إعادة الترتيب",
    // [Auto-translated] "Expand"
    expandTooltip: "ستوسع",
    // [Auto-translated] "Collapse"
    collapseTooltip: "تقوض",
    // "Expand All"
    expandAllTooltip: "توسيع الكل",
    // "Collapse All"
    collapseAllTooltip: "طي الكل",
    // [Auto-translated] "Zoom In"
    zoomInTooltip: "تكبير",
    // [Auto-translated] "Zoom to 100%"
    zoom100Tooltip: "تكبير إلى 100٪",
    // [Auto-translated] "Zoom Out"
    zoomOutTooltip: "التصغير",
    // [Auto-translated] "Lock expand/collapse state for questions"
    lockQuestionsTooltip: "تأمين حالة التوسيع/الطي للأسئلة",
    // [Auto-translated] "Show more"
    showMoreChoices: "استعراض المزيد",
    // [Auto-translated] "Show less"
    showLessChoices: "عرض أقل",
    // [Auto-translated] "Unknown function: \"{0}\"."
    expressionUnknownFunction: "وظيفة غير معروفة: \"{0}\".",
    // [Auto-translated] "Unknown functions: \"{0}\"."
    expressionUnknownFunctions: "وظائف غير معروفة: \"{0}\".",
    // [Auto-translated] "Unknown variable: \"{0}\"."
    expressionUnknownVariable: "متغير غير معروف: \"{0}\".",
    // [Auto-translated] "Unknown variables: \"{0}\"."
    expressionUnknownVariables: "المتغيرات غير المعروفة: \"{0}\".",
    // [Auto-translated] "Syntax error."
    expressionSyntaxError: "خطأ في النحو.",
    // [Auto-translated] "Semantic error."
    expressionSemanticsError: "خطأ دلالي.",
    // [Auto-translated] "Did you mean {0}?"
    expressionDidYouMean: "هل كنت تقصد {0}؟",
    // [Auto-translated] "Insert question or variable"
    expressionInsertVariable: "إدراج سؤال أو متغير",
    // [Auto-translated] "Insert function"
    expressionInsertFunction: "وظيفة الإدراج",
    // [Auto-translated] "Type to search..."
    expressionPickerSearchPlaceholder: "اكتب للبحث...",
    // [Auto-translated] "Suggestions"
    expressionSuggestions: "اقتراحات",
    // [Auto-translated] "Returns: {0}"
    expressionFunctionReturns: "الإرجاع: {0}", // {0} the function's return type
    // [Auto-translated] "Show details"
    expressionShowDetails: "عرض التفاصيل",
    // [Auto-translated] "Hide details"
    expressionHideDetails: "إخفاء التفاصيل",
    // [Auto-translated] "Toolbox"
    toolbox: "صندوق الأدوات",
    // [Auto-translated] "Search"
    toolboxSearch: "بحث",
    // [Auto-translated] "Type to search..."
    toolboxFilteredTextPlaceholder: "اكتب للبحث...",
    // [Auto-translated] "No results found"
    toolboxNoResultsFound: "لم يتم العثور على نتائج",
    // [Auto-translated] "No properties to display"
    propertyGridEmptySurveyText: "لا توجد خصائص للعرض",
    // [Auto-translated] "Type to search..."
    propertyGridFilteredTextPlaceholder: "اكتب للبحث...",
    // [Auto-translated] "No results found"
    propertyGridNoResultsFound: "لم يتم العثور على نتائج",
    // [Auto-translated] "Start configuring your form"
    propertyGridPlaceholderTitle: "بدء تكوين النموذج الخاص بك",
    // [Auto-translated] "Click any category icon to explore survey settings. Additional settings will become available once you add a survey element to the design surface."
    propertyGridPlaceholderDescription: "انقر فوق أي رمز فئة لاستكشاف إعدادات الاستطلاع. ستتوفر إعدادات إضافية بمجرد إضافة عنصر استطلاع إلى سطح التصميم.",
    // [Auto-translated] "Survey Results "
    surveyResults: "نتائج الاستطلاع ",
    // [Auto-translated] "As Table"
    surveyResultsTable: "كطاولة",
    // [Auto-translated] "As JSON"
    surveyResultsJson: "ك JSON",
    // [Auto-translated] "Question Title"
    resultsTitle: "عنوان السؤال",
    // [Auto-translated] "Question Name"
    resultsName: "اسم السؤال",
    // [Auto-translated] "Answer Value"
    resultsValue: "قيمة الإجابة",
    // [Auto-translated] "Display Value"
    resultsDisplayValue: "قيمة العرض",
    // "Modified"
    modified: "هناك تعديل جديد",
    // "Saving"
    saving: "يتم الآن حفظ التغييرات",
    // "Saved"
    saved: "تم الحفظ",
    // [Auto-translated] "Error! Editor content is not saved."
    saveError: "خطأ! محتوى المحرر لا يتم حفظه.",
    // [Auto-translated] "Theme Settings"
    themePropertyGridTitle: "إعدادات النسق",
    // [Auto-translated] "Add Language"
    addLanguageTooltip: "إضافة لغة",
    // [Auto-translated] "Languages"
    translationLanguages: "اللغات",
    // [Auto-translated] "Are you certain you wish to delete all strings for this language?"
    translationDeleteLanguage: "هل أنت متأكد من أنك ترغب في حذف جميع السلاسل لهذه اللغة؟",
    // [Auto-translated] "Select language to translate"
    translationAddLanguage: "اختر اللغة للترجمة",
    // "All Strings"
    translationShowAllStrings: "Show all strings",
    // [Auto-translated] "Used Strings Only"
    translationShowUsedStringsOnly: "سلاسل مستعملة فقط",
    // [Auto-translated] "Used Strings"
    translationUsedStrings: "الأوتار المستخدمة",
    // [Auto-translated] "Strings to show"
    translationStringsFilter: "سلاسل للعرض",
    // "All Pages"
    translationShowAllPages: "Show all pages",
    // "No strings to translate. Please change the filter."
    translationNoStrings: "No strings to translate. Please, change the filter.",
    // [Auto-translated] "Export to CSV"
    translationExportToSCVButton: "التصدير إلى CSV",
    // [Auto-translated] "Import from CSV"
    translationImportFromSCVButton: "استيراد من CSV",
    // [Auto-translated] "Auto-translate All"
    translateUsigAI: "ترجمة تلقائية للكل",
    // [Auto-translated] "Translate from: "
    translateUsigAIFrom: "ترجمة من: ",
    // [Auto-translated] "Translate remaining strings"
    translateRemainingStrings: "ترجمة السلاسل المتبقية",
    // [Auto-translated] "Untranslated strings"
    translationDialogTitle: "النصوص غير المترجمة",
    // [Auto-translated] "Merge {0} with default locale"
    translationMergeLocaleWithDefault: "دمج {0} مع الموقع الافتراضي",
    // [Auto-translated] "Translation..."
    translationPlaceHolder: "الترجمة...",
    // [Auto-translated] "Source: "
    translationSource: "مصدر: ",
    // [Auto-translated] "Target: "
    translationTarget: "هدف: ",
    // [Auto-translated] "Element"
    translationColumnElement: "عنصر",
    // [Auto-translated] "String"
    translationColumnString: "السلسلة الوترية",
    // [Auto-translated] "Source language"
    translationSourceLanguage: "لغة المصدر",
    // [Auto-translated] "Target language"
    translationTargetLanguage: "اللغة المستهدفة",
    // [Auto-translated] "{0} of {1} strings translated"
    translationProgress: "{0} {1} الوترية المترجمة",
    // [Auto-translated] "Are you certain you wish to delete all translated strings for the selected language?"
    translationClearProgress: "هل أنت متأكد أنك ترغب في حذف جميع السلاسل المترجمة للغة المحددة؟",
    // [Auto-translated] "Form"
    translationSideBySideViewForm: "الشكل",
    // [Auto-translated] "Grid"
    translationSideBySideViewGrid: "الشبكة",
    // [Auto-translated] "View"
    translationView: "عرض",
    // [Auto-translated] "Translate Manually"
    translationTranslateManually: "الترجمة يدويا",
    // [Auto-translated] "Clear All"
    translationClearAll: "مسح الكل",
    // [Auto-translated] "Clear all translations for {0}?"
    translationClearAllTitle: "هل يمكنني إلغاء جميع الترجمات {0}؟",
    // [Auto-translated] "You can restore these translations with Undo."
    translationClearAllMessage: "يمكنك استعادة هذه الترجمات باستخدام «التراجع».",
    // [Auto-translated] "Actions"
    translationActions: "الإجراءات",
    // [Auto-translated] "Download as CSV"
    translationDownloadCSV: "تحميل كملف CSV",
    // [Auto-translated] "Translate strings"
    translateStrings: "ترجمة السلاسل النصية",
    // [Auto-translated] "Survey Strings"
    translationSurveyStrings: "سلاسل المسح",
    // [Auto-translated] "No strings to translate"
    translationStateNothingToTranslate: "لا توجد شرائط للترجمة",
    // [Auto-translated] "All strings are translated"
    translationStateAllTranslated: "جميع السلاسل النصية مترجمة",
    // [Auto-translated] "{0} strings are not translated"
    translationStateUntranslated: "{0} السلاسل النصية لا تترجم",
    // [Auto-translated] "YouTube links are not supported."
    translationYouTubeNotSupported: "روابط يوتيوب غير مدعومة.",
    // [Auto-translated] "Export"
    themeExportButton: "تصدير",
    // [Auto-translated] "Import"
    themeImportButton: "استورد",
    // [Auto-translated] "Export"
    surveyJsonExportButton: "تصدير",
    // [Auto-translated] "Import"
    surveyJsonImportButton: "استورد",
    // [Auto-translated] "Copy to clipboard"
    surveyJsonCopyButton: "نسخ إلى الحافظة",
    // [Auto-translated] "Format JSON"
    surveyJsonFormatButton: "صيغة JSON",
    // [Auto-translated] "Reset theme settings to default"
    themeResetButton: "إعادة تعيين إعدادات النسق إلى الوضع الافتراضي",
    // [Auto-translated] "Do you really want to reset the theme? All your customizations will be lost."
    themeResetConfirmation: "هل تريد حقا إعادة تعيين السمة؟ ستفقد جميع تخصيصاتك.",
    // [Auto-translated] "Yes, reset the theme"
    themeResetConfirmationOk: "نعم ، إعادة تعيين السمة",
    // [Auto-translated] "Add Question"
    addNewQuestion: "إضافة سؤال",
    // [Auto-translated] "Select question type"
    selectQuestionType: "اختر نوع السؤال",
    // [Auto-translated] "Select page..."
    selectPage: "اختر صفحة...",
    // [Auto-translated] "Choices are copied from"
    carryForwardChoicesCopied: "يتم نسخ الاختيارات من",
    // [Auto-translated] "Choices are loaded from a web service."
    choicesLoadedFromWebText: "يتم تحميل الاختيارات من خدمة ويب.",
    // [Auto-translated] "Go to settings"
    choicesLoadedFromWebLinkText: "انتقل إلى الإعدادات",
    // [Auto-translated] "Preview of loaded choice options"
    choicesLoadedFromWebPreviewTitle: "معاينة خيارات الاختيار المحملة",
    // [Auto-translated] "Edit expression"
    expressionBannerLinkText: "تعبير تعديل",
    // "HTML content will be here."
    htmlPlaceHolder: "محتوى HTML سيكون هنا",
    // "Drop a question from the toolbox here."
    panelPlaceHolder: "قم بإسقاط السؤال من صندوق الأدوات إلى هنا",
    // [Auto-translated] "The survey is empty. Drag an element from the toolbox or click the button below."
    surveyPlaceHolder: "الاستطلاع فارغ. اسحب عنصرا من صندوق الأدوات أو انقر فوق الزر أدناه.",
    // [Auto-translated] "The page is empty. Drag an element from the toolbox or click the button below."
    pagePlaceHolder: "الصفحة فارغة. اسحب عنصرا من صندوق الأدوات أو انقر فوق الزر أدناه.",
    // [Auto-translated] "Drag and drop an image here or click the button below and choose an image to upload"
    imagePlaceHolder: "قم بسحب وإسقاط صورة هنا أو انقر فوق الزر أدناه واختر صورة لتحميلها",
    // "Click the \"Add Question\" button below to start creating your form."
    surveyPlaceHolderMobile: "انقر فوق الزر \"إضافة سؤال\" أدناه لبدء إنشاء النموذج الخاص بك.",
    // [Auto-translated] "Your form is empty"
    surveyPlaceholderTitle: "النموذج فارغ",
    // [Auto-translated] "Your form is empty"
    surveyPlaceholderTitleMobile: "النموذج فارغ",
    // [Auto-translated] "Drag an element from the toolbox or click the button below."
    surveyPlaceholderDescription: "اسحب عنصرا من صندوق الأدوات أو انقر فوق الزر أدناه.",
    // [Auto-translated] "Drag an element from the toolbox or click the button below."
    surveyPlaceholderDescriptionMobile: "اسحب عنصرا من صندوق الأدوات أو انقر فوق الزر أدناه.",
    // [Auto-translated] "No preview"
    previewPlaceholderTitle: "لا معاينة",
    // [Auto-translated] "No preview"
    previewPlaceholderTitleMobile: "لا معاينة",
    // [Auto-translated] "The survey doesn't contain any visible elements."
    previewPlaceholderDescription: "لا يحتوي الاستطلاع على أي عناصر مرئية.",
    // [Auto-translated] "The survey doesn't contain any visible elements."
    previewPlaceholderDescriptionMobile: "لا يحتوي الاستطلاع على أي عناصر مرئية.",
    // [Auto-translated] "No strings to translate"
    translationsPlaceholderTitle: "لا توجد سلاسل للترجمة",
    // [Auto-translated] "No strings to translate"
    translationsPlaceholderTitleMobile: "لا توجد سلاسل للترجمة",
    // [Auto-translated] "Add elements to your form or change the strings filter in the toolbar."
    translationsPlaceholderDescription: "أضف عناصر إلى النموذج أو قم بتغيير عامل تصفية السلاسل في شريط الأدوات.",
    // [Auto-translated] "Add elements to your form or change the strings filter in the toolbar."
    translationsPlaceholderDescriptionMobile: "أضف عناصر إلى النموذج أو قم بتغيير عامل تصفية السلاسل في شريط الأدوات.",
    // "Click the \"Add Question\" button below to add a new element to the page."
    pagePlaceHolderMobile: "انقر فوق الزر \"إضافة سؤال\" أدناه لإضافة عنصر جديد إلى الصفحة.",
    // "Click the \"Add Question\" button below to add a new element to the panel."
    panelPlaceHolderMobile: "انقر فوق الزر \"إضافة سؤال\" أدناه لإضافة عنصر جديد إلى اللوحة.",
    // [Auto-translated] "Click the button below and choose an image to upload"
    imagePlaceHolderMobile: "انقر فوق الزر أدناه واختر صورة لتحميلها",
    // [Auto-translated] "Choose Image"
    imageChooseImage: "اختر صورة",
    // [Auto-translated] "Add {0}"
    addNewTypeQuestion: "أضف {0}", // {0} is localizable question type
    // "[LOGO]"
    chooseLogoPlaceholder: "[الشعار]",
    // [Auto-translated] "Upload logo"
    chooseLogoAriaLabel: "رفع الشعار",
    // [Auto-translated] "Item "
    choices_Item: "بند ",
    // [Auto-translated] "Select a file"
    selectFile: "حدد ملفا",
    // [Auto-translated] "Remove the file"
    removeFile: "إزالة الملف",
    lg: {
      // [Auto-translated] "Add New Rule"
      addNewItem: "إضافة قاعدة جديدة",
      // "Create a rule to customize the flow of the survey."
      empty_tab: "قم بإنشاء إرتباط لتخصيص تدفق الإستبيان",
      // [Auto-translated] "No logical rules"
      logicPlaceholderTitle: "لا توجد قواعد منطقية",
      // [Auto-translated] "No logical rules"
      logicPlaceholderTitleMobile: "لا توجد قواعد منطقية",
      // [Auto-translated] "Create a rule to customize the flow of the survey."
      logicPlaceholderDescription: "إنشاء قاعدة لتخصيص تدفق الاستطلاع.",
      // [Auto-translated] "Create a rule to customize the flow of the survey."
      logicPlaceholderDescriptionMobile: "إنشاء قاعدة لتخصيص تدفق الاستطلاع.",
      // "Show/hide page"
      page_visibilityName: "إظهار (إخفاء) صفحة",
      // [Auto-translated] "Enable/disable page"
      page_enableName: "تمكين/تعطيل الصفحة",
      // [Auto-translated] "Make page required"
      page_requireName: "اجعل الصفحة مطلوبة",
      // "Show/hide panel"
      panel_visibilityName: "إظهار (إخفاء) لوحة",
      // "Enable/disable panel"
      panel_enableName: "تفعيل (تعطيل) لوحة",
      // [Auto-translated] "Make panel required"
      panel_requireName: "اجعل اللوحة مطلوبة",
      // "Show/hide question"
      question_visibilityName: "إظهار (إخفاء) سؤال",
      // "Enable/disable question"
      question_enableName: "تفعيل (تعطيل) سؤال",
      // "Make question required"
      question_requireName: "جعل السؤال إلزامي",
      // [Auto-translated] "Reset question value"
      question_resetValueName: "إعادة تعيين قيمة السؤال",
      // [Auto-translated] "Set question value"
      question_setValueName: "تعيين قيمة السؤال",
      // [Auto-translated] "Show/hide column"
      column_visibilityName: "إظهار/إخفاء العمود",
      // [Auto-translated] "Enable/disable column"
      column_enableName: "تمكين/تعطيل العمود",
      // [Auto-translated] "Make column required"
      column_requireName: "جعل العمود مطلوبا",
      // [Auto-translated] "Reset column value"
      column_resetValueName: "إعادة تعيين قيمة العمود",
      // [Auto-translated] "Set column value"
      column_setValueName: "تعيين قيمة العمود",
      // "Complete survey"
      trigger_completeName: "أنهي الإستبيان",
      // "Set answer"
      trigger_setvalueName: "تحديد قيمة السؤال",
      // "Copy answer"
      trigger_copyvalueName: "نسخ قيمة السؤال",
      // "Skip to question"
      trigger_skipName: "التخطي إلى السؤال",
      // "Run expression"
      trigger_runExpressionName: "تشغيل تعبير رياضي مخصص",
      // "Set \"Thank You\" page markup"
      completedHtmlOnConditionName: "نص رسالة شكر مخصصة",
      // "Make the page visible when the logical expression evaluates to true. Otherwise, keep the page invisible."
      page_visibilityDescription: "Make the page visible when the logic expression returns true. Otherwise keep it invisible.",
      // "Make the page visible when the logical expression evaluates to true. Otherwise, keep the panel invisible."
      panel_visibilityDescription: "Make the panel visible when the logic expression returns true. Otherwise keep it invisible.",
      // "Make the panel and all elements inside it enabled when the logical expression evaluates to true. Otherwise, keep them disabled."
      panel_enableDescription: "Make the panel, and all elements inside it, enable when the logic expression returns true. Otherwise keep them disabled.",
      // "Make the question visible when the logical expression evaluates to true. Otherwise, keep the question invisible."
      question_visibilityDescription: "Make the question visible when the logic expression returns true. Otherwise keep it invisible.",
      // "Make the question enabled when the logical expression evaluates to true. Otherwise, keep the question disabled."
      question_enableDescription: "Make the question enable when the logic expression returns true. Otherwise keep it disabled.",
      // "Question becomes required when the logical expression evaluates to true."
      question_requireDescription: "Question becomes required when the logic expression returns true.",
      // "When the logical expression evaluates to true, the survey ends, and the respondent sees the \"Thank you\" page."
      trigger_completeDescription: "When the logic expression returns true then the survey becomes completed and an end-user see the 'Thank you page'.",
      // "When question values used in the logical expression are changed, and the expression evaluates to true, the specified value is assigned to the selected question."
      trigger_setvalueDescription: "When question values, that are used in the logic expression, are changed and the logic expression returns true, then the value is set to the selected question.",
      // "When question values used in the logical expression are changed, and the expression evaluates to true, the value of the selected question is copied to another question."
      trigger_copyvalueDescription: "When question values, that are used in the logic expression, are changed and the logic expression returns true, then the value of one selected question is copied to another selected question.",
      // "When the logical expression evaluates to true, the survey focuses/jumps to the selected question."
      trigger_skipDescription: "When the logic expression returns true then the survey skip to / focus the selected question.",
      // "When the logical expression evaluates to true, the survey evaluates another expression. Optionally, the result of the latter expression can be assigned as a value to the selected question"
      trigger_runExpressionDescription: "When the logic expression returns true, then the custom expression is performed. You may optionally set this expression result into the selected question",
      // "If the logical expression evaluates to true, the \"Thank You\" page displays the specified content."
      completedHtmlOnConditionDescription: "If the logic expression returns true, then the default text for the 'Thank you page' is changed to the given one.",
      // "New rule"
      itemEmptyExpressionText: "الإرتباط الجديد لم يحدد",
      // "make page {0} visible"
      page_visibilityText: "جعل الصفحة {0} مرئية", // {0} page name
      // "make panel {0} visible"
      panel_visibilityText: "جعل اللوحة {0} مرئية", // {0} panel name
      // "make panel {0} enable"
      panel_enableText: "جعل اللوحة {0} مفعلة", // {0} panel name
      // "make question {0} visible"
      question_visibilityText: "جعل السؤال {0} مرئي", // {0} question name
      // "make question {0} enable"
      question_enableText: "جعل السؤال {0} مفعل", // {0} question name
      // "make question {0} required"
      question_requireText: "جعل السؤال {0} إلزامي", // {0} question name
      // [Auto-translated] "reset value for question: {0}"
      question_resetValueText: "إعادة تعيين قيمة السؤال: {0}", // {0} question name.
      // [Auto-translated] "assign value: {1} to question: {0}"
      question_setValueText: "تعيين قيمة: {1} السؤال: {0}", // {0} question name and {1} setValueExpression
      // [Auto-translated] "make column {0} of question {1} visible"
      column_visibilityText: "جعل العمود {0} السؤال {1} مرئيا", // {0} column name, {1} question name
      // [Auto-translated] "make column {0} of question {1} enable"
      column_enableText: "تمكين {0} عمود السؤال {1}", // {0} column name, {1} question name
      // [Auto-translated] "make column {0} of question {1} required"
      column_requireText: "جعل العمود {0} السؤال {1} مطلوبا", // {0} column name, {1} question name
      // [Auto-translated] "reset cell value for column: {0}"
      column_resetValueText: "إعادة تعيين قيمة الخلية للعمود: {0}", // {0} column name
      // [Auto-translated] "assign cell value: {1} to column: {0}"
      column_setValueText: "تعيين قيمة الخلية: {1} إلى العمود: {0}", // {0} column name and {1} setValueExpression
      // [Auto-translated] "An expression whose result will be assigned to the target question."
      setValueExpressionPlaceholder: "تعبير سيتم تعيين نتيجته للسؤال الهدف.",
      // [Auto-translated] "Enter a value..."
      calculatedValuePlaceholder: "أدخل قيمة...",
      // "survey becomes completed"
      trigger_completeText: "الإستبيان سيصبح مكتمل",
      // "set into question: {0} value {1}"
      trigger_setvalueText: "تثبيت إلى السؤال: {0} القيمة {1}", // {0} question name, {1} setValue
      // [Auto-translated] "clear question value: {0}"
      trigger_setvalueEmptyText: "قيمة سؤال واضحة: {0}", // {0} question name
      // "copy into question: {0} value from question {1}"
      trigger_copyvalueText: "النسخ إلى السؤال: {0} القيمة القادمة من السؤال {1}", // {0} and {1} question names
      // "survey skip to the question {0}"
      trigger_skipText: "التخطي إلى السؤال {0}", // {0} question name
      // "run expression: '{0}'"
      trigger_runExpressionText1: "شغل التعبير الرياضي '{0}'", // {0} the expression
      // " and set its result into question: {0}"
      trigger_runExpressionText2: " وثبت نتيجتها إلى السؤال {0}", // {0} question name
      // "show custom text for the \"Thank You\" page."
      completedHtmlOnConditionText: "عرض نص رسال 'صفحة شكر' مخصصة",
      // "All Questions"
      showAllQuestions: "عرض كل الأسئلة",
      // "All Action Types"
      showAllActionTypes: "عرض كل أنواع الإجراءات",
      // [Auto-translated] "Condition(s)"
      conditions: "الحالة أو الحالات",
      // [Auto-translated] "Action(s)"
      actions: "الفعل أو الأفعال",
      // "Define action(s)"
      actionsEditorTitle: "تعريف إجراء (إجراءات)",
      // "Delete Action"
      deleteAction: "حذف الإجراء",
      // "Add Action"
      addNewAction: "إضافة إجراء جديد",
      // "Select action..."
      selectedActionCaption: "حدد الإجراء لأضافته",
      // "The logic expression is empty or invalid. Please correct it."
      expressionInvalid: "التعبير المنطقي الرياضي فارغ أو غير صحيح، يرجى تصحيحه",
      // "Please fix issues in your action(s)."
      actionInvalid: "الرجاء، إصلاح الأخطاء في الإجراء التابع لك",
      // [Auto-translated] "Logical rules are incomplete"
      uncompletedRule_title: "القواعد المنطقية غير مكتملة",
      // [Auto-translated] "You have not completed some of the logical rules. If you leave the tab now, the changes will be lost. Do you still want to leave the tab without completing the changes?"
      uncompletedRule_text: "لم تكمل بعض القواعد المنطقية. إذا تركت علامة التبويب الآن ، فستفقد التغييرات. هل ما زلت تريد مغادرة علامة التبويب دون إكمال التغييرات؟",
      // [Auto-translated] "Yes"
      uncompletedRule_apply: "نعم",
      // [Auto-translated] "No, I want to complete the rules"
      uncompletedRule_cancel: "لا، أريد إكمال القواعد"
    }
  },
  // Host application variables
  vp: {
    // [Auto-translated] "Variable preset"
    selectorTitle: "إعداد المتغيرات",
    // [Auto-translated] "None"
    noPreset: "لا شيء",
    // [Auto-translated] "View variable values"
    view: "عرض قيم المتغيرات",
    // [Auto-translated] "Variable values"
    viewTitle: "قيم المتغيرات",
    // [Auto-translated] "Manage presets"
    edit: "إدارة الإعدادات المسبقة",
    // [Auto-translated] "Variable Presets"
    editorTitle: "الإعدادات المسبقة للمتغيرات",
    // [Auto-translated] "Preset"
    presetName: "إعداد مسبق",
    // [Auto-translated] "Description"
    presetDescription: "الوصف",
    // [Auto-translated] "Add preset"
    addPreset: "إضافة إعداد مسبق",
    // [Auto-translated] "New preset"
    newPresetName: "إعداد جديد",
    // [Auto-translated] "Delete preset"
    deletePreset: "حذف الإعدادات المسبقة",
    // [Auto-translated] "Back"
    back: "العودة",
    // [Auto-translated] "A preset with this name already exists"
    presetNameIsNotUnique: "يوجد بالفعل إعداد مسبق يحمل هذا الاسم",
    // [Auto-translated] "Enter a preset name"
    presetNameIsEmpty: "أدخل اسما محددا مسبقا",
    // [Auto-translated] "Preset"
    listNameColumn: "إعداد مسبق",
    // [Auto-translated] "Description"
    listDescriptionColumn: "الوصف"
  },
  // AI assistant for expressions and conditions
  aiex: {
    // [Auto-translated] "Expression Assistant"
    title: "مساعد التعبير",
    // [Auto-translated] "Write with AI"
    actionTitle: "اكتب بالذكاء الاصطناعي",
    // [Auto-translated] "Describe what the expression should do"
    promptTitle: "صف ما يجب أن يفعله التعبير",
    // [Auto-translated] "For example: show this question when the respondent is 18 or older"
    promptPlaceholder: "على سبيل المثال: عرض هذا السؤال عندما يكون المدعى عليه في الثامنة عشرة أو أكثر",
    // [Auto-translated] "Describe the condition in words"
    promptLineTitle: "وصف الحالة بالكلمات",
    // [Auto-translated] "Generate"
    generate: "توليد",
    // [Auto-translated] "Refine"
    refine: "التنقية",
    // [Auto-translated] "Explain"
    explain: "اشرح",
    // [Auto-translated] "Stop"
    stop: "توقف",
    // [Auto-translated] "Accept"
    accept: "قبول",
    // [Auto-translated] "Reject"
    reject: "رفض",
    // [Auto-translated] "Apply fix: {0}"
    applyFix: "تطبيق الإصلاح: {0}",
    // [Auto-translated] "Current expression"
    currentExpression: "التعبير الحالي",
    // [Auto-translated] "Suggested expression"
    newExpression: "تعبير مقترح",
    // [Auto-translated] "Reads as"
    readsAs: "تقرأ ك",
    // [Auto-translated] "The assistant's explanation"
    explanation: "شرح المساعد",
    // [Auto-translated] "Check results"
    findings: "تحقق من النتائج",
    // [Auto-translated] "Error"
    severityError: "خطأ",
    // [Auto-translated] "Warning"
    severityWarning: "تحذير",
    // [Auto-translated] "Info"
    severityInfo: "معلومات",
    // [Auto-translated] "in \"{0}\""
    inAction: "في \"{0}\"",
    // [Auto-translated] "Describe the expression and select Generate."
    statusReady: "صف التعبير واختر التوليد.",
    // [Auto-translated] "Waiting for the assistant..."
    statusLoading: "ينتظر المساعد...",
    // [Auto-translated] "The request was cancelled."
    statusCancelled: "تم إلغاء الطلب.",
    // [Auto-translated] "The assistant reported: {0}"
    statusError: "أبلغ المساعد: {0}",
    // [Auto-translated] "The assistant did not suggest an expression."
    statusEmpty: "لم يقترح المساعد تعبيرا.",
    // [Auto-translated] "Review the suggested expression."
    statusReview: "راجع التعبير المقترح.",
    // [Auto-translated] "The assistant explained the current expression."
    statusExplained: "شرح المساعد التعبير الحالي.",
    // [Auto-translated] "The suggested expression has errors and cannot be accepted."
    blockedByErrors: "التعبير المقترح يحتوي على أخطاء ولا يمكن قبوله.",
    // [Auto-translated] "The suggested expression could not be checked for every place it is written to, so it cannot be accepted."
    notChecked: "لا يمكن التحقق من التعبير المقترح في كل مكان يكتب فيه، لذا لا يمكن قبوله.",
    // [Auto-translated] "Add an action to the rule before asking the assistant."
    noActions: "أضف إجراء إلى القاعدة قبل أن تسأل المساعد.",
    // [Auto-translated] "The first suggestion had errors and was corrected automatically."
    fixedAutomatically: "الاقتراح الأول كان فيه أخطاء وتم تصحيحه تلقائيا."
  },
  // Property Editors
  pe: {
    panel: {
      // [Auto-translated] "Panel name"
      name: "اسم اللوحة",
      // [Auto-translated] "Panel title"
      title: "عنوان اللوحة",
      // [Auto-translated] "Panel description"
      description: "وصف اللوحة",
      // [Auto-translated] "Make the panel visible if"
      visibleIf: "اجعل اللوحة مرئية إذا",
      // [Auto-translated] "Make the panel required if"
      requiredIf: "اجعل اللوحة مطلوبة إذا",
      // [Auto-translated] "Question order within the panel"
      questionOrder: "ترتيب الأسئلة داخل اللوحة",
      // [Auto-translated] "Move the panel to page"
      page: "نقل اللوحة إلى الصفحة",
      // [Auto-translated] "Display the panel on a new line"
      startWithNewLine: "عرض اللوحة على سطر جديد",
      // [Auto-translated] "Panel collapse state"
      state: "حالة طي اللوحة",
      // [Auto-translated] "Inline panel width"
      width: "عرض اللوحة المضمنة",
      // [Auto-translated] "Minimum panel width"
      minWidth: "الحد الأدنى لعرض اللوحة",
      // [Auto-translated] "Maximum panel width"
      maxWidth: "الحد الأقصى لعرض اللوحة",
      // [Auto-translated] "Number this panel"
      showNumber: "رقم هذه اللوحة"
    },
    panellayoutcolumn: {
      // [Auto-translated] "Effective width, %"
      effectiveWidth: "العرض الفعال ،٪",
      // [Auto-translated] "Question title width, px"
      questionTitleWidth: "عرض عنوان السؤال، بكسل"
    },
    paneldynamic: {
      // [Auto-translated] "Panel name"
      name: "اسم اللوحة",
      // [Auto-translated] "Panel title"
      title: "عنوان اللوحة",
      // [Auto-translated] "Panel description"
      description: "وصف اللوحة",
      // [Auto-translated] "Entry display mode"
      displayMode: "وضع عرض الدخول",
      // [Auto-translated] "Make the panel visible if"
      visibleIf: "اجعل اللوحة مرئية إذا",
      // [Auto-translated] "Make the panel required if"
      requiredIf: "اجعل اللوحة مطلوبة إذا",
      // [Auto-translated] "Move the panel to page"
      page: "نقل اللوحة إلى الصفحة",
      // [Auto-translated] "Display the panel on a new line"
      startWithNewLine: "عرض اللوحة على سطر جديد",
      // [Auto-translated] "Panel collapse state"
      state: "حالة انهيار اللوحة",
      // [Auto-translated] "Inline panel width"
      width: "عرض اللوحة المضمنة",
      // [Auto-translated] "Minimum panel width"
      minWidth: "الحد الأدنى لعرض اللوحة",
      // [Auto-translated] "Maximum panel width"
      maxWidth: "الحد الأقصى لعرض اللوحة",
      // [Auto-translated] "Confirm entry removal"
      confirmDelete: "تأكيد إزالة الدخول",
      // [Auto-translated] "Entry description pattern"
      templateDescription: "نمط وصف الإدخال",
      // [Auto-translated] "Entry title pattern"
      templateTitle: "نمط عنوان الإدخال",
      // [Auto-translated] "Entry title placeholder"
      templateTitlePlaceholder: "عنوان المدخل مؤقت",
      // [Auto-translated] "Empty panel text"
      noEntriesText: "نص اللوحة الفارغ",
      // [Auto-translated] "Tab title pattern"
      templateTabTitle: "نمط عنوان علامة التبويب",
      // [Auto-translated] "Tab title placeholder"
      tabTitlePlaceholder: "العنصر النائب لعنوان علامة التبويب",
      // [Auto-translated] "Make an individual entry visible if"
      templateVisibleIf: "جعل إدخال فردي مرئيا إذا",
      // [Auto-translated] "Number the panel"
      showNumber: "ترقيم اللوحة",
      // [Auto-translated] "Panel title alignment"
      titleLocation: "محاذاة عنوان اللوحة",
      // [Auto-translated] "Panel description alignment"
      descriptionLocation: "محاذاة وصف اللوحة",
      // [Auto-translated] "Question title alignment"
      templateQuestionTitleLocation: "محاذاة عنوان السؤال",
      // [Auto-translated] "Question title width"
      templateQuestionTitleWidth: "عرض عنوان السؤال",
      // [Auto-translated] "Error message alignment"
      templateErrorLocation: "محاذاة رسالة الخطأ",
      // [Auto-translated] "New entry location"
      newPanelPosition: "موقع دخول جديد",
      // [Auto-translated] "Entries per page"
      pageSize: "الإدخالات في الصفحة",
      // [Auto-translated] "Allow users to sort entries"
      allowSort: "السماح للمستخدمين بفرز الإدخالات",
      // [Auto-translated] "Prevent duplicate responses in the following question"
      keyName: "منع الردود المكررة في السؤال التالي"
    },
    question: {
      // [Auto-translated] "Question name"
      name: "اسم السؤال",
      // [Auto-translated] "Question title"
      title: "عنوان السؤال",
      // [Auto-translated] "Question description"
      description: "وصف السؤال",
      // [Auto-translated] "Show the title and description"
      showTitle: "إظهار العنوان والوصف",
      // [Auto-translated] "Make the question visible if"
      visibleIf: "اجعل السؤال مرئيا إذا",
      // [Auto-translated] "Make the question required if"
      requiredIf: "اجعل السؤال مطلوبا إذا",
      // [Auto-translated] "Move the question to page"
      page: "نقل السؤال إلى الصفحة",
      // [Auto-translated] "Question box collapse state"
      state: "حالة طي مربع الأسئلة",
      // [Auto-translated] "Number this question"
      showNumber: "رقم هذا السؤال",
      // [Auto-translated] "Question title alignment"
      titleLocation: "محاذاة عنوان السؤال",
      // [Auto-translated] "Question description alignment"
      descriptionLocation: "محاذاة وصف السؤال",
      // [Auto-translated] "Error message alignment"
      errorLocation: "محاذاة رسالة الخطأ",
      // [Auto-translated] "Increase the inner indent"
      indent: "زيادة المسافة البادئة الداخلية",
      // [Auto-translated] "Inline question width"
      width: "عرض السؤال المضمن",
      // [Auto-translated] "Minimum question width"
      minWidth: "الحد الأدنى لعرض السؤال",
      // [Auto-translated] "Maximum question width"
      maxWidth: "الحد الأقصى لعرض السؤال",
      // [Auto-translated] "Update input field value"
      textUpdateMode: "تحديث قيمة حقل الإدخال"
    },
    signaturepad: {
      // [Auto-translated] "Signature area width"
      signatureWidth: "عرض منطقة التوقيع",
      // [Auto-translated] "Signature area height"
      signatureHeight: "ارتفاع المنطقة المميزة",
      // [Auto-translated] "Auto-scale the signature area"
      signatureAutoScaleEnabled: "تغيير حجم منطقة التوقيع تلقائيا",
      // [Auto-translated] "Show a placeholder within signature area"
      showPlaceholder: "إظهار عنصر نائب داخل منطقة التوقيع",
      // [Auto-translated] "Placeholder text"
      placeholder: "نص العنصر النائب",
      // [Auto-translated] "Placeholder text in read-only or preview mode"
      placeholderReadOnly: "نص العنصر النائب في وضع القراءة فقط أو المعاينة",
      // [Auto-translated] "Show the Clear button within signature area"
      allowClear: "إظهار الزر مسح داخل منطقة التوقيع",
      // [Auto-translated] "Minimum stroke width"
      penMinWidth: "الحد الأدنى لعرض السكتة الدماغية",
      // [Auto-translated] "Maximum stroke width"
      penMaxWidth: "الحد الأقصى لعرض السكتة الدماغية",
      // [Auto-translated] "Stroke color"
      penColor: "لون الحد"
    },
    comment: {
      // [Auto-translated] "Input field height (in lines)"
      rows: "ارتفاع حقل الإدخال (في الأسطر)"
    },
    // "Question numbering"
    showQuestionNumbers: "إظهار أرقام الأسئلة",
    // "Question indexing type"
    questionStartIndex: "فهرس بداية الأسئلة (1،2 أو 'أ' ، 'ب')",
    expression: {
      // [Auto-translated] "Expression name"
      name: "اسم التعبير",
      // [Auto-translated] "Expression title"
      title: "عنوان التعبير",
      // [Auto-translated] "Expression description"
      description: "وصف التعبير",
      // [Auto-translated] "Expression"
      expression: "تعبير"
    },
    trigger: {
      // [Auto-translated] "Expression"
      expression: "تعبير"
    },
    calculatedvalue: {
      // [Auto-translated] "Expression"
      expression: "تعبير"
    },
    filter: {
      // [Auto-translated] "Question to filter"
      targetQuestion: "سؤال للتصفية",
      // [Auto-translated] "Filter fields"
      fields: "حقول التصفية",
      // [Auto-translated] "Show quick filters"
      showQuickFilters: "عرض الفلاتر السريعة",
      // [Auto-translated] "Show search bar"
      showSearchBar: "عرض شريط البحث",
      // [Auto-translated] "Fields to search"
      searchFields: "الحقول للبحث",
      // [Auto-translated] "Search placeholder text"
      searchPlaceholder: "البحث في نص العنصر النائب",
      // [Auto-translated] "Show the All Filters button"
      showAllFiltersButton: "عرض زر جميع الفلاتر",
      // [Auto-translated] "Filter presets"
      presets: "إعدادات الفلتر المسبقة",
      // [Auto-translated] "Default preset"
      defaultPreset: "الإعداد المسبق الافتراضي",
      // [Auto-translated] "Show presets"
      showPresets: "عرض الإعدادات المسبقة",
      // [Auto-translated] "Allow users to edit presets"
      allowEditPresets: "السماح للمستخدمين بتحرير الإعدادات المسبقة",
      // [Auto-translated] "Allow users to add presets"
      allowAddPresets: "السماح للمستخدمين بإضافة الإعدادات المسبقة",
      // [Auto-translated] "Allow users to delete presets"
      allowDeletePresets: "السماح للمستخدمين بحذف الإعدادات المسبقة"
    },
    filterpreset: {
      // [Auto-translated] "Preset name"
      name: "اسم الإعداد المسبق",
      // [Auto-translated] "Preset title"
      title: "عنوان الإعداد المسبق",
      // [Auto-translated] "Filter expression"
      expression: "تعبير المرشح",
      // [Auto-translated] "Allow users to edit this preset"
      allowEdit: "السماح للمستخدمين بتحرير هذا الإعداد المسبق",
      // [Auto-translated] "Allow users to delete this preset"
      allowDelete: "السماح للمستخدمين بحذف هذا الإعداد المسبق"
    },
    filterfield: {
      // [Auto-translated] "Field name"
      name: "اسم الحقل",
      // [Auto-translated] "Field title"
      title: "لقب الملعب",
      // [Auto-translated] "Available operators"
      operators: "المشغلون المتاحون",
      // [Auto-translated] "Show in quick filters"
      showInQuickFilters: "العرض في الفلاتر السريعة"
    },
    sortcriterion: {
      // [Auto-translated] "Sort by"
      field: "الترتيب حسب",
      // [Auto-translated] "Order"
      direction: "الترتيب"
    },
    urlconditionitem: {
      // [Auto-translated] "Expression"
      expression: "التعبير"
    },
    htmlconditionitem: {
      // [Auto-translated] "Expression"
      expression: "التعبير"
    },
    // survey templates
    survey: {
      // [Auto-translated] "Survey title"
      title: "عنوان الاستطلاع",
      // [Auto-translated] "Survey description"
      description: "وصف المسح",
      // [Auto-translated] "Make the survey read-only"
      readOnly: "جعل الاستطلاع للقراءة فقط",
      // [Auto-translated] "Regional formats"
      regionalFormat: "الصيغ الإقليمية"
    },
    page: {
      // [Auto-translated] "Page name"
      name: "اسم الصفحة",
      // [Auto-translated] "Page title"
      title: "عنوان الصفحة",
      // [Auto-translated] "Page description"
      description: "وصف الصفحة",
      // [Auto-translated] "Make the page visible if"
      visibleIf: "اجعل الصفحة مرئية إذا",
      // [Auto-translated] "Make the page required if"
      requiredIf: "اجعل الصفحة مطلوبة إذا",
      // [Auto-translated] "Time limit to complete the page"
      timeLimit: "الحد الزمني لإكمال الصفحة",
      // [Auto-translated] "Question order on the page"
      questionOrder: "ترتيب الأسئلة على الصفحة"
    },
    matrixdropdowncolumn: {
      // [Auto-translated] "Column name"
      name: "اسم العمود",
      // [Auto-translated] "Column title"
      title: "عنوان العمود",
      // [Auto-translated] "Prevent duplicate responses"
      isUnique: "منع الردود المكررة",
      // [Auto-translated] "Column width"
      width: "عرض العمود",
      // [Auto-translated] "Minimum column width"
      minWidth: "الحد الأدنى لعرض العمود",
      // [Auto-translated] "Input field height (in lines)"
      rows: "ارتفاع حقل الإدخال (في الأسطر)",
      // [Auto-translated] "Make the column visible if"
      visibleIf: "اجعل العمود مرئيا إذا",
      // [Auto-translated] "Make the column required if"
      requiredIf: "اجعل العمود مطلوبا إذا",
      // [Auto-translated] "Each option in a separate column"
      showInMultipleColumns: "كل خيار في عمود منفصل",
      // [Auto-translated] "Allow sorting by this column"
      allowSort: "السماح بالترتيب حسب هذا العمود"
    },
    matrixcolumn: {
      // [Auto-translated] "Clear others in the same row"
      isExclusive: "محو الآخرين في نفس الصف"
    },
    multipletextitem: {
      // [Auto-translated] "Name"
      name: "اسم",
      // [Auto-translated] "Title"
      title: "عنوان"
    },
    masksettings: {
      // [Auto-translated] "Save masked value in survey results"
      saveMaskedValue: "حفظ القيمة المقنعة في نتائج الاستطلاع"
    },
    regionalformat: {
      // [Auto-translated] "Region"
      locale: "المنطقة",
      // [Auto-translated] "Date pattern"
      datePattern: "نمط التاريخ",
      // [Auto-translated] "Time pattern"
      timePattern: "نمط الزمن",
      // [Auto-translated] "Decimal separator"
      decimalSeparator: "الفاصلة العشرية",
      // [Auto-translated] "Thousands separator"
      thousandsSeparator: "فاصل آلاف",
      // [Auto-translated] "Currency symbol"
      currencySymbol: "رمز العملة",
      // [Auto-translated] "Currency pattern"
      currencyPattern: "نمط العملة"
    },
    patternmask: {
      // [Auto-translated] "Value pattern"
      pattern: "نمط القيمة"
    },
    datetimemask: {
      // [Auto-translated] "Minimum value"
      min: "الحد الأدنى للقيمة",
      // [Auto-translated] "Maximum value"
      max: "القيمة القصوى"
    },
    numericmask: {
      // [Auto-translated] "Allow negative values"
      allowNegativeValues: "السماح بالقيم السالبة",
      // [Auto-translated] "Thousands separator"
      thousandsSeparator: "فاصل الآلاف",
      // [Auto-translated] "Decimal separator"
      decimalSeparator: "فاصل عشري",
      // [Auto-translated] "Value precision"
      precision: "دقة القيمة",
      // [Auto-translated] "Show trailing zeros"
      showTrailingZeros: "الأصفار اللاحقة للعرض",
      // [Auto-translated] "Minimum value"
      min: "الحد الأدنى للقيمة",
      // [Auto-translated] "Maximum value"
      max: "القيمة القصوى"
    },
    currencymask: {
      // [Auto-translated] "Currency symbol"
      currencySymbol: "رمز العملة",
      // [Auto-translated] "Currency pattern"
      currencyPattern: "نمط العملة"
    },
    // [Auto-translated] "Clear others when selected"
    isExclusive: "مسح الآخرين عند تحديده",
    // [Auto-translated] "Display both text and value"
    showValue: "عرض كل من النص والقيمة",
    // [Auto-translated] "Require user to enter a comment"
    isCommentRequired: "مطالبة المستخدم بإدخال تعليق",
    // "Display area height"
    imageHeight: "طول الصورة",
    // "Display area width"
    imageWidth: "عرض الصورة",
    // "Join identifier"
    valueName: "اسم القيمة",
    // [Auto-translated] "Default display value for dynamic texts"
    defaultDisplayValue: "قيمة العرض الافتراضية للنصوص الديناميكية",
    // [Auto-translated] "Label alignment"
    rateDescriptionLocation: "محاذاة التسمية",
    // [Auto-translated] "Cell error message alignment"
    cellErrorLocation: "محاذاة رسالة خطأ الخلية",
    // [Auto-translated] "Enabled"
    enabled: "تمكين",
    // [Auto-translated] "Disabled"
    disabled: "ذوي الاحتياجات الخاصه",
    // [Auto-translated] "Inherit"
    inherit: "ورث",
    // "Clear"
    clear: "مسح",
    // "Set"
    set: "تثبيت",
    // "Change"
    change: "تغيير",
    // "Close"
    close: "إغلاق",
    // "Delete"
    delete: "حذف",
    // "Add New"
    addNew: "إضافة إرتباط جديد",
    // [Auto-translated] "Click to add an item..."
    addItem: "انقر لإضافة عنصر...",
    // [Auto-translated] "Click to remove the item..."
    removeItem: "انقر لإزالة العنصر...",
    // [Auto-translated] "Add {0}"
    addItemAriaLabel: "أضف {0}",
    // [Auto-translated] "Remove {0}"
    removeItemAriaLabel: "إزالة {0}",
    // [Auto-translated] "Drag the item"
    dragItem: "سحب العنصر",
    // [Auto-translated] "Expand nested choices"
    expandNestedChoices: "توسيع الخيارات المتداخلة",
    // [Auto-translated] "Collapse nested choices"
    collapseNestedChoices: "انهيار الخيارات المتداخلة",
    // [Auto-translated] "Expand nested choices of {0}"
    expandNestedChoicesAriaLabel: "وسع الخيارات المتداخلة {0}",
    // [Auto-translated] "Collapse nested choices of {0}"
    collapseNestedChoicesAriaLabel: "خيارات الانهيار المتداخلة {0}",
    // [Auto-translated] "Show description"
    showDescription: "وصف العرض",
    // [Auto-translated] "Hide description"
    hideDescription: "إخفاء الوصف",
    // "Edit"
    edit: "التعديل",
    // "Done"
    doneEditing: "إضافة",
    // "Value is empty"
    emptyValue: "القيمة فارغة",
    // "Manual Entry"
    fastEntry: "إدخالات سريعة",
    // [Auto-translated] "Value '{0}' is not unique"
    fastEntryNonUniqueError: "القيمة '{0}' ليست فريدة",
    // [Auto-translated] "Please limit the number of items from {0} to {1}"
    fastEntryChoicesCountError: "يرجى تحديد عدد العناصر من {0} إلى {1}",
    // [Auto-translated] "Please enter at least {0} items"
    fastEntryChoicesMinCountError: "الرجاء إدخال {0} العناصر على الأقل",
    // [Auto-translated] "Enter the list of choice options and their IDs in the following format:\n\nid|option\n\nA choice option ID is not visible to respondents and can be used in conditional rules."
    fastEntryPlaceholder: "أدخل قائمة خيارات الاختيار ومعرفاتها بالتنسيق التالي:\n\nمعرف |خيار\n\nمعرف خيار الاختيار غير مرئي للمستجيبين ويمكن استخدامه في القواعد الشرطية.",
    // [Auto-translated] "Please select the action"
    conditionActionEmpty: "يرجى اختيار الإجراء",
    // "Select a question..."
    conditionSelectQuestion: "إختر السؤال...",
    // "Select a page..."
    conditionSelectPage: "Select page...",
    // "Select a panel..."
    conditionSelectPanel: "Select panel...",
    // [Auto-translated] "Press ctrl+space to get expression completion hint"
    aceEditorHelp: "اضغط على ctrl+space للحصول على تلميح إكمال التعبير",
    // [Auto-translated] "Preview answers before submitting"
    showPreviewBeforeComplete: "معاينة الإجابات قبل الإرسال",
    // [Auto-translated] "Enabled by a condition"
    overridingPropertyPrefix: "ممكن بواسطة شرط",
    // [Auto-translated] "Reset"
    resetToDefaultCaption: "اعاده تعيين",
    // [Auto-translated] "Please enter a value"
    propertyIsEmpty: "يرجى إدخال قيمة",
    // [Auto-translated] "Please enter a unique value"
    propertyIsNoUnique: "يرجى إدخال قيمة فريدة",
    // [Auto-translated] "Please enter a unique name"
    propertyNameIsNotUnique: "يرجى إدخال اسم فريد",
    // "Do not use reserved words: \"item\", \"choice\", \"panel\", \"row\"."
    propertyNameIsIncorrect: "لا تستخدم الكلمات المحجوزة: \"عنصر\" ، \"اختيار\" ، \"لوحة\" ، \"صف\".",
    // "You don't have any items yet"
    listIsEmpty: "No items have been added yet",
    // [Auto-translated] "No choices"
    "listIsEmpty@choices": "لا خيارات",
    // [Auto-translated] "No custom rating values"
    "listIsEmpty@rateValues": "لا توجد قيم تقييم مخصصة",
    // [Auto-translated] "No custom labels"
    "listIsEmpty@customLabels": "لا توجد ملصقات مخصصة",
    // [Auto-translated] "No areas"
    "listIsEmpty@areas": "لا توجد مناطق",
    // [Auto-translated] "No columns"
    "listIsEmpty@columns": "لا توجد أعمدة",
    // [Auto-translated] "No layout columns"
    "listIsEmpty@gridLayoutColumns": "لا توجد أعمدة تخطيط",
    // [Auto-translated] "No rows"
    "listIsEmpty@rows": "لا صفوف",
    // [Auto-translated] "No validation rules"
    "listIsEmpty@validators": "لا توجد قواعد تحقق",
    // [Auto-translated] "No custom variables"
    "listIsEmpty@calculatedValues": "لا توجد متغيرات مخصصة",
    // [Auto-translated] "No triggers"
    "listIsEmpty@triggers": "لا محفزات",
    // [Auto-translated] "No conditional markup"
    "listIsEmpty@completedHtmlOnCondition": "لا يوجد ترميز شرطي",
    // [Auto-translated] "No links"
    "listIsEmpty@navigateToUrlOnCondition": "لا روابط",
    // [Auto-translated] "No pages"
    "listIsEmpty@pages": "لا صفحات",
    // [Auto-translated] "No sort levels"
    "listIsEmpty@sortCriteria": "لا توجد مستويات فرز",
    // [Auto-translated] "No presets"
    "listIsEmpty@filterPresets": "لا إعدادات مسبقة",
    // [Auto-translated] "No fields"
    "listIsEmpty@filterFields": "لا توجد حقول",
    // [Auto-translated] "Add choice"
    "addNew@choices": "إضافة الاختيار",
    // [Auto-translated] "Add rating value"
    "addNew@rateValues": "إضافة قيمة التقييم",
    // [Auto-translated] "Add label"
    "addNew@customLabels": "إضافة تسمية",
    // [Auto-translated] "Add area"
    "addNew@areas": "إضافة المساحة",
    // [Auto-translated] "Add column"
    "addNew@columns": "إضافة عمود",
    // [Auto-translated] "Add row"
    "addNew@rows": "إضافة صف",
    // [Auto-translated] "Add rule"
    "addNew@validators": "قاعدة الإضافة",
    // [Auto-translated] "Add variable"
    "addNew@calculatedValues": "إضافة المتغير",
    // [Auto-translated] "Add trigger"
    "addNew@triggers": "إضافة الزناد",
    // [Auto-translated] "Add markup"
    "addNew@completedHtmlOnCondition": "أضف الترميز",
    // [Auto-translated] "Add link"
    "addNew@navigateToUrlOnCondition": "أضف رابط",
    // [Auto-translated] "Add page"
    "addNew@pages": "إضافة صفحة",
    // [Auto-translated] "Add sort level"
    "addNew@sortCriteria": "أضف مستوى الفرز",
    // [Auto-translated] "Add preset"
    "addNew@filterPresets": "إضافة إعداد مسبق",
    // [Auto-translated] "Add field"
    "addNew@filterFields": "إضافة حقل",
    // "Value"
    value: "القيمة",
    // "Text"
    text: "النص",
    // "Image or video file URL"
    imageLink: "رابط الصورة",
    // "URL"
    url: "رابط إلكتروني URL",
    // "Path to data"
    path: "المسار",
    choicesbyurl: {
      // [Auto-translated] "Web service URL"
      url: "عنوان URL لخدمة الويب",
      // [Auto-translated] "Get value to store from the following property"
      valueName: "احصل على قيمة للتخزين من العقار التالي"
    },
    // "Get value to display from the following property"
    titleName: "اسم العنوان",
    // "Get file URLs from the following property"
    imageLinkName: "اسم رابط الصورة",
    // "Accept empty response"
    allowEmptyResponse: "السماح بجواب فارغ",
    // "Survey Title"
    surveyTitlePlaceholder: "أدخل عنوان الإستبيان هنا",
    // "Page {num}"
    pageTitlePlaceholder: "أدخل عنوان الصفحة هنا",
    // [Auto-translated] "Panel Title"
    panelTitlePlaceholder: "عنوان اللجنة",
    // [Auto-translated] "Start Page"
    startPageTitlePlaceholder: "الصفحة الرئيسية",
    // "Description"
    descriptionPlaceholder: "Enter a description",
    // "Description"
    surveyDescriptionPlaceholder: "أدخل وصف للإستبيان",
    // "Description"
    pageDescriptionPlaceholder: "أدخل وصف للصفحة",
    // [Auto-translated] "Wrap choices"
    textWrapEnabled: "خيارات الالتفاف",
    // "Enable the \"Other\" option"
    showOtherItem: "هل هناك خيار أخرى",
    // "Rename the \"Other\" option"
    otherText: "نص خيار أخرى",
    // "Enable the \"None\" option"
    showNoneItem: "هل هناك خيار بلا",
    // [Auto-translated] "Enable the \"Refuse to Answer\" option"
    showRefuseItem: "قم بتمكين خيار \"رفض الإجابة\"",
    // "Enable the \"Don't Know\" option"
    showDontKnowItem: "السماح بالخيار \"لا أعرف\"",
    // "Rename the \"None\" option"
    noneText: "نص خيار بلا",
    // "Enable the \"Select All\" option"
    showSelectAllItem: "هل هناك خيار إختيار الكل",
    // "Rename the \"Select All\" option"
    selectAllText: "نص خيار إختر الكل",
    // "Minimum value for auto-generated items"
    choicesMin: "Minimum value for auto generated items",
    // "Maximum value for auto-generated items"
    choicesMax: "Maximum value for auto generated items",
    // "Step value for auto-generated items"
    choicesStep: "The difference between auto generated items",
    // "Name"
    name: "الإسم",
    // "Title"
    title: "العنوان",
    // "Cell input type"
    cellType: "نوع الخلية",
    // "Column count"
    colCount: "عدد الأعمدة",
    // "Choice order"
    choicesOrder: "إختر ترتيب الإختيارات",
    // [Auto-translated] "Allow custom choices"
    allowCustomChoices: "السماح بالخيارات المخصصة",
    // [Auto-translated] "\"Create Custom Choice\" command text"
    createCustomChoiceText: "نص أمر \"إنشاء اختيار مخصص\"",
    // "Visible"
    visible: "مرئي؟",
    // "Required"
    isRequired: "مطلوب؟",
    // [Auto-translated] "Require a positive answer"
    requireTrue: "أطلب إجابة إيجابية",
    // [Auto-translated] "Mark as required"
    markRequired: "وضع علامة كمطلوب",
    // [Auto-translated] "Remove the required mark"
    removeRequiredMark: "إزالة العلامة المطلوبة",
    // "Require an answer in each row"
    eachRowRequired: "المطالبة بالأجوبة لكل الصفوف",
    // [Auto-translated] "Prevent duplicate responses in rows"
    eachRowUnique: "منع تكرار الاستجابات في الصفوف",
    // "Error message for required questions"
    requiredErrorText: "نص خطأ إلزامي السؤال",
    // [Auto-translated] "Error message when Yes is required"
    requireTrueErrorText: "رسالة خطأ عندما يكون مطلوبا خيار نعم",
    // "Display the question on a new line"
    startWithNewLine: "إظهار السؤال في صف جديد",
    // "Rows"
    rows: "عدد الصفوف",
    // "Columns"
    cols: "عدد الأعمدة",
    // "Placeholder text within input field"
    placeholder: "نص حامل خانة الإدخال",
    // "Show preview area"
    showPreview: "عرض منطقة المعاينة",
    // "Store file content in JSON result as text"
    storeDataAsText: "تخزين محتويات ملف JSON كنص",
    // "Maximum file size (in bytes)"
    maxSize: "أقصى حجم للملف بالبايت",
    // [Auto-translated] "Maximum number of files"
    maxFiles: "الحد الأقصى لعدد الملفات",
    // "Row count"
    rowCount: "عدد الصفوف",
    // [Auto-translated] "Rows per page"
    pageSize: "الصفوف في الصفحة",
    // [Auto-translated] "Allow users to sort rows"
    allowSort: "السماح للمستخدمين بفرز الصفوف",
    // [Auto-translated] "Maximum sort levels"
    maxSortLevel: "أقصى مستويات الفرز",
    // [Auto-translated] "Default sort order"
    sortCriteria: "ترتيب الفرز الافتراضي",
    // [Auto-translated] "Show sort bar"
    showSortBar: "شريط فرز العرض",
    // "Columns layout"
    columnLayout: "تخطيط الأعمدة",
    // "\"Add Row\" button alignment"
    addRowButtonLocation: "موقع زر إضافة صف",
    // [Auto-translated] "Transpose rows to columns"
    transposeData: "تبديل موضع الصفوف إلى أعمدة",
    // "\"Add Row\" button text"
    addRowText: "نص زر إضافة صف",
    // "\"Remove Row\" button text"
    removeRowText: "نص زر حذف صف",
    // [Auto-translated] "Input field title pattern"
    singleInputTitleTemplate: "نمط عنوان حقل الإدخال",
    // "Minimum rating value"
    rateMin: "أصغر معدل",
    // "Maximum rating value"
    rateMax: "أكبر معدل",
    // "Step value"
    rateStep: "خطوات المعدل",
    // "Minimum value label"
    minRateDescription: "وصف أصغر معدل",
    // "Maximum value label"
    maxRateDescription: "وصف أكبر معدل",
    // "Input type"
    inputType: "نوع المدخل",
    // "Default Answer"
    defaultValue: "القيمة الإفتراضية",
    // "Default texts"
    cellsDefaultRow: "Default cells texts",
    // "Maximum character limit"
    maxLength: "أقصى طول",
    // [Auto-translated] "and"
    and: "و",
    // [Auto-translated] "or"
    or: "أو",
    // "Remove"
    remove: "إزالة",
    // "Add Condition"
    addCondition: "أضف الشرط",
    // [Auto-translated] "Select a question to start configuring conditions."
    emptyLogicPopupMessage: "حدد سؤالا لبدء تكوين الشروط.",
    // "If"
    if: "إذا قيمة",
    // [Auto-translated] "then"
    then: "ثم",
    // "Target question"
    setToName: "إلى",
    // "Question to copy answer from"
    fromName: "from",
    // [Auto-translated] "Question to skip to"
    gotoName: "سؤال للتخطي إليه",
    // [Auto-translated] "Rule is incorrect"
    ruleIsNotSet: "القاعدة غير صحيحة",
    // [Auto-translated] "Add to the survey results"
    includeIntoResult: "أضف إلى نتائج الاستطلاع",
    // [Auto-translated] "Calculate only on survey completion"
    calculateOnComplete: "الحساب فقط عند اكتمال المسح",
    // "Make the title and description visible"
    showTitle: "إظهار/إخفاء العنوان",
    // "Select a survey language"
    locale: "اللغة الإفتراضية",
    // "Select device type"
    simulator: "Choose device",
    // "Switch to landscape orientation"
    landscapeOrientation: "Landscape",
    // "Switch to portrait orientation"
    portraitOrientation: "Portrait",
    // "Clear hidden question values"
    clearInvisibleValues: "إمسح القيم الغير مرئية",
    // "Limit to one response"
    cookieName: "أدخل إسم ملف تعريف الإرتباط (لتعطيل المشاركة بالإستبيان أكثر من مرة)",
    // "Auto-save survey progress on page change"
    partialSendEnabled: "إرسال نتائج الإستبيان على الصفحة التالية",
    // "Save the \"Other\" option value as a separate property"
    storeOthersAsComment: "تخزين قيمة 'أخرى' في حقل منفصل",
    // "Show page titles"
    showPageTitles: "عرض عنوان الصفحات",
    // "Show page numbers"
    showPageNumbers: "عرض أرقام الصفحات",
    // "\"Previous Page\" button text"
    pagePrevText: "نص زر الإنتقال للصفحة السابقة",
    // "\"Next Page\" button text"
    pageNextText: "نص زر الإنتقال للصفحة التالية",
    // "\"Complete Survey\" button text"
    completeText: "نص زر إنهاء الإستبيان",
    // "\"Review Answers\" button text"
    previewText: "نص زر المعاينة",
    // [Auto-translated] "Show the preview page in navigation"
    showPreviewInNavigation: "عرض صفحة المعاينة في التنقل",
    // [Auto-translated] "Preview page title in navigation"
    previewNavigationTitle: "معاينة عنوان الصفحة في التنقل",
    // "\"Edit Answer\" button text"
    editText: "نص زر التعديل",
    // "\"Start Survey\" button text"
    startSurveyText: "نص زر بدء المشاركة بالإستبيان",
    // "Show navigation buttons"
    showNavigationButtons: "إظهار أزرار الإنتقال (التنقل الإفتراضي)",
    // [Auto-translated] "Navigation buttons alignment"
    navigationButtonsLocation: "محاذاة أزرار التنقل",
    // "Show the \"Previous Page\" button"
    showPrevButton: "إظهار زر التنقل السابق (السماح للمستخدم من العودة للصفحة السابقة في الإستبيان)",
    // "First page is a start page"
    firstPageIsStartPage: "الصفحة الأولى في الإستبيان هي صفحة البدء",
    // "Show the \"Thank You\" page"
    showCompletePage: "إظهار الصفحة المكتملة في النهاية (صفحة ويب مكتملة)",
    // "Auto-advance to the next page"
    autoAdvanceEnabled: "عند الإجابة على جميع الأسئلة، إنتقل إلى الصفحة التالية تلقائياً",
    // [Auto-translated] "Complete the survey automatically"
    autoAdvanceAllowComplete: "إكمال الاستطلاع تلقائيا",
    // "Show the progress bar"
    showProgressBar: "إظهار شريط التقدم",
    // [Auto-translated] "Progress bar alignment"
    progressBarLocation: "محاذاة شريط التقدم",
    // "Question title alignment"
    questionTitleLocation: "موقع عنوان السؤال",
    // "Question title width"
    questionTitleWidth: "عرض عنوان السؤال",
    // "Required symbol(s)"
    requiredMark: "رمز السؤال مطلوب",
    // [Auto-translated] "Question title template, default is: '{no}. {require} {title}'"
    questionTitleTemplate: "قالب عنوان السؤال، الافتراضي هو: '{لا}. {مطلوب} {عنوان}'",
    // "Error message alignment"
    questionErrorLocation: "موقع خطأ في السؤال",
    // "Focus first question on a new page"
    autoFocusFirstQuestion: "ركز المؤشر على السؤال الأول عند تغير الصفحة",
    // [Auto-translated] "Enable choice shortcuts"
    choiceShortcutsEnabled: "تمكين اختصارات الاختيار",
    // [Auto-translated] "Show formatting toolbar"
    toolbarVisibility: "عرض شريط أدوات التنسيق",
    // [Auto-translated] "Show keyboard hints"
    showKeyboardHints: "تلميحات لوحة المفاتيح",
    // "Question order"
    questionOrder: "ترتيب العناصر على الصفحة",
    // "Time limit to complete the survey"
    timeLimit: "أقصى وقت لإنهاء الإستبيان",
    // "Time limit to complete one page"
    timeLimitPerPage: "أقصى وقت لإنهاء الصفحة في الإستبيان",
    // [Auto-translated] "Use a timer"
    showTimer: "استخدام مؤقت",
    // "Timer alignment"
    timerLocation: "إظهار لوحة المؤقت",
    // "Timer mode"
    timerInfoMode: "إظهار نمط لوحة المؤقت",
    // "Enable entry addition"
    allowAddPanel: "السماح بإضافة لوحة",
    // "Enable entry removal"
    allowRemovePanel: "السماح بإزالة لوحة",
    // "\"Add Entry\" button text"
    addPanelText: "نص إضافة لوحة",
    // "\"Remove Entry\" button text"
    removePanelText: "نص إزالة لوحة",
    // [Auto-translated] "Show all elements on one page"
    isSinglePage: "عرض جميع العناصر في صفحة واحدة",
    // "HTML markup"
    html: "صفحة ويب HTML",
    // [Auto-translated] "Answer"
    setValue: "جواب",
    // [Auto-translated] "Storage format"
    dataFormat: "تنسيق التخزين",
    // [Auto-translated] "Enable row addition"
    allowAddRows: "تمكين إضافة الصف",
    // [Auto-translated] "Enable row removal"
    allowRemoveRows: "تمكين إزالة الصف",
    // [Auto-translated] "Enable row reordering"
    allowRowReorder: "تمكين إعادة ترتيب الصفوف",
    // [Auto-translated] "Does not apply if you specify the exact display area width or height."
    responsiveImageSizeHelp: "لا ينطبق إذا قمت بتحديد عرض منطقة العرض أو ارتفاعها بالضبط.",
    // [Auto-translated] "Minimum display area width"
    minImageWidth: "الحد الأدنى لعرض مساحة العرض",
    // [Auto-translated] "Maximum display area width"
    maxImageWidth: "الحد الأقصى لعرض مساحة العرض",
    // [Auto-translated] "Minimum display area height"
    minImageHeight: "الحد الأدنى لارتفاع مساحة العرض",
    // [Auto-translated] "Maximum display area height"
    maxImageHeight: "أقصى ارتفاع لمساحة العرض",
    // "Minimum value"
    minValue: "أقل قيمة",
    // "Maximum value"
    maxValue: "أكبر قيمة",
    // [Auto-translated] "Case insensitive"
    caseInsensitive: "غير حساس لحالة الأحرف",
    // "Minimum length (in characters)"
    minLength: "Minimum length",
    // [Auto-translated] "Allow digits"
    allowDigits: "السماح بالأرقام",
    // [Auto-translated] "Minimum count"
    minCount: "الحد الأدنى للعدد",
    // [Auto-translated] "Maximum count"
    maxCount: "أقصى عدد",
    // [Auto-translated] "Regular expression"
    regex: "التعبير النمطي",
    surveyvalidator: {
      // [Auto-translated] "Notification message for invalid input"
      text: "رسالة إشعار لإدخال غير صالح",
      // [Auto-translated] "Valid when"
      expression: "صحيح عندما",
      // [Auto-translated] "Notification type"
      notificationType: "نوع الإشعار",
      // [Auto-translated] "Maximum length (in characters)"
      maxLength: "الحد الأقصى للطول (بالأحرف)"
    },
    // "Total row header"
    totalText: "Total text",
    // "Aggregation method"
    totalType: "Total type",
    // "Total value expression"
    totalExpression: "Total expression",
    // "Total value display format"
    totalDisplayStyle: "Total display style",
    // "Currency"
    totalCurrency: "Total currency",
    // "Formatted string"
    totalFormat: "Total format",
    // [Auto-translated] "Survey logo"
    logo: "شعار الاستطلاع",
    // [Auto-translated] "Survey layout"
    questionsOnPageMode: "تخطيط المسح",
    // [Auto-translated] "Restrict answer length"
    maxTextLength: "تقييد طول الإجابة",
    // [Auto-translated] "Restrict comment length"
    maxCommentLength: "تقييد طول التعليق",
    // [Auto-translated] "Comment area height (in lines)"
    commentAreaRows: "ارتفاع منطقة التعليق (في الأسطر)",
    // [Auto-translated] "Auto-expand text areas"
    autoGrowComment: "توسيع مناطق النص تلقائيا",
    // [Auto-translated] "Allow users to resize text areas"
    allowResizeComment: "السماح للمستخدمين بتغيير حجم مناطق النص",
    // "Update input field values"
    textUpdateMode: "تحديث قيمة السؤال النصي",
    // [Auto-translated] "Input mask type"
    maskType: "نوع قناع الإدخال",
    // [Auto-translated] "Set focus on the first invalid answer"
    autoFocusFirstError: "تعيين التركيز على أول إجابة غير صالحة",
    // [Auto-translated] "Run validation"
    checkErrorsMode: "تشغيل التحقق من الصحة",
    // [Auto-translated] "Validate empty fields on lost focus"
    validateVisitedEmptyFields: "التحقق من صحة الحقول الفارغة على التركيز المفقود",
    // [Auto-translated] "Redirect to an external link after submission"
    navigateToUrl: "إعادة التوجيه إلى رابط خارجي بعد التقديم",
    // [Auto-translated] "Dynamic external link"
    navigateToUrlOnCondition: "رابط خارجي ديناميكي",
    // [Auto-translated] "Markup to show if the user already filled out this survey"
    completedBeforeHtml: "الترميز لإظهار ما إذا كان المستخدم قد ملأ هذا الاستطلاع بالفعل",
    // [Auto-translated] "\"Thank You\" page markup"
    completedHtml: "ترميز صفحة \"شكرا لك\"",
    // [Auto-translated] "Dynamic \"Thank You\" page markup"
    completedHtmlOnCondition: "ترميز صفحة \"شكرا لك\" الديناميكي",
    // [Auto-translated] "Markup to show while survey model is loading"
    loadingHtml: "الترميز لإظهاره أثناء تحميل نموذج الاستطلاع",
    // [Auto-translated] "Comment area text"
    commentText: "نص منطقة التعليق",
    // [Auto-translated] "Autocomplete type"
    autocomplete: "نوع الإكمال التلقائي",
    // "Label for \"True\""
    labelTrue: "تسمية \"صحيح\"",
    // "Label for \"False\""
    labelFalse: "تسمية \"خطأ\"",
    // "Show the Clear button"
    allowClear: "إظهار الزر مسح",
    // [Auto-translated] "Search mode"
    searchMode: "وضع البحث",
    // [Auto-translated] "Display format"
    displayStyle: "تنسيق العرض",
    // [Auto-translated] "Formatted string"
    format: "سلسلة منسقة",
    // [Auto-translated] "Maximum fractional digits"
    maximumFractionDigits: "الحد الأقصى للأرقام الكسرية",
    // [Auto-translated] "Minimum fractional digits"
    minimumFractionDigits: "الحد الأدنى من الأرقام الكسرية",
    // [Auto-translated] "Display grouping separators"
    useGrouping: "عرض فواصل التجميع",
    // [Auto-translated] "Enable multiple file upload"
    allowMultiple: "تمكين تحميل ملفات متعددة",
    // [Auto-translated] "Preview uploaded images"
    allowImagesPreview: "معاينة الصور التي تم تحميلها",
    // [Auto-translated] "Accepted file categories"
    acceptedCategories: "فئات الملفات المقبولة",
    // [Auto-translated] "Additional file extensions"
    acceptedTypes: "امتدادات ملفات إض��فية",
    // [Auto-translated] "Wait for upload to complete"
    waitForUpload: "انتظر حتى يكتمل التحميل",
    // [Auto-translated] "Row details alignment"
    detailPanelMode: "محاذاة تفاصيل الصف",
    // [Auto-translated] "Minimum number of rows"
    minRowCount: "الحد الأدنى لعدد الصفوف",
    // [Auto-translated] "Maximum number of rows"
    maxRowCount: "الحد الأقصى لعدد الصفوف",
    // [Auto-translated] "Row count expression"
    rowCountExpression: "تعبير عدد الصفوف",
    // "Confirm row removal"
    confirmDelete: "تأكيد حذف الصف",
    // [Auto-translated] "Confirmation message"
    confirmDeleteText: "رسالة تأكيد",
    // [Auto-translated] "Initial number of entries"
    panelCount: "العدد الأولي للإدخالات",
    // [Auto-translated] "Minimum number of entries"
    minPanelCount: "الحد الأدنى لعدد الإدخالات",
    // [Auto-translated] "Maximum number of entries"
    maxPanelCount: "الحد الأقصى لعدد الإدخالات",
    // [Auto-translated] "Entry count expression"
    panelCountExpression: "تعبير عدد المدخلات",
    // [Auto-translated] "Initial entry state"
    panelsState: "حالة الدخول الأولية",
    // [Auto-translated] "\"Previous Entry\" button text"
    prevPanelText: "نص الزر \"الإدخال السابق\"",
    // [Auto-translated] "\"Next Entry\" button text"
    nextPanelText: "نص الزر \"الإدخال التالي\"",
    // [Auto-translated] "\"Remove Entry\" button alignment"
    removePanelButtonLocation: "محاذاة زر \"إزالة الإدخال\"",
    // [Auto-translated] "Hide the question if it has no rows"
    hideIfRowsEmpty: "إخفاء السؤال إذا لم يكن يحتوي على صفوف",
    // [Auto-translated] "Hide columns if there are no rows"
    hideColumnsIfEmpty: "إخفاء الأعمدة في حالة عدم وجود صفوف",
    // [Auto-translated] "Custom rating values"
    rateValues: "قيم التصنيف المخصصة",
    // [Auto-translated] "Rating count"
    rateCount: "عدد التقييمات",
    // [Auto-translated] "Rating configuration"
    autoGenerate: "تكوين التصنيف",
    slider: {
      // [Auto-translated] "Min value"
      min: "الحد الأدنى للقيمة",
      // [Auto-translated] "Max value"
      max: "القيمة القصوى",
      // [Auto-translated] "Step value"
      step: "قيمة الخطوة",
      // [Auto-translated] "Show scale labels"
      showLabels: "إظهار تسميات المقياس",
      // [Auto-translated] "Show tooltips"
      tooltipVisibility: "عرض تلميحات الأدوات",
      // [Auto-translated] "Allow thumb crossing"
      allowSwap: "السماح بعبور الإبهام",
      // [Auto-translated] "Number of auto-generated labels"
      labelCount: "عدد التصنيفات التي يتم إنشاؤها تلقائيا",
      // [Auto-translated] "Min value expression"
      minValueExpression: "الحد الأدنى للقيمة",
      // [Auto-translated] "Max value expression"
      maxValueExpression: "تعبير القيمة القصوى",
      // [Auto-translated] "Scale labels configuration"
      autoGenerate: "تكوين تسميات المقياس",
      // [Auto-translated] "Slider type"
      sliderType: "نوع شريط التمرير",
      // [Auto-translated] "Min range length"
      minRangeLength: "الحد الأدنى لطول النطاق",
      // [Auto-translated] "Max range length"
      maxRangeLength: "أقصى طول النطاق",
      // [Auto-translated] "Custom labels"
      customLabels: "تسميات مخصصة",
      // [Auto-translated] "Label format"
      labelFormat: "تنسيق التسمية",
      // [Auto-translated] "Tooltip format"
      tooltipFormat: "تنسيق تلميح الأداة"
    },
    imagemap: {
      // [Auto-translated] "Image URL"
      imageLink: "رابط الصورة",
      // [Auto-translated] "Areas"
      areas: "المناطق",
      // [Auto-translated] "Allow multiple selections"
      multiSelect: "السماح بعدة اختيارات",
      // [Auto-translated] "Value property name"
      valuePropertyName: "اسم عقار القيمة",
      // [Auto-translated] "Shape"
      shape: "الشكل",
      // [Auto-translated] "Idle fill color"
      idleFillColor: "لون تعبئة الخمول",
      // [Auto-translated] "Idle stroke color"
      idleStrokeColor: "لون ضربة الخمول",
      // [Auto-translated] "Idle stroke width"
      idleStrokeWidth: "عرض ضربة الخمول",
      // [Auto-translated] "Hover fill color"
      hoverFillColor: "لون تعبئة الطائرات",
      // [Auto-translated] "Hover stroke color"
      hoverStrokeColor: "لون ضربة التحويم",
      // [Auto-translated] "Hover stroke width"
      hoverStrokeWidth: "عرض ضربة التحويم",
      // [Auto-translated] "Selected fill color"
      selectedFillColor: "لون تعبئة مختار",
      // [Auto-translated] "Selected stroke color"
      selectedStrokeColor: "لون الضربة المختار",
      // [Auto-translated] "Selected stroke width"
      selectedStrokeWidth: "عرض الضربة المختار",
      // [Auto-translated] "Maximum selected areas"
      maxSelectedAreas: "أقصى مناطق مختارة",
      // [Auto-translated] "Minimum selected areas"
      minSelectedAreas: "الحد الأدنى للمجالات المختارة"
    },
    imagemaparea: {
      // [Auto-translated] "Value"
      value: "القيمة",
      // [Auto-translated] "Shape"
      shape: "الشكل",
      // [Auto-translated] "Coordinates"
      coords: "الإحداثيات",
      // [Auto-translated] "Idle fill color"
      idleFillColor: "لون تعبئة الخمول",
      // [Auto-translated] "Idle stroke color"
      idleStrokeColor: "لون ضربة الخمول",
      // [Auto-translated] "Idle stroke width"
      idleStrokeWidth: "عرض ضربة الخمول",
      // [Auto-translated] "Hover fill color"
      hoverFillColor: "لون تعبئة الطائرات",
      // [Auto-translated] "Hover stroke color"
      hoverStrokeColor: "لون ضربة التحويم",
      // [Auto-translated] "Hover stroke width"
      hoverStrokeWidth: "عرض ضربة التحويم",
      // [Auto-translated] "Selected fill color"
      selectedFillColor: "لون تعبئة مختار",
      // [Auto-translated] "Selected stroke color"
      selectedStrokeColor: "لون الضربة المختار",
      // [Auto-translated] "Selected stroke width"
      selectedStrokeWidth: "عرض الضربة المختار"
    },
    file: {
      // [Auto-translated] "Image height"
      imageHeight: "ارتفاع الصورة",
      // [Auto-translated] "Image width"
      imageWidth: "عرض الصورة",
      // [Auto-translated] "Confirm file deletion"
      confirmDelete: "تأكيد حذف الملف"
    },
    // [Auto-translated] "Hide the question if it has no choices"
    hideIfChoicesEmpty: "إخفاء السؤال إذا لم يكن لديه خيارات",
    // "Minimum width"
    minWidth: "الحد الأدنى للعرض (بالقيم المقبولة في CSS)",
    // "Maximum width"
    maxWidth: "الحد الأقصى للعرض (بالقيم المقبولة من CSS)",
    // "Width"
    width: "العرض (بالقيم المقبولة من CSS)",
    // [Auto-translated] "Show column headers"
    showHeader: "إظهار رؤوس الأعمدة",
    // [Auto-translated] "Show horizontal scrollbar"
    horizontalScroll: "إظهار شريط التمرير الأفقي",
    // [Auto-translated] "Minimum column width"
    columnMinWidth: "الحد الأدنى لعرض العمود",
    // [Auto-translated] "Row header width"
    rowTitleWidth: "عرض رأس الصف",
    // "Value to store when \"True\" is selected"
    valueTrue: "القيمة \"الحقيقية\"",
    // "Value to store when \"False\" is selected"
    valueFalse: "قيمة \"خاطئة\"",
    // "\"Value is below minimum\" error message"
    minErrorText: "رسالة الخطأ \"القيمة أقل من الحد الأدنى\"",
    // "\"Value exceeds maximum\" error message"
    maxErrorText: "رسالة الخطأ \"القيمة تتجاوز الحد الأقصى\"",
    // [Auto-translated] "\"Value does not match step size\" error message"
    stepErrorText: "رسالة خطأ \"القيمة لا تطابق حجم الخطوة\"",
    // "\"Empty comment\" error message"
    otherErrorText: "رسالة الخطأ \"تعليق فارغ\"",
    // "Error message for duplicate responses"
    keyDuplicationError: "رسالة الخطأ \"قيمة مفتاح غير فريدة\"",
    // [Auto-translated] "Minimum choices to select"
    minSelectedChoices: "الحد الأدنى من الخيارات للاختيار",
    // [Auto-translated] "Maximum choices to select"
    maxSelectedChoices: "الحد الأقصى للخيارات للاختيار",
    // [Auto-translated] "Logo width"
    logoWidth: "عرض الشعار",
    // [Auto-translated] "Logo height"
    logoHeight: "ارتفاع الشعار",
    // "Read-only"
    readOnly: "للقراءة فقط",
    // [Auto-translated] "Read-only mode"
    readOnlyMode: "وضع القراءة فقط",
    // [Auto-translated] "Disable the read-only mode if"
    enableIf: "قم بتعطيل وضع القراءة فقط إذا",
    // "\"No rows\" message"
    noRowsText: "رسالة \"بلا صفوف\"",
    // [Auto-translated] "Separate special choices"
    separateSpecialChoices: "خيارات خاصة منفصلة",
    // [Auto-translated] "Copy choices from the following question"
    choicesFromQuestion: "نسخ الاختيارات من السؤال التالي",
    // [Auto-translated] "Which choice options to copy"
    choicesFromQuestionMode: "خيارات الاختيار المراد نسخها",
    // [Auto-translated] "Use values from the following matrix column or panel question as choice IDs"
    choiceValuesFromQuestion: "استخدم القيم من عمود المصفوفة التالي أو سؤال اللوحة كمعرفات اختيار",
    // [Auto-translated] "Use values from the following matrix column or panel question as choice texts"
    choiceTextsFromQuestion: "استخدم القيم من عمود المصفوفة التالي أو سؤال اللوحة كنصوص اختيار",
    // [Auto-translated] "Display page titles in the progress bar"
    progressBarShowPageTitles: "عرض عناوين الصفحات في شريط التقدم",
    // [Auto-translated] "Display navigation text in the progress bar"
    progressBarShowNavigationText: "عرض نص التنقل في شريط التقدم",
    // [Auto-translated] "Navigation text alignment"
    progressBarNavigationTextLocation: "محاذاة نص التنقل",
    // [Auto-translated] "Display page numbers in the progress bar"
    progressBarShowPageNumbers: "عرض أرقام الصفحات في شريط التقدم",
    // [Auto-translated] "Add a comment box"
    showCommentArea: "إضافة مربع تعليق",
    // [Auto-translated] "Placeholder text for the comment box"
    commentPlaceholder: "نص العنصر النائب لمربع التعليق",
    // [Auto-translated] "Show the labels as extreme values"
    displayRateDescriptionsAsExtremeItems: "إظهار التسميات كقيم قصوى",
    // [Auto-translated] "Row order"
    rowOrder: "ترتيب الصفوف",
    // [Auto-translated] "Nested column count"
    columnColCount: "عدد الأعمدة المتداخلة",
    // [Auto-translated] "Correct Answer"
    correctAnswer: "الإجابة الصحيحة",
    // [Auto-translated] "Default Values"
    defaultPanelValue: "القيم الافتراضية",
    // [Auto-translated] "Cell Texts"
    cells: "نصوص الخلية",
    // [Auto-translated] "Select a file or paste a file link..."
    fileInputPlaceholder: "حدد ملفا أو الصق رابط ملف...",
    // "Prevent duplicate responses in the following column"
    keyName: "عمود المفتاح",
    itemvalue: {
      // [Auto-translated] "Make the option visible if"
      visibleIf: "اجعل الخيار مرئيا إذا",
      // [Auto-translated] "Make the option selectable if"
      enableIf: "اجعل الخيار قابلا للتحديد إذا"
    },
    "itemvalue@rows": {
      // [Auto-translated] "Make the row visible if"
      visibleIf: "اجعل الصف مرئيا إذا",
      // [Auto-translated] "Make the row editable if"
      enableIf: "اجعل الصف قابلا للتحرير إذا"
    },
    imageitemvalue: {
      // "Alt text"
      text: "نص بديل"
    },
    // "Logo alignment"
    logoPosition: "Logo position",
    // [Auto-translated] "Preview mode"
    previewMode: "وضع المعاينة",
    // [Auto-translated] "Enable grid layout"
    gridLayoutEnabled: "تمكين تخطيط الشبكة",
    // [Auto-translated] "Grid columns"
    gridLayoutColumns: "أعمدة الشبكة",
    // [Auto-translated] "Mask settings"
    maskSettings: "إعدادات القناع",
    // [Auto-translated] "Row details error message alignment"
    detailErrorLocation: "محاذاة رسالة خطأ تفاصيل الصف",
    // Creator tabs
    tabs: {
      // "General"
      general: "عام",
      // "HTML Editor"
      html: "Html Editor",
      // "Columns"
      columns: "الأعمدة",
      // "Rows"
      rows: "الصفوف",
      // [Auto-translated] "Entries"
      entries: "المشاركات",
      // "Choice Options"
      choices: "الخيارات",
      // "Items"
      items: "العناصر",
      // "Visible If"
      visibleIf: "مرئي عندما",
      // "Editable If"
      enableIf: "مفعل عندما",
      // "Required If"
      requiredIf: "مطلوب عندما",
      // "Rating Values"
      rateValues: "قيم التقييم",
      // [Auto-translated] "Slider Settings"
      sliderSettings: "إعدادات شريط التمرير",
      // [Auto-translated] "Filter Settings"
      filterSettings: "إعدادات الفلتر",
      // [Auto-translated] "Filter Presets"
      filterPresets: "إعدادات الفلتر المسبقة",
      // "Choices from a Web Service"
      choicesByUrl: "خيارات من الإنترنت",
      // "Numbering"
      numbering: "الترقيم",
      // "Validators"
      validators: "المدققات",
      // "Navigation"
      navigation: "التنقل",
      // "Question Settings"
      question: "السؤال",
      // "Pages"
      pages: "الصفحات",
      // [Auto-translated] "Regional Formats"
      regionalFormat: "الصيغ الإقليمية",
      // "Quiz Mode"
      timer: "مؤقت/إختبار قصير",
      // [Auto-translated] "Calculated Values"
      calculatedValues: "القيم المحسوبة",
      // [Auto-translated] "Triggers"
      triggers: "المحفزات",
      // "Title template"
      templateTitle: "عنوان القالب",
      // [Auto-translated] "Totals"
      totals: "الإجماليات",
      // "Conditions"
      logic: "المنطق",
      // [Auto-translated] "Input Mask Settings"
      mask: "إعدادات قناع الإدخال",
      layout: {
        // [Auto-translated] "Panel Layout"
        panel: "تخطيط اللوحة",
        // [Auto-translated] "Layout"
        question: "تخطيط",
        // [Auto-translated] "Layout"
        base: "تخطيط"
      },
      // "Data"
      data: "البيانات",
      // "Validation"
      validation: "التحقق",
      // "Individual Cell Texts"
      cells: "الخلايا",
      // "\"Thank You\" Page"
      showOnCompleted: "عند الإنتهاء من الإستبيان",
      // "Logo in the Survey Header"
      logo: "الشعار في عنوان الإستبيان",
      // [Auto-translated] "Expression"
      expression: "تعبير",
      // [Auto-translated] "Question Settings"
      questionSettings: "إعدادات السؤال",
      // "Header"
      header: "راس",
      // "Background"
      background: "خلفية",
      // "Appearance"
      appearance: "مظهر",
      // [Auto-translated] "Accent colors"
      accentColors: "ألوان مميزة",
      // [Auto-translated] "Surface background"
      surfaceBackground: "خلفية السطح",
      // [Auto-translated] "Scaling"
      scaling: "القياس",
      // "Others"
      others: "غير ذلك"
    },
    // [Auto-translated] "Items"
    items: "العناصر",
    // [Auto-translated] "Make choices visible if"
    choicesVisibleIf: "اجعل الخيارات مرئية إذا",
    // [Auto-translated] "Make choices selectable if"
    choicesEnableIf: "اجعل الخيارات قابلة للتحديد إذا",
    // [Auto-translated] "Increase the inner indent"
    innerIndent: "زيادة المسافة البادئة الداخلية",
    // [Auto-translated] "Use answers from the last entry as default"
    copyDefaultValueFromLastEntry: "استخدام الإجابات من الإدخال الأخير كإعداد افتراضي",
    // [Auto-translated] "Type expression here..."
    emptyExpressionPlaceHolder: "اكتب التعبير هنا...",
    // [Auto-translated] "Clear hidden question values"
    clearIfInvisible: "مسح قيم الأسئلة المخفية",
    // [Auto-translated] "Store values in the following property"
    valuePropertyName: "تخزين القيم في الخاصية التالية",
    // [Auto-translated] "Enable search-as-you-type"
    searchEnabled: "تمكين البحث حسب الكتابة",
    // [Auto-translated] "Hide selected items"
    hideSelectedItems: "إخفاء العناصر المحددة",
    // [Auto-translated] "Collapse the dropdown upon selection"
    closeOnSelect: "طي القائمة المنسدلة عند التحديد",
    // [Auto-translated] "Vertical alignment within cells"
    verticalAlign: "المحاذاة الرأسية داخل الخلايا",
    // [Auto-translated] "Alternate row colors"
    alternateRows: "ألوان الصفوف البديلة",
    // [Auto-translated] "Make columns visible if"
    columnsVisibleIf: "جعل الأعمدة مرئية إذا",
    // [Auto-translated] "Make rows visible if"
    rowsVisibleIf: "جعل الصفوف مرئية إذا",
    // [Auto-translated] "Placeholder text for the comment box"
    otherPlaceholder: "نص العنصر النائب لمربع التعليق",
    // [Auto-translated] "Placeholder text for Local file"
    filePlaceholder: "نص العنصر النائب للملف المحلي",
    // [Auto-translated] "Placeholder text for Camera"
    photoPlaceholder: "نص العنصر النائب للكاميرا",
    // [Auto-translated] "Placeholder text for Local file or Camera"
    fileOrPhotoPlaceholder: "نص العنصر النائب للملف المحلي أو الكاميرا",
    // [Auto-translated] "Rating icon"
    rateType: "أيقونة التصنيف",
    // [Auto-translated] "Ex.: https://api.example.com/books"
    url_placeholder: "مثال: https://api.example.com/books",
    // [Auto-translated] "Ex.: categories.fiction"
    path_placeholder: "مثال: فئات.خيال",
    // [Auto-translated] "Ex.: a)"
    questionStartIndex_placeholder: "مثال: أ)",
    // [Auto-translated] "Ex.: 6in"
    width_placeholder: "مثال: 6 بوصة",
    // [Auto-translated] "Ex.: 600px"
    minWidth_placeholder: "مثال: 600px",
    // [Auto-translated] "Ex.: 50%"
    maxWidth_placeholder: "مثال: 50٪",
    // "auto"
    imageHeight_placeholder: "تلقائي",
    // "auto"
    imageWidth_placeholder: "تلقائي",
    // [Auto-translated] "Ex.: 100px"
    itemTitleWidth_placeholder: "على سبيل المثال: 100 بكسل",
    theme: {
      // [Auto-translated] "Theme"
      themeName: "موضوع",
      // [Auto-translated] "Question appearance"
      isPanelless: "مظهر السؤال",
      // [Auto-translated] "Background and corner radius"
      editorPanel: "الخلفية ونصف قطر الزاوية",
      // [Auto-translated] "Background and corner radius"
      questionPanel: "الخلفية ونصف قطر الزاوية",
      // [Auto-translated] "Accent color"
      primaryColor: "لون التمييز",
      // [Auto-translated] "Panel and question box opacity"
      panelBackgroundTransparency: "عتامة اللوحة ومربع الأسئلة",
      // [Auto-translated] "Input element opacity"
      questionBackgroundTransparency: "عتامة عنصر الإدخال",
      // [Auto-translated] "Survey font size"
      fontSize: "حجم خط الاستطلاع",
      // [Auto-translated] "Survey scale factor"
      scale: "عامل مقياس المسح",
      // [Auto-translated] "Corner radius"
      cornerRadius: "نصف قطر الزاوية",
      // [Auto-translated] "Advanced mode"
      advancedMode: "الوضع المتقدم",
      // [Auto-translated] "Title font"
      pageTitle: "خط العنوان",
      // [Auto-translated] "Description font"
      pageDescription: "وصف الخط",
      // [Auto-translated] "Title font"
      questionTitle: "خط العنوان",
      // [Auto-translated] "Description font"
      questionDescription: "وصف الخط",
      // [Auto-translated] "Font"
      inputContent: "الخط",
      // [Auto-translated] "Opacity"
      backgroundOpacity: "العتامه", // Auto-generated string
      // [Auto-translated] "Survey font family"
      "--sjs2-typography-font-family-text": "عائلة خطوط المسح",
      // [Auto-translated] "Background color"
      "--sjs2-color-utility-surface-survey": "لون الخلفية",
      // [Auto-translated] "Accent background colors"
      "--sjs2-color-project-brand-600": "ألوان الخلفية المميزة",
      // [Auto-translated] "Accent foreground colors"
      "--sjs2-color-fg-brand-on-primary": "ألوان المقدمة المميزة",
      // [Auto-translated] "Error message colors"
      "--sjs2-color-bg-alert-primary": "ألوان رسائل الخطأ",
      // [Auto-translated] "Shadow effects"
      "--sjs2-border-effect-surface-default": "تأثيرات الظل",
      // [Auto-translated] "Shadow effects"
      "--sjs2-border-effect-component-formbox-default": "تأثيرات الظل",
      // [Auto-translated] "Colors"
      "--sjs2-color-component-input-default-line": "الألوان"
    },
    "header@header": {
      // [Auto-translated] "View"
      headerView: "منظر",
      // [Auto-translated] "Logo alignment"
      logoPosition: "محاذاة الشعار",
      // [Auto-translated] "Survey title font"
      surveyTitle: "خط عنوان الاستطلاع",
      // [Auto-translated] "Survey description font"
      surveyDescription: "خط وصف الاستطلاع",
      // [Auto-translated] "Survey title font"
      headerTitle: "خط عنوان الاستطلاع",
      // [Auto-translated] "Survey description font"
      headerDescription: "خط وصف الاستطلاع",
      // [Auto-translated] "Content area width"
      inheritWidthFrom: "عرض منطقة المحتوى",
      // [Auto-translated] "Text width"
      textAreaWidth: "عرض النص",
      // [Auto-translated] "Background color"
      backgroundColorSwitch: "لون الخلفية",
      // [Auto-translated] "Background image"
      backgroundImage: "صورة الخلفية",
      // [Auto-translated] "Opacity"
      backgroundImageOpacity: "العتامه",
      // [Auto-translated] "Overlap"
      overlapEnabled: "التداخل",
      // [Auto-translated] "Logo alignment"
      logoPositionX: "محاذاة الشعار",
      // [Auto-translated] "Survey title alignment"
      titlePositionX: "محاذاة عنوان الاستطلاع",
      // [Auto-translated] "Survey description alignment"
      descriptionPositionX: "محاذاة وصف الاستطلاع"
    }
  },
  // Property values
  pv: {
    // [Auto-translated] "true"
    "true": "صحيح",
    // [Auto-translated] "false"
    "false": "خطأ",
    // [Auto-translated] "Local file"
    file: "ملف محلي",
    // [Auto-translated] "Camera"
    camera: "كاميرا",
    // [Auto-translated] "Local file or Camera"
    "file-camera": "ملف محلي أو كاميرا",
    // "Inherit"
    inherit: "يَرث",
    // "Inherit"
    default: "الإفتراضي",
    // "Initial"
    initial: "مبدئي",
    // "Random"
    random: "عشوائي",
    // "Collapsed"
    collapsed: "مقلص",
    // "Expanded"
    expanded: "موسع",
    // "None"
    none: "بلا",
    // "Ascending"
    asc: "تصاعدي",
    // "Descending"
    desc: "تنازلي",
    // [Auto-translated] "Selected"
    selected: "المحدد",
    // [Auto-translated] "Unselected"
    unselected: "محدد",
    // [Auto-translated] "decimal"
    decimal: "عشري",
    // [Auto-translated] "currency"
    currency: "عملة",
    // [Auto-translated] "percent"
    percent: "المائه",
    // "First panel is expanded"
    firstExpanded: "توسيع أول لوح",
    // "Hide question numbers"
    off: "إيقاف",
    // "List"
    list: "قائمة",
    // [Auto-translated] "Carousel"
    carousel: "دائري",
    // [Auto-translated] "Tabs"
    tab: "علامات التبويب",
    // "Horizontal"
    horizontal: "عرضي",
    // "Vertical"
    vertical: "عمودي",
    // "Top"
    top: "الأعلى",
    // "Bottom"
    bottom: "الأسفل",
    // "Top and bottom"
    topBottom: "الاعلى والأسفل",
    // "Left"
    left: "يسار",
    // "Right"
    right: "يمين",
    // [Auto-translated] "Center"
    center: "مركز",
    // [Auto-translated] "Left and right"
    leftRight: "اليسار واليمين",
    // [Auto-translated] "Middle"
    middle: "وسط",
    // [Auto-translated] "color"
    color: "لون",
    // [Auto-translated] "date"
    date: "تاريخ",
    // [Auto-translated] "datetime"
    datetime: "التاريخ والوقت",
    // [Auto-translated] "datetime-local"
    "datetime-local": "التاريخ والوقت-محلي",
    // [Auto-translated] "email"
    email: "البريد الإلكتروني",
    // [Auto-translated] "month"
    month: "شهر",
    // [Auto-translated] "number"
    number: "رقم",
    // [Auto-translated] "password"
    password: "شعار",
    // [Auto-translated] "range"
    range: "نطاق",
    // [Auto-translated] "tel"
    tel: "هاء.",
    // [Auto-translated] "text"
    text: "نص",
    // [Auto-translated] "time"
    time: "الوقت",
    // [Auto-translated] "url"
    url: "الرابط",
    // [Auto-translated] "week"
    week: "أسبوع",
    // "Hidden"
    hidden: "مخفي",
    // [Auto-translated] "Contain"
    contain: "احتوى",
    // [Auto-translated] "Cover"
    cover: "غطاء",
    // [Auto-translated] "Fill"
    fill: "ملء",
    // [Auto-translated] "Next"
    next: "مقبل",
    // [Auto-translated] "Last"
    last: "آخر",
    // "Upon survey completion"
    onComplete: "عند الإنتهاء",
    // "When question gets hidden"
    onHidden: "عند الإخفال",
    // "When question or its panel/page gets hidden"
    onHiddenContainer: "عند إخفاء الحاوية",
    clearInvisibleValues: {
      // [Auto-translated] "Never"
      none: "أبدا"
    },
    clearIfInvisible: {
      // [Auto-translated] "Never"
      none: "أبدا"
    },
    readOnlyMode: {
      // [Auto-translated] "Read-only"
      readonly: "قراءة فقط",
      // [Auto-translated] "View"
      view: "منظر"
    },
    // [Auto-translated] "Radio buttons"
    radio: "أزرار الراديو",
    inputType: {
      // [Auto-translated] "Color"
      color: "لون",
      // [Auto-translated] "Date"
      date: "تاريخ",
      // [Auto-translated] "Date and Time"
      "datetime-local": "التاريخ والوقت",
      // [Auto-translated] "Email"
      email: "البريد الإلكتروني",
      // [Auto-translated] "Month"
      month: "شهر",
      // [Auto-translated] "Number"
      number: "رقم",
      // [Auto-translated] "Password"
      password: "شعار",
      // [Auto-translated] "Range"
      range: "نطاق",
      // [Auto-translated] "Phone Number"
      tel: "رقم الهاتف",
      // [Auto-translated] "Text"
      text: "نص",
      // [Auto-translated] "Time"
      time: "الوقت",
      // [Auto-translated] "URL"
      url: "الرابط",
      // [Auto-translated] "Week"
      week: "أسبوع"
    },
    sliderType: {
      // [Auto-translated] "Single-Value"
      single: "قيمة واحدة",
      // [Auto-translated] "Range"
      range: "نطاق"
    },
    tooltipVisibility: {
      // [Auto-translated] "Auto"
      auto: "تلقائي",
      // [Auto-translated] "Always"
      always: "دوما",
      // [Auto-translated] "Never"
      never: "أبدا"
    },
    notificationType: {
      // [Auto-translated] "Error"
      error: "خطأ",
      // [Auto-translated] "Warning"
      warning: "تحذير",
      // [Auto-translated] "Informational"
      info: "اعلاميه"
    },
    cameraFacingMode: {
      // [Auto-translated] "Front"
      user: "الواجهة",
      // [Auto-translated] "Rear"
      environment: "الخلف"
    },
    acceptedCategories: {
      // [Auto-translated] "Images"
      image: "الصور",
      // [Auto-translated] "Videos"
      video: "الفيديوهات",
      // [Auto-translated] "Audio"
      audio: "الصوت",
      // [Auto-translated] "Documents"
      document: "الوثائق",
      // [Auto-translated] "Archives"
      archive: "الأرشيفات",
      // [Auto-translated] "Custom"
      custom: "العرف"
    },
    autocomplete: {
      // [Auto-translated] "Full Name"
      name: "الاسم الكامل",
      // [Auto-translated] "Prefix"
      "honorific-prefix": "بادئه",
      // [Auto-translated] "First Name"
      "given-name": "الاسم الأول",
      // [Auto-translated] "Middle Name"
      "additional-name": "الاسم الأوسط",
      // [Auto-translated] "Last Name"
      "family-name": "اسم العائلة",
      // [Auto-translated] "Suffix"
      "honorific-suffix": "لاحقه",
      // [Auto-translated] "Nickname"
      nickname: "لقب",
      // [Auto-translated] "Job Title"
      "organization-title": "المسمى الوظيفي",
      // [Auto-translated] "User Name"
      username: "اسم المستخدم",
      // [Auto-translated] "New Password"
      "new-password": "كلمة مرور جديدة",
      // [Auto-translated] "Current Password"
      "current-password": "كلمة المرور الحالية",
      // [Auto-translated] "Organization Name"
      organization: "اسم المنظمة",
      // [Auto-translated] "Full Street Address"
      "street-address": "عنوان الشارع بالكامل",
      // [Auto-translated] "Address Line 1"
      "address-line1": "سطر العنوان 1",
      // [Auto-translated] "Address Line 2"
      "address-line2": "سطر العنوان 2",
      // [Auto-translated] "Address Line 3"
      "address-line3": "سطر العنوان 3",
      // [Auto-translated] "Level 4 Address"
      "address-level4": "عنوان المستوى 4",
      // [Auto-translated] "Level 3 Address"
      "address-level3": "عنوان المستوى 3",
      // [Auto-translated] "Level 2 Address"
      "address-level2": "عنوان المستوى 2",
      // [Auto-translated] "Level 1 Address"
      "address-level1": "عنوان المستوى 1",
      // [Auto-translated] "Country Code"
      country: "رمز البلد",
      // [Auto-translated] "Country Name"
      "country-name": "اسم البلد",
      // [Auto-translated] "Postal Code"
      "postal-code": "الرمز البريدي",
      // [Auto-translated] "Cardholder Name"
      "cc-name": "اسم حامل البطاقة",
      // [Auto-translated] "Cardholder First Name"
      "cc-given-name": "الاسم الأول لحامل البطاقة",
      // [Auto-translated] "Cardholder Middle Name"
      "cc-additional-name": "الاسم الأوسط لحامل البطاقة",
      // [Auto-translated] "Cardholder Last Name"
      "cc-family-name": "الاسم الأخير لحامل البطاقة",
      // [Auto-translated] "Credit Card Number"
      "cc-number": "رقم بطاقة الائتمان",
      // [Auto-translated] "Expiration Date"
      "cc-exp": "تاريخ انتهاء الصلاحية",
      // [Auto-translated] "Expiration Month"
      "cc-exp-month": "شهر انتهاء الصلاحية",
      // [Auto-translated] "Expiration Year"
      "cc-exp-year": "سنة انتهاء الصلاحية",
      // [Auto-translated] "Card Security Code"
      "cc-csc": "رمز أمان البطاقة",
      // [Auto-translated] "Credit Card Type"
      "cc-type": "نوع بطاقة الائتمان",
      // [Auto-translated] "Transaction Currency"
      "transaction-currency": "عملة المعاملة",
      // [Auto-translated] "Transaction Amount"
      "transaction-amount": "مبلغ المعاملة",
      // [Auto-translated] "Preferred Language"
      language: "اللغة المفضلة",
      // [Auto-translated] "Birthday"
      bday: "عيد ميلاد",
      // [Auto-translated] "Birthday Day"
      "bday-day": "عيد ميلاد",
      // [Auto-translated] "Birthday Month"
      "bday-month": "شهر عيد الميلاد",
      // [Auto-translated] "Birthday Year"
      "bday-year": "سنة الميلاد",
      // [Auto-translated] "Gender"
      sex: "جنس",
      // [Auto-translated] "Website URL"
      url: "رابط الموقع",
      // [Auto-translated] "Profile Photo"
      photo: "صورة الملف الشخصي",
      // [Auto-translated] "Telephone Number"
      tel: "رقم الهاتف",
      // [Auto-translated] "Country Code for Phone"
      "tel-country-code": "رمز البلد للهاتف",
      // [Auto-translated] "National Telephone Number"
      "tel-national": "رقم الهاتف الوطني",
      // [Auto-translated] "Area Code"
      "tel-area-code": "رمز المنطقة",
      // [Auto-translated] "Local Phone Number"
      "tel-local": "رقم الهاتف المحلي",
      // [Auto-translated] "Local Phone Prefix"
      "tel-local-prefix": "بادئة الهاتف المحلي",
      // [Auto-translated] "Local Phone Suffix"
      "tel-local-suffix": "لاحقة الهاتف المحلي",
      // [Auto-translated] "Phone Extension"
      "tel-extension": "تحويلة الهاتف",
      // [Auto-translated] "Email Address"
      email: "عنوان البريد الإلكتروني",
      // [Auto-translated] "Instant Messaging Protocol"
      impp: "بروتوكول المراسلة الفورية"
    },
    maskType: {
      // [Auto-translated] "None"
      none: "اي",
      // [Auto-translated] "Pattern"
      pattern: "رسم",
      // [Auto-translated] "Numeric"
      numeric: "عددي",
      // [Auto-translated] "Date and Time"
      datetime: "التاريخ والوقت",
      // [Auto-translated] "Currency"
      currency: "عملة"
    },
    inputTextAlignment: {
      // [Auto-translated] "Auto"
      auto: "تلقائي",
      // [Auto-translated] "Left"
      left: "يسار",
      // [Auto-translated] "Right"
      right: "يمين"
    },
    // "All"
    all: "الكل",
    // "Page"
    page: "الصفحة",
    // "Survey"
    survey: "الإستبيان",
    // "When switching to the next page"
    onNextPage: "عند الإنتقال للصفحة التالية",
    // "After an answer is changed"
    onValueChanged: "إذا تغيرت القيمة",
    questionsOnPageMode: {
      // [Auto-translated] "Original structure"
      standard: "الهيكل الأصلي",
      // [Auto-translated] "Show all questions on one page"
      singlePage: "إظهار جميع الأسئلة في صفحة واحدة",
      // [Auto-translated] "Show single question per page"
      questionPerPage: "إظهار سؤال واحد لكل صفحة",
      // [Auto-translated] "Show single input field per page"
      inputPerPage: "إظهار حقل إدخال واحد لكل صفحة"
    },
    // [Auto-translated] "Show all questions"
    allQuestions: "عرض جميع الأسئلة",
    // [Auto-translated] "Show answered questions only"
    answeredQuestions: "إظهار الأسئلة التي تمت الإجابة عليها فقط",
    // "Completed pages"
    pages: "الصفحات",
    // "Answered questions"
    questions: "الأسئلة",
    // "Answered required questions"
    requiredQuestions: "الأسئلة المطلوبة",
    // "Valid answers"
    correctQuestions: "الإجابات الصحيحة",
    // "Completed pages (button UI)"
    buttons: "الأزرار",
    // "Under the input field"
    underInput: "أسفل خانة الإدخال",
    // "Under the question title"
    underTitle: "أعلى العنوان",
    // "On lost focus"
    onBlur: "عند الطمس",
    // "While typing"
    onTyping: "عند الكتابة",
    // [Auto-translated] "Under the row"
    underRow: "تحت الصف",
    // [Auto-translated] "Under the row, display one section only"
    underRowSingle: "أسفل الصف، اعرض قسما واحدا فقط",
    // "Auto"
    auto: "تلقائي",
    // [Auto-translated] "Always"
    always: "دائما",
    timerInfoMode: {
      // "Both"
      combined: "كلا"
    },
    addRowButtonLocation: {
      // [Auto-translated] "Based on matrix layout"
      default: "بناء على تخطيط المصفوفة"
    },
    panelsState: {
      // [Auto-translated] "Locked"
      default: "مقفل",
      // [Auto-translated] "Collapse all"
      collapsed: "طي الكل",
      // [Auto-translated] "Expand all"
      expanded: "توسيع الكل",
      // [Auto-translated] "First expanded"
      firstExpanded: "توسعت لأول مرة"
    },
    widthMode: {
      // [Auto-translated] "Static"
      static: "ثابت",
      // [Auto-translated] "Responsive"
      responsive: "متجاوب"
    },
    contentMode: {
      // [Auto-translated] "Image"
      image: "صورة",
      // [Auto-translated] "Video"
      video: "فيديو",
      // [Auto-translated] "YouTube"
      youtube: "يوتيوب"
    },
    displayMode: {
      // [Auto-translated] "Buttons"
      buttons: "ازرار",
      // [Auto-translated] "Dropdown"
      dropdown: "القائمة المنسدلة",
      // [Auto-translated] "Segmented toggle"
      segmented: "تبديل مجزأ",
      // [Auto-translated] "Radio buttons"
      radio: "أزرار الراديو",
      // [Auto-translated] "Checkbox"
      checkbox: "صندوق الاختيار",
      // [Auto-translated] "Switch"
      switch: "التبديل",
      // [Auto-translated] "Custom"
      custom: "العرف"
    },
    rateColorMode: {
      // [Auto-translated] "Default"
      default: "افتراضي",
      // [Auto-translated] "Scale"
      scale: "مِيزَان"
    },
    scaleColorMode: {
      // [Auto-translated] "Monochrome"
      monochrome: "أحادي اللون",
      // [Auto-translated] "Colored"
      colored: "الملونه"
    },
    autoGenerate: {
      // [Auto-translated] "Auto-generate"
      "true": "التوليد التلقائي",
      // [Auto-translated] "Manual"
      "false": "يدوي"
    },
    rateType: {
      // [Auto-translated] "Labels"
      labels: "تسميات",
      // [Auto-translated] "Stars"
      stars: "النجوم",
      // [Auto-translated] "Smileys"
      smileys: "الوجوه الضاحكة"
    },
    state: {
      // [Auto-translated] "Locked"
      default: "مقفل"
    },
    showQuestionNumbers: {
      // [Auto-translated] "Auto-numbering"
      default: "الترقيم التلقائي",
      // [Auto-translated] "Auto-numbering"
      on: "الترقيم التلقائي",
      // [Auto-translated] "Reset on each page"
      onPage: "إعادة تعيين على كل صفحة",
      // [Auto-translated] "Reset on each panel"
      onpanel: "إعادة التعيين على كل لوحة",
      // [Auto-translated] "Recursive numbering"
      recursive: "الترقيم المتكرر",
      // [Auto-translated] "No numbering"
      off: "لا ترقيم"
    },
    descriptionLocation: {
      // [Auto-translated] "Under the question title"
      underTitle: "تحت عنوان السؤال",
      // [Auto-translated] "Under the input field"
      underInput: "ضمن حقل الإدخال"
    },
    selectToRankAreasLayout: {
      // [Auto-translated] "Next to choices"
      horizontal: "بجانب الخيارات",
      // [Auto-translated] "Above choices"
      vertical: "الخيارات أعلاه"
    },
    displayStyle: {
      // [Auto-translated] "Decimal"
      decimal: "عشري",
      // [Auto-translated] "Currency"
      currency: "عملة",
      // [Auto-translated] "Percentage"
      percent: "النسبه المئويه",
      // [Auto-translated] "Date"
      date: "تاريخ"
    },
    totalDisplayStyle: {
      // [Auto-translated] "Decimal"
      decimal: "عشري",
      // [Auto-translated] "Currency"
      currency: "عملة",
      // [Auto-translated] "Percentage"
      percent: "النسبه المئويه",
      // [Auto-translated] "Date"
      date: "تاريخ"
    },
    rowOrder: {
      // [Auto-translated] "Original"
      initial: "اللغة الأصلية"
    },
    questionOrder: {
      // [Auto-translated] "Original"
      initial: "اللغة الأصلية"
    },
    progressBarLocation: {
      // [Auto-translated] "Top"
      top: "أعلى",
      // [Auto-translated] "Bottom"
      bottom: "قاع",
      // [Auto-translated] "Top and bottom"
      topbottom: "أعلى وأسفل",
      // [Auto-translated] "Above the header"
      aboveheader: "أعلى الرأس",
      // [Auto-translated] "Below the header"
      belowheader: "أسفل العنوان",
      // [Auto-translated] "Hidden"
      off: "مخفي"
    },
    progressBarNavigationTextLocation: {
      // [Auto-translated] "Inline"
      inline: "متداخل"
    },
    // [Auto-translated] "Sum"
    sum: "مجموع",
    // [Auto-translated] "Count"
    count: "عد",
    // [Auto-translated] "Min"
    min: "دقيقه",
    // [Auto-translated] "Max"
    max: "ماكس",
    // [Auto-translated] "Avg"
    avg: "متوسط",
    searchMode: {
      // [Auto-translated] "Contains"
      contains: "يحتوي",
      // [Auto-translated] "Starts with"
      startsWith: "يبدأ ب"
    },
    backgroundImageFit: {
      // [Auto-translated] "Auto"
      auto: "تلقائي",
      // [Auto-translated] "Cover"
      cover: "غطاء",
      // [Auto-translated] "Contain"
      contain: "احتوى",
      // [Auto-translated] "Stretch"
      fill: "مد",
      // [Auto-translated] "Tile"
      tile: "بلاط"
    },
    backgroundImageAttachment: {
      // [Auto-translated] "Fixed"
      fixed: "ثابت",
      // [Auto-translated] "Scroll"
      scroll: "طومار"
    },
    headerView: {
      // [Auto-translated] "Basic"
      basic: "أساسي",
      // [Auto-translated] "Advanced"
      advanced: "متقدم"
    },
    inheritWidthFrom: {
      // [Auto-translated] "Same as survey"
      survey: "نفس المسح",
      // [Auto-translated] "Same as container"
      container: "مثل الحاوية"
    },
    backgroundColorSwitch: {
      // [Auto-translated] "None"
      none: "اي",
      // [Auto-translated] "Accent color"
      accentColor: "لون التمييز",
      // [Auto-translated] "Custom"
      custom: "تقليد"
    },
    colorPalette: {
      // [Auto-translated] "Light"
      light: "ضوء",
      // [Auto-translated] "Dark"
      dark: "داكن"
    },
    isPanelless: {
      // [Auto-translated] "Default"
      "false": "افتراضي",
      // [Auto-translated] "Without Panels"
      "true": "بدون لوحات"
    },
    progressBarInheritWidthFrom: {
      // [Auto-translated] "Same as survey"
      survey: "نفس المسح",
      // [Auto-translated] "Same as container"
      container: "نفس الحاوية"
    },
    toolbarVisibility: {
      // [Auto-translated] "Always"
      always: "دائما",
      // [Auto-translated] "When the editor has focus"
      onFocus: "عندما يكون لدى المحرر تركيز",
      // [Auto-translated] "When text is selected"
      onTextSelection: "عند تحديد النص",
      // [Auto-translated] "Never (keyboard shortcuts only)"
      never: "أبدا (اختصارات لوحة المفاتيح فقط)"
    },
    showKeyboardHints: {
      // [Auto-translated] "Inherit"
      auto: "الوراثة",
      // [Auto-translated] "Hide"
      "false": "اختبئ",
      // [Auto-translated] "Show"
      "true": "العرض"
    }
  },
  // Regions of the "Regional Formats" category. Unlike survey languages, a region can be
  regionLocales: {
    // [Auto-translated] "Arabic"
    ar: "العربية",
    // [Auto-translated] "Bulgarian"
    bg: "البلغارية",
    // [Auto-translated] "Catalan"
    ca: "الكتالونية",
    // [Auto-translated] "Czech"
    cs: "التشيك",
    // [Auto-translated] "Welsh"
    cy: "الويلزية",
    // [Auto-translated] "Danish"
    da: "الدنماركية",
    // [Auto-translated] "German"
    de: "الألمانية",
    // [Auto-translated] "Greek"
    el: "اليونانية",
    // [Auto-translated] "English"
    en: "الإنجليزية",
    // [Auto-translated] "English (Australia)"
    "en-AU": "الإنجليزية (أستراليا)",
    // [Auto-translated] "English (Canada)"
    "en-CA": "الإنجليزية (كندا)",
    // [Auto-translated] "English (United Kingdom)"
    "en-GB": "الإنجليزية (المملكة المتحدة)",
    // [Auto-translated] "English (Ireland)"
    "en-IE": "الإنجليزية (أيرلندا)",
    // [Auto-translated] "English (India)"
    "en-IN": "الإنجليزية (الهند)",
    // [Auto-translated] "English (New Zealand)"
    "en-NZ": "الإنجليزية (نيوزيلندا)",
    // [Auto-translated] "English (South Africa)"
    "en-ZA": "النسخة الإنجليزية (جنوب أفريقيا)",
    // [Auto-translated] "Spanish"
    es: "الإسبانية",
    // [Auto-translated] "Estonian"
    et: "الإستونية",
    // [Auto-translated] "Basque"
    eu: "الباسكية",
    // [Auto-translated] "Persian"
    fa: "الفارسية",
    // [Auto-translated] "Finnish"
    fi: "الفنلندية",
    // [Auto-translated] "Filipino"
    fil: "الفلبيني",
    // [Auto-translated] "French"
    fr: "الفرنسية",
    // [Auto-translated] "French (Canada)"
    "fr-CA": "الفرنسية (كندا)",
    // [Auto-translated] "French (Switzerland)"
    "fr-CH": "الفرنسية (سويسرا)",
    // [Auto-translated] "Hebrew"
    he: "العبرية",
    // [Auto-translated] "Hindi"
    hi: "الهندية",
    // [Auto-translated] "Croatian"
    hr: "الكرواتية",
    // [Auto-translated] "Haitian Creole"
    ht: "الكريول الهايتي",
    // [Auto-translated] "Hungarian"
    hu: "المجرية",
    // [Auto-translated] "Indonesian"
    id: "الإندونيسية",
    // [Auto-translated] "Icelandic"
    is: "الآيسلندية",
    // [Auto-translated] "Italian"
    it: "الإيطالية",
    // [Auto-translated] "Japanese"
    ja: "ياباني",
    // [Auto-translated] "Georgian"
    ka: "الجورجي",
    // [Auto-translated] "Kazakh"
    kk: "الكازاخية",
    // [Auto-translated] "Korean"
    ko: "الكورية",
    // [Auto-translated] "Lithuanian"
    lt: "الليتوانية",
    // [Auto-translated] "Latvian"
    lv: "اللاتفية",
    // [Auto-translated] "Macedonian"
    mk: "مقدوني",
    // [Auto-translated] "Burmese"
    mm: "البورميون",
    // [Auto-translated] "Malay"
    ms: "الماليزية",
    // [Auto-translated] "Dutch"
    nl: "هولندية",
    // [Auto-translated] "Dutch (Belgium)"
    "nl-BE": "هولندا (بلجيكا)",
    // [Auto-translated] "Norwegian"
    no: "النرويجية",
    // [Auto-translated] "Polish"
    pl: "البولندية",
    // [Auto-translated] "Portuguese"
    pt: "البرتغالية",
    // [Auto-translated] "Portuguese (Brazil)"
    "pt-BR": "البرتغالية (البرازيل)",
    // [Auto-translated] "Romanian"
    ro: "روماني",
    // [Auto-translated] "Russian"
    ru: "الروسية",
    // [Auto-translated] "Slovak"
    sk: "السلوفاكية",
    // [Auto-translated] "Slovenian"
    sl: "السلوفيني",
    // [Auto-translated] "Serbian"
    sr: "صربي",
    // [Auto-translated] "Swedish"
    sv: "السويدية",
    // [Auto-translated] "Swahili"
    sw: "السواحيلية",
    // [Auto-translated] "Telugu"
    tel: "التيلجو",
    // [Auto-translated] "Tajik"
    tg: "الطاجيكية",
    // [Auto-translated] "Thai"
    th: "تايلاندية",
    // [Auto-translated] "Turkish"
    tr: "تركية",
    // [Auto-translated] "Ukrainian"
    uk: "الأوكرانية",
    // [Auto-translated] "Urdu"
    ur: "الأردية",
    // [Auto-translated] "Vietnamese"
    vi: "الفيتناميون",
    // [Auto-translated] "Chinese"
    zh: "الصينية",
    // [Auto-translated] "Chinese (Simplified)"
    "zh-CN": "الصينية (مبسطة)",
    // [Auto-translated] "Chinese (Traditional)"
    "zh-TW": "الصينية (التقليدية)"
  },
  // Operators
  op: {
    // "Empty"
    empty: "فارغة",
    // "Not empty"
    notempty: "ليست فارغة",
    // "Equals"
    equal: "تساوي",
    // "Does not equal"
    notequal: "لا تساوي",
    // "Contains"
    contains: "تحتوي",
    // "Does not contain"
    notcontains: "لا تحتوي",
    // "Any of"
    anyof: "أي من",
    // [Auto-translated] "None of"
    noneof: "لا شيء من ذلك",
    // "All of"
    allof: "كلاً من",
    // "Greater than"
    greater: "أكبر",
    // "Less than"
    less: "أقل",
    // "Greater than or equal to"
    greaterorequal: "أكبر أو يساوي",
    // "Less than or equal to"
    lessorequal: "أقل أو يساوي",
    // [Auto-translated] "and"
    and: "و",
    // [Auto-translated] "or"
    or: "أو"
  },
  // Preview (Survey)
  ts: {
    // "Select the page to test it"
    selectPage: "Select the page to test it:",
    // "Show invisible elements"
    showInvisibleElements: "إظهار العناصر المخفية",
    // [Auto-translated] "Hide invisible elements"
    hideInvisibleElements: "إخفاء العناصر غير المرئية",
    // [Auto-translated] "Previous"
    prevPage: "سابق",
    // [Auto-translated] "Next"
    nextPage: "مقبل"
  },
  validators: {
    // "Answer count"
    answercountvalidator: "answer count",
    // "Email"
    emailvalidator: "بريد إلكتروني",
    // "Expression"
    expressionvalidator: "عملية حسابية",
    // "Number"
    numericvalidator: "رقمية",
    // "Regex"
    regexvalidator: "تعبير رياضي",
    // "Text"
    textvalidator: "النص"
  },
  triggers: {
    // "Complete survey"
    completetrigger: "إنهاء الإستبيان",
    // "Set answer"
    setvaluetrigger: "تحديد قيمة",
    // "Copy answer"
    copyvaluetrigger: "نسخ قيمة",
    // "Skip to question"
    skiptrigger: "الإنتقال إلى سؤال",
    // "Run expression"
    runexpressiontrigger: "تشغيل العملية الحسابية",
    // "change visibility (deprecated)"
    visibletrigger: "تغيير الرؤية (مهمل)"
  },
  peplaceholder: {
    regionalformat: {
      // [Auto-translated] "Same as survey language"
      locale: "نفس لغة المسح"
    },
    patternmask: {
      // "Ex.: +1(999)-999-99-99"
      pattern: "مثال: +1 (999) -999-99-99"
    },
    datetimemask: {
      // "Ex.: mm/dd/yyyy HH:MM:ss"
      pattern: "مثال: مم / يوم / سنة"
    },
    panelbase: {
      // [Auto-translated] "Ex.: 200px"
      questionTitleWidth: "مثال: 200 بكسل"
    },
    panellayoutcolumn: {
      // "Ex.: 30%"
      effectiveWidth: "مثال: 30٪",
      // "Ex.: 200px"
      questionTitleWidth: "مثال: 200 بكسل"
    }
  },
  pehelp: {
    panel: {
      // "A panel ID that is not visible to respondents."
      name: "معرف لوحة غير مرئي للمستجيبين.",
      // [Auto-translated] "Type a panel subtitle."
      description: "اكتب عنوانا فرعيا للوحة.",
      // "Use the magic wand icon to set a conditional rule that determines panel visibility."
      visibleIf: "استخدم أيقونة العصا السحرية لضبط قاعدة شرطية تحدد رؤية اللوحة.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the panel."
      enableIf: "استخدم أيقونة العصا السحرية لتعيين قاعدة شرطية تعطل وضع القراءة فقط للوحة.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "استخدم أيقونة العصا السحرية لتعيين قاعدة شرطية تمنع إرسال الاستطلاع ما لم يكن لسؤال واحد متداخل على الأقل إجابة.",
      // [Auto-translated] "Applies to all questions within this panel. When set to \"Hidden\", it also hides question descriptions. If you want to override this setting, define title alignment rules for individual questions. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default). "
      questionTitleLocation: "ينطبق على جميع الأسئلة الواردة في هذه اللوحة. عند التعيين على \"مخفي\" ، فإنه يخفي أيضا أوصاف الأسئلة. إذا كنت تريد إلغاء هذا الإعداد، فحدد قواعد محاذاة العنوان للأسئلة الفردية. يطبق خيار \"الوراثة\" الإعداد على مستوى الصفحة (إذا تم تعيينه) أو الإعداد على مستوى الاستطلاع (\"أعلى\" بشكل افتراضي). ",
      // [Auto-translated] "Sets consistent width for question titles when they are aligned to the left of their question boxes. Accepts CSS values (px, %, in, pt, etc.)."
      questionTitleWidth: "يعين عرضا متناسقا لعناوين الأسئلة عندما تتم محاذاتها إلى يسار مربعات الأسئلة الخاصة بها. يقبل قيم CSS (px ، ٪ ، in ، pt ، إلخ).",
      // "Sets the location of an error message in relation to all questions within the panel. The \"Inherit\" option applies the page-level (if set) or survey-level setting."
      questionErrorLocation: "تعيين موقع رسالة خطأ فيما يتعلق بجميع الأسئلة داخل اللوحة. يطبق خيار \"الوراثة\" الإعداد على مستوى الصفحة (إذا تم تعيينه) أو على مستوى الاستطلاع.",
      // [Auto-translated] "Keeps the original order of questions or randomizes them. The \"Inherit\" option applies the page-level (if set) or survey-level setting."
      questionOrder: "يحتفظ بالترتيب الأصلي للأسئلة أو يصنفها بشكل عشوائي. يطبق خيار \"الوراثة\" الإعداد على مستوى الصفحة (إذا تم تعيينه) أو على مستوى الاستطلاع.",
      // "Repositions the panel to the end of a selected page."
      page: "تغيير موضع اللوحة إلى نهاية الصفحة المحددة.",
      // [Auto-translated] "Adds space or margin between the panel content and the left border of the panel box."
      innerIndent: "يضيف مسافة أو هامش بين محتوى اللوحة والحد الأيسر لمربع اللوحة.",
      // "Unselect to display the panel in one line with the previous question or panel. The setting doesn't apply if the panel is the first element in your form."
      startWithNewLine: "قم بإلغاء التحديد لعرض اللوحة في سطر واحد مع السؤال أو اللوحة السابقة. لا ينطبق الإعداد إذا كانت اللوحة هي العنصر الأول في النموذج الخاص بك.",
      // "Choose from: \"Expanded\" - the panel is displayed in full and can be collapsed; \"Collapsed\" - the panel displays only the title and description and can be expanded; \"Locked\" - the panel is displayed in full and cannot be collapsed."
      state: "اختر من بين: \"موسعة\" - يتم عرض اللوحة بالكامل ويمكن طيها ؛ \"مطوي\" - تعرض اللوحة العنوان والوصف فقط ويمكن توسيعها ؛ \"مغلق\" - يتم عرض اللوحة بالكامل ولا يمكن طيها.",
      // [Auto-translated] "Sets the width of the panel in proportion to other survey elements in the same line. Accepts CSS values (px, %, in, pt, etc.)."
      width: "لتعيين عرض اللوحة بما يتناسب مع عناصر الاستطلاع الأخرى في نفس السطر. يقبل قيم CSS (بكسل ، ٪ ، في ، pt ، إلخ).",
      // [Auto-translated] "Assigns numbers to questions nested within this panel."
      showQuestionNumbers: "يعين الأرقام للأسئلة المتداخلة داخل هذه اللوحة.",
      // [Auto-translated] "Specifies how many columns this panel spans within the grid layout."
      effectiveColSpan: "يحدد عدد الأعمدة التي تمتد إليها هذه اللوحة داخل تخطيط الشبكة.",
      // [Auto-translated] "This table lets you configure each grid column within the panel. It automatically sets the width percentage for each column based on the maximum number of elements in a row. To customize the grid layout, manually adjust these values and define the title width for all questions in each column."
      gridLayoutColumns: "يتيح لك هذا الجدول تكوين كل عمود شبكة داخل اللوحة. يقوم تلقائيا بتعيين النسبة المئوية للعرض لكل عمود بناء على الحد الأقصى لعدد العناصر في الصف. لتخصيص تخطيط الشبكة، اضبط هذه القيم يدويا وحدد عرض العنوان لكافة الأسئلة في كل عمود.",
      // [Auto-translated] "Specifies how questions inside this panel appear when they are read-only. \"Read-Only\" displays the questions with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the parent panel, page, or survey (\"Read-Only\" by default)."
      readOnlyMode: "يحدد كيف تظهر الأسئلة داخل هذه اللوحة عندما تكون للقراءة فقط. يعرض \"القراءة فقط\" الأسئلة باستخدام أدوات التحكم المعتادة في الإدخال، ولكن معطلة للتحرير. \"العرض\" يعرض الإجابات كنص أو عناصر غير تفاعلية أخرى. \"الوراثة\" يستخدم الوضع المعين للوحة الأب أو الصفحة أو الاستبيان (\"للقراءة فقط\" افتراضيا)."
    },
    paneldynamic: {
      // "A panel ID that is not visible to respondents."
      name: "معرف لوحة غير مرئي للمستجيبين.",
      // "Type a panel subtitle."
      description: "اكتب عنوانا فرعيا للوحة.",
      // "Use the magic wand icon to set a conditional rule that determines panel visibility."
      visibleIf: "استخدم أيقونة العصا السحرية لضبط قاعدة شرطية تحدد رؤية اللوحة.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the panel."
      enableIf: "استخدم أيقونة العصا السحرية لتعيين قاعدة شرطية تعطل وضع القراءة فقط للوحة.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "استخدم أيقونة العصا السحرية لتعيين قاعدة شرطية تمنع إرسال الاستطلاع ما لم يكن لسؤال واحد متداخل على الأقل إجابة.",
      // "Applies to all questions within this dynamic panel. If you want to override this setting, define title alignment rules for individual questions. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default)."
      templateQuestionTitleLocation: "ينطبق على جميع الأسئلة داخل هذه اللجنة. إذا كنت تريد إلغاء هذا الإعداد، فحدد قواعد محاذاة العنوان للأسئلة الفردية. يطبق خيار \"الوراثة\" الإعداد على مستوى الصفحة (إذا تم تعيينه) أو على مستوى الاستطلاع (\"أعلى\" افتراضيا).",
      // "Sets consistent width for question titles when they are aligned to the left of their question boxes. Accepts CSS values (px, %, in, pt, etc.)."
      templateQuestionTitleWidth: "تعيين عرض متسق لعناوين الأسئلة عند محاذاتها إلى يسار مربعات الأسئلة الخاصة بها. يقبل قيم CSS (بكسل ، ٪ ، في ، pt ، إلخ).",
      // "Sets the location of an error message in relation to a question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default)."
      templateErrorLocation: "تعيين موقع رسالة خطأ فيما يتعلق بسؤال بإدخال غير صالح. اختر بين: \"أعلى\" - يتم وضع نص خطأ في أعلى مربع السؤال ؛ \"أسفل\" - يتم وضع نص خطأ في أسفل مربع السؤال. يطبق خيار \"الوراثة\" الإعداد على مستوى الصفحة (إذا تم تعيينه) أو على مستوى الاستطلاع (\"أعلى\" افتراضيا).",
      // "Sets the location of an error message in relation to all questions within the panel. The \"Inherit\" option applies the page-level (if set) or survey-level setting."
      errorLocation: "تعيين موقع رسالة خطأ فيما يتعلق بجميع الأسئلة داخل اللوحة. يطبق خيار \"الوراثة\" الإعداد على مستوى الصفحة (إذا تم تعيينه) أو على مستوى الاستطلاع.",
      // "Repositions the panel to the end of a selected page."
      page: "تغيير موضع اللوحة إلى نهاية الصفحة المحددة.",
      // [Auto-translated] "Adds space or margin between the panel content and the left border of the panel box."
      indent: "يضيف مسافة أو هامشا بين محتوى اللوحة والحد الأيسر لمربع اللوحة.",
      // "Unselect to display the panel in one line with the previous question or panel. The setting doesn't apply if the panel is the first element in your form."
      startWithNewLine: "قم بإلغاء التحديد لعرض اللوحة في سطر واحد مع السؤال أو اللوحة السابقة. لا ينطبق الإعداد إذا كانت اللوحة هي العنصر الأول في النموذج الخاص بك.",
      // "Choose from: \"Expanded\" - the panel is displayed in full and can be collapsed; \"Collapsed\" - the panel displays only the title and description and can be expanded; \"Locked\" - the panel is displayed in full and cannot be collapsed."
      state: "اختر من بين: \"موسعة\" - يتم عرض اللوحة بالكامل ويمكن طيها ؛ \"مطوي\" - تعرض اللوحة العنوان والوصف فقط ويمكن توسيعها ؛ \"مغلق\" - يتم عرض اللوحة بالكامل ولا يمكن طيها.",
      // "Sets the width of the panel in proportion to other survey elements in the same line. Accepts CSS values (px, %, in, pt, etc.)."
      width: "يضبط عرض اللوحة بما يتناسب مع عناصر الاستطلاع الأخرى في نفس السطر. يقبل قيم CSS (px ، ٪ ، in ، pt ، إلخ).",
      // "Type in a template for entry titles. Use {panelIndex} for the entry's general position and {visiblePanelIndex} for its order among visible entries. Insert these placeholders into the pattern to add automatic numbering."
      templateTitle: "اكتب قالبا لعناوين اللوحات الديناميكية. استخدم {panelIndex} للموضع العام لللوحة و {visiblePanelIndex} لترتيبها بين اللوحات المرئية. قم بإدراج هذه العناصر النائبة في النموذج لإضافة ترقيم تلقائي.",
      // [Auto-translated] "A fallback text for entry titles that applies when the entry title pattern doesn't produce a meaningful value. Use {panelIndex} for the entry's general position and {visiblePanelIndex} for its order among visible entries."
      templateTitlePlaceholder: "نص احتياطي لعناوين المدخلات ينطبق عندما لا ينتج نمط عنوان المدخل قيمة ذات معنى. استخدم {panelIndex} للموقع العام للمدخل و{visiblePanelIndex} لترتيبه بين المدخلات المرئية.",
      // "Type in a template for tab titles. Use {panelIndex} for an entry's general position and {visiblePanelIndex} for its order among visible entries. Insert these placeholders into the pattern to add automatic numbering."
      templateTabTitle: "اكتب قالبا لعناوين علامات التبويب. استخدم {panelIndex} للموضع العام للوحة و {visiblePanelIndex} لترتيبها بين اللوحات المرئية. قم بإدراج هذه العناصر النائبة في النموذج لإضافة ترقيم تلقائي.",
      // "A fallback text for tab titles that applies when the tab title pattern doesn't produce a meaningful value."
      tabTitlePlaceholder: "نص احتياطي لعناوين علامات التبويب يتم تطبيقه عندما لا ينتج نمط عنوان علامة التبويب قيمة ذات معنى.",
      // "This setting allows you to control the visibility of individual entries within the dynamic panel. Use the `{panel}` placeholder to reference the current entry in your expression."
      templateVisibleIf: "يتيح لك هذا الإعداد التحكم في رؤية اللوحات الفردية داخل اللوحة الديناميكية. استخدم العنصر النائب \"{panel}\" للإشارة إلى اللوحة الحالية في تعبيرك.",
      // "This setting is automatically inherited by all questions within this dynamic panel. If you want to override this setting, define title alignment rules for individual questions. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default)."
      titleLocation: "يتم توريث هذا الإعداد تلقائيا من خلال جميع الأسئلة داخل هذه اللوحة. إذا كنت تريد إلغاء هذا الإعداد، فحدد قواعد محاذاة العنوان للأسئلة الفردية. يطبق خيار \"الوراثة\" الإعداد على مستوى الصفحة (إذا تم تعيينه) أو على مستوى الاستطلاع (\"أعلى\" افتراضيا).",
      // "The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Under the panel title\" by default)."
      descriptionLocation: "يطبق خيار \"الوراثة\" الإعداد على مستوى الصفحة (إذا تم تعيينه) أو على مستوى الاستطلاع (\"تحت عنوان اللوحة\" افتراضيا).",
      // "Defines the position of a newly added entry. By default, new entries are added to the end. Select \"Next\" to insert a new entry after the current one."
      newPanelPosition: "يحدد موضع اللوحة المضافة حديثا. بشكل افتراضي ، تتم إضافة لوحات جديدة إلى النهاية. حدد \"التالي\" لإدراج لوحة جديدة بعد اللوحة الحالية.",
      // [Auto-translated] "Duplicates answers from the last entry and assigns them to the next added entry."
      copyDefaultValueFromLastEntry: "يكرر الإجابات من الإدخال الأخير ويعينها إلى الإدخال المضاف التالي.",
      // "Reference a question name to require a user to provide a unique response for this question in each entry."
      keyName: "قم بالإشارة إلى اسم سؤال لمطالبة المستخدم بتقديم إجابة فريدة لهذا السؤال في كل لوحة.",
      // [Auto-translated] "Triggers a confirmation prompt before removing an entry."
      confirmDelete: "لتشغيل مطالبة تأكيد قبل إزالة إدخال.",
      // [Auto-translated] "Specify an expression that calculates the number of entries. This expression overrides the \"Initial number of entries\" setting and is reevaluated whenever the values it references change. The result is limited by the \"Minimum number of entries\" and \"Maximum number of entries\" settings. While this expression is set, respondents cannot add or remove entries manually."
      panelCountExpression: "حدد تعبيرا يحسب عدد الإدخالات. هذا التعبير يتجاوز إعداد \"العدد الأولي للإدخالات\" ويعاد تقييمه كلما تغيرت القيم التي يشير إليها. النتيجة محدودة بإعدادات \"الحد الأدنى لعدد الإدخالات\" و\"الحد الأقصى لعدد الإدخالات\". أثناء تعيين هذا التعبير، لا يمكن للمشاركين إضافة أو إزالة الإدخالات يدويا.",
      // [Auto-translated] "Specifies the number of entries displayed on each page of the panel. `0` disables pagination and displays all entries."
      pageSize: "يحدد عدد الإدخالات المعروضة في كل صفحة من اللوحة. '0' يعطل تقسيم الصفحات ويعرض جميع الإدخالات.",
      // [Auto-translated] "Allows respondents to sort entries using the sort bar."
      allowSort: "يسمح للمشاركين بفرز الإدخالات باستخدام شريط الفرز.",
      // [Auto-translated] "Defines the initial entry order. Respondents can change it if sorting is allowed. When sorting by multiple questions, each question sorts entries within the order established by the preceding question. Drag questions to change their priority."
      sortCriteria: "يحدد ترتيب الإدخال الأولي. يمكن للمشاركين تغييره إذا كان الفرز مسموحا. عند الفرز حسب عدة أسئلة، يقوم كل سؤال بفرز المدخلات ضمن الترتيب الذي حدده السؤال السابق. اسحب الأسئلة لتغيير أولويتها.",
      // [Auto-translated] "Assigns numbers to questions nested within the dynamic panel."
      showQuestionNumbers: "تعيين أرقام للأسئلة المتداخلة داخل اللوحة الديناميكية."
    },
    matrixdynamic: {
      // [Auto-translated] "Allows respondents to sort rows by clicking column headers or using the sort bar."
      allowSort: "يسمح للمشاركين بفرز الصفوف بالنقر على رؤوس الأعمدة أو باستخدام شريط الفرز.",
      // [Auto-translated] "Defines the initial row order. Respondents can change it if sorting is allowed. When sorting by multiple columns, each column sorts rows within the order established by the preceding column. Drag columns to change their priority."
      sortCriteria: "يحدد ترتيب الصفوف الأولي. يمكن للمشاركين تغييره إذا كان الفرز مسموحا. عند الفرز حسب عدة أعمدة، يقوم كل عمود بفرز الصفوف ضمن الترتيب الذي حدده العمود السابق. اسحب الأعمدة لتغيير أولويتها.",
      // [Auto-translated] "\"Auto\" displays the sort bar only when the matrix has no sortable column headers: the headers are hidden, the matrix uses the mobile layout, or rows are transposed to columns. \"Always\" displays the sort bar even when sortable column headers are visible."
      showSortBar: "\"تلقائي\" يعرض شريط الفرز فقط عندما لا تحتوي المصفوفة على رؤوس أعمدة قابلة للفرز: تكون الرؤوس مخفية، أو تستخدم المصفوفة تخطيط المتحرك، أو تنقل الصفوف إلى أعمدة. \"دائما\" يعرض شريط الفرز حتى عندما تكون رؤوس الأعمدة القابلة للفرز مرئية.",
      // [Auto-translated] "Specify an expression that calculates the number of rows. This expression overrides the \"Initial number of rows\" setting and is reevaluated whenever the values it references change. The result is limited by the \"Minimum number of rows\" and \"Maximum number of rows\" settings. While this expression is set, respondents cannot add or remove rows manually."
      rowCountExpression: "حدد تعبيرا يحسب عدد الصفوف. هذا التعبير يتجاوز إعداد \"العدد الابتدائي للصفوف\" ويعاد تقييمه كلما تغيرت القيم التي يشير إليها. النتيجة محدودة بإعدادات \"الحد الأدنى لعدد الصفوف\" و\"الحد الأقصى لعدد الصفوف\". أثناء تعيين هذا التعبير، لا يمكن للمشاركين إضافة أو إزالة الصفوف يدويا.",
      // [Auto-translated] "Triggers a confirmation prompt before removing a row."
      confirmDelete: "يؤدي إلى تشغيل مطالبة تأكيد قبل إزالة صف.",
      // [Auto-translated] "Automatically expands the detail section when a new row is added to the matrix."
      detailPanelShowOnAdding: "يوسع قسم التفاصيل تلقائيا عند إضافة صف جديد إلى المصفوفة."
    },
    // [Auto-translated] "Specifies the number of rows displayed on each page of the matrix. `0` disables pagination and displays all rows."
    pageSize: "يحدد عدد الصفوف المعروضة على كل صفحة من المصفوفة. '0' يعطل تقسيم الصفحات ويعرض جميع الصفوف.",
    // [Auto-translated] "Specifies how many fields a respondent can sort by at once."
    maxSortLevel: "يحدد عدد الحقول التي يمكن للمجيب فرز بها في نفس الوقت.",
    // "Duplicates answers from the last row and assigns them to the next added dynamic row."
    copyDefaultValueFromLastEntry: "يكرر الإجابات من الصف الأخير ويعينها إلى الصف الديناميكي المضاف التالي.",
    // [Auto-translated] "This setting allows you to assign a default answer value based on an expression. The expression can include basic calculations - `{q1_id} + {q2_id}`, Boolean expressions, such as `{age} > 60`, and functions: `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc. The value determined by this expression serves as the initial default value that can be overridden by a respondent's manual input."
    defaultValueExpression: "يسمح لك هذا الإعداد بتعيين قيمة إجابة افتراضية استنادا إلى تعبير. يمكن أن يتضمن التعبير حسابات أساسية - '{q1_id} + {q2_id}' ، والتعبيرات المنطقية ، مثل '{age} > 60' ، والدوالات: 'iif ()' ، 'today ()' ، 'age ()' ، 'min ()' ، 'max ()' ، 'avg ()' ، إلخ. تعمل القيمة التي يحددها هذا التعبير كقيمة افتراضية أولية يمكن تجاوزها بواسطة الإدخال اليدوي للمستجيب.",
    // "Use the magic wand icon to set a conditional rule that determines when a respondent's input is reset to the value based on the \"Default value expression\" or \"Set value expression\" or to the \"Default answer\" value (if either is set)."
    resetValueIf: "استخدم أيقونة العصا السحرية لتعيين قاعدة شرطية تحدد متى تتم إعادة تعيين إدخال المستجيب إلى القيمة استنادا إلى \"تعبير القيمة الافتراضية\" أو \"تعيين تعبير القيمة\" أو إلى قيمة \"الإجابة الافتراضية\" (إذا تم تعيين أي منهما).",
    // "Use the magic wand icon to set a conditional rule that determines when to run the \"Set value expression\" and dynamically assign the resulting value as a response."
    setValueIf: "استخدم رمز العصا السحرية لتعيين قاعدة شرطية تحدد وقت تشغيل \"تعيين تعبير القيمة\" وتعيين القيمة الناتجة ديناميكيا كاستجابة.",
    // "Specify an expression that defines the value to be set when the conditions in the \"Set value if\" rule are met. The expression can include basic calculations - `{q1_id} + {q2_id}`, Boolean expressions, such as `{age} > 60`, and functions: `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc. The value determined by this expression can be overridden by a respondent's manual input."
    setValueExpression: "حدد تعبيرا يحدد القيمة المراد تعيينها عند استيفاء الشروط الواردة في قاعدة \"تعيين القيمة إذا\". يمكن أن يتضمن التعبير حسابات أساسية - '{q1_id} + {q2_id}' ، والتعبيرات المنطقية ، مثل '{age} > 60' ، والدوالات: 'iif ()' ، 'today ()' ، 'age ()' ، 'min ()' ، 'max ()' ، 'avg ()' ، إلخ. يمكن تجاوز القيمة التي يحددها هذا التعبير بواسطة الإدخال اليدوي للمستجيب.",
    // "Survey Creator allows you to manually adjust the inline widths of form elements to control the layout. If this doesn't produce the desired outcome, you can enable the grid layout, which structures form elements using a column-based system. To configure layout columns, select a page or panel and use the \"Question Settings\" → \"Grid columns\" table. To adjust how many columns a question spans, select it and set the desired value in the \"Layout\" → \"Column span\" field."
    gridLayoutEnabled: "يسمح لك Survey Creator بضبط العروض المضمنة لعناصر النموذج يدويا للتحكم في التخطيط. إذا لم يؤد ذلك إلى النتيجة المرجوة، فيمكنك تمكين تخطيط الشبكة، الذي يقوم ببناء عناصر التشكيل باستخدام نظام قائم على الأعمدة. لتكوين أعمدة التخطيط، حدد صفحة أو لوحة واستخدم جدول \"إعدادات الأسئلة\" → \"أعمدة الشبكة\". لضبط عدد الأعمدة التي يمتد إليها السؤال، حدده وقم بتعيين القيمة المطلوبة في حقل \"التخطيط\" → \"امتداد العمود\".",
    question: {
      // "A question ID that is not visible to respondents."
      name: "معرف سؤال غير مرئي للمستجيبين.",
      // "Type a question subtitle."
      description: "اكتب عنوانا فرعيا للسؤال.",
      // "Use the magic wand icon to set a conditional rule that determines question visibility."
      visibleIf: "استخدم أيقونة العصا السحرية لتعيين قاعدة شرطية تحدد رؤية السؤال.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the question."
      enableIf: "استخدم أيقونة العصا السحرية لتعيين قاعدة شرطية تعطل وضع القراءة فقط للسؤال.",
      // "Use the magic wand icon to set a conditional rule that prevents survey advancing or submission unless the question received an answer."
      requiredIf: "استخدم أيقونة العصا السحرية لتعيين قاعدة شرطية تمنع تقدم الاستطلاع أو إرساله ما لم يتلق السؤال إجابة.",
      // [Auto-translated] "Unselect to display the question in one line with the previous question or panel. The setting doesn't apply if the question is the first element in your form."
      startWithNewLine: "قم بإلغاء التحديد لعرض السؤال في سطر واحد مع السؤال أو اللوحة السابقة. لا ينطبق الإعداد إذا كان السؤال هو العنصر الأول في النموذج الخاص بك.",
      // "Repositions the question to the end of a selected page."
      page: "تغيير موضع السؤال إلى نهاية الصفحة المحددة.",
      // "Choose from: \"Expanded\" - the question box is displayed in full and can be collapsed; \"Collapsed\" - the question box displays only the title and description and can be expanded; \"Locked\" - the question box is displayed in full and cannot be collapsed."
      state: "اختر من بين: \"موسع\" - يتم عرض مربع السؤال بالكامل ويمكن طيه ؛ \"مطوي\" - يعرض مربع الأسئلة العنوان والوصف فقط ويمكن توسيعه ؛ \"مقفل\" - يتم عرض مربع الأسئلة بالكامل ولا يمكن طيه.",
      // "Overrides title alignment rules defined on a panel, page, or survey level. When set to \"Hidden\", it also hides question descriptions. The \"Inherit\" option applies any higher-level settings (if set) or survey-level setting (\"Top\" by default)."
      titleLocation: "يتجاوز قواعد محاذاة العنوان المحددة على مستوى اللوحة أو الصفحة أو الاستطلاع. يطبق خيار \"الوراثة\" أي إعدادات ذات مستوى أعلى (إذا تم تعيينها) أو إعداد على مستوى الاستطلاع (\"أعلى\" افتراضيا).",
      // "The \"Inherit\" option applies the survey-level setting (\"Under the question title\" by default)."
      descriptionLocation: "يطبق خيار \"الوراثة\" الإعداد على مستوى الاستطلاع (\"ضمن عنوان السؤال\" افتراضيا).",
      // "Sets the location of an error message in relation to the question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box. The \"Inherit\" option applies the survey-level setting (\"Top\" by default)."
      errorLocation: "تعيين موقع رسالة خطأ فيما يتعلق بالسؤال مع إدخال غير صالح. اختر بين: \"أعلى\" - يتم وضع نص خطأ في أعلى مربع السؤال ؛ \"أسفل\" - يتم وضع نص خطأ في أسفل مربع السؤال. يطبق خيار \"الوراثة\" إعداد مستوى الاستطلاع (\"أعلى\" افتراضيا).",
      // "Adds space or margin between the question content and the left border of the question box."
      indent: "إضافة مسافة أو هامش بين محتوى السؤال والحد الأيسر لمربع السؤال.",
      // "Sets the width of the question in proportion to other survey elements in the same line. Accepts CSS values (px, %, in, pt, etc.)."
      width: "يضبط عرض السؤال بما يتناسب مع عناصر الاستطلاع الأخرى في نفس السطر. يقبل قيم CSS (px ، ٪ ، in ، pt ، إلخ).",
      // "Choose from: \"On lost focus\" - the value is updated when the input field loses focus; \"While typing\" - the value is updated in real-time, as users are typing. The \"Inherit\" option applies the survey-level setting (\"On lost focus\" by default)."
      textUpdateMode: "اختر من بين: \"عند فقدان التركيز\" - يتم تحديث القيمة عندما يفقد حقل الإدخال التركيز ؛ \"أثناء الكتابة\" - يتم تحديث القيمة في الوقت الفعلي ، حيث يكتب المستخدمون. يطبق خيار \"الوراثة\" إعداد مستوى الاستطلاع (\"عند فقدان التركيز\" افتراضيا).",
      // [Auto-translated] "You can use any web service as a data source for multiple-choice questions. To populate choice values, enter the URL of the service providing the data."
      url: "يمكنك استخدام أي خدمة ويب كمصدر بيانات لأسئلة الاختيار من متعدد. لتعبئة قيم الاختيار، أدخل عنوان URL للخدمة التي توفر البيانات.",
      // [Auto-translated] "A comparison operation used to filter the drop-down list."
      searchMode: "عملية مقارنة تستخدم لتصفية القائمة المنسدلة.",
      // [Auto-translated] "Long texts in choice options will automatically generate line breaks to fit within the drop-down menu. Unselect if you want the texts to clip."
      textWrapEnabled: "ستنشئ النصوص الطويلة في خيارات الاختيار فواصل أسطر تلقائيا لتلائم القائمة المنسدلة. قم بإلغاء تحديد ما إذا كنت تريد قص النصوص.",
      // [Auto-translated] "Specifies how many columns this question spans within the grid layout."
      effectiveColSpan: "يحدد عدد الأعمدة التي يمتد إليها هذا السؤال داخل تخطيط الشبكة.",
      // [Auto-translated] "Specifies how the question appears when it is read-only. \"Read-Only\" displays the question with its usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the parent panel, page, or survey (\"Read-Only\" by default)."
      readOnlyMode: "يحدد كيف يظهر السؤال عندما يكون للقراءة فقط. يعرض \"القراءة فقط\" السؤال مع أدوات التحكم المعتادة في الإدخال، ولكن معطلة للتحرير. \"العرض\" تعرض الإجابات كنص أو عناصر غير تفاعلية أخرى. \"الوراثة\" تستخدم الوضع المعين للوحة الأم أو الصفحة أو الاستبيان (\"للقراءة فقط\" افتراضيا).",
      // [Auto-translated] "Displays hints for available keyboard actions below this question. The \"Inherit\" option applies the survey-level setting."
      showKeyboardHints: "يعرض تلميحات لإجراءات لوحة المفاتيح المتاحة أسفل هذا السؤال. خيار \"الوراثة\" يطبق إعداد مستوى المسح."
    },
    surveyvalidator: {
      // "Use the magic wand icon to define when the question's value is considered valid."
      expression: "استخدم أيقونة العصا السحرية لتحديد متى تعتبر قيمة السؤال صالحة.",
      // [Auto-translated] "Errors block progress until resolved. Warnings highlight issues but allow to continue. Informational notes offer additional context or neutral guidance. When using warnings or informational notes, we recommend enabling immediate validation: \"Survey\" → \"Validation\" → \"Run validation\" → \"After an answer has changed\"."
      notificationType: "تمنع الأخطاء التقدم حتى يتم حلها. تبرز التحذيرات المشكلات ولكنها تسمح بالمتابعة. توفر الملاحظات الإعلامية سياقا إضافيا أو إرشادات محايدة. عند استخدام التحذيرات أو الملاحظات الإعلامية، نوصي بتمكين التحقق الفوري: \"الاستطلاع\" → \"التحقق من الصحة\" → \"تشغيل التحقق من الصحة\" → \"بعد تغيير الإجابة\"."
    },
    signaturepad: {
      // "Sets the width of the displayed signature area and the resulting image."
      signatureWidth: "يضبط عرض مساحة التوقيع المعروضة والصورة الناتجة.",
      // "Sets the height of the displayed signature area and the resulting image."
      signatureHeight: "يضبط ارتفاع مساحة التوقيع المعروضة والصورة الناتجة.",
      // "Select if you want the signature area to fill all available space within the question box while maintaining the default 3:2 aspect ratio. When custom width and height values are set, the setting will keep the aspect ratio of these dimensions."
      signatureAutoScaleEnabled: "حدد ما إذا كنت تريد أن تملأ منطقة التوقيع كل المساحة المتوفرة داخل مربع السؤال مع الحفاظ على نسبة العرض إلى الارتفاع الافتراضية 3:2. عند تعيين قيم العرض والارتفاع المخصصة، سيحتفظ الإعداد بنسبة العرض إلى الارتفاع لهذه الأبعاد."
    },
    file: {
      // "Specifies the display height of uploaded images in the preview and the actual height of images taken with the camera. In single file upload mode, the display height is limited by the preview area; in multiple file upload mode, it is limited by the thumbnail area."
      imageHeight: "يحدد ارتفاع عرض الصور التي تم تحميلها في المعاينة والارتفاع الفعلي للصور الملتقطة بالكاميرا. في وضع تحميل الملف الفردي ، يكون ارتفاع العرض محدودا بمنطقة المعاينة. في وضع تحميل الملفات المتعددة ، يتم تقييده بمنطقة الصورة المصغرة.",
      // "Specifies the display width of uploaded images in the preview and the actual width of images taken with the camera. In single file upload mode, the display width is limited by the preview area; in multiple file upload mode, it is limited by the thumbnail area."
      imageWidth: "يحدد عرض عرض الصور التي تم تحميلها في المعاينة والعرض الفعلي للصور الملتقطة بالكاميرا. في وضع تحميل الملف الفردي ، يكون عرض العرض محدودا بمنطقة المعاينة. في وضع تحميل الملفات المتعددة ، يتم تقييده بمنطقة الصورة المصغرة.",
      // [Auto-translated] "Displays thumbnail previews for uploaded files when possible. Unselect if you want to show file icons instead."
      allowImagesPreview: "يعرض معاينات الصور المصغرة للملفات التي تم تحميلها عندما يكون ذلك ممكنا. قم بإلغاء تحديد ما إذا كنت تريد إظهار رموز الملفات بدلا من ذلك.",
      // [Auto-translated] "Triggers a prompt asking to confirm the file deletion."
      confirmDelete: "يفعل ذلك طلب تأكيد حذف الملف."
    },
    image: {
      // "The \"Auto\" option automatically determines the suitable mode for display - Image, Video, or YouTube - based on the source URL provided."
      contentMode: "يحدد الخيار \"تلقائي\" تلقائيا الوضع المناسب للعرض - الصورة أو الفيديو أو YouTube - بناء على عنوان URL المصدر المقدم."
    },
    imagepicker: {
      // [Auto-translated] "Overrides the minimum and maximum height values."
      imageHeight: "يتخطى قيم الحد الأدنى والحد الأقصى للارتفاع.",
      // [Auto-translated] "Overrides the minimum and maximum width values."
      imageWidth: "يتخطى قيم الحد الأدنى والحد الأقصى للعرض.",
      // [Auto-translated] "\"Value\" serves as an item ID used in conditional rules; \"Text\" is displayed to respondents."
      choices: "\"القيمة\" بمثابة معرف عنصر يستخدم في القواعد الشرطية؛ يتم عرض \"النص\" للمستجيبين.",
      // "Choose between \"Image\" and \"Video\" to set the content mode of the media selector. If \"Image\" is selected, ensure that all options provided are image files in the following formats: JPEG, GIF, PNG, APNG, SVG, BMP, ICO. Similarly, if \"Video\" is selected, ensure that all options are direct links to video files in the following formats: MP4, MOV, WMV, FLV, AVI, MKV. Please note that YouTube links are not supported for video options."
      contentMode: "اختر بين \"صورة\" و \"فيديو\" لتعيين وضع المحتوى لمحدد الوسائط. إذا تم تحديد \"صورة\" ، فتأكد من أن جميع الخيارات المتوفرة هي ملفات صور بالتنسيقات التالية: JPEG و GIF و PNG و APNG و SVG و BMP و ICO. وبالمثل ، إذا تم تحديد \"فيديو\" ، فتأكد من أن جميع الخيارات هي روابط مباشرة لملفات الفيديو بالتنسيقات التالية: MP4 و MOV و WMV و FLV و AVI و MKV. يرجى ملاحظة أن روابط YouTube غير مدعومة لخيارات الفيديو."
    },
    comment: {
      // [Auto-translated] "Sets the number of displayed lines in the input field. If the input takes up more lines, the scroll bar will appear."
      rows: "لتعيين عدد الخطوط المعروضة في حقل الإدخال. إذا كان الإدخال يشغل المزيد من الأسطر، فسيظهر شريط التمرير."
    },
    // survey templates
    survey: {
      // "Select if you want to prevent respondents from filling out your survey."
      readOnly: "حدد ما إذا كنت تريد منع المستجيبين من ملء الاستطلاع الخاص بك.",
      // [Auto-translated] "Specifies how read-only questions appear, including on the preview page. \"Read-Only\" (default) displays questions with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements."
      readOnlyMode: "يحدد كيف تظهر الأسئلة للقراءة فقط، بما في ذلك صفحة المعاينة. \"القراءة فقط\" (الافتراضية) يعرض الأسئلة التي تحتوي على أدوات التحكم المعتادة في الإدخال، ولكن يتم تعطيلها للتحرير. \"العرض\" يعرض الإجابات كنص أو عناصر غير تفاعلية أخرى.",
      // "Sets the location of the progress bar. The \"Auto\" value displays the progress bar above or below the survey header."
      progressBarLocation: "لتعيين موقع شريط التقدم. تعرض القيمة \"تلقائي\" شريط التقدم أعلى رأس الاستطلاع أو أسفله."
    },
    filter: {
      // [Auto-translated] "Select a Multi-Select Matrix or Dynamic Matrix to filter its rows, or a Dynamic Panel to filter its entries."
      targetQuestion: "اختر مصفوفة متعددة التحديد أو مصفوفة ديناميكية لتصفية صفوفها، أو لوحة ديناميكية لتصفية إدخالاتها.",
      // [Auto-translated] "When you select a question under **Question to filter**, Survey Creator adds its visible matrix columns or panel questions as filter fields. Remove fields to exclude them from filtering and search. You can also add fields based on hidden columns or questions."
      fields: "عند اختيار سؤال تحت **سؤال للتصفية**، يضيف منشئ الاستطلاع أعمدة المصفوفة المرئية أو أسئلة اللوحة كحقول تصفيت. قم بإزالة الحقول لاستبعادها من التصفية والبحث. يمكنك أيضا إضافة حقول بناء على أعمدة أو أسئلة مخفية.",
      // [Auto-translated] "The preset applied when the survey starts."
      defaultPreset: "الإعداد المسبق الذي يطبق عند بدء الاستبيان.",
      // [Auto-translated] "The search bar looks for matches in the selected fields. Leave empty to search in all available fields."
      searchFields: "يبحث شريط البحث عن تطابقات في الحقول المحددة. اترك فارغا للبحث في جميع الحقول المتاحة."
    },
    filterpreset: {
      // [Auto-translated] "Use field names in curly brackets, for example: {price} < 20 and {category} anyof ['Beverages']."
      expression: "استخدم أسماء الحقول بين قوسين ملتفة، على سبيل المثال: {price} < 20 و {category} أي من ['مشروبات']."
    },
    filterfield: {
      // [Auto-translated] "Select the operators users can apply when filtering by this field. Leave empty to offer all operators supported by the field type."
      operators: "اختر المشغلين الذين يمكن للمستخدمين تطبيقهم عند التصفية حسب هذا الحقل. اترك فارغا لعرض جميع المشغلين المدعومين من نوع الحقل."
    },
    matrixdropdowncolumn: {
      // "A column ID that is not visible to respondents."
      name: "معرف عمود غير مرئي للمستجيبين.",
      // "When enabled for a column, a respondent is required to provide a unique response for each question within this column."
      isUnique: "عند تمكين عمود، يطلب من المستجيب تقديم إجابة فريدة لكل سؤال داخل هذا العمود.",
      // "Sets the number of displayed lines in the input field. If the input takes up more lines, the scroll bar will appear."
      rows: "يضبط عدد الأسطر المعروضة في حقل الإدخال. إذا كان الإدخال يشغل المزيد من الأسطر ، فسيظهر شريط التمرير.",
      // "Use the magic wand icon to set a conditional rule that determines column visibility."
      visibleIf: "استخدم أيقونة العصا السحرية لتعيين قاعدة شرطية تحدد رؤية العمود.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the column."
      enableIf: "استخدم أيقونة العصا السحرية لتعيين قاعدة شرطية تعطل وضع القراءة فقط للعمود.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "استخدم أيقونة العصا السحرية لتعيين قاعدة شرطية تمنع إرسال الاستطلاع ما لم يكن لسؤال واحد متداخل على الأقل إجابة.",
      // "When selected, creates an individual column for each choice option."
      showInMultipleColumns: "عند تحديده، ينشئ عمود منفرد لكل خيار اختيار.",
      // [Auto-translated] "Arranges choice options in a multi-column layout. When set to 0, the options are displayed in a single line. When set to -1, the actual value is inherited from the \"Nested column count\" property of the parent matrix."
      colCount: "ترتيب خيارات الاختيار في تخطيط متعدد الأعمدة. عند التعيين إلى 0 ، يتم عرض الخيارات في سطر واحد. عند التعيين إلى -1، يتم توريث القيمة الفعلية من الخاصية \"عدد الأعمدة المتداخلة\" للمصفوفة الأصلية.",
      // [Auto-translated] "Specifies how cells in this column appear when they are read-only. \"Read-Only\" displays the cells with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the matrix or survey (\"Read-Only\" by default)."
      readOnlyMode: "يحدد كيف تظهر الخلايا في هذا العمود عندما تكون للقراءة فقط. يعرض \"القراءة فقط\" الخلايا التي تحتوي على أدوات التحكم المعتادة في الإدخال، ولكن معطلة للتحرير. \"العرض\" تعرض الإجابات كنص أو عناصر غير تفاعلية أخرى. يستخدم \"الوراثة\" الوضع المعين للمصفوفة أو المسح (\"للقراءة فقط\" افتراضيا)."
    },
    slider: {
      // "The lowest number that users can select."
      min: "أقل رقم يمكن للمستخدمين تحديده.",
      // "The highest number that users can select."
      max: "أعلى رقم يمكن للمستخدمين تحديده.",
      // "The interval between selectable scale values. For example, a step of 5 will allow users to select 0, 5, 10, etc."
      step: "الفاصل الزمني بين قيم المقياس القابلة للتحديد. على سبيل المثال ، ستسمح الخطوة 5 للمستخدمين بتحديد 0 و 5 و 10 وما إلى ذلك.",
      // "The minimum distance between the slider thumbs a user can set."
      minRangeLength: "الحد الأدنى للمسافة بين إبهام شريط التمرير الذي يمكن للمستخدم تعيينه.",
      // "The maximum distance between the slider thumbs a user can set."
      maxRangeLength: "الحد الأقصى للمسافة بين إبهام شريط التمرير الذي يمكن للمستخدم تعيينه.",
      // "Specifies how many scale labels to generate. A value of -1 means the number is calculated automatically based on the Min value and Max value."
      labelCount: "يحدد عدد تسميات المقياس المطلوب إنشاؤها. تعني القيمة -1 أن الرقم يتم حسابه تلقائيا بناء على القيمة الدنيا والقيمة القصوى.",
      // "Use `{0}` as a placeholder for the actual value."
      labelFormat: "استخدم \"{0}\" كعنصر نائب للقيمة الفعلية.",
      // "Allows you to define custom labels at specific values and optionally assign corresponding text to them (e.g., 0 = \"Poor\", 100 = \"Excellent\")."
      customLabels: "يسمح لك بتحديد تسميات مخصصة بقيم محددة وتعيين النص المقابل لها اختياريا (على سبيل المثال، 0 = \"ضعيف\"، 100 = \"ممتاز\").",
      // "Use `{0}` as a placeholder for the actual value."
      tooltipFormat: "استخدم \"{0}\" كعنصر نائب للقيمة الفعلية.",
      // "Allows users to move one thumb past the other."
      allowSwap: "يسمح للمستخدمين بتحريك إبهام واحد إلى ما بعد الآخر.",
      // [Auto-translated] "Displays a button that clears the selected slider value and sets it to undefined."
      allowClear: "يعرض زرا يقوم بمسح قيمة شريط التمرير المحددة وتعيينها إلى غير محدد.",
      // "Defines the slider's minimum value dynamically using an expression. Supports basic calculations (e.g, `{q1_id} + {q2_id}`), Boolean logic (e.g., `{age} > 60`), and functions like `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, and more."
      minValueExpression: "يحدد الحد الأدنى لقيمة شريط التمرير ديناميكيا باستخدام تعبير. يدعم العمليات الحسابية الأساسية (على سبيل المثال ، '{q1_id} + {q2_id}') ، والمنطق المنطقي (على سبيل المثال ، '{age} > 60') ، ووظائف مثل 'iif ()' و 'today ()' و 'age ()' و 'min ()' و 'max()' و 'avg ()' والمزيد.",
      // "Defines the slider's maximum value dynamically using an expression. Supports basic calculations (e.g, `{q1_id} + {q2_id}`), Boolean logic (e.g., `{age} > 60`), and functions like `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, and more."
      maxValueExpression: "يحدد القيمة القصوى لشريط التمرير ديناميكيا باستخدام تعبير. يدعم العمليات الحسابية الأساسية (على سبيل المثال ، '{q1_id} + {q2_id}') ، والمنطق المنط��ي (على سبيل المثال ، '{age} > 60') ، ووظائف مثل 'iif ()' و 'today ()' و 'age ()' و 'min ()' و 'max()' و 'avg ()' والمزيد."
    },
    // [Auto-translated] "Makes this choice exclusive. When selected by a user, it will automatically deselect all other options in the question."
    isExclusive: "يجعل هذا الاختيار حصريا. عند تحديده من قبل مستخدم، سيتم إلغاء تحديد جميع الخيارات الأخرى في السؤال تلقائيا.",
    matrixcolumn: {
      // [Auto-translated] "Makes checkboxes in this column exclusive. When selected by a user, they will automatically deselect all other checkboxes in the same row."
      isExclusive: "يجعل مربعات الاختيار في هذا العمود حصرية. عند تحديده من قبل مستخدم ، سيقوم تلقائيا بإلغاء تحديد جميع مربعات الاختيار الأخرى في نفس الصف."
    },
    // [Auto-translated] "Select if uppercase and lowercase letters in the regular expression must be treated as equivalent."
    caseInsensitive: "حدد ما إذا كان يجب التعامل مع الأحرف الكبيرة والصغيرة في التعبير العادي على أنها مكافئة.",
    // "Choose from: \"Static\" - sets a fixed width; \"Responsive\" - makes the survey occupy the full width of the screen; \"Auto\" - applies either of the two depending on the question types used."
    widthMode: "اختر من بين: \"ثابت\" - يحدد عرضا ثابتا ؛ \"متجاوب\" - يجعل الاستطلاع يشغل العرض الكامل للشاشة ؛ \"تلقائي\" - ينطبق على أي من الاثنين اعتمادا على أنواع الأسئلة المستخدمة.",
    // [Auto-translated] "Assign a unique cookie value for your survey. The cookie will be set in a respondent's browser upon survey completion to prevent repetitive survey submissions."
    cookieName: "قم بتعيين قيمة ملف تعريف ارتباط فريدة للاستطلاع الخاص بك. سيتم تعيين ملف تعريف الارتباط في متصفح المستجيب عند اكتمال الاستطلاع لمنع عمليات إرسال الاستطلاع المتكررة.",
    // [Auto-translated] "Paste an image link (no size limits) or click the folder icon to browse a file from your computer (up to 64KB)."
    logo: "الصق رابط صورة (بلا حدود للحجم) أو انقر فوق رمز المجلد لاستعراض ملف من جهاز الكمبيوتر الخاص بك (حتى 64 كيلوبايت).",
    // [Auto-translated] "Sets a logo width in CSS units (px, %, in, pt, etc.)."
    logoWidth: "يضبط عرض الشعار بوحدات CSS (px ، ٪ ، in ، pt ، إلخ).",
    // [Auto-translated] "Sets a logo height in CSS units (px, %, in, pt, etc.)."
    logoHeight: "يضبط ارتفاع الشعار في وحدات CSS (px ، ٪ ، in ، pt ، إلخ).",
    // "Choose from: \"None\" - image maintains its original size; \"Contain\" - image is resized to fit while maintaining its aspect ratio; \"Cover\" - image fills the entire box while maintaining its aspect ratio; \"Fill\" - image is stretched to fill the box without maintaining its aspect ratio."
    logoFit: "اختر من بين: \"لا شيء\" - تحافظ الصورة على حجمها الأصلي ؛ \"احتواء\" - يتم تغيير حجم الصورة لتلائم مع الحفاظ على نسبة العرض إلى الارتفاع ؛ \"الغلاف\" - تملأ الصورة المربع بأكمله مع الحفاظ على نسبة العرض إلى الارتفاع ؛ \"تعبئة\" - يتم تمديد الصورة لملء المربع دون الحفاظ على نسبة العرض إلى الارتفاع.",
    // [Auto-translated] "Select if you want the survey to auto-advance to the next page once a respondent has answered all questions on the current page. This feature won't apply if the last question on the page is open-ended or allows multiple answers."
    autoAdvanceEnabled: "حدد ما إذا كنت تريد أن يتقدم الاستطلاع تلقائيا إلى الصفحة التالية بمجرد إجابة المستجيب على جميع الأسئلة في الصفحة الحالية. لن يتم تطبيق هذه الميزة إذا كان السؤال الأخير على الصفحة مفتوحا أو يسمح بإجابات متعددة.",
    // [Auto-translated] "Select if you want the survey to complete automatically after a respondent answers all questions."
    autoAdvanceAllowComplete: "حدد ما إذا كنت تريد إكمال الاستطلاع تلقائيا بعد أن يجيب المستجيب على جميع الأسئلة.",
    // [Auto-translated] "Sets the visibility of navigation buttons on a page."
    showNavigationButtons: "لتعيين رؤية أزرار التنقل على الصفحة.",
    // [Auto-translated] "Sets the location of navigation buttons on a page."
    navigationButtonsLocation: "لتعيين موقع أزرار التنقل على الصفحة.",
    // [Auto-translated] "Enable the preview page with all or answered questions only."
    showPreviewBeforeComplete: "قم بتمكين صفحة المعاينة مع جميع الأسئلة أو الإجابة عليها فقط.",
    // [Auto-translated] "Adds the preview page as the last step to the table of contents and to the progress bar of the \"Completed pages\" type."
    showPreviewInNavigation: "يضيف صفحة المعاينة كخطوة أخيرة إلى جدول المحتويات وإلى شريط التقدم من نوع \"الصفحات المكتملة\".",
    // "Applies to all questions within the survey. This setting can be overridden by title alignment rules at lower levels: panel, page, or question. A lower-level setting will override those on a higher level."
    questionTitleLocation: "ينطبق على جميع الأسئلة داخل الاستطلاع. يمكن تجاوز هذا الإعداد من خلال قواعد محاذاة العنوان في المستويات الأدنى: اللوحة أو الصفحة أو السؤال. سيتجاوز إعداد المستوى الأدنى تلك الموجودة في المستوى الأعلى.",
    // [Auto-translated] "A symbol or a sequence of symbols indicating that an answer is required."
    requiredMark: "رمز أو سلسلة من الرموز تشير إلى أن الإجابة مطلوبة.",
    // [Auto-translated] "Enter a number or letter with which you want to start numbering."
    questionStartIndex: "أدخل رقما أو حرفا تريد بدء الترقيم به.",
    // "Sets the location of an error message in relation to the question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box."
    questionErrorLocation: "تعيين موقع رسالة خطأ فيما يتعلق بالسؤال مع إدخال غير صالح. اختر بين: \"أعلى\" - يتم وضع نص خطأ في أعلى مربع السؤال ؛ \"أسفل\" - يتم وضع نص خطأ في أسفل مربع السؤال.",
    // [Auto-translated] "Select if you want the first input field on each page ready for text entry."
    autoFocusFirstQuestion: "حدد ما إذا كنت تريد أن يكون حقل الإدخال الأول في كل صفحة جاهزا لإدخال النص.",
    // [Auto-translated] "Displays letters (A, B, C, ...) next to choices in Radio Button Group, Checkboxes, and Image Picker questions. Respondents can select choices by pressing the corresponding letter keys. You can override this setting for individual questions."
    choiceShortcutsEnabled: "يعرض الحروف (A, B, C, ...) بجانب الخيارات في مجموعة أزرار الراديو، ومربعات الاختيار، وأسئلة اختيار الصور. يمكن للمشاركين اختيار الخيارات بالضغط على مفاتيح الحروف المقابلة. يمكنك تجاوز هذا الإعداد للأسئلة الفردية.",
    checkboxbase: {
      // [Auto-translated] "Displays letters (A, B, C, ...) next to choices and lets respondents select them by pressing the corresponding letter keys. The \"Inherit\" option uses the survey-level setting."
      choiceShortcutsEnabled: "يعرض الحروف (A, B, C, ...) بجانب الخيارات ويسمح للمشاركين باختيارها بالضغط على مفاتيح الحروف المقابلة. يستخدم خيار \"الوراثة\" إعداد مستوى المسح."
    },
    // [Auto-translated] "Displays hints for available keyboard actions below questions. You can override this setting for individual questions."
    showKeyboardHints: "يعرض تلميحات لإجراءات لوحة المفاتيح المتاحة أسفل الأسئلة. يمكنك تجاوز هذا الإعداد للأسئلة الفردية.",
    // "Keeps the original order of questions or randomizes them. The effect of this setting is only visible in the Preview tab."
    questionOrder: "يحافظ على الترتيب الأصلي للأسئلة أو يحولها عشوائيا. يكون تأثير هذا الإعداد مرئيا فقط في علامة التبويب معاينة.",
    // [Auto-translated] "For text entry questions only."
    maxTextLength: "لأسئلة إدخال النص فقط.",
    // [Auto-translated] "For question comments only."
    maxCommentLength: "لتعليقات الأسئلة فقط.",
    // [Auto-translated] "Sets the number of displayed lines in text areas for question comments. If the input takes up more lines, the scroll bar appears."
    commentAreaRows: "لتعيين عدد الأسطر المعروضة في مناطق النص لتعليقات الأسئلة. إذا كان الإدخال يشغل المزيد من الأسطر، فسيظهر شريط التمرير.",
    // [Auto-translated] "Select if you want question comments and Long Text questions to auto-grow in height based on the entered text length."
    autoGrowComment: "حدد ما إذا كنت تريد زيادة تعليقات الأسئلة وأسئلة النص الطويل تلقائيا في الارتفاع بناء على طول النص الذي تم إدخاله.",
    // [Auto-translated] "For question comments and Long Text questions only."
    allowResizeComment: "لتعليقات الأسئلة وأسئلة النص الطويل فقط.",
    // [Auto-translated] "Custom variables serve as intermediate or auxiliary variables used in form calculations. They take respondent inputs as source values. Each custom variable has a unique name and an expression it's based on."
    calculatedValues: "تعمل المتغيرات المخصصة كمتغيرات وسيطة أو مساعدة تستخدم في حسابات النماذج. يأخذون مدخلات المستجيبين كقيم مصدر. كل متغير مخصص له اسم فريد وتعبير يعتمد عليه.",
    // [Auto-translated] "Select if you wish the calculated value of the expression to be saved along with survey results."
    includeIntoResult: "حدد ما إذا كنت ترغب في حفظ القيمة المحسوبة للتعبير مع نتائج الاستطلاع.",
    // [Auto-translated] "When selected, the value stays empty until the respondent completes the survey. Leave this setting off if the value needs to update as answers change, or if a condition, trigger, or other expression uses it during the survey."
    calculateOnComplete: "عند تحديدها، تبقى القيمة فارغة حتى يكمل المستجيب الاستبيان. اترك هذا الإعداد مغلقا إذا كانت القيمة بحاجة إلى تحديث مع تغير الإجابات، أو إذا استخدمها شرط أو محفز أو تعبير آخر أثناء الاستبيان.",
    // "A trigger is an event or condition that is based on an expression. Once the expression is evaluated to \"true\", a trigger sets off an action. Such an action can optionally have a target question it affects."
    triggers: "المشغل هو حدث أو شرط يستند إلى تعبير. بمجرد تقييم التعبير إلى \"صواب\" ، يطلق المشغل إجراء. يمكن أن يكون لمثل هذا الإجراء اختياريا سؤال مستهدف يؤثر عليه.",
    // [Auto-translated] "Choose whether or not to clear values for questions hidden by conditional logic and when to do it."
    clearInvisibleValues: "اختر ما إذا كنت تريد مسح قيم الأسئلة المخفية بواسطة المنطق الشرطي ومتى تريد القيام بذلك أم لا.",
    // "Choose from: \"On lost focus\" - the value is updated when the input field loses focus; \"While typing\" - the value is updated in real-time, as users are typing."
    textUpdateMode: "اختر من بين: \"عند فقدان التركيز\" - يتم تحديث القيمة عندما يفقد حقل الإدخال التركيز ؛ \"أثناء الكتابة\" - يتم تحديث القيمة في الوقت الفعلي ، حيث يكتب المستخدمون.",
    // [Auto-translated] "The left value serves as a column ID used in conditional rules, the right value is displayed to respondents."
    columns: "تعمل القيمة اليسرى كمعرف عمود مستخدم في القواعد الشرطية ، ويتم عرض القيمة الصحيحة للمستجيبين.",
    // "The left value serves as a row ID used in conditional rules, the right value is displayed to respondents."
    rows: "تعمل القيمة اليسرى كمعرف صف مستخدم في القواعد الشرطية ، ويتم عرض القيمة الصحيحة للمستجيبين.",
    // [Auto-translated] "Accepts CSS values (px, %, in, pt, etc.)."
    columnMinWidth: "يقبل قيم CSS (px ، ٪ ، in ، pt ، إلخ).",
    // [Auto-translated] "Accepts CSS values (px, %, in, pt, etc.)."
    rowTitleWidth: "يقبل قيم CSS (px ، ٪ ، in ، pt ، إلخ).",
    // [Auto-translated] "Visible only if at least one column displays total values set with \"Aggregation method\" or \"Total value expression\"."
    totalText: "مرئي فقط إذا كان عمود واحد على الأقل يعرض القيم الإجمالية التي تم تعيينها باستخدام \"أسلوب التجميع\" أو \"تعبير القيمة الإجمالية\".",
    // "Sets the location of an error message in relation to a cell with invalid input. The \"Inherit\" option applies the setting from the \"Error message alignment\" property."
    cellErrorLocation: "تعيين موقع رسالة خطأ فيما يتعلق بخلية ذات إدخال غير صالح. يطبق خيار \"الوراثة\" الإعداد من خاصية \"محاذاة رسالة الخطأ\".",
    // "Sets the location of error messages for questions nested in detail sections. The \"Inherit\" option applies the setting from the \"Error message alignment\" property."
    detailErrorLocation: "تعيين موقع رسائل الخطأ للأسئلة المتداخلة في أقسام التفاصيل. يطبق خيار \"الوراثة\" الإعداد من خاصية \"محاذاة رسالة الخطأ\".",
    // "When the \"Prevent duplicate responses\" property is enabled, a respondent attempting to submit a duplicate entry will receive the following error message."
    keyDuplicationError: "عند تمكين الخاصية \"منع الاستجابات المكررة\"، سيتلقى مستجيب يحاول إرسال إدخال مكرر رسالة الخطأ التالية.",
    matrixdropdown: {
      // [Auto-translated] "When the \"Prevent duplicate responses\" property is enabled for a matrix column, a respondent attempting to submit a duplicate entry will receive the following error message."
      keyDuplicationError: "عند تمكين الخاصية \"منع الاستجابات المكررة\" لعمود مصفوفة، سيتلقى المستجيب الذي يحاول إرسال إدخال مكرر رسالة الخطأ التالية."
    },
    // [Auto-translated] "Allows you to calculate total values based on an expression. The expression can include basic calculations (`{q1_id} + {q2_id}`), Boolean expressions (`{age} > 60`) and functions ('iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc.)."
    totalExpression: "يسمح لك بحساب القيم الإجمالية استنادا إلى تعبير. يمكن أن يتضمن التعبير العمليات الحسابية الأساسية ('{q1_id} + {q2_id}') والتعبيرات المنطقية ('{age} > 60') والوظائف ('iif()', 'today()', 'age()', 'min()', 'max()', 'avg()', إلخ).",
    // "Reference a column ID to require a user to provide a unique response for each question within the specified column."
    keyName: "إذا كان العمود المحدد يحتوي على قيم متطابقة ، فإن الاستطلاع يلقي الخطأ \"قيمة مفتاح غير فريدة\".",
    // "Type a subtitle."
    description: "اكتب عنوانا فرعيا.",
    // [Auto-translated] "Choose a language to begin creating your survey. To add a translation, switch to a new language and translate the original text here or in the Translations tab."
    locale: "اختر لغة لبدء إنشاء الاستطلاع. لإضافة ترجمة، قم بالتبديل إلى لغة جديدة وترجمة النص الأصلي هنا أو في علامة التبويب الترجمات.",
    // "Sets the location of a detail section in relation to a row. Choose from: \"None\" - no detail section is added; \"Under the row\" - a detail section is placed under each row of the matrix; \"Under the row, display one detail section only\" - a detail section is displayed under a single row only, the remaining sections are collapsed."
    detailPanelMode: "يضبط موقع قسم التفاصيل بالنسبة إلى صف. اختر من بين: \"لا شيء\" - لم تتم إضافة أي توسيع ؛ \"تحت الصف\" - يتم وضع توسيع الصف تحت كل صف من المصفوفة ؛ \"أسفل الصف ، اعرض توسيع صف واحد فقط\" - يتم عرض توسيع أسفل صف واحد فقط ، ويتم طي توسعات الصف المتبقية.",
    // "Choose from: \"None\" - image maintains its original size; \"Contain\" - image is resized to fit while maintaining its aspect ratio; \"Cover\" - image fills the entire box while maintaining its aspect ratio; \"Fill\" - image is stretched to fill the box without maintaining its aspect ratio."
    imageFit: "اختر من بين: \"لا شيء\" - تحافظ الصورة على حجمها الأصلي ؛ \"احتواء\" - يتم تغيير حجم الصورة لتلائم مع الحفاظ على نسبة العرض إلى الارتفاع ؛ \"الغلاف\" - تملأ الصورة المربع بأكمله مع الحفاظ على نسبة العرض إلى الارتفاع ؛ \"تعبئة\" - يتم تمديد الصورة لملء المربع دون الحفاظ على نسبة العرض إلى الارتفاع.",
    // "The \"Inherit\" option applies a survey-level setting (\"Disabled\" by default)."
    autoGrow: "يزيد تدريجيا من ارتفاع حقل الإدخال أثناء إدخال البيانات. يتجاوز إعداد \"ارتفاع حقل الإدخال (في الأسطر)\".",
    // [Auto-translated] "The \"Inherit\" option applies a survey-level setting (\"Enabled\" by default)."
    allowResize: "يطبق خيار \"الوراثة\" إعدادا على مستوى الاستطلاع (\"ممكن\" بشكل افتراضي).",
    // [Auto-translated] "A time interval in seconds after which the survey auto-advances to the \"Thank You\" page. When set to 0, counts the time spent on the survey."
    timeLimit: "فاصل زمني بالثواني يتقدم بعده الاستطلاع تلقائيا إلى صفحة \"شكرا لك\". عند التعيين إلى 0، يحسب الوقت المستغرق في الاستطلاع.",
    // [Auto-translated] "A time interval in seconds after which the survey auto-advances to the next page. Hides the \"Previous\" navigation button. When set to 0, counts the time spent on the current page."
    timeLimitPerPage: "فاصل زمني بالثواني وبعد ذلك يتقدم الاستطلاع تلقائيا إلى الصفحة التالية. يخفي زر التنقل \"السابق\". عند التعيين على 0، يحسب الوقت المستغرق في الصفحة الحالية.",
    // [Auto-translated] "Enable this option to trigger validation when a user focuses on an empty input field and then leaves it without making any changes."
    validateVisitedEmptyFields: "قم بتمكين هذا الخيار لتشغيل التحقق من الصحة عندما يركز المستخدم على حقل إدخال فارغ ثم يتركه دون إجراء أي تغييرات.",
    page: {
      // "A page ID that is not visible to respondents."
      name: "معرف صفحة غير مرئي للمستجيبين.",
      // "Type a page subtitle."
      description: "اكتب عنوانا فرعيا للصفحة.",
      // "A caption displayed on a navigation button in the progress bar or table of contents (TOC). If you leave this field empty, the navigation button will use the page title or page name. To enable the progress bar or TOC, go to \"Survey\" → \"Navigation\"."
      navigationTitle: "تسمية توضيحية معروضة على زر التنقل في شريط التقدم أو جدول المحتويات (TOC). إذا تركت هذا الحقل فارغا، فسيستخدم زر التنقل عنوان الصفحة أو اسم الصفحة. لتمكين شريط التقدم أو جدول المحتويات، انتقل إلى \"استطلاع\" → \"التنقل\".",
      // "A time interval in seconds after which the survey auto-advances to the next page. Hides the \"Previous\" navigation button. When set to 0, counts the time spent on the current page."
      timeLimit: "فاصل زمني بالثواني يتقدم بعده الاستطلاع تلقائيا إلى الصفحة التالية.",
      // "Use the magic wand icon to set a conditional rule that determines page visibility."
      visibleIf: "استخدم أيقونة العصا السحرية لتعيين قاعدة شرطية تحدد رؤية الصفحة.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the page."
      enableIf: "استخدم أيقونة العصا السحرية لتعيين قاعدة شرطية تعطل وضع القراءة فقط للصفحة.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "استخدم أيقونة العصا السحرية لتعيين قاعدة شرطية تمنع إرسال الاستطلاع ما لم يكن لسؤال واحد متداخل على الأقل إجابة.",
      // "Applies to all questions within this page. When set to \"Hidden\", it also hides question descriptions. If you want to override this setting, define title alignment rules for individual questions or panels. The \"Inherit\" option applies the survey-level setting (\"Top\" by default)."
      questionTitleLocation: "ينطبق على جميع الأسئلة الواردة في هذه الصفحة. إذا كنت تريد إلغاء هذا الإعداد، فحدد قواعد محاذاة العنوان للأسئلة أو اللوحات الفردية. يطبق خيار \"الوراثة\" إعداد مستوى الاستطلاع (\"أعلى\" افتراضيا).",
      // [Auto-translated] "Sets consistent width for question titles when they are aligned to the left of their question boxes. Accepts CSS values (px, %, in, pt, etc.)."
      questionTitleWidth: "يعين عرضا متناسقا لعناوين الأسئلة عندما تتم محاذاتها إلى يسار مربعات الأسئلة الخاصة بها. يقبل قيم CSS (px ، ٪ ، in ، pt ، إلخ).",
      // "Sets the location of an error message in relation to the question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box. The \"Inherit\" option applies the survey-level setting (\"Top\" by default)."
      questionErrorLocation: "تعيين موقع رسالة خطأ فيما يتعلق بالسؤال مع إدخال غير صالح. اختر بين: \"أعلى\" - يتم وضع نص خطأ في أعلى مربع السؤال ؛ \"أسفل\" - يتم وضع نص خطأ في أسفل مربع السؤال. يطبق خيار \"الوراثة\" إعداد مستوى الاستطلاع (\"أعلى\" افتراضيا).",
      // "Keeps the original order of questions or randomizes them. The \"Inherit\" option applies the survey-level setting (\"Original\" by default). The effect of this setting is only visible in the Preview tab."
      questionOrder: "يحافظ على الترتيب الأصلي للأسئلة أو يحولها عشوائيا. يطبق خيار \"الوراثة\" إعداد مستوى الاستطلاع (\"أصلي\" افتراضيا). يكون تأثير هذا الإعداد مرئيا فقط في علامة التبويب معاينة.",
      // "Sets the visibility of navigation buttons on the page. The \"Inherit\" option applies the survey-level setting, which defaults to \"Visible\"."
      showNavigationButtons: "يضبط رؤية أزرار التنقل على الصفحة. يطبق خيار \"الوراثة\" إعداد مستوى الاستطلاع ، والذي يتم تعيينه افتراضيا على \"مرئي\".",
      // [Auto-translated] "This table lets you configure each grid column on the page. It automatically sets the width percentage for each column based on the maximum number of elements in a row. To customize the grid layout, manually adjust these values and define the title width for all questions in each column."
      gridLayoutColumns: "يتيح لك هذا الجدول تكوين كل عمود شبكة على الصفحة. يقوم تلقائيا بتعيين النسبة المئوية للعرض لكل عمود بناء على الحد الأقصى لعدد العناصر في الصف. لتخصيص تخطيط الشبكة، اضبط هذه القيم يدويا وحدد عرض العنوان لكافة الأسئلة في كل عمود.",
      // [Auto-translated] "Specifies how questions on this page appear when they are read-only. \"Read-Only\" displays the questions with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the survey (\"Read-Only\" by default)."
      readOnlyMode: "يحدد كيف تظهر الأسئلة في هذه الصفحة عندما تكون للقراءة فقط. يعرض \"القراءة فقط\" الأسئلة مع أدوات التحكم المعتادة في الإدخال، ولكن معطلة للتحرير. \"العرض\" يعرض الإجابات كنص أو عناصر غير تفاعلية أخرى. \"الوراثة\" يستخدم الوضع المعين للاستبيان (\"للقراءة فقط\" افتراضيا)."
    },
    // [Auto-translated] "Sets the location of a timer on a page."
    timerLocation: "يضبط موقع المؤقت على الصفحة.",
    // "Choose from: \"Locked\" - users cannot expand or collapse entries; \"Collapse all\" - all entries start in a collapsed state; \"Expand all\" - all entries start in an expanded state; \"First expanded\" - only the first entry is initially expanded. Applies if \"Entry display mode\" is set to \"List\" and the \"Entry title pattern\" property is specified."
    panelsState: "اختر من بين: \"مقفل\" - لا يمكن للمستخدمين توسيع اللوحات أو طيها ؛ \"طي الكل\" - تبدأ جميع اللوحات في حالة انهيار ؛ \"توسيع الكل\" - تبدأ جميع اللوحات في حالة موسعة ؛ \"تم توسيعه أولا\" - تم توسيع اللوحة الأولى فقط في البداية.",
    // [Auto-translated] "Enter a shared property name within the array of objects that contains the image or video file URLs you want to display in the choice list."
    imageLinkName: "أدخل اسم خاصية مشتركة ضمن صفيف الكائنات التي تحتوي على عناوين URL لملفات الصور أو الفيديو التي تريد عرضها في قائمة الاختيارات.",
    // "The left value serves as an item ID used in conditional rules, the right value is displayed to respondents."
    choices: "تعمل القيمة اليسرى كمعرف عنصر مستخدم في القواعد الشرطية ، ويتم عرض القيمة الصحيحة للمستجيبين.",
    // [Auto-translated] "Type a user-friendly title to display."
    title: "اكتب عنوانا سهل الاستخدام لعرضه.",
    // [Auto-translated] "Ensures that users won't complete the survey until files are uploaded."
    waitForUpload: "يضمن عدم إكمال المستخدمين للاستطلاع حتى يتم تحميل الملفات.",
    // [Auto-translated] "Accepts CSS values (px, %, in, pt, etc.)."
    minWidth: "يقبل قيم CSS (px ، ٪ ، in ، pt ، إلخ).",
    // [Auto-translated] "Accepts CSS values (px, %, in, pt, etc.)."
    maxWidth: "يقبل قيم CSS (px ، ٪ ، in ، pt ، إلخ).",
    // "Accepts CSS values (px, %, in, pt, etc.)."
    width: "يقبل قيم CSS (px ، ٪ ، in ، pt ، إلخ).",
    // [Auto-translated] "A join identifier is a custom key that you can assign to several questions to link them together and sync their values. These values will be merged into a single array or object and stored in survey results using the key as the property name."
    valueName: "معرف الانضمام هو مفتاح مخصص يمكنك تعيينه لعدة أسئلة لربطها معا ومزامنة قيمها. سيتم دمج هذه القيم في صفيف أو كائن واحد وتخزينها في نتائج الاستطلاع باستخدام المفتاح كاسم الخاصية.",
    // [Auto-translated] "A value displayed in HTML questions and in the dynamic titles and descriptions of survey elements when the question value is empty."
    defaultDisplayValue: "قيمة معروضة في أسئلة HTML وفي العناوين الديناميكية وأوصاف عناصر الاستطلاع عندما تكون قيمة السؤال فارغة.",
    // [Auto-translated] "In single- and multiple-selection question types, each choice option has an ID and display value. When selected, this setting shows a display value instead of an ID value in HTML questions and dynamic titles and descriptions of survey elements."
    useDisplayValuesInDynamicTexts: "في أنواع الأسئلة ذات التحديد الفردي والمتعدد، يكون لكل خيار اختيار معرف وقيمة عرض. عند تحديده، يعرض هذا الإعداد قيمة عرض بدلا من قيمة معرف في أسئلة HTML والعناوين الديناميكية وأوصاف عناصر الاستطلاع.",
    // "Choose whether or not to clear question values hidden by conditional logic and when to do it. The \"Inherit\" option applies the survey-level setting (\"Upon survey completion\" by default)."
    clearIfInvisible: "اختر ما إذا كنت تريد مسح قيم الأسئلة المخفية بواسطة المنطق الشرطي أم لا ومتى تفعل ذلك. يطبق خيار \"الوراثة\" إعداد مستوى الاستطلاع (\"عند اكتمال الاستطلاع\" افتراضيا).",
    // "Choose from: \"All\" - copies all choice options from the selected question; \"Selected\" - dynamically copies only selected choice options; \"Unselected\" - dynamically copies only unselected choice options. The \"None\" and \"Other\" options are copied by default if enabled in the source question."
    choicesFromQuestionMode: "اختر من بين: \"الكل\" - نسخ جميع خيارات الاختيار من السؤال المحدد ؛ \"محدد\" - ينسخ ديناميكيا خيارات الاختيار المحددة فقط ؛ \"غير محدد\" - ينسخ ديناميكيا خيارات الاختيار غير المحددة فقط. يتم نسخ الخيارين \"بلا\" و \"أخرى\" افتراضيا إذا تم تمكينهما في السؤال المصدر.",
    // [Auto-translated] "In single- and multiple-selection question types, each choice option has an ID and display value. This setting specifies which matrix column or panel question should provide the IDs."
    choiceValuesFromQuestion: "في أنواع أسئلة التحديد الفردي والمتعدد ، يحتوي كل خيار اختيار على معرف وقيمة عرض. يحدد هذا الإعداد عمود المصفوفة أو سؤال اللوحة الذي يجب أن يوفر معرفات.",
    // [Auto-translated] "In single- and multiple-selection question types, each choice option has an ID and display value. This setting specifies which matrix column or panel question should provide the display texts."
    choiceTextsFromQuestion: "في أنواع أسئلة التحديد الفردي والمتعدد ، يحتوي كل خيار اختيار على معرف وقيمة عرض. يحدد هذا الإعداد عمود المصفوفة أو سؤال اللوحة الذي يجب أن يوفر نصوص العرض.",
    // [Auto-translated] "Select to let respondents add their own choices if the desired option isn't available in the dropdown. Custom choices will only be stored temporarily for the duration of the current browser session."
    allowCustomChoices: "حدد للسماح للمستجيبين بإضافة خياراتهم الخاصة إذا لم يكن الخيار المطلوب متاحا في القائمة المنسدلة. سيتم تخزين الخيارات المخصصة مؤقتا فقط طوال مدة جلسة المتصفح الحالية.",
    // [Auto-translated] "When selected, users can include additional input in a separate comment box."
    showOtherItem: "عند تحديده، يمكن للمستخدمين تضمين مدخلات إضافية في مربع تعليق منفصل.",
    // "Displays each special choice option (\"None\", \"Other\", \"Select All\") on a new line, even when using a multiple-column layout."
    separateSpecialChoices: "يعرض كل خيار اختيار خاص (\"بلا\" ، \"أخرى\" ، \"تحديد الكل\") على سطر جديد ، حتى عند استخدام تخطيط متعدد الأعمدة.",
    // [Auto-translated] "Specify the location within the service dataset where the target array of objects is located. Leave empty if the URL already points to the array."
    path: "حدد الموقع داخل مجموعة بيانات الخدمة حيث يوجد الصفيف الهدف من الكائنات. اتركه فارغا إذا كان عنوان URL يشير بالفعل إلى المصفوفة.",
    choicesbyurl: {
      // "Enter a uniform property name within the array of objects whose value will be stored as a response in survey results."
      valueName: " "
    },
    // [Auto-translated] "Enter a uniform property name within the array of objects that contains the values you want to display in the choice list."
    titleName: "أدخل اسم خاصية موحد ضمن صفيف الكائنات الذي يحتوي على القيم التي تريد عرضها في قائمة الاختيارات.",
    // [Auto-translated] "Select to allow the service to return an empty response or array."
    allowEmptyResponse: "حدد للسماح للخدمة بإرجاع استجابة أو صفيف فارغ.",
    // [Auto-translated] "Use the magic wand icon to set a conditional rule that determines the visibility of all choice options."
    choicesVisibleIf: "استخدم أيقونة العصا السحرية لتعيين قاعدة شرطية تحدد رؤية كل خيارات الاختيار.",
    // [Auto-translated] "The left value serves as an item ID used in conditional rules, the right value is displayed to respondents."
    rateValues: "تعمل القيمة اليسرى كمعرف عنصر مستخدم في القواعد الشرطية ، ويتم عرض القيمة الصحيحة للمستجيبين.",
    rating: {
      // "\"Auto\" selects between the \"Buttons\" and \"Dropdown\" modes based on the available width. When the width is insufficient to display buttons, the question displays a dropdown."
      displayMode: "يختار \"تلقائي\" بين وضعي \"الأزرار\" و \"القائمة المنسدلة\" بناء على العرض المتاح. عندما يكون العرض غير كاف لعرض الأزرار، يعرض السؤال قائمة منسدلة."
    },
    // [Auto-translated] "Allows you to connect questions that produce results in different formats. When such questions are linked together using a join identifier, this shared property stores selected question values."
    valuePropertyName: "يسمح لك بتوصيل الأسئلة التي تنتج نتائج بتنسيقات مختلفة. عندما يتم ربط هذه الأسئلة معا باستخدام معرف صلة، تخزن هذه الخاصية المشتركة قيم الأسئلة المحددة.",
    // [Auto-translated] "Select if you want to update the drop-down menu contents to match the search query that a user is typing in the input field."
    searchEnabled: "حدد ما إذا كنت تريد تحديث محتويات القائمة المنسدلة لمطابقة استعلام البحث الذي يكتبه المستخدم في حقل الإدخال.",
    // [Auto-translated] "A value to save in survey results when respondents give a positive answer."
    valueTrue: "قيمة يجب حفظها في نتائج الاستطلاع عندما يعطي المستجيبون إجابة إيجابية.",
    // [Auto-translated] "A value to save in survey results when respondents give a negative answer."
    valueFalse: "قيمة يجب حفظها في نتائج الاستطلاع عندما يعطي المستجيبون إجابة سلبية.",
    // [Auto-translated] "It's not recommended that you disable this option as it overrides the Preview image and makes it hard for a user to understand whether the files have been uploaded."
    showPreview: "لا يوصى بتعطيل هذا الخيار لأنه يتجاوز صورة المعاينة ويجعل من الصعب على المستخدم فهم ما إذا كان قد تم تحميل الملفات.",
    // [Auto-translated] "Adds a dropdown to each ranked choice to set its position without dragging."
    rankDropdownEnabled: "يضيف قائمة منسدلة لكل اختيار مصنف لتعيين موقعه دون الحاجة للسحب.",
    // [Auto-translated] "Enable to rank only selected choices. Users will drag selected items from the choice list to order them within the ranking area."
    selectToRankEnabled: "تمكين لترتيب الخيارات المحددة فقط. سيقوم المستخدمون بسحب العناصر المحددة من قائمة الاختيار لترتيبها داخل منطقة الترتيب.",
    // [Auto-translated] "Enter a list of choices that will be suggested to the respondent during input."
    dataList: "أدخل قائمة بالخيارات التي سيتم اقتراحها على المستجيب أثناء الإدخال.",
    // [Auto-translated] "The setting only resizes the input fields and doesn't affect the width of the question box."
    inputSize: "يغير الإعداد حجم حقول الإدخال فقط ولا يؤثر على عرض مربع السؤال.",
    // [Auto-translated] "Sets consistent width for all item labels. Accepts CSS values (px, %, in, pt, etc.)."
    itemTitleWidth: "لتعيين عرض متسق لجميع تسميات الأصناف. يقبل قيم CSS (بكسل ، ٪ ، في ، pt ، إلخ).",
    // "Select how to align input value within the field. The default setting \"Auto\" aligns the input value to the right if currency or numeric masking is applied and to the left if not."
    inputTextAlignment: "حدد كيفية محاذاة قيمة الإدخال داخل الحقل. يقوم الإعداد الافتراضي \"تلقائي\" بمحاذاة قيمة الإدخال إلى اليمين إذا تم تطبيق إخفاء العملة أو الرقمية وإلى اليسار إذا لم يكن كذلك.",
    // [Auto-translated] "Serves as a substitute when the image cannot be displayed on a user's device and for accessibility purposes."
    altText: "يعمل كبديل عندما يتعذر عرض الصورة على جهاز المستخدم ولأغراض إمكانية الوصول.",
    // "Defines the color of the selected emoji when the Rating icon type is set to \"Smileys\". Choose between: \"Default\" - the selected emoji appears in default survey color; \"Scale\" - the selected emoji inherits color from the rating scale."
    rateColorMode: "يحدد لون الرموز التعبيرية المحددة عند تعيين نوع رمز التقييم على \"الوجوه الضاحكة\". اختر بين: \"افتراضي\" - يظهر الرمز التعبيري المحدد بلون الاستطلاع الافتراضي ؛ \"مقياس\" - يرث الرمز التعبيري المحدد اللون من مقياس التصنيف.",
    expression: {
      // "An expression ID that is not visible to respondents."
      name: "معرف تعبير غير مرئي للمستجيبين.",
      // "Type an expression subtitle."
      description: "اكتب عنوانا فرعيا للتعبير.",
      // "An expression can include basic calculations (`{q1_id} + {q2_id}`), conditions (`{age} > 60`), and functions ('iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc.)."
      expression: "يمكن أن يتضمن التعبير العمليات الحسابية الأساسية ('{q1_id} + {q2_id}') والشروط ('{age} > 60') والدوال ('iif()', 'today()', 'age()', 'min()', 'max()', 'avg()', إلخ)."
    },
    // "Select to store the \"Other\" option value as a separate property in survey results."
    storeOthersAsComment: "حدد لتخزين قيمة الخيار \"أخرى\" كخاصية منفصلة في نتائج الاستطلاع.",
    // [Auto-translated] "Use {0} as a placeholder for the actual value."
    format: "استخدم {0} كعنصر نائب للقيمة الفعلية.",
    // [Auto-translated] "Select \"Custom\" to add your own file extensions on top of the predefined categories."
    acceptedCategories: "اختر \"مخصص\" لإضافة امتدادات ملفك الخاصة فوق الفئات المحددة مسبقا.",
    // [Auto-translated] "Enter file extensions separated by commas (e.g., .csv, .xml)."
    acceptedTypes: "أدخل امتدادات الملفات المفصولة بفواصل (مثل .csv، .xml).",
    // [Auto-translated] "Arranges choice options in a multi-column layout. When set to 0, the options are displayed in a single line. Applies only to columns with \"Cell input type\" set to Radio Button Group or Checkboxes."
    columnColCount: "ترتيب خيارات الاختيار في تخطيط متعدد الأعمدة. عند التعيين إلى 0 ، يتم عرض الخيارات في سطر واحد. ينطبق فقط على الأعمدة التي تم تعيين \"نوع إدخال الخلية\" عليها على مجموعة أزرار الاختيار أو خانات الاختيار.",
    // [Auto-translated] "Select the data type that the user's browser can retrieve. This data is sourced either from past values entered by the user or from pre-configured values if any have been saved by the user for autocompletion."
    autocomplete: "حدد نوع البيانات التي يمكن لمتصفح المستخدم استردادها. يتم الحصول على هذه البيانات إما من القيم السابقة التي أدخلها المستخدم أو من القيم التي تم تكوينها مسبقا إذا تم حفظ أي منها بواسطة المستخدم لإكمالها التلقائي.",
    // "Applies when \"File source type\" is \"Local file\" or when camera is unavailable"
    filePlaceholder: "ينطبق عندما يكون \"نوع المصدر\" هو \"ملفات محلية\" أو عندما تكون الكاميرا غير متوفرة",
    // "Applies when \"File source type\" is \"Camera\"."
    photoPlaceholder: "ينطبق عندما يكون \"نوع المصدر\" هو \"الكاميرا\".",
    // "Applies when \"File source type\" is \"Local file or camera\"."
    fileOrPhotoPlaceholder: "ينطبق عندما يكون \"نوع المصدر\" هو \"الملفات المحلية أو الكاميرا\".",
    // "Arranges choice options in a multi-column layout. When set to 0, the options are displayed in a single line."
    colCount: "يرتب خيارات التحديد في تخطيط متعدد الأعمدة. عند التعيين على 0 ، يتم عرض الخيارات في سطر واحد.",
    multipletext: {
      // [Auto-translated] "Arranges text boxes in a multi-column layout."
      colCount: "لترتيب مربعات النص في تخطيط متعدد الأعمدة."
    },
    masksettings: {
      // "Select if you want to store the question value with an applied mask in survey results."
      saveMaskedValue: "حدد ما إذا كنت تريد تخزين قيمة السؤال باستخدام قناع مطبق في نتائج الاستطلاع."
    },
    regionalformat: {
      // [Auto-translated] "A region whose formats apply to date-time, numeric, and currency input masks. If not specified, the survey language is used."
      locale: "منطقة تنطبق تنسيقاتها على أقنعة إدخال التاريخ والزمن والرقمية والعملة. إذا لم يتم تحديدها، تستخدم لغة المسح.",
      // [Auto-translated] "Overrides the region's date format used in input masks. The pattern can contain separator characters and the following placeholders:<br>`m` - Month number.<br>`mm` - Month number, with a leading zero for single-digit values.<br>`d` - Day of the month.<br>`dd` - Day of the month, with a leading zero for single-digit values.<br>`yy` - The last two digits of the year.<br>`yyyy` - Four-digit year."
      datePattern: "يتجاوز تنسيق تاريخ المنطقة المستخدم في أقنعة الإدخال. يمكن أن يحتوي النمط على أحرف فاصلة والرموز التالية: <br>'m' - رقم الشهر.<br> 'mm' - رقم الشهر، مع صفر في البداية للقيم ذات الرقم الواحد. <br>'d' - يوم الشهر. <br>'dd' - يوم الشهر، مع صفر في البداية للقيم أحادية الأرقام. <br>'yy' - آخر رقمين في السنة. <br>'yyyy' - سنة مكونة من أربعة أرقام.",
      // [Auto-translated] "Overrides the region's time format used in input masks. The pattern can contain separator characters and the following placeholders:<br>`H` - Hours in 24-hour format.<br>`HH` - Hours in 24-hour format, with a leading zero for single-digit values.<br>`h` - Hours in 12-hour format.<br>`hh` - Hours in 12-hour format, with a leading zero for single-digit values.<br>`MM` - Minutes.<br>`ss` - Seconds.<br>`TT` - 12-hour clock period in uppercase (AM/PM).<br>`tt` - 12-hour clock period in lowercase (am/pm)."
      timePattern: "يتجاوز تنسيق الوقت الخاص بالمنطقة المستخدم في أقنعة الإدخال. يمكن أن يحتوي النمط على أحرف فاصلة والعناصر المؤقتة التالية: <br>'H' - ساعات بصيغة 24 ساعة.<br> 'HH' - ساعات بصيغة 24 ساعة، مع صفر في البداية للقيم ذات الرقم الواحد. <br>'h' - ساعات بصيغة 12 ساعة. <br>'hh' - ساعات بصيغة 12 ساعة، مع صفر في البداية للقيم ذات الرقم الواحد. <br>'MM' - دقائق. <br>'ss' - ثواني. <br>'TT' - فترة ساعة 12 ساعة بحروف كبيرة (AM<br>/PM). 'tt' - فترة ساعة 12 ساعة بحروف صغيرة (am/pm).",
      // [Auto-translated] "Overrides the symbol the region uses to separate the fractional part from the integer part of a displayed number in input masks."
      decimalSeparator: "يتجاوز الرمز الذي تستخدمه المنطقة لفصل الجزء الكسري عن الجزء الصحيح من رقم معروض في أقنعة الإدخال.",
      // [Auto-translated] "Overrides the symbol the region uses to separate the digits of a large number into groups of three in input masks."
      thousandsSeparator: "يتجاوز الرمز الذي تستخدمه المنطقة لفصل أرقام رقم كبير إلى مجموعات من ثلاثة في أقنعة الإدخال.",
      // [Auto-translated] "Overrides the region's currency symbol or code used in input masks."
      currencySymbol: "يتجاوز رمز العملة أو الرمز المستخدم في أقنعة الإدخال.",
      // [Auto-translated] "Overrides the region's currency pattern used in input masks. The pattern can contain the following placeholders:<br>`@` - Currency symbol or code.<br>`#` - Number.<br>`-` - Position of the minus sign in negative values (if omitted, the minus sign is placed at the beginning)."
      currencyPattern: "يتجاوز نمط العملة الخاص بالمنطقة المستخدم في أقنعة الإدخال. يمكن أن يحتوي النمط على الرموز التالية: <br>'@' - رمز أو رمز العملة.<br> '#' - الرقم. <br>'-' - موقع علامة السالب في القيم السالبة (إذا تم حذفها، توضع علامة سالب في البداية)."
    },
    patternmask: {
      // "The pattern can contain string literals and the following placeholders: `9` - for a digit; `a` - for an upper- or lower-case letter; `#` - for a digit or an upper- or lower-case letter. Use backslash `\\` to escape a character."
      pattern: "يمكن أن يحتوي النمط على حرفي السلسلة والعناصر النائبة التالية: \"9\" - للرقم ؛ \"a\" - لحرف كبير أو صغير ؛ '#' - لرقم أو حرف كبير أو صغير. استخدم الشرطة المائلة للخلف '\\' للهروب من حرف."
    },
    datetimemask: {
      // "The pattern can contain separator characters and the following placeholders:<br>`m` - Month number.<br>`mm` - Month number, with leading zero for single-digit values.<br>`d` - Day of the month.<br>`dd` - Day of the month, with leading zero for single-digit values.<br>`yy` - The last two digits of the year.<br>`yyyy` - Four-digit year.<br>`H` - Hours in 24-hour format.<br>`HH` - Hours in 24-hour format, with leading zero for single-digit values.<br>`h` - Hours in 12-hour format.<br>`hh` - Hours in 12-hour format, with leading zero for single-digit values.<br>`MM` - Minutes.<br>`ss` - Seconds.<br>`TT` - 12-hour clock period in upper case (AM/PM).<br>`tt` - 12-hour clock period in lower case (am/pm)."
      pattern: "يمكن أن يحتوي النمط على أحرف فاصلة والعناصر النائبة التالية:<br>'m' - رقم الشهر.<br>\"mm\" - رقم الشهر ، مع صفر بادئ للقيم المكونة من رقم واحد. <br>'d' - يوم من الشهر. <br>\"dd\" - يوم من الشهر ، مع صفر بادئ للقيم المكونة من رقم واحد. <br>\"yy\" - آخر رقمين من السنة. <br>\"yyyy\" - سنة مكونة من أربعة أرقام. <br>\"H\" - ساعات بتنسيق 24 ساعة. <br>\"HH\" - ساعات بتنسيق 24 ساعة ، مع صفر بادئ للقيم المكونة من رقم واحد. <br>\"h\" - ساعات بتنسيق 12 ساعة. <br>\"hh\" - ساعات بتنسيق 12 ساعة ، مع صفر بادئ للقيم المكونة من رقم واحد. <br>\"مم\" - دقائق. <br>'ss' - ثواني. <br>\"TT\" - فترة ساعة 12 ساعة بأحرف كبيرة (صباحا / مساء). <br>\"TT\" - فترة ساعة 12 ساعة بأحرف صغيرة (صباحا / مساء)."
    },
    numericmask: {
      // "A symbol used to separate the fractional part from the integer part of a displayed number."
      decimalSeparator: "رمز يستخدم لفصل الجزء الكسري عن الجزء الصحيح من الرقم المعروض.",
      // "A symbol used to separate the digits of a large number into groups of three."
      thousandsSeparator: "رمز يستخدم لفصل أرقام عدد كبير إلى مجموعات من ثلاثة.",
      // "Limits how many digits to retain after the decimal point for a displayed number."
      precision: "يحد من عدد الأرقام التي سيتم الاحتفاظ بها بعد الفاصلة العشرية لرقم معروض.",
      // [Auto-translated] "Displays trailing zeros in the fractional part up to the specified precision. For example, with a precision of 2, an input value of 1.2 is displayed as 1.20."
      showTrailingZeros: "يعرض أصفارا متتالية في الجزء الكسري حتى الدقة المحددة. على سبيل المثال، بدقة 2، يتم عرض قيمة الإدخال 1.2 ك 1.20."
    },
    currencymask: {
      // [Auto-translated] "A currency symbol or code displayed with the value. The region's symbol is used by default. Clear this property to display no symbol."
      currencySymbol: "رمز أو رمز عملة يعرض مع القيمة. يستخدم رمز المنطقة بشكل افتراضي. قم بمسح هذه الخاصية لعدم إظهار أي رمز.",
      // [Auto-translated] "Specifies the positions of the number, currency symbol, and minus sign. The pattern can contain the following placeholders:<br>`@` - Currency symbol or code.<br>`#` - Number.<br>`-` - Position of the minus sign in negative values (if omitted, the minus sign is placed at the beginning)."
      currencyPattern: "يحدد مواقع الرقم، ورمز العملة، وعلامة السالب. يمكن أن يحتوي النمط على الرموز التالية: <br>'@' - رمز أو رمز العملة.<br> '#' - رقم. <br>'-' - موقع علامة السالب في القيم السالبة (إذا تم حذفها، توضع علامة السالب في البداية)."
    },
    theme: {
      // "This setting applies only to questions outside of a panel."
      isPanelless: "ينطبق هذا الإعداد فقط على الأسئلة خارج اللوحة.",
      // "Sets a supplementary color that highlights key survey elements."
      primaryColor: "يضبط لونا تكميليا يبرز عناصر الاستطلاع الرئيسية.",
      // "Adjusts the transparency of panels and question boxes relative to the survey background."
      panelBackgroundTransparency: "يضبط شفافية اللوحات ومربعات الأسئلة المتعلقة بخلفية الاستطلاع.",
      // "Adjusts the transparency of input elements relative to the survey background."
      questionBackgroundTransparency: "يضبط شفافية عناصر الإدخال بالنسبة لخلفية الاستطلاع.",
      // "Sets the corner radius for all rectangular elements. Enable the Advanced Mode if you want to set individual corner radius values for input elements or panels and question boxes."
      cornerRadius: "يضبط نصف قطر الزاوية لكل العناصر المستطيلة. قم بتمكين الوضع المتقدم إذا كنت تريد تعيين قيم نصف قطر زاوية فردية لعناصر الإدخال أو اللوحات ومربعات الأسئلة.",
      // [Auto-translated] "Sets the main background color of the survey."
      "--sjs2-color-utility-surface-survey": "يحدد لون الخلفية الرئيسي للمسح."
    },
    header: {
      // "The \"Same as container\" option auto-adjusts the header content area width to fit into the HTML element the survey is placed in."
      inheritWidthFrom: "يقوم خيار \"نفس الحاوية\" بضبط عرض منطقة محتوى الرأس تلقائيا ليلائم عنصر HTML الذي يتم وضع الاستطلاع فيه.",
      // [Auto-translated] "The width of the header area that contains the survey title and description, measured in pixels."
      textAreaWidth: "عرض ناحية الرأس التي تحتوي على عنوان الاستطلاع ووصفه، مقاسا بالبكسل.",
      // [Auto-translated] "When enabled, the top of the survey overlays the bottom of the header."
      overlapEnabled: "عند التمكين، يقوم الجزء العلوي من الاستطلاع بتراكب الجزء السفلي من الرأس.",
      // [Auto-translated] "When set to 0, the height is calculated automatically to accommodate the header's content."
      mobileHeight: "عند التعيين إلى 0 ، يتم حساب الارتفاع تلقائيا لاستيعاب محتوى الرأس."
    },
    // "The \"Same as container\" option auto-adjusts the progress bar area width to fit into the HTML element the survey is placed in."
    progressBarInheritWidthFrom: "يقوم خيار \"نفس الحاوية\" بضبط عرض منطقة شريط التقدم تلقائيا ليلائم عنصر HTML الذي يتم وضع الاستطلاع فيه.",
    // "Used when the 'Survey layout' is set to 'Single input field per page'. In this layout, the matrix is split so that each input field appears on a separate page. Use the {rowIndex} placeholder to insert auto numbering, {rowTitle} or {rowName} to reference the row's title or ID, and {row.columnid} to include the value of a specific matrix column."
    singleInputTitleTemplate: "يستخدم عند تعيين \"تخطيط الاستطلاع\" إلى \"حقل إدخال واحد لكل صفحة\". في هذا التخطيط، يتم تقسيم المصفوفة بحيث يظهر كل حقل إدخال في صفحة منفصلة. استخدم العنصر النائب {rowIndex} لإدراج الترقيم التلقائي و{rowTitle} أو {rowName} للإشارة إلى عنوان الصف أو معرفه، و{row.columnid} لتضمين قيمة عمود مصفوفة معين."
  },
  // Properties
  p: {
    title: {
      // [Auto-translated] "title"
      name: "العنوان",
      // [Auto-translated] "Leave it empty, if it is the same as 'Name'"
      title: "اتركه فارغا إذا كان هو نفسه 'الاسم'"
    },
    // "Allow multiple selection"
    multiSelect: "متعدد الإختيار",
    // "Show image and video captions"
    showLabel: "عرض الملصق",
    // [Auto-translated] "Swap the order of Yes and No"
    swapOrder: "مبادلة ترتيب نعم ولا",
    // "Value"
    value: "القيمة",
    // [Auto-translated] "Tab alignment"
    tabAlign: "محاذاة علامات التبويب",
    // [Auto-translated] "File source type"
    sourceType: "نوع مصدر الملف",
    // [Auto-translated] "Default camera"
    cameraFacingMode: "الكاميرا الافتراضية",
    // [Auto-translated] "Fit to container"
    fitToContainer: "يصلح للحاوية",
    // [Auto-translated] "Set value expression"
    setValueExpression: "تعيين تعبير القيمة",
    // "Description"
    description: "الوصف", // Auto-generated string
    // "Logo fit"
    logoFit: "تناسب الشعار",
    // "Pages"
    pages: "الصفحات", // Auto-generated string
    // [Auto-translated] "Questions"
    questions: "الاسئله", // Auto-generated string
    // "Triggers"
    triggers: "المحفزات",
    // "Custom variables"
    calculatedValues: "القيم المحسوبة",
    // [Auto-translated] "Survey id"
    surveyId: "معرف الاستطلاع", // Auto-generated string
    // [Auto-translated] "Survey post id"
    surveyPostId: "معرف وظيفة الاستطلاع", // Auto-generated string
    // [Auto-translated] "Survey show data saving"
    surveyShowDataSaving: "يظهر الاستطلاع توفير البيانات", // Auto-generated string
    // "Question description alignment"
    questionDescriptionLocation: "موقع وصف السؤال",
    // "Progress bar type"
    progressBarType: "نوع شريط التقدم", // Auto-generated string
    // [Auto-translated] "Show table of contents (TOC)"
    showTOC: "إظهار جدول المحتويات (جدول المحتويات)",
    // [Auto-translated] "TOC alignment"
    tocLocation: "محاذاة جدول المحتويات",
    // "Question title pattern"
    questionTitlePattern: "تنسيق عنوان السؤال", // Auto-generated string
    // "Survey width mode"
    widthMode: "نمط عٌرض الشاشة",
    // [Auto-translated] "Show brand info"
    showBrandInfo: "عرض معلومات العلامة التجارية", // Auto-generated string
    // "Use display values in dynamic texts"
    useDisplayValuesInDynamicTexts: "إستخدم عرض القيم في العنوان",
    // "Visible if"
    visibleIf: "مرئي عندما", // Auto-generated string
    // "Default value expression"
    defaultValueExpression: "العملية الحسابية الإفتراضية",
    // "Required if"
    requiredIf: "مطلوب عندما", // Auto-generated string
    // [Auto-translated] "Reset value if"
    resetValueIf: "إعادة تعيين القيمة إذا",
    // [Auto-translated] "Set value if"
    setValueIf: "تعيين قيمة إذا",
    // "Validation rules"
    validators: "المدققات",
    // "Bindings"
    bindings: "الإرتباطات", // Auto-generated string
    // [Auto-translated] "Render as"
    renderAs: "عرض ك", // Auto-generated string
    // [Auto-translated] "Attach original items"
    attachData: "إرفاق العناصر الأصلية", // Auto-generated string
    // "Choices"
    choices: "الإختيارات",
    // "Choices by url"
    choicesByUrl: "خيار عن طريق رابط إلكتروني URL", // Auto-generated string
    // "Currency"
    currency: "currency", // Auto-generated string
    // [Auto-translated] "Cell hint"
    cellHint: "تلميح الخلية", // Auto-generated string
    // [Auto-translated] "Total maximum fraction digits"
    totalMaximumFractionDigits: "إجمالي الحد الأقصى لأرقام الكسور", // Auto-generated string
    // [Auto-translated] "Total minimum fraction digits"
    totalMinimumFractionDigits: "إجمالي الحد الأدنى لأرقام الكسور", // Auto-generated string
    // "Columns"
    columns: "الأعمدة", // Auto-generated string
    // [Auto-translated] "Detail elements"
    detailElements: "عناصر التفاصيل", // Auto-generated string
    // [Auto-translated] "Allow adaptive actions"
    allowAdaptiveActions: "السماح بالإجراءات التكيفية", // Auto-generated string
    // "Default row value"
    defaultRowValue: "قيمة الصف الإفتراضية", // Auto-generated string
    // [Auto-translated] "Auto-expand new row details"
    detailPanelShowOnAdding: "تفاصيل الصف الجديد للتوسيع التلقائي",
    // [Auto-translated] "Choices lazy load enabled"
    choicesLazyLoadEnabled: "تمكين التحميل البطيء للاختيارات", // Auto-generated string
    // [Auto-translated] "Choices lazy load page size"
    choicesLazyLoadPageSize: "اختيارات كسول تحميل حجم الصفحة", // Auto-generated string
    // [Auto-translated] "Input field component"
    inputFieldComponent: "مكون حقل الإدخال", // Auto-generated string
    // [Auto-translated] "Item component"
    itemComponent: "مكون العنصر", // Auto-generated string
    // "Min"
    min: "أقل", // Auto-generated string
    // "Max"
    max: "أكبر", // Auto-generated string
    // "Min value expression"
    minValueExpression: "minValueExpression", // Auto-generated string
    // "Max value expression"
    maxValueExpression: "maxValueExpression", // Auto-generated string
    // "Step"
    step: "step", // Auto-generated string
    // "Items for auto-suggest"
    dataList: "قائمة البيانات",
    // "Input field width (in characters)"
    inputSize: "inputSize",
    // [Auto-translated] "Item label width"
    itemTitleWidth: "عرض ملصق العنصر",
    // [Auto-translated] "Input value alignment"
    inputTextAlignment: "محاذاة قيمة الإدخال",
    // [Auto-translated] "Elements"
    elements: "عناصر", // Auto-generated string
    // [Auto-translated] "Content"
    content: "محتوى", // Auto-generated string
    // "Navigation title"
    navigationTitle: "navigationTitle", // Auto-generated string
    // "Navigation description"
    navigationDescription: "navigationDescription", // Auto-generated string
    // [Auto-translated] "Long tap"
    longTap: "نقرة طويلة", // Auto-generated string
    // "Expand input field dynamically"
    autoGrow: "تمدد تلقائي",
    // [Auto-translated] "Enable resize handle"
    allowResize: "تمكين مقبض تغيير الحجم",
    // [Auto-translated] "Accept carriage return"
    acceptCarriageReturn: "قبول إرجاع النقل", // Auto-generated string
    // [Auto-translated] "Display mode"
    displayMode: "وضع العرض",
    // [Auto-translated] "Rate type"
    rateType: "نوع السعر", // Auto-generated string
    // "Label"
    label: "المسمى", // Auto-generated string
    // "Content mode"
    contentMode: "نمط عرض المحتوى",
    // "Image and thumbnail fit"
    imageFit: "إحتواء الصورة",
    // [Auto-translated] "Alt text"
    altText: "نص بديل",
    // "Height"
    height: "height", // Auto-generated string
    // [Auto-translated] "Height on smartphones"
    mobileHeight: "الارتفاع على الهواتف الذكية",
    // "Pen color"
    penColor: "لون القلم", // Auto-generated string
    // "Background color"
    backgroundColor: "لون الخلفية",
    // [Auto-translated] "Template elements"
    templateElements: "عناصر القالب", // Auto-generated string
    // [Auto-translated] "Operator"
    operator: "المشغل", // Auto-generated string
    // [Auto-translated] "Is variable"
    isVariable: "متغير", // Auto-generated string
    // [Auto-translated] "Run expression"
    runExpression: "تشغيل التعبير", // Auto-generated string
    // "Show caption"
    showCaption: "showCaption", // Auto-generated string
    // "Icon name"
    iconName: "iconName", // Auto-generated string
    // "Icon size"
    iconSize: "iconSize", // Auto-generated string
    // [Auto-translated] "Precision"
    precision: "دقة", // Auto-generated string
    // [Auto-translated] "Matrix drag handle area"
    matrixDragHandleArea: "منطقة مقبض سحب المصفوفة", // Auto-generated string
    // [Auto-translated] "Background image"
    backgroundImage: "صورة الخلفية",
    // [Auto-translated] "Background image fit"
    backgroundImageFit: "ملاءمة صورة الخلفية", // Auto-generated string
    // [Auto-translated] "Background image attachment"
    backgroundImageAttachment: "مرفق صورة الخلفية", // Auto-generated string
    // [Auto-translated] "Background opacity"
    backgroundOpacity: "عتامة الخلفية", // Auto-generated string
    // [Auto-translated] "Enable rank dropdown"
    rankDropdownEnabled: "تمكين قائمة الترتيب المنسدلة",
    // [Auto-translated] "Allow selective ranking"
    selectToRankEnabled: "السماح بالترتيب الانتقائي",
    // [Auto-translated] "Ranking area alignment"
    selectToRankAreasLayout: "ترتيب محاذاة المنطقة",
    // [Auto-translated] "Text to show if all options are selected"
    selectToRankEmptyRankedAreaText: "نص لإظهار ما إذا كانت كل الخيارات محددة",
    // [Auto-translated] "Placeholder text for the ranking area"
    selectToRankEmptyUnrankedAreaText: "نص العنصر النائب لمنطقة الترتيب",
    // [Auto-translated] "Allow camera access"
    allowCameraAccess: "السماح بالوصول إلى الكاميرا", // Auto-generated string
    // [Auto-translated] "Rating icon color mode"
    scaleColorMode: "وضع لون أيقونة التصنيف",
    // [Auto-translated] "Smileys color scheme"
    rateColorMode: "نظام ألوان الوجوه الضاحكة",
    // [Auto-translated] "Copy display value"
    copyDisplayValue: "نسخ قيمة العرض", // Auto-generated string
    // [Auto-translated] "Column span"
    effectiveColSpan: "امتداد العمود",
    // [Auto-translated] "Progress bar area width"
    progressBarInheritWidthFrom: "عرض منطقة شريط التقدم",
    // [Auto-translated] "Theme name"
    themeName: "اسم الموضوع"
  },
  theme: {
    // "Advanced mode"
    advancedMode: "الوضع المتقدم",
    // "Page"
    pageTitle: "خط عنوان الصفحة",
    // "Question box"
    questionTitle: "خط عنوان السؤال",
    // "Input element"
    editorPanel: "عنصر الإدخال",
    // [Auto-translated] "Lines"
    lines: "اسطر",
    // [Auto-translated] "Default"
    primaryDefaultColor: "افتراضي",
    // [Auto-translated] "Hover"
    primaryDarkColor: "حم",
    // [Auto-translated] "Selected"
    primaryLightColor: "المحدد",
    // "Corner radius"
    cornerRadius: "نصف قطر الزاوية",
    // [Auto-translated] "Default background"
    backcolor: "الخلفية الافتراضية",
    // [Auto-translated] "Hover background"
    hovercolor: "خلفية التحويم",
    // [Auto-translated] "Font color"
    fontColor: "لون الخط",
    // [Auto-translated] "Background color"
    backgroundColor: "لون الخلفية",
    // [Auto-translated] "Default color"
    primaryForecolor: "اللون الافتراضي",
    // [Auto-translated] "Disabled color"
    primaryForecolorLight: "لون معطل",
    // [Auto-translated] "Darker"
    borderDefault: "اظلم",
    // [Auto-translated] "Lighter"
    borderLight: "أخف",
    // [Auto-translated] "Font family"
    fontFamily: "عائلة الخط",
    // [Auto-translated] "Regular"
    fontWeightRegular: "منتظم",
    // [Auto-translated] "Heavy"
    fontWeightHeavy: "ثقيل",
    // [Auto-translated] "Semi-bold"
    fontWeightSemiBold: "شبه غامق",
    // [Auto-translated] "Bold"
    fontWeightBold: "جريء",
    // [Auto-translated] "Color"
    color: "لون",
    // [Auto-translated] "Placeholder color"
    placeholderColor: "لون العنصر النائب",
    // [Auto-translated] "Size"
    size: "حجم",
    // [Auto-translated] "Line height"
    lineHeight: "ارتفاع الخط",
    // [Auto-translated] "Opacity"
    opacity: "العتامه",
    // [Auto-translated] "X"
    boxShadowX: "X",
    // [Auto-translated] "Y"
    boxShadowY: "Y",
    // [Auto-translated] "Add Shadow Effect"
    boxShadowAddRule: "إضافة تأثير الظل",
    // [Auto-translated] "Blur"
    boxShadowBlur: "طمس",
    // [Auto-translated] "Spread"
    boxShadowSpread: "انتشار",
    // [Auto-translated] "Drop"
    boxShadowDrop: "قطرة",
    // [Auto-translated] "Inner"
    boxShadowInner: "باطن",
    names: {
      // [Auto-translated] "Default"
      default: "افتراضي",
      // [Auto-translated] "Contrast"
      contrast: "تباين",
      // [Auto-translated] "Borderless"
      borderless: "بلا حدود",
      // [Auto-translated] "Flat"
      flat: "وطيء",
      // [Auto-translated] "Plain"
      plain: "واضح",
      // [Auto-translated] "Soft"
      soft: "ناعم",
      // [Auto-translated] "3D"
      threedimensional: ".3D",
      // [Auto-translated] "Monochrome"
      monochrome: "أحادي اللون"
    },
    colors: {
      // [Auto-translated] "Teal"
      teal: "البط البري",
      // [Auto-translated] "Blue"
      blue: "أزرق",
      // [Auto-translated] "Purple"
      purple: "بنفسجي",
      // [Auto-translated] "Orchid"
      orchid: "السحلب",
      // [Auto-translated] "Tulip"
      tulip: "توليب",
      // [Auto-translated] "Brown"
      brown: "أسمر",
      // [Auto-translated] "Green"
      green: "أخضر",
      // [Auto-translated] "Gray"
      gray: "رمادي"
    }
  },
  creatortheme: {
    // [Auto-translated] "Primary"
    "--sjs-primary-background-500": "ابتدائي",
    // [Auto-translated] "Secondary"
    "--sjs-secondary-background-500": "ثانوي",
    // [Auto-translated] "UI elements"
    userInterfaceBaseUnit: "عناصر واجهة المستخدم",
    // [Auto-translated] "Font"
    fontScale: "الخط",
    names: {

    }
  },
  preset: {
    names: {
      // [Auto-translated] "Basic"
      basic: "أساسي",
      // [Auto-translated] "Advanced"
      advanced: "متقدمة",
      // [Auto-translated] "Expert"
      expert: "خبير"
    },
    // [Auto-translated] "Preset applied"
    presetApplied: "تطبيق الإعداد المسبق"
  },
  // Results of survey-core/linter, shown in the JSON tab. A message key is composed as
  linter: {
    // [Auto-translated] "Line: {0}. "
    lineNumber: "الخط: {0}.", // {0} 1-based line number, prefixes an entry of the error list
    fixes: {
      "choices/dead-source": {
        // [Auto-translated] "Use the suggested name"
        setName: "استخدم الاسم المقترح"
      },
      "choices/duplicate": {
        // [Auto-translated] "Remove the repeated item"
        removeItem: "إزالة عنصر مكرر"
      },
      "element/unknown-type": {
        // [Auto-translated] "Use the suggested type"
        setType: "استخدم النوع المقترح"
      },
      "expression/unknown-function": {
        // [Auto-translated] "Use the suggested function"
        renameFunction: "استخدم الدالة المقترحة"
      },
      "mask/mismatch": {
        // [Auto-translated] "Use the suggested mask"
        setMaskType: "استخدم القناع المقترح"
      },
      "name/duplicate": {
        // [Auto-translated] "Give the element a free name"
        renameElement: "أعط العنصر اسما حرا"
      },
      "name/reserved": {
        // [Auto-translated] "Give the element a free name"
        renameElement: "أعط العنصر اسما حرا"
      },
      "property/dead": {
        // [Auto-translated] "Remove the property"
        removeKey: "إزالة الخاصية"
      },
      "property/invalid-value": {
        // [Auto-translated] "Use the nearest allowed value"
        clampToRange: "استخدم أقرب قيمة مسموح بها",
        // [Auto-translated] "Remove the property"
        removeKey: "إزالة الخاصية",
        // [Auto-translated] "Use the suggested value"
        useAllowedValue: "استخدم القيمة المقترحة"
      },
      "property/not-an-array": {
        // [Auto-translated] "Turn the value into a list"
        wrapInArray: "حول القيمة إلى قائمة"
      },
      "property/required": {
        // [Auto-translated] "Give the element a name"
        setName: "أعط العنصر اسما"
      },
      "property/unknown": {
        // [Auto-translated] "Remove the property"
        removeKey: "إزالة الخاصية",
        // [Auto-translated] "Rename the property"
        renameKey: "إعادة تسمية العقار"
      },
      "reference/unknown": {
        // [Auto-translated] "Use the suggested name"
        renameReference: "استخدم الاسم المقترح",
        // [Auto-translated] "Use the suggested name"
        setKeyName: "استخدم الاسم المقترح"
      },
      "trigger/unknown-target": {
        // [Auto-translated] "Use the suggested name"
        setName: "استخدم الاسم المقترح"
      },
      "trigger/unknown-type": {
        // [Auto-translated] "Use the suggested type"
        setType: "استخدم النوع المقترح"
      },
      "validator/unknown-type": {
        // [Auto-translated] "Use the suggested type"
        setType: "استخدم النوع المقترح"
      }
    },
    messages: {
      "expression/syntax": {
        // [Auto-translated] "The expression \"{expression}\" cannot be parsed."
        unparsable: "لا يمكن تحليل التعبير \"{تعبير}\"."
      },
      "reference/unknown": {
        // [Auto-translated] "\"{name}\" is not found - no question, panel, page, calculated value, or variable with that name exists."
        notFound: "\"{name}\" غير موجود - لا يوجد سؤال أو لوحة أو صفحة أو قيمة محسوبة أو متغير بهذا الاسم.",
        // [Auto-translated] "\"{segment}\" is not found in {containerType} \"{root}\" (reference: {name})."
        inContainer: "\"{segment}\" غير موجود في {containerType} \"{root}\" (مرجع: {name}).",
        // [Auto-translated] "\"{segment}\" is not found in the \"{scopePrefix}\" scope (reference: {name})."
        scopedUnknown: "\"{segment}\" غير موجود في نطاق \"{scopePrefix}\" (مرجع: {name}).",
        // [Auto-translated] "The keyName of \"{name}\" names \"{key}\" - \"{name}\" has no {keyNoun} with that name, so duplicate-key validation never runs."
        keyNameNotFound: "اسم المفتاح ل \"{name}\" يحمل اسم \"{key}\" - \"{name}\" لا يحتوي على {keyNoun} بهذا الاسم، لذا لا يتم تشغيل التحقق من صحة المفتاح المكرر.",
        // [Auto-translated] "\"{name}\" is not found."
        functionArgNotFound: "\"{name}\" لم يعثر."
      },
      "reference/self": {
        // [Auto-translated] "The {prop} of \"{name}\" references the element itself (reference: {reference})."
        selfReference: "يشير {prop} في \"{name}\" إلى العنصر نفسه (مرجع: {reference})."
      },
      "name/duplicate": {
        // [Auto-translated] "The name \"{name}\" is duplicated."
        elementNames: "اسم \"{name}\" مكرر.",
        // [Auto-translated] "The calculated value name \"{name}\" is already used by another calculated value."
        calculatedValueNames: "اسم القيمة المحسوبة \"{name}\" يستخدم بالفعل من قبل قيمة محسوبة أخرى.",
        // [Auto-translated] "The calculated value \"{name}\" shares its name with another element, so one of them shadows the other."
        calculatedValueShadowsElement: "القيمة المحسوبة \"{name}\" تشترك في اسمها مع عنصر آخر، لذا أحدهما يظل الآخر."
      },
      "name/shadowing": {
        // [Auto-translated] "The {nameKindText} \"{name}\" of this {ownerText} is also the built-in survey variable {{builtIn}} - the survey answers {{name}} first, so this one is unreachable in expressions."
        builtInVariable: "المتغير {nameKindText} \"{name}\" لهذا {ownerText} هو أيضا المتغير المدمج {{builtIn}} - حيث يجيب المسح على {{name}} أولا، لذا هذا السؤال غير قابل للوصول في التعبيرات.",
        // [Auto-translated] "The valueName \"{valueName}\" of \"{name}\" shares the value of {otherType} \"{otherName}\", which has no valueName of its own - \"{otherName}\" treats the fields \"{name}\" adds as unknown, and clearIncorrectValues() deletes them. Set its valueName to \"{valueName}\" too."
        valueNameShadowsElement: "valueName \"{valueName}\" ل \"{name}\" يشارك قيمة {otherType} \"{otherName}\"، والتي لا تملك valueName خاصة بها - \"{otherName}\" تعامل الحقول التي \"{name}\" تضيفها كغير معروفة، وclearIncorrectValues() تحذفها. اضبط valueName الخاص بها على \"{valueName}\" أيضا.",
        // [Auto-translated] "The row \"{key}\" of matrixdropdown \"{otherName}\" is also {sharedKeyText} \"{name}\" sharing its value - a cell object and a single value cannot both live under one key; the runtime keeps one and deletes the other."
        dropdownRowConflict: "الصف \"{key}\" في نظام السطو \"{otherName}\" هو أيضا {sharedKeyText} \"{name}\" يشارك قيمته - حيث لا يمكن لعنصر الخلية وقيمة واحدة أن يعيشا تحت مفتاح واحد؛ يحافظ وقت التشغيل على أحدهما ويحذف الآخر.",
        // [Auto-translated] "The {type} \"{name}\" shares the data key \"{dataKey}\" with {otherType} \"{otherName}\" - it keeps {shapeText} there, while \"{otherName}\" keeps {otherShapeText}; one cannot hold the other's value, so clearIncorrectValues() deletes it."
        valueShapeConflict: "يشارك {type} \"{name}\" مفتاح البيانات \"{dataKey}\" مع {otherType} \"{otherName}\" - يحتفظ ب {shapeText} هناك، بينما \"{otherName}\" يحتفظ ب {otherShapeText}; لا يمكن لأي منهما الاحتفاظ بقيمة الآخر، لذا يقوم clearIncorrectValues() بحذفه.",
        // [Auto-translated] "The data key \"{dataName}\" is also the comment key of \"{base}\" (its data key plus \"{suffix}\") - one write silently overwrites the other."
        commentKeyCollision: "مفتاح البيانات \"{dataName}\" هو أيضا مفتاح التعليق ل \"{base}\" (مفتاح بياناته بالإضافة إلى \"{لاحقة}\") - حيث يتم كتابة واحدة بصمت فوق الأخرى.",
        // [Auto-translated] "The data key \"{dataName}\" is also the totals key of \"{base}\" (its data key plus \"{suffix}\") - one write silently overwrites the other."
        totalKeyCollision: "مفتاح البيانات \"{dataName}\" هو أيضا مفتاح المجموع ل \"{base}\" (مفتاح البيانات الخاص به بالإضافة إلى \"{لاحقة}\") - حيث يتم كتابة واحدة بصمت فوق الأخرى.",
        // [Auto-translated] "The {trigger} trigger sets the variable \"{name}\", which is also the data key of question \"{questionName}\" - the variable answers {{name}} from then on, not the question."
        variableShadowsQuestion: "يقوم محفز {trigger} بتعيين المتغير \"{name}\"، وهو أيضا مفتاح بيانات السؤال \"{questionName}\" - حيث يجيب المتغير على {{name}} من تلك اللحظة فصاعدا، وليس على السؤال."
      },
      "name/reserved": {
        // [Auto-translated] "The name \"{name}\" is reserved - a member of Object.prototype."
        questionName: "الاسم \"{name}\" محفوظ - عضو في Object.prototype.",
        // [Auto-translated] "The valueName \"{valueName}\" of \"{name}\" is reserved - a member of Object.prototype."
        valueName: "قيمة الاسم \"{valueName}\" من \"{name}\" محجوزة - عضو في Object.prototype.",
        // [Auto-translated] "The column \"{name}\" of \"{matrixName}\" is reserved - a member of Object.prototype."
        columnName: "العمود \"{name}\" من \"{matrixName}\" محفوظ - وهو عضو في Object.prototype.",
        // [Auto-translated] "The item \"{name}\" of \"{questionName}\" is reserved - a member of Object.prototype."
        itemName: "العنصر \"{name}\" من \"{questionName}\" محفوظ - عضو في Object.prototype.",
        // [Auto-translated] "The row \"{rowValue}\" of \"{name}\" is reserved - a member of Object.prototype."
        rowValue: "الصف \"{rowValue}\" من \"{name}\" محجوز - وهو عضو في Object.prototype.",
        // [Auto-translated] "The calculated value \"{name}\" is reserved - a member of Object.prototype."
        calculatedValueName: "القيمة المحسوبة \"{name}\" محجوزة - وهي عضو في Object.prototype."
      },
      "element/unknown-type": {
        // [Auto-translated] "\"{name}\" has an unknown type \"{type}\"."
        unknownType: "\"{name}\" له نوع غير معروف \"{type}\".",
        // [Auto-translated] "\"{name}\" has no type - an element without a type is dropped."
        missingType: "\"{name}\" لا يحتوي على نوع - يتم حذف عنصر بدون نوع."
      },
      "property/unknown": {
        // [Auto-translated] "\"{key}\" is not a property of {ownerText} ({className})."
        unknownProperty: "\"{key}\" ليست خاصية ل {ownerText} ({className})."
      },
      "property/dead": {
        // [Auto-translated] "\"{key}\" of {ownerText} is not serializable - it takes effect on load, and is dropped from the JSON whenever the survey is saved again."
        notSerializable: "\"{key}\" من {ownerText} غير قابل للتسلسل - يبدأ مفعوله عند التحميل، ويحذف من JSON كلما تم حفظ الاستبيان مرة أخرى.",
        // [Auto-translated] "\"{key}\" and \"{aliasKey}\" of {ownerText} are two names of one property - the run time applies them in the order the JSON writes them, so \"{winner}\" wins."
        aliasDuplicate: "\"{key}\" و \"{aliasKey}\" من {ownerText} هما اسمان لخاصية واحدة - حيث يتم تطبيق وقت التشغيل عليهما بالترتيب الذي يكتبه JSON، لذا \"{winner}\" هو الفائز.",
        // [Auto-translated] "\"{key}\" is set on \"{name}\", but inputType \"{inputType}\" has no bounds - the run time ignores it."
        inertMinMax: "\"{key}\" مضبوط على \"{name}\"، لكن نوع inputType \"{inputType}\" لا حدود له - وقت التشغيل يتجاهله."
      },
      "property/invalid-value": {
        // [Auto-translated] "The {key} of {ownerText} is {valueText} - not one of the allowed values ({allowedText})."
        notInChoices: "مفتاح {OwnerText} هو {valueText} - وليس أحد القيم المسموح بها ({allowedText}).",
        // [Auto-translated] "The {key} of {ownerText} is {value}, outside its allowed range {rangeText}."
        outOfRange: "المفتاح {key} في {ownerText} هو {value}، خارج نطاقه المسموح به {rangeText}.",
        // [Auto-translated] "The valueName \"{valueName}\" of \"{name}\" contains a \".\" - expressions read {{valueName}} as a path into \"{rootKey}\", so the data key itself can never be addressed."
        valueNameDotted: "يحتوي الاسم \"{valueName}\" من \"{name}\" على \".\" - تقرأ التعبيرات {{valueName}} كمسار إلى \"{rootKey}\"، لذا لا يمكن أبدا معالجة مفتاح البيانات نفسه."
      },
      "property/required": {
        // [Auto-translated] "{ownerText} has no \"{key}\" - the property is required for a {className}."
        missing: "{ownerText} لا يحتوي على \"{key}\" - الخاصية مطلوبة ل {className}.",
        // [Auto-translated] "The name of the {className} is {valueText}, not a string - the survey cannot load it."
        notAString: "اسم {className} هو {valueText}، وليس سلسلة نصية - لا يمكن للمسح تحميله."
      },
      "property/not-an-array": {
        // [Auto-translated] "The \"{key}\" of {ownerText} is not an array - the property holds a list, and the run time wraps the value into a one-item array."
        notAnArray: "\"{key}\" في {ownerText} ليست مصفوفة - الخاصية تحتفظ بقائمة، ومدة التشغيل تلف القيمة في مصفوفة من عنصر واحد."
      },
      "variable/collision": {
        // [Auto-translated] "The variable definition declares \"{variable}\", which is also the data key of question \"{name}\" - setting the variable deletes the answer stored under that key, and {{name}} answers the host value from then on."
        questionShadowed: "تعريف المتغير يعلن \"{متغير}\"، وهو أيضا مفتاح البيانات للسؤال \"{name}\" - تعيين المتغير يحذف الإجابة المخزنة تحت ذلك المفتاح، و{{name}} يجيب على قيمة المضيف من تلك اللحظة فصاعدا.",
        // [Auto-translated] "The variable definition declares \"{variable}\", which is also the name of calculated value \"{name}\" - both write the same slot, and whichever runs last wins."
        calculatedValueShadowed: "تعريف المتغير يعلن \"{متغير}\"، وهو أيضا اسم القيمة المحسوبة \"{name}\" - كلاهما يكتب نفس الخانة، وأي من يركض آخر مرة يفوز."
      },
      "variable/preset": {
        // [Auto-translated] "variablePresets.definition is not a survey JSON object, so no variable is declared and no preset value can be checked."
        definitionNotAnObject: "variablePresets.definition ليس كائن JSON مسح، لذا لا يتم إعلان أي متغير ولا يمكن التحقق من قيمة الإعداد المسبق.",
        // [Auto-translated] "variablePresets.presets is not an array, so no preset is declared."
        presetsNotAnArray: "variablePresets.presets ليست مصفوفة، لذا لا يتم إعلان أي إعداد مسبق.",
        // [Auto-translated] "Preset #{index} is not an object."
        presetNotAnObject: "الإعداد المسبق #{index} ليس كائنا.",
        // [Auto-translated] "Preset #{index} has no name, so nothing can reference it."
        presetNameMissing: "الإعداد المسبق #{index} ليس له اسم، لذا لا يمكن لأي شيء الإشارة إليه.",
        // [Auto-translated] "Preset \"{preset}\" carries no variables object, so it sets nothing."
        presetVariablesNotAnObject: "الإعداد المسبق \"{preset}\" لا يحمل أي كائن متغيرات، لذا لا يحدد شيئا.",
        // [Auto-translated] "Preset \"{preset}\" is declared twice - a lookup by that name answers with the first one."
        duplicateName: "يتم إعلان الإعداد المسبق \"{preset}\" مرتين - حيث يجيب البحث بهذا الاسم بأول اسم للمعلوم.",
        // [Auto-translated] "Preset \"{preset}\" sets \"{variable}\", which the variable definition does not declare."
        unknownVariable: "الإعداد المسبق \"{preset}\" يحدد \"{المتغير}\"، والذي لا يعلن عنه تعريف المتغير.",
        // [Auto-translated] "Preset \"{preset}\" sets \"{variable}\" to a value the variable definition rejects: {errors}"
        invalidValue: "الإعداد المسبق \"{preset}\" يحدد \"{متغير}\" إلى قيمة يرفضها تعريف المتغير: {errors}"
      },
      "expression/unknown-function": {
        // [Auto-translated] "The function \"{functionName}\" is not registered."
        notRegistered: "الدالة \"{functionName}\" غير مسجلة."
      },
      "cycle/calculated-value": {
        // [Auto-translated] "The calculated value \"{names}\" references itself in its own expression."
        self: "القيمة المحسوبة \"{names}\" تشير إلى نفسها بتعبيرها الخاص.",
        // [Auto-translated] "Calculated values {names} depend on each other."
        loop: "القيم المحسوبة {الأسماء} تعتمد على بعضها البعض."
      },
      "cycle/trigger": {
        // [Auto-translated] "The trigger reacts to the value it sets itself (\"{setToName}\")."
        self: "يتفاعل المشغل مع القيمة التي يحددها بنفسه (\"{setToName}\").",
        // [Auto-translated] "Triggers form a loop through the values they set: {setRoots}."
        loop: "تشكل المحفزات حلقة عبر القيم التي يحددونها: {setRoots}."
      },
      "cycle/value-write": {
        // [Auto-translated] "The {label} computes the value it writes from that value itself - each run starts from the previous result, so the value depends on how many times it runs."
        self: "يحسب {label} القيمة التي يكتبها من تلك القيمة نفسها - كل تشغيل يبدأ من النتيجة السابقة، لذا تعتمد القيمة على عدد مرات التشغيل.",
        // [Auto-translated] "The {label} only copies the value it writes, so it never sets a value."
        copiesItself: "ينسخ {label} فقط القيمة التي يكتبها، لذا لا يحدد قيمة أبدا.",
        // [Auto-translated] "Values are written in a loop: {chain}. Each write reruns the expressions that read it, so the final values depend on the order the questions are answered in."
        loop: "تكتب القيم في حلقة: {chain}. كل كتابة تعيد تشغيل التعبيرات التي تقرأها، لذا تعتمد القيم النهائية على ترتيب الإجابة على الأسئلة."
      },
      "expression/unknown-choice": {
        // [Auto-translated] "The condition compares \"{name}\" to {values} - not among its choices. Available: {available}."
        notAmongChoices: "يقارن الشرط \"{name}\" ب {values} - وليس بين خياراته. متاح: {متاح}.",
        // [Auto-translated] "The condition compares \"{name}\" to {values} - no choice value contains it. Available: {available}."
        noChoiceContains: "يقارن الشرط \"{name}\" ب {values} - ولا توجد قيمة اختيار تحتويها. متاح: {متاح}."
      },
      "expression/type-mismatch": {
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" ({questionType}) has no value to compare."
        "no-value": "يطبق الشرط \"{operator}\" على \"{name}\": \"{recordName}\" ({questionType}) لا قيمة للمقارنة.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" holds {valueShapeText} - ordering and arithmetic operators do not apply to it."
        "non-scalar": "ينطبق الشرط \"{operator}\" على \"{name}\": \"{recordName}\" يحمل {valueShapeText} - ولا تنطبق عليه عوامل الترتيب والحساب.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is a boolean question - ordering operators do not apply to it."
        "boolean-ordering": "يطبق الشرط \"{operator}\" على \"{name}\": \"{recordName}\" هو سؤال منطقي - ولا تنطبق عليه عوامل الترتيب.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is a text question - its value is a string, so numeric comparison relies on implicit conversion."
        "text-ordering": "يطبق الشرط \"{operator}\" على \"{name}\": \"{recordName}\" هو سؤال نصي - قيمته سلسلة نصية، لذا تعتمد المقارنة العددية على التحويل الضمني.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" holds a date string - comparing it to the number {constValue} cannot hold."
        "date-vs-number": "ينطبق الشرط \"{operator}\" على \"{name}\": \"{recordName}\" يحمل سلسلة تاريخ - مقارنتها بالرقم الذي لا يمكن أن ينفع.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is numeric - comparing it to the string \"{constValue}\" cannot hold."
        "number-vs-string": "يطبق الشرط \"{operator}\" على \"{name}\": \"{recordName}\" رقمي - مقارنته بالسلسلة \"{constValue}\" لا يمكن أن يحدث.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" holds an array of selected values, so \"=\" compares the whole array."
        "array-vs-scalar": "يطبق الشرط \"{operator}\" على \"{name}\": \"{recordName}\" يحمل مصفوفة من القيم المحددة، لذا \"=\" يقارن المصفوفة بأكملها.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is a boolean question - comparing it to {constValue} cannot hold."
        "boolean-vs-const": "ينطبق الشرط \"{operator}\" على \"{name}\": \"{recordName}\" هو سؤال منطقي - مقارنته ب {constValue} لا يمكن أن يكون صحيحا."
      },
      "expression/contradiction": {
        // [Auto-translated] "The {prop} \"{expression}\" is always false, so \"{name}\" is never shown."
        alwaysFalse: "عبارة {prop} \"{expression} دائما خاطئة، لذا لا يظهر \"{name}\" أبدا.",
        // [Auto-translated] "The {prop} \"{expression}\" never holds, because {facts}."
        alwaysFalseViaConstants: "المقولة {prop} \"{تعبير} لا تنطبق أبدا، لأن {الحقائق}.",
        // [Auto-translated] "The {prop} \"{expression}\" never holds - no allowed value satisfies it: {facts}."
        outOfRange: "المقولة {prop} \"{تعبير} لا تنطبق أبدا - لا قيمة مسموح بها تحققها: {facts}.",
        // [Auto-translated] "The {prop} \"{expression}\" contradicts itself: {facts}."
        unsatisfiable: "المقولة {prop} \"{تعبير} تتناقض مع نفسها: {facts}."
      },
      "expression/meaningless-condition": {
        // [Auto-translated] "The {prop} \"{expression}\" is always true, so it decides nothing."
        alwaysTrue: "المقولة {prop} \"{تعبير} دائما صحيحة، لذا فهي لا تقرر شيئا.",
        // [Auto-translated] "The {prop} \"{expression}\" is arithmetic, not a comparison, so it never gives a yes or no."
        notABoolean: "العبارة {prop} \"{تعبير} هي حسابية وليست مقارنة، لذا فهي لا تعطي نعم أو لا أبدا.",
        // [Auto-translated] "Part of the {prop} \"{expression}\" has a result that is known upfront."
        meaninglessFragment: "جزء من \"{تعبير} {prop} له نتيجة معروفة من البداية.",
        // [Auto-translated] "The {prop} \"{expression}\" always holds, because {facts} - it decides nothing."
        alwaysTrueViaConstants: "المقولة {prop} \"{تعبير} دائما صحيحة، لأن {facts} - لا تقرر شيئا."
      },
      "expression/no-reference": {
        // [Auto-translated] "The {prop} \"{expression}\" does not read any question or variable."
        noReference: "لا يقرأ \"{تعبير} {prop} أي سؤال أو متغير."
      },
      "value/not-a-choice": {
        // [Auto-translated] "The default value of \"{name}\" is {valuesText}, which it can never hold. Allowed: {availableText}."
        defaultValue: "القيمة الافتراضية ل \"{name}\" هي {valuesText}، والتي لا يمكن أن تحتفظ بها أبدا. مسموح بها: {availableText}.",
        // [Auto-translated] "The correct answer of \"{name}\" is {valuesText}, which it can never hold. Allowed: {availableText}."
        correctAnswer: "الإجابة الصحيحة ل \"{name}\" هي {valuesText}، والتي لا يمكن أن تثبت أبدا. مسموح بها: {availableText}.",
        // [Auto-translated] "The trigger sets \"{name}\" to {valuesText}, which it can never hold. Allowed: {availableText}."
        triggerSetValue: "يقوم الزناد بتعيين \"{name}\" إلى {valuesText}، والذي لا يمكنه الاحتفاظ به أبدا. مسموح به: {availableText}.",
        // [Auto-translated] "The default row value sets \"{name}\" to {valuesText}, which it can never hold. Allowed: {availableText}."
        defaultRowValue: "قيمة الصف الافتراضية تضبط \"{name}\" إلى {valuesText}، والتي لا يمكنها الاحتفاظ بها أبدا. مسموح به: {availableText}.",
        // [Auto-translated] "The default panel value sets \"{name}\" to {valuesText}, which it can never hold. Allowed: {availableText}."
        defaultPanelValue: "قيمة اللوحة الافتراضية تضبط \"{name}\" إلى {valuesText}، والتي لا يمكنها الاحتفاظ بها أبدا. مسموح بها: {availableText}.",
        // [Auto-translated] "The {prop} of \"{name}\" names \"{key}\" - no such row. Available: {availableText}."
        unknownRowKey: "{prop} في \"{name}\" يذكر \"{key}\" - لا يوجد صف من هذا النوع. متاح: {availableText}.",
        // [Auto-translated] "The {prop} of \"{name}\" names \"{key}\" - no such column. Available: {availableText}."
        unknownColumnKey: "ال {prop} في \"{name}\" يذكر \"{key}\" - لا يوجد عمود من هذا القبيل. متوفر: {availableText}.",
        // [Auto-translated] "The {prop} of \"{name}\" names \"{key}\" - no such template question. Available: {availableText}."
        unknownQuestionKey: "ال {prop} في \"{name}\" يذكر \"{key}\" - لا يوجد سؤال في قالب كهذا. متاح: {availableText}.",
        // [Auto-translated] "The copyvalue trigger copies \"{fromName}\" into \"{setToName}\", but \"{fromName}\" holds {sourceShapeText} and \"{setToName}\" holds {targetShapeText}."
        copyValueShape: "يقوم مشغل قيمة النسخ بنسخ \"{fromName}\" إلى \"{setToName}\"، لكن \"{fromName}\" يحمل {sourceShapeText} و\"{setToName}\" يحمل {targetShapeText}.",
        // [Auto-translated] "The copyvalue trigger copies \"{fromName}\" into \"{setToName}\", but no value of \"{fromName}\" is among the values \"{setToName}\" can hold. Allowed: {availableText}."
        copyValueNoOverlap: "يقوم مشغل قيمة النسخ بنسخ \"{fromName}\" إلى \"{setToName}\"، لكن لا توجد قيمة \"{fromName}\" ضمن القيم التي يمكن أن يحملها \"{setToName}\". مسموح به: {availableText}."
      },
      "choices/dead-source": {
        // [Auto-translated] "\"{name}\" copies its choices from \"{source}\", but no question with that name exists."
        missing: "\"{name}\" تنسخ اختياراتها من \"{المصدر}\"، لكن لا يوجد أي شك في هذا الاسم.",
        // [Auto-translated] "\"{name}\" copies its choices from itself."
        self: "\"{name}\" ينسخ اختياراته من نفسه.",
        // [Auto-translated] "\"{name}\" copies its choices from \"{source}\" ({sourceType}), which provides neither choices nor an array of values."
        "not-a-source": "\"{name}\" ينسخ اختياراته من \"{source}\" ({sourceType})، الذي لا يوفر خيارات ولا مجموعة من القيم.",
        // [Auto-translated] "\"{name}\" reads {prop} \"{field}\" from \"{source}\", but {sourceType} \"{source}\" has no such {fieldNoun}."
        "missing-field": "\"{name}\" يقرأ {prop} \"{field}\" من \"{source}\"، لكن {sourceType} \"{source}\" لا يحتوي على مثل هذا {fieldNoun}."
      },
      "choices/duplicate": {
        // [Auto-translated] "Another item of the {prop} of \"{name}\" already has the value {valueText} - the run time keeps both items."
        duplicateValue: "عنصر آخر من {prop} ل \"{name}\" له قيمة {valueText} - حيث يحتفظ وقت التشغيل بكلا العنصرين.",
        // [Auto-translated] "The choices of \"{name}\" contain {valueText} while {toggleProp} is on - it collides with the built-in {specialItemText} item."
        specialItemCollision: "خيارات \"{name}\" تحتوي على {valueText} أثناء تشغيل {toggleProp} - حيث يصطدم بعنصر {specialItemText} المدمج."
      },
      "trigger/unknown-target": {
        // [Auto-translated] "The {trigger} trigger targets page \"{name}\", which does not exist."
        pageNotFound: "يستهدف زر {trigger} صفحة \"{name}\"، والتي لا توجد موجودة.",
        // [Auto-translated] "The {trigger} trigger targets \"{name}\", but {containerType} \"{root}\" has no {segmentNoun} \"{segment}\"."
        segmentNotFound: "يستهدف المحفز {trigger} \"{name}\"، لكن {containerType} \"{root}\" لا يحتوي على {segmentNoun} \"{segment}\".",
        // [Auto-translated] "The {trigger} trigger {verb} \"{name}\", but no {kindText} with that name exists."
        rootNotFound: "المشغلة {trigger} {verb} \"{name}\"، لكن لا يوجد {kindText} بهذا الاسم."
      },
      "trigger/unknown-type": {
        // [Auto-translated] "The trigger type \"{type}\" is not known."
        unknownType: "نوع الزناد \"{type}\" غير معروف.",
        // [Auto-translated] "The trigger has no type."
        noType: "الزناد ليس له نوع."
      },
      "validator/unknown-type": {
        // [Auto-translated] "The validator type \"{type}\" of \"{name}\" is not known."
        unknownType: "نوع المدقق \"{type}\" ل \"{name}\" غير معروف.",
        // [Auto-translated] "A validator of \"{name}\" has no type."
        noType: "المدقق ل \"{name}\" لا يملك نوعا."
      },
      "validator/dead": {
        // [Auto-translated] "The {validatorType} validator of \"{name}\" {effectText}: {causeText} ({questionType})."
        wrongValueShape: "المدقق {validatorType} ل \"{name}\" {effectText}: {causeText} ({questionType}).",
        // [Auto-translated] "The {validatorType} validator of \"{name}\" requires at least {min} and at most {max} - no answer satisfies it."
        minAboveMax: "المدقق {validatorType} ل \"{name}\" يتطلب على الأقل {min} وعلى الأكثر {max} - لا يوجد جواب يحققه.",
        // [Auto-translated] "The answercount validator of \"{name}\" requires at least {minCount} answers, above the {selectable} choices that can be selected together."
        minCountAboveChoices: "يتطلب مدقق عدد الإجابة ل \"{name}\" على الأقل {minCount} إجابات، فوق الخيارات {قابلة للاختيار} التي يمكن اختيارها معا.",
        // [Auto-translated] "The regex validator of \"{name}\" has a pattern the engine rejects: {error}."
        invalidRegex: "المدقق الريجيكس ل \"{name}\" لديه نمط يرفضه المحرك: {error}.",
        // [Auto-translated] "The expression validator of \"{name}\" has no expression, so it always passes."
        emptyExpression: "مدقق التعبير ل \"{name}\" لا يحتوي على تعبير، لذا فإنه دائما ينجح."
      },
      "element/count-contradiction": {
        // [Auto-translated] "The {minProp} of \"{name}\" is {min}, above its {maxProp} of {max} - the run time silently adjusts one of them."
        minAboveMax: "{minProp} ل \"{name}\" هو {min}، فوق {maxProp} الخاص به ل {max} - حيث يقوم وقت التشغيل بضبط أحدها بصمت.",
        // [Auto-translated] "The {countProp} of \"{name}\" is {count}, {direction} its {boundProp} of {bound} - the run time clamps it."
        countOutOfBounds: "{countProp} ل \"{name}\" هو {count}، {الاتجاه} {boundProp} ل {bound} - وقت التشغيل يثبته.",
        // [Auto-translated] "The {stepProp} of \"{name}\" is {step}, but the range it steps through ({minProp}..{maxProp}) spans only {range} - the run time clamps it."
        stepAboveRange: "{stepProp} ل \"{name}\" هو {step}، لكن النطاق الذي يمر به ({minProp}.. {maxProp}) يمتد فقط {النطاق} - حيث يثبت وقت التشغيل ذلك.",
        // [Auto-translated] "The minSelectedChoices of \"{name}\" is {min}, above the {selectable} choices that can be selected together - the question can never be answered."
        minAboveChoicesCount: "minSelectedChoices ل \"{name}\" هو {min}، فوق الخيارات {قابلة للاختيار} التي يمكن اختيارها معا - ولا يمكن الإجابة على السؤال أبدا."
      },
      "element/never-visible": {
        // [Auto-translated] "\"{name}\" can never become visible: its visibleIf reads {reads}, which {deadClause}, so the condition never holds."
        dependsOnDeadValue: "\"{name}\" لا يمكن أن تصبح مرئية أبدا: فهي مرئية إذا تقرأ {reads}، وهي {deadClause}، لذا فإن الشرط لا ينطبق أبدا."
      },
      "mask/mismatch": {
        // [Auto-translated] "The maskType \"{maskType}\" of \"{name}\" is not a known mask - the run time falls back to no mask at all."
        unknownMaskType: "نوع القناع \"{maskType}\" من \"{name}\" ليس قناعا معروفا - حيث يعود وقت التشغيل إلى عدم وجود قناع على الإطلاق.",
        // [Auto-translated] "The maskSettings of \"{name}\" set \"{key}\", which is not a property of the \"{maskType}\" mask - the run time drops it silently."
        unknownSettingsKey: "إعدادات القناع في \"{name}\" تضبط \"{key}\"، وهي ليست خاصية لقناع \"{maskType}\" - حيث يسقط وقت التشغيل ذلك بصمت.",
        // [Auto-translated] "The maskSettings of \"{name}\" are set without a maskType - the run time keeps only \"saveMaskedValue\" and drops the rest."
        settingsWithoutMask: "إعدادات mask في \"{name}\" مضبوطة بدون نوع maskType - حيث يحتفظ وقت التشغيل فقط ب \"saveMaskedValue\" ويسقط الباقي.",
        // [Auto-translated] "The {maskType} mask of \"{name}\" applies to no input: inputType \"{inputType}\" is masked only for text and tel."
        maskInertForInputType: "قناع {maskType} ل \"{name}\" ينطبق على عدم وجود إدخال: نوع inputType \"{inputType}\" مخفي فقط للنص وtel.",
        // [Auto-translated] "The datetime mask of \"{name}\" sets min/max without a pattern - the bounds apply to the pattern's date parts, so without one they do nothing."
        minMaxWithoutPattern: "قناع التاريخ في \"{name}\" يحدد الحد الأدنى/الحد الأقصى بدون نمط - الحدود تنطبق على أجزاء تاريخ النمط، لذا بدون وجود واحد لا يفعلون شيئا.",
        // [Auto-translated] "The {maskType} mask of \"{name}\" allows at least {min} and at most {max} - no value satisfies it."
        minAboveMax: "قناع {maskType} ل \"{name}\" يسمح بالحصول على الأقل {min} وعلى الأكثر {max} - لا قيمة تحقق ذلك."
      },
      "page/empty": {
        // [Auto-translated] "The dynamic panel \"{name}\" has an empty template - its panels have nothing to render."
        emptyTemplate: "اللوحة الديناميكية \"{name}\" لها قالب فارغ - لوحاتها لا تحتوي على أي شيء ليتم عرضه.",
        // [Auto-translated] "The {kindText} \"{name}\" has no elements."
        noElements: "العبارة {kindText} \"{name}\" لا تحتوي على عناصر.",
        // [Auto-translated] "The {kindText} \"{name}\" has no elements that can ever render - every element is hidden, guarded by a condition that never holds, or empty."
        noRenderableElements: "لا يحتوي \"{name}\" على {kindText} أي عناصر يمكن أن تظهر أبدا - كل عنصر مخفي، محمي بشرط لا يثبت أبدا، أو فارغ.",
        // [Auto-translated] "The detail elements of \"{name}\" are never shown: its detailPanelMode is \"none\", which is the default."
        detailElementsHidden: "عناصر التفاصيل في \"{name}\" لا تظهر أبدا: وضعها في detailPanelMode هو \"none\"، وهو الوضع الافتراضي."
      }
    },
    // Clauses appended to a base message, in this order
    suffixes: {
      // [Auto-translated] "Position: {0}."
      atPosition: "الموقع: {0}.", // {0} character offset
      // [Auto-translated] "It was built from the legacy name, operator and value properties of the trigger."
      fromLegacyTrigger: "تم بناؤه بناء على الاسم القديم، والمشغل وخصائص القيمة للزناد.",
      // [Auto-translated] "Inside: {0}."
      inScope: "الداخل: {0}.", // {0} name of the namespace
      // [Auto-translated] "Did you mean \"{0}\"?"
      didYouMean: "هل كنت تقصد \"{0}\"؟",
      // [Auto-translated] "If it is a custom component, pass its definition to the linter to enable full analysis."
      customComponentHint: "إذا كان مكونا مخصصا، مرر تعريفه إلى اللينتر لتمكين التحليل الكامل.",
      // [Auto-translated] "Register the function before linting, or list it in the linter options."
      registerFunctionHint: "سجل الوظيفة قبل وضع الوبر، أو أدرجها في خيارات اللينتر.",
      // [Auto-translated] "A misspelled type is silently dropped at run time, and a custom trigger is not covered by the target and cycle checks."
      triggerTypeDroppedHint: "النوع الذي تم إملاءه بشكل خاطئ يسقط بصمت أثناء التشغيل، ولا يغطي الفحوصات الهدف والدورة المحفز المخصص.",
      // [Auto-translated] "If it is a variable set at run time, list it in the linter options."
      knownVariablesHint: "إذا كان متغير محددا أثناء التشغيل، قم بإدراجه في خيارات linter.",
      // [Auto-translated] "The loop may be unreachable if the trigger conditions never hold together - verify the expressions."
      loopMayBeUnreachable: "قد تكون الحلقة غير قابلة للوصول إذا لم تتوافق شروط المحفز - تحقق من التعبيرات.",
      // [Auto-translated] "A defaultValueExpression applies only until its question is answered."
      defaultValueExpressionNote: "يطبق تعبير القيمة الافتراضي فقط حتى يتم الإجابة على سؤاله.",
      // [Auto-translated] "In expression: {0}"
      inExpression: "في التعبير: {0}", // {0} the expression the defect was found in
      // [Auto-translated] "Referenced in bindings."
      inBindings: "تمت الإشارة إليه في الروابط.",
      // [Auto-translated] "Referenced in the choicesByUrl {0}."
      inChoicesByUrl: "مذكور في الاختياراتByUrl {0}.", // {0} the url or the path property
      // [Auto-translated] "Referenced in the \"{0}\" text."
      inText: "مذكور في نص \"{0}\".", // {0} the localizable property the text belongs to
      // [Auto-translated] "{0}() reads that name from every entry of {1} \"{2}\"."
      functionArgInContainer: "{0} () يقرأ هذا الاسم من كل إدخال {1} \"{2}\".",
      // [Auto-translated] "The {0}() argument names no question, panel or page."
      functionArgStandalone: "الحجة {0}() لا تذكر سؤالا أو لجنة أو صفحة.",
      // [Auto-translated] "The deserializer drops a key it does not know."
      deserializerDropsKey: "يسقط جهاز إزالة التسلسل مفتاحا لا يعرفه.",
      // [Auto-translated] "The deserializer drops a validator it cannot resolve, so nothing validates."
      validatorDroppedHint: "يقوم جهاز إزالة التسلسل بإسقاط مدقق لا يستطيع حله، لذا لا شيء يتحقق من صحته.",
      // [Auto-translated] "The inputType is \"{0}\"."
      validatorInputType: "نوع الإدخال هو \"{0}\".",
      // [Auto-translated] "It is the data key of \"{0}\"."
      dataKeyOwner: "إنه مفتاح البيانات ل \"{0}\"." // {0} the element that answers under it
    },
    // The facts a contradiction rests on. {ref} is a reference as an expression writes it,
    facts: {
      // [Auto-translated] ", "
      separator: ",",
      // [Auto-translated] " and "
      and: "و",
      // [Auto-translated] "{ref} is always {value}"
      constant: "{ref} دائما {value}",
      // [Auto-translated] "{ref} is {bounds}"
      range: "{ref} هو {حدود}",
      // [Auto-translated] "at least {0}"
      atLeast: "على الأقل {0}",
      // [Auto-translated] "at most {0}"
      atMost: "في أفضل الأحوال {0}",
      conflict: {
        // [Auto-translated] "{ref} cannot be both {values}"
        equalValues: "{ref} لا يمكن أن يكونا كلاهما {قيم}",
        // [Auto-translated] "{ref} cannot be {value} and not be it"
        equalAndNotEqual: "{ref} لا يمكن أن يكون {value} ولا يكون",
        // [Auto-translated] "{ref} cannot be empty and be {value}"
        emptyAndValue: "{ref} لا يمكن أن تكون فارغة و{value}",
        // [Auto-translated] "{ref} cannot be empty and not empty"
        emptyAndNotEmpty: "{ref} لا يمكن أن يكون فارغا وغير فارغ",
        // [Auto-translated] "{ref} cannot be above {min} and below {max}"
        impossibleBounds: "{ref} لا يمكن أن يكون فوق {min} أو أقل من {max}",
        // [Auto-translated] "{ref} is asked to be one of no value at all"
        emptySet: "{ref} يطلب أن يكون واحدا بلا قيمة على الإطلاق"
      }
    },
    // Scope hints of reference/unknown. {0} is the expression variable the hint is about.
    hints: {
      // [Auto-translated] "\"{0}.\" references are only available inside a matrix cell or a matrix detail panel."
      rowScopePrefix: "المراجع \"{0}.\" متاحة فقط داخل خلية المصفوفة أو لوحة تفاصيل المصفوفة.",
      // [Auto-translated] "\"{0}\" is only available inside a matrix cell or a matrix detail panel."
      rowScopeStandalone: "\"{0}\" متاح فقط داخل خلية المصفوفة أو لوحة تفاصيل المصفوفة.",
      // [Auto-translated] "\"{0}.\" references are only available inside a dynamic panel or a panel container."
      panelScopePrefix: "المراجع \"{0}.\" متوفرة فقط داخل لوحة ديناميكية أو حاوية لوحة.",
      // [Auto-translated] "\"{0}.\" references are only available inside a dynamic panel."
      panelSiblingPrefix: "المراجع \"{0}.\" متوفرة فقط داخل لوحة ديناميكية.",
      // [Auto-translated] "\"{0}\" is only available inside a dynamic panel."
      panelStandalone: "\"{0}\" متاحة فقط داخل لوحة ديناميكية.",
      // [Auto-translated] "\"{0}\" is only available inside choice, row and column conditions."
      itemScope: "\"{0}\" متاح فقط داخل ظروف الاختيار، الصف، والأعمدة.",
      // [Auto-translated] "\"{0}.\" references are only available inside a composite question."
      compositeScopePrefix: "المراجع \"{0}.\" متاحة فقط داخل السؤال المركب.",
      // [Auto-translated] "\"{0}\" is not available inside an inArray filter, which runs against the item and then the survey."
      inArrayFilterScope: "\"{0}\" غير متوفر داخل مرشح inArray الذي يعمل على العنصر ثم الاستبيان.",
      // [Auto-translated] "\"{0}\" is a column of this matrix - reference it with the row prefix."
      matrixColumn: "\"{0}\" هو عمود من هذه المصفوفة - الإشارة إليه بالبادئة الصف.",
      // [Auto-translated] "\"{0}\" is a question of this dynamic panel - reference it with the panel prefix."
      panelQuestion: "\"{0}\" هي مسألة هذه اللوحة الديناميكية - راجع إليها بادئة اللوحة."
    },
    // Prose the linter reports as a "suggestion" instead of an identifier
    suggestions: {
      // [Auto-translated] "Set inputType: \"number\" on \"{0}\" if it collects numbers."
      setNumberInputType: "حدد نوع المدخل: \"رقم\" على \"{0}\" إذا جمع الأرقام.",
      // [Auto-translated] "Use \"contains\" or \"anyof\" for multi-select values."
      useContainsOrAnyof: "استخدم \"contains\" أو \"anyof\" لقيم الاختيار المتعدد."
    },
    // Terms the linter splices into a message as a raw code identifier
    terms: {
      containerKind: {
        // [Auto-translated] "page"
        page: "الصفحة",
        // [Auto-translated] "panel"
        panel: "لوحة"
      },
      // which of the three name properties shadows a built-in variable
      nameKind: {
        // [Auto-translated] "name"
        name: "الاسم",
        // [Auto-translated] "valueName"
        valueName: "valueName",
        // [Auto-translated] "name"
        calculatedValue: "الاسم"
      },
      // the owner of a shadowed name, when the finding carries no element type
      nameOwner: {
        // [Auto-translated] "calculated value"
        calculatedValue: "القيمة المحسوبة",
        // [Auto-translated] "element"
        default: "العنصر"
      },
      // the owner of a property, when the JSON gives it no name of its own
      owner: {
        // [Auto-translated] "the survey"
        survey: "المسح",
        // [Auto-translated] "the {0}"
        className: "{0}"
      },
      specialItem: {
        // [Auto-translated] "Other"
        other: "أخرى",
        // [Auto-translated] "None"
        none: "لا شيء",
        // [Auto-translated] "Refuse to answer"
        refuse: "ارفض الإجابة",
        // [Auto-translated] "Don't know"
        dontknow: "لا أعرف"
      },
      deadValidatorEffect: {
        // [Auto-translated] "never fires"
        neverFires: "لا يطلق أبدا",
        // [Auto-translated] "rejects every answer"
        rejectsEveryAnswer: "يرفض كل إجابة",
        // [Auto-translated] "cannot validate"
        default: "لا يمكن التحقق من صحتها"
      },
      // what the answer's shape does to the validator
      deadValidatorCause: {
        // [Auto-translated] "the question holds no answer to validate"
        noAnswer: "السؤال لا يحمل إجابة تؤكد",
        // [Auto-translated] "a length is read off a text value, and this answer has none"
        textLength: "يقرأ طول من قيمة نصية، وهذا الجواب لا يحتوي على أي قيمة",
        // [Auto-translated] "the answer is not a number and never can be"
        notANumber: "الإجابة ليست رقما ولا يمكن أن تكون أبدا",
        // [Auto-translated] "a number never matches an e-mail address"
        numberVsEmail: "الرقم لا يتطابق أبدا مع عنوان البريد الإلكتروني",
        // [Auto-translated] "the answer is not a list of values"
        notAList: "الإجابة ليست قائمة من القيم",
        // [Auto-translated] "the answer is not a value it can check"
        default: "الإجابة ليست قيمة يمكن التحقق منها"
      },
      valueShape: {
        // [Auto-translated] "an array"
        array: "مصفوفة",
        // [Auto-translated] "an object"
        object: "كائن"
      },
      dropdownRowSharer: {
        // [Auto-translated] "a row of matrix"
        matrix: "صف من المصفوفة",
        // [Auto-translated] "an item of multipletext"
        multipletext: "عنصر متعدد النصوص",
        // [Auto-translated] "a row or item of a question"
        default: "صف أو بند من سؤال"
      },
      sharedValueShape: {
        // [Auto-translated] "an array of objects"
        records: "مصفوفة من الكائنات",
        // [Auto-translated] "an object"
        object: "كائن",
        // [Auto-translated] "a plain value"
        plain: "قيمة بسيطة",
        // [Auto-translated] "a value"
        default: "قيمة"
      },
      // the shapes the two ends of a copyvalue trigger hold
      copyShape: {
        // [Auto-translated] "an array of selected values"
        array: "مصفوفة من القيم المختارة",
        // [Auto-translated] "a single value"
        scalar: "قيمة واحدة",
        // [Auto-translated] "a value"
        default: "قيمة"
      },
      // whether a row/panel count falls below its minimum or above its maximum
      countDirection: {
        // [Auto-translated] "below"
        below: "فيما يلي",
        // [Auto-translated] "above"
        above: "أعلاه"
      },
      // the verb of element/never-visible, by the number of questions the condition reads
      deadValueClause: {
        // [Auto-translated] "is never visible and never receives a value"
        one: "لا يظهر أبدا ولا يتلقى قيمة",
        // [Auto-translated] "are never visible and never receive a value"
        many: "لا تظهر أبدا ولا تحصل على قيمة"
      },
      targetKind: {
        // [Auto-translated] "question"
        question: "سؤال",
        // [Auto-translated] "question or variable"
        questionvalue: "سؤال أو متغير",
        // [Auto-translated] "page"
        page: "الصفحة"
      },
      triggerVerb: {
        // [Auto-translated] "reads"
        fromName: "قراءات",
        // [Auto-translated] "navigates to"
        gotoName: "يتنقل إلى",
        // [Auto-translated] "sets"
        default: "المجموعات"
      },
      // no "operator" table on purpose: an operator stays the identifier the JSON spells,
      sourceField: {
        // [Auto-translated] "template question"
        paneldynamic: "سؤال القالب",
        // [Auto-translated] "column"
        default: "العمود"
      },
      // the noun for the container level an unknown trigger-target segment belongs to
      segmentNoun: {
        // [Auto-translated] "template question"
        paneldynamic: "سؤال القالب",
        // [Auto-translated] "column"
        matrixdynamic: "العمود",
        // [Auto-translated] "item"
        multipletext: "العنصر",
        // [Auto-translated] "row"
        matrix: "الصف",
        // [Auto-translated] "row"
        matrixdropdownRow: "الصف",
        // [Auto-translated] "column"
        matrixdropdownColumn: "العمود",
        // [Auto-translated] "field"
        default: "الميدان"
      }
    }
  },
  // Localized default JSON for new questions (see settings.toolbox.defaultJSON)
  defaultJson: {
    choices: [
      {
        value: "item1",
        // "Item 1"
        text: "بند 1"
      },
      {
        value: "item2",
        // "Item 2"
        text: "بند 2"
      },
      {
        value: "item3",
        // "Item 3"
        text: "بند 3"
      }
    ],
    columns: [
      {
        value: "column1",
        // "Column 1"
        text: "عمود 1"
      },
      {
        value: "column2",
        // "Column 2"
        text: "عمود 2"
      },
      {
        value: "column3",
        // "Column 3"
        text: "عمود 3"
      }
    ],
    rows: [
      {
        value: "row1",
        // "Row 1"
        text: "صف 1"
      },
      {
        value: "row2",
        // "Row 2"
        text: "صف 2"
      }
    ],
    matrixColumns: [
      {
        name: "column1",
        // "Column 1"
        title: "عمود 1"
      },
      {
        name: "column2",
        // "Column 2"
        title: "عمود 2"
      },
      {
        name: "column3",
        // "Column 3"
        title: "عمود 3"
      }
    ]
  },
  expressionFunctions: {
    age: {
      // [Auto-translated] "Calculates the number of full years since a birth date."
      description: "يحسب عدد السنوات الكاملة منذ تاريخ الميلاد.",
      params: {
        // [Auto-translated] "The date of birth, usually read from a question such as {birthdate}."
        birthdate: "عادة ما يقرأ تاريخ الميلاد من سؤال مثل {تاريخ الميلاد}."
      }
    },
    avg: {
      // [Auto-translated] "Calculates the average of numbers provided individually or in arrays."
      description: "يحسب متوسط الأرقام المقدمة بشكل فردي أو في مصفوفات.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to average."
        values: "أرقام فردية أو مصفوفات من الأرقام إلى المتوسط."
      }
    },
    avgInArray: {
      // [Auto-translated] "Calculates the average of the numbers from a specified data field in a collection of items."
      description: "يحسب متوسط الأرقام من حقل بيانات محدد في مجموعة من العناصر.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "مجموعة العناصر للقراءة، مثل مصفوفة التحديد المتعدد، المصفوفة الديناميكية، أو الإجابة في اللوحة الديناميكية المشار إليها باسم '{orders}'.",
        // [Auto-translated] "The quoted name of the data field to average, such as a matrix column or panel question named `'quantity'`."
        valueField: "الاسم المقتبئ لحقل البيانات الذي يجب المتوسط، مثل عمود مصفوفة أو سؤال لوحة باسم ''quantity''.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`."
        filter: "تعبير يختار العناصر حسب قيم الحقول الخاصة بها، مثل '{price} > 0'."
      }
    },
    count: {
      // [Auto-translated] "Counts individual values and array items together, including items in nested arrays. Skips `null` and `undefined`."
      description: "يعد القيم الفردية وعناصر المصفوفة معا، بما في ذلك العناصر في المصفوفات المتداخلة. يتخطى 'null' و 'undefined'.",
      params: {
        // [Auto-translated] "Individual values or arrays of values to count."
        values: "قيم فردية أو مصفوفات من القيم للعد."
      }
    },
    countInArray: {
      // [Auto-translated] "Counts how many items have a nonempty value in the specified data field."
      description: "يعد عدد العناصر التي لها قيمة غير فارغة في حقل البيانات المحدد.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "مجموعة العناصر للقراءة، مثل مصفوفة التحديد المتعدد، المصفوفة الديناميكية، أو الإجابة في اللوحة الديناميكية المشار إليها باسم '{orders}'.",
        // [Auto-translated] "The quoted name of the data field to check for a value, such as a matrix column or panel question named `'quantity'`."
        valueField: "اسم حقل البيانات المتوفر بعلامات الاقتباس للتحقق من قيمة، مثل عمود مصفوفة أو سؤال لوحة باسم ''quantity''.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`."
        filter: "تعبير يختار العناصر حسب قيم الحقول الخاصة بها، مثل '{price} > 0'."
      }
    },
    currentDate: {
      // [Auto-translated] "Returns the current date and time."
      description: "يعيد التاريخ والوقت الحاليين."
    },
    currentYear: {
      // [Auto-translated] "Obsolete. Use the year() function instead."
      description: "قديم. استخدم دالة year() بدلا من ذلك."
    },
    dateAdd: {
      // [Auto-translated] "Shifts a date by a given number of time units."
      description: "يحرك التاريخ بعدد معين من وحدات الزمن.",
      params: {
        // [Auto-translated] "The date to shift."
        date: "تاريخ التحول.",
        // [Auto-translated] "Number of units to add. Use a negative number to subtract."
        numberToAdd: "عدد الوحدات التي يجب جمعها. استخدم رقما سالبا للطرح.",
        // [Auto-translated] "Unit to add or subtract. Use 'days' (default), 'hours', 'minutes', 'seconds', 'months', or 'years'."
        interval: "وحدة للجمع أو الطرح. استخدم 'الأيام' (الافتراضي)، 'الساعات'، 'الدقائق'، 'الثواني'، 'الأشهر'، أو 'السنوات'."
      }
    },
    dateDiff: {
      // [Auto-translated] "Measures the difference between two dates in the requested unit."
      description: "يقيس الفرق بين تاريخين في الوحدة المطلوبة.",
      params: {
        // [Auto-translated] "The start date for the comparison."
        fromDate: "تاريخ بدء المقارنة.",
        // [Auto-translated] "The end date for the comparison."
        toDate: "تاريخ انتهاء المقارنة.",
        // [Auto-translated] "Unit of the result. Use 'days' (default), 'hours', 'minutes', 'seconds', 'months', or 'years'."
        interval: "وحدة النتيجة. استخدم 'الأيام' (الافتراضي)، 'الساعات'، 'الدقائق'، 'الثواني'، 'الشهور'، أو 'السنوات'."
      }
    },
    day: {
      // [Auto-translated] "Extracts the day of the month from a date as a number from 1 to 31."
      description: "يستخرج يوم الشهر من تاريخ كرقم من 1 إلى 31.",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "قيمة تاريخ، مثل {startDate}. يستخدم تاريخ اليوم إذا تم حذفه أو فارغ."
      }
    },
    diffDays: {
      // [Auto-translated] "Obsolete. Use the diffDays() function instead."
      description: "قديم. استخدم دالة diffDays() بدلا من ذلك."
    },
    displayValue: {
      // [Auto-translated] "Looks up the display text for a question's answer."
      description: "يبحث عن نص العرض لإجابة سؤال.",
      params: {
        // [Auto-translated] "The quoted name of the question, such as 'q1'."
        questionName: "الاسم المقتبس للسؤال، مثل 'q1'.",
        // [Auto-translated] "The answer to look up, such as a choice's stored value. Uses the current answer if omitted or empty."
        value: "الإجابة التي يجب البحث عنها، مثل القيمة المخزنة للاختيار. تستخدم الإجابة الحالية إذا تم حذفها أو فارغة."
      }
    },
    getComment: {
      // [Auto-translated] "Returns the comment a respondent entered for a question: the one of a given choice, or of the 'Other' item and the question comment."
      description: "يعيد التعليق الذي أدخله المستجيب لسؤال: تعليق اختيار معين، أو التعليق على البند 'آخر' وتعليق السؤال.",
      params: {
        // [Auto-translated] "Quoted: 'q1'"
        questionName: "مقتبس: 'q1'"
      }
    },
    getDate: {
      // [Auto-translated] "Converts a value to a JavaScript Date."
      description: "يحول قيمة إلى تاريخ جافا سكريبت.",
      params: {
        // [Auto-translated] "A date question's answer or a date string, such as '2026-01-15'."
        value: "إجابة سؤال تاريخ أو سلسلة تاريخ، مثل '2026-01-15'."
      }
    },
    getYear: {
      // [Auto-translated] "Obsolete. Use the year() function instead."
      description: "قديم. استخدم دالة year() بدلا من ذلك."
    },
    hasValue: {
      // [Auto-translated] "Returns true when the survey data holds the key, even when its value is empty (\"\", null, {} or []), and false when the key is missing."
      description: "يرجع true عندما تحمل بيانات الاستطلاع المفتاح، حتى عندما تكون قيمته فارغة (\"\"، null، {} أو [])، وfalse عندما يكون المفتاح مفقودا.",
      params: {
        // [Auto-translated] "A value name or a path, quoted: 'q1', 'panel.q1', 'matrix.row1.col1'"
        name: "اسم قيمة أو مسار، مقتبس: 'q1'، 'panel.q1'، 'matrix.row1.col1'"
      }
    },
    iif: {
      // [Auto-translated] "Chooses between two values based on a condition."
      description: "يختار بين قيمتين بناء على شرط.",
      params: {
        // [Auto-translated] "An expression that determines which value to return."
        condition: "تعبير يحدد القيمة التي يجب إرجاعها.",
        // [Auto-translated] "The result when the condition is truthy."
        valueIfTrue: "النتيجة عندما يكون الشرط صادقا.",
        // [Auto-translated] "The result when the condition is falsy."
        valueIfFalse: "النتيجة عندما تكون الحالة خاطئة."
      }
    },
    isContainerReady: {
      // [Auto-translated] "Returns true if every question in the specified page or panel passes validation."
      description: "يعيد true إذا اجتاز كل سؤال في الصفحة أو اللوحة المحددة التحقق.",
      params: {
        // [Auto-translated] "The quoted name of the page or panel to validate, such as 'page1'."
        nameOfPanelOrPage: "اسم الصفحة أو اللوحة المقتبسة للتحقق منها، مثل 'page1'."
      }
    },
    isDisplayMode: {
      // [Auto-translated] "Returns true when the survey is in read-only display mode or preview mode."
      description: "يعيد true عندما يكون الاستبيان في وضع العرض للقراءة فقط أو في وضع المعاينة."
    },
    max: {
      // [Auto-translated] "Finds the largest number among individual arguments and array items."
      description: "يجد أكبر عدد بين الوسائط الفردية وعناصر المصفوفة.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to compare."
        values: "أرقام فردية أو مصفوفات أرقام للمقارنة."
      }
    },
    maxInArray: {
      // [Auto-translated] "Finds the largest number in a data field. Returns that number or a value from another field in the same item."
      description: "يجد أكبر رقم في حقل بيانات. يعيد ذلك الرقم أو قيمة من حقل آخر في نفس العنصر.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "مجموعة العناصر للقراءة، مثل مصفوفة التحديد المتعدد، المصفوفة الديناميكية، أو الإجابة في اللوحة الديناميكية المشار إليها باسم '{orders}'.",
        // [Auto-translated] "The quoted name of the data field to compare, such as a matrix column or panel question named `'price'`."
        valueField: "الاسم المقتبئ لحقل البيانات للمقارنة، مثل عمود مصفوفة أو سؤال لوحة باسم ''price''.",
        // [Auto-translated] "A quoted data field name or a filter expression. If you pass a field name, the result comes from the item with the largest number."
        returnFieldOrFilter: "اسم حقل بيانات معبر بين علامات اقتباس أو تعبير فلتر. إذا مررت اسم حقل، تأتي النتيجة من العنصر الذي يحتوي على أكبر رقم.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`. Use this parameter when `returnFieldOrFilter` specifies a data field."
        filter: "تعبير يختار العناصر حسب قيم حقولها، مثل '{price} > 0'. استخدم هذا المعامل عندما يحدد 'returnFieldOrFilter' حقل بيانات."
      }
    },
    min: {
      // [Auto-translated] "Finds the smallest number among individual arguments and array items."
      description: "يجد أصغر عدد بين الوسائط الفردية وعناصر المصفوفة.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to compare."
        values: "أرقام فردية أو مصفوفات أرقام للمقارنة."
      }
    },
    minInArray: {
      // [Auto-translated] "Finds the smallest number in a data field. Returns that number or a value from another field in the same item."
      description: "يجد أصغر رقم في حقل بيانات. يعيد ذلك الرقم أو قيمة من حقل آخر في نفس العنصر.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "مجموعة العناصر للقراءة، مثل مصفوفة التحديد المتعدد، المصفوفة الديناميكية، أو الإجابة في اللوحة الديناميكية المشار إليها باسم '{orders}'.",
        // [Auto-translated] "The quoted name of the data field to compare, such as a matrix column or panel question named `'price'`."
        valueField: "الاسم المقتبئ لحقل البيانات للمقارنة، مثل عمود مصفوفة أو سؤال لوحة باسم ''price''.",
        // [Auto-translated] "A quoted data field name or a filter expression. If you pass a field name, the result comes from the item with the smallest number."
        returnFieldOrFilter: "اسم حقل بيانات مقتبئ أو تعبير فلتر. إذا مررت اسم حقل، تأتي النتيجة من العنصر ذو الرقم الأصغر.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`. Use this parameter when `returnFieldOrFilter` specifies a data field."
        filter: "تعبير يختار العناصر حسب قيم حقولها، مثل '{price} > 0'. استخدم هذا المعامل عندما يحدد 'returnFieldOrFilter' حقل بيانات."
      }
    },
    month: {
      // [Auto-translated] "Extracts the month from a date as a number from 1 (January) to 12 (December)."
      description: "يستخرج الشهر من تاريخ كرقم من 1 (يناير) إلى 12 (ديسمبر).",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "قيمة تاريخ، مثل {startDate}. يستخدم تاريخ اليوم إذا تم حذفه أو فارغ."
      }
    },
    propertyValue: {
      // [Auto-translated] "Obsolete. Use a property reference such as `{$q1.visible}` instead."
      description: "قديم. استخدم مرجع خاصية مثل '{$q 1.visible}' بدلا من ذلك.",
      params: {
        // [Auto-translated] "The quoted name of the question, such as 'q1'."
        questionName: "الاسم المقتبس للسؤال، مثل 'q1'.",
        // [Auto-translated] "The quoted name of the property to read, such as 'visible'."
        propertyName: "اسم الخاصية المقتبسة للقراءة، مثل 'مرئي'."
      }
    },
    round: {
      // [Auto-translated] "Rounds a number to the nearest value at the specified precision."
      description: "يقرب رقما إلى أقرب قيمة بالدقة المحددة.",
      params: {
        // [Auto-translated] "The number to round."
        num: "الرقم الذي يجب تقريبه.",
        // [Auto-translated] "Number of decimal places. Defaults to 0 for rounding to a whole number."
        precision: "عدد الأرقام العشرية. الافتراضي هو 0 للتقريب إلى عدد صحيح."
      }
    },
    substring: {
      // [Auto-translated] "Extracts a portion of text using zero-based character positions."
      description: "يستخرج جزءا من النص باستخدام مواقع الحروف القائمة على الصفر.",
      params: {
        // [Auto-translated] "The text to extract from. Numbers are converted to strings before characters are extracted."
        text: "النص الذي سيتم استخراجه منه. يتم تحويل الأرقام إلى سلاسل نصية قبل استخراج الأحرف.",
        // [Auto-translated] "Zero-based position of the first character to include."
        start: "موقع صفر للحرف الأول الذي يتم تضمينه.",
        // [Auto-translated] "Zero-based position of the first character to leave out. Defaults to the end of the text."
        end: "موضع الصفر لأول حرف يتم حذفه. يحدد افتراضيا نهاية النص."
      }
    },
    sum: {
      // [Auto-translated] "Adds numbers from individual arguments and arrays, including nested arrays."
      description: "يضيف أرقاما من الوسائط والمصفوفات الفردية، بما في ذلك المصفوفات المتداخلة.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to add."
        values: "أرقام فردية أو مصفوفات من الأرقام للجمع."
      }
    },
    sumInArray: {
      // [Auto-translated] "Adds the numbers from a specified data field in a collection of items."
      description: "يضيف الأرقام من حقل بيانات محدد في مجموعة من العناصر.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "مجموعة العناصر للقراءة، مثل مصفوفة التحديد المتعدد، المصفوفة الديناميكية، أو الإجابة في اللوحة الديناميكية المشار إليها باسم '{orders}'.",
        // [Auto-translated] "The quoted name of the data field to sum, such as a matrix column or panel question named `'total'`."
        dataFieldName: "اسم الحقل الذي سيتم جمعه بين الاقتباسات، مثل عمود مصفوفة أو سؤال لوحة باسم ''total''.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`."
        filter: "تعبير يختار العناصر حسب قيم الحقول الخاصة بها، مثل '{price} > 0'."
      }
    },
    today: {
      // [Auto-translated] "Returns today's date with the time set to `00:00:00.000`. You can add or subtract days."
      description: "يعيد تاريخ اليوم مع تعيين الوقت إلى '00:00:00.000'. يمكنك إضافة أو طرح الأيام.",
      params: {
        // [Auto-translated] "Days to shift from today. Defaults to 0. Use -1 for yesterday."
        daysToAdd: "أيام للتحول من اليوم. الافتراضي إلى 0. استخدم -1 للبارحة."
      }
    },
    trunc: {
      // [Auto-translated] "Discards digits beyond the specified number of decimal places."
      description: "يتخلص من الأرقام التي تتجاوز عدد المنازل العشرية المحدد.",
      params: {
        // [Auto-translated] "The number to truncate."
        num: "الرقم الذي يجب قصه.",
        // [Auto-translated] "Number of decimal places to keep. Defaults to 0 to keep only the integer part."
        precision: "عدد المنازل العشرية التي يجب الاحتفاظ بها. افتراضيا هو 0 للحفاظ فقط على الجزء الصحيح."
      }
    },
    weekday: {
      // [Auto-translated] "Extracts the day of the week from a date as a number from 0 (Sunday) to 6 (Saturday)."
      description: "يستخرج يوم الأسبوع من تاريخ كرقم من 0 (الأحد) إلى 6 (السبت).",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "قيمة تاريخ، مثل {startDate}. يستخدم تاريخ اليوم إذا تم حذفه أو فارغ."
      }
    },
    year: {
      // [Auto-translated] "Extracts the calendar year from a date."
      description: "يستخلص السنة التقويمية من تاريخ.",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "قيمة تاريخ، مثل {startDate}. يستخدم تاريخ اليوم إذا تم حذفه أو فارغ."
      }
    }
  }
};

//Uncomment this line on creating a translation file. You should replace "en" and enStrings with your locale ("fr", "de" and so on) and your variable.
setupLocale({ localeCode: "ar", strings: arStrings });