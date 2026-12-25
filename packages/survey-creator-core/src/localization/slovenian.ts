import { setupLocale } from "survey-creator-core";

export var slStrings = {
  // survey templates
  survey: {
    // "Duplicate"
    duplicate: "Dvojnik"
  },
  // Creator tabs
  tabs: {
    // "Preview"
    preview: "Predogled",
    // "Themes"
    theme: "Teme",
    // "Translations"
    translation: "Prevodi",
    // "Designer"
    designer: "Oblikovalec",
    // "JSON Editor"
    json: "Urejevalnik JSON",
    // "Logic"
    logic: "Logika"
  },
  // Question types
  qt: {
    // "Default"
    default: "Privzeto",
    // "Checkboxes"
    checkbox: "Potrditvena polja",
    // "Long Text"
    comment: "Dolgo besedilo",
    // [Auto-translated] "Rich Text"
    richtext: "Bogato besedilo",
    // "Image Picker"
    imagepicker: "Izbirnik slik",
    // "Ranking"
    ranking: "Uvrstitev",
    // "Image"
    image: "Slika",
    // "Dropdown"
    dropdown: "Spustni meni",
    // "Multi-Select Dropdown"
    tagbox: "Spustni meni za več izbir",
    // "File Upload"
    file: "Nalaganje datoteke",
    // [Auto-translated] "HTML"
    html: "HTML",
    // "Single-Select Matrix"
    matrix: "Matrika z eno izbiro",
    // [Auto-translated] "Multi-Select Matrix"
    matrixdropdown: "Večkratna izbira matrike",
    // "Dynamic Matrix"
    matrixdynamic: "Dinamična matrica",
    // "Multiple Textboxes"
    multipletext: "Več besedilnih polj",
    // [Auto-translated] "Panel"
    panel: "Panel",
    // "Dynamic Panel"
    paneldynamic: "Dinamična plošča",
    // "Radio Button Group"
    radiogroup: "Skupina radijskih gumbov",
    // "Rating Scale"
    rating: "Ocenjevalna lestvica",
    // [Auto-translated] "Slider"
    slider: "Drsnik",
    // "Single-Line Input"
    text: "Enovrstični vnos",
    // "Yes/No (Boolean)"
    boolean: "Da/Ne (logično)",
    // "Expression (read-only)"
    expression: "Izraz (samo za branje)",
    // "Signature"
    signaturepad: "Podpis",
    // [Auto-translated] "Filter"
    filter: "Filter",
    // "Button Group"
    buttongroup: "Skupina gumbov"
  },
  toolboxCategories: {
    // "General"
    general: "Splošno",
    // "Choice Questions"
    choice: "Izbirna vprašanja",
    // "Text Input Questions"
    text: "Vprašanja za vnos besedila",
    // "Containers"
    containers: "Zabojniki",
    // "Matrix Questions"
    matrix: "Matrična vprašanja",
    // [Auto-translated] "Misc"
    misc: "Razno"
  },
  // Strings in SurveyJS Creator
  ed: {
    // "Default ({0})"
    defaultLocale: "Privzeto ({0})",
    // "Settings"
    settings: "Nastavitve",
    // "Open settings"
    settingsTooltip: "Odprite nastavitve",
    // "Survey Settings"
    surveySettings: "Nastavitve ankete",
    // "Survey settings"
    surveySettingsTooltip: "Nastavitve ankete",
    // "Theme Settings"
    themeSettings: "Nastavitve teme",
    // "Theme settings"
    themeSettingsTooltip: "Nastavitve teme",
    // "Creator Settings"
    creatorSettingTitle: "Nastavitve ustvarjalca",
    // "Show Panel"
    showPanel: "Pokaži ploščo",
    // "Hide Panel"
    hidePanel: "Skrij ploščo",
    // "Select previous"
    prevSelected: "Izberite prejšnji",
    // "Select next"
    nextSelected: "Izberite Naprej",
    // "Focus previous"
    prevFocus: "Osredotoči se na prejšnje",
    // "Focus next"
    nextFocus: "Osredotočite se na naslednjega",
    // "Survey"
    surveyTypeName: "Anketa",
    // "Page"
    pageTypeName: "Stran",
    // "page"
    newPageName: "stran",
    // "question"
    newQuestionName: "vprašanje",
    // [Auto-translated] "panel"
    newPanelName: "Panel",
    // "Preview Survey Again"
    testSurveyAgain: "Spet predogled ankete",
    // "You had to navigate to"
    navigateToMsg: "Morali ste navigirati do",
    // "Save Survey"
    saveSurvey: "Shrani anketo",
    // "Save Survey"
    saveSurveyTooltip: "Shrani anketo",
    // "Save Theme"
    saveTheme: "Shrani temo",
    // "Save Theme"
    saveThemeTooltip: "Shrani temo",
    // "Hide errors"
    jsonHideErrors: "Skrij napake",
    // "Show errors"
    jsonShowErrors: "Pokaži napake",
    // [Auto-translated] "Fix error"
    jsonFixError: "Popravi napako",
    // [Auto-translated] "The survey JSON must be an object."
    jsonRootNotObject: "Survey JSON mora biti predmet.",
    // "Undo"
    undo: "Razveljavi",
    // "Redo"
    redo: "Ponovi",
    // "Expand"
    expandTooltip: "Razširi",
    // "Collapse"
    collapseTooltip: "Strni",
    // "Expand All"
    expandAllTooltip: "Razširi vse",
    // [Auto-translated] "Collapse All"
    collapseAllTooltip: "Zruši vse",
    // "Zoom In"
    zoomInTooltip: "Povečaj",
    // "Zoom to 100%"
    zoom100Tooltip: "100%",
    // "Zoom Out"
    zoomOutTooltip: "Pomanjšaj",
    // "Lock expand/collapse state for questions"
    lockQuestionsTooltip: "Zakleni stanje razširitve/strnitve za vprašanja",
    // "Show more"
    showMoreChoices: "Pokaži več",
    // "Show less"
    showLessChoices: "Pokaži manj",
    // [Auto-translated] "Unknown function: \"{0}\"."
    expressionUnknownFunction: "Neznana funkcija: \"{0}\".",
    // [Auto-translated] "Unknown functions: \"{0}\"."
    expressionUnknownFunctions: "Neznane funkcije: \"{0}\".",
    // [Auto-translated] "Unknown variable: \"{0}\"."
    expressionUnknownVariable: "Neznana spremenljivka: \"{0}\".",
    // [Auto-translated] "Unknown variables: \"{0}\"."
    expressionUnknownVariables: "Neznane spremenljivke: \"{0}\".",
    // [Auto-translated] "Syntax error."
    expressionSyntaxError: "Sintaktična napaka.",
    // [Auto-translated] "Semantic error."
    expressionSemanticsError: "Semantična napaka.",
    // [Auto-translated] "Did you mean {0}?"
    expressionDidYouMean: "Si mislil {0}?",
    // [Auto-translated] "Insert question or variable"
    expressionInsertVariable: "Vstavi vprašanje ali spremenljivko",
    // [Auto-translated] "Insert function"
    expressionInsertFunction: "Funkcija vstavljanja",
    // [Auto-translated] "Type to search..."
    expressionPickerSearchPlaceholder: "Vnesite za iskanje...",
    // [Auto-translated] "Suggestions"
    expressionSuggestions: "Predlogi",
    // [Auto-translated] "Returns: {0}"
    expressionFunctionReturns: "Vračila: {0}", // {0} the function's return type
    // [Auto-translated] "Show details"
    expressionShowDetails: "Prikaži podrobnosti",
    // [Auto-translated] "Hide details"
    expressionHideDetails: "Skrij podrobnosti",
    // "Toolbox"
    toolbox: "Orodjarna",
    // [Auto-translated] "Search"
    toolboxSearch: "Iskanje",
    // "Type to search..."
    toolboxFilteredTextPlaceholder: "Vnesite za iskanje...",
    // "No results found"
    toolboxNoResultsFound: "Ni najdenih rezultatov",
    // [Auto-translated] "No properties to display"
    propertyGridEmptySurveyText: "Brez lastnosti za prikaz",
    // "Type to search..."
    propertyGridFilteredTextPlaceholder: "Vnesite za iskanje...",
    // "No results found"
    propertyGridNoResultsFound: "Ni najdenih rezultatov",
    // "Start configuring your form"
    propertyGridPlaceholderTitle: "Začnite s konfiguracijo obrazca",
    // "Click any category icon to explore survey settings. Additional settings will become available once you add a survey element to the design surface."
    propertyGridPlaceholderDescription: "Kliknite katero koli ikono kategorije za raziskovanje nastavitev ankete. Dodatne nastavitve bodo na voljo, ko dodate element ankete na oblikovno površino.",
    // "Survey Results "
    surveyResults: "Rezultati ankete",
    // "As Table"
    surveyResultsTable: "Kot tabela",
    // "As JSON"
    surveyResultsJson: "Kot JSON",
    // "Question Title"
    resultsTitle: "Naslov vprašanja",
    // "Question Name"
    resultsName: "Ime vprašanja",
    // "Answer Value"
    resultsValue: "Vrednost odgovora",
    // "Display Value"
    resultsDisplayValue: "Prikazana vrednost",
    // "Modified"
    modified: "Spremenjeno",
    // "Saving"
    saving: "Shranjevanje",
    // "Saved"
    saved: "Shranjeno",
    // "Error! Editor content is not saved."
    saveError: "Napaka! Vsebina urejevalnika ni shranjena.",
    // "Theme Settings"
    themePropertyGridTitle: "Nastavitve teme",
    // [Auto-translated] "Add Language"
    addLanguageTooltip: "Dodajanje jezika",
    // "Languages"
    translationLanguages: "Jeziki",
    // "Are you certain you wish to delete all strings for this language?"
    translationDeleteLanguage: "Ste prepričani, da želite izbrisati vse nize za ta jezik?",
    // "Select language to translate"
    translationAddLanguage: "Izberite jezik za prevod",
    // "All Strings"
    translationShowAllStrings: "Vsi nizi",
    // "Used Strings Only"
    translationShowUsedStringsOnly: "Samo uporabljeni nizi",
    // [Auto-translated] "Used Strings"
    translationUsedStrings: "Uporabljene strune",
    // [Auto-translated] "Strings to show"
    translationStringsFilter: "Nizi za prikaz",
    // "All Pages"
    translationShowAllPages: "Vse strani",
    // "No strings to translate. Please change the filter."
    translationNoStrings: "Ni nizov za prevod. Spremenite filter.",
    // "Export to CSV"
    translationExportToSCVButton: "Izvozi v CSV",
    // "Import from CSV"
    translationImportFromSCVButton: "Uvozi iz CSV",
    // "Auto-translate All"
    translateUsigAI: "Samodejno prevedi vse",
    // "Translate from: "
    translateUsigAIFrom: "Prevedi iz: ",
    // [Auto-translated] "Translate remaining strings"
    translateRemainingStrings: "Prevedi preostale nize",
    // "Untranslated strings"
    translationDialogTitle: "Neprevedeni nizi",
    // "Merge {0} with default locale"
    translationMergeLocaleWithDefault: "Združi {0} s privzetim jezikom",
    // "Translation..."
    translationPlaceHolder: "Prevod...",
    // "Source: "
    translationSource: "Vir: ",
    // "Target: "
    translationTarget: "Cilj: ",
    // [Auto-translated] "Element"
    translationColumnElement: "Element",
    // [Auto-translated] "String"
    translationColumnString: "Struna",
    // [Auto-translated] "Source language"
    translationSourceLanguage: "Izvorni jezik",
    // [Auto-translated] "Target language"
    translationTargetLanguage: "Ciljni jezik",
    // [Auto-translated] "{0} of {1} strings translated"
    translationProgress: "{0} {1} prevedenih nizov",
    // [Auto-translated] "Are you certain you wish to delete all translated strings for the selected language?"
    translationClearProgress: "Ste prepričani, da želite izbrisati vse prevedene nize za izbrani jezik?",
    // [Auto-translated] "Form"
    translationSideBySideViewForm: "Oblika",
    // [Auto-translated] "Grid"
    translationSideBySideViewGrid: "Mreža",
    // [Auto-translated] "View"
    translationView: "Poglej",
    // [Auto-translated] "Translate Manually"
    translationTranslateManually: "Ročni prevod",
    // [Auto-translated] "Clear All"
    translationClearAll: "Počisti vse",
    // [Auto-translated] "Clear all translations for {0}?"
    translationClearAllTitle: "Počistiti vse prevode za {0}?",
    // [Auto-translated] "You can restore these translations with Undo."
    translationClearAllMessage: "Te prevode lahko obnovite z ukazom »Razveljavi«.",
    // [Auto-translated] "Actions"
    translationActions: "Dejanja",
    // [Auto-translated] "Download as CSV"
    translationDownloadCSV: "Prenesi kot CSV",
    // [Auto-translated] "Translate strings"
    translateStrings: "Prevajaj nize",
    // [Auto-translated] "Survey Strings"
    translationSurveyStrings: "Pregledni nizi",
    // [Auto-translated] "No strings to translate"
    translationStateNothingToTranslate: "Brez obveznosti za prevajanje",
    // [Auto-translated] "All strings are translated"
    translationStateAllTranslated: "Vsi nizi so prevedeni",
    // [Auto-translated] "{0} strings are not translated"
    translationStateUntranslated: "{0} nizi niso prevedeni",
    // "YouTube links are not supported."
    translationYouTubeNotSupported: "Povezave do YouTuba niso podprte.",
    // "Export"
    themeExportButton: "Izvoz",
    // "Import"
    themeImportButton: "Uvoz",
    // "Export"
    surveyJsonExportButton: "Izvoz",
    // "Import"
    surveyJsonImportButton: "Uvoz",
    // "Copy to clipboard"
    surveyJsonCopyButton: "Kopiraj v odložišče",
    // [Auto-translated] "Format JSON"
    surveyJsonFormatButton: "Format JSON",
    // "Reset theme settings to default"
    themeResetButton: "Ponastavi nastavitve teme na privzete",
    // "Do you really want to reset the theme? All your customizations will be lost."
    themeResetConfirmation: "Ali res želite ponastaviti temo? Vse vaše prilagoditve bodo izgubljene.",
    // "Yes, reset the theme"
    themeResetConfirmationOk: "Da, ponastavi temo",
    // "Add Question"
    addNewQuestion: "Dodaj vprašanje",
    // [Auto-translated] "Select question type"
    selectQuestionType: "Izberite vrsto vprašanja",
    // "Select page..."
    selectPage: "Izberite stran...",
    // "Choices are copied from"
    carryForwardChoicesCopied: "Možnosti so kopirane iz",
    // "Choices are loaded from a web service."
    choicesLoadedFromWebText: "Možnosti so naložene iz spletne storitve.",
    // "Go to settings"
    choicesLoadedFromWebLinkText: "Pojdi na nastavitve",
    // "Preview of loaded choice options"
    choicesLoadedFromWebPreviewTitle: "Predogled naloženih možnosti izbire",
    // [Auto-translated] "Edit expression"
    expressionBannerLinkText: "Izraz za urejanje",
    // "HTML content will be here."
    htmlPlaceHolder: "Tukaj bo HTML vsebina.",
    // "Drop a question from the toolbox here."
    panelPlaceHolder: "Sem povlecite vprašanje iz orodjarne.",
    // "The survey is empty. Drag an element from the toolbox or click the button below."
    surveyPlaceHolder: "Anketa je prazna. Povlecite element iz orodjarne ali kliknite spodnji gumb.",
    // "The page is empty. Drag an element from the toolbox or click the button below."
    pagePlaceHolder: "Stran je prazna. Povlecite element iz orodjarne ali kliknite spodnji gumb.",
    // "Drag and drop an image here or click the button below and choose an image to upload"
    imagePlaceHolder: "Povlecite in spustite sliko sem ali kliknite spodnji gumb in izberite sliko za nalaganje.",
    // "Click the \"Add Question\" button below to start creating your form."
    surveyPlaceHolderMobile: "Kliknite gumb \"Dodaj vprašanje\" spodaj, da začnete ustvarjati svoj obrazec.",
    // "Your form is empty"
    surveyPlaceholderTitle: "Vaš obrazec je prazen",
    // "Your form is empty"
    surveyPlaceholderTitleMobile: "Vaš obrazec je prazen",
    // "Drag an element from the toolbox or click the button below."
    surveyPlaceholderDescription: "Povlecite element iz orodjarne ali kliknite spodnji gumb.",
    // "Drag an element from the toolbox or click the button below."
    surveyPlaceholderDescriptionMobile: "Povlecite element iz orodjarne ali kliknite spodnji gumb.",
    // "No preview"
    previewPlaceholderTitle: "Ni predogleda",
    // "No preview"
    previewPlaceholderTitleMobile: "Ni predogleda",
    // "The survey doesn't contain any visible elements."
    previewPlaceholderDescription: "Anketa ne vsebuje nobenih vidnih elementov.",
    // "The survey doesn't contain any visible elements."
    previewPlaceholderDescriptionMobile: "Anketa ne vsebuje nobenih vidnih elementov.",
    // "No strings to translate"
    translationsPlaceholderTitle: "Ni nizov za prevod",
    // "No strings to translate"
    translationsPlaceholderTitleMobile: "Ni nizov za prevod",
    // "Add elements to your form or change the strings filter in the toolbar."
    translationsPlaceholderDescription: "Dodajte elemente v svoj obrazec ali spremenite filter nizov v orodni vrstici.",
    // "Add elements to your form or change the strings filter in the toolbar."
    translationsPlaceholderDescriptionMobile: "Dodajte elemente v svoj obrazec ali spremenite filter nizov v orodni vrstici.",
    // "Click the \"Add Question\" button below to add a new element to the page."
    pagePlaceHolderMobile: "Kliknite gumb \"Dodaj vprašanje\" spodaj, da dodate nov element na stran.",
    // "Click the \"Add Question\" button below to add a new element to the panel."
    panelPlaceHolderMobile: "Kliknite gumb \"Dodaj vprašanje\" spodaj, da dodate nov element v ploščo.",
    // "Click the button below and choose an image to upload"
    imagePlaceHolderMobile: "Kliknite spodnji gumb in izberite sliko za nalaganje",
    // "Choose Image"
    imageChooseImage: "Izberite sliko",
    // "Add {0}"
    addNewTypeQuestion: "Dodaj {0}", // {0} is localizable question type
    // "[LOGO]"
    chooseLogoPlaceholder: "[LOGOTIP]",
    // [Auto-translated] "Upload logo"
    chooseLogoAriaLabel: "Logotip Upload",
    // "Item "
    choices_Item: "Element ",
    // "Select a file"
    selectFile: "Izberite datoteko",
    // "Remove the file"
    removeFile: "Odstrani datoteko",
    lg: {
      // "Add New Rule"
      addNewItem: "Dodaj novo pravilo",
      // "Create a rule to customize the flow of the survey."
      empty_tab: "Ustvarite pravilo za prilagoditev poteka ankete.",
      // "No logical rules"
      logicPlaceholderTitle: "Ni logičnih pravil",
      // "No logical rules"
      logicPlaceholderTitleMobile: "Ni logičnih pravil",
      // "Create a rule to customize the flow of the survey."
      logicPlaceholderDescription: "Ustvarite pravilo za prilagoditev poteka ankete.",
      // "Create a rule to customize the flow of the survey."
      logicPlaceholderDescriptionMobile: "Ustvarite pravilo za prilagoditev poteka ankete.",
      // "Show/hide page"
      page_visibilityName: "Prikaži/skrij stran",
      // "Enable/disable page"
      page_enableName: "Omogoči/onemogoči stran",
      // "Make page required"
      page_requireName: "Nastavi stran kot obvezno",
      // "Show/hide panel"
      panel_visibilityName: "Prikaži/skrij ploščo",
      // "Enable/disable panel"
      panel_enableName: "Omogoči/onemogoči ploščo",
      // "Make panel required"
      panel_requireName: "Nastavi ploščo kot obvezno",
      // "Show/hide question"
      question_visibilityName: "Prikaži/skrij vprašanje",
      // "Enable/disable question"
      question_enableName: "Omogoči/onemogoči vprašanje",
      // "Make question required"
      question_requireName: "Nastavi vprašanje kot obvezno",
      // "Reset question value"
      question_resetValueName: "Ponastavi vrednost vprašanja",
      // "Set question value"
      question_setValueName: "Nastavi vrednost vprašanja",
      // "Show/hide column"
      column_visibilityName: "Prikaži/skrij stolpec",
      // "Enable/disable column"
      column_enableName: "Omogoči/onemogoči stolpec",
      // "Make column required"
      column_requireName: "Nastavi stolpec kot obvezen",
      // "Reset column value"
      column_resetValueName: "Ponastavi vrednost stolpca",
      // "Set column value"
      column_setValueName: "Nastavi vrednost stolpca",
      // "Complete survey"
      trigger_completeName: "Zaključi anketo",
      // "Set answer"
      trigger_setvalueName: "Nastavi odgovor",
      // "Copy answer"
      trigger_copyvalueName: "Kopiraj odgovor",
      // "Skip to question"
      trigger_skipName: "Preskoči na vprašanje",
      // "Run expression"
      trigger_runExpressionName: "Izvedi izraz",
      // "Set \"Thank You\" page markup"
      completedHtmlOnConditionName: "Nastavi vsebino strani \"Hvala\"",
      // "Make the page visible when the logical expression evaluates to true. Otherwise, keep the page invisible."
      page_visibilityDescription: "Stran postane vidna, ko logični izraz vrne true. V nasprotnem primeru ostane skrita.",
      // "Make the page visible when the logical expression evaluates to true. Otherwise, keep the panel invisible."
      panel_visibilityDescription: "Plošča postane vidna, ko logični izraz vrne true. V nasprotnem primeru ostane skrita.",
      // "Make the panel and all elements inside it enabled when the logical expression evaluates to true. Otherwise, keep them disabled."
      panel_enableDescription: "Plošča in vsi elementi v njej postanejo omogočeni, ko logični izraz vrne true. V nasprotnem primeru ostanejo onemogočeni.",
      // "Make the question visible when the logical expression evaluates to true. Otherwise, keep the question invisible."
      question_visibilityDescription: "Vprašanje postane vidno, ko logični izraz vrne true. V nasprotnem primeru ostane skrito.",
      // "Make the question enabled when the logical expression evaluates to true. Otherwise, keep the question disabled."
      question_enableDescription: "Vprašanje postane omogočeno, ko logični izraz vrne true. V nasprotnem primeru ostane onemogočeno.",
      // "Question becomes required when the logical expression evaluates to true."
      question_requireDescription: "Vprašanje postane obvezno, ko logični izraz vrne true.",
      // "When the logical expression evaluates to true, the survey ends, and the respondent sees the \"Thank you\" page."
      trigger_completeDescription: "Ko logični izraz vrne true, se anketa zaključi in uporabnik vidi stran \"Hvala\".",
      // "When question values used in the logical expression are changed, and the expression evaluates to true, the specified value is assigned to the selected question."
      trigger_setvalueDescription: "Ko se spremenijo vrednosti vprašanj v logičnem izrazu in izraz vrne true, se določena vrednost dodeli izbranemu vprašanju.",
      // "When question values used in the logical expression are changed, and the expression evaluates to true, the value of the selected question is copied to another question."
      trigger_copyvalueDescription: "Ko se spremenijo vrednosti vprašanj v logičnem izrazu in izraz vrne true, se vrednost izbranega vprašanja kopira v drugo vprašanje.",
      // "When the logical expression evaluates to true, the survey focuses/jumps to the selected question."
      trigger_skipDescription: "Ko logični izraz vrne true, anketa skoči na izbrano vprašanje.",
      // "When the logical expression evaluates to true, the survey evaluates another expression. Optionally, the result of the latter expression can be assigned as a value to the selected question"
      trigger_runExpressionDescription: "Ko logični izraz vrne true, anketa izvede drug izraz. Po želji se rezultat lahko dodeli izbranemu vprašanju.",
      // "If the logical expression evaluates to true, the \"Thank You\" page displays the specified content."
      completedHtmlOnConditionDescription: "Če logični izraz vrne true, stran \"Hvala\" prikaže določeno vsebino.",
      // "New rule"
      itemEmptyExpressionText: "Novo pravilo",
      // "make page {0} visible"
      page_visibilityText: "naredi stran {0} vidno", // {0} page name
      // "make panel {0} visible"
      panel_visibilityText: "naredi ploščo {0} vidno", // {0} panel name
      // "make panel {0} enable"
      panel_enableText: "omogoči ploščo {0}", // {0} panel name
      // "make question {0} visible"
      question_visibilityText: "naredi vprašanje {0} vidno", // {0} question name
      // "make question {0} enable"
      question_enableText: "omogoči vprašanje {0}", // {0} question name
      // "make question {0} required"
      question_requireText: "naredi vprašanje {0} obvezno", // {0} question name
      // "reset value for question: {0}"
      question_resetValueText: "ponastavi vrednost vprašanja: {0}", // {0} question name.
      // "assign value: {1} to question: {0}"
      question_setValueText: "dodeli vrednost: {1} vprašanju: {0}", // {0} question name and {1} setValueExpression
      // "make column {0} of question {1} visible"
      column_visibilityText: "naredi stolpec {0} vprašanja {1} viden", // {0} column name, {1} question name
      // "make column {0} of question {1} enable"
      column_enableText: "omogoči stolpec {0} vprašanja {1}", // {0} column name, {1} question name
      // "make column {0} of question {1} required"
      column_requireText: "naredi stolpec {0} vprašanja {1} obvezen", // {0} column name, {1} question name
      // "reset cell value for column: {0}"
      column_resetValueText: "ponastavi vrednost celice v stolpcu: {0}", // {0} column name
      // "assign cell value: {1} to column: {0}"
      column_setValueText: "dodeli vrednost celice: {1} stolpcu: {0}", // {0} column name and {1} setValueExpression
      // "An expression whose result will be assigned to the target question."
      setValueExpressionPlaceholder: "Izraz, katerega rezultat bo dodeljen ciljnemu vprašanju.",
      // [Auto-translated] "Enter a value..."
      calculatedValuePlaceholder: "Vnesi vrednost...",
      // "survey becomes completed"
      trigger_completeText: "anketa je zaključena",
      // "set into question: {0} value {1}"
      trigger_setvalueText: "nastavi v vprašanje: {0} vrednost {1}", // {0} question name, {1} setValue
      // "clear question value: {0}"
      trigger_setvalueEmptyText: "počisti vrednost vprašanja: {0}", // {0} question name
      // "copy into question: {0} value from question {1}"
      trigger_copyvalueText: "kopiraj v vprašanje: {0} vrednost iz vprašanja {1}", // {0} and {1} question names
      // "survey skip to the question {0}"
      trigger_skipText: "anketa preskoči na vprašanje {0}", // {0} question name
      // "run expression: '{0}'"
      trigger_runExpressionText1: "izvedi izraz: '{0}'", // {0} the expression
      // " and set its result into question: {0}"
      trigger_runExpressionText2: " in nastavi njegov rezultat v vprašanje: {0}", // {0} question name
      // "show custom text for the \"Thank You\" page."
      completedHtmlOnConditionText: "prikaži prilagojeno besedilo za stran \"Hvala\".",
      // "All Questions"
      showAllQuestions: "Vsa vprašanja",
      // "All Action Types"
      showAllActionTypes: "Vse vrste dejanj",
      // "Condition(s)"
      conditions: "Pogoj(i)",
      // "Action(s)"
      actions: "Dejanje(a)",
      // "Define action(s)"
      actionsEditorTitle: "Določite dejanje(a)",
      // "Delete Action"
      deleteAction: "Izbriši dejanje",
      // "Add Action"
      addNewAction: "Dodaj dejanje",
      // "Select action..."
      selectedActionCaption: "Izberite dejanje...",
      // "The logic expression is empty or invalid. Please correct it."
      expressionInvalid: "Logični izraz je prazen ali neveljaven. Prosimo, popravite ga.",
      // "Please fix issues in your action(s)."
      actionInvalid: "Prosimo, popravite težave v dejanjih.",
      // "Logical rules are incomplete"
      uncompletedRule_title: "Logična pravila niso dokončana",
      // "You have not completed some of the logical rules. If you leave the tab now, the changes will be lost. Do you still want to leave the tab without completing the changes?"
      uncompletedRule_text: "Nekatera logična pravila niso dokončana. Če zdaj zapustite zavihek, bodo spremembe izgubljene. Ali želite zapustiti zavihek brez dokončanja sprememb?",
      // "Yes"
      uncompletedRule_apply: "Da",
      // "No, I want to complete the rules"
      uncompletedRule_cancel: "Ne, želim dokončati pravila"
    }
  },
  // Host application variables
  vp: {
    // [Auto-translated] "Variable preset"
    selectorTitle: "Prednastavitev spremenljivk",
    // [Auto-translated] "None"
    noPreset: "Nobenega",
    // [Auto-translated] "View variable values"
    view: "Prikaži vrednosti spremenljivk",
    // [Auto-translated] "Variable values"
    viewTitle: "Vrednosti spremenljivk",
    // [Auto-translated] "Manage presets"
    edit: "Upravljanje prednastavitev",
    // [Auto-translated] "Variable Presets"
    editorTitle: "Prednastavitve spremenljivk",
    // [Auto-translated] "Preset"
    presetName: "Prednastavitev",
    // [Auto-translated] "Description"
    presetDescription: "Opis",
    // [Auto-translated] "Add preset"
    addPreset: "Dodaj prednastavitev",
    // [Auto-translated] "New preset"
    newPresetName: "Nova prednastavitev",
    // [Auto-translated] "Delete preset"
    deletePreset: "Izbriši prednastavitev",
    // [Auto-translated] "Back"
    back: "Nazaj",
    // [Auto-translated] "A preset with this name already exists"
    presetNameIsNotUnique: "Prednastavitev s tem imenom že obstaja",
    // [Auto-translated] "Enter a preset name"
    presetNameIsEmpty: "Vnesite prednastavljeno ime",
    // [Auto-translated] "Preset"
    listNameColumn: "Prednastavitev",
    // [Auto-translated] "Description"
    listDescriptionColumn: "Opis"
  },
  // AI assistant for expressions and conditions
  aiex: {
    // [Auto-translated] "Expression Assistant"
    title: "Pomočnik za izraze",
    // [Auto-translated] "Write with AI"
    actionTitle: "Pišite z umetno inteligenco",
    // [Auto-translated] "Describe what the expression should do"
    promptTitle: "Opišite, kaj naj izraz počne",
    // [Auto-translated] "For example: show this question when the respondent is 18 or older"
    promptPlaceholder: "Na primer: pokažite to vprašanje, ko je anketiranec star 18 let ali več",
    // [Auto-translated] "Describe the condition in words"
    promptLineTitle: "Opišite stanje z besedami",
    // [Auto-translated] "Generate"
    generate: "Generiraj",
    // [Auto-translated] "Refine"
    refine: "Rafinirajte",
    // [Auto-translated] "Explain"
    explain: "Pojasnite",
    // [Auto-translated] "Stop"
    stop: "Ustavi se",
    // [Auto-translated] "Accept"
    accept: "Sprejmi",
    // [Auto-translated] "Reject"
    reject: "Zavrni",
    // [Auto-translated] "Apply fix: {0}"
    applyFix: "Uporabi popravek: {0}",
    // [Auto-translated] "Current expression"
    currentExpression: "Trenutni izraz",
    // [Auto-translated] "Suggested expression"
    newExpression: "Predlagani izraz",
    // [Auto-translated] "Reads as"
    readsAs: "Bere se kot",
    // [Auto-translated] "The assistant's explanation"
    explanation: "Pojasnilo pomočnika",
    // [Auto-translated] "Check results"
    findings: "Preverite rezultate",
    // [Auto-translated] "Error"
    severityError: "Napaka",
    // [Auto-translated] "Warning"
    severityWarning: "Opozorilo",
    // [Auto-translated] "Info"
    severityInfo: "Informacije",
    // [Auto-translated] "in \"{0}\""
    inAction: "v \"{0}\"",
    // [Auto-translated] "Describe the expression and select Generate."
    statusReady: "Opišite izraz in izberite Generiraj.",
    // [Auto-translated] "Waiting for the assistant..."
    statusLoading: "Čakam na pomočnika...",
    // [Auto-translated] "The request was cancelled."
    statusCancelled: "Prošnja je bila preklicana.",
    // [Auto-translated] "The assistant reported: {0}"
    statusError: "Pomočnik je poročal: {0}",
    // [Auto-translated] "The assistant did not suggest an expression."
    statusEmpty: "Pomočnik ni predlagal izraza.",
    // [Auto-translated] "Review the suggested expression."
    statusReview: "Preberite predlagani izraz.",
    // [Auto-translated] "The assistant explained the current expression."
    statusExplained: "Asistent je pojasnil trenutni izraz.",
    // [Auto-translated] "The suggested expression has errors and cannot be accepted."
    blockedByErrors: "Predlagani izraz vsebuje napake in ga ni mogoče sprejeti.",
    // [Auto-translated] "The suggested expression could not be checked for every place it is written to, so it cannot be accepted."
    notChecked: "Predlaganega izraza ni bilo mogoče preveriti za vsako mesto, kamor je zapisan, zato ga ni mogoče sprejeti.",
    // [Auto-translated] "Add an action to the rule before asking the assistant."
    noActions: "Dodajte dejanje k pravilu, preden vprašate pomočnika.",
    // [Auto-translated] "The first suggestion had errors and was corrected automatically."
    fixedAutomatically: "Prvi predlog je imel napake in je bil samodejno popravljen."
  },
  // Property Editors
  pe: {
    panel: {
      // "Panel name"
      name: "Ime plošče",
      // "Panel title"
      title: "Naslov plošče",
      // "Panel description"
      description: "Opis plošče",
      // "Make the panel visible if"
      visibleIf: "Naredi ploščo vidno, če",
      // "Make the panel required if"
      requiredIf: "Naredi ploščo obvezno, če",
      // "Question order within the panel"
      questionOrder: "Vrstni red vprašanj znotraj plošče",
      // "Move the panel to page"
      page: "Premakni ploščo na stran",
      // "Display the panel on a new line"
      startWithNewLine: "Prikaži ploščo v novi vrstici",
      // "Panel collapse state"
      state: "Stanje strnjevanja plošče",
      // "Inline panel width"
      width: "Širina plošče v vrstici",
      // "Minimum panel width"
      minWidth: "Minimalna širina plošče",
      // "Maximum panel width"
      maxWidth: "Maksimalna širina plošče",
      // "Number this panel"
      showNumber: "Oštevilči to ploščo"
    },
    panellayoutcolumn: {
      // "Effective width, %"
      effectiveWidth: "Dejanska širina, %",
      // "Question title width, px"
      questionTitleWidth: "Širina naslova vprašanja, px"
    },
    paneldynamic: {
      // "Panel name"
      name: "Ime plošče",
      // "Panel title"
      title: "Naslov plošče",
      // "Panel description"
      description: "Opis plošče",
      // [Auto-translated] "Entry display mode"
      displayMode: "Način prikaza vnosa",
      // "Make the panel visible if"
      visibleIf: "Naredi ploščo vidno, če",
      // "Make the panel required if"
      requiredIf: "Naredi ploščo obvezno, če",
      // "Move the panel to page"
      page: "Premakni ploščo na stran",
      // "Display the panel on a new line"
      startWithNewLine: "Prikaži ploščo v novi vrstici",
      // "Panel collapse state"
      state: "Stanje strnjevanja plošče",
      // "Inline panel width"
      width: "Širina plošče v vrstici",
      // "Minimum panel width"
      minWidth: "Minimalna širina plošče",
      // "Maximum panel width"
      maxWidth: "Maksimalna širina plošče",
      // [Auto-translated] "Confirm entry removal"
      confirmDelete: "Potrdi odstranitev vnosa",
      // "Entry description pattern"
      templateDescription: "Vzorec opisa plošče",
      // "Entry title pattern"
      templateTitle: "Vzorec naslova plošče",
      // [Auto-translated] "Entry title placeholder"
      templateTitlePlaceholder: "Naslov vnosa kot nadomestek",
      // "Empty panel text"
      noEntriesText: "Prazno besedilo plošče",
      // "Tab title pattern"
      templateTabTitle: "Vzorec naslova zavihka",
      // "Tab title placeholder"
      tabTitlePlaceholder: "Zamenjava za naslov zavihka",
      // "Make an individual entry visible if"
      templateVisibleIf: "Naredi posamezno ploščo vidno, če",
      // "Number the panel"
      showNumber: "Oštevilči ploščo",
      // "Panel title alignment"
      titleLocation: "Poravnava naslova plošče",
      // "Panel description alignment"
      descriptionLocation: "Poravnava opisa plošče",
      // "Question title alignment"
      templateQuestionTitleLocation: "Poravnava naslova vprašanja",
      // [Auto-translated] "Question title width"
      templateQuestionTitleWidth: "Širina naslova vprašanja",
      // "Error message alignment"
      templateErrorLocation: "Poravnava sporočila o napaki",
      // "New entry location"
      newPanelPosition: "Nova lokacija plošče",
      // [Auto-translated] "Entries per page"
      pageSize: "Vnosi na stran",
      // [Auto-translated] "Allow users to sort entries"
      allowSort: "Uporabnikom omogočiti razvrščanje vnosov",
      // "Prevent duplicate responses in the following question"
      keyName: "Prepreči podvojene odgovore v naslednjem vprašanju"
    },
    question: {
      // "Question name"
      name: "Ime vprašanja",
      // "Question title"
      title: "Naslov vprašanja",
      // "Question description"
      description: "Opis vprašanja",
      // [Auto-translated] "Show the title and description"
      showTitle: "Pokažite naslov in opis",
      // "Make the question visible if"
      visibleIf: "Naredi vprašanje vidno, če",
      // "Make the question required if"
      requiredIf: "Naredi vprašanje obvezno, če",
      // "Move the question to page"
      page: "Premakni vprašanje na stran",
      // "Question box collapse state"
      state: "Stanje strnjevanja vprašalnika",
      // "Number this question"
      showNumber: "Oštevilči vprašanje",
      // "Question title alignment"
      titleLocation: "Poravnava naslova vprašanja",
      // "Question description alignment"
      descriptionLocation: "Poravnava opisa vprašanja",
      // "Error message alignment"
      errorLocation: "Poravnava sporočila o napaki",
      // "Increase the inner indent"
      indent: "Povečaj notranji zamik",
      // "Inline question width"
      width: "Širina vprašanja v vrstici",
      // "Minimum question width"
      minWidth: "Minimalna širina vprašanja",
      // "Maximum question width"
      maxWidth: "Maksimalna širina vprašanja",
      // "Update input field value"
      textUpdateMode: "Posodobi vrednost vnosnega polja"
    },
    signaturepad: {
      // "Signature area width"
      signatureWidth: "Širina območja za podpis",
      // "Signature area height"
      signatureHeight: "Višina območja za podpis",
      // "Auto-scale the signature area"
      signatureAutoScaleEnabled: "Samodejno prilagodi velikost območja za podpis",
      // "Show a placeholder within signature area"
      showPlaceholder: "Prikaži besedilo vnaprej določenega mesta v območju za podpis",
      // "Placeholder text"
      placeholder: "Besedilo vnaprej določenega mesta",
      // "Placeholder text in read-only or preview mode"
      placeholderReadOnly: "Besedilo vnaprej določenega mesta v načinu samo za branje ali v predoglednem načinu",
      // "Show the Clear button within signature area"
      allowClear: "Prikaži gumb za izbris v območju za podpis",
      // "Minimum stroke width"
      penMinWidth: "Minimalna širina črte",
      // "Maximum stroke width"
      penMaxWidth: "Maksimalna širina črte",
      // "Stroke color"
      penColor: "Barva črte"
    },
    comment: {
      // "Input field height (in lines)"
      rows: "Višina vnosnega polja (v vrsticah)"
    },
    // "Question numbering"
    showQuestionNumbers: "Oštevilčevanje vprašanj",
    // "Question indexing type"
    questionStartIndex: "Vrsta indeksiranja vprašanj",
    expression: {
      // "Expression name"
      name: "Ime izraza",
      // "Expression title"
      title: "Naslov izraza",
      // "Expression description"
      description: "Opis izraza",
      // "Expression"
      expression: "Izraz"
    },
    trigger: {
      // "Expression"
      expression: "Izraz"
    },
    calculatedvalue: {
      // "Expression"
      expression: "Izraz"
    },
    filter: {
      // [Auto-translated] "Question to filter"
      targetQuestion: "Vprašanje za filtriranje",
      // [Auto-translated] "Filter fields"
      fields: "Polja filtriranja",
      // [Auto-translated] "Show quick filters"
      showQuickFilters: "Prikaži hitre filtre",
      // [Auto-translated] "Show search bar"
      showSearchBar: "Prikaži iskalno vrstico",
      // [Auto-translated] "Fields to search"
      searchFields: "Polja za iskanje",
      // [Auto-translated] "Search placeholder text"
      searchPlaceholder: "Iskanje nadomestnega besedila",
      // [Auto-translated] "Show the All Filters button"
      showAllFiltersButton: "Prikaži gumb Vsi filtri",
      // [Auto-translated] "Filter presets"
      presets: "Prednastavitve filtrov",
      // [Auto-translated] "Default preset"
      defaultPreset: "Privzeta prednastavitev",
      // [Auto-translated] "Show presets"
      showPresets: "Prikaži prednastavitve",
      // [Auto-translated] "Allow users to edit presets"
      allowEditPresets: "Dovoli uporabnikom urejanje prednastavitev",
      // [Auto-translated] "Allow users to add presets"
      allowAddPresets: "Dovoli uporabnikom dodajanje prednastavitev",
      // [Auto-translated] "Allow users to delete presets"
      allowDeletePresets: "Dovoli uporabnikom brisanje prednastavitev"
    },
    filterpreset: {
      // [Auto-translated] "Preset name"
      name: "Ime prednastavitve",
      // [Auto-translated] "Preset title"
      title: "Prednastavljen naslov",
      // [Auto-translated] "Filter expression"
      expression: "Izraz filtra",
      // [Auto-translated] "Allow users to edit this preset"
      allowEdit: "Dovoli uporabnikom urejanje te prednastavitve",
      // [Auto-translated] "Allow users to delete this preset"
      allowDelete: "Dovoli uporabnikom, da izbrišejo to prednastavitev"
    },
    filterfield: {
      // [Auto-translated] "Field name"
      name: "Ime polja",
      // [Auto-translated] "Field title"
      title: "Naziv igrišča",
      // [Auto-translated] "Available operators"
      operators: "Razpoložljivi operaterji",
      // [Auto-translated] "Show in quick filters"
      showInQuickFilters: "Prikaži v hitrih filtrih"
    },
    sortcriterion: {
      // [Auto-translated] "Sort by"
      field: "Razvrsti po",
      // [Auto-translated] "Order"
      direction: "Red"
    },
    urlconditionitem: {
      // [Auto-translated] "Expression"
      expression: "Izražanje"
    },
    htmlconditionitem: {
      // [Auto-translated] "Expression"
      expression: "Izražanje"
    },
    // survey templates
    survey: {
      // "Survey title"
      title: "Naslov ankete",
      // "Survey description"
      description: "Opis ankete",
      // "Make the survey read-only"
      readOnly: "Naredi anketo samo za branje",
      // [Auto-translated] "Regional formats"
      regionalFormat: "Regionalni formati"
    },
    page: {
      // [Auto-translated] "Page name"
      name: "Ime strani",
      // "Page title"
      title: "Naslov strani",
      // [Auto-translated] "Page description"
      description: "Opis strani",
      // "Make the page visible if"
      visibleIf: "Naredi stran vidno, če",
      // "Make the page required if"
      requiredIf: "Naredi stran obvezno, če",
      // "Time limit to complete the page"
      timeLimit: "Časovni omejitev za dokončanje strani",
      // "Question order on the page"
      questionOrder: "Vrstni red vprašanj na strani"
    },
    matrixdropdowncolumn: {
      // "Column name"
      name: "Ime stolpca",
      // "Column title"
      title: "Naslov stolpca",
      // "Prevent duplicate responses"
      isUnique: "Prepreči podvojene odgovore",
      // "Column width"
      width: "Širina stolpca",
      // "Minimum column width"
      minWidth: "Minimalna širina stolpca",
      // "Input field height (in lines)"
      rows: "Višina vnosnega polja (v vrsticah)",
      // "Make the column visible if"
      visibleIf: "Naredi stolpec viden, če",
      // "Make the column required if"
      requiredIf: "Naredi stolpec obvezen, če",
      // "Each option in a separate column"
      showInMultipleColumns: "Vsaka možnost v ločenem stolpcu",
      // [Auto-translated] "Allow sorting by this column"
      allowSort: "Dovoli razvrščanje po tem stolpcu"
    },
    matrixcolumn: {
      // [Auto-translated] "Clear others in the same row"
      isExclusive: "Počisti druge v isti vrstici"
    },
    multipletextitem: {
      // "Name"
      name: "Ime",
      // "Title"
      title: "Naslov"
    },
    masksettings: {
      // "Save masked value in survey results"
      saveMaskedValue: "Shrani zakrito vrednost v rezultatih ankete"
    },
    regionalformat: {
      // [Auto-translated] "Region"
      locale: "Regija",
      // [Auto-translated] "Date pattern"
      datePattern: "Vzorec datumov",
      // [Auto-translated] "Time pattern"
      timePattern: "Časovni vzorec",
      // [Auto-translated] "Decimal separator"
      decimalSeparator: "Decimalni separator",
      // [Auto-translated] "Thousands separator"
      thousandsSeparator: "Tisoči separator",
      // [Auto-translated] "Currency symbol"
      currencySymbol: "Simbol valute",
      // [Auto-translated] "Currency pattern"
      currencyPattern: "Valutni vzorec"
    },
    patternmask: {
      // "Value pattern"
      pattern: "Vzorec vrednosti"
    },
    datetimemask: {
      // "Minimum value"
      min: "Minimalna vrednost",
      // "Maximum value"
      max: "Maksimalna vrednost"
    },
    numericmask: {
      // "Allow negative values"
      allowNegativeValues: "Dovoli negativne vrednosti",
      // "Thousands separator"
      thousandsSeparator: "Ločevalec tisočic",
      // "Decimal separator"
      decimalSeparator: "Ločevalec decimalk",
      // "Value precision"
      precision: "Natančnost vrednosti",
      // [Auto-translated] "Show trailing zeros"
      showTrailingZeros: "Pokaži zaključne ničle",
      // "Minimum value"
      min: "Minimalna vrednost",
      // "Maximum value"
      max: "Maksimalna vrednost"
    },
    currencymask: {
      // [Auto-translated] "Currency symbol"
      currencySymbol: "Simbol valute",
      // [Auto-translated] "Currency pattern"
      currencyPattern: "Valutni vzorec"
    },
    // [Auto-translated] "Clear others when selected"
    isExclusive: "Brisanje drugih, ko so izbrane",
    // [Auto-translated] "Display both text and value"
    showValue: "Prikaz besedila in vrednosti",
    // [Auto-translated] "Require user to enter a comment"
    isCommentRequired: "Zahteva, da uporabnik vnese komentar",
    // "Display area height"
    imageHeight: "Višina območja za prikaz",
    // "Display area width"
    imageWidth: "Širina območja za prikaz",
    // "Join identifier"
    valueName: "Povezovalni identifikator",
    // [Auto-translated] "Default display value for dynamic texts"
    defaultDisplayValue: "Privzeta prikazana vrednost za dinamična besedila",
    // "Label alignment"
    rateDescriptionLocation: "Poravnava oznake",
    // "Cell error message alignment"
    cellErrorLocation: "Poravnava sporočila o napaki celice",
    // "Enabled"
    enabled: "Omogočeno",
    // "Disabled"
    disabled: "Onemogočeno",
    // "Inherit"
    inherit: "Dedovanje",
    // "Clear"
    clear: "Počisti",
    // "Set"
    set: "Nastavi",
    // "Change"
    change: "Spremeni",
    // "Close"
    close: "Zapri",
    // "Delete"
    delete: "Izbriši",
    // "Add New"
    addNew: "Dodaj novo",
    // "Click to add an item..."
    addItem: "Kliknite za dodajanje elementa...",
    // "Click to remove the item..."
    removeItem: "Kliknite za odstranitev elementa...",
    // [Auto-translated] "Add {0}"
    addItemAriaLabel: "Dodaj {0}",
    // [Auto-translated] "Remove {0}"
    removeItemAriaLabel: "Odstrani {0}",
    // "Drag the item"
    dragItem: "Povlecite element",
    // [Auto-translated] "Expand nested choices"
    expandNestedChoices: "Razširite gnezdene izbire",
    // [Auto-translated] "Collapse nested choices"
    collapseNestedChoices: "Collapse gnezdene izbire",
    // [Auto-translated] "Expand nested choices of {0}"
    expandNestedChoicesAriaLabel: "Razširite gnezdene izbire {0}",
    // [Auto-translated] "Collapse nested choices of {0}"
    collapseNestedChoicesAriaLabel: "Collapse gnezdene izbire {0}",
    // [Auto-translated] "Show description"
    showDescription: "Opis oddaje",
    // [Auto-translated] "Hide description"
    hideDescription: "Opis skrivanja",
    // "Edit"
    edit: "Uredi",
    // "Done"
    doneEditing: "Končano",
    // "Value is empty"
    emptyValue: "Vrednost je prazna",
    // "Manual Entry"
    fastEntry: "Ročni vnos",
    // "Value '{0}' is not unique"
    fastEntryNonUniqueError: "Vrednost '{0}' ni edinstvena",
    // "Please limit the number of items from {0} to {1}"
    fastEntryChoicesCountError: "Prosimo, omejite število možnosti od {0} do {1}",
    // "Please enter at least {0} items"
    fastEntryChoicesMinCountError: "Vnesite vsaj {0} možnosti",
    // "Enter the list of choice options and their IDs in the following format:\n\nid|option\n\nA choice option ID is not visible to respondents and can be used in conditional rules."
    fastEntryPlaceholder: "Vnesite seznam možnosti in njihovih ID-jev v naslednjem formatu:\n\nid|možnost\n\nID možnosti ni viden anketirancem in se lahko uporablja v pogojnih pravilih.",
    // "Please select the action"
    conditionActionEmpty: "Prosimo, izberite dejanje",
    // "Select a question..."
    conditionSelectQuestion: "Izberite vprašanje...",
    // "Select a page..."
    conditionSelectPage: "Izberite stran...",
    // "Select a panel..."
    conditionSelectPanel: "Izberite panel...",
    // "Press ctrl+space to get expression completion hint"
    aceEditorHelp: "Pritisnite ctrl+space za hint za dokončanje izraza",
    // "Review before submit"
    showPreviewBeforeComplete: "Pregled pred oddajo",
    // "Enabled by a condition"
    overridingPropertyPrefix: "Omogočeno s pogojem",
    // "Reset"
    resetToDefaultCaption: "Ponastavi",
    // "Please enter a value"
    propertyIsEmpty: "Vnesite vrednost",
    // "Please enter a unique value"
    propertyIsNoUnique: "Vnesite edinstveno vrednost",
    // "Please enter a unique name"
    propertyNameIsNotUnique: "Vnesite edinstveno ime",
    // "Do not use reserved words: \"item\", \"choice\", \"panel\", \"row\"."
    propertyNameIsIncorrect: "Ne uporabljajte rezerviranih besed: \"item\", \"choice\", \"panel\", \"row\".",
    // "You don't have any items yet"
    listIsEmpty: "Še nimate nobenih elementov",
    // "You don't have any choices yet"
    "listIsEmpty@choices": "Še nimate nobenih možnosti",
    // [Auto-translated] "No custom rating values"
    "listIsEmpty@rateValues": "Brez prilagojenih ocen",
    // [Auto-translated] "No custom labels"
    "listIsEmpty@customLabels": "Brez prilagojenih etiket",
    // [Auto-translated] "No areas"
    "listIsEmpty@areas": "Brez območij",
    // "You don't have any columns yet"
    "listIsEmpty@columns": "Še nimate nobenih stolpcev",
    // "You don't have layout columns yet"
    "listIsEmpty@gridLayoutColumns": "Še nimate nobenih postavitev stolpcev",
    // "You don't have any rows yet"
    "listIsEmpty@rows": "Še nimate nobenih vrstic",
    // "You don't have any validation rules yet"
    "listIsEmpty@validators": "Še nimate nobenih pravil za preverjanje",
    // "You don't have any custom variables yet"
    "listIsEmpty@calculatedValues": "Še nimate nobenih spremenljivk",
    // "You don't have any triggers yet"
    "listIsEmpty@triggers": "Še nimate nobenih sprožilcev",
    // [Auto-translated] "No conditional markup"
    "listIsEmpty@completedHtmlOnCondition": "Brez pogojnega označevanja",
    // "You don't have any links yet"
    "listIsEmpty@navigateToUrlOnCondition": "Še nimate nobenih povezav",
    // "You don't have any pages yet"
    "listIsEmpty@pages": "Še nimate nobenih strani",
    // [Auto-translated] "No sort levels"
    "listIsEmpty@sortCriteria": "Brez nivojev razvrščanja",
    // [Auto-translated] "No presets"
    "listIsEmpty@filterPresets": "Brez prednastavitev",
    // [Auto-translated] "No fields"
    "listIsEmpty@filterFields": "Brez polj",
    // "Add new choice"
    "addNew@choices": "Dodaj novo možnost",
    // [Auto-translated] "Add rating value"
    "addNew@rateValues": "Dodajte vrednost ocene",
    // [Auto-translated] "Add label"
    "addNew@customLabels": "Dodaj oznako",
    // [Auto-translated] "Add area"
    "addNew@areas": "Dodaj površino",
    // "Add new column"
    "addNew@columns": "Dodaj nov stolpec",
    // "Add new row"
    "addNew@rows": "Dodaj novo vrstico",
    // "Add new rule"
    "addNew@validators": "Dodaj novo pravilo",
    // "Add new variable"
    "addNew@calculatedValues": "Dodaj novo spremenljivko",
    // "Add new trigger"
    "addNew@triggers": "Dodaj nov sprožilec",
    // [Auto-translated] "Add markup"
    "addNew@completedHtmlOnCondition": "Dodaj oznake",
    // "Add new URL"
    "addNew@navigateToUrlOnCondition": "Dodaj novo URL",
    // "Add new page"
    "addNew@pages": "Dodaj novo stran",
    // [Auto-translated] "Add sort level"
    "addNew@sortCriteria": "Dodaj stopnjo sortiranja",
    // [Auto-translated] "Add preset"
    "addNew@filterPresets": "Dodaj prednastavitev",
    // [Auto-translated] "Add field"
    "addNew@filterFields": "Dodaj polje",
    // "Value"
    value: "Vrednost",
    // "Text"
    text: "Besedilo",
    // "Image or video file URL"
    imageLink: "Povezava do slike ali videa",
    // [Auto-translated] "URL"
    url: "URL",
    // "Path to data"
    path: "Pot do podatkov",
    choicesbyurl: {
      // "Web service URL"
      url: "URL spletne storitve",
      // "Get value to store from the following property"
      valueName: "Pridobite vrednost za shranjevanje iz naslednje lastnosti"
    },
    // "Get value to display from the following property"
    titleName: "Pridobite vrednost za prikaz iz naslednje lastnosti",
    // "Get file URLs from the following property"
    imageLinkName: "Pridobite URL-je datotek iz naslednje lastnosti",
    // "Accept empty response"
    allowEmptyResponse: "Sprejmi prazne odgovore",
    // "Survey Title"
    surveyTitlePlaceholder: "Naslov ankete",
    // "Page {num}"
    pageTitlePlaceholder: "Stran {num}",
    // [Auto-translated] "Panel Title"
    panelTitlePlaceholder: "Naslov panela",
    // "Start Page"
    startPageTitlePlaceholder: "Začetna stran",
    // "Description"
    descriptionPlaceholder: "Opis",
    // "Description"
    surveyDescriptionPlaceholder: "Opis ankete",
    // "Description"
    pageDescriptionPlaceholder: "Opis strani",
    // "Wrap choices"
    textWrapEnabled: "Prelomi izbire",
    // "Enable the \"Other\" option"
    showOtherItem: "Omogoči možnost \"Drugo\"",
    // "Rename the \"Other\" option"
    otherText: "Preimenuj možnost \"Drugo\"",
    // "Enable the \"None\" option"
    showNoneItem: "Omogoči možnost \"Nobenega\"",
    // "Enable the \"Refuse to Answer\" option"
    showRefuseItem: "Omogoči možnost \"Zavrni odgovor\"",
    // "Enable the \"Don't Know\" option"
    showDontKnowItem: "Omogoči možnost \"Ne vem\"",
    // "Rename the \"None\" option"
    noneText: "Preimenuj možnost \"Nobenega\"",
    // "Enable the \"Select All\" option"
    showSelectAllItem: "Omogoči možnost \"Izberi vse\"",
    // "Rename the \"Select All\" option"
    selectAllText: "Preimenuj možnost \"Izberi vse\"",
    // "Minimum value for auto-generated items"
    choicesMin: "Minimalna vrednost za samodejno ustvarjene možnosti",
    // "Maximum value for auto-generated items"
    choicesMax: "Maksimalna vrednost za samodejno ustvarjene možnosti",
    // "Step value for auto-generated items"
    choicesStep: "Korak za samodejno ustvarjene možnosti",
    // "Name"
    name: "Ime",
    // "Title"
    title: "Naslov",
    // "Cell input type"
    cellType: "Vrsta vnosa v celici",
    // "Column count"
    colCount: "Število stolpcev",
    // "Choice order"
    choicesOrder: "Vrsta izbire",
    // [Auto-translated] "Allow custom choices"
    allowCustomChoices: "Omogočanje izbir po meri",
    // [Auto-translated] "\"Create Custom Choice\" command text"
    createCustomChoiceText: "Besedilo ukaza \"Create Custom Choice\"",
    // "Visible"
    visible: "Vidno",
    // "Required"
    isRequired: "Obvezno",
    // [Auto-translated] "Require a positive answer"
    requireTrue: "Zahtevajte pozitiven odgovor",
    // "Mark as required"
    markRequired: "Označi kot obvezno",
    // "Remove the required mark"
    removeRequiredMark: "Odstrani oznako obveznosti",
    // "Require an answer in each row"
    eachRowRequired: "Zahtevaj odgovor v vsakem vrstici",
    // "Prevent duplicate responses in rows"
    eachRowUnique: "Prepreči podvojene odgovore v vrsticah",
    // "Error message for required questions"
    requiredErrorText: "Sporočilo o napaki za obvezna vprašanja",
    // [Auto-translated] "Error message when Yes is required"
    requireTrueErrorText: "Sporočilo o napaki, ko je zahtevano Da",
    // "Display the question on a new line"
    startWithNewLine: "Prikaz vprašanja na novi vrstici",
    // "Rows"
    rows: "Vrste",
    // "Columns"
    cols: "Stolpci",
    // "Placeholder text within input field"
    placeholder: "Besedilo vnosnega polja",
    // "Show preview area"
    showPreview: "Prikaz predogleda",
    // "Store file content in JSON result as text"
    storeDataAsText: "Shrani vsebino datoteke v JSON rezultat kot besedilo",
    // "Maximum file size (in bytes)"
    maxSize: "Maksimalna velikost datoteke (v bajtih)",
    // [Auto-translated] "Maximum number of files"
    maxFiles: "Največje število datotek",
    // "Row count"
    rowCount: "Število vrstic",
    // [Auto-translated] "Rows per page"
    pageSize: "Vrstice na stran",
    // [Auto-translated] "Allow users to sort rows"
    allowSort: "Uporabnikom omogočite razvrščanje vrstic",
    // [Auto-translated] "Maximum sort levels"
    maxSortLevel: "Največje ravni sortiranja",
    // [Auto-translated] "Default sort order"
    sortCriteria: "Privzeti vrstni red razporejanja",
    // [Auto-translated] "Show sort bar"
    showSortBar: "Pokaži vrstico za razvrščanje",
    // "Columns layout"
    columnLayout: "Postavitev stolpcev",
    // "\"Add Row\" button alignment"
    addRowButtonLocation: "Poravnava gumba \"Dodaj vrstico\"",
    // "Transpose rows to columns"
    transposeData: "Zamenjaj vrstice s stolpci",
    // "\"Add Row\" button text"
    addRowText: "Besedilo gumba \"Dodaj vrstico\"",
    // "\"Remove Row\" button text"
    removeRowText: "Besedilo gumba \"Odstrani vrstico\"",
    // [Auto-translated] "Input field title pattern"
    singleInputTitleTemplate: "Vzorec naslova vnosnega polja",
    // "Minimum rating value"
    rateMin: "Minimalna vrednost ocene",
    // "Maximum rating value"
    rateMax: "Maksimalna vrednost ocene",
    // "Step value"
    rateStep: "Korak vrednosti",
    // "Minimum value label"
    minRateDescription: "Oznaka za minimalno vrednost",
    // "Maximum value label"
    maxRateDescription: "Oznaka za maksimalno vrednost",
    // "Input type"
    inputType: "Vrsta vnosa",
    // "Default Answer"
    defaultValue: "Privzeti odgovor",
    // "Default texts"
    cellsDefaultRow: "Privzeta besedila",
    // "Maximum character limit"
    maxLength: "Maksimalna dolžina znakov",
    // "and"
    and: "in",
    // "or"
    or: "ali",
    // "Remove"
    remove: "Odstrani",
    // "Add Condition"
    addCondition: "Dodaj pogoj",
    // "Select a question to start configuring conditions."
    emptyLogicPopupMessage: "Izberite vprašanje, da začnete konfigurirati pogoje.",
    // "If"
    if: "Če",
    // "then"
    then: "potem",
    // "Target question"
    setToName: "Ciljno vprašanje",
    // "Question to copy answer from"
    fromName: "Vprašanje za kopiranje odgovora",
    // "Question to skip to"
    gotoName: "Vprašanje za preskočiti",
    // "Rule is incorrect"
    ruleIsNotSet: "Pravilnik je napačen",
    // "Add to the survey results"
    includeIntoResult: "Dodaj v rezultate ankete",
    // [Auto-translated] "Calculate only on survey completion"
    calculateOnComplete: "Izračunajte samo ob zaključku ankete",
    // "Make the title and description visible"
    showTitle: "Pokaži naslov in opis",
    // "Select a survey language"
    locale: "Izberite jezik ankete",
    // "Select device type"
    simulator: "Izberite vrsto naprave",
    // "Switch to landscape orientation"
    landscapeOrientation: "Preklopi v landscape usmeritev",
    // "Switch to portrait orientation"
    portraitOrientation: "Preklopi v portrait usmeritev",
    // "Clear hidden question values"
    clearInvisibleValues: "Počisti skrite vrednosti vprašanj",
    // "Limit to one response"
    cookieName: "Omeji na en odgovor",
    // "Auto-save survey progress on page change"
    partialSendEnabled: "Samodejno shrani napredek ankete ob spremembi strani",
    // "Save the \"Other\" option value as a separate property"
    storeOthersAsComment: "Shrani vrednost možnosti \"Drugo\" kot ločeno lastnost",
    // "Show page titles"
    showPageTitles: "Pokaži naslove strani",
    // "Show page numbers"
    showPageNumbers: "Pokaži številke strani",
    // "\"Previous Page\" button text"
    pagePrevText: "Besedilo gumba \"Prejšnja stran\"",
    // "\"Next Page\" button text"
    pageNextText: "Besedilo gumba \"Naslednja stran\"",
    // "\"Complete Survey\" button text"
    completeText: "Besedilo gumba \"Zaključi anketo\"",
    // "\"Review Answers\" button text"
    previewText: "Besedilo gumba \"Pregled odgovorov\"",
    // [Auto-translated] "Show the preview page in navigation"
    showPreviewInNavigation: "Prikaži predogledno stran v navigaciji",
    // [Auto-translated] "Preview page title in navigation"
    previewNavigationTitle: "Predogled naslova strani v navigaciji",
    // "\"Edit Answer\" button text"
    editText: "Besedilo gumba \"Uredi odgovor\"",
    // "\"Start Survey\" button text"
    startSurveyText: "Besedilo gumba \"Začni anketo\"",
    // "Show navigation buttons"
    showNavigationButtons: "Pokaži gumbe za navigacijo",
    // "Navigation buttons alignment"
    navigationButtonsLocation: "Poravnava gumbov za navigacijo",
    // "Show the \"Previous Page\" button"
    showPrevButton: "Pokaži gumb \"Prejšnja stran\"",
    // "First page is a start page"
    firstPageIsStartPage: "Prva stran je začetna stran",
    // "Show the \"Thank You\" page"
    showCompletePage: "Pokaži stran \"Hvala\"",
    // "Auto-advance to the next page"
    autoAdvanceEnabled: "Samodejni prehod na naslednjo stran",
    // "Complete the survey automatically"
    autoAdvanceAllowComplete: "Samodejno zaključite anketo",
    // "Show the progress bar"
    showProgressBar: "Pokaži vrstico napredka",
    // "Progress bar alignment"
    progressBarLocation: "Poravnava vrstice napredka",
    // "Question title alignment"
    questionTitleLocation: "Poravnava naslova vprašanja",
    // "Question title width"
    questionTitleWidth: "Širina naslova vprašanja",
    // "Required symbol(s)"
    requiredMark: "Oznaka obveznosti",
    // "Question title template, default is: '{no}. {require} {title}'"
    questionTitleTemplate: "Predloga naslova vprašanja, privzeta vrednost: '{no}. {require} {title}'",
    // "Error message alignment"
    questionErrorLocation: "Poravnava sporočila o napaki",
    // "Focus first question on a new page"
    autoFocusFirstQuestion: "Samodejno osredotoči prvo vprašanje na novi strani",
    // [Auto-translated] "Enable choice shortcuts"
    choiceShortcutsEnabled: "Omogočite bližnjice izbire",
    // [Auto-translated] "Show formatting toolbar"
    toolbarVisibility: "Prikaži orodno vrstico za oblikovanje",
    // [Auto-translated] "Show keyboard hints"
    showKeyboardHints: "Pokaži namige za tipkovnico",
    // "Question order"
    questionOrder: "Vrsta vprašanj",
    // "Time limit to complete the survey"
    timeLimit: "Časovna omejitev za izpolnitev ankete",
    // "Time limit to complete one page"
    timeLimitPerPage: "Časovna omejitev za eno stran",
    // "Use a timer"
    showTimer: "Uporabi timer",
    // "Timer alignment"
    timerLocation: "Poravnava timerja",
    // "Timer mode"
    timerInfoMode: "Način timerja",
    // "Enable entry addition"
    allowAddPanel: "Omogoči dodajanje panela",
    // "Enable entry removal"
    allowRemovePanel: "Omogoči odstranjevanje panela",
    // "\"Add Entry\" button text"
    addPanelText: "Besedilo gumba \"Dodaj panel\"",
    // "\"Remove Entry\" button text"
    removePanelText: "Besedilo gumba \"Odstrani panel\"",
    // "Show all elements on one page"
    isSinglePage: "Pokaži vse elemente na eni strani",
    // "HTML markup"
    html: "HTML oznaka",
    // "Answer"
    setValue: "Odgovor",
    // "Storage format"
    dataFormat: "Oblikovanje shranjevanja",
    // "Enable row addition"
    allowAddRows: "Omogoči dodajanje vrstic",
    // "Enable row removal"
    allowRemoveRows: "Omogoči odstranjevanje vrstic",
    // "Enable row reordering"
    allowRowReorder: "Omogoči preurejanje vrstic",
    // "Does not apply if you specify the exact display area width or height."
    responsiveImageSizeHelp: "To ne velja, če določite točno širino ali višino prikaznega območja.",
    // "Minimum display area width"
    minImageWidth: "Minimalna širina prikaznega območja",
    // "Maximum display area width"
    maxImageWidth: "Maksimalna širina prikaznega območja",
    // "Minimum display area height"
    minImageHeight: "Minimalna višina prikaznega območja",
    // "Maximum display area height"
    maxImageHeight: "Maksimalna višina prikaznega območja",
    // "Minimum value"
    minValue: "Minimalna vrednost",
    // "Maximum value"
    maxValue: "Maksimalna vrednost",
    // "Case insensitive"
    caseInsensitive: "Brez upoštevanja velikosti črk",
    // "Minimum length (in characters)"
    minLength: "Minimalna dolžina (v znakih)",
    // "Allow digits"
    allowDigits: "Omogoči številke",
    // "Minimum count"
    minCount: "Minimalno število",
    // "Maximum count"
    maxCount: "Maksimalno število",
    // "Regular expression"
    regex: "Regularni izraz",
    surveyvalidator: {
      // [Auto-translated] "Notification message for invalid input"
      text: "Obvestilo o neveljavnom vnosu",
      // [Auto-translated] "Valid when"
      expression: "Velja, ko",
      // [Auto-translated] "Notification type"
      notificationType: "Vrsta obvestila",
      // [Auto-translated] "Maximum length (in characters)"
      maxLength: "Največja dolžina (v črkah)"
    },
    // "Total row header"
    totalText: "Povzetek vrstice",
    // "Aggregation method"
    totalType: "Metoda agregacije",
    // "Total value expression"
    totalExpression: "Izraz za skupno vrednost",
    // "Total value display format"
    totalDisplayStyle: "Format prikaza skupne vrednosti",
    // "Currency"
    totalCurrency: "Valuta",
    // "Formatted string"
    totalFormat: "Formatiran niz",
    // "Survey logo"
    logo: "Logotip ankete",
    // "Survey layout"
    questionsOnPageMode: "Postavitev ankete",
    // "Restrict answer length"
    maxTextLength: "Omejitev dolžine odgovora",
    // "Restrict comment length"
    maxCommentLength: "Omejitev dolžine komentarja",
    // "Comment area height (in lines)"
    commentAreaRows: "Višina območja za komentarje (v vrsticah)",
    // "Auto-expand text areas"
    autoGrowComment: "Samodejno širjenje besedilnih področij",
    // "Allow users to resize text areas"
    allowResizeComment: "Omogoči spremembo velikosti besedilnih področij",
    // "Update input field values"
    textUpdateMode: "Posodobi vrednosti v vhodnih poljih",
    // "Input mask type"
    maskType: "Vrsta maske za vnos",
    // "Set focus on the first invalid answer"
    autoFocusFirstError: "Nastavi fokus na prvi neveljaven odgovor",
    // "Run validation"
    checkErrorsMode: "Izvedi preverjanje",
    // "Validate empty fields on lost focus"
    validateVisitedEmptyFields: "Preveri prazna polja pri izgubi fokusa",
    // "Redirect to an external link after submission"
    navigateToUrl: "Preusmeri na zunanjo povezavo po oddaji",
    // "Dynamic external link"
    navigateToUrlOnCondition: "Dinamična zunanja povezava",
    // "Markup to show if the user already filled out this survey"
    completedBeforeHtml: "Označevanje za prikaz, če je uporabnik že izpolnil to anketo",
    // "\"Thank You\" page markup"
    completedHtml: "Označevanje za stran »Hvala«",
    // "Dynamic \"Thank You\" page markup"
    completedHtmlOnCondition: "Dinamično označevanje strani »Hvala«",
    // "Markup to show while survey model is loading"
    loadingHtml: "Označevanje za prikaz med nalaganjem modela ankete",
    // "Comment area text"
    commentText: "Besedilo območja za komentarje",
    // "Autocomplete type"
    autocomplete: "Vrsta samodejnega dopolnjevanja",
    // "Label for \"True\""
    labelTrue: "Oznaka za »Resnično«",
    // "Label for \"False\""
    labelFalse: "Oznaka za »Neresnično«",
    // "Show the Clear button"
    allowClear: "Prikaži gumb za brisanje",
    // [Auto-translated] "Search mode"
    searchMode: "Način iskanja",
    // "Display format"
    displayStyle: "Format prikaza",
    // "Formatted string"
    format: "Formatiran niz",
    // "Maximum fractional digits"
    maximumFractionDigits: "Največje število decimalnih mest",
    // "Minimum fractional digits"
    minimumFractionDigits: "Najmanjše število decimalnih mest",
    // "Display grouping separators"
    useGrouping: "Prikaži ločevalce za skupine",
    // "Enable multiple file upload"
    allowMultiple: "Omogoči večkratno nalaganje datotek",
    // "Preview uploaded images"
    allowImagesPreview: "Ogled prenesenih slik",
    // [Auto-translated] "Accepted file categories"
    acceptedCategories: "Sprejete kategorije datotek",
    // "Accepted file types"
    acceptedTypes: "Dovoljeni tipi datotek",
    // "Wait for upload to complete"
    waitForUpload: "Počakaj, da se nalaganje zaključi",
    // "Row details alignment"
    detailPanelMode: "Poravnava širjenja vrstice",
    // "Minimum row count"
    minRowCount: "Najmanjše število vrstic",
    // "Maximum row count"
    maxRowCount: "Največje število vrstic",
    // [Auto-translated] "Row count expression"
    rowCountExpression: "Izraz za število vrstic",
    // "Confirm row removal"
    confirmDelete: "Potrdi brisanje vrstice",
    // "Confirmation message"
    confirmDeleteText: "Sporočilo za potrditev",
    // "Initial number of entries"
    panelCount: "Začetno število panelov",
    // "Minimum number of entries"
    minPanelCount: "Najmanjše število panelov",
    // "Maximum number of entries"
    maxPanelCount: "Največje število panelov",
    // [Auto-translated] "Entry count expression"
    panelCountExpression: "Izraz za število vstopov",
    // "Initial entry state"
    panelsState: "Stanje znotraj zapiranja panela",
    // "\"Previous Entry\" button text"
    prevPanelText: "Besedilo gumba »Prejšnji panel«",
    // "\"Next Entry\" button text"
    nextPanelText: "Besedilo gumba »Naslednji panel«",
    // "\"Remove Entry\" button alignment"
    removePanelButtonLocation: "Poravnava gumba »Odstrani panel«",
    // "Hide the question if it has no rows"
    hideIfRowsEmpty: "Skrij vprašanje, če nima vrstic",
    // "Hide columns if there are no rows"
    hideColumnsIfEmpty: "Skrij stolpce, če ni vrstic",
    // "Custom rating values"
    rateValues: "Prilagojene vrednosti ocene",
    // "Rating count"
    rateCount: "Število ocen",
    // "Rating configuration"
    autoGenerate: "Konfiguracija ocene",
    slider: {
      // [Auto-translated] "Min value"
      min: "Najmanjša vrednost",
      // [Auto-translated] "Max value"
      max: "Največja vrednost",
      // [Auto-translated] "Step value"
      step: "Vrednost koraka",
      // [Auto-translated] "Show scale labels"
      showLabels: "Prikaz oznak merila",
      // [Auto-translated] "Show tooltips"
      tooltipVisibility: "Pokaži opise orodij",
      // [Auto-translated] "Allow thumb crossing"
      allowSwap: "Dovoli prekrižanje palca",
      // [Auto-translated] "Number of auto-generated labels"
      labelCount: "Število samodejno ustvarjenih nalepk",
      // [Auto-translated] "Min value expression"
      minValueExpression: "Izraz najmanjše vrednosti",
      // [Auto-translated] "Max value expression"
      maxValueExpression: "Izraz največje vrednosti",
      // [Auto-translated] "Scale labels configuration"
      autoGenerate: "Konfiguracija nalepk merila",
      // [Auto-translated] "Slider type"
      sliderType: "Vrsta drsnika",
      // [Auto-translated] "Min range length"
      minRangeLength: "Najmanjša dolžina razpona",
      // [Auto-translated] "Max range length"
      maxRangeLength: "Največja dolžina območja",
      // [Auto-translated] "Custom labels"
      customLabels: "Oznake po meri",
      // [Auto-translated] "Label format"
      labelFormat: "Oblika nalepke",
      // [Auto-translated] "Tooltip format"
      tooltipFormat: "Oblika opisa orodja"
    },
    imagemap: {
      // [Auto-translated] "Image URL"
      imageLink: "URL slike",
      // [Auto-translated] "Areas"
      areas: "Območja",
      // [Auto-translated] "Allow multiple selections"
      multiSelect: "Dovolite več izbir",
      // [Auto-translated] "Value property name"
      valuePropertyName: "Ime vrednostne nepremičnine",
      // [Auto-translated] "Shape"
      shape: "Oblika",
      // [Auto-translated] "Idle fill color"
      idleFillColor: "Barva za praznovanje",
      // [Auto-translated] "Idle stroke color"
      idleStrokeColor: "Barva prostega hoda",
      // [Auto-translated] "Idle stroke width"
      idleStrokeWidth: "Širina hoda prostega teka",
      // [Auto-translated] "Hover fill color"
      hoverFillColor: "Lebdeča polnilna barva",
      // [Auto-translated] "Hover stroke color"
      hoverStrokeColor: "Barva poteze z miško",
      // [Auto-translated] "Hover stroke width"
      hoverStrokeWidth: "Širina poteze z mišjem",
      // [Auto-translated] "Selected fill color"
      selectedFillColor: "Izbrana barva polnila",
      // [Auto-translated] "Selected stroke color"
      selectedStrokeColor: "Izbrana barva potez",
      // [Auto-translated] "Selected stroke width"
      selectedStrokeWidth: "Izbrana širina poteze",
      // [Auto-translated] "Maximum selected areas"
      maxSelectedAreas: "Največ izbranih območij",
      // [Auto-translated] "Minimum selected areas"
      minSelectedAreas: "Minimalno izbrana območja"
    },
    imagemaparea: {
      // [Auto-translated] "Value"
      value: "Vrednost",
      // [Auto-translated] "Shape"
      shape: "Oblika",
      // [Auto-translated] "Coordinates"
      coords: "Koordinate",
      // [Auto-translated] "Idle fill color"
      idleFillColor: "Barva za praznovanje",
      // [Auto-translated] "Idle stroke color"
      idleStrokeColor: "Barva prostega hoda",
      // [Auto-translated] "Idle stroke width"
      idleStrokeWidth: "Širina hoda prostega teka",
      // [Auto-translated] "Hover fill color"
      hoverFillColor: "Lebdeča polnilna barva",
      // [Auto-translated] "Hover stroke color"
      hoverStrokeColor: "Barva poteze z miško",
      // [Auto-translated] "Hover stroke width"
      hoverStrokeWidth: "Širina poteze z mišjem",
      // [Auto-translated] "Selected fill color"
      selectedFillColor: "Izbrana barva polnila",
      // [Auto-translated] "Selected stroke color"
      selectedStrokeColor: "Izbrana barva potez",
      // [Auto-translated] "Selected stroke width"
      selectedStrokeWidth: "Izbrana širina poteze"
    },
    file: {
      // [Auto-translated] "Image height"
      imageHeight: "Višina slike",
      // [Auto-translated] "Image width"
      imageWidth: "Širina slike",
      // [Auto-translated] "Confirm file deletion"
      confirmDelete: "Potrdite izbris datoteke"
    },
    // "Hide the question if it has no choices"
    hideIfChoicesEmpty: "Skrij vprašanje, če nima možnosti",
    // "Minimum width"
    minWidth: "Najmanjša širina",
    // "Maximum width"
    maxWidth: "Največja širina",
    // "Width"
    width: "Širina",
    // "Show column headers"
    showHeader: "Prikaži glave stolpcev",
    // "Show horizontal scrollbar"
    horizontalScroll: "Prikaži horizontalni drsnik",
    // "Minimum column width"
    columnMinWidth: "Najmanjša širina stolpca",
    // "Row header width"
    rowTitleWidth: "Širina glave vrstice",
    // "Value to store when \"True\" is selected"
    valueTrue: "Vrednost, ki jo shranimo, ko je izbrano »Resnično«",
    // "Value to store when \"False\" is selected"
    valueFalse: "Vrednost, ki jo shranimo, ko je izbrano »Neresnično«",
    // "\"Value is below minimum\" error message"
    minErrorText: "Sporočilo o napaki »Vrednost je pod minimalno vrednostjo«",
    // "\"Value exceeds maximum\" error message"
    maxErrorText: "Sporočilo o napaki »Vrednost presega največjo vrednost«",
    // [Auto-translated] "\"Value does not match step size\" error message"
    stepErrorText: "Sporočilo o napaki \"Vrednost ne ustreza velikosti koraka\"",
    // "\"Empty comment\" error message"
    otherErrorText: "Sporočilo o napaki »Prazni komentar«",
    // "Error message for duplicate responses"
    keyDuplicationError: "Sporočilo o napaki za podvojene odgovore",
    // "Minimum choices to select"
    minSelectedChoices: "Minimalno število izbranih možnosti",
    // "Maximum choices to select"
    maxSelectedChoices: "Največje število izbranih možnosti",
    // "Logo width"
    logoWidth: "Širina logotipa",
    // "Logo height"
    logoHeight: "Višina logotipa",
    // "Read-only"
    readOnly: "Samo za branje",
    // [Auto-translated] "Read-only mode"
    readOnlyMode: "Način samo za branje",
    // "Disable the read-only mode if"
    enableIf: "Onemogoči način samo za branje, če",
    // "\"No rows\" message"
    noRowsText: "Sporočilo »Ni vrstic«",
    // "Separate special choices"
    separateSpecialChoices: "Ločene posebne možnosti",
    // "Copy choices from the following question"
    choicesFromQuestion: "Kopiraj možnosti iz naslednjega vprašanja",
    // "Which choice options to copy"
    choicesFromQuestionMode: "Katero izbiro možnosti kopirati",
    // "Use values from the following matrix column or panel question as choice IDs"
    choiceValuesFromQuestion: "Uporabi vrednosti iz naslednje matrične vrstice ali panela kot ID-jev možnosti",
    // "Use values from the following matrix column or panel question as choice texts"
    choiceTextsFromQuestion: "Uporabi vrednosti iz naslednje matrične vrstice ali panela kot besedila možnosti",
    // "Display page titles in the progress bar"
    progressBarShowPageTitles: "Prikaz naslovov strani v napredku",
    // [Auto-translated] "Display navigation text in the progress bar"
    progressBarShowNavigationText: "Prikaži navigacijsko besedilo v vrstici napredka",
    // [Auto-translated] "Navigation text alignment"
    progressBarNavigationTextLocation: "Poravnava navigacijskega besedila",
    // "Display page numbers in the progress bar"
    progressBarShowPageNumbers: "Prikaz številk strani v napredku",
    // "Add a comment box"
    showCommentArea: "Dodaj polje za komentarje",
    // "Placeholder text for the comment box"
    commentPlaceholder: "Besedilo za polje s komentarji",
    // "Show the labels as extreme values"
    displayRateDescriptionsAsExtremeItems: "Prikaz oznak kot ekstremnih vrednosti",
    // "Row order"
    rowOrder: "Vrsta vrstic",
    // "Nested column count"
    columnColCount: "Število gnezdenih stolpcev",
    // "Correct Answer"
    correctAnswer: "Pravilni odgovor",
    // "Default Values"
    defaultPanelValue: "Privzete vrednosti",
    // "Cell Texts"
    cells: "Besedila celic",
    // "Select a file or paste a file link..."
    fileInputPlaceholder: "Izberite datoteko ali prilepite povezavo do datoteke...",
    // "Prevent duplicate responses in the following column"
    keyName: "Prepreči podvojene odgovore v naslednjem stolpcu",
    itemvalue: {
      // "Make the option visible if"
      visibleIf: "Naredi možnost vidno, če",
      // "Make the option selectable if"
      enableIf: "Naredi možnost izbirno, če"
    },
    "itemvalue@rows": {
      // "Make the row visible if"
      visibleIf: "Naredi vrstico vidno, če",
      // "Make the row editable if"
      enableIf: "Naredi vrstico urejljivo, če"
    },
    imageitemvalue: {
      // "Alt text"
      text: "Alt besedilo"
    },
    // "Logo alignment"
    logoPosition: "Poravnava logotipa",
    // "Preview mode"
    previewMode: "Način predogleda",
    // "Enable grid layout"
    gridLayoutEnabled: "Omogoči mrežno postavitev",
    // "Grid columns"
    gridLayoutColumns: "Mrežne stolpce",
    // "Mask settings"
    maskSettings: "Nastavitve maske",
    // "Row details error message alignment"
    detailErrorLocation: "Poravnava sporočila o napaki pri razširitvi vrstice",
    // Creator tabs
    tabs: {
      // "General"
      general: "Splošno",
      // "HTML Editor"
      html: "HTML Urejevalnik",
      // "Columns"
      columns: "Stolpci",
      // "Rows"
      rows: "Vrstice",
      // [Auto-translated] "Entries"
      entries: "Prispevki",
      // "Choice Options"
      choices: "Možnosti izbire",
      // "Items"
      items: "Postavke",
      // "Visible If"
      visibleIf: "Vidno, če",
      // "Editable If"
      enableIf: "Omogočeno, če",
      // "Required If"
      requiredIf: "Zahtevano, če",
      // "Rating Values"
      rateValues: "Vrednosti ocene",
      // [Auto-translated] "Slider Settings"
      sliderSettings: "Nastavitve drsnika",
      // [Auto-translated] "Filter Settings"
      filterSettings: "Nastavitve filtra",
      // [Auto-translated] "Filter Presets"
      filterPresets: "Prednastavitve filtrov",
      // "Choices from a Web Service"
      choicesByUrl: "Možnosti iz spletne storitve",
      // "Numbering"
      numbering: "Številčenje",
      // "Validators"
      validators: "Preverjevalniki",
      // "Navigation"
      navigation: "Navigacija",
      // "Question Settings"
      question: "Nastavitve vprašanja",
      // "Pages"
      pages: "Strani",
      // [Auto-translated] "Regional Formats"
      regionalFormat: "Regionalni formati",
      // "Quiz Mode"
      timer: "Način kviza",
      // "Calculated Values"
      calculatedValues: "Izračunane vrednosti",
      // "Triggers"
      triggers: "Sprožilci",
      // "Title template"
      templateTitle: "Predloga naslova",
      // "Totals"
      totals: "Skupaj",
      // "Conditions"
      logic: "Pogoji",
      // "Input Mask Settings"
      mask: "Nastavitve maske za vnos",
      layout: {
        // "Panel Layout"
        panel: "Postavitev panela",
        // "Layout"
        question: "Postavitev vprašanja",
        // "Layout"
        base: "Osnovna postavitev"
      },
      // "Data"
      data: "Podatki",
      // "Validation"
      validation: "Preverjanje",
      // "Individual Cell Texts"
      cells: "Besedila posameznih celic",
      // "\"Thank You\" Page"
      showOnCompleted: "Stran 'Hvala' (Po zaključku)",
      // "Logo in the Survey Header"
      logo: "Logo v glavi ankete",
      // "Expression"
      expression: "Izraz",
      // "Question Settings"
      questionSettings: "Nastavitve vprašanja",
      // "Header"
      header: "Glava",
      // "Background"
      background: "Ozadetje",
      // "Appearance"
      appearance: "Videzo",
      // "Accent colors"
      accentColors: "Poudarjene barve",
      // "Surface background"
      surfaceBackground: "Ozadetje površine",
      // "Scaling"
      scaling: "Spreminjanje velikosti",
      // "Others"
      others: "Drugi"
    },
    // "Items"
    items: "Postavke",
    // "Make choices visible if"
    choicesVisibleIf: "Pokaži možnosti, če",
    // "Make choices selectable if"
    choicesEnableIf: "Omogoči možnosti, če",
    // "Increase the inner indent"
    innerIndent: "Povečaj notranji zamik",
    // "Use answers from the last entry as default"
    copyDefaultValueFromLastEntry: "Uporabi odgovore iz zadnjega vnosa kot privzete",
    // "Type expression here..."
    emptyExpressionPlaceHolder: "Vnesite izraz tukaj...",
    // "Clear hidden question values"
    clearIfInvisible: "Počisti skrite vrednosti vprašanj",
    // "Store values in the following property"
    valuePropertyName: "Shrani vrednosti v naslednjo lastnost",
    // "Enable search-as-you-type"
    searchEnabled: "Omogoči iskanje med tipkanjem",
    // "Hide selected items"
    hideSelectedItems: "Skrij izbrane postavke",
    // "Collapse the dropdown upon selection"
    closeOnSelect: "Zaprti spustni seznam ob izbiri",
    // "Vertical alignment within cells"
    verticalAlign: "Verticalno poravnavanje v celicah",
    // "Alternate row colors"
    alternateRows: "Izmenični barvni odtenki vrstic",
    // "Make columns visible if"
    columnsVisibleIf: "Pokaži stolpce, če",
    // "Make rows visible if"
    rowsVisibleIf: "Pokaži vrstice, če",
    // "Placeholder text for the comment box"
    otherPlaceholder: "Besedilo za nadomestno polje za komentarje",
    // "Placeholder text for Local file"
    filePlaceholder: "Besedilo za nadomestno polje za lokalno datoteko",
    // "Placeholder text for Camera"
    photoPlaceholder: "Besedilo za nadomestno polje za kamero",
    // "Placeholder text for Local file or Camera"
    fileOrPhotoPlaceholder: "Besedilo za nadomestno polje za lokalno datoteko ali kamero",
    // "Rating icon"
    rateType: "Vrsta ikone za ocenjevanje",
    // "Ex.: https://api.example.com/books"
    url_placeholder: "Npr.: https://api.example.com/books",
    // "Ex.: categories.fiction"
    path_placeholder: "Npr.: categories.fiction",
    // "Ex.: a)"
    questionStartIndex_placeholder: "Npr.: a)",
    // "Ex.: 6in"
    width_placeholder: "Npr.: 6in",
    // "Ex.: 600px"
    minWidth_placeholder: "Npr.: 600px",
    // "Ex.: 50%"
    maxWidth_placeholder: "Npr.: 50%",
    // "auto"
    imageHeight_placeholder: "avtomatsko",
    // "auto"
    imageWidth_placeholder: "avtomatsko",
    // [Auto-translated] "Ex.: 100px"
    itemTitleWidth_placeholder: "Primer: 100px",
    theme: {
      // "Theme"
      themeName: "Tema",
      // "Question appearance"
      isPanelless: "Pogled vprašanja",
      // "Background and corner radius"
      editorPanel: "Ozadje in polmer robov",
      // "Background and corner radius"
      questionPanel: "Ozadje in polmer robov",
      // "Accent color"
      primaryColor: "Poudarni barvni odtenek",
      // "Panel and question box opacity"
      panelBackgroundTransparency: "Prosojnost panela in okvirja vprašanja",
      // "Input element opacity"
      questionBackgroundTransparency: "Prosojnost vhodnega elementa",
      // "Survey font size"
      fontSize: "Velikost pisave ankete",
      // "Survey scale factor"
      scale: "Delež lestvice ankete",
      // "Corner radius"
      cornerRadius: "Polmer robov",
      // "Advanced mode"
      advancedMode: "Napreden način",
      // "Title font"
      pageTitle: "Pisava naslova strani",
      // "Description font"
      pageDescription: "Pisava opisa strani",
      // "Title font"
      questionTitle: "Pisava naslova vprašanja",
      // "Description font"
      questionDescription: "Pisava opisa vprašanja",
      // "Font"
      inputContent: "Pisava",
      // "Opacity"
      backgroundOpacity: "Prosojnost", // Auto-generated string
      // [Auto-translated] "Survey font family"
      "--sjs2-typography-font-family-text": "Družina pisav za pregled",
      // [Auto-translated] "Background color"
      "--sjs2-color-utility-surface-survey": "Barva ozadja",
      // [Auto-translated] "Accent background colors"
      "--sjs2-color-project-brand-600": "Poudarjene barve ozadja",
      // [Auto-translated] "Accent foreground colors"
      "--sjs2-color-fg-brand-on-primary": "Poudarjene barve v ospredju",
      // [Auto-translated] "Error message colors"
      "--sjs2-color-bg-alert-primary": "Barve sporočil o napakah",
      // [Auto-translated] "Shadow effects"
      "--sjs2-border-effect-surface-default": "Senčni učinki",
      // [Auto-translated] "Shadow effects"
      "--sjs2-border-effect-component-formbox-default": "Senčni učinki",
      // [Auto-translated] "Colors"
      "--sjs2-color-component-input-default-line": "Barve"
    },
    "header@header": {
      // "View"
      headerView: "Pogled",
      // "Logo alignment"
      logoPosition: "Poravnava logotipa",
      // "Survey title font"
      surveyTitle: "Pisava naslova ankete",
      // "Survey description font"
      surveyDescription: "Pisava opisa ankete",
      // "Survey title font"
      headerTitle: "Pisava naslova glave",
      // "Survey description font"
      headerDescription: "Pisava opisa glave",
      // "Content area width"
      inheritWidthFrom: "Širina vsebinskega področja",
      // "Text width"
      textAreaWidth: "Širina besedila",
      // "Background color"
      backgroundColorSwitch: "Barva ozadja",
      // "Background image"
      backgroundImage: "Ozadje slike",
      // "Opacity"
      backgroundImageOpacity: "Prosojnost ozadja slike",
      // "Overlap"
      overlapEnabled: "Prekrivanje omogočeno",
      // "Logo alignment"
      logoPositionX: "Poravnava logotipa",
      // "Survey title alignment"
      titlePositionX: "Poravnava naslova ankete",
      // "Survey description alignment"
      descriptionPositionX: "Poravnava opisa ankete"
    }
  },
  // Property values
  pv: {
    // "true"
    "true": "resnično",
    // "false"
    "false": "napačno",
    // "Local file"
    file: "Lokalna datoteka",
    // "Camera"
    camera: "Kamera",
    // "Local file or Camera"
    "file-camera": "Lokalna datoteka ali Kamera",
    // "Inherit"
    inherit: "Dedovanje",
    // "Inherit"
    default: "Privzeto",
    // "Initial"
    initial: "Začetno",
    // "Random"
    random: "Naključno",
    // "Collapsed"
    collapsed: "Zmanjšano",
    // "Expanded"
    expanded: "Razširjeno",
    // "None"
    none: "Brez",
    // "Ascending"
    asc: "Naraščajoče",
    // "Descending"
    desc: "Padajoče",
    // "Selected"
    selected: "Izbrano",
    // "Unselected"
    unselected: "Neizbrano",
    // "decimal"
    decimal: "decimalno",
    // "currency"
    currency: "valuta",
    // "percent"
    percent: "odstotek",
    // "First panel is expanded"
    firstExpanded: "Prvi panel je razširjen",
    // "Hide question numbers"
    off: "Skrij številke vprašanj",
    // "List"
    list: "Seznam",
    // "Carousel"
    carousel: "Krožni pregled",
    // "Tabs"
    tab: "Zavihek",
    // "Horizontal"
    horizontal: "Horizontalno",
    // "Vertical"
    vertical: "Vertikalno",
    // "Top"
    top: "Zgoraj",
    // "Bottom"
    bottom: "Spodaj",
    // "Top and bottom"
    topBottom: "Zgoraj in spodaj",
    // "Left"
    left: "Levo",
    // "Right"
    right: "Desno",
    // "Center"
    center: "Središče",
    // "Left and right"
    leftRight: "Levo in desno",
    // "Middle"
    middle: "Sredina",
    // "color"
    color: "barva",
    // "date"
    date: "datum",
    // "datetime"
    datetime: "datum in čas",
    // "datetime-local"
    "datetime-local": "lokalni datum in čas",
    // "email"
    email: "e-pošta",
    // "month"
    month: "mesec",
    // "number"
    number: "številka",
    // "password"
    password: "geslo",
    // "range"
    range: "obseg",
    // "tel"
    tel: "telefon",
    // "text"
    text: "besedilo",
    // "time"
    time: "čas",
    // [Auto-translated] "url"
    url: "url",
    // "week"
    week: "teden",
    // "Hidden"
    hidden: "Skrito",
    // "Contain"
    contain: "Vsebuje",
    // "Cover"
    cover: "Prekriva",
    // "Fill"
    fill: "Izpolni",
    // "Next"
    next: "Naprej",
    // "Last"
    last: "Zadnji",
    // "Upon survey completion"
    onComplete: "Ob zaključku ankete",
    // "When question gets hidden"
    onHidden: "Ko je vprašanje skrito",
    // "When question or its panel/page gets hidden"
    onHiddenContainer: "Ko je vprašanje ali njegov panel/stran skrita",
    clearInvisibleValues: {
      // "Never"
      none: "Nikoli"
    },
    clearIfInvisible: {
      // "Never"
      none: "Nikoli"
    },
    readOnlyMode: {
      // [Auto-translated] "Read-only"
      readonly: "Samo za branje",
      // [Auto-translated] "View"
      view: "Pogled"
    },
    // [Auto-translated] "Radio buttons"
    radio: "Radijski gumbi",
    inputType: {
      // "Color"
      color: "Barva",
      // "Date"
      date: "Datum",
      // "Date and Time"
      "datetime-local": "Datum a čas",
      // "Email"
      email: "E-mail",
      // "Month"
      month: "Měsíc",
      // "Number"
      number: "Číslo",
      // "Password"
      password: "Heslo",
      // "Range"
      range: "Rozsah",
      // "Phone Number"
      tel: "Telefonní číslo",
      // [Auto-translated] "Text"
      text: "Besedilo",
      // "Time"
      time: "Čas",
      // [Auto-translated] "URL"
      url: "URL",
      // "Week"
      week: "Týden"
    },
    sliderType: {
      // [Auto-translated] "Single-Value"
      single: "Enojna vrednost",
      // [Auto-translated] "Range"
      range: "Razpon"
    },
    tooltipVisibility: {
      // [Auto-translated] "Auto"
      auto: "Auto",
      // [Auto-translated] "Always"
      always: "Zmeraj",
      // [Auto-translated] "Never"
      never: "Nikoli"
    },
    notificationType: {
      // [Auto-translated] "Error"
      error: "Napaka",
      // [Auto-translated] "Warning"
      warning: "Opozorilo",
      // [Auto-translated] "Informational"
      info: "Informativne"
    },
    cameraFacingMode: {
      // [Auto-translated] "Front"
      user: "Spredaj",
      // [Auto-translated] "Rear"
      environment: "Zadnji del"
    },
    acceptedCategories: {
      // [Auto-translated] "Images"
      image: "Slike",
      // [Auto-translated] "Videos"
      video: "Videi",
      // [Auto-translated] "Audio"
      audio: "Zvok",
      // [Auto-translated] "Documents"
      document: "Dokumenti",
      // [Auto-translated] "Archives"
      archive: "Arhiv",
      // [Auto-translated] "Custom"
      custom: "Običaj"
    },
    autocomplete: {
      // "Full Name"
      name: "Celé jméno",
      // [Auto-translated] "Prefix"
      "honorific-prefix": "Predpona",
      // "First Name"
      "given-name": "Křestní jméno",
      // "Middle Name"
      "additional-name": "Střední jméno",
      // "Last Name"
      "family-name": "Příjmení",
      // "Suffix"
      "honorific-suffix": "Přípona",
      // "Nickname"
      nickname: "Přezdívka",
      // "Job Title"
      "organization-title": "Pozice",
      // "User Name"
      username: "Uživatelské jméno",
      // "New Password"
      "new-password": "Nové heslo",
      // "Current Password"
      "current-password": "Aktuální heslo",
      // "Organization Name"
      organization: "Název organizace",
      // "Full Street Address"
      "street-address": "Celá adresa",
      // "Address Line 1"
      "address-line1": "Adresa řádek 1",
      // "Address Line 2"
      "address-line2": "Adresa řádek 2",
      // "Address Line 3"
      "address-line3": "Adresa řádek 3",
      // "Level 4 Address"
      "address-level4": "Úroveň 4 adresa",
      // "Level 3 Address"
      "address-level3": "Úroveň 3 adresa",
      // "Level 2 Address"
      "address-level2": "Úroveň 2 adresa",
      // "Level 1 Address"
      "address-level1": "Úroveň 1 adresa",
      // "Country Code"
      country: "Kód země",
      // "Country Name"
      "country-name": "Název země",
      // "Postal Code"
      "postal-code": "PSČ",
      // "Cardholder Name"
      "cc-name": "Jméno držitele karty",
      // "Cardholder First Name"
      "cc-given-name": "Křestní jméno držitele karty",
      // "Cardholder Middle Name"
      "cc-additional-name": "Střední jméno držitele karty",
      // "Cardholder Last Name"
      "cc-family-name": "Příjmení držitele karty",
      // "Credit Card Number"
      "cc-number": "Číslo kreditní karty",
      // "Expiration Date"
      "cc-exp": "Datum expirace",
      // "Expiration Month"
      "cc-exp-month": "Měsíc expirace",
      // "Expiration Year"
      "cc-exp-year": "Rok expirace",
      // "Card Security Code"
      "cc-csc": "Kód bezpečnosti karty",
      // "Credit Card Type"
      "cc-type": "Typ kreditní karty",
      // "Transaction Currency"
      "transaction-currency": "Měna transakce",
      // "Transaction Amount"
      "transaction-amount": "Částka transakce",
      // "Preferred Language"
      language: "Preferovaný jazyk",
      // "Birthday"
      bday: "Datum narození",
      // "Birthday Day"
      "bday-day": "Den narození",
      // "Birthday Month"
      "bday-month": "Měsíc narození",
      // "Birthday Year"
      "bday-year": "Rok narození",
      // "Gender"
      sex: "Pohlaví",
      // "Website URL"
      url: "URL webové stránky",
      // "Profile Photo"
      photo: "Profilová fotografie",
      // "Telephone Number"
      tel: "Telefonní číslo",
      // "Country Code for Phone"
      "tel-country-code": "Kód země pro telefon",
      // "National Telephone Number"
      "tel-national": "Národní telefonní číslo",
      // "Area Code"
      "tel-area-code": "Předvolba oblasti",
      // "Local Phone Number"
      "tel-local": "Místní telefonní číslo",
      // "Local Phone Prefix"
      "tel-local-prefix": "Místní telefonní předvolba",
      // "Local Phone Suffix"
      "tel-local-suffix": "Místní telefonní přípona",
      // "Phone Extension"
      "tel-extension": "Telefonní linka",
      // "Email Address"
      email: "Emailová adresa",
      // "Instant Messaging Protocol"
      impp: "Protokol okamžitého zasílání zpráv"
    },
    maskType: {
      // "None"
      none: "Žádný",
      // "Pattern"
      pattern: "Vzor",
      // "Numeric"
      numeric: "Číselný",
      // "Date and Time"
      datetime: "Datum a čas",
      // "Currency"
      currency: "Měna"
    },
    inputTextAlignment: {
      // "Auto"
      auto: "Automaticky",
      // "Left"
      left: "Vlevo",
      // "Right"
      right: "Vpravo"
    },
    // "All"
    all: "Vše",
    // "Page"
    page: "Stránka",
    // "Survey"
    survey: "Průzkum",
    // "When switching to the next page"
    onNextPage: "Při přechodu na další stránku",
    // "After an answer is changed"
    onValueChanged: "Po změně odpovědi",
    questionsOnPageMode: {
      // "Original structure"
      standard: "Původní struktura",
      // "Show all questions on one page"
      singlePage: "Zobrazit všechny otázky na jedné stránce",
      // "Show single question per page"
      questionPerPage: "Zobrazit jednu otázku na stránce",
      // [Auto-translated] "Show single input field per page"
      inputPerPage: "Prikaz enega vnosnega polja na stran"
    },
    // "Show all questions"
    allQuestions: "Zobrazit všechny otázky",
    // "Show answered questions only"
    answeredQuestions: "Zobrazit pouze zodpovězené otázky",
    // "Completed pages"
    pages: "Dokončené stránky",
    // "Answered questions"
    questions: "Zodpovězené otázky",
    // "Answered required questions"
    requiredQuestions: "Zodpovězené povinné otázky",
    // "Valid answers"
    correctQuestions: "Platné odpovědi",
    // "Completed pages (button UI)"
    buttons: "Dokončené stránky (tlačítkový UI)",
    // "Under the input field"
    underInput: "Pod vstupním polem",
    // "Under the question title"
    underTitle: "Pod názvem otázky",
    // "On lost focus"
    onBlur: "Při ztrátě zaměření",
    // "While typing"
    onTyping: "Během psaní",
    // "Under the row"
    underRow: "Pod řádkem",
    // "Under the row, display one section only"
    underRowSingle: "Pod řádkem, zobrazit pouze jednu expanze řádku",
    // "Auto"
    auto: "Automaticky",
    // [Auto-translated] "Always"
    always: "Vedno",
    timerInfoMode: {
      // "Both"
      combined: "Obojí"
    },
    addRowButtonLocation: {
      // "Based on matrix layout"
      default: "Na základě rozložení matice"
    },
    panelsState: {
      // "Locked"
      default: "Zamčeno",
      // "Collapse all"
      collapsed: "Sbalit vše",
      // "Expand all"
      expanded: "Rozbalit vše",
      // "First expanded"
      firstExpanded: "První rozbalený"
    },
    widthMode: {
      // "Static"
      static: "Statické",
      // "Responsive"
      responsive: "Responzivní"
    },
    contentMode: {
      // "Image"
      image: "Obrázek",
      // [Auto-translated] "Video"
      video: "Video",
      // [Auto-translated] "YouTube"
      youtube: "YouTube"
    },
    displayMode: {
      // "Buttons"
      buttons: "Tlačítka",
      // "Dropdown"
      dropdown: "Rozbalovací nabídka",
      // [Auto-translated] "Segmented toggle"
      segmented: "Segmentirani stikalo",
      // [Auto-translated] "Radio buttons"
      radio: "Radijski gumbi",
      // [Auto-translated] "Checkbox"
      checkbox: "Potrditveno polje",
      // [Auto-translated] "Switch"
      switch: "Preklop",
      // [Auto-translated] "Custom"
      custom: "Običaj"
    },
    rateColorMode: {
      // "Default"
      default: "Výchozí",
      // "Scale"
      scale: "Měřítko"
    },
    scaleColorMode: {
      // "Monochrome"
      monochrome: "Monochromatické",
      // "Colored"
      colored: "Barevné"
    },
    autoGenerate: {
      // "Auto-generate"
      "true": "Automatické generování",
      // "Manual"
      "false": "Manuální"
    },
    rateType: {
      // "Labels"
      labels: "Štítky",
      // "Stars"
      stars: "Hvězdičky",
      // "Smileys"
      smileys: "Smajlíky"
    },
    state: {
      // "Locked"
      default: "Zamčeno"
    },
    showQuestionNumbers: {
      // "Auto-numbering"
      default: "Automatsko numerisanje",
      // "Auto-numbering"
      on: "Automatsko numerisanje",
      // "Reset on each page"
      onPage: "Resetuj na svakoj stranici",
      // "Reset on each panel"
      onpanel: "Resetuj na svakom panelu",
      // [Auto-translated] "Recursive numbering"
      recursive: "Rekurzivno številčenje",
      // "No numbering"
      off: "Bez numerisanja"
    },
    descriptionLocation: {
      // "Under the question title"
      underTitle: "Ispod naslova pitanja",
      // "Under the input field"
      underInput: "Ispod unosa"
    },
    selectToRankAreasLayout: {
      // "Next to choices"
      horizontal: "Pored opcija",
      // "Above choices"
      vertical: "Iznad opcija"
    },
    displayStyle: {
      // [Auto-translated] "Decimal"
      decimal: "Decimalno",
      // "Currency"
      currency: "Valuta",
      // "Percentage"
      percent: "Procenat",
      // "Date"
      date: "Datum"
    },
    totalDisplayStyle: {
      // [Auto-translated] "Decimal"
      decimal: "Decimalno",
      // "Currency"
      currency: "Valuta",
      // "Percentage"
      percent: "Procenat",
      // "Date"
      date: "Datum"
    },
    rowOrder: {
      // "Original"
      initial: "Izvorno"
    },
    questionOrder: {
      // "Original"
      initial: "Izvorno"
    },
    progressBarLocation: {
      // "Top"
      top: "Zgoraj",
      // "Bottom"
      bottom: "Spodaj",
      // "Top and bottom"
      topbottom: "Zgoraj in spodaj",
      // "Above the header"
      aboveheader: "Nad naslovom",
      // "Below the header"
      belowheader: "Pod naslovom",
      // "Hidden"
      off: "Skrito"
    },
    progressBarNavigationTextLocation: {
      // [Auto-translated] "Inline"
      inline: "Inline"
    },
    // "Sum"
    sum: "Vsota",
    // "Count"
    count: "Štetje",
    // [Auto-translated] "Min"
    min: "Min",
    // [Auto-translated] "Max"
    max: "Max",
    // "Avg"
    avg: "Povprečje",
    searchMode: {
      // "Contains"
      contains: "Vsebuje",
      // "Starts with"
      startsWith: "Se začne z"
    },
    backgroundImageFit: {
      // "Auto"
      auto: "Samodejno",
      // "Cover"
      cover: "Pokrij",
      // "Contain"
      contain: "Vsebuje",
      // "Stretch"
      fill: "Raztegniti",
      // "Tile"
      tile: "Ploščice"
    },
    backgroundImageAttachment: {
      // "Fixed"
      fixed: "Fiksno",
      // "Scroll"
      scroll: "Pomikanje"
    },
    headerView: {
      // "Basic"
      basic: "Osnovno",
      // "Advanced"
      advanced: "Napredno"
    },
    inheritWidthFrom: {
      // "Same as survey"
      survey: "Enako kot raziskava",
      // "Same as container"
      container: "Enako kot vsebnik"
    },
    backgroundColorSwitch: {
      // "None"
      none: "Nič",
      // "Accent color"
      accentColor: "Poudarna barva",
      // "Custom"
      custom: "Po meri"
    },
    colorPalette: {
      // "Light"
      light: "Svetla",
      // "Dark"
      dark: "Temna"
    },
    isPanelless: {
      // "Default"
      "false": "Privzeto",
      // "Without Panels"
      "true": "Brez panelov"
    },
    progressBarInheritWidthFrom: {
      // "Same as survey"
      survey: "Enako kot anketa",
      // "Same as container"
      container: "Enako kot vsebnik"
    },
    toolbarVisibility: {
      // [Auto-translated] "Always"
      always: "Vedno",
      // [Auto-translated] "When the editor has focus"
      onFocus: "Ko ima urejevalnik fokus",
      // [Auto-translated] "When text is selected"
      onTextSelection: "Ko je besedilo izbrano",
      // [Auto-translated] "Never (keyboard shortcuts only)"
      never: "Nikoli (samo bližnjice na tipkovnici)"
    },
    showKeyboardHints: {
      // [Auto-translated] "Inherit"
      auto: "Dedovanje",
      // [Auto-translated] "Hide"
      "false": "Skrij se",
      // [Auto-translated] "Show"
      "true": "Oddaja"
    }
  },
  // Regions of the "Regional Formats" category. Unlike survey languages, a region can be
  regionLocales: {
    // [Auto-translated] "Arabic"
    ar: "Arabščina",
    // [Auto-translated] "Bulgarian"
    bg: "Bolgarščina",
    // [Auto-translated] "Catalan"
    ca: "Katalonščina",
    // [Auto-translated] "Czech"
    cs: "Češčina",
    // [Auto-translated] "Welsh"
    cy: "Valižanščina",
    // [Auto-translated] "Danish"
    da: "Dansko",
    // [Auto-translated] "German"
    de: "Nemščina",
    // [Auto-translated] "Greek"
    el: "Grščina",
    // [Auto-translated] "English"
    en: "Angleščina",
    // [Auto-translated] "English (Australia)"
    "en-AU": "Angleščina (Avstralija)",
    // [Auto-translated] "English (Canada)"
    "en-CA": "Angleščina (Kanada)",
    // [Auto-translated] "English (United Kingdom)"
    "en-GB": "Angleščina (Združeno kraljestvo)",
    // [Auto-translated] "English (Ireland)"
    "en-IE": "Angleščina (Irska)",
    // [Auto-translated] "English (India)"
    "en-IN": "Angleščina (Indija)",
    // [Auto-translated] "English (New Zealand)"
    "en-NZ": "Angleščina (Nova Zelandija)",
    // [Auto-translated] "English (South Africa)"
    "en-ZA": "Angleščina (Južna Afrika)",
    // [Auto-translated] "Spanish"
    es: "Španščina",
    // [Auto-translated] "Estonian"
    et: "Estonski",
    // [Auto-translated] "Basque"
    eu: "Baskovščina",
    // [Auto-translated] "Persian"
    fa: "Perzijščina",
    // [Auto-translated] "Finnish"
    fi: "Finski",
    // [Auto-translated] "Filipino"
    fil: "Filipinec",
    // [Auto-translated] "French"
    fr: "Francoščina",
    // [Auto-translated] "French (Canada)"
    "fr-CA": "Francoščina (Kanada)",
    // [Auto-translated] "French (Switzerland)"
    "fr-CH": "Francoščina (Švica)",
    // [Auto-translated] "Hebrew"
    he: "Hebrejščina",
    // [Auto-translated] "Hindi"
    hi: "Hindijščina",
    // [Auto-translated] "Croatian"
    hr: "Hrvaško",
    // [Auto-translated] "Haitian Creole"
    ht: "Haitijska kreolščina",
    // [Auto-translated] "Hungarian"
    hu: "Madžarščina",
    // [Auto-translated] "Indonesian"
    id: "Indonezijščina",
    // [Auto-translated] "Icelandic"
    is: "Islandščina",
    // [Auto-translated] "Italian"
    it: "Italijan",
    // [Auto-translated] "Japanese"
    ja: "Japonščina",
    // [Auto-translated] "Georgian"
    ka: "Gruzijski",
    // [Auto-translated] "Kazakh"
    kk: "Kazaščina",
    // [Auto-translated] "Korean"
    ko: "Korejščina",
    // [Auto-translated] "Lithuanian"
    lt: "Litovščina",
    // [Auto-translated] "Latvian"
    lv: "Latvijščina",
    // [Auto-translated] "Macedonian"
    mk: "Makedonec",
    // [Auto-translated] "Burmese"
    mm: "Burmanci",
    // [Auto-translated] "Malay"
    ms: "Malajščina",
    // [Auto-translated] "Dutch"
    nl: "Nizozemščina",
    // [Auto-translated] "Dutch (Belgium)"
    "nl-BE": "Nizozemščina (Belgija)",
    // [Auto-translated] "Norwegian"
    no: "Norwegian",
    // [Auto-translated] "Polish"
    pl: "Poljščina",
    // [Auto-translated] "Portuguese"
    pt: "Portugalščina",
    // [Auto-translated] "Portuguese (Brazil)"
    "pt-BR": "Portugalščina (Brazilija)",
    // [Auto-translated] "Romanian"
    ro: "Romunščina",
    // [Auto-translated] "Russian"
    ru: "Ruščina",
    // [Auto-translated] "Slovak"
    sk: "Slovaška",
    // [Auto-translated] "Slovenian"
    sl: "Slovenščina",
    // [Auto-translated] "Serbian"
    sr: "Srbščina",
    // [Auto-translated] "Swedish"
    sv: "Švedščina",
    // [Auto-translated] "Swahili"
    sw: "Svahili",
    // [Auto-translated] "Telugu"
    tel: "Teluščina",
    // [Auto-translated] "Tajik"
    tg: "Tadžiki",
    // [Auto-translated] "Thai"
    th: "Tajska",
    // [Auto-translated] "Turkish"
    tr: "Turščina",
    // [Auto-translated] "Ukrainian"
    uk: "Ukrajinščina",
    // [Auto-translated] "Urdu"
    ur: "Urdu",
    // [Auto-translated] "Vietnamese"
    vi: "Vietnamci",
    // [Auto-translated] "Chinese"
    zh: "Kitajščina",
    // [Auto-translated] "Chinese (Simplified)"
    "zh-CN": "Kitajščina (poenostavljeno)",
    // [Auto-translated] "Chinese (Traditional)"
    "zh-TW": "Kitajščina (tradicionalna)"
  },
  // Operators
  op: {
    // "Empty"
    empty: "Prazno",
    // "Not empty"
    notempty: "Ni prazno",
    // "Equals"
    equal: "Enako",
    // "Does not equal"
    notequal: "Ni enako",
    // "Contains"
    contains: "Vsebuje",
    // "Does not contain"
    notcontains: "Ne vsebuje",
    // "Any of"
    anyof: "Karkoli od",
    // [Auto-translated] "None of"
    noneof: "Nič od",
    // "All of"
    allof: "Vse od",
    // "Greater than"
    greater: "Večje kot",
    // "Less than"
    less: "Manjše kot",
    // "Greater than or equal to"
    greaterorequal: "Večje ali enako",
    // "Less than or equal to"
    lessorequal: "Manjše ali enako",
    // "and"
    and: "in",
    // "or"
    or: "ali"
  },
  // Preview (Survey)
  ts: {
    // "Select the page to test it"
    selectPage: "Izberi stran za testiranje",
    // "Show invisible elements"
    showInvisibleElements: "Prikaži nevidne elemente",
    // "Hide invisible elements"
    hideInvisibleElements: "Skrij nevidne elemente",
    // [Auto-translated] "Previous"
    prevPage: "Prejšnji",
    // [Auto-translated] "Next"
    nextPage: "Naslednji"
  },
  validators: {
    // "Answer count"
    answercountvalidator: "Število odgovorov",
    // "Email"
    emailvalidator: "E-pošta",
    // "Expression"
    expressionvalidator: "Izraz",
    // "Number"
    numericvalidator: "Število",
    // [Auto-translated] "Regex"
    regexvalidator: "Regex",
    // "Text"
    textvalidator: "Besedilo"
  },
  triggers: {
    // "Complete survey"
    completetrigger: "Zaključi anketu",
    // "Set answer"
    setvaluetrigger: "Nastavi odgovor",
    // "Copy answer"
    copyvaluetrigger: "Kopiraj odgovor",
    // "Skip to question"
    skiptrigger: "Preskoči na vprašanje",
    // "Run expression"
    runexpressiontrigger: "Zaženi izraz",
    // "change visibility (deprecated)"
    visibletrigger: "Spremeni vidnost (zastarelo)"
  },
  peplaceholder: {
    regionalformat: {
      // [Auto-translated] "Same as survey language"
      locale: "Enako kot anketni jezik"
    },
    patternmask: {
      // "Ex.: +1(999)-999-99-99"
      pattern: "Npr.: +1(999)-999-99-99"
    },
    datetimemask: {
      // "Ex.: mm/dd/yyyy HH:MM:ss"
      pattern: "Npr.: mm/dd/yyyy HH:MM:ss"
    },
    panelbase: {
      // "Ex.: 200px"
      questionTitleWidth: "Npr.: 200px"
    },
    panellayoutcolumn: {
      // "Ex.: 30%"
      effectiveWidth: "Npr.: 30%",
      // "Ex.: 200px"
      questionTitleWidth: "Npr.: 200px"
    }
  },
  pehelp: {
    panel: {
      // "A panel ID that is not visible to respondents."
      name: "ID panela, ki ni viden anketirancem.",
      // "Type a panel subtitle."
      description: "Vnesite podnaslov panela.",
      // "Use the magic wand icon to set a conditional rule that determines panel visibility."
      visibleIf: "Uporabite ikono čarobne paličice za nastavitev pogojnega pravila, ki določa vidnost panela.",
      // "Use the magic wand icon to set a conditional rule that disables the read-only mode for the panel."
      enableIf: "Uporabite ikono čarobne paličice za nastavitev pogojnega pravila, ki onemogoči način samo za branje za panel.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "Uporabite ikono čarobne paličice za nastavitev pogojnega pravila, ki prepreči oddajo ankete, razen če je vsaj eno vprašanje znotraj panela odgovorjeno.",
      // "Applies to all questions within this panel. When set to \"Hidden\", it also hides question descriptions. If you want to override this setting, define title alignment rules for individual questions. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default). "
      questionTitleLocation: "Velja za vsa vprašanja znotraj tega panela. Ko je nastavljeno na \"Skrito\", skrije tudi opise vprašanj. Če želite prekiniti to nastavitev, določite pravila za poravnavo naslovov za posamezna vprašanja. Možnost \"Dedovanje\" uporabi nastavitev na ravni strani (če je nastavljeno) ali na ravni ankete (\"Na vrhu\" privzeto).",
      // "Sets consistent width for question titles when they are aligned to the left of their question boxes. Accepts CSS values (px, %, in, pt, etc.)."
      questionTitleWidth: "Določi enotno širino za naslove vprašanj, ko so poravnani levo od svojih polj za vprašanja. Sprejema CSS vrednosti (px, %, in, pt, itd.).",
      // "Sets the location of an error message in relation to all questions within the panel. The \"Inherit\" option applies the page-level (if set) or survey-level setting."
      questionErrorLocation: "Določi lokacijo sporočila o napaki v zvezi z vsemi vprašanji znotraj panela. Možnost \"Dedovanje\" uporabi nastavitev na ravni strani (če je nastavljeno) ali na ravni ankete.",
      // "Keeps the original order of questions or randomizes them. The \"Inherit\" option applies the page-level (if set) or survey-level setting."
      questionOrder: "Ohrani prvotni vrstni red vprašanj ali jih naključi. Možnost \"Dedovanje\" uporabi nastavitev na ravni strani (če je nastavljeno) ali na ravni ankete.",
      // "Repositions the panel to the end of a selected page."
      page: "Premakne panel na konec izbrane strani.",
      // "Adds space or margin between the panel content and the left border of the panel box."
      innerIndent: "Doda prostor ali rob med vsebino panela in levo mejo panela.",
      // "Unselect to display the panel in one line with the previous question or panel. The setting doesn't apply if the panel is the first element in your form."
      startWithNewLine: "Odznači, da bo panel prikazan v eni vrstici s prejšnjim vprašanjem ali panelom. Nastavitev ne velja, če je panel prvi element v obrazcu.",
      // "Choose from: \"Expanded\" - the panel is displayed in full and can be collapsed; \"Collapsed\" - the panel displays only the title and description and can be expanded; \"Locked\" - the panel is displayed in full and cannot be collapsed."
      state: "Izberite iz: \"Razširjeno\" - panel je prikazan v celoti in ga je mogoče zložiti; \"Zloženo\" - panel prikazuje samo naslov in opis ter ga je mogoče razširiti; \"Zaklenjeno\" - panel je prikazan v celoti in ga ni mogoče zložiti.",
      // "Sets the width of the panel in proportion to other survey elements in the same line. Accepts CSS values (px, %, in, pt, etc.)."
      width: "Določi širino panela v razmerju z drugimi elementi ankete v isti vrstici. Sprejema CSS vrednosti (px, %, in, pt, itd.).",
      // "Assigns numbers to questions nested within this panel."
      showQuestionNumbers: "Dodeli številke vprašanjem, ki so znotraj tega panela.",
      // "Specifies how many columns this panel spans within the grid layout."
      effectiveColSpan: "Določi, koliko stolpcev ta panel zajema v mrežnem načrtu.",
      // "This table lets you configure each grid column within the panel. It automatically sets the width percentage for each column based on the maximum number of elements in a row. To customize the grid layout, manually adjust these values and define the title width for all questions in each column."
      gridLayoutColumns: "Ta tabela vam omogoča konfiguracijo vsakega mrežnega stolpca znotraj panela. Samodejno nastavi širino odstotkov za vsak stolpec na podlagi največjega števila elementov v vrstici. Za prilagoditev mrežnega načrta ročno prilagodite te vrednosti in določite širino naslova za vsa vprašanja v vsakem stolpcu.",
      // [Auto-translated] "Specifies how questions inside this panel appear when they are read-only. \"Read-Only\" displays the questions with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the parent panel, page, or survey (\"Read-Only\" by default)."
      readOnlyMode: "Določa, kako se vprašanja v tem panelu prikazujejo, ko so samo za branje. \"Samo za branje\" prikazuje vprašanja z njihovimi običajnimi vhodnimi kontrolami, vendar je za urejanje onemogočeno. \"Pogled\" prikazuje odgovore kot besedilo ali druge neinteraktivne elemente. \"Dedi\" uporablja način, nastavljen za nadrejeno ploščo, stran ali anketo (\"Samo za branje\" privzeto)."
    },
    paneldynamic: {
      // "A panel ID that is not visible to respondents."
      name: "ID panela, ki ni viden anketirancem.",
      // "Type a panel subtitle."
      description: "Vnesite podnaslov panela.",
      // "Use the magic wand icon to set a conditional rule that determines panel visibility."
      visibleIf: "Uporabite ikono čarobne paličice za nastavitev pogojnega pravila, ki določa vidnost panela.",
      // "Use the magic wand icon to set a conditional rule that disables the read-only mode for the panel."
      enableIf: "Uporabite ikono čarobne paličice za nastavitev pogojnega pravila, ki onemogoči način samo za branje za panel.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "Uporabite ikono čarobne paličice za nastavitev pogojnega pravila, ki prepreči oddajo ankete, razen če je vsaj eno vprašanje znotraj panela odgovorjeno.",
      // "Applies to all questions within this dynamic panel. If you want to override this setting, define title alignment rules for individual questions. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default)."
      templateQuestionTitleLocation: "Velja za vsa vprašanja znotraj tega panela. Če želite prekiniti to nastavitev, določite pravila za poravnavo naslovov za posamezna vprašanja. Možnost \"Dedovanje\" uporabi nastavitev na ravni strani (če je nastavljeno) ali na ravni ankete (\"Na vrhu\" privzeto).",
      // "Sets consistent width for question titles when they are aligned to the left of their question boxes. Accepts CSS values (px, %, in, pt, etc.)."
      templateQuestionTitleWidth: "Nastavi dosledno širino naslovov vprašanj, ko so poravnani levo od polj z vprašanji. Sprejema vrednosti CSS (px, %, in, pt itd.).",
      // "Sets the location of an error message in relation to a question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default)."
      templateErrorLocation: "Določi lokacijo sporočila o napaki v zvezi z vprašanjem z neveljavnim vnosom. Izberite med: \"Na vrhu\" - sporočilo o napaki je postavljeno na vrh okvira vprašanja; \"Na dnu\" - sporočilo o napaki je postavljeno na dno okvira vprašanja. Možnost \"Dedovanje\" uporabi nastavitev na ravni strani (če je nastavljeno) ali na ravni ankete.",
      // "Sets the location of an error message in relation to all questions within the panel. The \"Inherit\" option applies the page-level (if set) or survey-level setting."
      errorLocation: "Določi lokacijo sporočila o napaki v zvezi z vsemi vprašanji znotraj panela. Možnost \"Dedovanje\" uporabi nastavitev na ravni strani (če je nastavljeno) ali na ravni ankete.",
      // "Repositions the panel to the end of a selected page."
      page: "Premakne panel na konec izbrane strani.",
      // [Auto-translated] "Adds space or margin between the panel content and the left border of the panel box."
      indent: "Doda presledek ali rob med vsebino plošče in levo obrobo polja plošče.",
      // "Unselect to display the panel in one line with the previous question or panel. The setting doesn't apply if the panel is the first element in your form."
      startWithNewLine: "Odznači, da bo panel prikazan v eni vrstici s prejšnjim vprašanjem ali panelom. Nastavitev ne velja, če je panel prvi element v obrazcu.",
      // "Choose from: \"Expanded\" - the panel is displayed in full and can be collapsed; \"Collapsed\" - the panel displays only the title and description and can be expanded; \"Locked\" - the panel is displayed in full and cannot be collapsed."
      state: "Izberite iz: \"Razširjeno\" - panel je prikazan v celoti in ga je mogoče zložiti; \"Zloženo\" - panel prikazuje samo naslov in opis ter ga je mogoče razširiti; \"Zaklenjeno\" - panel je prikazan v celoti in ga ni mogoče zložiti.",
      // "Sets the width of the panel in proportion to other survey elements in the same line. Accepts CSS values (px, %, in, pt, etc.)."
      width: "Določi širino panela v razmerju z drugimi elementi ankete v isti vrstici. Sprejema CSS vrednosti (px, %, in, pt, itd.).",
      // "Type in a template for entry titles. Use {panelIndex} for the entry's general position and {visiblePanelIndex} for its order among visible entries. Insert these placeholders into the pattern to add automatic numbering."
      templateTitle: "Vnesite predlogo za dinamične naslove panelov. Uporabite {panelIndex} za splošno pozicijo panela in {visiblePanelIndex} za njegov vrstni red med vidnimi paneli. Vstavite te označevalce v vzorec za dodajanje samodejnega številčenja.",
      // [Auto-translated] "A fallback text for entry titles that applies when the entry title pattern doesn't produce a meaningful value. Use {panelIndex} for the entry's general position and {visiblePanelIndex} for its order among visible entries."
      templateTitlePlaceholder: "Rezervno besedilo za naslove vnosov, ki se uporabi, kadar vzorec naslova vnosa ne daje smiselne vrednosti. Uporabite {panelIndex} za splošno pozicijo vnosa in {visiblePanelIndex} za vrstni red med vidnimi vnosi.",
      // "Type in a template for tab titles. Use {panelIndex} for an entry's general position and {visiblePanelIndex} for its order among visible entries. Insert these placeholders into the pattern to add automatic numbering."
      templateTabTitle: "Vnesite predlogo za naslove zavihkov. Uporabite {panelIndex} za splošno pozicijo panela in {visiblePanelIndex} za njegov vrstni red med vidnimi paneli. Vstavite te označevalce v vzorec za dodajanje samodejnega številčenja.",
      // "A fallback text for tab titles that applies when the tab title pattern doesn't produce a meaningful value."
      tabTitlePlaceholder: "Zasilni tekst za naslove zavihkov, ki se uporabi, kadar predloga za naslov zavihka ne ustvari smiselne vrednosti.",
      // "This setting allows you to control the visibility of individual entries within the dynamic panel. Use the `{panel}` placeholder to reference the current entry in your expression."
      templateVisibleIf: "Ta nastavitev vam omogoča nadzor nad vidnostjo posameznih panelov znotraj dinamičnega panela. Uporabite označevalec `{panel}` za sklicevanje na trenutni panel v vaši izrazi.",
      // "This setting is automatically inherited by all questions within this dynamic panel. If you want to override this setting, define title alignment rules for individual questions. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default)."
      titleLocation: "Ta nastavitev se samodejno deduje za vsa vprašanja znotraj tega panela. Če želite prekiniti to nastavitev, določite pravila za poravnavo naslovov za posamezna vprašanja. Možnost \"Dedovanje\" uporabi nastavitev na ravni strani (če je nastavljeno) ali na ravni ankete (\"Na vrhu\" privzeto).",
      // "The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Under the panel title\" by default)."
      descriptionLocation: "Možnost \"Dedovanje\" uporabi nastavitev na ravni strani (če je nastavljeno) ali na ravni ankete (\"Pod naslovom panela\" privzeto).",
      // "Defines the position of a newly added entry. By default, new entries are added to the end. Select \"Next\" to insert a new entry after the current one."
      newPanelPosition: "Določi pozicijo novega panela. Privzeto se novi paneli dodajo na konec. Izberite \"Naslednji\", da vstavite nov panel po trenutnem.",
      // "Duplicates answers from the last entry and assigns them to the next added entry."
      copyDefaultValueFromLastEntry: "Podvoji odgovore iz zadnjega panela in jih dodeli naslednjemu dodanemu dinamičnemu panelu.",
      // "Reference a question name to require a user to provide a unique response for this question in each entry."
      keyName: "Sklicujte se na ime vprašanja, da zahteva od uporabnika, da za to vprašanje v vsakem panelu poda edinstven odgovor.",
      // "Triggers a confirmation prompt before removing an entry."
      confirmDelete: "Sproži potrditveni poziv pred odstranitvijo plošče.",
      // [Auto-translated] "Specify an expression that calculates the number of entries. This expression overrides the \"Initial number of entries\" setting and is reevaluated whenever the values it references change. The result is limited by the \"Minimum number of entries\" and \"Maximum number of entries\" settings. While this expression is set, respondents cannot add or remove entries manually."
      panelCountExpression: "Določite izraz, ki izračuna število vnosov. Ta izraz preglasi nastavitev \"Začetno število vnosov\" in se ponovno oceni vsakič, ko se spremenijo vrednosti, na katere se sklicuje. Rezultat je omejen z nastavitvami \"Minimalno število vnosov\" in \"Največje število vnosov\". Medtem ko je ta izraz nastavljen, anketiranci ne morejo ročno dodajati ali odstranjevati vnosov.",
      // [Auto-translated] "Specifies the number of entries displayed on each page of the panel. `0` disables pagination and displays all entries."
      pageSize: "Določa število vnosov, prikazanih na vsaki strani panela. '0' onemogoči oštevilčenje in prikaže vse vnose.",
      // [Auto-translated] "Allows respondents to sort entries using the sort bar."
      allowSort: "Omogoča anketirancem, da razvrstijo vnose z uporabo vrstice za urejanje.",
      // [Auto-translated] "Defines the initial entry order. Respondents can change it if sorting is allowed. When sorting by multiple questions, each question sorts entries within the order established by the preceding question. Drag questions to change their priority."
      sortCriteria: "Določa začetni vrstni red vnosov. Anketiranci ga lahko spremenijo, če je razvrščanje dovoljeno. Pri razvrščanju po več vprašanjih vsako vprašanje razvrsti vnose v vrstnem redu, ki ga je določilo prejšnje vprašanje. Povlecite vprašanja, da spremenite njihovo prednost.",
      // [Auto-translated] "Assigns numbers to questions nested within the dynamic panel."
      showQuestionNumbers: "Dodeli številke vprašanjem, ugnezdenim v dinamični plošči."
    },
    matrixdynamic: {
      // [Auto-translated] "Allows respondents to sort rows by clicking column headers or using the sort bar."
      allowSort: "Omogoča anketirancem, da razvrstijo vrstice s klikom na glave stolpcev ali uporabo vrstice za urejanje.",
      // [Auto-translated] "Defines the initial row order. Respondents can change it if sorting is allowed. When sorting by multiple columns, each column sorts rows within the order established by the preceding column. Drag columns to change their priority."
      sortCriteria: "Določa začetni vrstni red vrstic. Anketiranci ga lahko spremenijo, če je razvrščanje dovoljeno. Pri razvrščanju po več stolpcih vsak stolpec razvrsti vrstice znotraj vrstnega reda, ki ga določa prejšnji stolpec. Za spremembo prioritete povlecite stolpce.",
      // [Auto-translated] "\"Auto\" displays the sort bar only when the matrix has no sortable column headers: the headers are hidden, the matrix uses the mobile layout, or rows are transposed to columns. \"Always\" displays the sort bar even when sortable column headers are visible."
      showSortBar: "\"Auto\" prikaže vrstico za urejanje le, kadar matrika nima uredljivih glav stolpcev: glave so skrite, matrika uporablja mobilno postavitev ali so vrstice zamenjane v stolpce. \"Vedno\" prikazuje vrstico za urejanje tudi, ko so razvrščene glave stolpcev vidne.",
      // [Auto-translated] "Specify an expression that calculates the number of rows. This expression overrides the \"Initial number of rows\" setting and is reevaluated whenever the values it references change. The result is limited by the \"Minimum number of rows\" and \"Maximum number of rows\" settings. While this expression is set, respondents cannot add or remove rows manually."
      rowCountExpression: "Določite izraz, ki izračuna število vrstic. Ta izraz preglasi nastavitev \"Začetno število vrstic\" in se ponovno oceni vsakič, ko se spremenijo vrednosti, na katere se sklicuje. Rezultat je omejen z nastavitvami \"Minimalno število vrstic\" in \"Največje število vrstic\". Medtem ko je ta izraz nastavljen, anketiranci ne morejo ročno dodajati ali odstranjevati vrstic.",
      // [Auto-translated] "Triggers a confirmation prompt before removing a row."
      confirmDelete: "Sproži potrditveni poziv pred odstranitvijo vrstice.",
      // [Auto-translated] "Automatically expands the detail section when a new row is added to the matrix."
      detailPanelShowOnAdding: "Samodejno razširi razdelek s podrobnostmi, ko je v matriko dodana nova vrstica."
    },
    // [Auto-translated] "Specifies the number of rows displayed on each page of the matrix. `0` disables pagination and displays all rows."
    pageSize: "Določa število vrstic, prikazanih na vsaki strani matrike. '0' onemogoči oštevilčenje in prikaže vse vrstice.",
    // [Auto-translated] "Specifies how many fields a respondent can sort by at once."
    maxSortLevel: "Določa, koliko polj lahko anketiranec razvrsti hkrati.",
    // "Duplicates answers from the last row and assigns them to the next added dynamic row."
    copyDefaultValueFromLastEntry: "Podvoji odgovore iz zadnje vrstice in jih dodeli naslednji dinamično dodani vrstici.",
    // "This setting allows you to assign a default answer value based on an expression. The expression can include basic calculations - `{q1_id} + {q2_id}`, Boolean expressions, such as `{age} > 60`, and functions: `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc. The value determined by this expression serves as the initial default value that can be overridden by a respondent's manual input."
    defaultValueExpression: "Ta nastavitev vam omogoča dodelitev privzetega odgovora na podlagi izraza. Izraz lahko vključuje osnovne izračune - `{q1_id} + {q2_id}`, Booleove izraze, kot je `{age} > 60`, in funkcije: `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, itd. Vrednost, določena z tem izrazom, služi kot začetna privzeta vrednost, ki jo lahko respondent prekine z ročnim vnosom.",
    // "Use the magic wand icon to set a conditional rule that determines when a respondent's input is reset to the value based on the \"Default value expression\" or \"Set value expression\" or to the \"Default answer\" value (if either is set)."
    resetValueIf: "Uporabite ikono čarobne paličice za nastavitev pogojnega pravila, ki določa, kdaj naj se vnos respondenta ponastavi na vrednost, določeno z \"Izraz privzete vrednosti\" ali \"Izraz nastavitev vrednosti\" ali na \"Privzeti odgovor\" (če je eden od njih nastavljen).",
    // "Use the magic wand icon to set a conditional rule that determines when to run the \"Set value expression\" and dynamically assign the resulting value as a response."
    setValueIf: "Uporabite ikono čarobne paličice za nastavitev pogojnega pravila, ki določa, kdaj izvesti \"Izraz nastavitev vrednosti\" in dinamično dodeliti rezultat kot odgovor.",
    // "Specify an expression that defines the value to be set when the conditions in the \"Set value if\" rule are met. The expression can include basic calculations - `{q1_id} + {q2_id}`, Boolean expressions, such as `{age} > 60`, and functions: `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc. The value determined by this expression can be overridden by a respondent's manual input."
    setValueExpression: "Določite izraz, ki opredeli vrednost, ki se nastavi, ko so izpolnjeni pogoji v pravilu \"Nastavi vrednost, če\". Izraz lahko vključuje osnovne izračune - `{q1_id} + {q2_id}`, Booleove izraze, kot je `{age} > 60`, in funkcije: `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, itd. Vrednost, določena z tem izrazom, lahko prekine respondentov ročni vnos.",
    // "Survey Creator allows you to manually adjust the inline widths of form elements to control the layout. If this doesn't produce the desired outcome, you can enable the grid layout, which structures form elements using a column-based system. To configure layout columns, select a page or panel and use the \"Question Settings\" → \"Grid columns\" table. To adjust how many columns a question spans, select it and set the desired value in the \"Layout\" → \"Column span\" field."
    gridLayoutEnabled: "Ustvarjalec ankete vam omogoča ročno prilagoditev širine elementov obrazca za nadzor postavitve. Če to ne privede do želenega izida, lahko omogočite mrežno postavitev, ki strukturira elemente obrazca z uporabo sistema, temelječega na stolpcih. Za konfiguracijo postavitev stolpcev izberite stran ali panel in uporabite tabelo \"Nastavitve vprašanj\" → \"Stolpci mreže\". Za prilagoditev, koliko stolpcev zajema vprašanje, ga izberite in nastavite želeno vrednost v polju \"Postavitev\" → \"Širina stolpca\".",
    question: {
      // "A question ID that is not visible to respondents."
      name: "ID vprašanja, ki ni viden respondentu.",
      // "Type a question subtitle."
      description: "Vnesite podnaslov vprašanja.",
      // "Use the magic wand icon to set a conditional rule that determines question visibility."
      visibleIf: "Uporabite ikono čarobne paličice za nastavitev pogojnega pravila, ki določa vidnost vprašanja.",
      // "Use the magic wand icon to set a conditional rule that disables the read-only mode for the question."
      enableIf: "Uporabite ikono čarobne paličice za nastavitev pogojnega pravila, ki onemogoči način samo za branje za vprašanje.",
      // "Use the magic wand icon to set a conditional rule that prevents survey advancing or submission unless the question received an answer."
      requiredIf: "Uporabite ikono čarobne paličice za nastavitev pogojnega pravila, ki prepreči napredovanje ankete ali oddajo, razen če vprašanje prejme odgovor.",
      // "Unselect to display the question in one line with the previous question or panel. The setting doesn't apply if the question is the first element in your form."
      startWithNewLine: "Odkljukajte, če želite vprašanje prikazati v eni vrstici s prejšnjim vprašanjem ali panelom. Nastavitev ne velja, če je vprašanje prvi element v obrazcu.",
      // "Repositions the question to the end of a selected page."
      page: "Preuredi vprašanje na konec izbrane strani.",
      // "Choose from: \"Expanded\" - the question box is displayed in full and can be collapsed; \"Collapsed\" - the question box displays only the title and description and can be expanded; \"Locked\" - the question box is displayed in full and cannot be collapsed."
      state: "Izberite med: \"Razširjeno\" - vprašanje je prikazano v celoti in ga je mogoče zložiti; \"Zloženo\" - vprašanje prikazuje samo naslov in opis ter ga je mogoče razširiti; \"Zaklenjeno\" - vprašanje je prikazano v celoti in ga ni mogoče zložiti.",
      // "Overrides title alignment rules defined on a panel, page, or survey level. When set to \"Hidden\", it also hides question descriptions. The \"Inherit\" option applies any higher-level settings (if set) or survey-level setting (\"Top\" by default)."
      titleLocation: "Prepiše pravila poravnave naslovov, določena na ravni panela, strani ali ankete. Ko je nastavljeno na \"Skrito\", se skrijejo tudi opisi vprašanj. Možnost \"Podedovano\" uporablja nastavitve višje ravni (če so nastavljene) ali nastavitve ankete (\"Zgoraj\" privzeto).",
      // "The \"Inherit\" option applies the survey-level setting (\"Under the question title\" by default)."
      descriptionLocation: "Možnost \"Podedovano\" uporablja nastavitev na ravni ankete (\"Pod naslovom vprašanja\" privzeto).",
      // "Sets the location of an error message in relation to the question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box. The \"Inherit\" option applies the survey-level setting (\"Top\" by default)."
      errorLocation: "Nastavi lokacijo sporočila o napaki v povezavi z vprašanjem z neveljavnim vhodom. Izberite med: \"Zgoraj\" - sporočilo o napaki je postavljeno na vrh vprašalnika; \"Spodaj\" - sporočilo o napaki je postavljeno na dno vprašalnika. Možnost \"Podedovano\" uporablja nastavitev na ravni ankete (\"Zgoraj\" privzeto).",
      // "Adds space or margin between the question content and the left border of the question box."
      indent: "Doda prostor ali rob med vsebino vprašanja in levim robom vprašalnika.",
      // "Sets the width of the question in proportion to other survey elements in the same line. Accepts CSS values (px, %, in, pt, etc.)."
      width: "Nastavi širino vprašanja glede na druge elemente ankete v isti vrstici. Sprejema CSS vrednosti (px, %, in, pt, itd.).",
      // "Choose from: \"On lost focus\" - the value is updated when the input field loses focus; \"While typing\" - the value is updated in real-time, as users are typing. The \"Inherit\" option applies the survey-level setting (\"On lost focus\" by default)."
      textUpdateMode: "Izberite med: \"Ob izgubi fokusa\" - vrednost se posodobi, ko vnosno polje izgubi fokus; \"Med tipkanjem\" - vrednost se posodablja v realnem času med tipkanjem uporabnikov. Možnost \"Podedovano\" uporablja nastavitev na ravni ankete (privzeto \"Ob izgubi fokusa\").",
      // "You can use any web service as a data source for multiple-choice questions. To populate choice values, enter the URL of the service providing the data."
      url: "Kot vir podatkov za vprašanja z več možnimi odgovori lahko uporabite katero koli spletno storitev. Za izpolnitev vrednosti izbire vnesite URL storitve, ki zagotavlja podatke.",
      // "A comparison operation used to filter the drop-down list."
      searchMode: "Primerjalna operacija, ki se uporablja za filtriranje spustnega seznama.",
      // "Long texts in choice options will automatically generate line breaks to fit within the drop-down menu. Unselect if you want the texts to clip."
      textWrapEnabled: "Dolga besedila v možnostih izbire bodo samodejno prelomljena, da se prilegajo v spustni meni. Odznačite, če želite, da se besedila odrežejo.",
      // "Specifies how many columns this question spans within the grid layout."
      effectiveColSpan: "Določa, koliko stolpcev to vprašanje zavzema v postavitvi mreže.",
      // [Auto-translated] "Specifies how the question appears when it is read-only. \"Read-Only\" displays the question with its usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the parent panel, page, or survey (\"Read-Only\" by default)."
      readOnlyMode: "Določa, kako se vprašanje pojavi, ko je samo za branje. \"Samo za branje\" prikaže vprašanje z običajnimi vhodnimi kontrolami, vendar je za urejanje onemogočeno. \"Pogled\" prikazuje odgovore kot besedilo ali druge neinteraktivne elemente. \"Dedi\" uporablja način, nastavljen za nadrejeno ploščo, stran ali anketo (\"Samo za branje\" privzeto).",
      // [Auto-translated] "Displays hints for available keyboard actions below this question. The \"Inherit\" option applies the survey-level setting."
      showKeyboardHints: "Pod tem vprašanjem so prikazani namigi za razpoložljive tipkovniške akcije. Možnost \"Dedi\" uporablja nastavitev na ravni ankete."
    },
    surveyvalidator: {
      // "Use the magic wand icon to define when the question's value is considered valid."
      expression: "Z ikono čarobne palice določite, kdaj se vrednost vprašanja šteje za veljavno.",
      // [Auto-translated] "Errors block progress until resolved. Warnings highlight issues but allow to continue. Informational notes offer additional context or neutral guidance. When using warnings or informational notes, we recommend enabling immediate validation: \"Survey\" → \"Validation\" → \"Run validation\" → \"After an answer has changed\"."
      notificationType: "Napake blokirajo napredek, dokler niso odpravljene. Opozorila poudarjajo težave, vendar omogočajo nadaljevanje. Informativne opombe ponujajo dodaten kontekst ali nevtralne smernice. Pri uporabi opozoril ali informativnih opomb priporočamo, da omogočite takojšnje preverjanje veljavnosti: »Anketa« → »Preverjanje« → »Zaženi preverjanje« → »Po spremembi odgovora«."
    },
    signaturepad: {
      // "Sets the width of the displayed signature area and the resulting image."
      signatureWidth: "Določa širino prikazanega območja podpisa in končne slike.",
      // "Sets the height of the displayed signature area and the resulting image."
      signatureHeight: "Določa višino prikazanega območja podpisa in končne slike.",
      // "Select if you want the signature area to fill all available space within the question box while maintaining the default 3:2 aspect ratio. When custom width and height values are set, the setting will keep the aspect ratio of these dimensions."
      signatureAutoScaleEnabled: "Izberite, če želite, da se območje podpisa zapolni z vsem razpoložljivim prostorom v polju vprašanja ob ohranjanju privzetega razmerja stranic 3:2. Ko so nastavljene prilagojene vrednosti širine in višine, bo nastavitev ohranila razmerje teh dimenzij."
    },
    file: {
      // "Specifies the display height of uploaded images in the preview and the actual height of images taken with the camera. In single file upload mode, the display height is limited by the preview area; in multiple file upload mode, it is limited by the thumbnail area."
      imageHeight: "Določa višino prikaza prenesenih slik v predogledu in dejansko višino slik, posnetih s fotoaparatom. V načinu nalaganja ene datoteke je višina zaslona omejena z območjem predogleda; V načinu nalaganja več datotek je omejen z območjem sličic.",
      // "Specifies the display width of uploaded images in the preview and the actual width of images taken with the camera. In single file upload mode, the display width is limited by the preview area; in multiple file upload mode, it is limited by the thumbnail area."
      imageWidth: "Določa širino prikaza prenesenih slik v predogledu in dejansko širino slik, posnetih s fotoaparatom. V načinu nalaganja ene datoteke je širina prikaza omejena z območjem predogleda; V načinu nalaganja več datotek je omejen z območjem sličic.",
      // "Displays thumbnail previews for uploaded files when possible. Unselect if you want to show file icons instead."
      allowImagesPreview: "Prikaže sličice naloženih datotek, kadar je to mogoče. Odznačite, če želite namesto tega prikazati ikone datotek.",
      // [Auto-translated] "Triggers a prompt asking to confirm the file deletion."
      confirmDelete: "Sproži poziv, ki zahteva potrditev izbrisa datoteke."
    },
    image: {
      // "The \"Auto\" option automatically determines the suitable mode for display - Image, Video, or YouTube - based on the source URL provided."
      contentMode: "Možnost \"Samodejno\" samodejno določi ustrezen način prikaza – slika, video ali YouTube – glede na podani vir URL."
    },
    imagepicker: {
      // "Overrides the minimum and maximum height values."
      imageHeight: "Prepiše najmanjše in največje vrednosti višine.",
      // "Overrides the minimum and maximum width values."
      imageWidth: "Prepiše najmanjše in največje vrednosti širine.",
      // "\"Value\" serves as an item ID used in conditional rules; \"Text\" is displayed to respondents."
      choices: "\"Vrednost\" služi kot ID elementa, ki se uporablja v pogojnih pravilih; \"Besedilo\" je prikazano anketirancem.",
      // "Choose between \"Image\" and \"Video\" to set the content mode of the media selector. If \"Image\" is selected, ensure that all options provided are image files in the following formats: JPEG, GIF, PNG, APNG, SVG, BMP, ICO. Similarly, if \"Video\" is selected, ensure that all options are direct links to video files in the following formats: MP4, MOV, WMV, FLV, AVI, MKV. Please note that YouTube links are not supported for video options."
      contentMode: "Izberite med \"Slika\" in \"Video\", da nastavite način vsebine izbirnika medijev. Če je izbrana možnost \"Slika\", poskrbite, da so vse ponujene možnosti slikovne datoteke v naslednjih formatih: JPEG, GIF, PNG, APNG, SVG, BMP, ICO. Podobno, če je izbrana možnost \"Video\", zagotovite, da so vse možnosti neposredne povezave do video datotek v naslednjih formatih: MP4, MOV, WMV, FLV, AVI, MKV. Upoštevajte, da povezave do YouTuba niso podprte za video možnosti."
    },
    comment: {
      // "Sets the number of displayed lines in the input field. If the input takes up more lines, the scroll bar will appear."
      rows: "Določa število prikazanih vrstic v vnosnem polju. Če vnos zavzame več vrstic, se prikaže drsna vrstica."
    },
    // survey templates
    survey: {
      // "Select if you want to prevent respondents from filling out your survey."
      readOnly: "Izberite, če želite preprečiti anketirancem izpolnjevanje ankete.",
      // [Auto-translated] "Specifies how read-only questions appear, including on the preview page. \"Read-Only\" (default) displays questions with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements."
      readOnlyMode: "Določa, kako se prikažejo vprašanja samo za branje, tudi na predogledni strani. \"Samo za branje\" (privzeto) prikazuje vprašanja z običajnimi vhodnimi kontrolami, vendar je onemogočeno za urejanje. \"Pogled\" prikazuje odgovore kot besedilo ali druge neinteraktivne elemente.",
      // "Sets the location of the progress bar. The \"Auto\" value displays the progress bar above or below the survey header."
      progressBarLocation: "Določa lokacijo vrstice napredka. Vrednost \"Samodejno\" prikaže vrstico napredka nad ali pod glavo ankete."
    },
    filter: {
      // [Auto-translated] "Select a Multi-Select Matrix or Dynamic Matrix to filter its rows, or a Dynamic Panel to filter its entries."
      targetQuestion: "Izberite matriko z večkratno izbiro ali dinamično matriko za filtriranje vrstic ali dinamično ploščo za filtriranje vnosov.",
      // [Auto-translated] "When you select a question under **Question to filter**, Survey Creator adds its visible matrix columns or panel questions as filter fields. Remove fields to exclude them from filtering and search. You can also add fields based on hidden columns or questions."
      fields: "Ko izberete vprašanje pod **Vprašanje za filtriranje**, Survey Creator doda svoje vidne stolpce matrike ali vprašanja v panelu kot filtrska polja. Odstranite polja, da jih izključite iz filtriranja in iskanja. Polja lahko dodate tudi na podlagi skritih stolpcev ali vprašanj.",
      // [Auto-translated] "The preset applied when the survey starts."
      defaultPreset: "Prednastavitev, uporabljena ob začetku ankete.",
      // [Auto-translated] "The search bar looks for matches in the selected fields. Leave empty to search in all available fields."
      searchFields: "Iskalna vrstica išče ujemanja v izbranih poljih. Pustite prazno za iskanje v vseh razpoložljivih poljih."
    },
    filterpreset: {
      // [Auto-translated] "Use field names in curly brackets, for example: {price} < 20 and {category} anyof ['Beverages']."
      expression: "Uporabite imena polj v zavitih oklepajih, na primer: {price} < 20 in {category} katerikoli od ['Beverages']."
    },
    filterfield: {
      // [Auto-translated] "Select the operators users can apply when filtering by this field. Leave empty to offer all operators supported by the field type."
      operators: "Izberite operaterje, ki jih lahko uporabniki uporabijo pri filtriranju po tem polju. Pustite prazno, da ponudite vse operaterje, ki jih podpira vrsta polja."
    },
    matrixdropdowncolumn: {
      // "A column ID that is not visible to respondents."
      name: "ID stolpca, ki ni viden anketirancem.",
      // "When enabled for a column, a respondent is required to provide a unique response for each question within this column."
      isUnique: "Ko je omogočeno za stolpec, mora anketiranec zagotoviti edinstven odgovor za vsako vprašanje v tem stolpcu.",
      // "Sets the number of displayed lines in the input field. If the input takes up more lines, the scroll bar will appear."
      rows: "Določi število prikazanih vrstic v vnosnem polju. Če vnos zavzame več vrstic, se bo prikazala drsna vrstica.",
      // "Use the magic wand icon to set a conditional rule that determines column visibility."
      visibleIf: "Uporabite ikono čarobne palice za nastavitev pogojnega pravila, ki določi vidnost stolpca.",
      // "Use the magic wand icon to set a conditional rule that disables the read-only mode for the column."
      enableIf: "Uporabite ikono čarobne palice za nastavitev pogojnega pravila, ki onemogoči način samo za branje za stolpec.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "Uporabite ikono čarobne palice za nastavitev pogojnega pravila, ki prepreči oddajo ankete, če vsaj eno vprašanju v tem stolpcu ni bilo odgovorjeno.",
      // "When selected, creates an individual column for each choice option."
      showInMultipleColumns: "Ko je izbrano, ustvari posamezen stolpec za vsako izbiro.",
      // "Arranges choice options in a multi-column layout. When set to 0, the options are displayed in a single line. When set to -1, the actual value is inherited from the \"Nested column count\" property of the parent matrix."
      colCount: "Razvrsti možnosti izbire v postavitev z več stolpci. Ko je nastavljeno na 0, so možnosti prikazane v eni sami vrstici. Ko je nastavljeno na -1, se dejanska vrednost podeduje iz lastnosti \"Število gnezdenih stolpcev\" nadrejenega matriksa.",
      // [Auto-translated] "Specifies how cells in this column appear when they are read-only. \"Read-Only\" displays the cells with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the matrix or survey (\"Read-Only\" by default)."
      readOnlyMode: "Določa, kako se celice v tem stolpcu prikazujejo, ko so samo za branje. \"Samo za branje\" prikazuje celice z njihovimi običajnimi vhodnimi kontrolami, vendar je onemogočeno za urejanje. \"Pogled\" prikazuje odgovore kot besedilo ali druge neinteraktivne elemente. \"Dedi\" uporablja način, nastavljen za matriko ali anketo (\"Samo za branje\" privzeto)."
    },
    slider: {
      // "The lowest number that users can select."
      min: "Najnižja številka, ki jo lahko izberejo uporabniki.",
      // "The highest number that users can select."
      max: "Najvišja številka, ki jo lahko izberejo uporabniki.",
      // "The interval between selectable scale values. For example, a step of 5 will allow users to select 0, 5, 10, etc."
      step: "Interval med izbranimi vrednostmi merila. Na primer, korak 5 bo uporabnikom omogočil, da izberejo 0, 5, 10 itd.",
      // "The minimum distance between the slider thumbs a user can set."
      minRangeLength: "Najmanjša razdalja med palci drsnika, ki jo lahko nastavi uporabnik.",
      // "The maximum distance between the slider thumbs a user can set."
      maxRangeLength: "Največja razdalja med palci drsnika, ki jo lahko nastavi uporabnik.",
      // "Specifies how many scale labels to generate. A value of -1 means the number is calculated automatically based on the Min value and Max value."
      labelCount: "Določa, koliko oznak merila je treba ustvariti. Vrednost -1 pomeni, da se število izračuna samodejno na podlagi vrednosti »Min« in »Največja«.",
      // "Use `{0}` as a placeholder for the actual value."
      labelFormat: "Uporabite »{0}« kot označbo mesta za dejansko vrednost.",
      // "Allows you to define custom labels at specific values and optionally assign corresponding text to them (e.g., 0 = \"Poor\", 100 = \"Excellent\")."
      customLabels: "Omogoča določanje oznak po meri pri določenih vrednostih in jim po želji dodelite ustrezno besedilo (npr. 0 = »Slabo«, 100 = »Odlično«).",
      // "Use `{0}` as a placeholder for the actual value."
      tooltipFormat: "Uporabite »{0}« kot označbo mesta za dejansko vrednost.",
      // "Allows users to move one thumb past the other."
      allowSwap: "Uporabnikom omogoča, da premaknejo en palec mimo drugega.",
      // [Auto-translated] "Displays a button that clears the selected slider value and sets it to undefined."
      allowClear: "Prikaže gumb, ki počisti izbrano vrednost drsnika in jo nastavi na nedoločeno.",
      // "Defines the slider's minimum value dynamically using an expression. Supports basic calculations (e.g, `{q1_id} + {q2_id}`), Boolean logic (e.g., `{age} > 60`), and functions like `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, and more."
      minValueExpression: "Dinamično določa najmanjšo vrednost drsnika z uporabo izraza. Podpira osnovne izračune (npr. '{q1_id} + {q2_id}'), logično logiko (npr. '{age} > 60') in funkcije, kot so 'iif()', 'today()', 'age()', 'min()', 'max()', 'avg()' in še več.",
      // "Defines the slider's maximum value dynamically using an expression. Supports basic calculations (e.g, `{q1_id} + {q2_id}`), Boolean logic (e.g., `{age} > 60`), and functions like `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, and more."
      maxValueExpression: "Dinamično določa največjo vrednost drsnika z uporabo izraza. Podpira osnovne izračune (npr. '{q1_id} + {q2_id}'), logično logiko (npr. '{age} > 60') in funkcije, kot so 'iif()', 'today()', 'age()', 'min()', 'max()', 'avg()' in še več."
    },
    // [Auto-translated] "Makes this choice exclusive. When selected by a user, it will automatically deselect all other options in the question."
    isExclusive: "Zaradi tega je ta izbira ekskluzivna. Ko uporabnik izbere, bo samodejno preklical izbiro vseh drugih možnosti v vprašanju.",
    matrixcolumn: {
      // [Auto-translated] "Makes checkboxes in this column exclusive. When selected by a user, they will automatically deselect all other checkboxes in the same row."
      isExclusive: "Potrditvena polja v tem stolpcu so izključna. Ko uporabnik izbere, samodejno prekliče izbor vseh drugih potrditvenih polj v isti vrstici."
    },
    // "Select if uppercase and lowercase letters in the regular expression must be treated as equivalent."
    caseInsensitive: "Izberite, če naj bodo velike in male črke v regularnem izrazu obravnavane kot enake",
    // "Choose from: \"Static\" - sets a fixed width; \"Responsive\" - makes the survey occupy the full width of the screen; \"Auto\" - applies either of the two depending on the question types used."
    widthMode: "Izberite med Statistična - nastavi fiksno širino, Responsive - naredi anketo, da zasede celotno širino zaslona, Auto - uporabi eno izmed dveh možnosti glede na vrsto vprašanj",
    // "Assign a unique cookie value for your survey. The cookie will be set in a respondent's browser upon survey completion to prevent repetitive survey submissions."
    cookieName: "Dodelite edinstveno vrednost piškotka za vašo anketo. Piškotek bo nastavljen v brskalniku anketiranca ob zaključku ankete, da se prepreči ponovljeno oddajanje ankete",
    // "Paste an image link (no size limits) or click the folder icon to browse a file from your computer (up to 64KB)."
    logo: "Prilepite povezavo do slike (brez omejitve velikosti) ali kliknite ikono mape, da poiščete datoteko na vašem računalniku (do 64KB)",
    // "Sets a logo width in CSS units (px, %, in, pt, etc.)."
    logoWidth: "Nastavi širino logotipa v enotah CSS (px, %, in, pt itd.)",
    // "Sets a logo height in CSS units (px, %, in, pt, etc.)."
    logoHeight: "Nastavi višino logotipa v enotah CSS (px, %, in, pt itd.)",
    // "Choose from: \"None\" - image maintains its original size; \"Contain\" - image is resized to fit while maintaining its aspect ratio; \"Cover\" - image fills the entire box while maintaining its aspect ratio; \"Fill\" - image is stretched to fill the box without maintaining its aspect ratio."
    logoFit: "Izberite med: Brez - slika ohrani svojo izvirno velikost, Vsebuje - slika se preuredi, da se prilega obdržanju svojega razmerja stranic, Pokriva - slika zapolni celoten okvir obdržanju svojega razmerja stranic, Polni - slika se raztegne, da zapolni okvir brez ohranjanja razmerja stranic",
    // "Select if you want the survey to auto-advance to the next page once a respondent has answered all questions on the current page. This feature won't apply if the last question on the page is open-ended or allows multiple answers."
    autoAdvanceEnabled: "Izberite, če želite, da anketa samodejno preide na naslednjo stran, ko anketiranec odgovori na vsa vprašanja na trenutni strani. Ta funkcija se ne bo uporabila, če je zadnje vprašanje na strani odprto ali omogoča več odgovorov",
    // "Select if you want the survey to complete automatically after a respondent answers all questions."
    autoAdvanceAllowComplete: "Izberite, če želite, da se anketa samodejno zaključi, ko anketiranec odgovori na vsa vprašanja",
    // "Sets the visibility of navigation buttons on a page."
    showNavigationButtons: "Nastavi vidnost gumbov za navigacijo na strani",
    // "Sets the location of navigation buttons on a page."
    navigationButtonsLocation: "Nastavi lokacijo gumbov za navigacijo na strani",
    // "Enable the preview page with all or answered questions only."
    showPreviewBeforeComplete: "Omogoči predogledno stran z vsemi ali samo odgovorjenimi vprašanji",
    // [Auto-translated] "Adds the preview page as the last step to the table of contents and to the progress bar of the \"Completed pages\" type."
    showPreviewInNavigation: "Doda predogledno stran kot zadnji korak v kazalo in v vrstico napredka tipa »Dokončane strani«.",
    // "Applies to all questions within the survey. This setting can be overridden by title alignment rules at lower levels: panel, page, or question. A lower-level setting will override those on a higher level."
    questionTitleLocation: "Uporabi za vsa vprašanja v anketi. To nastavitev je mogoče nadomestiti z nastavitvami poravnave naslovov na nižjih ravneh: panel, stran ali vprašanje. Nastavitve na nižji ravni preglasijo tiste na višji ravni",
    // "A symbol or a sequence of symbols indicating that an answer is required."
    requiredMark: "Simbol ali zaporedje simbolov, ki nakazuje, da je odgovor obvezen",
    // "Enter a number or letter with which you want to start numbering."
    questionStartIndex: "Vnesite številko ali črko, s katero želite začeti številčenje",
    // "Sets the location of an error message in relation to the question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box."
    questionErrorLocation: "Nastavi lokacijo sporočila o napaki v povezavi z vprašanjem z neveljavnim vnosom. Izberite med: Na vrhu - sporočilo o napaki je postavljeno na vrh vprašanja, Na dnu - sporočilo o napaki je postavljeno na dno vprašanja",
    // "Select if you want the first input field on each page ready for text entry."
    autoFocusFirstQuestion: "Izberite, če želite, da je prvo vnosno polje na vsaki strani pripravljeno za vnos besedila",
    // [Auto-translated] "Displays letters (A, B, C, ...) next to choices in Radio Button Group, Checkboxes, and Image Picker questions. Respondents can select choices by pressing the corresponding letter keys. You can override this setting for individual questions."
    choiceShortcutsEnabled: "Prikaže črke (A, B, C, ...) poleg izbir v vprašanjih Radio Button Group, Checkboxs in Image Picker. Anketiranci lahko izbirajo izbire z ustreznimi črkami. To nastavitev lahko preglasite za posamezna vprašanja.",
    checkboxbase: {
      // [Auto-translated] "Displays letters (A, B, C, ...) next to choices and lets respondents select them by pressing the corresponding letter keys. The \"Inherit\" option uses the survey-level setting."
      choiceShortcutsEnabled: "Ob izbiri prikaže črke (A, B, C, ...) in omogoča anketirancem, da jih izberejo s pritiskom na ustrezne tipke za črke. Možnost \"Dedi\" uporablja nastavitev na ravni ankete."
    },
    // [Auto-translated] "Displays hints for available keyboard actions below questions. You can override this setting for individual questions."
    showKeyboardHints: "Pod vprašanji so prikazani namigi za razpoložljive tipkovniške akcije. To nastavitev lahko preglasite za posamezna vprašanja.",
    // "Keeps the original order of questions or randomizes them. The effect of this setting is only visible in the Preview tab."
    questionOrder: "Ohrani prvoten vrstni red vprašanj ali jih naključno postavi. Učinek te nastavitve je viden samo na zavihku Predogled",
    // "For text entry questions only."
    maxTextLength: "Samo za vprašanja z besedilnim vnosom",
    // "For question comments only."
    maxCommentLength: "Samo za komentarje k vprašanjem",
    // [Auto-translated] "Sets the number of displayed lines in text areas for question comments. If the input takes up more lines, the scroll bar appears."
    commentAreaRows: "Nastavi število prikazanih vrstic v besedilnih območjih za komentarje vprašanj. Če vnos zavzame več vrstic, se prikaže drsni trak.",
    // "Select if you want question comments and Long Text questions to auto-grow in height based on the entered text length."
    autoGrowComment: "Izberite, če želite, da se komentarji k vprašanjem in vprašanja z dolgim besedilom samodejno povečajo v višino glede na dolžino vnesenega besedila",
    // "For question comments and Long Text questions only."
    allowResizeComment: "Samo za komentarje k vprašanjem in vprašanja z dolgim besedilom",
    // "Custom variables serve as intermediate or auxiliary variables used in form calculations. They take respondent inputs as source values. Each custom variable has a unique name and an expression it's based on."
    calculatedValues: "Spremenljivke po meri služijo kot vmesne ali pomožne spremenljivke, ki se uporabljajo v izračunih obrazca. Uporabljajo vhodne vrednosti anketirancev. Vsaka spremenljivka po meri ima edinstveno ime in izraz, na katerem temelji",
    // "Select if you wish the calculated value of the expression to be saved along with survey results."
    includeIntoResult: "Izberite, če želite, da se izračunana vrednost izraza shrani skupaj z rezultati ankete",
    // [Auto-translated] "When selected, the value stays empty until the respondent completes the survey. Leave this setting off if the value needs to update as answers change, or if a condition, trigger, or other expression uses it during the survey."
    calculateOnComplete: "Ko je izbrana, vrednost ostane prazna, dokler anketiranec ne dokonča ankete. To nastavitev pustite vklopljeno, če je treba vrednost posodobiti glede na spremembe odgovorov ali če jo med anketo uporablja pogoj, sprožilec ali drug izraz.",
    // "A trigger is an event or condition that is based on an expression. Once the expression is evaluated to \"true\", a trigger sets off an action. Such an action can optionally have a target question it affects."
    triggers: "Sprožilec je dogodek ali pogoj, ki temelji na izrazu. Ko je izraz ocenjen kot resničen, sprožilec izvede akcijo. Ta akcija lahko po potrebi vpliva na ciljno vprašanje",
    // "Choose whether or not to clear values for questions hidden by conditional logic and when to do it."
    clearInvisibleValues: "Izberite, ali želite ali ne želite počistiti vrednosti za vprašanja, ki so skrita zaradi pogojne logike, in kdaj to storiti",
    // "Choose from: \"On lost focus\" - the value is updated when the input field loses focus; \"While typing\" - the value is updated in real-time, as users are typing."
    textUpdateMode: "Izberite med: Ob izgubi fokusa - vrednost se posodobi, ko vnosno polje izgubi fokus, Med tipkanjem - vrednost se posodobi v realnem času, ko uporabniki tipkajo",
    // "The left value serves as a column ID used in conditional rules, the right value is displayed to respondents."
    columns: "Leva vrednost služi kot ID stolpca, ki se uporablja v pogojnih pravilih, desna vrednost pa je prikazana anketirancem",
    // "The left value serves as a row ID used in conditional rules, the right value is displayed to respondents."
    rows: "Leva vrednost služi kot ID vrstice, ki se uporablja v pogojnih pravilih, desna vrednost pa je prikazana anketirancem",
    // "Accepts CSS values (px, %, in, pt, etc.)."
    columnMinWidth: "Sprejme enote CSS (px, %, in, pt itd.)",
    // "Accepts CSS values (px, %, in, pt, etc.)."
    rowTitleWidth: "Sprejme enote CSS (px, %, in, pt itd.)",
    // "Visible only if at least one column displays total values set with \"Aggregation method\" or \"Total value expression\"."
    totalText: "Vidno je samo, če vsaj en stolpec prikazuje skupne vrednosti, nastavljene z: Metoda agregacije ali Izraz skupne vrednosti",
    // "Sets the location of an error message in relation to a cell with invalid input. The \"Inherit\" option applies the setting from the \"Error message alignment\" property."
    cellErrorLocation: "Nastavi lokacijo sporočila o napaki v povezavi s celico z neveljavnim vnosom. Nastavitev Podedovano uporablja nastavitev iz lastnosti: Poravnava sporočila o napaki",
    // "Sets the location of error messages for questions nested in detail sections. The \"Inherit\" option applies the setting from the \"Error message alignment\" property."
    detailErrorLocation: "Nastavi lokacijo sporočil o napakah za vprašanja, gnezdena v podrobnostnih razdelkih. Nastavitev Podedovano uporablja nastavitev iz lastnosti: Poravnava sporočila o napaki",
    // "When the \"Prevent duplicate responses\" property is enabled, a respondent attempting to submit a duplicate entry will receive the following error message."
    keyDuplicationError: "Ko je omogočena lastnost Prepreči podvojene odgovore, bo anketiranec, ki bo poskušal oddati podvojen vnos, prejel naslednje sporočilo o napaki",
    matrixdropdown: {
      // [Auto-translated] "When the \"Prevent duplicate responses\" property is enabled for a matrix column, a respondent attempting to submit a duplicate entry will receive the following error message."
      keyDuplicationError: "Ko je lastnost »Prepreči podvojene odgovore« omogočena za stolpec matrike, bo respondent, ki poskuša poslati podvojeni vnos, prejel to sporočilo o napaki."
    },
    // "Allows you to calculate total values based on an expression. The expression can include basic calculations (`{q1_id} + {q2_id}`), Boolean expressions (`{age} > 60`) and functions ('iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc.)."
    totalExpression: "Omogoča izračun skupnih vrednosti na podlagi izraza. Izraz lahko vključuje: osnovne izračune ({q1_id} + {q2_id}), Booleove izraze ({age} > 60) in funkcije (iif(), today(), age(), min(), max(), avg() itd.)",
    // "Reference a column ID to require a user to provide a unique response for each question within the specified column."
    keyName: "Sklicujte se na ID stolpca, da zahtevate od uporabnika, da zagotovi edinstven odgovor za vsako vprašanje znotraj določenega stolpca",
    // "Type a subtitle."
    description: "Vnesite podnaslov",
    // "Choose a language to begin creating your survey. To add a translation, switch to a new language and translate the original text here or in the Translations tab."
    locale: "Izberite jezik za začetek ustvarjanja vaše ankete. Če želite dodati prevod, preklopite na nov jezik in prevedite izvirno besedilo tukaj ali na zavihku Prevod",
    // "Sets the location of a detail section in relation to a row. Choose from: \"None\" - no detail section is added; \"Under the row\" - a detail section is placed under each row of the matrix; \"Under the row, display one detail section only\" - a detail section is displayed under a single row only, the remaining sections are collapsed."
    detailPanelMode: "Nastavi lokacijo podrobnostnega razdelka v povezavi z vrstico. Izberite med: Brez - ni dodanega širjenja, Pod vrstico - širitev vrstice je postavljena pod vsako vrstico matrike, Pod vrstico prikaži samo eno širitev vrstice - širitev je prikazana samo pod eno vrstico, preostale širitve vrstic so skrite",
    // "Choose from: \"None\" - image maintains its original size; \"Contain\" - image is resized to fit while maintaining its aspect ratio; \"Cover\" - image fills the entire box while maintaining its aspect ratio; \"Fill\" - image is stretched to fill the box without maintaining its aspect ratio."
    imageFit: "Izbirate lahko med: \"Brez\" - slika ohrani svojo prvotno velikost; »Contain« - velikost slike se spremeni tako, da se prilega, hkrati pa se ohrani njeno razmerje; »Cover« - slika zapolni celotno škatlo, hkrati pa ohrani razmerje med širino in višino; »Polnilo« - slika se raztegne, da zapolni polje, ne da bi ohranila njegovo razmerje.",
    // "The \"Inherit\" option applies a survey-level setting (\"Disabled\" by default)."
    autoGrow: "Možnost »Podeduj« uporablja nastavitev na ravni ankete (»privzeto onemogočeno«).",
    // "The \"Inherit\" option applies a survey-level setting (\"Enabled\" by default)."
    allowResize: "Možnost »Deduj« uporablja nastavitev na ravni ankete (»privzeto omogočeno«).",
    // "A time interval in seconds after which the survey auto-advances to the \"Thank You\" page. When set to 0, counts the time spent on the survey."
    timeLimit: "Časovni interval v sekundah, po katerem anketa samodejno preide na stran Hvala. Ko je nastavljeno na 0, šteje čas preživet na anketi",
    // "A time interval in seconds after which the survey auto-advances to the next page. Hides the \"Previous\" navigation button. When set to 0, counts the time spent on the current page."
    timeLimitPerPage: "Časovni interval v sekundah, po katerem se anketa samodejno premakne na naslednjo stran. Skrije gumb za krmarjenje »Prejšnji«. Če je nastavljena na 0, šteje čas, porabljen na trenutni strani.",
    // "Enable this option to trigger validation when a user focuses on an empty input field and then leaves it without making any changes."
    validateVisitedEmptyFields: "Omogočite to možnost, da sprožite preverjanje, ko uporabnik klikne na prazno vnosno polje in ga nato zapusti brez sprememb",
    page: {
      // "A page ID that is not visible to respondents."
      name: "ID strani, ki ni viden anketirancem.",
      // "Type a page subtitle."
      description: "Vnesite podnaslov strani.",
      // "A caption displayed on a navigation button in the progress bar or table of contents (TOC). If you leave this field empty, the navigation button will use the page title or page name. To enable the progress bar or TOC, go to \"Survey\" → \"Navigation\"."
      navigationTitle: "Napis, prikazan na gumbu za krmarjenje v vrstici napredovanja ali kazalu. Če pustite to polje prazno, bo gumb za krmarjenje uporabil naslov ali ime strani. Če želite omogočiti vrstico napredovanja ali TOC, pojdite na »Anketa« → »Krmarjenje«.",
      // "A time interval in seconds after which the survey auto-advances to the next page. Hides the \"Previous\" navigation button. When set to 0, counts the time spent on the current page."
      timeLimit: "Časovni interval v sekundah, po katerem anketa samodejno preide na naslednjo stran. Skrije navigacijski gumb Prejšnja. Ko je nastavljeno na 0, šteje čas preživet na trenutni strani",
      // "Use the magic wand icon to set a conditional rule that determines page visibility."
      visibleIf: "Uporabite ikono čarobne palice za nastavitev pogoja, ki določa vidnost strani",
      // "Use the magic wand icon to set a conditional rule that disables the read-only mode for the page."
      enableIf: "Uporabite ikono čarobne palice za nastavitev pogoja, ki onemogoči način samo za branje na strani",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "Uporabite ikono čarobne palice za nastavitev pogoja, ki prepreči oddajo ankete, razen če ima vsaj eno gnezdeno vprašanje odgovor",
      // "Applies to all questions within this page. When set to \"Hidden\", it also hides question descriptions. If you want to override this setting, define title alignment rules for individual questions or panels. The \"Inherit\" option applies the survey-level setting (\"Top\" by default)."
      questionTitleLocation: "Uporablja se za vsa vprašanja na tej strani. Ko je nastavljeno na Skrito, skrije tudi opise vprašanj. Če želite preglasiti to nastavitev, določite pravila poravnave naslovov za posamezna vprašanja ali panele. Možnost Podedovano uporabi nastavitev na ravni ankete (privzeto Zgoraj)",
      // "Sets consistent width for question titles when they are aligned to the left of their question boxes. Accepts CSS values (px, %, in, pt, etc.)."
      questionTitleWidth: "Nastavi enotno širino naslovov vprašanj, ko so poravnani na levo od svojih vprašalnih polj. Sprejema CSS vrednosti (px, %, in, pt itd.)",
      // "Sets the location of an error message in relation to the question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box. The \"Inherit\" option applies the survey-level setting (\"Top\" by default)."
      questionErrorLocation: "Nastavi lokacijo sporočila o napaki v povezavi z vprašanjem z neveljavnim vnosom. Izberite med: Zgoraj - besedilo napake je postavljeno na vrh polja vprašanja, Spodaj - besedilo napake je postavljeno na dno polja vprašanja. Možnost Podedovano uporabi nastavitev na ravni ankete (privzeto Zgoraj)",
      // "Keeps the original order of questions or randomizes them. The \"Inherit\" option applies the survey-level setting (\"Original\" by default). The effect of this setting is only visible in the Preview tab."
      questionOrder: "Ohrani prvoten vrstni red vprašanj ali jih naključno premeša. Možnost Podedovano uporabi nastavitev na ravni ankete (privzeto Originalno). Učinek te nastavitve je viden samo na zavihku Predogled",
      // "Sets the visibility of navigation buttons on the page. The \"Inherit\" option applies the survey-level setting, which defaults to \"Visible\"."
      showNavigationButtons: "Nastavi vidnost navigacijskih gumbov na strani. Možnost Podedovano uporabi nastavitev na ravni ankete, ki je privzeto Vidno",
      // "This table lets you configure each grid column on the page. It automatically sets the width percentage for each column based on the maximum number of elements in a row. To customize the grid layout, manually adjust these values and define the title width for all questions in each column."
      gridLayoutColumns: "Ta tabela vam omogoča konfiguracijo vsakega stolpca mreže na strani. Samodejno nastavi odstotke širine za vsak stolpec glede na največje število elementov v vrstici. Če želite prilagoditi postavitev mreže, ročno prilagodite te vrednosti in določite širino naslova za vsa vprašanja v posameznem stolpcu",
      // [Auto-translated] "Specifies how questions on this page appear when they are read-only. \"Read-Only\" displays the questions with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the survey (\"Read-Only\" by default)."
      readOnlyMode: "Določa, kako se vprašanja na tej strani prikazujejo, ko so samo za branje. \"Samo za branje\" prikazuje vprašanja z običajnimi vhodnimi kontrolami, vendar je onemogočeno za urejanje. \"Pogled\" prikazuje odgovore kot besedilo ali druge neinteraktivne elemente. \"Dedi\" uporablja način, nastavljen za anketo (\"Samo za branje\" privzeto)."
    },
    // "Sets the location of a timer on a page."
    timerLocation: "Nastavi lokacijo časovnika na strani",
    // "Choose from: \"Locked\" - users cannot expand or collapse entries; \"Collapse all\" - all entries start in a collapsed state; \"Expand all\" - all entries start in an expanded state; \"First expanded\" - only the first entry is initially expanded. Applies if \"Entry display mode\" is set to \"List\" and the \"Entry title pattern\" property is specified."
    panelsState: "Izberite med: Zaklenjeno - uporabniki ne morejo razširiti ali strniti panelov, Strni vse - vsi paneli se začnejo v strnjenem stanju, Razširi vse - vsi paneli se začnejo v razširjenem stanju, Prvi razširjen - samo prvi panel je sprva razširjen. Uporablja se, če je Način prikaza panela nastavljen na Seznam in je določena lastnost Vzorec naslova panela",
    // "Enter a shared property name within the array of objects that contains the image or video file URLs you want to display in the choice list."
    imageLinkName: "Vnesite skupno ime lastnosti v nizu objektov, ki vsebuje URL-je slik ali video datotek, ki jih želite prikazati na seznamu izbir",
    // "The left value serves as an item ID used in conditional rules, the right value is displayed to respondents."
    choices: "Leva vrednost služi kot ID elementa, ki se uporablja v pogojnih pravilih, desna vrednost je prikazana anketirancem",
    // "Type a user-friendly title to display."
    title: "Vnesite uporabniku prijazen naslov za prikaz",
    // "Ensures that users won't complete the survey until files are uploaded."
    waitForUpload: "Zagotavlja, da uporabniki ne morejo dokončati ankete, dokler datoteke niso naložene",
    // "Accepts CSS values (px, %, in, pt, etc.)."
    minWidth: "Sprejema CSS vrednosti (px, %, in, pt itd.)",
    // "Accepts CSS values (px, %, in, pt, etc.)."
    maxWidth: "Sprejema CSS vrednosti (px, %, in, pt itd.)",
    // "Accepts CSS values (px, %, in, pt, etc.)."
    width: "Sprejema CSS vrednosti (px, %, in, pt itd.)",
    // "A join identifier is a custom key that you can assign to several questions to link them together and sync their values. These values will be merged into a single array or object and stored in survey results using the key as the property name."
    valueName: "Identifikator združevanja je uporabniški ključ, ki ga lahko dodelite več vprašanjem, da jih povežete in sinhronizirate njihove vrednosti. Te vrednosti bodo združene v en niz ali objekt in shranjene v rezultatih ankete z uporabo ključa kot imena lastnosti",
    // [Auto-translated] "A value displayed in HTML questions and in the dynamic titles and descriptions of survey elements when the question value is empty."
    defaultDisplayValue: "Vrednost, prikazana v vprašanjih HTML ter v dinamičnih naslovih in opisih elementov ankete, ko je vrednost vprašanja prazna.",
    // "In single- and multiple-selection question types, each choice option has an ID and display value. When selected, this setting shows a display value instead of an ID value in HTML questions and dynamic titles and descriptions of survey elements."
    useDisplayValuesInDynamicTexts: "Pri vprašanjih z eno ali več izbirami ima vsaka možnost ID in prikazano vrednost. Ko je izbrano, ta nastavitev prikaže prikazano vrednost namesto ID-ja v HTML vprašanjih ter dinamičnih naslovih in opisih anketnih elementov",
    // "Choose whether or not to clear question values hidden by conditional logic and when to do it. The \"Inherit\" option applies the survey-level setting (\"Upon survey completion\" by default)."
    clearIfInvisible: "Izberite, ali naj se vrednosti vprašanj, skritih s pogojno logiko, izbrišejo in kdaj naj se to zgodi. Možnost Podedovano uporabi nastavitev na ravni ankete (privzeto Ob zaključku ankete)",
    // "Choose from: \"All\" - copies all choice options from the selected question; \"Selected\" - dynamically copies only selected choice options; \"Unselected\" - dynamically copies only unselected choice options. The \"None\" and \"Other\" options are copied by default if enabled in the source question."
    choicesFromQuestionMode: "Izberite med: Vse - kopira vse možnosti izbranega vprašanja, Izbrano - dinamično kopira samo izbrane možnosti, Neizbrano - dinamično kopira samo neizbrane možnosti. Možnosti Nobena in Drugo se kopirajo privzeto, če so omogočene v izvornih vprašanjih",
    // "In single- and multiple-selection question types, each choice option has an ID and display value. This setting specifies which matrix column or panel question should provide the IDs."
    choiceValuesFromQuestion: "Pri vprašanjih z eno ali več izbirami ima vsaka možnost ID in prikazano vrednost. Ta nastavitev določa, kateri stolpec matrike ali vprašanje panela naj zagotovi ID-je",
    // "In single- and multiple-selection question types, each choice option has an ID and display value. This setting specifies which matrix column or panel question should provide the display texts."
    choiceTextsFromQuestion: "Pri vprašanjih z eno ali več izbirami ima vsaka možnost ID in prikazano vrednost. Ta nastavitev določa, kateri stolpec matrike ali vprašanje panela naj zagotovi prikazana besedila",
    // [Auto-translated] "Select to let respondents add their own choices if the desired option isn't available in the dropdown. Custom choices will only be stored temporarily for the duration of the current browser session."
    allowCustomChoices: "Izberite, če želite respondentom omogočiti, da dodajo svoje izbire, če želena možnost ni na voljo v spustnem meniju. Izbire po meri bodo shranjene le začasno za čas trajanja trenutne seje brskalnika.",
    // "When selected, users can include additional input in a separate comment box."
    showOtherItem: "Ko je izbrano, lahko uporabniki vnesejo dodatni vnos v ločeno polje za komentar",
    // "Displays each special choice option (\"None\", \"Other\", \"Select All\") on a new line, even when using a multiple-column layout."
    separateSpecialChoices: "Vsako posebno možnost (Nobena, Drugo, Izberi vse) prikaže v novi vrstici, tudi pri uporabi večstolpčne postavitve",
    // "Specify the location within the service dataset where the target array of objects is located. Leave empty if the URL already points to the array."
    path: "Določite lokacijo znotraj niza podatkov storitve, kjer se nahaja ciljni niz objektov. Pustite prazno, če URL že kaže na niz",
    choicesbyurl: {
      // "Enter a uniform property name within the array of objects whose value will be stored as a response in survey results."
      valueName: "Vnesite enotno ime lastnosti znotraj niza objektov, katere vrednost bo shranjena kot odgovor v rezultatih ankete"
    },
    // "Enter a uniform property name within the array of objects that contains the values you want to display in the choice list."
    titleName: "Vnesite enotno ime lastnosti znotraj niza objektov, ki vsebuje vrednosti, ki jih želite prikazati na seznamu izbir",
    // "Select to allow the service to return an empty response or array."
    allowEmptyResponse: "Izberite to možnost, da omogočite storitvi vračanje praznega odziva ali niza",
    // "Use the magic wand icon to set a conditional rule that determines the visibility of all choice options."
    choicesVisibleIf: "Uporabite ikono čarobne palice za nastavitev pogoja, ki določa vidnost vseh možnosti izbire",
    // "The left value serves as an item ID used in conditional rules, the right value is displayed to respondents."
    rateValues: "Leva vrednost služi kot ID elementa, ki se uporablja v pogojnih pravilih, desna vrednost je prikazana anketirancem",
    rating: {
      // "\"Auto\" selects between the \"Buttons\" and \"Dropdown\" modes based on the available width. When the width is insufficient to display buttons, the question displays a dropdown."
      displayMode: "\"Samodejno\" izbere med načinoma \"Gumbi\" in \"Spustni seznam\" glede na razpoložljivo širino. Ko širina ni zadostna za prikaz gumbov, se vprašanje prikaže kot spustni seznam"
    },
    // "Allows you to connect questions that produce results in different formats. When such questions are linked together using a join identifier, this shared property stores selected question values."
    valuePropertyName: "Omogoča povezovanje vprašanj, ki ustvarjajo rezultate v različnih formatih. Ko so taka vprašanja povezana z identifikatorjem združevanja, ta skupna lastnost shrani izbrane vrednosti vprašanj",
    // "Select if you want to update the drop-down menu contents to match the search query that a user is typing in the input field."
    searchEnabled: "Izberite, če želite, da se vsebina spustnega seznama posodobi glede na iskalni niz, ki ga uporabnik vnaša v polje za vnos",
    // "A value to save in survey results when respondents give a positive answer."
    valueTrue: "Vrednost, ki se shrani v rezultate ankete, ko anketiranec poda pozitiven odgovor",
    // "A value to save in survey results when respondents give a negative answer."
    valueFalse: "Vrednost, ki se shrani v rezultate ankete, ko anketiranec poda negativen odgovor",
    // "It's not recommended that you disable this option as it overrides the Preview image and makes it hard for a user to understand whether the files have been uploaded."
    showPreview: "Ni priporočljivo, da onemogočite to možnost, saj preglasi predogled slike in uporabniku oteži razumevanje, ali so bile datoteke naložene",
    // [Auto-translated] "Adds a dropdown to each ranked choice to set its position without dragging."
    rankDropdownEnabled: "Doda spustni meni k vsaki rangirani izbiri za nastavitev položaja brez vlečenja.",
    // "Enable to rank only selected choices. Users will drag selected items from the choice list to order them within the ranking area."
    selectToRankEnabled: "Omogoči razvrščanje samo izbranih možnosti. Uporabniki bodo povlekli izbrane elemente s seznama možnosti in jih razvrstili v območju za razvrščanje",
    // "Enter a list of choices that will be suggested to the respondent during input."
    dataList: "Vnesite seznam možnosti, ki bodo predlagane anketirancu med vnosom",
    // "The setting only resizes the input fields and doesn't affect the width of the question box."
    inputSize: "Ta nastavitev spremeni samo velikost vnosnih polj in ne vpliva na širino polja z vprašanjem",
    // "Sets consistent width for all item labels. Accepts CSS values (px, %, in, pt, etc.)."
    itemTitleWidth: "Nastavi enotno širino vseh oznak elementov v slikovnih pikah",
    // "Select how to align input value within the field. The default setting \"Auto\" aligns the input value to the right if currency or numeric masking is applied and to the left if not."
    inputTextAlignment: "Izberite način poravnave vnosne vrednosti znotraj polja. Privzeta nastavitev \"Samodejno\" poravna vnosno vrednost desno, če je uporabljeno oblikovanje valute ali številk, in levo, če ni",
    // "Serves as a substitute when the image cannot be displayed on a user's device and for accessibility purposes."
    altText: "Služi kot nadomestek, ko slike ni mogoče prikazati na uporabnikovi napravi, in za dostopnost",
    // "Defines the color of the selected emoji when the Rating icon type is set to \"Smileys\". Choose between: \"Default\" - the selected emoji appears in default survey color; \"Scale\" - the selected emoji inherits color from the rating scale."
    rateColorMode: "Določa barvo izbrane ikone smeška, ko je vrsta ocenjevalne ikone nastavljena na \"Smeški\". Izberite med: \"Privzeto\" - izbrani smeško se prikaže v privzeti barvi ankete; \"Lestvica\" - izbrani smeško podeduje barvo iz ocenjevalne lestvice",
    expression: {
      // "An expression ID that is not visible to respondents."
      name: "ID izraza, ki ni viden anketirancem",
      // "Type an expression subtitle."
      description: "Vnesite podnaslov izraza",
      // "An expression can include basic calculations (`{q1_id} + {q2_id}`), conditions (`{age} > 60`), and functions ('iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc.)."
      expression: "Izraz lahko vključuje osnovne izračune ({q1_id} + {q2_id}), pogoje ({age} > 60) in funkcije (iif(), today(), age(), min(), max(), avg(), itd.)"
    },
    // "Select to store the \"Other\" option value as a separate property in survey results."
    storeOthersAsComment: "Izberite, da shranite vrednost možnosti \"Drugo\" kot ločeno lastnost v rezultatih ankete",
    // "Use {0} as a placeholder for the actual value."
    format: "Uporabite {0} kot nadomestni znak za dejansko vrednost",
    // [Auto-translated] "Select \"Custom\" to add your own file extensions on top of the predefined categories."
    acceptedCategories: "Izberite \"Custom\", da dodate svoje lastne končnice datotek na vrh vnaprej določenih kategorij.",
    // "Refer to the [accept](https://www.w3schools.com/tags/att_input_accept.asp) attribute description for more information."
    acceptedTypes: "Poglejte opis atributa accept za več informacij",
    // "Arranges choice options in a multi-column layout. When set to 0, the options are displayed in a single line. Applies only to columns with \"Cell input type\" set to Radio Button Group or Checkboxes."
    columnColCount: "Razporedi možnosti izbire v več-stolpčni postavitvi. Ko je nastavljen na 0, so možnosti prikazane v eni vrstici. Velja samo za stolpce, kjer je \"Vrsta vnosa celice\" nastavljena na Skupino gumbov za izbiro ali potrditvena polja",
    // "Select the data type that the user's browser can retrieve. This data is sourced either from past values entered by the user or from pre-configured values if any have been saved by the user for autocompletion."
    autocomplete: "Izberite vrsto podatkov, ki jih lahko brskalnik uporabnika pridobi. Ti podatki so pridobljeni bodisi iz prejšnjih vrednosti, ki jih je uporabnik vnesel, bodisi iz prednastavljenih vrednosti, če jih je uporabnik shranil za samodejno dopolnjevanje",
    // "Applies when \"File source type\" is \"Local file\" or when camera is unavailable"
    filePlaceholder: "Velja, ko je \"Vrsta vira datoteke\" nastavljena na \"Lokalna datoteka\" ali ko kamera ni na voljo",
    // "Applies when \"File source type\" is \"Camera\"."
    photoPlaceholder: "Velja, ko je \"Vrsta vira datoteke\" nastavljena na \"Kamera\"",
    // "Applies when \"File source type\" is \"Local file or camera\"."
    fileOrPhotoPlaceholder: "Velja, ko je \"Vrsta vira datoteke\" nastavljena na \"Lokalna datoteka ali kamera\"",
    // "Arranges choice options in a multi-column layout. When set to 0, the options are displayed in a single line."
    colCount: "Razporedi možnosti izbire v več-stolpčni postavitvi. Ko je nastavljen na 0, so možnosti prikazane v eni vrstici",
    multipletext: {
      // [Auto-translated] "Arranges text boxes in a multi-column layout."
      colCount: "Razporedi polja z besedilom v postavitev z več stolpci."
    },
    masksettings: {
      // "Select if you want to store the question value with an applied mask in survey results."
      saveMaskedValue: "Izberite, če želite shraniti vrednost vprašanja z uporabo maske v rezultatih ankete"
    },
    regionalformat: {
      // [Auto-translated] "A region whose formats apply to date-time, numeric, and currency input masks. If not specified, the survey language is used."
      locale: "Regija, katere formati veljajo za datum-čas, številčne in valutne vhodne maske. Če ni navedeno, se uporablja jezik ankete.",
      // [Auto-translated] "Overrides the region's date format used in input masks. The pattern can contain separator characters and the following placeholders:<br>`m` - Month number.<br>`mm` - Month number, with a leading zero for single-digit values.<br>`d` - Day of the month.<br>`dd` - Day of the month, with a leading zero for single-digit values.<br>`yy` - The last two digits of the year.<br>`yyyy` - Four-digit year."
      datePattern: "Preglasi datumski format regije, ki se uporablja v vhodnih maskah. Vzorec lahko vsebuje ločilne znake in naslednje nadomestke: <br>'m' - številka meseca.<br> 'mm' - številka meseca, z vodilno ničlo za enomestne vrednosti. <br>'d' - dan v mesecu. <br>'dd' - dan v mesecu, z vodilno ničlo za enomestne vrednosti. <br>'yy' - zadnji dve številki leta. <br>'yyyy' - štirimestno leto.",
      // [Auto-translated] "Overrides the region's time format used in input masks. The pattern can contain separator characters and the following placeholders:<br>`H` - Hours in 24-hour format.<br>`HH` - Hours in 24-hour format, with a leading zero for single-digit values.<br>`h` - Hours in 12-hour format.<br>`hh` - Hours in 12-hour format, with a leading zero for single-digit values.<br>`MM` - Minutes.<br>`ss` - Seconds.<br>`TT` - 12-hour clock period in uppercase (AM/PM).<br>`tt` - 12-hour clock period in lowercase (am/pm)."
      timePattern: "Preglasi časovni format regije, uporabljen v vhodnih maskah. Vzorec lahko vsebuje ločilne znake in naslednje nadomestke: <br>'H' - Ure v 24-urnem formatu.<br> 'HH' - Ure v 24-urnem formatu, z vodilno ničlo za enomestne vrednosti. <br>'h' - Ure v 12-urnem formatu. <br>'hh' - Ure v 12-urnem formatu, z vodilno ničlo za enomestne vrednosti. <br>'MM' - Minute. <br>'ss' - Sekunde. <br>'TT' - 12-urno obdobje ure z velikimi črkami (AM/PM). <br>'TT' - 12-urno obdobje ure z malimi črkami (AM/PM).",
      // [Auto-translated] "Overrides the symbol the region uses to separate the fractional part from the integer part of a displayed number in input masks."
      decimalSeparator: "Preglasi simbol, ki ga regija uporablja za ločevanje delnega dela od celoštevilskega dela prikazanega števila v vhodnih maskah.",
      // [Auto-translated] "Overrides the symbol the region uses to separate the digits of a large number into groups of three in input masks."
      thousandsSeparator: "Preglasi simbol, ki ga regija uporablja za ločevanje števk velikega števila v skupine po tri v vhodnih maskah.",
      // [Auto-translated] "Overrides the region's currency symbol or code used in input masks."
      currencySymbol: "Preglasi valutni simbol ali kodo regije, ki se uporablja v vhodnih maskah.",
      // [Auto-translated] "Overrides the region's currency pattern used in input masks. The pattern can contain the following placeholders:<br>`@` - Currency symbol or code.<br>`#` - Number.<br>`-` - Position of the minus sign in negative values (if omitted, the minus sign is placed at the beginning)."
      currencyPattern: "Preglasi valutni vzorec regije, ki se uporablja v vhodnih maskah. Vzorec lahko vsebuje naslednje nadomestke: <br>'@' - Simbol valute ali koda.<br> '#' - Številka. <br>'-' - Položaj minus znaka v negativnih vrednostih (če je izpuščen, je minus znak postavljen na začetek)."
    },
    patternmask: {
      // "The pattern can contain string literals and the following placeholders: `9` - for a digit; `a` - for an upper- or lower-case letter; `#` - for a digit or an upper- or lower-case letter. Use backslash `\\` to escape a character."
      pattern: "Vzorec lahko vsebuje dobesedne nize in naslednje nadomestne znake: 9 - za številko; a - za veliko ali malo črko; # - za številko ali veliko ali malo črko. Za pobeg znaka uporabite poševnico \\."
    },
    datetimemask: {
      // "The pattern can contain separator characters and the following placeholders:<br>`m` - Month number.<br>`mm` - Month number, with leading zero for single-digit values.<br>`d` - Day of the month.<br>`dd` - Day of the month, with leading zero for single-digit values.<br>`yy` - The last two digits of the year.<br>`yyyy` - Four-digit year.<br>`H` - Hours in 24-hour format.<br>`HH` - Hours in 24-hour format, with leading zero for single-digit values.<br>`h` - Hours in 12-hour format.<br>`hh` - Hours in 12-hour format, with leading zero for single-digit values.<br>`MM` - Minutes.<br>`ss` - Seconds.<br>`TT` - 12-hour clock period in upper case (AM/PM).<br>`tt` - 12-hour clock period in lower case (am/pm)."
      pattern: "Vzorec lahko vsebuje ločevalne znake in naslednje nadomestne znake:<br>m - številka meseca.<br>mm - številka meseca, z začetno ničlo za enomestne vrednosti.<br>d - dan v mesecu.<br>dd - dan v mesecu, z začetno ničlo za enomestne vrednosti.<br>yy - zadnji dve števki leta.<br>yyyy - štirimestno leto.<br>H - ure v 24-urnem formatu.<br>HH - ure v 24-urnem formatu, z začetno ničlo za enomestne vrednosti.<br>h - ure v 12-urnem formatu.<br>hh - ure v 12-urnem formatu, z začetno ničlo za enomestne vrednosti.<br>MM - minute.<br>ss - sekunde.<br>TT - obdobje 12-urnega ure v velikih črkah (AM/PM).<br>tt - obdobje 12-urnega ure v malih črkah (am/pm)."
    },
    numericmask: {
      // "A symbol used to separate the fractional part from the integer part of a displayed number."
      decimalSeparator: "Simbol, ki se uporablja za ločevanje decimalnega dela od celostnega dela prikazane številke.",
      // "A symbol used to separate the digits of a large number into groups of three."
      thousandsSeparator: "Simbol, ki se uporablja za ločevanje števk velike številke v skupine po tri.",
      // "Limits how many digits to retain after the decimal point for a displayed number."
      precision: "Omejuje, koliko števk se ohrani po decimalni piki za prikazano številko.",
      // [Auto-translated] "Displays trailing zeros in the fractional part up to the specified precision. For example, with a precision of 2, an input value of 1.2 is displayed as 1.20."
      showTrailingZeros: "Prikazuje zaključne ničle v delnem delu do določene natančnosti. Na primer, z natančnostjo 2 je vhodna vrednost 1,2 prikazana kot 1,20."
    },
    currencymask: {
      // [Auto-translated] "A currency symbol or code displayed with the value. The region's symbol is used by default. Clear this property to display no symbol."
      currencySymbol: "Simbol valute ali koda se prikaže z vrednostjo. Privzeto se uporablja simbol regije. To lastnost pobrišite, da ne prikažete simbola.",
      // [Auto-translated] "Specifies the positions of the number, currency symbol, and minus sign. The pattern can contain the following placeholders:<br>`@` - Currency symbol or code.<br>`#` - Number.<br>`-` - Position of the minus sign in negative values (if omitted, the minus sign is placed at the beginning)."
      currencyPattern: "Določa položaje številke, simbola valute in minus znaka. Vzorec lahko vsebuje naslednje nadomestke: <br>'@' - Simbol valute ali koda.<br> '#' - Številka. <br>'-' - Položaj minus znaka v negativnih vrednostih (če je izpuščen, je minus znak postavljen na začetek)."
    },
    theme: {
      // "This setting applies only to questions outside of a panel."
      isPanelless: "Ta nastavitev velja samo za vprašanja, ki niso v okviru panela.",
      // "Sets a supplementary color that highlights key survey elements."
      primaryColor: "Nastavi pomožno barvo, ki poudari ključne elemente ankete.",
      // "Adjusts the transparency of panels and question boxes relative to the survey background."
      panelBackgroundTransparency: "Prilagodi prosojnost panelov in polj vprašanj glede na ozadje ankete.",
      // "Adjusts the transparency of input elements relative to the survey background."
      questionBackgroundTransparency: "Prilagodi prosojnost vhodnih elementov glede na ozadje ankete.",
      // "Sets the corner radius for all rectangular elements. Enable the Advanced Mode if you want to set individual corner radius values for input elements or panels and question boxes."
      cornerRadius: "Nastavi radij kota za vse pravokotne elemente. Omogočite napreden način, če želite nastaviti posamezne vrednosti radija kota za vhodne elemente ali panele in polja vprašanj.",
      // [Auto-translated] "Sets the main background color of the survey."
      "--sjs2-color-utility-surface-survey": "Določi glavno barvo ozadja ankete."
    },
    header: {
      // "The \"Same as container\" option auto-adjusts the header content area width to fit into the HTML element the survey is placed in."
      inheritWidthFrom: "\"Enako kot kontejner\" možnost samodejno prilagodi širino vsebine glave, da se prilega HTML elementu, v katerega je anketa vstavljena.",
      // "The width of the header area that contains the survey title and description, measured in pixels."
      textAreaWidth: "Širina območja glave, ki vsebuje naslov in opis ankete, izmerjena v slikovnih pikah.",
      // "When enabled, the top of the survey overlays the bottom of the header."
      overlapEnabled: "Ko je omogočeno, zgornji del ankete prekrije spodnji del glave.",
      // "When set to 0, the height is calculated automatically to accommodate the header's content."
      mobileHeight: "Ko je nastavljeno na 0, se višina samodejno izračuna, da sprejme vsebino glave."
    },
    // "The \"Same as container\" option auto-adjusts the progress bar area width to fit into the HTML element the survey is placed in."
    progressBarInheritWidthFrom: "\"Enako kot kontejner\" možnost samodejno prilagodi širino območja napredka, da se prilega HTML elementu, v katerega je anketa vstavljena.",
    // "Used when the 'Survey layout' is set to 'Single input field per page'. In this layout, the matrix is split so that each input field appears on a separate page. Use the {rowIndex} placeholder to insert auto numbering, {rowTitle} or {rowName} to reference the row's title or ID, and {row.columnid} to include the value of a specific matrix column."
    singleInputTitleTemplate: "Uporablja se, ko je \"Postavitev ankete\" nastavljena na \"Eno vnosno polje na stran\". V tej postavitvi je matrika razdeljena tako, da je vsako vnosno polje prikazano na ločeni strani. Označbo mesta {rowIndex} uporabite za vstavljanje samodejnega oštevilčenja, {rowTitle} ali {rowName} za sklicevanje na naslov ali ID vrstice in {row.columnid} za vključitev vrednosti določenega stolpca matrike."
  },
  // Properties
  p: {
    title: {
      // "title"
      name: "naslov",
      // "Leave it empty, if it is the same as 'Name'"
      title: "Pustite prazno, če je enako kot 'Ime'"
    },
    // "Allow multiple selection"
    multiSelect: "Dovoli večkratno izbiro",
    // "Show image and video captions"
    showLabel: "Prikaži podnapise za slike in videoposnetke",
    // "Swap the order of Yes and No"
    swapOrder: "Zamenjaj vrstni red Da in Ne",
    // "Value"
    value: "Vrednost",
    // "Tab alignment"
    tabAlign: "Poravnava zavičkov",
    // "File source type"
    sourceType: "Vrsta vira datotek",
    // [Auto-translated] "Default camera"
    cameraFacingMode: "Privzeta kamera",
    // "Fit to container"
    fitToContainer: "Prilagodi vsebino za vsak prostor",
    // "Set value expression"
    setValueExpression: "Nastavi izraz vrednosti",
    // "Description"
    description: "Opis", // Auto-generated string
    // "Logo fit"
    logoFit: "Prilagajanje logotipa",
    // "Pages"
    pages: "Strani", // Auto-generated string
    // "Questions"
    questions: "Vprašanja", // Auto-generated string
    // "Triggers"
    triggers: "Sprožilci",
    // "Custom variables"
    calculatedValues: "Prilagojene spremenljivke",
    // "Survey id"
    surveyId: "ID ankete", // Auto-generated string
    // "Survey post id"
    surveyPostId: "ID objave ankete", // Auto-generated string
    // "Survey show data saving"
    surveyShowDataSaving: "Prikaz shranjevanja podatkov ankete", // Auto-generated string
    // "Question description alignment"
    questionDescriptionLocation: "Poravnava opisa vprašanja",
    // "Progress bar type"
    progressBarType: "Vrsta napredovanja", // Auto-generated string
    // "Show table of contents (TOC)"
    showTOC: "Prikaz vsebine (TOC)",
    // "TOC alignment"
    tocLocation: "Poravnava vsebine",
    // "Question title pattern"
    questionTitlePattern: "Vzorec naslova vprašanja", // Auto-generated string
    // "Survey width mode"
    widthMode: "Način širine ankete",
    // "Show brand info"
    showBrandInfo: "Prikaz informacij o blagovni znamki", // Auto-generated string
    // "Use display values in dynamic texts"
    useDisplayValuesInDynamicTexts: "Uporabi prikazane vrednosti v dinamičnih besedilih",
    // "Visible if"
    visibleIf: "Vidno, če", // Auto-generated string
    // "Default value expression"
    defaultValueExpression: "Privzeti izraz vrednosti",
    // "Required if"
    requiredIf: "Obvezno, če", // Auto-generated string
    // "Reset value if"
    resetValueIf: "Ponastavi vrednost, če",
    // "Set value if"
    setValueIf: "Nastavi vrednost, če",
    // "Validation rules"
    validators: "Pravila za preverjanje",
    // "Bindings"
    bindings: "Povezave", // Auto-generated string
    // "Render as"
    renderAs: "Upodobi kot", // Auto-generated string
    // "Attach original items"
    attachData: "Poveži izvirne predmete", // Auto-generated string
    // "Choices"
    choices: "Izbire",
    // "Choices by url"
    choicesByUrl: "Izbire prek URL-ja", // Auto-generated string
    // "Currency"
    currency: "Valuta", // Auto-generated string
    // "Cell hint"
    cellHint: "Namig za celico", // Auto-generated string
    // "Total maximum fraction digits"
    totalMaximumFractionDigits: "Skupaj največje decimalne številke", // Auto-generated string
    // "Total minimum fraction digits"
    totalMinimumFractionDigits: "Skupaj najmanjše decimalne številke", // Auto-generated string
    // "Columns"
    columns: "Stolpci", // Auto-generated string
    // "Detail elements"
    detailElements: "Podrobnosti elementov", // Auto-generated string
    // "Allow adaptive actions"
    allowAdaptiveActions: "Dovoli prilagodljive akcije", // Auto-generated string
    // "Default row value"
    defaultRowValue: "Privzeta vrednost vrstice", // Auto-generated string
    // [Auto-translated] "Auto-expand new row details"
    detailPanelShowOnAdding: "Samodejna razširitev podrobnosti nove vrstice",
    // "Choices lazy load enabled"
    choicesLazyLoadEnabled: "Omogoči počasno nalaganje izbir", // Auto-generated string
    // "Choices lazy load page size"
    choicesLazyLoadPageSize: "Velikost strani za počasno nalaganje izbir", // Auto-generated string
    // "Input field component"
    inputFieldComponent: "Komponenta vhodnega polja", // Auto-generated string
    // "Item component"
    itemComponent: "Komponenta predmeta", // Auto-generated string
    // [Auto-translated] "Min"
    min: "Min", // Auto-generated string
    // [Auto-translated] "Max"
    max: "Max", // Auto-generated string
    // "Min value expression"
    minValueExpression: "Izraz najmanjše vrednosti", // Auto-generated string
    // "Max value expression"
    maxValueExpression: "Izraz največje vrednosti", // Auto-generated string
    // "Step"
    step: "Korak", // Auto-generated string
    // "Items for auto-suggest"
    dataList: "Predmeti za samodejni predlog",
    // "Input field width (in characters)"
    inputSize: "Širina vhodnega polja (v znakih)",
    // "Item label width"
    itemTitleWidth: "Širina oznake predmeta (v px)",
    // "Input value alignment"
    inputTextAlignment: "Poravnava vnosa",
    // "Elements"
    elements: "Elementi", // Auto-generated string
    // "Content"
    content: "Vsebina", // Auto-generated string
    // "Navigation title"
    navigationTitle: "Naslov navigacije", // Auto-generated string
    // "Navigation description"
    navigationDescription: "Opis navigacije", // Auto-generated string
    // "Long tap"
    longTap: "Dolgo tapkanje", // Auto-generated string
    // "Expand input field dynamically"
    autoGrow: "Samodejno širjenje vhodnega polja",
    // "Enable resize handle"
    allowResize: "Omogoči ročico za spreminjanje velikosti",
    // "Accept carriage return"
    acceptCarriageReturn: "Sprejmi prenos vrstice", // Auto-generated string
    // "Display mode"
    displayMode: "Način prikaza",
    // "Rate type"
    rateType: "Vrsta ocene", // Auto-generated string
    // "Label"
    label: "Oznaka", // Auto-generated string
    // "Content mode"
    contentMode: "Način vsebine",
    // "Image and thumbnail fit"
    imageFit: "Prilagoditev slike in sličice",
    // "Alt text"
    altText: "Alternativno besedilo",
    // "Height"
    height: "Višina", // Auto-generated string
    // "Height on smartphones"
    mobileHeight: "Višina na pametnih telefonih",
    // "Pen color"
    penColor: "Barva peresa", // Auto-generated string
    // "Background color"
    backgroundColor: "Barva ozadja",
    // "Template elements"
    templateElements: "Elementi predloge", // Auto-generated string
    // "Operator"
    operator: "Operater", // Auto-generated string
    // "Is variable"
    isVariable: "Je spremenljivka", // Auto-generated string
    // "Run expression"
    runExpression: "Zaženi izraz", // Auto-generated string
    // "Show caption"
    showCaption: "Prikaz besedila", // Auto-generated string
    // "Icon name"
    iconName: "Ime ikone", // Auto-generated string
    // "Icon size"
    iconSize: "Velikost ikone", // Auto-generated string
    // "Precision"
    precision: "Natančnost", // Auto-generated string
    // "Matrix drag handle area"
    matrixDragHandleArea: "Območje za povleci ročaj matrične tabele", // Auto-generated string
    // "Background image"
    backgroundImage: "Slika ozadja",
    // "Background image fit"
    backgroundImageFit: "Prilagoditev slike ozadja", // Auto-generated string
    // "Background image attachment"
    backgroundImageAttachment: "Pripenjanje slike ozadja", // Auto-generated string
    // "Background opacity"
    backgroundOpacity: "Prosojnost ozadja", // Auto-generated string
    // [Auto-translated] "Enable rank dropdown"
    rankDropdownEnabled: "Spustni meni Omogoči rang",
    // "Allow selective ranking"
    selectToRankEnabled: "Omogoči selektivno razvrščanje",
    // "Ranking area alignment"
    selectToRankAreasLayout: "Poravnava območij za razvrščanje",
    // "Text to show if all options are selected"
    selectToRankEmptyRankedAreaText: "Besedilo, ki se prikaže, če so vse možnosti izbrane",
    // "Placeholder text for the ranking area"
    selectToRankEmptyUnrankedAreaText: "Besedilni prostor za območje razvrščanja",
    // "Allow camera access"
    allowCameraAccess: "Dovoli dostop do kamere", // Auto-generated string
    // "Rating icon color mode"
    scaleColorMode: "Način barve ikone za oceno",
    // "Smileys color scheme"
    rateColorMode: "Barvna shema smeškotov",
    // "Copy display value"
    copyDisplayValue: "Kopiraj prikazano vrednost", // Auto-generated string
    // "Column span"
    effectiveColSpan: "Razpon stolpca",
    // "Progress bar area width"
    progressBarInheritWidthFrom: "Širina območja napredka",
    // [Auto-translated] "Theme name"
    themeName: "Ime teme"
  },
  theme: {
    // "Advanced mode"
    advancedMode: "Napreden način",
    // "Page"
    pageTitle: "Stran",
    // "Question box"
    questionTitle: "Polje vprašanja",
    // "Input element"
    editorPanel: "Vhodni element",
    // "Lines"
    lines: "Vrste",
    // "Default"
    primaryDefaultColor: "Privzeto",
    // "Hover"
    primaryDarkColor: "Ob prehodu",
    // "Selected"
    primaryLightColor: "Izbrano",
    // "Corner radius"
    cornerRadius: "Radij kota",
    // "Default background"
    backcolor: "Privzeto ozadje",
    // "Hover background"
    hovercolor: "Ozadje ob prehodu",
    // "Font color"
    fontColor: "Barva pisave",
    // "Background color"
    backgroundColor: "Barva ozadja",
    // "Default color"
    primaryForecolor: "Privzeta barva",
    // "Disabled color"
    primaryForecolorLight: "Onemogočena barva",
    // "Darker"
    borderDefault: "Temnejši rob",
    // "Lighter"
    borderLight: "Svetlejši rob",
    // "Font family"
    fontFamily: "Družina pisav",
    // "Regular"
    fontWeightRegular: "Običajno",
    // "Heavy"
    fontWeightHeavy: "Težka",
    // "Semi-bold"
    fontWeightSemiBold: "Polkrepko",
    // "Bold"
    fontWeightBold: "Krepko",
    // "Color"
    color: "Barva",
    // "Placeholder color"
    placeholderColor: "Barva oznake",
    // "Size"
    size: "Velikost",
    // [Auto-translated] "Line height"
    lineHeight: "Višina proga",
    // "Opacity"
    opacity: "Prosojnost",
    // [Auto-translated] "X"
    boxShadowX: "X",
    // [Auto-translated] "Y"
    boxShadowY: "Y",
    // "Add Shadow Effect"
    boxShadowAddRule: "Dodaj učinek sence",
    // "Blur"
    boxShadowBlur: "Zameglitev",
    // "Spread"
    boxShadowSpread: "Porazdelitev",
    // "Drop"
    boxShadowDrop: "Padec",
    // "Inner"
    boxShadowInner: "Znotraj",
    names: {
      // "Default"
      default: "Privzeto",
      // "Contrast"
      contrast: "Kontrast",
      // "Borderless"
      borderless: "Brez roba",
      // "Flat"
      flat: "Raven",
      // "Plain"
      plain: "Preprost",
      // [Auto-translated] "Soft"
      soft: "Mehko",
      // [Auto-translated] "3D"
      threedimensional: "3D",
      // [Auto-translated] "Monochrome"
      monochrome: "Monokromatski"
    },
    colors: {
      // "Teal"
      teal: "Turkizna",
      // "Blue"
      blue: "Modra",
      // "Purple"
      purple: "Vijolična",
      // "Orchid"
      orchid: "Orhideja",
      // "Tulip"
      tulip: "Tulipan",
      // "Brown"
      brown: "Rjava",
      // "Green"
      green: "Zelena",
      // "Gray"
      gray: "Siva"
    }
  },
  creatortheme: {
    // "Primary"
    "--sjs-primary-background-500": "Primarno",
    // "Secondary"
    "--sjs-secondary-background-500": "Sekundarno",
    // "UI elements"
    userInterfaceBaseUnit: "Enote uporabniškega vmesnika",
    // "Font"
    fontScale: "Pisava",
    names: {

    }
  },
  preset: {
    names: {
      // [Auto-translated] "Basic"
      basic: "Osnovno",
      // [Auto-translated] "Advanced"
      advanced: "Napredni",
      // [Auto-translated] "Expert"
      expert: "Strokovnjak"
    },
    // [Auto-translated] "Preset applied"
    presetApplied: "Uporabljena prednastavitev"
  },
  // Results of survey-core/linter, shown in the JSON tab. A message key is composed as
  linter: {
    // [Auto-translated] "Line: {0}. "
    lineNumber: "Vrstica: {0}.", // {0} 1-based line number, prefixes an entry of the error list
    fixes: {
      "choices/dead-source": {
        // [Auto-translated] "Use the suggested name"
        setName: "Uporabite predlagano ime"
      },
      "choices/duplicate": {
        // [Auto-translated] "Remove the repeated item"
        removeItem: "Odstranite ponavljajočo se točko"
      },
      "element/unknown-type": {
        // [Auto-translated] "Use the suggested type"
        setType: "Uporabite priporočeno vrsto"
      },
      "expression/unknown-function": {
        // [Auto-translated] "Use the suggested function"
        renameFunction: "Uporabite predlagano funkcijo"
      },
      "mask/mismatch": {
        // [Auto-translated] "Use the suggested mask"
        setMaskType: "Uporabite priporočeno masko"
      },
      "name/duplicate": {
        // [Auto-translated] "Give the element a free name"
        renameElement: "Elementu dajte prosto ime"
      },
      "name/reserved": {
        // [Auto-translated] "Give the element a free name"
        renameElement: "Elementu dajte prosto ime"
      },
      "property/dead": {
        // [Auto-translated] "Remove the property"
        removeKey: "Odstranite nepremičnino"
      },
      "property/invalid-value": {
        // [Auto-translated] "Use the nearest allowed value"
        clampToRange: "Uporabite najbližjo dovoljeno vrednost",
        // [Auto-translated] "Remove the property"
        removeKey: "Odstranite nepremičnino",
        // [Auto-translated] "Use the suggested value"
        useAllowedValue: "Uporabite predlagano vrednost"
      },
      "property/not-an-array": {
        // [Auto-translated] "Turn the value into a list"
        wrapInArray: "Spremenite vrednost v seznam"
      },
      "property/required": {
        // [Auto-translated] "Give the element a name"
        setName: "Elementu dajte ime"
      },
      "property/unknown": {
        // [Auto-translated] "Remove the property"
        removeKey: "Odstranite nepremičnino",
        // [Auto-translated] "Rename the property"
        renameKey: "Preimenujte posestvo"
      },
      "reference/unknown": {
        // [Auto-translated] "Use the suggested name"
        renameReference: "Uporabite predlagano ime",
        // [Auto-translated] "Use the suggested name"
        setKeyName: "Uporabite predlagano ime"
      },
      "trigger/unknown-target": {
        // [Auto-translated] "Use the suggested name"
        setName: "Uporabite predlagano ime"
      },
      "trigger/unknown-type": {
        // [Auto-translated] "Use the suggested type"
        setType: "Uporabite priporočeno vrsto"
      },
      "validator/unknown-type": {
        // [Auto-translated] "Use the suggested type"
        setType: "Uporabite priporočeno vrsto"
      }
    },
    messages: {
      "expression/syntax": {
        // [Auto-translated] "The expression \"{expression}\" cannot be parsed."
        unparsable: "Izraza \"{expression}\" ni mogoče razčleniti."
      },
      "reference/unknown": {
        // [Auto-translated] "\"{name}\" is not found - no question, panel, page, calculated value, or variable with that name exists."
        notFound: "\"{name}\" ni najden – ne obstaja vprašanje, panel, stran, izračunana vrednost ali spremenljivka s tem imenom.",
        // [Auto-translated] "\"{segment}\" is not found in {containerType} \"{root}\" (reference: {name})."
        inContainer: "\"{segment}\" ni najden v {containerType} \"{root}\" (referenca: {name}).",
        // [Auto-translated] "\"{segment}\" is not found in the \"{scopePrefix}\" scope (reference: {name})."
        scopedUnknown: "\"{segment}\" ni v obsegu \"{scopePrefix}\" (vir: {name}).",
        // [Auto-translated] "The keyName of \"{name}\" names \"{key}\" - \"{name}\" has no {keyNoun} with that name, so duplicate-key validation never runs."
        keyNameNotFound: "KeyName za \"{name}\" imenuje \"{key}\" - \"{name}\" nima {keyNoun} s tem imenom, zato preverjanje podvojenih ključev nikoli ne deluje.",
        // [Auto-translated] "\"{name}\" is not found."
        functionArgNotFound: "\"{name}\" ni najden."
      },
      "reference/self": {
        // [Auto-translated] "The {prop} of \"{name}\" references the element itself (reference: {reference})."
        selfReference: "{prop} v \"{name}\" se nanaša na sam element (referenca: {reference})."
      },
      "name/duplicate": {
        // [Auto-translated] "The name \"{name}\" is duplicated."
        elementNames: "Ime \"{name}\" je podvojeno.",
        // [Auto-translated] "The calculated value name \"{name}\" is already used by another calculated value."
        calculatedValueNames: "Izračunano ime vrednosti \"{name}\" že uporablja druga izračunana vrednost.",
        // [Auto-translated] "The calculated value \"{name}\" shares its name with another element, so one of them shadows the other."
        calculatedValueShadowsElement: "Izračunana vrednost \"{name}\" si deli ime z drugim elementom, zato eden od njih sledi drugemu."
      },
      "name/shadowing": {
        // [Auto-translated] "The {nameKindText} \"{name}\" of this {ownerText} is also the built-in survey variable {{builtIn}} - the survey answers {{name}} first, so this one is unreachable in expressions."
        builtInVariable: "{nameKindText} \"{name}\" tega {ownerText} je tudi vgrajena spremenljivka ankete {{builtIn}} – anketa najprej odgovori {{name}}, zato je ta nedosegljiva v izrazih.",
        // [Auto-translated] "The valueName \"{valueName}\" of \"{name}\" shares the value of {otherType} \"{otherName}\", which has no valueName of its own - \"{otherName}\" treats the fields \"{name}\" adds as unknown, and clearIncorrectValues() deletes them. Set its valueName to \"{valueName}\" too."
        valueNameShadowsElement: "valueName \"{valueName}\" od \"{name}\" deli vrednost {otherType} \"{otherName}\", ki nima lastne valueName – \"{otherName}\" obravnava polja z \"{name}\" kot neznana, clearIncorrectValues() pa jih izbriše. Nastavi tudi njegov valueName na \"{valueName}\".",
        // [Auto-translated] "The row \"{key}\" of matrixdropdown \"{otherName}\" is also {sharedKeyText} \"{name}\" sharing its value - a cell object and a single value cannot both live under one key; the runtime keeps one and deletes the other."
        dropdownRowConflict: "Vrstica \"{key}\" v spustnem meniju matrike \"{otherName}\" je prav tako {sharedKeyText} \"{name}\", ki deli svojo vrednost – objekt celice in ena vrednost ne moreta hkrati obstajati pod enim ključem; čas izvajanja ohrani enega in izbriše drugega.",
        // [Auto-translated] "The {type} \"{name}\" shares the data key \"{dataKey}\" with {otherType} \"{otherName}\" - it keeps {shapeText} there, while \"{otherName}\" keeps {otherShapeText}; one cannot hold the other's value, so clearIncorrectValues() deletes it."
        valueShapeConflict: "{type} \"{name}\" si deli podatkovni ključ \"{dataKey}\" z {otherType} \"{otherName}\" – tam hrani {shapeText}, medtem ko \"{otherName}\" ohranja {otherShapeText}; eden ne more imeti vrednosti drugega, zato ga clearIncorrectValues() izbriše.",
        // [Auto-translated] "The data key \"{dataName}\" is also the comment key of \"{base}\" (its data key plus \"{suffix}\") - one write silently overwrites the other."
        commentKeyCollision: "Podatkovni ključ \"{dataName}\" je tudi komentarni ključ za \"{base}\" (njegov podatkovni ključ plus \"{suffix}\") – en zapis tiho prepiše drugega.",
        // [Auto-translated] "The data key \"{dataName}\" is also the totals key of \"{base}\" (its data key plus \"{suffix}\") - one write silently overwrites the other."
        totalKeyCollision: "Podatkovni ključ \"{dataName}\" je tudi skupni ključ za \"{base}\" (njegov podatkovni ključ plus \"{suffix}\") – en zapis tiho prepiše drugega.",
        // [Auto-translated] "The {trigger} trigger sets the variable \"{name}\", which is also the data key of question \"{questionName}\" - the variable answers {{name}} from then on, not the question."
        variableShadowsQuestion: "Sprožilec {trigger} nastavi spremenljivko \"{name}\", ki je tudi podatkovni ključ vprašanja \"{questionName}\" – od takrat naprej spremenljivka odgovori {{name}}, ne pa vprašanje."
      },
      "name/reserved": {
        // [Auto-translated] "The name \"{name}\" is reserved - a member of Object.prototype."
        questionName: "Ime \"{name}\" je rezervirano – član Object.prototype.",
        // [Auto-translated] "The valueName \"{valueName}\" of \"{name}\" is reserved - a member of Object.prototype."
        valueName: "valueName \"{valueName}\" v \"{name}\" je rezerviran – član Object.prototype.",
        // [Auto-translated] "The column \"{name}\" of \"{matrixName}\" is reserved - a member of Object.prototype."
        columnName: "Stolpec \"{name}\" v \"{matrixName}\" je rezerviran – član Object.prototype.",
        // [Auto-translated] "The item \"{name}\" of \"{questionName}\" is reserved - a member of Object.prototype."
        itemName: "Element \"{name}\" v \"{questionName}\" je rezerviran – član Object.prototype.",
        // [Auto-translated] "The row \"{rowValue}\" of \"{name}\" is reserved - a member of Object.prototype."
        rowValue: "Vrstica \"{rowValue}\" v \"{name}\" je rezervirana – član Object.prototype.",
        // [Auto-translated] "The calculated value \"{name}\" is reserved - a member of Object.prototype."
        calculatedValueName: "Izračunana vrednost \"{name}\" je rezervirana – član Object.prototype."
      },
      "element/unknown-type": {
        // [Auto-translated] "\"{name}\" has an unknown type \"{type}\"."
        unknownType: "\"{name}\" ima neznan tip \"{type}\".",
        // [Auto-translated] "\"{name}\" has no type - an element without a type is dropped."
        missingType: "\"{name}\" nima tipa – element brez tipa je izpuščen."
      },
      "property/unknown": {
        // [Auto-translated] "\"{key}\" is not a property of {ownerText} ({className})."
        unknownProperty: "\"{key}\" ni lastnost {ownerText} ({className})."
      },
      "property/dead": {
        // [Auto-translated] "\"{key}\" of {ownerText} is not serializable - it takes effect on load, and is dropped from the JSON whenever the survey is saved again."
        notSerializable: "\"{key}\" v {ownerText} ni serializiran – začne delovati ob nalaganju in se odstrani iz JSON-a vsakič, ko se anketa ponovno shrani.",
        // [Auto-translated] "\"{key}\" and \"{aliasKey}\" of {ownerText} are two names of one property - the run time applies them in the order the JSON writes them, so \"{winner}\" wins."
        aliasDuplicate: "\"{key}\" in \"{aliasKey}\" iz {ownerText} sta dve imeni ene lastnosti – čas izvajanja ju uporabi v vrstnem redu, v katerem ju JSON zapiše, zato zmaga \"{winner}\".",
        // [Auto-translated] "\"{key}\" is set on \"{name}\", but inputType \"{inputType}\" has no bounds - the run time ignores it."
        inertMinMax: "\"{key}\" je nastavljen na \"{name}\", vendar inputType \"{inputType}\" nima meja – čas izvajanja ga ignorira."
      },
      "property/invalid-value": {
        // [Auto-translated] "The {key} of {ownerText} is {valueText} - not one of the allowed values ({allowedText})."
        notInChoices: "{key} v {ownerText} je {valueText} - ni ena od dovoljenih vrednosti ({allowedText}).",
        // [Auto-translated] "The {key} of {ownerText} is {value}, outside its allowed range {rangeText}."
        outOfRange: "{key} v {ownerText} je {value}, zunaj dovoljenega območja {rangeText}.",
        // [Auto-translated] "The valueName \"{valueName}\" of \"{name}\" contains a \".\" - expressions read {{valueName}} as a path into \"{rootKey}\", so the data key itself can never be addressed."
        valueNameDotted: "Izrazi valueName \"{valueName}\" ali \"{name}\" vsebujejo izraz \".\" - berejo {{valueName}} kot pot v \"{rootKey}\", zato podatkovni ključ sam nikoli ni mogoče nasloviti."
      },
      "property/required": {
        // [Auto-translated] "{ownerText} has no \"{key}\" - the property is required for a {className}."
        missing: "{ownerText} nima \"{key}\" – lastnost je potrebna za {className}.",
        // [Auto-translated] "The name of the {className} is {valueText}, not a string - the survey cannot load it."
        notAString: "Ime {className} je {valueText}, ne niz – anketa ga ne more naložiti."
      },
      "property/not-an-array": {
        // [Auto-translated] "The \"{key}\" of {ownerText} is not an array - the property holds a list, and the run time wraps the value into a one-item array."
        notAnArray: "\"{key}\" v {ownerText} ni polje – lastnost vsebuje seznam, in čas izvajanja zavije vrednost v polje z enim elementom."
      },
      "variable/collision": {
        // [Auto-translated] "The variable definition declares \"{variable}\", which is also the data key of question \"{name}\" - setting the variable deletes the answer stored under that key, and {{name}} answers the host value from then on."
        questionShadowed: "Definicija spremenljivke deklarira \"{variable}\", ki je tudi podatkovni ključ vprašanja \"{name}\" – nastavitev spremenljivke izbriše odgovor, shranjen pod tem ključem, in {{name}} od takrat naprej odgovarja na vrednost gostitelja.",
        // [Auto-translated] "The variable definition declares \"{variable}\", which is also the name of calculated value \"{name}\" - both write the same slot, and whichever runs last wins."
        calculatedValueShadowed: "Definicija spremenljivke deklarira \"{variable}\", kar je tudi ime izračunane vrednosti \"{name}\" – obe zapišeta isto režo, in zmaga tisti, ki teče zadnji."
      },
      "variable/preset": {
        // [Auto-translated] "variablePresets.definition is not a survey JSON object, so no variable is declared and no preset value can be checked."
        definitionNotAnObject: "variablePresets.definition ni objekt survey JSON, zato ni deklarirana nobena spremenljivka in ni mogoče preveriti nobene vrednosti prednastavitev.",
        // [Auto-translated] "variablePresets.presets is not an array, so no preset is declared."
        presetsNotAnArray: "variablePresets.presets ni polje, zato prednastavitev ni deklarirana.",
        // [Auto-translated] "Preset #{index} is not an object."
        presetNotAnObject: "Prednastavitev #{index} ni objekt.",
        // [Auto-translated] "Preset #{index} has no name, so nothing can reference it."
        presetNameMissing: "Prednastavitev #{index} nima imena, zato se nanj nič ne more sklicovati.",
        // [Auto-translated] "Preset \"{preset}\" carries no variables object, so it sets nothing."
        presetVariablesNotAnObject: "Prednastavitev \"{preset}\" ne vsebuje objekta brez spremenljivk, zato ne nastavi ničesar.",
        // [Auto-translated] "Preset \"{preset}\" is declared twice - a lookup by that name answers with the first one."
        duplicateName: "Prednastavitev \"{preset}\" se deklarira dvakrat – iskanje s tem imenom odgovori s prvim.",
        // [Auto-translated] "Preset \"{preset}\" sets \"{variable}\", which the variable definition does not declare."
        unknownVariable: "Prednastavitev \"{preset}\" določa \"{variable}\", ki je definicija spremenljivke ne deklarira.",
        // [Auto-translated] "Preset \"{preset}\" sets \"{variable}\" to a value the variable definition rejects: {errors}"
        invalidValue: "Prednastavitev \"{preset}\" nastavi \"{variable}\" na vrednost, ki jo definicija spremenljivke zavrne: {errors}"
      },
      "expression/unknown-function": {
        // [Auto-translated] "The function \"{functionName}\" is not registered."
        notRegistered: "Funkcija \"{functionName}\" ni registrirana."
      },
      "cycle/calculated-value": {
        // [Auto-translated] "The calculated value \"{names}\" references itself in its own expression."
        self: "Izračunana vrednost »{names}« se nanaša sama nase v svojem izrazu.",
        // [Auto-translated] "Calculated values {names} depend on each other."
        loop: "Izračunane vrednosti {imena} so medsebojno odvisne."
      },
      "cycle/trigger": {
        // [Auto-translated] "The trigger reacts to the value it sets itself (\"{setToName}\")."
        self: "Sprožilec se odzove na vrednost, ki jo sam nastavi (\"{setToName}\").",
        // [Auto-translated] "Triggers form a loop through the values they set: {setRoots}."
        loop: "Sprožilci tvorijo zanko preko nastavitev, ki jih nastavijo: {setRoots}."
      },
      "cycle/value-write": {
        // [Auto-translated] "The {label} computes the value it writes from that value itself - each run starts from the previous result, so the value depends on how many times it runs."
        self: "{label} izračuna vrednost, ki jo zapiše iz te vrednosti – vsak zagon se začne s prejšnjim rezultatom, zato vrednost temelji na tem, kolikokrat se zažene.",
        // [Auto-translated] "The {label} only copies the value it writes, so it never sets a value."
        copiesItself: "{label} kopira samo zapisano vrednost, zato nikoli ne nastavi vrednosti.",
        // [Auto-translated] "Values are written in a loop: {chain}. Each write reruns the expressions that read it, so the final values depend on the order the questions are answered in."
        loop: "Vrednosti se zapisujejo v zanki: {chain}. Vsak zapis ponovi izraze, ki ga preberejo, zato končne vrednosti temeljijo na vrstnem redu odgovorov na vprašanja."
      },
      "expression/unknown-choice": {
        // [Auto-translated] "The condition compares \"{name}\" to {values} - not among its choices. Available: {available}."
        notAmongChoices: "Pogoj primerja \"{name}\" z {values} – ni med njegovimi možnostmi. Na voljo: {available}.",
        // [Auto-translated] "The condition compares \"{name}\" to {values} - no choice value contains it. Available: {available}."
        noChoiceContains: "Pogoj primerja \"{name}\" z {values} – nobena izbirna vrednost ga ne vsebuje. Na voljo: {available}."
      },
      "expression/type-mismatch": {
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" ({questionType}) has no value to compare."
        "no-value": "Pogoj uporabi \"{operator}\" na \"{name}\": \"{recordName}\" ({questionType}) nima vrednosti za primerjavo.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" holds {valueShapeText} - ordering and arithmetic operators do not apply to it."
        "non-scalar": "Pogoj uporablja \"{operator}\" na \"{name}\": \"{recordName}\" drži {valueShapeText} – urejanje in aritmetični operatorji nanj ne veljajo.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is a boolean question - ordering operators do not apply to it."
        "boolean-ordering": "Pogoj uporablja \"{operator}\" na \"{name}\": \"{recordName}\" je booleovo vprašanje – operatorji urejanja zanj ne veljajo.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is a text question - its value is a string, so numeric comparison relies on implicit conversion."
        "text-ordering": "Pogoj uporablja \"{operator}\" na \"{name}\": \"{recordName}\" je besedilno vprašanje – njegova vrednost je niz, zato se numerična primerjava zanaša na implicitno pretvorbo.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" holds a date string - comparing it to the number {constValue} cannot hold."
        "date-vs-number": "Pogoj uporablja \"{operator}\" na \"{name}\": \"{recordName}\" vsebuje niz datumov – primerjamo ga s številko, ki je {constValue} ne more držati.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is numeric - comparing it to the string \"{constValue}\" cannot hold."
        "number-vs-string": "Pogoj uporablja \"{operator}\" na \"{name}\": \"{recordName}\" je numeričen – primerjava z nizom \"{constValue}\" ne more veljati.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" holds an array of selected values, so \"=\" compares the whole array."
        "array-vs-scalar": "Pogoj uporablja \"{operator}\" na \"{name}\": \"{recordName}\" vsebuje polje izbranih vrednosti, zato \"=\" primerja celotno polje.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is a boolean question - comparing it to {constValue} cannot hold."
        "boolean-vs-const": "Pogoj uporablja \"{operator}\" na \"{name}\": \"{recordName}\" je boolovsko vprašanje – primerjava z {constValue} ne more veljati."
      },
      "expression/contradiction": {
        // [Auto-translated] "The {prop} \"{expression}\" is always false, so \"{name}\" is never shown."
        alwaysFalse: "{prop} \"{expression}\" je vedno lažen, zato \"{name}\" nikoli ni prikazan.",
        // [Auto-translated] "The {prop} \"{expression}\" never holds, because {facts}."
        alwaysFalseViaConstants: "{prop} \"{expression}\" nikoli ne drži, ker {facts}.",
        // [Auto-translated] "The {prop} \"{expression}\" never holds - no allowed value satisfies it: {facts}."
        outOfRange: "{prop} \"{expression}\" nikoli ne velja – nobena dovoljena vrednost ga ne zadovolji: {facts}.",
        // [Auto-translated] "The {prop} \"{expression}\" contradicts itself: {facts}."
        unsatisfiable: "{prop} \"{expression}\" si nasprotuje: {facts}."
      },
      "expression/meaningless-condition": {
        // [Auto-translated] "The {prop} \"{expression}\" is always true, so it decides nothing."
        alwaysTrue: "{prop} \"{expression}\" je vedno resničen, zato ne odloča ničesar.",
        // [Auto-translated] "The {prop} \"{expression}\" is arithmetic, not a comparison, so it never gives a yes or no."
        notABoolean: "{prop} \"{izraz}\" je aritmetika, ne primerjava, zato nikoli ne da da da ali ne.",
        // [Auto-translated] "Part of the {prop} \"{expression}\" has a result that is known upfront."
        meaninglessFragment: "Del {prop} \"{expression}\" ima rezultat, ki je vnaprej znan.",
        // [Auto-translated] "The {prop} \"{expression}\" always holds, because {facts} - it decides nothing."
        alwaysTrueViaConstants: "{prop} \"{expression}\" vedno velja, ker {facts} - ne odloča ničesar."
      },
      "expression/no-reference": {
        // [Auto-translated] "The {prop} \"{expression}\" does not read any question or variable."
        noReference: "{prop} \"{expression}\" ne bere nobenega vprašanja ali spremenljivke."
      },
      "value/not-a-choice": {
        // [Auto-translated] "The default value of \"{name}\" is {valuesText}, which it can never hold. Allowed: {availableText}."
        defaultValue: "Privzeta vrednost \"{name}\" je {valuesText}, ki je nikoli ne more hraniti. Dovoljeno: {availableText}.",
        // [Auto-translated] "The correct answer of \"{name}\" is {valuesText}, which it can never hold. Allowed: {availableText}."
        correctAnswer: "Pravilen odgovor na \"{name}\" je {valuesText}, ki ga nikoli ne more zadržati. Dovoljeno: {availableText}.",
        // [Auto-translated] "The trigger sets \"{name}\" to {valuesText}, which it can never hold. Allowed: {availableText}."
        triggerSetValue: "Sprožilec nastavi \"{name}\" na {valuesText}, ki ga nikoli ne more zadržati. Dovoljeno: {availableText}.",
        // [Auto-translated] "The default row value sets \"{name}\" to {valuesText}, which it can never hold. Allowed: {availableText}."
        defaultRowValue: "Privzeta vrednost vrstice nastavi \"{name}\" na {valuesText}, ki je nikoli ne more hraniti. Dovoljeno: {availableText}.",
        // [Auto-translated] "The default panel value sets \"{name}\" to {valuesText}, which it can never hold. Allowed: {availableText}."
        defaultPanelValue: "Privzeta vrednost panela nastavi \"{name}\" na {valuesText}, ki ga nikoli ne more hraniti. Dovoljeno: {availableText}.",
        // [Auto-translated] "The {prop} of \"{name}\" names \"{key}\" - no such row. Available: {availableText}."
        unknownRowKey: "{prop} v \"{name}\" imenuje \"{key}\" – takšne vrstice ni. Na voljo: {availableText}.",
        // [Auto-translated] "The {prop} of \"{name}\" names \"{key}\" - no such column. Available: {availableText}."
        unknownColumnKey: "{prop} v \"{name}\" imenuje \"{key}\" – takšnega stolpca ni. Na voljo: {availableText}.",
        // [Auto-translated] "The {prop} of \"{name}\" names \"{key}\" - no such template question. Available: {availableText}."
        unknownQuestionKey: "{prop} v \"{name}\" imenuje \"{key}\" – takšnega predlognega vprašanja ni. Na voljo: {availableText}.",
        // [Auto-translated] "The copyvalue trigger copies \"{fromName}\" into \"{setToName}\", but \"{fromName}\" holds {sourceShapeText} and \"{setToName}\" holds {targetShapeText}."
        copyValueShape: "Sprožilec copyvalue kopira \"{fromName}\" v \"{setToName}\", medtem ko \"{fromName}\" vsebuje {sourceShapeText}, \"{setToName}\" pa {targetShapeText}.",
        // [Auto-translated] "The copyvalue trigger copies \"{fromName}\" into \"{setToName}\", but no value of \"{fromName}\" is among the values \"{setToName}\" can hold. Allowed: {availableText}."
        copyValueNoOverlap: "Sprožilec copyvalue kopira \"{fromName}\" v \"{setToName}\", vendar nobena vrednost \"{fromName}\" ni med vrednostmi, ki jih lahko vsebuje \"{setToName}\". Dovoljeno: {availableText}."
      },
      "choices/dead-source": {
        // [Auto-translated] "\"{name}\" copies its choices from \"{source}\", but no question with that name exists."
        missing: "\"{name}\" kopira svoje izbire iz \"{source}\", vendar glede tega imena ni dvoma.",
        // [Auto-translated] "\"{name}\" copies its choices from itself."
        self: "\"{name}\" kopira svoje izbire iz samega sebe.",
        // [Auto-translated] "\"{name}\" copies its choices from \"{source}\" ({sourceType}), which provides neither choices nor an array of values."
        "not-a-source": "\"{name}\" kopira svoje izbire iz \"{source}\" ({sourceType}), ki ne ponuja ne izbir ne polje vrednosti.",
        // [Auto-translated] "\"{name}\" reads {prop} \"{field}\" from \"{source}\", but {sourceType} \"{source}\" has no such {fieldNoun}."
        "missing-field": "\"{name}\" bere {prop} \"{field}\" iz \"{source}\", vendar {sourceType} \"{source}\" nima takšnega {fieldNoun}."
      },
      "choices/duplicate": {
        // [Auto-translated] "Another item of the {prop} of \"{name}\" already has the value {valueText} - the run time keeps both items."
        duplicateValue: "Drug element {prop} \"{name}\" že ima vrednost {valueText} – čas izvajanja ohranja oba elementa.",
        // [Auto-translated] "The choices of \"{name}\" contain {valueText} while {toggleProp} is on - it collides with the built-in {specialItemText} item."
        specialItemCollision: "Izbire \"{name}\" vsebujejo {valueText}, medtem ko je {toggleProp} vklopljen – to trči z vgrajenim elementom {specialItemText}."
      },
      "trigger/unknown-target": {
        // [Auto-translated] "The {trigger} trigger targets page \"{name}\", which does not exist."
        pageNotFound: "Sprožilec {trigger} cilja stran \"{name}\", ki ne obstaja.",
        // [Auto-translated] "The {trigger} trigger targets \"{name}\", but {containerType} \"{root}\" has no {segmentNoun} \"{segment}\"."
        segmentNotFound: "Sprožilec {trigger} cilja na \"{name}\", vendar {containerType} \"{root}\" nima {segmentNoun} \"{segment}\".",
        // [Auto-translated] "The {trigger} trigger {verb} \"{name}\", but no {kindText} with that name exists."
        rootNotFound: "Sprožilec {trigger} {verb} \"{name}\", vendar {kindText} s tem imenom ne obstaja."
      },
      "trigger/unknown-type": {
        // [Auto-translated] "The trigger type \"{type}\" is not known."
        unknownType: "Tip sprožilca \"{type}\" ni znan.",
        // [Auto-translated] "The trigger has no type."
        noType: "Sprožilec nima tipa."
      },
      "validator/unknown-type": {
        // [Auto-translated] "The validator type \"{type}\" of \"{name}\" is not known."
        unknownType: "Tip validatorja \"{type}\" v \"{name}\" ni znan.",
        // [Auto-translated] "A validator of \"{name}\" has no type."
        noType: "Validator \"{name}\" nima tipa."
      },
      "validator/dead": {
        // [Auto-translated] "The {validatorType} validator of \"{name}\" {effectText}: {causeText} ({questionType})."
        wrongValueShape: "Validator {validatorType} za \"{name}\" {effectText}: {causeText} ({questionType}).",
        // [Auto-translated] "The {validatorType} validator of \"{name}\" requires at least {min} and at most {max} - no answer satisfies it."
        minAboveMax: "Validator {validatorType} za \"{name}\" zahteva vsaj {min} in največ {max} – noben odgovor ga ne zadovolji.",
        // [Auto-translated] "The answercount validator of \"{name}\" requires at least {minCount} answers, above the {selectable} choices that can be selected together."
        minCountAboveChoices: "Validator števila odgovorov za \"{name}\" zahteva vsaj {minCount} odgovorov, nad {selectable} možnostmi, ki jih je mogoče izbrati skupaj.",
        // [Auto-translated] "The regex validator of \"{name}\" has a pattern the engine rejects: {error}."
        invalidRegex: "Regex validator za \"{name}\" ima vzorec, ki ga pogon zavrne: {error}.",
        // [Auto-translated] "The expression validator of \"{name}\" has no expression, so it always passes."
        emptyExpression: "Izraz validator \"{name}\" nima izraza, zato vedno preide."
      },
      "element/count-contradiction": {
        // [Auto-translated] "The {minProp} of \"{name}\" is {min}, above its {maxProp} of {max} - the run time silently adjusts one of them."
        minAboveMax: "{minProp} za \"{name}\" je {min}, nad njegovim {maxProp} {max} – čas izvajanja tiho prilagodi enega izmed njih.",
        // [Auto-translated] "The {countProp} of \"{name}\" is {count}, {direction} its {boundProp} of {bound} - the run time clamps it."
        countOutOfBounds: "{countProp} za \"{name}\" je {count}, {direction} njegov {boundProp} od {bound} – čas izvajanja ga prikliče.",
        // [Auto-translated] "The {stepProp} of \"{name}\" is {step}, but the range it steps through ({minProp}..{maxProp}) spans only {range} - the run time clamps it."
        stepAboveRange: "{stepProp} v \"{name}\" je {step}, vendar razpon, skozi katerega se premika ({minProp}.. {maxProp}) zajema samo {range} - čas izvajanja ga stisne.",
        // [Auto-translated] "The minSelectedChoices of \"{name}\" is {min}, above the {selectable} choices that can be selected together - the question can never be answered."
        minAboveChoicesCount: "minSelectedChoices za \"{name}\" je {min}, nad {selectable} možnostmi, ki jih je mogoče izbrati skupaj – vprašanje nikoli ni mogoče odgovoriti."
      },
      "element/never-visible": {
        // [Auto-translated] "\"{name}\" can never become visible: its visibleIf reads {reads}, which {deadClause}, so the condition never holds."
        dependsOnDeadValue: "\"{name}\" nikoli ne more postati viden: je vidnoČe bere {bere}, kar {deadClause}, zato pogoj nikoli ne velja."
      },
      "mask/mismatch": {
        // [Auto-translated] "The maskType \"{maskType}\" of \"{name}\" is not a known mask - the run time falls back to no mask at all."
        unknownMaskType: "MaskType \"{maskType}\" v \"{name}\" ni znana maska – čas izvajanja se vrne na popolno odsotnost maske.",
        // [Auto-translated] "The maskSettings of \"{name}\" set \"{key}\", which is not a property of the \"{maskType}\" mask - the run time drops it silently."
        unknownSettingsKey: "MaskSettings za \"{name}\" nastavi \"{key}\", kar ni lastnost maske \"{maskType}\" – čas izvajanja jo tiho odstrani.",
        // [Auto-translated] "The maskSettings of \"{name}\" are set without a maskType - the run time keeps only \"saveMaskedValue\" and drops the rest."
        settingsWithoutMask: "Nastavitve maske za \"{name}\" so nastavljene brez maskType – čas izvajanja ohranja samo \"saveMaskedValue\" in ostalo izpusti.",
        // [Auto-translated] "The {maskType} mask of \"{name}\" applies to no input: inputType \"{inputType}\" is masked only for text and tel."
        maskInertForInputType: "Maska {maskType} za \"{name}\" velja za noben vhod: inputType \"{inputType}\" je maskiran le za besedilo in tel.",
        // [Auto-translated] "The datetime mask of \"{name}\" sets min/max without a pattern - the bounds apply to the pattern's date parts, so without one they do nothing."
        minMaxWithoutPattern: "Maska datuma \"{name}\" nastavi min/max brez vzorca – omejitve veljajo za datumske dele vzorca, zato brez nje ne naredijo ničesar.",
        // [Auto-translated] "The {maskType} mask of \"{name}\" allows at least {min} and at most {max} - no value satisfies it."
        minAboveMax: "Maska {maskType} z imenom \"{name}\" dovoljuje vsaj {min} in največ {max} – nobena vrednost ne zadovolji te vrednosti."
      },
      "page/empty": {
        // [Auto-translated] "The dynamic panel \"{name}\" has an empty template - its panels have nothing to render."
        emptyTemplate: "Dinamična plošča \"{name}\" ima prazno predlogo – njene plošče nimajo ničesar za upodabljanje.",
        // [Auto-translated] "The {kindText} \"{name}\" has no elements."
        noElements: "{kindText} \"{name}\" nima elementov.",
        // [Auto-translated] "The {kindText} \"{name}\" has no elements that can ever render - every element is hidden, guarded by a condition that never holds, or empty."
        noRenderableElements: "{kindText} \"{name}\" nima elementov, ki bi se lahko upodobili – vsak element je skrit, varovan s pogojem, ki nikoli ne velja, ali prazen.",
        // [Auto-translated] "The detail elements of \"{name}\" are never shown: its detailPanelMode is \"none\", which is the default."
        detailElementsHidden: "Podrobni elementi \"{name}\" niso nikoli prikazani: njegov detailPanelMode je \"none\", kar je privzeta nastavitev."
      }
    },
    // Clauses appended to a base message, in this order
    suffixes: {
      // [Auto-translated] "Position: {0}."
      atPosition: "Položaj: {0}.", // {0} character offset
      // [Auto-translated] "It was built from the legacy name, operator and value properties of the trigger."
      fromLegacyTrigger: "Zgrajen je bil iz dediščinskega imena, operatorja in lastnosti vrednosti sprožilca.",
      // [Auto-translated] "Inside: {0}."
      inScope: "Notri: {0}.", // {0} name of the namespace
      // [Auto-translated] "Did you mean \"{0}\"?"
      didYouMean: "Si mislil \"{0}\"?",
      // [Auto-translated] "If it is a custom component, pass its definition to the linter to enable full analysis."
      customComponentHint: "Če gre za prilagojeno komponento, posredujete njeno definicijo linterju, da omogočite popolno analizo.",
      // [Auto-translated] "Register the function before linting, or list it in the linter options."
      registerFunctionHint: "Funkcijo registrirajte pred lintingom ali jo napišite v nastavitvah linterja.",
      // [Auto-translated] "A misspelled type is silently dropped at run time, and a custom trigger is not covered by the target and cycle checks."
      triggerTypeDroppedHint: "Napačno črkovana vrsta se tiho izpusti med izvajanjem, prilagojen sprožilec pa ni zajet s preverjanji cilja in cikla.",
      // [Auto-translated] "If it is a variable set at run time, list it in the linter options."
      knownVariablesHint: "Če je spremenljivka, nastavljena v času izvajanja, jo navedite v nastavitvah linterja.",
      // [Auto-translated] "The loop may be unreachable if the trigger conditions never hold together - verify the expressions."
      loopMayBeUnreachable: "Zanka je lahko nedosegljiva, če se sprožilni pogoji nikoli ne ujemajo – preverite izraze.",
      // [Auto-translated] "A defaultValueExpression applies only until its question is answered."
      defaultValueExpressionNote: "DefaultValueExpression velja le, dokler ni odgovorjeno na njegovo vprašanje.",
      // [Auto-translated] "In expression: {0}"
      inExpression: "V izrazu: {0}", // {0} the expression the defect was found in
      // [Auto-translated] "Referenced in bindings."
      inBindings: "Omenjeno v vezavih.",
      // [Auto-translated] "Referenced in the choicesByUrl {0}."
      inChoicesByUrl: "Omenjeno v choicesByUrl {0}.", // {0} the url or the path property
      // [Auto-translated] "Referenced in the \"{0}\" text."
      inText: "Omenjeno v besedilu \"{0}\".", // {0} the localizable property the text belongs to
      // [Auto-translated] "{0}() reads that name from every entry of {1} \"{2}\"."
      functionArgInContainer: "{0} () to ime prebere iz vsakega vnosa {1} \"{2}\".",
      // [Auto-translated] "The {0}() argument names no question, panel or page."
      functionArgStandalone: "Argument {0}() ne navaja vprašanja, panela ali strani.",
      // [Auto-translated] "The deserializer drops a key it does not know."
      deserializerDropsKey: "Deserializator spusti ključ, ki ga ne pozna.",
      // [Auto-translated] "The deserializer drops a validator it cannot resolve, so nothing validates."
      validatorDroppedHint: "Deserializator izpusti validator, ki ga ne more rešiti, zato se nič ne potrdi.",
      // [Auto-translated] "The inputType is \"{0}\"."
      validatorInputType: "Vhodni tip je \"{0}\".",
      // [Auto-translated] "It is the data key of \"{0}\"."
      dataKeyOwner: "To je podatkovni ključ za \"{0}\"." // {0} the element that answers under it
    },
    // The facts a contradiction rests on. {ref} is a reference as an expression writes it,
    facts: {
      // [Auto-translated] ", "
      separator: ",",
      // [Auto-translated] " and "
      and: "in",
      // [Auto-translated] "{ref} is always {value}"
      constant: "{ref} je vedno {vrednost}",
      // [Auto-translated] "{ref} is {bounds}"
      range: "{ref} je {meje}",
      // [Auto-translated] "at least {0}"
      atLeast: "Vsaj {0}",
      // [Auto-translated] "at most {0}"
      atMost: "največ {0}",
      conflict: {
        // [Auto-translated] "{ref} cannot be both {values}"
        equalValues: "{ref} ne more biti obe {vrednosti}",
        // [Auto-translated] "{ref} cannot be {value} and not be it"
        equalAndNotEqual: "{ref} ne more biti {value} in ne biti to",
        // [Auto-translated] "{ref} cannot be empty and be {value}"
        emptyAndValue: "{ref} ne more biti prazen in {vrednost}",
        // [Auto-translated] "{ref} cannot be empty and not empty"
        emptyAndNotEmpty: "{ref} ne more biti prazno in ne prazno",
        // [Auto-translated] "{ref} cannot be above {min} and below {max}"
        impossibleBounds: "{ref} ne more biti nad {min} in pod {max}",
        // [Auto-translated] "{ref} is asked to be one of no value at all"
        emptySet: "{ref} je zahtevan, da je ena brez vrednosti"
      }
    },
    // Scope hints of reference/unknown. {0} is the expression variable the hint is about.
    hints: {
      // [Auto-translated] "\"{0}.\" references are only available inside a matrix cell or a matrix detail panel."
      rowScopePrefix: "\"{0}.\" reference so na voljo le znotraj matrične celice ali matrične plošče s podrobnostmi.",
      // [Auto-translated] "\"{0}\" is only available inside a matrix cell or a matrix detail panel."
      rowScopeStandalone: "\"{0}\" je na voljo le znotraj matrične celice ali matrične podrobnosti plošče.",
      // [Auto-translated] "\"{0}.\" references are only available inside a dynamic panel or a panel container."
      panelScopePrefix: "\"{0}.\" reference so na voljo le znotraj dinamične plošče ali panelnega vsebnika.",
      // [Auto-translated] "\"{0}.\" references are only available inside a dynamic panel."
      panelSiblingPrefix: "\"{0}.\" reference so na voljo le znotraj dinamične plošče.",
      // [Auto-translated] "\"{0}\" is only available inside a dynamic panel."
      panelStandalone: "\"{0}\" je na voljo le znotraj dinamične plošče.",
      // [Auto-translated] "\"{0}\" is only available inside choice, row and column conditions."
      itemScope: "\"{0}\" je na voljo le znotraj pogojev izbire, vrstic in stolpcev.",
      // [Auto-translated] "\"{0}.\" references are only available inside a composite question."
      compositeScopePrefix: "\"{0}.\" so na voljo le znotraj sestavljenega vprašanja.",
      // [Auto-translated] "\"{0}\" is not available inside an inArray filter, which runs against the item and then the survey."
      inArrayFilterScope: "\"{0}\" ni na voljo znotraj inArray filtra, ki teče proti elementu in nato anketi.",
      // [Auto-translated] "\"{0}\" is a column of this matrix - reference it with the row prefix."
      matrixColumn: "\"{0}\" je stolpec te matrike – referenco uporabite s predpono vrstice.",
      // [Auto-translated] "\"{0}\" is a question of this dynamic panel - reference it with the panel prefix."
      panelQuestion: "\"{0}\" je vprašanje tega dinamičnega panela – navezujte ga s predpono panel."
    },
    // Prose the linter reports as a "suggestion" instead of an identifier
    suggestions: {
      // [Auto-translated] "Set inputType: \"number\" on \"{0}\" if it collects numbers."
      setNumberInputType: "Nastavi inputType: \"number\" na \"{0}\", če zbira številke.",
      // [Auto-translated] "Use \"contains\" or \"anyof\" for multi-select values."
      useContainsOrAnyof: "Za večkratne izbirne vrednosti uporabite \"vsebuje\" ali \"anyof\"."
    },
    // Terms the linter splices into a message as a raw code identifier
    terms: {
      containerKind: {
        // [Auto-translated] "page"
        page: "Page",
        // [Auto-translated] "panel"
        panel: "Panel"
      },
      // which of the three name properties shadows a built-in variable
      nameKind: {
        // [Auto-translated] "name"
        name: "Ime",
        // [Auto-translated] "valueName"
        valueName: "valueName",
        // [Auto-translated] "name"
        calculatedValue: "Ime"
      },
      // the owner of a shadowed name, when the finding carries no element type
      nameOwner: {
        // [Auto-translated] "calculated value"
        calculatedValue: "izračunana vrednost",
        // [Auto-translated] "element"
        default: "element"
      },
      // the owner of a property, when the JSON gives it no name of its own
      owner: {
        // [Auto-translated] "the survey"
        survey: "Raziskava",
        // [Auto-translated] "the {0}"
        className: "{0}"
      },
      specialItem: {
        // [Auto-translated] "Other"
        other: "Drugo",
        // [Auto-translated] "None"
        none: "Nobenega",
        // [Auto-translated] "Refuse to answer"
        refuse: "Zavrni odgovor",
        // [Auto-translated] "Don't know"
        dontknow: "Ne vem"
      },
      deadValidatorEffect: {
        // [Auto-translated] "never fires"
        neverFires: "nikoli ne strelja",
        // [Auto-translated] "rejects every answer"
        rejectsEveryAnswer: "zavrne vsak odgovor",
        // [Auto-translated] "cannot validate"
        default: "ne more validirati"
      },
      // what the answer's shape does to the validator
      deadValidatorCause: {
        // [Auto-translated] "the question holds no answer to validate"
        noAnswer: "Vprašanje ne vsebuje odgovora za potrditev",
        // [Auto-translated] "a length is read off a text value, and this answer has none"
        textLength: "Dolžina se prebere iz besedilne vrednosti, ta odgovor pa nima nobene",
        // [Auto-translated] "the answer is not a number and never can be"
        notANumber: "Odgovor ni številka in nikoli ne more biti",
        // [Auto-translated] "a number never matches an e-mail address"
        numberVsEmail: "Številka nikoli ne ustreza e-poštnemu naslovu",
        // [Auto-translated] "the answer is not a list of values"
        notAList: "Odgovor ni seznam vrednosti",
        // [Auto-translated] "the answer is not a value it can check"
        default: "Odgovor ni vrednost, ki jo lahko preveri"
      },
      valueShape: {
        // [Auto-translated] "an array"
        array: "polje",
        // [Auto-translated] "an object"
        object: "predmet"
      },
      dropdownRowSharer: {
        // [Auto-translated] "a row of matrix"
        matrix: "Vrstica matrike",
        // [Auto-translated] "an item of multipletext"
        multipletext: "Element večbesedila",
        // [Auto-translated] "a row or item of a question"
        default: "vrstica ali vprašanje"
      },
      sharedValueShape: {
        // [Auto-translated] "an array of objects"
        records: "niz objektov",
        // [Auto-translated] "an object"
        object: "predmet",
        // [Auto-translated] "a plain value"
        plain: "Navadna vrednost",
        // [Auto-translated] "a value"
        default: "vrednost"
      },
      // the shapes the two ends of a copyvalue trigger hold
      copyShape: {
        // [Auto-translated] "an array of selected values"
        array: "polje izbranih vrednosti",
        // [Auto-translated] "a single value"
        scalar: "ena sama vrednost",
        // [Auto-translated] "a value"
        default: "vrednost"
      },
      // whether a row/panel count falls below its minimum or above its maximum
      countDirection: {
        // [Auto-translated] "below"
        below: "spodaj",
        // [Auto-translated] "above"
        above: "zgoraj"
      },
      // the verb of element/never-visible, by the number of questions the condition reads
      deadValueClause: {
        // [Auto-translated] "is never visible and never receives a value"
        one: "nikoli ni viden in nikoli ne prejme vrednosti",
        // [Auto-translated] "are never visible and never receive a value"
        many: "nikoli niso vidne in nikoli ne prejmejo vrednosti"
      },
      targetKind: {
        // [Auto-translated] "question"
        question: "Vprašanje",
        // [Auto-translated] "question or variable"
        questionvalue: "Vprašanje ali spremenljivka",
        // [Auto-translated] "page"
        page: "Page"
      },
      triggerVerb: {
        // [Auto-translated] "reads"
        fromName: "bere",
        // [Auto-translated] "navigates to"
        gotoName: "usmerja se v",
        // [Auto-translated] "sets"
        default: "Kompleti"
      },
      // no "operator" table on purpose: an operator stays the identifier the JSON spells,
      sourceField: {
        // [Auto-translated] "template question"
        paneldynamic: "Vprašanje predloge",
        // [Auto-translated] "column"
        default: "Stolpec"
      },
      // the noun for the container level an unknown trigger-target segment belongs to
      segmentNoun: {
        // [Auto-translated] "template question"
        paneldynamic: "Vprašanje predloge",
        // [Auto-translated] "column"
        matrixdynamic: "Stolpec",
        // [Auto-translated] "item"
        multipletext: "Predmet",
        // [Auto-translated] "row"
        matrix: "Vrstica",
        // [Auto-translated] "row"
        matrixdropdownRow: "Vrstica",
        // [Auto-translated] "column"
        matrixdropdownColumn: "Stolpec",
        // [Auto-translated] "field"
        default: "Polje"
      }
    }
  },
  // Localized default JSON for new questions (see settings.toolbox.defaultJSON)
  defaultJson: {
    choices: [
      {
        value: "item1",
        // "Item 1"
        text: "Element 1"
      },
      {
        value: "item2",
        // "Item 2"
        text: "Element 2"
      },
      {
        value: "item3",
        // "Item 3"
        text: "Element 3"
      }
    ],
    columns: [
      {
        value: "column1",
        // "Column 1"
        text: "Stolpec 1"
      },
      {
        value: "column2",
        // "Column 2"
        text: "Stolpec 2"
      },
      {
        value: "column3",
        // "Column 3"
        text: "Stolpec 3"
      }
    ],
    rows: [
      {
        value: "row1",
        // "Row 1"
        text: "Vrstica 1"
      },
      {
        value: "row2",
        // "Row 2"
        text: "Vrstica 2"
      }
    ],
    matrixColumns: [
      {
        name: "column1",
        // "Column 1"
        title: "Stolpec 1"
      },
      {
        name: "column2",
        // "Column 2"
        title: "Stolpec 2"
      },
      {
        name: "column3",
        // "Column 3"
        title: "Stolpec 3"
      }
    ]
  },
  expressionFunctions: {
    age: {
      // [Auto-translated] "Calculates the number of full years since a birth date."
      description: "Izračuna število polnih let od datuma rojstva.",
      params: {
        // [Auto-translated] "The date of birth, usually read from a question such as {birthdate}."
        birthdate: "Datum rojstva, ki se običajno bere iz vprašanja, kot je {datum rojstva}."
      }
    },
    avg: {
      // [Auto-translated] "Calculates the average of numbers provided individually or in arrays."
      description: "Izračuna povprečje števil, podanih posamično ali v poljih.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to average."
        values: "Posamezna števila ali tabele številk za povprečenje."
      }
    },
    avgInArray: {
      // [Auto-translated] "Calculates the average of the numbers from a specified data field in a collection of items."
      description: "Izračuna povprečje števil iz določenega podatkovnega polja v zbirki elementov.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "Zbirka elementov za branje, kot so odgovor Multi-Select Matrix, Dynamic Matrix ali Dynamic Panel, označen kot '{orders}'.",
        // [Auto-translated] "The quoted name of the data field to average, such as a matrix column or panel question named `'quantity'`."
        valueField: "Narekovano ime podatkovnega polja za povprečje, na primer matrika, stolpec ali panel vprašanje z imenom ''količina''.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`."
        filter: "Izraz, ki izbere elemente glede na njihove vrednosti polja, kot je '{price} > 0'."
      }
    },
    count: {
      // [Auto-translated] "Counts individual values and array items together, including items in nested arrays. Skips `null` and `undefined`."
      description: "Šteje posamezne vrednosti in elemente polja skupaj, vključno z elementi v ugnezdenih poljih. Preskoči 'null' in 'undefined'.",
      params: {
        // [Auto-translated] "Individual values or arrays of values to count."
        values: "Posamezne vrednosti ali tabele vrednosti za štetje."
      }
    },
    countInArray: {
      // [Auto-translated] "Counts how many items have a nonempty value in the specified data field."
      description: "Šteje, koliko elementov ima neprazno vrednost v določenem podatkovnem polju.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "Zbirka elementov za branje, kot so odgovor Multi-Select Matrix, Dynamic Matrix ali Dynamic Panel, označen kot '{orders}'.",
        // [Auto-translated] "The quoted name of the data field to check for a value, such as a matrix column or panel question named `'quantity'`."
        valueField: "Narekovano ime podatkovnega polja, ki ga želite preveriti za vrednost, na primer matrika, stolpec ali panel vprašanje z imenom ''količina''.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`."
        filter: "Izraz, ki izbere elemente glede na njihove vrednosti polja, kot je '{price} > 0'."
      }
    },
    currentDate: {
      // [Auto-translated] "Returns the current date and time."
      description: "Vrne trenutni datum in čas."
    },
    currentYear: {
      // [Auto-translated] "Obsolete. Use the year() function instead."
      description: "Zastarelo. Namesto tega uporabite funkcijo year()."
    },
    dateAdd: {
      // [Auto-translated] "Shifts a date by a given number of time units."
      description: "Premakne datum za določeno število časovnih enot.",
      params: {
        // [Auto-translated] "The date to shift."
        date: "Datum za premik.",
        // [Auto-translated] "Number of units to add. Use a negative number to subtract."
        numberToAdd: "Število enot za seštevanje. Uporabite negativno število za odštevanje.",
        // [Auto-translated] "Unit to add or subtract. Use 'days' (default), 'hours', 'minutes', 'seconds', 'months', or 'years'."
        interval: "Enota za seštevanje ali odštevanje. Uporabite 'dneve' (privzeto), 'ure', 'minute', 'sekunde', 'mesece' ali 'leta'."
      }
    },
    dateDiff: {
      // [Auto-translated] "Measures the difference between two dates in the requested unit."
      description: "Meri razliko med dvema datumoma v zahtevani enoti.",
      params: {
        // [Auto-translated] "The start date for the comparison."
        fromDate: "Začetni datum primerjave.",
        // [Auto-translated] "The end date for the comparison."
        toDate: "Končni datum primerjave.",
        // [Auto-translated] "Unit of the result. Use 'days' (default), 'hours', 'minutes', 'seconds', 'months', or 'years'."
        interval: "Enota rezultata. Uporabite 'dneve' (privzeto), 'ure', 'minute', 'sekunde', 'mesece' ali 'leta'."
      }
    },
    day: {
      // [Auto-translated] "Extracts the day of the month from a date as a number from 1 to 31."
      description: "Izvleče dan v mesecu iz datuma kot številko od 1 do 31.",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "Vrednost datuma, na primer {startDate}. Uporabi današnji datum, če je izpuščen ali prazen."
      }
    },
    diffDays: {
      // [Auto-translated] "Obsolete. Use the diffDays() function instead."
      description: "Zastarelo. Namesto tega uporabite funkcijo diffDays()."
    },
    displayValue: {
      // [Auto-translated] "Looks up the display text for a question's answer."
      description: "Poišče prikazno besedilo za odgovor na vprašanje.",
      params: {
        // [Auto-translated] "The quoted name of the question, such as 'q1'."
        questionName: "Citirano ime vprašanja, na primer 'q1'.",
        // [Auto-translated] "The answer to look up, such as a choice's stored value. Uses the current answer if omitted or empty."
        value: "Odgovor, ki ga je treba poiskati, na primer shranjena vrednost izbire. Uporabi trenutni odgovor, če je izpuščen ali prazen."
      }
    },
    getComment: {
      // [Auto-translated] "Returns the comment a respondent entered for a question: the one of a given choice, or of the 'Other' item and the question comment."
      description: "Vrne komentar, ki ga je anketiranec vnesel za vprašanje: komentar določene izbire ali komentar 'Drugo' in komentar vprašanja.",
      params: {
        // [Auto-translated] "Quoted: 'q1'"
        questionName: "Citirano: 'q1'"
      }
    },
    getDate: {
      // [Auto-translated] "Converts a value to a JavaScript Date."
      description: "Pretvori vrednost v JavaScript datum.",
      params: {
        // [Auto-translated] "A date question's answer or a date string, such as '2026-01-15'."
        value: "Odgovor na vprašanje o datumu ali niz datumov, na primer '2026-01-15'."
      }
    },
    getYear: {
      // [Auto-translated] "Obsolete. Use the year() function instead."
      description: "Zastarelo. Namesto tega uporabite funkcijo year()."
    },
    hasValue: {
      // [Auto-translated] "Returns true when the survey data holds the key, even when its value is empty (\"\", null, {} or []), and false when the key is missing."
      description: "Vrne true, ko podatki ankete vsebujejo ključ, tudi če je njegova vrednost prazna (\"\", null, {} ali []), in false, če ključ manjka.",
      params: {
        // [Auto-translated] "A value name or a path, quoted: 'q1', 'panel.q1', 'matrix.row1.col1'"
        name: "Ime vrednosti ali pot, navedena: 'q1', 'panel.q1', 'matrix.row1.col1'"
      }
    },
    iif: {
      // [Auto-translated] "Chooses between two values based on a condition."
      description: "Izbira med dvema vrednostma na podlagi pogoja.",
      params: {
        // [Auto-translated] "An expression that determines which value to return."
        condition: "Izraz, ki določa, katero vrednost vrniti.",
        // [Auto-translated] "The result when the condition is truthy."
        valueIfTrue: "Rezultat, ko je pogoj resničen.",
        // [Auto-translated] "The result when the condition is falsy."
        valueIfFalse: "Rezultat, ko je pogoj lažen."
      }
    },
    isContainerReady: {
      // [Auto-translated] "Returns true if every question in the specified page or panel passes validation."
      description: "Vrne true, če vsako vprašanje na določeni strani ali plošči prestane preverjanje.",
      params: {
        // [Auto-translated] "The quoted name of the page or panel to validate, such as 'page1'."
        nameOfPanelOrPage: "Navedeno ime strani ali panela, ki ga želite preveriti, na primer 'page1'."
      }
    },
    isDisplayMode: {
      // [Auto-translated] "Returns true when the survey is in read-only display mode or preview mode."
      description: "Vrne true, ko je anketa v načinu prikaza samo za branje ali predogledu."
    },
    max: {
      // [Auto-translated] "Finds the largest number among individual arguments and array items."
      description: "Najde največje število med posameznimi argumenti in elementi matrike.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to compare."
        values: "Posamezna števila ali tabele številk za primerjavo."
      }
    },
    maxInArray: {
      // [Auto-translated] "Finds the largest number in a data field. Returns that number or a value from another field in the same item."
      description: "Najde največjo številko v podatkovnem polju. Vrne to številko ali vrednost iz drugega polja v istem elementu.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "Zbirka elementov za branje, kot so odgovor Multi-Select Matrix, Dynamic Matrix ali Dynamic Panel, označen kot '{orders}'.",
        // [Auto-translated] "The quoted name of the data field to compare, such as a matrix column or panel question named `'price'`."
        valueField: "Navedeno ime podatkovnega polja za primerjavo, na primer matrika stolpca ali panelnega vprašanja z imenom »cena«.",
        // [Auto-translated] "A quoted data field name or a filter expression. If you pass a field name, the result comes from the item with the largest number."
        returnFieldOrFilter: "Ime podatkovnega polja v narečkih ali izraz filtra. Če posredujete ime polja, rezultat prihaja iz elementa z največjo številko.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`. Use this parameter when `returnFieldOrFilter` specifies a data field."
        filter: "Izraz, ki izbere elemente glede na njihove vrednosti polja, na primer '{price} > 0'. Ta parameter uporabite, ko 'returnFieldOrFilter' določa podatkovno polje."
      }
    },
    min: {
      // [Auto-translated] "Finds the smallest number among individual arguments and array items."
      description: "Najde najmanjše število med posameznimi argumenti in elementi tabele.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to compare."
        values: "Posamezna števila ali tabele številk za primerjavo."
      }
    },
    minInArray: {
      // [Auto-translated] "Finds the smallest number in a data field. Returns that number or a value from another field in the same item."
      description: "Najde najmanjše število v podatkovnem polju. Vrne to številko ali vrednost iz drugega polja v istem elementu.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "Zbirka elementov za branje, kot so odgovor Multi-Select Matrix, Dynamic Matrix ali Dynamic Panel, označen kot '{orders}'.",
        // [Auto-translated] "The quoted name of the data field to compare, such as a matrix column or panel question named `'price'`."
        valueField: "Navedeno ime podatkovnega polja za primerjavo, na primer matrika stolpca ali panelnega vprašanja z imenom »cena«.",
        // [Auto-translated] "A quoted data field name or a filter expression. If you pass a field name, the result comes from the item with the smallest number."
        returnFieldOrFilter: "Ime podatkovnega polja v narekovajih ali izraz filtra. Če posredujete ime polja, rezultat izvira iz elementa z najmanjšo številko.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`. Use this parameter when `returnFieldOrFilter` specifies a data field."
        filter: "Izraz, ki izbere elemente glede na njihove vrednosti polja, na primer '{price} > 0'. Ta parameter uporabite, ko 'returnFieldOrFilter' določa podatkovno polje."
      }
    },
    month: {
      // [Auto-translated] "Extracts the month from a date as a number from 1 (January) to 12 (December)."
      description: "Izvleče mesec iz datuma kot številko od 1 (januar) do 12 (december).",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "Vrednost datuma, na primer {startDate}. Uporabi današnji datum, če je izpuščen ali prazen."
      }
    },
    propertyValue: {
      // [Auto-translated] "Obsolete. Use a property reference such as `{$q1.visible}` instead."
      description: "Zastarelo. Namesto tega uporabite referenco lastnosti, kot je '{$q 1.visible}'.",
      params: {
        // [Auto-translated] "The quoted name of the question, such as 'q1'."
        questionName: "Citirano ime vprašanja, na primer 'q1'.",
        // [Auto-translated] "The quoted name of the property to read, such as 'visible'."
        propertyName: "Navedeno ime lastnosti, ki jo želite prebrati, na primer 'visible'."
      }
    },
    round: {
      // [Auto-translated] "Rounds a number to the nearest value at the specified precision."
      description: "Zaokroži število na najbližjo vrednost z določeno natančnostjo.",
      params: {
        // [Auto-translated] "The number to round."
        num: "Številka za zaokrožitev.",
        // [Auto-translated] "Number of decimal places. Defaults to 0 for rounding to a whole number."
        precision: "Število decimalnih mest. Privzeto je 0 za zaokroževanje na celo število."
      }
    },
    substring: {
      // [Auto-translated] "Extracts a portion of text using zero-based character positions."
      description: "Izvleče del besedila z uporabo položajev znakov, ki temeljijo na nič.",
      params: {
        // [Auto-translated] "The text to extract from. Numbers are converted to strings before characters are extracted."
        text: "Besedilo, iz katerega želite izvleči. Številke se pretvorijo v nize, preden se znaki izvlečejo.",
        // [Auto-translated] "Zero-based position of the first character to include."
        start: "Ničelna pozicija prvega lika, ki ga je treba vključiti.",
        // [Auto-translated] "Zero-based position of the first character to leave out. Defaults to the end of the text."
        end: "Položaj prvega znaka, ki ga je treba izpustiti, z ničlo. Privzeto je na koncu besedila."
      }
    },
    sum: {
      // [Auto-translated] "Adds numbers from individual arguments and arrays, including nested arrays."
      description: "Sešteje številke iz posameznih argumentov in tabel, vključno z ugnezdenimi polji.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to add."
        values: "Posamezna števila ali tabele številk za seštevanje."
      }
    },
    sumInArray: {
      // [Auto-translated] "Adds the numbers from a specified data field in a collection of items."
      description: "Sešteje številke iz določenega podatkovnega polja v zbirko elementov.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "Zbirka elementov za branje, kot so odgovor Multi-Select Matrix, Dynamic Matrix ali Dynamic Panel, označen kot '{orders}'.",
        // [Auto-translated] "The quoted name of the data field to sum, such as a matrix column or panel question named `'total'`."
        dataFieldName: "Narekovano ime podatkovnega polja, ki ga je treba seštevati, na primer matrika stolpca ali panelnega vprašanja z imenom ''total''.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`."
        filter: "Izraz, ki izbere elemente glede na njihove vrednosti polja, kot je '{price} > 0'."
      }
    },
    today: {
      // [Auto-translated] "Returns today's date with the time set to `00:00:00.000`. You can add or subtract days."
      description: "Vrne današnji datum s časom, nastavljenim na '00:00:00.000'. Dneve lahko dodate ali odštejete.",
      params: {
        // [Auto-translated] "Days to shift from today. Defaults to 0. Use -1 for yesterday."
        daysToAdd: "Dnevi za premik od danes. Privzeto 0. Za včeraj uporabite -1."
      }
    },
    trunc: {
      // [Auto-translated] "Discards digits beyond the specified number of decimal places."
      description: "Zavrže številke, ki presegajo določeno število decimalnih mest.",
      params: {
        // [Auto-translated] "The number to truncate."
        num: "Številka, ki jo je treba skrajšati.",
        // [Auto-translated] "Number of decimal places to keep. Defaults to 0 to keep only the integer part."
        precision: "Število decimalnih mest, ki jih je treba ohraniti. Privzeto je 0, da se ohrani samo celoštevilski del."
      }
    },
    weekday: {
      // [Auto-translated] "Extracts the day of the week from a date as a number from 0 (Sunday) to 6 (Saturday)."
      description: "Izvleče dan v tednu iz datuma kot številko od 0 (nedelja) do 6 (sobota).",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "Vrednost datuma, na primer {startDate}. Uporabi današnji datum, če je izpuščen ali prazen."
      }
    },
    year: {
      // [Auto-translated] "Extracts the calendar year from a date."
      description: "Iz datuma izvleče koledarsko leto.",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "Vrednost datuma, na primer {startDate}. Uporabi današnji datum, če je izpuščen ali prazen."
      }
    }
  }
};

setupLocale({ localeCode: "sl", strings: slStrings });