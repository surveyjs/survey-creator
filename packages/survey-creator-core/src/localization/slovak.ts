import { setupLocale } from "survey-creator-core";

export var skStrings = {
  // survey templates
  survey: {
    // "Duplicate"
    duplicate: "Duplikovať"
  },
  // Creator tabs
  tabs: {
    // "Preview"
    preview: "Textový prieskum",
    // "Themes"
    theme: "Témy",
    // "Translations"
    translation: "Preklad",
    // "Designer"
    designer: "Návrhár prieskumov",
    // "JSON Editor"
    json: "Editor JSON",
    // "Logic"
    logic: "Logika prieskumu"
  },
  // Question types
  qt: {
    // "Default"
    default: "Predvolené",
    // "Checkboxes"
    checkbox: "Začiarkavacie políčko",
    // "Long Text"
    comment: "Komentár",
    // [Auto-translated] "Rich Text"
    richtext: "Bohatý text",
    // "Image Picker"
    imagepicker: "Nástroj na výber obrázkov",
    // "Ranking"
    ranking: "Hodnotenie",
    // "Image"
    image: "Obrázok",
    // "Dropdown"
    dropdown: "Rozbaľovací zoznam",
    // [Auto-translated] "Multi-Select Dropdown"
    tagbox: "Rozbaľovacia ponuka viacerých výberov",
    // "File Upload"
    file: "Súbor",
    // "HTML"
    html: "Html",
    // "Single-Select Matrix"
    matrix: "Matica (jedna možnosť)",
    // "Multi-Select Matrix"
    matrixdropdown: "Matica (viacero možností)",
    // "Dynamic Matrix"
    matrixdynamic: "Matica (dynamické riadky)",
    // "Multiple Textboxes"
    multipletext: "Text pri viacerých možnostiach",
    // [Auto-translated] "Panel"
    panel: "Panel",
    // "Dynamic Panel"
    paneldynamic: "Panel (dynamické panely)",
    // "Radio Button Group"
    radiogroup: "Skupina tlačidiel",
    // "Rating Scale"
    rating: "Hodnotenie",
    // [Auto-translated] "Slider"
    slider: "Jazdec",
    // "Single-Line Input"
    text: "Jeden vstup",
    // [Auto-translated] "Yes/No (Boolean)"
    boolean: "Áno/Nie (Boolean)",
    // "Expression (read-only)"
    expression: "Výraz (iba na čítanie)",
    // "Signature"
    signaturepad: "Priestor na podpis",
    // [Auto-translated] "Filter"
    filter: "Filter",
    // [Auto-translated] "Button Group"
    buttongroup: "Skupina tlačidiel"
  },
  toolboxCategories: {
    // "General"
    general: "Všeobecné",
    // "Choice Questions"
    choice: "Voľba Otázky",
    // "Text Input Questions"
    text: "Otázky na zadávanie textu",
    // "Containers"
    containers: "Kontajnery",
    // "Matrix Questions"
    matrix: "Maticové otázky",
    // [Auto-translated] "Misc"
    misc: "Rôzne"
  },
  // Strings in SurveyJS Creator
  ed: {
    // "Default ({0})"
    defaultLocale: "Predvolené ({0})",
    // "Settings"
    settings: "Nastavenia prieskumu",
    // "Open settings"
    settingsTooltip: "Otvoriť nastavenia prieskumu",
    // [Auto-translated] "Survey Settings"
    surveySettings: "Nastavenia prieskumu",
    // [Auto-translated] "Survey settings"
    surveySettingsTooltip: "Nastavenia prieskumu",
    // [Auto-translated] "Theme Settings"
    themeSettings: "Nastavenia motívu",
    // [Auto-translated] "Theme settings"
    themeSettingsTooltip: "Nastavenia motívu",
    // [Auto-translated] "Creator Settings"
    creatorSettingTitle: "Nastavenia tvorcu",
    // "Show Panel"
    showPanel: "Zobraziť panel",
    // "Hide Panel"
    hidePanel: "Skryť panel",
    // [Auto-translated] "Select previous"
    prevSelected: "Výber predchádzajúceho",
    // [Auto-translated] "Select next"
    nextSelected: "Vyberte položku Ďalej",
    // [Auto-translated] "Focus previous"
    prevFocus: "Zameranie predchádzajúce",
    // [Auto-translated] "Focus next"
    nextFocus: "Zameranie ďalej",
    // [Auto-translated] "Survey"
    surveyTypeName: "Prieskum",
    // [Auto-translated] "Page"
    pageTypeName: "Strana",
    // "page"
    newPageName: "stránka",
    // "question"
    newQuestionName: "otázka",
    // [Auto-translated] "panel"
    newPanelName: "Panel",
    // "Preview Survey Again"
    testSurveyAgain: "Ďalší textový prieskum",
    // "You had to navigate to"
    navigateToMsg: "Museli ste prejsť na:",
    // "Save Survey"
    saveSurvey: "Uložiť prieskum",
    // "Save Survey"
    saveSurveyTooltip: "Uložiť prieskum",
    // [Auto-translated] "Save Theme"
    saveTheme: "Uložiť motív",
    // [Auto-translated] "Save Theme"
    saveThemeTooltip: "Uložiť motív",
    // [Auto-translated] "Hide errors"
    jsonHideErrors: "Skryť chyby",
    // [Auto-translated] "Show errors"
    jsonShowErrors: "Zobraziť chyby",
    // [Auto-translated] "Fix error"
    jsonFixError: "Oprava chyby",
    // [Auto-translated] "The survey JSON must be an object."
    jsonRootNotObject: "Survey JSON musí byť objektom.",
    // "Undo"
    undo: "Späť",
    // "Redo"
    redo: "Opakovať",
    // [Auto-translated] "Expand"
    expandTooltip: "Rozšíriť",
    // [Auto-translated] "Collapse"
    collapseTooltip: "Kolaps",
    // "Expand All"
    expandAllTooltip: "Rozbaliť všetko",
    // "Collapse All"
    collapseAllTooltip: "Zbaliť všetko",
    // [Auto-translated] "Zoom In"
    zoomInTooltip: "Priblížiť",
    // [Auto-translated] "Zoom to 100%"
    zoom100Tooltip: "Priblíženie na 100 %",
    // [Auto-translated] "Zoom Out"
    zoomOutTooltip: "Oddialiť",
    // [Auto-translated] "Lock expand/collapse state for questions"
    lockQuestionsTooltip: "Uzamknutie stavu rozbalenia/zbalenia otázok",
    // [Auto-translated] "Show more"
    showMoreChoices: "Zobraziť viac",
    // [Auto-translated] "Show less"
    showLessChoices: "Zobraziť menej",
    // [Auto-translated] "Unknown function: \"{0}\"."
    expressionUnknownFunction: "Neznáma funkcia: \"{0}\".",
    // [Auto-translated] "Unknown functions: \"{0}\"."
    expressionUnknownFunctions: "Neznáme funkcie: \"{0}\".",
    // [Auto-translated] "Unknown variable: \"{0}\"."
    expressionUnknownVariable: "Neznáma premenná: \"{0}\".",
    // [Auto-translated] "Unknown variables: \"{0}\"."
    expressionUnknownVariables: "Neznáme premenné: \"{0}\".",
    // [Auto-translated] "Syntax error."
    expressionSyntaxError: "Syntaktická chyba.",
    // [Auto-translated] "Semantic error."
    expressionSemanticsError: "Sémantická chyba.",
    // [Auto-translated] "Did you mean {0}?"
    expressionDidYouMean: "Myslel si {0}?",
    // [Auto-translated] "Insert question or variable"
    expressionInsertVariable: "Vložiť otázku alebo premennú",
    // [Auto-translated] "Insert function"
    expressionInsertFunction: "Funkcia vloženia",
    // [Auto-translated] "Type to search..."
    expressionPickerSearchPlaceholder: "Zadajte na vyhľadávanie...",
    // [Auto-translated] "Suggestions"
    expressionSuggestions: "Návrhy",
    // [Auto-translated] "Returns: {0}"
    expressionFunctionReturns: "Vrátenie: {0}", // {0} the function's return type
    // [Auto-translated] "Show details"
    expressionShowDetails: "Zobraziť detaily",
    // [Auto-translated] "Hide details"
    expressionHideDetails: "Skryť detaily",
    // "Toolbox"
    toolbox: "Súprava nástrojov",
    // [Auto-translated] "Search"
    toolboxSearch: "Hľadať",
    // [Auto-translated] "Type to search..."
    toolboxFilteredTextPlaceholder: "Zadajte reťazec pre vyhľadávanie...",
    // [Auto-translated] "No results found"
    toolboxNoResultsFound: "Nenašli sa žiadne výsledky",
    // [Auto-translated] "No properties to display"
    propertyGridEmptySurveyText: "Žiadne vlastnosti na zobrazenie",
    // [Auto-translated] "Type to search..."
    propertyGridFilteredTextPlaceholder: "Zadajte reťazec pre vyhľadávanie...",
    // [Auto-translated] "No results found"
    propertyGridNoResultsFound: "Nenašli sa žiadne výsledky",
    // [Auto-translated] "Start configuring your form"
    propertyGridPlaceholderTitle: "Začnite konfigurovať formulár",
    // [Auto-translated] "Click any category icon to explore survey settings. Additional settings will become available once you add a survey element to the design surface."
    propertyGridPlaceholderDescription: "Kliknutím na ikonu ľubovoľnej kategórie preskúmate nastavenia prieskumu. Ďalšie nastavenia budú k dispozícii po pridaní prvku prieskumu na návrhovú plochu.",
    // "Survey Results "
    surveyResults: "Výsledok prieskumu: ",
    // "As Table"
    surveyResultsTable: "Ako tabuľku",
    // "As JSON"
    surveyResultsJson: "Ako JSON",
    // "Question Title"
    resultsTitle: "Titul otázky",
    // "Question Name"
    resultsName: "Názov otázky",
    // "Answer Value"
    resultsValue: "Hodnota odpovede",
    // "Display Value"
    resultsDisplayValue: "Zobraziť hodnotu",
    // "Modified"
    modified: "Upravené",
    // "Saving"
    saving: "Ukladanie",
    // "Saved"
    saved: "Uložené",
    // "Error! Editor content is not saved."
    saveError: "Chyba! Obsah editora sa neuložil.",
    // [Auto-translated] "Theme Settings"
    themePropertyGridTitle: "Nastavenia motívu",
    // [Auto-translated] "Add Language"
    addLanguageTooltip: "Pridať jazyk",
    // [Auto-translated] "Languages"
    translationLanguages: "Jazyky",
    // [Auto-translated] "Are you certain you wish to delete all strings for this language?"
    translationDeleteLanguage: "Ste si istý, že chcete odstrániť všetky reťazce pre tento jazyk?",
    // "Select language to translate"
    translationAddLanguage: "Výber jazyka na preklad",
    // "All Strings"
    translationShowAllStrings: "Zobraziť všetky reťazce",
    // [Auto-translated] "Used Strings Only"
    translationShowUsedStringsOnly: "Iba použité reťazce",
    // [Auto-translated] "Used Strings"
    translationUsedStrings: "Použité struny",
    // [Auto-translated] "Strings to show"
    translationStringsFilter: "Reťazce na zobrazenie",
    // "All Pages"
    translationShowAllPages: "Zobraziť všetky stránky",
    // "No strings to translate. Please change the filter."
    translationNoStrings: "Žiadne reťazce na preklad. Zmeňte filter.",
    // "Export to CSV"
    translationExportToSCVButton: "Exportovať do CSV",
    // "Import from CSV"
    translationImportFromSCVButton: "Importovať z CSV",
    // [Auto-translated] "Auto-translate All"
    translateUsigAI: "Automatický preklad všetkého",
    // [Auto-translated] "Translate from: "
    translateUsigAIFrom: "Preložiť z: ",
    // [Auto-translated] "Translate remaining strings"
    translateRemainingStrings: "Prekladajte zostávajúce reťazce",
    // [Auto-translated] "Untranslated strings"
    translationDialogTitle: "Nepreložené reťazce",
    // "Merge {0} with default locale"
    translationMergeLocaleWithDefault: "Zlúčiť {0} s predvoleným miestnym nastavením",
    // [Auto-translated] "Translation..."
    translationPlaceHolder: "Preklad...",
    // [Auto-translated] "Source: "
    translationSource: "Zdroj: ",
    // [Auto-translated] "Target: "
    translationTarget: "Cieľ: ",
    // [Auto-translated] "Element"
    translationColumnElement: "Prvok",
    // [Auto-translated] "String"
    translationColumnString: "Struna",
    // [Auto-translated] "Source language"
    translationSourceLanguage: "Zdrojový jazyk",
    // [Auto-translated] "Target language"
    translationTargetLanguage: "Cieľový jazyk",
    // [Auto-translated] "{0} of {1} strings translated"
    translationProgress: "{0} {1} preložených strunov",
    // [Auto-translated] "Are you certain you wish to delete all translated strings for the selected language?"
    translationClearProgress: "Ste si istý, že chcete vymazať všetky preložené reťazce pre vybraný jazyk?",
    // [Auto-translated] "Form"
    translationSideBySideViewForm: "Forma",
    // [Auto-translated] "Grid"
    translationSideBySideViewGrid: "Mriežka",
    // [Auto-translated] "View"
    translationView: "Zobraziť",
    // [Auto-translated] "Translate Manually"
    translationTranslateManually: "Prekladať manuálne",
    // [Auto-translated] "Clear All"
    translationClearAll: "Vymazať všetko",
    // [Auto-translated] "Clear all translations for {0}?"
    translationClearAllTitle: "Vymazať všetky preklady pre {0}?",
    // [Auto-translated] "You can restore these translations with Undo."
    translationClearAllMessage: "Tieto preklady môžete obnoviť pomocou tlačidla „Späť“.",
    // [Auto-translated] "Actions"
    translationActions: "Akcie",
    // [Auto-translated] "Download as CSV"
    translationDownloadCSV: "Stiahnuť ako CSV",
    // [Auto-translated] "Translate strings"
    translateStrings: "Prekladajte reťazce",
    // [Auto-translated] "Survey Strings"
    translationSurveyStrings: "Prieskumné reťazce",
    // [Auto-translated] "No strings to translate"
    translationStateNothingToTranslate: "Žiadne reťazce na preklad",
    // [Auto-translated] "All strings are translated"
    translationStateAllTranslated: "Všetky reťazce sú preložené",
    // [Auto-translated] "{0} strings are not translated"
    translationStateUntranslated: "{0} reťazce nie sú preložené",
    // [Auto-translated] "YouTube links are not supported."
    translationYouTubeNotSupported: "Odkazy na YouTube nie sú podporované.",
    // [Auto-translated] "Export"
    themeExportButton: "Vývoz",
    // [Auto-translated] "Import"
    themeImportButton: "Import",
    // [Auto-translated] "Export"
    surveyJsonExportButton: "Vývoz",
    // [Auto-translated] "Import"
    surveyJsonImportButton: "Import",
    // [Auto-translated] "Copy to clipboard"
    surveyJsonCopyButton: "Kopírovanie do schránky",
    // [Auto-translated] "Format JSON"
    surveyJsonFormatButton: "Formát JSON",
    // [Auto-translated] "Reset theme settings to default"
    themeResetButton: "Obnovenie predvolených nastavení motívu",
    // [Auto-translated] "Do you really want to reset the theme? All your customizations will be lost."
    themeResetConfirmation: "Naozaj chcete resetovať tému? Všetky vaše prispôsobenia sa stratia.",
    // [Auto-translated] "Yes, reset the theme"
    themeResetConfirmationOk: "Áno, obnoviť motív",
    // "Add Question"
    addNewQuestion: "Pridať otázku",
    // [Auto-translated] "Select question type"
    selectQuestionType: "Vyberte typ otázky",
    // "Select page..."
    selectPage: "Vybrať stránku...",
    // [Auto-translated] "Choices are copied from"
    carryForwardChoicesCopied: "Voľby sa kopírujú z",
    // [Auto-translated] "Choices are loaded from a web service."
    choicesLoadedFromWebText: "Možnosti sa načítavajú z webovej služby.",
    // [Auto-translated] "Go to settings"
    choicesLoadedFromWebLinkText: "Prejdite na nastavenia",
    // [Auto-translated] "Preview of loaded choice options"
    choicesLoadedFromWebPreviewTitle: "Ukážka načítaných možností výberu",
    // [Auto-translated] "Edit expression"
    expressionBannerLinkText: "Edit výraz",
    // [Auto-translated] "HTML content will be here."
    htmlPlaceHolder: "Obsah HTML bude tu.",
    // [Auto-translated] "Drop a question from the toolbox here."
    panelPlaceHolder: "Tu položte otázku z panela nástrojov.",
    // [Auto-translated] "The survey is empty. Drag an element from the toolbox or click the button below."
    surveyPlaceHolder: "Prieskum je prázdny. Potiahnite prvok z panela s nástrojmi alebo kliknite na tlačidlo nižšie.",
    // [Auto-translated] "The page is empty. Drag an element from the toolbox or click the button below."
    pagePlaceHolder: "Stránka je prázdna. Potiahnite prvok z panela s nástrojmi alebo kliknite na tlačidlo nižšie.",
    // [Auto-translated] "Drag and drop an image here or click the button below and choose an image to upload"
    imagePlaceHolder: "Presuňte obrázok sem alebo kliknite na tlačidlo nižšie a vyberte obrázok, ktorý chcete nahrať",
    // "Click the \"Add Question\" button below to start creating your form."
    surveyPlaceHolderMobile: "Kliknite na tlačidlo \"Pridať otázku\" nižšie a začnite vytvárať formulár.",
    // [Auto-translated] "Your form is empty"
    surveyPlaceholderTitle: "Formulár je prázdny",
    // [Auto-translated] "Your form is empty"
    surveyPlaceholderTitleMobile: "Formulár je prázdny",
    // [Auto-translated] "Drag an element from the toolbox or click the button below."
    surveyPlaceholderDescription: "Presuňte prvok z panela s nástrojmi alebo kliknite na tlačidlo nižšie.",
    // [Auto-translated] "Drag an element from the toolbox or click the button below."
    surveyPlaceholderDescriptionMobile: "Presuňte prvok z panela s nástrojmi alebo kliknite na tlačidlo nižšie.",
    // [Auto-translated] "No preview"
    previewPlaceholderTitle: "Žiadny náhľad",
    // [Auto-translated] "No preview"
    previewPlaceholderTitleMobile: "Žiadny náhľad",
    // [Auto-translated] "The survey doesn't contain any visible elements."
    previewPlaceholderDescription: "Prieskum neobsahuje žiadne viditeľné prvky.",
    // [Auto-translated] "The survey doesn't contain any visible elements."
    previewPlaceholderDescriptionMobile: "Prieskum neobsahuje žiadne viditeľné prvky.",
    // [Auto-translated] "No strings to translate"
    translationsPlaceholderTitle: "Žiadne reťazce na preklad",
    // [Auto-translated] "No strings to translate"
    translationsPlaceholderTitleMobile: "Žiadne reťazce na preklad",
    // [Auto-translated] "Add elements to your form or change the strings filter in the toolbar."
    translationsPlaceholderDescription: "Pridajte prvky do formulára alebo zmeňte filter reťazcov na paneli s nástrojmi.",
    // [Auto-translated] "Add elements to your form or change the strings filter in the toolbar."
    translationsPlaceholderDescriptionMobile: "Pridajte prvky do formulára alebo zmeňte filter reťazcov na paneli s nástrojmi.",
    // "Click the \"Add Question\" button below to add a new element to the page."
    pagePlaceHolderMobile: "Kliknite na tlačidlo \"Pridať otázku\" nižšie a pridajte na stránku nový prvok.",
    // "Click the \"Add Question\" button below to add a new element to the panel."
    panelPlaceHolderMobile: "Kliknite na tlačidlo \"Pridať otázku\" nižšie a pridajte na panel nový prvok.",
    // [Auto-translated] "Click the button below and choose an image to upload"
    imagePlaceHolderMobile: "Kliknite na tlačidlo nižšie a vyberte obrázok, ktorý chcete nahrať",
    // [Auto-translated] "Choose Image"
    imageChooseImage: "Vyberte obrázok",
    // [Auto-translated] "Add {0}"
    addNewTypeQuestion: "Pridať {0}", // {0} is localizable question type
    // [Auto-translated] "[LOGO]"
    chooseLogoPlaceholder: "[LOGO]",
    // [Auto-translated] "Upload logo"
    chooseLogoAriaLabel: "Logo Upload",
    // [Auto-translated] "Item "
    choices_Item: "Položka ",
    // [Auto-translated] "Select a file"
    selectFile: "Vyberte súbor",
    // [Auto-translated] "Remove the file"
    removeFile: "Odstránenie súboru",
    lg: {
      // [Auto-translated] "Add New Rule"
      addNewItem: "Pridať nové pravidlo",
      // [Auto-translated] "Create a rule to customize the flow of the survey."
      empty_tab: "Vytvorte pravidlo na prispôsobenie toku prieskumu.",
      // [Auto-translated] "No logical rules"
      logicPlaceholderTitle: "Žiadne logické pravidlá",
      // [Auto-translated] "No logical rules"
      logicPlaceholderTitleMobile: "Žiadne logické pravidlá",
      // [Auto-translated] "Create a rule to customize the flow of the survey."
      logicPlaceholderDescription: "Vytvorte pravidlo na prispôsobenie toku prieskumu.",
      // [Auto-translated] "Create a rule to customize the flow of the survey."
      logicPlaceholderDescriptionMobile: "Vytvorte pravidlo na prispôsobenie toku prieskumu.",
      // "Show/hide page"
      page_visibilityName: "Viditeľnosť strany",
      // [Auto-translated] "Enable/disable page"
      page_enableName: "Povoliť/zakázať stránku",
      // [Auto-translated] "Make page required"
      page_requireName: "Nastavenie požadovanej strany",
      // "Show/hide panel"
      panel_visibilityName: "Viditeľnosť panela",
      // "Enable/disable panel"
      panel_enableName: "Panel povoliť/zakázať",
      // [Auto-translated] "Make panel required"
      panel_requireName: "Vyžaduje sa panel",
      // "Show/hide question"
      question_visibilityName: "Viditeľnosť otázky",
      // "Enable/disable question"
      question_enableName: "Otázku povoliť/zakázať",
      // "Make question required"
      question_requireName: "Vyžaduje sa voliteľná otázka",
      // [Auto-translated] "Reset question value"
      question_resetValueName: "Obnoviť hodnotu otázky",
      // [Auto-translated] "Set question value"
      question_setValueName: "Nastavenie hodnoty otázky",
      // [Auto-translated] "Show/hide column"
      column_visibilityName: "Zobraziť/skryť stĺpec",
      // [Auto-translated] "Enable/disable column"
      column_enableName: "Stĺpec Povoliť/zakázať",
      // [Auto-translated] "Make column required"
      column_requireName: "Nastavenie povinného stĺpca",
      // [Auto-translated] "Reset column value"
      column_resetValueName: "Obnovenie hodnoty stĺpca",
      // [Auto-translated] "Set column value"
      column_setValueName: "Nastavenie hodnoty stĺpca",
      // "Complete survey"
      trigger_completeName: "Dokončiť prieskum",
      // "Set answer"
      trigger_setvalueName: "Nastaviť hodnotu otázky",
      // "Copy answer"
      trigger_copyvalueName: "Kopírovať hodnotu otázky",
      // "Skip to question"
      trigger_skipName: "Prejsť na otázku",
      // "Run expression"
      trigger_runExpressionName: "Spustiť vlastný výraz",
      // "Set \"Thank You\" page markup"
      completedHtmlOnConditionName: "Vlastný text stránky s poďakovaním",
      // "Make the page visible when the logical expression evaluates to true. Otherwise, keep the page invisible."
      page_visibilityDescription: "Stránka bude viditeľná, keď logický výraz vráti hodnotu true. V opačnom prípade sa nebude zobrazovať.",
      // "Make the page visible when the logical expression evaluates to true. Otherwise, keep the panel invisible."
      panel_visibilityDescription: "Panel bude viditeľný, keď logický výraz vráti hodnotu true. V opačnom prípade sa nebude zobrazovať.",
      // "Make the panel and all elements inside it enabled when the logical expression evaluates to true. Otherwise, keep them disabled."
      panel_enableDescription: "Panel a všetky jeho prvky sa povolia, keď logický výraz vráti hodnotu true. V opačnom prípade budú zakázané.",
      // "Make the question visible when the logical expression evaluates to true. Otherwise, keep the question invisible."
      question_visibilityDescription: "Otázka bude viditeľná, keď logický výraz vráti hodnotu true. V opačnom prípade sa nebude zobrazovať.",
      // "Make the question enabled when the logical expression evaluates to true. Otherwise, keep the question disabled."
      question_enableDescription: "Otázka sa povolí, keď logický výraz vráti hodnotu true. V opačnom prípade zostane zakázaná.",
      // "Question becomes required when the logical expression evaluates to true."
      question_requireDescription: "Otázka bude povinná, keď logický výraz vráti hodnotu true.",
      // "When the logical expression evaluates to true, the survey ends, and the respondent sees the \"Thank you\" page."
      trigger_completeDescription: "Keď logický výraz vráti hodnotu true, prieskum bude dokončený a používateľovi sa zobrazí stránka s poďakovaním.",
      // "When question values used in the logical expression are changed, and the expression evaluates to true, the specified value is assigned to the selected question."
      trigger_setvalueDescription: "V prípade, že sa zmenia hodnoty, ktoré sa používajú v rámci logického výrazu, a logický výraz vráti hodnotu true, pre vybratú otázku sa nastaví daná hodnota.",
      // "When question values used in the logical expression are changed, and the expression evaluates to true, the value of the selected question is copied to another question."
      trigger_copyvalueDescription: "V prípade, že sa zmenia hodnoty otázok, ktoré sa používajú v rámci logického výrazu, a logický výraz vráti hodnotu true, hodnota jednej vybratej otázky sa skopíruje na ďalšiu vybratú otázku.",
      // "When the logical expression evaluates to true, the survey focuses/jumps to the selected question."
      trigger_skipDescription: "Keď logický výraz vráti hodnotu true, prieskum prejde/nastaví sa na vybratú otázku.",
      // "When the logical expression evaluates to true, the survey evaluates another expression. Optionally, the result of the latter expression can be assigned as a value to the selected question"
      trigger_runExpressionDescription: "Keď logický výraz vráti hodnotu true, vykoná sa vlastný výraz. Voliteľne môžete nastaviť tento výraz na vybratú otázku.",
      // "If the logical expression evaluates to true, the \"Thank You\" page displays the specified content."
      completedHtmlOnConditionDescription: "Keď logický výraz vráti hodnotu true, predvolený text na stránke s poďakovaním sa zmení na zadaný text.",
      // [Auto-translated] "New rule"
      itemEmptyExpressionText: "Nové pravidlo",
      // "make page {0} visible"
      page_visibilityText: "Stránka {0} bude viditeľná", // {0} page name
      // "make panel {0} visible"
      panel_visibilityText: "Panel {0} bude viditeľný", // {0} panel name
      // "make panel {0} enable"
      panel_enableText: "Panel {0} bude povolený", // {0} panel name
      // "make question {0} visible"
      question_visibilityText: "Otázka {0} bude viditeľná", // {0} question name
      // "make question {0} enable"
      question_enableText: "Otázka {0} bude povolená", // {0} question name
      // "make question {0} required"
      question_requireText: "Otázka {0} sa bude vyžadovať", // {0} question name
      // [Auto-translated] "reset value for question: {0}"
      question_resetValueText: "Resetovať hodnotu pre otázku: {0}", // {0} question name.
      // [Auto-translated] "assign value: {1} to question: {0}"
      question_setValueText: "Priradiť hodnotu: {1} otázku: {0}", // {0} question name and {1} setValueExpression
      // [Auto-translated] "make column {0} of question {1} visible"
      column_visibilityText: "Zviditeľnenie stĺpcových {0} otázok {1}", // {0} column name, {1} question name
      // [Auto-translated] "make column {0} of question {1} enable"
      column_enableText: "Nastavenie {0}  otázky {1} povolenie", // {0} column name, {1} question name
      // [Auto-translated] "make column {0} of question {1} required"
      column_requireText: "Urobiť stĺpec {0} otázky {1} povinné", // {0} column name, {1} question name
      // [Auto-translated] "reset cell value for column: {0}"
      column_resetValueText: "Obnoviť hodnotu bunky pre stĺpec: {0}", // {0} column name
      // [Auto-translated] "assign cell value: {1} to column: {0}"
      column_setValueText: "Priradenie hodnoty bunky: {1} do stĺpca: {0}", // {0} column name and {1} setValueExpression
      // [Auto-translated] "An expression whose result will be assigned to the target question."
      setValueExpressionPlaceholder: "Výraz, ktorého výsledok bude priradený k cieľovej otázke.",
      // [Auto-translated] "Enter a value..."
      calculatedValuePlaceholder: "Zadajte hodnotu...",
      // "survey becomes completed"
      trigger_completeText: "Prieskum bude dokončený",
      // "set into question: {0} value {1}"
      trigger_setvalueText: "Nastaviť v otázke: {0} hodnotu {1}", // {0} question name, {1} setValue
      // [Auto-translated] "clear question value: {0}"
      trigger_setvalueEmptyText: "jasná hodnota otázky: {0}", // {0} question name
      // "copy into question: {0} value from question {1}"
      trigger_copyvalueText: "Kopírovať do otázky: {0} hodnotu z otázky {1}", // {0} and {1} question names
      // "survey skip to the question {0}"
      trigger_skipText: "V prieskume prejsť na otázku {0}", // {0} question name
      // "run expression: '{0}'"
      trigger_runExpressionText1: "Spustiť výraz: „{0}“", // {0} the expression
      // " and set its result into question: {0}"
      trigger_runExpressionText2: " a nastaviť výsledok v otázke: {0}", // {0} question name
      // "show custom text for the \"Thank You\" page."
      completedHtmlOnConditionText: "Zobraziť vlastný text pre stránku s poďakovaním.",
      // [Auto-translated] "All Questions"
      showAllQuestions: "Všetky otázky",
      // [Auto-translated] "All Action Types"
      showAllActionTypes: "Všetky typy akcií",
      // "Condition(s)"
      conditions: "Podmienka(-y)",
      // "Action(s)"
      actions: "Akcia(-e)",
      // "Define action(s)"
      actionsEditorTitle: "Definovať akciu(-e)",
      // "Delete Action"
      deleteAction: "Odstrániť akciu",
      // "Add Action"
      addNewAction: "Pridať novú akciu",
      // "Select action..."
      selectedActionCaption: "Vybrať akciu na pridanie...",
      // "The logic expression is empty or invalid. Please correct it."
      expressionInvalid: "Logický výraz je prázdny alebo neplatný. Opravte ho.",
      // "Please fix issues in your action(s)."
      actionInvalid: "Odstráňte problémy v akcii(-ách).",
      // [Auto-translated] "Logical rules are incomplete"
      uncompletedRule_title: "Logické pravidlá sú neúplné",
      // [Auto-translated] "You have not completed some of the logical rules. If you leave the tab now, the changes will be lost. Do you still want to leave the tab without completing the changes?"
      uncompletedRule_text: "Nedokončili ste niektoré logické pravidlá. Ak kartu teraz opustíte, zmeny sa stratia. Stále chcete opustiť kartu bez dokončenia zmien?",
      // [Auto-translated] "Yes"
      uncompletedRule_apply: "Áno",
      // [Auto-translated] "No, I want to complete the rules"
      uncompletedRule_cancel: "Nie, chcem dokončiť pravidlá"
    }
  },
  // Host application variables
  vp: {
    // [Auto-translated] "Variable preset"
    selectorTitle: "Prednastavenie premenných",
    // [Auto-translated] "None"
    noPreset: "Žiadna",
    // [Auto-translated] "View variable values"
    view: "Zobraziť hodnoty premenných",
    // [Auto-translated] "Variable values"
    viewTitle: "Hodnoty premenných",
    // [Auto-translated] "Manage presets"
    edit: "Spravovať predvoľby",
    // [Auto-translated] "Variable Presets"
    editorTitle: "Predvojby premenných",
    // [Auto-translated] "Preset"
    presetName: "Prednastavená predsada",
    // [Auto-translated] "Description"
    presetDescription: "Popis",
    // [Auto-translated] "Add preset"
    addPreset: "Pridať prednastavenie",
    // [Auto-translated] "New preset"
    newPresetName: "Nový predvoľb",
    // [Auto-translated] "Delete preset"
    deletePreset: "Vymazať prednastavenie",
    // [Auto-translated] "Back"
    back: "Späť",
    // [Auto-translated] "A preset with this name already exists"
    presetNameIsNotUnique: "Preset s týmto názvom už existuje",
    // [Auto-translated] "Enter a preset name"
    presetNameIsEmpty: "Zadajte prednastavený názov",
    // [Auto-translated] "Preset"
    listNameColumn: "Prednastavená predsada",
    // [Auto-translated] "Description"
    listDescriptionColumn: "Popis"
  },
  // AI assistant for expressions and conditions
  aiex: {
    // [Auto-translated] "Expression Assistant"
    title: "Asistent výrazov",
    // [Auto-translated] "Write with AI"
    actionTitle: "Píšte s AI",
    // [Auto-translated] "Describe what the expression should do"
    promptTitle: "Opíšte, čo by mal výraz robiť",
    // [Auto-translated] "For example: show this question when the respondent is 18 or older"
    promptPlaceholder: "Napríklad: zobraziť túto otázku, keď má respondent 18 alebo viac rokov",
    // [Auto-translated] "Describe the condition in words"
    promptLineTitle: "Opíšte stav slovami",
    // [Auto-translated] "Generate"
    generate: "Generovať",
    // [Auto-translated] "Refine"
    refine: "Zdokonaliť",
    // [Auto-translated] "Explain"
    explain: "Vysvetli",
    // [Auto-translated] "Stop"
    stop: "Stop",
    // [Auto-translated] "Accept"
    accept: "Prijať",
    // [Auto-translated] "Reject"
    reject: "Odmietnuť",
    // [Auto-translated] "Apply fix: {0}"
    applyFix: "Aplikujte opravu: {0}",
    // [Auto-translated] "Current expression"
    currentExpression: "Súčasný výraz",
    // [Auto-translated] "Suggested expression"
    newExpression: "Navrhovaný výraz",
    // [Auto-translated] "Reads as"
    readsAs: "Číta sa takto",
    // [Auto-translated] "The assistant's explanation"
    explanation: "Vysvetlenie asistenta",
    // [Auto-translated] "Check results"
    findings: "Skontrolujte výsledky",
    // [Auto-translated] "Error"
    severityError: "Chyba",
    // [Auto-translated] "Warning"
    severityWarning: "Upozornenie",
    // [Auto-translated] "Info"
    severityInfo: "Informácie",
    // [Auto-translated] "in \"{0}\""
    inAction: "v \"{0}\"",
    // [Auto-translated] "Describe the expression and select Generate."
    statusReady: "Popíšte výraz a vyberte Generovať.",
    // [Auto-translated] "Waiting for the assistant..."
    statusLoading: "Čaká na asistenta...",
    // [Auto-translated] "The request was cancelled."
    statusCancelled: "Žiadosť bola zrušená.",
    // [Auto-translated] "The assistant reported: {0}"
    statusError: "Asistent uviedol: {0}",
    // [Auto-translated] "The assistant did not suggest an expression."
    statusEmpty: "Asistent nenavrhol žiadny výraz.",
    // [Auto-translated] "Review the suggested expression."
    statusReview: "Preštudujte si navrhovaný výraz.",
    // [Auto-translated] "The assistant explained the current expression."
    statusExplained: "Asistent vysvetlil aktuálny výraz.",
    // [Auto-translated] "The suggested expression has errors and cannot be accepted."
    blockedByErrors: "Navrhovaný výraz obsahuje chyby a nemožno ho akceptovať.",
    // [Auto-translated] "The suggested expression could not be checked for every place it is written to, so it cannot be accepted."
    notChecked: "Navrhovaný výraz nebolo možné skontrolovať na každom mieste, kam je zapísaný, takže ho nemožno akceptovať.",
    // [Auto-translated] "Add an action to the rule before asking the assistant."
    noActions: "Pridajte k pravidlu akciu predtým, než sa opýtate asistenta.",
    // [Auto-translated] "The first suggestion had errors and was corrected automatically."
    fixedAutomatically: "Prvý návrh obsahoval chyby a bol automaticky opravený."
  },
  // Property Editors
  pe: {
    panel: {
      // [Auto-translated] "Panel name"
      name: "Názov panela",
      // [Auto-translated] "Panel title"
      title: "Názov panelu",
      // [Auto-translated] "Panel description"
      description: "Popis panelu",
      // [Auto-translated] "Make the panel visible if"
      visibleIf: "Zviditeľnite panel, ak",
      // [Auto-translated] "Make the panel required if"
      requiredIf: "Nastavte panel tak, aby bol povinný, ak",
      // [Auto-translated] "Question order within the panel"
      questionOrder: "Poradie otázok v rámci panelu",
      // [Auto-translated] "Move the panel to page"
      page: "Presunutie panela na stranu",
      // [Auto-translated] "Display the panel on a new line"
      startWithNewLine: "Zobrazenie panela na novom riadku",
      // [Auto-translated] "Panel collapse state"
      state: "Stav zbalenia panela",
      // [Auto-translated] "Inline panel width"
      width: "Šírka vnoreného panela",
      // [Auto-translated] "Minimum panel width"
      minWidth: "Minimálna šírka panelu",
      // [Auto-translated] "Maximum panel width"
      maxWidth: "Maximálna šírka panelu",
      // [Auto-translated] "Number this panel"
      showNumber: "Očíslujte tento panel"
    },
    panellayoutcolumn: {
      // [Auto-translated] "Effective width, %"
      effectiveWidth: "Efektívna šírka, %",
      // [Auto-translated] "Question title width, px"
      questionTitleWidth: "Šírka názvu otázky, px"
    },
    paneldynamic: {
      // [Auto-translated] "Panel name"
      name: "Názov panela",
      // [Auto-translated] "Panel title"
      title: "Názov panelu",
      // [Auto-translated] "Panel description"
      description: "Popis panelu",
      // [Auto-translated] "Entry display mode"
      displayMode: "Režim vstupného zobrazenia",
      // [Auto-translated] "Make the panel visible if"
      visibleIf: "Zviditeľnite panel, ak",
      // [Auto-translated] "Make the panel required if"
      requiredIf: "Nastavte panel tak, aby bol povinný, ak",
      // [Auto-translated] "Move the panel to page"
      page: "Presunutie panela na stranu",
      // [Auto-translated] "Display the panel on a new line"
      startWithNewLine: "Zobrazenie panela na novom riadku",
      // [Auto-translated] "Panel collapse state"
      state: "Stav zbalenia panela",
      // [Auto-translated] "Inline panel width"
      width: "Šírka vnoreného panela",
      // [Auto-translated] "Minimum panel width"
      minWidth: "Minimálna šírka panela",
      // [Auto-translated] "Maximum panel width"
      maxWidth: "Maximálna šírka panela",
      // [Auto-translated] "Confirm entry removal"
      confirmDelete: "Potvrdiť odstránenie záznamu",
      // [Auto-translated] "Entry description pattern"
      templateDescription: "Vzor popisu záznamu",
      // [Auto-translated] "Entry title pattern"
      templateTitle: "Vzor názvu záznamu",
      // [Auto-translated] "Entry title placeholder"
      templateTitlePlaceholder: "Zástupca názvu príspevku",
      // [Auto-translated] "Empty panel text"
      noEntriesText: "Prázdny text panela",
      // [Auto-translated] "Tab title pattern"
      templateTabTitle: "Vzor názvu tabulátora",
      // [Auto-translated] "Tab title placeholder"
      tabTitlePlaceholder: "Zástupný symbol názvu tabulátora",
      // [Auto-translated] "Make an individual entry visible if"
      templateVisibleIf: "Zviditeľnenie jednotlivého záznamu, ak",
      // [Auto-translated] "Number the panel"
      showNumber: "Očíslujte panel",
      // [Auto-translated] "Panel title alignment"
      titleLocation: "Zarovnanie názvu panela",
      // [Auto-translated] "Panel description alignment"
      descriptionLocation: "Zarovnanie popisu panela",
      // [Auto-translated] "Question title alignment"
      templateQuestionTitleLocation: "Zarovnanie názvu otázky",
      // [Auto-translated] "Question title width"
      templateQuestionTitleWidth: "Šírka názvu otázky",
      // [Auto-translated] "Error message alignment"
      templateErrorLocation: "Zarovnanie chybových hlásení",
      // [Auto-translated] "New entry location"
      newPanelPosition: "Nové miesto vstupu",
      // [Auto-translated] "Entries per page"
      pageSize: "Záznamy na stránku",
      // [Auto-translated] "Allow users to sort entries"
      allowSort: "Umožniť používateľom triediť položky",
      // [Auto-translated] "Prevent duplicate responses in the following question"
      keyName: "Zabránenie duplicitným odpovediam v nasledujúcej otázke"
    },
    question: {
      // [Auto-translated] "Question name"
      name: "Názov otázky",
      // [Auto-translated] "Question title"
      title: "Názov otázky",
      // [Auto-translated] "Question description"
      description: "Opis otázky",
      // [Auto-translated] "Show the title and description"
      showTitle: "Zobraziť názov a popis",
      // [Auto-translated] "Make the question visible if"
      visibleIf: "Zviditeľnite otázku, ak",
      // [Auto-translated] "Make the question required if"
      requiredIf: "Urobte otázku povinnou, ak",
      // [Auto-translated] "Move the question to page"
      page: "Presunutie otázky na stránku",
      // [Auto-translated] "Question box collapse state"
      state: "Stav zbalenia poľa otázok",
      // [Auto-translated] "Number this question"
      showNumber: "Číslo tejto otázky",
      // [Auto-translated] "Question title alignment"
      titleLocation: "Zarovnanie názvu otázky",
      // [Auto-translated] "Question description alignment"
      descriptionLocation: "Zarovnanie popisu otázky",
      // [Auto-translated] "Error message alignment"
      errorLocation: "Zarovnanie chybových hlásení",
      // [Auto-translated] "Increase the inner indent"
      indent: "Zväčšenie vnútornej zarážky",
      // [Auto-translated] "Inline question width"
      width: "Vnorená šírka otázky",
      // [Auto-translated] "Minimum question width"
      minWidth: "Minimálna šírka otázky",
      // [Auto-translated] "Maximum question width"
      maxWidth: "Maximálna šírka otázky",
      // [Auto-translated] "Update input field value"
      textUpdateMode: "Aktualizácia hodnoty vstupného poľa"
    },
    signaturepad: {
      // [Auto-translated] "Signature area width"
      signatureWidth: "Šírka oblasti podpisu",
      // [Auto-translated] "Signature area height"
      signatureHeight: "Výška oblasti podpisu",
      // [Auto-translated] "Auto-scale the signature area"
      signatureAutoScaleEnabled: "Automatická zmena mierky oblasti podpisu",
      // [Auto-translated] "Show a placeholder within signature area"
      showPlaceholder: "Zobrazenie zástupného objektu v oblasti podpisu",
      // [Auto-translated] "Placeholder text"
      placeholder: "Zástupný text",
      // [Auto-translated] "Placeholder text in read-only or preview mode"
      placeholderReadOnly: "Zástupný text v režime iba na čítanie alebo v režime ukážky",
      // [Auto-translated] "Show the Clear button within signature area"
      allowClear: "Zobrazenie tlačidla Vymazať v oblasti podpisu",
      // [Auto-translated] "Minimum stroke width"
      penMinWidth: "Minimálna šírka zdvihu",
      // [Auto-translated] "Maximum stroke width"
      penMaxWidth: "Maximálna šírka zdvihu",
      // [Auto-translated] "Stroke color"
      penColor: "Farba ťahu"
    },
    comment: {
      // [Auto-translated] "Input field height (in lines)"
      rows: "Výška vstupného poľa (v riadkoch)"
    },
    // "Question numbering"
    showQuestionNumbers: "Zobraziť čísla otázok",
    // "Question indexing type"
    questionStartIndex: "Otázka sa začína indexom (1, 2 alebo „A“, „a“)",
    expression: {
      // [Auto-translated] "Expression name"
      name: "Názov výrazu",
      // [Auto-translated] "Expression title"
      title: "Názov výrazu",
      // [Auto-translated] "Expression description"
      description: "Popis výrazu",
      // [Auto-translated] "Expression"
      expression: "Výraz"
    },
    trigger: {
      // [Auto-translated] "Expression"
      expression: "Výraz"
    },
    calculatedvalue: {
      // [Auto-translated] "Expression"
      expression: "Výraz"
    },
    filter: {
      // [Auto-translated] "Question to filter"
      targetQuestion: "Otázka na filtrovanie",
      // [Auto-translated] "Filter fields"
      fields: "Filtrovať polia",
      // [Auto-translated] "Show quick filters"
      showQuickFilters: "Zobraziť rýchle filtre",
      // [Auto-translated] "Show search bar"
      showSearchBar: "Zobraziť vyhľadávací panel",
      // [Auto-translated] "Fields to search"
      searchFields: "Polia na vyhľadávanie",
      // [Auto-translated] "Search placeholder text"
      searchPlaceholder: "Vyhľadávanie zástupného textu",
      // [Auto-translated] "Show the All Filters button"
      showAllFiltersButton: "Zobraziť tlačidlo Všetky filtre",
      // [Auto-translated] "Filter presets"
      presets: "Prednastavenia filtra",
      // [Auto-translated] "Default preset"
      defaultPreset: "Predvolené prednastavenie",
      // [Auto-translated] "Show presets"
      showPresets: "Zobraziť prednastavenia",
      // [Auto-translated] "Allow users to edit presets"
      allowEditPresets: "Povoliť používateľom upravovať prednastavenia",
      // [Auto-translated] "Allow users to add presets"
      allowAddPresets: "Povoliť používateľom pridávať prednastavenia",
      // [Auto-translated] "Allow users to delete presets"
      allowDeletePresets: "Povoliť používateľom vymazať prednastavenia"
    },
    filterpreset: {
      // [Auto-translated] "Preset name"
      name: "Názov prednastavenia",
      // [Auto-translated] "Preset title"
      title: "Prednastavený názov",
      // [Auto-translated] "Filter expression"
      expression: "Výraz filtra",
      // [Auto-translated] "Allow users to edit this preset"
      allowEdit: "Povoliť používateľom upravovať toto prednastavenie",
      // [Auto-translated] "Allow users to delete this preset"
      allowDelete: "Povoliť používateľom vymazať toto prednastavenie"
    },
    filterfield: {
      // [Auto-translated] "Field name"
      name: "Názov poľa",
      // [Auto-translated] "Field title"
      title: "Názov ihriska",
      // [Auto-translated] "Available operators"
      operators: "Dostupní operátori",
      // [Auto-translated] "Show in quick filters"
      showInQuickFilters: "Zobraziť v rýchlych filtroch"
    },
    sortcriterion: {
      // [Auto-translated] "Sort by"
      field: "Zoradiť podľa",
      // [Auto-translated] "Order"
      direction: "Poradie"
    },
    urlconditionitem: {
      // [Auto-translated] "Expression"
      expression: "Vyjadrenie"
    },
    htmlconditionitem: {
      // [Auto-translated] "Expression"
      expression: "Vyjadrenie"
    },
    // survey templates
    survey: {
      // [Auto-translated] "Survey title"
      title: "Názov prieskumu",
      // [Auto-translated] "Survey description"
      description: "Opis prieskumu",
      // [Auto-translated] "Make the survey read-only"
      readOnly: "Nastavenie prieskumu iba na čítanie",
      // [Auto-translated] "Regional formats"
      regionalFormat: "Regionálne formáty"
    },
    page: {
      // [Auto-translated] "Page name"
      name: "Názov stránky",
      // [Auto-translated] "Page title"
      title: "Názov stránky",
      // [Auto-translated] "Page description"
      description: "Popis stránky",
      // [Auto-translated] "Make the page visible if"
      visibleIf: "Zviditeľniť stránku, ak",
      // [Auto-translated] "Make the page required if"
      requiredIf: "Nastavte stránku ako povinnú, ak",
      // [Auto-translated] "Time limit to complete the page"
      timeLimit: "Časový limit na dokončenie stránky",
      // [Auto-translated] "Question order on the page"
      questionOrder: "Poradie otázok na stránke"
    },
    matrixdropdowncolumn: {
      // [Auto-translated] "Column name"
      name: "Názov stĺpca",
      // [Auto-translated] "Column title"
      title: "Názov stĺpca",
      // [Auto-translated] "Prevent duplicate responses"
      isUnique: "Zabráňte duplicitným odpovediam",
      // [Auto-translated] "Column width"
      width: "Šírka stĺpca",
      // [Auto-translated] "Minimum column width"
      minWidth: "Minimálna šírka stĺpca",
      // [Auto-translated] "Input field height (in lines)"
      rows: "Výška vstupného poľa (v riadkoch)",
      // [Auto-translated] "Make the column visible if"
      visibleIf: "Zviditeľnite stĺpec, ak",
      // [Auto-translated] "Make the column required if"
      requiredIf: "Nastavte stĺpec ako povinný, ak",
      // [Auto-translated] "Each option in a separate column"
      showInMultipleColumns: "Každá možnosť v samostatnom stĺpci",
      // [Auto-translated] "Allow sorting by this column"
      allowSort: "Povoľte triedenie podľa tohto stĺpca"
    },
    matrixcolumn: {
      // [Auto-translated] "Clear others in the same row"
      isExclusive: "Vymazanie ostatných v rovnakom riadku"
    },
    multipletextitem: {
      // [Auto-translated] "Name"
      name: "Meno",
      // [Auto-translated] "Title"
      title: "Titul"
    },
    masksettings: {
      // [Auto-translated] "Save masked value in survey results"
      saveMaskedValue: "Uložte maskovanú hodnotu do výsledkov prieskumu"
    },
    regionalformat: {
      // [Auto-translated] "Region"
      locale: "Región",
      // [Auto-translated] "Date pattern"
      datePattern: "Dátumový vzor",
      // [Auto-translated] "Time pattern"
      timePattern: "Časový vzor",
      // [Auto-translated] "Decimal separator"
      decimalSeparator: "Desatinný separator",
      // [Auto-translated] "Thousands separator"
      thousandsSeparator: "Tisícový oddeľovač",
      // [Auto-translated] "Currency symbol"
      currencySymbol: "Symbol meny",
      // [Auto-translated] "Currency pattern"
      currencyPattern: "Menový vzor"
    },
    patternmask: {
      // [Auto-translated] "Value pattern"
      pattern: "Hodnotový vzor"
    },
    datetimemask: {
      // [Auto-translated] "Minimum value"
      min: "Minimálna hodnota",
      // [Auto-translated] "Maximum value"
      max: "Maximálna hodnota"
    },
    numericmask: {
      // [Auto-translated] "Allow negative values"
      allowNegativeValues: "Povolenie záporných hodnôt",
      // [Auto-translated] "Thousands separator"
      thousandsSeparator: "Oddeľovač tisícov",
      // [Auto-translated] "Decimal separator"
      decimalSeparator: "Oddeľovač desatinných miest",
      // [Auto-translated] "Value precision"
      precision: "Presnosť hodnoty",
      // [Auto-translated] "Show trailing zeros"
      showTrailingZeros: "Zobraziť trailing zeros",
      // [Auto-translated] "Minimum value"
      min: "Minimálna hodnota",
      // [Auto-translated] "Maximum value"
      max: "Maximálna hodnota"
    },
    currencymask: {
      // [Auto-translated] "Currency symbol"
      currencySymbol: "Symbol meny",
      // [Auto-translated] "Currency pattern"
      currencyPattern: "Menový vzor"
    },
    // [Auto-translated] "Clear others when selected"
    isExclusive: "Vymažte ostatné, keď sú vybraté",
    // [Auto-translated] "Display both text and value"
    showValue: "Zobrazenie textu aj hodnoty",
    // [Auto-translated] "Require user to enter a comment"
    isCommentRequired: "Vyžadovať od používateľa zadanie komentára",
    // "Display area height"
    imageHeight: "Výška obrázka",
    // "Display area width"
    imageWidth: "Šírka obrázka",
    // "Join identifier"
    valueName: "Názov hodnoty",
    // [Auto-translated] "Default display value for dynamic texts"
    defaultDisplayValue: "Predvolená zobrazená hodnota pre dynamické texty",
    // [Auto-translated] "Label alignment"
    rateDescriptionLocation: "Zarovnanie štítkov",
    // [Auto-translated] "Cell error message alignment"
    cellErrorLocation: "Zarovnanie chybového hlásenia bunky",
    // [Auto-translated] "Enabled"
    enabled: "Povolené",
    // [Auto-translated] "Disabled"
    disabled: "Invalidný",
    // [Auto-translated] "Inherit"
    inherit: "Zdediť",
    // [Auto-translated] "Clear"
    clear: "Jasný",
    // [Auto-translated] "Set"
    set: "Množina",
    // [Auto-translated] "Change"
    change: "Zmeniť",
    // [Auto-translated] "Close"
    close: "Zavrieť",
    // "Delete"
    delete: "Vymazať",
    // "Add New"
    addNew: "Pridať nové",
    // "Click to add an item..."
    addItem: "Kliknutím pridať položku...",
    // [Auto-translated] "Click to remove the item..."
    removeItem: "Kliknutím položku odstránite...",
    // [Auto-translated] "Add {0}"
    addItemAriaLabel: "Pridaj {0}",
    // [Auto-translated] "Remove {0}"
    removeItemAriaLabel: "Odstráňte {0}",
    // [Auto-translated] "Drag the item"
    dragItem: "Potiahnite položku",
    // [Auto-translated] "Expand nested choices"
    expandNestedChoices: "Rozšíriť vnorené voľby",
    // [Auto-translated] "Collapse nested choices"
    collapseNestedChoices: "Collapse vnorené voľby",
    // [Auto-translated] "Expand nested choices of {0}"
    expandNestedChoicesAriaLabel: "Rozšírte vnorené voľby {0}",
    // [Auto-translated] "Collapse nested choices of {0}"
    collapseNestedChoicesAriaLabel: "Kolaps vnorených rozhodnutí {0}",
    // [Auto-translated] "Show description"
    showDescription: "Popis relácie",
    // [Auto-translated] "Hide description"
    hideDescription: "Popis skrýť",
    // "Edit"
    edit: "Upraviť",
    // [Auto-translated] "Done"
    doneEditing: "Robené",
    // [Auto-translated] "Value is empty"
    emptyValue: "Hodnota je prázdna",
    // "Manual Entry"
    fastEntry: "Rýchle zadanie",
    // "Value '{0}' is not unique"
    fastEntryNonUniqueError: "Hodnota \"{0}\" nie je jedinečná",
    // [Auto-translated] "Please limit the number of items from {0} to {1}"
    fastEntryChoicesCountError: "Obmedzte počet položiek od {0} do {1}",
    // [Auto-translated] "Please enter at least {0} items"
    fastEntryChoicesMinCountError: "Zadajte aspoň {0} položiek",
    // [Auto-translated] "Enter the list of choice options and their IDs in the following format:\n\nid|option\n\nA choice option ID is not visible to respondents and can be used in conditional rules."
    fastEntryPlaceholder: "Zadajte zoznam možností výberu a ich ID v nasledujúcom formáte:\n\nid|možnosť\n\nID možnosti voľby nie je viditeľné pre respondentov a môže byť použité v podmienených pravidlách.",
    // "Please select the action"
    conditionActionEmpty: "Vyberte akciu",
    // "Select a question..."
    conditionSelectQuestion: "Vybrať otázku...",
    // "Select a page..."
    conditionSelectPage: "Vybrať stránku...",
    // "Select a panel..."
    conditionSelectPanel: "Vybrať panel...",
    // "Press ctrl+space to get expression completion hint"
    aceEditorHelp: "Klávesovou skratkou ctrl+space získate tip na dokončenie výrazu",
    // [Auto-translated] "Preview answers before submitting"
    showPreviewBeforeComplete: "Náhľad odpovedí pred odoslaním",
    // [Auto-translated] "Enabled by a condition"
    overridingPropertyPrefix: "Povolené podmienečnou podmienkou",
    // [Auto-translated] "Reset"
    resetToDefaultCaption: "Vynulovanie",
    // "Please enter a value"
    propertyIsEmpty: "Zadajte hodnotu",
    // "Please enter a unique value"
    propertyIsNoUnique: "Zadajte jedinečnú hodnotu",
    // "Please enter a unique name"
    propertyNameIsNotUnique: "Zadajte jedinečný názov",
    // "Do not use reserved words: \"item\", \"choice\", \"panel\", \"row\"."
    propertyNameIsIncorrect: "Nepoužívajte vyhradené slová: \"položka\", \"výber\", \"panel\", \"riadok\".",
    // "You don't have any items yet"
    listIsEmpty: "Pridajte novú položku",
    // [Auto-translated] "No choices"
    "listIsEmpty@choices": "Žiadne možnosti",
    // [Auto-translated] "No custom rating values"
    "listIsEmpty@rateValues": "Žiadne vlastné hodnotenia",
    // [Auto-translated] "No custom labels"
    "listIsEmpty@customLabels": "Žiadne vlastné štítky",
    // [Auto-translated] "No areas"
    "listIsEmpty@areas": "Žiadne oblasti",
    // [Auto-translated] "No columns"
    "listIsEmpty@columns": "Žiadne stĺpce",
    // [Auto-translated] "No layout columns"
    "listIsEmpty@gridLayoutColumns": "Žiadne stĺpce rozloženia",
    // [Auto-translated] "No rows"
    "listIsEmpty@rows": "Žiadne hádky",
    // [Auto-translated] "No validation rules"
    "listIsEmpty@validators": "Žiadne validačné pravidlá",
    // [Auto-translated] "No custom variables"
    "listIsEmpty@calculatedValues": "Žiadne vlastné premenné",
    // [Auto-translated] "No triggers"
    "listIsEmpty@triggers": "Žiadne spúšťače",
    // [Auto-translated] "No conditional markup"
    "listIsEmpty@completedHtmlOnCondition": "Žiadne podmienené značkovanie",
    // [Auto-translated] "No links"
    "listIsEmpty@navigateToUrlOnCondition": "Žiadne odkazy",
    // [Auto-translated] "No pages"
    "listIsEmpty@pages": "Žiadne stránky",
    // [Auto-translated] "No sort levels"
    "listIsEmpty@sortCriteria": "Žiadne triedenie úrovní",
    // [Auto-translated] "No presets"
    "listIsEmpty@filterPresets": "Žiadne prednastavenia",
    // [Auto-translated] "No fields"
    "listIsEmpty@filterFields": "Žiadne polia",
    // [Auto-translated] "Add choice"
    "addNew@choices": "Pridajte výber",
    // [Auto-translated] "Add rating value"
    "addNew@rateValues": "Pridajte hodnotu hodnotenia",
    // [Auto-translated] "Add label"
    "addNew@customLabels": "Pridať štítok",
    // [Auto-translated] "Add area"
    "addNew@areas": "Pridať plochu",
    // [Auto-translated] "Add column"
    "addNew@columns": "Pridať stĺpec",
    // [Auto-translated] "Add row"
    "addNew@rows": "Pridať riadok",
    // [Auto-translated] "Add rule"
    "addNew@validators": "Pridať pravidlo",
    // [Auto-translated] "Add variable"
    "addNew@calculatedValues": "Pridaj premennú",
    // [Auto-translated] "Add trigger"
    "addNew@triggers": "Pridať spúšťač",
    // [Auto-translated] "Add markup"
    "addNew@completedHtmlOnCondition": "Pridaj značku",
    // [Auto-translated] "Add link"
    "addNew@navigateToUrlOnCondition": "Pridať odkaz",
    // [Auto-translated] "Add page"
    "addNew@pages": "Pridať stránku",
    // [Auto-translated] "Add sort level"
    "addNew@sortCriteria": "Pridať úroveň triedenia",
    // [Auto-translated] "Add preset"
    "addNew@filterPresets": "Pridať prednastavenie",
    // [Auto-translated] "Add field"
    "addNew@filterFields": "Pridať pole",
    // "Value"
    value: "Hodnota",
    // [Auto-translated] "Text"
    text: "Text",
    // "Image or video file URL"
    imageLink: "Odkaz na obrázok",
    // [Auto-translated] "URL"
    url: "URL",
    // "Path to data"
    path: "Cesta",
    choicesbyurl: {
      // [Auto-translated] "Web service URL"
      url: "URL adresa webovej služby",
      // [Auto-translated] "Get value to store from the following property"
      valueName: "Získanie hodnoty na uloženie z nasledujúcej vlastnosti"
    },
    // "Get value to display from the following property"
    titleName: "Titulný názov",
    // [Auto-translated] "Get file URLs from the following property"
    imageLinkName: "Získanie URL adries súborov z nasledujúcej vlastnosti",
    // "Accept empty response"
    allowEmptyResponse: "Povoliť prázdnu odozvu",
    // "Survey Title"
    surveyTitlePlaceholder: "Sem vložte titul prieskumu",
    // "Page {num}"
    pageTitlePlaceholder: "Sem zadajte titul stránky",
    // [Auto-translated] "Panel Title"
    panelTitlePlaceholder: "Názov panelu",
    // [Auto-translated] "Start Page"
    startPageTitlePlaceholder: "Úvodná stránka",
    // "Description"
    descriptionPlaceholder: "Zadať opis",
    // "Description"
    surveyDescriptionPlaceholder: "Zadať opis prieskumu",
    // "Description"
    pageDescriptionPlaceholder: "Zadať opis stránky",
    // [Auto-translated] "Wrap choices"
    textWrapEnabled: "Možnosti zabalenia",
    // "Enable the \"Other\" option"
    showOtherItem: "Obsahuje inú položku",
    // "Rename the \"Other\" option"
    otherText: "Text inej položky",
    // "Enable the \"None\" option"
    showNoneItem: "Neobsahuje žiadnu položku",
    // [Auto-translated] "Enable the \"Refuse to Answer\" option"
    showRefuseItem: "Povoľte možnosť \"Odmietnuť odpoveď\"",
    // [Auto-translated] "Enable the \"Don't Know\" option"
    showDontKnowItem: "Povoľte možnosť \"Neviem\"",
    // "Rename the \"None\" option"
    noneText: "Text pri žiadnej položke",
    // "Enable the \"Select All\" option"
    showSelectAllItem: "Obsahuje vybraté všetky položky",
    // "Rename the \"Select All\" option"
    selectAllText: "Text pri výbere všetkých položiek",
    // "Minimum value for auto-generated items"
    choicesMin: "Minimálna hodnota pre automaticky vygenerované položky",
    // "Maximum value for auto-generated items"
    choicesMax: "Maximálna hodnota pre automaticky vygenerované položky",
    // "Step value for auto-generated items"
    choicesStep: "Rozdiel medzi automaticky vygenerovanými položkami",
    // "Name"
    name: "Názov",
    // "Title"
    title: "Titul",
    // "Cell input type"
    cellType: "Typ bunky",
    // "Column count"
    colCount: "Počet stĺpcov",
    // "Choice order"
    choicesOrder: "Poradie vybratých možností",
    // [Auto-translated] "Allow custom choices"
    allowCustomChoices: "Povolenie vlastných volieb",
    // [Auto-translated] "\"Create Custom Choice\" command text"
    createCustomChoiceText: "Text príkazu \"Create Custom Choice\"",
    // "Visible"
    visible: "Je viditeľné?",
    // "Required"
    isRequired: "Vyžaduje sa?",
    // [Auto-translated] "Require a positive answer"
    requireTrue: "Vyžadujte pozitívnu odpoveď",
    // [Auto-translated] "Mark as required"
    markRequired: "Označiť podľa potreby",
    // [Auto-translated] "Remove the required mark"
    removeRequiredMark: "Odstráňte požadovanú značku",
    // "Require an answer in each row"
    eachRowRequired: "Vyžadovať odpoveď pre všetky riadky",
    // [Auto-translated] "Prevent duplicate responses in rows"
    eachRowUnique: "Zabráňte duplicitným odpovediam v riadkoch",
    // "Error message for required questions"
    requiredErrorText: "Text chyby pri povinných položkách",
    // [Auto-translated] "Error message when Yes is required"
    requireTrueErrorText: "Chybová správa, keď je potrebné Áno",
    // "Display the question on a new line"
    startWithNewLine: "Začína sa novým riadkom?",
    // "Rows"
    rows: "Počet riadkov",
    // "Columns"
    cols: "Počet stĺpcov",
    // "Placeholder text within input field"
    placeholder: "Vložiť zástupný symbol",
    // "Show preview area"
    showPreview: "Zobraziť oblasť náhľadu",
    // "Store file content in JSON result as text"
    storeDataAsText: "Uložiť obsahu súboru vo výsledku JSON ako text",
    // "Maximum file size (in bytes)"
    maxSize: "Maximálna veľkosť súboru v bajtoch",
    // [Auto-translated] "Maximum number of files"
    maxFiles: "Maximálny počet súborov",
    // "Row count"
    rowCount: "Počet riadkov",
    // [Auto-translated] "Rows per page"
    pageSize: "Riadky na stránku",
    // [Auto-translated] "Allow users to sort rows"
    allowSort: "Umožniť používateľom triediť riadky",
    // [Auto-translated] "Maximum sort levels"
    maxSortLevel: "Maximálne úrovne triedenia",
    // [Auto-translated] "Default sort order"
    sortCriteria: "Predvolené poradie triedenia",
    // [Auto-translated] "Show sort bar"
    showSortBar: "Zobraziť triediaci panel",
    // "Columns layout"
    columnLayout: "Rozloženie stĺpcov",
    // "\"Add Row\" button alignment"
    addRowButtonLocation: "Poloha tlačidla na pridanie riadka",
    // [Auto-translated] "Transpose rows to columns"
    transposeData: "Transponovanie riadkov do stĺpcov",
    // "\"Add Row\" button text"
    addRowText: "Text tlačidla na pridanie riadka",
    // "\"Remove Row\" button text"
    removeRowText: "Text tlačidla na odstránenie riadka",
    // [Auto-translated] "Input field title pattern"
    singleInputTitleTemplate: "Vzor názvu vstupného poľa",
    // "Minimum rating value"
    rateMin: "Minimálne hodnotenie",
    // "Maximum rating value"
    rateMax: "Maximálne hodnotenie",
    // "Step value"
    rateStep: "Krok hodnotenia",
    // "Minimum value label"
    minRateDescription: "Opis minimálneho hodnotenia",
    // "Maximum value label"
    maxRateDescription: "opis maximálneho hodnotenia",
    // "Input type"
    inputType: "Typ vstupu",
    // "Default Answer"
    defaultValue: "Predvolená hodnota",
    // "Default texts"
    cellsDefaultRow: "Predvolené texty buniek",
    // "Maximum character limit"
    maxLength: "Maximálna dĺžka",
    // [Auto-translated] "and"
    and: "a",
    // [Auto-translated] "or"
    or: "alebo",
    // "Remove"
    remove: "Odstrániť",
    // "Add Condition"
    addCondition: "Pridať podmienku",
    // [Auto-translated] "Select a question to start configuring conditions."
    emptyLogicPopupMessage: "Vyberte otázku a začnite konfigurovať podmienky.",
    // [Auto-translated] "If"
    if: "Ak",
    // [Auto-translated] "then"
    then: "potom",
    // [Auto-translated] "Target question"
    setToName: "Cieľová otázka",
    // [Auto-translated] "Question to copy answer from"
    fromName: "Otázka na kopírovanie odpovede",
    // [Auto-translated] "Question to skip to"
    gotoName: "Otázka na preskočenie",
    // [Auto-translated] "Rule is incorrect"
    ruleIsNotSet: "Pravidlo je nesprávne",
    // [Auto-translated] "Add to the survey results"
    includeIntoResult: "Pridanie k výsledkom prieskumu",
    // [Auto-translated] "Calculate only on survey completion"
    calculateOnComplete: "Vypočítať iba po dokončení prieskumu",
    // "Make the title and description visible"
    showTitle: "Zobraziť/skryť titul",
    // "Select a survey language"
    locale: "Predvolený jazyk",
    // "Select device type"
    simulator: "Vybrať zariadenie",
    // "Switch to landscape orientation"
    landscapeOrientation: "Na šírku",
    // [Auto-translated] "Switch to portrait orientation"
    portraitOrientation: "Prepnutie na orientáciu na výšku",
    // "Clear hidden question values"
    clearInvisibleValues: "Odstrániť neviditeľné hodnoty",
    // "Limit to one response"
    cookieName: "Názov súboru cookie (na zabránenie lokálneho spustenia prieskumu dvakrát)",
    // "Auto-save survey progress on page change"
    partialSendEnabled: "Odoslať výsledky prieskumu na ďalšiu stránku",
    // "Save the \"Other\" option value as a separate property"
    storeOthersAsComment: "Uložiť hodnotu „iné“ v samostatnom poli",
    // "Show page titles"
    showPageTitles: "Zobraziť tituly stránok",
    // "Show page numbers"
    showPageNumbers: "Zobraziť čísla stránok",
    // "\"Previous Page\" button text"
    pagePrevText: "Text tlačidla pre predchádzajúcu stránku",
    // "\"Next Page\" button text"
    pageNextText: "Text tlačidla pre ďalšiu stránku",
    // "\"Complete Survey\" button text"
    completeText: "Text tlačidla dokončenia",
    // "\"Review Answers\" button text"
    previewText: "Text tlačidla ukážky",
    // [Auto-translated] "Show the preview page in navigation"
    showPreviewInNavigation: "Zobraziť náhľadovú stránku v navigácii",
    // [Auto-translated] "Preview page title in navigation"
    previewNavigationTitle: "Náhľad názvu stránky v navigácii",
    // "\"Edit Answer\" button text"
    editText: "Text tlačidla úpravy",
    // "\"Start Survey\" button text"
    startSurveyText: "Text tlačidla spustenia",
    // "Show navigation buttons"
    showNavigationButtons: "Zobraziť navigačné tlačidlá (predvolená navigácia)",
    // [Auto-translated] "Navigation buttons alignment"
    navigationButtonsLocation: "Zarovnanie navigačných tlačidiel",
    // "Show the \"Previous Page\" button"
    showPrevButton: "Zobraziť tlačidlo predchádzajúce (používateľ sa môže vráiť na predchádzajúcu stránku)",
    // "First page is a start page"
    firstPageIsStartPage: "Prvá stránka v prieskume je úvodná stránka.",
    // "Show the \"Thank You\" page"
    showCompletePage: "Na konci zobraziť stránku s dokončením (completedHtml)",
    // "Auto-advance to the next page"
    autoAdvanceEnabled: "Po zodpovedaní všetkých otázok prejsť na ďalšiu stránku automaticky",
    // [Auto-translated] "Complete the survey automatically"
    autoAdvanceAllowComplete: "Vyplňte prieskum automaticky",
    // "Show the progress bar"
    showProgressBar: "Zobraziť indikátor priebehu",
    // [Auto-translated] "Progress bar alignment"
    progressBarLocation: "Zarovnanie indikátora priebehu",
    // "Question title alignment"
    questionTitleLocation: "Poloha titulu otázky",
    // "Question title width"
    questionTitleWidth: "Šírka názvu otázky",
    // "Required symbol(s)"
    requiredMark: "Povinný symbol(-y) otázok",
    // "Question title template, default is: '{no}. {require} {title}'"
    questionTitleTemplate: "Šablóna titulu otázky, predvolená je:  „{no}. {require} {title}“",
    // "Error message alignment"
    questionErrorLocation: "Poloha chyby otázky",
    // "Focus first question on a new page"
    autoFocusFirstQuestion: "Prechod na prvú otázku pri zmene stránky",
    // [Auto-translated] "Enable choice shortcuts"
    choiceShortcutsEnabled: "Povoliť skratky na výber",
    // [Auto-translated] "Show formatting toolbar"
    toolbarVisibility: "Zobraziť panel nástrojov formátovania",
    // [Auto-translated] "Show keyboard hints"
    showKeyboardHints: "Zobraziť tipy na klávesnicu",
    // "Question order"
    questionOrder: "Poradie prvkov na stránke",
    // "Time limit to complete the survey"
    timeLimit: "Maximálny čas na dokončenie prieskumu",
    // "Time limit to complete one page"
    timeLimitPerPage: "Maximálny čas na dokončenie stránky v rámci prieskumu",
    // [Auto-translated] "Use a timer"
    showTimer: "Použitie časovača",
    // "Timer alignment"
    timerLocation: "Zobraziť panel s časovačom",
    // "Timer mode"
    timerInfoMode: "Zobraziť režim panela s časovačom",
    // "Enable entry addition"
    allowAddPanel: "Povoliť pridanie panela",
    // "Enable entry removal"
    allowRemovePanel: "Povoliť odstránenie panela",
    // "\"Add Entry\" button text"
    addPanelText: "Text pri pridaní panela",
    // "\"Remove Entry\" button text"
    removePanelText: "Text pri odstránení panela",
    // "Show all elements on one page"
    isSinglePage: "Zobraziť všetky prvky na jednej stránke",
    // "HTML markup"
    html: "Html",
    // [Auto-translated] "Answer"
    setValue: "Odpoveď",
    // [Auto-translated] "Storage format"
    dataFormat: "Formát úložiska",
    // [Auto-translated] "Enable row addition"
    allowAddRows: "Povoliť pridávanie riadkov",
    // [Auto-translated] "Enable row removal"
    allowRemoveRows: "Povoliť odstránenie riadkov",
    // [Auto-translated] "Enable row reordering"
    allowRowReorder: "Povolenie zmeny poradia riadkov",
    // [Auto-translated] "Does not apply if you specify the exact display area width or height."
    responsiveImageSizeHelp: "Nepoužije sa, ak zadáte presnú šírku alebo výšku oblasti zobrazenia.",
    // [Auto-translated] "Minimum display area width"
    minImageWidth: "Minimálna šírka zobrazovacej plochy",
    // [Auto-translated] "Maximum display area width"
    maxImageWidth: "Maximálna šírka zobrazovacej plochy",
    // [Auto-translated] "Minimum display area height"
    minImageHeight: "Minimálna výška zobrazovacej plochy",
    // [Auto-translated] "Maximum display area height"
    maxImageHeight: "Maximálna výška zobrazovacej plochy",
    // "Minimum value"
    minValue: "Minimálna hodnota",
    // "Maximum value"
    maxValue: "Maximálna hodnota",
    // [Auto-translated] "Case insensitive"
    caseInsensitive: "Nerozlišujú sa veľké a malé písmená",
    // "Minimum length (in characters)"
    minLength: "Minimálna dĺžka",
    // "Allow digits"
    allowDigits: "Povoliť čísla",
    // "Minimum count"
    minCount: "Minimálny počet",
    // "Maximum count"
    maxCount: "Maximálny počet",
    // "Regular expression"
    regex: "Regulárny výraz",
    surveyvalidator: {
      // [Auto-translated] "Notification message for invalid input"
      text: "Oznámenie o neplatnom vstupe",
      // [Auto-translated] "Valid when"
      expression: "Platné, keď",
      // [Auto-translated] "Notification type"
      notificationType: "Typ oznámenia",
      // [Auto-translated] "Maximum length (in characters)"
      maxLength: "Maximálna dĺžka (v znakoch)"
    },
    // "Total row header"
    totalText: "Celkom – text",
    // "Aggregation method"
    totalType: "Celkom – typ",
    // "Total value expression"
    totalExpression: "Celkom – výraz",
    // "Total value display format"
    totalDisplayStyle: "Celkom – štýl zobrazenia",
    // "Currency"
    totalCurrency: "Celkom – mena",
    // "Formatted string"
    totalFormat: "Celkom – formát",
    // [Auto-translated] "Survey logo"
    logo: "Logo prieskumu",
    // [Auto-translated] "Survey layout"
    questionsOnPageMode: "Rozloženie prieskumu",
    // [Auto-translated] "Restrict answer length"
    maxTextLength: "Obmedzenie dĺžky odpovede",
    // [Auto-translated] "Restrict comment length"
    maxCommentLength: "Obmedzenie dĺžky komentára",
    // [Auto-translated] "Comment area height (in lines)"
    commentAreaRows: "Výška oblasti komentárov (v riadkoch)",
    // [Auto-translated] "Auto-expand text areas"
    autoGrowComment: "Automatické rozbalenie textových oblastí",
    // [Auto-translated] "Allow users to resize text areas"
    allowResizeComment: "Povolenie používateľom meniť veľkosť textových oblastí",
    // "Update input field values"
    textUpdateMode: "Aktualizácia hodnoty textovej otázky",
    // [Auto-translated] "Input mask type"
    maskType: "Typ vstupnej masky",
    // [Auto-translated] "Set focus on the first invalid answer"
    autoFocusFirstError: "Zameranie na prvú neplatnú odpoveď",
    // [Auto-translated] "Run validation"
    checkErrorsMode: "Spustenie overenia pravosti",
    // [Auto-translated] "Validate empty fields on lost focus"
    validateVisitedEmptyFields: "Overenie prázdnych polí pri strate zamerania",
    // [Auto-translated] "Redirect to an external link after submission"
    navigateToUrl: "Presmerovanie na externý odkaz po odoslaní",
    // [Auto-translated] "Dynamic external link"
    navigateToUrlOnCondition: "Dynamické externé prepojenie",
    // [Auto-translated] "Markup to show if the user already filled out this survey"
    completedBeforeHtml: "Značky na zobrazenie, či používateľ už vyplnil tento prieskum",
    // [Auto-translated] "\"Thank You\" page markup"
    completedHtml: "Označenie stránky s poďakovaním",
    // [Auto-translated] "Dynamic \"Thank You\" page markup"
    completedHtmlOnCondition: "Dynamické označenie stránky s poďakovaním",
    // [Auto-translated] "Markup to show while survey model is loading"
    loadingHtml: "Značenie, ktoré sa zobrazí počas načítavania modelu prieskumu",
    // [Auto-translated] "Comment area text"
    commentText: "Text oblasti komentárov",
    // [Auto-translated] "Autocomplete type"
    autocomplete: "Typ automatického dokončovania",
    // "Label for \"True\""
    labelTrue: "Označenie \"Pravda\"",
    // "Label for \"False\""
    labelFalse: "Označenie \"False\"",
    // "Show the Clear button"
    allowClear: "Zobraziť titulok možností",
    // [Auto-translated] "Search mode"
    searchMode: "Režim vyhľadávania",
    // [Auto-translated] "Display format"
    displayStyle: "Formát zobrazenia",
    // [Auto-translated] "Formatted string"
    format: "Formátovaný reťazec",
    // [Auto-translated] "Maximum fractional digits"
    maximumFractionDigits: "Maximálny zlomkový počet číslic",
    // [Auto-translated] "Minimum fractional digits"
    minimumFractionDigits: "Minimálne zlomkové číslice",
    // [Auto-translated] "Display grouping separators"
    useGrouping: "Oddeľovače zoskupení zobrazení",
    // [Auto-translated] "Enable multiple file upload"
    allowMultiple: "Povolenie nahrávania viacerých súborov",
    // [Auto-translated] "Preview uploaded images"
    allowImagesPreview: "Náhľad nahraných obrázkov",
    // [Auto-translated] "Accepted file categories"
    acceptedCategories: "Akceptované kategórie súborov",
    // [Auto-translated] "Additional file extensions"
    acceptedTypes: "Ďalšie prípony súboru",
    // [Auto-translated] "Wait for upload to complete"
    waitForUpload: "Počkajte na dokončenie nahrávania",
    // [Auto-translated] "Row details alignment"
    detailPanelMode: "Zarovnanie detailov riadkov",
    // [Auto-translated] "Minimum number of rows"
    minRowCount: "Minimálny počet riadkov",
    // [Auto-translated] "Maximum number of rows"
    maxRowCount: "Maximálny počet riadkov",
    // [Auto-translated] "Row count expression"
    rowCountExpression: "Výraz počtu riadkov",
    // "Confirm row removal"
    confirmDelete: "Potvrdenie odstránenia riadka",
    // [Auto-translated] "Confirmation message"
    confirmDeleteText: "Potvrdzovacia správa",
    // [Auto-translated] "Initial number of entries"
    panelCount: "Počiatočný počet záznamov",
    // [Auto-translated] "Minimum number of entries"
    minPanelCount: "Minimálny počet záznamov",
    // [Auto-translated] "Maximum number of entries"
    maxPanelCount: "Maximálny počet záznamov",
    // [Auto-translated] "Entry count expression"
    panelCountExpression: "Výraz počtu vstupov",
    // [Auto-translated] "Initial entry state"
    panelsState: "Počiatočný stav zadania",
    // [Auto-translated] "\"Previous Entry\" button text"
    prevPanelText: "Text tlačidla \"Predchádzajúci záznam\"",
    // [Auto-translated] "\"Next Entry\" button text"
    nextPanelText: "Text tlačidla \"Ďalšia položka\"",
    // [Auto-translated] "\"Remove Entry\" button alignment"
    removePanelButtonLocation: "Zarovnanie tlačidla \"Odstrániť položku\"",
    // [Auto-translated] "Hide the question if it has no rows"
    hideIfRowsEmpty: "Skrytie otázky, ak nemá žiadne riadky",
    // [Auto-translated] "Hide columns if there are no rows"
    hideColumnsIfEmpty: "Skryť stĺpce, ak nie sú k dispozícii žiadne riadky",
    // [Auto-translated] "Custom rating values"
    rateValues: "Vlastné hodnoty hodnotenia",
    // [Auto-translated] "Rating count"
    rateCount: "Počet hodnotení",
    // [Auto-translated] "Rating configuration"
    autoGenerate: "Konfigurácia hodnotenia",
    slider: {
      // [Auto-translated] "Min value"
      min: "Minimálna hodnota",
      // [Auto-translated] "Max value"
      max: "Maximálna hodnota",
      // [Auto-translated] "Step value"
      step: "Hodnota kroku",
      // [Auto-translated] "Show scale labels"
      showLabels: "Zobrazenie štítkov mierky",
      // [Auto-translated] "Show tooltips"
      tooltipVisibility: "Zobraziť popisy",
      // [Auto-translated] "Allow thumb crossing"
      allowSwap: "Povoliť prekríženie palca",
      // [Auto-translated] "Number of auto-generated labels"
      labelCount: "Počet automaticky vygenerovaných štítkov",
      // [Auto-translated] "Min value expression"
      minValueExpression: "Výraz minimálnej hodnoty",
      // [Auto-translated] "Max value expression"
      maxValueExpression: "Vyjadrenie maximálnej hodnoty",
      // [Auto-translated] "Scale labels configuration"
      autoGenerate: "Konfigurácia štítkov váhy",
      // [Auto-translated] "Slider type"
      sliderType: "Typ posúvača",
      // [Auto-translated] "Min range length"
      minRangeLength: "Minimálna dĺžka rozsahu",
      // [Auto-translated] "Max range length"
      maxRangeLength: "Maximálna dĺžka dosahu",
      // [Auto-translated] "Custom labels"
      customLabels: "Vlastné štítky",
      // [Auto-translated] "Label format"
      labelFormat: "Formát štítku",
      // [Auto-translated] "Tooltip format"
      tooltipFormat: "Formát popisu"
    },
    imagemap: {
      // [Auto-translated] "Image URL"
      imageLink: "URL obrázka",
      // [Auto-translated] "Areas"
      areas: "Oblasti",
      // [Auto-translated] "Allow multiple selections"
      multiSelect: "Povoľte viacero výberov",
      // [Auto-translated] "Value property name"
      valuePropertyName: "Názov hodnotovej nehnuteľnosti",
      // [Auto-translated] "Shape"
      shape: "Tvar",
      // [Auto-translated] "Idle fill color"
      idleFillColor: "Nečinná farba vyplňovania",
      // [Auto-translated] "Idle stroke color"
      idleStrokeColor: "Farba voľnobežného ťahu",
      // [Auto-translated] "Idle stroke width"
      idleStrokeWidth: "Šírka zdvihu na voľnobeh",
      // [Auto-translated] "Hover fill color"
      hoverFillColor: "Farba vyplňovania myšou",
      // [Auto-translated] "Hover stroke color"
      hoverStrokeColor: "Farba ťahu myšou",
      // [Auto-translated] "Hover stroke width"
      hoverStrokeWidth: "Šírka ťahu myšou",
      // [Auto-translated] "Selected fill color"
      selectedFillColor: "Vybraná farba výplne",
      // [Auto-translated] "Selected stroke color"
      selectedStrokeColor: "Vybraná farba ťahov",
      // [Auto-translated] "Selected stroke width"
      selectedStrokeWidth: "Zvolená šírka ťahu",
      // [Auto-translated] "Maximum selected areas"
      maxSelectedAreas: "Maximálny počet vybraných oblastí",
      // [Auto-translated] "Minimum selected areas"
      minSelectedAreas: "Minimálne vybrané oblasti"
    },
    imagemaparea: {
      // [Auto-translated] "Value"
      value: "Hodnota",
      // [Auto-translated] "Shape"
      shape: "Tvar",
      // [Auto-translated] "Coordinates"
      coords: "Súradnice",
      // [Auto-translated] "Idle fill color"
      idleFillColor: "Nečinná farba vyplňovania",
      // [Auto-translated] "Idle stroke color"
      idleStrokeColor: "Farba voľnobežného ťahu",
      // [Auto-translated] "Idle stroke width"
      idleStrokeWidth: "Šírka zdvihu na voľnobeh",
      // [Auto-translated] "Hover fill color"
      hoverFillColor: "Farba vyplňovania myšou",
      // [Auto-translated] "Hover stroke color"
      hoverStrokeColor: "Farba ťahu myšou",
      // [Auto-translated] "Hover stroke width"
      hoverStrokeWidth: "Šírka ťahu myšou",
      // [Auto-translated] "Selected fill color"
      selectedFillColor: "Vybraná farba výplne",
      // [Auto-translated] "Selected stroke color"
      selectedStrokeColor: "Vybraná farba ťahov",
      // [Auto-translated] "Selected stroke width"
      selectedStrokeWidth: "Zvolená šírka ťahu"
    },
    file: {
      // [Auto-translated] "Image height"
      imageHeight: "Výška obrázka",
      // [Auto-translated] "Image width"
      imageWidth: "Šírka obrázka",
      // [Auto-translated] "Confirm file deletion"
      confirmDelete: "Potvrďte vymazanie súboru"
    },
    // [Auto-translated] "Hide the question if it has no choices"
    hideIfChoicesEmpty: "Skryť otázku, ak nemá na výber",
    // "Minimum width"
    minWidth: "Minimálna šírka (v hodnotách akceptovaných CSS)",
    // "Maximum width"
    maxWidth: "Maximálna šírka (v hodnotách akceptovaných CSS)",
    // "Width"
    width: "Šírka (v akceptovaných hodnotách CSS)",
    // [Auto-translated] "Show column headers"
    showHeader: "Zobrazenie hlavičiek stĺpcov",
    // [Auto-translated] "Show horizontal scrollbar"
    horizontalScroll: "Zobraziť vodorovný posúvač",
    // [Auto-translated] "Minimum column width"
    columnMinWidth: "Minimálna šírka stĺpca",
    // [Auto-translated] "Row header width"
    rowTitleWidth: "Šírka záhlavia riadka",
    // "Value to store when \"True\" is selected"
    valueTrue: "Hodnota \"True\"",
    // "Value to store when \"False\" is selected"
    valueFalse: "Hodnota \"False\"",
    // "\"Value is below minimum\" error message"
    minErrorText: "Chybové hlásenie \"Hodnota je nižšia ako minimum\"",
    // "\"Value exceeds maximum\" error message"
    maxErrorText: "Chybové hlásenie \"Hodnota prekračuje maximum\"",
    // [Auto-translated] "\"Value does not match step size\" error message"
    stepErrorText: "Chybové hlásenie \"Hodnota sa nezhoduje s veľkosťou kroku\"",
    // "\"Empty comment\" error message"
    otherErrorText: "Chybové hlásenie \"Prázdny komentár\"",
    // "Error message for duplicate responses"
    keyDuplicationError: "Chybové hlásenie \"Nejedinečná kľúčová hodnota\"",
    // [Auto-translated] "Minimum choices to select"
    minSelectedChoices: "Minimálne možnosti výberu",
    // [Auto-translated] "Maximum choices to select"
    maxSelectedChoices: "Maximálne možnosti výberu",
    // [Auto-translated] "Logo width"
    logoWidth: "Šírka loga",
    // [Auto-translated] "Logo height"
    logoHeight: "Výška loga",
    // "Read-only"
    readOnly: "Iba na čítanie",
    // [Auto-translated] "Read-only mode"
    readOnlyMode: "Režim iba na čítanie",
    // [Auto-translated] "Disable the read-only mode if"
    enableIf: "Vypnite režim iba na čítanie, ak",
    // "\"No rows\" message"
    noRowsText: "Správa \"Žiadne riadky\"",
    // [Auto-translated] "Separate special choices"
    separateSpecialChoices: "Samostatné špeciálne možnosti",
    // [Auto-translated] "Copy choices from the following question"
    choicesFromQuestion: "Skopírujte voľby z nasledujúcej otázky",
    // [Auto-translated] "Which choice options to copy"
    choicesFromQuestionMode: "Ktoré možnosti výberu skopírovať",
    // [Auto-translated] "Use values from the following matrix column or panel question as choice IDs"
    choiceValuesFromQuestion: "Použite hodnoty z nasledujúceho stĺpca matice alebo panelovej otázky ako ID výberu",
    // [Auto-translated] "Use values from the following matrix column or panel question as choice texts"
    choiceTextsFromQuestion: "Ako texty výberu použite hodnoty z nasledujúceho stĺpca matice alebo panelovej otázky",
    // [Auto-translated] "Display page titles in the progress bar"
    progressBarShowPageTitles: "Zobrazenie názvov strán na indikátore priebehu",
    // [Auto-translated] "Display navigation text in the progress bar"
    progressBarShowNavigationText: "Zobraziť navigačný text v priebežnom paneli",
    // [Auto-translated] "Navigation text alignment"
    progressBarNavigationTextLocation: "Zarovnanie navigačného textu",
    // [Auto-translated] "Display page numbers in the progress bar"
    progressBarShowPageNumbers: "Zobrazenie čísel strán na indikátore priebehu",
    // [Auto-translated] "Add a comment box"
    showCommentArea: "Pridanie poľa komentára",
    // [Auto-translated] "Placeholder text for the comment box"
    commentPlaceholder: "Zástupný text pre pole poznámky",
    // [Auto-translated] "Show the labels as extreme values"
    displayRateDescriptionsAsExtremeItems: "Zobrazenie označení ako extrémnych hodnôt",
    // [Auto-translated] "Row order"
    rowOrder: "Poradie riadkov",
    // [Auto-translated] "Nested column count"
    columnColCount: "Vnorený počet stĺpcov",
    // [Auto-translated] "Correct Answer"
    correctAnswer: "Správna odpoveď",
    // [Auto-translated] "Default Values"
    defaultPanelValue: "Predvolené hodnoty",
    // [Auto-translated] "Cell Texts"
    cells: "Texty buniek",
    // [Auto-translated] "Select a file or paste a file link..."
    fileInputPlaceholder: "Vyberte súbor alebo prilepte odkaz na súbor...",
    // "Prevent duplicate responses in the following column"
    keyName: "Stĺpec kľúča",
    itemvalue: {
      // [Auto-translated] "Make the option visible if"
      visibleIf: "Možnosť zobraziť, ak",
      // [Auto-translated] "Make the option selectable if"
      enableIf: "Túto možnosť nastavte tak, aby sa dala vybrať, ak"
    },
    "itemvalue@rows": {
      // [Auto-translated] "Make the row visible if"
      visibleIf: "Nastavenie riadka ako viditeľného, ak",
      // [Auto-translated] "Make the row editable if"
      enableIf: "Nastavte riadok tak, aby ho bolo možné upravovať, ak"
    },
    imageitemvalue: {
      // "Alt text"
      text: "Alternatívny text"
    },
    // "Logo alignment"
    logoPosition: "Poloha loga",
    // [Auto-translated] "Preview mode"
    previewMode: "Režim náhľadu",
    // [Auto-translated] "Enable grid layout"
    gridLayoutEnabled: "Povoliť rozloženie mriežky",
    // [Auto-translated] "Grid columns"
    gridLayoutColumns: "Stĺpce mriežky",
    // [Auto-translated] "Mask settings"
    maskSettings: "Nastavenia masky",
    // [Auto-translated] "Row details error message alignment"
    detailErrorLocation: "Zarovnanie chybového hlásenia s podrobnosťami riadka",
    // Creator tabs
    tabs: {
      // "General"
      general: "Všeobecné",
      // "HTML Editor"
      html: "Editor Html",
      // "Columns"
      columns: "Stĺpce",
      // "Rows"
      rows: "Riadky",
      // [Auto-translated] "Entries"
      entries: "Príspevky",
      // "Choice Options"
      choices: "Možnosti",
      // "Items"
      items: "Položky",
      // "Visible If"
      visibleIf: "Viditeľné ak",
      // "Editable If"
      enableIf: "Povoliť ak",
      // "Required If"
      requiredIf: "Povinné ak",
      // "Rating Values"
      rateValues: "Hodnoty hodnotenia",
      // [Auto-translated] "Slider Settings"
      sliderSettings: "Nastavenia posuvníka",
      // [Auto-translated] "Filter Settings"
      filterSettings: "Nastavenia filtra",
      // [Auto-translated] "Filter Presets"
      filterPresets: "Prednastavenia filtra",
      // "Choices from a Web Service"
      choicesByUrl: "Možnosti z webu",
      // "Numbering"
      numbering: "Číslovanie",
      // "Validators"
      validators: "Overovatelia",
      // "Navigation"
      navigation: "Navigácia",
      // "Question Settings"
      question: "Otázka",
      // "Pages"
      pages: "Stránky",
      // [Auto-translated] "Regional Formats"
      regionalFormat: "Regionálne formáty",
      // "Quiz Mode"
      timer: "Časovač/kvíz",
      // "Calculated Values"
      calculatedValues: "Vypočítané hodnoty",
      // "Triggers"
      triggers: "Aktivátory",
      // "Title template"
      templateTitle: "Titul šablóny",
      // "Totals"
      totals: "Celkové hodnoty",
      // "Conditions"
      logic: "Logický výraz",
      // [Auto-translated] "Input Mask Settings"
      mask: "Nastavenia vstupnej masky",
      layout: {
        // [Auto-translated] "Panel Layout"
        panel: "Rozloženie panela",
        // [Auto-translated] "Layout"
        question: "Rozloženie",
        // [Auto-translated] "Layout"
        base: "Rozloženie"
      },
      // "Data"
      data: "Údaje",
      // "Validation"
      validation: "Overenie",
      // "Individual Cell Texts"
      cells: "Bunky",
      // "\"Thank You\" Page"
      showOnCompleted: "Zobraziť pri dokončení",
      // "Logo in the Survey Header"
      logo: "Logo v titule prieskumu",
      // [Auto-translated] "Expression"
      expression: "Výraz",
      // [Auto-translated] "Question Settings"
      questionSettings: "Nastavenia otázok",
      // "Header"
      header: "Hlavička",
      // "Background"
      background: "Pozadie",
      // "Appearance"
      appearance: "Vzhľad",
      // [Auto-translated] "Accent colors"
      accentColors: "Akcentové farby",
      // [Auto-translated] "Surface background"
      surfaceBackground: "Povrchové pozadie",
      // [Auto-translated] "Scaling"
      scaling: "Škálovanie",
      // "Others"
      others: "Iné"
    },
    // "Items"
    items: "[ Položky: {0} ]",
    // [Auto-translated] "Make choices visible if"
    choicesVisibleIf: "Zviditeľnenie výberu, ak",
    // [Auto-translated] "Make choices selectable if"
    choicesEnableIf: "Výber výberu, ak",
    // [Auto-translated] "Increase the inner indent"
    innerIndent: "Zväčšenie vnútornej zarážky",
    // [Auto-translated] "Use answers from the last entry as default"
    copyDefaultValueFromLastEntry: "Predvolené použitie odpovedí z posledného záznamu",
    // [Auto-translated] "Type expression here..."
    emptyExpressionPlaceHolder: "Sem zadajte výraz...",
    // [Auto-translated] "Clear hidden question values"
    clearIfInvisible: "Vymazanie skrytých hodnôt otázok",
    // [Auto-translated] "Store values in the following property"
    valuePropertyName: "Hodnoty ukladania do nasledujúcej vlastnosti",
    // [Auto-translated] "Enable search-as-you-type"
    searchEnabled: "Povolenie vyhľadávania počas písania",
    // [Auto-translated] "Hide selected items"
    hideSelectedItems: "Skryť vybraté položky",
    // [Auto-translated] "Collapse the dropdown upon selection"
    closeOnSelect: "Zbalenie rozbaľovacej ponuky po výbere",
    // [Auto-translated] "Vertical alignment within cells"
    verticalAlign: "Vertikálne zarovnanie v bunkách",
    // [Auto-translated] "Alternate row colors"
    alternateRows: "Alternatívne farby riadkov",
    // [Auto-translated] "Make columns visible if"
    columnsVisibleIf: "Zviditeľnenie stĺpcov, ak",
    // [Auto-translated] "Make rows visible if"
    rowsVisibleIf: "Zviditeľnenie riadkov, ak",
    // [Auto-translated] "Placeholder text for the comment box"
    otherPlaceholder: "Zástupný text pre pole poznámky",
    // [Auto-translated] "Placeholder text for Local file"
    filePlaceholder: "Zástupný text pre lokálny súbor",
    // [Auto-translated] "Placeholder text for Camera"
    photoPlaceholder: "Zástupný text pre apku Kamera",
    // [Auto-translated] "Placeholder text for Local file or Camera"
    fileOrPhotoPlaceholder: "Zástupný text pre lokálny súbor alebo fotoaparát",
    // [Auto-translated] "Rating icon"
    rateType: "Ikona hodnotenia",
    // [Auto-translated] "Ex.: https://api.example.com/books"
    url_placeholder: "Napríklad: https://api.example.com/books",
    // [Auto-translated] "Ex.: categories.fiction"
    path_placeholder: "Napr.: kategórie.fikcia",
    // [Auto-translated] "Ex.: a)"
    questionStartIndex_placeholder: "Napr.: a)",
    // [Auto-translated] "Ex.: 6in"
    width_placeholder: "Napr.: 6in",
    // [Auto-translated] "Ex.: 600px"
    minWidth_placeholder: "Napríklad: 600px",
    // [Auto-translated] "Ex.: 50%"
    maxWidth_placeholder: "Napríklad: 50%",
    // [Auto-translated] "auto"
    imageHeight_placeholder: "Auto",
    // [Auto-translated] "auto"
    imageWidth_placeholder: "Auto",
    // [Auto-translated] "Ex.: 100px"
    itemTitleWidth_placeholder: "Príklad: 100px",
    theme: {
      // [Auto-translated] "Theme"
      themeName: "Téma",
      // [Auto-translated] "Question appearance"
      isPanelless: "Vzhľad otázky",
      // [Auto-translated] "Background and corner radius"
      editorPanel: "Pozadie a polomer rohu",
      // [Auto-translated] "Background and corner radius"
      questionPanel: "Pozadie a polomer rohu",
      // [Auto-translated] "Accent color"
      primaryColor: "Farba akcentu",
      // [Auto-translated] "Panel and question box opacity"
      panelBackgroundTransparency: "Nepriehľadnosť panelu a schránky otázok",
      // [Auto-translated] "Input element opacity"
      questionBackgroundTransparency: "Nepriehľadnosť vstupného prvku",
      // [Auto-translated] "Survey font size"
      fontSize: "Veľkosť písma prieskumu",
      // [Auto-translated] "Survey scale factor"
      scale: "Faktor mierky prieskumu",
      // [Auto-translated] "Corner radius"
      cornerRadius: "Polomer rohov",
      // [Auto-translated] "Advanced mode"
      advancedMode: "Pokročilý režim",
      // [Auto-translated] "Title font"
      pageTitle: "Písmo názvu",
      // [Auto-translated] "Description font"
      pageDescription: "Písmo popisu",
      // [Auto-translated] "Title font"
      questionTitle: "Písmo názvu",
      // [Auto-translated] "Description font"
      questionDescription: "Písmo popisu",
      // [Auto-translated] "Font"
      inputContent: "Písmo",
      // [Auto-translated] "Opacity"
      backgroundOpacity: "Neprehľadnosť", // Auto-generated string
      // [Auto-translated] "Survey font family"
      "--sjs2-typography-font-family-text": "Rodina prieskumných fontov",
      // [Auto-translated] "Background color"
      "--sjs2-color-utility-surface-survey": "Farba pozadia",
      // [Auto-translated] "Accent background colors"
      "--sjs2-color-project-brand-600": "Akcentové farby pozadia",
      // [Auto-translated] "Accent foreground colors"
      "--sjs2-color-fg-brand-on-primary": "Akcentové farby popredia",
      // [Auto-translated] "Error message colors"
      "--sjs2-color-bg-alert-primary": "Farby chybových hlásení",
      // [Auto-translated] "Shadow effects"
      "--sjs2-border-effect-surface-default": "Tieňové efekty",
      // [Auto-translated] "Shadow effects"
      "--sjs2-border-effect-component-formbox-default": "Tieňové efekty",
      // [Auto-translated] "Colors"
      "--sjs2-color-component-input-default-line": "Farby"
    },
    "header@header": {
      // [Auto-translated] "View"
      headerView: "Pohľad",
      // [Auto-translated] "Logo alignment"
      logoPosition: "Zarovnanie loga",
      // [Auto-translated] "Survey title font"
      surveyTitle: "Písmo názvu prieskumu",
      // [Auto-translated] "Survey description font"
      surveyDescription: "Písmo popisu prieskumu",
      // [Auto-translated] "Survey title font"
      headerTitle: "Písmo názvu prieskumu",
      // [Auto-translated] "Survey description font"
      headerDescription: "Písmo popisu prieskumu",
      // [Auto-translated] "Content area width"
      inheritWidthFrom: "Šírka oblasti obsahu",
      // [Auto-translated] "Text width"
      textAreaWidth: "Šírka textu",
      // [Auto-translated] "Background color"
      backgroundColorSwitch: "Farba pozadia",
      // [Auto-translated] "Background image"
      backgroundImage: "Obrázok na pozadí",
      // [Auto-translated] "Opacity"
      backgroundImageOpacity: "Neprehľadnosť",
      // [Auto-translated] "Overlap"
      overlapEnabled: "Presahovať",
      // [Auto-translated] "Logo alignment"
      logoPositionX: "Zarovnanie loga",
      // [Auto-translated] "Survey title alignment"
      titlePositionX: "Zarovnanie názvu prieskumu",
      // [Auto-translated] "Survey description alignment"
      descriptionPositionX: "Zarovnanie popisu prieskumu"
    }
  },
  // Property values
  pv: {
    // [Auto-translated] "true"
    "true": "pravdivý",
    // [Auto-translated] "false"
    "false": "nepravdivé",
    // [Auto-translated] "Local file"
    file: "Lokálny súbor",
    // [Auto-translated] "Camera"
    camera: "Fotoaparát",
    // [Auto-translated] "Local file or Camera"
    "file-camera": "Lokálny súbor alebo fotoaparát",
    // "Inherit"
    inherit: "prevziať",
    // "Inherit"
    default: "predvolené",
    // "Initial"
    initial: "počiatočné",
    // "Random"
    random: "náhodné",
    // "Collapsed"
    collapsed: "zbalené",
    // "Expanded"
    expanded: "rozbalené",
    // "None"
    none: "žiadne",
    // "Ascending"
    asc: "vzostupne",
    // "Descending"
    desc: "zostupne",
    // [Auto-translated] "Selected"
    selected: "Vybraný",
    // [Auto-translated] "Unselected"
    unselected: "Nevybratý",
    // [Auto-translated] "decimal"
    decimal: "desatinný",
    // [Auto-translated] "currency"
    currency: "mena",
    // [Auto-translated] "percent"
    percent: "percento",
    // "First panel is expanded"
    firstExpanded: "prvý rozbalený",
    // "Hide question numbers"
    off: "vyp.",
    // "List"
    list: "zoznam",
    // [Auto-translated] "Carousel"
    carousel: "Kolotoč",
    // [Auto-translated] "Tabs"
    tab: "Karty",
    // "Horizontal"
    horizontal: "vodorovné",
    // "Vertical"
    vertical: "zvislé",
    // "Top"
    top: "hore",
    // "Bottom"
    bottom: "dolu",
    // "Top and bottom"
    topBottom: "hore a dolu",
    // "Left"
    left: "vľavo",
    // [Auto-translated] "Right"
    right: "Doprava",
    // [Auto-translated] "Center"
    center: "Centrum",
    // [Auto-translated] "Left and right"
    leftRight: "Vľavo a vpravo",
    // [Auto-translated] "Middle"
    middle: "Stred",
    // [Auto-translated] "color"
    color: "farba",
    // [Auto-translated] "date"
    date: "dátum",
    // [Auto-translated] "datetime"
    datetime: "dátum a čas",
    // [Auto-translated] "datetime-local"
    "datetime-local": "dátum a čas miestny",
    // [Auto-translated] "email"
    email: "E-mail",
    // [Auto-translated] "month"
    month: "mesiac",
    // [Auto-translated] "number"
    number: "číslo",
    // [Auto-translated] "password"
    password: "heslo",
    // [Auto-translated] "range"
    range: "rozsah",
    // [Auto-translated] "tel"
    tel: "Tel",
    // [Auto-translated] "text"
    text: "Text",
    // [Auto-translated] "time"
    time: "Čas",
    // [Auto-translated] "url"
    url: "URL adresa",
    // [Auto-translated] "week"
    week: "týždeň",
    // "Hidden"
    hidden: "skryté",
    // [Auto-translated] "Contain"
    contain: "Obsahovať",
    // [Auto-translated] "Cover"
    cover: "Prikryť",
    // [Auto-translated] "Fill"
    fill: "Vyplniť",
    // [Auto-translated] "Next"
    next: "Budúci",
    // [Auto-translated] "Last"
    last: "Minulý",
    // "Upon survey completion"
    onComplete: "pri dokončení",
    // "When question gets hidden"
    onHidden: "pri skrytí",
    // [Auto-translated] "When question or its panel/page gets hidden"
    onHiddenContainer: "Keď sa otázka alebo jej panel/stránka skryje",
    clearInvisibleValues: {
      // [Auto-translated] "Never"
      none: "Nikdy"
    },
    clearIfInvisible: {
      // [Auto-translated] "Never"
      none: "Nikdy"
    },
    readOnlyMode: {
      // [Auto-translated] "Read-only"
      readonly: "Iba na čítanie",
      // [Auto-translated] "View"
      view: "Zobraziť"
    },
    // [Auto-translated] "Radio buttons"
    radio: "Tlačidlá rádia",
    inputType: {
      // [Auto-translated] "Color"
      color: "Farba",
      // [Auto-translated] "Date"
      date: "Dátum",
      // [Auto-translated] "Date and Time"
      "datetime-local": "Dátum a čas",
      // [Auto-translated] "Email"
      email: "E-mail",
      // [Auto-translated] "Month"
      month: "Mesiac",
      // [Auto-translated] "Number"
      number: "Číslo",
      // [Auto-translated] "Password"
      password: "Heslo",
      // [Auto-translated] "Range"
      range: "Rozsah",
      // [Auto-translated] "Phone Number"
      tel: "Telefónne číslo",
      // [Auto-translated] "Text"
      text: "Text",
      // [Auto-translated] "Time"
      time: "Čas",
      // [Auto-translated] "URL"
      url: "URL adresa",
      // [Auto-translated] "Week"
      week: "Týždeň"
    },
    sliderType: {
      // [Auto-translated] "Single-Value"
      single: "Jedna hodnota",
      // [Auto-translated] "Range"
      range: "Rozsah"
    },
    tooltipVisibility: {
      // [Auto-translated] "Auto"
      auto: "Auto",
      // [Auto-translated] "Always"
      always: "Vždy",
      // [Auto-translated] "Never"
      never: "Nikdy"
    },
    notificationType: {
      // [Auto-translated] "Error"
      error: "Chyba",
      // [Auto-translated] "Warning"
      warning: "Varovanie",
      // [Auto-translated] "Informational"
      info: "Informačné"
    },
    cameraFacingMode: {
      // [Auto-translated] "Front"
      user: "Predná časť",
      // [Auto-translated] "Rear"
      environment: "Zadná časť"
    },
    acceptedCategories: {
      // [Auto-translated] "Images"
      image: "Obrázky",
      // [Auto-translated] "Videos"
      video: "Videá",
      // [Auto-translated] "Audio"
      audio: "Zvukový",
      // [Auto-translated] "Documents"
      document: "Dokumenty",
      // [Auto-translated] "Archives"
      archive: "Archívy",
      // [Auto-translated] "Custom"
      custom: "Zvyk"
    },
    autocomplete: {
      // [Auto-translated] "Full Name"
      name: "Celé meno",
      // [Auto-translated] "Prefix"
      "honorific-prefix": "Predpona",
      // [Auto-translated] "First Name"
      "given-name": "Krstné meno",
      // [Auto-translated] "Middle Name"
      "additional-name": "Stredné meno",
      // [Auto-translated] "Last Name"
      "family-name": "Priezvisko",
      // [Auto-translated] "Suffix"
      "honorific-suffix": "Prípona",
      // [Auto-translated] "Nickname"
      nickname: "Prezývka",
      // [Auto-translated] "Job Title"
      "organization-title": "Pracovná pozícia",
      // [Auto-translated] "User Name"
      username: "Používateľské meno",
      // [Auto-translated] "New Password"
      "new-password": "Nové heslo",
      // [Auto-translated] "Current Password"
      "current-password": "Aktuálne heslo",
      // [Auto-translated] "Organization Name"
      organization: "Názov organizácie",
      // [Auto-translated] "Full Street Address"
      "street-address": "Celá adresa",
      // [Auto-translated] "Address Line 1"
      "address-line1": "Riadok adresy 1",
      // [Auto-translated] "Address Line 2"
      "address-line2": "Riadok adresy 2",
      // [Auto-translated] "Address Line 3"
      "address-line3": "Riadok adresy 3",
      // [Auto-translated] "Level 4 Address"
      "address-level4": "Adresa úrovne 4",
      // [Auto-translated] "Level 3 Address"
      "address-level3": "Adresa úrovne 3",
      // [Auto-translated] "Level 2 Address"
      "address-level2": "Adresa úrovne 2",
      // [Auto-translated] "Level 1 Address"
      "address-level1": "Adresa úrovne 1",
      // [Auto-translated] "Country Code"
      country: "Kód krajiny",
      // [Auto-translated] "Country Name"
      "country-name": "Názov krajiny",
      // [Auto-translated] "Postal Code"
      "postal-code": "Psč",
      // [Auto-translated] "Cardholder Name"
      "cc-name": "Meno držiteľa karty",
      // [Auto-translated] "Cardholder First Name"
      "cc-given-name": "Krstné meno držiteľa karty",
      // [Auto-translated] "Cardholder Middle Name"
      "cc-additional-name": "Stredné meno držiteľa karty",
      // [Auto-translated] "Cardholder Last Name"
      "cc-family-name": "Priezvisko držiteľa karty",
      // [Auto-translated] "Credit Card Number"
      "cc-number": "Číslo kreditnej karty",
      // [Auto-translated] "Expiration Date"
      "cc-exp": "Dátum vypršania platnosti",
      // [Auto-translated] "Expiration Month"
      "cc-exp-month": "Mesiac vypršania platnosti",
      // [Auto-translated] "Expiration Year"
      "cc-exp-year": "Rok vypršania platnosti",
      // [Auto-translated] "Card Security Code"
      "cc-csc": "Bezpečnostný kód karty",
      // [Auto-translated] "Credit Card Type"
      "cc-type": "Typ kreditnej karty",
      // [Auto-translated] "Transaction Currency"
      "transaction-currency": "Mena transakcie",
      // [Auto-translated] "Transaction Amount"
      "transaction-amount": "Suma transakcie",
      // [Auto-translated] "Preferred Language"
      language: "Preferovaný jazyk",
      // [Auto-translated] "Birthday"
      bday: "Narodeniny",
      // [Auto-translated] "Birthday Day"
      "bday-day": "Deň narodenín",
      // [Auto-translated] "Birthday Month"
      "bday-month": "Mesiac narodenín",
      // [Auto-translated] "Birthday Year"
      "bday-year": "Rok narodenín",
      // [Auto-translated] "Gender"
      sex: "Pohlavie",
      // [Auto-translated] "Website URL"
      url: "URL adresa webovej stránky",
      // [Auto-translated] "Profile Photo"
      photo: "Profilová fotka",
      // [Auto-translated] "Telephone Number"
      tel: "Telefónne číslo",
      // [Auto-translated] "Country Code for Phone"
      "tel-country-code": "Kód krajiny pre telefón",
      // [Auto-translated] "National Telephone Number"
      "tel-national": "Národné telefónne číslo",
      // [Auto-translated] "Area Code"
      "tel-area-code": "Telefónna Predvoľba",
      // [Auto-translated] "Local Phone Number"
      "tel-local": "Miestne telefónne číslo",
      // [Auto-translated] "Local Phone Prefix"
      "tel-local-prefix": "Lokálna predvoľba telefónu",
      // [Auto-translated] "Local Phone Suffix"
      "tel-local-suffix": "Prípona miestneho telefónu",
      // [Auto-translated] "Phone Extension"
      "tel-extension": "Rozšírenie telefónu",
      // [Auto-translated] "Email Address"
      email: "E-mailová adresa",
      // [Auto-translated] "Instant Messaging Protocol"
      impp: "Protokol okamžitých správ"
    },
    maskType: {
      // [Auto-translated] "None"
      none: "Žiadny",
      // [Auto-translated] "Pattern"
      pattern: "Vzorka",
      // [Auto-translated] "Numeric"
      numeric: "Numerický",
      // [Auto-translated] "Date and Time"
      datetime: "Dátum a čas",
      // [Auto-translated] "Currency"
      currency: "Mena"
    },
    inputTextAlignment: {
      // [Auto-translated] "Auto"
      auto: "Auto",
      // [Auto-translated] "Left"
      left: "Vľavo",
      // [Auto-translated] "Right"
      right: "Doprava"
    },
    // "All"
    all: "všetko",
    // "Page"
    page: "stránka",
    // "Survey"
    survey: "prieskum",
    // "When switching to the next page"
    onNextPage: "na ďalšej stránke",
    // "After an answer is changed"
    onValueChanged: "pri zmene hodnoty",
    questionsOnPageMode: {
      // [Auto-translated] "Original structure"
      standard: "Pôvodná štruktúra",
      // [Auto-translated] "Show all questions on one page"
      singlePage: "Zobraziť všetky otázky na jednej stránke",
      // [Auto-translated] "Show single question per page"
      questionPerPage: "Zobraziť jednu otázku na stránku",
      // [Auto-translated] "Show single input field per page"
      inputPerPage: "Zobraziť jedno vstupné pole na stranu"
    },
    // [Auto-translated] "Show all questions"
    allQuestions: "Zobraziť všetky otázky",
    // [Auto-translated] "Show answered questions only"
    answeredQuestions: "Zobraziť len zodpovedané otázky",
    // "Completed pages"
    pages: "stránky",
    // "Answered questions"
    questions: "otázky",
    // "Answered required questions"
    requiredQuestions: "povinné otázky",
    // "Valid answers"
    correctQuestions: "správne otázky",
    // "Completed pages (button UI)"
    buttons: "tlačidlá",
    // "Under the input field"
    underInput: "v rámci vstupu",
    // "Under the question title"
    underTitle: "v rámci titulu",
    // [Auto-translated] "On lost focus"
    onBlur: "O strate zaostrenia",
    // [Auto-translated] "While typing"
    onTyping: "Počas písania",
    // [Auto-translated] "Under the row"
    underRow: "Pod riadkom",
    // [Auto-translated] "Under the row, display one section only"
    underRowSingle: "Pod riadkom zobrazte iba jednu sekciu",
    // [Auto-translated] "Auto"
    auto: "Auto",
    // [Auto-translated] "Always"
    always: "Vždy",
    timerInfoMode: {
      // "Both"
      combined: "Obidva"
    },
    addRowButtonLocation: {
      // [Auto-translated] "Based on matrix layout"
      default: "Na základe maticového rozloženia"
    },
    panelsState: {
      // [Auto-translated] "Locked"
      default: "Zamknutý",
      // [Auto-translated] "Collapse all"
      collapsed: "Zbaliť všetko",
      // [Auto-translated] "Expand all"
      expanded: "Rozbaliť všetko",
      // [Auto-translated] "First expanded"
      firstExpanded: "Prvé rozšírenie"
    },
    widthMode: {
      // [Auto-translated] "Static"
      static: "Statický",
      // [Auto-translated] "Responsive"
      responsive: "Citlivý"
    },
    contentMode: {
      // [Auto-translated] "Image"
      image: "Obraz",
      // [Auto-translated] "Video"
      video: "Video",
      // [Auto-translated] "YouTube"
      youtube: "YouTube"
    },
    displayMode: {
      // [Auto-translated] "Buttons"
      buttons: "Tlačidlá",
      // [Auto-translated] "Dropdown"
      dropdown: "Rozbaľovací zoznam",
      // [Auto-translated] "Segmented toggle"
      segmented: "Segmentovaný prepínač",
      // [Auto-translated] "Radio buttons"
      radio: "Tlačidlá rádia",
      // [Auto-translated] "Checkbox"
      checkbox: "Zaškrtávacie políčko",
      // [Auto-translated] "Switch"
      switch: "Prepínač",
      // [Auto-translated] "Custom"
      custom: "Zvyk"
    },
    rateColorMode: {
      // [Auto-translated] "Default"
      default: "Predvolený",
      // [Auto-translated] "Scale"
      scale: "Stupnica"
    },
    scaleColorMode: {
      // [Auto-translated] "Monochrome"
      monochrome: "Jednofarebný",
      // [Auto-translated] "Colored"
      colored: "Farebný"
    },
    autoGenerate: {
      // [Auto-translated] "Auto-generate"
      "true": "Automatické generovanie",
      // [Auto-translated] "Manual"
      "false": "Manuálny"
    },
    rateType: {
      // [Auto-translated] "Labels"
      labels: "Menovky",
      // [Auto-translated] "Stars"
      stars: "Hviezdy",
      // [Auto-translated] "Smileys"
      smileys: "Smajlíky"
    },
    state: {
      // [Auto-translated] "Locked"
      default: "Zamknutý"
    },
    showQuestionNumbers: {
      // [Auto-translated] "Auto-numbering"
      default: "Automatické číslovanie",
      // [Auto-translated] "Auto-numbering"
      on: "Automatické číslovanie",
      // [Auto-translated] "Reset on each page"
      onPage: "Obnoviť na každej stránke",
      // [Auto-translated] "Reset on each panel"
      onpanel: "Reset na každom paneli",
      // [Auto-translated] "Recursive numbering"
      recursive: "Rekurzívne číslovanie",
      // [Auto-translated] "No numbering"
      off: "Bez číslovania"
    },
    descriptionLocation: {
      // [Auto-translated] "Under the question title"
      underTitle: "Pod názvom otázky",
      // [Auto-translated] "Under the input field"
      underInput: "Pod vstupným poľom"
    },
    selectToRankAreasLayout: {
      // [Auto-translated] "Next to choices"
      horizontal: "Vedľa možností",
      // [Auto-translated] "Above choices"
      vertical: "Vyššie uvedené možnosti"
    },
    displayStyle: {
      // [Auto-translated] "Decimal"
      decimal: "Desatinný",
      // [Auto-translated] "Currency"
      currency: "Mena",
      // [Auto-translated] "Percentage"
      percent: "Percento",
      // [Auto-translated] "Date"
      date: "Dátum"
    },
    totalDisplayStyle: {
      // [Auto-translated] "Decimal"
      decimal: "Desatinný",
      // [Auto-translated] "Currency"
      currency: "Mena",
      // [Auto-translated] "Percentage"
      percent: "Percento",
      // [Auto-translated] "Date"
      date: "Dátum"
    },
    rowOrder: {
      // [Auto-translated] "Original"
      initial: "Originál"
    },
    questionOrder: {
      // [Auto-translated] "Original"
      initial: "Originál"
    },
    progressBarLocation: {
      // [Auto-translated] "Top"
      top: "Vrchol",
      // [Auto-translated] "Bottom"
      bottom: "Dno",
      // [Auto-translated] "Top and bottom"
      topbottom: "Hore a dole",
      // [Auto-translated] "Above the header"
      aboveheader: "Nad hlavičkou",
      // [Auto-translated] "Below the header"
      belowheader: "Pod hlavičkou",
      // [Auto-translated] "Hidden"
      off: "Skrytý"
    },
    progressBarNavigationTextLocation: {
      // [Auto-translated] "Inline"
      inline: "Inline"
    },
    // [Auto-translated] "Sum"
    sum: "Súčet",
    // [Auto-translated] "Count"
    count: "Počítať",
    // [Auto-translated] "Min"
    min: "Min",
    // [Auto-translated] "Max"
    max: "Max",
    // [Auto-translated] "Avg"
    avg: "Avg",
    searchMode: {
      // [Auto-translated] "Contains"
      contains: "Obsahuje",
      // [Auto-translated] "Starts with"
      startsWith: "Začína sa"
    },
    backgroundImageFit: {
      // [Auto-translated] "Auto"
      auto: "Auto",
      // [Auto-translated] "Cover"
      cover: "Prikryť",
      // [Auto-translated] "Contain"
      contain: "Obsahovať",
      // [Auto-translated] "Stretch"
      fill: "Natiahnuť",
      // [Auto-translated] "Tile"
      tile: "Dlaždica"
    },
    backgroundImageAttachment: {
      // [Auto-translated] "Fixed"
      fixed: "Stabilný",
      // [Auto-translated] "Scroll"
      scroll: "Zvitok"
    },
    headerView: {
      // [Auto-translated] "Basic"
      basic: "Základný",
      // [Auto-translated] "Advanced"
      advanced: "Pokročilý"
    },
    inheritWidthFrom: {
      // [Auto-translated] "Same as survey"
      survey: "Rovnaké ako prieskum",
      // [Auto-translated] "Same as container"
      container: "Rovnaké ako kontajner"
    },
    backgroundColorSwitch: {
      // [Auto-translated] "None"
      none: "Žiadny",
      // [Auto-translated] "Accent color"
      accentColor: "Farba akcentu",
      // [Auto-translated] "Custom"
      custom: "Zvyk"
    },
    colorPalette: {
      // [Auto-translated] "Light"
      light: "Svetlo",
      // [Auto-translated] "Dark"
      dark: "Tmavý"
    },
    isPanelless: {
      // [Auto-translated] "Default"
      "false": "Predvolený",
      // [Auto-translated] "Without Panels"
      "true": "Bez panelov"
    },
    progressBarInheritWidthFrom: {
      // [Auto-translated] "Same as survey"
      survey: "Rovnaké ako prieskum",
      // [Auto-translated] "Same as container"
      container: "Rovnaké ako kontajner"
    },
    toolbarVisibility: {
      // [Auto-translated] "Always"
      always: "Vždy",
      // [Auto-translated] "When the editor has focus"
      onFocus: "Keď má editor zameranie",
      // [Auto-translated] "When text is selected"
      onTextSelection: "Keď je text vybraný",
      // [Auto-translated] "Never (keyboard shortcuts only)"
      never: "Nikdy (len klávesové skratky)"
    },
    showKeyboardHints: {
      // [Auto-translated] "Inherit"
      auto: "Dedičstvo",
      // [Auto-translated] "Hide"
      "false": "Schovaj sa",
      // [Auto-translated] "Show"
      "true": "Relácia"
    }
  },
  // Regions of the "Regional Formats" category. Unlike survey languages, a region can be
  regionLocales: {
    // [Auto-translated] "Arabic"
    ar: "Arabčina",
    // [Auto-translated] "Bulgarian"
    bg: "Bulharčina",
    // [Auto-translated] "Catalan"
    ca: "Katalánčina",
    // [Auto-translated] "Czech"
    cs: "Čeština",
    // [Auto-translated] "Welsh"
    cy: "Waleština",
    // [Auto-translated] "Danish"
    da: "Dánsky",
    // [Auto-translated] "German"
    de: "Nemčina",
    // [Auto-translated] "Greek"
    el: "Gréčtina",
    // [Auto-translated] "English"
    en: "Angličtina",
    // [Auto-translated] "English (Australia)"
    "en-AU": "Angličtina (Austrália)",
    // [Auto-translated] "English (Canada)"
    "en-CA": "Angličtina (Kanada)",
    // [Auto-translated] "English (United Kingdom)"
    "en-GB": "Angličtina (Spojené kráľovstvo)",
    // [Auto-translated] "English (Ireland)"
    "en-IE": "Angličtina (Írsko)",
    // [Auto-translated] "English (India)"
    "en-IN": "Angličtina (India)",
    // [Auto-translated] "English (New Zealand)"
    "en-NZ": "Angličtina (Nový Zéland)",
    // [Auto-translated] "English (South Africa)"
    "en-ZA": "Angličtina (Južná Afrika)",
    // [Auto-translated] "Spanish"
    es: "Španielčina",
    // [Auto-translated] "Estonian"
    et: "Estónčina",
    // [Auto-translated] "Basque"
    eu: "Baskicko",
    // [Auto-translated] "Persian"
    fa: "Perzština",
    // [Auto-translated] "Finnish"
    fi: "Fínsky",
    // [Auto-translated] "Filipino"
    fil: "Filipínci",
    // [Auto-translated] "French"
    fr: "Francúzština",
    // [Auto-translated] "French (Canada)"
    "fr-CA": "Francúzština (Kanada)",
    // [Auto-translated] "French (Switzerland)"
    "fr-CH": "Francúzština (Švajčiarsko)",
    // [Auto-translated] "Hebrew"
    he: "Hebrejčina",
    // [Auto-translated] "Hindi"
    hi: "Hindčina",
    // [Auto-translated] "Croatian"
    hr: "Chorvátčina",
    // [Auto-translated] "Haitian Creole"
    ht: "Haitská kreolčina",
    // [Auto-translated] "Hungarian"
    hu: "Maďarčina",
    // [Auto-translated] "Indonesian"
    id: "Indonézština",
    // [Auto-translated] "Icelandic"
    is: "Islandčina",
    // [Auto-translated] "Italian"
    it: "Taliančina",
    // [Auto-translated] "Japanese"
    ja: "Japončina",
    // [Auto-translated] "Georgian"
    ka: "Gruzínčina",
    // [Auto-translated] "Kazakh"
    kk: "Kazachština",
    // [Auto-translated] "Korean"
    ko: "Kórejčina",
    // [Auto-translated] "Lithuanian"
    lt: "Litovčina",
    // [Auto-translated] "Latvian"
    lv: "Lotyščina",
    // [Auto-translated] "Macedonian"
    mk: "Macedónčina",
    // [Auto-translated] "Burmese"
    mm: "Barmský",
    // [Auto-translated] "Malay"
    ms: "Malajčina",
    // [Auto-translated] "Dutch"
    nl: "Holanďančina",
    // [Auto-translated] "Dutch (Belgium)"
    "nl-BE": "Holanďančina (Belgicko)",
    // [Auto-translated] "Norwegian"
    no: "Nórčina",
    // [Auto-translated] "Polish"
    pl: "Poľsko",
    // [Auto-translated] "Portuguese"
    pt: "Portugalčina",
    // [Auto-translated] "Portuguese (Brazil)"
    "pt-BR": "Portugalčina (Brazília)",
    // [Auto-translated] "Romanian"
    ro: "Rumunčina",
    // [Auto-translated] "Russian"
    ru: "Ruský",
    // [Auto-translated] "Slovak"
    sk: "Slovenčina",
    // [Auto-translated] "Slovenian"
    sl: "Slovinčina",
    // [Auto-translated] "Serbian"
    sr: "Srbčina",
    // [Auto-translated] "Swedish"
    sv: "Švédčina",
    // [Auto-translated] "Swahili"
    sw: "Svahilčina",
    // [Auto-translated] "Telugu"
    tel: "Telugčina",
    // [Auto-translated] "Tajik"
    tg: "Tadžik",
    // [Auto-translated] "Thai"
    th: "Thajský jazyk",
    // [Auto-translated] "Turkish"
    tr: "Turecko",
    // [Auto-translated] "Ukrainian"
    uk: "Ukrajinčina",
    // [Auto-translated] "Urdu"
    ur: "Urdčina",
    // [Auto-translated] "Vietnamese"
    vi: "Vietnamci",
    // [Auto-translated] "Chinese"
    zh: "Čínština",
    // [Auto-translated] "Chinese (Simplified)"
    "zh-CN": "Čínština (zjednodušená)",
    // [Auto-translated] "Chinese (Traditional)"
    "zh-TW": "Čínština (tradičná)"
  },
  // Operators
  op: {
    // "Empty"
    empty: "je prázdne",
    // "Not empty"
    notempty: "nie je prázdne",
    // "Equals"
    equal: "rovná sa",
    // "Does not equal"
    notequal: "nerovná sa",
    // "Contains"
    contains: "obsahuje",
    // "Does not contain"
    notcontains: "neobsahuje",
    // "Any of"
    anyof: "ktorákoľvek",
    // [Auto-translated] "None of"
    noneof: "Žiadna z",
    // "All of"
    allof: "všetky",
    // "Greater than"
    greater: "väčšie",
    // "Less than"
    less: "menšie",
    // "Greater than or equal to"
    greaterorequal: "väčšie alebo rovné",
    // "Less than or equal to"
    lessorequal: "menšie alebo rovné",
    // [Auto-translated] "and"
    and: "a",
    // [Auto-translated] "or"
    or: "alebo"
  },
  // Preview (Survey)
  ts: {
    // "Select the page to test it"
    selectPage: "Vybrať stránku na testovanie:",
    // "Show invisible elements"
    showInvisibleElements: "Zobraziť neviditeľné prvky",
    // [Auto-translated] "Hide invisible elements"
    hideInvisibleElements: "Skryť neviditeľné prvky",
    // [Auto-translated] "Previous"
    prevPage: "Predchádzajúci",
    // [Auto-translated] "Next"
    nextPage: "Budúci"
  },
  validators: {
    // "Answer count"
    answercountvalidator: "počet odpovedí",
    // "Email"
    emailvalidator: "e-mail",
    // "Expression"
    expressionvalidator: "výraz",
    // "Number"
    numericvalidator: "číslo",
    // "Regex"
    regexvalidator: "regex",
    // "Text"
    textvalidator: "text"
  },
  triggers: {
    // "Complete survey"
    completetrigger: "dokončiť prieskum",
    // "Set answer"
    setvaluetrigger: "nastaviť hodnotu",
    // "Copy answer"
    copyvaluetrigger: "kopírovať hodnotu",
    // "Skip to question"
    skiptrigger: "prejsť na otázku",
    // "Run expression"
    runexpressiontrigger: "spustiť výraz",
    // "change visibility (deprecated)"
    visibletrigger: "zmeniť viditeľnosť (zastarané)"
  },
  peplaceholder: {
    regionalformat: {
      // [Auto-translated] "Same as survey language"
      locale: "Rovnako ako jazyk prieskumu"
    },
    patternmask: {
      // "Ex.: +1(999)-999-99-99"
      pattern: "Napríklad: +1(999)-999-99-99"
    },
    datetimemask: {
      // "Ex.: mm/dd/yyyy HH:MM:ss"
      pattern: "Napr.: mm/dd/rrrr"
    },
    panelbase: {
      // [Auto-translated] "Ex.: 200px"
      questionTitleWidth: "Napríklad: 200px"
    },
    panellayoutcolumn: {
      // "Ex.: 30%"
      effectiveWidth: "Príklad: 30 %",
      // "Ex.: 200px"
      questionTitleWidth: "Príklad: 200 pixelov"
    }
  },
  pehelp: {
    panel: {
      // "A panel ID that is not visible to respondents."
      name: "ID panela, ktoré respondenti nevidia.",
      // [Auto-translated] "Type a panel subtitle."
      description: "Zadajte titulok panela.",
      // "Use the magic wand icon to set a conditional rule that determines panel visibility."
      visibleIf: "Pomocou ikony čarovného prútika nastavte podmienené pravidlo, ktoré určuje viditeľnosť panela.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the panel."
      enableIf: "Pomocou ikony čarovnej paličky nastavte podmienené pravidlo, ktoré vypne režim iba na čítanie pre panel.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "Pomocou ikony čarovného prútika nastavte podmienené pravidlo, ktoré zabráni odoslaniu prieskumu, pokiaľ aspoň jedna vnorená otázka nemá odpoveď.",
      // [Auto-translated] "Applies to all questions within this panel. When set to \"Hidden\", it also hides question descriptions. If you want to override this setting, define title alignment rules for individual questions. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default). "
      questionTitleLocation: "Vzťahuje sa na všetky otázky v rámci tohto panela. Keď je nastavené na \"Skryté\", skryje aj popisy otázok. Ak chcete toto nastavenie prepísať, definujte pravidlá zarovnania názvov pre jednotlivé otázky. Možnosť \"Zdediť\" použije nastavenie na úrovni stránky (ak je nastavené) alebo na úrovni prieskumu (predvolene \"Hore\"). ",
      // [Auto-translated] "Sets consistent width for question titles when they are aligned to the left of their question boxes. Accepts CSS values (px, %, in, pt, etc.)."
      questionTitleWidth: "Nastavuje konzistentnú šírku názvov otázok, keď sú zarovnané naľavo od polí otázok. Akceptuje hodnoty CSS (px, %, in, pt atď.).",
      // "Sets the location of an error message in relation to all questions within the panel. The \"Inherit\" option applies the page-level (if set) or survey-level setting."
      questionErrorLocation: "Nastaví umiestnenie chybového hlásenia vo vzťahu ku všetkým otázkam v paneli. Možnosť Zdediť použije nastavenie na úrovni stránky (ak je nastavená) alebo na úrovni prieskumu.",
      // [Auto-translated] "Keeps the original order of questions or randomizes them. The \"Inherit\" option applies the page-level (if set) or survey-level setting."
      questionOrder: "Zachová pôvodné poradie otázok alebo ich náhodne vyberie. Možnosť Zdediť použije nastavenie na úrovni stránky (ak je nastavené) alebo na úrovni prieskumu.",
      // "Repositions the panel to the end of a selected page."
      page: "Premiestni panel na koniec vybratej strany.",
      // [Auto-translated] "Adds space or margin between the panel content and the left border of the panel box."
      innerIndent: "Pridá medzeru alebo okraj medzi obsah panela a ľavý okraj panela.",
      // "Unselect to display the panel in one line with the previous question or panel. The setting doesn't apply if the panel is the first element in your form."
      startWithNewLine: "Zrušte výber výberu, ak chcete panel zobraziť v jednom riadku s predchádzajúcou otázkou alebo panelom. Toto nastavenie sa neuplatňuje, ak je panel prvým prvkom vo formulári.",
      // "Choose from: \"Expanded\" - the panel is displayed in full and can be collapsed; \"Collapsed\" - the panel displays only the title and description and can be expanded; \"Locked\" - the panel is displayed in full and cannot be collapsed."
      state: "Vyberte si z: \"Rozšírené\" - panel je zobrazený v plnom rozsahu a môže byť zbalený; \"Zbalené\" - panel zobrazuje iba názov a popis a je možné ho rozšíriť; \"Zamknutý\" - panel sa zobrazuje v plnom rozsahu a nedá sa zbaliť.",
      // [Auto-translated] "Sets the width of the panel in proportion to other survey elements in the same line. Accepts CSS values (px, %, in, pt, etc.)."
      width: "Nastaví šírku panela v pomere k ostatným prvkom prieskumu v rovnakom riadku. Akceptuje hodnoty CSS (px, %, in, pt atď.).",
      // [Auto-translated] "Assigns numbers to questions nested within this panel."
      showQuestionNumbers: "Priradí čísla otázkam vnoreným do tohto panela.",
      // [Auto-translated] "Specifies how many columns this panel spans within the grid layout."
      effectiveColSpan: "Určuje, koľko stĺpcov má tento panel v rozložení mriežky.",
      // [Auto-translated] "This table lets you configure each grid column within the panel. It automatically sets the width percentage for each column based on the maximum number of elements in a row. To customize the grid layout, manually adjust these values and define the title width for all questions in each column."
      gridLayoutColumns: "Táto tabuľka umožňuje nakonfigurovať každý stĺpec mriežky v paneli. Automaticky nastaví percentuálnu šírku pre každý stĺpec na základe maximálneho počtu prvkov v riadku. Ak chcete prispôsobiť rozloženie mriežky, manuálne upravte tieto hodnoty a definujte šírku názvu pre všetky otázky v každom stĺpci.",
      // [Auto-translated] "Specifies how questions inside this panel appear when they are read-only. \"Read-Only\" displays the questions with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the parent panel, page, or survey (\"Read-Only\" by default)."
      readOnlyMode: "Špecifikuje, ako sa otázky v tomto paneli zobrazujú, keď sú len na čítanie. \"Len na čítanie\" zobrazuje otázky s ich obvyklými ovládacími prvkami, ale je deaktivované na úpravy. \"Zobrazenie\" zobrazuje odpovede ako text alebo iné neinteraktívne prvky. \"Dedičné\" používa režim nastavený pre rodičovský panel, stránku alebo prieskum (\"Iba na čítanie\" v predvolenom nastavení)."
    },
    paneldynamic: {
      // "A panel ID that is not visible to respondents."
      name: "ID panela, ktoré respondenti nevidia.",
      // "Type a panel subtitle."
      description: "Zadajte podnadpis panela.",
      // "Use the magic wand icon to set a conditional rule that determines panel visibility."
      visibleIf: "Pomocou ikony čarovného prútika nastavte podmienené pravidlo, ktoré určuje viditeľnosť panela.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the panel."
      enableIf: "Pomocou ikony čarovnej paličky nastavte podmienené pravidlo, ktoré vypne režim iba na čítanie pre panel.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "Pomocou ikony čarovného prútika nastavte podmienené pravidlo, ktoré zabráni odoslaniu prieskumu, pokiaľ aspoň jedna vnorená otázka nemá odpoveď.",
      // "Applies to all questions within this dynamic panel. If you want to override this setting, define title alignment rules for individual questions. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default)."
      templateQuestionTitleLocation: "Vzťahuje sa na všetky otázky v tomto paneli. Ak chcete toto nastavenie prepísať, definujte pravidlá zarovnania názvu pre jednotlivé otázky. Možnosť Dediť použije nastavenie na úrovni stránky (ak je nastavená) alebo na úrovni prieskumu (\"Predvolene navrchu\").",
      // "Sets consistent width for question titles when they are aligned to the left of their question boxes. Accepts CSS values (px, %, in, pt, etc.)."
      templateQuestionTitleWidth: "Nastaví konzistentnú šírku názvov otázok, keď sú zarovnané naľavo od polí otázok. Akceptuje hodnoty CSS (px, %, in, pt atď.).",
      // "Sets the location of an error message in relation to a question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default)."
      templateErrorLocation: "Nastaví umiestnenie chybového hlásenia vo vzťahu k otázke s neplatným zadaním. Vyberte si medzi: \"Hore\" - v hornej časti poľa otázok sa umiestni chybový text; \"Dole\" - v dolnej časti poľa otázok je umiestnený chybový text. Možnosť Dediť použije nastavenie na úrovni stránky (ak je nastavená) alebo na úrovni prieskumu (\"Predvolene navrchu\").",
      // "Sets the location of an error message in relation to all questions within the panel. The \"Inherit\" option applies the page-level (if set) or survey-level setting."
      errorLocation: "Nastaví umiestnenie chybového hlásenia vo vzťahu ku všetkým otázkam v paneli. Možnosť Zdediť použije nastavenie na úrovni stránky (ak je nastavená) alebo na úrovni prieskumu.",
      // "Repositions the panel to the end of a selected page."
      page: "Premiestni panel na koniec vybratej strany.",
      // [Auto-translated] "Adds space or margin between the panel content and the left border of the panel box."
      indent: "Pridá medzeru alebo okraj medzi obsah panela a ľavý okraj rámčeka panela.",
      // "Unselect to display the panel in one line with the previous question or panel. The setting doesn't apply if the panel is the first element in your form."
      startWithNewLine: "Zrušte výber výberu, ak chcete panel zobraziť v jednom riadku s predchádzajúcou otázkou alebo panelom. Toto nastavenie sa neuplatňuje, ak je panel prvým prvkom vo formulári.",
      // "Choose from: \"Expanded\" - the panel is displayed in full and can be collapsed; \"Collapsed\" - the panel displays only the title and description and can be expanded; \"Locked\" - the panel is displayed in full and cannot be collapsed."
      state: "Vyberte si z: \"Rozšírené\" - panel je zobrazený v plnom rozsahu a môže byť zbalený; \"Zbalené\" - panel zobrazuje iba názov a popis a je možné ho rozšíriť; \"Zamknutý\" - panel sa zobrazuje v plnom rozsahu a nedá sa zbaliť.",
      // "Sets the width of the panel in proportion to other survey elements in the same line. Accepts CSS values (px, %, in, pt, etc.)."
      width: "Nastaví šírku panela v pomere k ostatným prvkom prieskumu v tej istej čiare. Akceptuje hodnoty CSS (px, %, in, pt atď.).",
      // "Type in a template for entry titles. Use {panelIndex} for the entry's general position and {visiblePanelIndex} for its order among visible entries. Insert these placeholders into the pattern to add automatic numbering."
      templateTitle: "Zadajte šablónu pre názvy dynamických panelov. Použite {panelIndex} pre všeobecnú pozíciu panela a {visiblePanelIndex} pre jeho poradie medzi viditeľnými panelmi. Vložením týchto zástupných symbolov do vzoru pridáte automatické číslovanie.",
      // [Auto-translated] "A fallback text for entry titles that applies when the entry title pattern doesn't produce a meaningful value. Use {panelIndex} for the entry's general position and {visiblePanelIndex} for its order among visible entries."
      templateTitlePlaceholder: "Záložný text pre názvy záznamov, ktorý sa uplatní, keď vzor názvu nevytvára zmysluplnú hodnotu. Použite {panelIndex} pre všeobecnú pozíciu záznamu a {visiblePanelIndex} pre poradie medzi viditeľnými položkami.",
      // "Type in a template for tab titles. Use {panelIndex} for an entry's general position and {visiblePanelIndex} for its order among visible entries. Insert these placeholders into the pattern to add automatic numbering."
      templateTabTitle: "Zadajte šablónu pre názvy kariet. Použite {panelIndex} pre všeobecnú pozíciu panela a {visiblePanelIndex} pre jeho poradie medzi viditeľnými panelmi. Vložením týchto zástupných symbolov do vzoru pridáte automatické číslovanie.",
      // "A fallback text for tab titles that applies when the tab title pattern doesn't produce a meaningful value."
      tabTitlePlaceholder: "Záložný text pre názvy kariet, ktorý sa použije, keď vzor názvu tabulátora nevytvára zmysluplnú hodnotu.",
      // "This setting allows you to control the visibility of individual entries within the dynamic panel. Use the `{panel}` placeholder to reference the current entry in your expression."
      templateVisibleIf: "Toto nastavenie umožňuje ovládať viditeľnosť jednotlivých panelov v dynamickom paneli. Použite zástupný symbol {panel} na odkaz na aktuálny panel vo svojom výraze.",
      // "This setting is automatically inherited by all questions within this dynamic panel. If you want to override this setting, define title alignment rules for individual questions. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default)."
      titleLocation: "Toto nastavenie sa automaticky dedí všetkými otázkami na tomto paneli. Ak chcete toto nastavenie prepísať, definujte pravidlá zarovnania názvu pre jednotlivé otázky. Možnosť Dediť použije nastavenie na úrovni stránky (ak je nastavená) alebo na úrovni prieskumu (\"Predvolene navrchu\").",
      // "The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Under the panel title\" by default)."
      descriptionLocation: "Možnosť \"Dediť\" použije nastavenie na úrovni stránky (ak je nastavená) alebo na úrovni prieskumu (\"Predvolene pod názvom panela\").",
      // "Defines the position of a newly added entry. By default, new entries are added to the end. Select \"Next\" to insert a new entry after the current one."
      newPanelPosition: "Definuje pozíciu novo pridaného panela. V predvolenom nastavení sa na koniec pridávajú nové panely. Výberom položky \"Ďalej\" vložíte nový panel za aktuálny.",
      // [Auto-translated] "Duplicates answers from the last entry and assigns them to the next added entry."
      copyDefaultValueFromLastEntry: "Duplikuje odpovede z posledného záznamu a priradí ich k ďalšej pridanej položke.",
      // "Reference a question name to require a user to provide a unique response for this question in each entry."
      keyName: "Odkážte na názov otázky, ak chcete, aby používateľ poskytol jedinečnú odpoveď na túto otázku na každom paneli.",
      // [Auto-translated] "Triggers a confirmation prompt before removing an entry."
      confirmDelete: "Spustí výzvu na potvrdenie pred odstránením položky.",
      // [Auto-translated] "Specify an expression that calculates the number of entries. This expression overrides the \"Initial number of entries\" setting and is reevaluated whenever the values it references change. The result is limited by the \"Minimum number of entries\" and \"Maximum number of entries\" settings. While this expression is set, respondents cannot add or remove entries manually."
      panelCountExpression: "Špecifikujte výraz, ktorý vypočíta počet záznamov. Tento výraz prepíše nastavenie \"Počiatočný počet záznamov\" a je znovu vyhodnocovaný vždy, keď sa zmenia hodnoty, na ktoré odkazuje. Výsledok je obmedzený nastaveniami \"Minimálny počet záznamov\" a \"Maximálny počet záznamov\". Kým je tento výraz nastavený, respondenti nemôžu manuálne pridávať alebo odstraňovať položky.",
      // [Auto-translated] "Specifies the number of entries displayed on each page of the panel. `0` disables pagination and displays all entries."
      pageSize: "Určuje počet položiek zobrazených na každej stránke panela. '0' deaktivuje stránkovanie a zobrazuje všetky položky.",
      // [Auto-translated] "Allows respondents to sort entries using the sort bar."
      allowSort: "Umožňuje respondentom triediť položky pomocou triediacej lišty.",
      // [Auto-translated] "Defines the initial entry order. Respondents can change it if sorting is allowed. When sorting by multiple questions, each question sorts entries within the order established by the preceding question. Drag questions to change their priority."
      sortCriteria: "Definuje počiatočné poradie prihlášok. Respondenti ho môžu zmeniť, ak je triedenie povolené. Pri triedení podľa viacerých otázok každá otázka triedi položky v poradí stanovenom predchádzajúcou otázkou. Otázky potiahnite na zmenu priority.",
      // [Auto-translated] "Assigns numbers to questions nested within the dynamic panel."
      showQuestionNumbers: "Priraďuje čísla otázkam vnoreným do dynamického panela."
    },
    matrixdynamic: {
      // [Auto-translated] "Allows respondents to sort rows by clicking column headers or using the sort bar."
      allowSort: "Umožňuje respondentom triediť riadky kliknutím na hlavičky stĺpcov alebo použitím triediacej lišty.",
      // [Auto-translated] "Defines the initial row order. Respondents can change it if sorting is allowed. When sorting by multiple columns, each column sorts rows within the order established by the preceding column. Drag columns to change their priority."
      sortCriteria: "Definuje počiatočné poradie riadkov. Respondenti ho môžu zmeniť, ak je triedenie povolené. Pri triedení podľa viacerých stĺpcov každý stĺpec triedi riadky v poradí stanovenom predchádzajúcim stĺpcom. Potiahnite stĺpce, aby ste zmenili ich prioritu.",
      // [Auto-translated] "\"Auto\" displays the sort bar only when the matrix has no sortable column headers: the headers are hidden, the matrix uses the mobile layout, or rows are transposed to columns. \"Always\" displays the sort bar even when sortable column headers are visible."
      showSortBar: "\"Auto\" zobrazuje triediaci panel len vtedy, keď matica nemá zoraditeľné hlavičky stĺpcov: hlavičky sú skryté, matica používa mobilné rozloženie alebo riadky sú premenené na stĺpce. \"Vždy\" zobrazuje triediaci panel aj vtedy, keď sú viditeľné zoraditeľné hlavičky stĺpcov.",
      // [Auto-translated] "Specify an expression that calculates the number of rows. This expression overrides the \"Initial number of rows\" setting and is reevaluated whenever the values it references change. The result is limited by the \"Minimum number of rows\" and \"Maximum number of rows\" settings. While this expression is set, respondents cannot add or remove rows manually."
      rowCountExpression: "Špecifikujte výraz, ktorý vypočíta počet riadkov. Tento výraz prepíše nastavenie \"Počiatočný počet riadkov\" a znovu sa vyhodnocuje vždy, keď sa zmenia hodnoty, na ktoré odkazuje. Výsledok je obmedzený nastaveniami \"Minimálny počet riadkov\" a \"Maximálny počet riadkov\". Kým je tento výraz nastavený, respondenti nemôžu riadky manuálne pridávať alebo odstraňovať.",
      // [Auto-translated] "Triggers a confirmation prompt before removing a row."
      confirmDelete: "Spustí výzvu na potvrdenie pred odstránením riadka.",
      // [Auto-translated] "Automatically expands the detail section when a new row is added to the matrix."
      detailPanelShowOnAdding: "Automaticky rozbalí sekciu podrobností, keď sa do matice pridá nový riadok."
    },
    // [Auto-translated] "Specifies the number of rows displayed on each page of the matrix. `0` disables pagination and displays all rows."
    pageSize: "Určuje počet riadkov zobrazených na každej stránke matice. '0' deaktivuje stránkovanie a zobrazuje všetky riadky.",
    // [Auto-translated] "Specifies how many fields a respondent can sort by at once."
    maxSortLevel: "Špecifikuje, podľa koľkých polí môže respondent triediť naraz.",
    // "Duplicates answers from the last row and assigns them to the next added dynamic row."
    copyDefaultValueFromLastEntry: "Duplikuje odpovede z posledného riadka a priradí ich k ďalšiemu pridanému dynamickému riadku.",
    // [Auto-translated] "This setting allows you to assign a default answer value based on an expression. The expression can include basic calculations - `{q1_id} + {q2_id}`, Boolean expressions, such as `{age} > 60`, and functions: `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc. The value determined by this expression serves as the initial default value that can be overridden by a respondent's manual input."
    defaultValueExpression: "Toto nastavenie vám umožňuje priradiť predvolenú hodnotu odpovede na základe výrazu. Výraz môže obsahovať základné výpočty - '{q1_id} + {q2_id}', boolovské výrazy, ako napríklad '{age} > 60', a funkcie: 'iif()', 'today()', 'age()', 'min()', 'max()', 'avg()' atď. Hodnota určená týmto výrazom slúži ako počiatočná predvolená hodnota, ktorú je možné prepísať manuálnym vstupom respondenta.",
    // "Use the magic wand icon to set a conditional rule that determines when a respondent's input is reset to the value based on the \"Default value expression\" or \"Set value expression\" or to the \"Default answer\" value (if either is set)."
    resetValueIf: "Pomocou ikony čarovného prútika nastavte podmienené pravidlo, ktoré určuje, kedy sa vstup respondenta obnoví na hodnotu na základe hodnoty \"Výraz predvolenej hodnoty\" alebo \"Výraz nastavenej hodnoty\" alebo hodnoty \"Predvolená odpoveď\" (ak je nastavená).",
    // "Use the magic wand icon to set a conditional rule that determines when to run the \"Set value expression\" and dynamically assign the resulting value as a response."
    setValueIf: "Pomocou ikony čarovného prútika nastavte podmienené pravidlo, ktoré určuje, kedy spustiť \"Nastaviť výraz hodnoty\" a dynamicky priradiť výslednú hodnotu ako odpoveď.",
    // "Specify an expression that defines the value to be set when the conditions in the \"Set value if\" rule are met. The expression can include basic calculations - `{q1_id} + {q2_id}`, Boolean expressions, such as `{age} > 60`, and functions: `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc. The value determined by this expression can be overridden by a respondent's manual input."
    setValueExpression: "Zadajte výraz, ktorý definuje hodnotu, ktorá sa má nastaviť, keď sú splnené podmienky pravidla \"Nastaviť hodnotu ak\". Výraz môže obsahovať základné výpočty - '{q1_id} + {q2_id}', boolovské výrazy, ako napríklad '{age} > 60', a funkcie: 'iif()', 'today()', 'age()', 'min()', 'max()', 'avg()' atď. Hodnota určená týmto výrazom môže byť prepísaná manuálnym vstupom respondenta.",
    // "Survey Creator allows you to manually adjust the inline widths of form elements to control the layout. If this doesn't produce the desired outcome, you can enable the grid layout, which structures form elements using a column-based system. To configure layout columns, select a page or panel and use the \"Question Settings\" → \"Grid columns\" table. To adjust how many columns a question spans, select it and set the desired value in the \"Layout\" → \"Column span\" field."
    gridLayoutEnabled: "Aplikácia Survey Creator umožňuje manuálne upraviť vnorené šírky prvkov formulára na ovládanie rozloženia. Ak to neprinesie požadovaný výsledok, môžete povoliť rozloženie mriežky, ktoré štruktúry tvoria prvky pomocou systému založeného na stĺpcoch. Ak chcete nakonfigurovať stĺpce rozloženia, vyberte stránku alebo panel a použite tabuľku \"Nastavenia otázky\" → \"Stĺpce mriežky\". Ak chcete upraviť, koľko stĺpcov otázka zahŕňa, vyberte ju a nastavte požadovanú hodnotu v poli \"Rozloženie\" → \"Rozsah stĺpcov\".",
    question: {
      // "A question ID that is not visible to respondents."
      name: "ID otázky, ktoré respondenti nevidia.",
      // "Type a question subtitle."
      description: "Zadajte podnadpis otázky.",
      // "Use the magic wand icon to set a conditional rule that determines question visibility."
      visibleIf: "Pomocou ikony čarovného prútika nastavte podmienené pravidlo, ktoré určuje viditeľnosť otázky.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the question."
      enableIf: "Pomocou ikony čarovnej paličky nastavte podmienené pravidlo, ktoré vypne režim iba na čítanie pre otázku.",
      // "Use the magic wand icon to set a conditional rule that prevents survey advancing or submission unless the question received an answer."
      requiredIf: "Pomocou ikony čarovného prútika nastavte podmienené pravidlo, ktoré zabráni postupu alebo odoslaniu prieskumu, pokiaľ otázka nedostala odpoveď.",
      // [Auto-translated] "Unselect to display the question in one line with the previous question or panel. The setting doesn't apply if the question is the first element in your form."
      startWithNewLine: "Zrušte výber výberu, ak chcete otázku zobraziť v jednom riadku s predchádzajúcou otázkou alebo panelom. Toto nastavenie sa neuplatňuje, ak je otázka prvým prvkom vo formulári.",
      // "Repositions the question to the end of a selected page."
      page: "Premiestni otázku na koniec vybratej strany.",
      // "Choose from: \"Expanded\" - the question box is displayed in full and can be collapsed; \"Collapsed\" - the question box displays only the title and description and can be expanded; \"Locked\" - the question box is displayed in full and cannot be collapsed."
      state: "Vyberte si z: \"Rozšírené\" - pole otázky sa zobrazí v plnom rozsahu a dá sa zbaliť; \"Zbalené\" - pole otázky zobrazuje iba názov a popis a je možné ho rozbaliť; \"Zamknuté\" - pole otázok sa zobrazí v plnom rozsahu a nedá sa zbaliť.",
      // "Overrides title alignment rules defined on a panel, page, or survey level. When set to \"Hidden\", it also hides question descriptions. The \"Inherit\" option applies any higher-level settings (if set) or survey-level setting (\"Top\" by default)."
      titleLocation: "Prepíše pravidlá zarovnania názvu definované na úrovni panela, stránky alebo prieskumu. Možnosť \"Dediť\" použije akékoľvek nastavenia vyššej úrovne (ak sú nastavené) alebo nastavenia na úrovni prieskumu (\"Predvolene hore\").",
      // "The \"Inherit\" option applies the survey-level setting (\"Under the question title\" by default)."
      descriptionLocation: "Možnosť \"Zdediť\" použije nastavenie na úrovni prieskumu (\"Predvolene pod názvom otázky\").",
      // "Sets the location of an error message in relation to the question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box. The \"Inherit\" option applies the survey-level setting (\"Top\" by default)."
      errorLocation: "Nastaví umiestnenie chybového hlásenia vo vzťahu k otázke s neplatným zadaním. Vyberte si medzi: \"Hore\" - v hornej časti poľa otázok sa umiestni chybový text; \"Dole\" - v dolnej časti poľa otázok je umiestnený chybový text. Možnosť \"Zdediť\" použije nastavenie na úrovni prieskumu (\"Predvolene hore\").",
      // "Adds space or margin between the question content and the left border of the question box."
      indent: "Pridá medzeru alebo okraj medzi obsah otázky a ľavý okraj poľa otázok.",
      // "Sets the width of the question in proportion to other survey elements in the same line. Accepts CSS values (px, %, in, pt, etc.)."
      width: "Nastaví šírku otázky v pomere k ostatným prvkom prieskumu v tom istom riadku. Akceptuje hodnoty CSS (px, %, in, pt atď.).",
      // "Choose from: \"On lost focus\" - the value is updated when the input field loses focus; \"While typing\" - the value is updated in real-time, as users are typing. The \"Inherit\" option applies the survey-level setting (\"On lost focus\" by default)."
      textUpdateMode: "Vyberte si z: \"Pri strate zaostrenia\" - hodnota sa aktualizuje, keď vstupné pole stratí zaostrenie; \"Počas písania\" - hodnota sa aktualizuje v reálnom čase, keď používatelia píšu. Možnosť \"Zdediť\" použije nastavenie na úrovni prieskumu (\"Predvolene stratené zameranie\").",
      // [Auto-translated] "You can use any web service as a data source for multiple-choice questions. To populate choice values, enter the URL of the service providing the data."
      url: "Ako zdroj údajov môžete použiť ľubovoľnú webovú službu na otázky s voliteľnými odpoveďami. Ak chcete vyplniť hodnoty možností, zadajte adresu URL služby poskytujúcej údaje.",
      // [Auto-translated] "A comparison operation used to filter the drop-down list."
      searchMode: "Porovnávacia operácia použitá na filtrovanie rozbaľovacieho zoznamu.",
      // [Auto-translated] "Long texts in choice options will automatically generate line breaks to fit within the drop-down menu. Unselect if you want the texts to clip."
      textWrapEnabled: "Dlhé texty v možnostiach výberu automaticky vygenerujú zlomy riadkov, aby sa zmestili do rozbaľovacej ponuky. Zrušte výber, či chcete texty vystrihnúť.",
      // [Auto-translated] "Specifies how many columns this question spans within the grid layout."
      effectiveColSpan: "Určuje, koľko stĺpcov táto otázka zahŕňa v rozložení mriežky.",
      // [Auto-translated] "Specifies how the question appears when it is read-only. \"Read-Only\" displays the question with its usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the parent panel, page, or survey (\"Read-Only\" by default)."
      readOnlyMode: "Špecifikuje, ako sa otázka zobrazí, keď je len na čítanie. \"Len na čítanie\" zobrazuje otázku s bežnými ovládacími prvkami, ale je deaktivovaná pre úpravy. \"Zobrazenie\" zobrazuje odpovede ako text alebo iné neinteraktívne prvky. \"Dedičiť\" používa režim nastavený pre rodičovský panel, stránku alebo prieskum (\"Iba na čítanie\" v predvolenom nastavení).",
      // [Auto-translated] "Displays hints for available keyboard actions below this question. The \"Inherit\" option applies the survey-level setting."
      showKeyboardHints: "Pod touto otázkou sa zobrazujú pokyny pre dostupné klávesové akcie. Možnosť \"Dedičiť\" aplikuje nastavenie na úrovni prieskumu."
    },
    surveyvalidator: {
      // "Use the magic wand icon to define when the question's value is considered valid."
      expression: "Pomocou ikony čarovného prútika definujte, kedy sa hodnota otázky považuje za platnú.",
      // [Auto-translated] "Errors block progress until resolved. Warnings highlight issues but allow to continue. Informational notes offer additional context or neutral guidance. When using warnings or informational notes, we recommend enabling immediate validation: \"Survey\" → \"Validation\" → \"Run validation\" → \"After an answer has changed\"."
      notificationType: "Chyby blokujú priebeh, kým sa nevyriešia. Upozornenia upozorňujú na problémy, ale umožňujú pokračovanie. Informačné poznámky ponúkajú ďalší kontext alebo neutrálne usmernenie. Pri používaní upozornení alebo informačných poznámok odporúčame povoliť okamžité overenie: \"Prieskum\" → \"Overenie\" → \"Spustiť overenie\" → \"Po zmene odpovede\"."
    },
    signaturepad: {
      // "Sets the width of the displayed signature area and the resulting image."
      signatureWidth: "Nastaví šírku zobrazenej oblasti podpisu a výsledného obrázka.",
      // "Sets the height of the displayed signature area and the resulting image."
      signatureHeight: "Nastaví výšku zobrazenej oblasti podpisu a výsledného obrázka.",
      // "Select if you want the signature area to fill all available space within the question box while maintaining the default 3:2 aspect ratio. When custom width and height values are set, the setting will keep the aspect ratio of these dimensions."
      signatureAutoScaleEnabled: "Vyberte, či chcete, aby oblasť podpisu vyplnila všetok dostupný priestor v poli otázky pri zachovaní predvoleného pomeru strán 3:2. Keď sú nastavené vlastné hodnoty šírky a výšky, nastavenie zachová pomer strán týchto rozmerov."
    },
    file: {
      // "Specifies the display height of uploaded images in the preview and the actual height of images taken with the camera. In single file upload mode, the display height is limited by the preview area; in multiple file upload mode, it is limited by the thumbnail area."
      imageHeight: "Určuje výšku zobrazenia nahraných snímok v náhľade a skutočnú výšku snímok zhotovených fotoaparátom. V režime nahrávania jedného súboru je výška zobrazenia obmedzená oblasťou ukážky. V režime nahrávania viacerých súborov je obmedzený oblasťou miniatúr.",
      // "Specifies the display width of uploaded images in the preview and the actual width of images taken with the camera. In single file upload mode, the display width is limited by the preview area; in multiple file upload mode, it is limited by the thumbnail area."
      imageWidth: "Určuje šírku zobrazenia nahraných snímok v náhľade a skutočnú šírku snímok zhotovených fotoaparátom. V režime nahrávania jedného súboru je šírka zobrazenia obmedzená oblasťou ukážky. V režime nahrávania viacerých súborov je obmedzený oblasťou miniatúr.",
      // [Auto-translated] "Displays thumbnail previews for uploaded files when possible. Unselect if you want to show file icons instead."
      allowImagesPreview: "Ak je to možné, zobrazí náhľady miniatúr nahraných súborov. Zrušte výber, ak chcete namiesto toho zobraziť ikony súborov.",
      // [Auto-translated] "Triggers a prompt asking to confirm the file deletion."
      confirmDelete: "Spustí sa výzva na potvrdenie vymazania súboru."
    },
    image: {
      // "The \"Auto\" option automatically determines the suitable mode for display - Image, Video, or YouTube - based on the source URL provided."
      contentMode: "Možnosť \"Auto\" automaticky určuje vhodný režim zobrazenia - obrázok, video alebo YouTube - na základe poskytnutej zdrojovej adresy URL."
    },
    imagepicker: {
      // [Auto-translated] "Overrides the minimum and maximum height values."
      imageHeight: "Prepíše hodnoty minimálnej a maximálnej výšky.",
      // [Auto-translated] "Overrides the minimum and maximum width values."
      imageWidth: "Prepíše hodnoty minimálnej a maximálnej šírky.",
      // [Auto-translated] "\"Value\" serves as an item ID used in conditional rules; \"Text\" is displayed to respondents."
      choices: "\"Hodnota\" slúži ako ID položky používané v podmienených pravidlách; Respondentom sa zobrazí \"Text\".",
      // "Choose between \"Image\" and \"Video\" to set the content mode of the media selector. If \"Image\" is selected, ensure that all options provided are image files in the following formats: JPEG, GIF, PNG, APNG, SVG, BMP, ICO. Similarly, if \"Video\" is selected, ensure that all options are direct links to video files in the following formats: MP4, MOV, WMV, FLV, AVI, MKV. Please note that YouTube links are not supported for video options."
      contentMode: "Vyberte si medzi \"Obrázok\" a \"Video\" a nastavte režim obsahu výberu médií. Ak je vybratá možnosť \"Obrázok\", uistite sa, že všetky poskytnuté možnosti sú obrazové súbory v nasledujúcich formátoch: JPEG, GIF, PNG, APNG, SVG, BMP, ICO. Podobne, ak je vybratá možnosť \"Video\", uistite sa, že všetky možnosti sú priamymi odkazmi na video súbory v nasledujúcich formátoch: MP4, MOV, WMV, FLV, AVI, MKV. Upozorňujeme, že možnosti videí nie sú podporované odkazmi na YouTube."
    },
    comment: {
      // [Auto-translated] "Sets the number of displayed lines in the input field. If the input takes up more lines, the scroll bar will appear."
      rows: "Nastaví počet zobrazených riadkov vo vstupnom poli. Ak vstup zaberie viac riadkov, zobrazí sa posúvač."
    },
    // survey templates
    survey: {
      // "Select if you want to prevent respondents from filling out your survey."
      readOnly: "Vyberte, či chcete respondentom zabrániť vo vypĺňaní prieskumu.",
      // [Auto-translated] "Specifies how read-only questions appear, including on the preview page. \"Read-Only\" (default) displays questions with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements."
      readOnlyMode: "Špecifikuje, ako sa otázky len na čítanie zobrazujú, vrátane na stránke náhľadu. \"Iba na čítanie\" (predvolené) zobrazuje otázky s ich bežnými ovládacími prvkami, ale je deaktivované na úpravy. \"Zobrazenie\" zobrazuje odpovede ako text alebo iné neinteraktívne prvky.",
      // "Sets the location of the progress bar. The \"Auto\" value displays the progress bar above or below the survey header."
      progressBarLocation: "Nastaví umiestnenie indikátora priebehu. Hodnota \"Auto\" zobrazuje indikátor priebehu nad alebo pod hlavičkou prieskumu."
    },
    filter: {
      // [Auto-translated] "Select a Multi-Select Matrix or Dynamic Matrix to filter its rows, or a Dynamic Panel to filter its entries."
      targetQuestion: "Vyberte Multi-Select Matrix alebo Dynamickú maticu na filtrovanie riadkov, alebo Dynamický panel na filtrovanie položiek.",
      // [Auto-translated] "When you select a question under **Question to filter**, Survey Creator adds its visible matrix columns or panel questions as filter fields. Remove fields to exclude them from filtering and search. You can also add fields based on hidden columns or questions."
      fields: "Keď vyberiete otázku pod **Otázka na filtrovanie**, Survey Creator pridá jeho viditeľné maticové stĺpce alebo panelové otázky ako filtračné polia. Odstráňte polia, aby ste ich vylúčili z filtrovania a vyhľadávania. Môžete tiež pridať polia na základe skrytých stĺpcov alebo otázok.",
      // [Auto-translated] "The preset applied when the survey starts."
      defaultPreset: "Prednastavenie aplikované na začiatku prieskumu.",
      // [Auto-translated] "The search bar looks for matches in the selected fields. Leave empty to search in all available fields."
      searchFields: "Vyhľadávací panel hľadá zhody vo vybraných poliach. Nechajte prázdne, aby ste mohli vyhľadávať vo všetkých dostupných poliach."
    },
    filterpreset: {
      // [Auto-translated] "Use field names in curly brackets, for example: {price} < 20 and {category} anyof ['Beverages']."
      expression: "Použite názvy polí v zložitých zátvorkách, napríklad: {price} < 20 a {category} ktorýkoľvek z ['Nápoje']."
    },
    filterfield: {
      // [Auto-translated] "Select the operators users can apply when filtering by this field. Leave empty to offer all operators supported by the field type."
      operators: "Vyberte operátory, ktoré môžu používatelia použiť pri filtrovaní podľa tohto poľa. Ponechajte prázdne, aby sa ponúkli všetci operátori podporovaní typom poľa."
    },
    matrixdropdowncolumn: {
      // "A column ID that is not visible to respondents."
      name: "ID stĺpca, ktoré respondenti nevidia.",
      // "When enabled for a column, a respondent is required to provide a unique response for each question within this column."
      isUnique: "Ak je pre stĺpec povolené, respondent je povinný poskytnúť jedinečnú odpoveď na každú otázku v tomto stĺpci.",
      // "Sets the number of displayed lines in the input field. If the input takes up more lines, the scroll bar will appear."
      rows: "Nastaví počet zobrazených riadkov vo vstupnom poli. Ak vstup zaberá viac riadkov, zobrazí sa posúvač.",
      // "Use the magic wand icon to set a conditional rule that determines column visibility."
      visibleIf: "Pomocou ikony čarovného prútika nastavte podmienené pravidlo, ktoré určuje viditeľnosť stĺpca.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the column."
      enableIf: "Pomocou ikony čarovnej paličky nastavte podmienené pravidlo, ktoré vypne režim iba na čítanie pre stĺpec.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "Pomocou ikony čarovného prútika nastavte podmienené pravidlo, ktoré zabráni odoslaniu prieskumu, pokiaľ aspoň jedna vnorená otázka nemá odpoveď.",
      // "When selected, creates an individual column for each choice option."
      showInMultipleColumns: "Ak je táto voľba vybratá, vytvorí samostatný stĺpec pre každú možnosť výberu.",
      // [Auto-translated] "Arranges choice options in a multi-column layout. When set to 0, the options are displayed in a single line. When set to -1, the actual value is inherited from the \"Nested column count\" property of the parent matrix."
      colCount: "Usporiada možnosti výberu vo viacstĺpcovom rozložení. Ak je nastavená hodnota 0, možnosti sa zobrazia v jednom riadku. Ak je nastavená na -1, skutočná hodnota sa zdedí z vlastnosti \"Počet vnorených stĺpcov\" nadradenej matice.",
      // [Auto-translated] "Specifies how cells in this column appear when they are read-only. \"Read-Only\" displays the cells with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the matrix or survey (\"Read-Only\" by default)."
      readOnlyMode: "Špecifikuje, ako sa bunky v tomto stĺpci zobrazujú, keď sú len na čítanie. \"Iba na čítanie\" zobrazuje bunky s ich bežnými ovládacími prvkami, ale je deaktivované na úpravy. \"Zobrazenie\" zobrazuje odpovede ako text alebo iné neinteraktívne prvky. \"Dedičné\" používa režim nastavený pre maticu alebo prieskum (\"Iba na čítanie\" v predvolenom nastavení)."
    },
    slider: {
      // "The lowest number that users can select."
      min: "Najnižšie číslo, ktoré môžu používatelia vybrať.",
      // "The highest number that users can select."
      max: "Najvyššie číslo, ktoré môžu používatelia vybrať.",
      // "The interval between selectable scale values. For example, a step of 5 will allow users to select 0, 5, 10, etc."
      step: "Interval medzi voliteľnými hodnotami stupnice. Napríklad krok 5 umožní používateľom vybrať 0, 5, 10 atď.",
      // "The minimum distance between the slider thumbs a user can set."
      minRangeLength: "Minimálna vzdialenosť medzi posuvnými palcami, ktorú môže používateľ nastaviť.",
      // "The maximum distance between the slider thumbs a user can set."
      maxRangeLength: "Maximálna vzdialenosť medzi palcami posúvača, ktorú môže používateľ nastaviť.",
      // "Specifies how many scale labels to generate. A value of -1 means the number is calculated automatically based on the Min value and Max value."
      labelCount: "Určuje, koľko označení mierky sa má vygenerovať. Hodnota -1 znamená, že číslo sa vypočíta automaticky na základe hodnoty Min a Max. hodnoty.",
      // "Use `{0}` as a placeholder for the actual value."
      labelFormat: "Použite \"{0}\" ako zástupný symbol pre skutočnú hodnotu.",
      // "Allows you to define custom labels at specific values and optionally assign corresponding text to them (e.g., 0 = \"Poor\", 100 = \"Excellent\")."
      customLabels: "Umožňuje definovať vlastné štítky pri konkrétnych hodnotách a voliteľne im priradiť zodpovedajúci text (napr. 0 = \"Slabý\", 100 = \"Vynikajúci\").",
      // "Use `{0}` as a placeholder for the actual value."
      tooltipFormat: "Použite \"{0}\" ako zástupný symbol pre skutočnú hodnotu.",
      // "Allows users to move one thumb past the other."
      allowSwap: "Umožňuje používateľom pohybovať jedným palcom za druhým.",
      // [Auto-translated] "Displays a button that clears the selected slider value and sets it to undefined."
      allowClear: "Zobrazí tlačidlo, ktoré vymaže vybratú hodnotu jazdca a nastaví ju na nedefinované.",
      // "Defines the slider's minimum value dynamically using an expression. Supports basic calculations (e.g, `{q1_id} + {q2_id}`), Boolean logic (e.g., `{age} > 60`), and functions like `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, and more."
      minValueExpression: "Definuje minimálnu hodnotu jazdca dynamicky pomocou výrazu. Podporuje základné výpočty (napr. '{q1_id} + {q2_id}'), booleovskú logiku (napr. '{age} > 60') a funkcie ako 'iif()', 'today()', 'age()', 'min()', 'max()', 'avg()' a ďalšie.",
      // "Defines the slider's maximum value dynamically using an expression. Supports basic calculations (e.g, `{q1_id} + {q2_id}`), Boolean logic (e.g., `{age} > 60`), and functions like `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, and more."
      maxValueExpression: "Dynamicky definuje maximálnu hodnotu jazdca pomocou výrazu. Podporuje základné výpočty (napr. '{q1_id} + {q2_id}'), booleovskú logiku (napr. '{age} > 60') a funkcie ako 'iif()', 'today()', 'age()', 'min()', 'max()', 'avg()' a ďalšie."
    },
    // [Auto-translated] "Makes this choice exclusive. When selected by a user, it will automatically deselect all other options in the question."
    isExclusive: "Vďaka tomu je táto voľba exkluzívna. Keď používateľ vyberie, automaticky zruší výber všetkých ostatných možností v otázke.",
    matrixcolumn: {
      // [Auto-translated] "Makes checkboxes in this column exclusive. When selected by a user, they will automatically deselect all other checkboxes in the same row."
      isExclusive: "Začiarkavacie políčka v tomto stĺpci sú exkluzívne. Keď používateľ vyberie, automaticky zruší začiarknutie všetkých ostatných políčok v rovnakom riadku."
    },
    // [Auto-translated] "Select if uppercase and lowercase letters in the regular expression must be treated as equivalent."
    caseInsensitive: "Vyberte, či sa veľké a malé písmená v regulárnom výraze musia považovať za ekvivalentné.",
    // "Choose from: \"Static\" - sets a fixed width; \"Responsive\" - makes the survey occupy the full width of the screen; \"Auto\" - applies either of the two depending on the question types used."
    widthMode: "Vyberte si z: \"Statický\" - nastavuje pevnú šírku; \"Responzívny\" - spôsobuje, že prieskum zaberá celú šírku obrazovky; \"Auto\" - použije ktorýkoľvek z týchto dvoch v závislosti od použitých typov otázok.",
    // [Auto-translated] "Assign a unique cookie value for your survey. The cookie will be set in a respondent's browser upon survey completion to prevent repetitive survey submissions."
    cookieName: "Priraďte svojmu prieskumu jedinečnú hodnotu súboru cookie. Súbor cookie sa po dokončení prieskumu nastaví v prehliadači respondenta, aby sa zabránilo opakovanému odosielaniu prieskumov.",
    // [Auto-translated] "Paste an image link (no size limits) or click the folder icon to browse a file from your computer (up to 64KB)."
    logo: "Prilepte odkaz na obrázok (bez obmedzenia veľkosti) alebo kliknite na ikonu priečinka a prehľadávajte súbor z počítača (až 64 kB).",
    // [Auto-translated] "Sets a logo width in CSS units (px, %, in, pt, etc.)."
    logoWidth: "Nastavuje šírku loga v jednotkách CSS (px, %, in, pt atď.).",
    // [Auto-translated] "Sets a logo height in CSS units (px, %, in, pt, etc.)."
    logoHeight: "Nastavuje výšku loga v jednotkách CSS (px, %, in, pt atď.).",
    // "Choose from: \"None\" - image maintains its original size; \"Contain\" - image is resized to fit while maintaining its aspect ratio; \"Cover\" - image fills the entire box while maintaining its aspect ratio; \"Fill\" - image is stretched to fill the box without maintaining its aspect ratio."
    logoFit: "Vyberte si z: \"Žiadne\" - obrázok si zachováva svoju pôvodnú veľkosť; \"Obsahovať\" - veľkosť obrázka sa zmení tak, aby sa zmestil pri zachovaní pomeru strán; \"Obal\" - obrázok vyplní celé pole pri zachovaní pomeru strán; \"Vyplniť\" - obrázok je natiahnutý tak, aby vyplnil pole bez zachovania pomeru strán.",
    // [Auto-translated] "Select if you want the survey to auto-advance to the next page once a respondent has answered all questions on the current page. This feature won't apply if the last question on the page is open-ended or allows multiple answers."
    autoAdvanceEnabled: "Vyberte, či chcete, aby sa prieskum automaticky posunul na ďalšiu stránku, keď respondent odpovie na všetky otázky na aktuálnej stránke. Táto funkcia sa nepoužije, ak je posledná otázka na stránke otvorená alebo umožňuje viacero odpovedí.",
    // [Auto-translated] "Select if you want the survey to complete automatically after a respondent answers all questions."
    autoAdvanceAllowComplete: "Vyberte, či chcete, aby sa prieskum dokončil automaticky po tom, čo respondent odpovie na všetky otázky.",
    // [Auto-translated] "Sets the visibility of navigation buttons on a page."
    showNavigationButtons: "Nastaví viditeľnosť navigačných tlačidiel na stránke.",
    // [Auto-translated] "Sets the location of navigation buttons on a page."
    navigationButtonsLocation: "Nastaví umiestnenie navigačných tlačidiel na stránke.",
    // [Auto-translated] "Enable the preview page with all or answered questions only."
    showPreviewBeforeComplete: "Povoľte stránku ukážky so všetkými alebo iba zodpovedanými otázkami.",
    // [Auto-translated] "Adds the preview page as the last step to the table of contents and to the progress bar of the \"Completed pages\" type."
    showPreviewInNavigation: "Pridá náhľadovú stránku ako posledný krok do obsahu a do ukazovateľa priebehu typu \"Dokončené stránky\".",
    // "Applies to all questions within the survey. This setting can be overridden by title alignment rules at lower levels: panel, page, or question. A lower-level setting will override those on a higher level."
    questionTitleLocation: "Vzťahuje sa na všetky otázky v rámci prieskumu. Toto nastavenie je možné prepísať pravidlami zarovnania názvov na nižších úrovniach: panel, stránka alebo otázka. Nastavenie nižšej úrovne prepíše nastavenia na vyššej úrovni.",
    // [Auto-translated] "A symbol or a sequence of symbols indicating that an answer is required."
    requiredMark: "Symbol alebo postupnosť symbolov označujúcich, že sa vyžaduje odpoveď.",
    // [Auto-translated] "Enter a number or letter with which you want to start numbering."
    questionStartIndex: "Zadajte číslo alebo písmeno, ktorým chcete začať číslovanie.",
    // "Sets the location of an error message in relation to the question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box."
    questionErrorLocation: "Nastaví umiestnenie chybového hlásenia vo vzťahu k otázke s neplatným zadaním. Vyberte si medzi: \"Hore\" - v hornej časti poľa otázok sa umiestni chybový text; \"Dole\" - v dolnej časti poľa otázok je umiestnený chybový text.",
    // [Auto-translated] "Select if you want the first input field on each page ready for text entry."
    autoFocusFirstQuestion: "Vyberte, či chcete prvé vstupné pole na každej strane pripraviť na zadávanie textu.",
    // [Auto-translated] "Displays letters (A, B, C, ...) next to choices in Radio Button Group, Checkboxes, and Image Picker questions. Respondents can select choices by pressing the corresponding letter keys. You can override this setting for individual questions."
    choiceShortcutsEnabled: "Zobrazuje písmená (A, B, C, ...) vedľa možností v otázkach Skupina rádiových tlačidiel, Zaškrtávacie políčka a Výber obrázkov. Respondenti si môžu vybrať možnosti stlačením príslušných písmenových klávesov. Toto nastavenie môžete prepísať pre jednotlivé otázky.",
    checkboxbase: {
      // [Auto-translated] "Displays letters (A, B, C, ...) next to choices and lets respondents select them by pressing the corresponding letter keys. The \"Inherit\" option uses the survey-level setting."
      choiceShortcutsEnabled: "Zobrazuje písmená (A, B, C, ...) vedľa možností a umožňuje respondentom vybrať ich stlačením príslušných písmenových klávesov. Možnosť \"Dedičiť\" používa nastavenie na úrovni prieskumu."
    },
    // [Auto-translated] "Displays hints for available keyboard actions below questions. You can override this setting for individual questions."
    showKeyboardHints: "Zobrazuje tipy na dostupné klávesové akcie pod otázkami. Toto nastavenie môžete prepísať pre jednotlivé otázky.",
    // "Keeps the original order of questions or randomizes them. The effect of this setting is only visible in the Preview tab."
    questionOrder: "Zachová pôvodné poradie otázok alebo ich náhodne vyberie. Efekt tohto nastavenia je viditeľný iba na karte Ukážka.",
    // [Auto-translated] "For text entry questions only."
    maxTextLength: "Len pre otázky týkajúce sa zadávania textu.",
    // [Auto-translated] "For question comments only."
    maxCommentLength: "Len pre komentáre k otázkam.",
    // [Auto-translated] "Sets the number of displayed lines in text areas for question comments. If the input takes up more lines, the scroll bar appears."
    commentAreaRows: "Nastaví počet zobrazených riadkov v textových oblastiach pre komentáre k otázkam. Ak vstup zaberie viac riadkov, zobrazí sa posúvač.",
    // [Auto-translated] "Select if you want question comments and Long Text questions to auto-grow in height based on the entered text length."
    autoGrowComment: "Vyberte, či chcete, aby komentáre otázok a otázky s dlhým textom automaticky narástli na výšku na základe zadanej dĺžky textu.",
    // [Auto-translated] "For question comments and Long Text questions only."
    allowResizeComment: "Iba pre komentáre k otázkam a otázky s dlhým textom.",
    // [Auto-translated] "Custom variables serve as intermediate or auxiliary variables used in form calculations. They take respondent inputs as source values. Each custom variable has a unique name and an expression it's based on."
    calculatedValues: "Vlastné premenné slúžia ako medziľahlé alebo pomocné premenné používané vo výpočtoch formulárov. Vstupy respondentov berú ako zdrojové hodnoty. Každá vlastná premenná má jedinečný názov a výraz, na ktorom je založená.",
    // [Auto-translated] "Select if you wish the calculated value of the expression to be saved along with survey results."
    includeIntoResult: "Vyberte, či chcete, aby sa vypočítaná hodnota výrazu uložila spolu s výsledkami prieskumu.",
    // [Auto-translated] "When selected, the value stays empty until the respondent completes the survey. Leave this setting off if the value needs to update as answers change, or if a condition, trigger, or other expression uses it during the survey."
    calculateOnComplete: "Keď je vybraná, hodnota zostáva prázdna, kým respondent prieskum nedokončí. Toto nastavenie nechajte vypnuté, ak je potrebné hodnotu aktualizovať podľa zmien odpovedí, alebo ak ju počas prieskumu používa podmienka, spúšťač či iný výraz.",
    // "A trigger is an event or condition that is based on an expression. Once the expression is evaluated to \"true\", a trigger sets off an action. Such an action can optionally have a target question it affects."
    triggers: "Spúšťač je udalosť alebo podmienka, ktorá je založená na výraze. Keď je výraz vyhodnotený ako \"true\", spúšťač spustí akciu. Takáto akcia môže mať voliteľne cieľovú otázku, ktorú ovplyvňuje.",
    // [Auto-translated] "Choose whether or not to clear values for questions hidden by conditional logic and when to do it."
    clearInvisibleValues: "Vyberte, či chcete vymazať hodnoty pre otázky skryté podmienenou logikou a kedy to urobiť.",
    // "Choose from: \"On lost focus\" - the value is updated when the input field loses focus; \"While typing\" - the value is updated in real-time, as users are typing."
    textUpdateMode: "Vyberte si z: \"Pri strate zaostrenia\" - hodnota sa aktualizuje, keď vstupné pole stratí zaostrenie; \"Počas písania\" - hodnota sa aktualizuje v reálnom čase, keď používatelia píšu.",
    // [Auto-translated] "The left value serves as a column ID used in conditional rules, the right value is displayed to respondents."
    columns: "Ľavá hodnota slúži ako ID stĺpca používaného v podmienených pravidlách, pravá hodnota sa zobrazuje respondentom.",
    // "The left value serves as a row ID used in conditional rules, the right value is displayed to respondents."
    rows: "Ľavá hodnota slúži ako ID riadka používaného v podmienených pravidlách, pravá hodnota sa zobrazuje respondentom.",
    // [Auto-translated] "Accepts CSS values (px, %, in, pt, etc.)."
    columnMinWidth: "Akceptuje hodnoty CSS (px, %, in, pt atď.).",
    // [Auto-translated] "Accepts CSS values (px, %, in, pt, etc.)."
    rowTitleWidth: "Akceptuje hodnoty CSS (px, %, in, pt atď.).",
    // [Auto-translated] "Visible only if at least one column displays total values set with \"Aggregation method\" or \"Total value expression\"."
    totalText: "Viditeľné iba vtedy, ak aspoň v jednom stĺpci sa zobrazujú celkové hodnoty nastavené pomocou \"Metóda agregácie\" alebo \"Výraz celkovej hodnoty\".",
    // "Sets the location of an error message in relation to a cell with invalid input. The \"Inherit\" option applies the setting from the \"Error message alignment\" property."
    cellErrorLocation: "Nastaví umiestnenie chybového hlásenia vo vzťahu k bunke s neplatným vstupom. Možnosť Zdediť použije nastavenie z vlastnosti Zarovnanie chybového hlásenia.",
    // "Sets the location of error messages for questions nested in detail sections. The \"Inherit\" option applies the setting from the \"Error message alignment\" property."
    detailErrorLocation: "Nastaví umiestnenie chybových hlásení pre otázky vnorené do podrobných sekcií. Možnosť \"Zdediť\" použije nastavenie z vlastnosti \"Zarovnanie chybového hlásenia\".",
    // "When the \"Prevent duplicate responses\" property is enabled, a respondent attempting to submit a duplicate entry will receive the following error message."
    keyDuplicationError: "Keď je povolená vlastnosť Zabrániť duplicitným odpovediam, respondentovi, ktorý sa pokúša odoslať duplicitný záznam, sa zobrazí nasledujúce chybové hlásenie.",
    matrixdropdown: {
      // [Auto-translated] "When the \"Prevent duplicate responses\" property is enabled for a matrix column, a respondent attempting to submit a duplicate entry will receive the following error message."
      keyDuplicationError: "Keď je pre stĺpec matice povolená vlastnosť Zabrániť duplicitným odpovediam, respondent, ktorý sa pokúša odoslať duplicitný záznam, dostane nasledujúce chybové hlásenie."
    },
    // "Allows you to calculate total values based on an expression. The expression can include basic calculations (`{q1_id} + {q2_id}`), Boolean expressions (`{age} > 60`) and functions ('iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc.)."
    totalExpression: "Umožňuje vypočítať celkové hodnoty na základe výrazu. Výraz môže obsahovať základné výpočty (\"{q1_id} + {q2_id}\"), boolovské výrazy (\"{age} > 60') a funkcie (\"iif()\", \"today()\", \"age()\", \"min()\", \"max()\", \"avg()\" atď.).",
    // "Reference a column ID to require a user to provide a unique response for each question within the specified column."
    keyName: "Ak zadaný stĺpec obsahuje rovnaké hodnoty, prieskum vyhodí chybu \"Nejedinečná hodnota kľúča\".",
    // "Type a subtitle."
    description: "Zadajte podnadpis.",
    // [Auto-translated] "Choose a language to begin creating your survey. To add a translation, switch to a new language and translate the original text here or in the Translations tab."
    locale: "Vyberte jazyk a začnite vytvárať prieskum. Ak chcete pridať preklad, prepnite na nový jazyk a preložte pôvodný text tu alebo na karte Preklady.",
    // "Sets the location of a detail section in relation to a row. Choose from: \"None\" - no detail section is added; \"Under the row\" - a detail section is placed under each row of the matrix; \"Under the row, display one detail section only\" - a detail section is displayed under a single row only, the remaining sections are collapsed."
    detailPanelMode: "Nastaví umiestnenie sekcie podrobností vo vzťahu k riadku. Vyberte si z: \"Žiadne\" - nie je pridané žiadne rozšírenie; \"Pod riadkom\" - pod každým riadkom matice je umiestnené rozšírenie riadku; \"Pod riadkom zobraziť iba rozšírenie jedného riadka\" - rozšírenie sa zobrazí iba pod jedným riadkom, zvyšné rozšírenia riadkov sa zbalia.",
    // "Choose from: \"None\" - image maintains its original size; \"Contain\" - image is resized to fit while maintaining its aspect ratio; \"Cover\" - image fills the entire box while maintaining its aspect ratio; \"Fill\" - image is stretched to fill the box without maintaining its aspect ratio."
    imageFit: "Vyberte si z: \"Žiadne\" - obrázok si zachováva svoju pôvodnú veľkosť; \"Obsahovať\" - veľkosť obrázka sa zmení tak, aby sa zmestil pri zachovaní pomeru strán; \"Obal\" - obrázok vyplní celé pole pri zachovaní pomeru strán; \"Vyplniť\" - obrázok je natiahnutý tak, aby vyplnil pole bez zachovania pomeru strán.",
    // "The \"Inherit\" option applies a survey-level setting (\"Disabled\" by default)."
    autoGrow: "Postupne zvyšuje výšku vstupného poľa pri zadávaní údajov. Prepíše nastavenie Výška vstupného poľa (v riadkoch).",
    // [Auto-translated] "The \"Inherit\" option applies a survey-level setting (\"Enabled\" by default)."
    allowResize: "Možnosť \"Zdediť\" použije nastavenie na úrovni prieskumu (\"predvolene povolené\").",
    // [Auto-translated] "A time interval in seconds after which the survey auto-advances to the \"Thank You\" page. When set to 0, counts the time spent on the survey."
    timeLimit: "Časový interval v sekundách, po ktorom prieskum automaticky prejde na stránku \"Ďakujem\". Ak je nastavená na hodnotu 0, počíta čas strávený v prieskume.",
    // [Auto-translated] "A time interval in seconds after which the survey auto-advances to the next page. Hides the \"Previous\" navigation button. When set to 0, counts the time spent on the current page."
    timeLimitPerPage: "Časový interval v sekundách, po ktorom prieskum automaticky prejde na ďalšiu stranu. Skryje navigačné tlačidlo \"Predchádzajúce\". Ak je nastavená hodnota 0, počíta čas strávený na aktuálnej stránke.",
    // [Auto-translated] "Enable this option to trigger validation when a user focuses on an empty input field and then leaves it without making any changes."
    validateVisitedEmptyFields: "Povoľte túto možnosť, ak chcete spustiť overenie, keď sa používateľ zameria na prázdne vstupné pole a potom ho opustí bez vykonania akýchkoľvek zmien.",
    page: {
      // "A page ID that is not visible to respondents."
      name: "Identifikátor stránky, ktorý nie je viditeľný pre respondentov.",
      // "Type a page subtitle."
      description: "Zadajte podnadpis strany.",
      // "A caption displayed on a navigation button in the progress bar or table of contents (TOC). If you leave this field empty, the navigation button will use the page title or page name. To enable the progress bar or TOC, go to \"Survey\" → \"Navigation\"."
      navigationTitle: "Titulok zobrazený na navigačnom tlačidle na indikátore priebehu alebo obsahu. Ak toto pole necháte prázdne, navigačné tlačidlo použije názov stránky alebo názov stránky. Ak chcete povoliť indikátor priebehu alebo obsah, prejdite na \"Prieskum\" → \"Navigácia\".",
      // "A time interval in seconds after which the survey auto-advances to the next page. Hides the \"Previous\" navigation button. When set to 0, counts the time spent on the current page."
      timeLimit: "Časový interval v sekundách, po ktorom prieskum automaticky prejde na ďalšiu stránku.",
      // "Use the magic wand icon to set a conditional rule that determines page visibility."
      visibleIf: "Pomocou ikony čarovnej paličky nastavte podmienené pravidlo, ktoré určuje viditeľnosť stránky.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the page."
      enableIf: "Pomocou ikony čarovného prútika nastavte podmienené pravidlo, ktoré vypne režim iba na čítanie pre stránku.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "Pomocou ikony čarovného prútika nastavte podmienené pravidlo, ktoré zabráni odoslaniu prieskumu, pokiaľ aspoň jedna vnorená otázka nemá odpoveď.",
      // "Applies to all questions within this page. When set to \"Hidden\", it also hides question descriptions. If you want to override this setting, define title alignment rules for individual questions or panels. The \"Inherit\" option applies the survey-level setting (\"Top\" by default)."
      questionTitleLocation: "Vzťahuje sa na všetky otázky na tejto stránke. Ak chcete toto nastavenie prepísať, definujte pravidlá zarovnania názvu pre jednotlivé otázky alebo panely. Možnosť \"Zdediť\" použije nastavenie na úrovni prieskumu (\"Predvolene hore\").",
      // [Auto-translated] "Sets consistent width for question titles when they are aligned to the left of their question boxes. Accepts CSS values (px, %, in, pt, etc.)."
      questionTitleWidth: "Nastavuje konzistentnú šírku názvov otázok, keď sú zarovnané naľavo od polí otázok. Akceptuje hodnoty CSS (px, %, in, pt atď.).",
      // "Sets the location of an error message in relation to the question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box. The \"Inherit\" option applies the survey-level setting (\"Top\" by default)."
      questionErrorLocation: "Nastaví umiestnenie chybového hlásenia vo vzťahu k otázke s neplatným zadaním. Vyberte si medzi: \"Hore\" - v hornej časti poľa otázok sa umiestni chybový text; \"Dole\" - v dolnej časti poľa otázok je umiestnený chybový text. Možnosť \"Zdediť\" použije nastavenie na úrovni prieskumu (\"Predvolene hore\").",
      // "Keeps the original order of questions or randomizes them. The \"Inherit\" option applies the survey-level setting (\"Original\" by default). The effect of this setting is only visible in the Preview tab."
      questionOrder: "Zachová pôvodné poradie otázok alebo ich náhodne vyberie. Možnosť \"Zdediť\" použije nastavenie na úrovni prieskumu (\"Originál\" v predvolenom nastavení). Efekt tohto nastavenia je viditeľný iba na karte Ukážka.",
      // "Sets the visibility of navigation buttons on the page. The \"Inherit\" option applies the survey-level setting, which defaults to \"Visible\"."
      showNavigationButtons: "Nastavuje viditeľnosť navigačných tlačidiel na stránke. Možnosť Zdediť použije nastavenie na úrovni prieskumu, ktoré je predvolene nastavené na \"Viditeľné\".",
      // [Auto-translated] "This table lets you configure each grid column on the page. It automatically sets the width percentage for each column based on the maximum number of elements in a row. To customize the grid layout, manually adjust these values and define the title width for all questions in each column."
      gridLayoutColumns: "Táto tabuľka umožňuje nakonfigurovať každý stĺpec mriežky na strane. Automaticky nastaví percentuálnu šírku pre každý stĺpec na základe maximálneho počtu prvkov v riadku. Ak chcete prispôsobiť rozloženie mriežky, manuálne upravte tieto hodnoty a definujte šírku názvu pre všetky otázky v každom stĺpci.",
      // [Auto-translated] "Specifies how questions on this page appear when they are read-only. \"Read-Only\" displays the questions with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the survey (\"Read-Only\" by default)."
      readOnlyMode: "Špecifikuje, ako sa otázky na tejto stránke zobrazujú, keď sú len na čítanie. \"Len na čítanie\" zobrazuje otázky s ich bežnými ovládacími prvkami, ale je deaktivované na úpravy. \"Zobrazenie\" zobrazuje odpovede ako text alebo iné neinteraktívne prvky. \"Dedičné\" používa režim nastavený pre prieskum (\"Iba na čítanie\" v predvolenom nastavení)."
    },
    // [Auto-translated] "Sets the location of a timer on a page."
    timerLocation: "Nastaví umiestnenie časovača na strane.",
    // "Choose from: \"Locked\" - users cannot expand or collapse entries; \"Collapse all\" - all entries start in a collapsed state; \"Expand all\" - all entries start in an expanded state; \"First expanded\" - only the first entry is initially expanded. Applies if \"Entry display mode\" is set to \"List\" and the \"Entry title pattern\" property is specified."
    panelsState: "Vyberte si z: \"Zamknuté\" - používatelia nemôžu rozširovať ani zbaliť panely; \"Zbaliť všetko\" - všetky panely začínajú v zbalenom stave; \"Rozbaliť všetko\" - všetky panely začínajú v rozšírenom stave; \"Prvý rozšírený\" - pôvodne sa rozšíril iba prvý panel.",
    // [Auto-translated] "Enter a shared property name within the array of objects that contains the image or video file URLs you want to display in the choice list."
    imageLinkName: "Zadajte zdieľaný názov vlastnosti do poľa objektov obsahujúceho URL adresy obrázkov alebo videosúborov, ktoré chcete zobraziť v zozname výberu.",
    // "The left value serves as an item ID used in conditional rules, the right value is displayed to respondents."
    choices: "Ľavá hodnota slúži ako ID položky používané v podmienených pravidlách, pravá hodnota sa zobrazuje respondentom.",
    // [Auto-translated] "Type a user-friendly title to display."
    title: "Zadajte používateľsky prívetivý názov, ktorý chcete zobraziť.",
    // [Auto-translated] "Ensures that users won't complete the survey until files are uploaded."
    waitForUpload: "Zabezpečuje, že používatelia prieskum nevyplnia, kým sa nenahrajú súbory.",
    // [Auto-translated] "Accepts CSS values (px, %, in, pt, etc.)."
    minWidth: "Akceptuje hodnoty CSS (px, %, in, pt atď.).",
    // [Auto-translated] "Accepts CSS values (px, %, in, pt, etc.)."
    maxWidth: "Akceptuje hodnoty CSS (px, %, in, pt atď.).",
    // "Accepts CSS values (px, %, in, pt, etc.)."
    width: "Akceptuje hodnoty CSS (px, %, in, pt atď.).",
    // [Auto-translated] "A join identifier is a custom key that you can assign to several questions to link them together and sync their values. These values will be merged into a single array or object and stored in survey results using the key as the property name."
    valueName: "Identifikátor spojenia je vlastný kľúč, ktorý môžete priradiť niekoľkým otázkam, aby ste ich prepojili a synchronizovali ich hodnoty. Tieto hodnoty sa zlúčia do jedného poľa alebo objektu a uložia sa do výsledkov prieskumu pomocou kľúča ako názvu vlastnosti.",
    // [Auto-translated] "A value displayed in HTML questions and in the dynamic titles and descriptions of survey elements when the question value is empty."
    defaultDisplayValue: "Hodnota zobrazená v otázkach HTML a v dynamických názvoch a popisoch prvkov prieskumu, keď je hodnota otázky prázdna.",
    // [Auto-translated] "In single- and multiple-selection question types, each choice option has an ID and display value. When selected, this setting shows a display value instead of an ID value in HTML questions and dynamic titles and descriptions of survey elements."
    useDisplayValuesInDynamicTexts: "V prípade otázok s jedným a viacerými výbermi má každá možnosť výberu identifikátor a zobrazenú hodnotu. Ak je táto voľba vybratá, toto nastavenie zobrazuje zobrazenú hodnotu namiesto hodnoty ID v otázkach HTML a dynamických názvoch a popisoch prvkov prieskumu.",
    // "Choose whether or not to clear question values hidden by conditional logic and when to do it. The \"Inherit\" option applies the survey-level setting (\"Upon survey completion\" by default)."
    clearIfInvisible: "Vyberte, či chcete vymazať hodnoty otázok skryté podmienenou logikou a kedy to chcete urobiť. Možnosť \"Dediť\" použije nastavenie na úrovni prieskumu (\"Po dokončení prieskumu predvolene\").",
    // "Choose from: \"All\" - copies all choice options from the selected question; \"Selected\" - dynamically copies only selected choice options; \"Unselected\" - dynamically copies only unselected choice options. The \"None\" and \"Other\" options are copied by default if enabled in the source question."
    choicesFromQuestionMode: "Vyberte si z: \"Všetko\" - skopíruje všetky možnosti výberu z vybranej otázky; \"Vybraté\" - dynamicky kopíruje iba vybrané možnosti výberu; \"Nevybraté\" - dynamicky kopíruje iba nevybraté možnosti výberu. Možnosti \"Žiadne\" a \"Iné\" sa predvolene kopírujú, ak sú povolené v otázke zdroja.",
    // [Auto-translated] "In single- and multiple-selection question types, each choice option has an ID and display value. This setting specifies which matrix column or panel question should provide the IDs."
    choiceValuesFromQuestion: "V typoch otázok s jedným a viacerými výbermi má každá možnosť výberu ID a zobrazenú hodnotu. Toto nastavenie určuje, ktorý stĺpec matice alebo panelová otázka má poskytnúť ID.",
    // [Auto-translated] "In single- and multiple-selection question types, each choice option has an ID and display value. This setting specifies which matrix column or panel question should provide the display texts."
    choiceTextsFromQuestion: "V typoch otázok s jedným a viacerými výbermi má každá možnosť výberu ID a zobrazenú hodnotu. Toto nastavenie určuje, ktorý stĺpec matice alebo otázka panela by mala poskytovať zobrazované texty.",
    // [Auto-translated] "Select to let respondents add their own choices if the desired option isn't available in the dropdown. Custom choices will only be stored temporarily for the duration of the current browser session."
    allowCustomChoices: "Vyberte, ak chcete respondentom umožniť pridať vlastné možnosti, ak požadovaná možnosť nie je k dispozícii v rozbaľovacej ponuke. Vlastné voľby sa budú ukladať iba dočasne počas trvania aktuálnej relácie prehliadača.",
    // [Auto-translated] "When selected, users can include additional input in a separate comment box."
    showOtherItem: "Ak je táto voľba vybratá, používatelia môžu zahrnúť ďalšie vstupy do samostatného poľa komentára.",
    // "Displays each special choice option (\"None\", \"Other\", \"Select All\") on a new line, even when using a multiple-column layout."
    separateSpecialChoices: "Zobrazí každú možnosť špeciálnej voľby (\"Žiadne\", \"Iné\", \"Vybrať všetko\") na novom riadku, a to aj pri použití rozloženia s viacerými stĺpcami.",
    // [Auto-translated] "Specify the location within the service dataset where the target array of objects is located. Leave empty if the URL already points to the array."
    path: "Zadajte umiestnenie v množine údajov služby, kde sa nachádza cieľové pole objektov. Ak URL adresa už odkazuje na pole, nechajte prázdne.",
    choicesbyurl: {
      // "Enter a uniform property name within the array of objects whose value will be stored as a response in survey results."
      valueName: " "
    },
    // [Auto-translated] "Enter a uniform property name within the array of objects that contains the values you want to display in the choice list."
    titleName: "Zadajte jednotný názov vlastnosti do poľa objektov obsahujúceho hodnoty, ktoré chcete zobraziť v zozname možností.",
    // [Auto-translated] "Select to allow the service to return an empty response or array."
    allowEmptyResponse: "Túto voľbu vyberte, ak chcete, aby služba vrátila prázdnu odpoveď alebo pole.",
    // [Auto-translated] "Use the magic wand icon to set a conditional rule that determines the visibility of all choice options."
    choicesVisibleIf: "Pomocou ikony čarovného prútika nastavte podmienené pravidlo, ktoré určuje viditeľnosť všetkých možností výberu.",
    // [Auto-translated] "The left value serves as an item ID used in conditional rules, the right value is displayed to respondents."
    rateValues: "Ľavá hodnota slúži ako ID položky používané v podmienených pravidlách, pravá hodnota sa zobrazuje respondentom.",
    rating: {
      // "\"Auto\" selects between the \"Buttons\" and \"Dropdown\" modes based on the available width. When the width is insufficient to display buttons, the question displays a dropdown."
      displayMode: "\"Auto\" si vyberá medzi režimami \"Tlačidlá\" a \"Rozbaľovacia ponuka\" na základe dostupnej šírky. Ak šírka nie je dostatočná na zobrazenie tlačidiel, v otázke sa zobrazí rozbaľovací zoznam."
    },
    // [Auto-translated] "Allows you to connect questions that produce results in different formats. When such questions are linked together using a join identifier, this shared property stores selected question values."
    valuePropertyName: "Umožňuje prepojiť otázky, ktoré vytvárajú výsledky v rôznych formátoch. Keď sú takéto otázky prepojené pomocou identifikátora spojenia, v tomto zdieľanom vlastníctve sa uložia vybraté hodnoty otázok.",
    // [Auto-translated] "Select if you want to update the drop-down menu contents to match the search query that a user is typing in the input field."
    searchEnabled: "Vyberte, či chcete aktualizovať obsah rozbaľovacej ponuky tak, aby zodpovedal vyhľadávaciemu dotazu, ktorý používateľ zadáva do vstupného poľa.",
    // [Auto-translated] "A value to save in survey results when respondents give a positive answer."
    valueTrue: "Hodnota, ktorú treba uložiť do výsledkov prieskumu, keď respondenti poskytnú kladnú odpoveď.",
    // [Auto-translated] "A value to save in survey results when respondents give a negative answer."
    valueFalse: "Hodnota, ktorú je potrebné uložiť do výsledkov prieskumu, keď respondenti poskytnú zápornú odpoveď.",
    // [Auto-translated] "It's not recommended that you disable this option as it overrides the Preview image and makes it hard for a user to understand whether the files have been uploaded."
    showPreview: "Neodporúča sa vypnúť túto možnosť, pretože prepíše obrázok ukážky a používateľovi sťaží pochopenie, či boli súbory nahrané.",
    // [Auto-translated] "Adds a dropdown to each ranked choice to set its position without dragging."
    rankDropdownEnabled: "Pridáva rozbaľovací zoznam ku každej hodnotenej voľbe na nastavenie jej pozície bez ťahania.",
    // [Auto-translated] "Enable to rank only selected choices. Users will drag selected items from the choice list to order them within the ranking area."
    selectToRankEnabled: "Povoľte zoradiť iba vybrané možnosti. Používatelia presunú vybrané položky zo zoznamu možností a zoradia ich v oblasti poradia.",
    // [Auto-translated] "Enter a list of choices that will be suggested to the respondent during input."
    dataList: "Zadajte zoznam možností, ktoré budú respondentovi navrhnuté počas vstupu.",
    // [Auto-translated] "The setting only resizes the input fields and doesn't affect the width of the question box."
    inputSize: "Toto nastavenie zmení iba veľkosť vstupných polí a neovplyvní šírku poľa otázok.",
    // [Auto-translated] "Sets consistent width for all item labels. Accepts CSS values (px, %, in, pt, etc.)."
    itemTitleWidth: "Nastaví konzistentnú šírku pre všetky štítky položiek. Akceptuje hodnoty CSS (px, %, in, pt atď.).",
    // "Select how to align input value within the field. The default setting \"Auto\" aligns the input value to the right if currency or numeric masking is applied and to the left if not."
    inputTextAlignment: "Vyberte, ako chcete zarovnať vstupnú hodnotu v poli. Predvolené nastavenie \"Auto\" zarovná vstupnú hodnotu doprava, ak je použité maskovanie meny alebo čísel, a doľava, ak nie.",
    // [Auto-translated] "Serves as a substitute when the image cannot be displayed on a user's device and for accessibility purposes."
    altText: "Slúži ako náhrada, keď obrázok nie je možné zobraziť na zariadení používateľa a na účely prístupnosti.",
    // "Defines the color of the selected emoji when the Rating icon type is set to \"Smileys\". Choose between: \"Default\" - the selected emoji appears in default survey color; \"Scale\" - the selected emoji inherits color from the rating scale."
    rateColorMode: "Definuje farbu vybraných emodži, keď je typ ikony hodnotenia nastavený na \"Smajlíky\". Vyberte si medzi: \"Predvolené\" - vybrané emodži sa zobrazia v predvolenej farbe prieskumu; \"Mierka\" - vybrané emodži zdedí farbu z hodnotiacej stupnice.",
    expression: {
      // "An expression ID that is not visible to respondents."
      name: "ID výrazu, ktoré respondenti nevidia.",
      // "Type an expression subtitle."
      description: "Zadajte podnadpis výrazu.",
      // "An expression can include basic calculations (`{q1_id} + {q2_id}`), conditions (`{age} > 60`), and functions ('iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc.)."
      expression: "Výraz môže obsahovať základné výpočty (\"{q1_id} + {q2_id}\"), podmienky (\"{vek} > 60\") a funkcie (\"iif()\", \"today()\", \"age()\", \"min()\", \"max()\", \"avg()\" atď.)."
    },
    // "Select to store the \"Other\" option value as a separate property in survey results."
    storeOthersAsComment: "Túto voľbu vyberte, ak chcete uložiť hodnotu možnosti \"Iné\" ako samostatnú vlastnosť vo výsledkoch prieskumu.",
    // [Auto-translated] "Use {0} as a placeholder for the actual value."
    format: "Použite {0} ako zástupný symbol skutočnej hodnoty.",
    // [Auto-translated] "Select \"Custom\" to add your own file extensions on top of the predefined categories."
    acceptedCategories: "Vyberte \"Vlastné\" a pridajte vlastné prípony súborov nad preddefinované kategórie.",
    // [Auto-translated] "Enter file extensions separated by commas (e.g., .csv, .xml)."
    acceptedTypes: "Zadajte prípony súborov oddelené čiarkami (napr. .csv, .xml).",
    // [Auto-translated] "Arranges choice options in a multi-column layout. When set to 0, the options are displayed in a single line. Applies only to columns with \"Cell input type\" set to Radio Button Group or Checkboxes."
    columnColCount: "Usporiada možnosti výberu vo viacstĺpcovom rozložení. Ak je nastavená hodnota 0, možnosti sa zobrazia v jednom riadku. Vzťahuje sa len na stĺpce s možnosťou \"Typ vstupu bunky\" nastavenou na Skupina prepínacích tlačidiel alebo Začiarkavacie políčka.",
    // [Auto-translated] "Select the data type that the user's browser can retrieve. This data is sourced either from past values entered by the user or from pre-configured values if any have been saved by the user for autocompletion."
    autocomplete: "Vyberte typ údajov, ktoré môže prehliadač používateľa načítať. Tieto údaje pochádzajú buď z minulých hodnôt zadaných používateľom, alebo z vopred nakonfigurovaných hodnôt, ak ich používateľ uložil na automatické dopĺňanie.",
    // "Applies when \"File source type\" is \"Local file\" or when camera is unavailable"
    filePlaceholder: "Použije, keď \"Typ zdroja\" je \"Lokálne súbory\" alebo keď fotoaparát nie je k dispozícii",
    // "Applies when \"File source type\" is \"Camera\"."
    photoPlaceholder: "Používa sa, keď \"Typ zdroja\" je \"Fotoaparát\".",
    // "Applies when \"File source type\" is \"Local file or camera\"."
    fileOrPhotoPlaceholder: "Použije, keď \"Typ zdroja\" je \"Lokálne súbory alebo fotoaparát\".",
    // "Arranges choice options in a multi-column layout. When set to 0, the options are displayed in a single line."
    colCount: "Usporiada možnosti výberu vo viacstĺpcovom rozložení. Ak je nastavená hodnota 0, možnosti sa zobrazia v jednom riadku.",
    multipletext: {
      // [Auto-translated] "Arranges text boxes in a multi-column layout."
      colCount: "Usporiada textové polia do rozloženia s viacerými stĺpcami."
    },
    masksettings: {
      // "Select if you want to store the question value with an applied mask in survey results."
      saveMaskedValue: "Vyberte, či chcete do výsledkov prieskumu uložiť hodnotu otázky s použitou maskou."
    },
    regionalformat: {
      // [Auto-translated] "A region whose formats apply to date-time, numeric, and currency input masks. If not specified, the survey language is used."
      locale: "Región, ktorého formáty sa vzťahujú na dátumovo-časové, číselné a menové vstupné masky. Ak nie je špecifikovaný, používa sa jazyk prieskumu.",
      // [Auto-translated] "Overrides the region's date format used in input masks. The pattern can contain separator characters and the following placeholders:<br>`m` - Month number.<br>`mm` - Month number, with a leading zero for single-digit values.<br>`d` - Day of the month.<br>`dd` - Day of the month, with a leading zero for single-digit values.<br>`yy` - The last two digits of the year.<br>`yyyy` - Four-digit year."
      datePattern: "Prepisuje formát dátumu regiónu používaný v vstupných maskách. Vzor môže obsahovať znaky oddeľovačov a nasledujúce zástupné znaky:<br>'m' - číslo mesiaca.<br> 'mm' - číslo mesiaca, s úvodnou nulou pre jednociferné hodnoty. <br>'d' - Deň v mesiaci. <br>'dd' - Deň v mesiaci, s úvodnou nulou pre jednociferné hodnoty. <br>'yy' - Posledné dve číslice roka. <br>'yyyy' - Štvorciferný rok.",
      // [Auto-translated] "Overrides the region's time format used in input masks. The pattern can contain separator characters and the following placeholders:<br>`H` - Hours in 24-hour format.<br>`HH` - Hours in 24-hour format, with a leading zero for single-digit values.<br>`h` - Hours in 12-hour format.<br>`hh` - Hours in 12-hour format, with a leading zero for single-digit values.<br>`MM` - Minutes.<br>`ss` - Seconds.<br>`TT` - 12-hour clock period in uppercase (AM/PM).<br>`tt` - 12-hour clock period in lowercase (am/pm)."
      timePattern: "Prepisuje časový formát regiónu používaný v vstupných maskách. Vzor môže obsahovať oddeľovacie znaky a nasledujúce zástupné znaky: <br>'H' - Hodiny v 24-hodinovom formáte.<br> 'HH' - Hodiny v 24-hodinovom formáte, s úvodnou nulou pre jednociferné hodnoty. <br>'H' - Hodiny v 12-hodinovom formáte. <br>'HH' - Hodiny v 12-hodinovom formáte, s úvodnou nulou pre jednociferné hodnoty. <br>'MM' - Minúty. <br>'ss' - <br>Sekundy. 'TT' - 12-hodinové hodinové obdobie veľkými písmenami (AM/PM). <br>'TT' - 12-hodinové hodinové obdobie malými písmenami (AM/PM).",
      // [Auto-translated] "Overrides the symbol the region uses to separate the fractional part from the integer part of a displayed number in input masks."
      decimalSeparator: "Prepíše symbol, ktorý región používa na oddelenie zlomkovej časti od celočíselnej časti zobrazeného čísla v vstupných maskách.",
      // [Auto-translated] "Overrides the symbol the region uses to separate the digits of a large number into groups of three in input masks."
      thousandsSeparator: "Prepíše symbol, ktorý región používa na rozdelenie číslic veľkého čísla do skupín po troch v vstupných maskách.",
      // [Auto-translated] "Overrides the region's currency symbol or code used in input masks."
      currencySymbol: "Prepíše menový symbol alebo kód regiónu používaný v vstupných maskách.",
      // [Auto-translated] "Overrides the region's currency pattern used in input masks. The pattern can contain the following placeholders:<br>`@` - Currency symbol or code.<br>`#` - Number.<br>`-` - Position of the minus sign in negative values (if omitted, the minus sign is placed at the beginning)."
      currencyPattern: "Prepisuje menový vzor regiónu používaný v vstupných maskách. Vzor môže obsahovať nasledujúce zástupné znaky: <br>'@' - Symbol meny alebo kód.<br> '#' - Číslo. <br>'-' - Pozícia mínusového znaku v záporných hodnotách (ak je vynechaný, mínus je umiestnený na začiatok)."
    },
    patternmask: {
      // "The pattern can contain string literals and the following placeholders: `9` - for a digit; `a` - for an upper- or lower-case letter; `#` - for a digit or an upper- or lower-case letter. Use backslash `\\` to escape a character."
      pattern: "Vzor môže obsahovať reťazcové literály a nasledujúce zástupné symboly: \"9\" - pre číslicu; \"a\" - pre veľké alebo malé písmeno; '#' - pre číslicu alebo veľké alebo malé písmeno. Použite opačné lomítko \"\\\" na únik z postavy."
    },
    datetimemask: {
      // "The pattern can contain separator characters and the following placeholders:<br>`m` - Month number.<br>`mm` - Month number, with leading zero for single-digit values.<br>`d` - Day of the month.<br>`dd` - Day of the month, with leading zero for single-digit values.<br>`yy` - The last two digits of the year.<br>`yyyy` - Four-digit year.<br>`H` - Hours in 24-hour format.<br>`HH` - Hours in 24-hour format, with leading zero for single-digit values.<br>`h` - Hours in 12-hour format.<br>`hh` - Hours in 12-hour format, with leading zero for single-digit values.<br>`MM` - Minutes.<br>`ss` - Seconds.<br>`TT` - 12-hour clock period in upper case (AM/PM).<br>`tt` - 12-hour clock period in lower case (am/pm)."
      pattern: "Vzor môže obsahovať oddeľovacie znaky a nasledujúce zástupné symboly:<br>\"m\" - číslo mesiaca.<br>′mm′ — číslo mesiaca s nulou na začiatku pre jednociferné hodnoty. <br>\"d\" - Deň v mesiaci. <br>\"dd\" - Deň v mesiaci s počiatočnou nulou pre jednociferné hodnoty. <br>\"yy\" - posledné dve číslice roka. <br>\"rrrr\" - štvormiestny rok. <br>\"H\" - hodiny v 24-hodinovom formáte. <br>\"HH\" - hodiny v 24-hodinovom formáte s úvodnou nulou pre jednociferné hodnoty. <br>\"h\" - hodiny v 12-hodinovom formáte. <br>\"hh\" - hodiny v 12-hodinovom formáte s úvodnou nulou pre jednociferné hodnoty. <br>\"MM\" - minúty. <br>\"ss\" - sekundy. <br>\"TT\" - 12-hodinový časový úsek veľkými písmenami (AM/PM). <br>\"TT\" - 12-hodinová perióda malých písmen (dopoludnia/popoludní)."
    },
    numericmask: {
      // "A symbol used to separate the fractional part from the integer part of a displayed number."
      decimalSeparator: "Symbol používaný na oddelenie zlomkovej časti od celočíselnej časti zobrazeného čísla.",
      // "A symbol used to separate the digits of a large number into groups of three."
      thousandsSeparator: "Symbol používaný na oddelenie číslic veľkého čísla do skupín po troch.",
      // "Limits how many digits to retain after the decimal point for a displayed number."
      precision: "Obmedzuje, koľko číslic sa má zachovať za desatinnou čiarkou pre zobrazené číslo.",
      // [Auto-translated] "Displays trailing zeros in the fractional part up to the specified precision. For example, with a precision of 2, an input value of 1.2 is displayed as 1.20."
      showTrailingZeros: "Zobrazuje nekonečné nuly v zlomkovej časti až do špecifikovanej presnosti. Napríklad s presnosťou 2 sa vstupná hodnota 1.2 zobrazuje ako 1.20."
    },
    currencymask: {
      // [Auto-translated] "A currency symbol or code displayed with the value. The region's symbol is used by default. Clear this property to display no symbol."
      currencySymbol: "Symbol meny alebo kód zobrazený s hodnotou. Symbol regiónu sa používa predvolene. Vymažte túto vlastnosť, aby sa nezobrazoval žiadny symbol.",
      // [Auto-translated] "Specifies the positions of the number, currency symbol, and minus sign. The pattern can contain the following placeholders:<br>`@` - Currency symbol or code.<br>`#` - Number.<br>`-` - Position of the minus sign in negative values (if omitted, the minus sign is placed at the beginning)."
      currencyPattern: "Určuje pozície čísla, menového symbolu a mínusového znaku. Vzor môže obsahovať nasledujúce zástupné znaky: <br>'@' - Symbol meny alebo kód.<br> '#' - Číslo. <br>'-' - Pozícia mínusového znaku v záporných hodnotách (ak je vynechaný, mínus sa umiestni na začiatok)."
    },
    theme: {
      // "This setting applies only to questions outside of a panel."
      isPanelless: "Toto nastavenie sa vzťahuje len na otázky mimo panela.",
      // "Sets a supplementary color that highlights key survey elements."
      primaryColor: "Nastaví doplnkovú farbu, ktorá zvýrazní kľúčové prvky prieskumu.",
      // "Adjusts the transparency of panels and question boxes relative to the survey background."
      panelBackgroundTransparency: "Upravuje priehľadnosť panelov a polí otázok vzhľadom na pozadie prieskumu.",
      // "Adjusts the transparency of input elements relative to the survey background."
      questionBackgroundTransparency: "Upraví priehľadnosť vstupných prvkov vzhľadom na pozadie prieskumu.",
      // "Sets the corner radius for all rectangular elements. Enable the Advanced Mode if you want to set individual corner radius values for input elements or panels and question boxes."
      cornerRadius: "Nastaví polomer rohu pre všetky obdĺžnikové prvky. Povoľte Rozšírený režim, ak chcete nastaviť jednotlivé hodnoty polomeru rohu pre vstupné prvky alebo panely a polia otázok.",
      // [Auto-translated] "Sets the main background color of the survey."
      "--sjs2-color-utility-surface-survey": "Nastavuje hlavnú farbu pozadia prieskumu."
    },
    header: {
      // "The \"Same as container\" option auto-adjusts the header content area width to fit into the HTML element the survey is placed in."
      inheritWidthFrom: "Možnosť \"Rovnaké ako kontajner\" automaticky upraví šírku oblasti obsahu hlavičky tak, aby sa zmestila do prvku HTML, do ktorého je prieskum umiestnený.",
      // [Auto-translated] "The width of the header area that contains the survey title and description, measured in pixels."
      textAreaWidth: "Šírka oblasti hlavičky, ktorá obsahuje názov a popis prieskumu, meraná v pixeloch.",
      // [Auto-translated] "When enabled, the top of the survey overlays the bottom of the header."
      overlapEnabled: "Ak je táto možnosť povolená, horná časť prieskumu prekrýva spodnú časť hlavičky.",
      // [Auto-translated] "When set to 0, the height is calculated automatically to accommodate the header's content."
      mobileHeight: "Ak je nastavená hodnota 0, výška sa vypočíta automaticky, aby sa prispôsobila obsahu hlavičky."
    },
    // "The \"Same as container\" option auto-adjusts the progress bar area width to fit into the HTML element the survey is placed in."
    progressBarInheritWidthFrom: "Možnosť \"Rovnaké ako kontajner\" automaticky upraví šírku oblasti indikátora priebehu tak, aby sa zmestila do prvku HTML, v ktorom je prieskum umiestnený.",
    // "Used when the 'Survey layout' is set to 'Single input field per page'. In this layout, the matrix is split so that each input field appears on a separate page. Use the {rowIndex} placeholder to insert auto numbering, {rowTitle} or {rowName} to reference the row's title or ID, and {row.columnid} to include the value of a specific matrix column."
    singleInputTitleTemplate: "Používa sa, keď je \"Rozloženie prieskumu\" nastavené na \"Jedno vstupné pole na stranu\". V tomto rozložení je matica rozdelená tak, aby sa každé vstupné pole zobrazilo na samostatnej strane. Zástupný symbol {rowIndex} použite na vloženie automatického číslovania, {rowTitle} alebo {rowName} na odkazovanie na názov alebo ID riadka a {row.columnid} na zahrnutie hodnoty konkrétneho stĺpca matice."
  },
  // Properties
  p: {
    title: {
      // "title"
      name: "titul",
      // "Leave it empty, if it is the same as 'Name'"
      title: "Nechajte prázdne, ak sa zhoduje s menom"
    },
    // "Allow multiple selection"
    multiSelect: "Výber viacerých možností",
    // "Show image and video captions"
    showLabel: "Zobraziť štítok",
    // [Auto-translated] "Swap the order of Yes and No"
    swapOrder: "Zámena poradia Áno a Nie",
    // [Auto-translated] "Value"
    value: "Hodnota",
    // [Auto-translated] "Tab alignment"
    tabAlign: "Zarovnanie tabulátora",
    // [Auto-translated] "File source type"
    sourceType: "Typ zdroja súboru",
    // [Auto-translated] "Default camera"
    cameraFacingMode: "Predvolená kamera",
    // [Auto-translated] "Fit to container"
    fitToContainer: "Vhodné na kontajner",
    // [Auto-translated] "Set value expression"
    setValueExpression: "Nastavenie výrazu hodnoty",
    // "Description"
    description: "opis", // Auto-generated string
    // "Logo fit"
    logoFit: "umiestnenie loga",
    // "Pages"
    pages: "stránky", // Auto-generated string
    // [Auto-translated] "Questions"
    questions: "Otázky", // Auto-generated string
    // "Triggers"
    triggers: "aktivátory",
    // "Custom variables"
    calculatedValues: "vypočítané hodnoty",
    // [Auto-translated] "Survey id"
    surveyId: "ID prieskumu", // Auto-generated string
    // [Auto-translated] "Survey post id"
    surveyPostId: "ID príspevku prieskumu", // Auto-generated string
    // [Auto-translated] "Survey show data saving"
    surveyShowDataSaving: "Prieskum ukazuje ukladanie údajov", // Auto-generated string
    // "Question description alignment"
    questionDescriptionLocation: "otázka – poloha opisu",
    // "Progress bar type"
    progressBarType: "typ indikátora priebehu", // Auto-generated string
    // [Auto-translated] "Show table of contents (TOC)"
    showTOC: "Zobraziť obsah (TOC)",
    // [Auto-translated] "TOC alignment"
    tocLocation: "Zosúladenie TOC",
    // "Question title pattern"
    questionTitlePattern: "otázka – vzor titulu", // Auto-generated string
    // "Survey width mode"
    widthMode: "šírka režimu",
    // [Auto-translated] "Show brand info"
    showBrandInfo: "Zobraziť informácie o značke", // Auto-generated string
    // "Use display values in dynamic texts"
    useDisplayValuesInDynamicTexts: "Použiť zobrazené hodnoty v titule",
    // "Visible if"
    visibleIf: "Viditeľné ak", // Auto-generated string
    // "Default value expression"
    defaultValueExpression: "predvolený výraz hodnoty",
    // "Required if"
    requiredIf: "Povinné ak", // Auto-generated string
    // [Auto-translated] "Reset value if"
    resetValueIf: "Obnoviť hodnotu, ak",
    // [Auto-translated] "Set value if"
    setValueIf: "Nastaviť hodnotu, ak",
    // "Validation rules"
    validators: "overovatelia",
    // "Bindings"
    bindings: "väzby", // Auto-generated string
    // [Auto-translated] "Render as"
    renderAs: "Vykresliť ako", // Auto-generated string
    // [Auto-translated] "Attach original items"
    attachData: "Priloženie originálnych položiek", // Auto-generated string
    // "Choices"
    choices: "možnosti",
    // "Choices by url"
    choicesByUrl: "Možnosti podľa URL", // Auto-generated string
    // "Currency"
    currency: "mena", // Auto-generated string
    // [Auto-translated] "Cell hint"
    cellHint: "Pomôcka buniek", // Auto-generated string
    // [Auto-translated] "Total maximum fraction digits"
    totalMaximumFractionDigits: "Celkové maximálne číslice zlomkov", // Auto-generated string
    // [Auto-translated] "Total minimum fraction digits"
    totalMinimumFractionDigits: "Celkové minimálne zlomkové číslice", // Auto-generated string
    // "Columns"
    columns: "stĺpce", // Auto-generated string
    // [Auto-translated] "Detail elements"
    detailElements: "Detailné prvky", // Auto-generated string
    // [Auto-translated] "Allow adaptive actions"
    allowAdaptiveActions: "Povolenie adaptívnych akcií", // Auto-generated string
    // "Default row value"
    defaultRowValue: "Predvolená hodnota riadka", // Auto-generated string
    // [Auto-translated] "Auto-expand new row details"
    detailPanelShowOnAdding: "Automatické rozbalenie podrobností nového riadka",
    // [Auto-translated] "Choices lazy load enabled"
    choicesLazyLoadEnabled: "Možnosti lenivého zaťaženia povolené", // Auto-generated string
    // [Auto-translated] "Choices lazy load page size"
    choicesLazyLoadPageSize: "Možnosti lenivé načítať veľkosť stránky", // Auto-generated string
    // [Auto-translated] "Input field component"
    inputFieldComponent: "Súčasť vstupného poľa", // Auto-generated string
    // [Auto-translated] "Item component"
    itemComponent: "Súčasť položky", // Auto-generated string
    // "Min"
    min: "min.", // Auto-generated string
    // "Max"
    max: "max.", // Auto-generated string
    // "Min value expression"
    minValueExpression: "výraz minimálnej hodnoty", // Auto-generated string
    // "Max value expression"
    maxValueExpression: "výraz maximálnej hodnoty", // Auto-generated string
    // "Step"
    step: "krok", // Auto-generated string
    // "Items for auto-suggest"
    dataList: "zoznam údajov",
    // "Input field width (in characters)"
    inputSize: "Veľkosť položky",
    // [Auto-translated] "Item label width"
    itemTitleWidth: "Šírka štítku položky",
    // [Auto-translated] "Input value alignment"
    inputTextAlignment: "Zarovnanie vstupných hodnôt",
    // [Auto-translated] "Elements"
    elements: "Prvky", // Auto-generated string
    // [Auto-translated] "Content"
    content: "Obsah", // Auto-generated string
    // "Navigation title"
    navigationTitle: "Navigácia –​ titul", // Auto-generated string
    // "Navigation description"
    navigationDescription: "Navigácia – opis", // Auto-generated string
    // [Auto-translated] "Long tap"
    longTap: "Dlhé klepnutie", // Auto-generated string
    // "Expand input field dynamically"
    autoGrow: "automatické rozšírenie",
    // [Auto-translated] "Enable resize handle"
    allowResize: "Povoliť rukoväť na zmenu veľkosti",
    // [Auto-translated] "Accept carriage return"
    acceptCarriageReturn: "Akceptovať vrátenie prepravy", // Auto-generated string
    // [Auto-translated] "Display mode"
    displayMode: "Režim zobrazenia",
    // [Auto-translated] "Rate type"
    rateType: "Typ sadzby", // Auto-generated string
    // "Label"
    label: "štítok", // Auto-generated string
    // "Content mode"
    contentMode: "režim obsahu",
    // "Image and thumbnail fit"
    imageFit: "umiestnenie obrázka",
    // [Auto-translated] "Alt text"
    altText: "Alternatívny text",
    // "Height"
    height: "výška", // Auto-generated string
    // [Auto-translated] "Height on smartphones"
    mobileHeight: "Výška na smartfónoch",
    // "Pen color"
    penColor: "farba pera", // Auto-generated string
    // "Background color"
    backgroundColor: "farba pozadia",
    // [Auto-translated] "Template elements"
    templateElements: "Prvky šablóny", // Auto-generated string
    // [Auto-translated] "Operator"
    operator: "Operátor", // Auto-generated string
    // [Auto-translated] "Is variable"
    isVariable: "Je variabilný", // Auto-generated string
    // [Auto-translated] "Run expression"
    runExpression: "Spustiť výraz", // Auto-generated string
    // "Show caption"
    showCaption: "zobraziť titulok", // Auto-generated string
    // "Icon name"
    iconName: "názov ikony", // Auto-generated string
    // "Icon size"
    iconSize: "veľkosť ikony", // Auto-generated string
    // [Auto-translated] "Precision"
    precision: "Presnosť", // Auto-generated string
    // [Auto-translated] "Matrix drag handle area"
    matrixDragHandleArea: "Oblasť ťahacej rukoväte matice", // Auto-generated string
    // [Auto-translated] "Background image"
    backgroundImage: "Obrázok na pozadí",
    // [Auto-translated] "Background image fit"
    backgroundImageFit: "Prispôsobenie obrázku na pozadí", // Auto-generated string
    // [Auto-translated] "Background image attachment"
    backgroundImageAttachment: "Príloha obrázka na pozadí", // Auto-generated string
    // [Auto-translated] "Background opacity"
    backgroundOpacity: "Nepriehľadnosť pozadia", // Auto-generated string
    // [Auto-translated] "Enable rank dropdown"
    rankDropdownEnabled: "Rozbaľovací zoznam Povoliť hodnosť",
    // [Auto-translated] "Allow selective ranking"
    selectToRankEnabled: "Povoliť selektívne poradie",
    // [Auto-translated] "Ranking area alignment"
    selectToRankAreasLayout: "Zarovnanie oblasti hodnotenia",
    // [Auto-translated] "Text to show if all options are selected"
    selectToRankEmptyRankedAreaText: "Text, ktorý zobrazuje, či sú vybraté všetky možnosti",
    // [Auto-translated] "Placeholder text for the ranking area"
    selectToRankEmptyUnrankedAreaText: "Zástupný text pre oblasť hodnotenia",
    // [Auto-translated] "Allow camera access"
    allowCameraAccess: "Povolenie prístupu ku kamere", // Auto-generated string
    // [Auto-translated] "Rating icon color mode"
    scaleColorMode: "Farebný režim ikony hodnotenia",
    // [Auto-translated] "Smileys color scheme"
    rateColorMode: "Farebná schéma smajlíkov",
    // [Auto-translated] "Copy display value"
    copyDisplayValue: "Kopírovať zobrazenú hodnotu", // Auto-generated string
    // [Auto-translated] "Column span"
    effectiveColSpan: "Rozpätie stĺpca",
    // [Auto-translated] "Progress bar area width"
    progressBarInheritWidthFrom: "Šírka oblasti indikátora priebehu",
    // [Auto-translated] "Theme name"
    themeName: "Názov témy"
  },
  theme: {
    // "Advanced mode"
    advancedMode: "Rozšírený režim",
    // "Page"
    pageTitle: "Písmo názvu stránky",
    // "Question box"
    questionTitle: "Písmo názvu otázky",
    // "Input element"
    editorPanel: "Vstupný prvok",
    // [Auto-translated] "Lines"
    lines: "Riadky",
    // [Auto-translated] "Default"
    primaryDefaultColor: "Predvolený",
    // [Auto-translated] "Hover"
    primaryDarkColor: "Hover",
    // [Auto-translated] "Selected"
    primaryLightColor: "Vybraný",
    // "Corner radius"
    cornerRadius: "Polomer rohov",
    // [Auto-translated] "Default background"
    backcolor: "Predvolené pozadie",
    // [Auto-translated] "Hover background"
    hovercolor: "Ukázanie na pozadie",
    // [Auto-translated] "Font color"
    fontColor: "Farba písma",
    // [Auto-translated] "Background color"
    backgroundColor: "Farba pozadia",
    // [Auto-translated] "Default color"
    primaryForecolor: "Predvolená farba",
    // [Auto-translated] "Disabled color"
    primaryForecolorLight: "Zakázaná farba",
    // [Auto-translated] "Darker"
    borderDefault: "Tmavšie",
    // [Auto-translated] "Lighter"
    borderLight: "Zapaľovač",
    // [Auto-translated] "Font family"
    fontFamily: "Skupina písiem",
    // [Auto-translated] "Regular"
    fontWeightRegular: "Pravidelný",
    // [Auto-translated] "Heavy"
    fontWeightHeavy: "Ťažký",
    // [Auto-translated] "Semi-bold"
    fontWeightSemiBold: "Polotučné",
    // [Auto-translated] "Bold"
    fontWeightBold: "Smelý",
    // [Auto-translated] "Color"
    color: "Farba",
    // [Auto-translated] "Placeholder color"
    placeholderColor: "Farba zástupného symbolu",
    // [Auto-translated] "Size"
    size: "Veľkosť",
    // [Auto-translated] "Line height"
    lineHeight: "Výška trate",
    // [Auto-translated] "Opacity"
    opacity: "Neprehľadnosť",
    // [Auto-translated] "X"
    boxShadowX: "X",
    // [Auto-translated] "Y"
    boxShadowY: "Y",
    // [Auto-translated] "Add Shadow Effect"
    boxShadowAddRule: "Pridanie efektu tieňa",
    // [Auto-translated] "Blur"
    boxShadowBlur: "Rozmazať",
    // [Auto-translated] "Spread"
    boxShadowSpread: "Nátierka",
    // [Auto-translated] "Drop"
    boxShadowDrop: "Kvapka",
    // [Auto-translated] "Inner"
    boxShadowInner: "Vnútorný",
    names: {
      // [Auto-translated] "Default"
      default: "Predvolený",
      // [Auto-translated] "Contrast"
      contrast: "Kontrast",
      // [Auto-translated] "Borderless"
      borderless: "Bez okrajov",
      // [Auto-translated] "Flat"
      flat: "Plochý",
      // [Auto-translated] "Plain"
      plain: "Obyčajný",
      // [Auto-translated] "Soft"
      soft: "Soft",
      // [Auto-translated] "3D"
      threedimensional: ".3D",
      // [Auto-translated] "Monochrome"
      monochrome: "Čiernobiela"
    },
    colors: {
      // [Auto-translated] "Teal"
      teal: "Šedozelená",
      // [Auto-translated] "Blue"
      blue: "Modrý",
      // [Auto-translated] "Purple"
      purple: "Purpurový",
      // [Auto-translated] "Orchid"
      orchid: "Orchidea",
      // [Auto-translated] "Tulip"
      tulip: "Tulipán",
      // [Auto-translated] "Brown"
      brown: "Hnedý",
      // [Auto-translated] "Green"
      green: "Zelený",
      // [Auto-translated] "Gray"
      gray: "Sivý"
    }
  },
  creatortheme: {
    // [Auto-translated] "Primary"
    "--sjs-primary-background-500": "Prvotný",
    // [Auto-translated] "Secondary"
    "--sjs-secondary-background-500": "Sekundárny",
    // [Auto-translated] "UI elements"
    userInterfaceBaseUnit: "Prvky používateľského rozhrania",
    // [Auto-translated] "Font"
    fontScale: "Písmo",
    names: {

    }
  },
  preset: {
    names: {
      // [Auto-translated] "Basic"
      basic: "Základné",
      // [Auto-translated] "Advanced"
      advanced: "Pokročilé",
      // [Auto-translated] "Expert"
      expert: "Expert"
    },
    // [Auto-translated] "Preset applied"
    presetApplied: "Použitá predsada"
  },
  // Results of survey-core/linter, shown in the JSON tab. A message key is composed as
  linter: {
    // [Auto-translated] "Line: {0}. "
    lineNumber: "Replika: {0}.", // {0} 1-based line number, prefixes an entry of the error list
    fixes: {
      "choices/dead-source": {
        // [Auto-translated] "Use the suggested name"
        setName: "Použi navrhovaný názov"
      },
      "choices/duplicate": {
        // [Auto-translated] "Remove the repeated item"
        removeItem: "Odstráňte opakovanú položku"
      },
      "element/unknown-type": {
        // [Auto-translated] "Use the suggested type"
        setType: "Použite odporúčaný typ"
      },
      "expression/unknown-function": {
        // [Auto-translated] "Use the suggested function"
        renameFunction: "Použite navrhovanú funkciu"
      },
      "mask/mismatch": {
        // [Auto-translated] "Use the suggested mask"
        setMaskType: "Použi navrhovanú masku"
      },
      "name/duplicate": {
        // [Auto-translated] "Give the element a free name"
        renameElement: "Dajte prvku voľné meno"
      },
      "name/reserved": {
        // [Auto-translated] "Give the element a free name"
        renameElement: "Dajte prvku voľné meno"
      },
      "property/dead": {
        // [Auto-translated] "Remove the property"
        removeKey: "Odstráňte nehnuteľnosť"
      },
      "property/invalid-value": {
        // [Auto-translated] "Use the nearest allowed value"
        clampToRange: "Použite najbližšiu povolenú hodnotu",
        // [Auto-translated] "Remove the property"
        removeKey: "Odstráňte nehnuteľnosť",
        // [Auto-translated] "Use the suggested value"
        useAllowedValue: "Použite navrhovanú hodnotu"
      },
      "property/not-an-array": {
        // [Auto-translated] "Turn the value into a list"
        wrapInArray: "Premeňte hodnotu na zoznam"
      },
      "property/required": {
        // [Auto-translated] "Give the element a name"
        setName: "Dajte prvku meno"
      },
      "property/unknown": {
        // [Auto-translated] "Remove the property"
        removeKey: "Odstráňte nehnuteľnosť",
        // [Auto-translated] "Rename the property"
        renameKey: "Premenujte nehnuteľnosť"
      },
      "reference/unknown": {
        // [Auto-translated] "Use the suggested name"
        renameReference: "Použi navrhovaný názov",
        // [Auto-translated] "Use the suggested name"
        setKeyName: "Použi navrhovaný názov"
      },
      "trigger/unknown-target": {
        // [Auto-translated] "Use the suggested name"
        setName: "Použi navrhovaný názov"
      },
      "trigger/unknown-type": {
        // [Auto-translated] "Use the suggested type"
        setType: "Použite odporúčaný typ"
      },
      "validator/unknown-type": {
        // [Auto-translated] "Use the suggested type"
        setType: "Použite odporúčaný typ"
      }
    },
    messages: {
      "expression/syntax": {
        // [Auto-translated] "The expression \"{expression}\" cannot be parsed."
        unparsable: "Výraz \"{expression}\" nie je možné analyzovať."
      },
      "reference/unknown": {
        // [Auto-translated] "\"{name}\" is not found - no question, panel, page, calculated value, or variable with that name exists."
        notFound: "\"{name}\" sa nenachádza – neexistuje žiadna otázka, panel, stránka, vypočítaná hodnota ani premenná s týmto názvom.",
        // [Auto-translated] "\"{segment}\" is not found in {containerType} \"{root}\" (reference: {name})."
        inContainer: "\"{segment}\" sa nenachádza v {containerType} \"{root}\" (referencia: {name}).",
        // [Auto-translated] "\"{segment}\" is not found in the \"{scopePrefix}\" scope (reference: {name})."
        scopedUnknown: "\"{segment}\" sa nenachádza v rozsahu \"{scopePrefix}\" (referencia: {name}).",
        // [Auto-translated] "The keyName of \"{name}\" names \"{key}\" - \"{name}\" has no {keyNoun} with that name, so duplicate-key validation never runs."
        keyNameNotFound: "KeyName pre \"{name}\" nazýva \"{key}\" - \"{name}\" nemá {keyNoun} s týmto názvom, takže overovanie duplikátneho kľúča nikdy neprebieha.",
        // [Auto-translated] "\"{name}\" is not found."
        functionArgNotFound: "\"{name}\" sa nenachádza."
      },
      "reference/self": {
        // [Auto-translated] "The {prop} of \"{name}\" references the element itself (reference: {reference})."
        selfReference: "{prop} v \"{name}\" odkazuje na samotný prvok (referencia: {reference})."
      },
      "name/duplicate": {
        // [Auto-translated] "The name \"{name}\" is duplicated."
        elementNames: "Názov \"{name}\" je zdvojený.",
        // [Auto-translated] "The calculated value name \"{name}\" is already used by another calculated value."
        calculatedValueNames: "Názov vypočítanej hodnoty \"{name}\" už používa iná vypočítaná hodnota.",
        // [Auto-translated] "The calculated value \"{name}\" shares its name with another element, so one of them shadows the other."
        calculatedValueShadowsElement: "Vypočítaná hodnota \"{name}\" má rovnaký názov ako iný prvok, takže jeden z nich tieňuje druhý."
      },
      "name/shadowing": {
        // [Auto-translated] "The {nameKindText} \"{name}\" of this {ownerText} is also the built-in survey variable {{builtIn}} - the survey answers {{name}} first, so this one is unreachable in expressions."
        builtInVariable: "{nameKindText} \"{name}\" tohto {ownerText} je zároveň zabudovaná prieskumná premenná {{builtIn}} – prieskum odpovedá ako prvá {{name}}, takže táto je nedosiahnuteľná vo výrazoch.",
        // [Auto-translated] "The valueName \"{valueName}\" of \"{name}\" shares the value of {otherType} \"{otherName}\", which has no valueName of its own - \"{otherName}\" treats the fields \"{name}\" adds as unknown, and clearIncorrectValues() deletes them. Set its valueName to \"{valueName}\" too."
        valueNameShadowsElement: "valueName \"{valueName}\" z \"{name}\" zdieľa hodnotu {otherType} \"{otherName}\", ktorý nemá vlastnú valueName – \"{otherName}\" považuje polia \"{name}\" za neznáme a clearIncorrectValues() ich maže. Nastavte jeho valueName na \"{valueName}\" tiež.",
        // [Auto-translated] "The row \"{key}\" of matrixdropdown \"{otherName}\" is also {sharedKeyText} \"{name}\" sharing its value - a cell object and a single value cannot both live under one key; the runtime keeps one and deletes the other."
        dropdownRowConflict: "Riadok \"{key}\" v maticovom rozbaľovacom menu \"{otherName}\" je tiež {sharedKeyText}} \"{name}\", ktorý zdieľa svoju hodnotu – objekt bunky a jedna hodnota nemôžu byť súčasne pod jedným kľúčom; runtime si ponechá jeden kľúč a druhý vymaže.",
        // [Auto-translated] "The {type} \"{name}\" shares the data key \"{dataKey}\" with {otherType} \"{otherName}\" - it keeps {shapeText} there, while \"{otherName}\" keeps {otherShapeText}; one cannot hold the other's value, so clearIncorrectValues() deletes it."
        valueShapeConflict: "{type} \"{name}\" zdieľa dátový kľúč \"{dataKey}\" s {otherType} \"{otherName}\" – ponecháva {shapeText}, zatiaľ čo \"{otherName}\" si ponecháva {otherShapeText}; jeden nemôže držať hodnotu druhého, takže clearIncorrectValues() ho vymaže.",
        // [Auto-translated] "The data key \"{dataName}\" is also the comment key of \"{base}\" (its data key plus \"{suffix}\") - one write silently overwrites the other."
        commentKeyCollision: "Dátový kľúč \"{dataName}\" je zároveň komentárovým kľúčom \"{base}\" (jeho dátový kľúč plus \"{suffix}\") – jeden zápis ticho prepíše druhý.",
        // [Auto-translated] "The data key \"{dataName}\" is also the totals key of \"{base}\" (its data key plus \"{suffix}\") - one write silently overwrites the other."
        totalKeyCollision: "Dátový kľúč \"{dataName}\" je zároveň celkovým kľúčom \"{base}\" (jeho dátový kľúč plus \"{suffix}\") – jeden zápis ticho prepíše druhý.",
        // [Auto-translated] "The {trigger} trigger sets the variable \"{name}\", which is also the data key of question \"{questionName}\" - the variable answers {{name}} from then on, not the question."
        variableShadowsQuestion: "Spúšťač {trigger} nastavuje premennú \"{name}\", ktorá je zároveň dátovým kľúčom otázky \"{questionName}\" – premenná odpovedá odvtedy {{name}}, nie samotná otázka."
      },
      "name/reserved": {
        // [Auto-translated] "The name \"{name}\" is reserved - a member of Object.prototype."
        questionName: "Názov \"{name}\" je vyhradený – člen Object.prototype.",
        // [Auto-translated] "The valueName \"{valueName}\" of \"{name}\" is reserved - a member of Object.prototype."
        valueName: "ValueName \"{valueName}\" z \"{name}\" je vyhradený – je členom Object.prototype.",
        // [Auto-translated] "The column \"{name}\" of \"{matrixName}\" is reserved - a member of Object.prototype."
        columnName: "Stĺpec \"{name}\" v \"{matrixName}\" je vyhradený – člen Object.prototype.",
        // [Auto-translated] "The item \"{name}\" of \"{questionName}\" is reserved - a member of Object.prototype."
        itemName: "Položka \"{name}\" v \"{questionName}\" je vyhradená – je členom Object.prototype.",
        // [Auto-translated] "The row \"{rowValue}\" of \"{name}\" is reserved - a member of Object.prototype."
        rowValue: "Riadok \"{rowValue}\" v \"{name}\" je vyhradený – je členom Object.prototype.",
        // [Auto-translated] "The calculated value \"{name}\" is reserved - a member of Object.prototype."
        calculatedValueName: "Vypočítaná hodnota \"{name}\" je rezervovaná – je členom Object.prototype."
      },
      "element/unknown-type": {
        // [Auto-translated] "\"{name}\" has an unknown type \"{type}\"."
        unknownType: "\"{name}\" má neznámy typ \"{type}\".",
        // [Auto-translated] "\"{name}\" has no type - an element without a type is dropped."
        missingType: "\"{name}\" nemá typ – prvok bez typu sa vynechá."
      },
      "property/unknown": {
        // [Auto-translated] "\"{key}\" is not a property of {ownerText} ({className})."
        unknownProperty: "\"{key}\" nie je vlastnosťou {ownerText} ({className})."
      },
      "property/dead": {
        // [Auto-translated] "\"{key}\" of {ownerText} is not serializable - it takes effect on load, and is dropped from the JSON whenever the survey is saved again."
        notSerializable: "\"{key}\" v {ownerText} nie je serializovateľný – pri načítaní sa aktivuje a vždy sa z JSON vymaže vždy, keď sa prieskum opäť uloží.",
        // [Auto-translated] "\"{key}\" and \"{aliasKey}\" of {ownerText} are two names of one property - the run time applies them in the order the JSON writes them, so \"{winner}\" wins."
        aliasDuplicate: "\"{key}\" a \"{aliasKey}\" z {ownerText} sú dva názvy jednej vlastnosti – za behu ich aplikuje v poradí, v akom ich JSON zapisuje, takže \"{winner}\" vyhráva.",
        // [Auto-translated] "\"{key}\" is set on \"{name}\", but inputType \"{inputType}\" has no bounds - the run time ignores it."
        inertMinMax: "\"{key}\" je nastavený na \"{name}\", ale inputType \"{inputType}\" nemá žiadne hranice – čas behu ho ignoruje."
      },
      "property/invalid-value": {
        // [Auto-translated] "The {key} of {ownerText} is {valueText} - not one of the allowed values ({allowedText})."
        notInChoices: "{key} v {ownerText} je {valueText} – nie je to jedna z povolených hodnôt ({allowedText}).",
        // [Auto-translated] "The {key} of {ownerText} is {value}, outside its allowed range {rangeText}."
        outOfRange: "{key} {ownerText} je {value}, mimo povoleného rozsahu {rangeText}.",
        // [Auto-translated] "The valueName \"{valueName}\" of \"{name}\" contains a \".\" - expressions read {{valueName}} as a path into \"{rootKey}\", so the data key itself can never be addressed."
        valueNameDotted: "ValueName \"{valueName}\" alebo \"{name}\" obsahuje \".\" - výrazy čítajú {{valueName}} ako cestu do \"{rootKey}\", takže samotný dátový kľúč nikdy nemôže byť adresovaný."
      },
      "property/required": {
        // [Auto-translated] "{ownerText} has no \"{key}\" - the property is required for a {className}."
        missing: "{ownerText} nemá \"{key}\" – vlastnosť je potrebná pre {className}.",
        // [Auto-translated] "The name of the {className} is {valueText}, not a string - the survey cannot load it."
        notAString: "Názov {className} je {valueText}, nie reťazec – prieskum ho nemôže načítať."
      },
      "property/not-an-array": {
        // [Auto-translated] "The \"{key}\" of {ownerText} is not an array - the property holds a list, and the run time wraps the value into a one-item array."
        notAnArray: "\"{key}\" v {ownerText} nie je pole – vlastnosť uchováva zoznam a počas behu sa hodnota zabalí do jednoprvkového poľa."
      },
      "variable/collision": {
        // [Auto-translated] "The variable definition declares \"{variable}\", which is also the data key of question \"{name}\" - setting the variable deletes the answer stored under that key, and {{name}} answers the host value from then on."
        questionShadowed: "Definícia premennej deklaruje \"{variable}\", čo je zároveň dátový kľúč otázky \"{name}\" – nastavenie premennej maže odpoveď uloženú pod týmto kľúčom a {{name}} odvtedy odpovedá na hodnotu hostiteľa.",
        // [Auto-translated] "The variable definition declares \"{variable}\", which is also the name of calculated value \"{name}\" - both write the same slot, and whichever runs last wins."
        calculatedValueShadowed: "Definícia premennej deklaruje \"{variable}\", čo je zároveň názov vypočítanej hodnoty \"{name}\" – obe zapisujú ten istý slot a ten, kto spustí posledný, vyhráva."
      },
      "variable/preset": {
        // [Auto-translated] "variablePresets.definition is not a survey JSON object, so no variable is declared and no preset value can be checked."
        definitionNotAnObject: "variablePresets.definition nie je objekt survey JSON, takže sa nedeklaruje žiadna premenná a nie je možné skontrolovať žiadnu prednastavenú hodnotu.",
        // [Auto-translated] "variablePresets.presets is not an array, so no preset is declared."
        presetsNotAnArray: "variablePresets.presets nie je pole, takže nie je deklarované žiadne preset.",
        // [Auto-translated] "Preset #{index} is not an object."
        presetNotAnObject: "Prednastavenie #{index} nie je objekt.",
        // [Auto-translated] "Preset #{index} has no name, so nothing can reference it."
        presetNameMissing: "Prednastavenie #{index} nemá názov, takže naň nič nemôže odkazovať.",
        // [Auto-translated] "Preset \"{preset}\" carries no variables object, so it sets nothing."
        presetVariablesNotAnObject: "Prednastavenie \"{preset}\" nenesie objekt bez premenných, takže nič nenastavuje.",
        // [Auto-translated] "Preset \"{preset}\" is declared twice - a lookup by that name answers with the first one."
        duplicateName: "Prednastavenie \"{preset}\" sa deklaruje dvakrát – vyhľadávanie s týmto názvom odpovedá prvým.",
        // [Auto-translated] "Preset \"{preset}\" sets \"{variable}\", which the variable definition does not declare."
        unknownVariable: "Prednastavenie \"{preset}\" nastavuje \"{variable}\", čo definícia premennej nedeklaruje.",
        // [Auto-translated] "Preset \"{preset}\" sets \"{variable}\" to a value the variable definition rejects: {errors}"
        invalidValue: "Prednastavenie \"{preset}\" nastaví \"{variable}\" na hodnotu, ktorú definícia premennej odmieta: {errors}"
      },
      "expression/unknown-function": {
        // [Auto-translated] "The function \"{functionName}\" is not registered."
        notRegistered: "Funkcia \"{functionName}\" nie je registrovaná."
      },
      "cycle/calculated-value": {
        // [Auto-translated] "The calculated value \"{names}\" references itself in its own expression."
        self: "Vypočítaná hodnota \"{names}\" odkazuje sama na seba vo vlastnom výraze.",
        // [Auto-translated] "Calculated values {names} depend on each other."
        loop: "Vypočítané hodnoty {names} závisia od seba."
      },
      "cycle/trigger": {
        // [Auto-translated] "The trigger reacts to the value it sets itself (\"{setToName}\")."
        self: "Spúšťač reaguje na nastavenú hodnotu (\"{setToName}\").",
        // [Auto-translated] "Triggers form a loop through the values they set: {setRoots}."
        loop: "Triggery vytvárajú slučku cez nastavené hodnoty: {setRoots}."
      },
      "cycle/value-write": {
        // [Auto-translated] "The {label} computes the value it writes from that value itself - each run starts from the previous result, so the value depends on how many times it runs."
        self: "{label} vypočíta hodnotu, ktorú z tejto hodnoty zapíše – každý beh začína od predchádzajúceho výsledku, takže hodnota závisí od toho, koľkokrát sa spustí.",
        // [Auto-translated] "The {label} only copies the value it writes, so it never sets a value."
        copiesItself: "{label} kopíruje iba hodnotu, ktorú zapíše, takže nikdy nenastaví hodnotu.",
        // [Auto-translated] "Values are written in a loop: {chain}. Each write reruns the expressions that read it, so the final values depend on the order the questions are answered in."
        loop: "Hodnoty sa zapisujú v slučke: {chain}. Každý zápis opakovane vykonáva výrazy, ktoré ho čítajú, takže konečné hodnoty závisia od poradia, v akom sú otázky zodpovedané."
      },
      "expression/unknown-choice": {
        // [Auto-translated] "The condition compares \"{name}\" to {values} - not among its choices. Available: {available}."
        notAmongChoices: "Podmienka porovnáva \"{name}\" s {values} – nie je medzi jej možnosťami. Dostupné: {available}.",
        // [Auto-translated] "The condition compares \"{name}\" to {values} - no choice value contains it. Available: {available}."
        noChoiceContains: "Podmienka porovnáva \"{name}\" s {values} – žiadna voľba ho neobsahuje. Dostupné: {available}."
      },
      "expression/type-mismatch": {
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" ({questionType}) has no value to compare."
        "no-value": "Podmienka aplikuje \"{operator}\" na \"{name}\": \"{recordName}\" ({questionType}) nemá hodnotu na porovnanie.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" holds {valueShapeText} - ordering and arithmetic operators do not apply to it."
        "non-scalar": "Podmienka aplikuje \"{operator}\" na \"{name}\": \"{recordName}\" platí {valueShapeText} – usporiadanie a aritmetické operátory sa naň nevzťahujú.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is a boolean question - ordering operators do not apply to it."
        "boolean-ordering": "Podmienka aplikuje \"{operator}\" na \"{name}\": \"{recordName}\" je booleovská otázka – operátory usporiadania sa na ňu nevzťahujú.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is a text question - its value is a string, so numeric comparison relies on implicit conversion."
        "text-ordering": "Podmienka aplikuje \"{operator}\" na \"{name}\": \"{recordName}\" je textová otázka – jej hodnota je reťazec, takže číselné porovnanie závisí od implicitnej konverzie.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" holds a date string - comparing it to the number {constValue} cannot hold."
        "date-vs-number": "Podmienka aplikuje \"{operator}\" na \"{name}\": \"{recordName}\" obsahuje dátumový reťazec – porovnávame ho s číslom, ktoré {constValue} nemôže obsahovať.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is numeric - comparing it to the string \"{constValue}\" cannot hold."
        "number-vs-string": "Podmienka aplikuje \"{operator}\" na \"{name}\": \"{recordName}\" je číselné – porovnanie s reťazcom \"{constValue}\" nemôže platiť.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" holds an array of selected values, so \"=\" compares the whole array."
        "array-vs-scalar": "Podmienka aplikuje \"{operator}\" na \"{name}\": \"{recordName}\" obsahuje pole vybraných hodnôt, takže \"=\" porovnáva celé pole.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is a boolean question - comparing it to {constValue} cannot hold."
        "boolean-vs-const": "Podmienka aplikuje \"{operator}\" na \"{name}\": \"{recordName}\" je booleovská otázka – porovnanie s {constValue} nemôže platiť."
      },
      "expression/contradiction": {
        // [Auto-translated] "The {prop} \"{expression}\" is always false, so \"{name}\" is never shown."
        alwaysFalse: "Heslo {prop} \"{expression}\" je vždy nepravdivé, takže \"{name}\" sa nikdy nezobrazí.",
        // [Auto-translated] "The {prop} \"{expression}\" never holds, because {facts}."
        alwaysFalseViaConstants: "Heslo {prop} \"{expression}\" nikdy neplatí, pretože {facts}.",
        // [Auto-translated] "The {prop} \"{expression}\" never holds - no allowed value satisfies it: {facts}."
        outOfRange: "Heslo {prop} \"{expression}\" nikdy neplatí – žiadna povolená hodnota ho nespĺňa: {facts}.",
        // [Auto-translated] "The {prop} \"{expression}\" contradicts itself: {facts}."
        unsatisfiable: "{prop} \"{expression}\" si protirečí: {facts}."
      },
      "expression/meaningless-condition": {
        // [Auto-translated] "The {prop} \"{expression}\" is always true, so it decides nothing."
        alwaysTrue: "{prop} \"{expression}\" je vždy pravdivé, takže nič nerozhoduje.",
        // [Auto-translated] "The {prop} \"{expression}\" is arithmetic, not a comparison, so it never gives a yes or no."
        notABoolean: "{prop} \"{výraz}\" je aritmetický, nie porovnanie, takže nikdy nedáva áno alebo nie.",
        // [Auto-translated] "Part of the {prop} \"{expression}\" has a result that is known upfront."
        meaninglessFragment: "Časť {prop} \"{expression}\" má výsledok, ktorý je známy vopred.",
        // [Auto-translated] "The {prop} \"{expression}\" always holds, because {facts} - it decides nothing."
        alwaysTrueViaConstants: "Heslo {prop} \"{expression}\" vždy platí, pretože {facts} - nič nerozhoduje."
      },
      "expression/no-reference": {
        // [Auto-translated] "The {prop} \"{expression}\" does not read any question or variable."
        noReference: "{prop} \"{expression}\" nečíta žiadnu otázku ani premennú."
      },
      "value/not-a-choice": {
        // [Auto-translated] "The default value of \"{name}\" is {valuesText}, which it can never hold. Allowed: {availableText}."
        defaultValue: "Predvolená hodnota \"{name}\" je {valuesText}, ktorú nikdy nemôže držať. Povolené: {availableText}.",
        // [Auto-translated] "The correct answer of \"{name}\" is {valuesText}, which it can never hold. Allowed: {availableText}."
        correctAnswer: "Správna odpoveď na \"{name}\" je {valuesText}, ktorú nikdy nemôže držať. Povolené: {availableText}.",
        // [Auto-translated] "The trigger sets \"{name}\" to {valuesText}, which it can never hold. Allowed: {availableText}."
        triggerSetValue: "Spúšťač nastaví \"{name}\" na {valuesText}, čo nikdy nemôže udržať. Povolené: {availableText}.",
        // [Auto-translated] "The default row value sets \"{name}\" to {valuesText}, which it can never hold. Allowed: {availableText}."
        defaultRowValue: "Predvolená hodnota riadku nastaví \"{name}\" na {valuesText}, ktorú nikdy nemôže udržať. Povolené: {availableText}.",
        // [Auto-translated] "The default panel value sets \"{name}\" to {valuesText}, which it can never hold. Allowed: {availableText}."
        defaultPanelValue: "Predvolená hodnota panelu nastaví \"{name}\" na {valuesText}, ktorú nikdy nemôže udržať. Povolené: {availableText}.",
        // [Auto-translated] "The {prop} of \"{name}\" names \"{key}\" - no such row. Available: {availableText}."
        unknownRowKey: "{prop} z \"{name}\" pomenuje \"{key}\" – takýto riadok neexistuje. Dostupné: {availableText}.",
        // [Auto-translated] "The {prop} of \"{name}\" names \"{key}\" - no such column. Available: {availableText}."
        unknownColumnKey: "{prop} z \"{name}\" nazýva \"{key}\" – takýto stĺpec neexistuje. Dostupné: {availableText}.",
        // [Auto-translated] "The {prop} of \"{name}\" names \"{key}\" - no such template question. Available: {availableText}."
        unknownQuestionKey: "{prop} z \"{name}\" nazýva \"{key}\" – takáto šablónová otázka nie je. Dostupné: {availableText}.",
        // [Auto-translated] "The copyvalue trigger copies \"{fromName}\" into \"{setToName}\", but \"{fromName}\" holds {sourceShapeText} and \"{setToName}\" holds {targetShapeText}."
        copyValueShape: "Spúšťač copyvalue kopíruje \"{fromName}\" do \"{setToName}\", ale \"{fromName}\" drží {sourceShapeText} a \"{setToName}\" drží {targetShapeText}.",
        // [Auto-translated] "The copyvalue trigger copies \"{fromName}\" into \"{setToName}\", but no value of \"{fromName}\" is among the values \"{setToName}\" can hold. Allowed: {availableText}."
        copyValueNoOverlap: "Spúšťač copyvalue skopíruje \"{fromName}\" do \"{setToName}\", ale žiadna hodnota \"{fromName}\" nie je medzi hodnotami, ktoré \"{setToName}\" môže obsahovať. Povolené: {availableText}."
      },
      "choices/dead-source": {
        // [Auto-translated] "\"{name}\" copies its choices from \"{source}\", but no question with that name exists."
        missing: "\"{name}\" kopíruje svoje voľby z \"{source}\", ale o tomto názve nie je pochýb.",
        // [Auto-translated] "\"{name}\" copies its choices from itself."
        self: "\"{name}\" kopíruje svoje voľby od seba.",
        // [Auto-translated] "\"{name}\" copies its choices from \"{source}\" ({sourceType}), which provides neither choices nor an array of values."
        "not-a-source": "\"{name}\" kopíruje svoje voľby z \"{source}\" ({sourceType}), ktorá neposkytuje ani voľby, ani pole hodnôt.",
        // [Auto-translated] "\"{name}\" reads {prop} \"{field}\" from \"{source}\", but {sourceType} \"{source}\" has no such {fieldNoun}."
        "missing-field": "\"{name}\" číta {prop} \"{field}\" z \"{source}\", ale {sourceType} \"{source}\" nemá takéto {fieldNoun}."
      },
      "choices/duplicate": {
        // [Auto-translated] "Another item of the {prop} of \"{name}\" already has the value {valueText} - the run time keeps both items."
        duplicateValue: "Ďalšia položka {prop} \"{name}\" už má hodnotu {valueText} – čas behu zachováva obe položky.",
        // [Auto-translated] "The choices of \"{name}\" contain {valueText} while {toggleProp} is on - it collides with the built-in {specialItemText} item."
        specialItemCollision: "Voľby \"{name}\" obsahujú {valueText}, zatiaľ čo {toggleProp} je zapnuté – kolidujú s integrovanou položkou {specialItemText}."
      },
      "trigger/unknown-target": {
        // [Auto-translated] "The {trigger} trigger targets page \"{name}\", which does not exist."
        pageNotFound: "Spúšťač {trigger} cieli na stránku \"{name}\", ktorá neexistuje.",
        // [Auto-translated] "The {trigger} trigger targets \"{name}\", but {containerType} \"{root}\" has no {segmentNoun} \"{segment}\"."
        segmentNotFound: "Spúšťač {trigger} cieli na \"{name}\", ale {containerType} \"{root}\" nemá {segmentNoun} \"{segment}\".",
        // [Auto-translated] "The {trigger} trigger {verb} \"{name}\", but no {kindText} with that name exists."
        rootNotFound: "Spúšťač {trigger} {verb} \"{name}\", ale žiadny {kindText} s týmto názvom neexistuje."
      },
      "trigger/unknown-type": {
        // [Auto-translated] "The trigger type \"{type}\" is not known."
        unknownType: "Typ spúšte \"{typ}\" nie je známy.",
        // [Auto-translated] "The trigger has no type."
        noType: "Spúšť nemá typ."
      },
      "validator/unknown-type": {
        // [Auto-translated] "The validator type \"{type}\" of \"{name}\" is not known."
        unknownType: "Typ validátora \"{type}\" v \"{name}\" nie je známy.",
        // [Auto-translated] "A validator of \"{name}\" has no type."
        noType: "Validátor \"{name}\" nemá typ."
      },
      "validator/dead": {
        // [Auto-translated] "The {validatorType} validator of \"{name}\" {effectText}: {causeText} ({questionType})."
        wrongValueShape: "{validatorType} validátor pre \"{name}\" {effectText}: {causeText} ({questionType}).",
        // [Auto-translated] "The {validatorType} validator of \"{name}\" requires at least {min} and at most {max} - no answer satisfies it."
        minAboveMax: "{validatorType} validátor \"{name}\" vyžaduje aspoň {min} a maximálne {max} – žiadna odpoveď ho neuspokojí.",
        // [Auto-translated] "The answercount validator of \"{name}\" requires at least {minCount} answers, above the {selectable} choices that can be selected together."
        minCountAboveChoices: "Validátor počtu odpovedí \"{name}\" vyžaduje aspoň {minCount} odpovedí nad {selectable} možnosti, ktoré je možné vybrať spolu.",
        // [Auto-translated] "The regex validator of \"{name}\" has a pattern the engine rejects: {error}."
        invalidRegex: "Regex validátor \"{name}\" má vzor, ktorý engine odmieta: {error}.",
        // [Auto-translated] "The expression validator of \"{name}\" has no expression, so it always passes."
        emptyExpression: "Validátor výrazu \"{name}\" nemá žiadny výraz, takže vždy prejde."
      },
      "element/count-contradiction": {
        // [Auto-translated] "The {minProp} of \"{name}\" is {min}, above its {maxProp} of {max} - the run time silently adjusts one of them."
        minAboveMax: "{minProp} funkcie \"{name}\" je {min}, nad jej {maxProp} {max} – čas behu ticho upravuje jeden z nich.",
        // [Auto-translated] "The {countProp} of \"{name}\" is {count}, {direction} its {boundProp} of {bound} - the run time clamps it."
        countOutOfBounds: "{countProp} z \"{name}\" je {count}, {direction} jeho {boundProp} z {bound} – čas behu ho clampuje.",
        // [Auto-translated] "The {stepProp} of \"{name}\" is {step}, but the range it steps through ({minProp}..{maxProp}) spans only {range} - the run time clamps it."
        stepAboveRange: "{stepProp} v \"{name}\" je {step}, ale rozsah, ktorým prechádza ({minProp}.. {maxProp}) pokrýva iba {rozsah} - čas behu ho obmedzuje.",
        // [Auto-translated] "The minSelectedChoices of \"{name}\" is {min}, above the {selectable} choices that can be selected together - the question can never be answered."
        minAboveChoicesCount: "MinSelectedChoices v \"{name}\" je {min}, nad {selectable} výbermi, ktoré je možné vybrať spolu – na otázku sa nikdy nedá odpovedať."
      },
      "element/never-visible": {
        // [Auto-translated] "\"{name}\" can never become visible: its visibleIf reads {reads}, which {deadClause}, so the condition never holds."
        dependsOnDeadValue: "\"{name}\" sa nikdy nemôže stať viditeľným: je visibleIf číta {reads}, čo {deadClause}, takže podmienka nikdy neplatí."
      },
      "mask/mismatch": {
        // [Auto-translated] "The maskType \"{maskType}\" of \"{name}\" is not a known mask - the run time falls back to no mask at all."
        unknownMaskType: "Typ masky \"{maskType}\" v \"{name}\" nie je známa maska – čas behu sa vráti k tomu, že maska vôbec neexistuje.",
        // [Auto-translated] "The maskSettings of \"{name}\" set \"{key}\", which is not a property of the \"{maskType}\" mask - the run time drops it silently."
        unknownSettingsKey: "MaskNastavenia \"{name}\" nastavujú \"{key}\", čo nie je vlastnosť masky \"{maskType}\" – počas behu ju ticho zruší.",
        // [Auto-translated] "The maskSettings of \"{name}\" are set without a maskType - the run time keeps only \"saveMaskedValue\" and drops the rest."
        settingsWithoutMask: "Nastavenia masky \"{name}\" sú nastavené bez maskType – čas behu si ponechá iba \"saveMaskedValue\" a zvyšok vynechá.",
        // [Auto-translated] "The {maskType} mask of \"{name}\" applies to no input: inputType \"{inputType}\" is masked only for text and tel."
        maskInertForInputType: "Maska {maskType} pre \"{name}\" platí pre žiadny vstup: inputType \"{inputType}\" je maskovaný iba pre text a tel.",
        // [Auto-translated] "The datetime mask of \"{name}\" sets min/max without a pattern - the bounds apply to the pattern's date parts, so without one they do nothing."
        minMaxWithoutPattern: "Maska dátumového času \"{name}\" nastavuje min/max bez vzoru – hranice platia pre dátumové časti vzoru, takže bez nej sa nič nedeje.",
        // [Auto-translated] "The {maskType} mask of \"{name}\" allows at least {min} and at most {max} - no value satisfies it."
        minAboveMax: "Maska {maskType} \"{name}\" umožňuje aspoň {min} a maximálne {max} - žiadna hodnota ju nespĺňa."
      },
      "page/empty": {
        // [Auto-translated] "The dynamic panel \"{name}\" has an empty template - its panels have nothing to render."
        emptyTemplate: "Dynamický panel \"{name}\" má prázdnu šablónu – jeho panely nemajú čo renderovať.",
        // [Auto-translated] "The {kindText} \"{name}\" has no elements."
        noElements: "{kindText} \"{name}\" nemá žiadne prvky.",
        // [Auto-translated] "The {kindText} \"{name}\" has no elements that can ever render - every element is hidden, guarded by a condition that never holds, or empty."
        noRenderableElements: "{kindText} \"{name}\" nemá žiadne prvky, ktoré by sa mohli vykresliť – každý prvok je skrytý, chránený podmienkou, ktorá nikdy neplatí, alebo prázdny.",
        // [Auto-translated] "The detail elements of \"{name}\" are never shown: its detailPanelMode is \"none\", which is the default."
        detailElementsHidden: "Detailné prvky \"{name}\" sa nikdy nezobrazujú: jeho detailPanelMode je \"none\", čo je predvolené."
      }
    },
    // Clauses appended to a base message, in this order
    suffixes: {
      // [Auto-translated] "Position: {0}."
      atPosition: "Pozícia: {0}.", // {0} character offset
      // [Auto-translated] "It was built from the legacy name, operator and value properties of the trigger."
      fromLegacyTrigger: "Bol postavený z legacy názvu, operátora a hodnotových vlastností spúšťača.",
      // [Auto-translated] "Inside: {0}."
      inScope: "Vo vnútri: {0}.", // {0} name of the namespace
      // [Auto-translated] "Did you mean \"{0}\"?"
      didYouMean: "Myslel si \"{0}\"?",
      // [Auto-translated] "If it is a custom component, pass its definition to the linter to enable full analysis."
      customComponentHint: "Ak ide o vlastnú komponentu, odovzdajte jej definíciu linterovi, aby umožnil úplnú analýzu.",
      // [Auto-translated] "Register the function before linting, or list it in the linter options."
      registerFunctionHint: "Zaregistrujte funkciu pred lintingom alebo ju zapíšte v nastaveniach lintera.",
      // [Auto-translated] "A misspelled type is silently dropped at run time, and a custom trigger is not covered by the target and cycle checks."
      triggerTypeDroppedHint: "Nesprávne napísaný typ sa počas behu potichu vynechá a vlastný spúšťač nie je pokrytý cieľovými a cyklickými kontrolami.",
      // [Auto-translated] "If it is a variable set at run time, list it in the linter options."
      knownVariablesHint: "Ak je to premenná nastavená za behu, uveďte ju v nastaveniach lintera.",
      // [Auto-translated] "The loop may be unreachable if the trigger conditions never hold together - verify the expressions."
      loopMayBeUnreachable: "Slučka môže byť nedosiahnuteľná, ak sa spúšťacie podmienky nikdy nespoja – overte výrazy.",
      // [Auto-translated] "A defaultValueExpression applies only until its question is answered."
      defaultValueExpressionNote: "DefaultValueExpression platí len dovtedy, kým nie je zodpovedaná jeho otázka.",
      // [Auto-translated] "In expression: {0}"
      inExpression: "Výrazom: {0}", // {0} the expression the defect was found in
      // [Auto-translated] "Referenced in bindings."
      inBindings: "Spomínané v bindings.",
      // [Auto-translated] "Referenced in the choicesByUrl {0}."
      inChoicesByUrl: "Spomínané v choicesByUrl {0}.", // {0} the url or the path property
      // [Auto-translated] "Referenced in the \"{0}\" text."
      inText: "Spomínané v texte \"{0}\".", // {0} the localizable property the text belongs to
      // [Auto-translated] "{0}() reads that name from every entry of {1} \"{2}\"."
      functionArgInContainer: "{0} () číta toto meno z každého zápisu {1} \"{2}\".",
      // [Auto-translated] "The {0}() argument names no question, panel or page."
      functionArgStandalone: "Argument {0}() neuvádza žiadnu otázku, panel ani stránku.",
      // [Auto-translated] "The deserializer drops a key it does not know."
      deserializerDropsKey: "Deserializátor vyhodí kľúč, ktorý nepozná.",
      // [Auto-translated] "The deserializer drops a validator it cannot resolve, so nothing validates."
      validatorDroppedHint: "Deserializátor vyhodí validátor, ktorý nedokáže vyriešiť, takže nič sa neoverí.",
      // [Auto-translated] "The inputType is \"{0}\"."
      validatorInputType: "Vstupný typ je \"{0}\".",
      // [Auto-translated] "It is the data key of \"{0}\"."
      dataKeyOwner: "Je to dátový kľúč pre \"{0}\"." // {0} the element that answers under it
    },
    // The facts a contradiction rests on. {ref} is a reference as an expression writes it,
    facts: {
      // [Auto-translated] ", "
      separator: ",",
      // [Auto-translated] " and "
      and: "a",
      // [Auto-translated] "{ref} is always {value}"
      constant: "{ref} je vždy {value}",
      // [Auto-translated] "{ref} is {bounds}"
      range: "{ref} je {bounds}",
      // [Auto-translated] "at least {0}"
      atLeast: "Aspoň {0}",
      // [Auto-translated] "at most {0}"
      atMost: "maximálne {0}",
      conflict: {
        // [Auto-translated] "{ref} cannot be both {values}"
        equalValues: "{ref} nemôže byť obe {hodnoty}",
        // [Auto-translated] "{ref} cannot be {value} and not be it"
        equalAndNotEqual: "{ref} nemôže byť {value} a zároveň nebyť",
        // [Auto-translated] "{ref} cannot be empty and be {value}"
        emptyAndValue: "{ref} nemôže byť prázdny a byť {value}",
        // [Auto-translated] "{ref} cannot be empty and not empty"
        emptyAndNotEmpty: "{ref} nemôže byť prázdny ani prázdny",
        // [Auto-translated] "{ref} cannot be above {min} and below {max}"
        impossibleBounds: "{ref} nemôže byť nad {min} a pod {max}",
        // [Auto-translated] "{ref} is asked to be one of no value at all"
        emptySet: "{ref} je požiadaný, aby bol bez akejkoľvek hodnoty"
      }
    },
    // Scope hints of reference/unknown. {0} is the expression variable the hint is about.
    hints: {
      // [Auto-translated] "\"{0}.\" references are only available inside a matrix cell or a matrix detail panel."
      rowScopePrefix: "Odkazy na \"{0}.\" sú dostupné iba v matrixovej bunke alebo v maticovom detailnom paneli.",
      // [Auto-translated] "\"{0}\" is only available inside a matrix cell or a matrix detail panel."
      rowScopeStandalone: "\"{0}\" je dostupné iba v matrixovej bunke alebo v maticovom detailnom paneli.",
      // [Auto-translated] "\"{0}.\" references are only available inside a dynamic panel or a panel container."
      panelScopePrefix: "Odkazy na \"{0}.\" sú dostupné iba v dynamickom paneli alebo panelovom kontajneri.",
      // [Auto-translated] "\"{0}.\" references are only available inside a dynamic panel."
      panelSiblingPrefix: "Odkazy na \"{0}.\" sú dostupné iba v dynamickom paneli.",
      // [Auto-translated] "\"{0}\" is only available inside a dynamic panel."
      panelStandalone: "\"{0}\" je dostupné iba v dynamickom paneli.",
      // [Auto-translated] "\"{0}\" is only available inside choice, row and column conditions."
      itemScope: "\"{0}\" je dostupné len v podmienkach výberu, riadkov a stĺpcov.",
      // [Auto-translated] "\"{0}.\" references are only available inside a composite question."
      compositeScopePrefix: "Odkazy na \"{0}.\" sú dostupné iba v zloženej otázke.",
      // [Auto-translated] "\"{0}\" is not available inside an inArray filter, which runs against the item and then the survey."
      inArrayFilterScope: "\"{0}\" nie je dostupné vo vnútri inArray filtra, ktorý beží proti položke a potom prieskumu.",
      // [Auto-translated] "\"{0}\" is a column of this matrix - reference it with the row prefix."
      matrixColumn: "\"{0}\" je stĺpec tejto matice – odkazujte naň s predponou riadku.",
      // [Auto-translated] "\"{0}\" is a question of this dynamic panel - reference it with the panel prefix."
      panelQuestion: "\"{0}\" je otázka tohto dynamického panelu – odkazujte naň s predponou panel."
    },
    // Prose the linter reports as a "suggestion" instead of an identifier
    suggestions: {
      // [Auto-translated] "Set inputType: \"number\" on \"{0}\" if it collects numbers."
      setNumberInputType: "Nastavte vstupType: \"number\" na \"{0}\", ak zbiera čísla.",
      // [Auto-translated] "Use \"contains\" or \"anyof\" for multi-select values."
      useContainsOrAnyof: "Použite \"obsahuje\" alebo \"anyof\" pre viacnásobné výberové hodnoty."
    },
    // Terms the linter splices into a message as a raw code identifier
    terms: {
      containerKind: {
        // [Auto-translated] "page"
        page: "Stránka",
        // [Auto-translated] "panel"
        panel: "Panel"
      },
      // which of the three name properties shadows a built-in variable
      nameKind: {
        // [Auto-translated] "name"
        name: "Názov",
        // [Auto-translated] "valueName"
        valueName: "valueName",
        // [Auto-translated] "name"
        calculatedValue: "Názov"
      },
      // the owner of a shadowed name, when the finding carries no element type
      nameOwner: {
        // [Auto-translated] "calculated value"
        calculatedValue: "vypočítaná hodnota",
        // [Auto-translated] "element"
        default: "Prvok"
      },
      // the owner of a property, when the JSON gives it no name of its own
      owner: {
        // [Auto-translated] "the survey"
        survey: "Prieskum",
        // [Auto-translated] "the {0}"
        className: "{0}"
      },
      specialItem: {
        // [Auto-translated] "Other"
        other: "Iné",
        // [Auto-translated] "None"
        none: "Žiadna",
        // [Auto-translated] "Refuse to answer"
        refuse: "Odmietni odpovedať",
        // [Auto-translated] "Don't know"
        dontknow: "Neviem"
      },
      deadValidatorEffect: {
        // [Auto-translated] "never fires"
        neverFires: "nikdy nevystrelí",
        // [Auto-translated] "rejects every answer"
        rejectsEveryAnswer: "odmieta každú odpoveď",
        // [Auto-translated] "cannot validate"
        default: "Nemôže validovať"
      },
      // what the answer's shape does to the validator
      deadValidatorCause: {
        // [Auto-translated] "the question holds no answer to validate"
        noAnswer: "Otázka neobsahuje odpoveď na potvrdenie",
        // [Auto-translated] "a length is read off a text value, and this answer has none"
        textLength: "Dĺžka sa číta z textovej hodnoty a táto odpoveď nemá žiadnu",
        // [Auto-translated] "the answer is not a number and never can be"
        notANumber: "Odpoveď nie je číslo a nikdy nemôže byť",
        // [Auto-translated] "a number never matches an e-mail address"
        numberVsEmail: "Číslo sa nikdy nezhoduje s e-mailovou adresou",
        // [Auto-translated] "the answer is not a list of values"
        notAList: "Odpoveď nie je zoznam hodnôt",
        // [Auto-translated] "the answer is not a value it can check"
        default: "Odpoveď nie je hodnota, ktorú môže skontrolovať"
      },
      valueShape: {
        // [Auto-translated] "an array"
        array: "pole",
        // [Auto-translated] "an object"
        object: "objekt"
      },
      dropdownRowSharer: {
        // [Auto-translated] "a row of matrix"
        matrix: "riadok matice",
        // [Auto-translated] "an item of multipletext"
        multipletext: "položka s viacerými textami",
        // [Auto-translated] "a row or item of a question"
        default: "riadok alebo položka otázky"
      },
      sharedValueShape: {
        // [Auto-translated] "an array of objects"
        records: "pole objektov",
        // [Auto-translated] "an object"
        object: "objekt",
        // [Auto-translated] "a plain value"
        plain: "Čistá hodnota",
        // [Auto-translated] "a value"
        default: "Hodnota"
      },
      // the shapes the two ends of a copyvalue trigger hold
      copyShape: {
        // [Auto-translated] "an array of selected values"
        array: "pole vybraných hodnôt",
        // [Auto-translated] "a single value"
        scalar: "jediná hodnota",
        // [Auto-translated] "a value"
        default: "Hodnota"
      },
      // whether a row/panel count falls below its minimum or above its maximum
      countDirection: {
        // [Auto-translated] "below"
        below: "nižšie",
        // [Auto-translated] "above"
        above: "vyššie"
      },
      // the verb of element/never-visible, by the number of questions the condition reads
      deadValueClause: {
        // [Auto-translated] "is never visible and never receives a value"
        one: "nikdy nie je viditeľný a nikdy nedostáva hodnotu",
        // [Auto-translated] "are never visible and never receive a value"
        many: "nikdy nie sú viditeľné a nikdy nedostávajú hodnotu"
      },
      targetKind: {
        // [Auto-translated] "question"
        question: "Otázka",
        // [Auto-translated] "question or variable"
        questionvalue: "Otázka alebo premenná",
        // [Auto-translated] "page"
        page: "Stránka"
      },
      triggerVerb: {
        // [Auto-translated] "reads"
        fromName: "číta",
        // [Auto-translated] "navigates to"
        gotoName: "naviguje na",
        // [Auto-translated] "sets"
        default: "Súpravy"
      },
      // no "operator" table on purpose: an operator stays the identifier the JSON spells,
      sourceField: {
        // [Auto-translated] "template question"
        paneldynamic: "Otázka na šablónu",
        // [Auto-translated] "column"
        default: "Stĺpec"
      },
      // the noun for the container level an unknown trigger-target segment belongs to
      segmentNoun: {
        // [Auto-translated] "template question"
        paneldynamic: "Otázka na šablónu",
        // [Auto-translated] "column"
        matrixdynamic: "Stĺpec",
        // [Auto-translated] "item"
        multipletext: "Položka",
        // [Auto-translated] "row"
        matrix: "Rad",
        // [Auto-translated] "row"
        matrixdropdownRow: "Rad",
        // [Auto-translated] "column"
        matrixdropdownColumn: "Stĺpec",
        // [Auto-translated] "field"
        default: "Pole"
      }
    }
  },
  // Localized default JSON for new questions (see settings.toolbox.defaultJSON)
  defaultJson: {
    choices: [
      {
        value: "item1",
        // "Item 1"
        text: "Položka 1"
      },
      {
        value: "item2",
        // "Item 2"
        text: "Položka 2"
      },
      {
        value: "item3",
        // "Item 3"
        text: "Položka 3"
      }
    ],
    columns: [
      {
        value: "column1",
        // "Column 1"
        text: "Stĺpec 1"
      },
      {
        value: "column2",
        // "Column 2"
        text: "Stĺpec 2"
      },
      {
        value: "column3",
        // "Column 3"
        text: "Stĺpec 3"
      }
    ],
    rows: [
      {
        value: "row1",
        // "Row 1"
        text: "Riadok 1"
      },
      {
        value: "row2",
        // "Row 2"
        text: "Riadok 2"
      }
    ],
    matrixColumns: [
      {
        name: "column1",
        // "Column 1"
        title: "Stĺpec 1"
      },
      {
        name: "column2",
        // "Column 2"
        title: "Stĺpec 2"
      },
      {
        name: "column3",
        // "Column 3"
        title: "Stĺpec 3"
      }
    ]
  },
  expressionFunctions: {
    age: {
      // [Auto-translated] "Calculates the number of full years since a birth date."
      description: "Vypočíta počet celých rokov od dátumu narodenia.",
      params: {
        // [Auto-translated] "The date of birth, usually read from a question such as {birthdate}."
        birthdate: "Dátum narodenia, zvyčajne sa číta z otázky ako {dátum narodenia}."
      }
    },
    avg: {
      // [Auto-translated] "Calculates the average of numbers provided individually or in arrays."
      description: "Vypočíta priemer čísel poskytnutých jednotlivo alebo v poliach.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to average."
        values: "Jednotlivé čísla alebo polia čísel na spriemerovanie."
      }
    },
    avgInArray: {
      // [Auto-translated] "Calculates the average of the numbers from a specified data field in a collection of items."
      description: "Vypočíta priemer čísel zo zadaného dátového poľa v kolekcii položiek.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "Kolekcia položiek na čítanie, ako napríklad odpoveď Multi-Select Matrix, Dynamic Matrix alebo Dynamic Panel označená ako '{orders}'.",
        // [Auto-translated] "The quoted name of the data field to average, such as a matrix column or panel question named `'quantity'`."
        valueField: "Úvodzovkový názov dátového poľa na priemer, napríklad maticový stĺpec alebo panelová otázka s názvom \"quantity\".",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`."
        filter: "Výraz, ktorý vyberá položky podľa hodnôt ich polí, napríklad '{price} > 0'."
      }
    },
    count: {
      // [Auto-translated] "Counts individual values and array items together, including items in nested arrays. Skips `null` and `undefined`."
      description: "Počíta jednotlivé hodnoty a položky poľa spolu, vrátane položiek vo vnorených poliach. Preskočí 'null' a 'undefined'.",
      params: {
        // [Auto-translated] "Individual values or arrays of values to count."
        values: "Jednotlivé hodnoty alebo polia hodnôt na počítanie."
      }
    },
    countInArray: {
      // [Auto-translated] "Counts how many items have a nonempty value in the specified data field."
      description: "Počíta, koľko položiek má v zadanom dátovom poli neprázdnu hodnotu.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "Kolekcia položiek na čítanie, ako napríklad odpoveď Multi-Select Matrix, Dynamic Matrix alebo Dynamic Panel označená ako '{orders}'.",
        // [Auto-translated] "The quoted name of the data field to check for a value, such as a matrix column or panel question named `'quantity'`."
        valueField: "Úvodzovkový názov dátového poľa, ktoré sa má skontrolovať na hodnotu, napríklad matica, stĺpec alebo panel s názvom \"quantity\".",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`."
        filter: "Výraz, ktorý vyberá položky podľa hodnôt ich polí, napríklad '{price} > 0'."
      }
    },
    currentDate: {
      // [Auto-translated] "Returns the current date and time."
      description: "Vracia aktuálny dátum a čas."
    },
    currentYear: {
      // [Auto-translated] "Obsolete. Use the year() function instead."
      description: "Zastarané. Použi namiesto toho funkciu year()."
    },
    dateAdd: {
      // [Auto-translated] "Shifts a date by a given number of time units."
      description: "Posúva dátum o určitý počet časových jednotiek.",
      params: {
        // [Auto-translated] "The date to shift."
        date: "Dátum na zmenu.",
        // [Auto-translated] "Number of units to add. Use a negative number to subtract."
        numberToAdd: "Počet jednotiek na sčítanie. Použite záporné číslo na odčítanie.",
        // [Auto-translated] "Unit to add or subtract. Use 'days' (default), 'hours', 'minutes', 'seconds', 'months', or 'years'."
        interval: "Jednotka na sčítanie alebo odčítanie. Použite 'dni' (predvolené), 'hodiny', 'minúty', 'sekundy', 'mesiace' alebo 'roky'."
      }
    },
    dateDiff: {
      // [Auto-translated] "Measures the difference between two dates in the requested unit."
      description: "Meria rozdiel medzi dvoma dátumami v požadovanej jednotke.",
      params: {
        // [Auto-translated] "The start date for the comparison."
        fromDate: "Dátum začiatku porovnania.",
        // [Auto-translated] "The end date for the comparison."
        toDate: "Dátum ukončenia porovnania.",
        // [Auto-translated] "Unit of the result. Use 'days' (default), 'hours', 'minutes', 'seconds', 'months', or 'years'."
        interval: "Jednotka výsledku. Použite 'dni' (predvolené), 'hodiny', 'minúty', 'sekundy', 'mesiace' alebo 'roky'."
      }
    },
    day: {
      // [Auto-translated] "Extracts the day of the month from a date as a number from 1 to 31."
      description: "Vyberie deň v mesiaci z dátumu ako číslo od 1 do 31.",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "Hodnota dátumu, napríklad {startDate}. Používa dnešný dátum, ak je vynechaný alebo prázdny."
      }
    },
    diffDays: {
      // [Auto-translated] "Obsolete. Use the diffDays() function instead."
      description: "Zastarané. Použite namiesto toho funkciu diffDays()."
    },
    displayValue: {
      // [Auto-translated] "Looks up the display text for a question's answer."
      description: "Vyhľadá zobrazený text pre odpoveď na otázku.",
      params: {
        // [Auto-translated] "The quoted name of the question, such as 'q1'."
        questionName: "Citovaný názov otázky, napríklad 'q1'.",
        // [Auto-translated] "The answer to look up, such as a choice's stored value. Uses the current answer if omitted or empty."
        value: "Odpoveď, ktorú treba vyhľadať, napríklad uložená hodnota voľby. Používa aktuálnu odpoveď, ak je vynechaná alebo prázdna."
      }
    },
    getComment: {
      // [Auto-translated] "Returns the comment a respondent entered for a question: the one of a given choice, or of the 'Other' item and the question comment."
      description: "Vracia komentár, ktorý respondent zadal k otázke: komentár k danej voľbe alebo k položke 'Iné' a komentáru k otázke.",
      params: {
        // [Auto-translated] "Quoted: 'q1'"
        questionName: "Citované: 'q1'"
      }
    },
    getDate: {
      // [Auto-translated] "Converts a value to a JavaScript Date."
      description: "Konvertuje hodnotu na JavaScript dátum.",
      params: {
        // [Auto-translated] "A date question's answer or a date string, such as '2026-01-15'."
        value: "Odpoveď na otázku s dátumom alebo reťazec dátumu, napríklad '2026-01-15'."
      }
    },
    getYear: {
      // [Auto-translated] "Obsolete. Use the year() function instead."
      description: "Zastarané. Použi namiesto toho funkciu year()."
    },
    hasValue: {
      // [Auto-translated] "Returns true when the survey data holds the key, even when its value is empty (\"\", null, {} or []), and false when the key is missing."
      description: "Vracia true, keď údaje prieskumu obsahujú kľúč, aj keď je jeho hodnota prázdna (\"\", null, {} alebo []), a false, keď kľúč chýba.",
      params: {
        // [Auto-translated] "A value name or a path, quoted: 'q1', 'panel.q1', 'matrix.row1.col1'"
        name: "Názov hodnoty alebo cesta, citované: 'q1', 'panel.q1', 'matrix.row1.col1'"
      }
    },
    iif: {
      // [Auto-translated] "Chooses between two values based on a condition."
      description: "Vyberá medzi dvoma hodnotami na základe podmienky.",
      params: {
        // [Auto-translated] "An expression that determines which value to return."
        condition: "Výraz, ktorý určuje, ktorú hodnotu vrátiť.",
        // [Auto-translated] "The result when the condition is truthy."
        valueIfTrue: "Výsledok, keď je podmienka pravdivá.",
        // [Auto-translated] "The result when the condition is falsy."
        valueIfFalse: "Výsledok, keď je podmienka nepravdivá."
      }
    },
    isContainerReady: {
      // [Auto-translated] "Returns true if every question in the specified page or panel passes validation."
      description: "Vracia true, ak každá otázka na zadanej stránke alebo paneli prejde validáciou.",
      params: {
        // [Auto-translated] "The quoted name of the page or panel to validate, such as 'page1'."
        nameOfPanelOrPage: "Úvodzovkový názov stránky alebo panela, ktorý sa má overiť, napríklad 'page1'."
      }
    },
    isDisplayMode: {
      // [Auto-translated] "Returns true when the survey is in read-only display mode or preview mode."
      description: "Vracia true, keď je prieskum v režime zobrazenia iba na čítanie alebo v režime náhľadu."
    },
    max: {
      // [Auto-translated] "Finds the largest number among individual arguments and array items."
      description: "Nájde najväčší počet medzi jednotlivými argumentmi a položkami poľa.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to compare."
        values: "Jednotlivé čísla alebo polia čísel na porovnanie."
      }
    },
    maxInArray: {
      // [Auto-translated] "Finds the largest number in a data field. Returns that number or a value from another field in the same item."
      description: "Nájde najväčšie číslo v dátovom poli. Vráti toto číslo alebo hodnotu z iného poľa v tej istej položke.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "Kolekcia položiek na čítanie, ako napríklad odpoveď Multi-Select Matrix, Dynamic Matrix alebo Dynamic Panel označená ako '{orders}'.",
        // [Auto-translated] "The quoted name of the data field to compare, such as a matrix column or panel question named `'price'`."
        valueField: "Citovaný názov dátového poľa na porovnanie, napríklad maticová stĺpec alebo panelová otázka s názvom \"cena\".",
        // [Auto-translated] "A quoted data field name or a filter expression. If you pass a field name, the result comes from the item with the largest number."
        returnFieldOrFilter: "Názov dátového poľa v úvodzovkách alebo filtračný výraz. Ak zadáte názov poľa, výsledok pochádza z položky s najväčším číslom.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`. Use this parameter when `returnFieldOrFilter` specifies a data field."
        filter: "Výraz, ktorý vyberá položky podľa hodnôt ich polí, napríklad '{price} > 0'. Použite tento parameter, keď 'returnFieldOrFilter' určuje dátové pole."
      }
    },
    min: {
      // [Auto-translated] "Finds the smallest number among individual arguments and array items."
      description: "Nájde najmenšie číslo medzi jednotlivými argumentmi a položkami poľa.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to compare."
        values: "Jednotlivé čísla alebo polia čísel na porovnanie."
      }
    },
    minInArray: {
      // [Auto-translated] "Finds the smallest number in a data field. Returns that number or a value from another field in the same item."
      description: "Nájde najmenšie číslo v dátovom poli. Vráti toto číslo alebo hodnotu z iného poľa v tej istej položke.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "Kolekcia položiek na čítanie, ako napríklad odpoveď Multi-Select Matrix, Dynamic Matrix alebo Dynamic Panel označená ako '{orders}'.",
        // [Auto-translated] "The quoted name of the data field to compare, such as a matrix column or panel question named `'price'`."
        valueField: "Citovaný názov dátového poľa na porovnanie, napríklad maticová stĺpec alebo panelová otázka s názvom \"cena\".",
        // [Auto-translated] "A quoted data field name or a filter expression. If you pass a field name, the result comes from the item with the smallest number."
        returnFieldOrFilter: "Názov dátového poľa v úvodzovkách alebo filtračný výraz. Ak odovzdáte názov poľa, výsledok pochádza z položky s najmenším číslom.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`. Use this parameter when `returnFieldOrFilter` specifies a data field."
        filter: "Výraz, ktorý vyberá položky podľa hodnôt ich polí, napríklad '{price} > 0'. Použite tento parameter, keď 'returnFieldOrFilter' určuje dátové pole."
      }
    },
    month: {
      // [Auto-translated] "Extracts the month from a date as a number from 1 (January) to 12 (December)."
      description: "Vyberie mesiac z dátumu ako číslo od 1 (január) do 12 (december).",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "Hodnota dátumu, napríklad {startDate}. Používa dnešný dátum, ak je vynechaný alebo prázdny."
      }
    },
    propertyValue: {
      // [Auto-translated] "Obsolete. Use a property reference such as `{$q1.visible}` instead."
      description: "Zastarané. Použite namiesto toho referenciu vlastnosti, napríklad '{$q 1.visible}'.",
      params: {
        // [Auto-translated] "The quoted name of the question, such as 'q1'."
        questionName: "Citovaný názov otázky, napríklad 'q1'.",
        // [Auto-translated] "The quoted name of the property to read, such as 'visible'."
        propertyName: "Úvodzovkový názov vlastnosti, ktorú chcete čítať, napríklad 'visible'."
      }
    },
    round: {
      // [Auto-translated] "Rounds a number to the nearest value at the specified precision."
      description: "Zaokrúhľuje číslo na najbližšiu hodnotu s určenou presnosťou.",
      params: {
        // [Auto-translated] "The number to round."
        num: "Číslo, ktoré sa zaokrúhľuje.",
        // [Auto-translated] "Number of decimal places. Defaults to 0 for rounding to a whole number."
        precision: "Počet desatinných miest. Predvolene 0 pre zaokrúhľovanie na celé číslo."
      }
    },
    substring: {
      // [Auto-translated] "Extracts a portion of text using zero-based character positions."
      description: "Extrahuje časť textu pomocou pozícií znakov založených na nule.",
      params: {
        // [Auto-translated] "The text to extract from. Numbers are converted to strings before characters are extracted."
        text: "Text, z ktorého sa má extrahovať. Čísla sa pred extrakciou znakov konvertujú na reťazce.",
        // [Auto-translated] "Zero-based position of the first character to include."
        start: "Nulová pozícia prvého znaku, ktorý sa zahrnie.",
        // [Auto-translated] "Zero-based position of the first character to leave out. Defaults to the end of the text."
        end: "Nulová pozícia prvého znaku, ktorý sa má vynechať. Predvolene na konci textu."
      }
    },
    sum: {
      // [Auto-translated] "Adds numbers from individual arguments and arrays, including nested arrays."
      description: "Pridáva čísla z jednotlivých argumentov a polí, vrátane vnorených polí.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to add."
        values: "Jednotlivé čísla alebo polia čísel na sčítanie."
      }
    },
    sumInArray: {
      // [Auto-translated] "Adds the numbers from a specified data field in a collection of items."
      description: "Sčíta čísla zo zadaného dátového poľa v kolekcii položiek.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "Kolekcia položiek na čítanie, ako napríklad odpoveď Multi-Select Matrix, Dynamic Matrix alebo Dynamic Panel označená ako '{orders}'.",
        // [Auto-translated] "The quoted name of the data field to sum, such as a matrix column or panel question named `'total'`."
        dataFieldName: "Úvodzovkový názov dátového poľa, ktoré sa má sčítať, napríklad maticová stĺpcová alebo panelová otázka s názvom \"total\".",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`."
        filter: "Výraz, ktorý vyberá položky podľa hodnôt ich polí, napríklad '{price} > 0'."
      }
    },
    today: {
      // [Auto-translated] "Returns today's date with the time set to `00:00:00.000`. You can add or subtract days."
      description: "Vráti dnešný dátum s časom nastaveným na '00:00:00.000'. Môžete pridávať alebo odoberať dni.",
      params: {
        // [Auto-translated] "Days to shift from today. Defaults to 0. Use -1 for yesterday."
        daysToAdd: "Počet dní sa posunie od dneška. Predvolene 0. Použite -1 pre včerajšok."
      }
    },
    trunc: {
      // [Auto-translated] "Discards digits beyond the specified number of decimal places."
      description: "Zahadzuje číslice nad zadaný počet desatinných miest.",
      params: {
        // [Auto-translated] "The number to truncate."
        num: "Číslo, ktoré treba skrátiť.",
        // [Auto-translated] "Number of decimal places to keep. Defaults to 0 to keep only the integer part."
        precision: "Počet desatinných miest na zachovanie. Predvolene 0, aby sa zachovala iba celočíselná časť."
      }
    },
    weekday: {
      // [Auto-translated] "Extracts the day of the week from a date as a number from 0 (Sunday) to 6 (Saturday)."
      description: "Vyberie deň v týždni z dátumu ako číslo od 0 (nedeľa) do 6 (sobota).",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "Hodnota dátumu, napríklad {startDate}. Používa dnešný dátum, ak je vynechaný alebo prázdny."
      }
    },
    year: {
      // [Auto-translated] "Extracts the calendar year from a date."
      description: "Vyberá kalendárny rok z dátumu.",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "Hodnota dátumu, napríklad {startDate}. Používa dnešný dátum, ak je vynechaný alebo prázdny."
      }
    }
  }
};

setupLocale({ localeCode: "sk", strings: skStrings });