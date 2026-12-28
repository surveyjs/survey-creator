import { setupLocale } from "survey-creator-core";

export var bgStrings = {
  // survey templates
  survey: {
    // "Duplicate"
    duplicate: "Дубликат"
  },
  // Creator tabs
  tabs: {
    // "Preview"
    preview: "Преглед",
    // "Themes"
    theme: "Теми",
    // "Translations"
    translation: "Превод",
    // "Designer"
    designer: "Дизайнер",
    // "JSON Editor"
    json: "JSON редактор",
    // "Logic"
    logic: "Логика"
  },
  // Question types
  qt: {
    // "Default"
    default: "По подразбиране",
    // "Checkboxes"
    checkbox: "Квадратчета за отметка",
    // "Long Text"
    comment: "Дълъг текст",
    // [Auto-translated] "Rich Text"
    richtext: "Форматиран текст",
    // "Image Picker"
    imagepicker: "Избор на изображение",
    // "Ranking"
    ranking: "Класиране",
    // "Image"
    image: "Изображение",
    // "Dropdown"
    dropdown: "Падащо меню",
    // "Multi-Select Dropdown"
    tagbox: "Падащо меню за множествен избор",
    // "File Upload"
    file: "Качване на файл",
    // [Auto-translated] "HTML"
    html: "HTML",
    // "Single-Select Matrix"
    matrix: "Матрица с единичен избор",
    // "Multi-Select Matrix"
    matrixdropdown: "Матрица с множествен избор",
    // "Dynamic Matrix"
    matrixdynamic: "Динамична матрица",
    // "Multiple Textboxes"
    multipletext: "Множество от текстови полета",
    // "Panel"
    panel: "Панел",
    // "Dynamic Panel"
    paneldynamic: "Динамичен панел",
    // "Radio Button Group"
    radiogroup: "Група радиобутони",
    // "Rating Scale"
    rating: "Рейтингова скала",
    // [Auto-translated] "Slider"
    slider: "Плъзгач",
    // "Single-Line Input"
    text: "Едноредов вход",
    // "Yes/No (Boolean)"
    boolean: "Да/Не (булеви стойности)",
    // "Expression (read-only)"
    expression: "Израз (само за четене)",
    // "Signature"
    signaturepad: "Подпис",
    // [Auto-translated] "Filter"
    filter: "Филтър",
    // "Button Group"
    buttongroup: "Група бутони"
  },
  toolboxCategories: {
    // "General"
    general: "Общ",
    // "Choice Questions"
    choice: "Въпроси за избор",
    // "Text Input Questions"
    text: "Въпроси с въвеждане на текст",
    // "Containers"
    containers: "Контейнери",
    // "Matrix Questions"
    matrix: "Матрица с въпроси",
    // "Misc"
    misc: "Разни"
  },
  // Strings in SurveyJS Creator
  ed: {
    // "Default ({0})"
    defaultLocale: "По подразбиране ({0})",
    // "Settings"
    settings: "Настройки",
    // "Open settings"
    settingsTooltip: "Отваряне на настройките",
    // "Survey Settings"
    surveySettings: "Настройки на анкетата",
    // "Survey settings"
    surveySettingsTooltip: "Настройки на проучването",
    // [Auto-translated] "Theme Settings"
    themeSettings: "Настройки на тема",
    // [Auto-translated] "Theme settings"
    themeSettingsTooltip: "Настройки на темата",
    // [Auto-translated] "Creator Settings"
    creatorSettingTitle: "Настройки на създателя",
    // "Show Panel"
    showPanel: "Показване на панела",
    // "Hide Panel"
    hidePanel: "Скриване на панела",
    // "Select previous"
    prevSelected: "Избиране на предишен",
    // "Select next"
    nextSelected: "Избиране на следващ",
    // [Auto-translated] "Focus previous"
    prevFocus: "Фокус предишен",
    // [Auto-translated] "Focus next"
    nextFocus: "Фокусирай се върху следващия",
    // "Survey"
    surveyTypeName: "Анкета",
    // "Page"
    pageTypeName: "Страница",
    // "page"
    newPageName: "страница",
    // "question"
    newQuestionName: "въпрос",
    // "panel"
    newPanelName: "панел",
    // "Preview Survey Again"
    testSurveyAgain: "Прегледай анкетата отново",
    // "You had to navigate to"
    navigateToMsg: "Трябва да навигираш до",
    // "Save Survey"
    saveSurvey: "Запазване на анкетата",
    // "Save Survey"
    saveSurveyTooltip: "Запазване на анкетата",
    // [Auto-translated] "Save Theme"
    saveTheme: "Запиши темата",
    // [Auto-translated] "Save Theme"
    saveThemeTooltip: "Запиши темата",
    // "Hide errors"
    jsonHideErrors: "Скриване на грешки",
    // "Show errors"
    jsonShowErrors: "Показване на грешки",
    // [Auto-translated] "Fix error"
    jsonFixError: "Грешка при поправка",
    // [Auto-translated] "The survey JSON must be an object."
    jsonRootNotObject: "JSON на анкетата трябва да е обект.",
    // "Undo"
    undo: "Отмяна",
    // "Redo"
    redo: "Повтаряне",
    // [Auto-translated] "Expand"
    expandTooltip: "Разширявам",
    // [Auto-translated] "Collapse"
    collapseTooltip: "Срив",
    // "Expand All"
    expandAllTooltip: "Разширете всички",
    // "Collapse All"
    collapseAllTooltip: "Свиване на всички",
    // [Auto-translated] "Zoom In"
    zoomInTooltip: "Увеличете",
    // [Auto-translated] "Zoom to 100%"
    zoom100Tooltip: "Увеличете до 100%",
    // [Auto-translated] "Zoom Out"
    zoomOutTooltip: "Намаляване на мащаба",
    // [Auto-translated] "Lock expand/collapse state for questions"
    lockQuestionsTooltip: "Заключване на състояние на разгъване/свиване за въпроси",
    // "Show more"
    showMoreChoices: "Покажи повече.",
    // "Show less"
    showLessChoices: "Покажи по-малко.",
    // [Auto-translated] "Unknown function: \"{0}\"."
    expressionUnknownFunction: "Неизвестна функция: \"{0}\".",
    // [Auto-translated] "Unknown functions: \"{0}\"."
    expressionUnknownFunctions: "Неизвестни функции: \"{0}\".",
    // [Auto-translated] "Unknown variable: \"{0}\"."
    expressionUnknownVariable: "Неизвестна променлива: \"{0}\".",
    // [Auto-translated] "Unknown variables: \"{0}\"."
    expressionUnknownVariables: "Неизвестни променливи: \"{0}\".",
    // [Auto-translated] "Syntax error."
    expressionSyntaxError: "Синтактична грешка.",
    // [Auto-translated] "Semantic error."
    expressionSemanticsError: "Семантична грешка.",
    // [Auto-translated] "Did you mean {0}?"
    expressionDidYouMean: "Имаше предвид {0}?",
    // [Auto-translated] "Insert question or variable"
    expressionInsertVariable: "Вмъкнете въпрос или променлива",
    // [Auto-translated] "Insert function"
    expressionInsertFunction: "Функция за вмъкване",
    // [Auto-translated] "Type to search..."
    expressionPickerSearchPlaceholder: "Въведете за търсене...",
    // [Auto-translated] "Suggestions"
    expressionSuggestions: "Предложения",
    // [Auto-translated] "Returns: {0}"
    expressionFunctionReturns: "Връщания: {0}", // {0} the function's return type
    // [Auto-translated] "Show details"
    expressionShowDetails: "Покажи подробности",
    // [Auto-translated] "Hide details"
    expressionHideDetails: "Скриване на детайли",
    // "Toolbox"
    toolbox: "Кутия с инструменти",
    // [Auto-translated] "Search"
    toolboxSearch: "Търсене",
    // [Auto-translated] "Type to search..."
    toolboxFilteredTextPlaceholder: "Въведете за търсене...",
    // [Auto-translated] "No results found"
    toolboxNoResultsFound: "Няма намерени резултати",
    // [Auto-translated] "No properties to display"
    propertyGridEmptySurveyText: "Няма свойства за показване",
    // "Type to search..."
    propertyGridFilteredTextPlaceholder: "Въведи за търсене...",
    // [Auto-translated] "No results found"
    propertyGridNoResultsFound: "Няма намерени резултати",
    // [Auto-translated] "Start configuring your form"
    propertyGridPlaceholderTitle: "Започнете да конфигурирате формуляра си",
    // [Auto-translated] "Click any category icon to explore survey settings. Additional settings will become available once you add a survey element to the design surface."
    propertyGridPlaceholderDescription: "Щракнете върху която и да е икона на категория, за да разгледате настройките на проучването. Допълнителни настройки ще станат налични, след като добавите елемент на проучване към повърхността за проектиране.",
    // "Survey Results "
    surveyResults: "Резултати от анкетата ",
    // "As Table"
    surveyResultsTable: "Като таблица",
    // "As JSON"
    surveyResultsJson: "Като JSON",
    // "Question Title"
    resultsTitle: "Заглавие на въпроса",
    // "Question Name"
    resultsName: "Име на въпроса",
    // "Answer Value"
    resultsValue: "Стойност на отговора",
    // "Display Value"
    resultsDisplayValue: "Показване на стойност",
    // "Modified"
    modified: "Променен",
    // "Saving"
    saving: "Спасен",
    // "Saved"
    saved: "Запазен",
    // "Error! Editor content is not saved."
    saveError: "Грешка! Съдържанието на редактора не е запазено.",
    // [Auto-translated] "Theme Settings"
    themePropertyGridTitle: "Настройки на тема",
    // [Auto-translated] "Add Language"
    addLanguageTooltip: "Добавяне на език",
    // "Languages"
    translationLanguages: "Езици",
    // [Auto-translated] "Are you certain you wish to delete all strings for this language?"
    translationDeleteLanguage: "Сигурни ли сте, че искате да изтриете всички низове за този език?",
    // "Select language to translate"
    translationAddLanguage: "Изберане на език за превод",
    // "All Strings"
    translationShowAllStrings: "Всички низове",
    // "Used Strings Only"
    translationShowUsedStringsOnly: "Само използвани низове",
    // [Auto-translated] "Used Strings"
    translationUsedStrings: "Използвани низове",
    // [Auto-translated] "Strings to show"
    translationStringsFilter: "Низове за показване",
    // "All Pages"
    translationShowAllPages: "Всички страници",
    // "No strings to translate. Please change the filter."
    translationNoStrings: "Няма низове за превод. Моля, промени филтъра.",
    // "Export to CSV"
    translationExportToSCVButton: "Експортиране в CSV",
    // "Import from CSV"
    translationImportFromSCVButton: "Импортиране от CSV",
    // [Auto-translated] "Auto-translate All"
    translateUsigAI: "Автоматичен превод на всички",
    // [Auto-translated] "Translate from: "
    translateUsigAIFrom: "Преведи от: ",
    // [Auto-translated] "Translate remaining strings"
    translateRemainingStrings: "Превод на останалите низове",
    // [Auto-translated] "Untranslated strings"
    translationDialogTitle: "Непреведени низове",
    // "Merge {0} with default locale"
    translationMergeLocaleWithDefault: "Обединение {0} с локалната стойност по подразбиране",
    // "Translation..."
    translationPlaceHolder: "Превод...",
    // [Auto-translated] "Source: "
    translationSource: "Източник: ",
    // [Auto-translated] "Target: "
    translationTarget: "Цел: ",
    // [Auto-translated] "Element"
    translationColumnElement: "Елемент",
    // [Auto-translated] "String"
    translationColumnString: "Струна",
    // [Auto-translated] "Source language"
    translationSourceLanguage: "Изходен език",
    // [Auto-translated] "Target language"
    translationTargetLanguage: "Целеви език",
    // [Auto-translated] "{0} of {1} strings translated"
    translationProgress: "{0} от {1} струни преведени",
    // [Auto-translated] "Are you certain you wish to delete all translated strings for the selected language?"
    translationClearProgress: "Сигурни ли сте, че искате да изтриете всички преведени низове за избрания език?",
    // [Auto-translated] "Form"
    translationSideBySideViewForm: "Форма",
    // [Auto-translated] "Grid"
    translationSideBySideViewGrid: "Мрежа",
    // [Auto-translated] "View"
    translationView: "Изглед",
    // [Auto-translated] "Translate Manually"
    translationTranslateManually: "Превод ръчно",
    // [Auto-translated] "Clear All"
    translationClearAll: "Изчисти всичко",
    // [Auto-translated] "Clear all translations for {0}?"
    translationClearAllTitle: "Да изчистя всички преводи за {0}?",
    // [Auto-translated] "You can restore these translations with Undo."
    translationClearAllMessage: "Можете да възстановите тези преводи с бутона „Отмяна“ в лентата с инструменти.",
    // [Auto-translated] "Actions"
    translationActions: "Действия",
    // [Auto-translated] "Download as CSV"
    translationDownloadCSV: "Изтеглете като CSV",
    // [Auto-translated] "Translate strings"
    translateStrings: "Превод на низове",
    // [Auto-translated] "Survey Strings"
    translationSurveyStrings: "Survey Strings",
    // [Auto-translated] "No strings to translate"
    translationStateNothingToTranslate: "Няма струни за превод",
    // [Auto-translated] "All strings are translated"
    translationStateAllTranslated: "Всички струни са преведени",
    // [Auto-translated] "{0} strings are not translated"
    translationStateUntranslated: "{0} струни не се превеждат",
    // [Auto-translated] "YouTube links are not supported."
    translationYouTubeNotSupported: "Връзките в YouTube не се поддържат.",
    // [Auto-translated] "Export"
    themeExportButton: "Износ",
    // [Auto-translated] "Import"
    themeImportButton: "Внос",
    // [Auto-translated] "Export"
    surveyJsonExportButton: "Износ",
    // [Auto-translated] "Import"
    surveyJsonImportButton: "Внос",
    // [Auto-translated] "Copy to clipboard"
    surveyJsonCopyButton: "Копиране в системния буфер",
    // [Auto-translated] "Format JSON"
    surveyJsonFormatButton: "Формат JSON",
    // [Auto-translated] "Reset theme settings to default"
    themeResetButton: "Връщане на настройките на тема в начално състояние по подразбиране",
    // [Auto-translated] "Do you really want to reset the theme? All your customizations will be lost."
    themeResetConfirmation: "Наистина ли искате да нулирате темата? Всички ваши персонализации ще бъдат загубени.",
    // [Auto-translated] "Yes, reset the theme"
    themeResetConfirmationOk: "Да, нулирайте темата",
    // "Add Question"
    addNewQuestion: "Добавяне на въпрос",
    // [Auto-translated] "Select question type"
    selectQuestionType: "Изберете тип въпрос",
    // "Select page..."
    selectPage: "Избиране на страница...",
    // [Auto-translated] "Choices are copied from"
    carryForwardChoicesCopied: "Възможностите за избор се копират от",
    // [Auto-translated] "Choices are loaded from a web service."
    choicesLoadedFromWebText: "Възможностите за избор се зареждат от уеб услуга.",
    // [Auto-translated] "Go to settings"
    choicesLoadedFromWebLinkText: "Отидете в настройките",
    // [Auto-translated] "Preview of loaded choice options"
    choicesLoadedFromWebPreviewTitle: "Визуализация на заредените опции за избор",
    // [Auto-translated] "Edit expression"
    expressionBannerLinkText: "Редакция на израза",
    // "HTML content will be here."
    htmlPlaceHolder: "HTML съдържанието ще бъде тук.",
    // "Drop a question from the toolbox here."
    panelPlaceHolder: "Пусни въпроса от кутията с инструменти тук.",
    // "The survey is empty. Drag an element from the toolbox or click the button below."
    surveyPlaceHolder: "Анкетата е празна. Плъзни елемент от кутията с инструменти или щракни върху бутона по-долу.",
    // [Auto-translated] "The page is empty. Drag an element from the toolbox or click the button below."
    pagePlaceHolder: "Страницата е празна. Плъзнете елемент от кутията с инструменти или щракнете върху бутона по-долу.",
    // "Drag and drop an image here or click the button below and choose an image to upload"
    imagePlaceHolder: "Плъзни и пусни изображение тук или щракни върху бутона по-долу и избери изображение за качване.",
    // "Click the \"Add Question\" button below to start creating your form."
    surveyPlaceHolderMobile: "Кликнете върху бутона \"Добавяне на въпрос\" по-долу, за да започнете да създавате своя формуляр.",
    // [Auto-translated] "Your form is empty"
    surveyPlaceholderTitle: "Вашият формуляр е празен",
    // [Auto-translated] "Your form is empty"
    surveyPlaceholderTitleMobile: "Вашият формуляр е празен",
    // [Auto-translated] "Drag an element from the toolbox or click the button below."
    surveyPlaceholderDescription: "Плъзнете елемент от кутията с инструменти или щракнете върху бутона по-долу.",
    // [Auto-translated] "Drag an element from the toolbox or click the button below."
    surveyPlaceholderDescriptionMobile: "Плъзнете елемент от кутията с инструменти или щракнете върху бутона по-долу.",
    // [Auto-translated] "No preview"
    previewPlaceholderTitle: "Няма предварителен преглед",
    // [Auto-translated] "No preview"
    previewPlaceholderTitleMobile: "Няма предварителен преглед",
    // [Auto-translated] "The survey doesn't contain any visible elements."
    previewPlaceholderDescription: "Проучването не съдържа никакви видими елементи.",
    // [Auto-translated] "The survey doesn't contain any visible elements."
    previewPlaceholderDescriptionMobile: "Проучването не съдържа никакви видими елементи.",
    // [Auto-translated] "No strings to translate"
    translationsPlaceholderTitle: "Няма низове за превод",
    // [Auto-translated] "No strings to translate"
    translationsPlaceholderTitleMobile: "Няма низове за превод",
    // [Auto-translated] "Add elements to your form or change the strings filter in the toolbar."
    translationsPlaceholderDescription: "Добавете елементи към вашата форма или променете филтъра за низове в лентата с инструменти.",
    // [Auto-translated] "Add elements to your form or change the strings filter in the toolbar."
    translationsPlaceholderDescriptionMobile: "Добавете елементи към вашата форма или променете филтъра за низове в лентата с инструменти.",
    // "Click the \"Add Question\" button below to add a new element to the page."
    pagePlaceHolderMobile: "Кликнете върху бутона \"Добавяне на въпрос\" по-долу, за да добавите нов елемент към страницата.",
    // "Click the \"Add Question\" button below to add a new element to the panel."
    panelPlaceHolderMobile: "Кликнете върху бутона \"Добавяне на въпрос\" по-долу, за да добавите нов елемент към панела.",
    // [Auto-translated] "Click the button below and choose an image to upload"
    imagePlaceHolderMobile: "Кликнете върху бутона по-долу и изберете изображение за качване",
    // "Choose Image"
    imageChooseImage: "Избери изображение.",
    // "Add {0}"
    addNewTypeQuestion: "Добави {0}", // {0} is localizable question type
    // [Auto-translated] "[LOGO]"
    chooseLogoPlaceholder: "[ЛОГО]",
    // [Auto-translated] "Upload logo"
    chooseLogoAriaLabel: "Логото за качване",
    // "Item "
    choices_Item: "Елемент ",
    // [Auto-translated] "Select a file"
    selectFile: "Изберете файл",
    // [Auto-translated] "Remove the file"
    removeFile: "Премахване на файла",
    lg: {
      // "Add New Rule"
      addNewItem: "Добавяне на ново правило",
      // "Create a rule to customize the flow of the survey."
      empty_tab: "Създай правило за персонализиране на анкетата.",
      // [Auto-translated] "No logical rules"
      logicPlaceholderTitle: "Няма логически правила",
      // [Auto-translated] "No logical rules"
      logicPlaceholderTitleMobile: "Няма логически правила",
      // [Auto-translated] "Create a rule to customize the flow of the survey."
      logicPlaceholderDescription: "Създайте правило за персонализиране на потока на проучването.",
      // [Auto-translated] "Create a rule to customize the flow of the survey."
      logicPlaceholderDescriptionMobile: "Създайте правило за персонализиране на потока на проучването.",
      // "Show/hide page"
      page_visibilityName: "Показване (скриване) на страница",
      // "Enable/disable page"
      page_enableName: "Активиране (деактивиране) на страница",
      // [Auto-translated] "Make page required"
      page_requireName: "Направи страницата задължителна",
      // "Show/hide panel"
      panel_visibilityName: "Показване (скриване) на панел",
      // "Enable/disable panel"
      panel_enableName: "Активиране (деактивиране) на панел",
      // [Auto-translated] "Make panel required"
      panel_requireName: "Направете панела задължителен",
      // "Show/hide question"
      question_visibilityName: "Показване (скриване) на въпрос",
      // "Enable/disable question"
      question_enableName: "Активиране (деактивиране) на въпрос",
      // "Make question required"
      question_requireName: "Задай въпроса като задължителен.",
      // [Auto-translated] "Reset question value"
      question_resetValueName: "Нулиране на стойността на въпроса",
      // [Auto-translated] "Set question value"
      question_setValueName: "Задаване на стойност на въпрос",
      // "Show/hide column"
      column_visibilityName: "Показване (скриване) на колона",
      // "Enable/disable column"
      column_enableName: "Активиране (деактивиране) на колона",
      // "Make column required"
      column_requireName: "Задай колоната като задължителна.",
      // [Auto-translated] "Reset column value"
      column_resetValueName: "Нулиране на стойността на колона",
      // [Auto-translated] "Set column value"
      column_setValueName: "Задаване на стойност на колона",
      // "Complete survey"
      trigger_completeName: "Попълнена анкета",
      // "Set answer"
      trigger_setvalueName: "Задаване на отговор",
      // "Copy answer"
      trigger_copyvalueName: "Копиране на отговор",
      // "Skip to question"
      trigger_skipName: "Преминаване към въпрос",
      // "Run expression"
      trigger_runExpressionName: "Стартиране на израза",
      // "Set \"Thank You\" page markup"
      completedHtmlOnConditionName: "Задай маркиране на страницата \"Анкетата е завършена.\".",
      // "Make the page visible when the logical expression evaluates to true. Otherwise, keep the page invisible."
      page_visibilityDescription: "Страницата става видима, ако логическият израз върне истина. В противен случай остава невидима.",
      // "Make the page visible when the logical expression evaluates to true. Otherwise, keep the panel invisible."
      panel_visibilityDescription: "Панелът става видим, ако логическият израз върне истина. В противен случай остава невидим.",
      // "Make the panel and all elements inside it enabled when the logical expression evaluates to true. Otherwise, keep them disabled."
      panel_enableDescription: "Панелът и всички елементи в него стават активирани, ако логическият израз върне истина. В противен случай остават деактивирани.",
      // "Make the question visible when the logical expression evaluates to true. Otherwise, keep the question invisible."
      question_visibilityDescription: "Въпросът става видим, ако логическият израз върне истина. В противен случай остава невидим.",
      // "Make the question enabled when the logical expression evaluates to true. Otherwise, keep the question disabled."
      question_enableDescription: "Въпросът става активиран, ако логическият израз върне истина. В противен случай остава деактивиран.",
      // "Question becomes required when the logical expression evaluates to true."
      question_requireDescription: "Въпросът става задължителен, ако логическият израз върне истина.",
      // "When the logical expression evaluates to true, the survey ends, and the respondent sees the \"Thank you\" page."
      trigger_completeDescription: "Когато логическият израз върне вярно, анкетата приключва и потребителят вижда страницата 'Благодаря'.",
      // "When question values used in the logical expression are changed, and the expression evaluates to true, the specified value is assigned to the selected question."
      trigger_setvalueDescription: "Когато стойностите на въпроса, които се използват в логическия израз, се променят и логическият израз върне вярно, тогава стойността се задава от избрания въпрос.",
      // "When question values used in the logical expression are changed, and the expression evaluates to true, the value of the selected question is copied to another question."
      trigger_copyvalueDescription: "Когато стойностите на въпроса, които се използват в логическия израз, се променят и логическият израз върне вярно, тогава стойността на един избран въпрос се копира в друг избран въпрос.",
      // "When the logical expression evaluates to true, the survey focuses/jumps to the selected question."
      trigger_skipDescription: "Когато логическият израз върне вярно, анкетата преминава / фокусира се към избрания въпрос.",
      // "When the logical expression evaluates to true, the survey evaluates another expression. Optionally, the result of the latter expression can be assigned as a value to the selected question"
      trigger_runExpressionDescription: "Когато логическият израз върне истина, тогава се изпълнява персонализираният израз. По желание може да зададете този израз в избрания въпрос.",
      // "If the logical expression evaluates to true, the \"Thank You\" page displays the specified content."
      completedHtmlOnConditionDescription: "Ако логическият израз върне вярно, то текстът по подразбиране за страницата „Благодаря“ се променя с дадения.",
      // "New rule"
      itemEmptyExpressionText: "Ново правило",
      // "make page {0} visible"
      page_visibilityText: "направи страница {0} видима", // {0} page name
      // "make panel {0} visible"
      panel_visibilityText: "направи панел {0} видим", // {0} panel name
      // "make panel {0} enable"
      panel_enableText: "направи панел {0} активен", // {0} panel name
      // "make question {0} visible"
      question_visibilityText: "направи въпрос {0} видим", // {0} question name
      // "make question {0} enable"
      question_enableText: "направи въпрос {0} активен", // {0} question name
      // "make question {0} required"
      question_requireText: "направи въпрос {0} задължителен", // {0} question name
      // [Auto-translated] "reset value for question: {0}"
      question_resetValueText: "нулиране на стойността за въпрос: {0}", // {0} question name.
      // [Auto-translated] "assign value: {1} to question: {0}"
      question_setValueText: "присвояване на стойност: {1} на въпрос: {0}", // {0} question name and {1} setValueExpression
      // "make column {0} of question {1} visible"
      column_visibilityText: "направи колона {0} на въпрос {1} видима", // {0} column name, {1} question name
      // "make column {0} of question {1} enable"
      column_enableText: "направи колона {0} на въпрос {1} активна", // {0} column name, {1} question name
      // "make column {0} of question {1} required"
      column_requireText: "направи колона {0} на въпрос {1} задължителна", // {0} column name, {1} question name
      // [Auto-translated] "reset cell value for column: {0}"
      column_resetValueText: "Нулиране на стойността на клетката за колона: {0}", // {0} column name
      // [Auto-translated] "assign cell value: {1} to column: {0}"
      column_setValueText: "Присвояване на стойност на клетка: {1} на колона: {0}", // {0} column name and {1} setValueExpression
      // [Auto-translated] "An expression whose result will be assigned to the target question."
      setValueExpressionPlaceholder: "Израз, чийто резултат ще бъде присвоен на целевия въпрос.",
      // [Auto-translated] "Enter a value..."
      calculatedValuePlaceholder: "Въведете стойност...",
      // "survey becomes completed"
      trigger_completeText: "анкетата е завършена",
      // "set into question: {0} value {1}"
      trigger_setvalueText: "задай на въпрос: {0} стойност {1}", // {0} question name, {1} setValue
      // [Auto-translated] "clear question value: {0}"
      trigger_setvalueEmptyText: "ясна стойност на въпроса: {0}", // {0} question name
      // "copy into question: {0} value from question {1}"
      trigger_copyvalueText: "копирай във въпрос: {0} стойност от въпрос {1}", // {0} and {1} question names
      // "survey skip to the question {0}"
      trigger_skipText: "анкетата преминава към въпрос {0}", // {0} question name
      // "run expression: '{0}'"
      trigger_runExpressionText1: "стартов израз: '{0}'", // {0} the expression
      // " and set its result into question: {0}"
      trigger_runExpressionText2: " и постави резултата му под въпрос: {0}", // {0} question name
      // "show custom text for the \"Thank You\" page."
      completedHtmlOnConditionText: "показване на персонализиран текст за страницата „Благодарности“.",
      // "All Questions"
      showAllQuestions: "Всички въпроси",
      // "All Action Types"
      showAllActionTypes: "Всички типове действие",
      // "Condition(s)"
      conditions: "Условие/условия",
      // "Action(s)"
      actions: "Действие/действия",
      // "Define action(s)"
      actionsEditorTitle: "Дефинирай действието/действията",
      // "Delete Action"
      deleteAction: "Изтриване на действие",
      // "Add Action"
      addNewAction: "Добавяне на действие",
      // "Select action..."
      selectedActionCaption: "Избиране на действие...",
      // "The logic expression is empty or invalid. Please correct it."
      expressionInvalid: "Логическият израз е празен или невалиден. Моля, коригирайте го.",
      // "Please fix issues in your action(s)."
      actionInvalid: "Моля, отстрани проблемите във вашите действия.",
      // "Logical rules are incomplete"
      uncompletedRule_title: "Сигурен ли си, че искаш да напуснеш раздела?",
      // "You have not completed some of the logical rules. If you leave the tab now, the changes will be lost. Do you still want to leave the tab without completing the changes?"
      uncompletedRule_text: "Едно или повече логически правила са незавършени. Ако напуснеш раздела, тези промени, които не може да бъдат приложени, ще изчезнат. Сигурен ли си, че искаш да напуснеш раздела?",
      // "Yes"
      uncompletedRule_apply: "Да",
      // "No, I want to complete the rules"
      uncompletedRule_cancel: "Не, искам да попълня правилата."
    }
  },
  // Host application variables
  vp: {
    // [Auto-translated] "Variable preset"
    selectorTitle: "Пресет за променливи",
    // [Auto-translated] "None"
    noPreset: "Няма",
    // [Auto-translated] "View variable values"
    view: "Вижте стойностите на променливите",
    // [Auto-translated] "Variable values"
    viewTitle: "Променливи стойности",
    // [Auto-translated] "Manage presets"
    edit: "Управление на предварителни настройки",
    // [Auto-translated] "Variable Presets"
    editorTitle: "Променливи пресети",
    // [Auto-translated] "Preset"
    presetName: "Предварително зададен",
    // [Auto-translated] "Description"
    presetDescription: "Описание",
    // [Auto-translated] "Add preset"
    addPreset: "Добави предварително настроение",
    // [Auto-translated] "New preset"
    newPresetName: "Нов предварително сет",
    // [Auto-translated] "Delete preset"
    deletePreset: "Изтрий предварителния сет",
    // [Auto-translated] "Back"
    back: "Назад",
    // [Auto-translated] "A preset with this name already exists"
    presetNameIsNotUnique: "Вече съществува пресет с това име",
    // [Auto-translated] "Enter a preset name"
    presetNameIsEmpty: "Въведете предварително зададено име",
    // [Auto-translated] "Preset"
    listNameColumn: "Предварително зададен",
    // [Auto-translated] "Description"
    listDescriptionColumn: "Описание"
  },
  // AI assistant for expressions and conditions
  aiex: {
    // [Auto-translated] "Expression Assistant"
    title: "Асистент по изразяване",
    // [Auto-translated] "Write with AI"
    actionTitle: "Пиши с изкуствен интелект",
    // [Auto-translated] "Describe what the expression should do"
    promptTitle: "Опишете какво трябва да прави изразът",
    // [Auto-translated] "For example: show this question when the respondent is 18 or older"
    promptPlaceholder: "Например: покажете този въпрос, когато респондентът е на 18 или повече години",
    // [Auto-translated] "Describe the condition in words"
    promptLineTitle: "Опишете състоянието с думи",
    // [Auto-translated] "Generate"
    generate: "Генерирай",
    // [Auto-translated] "Refine"
    refine: "Усъвършенствайте",
    // [Auto-translated] "Explain"
    explain: "Обяснете",
    // [Auto-translated] "Stop"
    stop: "Спри",
    // [Auto-translated] "Accept"
    accept: "Приемам",
    // [Auto-translated] "Reject"
    reject: "Отхвърли",
    // [Auto-translated] "Apply fix: {0}"
    applyFix: "Прилагане на поправка: {0}",
    // [Auto-translated] "Current expression"
    currentExpression: "Текущо изражение",
    // [Auto-translated] "Suggested expression"
    newExpression: "Предложено изразяване",
    // [Auto-translated] "Reads as"
    readsAs: "Звучи като",
    // [Auto-translated] "The assistant's explanation"
    explanation: "Обяснението на асистентката",
    // [Auto-translated] "Check results"
    findings: "Проверете резултати",
    // [Auto-translated] "Error"
    severityError: "Грешка",
    // [Auto-translated] "Warning"
    severityWarning: "Предупреждение",
    // [Auto-translated] "Info"
    severityInfo: "Информация",
    // [Auto-translated] "in \"{0}\""
    inAction: "в \"{0}\"",
    // [Auto-translated] "Describe the expression and select Generate."
    statusReady: "Опишете израза и изберете Генериране.",
    // [Auto-translated] "Waiting for the assistant..."
    statusLoading: "Чакам асистента...",
    // [Auto-translated] "The request was cancelled."
    statusCancelled: "Заявката беше отменена.",
    // [Auto-translated] "The assistant reported: {0}"
    statusError: "Асистентът докладва: {0}",
    // [Auto-translated] "The assistant did not suggest an expression."
    statusEmpty: "Асистентът не показа изражение.",
    // [Auto-translated] "Review the suggested expression."
    statusReview: "Прегледайте предложеното изразяване.",
    // [Auto-translated] "The assistant explained the current expression."
    statusExplained: "Асистентът обясни настоящото изражение.",
    // [Auto-translated] "The suggested expression has errors and cannot be accepted."
    blockedByErrors: "Предложеното изразяване съдържа грешки и не може да бъде прието.",
    // [Auto-translated] "The suggested expression could not be checked for every place it is written to, so it cannot be accepted."
    notChecked: "Предложеното изразяване не може да бъде проверено на всяко място, където е написано, затова не може да бъде приет.",
    // [Auto-translated] "Add an action to the rule before asking the assistant."
    noActions: "Добавете действие към правилото, преди да питате асистента.",
    // [Auto-translated] "The first suggestion had errors and was corrected automatically."
    fixedAutomatically: "Първото предложение имаше грешки и беше коригирано автоматично."
  },
  // Property Editors
  pe: {
    panel: {
      // [Auto-translated] "Panel name"
      name: "Име на панела",
      // [Auto-translated] "Panel title"
      title: "Заглавие на панела",
      // [Auto-translated] "Panel description"
      description: "Описание на панела",
      // [Auto-translated] "Make the panel visible if"
      visibleIf: "Направете панела видим, ако",
      // [Auto-translated] "Make the panel required if"
      requiredIf: "Направете панела необходим, ако",
      // [Auto-translated] "Question order within the panel"
      questionOrder: "Ред на въпросите в рамките на панела",
      // [Auto-translated] "Move the panel to page"
      page: "Преместване на панела на страница",
      // [Auto-translated] "Display the panel on a new line"
      startWithNewLine: "Показване на панела на нов ред",
      // [Auto-translated] "Panel collapse state"
      state: "Състояние на свиване на панела",
      // [Auto-translated] "Inline panel width"
      width: "Ширина на вградения панел",
      // [Auto-translated] "Minimum panel width"
      minWidth: "Минимална ширина на панела",
      // [Auto-translated] "Maximum panel width"
      maxWidth: "Максимална ширина на панела",
      // [Auto-translated] "Number this panel"
      showNumber: "Номерирайте този панел"
    },
    panellayoutcolumn: {
      // [Auto-translated] "Effective width, %"
      effectiveWidth: "Ефективна ширина, %",
      // [Auto-translated] "Question title width, px"
      questionTitleWidth: "Ширина на заглавието на въпроса, px"
    },
    paneldynamic: {
      // [Auto-translated] "Panel name"
      name: "Име на панела",
      // [Auto-translated] "Panel title"
      title: "Заглавие на панела",
      // [Auto-translated] "Panel description"
      description: "Описание на панела",
      // [Auto-translated] "Entry display mode"
      displayMode: "Режим на показване на влизане",
      // [Auto-translated] "Make the panel visible if"
      visibleIf: "Направете панела видим, ако",
      // [Auto-translated] "Make the panel required if"
      requiredIf: "Направете панела необходим, ако",
      // [Auto-translated] "Move the panel to page"
      page: "Преместване на панела на страница",
      // [Auto-translated] "Display the panel on a new line"
      startWithNewLine: "Показване на панела на нов ред",
      // [Auto-translated] "Panel collapse state"
      state: "Състояние на свиване на панела",
      // [Auto-translated] "Inline panel width"
      width: "Ширина на вградения панел",
      // [Auto-translated] "Minimum panel width"
      minWidth: "Минимална ширина на панела",
      // [Auto-translated] "Maximum panel width"
      maxWidth: "Максимална ширина на панела",
      // [Auto-translated] "Confirm entry removal"
      confirmDelete: "Потвърдете премахването на записа",
      // [Auto-translated] "Entry description pattern"
      templateDescription: "Модел на описание на записа",
      // [Auto-translated] "Entry title pattern"
      templateTitle: "Модел на заглавие на записа",
      // [Auto-translated] "Entry title placeholder"
      templateTitlePlaceholder: "Място за заглавие на участниците",
      // [Auto-translated] "Empty panel text"
      noEntriesText: "Празен текст на панел",
      // [Auto-translated] "Tab title pattern"
      templateTabTitle: "Шаблон на заглавие на раздел",
      // [Auto-translated] "Tab title placeholder"
      tabTitlePlaceholder: "Контейнер за заглавие на раздел",
      // [Auto-translated] "Make an individual entry visible if"
      templateVisibleIf: "Направете отделен запис видим, ако",
      // [Auto-translated] "Number the panel"
      showNumber: "Номерирайте панела",
      // [Auto-translated] "Panel title alignment"
      titleLocation: "Подравняване на заглавието на панела",
      // [Auto-translated] "Panel description alignment"
      descriptionLocation: "Подравняване на описанието на панела",
      // [Auto-translated] "Question title alignment"
      templateQuestionTitleLocation: "Подравняване на заглавието на въпроса",
      // [Auto-translated] "Question title width"
      templateQuestionTitleWidth: "Ширина на заглавието на въпроса",
      // [Auto-translated] "Error message alignment"
      templateErrorLocation: "Подравняване на съобщение за грешка",
      // [Auto-translated] "New entry location"
      newPanelPosition: "Ново място за влизане",
      // [Auto-translated] "Entries per page"
      pageSize: "Записи на страница",
      // [Auto-translated] "Allow users to sort entries"
      allowSort: "Позволете на потребителите да сортират записи",
      // [Auto-translated] "Prevent duplicate responses in the following question"
      keyName: "Предотвратяване на дублиращи се отговори в следния въпрос"
    },
    question: {
      // [Auto-translated] "Question name"
      name: "Име на въпрос",
      // [Auto-translated] "Question title"
      title: "Заглавие на въпроса",
      // [Auto-translated] "Question description"
      description: "Описание на въпроса",
      // [Auto-translated] "Show the title and description"
      showTitle: "Показване на заглавието и описанието",
      // [Auto-translated] "Make the question visible if"
      visibleIf: "Направете въпроса видим, ако",
      // [Auto-translated] "Make the question required if"
      requiredIf: "Задайте въпроса, който е необходим, ако",
      // [Auto-translated] "Move the question to page"
      page: "Преместване на въпроса на страница",
      // [Auto-translated] "Question box collapse state"
      state: "Състояние на свиване на полето за въпроси",
      // [Auto-translated] "Number this question"
      showNumber: "Номерирайте този въпрос",
      // [Auto-translated] "Question title alignment"
      titleLocation: "Подравняване на заглавието на въпроса",
      // [Auto-translated] "Question description alignment"
      descriptionLocation: "Подравняване на описанието на въпроса",
      // [Auto-translated] "Error message alignment"
      errorLocation: "Подравняване на съобщение за грешка",
      // [Auto-translated] "Increase the inner indent"
      indent: "Увеличаване на вътрешния отстъп",
      // [Auto-translated] "Inline question width"
      width: "Ширина на вградения въпрос",
      // [Auto-translated] "Minimum question width"
      minWidth: "Минимална ширина на въпросите",
      // [Auto-translated] "Maximum question width"
      maxWidth: "Максимална ширина на въпроса",
      // [Auto-translated] "Update input field value"
      textUpdateMode: "Актуализиране на стойността на входното поле"
    },
    signaturepad: {
      // [Auto-translated] "Signature area width"
      signatureWidth: "Ширина на областта за подпис",
      // [Auto-translated] "Signature area height"
      signatureHeight: "Височина на областта за подпис",
      // [Auto-translated] "Auto-scale the signature area"
      signatureAutoScaleEnabled: "Автоматично мащабиране на областта за подписи",
      // [Auto-translated] "Show a placeholder within signature area"
      showPlaceholder: "Показване на контейнер в областта за подпис",
      // [Auto-translated] "Placeholder text"
      placeholder: "Текст в контейнер",
      // [Auto-translated] "Placeholder text in read-only or preview mode"
      placeholderReadOnly: "Текст в контейнер в режим само за четене или визуализация",
      // "Show the Clear button within signature area"
      allowClear: "Показване на бутона \"Изчисти\" в областта за подписи",
      // [Auto-translated] "Minimum stroke width"
      penMinWidth: "Минимална ширина на хода",
      // [Auto-translated] "Maximum stroke width"
      penMaxWidth: "Максимална ширина на хода",
      // [Auto-translated] "Stroke color"
      penColor: "Цвят на щрихите"
    },
    comment: {
      // [Auto-translated] "Input field height (in lines)"
      rows: "Височина на входното поле (в редове)"
    },
    // "Question numbering"
    showQuestionNumbers: "Номериране на въпросите",
    // "Question indexing type"
    questionStartIndex: "Начален индекс (цифра или буква)",
    expression: {
      // [Auto-translated] "Expression name"
      name: "Име на израз",
      // [Auto-translated] "Expression title"
      title: "Заглавие на израза",
      // [Auto-translated] "Expression description"
      description: "Описание на израза",
      // [Auto-translated] "Expression"
      expression: "Изразяване"
    },
    trigger: {
      // [Auto-translated] "Expression"
      expression: "Изразяване"
    },
    calculatedvalue: {
      // [Auto-translated] "Expression"
      expression: "Изразяване"
    },
    filter: {
      // [Auto-translated] "Question to filter"
      targetQuestion: "Въпрос за филтриране",
      // [Auto-translated] "Filter fields"
      fields: "Филтрирайте полета",
      // [Auto-translated] "Show quick filters"
      showQuickFilters: "Показване на бързи филтри",
      // [Auto-translated] "Show search bar"
      showSearchBar: "Показване на лентата за търсене",
      // [Auto-translated] "Fields to search"
      searchFields: "Полета за търсене",
      // [Auto-translated] "Search placeholder text"
      searchPlaceholder: "Търсене на текст за заместване",
      // [Auto-translated] "Show the All Filters button"
      showAllFiltersButton: "Покажи бутона Всички филтри",
      // [Auto-translated] "Filter presets"
      presets: "Филтърни предварителни настройки",
      // [Auto-translated] "Default preset"
      defaultPreset: "По подразбиране предварителна настройка",
      // [Auto-translated] "Show presets"
      showPresets: "Показване на предварителни настройки",
      // [Auto-translated] "Allow users to edit presets"
      allowEditPresets: "Позволете на потребителите да редактират предварителни настройки",
      // [Auto-translated] "Allow users to add presets"
      allowAddPresets: "Позволете на потребителите да добавят предварителни настройки",
      // [Auto-translated] "Allow users to delete presets"
      allowDeletePresets: "Позволете на потребителите да изтриват предварителни настройки"
    },
    filterpreset: {
      // [Auto-translated] "Preset name"
      name: "Име на предварителна настройка",
      // [Auto-translated] "Preset title"
      title: "Заглавие на предварително зададена настройка",
      // [Auto-translated] "Filter expression"
      expression: "Израз за филтър",
      // [Auto-translated] "Allow users to edit this preset"
      allowEdit: "Позволете на потребителите да редактират тази предварителна настройка",
      // [Auto-translated] "Allow users to delete this preset"
      allowDelete: "Позволете на потребителите да изтрият тази предварителна настройка"
    },
    filterfield: {
      // [Auto-translated] "Field name"
      name: "Име на полето",
      // [Auto-translated] "Field title"
      title: "Титла на полето",
      // [Auto-translated] "Available operators"
      operators: "Налични оператори",
      // [Auto-translated] "Show in quick filters"
      showInQuickFilters: "Показване в бързи филтри"
    },
    sortcriterion: {
      // [Auto-translated] "Sort by"
      field: "Сортирайте по",
      // [Auto-translated] "Order"
      direction: "Ред"
    },
    urlconditionitem: {
      // [Auto-translated] "Expression"
      expression: "Изразяване"
    },
    htmlconditionitem: {
      // [Auto-translated] "Expression"
      expression: "Изразяване"
    },
    // survey templates
    survey: {
      // [Auto-translated] "Survey title"
      title: "Заглавие на проучването",
      // [Auto-translated] "Survey description"
      description: "Описание на проучването",
      // [Auto-translated] "Make the survey read-only"
      readOnly: "Направете проучването само за четене",
      // [Auto-translated] "Regional formats"
      regionalFormat: "Регионални формати"
    },
    page: {
      // [Auto-translated] "Page name"
      name: "Име на страница",
      // [Auto-translated] "Page title"
      title: "Заглавие на страница",
      // [Auto-translated] "Page description"
      description: "Описание на страницата",
      // [Auto-translated] "Make the page visible if"
      visibleIf: "Направете страницата видима, ако",
      // [Auto-translated] "Make the page required if"
      requiredIf: "Направете страницата задължителна, ако",
      // [Auto-translated] "Time limit to complete the page"
      timeLimit: "Срок за завършване на страницата",
      // [Auto-translated] "Question order on the page"
      questionOrder: "Ред на въпросите на страницата"
    },
    matrixdropdowncolumn: {
      // [Auto-translated] "Column name"
      name: "Име на колона",
      // [Auto-translated] "Column title"
      title: "Заглавие на колоната",
      // [Auto-translated] "Prevent duplicate responses"
      isUnique: "Предотвратяване на дублиращи се отговори",
      // [Auto-translated] "Column width"
      width: "Ширина на колона",
      // [Auto-translated] "Minimum column width"
      minWidth: "Минимална ширина на колоната",
      // [Auto-translated] "Input field height (in lines)"
      rows: "Височина на входното поле (в редове)",
      // [Auto-translated] "Make the column visible if"
      visibleIf: "Направете колоната видима, ако",
      // [Auto-translated] "Make the column required if"
      requiredIf: "Направете колоната задължителна, ако",
      // [Auto-translated] "Each option in a separate column"
      showInMultipleColumns: "Всяка опция в отделна колона",
      // [Auto-translated] "Allow sorting by this column"
      allowSort: "Позволете сортиране по тази колона"
    },
    matrixcolumn: {
      // [Auto-translated] "Clear others in the same row"
      isExclusive: "Изчистване на другите в същия ред"
    },
    multipletextitem: {
      // [Auto-translated] "Name"
      name: "Име",
      // [Auto-translated] "Title"
      title: "Заглавие"
    },
    masksettings: {
      // [Auto-translated] "Save masked value in survey results"
      saveMaskedValue: "Запазване на маскирана стойност в резултатите от проучването"
    },
    regionalformat: {
      // [Auto-translated] "Region"
      locale: "Регион",
      // [Auto-translated] "Date pattern"
      datePattern: "Модел на срещи",
      // [Auto-translated] "Time pattern"
      timePattern: "Времеви модел",
      // [Auto-translated] "Decimal separator"
      decimalSeparator: "Десетичен сепаратор",
      // [Auto-translated] "Thousands separator"
      thousandsSeparator: "Сепаратор хиляди",
      // [Auto-translated] "Currency symbol"
      currencySymbol: "Валутен символ",
      // [Auto-translated] "Currency pattern"
      currencyPattern: "Валутен модел"
    },
    patternmask: {
      // [Auto-translated] "Value pattern"
      pattern: "Шаблон на стойност"
    },
    datetimemask: {
      // [Auto-translated] "Minimum value"
      min: "Минимална стойност",
      // [Auto-translated] "Maximum value"
      max: "Максимална стойност"
    },
    numericmask: {
      // [Auto-translated] "Allow negative values"
      allowNegativeValues: "Позволяване на отрицателни стойности",
      // [Auto-translated] "Thousands separator"
      thousandsSeparator: "Разделител за хиляди",
      // [Auto-translated] "Decimal separator"
      decimalSeparator: "Десетичен разделител",
      // [Auto-translated] "Value precision"
      precision: "Точност на стойността",
      // [Auto-translated] "Show trailing zeros"
      showTrailingZeros: "Показване на следящи нули",
      // [Auto-translated] "Minimum value"
      min: "Минимална стойност",
      // [Auto-translated] "Maximum value"
      max: "Максимална стойност"
    },
    currencymask: {
      // [Auto-translated] "Currency symbol"
      currencySymbol: "Валутен символ",
      // [Auto-translated] "Currency pattern"
      currencyPattern: "Валутен модел"
    },
    // [Auto-translated] "Clear others when selected"
    isExclusive: "Изчистване на другите, когато е избрано",
    // [Auto-translated] "Display both text and value"
    showValue: "Показване както на текст, така и на стойност",
    // [Auto-translated] "Require user to enter a comment"
    isCommentRequired: "Изискване от потребителя да въведе коментар",
    // "Display area height"
    imageHeight: "Височина на изображението",
    // "Display area width"
    imageWidth: "Широчина на изображението",
    // "Join identifier"
    valueName: "Съхранявай отговорите в следното JSON поле.",
    // [Auto-translated] "Default display value for dynamic texts"
    defaultDisplayValue: "Стойност по подразбиране за показване за динамични текстове",
    // [Auto-translated] "Label alignment"
    rateDescriptionLocation: "Подравняване на етикети",
    // [Auto-translated] "Cell error message alignment"
    cellErrorLocation: "Подравняване на съобщение за грешка в клетка",
    // [Auto-translated] "Enabled"
    enabled: "Разрешено",
    // [Auto-translated] "Disabled"
    disabled: "Инвалид",
    // [Auto-translated] "Inherit"
    inherit: "Наследявам",
    // "Clear"
    clear: "Изчисти",
    // "Set"
    set: "Окомплектовай",
    // "Change"
    change: "Промени",
    // "Close"
    close: "Затвори",
    // "Delete"
    delete: "Изтрий",
    // "Add New"
    addNew: "Добави нов",
    // "Click to add an item..."
    addItem: "Кликни за добавяне на елемент...",
    // "Click to remove the item..."
    removeItem: "Кликни за изтриване на елемент...",
    // [Auto-translated] "Add {0}"
    addItemAriaLabel: "Добави {0}",
    // [Auto-translated] "Remove {0}"
    removeItemAriaLabel: "Премахни {0}",
    // "Drag the item"
    dragItem: "Плъзни елемента",
    // [Auto-translated] "Expand nested choices"
    expandNestedChoices: "Разширете вложените избори",
    // [Auto-translated] "Collapse nested choices"
    collapseNestedChoices: "Вложени избори с колапс",
    // [Auto-translated] "Expand nested choices of {0}"
    expandNestedChoicesAriaLabel: "Разширете вложените избори на {0}",
    // [Auto-translated] "Collapse nested choices of {0}"
    collapseNestedChoicesAriaLabel: "Колапс вложени избори на {0}",
    // [Auto-translated] "Show description"
    showDescription: "Описание на шоуто",
    // [Auto-translated] "Hide description"
    hideDescription: "Скрий описанието",
    // "Edit"
    edit: "Редактиране",
    // "Done"
    doneEditing: "Завършен",
    // "Value is empty"
    emptyValue: "Стойността е празна.",
    // "Manual Entry"
    fastEntry: "Ръчно въвеждане",
    // "Value '{0}' is not unique"
    fastEntryNonUniqueError: "Стойността '{0}' не е уникална.",
    // "Please limit the number of items from {0} to {1}"
    fastEntryChoicesCountError: "Моля, ограничи броя на елементите от {0} до {1}",
    // [Auto-translated] "Please enter at least {0} items"
    fastEntryChoicesMinCountError: "Моля, въведете поне {0} артикула",
    // "Enter the list of choice options and their IDs in the following format:\n\nid|option\n\nA choice option ID is not visible to respondents and can be used in conditional rules."
    fastEntryPlaceholder: "Може да зададеш данни в следния формат:стойност1|текстстойност2",
    // "Please select the action"
    conditionActionEmpty: "Моля, избери действие.",
    // "Select a question..."
    conditionSelectQuestion: "Избери въпрос...",
    // "Select a page..."
    conditionSelectPage: "Избери страница...",
    // "Select a panel..."
    conditionSelectPanel: "Избери панел...",
    // "Press ctrl+space to get expression completion hint"
    aceEditorHelp: "Натисни ctrl+space за подсказка за окомплектоване на израза.",
    // "Review before submit"
    showPreviewBeforeComplete: "Визуализирай отговорите, преди да изпратиш анкетата.",
    // [Auto-translated] "Enabled by a condition"
    overridingPropertyPrefix: "Активирано от условие",
    // [Auto-translated] "Reset"
    resetToDefaultCaption: "Проучване",
    // "Please enter a value"
    propertyIsEmpty: "Моля, въведи стойност.",
    // "Please enter a unique value"
    propertyIsNoUnique: "Моля, въведи уникална стойност.",
    // "Please enter a unique name"
    propertyNameIsNotUnique: "Моля, въведи уникално име.",
    // "Do not use reserved words: \"item\", \"choice\", \"panel\", \"row\"."
    propertyNameIsIncorrect: "Не използвай запазени думи, като: \"елемент\", \"избор\", \"панел\", \"ред\".",
    // "You don't have any items yet"
    listIsEmpty: "Все още няма добавени елементи.",
    // "You don't have any choices yet"
    "listIsEmpty@choices": "Все още няма добавени възможности за избор.",
    // [Auto-translated] "No custom rating values"
    "listIsEmpty@rateValues": "Няма персонализирани стойности на рейтинга",
    // [Auto-translated] "No custom labels"
    "listIsEmpty@customLabels": "Без персонализирани етикети",
    // [Auto-translated] "No areas"
    "listIsEmpty@areas": "Няма зони",
    // [Auto-translated] "No columns"
    "listIsEmpty@columns": "Няма колони",
    // [Auto-translated] "No layout columns"
    "listIsEmpty@gridLayoutColumns": "Няма колони за оформление",
    // [Auto-translated] "No rows"
    "listIsEmpty@rows": "Без редици",
    // [Auto-translated] "No validation rules"
    "listIsEmpty@validators": "Няма правила за валидиране",
    // [Auto-translated] "No custom variables"
    "listIsEmpty@calculatedValues": "Няма персонализирани променливи",
    // [Auto-translated] "No triggers"
    "listIsEmpty@triggers": "Без тригери",
    // [Auto-translated] "No conditional markup"
    "listIsEmpty@completedHtmlOnCondition": "Няма условна надценка",
    // [Auto-translated] "No links"
    "listIsEmpty@navigateToUrlOnCondition": "Няма връзки",
    // [Auto-translated] "No pages"
    "listIsEmpty@pages": "Без страници",
    // [Auto-translated] "No sort levels"
    "listIsEmpty@sortCriteria": "Няма нива на сортиране",
    // [Auto-translated] "No presets"
    "listIsEmpty@filterPresets": "Без предварителни настройки",
    // [Auto-translated] "No fields"
    "listIsEmpty@filterFields": "Няма полета",
    // "Add new choice"
    "addNew@choices": "Добавяне на възможност за избор",
    // [Auto-translated] "Add rating value"
    "addNew@rateValues": "Добави стойност на рейтинга",
    // [Auto-translated] "Add label"
    "addNew@customLabels": "Добави етикет",
    // [Auto-translated] "Add area"
    "addNew@areas": "Добави площ",
    // [Auto-translated] "Add column"
    "addNew@columns": "Добави колона",
    // [Auto-translated] "Add row"
    "addNew@rows": "Добави ред",
    // [Auto-translated] "Add rule"
    "addNew@validators": "Добави правило",
    // [Auto-translated] "Add variable"
    "addNew@calculatedValues": "Добави променлива",
    // [Auto-translated] "Add trigger"
    "addNew@triggers": "Добави спусък",
    // [Auto-translated] "Add markup"
    "addNew@completedHtmlOnCondition": "Добавете надценка",
    // [Auto-translated] "Add link"
    "addNew@navigateToUrlOnCondition": "Добави линк",
    // [Auto-translated] "Add page"
    "addNew@pages": "Добави страница",
    // [Auto-translated] "Add sort level"
    "addNew@sortCriteria": "Добавете ниво на сортиране",
    // [Auto-translated] "Add preset"
    "addNew@filterPresets": "Добавяне на предварителна настройка",
    // [Auto-translated] "Add field"
    "addNew@filterFields": "Добави поле",
    // "Value"
    value: "Стойност",
    // "Text"
    text: "Текст",
    // "Image or video file URL"
    imageLink: "URL на изображение или видео",
    // "URL"
    url: "URL на услугата",
    // "Path to data"
    path: "Път до данни в услугата",
    choicesbyurl: {
      // [Auto-translated] "Web service URL"
      url: "URL адрес на уеб услуга",
      // "Get value to store from the following property"
      valueName: "Вземи стойности от следното JSON поле."
    },
    // "Get value to display from the following property"
    titleName: "Вземи текстове за показване от следното JSON поле.",
    // "Get file URLs from the following property"
    imageLinkName: "Вземи URL адреси на изображения от следното JSON поле.",
    // "Accept empty response"
    allowEmptyResponse: "Разреши празен отговор.",
    // "Survey Title"
    surveyTitlePlaceholder: "Заглавие на анкетата",
    // "Page {num}"
    pageTitlePlaceholder: "Страница {num}",
    // [Auto-translated] "Panel Title"
    panelTitlePlaceholder: "Заглавие на панела",
    // [Auto-translated] "Start Page"
    startPageTitlePlaceholder: "Начална страница",
    // "Description"
    descriptionPlaceholder: "Описание",
    // "Description"
    surveyDescriptionPlaceholder: "Описание",
    // "Description"
    pageDescriptionPlaceholder: "Описание",
    // [Auto-translated] "Wrap choices"
    textWrapEnabled: "Опции за обтичане",
    // "Enable the \"Other\" option"
    showOtherItem: "Достъп до опция Друго",
    // "Rename the \"Other\" option"
    otherText: "Текст на опция Друго",
    // "Enable the \"None\" option"
    showNoneItem: "Достъп до опция Няма",
    // "Enable the \"Refuse to Answer\" option"
    showRefuseItem: "Разрешаване на опцията \"Отказ на отговор\"",
    // "Enable the \"Don't Know\" option"
    showDontKnowItem: "Разрешаване на опцията \"Не знам\"",
    // "Rename the \"None\" option"
    noneText: "Текст на опция Няма",
    // "Enable the \"Select All\" option"
    showSelectAllItem: "Достъп до опция Избери всички",
    // "Rename the \"Select All\" option"
    selectAllText: "Текст на опция Избери всички",
    // "Minimum value for auto-generated items"
    choicesMin: "Минимална стойност за автоматично генерирани елементи",
    // "Maximum value for auto-generated items"
    choicesMax: "Максимална стойност за автоматично генерирани елементи",
    // "Step value for auto-generated items"
    choicesStep: "Стъпка за автоматично генерирани елементи",
    // "Name"
    name: "Име",
    // "Title"
    title: "Заглавие",
    // "Cell input type"
    cellType: "Тип на клетката",
    // "Column count"
    colCount: "Брой колони",
    // "Choice order"
    choicesOrder: "Ред на сортиране на избора",
    // [Auto-translated] "Allow custom choices"
    allowCustomChoices: "Разрешаване на персонализирани избори",
    // [Auto-translated] "\"Create Custom Choice\" command text"
    createCustomChoiceText: "Текст на командата \"Create Custom Choice\"",
    // "Visible"
    visible: "Видим",
    // "Required"
    isRequired: "Задължителен",
    // [Auto-translated] "Require a positive answer"
    requireTrue: "Изисква положителен отговор",
    // [Auto-translated] "Mark as required"
    markRequired: "Маркирай както се изисква",
    // [Auto-translated] "Remove the required mark"
    removeRequiredMark: "Премахване на необходимия знак",
    // "Require an answer in each row"
    eachRowRequired: "Изискване за отговор на всички редове",
    // [Auto-translated] "Prevent duplicate responses in rows"
    eachRowUnique: "Предотвратяване на дублиращи се отговори в редове",
    // "Error message for required questions"
    requiredErrorText: "\"Задължително\" съобщение за грешка",
    // [Auto-translated] "Error message when Yes is required"
    requireTrueErrorText: "Съобщение за грешка, когато е необходим отговор \"Да\"",
    // "Display the question on a new line"
    startWithNewLine: "Показване на въпроса на нов ред",
    // "Rows"
    rows: "Редове",
    // "Columns"
    cols: "Колони",
    // "Placeholder text within input field"
    placeholder: "Контейнер за област за въвеждане",
    // "Show preview area"
    showPreview: "Показване на областта за визуализация",
    // "Store file content in JSON result as text"
    storeDataAsText: "Съхранявай съдържанието на файла в JSON резултат като текст",
    // "Maximum file size (in bytes)"
    maxSize: "Максимален размер на файла (в байтове)",
    // [Auto-translated] "Maximum number of files"
    maxFiles: "Максимален брой файлове",
    // "Row count"
    rowCount: "Брой редове",
    // [Auto-translated] "Rows per page"
    pageSize: "Редове на страница",
    // [Auto-translated] "Allow users to sort rows"
    allowSort: "Позволете на потребителите да сортират редове",
    // [Auto-translated] "Maximum sort levels"
    maxSortLevel: "Максимални нива на сортиране",
    // [Auto-translated] "Default sort order"
    sortCriteria: "Подразбиращ се ред на сортиране",
    // [Auto-translated] "Show sort bar"
    showSortBar: "Лента за сортиране на шоу",
    // "Columns layout"
    columnLayout: "Разположение на колоните",
    // "\"Add Row\" button alignment"
    addRowButtonLocation: "Добавяне на местоположение на бутона за ред",
    // [Auto-translated] "Transpose rows to columns"
    transposeData: "Транспониране на редове в колони",
    // "\"Add Row\" button text"
    addRowText: "Добавяне на текст на бутона за ред",
    // "\"Remove Row\" button text"
    removeRowText: "Премахване на текста на бутона за ред",
    // [Auto-translated] "Input field title pattern"
    singleInputTitleTemplate: "Шаблон за заглавие на полето за въвеждане",
    // "Minimum rating value"
    rateMin: "Минимална стойност на оценката",
    // "Maximum rating value"
    rateMax: "Максимална стойност на оценката",
    // "Step value"
    rateStep: "Стъпка на оценката",
    // "Minimum value label"
    minRateDescription: "Описание на минималната оценка",
    // "Maximum value label"
    maxRateDescription: "Описание на максималната оценка",
    // "Input type"
    inputType: "Тип на въвеждане",
    // "Default Answer"
    defaultValue: "Отговор по подразбиране",
    // "Default texts"
    cellsDefaultRow: "Текстове по подразбиране",
    // "Maximum character limit"
    maxLength: "Максимална дължина (в знаци)",
    // "and"
    and: "и",
    // "or"
    or: "или",
    // "Remove"
    remove: "Премахване",
    // "Add Condition"
    addCondition: "Добавяне на условие",
    // "Select a question to start configuring conditions."
    emptyLogicPopupMessage: "Избери въпрос, за да започне конфигурирането на условия.",
    // "If"
    if: "Ако",
    // "then"
    then: "то",
    // "Target question"
    setToName: "Целеви въпрос",
    // "Question to copy answer from"
    fromName: "Въпрос за копиране на отговора",
    // "Question to skip to"
    gotoName: "Въпрос, към който да се премине",
    // "Rule is incorrect"
    ruleIsNotSet: "Правилото е некоректно.",
    // "Add to the survey results"
    includeIntoResult: "Включете в резултатите от анкетата",
    // [Auto-translated] "Calculate only on survey completion"
    calculateOnComplete: "Изчисляване само при завършване на проучването",
    // "Make the title and description visible"
    showTitle: "Показване на заглавието",
    // "Select a survey language"
    locale: "Език на анкетата",
    // "Select device type"
    simulator: "Изберете тип устройство",
    // "Switch to landscape orientation"
    landscapeOrientation: "Превключване към пейзажна ориентация",
    // "Switch to portrait orientation"
    portraitOrientation: "Превключване към портретна ориентация",
    // "Clear hidden question values"
    clearInvisibleValues: "Изчистване на невидими стойности",
    // "Limit to one response"
    cookieName: "Име на бисквитката",
    // "Auto-save survey progress on page change"
    partialSendEnabled: "Запазване на частични резултати от анкетата в процес на изпълнение",
    // "Save the \"Other\" option value as a separate property"
    storeOthersAsComment: "Съхранявай стойността на Други в отделно поле",
    // "Show page titles"
    showPageTitles: "Показване на заглавия на страници",
    // "Show page numbers"
    showPageNumbers: "Показване на номера на страници",
    // "\"Previous Page\" button text"
    pagePrevText: "Текст на бутона за предишна страница",
    // "\"Next Page\" button text"
    pageNextText: "Текст на бутона за следваща страница",
    // "\"Complete Survey\" button text"
    completeText: "Текст на бутона за попълнена анкета",
    // "\"Review Answers\" button text"
    previewText: "Текст на бутона за визуализация на отговорите",
    // [Auto-translated] "Show the preview page in navigation"
    showPreviewInNavigation: "Показване на страницата за визуализация в навигацията",
    // [Auto-translated] "Preview page title in navigation"
    previewNavigationTitle: "Преглед на заглавието на страницата в навигацията",
    // "\"Edit Answer\" button text"
    editText: "Редактиране текста на бутона за отговор",
    // "\"Start Survey\" button text"
    startSurveyText: "Текст на бутона за стартиране на анкетата",
    // "Show navigation buttons"
    showNavigationButtons: "Разположение на навигационните бутони",
    // [Auto-translated] "Navigation buttons alignment"
    navigationButtonsLocation: "Подравняване на бутоните за навигация",
    // "Show the \"Previous Page\" button"
    showPrevButton: "Показване на бутона Предишна страница",
    // "First page is a start page"
    firstPageIsStartPage: "Първата страница е начална.",
    // "Show the \"Thank You\" page"
    showCompletePage: "Показване на страницата Завършена анкета",
    // "Auto-advance to the next page"
    autoAdvanceEnabled: "Продължи автоматично към следващата страница.",
    // [Auto-translated] "Complete the survey automatically"
    autoAdvanceAllowComplete: "Попълване на анкетата автоматично",
    // "Show the progress bar"
    showProgressBar: "Местоположение на лентата за напредък",
    // [Auto-translated] "Progress bar alignment"
    progressBarLocation: "Подравняване на лентата за напредъка",
    // "Question title alignment"
    questionTitleLocation: "Местоположение на заглавието на въпроса",
    // "Question title width"
    questionTitleWidth: "Ширина на заглавието на въпроса",
    // "Required symbol(s)"
    requiredMark: "Задължителен символ(и)",
    // "Question title template, default is: '{no}. {require} {title}'"
    questionTitleTemplate: "Шаблонът за заглавие на въпрос по подразбиране е:: '{no}. {require} {title}'",
    // "Error message alignment"
    questionErrorLocation: "Местоположение на съобщението за грешка",
    // "Focus first question on a new page"
    autoFocusFirstQuestion: "Постави първия въпрос на нова страница",
    // [Auto-translated] "Enable choice shortcuts"
    choiceShortcutsEnabled: "Активиране на преки пътища за избор",
    // [Auto-translated] "Show formatting toolbar"
    toolbarVisibility: "Показване на лентата с инструменти за форматиране",
    // [Auto-translated] "Show keyboard hints"
    showKeyboardHints: "Покажи подсказки за клавиатура",
    // "Question order"
    questionOrder: "Подреждане на елементите на страницата",
    // "Time limit to complete the survey"
    timeLimit: "Време за завършване на анкетата (в секунди)",
    // "Time limit to complete one page"
    timeLimitPerPage: "Времево ограничение за завършване на една страница (в секунди)",
    // [Auto-translated] "Use a timer"
    showTimer: "Използване на таймер",
    // "Timer alignment"
    timerLocation: "Местоположение на таймера",
    // "Timer mode"
    timerInfoMode: "Режим на таймера",
    // "Enable entry addition"
    allowAddPanel: "Разрешаване добавянето на панели",
    // "Enable entry removal"
    allowRemovePanel: "Разрешаване премахването на панели",
    // "\"Add Entry\" button text"
    addPanelText: "Добавяне на текст на панелен бутон",
    // "\"Remove Entry\" button text"
    removePanelText: "Премахване на текст на панелен бутон",
    // "Show all elements on one page"
    isSinglePage: "Показване на всички елементи на една страница",
    // "HTML markup"
    html: "HTML маркиране",
    // "Answer"
    setValue: "Отговор",
    // "Storage format"
    dataFormat: "Формат на изображението",
    // "Enable row addition"
    allowAddRows: "Разрешаване добавянето на редове",
    // "Enable row removal"
    allowRemoveRows: "Разрешаване изтриването на редове",
    // "Enable row reordering"
    allowRowReorder: "Разрешаване плъзгането и пускане на ред",
    // "Does not apply if you specify the exact display area width or height."
    responsiveImageSizeHelp: "Не се прилага, ако се посочи точна широчина или височина на изображението.",
    // "Minimum display area width"
    minImageWidth: "Минимална широчина на изображението",
    // "Maximum display area width"
    maxImageWidth: "Максимална широчина на изображението",
    // "Minimum display area height"
    minImageHeight: "Минимална височина на изображението",
    // "Maximum display area height"
    maxImageHeight: "Максимална височина на изображението",
    // "Minimum value"
    minValue: "Минимална стойност",
    // "Maximum value"
    maxValue: "Максимална стойност",
    // [Auto-translated] "Case insensitive"
    caseInsensitive: "Без чувствителност към малки и големи букви",
    // "Minimum length (in characters)"
    minLength: "Минимална дължина (в символи)",
    // "Allow digits"
    allowDigits: "Разрешаване на цифри",
    // "Minimum count"
    minCount: "Минимален брой",
    // "Maximum count"
    maxCount: "Максимален брой",
    // "Regular expression"
    regex: "Регулярен израз",
    surveyvalidator: {
      // [Auto-translated] "Notification message for invalid input"
      text: "Известие за невалиден вход",
      // [Auto-translated] "Valid when"
      expression: "Валидно е, когато",
      // [Auto-translated] "Notification type"
      notificationType: "Тип известие",
      // [Auto-translated] "Maximum length (in characters)"
      maxLength: "Максимална дължина (в знаци)"
    },
    // "Total row header"
    totalText: "Общ текст в реда",
    // "Aggregation method"
    totalType: "Общ вид",
    // "Total value expression"
    totalExpression: "Тотален израз",
    // "Total value display format"
    totalDisplayStyle: "Стил на показване на обща стойност",
    // "Currency"
    totalCurrency: "Валута",
    // "Formatted string"
    totalFormat: "Форматиран низ",
    // "Survey logo"
    logo: "Лого (URL или base64-кодиран низ)",
    // "Survey layout"
    questionsOnPageMode: "Структура на анкетата",
    // "Restrict answer length"
    maxTextLength: "Максимална дължина на отговора (в символи)",
    // "Restrict comment length"
    maxCommentLength: "Максимална дължина на коментара (в символи)",
    // [Auto-translated] "Comment area height (in lines)"
    commentAreaRows: "Височина на областта за коментари (в редове)",
    // "Auto-expand text areas"
    autoGrowComment: "Автоматично разширяване на областта за коментари, ако е необходимо",
    // "Allow users to resize text areas"
    allowResizeComment: "Позволява на потребителите да преоразмеряват текстови области",
    // "Update input field values"
    textUpdateMode: "Актуализиране стойността на текстовия въпрос",
    // [Auto-translated] "Input mask type"
    maskType: "Тип маска за въвеждане",
    // "Set focus on the first invalid answer"
    autoFocusFirstError: "Фокусиране върху първия невалиден отговор",
    // "Run validation"
    checkErrorsMode: "Стартиране на валидацията",
    // [Auto-translated] "Validate empty fields on lost focus"
    validateVisitedEmptyFields: "Проверка на празни полета при загубен фокус",
    // "Redirect to an external link after submission"
    navigateToUrl: "Навигирай до URL",
    // "Dynamic external link"
    navigateToUrlOnCondition: "Динамичен URL",
    // "Markup to show if the user already filled out this survey"
    completedBeforeHtml: "Маркиране за показване дали потребителят вече е попълнил тази анкета",
    // "\"Thank You\" page markup"
    completedHtml: "Анкета Пълно маркиране на страница",
    // "Dynamic \"Thank You\" page markup"
    completedHtmlOnCondition: "Динамично проучване Пълно маркиране на страницата",
    // "Markup to show while survey model is loading"
    loadingHtml: "Маркиране за показване, докато се зарежда моделът на анкетата",
    // "Comment area text"
    commentText: "Текст в полето за коментар",
    // "Autocomplete type"
    autocomplete: "Тип автодовършване",
    // "Label for \"True\""
    labelTrue: "\"Вярно\" етикет",
    // "Label for \"False\""
    labelFalse: "\"Невярно\" етикет",
    // "Show the Clear button"
    allowClear: "Показване на бутона Изчистване",
    // [Auto-translated] "Search mode"
    searchMode: "Режим на търсене",
    // "Display format"
    displayStyle: "Стил за изобразяване на стойността",
    // "Formatted string"
    format: "Форматиран низ",
    // "Maximum fractional digits"
    maximumFractionDigits: "Максимален брой дробни цифри",
    // "Minimum fractional digits"
    minimumFractionDigits: "Минимален брой дробни цифри",
    // "Display grouping separators"
    useGrouping: "Показване на разделители за групиране",
    // "Enable multiple file upload"
    allowMultiple: "Разрешаване на множество файлове",
    // "Preview uploaded images"
    allowImagesPreview: "Преглед на изображения",
    // [Auto-translated] "Accepted file categories"
    acceptedCategories: "Приети категории файлове",
    // [Auto-translated] "Additional file extensions"
    acceptedTypes: "Допълнителни разширения на файловете",
    // "Wait for upload to complete"
    waitForUpload: "Изчакай да завърши качването.",
    // "Row details alignment"
    detailPanelMode: "Местоположение на детайлния панел",
    // "Minimum row count"
    minRowCount: "Минимален брой редове",
    // "Maximum row count"
    maxRowCount: "Максимален брой редове",
    // [Auto-translated] "Row count expression"
    rowCountExpression: "Израз за брой редове",
    // "Confirm row removal"
    confirmDelete: "Потвърждаване изтриването на реда",
    // "Confirmation message"
    confirmDeleteText: "Съобщение за потвърждаване",
    // "Initial number of entries"
    panelCount: "Първоначален брой панели",
    // "Minimum number of entries"
    minPanelCount: "Минимален брой панели",
    // "Maximum number of entries"
    maxPanelCount: "Максимален брой панели",
    // [Auto-translated] "Entry count expression"
    panelCountExpression: "Израз за брой записи",
    // "Initial entry state"
    panelsState: "Разширено състояние на вътрешния панел",
    // "\"Previous Entry\" button text"
    prevPanelText: "Подсказка към бутона за предишен панел",
    // "\"Next Entry\" button text"
    nextPanelText: "Подсказка към бутона за следващ панел",
    // "\"Remove Entry\" button alignment"
    removePanelButtonLocation: "Премахване местоположението на бутона на панела",
    // "Hide the question if it has no rows"
    hideIfRowsEmpty: "Скриване на въпроса, ако няма редове",
    // "Hide columns if there are no rows"
    hideColumnsIfEmpty: "Скриване на колони, ако няма редове",
    // "Custom rating values"
    rateValues: "Персонализирани стойности на оценката",
    // "Rating count"
    rateCount: "Брой на оценките",
    // "Rating configuration"
    autoGenerate: "Как се задават стойности на оценката?",
    slider: {
      // [Auto-translated] "Min value"
      min: "Минимална стойност",
      // [Auto-translated] "Max value"
      max: "Максимална стойност",
      // [Auto-translated] "Step value"
      step: "Стойност на стъпка",
      // [Auto-translated] "Show scale labels"
      showLabels: "Показване на етикети на мащаба",
      // [Auto-translated] "Show tooltips"
      tooltipVisibility: "Показване на подсказки",
      // [Auto-translated] "Allow thumb crossing"
      allowSwap: "Разрешаване на кръстосване на палеца",
      // [Auto-translated] "Number of auto-generated labels"
      labelCount: "Брой автоматично генерирани етикети",
      // [Auto-translated] "Min value expression"
      minValueExpression: "Минимален израз на стойност",
      // [Auto-translated] "Max value expression"
      maxValueExpression: "Израз на максимална стойност",
      // [Auto-translated] "Scale labels configuration"
      autoGenerate: "Конфигурация на етикети в мащаба",
      // [Auto-translated] "Slider type"
      sliderType: "Тип плъзгач",
      // [Auto-translated] "Min range length"
      minRangeLength: "Минимална дължина на диапазона",
      // [Auto-translated] "Max range length"
      maxRangeLength: "Максимална дължина на обхвата",
      // [Auto-translated] "Custom labels"
      customLabels: "Персонализирани етикети",
      // [Auto-translated] "Label format"
      labelFormat: "Формат на етикета",
      // [Auto-translated] "Tooltip format"
      tooltipFormat: "Формат на подсказката"
    },
    imagemap: {
      // [Auto-translated] "Image URL"
      imageLink: "URL адрес на изображението",
      // [Auto-translated] "Areas"
      areas: "Райони",
      // [Auto-translated] "Allow multiple selections"
      multiSelect: "Позволете множество избори",
      // [Auto-translated] "Value property name"
      valuePropertyName: "Име на стойностно имущество",
      // [Auto-translated] "Shape"
      shape: "Форма",
      // [Auto-translated] "Idle fill color"
      idleFillColor: "Запълващ цвят на празен ход",
      // [Auto-translated] "Idle stroke color"
      idleStrokeColor: "Цвят на щрихите в покой",
      // [Auto-translated] "Idle stroke width"
      idleStrokeWidth: "Ширина на хода на празен ход",
      // [Auto-translated] "Hover fill color"
      hoverFillColor: "Цвят на запълване на захващане на курсора",
      // [Auto-translated] "Hover stroke color"
      hoverStrokeColor: "Цвят на задръжния щрих",
      // [Auto-translated] "Hover stroke width"
      hoverStrokeWidth: "Ширина на задръжния ход",
      // [Auto-translated] "Selected fill color"
      selectedFillColor: "Избран запълващ цвят",
      // [Auto-translated] "Selected stroke color"
      selectedStrokeColor: "Избран цвят на щрихите",
      // [Auto-translated] "Selected stroke width"
      selectedStrokeWidth: "Избрана ширина на щриха",
      // [Auto-translated] "Maximum selected areas"
      maxSelectedAreas: "Максимален брой избрани области",
      // [Auto-translated] "Minimum selected areas"
      minSelectedAreas: "Минимално избрани области"
    },
    imagemaparea: {
      // [Auto-translated] "Value"
      value: "Стойност",
      // [Auto-translated] "Shape"
      shape: "Форма",
      // [Auto-translated] "Coordinates"
      coords: "Координати",
      // [Auto-translated] "Idle fill color"
      idleFillColor: "Запълващ цвят на празен ход",
      // [Auto-translated] "Idle stroke color"
      idleStrokeColor: "Цвят на щрихите в покой",
      // [Auto-translated] "Idle stroke width"
      idleStrokeWidth: "Ширина на хода на празен ход",
      // [Auto-translated] "Hover fill color"
      hoverFillColor: "Цвят на запълване на захващане на курсора",
      // [Auto-translated] "Hover stroke color"
      hoverStrokeColor: "Цвят на задръжния щрих",
      // [Auto-translated] "Hover stroke width"
      hoverStrokeWidth: "Ширина на задръжния ход",
      // [Auto-translated] "Selected fill color"
      selectedFillColor: "Избран запълващ цвят",
      // [Auto-translated] "Selected stroke color"
      selectedStrokeColor: "Избран цвят на щрихите",
      // [Auto-translated] "Selected stroke width"
      selectedStrokeWidth: "Избрана ширина на щриха"
    },
    file: {
      // [Auto-translated] "Image height"
      imageHeight: "Височина на изображението",
      // [Auto-translated] "Image width"
      imageWidth: "Ширина на изображението",
      // [Auto-translated] "Confirm file deletion"
      confirmDelete: "Потвърдете изтриването на файла"
    },
    // "Hide the question if it has no choices"
    hideIfChoicesEmpty: "Показване въпроса, ако не съдържа избор",
    // "Minimum width"
    minWidth: "Минимална широчина (в CSS-допустими стойности)",
    // "Maximum width"
    maxWidth: "Максимална широчина (в CSS-допустими стойности)",
    // "Width"
    width: "Широчина (в CSS-допустими стойности)",
    // "Show column headers"
    showHeader: "Показване заглавията на колоните",
    // "Show horizontal scrollbar"
    horizontalScroll: "Показване на хоризонталната лента за превъртане",
    // "Minimum column width"
    columnMinWidth: "Минимална широчина на колоната (в CSS-допустими стойности)",
    // "Row header width"
    rowTitleWidth: "Широчина на заглавния ред (в CSS-допустими стойности)",
    // "Value to store when \"True\" is selected"
    valueTrue: "\"Вярно\" стойност",
    // "Value to store when \"False\" is selected"
    valueFalse: "\"Грешно\" стойност",
    // "\"Value is below minimum\" error message"
    minErrorText: "\"Стойността е под минимума.\" съобщение за грешка",
    // "\"Value exceeds maximum\" error message"
    maxErrorText: "\"Стойността надвишава максимума.\" съобщение за грешка",
    // [Auto-translated] "\"Value does not match step size\" error message"
    stepErrorText: "Съобщение за грешка \"Стойността не съвпада с размера на стъпката\"",
    // "\"Empty comment\" error message"
    otherErrorText: "\"Празен коментар\" съобщение за грешка",
    // "Error message for duplicate responses"
    keyDuplicationError: "\"Неуникална стойност на ключ\" съобщение за грешка",
    // [Auto-translated] "Minimum choices to select"
    minSelectedChoices: "Минимален избор за избор",
    // "Maximum choices to select"
    maxSelectedChoices: "Максимален брой избрани",
    // "Logo width"
    logoWidth: "Широчина на логото (в CSS-допустими стойности)",
    // "Logo height"
    logoHeight: "Височина на логото (в CSS-допустими стойности)",
    // "Read-only"
    readOnly: "Само за четене",
    // [Auto-translated] "Read-only mode"
    readOnlyMode: "Режим само за четене",
    // "Disable the read-only mode if"
    enableIf: "Може да се редактира",
    // "\"No rows\" message"
    noRowsText: "\"Без редове\" съобщение",
    // "Separate special choices"
    separateSpecialChoices: "Разделяне със специален избор (Не, Други, Избери всички)",
    // "Copy choices from the following question"
    choicesFromQuestion: "Копиране изборите от следния въпрос",
    // "Which choice options to copy"
    choicesFromQuestionMode: "Кои избори да се копират?",
    // [Auto-translated] "Use values from the following matrix column or panel question as choice IDs"
    choiceValuesFromQuestion: "Използване на стойности от следната матрична колона или въпрос на панела като идентификатори на избор",
    // [Auto-translated] "Use values from the following matrix column or panel question as choice texts"
    choiceTextsFromQuestion: "Използване на стойности от следната матрична колона или панелен въпрос като текстове за избор",
    // [Auto-translated] "Display page titles in the progress bar"
    progressBarShowPageTitles: "Показване на заглавията на страниците в лентата за напредъка",
    // [Auto-translated] "Display navigation text in the progress bar"
    progressBarShowNavigationText: "Покажете навигационния текст в лентата за напредък",
    // [Auto-translated] "Navigation text alignment"
    progressBarNavigationTextLocation: "Подравняване на навигационния текст",
    // [Auto-translated] "Display page numbers in the progress bar"
    progressBarShowPageNumbers: "Показване на номерата на страниците в лентата за напредъка",
    // "Add a comment box"
    showCommentArea: "Показване на областта за коментари",
    // "Placeholder text for the comment box"
    commentPlaceholder: "Заместител на областта за коментари",
    // "Show the labels as extreme values"
    displayRateDescriptionsAsExtremeItems: "Показване описанията на скоростта като екстремни стойности",
    // "Row order"
    rowOrder: "Поредност на редовете",
    // "Nested column count"
    columnColCount: "Брой вложени колони",
    // "Correct Answer"
    correctAnswer: "Правилен отговор",
    // "Default Values"
    defaultPanelValue: "Стойности по подразбиране",
    // "Cell Texts"
    cells: "Текст в клетката",
    // [Auto-translated] "Select a file or paste a file link..."
    fileInputPlaceholder: "Избор на файл или поставяне на връзка към файл...",
    // "Prevent duplicate responses in the following column"
    keyName: "Ключова колона",
    itemvalue: {
      // [Auto-translated] "Make the option visible if"
      visibleIf: "Направете опцията видима, ако",
      // [Auto-translated] "Make the option selectable if"
      enableIf: "Направете опцията избираема, ако"
    },
    "itemvalue@rows": {
      // [Auto-translated] "Make the row visible if"
      visibleIf: "Направете реда видим, ако",
      // [Auto-translated] "Make the row editable if"
      enableIf: "Направете реда редактируем, ако"
    },
    imageitemvalue: {
      // "Alt text"
      text: "Алтернативен текст"
    },
    // "Logo alignment"
    logoPosition: "Позиция на логото",
    // [Auto-translated] "Preview mode"
    previewMode: "Режим на визуализация",
    // [Auto-translated] "Enable grid layout"
    gridLayoutEnabled: "Разрешаване на оформлението на мрежата",
    // [Auto-translated] "Grid columns"
    gridLayoutColumns: "Колони на мрежата",
    // [Auto-translated] "Mask settings"
    maskSettings: "Настройки на маската",
    // [Auto-translated] "Row details error message alignment"
    detailErrorLocation: "Подравняване на съобщенията за грешка на подробните редове",
    // Creator tabs
    tabs: {
      // "General"
      general: "Общ (главен)",
      // "HTML Editor"
      html: "HTML Редактор",
      // "Columns"
      columns: "Колони",
      // "Rows"
      rows: "редове",
      // [Auto-translated] "Entries"
      entries: "Участия",
      // "Choice Options"
      choices: "Избори",
      // "Items"
      items: "Елементи",
      // "Visible If"
      visibleIf: "Видим",
      // "Editable If"
      enableIf: "Редактируем",
      // "Required If"
      requiredIf: "Задължителен",
      // "Rating Values"
      rateValues: "Оценяване на стойностите",
      // [Auto-translated] "Slider Settings"
      sliderSettings: "Настройки на плъзгача",
      // [Auto-translated] "Filter Settings"
      filterSettings: "Настройки на филтъра",
      // [Auto-translated] "Filter Presets"
      filterPresets: "Филтърни предварителни настройки",
      // "Choices from a Web Service"
      choicesByUrl: "Избор от услугата RESTful",
      // "Numbering"
      numbering: "Номерация",
      // "Validators"
      validators: "Валидатори",
      // "Navigation"
      navigation: "Навигация",
      // "Question Settings"
      question: "Въпрос",
      // "Pages"
      pages: "Страници",
      // [Auto-translated] "Regional Formats"
      regionalFormat: "Регионални формати",
      // "Quiz Mode"
      timer: "Таймер/Тест",
      // "Calculated Values"
      calculatedValues: "Изчислени стойности",
      // "Triggers"
      triggers: "Тригери",
      // "Title template"
      templateTitle: "Шаблон за заглавие",
      // "Totals"
      totals: "Общо",
      // "Conditions"
      logic: "Логика",
      // [Auto-translated] "Input Mask Settings"
      mask: "Настройки на маската за въвеждане",
      layout: {
        // [Auto-translated] "Panel Layout"
        panel: "Оформление на панела",
        // [Auto-translated] "Layout"
        question: "Оформление",
        // [Auto-translated] "Layout"
        base: "Оформление"
      },
      // "Data"
      data: "Данни",
      // "Validation"
      validation: "Валидиране",
      // "Individual Cell Texts"
      cells: "Текст в клетката",
      // "\"Thank You\" Page"
      showOnCompleted: "Проучването е завършено.",
      // "Logo in the Survey Header"
      logo: "Лого в заглавието на анкетата",
      // "Expression"
      expression: "Израз (фраза)",
      // [Auto-translated] "Question Settings"
      questionSettings: "Настройки на въпроси",
      // "Header"
      header: "Заглавка",
      // "Background"
      background: "Фон",
      // "Appearance"
      appearance: "Външен вид",
      // [Auto-translated] "Accent colors"
      accentColors: "Акцентни цветове",
      // [Auto-translated] "Surface background"
      surfaceBackground: "Повърхностен фон",
      // [Auto-translated] "Scaling"
      scaling: "Мащабиране",
      // "Others"
      others: "Други"
    },
    // "Items"
    items: "Елементи",
    // "Make choices visible if"
    choicesVisibleIf: "Изборите са видими, ако",
    // "Make choices selectable if"
    choicesEnableIf: "Изборите може да се избират, ако",
    // "Increase the inner indent"
    innerIndent: "Добавяне на вътрешни отстъпи",
    // [Auto-translated] "Use answers from the last entry as default"
    copyDefaultValueFromLastEntry: "Използване на отговорите от последния запис по подразбиране",
    // "Type expression here..."
    emptyExpressionPlaceHolder: "Въведете израз тук...",
    // "Clear hidden question values"
    clearIfInvisible: "Изчистване на стойността, ако въпросът се скрие",
    // "Store values in the following property"
    valuePropertyName: "Име на свойството стойност",
    // "Enable search-as-you-type"
    searchEnabled: "Търсенето разрешено",
    // "Hide selected items"
    hideSelectedItems: "Скриване на избраните елементи",
    // "Collapse the dropdown upon selection"
    closeOnSelect: "Затворете падащото меню след избор.",
    // "Vertical alignment within cells"
    verticalAlign: "Вертикално подравняване",
    // "Alternate row colors"
    alternateRows: "Алтернативни редове",
    // "Make columns visible if"
    columnsVisibleIf: "Колоните се виждат, ако",
    // "Make rows visible if"
    rowsVisibleIf: "Редовете се виждат, ако",
    // "Placeholder text for the comment box"
    otherPlaceholder: "Заместител на областта за коментари",
    // [Auto-translated] "Placeholder text for Local file"
    filePlaceholder: "Контейнер за текст за локален файл",
    // [Auto-translated] "Placeholder text for Camera"
    photoPlaceholder: "Контейнер за текст за камера",
    // [Auto-translated] "Placeholder text for Local file or Camera"
    fileOrPhotoPlaceholder: "Контейнер за текст за локален файл или камера",
    // [Auto-translated] "Rating icon"
    rateType: "Икона за оценка",
    // [Auto-translated] "Ex.: https://api.example.com/books"
    url_placeholder: "Напр.: https://api.example.com/books",
    // [Auto-translated] "Ex.: categories.fiction"
    path_placeholder: "Пример: категории.фантастика",
    // [Auto-translated] "Ex.: a)"
    questionStartIndex_placeholder: "Напр.: а)",
    // [Auto-translated] "Ex.: 6in"
    width_placeholder: "Пример: 6in",
    // [Auto-translated] "Ex.: 600px"
    minWidth_placeholder: "Примерно: 600px",
    // [Auto-translated] "Ex.: 50%"
    maxWidth_placeholder: "Примерно: 50%",
    // "auto"
    imageHeight_placeholder: "Автоматично",
    // "auto"
    imageWidth_placeholder: "Автоматично",
    // [Auto-translated] "Ex.: 100px"
    itemTitleWidth_placeholder: "Пример: 100px",
    theme: {
      // [Auto-translated] "Theme"
      themeName: "Тема",
      // [Auto-translated] "Question appearance"
      isPanelless: "Външен вид на въпроса",
      // [Auto-translated] "Background and corner radius"
      editorPanel: "Фон и радиус на ъгъла",
      // [Auto-translated] "Background and corner radius"
      questionPanel: "Фон и радиус на ъгъла",
      // [Auto-translated] "Accent color"
      primaryColor: "Цвят за акцентиране",
      // [Auto-translated] "Panel and question box opacity"
      panelBackgroundTransparency: "Непрозрачност на панела и полето з�� въпроси",
      // [Auto-translated] "Input element opacity"
      questionBackgroundTransparency: "Непрозрачност на входния елемент",
      // [Auto-translated] "Survey font size"
      fontSize: "Размер на шрифта на анкетата",
      // [Auto-translated] "Survey scale factor"
      scale: "Коефициент на мащаба на проучването",
      // [Auto-translated] "Corner radius"
      cornerRadius: "Радиус на ъгъла",
      // [Auto-translated] "Advanced mode"
      advancedMode: "Разширен режим",
      // [Auto-translated] "Title font"
      pageTitle: "Шрифт на заглавието",
      // [Auto-translated] "Description font"
      pageDescription: "Шрифт за описание",
      // [Auto-translated] "Title font"
      questionTitle: "Шрифт на заглавието",
      // [Auto-translated] "Description font"
      questionDescription: "Шрифт за описание",
      // [Auto-translated] "Font"
      inputContent: "Шрифт",
      // [Auto-translated] "Opacity"
      backgroundOpacity: "Непрозрачност", // Auto-generated string
      // [Auto-translated] "Survey font family"
      "--sjs2-typography-font-family-text": "Семейство шрифтове за проучване",
      // [Auto-translated] "Background color"
      "--sjs2-color-utility-surface-survey": "Фонов цвят",
      // [Auto-translated] "Accent background colors"
      "--sjs2-color-project-brand-600": "Акцентни цветове на фона",
      // [Auto-translated] "Accent foreground colors"
      "--sjs2-color-fg-brand-on-primary": "Акцентни цветове на преден план",
      // [Auto-translated] "Error message colors"
      "--sjs2-color-bg-alert-primary": "Цветовете на съобщенията за грешка",
      // [Auto-translated] "Shadow effects"
      "--sjs2-border-effect-surface-default": "Сенчести ефекти",
      // [Auto-translated] "Shadow effects"
      "--sjs2-border-effect-component-formbox-default": "Сенчести ефекти",
      // [Auto-translated] "Colors"
      "--sjs2-color-component-input-default-line": "Цветове"
    },
    "header@header": {
      // [Auto-translated] "View"
      headerView: "Изглед",
      // [Auto-translated] "Logo alignment"
      logoPosition: "Подравняване на логото",
      // [Auto-translated] "Survey title font"
      surveyTitle: "Шрифт за заглавие на проучване",
      // [Auto-translated] "Survey description font"
      surveyDescription: "Шрифт за описание на проучването",
      // [Auto-translated] "Survey title font"
      headerTitle: "Шрифт за заглавие на проучване",
      // [Auto-translated] "Survey description font"
      headerDescription: "Шрифт за описание на проучването",
      // [Auto-translated] "Content area width"
      inheritWidthFrom: "Ширина на областта на съдържанието",
      // [Auto-translated] "Text width"
      textAreaWidth: "Ширина на текста",
      // [Auto-translated] "Background color"
      backgroundColorSwitch: "Цвят на фона",
      // [Auto-translated] "Background image"
      backgroundImage: "Фоново изображение",
      // [Auto-translated] "Opacity"
      backgroundImageOpacity: "Непрозрачност",
      // [Auto-translated] "Overlap"
      overlapEnabled: "Припокриване",
      // [Auto-translated] "Logo alignment"
      logoPositionX: "Подравняване на логото",
      // [Auto-translated] "Survey title alignment"
      titlePositionX: "Подравняване на заглавието на проучването",
      // [Auto-translated] "Survey description alignment"
      descriptionPositionX: "Подравняване на описанието на проучването"
    }
  },
  // Property values
  pv: {
    // "true"
    "true": "вярно",
    // "false"
    "false": "невярно",
    // [Auto-translated] "Local file"
    file: "Локален файл",
    // [Auto-translated] "Camera"
    camera: "Камера",
    // [Auto-translated] "Local file or Camera"
    "file-camera": "Локален файл или камера",
    // "Inherit"
    inherit: "Наследяване",
    // "Inherit"
    default: "Наследен",
    // "Initial"
    initial: "Първоначален",
    // "Random"
    random: "Произволен",
    // "Collapsed"
    collapsed: "Сгънат",
    // "Expanded"
    expanded: "Разширен",
    // "None"
    none: "Нито един",
    // "Ascending"
    asc: "Възходящ",
    // "Descending"
    desc: "Низходящ",
    // [Auto-translated] "Selected"
    selected: "Избран",
    // [Auto-translated] "Unselected"
    unselected: "Неизбран",
    // "decimal"
    decimal: "десетичен знак",
    // "currency"
    currency: "валута",
    // "percent"
    percent: "процент",
    // "First panel is expanded"
    firstExpanded: "Първият панел е разширен.",
    // "Hide question numbers"
    off: "Скриване на номерата на въпросите",
    // "List"
    list: "Списък",
    // [Auto-translated] "Carousel"
    carousel: "Въртележката",
    // "Tabs"
    tab: "Раздели",
    // "Horizontal"
    horizontal: "Хоризонтален",
    // "Vertical"
    vertical: "Вертикален",
    // "Top"
    top: "Горен",
    // "Bottom"
    bottom: "Долен",
    // "Top and bottom"
    topBottom: "Отгоре и отдолу",
    // "Left"
    left: "Вляво",
    // "Right"
    right: "Отдясно",
    // [Auto-translated] "Center"
    center: "Център",
    // [Auto-translated] "Left and right"
    leftRight: "Наляво и надясно",
    // [Auto-translated] "Middle"
    middle: "Среда",
    // "color"
    color: "цвят",
    // "date"
    date: "дата",
    // "datetime"
    datetime: "Време за среща",
    // "datetime-local"
    "datetime-local": "Време за среща – локално",
    // "email"
    email: "имейл",
    // "month"
    month: "месец",
    // "number"
    number: "номер",
    // "password"
    password: "парола",
    // "range"
    range: "диапазон",
    // "tel"
    tel: "телефон",
    // "text"
    text: "текст",
    // "time"
    time: "време",
    // [Auto-translated] "url"
    url: "URL",
    // "week"
    week: "седмица",
    // "Hidden"
    hidden: "Скрит",
    // [Auto-translated] "Contain"
    contain: "Съдържам",
    // [Auto-translated] "Cover"
    cover: "Капак",
    // [Auto-translated] "Fill"
    fill: "Запълване",
    // [Auto-translated] "Next"
    next: "Следващ",
    // [Auto-translated] "Last"
    last: "Трая",
    // "Upon survey completion"
    onComplete: "Когато анкетата приключи",
    // "When question gets hidden"
    onHidden: "Когато въпросът стане скрит",
    // "When question or its panel/page gets hidden"
    onHiddenContainer: "Когато въпросът или неговият панел/страница се скрият",
    clearInvisibleValues: {
      // "Never"
      none: "Никога"
    },
    clearIfInvisible: {
      // [Auto-translated] "Never"
      none: "Никога"
    },
    readOnlyMode: {
      // [Auto-translated] "Read-only"
      readonly: "Само за четене",
      // [Auto-translated] "View"
      view: "Изглед"
    },
    // [Auto-translated] "Radio buttons"
    radio: "Радио бутони",
    inputType: {
      // "Color"
      color: "Цвят",
      // "Date"
      date: "Дата",
      // "Date and Time"
      "datetime-local": "Дата и час",
      // "Email"
      email: "Имейл",
      // "Month"
      month: "Месец",
      // "Number"
      number: "Номер",
      // "Password"
      password: "Парола",
      // "Range"
      range: "Обхват",
      // "Phone Number"
      tel: "Телефонен номер",
      // "Text"
      text: "Текст",
      // "Time"
      time: "Време",
      // [Auto-translated] "URL"
      url: "URL адрес",
      // "Week"
      week: "Седмица"
    },
    sliderType: {
      // [Auto-translated] "Single-Value"
      single: "Единична стойност",
      // [Auto-translated] "Range"
      range: "Диапазон"
    },
    tooltipVisibility: {
      // [Auto-translated] "Auto"
      auto: "Авто",
      // [Auto-translated] "Always"
      always: "Винаги",
      // [Auto-translated] "Never"
      never: "Никога"
    },
    notificationType: {
      // [Auto-translated] "Error"
      error: "Грешка",
      // [Auto-translated] "Warning"
      warning: "Предупреждение",
      // [Auto-translated] "Informational"
      info: "Информационна"
    },
    cameraFacingMode: {
      // [Auto-translated] "Front"
      user: "Фронт",
      // [Auto-translated] "Rear"
      environment: "Задна част"
    },
    acceptedCategories: {
      // [Auto-translated] "Images"
      image: "Изображения",
      // [Auto-translated] "Videos"
      video: "Видеа",
      // [Auto-translated] "Audio"
      audio: "Аудио",
      // [Auto-translated] "Documents"
      document: "Документи",
      // [Auto-translated] "Archives"
      archive: "Архиви",
      // [Auto-translated] "Custom"
      custom: "Обичай"
    },
    autocomplete: {
      // [Auto-translated] "Full Name"
      name: "Пълно име",
      // [Auto-translated] "Prefix"
      "honorific-prefix": "Префикс",
      // [Auto-translated] "First Name"
      "given-name": "Собствено име",
      // [Auto-translated] "Middle Name"
      "additional-name": "Бащино име",
      // [Auto-translated] "Last Name"
      "family-name": "Презиме",
      // [Auto-translated] "Suffix"
      "honorific-suffix": "Наставка",
      // [Auto-translated] "Nickname"
      nickname: "Прякор",
      // [Auto-translated] "Job Title"
      "organization-title": "Длъжност",
      // [Auto-translated] "User Name"
      username: "Потребителско име",
      // [Auto-translated] "New Password"
      "new-password": "Нова парола",
      // [Auto-translated] "Current Password"
      "current-password": "Текуща парола",
      // [Auto-translated] "Organization Name"
      organization: "Име на организацията",
      // [Auto-translated] "Full Street Address"
      "street-address": "Пълен адрес на улицата",
      // [Auto-translated] "Address Line 1"
      "address-line1": "Адресен ред 1",
      // [Auto-translated] "Address Line 2"
      "address-line2": "Адресен ред 2",
      // [Auto-translated] "Address Line 3"
      "address-line3": "Адресен ред 3",
      // [Auto-translated] "Level 4 Address"
      "address-level4": "Адрес на ниво 4",
      // [Auto-translated] "Level 3 Address"
      "address-level3": "Адрес от ниво 3",
      // [Auto-translated] "Level 2 Address"
      "address-level2": "Адрес от ниво 2",
      // [Auto-translated] "Level 1 Address"
      "address-level1": "Адрес от ниво 1",
      // [Auto-translated] "Country Code"
      country: "Код на държавата",
      // [Auto-translated] "Country Name"
      "country-name": "Име на държавата",
      // [Auto-translated] "Postal Code"
      "postal-code": "Пощенски код",
      // [Auto-translated] "Cardholder Name"
      "cc-name": "Име на картодържателя",
      // [Auto-translated] "Cardholder First Name"
      "cc-given-name": "Име на картодържателя",
      // [Auto-translated] "Cardholder Middle Name"
      "cc-additional-name": "Бащино име на картодържателя",
      // [Auto-translated] "Cardholder Last Name"
      "cc-family-name": "Фамилия на картодържателя",
      // [Auto-translated] "Credit Card Number"
      "cc-number": "Номер на кредитна карта",
      // [Auto-translated] "Expiration Date"
      "cc-exp": "Срок на годност",
      // [Auto-translated] "Expiration Month"
      "cc-exp-month": "Месец на изтичане",
      // [Auto-translated] "Expiration Year"
      "cc-exp-year": "Година на изтичане",
      // [Auto-translated] "Card Security Code"
      "cc-csc": "Код за сигурност на картата",
      // [Auto-translated] "Credit Card Type"
      "cc-type": "Тип кредитна карта",
      // [Auto-translated] "Transaction Currency"
      "transaction-currency": "Валута на транзакцията",
      // [Auto-translated] "Transaction Amount"
      "transaction-amount": "Сума на транзакцията",
      // [Auto-translated] "Preferred Language"
      language: "Предпочитан език",
      // [Auto-translated] "Birthday"
      bday: "Рожден ден",
      // [Auto-translated] "Birthday Day"
      "bday-day": "Рожден ден",
      // [Auto-translated] "Birthday Month"
      "bday-month": "Месец на рождения ден",
      // [Auto-translated] "Birthday Year"
      "bday-year": "Година на рождения ден",
      // [Auto-translated] "Gender"
      sex: "Пол",
      // [Auto-translated] "Website URL"
      url: "URL адрес на уебсайта",
      // [Auto-translated] "Profile Photo"
      photo: "Профилна снимка",
      // [Auto-translated] "Telephone Number"
      tel: "Телефонен номер",
      // [Auto-translated] "Country Code for Phone"
      "tel-country-code": "Код на държавата за телефон",
      // [Auto-translated] "National Telephone Number"
      "tel-national": "Национален телефонен номер",
      // [Auto-translated] "Area Code"
      "tel-area-code": "Регионален код",
      // [Auto-translated] "Local Phone Number"
      "tel-local": "Местен телефонен номер",
      // [Auto-translated] "Local Phone Prefix"
      "tel-local-prefix": "Префикс на местен телефон",
      // [Auto-translated] "Local Phone Suffix"
      "tel-local-suffix": "Суфикс за местен телефон",
      // [Auto-translated] "Phone Extension"
      "tel-extension": "Разширение на телефона",
      // [Auto-translated] "Email Address"
      email: "Имейл адрес",
      // [Auto-translated] "Instant Messaging Protocol"
      impp: "Протокол за незабавни съобщения"
    },
    maskType: {
      // [Auto-translated] "None"
      none: "Никой",
      // [Auto-translated] "Pattern"
      pattern: "Шарка",
      // [Auto-translated] "Numeric"
      numeric: "Цифров",
      // [Auto-translated] "Date and Time"
      datetime: "Дата и час",
      // [Auto-translated] "Currency"
      currency: "Валута"
    },
    inputTextAlignment: {
      // [Auto-translated] "Auto"
      auto: "Авто",
      // [Auto-translated] "Left"
      left: "Ляво",
      // [Auto-translated] "Right"
      right: "Дясно"
    },
    // "All"
    all: "Всички",
    // "Page"
    page: "Старница",
    // "Survey"
    survey: "Анкета",
    // "When switching to the next page"
    onNextPage: "При превключване към следващата страница",
    // "After an answer is changed"
    onValueChanged: "След промяна на отговора",
    questionsOnPageMode: {
      // [Auto-translated] "Original structure"
      standard: "Оригинална структура",
      // [Auto-translated] "Show all questions on one page"
      singlePage: "Показване на всички въпроси на една страница",
      // [Auto-translated] "Show single question per page"
      questionPerPage: "Показване на единичен въпрос на страница",
      // [Auto-translated] "Show single input field per page"
      inputPerPage: "Показване на едно поле за въвеждане на страница"
    },
    // [Auto-translated] "Show all questions"
    allQuestions: "Покажи всички въпроси",
    // [Auto-translated] "Show answered questions only"
    answeredQuestions: "Показване само на отговори на въпроси",
    // "Completed pages"
    pages: "Завършени страници",
    // "Answered questions"
    questions: "Отговорени въпроси",
    // "Answered required questions"
    requiredQuestions: "Отговорени задължителни въпроси",
    // "Valid answers"
    correctQuestions: "Валидни отговори",
    // "Completed pages (button UI)"
    buttons: "Завършени страници (бутон UI)",
    // "Under the input field"
    underInput: "Под входа",
    // "Under the question title"
    underTitle: "Под заглавието",
    // "On lost focus"
    onBlur: "Размазване",
    // "While typing"
    onTyping: "Докато пишете",
    // "Under the row"
    underRow: "Под реда",
    // "Under the row, display one section only"
    underRowSingle: "Под реда се вижда само един панел.",
    // "Auto"
    auto: "Авто",
    // [Auto-translated] "Always"
    always: "Винаги",
    timerInfoMode: {
      // "Both"
      combined: "И двете"
    },
    addRowButtonLocation: {
      // "Based on matrix layout"
      default: "Зависи от оформлението на матрицата."
    },
    panelsState: {
      // "Locked"
      default: "Потребителите не може да разгъват или свиват панели.",
      // "Collapse all"
      collapsed: "Всички панели са свити.",
      // "Expand all"
      expanded: "Всички панели са разширени.",
      // [Auto-translated] "First expanded"
      firstExpanded: "Първо разширено"
    },
    widthMode: {
      // "Static"
      static: "Статичен",
      // "Responsive"
      responsive: "Адаптивен"
    },
    contentMode: {
      // "Image"
      image: "Изображение",
      // "Video"
      video: "Видяо",
      // [Auto-translated] "YouTube"
      youtube: "YouTube"
    },
    displayMode: {
      // "Buttons"
      buttons: "Бутони",
      // "Dropdown"
      dropdown: "Падащо меню",
      // [Auto-translated] "Segmented toggle"
      segmented: "Сегментиран превключвател",
      // [Auto-translated] "Radio buttons"
      radio: "Радио бутони",
      // [Auto-translated] "Checkbox"
      checkbox: "Отметка",
      // [Auto-translated] "Switch"
      switch: "Превключване",
      // [Auto-translated] "Custom"
      custom: "Обичай"
    },
    rateColorMode: {
      // "Default"
      default: "По подразбиране",
      // [Auto-translated] "Scale"
      scale: "Мащаб"
    },
    scaleColorMode: {
      // [Auto-translated] "Monochrome"
      monochrome: "Монохромен",
      // [Auto-translated] "Colored"
      colored: "Оцветен"
    },
    autoGenerate: {
      // "Auto-generate"
      "true": "Генерирай.",
      // "Manual"
      "false": "Въведи ръчно."
    },
    rateType: {
      // "Labels"
      labels: "Етикети",
      // "Stars"
      stars: "Звезди",
      // "Smileys"
      smileys: "Усмивки"
    },
    state: {
      // [Auto-translated] "Locked"
      default: "Заключен"
    },
    showQuestionNumbers: {
      // [Auto-translated] "Auto-numbering"
      default: "Автоматично номериране",
      // [Auto-translated] "Auto-numbering"
      on: "Автоматично номериране",
      // [Auto-translated] "Reset on each page"
      onPage: "Нулиране на всяка страница",
      // [Auto-translated] "Reset on each panel"
      onpanel: "Нулиране на всеки панел",
      // [Auto-translated] "Recursive numbering"
      recursive: "Рекурсивно номериране",
      // [Auto-translated] "No numbering"
      off: "Без номериране"
    },
    descriptionLocation: {
      // [Auto-translated] "Under the question title"
      underTitle: "Под заглавието на въпроса",
      // [Auto-translated] "Under the input field"
      underInput: "Под полето за въвеждане"
    },
    selectToRankAreasLayout: {
      // [Auto-translated] "Next to choices"
      horizontal: "До опциите",
      // [Auto-translated] "Above choices"
      vertical: "Над опциите"
    },
    displayStyle: {
      // [Auto-translated] "Decimal"
      decimal: "Десетичен",
      // [Auto-translated] "Currency"
      currency: "Валута",
      // [Auto-translated] "Percentage"
      percent: "Процент",
      // [Auto-translated] "Date"
      date: "Дата"
    },
    totalDisplayStyle: {
      // [Auto-translated] "Decimal"
      decimal: "Десетичен",
      // [Auto-translated] "Currency"
      currency: "Валута",
      // [Auto-translated] "Percentage"
      percent: "Процент",
      // [Auto-translated] "Date"
      date: "Дата"
    },
    rowOrder: {
      // [Auto-translated] "Original"
      initial: "Оригинален"
    },
    questionOrder: {
      // [Auto-translated] "Original"
      initial: "Оригинален"
    },
    progressBarLocation: {
      // [Auto-translated] "Top"
      top: "Връх",
      // [Auto-translated] "Bottom"
      bottom: "Дъно",
      // [Auto-translated] "Top and bottom"
      topbottom: "Отгоре и отдолу",
      // [Auto-translated] "Above the header"
      aboveheader: "Над заглавката",
      // [Auto-translated] "Below the header"
      belowheader: "Под заглавката",
      // [Auto-translated] "Hidden"
      off: "Скрит"
    },
    progressBarNavigationTextLocation: {
      // [Auto-translated] "Inline"
      inline: "Инлайн"
    },
    // [Auto-translated] "Sum"
    sum: "Сума",
    // [Auto-translated] "Count"
    count: "Граф",
    // [Auto-translated] "Min"
    min: "Мин",
    // [Auto-translated] "Max"
    max: "Макс",
    // [Auto-translated] "Avg"
    avg: "Ср",
    searchMode: {
      // [Auto-translated] "Contains"
      contains: "Съдържа",
      // [Auto-translated] "Starts with"
      startsWith: "Започва с"
    },
    backgroundImageFit: {
      // [Auto-translated] "Auto"
      auto: "Авто",
      // [Auto-translated] "Cover"
      cover: "Капак",
      // [Auto-translated] "Contain"
      contain: "Съдържам",
      // [Auto-translated] "Stretch"
      fill: "Участък",
      // [Auto-translated] "Tile"
      tile: "Плочки"
    },
    backgroundImageAttachment: {
      // [Auto-translated] "Fixed"
      fixed: "Неподвижен",
      // [Auto-translated] "Scroll"
      scroll: "Свитък"
    },
    headerView: {
      // [Auto-translated] "Basic"
      basic: "Основен",
      // [Auto-translated] "Advanced"
      advanced: "Напреднал"
    },
    inheritWidthFrom: {
      // [Auto-translated] "Same as survey"
      survey: "Същото като проучването",
      // [Auto-translated] "Same as container"
      container: "Същото като контейнера"
    },
    backgroundColorSwitch: {
      // [Auto-translated] "None"
      none: "Никой",
      // [Auto-translated] "Accent color"
      accentColor: "Цвят за акцентиране",
      // [Auto-translated] "Custom"
      custom: "Обичай"
    },
    colorPalette: {
      // [Auto-translated] "Light"
      light: "Светлина",
      // [Auto-translated] "Dark"
      dark: "Тъмен"
    },
    isPanelless: {
      // [Auto-translated] "Default"
      "false": "По подразбиране",
      // [Auto-translated] "Without Panels"
      "true": "Без панели"
    },
    progressBarInheritWidthFrom: {
      // [Auto-translated] "Same as survey"
      survey: "Същото като проучването",
      // [Auto-translated] "Same as container"
      container: "Същото като контейнера"
    },
    toolbarVisibility: {
      // [Auto-translated] "Always"
      always: "Винаги",
      // [Auto-translated] "When the editor has focus"
      onFocus: "Когато редакторът има фокус",
      // [Auto-translated] "When text is selected"
      onTextSelection: "Когато текстът е избран",
      // [Auto-translated] "Never (keyboard shortcuts only)"
      never: "Никога (само клавишни комбинации)"
    },
    showKeyboardHints: {
      // [Auto-translated] "Inherit"
      auto: "Наследи",
      // [Auto-translated] "Hide"
      "false": "Скрий се",
      // [Auto-translated] "Show"
      "true": "Шоу"
    }
  },
  // Regions of the "Regional Formats" category. Unlike survey languages, a region can be
  regionLocales: {
    // [Auto-translated] "Arabic"
    ar: "Арабски",
    // [Auto-translated] "Bulgarian"
    bg: "Български",
    // [Auto-translated] "Catalan"
    ca: "Каталонски",
    // [Auto-translated] "Czech"
    cs: "Чешки",
    // [Auto-translated] "Welsh"
    cy: "Уелски",
    // [Auto-translated] "Danish"
    da: "Датски",
    // [Auto-translated] "German"
    de: "Немски",
    // [Auto-translated] "Greek"
    el: "Гръцки",
    // [Auto-translated] "English"
    en: "Английски",
    // [Auto-translated] "English (Australia)"
    "en-AU": "Английски (Австралия)",
    // [Auto-translated] "English (Canada)"
    "en-CA": "Английски (Канада)",
    // [Auto-translated] "English (United Kingdom)"
    "en-GB": "Английски (Обединеното кралство)",
    // [Auto-translated] "English (Ireland)"
    "en-IE": "Английски (Ирландия)",
    // [Auto-translated] "English (India)"
    "en-IN": "Английски (Индия)",
    // [Auto-translated] "English (New Zealand)"
    "en-NZ": "Английски (Нова Зеландия)",
    // [Auto-translated] "English (South Africa)"
    "en-ZA": "Английски (Южна Африка)",
    // [Auto-translated] "Spanish"
    es: "Испански",
    // [Auto-translated] "Estonian"
    et: "Естонски",
    // [Auto-translated] "Basque"
    eu: "Баски",
    // [Auto-translated] "Persian"
    fa: "Персийски",
    // [Auto-translated] "Finnish"
    fi: "Финландски",
    // [Auto-translated] "Filipino"
    fil: "Филипински",
    // [Auto-translated] "French"
    fr: "Френски",
    // [Auto-translated] "French (Canada)"
    "fr-CA": "Френч (Канада)",
    // [Auto-translated] "French (Switzerland)"
    "fr-CH": "Френски (Швейцария)",
    // [Auto-translated] "Hebrew"
    he: "Иврит",
    // [Auto-translated] "Hindi"
    hi: "Хинди",
    // [Auto-translated] "Croatian"
    hr: "Хърватски",
    // [Auto-translated] "Haitian Creole"
    ht: "Хаитянски креол",
    // [Auto-translated] "Hungarian"
    hu: "Унгарски",
    // [Auto-translated] "Indonesian"
    id: "Индонезийски",
    // [Auto-translated] "Icelandic"
    is: "Исландски",
    // [Auto-translated] "Italian"
    it: "Италиански",
    // [Auto-translated] "Japanese"
    ja: "Японски",
    // [Auto-translated] "Georgian"
    ka: "Грузински",
    // [Auto-translated] "Kazakh"
    kk: "Казах",
    // [Auto-translated] "Korean"
    ko: "Корейски",
    // [Auto-translated] "Lithuanian"
    lt: "Литовски",
    // [Auto-translated] "Latvian"
    lv: "Латвийски",
    // [Auto-translated] "Macedonian"
    mk: "Македонски",
    // [Auto-translated] "Burmese"
    mm: "Бирмански",
    // [Auto-translated] "Malay"
    ms: "Малайски",
    // [Auto-translated] "Dutch"
    nl: "Холандски",
    // [Auto-translated] "Dutch (Belgium)"
    "nl-BE": "Холандия (Белгия)",
    // [Auto-translated] "Norwegian"
    no: "Норвежки",
    // [Auto-translated] "Polish"
    pl: "Полски",
    // [Auto-translated] "Portuguese"
    pt: "Португалски",
    // [Auto-translated] "Portuguese (Brazil)"
    "pt-BR": "Португалски (Бразилия)",
    // [Auto-translated] "Romanian"
    ro: "Румънски",
    // [Auto-translated] "Russian"
    ru: "Руски",
    // [Auto-translated] "Slovak"
    sk: "Словашки",
    // [Auto-translated] "Slovenian"
    sl: "Словенски",
    // [Auto-translated] "Serbian"
    sr: "Сръбски",
    // [Auto-translated] "Swedish"
    sv: "Шведски",
    // [Auto-translated] "Swahili"
    sw: "Суахили",
    // [Auto-translated] "Telugu"
    tel: "Телугу",
    // [Auto-translated] "Tajik"
    tg: "Таджикски",
    // [Auto-translated] "Thai"
    th: "Тайландски",
    // [Auto-translated] "Turkish"
    tr: "Турски",
    // [Auto-translated] "Ukrainian"
    uk: "Украински",
    // [Auto-translated] "Urdu"
    ur: "Урду",
    // [Auto-translated] "Vietnamese"
    vi: "Виетнамски",
    // [Auto-translated] "Chinese"
    zh: "Китайски",
    // [Auto-translated] "Chinese (Simplified)"
    "zh-CN": "Китайски (опростено)",
    // [Auto-translated] "Chinese (Traditional)"
    "zh-TW": "Китайски (традиционен)"
  },
  // Operators
  op: {
    // "Empty"
    empty: "празно",
    // "Not empty"
    notempty: "не е празно",
    // "Equals"
    equal: "равно",
    // "Does not equal"
    notequal: "не е равно",
    // "Contains"
    contains: "съдържа",
    // "Does not contain"
    notcontains: "не съдържа",
    // "Any of"
    anyof: "всеки от",
    // [Auto-translated] "None of"
    noneof: "Нито едно от",
    // "All of"
    allof: "всички",
    // "Greater than"
    greater: "по-голямо",
    // "Less than"
    less: "по-малко",
    // "Greater than or equal to"
    greaterorequal: "по-голямо или равно",
    // "Less than or equal to"
    lessorequal: "по-малко или равно",
    // "and"
    and: "и",
    // "or"
    or: "или"
  },
  // Preview (Survey)
  ts: {
    // "Select the page to test it"
    selectPage: "Избери страницата, за да я тестваш.",
    // "Show invisible elements"
    showInvisibleElements: "Показване на невидими елементи",
    // "Hide invisible elements"
    hideInvisibleElements: "Скриване на невидими елементи",
    // [Auto-translated] "Previous"
    prevPage: "Предишен",
    // [Auto-translated] "Next"
    nextPage: "Следващ"
  },
  validators: {
    // "Answer count"
    answercountvalidator: "Брой отговори",
    // "Email"
    emailvalidator: "Имейл",
    // "Expression"
    expressionvalidator: "Израз",
    // "Number"
    numericvalidator: "Число",
    // "Regex"
    regexvalidator: "Регулярен израз",
    // "Text"
    textvalidator: "Текст"
  },
  triggers: {
    // "Complete survey"
    completetrigger: "Попълнена анкета",
    // "Set answer"
    setvaluetrigger: "Задаване на отговор",
    // "Copy answer"
    copyvaluetrigger: "Копиране на отговор",
    // "Skip to question"
    skiptrigger: "Преминаване към въпроса",
    // "Run expression"
    runexpressiontrigger: "Стартиране на израз",
    // "change visibility (deprecated)"
    visibletrigger: "промяна на видимостта (отхвърлено)"
  },
  peplaceholder: {
    regionalformat: {
      // [Auto-translated] "Same as survey language"
      locale: "Същото важи за езика на анкетите"
    },
    patternmask: {
      // "Ex.: +1(999)-999-99-99"
      pattern: "Пример: +1(999)-999-99-99"
    },
    datetimemask: {
      // "Ex.: mm/dd/yyyy HH:MM:ss"
      pattern: "Пример: мм/дд/гггг"
    },
    panelbase: {
      // [Auto-translated] "Ex.: 200px"
      questionTitleWidth: "Пример: 200px"
    },
    panellayoutcolumn: {
      // "Ex.: 30%"
      effectiveWidth: "Пример: 30%",
      // "Ex.: 200px"
      questionTitleWidth: "Пример: 200px"
    }
  },
  pehelp: {
    panel: {
      // "A panel ID that is not visible to respondents."
      name: "ИД на панел, който не е видим за респондентите.",
      // [Auto-translated] "Type a panel subtitle."
      description: "Въведете подзаглавие на панела.",
      // "Use the magic wand icon to set a conditional rule that determines panel visibility."
      visibleIf: "Използвайте иконата на магическа пръчка, за да зададете условно правило, което определя видимостта на панела.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the panel."
      enableIf: "Използвайте иконата на магическа пръчка, за да зададете условно правило, което забранява режима само за четене за панела.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "Използвайте иконата на магическа пръчка, за да зададете условно правило, което не позволява подаване на проучване, освен ако поне един вложен въпрос няма отговор.",
      // [Auto-translated] "Applies to all questions within this panel. When set to \"Hidden\", it also hides question descriptions. If you want to override this setting, define title alignment rules for individual questions. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default). "
      questionTitleLocation: "Отнася се за всички въпроси в този панел. Когато е зададено на \"Скрито\", той също скрива описанията на въпросите. Ако искате да замените тази настройка, дефинирайте правила за подравняване на заглавието за отделни въпроси. Опцията \"Наследяване\" прилага настройката на ниво страница (ако е зададена) или на ниво проучване (\"Отгоре\" по подразбиране). ",
      // [Auto-translated] "Sets consistent width for question titles when they are aligned to the left of their question boxes. Accepts CSS values (px, %, in, pt, etc.)."
      questionTitleWidth: "Задава еднаква ширина за заглавията на въпросите, когато те са подравнени отляво на техните полета за въпроси. Приема CSS стойности (px, %, in, pt и т.н.).",
      // "Sets the location of an error message in relation to all questions within the panel. The \"Inherit\" option applies the page-level (if set) or survey-level setting."
      questionErrorLocation: "Задава местоположението на съобщение за грешка във връзка с всички въпроси в панела. Опцията \"Наследяване\" прилага настройката за ниво на страница (ако е зададена) или ниво проучване.",
      // [Auto-translated] "Keeps the original order of questions or randomizes them. The \"Inherit\" option applies the page-level (if set) or survey-level setting."
      questionOrder: "Запазва първоначалния ред на въпросите или ги рандомизира. Опцията \"Наследяване\" прилага настройката на ниво страница (ако е зададена) или на ниво проучване.",
      // "Repositions the panel to the end of a selected page."
      page: "Премества панела в края на избрана страница.",
      // [Auto-translated] "Adds space or margin between the panel content and the left border of the panel box."
      innerIndent: "Добавя интервал или поле между съдържанието на панела и лявата граница на панелното поле.",
      // "Unselect to display the panel in one line with the previous question or panel. The setting doesn't apply if the panel is the first element in your form."
      startWithNewLine: "Премахнете отметката, за да покажете панела в един ред с предишния въпрос или панел. Настройката не се прилага, ако панелът е първият елемент във вашия формуляр.",
      // "Choose from: \"Expanded\" - the panel is displayed in full and can be collapsed; \"Collapsed\" - the panel displays only the title and description and can be expanded; \"Locked\" - the panel is displayed in full and cannot be collapsed."
      state: "Изберете от: \"Разширен\" - панелът се показва изцяло и може да бъде свит; \"Свит\" - панелът показва само заглавието и описанието и може да бъде разширен; \"Заключен\" - панелът се показва изцяло и не може да се свива.",
      // [Auto-translated] "Sets the width of the panel in proportion to other survey elements in the same line. Accepts CSS values (px, %, in, pt, etc.)."
      width: "Задава ширината на панела пропорционално на други елементи на проучването в същия ред. Приема CSS стойности (px, %, in, pt и т.н.).",
      // [Auto-translated] "Assigns numbers to questions nested within this panel."
      showQuestionNumbers: "Присвоява номера на въпроси, вложени в този панел.",
      // [Auto-translated] "Specifies how many columns this panel spans within the grid layout."
      effectiveColSpan: "Указва колко колони обхваща този панел в оформлението на мрежата.",
      // [Auto-translated] "This table lets you configure each grid column within the panel. It automatically sets the width percentage for each column based on the maximum number of elements in a row. To customize the grid layout, manually adjust these values and define the title width for all questions in each column."
      gridLayoutColumns: "Тази таблица ви позволява да конфигурирате всяка колона на мрежата в панела. Той автоматично задава процента на ширината за всяка колона въз основа на максималния брой елементи в реда. За да персонализирате оформлението на мрежата, ръчно коригирайте тези стойности и определете ширината на заглавието за всички въпроси във всяка колона.",
      // [Auto-translated] "Specifies how questions inside this panel appear when they are read-only. \"Read-Only\" displays the questions with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the parent panel, page, or survey (\"Read-Only\" by default)."
      readOnlyMode: "Уточнява как се появяват въпросите в този панел, когато са само за четене. \"Само за четене\" показва въпросите с обичайните им входни контроли, но са изключени за редактиране. \"View\" показва отговорите като текст или други неинтерактивни елементи. \"Inherit\" използва режима, зададен за родителския панел, страница или анкета (\"Read-Only\" по подразбиране)."
    },
    paneldynamic: {
      // "A panel ID that is not visible to respondents."
      name: "ИД на панел, който не е видим за респондентите.",
      // "Type a panel subtitle."
      description: "Въведете подзаглавие на панела.",
      // "Use the magic wand icon to set a conditional rule that determines panel visibility."
      visibleIf: "Използвайте иконата на магическа пръчка, за да зададете условно правило, което определя видимостта на панела.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the panel."
      enableIf: "Използвайте иконата на магическа пръчка, за да зададете условно правило, което забранява режима само за четене за панела.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "Използвайте иконата на магическа пръчка, за да зададете условно правило, което не позволява подаване на проучване, освен ако поне един вложен въпрос няма отговор.",
      // "Applies to all questions within this dynamic panel. If you want to override this setting, define title alignment rules for individual questions. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default)."
      templateQuestionTitleLocation: "Отнася се за всички въпроси в рамките на този панел. Ако искате да заместите тази настройка, определете правила за подравняване на заглавията за отделни въпроси. Опцията \"Наследяване\" прилага настройката за ниво на страница (ако е зададена) или ниво проучване (\"Горе\" по подразбиране).",
      // "Sets consistent width for question titles when they are aligned to the left of their question boxes. Accepts CSS values (px, %, in, pt, etc.)."
      templateQuestionTitleWidth: "Задава постоянна ширина за заглавията на въпросите, когато са подравнени отляво от полетата за въпроси. Приема CSS стойности (px, %, in, pt и т.н.).",
      // "Sets the location of an error message in relation to a question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default)."
      templateErrorLocation: "Задава местоположението на съобщение за грешка във връзка с въпрос с невалиден вход. Изберете между: \"Top\" - в горната част на полето за въпроси се поставя текст за грешка; \"Отдолу\" - в долната част на полето за въпроси се поставя текст за грешка. Опцията \"Наследяване\" прилага настройката за ниво на страница (ако е зададена) или ниво проучване (\"Горе\" по подразбиране).",
      // "Sets the location of an error message in relation to all questions within the panel. The \"Inherit\" option applies the page-level (if set) or survey-level setting."
      errorLocation: "Задава местоположението на съобщение за грешка във връзка с всички въпроси в панела. Опцията \"Наследяване\" прилага настройката за ниво на страница (ако е зададена) или ниво проучване.",
      // "Repositions the panel to the end of a selected page."
      page: "Премества панела в края на избрана страница.",
      // [Auto-translated] "Adds space or margin between the panel content and the left border of the panel box."
      indent: "Добавя разстояние или поле между съдържанието на панела и лявата граница на полето на панела.",
      // "Unselect to display the panel in one line with the previous question or panel. The setting doesn't apply if the panel is the first element in your form."
      startWithNewLine: "Премахнете отметката, за да покажете панела в един ред с предишния въпрос или панел. Настройката не се прилага, ако панелът е първият елемент във вашия формуляр.",
      // "Choose from: \"Expanded\" - the panel is displayed in full and can be collapsed; \"Collapsed\" - the panel displays only the title and description and can be expanded; \"Locked\" - the panel is displayed in full and cannot be collapsed."
      state: "Изберете от: \"Разширен\" - панелът се показва изцяло и може да бъде свит; \"Свит\" - панелът показва само заглавието и описанието и може да бъде разширен; \"Заключен\" - панелът се показва изцяло и не може да се свива.",
      // "Sets the width of the panel in proportion to other survey elements in the same line. Accepts CSS values (px, %, in, pt, etc.)."
      width: "Задава ширината на панела пропорционално на другите елементи на изследването в същия ред. Приема CSS стойности (px, %, in, pt и т.н.).",
      // "Type in a template for entry titles. Use {panelIndex} for the entry's general position and {visiblePanelIndex} for its order among visible entries. Insert these placeholders into the pattern to add automatic numbering."
      templateTitle: "Въведете шаблон за динамични заглавия на панели. Използвайте {panelIndex} за общата позиция на панела и {visiblePanelIndex} за реда му сред видимите панели. Вмъкнете тези контейнери в шаблона, за да добавите автоматично номериране.",
      // [Auto-translated] "A fallback text for entry titles that applies when the entry title pattern doesn't produce a meaningful value. Use {panelIndex} for the entry's general position and {visiblePanelIndex} for its order among visible entries."
      templateTitlePlaceholder: "Резервен текст за заглавия на записи, който се прилага, когато шаблонът на заглавието не произвежда значима стойност. Използвайте {panelIndex} за общата позиция на записа и {visiblePanelIndex} за реда му сред видимите записи.",
      // "Type in a template for tab titles. Use {panelIndex} for an entry's general position and {visiblePanelIndex} for its order among visible entries. Insert these placeholders into the pattern to add automatic numbering."
      templateTabTitle: "Въведете шаблон за заглавията на разделите. Използвайте {panelIndex} за общата позиция на панела и {visiblePanelIndex} за реда му между видимите панели. Вмъкнете тези контейнери в шаблона, за да добавите автоматично номериране.",
      // "A fallback text for tab titles that applies when the tab title pattern doesn't produce a meaningful value."
      tabTitlePlaceholder: "Резервен текст за заглавията на разделите, който се прилага, когато шаблонът за заглавие на раздела не създава смислена стойност.",
      // "This setting allows you to control the visibility of individual entries within the dynamic panel. Use the `{panel}` placeholder to reference the current entry in your expression."
      templateVisibleIf: "Тази настройка ви позволява да контролирате видимостта на отделните панели в динамичния панел. Използвайте контейнера \"{panel}\", за да препращате към текущия панел във вашия израз.",
      // "This setting is automatically inherited by all questions within this dynamic panel. If you want to override this setting, define title alignment rules for individual questions. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default)."
      titleLocation: "Тази настройка се наследява автоматично от всички въпроси в този панел. Ако искате да заместите тази настройка, определете правила за подравняване на заглавията за отделни въпроси. Опцията \"Наследяване\" прилага настройката за ниво на страница (ако е зададена) или ниво проучване (\"Горе\" по подразбиране).",
      // "The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Under the panel title\" by default)."
      descriptionLocation: "Опцията \"Наследяване\" прилага настройката за ниво на страница (ако е зададена) или ниво проучване (\"Под заглавието на панела\" по подразбиране).",
      // "Defines the position of a newly added entry. By default, new entries are added to the end. Select \"Next\" to insert a new entry after the current one."
      newPanelPosition: "Определя позицията на новодобавен панел. По подразбиране в края се добавят нови панели. Изберете \"Напред\", за да вмъкнете нов панел след текущия.",
      // [Auto-translated] "Duplicates answers from the last entry and assigns them to the next added entry."
      copyDefaultValueFromLastEntry: "Дублира отговорите от последния запис и ги присвоява на следващия добавен запис.",
      // "Reference a question name to require a user to provide a unique response for this question in each entry."
      keyName: "Препратка към име на въпрос, за да се изисква от потребителя да предостави уникален отговор на този въпрос във всеки панел.",
      // [Auto-translated] "Triggers a confirmation prompt before removing an entry."
      confirmDelete: "Задейства подкана за потвърждение, преди да премахне запис.",
      // [Auto-translated] "Specify an expression that calculates the number of entries. This expression overrides the \"Initial number of entries\" setting and is reevaluated whenever the values it references change. The result is limited by the \"Minimum number of entries\" and \"Maximum number of entries\" settings. While this expression is set, respondents cannot add or remove entries manually."
      panelCountExpression: "Задайте израз, който изчислява броя на записите. Този израз замества настройката \"Начален брой записи\" и се преоценява всеки път, когато стойностите, към които се позовава, се променят. Резултатът е ограничен от настройките \"Минимален брой записи\" и \"Максимален брой записи\". Докато този израз е зададен, респондентите не могат да добавят или премахват записи ръчно.",
      // [Auto-translated] "Specifies the number of entries displayed on each page of the panel. `0` disables pagination and displays all entries."
      pageSize: "Определя броя на записите, показани на всяка страница от панела. '0' изключва пагинацията и показва всички записи.",
      // [Auto-translated] "Allows respondents to sort entries using the sort bar."
      allowSort: "Позволява на респондентите да сортират записи чрез лентата за сортиране.",
      // [Auto-translated] "Defines the initial entry order. Respondents can change it if sorting is allowed. When sorting by multiple questions, each question sorts entries within the order established by the preceding question. Drag questions to change their priority."
      sortCriteria: "Определя първоначалния ред на въвеждане. Респондентите могат да го променят, ако сортирането е разрешено. При сортиране по няколко въпроса всеки въпрос сортира записите в реда, установен от предходния въпрос. Плъзнете въпросите, за да промените техния приоритет.",
      // [Auto-translated] "Assigns numbers to questions nested within the dynamic panel."
      showQuestionNumbers: "Присвоява номера на въпроси, вложени в динамичния панел."
    },
    matrixdynamic: {
      // [Auto-translated] "Allows respondents to sort rows by clicking column headers or using the sort bar."
      allowSort: "Позволява на респондентите да сортират редове чрез кликване върху заглавия на колони или чрез лентата за сортиране.",
      // [Auto-translated] "Defines the initial row order. Respondents can change it if sorting is allowed. When sorting by multiple columns, each column sorts rows within the order established by the preceding column. Drag columns to change their priority."
      sortCriteria: "Определя началния ред на редовете. Респондентите могат да го променят, ако е позволено сортиране. При сортиране по няколко колони всяка колона сортира редове в реда, установен от предходната колона. Плъзнете колоните, за да промените приоритета им.",
      // [Auto-translated] "\"Auto\" displays the sort bar only when the matrix has no sortable column headers: the headers are hidden, the matrix uses the mobile layout, or rows are transposed to columns. \"Always\" displays the sort bar even when sortable column headers are visible."
      showSortBar: "\"Автоматично\" показва лентата за сортиране само когато матрицата няма сортируеми заглавия на колони: заглавията са скрити, матрицата използва мобилното оформление или редовете се транспонират в колони. \"Винаги\" показва лентата за сортиране, дори когато са видими сортируеми заглавия на колони.",
      // [Auto-translated] "Specify an expression that calculates the number of rows. This expression overrides the \"Initial number of rows\" setting and is reevaluated whenever the values it references change. The result is limited by the \"Minimum number of rows\" and \"Maximum number of rows\" settings. While this expression is set, respondents cannot add or remove rows manually."
      rowCountExpression: "Задайте израз, който изчислява броя на редовете. Този израз замества настройката \"Начален брой редове\" и се преоценява всеки път, когато стойностите, към които се позовава, се променят. Резултатът е ограничен от настройките \"Минимален брой редове\" и \"Максимален брой редове\". Докато този израз е зададен, респондентите не могат ръчно да добавят или премахват редове.",
      // [Auto-translated] "Triggers a confirmation prompt before removing a row."
      confirmDelete: "Задейства подкана за потвърждение, преди да премахнете ред.",
      // [Auto-translated] "Automatically expands the detail section when a new row is added to the matrix."
      detailPanelShowOnAdding: "Автоматично разширява раздела с подробности, когато се добави нов ред към матрицата."
    },
    // [Auto-translated] "Specifies the number of rows displayed on each page of the matrix. `0` disables pagination and displays all rows."
    pageSize: "Определя броя на редовете, показани на всяка страница от матрицата. '0' изключва пагинацията и показва всички редове.",
    // [Auto-translated] "Specifies how many fields a respondent can sort by at once."
    maxSortLevel: "Определя колко полета може да сортира респондентът едновременно.",
    // "Duplicates answers from the last row and assigns them to the next added dynamic row."
    copyDefaultValueFromLastEntry: "Дублира отговорите от последния ред и ги присвоява на следващия добавен динамичен ред.",
    // [Auto-translated] "This setting allows you to assign a default answer value based on an expression. The expression can include basic calculations - `{q1_id} + {q2_id}`, Boolean expressions, such as `{age} > 60`, and functions: `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc. The value determined by this expression serves as the initial default value that can be overridden by a respondent's manual input."
    defaultValueExpression: "Тази настройка ви позволява да присвоите стойност за отговор по подразбиране на базата на израз. Изразът може да включва основни изчисления - '{q1_id} + {q2_id}', булеви изрази, като '{age} > 60', и функции: 'iif()', 'today()', 'age()', 'min()', 'max()', 'avg()' и др. Стойността, определена от този израз, служи като начална стойност по подразбиране, която може да бъде заместена от ръчното въвеждане на респондента.",
    // "Use the magic wand icon to set a conditional rule that determines when a respondent's input is reset to the value based on the \"Default value expression\" or \"Set value expression\" or to the \"Default answer\" value (if either is set)."
    resetValueIf: "Използвайте иконата на магическа пръчка, за да зададете условно правило, което определя кога входът на респондента се връща към стойността въз основа на \"Израз за стойност по подразбиране\" или \"Задаване на израз за стойност\" или към стойността \"Отговор по подразбиране\" (ако е зададена такава).",
    // "Use the magic wand icon to set a conditional rule that determines when to run the \"Set value expression\" and dynamically assign the resulting value as a response."
    setValueIf: "Използвайте иконата на магическа пръчка, за да зададете условно правило, което определя кога да изпълните \"Задаване на израз за стойност\" и динамично да зададете получената стойност като отговор.",
    // "Specify an expression that defines the value to be set when the conditions in the \"Set value if\" rule are met. The expression can include basic calculations - `{q1_id} + {q2_id}`, Boolean expressions, such as `{age} > 60`, and functions: `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc. The value determined by this expression can be overridden by a respondent's manual input."
    setValueExpression: "Задайте израз, който определя стойността, която трябва да бъде зададена, когато са изпълнени условията в правилото \"Задаване на стойност ако\". Изразът може да включва основни изчисления - '{q1_id} + {q2_id}', булеви изрази, като '{age} > 60', и функции: 'iif()', 'today()', 'age()', 'min()', 'max()', 'avg()' и др. Стойността, определена от този израз, може да бъде заместена от ръчното въвеждане на респондента.",
    // "Survey Creator allows you to manually adjust the inline widths of form elements to control the layout. If this doesn't produce the desired outcome, you can enable the grid layout, which structures form elements using a column-based system. To configure layout columns, select a page or panel and use the \"Question Settings\" → \"Grid columns\" table. To adjust how many columns a question spans, select it and set the desired value in the \"Layout\" → \"Column span\" field."
    gridLayoutEnabled: "Survey Creator ви позволява ръчно да регулирате вградените ширини на елементите на формуляра, за да контролирате оформлението. Ако това не доведе до желания резултат, можете да активирате оформлението на мрежата, което структурира елементите на формата с помощта на система, базирана на колони. За да конфигурирате колони за оформление, изберете страница или панел и използвайте таблицата \"Настройки на въпроса\" → \"Колони на мрежата\". За да регулирате колко колони обхваща даден въпрос, изберете го и задайте желаната стойност в полето \"Оформление\" → \"Обхват на колоната\".",
    question: {
      // "A question ID that is not visible to respondents."
      name: "Идентификационен номер на въпрос, който не е видим за респондентите.",
      // "Type a question subtitle."
      description: "Въведете подзаглавие на въпрос.",
      // "Use the magic wand icon to set a conditional rule that determines question visibility."
      visibleIf: "Използвайте иконата на вълшебната пръчица, за да зададете условно правило, което определя видимостта на въпросите.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the question."
      enableIf: "Използвайте иконата на магическа пръчка, за да зададете условно правило, което забранява режима само за четене за въпроса.",
      // "Use the magic wand icon to set a conditional rule that prevents survey advancing or submission unless the question received an answer."
      requiredIf: "Използвайте иконата на магическа пръчка, за да зададете условно правило, което предотвратява напредването или подаването на проучването, освен ако въпросът не получи отговор.",
      // [Auto-translated] "Unselect to display the question in one line with the previous question or panel. The setting doesn't apply if the question is the first element in your form."
      startWithNewLine: "Премахнете отметката, за да покажете въпроса в един ред с предишния въпрос или панел. Настройката не се прилага, ако въпросът е първият елемент във вашия формуляр.",
      // "Repositions the question to the end of a selected page."
      page: "Премества въпроса в края на избрана страница.",
      // "Choose from: \"Expanded\" - the question box is displayed in full and can be collapsed; \"Collapsed\" - the question box displays only the title and description and can be expanded; \"Locked\" - the question box is displayed in full and cannot be collapsed."
      state: "Изберете от: \"Разширен\" - полето за въпроси се показва изцяло и може да бъде свито; \"Свита\" - полето за въпроси показва само заглавието и описанието и може да бъде разширено; \"Заключена\" - полето за въпроси се показва изцяло и не може да бъде свито.",
      // "Overrides title alignment rules defined on a panel, page, or survey level. When set to \"Hidden\", it also hides question descriptions. The \"Inherit\" option applies any higher-level settings (if set) or survey-level setting (\"Top\" by default)."
      titleLocation: "Отменя правилата за подравняване на заглавията, дефинирани на ниво панел, страница или проучване. Опцията \"Наследяване\" прилага всички настройки от по-високо ниво (ако са зададени) или настройка на ниво проучване (\"Top\" по подразбиране).",
      // "The \"Inherit\" option applies the survey-level setting (\"Under the question title\" by default)."
      descriptionLocation: "Опцията \"Наследяване\" прилага настройката на ниво проучване (\"Под заглавието на въпроса\" по подразбиране).",
      // "Sets the location of an error message in relation to the question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box. The \"Inherit\" option applies the survey-level setting (\"Top\" by default)."
      errorLocation: "Задава местоположението на съобщение за грешка във връзка с въпроса с невалиден вход. Изберете между: \"Top\" - в горната част на полето за въпроси се поставя текст за грешка; \"Отдолу\" - в долната част на полето за въпроси се поставя текст за грешка. Опцията \"Наследяване\" прилага настройката за ниво проучване (\"Top\" по подразбиране).",
      // "Adds space or margin between the question content and the left border of the question box."
      indent: "Добавя интервал или поле между съдържанието на въпроса и лявата граница на полето за въпроси.",
      // "Sets the width of the question in proportion to other survey elements in the same line. Accepts CSS values (px, %, in, pt, etc.)."
      width: "Задава ширината на въпроса пропорционално на другите елементи на изследването в същия ред. Приема CSS стойности (px, %, in, pt и т.н.).",
      // "Choose from: \"On lost focus\" - the value is updated when the input field loses focus; \"While typing\" - the value is updated in real-time, as users are typing. The \"Inherit\" option applies the survey-level setting (\"On lost focus\" by default)."
      textUpdateMode: "Изберете от: \"На загубен фокус\" - стойността се актуализира, когато входното поле загуби фокус; \"Докато пишете\" - стойността се актуализира в реално време, докато потребителите пишат. Опцията \"Наследяване\" прилага настройката на ниво проучване (\"На загубен фокус\" по подразбиране).",
      // [Auto-translated] "You can use any web service as a data source for multiple-choice questions. To populate choice values, enter the URL of the service providing the data."
      url: "Можете да използвате всяка уеб услуга като източник на данни за въпроси с множествен избор. За да попълните стойности за избор, въведете URL адреса на услугата, предоставяща данните.",
      // [Auto-translated] "A comparison operation used to filter the drop-down list."
      searchMode: "Операция за сравнение, използвана за филтриране на падащия списък.",
      // [Auto-translated] "Long texts in choice options will automatically generate line breaks to fit within the drop-down menu. Unselect if you want the texts to clip."
      textWrapEnabled: "Дългите текстове в опциите за избор автоматично ще генерират нови редове, за да се поберат в падащото меню. Премахнете отметката, ако искате текстовете да бъдат изрязани.",
      // [Auto-translated] "Specifies how many columns this question spans within the grid layout."
      effectiveColSpan: "Указва колко колони обхваща този въпрос в оформлението на мрежата.",
      // [Auto-translated] "Specifies how the question appears when it is read-only. \"Read-Only\" displays the question with its usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the parent panel, page, or survey (\"Read-Only\" by default)."
      readOnlyMode: "Уточнява как се появява въпросът, когато е само за четене. \"Само за четене\" показва въпроса с обичайните входни контроли, но е изключен за редактиране. \"Преглед\" показва отговорите като текст или други неинтерактивни елементи. \"Наследяване\" използва режима, зададен за родителския панел, страница или анкета (\"Само за четене\" по подразбиране).",
      // [Auto-translated] "Displays hints for available keyboard actions below this question. The \"Inherit\" option applies the survey-level setting."
      showKeyboardHints: "Показва подсказки за налични действия на клавиатурата под този въпрос. Опцията \"Наследи\" прилага настройката на ниво проучване."
    },
    surveyvalidator: {
      // "Use the magic wand icon to define when the question's value is considered valid."
      expression: "Използвайте иконата на магическа пръчица, за да определите кога стойността на въпроса се счита за валидна.",
      // [Auto-translated] "Errors block progress until resolved. Warnings highlight issues but allow to continue. Informational notes offer additional context or neutral guidance. When using warnings or informational notes, we recommend enabling immediate validation: \"Survey\" → \"Validation\" → \"Run validation\" → \"After an answer has changed\"."
      notificationType: "Грешките блокират напредъка, докато не бъде разрешен. Предупрежденията подчертават проблемите, но позволяват да продължат. Информационните бележки предлагат допълнителен контекст или неутрални насоки. Когато използвате предупреждения или информационни бележки, препоръчваме да активирате незабавно валидиране: \"Проучване\" → \"Валидиране\" → \"Стартиране на валидиране\" → \"След промяна на отговора\"."
    },
    signaturepad: {
      // "Sets the width of the displayed signature area and the resulting image."
      signatureWidth: "Задава ширината на показаната област за подпис и полученото изображение.",
      // "Sets the height of the displayed signature area and the resulting image."
      signatureHeight: "Задава височината на показаната област за подпис и полученото изображение.",
      // "Select if you want the signature area to fill all available space within the question box while maintaining the default 3:2 aspect ratio. When custom width and height values are set, the setting will keep the aspect ratio of these dimensions."
      signatureAutoScaleEnabled: "Изберете дали искате областта за подпис да запълни цялото налично пространство в полето за въпроси, като същевременно запазите съотношението по подразбиране 3:2. Когато са зададени стойности за ширина и височина по избор, настройката ще запази пропорциите на тези размери."
    },
    file: {
      // "Specifies the display height of uploaded images in the preview and the actual height of images taken with the camera. In single file upload mode, the display height is limited by the preview area; in multiple file upload mode, it is limited by the thumbnail area."
      imageHeight: "Указва височината на показване на качените изображения във визуализацията и действителната височина на изображенията, направени с фотоапарата. В режим на качване на един файл височината на дисплея е ограничена от областта за визуализация; В режим на качване на множество файлове той е ограничен от областта на миниатюрите.",
      // "Specifies the display width of uploaded images in the preview and the actual width of images taken with the camera. In single file upload mode, the display width is limited by the preview area; in multiple file upload mode, it is limited by the thumbnail area."
      imageWidth: "Указва ширината на показване на качените изображения във визуализацията и действителната ширина на изображенията, направени с фотоапарата. В режим на качване на един файл ширината на дисплея е ограничена от областта за визуализация; В режим на качване на множество файлове той е ограничен от областта на миниатюрите.",
      // [Auto-translated] "Displays thumbnail previews for uploaded files when possible. Unselect if you want to show file icons instead."
      allowImagesPreview: "Показва визуализации на миниатюри за качени файлове, когато е възможно. Премахнете отметката, ако вместо това искате да показвате икони на файлове.",
      // [Auto-translated] "Triggers a prompt asking to confirm the file deletion."
      confirmDelete: "Задейства се подсказка за потвърждаване на изтриването на файла."
    },
    image: {
      // "The \"Auto\" option automatically determines the suitable mode for display - Image, Video, or YouTube - based on the source URL provided."
      contentMode: "Опцията \"Auto\" автоматично определя подходящия режим за показване - Image, Video или YouTube - въз основа на предоставения URL адрес на източника."
    },
    imagepicker: {
      // [Auto-translated] "Overrides the minimum and maximum height values."
      imageHeight: "Отменя минималните и максималните стойности на височината.",
      // [Auto-translated] "Overrides the minimum and maximum width values."
      imageWidth: "Отменя минималните и максималните стойности на ширината.",
      // [Auto-translated] "\"Value\" serves as an item ID used in conditional rules; \"Text\" is displayed to respondents."
      choices: "\"Стойност\" служи като идентификатор на елемента, използван в условни правила; \"Текст\" се показва на респондентите.",
      // "Choose between \"Image\" and \"Video\" to set the content mode of the media selector. If \"Image\" is selected, ensure that all options provided are image files in the following formats: JPEG, GIF, PNG, APNG, SVG, BMP, ICO. Similarly, if \"Video\" is selected, ensure that all options are direct links to video files in the following formats: MP4, MOV, WMV, FLV, AVI, MKV. Please note that YouTube links are not supported for video options."
      contentMode: "Изберете между \"Изображение\" и \"Видео\", за да зададете режима на съдържание на селектора на мултимедия. Ако е избрано \"Изображение\", уверете се, че всички предоставени опции са файлове с изображения в следните формати: JPEG, GIF, PNG, APNG, SVG, BMP, ICO. По същия начин, ако е избрано \"Видео\", уверете се, че всички опции са директни връзки към видео файлове в следните формати: MP4, MOV, WMV, FLV, AVI, MKV. Моля, имайте предвид, че връзките в YouTube не се поддържат за опции за видео."
    },
    comment: {
      // [Auto-translated] "Sets the number of displayed lines in the input field. If the input takes up more lines, the scroll bar will appear."
      rows: "Задава броя на показаните редове в полето за въвеждане. Ако входът заема повече редове, ще се появи лентата за превъртане."
    },
    // survey templates
    survey: {
      // "Select if you want to prevent respondents from filling out your survey."
      readOnly: "Изберете дали искате да попречите на респондентите да попълват анкетата ви.",
      // [Auto-translated] "Specifies how read-only questions appear, including on the preview page. \"Read-Only\" (default) displays questions with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements."
      readOnlyMode: "Уточнява как изглеждат въпросите само за четене, включително на страницата за предварителен преглед. \"Само за четене\" (по подразбиране) показва въпроси с обичайните си контроли за въвеждане, но е изключен за редактиране. \"Преглед\" показва отговорите като текст или други неинтерактивни елементи.",
      // "Sets the location of the progress bar. The \"Auto\" value displays the progress bar above or below the survey header."
      progressBarLocation: "Задава местоположението на лентата за напредъка. Стойността \"Автоматично\" показва лентата за напредъка над или под заглавката на проучването."
    },
    filter: {
      // [Auto-translated] "Select a Multi-Select Matrix or Dynamic Matrix to filter its rows, or a Dynamic Panel to filter its entries."
      targetQuestion: "Изберете Multi-Select Matrix или Dynamic Matrix, за да филтрирате редовете ѝ, или Dynamic Panel, за да филтрирате записите му.",
      // [Auto-translated] "When you select a question under **Question to filter**, Survey Creator adds its visible matrix columns or panel questions as filter fields. Remove fields to exclude them from filtering and search. You can also add fields based on hidden columns or questions."
      fields: "Когато изберете въпрос под **Въпрос за филтриране**, Създателят на анкети добавя видимите си матрични колони или панелни въпроси като филтърни полета. Премахвайте полета, за да ги изключите от филтриране и търсене. Можете също да добавяте полета въз основа на скрити колони или въпроси.",
      // [Auto-translated] "The preset applied when the survey starts."
      defaultPreset: "Предварително зададената настройка се прилага при стартиране на проучването.",
      // [Auto-translated] "The search bar looks for matches in the selected fields. Leave empty to search in all available fields."
      searchFields: "Лентата за търсене търси съвпадения в избраните полета. Оставете празно, за да търсите във всички налични полета."
    },
    filterpreset: {
      // [Auto-translated] "Use field names in curly brackets, for example: {price} < 20 and {category} anyof ['Beverages']."
      expression: "Използвайте имена на полета в къдрави скоби, например: {price} < 20 и {category} някое от ['Напитки']."
    },
    filterfield: {
      // [Auto-translated] "Select the operators users can apply when filtering by this field. Leave empty to offer all operators supported by the field type."
      operators: "Изберете операторите, които потребителите могат да прилагат при филтриране по това поле. Оставете празни, за да предложите всички оператори, поддържани от типа поле."
    },
    matrixdropdowncolumn: {
      // "A column ID that is not visible to respondents."
      name: "ИД на колона, която не се вижда от респондентите.",
      // "When enabled for a column, a respondent is required to provide a unique response for each question within this column."
      isUnique: "Когато е разрешено за колона, респондентът трябва да предостави уникален отговор за всеки въпрос в тази колона.",
      // "Sets the number of displayed lines in the input field. If the input takes up more lines, the scroll bar will appear."
      rows: "Задава броя на показваните редове в полето за въвеждане. Ако входът заема повече редове, ще се появи плъзгачът.",
      // "Use the magic wand icon to set a conditional rule that determines column visibility."
      visibleIf: "Използвайте иконата на магическа пръчка, за да зададете условно правило, което определя видимостта на колоната.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the column."
      enableIf: "Използвайте иконата на магическа пръчка, за да зададете условно правило, което забранява режима само за четене за колоната.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "Използвайте иконата на магическа пръчка, за да зададете условно правило, което не позволява подаване на проучване, освен ако поне един вложен въпрос няма отговор.",
      // "When selected, creates an individual column for each choice option."
      showInMultipleColumns: "Когато е избрано, създава отделна колона за всяка опция за избор.",
      // [Auto-translated] "Arranges choice options in a multi-column layout. When set to 0, the options are displayed in a single line. When set to -1, the actual value is inherited from the \"Nested column count\" property of the parent matrix."
      colCount: "Подрежда опциите за избор в оформление с няколко колони. Когато е зададено на 0, опциите се показват на един ред. Когато е зададена на -1, действителната стойност се наследява от свойството \"Брой вложени колони\" на родителската матрица.",
      // [Auto-translated] "Specifies how cells in this column appear when they are read-only. \"Read-Only\" displays the cells with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the matrix or survey (\"Read-Only\" by default)."
      readOnlyMode: "Определя как изглеждат клетките в тази колона, когато са само за четене. \"Само за четене\" показва клетките с обичайните им входни контроли, но са изключени за редактиране. \"Преглед\" показва отговорите като текст или други неинтерактивни елементи. \"Наследяване\" използва режима, зададен за матрицата или анкетата (\"Само за четене\" по подразбиране)."
    },
    slider: {
      // "The lowest number that users can select."
      min: "Най-ниското число, което потребителите могат да изберат.",
      // "The highest number that users can select."
      max: "Най-големият брой, който потребителите могат да изберат.",
      // "The interval between selectable scale values. For example, a step of 5 will allow users to select 0, 5, 10, etc."
      step: "Интервалът между избираемите стойности на мащаба. Например, стъпка от 5 ще позволи на потребителите да изберат 0, 5, 10 и т.н.",
      // "The minimum distance between the slider thumbs a user can set."
      minRangeLength: "Минималното разстояние между палците на плъзгача, които потребителят може да зададе.",
      // "The maximum distance between the slider thumbs a user can set."
      maxRangeLength: "Максималното разстояние между палците на плъзгача, което потребителят може да зададе.",
      // "Specifies how many scale labels to generate. A value of -1 means the number is calculated automatically based on the Min value and Max value."
      labelCount: "Указва колко етикета на мащаба да генерирате. Стойност -1 означава, че числото се изчислява автоматично въз основа на минималната стойност и максималната стойност.",
      // "Use `{0}` as a placeholder for the actual value."
      labelFormat: "Използвайте \"{0}\" като контейнер за действителната стойност.",
      // "Allows you to define custom labels at specific values and optionally assign corresponding text to them (e.g., 0 = \"Poor\", 100 = \"Excellent\")."
      customLabels: "Позволява ви да дефинирате персонализирани етикети с конкретни стойности и по желание да им присвоите съответстващ текст (напр. 0 = \"Лошо\", 100 = \"Отлично\").",
      // "Use `{0}` as a placeholder for the actual value."
      tooltipFormat: "Използвайте \"{0}\" като контейнер за действителната стойност.",
      // "Allows users to move one thumb past the other."
      allowSwap: "Позволява на потребителите да движат единия палец покрай другия.",
      // [Auto-translated] "Displays a button that clears the selected slider value and sets it to undefined."
      allowClear: "Показва бутон, кой��о изчиства избраната стойност на плъзгача и я задава на undefined.",
      // "Defines the slider's minimum value dynamically using an expression. Supports basic calculations (e.g, `{q1_id} + {q2_id}`), Boolean logic (e.g., `{age} > 60`), and functions like `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, and more."
      minValueExpression: "Определя минималната стойност на плъзгача динамично с помощта на израз. Поддържа основни изчисления (напр. '{q1_id} + {q2_id}'), булева логика (напр. '{age} > 60') и функции като 'iif()', 'today()', 'age()', 'min()', 'max()', 'avg()' и др.",
      // "Defines the slider's maximum value dynamically using an expression. Supports basic calculations (e.g, `{q1_id} + {q2_id}`), Boolean logic (e.g., `{age} > 60`), and functions like `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, and more."
      maxValueExpression: "Определя максималната стойност на плъзгача динамично с помощта на израз. Поддържа основни изчисления (напр. '{q1_id} + {q2_id}'), булева логика (напр. '{age} > 60') и функции като 'iif()', 'today()', 'age()', 'min()', 'max()', 'avg()' и др."
    },
    // [Auto-translated] "Makes this choice exclusive. When selected by a user, it will automatically deselect all other options in the question."
    isExclusive: "Прави този избор изключителен. Когато бъде избран от потребител, той автоматично ще отмени избора на всички други опции във въпроса.",
    matrixcolumn: {
      // [Auto-translated] "Makes checkboxes in this column exclusive. When selected by a user, they will automatically deselect all other checkboxes in the same row."
      isExclusive: "Прави квадратчетата за отметка в тази колона изключителни. Когато бъде избран от потребител, той автоматично ще премахне отметката от всички останали квадратчета в същия ред."
    },
    // [Auto-translated] "Select if uppercase and lowercase letters in the regular expression must be treated as equivalent."
    caseInsensitive: "Изберете дали главните и малките букви в регулярния израз трябва да се третират като еквивалентни.",
    // "Choose from: \"Static\" - sets a fixed width; \"Responsive\" - makes the survey occupy the full width of the screen; \"Auto\" - applies either of the two depending on the question types used."
    widthMode: "Изберете от: \"Статичен\" - задава фиксирана ширина; \"Responsive\" - прави проучването да заема цялата ширина на екрана; \"Auto\" - прилага се всеки от двата в зависимост от използваните типове въпроси.",
    // "Assign a unique cookie value for your survey. The cookie will be set in a respondent's browser upon survey completion to prevent repetitive survey submissions."
    cookieName: "Бисквитките не позволяват на потребителите да попълнят една и съща анкета два пъти.",
    // [Auto-translated] "Paste an image link (no size limits) or click the folder icon to browse a file from your computer (up to 64KB)."
    logo: "Поставете връзка към изображение (без ограничения за размера) или щракнете върху иконата на папката, за да прегледате файл от компютъра си (до 64 КБ).",
    // [Auto-translated] "Sets a logo width in CSS units (px, %, in, pt, etc.)."
    logoWidth: "Задава ширина на логото в CSS единици (px, %, in, pt и т.н.).",
    // [Auto-translated] "Sets a logo height in CSS units (px, %, in, pt, etc.)."
    logoHeight: "Задава височина на логото в CSS единици (px, %, in, pt и т.н.).",
    // "Choose from: \"None\" - image maintains its original size; \"Contain\" - image is resized to fit while maintaining its aspect ratio; \"Cover\" - image fills the entire box while maintaining its aspect ratio; \"Fill\" - image is stretched to fill the box without maintaining its aspect ratio."
    logoFit: "Изберете от: \"Няма\" - изображението запазва оригиналния си размер; \"Съдържа\" - изображението се преоразмерява, за да се побере, като същевременно се запазва съотношението на страните; \"Cover\" - изображението запълва цялата кутия, като същевременно запазва съотношението на страните; \"Fill\" - изображението се разтяга, за да запълни кутията, без да се поддържа съотношението на страните.",
    // [Auto-translated] "Select if you want the survey to auto-advance to the next page once a respondent has answered all questions on the current page. This feature won't apply if the last question on the page is open-ended or allows multiple answers."
    autoAdvanceEnabled: "Изберете дали искате проучването автоматично да премине към следващата страница, след като респондентът отговори на всички въпроси на текущата страница. Тази функция няма да се прилага, ако последният въпрос на страницата е отворен или позволява множество отговори.",
    // [Auto-translated] "Select if you want the survey to complete automatically after a respondent answers all questions."
    autoAdvanceAllowComplete: "Изберете дали искате проучването да завърши автоматично, след като респондентът отговори на всички въпроси.",
    // [Auto-translated] "Sets the visibility of navigation buttons on a page."
    showNavigationButtons: "Задава видимостта на бутоните за навигация на страницата.",
    // [Auto-translated] "Sets the location of navigation buttons on a page."
    navigationButtonsLocation: "Задава местоположението на бутоните за навигация на страница.",
    // [Auto-translated] "Enable the preview page with all or answered questions only."
    showPreviewBeforeComplete: "Разрешете страницата за визуализация само с всички въпроси или само с отговор.",
    // [Auto-translated] "Adds the preview page as the last step to the table of contents and to the progress bar of the \"Completed pages\" type."
    showPreviewInNavigation: "Добавя страницата за преглед като последна стъпка към съдържанието и към лентата за напредък от типа \"Завършени страници\".",
    // "Applies to all questions within the survey. This setting can be overridden by title alignment rules at lower levels: panel, page, or question. A lower-level setting will override those on a higher level."
    questionTitleLocation: "Отнася се за всички въпроси в рамките на проучването. Тази настройка може да бъде заместена от правилата за подравняване на заглавията на по-ниските нива: панел, страница или въпрос. Настройката от по-ниско ниво ще замени тези на по-високо ниво.",
    // [Auto-translated] "A symbol or a sequence of symbols indicating that an answer is required."
    requiredMark: "Символ или поредица от символи, показващи, че е необходим отговор.",
    // [Auto-translated] "Enter a number or letter with which you want to start numbering."
    questionStartIndex: "Въведете число или буква, с които искате да започнете номерирането.",
    // "Sets the location of an error message in relation to the question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box."
    questionErrorLocation: "Задава местоположението на съобщение за грешка във връзка с въпроса с невалиден вход. Изберете между: \"Top\" - в горната част на полето за въпроси се поставя текст за грешка; \"Отдолу\" - в долната част на полето за въпроси се поставя текст за грешка.",
    // [Auto-translated] "Select if you want the first input field on each page ready for text entry."
    autoFocusFirstQuestion: "Изберете дали искате първото поле за въвеждане на всяка страница да е готово за въвеждане на текст.",
    // [Auto-translated] "Displays letters (A, B, C, ...) next to choices in Radio Button Group, Checkboxes, and Image Picker questions. Respondents can select choices by pressing the corresponding letter keys. You can override this setting for individual questions."
    choiceShortcutsEnabled: "Показва букви (A, B, C, ...) до избори в Radio Button Group, Checkboxes и Image Picker въпроси. Респондентите могат да избират избори, като натиснат съответните буквени клавиши. Можете да презапишете тази настройка за отделни въпроси.",
    checkboxbase: {
      // [Auto-translated] "Displays letters (A, B, C, ...) next to choices and lets respondents select them by pressing the corresponding letter keys. The \"Inherit\" option uses the survey-level setting."
      choiceShortcutsEnabled: "Показва букви (A, B, C, ...) до изборите и позволява на респондентите да ги изберат, като натиснат съответните буквени клавиши. Опцията \"Наследи\" използва настройката на ниво анкета."
    },
    // [Auto-translated] "Displays hints for available keyboard actions below questions. You can override this setting for individual questions."
    showKeyboardHints: "Показва подсказки за налични действия на клавиатурата под въпросите. Можете да заобиколите тази настройка за отделни въпроси.",
    // "Keeps the original order of questions or randomizes them. The effect of this setting is only visible in the Preview tab."
    questionOrder: "Запазва първоначалния ред на въпросите или ги рандомизира. Ефектът от тази настройка се вижда само в раздела Визуализация .",
    // [Auto-translated] "For text entry questions only."
    maxTextLength: "Само за въпроси за въвеждане на текст.",
    // [Auto-translated] "For question comments only."
    maxCommentLength: "Само за въпросителни коментари.",
    // [Auto-translated] "Sets the number of displayed lines in text areas for question comments. If the input takes up more lines, the scroll bar appears."
    commentAreaRows: "Задава броя на показваните редове в текстовите области за коментари на въпроси. Ако входът заема повече редове, се появява лентата за превъртане.",
    // [Auto-translated] "Select if you want question comments and Long Text questions to auto-grow in height based on the entered text length."
    autoGrowComment: "Изберете дали искате коментарите за въпроси и въпросите с дълъг текст автоматично да нарастват на височина въз основа на въведената дължина на текста.",
    // [Auto-translated] "For question comments and Long Text questions only."
    allowResizeComment: "Само за коментари с въпроси и въпроси с дълъг текст.",
    // [Auto-translated] "Custom variables serve as intermediate or auxiliary variables used in form calculations. They take respondent inputs as source values. Each custom variable has a unique name and an expression it's based on."
    calculatedValues: "Персонализираните променливи служат като междинни или спомагателни променливи, използвани в изчисленията на формуляра. Те приемат входните данни на респондентите като изходни стойности. Всяка персонализирана променлива има уникално име и израз, на който се базира.",
    // [Auto-translated] "Select if you wish the calculated value of the expression to be saved along with survey results."
    includeIntoResult: "Изберете дали искате изчислената стойност на израза да бъде записана заедно с резултатите от проучването.",
    // [Auto-translated] "When selected, the value stays empty until the respondent completes the survey. Leave this setting off if the value needs to update as answers change, or if a condition, trigger, or other expression uses it during the survey."
    calculateOnComplete: "Когато е избрано, стойността остава празна, докато респондентът не завърши анкетата. Оставете тази настройка изключена, ако стойността трябва да се актуализира при промяна на отговорите или ако условие, тригер или друг израз я използва по време на анкетата.",
    // "A trigger is an event or condition that is based on an expression. Once the expression is evaluated to \"true\", a trigger sets off an action. Such an action can optionally have a target question it affects."
    triggers: "Превключвателят е събитие или условие, което се основава на израз. След като изразът е оценен като \"true\", спусъкът задейства действие. Такова действие може по избор да има целеви въпрос, който засяга.",
    // [Auto-translated] "Choose whether or not to clear values for questions hidden by conditional logic and when to do it."
    clearInvisibleValues: "Изберете дали да изчистите стойностите за въпроси, скрити от условната логика, и кога да го направите.",
    // "Choose from: \"On lost focus\" - the value is updated when the input field loses focus; \"While typing\" - the value is updated in real-time, as users are typing."
    textUpdateMode: "Изберете от: \"На загубен фокус\" - стойността се актуализира, когато входното поле загуби фокус; \"Докато пишете\" - стойността се актуализира в реално време, докато потребителите пишат.",
    // [Auto-translated] "The left value serves as a column ID used in conditional rules, the right value is displayed to respondents."
    columns: "Лявата стойност служи като ИД на колона, използвана в условни правила, дясната стойност се показва на респондентите.",
    // "The left value serves as a row ID used in conditional rules, the right value is displayed to respondents."
    rows: "Лявата стойност служи като ИД на ред, използван в условни правила, дясната стойност се показва на респондентите.",
    // [Auto-translated] "Accepts CSS values (px, %, in, pt, etc.)."
    columnMinWidth: "Приема CSS стойности (px, %, in, pt и т.н.).",
    // [Auto-translated] "Accepts CSS values (px, %, in, pt, etc.)."
    rowTitleWidth: "Приема CSS стойности (px, %, in, pt и т.н.).",
    // "Visible only if at least one column displays total values set with \"Aggregation method\" or \"Total value expression\"."
    totalText: "Вижда се, само когато поне една колона има общ тип или общ израз.",
    // "Sets the location of an error message in relation to a cell with invalid input. The \"Inherit\" option applies the setting from the \"Error message alignment\" property."
    cellErrorLocation: "Задава местоположението на съобщение за грешка по отношение на клетка с невалиден вход. Опцията \"Наследяване\" прилага настройката от свойството \"Подравняване на съобщение за грешка\".",
    // "Sets the location of error messages for questions nested in detail sections. The \"Inherit\" option applies the setting from the \"Error message alignment\" property."
    detailErrorLocation: "Задава местоположението на съобщенията за грешки за въпроси, вложени в подробни раздели. Опцията \"Наследяване\" прилага настройката от свойството \"Подравняване на съобщенията за грешки\".",
    // "When the \"Prevent duplicate responses\" property is enabled, a respondent attempting to submit a duplicate entry will receive the following error message."
    keyDuplicationError: "Когато свойството \"Предотвратяване на дублиращи се отговори\" е разрешено, респондентът, който се опитва да подаде дублиран запис, ще получи следното съобщение за грешка.",
    matrixdropdown: {
      // [Auto-translated] "When the \"Prevent duplicate responses\" property is enabled for a matrix column, a respondent attempting to submit a duplicate entry will receive the following error message."
      keyDuplicationError: "Когато свойството \"Предотвратяване на дублиращи се отговори\" е разрешено за колона с матрица, респондентът, който се опитва да изпрати дублиращ се запис, ще получи следното съобщение за грешка."
    },
    // [Auto-translated] "Allows you to calculate total values based on an expression. The expression can include basic calculations (`{q1_id} + {q2_id}`), Boolean expressions (`{age} > 60`) and functions ('iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc.)."
    totalExpression: "Позволява ви да изчислявате общи стойности на базата на израз. Изразът може да включва основни изчисления ('{q1_id} + {q2_id}'), булеви изрази ('{age} > 60') и функции ('iif()', 'today()', 'age()', 'min()', 'max()', 'avg()' и т.н.).",
    // "Reference a column ID to require a user to provide a unique response for each question within the specified column."
    keyName: "Ако указаната колона съдържа идентични стойности, анкетата отговаря с \"Неуникална стойност на ключ\" грешка.",
    // "Type a subtitle."
    description: "Въведете субтитри.",
    // [Auto-translated] "Choose a language to begin creating your survey. To add a translation, switch to a new language and translate the original text here or in the Translations tab."
    locale: "Изберете език, за да започнете да създавате проучването си. За да добавите превод, превключете на нов език и преведете оригиналния текст тук или в раздела Преводи.",
    // "Sets the location of a detail section in relation to a row. Choose from: \"None\" - no detail section is added; \"Under the row\" - a detail section is placed under each row of the matrix; \"Under the row, display one detail section only\" - a detail section is displayed under a single row only, the remaining sections are collapsed."
    detailPanelMode: "Задава местоположението на раздел с подробни данни по отношение на ред. Изберете от: \"Няма\" - не се добавя разширение; \"Под реда\" - под всеки ред на матрицата се поставя разширение на реда; \"Под реда покажете само разширение на един ред\" - разширение се показва само под един ред, останалите разширения на реда са свити.",
    // "Choose from: \"None\" - image maintains its original size; \"Contain\" - image is resized to fit while maintaining its aspect ratio; \"Cover\" - image fills the entire box while maintaining its aspect ratio; \"Fill\" - image is stretched to fill the box without maintaining its aspect ratio."
    imageFit: "Изберете от: \"Няма\" - изображението запазва оригиналния си размер; \"Съдържа\" - изображението се преоразмерява, за да се побере, като същевременно се запазва съотношението на страните; \"Cover\" - изображението запълва цялата кутия, като същевременно запазва съотношението на страните; \"Fill\" - изображението се разтяга, за да запълни кутията, без да се поддържа съотношението на страните.",
    // "The \"Inherit\" option applies a survey-level setting (\"Disabled\" by default)."
    autoGrow: "Постепенно увеличава височината на входното поле при въвеждане на данни. Замества настройката \"Височина на входното поле (в редове)\".",
    // [Auto-translated] "The \"Inherit\" option applies a survey-level setting (\"Enabled\" by default)."
    allowResize: "Опцията \"Наследяване\" прилага настройка на ниво проучване (\"Активирано\" по подразбиране).",
    // "A time interval in seconds after which the survey auto-advances to the \"Thank You\" page. When set to 0, counts the time spent on the survey."
    timeLimit: "Интервал от време в секунди, след което проучването автоматично преминава към страницата \"Благодаря\".",
    // [Auto-translated] "A time interval in seconds after which the survey auto-advances to the next page. Hides the \"Previous\" navigation button. When set to 0, counts the time spent on the current page."
    timeLimitPerPage: "Интервал от време в секунди, след който проучването автоматично преминава към следващата страница. Скрива бутона за навигация \"Предишен\". Когато е зададено на 0, отчита времето, прекарано на текущата страница.",
    // [Auto-translated] "Enable this option to trigger validation when a user focuses on an empty input field and then leaves it without making any changes."
    validateVisitedEmptyFields: "Активирайте тази опция, за да задействате проверка, когато потребителят се фокусира върху празно поле за въвеждане и след това го напусне, без да прави никакви промени.",
    page: {
      // "A page ID that is not visible to respondents."
      name: "ИД на страница, който не се вижда от респондентите.",
      // "Type a page subtitle."
      description: "Въведете подзаглавие на страницата.",
      // "A caption displayed on a navigation button in the progress bar or table of contents (TOC). If you leave this field empty, the navigation button will use the page title or page name. To enable the progress bar or TOC, go to \"Survey\" → \"Navigation\"."
      navigationTitle: "Надпис, показан на бутон за навигация в лентата за напредъка или съдържанието (TOC). Ако оставите това поле празно, бутонът за навигация ще използва заглавието на страницата или името на страницата. За да активирате лентата за напредъка или съдържанието, отидете на \"Проучване\" → \"Навигация\".",
      // "A time interval in seconds after which the survey auto-advances to the next page. Hides the \"Previous\" navigation button. When set to 0, counts the time spent on the current page."
      timeLimit: "Интервал от време в секунди, след който проучването автоматично преминава към следващата страница.",
      // "Use the magic wand icon to set a conditional rule that determines page visibility."
      visibleIf: "Използвайте иконата на магическа пръчка, за да зададете условно правило, което определя видимостта на страницата.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the page."
      enableIf: "Използвайте иконата на магическа пръчка, за да зададете условно правило, което забранява режима само за четене за страницата.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "Използвайте иконата на магическа пръчка, за да зададете условно правило, което не позволява подаване на проучване, освен ако поне един вложен въпрос няма отговор.",
      // "Applies to all questions within this page. When set to \"Hidden\", it also hides question descriptions. If you want to override this setting, define title alignment rules for individual questions or panels. The \"Inherit\" option applies the survey-level setting (\"Top\" by default)."
      questionTitleLocation: "Отнася се за всички въпроси в тази страница. Ако искате да замените тази настройка, определете правила за подравняване на заглавията за отделни въпроси или панели. Опцията \"Наследяване\" прилага настройката за ниво проучване (\"Top\" по подразбиране).",
      // [Auto-translated] "Sets consistent width for question titles when they are aligned to the left of their question boxes. Accepts CSS values (px, %, in, pt, etc.)."
      questionTitleWidth: "Задава еднаква ширина за заглавията на въпросите, когато те са подравнени отляво на техните полета за въпроси. Приема CSS стойности (px, %, in, pt и т.н.).",
      // "Sets the location of an error message in relation to the question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box. The \"Inherit\" option applies the survey-level setting (\"Top\" by default)."
      questionErrorLocation: "Задава местоположението на съобщение за грешка във връзка с въпроса с невалиден вход. Изберете между: \"Top\" - в горната част на полето за въпроси се поставя текст за грешка; \"Отдолу\" - в долната част на полето за въпроси се поставя текст за грешка. Опцията \"Наследяване\" прилага настройката за ниво проучване (\"Top\" по подразбиране).",
      // "Keeps the original order of questions or randomizes them. The \"Inherit\" option applies the survey-level setting (\"Original\" by default). The effect of this setting is only visible in the Preview tab."
      questionOrder: "Запазва първоначалния ред на въпросите или ги рандомизира. Опцията \"Наследяване\" прилага настройката на ниво проучване (\"Оригинал\" по подразбиране). Ефектът от тази настройка се вижда само в раздела Визуализация .",
      // "Sets the visibility of navigation buttons on the page. The \"Inherit\" option applies the survey-level setting, which defaults to \"Visible\"."
      showNavigationButtons: "Задава видимостта на бутоните за навигация на страницата. Опцията \"Наследяване\" прилага настройката на ниво проучване, която по подразбиране е \"Видима\".",
      // [Auto-translated] "This table lets you configure each grid column on the page. It automatically sets the width percentage for each column based on the maximum number of elements in a row. To customize the grid layout, manually adjust these values and define the title width for all questions in each column."
      gridLayoutColumns: "Тази таблица ви позволява да конфигурирате всяка колона на мрежата на страницата. Той автоматично задава процента на ширината за всяка колона въз основа на максималния брой елементи в реда. За да персонализирате оформлението на мрежата, ръчно коригирайте тези стойности и определете ширината на заглавието за всички въпроси във всяка колона.",
      // [Auto-translated] "Specifies how questions on this page appear when they are read-only. \"Read-Only\" displays the questions with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the survey (\"Read-Only\" by default)."
      readOnlyMode: "Уточнява как изглеждат въпросите на тази страница, когато са само за четене. \"Само за четене\" показва въпросите с обичайните им входни контроли, но са изключени за редактиране. \"Преглед\" показва отговорите като текст или други неинтерактивни елементи. \"Наследяване\" използва режима, зададен за анкетата (\"Само за четене\" по подразбиране)."
    },
    // [Auto-translated] "Sets the location of a timer on a page."
    timerLocation: "Задава местоположението на таймер на страница.",
    // "Choose from: \"Locked\" - users cannot expand or collapse entries; \"Collapse all\" - all entries start in a collapsed state; \"Expand all\" - all entries start in an expanded state; \"First expanded\" - only the first entry is initially expanded. Applies if \"Entry display mode\" is set to \"List\" and the \"Entry title pattern\" property is specified."
    panelsState: "Изберете от: \"Заключени\" - потребителите не могат да разширяват или свиват панели; \"Свиване на всички\" - всички панели започват в срутено състояние; \"Разширяване на всички\" - всички панели започват в разширено състояние; \"Първо разширен\" - само първият панел първоначално се разширява.",
    // [Auto-translated] "Enter a shared property name within the array of objects that contains the image or video file URLs you want to display in the choice list."
    imageLinkName: "Въведете име на споделено свойство в масива от обекти, съдържащ URL адресите на изображения или видеофайлове, които искате да покажете в списъка за избор.",
    // "The left value serves as an item ID used in conditional rules, the right value is displayed to respondents."
    choices: "Лявата стойност служи като ИД на артикул, използван в условни правила, дясната стойност се показва на респондентите.",
    // [Auto-translated] "Type a user-friendly title to display."
    title: "Въведете удобно за потребителя заглавие за показване.",
    // [Auto-translated] "Ensures that users won't complete the survey until files are uploaded."
    waitForUpload: "Гарантира, че потребителите няма да завършат проучването, докато не бъдат качени файлове.",
    // [Auto-translated] "Accepts CSS values (px, %, in, pt, etc.)."
    minWidth: "Приема CSS стойности (px, %, in, pt и т.н.).",
    // [Auto-translated] "Accepts CSS values (px, %, in, pt, etc.)."
    maxWidth: "Приема CSS стойности (px, %, in, pt и т.н.).",
    // "Accepts CSS values (px, %, in, pt, etc.)."
    width: "Приема CSS стойности (px, %, in, pt и т.н.).",
    // "A join identifier is a custom key that you can assign to several questions to link them together and sync their values. These values will be merged into a single array or object and stored in survey results using the key as the property name."
    valueName: "Ако не зададете това свойство, отговорът ще бъде съхранен в поле, указано от свойството Name.",
    // [Auto-translated] "A value displayed in HTML questions and in the dynamic titles and descriptions of survey elements when the question value is empty."
    defaultDisplayValue: "Стойност, показвана в HTML въпроси и в динамичните заглавия и описания на елементите на проучването, когато стойността на въпроса е празна.",
    // [Auto-translated] "In single- and multiple-selection question types, each choice option has an ID and display value. When selected, this setting shows a display value instead of an ID value in HTML questions and dynamic titles and descriptions of survey elements."
    useDisplayValuesInDynamicTexts: "При типовете въпроси с единичен и множествен избор всяка опция за избор има ИД и стойност на показване. Когато е избрана, тази настройка показва показвана стойност вместо стойност на ИД в HTML въпроси и динамични заглавия и описания на елементи от проучване.",
    // "Choose whether or not to clear question values hidden by conditional logic and when to do it. The \"Inherit\" option applies the survey-level setting (\"Upon survey completion\" by default)."
    clearIfInvisible: "Изберете дали да изчистите стойностите на въпросите, скрити от условната логика, и кога да го направите. Опцията \"Наследяване\" прилага настройката на ниво проучване (\"При завършване на проучването\" по подразбиране).",
    // "Choose from: \"All\" - copies all choice options from the selected question; \"Selected\" - dynamically copies only selected choice options; \"Unselected\" - dynamically copies only unselected choice options. The \"None\" and \"Other\" options are copied by default if enabled in the source question."
    choicesFromQuestionMode: "Изберете от: \"Всички\" - копира всички опции за избор от избрания въпрос; \"Избрано\" - динамично копира само избраните опции за избор; \"Неизбрани\" - динамично копира само неизбрани опции за избор. Опциите \"Няма\" и \"Други\" се копират по подразбиране, ако са разрешени във въпроса източник.",
    // [Auto-translated] "In single- and multiple-selection question types, each choice option has an ID and display value. This setting specifies which matrix column or panel question should provide the IDs."
    choiceValuesFromQuestion: "При типовете въпроси с един и множествен избор всяка опция за избор има идентификатор и стойност на показване. Тази настройка определя коя матрична колона или въпрос от панела трябва да предостави идентификаторите.",
    // [Auto-translated] "In single- and multiple-selection question types, each choice option has an ID and display value. This setting specifies which matrix column or panel question should provide the display texts."
    choiceTextsFromQuestion: "При типовете въпроси с един и множествен избор всяка опция за избор има идентификатор и стойност на показване. Тази настройка указва коя матрична колона или въпрос от панела трябва да предоставя текстовете на дисплея.",
    // [Auto-translated] "Select to let respondents add their own choices if the desired option isn't available in the dropdown. Custom choices will only be stored temporarily for the duration of the current browser session."
    allowCustomChoices: "Изберете, за да позволите на респондентите да добавят свои собствени избори, ако желаната опция не е налична в падащото меню. Персонализираните избори ще се съхраняват само временно за продължителността на текущата сесия на браузъра.",
    // [Auto-translated] "When selected, users can include additional input in a separate comment box."
    showOtherItem: "Когато е избрано, потребителите могат да включат допълнително въвеждане в отделно поле за коментари.",
    // "Displays each special choice option (\"None\", \"Other\", \"Select All\") on a new line, even when using a multiple-column layout."
    separateSpecialChoices: "Показва всяка специална опция за избор (\"Няма\", \"Други\", \"Избери всички\") на нов ред, дори когато се използва оформление с няколко колони.",
    // [Auto-translated] "Specify the location within the service dataset where the target array of objects is located. Leave empty if the URL already points to the array."
    path: "Задайте местоположението в набора от данни на услугата, където се намира целевият масив от обекти. Оставете празно, ако URL адресът вече сочи към масива.",
    choicesbyurl: {
      // "Enter a uniform property name within the array of objects whose value will be stored as a response in survey results."
      valueName: " "
    },
    // [Auto-translated] "Enter a uniform property name within the array of objects that contains the values you want to display in the choice list."
    titleName: "Въведете единно име на свойство в масива от обекти, съдържащ стойностите, които искате да покажете в списъка за избор.",
    // [Auto-translated] "Select to allow the service to return an empty response or array."
    allowEmptyResponse: "Изберете, за да позволите на услугата да върне празен отговор или масив.",
    // [Auto-translated] "Use the magic wand icon to set a conditional rule that determines the visibility of all choice options."
    choicesVisibleIf: "Използвайте иконата на магическа пръчка, за да зададете условно правило, което определя видимостта на всички опции за избор.",
    // [Auto-translated] "The left value serves as an item ID used in conditional rules, the right value is displayed to respondents."
    rateValues: "Лявата стойност служи като ИД на артикул, използван в условни правила, дясната стойност се показва на респондентите.",
    rating: {
      // "\"Auto\" selects between the \"Buttons\" and \"Dropdown\" modes based on the available width. When the width is insufficient to display buttons, the question displays a dropdown."
      displayMode: "\"Автоматично\" избира между режимите \"Бутони\" и \"Падащо меню\" въз основа на наличната ширина. Когато ширината е недостатъчна за показване на бутони, въпросът показва падащо меню."
    },
    // [Auto-translated] "Allows you to connect questions that produce results in different formats. When such questions are linked together using a join identifier, this shared property stores selected question values."
    valuePropertyName: "Позволява ви да свързвате въпроси, които дават резултати в различни формати. Когато такива въпроси са свързани помежду си с помощта на идентификатор на съединение, това споделено свойство съхранява избраните стойности на въпроси.",
    // [Auto-translated] "Select if you want to update the drop-down menu contents to match the search query that a user is typing in the input field."
    searchEnabled: "Изберете дали искате да актуализирате съдържанието на падащото меню, за да съответства на заявката за търсене, която потребителят въвежда в полето за въвеждане.",
    // [Auto-translated] "A value to save in survey results when respondents give a positive answer."
    valueTrue: "Стойност, която трябва да се спести в резултатите от проучването, когато респондентите дадат положителен отговор.",
    // [Auto-translated] "A value to save in survey results when respondents give a negative answer."
    valueFalse: "Стойност, която трябва да се спести в резултатите от проучването, когато респондентите дадат отрицателен отговор.",
    // [Auto-translated] "It's not recommended that you disable this option as it overrides the Preview image and makes it hard for a user to understand whether the files have been uploaded."
    showPreview: "Не се препоръчва да деактивирате тази опция, тъй като тя игнорира изображението за визуализация и затруднява потребителя да разбере дали файловете са качени.",
    // [Auto-translated] "Adds a dropdown to each ranked choice to set its position without dragging."
    rankDropdownEnabled: "Добавя падащо меню към всеки рангиран избор, за да зададете позицията му без плъзгане.",
    // [Auto-translated] "Enable to rank only selected choices. Users will drag selected items from the choice list to order them within the ranking area."
    selectToRankEnabled: "Разреши да се класират само избраните възможности за избор. Потребителите ще плъзгат избраните елементи от списъка за избор, за да ги подредят в областта за класиране.",
    // [Auto-translated] "Enter a list of choices that will be suggested to the respondent during input."
    dataList: "Въведете списък с възможности за избор, които ще бъдат предложени на респондента по време на въвеждането.",
    // [Auto-translated] "The setting only resizes the input fields and doesn't affect the width of the question box."
    inputSize: "Настройката само преоразмерява входните полета и не влияе на ширината на полето за въпроси.",
    // [Auto-translated] "Sets consistent width for all item labels. Accepts CSS values (px, %, in, pt, etc.)."
    itemTitleWidth: "Задава постоянна ширина за всички етикети на елементите. Приема CSS стойности (px, %, in, pt и т.н.).",
    // "Select how to align input value within the field. The default setting \"Auto\" aligns the input value to the right if currency or numeric masking is applied and to the left if not."
    inputTextAlignment: "Изберете как да подравните входната стойност в полето. Настройката по подразбиране \"Автоматично\" подравнява входната стойност надясно, ако е приложено валутно или цифрово маскиране, и наляво, ако не.",
    // [Auto-translated] "Serves as a substitute when the image cannot be displayed on a user's device and for accessibility purposes."
    altText: "Служи като заместител, когато изображението не може да бъде показано на устройството на потребителя и за целите на достъпността.",
    // "Defines the color of the selected emoji when the Rating icon type is set to \"Smileys\". Choose between: \"Default\" - the selected emoji appears in default survey color; \"Scale\" - the selected emoji inherits color from the rating scale."
    rateColorMode: "Определя цвета на избрания емотикон, когато типът на иконата за оценка е зададен на \"Усмивки\". Изберете между: \"По подразбиране\" - избраният емотикон се появява в цвета на проучването по подразбиране; \"Скала\" - избраният емотикон наследява цвят от рейтинговата скала.",
    expression: {
      // "An expression ID that is not visible to respondents."
      name: "ИД на израз, който не е видим за респондентите.",
      // "Type an expression subtitle."
      description: "Въведете подзаглавие на израз.",
      // "An expression can include basic calculations (`{q1_id} + {q2_id}`), conditions (`{age} > 60`), and functions ('iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc.)."
      expression: "Изразът може да включва основни изчисления ('{q1_id} + {q2_id}'), условия ('{age} > 60') и функции ('iif()', 'today()', 'age()', 'min()', 'max()', 'avg()' и т.н.)."
    },
    // "Select to store the \"Other\" option value as a separate property in survey results."
    storeOthersAsComment: "Изберете, за да съхраните стойността на опцията \"Други\" като отделно свойство в резултатите от проучването.",
    // "Use {0} as a placeholder for the actual value."
    format: "Използвай {0} като контейнер за действителната стойност.",
    // [Auto-translated] "Select \"Custom\" to add your own file extensions on top of the predefined categories."
    acceptedCategories: "Изберете \"Custom\", за да добавите свои разширения върху предварително зададени категории.",
    // [Auto-translated] "Enter file extensions separated by commas (e.g., .csv, .xml)."
    acceptedTypes: "Въвеждаме разширения на файловете, разделени със запетаи (например .csv, .xml).",
    // "Arranges choice options in a multi-column layout. When set to 0, the options are displayed in a single line. Applies only to columns with \"Cell input type\" set to Radio Button Group or Checkboxes."
    columnColCount: "Приложимо само за типове клетки Radiogroup и Checkbox.",
    // "Select the data type that the user's browser can retrieve. This data is sourced either from past values entered by the user or from pre-configured values if any have been saved by the user for autocompletion."
    autocomplete: "Направи справка с [autocomplete](https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/autocomplete) за повече информация.",
    // "Applies when \"File source type\" is \"Local file\" or when camera is unavailable"
    filePlaceholder: "Прилага се, когато \"Тип източник\" е \"Локални файлове\" или когато камерата не е налична",
    // "Applies when \"File source type\" is \"Camera\"."
    photoPlaceholder: "Прилага се, когато \"Тип източник\" е \"Камера\".",
    // "Applies when \"File source type\" is \"Local file or camera\"."
    fileOrPhotoPlaceholder: "Прилага се, когато \"Тип източник\" е \"Локални файлове или камера\".",
    // "Arranges choice options in a multi-column layout. When set to 0, the options are displayed in a single line."
    colCount: "Подрежда опциите за избор в оформление с няколко колони. Когато е зададено на 0, опциите се показват на един ред.",
    multipletext: {
      // [Auto-translated] "Arranges text boxes in a multi-column layout."
      colCount: "Подрежда текстовите полета в оформление с няколко колони."
    },
    masksettings: {
      // "Select if you want to store the question value with an applied mask in survey results."
      saveMaskedValue: "Изберете дали искате да съхраните стойността на въпроса с приложена маска в резултатите от проучването."
    },
    regionalformat: {
      // [Auto-translated] "A region whose formats apply to date-time, numeric, and currency input masks. If not specified, the survey language is used."
      locale: "Регион, чиито формати се прилагат за дата-време, числови и валутни входни маски. Ако не е посочено, се използва езикът на анкетата.",
      // [Auto-translated] "Overrides the region's date format used in input masks. The pattern can contain separator characters and the following placeholders:<br>`m` - Month number.<br>`mm` - Month number, with a leading zero for single-digit values.<br>`d` - Day of the month.<br>`dd` - Day of the month, with a leading zero for single-digit values.<br>`yy` - The last two digits of the year.<br>`yyyy` - Four-digit year."
      datePattern: "Замества формата на дата на региона, използван в входните маски. Моделът може да съдържа разделящи символи и следните заместители: <br>'m' - Номер на месеца.<br> 'mm' - Номер на месеца, с водеща нула за едноцифрени стойности. <br>'d' - Ден от месеца. <br>'dd' - Ден от месеца, с водеща нула за едноцифрени стойности. <br>'yy' - Последните две цифри от годината. <br>'yyyy' - Четирицифрена година.",
      // [Auto-translated] "Overrides the region's time format used in input masks. The pattern can contain separator characters and the following placeholders:<br>`H` - Hours in 24-hour format.<br>`HH` - Hours in 24-hour format, with a leading zero for single-digit values.<br>`h` - Hours in 12-hour format.<br>`hh` - Hours in 12-hour format, with a leading zero for single-digit values.<br>`MM` - Minutes.<br>`ss` - Seconds.<br>`TT` - 12-hour clock period in uppercase (AM/PM).<br>`tt` - 12-hour clock period in lowercase (am/pm)."
      timePattern: "Замества времевия формат на региона, използван в входните маски. Моделът може да съдържа разделящи символи и следните заместители: <br>'H' - Часове в 24-часов формат.<br> 'HH' - Часове в 24-часов формат, с водеща нула за едноцифрени стойности. <br>'h' - Часове в 12-часов формат. <br>'hh' - Часове в 12-часов формат, с водеща нула за едноцифрени стойности. <br>'MM' - Минути. <br>'ss' - Секунди. <br>'TT' - 12-часов часов период с главна буква (AM/PM). <br>'tt' - 12-часов часов период с малки букви (am/pm).",
      // [Auto-translated] "Overrides the symbol the region uses to separate the fractional part from the integer part of a displayed number in input masks."
      decimalSeparator: "Презаписва символа, който регионът използва, за да отдели дробната част от цяло число на показано число в входните маски.",
      // [Auto-translated] "Overrides the symbol the region uses to separate the digits of a large number into groups of three in input masks."
      thousandsSeparator: "Презаписва символа, който регионът използва, за да раздели цифрите на голям брой на групи по три в входните маски.",
      // [Auto-translated] "Overrides the region's currency symbol or code used in input masks."
      currencySymbol: "Презаписва паричния символ или код на региона, използван в входните маски.",
      // [Auto-translated] "Overrides the region's currency pattern used in input masks. The pattern can contain the following placeholders:<br>`@` - Currency symbol or code.<br>`#` - Number.<br>`-` - Position of the minus sign in negative values (if omitted, the minus sign is placed at the beginning)."
      currencyPattern: "Презаписва валутния модел на региона, използван в входните маски. Моделът може да съдържа следните заместители: <br>'@' - Символ или код на валутата.<br> '#' - Число. <br>'-' - Позиция на минус в отрицателни стойности (ако се пропусне, минусът се поставя в началото)."
    },
    patternmask: {
      // "The pattern can contain string literals and the following placeholders: `9` - for a digit; `a` - for an upper- or lower-case letter; `#` - for a digit or an upper- or lower-case letter. Use backslash `\\` to escape a character."
      pattern: "Шаблонът може да съдържа низови литерали и следните контейнери: '9' - за цифра; \"а\" - за главна или малка буква; \"#\" - за цифра или главна или малка буква. Използвайте обратно наклонена черта \"\\\", за да избягате от знак."
    },
    datetimemask: {
      // "The pattern can contain separator characters and the following placeholders:<br>`m` - Month number.<br>`mm` - Month number, with leading zero for single-digit values.<br>`d` - Day of the month.<br>`dd` - Day of the month, with leading zero for single-digit values.<br>`yy` - The last two digits of the year.<br>`yyyy` - Four-digit year.<br>`H` - Hours in 24-hour format.<br>`HH` - Hours in 24-hour format, with leading zero for single-digit values.<br>`h` - Hours in 12-hour format.<br>`hh` - Hours in 12-hour format, with leading zero for single-digit values.<br>`MM` - Minutes.<br>`ss` - Seconds.<br>`TT` - 12-hour clock period in upper case (AM/PM).<br>`tt` - 12-hour clock period in lower case (am/pm)."
      pattern: "Шаблонът може да съдържа разделителни знаци и следните контейнери:<br>'m' - Номер на месец.<br>'mm' - Число на месеца, с водеща нула за едноцифрени стойности. <br>\"d\" - Ден от месеца. <br>'dd' - Ден от месеца, с водеща нула за едноцифрени стойности. <br>'yy' - Последните две цифри на годината. <br>'гггг' - Четирицифрена година. <br>'H' - Часове в 24-часов формат. <br>'HH' - Часове в 24-часов формат, с водеща нула за едноцифрени стойности. <br>'h' - Часове в 12-часов формат. <br>'hh' - Часове в 12-часов формат, с водеща нула за едноцифрени стойности. <br>'ММ' - Минути. <br>'ss' - секунди. <br>\"TT\" - 12-часов период на часовника с главни букви (AM/PM). <br>'tt' - 12-часов период на часовника с малки букви (am/pm)."
    },
    numericmask: {
      // "A symbol used to separate the fractional part from the integer part of a displayed number."
      decimalSeparator: "Символ, използван за отделяне на дробната част от целочислената част на показваното число.",
      // "A symbol used to separate the digits of a large number into groups of three."
      thousandsSeparator: "Символ, използван за разделяне на цифрите на голямо число в групи от по три.",
      // "Limits how many digits to retain after the decimal point for a displayed number."
      precision: "Ограничава колко цифри да се запазят след десетичната запетая за показваното число.",
      // [Auto-translated] "Displays trailing zeros in the fractional part up to the specified precision. For example, with a precision of 2, an input value of 1.2 is displayed as 1.20."
      showTrailingZeros: "Показва следващи нули в дробната част до зададената прецизност. Например, с точност 2, входна стойност 1.2 се показва като 1.20."
    },
    currencymask: {
      // [Auto-translated] "A currency symbol or code displayed with the value. The region's symbol is used by default. Clear this property to display no symbol."
      currencySymbol: "Символ или код на валута, показван със стойността. Символът на региона се използва по подразбиране. Изчистете това свойство, за да не се показва символ.",
      // [Auto-translated] "Specifies the positions of the number, currency symbol, and minus sign. The pattern can contain the following placeholders:<br>`@` - Currency symbol or code.<br>`#` - Number.<br>`-` - Position of the minus sign in negative values (if omitted, the minus sign is placed at the beginning)."
      currencyPattern: "Определя позициите на числото, валутния символ и минуса. Моделът може да съдържа следните запълващи: <br>'@' - Символ или код на валутата.<br> '#' - Число. <br>'-' - Позиция на минус в отрицателни стойности (ако се пропусне, минусът се поставя в началото)."
    },
    theme: {
      // "This setting applies only to questions outside of a panel."
      isPanelless: "Тази настройка се прилага само за въпроси извън панела.",
      // "Sets a supplementary color that highlights key survey elements."
      primaryColor: "Задава допълнителен цвят, който подчертава ключови елементи на проучването.",
      // "Adjusts the transparency of panels and question boxes relative to the survey background."
      panelBackgroundTransparency: "Регулира прозрачността на панелите и полетата за въпроси спрямо фона на проучването.",
      // "Adjusts the transparency of input elements relative to the survey background."
      questionBackgroundTransparency: "Регулира прозрачността на входните елементи спрямо фона на проучването.",
      // "Sets the corner radius for all rectangular elements. Enable the Advanced Mode if you want to set individual corner radius values for input elements or panels and question boxes."
      cornerRadius: "Задава ъгловия радиус за всички правоъгълни елементи. Разрешете разширения режим, ако искате да зададете индивидуални стойности на радиуса на ъгъла за входни елементи или панели и полета за въпроси.",
      // [Auto-translated] "Sets the main background color of the survey."
      "--sjs2-color-utility-surface-survey": "Определя основния фонов цвят на проучването."
    },
    header: {
      // "The \"Same as container\" option auto-adjusts the header content area width to fit into the HTML element the survey is placed in."
      inheritWidthFrom: "Опцията \"Същото като контейнера\" автоматично регулира ширината на областта на съдържанието на заглавката, за да се побере в HTML елемента, в който е поставена анкетата.",
      // [Auto-translated] "The width of the header area that contains the survey title and description, measured in pixels."
      textAreaWidth: "Ширината на областта на заглавката, която съдържа заглавието и описанието на проучването, измерена в пиксели.",
      // [Auto-translated] "When enabled, the top of the survey overlays the bottom of the header."
      overlapEnabled: "Когато е разрешено, горната част на проучването се наслагва върху долната част на заглавката.",
      // [Auto-translated] "When set to 0, the height is calculated automatically to accommodate the header's content."
      mobileHeight: "Когато е зададена на 0, височината се изчислява автоматично, за да побере съдържанието на заглавката."
    },
    // "The \"Same as container\" option auto-adjusts the progress bar area width to fit into the HTML element the survey is placed in."
    progressBarInheritWidthFrom: "Опцията \"Същото като контейнер\" автоматично регулира ширината на областта на лентата за напредъка, за да се побере в HTML елемента, в който е поставена анкетата.",
    // "Used when the 'Survey layout' is set to 'Single input field per page'. In this layout, the matrix is split so that each input field appears on a separate page. Use the {rowIndex} placeholder to insert auto numbering, {rowTitle} or {rowName} to reference the row's title or ID, and {row.columnid} to include the value of a specific matrix column."
    singleInputTitleTemplate: "Използва се, когато \"Оформление на проучването\" е зададено на \"Едно поле за въвеждане на страница\". В това оформление матрицата е разделена така, че всяко поле за въвеждане да се показва на отделна страница. Използвайте контейнера {rowIndex}, за да вмъкнете автоматично номериране, {rowTitle} или {rowName}, за да препратите към заглавието или ИД на реда, и {row.columnid}, за да включите стойността на конкретна колона на матрицата."
  },
  // Properties
  p: {
    title: {
      // "title"
      name: "заглавие",
      // "Leave it empty, if it is the same as 'Name'"
      title: "Остави го празно, ако е същото като 'Name'"
    },
    // "Allow multiple selection"
    multiSelect: "Разрешаване многократен избор",
    // "Show image and video captions"
    showLabel: "Показване на надписи на изображения",
    // "Swap the order of Yes and No"
    swapOrder: "Разменете реда на \"Да\" и \"Не\"",
    // "Value"
    value: "Стойност",
    // "Tab alignment"
    tabAlign: "Подравняване на раздели",
    // [Auto-translated] "File source type"
    sourceType: "Тип източник на файлове",
    // [Auto-translated] "Default camera"
    cameraFacingMode: "Стандартна камера",
    // [Auto-translated] "Fit to container"
    fitToContainer: "Побиране в контейнера",
    // [Auto-translated] "Set value expression"
    setValueExpression: "Задаване на израз за стойност",
    // "Description"
    description: "Описание", // Auto-generated string
    // "Logo fit"
    logoFit: "Подходящо за лого",
    // "Pages"
    pages: "Страници", // Auto-generated string
    // "Questions"
    questions: "Въпроси", // Auto-generated string
    // "Triggers"
    triggers: "Тригери",
    // "Custom variables"
    calculatedValues: "Изчислени стойности",
    // "Survey id"
    surveyId: "Идентификационен номер на анкетата", // Auto-generated string
    // "Survey post id"
    surveyPostId: "Идентификационен номер на публикацията в проучването", // Auto-generated string
    // "Survey show data saving"
    surveyShowDataSaving: "Проучването показва спестяване на данни.", // Auto-generated string
    // "Question description alignment"
    questionDescriptionLocation: "Местоположение на описанието на въпроса",
    // "Progress bar type"
    progressBarType: "Тип лента за напредък", // Auto-generated string
    // "Show table of contents (TOC)"
    showTOC: "Показване на съдържание",
    // "TOC alignment"
    tocLocation: "Местоположение на съдържанието",
    // "Question title pattern"
    questionTitlePattern: "Шаблон на заглавието на въпроса", // Auto-generated string
    // "Survey width mode"
    widthMode: "Режим на широчина",
    // "Show brand info"
    showBrandInfo: "Показване на информация за марката (бранда)", // Auto-generated string
    // "Use display values in dynamic texts"
    useDisplayValuesInDynamicTexts: "Стойности за показване на динамични текстове",
    // "Visible if"
    visibleIf: "Видим, ако", // Auto-generated string
    // "Default value expression"
    defaultValueExpression: "Стойност по подразбиране на израза",
    // "Required if"
    requiredIf: "Задължителен, ако", // Auto-generated string
    // [Auto-translated] "Reset value if"
    resetValueIf: "Нулиране на стойността, ако",
    // [Auto-translated] "Set value if"
    setValueIf: "Задайте стойност, ако",
    // "Validation rules"
    validators: "Валидатори",
    // "Bindings"
    bindings: "Обвързване", // Auto-generated string
    // "Render as"
    renderAs: "Представяне като", // Auto-generated string
    // "Attach original items"
    attachData: "Прикрепяне на оригиналните елементи", // Auto-generated string
    // "Choices"
    choices: "Избори",
    // "Choices by url"
    choicesByUrl: "Избори като url", // Auto-generated string
    // "Currency"
    currency: "Валута", // Auto-generated string
    // "Cell hint"
    cellHint: "Подсказка за клетка", // Auto-generated string
    // "Total maximum fraction digits"
    totalMaximumFractionDigits: "Общо максимални дробни цифри", // Auto-generated string
    // "Total minimum fraction digits"
    totalMinimumFractionDigits: "Общо минимални дробни цифри", // Auto-generated string
    // "Columns"
    columns: "Колони", // Auto-generated string
    // "Detail elements"
    detailElements: "Детайлни елементи", // Auto-generated string
    // "Allow adaptive actions"
    allowAdaptiveActions: "Позволи адаптивни действия", // Auto-generated string
    // "Default row value"
    defaultRowValue: "Стойност на реда по подразбиране", // Auto-generated string
    // [Auto-translated] "Auto-expand new row details"
    detailPanelShowOnAdding: "Автоматично разгъване на подробности за нов ред",
    // "Choices lazy load enabled"
    choicesLazyLoadEnabled: "Отложеното зареждане на избора е активирано.", // Auto-generated string
    // "Choices lazy load page size"
    choicesLazyLoadPageSize: "Избор на размер на страницата за отложено зареждане", // Auto-generated string
    // "Input field component"
    inputFieldComponent: "Компонент на полето за въвеждане", // Auto-generated string
    // "Item component"
    itemComponent: "Компонент на елемента", // Auto-generated string
    // "Min"
    min: "Минимум", // Auto-generated string
    // "Max"
    max: "Максимум", // Auto-generated string
    // "Min value expression"
    minValueExpression: "Минимална стойност на израза", // Auto-generated string
    // "Max value expression"
    maxValueExpression: "Максимална стойност на израза", // Auto-generated string
    // "Step"
    step: "Стъпка", // Auto-generated string
    // "Items for auto-suggest"
    dataList: "Списък с данни",
    // "Input field width (in characters)"
    inputSize: "Размер на елемента",
    // [Auto-translated] "Item label width"
    itemTitleWidth: "Ширина на етикета на артикула",
    // [Auto-translated] "Input value alignment"
    inputTextAlignment: "Подравняване на входните стойности",
    // "Elements"
    elements: "Елементи", // Auto-generated string
    // "Content"
    content: "Съдържание", // Auto-generated string
    // "Navigation title"
    navigationTitle: "Навигационно заглавие", // Auto-generated string
    // "Navigation description"
    navigationDescription: "Описание на навигацията", // Auto-generated string
    // "Long tap"
    longTap: "Дълго докосване", // Auto-generated string
    // "Expand input field dynamically"
    autoGrow: "Автоматичен растеж",
    // "Enable resize handle"
    allowResize: "Разреши преоразмеряване.",
    // "Accept carriage return"
    acceptCarriageReturn: "Приеми връщане на каретка.", // Auto-generated string
    // "Display mode"
    displayMode: "Режим на показване",
    // "Rate type"
    rateType: "Тип на оценката", // Auto-generated string
    // "Label"
    label: "Етикет", // Auto-generated string
    // "Content mode"
    contentMode: "Съдържателен режим",
    // "Image and thumbnail fit"
    imageFit: "Напасване на изображението",
    // "Alt text"
    altText: "Алтернативен текст",
    // "Height"
    height: "Височина", // Auto-generated string
    // [Auto-translated] "Height on smartphones"
    mobileHeight: "Височина на смартфони",
    // "Pen color"
    penColor: "Цвят на писалката", // Auto-generated string
    // "Background color"
    backgroundColor: "Цвят на фона",
    // "Template elements"
    templateElements: "Елементи на шаблона", // Auto-generated string
    // "Operator"
    operator: "Оператор", // Auto-generated string
    // "Is variable"
    isVariable: "Променлива", // Auto-generated string
    // "Run expression"
    runExpression: "Стартиване на израза", // Auto-generated string
    // "Show caption"
    showCaption: "Показване на надпис", // Auto-generated string
    // "Icon name"
    iconName: "Име на икона", // Auto-generated string
    // "Icon size"
    iconSize: "Размер на иконата", // Auto-generated string
    // [Auto-translated] "Precision"
    precision: "Точност", // Auto-generated string
    // [Auto-translated] "Matrix drag handle area"
    matrixDragHandleArea: "Област на манипулатора за плъзгане на матрицата", // Auto-generated string
    // [Auto-translated] "Background image"
    backgroundImage: "Фоново изображение",
    // [Auto-translated] "Background image fit"
    backgroundImageFit: "Побиране на фоново изображение", // Auto-generated string
    // [Auto-translated] "Background image attachment"
    backgroundImageAttachment: "Прикачен файл с фоново изображение", // Auto-generated string
    // [Auto-translated] "Background opacity"
    backgroundOpacity: "Непрозрачност на фона", // Auto-generated string
    // [Auto-translated] "Enable rank dropdown"
    rankDropdownEnabled: "Активиране на падащото меню за ранг",
    // [Auto-translated] "Allow selective ranking"
    selectToRankEnabled: "Позволете селективно класиране",
    // [Auto-translated] "Ranking area alignment"
    selectToRankAreasLayout: "Подравняване на площта за класиране",
    // [Auto-translated] "Text to show if all options are selected"
    selectToRankEmptyRankedAreaText: "Текст, който да се показва, ако са избрани всички опции",
    // [Auto-translated] "Placeholder text for the ranking area"
    selectToRankEmptyUnrankedAreaText: "Текст в контейнер за областта за класиране",
    // [Auto-translated] "Allow camera access"
    allowCameraAccess: "Разреши достъп до камерата", // Auto-generated string
    // [Auto-translated] "Rating icon color mode"
    scaleColorMode: "Цветови режим на иконата за оценка",
    // [Auto-translated] "Smileys color scheme"
    rateColorMode: "Цветова схема на усмивки",
    // [Auto-translated] "Copy display value"
    copyDisplayValue: "Копиране на показваната стойност", // Auto-generated string
    // [Auto-translated] "Column span"
    effectiveColSpan: "Обхват на колоната",
    // [Auto-translated] "Progress bar area width"
    progressBarInheritWidthFrom: "Ширина на областта на лентата за напредък",
    // [Auto-translated] "Theme name"
    themeName: "Име на темата"
  },
  theme: {
    // "Advanced mode"
    advancedMode: "Разширен режим",
    // "Page"
    pageTitle: "Шрифт на заглавието на страницата",
    // "Question box"
    questionTitle: "Шрифт на заглавието на въпроса",
    // "Input element"
    editorPanel: "Редактор",
    // [Auto-translated] "Lines"
    lines: "Линии",
    // "Default"
    primaryDefaultColor: "По подразбиране",
    // "Hover"
    primaryDarkColor: "Върху",
    // "Selected"
    primaryLightColor: "Селектиран",
    // "Corner radius"
    cornerRadius: "Радиус на ъгъла",
    // "Default background"
    backcolor: "Фон по подразбиране",
    // "Hover background"
    hovercolor: "Фон под курсора на мишката",
    // [Auto-translated] "Font color"
    fontColor: "Цвят на шрифта",
    // [Auto-translated] "Background color"
    backgroundColor: "Цвят на фона",
    // "Default color"
    primaryForecolor: "Цвят по подразбиране",
    // "Disabled color"
    primaryForecolorLight: "Деактивиран цвят",
    // "Darker"
    borderDefault: "Преобладаващ",
    // "Lighter"
    borderLight: "Незначителен",
    // [Auto-translated] "Font family"
    fontFamily: "Семейство шрифтове",
    // [Auto-translated] "Regular"
    fontWeightRegular: "Редовни",
    // [Auto-translated] "Heavy"
    fontWeightHeavy: "Тежък",
    // [Auto-translated] "Semi-bold"
    fontWeightSemiBold: "Полу-полу-получер",
    // [Auto-translated] "Bold"
    fontWeightBold: "Безочлив",
    // [Auto-translated] "Color"
    color: "Цвят",
    // [Auto-translated] "Placeholder color"
    placeholderColor: "Цвят на контейнера",
    // [Auto-translated] "Size"
    size: "Големина",
    // [Auto-translated] "Line height"
    lineHeight: "Височина на линията",
    // [Auto-translated] "Opacity"
    opacity: "Непрозрачност",
    // [Auto-translated] "X"
    boxShadowX: "X",
    // [Auto-translated] "Y"
    boxShadowY: "Y",
    // [Auto-translated] "Add Shadow Effect"
    boxShadowAddRule: "Добавяне на ефект на сянка",
    // "Blur"
    boxShadowBlur: "Замъгляване",
    // "Spread"
    boxShadowSpread: "Разпространение",
    // [Auto-translated] "Drop"
    boxShadowDrop: "Капка",
    // [Auto-translated] "Inner"
    boxShadowInner: "Вътрешен",
    names: {
      // [Auto-translated] "Default"
      default: "По подразбиране",
      // [Auto-translated] "Contrast"
      contrast: "Контраст",
      // [Auto-translated] "Borderless"
      borderless: "Без граници",
      // [Auto-translated] "Flat"
      flat: "Апартамент",
      // [Auto-translated] "Plain"
      plain: "Равнина",
      // [Auto-translated] "Soft"
      soft: "Мека",
      // [Auto-translated] "3D"
      threedimensional: ".3D",
      // [Auto-translated] "Monochrome"
      monochrome: "Монохром"
    },
    colors: {
      // [Auto-translated] "Teal"
      teal: "Тийл",
      // [Auto-translated] "Blue"
      blue: "Син",
      // [Auto-translated] "Purple"
      purple: "Лилав",
      // [Auto-translated] "Orchid"
      orchid: "Орхидея",
      // [Auto-translated] "Tulip"
      tulip: "Лале",
      // [Auto-translated] "Brown"
      brown: "Кафяв",
      // [Auto-translated] "Green"
      green: "Зелен",
      // [Auto-translated] "Gray"
      gray: "Сив"
    }
  },
  creatortheme: {
    // [Auto-translated] "Primary"
    "--sjs-primary-background-500": "Първичен",
    // [Auto-translated] "Secondary"
    "--sjs-secondary-background-500": "Вторичен",
    // [Auto-translated] "UI elements"
    userInterfaceBaseUnit: "Елементи на потребителския интерфейс",
    // [Auto-translated] "Font"
    fontScale: "Шрифт",
    names: {

    }
  },
  preset: {
    names: {
      // [Auto-translated] "Basic"
      basic: "Основно",
      // [Auto-translated] "Advanced"
      advanced: "Напреднали",
      // [Auto-translated] "Expert"
      expert: "Експерт"
    },
    // [Auto-translated] "Preset applied"
    presetApplied: "Приложена предварителна настройка"
  },
  // Results of survey-core/linter, shown in the JSON tab. A message key is composed as
  linter: {
    // [Auto-translated] "Line: {0}. "
    lineNumber: "Линия: {0}.", // {0} 1-based line number, prefixes an entry of the error list
    fixes: {
      "choices/dead-source": {
        // [Auto-translated] "Use the suggested name"
        setName: "Използвайте предложеното име"
      },
      "choices/duplicate": {
        // [Auto-translated] "Remove the repeated item"
        removeItem: "Премахнете повтарящия се елемент"
      },
      "element/unknown-type": {
        // [Auto-translated] "Use the suggested type"
        setType: "Използвайте препоръчания тип"
      },
      "expression/unknown-function": {
        // [Auto-translated] "Use the suggested function"
        renameFunction: "Използвайте предложената функция"
      },
      "mask/mismatch": {
        // [Auto-translated] "Use the suggested mask"
        setMaskType: "Използвайте препоръчаната маска"
      },
      "name/duplicate": {
        // [Auto-translated] "Give the element a free name"
        renameElement: "Дайте на елемента свободно име"
      },
      "name/reserved": {
        // [Auto-translated] "Give the element a free name"
        renameElement: "Дайте на елемента свободно име"
      },
      "property/dead": {
        // [Auto-translated] "Remove the property"
        removeKey: "Премахнете имота"
      },
      "property/invalid-value": {
        // [Auto-translated] "Use the nearest allowed value"
        clampToRange: "Използвайте най-близката позволена стойност",
        // [Auto-translated] "Remove the property"
        removeKey: "Премахнете имота",
        // [Auto-translated] "Use the suggested value"
        useAllowedValue: "Използвайте предложената стойност"
      },
      "property/not-an-array": {
        // [Auto-translated] "Turn the value into a list"
        wrapInArray: "Превърнете стойността в списък"
      },
      "property/required": {
        // [Auto-translated] "Give the element a name"
        setName: "Дайте име на елемента"
      },
      "property/unknown": {
        // [Auto-translated] "Remove the property"
        removeKey: "Премахнете имота",
        // [Auto-translated] "Rename the property"
        renameKey: "Преименуване на имота"
      },
      "reference/unknown": {
        // [Auto-translated] "Use the suggested name"
        renameReference: "Използвайте предложеното име",
        // [Auto-translated] "Use the suggested name"
        setKeyName: "Използвайте предложеното име"
      },
      "trigger/unknown-target": {
        // [Auto-translated] "Use the suggested name"
        setName: "Използвайте предложеното име"
      },
      "trigger/unknown-type": {
        // [Auto-translated] "Use the suggested type"
        setType: "Използвайте препоръчания тип"
      },
      "validator/unknown-type": {
        // [Auto-translated] "Use the suggested type"
        setType: "Използвайте препоръчания тип"
      }
    },
    messages: {
      "expression/syntax": {
        // [Auto-translated] "The expression \"{expression}\" cannot be parsed."
        unparsable: "Изразът \"{expression}\" не може да бъде анализиран."
      },
      "reference/unknown": {
        // [Auto-translated] "\"{name}\" is not found - no question, panel, page, calculated value, or variable with that name exists."
        notFound: "\"{name}\" не се намира – не съществува въпрос, панел, страница, изчислена стойност или променлива с това име.",
        // [Auto-translated] "\"{segment}\" is not found in {containerType} \"{root}\" (reference: {name})."
        inContainer: "\"{segment}\" не се намира в {containerType} \"{root}\" (източник: {name}).",
        // [Auto-translated] "\"{segment}\" is not found in the \"{scopePrefix}\" scope (reference: {name})."
        scopedUnknown: "\"{segment}\" не се намира в обхвата на \"{scopePrefix}\" (референция: {name}).",
        // [Auto-translated] "The keyName of \"{name}\" names \"{key}\" - \"{name}\" has no {keyNoun} with that name, so duplicate-key validation never runs."
        keyNameNotFound: "KeyName на \"{name}\" имена \"{key}\" - \"{name}\" няма {keyNoun} с това име, така че валидирането на дублиращ се ключ никога не се изпълнява.",
        // [Auto-translated] "\"{name}\" is not found."
        functionArgNotFound: "\"{name}\" не е намерено."
      },
      "reference/self": {
        // [Auto-translated] "The {prop} of \"{name}\" references the element itself (reference: {reference})."
        selfReference: "{prop} на \"{name}\" се отнася до самия елемент (референция: {reference})."
      },
      "name/duplicate": {
        // [Auto-translated] "The name \"{name}\" is duplicated."
        elementNames: "Името \"{name}\" се дублира.",
        // [Auto-translated] "The calculated value name \"{name}\" is already used by another calculated value."
        calculatedValueNames: "Името на изчислената стойност \"{name}\" вече се използва от друга изчислена стойност.",
        // [Auto-translated] "The calculated value \"{name}\" shares its name with another element, so one of them shadows the other."
        calculatedValueShadowsElement: "Изчислената стойност \"{name}\" споделя името си с друг елемент, така че единият от тях засенчва другия."
      },
      "name/shadowing": {
        // [Auto-translated] "The {nameKindText} \"{name}\" of this {ownerText} is also the built-in survey variable {{builtIn}} - the survey answers {{name}} first, so this one is unreachable in expressions."
        builtInVariable: "{nameKindText} \"{name}\" на този {ownerText} също е вградената променлива {{builtIn}} – проучването отговаря първо на {{name}}, така че това е недостъпно в изразите.",
        // [Auto-translated] "The valueName \"{valueName}\" of \"{name}\" shares the value of {otherType} \"{otherName}\", which has no valueName of its own - \"{otherName}\" treats the fields \"{name}\" adds as unknown, and clearIncorrectValues() deletes them. Set its valueName to \"{valueName}\" too."
        valueNameShadowsElement: "ValueName \"{valueName}\" на \"{name}\" споделя стойността на {otherType} \"{otherName}\", която няма собствено valueName - \"{otherName}\" третира полетата, които добавя \"{name}\", като неизвестни и clearIncorrectValues() ги изтрива. Задайте и неговото valueName на \"{valueName}\".",
        // [Auto-translated] "The row \"{key}\" of matrixdropdown \"{otherName}\" is also {sharedKeyText} \"{name}\" sharing its value - a cell object and a single value cannot both live under one key; the runtime keeps one and deletes the other."
        dropdownRowConflict: "Редът \"{key}\" в матрицата надолу \"{otherName}\" също е {sharedKeyText} \"{name}\", споделяйки своята стойност – клетъчен обект и една стойност не могат едновременно да съществуват под един ключ; runtime запазва единия и изтрива другия.",
        // [Auto-translated] "The {type} \"{name}\" shares the data key \"{dataKey}\" with {otherType} \"{otherName}\" - it keeps {shapeText} there, while \"{otherName}\" keeps {otherShapeText}; one cannot hold the other's value, so clearIncorrectValues() deletes it."
        valueShapeConflict: "{type} \"{name}\" споделя ключа за данни \"{dataKey}\" с {otherType} \"{otherName}\" – той държи {shapeText} там, докато \"{otherName}\" запазва {otherShapeText}; единият не може да държи стойността на другия, затова clearIncorrectValues() я изтрива.",
        // [Auto-translated] "The data key \"{dataName}\" is also the comment key of \"{base}\" (its data key plus \"{suffix}\") - one write silently overwrites the other."
        commentKeyCollision: "Ключът за данни \"{dataName}\" е също ключ за коментари на \"{base}\" (неговият ключов ключ плюс \"{suffix}\") – единият запис безшумно презаписва другия.",
        // [Auto-translated] "The data key \"{dataName}\" is also the totals key of \"{base}\" (its data key plus \"{suffix}\") - one write silently overwrites the other."
        totalKeyCollision: "Ключът за данни \"{dataName}\" е също ключът за обща стойност на \"{base}\" (неговият ключов ключ плюс \"{suffix}\") – единият запис безшумно презаписва другия.",
        // [Auto-translated] "The {trigger} trigger sets the variable \"{name}\", which is also the data key of question \"{questionName}\" - the variable answers {{name}} from then on, not the question."
        variableShadowsQuestion: "Тригърът {trigger} задава променливата \"{name}\", която е и ключовият елемент на въпроса \"{questionName}\" – променливата отговаря на {{name}} оттам нататък, а не на въпроса."
      },
      "name/reserved": {
        // [Auto-translated] "The name \"{name}\" is reserved - a member of Object.prototype."
        questionName: "Името \"{name}\" е запазено – член на Object.prototype.",
        // [Auto-translated] "The valueName \"{valueName}\" of \"{name}\" is reserved - a member of Object.prototype."
        valueName: "ValueName \"{valueName}\" на \"{name}\" е запазен – член на Object.prototype.",
        // [Auto-translated] "The column \"{name}\" of \"{matrixName}\" is reserved - a member of Object.prototype."
        columnName: "Колоната \"{name}\" на \"{matrixName}\" е запазена – член на Object.prototype.",
        // [Auto-translated] "The item \"{name}\" of \"{questionName}\" is reserved - a member of Object.prototype."
        itemName: "Елементът \"{name}\" на \"{questionName}\" е запазен – член на Object.prototype.",
        // [Auto-translated] "The row \"{rowValue}\" of \"{name}\" is reserved - a member of Object.prototype."
        rowValue: "Редът \"{rowValue}\" на \"{name}\" е запазен – член на Object.prototype.",
        // [Auto-translated] "The calculated value \"{name}\" is reserved - a member of Object.prototype."
        calculatedValueName: "Изчислената стойност \"{name}\" е запазена – член на Object.prototype."
      },
      "element/unknown-type": {
        // [Auto-translated] "\"{name}\" has an unknown type \"{type}\"."
        unknownType: "\"{name}\" има неизвестен тип \"{type}\".",
        // [Auto-translated] "\"{name}\" has no type - an element without a type is dropped."
        missingType: "\"{name}\" няма тип – елемент без тип се премахва."
      },
      "property/unknown": {
        // [Auto-translated] "\"{key}\" is not a property of {ownerText} ({className})."
        unknownProperty: "\"{key}\" не е свойство на {ownerText} ({className})."
      },
      "property/dead": {
        // [Auto-translated] "\"{key}\" of {ownerText} is not serializable - it takes effect on load, and is dropped from the JSON whenever the survey is saved again."
        notSerializable: "\"{key}\" на {ownerText} не може да се сериализира – действа при зареждане и се премахва от JSON всеки път, когато анкетата се запази отново.",
        // [Auto-translated] "\"{key}\" and \"{aliasKey}\" of {ownerText} are two names of one property - the run time applies them in the order the JSON writes them, so \"{winner}\" wins."
        aliasDuplicate: "\"{key}\" и \"{aliasKey}\" от {ownerText} са две имена на едно свойство – времето на изпълнение ги прилага в реда, в който JSON ги записва, така че \"{winner}\" печели.",
        // [Auto-translated] "\"{key}\" is set on \"{name}\", but inputType \"{inputType}\" has no bounds - the run time ignores it."
        inertMinMax: "\"{key}\" е зададен на \"{name}\", но inputType \"{inputType}\" няма граници – времето за изпълнение го игнорира."
      },
      "property/invalid-value": {
        // [Auto-translated] "The {key} of {ownerText} is {valueText} - not one of the allowed values ({allowedText})."
        notInChoices: "{key} на {ownerText} е {valueText} – не е една от позволените стойности ({allowedText}).",
        // [Auto-translated] "The {key} of {ownerText} is {value}, outside its allowed range {rangeText}."
        outOfRange: "{ключ} на {ownerText} е {стойност}, извън позволения му диапазон {rangeText}.",
        // [Auto-translated] "The valueName \"{valueName}\" of \"{name}\" contains a \".\" - expressions read {{valueName}} as a path into \"{rootKey}\", so the data key itself can never be addressed."
        valueNameDotted: "ValueName \"{valueName}\" на \"{name}\" съдържа \".\" - изразите четат {{valueName}} като път към \"{rootKey}\", така че самият ключ за данни никога не може да бъде адресиран."
      },
      "property/required": {
        // [Auto-translated] "{ownerText} has no \"{key}\" - the property is required for a {className}."
        missing: "{ownerText} няма \"{key}\" – свойството е необходимо за {className}.",
        // [Auto-translated] "The name of the {className} is {valueText}, not a string - the survey cannot load it."
        notAString: "Името на {className} е {valueText}, а не низ – проучването не може да го зареди."
      },
      "property/not-an-array": {
        // [Auto-translated] "The \"{key}\" of {ownerText} is not an array - the property holds a list, and the run time wraps the value into a one-item array."
        notAnArray: "\"{key}\" на {ownerText} не е масив – свойството съдържа списък, а времето за изпълнение увива стойността в масив от един елемент."
      },
      "variable/collision": {
        // [Auto-translated] "The variable definition declares \"{variable}\", which is also the data key of question \"{name}\" - setting the variable deletes the answer stored under that key, and {{name}} answers the host value from then on."
        questionShadowed: "Дефиницията на променливата обявява \"{variable}\", което е и ключът за данни на въпроса \"{name}\" – задаването на променливата изтрива отговора, съхранен под този ключ, а {{name}} отговаря на стойността на хоста оттук нататък.",
        // [Auto-translated] "The variable definition declares \"{variable}\", which is also the name of calculated value \"{name}\" - both write the same slot, and whichever runs last wins."
        calculatedValueShadowed: "Дефиницията на променливата обявява \"{variable}\", което е и името на изчислената стойност \"{name}\" – и двете записват един и същ слот и който се изпълнява последен, печели."
      },
      "variable/preset": {
        // [Auto-translated] "variablePresets.definition is not a survey JSON object, so no variable is declared and no preset value can be checked."
        definitionNotAnObject: "variablePresets.definition не е JSON обект за проучване, така че не се декларира променлива и не може да се провери предварително зададена стойност.",
        // [Auto-translated] "variablePresets.presets is not an array, so no preset is declared."
        presetsNotAnArray: "variablePresets.presets не е масив, така че не се декларира пресет.",
        // [Auto-translated] "Preset #{index} is not an object."
        presetNotAnObject: "Пресет #{index} не е обект.",
        // [Auto-translated] "Preset #{index} has no name, so nothing can reference it."
        presetNameMissing: "Пресет #{index} няма име, така че нищо не може да го реферира.",
        // [Auto-translated] "Preset \"{preset}\" carries no variables object, so it sets nothing."
        presetVariablesNotAnObject: "Пресет \"{preset}\" не носи обект без променливи, така че не задава нищо.",
        // [Auto-translated] "Preset \"{preset}\" is declared twice - a lookup by that name answers with the first one."
        duplicateName: "Пресетът \"{preset}\" се декларира два пъти – търсене с това име отговаря на първото.",
        // [Auto-translated] "Preset \"{preset}\" sets \"{variable}\", which the variable definition does not declare."
        unknownVariable: "Пресет \"{preset}\" задава \"{variable}\", което дефиницията на променливата не декларира.",
        // [Auto-translated] "Preset \"{preset}\" sets \"{variable}\" to a value the variable definition rejects: {errors}"
        invalidValue: "Пресет \"{preset}\" задава \"{variable}\" на стойност, която дефиницията на променливата отхвърля: {errors}"
      },
      "expression/unknown-function": {
        // [Auto-translated] "The function \"{functionName}\" is not registered."
        notRegistered: "Функцията \"{functionName}\" не е регистрирана."
      },
      "cycle/calculated-value": {
        // [Auto-translated] "The calculated value \"{names}\" references itself in its own expression."
        self: "Изчислената стойност \"{names}\" се отнася до себе си в собствен израз.",
        // [Auto-translated] "Calculated values {names} depend on each other."
        loop: "Изчислените стойности {имена} зависят една от друга."
      },
      "cycle/trigger": {
        // [Auto-translated] "The trigger reacts to the value it sets itself (\"{setToName}\")."
        self: "Тригерът реагира на стойността, която сам си задава (\"{setToName}\").",
        // [Auto-translated] "Triggers form a loop through the values they set: {setRoots}."
        loop: "Тригерите образуват цикъл чрез стойностите, които задават: {setRoots}."
      },
      "cycle/value-write": {
        // [Auto-translated] "The {label} computes the value it writes from that value itself - each run starts from the previous result, so the value depends on how many times it runs."
        self: "{label} изчислява стойността, която записва от тази стойност – всяко изпълнение започва от предишния резултат, така че стойността зависи от това колко пъти се изпълнява.",
        // [Auto-translated] "The {label} only copies the value it writes, so it never sets a value."
        copiesItself: "{label} копира само стойността, която записва, така че никога не задава стойност.",
        // [Auto-translated] "Values are written in a loop: {chain}. Each write reruns the expressions that read it, so the final values depend on the order the questions are answered in."
        loop: "Стойностите се записват в цикъл: {chain}. Всяко записване повтаря изразите, които го четат, така че крайните стойности зависят от реда, в който се отговарят въпросите."
      },
      "expression/unknown-choice": {
        // [Auto-translated] "The condition compares \"{name}\" to {values} - not among its choices. Available: {available}."
        notAmongChoices: "Условието сравнява \"{name}\" с {values} – не е сред изборите си. Налично: {available}.",
        // [Auto-translated] "The condition compares \"{name}\" to {values} - no choice value contains it. Available: {available}."
        noChoiceContains: "Условието сравнява \"{name}\" с {стойности} – няма стойност на избора. Налично: {available}."
      },
      "expression/type-mismatch": {
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" ({questionType}) has no value to compare."
        "no-value": "Условието прилага \"{operator}\" към \"{name}\": \"{recordName}\" ({questionType}) няма стойност за сравнение.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" holds {valueShapeText} - ordering and arithmetic operators do not apply to it."
        "non-scalar": "Условието прилага \"{operator}\" към \"{name}\": \"{recordName}\" съдържа {valueShapeText} – операторите за подреждане и аритметика не се прилагат за него.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is a boolean question - ordering operators do not apply to it."
        "boolean-ordering": "Условието прилага \"{operator}\" към \"{name}\": \"{recordName}\" е булев въпрос – операторите за подреждане не се прилагат за него.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is a text question - its value is a string, so numeric comparison relies on implicit conversion."
        "text-ordering": "Условието прилага \"{operator}\" към \"{name}\": \"{recordName}\" е текстов въпрос – стойността му е низ, така че численото сравнение разчита на имплицитно преобразуване.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" holds a date string - comparing it to the number {constValue} cannot hold."
        "date-vs-number": "Условието прилага \"{operator}\" към \"{name}\": \"{recordName}\" съдържа низ от дата – сравняването му с числото, което {constValue} не може да задържи.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is numeric - comparing it to the string \"{constValue}\" cannot hold."
        "number-vs-string": "Условието прилага \"{operator}\" към \"{name}\": \"{recordName}\" е числово – сравняването му със низа \"{constValue}\" не може да се приложи.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" holds an array of selected values, so \"=\" compares the whole array."
        "array-vs-scalar": "Условието прилага \"{operator}\" към \"{name}\": \"{recordName}\" съдържа масив от избрани стойности, така че \"=\" сравнява целия масив.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is a boolean question - comparing it to {constValue} cannot hold."
        "boolean-vs-const": "Условието прилага \"{operator}\" към \"{name}\": \"{recordName}\" е булев въпрос – сравнението му с {constValue} не може да се изпълни."
      },
      "expression/contradiction": {
        // [Auto-translated] "The {prop} \"{expression}\" is always false, so \"{name}\" is never shown."
        alwaysFalse: "{prop} \"{expression}\" винаги е невярно, така че \"{name}\" никога не се показва.",
        // [Auto-translated] "The {prop} \"{expression}\" never holds, because {facts}."
        alwaysFalseViaConstants: "{prop} \"{expression}\" никога не важи, защото {facts}.",
        // [Auto-translated] "The {prop} \"{expression}\" never holds - no allowed value satisfies it: {facts}."
        outOfRange: "{prop} \"{expression}\" никога не важи – няма позволена стойност да я удовлетворява: {facts}.",
        // [Auto-translated] "The {prop} \"{expression}\" contradicts itself: {facts}."
        unsatisfiable: "{prop} \"{expression}\" си противоречи: {facts}."
      },
      "expression/meaningless-condition": {
        // [Auto-translated] "The {prop} \"{expression}\" is always true, so it decides nothing."
        alwaysTrue: "{prop} \"{expression}\" винаги е вярно, така че не решава нищо.",
        // [Auto-translated] "The {prop} \"{expression}\" is arithmetic, not a comparison, so it never gives a yes or no."
        notABoolean: "{prop} \"{expression}\" е аритметика, не сравнение, така че никога не дава да или не.",
        // [Auto-translated] "Part of the {prop} \"{expression}\" has a result that is known upfront."
        meaninglessFragment: "Част от {prop} \"{expression}\" има резултат, който е известен предварително.",
        // [Auto-translated] "The {prop} \"{expression}\" always holds, because {facts} - it decides nothing."
        alwaysTrueViaConstants: "{prop} \"{expression}\" винаги е валиден, защото {facts} - не решава нищо."
      },
      "expression/no-reference": {
        // [Auto-translated] "The {prop} \"{expression}\" does not read any question or variable."
        noReference: "{prop} \"{expression}\" не чете никакъв въпрос или променлива."
      },
      "value/not-a-choice": {
        // [Auto-translated] "The default value of \"{name}\" is {valuesText}, which it can never hold. Allowed: {availableText}."
        defaultValue: "По подразбиране стойността на \"{name}\" е {valuesText}, която никога не може да задържи. Позволено: {availableText}.",
        // [Auto-translated] "The correct answer of \"{name}\" is {valuesText}, which it can never hold. Allowed: {availableText}."
        correctAnswer: "Правилният отговор на \"{name}\" е {valuesText}, който никога не може да задържи. Позволено: {availableText}.",
        // [Auto-translated] "The trigger sets \"{name}\" to {valuesText}, which it can never hold. Allowed: {availableText}."
        triggerSetValue: "Тригерът задава \"{name}\" на {valuesText}, което никога не може да задържи. Разрешено: {availableText}.",
        // [Auto-translated] "The default row value sets \"{name}\" to {valuesText}, which it can never hold. Allowed: {availableText}."
        defaultRowValue: "Стандартната стойност на реда задава \"{name}\" на {valuesText}, което никога не може да задържи. Позволено: {availableText}.",
        // [Auto-translated] "The default panel value sets \"{name}\" to {valuesText}, which it can never hold. Allowed: {availableText}."
        defaultPanelValue: "Стандартната стойност на панела задава \"{name}\" на {valuesText}, което никога не може да задържи. Позволено: {availableText}.",
        // [Auto-translated] "The {prop} of \"{name}\" names \"{key}\" - no such row. Available: {availableText}."
        unknownRowKey: "{prop} на \"{name}\" нарича \"{key}\" – такъв ред няма. Налично: {availableText}.",
        // [Auto-translated] "The {prop} of \"{name}\" names \"{key}\" - no such column. Available: {availableText}."
        unknownColumnKey: "{prop} на \"{name}\" нарича \"{key}\" – такава колона няма. Налично: {availableText}.",
        // [Auto-translated] "The {prop} of \"{name}\" names \"{key}\" - no such template question. Available: {availableText}."
        unknownQuestionKey: "{prop} на \"{name}\" нарича \"{key}\" – няма такъв шаблонен въпрос. Налично: {availableText}.",
        // [Auto-translated] "The copyvalue trigger copies \"{fromName}\" into \"{setToName}\", but \"{fromName}\" holds {sourceShapeText} and \"{setToName}\" holds {targetShapeText}."
        copyValueShape: "Тригерът copyvalue копира \"{fromName}\" в \"{setToName}\", но \"{fromName}\" държи {sourceShapeText}, а \"{setToName}\" държи {targetShapeText}.",
        // [Auto-translated] "The copyvalue trigger copies \"{fromName}\" into \"{setToName}\", but no value of \"{fromName}\" is among the values \"{setToName}\" can hold. Allowed: {availableText}."
        copyValueNoOverlap: "Тригерът copyvalue копира \"{fromName}\" в \"{setToName}\", но нито една стойност на \"{fromName}\" не е сред стойностите, които \"{setToName}\" може да запази. Позволено: {availableText}."
      },
      "choices/dead-source": {
        // [Auto-translated] "\"{name}\" copies its choices from \"{source}\", but no question with that name exists."
        missing: "\"{name}\" копира избора си от \"{source}\", но няма съмнение за това име.",
        // [Auto-translated] "\"{name}\" copies its choices from itself."
        self: "\"{name}\" копира изборите си от себе си.",
        // [Auto-translated] "\"{name}\" copies its choices from \"{source}\" ({sourceType}), which provides neither choices nor an array of values."
        "not-a-source": "\"{name}\" копира изборите си от \"{source}\" ({sourceType}), който не предоставя нито избори, нито масив от стойности.",
        // [Auto-translated] "\"{name}\" reads {prop} \"{field}\" from \"{source}\", but {sourceType} \"{source}\" has no such {fieldNoun}."
        "missing-field": "\"{name}\" чете {prop} \"{field}\" от \"{source}\", но {sourceType} \"{source}\" няма такъв {fieldNoun}."
      },
      "choices/duplicate": {
        // [Auto-translated] "Another item of the {prop} of \"{name}\" already has the value {valueText} - the run time keeps both items."
        duplicateValue: "Друг елемент от {prop} на \"{name}\" вече има стойността {valueText} – времето за изпълнение запазва и двата елемента.",
        // [Auto-translated] "The choices of \"{name}\" contain {valueText} while {toggleProp} is on - it collides with the built-in {specialItemText} item."
        specialItemCollision: "Изборът на \"{name}\" съдържа {valueText}, докато {toggleProp} е включен – той се сблъсква с вградения елемент {specialItemText}."
      },
      "trigger/unknown-target": {
        // [Auto-translated] "The {trigger} trigger targets page \"{name}\", which does not exist."
        pageNotFound: "Тригерът {trigger} таргетира страницата \"{name}\", която не съществува.",
        // [Auto-translated] "The {trigger} trigger targets \"{name}\", but {containerType} \"{root}\" has no {segmentNoun} \"{segment}\"."
        segmentNotFound: "Тригерът {trigger} таргетира \"{name}\", но {containerType} \"{root}\" няма {segmentNoun} \"{segment}\".",
        // [Auto-translated] "The {trigger} trigger {verb} \"{name}\", but no {kindText} with that name exists."
        rootNotFound: "{trigger} тригърът {глагол} \"{name}\", но не съществува {kindText} с това име."
      },
      "trigger/unknown-type": {
        // [Auto-translated] "The trigger type \"{type}\" is not known."
        unknownType: "Типът на спусъка \"{type}\" не е известен.",
        // [Auto-translated] "The trigger has no type."
        noType: "Спусъкът няма тип."
      },
      "validator/unknown-type": {
        // [Auto-translated] "The validator type \"{type}\" of \"{name}\" is not known."
        unknownType: "Типът валидатор \"{type}\" на \"{name}\" не е известен.",
        // [Auto-translated] "A validator of \"{name}\" has no type."
        noType: "Валидатор на \"{name}\" няма тип."
      },
      "validator/dead": {
        // [Auto-translated] "The {validatorType} validator of \"{name}\" {effectText}: {causeText} ({questionType})."
        wrongValueShape: "{validatorType} валидаторът на \"{name}\" {effectText}: {causeText} ({questionType}).",
        // [Auto-translated] "The {validatorType} validator of \"{name}\" requires at least {min} and at most {max} - no answer satisfies it."
        minAboveMax: "Валидаторът {validatorType} на \"{name}\" изисква поне {min} и най-много {max} – нито един отговор не го удовлетворява.",
        // [Auto-translated] "The answercount validator of \"{name}\" requires at least {minCount} answers, above the {selectable} choices that can be selected together."
        minCountAboveChoices: "Валидаторът за брой отговори на \"{name}\" изисква поне {minCount} отговори, над {selectable} опциите, които могат да се избират заедно.",
        // [Auto-translated] "The regex validator of \"{name}\" has a pattern the engine rejects: {error}."
        invalidRegex: "Валидаторът на regex на \"{name}\" има модел, който двигателят отхвърля: {error}.",
        // [Auto-translated] "The expression validator of \"{name}\" has no expression, so it always passes."
        emptyExpression: "Валидаторът на израза на \"{name}\" няма израз, затова винаги минава."
      },
      "element/count-contradiction": {
        // [Auto-translated] "The {minProp} of \"{name}\" is {min}, above its {maxProp} of {max} - the run time silently adjusts one of them."
        minAboveMax: "{minProp} на \"{name}\" е {min}, над {maxProp} на {max} – времето за изпълнение тихо настройва един от тях.",
        // [Auto-translated] "The {countProp} of \"{name}\" is {count}, {direction} its {boundProp} of {bound} - the run time clamps it."
        countOutOfBounds: "{countProp} на \"{name}\" е {count}, {direction} е {boundProp} на {bound} - времето за изпълнение го затяга.",
        // [Auto-translated] "The {stepProp} of \"{name}\" is {step}, but the range it steps through ({minProp}..{maxProp}) spans only {range} - the run time clamps it."
        stepAboveRange: "{stepProp} на \"{name}\" е {step}, но обхватът, през който преминава ({minProp}.. {maxProp}) обхваща само {диапазон} - времето за изпълнение го стяга.",
        // [Auto-translated] "The minSelectedChoices of \"{name}\" is {min}, above the {selectable} choices that can be selected together - the question can never be answered."
        minAboveChoicesCount: "minSelectedChoices на \"{name}\" е {min}, над {selectable} изборите, които могат да се изберат заедно – въпросът никога не може да бъде отговорен."
      },
      "element/never-visible": {
        // [Auto-translated] "\"{name}\" can never become visible: its visibleIf reads {reads}, which {deadClause}, so the condition never holds."
        dependsOnDeadValue: "\"{name}\" никога не може да стане видим: то е visibleIf чете {reads}, което {deadClause}, така че условието никога не изпълнува."
      },
      "mask/mismatch": {
        // [Auto-translated] "The maskType \"{maskType}\" of \"{name}\" is not a known mask - the run time falls back to no mask at all."
        unknownMaskType: "MaskType \"{maskType}\" на \"{name}\" не е известна маска – времето за изпълнение се връща до никаква липса на маска.",
        // [Auto-translated] "The maskSettings of \"{name}\" set \"{key}\", which is not a property of the \"{maskType}\" mask - the run time drops it silently."
        unknownSettingsKey: "maskSettings на \"{name}\" задава \"{key}\", което не е свойство на маската \"{maskType}\" – времето за изпълнение я прекъсва безшумно.",
        // [Auto-translated] "The maskSettings of \"{name}\" are set without a maskType - the run time keeps only \"saveMaskedValue\" and drops the rest."
        settingsWithoutMask: "Настройките на maskSettings на \"{name}\" се задават без maskType – времето за изпълнение запазва само \"saveMaskedValue\" и премахва останалите.",
        // [Auto-translated] "The {maskType} mask of \"{name}\" applies to no input: inputType \"{inputType}\" is masked only for text and tel."
        maskInertForInputType: "Маската {maskType} на \"{name}\" се прилага за никакъв вход: inputType \"{inputType}\" е маскиран само за текст и tel.",
        // [Auto-translated] "The datetime mask of \"{name}\" sets min/max without a pattern - the bounds apply to the pattern's date parts, so without one they do nothing."
        minMaxWithoutPattern: "Маската datetime на \"{name}\" задава min/max без модел – границите важат за частите с дата в модела, така че без такава те не правят нищо.",
        // [Auto-translated] "The {maskType} mask of \"{name}\" allows at least {min} and at most {max} - no value satisfies it."
        minAboveMax: "Маската {maskType} на \"{name}\" позволява поне {min} и най-много {max} – нито една стойност не я удовлетворява."
      },
      "page/empty": {
        // [Auto-translated] "The dynamic panel \"{name}\" has an empty template - its panels have nothing to render."
        emptyTemplate: "Динамичният панел \"{name}\" има празен шаблон – панелите му нямат нищо за рендериране.",
        // [Auto-translated] "The {kindText} \"{name}\" has no elements."
        noElements: "{kindText} \"{name}\" няма елементи.",
        // [Auto-translated] "The {kindText} \"{name}\" has no elements that can ever render - every element is hidden, guarded by a condition that never holds, or empty."
        noRenderableElements: "{kindText} \"{name}\" няма елементи, които някога да могат да се рендерират – всеки елемент е скрит, защитен от условие, което никога не изпълнява, или празен.",
        // [Auto-translated] "The detail elements of \"{name}\" are never shown: its detailPanelMode is \"none\", which is the default."
        detailElementsHidden: "Детайлните елементи на \"{name}\" никога не се показват: неговият detailPanelMode е \"none\", което е по подразбиране."
      }
    },
    // Clauses appended to a base message, in this order
    suffixes: {
      // [Auto-translated] "Position: {0}."
      atPosition: "Позиция: {0}.", // {0} character offset
      // [Auto-translated] "It was built from the legacy name, operator and value properties of the trigger."
      fromLegacyTrigger: "Той е изграден от наследените свойства на име, оператор и стойност на тригера.",
      // [Auto-translated] "Inside: {0}."
      inScope: "Вътре: {0}.", // {0} name of the namespace
      // [Auto-translated] "Did you mean \"{0}\"?"
      didYouMean: "Имаше предвид \"{0}\"?",
      // [Auto-translated] "If it is a custom component, pass its definition to the linter to enable full analysis."
      customComponentHint: "Ако е персонализиран компонент, предайте дефиницията му на линтера, за да се осигури пълен анализ.",
      // [Auto-translated] "Register the function before linting, or list it in the linter options."
      registerFunctionHint: "Регистрирайте функцията преди linting или я включете в опциите за линтер.",
      // [Auto-translated] "A misspelled type is silently dropped at run time, and a custom trigger is not covered by the target and cycle checks."
      triggerTypeDroppedHint: "Неправилно изписан тип се премахва тихо по време на изпълнение, а персонализираният тригер не се покрива от проверките на целта и цикъла.",
      // [Auto-translated] "If it is a variable set at run time, list it in the linter options."
      knownVariablesHint: "Ако е променлива, зададена по време на изпълнение, посочете я в опциите за линтер.",
      // [Auto-translated] "The loop may be unreachable if the trigger conditions never hold together - verify the expressions."
      loopMayBeUnreachable: "Цикълът може да стане недостижим, ако условията за задействане никога не се съдържат заедно – проверете изразите.",
      // [Auto-translated] "A defaultValueExpression applies only until its question is answered."
      defaultValueExpressionNote: "defaultValueExpression се прилага само докато не бъде отговорен въпросът му.",
      // [Auto-translated] "In expression: {0}"
      inExpression: "В изразяване: {0}", // {0} the expression the defect was found in
      // [Auto-translated] "Referenced in bindings."
      inBindings: "Цитирани в подвързванията.",
      // [Auto-translated] "Referenced in the choicesByUrl {0}."
      inChoicesByUrl: "Споменато в изборите ByUrl {0}.", // {0} the url or the path property
      // [Auto-translated] "Referenced in the \"{0}\" text."
      inText: "Споменато в текста \"{0}\".", // {0} the localizable property the text belongs to
      // [Auto-translated] "{0}() reads that name from every entry of {1} \"{2}\"."
      functionArgInContainer: "{0} () чете това име от всеки запис на {1} \"{2}\".",
      // [Auto-translated] "The {0}() argument names no question, panel or page."
      functionArgStandalone: "Аргументът {0}() не посочва нито един въпрос, панел или страница.",
      // [Auto-translated] "The deserializer drops a key it does not know."
      deserializerDropsKey: "Десериализаторът пуска ключ, който не познава.",
      // [Auto-translated] "The deserializer drops a validator it cannot resolve, so nothing validates."
      validatorDroppedHint: "Десериализаторът изпуска валидатор, който не може да разреши, така че нищо не валидира.",
      // [Auto-translated] "The inputType is \"{0}\"."
      validatorInputType: "InputType е \"{0}\".",
      // [Auto-translated] "It is the data key of \"{0}\"."
      dataKeyOwner: "Това е ключът за данни на \"{0}\"." // {0} the element that answers under it
    },
    // The facts a contradiction rests on. {ref} is a reference as an expression writes it,
    facts: {
      // [Auto-translated] ", "
      separator: ",",
      // [Auto-translated] " and "
      and: "и",
      // [Auto-translated] "{ref} is always {value}"
      constant: "{ref} винаги е {стойност}",
      // [Auto-translated] "{ref} is {bounds}"
      range: "{ref} е {граници}",
      // [Auto-translated] "at least {0}"
      atLeast: "поне {0}",
      // [Auto-translated] "at most {0}"
      atMost: "най-много {0}",
      conflict: {
        // [Auto-translated] "{ref} cannot be both {values}"
        equalValues: "{ref} не могат да бъдат и двете {стойности}",
        // [Auto-translated] "{ref} cannot be {value} and not be it"
        equalAndNotEqual: "{ref} не може да бъде {стойност} и да не бъде тя",
        // [Auto-translated] "{ref} cannot be empty and be {value}"
        emptyAndValue: "{ref} не може да бъде празно и да е {стойност}",
        // [Auto-translated] "{ref} cannot be empty and not empty"
        emptyAndNotEmpty: "{ref} не може да бъде нито празно, нито празно",
        // [Auto-translated] "{ref} cannot be above {min} and below {max}"
        impossibleBounds: "{ref} не може да бъде над {min} и под {max}",
        // [Auto-translated] "{ref} is asked to be one of no value at all"
        emptySet: "{ref} се иска да бъде без никаква стойност"
      }
    },
    // Scope hints of reference/unknown. {0} is the expression variable the hint is about.
    hints: {
      // [Auto-translated] "\"{0}.\" references are only available inside a matrix cell or a matrix detail panel."
      rowScopePrefix: "\"{0}.\" референции са достъпни само в матрична клетка или в панел с детайли на матрицата.",
      // [Auto-translated] "\"{0}\" is only available inside a matrix cell or a matrix detail panel."
      rowScopeStandalone: "\"{0}\" е достъпна само в матрична клетка или в панел с детайл на матрица.",
      // [Auto-translated] "\"{0}.\" references are only available inside a dynamic panel or a panel container."
      panelScopePrefix: "\"{0}.\" референции са налични само в динамичен панел или панелен контейнер.",
      // [Auto-translated] "\"{0}.\" references are only available inside a dynamic panel."
      panelSiblingPrefix: "\"{0}.\" референции са налични само в динамичен панел.",
      // [Auto-translated] "\"{0}\" is only available inside a dynamic panel."
      panelStandalone: "\"{0}\" е налична само в динамичен панел.",
      // [Auto-translated] "\"{0}\" is only available inside choice, row and column conditions."
      itemScope: "\"{0}\" е достъпна само в условията за избор, ред и колона.",
      // [Auto-translated] "\"{0}.\" references are only available inside a composite question."
      compositeScopePrefix: "\"{0}.\" препратки са достъпни само в рамките на композитен въпрос.",
      // [Auto-translated] "\"{0}\" is not available inside an inArray filter, which runs against the item and then the survey."
      inArrayFilterScope: "\"{0}\" не е налична в inArray филтъра, който се свързва с елемента, а след това и с анкетата.",
      // [Auto-translated] "\"{0}\" is a column of this matrix - reference it with the row prefix."
      matrixColumn: "\"{0}\" е колона от тази матрица – свържете се с префикса на реда.",
      // [Auto-translated] "\"{0}\" is a question of this dynamic panel - reference it with the panel prefix."
      panelQuestion: "\"{0}\" е въпрос на този динамичен панел – свържи го с префикса на панела."
    },
    // Prose the linter reports as a "suggestion" instead of an identifier
    suggestions: {
      // [Auto-translated] "Set inputType: \"number\" on \"{0}\" if it collects numbers."
      setNumberInputType: "Задайте inputType: \"число\" на \"{0}\", ако събира числа.",
      // [Auto-translated] "Use \"contains\" or \"anyof\" for multi-select values."
      useContainsOrAnyof: "Използвайте \"contains\" или \"anyof\" за мултиселект стойности."
    },
    // Terms the linter splices into a message as a raw code identifier
    terms: {
      containerKind: {
        // [Auto-translated] "page"
        page: "страница",
        // [Auto-translated] "panel"
        panel: "Панел"
      },
      // which of the three name properties shadows a built-in variable
      nameKind: {
        // [Auto-translated] "name"
        name: "Име",
        // [Auto-translated] "valueName"
        valueName: "valueName",
        // [Auto-translated] "name"
        calculatedValue: "Име"
      },
      // the owner of a shadowed name, when the finding carries no element type
      nameOwner: {
        // [Auto-translated] "calculated value"
        calculatedValue: "Изчислена стойност",
        // [Auto-translated] "element"
        default: "елемент"
      },
      // the owner of a property, when the JSON gives it no name of its own
      owner: {
        // [Auto-translated] "the survey"
        survey: "Проучването",
        // [Auto-translated] "the {0}"
        className: "{0}"
      },
      specialItem: {
        // [Auto-translated] "Other"
        other: "Други",
        // [Auto-translated] "None"
        none: "Няма",
        // [Auto-translated] "Refuse to answer"
        refuse: "Отказвай да отговориш",
        // [Auto-translated] "Don't know"
        dontknow: "Не знам"
      },
      deadValidatorEffect: {
        // [Auto-translated] "never fires"
        neverFires: "никога не стреля",
        // [Auto-translated] "rejects every answer"
        rejectsEveryAnswer: "отхвърля всеки отговор",
        // [Auto-translated] "cannot validate"
        default: "не може да валидира"
      },
      // what the answer's shape does to the validator
      deadValidatorCause: {
        // [Auto-translated] "the question holds no answer to validate"
        noAnswer: "Въпросът няма отговор, който да валидира",
        // [Auto-translated] "a length is read off a text value, and this answer has none"
        textLength: "дължина се чете от стойност на текста, а този отговор няма",
        // [Auto-translated] "the answer is not a number and never can be"
        notANumber: "отговорът не е число и никога не може да бъде",
        // [Auto-translated] "a number never matches an e-mail address"
        numberVsEmail: "Номер никога не съвпада с имейл адрес",
        // [Auto-translated] "the answer is not a list of values"
        notAList: "Отговорът не е списък със стойности",
        // [Auto-translated] "the answer is not a value it can check"
        default: "Отговорът не е стойност, която може да провери"
      },
      valueShape: {
        // [Auto-translated] "an array"
        array: "масив",
        // [Auto-translated] "an object"
        object: "Обект"
      },
      dropdownRowSharer: {
        // [Auto-translated] "a row of matrix"
        matrix: "ред от матрица",
        // [Auto-translated] "an item of multipletext"
        multipletext: "елемент с мултитекст",
        // [Auto-translated] "a row or item of a question"
        default: "Ред или елемент от въпрос"
      },
      sharedValueShape: {
        // [Auto-translated] "an array of objects"
        records: "масив от обекти",
        // [Auto-translated] "an object"
        object: "Обект",
        // [Auto-translated] "a plain value"
        plain: "Чиста стойност",
        // [Auto-translated] "a value"
        default: "Стойност"
      },
      // the shapes the two ends of a copyvalue trigger hold
      copyShape: {
        // [Auto-translated] "an array of selected values"
        array: "масив от избрани стойности",
        // [Auto-translated] "a single value"
        scalar: "една единствена стойност",
        // [Auto-translated] "a value"
        default: "Стойност"
      },
      // whether a row/panel count falls below its minimum or above its maximum
      countDirection: {
        // [Auto-translated] "below"
        below: "По-долу",
        // [Auto-translated] "above"
        above: "горе"
      },
      // the verb of element/never-visible, by the number of questions the condition reads
      deadValueClause: {
        // [Auto-translated] "is never visible and never receives a value"
        one: "никога не е видим и никога не получава стойност",
        // [Auto-translated] "are never visible and never receive a value"
        many: "никога не са видими и никога не получават стойност"
      },
      targetKind: {
        // [Auto-translated] "question"
        question: "въпрос",
        // [Auto-translated] "question or variable"
        questionvalue: "въпрос или променлива",
        // [Auto-translated] "page"
        page: "страница"
      },
      triggerVerb: {
        // [Auto-translated] "reads"
        fromName: "Четене",
        // [Auto-translated] "navigates to"
        gotoName: "Навигация към",
        // [Auto-translated] "sets"
        default: "множества"
      },
      // no "operator" table on purpose: an operator stays the identifier the JSON spells,
      sourceField: {
        // [Auto-translated] "template question"
        paneldynamic: "Въпрос за шаблона",
        // [Auto-translated] "column"
        default: "Колона"
      },
      // the noun for the container level an unknown trigger-target segment belongs to
      segmentNoun: {
        // [Auto-translated] "template question"
        paneldynamic: "Въпрос за шаблона",
        // [Auto-translated] "column"
        matrixdynamic: "Колона",
        // [Auto-translated] "item"
        multipletext: "Елемент",
        // [Auto-translated] "row"
        matrix: "Ред",
        // [Auto-translated] "row"
        matrixdropdownRow: "Ред",
        // [Auto-translated] "column"
        matrixdropdownColumn: "Колона",
        // [Auto-translated] "field"
        default: "Поле"
      }
    }
  },
  // Localized default JSON for new questions (see settings.toolbox.defaultJSON)
  defaultJson: {
    choices: [
      {
        value: "item1",
        // "Item 1"
        text: "Елемент 1"
      },
      {
        value: "item2",
        // "Item 2"
        text: "Елемент 2"
      },
      {
        value: "item3",
        // "Item 3"
        text: "Елемент 3"
      }
    ],
    columns: [
      {
        value: "column1",
        // "Column 1"
        text: "Колона 1"
      },
      {
        value: "column2",
        // "Column 2"
        text: "Колона 2"
      },
      {
        value: "column3",
        // "Column 3"
        text: "Колона 3"
      }
    ],
    rows: [
      {
        value: "row1",
        // "Row 1"
        text: "Ред 1"
      },
      {
        value: "row2",
        // "Row 2"
        text: "Ред 2"
      }
    ],
    matrixColumns: [
      {
        name: "column1",
        // "Column 1"
        title: "Колона 1"
      },
      {
        name: "column2",
        // "Column 2"
        title: "Колона 2"
      },
      {
        name: "column3",
        // "Column 3"
        title: "Колона 3"
      }
    ]
  },
  expressionFunctions: {
    age: {
      // [Auto-translated] "Calculates the number of full years since a birth date."
      description: "Изчислява броя на пълните години от датата на раждане.",
      params: {
        // [Auto-translated] "The date of birth, usually read from a question such as {birthdate}."
        birthdate: "Датата на раждане, обикновено се чете от въпрос като {birthdate}."
      }
    },
    avg: {
      // [Auto-translated] "Calculates the average of numbers provided individually or in arrays."
      description: "Изчислява средната стойност на числата, предоставени поотделно или в масиви.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to average."
        values: "Отделни числа или масиви от числа за осредняване."
      }
    },
    avgInArray: {
      // [Auto-translated] "Calculates the average of the numbers from a specified data field in a collection of items."
      description: "Изчислява средната стойност на числата от определено поле с данни в колекция от елементи.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "Колекцията от елементи за четене, като Multi-Select Matrix, Dynamic Matrix или Dynamic Panel отговор, посочена като '{orders}'.",
        // [Auto-translated] "The quoted name of the data field to average, such as a matrix column or panel question named `'quantity'`."
        valueField: "Цитираното име на полето с данни да бъде средно, като например матрична колона или панелен въпрос с име ''quantity''.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`."
        filter: "Израз, който избира елементи според стойностите им на полетата, като '{price} > 0'."
      }
    },
    count: {
      // [Auto-translated] "Counts individual values and array items together, including items in nested arrays. Skips `null` and `undefined`."
      description: "Брои отделни стойности и елементи от масива заедно, включително елементи в вложени масиви. Пропуска 'null' и 'undefined'.",
      params: {
        // [Auto-translated] "Individual values or arrays of values to count."
        values: "Отделни стойности или масиви от стойности за броене."
      }
    },
    countInArray: {
      // [Auto-translated] "Counts how many items have a nonempty value in the specified data field."
      description: "Брои колко елемента имат непразна стойност в посоченото поле с данни.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "Колекцията от елементи за четене, като Multi-Select Matrix, Dynamic Matrix или Dynamic Panel отговор, посочена като '{orders}'.",
        // [Auto-translated] "The quoted name of the data field to check for a value, such as a matrix column or panel question named `'quantity'`."
        valueField: "Цитираното име на полето с данни за проверка на стойност, като например матрична колона или панелен въпрос, наречен \"quantity\".",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`."
        filter: "Израз, който избира елементи според стойностите им на полетата, като '{price} > 0'."
      }
    },
    currentDate: {
      // [Auto-translated] "Returns the current date and time."
      description: "Връща текущата дата и час."
    },
    currentYear: {
      // [Auto-translated] "Obsolete. Use the year() function instead."
      description: "Остарял. Използвайте функцията година() вместо това."
    },
    dateAdd: {
      // [Auto-translated] "Shifts a date by a given number of time units."
      description: "Измества датата с даден брой времеви единици.",
      params: {
        // [Auto-translated] "The date to shift."
        date: "Датата за смяна.",
        // [Auto-translated] "Number of units to add. Use a negative number to subtract."
        numberToAdd: "Брой единици за събиране. Използвайте отрицателно число за изваждане.",
        // [Auto-translated] "Unit to add or subtract. Use 'days' (default), 'hours', 'minutes', 'seconds', 'months', or 'years'."
        interval: "Единица за добавяне или изваждане. Използвайте 'дни' (по подразбиране), 'часове', 'минути', 'секунди', 'месеци' или 'години'."
      }
    },
    dateDiff: {
      // [Auto-translated] "Measures the difference between two dates in the requested unit."
      description: "Измерва разликата между две дати в поисканата единица.",
      params: {
        // [Auto-translated] "The start date for the comparison."
        fromDate: "Началната дата за сравнението.",
        // [Auto-translated] "The end date for the comparison."
        toDate: "Крайната дата за сравнението.",
        // [Auto-translated] "Unit of the result. Use 'days' (default), 'hours', 'minutes', 'seconds', 'months', or 'years'."
        interval: "Единица на резултата. Използвайте 'дни' (по подразбиране), 'часове', 'минути', 'секунди', 'месеци' или 'години'."
      }
    },
    day: {
      // [Auto-translated] "Extracts the day of the month from a date as a number from 1 to 31."
      description: "Извлича деня от месеца от дата като число от 1 до 31.",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "Стойност на дата, като {startDate}. Използва днешната дата, ако е пропусната или празна."
      }
    },
    diffDays: {
      // [Auto-translated] "Obsolete. Use the diffDays() function instead."
      description: "Остарял. Използвайте функцията diffDays() вместо това."
    },
    displayValue: {
      // [Auto-translated] "Looks up the display text for a question's answer."
      description: "Търси текста на дисплея за отговор на въпрос.",
      params: {
        // [Auto-translated] "The quoted name of the question, such as 'q1'."
        questionName: "Цитираното име на въпроса, като например 'q1'.",
        // [Auto-translated] "The answer to look up, such as a choice's stored value. Uses the current answer if omitted or empty."
        value: "Отговорът за търсене, например съхранената стойност на избора. Използва текущия отговор, ако е пропуснат или празен."
      }
    },
    getComment: {
      // [Auto-translated] "Returns the comment a respondent entered for a question: the one of a given choice, or of the 'Other' item and the question comment."
      description: "Връща коментара, който респондентът е въвел за въпрос: този на даден избор или към елемента \"Други\" и коментара към въпроса.",
      params: {
        // [Auto-translated] "Quoted: 'q1'"
        questionName: "Цитирано: 'q1'"
      }
    },
    getDate: {
      // [Auto-translated] "Converts a value to a JavaScript Date."
      description: "Преобразува стойност в JavaScript Date.",
      params: {
        // [Auto-translated] "A date question's answer or a date string, such as '2026-01-15'."
        value: "Отговор на въпрос за дата или низ от дата, като например '2026-01-15'."
      }
    },
    getYear: {
      // [Auto-translated] "Obsolete. Use the year() function instead."
      description: "Остарял. Използвайте функцията година() вместо това."
    },
    hasValue: {
      // [Auto-translated] "Returns true when the survey data holds the key, even when its value is empty (\"\", null, {} or []), and false when the key is missing."
      description: "Връща true, когато данните от проучването държат ключа, дори когато стойността му е празна (\"\", null, {} или []), и false, когато ключът липсва.",
      params: {
        // [Auto-translated] "A value name or a path, quoted: 'q1', 'panel.q1', 'matrix.row1.col1'"
        name: "Име на стойност или път, цитирано: 'q1', 'panel.q1', 'matrix.row1.col1'"
      }
    },
    iif: {
      // [Auto-translated] "Chooses between two values based on a condition."
      description: "Избира между две стойности въз основа на условие.",
      params: {
        // [Auto-translated] "An expression that determines which value to return."
        condition: "Израз, който определя коя стойност да се върне.",
        // [Auto-translated] "The result when the condition is truthy."
        valueIfTrue: "Резултатът, когато условието е вярно.",
        // [Auto-translated] "The result when the condition is falsy."
        valueIfFalse: "Резултатът, когато условието е невярно."
      }
    },
    isContainerReady: {
      // [Auto-translated] "Returns true if every question in the specified page or panel passes validation."
      description: "Връща true, ако всеки въпрос в посочената страница или панел премине валидация.",
      params: {
        // [Auto-translated] "The quoted name of the page or panel to validate, such as 'page1'."
        nameOfPanelOrPage: "Цитираното име на страницата или панела за валидация, например 'page1'."
      }
    },
    isDisplayMode: {
      // [Auto-translated] "Returns true when the survey is in read-only display mode or preview mode."
      description: "Връща true, когато анкетата е в режим само за четене или в режим на предварителен преглед."
    },
    max: {
      // [Auto-translated] "Finds the largest number among individual arguments and array items."
      description: "Намира най-голямото число сред отделни аргументи и елементи от масива.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to compare."
        values: "Отделни числа или масиви от числа за сравнение."
      }
    },
    maxInArray: {
      // [Auto-translated] "Finds the largest number in a data field. Returns that number or a value from another field in the same item."
      description: "Намира най-голямото число в поле с данни. Връща това число или стойност от друго поле в същия елемент.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "Колекцията от елементи за четене, като Multi-Select Matrix, Dynamic Matrix или Dynamic Panel отговор, посочена като '{orders}'.",
        // [Auto-translated] "The quoted name of the data field to compare, such as a matrix column or panel question named `'price'`."
        valueField: "Цитираното име на полето с данни за сравнение, като например матрична колона или панелен въпрос с име \"цена\".",
        // [Auto-translated] "A quoted data field name or a filter expression. If you pass a field name, the result comes from the item with the largest number."
        returnFieldOrFilter: "Цитирано име на поле с данни или израз за филтър. Ако подадете име на поле, резултатът идва от елемента с най-голям брой.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`. Use this parameter when `returnFieldOrFilter` specifies a data field."
        filter: "Израз, който избира елементи според стойностите им на полето, като например '{price} > 0'. Използвайте този параметър, когато 'returnFieldOrFilter' задава поле с данни."
      }
    },
    min: {
      // [Auto-translated] "Finds the smallest number among individual arguments and array items."
      description: "Намира най-малкото число сред отделни аргументи и елементи от масива.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to compare."
        values: "Отделни числа или масиви от числа за сравнение."
      }
    },
    minInArray: {
      // [Auto-translated] "Finds the smallest number in a data field. Returns that number or a value from another field in the same item."
      description: "Намира най-малкото число в поле с данни. Връща това число или стойност от друго поле в същия елемент.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "Колекцията от елементи за четене, като Multi-Select Matrix, Dynamic Matrix или Dynamic Panel отговор, посочена като '{orders}'.",
        // [Auto-translated] "The quoted name of the data field to compare, such as a matrix column or panel question named `'price'`."
        valueField: "Цитираното име на полето с данни за сравнение, като например матрична колона или панелен въпрос с име \"цена\".",
        // [Auto-translated] "A quoted data field name or a filter expression. If you pass a field name, the result comes from the item with the smallest number."
        returnFieldOrFilter: "Цитирано име на поле с данни или филтърен израз. Ако подадете име на поле, резултатът идва от елемента с най-малкото число.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`. Use this parameter when `returnFieldOrFilter` specifies a data field."
        filter: "Израз, който избира елементи според стойностите им на полето, като например '{price} > 0'. Използвайте този параметър, когато 'returnFieldOrFilter' задава поле с данни."
      }
    },
    month: {
      // [Auto-translated] "Extracts the month from a date as a number from 1 (January) to 12 (December)."
      description: "Извлича месеца от дата като число от 1 (януари) до 12 (декември).",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "Стойност на дата, като {startDate}. Използва днешната дата, ако е пропусната или празна."
      }
    },
    propertyValue: {
      // [Auto-translated] "Obsolete. Use a property reference such as `{$q1.visible}` instead."
      description: "Остарял. Използвайте препратка към свойство като '{$q 1.visible}' вместо това.",
      params: {
        // [Auto-translated] "The quoted name of the question, such as 'q1'."
        questionName: "Цитираното име на въпроса, като например 'q1'.",
        // [Auto-translated] "The quoted name of the property to read, such as 'visible'."
        propertyName: "Цитираното име на свойството, което трябва да се чете, например 'видим'."
      }
    },
    round: {
      // [Auto-translated] "Rounds a number to the nearest value at the specified precision."
      description: "Закръгля число до най-близката стойност с зададената прецизност.",
      params: {
        // [Auto-translated] "The number to round."
        num: "Числото за закръгляне.",
        // [Auto-translated] "Number of decimal places. Defaults to 0 for rounding to a whole number."
        precision: "Брой десетични знаци. По подразбиране е 0 за закръгляне до цяло число."
      }
    },
    substring: {
      // [Auto-translated] "Extracts a portion of text using zero-based character positions."
      description: "Извлича част от текста, използвайки позиции на символи, базирани на нула.",
      params: {
        // [Auto-translated] "The text to extract from. Numbers are converted to strings before characters are extracted."
        text: "Текстът за извличане. Числата се преобразуват в низове преди да се извлекат символите.",
        // [Auto-translated] "Zero-based position of the first character to include."
        start: "Нулева позиция на първия символ за включване.",
        // [Auto-translated] "Zero-based position of the first character to leave out. Defaults to the end of the text."
        end: "Позиция на първия символ, който трябва да бъде пропуснат, базирана на нула. По подразбиране е в края на текста."
      }
    },
    sum: {
      // [Auto-translated] "Adds numbers from individual arguments and arrays, including nested arrays."
      description: "Добавя числа от отделни аргументи и масиви, включително вложени масиви.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to add."
        values: "Отделни числа или масиви от числа за събиране."
      }
    },
    sumInArray: {
      // [Auto-translated] "Adds the numbers from a specified data field in a collection of items."
      description: "Добавя числата от зададено поле с данни в колекция от елементи.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "Колекцията от елементи за четене, като Multi-Select Matrix, Dynamic Matrix или Dynamic Panel отговор, посочена като '{orders}'.",
        // [Auto-translated] "The quoted name of the data field to sum, such as a matrix column or panel question named `'total'`."
        dataFieldName: "Цитираното име на полето с данни, което трябва да се сумира, като например матрична колона или панелен въпрос с име \"total\".",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`."
        filter: "Израз, който избира елементи според стойностите им на полетата, като '{price} > 0'."
      }
    },
    today: {
      // [Auto-translated] "Returns today's date with the time set to `00:00:00.000`. You can add or subtract days."
      description: "Връща днешната дата с зададено време на '00:00:00.000'. Можете да добавяте или изваждате дни.",
      params: {
        // [Auto-translated] "Days to shift from today. Defaults to 0. Use -1 for yesterday."
        daysToAdd: "Дни за преместване от днес. По подразбиране е 0. Използвай -1 за вчера."
      }
    },
    trunc: {
      // [Auto-translated] "Discards digits beyond the specified number of decimal places."
      description: "Изхвърля цифри над зададения брой десетични знаци.",
      params: {
        // [Auto-translated] "The number to truncate."
        num: "Броят за съкращаване.",
        // [Auto-translated] "Number of decimal places to keep. Defaults to 0 to keep only the integer part."
        precision: "Брой десетични знаци за запазване. По подразбиране е 0, за да се запази само цялоточислената част."
      }
    },
    weekday: {
      // [Auto-translated] "Extracts the day of the week from a date as a number from 0 (Sunday) to 6 (Saturday)."
      description: "Извлича деня от седмицата от дата като число от 0 (неделя) до 6 (събота).",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "Стойност на дата, като {startDate}. Използва днешната дата, ако е пропусната или празна."
      }
    },
    year: {
      // [Auto-translated] "Extracts the calendar year from a date."
      description: "Извлича календарната година от дата.",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "Стойност на дата, като {startDate}. Използва днешната дата, ако е пропусната или празна."
      }
    }
  }
};

setupLocale({ localeCode: "bg", strings: bgStrings });