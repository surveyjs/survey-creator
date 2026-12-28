import { setupLocale } from "survey-creator-core";

export var huStrings = {
  // survey templates
  survey: {
    // [Auto-translated] "Duplicate"
    duplicate: "Ismétlődő"
  },
  // Creator tabs
  tabs: {
    // "Preview"
    preview: "Próba",
    // "Themes"
    theme: "Témák",
    // "Translations"
    translation: "Fordítás",
    // "Designer"
    designer: "Kérdőívtervező",
    // "JSON Editor"
    json: "JSON szerkesztő",
    // [Auto-translated] "Logic"
    logic: "Logika"
  },
  // Question types
  qt: {
    // "Default"
    default: "Alapértelmezett",
    // "Checkboxes"
    checkbox: "Jelölőnégyzet",
    // "Long Text"
    comment: "Megjegyzés",
    // [Auto-translated] "Rich Text"
    richtext: "Gazdag szöveg",
    // "Image Picker"
    imagepicker: "Képválasztó",
    // [Auto-translated] "Ranking"
    ranking: "Rangú",
    // [Auto-translated] "Image"
    image: "Kép",
    // "Dropdown"
    dropdown: "Legördülő",
    // [Auto-translated] "Multi-Select Dropdown"
    tagbox: "Többszörös kijelölés legördülő menü",
    // "File Upload"
    file: "Állomány",
    // [Auto-translated] "HTML"
    html: "HTML",
    // "Single-Select Matrix"
    matrix: "Mátrix (egyválasztós)",
    // "Multi-Select Matrix"
    matrixdropdown: "Mátrix (többválasztós)",
    // "Dynamic Matrix"
    matrixdynamic: "Mátrix (dinamikus)",
    // "Multiple Textboxes"
    multipletext: "Többsoros szöveg",
    // [Auto-translated] "Panel"
    panel: "Panel",
    // "Dynamic Panel"
    paneldynamic: "Panel (dinamikus)",
    // "Radio Button Group"
    radiogroup: "Választógomb",
    // "Rating Scale"
    rating: "Értékelés",
    // [Auto-translated] "Slider"
    slider: "Csúszka",
    // "Single-Line Input"
    text: "Egysoros szöveg",
    // "Yes/No (Boolean)"
    boolean: "Igaz-hamis",
    // "Expression (read-only)"
    expression: "Kifejezés (csak olvasható)",
    // [Auto-translated] "Signature"
    signaturepad: "Aláírás",
    // [Auto-translated] "Filter"
    filter: "Szűrő",
    // [Auto-translated] "Button Group"
    buttongroup: "Gombcsoport"
  },
  toolboxCategories: {
    // "General"
    general: "Általános",
    // "Choice Questions"
    choice: "Választási kérdések",
    // "Text Input Questions"
    text: "Szövegbeviteli kérdések",
    // "Containers"
    containers: "Konténerek",
    // "Matrix Questions"
    matrix: "Mátrix kérdések",
    // [Auto-translated] "Misc"
    misc: "Egyéb"
  },
  // Strings in SurveyJS Creator
  ed: {
    // "Default ({0})"
    defaultLocale: "Alapértelmezett ({0})",
    // "Settings"
    settings: "Kérdőívbeállítások",
    // [Auto-translated] "Open settings"
    settingsTooltip: "Nyissa meg a beállításokat",
    // [Auto-translated] "Survey Settings"
    surveySettings: "Földmérési beállítások",
    // [Auto-translated] "Survey settings"
    surveySettingsTooltip: "Felmérési beállítások",
    // [Auto-translated] "Theme Settings"
    themeSettings: "Téma beállítások",
    // [Auto-translated] "Theme settings"
    themeSettingsTooltip: "Téma beállításai",
    // [Auto-translated] "Creator Settings"
    creatorSettingTitle: "Alkotói beállítások",
    // [Auto-translated] "Show Panel"
    showPanel: "Panel megjelenítése",
    // [Auto-translated] "Hide Panel"
    hidePanel: "Panel elrejtése",
    // [Auto-translated] "Select previous"
    prevSelected: "Előző kiválasztása",
    // [Auto-translated] "Select next"
    nextSelected: "Válassza a következőt",
    // [Auto-translated] "Focus previous"
    prevFocus: "Fókusz előző",
    // [Auto-translated] "Focus next"
    nextFocus: "Fókusz következő",
    // [Auto-translated] "Survey"
    surveyTypeName: "Felmérés",
    // [Auto-translated] "Page"
    pageTypeName: "Oldal",
    // "page"
    newPageName: "lap",
    // "question"
    newQuestionName: "kérdés",
    // [Auto-translated] "panel"
    newPanelName: "Panel",
    // "Preview Survey Again"
    testSurveyAgain: "Próba ismét",
    // [Auto-translated] "You had to navigate to"
    navigateToMsg: "Navigálnia kellett",
    // "Save Survey"
    saveSurvey: "Kérdőív mentése",
    // [Auto-translated] "Save Survey"
    saveSurveyTooltip: "Felmérés mentése",
    // [Auto-translated] "Save Theme"
    saveTheme: "Téma mentése",
    // [Auto-translated] "Save Theme"
    saveThemeTooltip: "Téma mentése",
    // [Auto-translated] "Hide errors"
    jsonHideErrors: "Hibák elrejtése",
    // [Auto-translated] "Show errors"
    jsonShowErrors: "Hibák megjelenítése",
    // [Auto-translated] "Fix error"
    jsonFixError: "Hibajavítás",
    // [Auto-translated] "The survey JSON must be an object."
    jsonRootNotObject: "A felmérés JSON-nak objektumnak kell lennie.",
    // "Undo"
    undo: "Mégse",
    // "Redo"
    redo: "Ismét",
    // [Auto-translated] "Expand"
    expandTooltip: "Kibővít",
    // [Auto-translated] "Collapse"
    collapseTooltip: "Összeomlás",
    // "Expand All"
    expandAllTooltip: "Összes kibontása",
    // "Collapse All"
    collapseAllTooltip: "Az összes összecsukása",
    // [Auto-translated] "Zoom In"
    zoomInTooltip: "Nagyítás",
    // [Auto-translated] "Zoom to 100%"
    zoom100Tooltip: "Nagyítás 100%-ra",
    // [Auto-translated] "Zoom Out"
    zoomOutTooltip: "Kicsinyítés",
    // [Auto-translated] "Lock expand/collapse state for questions"
    lockQuestionsTooltip: "Kibontási/összecsukási állapot zárolása kérdések esetén",
    // [Auto-translated] "Show more"
    showMoreChoices: "Bővebben",
    // [Auto-translated] "Show less"
    showLessChoices: "Rövidebben",
    // [Auto-translated] "Unknown function: \"{0}\"."
    expressionUnknownFunction: "Ismeretlen funkció: \"{0}\".",
    // [Auto-translated] "Unknown functions: \"{0}\"."
    expressionUnknownFunctions: "Ismeretlen funkciók: \"{0}\".",
    // [Auto-translated] "Unknown variable: \"{0}\"."
    expressionUnknownVariable: "Ismeretlen változó: \"{0}\".",
    // [Auto-translated] "Unknown variables: \"{0}\"."
    expressionUnknownVariables: "Ismeretlen változók: \"{0}\".",
    // [Auto-translated] "Syntax error."
    expressionSyntaxError: "Szintaktishiba.",
    // [Auto-translated] "Semantic error."
    expressionSemanticsError: "Szemantikai hiba.",
    // [Auto-translated] "Did you mean {0}?"
    expressionDidYouMean: "Úgy értetted, {0}?",
    // [Auto-translated] "Insert question or variable"
    expressionInsertVariable: "Kérdés vagy változó beszúrása",
    // [Auto-translated] "Insert function"
    expressionInsertFunction: "Beszúrás függvény",
    // [Auto-translated] "Type to search..."
    expressionPickerSearchPlaceholder: "Írd be a kereséshez...",
    // [Auto-translated] "Suggestions"
    expressionSuggestions: "Javaslatok",
    // [Auto-translated] "Returns: {0}"
    expressionFunctionReturns: "Visszatérítés: {0}", // {0} the function's return type
    // [Auto-translated] "Show details"
    expressionShowDetails: "Részletek megjelenítése",
    // [Auto-translated] "Hide details"
    expressionHideDetails: "Részletek elrejtése",
    // "Toolbox"
    toolbox: "Eszköztár",
    // [Auto-translated] "Search"
    toolboxSearch: "Keresés",
    // [Auto-translated] "Type to search..."
    toolboxFilteredTextPlaceholder: "Írja be a kereséshez...",
    // [Auto-translated] "No results found"
    toolboxNoResultsFound: "Nincs találat",
    // [Auto-translated] "No properties to display"
    propertyGridEmptySurveyText: "Nincs megjeleníthető tulajdonság",
    // [Auto-translated] "Type to search..."
    propertyGridFilteredTextPlaceholder: "Írja be a kereséshez...",
    // [Auto-translated] "No results found"
    propertyGridNoResultsFound: "Nincs találat",
    // [Auto-translated] "Start configuring your form"
    propertyGridPlaceholderTitle: "Kezdje el konfigurálni az űrlapot",
    // [Auto-translated] "Click any category icon to explore survey settings. Additional settings will become available once you add a survey element to the design surface."
    propertyGridPlaceholderDescription: "Kattintson bármelyik kategória ikonjára a felmérési beállítások felfedezéséhez. További beállítások válnak elérhetővé, ha hozzáad egy földmérési elemet a tervezési felülethez.",
    // "Survey Results "
    surveyResults: "Kérdőív eredménye: ",
    // "As Table"
    surveyResultsTable: "Táblaként",
    // "As JSON"
    surveyResultsJson: "JSON-ként",
    // "Question Title"
    resultsTitle: "Kérdés címe",
    // "Question Name"
    resultsName: "Kérdés megnevezése",
    // "Answer Value"
    resultsValue: "Válasz értéke",
    // "Display Value"
    resultsDisplayValue: "Kijelzett értéke",
    // "Modified"
    modified: "Módosított",
    // "Saving"
    saving: "Mentés folyamatban",
    // "Saved"
    saved: "Mentve",
    // "Error! Editor content is not saved."
    saveError: "Hiba! A szerkesztő értéke nem került mentésre.",
    // [Auto-translated] "Theme Settings"
    themePropertyGridTitle: "Téma beállítások",
    // [Auto-translated] "Add Language"
    addLanguageTooltip: "Nyelv hozzáadása",
    // [Auto-translated] "Languages"
    translationLanguages: "Nyelvek",
    // [Auto-translated] "Are you certain you wish to delete all strings for this language?"
    translationDeleteLanguage: "Biztos benne, hogy törölni szeretné az összes karakterláncot ehhez a nyelvhez?",
    // "Select language to translate"
    translationAddLanguage: "Válasszon egy nyelvet a fordításhoz.",
    // "All Strings"
    translationShowAllStrings: "Összes szöveg mutatása",
    // [Auto-translated] "Used Strings Only"
    translationShowUsedStringsOnly: "Csak használt karakterláncok",
    // [Auto-translated] "Used Strings"
    translationUsedStrings: "Használt karakterláncok",
    // [Auto-translated] "Strings to show"
    translationStringsFilter: "Megjelenítendő karakterláncok",
    // "All Pages"
    translationShowAllPages: "Összes lap mutatása",
    // "No strings to translate. Please change the filter."
    translationNoStrings: "Nincs fordítható szöveg. Kérem változtasson a szűrési feltételeken.",
    // "Export to CSV"
    translationExportToSCVButton: "Mentés CSV-ként",
    // "Import from CSV"
    translationImportFromSCVButton: "Betöltés CSV-ből.",
    // [Auto-translated] "Auto-translate All"
    translateUsigAI: "Összes automatikus fordítása",
    // [Auto-translated] "Translate from: "
    translateUsigAIFrom: "Fordítás: ",
    // [Auto-translated] "Translate remaining strings"
    translateRemainingStrings: "Fordítsd le a maradék húrokat",
    // [Auto-translated] "Untranslated strings"
    translationDialogTitle: "Lefordítatlan karakterláncok",
    // "Merge {0} with default locale"
    translationMergeLocaleWithDefault: "{0} összefűzése az alapértelmezett szöveggel.",
    // [Auto-translated] "Translation..."
    translationPlaceHolder: "Fordítás...",
    // [Auto-translated] "Source: "
    translationSource: "Forrás: ",
    // [Auto-translated] "Target: "
    translationTarget: "Cél: ",
    // [Auto-translated] "Element"
    translationColumnElement: "Elem",
    // [Auto-translated] "String"
    translationColumnString: "String",
    // [Auto-translated] "Source language"
    translationSourceLanguage: "Forrásnyelv",
    // [Auto-translated] "Target language"
    translationTargetLanguage: "Célnyelv",
    // [Auto-translated] "{0} of {1} strings translated"
    translationProgress: "{0} {1} húr fordítása",
    // [Auto-translated] "Are you certain you wish to delete all translated strings for the selected language?"
    translationClearProgress: "Biztos vagy benne, hogy törölni szeretnéd az összes lefordított stringet a kiválasztott nyelvhez?",
    // [Auto-translated] "Form"
    translationSideBySideViewForm: "Forma",
    // [Auto-translated] "Grid"
    translationSideBySideViewGrid: "Rács",
    // [Auto-translated] "View"
    translationView: "Megtekintés",
    // [Auto-translated] "Translate Manually"
    translationTranslateManually: "Kézi fordítás",
    // [Auto-translated] "Clear All"
    translationClearAll: "Összes törlése",
    // [Auto-translated] "Clear all translations for {0}?"
    translationClearAllTitle: "Törölni az összes fordítást {0}?",
    // [Auto-translated] "You can restore these translations with Undo."
    translationClearAllMessage: "Ezeket a fordításokat az eszköztár „Mégse” gombjával állíthatja vissza.",
    // [Auto-translated] "Actions"
    translationActions: "Akciók",
    // [Auto-translated] "Download as CSV"
    translationDownloadCSV: "Letöltés CSV-ként",
    // [Auto-translated] "Translate strings"
    translateStrings: "Fordítás húrok",
    // [Auto-translated] "Survey Strings"
    translationSurveyStrings: "Felmérési húrok",
    // [Auto-translated] "No strings to translate"
    translationStateNothingToTranslate: "Nincsenek fordítási feltételek",
    // [Auto-translated] "All strings are translated"
    translationStateAllTranslated: "Minden húr le van fordítva",
    // [Auto-translated] "{0} strings are not translated"
    translationStateUntranslated: "{0} húrok nem vannak fordítva.",
    // [Auto-translated] "YouTube links are not supported."
    translationYouTubeNotSupported: "A YouTube-linkek nem támogatottak.",
    // [Auto-translated] "Export"
    themeExportButton: "Kivitel",
    // [Auto-translated] "Import"
    themeImportButton: "Importál",
    // [Auto-translated] "Export"
    surveyJsonExportButton: "Kivitel",
    // [Auto-translated] "Import"
    surveyJsonImportButton: "Importál",
    // [Auto-translated] "Copy to clipboard"
    surveyJsonCopyButton: "Másolás a vágólapra",
    // [Auto-translated] "Format JSON"
    surveyJsonFormatButton: "JSON formátum",
    // [Auto-translated] "Reset theme settings to default"
    themeResetButton: "Témabeállítások visszaállítása alapértelmezettre",
    // [Auto-translated] "Do you really want to reset the theme? All your customizations will be lost."
    themeResetConfirmation: "Tényleg vissza akarja állítani a témát? Az összes testreszabás elvész.",
    // [Auto-translated] "Yes, reset the theme"
    themeResetConfirmationOk: "Igen, állítsa vissza a témát",
    // "Add Question"
    addNewQuestion: "Kérdés felvétele",
    // [Auto-translated] "Select question type"
    selectQuestionType: "Válaszd ki a kérdéstípust",
    // [Auto-translated] "Select page..."
    selectPage: "Válasszon oldalt...",
    // [Auto-translated] "Choices are copied from"
    carryForwardChoicesCopied: "A választási lehetőségek másolása innen történik",
    // [Auto-translated] "Choices are loaded from a web service."
    choicesLoadedFromWebText: "A választási lehetőségek egy webszolgáltatásból töltődnek be.",
    // [Auto-translated] "Go to settings"
    choicesLoadedFromWebLinkText: "Válassza a beállítások",
    // [Auto-translated] "Preview of loaded choice options"
    choicesLoadedFromWebPreviewTitle: "A betöltött választási lehetőségek előnézete",
    // [Auto-translated] "Edit expression"
    expressionBannerLinkText: "Szerkesztési kifejezés",
    // [Auto-translated] "HTML content will be here."
    htmlPlaceHolder: "A HTML tartalom itt lesz.",
    // [Auto-translated] "Drop a question from the toolbox here."
    panelPlaceHolder: "Itt dobjon el egy kérdést az eszköztárból.",
    // [Auto-translated] "The survey is empty. Drag an element from the toolbox or click the button below."
    surveyPlaceHolder: "A felmérés üres. Húzzon egy elemet az eszköztárról, vagy kattintson az alábbi gombra.",
    // [Auto-translated] "The page is empty. Drag an element from the toolbox or click the button below."
    pagePlaceHolder: "Az oldal üres. Húzzon egy elemet az eszköztárról, vagy kattintson az alábbi gombra.",
    // [Auto-translated] "Drag and drop an image here or click the button below and choose an image to upload"
    imagePlaceHolder: "Húzzon ide egy képet, vagy kattintson az alábbi gombra, és válassza ki a feltölteni kívánt képet",
    // "Click the \"Add Question\" button below to start creating your form."
    surveyPlaceHolderMobile: "Kattintson az alábbi \"Kérdés hozzáadása\" gombra az űrlap létrehozásának megkezdéséhez.",
    // [Auto-translated] "Your form is empty"
    surveyPlaceholderTitle: "Az űrlap üres",
    // [Auto-translated] "Your form is empty"
    surveyPlaceholderTitleMobile: "Az űrlap üres",
    // [Auto-translated] "Drag an element from the toolbox or click the button below."
    surveyPlaceholderDescription: "Húzzon egy elemet az eszköztárról, vagy kattintson az alábbi gombra.",
    // [Auto-translated] "Drag an element from the toolbox or click the button below."
    surveyPlaceholderDescriptionMobile: "Húzzon egy elemet az eszköztárról, vagy kattintson az alábbi gombra.",
    // [Auto-translated] "No preview"
    previewPlaceholderTitle: "Nincs előnézet",
    // [Auto-translated] "No preview"
    previewPlaceholderTitleMobile: "Nincs előnézet",
    // [Auto-translated] "The survey doesn't contain any visible elements."
    previewPlaceholderDescription: "A felmérés nem tartalmaz látható elemeket.",
    // [Auto-translated] "The survey doesn't contain any visible elements."
    previewPlaceholderDescriptionMobile: "A felmérés nem tartalmaz látható elemeket.",
    // [Auto-translated] "No strings to translate"
    translationsPlaceholderTitle: "Nincsenek lefordítandó karakterláncok",
    // [Auto-translated] "No strings to translate"
    translationsPlaceholderTitleMobile: "Nincsenek lefordítandó karakterláncok",
    // [Auto-translated] "Add elements to your form or change the strings filter in the toolbar."
    translationsPlaceholderDescription: "Adjon hozzá elemeket az űrlaphoz, vagy módosítsa a karakterláncszűrő szűrőjét az eszköztáron.",
    // [Auto-translated] "Add elements to your form or change the strings filter in the toolbar."
    translationsPlaceholderDescriptionMobile: "Adjon hozzá elemeket az űrlaphoz, vagy módosítsa a karakterláncszűrő szűrőjét az eszköztáron.",
    // "Click the \"Add Question\" button below to add a new element to the page."
    pagePlaceHolderMobile: "Kattintson az alábbi \"Kérdés hozzáadása\" gombra, hogy új elemet adjon az oldalhoz.",
    // "Click the \"Add Question\" button below to add a new element to the panel."
    panelPlaceHolderMobile: "Kattintson az alábbi \"Kérdés hozzáadása\" gombra, hogy új elemet adjon a panelhez.",
    // [Auto-translated] "Click the button below and choose an image to upload"
    imagePlaceHolderMobile: "Kattintson az alábbi gombra, és válassza ki a feltölteni kívánt képet",
    // [Auto-translated] "Choose Image"
    imageChooseImage: "Válassza a Kép lehetőséget",
    // [Auto-translated] "Add {0}"
    addNewTypeQuestion: "{0} hozzáadása", // {0} is localizable question type
    // [Auto-translated] "[LOGO]"
    chooseLogoPlaceholder: "[LOGÓ]",
    // [Auto-translated] "Upload logo"
    chooseLogoAriaLabel: "Feltöltési logó",
    // [Auto-translated] "Item "
    choices_Item: "Cikk ",
    // [Auto-translated] "Select a file"
    selectFile: "Válasszon ki egy fájlt",
    // [Auto-translated] "Remove the file"
    removeFile: "A fájl eltávolítása",
    lg: {
      // [Auto-translated] "Add New Rule"
      addNewItem: "Új szabály hozzáadása",
      // [Auto-translated] "Create a rule to customize the flow of the survey."
      empty_tab: "Hozzon létre egy szabályt a felmérés folyamatának testreszabásához.",
      // [Auto-translated] "No logical rules"
      logicPlaceholderTitle: "Nincsenek logikai szabályok",
      // [Auto-translated] "No logical rules"
      logicPlaceholderTitleMobile: "Nincsenek logikai szabályok",
      // [Auto-translated] "Create a rule to customize the flow of the survey."
      logicPlaceholderDescription: "Hozzon létre egy szabályt a felmérés folyamatának testreszabásához.",
      // [Auto-translated] "Create a rule to customize the flow of the survey."
      logicPlaceholderDescriptionMobile: "Hozzon létre egy szabályt a felmérés folyamatának testreszabásához.",
      // [Auto-translated] "Show/hide page"
      page_visibilityName: "Oldal megjelenítése/elrejtése",
      // [Auto-translated] "Enable/disable page"
      page_enableName: "Oldal engedélyezése/letiltása",
      // [Auto-translated] "Make page required"
      page_requireName: "Az oldal kötelezővé tétele",
      // [Auto-translated] "Show/hide panel"
      panel_visibilityName: "Megjelenítés/elrejtés panel",
      // [Auto-translated] "Enable/disable panel"
      panel_enableName: "Panel engedélyezése/letiltása",
      // [Auto-translated] "Make panel required"
      panel_requireName: "Tegye kötelezővé a panelt",
      // [Auto-translated] "Show/hide question"
      question_visibilityName: "Kérdés megjelenítése/elrejtése",
      // [Auto-translated] "Enable/disable question"
      question_enableName: "Kérdés engedélyezése/letiltása",
      // [Auto-translated] "Make question required"
      question_requireName: "Kérdés feltevése kötelező",
      // [Auto-translated] "Reset question value"
      question_resetValueName: "Kérdés értékének visszaállítása",
      // [Auto-translated] "Set question value"
      question_setValueName: "Kérdésérték beállítása",
      // [Auto-translated] "Show/hide column"
      column_visibilityName: "Oszlop megjelenítése/elrejtése",
      // [Auto-translated] "Enable/disable column"
      column_enableName: "Oszlop engedélyezése/letiltása",
      // [Auto-translated] "Make column required"
      column_requireName: "Oszlop kötelezővé tétele",
      // [Auto-translated] "Reset column value"
      column_resetValueName: "Oszlopérték visszaállítása",
      // [Auto-translated] "Set column value"
      column_setValueName: "Oszlopérték beállítása",
      // [Auto-translated] "Complete survey"
      trigger_completeName: "Teljes felmérés",
      // [Auto-translated] "Set answer"
      trigger_setvalueName: "Válasz beállítása",
      // [Auto-translated] "Copy answer"
      trigger_copyvalueName: "Válasz másolása",
      // [Auto-translated] "Skip to question"
      trigger_skipName: "Ugrás a kérdésre",
      // [Auto-translated] "Run expression"
      trigger_runExpressionName: "Kifejezés futtatása",
      // "Set \"Thank You\" page markup"
      completedHtmlOnConditionName: "A \"Felmérés kész\" oldaljelölés beállítása",
      // [Auto-translated] "Make the page visible when the logical expression evaluates to true. Otherwise, keep the page invisible."
      page_visibilityDescription: "Tegye láthatóvá az oldalt, ha a logikai kifejezés igaz értéket ad vissza. Ellenkező esetben tartsa láthatatlanná az oldalt.",
      // [Auto-translated] "Make the page visible when the logical expression evaluates to true. Otherwise, keep the panel invisible."
      panel_visibilityDescription: "Tegye láthatóvá az oldalt, ha a logikai kifejezés igaz értéket ad vissza. Ellenkező esetben tartsa láthatatlanul a panelt.",
      // [Auto-translated] "Make the panel and all elements inside it enabled when the logical expression evaluates to true. Otherwise, keep them disabled."
      panel_enableDescription: "Engedélyezze a panelt és a benne lévő összes elemet, ha a logikai kifejezés igaz értéket ad vissza. Ellenkező esetben tartsa letiltva őket.",
      // [Auto-translated] "Make the question visible when the logical expression evaluates to true. Otherwise, keep the question invisible."
      question_visibilityDescription: "Tegye láthatóvá a kérdést, amikor a logikai kifejezés igaz értéket ad vissza. Ellenkező esetben tartsa láthatatlanul a kérdést.",
      // [Auto-translated] "Make the question enabled when the logical expression evaluates to true. Otherwise, keep the question disabled."
      question_enableDescription: "Engedélyezze a kérdést, amikor a logikai kifejezés igaz értéket ad vissza. Ellenkező esetben tartsa letiltva a kérdést.",
      // [Auto-translated] "Question becomes required when the logical expression evaluates to true."
      question_requireDescription: "A kérdés akkor válik kötelezővé, ha a logikai kifejezés igaz értéket ad vissza.",
      // "When the logical expression evaluates to true, the survey ends, and the respondent sees the \"Thank you\" page."
      trigger_completeDescription: "Amikor a logikai kifejezés igaz értéket ad vissza, a felmérés befejeződik, és a végfelhasználó a \"Köszönöm oldalt\" látja.",
      // [Auto-translated] "When question values used in the logical expression are changed, and the expression evaluates to true, the specified value is assigned to the selected question."
      trigger_setvalueDescription: "Ha a logikai kifejezésben használt kérdésértékek módosulnak, és a kifejezés igaz értéket ad vissza, a megadott érték lesz hozzárendelve a kiválasztott kérdéshez.",
      // [Auto-translated] "When question values used in the logical expression are changed, and the expression evaluates to true, the value of the selected question is copied to another question."
      trigger_copyvalueDescription: "Ha a logikai kifejezésben használt kérdésértékek módosulnak, és a kifejezés igaz értéket ad vissza, a kiválasztott kérdés értékét a rendszer átmásolja egy másik kérdésbe.",
      // [Auto-translated] "When the logical expression evaluates to true, the survey focuses/jumps to the selected question."
      trigger_skipDescription: "Amikor a logikai kifejezés igaz értéket ad vissza, a felmérés a kiválasztott kérdésre fókuszál/ugrik.",
      // [Auto-translated] "When the logical expression evaluates to true, the survey evaluates another expression. Optionally, the result of the latter expression can be assigned as a value to the selected question"
      trigger_runExpressionDescription: "Amikor a logikai kifejezés eredménye igaz, a felmérés egy másik kifejezést értékel ki. Opcionálisan az utóbbi kifejezés eredménye értékként rendelhető hozzá a kiválasztott kérdéshez",
      // "If the logical expression evaluates to true, the \"Thank You\" page displays the specified content."
      completedHtmlOnConditionDescription: "Ha a logikai kifejezés igaz értéket ad vissza, akkor a \"Köszönöm oldal\" alapértelmezett szövege a megadott szövegre változik.",
      // [Auto-translated] "New rule"
      itemEmptyExpressionText: "Új szabály",
      // [Auto-translated] "make page {0} visible"
      page_visibilityText: "Az oldal {0} láthatóvá tétele", // {0} page name
      // [Auto-translated] "make panel {0} visible"
      panel_visibilityText: "A panel {0} láthatóvá tétele", // {0} panel name
      // [Auto-translated] "make panel {0} enable"
      panel_enableText: "A panel {0} engedélyezése", // {0} panel name
      // [Auto-translated] "make question {0} visible"
      question_visibilityText: "tegye láthatóvá a {0} kérdést", // {0} question name
      // [Auto-translated] "make question {0} enable"
      question_enableText: "Kérdés {0} engedélyezése", // {0} question name
      // [Auto-translated] "make question {0} required"
      question_requireText: "Tegye fel a kérdést {0} szükséges", // {0} question name
      // [Auto-translated] "reset value for question: {0}"
      question_resetValueText: "Kérdés visszaállítási értéke: {0}", // {0} question name.
      // [Auto-translated] "assign value: {1} to question: {0}"
      question_setValueText: "Érték hozzárendelése: {1} a kérdéshez: {0}", // {0} question name and {1} setValueExpression
      // [Auto-translated] "make column {0} of question {1} visible"
      column_visibilityText: "A {1}. kérdés {0} oszlopának láthatóvá tétele", // {0} column name, {1} question name
      // [Auto-translated] "make column {0} of question {1} enable"
      column_enableText: "A kérdés {0} oszlopának engedélyezése {1} engedélyezése", // {0} column name, {1} question name
      // [Auto-translated] "make column {0} of question {1} required"
      column_requireText: "Tegye kötelezővé a kérdés {0} oszlopát {1}", // {0} column name, {1} question name
      // [Auto-translated] "reset cell value for column: {0}"
      column_resetValueText: "Az oszlop cellaértékének visszaállítása: {0}", // {0} column name
      // [Auto-translated] "assign cell value: {1} to column: {0}"
      column_setValueText: "Cellaérték hozzárendelése: {1} oszlophoz: {0}", // {0} column name and {1} setValueExpression
      // [Auto-translated] "An expression whose result will be assigned to the target question."
      setValueExpressionPlaceholder: "Olyan kifejezés, amelynek eredménye a célkérdéshez lesz rendelve.",
      // [Auto-translated] "Enter a value..."
      calculatedValuePlaceholder: "Írj be egy értéket...",
      // [Auto-translated] "survey becomes completed"
      trigger_completeText: "A felmérés befejeződött",
      // [Auto-translated] "set into question: {0} value {1}"
      trigger_setvalueText: "Kérdéses érték: {0} érték {1}", // {0} question name, {1} setValue
      // "clear question value: {0}"
      trigger_setvalueEmptyText: "Kérdésérték törlése: {0}", // {0} question name
      // [Auto-translated] "copy into question: {0} value from question {1}"
      trigger_copyvalueText: "Másolás kérdésbe: {0} kérdés értéke {1}", // {0} and {1} question names
      // [Auto-translated] "survey skip to the question {0}"
      trigger_skipText: "felmérés ugrás a kérdésre {0}", // {0} question name
      // [Auto-translated] "run expression: '{0}'"
      trigger_runExpressionText1: "Run kifejezés: '{0}'", // {0} the expression
      // [Auto-translated] " and set its result into question: {0}"
      trigger_runExpressionText2: " és megkérdőjelezi annak eredményét: {0}", // {0} question name
      // "show custom text for the \"Thank You\" page."
      completedHtmlOnConditionText: "egyéni szöveg megjelenítése a \"Köszönöm oldalhoz\".",
      // [Auto-translated] "All Questions"
      showAllQuestions: "Minden kérdés",
      // [Auto-translated] "All Action Types"
      showAllActionTypes: "Minden művelettípus",
      // [Auto-translated] "Condition(s)"
      conditions: "Állapot(ok)",
      // [Auto-translated] "Action(s)"
      actions: "Művelet(ek)",
      // [Auto-translated] "Define action(s)"
      actionsEditorTitle: "Művelet(ek) meghatározása",
      // [Auto-translated] "Delete Action"
      deleteAction: "Művelet törlése",
      // [Auto-translated] "Add Action"
      addNewAction: "Művelet hozzáadása",
      // [Auto-translated] "Select action..."
      selectedActionCaption: "Válassza ki a műveletet...",
      // [Auto-translated] "The logic expression is empty or invalid. Please correct it."
      expressionInvalid: "A logikai kifejezés üres vagy érvénytelen. Kérjük, javítsa ki.",
      // [Auto-translated] "Please fix issues in your action(s)."
      actionInvalid: "Kérjük, javítsa ki a problémákat a művelet(ek)ben.",
      // [Auto-translated] "Logical rules are incomplete"
      uncompletedRule_title: "A logikai szabályok hiányosak",
      // [Auto-translated] "You have not completed some of the logical rules. If you leave the tab now, the changes will be lost. Do you still want to leave the tab without completing the changes?"
      uncompletedRule_text: "Nem teljesített néhány logikai szabályt. Ha most elhagyja a lapot, a módosítások elvesznek. Továbbra is el akarja hagyni a lapot a módosítások végrehajtása nélkül?",
      // [Auto-translated] "Yes"
      uncompletedRule_apply: "Igen",
      // [Auto-translated] "No, I want to complete the rules"
      uncompletedRule_cancel: "Nem, szeretném kiegészíteni a szabályokat"
    }
  },
  // Host application variables
  vp: {
    // [Auto-translated] "Variable preset"
    selectorTitle: "Változó előbeállítás",
    // [Auto-translated] "None"
    noPreset: "Nincs",
    // [Auto-translated] "View variable values"
    view: "Változóértékek megtekintése",
    // [Auto-translated] "Variable values"
    viewTitle: "Változóértékek",
    // [Auto-translated] "Manage presets"
    edit: "Manage presets",
    // [Auto-translated] "Variable Presets"
    editorTitle: "Változó előbeállítások",
    // [Auto-translated] "Preset"
    presetName: "Előbeállítás",
    // [Auto-translated] "Description"
    presetDescription: "Leírás",
    // [Auto-translated] "Add preset"
    addPreset: "Előbeállítás hozzáadása",
    // [Auto-translated] "New preset"
    newPresetName: "Új előbeállítás",
    // [Auto-translated] "Delete preset"
    deletePreset: "Delete preset",
    // [Auto-translated] "Back"
    back: "Hátra",
    // [Auto-translated] "A preset with this name already exists"
    presetNameIsNotUnique: "Már létezik egy előbeállítás ezzel a nevgel",
    // [Auto-translated] "Enter a preset name"
    presetNameIsEmpty: "Írj be egy előbeállított nevet",
    // [Auto-translated] "Preset"
    listNameColumn: "Előbeállítás",
    // [Auto-translated] "Description"
    listDescriptionColumn: "Leírás"
  },
  // AI assistant for expressions and conditions
  aiex: {
    // [Auto-translated] "Expression Assistant"
    title: "Expresszációs asszisztens",
    // [Auto-translated] "Write with AI"
    actionTitle: "Írj MI-vel",
    // [Auto-translated] "Describe what the expression should do"
    promptTitle: "Írd le, mit kell csinálnia a kifejezésnek",
    // [Auto-translated] "For example: show this question when the respondent is 18 or older"
    promptPlaceholder: "Például: mutassuk meg ezt a kérdést, ha a válaszadó 18 éves vagy idősebb",
    // [Auto-translated] "Describe the condition in words"
    promptLineTitle: "Írja le az állapotot szavakkal",
    // [Auto-translated] "Generate"
    generate: "Generálj",
    // [Auto-translated] "Refine"
    refine: "Finomítás",
    // [Auto-translated] "Explain"
    explain: "Magyarázd el",
    // [Auto-translated] "Stop"
    stop: "Állj meg",
    // [Auto-translated] "Accept"
    accept: "Elfogadom",
    // [Auto-translated] "Reject"
    reject: "Elutasítás",
    // [Auto-translated] "Apply fix: {0}"
    applyFix: "Javítás alkalmazása: {0}",
    // [Auto-translated] "Current expression"
    currentExpression: "Jelenlegi kifejezés",
    // [Auto-translated] "Suggested expression"
    newExpression: "Javasolt kifejezés",
    // [Auto-translated] "Reads as"
    readsAs: "Így olvasható:",
    // [Auto-translated] "The assistant's explanation"
    explanation: "Az asszisztens magyarázata",
    // [Auto-translated] "Check results"
    findings: "Eredmények ellenőrzése",
    // [Auto-translated] "Error"
    severityError: "Hiba",
    // [Auto-translated] "Warning"
    severityWarning: "Figyelem",
    // [Auto-translated] "Info"
    severityInfo: "Információ",
    // [Auto-translated] "in \"{0}\""
    inAction: "a \"{0}\" című filmben",
    // [Auto-translated] "Describe the expression and select Generate."
    statusReady: "Írja le az expressziációt, és válassza a Generálást.",
    // [Auto-translated] "Waiting for the assistant..."
    statusLoading: "Várva az asszisztensre...",
    // [Auto-translated] "The request was cancelled."
    statusCancelled: "A kérést törölték.",
    // [Auto-translated] "The assistant reported: {0}"
    statusError: "Az asszisztens így jelentett: {0}",
    // [Auto-translated] "The assistant did not suggest an expression."
    statusEmpty: "Az asszisztens nem javasolt kifejezést.",
    // [Auto-translated] "Review the suggested expression."
    statusReview: "Nézd át a javasolt kifejezést.",
    // [Auto-translated] "The assistant explained the current expression."
    statusExplained: "Az asszisztens elmagyarázta a jelenlegi arckifejezést.",
    // [Auto-translated] "The suggested expression has errors and cannot be accepted."
    blockedByErrors: "A javasolt kifejezés hibákkal rendelkezik, és nem fogadható el.",
    // [Auto-translated] "The suggested expression could not be checked for every place it is written to, so it cannot be accepted."
    notChecked: "A javasolt kifejezést nem lehet minden helyen ellenőrizni, ahol írják, így nem fogadható el.",
    // [Auto-translated] "Add an action to the rule before asking the assistant."
    noActions: "Mielőtt megkérdezed az asszisztenst, adj hozzá egy műveletet.",
    // [Auto-translated] "The first suggestion had errors and was corrected automatically."
    fixedAutomatically: "Az első javaslat hibákkal bírt, és automatikusan kijavították."
  },
  // Property Editors
  pe: {
    panel: {
      // [Auto-translated] "Panel name"
      name: "Panel neve",
      // [Auto-translated] "Panel title"
      title: "Panel címe",
      // [Auto-translated] "Panel description"
      description: "Panel leírása",
      // [Auto-translated] "Make the panel visible if"
      visibleIf: "A panel láthatóvá tétele, ha",
      // [Auto-translated] "Make the panel required if"
      requiredIf: "Tegye szükségessé a panelt, ha",
      // [Auto-translated] "Question order within the panel"
      questionOrder: "Kérdések sorrendje a panelen belül",
      // [Auto-translated] "Move the panel to page"
      page: "A panel áthelyezése oldalra",
      // [Auto-translated] "Display the panel on a new line"
      startWithNewLine: "A panel megjelenítése új sorban",
      // [Auto-translated] "Panel collapse state"
      state: "Panel összecsukási állapota",
      // [Auto-translated] "Inline panel width"
      width: "Soros panel szélessége",
      // [Auto-translated] "Minimum panel width"
      minWidth: "Minimális panelszélesség",
      // [Auto-translated] "Maximum panel width"
      maxWidth: "Maximális panelszélesség",
      // [Auto-translated] "Number this panel"
      showNumber: "Számozza ezt a panelt"
    },
    panellayoutcolumn: {
      // [Auto-translated] "Effective width, %"
      effectiveWidth: "Effektív szélesség, %",
      // [Auto-translated] "Question title width, px"
      questionTitleWidth: "Kérdés címének szélessége, px"
    },
    paneldynamic: {
      // [Auto-translated] "Panel name"
      name: "Panel neve",
      // [Auto-translated] "Panel title"
      title: "Panel címe",
      // [Auto-translated] "Panel description"
      description: "Panel leírása",
      // [Auto-translated] "Entry display mode"
      displayMode: "Belépési megjelenítési mód",
      // [Auto-translated] "Make the panel visible if"
      visibleIf: "A panel láthatóvá tétele, ha",
      // [Auto-translated] "Make the panel required if"
      requiredIf: "Tegye szükségessé a panelt, ha",
      // [Auto-translated] "Move the panel to page"
      page: "A panel áthelyezése oldalra",
      // [Auto-translated] "Display the panel on a new line"
      startWithNewLine: "A panel megjelenítése új sorban",
      // [Auto-translated] "Panel collapse state"
      state: "Panel összecsukási állapota",
      // [Auto-translated] "Inline panel width"
      width: "Szövegközi panel szélessége",
      // [Auto-translated] "Minimum panel width"
      minWidth: "Minimális panelszélesség",
      // [Auto-translated] "Maximum panel width"
      maxWidth: "Maximális panelszélesség",
      // [Auto-translated] "Confirm entry removal"
      confirmDelete: "Bejegyzés eltávolításának megerősítése",
      // [Auto-translated] "Entry description pattern"
      templateDescription: "Bejegyzés leírási mintája",
      // [Auto-translated] "Entry title pattern"
      templateTitle: "Bejegyzés címmintája",
      // [Auto-translated] "Entry title placeholder"
      templateTitlePlaceholder: "Entry title helykitöltő",
      // [Auto-translated] "Empty panel text"
      noEntriesText: "Üres panelszöveg",
      // [Auto-translated] "Tab title pattern"
      templateTabTitle: "Lapcím mintája",
      // [Auto-translated] "Tab title placeholder"
      tabTitlePlaceholder: "Lapcím helyőrzője",
      // [Auto-translated] "Make an individual entry visible if"
      templateVisibleIf: "Tegye láthatóvá az egyes bejegyzéseket, ha",
      // [Auto-translated] "Number the panel"
      showNumber: "A panel számozása",
      // [Auto-translated] "Panel title alignment"
      titleLocation: "Panelcím igazítása",
      // [Auto-translated] "Panel description alignment"
      descriptionLocation: "Panel leírás igazítása",
      // [Auto-translated] "Question title alignment"
      templateQuestionTitleLocation: "Kérdés címének igazítása",
      // [Auto-translated] "Question title width"
      templateQuestionTitleWidth: "Kérdés címének szélessége",
      // [Auto-translated] "Error message alignment"
      templateErrorLocation: "Hibaüzenetek igazítása",
      // [Auto-translated] "New entry location"
      newPanelPosition: "Új belépési hely",
      // [Auto-translated] "Entries per page"
      pageSize: "Bejegyzések oldalonként",
      // [Auto-translated] "Allow users to sort entries"
      allowSort: "Engedd a felhasználók a bejegyzések rendezésére",
      // [Auto-translated] "Prevent duplicate responses in the following question"
      keyName: "Ismétlődő válaszok elkerülése a következő kérdésben"
    },
    question: {
      // [Auto-translated] "Question name"
      name: "Kérdés neve",
      // [Auto-translated] "Question title"
      title: "Kérdés címe",
      // [Auto-translated] "Question description"
      description: "Kérdés leírása",
      // [Auto-translated] "Show the title and description"
      showTitle: "A cím és a leírás megjelenítése",
      // [Auto-translated] "Make the question visible if"
      visibleIf: "Tegye láthatóvá a kérdést, ha",
      // [Auto-translated] "Make the question required if"
      requiredIf: "Tegye kötelezővé a kérdést, ha",
      // [Auto-translated] "Move the question to page"
      page: "A kérdés áthelyezése az oldalra",
      // [Auto-translated] "Question box collapse state"
      state: "Kérdésmező összecsukási állapota",
      // [Auto-translated] "Number this question"
      showNumber: "Számozza meg ezt a kérdést",
      // [Auto-translated] "Question title alignment"
      titleLocation: "Kérdés címének igazítása",
      // [Auto-translated] "Question description alignment"
      descriptionLocation: "Kérdés leírás igazítása",
      // [Auto-translated] "Error message alignment"
      errorLocation: "Hibaüzenetek igazítása",
      // [Auto-translated] "Increase the inner indent"
      indent: "A belső behúzás növelése",
      // [Auto-translated] "Inline question width"
      width: "Szövegközi kérdés szélessége",
      // [Auto-translated] "Minimum question width"
      minWidth: "Minimális kérdésszélesség",
      // [Auto-translated] "Maximum question width"
      maxWidth: "Maximális kérdésszélesség",
      // [Auto-translated] "Update input field value"
      textUpdateMode: "Beviteli mező értékének frissítése"
    },
    signaturepad: {
      // [Auto-translated] "Signature area width"
      signatureWidth: "Aláírási terület szélessége",
      // [Auto-translated] "Signature area height"
      signatureHeight: "Aláírási terület magassága",
      // [Auto-translated] "Auto-scale the signature area"
      signatureAutoScaleEnabled: "Az aláírási terület automatikus méretezése",
      // [Auto-translated] "Show a placeholder within signature area"
      showPlaceholder: "Helyőrző megjelenítése az aláírási területen belül",
      // [Auto-translated] "Placeholder text"
      placeholder: "Helyőrző szöveg",
      // [Auto-translated] "Placeholder text in read-only or preview mode"
      placeholderReadOnly: "Helyőrző szöveg írásvédett vagy előnézeti módban",
      // [Auto-translated] "Show the Clear button within signature area"
      allowClear: "A Törlés gomb megjelenítése az aláírási területen belül",
      // [Auto-translated] "Minimum stroke width"
      penMinWidth: "Minimális körvonalszélesség",
      // [Auto-translated] "Maximum stroke width"
      penMaxWidth: "Maximális körvonalszélesség",
      // [Auto-translated] "Stroke color"
      penColor: "Körvonal színe"
    },
    comment: {
      // [Auto-translated] "Input field height (in lines)"
      rows: "Beviteli mező magassága (sorokban)"
    },
    // "Question numbering"
    showQuestionNumbers: "Kérdés számának mutatása",
    // "Question indexing type"
    questionStartIndex: "Kérdés kezdőindexe (1, 2 vagy 'A', 'a')",
    expression: {
      // [Auto-translated] "Expression name"
      name: "Kifejezés neve",
      // [Auto-translated] "Expression title"
      title: "Kifejezés címe",
      // [Auto-translated] "Expression description"
      description: "Kifejezés leírása",
      // [Auto-translated] "Expression"
      expression: "Kifejezés"
    },
    trigger: {
      // [Auto-translated] "Expression"
      expression: "Kifejezés"
    },
    calculatedvalue: {
      // [Auto-translated] "Expression"
      expression: "Kifejezés"
    },
    filter: {
      // [Auto-translated] "Question to filter"
      targetQuestion: "Szűrendő kérdés",
      // [Auto-translated] "Filter fields"
      fields: "Mezők szűrése",
      // [Auto-translated] "Show quick filters"
      showQuickFilters: "Gyors szűrők megjelenítése",
      // [Auto-translated] "Show search bar"
      showSearchBar: "Keresősáv megjelenítése",
      // [Auto-translated] "Fields to search"
      searchFields: "Keresendő mezők",
      // [Auto-translated] "Search placeholder text"
      searchPlaceholder: "Helyőrző szöveg keresése",
      // [Auto-translated] "Show the All Filters button"
      showAllFiltersButton: "Az Összes szűrő gomb megjelenítése",
      // [Auto-translated] "Filter presets"
      presets: "Előbeállítások szűrője",
      // [Auto-translated] "Default preset"
      defaultPreset: "Alapértelmezett előbeállítás",
      // [Auto-translated] "Show presets"
      showPresets: "Előbeállítások megjelenítése",
      // [Auto-translated] "Allow users to edit presets"
      allowEditPresets: "Lehetővé teszi a felhasználók számára az előbeállítások szerkesztését",
      // [Auto-translated] "Allow users to add presets"
      allowAddPresets: "Engedélyezze a felhasználók számára előbeállítások hozzáadását",
      // [Auto-translated] "Allow users to delete presets"
      allowDeletePresets: "Engedélyezze a felhasználók számára az előbeállítások törlését"
    },
    filterpreset: {
      // [Auto-translated] "Preset name"
      name: "Előbeállítás név",
      // [Auto-translated] "Preset title"
      title: "Előre beállított cím",
      // [Auto-translated] "Filter expression"
      expression: "Szűrőkifejezés",
      // [Auto-translated] "Allow users to edit this preset"
      allowEdit: "Engedélyezze a felhasználók számára az előbeállítás szerkesztését",
      // [Auto-translated] "Allow users to delete this preset"
      allowDelete: "Engedélyezze a felhasználók számára az előbeállítás törlését"
    },
    filterfield: {
      // [Auto-translated] "Field name"
      name: "Mezőnév",
      // [Auto-translated] "Field title"
      title: "Mezőnybeli cím",
      // [Auto-translated] "Available operators"
      operators: "Elérhető operátorok",
      // [Auto-translated] "Show in quick filters"
      showInQuickFilters: "Gyors szűrők megjelenítése"
    },
    sortcriterion: {
      // [Auto-translated] "Sort by"
      field: "Rendezd",
      // [Auto-translated] "Order"
      direction: "Rend"
    },
    urlconditionitem: {
      // [Auto-translated] "Expression"
      expression: "Kifejezés"
    },
    htmlconditionitem: {
      // [Auto-translated] "Expression"
      expression: "Kifejezés"
    },
    // survey templates
    survey: {
      // [Auto-translated] "Survey title"
      title: "Felmérés címe",
      // [Auto-translated] "Survey description"
      description: "A felmérés leírása",
      // [Auto-translated] "Make the survey read-only"
      readOnly: "A felmérés írásvédetté tétele",
      // [Auto-translated] "Regional formats"
      regionalFormat: "Regionális formátumok"
    },
    page: {
      // [Auto-translated] "Page name"
      name: "Oldal neve",
      // [Auto-translated] "Page title"
      title: "Oldal címe",
      // [Auto-translated] "Page description"
      description: "Oldal leírása",
      // [Auto-translated] "Make the page visible if"
      visibleIf: "Tegye láthatóvá az oldalt, ha",
      // [Auto-translated] "Make the page required if"
      requiredIf: "Az oldal kötelezővé tétele, ha",
      // [Auto-translated] "Time limit to complete the page"
      timeLimit: "Az oldal befejezésének határideje",
      // [Auto-translated] "Question order on the page"
      questionOrder: "Kérdések sorrendje az oldalon"
    },
    matrixdropdowncolumn: {
      // [Auto-translated] "Column name"
      name: "Oszlop neve",
      // [Auto-translated] "Column title"
      title: "Oszlop címe",
      // [Auto-translated] "Prevent duplicate responses"
      isUnique: "Az ismétlődő válaszok megakadályozása",
      // [Auto-translated] "Column width"
      width: "Oszlopszélesség",
      // [Auto-translated] "Minimum column width"
      minWidth: "Minimális oszlopszélesség",
      // [Auto-translated] "Input field height (in lines)"
      rows: "Beviteli mező magassága (sorokban)",
      // [Auto-translated] "Make the column visible if"
      visibleIf: "Tegye láthatóvá az oszlopot, ha",
      // [Auto-translated] "Make the column required if"
      requiredIf: "Tegye kötelezővé az oszlopot, ha",
      // [Auto-translated] "Each option in a separate column"
      showInMultipleColumns: "Minden beállítás külön oszlopban",
      // [Auto-translated] "Allow sorting by this column"
      allowSort: "Engedélyezzük a rendezést ezen oszlop szerint"
    },
    matrixcolumn: {
      // [Auto-translated] "Clear others in the same row"
      isExclusive: "Törölje az ugyanabban a sorban lévő többi elemet"
    },
    multipletextitem: {
      // [Auto-translated] "Name"
      name: "Név",
      // [Auto-translated] "Title"
      title: "Cím"
    },
    masksettings: {
      // [Auto-translated] "Save masked value in survey results"
      saveMaskedValue: "Maszkolt érték mentése a felmérés eredményeiben"
    },
    regionalformat: {
      // [Auto-translated] "Region"
      locale: "Régió",
      // [Auto-translated] "Date pattern"
      datePattern: "Dátummintázat",
      // [Auto-translated] "Time pattern"
      timePattern: "Időzítési mintázat",
      // [Auto-translated] "Decimal separator"
      decimalSeparator: "Tizedelválasztó",
      // [Auto-translated] "Thousands separator"
      thousandsSeparator: "Több ezer elválasztó",
      // [Auto-translated] "Currency symbol"
      currencySymbol: "Valuta szimbólum",
      // [Auto-translated] "Currency pattern"
      currencyPattern: "Valuta mintázata"
    },
    patternmask: {
      // [Auto-translated] "Value pattern"
      pattern: "Értékminta"
    },
    datetimemask: {
      // [Auto-translated] "Minimum value"
      min: "Minimális érték",
      // [Auto-translated] "Maximum value"
      max: "Maximális érték"
    },
    numericmask: {
      // [Auto-translated] "Allow negative values"
      allowNegativeValues: "Negatív értékek engedélyezése",
      // [Auto-translated] "Thousands separator"
      thousandsSeparator: "Több ezer szeparátor",
      // [Auto-translated] "Decimal separator"
      decimalSeparator: "Tizedeselválasztó",
      // [Auto-translated] "Value precision"
      precision: "Érték pontossága",
      // [Auto-translated] "Show trailing zeros"
      showTrailingZeros: "A mögöttes nullák megjelenítése",
      // [Auto-translated] "Minimum value"
      min: "Minimális érték",
      // [Auto-translated] "Maximum value"
      max: "Maximális érték"
    },
    currencymask: {
      // [Auto-translated] "Currency symbol"
      currencySymbol: "Valuta szimbólum",
      // [Auto-translated] "Currency pattern"
      currencyPattern: "Valuta mintázata"
    },
    // [Auto-translated] "Clear others when selected"
    isExclusive: "Mások törlése, ha ki van jelölve",
    // [Auto-translated] "Display both text and value"
    showValue: "Szöveg és érték megjelenítése",
    // [Auto-translated] "Require user to enter a comment"
    isCommentRequired: "Megjegyzés megadásának megkövetelése a felhasználótól",
    // "Display area height"
    imageHeight: "Kép magassága",
    // "Display area width"
    imageWidth: "Kép szélessége",
    // "Join identifier"
    valueName: "Érték megnevezése",
    // [Auto-translated] "Default display value for dynamic texts"
    defaultDisplayValue: "Dinamikus szövegek alapértelmezett megjelenítési értéke",
    // [Auto-translated] "Label alignment"
    rateDescriptionLocation: "Feliratigazítás",
    // [Auto-translated] "Cell error message alignment"
    cellErrorLocation: "Cellahibaüzenet igazítása",
    // [Auto-translated] "Enabled"
    enabled: "Engedélyezve",
    // [Auto-translated] "Disabled"
    disabled: "Fogyatékos",
    // [Auto-translated] "Inherit"
    inherit: "Örököl",
    // [Auto-translated] "Clear"
    clear: "Világos",
    // [Auto-translated] "Set"
    set: "Beállít",
    // [Auto-translated] "Change"
    change: "Változás",
    // "Close"
    close: "Bezárás",
    // "Delete"
    delete: "Eltávolítás",
    // "Add New"
    addNew: "Új felvétele",
    // "Click to add an item..."
    addItem: "Kattintson egy elem felvételéhez...",
    // [Auto-translated] "Click to remove the item..."
    removeItem: "Kattintson az elem eltávolításához...",
    // [Auto-translated] "Add {0}"
    addItemAriaLabel: "Add {0}",
    // [Auto-translated] "Remove {0}"
    removeItemAriaLabel: "Távolítsd {0}",
    // [Auto-translated] "Drag the item"
    dragItem: "Húzza az elemet",
    // [Auto-translated] "Expand nested choices"
    expandNestedChoices: "Bővítsd a bészkelő lehetőségeket",
    // [Auto-translated] "Collapse nested choices"
    collapseNestedChoices: "Összerakás egymásba helyezett választások",
    // [Auto-translated] "Expand nested choices of {0}"
    expandNestedChoicesAriaLabel: "Bővítsd az egymásba ágyazott {0}",
    // [Auto-translated] "Collapse nested choices of {0}"
    collapseNestedChoicesAriaLabel: "Összeomlás {0}",
    // [Auto-translated] "Show description"
    showDescription: "Műsorleírás",
    // [Auto-translated] "Hide description"
    hideDescription: "Rejtőzködés leírása",
    // "Edit"
    edit: "Szerkesztés",
    // [Auto-translated] "Done"
    doneEditing: "Kész",
    // [Auto-translated] "Value is empty"
    emptyValue: "Az érték üres",
    // "Manual Entry"
    fastEntry: "Gyors felvétel",
    // "Value '{0}' is not unique"
    fastEntryNonUniqueError: "A \"{0}\" érték nem egyedi",
    // [Auto-translated] "Please limit the number of items from {0} to {1}"
    fastEntryChoicesCountError: "Kérjük, korlátozza a tételek számát {0} és {1} között",
    // [Auto-translated] "Please enter at least {0} items"
    fastEntryChoicesMinCountError: "Kérjük, adjon meg legalább {0} elemet",
    // [Auto-translated] "Enter the list of choice options and their IDs in the following format:\n\nid|option\n\nA choice option ID is not visible to respondents and can be used in conditional rules."
    fastEntryPlaceholder: "Adja meg a választási lehetőségek listáját és azonosítóit a következő formátumban:\n\nid|opció\n\nA választási lehetőség azonosítója nem látható a válaszadók számára, és feltételes szabályokban használható.",
    // [Auto-translated] "Please select the action"
    conditionActionEmpty: "Kérjük, válassza ki a műveletet",
    // "Select a question..."
    conditionSelectQuestion: "Válasszon kérdést...",
    // [Auto-translated] "Select a page..."
    conditionSelectPage: "Válasszon ki egy oldalt...",
    // [Auto-translated] "Select a panel..."
    conditionSelectPanel: "Válasszon egy panelt...",
    // "Press ctrl+space to get expression completion hint"
    aceEditorHelp: "Nyomja meg a ctrl+space billentyűkombinációt a kifejezés befejezésére vonatkozó segítségért.",
    // [Auto-translated] "Preview answers before submitting"
    showPreviewBeforeComplete: "Válaszok előnézete beküldés előtt",
    // [Auto-translated] "Enabled by a condition"
    overridingPropertyPrefix: "Feltétel által engedélyezve",
    // [Auto-translated] "Reset"
    resetToDefaultCaption: "Átszed",
    // "Please enter a value"
    propertyIsEmpty: "Kérem adjon meg egy értéket",
    // [Auto-translated] "Please enter a unique value"
    propertyIsNoUnique: "Kérjük, adjon meg egy egyedi értéket",
    // [Auto-translated] "Please enter a unique name"
    propertyNameIsNotUnique: "Kérjük, adjon meg egy egyedi nevet",
    // "Do not use reserved words: \"item\", \"choice\", \"panel\", \"row\"."
    propertyNameIsIncorrect: "Ne használjon fenntartott szavakat: \"elem\", \"választás\", \"panel\", \"sor\".",
    // [Auto-translated] "No items"
    listIsEmpty: "Nincsenek tárgyak",
    // [Auto-translated] "No choices"
    "listIsEmpty@choices": "Nincs választási lehetőség",
    // [Auto-translated] "No custom rating values"
    "listIsEmpty@rateValues": "Nincsenek egyedi értékelési értékek",
    // [Auto-translated] "No custom labels"
    "listIsEmpty@customLabels": "Nincs egyedi címkék",
    // [Auto-translated] "No areas"
    "listIsEmpty@areas": "Nincsenek területek",
    // [Auto-translated] "No columns"
    "listIsEmpty@columns": "Nincsenek oszlopok",
    // [Auto-translated] "No layout columns"
    "listIsEmpty@gridLayoutColumns": "Nincsenek elrendezésoszlopok",
    // [Auto-translated] "No rows"
    "listIsEmpty@rows": "Nincsenek sorok",
    // [Auto-translated] "No validation rules"
    "listIsEmpty@validators": "Nincsenek validációs szabályok",
    // [Auto-translated] "No custom variables"
    "listIsEmpty@calculatedValues": "Nincsenek egyedi változók",
    // [Auto-translated] "No triggers"
    "listIsEmpty@triggers": "Nincsenek kiváltó tényezők",
    // [Auto-translated] "No conditional markup"
    "listIsEmpty@completedHtmlOnCondition": "Nincs feltételes jelölés",
    // [Auto-translated] "No links"
    "listIsEmpty@navigateToUrlOnCondition": "Nincsenek linkek",
    // [Auto-translated] "No pages"
    "listIsEmpty@pages": "Nincsenek oldalak",
    // [Auto-translated] "No sort levels"
    "listIsEmpty@sortCriteria": "Nincsenek sortozási szintek",
    // [Auto-translated] "No presets"
    "listIsEmpty@filterPresets": "Nincsenek előbeállítások",
    // [Auto-translated] "No fields"
    "listIsEmpty@filterFields": "Nincsenek mezők",
    // [Auto-translated] "Add choice"
    "addNew@choices": "Választási lehetőségek hozzáadása",
    // [Auto-translated] "Add rating value"
    "addNew@rateValues": "Érték hozzáadása",
    // [Auto-translated] "Add label"
    "addNew@customLabels": "Címkét adj hozzá",
    // [Auto-translated] "Add area"
    "addNew@areas": "Terület hozzáadása",
    // [Auto-translated] "Add column"
    "addNew@columns": "Oszlop hozzáadása",
    // [Auto-translated] "Add row"
    "addNew@rows": "Sor hozzáadása",
    // [Auto-translated] "Add rule"
    "addNew@validators": "Add szabályt",
    // [Auto-translated] "Add variable"
    "addNew@calculatedValues": "Add hozzá változót",
    // [Auto-translated] "Add trigger"
    "addNew@triggers": "Add hozzá trigger",
    // [Auto-translated] "Add markup"
    "addNew@completedHtmlOnCondition": "Add hozzá a jelölést",
    // [Auto-translated] "Add link"
    "addNew@navigateToUrlOnCondition": "Link hozzáadása",
    // [Auto-translated] "Add page"
    "addNew@pages": "Oldal hozzáadása",
    // [Auto-translated] "Add sort level"
    "addNew@sortCriteria": "Szűrési szint hozzáadása",
    // [Auto-translated] "Add preset"
    "addNew@filterPresets": "Előbeállítás hozzáadása",
    // [Auto-translated] "Add field"
    "addNew@filterFields": "Mező hozzáadása",
    // "Value"
    value: "Érték",
    // "Text"
    text: "Szöveg",
    // "Image or video file URL"
    imageLink: "Kép URL",
    // [Auto-translated] "URL"
    url: "URL",
    // "Path to data"
    path: "Útvonal",
    choicesbyurl: {
      // [Auto-translated] "Web service URL"
      url: "Webszolgáltatás URL-címe",
      // [Auto-translated] "Get value to store from the following property"
      valueName: "Tárolandó érték lekérése a következő tulajdonságból"
    },
    // "Get value to display from the following property"
    titleName: "Cím megnevezése",
    // [Auto-translated] "Get file URLs from the following property"
    imageLinkName: "Fájl URL-címek lekérése a következő tulajdonból",
    // [Auto-translated] "Accept empty response"
    allowEmptyResponse: "Üres válasz elfogadása",
    // [Auto-translated] "Survey Title"
    surveyTitlePlaceholder: "Felmérés címe",
    // [Auto-translated] "Page {num}"
    pageTitlePlaceholder: "Oldal {num}",
    // [Auto-translated] "Panel Title"
    panelTitlePlaceholder: "Panel címe",
    // [Auto-translated] "Start Page"
    startPageTitlePlaceholder: "Kezdőlap",
    // [Auto-translated] "Description"
    descriptionPlaceholder: "Leírás: __________",
    // [Auto-translated] "Description"
    surveyDescriptionPlaceholder: "Leírás: __________",
    // [Auto-translated] "Description"
    pageDescriptionPlaceholder: "Leírás: __________",
    // [Auto-translated] "Wrap choices"
    textWrapEnabled: "Tördelési lehetőségek",
    // "Enable the \"Other\" option"
    showOtherItem: "Rendelkezik egyéb értékkel",
    // "Rename the \"Other\" option"
    otherText: "Az egyéb érték szövege",
    // [Auto-translated] "Enable the \"None\" option"
    showNoneItem: "Engedélyezze a \"Nincs\" opciót",
    // [Auto-translated] "Enable the \"Refuse to Answer\" option"
    showRefuseItem: "Engedélyezze a \"Válaszadás megtagadása\" opciót",
    // [Auto-translated] "Enable the \"Don't Know\" option"
    showDontKnowItem: "Engedélyezze a \"Nem tudom\" opciót",
    // [Auto-translated] "Rename the \"None\" option"
    noneText: "Nevezze át a \"Nincs\" opciót",
    // [Auto-translated] "Enable the \"Select All\" option"
    showSelectAllItem: "Engedélyezze az \"Összes kijelölése\" opciót",
    // [Auto-translated] "Rename the \"Select All\" option"
    selectAllText: "Nevezze át az \"Összes kijelölése\" opciót",
    // [Auto-translated] "Minimum value for auto-generated items"
    choicesMin: "Az automatikusan létrehozott elemek minimális értéke",
    // [Auto-translated] "Maximum value for auto-generated items"
    choicesMax: "Az automatikusan létrehozott elemek maximális értéke",
    // [Auto-translated] "Step value for auto-generated items"
    choicesStep: "Lépés értéke az automatikusan létrehozott elemekhez",
    // "Name"
    name: "Megnevezés",
    // "Title"
    title: "Cím",
    // "Cell input type"
    cellType: "Cellatípus",
    // "Column count"
    colCount: "Oszlopok száma",
    // "Choice order"
    choicesOrder: "Válassza ki a lehetőséget rendezését",
    // [Auto-translated] "Allow custom choices"
    allowCustomChoices: "Egyéni választások engedélyezése",
    // [Auto-translated] "\"Create Custom Choice\" command text"
    createCustomChoiceText: "\"Egyedi választás létrehozása\" parancs szöveg",
    // "Visible"
    visible: "Látható?",
    // "Required"
    isRequired: "Kötelező?",
    // [Auto-translated] "Require a positive answer"
    requireTrue: "Pozitív választ kell kérni",
    // [Auto-translated] "Mark as required"
    markRequired: "Megjelölés kötelezőként",
    // [Auto-translated] "Remove the required mark"
    removeRequiredMark: "Távolítsa el a szükséges jelet",
    // [Auto-translated] "Require an answer in each row"
    eachRowRequired: "Válasz megkövetelése minden sorban",
    // [Auto-translated] "Prevent duplicate responses in rows"
    eachRowUnique: "A sorokban ismétlődő válaszok megakadályozása",
    // "Error message for required questions"
    requiredErrorText: "\"Kötelező\" hibaüzenet",
    // [Auto-translated] "Error message when Yes is required"
    requireTrueErrorText: "Hibaüzenet, ha igen szükséges",
    // "Display the question on a new line"
    startWithNewLine: "Új sorban kezdődik?",
    // "Rows"
    rows: "Sorok száma",
    // [Auto-translated] "Columns"
    cols: "Oszlopok",
    // "Placeholder text within input field"
    placeholder: "Mező kitöltőszövege",
    // "Show preview area"
    showPreview: "A kép előnézete látható?",
    // "Store file content in JSON result as text"
    storeDataAsText: "Az állomány tartalmát tárolja a JSON-ben, szövegként",
    // "Maximum file size (in bytes)"
    maxSize: "Maximális állományméret byte-ban",
    // [Auto-translated] "Maximum number of files"
    maxFiles: "Maximális fájlszám",
    // "Row count"
    rowCount: "Sorok száma",
    // [Auto-translated] "Rows per page"
    pageSize: "Sorok oldalonként",
    // [Auto-translated] "Allow users to sort rows"
    allowSort: "Engedd a felhasználók sorok rendezését",
    // [Auto-translated] "Maximum sort levels"
    maxSortLevel: "Maximális rendezési szintek",
    // [Auto-translated] "Default sort order"
    sortCriteria: "Alapértelmezett rendezési sorrend",
    // [Auto-translated] "Show sort bar"
    showSortBar: "Műsorozási sáv",
    // "Columns layout"
    columnLayout: "Oszlopok elrendezése",
    // "\"Add Row\" button alignment"
    addRowButtonLocation: "'Új sor felvétele' gomb elhelyezése",
    // [Auto-translated] "Transpose rows to columns"
    transposeData: "Sorok átültetése oszlopokba",
    // "\"Add Row\" button text"
    addRowText: "'Új sor felvétele' gomb szövege",
    // "\"Remove Row\" button text"
    removeRowText: "'Sor eltávolítása' gomb szövege",
    // [Auto-translated] "Input field title pattern"
    singleInputTitleTemplate: "Beviteli mező címmintája",
    // "Minimum rating value"
    rateMin: "Legkisebb szorzó",
    // "Maximum rating value"
    rateMax: "Legnagyobb szorzó",
    // "Step value"
    rateStep: "Szorzó lépésköze",
    // "Minimum value label"
    minRateDescription: "Legkisebb szorzó leírása",
    // "Maximum value label"
    maxRateDescription: "Legnagyobb szorzó leírása",
    // "Input type"
    inputType: "Mező típusa",
    // "Default Answer"
    defaultValue: "Alapértelmezett érték",
    // "Default texts"
    cellsDefaultRow: "Cellák alapértelmezett szövege",
    // "Maximum character limit"
    maxLength: "Maximális hossz",
    // [Auto-translated] "and"
    and: "és",
    // [Auto-translated] "or"
    or: "vagy",
    // [Auto-translated] "Remove"
    remove: "Eltávolít",
    // [Auto-translated] "Add Condition"
    addCondition: "Feltétel hozzáadása",
    // [Auto-translated] "Select a question to start configuring conditions."
    emptyLogicPopupMessage: "Válasszon ki egy kérdést a feltételek konfigurálásának megkezdéséhez.",
    // [Auto-translated] "If"
    if: "Ha",
    // [Auto-translated] "then"
    then: "akkor",
    // [Auto-translated] "Target question"
    setToName: "Célkérdés",
    // [Auto-translated] "Question to copy answer from"
    fromName: "Másolandó kérdés innen: válasz",
    // [Auto-translated] "Question to skip to"
    gotoName: "Kérdés, amelyre ugrani kell",
    // [Auto-translated] "Rule is incorrect"
    ruleIsNotSet: "A szabály helytelen",
    // [Auto-translated] "Add to the survey results"
    includeIntoResult: "Hozzáadás a felmérés eredményeihez",
    // [Auto-translated] "Calculate only on survey completion"
    calculateOnComplete: "Csak a felmérés befejezésekor számoljon",
    // "Make the title and description visible"
    showTitle: "Cím mutatása/elrejtése",
    // "Select a survey language"
    locale: "Alapértelmezett nyelv",
    // [Auto-translated] "Select device type"
    simulator: "Válassza ki az eszköz típusát",
    // [Auto-translated] "Switch to landscape orientation"
    landscapeOrientation: "Váltás fekvő tájolásra",
    // [Auto-translated] "Switch to portrait orientation"
    portraitOrientation: "Váltás álló tájolásra",
    // "Clear hidden question values"
    clearInvisibleValues: "Nemlátható értékek törlése",
    // "Limit to one response"
    cookieName: "Süti megnevezése (a kérdőív csak egyszer kitölthető)",
    // "Auto-save survey progress on page change"
    partialSendEnabled: "Kérdőív értékének küldése a következő lapra lépéskor",
    // "Save the \"Other\" option value as a separate property"
    storeOthersAsComment: "Az 'egyéb' mező értékének tárolása külön mezőben",
    // "Show page titles"
    showPageTitles: "Lapok címének mutatása",
    // "Show page numbers"
    showPageNumbers: "Lapok számának mutatása",
    // "\"Previous Page\" button text"
    pagePrevText: "'Előző lap' gomb felirata",
    // "\"Next Page\" button text"
    pageNextText: "'Következő lap' gomb felirata",
    // "\"Complete Survey\" button text"
    completeText: "'Befejezés' gomb felirata",
    // [Auto-translated] "\"Preview Answers\" button text"
    previewText: "\"Válaszok előnézete\" gomb szövege",
    // [Auto-translated] "Show the preview page in navigation"
    showPreviewInNavigation: "Előnézeti oldal megjelenítése a navigációban",
    // [Auto-translated] "Preview page title in navigation"
    previewNavigationTitle: "Oldalcím előnézete a navigációban",
    // [Auto-translated] "\"Edit Answer\" button text"
    editText: "\"Válasz szerkesztése\" gomb szövege",
    // "\"Start Survey\" button text"
    startSurveyText: "'Kezdés' gomb felirata",
    // "Show navigation buttons"
    showNavigationButtons: "Navigációs gombok mutatása (alapértelmezett navigáció)",
    // [Auto-translated] "Navigation buttons alignment"
    navigationButtonsLocation: "Navigációs gombok igazítása",
    // "Show the \"Previous Page\" button"
    showPrevButton: "'Előző lap' gomb mutatása",
    // "First page is a start page"
    firstPageIsStartPage: "Az megkezdett lap a kérdőív első oldala.",
    // "Show the \"Thank You\" page"
    showCompletePage: "Befejező szöveg mutatása a kérdőív befejezésekor",
    // "Auto-advance to the next page"
    autoAdvanceEnabled: "Minden kérdés megválaszolásakor automatikusan a következő lapra lépés",
    // [Auto-translated] "Complete the survey automatically"
    autoAdvanceAllowComplete: "A felmérés automatikus kitöltése",
    // "Show the progress bar"
    showProgressBar: "Előrehaladás-mutató megjelenítése",
    // [Auto-translated] "Progress bar alignment"
    progressBarLocation: "Folyamatjelző sáv igazítása",
    // "Question title alignment"
    questionTitleLocation: "Kérdés címének helye",
    // "Question title width"
    questionTitleWidth: "Kérdés címének szélessége",
    // "Required symbol(s)"
    requiredMark: "Kötelező szimbólum",
    // "Question title template, default is: '{no}. {require} {title}'"
    questionTitleTemplate: "Kérdés címének sablonja: '{szám}. {kötelező} {cím}'",
    // "Error message alignment"
    questionErrorLocation: "Kérdés hibaüzenetének helyzete",
    // "Focus first question on a new page"
    autoFocusFirstQuestion: "Első kérdés automatikus kijelölése lapváltás esetén",
    // [Auto-translated] "Enable choice shortcuts"
    choiceShortcutsEnabled: "Opció gyorsítványok engedélyezése",
    // [Auto-translated] "Show formatting toolbar"
    toolbarVisibility: "Formázási eszköztár megjelenítése",
    // [Auto-translated] "Show keyboard hints"
    showKeyboardHints: "Billentyűs tippek megjelenítése",
    // "Question order"
    questionOrder: "Elemek rendezése a lapon",
    // "Time limit to complete the survey"
    timeLimit: "A kérdőív kitöltésére fordítható maximális idő",
    // "Time limit to complete one page"
    timeLimitPerPage: "Egy lap kitöltésére fordítható maximális idő",
    // [Auto-translated] "Use a timer"
    showTimer: "Időzítő használata",
    // "Timer alignment"
    timerLocation: "Időzító mutatása",
    // "Timer mode"
    timerInfoMode: "Időzító módja",
    // "Enable entry addition"
    allowAddPanel: "Új panel hozzáadásának engedélyezése",
    // "Enable entry removal"
    allowRemovePanel: "Panel eltávolításának engedélyezése",
    // "\"Add Entry\" button text"
    addPanelText: "'Új panel felvétele' gomb szövege",
    // "\"Remove Entry\" button text"
    removePanelText: "'Panel eltávolítása' gomb szövege",
    // "Show all elements on one page"
    isSinglePage: "Minden elem mutatása egy lapon",
    // "HTML markup"
    html: "HTML",
    // [Auto-translated] "Answer"
    setValue: "Válasz",
    // [Auto-translated] "Storage format"
    dataFormat: "Tárolási formátum",
    // [Auto-translated] "Enable row addition"
    allowAddRows: "Sorhozzáadás engedélyezése",
    // [Auto-translated] "Enable row removal"
    allowRemoveRows: "Soreltávolítás engedélyezése",
    // [Auto-translated] "Enable row reordering"
    allowRowReorder: "Sorok átrendezésének engedélyezése",
    // [Auto-translated] "Does not apply if you specify the exact display area width or height."
    responsiveImageSizeHelp: "Nem érvényes, ha megadja a megjelenítési terület pontos szélességét vagy magasságát.",
    // [Auto-translated] "Minimum display area width"
    minImageWidth: "Minimális megjelenítési terület szélessége",
    // [Auto-translated] "Maximum display area width"
    maxImageWidth: "Maximális megjelenítési terület szélessége",
    // [Auto-translated] "Minimum display area height"
    minImageHeight: "Minimális megjelenítési terület magassága",
    // [Auto-translated] "Maximum display area height"
    maxImageHeight: "Maximális megjelenítési terület magassága",
    // "Minimum value"
    minValue: "Minimális érték",
    // "Maximum value"
    maxValue: "Maximális érték",
    // [Auto-translated] "Case insensitive"
    caseInsensitive: "Kis- és nagybetűk megkülönböztetése",
    // "Minimum length (in characters)"
    minLength: "Minimális hossz",
    // "Allow digits"
    allowDigits: "Számjegyek engedélyezése",
    // "Minimum count"
    minCount: "Minimális darabszám",
    // "Maximum count"
    maxCount: "Maximális darabszám",
    // "Regular expression"
    regex: "Reguláris kifejezés",
    surveyvalidator: {
      // [Auto-translated] "Notification message for invalid input"
      text: "Értesítési üzenet értelen bemenethez",
      // [Auto-translated] "Valid when"
      expression: "Érvényes, amikor",
      // [Auto-translated] "Notification type"
      notificationType: "Értesítés típusa",
      // [Auto-translated] "Maximum length (in characters)"
      maxLength: "Maximális hossz (karakterben)"
    },
    // [Auto-translated] "Total row header"
    totalText: "Teljes sorfejléc",
    // [Auto-translated] "Aggregation method"
    totalType: "Összesítési módszer",
    // [Auto-translated] "Total value expression"
    totalExpression: "Teljes érték kifejezés",
    // [Auto-translated] "Total value display format"
    totalDisplayStyle: "Teljes érték megjelenítési formátuma",
    // [Auto-translated] "Currency"
    totalCurrency: "Valuta",
    // [Auto-translated] "Formatted string"
    totalFormat: "Formázott karakterlánc",
    // [Auto-translated] "Survey logo"
    logo: "Felmérés logója",
    // [Auto-translated] "Survey layout"
    questionsOnPageMode: "Földmérés elrendezése",
    // [Auto-translated] "Restrict answer length"
    maxTextLength: "Válasz hosszának korlátozása",
    // [Auto-translated] "Restrict comment length"
    maxCommentLength: "Megjegyzések hosszának korlátozása",
    // [Auto-translated] "Comment area height (in lines)"
    commentAreaRows: "Megjegyzés területének magassága (sorokban)",
    // [Auto-translated] "Auto-expand text areas"
    autoGrowComment: "Szövegterületek automatikus kibontása",
    // [Auto-translated] "Allow users to resize text areas"
    allowResizeComment: "A szövegterületek átméretezésének engedélyezése a felhasználók számára",
    // "Update input field values"
    textUpdateMode: "Szöveges kérdés értékének frissítése",
    // [Auto-translated] "Input mask type"
    maskType: "Beviteli maszk típusa",
    // [Auto-translated] "Set focus on the first invalid answer"
    autoFocusFirstError: "Fókusz beállítása az első érvénytelen válaszra",
    // [Auto-translated] "Run validation"
    checkErrorsMode: "Érvényesítés futtatása",
    // [Auto-translated] "Validate empty fields on lost focus"
    validateVisitedEmptyFields: "Üres mezők ellenőrzése elveszett fókusz esetén",
    // [Auto-translated] "Redirect to an external link after submission"
    navigateToUrl: "Átirányítás külső hivatkozásra a beküldés után",
    // [Auto-translated] "Dynamic external link"
    navigateToUrlOnCondition: "Dinamikus külső hivatkozás",
    // [Auto-translated] "Markup to show if the user already filled out this survey"
    completedBeforeHtml: "Jelölés annak jelzésére, hogy a felhasználó kitöltötte-e már ezt a felmérést",
    // [Auto-translated] "\"Thank You\" page markup"
    completedHtml: "\"Köszönöm\" oldaljelölés",
    // [Auto-translated] "Dynamic \"Thank You\" page markup"
    completedHtmlOnCondition: "Dinamikus \"Köszönöm\" oldaljelölés",
    // [Auto-translated] "Markup to show while survey model is loading"
    loadingHtml: "A földmérési modell betöltése közben megjelenítendő jelölés",
    // [Auto-translated] "Comment area text"
    commentText: "Megjegyzés terület szövege",
    // [Auto-translated] "Autocomplete type"
    autocomplete: "Automatikus kiegészítés típusa",
    // "Label for \"True\""
    labelTrue: "\"Igaz\" címke",
    // "Label for \"False\""
    labelFalse: "\"Hamis\" címke",
    // "Show the Clear button"
    allowClear: "A Törlés gomb megjelenítése",
    // [Auto-translated] "Search mode"
    searchMode: "Keresési mód",
    // [Auto-translated] "Display format"
    displayStyle: "Megjelenítési formátum",
    // [Auto-translated] "Formatted string"
    format: "Formázott karakterlánc",
    // [Auto-translated] "Maximum fractional digits"
    maximumFractionDigits: "Tört számjegyek maximális száma",
    // [Auto-translated] "Minimum fractional digits"
    minimumFractionDigits: "Minimális tört számjegyek",
    // [Auto-translated] "Display grouping separators"
    useGrouping: "Csoportosítási elválasztók megjelenítése",
    // [Auto-translated] "Enable multiple file upload"
    allowMultiple: "Több fájl feltöltésének engedélyezése",
    // [Auto-translated] "Preview uploaded images"
    allowImagesPreview: "A feltöltött képek előnézete",
    // [Auto-translated] "Accepted file categories"
    acceptedCategories: "Elfogadott fájlkategóriák",
    // [Auto-translated] "Additional file extensions"
    acceptedTypes: "További fájlkiterjesztések",
    // [Auto-translated] "Wait for upload to complete"
    waitForUpload: "Várja meg, amíg a feltöltés befejeződik",
    // [Auto-translated] "Row details alignment"
    detailPanelMode: "Sorrészletek igazítása",
    // [Auto-translated] "Minimum number of rows"
    minRowCount: "Minimális sor száma",
    // [Auto-translated] "Maximum number of rows"
    maxRowCount: "Maximális sor száma",
    // [Auto-translated] "Row count expression"
    rowCountExpression: "Sorszámkifejezés",
    // "Confirm row removal"
    confirmDelete: "Sor törlésének megerősítése",
    // [Auto-translated] "Confirmation message"
    confirmDeleteText: "Megerősítő üzenet",
    // [Auto-translated] "Initial number of entries"
    panelCount: "Kezdeti bejegyzések száma",
    // [Auto-translated] "Minimum number of entries"
    minPanelCount: "Minimális nevezési szám",
    // [Auto-translated] "Maximum number of entries"
    maxPanelCount: "Bejegyzések maximális száma",
    // [Auto-translated] "Entry count expression"
    panelCountExpression: "Bejegyzésszám kifejezés",
    // [Auto-translated] "Initial entry state"
    panelsState: "Kezdeti belépési állapot",
    // [Auto-translated] "\"Previous Entry\" button text"
    prevPanelText: "\"Előző bejegyzés\" gomb szövege",
    // [Auto-translated] "\"Next Entry\" button text"
    nextPanelText: "\"Következő bejegyzés\" gomb szövege",
    // [Auto-translated] "\"Remove Entry\" button alignment"
    removePanelButtonLocation: "\"Bejegyzés eltávolítása\" gombigazítás",
    // [Auto-translated] "Hide the question if it has no rows"
    hideIfRowsEmpty: "A kérdés elrejtése, ha nincsenek sorai",
    // [Auto-translated] "Hide columns if there are no rows"
    hideColumnsIfEmpty: "Oszlopok elrejtése, ha nincsenek sorok",
    // [Auto-translated] "Custom rating values"
    rateValues: "Egyéni értékelési értékek",
    // [Auto-translated] "Rating count"
    rateCount: "Értékelések száma",
    // [Auto-translated] "Rating configuration"
    autoGenerate: "Minősítés konfigurációja",
    slider: {
      // [Auto-translated] "Min value"
      min: "Minimális érték",
      // [Auto-translated] "Max value"
      max: "Maximális érték",
      // [Auto-translated] "Step value"
      step: "Lépés értéke",
      // [Auto-translated] "Show scale labels"
      showLabels: "Léptékfeliratok megjelenítése",
      // [Auto-translated] "Show tooltips"
      tooltipVisibility: "Eszköztippek megjelenítése",
      // [Auto-translated] "Allow thumb crossing"
      allowSwap: "Hüvelykujj keresztezésének engedélyezése",
      // [Auto-translated] "Number of auto-generated labels"
      labelCount: "Automatikusan generált címkék száma",
      // [Auto-translated] "Min value expression"
      minValueExpression: "Minimális érték kifejezés",
      // [Auto-translated] "Max value expression"
      maxValueExpression: "Maximális érték kifejezés",
      // [Auto-translated] "Scale labels configuration"
      autoGenerate: "Méretezési címkék konfigurálása",
      // [Auto-translated] "Slider type"
      sliderType: "Csúszka típusa",
      // [Auto-translated] "Min range length"
      minRangeLength: "Minimális tartomány hossza",
      // [Auto-translated] "Max range length"
      maxRangeLength: "Maximális hatótávolság",
      // [Auto-translated] "Custom labels"
      customLabels: "Egyéni címkék",
      // [Auto-translated] "Label format"
      labelFormat: "Címke formátuma",
      // [Auto-translated] "Tooltip format"
      tooltipFormat: "Elemleírás formátuma"
    },
    imagemap: {
      // [Auto-translated] "Image URL"
      imageLink: "Kép URL",
      // [Auto-translated] "Areas"
      areas: "Területek",
      // [Auto-translated] "Allow multiple selections"
      multiSelect: "Engedélyezd a többszöri választást",
      // [Auto-translated] "Value property name"
      valuePropertyName: "Értékérték tulajdonság neve",
      // [Auto-translated] "Shape"
      shape: "Forma",
      // [Auto-translated] "Idle fill color"
      idleFillColor: "Alapjárati töltő szín",
      // [Auto-translated] "Idle stroke color"
      idleStrokeColor: "Alapjárati vonalszín",
      // [Auto-translated] "Idle stroke width"
      idleStrokeWidth: "Alapjárati vonalszélesség",
      // [Auto-translated] "Hover fill color"
      hoverFillColor: "Lebegő kitöltés színe",
      // [Auto-translated] "Hover stroke color"
      hoverStrokeColor: "Lebegő vonal színe",
      // [Auto-translated] "Hover stroke width"
      hoverStrokeWidth: "Lebegő vonal szélessége",
      // [Auto-translated] "Selected fill color"
      selectedFillColor: "Kiválasztott töltőszín",
      // [Auto-translated] "Selected stroke color"
      selectedStrokeColor: "Kiválasztott vonalszín",
      // [Auto-translated] "Selected stroke width"
      selectedStrokeWidth: "Kiválasztott vonalszélesség",
      // [Auto-translated] "Maximum selected areas"
      maxSelectedAreas: "Maximális kiválasztott területek",
      // [Auto-translated] "Minimum selected areas"
      minSelectedAreas: "Minimum kiválasztott területek"
    },
    imagemaparea: {
      // [Auto-translated] "Value"
      value: "Érték",
      // [Auto-translated] "Shape"
      shape: "Forma",
      // [Auto-translated] "Coordinates"
      coords: "Koordináták",
      // [Auto-translated] "Idle fill color"
      idleFillColor: "Alapjárati töltő szín",
      // [Auto-translated] "Idle stroke color"
      idleStrokeColor: "Alapjárati vonalszín",
      // [Auto-translated] "Idle stroke width"
      idleStrokeWidth: "Alapjárati vonalszélesség",
      // [Auto-translated] "Hover fill color"
      hoverFillColor: "Lebegő kitöltés színe",
      // [Auto-translated] "Hover stroke color"
      hoverStrokeColor: "Lebegő vonal színe",
      // [Auto-translated] "Hover stroke width"
      hoverStrokeWidth: "Lebegő vonal szélessége",
      // [Auto-translated] "Selected fill color"
      selectedFillColor: "Kiválasztott töltőszín",
      // [Auto-translated] "Selected stroke color"
      selectedStrokeColor: "Kiválasztott vonalszín",
      // [Auto-translated] "Selected stroke width"
      selectedStrokeWidth: "Kiválasztott vonalszélesség"
    },
    file: {
      // [Auto-translated] "Image height"
      imageHeight: "Kép magassága",
      // [Auto-translated] "Image width"
      imageWidth: "Kép szélessége",
      // [Auto-translated] "Confirm file deletion"
      confirmDelete: "Fájltörlés megerősítése"
    },
    // [Auto-translated] "Hide the question if it has no choices"
    hideIfChoicesEmpty: "Rejtse el a kérdést, ha nincs más választása",
    // "Minimum width"
    minWidth: "Minimális szélesség (CSS által elfogadott értékekben)",
    // "Maximum width"
    maxWidth: "Maximális szélesség (CSS által elfogadott értékekben)",
    // "Width"
    width: "Szélesség (CSS által elfogadott értékekben)",
    // [Auto-translated] "Show column headers"
    showHeader: "Oszlopfejlécek megjelenítése",
    // [Auto-translated] "Show horizontal scrollbar"
    horizontalScroll: "Vízszintes görgetősáv megjelenítése",
    // [Auto-translated] "Minimum column width"
    columnMinWidth: "Minimális oszlopszélesség",
    // [Auto-translated] "Row header width"
    rowTitleWidth: "Sorfejléc szélessége",
    // "Value to store when \"True\" is selected"
    valueTrue: "\"Igaz\" érték",
    // "Value to store when \"False\" is selected"
    valueFalse: "\"Hamis\" érték",
    // "\"Value is below minimum\" error message"
    minErrorText: "\"Az érték a minimális érték alatt van\" hibaüzenet",
    // "\"Value exceeds maximum\" error message"
    maxErrorText: "\"Az érték meghaladja a maximumot\" hibaüzenet",
    // [Auto-translated] "\"Value does not match step size\" error message"
    stepErrorText: "\"Az érték nem egyezik lépésmérettel\" hibaüzenet",
    // "\"Empty comment\" error message"
    otherErrorText: "\"Üres megjegyzés\" hibaüzenet",
    // "Error message for duplicate responses"
    keyDuplicationError: "\"Nem egyedi kulcsérték\" hibaüzenet",
    // [Auto-translated] "Minimum choices to select"
    minSelectedChoices: "Minimális választási lehetőségek",
    // [Auto-translated] "Maximum choices to select"
    maxSelectedChoices: "Maximális választási lehetőségek",
    // [Auto-translated] "Logo width"
    logoWidth: "Embléma szélessége",
    // [Auto-translated] "Logo height"
    logoHeight: "Embléma magassága",
    // "Read-only"
    readOnly: "Csak olvasható",
    // [Auto-translated] "Read-only mode"
    readOnlyMode: "Csak olvasható mód",
    // [Auto-translated] "Disable the read-only mode if"
    enableIf: "Tiltsa le a csak olvasható módot, ha",
    // "\"No rows\" message"
    noRowsText: "\"Nincsenek sorok\" üzenet",
    // [Auto-translated] "Separate special choices"
    separateSpecialChoices: "Külön speciális választási lehetőségek",
    // [Auto-translated] "Copy choices from the following question"
    choicesFromQuestion: "Másolja ki a következő kérdés választási lehetőségeit",
    // [Auto-translated] "Which choice options to copy"
    choicesFromQuestionMode: "Mely választási lehetőségeket kell másolni",
    // [Auto-translated] "Use values from the following matrix column or panel question as choice IDs"
    choiceValuesFromQuestion: "Használja a következő mátrixoszlop vagy panelkérdés értékeit választási lehetőség-azonosítóként:",
    // [Auto-translated] "Use values from the following matrix column or panel question as choice texts"
    choiceTextsFromQuestion: "Használja a következő mátrixoszlop vagy panelkérdés értékeit választási szövegként:",
    // [Auto-translated] "Display page titles in the progress bar"
    progressBarShowPageTitles: "Oldalcímek megjelenítése a folyamatjelző sávon",
    // [Auto-translated] "Display navigation text in the progress bar"
    progressBarShowNavigationText: "A navigációs szöveg megjelenítése a haladó sávban",
    // [Auto-translated] "Navigation text alignment"
    progressBarNavigationTextLocation: "Navigációs szöveg igazítása",
    // [Auto-translated] "Display page numbers in the progress bar"
    progressBarShowPageNumbers: "Oldalszámok megjelenítése a folyamatjelző sávon",
    // [Auto-translated] "Add a comment box"
    showCommentArea: "Megjegyzésmező hozzáadása",
    // [Auto-translated] "Placeholder text for the comment box"
    commentPlaceholder: "A megjegyzésmező helyőrző szövege",
    // [Auto-translated] "Show the labels as extreme values"
    displayRateDescriptionsAsExtremeItems: "A címkék megjelenítése szélsőséges értékekként",
    // [Auto-translated] "Row order"
    rowOrder: "Sorsorrend",
    // [Auto-translated] "Nested column count"
    columnColCount: "Beágyazott oszlopok száma",
    // [Auto-translated] "Correct Answer"
    correctAnswer: "Helyes válasz",
    // [Auto-translated] "Default Values"
    defaultPanelValue: "Alapértelmezett értékek",
    // [Auto-translated] "Cell Texts"
    cells: "Cella szövegek",
    // [Auto-translated] "Select a file or paste a file link..."
    fileInputPlaceholder: "Válasszon ki egy fájlt, vagy illesszen be egy fájlhivatkozást...",
    // "Prevent duplicate responses in the following column"
    keyName: "Fő oszlop",
    itemvalue: {
      // [Auto-translated] "Make the option visible if"
      visibleIf: "Tegye láthatóvá a beállítást, ha",
      // [Auto-translated] "Make the option selectable if"
      enableIf: "Tegye kiválaszthatóvá a beállítást, ha"
    },
    "itemvalue@rows": {
      // [Auto-translated] "Make the row visible if"
      visibleIf: "Tegye láthatóvá a sort, ha",
      // [Auto-translated] "Make the row editable if"
      enableIf: "Tegye szerkeszthetővé a sort, ha:"
    },
    imageitemvalue: {
      // "Alt text"
      text: "Helyettesítő szöveg"
    },
    // [Auto-translated] "Logo alignment"
    logoPosition: "Logó igazítása",
    // [Auto-translated] "Preview mode"
    previewMode: "Előnézeti mód",
    // [Auto-translated] "Enable grid layout"
    gridLayoutEnabled: "Rácselrendezés engedélyezése",
    // [Auto-translated] "Grid columns"
    gridLayoutColumns: "Rács oszlopok",
    // [Auto-translated] "Mask settings"
    maskSettings: "Maszk beállításai",
    // [Auto-translated] "Row details error message alignment"
    detailErrorLocation: "Soradatok hibaüzenet-igazítása",
    // Creator tabs
    tabs: {
      // "General"
      general: "Általános",
      // "HTML Editor"
      html: "HTML szerkesztő",
      // "Columns"
      columns: "Oszlopok",
      // "Rows"
      rows: "Sorok",
      // [Auto-translated] "Entries"
      entries: "Bejegyzések",
      // "Choice Options"
      choices: "Lehetőségek",
      // "Items"
      items: "Elemek",
      // "Visible If"
      visibleIf: "Látható ha",
      // "Editable If"
      enableIf: "Engedélyezve ha",
      // "Required If"
      requiredIf: "Kötelező ha",
      // "Rating Values"
      rateValues: "Szorzó értékek",
      // [Auto-translated] "Slider Settings"
      sliderSettings: "Csúszka beállításai",
      // [Auto-translated] "Filter Settings"
      filterSettings: "Szűrőbeállítások",
      // [Auto-translated] "Filter Presets"
      filterPresets: "Szűrőelőbeállítások",
      // "Choices from a Web Service"
      choicesByUrl: "Lehetőségek a webről",
      // [Auto-translated] "Numbering"
      numbering: "Számozás",
      // "Validators"
      validators: "Validátorok",
      // "Navigation"
      navigation: "Navigáció",
      // "Question Settings"
      question: "Kérdés",
      // [Auto-translated] "Pages"
      pages: "Oldalak",
      // [Auto-translated] "Regional Formats"
      regionalFormat: "Regionális formátumok",
      // "Quiz Mode"
      timer: "Időzítő/Kvíz",
      // [Auto-translated] "Calculated Values"
      calculatedValues: "Számított értékek",
      // "Triggers"
      triggers: "Eseményvezérlők",
      // "Title template"
      templateTitle: "Sablon címe",
      // [Auto-translated] "Totals"
      totals: "Összegek",
      // "Conditions"
      logic: "Logika",
      // [Auto-translated] "Input Mask Settings"
      mask: "Beviteli maszk beállításai",
      layout: {
        // [Auto-translated] "Panel Layout"
        panel: "Panel elrendezése",
        // [Auto-translated] "Layout"
        question: "Elrendezés",
        // [Auto-translated] "Layout"
        base: "Elrendezés"
      },
      // [Auto-translated] "Data"
      data: "Adat",
      // [Auto-translated] "Validation"
      validation: "Érvényesítés",
      // [Auto-translated] "Individual Cell Texts"
      cells: "Egyedi cellaszövegek",
      // [Auto-translated] "\"Thank You\" Page"
      showOnCompleted: "\"Köszönöm\" oldal",
      // [Auto-translated] "Logo in the Survey Header"
      logo: "Embléma a földmérés fejlécében",
      // [Auto-translated] "Expression"
      expression: "Kifejezés",
      // [Auto-translated] "Question Settings"
      questionSettings: "Kérdés beállítások",
      // "Header"
      header: "Fejléc",
      // "Background"
      background: "Háttér",
      // "Appearance"
      appearance: "Megjelenés",
      // [Auto-translated] "Accent colors"
      accentColors: "Kiemelő színek",
      // [Auto-translated] "Surface background"
      surfaceBackground: "Felületi háttér",
      // [Auto-translated] "Scaling"
      scaling: "Rétegképződés",
      // [Auto-translated] "Others"
      others: "Mások"
    },
    // "Items"
    items: "[ Elemek: {0} ]",
    // [Auto-translated] "Make choices visible if"
    choicesVisibleIf: "Tegye láthatóvá a választásokat, ha",
    // [Auto-translated] "Make choices selectable if"
    choicesEnableIf: "Tegye a választásokat választhatóvá, ha",
    // [Auto-translated] "Increase the inner indent"
    innerIndent: "A belső behúzás növelése",
    // [Auto-translated] "Use answers from the last entry as default"
    copyDefaultValueFromLastEntry: "Az utolsó bejegyzés válaszainak használata alapértelmezettként",
    // [Auto-translated] "Type expression here..."
    emptyExpressionPlaceHolder: "Írja be ide a kifejezést...",
    // [Auto-translated] "Clear hidden question values"
    clearIfInvisible: "Rejtett kérdésértékek törlése",
    // [Auto-translated] "Store values in the following property"
    valuePropertyName: "Értékek tárolása a következő tulajdonságban",
    // [Auto-translated] "Enable search-as-you-type"
    searchEnabled: "Gépelési keresés engedélyezése",
    // [Auto-translated] "Hide selected items"
    hideSelectedItems: "A kijelölt elemek elrejtése",
    // [Auto-translated] "Collapse the dropdown upon selection"
    closeOnSelect: "A legördülő menü összecsukása kijelöléskor",
    // [Auto-translated] "Vertical alignment within cells"
    verticalAlign: "Függőleges igazítás a cellákon belül",
    // [Auto-translated] "Alternate row colors"
    alternateRows: "Sorszínek váltakozása",
    // [Auto-translated] "Make columns visible if"
    columnsVisibleIf: "Oszlopok láthatóvá tétele, ha",
    // [Auto-translated] "Make rows visible if"
    rowsVisibleIf: "Tegye láthatóvá a sorokat, ha",
    // [Auto-translated] "Placeholder text for the comment box"
    otherPlaceholder: "A megjegyzésmező helyőrző szövege",
    // [Auto-translated] "Placeholder text for Local file"
    filePlaceholder: "Helyőrző szöveg a helyi fájlhoz",
    // [Auto-translated] "Placeholder text for Camera"
    photoPlaceholder: "Helyőrző szöveg a Kamerához",
    // [Auto-translated] "Placeholder text for Local file or Camera"
    fileOrPhotoPlaceholder: "Helyőrző szöveg a Helyi fájlhoz vagy a Kamerához",
    // [Auto-translated] "Rating icon"
    rateType: "Értékelés ikon",
    // [Auto-translated] "Ex.: https://api.example.com/books"
    url_placeholder: "Pl.: https://api.example.com/books",
    // [Auto-translated] "Ex.: categories.fiction"
    path_placeholder: "Pl.: kategóriák.fikció",
    // [Auto-translated] "Ex.: a)"
    questionStartIndex_placeholder: "Pl.: a)",
    // [Auto-translated] "Ex.: 6in"
    width_placeholder: "Pl.: 6 hüvelyk",
    // [Auto-translated] "Ex.: 600px"
    minWidth_placeholder: "Pl.: 600px",
    // [Auto-translated] "Ex.: 50%"
    maxWidth_placeholder: "Pl.: 50%",
    // "auto"
    imageHeight_placeholder: "kocsi",
    // "auto"
    imageWidth_placeholder: "kocsi",
    // [Auto-translated] "Ex.: 100px"
    itemTitleWidth_placeholder: "Pl.: 100px",
    theme: {
      // [Auto-translated] "Theme"
      themeName: "Téma",
      // [Auto-translated] "Question appearance"
      isPanelless: "Kérdés megjelenése",
      // [Auto-translated] "Background and corner radius"
      editorPanel: "Háttér és saroksugár",
      // [Auto-translated] "Background and corner radius"
      questionPanel: "Háttér és saroksugár",
      // [Auto-translated] "Accent color"
      primaryColor: "Kiemelő szín",
      // [Auto-translated] "Panel and question box opacity"
      panelBackgroundTransparency: "Panel és kérdőív átlátszatlansága",
      // [Auto-translated] "Input element opacity"
      questionBackgroundTransparency: "Bemeneti elem átlátszatlansága",
      // [Auto-translated] "Survey font size"
      fontSize: "Felmérés betűmérete",
      // [Auto-translated] "Survey scale factor"
      scale: "Felmérés léptéktényezője",
      // [Auto-translated] "Corner radius"
      cornerRadius: "Sarok sugara",
      // [Auto-translated] "Advanced mode"
      advancedMode: "Speciális mód",
      // [Auto-translated] "Title font"
      pageTitle: "Cím betűtípus",
      // [Auto-translated] "Description font"
      pageDescription: "Leírás betűtípus",
      // [Auto-translated] "Title font"
      questionTitle: "Cím betűtípus",
      // [Auto-translated] "Description font"
      questionDescription: "Leírás betűtípus",
      // [Auto-translated] "Font"
      inputContent: "Betűkészlet",
      // [Auto-translated] "Opacity"
      backgroundOpacity: "Átlátszatlanság", // Auto-generated string
      // [Auto-translated] "Survey font family"
      "--sjs2-typography-font-family-text": "Felmérési betűtípuscsalád",
      // [Auto-translated] "Background color"
      "--sjs2-color-utility-surface-survey": "Háttérszín",
      // [Auto-translated] "Accent background colors"
      "--sjs2-color-project-brand-600": "Kiemelő háttérszínek",
      // [Auto-translated] "Accent foreground colors"
      "--sjs2-color-fg-brand-on-primary": "Kiemelő előtér színek",
      // [Auto-translated] "Error message colors"
      "--sjs2-color-bg-alert-primary": "Hibaüzenet színek",
      // [Auto-translated] "Shadow effects"
      "--sjs2-border-effect-surface-default": "Árnyékhatások",
      // [Auto-translated] "Shadow effects"
      "--sjs2-border-effect-component-formbox-default": "Árnyékhatások",
      // [Auto-translated] "Colors"
      "--sjs2-color-component-input-default-line": "Színek"
    },
    "header@header": {
      // [Auto-translated] "View"
      headerView: "Nézet",
      // [Auto-translated] "Logo alignment"
      logoPosition: "Logó igazítása",
      // [Auto-translated] "Survey title font"
      surveyTitle: "Felmérés címének betűtípusa",
      // [Auto-translated] "Survey description font"
      surveyDescription: "Felmérés leírásának betűtípusa",
      // [Auto-translated] "Survey title font"
      headerTitle: "Felmérés címének betűtípusa",
      // [Auto-translated] "Survey description font"
      headerDescription: "Felmérés leírásának betűtípusa",
      // [Auto-translated] "Content area width"
      inheritWidthFrom: "Tartalomterület szélessége",
      // [Auto-translated] "Text width"
      textAreaWidth: "Szöveg szélessége",
      // [Auto-translated] "Background color"
      backgroundColorSwitch: "Háttérszín",
      // [Auto-translated] "Background image"
      backgroundImage: "Háttérkép",
      // [Auto-translated] "Opacity"
      backgroundImageOpacity: "Átlátszatlanság",
      // [Auto-translated] "Overlap"
      overlapEnabled: "Átfed",
      // [Auto-translated] "Logo alignment"
      logoPositionX: "Logó igazítása",
      // [Auto-translated] "Survey title alignment"
      titlePositionX: "Földmérési cím igazítása",
      // [Auto-translated] "Survey description alignment"
      descriptionPositionX: "Földmérési leírás igazítása"
    }
  },
  // Property values
  pv: {
    // [Auto-translated] "true"
    "true": "igaz",
    // [Auto-translated] "false"
    "false": "téves",
    // [Auto-translated] "Local file"
    file: "Helyi fájl",
    // [Auto-translated] "Camera"
    camera: "Fényképezőgép",
    // [Auto-translated] "Local file or Camera"
    "file-camera": "Helyi fájl vagy kamera",
    // "Inherit"
    inherit: "öröklött",
    // "Inherit"
    default: "alapértelmezett",
    // "Initial"
    initial: "kezdeti",
    // "Random"
    random: "véletlen",
    // "Collapsed"
    collapsed: "csukott",
    // "Expanded"
    expanded: "nyitott",
    // "None"
    none: "semmi",
    // "Ascending"
    asc: "növekvő",
    // "Descending"
    desc: "csökkenő",
    // [Auto-translated] "Selected"
    selected: "Kiválasztott",
    // [Auto-translated] "Unselected"
    unselected: "Kijelöletlen",
    // [Auto-translated] "decimal"
    decimal: "tizedes",
    // [Auto-translated] "currency"
    currency: "valuta",
    // [Auto-translated] "percent"
    percent: "százalék",
    // "First panel is expanded"
    firstExpanded: "első nyitva",
    // "Hide question numbers"
    off: "ki",
    // "List"
    list: "lista",
    // [Auto-translated] "Carousel"
    carousel: "Körhinta",
    // [Auto-translated] "Tabs"
    tab: "Lapfülek",
    // "Horizontal"
    horizontal: "horizontális",
    // "Vertical"
    vertical: "vertikális",
    // "Top"
    top: "fent",
    // "Bottom"
    bottom: "lent",
    // "Top and bottom"
    topBottom: "fent és lent",
    // "Left"
    left: "bal",
    // [Auto-translated] "Right"
    right: "Jobbra",
    // [Auto-translated] "Center"
    center: "Központ",
    // [Auto-translated] "Left and right"
    leftRight: "Balra és jobbra",
    // [Auto-translated] "Middle"
    middle: "Középső",
    // [Auto-translated] "color"
    color: "szín",
    // [Auto-translated] "date"
    date: "dátum",
    // [Auto-translated] "datetime"
    datetime: "Dátum/idő",
    // [Auto-translated] "datetime-local"
    "datetime-local": "datetime-local",
    // [Auto-translated] "email"
    email: "E-mail",
    // [Auto-translated] "month"
    month: "hónap",
    // [Auto-translated] "number"
    number: "szám",
    // [Auto-translated] "password"
    password: "jelszó",
    // [Auto-translated] "range"
    range: "tartomány",
    // [Auto-translated] "tel"
    tel: "Tel",
    // "text"
    text: "Text",
    // [Auto-translated] "time"
    time: "Idő",
    // [Auto-translated] "url"
    url: "URL-cím",
    // [Auto-translated] "week"
    week: "hét",
    // "Hidden"
    hidden: "rejtett",
    // [Auto-translated] "Contain"
    contain: "Tartalmaz",
    // [Auto-translated] "Cover"
    cover: "Fedő",
    // [Auto-translated] "Fill"
    fill: "Tölt",
    // [Auto-translated] "Next"
    next: "Következő",
    // [Auto-translated] "Last"
    last: "Utolsó",
    // "Upon survey completion"
    onComplete: "befejezéskor",
    // "When question gets hidden"
    onHidden: "eltűnéskor",
    // [Auto-translated] "When question or its panel/page gets hidden"
    onHiddenContainer: "Amikor a kérdés vagy annak panelje/oldala el lesz rejtve",
    clearInvisibleValues: {
      // [Auto-translated] "Never"
      none: "Soha"
    },
    clearIfInvisible: {
      // [Auto-translated] "Never"
      none: "Soha"
    },
    readOnlyMode: {
      // [Auto-translated] "Read-only"
      readonly: "Csak olvasható",
      // [Auto-translated] "View"
      view: "Kilátás"
    },
    // [Auto-translated] "Radio buttons"
    radio: "Rádiógombok",
    inputType: {
      // [Auto-translated] "Color"
      color: "Szín",
      // [Auto-translated] "Date"
      date: "Dátum",
      // [Auto-translated] "Date and Time"
      "datetime-local": "Dátum és idő",
      // [Auto-translated] "Email"
      email: "E-mail",
      // [Auto-translated] "Month"
      month: "Hónap",
      // [Auto-translated] "Number"
      number: "Szám",
      // [Auto-translated] "Password"
      password: "Jelszó",
      // [Auto-translated] "Range"
      range: "Tartomány",
      // [Auto-translated] "Phone Number"
      tel: "Telefonszám",
      // [Auto-translated] "Text"
      text: "Szöveg",
      // [Auto-translated] "Time"
      time: "Idő",
      // [Auto-translated] "URL"
      url: "URL",
      // [Auto-translated] "Week"
      week: "Hét"
    },
    sliderType: {
      // [Auto-translated] "Single-Value"
      single: "Egyértékű",
      // [Auto-translated] "Range"
      range: "Tartomány"
    },
    tooltipVisibility: {
      // [Auto-translated] "Auto"
      auto: "Kocsi",
      // [Auto-translated] "Always"
      always: "Mindig",
      // [Auto-translated] "Never"
      never: "Soha"
    },
    notificationType: {
      // [Auto-translated] "Error"
      error: "Hiba",
      // [Auto-translated] "Warning"
      warning: "Figyelmeztetés",
      // [Auto-translated] "Informational"
      info: "Információs"
    },
    cameraFacingMode: {
      // [Auto-translated] "Front"
      user: "Első rész",
      // [Auto-translated] "Rear"
      environment: "Hátsó rész"
    },
    acceptedCategories: {
      // [Auto-translated] "Images"
      image: "Képek",
      // [Auto-translated] "Videos"
      video: "Videók",
      // [Auto-translated] "Audio"
      audio: "Hang",
      // [Auto-translated] "Documents"
      document: "Dokumentumok",
      // [Auto-translated] "Archives"
      archive: "Archívumok",
      // [Auto-translated] "Custom"
      custom: "Egyedi"
    },
    autocomplete: {
      // [Auto-translated] "Full Name"
      name: "Teljes név",
      // [Auto-translated] "Prefix"
      "honorific-prefix": "Előképző",
      // [Auto-translated] "First Name"
      "given-name": "Keresztnév",
      // [Auto-translated] "Middle Name"
      "additional-name": "Középső név",
      // [Auto-translated] "Last Name"
      "family-name": "Vezetéknév",
      // [Auto-translated] "Suffix"
      "honorific-suffix": "Toldalék",
      // [Auto-translated] "Nickname"
      nickname: "Becenév",
      // [Auto-translated] "Job Title"
      "organization-title": "Beosztás",
      // [Auto-translated] "User Name"
      username: "Felhasználónév",
      // [Auto-translated] "New Password"
      "new-password": "Új jelszó",
      // [Auto-translated] "Current Password"
      "current-password": "Jelenlegi jelszó",
      // [Auto-translated] "Organization Name"
      organization: "Szervezet neve",
      // [Auto-translated] "Full Street Address"
      "street-address": "Teljes utca és házszám",
      // [Auto-translated] "Address Line 1"
      "address-line1": "Címsor 1",
      // [Auto-translated] "Address Line 2"
      "address-line2": "Címsor 2",
      // [Auto-translated] "Address Line 3"
      "address-line3": "Címsor 3",
      // [Auto-translated] "Level 4 Address"
      "address-level4": "4. szintű cím",
      // [Auto-translated] "Level 3 Address"
      "address-level3": "3. szintű cím",
      // [Auto-translated] "Level 2 Address"
      "address-level2": "2. szintű cím",
      // [Auto-translated] "Level 1 Address"
      "address-level1": "1. szintű cím",
      // [Auto-translated] "Country Code"
      country: "Országkód",
      // [Auto-translated] "Country Name"
      "country-name": "Ország neve",
      // [Auto-translated] "Postal Code"
      "postal-code": "Irányítószám",
      // [Auto-translated] "Cardholder Name"
      "cc-name": "Kártyatulajdonos neve",
      // [Auto-translated] "Cardholder First Name"
      "cc-given-name": "Kártyabirtokos keresztneve",
      // [Auto-translated] "Cardholder Middle Name"
      "cc-additional-name": "Kártyabirtokos középső neve",
      // [Auto-translated] "Cardholder Last Name"
      "cc-family-name": "Kártyabirtokos vezetékneve",
      // [Auto-translated] "Credit Card Number"
      "cc-number": "Bankkártya száma",
      // [Auto-translated] "Expiration Date"
      "cc-exp": "Lejárati dátum",
      // [Auto-translated] "Expiration Month"
      "cc-exp-month": "Lejárati hónap",
      // [Auto-translated] "Expiration Year"
      "cc-exp-year": "Lejárati év",
      // [Auto-translated] "Card Security Code"
      "cc-csc": "Kártya biztonsági kód",
      // [Auto-translated] "Credit Card Type"
      "cc-type": "Hitelkártya típusa",
      // [Auto-translated] "Transaction Currency"
      "transaction-currency": "Tranzakció pénzneme",
      // [Auto-translated] "Transaction Amount"
      "transaction-amount": "Tranzakció összege",
      // [Auto-translated] "Preferred Language"
      language: "Választott nyelv",
      // [Auto-translated] "Birthday"
      bday: "Születésnap",
      // [Auto-translated] "Birthday Day"
      "bday-day": "Születésnap napja",
      // [Auto-translated] "Birthday Month"
      "bday-month": "Születésnapi hónap",
      // [Auto-translated] "Birthday Year"
      "bday-year": "Születésnapi év",
      // [Auto-translated] "Gender"
      sex: "Nem",
      // [Auto-translated] "Website URL"
      url: "Webhely URL-címe",
      // [Auto-translated] "Profile Photo"
      photo: "Profilkép",
      // [Auto-translated] "Telephone Number"
      tel: "Telefonszám",
      // [Auto-translated] "Country Code for Phone"
      "tel-country-code": "Telefonszám országkódja",
      // [Auto-translated] "National Telephone Number"
      "tel-national": "Nemzeti telefonszám",
      // [Auto-translated] "Area Code"
      "tel-area-code": "Körzetszám",
      // [Auto-translated] "Local Phone Number"
      "tel-local": "Helyi telefonszám",
      // [Auto-translated] "Local Phone Prefix"
      "tel-local-prefix": "Helyi telefon előhívószáma",
      // [Auto-translated] "Local Phone Suffix"
      "tel-local-suffix": "Helyi telefon utótag",
      // [Auto-translated] "Phone Extension"
      "tel-extension": "Telefonbővítmény",
      // [Auto-translated] "Email Address"
      email: "E-mail cím",
      // [Auto-translated] "Instant Messaging Protocol"
      impp: "Azonnali üzenetküldési protokoll"
    },
    maskType: {
      // [Auto-translated] "None"
      none: "Egyik sem",
      // [Auto-translated] "Pattern"
      pattern: "Minta",
      // [Auto-translated] "Numeric"
      numeric: "Numerikus",
      // [Auto-translated] "Date and Time"
      datetime: "Dátum és idő",
      // [Auto-translated] "Currency"
      currency: "Valuta"
    },
    inputTextAlignment: {
      // [Auto-translated] "Auto"
      auto: "Kocsi",
      // [Auto-translated] "Left"
      left: "Balra",
      // [Auto-translated] "Right"
      right: "Jobbra"
    },
    // "All"
    all: "összes",
    // "Page"
    page: "lap",
    // "Survey"
    survey: "kérdőív",
    // "When switching to the next page"
    onNextPage: "a következő lapra lépéskor",
    // "After an answer is changed"
    onValueChanged: "az érték változásakor",
    questionsOnPageMode: {
      // [Auto-translated] "Original structure"
      standard: "Eredeti szerkezet",
      // [Auto-translated] "Show all questions on one page"
      singlePage: "Az összes kérdés megjelenítése egy oldalon",
      // [Auto-translated] "Show single question per page"
      questionPerPage: "Egyetlen kérdés megjelenítése oldalanként",
      // [Auto-translated] "Show single input field per page"
      inputPerPage: "Egyetlen beviteli mező megjelenítése oldalanként"
    },
    // [Auto-translated] "Show all questions"
    allQuestions: "Az összes kérdés megjelenítése",
    // [Auto-translated] "Show answered questions only"
    answeredQuestions: "Csak a megválaszolt kérdések megjelenítése",
    // [Auto-translated] "Completed pages"
    pages: "Befejezett oldalak",
    // [Auto-translated] "Answered questions"
    questions: "Megválaszolt kérdések",
    // [Auto-translated] "Answered required questions"
    requiredQuestions: "Megválaszolt kötelező kérdések",
    // [Auto-translated] "Valid answers"
    correctQuestions: "Érvényes válaszok",
    // [Auto-translated] "Completed pages (button UI)"
    buttons: "Befejezett oldalak (gombos felhasználói felület)",
    // [Auto-translated] "Under the input field"
    underInput: "A beviteli mező alatt",
    // [Auto-translated] "Under the question title"
    underTitle: "A kérdés címe alatt",
    // [Auto-translated] "On lost focus"
    onBlur: "Elvesztette a fókuszt",
    // [Auto-translated] "While typing"
    onTyping: "Gépelés közben",
    // [Auto-translated] "Under the row"
    underRow: "A sor alatt",
    // [Auto-translated] "Under the row, display one section only"
    underRowSingle: "A sor alatt csak egy szakasz megjelenítése",
    // "Auto"
    auto: "Kocsi",
    // [Auto-translated] "Always"
    always: "Mindig",
    timerInfoMode: {
      // "Both"
      combined: "Mindkettő"
    },
    addRowButtonLocation: {
      // [Auto-translated] "Based on matrix layout"
      default: "Mátrix elrendezés alapján"
    },
    panelsState: {
      // [Auto-translated] "Locked"
      default: "Zárolt",
      // [Auto-translated] "Collapse all"
      collapsed: "Az összes összecsukása",
      // [Auto-translated] "Expand all"
      expanded: "Az összes megjelenítése",
      // [Auto-translated] "First expanded"
      firstExpanded: "Először bővített"
    },
    widthMode: {
      // [Auto-translated] "Static"
      static: "Statikus",
      // [Auto-translated] "Responsive"
      responsive: "Fogékony"
    },
    contentMode: {
      // [Auto-translated] "Image"
      image: "Kép",
      // [Auto-translated] "Video"
      video: "Video",
      // [Auto-translated] "YouTube"
      youtube: "Youtube-videók"
    },
    displayMode: {
      // [Auto-translated] "Buttons"
      buttons: "Gombok",
      // [Auto-translated] "Dropdown"
      dropdown: "Legördülő menü",
      // [Auto-translated] "Segmented toggle"
      segmented: "Szegmentált kapcsoló",
      // [Auto-translated] "Radio buttons"
      radio: "Rádiógombok",
      // [Auto-translated] "Checkbox"
      checkbox: "Jelölőnégyzet",
      // [Auto-translated] "Switch"
      switch: "Kapcsoló",
      // [Auto-translated] "Custom"
      custom: "Egyedi"
    },
    rateColorMode: {
      // [Auto-translated] "Default"
      default: "Alapértelmezett",
      // [Auto-translated] "Scale"
      scale: "Hangsor"
    },
    scaleColorMode: {
      // [Auto-translated] "Monochrome"
      monochrome: "Monokróm",
      // [Auto-translated] "Colored"
      colored: "Színes"
    },
    autoGenerate: {
      // [Auto-translated] "Auto-generate"
      "true": "Automatikus generálás",
      // [Auto-translated] "Manual"
      "false": "Kézikönyv"
    },
    rateType: {
      // [Auto-translated] "Labels"
      labels: "Címkék",
      // [Auto-translated] "Stars"
      stars: "Csillagok",
      // [Auto-translated] "Smileys"
      smileys: "Hangulatjelek"
    },
    state: {
      // [Auto-translated] "Locked"
      default: "Zárolt"
    },
    showQuestionNumbers: {
      // [Auto-translated] "Auto-numbering"
      default: "Automatikus számozás",
      // [Auto-translated] "Auto-numbering"
      on: "Automatikus számozás",
      // [Auto-translated] "Reset on each page"
      onPage: "Visszaállítás minden oldalon",
      // [Auto-translated] "Reset on each panel"
      onpanel: "Visszaállítás minden panelen",
      // [Auto-translated] "Recursive numbering"
      recursive: "Rekurzív számozás",
      // [Auto-translated] "No numbering"
      off: "Nincs számozás"
    },
    descriptionLocation: {
      // [Auto-translated] "Under the question title"
      underTitle: "A kérdés címe alatt",
      // [Auto-translated] "Under the input field"
      underInput: "A beviteli mező alatt"
    },
    selectToRankAreasLayout: {
      // [Auto-translated] "Next to choices"
      horizontal: "A választási lehetőségek mellett",
      // [Auto-translated] "Above choices"
      vertical: "A fenti választási lehetőségek"
    },
    displayStyle: {
      // [Auto-translated] "Decimal"
      decimal: "Tizedes",
      // [Auto-translated] "Currency"
      currency: "Valuta",
      // [Auto-translated] "Percentage"
      percent: "Százalék",
      // [Auto-translated] "Date"
      date: "Dátum"
    },
    totalDisplayStyle: {
      // [Auto-translated] "Decimal"
      decimal: "Tizedes",
      // [Auto-translated] "Currency"
      currency: "Valuta",
      // [Auto-translated] "Percentage"
      percent: "Százalék",
      // [Auto-translated] "Date"
      date: "Dátum"
    },
    rowOrder: {
      // [Auto-translated] "Original"
      initial: "Eredeti"
    },
    questionOrder: {
      // [Auto-translated] "Original"
      initial: "Eredeti"
    },
    progressBarLocation: {
      // [Auto-translated] "Top"
      top: "Felső",
      // [Auto-translated] "Bottom"
      bottom: "Fenék",
      // [Auto-translated] "Top and bottom"
      topbottom: "Felső és alsó",
      // [Auto-translated] "Above the header"
      aboveheader: "A fejléc felett",
      // [Auto-translated] "Below the header"
      belowheader: "A fejléc alatt",
      // [Auto-translated] "Hidden"
      off: "Rejtett"
    },
    progressBarNavigationTextLocation: {
      // [Auto-translated] "Inline"
      inline: "Inline"
    },
    // [Auto-translated] "Sum"
    sum: "Összeg",
    // [Auto-translated] "Count"
    count: "Gróf",
    // [Auto-translated] "Min"
    min: "Min",
    // [Auto-translated] "Max"
    max: "Max",
    // [Auto-translated] "Avg"
    avg: "Avg",
    searchMode: {
      // [Auto-translated] "Contains"
      contains: "Tartalmaz",
      // [Auto-translated] "Starts with"
      startsWith: "Ezzel kezdődik"
    },
    backgroundImageFit: {
      // [Auto-translated] "Auto"
      auto: "Kocsi",
      // [Auto-translated] "Cover"
      cover: "Fedő",
      // [Auto-translated] "Contain"
      contain: "Tartalmaz",
      // [Auto-translated] "Stretch"
      fill: "Nyúlik",
      // [Auto-translated] "Tile"
      tile: "Cserép"
    },
    backgroundImageAttachment: {
      // [Auto-translated] "Fixed"
      fixed: "Fix",
      // [Auto-translated] "Scroll"
      scroll: "Kézirattekercs"
    },
    headerView: {
      // [Auto-translated] "Basic"
      basic: "Alapvető",
      // [Auto-translated] "Advanced"
      advanced: "Haladó"
    },
    inheritWidthFrom: {
      // [Auto-translated] "Same as survey"
      survey: "Ugyanaz, mint a felmérés",
      // [Auto-translated] "Same as container"
      container: "Ugyanaz, mint a konténer"
    },
    backgroundColorSwitch: {
      // [Auto-translated] "None"
      none: "Egyik sem",
      // [Auto-translated] "Accent color"
      accentColor: "Kiemelő szín",
      // [Auto-translated] "Custom"
      custom: "Szokás"
    },
    colorPalette: {
      // [Auto-translated] "Light"
      light: "Fény",
      // [Auto-translated] "Dark"
      dark: "Sötét"
    },
    isPanelless: {
      // [Auto-translated] "Default"
      "false": "Alapértelmezett",
      // [Auto-translated] "Without Panels"
      "true": "Panelek nélkül"
    },
    progressBarInheritWidthFrom: {
      // [Auto-translated] "Same as survey"
      survey: "Ugyanaz, mint a felmérés",
      // [Auto-translated] "Same as container"
      container: "Ugyanaz, mint a konténer"
    },
    toolbarVisibility: {
      // [Auto-translated] "Always"
      always: "Mindig",
      // [Auto-translated] "When the editor has focus"
      onFocus: "Amikor a szerkesztő fókuszban van",
      // [Auto-translated] "When text is selected"
      onTextSelection: "Amikor a szöveg ki van jelölve",
      // [Auto-translated] "Never (keyboard shortcuts only)"
      never: "Soha (csak billentyűparancsok)"
    },
    showKeyboardHints: {
      // [Auto-translated] "Inherit"
      auto: "Öröklés",
      // [Auto-translated] "Hide"
      "false": "Bújj el",
      // [Auto-translated] "Show"
      "true": "Műsor"
    }
  },
  // Regions of the "Regional Formats" category. Unlike survey languages, a region can be
  regionLocales: {
    // [Auto-translated] "Arabic"
    ar: "arab",
    // [Auto-translated] "Bulgarian"
    bg: "Bolgár",
    // [Auto-translated] "Catalan"
    ca: "Katalán",
    // [Auto-translated] "Czech"
    cs: "cseh",
    // [Auto-translated] "Welsh"
    cy: "walesi",
    // [Auto-translated] "Danish"
    da: "Dán nyelv",
    // [Auto-translated] "German"
    de: "Német",
    // [Auto-translated] "Greek"
    el: "Görög",
    // [Auto-translated] "English"
    en: "angol",
    // [Auto-translated] "English (Australia)"
    "en-AU": "Angol (Ausztrália)",
    // [Auto-translated] "English (Canada)"
    "en-CA": "Angol (Kanada)",
    // [Auto-translated] "English (United Kingdom)"
    "en-GB": "Angol (Egyesült Királyság)",
    // [Auto-translated] "English (Ireland)"
    "en-IE": "Angol (Írország)",
    // [Auto-translated] "English (India)"
    "en-IN": "Angol (India)",
    // [Auto-translated] "English (New Zealand)"
    "en-NZ": "angol (Új-Zéland)",
    // [Auto-translated] "English (South Africa)"
    "en-ZA": "angol (Dél-Afrika)",
    // [Auto-translated] "Spanish"
    es: "spanyol",
    // [Auto-translated] "Estonian"
    et: "Észt észt",
    // [Auto-translated] "Basque"
    eu: "Baszk",
    // [Auto-translated] "Persian"
    fa: "Perzsa",
    // [Auto-translated] "Finnish"
    fi: "finn",
    // [Auto-translated] "Filipino"
    fil: "Filippínó",
    // [Auto-translated] "French"
    fr: "francia",
    // [Auto-translated] "French (Canada)"
    "fr-CA": "Francia (Kanada)",
    // [Auto-translated] "French (Switzerland)"
    "fr-CH": "Francia (Svájc)",
    // [Auto-translated] "Hebrew"
    he: "héber",
    // [Auto-translated] "Hindi"
    hi: "Hindi",
    // [Auto-translated] "Croatian"
    hr: "Horvát",
    // [Auto-translated] "Haitian Creole"
    ht: "Haiti kreol",
    // [Auto-translated] "Hungarian"
    hu: "magyar",
    // [Auto-translated] "Indonesian"
    id: "Indonéz",
    // [Auto-translated] "Icelandic"
    is: "Izlandi",
    // [Auto-translated] "Italian"
    it: "Olasz",
    // [Auto-translated] "Japanese"
    ja: "Japán",
    // [Auto-translated] "Georgian"
    ka: "Grúz",
    // [Auto-translated] "Kazakh"
    kk: "Kazak",
    // [Auto-translated] "Korean"
    ko: "Koreai",
    // [Auto-translated] "Lithuanian"
    lt: "Litván",
    // [Auto-translated] "Latvian"
    lv: "Lett",
    // [Auto-translated] "Macedonian"
    mk: "Macedón",
    // [Auto-translated] "Burmese"
    mm: "Burmai",
    // [Auto-translated] "Malay"
    ms: "Maláj",
    // [Auto-translated] "Dutch"
    nl: "Holland",
    // [Auto-translated] "Dutch (Belgium)"
    "nl-BE": "Holland (Belgium)",
    // [Auto-translated] "Norwegian"
    no: "Norvég",
    // [Auto-translated] "Polish"
    pl: "Lengyel",
    // [Auto-translated] "Portuguese"
    pt: "Portugál",
    // [Auto-translated] "Portuguese (Brazil)"
    "pt-BR": "Portugál (Brazília)",
    // [Auto-translated] "Romanian"
    ro: "román",
    // [Auto-translated] "Russian"
    ru: "Orosz",
    // [Auto-translated] "Slovak"
    sk: "Szlovák",
    // [Auto-translated] "Slovenian"
    sl: "Szlovén",
    // [Auto-translated] "Serbian"
    sr: "szerb",
    // [Auto-translated] "Swedish"
    sv: "Svéd",
    // [Auto-translated] "Swahili"
    sw: "Szuahil",
    // [Auto-translated] "Telugu"
    tel: "Telugu",
    // [Auto-translated] "Tajik"
    tg: "Tádzsik",
    // [Auto-translated] "Thai"
    th: "thai",
    // [Auto-translated] "Turkish"
    tr: "Török",
    // [Auto-translated] "Ukrainian"
    uk: "ukrán",
    // [Auto-translated] "Urdu"
    ur: "Urdu",
    // [Auto-translated] "Vietnamese"
    vi: "Vietnami",
    // [Auto-translated] "Chinese"
    zh: "Kínai",
    // [Auto-translated] "Chinese (Simplified)"
    "zh-CN": "Kínai (egyszerűsítve)",
    // [Auto-translated] "Chinese (Traditional)"
    "zh-TW": "Kínai (hagyományos)"
  },
  // Operators
  op: {
    // "Empty"
    empty: "üres",
    // "Not empty"
    notempty: "nem üres",
    // "Equals"
    equal: "megegyezik",
    // "Does not equal"
    notequal: "nem egyezik meg",
    // "Contains"
    contains: "tartalmazza",
    // "Does not contain"
    notcontains: "nem tartalmazza",
    // [Auto-translated] "Any of"
    anyof: "Bármelyike",
    // [Auto-translated] "None of"
    noneof: "Egyik sem",
    // [Auto-translated] "All of"
    allof: "Az összes",
    // "Greater than"
    greater: "nagyobb mint",
    // "Less than"
    less: "kisebb mint",
    // "Greater than or equal to"
    greaterorequal: "nagyobb vagy egyenlő",
    // "Less than or equal to"
    lessorequal: "kisebb vagy egyenlő",
    // [Auto-translated] "and"
    and: "és",
    // [Auto-translated] "or"
    or: "vagy"
  },
  // Preview (Survey)
  ts: {
    // "Select the page to test it"
    selectPage: "Válassza ki a tesztelni kívánt lapot:",
    // "Show invisible elements"
    showInvisibleElements: "Nemlátható elemek megjelnítése",
    // [Auto-translated] "Hide invisible elements"
    hideInvisibleElements: "Láthatatlan elemek elrejtése",
    // [Auto-translated] "Previous"
    prevPage: "Előző",
    // [Auto-translated] "Next"
    nextPage: "Következő"
  },
  validators: {
    // "Answer count"
    answercountvalidator: "válaszok száma",
    // "Email"
    emailvalidator: "e-mail",
    // "Expression"
    expressionvalidator: "kifejezés",
    // "Number"
    numericvalidator: "szám",
    // "Regex"
    regexvalidator: "reguláris kifejezés",
    // "Text"
    textvalidator: "szöveg"
  },
  triggers: {
    // "Complete survey"
    completetrigger: "kérdőív befejezése",
    // "Set answer"
    setvaluetrigger: "érték beállítása",
    // "Copy answer"
    copyvaluetrigger: "érték másolása",
    // [Auto-translated] "Skip to question"
    skiptrigger: "Ugrás a kérdésre",
    // "Run expression"
    runexpressiontrigger: "kifejezés futtatása",
    // "change visibility (deprecated)"
    visibletrigger: "láthatóság megváltoztatása (már nincs használatban)"
  },
  peplaceholder: {
    regionalformat: {
      // [Auto-translated] "Same as survey language"
      locale: "Ugyanez a felmérési nyelvhez"
    },
    patternmask: {
      // "Ex.: +1(999)-999-99-99"
      pattern: "Pl.: +1(999)-999-99-99"
    },
    datetimemask: {
      // "Ex.: mm/dd/yyyy HH:MM:ss"
      pattern: "Pl.: éééé/hh/nn"
    },
    panelbase: {
      // [Auto-translated] "Ex.: 200px"
      questionTitleWidth: "Pl.: 200px"
    },
    panellayoutcolumn: {
      // "Ex.: 30%"
      effectiveWidth: "Pl.: 30%",
      // "Ex.: 200px"
      questionTitleWidth: "Pl.: 200px"
    }
  },
  pehelp: {
    panel: {
      // "A panel ID that is not visible to respondents."
      name: "Olyan panelazonosító, amely nem látható a válaszadók számára.",
      // [Auto-translated] "Type a panel subtitle."
      description: "Írjon be egy panel feliratát.",
      // "Use the magic wand icon to set a conditional rule that determines panel visibility."
      visibleIf: "A varázspálca ikonnal feltételes szabályt állíthat be, amely meghatározza a panel láthatóságát.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the panel."
      enableIf: "A varázspálca ikonnal állítson be egy feltételes szabályt, amely letiltja a panel írásvédett módját.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "A varázspálca ikonnal állítson be egy feltételes szabályt, amely megakadályozza a felmérés elküldését, kivéve, ha legalább egy beágyazott kérdésre van válasz.",
      // [Auto-translated] "Applies to all questions within this panel. When set to \"Hidden\", it also hides question descriptions. If you want to override this setting, define title alignment rules for individual questions. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default). "
      questionTitleLocation: "A panel összes kérdésére vonatkozik. Ha \"Rejtett\" értékre van állítva, akkor a kérdések leírását is elrejti. Ha felül szeretné bírálni ezt a beállítást, határozzon meg címigazítási szabályokat az egyes kérdésekhez. Az \"Öröklés\" opció az oldalszintű (ha be van állítva) vagy a felmérési szintű beállítást alkalmazza (\"Top\" alapértelmezés szerint). ",
      // [Auto-translated] "Sets consistent width for question titles when they are aligned to the left of their question boxes. Accepts CSS values (px, %, in, pt, etc.)."
      questionTitleWidth: "Egységes szélességet állít be a kérdéscímekhez, ha azok a kérdésmezőktől balra vannak igazítva. CSS-értékeket fogad el (px, %, in, pt stb.).",
      // "Sets the location of an error message in relation to all questions within the panel. The \"Inherit\" option applies the page-level (if set) or survey-level setting."
      questionErrorLocation: "Beállítja a hibaüzenet helyét a panelen belüli összes kérdéssel kapcsolatban. Az \"Öröklés\" opció az oldalszintű (ha be van állítva) vagy a felmérés szintű beállítást alkalmazza.",
      // [Auto-translated] "Keeps the original order of questions or randomizes them. The \"Inherit\" option applies the page-level (if set) or survey-level setting."
      questionOrder: "Megtartja a kérdések eredeti sorrendjét, vagy véletlenszerűen választja őket. Az \"Öröklés\" opció az oldalszintű (ha be van állítva) vagy a felmérési szintű beállítást alkalmazza.",
      // "Repositions the panel to the end of a selected page."
      page: "A kijelölt oldal végére helyezi a panelt.",
      // [Auto-translated] "Adds space or margin between the panel content and the left border of the panel box."
      innerIndent: "Térközt vagy margót ad a panel tartalma és a paneldoboz bal szegélye közé.",
      // "Unselect to display the panel in one line with the previous question or panel. The setting doesn't apply if the panel is the first element in your form."
      startWithNewLine: "Törölje a jelölést, ha a panel egy sorban jelenik meg az előző kérdéssel vagy panellel. A beállítás nem érvényes, ha a panel az űrlap első eleme.",
      // "Choose from: \"Expanded\" - the panel is displayed in full and can be collapsed; \"Collapsed\" - the panel displays only the title and description and can be expanded; \"Locked\" - the panel is displayed in full and cannot be collapsed."
      state: "Válasszon a következők közül: \"Kibontott\" - a panel teljes egészében megjelenik és összecsukható; \"Összecsukott\" - a panel csak a címet és a leírást jeleníti meg, és bővíthető; \"Zárolva\" - a panel teljes egészében megjelenik, és nem csukható össze.",
      // [Auto-translated] "Sets the width of the panel in proportion to other survey elements in the same line. Accepts CSS values (px, %, in, pt, etc.)."
      width: "A panel szélességét az ugyanazon a vonalon lévő többi földmérési elemhez viszonyítva állítja be. Elfogadja a CSS értékeket (px, %, in, pt stb.).",
      // [Auto-translated] "Assigns numbers to questions nested within this panel."
      showQuestionNumbers: "Számokat rendel a panelbe ágyazott kérdésekhez.",
      // [Auto-translated] "Specifies how many columns this panel spans within the grid layout."
      effectiveColSpan: "Megadja, hogy ez a panel hány oszlopot ölel fel a rácselrendezésen belül.",
      // [Auto-translated] "This table lets you configure each grid column within the panel. It automatically sets the width percentage for each column based on the maximum number of elements in a row. To customize the grid layout, manually adjust these values and define the title width for all questions in each column."
      gridLayoutColumns: "Ez a táblázat lehetővé teszi az egyes rácsoszlopok konfigurálását a panelen. Automatikusan beállítja az egyes oszlopok szélességének százalékos arányát a sorban lévő elemek maximális száma alapján. A rácsos elrendezés testreszabásához manuálisan állítsa be ezeket az értékeket, és határozza meg az egyes oszlopokban lévő összes kérdés címszélességét.",
      // [Auto-translated] "Specifies how questions inside this panel appear when they are read-only. \"Read-Only\" displays the questions with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the parent panel, page, or survey (\"Read-Only\" by default)."
      readOnlyMode: "Megadja, hogyan jelennek meg a kérdések ezen a panelen belül, ha csak olvashatóak. \"Csak olvasható\" megjeleníti a kérdéseket a szokásos bemeneti vezérlőkkel, de szerkesztés miatt letiltva. A \"Megtekintés\" válaszokat szövegként vagy más nem interaktív elemként jeleníti meg. Az \"Örökölés\" a szülőpanel, oldal vagy felmérés módját használja (\"Alapértelmezés szerint csak olvasható\")."
    },
    paneldynamic: {
      // "A panel ID that is not visible to respondents."
      name: "Olyan panelazonosító, amely nem látható a válaszadók számára.",
      // "Type a panel subtitle."
      description: "Írja be a panel feliratát.",
      // "Use the magic wand icon to set a conditional rule that determines panel visibility."
      visibleIf: "A varázspálca ikonnal feltételes szabályt állíthat be, amely meghatározza a panel láthatóságát.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the panel."
      enableIf: "A varázspálca ikonnal állítson be egy feltételes szabályt, amely letiltja a panel írásvédett módját.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "A varázspálca ikonnal állítson be egy feltételes szabályt, amely megakadályozza a felmérés elküldését, kivéve, ha legalább egy beágyazott kérdésre van válasz.",
      // "Applies to all questions within this dynamic panel. If you want to override this setting, define title alignment rules for individual questions. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default)."
      templateQuestionTitleLocation: "A panelen található összes kérdésre vonatkozik. Ha felül szeretné bírálni ezt a beállítást, határozzon meg címigazítási szabályokat az egyes kérdésekhez. Az \"Öröklés\" opció az oldalszintű (ha be van állítva) vagy a felmérés szintű beállítást (\"Alapértelmezetten felül\") alkalmazza.",
      // "Sets consistent width for question titles when they are aligned to the left of their question boxes. Accepts CSS values (px, %, in, pt, etc.)."
      templateQuestionTitleWidth: "Egységes szélességet állít be a kérdéscímekhez, ha azok a kérdésmezők bal oldalához vannak igazítva. Elfogadja a CSS értékeket (px, %, in, pt stb.).",
      // "Sets the location of an error message in relation to a question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default)."
      templateErrorLocation: "Beállítja egy érvénytelen bevitelű kérdéssel kapcsolatos hibaüzenet helyét. Válasszon a következők közül: \"Felső\" - egy hibaüzenet kerül a kérdésmező tetejére; \"Alsó\" - egy hibaüzenet kerül a kérdésmező aljára. Az \"Öröklés\" opció az oldalszintű (ha be van állítva) vagy a felmérés szintű beállítást (\"Alapértelmezetten felül\") alkalmazza.",
      // "Sets the location of an error message in relation to all questions within the panel. The \"Inherit\" option applies the page-level (if set) or survey-level setting."
      errorLocation: "Beállítja a hibaüzenet helyét a panelen belüli összes kérdéssel kapcsolatban. Az \"Öröklés\" opció az oldalszintű (ha be van állítva) vagy a felmérés szintű beállítást alkalmazza.",
      // "Repositions the panel to the end of a selected page."
      page: "A kijelölt oldal végére helyezi a panelt.",
      // [Auto-translated] "Adds space or margin between the panel content and the left border of the panel box."
      indent: "Helyet vagy margót ad a panel tartalma és a paneldoboz bal szegélye közé.",
      // "Unselect to display the panel in one line with the previous question or panel. The setting doesn't apply if the panel is the first element in your form."
      startWithNewLine: "Törölje a jelölést, ha a panel egy sorban jelenik meg az előző kérdéssel vagy panellel. A beállítás nem érvényes, ha a panel az űrlap első eleme.",
      // "Choose from: \"Expanded\" - the panel is displayed in full and can be collapsed; \"Collapsed\" - the panel displays only the title and description and can be expanded; \"Locked\" - the panel is displayed in full and cannot be collapsed."
      state: "Válasszon a következők közül: \"Kibontott\" - a panel teljes egészében megjelenik és összecsukható; \"Összecsukott\" - a panel csak a címet és a leírást jeleníti meg, és bővíthető; \"Zárolva\" - a panel teljes egészében megjelenik, és nem csukható össze.",
      // "Sets the width of the panel in proportion to other survey elements in the same line. Accepts CSS values (px, %, in, pt, etc.)."
      width: "A panel szélességét az ugyanabban a sorban lévő többi földmérési elemhez viszonyítva állítja be. CSS-értékeket fogad el (px, %, in, pt stb.).",
      // "Type in a template for entry titles. Use {panelIndex} for the entry's general position and {visiblePanelIndex} for its order among visible entries. Insert these placeholders into the pattern to add automatic numbering."
      templateTitle: "Írjon be egy sablont a dinamikus panelcímekhez. Használja a {panelIndex} elemet a panel általános pozíciójához, a {visiblePanelIndex} értéket pedig a látható panelek közötti sorrendjéhez. Szúrja be ezeket a helyőrzőket a mintába az automatikus számozás hozzáadásához.",
      // [Auto-translated] "A fallback text for entry titles that applies when the entry title pattern doesn't produce a meaningful value. Use {panelIndex} for the entry's general position and {visiblePanelIndex} for its order among visible entries."
      templateTitlePlaceholder: "Egy tartalék szöveg a bejegyzés címeihez, amely akkor érvényes, ha a bejegyzés címmintája nem ad értelmes értéket. Használd a {panelIndex} a bejegyzés általános pozíciójához, a {visiblePanelIndex} sorrendhez pedig a látható bejegyzések között.",
      // "Type in a template for tab titles. Use {panelIndex} for an entry's general position and {visiblePanelIndex} for its order among visible entries. Insert these placeholders into the pattern to add automatic numbering."
      templateTabTitle: "Írjon be egy sablont a lapcímekhez. Használja a {panelIndex} elemet a panel általános pozíciójához, a {visiblePanelIndex} sablont pedig a látható panelek közötti sorrendjéhez. Szúrja be ezeket a helyőrzőket a mintába az automatikus számozás hozzáadásához.",
      // "A fallback text for tab titles that applies when the tab title pattern doesn't produce a meaningful value."
      tabTitlePlaceholder: "A lapcímek alapszövege, amely akkor érvényes, ha a lap címmintája nem ad értelmes értéket.",
      // "This setting allows you to control the visibility of individual entries within the dynamic panel. Use the `{panel}` placeholder to reference the current entry in your expression."
      templateVisibleIf: "Ezzel a beállítással szabályozhatja az egyes panelek láthatóságát a dinamikus panelen. A \"{panel}\" helyőrzővel hivatkozhat a kifejezés aktuális paneljére.",
      // "This setting is automatically inherited by all questions within this dynamic panel. If you want to override this setting, define title alignment rules for individual questions. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default)."
      titleLocation: "Ezt a beállítást a panelen található összes kérdés automatikusan örökli. Ha felül szeretné bírálni ezt a beállítást, határozzon meg címigazítási szabályokat az egyes kérdésekhez. Az \"Öröklés\" opció az oldalszintű (ha be van állítva) vagy a felmérés szintű beállítást (\"Alapértelmezetten felül\") alkalmazza.",
      // "The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Under the panel title\" by default)."
      descriptionLocation: "Az \"Öröklés\" opció az oldalszintű (ha be van állítva) vagy a felmérés szintű beállítást alkalmazza (\"Alapértelmezés szerint a panel címe alatt\").",
      // "Defines the position of a newly added entry. By default, new entries are added to the end. Select \"Next\" to insert a new entry after the current one."
      newPanelPosition: "Az újonnan hozzáadott panel helyét határozza meg. Alapértelmezés szerint az új panelek hozzáadódnak a végéhez. Válassza a \"Tovább\" lehetőséget, ha új panelt szeretne beilleszteni az aktuális után.",
      // [Auto-translated] "Duplicates answers from the last entry and assigns them to the next added entry."
      copyDefaultValueFromLastEntry: "Megkettőzi az utolsó bejegyzés válaszait, és hozzárendeli őket a következő hozzáadott bejegyzéshez.",
      // "Reference a question name to require a user to provide a unique response for this question in each entry."
      keyName: "Hivatkozzon egy kérdés nevére, hogy a felhasználónak egyedi választ kell adnia erre a kérdésre minden panelen.",
      // [Auto-translated] "Triggers a confirmation prompt before removing an entry."
      confirmDelete: "Megerősítő üzenetet indít el a bejegyzés eltávolítása előtt.",
      // [Auto-translated] "Specify an expression that calculates the number of entries. This expression overrides the \"Initial number of entries\" setting and is reevaluated whenever the values it references change. The result is limited by the \"Minimum number of entries\" and \"Maximum number of entries\" settings. While this expression is set, respondents cannot add or remove entries manually."
      panelCountExpression: "Határozz meg egy kifejezést, amely kiszámítja a bejegyzések számát. Ez a kifejezés felülírja a \"Kezdeti bejegyzések száma\" beállítást, és újraértékelik, amikor az adott értékek változnak. Az eredményt a \"Minimum bejegyzések száma\" és \"Maximális bejegyzések száma\" beállítások korlátozzák. Amíg ez az kifejezés be van állítva, a válaszadók nem adhatnak hozzá vagy törölhetnek bejegyzéseket manuálisan.",
      // [Auto-translated] "Specifies the number of entries displayed on each page of the panel. `0` disables pagination and displays all entries."
      pageSize: "Megadja, hogy hány bejegyzést jelenítsen meg a panel egyes oldalain. A '0' letiltja az oldalozást, és minden bejegyzést megjelenít.",
      // [Auto-translated] "Allows respondents to sort entries using the sort bar."
      allowSort: "Lehetővé teszi a válaszadók számára, hogy a sortozó sáv segítségével rendezzék a bejegyzéseket.",
      // [Auto-translated] "Defines the initial entry order. Respondents can change it if sorting is allowed. When sorting by multiple questions, each question sorts entries within the order established by the preceding question. Drag questions to change their priority."
      sortCriteria: "Meghatározza az első belépési sorrendet. A válaszadók megváltoztathatják azt, ha a rendezés engedélyezett. Több kérdés szerinti rendezéskor minden kérdés a korábbi kérdés által meghatározott sorrendben rendezi a bejegyzéseket. Húzd a kérdéseket a prioritásuk megváltoztatásához.",
      // [Auto-translated] "Assigns numbers to questions nested within the dynamic panel."
      showQuestionNumbers: "Számokat rendel a dinamikus panelbe ágyazott kérdésekhez."
    },
    matrixdynamic: {
      // [Auto-translated] "Allows respondents to sort rows by clicking column headers or using the sort bar."
      allowSort: "Lehetővé teszi a válaszadók számára, hogy sorokat rendezjenek oszlopfejlécekre kattintva vagy a rendezési sáv használatával.",
      // [Auto-translated] "Defines the initial row order. Respondents can change it if sorting is allowed. When sorting by multiple columns, each column sorts rows within the order established by the preceding column. Drag columns to change their priority."
      sortCriteria: "Definiálja az eredeti sorrendet. A válaszadók megváltoztathatják azt, ha a rendezés engedélyezett. Több oszlop szerinti rendezés esetén minden oszlop sorokat rendez az előző oszlop által meghatározott sorrendben. Húzd az oszlopokat, hogy megváltoztasd prioritásukat.",
      // [Auto-translated] "\"Auto\" displays the sort bar only when the matrix has no sortable column headers: the headers are hidden, the matrix uses the mobile layout, or rows are transposed to columns. \"Always\" displays the sort bar even when sortable column headers are visible."
      showSortBar: "Az \"Auto\" csak akkor jeleníti meg a sorozási sávot, ha a mátrixnak nincsenek rendezhető oszlopfejlécei: a fejlécek rejtettek, a mátrix mobil elrendezést használja, vagy a sorok oszlopokba vannak áthelyezve. \"Mindig\" akkor is megjeleníti a rendezési sávot, ha a rendezhető oszlopfejlécek láthatóak.",
      // [Auto-translated] "Specify an expression that calculates the number of rows. This expression overrides the \"Initial number of rows\" setting and is reevaluated whenever the values it references change. The result is limited by the \"Minimum number of rows\" and \"Maximum number of rows\" settings. While this expression is set, respondents cannot add or remove rows manually."
      rowCountExpression: "Határozz meg egy kifejezést, amely kiszámítja a sorok számát. Ez a kifejezés felülírja a \"Kezdeti sorszám\" beállítást, és újraértékelik, amikor az említett értékek változnak. Az eredményt korlátozzák a \"Minimum sorszám\" és \"Maximális sorszám\" beállítások. Amíg ez a kifejezés be van állítva, a válaszadók nem adhatnak hozzá vagy távolíthatnak sorokat manuálisan.",
      // [Auto-translated] "Triggers a confirmation prompt before removing a row."
      confirmDelete: "Megerősítő kérést indít el a sor eltávolítása előtt.",
      // [Auto-translated] "Automatically expands the detail section when a new row is added to the matrix."
      detailPanelShowOnAdding: "Automatikusan kibontja a részletszakaszt, amikor új sort ad hozzá a mátrixhoz."
    },
    // [Auto-translated] "Specifies the number of rows displayed on each page of the matrix. `0` disables pagination and displays all rows."
    pageSize: "Megadja, hogy hány sor jelenik meg a mátrix egyes oldalain. A '0' letiltja az oldalozást, és minden sort megjelenít.",
    // [Auto-translated] "Specifies how many fields a respondent can sort by at once."
    maxSortLevel: "Megadja, hogy egy válaszadó egyszerre hány mező szerint tud rendezni.",
    // "Duplicates answers from the last row and assigns them to the next added dynamic row."
    copyDefaultValueFromLastEntry: "Megkettőzi a válaszokat az utolsó sorból, és hozzárendeli őket a következő hozzáadott dinamikus sorhoz.",
    // "This setting allows you to assign a default answer value based on an expression. The expression can include basic calculations - `{q1_id} + {q2_id}`, Boolean expressions, such as `{age} > 60`, and functions: `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc. The value determined by this expression serves as the initial default value that can be overridden by a respondent's manual input."
    defaultValueExpression: "Ezzel a beállítással alapértelmezett válaszértéket rendelhet hozzá egy kifejezés alapján. A kifejezés tartalmazhat alapvető számításokat - '{q1_id} + {q2_id}', logikai kifejezéseket, például \"{age} > 60\" és függvényeket: 'iif()', 'today()', 'age()', 'min()', 'max()', 'avg()' stb. A kifejezés által meghatározott érték a kezdeti alapértelmezett érték, amelyet a válaszadó kézi bevitele felülbírálhat.",
    // "Use the magic wand icon to set a conditional rule that determines when a respondent's input is reset to the value based on the \"Default value expression\" or \"Set value expression\" or to the \"Default answer\" value (if either is set)."
    resetValueIf: "A varázspálca ikonnal feltételes szabályt állíthat be, amely meghatározza, hogy a válaszadó bemenete mikor áll vissza az \"Alapértelmezett érték kifejezés\" vagy az \"Értékkifejezés beállítása\" vagy az \"Alapértelmezett válasz\" érték alapján (ha bármelyik be van állítva).",
    // "Use the magic wand icon to set a conditional rule that determines when to run the \"Set value expression\" and dynamically assign the resulting value as a response."
    setValueIf: "A varázspálca ikonnal beállíthat egy feltételes szabályt, amely meghatározza, hogy mikor kell futtatni az \"Érték beállítása kifejezést\", és dinamikusan hozzárendelni az eredményül kapott értéket válaszként.",
    // "Specify an expression that defines the value to be set when the conditions in the \"Set value if\" rule are met. The expression can include basic calculations - `{q1_id} + {q2_id}`, Boolean expressions, such as `{age} > 60`, and functions: `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc. The value determined by this expression can be overridden by a respondent's manual input."
    setValueExpression: "Adjon meg egy kifejezést, amely meghatározza az \"Érték beállítása, ha\" szabály feltételeinek teljesülése esetén beállítandó értéket. A kifejezés tartalmazhat alapvető számításokat - '{q1_id} + {q2_id}', logikai kifejezéseket, például \"{age} > 60\" és függvényeket: 'iif()', 'today()', 'age()', 'min()', 'max()', 'avg()' stb. A kifejezés által meghatározott értéket felülbírálhatja a válaszadó kézi bevitele.",
    // "Survey Creator allows you to manually adjust the inline widths of form elements to control the layout. If this doesn't produce the desired outcome, you can enable the grid layout, which structures form elements using a column-based system. To configure layout columns, select a page or panel and use the \"Question Settings\" → \"Grid columns\" table. To adjust how many columns a question spans, select it and set the desired value in the \"Layout\" → \"Column span\" field."
    gridLayoutEnabled: "A Survey Creator lehetővé teszi az űrlapelemek szövegközi szélességének manuális beállítását az elrendezés vezérléséhez. Ha ez nem hozza meg a kívánt eredményt, engedélyezheti a rácselrendezést, amely oszlopalapú rendszer használatával struktúrákat alkot elemeket. Az elrendezésoszlopok konfigurálásához válasszon ki egy oldalt vagy panelt, és használja a \"Kérdésbeállítások\" → a \"Rácsoszlopok\" táblázatot. Annak beállításához, hogy egy kérdés hány oszlopra terjed ki, válassza ki azt, és állítsa be a kívánt értéket az \"Elrendezés\" → az \"Oszloptartomány\" mezőben.",
    question: {
      // "A question ID that is not visible to respondents."
      name: "A válaszadók számára nem látható kérdésazonosító.",
      // "Type a question subtitle."
      description: "Írja be a kérdés alcímét.",
      // "Use the magic wand icon to set a conditional rule that determines question visibility."
      visibleIf: "A varázspálca ikonnal állítson be egy feltételes szabályt, amely meghatározza a kérdések láthatóságát.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the question."
      enableIf: "A varázspálca ikonnal állítson be egy feltételes szabályt, amely letiltja a kérdés írásvédett módját.",
      // "Use the magic wand icon to set a conditional rule that prevents survey advancing or submission unless the question received an answer."
      requiredIf: "A varázspálca ikonnal állítson be egy feltételes szabályt, amely megakadályozza a felmérés előrehaladását vagy elküldését, kivéve, ha a kérdésre választ kapott.",
      // [Auto-translated] "Unselect to display the question in one line with the previous question or panel. The setting doesn't apply if the question is the first element in your form."
      startWithNewLine: "Törölje a jelölést, ha a kérdést egy sorban szeretné megjeleníteni az előző kérdéssel vagy panellel. A beállítás nem érvényes, ha a kérdés az űrlap első eleme.",
      // "Repositions the question to the end of a selected page."
      page: "A kérdést a kijelölt oldal végére helyezi.",
      // "Choose from: \"Expanded\" - the question box is displayed in full and can be collapsed; \"Collapsed\" - the question box displays only the title and description and can be expanded; \"Locked\" - the question box is displayed in full and cannot be collapsed."
      state: "Válasszon a következők közül: \"Kibontott\" - a kérdésmező teljes egészében megjelenik és összecsukható; \"Összecsukott\" - a kérdésmező csak a címet és a leírást jeleníti meg, és kibontható; \"Zárolva\" - a kérdésmező teljes egészében megjelenik, és nem csukható össze.",
      // "Overrides title alignment rules defined on a panel, page, or survey level. When set to \"Hidden\", it also hides question descriptions. The \"Inherit\" option applies any higher-level settings (if set) or survey-level setting (\"Top\" by default)."
      titleLocation: "Felülbírálja a panel-, oldal- vagy felmérésszinten definiált címigazítási szabályokat. Az \"Öröklés\" opció minden magasabb szintű beállítást (ha be van állítva) vagy felmérésszintű beállítást (\"Alapértelmezetten Felül\") alkalmaz.",
      // "The \"Inherit\" option applies the survey-level setting (\"Under the question title\" by default)."
      descriptionLocation: "Az \"Öröklés\" opció a felmérés szintű beállítást alkalmazza (\"Alapértelmezés szerint a kérdés címe alatt\").",
      // "Sets the location of an error message in relation to the question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box. The \"Inherit\" option applies the survey-level setting (\"Top\" by default)."
      errorLocation: "Beállítja az érvénytelen bevitelű kérdéssel kapcsolatos hibaüzenet helyét. Válasszon a következők közül: \"Felső\" - egy hibaüzenet kerül a kérdésmező tetejére; \"Alsó\" - egy hibaüzenet kerül a kérdésmező aljára. Az \"Öröklés\" opció a felmérés szintű beállítást alkalmazza (\"Felül\" alapértelmezés szerint).",
      // "Adds space or margin between the question content and the left border of the question box."
      indent: "Térközt vagy margót ad a kérdés tartalma és a kérdésmező bal szegélye közé.",
      // "Sets the width of the question in proportion to other survey elements in the same line. Accepts CSS values (px, %, in, pt, etc.)."
      width: "A kérdés szélességét az ugyanabban a sorban lévő többi földmérési elemhez viszonyítva állítja be. CSS-értékeket fogad el (px, %, in, pt stb.).",
      // "Choose from: \"On lost focus\" - the value is updated when the input field loses focus; \"While typing\" - the value is updated in real-time, as users are typing. The \"Inherit\" option applies the survey-level setting (\"On lost focus\" by default)."
      textUpdateMode: "Válasszon a következők közül: \"Elveszett fókuszban\" - az érték frissül, amikor a beviteli mező elveszíti a fókuszt; \"Gépelés közben\" - az érték valós időben frissül, ahogy a felhasználók gépelnek. Az \"Öröklés\" opció a felmérés szintű beállítást alkalmazza (\"Alapértelmezés szerint elveszett fókuszban\").",
      // [Auto-translated] "You can use any web service as a data source for multiple-choice questions. To populate choice values, enter the URL of the service providing the data."
      url: "Bármely webszolgáltatást használhat adatforrásként feleletválasztós kérdésekhez. A választási lehetőségek értékeinek feltöltéséhez adja meg az adatokat szolgáltató szolgáltatás URL-címét.",
      // [Auto-translated] "A comparison operation used to filter the drop-down list."
      searchMode: "A legördülő lista szűrésére szolgáló összehasonlító művelet.",
      // [Auto-translated] "Long texts in choice options will automatically generate line breaks to fit within the drop-down menu. Unselect if you want the texts to clip."
      textWrapEnabled: "A választási lehetőségekben szereplő hosszú szövegek automatikusan sortöréseket generálnak, hogy elférjenek a legördülő menüben. Törölje a jelet a jelölőnégyzetből, ha le szeretné vágni a szövegeket.",
      // [Auto-translated] "Specifies how many columns this question spans within the grid layout."
      effectiveColSpan: "Megadja, hogy ez a kérdés hány oszlopra terjed ki a rácsos elrendezésen belül.",
      // [Auto-translated] "Specifies how the question appears when it is read-only. \"Read-Only\" displays the question with its usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the parent panel, page, or survey (\"Read-Only\" by default)."
      readOnlyMode: "Megadja, hogyan jelenik meg a kérdés, ha csak olvasható. \"Csak olvasható\" a kérdést a szokásos bemeneti vezérlőkkel jeleníti meg, de szerkesztés esetén letiltva. A \"Megtekintés\" válaszokat szövegként vagy más nem interaktív elemként jeleníti meg. Az \"Örökölés\" a szülőpanel, oldal vagy felmérés módját használja (\"Alapértelmezés szerint csak olvasható\").",
      // [Auto-translated] "Displays hints for available keyboard actions below this question. The \"Inherit\" option applies the survey-level setting."
      showKeyboardHints: "A kérdés alatt elérhető billentyűzetes műveletekhez mutatókat jelenít meg. A \"Inherit\" opció alkalmazza a felmérési szintű beállítást."
    },
    surveyvalidator: {
      // "Use the magic wand icon to define when the question's value is considered valid."
      expression: "A varázspálca ikonnal meghatározhatja, hogy a kérdés értéke mikor tekinthető érvényesnek.",
      // [Auto-translated] "Errors block progress until resolved. Warnings highlight issues but allow to continue. Informational notes offer additional context or neutral guidance. When using warnings or informational notes, we recommend enabling immediate validation: \"Survey\" → \"Validation\" → \"Run validation\" → \"After an answer has changed\"."
      notificationType: "A hibák blokkolják a folyamatot, amíg meg nem oldják. A figyelmeztetések kiemelik a problémákat, de lehetővé teszik a folytatást. A tájékoztató megjegyzések további kontextust vagy semleges útmutatást nyújtanak. Figyelmeztetések vagy tájékoztató megjegyzések használata esetén javasoljuk, hogy engedélyezze az azonnali ellenőrzést: \"Felmérés\" → \"Ellenőrzés\" → \"Ellenőrzés futtatása\" → \"A válasz megváltozása után\"."
    },
    signaturepad: {
      // "Sets the width of the displayed signature area and the resulting image."
      signatureWidth: "Beállítja a megjelenített aláírási terület szélességét és az eredményül kapott képet.",
      // "Sets the height of the displayed signature area and the resulting image."
      signatureHeight: "Beállítja a megjelenített aláírási terület magasságát és az eredményül kapott képet.",
      // "Select if you want the signature area to fill all available space within the question box while maintaining the default 3:2 aspect ratio. When custom width and height values are set, the setting will keep the aspect ratio of these dimensions."
      signatureAutoScaleEnabled: "Jelölje be, ha azt szeretné, hogy az aláírási terület kitöltse a kérdésmezőben rendelkezésre álló összes helyet, miközben megtartja az alapértelmezett 3:2 képarányt. Egyéni szélességi és magassági értékek beállításakor a beállítás megtartja ezeknek a méreteknek a méretarányát."
    },
    file: {
      // "Specifies the display height of uploaded images in the preview and the actual height of images taken with the camera. In single file upload mode, the display height is limited by the preview area; in multiple file upload mode, it is limited by the thumbnail area."
      imageHeight: "Megadja a feltöltött képek megjelenítési magasságát az előnézetben és a fényképezőgéppel készített képek tényleges magasságát. Egyfájlfeltöltési módban a megjelenítési magasságot az előnézeti terület korlátozza; Több fájl feltöltési módban a miniatűr terület korlátozza.",
      // "Specifies the display width of uploaded images in the preview and the actual width of images taken with the camera. In single file upload mode, the display width is limited by the preview area; in multiple file upload mode, it is limited by the thumbnail area."
      imageWidth: "Megadja a feltöltött képek megjelenítési szélességét az előnézetben és a fényképezőgéppel készített képek tényleges szélességét. Egyfájlfeltöltési módban a megjelenítési szélességet az előnézeti terület korlátozza; Több fájl feltöltési módban a miniatűr terület korlátozza.",
      // [Auto-translated] "Displays thumbnail previews for uploaded files when possible. Unselect if you want to show file icons instead."
      allowImagesPreview: "Ha lehetséges, miniatűr előnézeteket jelenít meg a feltöltött fájlokhoz. Törölje a jelölést, ha inkább fájlikonokat szeretne megjeleníteni.",
      // [Auto-translated] "Triggers a prompt asking to confirm the file deletion."
      confirmDelete: "Indít egy promptot, amely a fájltörlés megerősítését kéri."
    },
    image: {
      // "The \"Auto\" option automatically determines the suitable mode for display - Image, Video, or YouTube - based on the source URL provided."
      contentMode: "Az \"Automatikus\" opció automatikusan meghatározza a megjelenítéshez megfelelő módot - Kép, Videó vagy YouTube - a megadott forrás URL alapján."
    },
    imagepicker: {
      // [Auto-translated] "Overrides the minimum and maximum height values."
      imageHeight: "Felülbírálja a minimális és maximális magassági értékeket.",
      // [Auto-translated] "Overrides the minimum and maximum width values."
      imageWidth: "Felülbírálja a minimális és maximális szélességi értékeket.",
      // [Auto-translated] "\"Value\" serves as an item ID used in conditional rules; \"Text\" is displayed to respondents."
      choices: "Az \"Érték\" a feltételes szabályokban használt elemazonosítóként szolgál; A válaszadók számára a \"Szöveg\" jelenik meg.",
      // "Choose between \"Image\" and \"Video\" to set the content mode of the media selector. If \"Image\" is selected, ensure that all options provided are image files in the following formats: JPEG, GIF, PNG, APNG, SVG, BMP, ICO. Similarly, if \"Video\" is selected, ensure that all options are direct links to video files in the following formats: MP4, MOV, WMV, FLV, AVI, MKV. Please note that YouTube links are not supported for video options."
      contentMode: "Válasszon a \"Kép\" és a \"Videó\" között a médiaválasztó tartalommódjának beállításához. Ha a \"Kép\" van kiválasztva, győződjön meg arról, hogy az összes rendelkezésre álló opció a következő formátumú képfájlok: JPEG, GIF, PNG, APNG, SVG, BMP, ICO. Hasonlóképpen, ha a \"Video\" van kiválasztva, győződjön meg arról, hogy az összes opció közvetlen link a következő formátumú videofájlokhoz: MP4, MOV, WMV, FLV, AVI, MKV. Felhívjuk figyelmét, hogy a YouTube-linkek nem támogatottak a videóbeállításoknál."
    },
    comment: {
      // [Auto-translated] "Sets the number of displayed lines in the input field. If the input takes up more lines, the scroll bar will appear."
      rows: "Beállítja a beviteli mezőben megjelenített sorok számát. Ha a bemenet több sort foglal el, megjelenik a görgetősáv."
    },
    // survey templates
    survey: {
      // "Select if you want to prevent respondents from filling out your survey."
      readOnly: "Válassza ki, ha meg szeretné akadályozni, hogy a válaszadók kitöltsék a felmérést.",
      // [Auto-translated] "Specifies how read-only questions appear, including on the preview page. \"Read-Only\" (default) displays questions with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements."
      readOnlyMode: "Megadja, hogyan jelennek meg csak olvasható kérdések, beleértve az előnézeti oldalt is. \"Csak olvasható\" (alapértelmezett) a szokásos bemeneti vezérlőkkel rendelkező kérdéseket jeleníti meg, de szerkesztés miatt letiltva. A \"Megtekintés\" válaszokat szövegként vagy más, nem interaktív elemként jeleníti meg.",
      // "Sets the location of the progress bar. The \"Auto\" value displays the progress bar above or below the survey header."
      progressBarLocation: "Beállítja a folyamatjelző sáv helyét. Az \"Automatikus\" érték megjeleníti a folyamatjelző sávot a felmérés fejléce felett vagy alatt."
    },
    filter: {
      // [Auto-translated] "Select a Multi-Select Matrix or Dynamic Matrix to filter its rows, or a Dynamic Panel to filter its entries."
      targetQuestion: "Válasszon ki egy Többkijelölő Mátrixot vagy Dinamikus Mátrixot a sorok szűréséhez, vagy egy Dinamikus Panelt a bejegyzések szűréséhez.",
      // [Auto-translated] "When you select a question under **Question to filter**, Survey Creator adds its visible matrix columns or panel questions as filter fields. Remove fields to exclude them from filtering and search. You can also add fields based on hidden columns or questions."
      fields: "Amikor kiválaszt egy kérdést a **Szűrendő kérdés** alatt, a Survey Creator hozzáadja annak látható mátrixoszlopait vagy panelkérdéseit szűrőmezőként. Távolítsa el a mezőket, hogy kizárja őket a szűrésből és keresésből. Rejtett oszlopok vagy kérdések alapján is hozzáadhat mezőket.",
      // [Auto-translated] "The preset applied when the survey starts."
      defaultPreset: "Az előbeállítás, amely a felmérés elindításakor érvényesül.",
      // [Auto-translated] "The search bar looks for matches in the selected fields. Leave empty to search in all available fields."
      searchFields: "A keresősáv keresi a kiválasztott mezők egyezéseit. Hagyjon üresen, hogy minden elérhető mezőben keressen."
    },
    filterpreset: {
      // [Auto-translated] "Use field names in curly brackets, for example: {price} < 20 and {category} anyof ['Beverages']."
      expression: "Használjon mezőneveket göndör zárójelben, például: {price} < 20 és {category} bármelyik ['Italok']."
    },
    filterfield: {
      // [Auto-translated] "Select the operators users can apply when filtering by this field. Leave empty to offer all operators supported by the field type."
      operators: "Válassza ki azokat az operátorokat, amelyeket a felhasználók alkalmazhatnak a mező szerinti szűréskor. Hagyjon üresen, hogy az adott mezőtípus által támogatott összes operátort kínáljon."
    },
    matrixdropdowncolumn: {
      // "A column ID that is not visible to respondents."
      name: "A válaszadók számára nem látható oszlopazonosító.",
      // "When enabled for a column, a respondent is required to provide a unique response for each question within this column."
      isUnique: "Ha engedélyezve van egy oszlophoz, a válaszadónak egyedi választ kell adnia az oszlop minden kérdésére.",
      // "Sets the number of displayed lines in the input field. If the input takes up more lines, the scroll bar will appear."
      rows: "Beállítja a beviteli mezőben megjelenített sorok számát. Ha a bemenet több sort foglal el, megjelenik a görgetősáv.",
      // "Use the magic wand icon to set a conditional rule that determines column visibility."
      visibleIf: "A varázspálca ikonnal feltételes szabályt állíthat be, amely meghatározza az oszlop láthatóságát.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the column."
      enableIf: "A varázspálca ikonnal állítson be egy feltételes szabályt, amely letiltja az oszlop írásvédett módját.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "A varázspálca ikonnal állítson be egy feltételes szabályt, amely megakadályozza a felmérés elküldését, kivéve, ha legalább egy beágyazott kérdésre van válasz.",
      // "When selected, creates an individual column for each choice option."
      showInMultipleColumns: "Ha be van jelölve, minden választási lehetőséghez külön oszlopot hoz létre.",
      // [Auto-translated] "Arranges choice options in a multi-column layout. When set to 0, the options are displayed in a single line. When set to -1, the actual value is inherited from the \"Nested column count\" property of the parent matrix."
      colCount: "Többoszlopos elrendezésben rendezi a választási lehetőségeket. Ha 0-ra van állítva, a beállítások egyetlen sorban jelennek meg. Ha -1-re van állítva, a tényleges érték a szülőmátrix \"Beágyazott oszlopok száma\" tulajdonságából öröklődik.",
      // [Auto-translated] "Specifies how cells in this column appear when they are read-only. \"Read-Only\" displays the cells with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the matrix or survey (\"Read-Only\" by default)."
      readOnlyMode: "Megadja, hogyan jelennek meg a cellák ebben az oszlopban, amikor csak olvashatóak. \"Csak Olvasható\" megjeleníti a szokásos bemeneti vezérlőkkel rendelkező cellákat, de szerkesztés miatt letiltva. A \"Megtekintés\" válaszokat szövegként vagy más nem interaktív elemként jeleníti meg. Az \"Örökölés\" a mátrix vagy felmérés módját használja (\"Alapértelmezés szerint csak olvasható\")."
    },
    slider: {
      // "The lowest number that users can select."
      min: "A felhasználók által választható legalacsonyabb szám.",
      // "The highest number that users can select."
      max: "A felhasználók által választható legnagyobb szám.",
      // "The interval between selectable scale values. For example, a step of 5 will allow users to select 0, 5, 10, etc."
      step: "A választható skálaértékek közötti intervallum. Például egy 5-ös lépés lehetővé teszi a felhasználók számára, hogy 0, 5, 10 stb.",
      // "The minimum distance between the slider thumbs a user can set."
      minRangeLength: "A felhasználó által beállítható csúszka hüvelykujjak közötti minimális távolság.",
      // "The maximum distance between the slider thumbs a user can set."
      maxRangeLength: "A felhasználó által beállítható csúszka hüvelykujjak közötti maximális távolság.",
      // "Specifies how many scale labels to generate. A value of -1 means the number is calculated automatically based on the Min value and Max value."
      labelCount: "Megadja, hogy hány léptékcímkét kell létrehozni. A -1 érték azt jelenti, hogy a szám kiszámítása automatikusan megtörténik a Min érték és a Max érték alapján.",
      // "Use `{0}` as a placeholder for the actual value."
      labelFormat: "Használja a \"{0}\" szót a tényleges érték helyőrzőjeként.",
      // "Allows you to define custom labels at specific values and optionally assign corresponding text to them (e.g., 0 = \"Poor\", 100 = \"Excellent\")."
      customLabels: "Lehetővé teszi egyéni címkék meghatározását adott értékeken, és opcionálisan hozzájuk rendelheti a megfelelő szöveget (pl. 0 = \"Gyenge\", 100 = \"Kiváló\").",
      // "Use `{0}` as a placeholder for the actual value."
      tooltipFormat: "Használja a \"{0}\" szót a tényleges érték helyőrzőjeként.",
      // "Allows users to move one thumb past the other."
      allowSwap: "Lehetővé teszi a felhasználók számára, hogy egyik hüvelykujjukat a másik mellett mozgassa.",
      // [Auto-translated] "Displays a button that clears the selected slider value and sets it to undefined."
      allowClear: "Megjelenít egy gombot, amely törli a kijelölt csúszka értékét, és nem definiált értékre állítja.",
      // "Defines the slider's minimum value dynamically using an expression. Supports basic calculations (e.g, `{q1_id} + {q2_id}`), Boolean logic (e.g., `{age} > 60`), and functions like `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, and more."
      minValueExpression: "Dinamikusan határozza meg a csúszka minimális értékét egy kifejezés segítségével. Támogatja az alapvető számításokat (pl. '{q1_id} + {q2_id}'), a logikai logikát (pl. '{age} > 60'), valamint az olyan függvényeket, mint 'iif()', 'today()', 'age()', 'min()', 'max()', 'avg()' és még sok más.",
      // "Defines the slider's maximum value dynamically using an expression. Supports basic calculations (e.g, `{q1_id} + {q2_id}`), Boolean logic (e.g., `{age} > 60`), and functions like `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, and more."
      maxValueExpression: "Dinamikusan határozza meg a csúszka maximális értékét egy kifejezés segítségével. Támogatja az alapvető számításokat (pl. '{q1_id} + {q2_id}'), a logikai logikát (pl. '{age} > 60'), valamint az olyan függvényeket, mint 'iif()', 'today()', 'age()', 'min()', 'max()', 'avg()' és még sok más."
    },
    // [Auto-translated] "Makes this choice exclusive. When selected by a user, it will automatically deselect all other options in the question."
    isExclusive: "Kizárólagossá teszi ezt a választást. Ha egy felhasználó kiválasztja, automatikusan törli a kérdés összes többi beállításának kijelölését.",
    matrixcolumn: {
      // [Auto-translated] "Makes checkboxes in this column exclusive. When selected by a user, they will automatically deselect all other checkboxes in the same row."
      isExclusive: "Az oszlopban lévő jelölőnégyzetek kizárólagossá válnak. Ha a felhasználó kiválasztja, automatikusan törli az összes többi jelölőnégyzet jelölését ugyanabban a sorban."
    },
    // [Auto-translated] "Select if uppercase and lowercase letters in the regular expression must be treated as equivalent."
    caseInsensitive: "Válassza ki, hogy a reguláris kifejezés kis- és nagybetűit egyenértékűként kell-e kezelni.",
    // "Choose from: \"Static\" - sets a fixed width; \"Responsive\" - makes the survey occupy the full width of the screen; \"Auto\" - applies either of the two depending on the question types used."
    widthMode: "Válasszon a következők közül: \"Statikus\" - rögzített szélességet állít be; \"Reszponzív\" - a felmérés a képernyő teljes szélességét elfoglalja; \"Automatikus\" - a használt kérdéstípusoktól függően a kettő egyikét alkalmazza.",
    // [Auto-translated] "Assign a unique cookie value for your survey. The cookie will be set in a respondent's browser upon survey completion to prevent repetitive survey submissions."
    cookieName: "Rendeljen egyedi cookie-értéket a felméréshez. A cookie a felmérés kitöltése után a válaszadó böngészőjében kerül beállításra, hogy megakadályozza az ismétlődő felmérések beküldését.",
    // [Auto-translated] "Paste an image link (no size limits) or click the folder icon to browse a file from your computer (up to 64KB)."
    logo: "Illesszen be egy képhivatkozást (méretkorlátozás nélkül), vagy kattintson a mappa ikonra egy fájl böngészéséhez a számítógépről (legfeljebb 64 KB).",
    // [Auto-translated] "Sets a logo width in CSS units (px, %, in, pt, etc.)."
    logoWidth: "Beállítja az embléma szélességét CSS egységekben (px, %, in, pt stb.).",
    // [Auto-translated] "Sets a logo height in CSS units (px, %, in, pt, etc.)."
    logoHeight: "Beállítja az embléma magasságát CSS egységekben (px, %, in, pt stb.).",
    // "Choose from: \"None\" - image maintains its original size; \"Contain\" - image is resized to fit while maintaining its aspect ratio; \"Cover\" - image fills the entire box while maintaining its aspect ratio; \"Fill\" - image is stretched to fill the box without maintaining its aspect ratio."
    logoFit: "Válasszon a következők közül: \"Nincs\" - a kép megőrzi eredeti méretét; \"Tartalmaz\" - a kép átméreteződik, hogy illeszkedjen, miközben megtartja képarányát; \"Borító\" - a kép kitölti az egész dobozt, miközben megtartja képarányát; \"Kitöltés\" - a kép a doboz kitöltéséhez nyúlik a képarány megtartása nélkül.",
    // [Auto-translated] "Select if you want the survey to auto-advance to the next page once a respondent has answered all questions on the current page. This feature won't apply if the last question on the page is open-ended or allows multiple answers."
    autoAdvanceEnabled: "Válassza ki, hogy szeretné-e, hogy a felmérés automatikusan továbblépjen a következő oldalra, miután a válaszadó megválaszolta az aktuális oldalon található összes kérdést. Ez a funkció nem érvényes, ha az oldal utolsó kérdése nyitott végű, vagy több választ is lehetővé tesz.",
    // [Auto-translated] "Select if you want the survey to complete automatically after a respondent answers all questions."
    autoAdvanceAllowComplete: "Válassza ki, hogy szeretné-e, hogy a felmérés automatikusan kitöltődjön, miután a válaszadó megválaszolta az összes kérdést.",
    // [Auto-translated] "Sets the visibility of navigation buttons on a page."
    showNavigationButtons: "Beállítja a navigációs gombok láthatóságát az oldalon.",
    // [Auto-translated] "Sets the location of navigation buttons on a page."
    navigationButtonsLocation: "Beállítja a navigációs gombok helyét az oldalon.",
    // [Auto-translated] "Enable the preview page with all or answered questions only."
    showPreviewBeforeComplete: "Engedélyezze az előnézeti oldalt csak az összes vagy megválaszolt kérdéssel.",
    // [Auto-translated] "Adds the preview page as the last step to the table of contents and to the progress bar of the \"Completed pages\" type."
    showPreviewInNavigation: "Az előnézeti oldalt adja hozzá utolsó lépésként a tartalomjegyzékhez és a \"Befejezett oldalak\" típusú folyamatjelző sávhoz.",
    // "Applies to all questions within the survey. This setting can be overridden by title alignment rules at lower levels: panel, page, or question. A lower-level setting will override those on a higher level."
    questionTitleLocation: "A felmérésben szereplő összes kérdésre vonatkozik. Ezt a beállítást felülbírálhatják az alacsonyabb szinteken lévő címigazítási szabályok: panel, oldal vagy kérdés. Az alacsonyabb szintű beállítás felülírja a magasabb szinten lévőket.",
    // [Auto-translated] "A symbol or a sequence of symbols indicating that an answer is required."
    requiredMark: "Egy szimbólum vagy szimbólumsorozat, amely jelzi, hogy válaszolni kell.",
    // [Auto-translated] "Enter a number or letter with which you want to start numbering."
    questionStartIndex: "Írja be azt a számot vagy betűt, amellyel a számozást kezdeni szeretné.",
    // "Sets the location of an error message in relation to the question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box."
    questionErrorLocation: "Beállítja az érvénytelen bevitelű kérdéssel kapcsolatos hibaüzenet helyét. Válasszon a következők közül: \"Felső\" - egy hibaüzenet kerül a kérdésmező tetejére; \"Alsó\" - egy hibaüzenet kerül a kérdésmező aljára.",
    // [Auto-translated] "Select if you want the first input field on each page ready for text entry."
    autoFocusFirstQuestion: "Válassza ki, ha azt szeretné, hogy az egyes oldalak első beviteli mezője készen álljon a szövegbevitelre.",
    // [Auto-translated] "Displays letters (A, B, C, ...) next to choices in Radio Button Group, Checkboxes, and Image Picker questions. Respondents can select choices by pressing the corresponding letter keys. You can override this setting for individual questions."
    choiceShortcutsEnabled: "Megjeleníti a betűket (A, B, C, ...) a Rádiógomb csoport, a Jelölőnégyzetek és a Képválasztó kérdések választásai mellett. A válaszadók a megfelelő betűgombok megnyomásával választhatnak választási lehetőségeket. Ezt a beállítást egyéni kérdéseknél felülírhatod.",
    checkboxbase: {
      // [Auto-translated] "Displays letters (A, B, C, ...) next to choices and lets respondents select them by pressing the corresponding letter keys. The \"Inherit\" option uses the survey-level setting."
      choiceShortcutsEnabled: "Megjeleníti a betűket (A, B, C, ...) a választások mellett, és lehetővé teszi a válaszadók számára, hogy a megfelelő betűgombok megnyomásával válasszák ki őket. Az \"Örökölés\" opció a felmérés-szintű beállítást használja."
    },
    // [Auto-translated] "Displays hints for available keyboard actions below questions. You can override this setting for individual questions."
    showKeyboardHints: "A kérdések alatt elérhető billentyűzetes műveletekhez mutatókat jelenít meg. Ezt a beállítást egyéni kérdéseknél felülírhatod.",
    // "Keeps the original order of questions or randomizes them. The effect of this setting is only visible in the Preview tab."
    questionOrder: "Megtartja a kérdések eredeti sorrendjét, vagy véletlenszerűvé teszi őket. A beállítás hatása csak az Előnézet lapon látható.",
    // [Auto-translated] "For text entry questions only."
    maxTextLength: "Csak szövegbeviteli kérdések esetén.",
    // [Auto-translated] "For question comments only."
    maxCommentLength: "Csak kérdésekhez fűzött megjegyzésekhez.",
    // [Auto-translated] "Sets the number of displayed lines in text areas for question comments. If the input takes up more lines, the scroll bar appears."
    commentAreaRows: "Beállítja a szövegterületeken megjelenített sorok számát a kérdésmegjegyzésekhez. Ha a bevitel több sort foglal el, megjelenik a görgetősáv.",
    // [Auto-translated] "Select if you want question comments and Long Text questions to auto-grow in height based on the entered text length."
    autoGrowComment: "Válassza ki, ha azt szeretné, hogy a kérdésmegjegyzések és a hosszú szöveges kérdések magassága automatikusan növekedjen a beírt szöveg hossza alapján.",
    // [Auto-translated] "For question comments and Long Text questions only."
    allowResizeComment: "Csak kérdésekhez és hosszú szöveges kérdésekhez.",
    // [Auto-translated] "Custom variables serve as intermediate or auxiliary variables used in form calculations. They take respondent inputs as source values. Each custom variable has a unique name and an expression it's based on."
    calculatedValues: "Az egyéni változók köztes vagy kiegészítő változókként szolgálnak az űrlapszámításokban. A válaszadó bemeneteit forrásértékként veszik fel. Minden egyéni változónak egyedi neve és egy kifejezése van, amelyen alapul.",
    // [Auto-translated] "Select if you wish the calculated value of the expression to be saved along with survey results."
    includeIntoResult: "Válassza ezt a lehetőséget, ha a kifejezés számított értékét a felmérés eredményeivel együtt szeretné menteni.",
    // [Auto-translated] "When selected, the value stays empty until the respondent completes the survey. Leave this setting off if the value needs to update as answers change, or if a condition, trigger, or other expression uses it during the survey."
    calculateOnComplete: "Kiválasztva az érték üres marad, amíg a válaszadó be nem fejezi a felmérést. Hagyja ezt a beállítást kikapcsolva, ha az értéket frissíteni kell a válaszok változásával, vagy ha egy feltétel, trigger vagy más kifejezés használja a felmérés során.",
    // "A trigger is an event or condition that is based on an expression. Once the expression is evaluated to \"true\", a trigger sets off an action. Such an action can optionally have a target question it affects."
    triggers: "Az eseményindító egy kifejezésen alapuló esemény vagy feltétel. Miután a kifejezés \"true\" (igaz) értékre lett kiértékelve, az eseményindító elindít egy műveletet. Egy ilyen műveletnek opcionálisan lehet egy célkérdése, amelyet érint.",
    // [Auto-translated] "Choose whether or not to clear values for questions hidden by conditional logic and when to do it."
    clearInvisibleValues: "Válassza ki, hogy törli-e a feltételes logika által elrejtett kérdések értékeit, és mikor tegye meg.",
    // "Choose from: \"On lost focus\" - the value is updated when the input field loses focus; \"While typing\" - the value is updated in real-time, as users are typing."
    textUpdateMode: "Válasszon a következők közül: \"Elveszett fókuszban\" - az érték frissül, amikor a beviteli mező elveszíti a fókuszt; \"Gépelés közben\" - az érték valós időben frissül, ahogy a felhasználók gépelnek.",
    // [Auto-translated] "The left value serves as a column ID used in conditional rules, the right value is displayed to respondents."
    columns: "A bal oldali érték a feltételes szabályokban használt oszlopazonosítóként szolgál, a jobb oldali érték pedig a válaszadók számára jelenik meg.",
    // "The left value serves as a row ID used in conditional rules, the right value is displayed to respondents."
    rows: "A bal oldali érték a feltételes szabályokban használt sorazonosítóként szolgál, a jobb oldali érték a válaszadók számára jelenik meg.",
    // [Auto-translated] "Accepts CSS values (px, %, in, pt, etc.)."
    columnMinWidth: "CSS-értékeket fogad el (px, %, in, pt stb.).",
    // [Auto-translated] "Accepts CSS values (px, %, in, pt, etc.)."
    rowTitleWidth: "CSS-értékeket fogad el (px, %, in, pt stb.).",
    // [Auto-translated] "Visible only if at least one column displays total values set with \"Aggregation method\" or \"Total value expression\"."
    totalText: "Csak akkor látható, ha legalább egy oszlopban az \"Összesítési módszer\" vagy az \"Összesített érték kifejezés\" értékkel beállított összes érték jelenik meg.",
    // "Sets the location of an error message in relation to a cell with invalid input. The \"Inherit\" option applies the setting from the \"Error message alignment\" property."
    cellErrorLocation: "Beállítja a hibaüzenet helyét egy érvénytelen bevitelű cellával kapcsolatban. Az \"Öröklés\" opció a \"Hibaüzenetek igazítása\" tulajdonság beállítását alkalmazza.",
    // "Sets the location of error messages for questions nested in detail sections. The \"Inherit\" option applies the setting from the \"Error message alignment\" property."
    detailErrorLocation: "Beállítja a hibaüzenetek helyét a részletes szakaszokba ágyazott kérdésekhez. Az \"Öröklés\" opció a \"Hibaüzenetek igazítása\" tulajdonság beállítását alkalmazza.",
    // "When the \"Prevent duplicate responses\" property is enabled, a respondent attempting to submit a duplicate entry will receive the following error message."
    keyDuplicationError: "Ha az \"Ismétlődő válaszok megakadályozása\" tulajdonság engedélyezve van, az ismétlődő bejegyzést beküldeni próbáló válaszadó a következő hibaüzenetet kapja.",
    matrixdropdown: {
      // [Auto-translated] "When the \"Prevent duplicate responses\" property is enabled for a matrix column, a respondent attempting to submit a duplicate entry will receive the following error message."
      keyDuplicationError: "Ha az \"Ismétlődő válaszok megakadályozása\" tulajdonság engedélyezve van egy mátrixoszlophoz, az ismétlődő bejegyzést beküldeni próbáló válaszadó a következő hibaüzenetet kapja."
    },
    // [Auto-translated] "Allows you to calculate total values based on an expression. The expression can include basic calculations (`{q1_id} + {q2_id}`), Boolean expressions (`{age} > 60`) and functions ('iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc.)."
    totalExpression: "Lehetővé teszi az összesített értékek kiszámítását egy kifejezés alapján. A kifejezés tartalmazhat alapvető számításokat ('{q1_id} + {q2_id}'), logikai kifejezéseket ('{age} > 60') és függvényeket ('iif()', 'today()', 'age()', 'min()', 'max()', 'avg()' stb.).",
    // "Reference a column ID to require a user to provide a unique response for each question within the specified column."
    keyName: "Ha a megadott oszlop azonos értékeket tartalmaz, a felmérés a \"Nem egyedi kulcsérték\" hibát adja vissza.",
    // "Type a subtitle."
    description: "Írjon be egy feliratot.",
    // [Auto-translated] "Choose a language to begin creating your survey. To add a translation, switch to a new language and translate the original text here or in the Translations tab."
    locale: "Válassza ki a nyelvet a felmérés létrehozásának megkezdéséhez. Fordítás hozzáadásához váltson új nyelvre, és fordítsa le az eredeti szöveget itt vagy a Fordítások lapon.",
    // "Sets the location of a detail section in relation to a row. Choose from: \"None\" - no detail section is added; \"Under the row\" - a detail section is placed under each row of the matrix; \"Under the row, display one detail section only\" - a detail section is displayed under a single row only, the remaining sections are collapsed."
    detailPanelMode: "Beállítja a részletszakasz helyét egy sorhoz képest. Válasszon a következők közül: \"Nincs\" - nincs bővítés; \"A sor alatt\" - a mátrix minden sora alá sorbővítés kerül; \"A sor alatt csak egy sor bővítés megjelenítése\" - a bővítés csak egyetlen sor alatt jelenik meg, a fennmaradó sorbővítések összecsukódnak.",
    // "Choose from: \"None\" - image maintains its original size; \"Contain\" - image is resized to fit while maintaining its aspect ratio; \"Cover\" - image fills the entire box while maintaining its aspect ratio; \"Fill\" - image is stretched to fill the box without maintaining its aspect ratio."
    imageFit: "Válasszon a következők közül: \"Nincs\" - a kép megőrzi eredeti méretét; \"Tartalmaz\" - a kép átméreteződik, hogy illeszkedjen, miközben megtartja képarányát; \"Borító\" - a kép kitölti az egész dobozt, miközben megtartja képarányát; \"Kitöltés\" - a kép a doboz kitöltéséhez nyúlik a képarány megtartása nélkül.",
    // "The \"Inherit\" option applies a survey-level setting (\"Disabled\" by default)."
    autoGrow: "Fokozatosan növeli a beviteli mező magasságát az adatok bevitele közben. Felülbírálja a \"Beviteli mező magassága (sorokban)\" beállítást.",
    // [Auto-translated] "The \"Inherit\" option applies a survey-level setting (\"Enabled\" by default)."
    allowResize: "Az \"Öröklés\" opció felmérési szintű beállítást alkalmaz (\"Alapértelmezés szerint engedélyezve\").",
    // [Auto-translated] "A time interval in seconds after which the survey auto-advances to the \"Thank You\" page. When set to 0, counts the time spent on the survey."
    timeLimit: "Egy időintervallum másodpercben, amely után a felmérés automatikusan a \"Köszönöm\" oldalra lép. Ha 0-ra van állítva, a felméréssel töltött időt számolja.",
    // [Auto-translated] "A time interval in seconds after which the survey auto-advances to the next page. Hides the \"Previous\" navigation button. When set to 0, counts the time spent on the current page."
    timeLimitPerPage: "Időintervallum másodpercben, amely után a felmérés automatikusan a következő oldalra lép. Elrejti az \"Előző\" navigációs gombot. Ha 0-ra van állítva, az aktuális oldalon töltött időt számolja.",
    // [Auto-translated] "Enable this option to trigger validation when a user focuses on an empty input field and then leaves it without making any changes."
    validateVisitedEmptyFields: "Engedélyezze ezt a beállítást, ha érvényesítést indít el, amikor a felhasználó egy üres beviteli mezőre összpontosít, majd módosítás nélkül elhagyja azt.",
    page: {
      // "A page ID that is not visible to respondents."
      name: "A válaszadók számára nem látható oldalazonosító.",
      // "Type a page subtitle."
      description: "Írjon be egy oldalfeliratot.",
      // "A caption displayed on a navigation button in the progress bar or table of contents (TOC). If you leave this field empty, the navigation button will use the page title or page name. To enable the progress bar or TOC, go to \"Survey\" → \"Navigation\"."
      navigationTitle: "A folyamatjelző sáv vagy a tartalomjegyzék navigációs gombján megjelenő felirat. Ha üresen hagyja ezt a mezőt, a navigációs gomb az oldal címét vagy nevét fogja használni. A folyamatjelző sáv vagy a tartalomjegyzék engedélyezéséhez lépjen a \"Felmérés\" → a \"Navigáció\" menüpontra.",
      // "A time interval in seconds after which the survey auto-advances to the next page. Hides the \"Previous\" navigation button. When set to 0, counts the time spent on the current page."
      timeLimit: "Az az időintervallum másodpercben, amely után a felmérés automatikusan továbblép a következő oldalra.",
      // "Use the magic wand icon to set a conditional rule that determines page visibility."
      visibleIf: "A varázspálca ikonnal állítson be egy feltételes szabályt, amely meghatározza az oldal láthatóságát.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the page."
      enableIf: "A varázspálca ikonnal állítson be egy feltételes szabályt, amely letiltja az oldal írásvédett módját.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "A varázspálca ikonnal állítson be egy feltételes szabályt, amely megakadályozza a felmérés elküldését, kivéve, ha legalább egy beágyazott kérdésre van válasz.",
      // "Applies to all questions within this page. When set to \"Hidden\", it also hides question descriptions. If you want to override this setting, define title alignment rules for individual questions or panels. The \"Inherit\" option applies the survey-level setting (\"Top\" by default)."
      questionTitleLocation: "Az ezen az oldalon található összes kérdésre vonatkozik. Ha felül szeretné bírálni ezt a beállítást, határozzon meg címigazítási szabályokat az egyes kérdésekhez vagy panelekhez. Az \"Öröklés\" opció a felmérés szintű beállítást alkalmazza (\"Felül\" alapértelmezés szerint).",
      // [Auto-translated] "Sets consistent width for question titles when they are aligned to the left of their question boxes. Accepts CSS values (px, %, in, pt, etc.)."
      questionTitleWidth: "Egységes szélességet állít be a kérdéscímekhez, ha azok a kérdésmezőktől balra vannak igazítva. CSS-értékeket fogad el (px, %, in, pt stb.).",
      // "Sets the location of an error message in relation to the question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box. The \"Inherit\" option applies the survey-level setting (\"Top\" by default)."
      questionErrorLocation: "Beállítja az érvénytelen bevitelű kérdéssel kapcsolatos hibaüzenet helyét. Válasszon a következők közül: \"Felső\" - egy hibaüzenet kerül a kérdésmező tetejére; \"Alsó\" - egy hibaüzenet kerül a kérdésmező aljára. Az \"Öröklés\" opció a felmérés szintű beállítást alkalmazza (\"Felül\" alapértelmezés szerint).",
      // "Keeps the original order of questions or randomizes them. The \"Inherit\" option applies the survey-level setting (\"Original\" by default). The effect of this setting is only visible in the Preview tab."
      questionOrder: "Megtartja a kérdések eredeti sorrendjét, vagy véletlenszerűvé teszi őket. Az \"Öröklés\" opció a felmérési szintű beállítást alkalmazza (\"Eredeti\" alapértelmezés szerint). A beállítás hatása csak az Előnézet lapon látható.",
      // "Sets the visibility of navigation buttons on the page. The \"Inherit\" option applies the survey-level setting, which defaults to \"Visible\"."
      showNavigationButtons: "Beállítja a navigációs gombok láthatóságát az oldalon. Az \"Öröklés\" opció a felmérés szintű beállítást alkalmazza, amely alapértelmezés szerint \"Látható\".",
      // [Auto-translated] "This table lets you configure each grid column on the page. It automatically sets the width percentage for each column based on the maximum number of elements in a row. To customize the grid layout, manually adjust these values and define the title width for all questions in each column."
      gridLayoutColumns: "Ez a táblázat lehetővé teszi az oldal egyes rácsoszlopainak konfigurálását. Automatikusan beállítja az egyes oszlopok szélességének százalékos arányát a sorban lévő elemek maximális száma alapján. A rácsos elrendezés testreszabásához manuálisan állítsa be ezeket az értékeket, és határozza meg az egyes oszlopokban lévő összes kérdés címszélességét.",
      // [Auto-translated] "Specifies how questions on this page appear when they are read-only. \"Read-Only\" displays the questions with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the survey (\"Read-Only\" by default)."
      readOnlyMode: "Megadja, hogyan jelennek meg a kérdések ezen az oldalon, ha csak olvashatóak. \"Csak olvasható\" a kérdéseket a szokásos bemeneti vezérlőkkel jeleníti meg, de szerkesztés esetén letiltva. A \"Megtekintés\" válaszokat szövegként vagy más nem interaktív elemként jeleníti meg. Az \"Örökölés\" a felméréshez beállított módot használja (\"Alapértelmezés szerint csak olvasható\")."
    },
    // [Auto-translated] "Sets the location of a timer on a page."
    timerLocation: "Beállítja az időzítő helyét az oldalon.",
    // "Choose from: \"Locked\" - users cannot expand or collapse entries; \"Collapse all\" - all entries start in a collapsed state; \"Expand all\" - all entries start in an expanded state; \"First expanded\" - only the first entry is initially expanded. Applies if \"Entry display mode\" is set to \"List\" and the \"Entry title pattern\" property is specified."
    panelsState: "Válasszon a következők közül: \"Zárolt\" - a felhasználók nem bonthatják ki vagy csukhatják össze a paneleket; \"Az összes összecsukása\" - minden panel összecsukott állapotban indul; \"Összes kibontása\" - minden panel kibővített állapotban indul; \"Először bővített\" - csak az első panel bővül.",
    // [Auto-translated] "Enter a shared property name within the array of objects that contains the image or video file URLs you want to display in the choice list."
    imageLinkName: "Adjon meg egy megosztott tulajdonságnevet az objektumok tömbjében, amely tartalmazza az adatválaszték-listában megjeleníteni kívánt kép- vagy videofájl URL-címeit.",
    // "The left value serves as an item ID used in conditional rules, the right value is displayed to respondents."
    choices: "A bal oldali érték a feltételes szabályokban használt elemazonosítóként szolgál, a jobb oldali érték megjelenik a válaszadók számára.",
    // [Auto-translated] "Type a user-friendly title to display."
    title: "Írja be a megjelenítendő felhasználóbarát címet.",
    // [Auto-translated] "Ensures that users won't complete the survey until files are uploaded."
    waitForUpload: "Biztosítja, hogy a felhasználók ne töltsék ki a felmérést a fájlok feltöltéséig.",
    // [Auto-translated] "Accepts CSS values (px, %, in, pt, etc.)."
    minWidth: "CSS-értékeket fogad el (px, %, in, pt stb.).",
    // [Auto-translated] "Accepts CSS values (px, %, in, pt, etc.)."
    maxWidth: "CSS-értékeket fogad el (px, %, in, pt stb.).",
    // "Accepts CSS values (px, %, in, pt, etc.)."
    width: "CSS-értékeket fogad el (px, %, in, pt stb.).",
    // [Auto-translated] "A join identifier is a custom key that you can assign to several questions to link them together and sync their values. These values will be merged into a single array or object and stored in survey results using the key as the property name."
    valueName: "Az illesztési azonosító egy egyéni kulcs, amelyet több kérdéshez rendelhet hozzá, hogy összekapcsolja őket, és szinkronizálja az értékeiket. Ezek az értékek egyetlen tömbbe vagy objektumba lesznek egyesítve, és a földmérési eredményekben tárolódnak, a kulcsot használva tulajdonságnévként.",
    // [Auto-translated] "A value displayed in HTML questions and in the dynamic titles and descriptions of survey elements when the question value is empty."
    defaultDisplayValue: "A HTML-kérdésekben, valamint a felmérési elemek dinamikus címeiben és leírásaiban megjelenő érték, ha a kérdés értéke üres.",
    // [Auto-translated] "In single- and multiple-selection question types, each choice option has an ID and display value. When selected, this setting shows a display value instead of an ID value in HTML questions and dynamic titles and descriptions of survey elements."
    useDisplayValuesInDynamicTexts: "Az egyszeres és többszörös kijelölésű kérdéstípusokban minden választási lehetőség rendelkezik azonosítóval és megjelenített értékkel. Ha be van jelölve, ez a beállítás azonosító érték helyett megjelenítési értéket jelenít meg a HTML-kérdésekben, valamint a dinamikus címekben és a földmérési elemek leírásában.",
    // "Choose whether or not to clear question values hidden by conditional logic and when to do it. The \"Inherit\" option applies the survey-level setting (\"Upon survey completion\" by default)."
    clearIfInvisible: "Válassza ki, hogy törli-e a feltételes logika által elrejtett kérdésértékeket, és mikor tegye meg. Az \"Öröklés\" opció a felmérési szintű beállítást alkalmazza (\"Felmérés befejezésekor\" alapértelmezés szerint).",
    // "Choose from: \"All\" - copies all choice options from the selected question; \"Selected\" - dynamically copies only selected choice options; \"Unselected\" - dynamically copies only unselected choice options. The \"None\" and \"Other\" options are copied by default if enabled in the source question."
    choicesFromQuestionMode: "Válasszon a következők közül: \"Összes\" - átmásolja az összes választási lehetőséget a kiválasztott kérdésből; \"Kiválasztott\" - dinamikusan másolja csak a kiválasztott választási lehetőségeket; \"Nem kiválasztott\" - dinamikusan csak a nem kiválasztott választási lehetőségeket másolja. A \"Nincs\" és az \"Egyéb\" opciók alapértelmezés szerint másolásra kerülnek, ha engedélyezve vannak a forráskérdésben.",
    // [Auto-translated] "In single- and multiple-selection question types, each choice option has an ID and display value. This setting specifies which matrix column or panel question should provide the IDs."
    choiceValuesFromQuestion: "Az egyszeres és többszörös kijelölésű kérdéstípusokban minden választási lehetőség rendelkezik azonosítóval és megjelenített értékkel. Ez a beállítás határozza meg, hogy melyik mátrixoszlop vagy panelkérdés adja meg az azonosítókat.",
    // [Auto-translated] "In single- and multiple-selection question types, each choice option has an ID and display value. This setting specifies which matrix column or panel question should provide the display texts."
    choiceTextsFromQuestion: "Az egyszeres és többszörös kijelölésű kérdéstípusokban minden választási lehetőség rendelkezik azonosítóval és megjelenített értékkel. Ez a beállítás határozza meg, hogy melyik mátrixoszlop vagy panelkérdés jelenítse meg a megjelenített szövegeket.",
    // [Auto-translated] "Select to let respondents add their own choices if the desired option isn't available in the dropdown. Custom choices will only be stored temporarily for the duration of the current browser session."
    allowCustomChoices: "Válassza ki, ha a válaszadók hozzáadhatják saját választási lehetőségeiket, ha a kívánt beállítás nem érhető el a legördülő menüben. Az egyéni beállításokat csak ideiglenesen tárolja a rendszer az aktuális böngésző munkamenet időtartamára.",
    // [Auto-translated] "When selected, users can include additional input in a separate comment box."
    showOtherItem: "Ha be van jelölve, a felhasználók további bevitelt adhatnak meg egy külön megjegyzésmezőben.",
    // "Displays each special choice option (\"None\", \"Other\", \"Select All\") on a new line, even when using a multiple-column layout."
    separateSpecialChoices: "Minden speciális választási lehetőséget (\"Nincs\", \"Egyéb\", \"Összes kijelölése\") új sorban jelenít meg, még akkor is, ha többoszlopos elrendezést használ.",
    // [Auto-translated] "Specify the location within the service dataset where the target array of objects is located. Leave empty if the URL already points to the array."
    path: "Adja meg azt a helyet a szolgáltatás adatkészletén belül, ahol az objektumok céltömbje található. Hagyja üresen, ha az URL-cím már a tömbre mutat.",
    choicesbyurl: {
      // "Enter a uniform property name within the array of objects whose value will be stored as a response in survey results."
      valueName: " "
    },
    // [Auto-translated] "Enter a uniform property name within the array of objects that contains the values you want to display in the choice list."
    titleName: "Adjon meg egy egységes tulajdonságnevet az adatválaszték-listában megjeleníteni kívánt értékeket tartalmazó objektumtömbben.",
    // [Auto-translated] "Select to allow the service to return an empty response or array."
    allowEmptyResponse: "Jelölje be, ha engedélyezni szeretné, hogy a szolgáltatás üres választ vagy tömböt adjon vissza.",
    // [Auto-translated] "Use the magic wand icon to set a conditional rule that determines the visibility of all choice options."
    choicesVisibleIf: "A varázspálca ikonnal feltételes szabályt állíthat be, amely meghatározza az összes választási lehetőség láthatóságát.",
    // [Auto-translated] "The left value serves as an item ID used in conditional rules, the right value is displayed to respondents."
    rateValues: "A bal oldali érték a feltételes szabályokban használt elemazonosítóként szolgál, a jobb oldali érték megjelenik a válaszadók számára.",
    rating: {
      // "\"Auto\" selects between the \"Buttons\" and \"Dropdown\" modes based on the available width. When the width is insufficient to display buttons, the question displays a dropdown."
      displayMode: "Az \"Automatikus\" a rendelkezésre álló szélesség alapján választ a \"Gombok\" és a \"Legördülő menü\" módok között. Ha a szélesség nem elegendő a gombok megjelenítéséhez, a kérdés legördülő menüt jelenít meg."
    },
    // [Auto-translated] "Allows you to connect questions that produce results in different formats. When such questions are linked together using a join identifier, this shared property stores selected question values."
    valuePropertyName: "Lehetővé teszi olyan kérdések összekapcsolását, amelyek különböző formátumú eredményeket hoznak. Ha az ilyen kérdések illesztési azonosítóval vannak összekapcsolva, ez a megosztott tulajdonság tárolja a kiválasztott kérdésértékeket.",
    // [Auto-translated] "Select if you want to update the drop-down menu contents to match the search query that a user is typing in the input field."
    searchEnabled: "Válassza ki, ha frissíteni szeretné a legördülő menü tartalmát, hogy megfeleljen a felhasználó által a beviteli mezőbe beírt keresési lekérdezésnek.",
    // [Auto-translated] "A value to save in survey results when respondents give a positive answer."
    valueTrue: "Olyan érték, amelyet meg kell menteni a felmérés eredményeiben, amikor a válaszadók pozitív választ adnak.",
    // [Auto-translated] "A value to save in survey results when respondents give a negative answer."
    valueFalse: "A felmérés eredményeiben mentendő érték, ha a válaszadók negatív választ adnak.",
    // [Auto-translated] "It's not recommended that you disable this option as it overrides the Preview image and makes it hard for a user to understand whether the files have been uploaded."
    showPreview: "Nem ajánlott letiltani ezt a beállítást, mivel felülbírálja az előnézeti képet, és megnehezíti a felhasználó számára annak megértését, hogy a fájlok fel vannak-e töltve.",
    // [Auto-translated] "Adds a dropdown to each ranked choice to set its position without dragging."
    rankDropdownEnabled: "Minden rangsorolt választáshoz legördülő menüt ad hozzá, hogy beállítsa a pozíciót húzás nélkül.",
    // [Auto-translated] "Enable to rank only selected choices. Users will drag selected items from the choice list to order them within the ranking area."
    selectToRankEnabled: "Engedélyezésével csak a kiválasztott választásokat rangsorolhatja. A felhasználók a kiválasztott elemeket az adatválaszték-listából húzzák, hogy a rangsorolási területen belül rendezzék őket.",
    // [Auto-translated] "Enter a list of choices that will be suggested to the respondent during input."
    dataList: "Adja meg azoknak a választási lehetőségeknek a listáját, amelyeket a rendszer javasolni fog a válaszadónak a bevitel során.",
    // [Auto-translated] "The setting only resizes the input fields and doesn't affect the width of the question box."
    inputSize: "A beállítás csak a beviteli mezőket méretezi át, és nincs hatással a kérdésmező szélességére.",
    // [Auto-translated] "Sets consistent width for all item labels. Accepts CSS values (px, %, in, pt, etc.)."
    itemTitleWidth: "Egységes szélességet állít be az összes elemcímkéhez. Elfogadja a CSS értékeket (px, %, in, pt stb.).",
    // "Select how to align input value within the field. The default setting \"Auto\" aligns the input value to the right if currency or numeric masking is applied and to the left if not."
    inputTextAlignment: "Válassza ki, hogyan szeretné igazítani a bemeneti értéket a mezőn belül. Az alapértelmezett \"Automatikus\" beállítás a bemeneti értéket jobbra igazítja, ha pénznem vagy numerikus maszkolás van alkalmazva, és balra, ha nem.",
    // [Auto-translated] "Serves as a substitute when the image cannot be displayed on a user's device and for accessibility purposes."
    altText: "Helyettesítőként szolgál, ha a kép nem jeleníthető meg a felhasználó eszközén, valamint kisegítő lehetőségek céljából.",
    // "Defines the color of the selected emoji when the Rating icon type is set to \"Smileys\". Choose between: \"Default\" - the selected emoji appears in default survey color; \"Scale\" - the selected emoji inherits color from the rating scale."
    rateColorMode: "Meghatározza a kiválasztott hangulatjel színét, ha az Értékelés ikon típusa \"Hangulatjelek\". Válasszon a következők közül: \"Alapértelmezett\" - a kiválasztott hangulatjel alapértelmezett felmérési színben jelenik meg; \"Skála\" - a kiválasztott hangulatjel örökli a színt a minősítési skálától.",
    expression: {
      // "An expression ID that is not visible to respondents."
      name: "Olyan kifejezésazonosító, amely nem látható a válaszadók számára.",
      // "Type an expression subtitle."
      description: "Írja be a kifejezés alcímét.",
      // "An expression can include basic calculations (`{q1_id} + {q2_id}`), conditions (`{age} > 60`), and functions ('iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc.)."
      expression: "A kifejezések tartalmazhatnak alapvető számításokat ('{q1_id} + {q2_id}'), feltételeket ('{age} > 60') és függvényeket ('iif()', 'today()', 'age()', 'min()', 'max()', 'avg()' stb.)."
    },
    // "Select to store the \"Other\" option value as a separate property in survey results."
    storeOthersAsComment: "Válassza ezt a lehetőséget, ha az \"Egyéb\" beállítás értékét külön tulajdonságként szeretné tárolni a felmérés eredményeiben.",
    // [Auto-translated] "Use {0} as a placeholder for the actual value."
    format: "Használja {0} a tényleges érték helyőrzőjeként.",
    // [Auto-translated] "Select \"Custom\" to add your own file extensions on top of the predefined categories."
    acceptedCategories: "Válaszd a \"Custom\" opciót, hogy saját fájlbővítményeket adj hozzá az előre meghatározott kategóriák fölé.",
    // [Auto-translated] "Enter file extensions separated by commas (e.g., .csv, .xml)."
    acceptedTypes: "Írj be fájlkiterjesztéseket, amelyeket vesszővel választottak el (pl. .csv, .xml).",
    // [Auto-translated] "Arranges choice options in a multi-column layout. When set to 0, the options are displayed in a single line. Applies only to columns with \"Cell input type\" set to Radio Button Group or Checkboxes."
    columnColCount: "Többoszlopos elrendezésben rendezi a választási lehetőségeket. Ha 0-ra van állítva, a beállítások egyetlen sorban jelennek meg. Csak azokra az oszlopokra vonatkozik, amelyeknél a \"Cellabevitel típusa\" beállítása Választógomb-csoport vagy Jelölőnégyzetek.",
    // [Auto-translated] "Select the data type that the user's browser can retrieve. This data is sourced either from past values entered by the user or from pre-configured values if any have been saved by the user for autocompletion."
    autocomplete: "Válassza ki azt az adattípust, amelyet a felhasználó böng��szője lekérhet. Ezek az adatok vagy a felhasználó által megadott korábbi értékekből, vagy előre konfigurált értékekből származnak, ha a felhasználó mentett ilyeneket az automatikus kiegészítéshez.",
    // "Applies when \"File source type\" is \"Local file\" or when camera is unavailable"
    filePlaceholder: "Akkor érvényes, ha a \"Forrás típusa\" \"Helyi fájlok\", vagy ha a kamera nem érhető el",
    // "Applies when \"File source type\" is \"Camera\"."
    photoPlaceholder: "Akkor érvényes, ha a \"Forrás típusa\" a \"Kamera\".",
    // "Applies when \"File source type\" is \"Local file or camera\"."
    fileOrPhotoPlaceholder: "Akkor érvényes, ha a \"Forrás típusa\" értéke \"Helyi fájlok vagy kamera\".",
    // "Arranges choice options in a multi-column layout. When set to 0, the options are displayed in a single line."
    colCount: "Az adatválaszték-beállításokat többoszlopos elrendezésbe rendezi. Ha 0-ra van állítva, a beállítások egyetlen sorban jelennek meg.",
    multipletext: {
      // [Auto-translated] "Arranges text boxes in a multi-column layout."
      colCount: "Szövegdobozokat rendez többoszlopos elrendezésben."
    },
    masksettings: {
      // "Select if you want to store the question value with an applied mask in survey results."
      saveMaskedValue: "Válassza ki, ha a kérdés értékét alkalmazott maszkkal szeretné tárolni a felmérés eredményeiben."
    },
    regionalformat: {
      // [Auto-translated] "A region whose formats apply to date-time, numeric, and currency input masks. If not specified, the survey language is used."
      locale: "Egy olyan régió, amelynek formátumai a dátum-idő, numerikus és valuta bemeneti maszkokra vonatkoznak. Ha nincs megadva, akkor a felmérési nyelvet használják.",
      // [Auto-translated] "Overrides the region's date format used in input masks. The pattern can contain separator characters and the following placeholders:<br>`m` - Month number.<br>`mm` - Month number, with a leading zero for single-digit values.<br>`d` - Day of the month.<br>`dd` - Day of the month, with a leading zero for single-digit values.<br>`yy` - The last two digits of the year.<br>`yyyy` - Four-digit year."
      datePattern: "Felülírja a régió dátumformátumát, amelyet bemeneti maszkokban használnak. A minta tartalmazhat elválasztó karaktereket és a következő helykitöltőket: <br>'m' - Hónapszám.<br> 'mm' - Hónapszám, az első nullával az egyjegyű értékekhez. <br>'d' - A hónap napja. <br>'dd' - a hónap napja, az egyjegyű értékek első nullával. <br>'yy' - Az év utolsó két számjegye. <br>'yyyy' - Négyjegyű év.",
      // [Auto-translated] "Overrides the region's time format used in input masks. The pattern can contain separator characters and the following placeholders:<br>`H` - Hours in 24-hour format.<br>`HH` - Hours in 24-hour format, with a leading zero for single-digit values.<br>`h` - Hours in 12-hour format.<br>`hh` - Hours in 12-hour format, with a leading zero for single-digit values.<br>`MM` - Minutes.<br>`ss` - Seconds.<br>`TT` - 12-hour clock period in uppercase (AM/PM).<br>`tt` - 12-hour clock period in lowercase (am/pm)."
      timePattern: "Felülírja a régió bemeneti maszkokban használt időformátumát. A minta tartalmazhat elválasztó karaktereket és a következő helykitöltőket: <br>'H' - Órák 24 órás formátumban.<br> 'HH' - Órák 24 órás formátumban, egy nulla a vezető számjegyű értékek esetén. <br>'h' - Órák 12 órás formátumban. <br>'hh' - Órák 12 órás formátumban, az egyjegyű értékek előtt nullával. <br>'MM' - Percek. <br>'ss' - Másodpercek. <br>'TT' - 12 órás óraidő nagybetűkkel (AM/PM). <br>'TT' - 12 órás óraidőszak kisbetűkkel (AM/PM).",
      // [Auto-translated] "Overrides the symbol the region uses to separate the fractional part from the integer part of a displayed number in input masks."
      decimalSeparator: "Felülírja azt a szimbólumot, amellyel a régió a bemeneti maszkokban elválasztja a törtrészt a megjelenített szám egész szám részétől.",
      // [Auto-translated] "Overrides the symbol the region uses to separate the digits of a large number into groups of three in input masks."
      thousandsSeparator: "Felülírja azt a szimbólumot, amellyel a régió nagy számjegyeket háromfős csoportokra osztja be a bemeneti maszkokban.",
      // [Auto-translated] "Overrides the region's currency symbol or code used in input masks."
      currencySymbol: "Felülírja a régió valutaszimbólumát vagy kódját, amelyet a bemeneti maszkokban használnak.",
      // [Auto-translated] "Overrides the region's currency pattern used in input masks. The pattern can contain the following placeholders:<br>`@` - Currency symbol or code.<br>`#` - Number.<br>`-` - Position of the minus sign in negative values (if omitted, the minus sign is placed at the beginning)."
      currencyPattern: "Felülírja a régió bemeneti maszkokban használt valutamintáját. A minta tartalmazhatja a következő helykitöltőket: <br>'@' - Valutaszimbólum vagy kód.<br> '#' - Szám. <br>'-' - A mínusz jel pozíciója negatív értékekben (ha kihagyják, a mínusz jel az elején kerül elhelyezésre)."
    },
    patternmask: {
      // "The pattern can contain string literals and the following placeholders: `9` - for a digit; `a` - for an upper- or lower-case letter; `#` - for a digit or an upper- or lower-case letter. Use backslash `\\` to escape a character."
      pattern: "A minta karakterlánc-konstansokat és a következő helyőrzőket tartalmazhatja: \"9\" - egy számjegyhez; \"a\" - kis- vagy nagybetű esetében; '#' - számjegy vagy kis- vagy nagybetű. A fordított perjel használata \"\\\" a karakter elhagyásához."
    },
    datetimemask: {
      // "The pattern can contain separator characters and the following placeholders:<br>`m` - Month number.<br>`mm` - Month number, with leading zero for single-digit values.<br>`d` - Day of the month.<br>`dd` - Day of the month, with leading zero for single-digit values.<br>`yy` - The last two digits of the year.<br>`yyyy` - Four-digit year.<br>`H` - Hours in 24-hour format.<br>`HH` - Hours in 24-hour format, with leading zero for single-digit values.<br>`h` - Hours in 12-hour format.<br>`hh` - Hours in 12-hour format, with leading zero for single-digit values.<br>`MM` - Minutes.<br>`ss` - Seconds.<br>`TT` - 12-hour clock period in upper case (AM/PM).<br>`tt` - 12-hour clock period in lower case (am/pm)."
      pattern: "A minta elválasztó karaktereket és a következő helyőrzőket tartalmazhatja:<br>'m' - Hónap száma.<br>\"mm\" – A hónap száma, az első nullával az egyjegyű értékek esetében. <br>'d' - a hónap napja. <br>'dd' – A hónap napja, az első nullával az egyjegyű értékek esetében. <br>\"yy\" – Az év utolsó két számjegye. <br>\"yyyy\" – négy számjegyű évszám. <br>\"H\" – órák száma 24 órás formátumban. <br>'HH' – Órák 24 órás formátumban, az első nullával az egyjegyű értékek esetében. <br>\"h\" – órák száma 12 órás formátumban. <br>'hh' – Órák 12 órás formátumban, az első nullával az egyjegyű értékek esetében. <br>\"MM\" - perc. <br>'ss' - másodperc. <br>\"TT\" – 12 órás időszámítás nagybetűvel (AM/PM). <br>\"tt\" - 12 órás időtartam kisbetűvel (am/pm)."
    },
    numericmask: {
      // "A symbol used to separate the fractional part from the integer part of a displayed number."
      decimalSeparator: "A törtrész és a megjelenített szám egész részének elválasztására szolgáló szimbólum.",
      // "A symbol used to separate the digits of a large number into groups of three."
      thousandsSeparator: "Egy szimbólum, amely nagy szám számjegyeit három csoportba sorolja.",
      // "Limits how many digits to retain after the decimal point for a displayed number."
      precision: "Korlátozza, hogy hány számjegy maradjon meg a megjelenített szám tizedesvesszője után.",
      // [Auto-translated] "Displays trailing zeros in the fractional part up to the specified precision. For example, with a precision of 2, an input value of 1.2 is displayed as 1.20."
      showTrailingZeros: "A törtrész részében a megadott pontosságig a következő nullákat jeleníti meg. Például 2 pontossággal az 1,2 bemeneti érték 1,20-ként jelenik meg."
    },
    currencymask: {
      // [Auto-translated] "A currency symbol or code displayed with the value. The region's symbol is used by default. Clear this property to display no symbol."
      currencySymbol: "Egy valutaszimbólum vagy kód, amely az értékkel együtt jelenik meg. A régió szimbóluma alapértelmezettként használatos. Töröld ezt a tulajdonságot, hogy ne jelenítse meg a szimbólumot.",
      // [Auto-translated] "Specifies the positions of the number, currency symbol, and minus sign. The pattern can contain the following placeholders:<br>`@` - Currency symbol or code.<br>`#` - Number.<br>`-` - Position of the minus sign in negative values (if omitted, the minus sign is placed at the beginning)."
      currencyPattern: "Megadja a szám, a valutaszimbólum és a mínusz jel pozícióit. A minta tartalmazhatja a következő helymeghatározó helyeket: <br>'@' - Valutaszimbólum vagy kód.<br> '#' - Szám. <br>'-' - A mínusz jel helyzete negatív értékekben (ha kihagyják, a mínusz jel az elején kerül elhelyezésre)."
    },
    theme: {
      // "This setting applies only to questions outside of a panel."
      isPanelless: "Ez a beállítás csak a panelen kívüli kérdésekre vonatkozik.",
      // "Sets a supplementary color that highlights key survey elements."
      primaryColor: "Beállít egy kiegészítő színt, amely kiemeli a földmérés legfontosabb elemeit.",
      // "Adjusts the transparency of panels and question boxes relative to the survey background."
      panelBackgroundTransparency: "Beállítja a panelek és kérdésmezők átlátszóságát a felmérés hátteréhez képest.",
      // "Adjusts the transparency of input elements relative to the survey background."
      questionBackgroundTransparency: "Beállítja a bemeneti elemek átlátszóságát a földmérési háttérhez képest.",
      // "Sets the corner radius for all rectangular elements. Enable the Advanced Mode if you want to set individual corner radius values for input elements or panels and question boxes."
      cornerRadius: "Beállítja az összes téglalap alakú elem saroksugarát. Engedélyezze a Speciális módot, ha egyedi sarokrádiuszértékeket szeretne beállítani a bemeneti elemekhez vagy panelekhez és kérdésmezőkhöz.",
      // [Auto-translated] "Sets the main background color of the survey."
      "--sjs2-color-utility-surface-survey": "A felmérés fő háttérszínét állítja be."
    },
    header: {
      // "The \"Same as container\" option auto-adjusts the header content area width to fit into the HTML element the survey is placed in."
      inheritWidthFrom: "Az \"Ugyanaz, mint a tároló\" beállítás automatikusan beállítja a fejléc tartalomterületének szélességét, hogy illeszkedjen ahhoz a HTML-elemhez, amelybe a felmérés kerül.",
      // [Auto-translated] "The width of the header area that contains the survey title and description, measured in pixels."
      textAreaWidth: "A felmérés címét és leírását tartalmazó fejlécterület szélessége képpontban mérve.",
      // [Auto-translated] "When enabled, the top of the survey overlays the bottom of the header."
      overlapEnabled: "Ha engedélyezve van, a felmérés teteje átfedi a fejléc alját.",
      // [Auto-translated] "When set to 0, the height is calculated automatically to accommodate the header's content."
      mobileHeight: "Ha 0-ra van állítva, a magasság automatikusan kiszámításra kerül, hogy elférjen a fejléc tartalma."
    },
    // "The \"Same as container\" option auto-adjusts the progress bar area width to fit into the HTML element the survey is placed in."
    progressBarInheritWidthFrom: "Az \"Ugyanaz, mint a tároló\" opció automatikusan beállítja a folyamatjelző sáv területének szélességét, hogy illeszkedjen ahhoz a HTML-elemhez, amelybe a felmérés kerül.",
    // "Used when the 'Survey layout' is set to 'Single input field per page'. In this layout, the matrix is split so that each input field appears on a separate page. Use the {rowIndex} placeholder to insert auto numbering, {rowTitle} or {rowName} to reference the row's title or ID, and {row.columnid} to include the value of a specific matrix column."
    singleInputTitleTemplate: "Akkor használatos, ha a \"Felmérés elrendezése\" beállítása \"Egyetlen beviteli mező oldalanként\". Ebben az elrendezésben a mátrix fel van osztva, így minden beviteli mező külön oldalon jelenik meg. A {rowIndex} helyőrzővel szúrja be az automatikus számozást, a {rowTitle} vagy a {rowName} használatával hivatkozzon a sor címére vagy azonosítójára, a {row.columnid} pedig egy adott mátrixoszlop értékét foglalja bele."
  },
  // Properties
  p: {
    title: {
      // "title"
      name: "Cím",
      // "Leave it empty, if it is the same as 'Name'"
      title: "Hagyja üresen, ha megegyezik a 'Megnevezés'-el"
    },
    // [Auto-translated] "Allow multiple selection"
    multiSelect: "Többszörös kijelölés engedélyezése",
    // [Auto-translated] "Show image and video captions"
    showLabel: "Kép- és videófeliratok megjelenítése",
    // [Auto-translated] "Swap the order of Yes and No"
    swapOrder: "Az Igen és a Nem sorrendjének felcserélése",
    // [Auto-translated] "Value"
    value: "Érték",
    // [Auto-translated] "Tab alignment"
    tabAlign: "Tabulátorigazítás",
    // [Auto-translated] "File source type"
    sourceType: "Fájlforrás típusa",
    // [Auto-translated] "Default camera"
    cameraFacingMode: "Alapértelmezett kamera",
    // [Auto-translated] "Fit to container"
    fitToContainer: "Tárolóhoz igazítás",
    // [Auto-translated] "Set value expression"
    setValueExpression: "Értékkifejezés beállítása",
    // "Description"
    description: "Leírás", // Auto-generated string
    // [Auto-translated] "Logo fit"
    logoFit: "Logó illeszkedés",
    // [Auto-translated] "Pages"
    pages: "Oldalak", // Auto-generated string
    // [Auto-translated] "Questions"
    questions: "Kérdések", // Auto-generated string
    // "Triggers"
    triggers: "Eseményvezérlők",
    // [Auto-translated] "Custom variables"
    calculatedValues: "Egyéni változók",
    // [Auto-translated] "Survey id"
    surveyId: "Felmérés azonosítója", // Auto-generated string
    // [Auto-translated] "Survey post id"
    surveyPostId: "Felmérés bejegyzésének azonosítója", // Auto-generated string
    // [Auto-translated] "Survey show data saving"
    surveyShowDataSaving: "A felmérés adatmentést mutat", // Auto-generated string
    // [Auto-translated] "Question description alignment"
    questionDescriptionLocation: "Kérdésleírás igazítása",
    // [Auto-translated] "Progress bar type"
    progressBarType: "Folyamatjelző sáv típusa", // Auto-generated string
    // [Auto-translated] "Show table of contents (TOC)"
    showTOC: "Tartalomjegyzék megjelenítése (TOC)",
    // [Auto-translated] "TOC alignment"
    tocLocation: "TOC igazítás",
    // [Auto-translated] "Question title pattern"
    questionTitlePattern: "Kérdés címének mintája", // Auto-generated string
    // [Auto-translated] "Survey width mode"
    widthMode: "Földmérési szélesség mód",
    // [Auto-translated] "Show brand info"
    showBrandInfo: "Márkainformációk megjelenítése", // Auto-generated string
    // [Auto-translated] "Use display values in dynamic texts"
    useDisplayValuesInDynamicTexts: "Megjelenítési értékek használata dinamikus szövegekben",
    // "Visible if"
    visibleIf: "Látható ha", // Auto-generated string
    // [Auto-translated] "Default value expression"
    defaultValueExpression: "Alapértelmezett értékkifejezés",
    // "Required if"
    requiredIf: "Kötelező ha", // Auto-generated string
    // [Auto-translated] "Reset value if"
    resetValueIf: "Érték visszaállítása, ha",
    // [Auto-translated] "Set value if"
    setValueIf: "Érték beállítása, ha",
    // "Validation rules"
    validators: "Validátorok",
    // [Auto-translated] "Bindings"
    bindings: "Kötések", // Auto-generated string
    // [Auto-translated] "Render as"
    renderAs: "Renderelés mint", // Auto-generated string
    // [Auto-translated] "Attach original items"
    attachData: "Eredeti elemek csatolása", // Auto-generated string
    // "Choices"
    choices: "Lehetőségek",
    // "Choices by url"
    choicesByUrl: "Lehetőségek a webről", // Auto-generated string
    // "Currency"
    currency: "Pénz", // Auto-generated string
    // [Auto-translated] "Cell hint"
    cellHint: "Cella-tipp", // Auto-generated string
    // [Auto-translated] "Total maximum fraction digits"
    totalMaximumFractionDigits: "Törtszámjegyek teljes száma", // Auto-generated string
    // [Auto-translated] "Total minimum fraction digits"
    totalMinimumFractionDigits: "Minimális törtszámjegyek összesen", // Auto-generated string
    // "Columns"
    columns: "Oszlopok", // Auto-generated string
    // [Auto-translated] "Detail elements"
    detailElements: "Részletelemek", // Auto-generated string
    // [Auto-translated] "Allow adaptive actions"
    allowAdaptiveActions: "Adaptív műveletek engedélyezése", // Auto-generated string
    // "Default row value"
    defaultRowValue: "Sor alapértelmezett értéke", // Auto-generated string
    // [Auto-translated] "Auto-expand new row details"
    detailPanelShowOnAdding: "Új sor részleteinek automatikus kibontása",
    // [Auto-translated] "Choices lazy load enabled"
    choicesLazyLoadEnabled: "Választási lehetőségek lusta betöltés engedélyezve", // Auto-generated string
    // [Auto-translated] "Choices lazy load page size"
    choicesLazyLoadPageSize: "Választási lehetőségek lusta betöltési oldalméret", // Auto-generated string
    // [Auto-translated] "Input field component"
    inputFieldComponent: "Beviteli mező összetevő", // Auto-generated string
    // [Auto-translated] "Item component"
    itemComponent: "Elem összetevő", // Auto-generated string
    // [Auto-translated] "Min"
    min: "Min", // Auto-generated string
    // [Auto-translated] "Max"
    max: "Max", // Auto-generated string
    // [Auto-translated] "Min value expression"
    minValueExpression: "Minimális érték kifejezése", // Auto-generated string
    // [Auto-translated] "Max value expression"
    maxValueExpression: "Max. érték kifejezés", // Auto-generated string
    // [Auto-translated] "Step"
    step: "Lépés", // Auto-generated string
    // [Auto-translated] "Items for auto-suggest"
    dataList: "Automatikus javaslatra szánt elemek",
    // "Input field width (in characters)"
    inputSize: "Elem mérete",
    // [Auto-translated] "Item label width"
    itemTitleWidth: "Elemcímke szélessége",
    // [Auto-translated] "Input value alignment"
    inputTextAlignment: "Bemeneti érték igazítása",
    // [Auto-translated] "Elements"
    elements: "Elemek", // Auto-generated string
    // [Auto-translated] "Content"
    content: "Tartalom", // Auto-generated string
    // [Auto-translated] "Navigation title"
    navigationTitle: "Navigációs cím", // Auto-generated string
    // [Auto-translated] "Navigation description"
    navigationDescription: "Navigáció leírása", // Auto-generated string
    // [Auto-translated] "Long tap"
    longTap: "Hosszú koppintás", // Auto-generated string
    // [Auto-translated] "Expand input field dynamically"
    autoGrow: "Beviteli mező dinamikus kibontása",
    // [Auto-translated] "Enable resize handle"
    allowResize: "Átméretező fogantyú engedélyezése",
    // [Auto-translated] "Accept carriage return"
    acceptCarriageReturn: "Kocsivissza elfogadása", // Auto-generated string
    // [Auto-translated] "Display mode"
    displayMode: "Megjelenítési mód",
    // [Auto-translated] "Rate type"
    rateType: "Ár típusa", // Auto-generated string
    // "Label"
    label: "Cimke", // Auto-generated string
    // [Auto-translated] "Content mode"
    contentMode: "Tartalom mód",
    // [Auto-translated] "Image and thumbnail fit"
    imageFit: "Kép és miniatűr illesztés",
    // [Auto-translated] "Alt text"
    altText: "Helyettesítő szöveg",
    // [Auto-translated] "Height"
    height: "Magasság", // Auto-generated string
    // [Auto-translated] "Height on smartphones"
    mobileHeight: "Magasság az okostelefonokon",
    // [Auto-translated] "Pen color"
    penColor: "Toll színe", // Auto-generated string
    // [Auto-translated] "Background color"
    backgroundColor: "Háttérszín",
    // [Auto-translated] "Template elements"
    templateElements: "Sablon elemek", // Auto-generated string
    // [Auto-translated] "Operator"
    operator: "Operátor", // Auto-generated string
    // [Auto-translated] "Is variable"
    isVariable: "Változó", // Auto-generated string
    // [Auto-translated] "Run expression"
    runExpression: "Kifejezés futtatása", // Auto-generated string
    // [Auto-translated] "Show caption"
    showCaption: "Felirat megjelenítése", // Auto-generated string
    // [Auto-translated] "Icon name"
    iconName: "Ikon neve", // Auto-generated string
    // [Auto-translated] "Icon size"
    iconSize: "Ikon mérete", // Auto-generated string
    // [Auto-translated] "Precision"
    precision: "Precizitás", // Auto-generated string
    // [Auto-translated] "Matrix drag handle area"
    matrixDragHandleArea: "Mátrix húzófogantyújának területe", // Auto-generated string
    // [Auto-translated] "Background image"
    backgroundImage: "Háttérkép",
    // [Auto-translated] "Background image fit"
    backgroundImageFit: "Háttérkép illesztése", // Auto-generated string
    // [Auto-translated] "Background image attachment"
    backgroundImageAttachment: "Háttérkép melléklet", // Auto-generated string
    // [Auto-translated] "Background opacity"
    backgroundOpacity: "Háttér átlátszatlansága", // Auto-generated string
    // [Auto-translated] "Enable rank dropdown"
    rankDropdownEnabled: "Rangsorok legördülő engedélyezése",
    // [Auto-translated] "Allow selective ranking"
    selectToRankEnabled: "Szelektív rangsorolás engedélyezése",
    // [Auto-translated] "Ranking area alignment"
    selectToRankAreasLayout: "Rangsorolási terület igazítása",
    // [Auto-translated] "Text to show if all options are selected"
    selectToRankEmptyRankedAreaText: "Megjelenítendő szöveg, ha az összes beállítás ki van jelölve",
    // [Auto-translated] "Placeholder text for the ranking area"
    selectToRankEmptyUnrankedAreaText: "A rangsorolási terület helyőrző szövege",
    // [Auto-translated] "Allow camera access"
    allowCameraAccess: "Kamera-hozzáférés engedélyezése", // Auto-generated string
    // [Auto-translated] "Rating icon color mode"
    scaleColorMode: "Értékelés ikon színmód",
    // [Auto-translated] "Smileys color scheme"
    rateColorMode: "Smileys színséma",
    // [Auto-translated] "Copy display value"
    copyDisplayValue: "Megjelenített érték másolása", // Auto-generated string
    // [Auto-translated] "Column span"
    effectiveColSpan: "Oszlop fesztávolsága",
    // [Auto-translated] "Progress bar area width"
    progressBarInheritWidthFrom: "A folyamatjelző sáv területének szélessége",
    // [Auto-translated] "Theme name"
    themeName: "Téma neve"
  },
  theme: {
    // "Advanced mode"
    advancedMode: "Speciális mód",
    // "Page"
    pageTitle: "Oldalcím betűtípusa",
    // "Question box"
    questionTitle: "Kérdés címének betűtípusa",
    // "Input element"
    editorPanel: "Bemeneti elem",
    // [Auto-translated] "Lines"
    lines: "Sorok",
    // [Auto-translated] "Default"
    primaryDefaultColor: "Alapértelmezett",
    // [Auto-translated] "Hover"
    primaryDarkColor: "Lebeg",
    // [Auto-translated] "Selected"
    primaryLightColor: "Kiválasztott",
    // "Corner radius"
    cornerRadius: "Sarok sugara",
    // [Auto-translated] "Default background"
    backcolor: "Alapértelmezett háttér",
    // [Auto-translated] "Hover background"
    hovercolor: "Háttér rámutatása",
    // [Auto-translated] "Font color"
    fontColor: "Betűszín",
    // [Auto-translated] "Background color"
    backgroundColor: "Háttérszín",
    // [Auto-translated] "Default color"
    primaryForecolor: "Alapértelmezett szín",
    // [Auto-translated] "Disabled color"
    primaryForecolorLight: "Letiltott szín",
    // [Auto-translated] "Darker"
    borderDefault: "Sötétebb",
    // [Auto-translated] "Lighter"
    borderLight: "Öngyújtó",
    // [Auto-translated] "Font family"
    fontFamily: "Betűcsalád",
    // [Auto-translated] "Regular"
    fontWeightRegular: "Rendszeres",
    // [Auto-translated] "Heavy"
    fontWeightHeavy: "Nehéz",
    // [Auto-translated] "Semi-bold"
    fontWeightSemiBold: "Félig félkövér",
    // [Auto-translated] "Bold"
    fontWeightBold: "Merész",
    // [Auto-translated] "Color"
    color: "Szín",
    // [Auto-translated] "Placeholder color"
    placeholderColor: "Helyőrző színe",
    // [Auto-translated] "Size"
    size: "Méret",
    // [Auto-translated] "Line height"
    lineHeight: "Vonalmagasság",
    // [Auto-translated] "Opacity"
    opacity: "Átlátszatlanság",
    // [Auto-translated] "X"
    boxShadowX: "X",
    // [Auto-translated] "Y"
    boxShadowY: "Y",
    // [Auto-translated] "Add Shadow Effect"
    boxShadowAddRule: "Árnyékhatás hozzáadása",
    // [Auto-translated] "Blur"
    boxShadowBlur: "Elken",
    // [Auto-translated] "Spread"
    boxShadowSpread: "Terjedés",
    // [Auto-translated] "Drop"
    boxShadowDrop: "Csepp",
    // [Auto-translated] "Inner"
    boxShadowInner: "Belső",
    names: {
      // [Auto-translated] "Default"
      default: "Alapértelmezett",
      // [Auto-translated] "Contrast"
      contrast: "Kontraszt",
      // [Auto-translated] "Borderless"
      borderless: "Szegély nélküli",
      // [Auto-translated] "Flat"
      flat: "Lapos",
      // [Auto-translated] "Plain"
      plain: "Síkság",
      // [Auto-translated] "Soft"
      soft: "Lágy",
      // [Auto-translated] "3D"
      threedimensional: ".3D",
      // [Auto-translated] "Monochrome"
      monochrome: "Monokróm"
    },
    colors: {
      // [Auto-translated] "Teal"
      teal: "Kékeszöld",
      // [Auto-translated] "Blue"
      blue: "Kék",
      // [Auto-translated] "Purple"
      purple: "Lila",
      // [Auto-translated] "Orchid"
      orchid: "Orchidea",
      // [Auto-translated] "Tulip"
      tulip: "Tulipán",
      // [Auto-translated] "Brown"
      brown: "Barna",
      // [Auto-translated] "Green"
      green: "Zöld",
      // [Auto-translated] "Gray"
      gray: "Szürke"
    }
  },
  creatortheme: {
    // [Auto-translated] "Primary"
    "--sjs-primary-background-500": "Elsődleges",
    // [Auto-translated] "Secondary"
    "--sjs-secondary-background-500": "Másodlagos",
    // [Auto-translated] "UI elements"
    userInterfaceBaseUnit: "Felhasználói felület elemei",
    // [Auto-translated] "Font"
    fontScale: "Betűkészlet",
    names: {

    }
  },
  preset: {
    names: {
      // [Auto-translated] "Basic"
      basic: "Alap",
      // [Auto-translated] "Advanced"
      advanced: "Haladó",
      // [Auto-translated] "Expert"
      expert: "Szakértő"
    },
    // [Auto-translated] "Preset applied"
    presetApplied: "Előbeállítás alkalmazása"
  },
  // Results of survey-core/linter, shown in the JSON tab. A message key is composed as
  linter: {
    // [Auto-translated] "Line: {0}. "
    lineNumber: "Vonal: {0}.", // {0} 1-based line number, prefixes an entry of the error list
    fixes: {
      "choices/dead-source": {
        // [Auto-translated] "Use the suggested name"
        setName: "Használd a javasolt nevet"
      },
      "choices/duplicate": {
        // [Auto-translated] "Remove the repeated item"
        removeItem: "Távolítsd el az ismétlődő tételt"
      },
      "element/unknown-type": {
        // [Auto-translated] "Use the suggested type"
        setType: "Használd a javasolt típust"
      },
      "expression/unknown-function": {
        // [Auto-translated] "Use the suggested function"
        renameFunction: "Használd a javasolt függvényt"
      },
      "mask/mismatch": {
        // [Auto-translated] "Use the suggested mask"
        setMaskType: "Használd a javasolt maszkot"
      },
      "name/duplicate": {
        // [Auto-translated] "Give the element a free name"
        renameElement: "Adjunk szabad nevet az elemnek"
      },
      "name/reserved": {
        // [Auto-translated] "Give the element a free name"
        renameElement: "Adjunk szabad nevet az elemnek"
      },
      "property/dead": {
        // [Auto-translated] "Remove the property"
        removeKey: "Távolítsd el az ingatlant"
      },
      "property/invalid-value": {
        // [Auto-translated] "Use the nearest allowed value"
        clampToRange: "Használd a legközelebbi engedélyezett értéket",
        // [Auto-translated] "Remove the property"
        removeKey: "Távolítsd el az ingatlant",
        // [Auto-translated] "Use the suggested value"
        useAllowedValue: "Használd a javasolt értéket"
      },
      "property/not-an-array": {
        // [Auto-translated] "Turn the value into a list"
        wrapInArray: "Alakítsuk át az értéket listává"
      },
      "property/required": {
        // [Auto-translated] "Give the element a name"
        setName: "Adjunk nevet az elemnek"
      },
      "property/unknown": {
        // [Auto-translated] "Remove the property"
        removeKey: "Távolítsd el az ingatlant",
        // [Auto-translated] "Rename the property"
        renameKey: "Az ingatlan átnevezése"
      },
      "reference/unknown": {
        // [Auto-translated] "Use the suggested name"
        renameReference: "Használd a javasolt nevet",
        // [Auto-translated] "Use the suggested name"
        setKeyName: "Használd a javasolt nevet"
      },
      "trigger/unknown-target": {
        // [Auto-translated] "Use the suggested name"
        setName: "Használd a javasolt nevet"
      },
      "trigger/unknown-type": {
        // [Auto-translated] "Use the suggested type"
        setType: "Használd a javasolt típust"
      },
      "validator/unknown-type": {
        // [Auto-translated] "Use the suggested type"
        setType: "Használd a javasolt típust"
      }
    },
    messages: {
      "expression/syntax": {
        // [Auto-translated] "The expression \"{expression}\" cannot be parsed."
        unparsable: "A \"{expression}\" kifejezés nem értelmezhető."
      },
      "reference/unknown": {
        // [Auto-translated] "\"{name}\" is not found - no question, panel, page, calculated value, or variable with that name exists."
        notFound: "\"{name}\" nem található meg – nincs kérdés, panel, oldal, számított érték vagy változó ilyen néven.",
        // [Auto-translated] "\"{segment}\" is not found in {containerType} \"{root}\" (reference: {name})."
        inContainer: "\"{segment}\" nem található a {containerType} \"{root}\" (hivatkozás: {name}).",
        // [Auto-translated] "\"{segment}\" is not found in the \"{scopePrefix}\" scope (reference: {name})."
        scopedUnknown: "A \"{segment}\" nem található meg a \"{scopePrefix}\" hatótávban (hivatkozás: {name}).",
        // [Auto-translated] "The keyName of \"{name}\" names \"{key}\" - \"{name}\" has no {keyNoun} with that name, so duplicate-key validation never runs."
        keyNameNotFound: "A \"{name}\" kulcsnév \"{key}\" - \"{name}\" néven nincs {keyNoun} ezzel a néven, így a duplikált kulcs validáció soha nem fut el.",
        // [Auto-translated] "\"{name}\" is not found."
        functionArgNotFound: "\"{name}\" nem található."
      },
      "reference/self": {
        // [Auto-translated] "The {prop} of \"{name}\" references the element itself (reference: {reference})."
        selfReference: "A \"{name}\" {prop} az elemre utal magára az elemre (hivatkozás: {reference})."
      },
      "name/duplicate": {
        // [Auto-translated] "The name \"{name}\" is duplicated."
        elementNames: "A \"{name}\" név megduplikált.",
        // [Auto-translated] "The calculated value name \"{name}\" is already used by another calculated value."
        calculatedValueNames: "A \"{name}\" nevű számított érték már egy másik számított érték által is használható.",
        // [Auto-translated] "The calculated value \"{name}\" shares its name with another element, so one of them shadows the other."
        calculatedValueShadowsElement: "A kiszámított \"{name}\" érték egy másik elemmel osztja meg a nevét, így az egyik árnyékolja a másikat."
      },
      "name/shadowing": {
        // [Auto-translated] "The {nameKindText} \"{name}\" of this {ownerText} is also the built-in survey variable {{builtIn}} - the survey answers {{name}} first, so this one is unreachable in expressions."
        builtInVariable: "A {ownerText} {nameKindText} \"{name}\" a beépített felmérési változó {{builtIn}} is – a felmérés először a {{name}} választ adja, így ez a kifejezések számára elérhetetlen.",
        // [Auto-translated] "The valueName \"{valueName}\" of \"{name}\" shares the value of {otherType} \"{otherName}\", which has no valueName of its own - \"{otherName}\" treats the fields \"{name}\" adds as unknown, and clearIncorrectValues() deletes them. Set its valueName to \"{valueName}\" too."
        valueNameShadowsElement: "A \"{name}\" értéke a \"{name}\" értéke osztja meg {otherType} \"{otherName}\" értékét, amelynek nincs saját értéke – a \"{otherName}\" ismeretlennek kezeli a \"{name}\" által hozzáadott mezőket, és a clearIncorrectValues() törli azokat. Állítsd be a valueName \"{valueName}\" értékre is.",
        // [Auto-translated] "The row \"{key}\" of matrixdropdown \"{otherName}\" is also {sharedKeyText} \"{name}\" sharing its value - a cell object and a single value cannot both live under one key; the runtime keeps one and deletes the other."
        dropdownRowConflict: "A \"{otherName}\" mátrixleugró menü \"{key}\" sor is {sharedKeyText}} \"{name}\" osztja meg az értékét – egy cella objektum és egyetlen érték nem élhet egyetlen kulcs alatt; a futás az egyiket megtartja, a másikat törli.",
        // [Auto-translated] "The {type} \"{name}\" shares the data key \"{dataKey}\" with {otherType} \"{otherName}\" - it keeps {shapeText} there, while \"{otherName}\" keeps {otherShapeText}; one cannot hold the other's value, so clearIncorrectValues() deletes it."
        valueShapeConflict: "A {type} \"{name}\" megosztja a \"{dataKey}\" adatkulcsot az {otherType} \"{otherName}\" használatával – ott tartja a {shapeText}, míg a \"{otherName}\" megtartja a {otherShapeText}; az egyik nem tarthatja meg a másik értékét, így a clearIncorrectValues() törli azt.",
        // [Auto-translated] "The data key \"{dataName}\" is also the comment key of \"{base}\" (its data key plus \"{suffix}\") - one write silently overwrites the other."
        commentKeyCollision: "Az adatkulcs \"{dataName}\" egyben a \"{base}\" (az adatkulcs plusz a \"{suffix}\") kommentkulcsa is – az egyik írás némán felülírja a másikat.",
        // [Auto-translated] "The data key \"{dataName}\" is also the totals key of \"{base}\" (its data key plus \"{suffix}\") - one write silently overwrites the other."
        totalKeyCollision: "Az adatkulcs \"{dataName}\" egyben a \"{base}\" (az adatkulcs plusz a \"{suffix}\") összesített kulcsa is – az egyik írás némán felülírja a másikat.",
        // [Auto-translated] "The {trigger} trigger sets the variable \"{name}\", which is also the data key of question \"{questionName}\" - the variable answers {{name}} from then on, not the question."
        variableShadowsQuestion: "A {trigger} trigger beállítja a \"{name}\" változót, amely egyben a \"{questionName}\" kérdés adatkulcsa is – a változó innentől kezdve a {{name}} választ adja, nem a kérdés."
      },
      "name/reserved": {
        // [Auto-translated] "The name \"{name}\" is reserved - a member of Object.prototype."
        questionName: "A \"{name}\" név fenntartott – az Object.prototype tagja.",
        // [Auto-translated] "The valueName \"{valueName}\" of \"{name}\" is reserved - a member of Object.prototype."
        valueName: "A \"{name}\" értéknameje \"{valueName}\" az Object.prototype tagja lesz.",
        // [Auto-translated] "The column \"{name}\" of \"{matrixName}\" is reserved - a member of Object.prototype."
        columnName: "A \"{name}\" oszlop a \"{matrixName}\" alatt van fenntartva – az Object.prototype tagja.",
        // [Auto-translated] "The item \"{name}\" of \"{questionName}\" is reserved - a member of Object.prototype."
        itemName: "A \"{questionName}\" \"{name}\" tétele az Object.prototype tagja lesz.",
        // [Auto-translated] "The row \"{rowValue}\" of \"{name}\" is reserved - a member of Object.prototype."
        rowValue: "A \"{name}\" sor \"{rowValue}\" az Object.prototype tagja lesz.",
        // [Auto-translated] "The calculated value \"{name}\" is reserved - a member of Object.prototype."
        calculatedValueName: "A kiszámított \"{name}\" érték fenntartott – az Object.prototype tagja."
      },
      "element/unknown-type": {
        // [Auto-translated] "\"{name}\" has an unknown type \"{type}\"."
        unknownType: "\"{name}\" ismeretlen típusú, \"{type}\".",
        // [Auto-translated] "\"{name}\" has no type - an element without a type is dropped."
        missingType: "A \"{name}\" nem típussal rendelkezik – egy elem, aminek nincs típusa, elhagyják."
      },
      "property/unknown": {
        // [Auto-translated] "\"{key}\" is not a property of {ownerText} ({className})."
        unknownProperty: "\"{key}\" nem a {ownerText} ({className}) tulajdonsága."
      },
      "property/dead": {
        // [Auto-translated] "\"{key}\" of {ownerText} is not serializable - it takes effect on load, and is dropped from the JSON whenever the survey is saved again."
        notSerializable: "A {ownerText} \"{key}\" nem serializálható – betöltéskor lép életbe, és a JSON-ból eltűnik, amikor a felmérést újra elmentik.",
        // [Auto-translated] "\"{key}\" and \"{aliasKey}\" of {ownerText} are two names of one property - the run time applies them in the order the JSON writes them, so \"{winner}\" wins."
        aliasDuplicate: "A {ownerText} \"{key}\" és \"{aliasKey}\" két neve egy tulajdonságnak – a futási idő a JSON írási sorrendjében alkalmazza őket, így a \"{winner}\" nyer.",
        // [Auto-translated] "\"{key}\" is set on \"{name}\", but inputType \"{inputType}\" has no bounds - the run time ignores it."
        inertMinMax: "a \"{key}\" a \"{name}\"-re van beállítva, de az inputType \"{inputType}\" korlátlanul rendelkezik – a futási idő figyelmen kívül hagyja azt."
      },
      "property/invalid-value": {
        // [Auto-translated] "The {key} of {ownerText} is {valueText} - not one of the allowed values ({allowedText})."
        notInChoices: "A {ownerText} kulcsa {valueText} – nem az engedélyezett értékek egyike ({allowedText}).",
        // [Auto-translated] "The {key} of {ownerText} is {value}, outside its allowed range {rangeText}."
        outOfRange: "A {ownerText} {kulcsa} {value}, amely kívül esik az engedélyezett tartományán {rangeText}.",
        // [Auto-translated] "The valueName \"{valueName}\" of \"{name}\" contains a \".\" - expressions read {{valueName}} as a path into \"{rootKey}\", so the data key itself can never be addressed."
        valueNameDotted: "A \"{name}\" értéknameje \"{valueName}\" egy \".\" - kifejezéseket tartalmaz, mint az \"{{valueName}} útvonalat a \"{rootKey}\"-be, így maga az adatkulcs soha nem lehet címezni."
      },
      "property/required": {
        // [Auto-translated] "{ownerText} has no \"{key}\" - the property is required for a {className}."
        missing: "A {ownerText} nem tartalmaz \"{kulcs}\" – a tulajdonság szükséges egy {className} esetén.",
        // [Auto-translated] "The name of the {className} is {valueText}, not a string - the survey cannot load it."
        notAString: "A {className} neve {valueText}, nem egy string – a felmérés nem tudja betölteni."
      },
      "property/not-an-array": {
        // [Auto-translated] "The \"{key}\" of {ownerText} is not an array - the property holds a list, and the run time wraps the value into a one-item array."
        notAnArray: "A {ownerText} \"{kulcsa}\" nem tömb – a tulajdonság listát tartalmaz, és a futás idő egy elemes tömbbe csomagolja az értéket."
      },
      "variable/collision": {
        // [Auto-translated] "The variable definition declares \"{variable}\", which is also the data key of question \"{name}\" - setting the variable deletes the answer stored under that key, and {{name}} answers the host value from then on."
        questionShadowed: "A változó definíciója \"{változó}\" kimondja, ami egyben a \"{name}\" kérdés adatkulcsa is – a változó beállítása törli a kulcs alatt tárolt választ, és {{name}} válasza a host értékre onnantól kezdve.",
        // [Auto-translated] "The variable definition declares \"{variable}\", which is also the name of calculated value \"{name}\" - both write the same slot, and whichever runs last wins."
        calculatedValueShadowed: "A változó definíciója a \"{változó}\" kihirdetését jelenti, ami egyben a számított \"{name}\" érték neve is – mindkettő ugyanazt a slotot írja, és az utolsó futás nyer."
      },
      "variable/preset": {
        // [Auto-translated] "variablePresets.definition is not a survey JSON object, so no variable is declared and no preset value can be checked."
        definitionNotAnObject: "a variablePresets.definition nem survey JSON objektum, így nincs változó deklarálva, és nem lehet ellenőrizni előbeállított értéket.",
        // [Auto-translated] "variablePresets.presets is not an array, so no preset is declared."
        presetsNotAnArray: "variablePresets.presets nem tömb, így nincs preset beállítva.",
        // [Auto-translated] "Preset #{index} is not an object."
        presetNotAnObject: "A #{index} előbeállítás nem objektum.",
        // [Auto-translated] "Preset #{index} has no name, so nothing can reference it."
        presetNameMissing: "A #{index} előbeállításnak nincs neve, így semmi sem hivatkozhat rá.",
        // [Auto-translated] "Preset \"{preset}\" carries no variables object, so it sets nothing."
        presetVariablesNotAnObject: "Az \"{preset}\" előbeállítás nem tartalmaz változó objektumot, így semmit sem állít be.",
        // [Auto-translated] "Preset \"{preset}\" is declared twice - a lookup by that name answers with the first one."
        duplicateName: "A \"{preset}\" előbeállítás kétszer van kihirdetve – egy ilyen nevű keresés az elsőt választja.",
        // [Auto-translated] "Preset \"{preset}\" sets \"{variable}\", which the variable definition does not declare."
        unknownVariable: "A \"{preset}\" előbeállító \"{változó}\" beállítja, amit a változó definíció nem hirdet.",
        // [Auto-translated] "Preset \"{preset}\" sets \"{variable}\" to a value the variable definition rejects: {errors}"
        invalidValue: "A \"{preset}\" előbeállítás a \"{változó}\" olyan értéket állít be, amelyet a változó definíciója elutasít: {errors}"
      },
      "expression/unknown-function": {
        // [Auto-translated] "The function \"{functionName}\" is not registered."
        notRegistered: "A \"{functionName}\" függvény nincs regisztrálva."
      },
      "cycle/calculated-value": {
        // [Auto-translated] "The calculated value \"{names}\" references itself in its own expression."
        self: "A kiszámított \"{names}\" érték önmagában hivatkozik önkifejezésre.",
        // [Auto-translated] "Calculated values {names} depend on each other."
        loop: "A kiszámított értékek {nevek} egymástól függnek."
      },
      "cycle/trigger": {
        // [Auto-translated] "The trigger reacts to the value it sets itself (\"{setToName}\")."
        self: "A trigger reagál az általa beállított értékre (\"{setToName}\").",
        // [Auto-translated] "Triggers form a loop through the values they set: {setRoots}."
        loop: "A triggerek hurkot alkotnak az általuk beállított értékeken: {setRoots}."
      },
      "cycle/value-write": {
        // [Auto-translated] "The {label} computes the value it writes from that value itself - each run starts from the previous result, so the value depends on how many times it runs."
        self: "A {label} magától az értékből írt értéket számítja ki – minden futás az előző eredményből indul, így az érték attól függ, hányszor fut.",
        // [Auto-translated] "The {label} only copies the value it writes, so it never sets a value."
        copiesItself: "A {label} csak az általa írt értéket másolja, így soha nem állít be értéket.",
        // [Auto-translated] "Values are written in a loop: {chain}. Each write reruns the expressions that read it, so the final values depend on the order the questions are answered in."
        loop: "Az értékek egy hurokban vannak írva: {chain}. Minden írás újra futtatja azokat az kifejezéseket, amelyek olvasták, így a végső értékek attól függnek, hogy milyen sorrendben válaszolnak a kérdésekre."
      },
      "expression/unknown-choice": {
        // [Auto-translated] "The condition compares \"{name}\" to {values} - not among its choices. Available: {available}."
        notAmongChoices: "A feltétel összehasonlítja a \"{name}\" és {values} kifejezéseket – nem a választásai között. Elérhető: {available}.",
        // [Auto-translated] "The condition compares \"{name}\" to {values} - no choice value contains it. Available: {available}."
        noChoiceContains: "A feltétel összehasonlítja a \"{name}\" és {values} – nincs választási érték tartalmazza. Elérhető: {available}."
      },
      "expression/type-mismatch": {
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" ({questionType}) has no value to compare."
        "no-value": "A feltétel a \"{operator}\" \"{name}\"-re vonatkozik: \"{recordName}\" ({questionType}) nem hasonlítható össze.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" holds {valueShapeText} - ordering and arithmetic operators do not apply to it."
        "non-scalar": "A feltétel a \"{operator}\" ({operátor}\" ({name}\" ({recordName}\" ({recordName} (érték) (értékShapeText} (érték) (érték) (érték a ShapeText}) - a sorrend és az aritmetikai operátorok nem vonatkoznak rá.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is a boolean question - ordering operators do not apply to it."
        "boolean-ordering": "A feltétel a \"{operator}\" \"{name}\"-re vonatkozik: a \"{recordName}\" egy boolean kérdés – a sorrendező operátorok nem vonatkoznak rá.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is a text question - its value is a string, so numeric comparison relies on implicit conversion."
        "text-ordering": "A feltétel a \"{operator}\" \"{name}\"-re vonatkozik: a \"{recordName}\" szöveges kérdés – értéke egy string, így a numerikus összehasonlítás implicit átalakításon alapul.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" holds a date string - comparing it to the number {constValue} cannot hold."
        "date-vs-number": "A feltétel a \"{operator}\" \"{name}\"-re vonatkozik: a \"{recordName}\" dátumláncot tartalmaz – összehasonlítva a {constValue} számmal nem érvényes.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is numeric - comparing it to the string \"{constValue}\" cannot hold."
        "number-vs-string": "A feltétel a \"{operator}\" \"{name}\"-re vonatkozik: a \"{recordName}\" numerikus – összehasonlítva a \"{constValue}\" stringrel nem érvényes.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" holds an array of selected values, so \"=\" compares the whole array."
        "array-vs-scalar": "A feltétel a \"{operator}\" ({operátor}\" ({name}\" ({name}\") a kiválasztott értékek tömbjét tartalmazza, így a \"=\" az egész tömböt összehasonlítja.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is a boolean question - comparing it to {constValue} cannot hold."
        "boolean-vs-const": "A feltétel a \"{operator}\" \"{name}\"-re vonatkozik: a \"{recordName}\" egy boolean kérdés – összehasonlítva a {constValue}-val, nem érvényes."
      },
      "expression/contradiction": {
        // [Auto-translated] "The {prop} \"{expression}\" is always false, so \"{name}\" is never shown."
        alwaysFalse: "A {prop} \"{expression}\" mindig hamis, így a \"{name}\" sosem jelenik meg.",
        // [Auto-translated] "The {prop} \"{expression}\" never holds, because {facts}."
        alwaysFalseViaConstants: "A {prop} \"{expression}\" sosem érvényes, mert {facts}.",
        // [Auto-translated] "The {prop} \"{expression}\" never holds - no allowed value satisfies it: {facts}."
        outOfRange: "A {prop} \"{expression}\" sosem érvényes – semmilyen engedélyezett érték nem felel meg: {facts}.",
        // [Auto-translated] "The {prop} \"{expression}\" contradicts itself: {facts}."
        unsatisfiable: "A {prop} \"{kifejezés}\" ellentmond önmagának: {tények}."
      },
      "expression/meaningless-condition": {
        // [Auto-translated] "The {prop} \"{expression}\" is always true, so it decides nothing."
        alwaysTrue: "A {prop} \"{kifejezés}\" mindig igaz, így semmit sem dönt.",
        // [Auto-translated] "The {prop} \"{expression}\" is arithmetic, not a comparison, so it never gives a yes or no."
        notABoolean: "A {prop} \"{kifejezés}\" aritmetikai, nem összehasonlítás, így soha nem ad igent vagy nemet.",
        // [Auto-translated] "Part of the {prop} \"{expression}\" has a result that is known upfront."
        meaninglessFragment: "A {prop} \"{expression}\" egy részének olyan eredménye van, amely előre ismert.",
        // [Auto-translated] "The {prop} \"{expression}\" always holds, because {facts} - it decides nothing."
        alwaysTrueViaConstants: "A {prop} \"{expression}\" mindig érvényes, mert {facts} - semmit sem dönt."
      },
      "expression/no-reference": {
        // [Auto-translated] "The {prop} \"{expression}\" does not read any question or variable."
        noReference: "A {prop} \"{expression}\" nem olvas semmilyen kérdést vagy változót."
      },
      "value/not-a-choice": {
        // [Auto-translated] "The default value of \"{name}\" is {valuesText}, which it can never hold. Allowed: {availableText}."
        defaultValue: "A \"{name}\" alapértelmezett értéke {valuesText}, amelyet soha nem tud tartani. Engedélyezett: {availableText}.",
        // [Auto-translated] "The correct answer of \"{name}\" is {valuesText}, which it can never hold. Allowed: {availableText}."
        correctAnswer: "A \"{name}\" helyes válasza {valuesText}, amit soha nem tud megtartani. Engedélyezett: {availableText}.",
        // [Auto-translated] "The trigger sets \"{name}\" to {valuesText}, which it can never hold. Allowed: {availableText}."
        triggerSetValue: "A trigger a \"{name}\" beállította {valuesText}-re, amit soha nem tud tartani. Engedélyezett: {availableText}.",
        // [Auto-translated] "The default row value sets \"{name}\" to {valuesText}, which it can never hold. Allowed: {availableText}."
        defaultRowValue: "Az alapértelmezett sorérték \"{name}\" beállítása {valuesText}-re, amit soha nem tud megtartani. Engedélyezett: {availableText}.",
        // [Auto-translated] "The default panel value sets \"{name}\" to {valuesText}, which it can never hold. Allowed: {availableText}."
        defaultPanelValue: "Az alapértelmezett panel érték a \"{name}\" értéket {valuesText}-re állítja, amit soha nem tud megtartani. Engedélyezett: {availableText}.",
        // [Auto-translated] "The {prop} of \"{name}\" names \"{key}\" - no such row. Available: {availableText}."
        unknownRowKey: "A \"{name}\" {prop} \"{key}\" nevet ad – nincs ilyen sor. Elérhető: {availableText}.",
        // [Auto-translated] "The {prop} of \"{name}\" names \"{key}\" - no such column. Available: {availableText}."
        unknownColumnKey: "A \"{name}\" {prop} \"{key}\" nevet ad – nincs ilyen oszlop. Elérhető: {availableText}.",
        // [Auto-translated] "The {prop} of \"{name}\" names \"{key}\" - no such template question. Available: {availableText}."
        unknownQuestionKey: "A \"{name}\" {prop} \"{key}\" nevet ad – nincs ilyen sablonkérdés. Elérhető: {availableText}.",
        // [Auto-translated] "The copyvalue trigger copies \"{fromName}\" into \"{setToName}\", but \"{fromName}\" holds {sourceShapeText} and \"{setToName}\" holds {targetShapeText}."
        copyValueShape: "A copyvalue trigger a \"{fromName}\" szót másolja a \"{setToName}\"-be, de a \"{fromName}\" tartalmazza a {sourceShapeText} és a \"{setToName}\" {targetShapeText}-t.",
        // [Auto-translated] "The copyvalue trigger copies \"{fromName}\" into \"{setToName}\", but no value of \"{fromName}\" is among the values \"{setToName}\" can hold. Allowed: {availableText}."
        copyValueNoOverlap: "A copyvalue trigger a \"{fromName}\" értéket másolja a \"{setToName}\"-be, de a \"{fromName}\" értéke nem tartozik a \"{setToName}\" értékek közül. Engedélyezett: {availableText}."
      },
      "choices/dead-source": {
        // [Auto-translated] "\"{name}\" copies its choices from \"{source}\", but no question with that name exists."
        missing: "\"{name}\" lemásolja a választásait a \"{source}\"-ből, de ezzel a névvel kapcsolatban nincs kérdés.",
        // [Auto-translated] "\"{name}\" copies its choices from itself."
        self: "\"{name}\" lemásolja a választásait önmagából.",
        // [Auto-translated] "\"{name}\" copies its choices from \"{source}\" ({sourceType}), which provides neither choices nor an array of values."
        "not-a-source": "\"{name}\" másolja a választásait a \"{source}\" ({sourceType}) szóból, amely sem választásokat, sem értéktömböt nem kínál.",
        // [Auto-translated] "\"{name}\" reads {prop} \"{field}\" from \"{source}\", but {sourceType} \"{source}\" has no such {fieldNoun}."
        "missing-field": "\"{name}\" a \"{source}\" ({source}\" ({source}\" ({source}\" ({source}) esetében nincs ilyen {fieldNoun}."
      },
      "choices/duplicate": {
        // [Auto-translated] "Another item of the {prop} of \"{name}\" already has the value {valueText} - the run time keeps both items."
        duplicateValue: "A \"{name}\" {prop} egy másik eleme már tartalmazza a {valueText} értéket – a futási idő mindkét elemet megőrzi.",
        // [Auto-translated] "The choices of \"{name}\" contain {valueText} while {toggleProp} is on - it collides with the built-in {specialItemText} item."
        specialItemCollision: "A \"{name}\" választásai tartalmazzák a {valueText}-t, míg a {toggleProp} bekapcsolva van – ütközik a beépített {specialItemText} elemmel."
      },
      "trigger/unknown-target": {
        // [Auto-translated] "The {trigger} trigger targets page \"{name}\", which does not exist."
        pageNotFound: "A {trigger} trigger a \"{name}\" oldalt célozza meg, amely nem létezik.",
        // [Auto-translated] "The {trigger} trigger targets \"{name}\", but {containerType} \"{root}\" has no {segmentNoun} \"{segment}\"."
        segmentNotFound: "A {trigger} trigger a \"{name}\" célját célozza meg, de a {containerType} \"{root}\" nem tartalmaz {segmentNoun} \"{segment}\"-t.",
        // [Auto-translated] "The {trigger} trigger {verb} \"{name}\", but no {kindText} with that name exists."
        rootNotFound: "A {trigger} kiváltja a {ige} \"{name}\"-t, de nincs {kindText} ilyen néven."
      },
      "trigger/unknown-type": {
        // [Auto-translated] "The trigger type \"{type}\" is not known."
        unknownType: "A \"{type}\" trigger típus nem ismert.",
        // [Auto-translated] "The trigger has no type."
        noType: "A ravasznak nincs típusa."
      },
      "validator/unknown-type": {
        // [Auto-translated] "The validator type \"{type}\" of \"{name}\" is not known."
        unknownType: "A \"{name}\" validátor típusa \"{type}\" nem ismert.",
        // [Auto-translated] "A validator of \"{name}\" has no type."
        noType: "A \"{name}\" validátorának nincs típusa."
      },
      "validator/dead": {
        // [Auto-translated] "The {validatorType} validator of \"{name}\" {effectText}: {causeText} ({questionType})."
        wrongValueShape: "A \"{name}\" {effectText} {validatorType} validátora: {causeText} ({questionType}).",
        // [Auto-translated] "The {validatorType} validator of \"{name}\" requires at least {min} and at most {max} - no answer satisfies it."
        minAboveMax: "A \"{name}\" {validatorType} validátora legalább {min} és legfeljebb {max} igényli – egyetlen válasz sem kielégíti azt.",
        // [Auto-translated] "The answercount validator of \"{name}\" requires at least {minCount} answers, above the {selectable} choices that can be selected together."
        minCountAboveChoices: "A \"{name}\" válaszszám validátora legalább {minCount} válaszokat igényel, a {választható} választások felett, amelyeket együtt lehet kiválasztani.",
        // [Auto-translated] "The regex validator of \"{name}\" has a pattern the engine rejects: {error}."
        invalidRegex: "A \"{name}\" regex validátora egy mintát tartalmaz, amit a motor elutasít: {error}.",
        // [Auto-translated] "The expression validator of \"{name}\" has no expression, so it always passes."
        emptyExpression: "A \"{name}\" validátorának nincs kifejezése, így mindig átmegy."
      },
      "element/count-contradiction": {
        // [Auto-translated] "The {minProp} of \"{name}\" is {min}, above its {maxProp} of {max} - the run time silently adjusts one of them."
        minAboveMax: "A \"{name}\" {minProp} {min}, a {max} {max} fölött – a futási idő némán állít be egyiket.",
        // [Auto-translated] "The {countProp} of \"{name}\" is {count}, {direction} its {boundProp} of {bound} - the run time clamps it."
        countOutOfBounds: "A \"{name}\" {countProp} {count}, {direction} a {boundProp} {bound} - a futási idő rögzíti azt.",
        // [Auto-translated] "The {stepProp} of \"{name}\" is {step}, but the range it steps through ({minProp}..{maxProp}) spans only {range} - the run time clamps it."
        stepAboveRange: "A \"{name}\" {stepProp} {step}, de az a tartomány, amelyen átlép ({minProp}.. {maxProp}) csak {range} lebeg – a futási idő rögzíti azt.",
        // [Auto-translated] "The minSelectedChoices of \"{name}\" is {min}, above the {selectable} choices that can be selected together - the question can never be answered."
        minAboveChoicesCount: "A \"{name}\" minSelectedChoices {min}, a {választható} opciók fölött áll, amelyeket együtt lehet kiválasztani – a kérdésre soha nem lehet választ adni."
      },
      "element/never-visible": {
        // [Auto-translated] "\"{name}\" can never become visible: its visibleIf reads {reads}, which {deadClause}, so the condition never holds."
        dependsOnDeadValue: "\"{name}\" soha nem válhat láthatóvá: a visibleIf {reads} (olvas} ({deadClause} következik, így a feltétel sosem érvényes."
      },
      "mask/mismatch": {
        // [Auto-translated] "The maskType \"{maskType}\" of \"{name}\" is not a known mask - the run time falls back to no mask at all."
        unknownMaskType: "A \"{maskType}\" \"{maskType}\" a \"{name}\" maszktípusa nem ismert maszk – a futási idő visszaesik arra, hogy egyáltalán nincs maszk.",
        // [Auto-translated] "The maskSettings of \"{name}\" set \"{key}\", which is not a property of the \"{maskType}\" mask - the run time drops it silently."
        unknownSettingsKey: "A \"{name}\" maskSettings beállítja a \"{key}\"-t, ami nem a \"{maskType}\" maszk tulajdonsága – a futás idő némán dobja el.",
        // [Auto-translated] "The maskSettings of \"{name}\" are set without a maskType - the run time keeps only \"saveMaskedValue\" and drops the rest."
        settingsWithoutMask: "A \"{name}\" maszkbeállításai maskType nélkül vannak beállítva – a futási idő csak a \"saveMaskedValue\" megőrzi, a többit pedig elveszi.",
        // [Auto-translated] "The {maskType} mask of \"{name}\" applies to no input: inputType \"{inputType}\" is masked only for text and tel."
        maskInertForInputType: "A \"{name}\" {maskType} maszkja nincs bemenetre vonatkozik: az inputType \"{inputType}\" csak szövegre és tel-re van lefedve.",
        // [Auto-translated] "The datetime mask of \"{name}\" sets min/max without a pattern - the bounds apply to the pattern's date parts, so without one they do nothing."
        minMaxWithoutPattern: "A \"{name}\" dátumidő-maszkja min/maxot állít be minta nélkül – a határok a minta dátumrészeire vonatkoznak, így ha nincs minta, semmit sem csinálnak.",
        // [Auto-translated] "The {maskType} mask of \"{name}\" allows at least {min} and at most {max} - no value satisfies it."
        minAboveMax: "A \"{name}\" {maskType} maszkja legalább {min} és legfeljebb {max} lehetőséget ad – egyetlen érték sem kielégíti azt."
      },
      "page/empty": {
        // [Auto-translated] "The dynamic panel \"{name}\" has an empty template - its panels have nothing to render."
        emptyTemplate: "A dinamikus \"{name}\" panelnek üres sablonja van – a panelein nincs semmi, amit megjeleníthetnék.",
        // [Auto-translated] "The {kindText} \"{name}\" has no elements."
        noElements: "A {kindText} \"{name}\" elemei vannak.",
        // [Auto-translated] "The {kindText} \"{name}\" has no elements that can ever render - every element is hidden, guarded by a condition that never holds, or empty."
        noRenderableElements: "A {kindText} \"{name}\" nem tartalmaz olyan elemeket, amelyek valaha megjeleníthetők lennének – minden elem el van rejtve, egy soha nem érvényes feltétel védi, vagy üres.",
        // [Auto-translated] "The detail elements of \"{name}\" are never shown: its detailPanelMode is \"none\", which is the default."
        detailElementsHidden: "A \"{name}\" részletelemei soha nem jelennek meg: a detailPanelMode \"none\", ami az alapértelmezett opció."
      }
    },
    // Clauses appended to a base message, in this order
    suffixes: {
      // [Auto-translated] "Position: {0}."
      atPosition: "Pozíció: {0}.", // {0} character offset
      // [Auto-translated] "It was built from the legacy name, operator and value properties of the trigger."
      fromLegacyTrigger: "A trigger régi nevéből, operátorából és értéktulajdonságaiból épült.",
      // [Auto-translated] "Inside: {0}."
      inScope: "Bent: {0}.", // {0} name of the namespace
      // [Auto-translated] "Did you mean \"{0}\"?"
      didYouMean: "Azt érted, hogy \"{0}\"?",
      // [Auto-translated] "If it is a custom component, pass its definition to the linter to enable full analysis."
      customComponentHint: "Ha egyedi komponens, add át a definícióját a linternek, hogy teljes elemzést lehessen tenni.",
      // [Auto-translated] "Register the function before linting, or list it in the linter options."
      registerFunctionHint: "Regisztráld a funkciót a lintálás előtt, vagy listázd fel a linter opciókban.",
      // [Auto-translated] "A misspelled type is silently dropped at run time, and a custom trigger is not covered by the target and cycle checks."
      triggerTypeDroppedHint: "Egy hibásan írt típus csendben eldobódik a futás idején, és egy egyedi trigger nem fedi le a célpont és a ciklus ellenőrzéseket.",
      // [Auto-translated] "If it is a variable set at run time, list it in the linter options."
      knownVariablesHint: "Ha futási időben változó van beállítva, tüntesd fel a linter opciókban.",
      // [Auto-translated] "The loop may be unreachable if the trigger conditions never hold together - verify the expressions."
      loopMayBeUnreachable: "A hurok elérhetetlen lehet, ha a trigger feltételek sosem tartanak össze – ellenőrizd a kifejezéseket.",
      // [Auto-translated] "A defaultValueExpression applies only until its question is answered."
      defaultValueExpressionNote: "Az defaultValueExpression csak addig érvényes, amíg a kérdésére választ ad.",
      // [Auto-translated] "In expression: {0}"
      inExpression: "Kifejezésben: {0}", // {0} the expression the defect was found in
      // [Auto-translated] "Referenced in bindings."
      inBindings: "Hivatkozás a kötésekben.",
      // [Auto-translated] "Referenced in the choicesByUrl {0}."
      inChoicesByUrl: "Hivatkozva a choicesByUrl {0}.", // {0} the url or the path property
      // [Auto-translated] "Referenced in the \"{0}\" text."
      inText: "Hivatkozva a \"{0}\" szövegben.", // {0} the localizable property the text belongs to
      // [Auto-translated] "{0}() reads that name from every entry of {1} \"{2}\"."
      functionArgInContainer: "{0} () minden \"{2}\" bejegyzésből olvassa fel ezt a nevet {1} bejegyzésből.",
      // [Auto-translated] "The {0}() argument names no question, panel or page."
      functionArgStandalone: "A {0}() érv nem nevez meg kérdést, panelt vagy oldalt.",
      // [Auto-translated] "The deserializer drops a key it does not know."
      deserializerDropsKey: "A deserializátor eldob egy kulcsot, amit nem ismer.",
      // [Auto-translated] "The deserializer drops a validator it cannot resolve, so nothing validates."
      validatorDroppedHint: "A deserializátor eldob egy validátort, amit nem tud megoldani, így semmi sem validálja.",
      // [Auto-translated] "The inputType is \"{0}\"."
      validatorInputType: "A bemenet típusa \"{0}\".",
      // [Auto-translated] "It is the data key of \"{0}\"."
      dataKeyOwner: "Ez az \"{0}\" adatkulcsa." // {0} the element that answers under it
    },
    // The facts a contradiction rests on. {ref} is a reference as an expression writes it,
    facts: {
      // [Auto-translated] ", "
      separator: ",",
      // [Auto-translated] " and "
      and: "és",
      // [Auto-translated] "{ref} is always {value}"
      constant: "{ref} mindig {érték}",
      // [Auto-translated] "{ref} is {bounds}"
      range: "{ref} az {határok}",
      // [Auto-translated] "at least {0}"
      atLeast: "Legalább {0}",
      // [Auto-translated] "at most {0}"
      atMost: "legfeljebb {0}",
      conflict: {
        // [Auto-translated] "{ref} cannot be both {values}"
        equalValues: "{ref} nem lehet mindkét {érték}",
        // [Auto-translated] "{ref} cannot be {value} and not be it"
        equalAndNotEqual: "{ref} nem lehet {érték} és nem az",
        // [Auto-translated] "{ref} cannot be empty and be {value}"
        emptyAndValue: "{ref} nem lehet üres és {érték}",
        // [Auto-translated] "{ref} cannot be empty and not empty"
        emptyAndNotEmpty: "{ref} nem lehet üres és nem üres",
        // [Auto-translated] "{ref} cannot be above {min} and below {max}"
        impossibleBounds: "{ref} nem lehet {min} felett és alatt {max}",
        // [Auto-translated] "{ref} is asked to be one of no value at all"
        emptySet: "{ref} azt kérik, hogy egyáltalán értéktelen legyen"
      }
    },
    // Scope hints of reference/unknown. {0} is the expression variable the hint is about.
    hints: {
      // [Auto-translated] "\"{0}.\" references are only available inside a matrix cell or a matrix detail panel."
      rowScopePrefix: "Az \"{0}.\" hivatkozások csak egy mátrix cellán vagy egy mátrix részletpanelen belül érhetők el.",
      // [Auto-translated] "\"{0}\" is only available inside a matrix cell or a matrix detail panel."
      rowScopeStandalone: "Az \"{0}\" csak egy mátrix cellán vagy egy mátrix részletpanelen belül érhető el.",
      // [Auto-translated] "\"{0}.\" references are only available inside a dynamic panel or a panel container."
      panelScopePrefix: "Az \"{0}.\" hivatkozások csak dinamikus panelen vagy paneltárolóban találhatók.",
      // [Auto-translated] "\"{0}.\" references are only available inside a dynamic panel."
      panelSiblingPrefix: "Az \"{0}.\" hivatkozások csak dinamikus panelen belül érhetők el.",
      // [Auto-translated] "\"{0}\" is only available inside a dynamic panel."
      panelStandalone: "A \"{0}\" csak dinamikus panelen belül érhető el.",
      // [Auto-translated] "\"{0}\" is only available inside choice, row and column conditions."
      itemScope: "Az \"{0}\" csak a választás, sor- és oszlopfeltételek között érhető el.",
      // [Auto-translated] "\"{0}.\" references are only available inside a composite question."
      compositeScopePrefix: "Az \"{0}.\" hivatkozások csak összetett kérdésben érhetők el.",
      // [Auto-translated] "\"{0}\" is not available inside an inArray filter, which runs against the item and then the survey."
      inArrayFilterScope: "Az \"{0}\" nem érhető el egy inArray szűrőben, amely az elem és a felmérés ellen működik.",
      // [Auto-translated] "\"{0}\" is a column of this matrix - reference it with the row prefix."
      matrixColumn: "Az \"{0}\" ennek a mátrixnak az oszlopa – hivatkozz rá a sor előtaggal.",
      // [Auto-translated] "\"{0}\" is a question of this dynamic panel - reference it with the panel prefix."
      panelQuestion: "Az \"{0}\" ennek a dinamikus panelnek a kérdése – hivatkoznak rá a panel előtagjával."
    },
    // Prose the linter reports as a "suggestion" instead of an identifier
    suggestions: {
      // [Auto-translated] "Set inputType: \"number\" on \"{0}\" if it collects numbers."
      setNumberInputType: "Állítsd be az inputType-t: \"number\" a \"{0}\"-re, ha számokat gyűjt.",
      // [Auto-translated] "Use \"contains\" or \"anyof\" for multi-select values."
      useContainsOrAnyof: "Használj \"contains\" vagy \"anyof\" opciókat többszörös kiválasztó értékekhez."
    },
    // Terms the linter splices into a message as a raw code identifier
    terms: {
      containerKind: {
        // [Auto-translated] "page"
        page: "oldal",
        // [Auto-translated] "panel"
        panel: "Panel"
      },
      // which of the three name properties shadows a built-in variable
      nameKind: {
        // [Auto-translated] "name"
        name: "Név",
        // [Auto-translated] "valueName"
        valueName: "értéknév",
        // [Auto-translated] "name"
        calculatedValue: "Név"
      },
      // the owner of a shadowed name, when the finding carries no element type
      nameOwner: {
        // [Auto-translated] "calculated value"
        calculatedValue: "Kiszámított érték",
        // [Auto-translated] "element"
        default: "elem"
      },
      // the owner of a property, when the JSON gives it no name of its own
      owner: {
        // [Auto-translated] "the survey"
        survey: "A felmérés",
        // [Auto-translated] "the {0}"
        className: "a {0}"
      },
      specialItem: {
        // [Auto-translated] "Other"
        other: "Egyéb",
        // [Auto-translated] "None"
        none: "Nincs",
        // [Auto-translated] "Refuse to answer"
        refuse: "Megtagadd a válaszadást",
        // [Auto-translated] "Don't know"
        dontknow: "Nem tudom"
      },
      deadValidatorEffect: {
        // [Auto-translated] "never fires"
        neverFires: "sosem lő",
        // [Auto-translated] "rejects every answer"
        rejectsEveryAnswer: "minden választ elutasít",
        // [Auto-translated] "cannot validate"
        default: "nem lehet validálni"
      },
      // what the answer's shape does to the validator
      deadValidatorCause: {
        // [Auto-translated] "the question holds no answer to validate"
        noAnswer: "A kérdésre nincs válasz, amit igazolni lehetne",
        // [Auto-translated] "a length is read off a text value, and this answer has none"
        textLength: "egy hosszúságot olvasnak egy szövegértékről, és ennek a válasznak nincs ilyen értéke",
        // [Auto-translated] "the answer is not a number and never can be"
        notANumber: "A válasz nem egy szám, és soha nem is lehet az",
        // [Auto-translated] "a number never matches an e-mail address"
        numberVsEmail: "Egy szám soha nem egyezik meg egy e-mail címmel",
        // [Auto-translated] "the answer is not a list of values"
        notAList: "A válasz nem értéklista",
        // [Auto-translated] "the answer is not a value it can check"
        default: "A válasz nem egy érték, amit ellenőrizni tud"
      },
      valueShape: {
        // [Auto-translated] "an array"
        array: "egy tömb",
        // [Auto-translated] "an object"
        object: "egy tárgy"
      },
      dropdownRowSharer: {
        // [Auto-translated] "a row of matrix"
        matrix: "egy mátrixsor",
        // [Auto-translated] "an item of multipletext"
        multipletext: "egy többszörös szöveg tárgya",
        // [Auto-translated] "a row or item of a question"
        default: "egy sor vagy tétel egy kérdésből"
      },
      sharedValueShape: {
        // [Auto-translated] "an array of objects"
        records: "egy objektumokból álló tömb",
        // [Auto-translated] "an object"
        object: "egy tárgy",
        // [Auto-translated] "a plain value"
        plain: "egy egyszerű érték",
        // [Auto-translated] "a value"
        default: "egy érték"
      },
      // the shapes the two ends of a copyvalue trigger hold
      copyShape: {
        // [Auto-translated] "an array of selected values"
        array: "egy kiválasztott értékekből álló tömb",
        // [Auto-translated] "a single value"
        scalar: "egyetlen érték",
        // [Auto-translated] "a value"
        default: "egy érték"
      },
      // whether a row/panel count falls below its minimum or above its maximum
      countDirection: {
        // [Auto-translated] "below"
        below: "alább",
        // [Auto-translated] "above"
        above: "fent"
      },
      // the verb of element/never-visible, by the number of questions the condition reads
      deadValueClause: {
        // [Auto-translated] "is never visible and never receives a value"
        one: "sosem látható, és soha nem kap értéket",
        // [Auto-translated] "are never visible and never receive a value"
        many: "sosem láthatóak és soha nem kapnak értéket"
      },
      targetKind: {
        // [Auto-translated] "question"
        question: "Kérdés",
        // [Auto-translated] "question or variable"
        questionvalue: "kérdés vagy változó",
        // [Auto-translated] "page"
        page: "oldal"
      },
      triggerVerb: {
        // [Auto-translated] "reads"
        fromName: "Olvasmányok",
        // [Auto-translated] "navigates to"
        gotoName: "navigál",
        // [Auto-translated] "sets"
        default: "Készletek"
      },
      // no "operator" table on purpose: an operator stays the identifier the JSON spells,
      sourceField: {
        // [Auto-translated] "template question"
        paneldynamic: "Sablon kérdés",
        // [Auto-translated] "column"
        default: "oszlop"
      },
      // the noun for the container level an unknown trigger-target segment belongs to
      segmentNoun: {
        // [Auto-translated] "template question"
        paneldynamic: "Sablon kérdés",
        // [Auto-translated] "column"
        matrixdynamic: "oszlop",
        // [Auto-translated] "item"
        multipletext: "Tárgy",
        // [Auto-translated] "row"
        matrix: "Sor",
        // [Auto-translated] "row"
        matrixdropdownRow: "Sor",
        // [Auto-translated] "column"
        matrixdropdownColumn: "oszlop",
        // [Auto-translated] "field"
        default: "Mező"
      }
    }
  },
  // Localized default JSON for new questions (see settings.toolbox.defaultJSON)
  defaultJson: {
    choices: [
      {
        value: "item1",
        // "Item 1"
        text: "Cikk 1"
      },
      {
        value: "item2",
        // "Item 2"
        text: "Cikk 2"
      },
      {
        value: "item3",
        // "Item 3"
        text: "Cikk 3"
      }
    ],
    columns: [
      {
        value: "column1",
        // "Column 1"
        text: "Oszlop 1"
      },
      {
        value: "column2",
        // "Column 2"
        text: "Oszlop 2"
      },
      {
        value: "column3",
        // "Column 3"
        text: "Oszlop 3"
      }
    ],
    rows: [
      {
        value: "row1",
        // "Row 1"
        text: "Sor 1"
      },
      {
        value: "row2",
        // "Row 2"
        text: "Sor 2"
      }
    ],
    matrixColumns: [
      {
        name: "column1",
        // "Column 1"
        title: "Oszlop 1"
      },
      {
        name: "column2",
        // "Column 2"
        title: "Oszlop 2"
      },
      {
        name: "column3",
        // "Column 3"
        title: "Oszlop 3"
      }
    ]
  },
  expressionFunctions: {
    age: {
      // [Auto-translated] "Calculates the number of full years since a birth date."
      description: "Kiszámítja a születés óta eltelt teljes évek számát.",
      params: {
        // [Auto-translated] "The date of birth, usually read from a question such as {birthdate}."
        birthdate: "A születési dátum, általában egy olyan kérdésből, mint a {birthdate}."
      }
    },
    avg: {
      // [Auto-translated] "Calculates the average of numbers provided individually or in arrays."
      description: "Kiszámítja az egyenként vagy tömbökben megadott számok átlagát.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to average."
        values: "Egyedi számok vagy számok tömbjei átlagolhatók."
      }
    },
    avgInArray: {
      // [Auto-translated] "Calculates the average of the numbers from a specified data field in a collection of items."
      description: "Kiszámítja a megadott adatmező számainak átlagát egy elemgyűjteményben.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "Az olvasandó elemek gyűjteménye, mint például a Multi-Select Matrix, Dynamic Matrix vagy Dynamic Panel válasz, amelyeket '{orders}' néven említenek.",
        // [Auto-translated] "The quoted name of the data field to average, such as a matrix column or panel question named `'quantity'`."
        valueField: "Az átlagolásra szánt adatmező idézőjeles neve, például egy mátrixoszlop vagy panelkérdés, amelynek neve ''mennyiség''.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`."
        filter: "Egy kifejezés, amely az elemeket mezőértékük alapján választja ki, például '{price} > 0'."
      }
    },
    count: {
      // [Auto-translated] "Counts individual values and array items together, including items in nested arrays. Skips `null` and `undefined`."
      description: "Megszámolja az egyes értékeket és tömbelemeket együtt, beleértve a beágyazott tömbökben lévő elemeket is. Kihagyja a 'null' és 'undefined' értékeket.",
      params: {
        // [Auto-translated] "Individual values or arrays of values to count."
        values: "Egyedi értékek vagy értéktömbök, amelyeket meg kell számolni."
      }
    },
    countInArray: {
      // [Auto-translated] "Counts how many items have a nonempty value in the specified data field."
      description: "Megszámolja, hány elemnek van nem üres értéke a megadott adatmezőben.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "Az olvasandó elemek gyűjteménye, mint például a Multi-Select Matrix, Dynamic Matrix vagy Dynamic Panel válasz, amelyeket '{orders}' néven említenek.",
        // [Auto-translated] "The quoted name of the data field to check for a value, such as a matrix column or panel question named `'quantity'`."
        valueField: "Az adatmező idézőjeles neve, amelyet egy érték ellenőrzéséhez használnak, például egy mátrixoszlop vagy panelkérdés, amelynek neve ''mennyiség''.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`."
        filter: "Egy kifejezés, amely az elemeket mezőértékük alapján választja ki, például '{price} > 0'."
      }
    },
    currentDate: {
      // [Auto-translated] "Returns the current date and time."
      description: "Visszaadja az aktuális dátumot és időt."
    },
    currentYear: {
      // [Auto-translated] "Obsolete. Use the year() function instead."
      description: "Elavult. Használja helyette az year() függvényt."
    },
    dateAdd: {
      // [Auto-translated] "Shifts a date by a given number of time units."
      description: "Egy dátumot adott időegységekkel eltol.",
      params: {
        // [Auto-translated] "The date to shift."
        date: "A váltás dátuma.",
        // [Auto-translated] "Number of units to add. Use a negative number to subtract."
        numberToAdd: "Hozzáadandó egységek száma. Használjon negatív számot a kivonáshoz.",
        // [Auto-translated] "Unit to add or subtract. Use 'days' (default), 'hours', 'minutes', 'seconds', 'months', or 'years'."
        interval: "Egység hozzáadásra vagy kivonásra. Használja a 'napokat' (alapértelmezett), 'órákat', 'perceket', 'másodperceket', 'hónapokat' vagy 'éveket'."
      }
    },
    dateDiff: {
      // [Auto-translated] "Measures the difference between two dates in the requested unit."
      description: "Méri a két dátum közötti különbséget a kért egységben.",
      params: {
        // [Auto-translated] "The start date for the comparison."
        fromDate: "Az összehasonlítás kezdő dátuma.",
        // [Auto-translated] "The end date for the comparison."
        toDate: "Az összehasonlítás végdátuma.",
        // [Auto-translated] "Unit of the result. Use 'days' (default), 'hours', 'minutes', 'seconds', 'months', or 'years'."
        interval: "Az eredmény egysége. Használja a 'napokat' (alapértelmezett), 'órákat', 'perceket', 'másodperceket', 'hónapokat' vagy 'éveket'."
      }
    },
    day: {
      // [Auto-translated] "Extracts the day of the month from a date as a number from 1 to 31."
      description: "A hónap napját egy dátumból 1-től 31-ig terjedő számként vonja ki.",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "Egy dátumérték, például {startDate}. A mai dátumot használja, ha kihagyott vagy üres."
      }
    },
    diffDays: {
      // [Auto-translated] "Obsolete. Use the diffDays() function instead."
      description: "Elavult. Használja helyette a diffDays() függvényt."
    },
    displayValue: {
      // [Auto-translated] "Looks up the display text for a question's answer."
      description: "Megkeresi a megjelenítési szöveget egy kérdés válaszáért.",
      params: {
        // [Auto-translated] "The quoted name of the question, such as 'q1'."
        questionName: "A kérdés idézett neve, például 'q1'.",
        // [Auto-translated] "The answer to look up, such as a choice's stored value. Uses the current answer if omitted or empty."
        value: "A keresett válasz, például egy választás tárolt értéke. A jelenlegi választ használja, ha kihagyott vagy üres."
      }
    },
    getComment: {
      // [Auto-translated] "Returns the comment a respondent entered for a question: the one of a given choice, or of the 'Other' item and the question comment."
      description: "Visszaadja a válaszadó által megadott megjegyzést egy kérdéshez: egy adott választás megjegyzését, vagy az \"Egyéb\" tételt és a kérdéshez fűződő megjegyzést.",
      params: {
        // [Auto-translated] "Quoted: 'q1'"
        questionName: "Idézet: 'q1'"
      }
    },
    getDate: {
      // [Auto-translated] "Converts a value to a JavaScript Date."
      description: "Egy értéket JavaScript dátummá alakít.",
      params: {
        // [Auto-translated] "A date question's answer or a date string, such as '2026-01-15'."
        value: "Egy dátumkérdés válasza vagy dátum sorozat, például '2026-01-15'."
      }
    },
    getYear: {
      // [Auto-translated] "Obsolete. Use the year() function instead."
      description: "Elavult. Használja helyette az year() függvényt."
    },
    hasValue: {
      // [Auto-translated] "Returns true when the survey data holds the key, even when its value is empty (\"\", null, {} or []), and false when the key is missing."
      description: "Igazat ad vissza, ha a felmérési adatok tartalmazzák a kulcsot, még akkor is, ha az értéke üres (\"\", null, {} vagy []), és hamis, ha hiányzik a kulcs.",
      params: {
        // [Auto-translated] "A value name or a path, quoted: 'q1', 'panel.q1', 'matrix.row1.col1'"
        name: "Egy értéknév vagy elérési út, idézőjelben: 'q1', 'panel.q1', 'matrix.row1.col1'"
      }
    },
    iif: {
      // [Auto-translated] "Chooses between two values based on a condition."
      description: "Két érték közül választ egy feltétel alapján.",
      params: {
        // [Auto-translated] "An expression that determines which value to return."
        condition: "Egy kifejezés, amely meghatározza, melyik értéket adja vissza.",
        // [Auto-translated] "The result when the condition is truthy."
        valueIfTrue: "Az eredmény, amikor a feltétel igaz.",
        // [Auto-translated] "The result when the condition is falsy."
        valueIfFalse: "Az eredmény, amikor a feltétel hamis."
      }
    },
    isContainerReady: {
      // [Auto-translated] "Returns true if every question in the specified page or panel passes validation."
      description: "Igazat ad vissza, ha a megadott oldalon vagy panelen minden kérdés átmegy az érvényesítésen.",
      params: {
        // [Auto-translated] "The quoted name of the page or panel to validate, such as 'page1'."
        nameOfPanelOrPage: "Az oldal vagy panel idézőjeles neve, például 'page1'."
      }
    },
    isDisplayMode: {
      // [Auto-translated] "Returns true when the survey is in read-only display mode or preview mode."
      description: "Igazat ad vissza, ha a felmérés csak olvasható vagy előnézeti módban van."
    },
    max: {
      // [Auto-translated] "Finds the largest number among individual arguments and array items."
      description: "A legnagyobb számot találja meg az egyes argumentumok és tömbelemek között.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to compare."
        values: "Egyedi számok vagy számtömbök, amelyeket összehasonlíthatunk."
      }
    },
    maxInArray: {
      // [Auto-translated] "Finds the largest number in a data field. Returns that number or a value from another field in the same item."
      description: "Megtalálja a legnagyobb számot egy adatmezőben. Visszaadja azt a számot vagy egy értéket egy másik mezőből ugyanabban az elemben.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "Az olvasandó elemek gyűjteménye, mint például a Multi-Select Matrix, Dynamic Matrix vagy Dynamic Panel válasz, amelyeket '{orders}' néven említenek.",
        // [Auto-translated] "The quoted name of the data field to compare, such as a matrix column or panel question named `'price'`."
        valueField: "Az összehasonlítandó adatmező idézőjeles neve, például egy mátrixoszlop vagy panelkérdés, amelynek neve ''price''.",
        // [Auto-translated] "A quoted data field name or a filter expression. If you pass a field name, the result comes from the item with the largest number."
        returnFieldOrFilter: "Idézőjeles adatmező neve vagy szűrőkifejezés. Ha mezőnevet ad át, az eredmény a legnagyobb számmal rendelkező elemtől származik.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`. Use this parameter when `returnFieldOrFilter` specifies a data field."
        filter: "Egy kifejezés, amely az elemeket a mezőértékük alapján választja ki, például '{price} > 0'. Ezt a paramétert akkor használd, amikor a 'returnFieldOrFilter' adatmezőt ad meg."
      }
    },
    min: {
      // [Auto-translated] "Finds the smallest number among individual arguments and array items."
      description: "A legkisebb számot keresi az egyes argumentumok és tömbelemek között.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to compare."
        values: "Egyedi számok vagy számtömbök, amelyeket összehasonlíthatunk."
      }
    },
    minInArray: {
      // [Auto-translated] "Finds the smallest number in a data field. Returns that number or a value from another field in the same item."
      description: "Megtalálja a legkisebb számot egy adatmezőben. Visszaadja azt a számot vagy egy értéket egy másik mezőből ugyanabban az elemben.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "Az olvasandó elemek gyűjteménye, mint például a Multi-Select Matrix, Dynamic Matrix vagy Dynamic Panel válasz, amelyeket '{orders}' néven említenek.",
        // [Auto-translated] "The quoted name of the data field to compare, such as a matrix column or panel question named `'price'`."
        valueField: "Az összehasonlítandó adatmező idézőjeles neve, például egy mátrixoszlop vagy panelkérdés, amelynek neve ''price''.",
        // [Auto-translated] "A quoted data field name or a filter expression. If you pass a field name, the result comes from the item with the smallest number."
        returnFieldOrFilter: "Idézőjeles adatmező neve vagy szűrőkifejezés. Ha mezőnevet ad át, az eredmény a legkisebb számmal rendelkező elemtől származik.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`. Use this parameter when `returnFieldOrFilter` specifies a data field."
        filter: "Egy kifejezés, amely az elemeket a mezőértékük alapján választja ki, például '{price} > 0'. Ezt a paramétert akkor használd, amikor a 'returnFieldOrFilter' adatmezőt ad meg."
      }
    },
    month: {
      // [Auto-translated] "Extracts the month from a date as a number from 1 (January) to 12 (December)."
      description: "A hónapot egy dátumból számként vonja ki 1-től (január) 12-ig (december).",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "Egy dátumérték, például {startDate}. A mai dátumot használja, ha kihagyott vagy üres."
      }
    },
    propertyValue: {
      // [Auto-translated] "Obsolete. Use a property reference such as `{$q1.visible}` instead."
      description: "Elavult. Használjon helyette egy tulajdonsághivatkozást, például '{$q 1.visible}'.",
      params: {
        // [Auto-translated] "The quoted name of the question, such as 'q1'."
        questionName: "A kérdés idézett neve, például 'q1'.",
        // [Auto-translated] "The quoted name of the property to read, such as 'visible'."
        propertyName: "Az olvasandó tulajdonság idézőjeles neve, például 'látható'."
      }
    },
    round: {
      // [Auto-translated] "Rounds a number to the nearest value at the specified precision."
      description: "A megadott pontossággal kerekít egy számot a legközelebbi értékre.",
      params: {
        // [Auto-translated] "The number to round."
        num: "A kerekítendő szám.",
        // [Auto-translated] "Number of decimal places. Defaults to 0 for rounding to a whole number."
        precision: "Tizedesjegyek száma. Alapértelmezés szerint 0 a teljes számra kerekítéskor."
      }
    },
    substring: {
      // [Auto-translated] "Extracts a portion of text using zero-based character positions."
      description: "Szövegrészletet nyer ki nulla alapú karakterpozíciókkal.",
      params: {
        // [Auto-translated] "The text to extract from. Numbers are converted to strings before characters are extracted."
        text: "A kinyerendő szöveg. A számokat karakterláncokká alakítják, mielőtt a karaktereket kinyernék.",
        // [Auto-translated] "Zero-based position of the first character to include."
        start: "Az első szereplő nulla-alapú pozíciója.",
        // [Auto-translated] "Zero-based position of the first character to leave out. Defaults to the end of the text."
        end: "Az első kihagyott karakter nulla alapú pozíciója. Alapértelmezés szerint a szöveg végére vonatkozik."
      }
    },
    sum: {
      // [Auto-translated] "Adds numbers from individual arguments and arrays, including nested arrays."
      description: "Egyedi argumentumokból és tömbökből származó számokat ad össze, beleértve a beágyazott tömböket is.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to add."
        values: "Egyedi számok vagy számtömbök, amelyeket összeadhatunk."
      }
    },
    sumInArray: {
      // [Auto-translated] "Adds the numbers from a specified data field in a collection of items."
      description: "Hozzáadja a megadott adatmező számait egy elemgyűjteményben.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "Az olvasandó elemek gyűjteménye, mint például a Multi-Select Matrix, Dynamic Matrix vagy Dynamic Panel válasz, amelyeket '{orders}' néven említenek.",
        // [Auto-translated] "The quoted name of the data field to sum, such as a matrix column or panel question named `'total'`."
        dataFieldName: "Az összegzendő adatmező idézőjeles neve, például egy mátrixoszlop vagy panelkérdés, amelynek neve ''total''.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`."
        filter: "Egy kifejezés, amely az elemeket mezőértékük alapján választja ki, például '{price} > 0'."
      }
    },
    today: {
      // [Auto-translated] "Returns today's date with the time set to `00:00:00.000`. You can add or subtract days."
      description: "Visszaadja a mai dátumot, amelynek időpontja '00:00:00.000'. Hozzáadhat vagy kivonhat napokat.",
      params: {
        // [Auto-translated] "Days to shift from today. Defaults to 0. Use -1 for yesterday."
        daysToAdd: "Napok, amikor a mai naptól eltolható. Alapértelmezés 0. Tegnapra használd -1-et."
      }
    },
    trunc: {
      // [Auto-translated] "Discards digits beyond the specified number of decimal places."
      description: "A megadott tizedesjegyek száma feletti számjegyeket dobja el.",
      params: {
        // [Auto-translated] "The number to truncate."
        num: "A levágandó szám.",
        // [Auto-translated] "Number of decimal places to keep. Defaults to 0 to keep only the integer part."
        precision: "A megtartandó tizedesjegyek száma. Alapértelmezés szerint 0, ha csak az egész rész marad meg."
      }
    },
    weekday: {
      // [Auto-translated] "Extracts the day of the week from a date as a number from 0 (Sunday) to 6 (Saturday)."
      description: "A hét napját egy dátumból számként vonja ki 0 (vasárnap) és 6 (szombat) között.",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "Egy dátumérték, például {startDate}. A mai dátumot használja, ha kihagyott vagy üres."
      }
    },
    year: {
      // [Auto-translated] "Extracts the calendar year from a date."
      description: "Kinyeri a naptári évet egy dátumból.",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "Egy dátumérték, például {startDate}. A mai dátumot használja, ha kihagyott vagy üres."
      }
    }
  }
};
setupLocale({ localeCode: "hu", strings: huStrings });