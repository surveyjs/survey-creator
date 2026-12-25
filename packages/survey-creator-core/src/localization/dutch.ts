import { setupLocale } from "survey-creator-core";

export var nlStrings = {
  // survey templates
  survey: {
    // [Auto-translated] "Duplicate"
    duplicate: "Duplicaat"
  },
  // Creator tabs
  tabs: {
    // "Preview"
    preview: "Test de enquête",
    // "Themes"
    theme: "Thema 's",
    // "Translations"
    translation: "Vertaling",
    // "Designer"
    designer: "Enquête-ontwerper",
    // "JSON Editor"
    json: "JSON-editor",
    // "Logic"
    logic: "Onderzoekslogica"
  },
  // Question types
  qt: {
    // "Default"
    default: "Standaard",
    // "Checkboxes"
    checkbox: "Selectievakje",
    // "Long Text"
    comment: "Commentaar",
    // [Auto-translated] "Rich Text"
    richtext: "Rich Text",
    // "Image Picker"
    imagepicker: "Afbeelingsvraag",
    // [Auto-translated] "Ranking"
    ranking: "Ranking",
    // "Image"
    image: "Afbeelding",
    // "Dropdown"
    dropdown: "Keuzelijst",
    // [Auto-translated] "Multi-Select Dropdown"
    tagbox: "Vervolgkeuzemenu voor meerdere selecties",
    // "File Upload"
    file: "Bestandsupload",
    // "HTML"
    html: "Html",
    // "Single-Select Matrix"
    matrix: "Matrix (enkele keuze)",
    // "Multi-Select Matrix"
    matrixdropdown: "Matrix (meerkeuze)",
    // "Dynamic Matrix"
    matrixdynamic: "Matrix (dynamische rijen)",
    // "Multiple Textboxes"
    multipletext: "Meervoudige tekstvak",
    // "Panel"
    panel: "Paneel",
    // "Dynamic Panel"
    paneldynamic: "Paneel (dynamische panelen)",
    // "Radio Button Group"
    radiogroup: "Meerkeuzevraag",
    // "Rating Scale"
    rating: "Beoordeling",
    // [Auto-translated] "Slider"
    slider: "Schuifregelaar",
    // "Single-Line Input"
    text: "Tekstvak",
    // [Auto-translated] "Yes/No (Boolean)"
    boolean: "Ja/Nee (Booleaans)",
    // "Expression (read-only)"
    expression: "Berekening",
    // "Signature"
    signaturepad: "Handtekening",
    // [Auto-translated] "Filter"
    filter: "Filter",
    // [Auto-translated] "Button Group"
    buttongroup: "Knoppengroep"
  },
  toolboxCategories: {
    // "General"
    general: "Algemeen",
    // "Choice Questions"
    choice: "Keuzevragen",
    // "Text Input Questions"
    text: "Vragen over tekstinvoer",
    // [Auto-translated] "Containers"
    containers: "Containers",
    // "Matrix Questions"
    matrix: "Matrix vragen",
    // "Misc"
    misc: "MISC"
  },
  // Strings in SurveyJS Creator
  ed: {
    // "Default ({0})"
    defaultLocale: "Standaard ({0})",
    // "Settings"
    settings: "Enquête-instellingen",
    // "Open settings"
    settingsTooltip: "Open enquête-instellingen",
    // [Auto-translated] "Survey Settings"
    surveySettings: "Enquête-instellingen",
    // [Auto-translated] "Survey settings"
    surveySettingsTooltip: "Enquête instellingen",
    // [Auto-translated] "Theme Settings"
    themeSettings: "Thema-instellingen",
    // [Auto-translated] "Theme settings"
    themeSettingsTooltip: "Thema instellingen",
    // [Auto-translated] "Creator Settings"
    creatorSettingTitle: "Creator-instellingen",
    // "Show Panel"
    showPanel: "Toon paneel",
    // "Hide Panel"
    hidePanel: "Verberg paneel",
    // [Auto-translated] "Select previous"
    prevSelected: "Selecteer vorige",
    // [Auto-translated] "Select next"
    nextSelected: "Selecteer volgende",
    // [Auto-translated] "Focus previous"
    prevFocus: "Focus vorige",
    // [Auto-translated] "Focus next"
    nextFocus: "Focus volgende",
    // [Auto-translated] "Survey"
    surveyTypeName: "Enquête",
    // [Auto-translated] "Page"
    pageTypeName: "Bladzijde",
    // "page"
    newPageName: "Pagina",
    // "question"
    newQuestionName: "Vraag",
    // "panel"
    newPanelName: "Paneel",
    // "Preview Survey Again"
    testSurveyAgain: "Test de enquête opnieuw",
    // "You had to navigate to"
    navigateToMsg: "Je moest navigeren naar:",
    // "Save Survey"
    saveSurvey: "Enquête opslaan",
    // "Save Survey"
    saveSurveyTooltip: "Enquête opslaan",
    // [Auto-translated] "Save Theme"
    saveTheme: "Thema opslaan",
    // [Auto-translated] "Save Theme"
    saveThemeTooltip: "Thema opslaan",
    // [Auto-translated] "Hide errors"
    jsonHideErrors: "Fouten verbergen",
    // [Auto-translated] "Show errors"
    jsonShowErrors: "Toon fouten",
    // [Auto-translated] "Fix error"
    jsonFixError: "Fixfout",
    // [Auto-translated] "The survey JSON must be an object."
    jsonRootNotObject: "De survey JSON moet een object zijn.",
    // "Undo"
    undo: "Ongedaan maken",
    // "Redo"
    redo: "Opnieuw uitvoeren",
    // "Expand"
    expandTooltip: "Uitklappen",
    // [Auto-translated] "Collapse"
    collapseTooltip: "Inklappen",
    // "Expand All"
    expandAllTooltip: "Alles uitvouwen",
    // "Collapse All"
    collapseAllTooltip: "Alles inklappen",
    // [Auto-translated] "Zoom In"
    zoomInTooltip: "Inzoomen",
    // [Auto-translated] "Zoom to 100%"
    zoom100Tooltip: "Inzoomen tot 100%",
    // [Auto-translated] "Zoom Out"
    zoomOutTooltip: "Uitzoomen",
    // [Auto-translated] "Lock expand/collapse state for questions"
    lockQuestionsTooltip: "Vergrendel de uitvouw-/samenvouwstatus voor vragen",
    // [Auto-translated] "Show more"
    showMoreChoices: "Toon meer",
    // [Auto-translated] "Show less"
    showLessChoices: "Toon minder",
    // [Auto-translated] "Unknown function: \"{0}\"."
    expressionUnknownFunction: "Onbekende functie: \"{0}\".",
    // [Auto-translated] "Unknown functions: \"{0}\"."
    expressionUnknownFunctions: "Onbekende functies: \"{0}\".",
    // [Auto-translated] "Unknown variable: \"{0}\"."
    expressionUnknownVariable: "Onbekende variabele: \"{0}\".",
    // [Auto-translated] "Unknown variables: \"{0}\"."
    expressionUnknownVariables: "Onbekende variabelen: \"{0}\".",
    // [Auto-translated] "Syntax error."
    expressionSyntaxError: "Syntaxisfout.",
    // [Auto-translated] "Semantic error."
    expressionSemanticsError: "Semantische fout.",
    // [Auto-translated] "Did you mean {0}?"
    expressionDidYouMean: "Bedoelde je {0}?",
    // [Auto-translated] "Insert question or variable"
    expressionInsertVariable: "Vraag of variabele invoegen",
    // [Auto-translated] "Insert function"
    expressionInsertFunction: "Invoegfunctie",
    // [Auto-translated] "Type to search..."
    expressionPickerSearchPlaceholder: "Typ om te zoeken...",
    // [Auto-translated] "Suggestions"
    expressionSuggestions: "Suggesties",
    // [Auto-translated] "Returns: {0}"
    expressionFunctionReturns: "Retouren: {0}", // {0} the function's return type
    // [Auto-translated] "Show details"
    expressionShowDetails: "Details weergeven",
    // [Auto-translated] "Hide details"
    expressionHideDetails: "Details verbergen",
    // "Toolbox"
    toolbox: "Gereedschap",
    // [Auto-translated] "Search"
    toolboxSearch: "Zoeken",
    // [Auto-translated] "Type to search..."
    toolboxFilteredTextPlaceholder: "Typ om te zoeken...",
    // [Auto-translated] "No results found"
    toolboxNoResultsFound: "Geen resultaten gevonden",
    // [Auto-translated] "No properties to display"
    propertyGridEmptySurveyText: "Geen eigenschappen om te tonen",
    // [Auto-translated] "Type to search..."
    propertyGridFilteredTextPlaceholder: "Typ om te zoeken...",
    // [Auto-translated] "No results found"
    propertyGridNoResultsFound: "Geen resultaten gevonden",
    // [Auto-translated] "Start configuring your form"
    propertyGridPlaceholderTitle: "Begin met het configureren van uw formulier",
    // [Auto-translated] "Click any category icon to explore survey settings. Additional settings will become available once you add a survey element to the design surface."
    propertyGridPlaceholderDescription: "Klik op een categoriepictogram om de enquête-instellingen te verkennen. Aanvullende instellingen worden beschikbaar zodra u een enquête-element aan het ontwerpoppervlak toevoegt.",
    // "Survey Results "
    surveyResults: "Enquêteresultaat: ",
    // "As Table"
    surveyResultsTable: "Als tabel",
    // "As JSON"
    surveyResultsJson: "Als JSON",
    // "Question Title"
    resultsTitle: "Vraag titel",
    // "Question Name"
    resultsName: "Vraag naam",
    // "Answer Value"
    resultsValue: "Antwoordwaarde",
    // "Display Value"
    resultsDisplayValue: "Waarde weergeven",
    // "Modified"
    modified: "Gewijzigd",
    // "Saving"
    saving: "Besparing",
    // "Saved"
    saved: "Opgeslagen",
    // "Error! Editor content is not saved."
    saveError: "Fout! De inhoud van de editor wordt niet opgeslagen.",
    // [Auto-translated] "Theme Settings"
    themePropertyGridTitle: "Thema-instellingen",
    // [Auto-translated] "Add Language"
    addLanguageTooltip: "Taal toevoegen",
    // [Auto-translated] "Languages"
    translationLanguages: "Talen",
    // [Auto-translated] "Are you certain you wish to delete all strings for this language?"
    translationDeleteLanguage: "Weet u zeker dat u alle tekenreeksen voor deze taal wilt verwijderen?",
    // "Select language to translate"
    translationAddLanguage: "Selecteer de taal om te vertalen",
    // "All Strings"
    translationShowAllStrings: "Toon alle snaren",
    // [Auto-translated] "Used Strings Only"
    translationShowUsedStringsOnly: "Alleen gebruikte tekenreeksen",
    // [Auto-translated] "Used Strings"
    translationUsedStrings: "Gebruikte snaren",
    // [Auto-translated] "Strings to show"
    translationStringsFilter: "Strijkers om te tonen",
    // "All Pages"
    translationShowAllPages: "Toon alle paginas",
    // "No strings to translate. Please change the filter."
    translationNoStrings: "Geen verplichtingen om te vertalen. Vervang alstublieft het filter.",
    // "Export to CSV"
    translationExportToSCVButton: "Exporteren naar CSV",
    // "Import from CSV"
    translationImportFromSCVButton: "Importeren vanuit CSV",
    // [Auto-translated] "Auto-translate All"
    translateUsigAI: "Alles automatisch vertalen",
    // [Auto-translated] "Translate from: "
    translateUsigAIFrom: "Vertalen van: ",
    // [Auto-translated] "Translate remaining strings"
    translateRemainingStrings: "Vertaal de resterende snaren",
    // [Auto-translated] "Untranslated strings"
    translationDialogTitle: "Onvertaalde tekenreeksen",
    // "Merge {0} with default locale"
    translationMergeLocaleWithDefault: "Voeg {0} samen met de standaardlandinstelling",
    // [Auto-translated] "Translation..."
    translationPlaceHolder: "Vertaling...",
    // [Auto-translated] "Source: "
    translationSource: "Bron: ",
    // [Auto-translated] "Target: "
    translationTarget: "Doel: ",
    // [Auto-translated] "Element"
    translationColumnElement: "Element",
    // [Auto-translated] "String"
    translationColumnString: "String",
    // [Auto-translated] "Source language"
    translationSourceLanguage: "Brontaal",
    // [Auto-translated] "Target language"
    translationTargetLanguage: "Doeltaal",
    // [Auto-translated] "{0} of {1} strings translated"
    translationProgress: "{0} van {1} snaren vertaald",
    // [Auto-translated] "Are you certain you wish to delete all translated strings for the selected language?"
    translationClearProgress: "Weet je zeker dat je alle vertaalde strings voor de geselecteerde taal wilt verwijderen?",
    // [Auto-translated] "Form"
    translationSideBySideViewForm: "Vorm",
    // [Auto-translated] "Grid"
    translationSideBySideViewGrid: "Raster",
    // [Auto-translated] "View"
    translationView: "Bekijken",
    // [Auto-translated] "Translate Manually"
    translationTranslateManually: "Handmatig vertalen",
    // [Auto-translated] "Clear All"
    translationClearAll: "Alles schoonmaken",
    // [Auto-translated] "Clear all translations for {0}?"
    translationClearAllTitle: "Alle vertalingen voor {0} wissen?",
    // [Auto-translated] "You can restore these translations with Undo."
    translationClearAllMessage: "Je kunt deze vertalingen herstellen met ‘Ongedaan maken’.",
    // [Auto-translated] "Actions"
    translationActions: "Acties",
    // [Auto-translated] "Download as CSV"
    translationDownloadCSV: "Download als CSV",
    // [Auto-translated] "Translate strings"
    translateStrings: "Vertaal snaren",
    // [Auto-translated] "Survey Strings"
    translationSurveyStrings: "Surveystrings",
    // [Auto-translated] "No strings to translate"
    translationStateNothingToTranslate: "Geen verplichtingen om te vertalen",
    // [Auto-translated] "All strings are translated"
    translationStateAllTranslated: "Alle snaren worden vertaald",
    // [Auto-translated] "{0} strings are not translated"
    translationStateUntranslated: "{0} snaren worden niet vertaald",
    // [Auto-translated] "YouTube links are not supported."
    translationYouTubeNotSupported: "YouTube-links worden niet ondersteund.",
    // [Auto-translated] "Export"
    themeExportButton: "Exporteren",
    // [Auto-translated] "Import"
    themeImportButton: "Importeren",
    // [Auto-translated] "Export"
    surveyJsonExportButton: "Exporteren",
    // [Auto-translated] "Import"
    surveyJsonImportButton: "Importeren",
    // [Auto-translated] "Copy to clipboard"
    surveyJsonCopyButton: "Naar klembord kopiëren",
    // [Auto-translated] "Format JSON"
    surveyJsonFormatButton: "Format JSON",
    // [Auto-translated] "Reset theme settings to default"
    themeResetButton: "Thema-instellingen terugzetten op de standaardinstellingen",
    // [Auto-translated] "Do you really want to reset the theme? All your customizations will be lost."
    themeResetConfirmation: "Wil je het thema echt resetten? Al uw aanpassingen gaan verloren.",
    // [Auto-translated] "Yes, reset the theme"
    themeResetConfirmationOk: "Ja, reset het thema",
    // "Add Question"
    addNewQuestion: "Vraag toevoegen",
    // [Auto-translated] "Select question type"
    selectQuestionType: "Selecteer vraagtype",
    // "Select page..."
    selectPage: "Selecteer pagina...",
    // [Auto-translated] "Choices are copied from"
    carryForwardChoicesCopied: "Keuzes worden gekopieerd van",
    // [Auto-translated] "Choices are loaded from a web service."
    choicesLoadedFromWebText: "Keuzes worden geladen vanuit een webservice.",
    // [Auto-translated] "Go to settings"
    choicesLoadedFromWebLinkText: "Ga naar instellingen",
    // [Auto-translated] "Preview of loaded choice options"
    choicesLoadedFromWebPreviewTitle: "Voorbeeld van geladen keuzeopties",
    // [Auto-translated] "Edit expression"
    expressionBannerLinkText: "Bewerkingsuitdrukking",
    // [Auto-translated] "HTML content will be here."
    htmlPlaceHolder: "HTML-inhoud zal hier zijn.",
    // [Auto-translated] "Drop a question from the toolbox here."
    panelPlaceHolder: "Drop hier een vraag uit de toolbox.",
    // [Auto-translated] "The survey is empty. Drag an element from the toolbox or click the button below."
    surveyPlaceHolder: "De enquête is leeg. Sleep een element uit de gereedschapskist of klik op de onderstaande knop.",
    // [Auto-translated] "The page is empty. Drag an element from the toolbox or click the button below."
    pagePlaceHolder: "De pagina is leeg. Sleep een element uit de gereedschapskist of klik op de knop hieronder.",
    // [Auto-translated] "Drag and drop an image here or click the button below and choose an image to upload"
    imagePlaceHolder: "Sleep een afbeelding hierheen of klik op de onderstaande knop en kies een afbeelding om te uploaden",
    // "Click the \"Add Question\" button below to start creating your form."
    surveyPlaceHolderMobile: "Klik hieronder op de knop \"Vraag toevoegen\" om te beginnen met het maken van uw formulier.",
    // [Auto-translated] "Your form is empty"
    surveyPlaceholderTitle: "Uw formulier is leeg",
    // [Auto-translated] "Your form is empty"
    surveyPlaceholderTitleMobile: "Uw formulier is leeg",
    // [Auto-translated] "Drag an element from the toolbox or click the button below."
    surveyPlaceholderDescription: "Sleep een element uit de gereedschapskist of klik op de knop hieronder.",
    // [Auto-translated] "Drag an element from the toolbox or click the button below."
    surveyPlaceholderDescriptionMobile: "Sleep een element uit de gereedschapskist of klik op de knop hieronder.",
    // [Auto-translated] "No preview"
    previewPlaceholderTitle: "Geen voorbeeld",
    // [Auto-translated] "No preview"
    previewPlaceholderTitleMobile: "Geen voorbeeld",
    // [Auto-translated] "The survey doesn't contain any visible elements."
    previewPlaceholderDescription: "De enquête bevat geen zichtbare elementen.",
    // [Auto-translated] "The survey doesn't contain any visible elements."
    previewPlaceholderDescriptionMobile: "De enquête bevat geen zichtbare elementen.",
    // [Auto-translated] "No strings to translate"
    translationsPlaceholderTitle: "Geen verplichtingen om te vertalen",
    // [Auto-translated] "No strings to translate"
    translationsPlaceholderTitleMobile: "Geen verplichtingen om te vertalen",
    // [Auto-translated] "Add elements to your form or change the strings filter in the toolbar."
    translationsPlaceholderDescription: "Voeg elementen toe aan uw formulier of wijzig het tekenreeksfilter in de werkbalk.",
    // [Auto-translated] "Add elements to your form or change the strings filter in the toolbar."
    translationsPlaceholderDescriptionMobile: "Voeg elementen toe aan uw formulier of wijzig het tekenreeksfilter in de werkbalk.",
    // "Click the \"Add Question\" button below to add a new element to the page."
    pagePlaceHolderMobile: "Klik op de knop \"Vraag toevoegen\" hieronder om een nieuw element aan de pagina toe te voegen.",
    // "Click the \"Add Question\" button below to add a new element to the panel."
    panelPlaceHolderMobile: "Klik op de knop \"Vraag toevoegen\" hieronder om een nieuw element aan het paneel toe te voegen.",
    // [Auto-translated] "Click the button below and choose an image to upload"
    imagePlaceHolderMobile: "Klik op de onderstaande knop en kies een afbeelding om te uploaden",
    // [Auto-translated] "Choose Image"
    imageChooseImage: "Kies afbeelding",
    // [Auto-translated] "Add {0}"
    addNewTypeQuestion: "Voeg {0} toe", // {0} is localizable question type
    // [Auto-translated] "[LOGO]"
    chooseLogoPlaceholder: "[LOGO]",
    // [Auto-translated] "Upload logo"
    chooseLogoAriaLabel: "Uploadlogo",
    // [Auto-translated] "Item "
    choices_Item: "Item ",
    // [Auto-translated] "Select a file"
    selectFile: "Selecteer een bestand",
    // [Auto-translated] "Remove the file"
    removeFile: "Verwijder het bestand",
    lg: {
      // [Auto-translated] "Add New Rule"
      addNewItem: "Nieuwe regel toevoegen",
      // [Auto-translated] "Create a rule to customize the flow of the survey."
      empty_tab: "Maak een regel om de stroom van de enquête aan te passen.",
      // [Auto-translated] "No logical rules"
      logicPlaceholderTitle: "Geen logische regels",
      // [Auto-translated] "No logical rules"
      logicPlaceholderTitleMobile: "Geen logische regels",
      // [Auto-translated] "Create a rule to customize the flow of the survey."
      logicPlaceholderDescription: "Maak een regel om de stroom van de enquête aan te passen.",
      // [Auto-translated] "Create a rule to customize the flow of the survey."
      logicPlaceholderDescriptionMobile: "Maak een regel om de stroom van de enquête aan te passen.",
      // "Show/hide page"
      page_visibilityName: "Pagina zichtbaarheid",
      // [Auto-translated] "Enable/disable page"
      page_enableName: "Pagina in-/uitschakelen",
      // [Auto-translated] "Make page required"
      page_requireName: "Pagina verplicht maken",
      // "Show/hide panel"
      panel_visibilityName: "Paneel zichtbaarheid",
      // "Enable/disable panel"
      panel_enableName: "Paneel inschakelen/uitschakelen",
      // [Auto-translated] "Make panel required"
      panel_requireName: "Paneel verplicht maken",
      // "Show/hide question"
      question_visibilityName: "Vraag zichtbaarheid",
      // "Enable/disable question"
      question_enableName: "Vraag inschakelen/uitschakelen",
      // "Make question required"
      question_requireName: "Vraag optioneel vereist",
      // [Auto-translated] "Reset question value"
      question_resetValueName: "Vraagwaarde opnieuw instellen",
      // [Auto-translated] "Set question value"
      question_setValueName: "Vraagwaarde instellen",
      // [Auto-translated] "Show/hide column"
      column_visibilityName: "Kolom Tonen/verbergen",
      // [Auto-translated] "Enable/disable column"
      column_enableName: "Kolom in-/uitschakelen",
      // [Auto-translated] "Make column required"
      column_requireName: "Kolom verplicht maken",
      // [Auto-translated] "Reset column value"
      column_resetValueName: "Kolomwaarde opnieuw instellen",
      // [Auto-translated] "Set column value"
      column_setValueName: "Kolomwaarde instellen",
      // "Complete survey"
      trigger_completeName: "Volledige enquête",
      // "Set answer"
      trigger_setvalueName: "Stel vraagwaarde in",
      // "Copy answer"
      trigger_copyvalueName: "Kopieer de vraagwaarde",
      // "Skip to question"
      trigger_skipName: "Ga naar de vraag",
      // "Run expression"
      trigger_runExpressionName: "Voer een aangepaste expressie uit",
      // "Set \"Thank You\" page markup"
      completedHtmlOnConditionName: "Aangepaste 'Bedanktpagina'-tekst",
      // "Make the page visible when the logical expression evaluates to true. Otherwise, keep the page invisible."
      page_visibilityDescription: "Maak de pagina zichtbaar wanneer de logische uitdrukking true retourneert. Houd het anders onzichtbaar.",
      // "Make the page visible when the logical expression evaluates to true. Otherwise, keep the panel invisible."
      panel_visibilityDescription: "Maak het paneel zichtbaar wanneer de logische uitdrukking true retourneert. Houd het anders onzichtbaar.",
      // "Make the panel and all elements inside it enabled when the logical expression evaluates to true. Otherwise, keep them disabled."
      panel_enableDescription: "Zorg ervoor dat het paneel en alle elementen erin worden ingeschakeld wanneer de logische uitdrukking true retourneert. Houd ze anders uitgeschakeld.",
      // "Make the question visible when the logical expression evaluates to true. Otherwise, keep the question invisible."
      question_visibilityDescription: "Maak de vraag zichtbaar wanneer de logische uitdrukking true retourneert. Houd het anders onzichtbaar.",
      // "Make the question enabled when the logical expression evaluates to true. Otherwise, keep the question disabled."
      question_enableDescription: "Schakel de vraag in wanneer de logische uitdrukking true retourneert. Houd het anders uitgeschakeld.",
      // "Question becomes required when the logical expression evaluates to true."
      question_requireDescription: "Vraag wordt vereist wanneer de logische uitdrukking true retourneert.",
      // "When the logical expression evaluates to true, the survey ends, and the respondent sees the \"Thank you\" page."
      trigger_completeDescription: "Wanneer de logische uitdrukking true retourneert, wordt de enquête voltooid en ziet een eindgebruiker de 'Bedankpagina'.",
      // "When question values used in the logical expression are changed, and the expression evaluates to true, the specified value is assigned to the selected question."
      trigger_setvalueDescription: "Wanneer vraagwaarden, die worden gebruikt in de logische uitdrukking, worden gewijzigd en de logische uitdrukking true retourneert, wordt de waarde ingesteld op de geselecteerde vraag.",
      // "When question values used in the logical expression are changed, and the expression evaluates to true, the value of the selected question is copied to another question."
      trigger_copyvalueDescription: "Wanneer vraagwaarden, die worden gebruikt in de logische uitdrukking, worden gewijzigd en de logische uitdrukking true retourneert, wordt de waarde van een geselecteerde vraag gekopieerd naar een andere geselecteerde vraag.",
      // "When the logical expression evaluates to true, the survey focuses/jumps to the selected question."
      trigger_skipDescription: "Als de logische uitdrukking true retourneert, gaat de enquête naar/focust de geselecteerde vraag.",
      // "When the logical expression evaluates to true, the survey evaluates another expression. Optionally, the result of the latter expression can be assigned as a value to the selected question"
      trigger_runExpressionDescription: "Wanneer de logische expressie true retourneert, wordt de aangepaste expressie uitgevoerd. U kunt dit expressieresultaat optioneel instellen voor de geselecteerde vraag",
      // "If the logical expression evaluates to true, the \"Thank You\" page displays the specified content."
      completedHtmlOnConditionDescription: "Als de logische uitdrukking true retourneert, wordt de standaardtekst voor de 'Bedankpagina' gewijzigd in de opgegeven tekst.",
      // [Auto-translated] "New rule"
      itemEmptyExpressionText: "Nieuwe regel",
      // "make page {0} visible"
      page_visibilityText: "Maak pagina {0} zichtbaar", // {0} page name
      // "make panel {0} visible"
      panel_visibilityText: "Maak paneel {0} zichtbaar", // {0} panel name
      // "make panel {0} enable"
      panel_enableText: "Schakel paneel {0} in", // {0} panel name
      // "make question {0} visible"
      question_visibilityText: "Maak vraag {0} zichtbaar", // {0} question name
      // "make question {0} enable"
      question_enableText: "Schakel vraag {0} in", // {0} question name
      // "make question {0} required"
      question_requireText: "Stel vraag {0} verplicht", // {0} question name
      // [Auto-translated] "reset value for question: {0}"
      question_resetValueText: "Resetwaarde voor vraag: {0}", // {0} question name.
      // [Auto-translated] "assign value: {1} to question: {0}"
      question_setValueText: "Waarde: {1} toewijzen aan vraag: {0}", // {0} question name and {1} setValueExpression
      // [Auto-translated] "make column {0} of question {1} visible"
      column_visibilityText: "Kolom {0} van vraag {1} zichtbaar maken", // {0} column name, {1} question name
      // [Auto-translated] "make column {0} of question {1} enable"
      column_enableText: "Kolom {0} van vraag maken {1} inschakelen", // {0} column name, {1} question name
      // [Auto-translated] "make column {0} of question {1} required"
      column_requireText: "Kolom {0} met vraag {1} verplicht maken", // {0} column name, {1} question name
      // [Auto-translated] "reset cell value for column: {0}"
      column_resetValueText: "Celwaarde voor kolom opnieuw instellen: {0}", // {0} column name
      // [Auto-translated] "assign cell value: {1} to column: {0}"
      column_setValueText: "Celwaarde: {1} toewijzen aan kolom: {0}", // {0} column name and {1} setValueExpression
      // [Auto-translated] "An expression whose result will be assigned to the target question."
      setValueExpressionPlaceholder: "Een expressie waarvan het resultaat wordt toegewezen aan de doelvraag.",
      // [Auto-translated] "Enter a value..."
      calculatedValuePlaceholder: "Voer een waarde in...",
      // "survey becomes completed"
      trigger_completeText: "Enquête wordt voltooid",
      // "set into question: {0} value {1}"
      trigger_setvalueText: "Stel de vraag: {0} waarde {1}", // {0} question name, {1} setValue
      // [Auto-translated] "clear question value: {0}"
      trigger_setvalueEmptyText: "verwijder vraagwaarde: {0}", // {0} question name
      // "copy into question: {0} value from question {1}"
      trigger_copyvalueText: "Kopieer naar vraag: {0} waarde uit vraag {1}", // {0} and {1} question names
      // "survey skip to the question {0}"
      trigger_skipText: "Enquête ga verder met de vraag {0}", // {0} question name
      // "run expression: '{0}'"
      trigger_runExpressionText1: "Uitdrukking uitvoeren: '{0}'", // {0} the expression
      // " and set its result into question: {0}"
      trigger_runExpressionText2: " en stel het resultaat in vraag: {0}", // {0} question name
      // "show custom text for the \"Thank You\" page."
      completedHtmlOnConditionText: "Toon aangepaste tekst voor de 'Bedankpagina'.",
      // [Auto-translated] "All Questions"
      showAllQuestions: "Alle vragen",
      // [Auto-translated] "All Action Types"
      showAllActionTypes: "Alle actietypen",
      // "Condition(s)"
      conditions: "Voorwaard(en)",
      // "Action(s)"
      actions: "Actie(s)",
      // "Define action(s)"
      actionsEditorTitle: "Definieer actie(s)",
      // "Delete Action"
      deleteAction: "Actie verwijderen",
      // "Add Action"
      addNewAction: "Voeg nieuwe actie toe",
      // "Select action..."
      selectedActionCaption: "Selecteer een actie om toe te voegen...",
      // "The logic expression is empty or invalid. Please correct it."
      expressionInvalid: "De logische uitdrukking is leeg of ongeldig. Verbeter dit alstublieft.",
      // "Please fix issues in your action(s)."
      actionInvalid: "Los problemen in uw actie(s) op.",
      // [Auto-translated] "Logical rules are incomplete"
      uncompletedRule_title: "Logische regels zijn onvolledig",
      // [Auto-translated] "You have not completed some of the logical rules. If you leave the tab now, the changes will be lost. Do you still want to leave the tab without completing the changes?"
      uncompletedRule_text: "U hebt een aantal van de logische regels niet voltooid. Als u het tabblad nu verlaat, gaan de wijzigingen verloren. Wilt u het tabblad nog steeds verlaten zonder de wijzigingen te voltooien?",
      // [Auto-translated] "Yes"
      uncompletedRule_apply: "Ja",
      // [Auto-translated] "No, I want to complete the rules"
      uncompletedRule_cancel: "Nee, ik wil de regels invullen"
    }
  },
  // Host application variables
  vp: {
    // [Auto-translated] "Variable preset"
    selectorTitle: "Variabele preset",
    // [Auto-translated] "None"
    noPreset: "Geen enkele",
    // [Auto-translated] "View variable values"
    view: "Bekijk variabelewaarden",
    // [Auto-translated] "Variable values"
    viewTitle: "Variabele waarden",
    // [Auto-translated] "Manage presets"
    edit: "Beheer presets",
    // [Auto-translated] "Variable Presets"
    editorTitle: "Variabele voorinstellingen",
    // [Auto-translated] "Preset"
    presetName: "Preset",
    // [Auto-translated] "Description"
    presetDescription: "Beschrijving",
    // [Auto-translated] "Add preset"
    addPreset: "Voeg preset toe",
    // [Auto-translated] "New preset"
    newPresetName: "Nieuwe preset",
    // [Auto-translated] "Delete preset"
    deletePreset: "Verwijder de preset",
    // [Auto-translated] "Back"
    back: "Achteruit",
    // [Auto-translated] "A preset with this name already exists"
    presetNameIsNotUnique: "Er bestaat al een preset met deze naam",
    // [Auto-translated] "Enter a preset name"
    presetNameIsEmpty: "Voer een vooraf ingestelde naam in",
    // [Auto-translated] "Preset"
    listNameColumn: "Preset",
    // [Auto-translated] "Description"
    listDescriptionColumn: "Beschrijving"
  },
  // AI assistant for expressions and conditions
  aiex: {
    // [Auto-translated] "Expression Assistant"
    title: "Expressieassistent",
    // [Auto-translated] "Write with AI"
    actionTitle: "Schrijf met AI",
    // [Auto-translated] "Describe what the expression should do"
    promptTitle: "Beschrijf wat de uitdrukking moet doen",
    // [Auto-translated] "For example: show this question when the respondent is 18 or older"
    promptPlaceholder: "Bijvoorbeeld: toon deze vraag wanneer de respondent 18 jaar of ouder is",
    // [Auto-translated] "Describe the condition in words"
    promptLineTitle: "Beschrijf de aandoening in woorden",
    // [Auto-translated] "Generate"
    generate: "Genereren",
    // [Auto-translated] "Refine"
    refine: "Verfijnen",
    // [Auto-translated] "Explain"
    explain: "Leg het uit",
    // [Auto-translated] "Stop"
    stop: "Stop",
    // [Auto-translated] "Accept"
    accept: "Accepteer",
    // [Auto-translated] "Reject"
    reject: "Weiger",
    // [Auto-translated] "Apply fix: {0}"
    applyFix: "Apply fix: {0}",
    // [Auto-translated] "Current expression"
    currentExpression: "Huidige uitdrukking",
    // [Auto-translated] "Suggested expression"
    newExpression: "Voorgestelde uitdrukking",
    // [Auto-translated] "Reads as"
    readsAs: "Luidt als volgt",
    // [Auto-translated] "The assistant's explanation"
    explanation: "De uitleg van de assistent",
    // [Auto-translated] "Check results"
    findings: "Controleer de resultaten",
    // [Auto-translated] "Error"
    severityError: "Fout",
    // [Auto-translated] "Warning"
    severityWarning: "Waarschuwing",
    // [Auto-translated] "Info"
    severityInfo: "Info",
    // [Auto-translated] "in \"{0}\""
    inAction: "In \"{0}\"",
    // [Auto-translated] "Describe the expression and select Generate."
    statusReady: "Beschrijf de expressie en selecteer Genereren.",
    // [Auto-translated] "Waiting for the assistant..."
    statusLoading: "Wachten op de assistent...",
    // [Auto-translated] "The request was cancelled."
    statusCancelled: "Het verzoek werd geannuleerd.",
    // [Auto-translated] "The assistant reported: {0}"
    statusError: "De assistent meldde: {0}",
    // [Auto-translated] "The assistant did not suggest an expression."
    statusEmpty: "De assistent maakte geen uitdrukking.",
    // [Auto-translated] "Review the suggested expression."
    statusReview: "Bekijk de voorgestelde uitdrukking.",
    // [Auto-translated] "The assistant explained the current expression."
    statusExplained: "De assistent legde de huidige uitdrukking uit.",
    // [Auto-translated] "The suggested expression has errors and cannot be accepted."
    blockedByErrors: "De voorgestelde uitdrukking bevat fouten en kan niet worden geaccepteerd.",
    // [Auto-translated] "The suggested expression could not be checked for every place it is written to, so it cannot be accepted."
    notChecked: "De voorgestelde uitdrukking kon niet voor elke plek worden gecontroleerd waar deze naartoe geschreven is, dus deze kan niet worden geaccepteerd.",
    // [Auto-translated] "Add an action to the rule before asking the assistant."
    noActions: "Voeg een actie toe aan de regel voordat je het aan de assistent vraagt.",
    // [Auto-translated] "The first suggestion had errors and was corrected automatically."
    fixedAutomatically: "De eerste suggestie bevatte fouten en werd automatisch gecorrigeerd."
  },
  // Property Editors
  pe: {
    panel: {
      // [Auto-translated] "Panel name"
      name: "Naam van het paneel",
      // [Auto-translated] "Panel title"
      title: "Titel van het paneel",
      // [Auto-translated] "Panel description"
      description: "Beschrijving van het paneel",
      // [Auto-translated] "Make the panel visible if"
      visibleIf: "Maak het paneel zichtbaar als",
      // [Auto-translated] "Make the panel required if"
      requiredIf: "Maak het paneel vereist als",
      // [Auto-translated] "Question order within the panel"
      questionOrder: "Volgorde van de vragen binnen het panel",
      // [Auto-translated] "Move the panel to page"
      page: "Het deelvenster naar pagina verplaatsen",
      // [Auto-translated] "Display the panel on a new line"
      startWithNewLine: "Het paneel op een nieuwe regel weergeven",
      // [Auto-translated] "Panel collapse state"
      state: "Status van paneel samenvouwen",
      // [Auto-translated] "Inline panel width"
      width: "Breedte inline paneel",
      // [Auto-translated] "Minimum panel width"
      minWidth: "Minimale paneelbreedte",
      // [Auto-translated] "Maximum panel width"
      maxWidth: "Maximale paneelbreedte",
      // [Auto-translated] "Number this panel"
      showNumber: "Nummer dit paneel"
    },
    panellayoutcolumn: {
      // [Auto-translated] "Effective width, %"
      effectiveWidth: "Effectieve breedte, %",
      // [Auto-translated] "Question title width, px"
      questionTitleWidth: "Breedte van de vraagtitel, px"
    },
    paneldynamic: {
      // [Auto-translated] "Panel name"
      name: "Naam van het paneel",
      // [Auto-translated] "Panel title"
      title: "Titel van het paneel",
      // [Auto-translated] "Panel description"
      description: "Beschrijving van het paneel",
      // [Auto-translated] "Entry display mode"
      displayMode: "Weergavemodus bij binnenkomst",
      // [Auto-translated] "Make the panel visible if"
      visibleIf: "Maak het paneel zichtbaar als",
      // [Auto-translated] "Make the panel required if"
      requiredIf: "Maak het paneel vereist als",
      // [Auto-translated] "Move the panel to page"
      page: "Het deelvenster naar pagina verplaatsen",
      // [Auto-translated] "Display the panel on a new line"
      startWithNewLine: "Het paneel op een nieuwe regel weergeven",
      // [Auto-translated] "Panel collapse state"
      state: "Status van paneel samenvouwen",
      // [Auto-translated] "Inline panel width"
      width: "Inline paneelbreedte",
      // [Auto-translated] "Minimum panel width"
      minWidth: "Minimale paneelbreedte",
      // [Auto-translated] "Maximum panel width"
      maxWidth: "Maximale paneelbreedte",
      // [Auto-translated] "Confirm entry removal"
      confirmDelete: "Bevestig de verwijdering van de invoer",
      // [Auto-translated] "Entry description pattern"
      templateDescription: "Patroon invoerbeschrijving",
      // [Auto-translated] "Entry title pattern"
      templateTitle: "Patroon voor de titel van het item",
      // [Auto-translated] "Entry title placeholder"
      templateTitlePlaceholder: "Plaatshouder voor de inschrijftitel",
      // [Auto-translated] "Empty panel text"
      noEntriesText: "Lege paneeltekst",
      // [Auto-translated] "Tab title pattern"
      templateTabTitle: "Patroon voor tabbladtitel",
      // [Auto-translated] "Tab title placeholder"
      tabTitlePlaceholder: "Tijdelijke aanduiding voor tabtitel",
      // [Auto-translated] "Make an individual entry visible if"
      templateVisibleIf: "Maak een individuele invoer zichtbaar als",
      // [Auto-translated] "Number the panel"
      showNumber: "Nummer het paneel",
      // [Auto-translated] "Panel title alignment"
      titleLocation: "Uitlijning van paneeltitels",
      // [Auto-translated] "Panel description alignment"
      descriptionLocation: "Uitlijning van paneelbeschrijving",
      // [Auto-translated] "Question title alignment"
      templateQuestionTitleLocation: "Uitlijning van vraagtitel",
      // [Auto-translated] "Question title width"
      templateQuestionTitleWidth: "Breedte van de vraagtitel",
      // [Auto-translated] "Error message alignment"
      templateErrorLocation: "Uitlijning van foutmeldingen",
      // [Auto-translated] "New entry location"
      newPanelPosition: "Nieuwe ingangslocatie",
      // [Auto-translated] "Entries per page"
      pageSize: "Vermeldingen per pagina",
      // [Auto-translated] "Allow users to sort entries"
      allowSort: "Laat gebruikers de vermeldingen sorteren",
      // [Auto-translated] "Prevent duplicate responses in the following question"
      keyName: "Voorkom dubbele antwoorden op de volgende vraag"
    },
    question: {
      // [Auto-translated] "Question name"
      name: "Naam van de vraag",
      // [Auto-translated] "Question title"
      title: "Titel van de vraag",
      // [Auto-translated] "Question description"
      description: "Beschrijving van de vraag",
      // [Auto-translated] "Show the title and description"
      showTitle: "Toon de titel en beschrijving",
      // [Auto-translated] "Make the question visible if"
      visibleIf: "Maak de vraag zichtbaar als",
      // [Auto-translated] "Make the question required if"
      requiredIf: "Maak de vraag verplicht als",
      // [Auto-translated] "Move the question to page"
      page: "Verplaats de vraag naar pagina",
      // [Auto-translated] "Question box collapse state"
      state: "Samenvouwen van vragenvak",
      // [Auto-translated] "Number this question"
      showNumber: "Nummer deze vraag",
      // [Auto-translated] "Question title alignment"
      titleLocation: "Uitlijning van vraagtitels",
      // [Auto-translated] "Question description alignment"
      descriptionLocation: "Uitlijning van vraagbeschrijvingen",
      // [Auto-translated] "Error message alignment"
      errorLocation: "Uitlijning van foutmeldingen",
      // [Auto-translated] "Increase the inner indent"
      indent: "Vergroot de binnenste inkeping",
      // [Auto-translated] "Inline question width"
      width: "Breedte inline vraag",
      // [Auto-translated] "Minimum question width"
      minWidth: "Minimale vraagbreedte",
      // [Auto-translated] "Maximum question width"
      maxWidth: "Maximale vraagbreedte",
      // [Auto-translated] "Update input field value"
      textUpdateMode: "Invoerveldwaarde bijwerken"
    },
    signaturepad: {
      // [Auto-translated] "Signature area width"
      signatureWidth: "Breedte van het signatuurgebied",
      // [Auto-translated] "Signature area height"
      signatureHeight: "Hoogte van het kenmerkende gebied",
      // [Auto-translated] "Auto-scale the signature area"
      signatureAutoScaleEnabled: "Het handtekeninggebied automatisch schalen",
      // [Auto-translated] "Show a placeholder within signature area"
      showPlaceholder: "Een tijdelijke aanduiding weergeven in het ondertekeningsgebied",
      // [Auto-translated] "Placeholder text"
      placeholder: "Tijdelijke aanduiding voor tekst",
      // [Auto-translated] "Placeholder text in read-only or preview mode"
      placeholderReadOnly: "Tijdelijke tekst in de modus Alleen-lezen of voorvertoning",
      // [Auto-translated] "Show the Clear button within signature area"
      allowClear: "Toon de knop Wissen in het handtekeninggebied",
      // [Auto-translated] "Minimum stroke width"
      penMinWidth: "Minimale lijndikte",
      // [Auto-translated] "Maximum stroke width"
      penMaxWidth: "Maximale lijnbreedte",
      // [Auto-translated] "Stroke color"
      penColor: "Kleur van de lijn"
    },
    comment: {
      // [Auto-translated] "Input field height (in lines)"
      rows: "Hoogte invoerveld (in lijnen)"
    },
    // "Question numbering"
    showQuestionNumbers: "Toon vraagnummers",
    // "Question indexing type"
    questionStartIndex: "Eerste vraag (1, 2 or 'A', 'a')",
    expression: {
      // [Auto-translated] "Expression name"
      name: "Naam van expressie",
      // [Auto-translated] "Expression title"
      title: "Titel van expressie",
      // [Auto-translated] "Expression description"
      description: "Beschrijving van expressie",
      // [Auto-translated] "Expression"
      expression: "Uitdrukking"
    },
    trigger: {
      // [Auto-translated] "Expression"
      expression: "Uitdrukking"
    },
    calculatedvalue: {
      // [Auto-translated] "Expression"
      expression: "Uitdrukking"
    },
    filter: {
      // [Auto-translated] "Question to filter"
      targetQuestion: "Vraag om te filteren",
      // [Auto-translated] "Filter fields"
      fields: "Filtervelden",
      // [Auto-translated] "Show quick filters"
      showQuickFilters: "Snelle filters weergeven",
      // [Auto-translated] "Show search bar"
      showSearchBar: "Zoekbalk weergeven",
      // [Auto-translated] "Fields to search"
      searchFields: "Velden om te doorzoeken",
      // [Auto-translated] "Search placeholder text"
      searchPlaceholder: "Zoek plaatsaanduidingstekst",
      // [Auto-translated] "Show the All Filters button"
      showAllFiltersButton: "De knop Alle filters weergeven",
      // [Auto-translated] "Filter presets"
      presets: "Filterpresets",
      // [Auto-translated] "Default preset"
      defaultPreset: "Standaardpreset",
      // [Auto-translated] "Show presets"
      showPresets: "Presets weergeven",
      // [Auto-translated] "Allow users to edit presets"
      allowEditPresets: "Sta gebruikers toe om presets te bewerken",
      // [Auto-translated] "Allow users to add presets"
      allowAddPresets: "Sta gebruikers toe om presets toe te voegen",
      // [Auto-translated] "Allow users to delete presets"
      allowDeletePresets: "Sta gebruikers toe om presets te verwijderen"
    },
    filterpreset: {
      // [Auto-translated] "Preset name"
      name: "Vooraf ingestelde naam",
      // [Auto-translated] "Preset title"
      title: "Vooraf ingestelde titel",
      // [Auto-translated] "Filter expression"
      expression: "Filterexpressie",
      // [Auto-translated] "Allow users to edit this preset"
      allowEdit: "Sta gebruikers toe deze preset te bewerken",
      // [Auto-translated] "Allow users to delete this preset"
      allowDelete: "Sta gebruikers toe deze preset te verwijderen"
    },
    filterfield: {
      // [Auto-translated] "Field name"
      name: "Veldnaam",
      // [Auto-translated] "Field title"
      title: "Veldtitel",
      // [Auto-translated] "Available operators"
      operators: "Beschikbare operators",
      // [Auto-translated] "Show in quick filters"
      showInQuickFilters: "Toon in snelle filters"
    },
    sortcriterion: {
      // [Auto-translated] "Sort by"
      field: "Sorteer op",
      // [Auto-translated] "Order"
      direction: "Orde"
    },
    urlconditionitem: {
      // [Auto-translated] "Expression"
      expression: "Uitdrukking"
    },
    htmlconditionitem: {
      // [Auto-translated] "Expression"
      expression: "Uitdrukking"
    },
    // survey templates
    survey: {
      // [Auto-translated] "Survey title"
      title: "Titel van de enquête",
      // [Auto-translated] "Survey description"
      description: "Beschrijving van de enquête",
      // [Auto-translated] "Make the survey read-only"
      readOnly: "De enquête alleen-lezen maken",
      // [Auto-translated] "Regional formats"
      regionalFormat: "Regionale formats"
    },
    page: {
      // [Auto-translated] "Page name"
      name: "Paginanaam",
      // [Auto-translated] "Page title"
      title: "Titel van de pagina",
      // [Auto-translated] "Page description"
      description: "Pagina beschrijving",
      // [Auto-translated] "Make the page visible if"
      visibleIf: "Maak de pagina zichtbaar als",
      // [Auto-translated] "Make the page required if"
      requiredIf: "Maak de pagina vereist als",
      // [Auto-translated] "Time limit to complete the page"
      timeLimit: "Tijdslimiet om de pagina te voltooien",
      // [Auto-translated] "Question order on the page"
      questionOrder: "Volgorde van vragen op de pagina"
    },
    matrixdropdowncolumn: {
      // [Auto-translated] "Column name"
      name: "Naam van de kolom",
      // [Auto-translated] "Column title"
      title: "Titel van de kolom",
      // [Auto-translated] "Prevent duplicate responses"
      isUnique: "Voorkom dubbele reacties",
      // [Auto-translated] "Column width"
      width: "Kolombreedte",
      // [Auto-translated] "Minimum column width"
      minWidth: "Minimale kolombreedte",
      // [Auto-translated] "Input field height (in lines)"
      rows: "Hoogte invoerveld (in lijnen)",
      // [Auto-translated] "Make the column visible if"
      visibleIf: "Maak de kolom zichtbaar als",
      // [Auto-translated] "Make the column required if"
      requiredIf: "Maak de kolom verplicht als",
      // [Auto-translated] "Each option in a separate column"
      showInMultipleColumns: "Elke optie in een aparte kolom",
      // [Auto-translated] "Allow sorting by this column"
      allowSort: "Sta sortering toe op deze kolom"
    },
    matrixcolumn: {
      // [Auto-translated] "Clear others in the same row"
      isExclusive: "Anderen in dezelfde rij wissen"
    },
    multipletextitem: {
      // [Auto-translated] "Name"
      name: "Naam",
      // [Auto-translated] "Title"
      title: "Titel"
    },
    masksettings: {
      // [Auto-translated] "Save masked value in survey results"
      saveMaskedValue: "Gemaskeerde waarde opslaan in enquêteresultaten"
    },
    regionalformat: {
      // [Auto-translated] "Region"
      locale: "Regio",
      // [Auto-translated] "Date pattern"
      datePattern: "Datumpatroon",
      // [Auto-translated] "Time pattern"
      timePattern: "Tijdpatroon",
      // [Auto-translated] "Decimal separator"
      decimalSeparator: "Decimale scheider",
      // [Auto-translated] "Thousands separator"
      thousandsSeparator: "Duizenden scheider",
      // [Auto-translated] "Currency symbol"
      currencySymbol: "Valutasymbool",
      // [Auto-translated] "Currency pattern"
      currencyPattern: "Valutapatroon"
    },
    patternmask: {
      // [Auto-translated] "Value pattern"
      pattern: "Waardepatroon"
    },
    datetimemask: {
      // [Auto-translated] "Minimum value"
      min: "Minimumwaarde",
      // [Auto-translated] "Maximum value"
      max: "Maximale waarde"
    },
    numericmask: {
      // [Auto-translated] "Allow negative values"
      allowNegativeValues: "Negatieve waarden toestaan",
      // [Auto-translated] "Thousands separator"
      thousandsSeparator: "Scheidingsteken voor duizendtallen",
      // [Auto-translated] "Decimal separator"
      decimalSeparator: "Decimaalteken",
      // [Auto-translated] "Value precision"
      precision: "Waarde precisie",
      // [Auto-translated] "Show trailing zeros"
      showTrailingZeros: "Laat achterliggende nullen zien",
      // [Auto-translated] "Minimum value"
      min: "Minimumwaarde",
      // [Auto-translated] "Maximum value"
      max: "Maximale waarde"
    },
    currencymask: {
      // [Auto-translated] "Currency symbol"
      currencySymbol: "Valutasymbool",
      // [Auto-translated] "Currency pattern"
      currencyPattern: "Valutapatroon"
    },
    // [Auto-translated] "Clear others when selected"
    isExclusive: "Anderen wissen wanneer geselecteerd",
    // [Auto-translated] "Display both text and value"
    showValue: "Geef zowel tekst als waarde weer",
    // [Auto-translated] "Require user to enter a comment"
    isCommentRequired: "Vereisen dat de gebruiker een opmerking invoert",
    // "Display area height"
    imageHeight: "Afbeelding hoogte",
    // "Display area width"
    imageWidth: "Afbeelding breedte",
    // "Join identifier"
    valueName: "Waardenaam",
    // [Auto-translated] "Default display value for dynamic texts"
    defaultDisplayValue: "Standaardweergavewaarde voor dynamische teksten",
    // [Auto-translated] "Label alignment"
    rateDescriptionLocation: "Etiket uitlijnen",
    // [Auto-translated] "Cell error message alignment"
    cellErrorLocation: "Uitlijning van celfoutmeldingen",
    // [Auto-translated] "Enabled"
    enabled: "Ingeschakeld",
    // [Auto-translated] "Disabled"
    disabled: "Invalide",
    // [Auto-translated] "Inherit"
    inherit: "Erven",
    // [Auto-translated] "Clear"
    clear: "Verwijder alles",
    // [Auto-translated] "Set"
    set: "Set",
    // [Auto-translated] "Change"
    change: "Veranderen",
    // [Auto-translated] "Close"
    close: "Sluiten",
    // "Delete"
    delete: "Verwijderen",
    // "Add New"
    addNew: "Nieuwe toevoegen",
    // "Click to add an item..."
    addItem: "Klik om een item toe te voegen...",
    // [Auto-translated] "Click to remove the item..."
    removeItem: "Klik om het item te verwijderen...",
    // [Auto-translated] "Add {0}"
    addItemAriaLabel: "Voeg {0} toe",
    // [Auto-translated] "Remove {0}"
    removeItemAriaLabel: "Verwijder {0}",
    // [Auto-translated] "Drag the item"
    dragItem: "Sleep het item",
    // [Auto-translated] "Expand nested choices"
    expandNestedChoices: "Breid geneste keuzes uit",
    // [Auto-translated] "Collapse nested choices"
    collapseNestedChoices: "Collapse geneste keuzes",
    // [Auto-translated] "Expand nested choices of {0}"
    expandNestedChoicesAriaLabel: "Breid geneste keuzes uit {0}",
    // [Auto-translated] "Collapse nested choices of {0}"
    collapseNestedChoicesAriaLabel: "Collapse geneste keuzes van {0}",
    // [Auto-translated] "Show description"
    showDescription: "Beschrijving van de show",
    // [Auto-translated] "Hide description"
    hideDescription: "Beschrijving verbergen",
    // "Edit"
    edit: "Bewerk",
    // [Auto-translated] "Done"
    doneEditing: "Klaar",
    // [Auto-translated] "Value is empty"
    emptyValue: "Waarde is leeg",
    // "Manual Entry"
    fastEntry: "Snelle toegang",
    // [Auto-translated] "Value '{0}' is not unique"
    fastEntryNonUniqueError: "Waarde '{0}' is niet uniek",
    // [Auto-translated] "Please limit the number of items from {0} to {1}"
    fastEntryChoicesCountError: "Beperk het aantal objecten van {0} tot {1}",
    // [Auto-translated] "Please enter at least {0} items"
    fastEntryChoicesMinCountError: "Voer ten minste {0} objecten in",
    // [Auto-translated] "Enter the list of choice options and their IDs in the following format:\n\nid|option\n\nA choice option ID is not visible to respondents and can be used in conditional rules."
    fastEntryPlaceholder: "Voer de lijst met keuzeopties en hun ID's in de volgende indeling in:\n\nid|optie\n\nEen keuzeoptie-id is niet zichtbaar voor respondenten en kan worden gebruikt in voorwaardelijke regels.",
    // "Please select the action"
    conditionActionEmpty: "Selecteer de actie",
    // "Select a question..."
    conditionSelectQuestion: "Selecteer vraag...",
    // "Select a page..."
    conditionSelectPage: "Selecteer pagina...",
    // "Select a panel..."
    conditionSelectPanel: "Selecteer paneel...",
    // "Press ctrl+space to get expression completion hint"
    aceEditorHelp: "Druk op Ctrl+spatiebalk om een hint voor het voltooien van een uitdrukking te krijgen",
    // "Review before submit"
    showPreviewBeforeComplete: "Voorbeeldweergave voor afronden",
    // [Auto-translated] "Enabled by a condition"
    overridingPropertyPrefix: "Ingeschakeld door een voorwaarde",
    // [Auto-translated] "Reset"
    resetToDefaultCaption: "Terugstellen",
    // "Please enter a value"
    propertyIsEmpty: "Voer alstublieft een waarde in",
    // [Auto-translated] "Please enter a unique value"
    propertyIsNoUnique: "Voer een unieke waarde in",
    // "Please enter a unique name"
    propertyNameIsNotUnique: "Voer een unieke naam in",
    // "Do not use reserved words: \"item\", \"choice\", \"panel\", \"row\"."
    propertyNameIsIncorrect: "Gebruik geen gereserveerde woorden: \"item\", \"keuze\", \"paneel\", \"rij\".",
    // "You don't have any items yet"
    listIsEmpty: "Voeg een nieuw item toe",
    // [Auto-translated] "No choices"
    "listIsEmpty@choices": "Geen keuzes",
    // [Auto-translated] "No custom rating values"
    "listIsEmpty@rateValues": "Geen aangepaste beoordelingswaarden",
    // [Auto-translated] "No custom labels"
    "listIsEmpty@customLabels": "Geen aangepaste labels",
    // [Auto-translated] "No areas"
    "listIsEmpty@areas": "Geen gebieden",
    // [Auto-translated] "No columns"
    "listIsEmpty@columns": "Geen kolommen",
    // [Auto-translated] "No layout columns"
    "listIsEmpty@gridLayoutColumns": "Geen layoutkolommen",
    // [Auto-translated] "No rows"
    "listIsEmpty@rows": "Geen rijen",
    // [Auto-translated] "No validation rules"
    "listIsEmpty@validators": "Geen validatieregels",
    // [Auto-translated] "No custom variables"
    "listIsEmpty@calculatedValues": "Geen aangepaste variabelen",
    // [Auto-translated] "No triggers"
    "listIsEmpty@triggers": "Geen triggers",
    // [Auto-translated] "No conditional markup"
    "listIsEmpty@completedHtmlOnCondition": "Geen voorwaardelijke markup",
    // [Auto-translated] "No links"
    "listIsEmpty@navigateToUrlOnCondition": "Geen links",
    // [Auto-translated] "No pages"
    "listIsEmpty@pages": "Geen pagina's",
    // [Auto-translated] "No sort levels"
    "listIsEmpty@sortCriteria": "Geen sort-levels",
    // [Auto-translated] "No presets"
    "listIsEmpty@filterPresets": "Geen presets",
    // [Auto-translated] "No fields"
    "listIsEmpty@filterFields": "Geen velden",
    // [Auto-translated] "Add choice"
    "addNew@choices": "Voeg keuze toe",
    // [Auto-translated] "Add rating value"
    "addNew@rateValues": "Waarde toevoegen",
    // [Auto-translated] "Add label"
    "addNew@customLabels": "Label toevoegen",
    // [Auto-translated] "Add area"
    "addNew@areas": "Voeg gebied toe",
    // [Auto-translated] "Add column"
    "addNew@columns": "Voeg kolom toe",
    // [Auto-translated] "Add row"
    "addNew@rows": "Voeg rij toe",
    // [Auto-translated] "Add rule"
    "addNew@validators": "Regel toevoegen",
    // [Auto-translated] "Add variable"
    "addNew@calculatedValues": "Variabele toevoegen",
    // [Auto-translated] "Add trigger"
    "addNew@triggers": "Voeg trigger toe",
    // [Auto-translated] "Add markup"
    "addNew@completedHtmlOnCondition": "Voeg markup toe",
    // [Auto-translated] "Add link"
    "addNew@navigateToUrlOnCondition": "Link toevoegen",
    // [Auto-translated] "Add page"
    "addNew@pages": "Pagina toevoegen",
    // [Auto-translated] "Add sort level"
    "addNew@sortCriteria": "Voeg sorteerniveau toe",
    // [Auto-translated] "Add preset"
    "addNew@filterPresets": "Preset toevoegen",
    // [Auto-translated] "Add field"
    "addNew@filterFields": "Veld toevoegen",
    // "Value"
    value: "Waarde",
    // "Text"
    text: "Tekst",
    // "Image or video file URL"
    imageLink: "Afbeeldingslink",
    // [Auto-translated] "URL"
    url: "URL",
    // "Path to data"
    path: "Pad",
    choicesbyurl: {
      // [Auto-translated] "Web service URL"
      url: "URL van de webservice",
      // [Auto-translated] "Get value to store from the following property"
      valueName: "Haal waarde op om op te slaan uit de volgende eigenschap"
    },
    // "Get value to display from the following property"
    titleName: "Titel",
    // [Auto-translated] "Get file URLs from the following property"
    imageLinkName: "Bestands-URL's ophalen van de volgende eigenschap",
    // "Accept empty response"
    allowEmptyResponse: "Leeg respons toestaan",
    // "Survey Title"
    surveyTitlePlaceholder: "Voer de enquêtetitel hier in",
    // "Page {num}"
    pageTitlePlaceholder: "Voer hier de paginatitel in",
    // [Auto-translated] "Panel Title"
    panelTitlePlaceholder: "Paneltitel",
    // [Auto-translated] "Start Page"
    startPageTitlePlaceholder: "Startpagina",
    // "Description"
    descriptionPlaceholder: "Voer een omschrijving in",
    // "Description"
    surveyDescriptionPlaceholder: "Voer een onderzoeksbeschrijving in",
    // "Description"
    pageDescriptionPlaceholder: "Voer een paginabeschrijving in",
    // [Auto-translated] "Wrap choices"
    textWrapEnabled: "Wrap-keuzes",
    // "Enable the \"Other\" option"
    showOtherItem: "De optie 'Anders' tonen",
    // "Rename the \"Other\" option"
    otherText: "Titel 'Anders:'-optie",
    // "Enable the \"None\" option"
    showNoneItem: "De optie 'Geen' tonen",
    // [Auto-translated] "Enable the \"Refuse to Answer\" option"
    showRefuseItem: "Schakel de optie \"Weigeren te antwoorden\" in",
    // [Auto-translated] "Enable the \"Don't Know\" option"
    showDontKnowItem: "Schakel de optie \"Niet weten\" in",
    // "Rename the \"None\" option"
    noneText: "Titel 'Geen'-optie",
    // "Enable the \"Select All\" option"
    showSelectAllItem: "Heeft de 'Alles selecteren'-optie",
    // "Rename the \"Select All\" option"
    selectAllText: "Titel 'Alles selecteren'-optie",
    // "Minimum value for auto-generated items"
    choicesMin: "Minimumwaarde voor automatisch gegenereerde items",
    // "Maximum value for auto-generated items"
    choicesMax: "Maximale waarde voor automatisch gegenereerde items",
    // "Step value for auto-generated items"
    choicesStep: "Het verschil tussen automatisch gegenereerde items",
    // "Name"
    name: "Naam",
    // "Title"
    title: "Titel",
    // "Cell input type"
    cellType: "Celtype",
    // "Column count"
    colCount: "Kolom tellen",
    // "Choice order"
    choicesOrder: "Volgorde opties",
    // [Auto-translated] "Allow custom choices"
    allowCustomChoices: "Aangepaste keuzes toestaan",
    // [Auto-translated] "\"Create Custom Choice\" command text"
    createCustomChoiceText: "Commandotekst \"Create Custom Choice\"",
    // "Visible"
    visible: "Is zichtbaar?",
    // "Required"
    isRequired: "Is verplicht?",
    // [Auto-translated] "Require a positive answer"
    requireTrue: "Vraag naar een positief antwoord",
    // [Auto-translated] "Mark as required"
    markRequired: "Markeren zoals vereist",
    // [Auto-translated] "Remove the required mark"
    removeRequiredMark: "Verwijder de vereiste markering",
    // "Require an answer in each row"
    eachRowRequired: "Antwoord vereisen voor alle rijen",
    // [Auto-translated] "Prevent duplicate responses in rows"
    eachRowUnique: "Voorkom dubbele antwoorden in rijen",
    // "Error message for required questions"
    requiredErrorText: "Tekst bij niet-ingevulde verplichte vraag",
    // [Auto-translated] "Error message when Yes is required"
    requireTrueErrorText: "Foutmelding wanneer Ja vereist is",
    // "Display the question on a new line"
    startWithNewLine: "Beginnen met een nieuwe regel?",
    // "Rows"
    rows: "Aantal rijen",
    // "Columns"
    cols: "Kolom tellen",
    // "Placeholder text within input field"
    placeholder: "Hulptekst",
    // "Show preview area"
    showPreview: "Toon voorbeeldgebied",
    // "Store file content in JSON result as text"
    storeDataAsText: "Bewaar bestandsinhoud in JSON-resultaat als tekst",
    // "Maximum file size (in bytes)"
    maxSize: "Maximale bestandsgrootte in bytes",
    // [Auto-translated] "Maximum number of files"
    maxFiles: "Maximaal aantal bestanden",
    // "Row count"
    rowCount: "Aantal rijen",
    // [Auto-translated] "Rows per page"
    pageSize: "Rijen per pagina",
    // [Auto-translated] "Allow users to sort rows"
    allowSort: "Laat gebruikers rijen sorteren",
    // [Auto-translated] "Maximum sort levels"
    maxSortLevel: "Maximale sorteerniveaus",
    // [Auto-translated] "Default sort order"
    sortCriteria: "Standaard sorteervolgorde",
    // [Auto-translated] "Show sort bar"
    showSortBar: "Showsorteerbalk",
    // "Columns layout"
    columnLayout: "Kolommen layout",
    // "\"Add Row\" button alignment"
    addRowButtonLocation: "Voeg de locatie van de rijknop toe",
    // [Auto-translated] "Transpose rows to columns"
    transposeData: "Rijen transponeren naar kolommen",
    // "\"Add Row\" button text"
    addRowText: "Voeg tekst van de rijknop toe",
    // "\"Remove Row\" button text"
    removeRowText: "Verwijder de tekst van de rijknop",
    // [Auto-translated] "Input field title pattern"
    singleInputTitleTemplate: "Titelpatroon invoerveld",
    // "Minimum rating value"
    rateMin: "Minimumtarief",
    // "Maximum rating value"
    rateMax: "Maximaal tarief",
    // "Step value"
    rateStep: "Beoordeel stap",
    // "Minimum value label"
    minRateDescription: "Beschrijving minimumtarief",
    // "Maximum value label"
    maxRateDescription: "Maximale tariefomschrijving",
    // "Input type"
    inputType: "Invoertype",
    // "Default Answer"
    defaultValue: "Standaardwaarde",
    // "Default texts"
    cellsDefaultRow: "Standaard celteksten",
    // "Maximum character limit"
    maxLength: "Maximale lengte",
    // [Auto-translated] "and"
    and: "en",
    // [Auto-translated] "or"
    or: "of",
    // "Remove"
    remove: "Verwijderen",
    // "Add Condition"
    addCondition: "Voorwaarde toevoegen",
    // [Auto-translated] "Select a question to start configuring conditions."
    emptyLogicPopupMessage: "Selecteer een vraag om te beginnen met het configureren van voorwaarden.",
    // [Auto-translated] "If"
    if: "Als",
    // [Auto-translated] "then"
    then: "dan",
    // [Auto-translated] "Target question"
    setToName: "Doelvraag",
    // [Auto-translated] "Question to copy answer from"
    fromName: "Vraag om het antwoord van te kopiëren",
    // [Auto-translated] "Question to skip to"
    gotoName: "Vraag om naar over te slaan",
    // [Auto-translated] "Rule is incorrect"
    ruleIsNotSet: "Regel is onjuist",
    // [Auto-translated] "Add to the survey results"
    includeIntoResult: "Toevoegen aan de enquêteresultaten",
    // [Auto-translated] "Calculate only on survey completion"
    calculateOnComplete: "Bereken alleen op basis van het voltooien van het onderzoek",
    // "Make the title and description visible"
    showTitle: "Titel weergeven/verbergen",
    // "Select a survey language"
    locale: "Standaardtaal",
    // "Select device type"
    simulator: "Kies apparaat",
    // "Switch to landscape orientation"
    landscapeOrientation: "Landschap",
    // [Auto-translated] "Switch to portrait orientation"
    portraitOrientation: "Overschakelen naar staande stand",
    // "Clear hidden question values"
    clearInvisibleValues: "Wis onzichtbare waarden",
    // "Limit to one response"
    cookieName: "Cookienaam (zodat enquête slechts éénmalig wordt ingevuld)",
    // "Auto-save survey progress on page change"
    partialSendEnabled: "Antwoorden opslaan bij pagina-overgang",
    // "Save the \"Other\" option value as a separate property"
    storeOthersAsComment: "Sla de waarde van 'anderen' op in een apart veld",
    // "Show page titles"
    showPageTitles: "Toon paginatitels",
    // "Show page numbers"
    showPageNumbers: "Toon paginanummers",
    // "\"Previous Page\" button text"
    pagePrevText: "Knoptitel 'Vorige pagina'",
    // "\"Next Page\" button text"
    pageNextText: "Knoptitel 'Volgende pagina'",
    // "\"Complete Survey\" button text"
    completeText: "Knoptitel 'Afronden'",
    // "\"Review Answers\" button text"
    previewText: "Knoptitel 'Voorbeeldweergave'",
    // [Auto-translated] "Show the preview page in navigation"
    showPreviewInNavigation: "Toon de previewpagina in navigatie",
    // [Auto-translated] "Preview page title in navigation"
    previewNavigationTitle: "Paginatitel bekijken in navigatie",
    // "\"Edit Answer\" button text"
    editText: "Knoptitel 'Bewerken'",
    // "\"Start Survey\" button text"
    startSurveyText: "Knoptitel 'Starten'",
    // "Show navigation buttons"
    showNavigationButtons: "Navigatieknoppen weergeven (standaardnavigatie)",
    // [Auto-translated] "Navigation buttons alignment"
    navigationButtonsLocation: "Uitlijning van navigatieknoppen",
    // "Show the \"Previous Page\" button"
    showPrevButton: "Toon knop 'Vorige pagina' (gebruiker kan terugkeren)",
    // "First page is a start page"
    firstPageIsStartPage: "De eerste pagina in de enquête is een startpagina",
    // "Show the \"Thank You\" page"
    showCompletePage: "Toon bij afronden deze HTML-code",
    // "Auto-advance to the next page"
    autoAdvanceEnabled: "Na alle vragen automatisch naar volgende pagina gaan",
    // [Auto-translated] "Complete the survey automatically"
    autoAdvanceAllowComplete: "Vul de enquête automatisch in",
    // "Show the progress bar"
    showProgressBar: "Toon voortgangsbalk",
    // [Auto-translated] "Progress bar alignment"
    progressBarLocation: "Uitlijning van de voortgangsbalk",
    // "Question title alignment"
    questionTitleLocation: "Plek vraagtitel",
    // "Question title width"
    questionTitleWidth: "Breedte van de vraagtitel",
    // "Required symbol(s)"
    requiredMark: "Symbool(en) verplichte vraag",
    // "Question title template, default is: '{no}. {require} {title}'"
    questionTitleTemplate: "Vraagtitelsjabloon, standaard is: '{no}. {vereisen} {titel}'",
    // "Error message alignment"
    questionErrorLocation: "Plek vraagfoutmelding",
    // "Focus first question on a new page"
    autoFocusFirstQuestion: "Op volgende pagina focus op de eerste vraag zetten",
    // [Auto-translated] "Enable choice shortcuts"
    choiceShortcutsEnabled: "Schakel keuzesnelkoppelingen in",
    // [Auto-translated] "Show formatting toolbar"
    toolbarVisibility: "Opmaakbalk weergeven",
    // [Auto-translated] "Show keyboard hints"
    showKeyboardHints: "Toon toetsenbordhints",
    // "Question order"
    questionOrder: "Volgorde elementen op pagina",
    // "Time limit to complete the survey"
    timeLimit: "Maximale tijd om de enquête te voltooien",
    // "Time limit to complete one page"
    timeLimitPerPage: "Maximale tijd om een pagina in de enquête te voltooien",
    // [Auto-translated] "Use a timer"
    showTimer: "Gebruik een timer",
    // "Timer alignment"
    timerLocation: "Toon timerpaneel",
    // "Timer mode"
    timerInfoMode: "Modus timerpaneel",
    // "Enable entry addition"
    allowAddPanel: "Sta het toevoegen van een paneel toe",
    // "Enable entry removal"
    allowRemovePanel: "Laat het verwijderen van het paneel toe",
    // "\"Add Entry\" button text"
    addPanelText: "Paneeltekst toevoegen",
    // "\"Remove Entry\" button text"
    removePanelText: "Paneeltekst verwijderen",
    // "Show all elements on one page"
    isSinglePage: "Toon alle elementen op één pagina",
    // "HTML markup"
    html: "Html",
    // [Auto-translated] "Answer"
    setValue: "Antwoorden",
    // [Auto-translated] "Storage format"
    dataFormat: "Opslag formaat",
    // [Auto-translated] "Enable row addition"
    allowAddRows: "Rij toevoegen inschakelen",
    // [Auto-translated] "Enable row removal"
    allowRemoveRows: "Rij verwijderen inschakelen",
    // [Auto-translated] "Enable row reordering"
    allowRowReorder: "Rij herschikken inschakelen",
    // [Auto-translated] "Does not apply if you specify the exact display area width or height."
    responsiveImageSizeHelp: "Is niet van toepassing als u de exacte breedte of hoogte van het weergavegebied opgeeft.",
    // [Auto-translated] "Minimum display area width"
    minImageWidth: "Minimale breedte van het weergavegebied",
    // [Auto-translated] "Maximum display area width"
    maxImageWidth: "Maximale breedte van het weergavegebied",
    // [Auto-translated] "Minimum display area height"
    minImageHeight: "Minimale hoogte van het weergavegebied",
    // [Auto-translated] "Maximum display area height"
    maxImageHeight: "Maximale hoogte van het weergavegebied",
    // "Minimum value"
    minValue: "Minimale waarde",
    // "Maximum value"
    maxValue: "Maximale waarde",
    // [Auto-translated] "Case insensitive"
    caseInsensitive: "Hoofdlettergevoelig",
    // "Minimum length (in characters)"
    minLength: "Minimale lengte",
    // "Allow digits"
    allowDigits: "Cijfers toestaan",
    // "Minimum count"
    minCount: "Minimum aantal",
    // "Maximum count"
    maxCount: "Maximale telling",
    // "Regular expression"
    regex: "Reguliere expressie",
    surveyvalidator: {
      // [Auto-translated] "Notification message for invalid input"
      text: "Melding voor ongeldige invoer",
      // [Auto-translated] "Valid when"
      expression: "Geldig wanneer",
      // [Auto-translated] "Notification type"
      notificationType: "Type melding",
      // [Auto-translated] "Maximum length (in characters)"
      maxLength: "Maximale lengte (in tekens)"
    },
    // "Total row header"
    totalText: "Totale tekst",
    // "Aggregation method"
    totalType: "Totaal type",
    // "Total value expression"
    totalExpression: "Totale expressie",
    // "Total value display format"
    totalDisplayStyle: "Totale weergavestijl",
    // "Currency"
    totalCurrency: "Totale valuta",
    // "Formatted string"
    totalFormat: "Totaal formaat",
    // [Auto-translated] "Survey logo"
    logo: "Enquête logo",
    // [Auto-translated] "Survey layout"
    questionsOnPageMode: "Enquête lay-out",
    // "Restrict answer length"
    maxTextLength: "Maximale tekstlengte",
    // "Restrict comment length"
    maxCommentLength: "Maximale tekstlengte optie 'Anders:'",
    // [Auto-translated] "Comment area height (in lines)"
    commentAreaRows: "Hoogte commentaargebied (in lijnen)",
    // [Auto-translated] "Auto-expand text areas"
    autoGrowComment: "Tekstgebieden automatisch uitvouwen",
    // [Auto-translated] "Allow users to resize text areas"
    allowResizeComment: "Gebruikers toestaan het formaat van tekstgebieden te wijzigen",
    // "Update input field values"
    textUpdateMode: "Modus tekstvernieuwing",
    // [Auto-translated] "Input mask type"
    maskType: "Type invoermasker",
    // "Set focus on the first invalid answer"
    autoFocusFirstError: "Focus op eerste fout zetten",
    // [Auto-translated] "Run validation"
    checkErrorsMode: "Validatie uitvoeren",
    // [Auto-translated] "Validate empty fields on lost focus"
    validateVisitedEmptyFields: "Lege velden valideren bij verloren focus",
    // [Auto-translated] "Redirect to an external link after submission"
    navigateToUrl: "Omleiden naar een externe link na indiening",
    // [Auto-translated] "Dynamic external link"
    navigateToUrlOnCondition: "Dynamische externe link",
    // [Auto-translated] "Markup to show if the user already filled out this survey"
    completedBeforeHtml: "Markering om aan te geven of de gebruiker deze enquête al heeft ingevuld",
    // [Auto-translated] "\"Thank You\" page markup"
    completedHtml: "\"Bedankt\" pagina opmaak",
    // [Auto-translated] "Dynamic \"Thank You\" page markup"
    completedHtmlOnCondition: "Dynamische opmaak van de pagina \"Bedankt\"",
    // [Auto-translated] "Markup to show while survey model is loading"
    loadingHtml: "Markeringen om weer te geven terwijl het enquêtemodel wordt geladen",
    // [Auto-translated] "Comment area text"
    commentText: "Tekst in het commentaargebied",
    // [Auto-translated] "Autocomplete type"
    autocomplete: "Type Automatisch aanvullen",
    // "Label for \"True\""
    labelTrue: "Label \"Waar\"",
    // "Label for \"False\""
    labelFalse: "Label 'Onwaar'",
    // "Show the Clear button"
    allowClear: "De knop Wissen weergeven",
    // [Auto-translated] "Search mode"
    searchMode: "Zoekmodus",
    // [Auto-translated] "Display format"
    displayStyle: "Weergave formaat",
    // [Auto-translated] "Formatted string"
    format: "Opgemaakte tekenreeks",
    // [Auto-translated] "Maximum fractional digits"
    maximumFractionDigits: "Maximum fractionele cijfers",
    // [Auto-translated] "Minimum fractional digits"
    minimumFractionDigits: "Minimale fractionele cijfers",
    // [Auto-translated] "Display grouping separators"
    useGrouping: "Scheidingstekens voor groeperingen weergeven",
    // [Auto-translated] "Enable multiple file upload"
    allowMultiple: "Uploaden van meerdere bestanden inschakelen",
    // [Auto-translated] "Preview uploaded images"
    allowImagesPreview: "Bekijk een voorbeeld van geüploade afbeeldingen",
    // [Auto-translated] "Accepted file categories"
    acceptedCategories: "Geaccepteerde bestandscategorieën",
    // [Auto-translated] "Additional file extensions"
    acceptedTypes: "Extra bestandsextensies",
    // [Auto-translated] "Wait for upload to complete"
    waitForUpload: "Wacht tot het uploaden is voltooid",
    // [Auto-translated] "Row details alignment"
    detailPanelMode: "Uitlijning van rijdetails",
    // [Auto-translated] "Minimum number of rows"
    minRowCount: "Minimum aantal rijen",
    // [Auto-translated] "Maximum number of rows"
    maxRowCount: "Maximaal aantal rijen",
    // [Auto-translated] "Row count expression"
    rowCountExpression: "Rijtelling-expressie",
    // "Confirm row removal"
    confirmDelete: "Rijverwijdering bevestigen",
    // [Auto-translated] "Confirmation message"
    confirmDeleteText: "Bevestigingsbericht",
    // [Auto-translated] "Initial number of entries"
    panelCount: "Initieel aantal inzendingen",
    // [Auto-translated] "Minimum number of entries"
    minPanelCount: "Minimum aantal inzendingen",
    // [Auto-translated] "Maximum number of entries"
    maxPanelCount: "Maximaal aantal inzendingen",
    // [Auto-translated] "Entry count expression"
    panelCountExpression: "Invoertelling-expressie",
    // [Auto-translated] "Initial entry state"
    panelsState: "Status van eerste binnenkomst",
    // [Auto-translated] "\"Previous Entry\" button text"
    prevPanelText: "Tekst van de knop \"Vorige invoer\"",
    // [Auto-translated] "\"Next Entry\" button text"
    nextPanelText: "Tekst van de knop \"Volgende invoer\"",
    // [Auto-translated] "\"Remove Entry\" button alignment"
    removePanelButtonLocation: "Uitlijning van de knop \"Invoer verwijderen\"",
    // [Auto-translated] "Hide the question if it has no rows"
    hideIfRowsEmpty: "Verberg de vraag als deze geen rijen heeft",
    // [Auto-translated] "Hide columns if there are no rows"
    hideColumnsIfEmpty: "Kolommen verbergen als er geen rijen zijn",
    // [Auto-translated] "Custom rating values"
    rateValues: "Aangepaste beoordelingswaarden",
    // [Auto-translated] "Rating count"
    rateCount: "Aantal beoordelingen",
    // [Auto-translated] "Rating configuration"
    autoGenerate: "Classificatie configuratie",
    slider: {
      // [Auto-translated] "Min value"
      min: "Minimale waarde",
      // [Auto-translated] "Max value"
      max: "Maximale waarde",
      // [Auto-translated] "Step value"
      step: "Stap waarde",
      // [Auto-translated] "Show scale labels"
      showLabels: "Schaallabels weergeven",
      // [Auto-translated] "Show tooltips"
      tooltipVisibility: "Toon tooltips",
      // [Auto-translated] "Allow thumb crossing"
      allowSwap: "Duimkruising toestaan",
      // [Auto-translated] "Number of auto-generated labels"
      labelCount: "Aantal automatisch gegenereerde labels",
      // [Auto-translated] "Min value expression"
      minValueExpression: "Minimale waarde-expressie",
      // [Auto-translated] "Max value expression"
      maxValueExpression: "Maximale waarde expressie",
      // [Auto-translated] "Scale labels configuration"
      autoGenerate: "Configuratie van schaallabels",
      // [Auto-translated] "Slider type"
      sliderType: "Type schuifregelaar",
      // [Auto-translated] "Min range length"
      minRangeLength: "Min. bereik lengte",
      // [Auto-translated] "Max range length"
      maxRangeLength: "Maximale bereiklengte",
      // [Auto-translated] "Custom labels"
      customLabels: "Aangepaste labels",
      // [Auto-translated] "Label format"
      labelFormat: "Etiket formaat",
      // [Auto-translated] "Tooltip format"
      tooltipFormat: "Tooltip formaat"
    },
    imagemap: {
      // [Auto-translated] "Image URL"
      imageLink: "Afbeeldings-URL",
      // [Auto-translated] "Areas"
      areas: "Gebieden",
      // [Auto-translated] "Allow multiple selections"
      multiSelect: "Sta meerdere selecties toe",
      // [Auto-translated] "Value property name"
      valuePropertyName: "Naam van waarde-eigendom",
      // [Auto-translated] "Shape"
      shape: "Vorm",
      // [Auto-translated] "Idle fill color"
      idleFillColor: "Idle fill-kleur",
      // [Auto-translated] "Idle stroke color"
      idleStrokeColor: "Idle streekkleur",
      // [Auto-translated] "Idle stroke width"
      idleStrokeWidth: "Breedte van de inactieve slag",
      // [Auto-translated] "Hover fill color"
      hoverFillColor: "Hover fill kleur",
      // [Auto-translated] "Hover stroke color"
      hoverStrokeColor: "Kleur van de zweefstreek",
      // [Auto-translated] "Hover stroke width"
      hoverStrokeWidth: "Hover-streekbreedte",
      // [Auto-translated] "Selected fill color"
      selectedFillColor: "Geselecteerde vulkleur",
      // [Auto-translated] "Selected stroke color"
      selectedStrokeColor: "Geselecteerde streekkleur",
      // [Auto-translated] "Selected stroke width"
      selectedStrokeWidth: "Geselecteerde streekbreedte",
      // [Auto-translated] "Maximum selected areas"
      maxSelectedAreas: "Maximaal geselecteerde gebieden",
      // [Auto-translated] "Minimum selected areas"
      minSelectedAreas: "Minimaal geselecteerde gebieden"
    },
    imagemaparea: {
      // [Auto-translated] "Value"
      value: "Waarde",
      // [Auto-translated] "Shape"
      shape: "Vorm",
      // [Auto-translated] "Coordinates"
      coords: "Coördinaten",
      // [Auto-translated] "Idle fill color"
      idleFillColor: "Idle fill-kleur",
      // [Auto-translated] "Idle stroke color"
      idleStrokeColor: "Idle streekkleur",
      // [Auto-translated] "Idle stroke width"
      idleStrokeWidth: "Breedte van de inactieve slag",
      // [Auto-translated] "Hover fill color"
      hoverFillColor: "Hover fill kleur",
      // [Auto-translated] "Hover stroke color"
      hoverStrokeColor: "Kleur van de zweefstreek",
      // [Auto-translated] "Hover stroke width"
      hoverStrokeWidth: "Hover-streekbreedte",
      // [Auto-translated] "Selected fill color"
      selectedFillColor: "Geselecteerde vulkleur",
      // [Auto-translated] "Selected stroke color"
      selectedStrokeColor: "Geselecteerde streekkleur",
      // [Auto-translated] "Selected stroke width"
      selectedStrokeWidth: "Geselecteerde streekbreedte"
    },
    file: {
      // [Auto-translated] "Image height"
      imageHeight: "Hoogte afbeelding",
      // [Auto-translated] "Image width"
      imageWidth: "Breedte afbeelding",
      // [Auto-translated] "Confirm file deletion"
      confirmDelete: "Bevestig bestandsverwijdering"
    },
    // [Auto-translated] "Hide the question if it has no choices"
    hideIfChoicesEmpty: "Verberg de vraag als er geen keuzes in zitten",
    // "Minimum width"
    minWidth: "Minimale breedte (in css-geaccepteerde waarden)",
    // "Maximum width"
    maxWidth: "Maximale breedte (in css-geaccepteerde waarden)",
    // "Width"
    width: "Breedte (in CSS-geaccepteerde waarden)",
    // [Auto-translated] "Show column headers"
    showHeader: "Kolomkoppen weergeven",
    // [Auto-translated] "Show horizontal scrollbar"
    horizontalScroll: "Horizontale schuifbalk weergeven",
    // [Auto-translated] "Minimum column width"
    columnMinWidth: "Minimale kolombreedte",
    // [Auto-translated] "Row header width"
    rowTitleWidth: "Breedte van de koptekst",
    // "Value to store when \"True\" is selected"
    valueTrue: "Waarde 'Waar'",
    // "Value to store when \"False\" is selected"
    valueFalse: "Waarde 'Onwaar'",
    // "\"Value is below minimum\" error message"
    minErrorText: "Foutbericht 'Waarde is onder het minimum'",
    // "\"Value exceeds maximum\" error message"
    maxErrorText: "Foutbericht 'Waarde overschrijdt maximum'",
    // [Auto-translated] "\"Value does not match step size\" error message"
    stepErrorText: "\"Waarde komt niet overeen met stapgrootte\" foutmelding",
    // "\"Empty comment\" error message"
    otherErrorText: "Foutbericht 'Lege opmerking'",
    // "Error message for duplicate responses"
    keyDuplicationError: "Foutbericht 'Niet-unieke sleutelwaarde'",
    // [Auto-translated] "Minimum choices to select"
    minSelectedChoices: "Minimale keuzes om te selecteren",
    // [Auto-translated] "Maximum choices to select"
    maxSelectedChoices: "Maximale keuze om te selecteren",
    // "Logo width"
    logoWidth: "Breedte logo",
    // "Logo height"
    logoHeight: "Hoogte logo",
    // "Read-only"
    readOnly: "Alleen-lezen",
    // [Auto-translated] "Read-only mode"
    readOnlyMode: "Alleen-lezen modus",
    // [Auto-translated] "Disable the read-only mode if"
    enableIf: "Schakel de alleen-lezen modus uit als",
    // "\"No rows\" message"
    noRowsText: "Bericht 'Geen rijen'",
    // [Auto-translated] "Separate special choices"
    separateSpecialChoices: "Aparte speciale keuzes",
    // [Auto-translated] "Copy choices from the following question"
    choicesFromQuestion: "Kopieer keuzes uit de volgende vraag",
    // [Auto-translated] "Which choice options to copy"
    choicesFromQuestionMode: "Welke keuzeopties u wilt kopiëren",
    // [Auto-translated] "Use values from the following matrix column or panel question as choice IDs"
    choiceValuesFromQuestion: "Gebruik waarden uit de volgende matrixkolom of paneelvraag als keuze-ID's",
    // [Auto-translated] "Use values from the following matrix column or panel question as choice texts"
    choiceTextsFromQuestion: "Gebruik waarden uit de volgende matrixkolom of paneelvraag als keuzeteksten",
    // [Auto-translated] "Display page titles in the progress bar"
    progressBarShowPageTitles: "Paginatitels weergeven in de voortgangsbalk",
    // [Auto-translated] "Display navigation text in the progress bar"
    progressBarShowNavigationText: "Toon navigatietekst in de voortgangsbalk",
    // [Auto-translated] "Navigation text alignment"
    progressBarNavigationTextLocation: "Navigatietekstuitlijning",
    // [Auto-translated] "Display page numbers in the progress bar"
    progressBarShowPageNumbers: "Paginanummers weergeven in de voortgangsbalk",
    // [Auto-translated] "Add a comment box"
    showCommentArea: "Een opmerkingenveld toevoegen",
    // [Auto-translated] "Placeholder text for the comment box"
    commentPlaceholder: "Tijdelijke tekst voor het opmerkingenvak",
    // [Auto-translated] "Show the labels as extreme values"
    displayRateDescriptionsAsExtremeItems: "De labels weergeven als extreme waarden",
    // [Auto-translated] "Row order"
    rowOrder: "Rijvolgorde",
    // [Auto-translated] "Nested column count"
    columnColCount: "Aantal geneste kolommen",
    // [Auto-translated] "Correct Answer"
    correctAnswer: "Juist antwoord",
    // [Auto-translated] "Default Values"
    defaultPanelValue: "Standaardwaarden",
    // [Auto-translated] "Cell Texts"
    cells: "Celteksten",
    // [Auto-translated] "Select a file or paste a file link..."
    fileInputPlaceholder: "Selecteer een bestand of plak een bestandslink...",
    // "Prevent duplicate responses in the following column"
    keyName: "Sleutelkolom",
    itemvalue: {
      // [Auto-translated] "Make the option visible if"
      visibleIf: "Maak de optie zichtbaar als",
      // [Auto-translated] "Make the option selectable if"
      enableIf: "Maak de optie selecteerbaar als"
    },
    "itemvalue@rows": {
      // [Auto-translated] "Make the row visible if"
      visibleIf: "Maak de rij zichtbaar als",
      // [Auto-translated] "Make the row editable if"
      enableIf: "De rij bewerkbaar maken als:"
    },
    imageitemvalue: {
      // "Alt text"
      text: "Alternatieve tekst"
    },
    // "Logo alignment"
    logoPosition: "Positie logo",
    // [Auto-translated] "Preview mode"
    previewMode: "Preview-modus",
    // [Auto-translated] "Enable grid layout"
    gridLayoutEnabled: "Rasterlay-out inschakelen",
    // [Auto-translated] "Grid columns"
    gridLayoutColumns: "Raster kolommen",
    // [Auto-translated] "Mask settings"
    maskSettings: "Masker-instellingen",
    // [Auto-translated] "Row details error message alignment"
    detailErrorLocation: "Uitlijning van foutberichten in rijen",
    // Creator tabs
    tabs: {
      // "General"
      general: "Algemeen",
      // "HTML Editor"
      html: "Html-editor",
      // "Columns"
      columns: "Kolommen",
      // "Rows"
      rows: "Rijen",
      // [Auto-translated] "Entries"
      entries: "Inschrijvingen",
      // "Choice Options"
      choices: "Keuzes",
      // "Items"
      items: "Artikelen",
      // "Visible If"
      visibleIf: "Zichtbaar als",
      // "Editable If"
      enableIf: "Schakel If in",
      // "Required If"
      requiredIf: "Vereist als",
      // "Rating Values"
      rateValues: "Beoordeel waarden",
      // [Auto-translated] "Slider Settings"
      sliderSettings: "Instellingen voor schuifregelaars",
      // [Auto-translated] "Filter Settings"
      filterSettings: "Filterinstellingen",
      // [Auto-translated] "Filter Presets"
      filterPresets: "Filterpresets",
      // "Choices from a Web Service"
      choicesByUrl: "Keuzes van internet",
      // "Numbering"
      numbering: "Nummering",
      // [Auto-translated] "Validators"
      validators: "Validators",
      // "Navigation"
      navigation: "Navigatie",
      // "Question Settings"
      question: "Vraag",
      // "Pages"
      pages: "Pagina's",
      // [Auto-translated] "Regional Formats"
      regionalFormat: "Regionale formaten",
      // "Quiz Mode"
      timer: "Timer/Quiz",
      // "Calculated Values"
      calculatedValues: "Berekende waardes",
      // [Auto-translated] "Triggers"
      triggers: "Triggers",
      // "Title template"
      templateTitle: "Sjabloontitel",
      // "Totals"
      totals: "Totalen",
      // "Conditions"
      logic: "Logica",
      // [Auto-translated] "Input Mask Settings"
      mask: "Instellingen voor invoermasker",
      layout: {
        // [Auto-translated] "Panel Layout"
        panel: "Paneel lay-out",
        // [Auto-translated] "Layout"
        question: "Indeling",
        // [Auto-translated] "Layout"
        base: "Indeling"
      },
      // "Data"
      data: "Gegevens",
      // "Validation"
      validation: "Validatie",
      // "Individual Cell Texts"
      cells: "Cellen",
      // "\"Thank You\" Page"
      showOnCompleted: "Weergeven bij afronden",
      // "Logo in the Survey Header"
      logo: "Logo in enquêtetitel",
      // [Auto-translated] "Expression"
      expression: "Uitdrukking",
      // [Auto-translated] "Question Settings"
      questionSettings: "Vraag-instellingen",
      // "Header"
      header: "Rubriek",
      // "Background"
      background: "Achtergrond",
      // "Appearance"
      appearance: "Uiterlijk",
      // [Auto-translated] "Accent colors"
      accentColors: "Accent kleuren",
      // [Auto-translated] "Surface background"
      surfaceBackground: "Oppervlakte achtergrond",
      // [Auto-translated] "Scaling"
      scaling: "Schalen",
      // "Others"
      others: "Anderen"
    },
    // [Auto-translated] "Items"
    items: "Items",
    // [Auto-translated] "Make choices visible if"
    choicesVisibleIf: "Maak keuzes zichtbaar als",
    // [Auto-translated] "Make choices selectable if"
    choicesEnableIf: "Maak keuzes selecteerbaar als",
    // [Auto-translated] "Increase the inner indent"
    innerIndent: "Vergroot de binnenste inkeping",
    // [Auto-translated] "Use answers from the last entry as default"
    copyDefaultValueFromLastEntry: "Gebruik antwoorden van de laatste invoer als standaard",
    // [Auto-translated] "Type expression here..."
    emptyExpressionPlaceHolder: "Typ hier expressie...",
    // [Auto-translated] "Clear hidden question values"
    clearIfInvisible: "Waarden voor verborgen vragen wissen",
    // [Auto-translated] "Store values in the following property"
    valuePropertyName: "Sla waarden op in de volgende woning",
    // [Auto-translated] "Enable search-as-you-type"
    searchEnabled: "Zoeken terwijl u typt inschakelen",
    // [Auto-translated] "Hide selected items"
    hideSelectedItems: "Geselecteerde items verbergen",
    // [Auto-translated] "Collapse the dropdown upon selection"
    closeOnSelect: "De vervolgkeuzelijst samenvouwen bij selectie",
    // [Auto-translated] "Vertical alignment within cells"
    verticalAlign: "Verticale uitlijning binnen cellen",
    // [Auto-translated] "Alternate row colors"
    alternateRows: "Alternatieve rijkleuren",
    // [Auto-translated] "Make columns visible if"
    columnsVisibleIf: "Maak kolommen zichtbaar als",
    // [Auto-translated] "Make rows visible if"
    rowsVisibleIf: "Maak rijen zichtbaar als",
    // [Auto-translated] "Placeholder text for the comment box"
    otherPlaceholder: "Tijdelijke tekst voor het opmerkingenvak",
    // [Auto-translated] "Placeholder text for Local file"
    filePlaceholder: "Tijdelijke tekst voor lokaal bestand",
    // [Auto-translated] "Placeholder text for Camera"
    photoPlaceholder: "Tijdelijke tekst voor camera",
    // [Auto-translated] "Placeholder text for Local file or Camera"
    fileOrPhotoPlaceholder: "Tijdelijke tekst voor lokaal bestand of camera",
    // [Auto-translated] "Rating icon"
    rateType: "Beoordeling icoon",
    // [Auto-translated] "Ex.: https://api.example.com/books"
    url_placeholder: "Vb.: https://api.example.com/books",
    // [Auto-translated] "Ex.: categories.fiction"
    path_placeholder: "Vb.: categories.fiction",
    // [Auto-translated] "Ex.: a)"
    questionStartIndex_placeholder: "Vb.: a)",
    // [Auto-translated] "Ex.: 6in"
    width_placeholder: "Bijv.: 6in",
    // [Auto-translated] "Ex.: 600px"
    minWidth_placeholder: "Bijv.: 600px",
    // [Auto-translated] "Ex.: 50%"
    maxWidth_placeholder: "Vb.: 50%",
    // "auto"
    imageHeight_placeholder: "Auto",
    // "auto"
    imageWidth_placeholder: "Auto",
    // [Auto-translated] "Ex.: 100px"
    itemTitleWidth_placeholder: "Bijv.: 100px",
    theme: {
      // [Auto-translated] "Theme"
      themeName: "Thema",
      // [Auto-translated] "Question appearance"
      isPanelless: "Weergave van de vraag",
      // [Auto-translated] "Background and corner radius"
      editorPanel: "Achtergrond en hoekradius",
      // [Auto-translated] "Background and corner radius"
      questionPanel: "Achtergrond en hoekradius",
      // [Auto-translated] "Accent color"
      primaryColor: "Accent kleur",
      // [Auto-translated] "Panel and question box opacity"
      panelBackgroundTransparency: "Dekking van paneel en vraagbox",
      // [Auto-translated] "Input element opacity"
      questionBackgroundTransparency: "Opaciteit van het invoerelement",
      // [Auto-translated] "Survey font size"
      fontSize: "Lettergrootte van enquête",
      // [Auto-translated] "Survey scale factor"
      scale: "Enquête schaalfactor",
      // [Auto-translated] "Corner radius"
      cornerRadius: "De straal van de hoek",
      // [Auto-translated] "Advanced mode"
      advancedMode: "Geavanceerde modus",
      // [Auto-translated] "Title font"
      pageTitle: "Titel lettertype",
      // [Auto-translated] "Description font"
      pageDescription: "Beschrijving lettertype",
      // [Auto-translated] "Title font"
      questionTitle: "Titel lettertype",
      // [Auto-translated] "Description font"
      questionDescription: "Beschrijving lettertype",
      // [Auto-translated] "Font"
      inputContent: "Lettertype",
      // [Auto-translated] "Opacity"
      backgroundOpacity: "Dekking", // Auto-generated string
      // [Auto-translated] "Survey font family"
      "--sjs2-typography-font-family-text": "Surveylettertypefamilie",
      // [Auto-translated] "Background color"
      "--sjs2-color-utility-surface-survey": "Achtergrondkleur",
      // [Auto-translated] "Accent background colors"
      "--sjs2-color-project-brand-600": "Accentkleuren op de achtergrond",
      // [Auto-translated] "Accent foreground colors"
      "--sjs2-color-fg-brand-on-primary": "Accentkleuren voorgrond",
      // [Auto-translated] "Error message colors"
      "--sjs2-color-bg-alert-primary": "Kleuren van foutmeldingen",
      // [Auto-translated] "Shadow effects"
      "--sjs2-border-effect-surface-default": "Schaduweffecten",
      // [Auto-translated] "Shadow effects"
      "--sjs2-border-effect-component-formbox-default": "Schaduweffecten",
      // [Auto-translated] "Colors"
      "--sjs2-color-component-input-default-line": "Kleuren"
    },
    "header@header": {
      // [Auto-translated] "View"
      headerView: "Bekijken",
      // [Auto-translated] "Logo alignment"
      logoPosition: "Uitlijning van het logo",
      // [Auto-translated] "Survey title font"
      surveyTitle: "Lettertype van de titel van de enquête",
      // [Auto-translated] "Survey description font"
      surveyDescription: "Lettertype voor enquêtebeschrijving",
      // [Auto-translated] "Survey title font"
      headerTitle: "Lettertype van de titel van de enquête",
      // [Auto-translated] "Survey description font"
      headerDescription: "Lettertype voor enquêtebeschrijving",
      // [Auto-translated] "Content area width"
      inheritWidthFrom: "Breedte inhoudsgebied",
      // [Auto-translated] "Text width"
      textAreaWidth: "Breedte van de tekst",
      // [Auto-translated] "Background color"
      backgroundColorSwitch: "Achtergrondkleur",
      // [Auto-translated] "Background image"
      backgroundImage: "Achtergrondafbeelding",
      // [Auto-translated] "Opacity"
      backgroundImageOpacity: "Dekking",
      // [Auto-translated] "Overlap"
      overlapEnabled: "Overlappen",
      // [Auto-translated] "Logo alignment"
      logoPositionX: "Uitlijning van het logo",
      // [Auto-translated] "Survey title alignment"
      titlePositionX: "Uitlijning van de titel van de enquête",
      // [Auto-translated] "Survey description alignment"
      descriptionPositionX: "Uitlijning van de enquêtebeschrijving"
    }
  },
  // Property values
  pv: {
    // [Auto-translated] "true"
    "true": "waar",
    // [Auto-translated] "false"
    "false": "vals",
    // [Auto-translated] "Local file"
    file: "Lokaal bestand",
    // [Auto-translated] "Camera"
    camera: "Fototoestel",
    // [Auto-translated] "Local file or Camera"
    "file-camera": "Lokaal bestand of camera",
    // "Inherit"
    inherit: "Erven",
    // "Inherit"
    default: "Standaard",
    // "Initial"
    initial: "Standaard",
    // "Random"
    random: "Willekeurig",
    // "Collapsed"
    collapsed: "Ingestort",
    // "Expanded"
    expanded: "Uitgebreid",
    // "None"
    none: "Geen",
    // "Ascending"
    asc: "Oplopend",
    // "Descending"
    desc: "Aflopend",
    // [Auto-translated] "Selected"
    selected: "Uitverkoren",
    // [Auto-translated] "Unselected"
    unselected: "Geselecteerd",
    // [Auto-translated] "decimal"
    decimal: "decimaal",
    // [Auto-translated] "currency"
    currency: "valuta",
    // [Auto-translated] "percent"
    percent: "procent",
    // "First panel is expanded"
    firstExpanded: "Eerste uitgevouwen",
    // "Hide question numbers"
    off: "Uit",
    // "List"
    list: "Lijst",
    // [Auto-translated] "Carousel"
    carousel: "Carrousel",
    // [Auto-translated] "Tabs"
    tab: "Tabs",
    // "Horizontal"
    horizontal: "Horizontaal",
    // "Vertical"
    vertical: "Verticaal",
    // [Auto-translated] "Top"
    top: "Top",
    // "Bottom"
    bottom: "Beneden",
    // "Top and bottom"
    topBottom: "Top en beneden",
    // "Left"
    left: "Links",
    // "Right"
    right: "Rechts",
    // [Auto-translated] "Center"
    center: "Middelpunt",
    // [Auto-translated] "Left and right"
    leftRight: "Links en rechts",
    // [Auto-translated] "Middle"
    middle: "Midden",
    // [Auto-translated] "color"
    color: "Kleur",
    // [Auto-translated] "date"
    date: "datum",
    // [Auto-translated] "datetime"
    datetime: "datetime",
    // [Auto-translated] "datetime-local"
    "datetime-local": "datetime-lokaal",
    // [Auto-translated] "email"
    email: "E-mail",
    // [Auto-translated] "month"
    month: "maand",
    // [Auto-translated] "number"
    number: "getal",
    // [Auto-translated] "password"
    password: "wachtwoord",
    // [Auto-translated] "range"
    range: "bereik",
    // [Auto-translated] "tel"
    tel: "Tel",
    // "text"
    text: "Text",
    // [Auto-translated] "time"
    time: "Tijd",
    // [Auto-translated] "url"
    url: "Url",
    // [Auto-translated] "week"
    week: "week",
    // "Hidden"
    hidden: "Verborgen",
    // [Auto-translated] "Contain"
    contain: "Bevatten",
    // [Auto-translated] "Cover"
    cover: "Bedekken",
    // [Auto-translated] "Fill"
    fill: "Vullen",
    // [Auto-translated] "Next"
    next: "Volgend",
    // [Auto-translated] "Last"
    last: "Laatste",
    // "Upon survey completion"
    onComplete: "Bij afronden",
    // "When question gets hidden"
    onHidden: "Bij verbergen",
    // [Auto-translated] "When question or its panel/page gets hidden"
    onHiddenContainer: "Wanneer de vraag of het paneel/de pagina ervan wordt verborgen",
    clearInvisibleValues: {
      // [Auto-translated] "Never"
      none: "Nooit"
    },
    clearIfInvisible: {
      // [Auto-translated] "Never"
      none: "Nooit"
    },
    readOnlyMode: {
      // [Auto-translated] "Read-only"
      readonly: "Alleen-lezen",
      // [Auto-translated] "View"
      view: "Uitzicht"
    },
    // [Auto-translated] "Radio buttons"
    radio: "Radioknoppen",
    inputType: {
      // [Auto-translated] "Color"
      color: "Kleur",
      // [Auto-translated] "Date"
      date: "Datum",
      // [Auto-translated] "Date and Time"
      "datetime-local": "Datum en tijd",
      // [Auto-translated] "Email"
      email: "E-mail",
      // [Auto-translated] "Month"
      month: "Maand",
      // [Auto-translated] "Number"
      number: "Getal",
      // [Auto-translated] "Password"
      password: "Wachtwoord",
      // [Auto-translated] "Range"
      range: "Bereik",
      // [Auto-translated] "Phone Number"
      tel: "Telefoonnummer",
      // [Auto-translated] "Text"
      text: "Tekst",
      // [Auto-translated] "Time"
      time: "Tijd",
      // [Auto-translated] "URL"
      url: "Url",
      // [Auto-translated] "Week"
      week: "Week"
    },
    sliderType: {
      // [Auto-translated] "Single-Value"
      single: "Enkele waarde",
      // [Auto-translated] "Range"
      range: "Bereik"
    },
    tooltipVisibility: {
      // [Auto-translated] "Auto"
      auto: "Auto",
      // [Auto-translated] "Always"
      always: "Altijd",
      // [Auto-translated] "Never"
      never: "Nooit"
    },
    notificationType: {
      // [Auto-translated] "Error"
      error: "Fout",
      // [Auto-translated] "Warning"
      warning: "Waarschuwing",
      // [Auto-translated] "Informational"
      info: "Informatieve"
    },
    cameraFacingMode: {
      // [Auto-translated] "Front"
      user: "Voorkant",
      // [Auto-translated] "Rear"
      environment: "Achterste"
    },
    acceptedCategories: {
      // [Auto-translated] "Images"
      image: "Beelden",
      // [Auto-translated] "Videos"
      video: "Video 's",
      // [Auto-translated] "Audio"
      audio: "Audio",
      // [Auto-translated] "Documents"
      document: "Documenten",
      // [Auto-translated] "Archives"
      archive: "Archief",
      // [Auto-translated] "Custom"
      custom: "Gewoonte"
    },
    autocomplete: {
      // [Auto-translated] "Full Name"
      name: "Voor- en achternaam",
      // [Auto-translated] "Prefix"
      "honorific-prefix": "Voorvoegsel",
      // [Auto-translated] "First Name"
      "given-name": "Voornaam",
      // [Auto-translated] "Middle Name"
      "additional-name": "Middelste naam",
      // [Auto-translated] "Last Name"
      "family-name": "Achternaam",
      // [Auto-translated] "Suffix"
      "honorific-suffix": "Achtervoegsel",
      // [Auto-translated] "Nickname"
      nickname: "Bijnaam",
      // [Auto-translated] "Job Title"
      "organization-title": "Functietitel",
      // [Auto-translated] "User Name"
      username: "Gebruikersnaam",
      // [Auto-translated] "New Password"
      "new-password": "Nieuw wachtwoord",
      // [Auto-translated] "Current Password"
      "current-password": "Huidig wachtwoord",
      // [Auto-translated] "Organization Name"
      organization: "Naam van de organisatie",
      // [Auto-translated] "Full Street Address"
      "street-address": "Volledig adres",
      // [Auto-translated] "Address Line 1"
      "address-line1": "Adres Regel 1",
      // [Auto-translated] "Address Line 2"
      "address-line2": "Adres Regel 2",
      // [Auto-translated] "Address Line 3"
      "address-line3": "Adres Regel 3",
      // [Auto-translated] "Level 4 Address"
      "address-level4": "Niveau 4 Adres",
      // [Auto-translated] "Level 3 Address"
      "address-level3": "Niveau 3 Adres",
      // [Auto-translated] "Level 2 Address"
      "address-level2": "Niveau 2 Adres",
      // [Auto-translated] "Level 1 Address"
      "address-level1": "Niveau 1 Adres",
      // [Auto-translated] "Country Code"
      country: "Landcode",
      // [Auto-translated] "Country Name"
      "country-name": "Naam van het land",
      // [Auto-translated] "Postal Code"
      "postal-code": "Postcode",
      // [Auto-translated] "Cardholder Name"
      "cc-name": "Naam kaarthouder",
      // [Auto-translated] "Cardholder First Name"
      "cc-given-name": "Voornaam kaarthouder",
      // [Auto-translated] "Cardholder Middle Name"
      "cc-additional-name": "Middelste naam kaarthouder",
      // [Auto-translated] "Cardholder Last Name"
      "cc-family-name": "Achternaam kaarthouder",
      // [Auto-translated] "Credit Card Number"
      "cc-number": "Creditcardnummer",
      // [Auto-translated] "Expiration Date"
      "cc-exp": "Vervaldatum",
      // [Auto-translated] "Expiration Month"
      "cc-exp-month": "Vervaldatum maand",
      // [Auto-translated] "Expiration Year"
      "cc-exp-year": "Vervaldatum jaar",
      // [Auto-translated] "Card Security Code"
      "cc-csc": "Beveiligingscode van de kaart",
      // [Auto-translated] "Credit Card Type"
      "cc-type": "Type creditcard",
      // [Auto-translated] "Transaction Currency"
      "transaction-currency": "Valuta van de transactie",
      // [Auto-translated] "Transaction Amount"
      "transaction-amount": "Transactiebedrag",
      // [Auto-translated] "Preferred Language"
      language: "Voorkeurstaal",
      // [Auto-translated] "Birthday"
      bday: "Verjaardag",
      // [Auto-translated] "Birthday Day"
      "bday-day": "Verjaardag Dag",
      // [Auto-translated] "Birthday Month"
      "bday-month": "Verjaardag Maand",
      // [Auto-translated] "Birthday Year"
      "bday-year": "Verjaardag Jaar",
      // [Auto-translated] "Gender"
      sex: "Geslacht",
      // [Auto-translated] "Website URL"
      url: "Website URL",
      // [Auto-translated] "Profile Photo"
      photo: "Profielfoto",
      // [Auto-translated] "Telephone Number"
      tel: "Telefoonnummer",
      // [Auto-translated] "Country Code for Phone"
      "tel-country-code": "Landcode voor telefoon",
      // [Auto-translated] "National Telephone Number"
      "tel-national": "Nationaal telefoonnummer",
      // [Auto-translated] "Area Code"
      "tel-area-code": "Netnummer",
      // [Auto-translated] "Local Phone Number"
      "tel-local": "Lokaal telefoonnummer",
      // [Auto-translated] "Local Phone Prefix"
      "tel-local-prefix": "Lokaal telefoonvoorvoegsel",
      // [Auto-translated] "Local Phone Suffix"
      "tel-local-suffix": "Lokaal telefoonnummer achtervoegsel",
      // [Auto-translated] "Phone Extension"
      "tel-extension": "Telefoon extensie",
      // [Auto-translated] "Email Address"
      email: "E-mailadres",
      // [Auto-translated] "Instant Messaging Protocol"
      impp: "Instant Messaging Protocol"
    },
    maskType: {
      // [Auto-translated] "None"
      none: "Geen",
      // [Auto-translated] "Pattern"
      pattern: "Patroon",
      // [Auto-translated] "Numeric"
      numeric: "Numeriek",
      // [Auto-translated] "Date and Time"
      datetime: "Datum en tijd",
      // [Auto-translated] "Currency"
      currency: "Valuta"
    },
    inputTextAlignment: {
      // [Auto-translated] "Auto"
      auto: "Auto",
      // [Auto-translated] "Left"
      left: "Links",
      // [Auto-translated] "Right"
      right: "Rechts"
    },
    // "All"
    all: "Alle",
    // "Page"
    page: "Pagina",
    // "Survey"
    survey: "Enquête",
    // "When switching to the next page"
    onNextPage: "Bij pagina-overgang",
    // "After an answer is changed"
    onValueChanged: "Bij waardeverandering",
    questionsOnPageMode: {
      // [Auto-translated] "Original structure"
      standard: "Oorspronkelijke structuur",
      // [Auto-translated] "Show all questions on one page"
      singlePage: "Toon alle vragen op één pagina",
      // [Auto-translated] "Show single question per page"
      questionPerPage: "Toon één vraag per pagina",
      // [Auto-translated] "Show single input field per page"
      inputPerPage: "Toon enkel invoerveld per pagina"
    },
    // [Auto-translated] "Show all questions"
    allQuestions: "Toon alle vragen",
    // [Auto-translated] "Show answered questions only"
    answeredQuestions: "Alleen beantwoorde vragen weergeven",
    // [Auto-translated] "Completed pages"
    pages: "Voltooide pagina's",
    // [Auto-translated] "Answered questions"
    questions: "Beantwoorde vragen",
    // [Auto-translated] "Answered required questions"
    requiredQuestions: "Vereiste vragen beantwoord",
    // [Auto-translated] "Valid answers"
    correctQuestions: "Geldige antwoorden",
    // [Auto-translated] "Completed pages (button UI)"
    buttons: "Voltooide pagina's (knop UI)",
    // "Under the input field"
    underInput: "Onder het invoerveld",
    // "Under the question title"
    underTitle: "Onder de titel",
    // "On lost focus"
    onBlur: "Bij verliezen focus",
    // "While typing"
    onTyping: "Tijdens het typen",
    // [Auto-translated] "Under the row"
    underRow: "Onder de rij",
    // [Auto-translated] "Under the row, display one section only"
    underRowSingle: "Geef onder de rij slechts één sectie weer",
    // [Auto-translated] "Auto"
    auto: "Auto",
    // [Auto-translated] "Always"
    always: "Altijd",
    timerInfoMode: {
      // "Both"
      combined: "Beide"
    },
    addRowButtonLocation: {
      // [Auto-translated] "Based on matrix layout"
      default: "Gebaseerd op matrixlay-out"
    },
    panelsState: {
      // [Auto-translated] "Locked"
      default: "Op slot",
      // [Auto-translated] "Collapse all"
      collapsed: "Alles samenvouwen",
      // [Auto-translated] "Expand all"
      expanded: "Alles uitvouwen",
      // [Auto-translated] "First expanded"
      firstExpanded: "Eerst uitgebreid"
    },
    widthMode: {
      // [Auto-translated] "Static"
      static: "Statisch",
      // [Auto-translated] "Responsive"
      responsive: "Responsieve"
    },
    contentMode: {
      // [Auto-translated] "Image"
      image: "Beeld",
      // [Auto-translated] "Video"
      video: "Video",
      // [Auto-translated] "YouTube"
      youtube: "YouTube"
    },
    displayMode: {
      // [Auto-translated] "Buttons"
      buttons: "Knopen",
      // [Auto-translated] "Dropdown"
      dropdown: "Vervolgkeuzemenu",
      // [Auto-translated] "Segmented toggle"
      segmented: "Gesegmenteerde schakelaar",
      // [Auto-translated] "Radio buttons"
      radio: "Radioknoppen",
      // [Auto-translated] "Checkbox"
      checkbox: "Selectievakje",
      // [Auto-translated] "Switch"
      switch: "Switch",
      // [Auto-translated] "Custom"
      custom: "Gewoonte"
    },
    rateColorMode: {
      // [Auto-translated] "Default"
      default: "Verstek",
      // [Auto-translated] "Scale"
      scale: "Schub"
    },
    scaleColorMode: {
      // [Auto-translated] "Monochrome"
      monochrome: "Monochroom",
      // [Auto-translated] "Colored"
      colored: "Gekleurd"
    },
    autoGenerate: {
      // [Auto-translated] "Auto-generate"
      "true": "Automatisch genereren",
      // [Auto-translated] "Manual"
      "false": "Handmatig"
    },
    rateType: {
      // [Auto-translated] "Labels"
      labels: "Etiketten",
      // [Auto-translated] "Stars"
      stars: "Sterren",
      // [Auto-translated] "Smileys"
      smileys: "Smileys"
    },
    state: {
      // [Auto-translated] "Locked"
      default: "Op slot"
    },
    showQuestionNumbers: {
      // [Auto-translated] "Auto-numbering"
      default: "Automatische nummering",
      // [Auto-translated] "Auto-numbering"
      on: "Automatische nummering",
      // [Auto-translated] "Reset on each page"
      onPage: "Reset op elke pagina",
      // [Auto-translated] "Reset on each panel"
      onpanel: "Reset op elk paneel",
      // [Auto-translated] "Recursive numbering"
      recursive: "Recursieve nummering",
      // [Auto-translated] "No numbering"
      off: "Geen nummering"
    },
    descriptionLocation: {
      // [Auto-translated] "Under the question title"
      underTitle: "Onder de titel van de vraag",
      // [Auto-translated] "Under the input field"
      underInput: "Onder het invoerveld"
    },
    selectToRankAreasLayout: {
      // [Auto-translated] "Next to choices"
      horizontal: "Naast keuzes",
      // [Auto-translated] "Above choices"
      vertical: "Bovenstaande keuzes"
    },
    displayStyle: {
      // [Auto-translated] "Decimal"
      decimal: "Decimaal",
      // [Auto-translated] "Currency"
      currency: "Valuta",
      // [Auto-translated] "Percentage"
      percent: "Percentage",
      // [Auto-translated] "Date"
      date: "Datum"
    },
    totalDisplayStyle: {
      // [Auto-translated] "Decimal"
      decimal: "Decimaal",
      // [Auto-translated] "Currency"
      currency: "Valuta",
      // [Auto-translated] "Percentage"
      percent: "Percentage",
      // [Auto-translated] "Date"
      date: "Datum"
    },
    rowOrder: {
      // [Auto-translated] "Original"
      initial: "Origineel"
    },
    questionOrder: {
      // [Auto-translated] "Original"
      initial: "Origineel"
    },
    progressBarLocation: {
      // [Auto-translated] "Top"
      top: "Boven",
      // [Auto-translated] "Bottom"
      bottom: "Bodem",
      // [Auto-translated] "Top and bottom"
      topbottom: "Boven en onder",
      // [Auto-translated] "Above the header"
      aboveheader: "Boven de koptekst",
      // [Auto-translated] "Below the header"
      belowheader: "Onder de kop",
      // [Auto-translated] "Hidden"
      off: "Verborgen"
    },
    progressBarNavigationTextLocation: {
      // [Auto-translated] "Inline"
      inline: "Inline"
    },
    // [Auto-translated] "Sum"
    sum: "Som",
    // [Auto-translated] "Count"
    count: "Tellen",
    // [Auto-translated] "Min"
    min: "Min",
    // [Auto-translated] "Max"
    max: "Max",
    // [Auto-translated] "Avg"
    avg: "Avg",
    searchMode: {
      // [Auto-translated] "Contains"
      contains: "Bevat",
      // [Auto-translated] "Starts with"
      startsWith: "Begint met"
    },
    backgroundImageFit: {
      // [Auto-translated] "Auto"
      auto: "Auto",
      // [Auto-translated] "Cover"
      cover: "Bedekken",
      // [Auto-translated] "Contain"
      contain: "Bevatten",
      // [Auto-translated] "Stretch"
      fill: "Strekken",
      // [Auto-translated] "Tile"
      tile: "Tegel"
    },
    backgroundImageAttachment: {
      // [Auto-translated] "Fixed"
      fixed: "Vast",
      // [Auto-translated] "Scroll"
      scroll: "Scrollen"
    },
    headerView: {
      // [Auto-translated] "Basic"
      basic: "Basisch",
      // [Auto-translated] "Advanced"
      advanced: "Geavanceerd"
    },
    inheritWidthFrom: {
      // [Auto-translated] "Same as survey"
      survey: "Zelfde als enquête",
      // [Auto-translated] "Same as container"
      container: "Zelfde als container"
    },
    backgroundColorSwitch: {
      // [Auto-translated] "None"
      none: "Geen",
      // [Auto-translated] "Accent color"
      accentColor: "Accent kleur",
      // [Auto-translated] "Custom"
      custom: "Gewoonte"
    },
    colorPalette: {
      // [Auto-translated] "Light"
      light: "Licht",
      // [Auto-translated] "Dark"
      dark: "Donker"
    },
    isPanelless: {
      // [Auto-translated] "Default"
      "false": "Verstek",
      // [Auto-translated] "Without Panels"
      "true": "Zonder panelen"
    },
    progressBarInheritWidthFrom: {
      // [Auto-translated] "Same as survey"
      survey: "Zelfde als enquête",
      // [Auto-translated] "Same as container"
      container: "Zelfde als container"
    },
    toolbarVisibility: {
      // [Auto-translated] "Always"
      always: "Altijd",
      // [Auto-translated] "When the editor has focus"
      onFocus: "Wanneer de editor focus heeft",
      // [Auto-translated] "When text is selected"
      onTextSelection: "Wanneer tekst is geselecteerd",
      // [Auto-translated] "Never (keyboard shortcuts only)"
      never: "Nooit (alleen sneltoetsen)"
    },
    showKeyboardHints: {
      // [Auto-translated] "Inherit"
      auto: "Erven",
      // [Auto-translated] "Hide"
      "false": "Verstop",
      // [Auto-translated] "Show"
      "true": "Show"
    }
  },
  // Regions of the "Regional Formats" category. Unlike survey languages, a region can be
  regionLocales: {
    // [Auto-translated] "Arabic"
    ar: "Arabisch",
    // [Auto-translated] "Bulgarian"
    bg: "Bulgaars",
    // [Auto-translated] "Catalan"
    ca: "Catalaans",
    // [Auto-translated] "Czech"
    cs: "Tsjechisch",
    // [Auto-translated] "Welsh"
    cy: "Welsh",
    // [Auto-translated] "Danish"
    da: "Deens",
    // [Auto-translated] "German"
    de: "Duits",
    // [Auto-translated] "Greek"
    el: "Grieks",
    // [Auto-translated] "English"
    en: "Engels",
    // [Auto-translated] "English (Australia)"
    "en-AU": "Engels (Australië)",
    // [Auto-translated] "English (Canada)"
    "en-CA": "Engels (Canada)",
    // [Auto-translated] "English (United Kingdom)"
    "en-GB": "Engels (Verenigd Koninkrijk)",
    // [Auto-translated] "English (Ireland)"
    "en-IE": "Engels (Ierland)",
    // [Auto-translated] "English (India)"
    "en-IN": "Engels (India)",
    // [Auto-translated] "English (New Zealand)"
    "en-NZ": "Engels (Nieuw-Zeeland)",
    // [Auto-translated] "English (South Africa)"
    "en-ZA": "Engels (Zuid-Afrika)",
    // [Auto-translated] "Spanish"
    es: "Spaans",
    // [Auto-translated] "Estonian"
    et: "Ests",
    // [Auto-translated] "Basque"
    eu: "Baskisch",
    // [Auto-translated] "Persian"
    fa: "Perzisch",
    // [Auto-translated] "Finnish"
    fi: "Fins",
    // [Auto-translated] "Filipino"
    fil: "Filipijns",
    // [Auto-translated] "French"
    fr: "Frans",
    // [Auto-translated] "French (Canada)"
    "fr-CA": "Frans (Canada)",
    // [Auto-translated] "French (Switzerland)"
    "fr-CH": "Frans (Zwitserland)",
    // [Auto-translated] "Hebrew"
    he: "Hebreeuws",
    // [Auto-translated] "Hindi"
    hi: "Hindi",
    // [Auto-translated] "Croatian"
    hr: "Kroatisch",
    // [Auto-translated] "Haitian Creole"
    ht: "Haïtiaans",
    // [Auto-translated] "Hungarian"
    hu: "Hongaars",
    // [Auto-translated] "Indonesian"
    id: "Indonesisch",
    // [Auto-translated] "Icelandic"
    is: "IJslands",
    // [Auto-translated] "Italian"
    it: "Italiaans",
    // [Auto-translated] "Japanese"
    ja: "Japans",
    // [Auto-translated] "Georgian"
    ka: "Georgisch",
    // [Auto-translated] "Kazakh"
    kk: "Kazachs",
    // [Auto-translated] "Korean"
    ko: "Koreaans",
    // [Auto-translated] "Lithuanian"
    lt: "Litouws",
    // [Auto-translated] "Latvian"
    lv: "Lets",
    // [Auto-translated] "Macedonian"
    mk: "Macedonisch",
    // [Auto-translated] "Burmese"
    mm: "Birmaans",
    // [Auto-translated] "Malay"
    ms: "Maleis",
    // [Auto-translated] "Dutch"
    nl: "Nederlands",
    // [Auto-translated] "Dutch (Belgium)"
    "nl-BE": "Nederlands (België)",
    // [Auto-translated] "Norwegian"
    no: "Noors",
    // [Auto-translated] "Polish"
    pl: "Pools",
    // [Auto-translated] "Portuguese"
    pt: "Portugees",
    // [Auto-translated] "Portuguese (Brazil)"
    "pt-BR": "Portugees (Brazilië)",
    // [Auto-translated] "Romanian"
    ro: "Roemeens",
    // [Auto-translated] "Russian"
    ru: "Russisch",
    // [Auto-translated] "Slovak"
    sk: "Slowaaks",
    // [Auto-translated] "Slovenian"
    sl: "Sloveens",
    // [Auto-translated] "Serbian"
    sr: "Servisch",
    // [Auto-translated] "Swedish"
    sv: "Zweeds",
    // [Auto-translated] "Swahili"
    sw: "Swahili",
    // [Auto-translated] "Telugu"
    tel: "Telugu",
    // [Auto-translated] "Tajik"
    tg: "Tadzjieks",
    // [Auto-translated] "Thai"
    th: "Thais",
    // [Auto-translated] "Turkish"
    tr: "Turks",
    // [Auto-translated] "Ukrainian"
    uk: "Oekraïens",
    // [Auto-translated] "Urdu"
    ur: "Urdu",
    // [Auto-translated] "Vietnamese"
    vi: "Vietnamees",
    // [Auto-translated] "Chinese"
    zh: "Chinees",
    // [Auto-translated] "Chinese (Simplified)"
    "zh-CN": "Chinees (vereenvoudigd)",
    // [Auto-translated] "Chinese (Traditional)"
    "zh-TW": "Chinees (Traditioneel)"
  },
  // Operators
  op: {
    // "Empty"
    empty: "is leeg",
    // "Not empty"
    notempty: "is niet leeg",
    // "Equals"
    equal: "gelijk is",
    // "Does not equal"
    notequal: "niet gelijk",
    // "Contains"
    contains: "bevat",
    // "Does not contain"
    notcontains: "bevat niet",
    // "Any of"
    anyof: "een van",
    // [Auto-translated] "None of"
    noneof: "Geen van",
    // "All of"
    allof: "alles van",
    // "Greater than"
    greater: "groter",
    // "Less than"
    less: "minder",
    // "Greater than or equal to"
    greaterorequal: "groter of gelijk aan",
    // "Less than or equal to"
    lessorequal: "minder of gelijk aan",
    // [Auto-translated] "and"
    and: "en",
    // [Auto-translated] "or"
    or: "of"
  },
  // Preview (Survey)
  ts: {
    // "Select the page to test it"
    selectPage: "Selecteer de pagina om deze te testen:",
    // "Show invisible elements"
    showInvisibleElements: "Toon onzichtbare elementen",
    // [Auto-translated] "Hide invisible elements"
    hideInvisibleElements: "Onzichtbare elementen verbergen",
    // [Auto-translated] "Previous"
    prevPage: "Vorig",
    // [Auto-translated] "Next"
    nextPage: "Volgend"
  },
  validators: {
    // "Answer count"
    answercountvalidator: "Aantal antwoorden",
    // "Email"
    emailvalidator: "E-mail",
    // "Expression"
    expressionvalidator: "Uitdrukking",
    // "Number"
    numericvalidator: "Numeriek",
    // [Auto-translated] "Regex"
    regexvalidator: "Regex",
    // "Text"
    textvalidator: "Tekst"
  },
  triggers: {
    // "Complete survey"
    completetrigger: "Volledige enquête",
    // "Set answer"
    setvaluetrigger: "Ingestelde waarde",
    // "Copy answer"
    copyvaluetrigger: "Kopie waarde",
    // "Skip to question"
    skiptrigger: "Ga naar de vraag",
    // "Run expression"
    runexpressiontrigger: "Run expressie",
    // "change visibility (deprecated)"
    visibletrigger: "Zichtbaarheid wijzigen (verouderd)"
  },
  peplaceholder: {
    regionalformat: {
      // [Auto-translated] "Same as survey language"
      locale: "Hetzelfde als de enquêtetaal"
    },
    patternmask: {
      // "Ex.: +1(999)-999-99-99"
      pattern: "Vb.: +1(999)-999-99-99"
    },
    datetimemask: {
      // "Ex.: mm/dd/yyyy HH:MM:ss"
      pattern: "Bijv.: mm/dd/jjjj"
    },
    panelbase: {
      // [Auto-translated] "Ex.: 200px"
      questionTitleWidth: "Bijv.: 200px"
    },
    panellayoutcolumn: {
      // "Ex.: 30%"
      effectiveWidth: "Excl.: 30%",
      // "Ex.: 200px"
      questionTitleWidth: "Bijv.: 200px"
    }
  },
  pehelp: {
    panel: {
      // "A panel ID that is not visible to respondents."
      name: "Een panel-ID die niet zichtbaar is voor respondenten.",
      // [Auto-translated] "Type a panel subtitle."
      description: "Typ een deelvenster ondertiteling.",
      // "Use the magic wand icon to set a conditional rule that determines panel visibility."
      visibleIf: "Gebruik het pictogram van de toverstaf om een voorwaardelijke regel in te stellen die de zichtbaarheid van het deelvenster bepaalt.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the panel."
      enableIf: "Gebruik het pictogram van de toverstaf om een voorwaardelijke regel in te stellen die de alleen-lezen modus voor het deelvenster uitschakelt.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "Gebruik het toverstafpictogram om een voorwaardelijke regel in te stellen die het verzenden van enquêtes verhindert, tenzij ten minste één geneste vraag een antwoord heeft.",
      // [Auto-translated] "Applies to all questions within this panel. When set to \"Hidden\", it also hides question descriptions. If you want to override this setting, define title alignment rules for individual questions. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default). "
      questionTitleLocation: "Geldt voor alle vragen in dit panel. Als het is ingesteld op \"Verborgen\", worden ook vraagbeschrijvingen verborgen. Als u deze instelling wilt overschrijven, definieert u regels voor titeluitlijning voor afzonderlijke vragen. De optie \"Overnemen\" past de instelling op paginaniveau (indien ingesteld) of enquêteniveau (\"Bovenaan\" standaard) toe. ",
      // [Auto-translated] "Sets consistent width for question titles when they are aligned to the left of their question boxes. Accepts CSS values (px, %, in, pt, etc.)."
      questionTitleWidth: "Hiermee stelt u een consistente breedte in voor vraagtitels wanneer deze links van de vraagvakken zijn uitgelijnd. Accepteert CSS-waarden (px, %, in, pt, enz.).",
      // "Sets the location of an error message in relation to all questions within the panel. The \"Inherit\" option applies the page-level (if set) or survey-level setting."
      questionErrorLocation: "Hiermee stelt u de locatie van een foutmelding in met betrekking tot alle vragen in het panel. De optie \"Overnemen\" past de instelling op paginaniveau (indien ingesteld) of enquêteniveau toe.",
      // [Auto-translated] "Keeps the original order of questions or randomizes them. The \"Inherit\" option applies the page-level (if set) or survey-level setting."
      questionOrder: "Behoudt de oorspronkelijke volgorde van vragen of maakt ze willekeurig. De optie \"Overnemen\" past de instelling op paginaniveau (indien ingesteld) of enquêteniveau toe.",
      // "Repositions the panel to the end of a selected page."
      page: "Hiermee verplaatst u het deelvenster naar het einde van een geselecteerde pagina.",
      // [Auto-translated] "Adds space or margin between the panel content and the left border of the panel box."
      innerIndent: "Hiermee voegt u ruimte of marge toe tussen de inhoud van het deelvenster en de linkerrand van het deelvenstervak.",
      // "Unselect to display the panel in one line with the previous question or panel. The setting doesn't apply if the panel is the first element in your form."
      startWithNewLine: "Schakel de optie uit om het deelvenster op één regel weer te geven met de vorige vraag of het vorige deelvenster. De instelling is niet van toepassing als het deelvenster het eerste element in uw formulier is.",
      // "Choose from: \"Expanded\" - the panel is displayed in full and can be collapsed; \"Collapsed\" - the panel displays only the title and description and can be expanded; \"Locked\" - the panel is displayed in full and cannot be collapsed."
      state: "Kies uit: \"Uitgevouwen\" - het paneel wordt volledig weergegeven en kan worden ingeklapt; \"Samengevouwen\" - het paneel toont alleen de titel en beschrijving en kan worden uitgevouwen; \"Vergrendeld\" - het paneel wordt volledig weergegeven en kan niet worden ingeklapt.",
      // [Auto-translated] "Sets the width of the panel in proportion to other survey elements in the same line. Accepts CSS values (px, %, in, pt, etc.)."
      width: "Hiermee stelt u de breedte van het deelvenster in verhouding tot andere meetelementen in dezelfde lijn. Accepteert CSS-waarden (px, %, %, in, pt, enz.).",
      // [Auto-translated] "Assigns numbers to questions nested within this panel."
      showQuestionNumbers: "Wijst nummers toe aan vragen die in dit deelvenster zijn genest.",
      // [Auto-translated] "Specifies how many columns this panel spans within the grid layout."
      effectiveColSpan: "Hiermee geeft u aan hoeveel kolommen dit deelvenster beslaat binnen de rasterlay-out.",
      // [Auto-translated] "This table lets you configure each grid column within the panel. It automatically sets the width percentage for each column based on the maximum number of elements in a row. To customize the grid layout, manually adjust these values and define the title width for all questions in each column."
      gridLayoutColumns: "Met deze tabel kunt u elke rasterkolom in het deelvenster configureren. Het stelt automatisch het breedtepercentage voor elke kolom in op basis van het maximale aantal elementen in een rij. Als u de rasterlay-out wilt aanpassen, past u deze waarden handmatig aan en definieert u de titelbreedte voor alle vragen in elke kolom.",
      // [Auto-translated] "Specifies how questions inside this panel appear when they are read-only. \"Read-Only\" displays the questions with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the parent panel, page, or survey (\"Read-Only\" by default)."
      readOnlyMode: "Geeft aan hoe vragen in dit paneel verschijnen wanneer ze alleen-lezen zijn. \"Alleen-lezen\" toont de vragen met hun gebruikelijke invoerbesturing, maar uitgeschakeld voor bewerking. \"Weergave\" toont antwoorden als tekst of andere niet-interactieve elementen. \"Inherit\" gebruikt de modus die is ingesteld voor het ouderpaneel, pagina of enquête (\"Alleen-lezen\" standaard)."
    },
    paneldynamic: {
      // "A panel ID that is not visible to respondents."
      name: "Een panel-ID die niet zichtbaar is voor respondenten.",
      // "Type a panel subtitle."
      description: "Typ een ondertitel in het deelvenster.",
      // "Use the magic wand icon to set a conditional rule that determines panel visibility."
      visibleIf: "Gebruik het pictogram van de toverstaf om een voorwaardelijke regel in te stellen die de zichtbaarheid van het deelvenster bepaalt.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the panel."
      enableIf: "Gebruik het pictogram van de toverstaf om een voorwaardelijke regel in te stellen die de alleen-lezen modus voor het deelvenster uitschakelt.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "Gebruik het toverstafpictogram om een voorwaardelijke regel in te stellen die het verzenden van enquêtes verhindert, tenzij ten minste één geneste vraag een antwoord heeft.",
      // "Applies to all questions within this dynamic panel. If you want to override this setting, define title alignment rules for individual questions. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default)."
      templateQuestionTitleLocation: "Geldt voor alle vragen binnen dit panel. Als u deze instelling wilt overschrijven, definieert u regels voor titeluitlijning voor afzonderlijke vragen. De optie \"Overnemen\" past de instelling op paginaniveau (indien ingesteld) of enquêteniveau (\"Standaard bovenaan\") toe.",
      // "Sets consistent width for question titles when they are aligned to the left of their question boxes. Accepts CSS values (px, %, in, pt, etc.)."
      templateQuestionTitleWidth: "Hiermee stelt u een consistente breedte in voor vraagtitels wanneer deze links van de vraagvakken zijn uitgelijnd. Accepteert CSS-waarden (px, %, %, in, pt, enz.).",
      // "Sets the location of an error message in relation to a question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default)."
      templateErrorLocation: "Hiermee stelt u de locatie in van een foutmelding met betrekking tot een vraag met ongeldige invoer. Kies tussen: \"Top\" - er wordt een fouttekst bovenaan het vraagvak geplaatst; \"Onderaan\" - er wordt een fouttekst onderaan het vraagvak geplaatst. De optie \"Overnemen\" past de instelling op paginaniveau (indien ingesteld) of enquêteniveau (\"Standaard bovenaan\") toe.",
      // "Sets the location of an error message in relation to all questions within the panel. The \"Inherit\" option applies the page-level (if set) or survey-level setting."
      errorLocation: "Hiermee stelt u de locatie van een foutmelding in met betrekking tot alle vragen in het panel. De optie \"Overnemen\" past de instelling op paginaniveau (indien ingesteld) of enquêteniveau toe.",
      // "Repositions the panel to the end of a selected page."
      page: "Hiermee verplaatst u het deelvenster naar het einde van een geselecteerde pagina.",
      // [Auto-translated] "Adds space or margin between the panel content and the left border of the panel box."
      indent: "Hiermee voegt u ruimte of marge toe tussen de inhoud van het deelvenster en de linkerrand van het deelvenster.",
      // "Unselect to display the panel in one line with the previous question or panel. The setting doesn't apply if the panel is the first element in your form."
      startWithNewLine: "Schakel de optie uit om het deelvenster op één regel weer te geven met de vorige vraag of het vorige deelvenster. De instelling is niet van toepassing als het deelvenster het eerste element in uw formulier is.",
      // "Choose from: \"Expanded\" - the panel is displayed in full and can be collapsed; \"Collapsed\" - the panel displays only the title and description and can be expanded; \"Locked\" - the panel is displayed in full and cannot be collapsed."
      state: "Kies uit: \"Uitgevouwen\" - het paneel wordt volledig weergegeven en kan worden ingeklapt; \"Samengevouwen\" - het paneel toont alleen de titel en beschrijving en kan worden uitgevouwen; \"Vergrendeld\" - het paneel wordt volledig weergegeven en kan niet worden ingeklapt.",
      // "Sets the width of the panel in proportion to other survey elements in the same line. Accepts CSS values (px, %, in, pt, etc.)."
      width: "Hiermee stelt u de breedte van het paneel in verhouding tot andere enquête-elementen in dezelfde lijn. Accepteert CSS-waarden (px, %, in, pt, enz.).",
      // "Type in a template for entry titles. Use {panelIndex} for the entry's general position and {visiblePanelIndex} for its order among visible entries. Insert these placeholders into the pattern to add automatic numbering."
      templateTitle: "Typ een sjabloon voor dynamische paneeltitels. Gebruik {panelIndex} voor de algemene positie van het paneel en {visiblePanelIndex} voor de volgorde tussen de zichtbare panelen. Voeg deze tijdelijke aanduidingen toe aan het patroon om automatische nummering toe te voegen.",
      // [Auto-translated] "A fallback text for entry titles that applies when the entry title pattern doesn't produce a meaningful value. Use {panelIndex} for the entry's general position and {visiblePanelIndex} for its order among visible entries."
      templateTitlePlaceholder: "Een fallback-tekst voor invoertitels die van toepassing is wanneer het invoertitelpatroon geen betekenisvolle waarde oplevert. Gebruik {panelIndex} voor de algemene positie van de entry en {visiblePanelIndex} voor de volgorde tussen zichtbare items.",
      // "Type in a template for tab titles. Use {panelIndex} for an entry's general position and {visiblePanelIndex} for its order among visible entries. Insert these placeholders into the pattern to add automatic numbering."
      templateTabTitle: "Typ een sjabloon voor tabbladtitels. Gebruik {panelIndex} voor de algemene positie van een paneel en {visiblePanelIndex} voor de volgorde tussen zichtbare panelen. Voeg deze tijdelijke aanduidingen toe aan het patroon om automatische nummering toe te voegen.",
      // "A fallback text for tab titles that applies when the tab title pattern doesn't produce a meaningful value."
      tabTitlePlaceholder: "Een terugvaltekst voor tabbladtitels die van toepassing is wanneer het patroon van de tabbladtitel geen zinvolle waarde oplevert.",
      // "This setting allows you to control the visibility of individual entries within the dynamic panel. Use the `{panel}` placeholder to reference the current entry in your expression."
      templateVisibleIf: "Met deze instelling kunt u de zichtbaarheid van afzonderlijke panelen binnen het dynamische paneel regelen. Gebruik de tijdelijke aanduiding '{panel}' om te verwijzen naar het huidige deelvenster in uw expressie.",
      // "This setting is automatically inherited by all questions within this dynamic panel. If you want to override this setting, define title alignment rules for individual questions. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default)."
      titleLocation: "Deze instelling wordt automatisch overgenomen door alle vragen in dit paneel. Als u deze instelling wilt overschrijven, definieert u regels voor titeluitlijning voor afzonderlijke vragen. De optie \"Overnemen\" past de instelling op paginaniveau (indien ingesteld) of enquêteniveau (\"Standaard bovenaan\") toe.",
      // "The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Under the panel title\" by default)."
      descriptionLocation: "De optie \"Overnemen\" past de instelling op paginaniveau (indien ingesteld) of enquêteniveau toe (\"Standaard onder de paneeltitel\").",
      // "Defines the position of a newly added entry. By default, new entries are added to the end. Select \"Next\" to insert a new entry after the current one."
      newPanelPosition: "Definieert de positie van een nieuw toegevoegd deelvenster. Standaard worden er nieuwe panelen aan het einde toegevoegd. Selecteer \"Volgende\" om een nieuw paneel in te voegen na het huidige.",
      // [Auto-translated] "Duplicates answers from the last entry and assigns them to the next added entry."
      copyDefaultValueFromLastEntry: "Dupliceert antwoorden van de laatste invoer en wijst ze toe aan de volgende toegevoegde invoer.",
      // "Reference a question name to require a user to provide a unique response for this question in each entry."
      keyName: "Verwijs naar een vraagnaam om te vereisen dat een gebruiker in elk deelvenster een uniek antwoord geeft op deze vraag.",
      // [Auto-translated] "Triggers a confirmation prompt before removing an entry."
      confirmDelete: "Activeert een bevestigingsprompt voordat een item wordt verwijderd.",
      // [Auto-translated] "Specify an expression that calculates the number of entries. This expression overrides the \"Initial number of entries\" setting and is reevaluated whenever the values it references change. The result is limited by the \"Minimum number of entries\" and \"Maximum number of entries\" settings. While this expression is set, respondents cannot add or remove entries manually."
      panelCountExpression: "Specificeer een expressie die het aantal vermeldingen berekent. Deze uitdrukking overschrijft de instelling \"Initiële aanstellingen\" en wordt opnieuw geëvalueerd telkens wanneer de waarden die hij verwijst veranderen. Het resultaat wordt beperkt door de instellingen \"Minimum aantal vermeldingen\" en \"Maximaal aantal vermeldingen\". Terwijl deze uitdrukking is ingesteld, kunnen respondenten geen vermeldingen handmatig toevoegen of verwijderen.",
      // [Auto-translated] "Specifies the number of entries displayed on each page of the panel. `0` disables pagination and displays all entries."
      pageSize: "Specificeert het aantal vermeldingen dat op elke pagina van het paneel wordt weergegeven. '0' schakelt de paginering uit en toont alle vermeldingen.",
      // [Auto-translated] "Allows respondents to sort entries using the sort bar."
      allowSort: "Stelt respondenten in staat om vermeldingen te sorteren met behulp van de sorteerbalk.",
      // [Auto-translated] "Defines the initial entry order. Respondents can change it if sorting is allowed. When sorting by multiple questions, each question sorts entries within the order established by the preceding question. Drag questions to change their priority."
      sortCriteria: "Definieert de initiële invoervolgorde. Respondenten kunnen deze wijzigen als sorteren is toegestaan. Bij sorteren op meerdere vragen sorteert elke vraag de vermeldingen binnen de volgorde die door de voorgaande vraag is vastgesteld. Sleep vragen om hun prioriteit te veranderen.",
      // [Auto-translated] "Assigns numbers to questions nested within the dynamic panel."
      showQuestionNumbers: "Wijst nummers toe aan vragen die zijn genest in het dynamische paneel."
    },
    matrixdynamic: {
      // [Auto-translated] "Allows respondents to sort rows by clicking column headers or using the sort bar."
      allowSort: "Stelt respondenten in staat om rijen te sorteren door op kolomkoppen te klikken of de sorteerbalk te gebruiken.",
      // [Auto-translated] "Defines the initial row order. Respondents can change it if sorting is allowed. When sorting by multiple columns, each column sorts rows within the order established by the preceding column. Drag columns to change their priority."
      sortCriteria: "Definieert de initiële rijvolgorde. Respondenten kunnen deze wijzigen als sorteren is toegestaan. Bij sorteren op meerdere kolommen sorteert elke kolom rijen binnen de volgorde die door de voorgaande kolom is vastgesteld. Sleep kolommen om hun prioriteit te wijzigen.",
      // [Auto-translated] "\"Auto\" displays the sort bar only when the matrix has no sortable column headers: the headers are hidden, the matrix uses the mobile layout, or rows are transposed to columns. \"Always\" displays the sort bar even when sortable column headers are visible."
      showSortBar: "\"Auto\" toont de sorteerbalk alleen wanneer de matrix geen sorteerbare kolomkoppen heeft: de kopstukken zijn verborgen, de matrix gebruikt de mobiele indeling, of rijen worden omgezet naar kolommen. \"Altijd\" toont de sorteerbalk zelfs wanneer sorteerbare kolomkoppen zichtbaar zijn.",
      // [Auto-translated] "Specify an expression that calculates the number of rows. This expression overrides the \"Initial number of rows\" setting and is reevaluated whenever the values it references change. The result is limited by the \"Minimum number of rows\" and \"Maximum number of rows\" settings. While this expression is set, respondents cannot add or remove rows manually."
      rowCountExpression: "Specificeer een expressie die het aantal rijen berekent. Deze uitdrukking overschrijft de instelling \"Initiële aantal rijen\" en wordt opnieuw geëvalueerd telkens wanneer de waarden die hij verwijst veranderen. Het resultaat wordt beperkt door de instellingen \"Minimum aantal rijen\" en \"Maximaal aantal rijen\". Zolang deze uitdrukking is ingesteld, kunnen respondenten geen rijen handmatig toevoegen of verwijderen.",
      // [Auto-translated] "Triggers a confirmation prompt before removing a row."
      confirmDelete: "Activeert een bevestigingsprompt voordat een rij wordt verwijderd.",
      // [Auto-translated] "Automatically expands the detail section when a new row is added to the matrix."
      detailPanelShowOnAdding: "Breidt de detailsectie automatisch uit wanneer een nieuwe rij aan de matrix wordt toegevoegd."
    },
    // [Auto-translated] "Specifies the number of rows displayed on each page of the matrix. `0` disables pagination and displays all rows."
    pageSize: "Specificeert het aantal rijen dat op elke pagina van de matrix wordt weergegeven. '0' schakelt de paginering uit en toont alle rijen.",
    // [Auto-translated] "Specifies how many fields a respondent can sort by at once."
    maxSortLevel: "Geeft aan hoeveel velden een respondent tegelijk kan sorteren.",
    // "Duplicates answers from the last row and assigns them to the next added dynamic row."
    copyDefaultValueFromLastEntry: "Dupliceert antwoorden uit de laatste rij en wijst ze toe aan de volgende toegevoegde dynamische rij.",
    // [Auto-translated] "This setting allows you to assign a default answer value based on an expression. The expression can include basic calculations - `{q1_id} + {q2_id}`, Boolean expressions, such as `{age} > 60`, and functions: `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc. The value determined by this expression serves as the initial default value that can be overridden by a respondent's manual input."
    defaultValueExpression: "Met deze instelling kunt u een standaardantwoordwaarde toewijzen op basis van een expressie. De expressie kan basisberekeningen bevatten - '{q1_id} + {q2_id}', Booleaanse expressies, zoals '{age} > 60', en functies: 'iif()', 'today()', 'age()', 'min()', 'max()', 'avg()', enz. De waarde die door deze expressie wordt bepaald, dient als de oorspronkelijke standaardwaarde die kan worden overschreven door de handmatige invoer van een respondent.",
    // "Use the magic wand icon to set a conditional rule that determines when a respondent's input is reset to the value based on the \"Default value expression\" or \"Set value expression\" or to the \"Default answer\" value (if either is set)."
    resetValueIf: "Gebruik het toverstafpictogram om een voorwaardelijke regel in te stellen die bepaalt wanneer de invoer van een respondent wordt teruggezet naar de waarde op basis van de \"Standaardwaarde-expressie\" of \"Waarde-expressie instellen\" of naar de waarde \"Standaardantwoord\" (als een van beide is ingesteld).",
    // "Use the magic wand icon to set a conditional rule that determines when to run the \"Set value expression\" and dynamically assign the resulting value as a response."
    setValueIf: "Gebruik het pictogram van de toverstaf om een voorwaardelijke regel in te stellen die bepaalt wanneer de expressie 'Waarde instellen' moet worden uitgevoerd en wijs de resulterende waarde dynamisch toe als antwoord.",
    // "Specify an expression that defines the value to be set when the conditions in the \"Set value if\" rule are met. The expression can include basic calculations - `{q1_id} + {q2_id}`, Boolean expressions, such as `{age} > 60`, and functions: `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc. The value determined by this expression can be overridden by a respondent's manual input."
    setValueExpression: "Geef een expressie op die de waarde definieert die moet worden ingesteld wanneer aan de voorwaarden in de regel 'Waarde instellen als' wordt voldaan. De expressie kan basisberekeningen bevatten - '{q1_id} + {q2_id}', Booleaanse expressies, zoals '{age} > 60', en functies: 'iif()', 'today()', 'age()', 'min()', 'max()', 'avg()', enz. De waarde die door deze expressie wordt bepaald, kan worden overschreven door de handmatige invoer van een respondent.",
    // "Survey Creator allows you to manually adjust the inline widths of form elements to control the layout. If this doesn't produce the desired outcome, you can enable the grid layout, which structures form elements using a column-based system. To configure layout columns, select a page or panel and use the \"Question Settings\" → \"Grid columns\" table. To adjust how many columns a question spans, select it and set the desired value in the \"Layout\" → \"Column span\" field."
    gridLayoutEnabled: "Met Survey Creator kunt u de inlinebreedtes van formulierelementen handmatig aanpassen om de lay-out te beheren. Als dit niet het gewenste resultaat oplevert, kunt u de rasterlay-out inschakelen, waarvan de structuren elementen vormen met behulp van een op kolommen gebaseerd systeem. Om lay-outkolommen te configureren, selecteer je een pagina of paneel en gebruik je de tabel \"Vraaginstellingen\" → \"Rasterkolommen\". Om aan te passen hoeveel kolommen een vraag beslaat, selecteer je deze en stel je de gewenste waarde in in het veld \"Lay-out\" → \"Kolomspanwijdte\".",
    question: {
      // "A question ID that is not visible to respondents."
      name: "Een vraag-ID die niet zichtbaar is voor respondenten.",
      // "Type a question subtitle."
      description: "Typ de ondertitel van een vraag.",
      // "Use the magic wand icon to set a conditional rule that determines question visibility."
      visibleIf: "Gebruik het toverstafpictogram om een voorwaardelijke regel in te stellen die de zichtbaarheid van de vraag bepaalt.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the question."
      enableIf: "Gebruik het toverstafpictogram om een voorwaardelijke regel in te stellen die de alleen-lezen modus voor de vraag uitschakelt.",
      // "Use the magic wand icon to set a conditional rule that prevents survey advancing or submission unless the question received an answer."
      requiredIf: "Gebruik het toverstafpictogram om een voorwaardelijke regel in te stellen die voorkomt dat de enquête wordt voortgezet of verzonden, tenzij de vraag een antwoord heeft gekregen.",
      // [Auto-translated] "Unselect to display the question in one line with the previous question or panel. The setting doesn't apply if the question is the first element in your form."
      startWithNewLine: "Schakel de optie uit om de vraag op één regel weer te geven met de vorige vraag of het vorige deelvenster. De instelling is niet van toepassing als de vraag het eerste element in uw formulier is.",
      // "Repositions the question to the end of a selected page."
      page: "Hiermee verplaatst u de vraag naar het einde van een geselecteerde pagina.",
      // "Choose from: \"Expanded\" - the question box is displayed in full and can be collapsed; \"Collapsed\" - the question box displays only the title and description and can be expanded; \"Locked\" - the question box is displayed in full and cannot be collapsed."
      state: "Kies uit: \"Uitgevouwen\" - het vraagvak wordt volledig weergegeven en kan worden ingeklapt; \"Samengevouwen\" - het vraagvak toont alleen de titel en beschrijving en kan worden uitgevouwen; \"Vergrendeld\" - het vraagvak wordt volledig weergegeven en kan niet worden ingeklapt.",
      // "Overrides title alignment rules defined on a panel, page, or survey level. When set to \"Hidden\", it also hides question descriptions. The \"Inherit\" option applies any higher-level settings (if set) or survey-level setting (\"Top\" by default)."
      titleLocation: "Hiermee worden regels voor titeluitlijning overschreven die zijn gedefinieerd op paneel-, pagina- of enquêteniveau. De optie \"Overnemen\" past alle instellingen op een hoger niveau (indien ingesteld) of instellingen op enquêteniveau (\"Top\" standaard) toe.",
      // "The \"Inherit\" option applies the survey-level setting (\"Under the question title\" by default)."
      descriptionLocation: "De optie \"Overnemen\" past de instelling op enquêteniveau toe (\"Standaard onder de vraagtitel\").",
      // "Sets the location of an error message in relation to the question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box. The \"Inherit\" option applies the survey-level setting (\"Top\" by default)."
      errorLocation: "Hiermee stelt u de locatie van een foutmelding in ten opzichte van de vraag met ongeldige invoer. Kies tussen: \"Top\" - er wordt een fouttekst bovenaan het vraagvak geplaatst; \"Onderaan\" - er wordt een fouttekst onderaan het vraagvak geplaatst. De optie \"Overnemen\" past de instelling op enquêteniveau toe (\"Top\" standaard).",
      // "Adds space or margin between the question content and the left border of the question box."
      indent: "Hiermee voegt u ruimte of marge toe tussen de inhoud van de vraag en de linkerrand van het vraagvak.",
      // "Sets the width of the question in proportion to other survey elements in the same line. Accepts CSS values (px, %, in, pt, etc.)."
      width: "Hiermee stelt u de breedte van de vraag in verhouding tot andere enquête-elementen in dezelfde regel. Accepteert CSS-waarden (px, %, in, pt, enz.).",
      // "Choose from: \"On lost focus\" - the value is updated when the input field loses focus; \"While typing\" - the value is updated in real-time, as users are typing. The \"Inherit\" option applies the survey-level setting (\"On lost focus\" by default)."
      textUpdateMode: "Kies uit: \"Bij verloren focus\" - de waarde wordt bijgewerkt wanneer het invoerveld de focus verliest; \"Tijdens het typen\" - de waarde wordt in realtime bijgewerkt, terwijl gebruikers typen. Met de optie \"Overerven\" wordt de instelling op enquêteniveau toegepast (\"Standaard bij verloren focus\").",
      // [Auto-translated] "You can use any web service as a data source for multiple-choice questions. To populate choice values, enter the URL of the service providing the data."
      url: "U kunt elke webservice gebruiken als gegevensbron voor meerkeuzevragen. Als u keuzewaarden wilt invullen, voert u de URL in van de service die de gegevens levert.",
      // [Auto-translated] "A comparison operation used to filter the drop-down list."
      searchMode: "Een vergelijkingsbewerking die wordt gebruikt om de vervolgkeuzelijst te filteren.",
      // [Auto-translated] "Long texts in choice options will automatically generate line breaks to fit within the drop-down menu. Unselect if you want the texts to clip."
      textWrapEnabled: "Lange teksten in keuze-opties genereren automatisch regeleinden die in het vervolgkeuzemenu passen. Schakel de selectie uit als u wilt dat de teksten worden afgekapt.",
      // [Auto-translated] "Specifies how many columns this question spans within the grid layout."
      effectiveColSpan: "Hiermee geeft u aan hoeveel kolommen deze vraag beslaat binnen de rasterlay-out.",
      // [Auto-translated] "Specifies how the question appears when it is read-only. \"Read-Only\" displays the question with its usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the parent panel, page, or survey (\"Read-Only\" by default)."
      readOnlyMode: "Geeft aan hoe de vraag eruitziet wanneer deze alleen-lezen is. \"Alleen-lezen\" toont de vraag met de gebruikelijke invoerbesturing, maar uitgeschakeld voor bewerking. \"Weergave\" toont antwoorden als tekst of andere niet-interactieve elementen. \"Inherit\" gebruikt de modus die is ingesteld voor het ouderpaneel, de pagina of de enquête (\"Alleen-lezen\" standaard).",
      // [Auto-translated] "Displays hints for available keyboard actions below this question. The \"Inherit\" option applies the survey-level setting."
      showKeyboardHints: "Toont hints voor beschikbare toetsenbordacties onder deze vraag. De optie \"Inherit\" past de instelling op surveyniveau toe."
    },
    surveyvalidator: {
      // "Use the magic wand icon to define when the question's value is considered valid."
      expression: "Gebruik het toverstokpictogram om te definiëren wanneer de waarde van de vraag als geldig wordt beschouwd.",
      // [Auto-translated] "Errors block progress until resolved. Warnings highlight issues but allow to continue. Informational notes offer additional context or neutral guidance. When using warnings or informational notes, we recommend enabling immediate validation: \"Survey\" → \"Validation\" → \"Run validation\" → \"After an answer has changed\"."
      notificationType: "Fouten blokkeren de voortgang totdat ze zijn opgelost. Waarschuwingen markeren problemen, maar laten doorgaan toe. Informatieve notities bieden extra context of neutrale begeleiding. Wanneer u waarschuwingen of informatieve notities gebruikt, raden we aan om onmiddellijke validatie in te schakelen: 'Enquête' → 'Validatie' → 'Validatie uitvoeren' → 'Nadat een antwoord is gewijzigd'."
    },
    signaturepad: {
      // "Sets the width of the displayed signature area and the resulting image."
      signatureWidth: "Hiermee stelt u de breedte van het weergegeven handtekeninggebied en de resulterende afbeelding in.",
      // "Sets the height of the displayed signature area and the resulting image."
      signatureHeight: "Hiermee stelt u de hoogte in van het weergegeven handtekeninggebied en de resulterende afbeelding.",
      // "Select if you want the signature area to fill all available space within the question box while maintaining the default 3:2 aspect ratio. When custom width and height values are set, the setting will keep the aspect ratio of these dimensions."
      signatureAutoScaleEnabled: "Selecteer of u wilt dat het handtekeninggebied alle beschikbare ruimte in het vraagvak vult met behoud van de standaardverhouding van 3:2. Wanneer aangepaste breedte- en hoogtewaarden zijn ingesteld, blijft de hoogte-breedteverhouding van deze afmetingen behouden."
    },
    file: {
      // "Specifies the display height of uploaded images in the preview and the actual height of images taken with the camera. In single file upload mode, the display height is limited by the preview area; in multiple file upload mode, it is limited by the thumbnail area."
      imageHeight: "Hiermee geeft u de weergavehoogte op van geüploade afbeeldingen in het voorbeeld en de werkelijke hoogte van de foto's die met de camera zijn gemaakt. In de uploadmodus voor één bestand wordt de weergavehoogte beperkt door het voorbeeldgebied; In de modus voor het uploaden van meerdere bestanden wordt dit beperkt door het miniatuurgebied.",
      // "Specifies the display width of uploaded images in the preview and the actual width of images taken with the camera. In single file upload mode, the display width is limited by the preview area; in multiple file upload mode, it is limited by the thumbnail area."
      imageWidth: "Hiermee geeft u de weergavebreedte op van geüploade afbeeldingen in het voorbeeld en de werkelijke breedte van de foto's die met de camera zijn gemaakt. In de uploadmodus voor één bestand wordt de weergavebreedte beperkt door het voorbeeldgebied; In de modus voor het uploaden van meerdere bestanden wordt dit beperkt door het miniatuurgebied.",
      // [Auto-translated] "Displays thumbnail previews for uploaded files when possible. Unselect if you want to show file icons instead."
      allowImagesPreview: "Geeft indien mogelijk miniatuurvoorbeelden weer voor geüploade bestanden. Schakel de selectie uit als u in plaats daarvan bestandspictogrammen wilt weergeven.",
      // [Auto-translated] "Triggers a prompt asking to confirm the file deletion."
      confirmDelete: "Er wordt een prompt geactiveerd waarin wordt gevraagd om het verwijderen van het bestand te bevestigen."
    },
    image: {
      // "The \"Auto\" option automatically determines the suitable mode for display - Image, Video, or YouTube - based on the source URL provided."
      contentMode: "De optie \"Auto\" bepaalt automatisch de geschikte modus voor weergave - Afbeelding, Video of YouTube - op basis van de opgegeven bron-URL."
    },
    imagepicker: {
      // [Auto-translated] "Overrides the minimum and maximum height values."
      imageHeight: "Hiermee worden de minimum- en maximumhoogtewaarden overschreven.",
      // [Auto-translated] "Overrides the minimum and maximum width values."
      imageWidth: "Hiermee worden de waarden voor de minimum- en maximumbreedte overschreven.",
      // [Auto-translated] "\"Value\" serves as an item ID used in conditional rules; \"Text\" is displayed to respondents."
      choices: "\"Waarde\" dient als een item-ID die wordt gebruikt in voorwaardelijke regels; \"Tekst\" wordt weergegeven aan respondenten.",
      // "Choose between \"Image\" and \"Video\" to set the content mode of the media selector. If \"Image\" is selected, ensure that all options provided are image files in the following formats: JPEG, GIF, PNG, APNG, SVG, BMP, ICO. Similarly, if \"Video\" is selected, ensure that all options are direct links to video files in the following formats: MP4, MOV, WMV, FLV, AVI, MKV. Please note that YouTube links are not supported for video options."
      contentMode: "Kies tussen \"Afbeelding\" en \"Video\" om de inhoudsmodus van de mediakiezer in te stellen. Als \"Afbeelding\" is geselecteerd, zorg er dan voor dat alle beschikbare opties afbeeldingsbestanden zijn in de volgende formaten: JPEG, GIF, PNG, APNG, SVG, BMP, ICO. Evenzo, als \"Video\" is geselecteerd, zorg er dan voor dat alle opties directe links zijn naar videobestanden in de volgende formaten: MP4, MOV, WMV, FLV, AVI, MKV. Houd er rekening mee dat YouTube-links niet worden ondersteund voor video-opties."
    },
    comment: {
      // [Auto-translated] "Sets the number of displayed lines in the input field. If the input takes up more lines, the scroll bar will appear."
      rows: "Hiermee stelt u het aantal weergegeven regels in het invoerveld in. Als de invoer meer regels in beslag neemt, verschijnt de schuifbalk."
    },
    // survey templates
    survey: {
      // "Select if you want to prevent respondents from filling out your survey."
      readOnly: "Selecteer deze optie als u wilt voorkomen dat respondenten uw enquête invullen.",
      // [Auto-translated] "Specifies how read-only questions appear, including on the preview page. \"Read-Only\" (default) displays questions with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements."
      readOnlyMode: "Specificeert hoe alleen-lezen-vragen verschijnen, ook op de previewpagina. \"Alleen-lezen\" (standaard) toont vragen met hun gebruikelijke invoerbesturing, maar uitgeschakeld voor bewerking. \"Bekijken\" toont antwoorden als tekst of andere niet-interactieve elementen.",
      // "Sets the location of the progress bar. The \"Auto\" value displays the progress bar above or below the survey header."
      progressBarLocation: "Hiermee stelt u de locatie van de voortgangsbalk in. De waarde \"Auto\" geeft de voortgangsbalk boven of onder de kop van de enquête weer."
    },
    filter: {
      // [Auto-translated] "Select a Multi-Select Matrix or Dynamic Matrix to filter its rows, or a Dynamic Panel to filter its entries."
      targetQuestion: "Selecteer een Multi-Select Matrix of Dynamic Matrix om de rijen te filteren, of een Dynamic Panel om de items te filteren.",
      // [Auto-translated] "When you select a question under **Question to filter**, Survey Creator adds its visible matrix columns or panel questions as filter fields. Remove fields to exclude them from filtering and search. You can also add fields based on hidden columns or questions."
      fields: "Wanneer u een vraag selecteert onder **Vraag om te filteren**, voegt Survey Creator zijn zichtbare matrixkolommen of paneelvragen toe als filtervelden. Verwijder velden om ze uit te sluiten van filteren en zoeken. U kunt ook velden toevoegen op basis van verborgen kolommen of vragen.",
      // [Auto-translated] "The preset applied when the survey starts."
      defaultPreset: "De preset die wordt toegepast wanneer de enquête begint.",
      // [Auto-translated] "The search bar looks for matches in the selected fields. Leave empty to search in all available fields."
      searchFields: "De zoekbalk zoekt naar overeenkomsten in de geselecteerde velden. Laat leeg om in alle beschikbare velden te zoeken."
    },
    filterpreset: {
      // [Auto-translated] "Use field names in curly brackets, for example: {price} < 20 and {category} anyof ['Beverages']."
      expression: "Gebruik veldnamen tussen krullende haakjes, bijvoorbeeld: {price} < 20 en {category} elk van ['Beverages']."
    },
    filterfield: {
      // [Auto-translated] "Select the operators users can apply when filtering by this field. Leave empty to offer all operators supported by the field type."
      operators: "Selecteer de operatoren die gebruikers kunnen toepassen bij het filteren op dit veld. Laat leeg om alle operatoren aan te geven die door het veldtype worden ondersteund."
    },
    matrixdropdowncolumn: {
      // "A column ID that is not visible to respondents."
      name: "Een kolom-id die niet zichtbaar is voor respondenten.",
      // "When enabled for a column, a respondent is required to provide a unique response for each question within this column."
      isUnique: "Als deze optie is ingeschakeld voor een kolom, moet een respondent een uniek antwoord geven voor elke vraag in deze kolom.",
      // "Sets the number of displayed lines in the input field. If the input takes up more lines, the scroll bar will appear."
      rows: "Hiermee stelt u het aantal weergegeven regels in het invoerveld in. Als de invoer meer regels in beslag neemt, verschijnt de schuifbalk.",
      // "Use the magic wand icon to set a conditional rule that determines column visibility."
      visibleIf: "Gebruik het pictogram van de toverstaf om een voorwaardelijke regel in te stellen die de zichtbaarheid van de kolom bepaalt.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the column."
      enableIf: "Gebruik het pictogram van de toverstaf om een voorwaardelijke regel in te stellen waarmee de alleen-lezen modus voor de kolom wordt uitgeschakeld.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "Gebruik het toverstafpictogram om een voorwaardelijke regel in te stellen die het verzenden van enquêtes verhindert, tenzij ten minste één geneste vraag een antwoord heeft.",
      // "When selected, creates an individual column for each choice option."
      showInMultipleColumns: "Als deze optie is geselecteerd, wordt er een afzonderlijke kolom gemaakt voor elke keuzeoptie.",
      // [Auto-translated] "Arranges choice options in a multi-column layout. When set to 0, the options are displayed in a single line. When set to -1, the actual value is inherited from the \"Nested column count\" property of the parent matrix."
      colCount: "Rangschikt keuzeopties in een lay-out met meerdere kolommen. Wanneer deze is ingesteld op 0, worden de opties op één regel weergegeven. Wanneer deze instelling is ingesteld op -1, wordt de werkelijke waarde overgenomen van de eigenschap 'Aantal geneste kolommen' van de bovenliggende matrix.",
      // [Auto-translated] "Specifies how cells in this column appear when they are read-only. \"Read-Only\" displays the cells with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the matrix or survey (\"Read-Only\" by default)."
      readOnlyMode: "Geeft aan hoe cellen in deze kolom verschijnen wanneer ze alleen-lezen zijn. \"Alleen-lezen\" toont de cellen met hun gebruikelijke invoerbesturing, maar uitgeschakeld voor bewerking. \"View\" toont antwoorden als tekst of andere niet-interactieve elementen. \"Inherit\" gebruikt de modus die is ingesteld voor de matrix of survey (\"Alleen-lezen\" standaard)."
    },
    slider: {
      // "The lowest number that users can select."
      min: "Het laagste getal dat gebruikers kunnen selecteren.",
      // "The highest number that users can select."
      max: "Het hoogste aantal dat gebruikers kunnen selecteren.",
      // "The interval between selectable scale values. For example, a step of 5 will allow users to select 0, 5, 10, etc."
      step: "Het interval tussen selecteerbare schaalwaarden. Met een stap van 5 kunnen gebruikers bijvoorbeeld 0, 5, 10, enz. selecteren.",
      // "The minimum distance between the slider thumbs a user can set."
      minRangeLength: "De minimale afstand tussen de schuifknoppen die een gebruiker kan instellen.",
      // "The maximum distance between the slider thumbs a user can set."
      maxRangeLength: "De maximale afstand tussen de schuifknoppen die een gebruiker kan instellen.",
      // "Specifies how many scale labels to generate. A value of -1 means the number is calculated automatically based on the Min value and Max value."
      labelCount: "Geeft aan hoeveel schaallabels moeten worden gegenereerd. Een waarde van -1 betekent dat het getal automatisch wordt berekend op basis van de Min-waarde en de Max-waarde.",
      // "Use `{0}` as a placeholder for the actual value."
      labelFormat: "Gebruik '{0}' als tijdelijke aanduiding voor de werkelijke waarde.",
      // "Allows you to define custom labels at specific values and optionally assign corresponding text to them (e.g., 0 = \"Poor\", 100 = \"Excellent\")."
      customLabels: "Hiermee kunt u aangepaste labels met specifieke waarden definiëren en er optioneel overeenkomstige tekst aan toewijzen (bijv. 0 = \"Slecht\", 100 = \"Uitstekend\").",
      // "Use `{0}` as a placeholder for the actual value."
      tooltipFormat: "Gebruik '{0}' als tijdelijke aanduiding voor de werkelijke waarde.",
      // "Allows users to move one thumb past the other."
      allowSwap: "Hiermee kunnen gebruikers de ene duim langs de andere bewegen.",
      // [Auto-translated] "Displays a button that clears the selected slider value and sets it to undefined."
      allowClear: "Geeft een knop weer waarmee de geselecteerde schuifregelaarwaarde wordt gewist en op niet-gedefinieerd wordt gezet.",
      // "Defines the slider's minimum value dynamically using an expression. Supports basic calculations (e.g, `{q1_id} + {q2_id}`), Boolean logic (e.g., `{age} > 60`), and functions like `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, and more."
      minValueExpression: "Definieert de minimumwaarde van de schuifregelaar dynamisch met behulp van een expressie. Ondersteunt basisberekeningen (bijv. '{q1_id} + {q2_id}'), Booleaanse logica (bijv. '{age} > 60') en functies zoals 'iif()', 'today()', 'age()', 'min()', 'max()', 'avg()' en meer.",
      // "Defines the slider's maximum value dynamically using an expression. Supports basic calculations (e.g, `{q1_id} + {q2_id}`), Boolean logic (e.g., `{age} > 60`), and functions like `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, and more."
      maxValueExpression: "Definieert de maximale waarde van de schuifregelaar dynamisch met behulp van een expressie. Ondersteunt basisberekeningen (bijv. '{q1_id} + {q2_id}'), Booleaanse logica (bijv. '{age} > 60') en functies zoals 'iif()', 'today()', 'age()', 'min()', 'max()', 'avg()' en meer."
    },
    // [Auto-translated] "Makes this choice exclusive. When selected by a user, it will automatically deselect all other options in the question."
    isExclusive: "Maakt deze keuze exclusief. Wanneer een gebruiker deze selecteert, worden automatisch alle andere opties in de vraag gedeselecteerd.",
    matrixcolumn: {
      // [Auto-translated] "Makes checkboxes in this column exclusive. When selected by a user, they will automatically deselect all other checkboxes in the same row."
      isExclusive: "Maakt selectievakjes in deze kolom exclusief. Wanneer een gebruiker deze selecteert, worden alle andere selectievakjes in dezelfde rij automatisch uitgeschakeld."
    },
    // [Auto-translated] "Select if uppercase and lowercase letters in the regular expression must be treated as equivalent."
    caseInsensitive: "Selecteer of hoofdletters en kleine letters in de reguliere expressie als gelijkwaardig moeten worden behandeld.",
    // "Choose from: \"Static\" - sets a fixed width; \"Responsive\" - makes the survey occupy the full width of the screen; \"Auto\" - applies either of the two depending on the question types used."
    widthMode: "Kies uit: \"Statisch\" - stelt een vaste breedte in; \"Responsief\" - zorgt ervoor dat de enquête de volledige breedte van het scherm in beslag neemt; \"Auto\" - past een van de twee toe, afhankelijk van de gebruikte vraagtypen.",
    // [Auto-translated] "Assign a unique cookie value for your survey. The cookie will be set in a respondent's browser upon survey completion to prevent repetitive survey submissions."
    cookieName: "Wijs een unieke cookiewaarde toe aan uw enquête. De cookie wordt na voltooiing van de enquête in de browser van een respondent geplaatst om herhaling van de enquête te voorkomen.",
    // [Auto-translated] "Paste an image link (no size limits) or click the folder icon to browse a file from your computer (up to 64KB)."
    logo: "Plak een afbeeldingslink (geen maximale grootte) of klik op het mappictogram om door een bestand vanaf uw computer te bladeren (maximaal 64 KB).",
    // [Auto-translated] "Sets a logo width in CSS units (px, %, in, pt, etc.)."
    logoWidth: "Hiermee stelt u de breedte van het logo in CSS-eenheden in (px, %, in, pt, enz.).",
    // [Auto-translated] "Sets a logo height in CSS units (px, %, in, pt, etc.)."
    logoHeight: "Hiermee stelt u de hoogte van een logo in CSS-eenheden in (px, %, in, pt, enz.).",
    // "Choose from: \"None\" - image maintains its original size; \"Contain\" - image is resized to fit while maintaining its aspect ratio; \"Cover\" - image fills the entire box while maintaining its aspect ratio; \"Fill\" - image is stretched to fill the box without maintaining its aspect ratio."
    logoFit: "Kies uit: \"Geen\" - afbeelding behoudt zijn oorspronkelijke grootte; \"Bevatten\" - het formaat van de afbeelding wordt aangepast aan de beeldverhouding met behoud van de beeldverhouding; \"Omslag\" - afbeelding vult het hele vak met behoud van de beeldverhouding; \"Vullen\" - de afbeelding wordt uitgerekt om het vak te vullen zonder de beeldverhouding te behouden.",
    // [Auto-translated] "Select if you want the survey to auto-advance to the next page once a respondent has answered all questions on the current page. This feature won't apply if the last question on the page is open-ended or allows multiple answers."
    autoAdvanceEnabled: "Selecteer of u wilt dat de enquête automatisch naar de volgende pagina gaat zodra een respondent alle vragen op de huidige pagina heeft beantwoord. Deze functie is niet van toepassing als de laatste vraag op de pagina een open einde heeft of meerdere antwoorden toestaat.",
    // [Auto-translated] "Select if you want the survey to complete automatically after a respondent answers all questions."
    autoAdvanceAllowComplete: "Selecteer of u wilt dat de enquête automatisch wordt ingevuld nadat een respondent alle vragen heeft beantwoord.",
    // [Auto-translated] "Sets the visibility of navigation buttons on a page."
    showNavigationButtons: "Hiermee stelt u de zichtbaarheid van navigatieknoppen op een pagina in.",
    // [Auto-translated] "Sets the location of navigation buttons on a page."
    navigationButtonsLocation: "Hiermee stelt u de locatie van navigatieknoppen op een pagina in.",
    // [Auto-translated] "Enable the preview page with all or answered questions only."
    showPreviewBeforeComplete: "Schakel de voorbeeldpagina in met alleen alle of beantwoorde vragen.",
    // [Auto-translated] "Adds the preview page as the last step to the table of contents and to the progress bar of the \"Completed pages\" type."
    showPreviewInNavigation: "Voegt de previewpagina toe als laatste stap aan de inhoudsopgave en aan de voortgangsbalk van het type \"Voltooide pagina's\".",
    // "Applies to all questions within the survey. This setting can be overridden by title alignment rules at lower levels: panel, page, or question. A lower-level setting will override those on a higher level."
    questionTitleLocation: "Geldt voor alle vragen in de enquête. Deze instelling kan worden overschreven door regels voor titeluitlijning op lagere niveaus: deelvenster, pagina of vraag. Een instelling op een lager niveau heeft voorrang op die op een hoger niveau.",
    // [Auto-translated] "A symbol or a sequence of symbols indicating that an answer is required."
    requiredMark: "Een symbool of een reeks symbolen die aangeven dat een antwoord vereist is.",
    // [Auto-translated] "Enter a number or letter with which you want to start numbering."
    questionStartIndex: "Voer een cijfer of letter in waarmee u wilt beginnen met nummeren.",
    // "Sets the location of an error message in relation to the question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box."
    questionErrorLocation: "Hiermee stelt u de locatie van een foutmelding in ten opzichte van de vraag met ongeldige invoer. Kies tussen: \"Top\" - er wordt een fouttekst bovenaan het vraagvak geplaatst; \"Onderaan\" - er wordt een fouttekst onderaan het vraagvak geplaatst.",
    // [Auto-translated] "Select if you want the first input field on each page ready for text entry."
    autoFocusFirstQuestion: "Selecteer of u het eerste invoerveld op elke pagina klaar wilt maken voor tekstinvoer.",
    // [Auto-translated] "Displays letters (A, B, C, ...) next to choices in Radio Button Group, Checkboxes, and Image Picker questions. Respondents can select choices by pressing the corresponding letter keys. You can override this setting for individual questions."
    choiceShortcutsEnabled: "Toont letters (A, B, C, ...) naast keuzes in Radio Button Group, selectievakjes en vragen in de Image Picker. Respondenten kunnen keuzes selecteren door op de bijbehorende lettertoetsen te drukken. Je kunt deze instelling overschrijven voor individuele vragen.",
    checkboxbase: {
      // [Auto-translated] "Displays letters (A, B, C, ...) next to choices and lets respondents select them by pressing the corresponding letter keys. The \"Inherit\" option uses the survey-level setting."
      choiceShortcutsEnabled: "Toont letters (A, B, C, ...) naast keuzes en laat respondenten deze selecteren door op de bijbehorende lettertoetsen te drukken. De optie \"Inherit\" gebruikt de instelling op enquêteniveau."
    },
    // [Auto-translated] "Displays hints for available keyboard actions below questions. You can override this setting for individual questions."
    showKeyboardHints: "Toont hints voor beschikbare toetsenbordacties onder de vragen. Je kunt deze instelling overschrijven voor individuele vragen.",
    // "Keeps the original order of questions or randomizes them. The effect of this setting is only visible in the Preview tab."
    questionOrder: "Behoudt de oorspronkelijke volgorde van vragen of maakt ze willekeurig. Het effect van deze instelling is alleen zichtbaar op het tabblad Voorbeeld.",
    // [Auto-translated] "For text entry questions only."
    maxTextLength: "Alleen voor vragen over tekstinvoer.",
    // [Auto-translated] "For question comments only."
    maxCommentLength: "Alleen voor opmerkingen over vragen.",
    // [Auto-translated] "Sets the number of displayed lines in text areas for question comments. If the input takes up more lines, the scroll bar appears."
    commentAreaRows: "Hiermee stelt u het aantal weergegeven regels in tekstgebieden in voor opmerkingen bij vragen. Als de invoer meer regels in beslag neemt, wordt de schuifbalk weergegeven.",
    // [Auto-translated] "Select if you want question comments and Long Text questions to auto-grow in height based on the entered text length."
    autoGrowComment: "Selecteer of u wilt dat vraagopmerkingen en lange tekstvragen automatisch in hoogte groeien op basis van de ingevoerde tekstlengte.",
    // [Auto-translated] "For question comments and Long Text questions only."
    allowResizeComment: "Alleen voor vraagopmerkingen en lange tekstvragen.",
    // [Auto-translated] "Custom variables serve as intermediate or auxiliary variables used in form calculations. They take respondent inputs as source values. Each custom variable has a unique name and an expression it's based on."
    calculatedValues: "Aangepaste variabelen dienen als tussenliggende of hulpvariabelen die worden gebruikt in formulierberekeningen. Ze nemen de input van respondenten als bronwaarden. Elke aangepaste variabele heeft een unieke naam en een expressie waarop deze is gebaseerd.",
    // [Auto-translated] "Select if you wish the calculated value of the expression to be saved along with survey results."
    includeIntoResult: "Selecteer of u wilt dat de berekende waarde van de expressie samen met de enquêteresultaten wordt opgeslagen.",
    // [Auto-translated] "When selected, the value stays empty until the respondent completes the survey. Leave this setting off if the value needs to update as answers change, or if a condition, trigger, or other expression uses it during the survey."
    calculateOnComplete: "Wanneer geselecteerd, blijft de waarde leeg totdat de respondent de enquête voltooit. Laat deze instelling uit als de waarde moet worden bijgewerkt naarmate antwoorden veranderen, of als een conditie, trigger of andere uitdrukking deze tijdens de enquête gebruikt.",
    // "A trigger is an event or condition that is based on an expression. Once the expression is evaluated to \"true\", a trigger sets off an action. Such an action can optionally have a target question it affects."
    triggers: "Een trigger is een gebeurtenis of voorwaarde die is gebaseerd op een expressie. Zodra de expressie is geëvalueerd naar 'waar', wordt een actie geactiveerd door een trigger. Zo'n actie kan optioneel een doelvraag hebben die het beïnvloedt.",
    // [Auto-translated] "Choose whether or not to clear values for questions hidden by conditional logic and when to do it."
    clearInvisibleValues: "Kies of u de waarden wilt wissen voor vragen die verborgen zijn door voorwaardelijke logica en wanneer u dit wilt doen.",
    // "Choose from: \"On lost focus\" - the value is updated when the input field loses focus; \"While typing\" - the value is updated in real-time, as users are typing."
    textUpdateMode: "Kies uit: \"Bij verloren focus\" - de waarde wordt bijgewerkt wanneer het invoerveld de focus verliest; \"Tijdens het typen\" - de waarde wordt in realtime bijgewerkt, terwijl gebruikers typen.",
    // [Auto-translated] "The left value serves as a column ID used in conditional rules, the right value is displayed to respondents."
    columns: "De linkerwaarde dient als een kolom-ID die wordt gebruikt in voorwaardelijke regels, de rechterwaarde wordt weergegeven aan respondenten.",
    // "The left value serves as a row ID used in conditional rules, the right value is displayed to respondents."
    rows: "De linkerwaarde dient als een rij-ID die wordt gebruikt in voorwaardelijke regels, de rechterwaarde wordt weergegeven aan respondenten.",
    // [Auto-translated] "Accepts CSS values (px, %, in, pt, etc.)."
    columnMinWidth: "Accepteert CSS-waarden (px, %, in, pt, enz.).",
    // [Auto-translated] "Accepts CSS values (px, %, in, pt, etc.)."
    rowTitleWidth: "Accepteert CSS-waarden (px, %, in, pt, enz.).",
    // [Auto-translated] "Visible only if at least one column displays total values set with \"Aggregation method\" or \"Total value expression\"."
    totalText: "Alleen zichtbaar als ten minste één kolom de totale waarden weergeeft die zijn ingesteld met \"Aggregatiemethode\" of \"Totale waarde-expressie\".",
    // "Sets the location of an error message in relation to a cell with invalid input. The \"Inherit\" option applies the setting from the \"Error message alignment\" property."
    cellErrorLocation: "Hiermee stelt u de locatie van een foutbericht in ten opzichte van een cel met ongeldige invoer. Met de optie 'Overerven' wordt de instelling van de eigenschap 'Uitlijning van foutberichten' toegepast.",
    // "Sets the location of error messages for questions nested in detail sections. The \"Inherit\" option applies the setting from the \"Error message alignment\" property."
    detailErrorLocation: "Hiermee stelt u de locatie in van foutmeldingen voor vragen die zijn genest in detailsecties. De optie \"Overerven\" past de instelling van de eigenschap \"Uitlijning van foutmeldingen\" toe.",
    // "When the \"Prevent duplicate responses\" property is enabled, a respondent attempting to submit a duplicate entry will receive the following error message."
    keyDuplicationError: "Wanneer de eigenschap 'Dubbele antwoorden voorkomen' is ingeschakeld, ontvangt een respondent die een dubbele vermelding probeert in te dienen, het volgende foutbericht.",
    matrixdropdown: {
      // [Auto-translated] "When the \"Prevent duplicate responses\" property is enabled for a matrix column, a respondent attempting to submit a duplicate entry will receive the following error message."
      keyDuplicationError: "Wanneer de eigenschap 'Dubbele reacties voorkomen' is ingeschakeld voor een matrixkolom, ontvangt een respondent die een dubbele invoer probeert in te dienen, het volgende foutbericht."
    },
    // [Auto-translated] "Allows you to calculate total values based on an expression. The expression can include basic calculations (`{q1_id} + {q2_id}`), Boolean expressions (`{age} > 60`) and functions ('iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc.)."
    totalExpression: "Hiermee kunt u totale waarden berekenen op basis van een expressie. De expressie kan basisberekeningen ('{q1_id} + {q2_id}'), Booleaanse expressies ('{age} > 60') en functies ('iif()', 'today()', 'age()', 'min()', 'max()', 'avg()', etc.) bevatten.",
    // "Reference a column ID to require a user to provide a unique response for each question within the specified column."
    keyName: "Als de opgegeven kolom identieke waarden bevat, genereert de enquête de fout 'Niet-unieke sleutelwaarde'.",
    // "Type a subtitle."
    description: "Typ een ondertitel.",
    // [Auto-translated] "Choose a language to begin creating your survey. To add a translation, switch to a new language and translate the original text here or in the Translations tab."
    locale: "Kies een taal om te beginnen met het maken van uw enquête. Als u een vertaling wilt toevoegen, schakelt u over naar een nieuwe taal en vertaalt u de originele tekst hier of op het tabblad Vertalingen.",
    // "Sets the location of a detail section in relation to a row. Choose from: \"None\" - no detail section is added; \"Under the row\" - a detail section is placed under each row of the matrix; \"Under the row, display one detail section only\" - a detail section is displayed under a single row only, the remaining sections are collapsed."
    detailPanelMode: "Hiermee stelt u de locatie van een detailsectie ten opzichte van een rij in. Kies uit: \"Geen\" - er wordt geen uitbreiding toegevoegd; \"Onder de rij\" - onder elke rij van de matrix wordt een rij-uitbreiding geplaatst; \"Onder de rij, slechts één rij-uitbreiding weergeven\" - een uitbreiding wordt alleen onder een enkele rij weergegeven, de resterende rij-uitbreidingen zijn samengevouwen.",
    // "Choose from: \"None\" - image maintains its original size; \"Contain\" - image is resized to fit while maintaining its aspect ratio; \"Cover\" - image fills the entire box while maintaining its aspect ratio; \"Fill\" - image is stretched to fill the box without maintaining its aspect ratio."
    imageFit: "Kies uit: \"Geen\" - afbeelding behoudt zijn oorspronkelijke grootte; \"Bevatten\" - het formaat van de afbeelding wordt aangepast aan de beeldverhouding met behoud van de beeldverhouding; \"Omslag\" - afbeelding vult het hele vak met behoud van de beeldverhouding; \"Vullen\" - de afbeelding wordt uitgerekt om het vak te vullen zonder de beeldverhouding te behouden.",
    // "The \"Inherit\" option applies a survey-level setting (\"Disabled\" by default)."
    autoGrow: "Verhoogt geleidelijk de hoogte van het invoerveld terwijl gegevens worden ingevoerd. Hiermee wordt de instelling \"Invoerveldhoogte (in lijnen)\" overschreven.",
    // [Auto-translated] "The \"Inherit\" option applies a survey-level setting (\"Enabled\" by default)."
    allowResize: "De optie \"Overnemen\" past een instelling op enquêteniveau toe (\"Standaard ingeschakeld\").",
    // [Auto-translated] "A time interval in seconds after which the survey auto-advances to the \"Thank You\" page. When set to 0, counts the time spent on the survey."
    timeLimit: "Een tijdsinterval in seconden, waarna de enquête automatisch naar de pagina 'Bedankt' gaat. Als deze instelling is ingesteld op 0, wordt de tijd geteld die aan de enquête is besteed.",
    // [Auto-translated] "A time interval in seconds after which the survey auto-advances to the next page. Hides the \"Previous\" navigation button. When set to 0, counts the time spent on the current page."
    timeLimitPerPage: "Een tijdsinterval in seconden waarna de enquête automatisch naar de volgende pagina gaat. Verbergt de navigatieknop \"Vorige\". Indien ingesteld op 0, telt de tijd die op de huidige pagina is doorgebracht.",
    // [Auto-translated] "Enable this option to trigger validation when a user focuses on an empty input field and then leaves it without making any changes."
    validateVisitedEmptyFields: "Schakel deze optie in om validatie te activeren wanneer een gebruiker zich richt op een leeg invoerveld en dit vervolgens verlaat zonder wijzigingen aan te brengen.",
    page: {
      // "A page ID that is not visible to respondents."
      name: "Een pagina-ID die niet zichtbaar is voor respondenten.",
      // "Type a page subtitle."
      description: "Typ een pagina-ondertitel.",
      // "A caption displayed on a navigation button in the progress bar or table of contents (TOC). If you leave this field empty, the navigation button will use the page title or page name. To enable the progress bar or TOC, go to \"Survey\" → \"Navigation\"."
      navigationTitle: "Een bijschrift dat wordt weergegeven op een navigatieknop in de voortgangsbalk of inhoudsopgave (TOC). Als u dit veld leeg laat, gebruikt de navigatieknop de paginatitel of paginanaam. Om de voortgangsbalk of inhoudsopgave in te schakelen, ga je naar \"Enquête\" → \"Navigatie\".",
      // "A time interval in seconds after which the survey auto-advances to the next page. Hides the \"Previous\" navigation button. When set to 0, counts the time spent on the current page."
      timeLimit: "Een tijdsinterval in seconden, waarna de enquête automatisch doorgaat naar de volgende pagina.",
      // "Use the magic wand icon to set a conditional rule that determines page visibility."
      visibleIf: "Gebruik het toverstafpictogram om een voorwaardelijke regel in te stellen die de zichtbaarheid van de pagina bepaalt.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the page."
      enableIf: "Gebruik het pictogram van de toverstaf om een voorwaardelijke regel in te stellen waarmee de alleen-lezen modus voor de pagina wordt uitgeschakeld.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "Gebruik het toverstafpictogram om een voorwaardelijke regel in te stellen die het verzenden van enquêtes verhindert, tenzij ten minste één geneste vraag een antwoord heeft.",
      // "Applies to all questions within this page. When set to \"Hidden\", it also hides question descriptions. If you want to override this setting, define title alignment rules for individual questions or panels. The \"Inherit\" option applies the survey-level setting (\"Top\" by default)."
      questionTitleLocation: "Geldt voor alle vragen op deze pagina. Als je deze instelling wilt overschrijven, definieer je regels voor titeluitlijning voor afzonderlijke vragen of panelen. De optie \"Overnemen\" past de instelling op enquêteniveau toe (\"Top\" standaard).",
      // [Auto-translated] "Sets consistent width for question titles when they are aligned to the left of their question boxes. Accepts CSS values (px, %, in, pt, etc.)."
      questionTitleWidth: "Hiermee stelt u een consistente breedte in voor vraagtitels wanneer deze links van de vraagvakken zijn uitgelijnd. Accepteert CSS-waarden (px, %, in, pt, enz.).",
      // "Sets the location of an error message in relation to the question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box. The \"Inherit\" option applies the survey-level setting (\"Top\" by default)."
      questionErrorLocation: "Hiermee stelt u de locatie van een foutmelding in ten opzichte van de vraag met ongeldige invoer. Kies tussen: \"Top\" - er wordt een fouttekst bovenaan het vraagvak geplaatst; \"Onderaan\" - er wordt een fouttekst onderaan het vraagvak geplaatst. De optie \"Overnemen\" past de instelling op enquêteniveau toe (\"Top\" standaard).",
      // "Keeps the original order of questions or randomizes them. The \"Inherit\" option applies the survey-level setting (\"Original\" by default). The effect of this setting is only visible in the Preview tab."
      questionOrder: "Behoudt de oorspronkelijke volgorde van vragen of maakt ze willekeurig. De optie \"Overerven\" past de instelling op enquêteniveau toe (\"Standaard Origineel\"). Het effect van deze instelling is alleen zichtbaar op het tabblad Voorbeeld.",
      // "Sets the visibility of navigation buttons on the page. The \"Inherit\" option applies the survey-level setting, which defaults to \"Visible\"."
      showNavigationButtons: "Hiermee stelt u de zichtbaarheid van navigatieknoppen op de pagina in. De optie \"Overerven\" past de instelling op enquêteniveau toe, die standaard op \"Zichtbaar\" staat.",
      // [Auto-translated] "This table lets you configure each grid column on the page. It automatically sets the width percentage for each column based on the maximum number of elements in a row. To customize the grid layout, manually adjust these values and define the title width for all questions in each column."
      gridLayoutColumns: "Met deze tabel kunt u elke rasterkolom op de pagina configureren. Het stelt automatisch het breedtepercentage voor elke kolom in op basis van het maximale aantal elementen in een rij. Als u de rasterlay-out wilt aanpassen, past u deze waarden handmatig aan en definieert u de titelbreedte voor alle vragen in elke kolom.",
      // [Auto-translated] "Specifies how questions on this page appear when they are read-only. \"Read-Only\" displays the questions with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the survey (\"Read-Only\" by default)."
      readOnlyMode: "Geeft aan hoe vragen op deze pagina verschijnen wanneer ze alleen-lezen zijn. \"Alleen-lezen\" toont de vragen met hun gebruikelijke invoerbesturing, maar uitgeschakeld voor bewerking. \"Bekijken\" toont antwoorden als tekst of andere niet-interactieve elementen. \"Inherit\" gebruikt de modus die voor de enquête is ingesteld (\"Alleen-lezen\" standaard)."
    },
    // [Auto-translated] "Sets the location of a timer on a page."
    timerLocation: "Hiermee stelt u de locatie van een timer op een pagina in.",
    // "Choose from: \"Locked\" - users cannot expand or collapse entries; \"Collapse all\" - all entries start in a collapsed state; \"Expand all\" - all entries start in an expanded state; \"First expanded\" - only the first entry is initially expanded. Applies if \"Entry display mode\" is set to \"List\" and the \"Entry title pattern\" property is specified."
    panelsState: "Kies uit: \"Vergrendeld\" - gebruikers kunnen panelen niet uitvouwen of samenvouwen; \"Alles samenvouwen\" - alle deelvensters beginnen in een samengevouwen toestand; \"Alles uitvouwen\" - alle deelvensters beginnen in een uitgevouwen staat; \"Eerst uitgevouwen\" - alleen het eerste paneel wordt in eerste instantie uitgevouwen.",
    // [Auto-translated] "Enter a shared property name within the array of objects that contains the image or video file URLs you want to display in the choice list."
    imageLinkName: "Voer de naam van een gedeelde eigenschap in binnen de matrix met objecten die de URL's van afbeeldings- of videobestanden bevat die u in de keuzelijst wilt weergeven.",
    // "The left value serves as an item ID used in conditional rules, the right value is displayed to respondents."
    choices: "De linkerwaarde dient als een item-ID die wordt gebruikt in voorwaardelijke regels, de rechterwaarde wordt weergegeven aan respondenten.",
    // [Auto-translated] "Type a user-friendly title to display."
    title: "Typ een gebruiksvriendelijke titel om weer te geven.",
    // [Auto-translated] "Ensures that users won't complete the survey until files are uploaded."
    waitForUpload: "Zorgt ervoor dat gebruikers de enquête pas invullen als de bestanden zijn geüpload.",
    // [Auto-translated] "Accepts CSS values (px, %, in, pt, etc.)."
    minWidth: "Accepteert CSS-waarden (px, %, in, pt, enz.).",
    // [Auto-translated] "Accepts CSS values (px, %, in, pt, etc.)."
    maxWidth: "Accepteert CSS-waarden (px, %, in, pt, enz.).",
    // "Accepts CSS values (px, %, in, pt, etc.)."
    width: "Accepteert CSS-waarden (px, %, in, pt, enz.).",
    // [Auto-translated] "A join identifier is a custom key that you can assign to several questions to link them together and sync their values. These values will be merged into a single array or object and stored in survey results using the key as the property name."
    valueName: "Een join-ID is een aangepaste sleutel die u aan verschillende vragen kunt toewijzen om ze aan elkaar te koppelen en hun waarden te synchroniseren. Deze waarden worden samengevoegd tot één matrix of object en opgeslagen in enquêteresultaten met de sleutel als eigenschapsnaam.",
    // [Auto-translated] "A value displayed in HTML questions and in the dynamic titles and descriptions of survey elements when the question value is empty."
    defaultDisplayValue: "Een waarde die wordt weergegeven in HTML-vragen en in de dynamische titels en beschrijvingen van enquête-elementen wanneer de vraagwaarde leeg is.",
    // [Auto-translated] "In single- and multiple-selection question types, each choice option has an ID and display value. When selected, this setting shows a display value instead of an ID value in HTML questions and dynamic titles and descriptions of survey elements."
    useDisplayValuesInDynamicTexts: "In vraagtypen met enkelvoudige en meervoudige selectie heeft elke keuzeoptie een ID en weergavewaarde. Als deze instelling is geselecteerd, wordt een weergavewaarde weergegeven in plaats van een ID-waarde in HTML-vragen en dynamische titels en beschrijvingen van enquête-elementen.",
    // "Choose whether or not to clear question values hidden by conditional logic and when to do it. The \"Inherit\" option applies the survey-level setting (\"Upon survey completion\" by default)."
    clearIfInvisible: "Kies of vraagwaarden die verborgen zijn door voorwaardelijke logica al dan niet moeten worden gewist en wanneer u dit wilt doen. Met de optie \"Overnemen\" wordt de instelling op enquêteniveau toegepast (\"Na voltooiing van de enquête\" standaard).",
    // "Choose from: \"All\" - copies all choice options from the selected question; \"Selected\" - dynamically copies only selected choice options; \"Unselected\" - dynamically copies only unselected choice options. The \"None\" and \"Other\" options are copied by default if enabled in the source question."
    choicesFromQuestionMode: "Kies uit: \"Alle\" - kopieert alle keuzemogelijkheden van de geselecteerde vraag; \"Geselecteerd\" - kopieert dynamisch alleen geselecteerde keuzeopties; \"Niet geselecteerd\" - kopieert dynamisch alleen niet-geselecteerde keuzeopties. De opties \"Geen\" en \"Overig\" worden standaard gekopieerd als deze zijn ingeschakeld in de bronvraag.",
    // [Auto-translated] "In single- and multiple-selection question types, each choice option has an ID and display value. This setting specifies which matrix column or panel question should provide the IDs."
    choiceValuesFromQuestion: "In vraagtypen met enkelvoudige en meervoudige selectie heeft elke keuzeoptie een ID en weergavewaarde. Deze instelling geeft aan welke matrixkolom of paneelvraag de ID's moeten bevatten.",
    // [Auto-translated] "In single- and multiple-selection question types, each choice option has an ID and display value. This setting specifies which matrix column or panel question should provide the display texts."
    choiceTextsFromQuestion: "In vraagtypen met enkelvoudige en meervoudige selectie heeft elke keuzeoptie een ID en weergavewaarde. Deze instelling geeft aan welke matrixkolom of paneelvraag de weergaveteksten moet opleveren.",
    // [Auto-translated] "Select to let respondents add their own choices if the desired option isn't available in the dropdown. Custom choices will only be stored temporarily for the duration of the current browser session."
    allowCustomChoices: "Selecteer deze optie om respondenten hun eigen keuzes te laten toevoegen als de gewenste optie niet beschikbaar is in de vervolgkeuzelijst. Aangepaste keuzes worden slechts tijdelijk opgeslagen voor de duur van de huidige browsersessie.",
    // [Auto-translated] "When selected, users can include additional input in a separate comment box."
    showOtherItem: "Als deze optie is geselecteerd, kunnen gebruikers extra invoer invullen in een apart invulveld.",
    // "Displays each special choice option (\"None\", \"Other\", \"Select All\") on a new line, even when using a multiple-column layout."
    separateSpecialChoices: "Geeft elke speciale keuzeoptie ('Geen', 'Overig', 'Alles selecteren') weer op een nieuwe regel, zelfs bij gebruik van een lay-out met meerdere kolommen.",
    // [Auto-translated] "Specify the location within the service dataset where the target array of objects is located. Leave empty if the URL already points to the array."
    path: "Geef de locatie binnen de servicegegevensset op waar de doelmatrix met objecten zich bevindt. Laat leeg als de URL al naar de array verwijst.",
    choicesbyurl: {
      // "Enter a uniform property name within the array of objects whose value will be stored as a response in survey results."
      valueName: " "
    },
    // [Auto-translated] "Enter a uniform property name within the array of objects that contains the values you want to display in the choice list."
    titleName: "Voer een uniforme eigenschapsnaam in binnen de matrix met objecten die de waarden bevat die u in de keuzelijst wilt weergeven.",
    // [Auto-translated] "Select to allow the service to return an empty response or array."
    allowEmptyResponse: "Selecteer deze optie om toe te staan dat de service een leeg antwoord of een lege matrix retourneert.",
    // [Auto-translated] "Use the magic wand icon to set a conditional rule that determines the visibility of all choice options."
    choicesVisibleIf: "Gebruik het toverstafpictogram om een voorwaardelijke regel in te stellen die de zichtbaarheid van alle keuzeopties bepaalt.",
    // [Auto-translated] "The left value serves as an item ID used in conditional rules, the right value is displayed to respondents."
    rateValues: "De linkerwaarde dient als een item-ID die wordt gebruikt in voorwaardelijke regels, de rechterwaarde wordt weergegeven aan respondenten.",
    rating: {
      // "\"Auto\" selects between the \"Buttons\" and \"Dropdown\" modes based on the available width. When the width is insufficient to display buttons, the question displays a dropdown."
      displayMode: "\"Auto\" kiest tussen de modi \"Knoppen\" en \"Dropdown\" op basis van de beschikbare breedte. Wanneer de breedte onvoldoende is om knoppen weer te geven, wordt er een dropdown weergegeven in de vraag."
    },
    // [Auto-translated] "Allows you to connect questions that produce results in different formats. When such questions are linked together using a join identifier, this shared property stores selected question values."
    valuePropertyName: "Hiermee kunt u vragen verbinden die resultaten opleveren in verschillende formaten. Wanneer dergelijke vragen aan elkaar zijn gekoppeld met behulp van een join-id, worden in deze gedeelde eigenschap geselecteerde vraagwaarden opgeslagen.",
    // [Auto-translated] "Select if you want to update the drop-down menu contents to match the search query that a user is typing in the input field."
    searchEnabled: "Selecteer of u de inhoud van het vervolgkeuzemenu wilt bijwerken zodat deze overeenkomt met de zoekopdracht die een gebruiker in het invoerveld typt.",
    // [Auto-translated] "A value to save in survey results when respondents give a positive answer."
    valueTrue: "Een waarde die moet worden opgeslagen in enquêteresultaten wanneer respondenten een positief antwoord geven.",
    // [Auto-translated] "A value to save in survey results when respondents give a negative answer."
    valueFalse: "Een waarde die moet worden opgeslagen in enquêteresultaten wanneer respondenten een negatief antwoord geven.",
    // [Auto-translated] "It's not recommended that you disable this option as it overrides the Preview image and makes it hard for a user to understand whether the files have been uploaded."
    showPreview: "Het wordt niet aanbevolen om deze optie uit te schakelen, omdat deze de voorbeeldafbeelding overschrijft en het voor een gebruiker moeilijk maakt om te begrijpen of de bestanden zijn geüpload.",
    // [Auto-translated] "Adds a dropdown to each ranked choice to set its position without dragging."
    rankDropdownEnabled: "Voegt een dropdownmenu toe aan elke gerangschikte keuze om de positie in te stellen zonder te slepen.",
    // [Auto-translated] "Enable to rank only selected choices. Users will drag selected items from the choice list to order them within the ranking area."
    selectToRankEnabled: "Schakel in om alleen geselecteerde keuzes te rangschikken. Gebruikers slepen geselecteerde items uit de keuzelijst om ze binnen het rangschikkingsgebied te rangschikken.",
    // [Auto-translated] "Enter a list of choices that will be suggested to the respondent during input."
    dataList: "Voer een lijst met keuzes in die tijdens de invoer aan de respondent worden voorgesteld.",
    // [Auto-translated] "The setting only resizes the input fields and doesn't affect the width of the question box."
    inputSize: "De instelling wijzigt alleen de grootte van de invoervelden en heeft geen invloed op de breedte van het vraagvak.",
    // [Auto-translated] "Sets consistent width for all item labels. Accepts CSS values (px, %, in, pt, etc.)."
    itemTitleWidth: "Hiermee stelt u een consistente breedte in voor alle artikellabels. Accepteert CSS-waarden (px, %, %, in, pt, enz.).",
    // "Select how to align input value within the field. The default setting \"Auto\" aligns the input value to the right if currency or numeric masking is applied and to the left if not."
    inputTextAlignment: "Selecteer hoe u de invoerwaarde binnen het veld wilt uitlijnen. De standaardinstelling \"Auto\" lijnt de invoerwaarde uit aan de rechterkant als valuta- of numerieke maskering wordt toegepast en aan de linkerkant als dat niet het geval is.",
    // [Auto-translated] "Serves as a substitute when the image cannot be displayed on a user's device and for accessibility purposes."
    altText: "Dient als vervanging wanneer de afbeelding niet kan worden weergegeven op het apparaat van een gebruiker en voor toegankelijkheidsdoeleinden.",
    // "Defines the color of the selected emoji when the Rating icon type is set to \"Smileys\". Choose between: \"Default\" - the selected emoji appears in default survey color; \"Scale\" - the selected emoji inherits color from the rating scale."
    rateColorMode: "Definieert de kleur van de geselecteerde emoji wanneer het type Beoordelingspictogram is ingesteld op \"Smileys\". Kies tussen: \"Standaard\" - de geselecteerde emoji verschijnt in de standaard enquêtekleur; \"Schaal\" - de geselecteerde emoji erft de kleur van de beoordelingsschaal.",
    expression: {
      // "An expression ID that is not visible to respondents."
      name: "Een expressie-ID die niet zichtbaar is voor respondenten.",
      // "Type an expression subtitle."
      description: "Typ de ondertitel van een expressie.",
      // "An expression can include basic calculations (`{q1_id} + {q2_id}`), conditions (`{age} > 60`), and functions ('iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc.)."
      expression: "Een expressie kan basisberekeningen ('{q1_id} + {q2_id}'), voorwaarden ('{leeftijd} > 60') en functies ('iif()', 'vandaag()', 'leeftijd()', 'min()', 'max()', 'gem()', enz.) bevatten."
    },
    // "Select to store the \"Other\" option value as a separate property in survey results."
    storeOthersAsComment: "Selecteer deze optie om de waarde van de optie 'Overig' op te slaan als een afzonderlijke eigenschap in enquêteresultaten.",
    // [Auto-translated] "Use {0} as a placeholder for the actual value."
    format: "Gebruik {0} als tijdelijke aanduiding voor de werkelijke waarde.",
    // [Auto-translated] "Select \"Custom\" to add your own file extensions on top of the predefined categories."
    acceptedCategories: "Selecteer \"Aangepast\" om je eigen bestandsextensies bovenop de vooraf gedefinieerde categorieën toe te voegen.",
    // [Auto-translated] "Enter file extensions separated by commas (e.g., .csv, .xml)."
    acceptedTypes: "Voer bestandsextensies in, gescheiden door komma's (bijvoorbeeld .csv, .xml).",
    // [Auto-translated] "Arranges choice options in a multi-column layout. When set to 0, the options are displayed in a single line. Applies only to columns with \"Cell input type\" set to Radio Button Group or Checkboxes."
    columnColCount: "Rangschikt keuzeopties in een lay-out met meerdere kolommen. Wanneer deze is ingesteld op 0, worden de opties op één regel weergegeven. Is alleen van toepassing op kolommen waarvoor \"Type celinvoer\" is ingesteld op Keuzerondje, Groep of selectievakjes.",
    // [Auto-translated] "Select the data type that the user's browser can retrieve. This data is sourced either from past values entered by the user or from pre-configured values if any have been saved by the user for autocompletion."
    autocomplete: "Selecteer het gegevenstype dat de browser van de gebruiker kan ophalen. Deze gegevens zijn afkomstig van waarden die in het verleden door de gebruiker zijn ingevoerd of van vooraf geconfigureerde waarden, indien van toepassing, die door de gebruiker zijn opgeslagen voor automatische aanvulling.",
    // "Applies when \"File source type\" is \"Local file\" or when camera is unavailable"
    filePlaceholder: "Van toepassing wanneer \"Brontype\" \"Lokale bestanden\" is of wanneer de camera niet beschikbaar is",
    // "Applies when \"File source type\" is \"Camera\"."
    photoPlaceholder: "Van toepassing wanneer \"Brontype\" \"Camera\" is.",
    // "Applies when \"File source type\" is \"Local file or camera\"."
    fileOrPhotoPlaceholder: "Van toepassing wanneer \"Brontype\" \"Lokale bestanden of camera\" is.",
    // "Arranges choice options in a multi-column layout. When set to 0, the options are displayed in a single line."
    colCount: "Rangschikt keuzeopties in een lay-out met meerdere kolommen. Als de optie op 0 staat, worden de opties op één regel weergegeven.",
    multipletext: {
      // [Auto-translated] "Arranges text boxes in a multi-column layout."
      colCount: "Rangschikt tekstvakken in een lay-out met meerdere kolommen."
    },
    masksettings: {
      // "Select if you want to store the question value with an applied mask in survey results."
      saveMaskedValue: "Selecteer of u de vraagwaarde met een toegepast masker wilt opslaan in enquêteresultaten."
    },
    regionalformat: {
      // [Auto-translated] "A region whose formats apply to date-time, numeric, and currency input masks. If not specified, the survey language is used."
      locale: "Een regio waarvan de formaten van toepassing zijn op datum-, tijd-, numerieke en valuta-invoermaskers. Indien niet gespecificeerd, wordt de surveytaal gebruikt.",
      // [Auto-translated] "Overrides the region's date format used in input masks. The pattern can contain separator characters and the following placeholders:<br>`m` - Month number.<br>`mm` - Month number, with a leading zero for single-digit values.<br>`d` - Day of the month.<br>`dd` - Day of the month, with a leading zero for single-digit values.<br>`yy` - The last two digits of the year.<br>`yyyy` - Four-digit year."
      datePattern: "Overschrijft het datumformaat van de regio dat in invoermaskers wordt gebruikt. Het patroon kan scheidingstekens en de volgende tijdelijke aanduidingen bevatten: <br>'m' - Maandnummer.<br> 'mm' - Maandnummer, met een voorpunt nul voor enkelcijferige waarden. <br>'d' - Dag van de maand. <br>'dd' - Dag van de maand, met een leidende nul voor enkelcijferige waarden. <br>'yy' - De laatste twee cijfers van het jaar. <br>'yyyy' - Viercijferig jaar.",
      // [Auto-translated] "Overrides the region's time format used in input masks. The pattern can contain separator characters and the following placeholders:<br>`H` - Hours in 24-hour format.<br>`HH` - Hours in 24-hour format, with a leading zero for single-digit values.<br>`h` - Hours in 12-hour format.<br>`hh` - Hours in 12-hour format, with a leading zero for single-digit values.<br>`MM` - Minutes.<br>`ss` - Seconds.<br>`TT` - 12-hour clock period in uppercase (AM/PM).<br>`tt` - 12-hour clock period in lowercase (am/pm)."
      timePattern: "Overschrijft het tijdsformaat van de regio dat in invoermaskers wordt gebruikt. Het patroon kan scheidingstekens en de volgende tijdelijke aanduidingen bevatten: <br>'H' - Uren in 24-uursformaat.<br> 'HH' - Uren in 24-uursformaat, met een voorste nul voor enkelcijferige waarden. <br>'h' - Uren in 12-uursformaat. <br>'hh' - Uren in 12-uursformaat, met een vooraanstaande nul voor enkelcijferige waarden. <br>'MM' - Minuten. <br>'ss' - Seconden. <br>'TT' - 12-uurs klokperiode in hoofdletters (AM/PM). <br>'tt' - 12-uurs klokperiode in kleine letters (AM/PM).",
      // [Auto-translated] "Overrides the symbol the region uses to separate the fractional part from the integer part of a displayed number in input masks."
      decimalSeparator: "Overschrijft het symbool dat de regio gebruikt om het fractiedeel te scheiden van het gehele deel van een weergegeven getal in invoermaskers.",
      // [Auto-translated] "Overrides the symbol the region uses to separate the digits of a large number into groups of three in input masks."
      thousandsSeparator: "Overschrijft het symbool dat de regio gebruikt om de cijfers van een groot getal in groepen van drie te scheiden in invoermaskers.",
      // [Auto-translated] "Overrides the region's currency symbol or code used in input masks."
      currencySymbol: "Overschrijft het muntsymbool of de code van de regio die in invoermaskers wordt gebruikt.",
      // [Auto-translated] "Overrides the region's currency pattern used in input masks. The pattern can contain the following placeholders:<br>`@` - Currency symbol or code.<br>`#` - Number.<br>`-` - Position of the minus sign in negative values (if omitted, the minus sign is placed at the beginning)."
      currencyPattern: "Overschrijft het muntpatroon van de regio dat in invoermaskers wordt gebruikt. Het patroon kan de volgende tijdelijke aanduidingen bevatten: <br>'@' - Valutasymbool of -code.<br> '#' - Nummer. <br>'-' - Positie van het minteken in negatieve waarden (als het wordt weggelaten, wordt het minteken aan het begin geplaatst)."
    },
    patternmask: {
      // "The pattern can contain string literals and the following placeholders: `9` - for a digit; `a` - for an upper- or lower-case letter; `#` - for a digit or an upper- or lower-case letter. Use backslash `\\` to escape a character."
      pattern: "Het patroon kan letterlijke tekenreeksen en de volgende tijdelijke aanduidingen bevatten: '9' - voor een cijfer; \"a\" - voor een hoofdletter of kleine letter; '#' - voor een cijfer of een hoofdletter of kleine letter. Gebruik backslash '\\' om een teken te escapen."
    },
    datetimemask: {
      // "The pattern can contain separator characters and the following placeholders:<br>`m` - Month number.<br>`mm` - Month number, with leading zero for single-digit values.<br>`d` - Day of the month.<br>`dd` - Day of the month, with leading zero for single-digit values.<br>`yy` - The last two digits of the year.<br>`yyyy` - Four-digit year.<br>`H` - Hours in 24-hour format.<br>`HH` - Hours in 24-hour format, with leading zero for single-digit values.<br>`h` - Hours in 12-hour format.<br>`hh` - Hours in 12-hour format, with leading zero for single-digit values.<br>`MM` - Minutes.<br>`ss` - Seconds.<br>`TT` - 12-hour clock period in upper case (AM/PM).<br>`tt` - 12-hour clock period in lower case (am/pm)."
      pattern: "Het patroon kan scheidingstekens en de volgende tijdelijke aanduidingen bevatten:<br>'m' - Maandnummer.<br>'mm' - Maandnummer, met voorloopnul voor eencijferige waarden. <br>'d' - Dag van de maand. <br>'dd' - Dag van de maand, met voorloopnul voor eencijferige waarden. <br>'yy' - De laatste twee cijfers van het jaar. <br>'yyyy' - Viercijferig jaartal. <br>'H' - Uren in 24-uursnotatie. <br>'HH' - Uren in 24-uursnotatie, met voorloopnul voor eencijferige waarden. <br>'h' - Uren in 12-uurs notatie. <br>'hh' - Uren in 12-uursnotatie, met voorloopnul voor eencijferige waarden. <br>\"MM\" - Notulen. <br>'ss' - Seconden. <br>'TT' - 12-uurs kloktijd in hoofdletters (AM/PM). <br>'tt' - 12-uurs kloktijd in kleine letters (am/pm)."
    },
    numericmask: {
      // "A symbol used to separate the fractional part from the integer part of a displayed number."
      decimalSeparator: "Een symbool dat wordt gebruikt om het fractionele deel te scheiden van het gehele deel van een weergegeven getal.",
      // "A symbol used to separate the digits of a large number into groups of three."
      thousandsSeparator: "Een symbool dat wordt gebruikt om de cijfers van een groot getal in groepen van drie te scheiden.",
      // "Limits how many digits to retain after the decimal point for a displayed number."
      precision: "Hiermee beperkt u het aantal cijfers dat moet worden behouden na de komma voor een weergegeven getal.",
      // [Auto-translated] "Displays trailing zeros in the fractional part up to the specified precision. For example, with a precision of 2, an input value of 1.2 is displayed as 1.20."
      showTrailingZeros: "Toont achterliggende nullen in het fractiedeel tot aan de gespecificeerde precisie. Bijvoorbeeld, met een precisie van 2 wordt een invoerwaarde van 1,2 weergegeven als 1,20."
    },
    currencymask: {
      // [Auto-translated] "A currency symbol or code displayed with the value. The region's symbol is used by default. Clear this property to display no symbol."
      currencySymbol: "Een valutasymbool of -code weergegeven met de waarde. Het symbool van de regio wordt standaard gebruikt. Maak deze eigenschap schoon om geen symbool weer te geven.",
      // [Auto-translated] "Specifies the positions of the number, currency symbol, and minus sign. The pattern can contain the following placeholders:<br>`@` - Currency symbol or code.<br>`#` - Number.<br>`-` - Position of the minus sign in negative values (if omitted, the minus sign is placed at the beginning)."
      currencyPattern: "Specificeert de posities van het getal, het valutasymbool en het minteken. Het patroon kan de volgende tijdelijke aanduidingen bevatten: <br>'@' - Valutasymbool of -code.<br> '#' - Nummer. <br>'-' - Positie van het minteken in negatieve waarden (als het wordt weggelaten, staat het minteken aan het begin)."
    },
    theme: {
      // "This setting applies only to questions outside of a panel."
      isPanelless: "Deze instelling is alleen van toepassing op vragen buiten een panel.",
      // "Sets a supplementary color that highlights key survey elements."
      primaryColor: "Hiermee stelt u een extra kleur in die de belangrijkste enquête-elementen markeert.",
      // "Adjusts the transparency of panels and question boxes relative to the survey background."
      panelBackgroundTransparency: "Hiermee past u de transparantie van deelvensters en vraagvakken aan ten opzichte van de achtergrond van de enquête.",
      // "Adjusts the transparency of input elements relative to the survey background."
      questionBackgroundTransparency: "Hiermee past u de transparantie van invoerelementen aan ten opzichte van de achtergrond van de enquête.",
      // "Sets the corner radius for all rectangular elements. Enable the Advanced Mode if you want to set individual corner radius values for input elements or panels and question boxes."
      cornerRadius: "Hiermee stelt u de hoekradius in voor alle rechthoekige elementen. Schakel de geavanceerde modus in als u afzonderlijke hoekradiuswaarden wilt instellen voor invoerelementen of deelvensters en vraagvakken.",
      // [Auto-translated] "Sets the main background color of the survey."
      "--sjs2-color-utility-surface-survey": "Bepaalt de hoofdkleur van de enquête."
    },
    header: {
      // "The \"Same as container\" option auto-adjusts the header content area width to fit into the HTML element the survey is placed in."
      inheritWidthFrom: "Met de optie \"Zelfde als container\" wordt de breedte van het inhoudsgebied van de koptekst automatisch aangepast aan het HTML-element waarin de enquête wordt geplaatst.",
      // [Auto-translated] "The width of the header area that contains the survey title and description, measured in pixels."
      textAreaWidth: "De breedte van het koptekstgebied dat de titel en beschrijving van de enquête bevat, gemeten in pixels.",
      // [Auto-translated] "When enabled, the top of the survey overlays the bottom of the header."
      overlapEnabled: "Als deze optie is ingeschakeld, overlapt de bovenkant van de enquête de onderkant van de koptekst.",
      // [Auto-translated] "When set to 0, the height is calculated automatically to accommodate the header's content."
      mobileHeight: "Als deze optie is ingesteld op 0, wordt de hoogte automatisch berekend om de inhoud van de koptekst te accommoderen."
    },
    // "The \"Same as container\" option auto-adjusts the progress bar area width to fit into the HTML element the survey is placed in."
    progressBarInheritWidthFrom: "Met de optie \"Zelfde als container\" wordt de breedte van het gebied van de voortgangsbalk automatisch aangepast aan het HTML-element waarin de enquête is geplaatst.",
    // [Auto-translated] "Used when the 'Survey layout' is set to 'Single input field per page'. In this layout, the matrix is split so that each input field appears on a separate page. Use the {rowIndex} placeholder to insert auto numbering, {rowTitle} or {rowName} to reference the row's title or ID, and {row.columnid} to include the value of a specific matrix column."
    singleInputTitleTemplate: "Wordt gebruikt wanneer de 'Enquête-indeling' is ingesteld op 'Enkel invoerveld per pagina'. In deze lay-out wordt de matrix gesplitst zodat elk invoerveld op een aparte pagina verschijnt. Gebruik de tijdelijke aanduiding {rowIndex} om automatische nummering in te voegen, {rowTitle} of {rowName} om te verwijzen naar de titel of id van de rij en {row.columnid} om de waarde van een specifieke matrixkolom op te nemen."
  },
  // Properties
  p: {
    title: {
      // "title"
      name: "Titel",
      // "Leave it empty, if it is the same as 'Name'"
      title: "Laat het leeg als het hetzelfde is als 'Naam'"
    },
    // [Auto-translated] "Allow multiple selection"
    multiSelect: "Meerdere selecties toestaan",
    // [Auto-translated] "Show image and video captions"
    showLabel: "Afbeeldings- en videobijschriften weergeven",
    // [Auto-translated] "Swap the order of Yes and No"
    swapOrder: "Verwissel de volgorde van Ja en Nee",
    // [Auto-translated] "Value"
    value: "Waarde",
    // [Auto-translated] "Tab alignment"
    tabAlign: "Uitlijning van tabbladen",
    // [Auto-translated] "File source type"
    sourceType: "Type bestandsbron",
    // [Auto-translated] "Default camera"
    cameraFacingMode: "Standaardcamera",
    // [Auto-translated] "Fit to container"
    fitToContainer: "Aanpassen aan container",
    // [Auto-translated] "Set value expression"
    setValueExpression: "Expressie van ingestelde waarde",
    // "Description"
    description: "Omschrijving", // Auto-generated string
    // [Auto-translated] "Logo fit"
    logoFit: "Logo past",
    // [Auto-translated] "Pages"
    pages: "Bladzijden", // Auto-generated string
    // [Auto-translated] "Questions"
    questions: "Vragen", // Auto-generated string
    // [Auto-translated] "Triggers"
    triggers: "Triggers",
    // [Auto-translated] "Custom variables"
    calculatedValues: "Aangepaste variabelen",
    // [Auto-translated] "Survey id"
    surveyId: "Enquête-id", // Auto-generated string
    // [Auto-translated] "Survey post id"
    surveyPostId: "Enquête post-ID", // Auto-generated string
    // [Auto-translated] "Survey show data saving"
    surveyShowDataSaving: "Enquête toont gegevensbesparing", // Auto-generated string
    // "Question description alignment"
    questionDescriptionLocation: "Plek vraagomschrijving",
    // "Progress bar type"
    progressBarType: "Type voortgangsbalk", // Auto-generated string
    // [Auto-translated] "Show table of contents (TOC)"
    showTOC: "Inhoudsopgave weergeven",
    // [Auto-translated] "TOC alignment"
    tocLocation: "TOC uitlijning",
    // [Auto-translated] "Question title pattern"
    questionTitlePattern: "Patroon van de vraagtitel", // Auto-generated string
    // [Auto-translated] "Survey width mode"
    widthMode: "Modus voor enquêtebreedte",
    // [Auto-translated] "Show brand info"
    showBrandInfo: "Toon merkinformatie", // Auto-generated string
    // "Use display values in dynamic texts"
    useDisplayValuesInDynamicTexts: "Waardes in titel gebruiken",
    // "Visible if"
    visibleIf: "Zichtbaar als", // Auto-generated string
    // [Auto-translated] "Default value expression"
    defaultValueExpression: "Standaardwaarde-expressie",
    // "Required if"
    requiredIf: "Vereist als", // Auto-generated string
    // [Auto-translated] "Reset value if"
    resetValueIf: "Waarde opnieuw instellen als",
    // [Auto-translated] "Set value if"
    setValueIf: "Stel de waarde in als",
    // "Validation rules"
    validators: "Validators",
    // [Auto-translated] "Bindings"
    bindings: "Bindings", // Auto-generated string
    // [Auto-translated] "Render as"
    renderAs: "Renderen als", // Auto-generated string
    // [Auto-translated] "Attach original items"
    attachData: "Voeg originele items toe", // Auto-generated string
    // "Choices"
    choices: "Keuzes",
    // "Choices by url"
    choicesByUrl: "Keuzes per url", // Auto-generated string
    // "Currency"
    currency: "Valuta", // Auto-generated string
    // [Auto-translated] "Cell hint"
    cellHint: "Hint voor cel", // Auto-generated string
    // [Auto-translated] "Total maximum fraction digits"
    totalMaximumFractionDigits: "Totaal maximum fractiecijfers", // Auto-generated string
    // [Auto-translated] "Total minimum fraction digits"
    totalMinimumFractionDigits: "Totaal minimum breukcijfers", // Auto-generated string
    // "Columns"
    columns: "Kolommen", // Auto-generated string
    // [Auto-translated] "Detail elements"
    detailElements: "Detailelementen", // Auto-generated string
    // [Auto-translated] "Allow adaptive actions"
    allowAdaptiveActions: "Adaptieve acties toestaan", // Auto-generated string
    // "Default row value"
    defaultRowValue: "Standaard rijwaarde", // Auto-generated string
    // [Auto-translated] "Auto-expand new row details"
    detailPanelShowOnAdding: "Nieuwe rijdetails automatisch uitvouwen",
    // [Auto-translated] "Choices lazy load enabled"
    choicesLazyLoadEnabled: "Keuzes lazy load ingeschakeld", // Auto-generated string
    // [Auto-translated] "Choices lazy load page size"
    choicesLazyLoadPageSize: "Keuzes lui laad paginaformaat", // Auto-generated string
    // [Auto-translated] "Input field component"
    inputFieldComponent: "Component invoerveld", // Auto-generated string
    // [Auto-translated] "Item component"
    itemComponent: "Onderdeel Item", // Auto-generated string
    // [Auto-translated] "Min"
    min: "Min", // Auto-generated string
    // [Auto-translated] "Max"
    max: "Max", // Auto-generated string
    // [Auto-translated] "Min value expression"
    minValueExpression: "Expressie van de min-waarde", // Auto-generated string
    // [Auto-translated] "Max value expression"
    maxValueExpression: "Maximale waarde-expressie", // Auto-generated string
    // [Auto-translated] "Step"
    step: "Stap", // Auto-generated string
    // [Auto-translated] "Items for auto-suggest"
    dataList: "Items voor automatische suggestie",
    // "Input field width (in characters)"
    inputSize: "Item grootte",
    // [Auto-translated] "Item label width"
    itemTitleWidth: "Breedte artikellabel",
    // [Auto-translated] "Input value alignment"
    inputTextAlignment: "Uitlijning van invoerwaarden",
    // [Auto-translated] "Elements"
    elements: "Elementen", // Auto-generated string
    // [Auto-translated] "Content"
    content: "Tevreden", // Auto-generated string
    // [Auto-translated] "Navigation title"
    navigationTitle: "Titel navigatie", // Auto-generated string
    // [Auto-translated] "Navigation description"
    navigationDescription: "Navigatie beschrijving", // Auto-generated string
    // [Auto-translated] "Long tap"
    longTap: "Lange tik", // Auto-generated string
    // [Auto-translated] "Expand input field dynamically"
    autoGrow: "Invoerveld dynamisch uitbreiden",
    // [Auto-translated] "Enable resize handle"
    allowResize: "Formaatgreep inschakelen",
    // [Auto-translated] "Accept carriage return"
    acceptCarriageReturn: "Accepteer retour vervoer", // Auto-generated string
    // [Auto-translated] "Display mode"
    displayMode: "Weergavemodus",
    // [Auto-translated] "Rate type"
    rateType: "Type tarief", // Auto-generated string
    // "Label"
    label: "Etiket", // Auto-generated string
    // [Auto-translated] "Content mode"
    contentMode: "Inhoudsmodus",
    // [Auto-translated] "Image and thumbnail fit"
    imageFit: "Afbeelding en miniatuur passen",
    // [Auto-translated] "Alt text"
    altText: "Alternatieve tekst",
    // [Auto-translated] "Height"
    height: "Hoogte", // Auto-generated string
    // [Auto-translated] "Height on smartphones"
    mobileHeight: "Hoogte op smartphones",
    // [Auto-translated] "Pen color"
    penColor: "Kleur van de pen", // Auto-generated string
    // [Auto-translated] "Background color"
    backgroundColor: "Achtergrondkleur",
    // [Auto-translated] "Template elements"
    templateElements: "Sjabloonelementen", // Auto-generated string
    // [Auto-translated] "Operator"
    operator: "Bediener", // Auto-generated string
    // [Auto-translated] "Is variable"
    isVariable: "Is variabel", // Auto-generated string
    // [Auto-translated] "Run expression"
    runExpression: "Expressie uitvoeren", // Auto-generated string
    // [Auto-translated] "Show caption"
    showCaption: "Toon bijschrift", // Auto-generated string
    // [Auto-translated] "Icon name"
    iconName: "Naam van pictogram", // Auto-generated string
    // [Auto-translated] "Icon size"
    iconSize: "Pictogramgrootte", // Auto-generated string
    // [Auto-translated] "Precision"
    precision: "Precisie", // Auto-generated string
    // [Auto-translated] "Matrix drag handle area"
    matrixDragHandleArea: "Matrix sleepgreep gebied", // Auto-generated string
    // [Auto-translated] "Background image"
    backgroundImage: "Achtergrondafbeelding",
    // [Auto-translated] "Background image fit"
    backgroundImageFit: "Passend op de achtergrondafbeelding", // Auto-generated string
    // [Auto-translated] "Background image attachment"
    backgroundImageAttachment: "Bijlage bij achtergrondafbeelding", // Auto-generated string
    // [Auto-translated] "Background opacity"
    backgroundOpacity: "Dekking op de achtergrond", // Auto-generated string
    // [Auto-translated] "Enable rank dropdown"
    rankDropdownEnabled: "Rank inschakelen dropdown",
    // [Auto-translated] "Allow selective ranking"
    selectToRankEnabled: "Selectieve rangschikking toestaan",
    // [Auto-translated] "Ranking area alignment"
    selectToRankAreasLayout: "Uitlijning van het rangschikkingsgebied",
    // [Auto-translated] "Text to show if all options are selected"
    selectToRankEmptyRankedAreaText: "Tekst om aan te geven of alle opties zijn geselecteerd",
    // [Auto-translated] "Placeholder text for the ranking area"
    selectToRankEmptyUnrankedAreaText: "Tijdelijke tekst voor het rangschikkingsgebied",
    // [Auto-translated] "Allow camera access"
    allowCameraAccess: "Toegang tot de camera toestaan", // Auto-generated string
    // [Auto-translated] "Rating icon color mode"
    scaleColorMode: "Classificatiepictogram kleurmodus",
    // [Auto-translated] "Smileys color scheme"
    rateColorMode: "Smileys kleurenschema",
    // [Auto-translated] "Copy display value"
    copyDisplayValue: "Weergavewaarde kopiëren", // Auto-generated string
    // [Auto-translated] "Column span"
    effectiveColSpan: "Kolom spanwijdte",
    // [Auto-translated] "Progress bar area width"
    progressBarInheritWidthFrom: "Breedte van het voortgangsbalkgebied",
    // [Auto-translated] "Theme name"
    themeName: "Naam van het thema"
  },
  theme: {
    // "Advanced mode"
    advancedMode: "Geavanceerde modus",
    // "Page"
    pageTitle: "Lettertype voor paginatitel",
    // "Question box"
    questionTitle: "Lettertype voor de titel van de vraag",
    // "Input element"
    editorPanel: "Invoerelement",
    // [Auto-translated] "Lines"
    lines: "Lijnen",
    // [Auto-translated] "Default"
    primaryDefaultColor: "Verstek",
    // [Auto-translated] "Hover"
    primaryDarkColor: "Zweven",
    // [Auto-translated] "Selected"
    primaryLightColor: "Uitverkoren",
    // "Corner radius"
    cornerRadius: "De straal van de hoek",
    // [Auto-translated] "Default background"
    backcolor: "Standaard achtergrond",
    // [Auto-translated] "Hover background"
    hovercolor: "Achtergrond aanwijzen",
    // [Auto-translated] "Font color"
    fontColor: "Tekstkleur",
    // [Auto-translated] "Background color"
    backgroundColor: "Achtergrondkleur",
    // [Auto-translated] "Default color"
    primaryForecolor: "Standaardkleur",
    // [Auto-translated] "Disabled color"
    primaryForecolorLight: "Uitgeschakelde kleur",
    // [Auto-translated] "Darker"
    borderDefault: "Donkerder",
    // [Auto-translated] "Lighter"
    borderLight: "Aansteker",
    // [Auto-translated] "Font family"
    fontFamily: "Lettertype familie",
    // [Auto-translated] "Regular"
    fontWeightRegular: "Regelmatig",
    // [Auto-translated] "Heavy"
    fontWeightHeavy: "Zwaar",
    // [Auto-translated] "Semi-bold"
    fontWeightSemiBold: "Semi-vet",
    // [Auto-translated] "Bold"
    fontWeightBold: "Brutaal",
    // [Auto-translated] "Color"
    color: "Kleur",
    // [Auto-translated] "Placeholder color"
    placeholderColor: "Tijdelijke aanduiding voor kleur",
    // [Auto-translated] "Size"
    size: "Grootte",
    // [Auto-translated] "Line height"
    lineHeight: "Lijnhoogte",
    // [Auto-translated] "Opacity"
    opacity: "Dekking",
    // [Auto-translated] "X"
    boxShadowX: "X",
    // [Auto-translated] "Y"
    boxShadowY: "Y",
    // [Auto-translated] "Add Shadow Effect"
    boxShadowAddRule: "Schaduweffect toevoegen",
    // [Auto-translated] "Blur"
    boxShadowBlur: "Vervagen",
    // [Auto-translated] "Spread"
    boxShadowSpread: "Verspreiden",
    // [Auto-translated] "Drop"
    boxShadowDrop: "Druppel",
    // [Auto-translated] "Inner"
    boxShadowInner: "Binnenste",
    names: {
      // [Auto-translated] "Default"
      default: "Verstek",
      // [Auto-translated] "Contrast"
      contrast: "Tegenstelling",
      // [Auto-translated] "Borderless"
      borderless: "Grenzeloos",
      // [Auto-translated] "Flat"
      flat: "Plat",
      // [Auto-translated] "Plain"
      plain: "Vlakte",
      // [Auto-translated] "Soft"
      soft: "Zacht",
      // [Auto-translated] "3D"
      threedimensional: ".3D",
      // [Auto-translated] "Monochrome"
      monochrome: "Monochroom"
    },
    colors: {
      // [Auto-translated] "Teal"
      teal: "Taling",
      // [Auto-translated] "Blue"
      blue: "Blauw",
      // [Auto-translated] "Purple"
      purple: "Paars",
      // [Auto-translated] "Orchid"
      orchid: "Orchidee",
      // [Auto-translated] "Tulip"
      tulip: "Tulp",
      // [Auto-translated] "Brown"
      brown: "Bruin",
      // [Auto-translated] "Green"
      green: "Groen",
      // [Auto-translated] "Gray"
      gray: "Grijs"
    }
  },
  creatortheme: {
    // [Auto-translated] "Primary"
    "--sjs-primary-background-500": "Primair",
    // [Auto-translated] "Secondary"
    "--sjs-secondary-background-500": "Secundair",
    // [Auto-translated] "UI elements"
    userInterfaceBaseUnit: "UI-elementen",
    // [Auto-translated] "Font"
    fontScale: "Lettertype",
    names: {

    }
  },
  preset: {
    names: {
      // [Auto-translated] "Basic"
      basic: "Basis",
      // [Auto-translated] "Advanced"
      advanced: "Geavanceerd",
      // [Auto-translated] "Expert"
      expert: "Expert"
    },
    // [Auto-translated] "Preset applied"
    presetApplied: "Preset toegepast"
  },
  // Results of survey-core/linter, shown in the JSON tab. A message key is composed as
  linter: {
    // [Auto-translated] "Line: {0}. "
    lineNumber: "Lijn: {0}.", // {0} 1-based line number, prefixes an entry of the error list
    fixes: {
      "choices/dead-source": {
        // [Auto-translated] "Use the suggested name"
        setName: "Gebruik de voorgestelde naam"
      },
      "choices/duplicate": {
        // [Auto-translated] "Remove the repeated item"
        removeItem: "Verwijder het herhaalde item"
      },
      "element/unknown-type": {
        // [Auto-translated] "Use the suggested type"
        setType: "Gebruik het voorgestelde type"
      },
      "expression/unknown-function": {
        // [Auto-translated] "Use the suggested function"
        renameFunction: "Gebruik de voorgestelde functie"
      },
      "mask/mismatch": {
        // [Auto-translated] "Use the suggested mask"
        setMaskType: "Gebruik het voorgestelde masker"
      },
      "name/duplicate": {
        // [Auto-translated] "Give the element a free name"
        renameElement: "Geef het element een vrije naam"
      },
      "name/reserved": {
        // [Auto-translated] "Give the element a free name"
        renameElement: "Geef het element een vrije naam"
      },
      "property/dead": {
        // [Auto-translated] "Remove the property"
        removeKey: "Verwijder het eigendom"
      },
      "property/invalid-value": {
        // [Auto-translated] "Use the nearest allowed value"
        clampToRange: "Gebruik de dichtstbijzijnde toegestane waarde",
        // [Auto-translated] "Remove the property"
        removeKey: "Verwijder het eigendom",
        // [Auto-translated] "Use the suggested value"
        useAllowedValue: "Gebruik de voorgestelde waarde"
      },
      "property/not-an-array": {
        // [Auto-translated] "Turn the value into a list"
        wrapInArray: "Zet de waarde om in een lijst"
      },
      "property/required": {
        // [Auto-translated] "Give the element a name"
        setName: "Geef het element een naam"
      },
      "property/unknown": {
        // [Auto-translated] "Remove the property"
        removeKey: "Verwijder het eigendom",
        // [Auto-translated] "Rename the property"
        renameKey: "Hernoem het pand"
      },
      "reference/unknown": {
        // [Auto-translated] "Use the suggested name"
        renameReference: "Gebruik de voorgestelde naam",
        // [Auto-translated] "Use the suggested name"
        setKeyName: "Gebruik de voorgestelde naam"
      },
      "trigger/unknown-target": {
        // [Auto-translated] "Use the suggested name"
        setName: "Gebruik de voorgestelde naam"
      },
      "trigger/unknown-type": {
        // [Auto-translated] "Use the suggested type"
        setType: "Gebruik het voorgestelde type"
      },
      "validator/unknown-type": {
        // [Auto-translated] "Use the suggested type"
        setType: "Gebruik het voorgestelde type"
      }
    },
    messages: {
      "expression/syntax": {
        // [Auto-translated] "The expression \"{expression}\" cannot be parsed."
        unparsable: "De uitdrukking \"{expressie}\" kan niet worden ontleed."
      },
      "reference/unknown": {
        // [Auto-translated] "\"{name}\" is not found - no question, panel, page, calculated value, or variable with that name exists."
        notFound: "\"{naam}\" wordt niet gevonden - er bestaat geen vraag, paneel, pagina, berekende waarde of variabele met die naam.",
        // [Auto-translated] "\"{segment}\" is not found in {containerType} \"{root}\" (reference: {name})."
        inContainer: "\"{segment}\" wordt niet gevonden in {containerType} \"{root}\" (referentie: {name}).",
        // [Auto-translated] "\"{segment}\" is not found in the \"{scopePrefix}\" scope (reference: {name})."
        scopedUnknown: "\"{segment}\" wordt niet gevonden in het \"{scopePrefix}\"-scope (referentie: {name}).",
        // [Auto-translated] "The keyName of \"{name}\" names \"{key}\" - \"{name}\" has no {keyNoun} with that name, so duplicate-key validation never runs."
        keyNameNotFound: "De keyName van \"{name}\" noemt \"{key}\" - \"{name}\" heeft geen {keyNoun} bij die naam, dus validatie van dubbele sleutels wordt nooit uitgevoerd.",
        // [Auto-translated] "\"{name}\" is not found."
        functionArgNotFound: "\"{naam}\" wordt niet gevonden."
      },
      "reference/self": {
        // [Auto-translated] "The {prop} of \"{name}\" references the element itself (reference: {reference})."
        selfReference: "De {prop} van \"{name}\" verwijst naar het element zelf (referentie: {reference})."
      },
      "name/duplicate": {
        // [Auto-translated] "The name \"{name}\" is duplicated."
        elementNames: "De naam \"{naam}\" wordt gedupliceerd.",
        // [Auto-translated] "The calculated value name \"{name}\" is already used by another calculated value."
        calculatedValueNames: "De berekende waarde naam \"{name}\" wordt al gebruikt door een andere berekende waarde.",
        // [Auto-translated] "The calculated value \"{name}\" shares its name with another element, so one of them shadows the other."
        calculatedValueShadowsElement: "De berekende waarde \"{naam}\" deelt zijn naam met een ander element, dus het ene element schaduwt het andere."
      },
      "name/shadowing": {
        // [Auto-translated] "The {nameKindText} \"{name}\" of this {ownerText} is also the built-in survey variable {{builtIn}} - the survey answers {{name}} first, so this one is unreachable in expressions."
        builtInVariable: "De {nameKindText} \"{name}\" van deze {ownerText} is ook de ingebouwde surveyvariabele {{builtIn}} - de survey beantwoordt eerst {{name}}, dus deze is niet bereikbaar in expressies.",
        // [Auto-translated] "The valueName \"{valueName}\" of \"{name}\" shares the value of {otherType} \"{otherName}\", which has no valueName of its own - \"{otherName}\" treats the fields \"{name}\" adds as unknown, and clearIncorrectValues() deletes them. Set its valueName to \"{valueName}\" too."
        valueNameShadowsElement: "De valueName \"{valueName}\" van \"{name}\" deelt de waarde van {otherType} \"{otherName}\", die geen eigen waarde heeft - \"{otherName}\" behandelt de velden die \"{name}\" toevoegt als onbekend, en clearIncorrectValues() verwijdert ze. Stel ook de valueName in op \"{valueName}\".",
        // [Auto-translated] "The row \"{key}\" of matrixdropdown \"{otherName}\" is also {sharedKeyText} \"{name}\" sharing its value - a cell object and a single value cannot both live under one key; the runtime keeps one and deletes the other."
        dropdownRowConflict: "De rij \"{key}\" van het matrixdropdown \"{otherName}\" is ook {sharedKeyText} \"{name}\" en deelt zijn waarde - een celobject en één enkele waarde kunnen niet allebei onder één sleutel staan; de runtime behoudt de ene en verwijdert de andere.",
        // [Auto-translated] "The {type} \"{name}\" shares the data key \"{dataKey}\" with {otherType} \"{otherName}\" - it keeps {shapeText} there, while \"{otherName}\" keeps {otherShapeText}; one cannot hold the other's value, so clearIncorrectValues() deletes it."
        valueShapeConflict: "De {type} \"{name}\" deelt de datasleutel \"{dataKey}\" met {otherType} \"{otherName}\" - het houdt {shapeText} daar, terwijl \"{otherName}\" {otherShapeText} behoudt; de ene kan de waarde van de ander niet vasthouden, dus clearIncorrectValues() verwijdert deze.",
        // [Auto-translated] "The data key \"{dataName}\" is also the comment key of \"{base}\" (its data key plus \"{suffix}\") - one write silently overwrites the other."
        commentKeyCollision: "De datasleutel \"{dataName}\" is ook de commentaarsleutel van \"{base}\" (de datasleutel plus \"{suffix}\") - de ene schrijfwijze overschrijft stilletjes de andere.",
        // [Auto-translated] "The data key \"{dataName}\" is also the totals key of \"{base}\" (its data key plus \"{suffix}\") - one write silently overwrites the other."
        totalKeyCollision: "De datasleutel \"{dataName}\" is ook de totalensleutel van \"{base}\" (de datasleutel plus \"{suffix}\") - de ene schrijfstijl overschrijft stilletjes de andere.",
        // [Auto-translated] "The {trigger} trigger sets the variable \"{name}\", which is also the data key of question \"{questionName}\" - the variable answers {{name}} from then on, not the question."
        variableShadowsQuestion: "De {trigger}-trigger stelt de variabele \"{name}\" in, die ook de datasleutel is van vraag \"{questionName}\" - de variabele antwoordt vanaf dat moment {{name}}, niet de vraag."
      },
      "name/reserved": {
        // [Auto-translated] "The name \"{name}\" is reserved - a member of Object.prototype."
        questionName: "De naam \"{name}\" is gereserveerd - een lid van Object.prototype.",
        // [Auto-translated] "The valueName \"{valueName}\" of \"{name}\" is reserved - a member of Object.prototype."
        valueName: "De valueName \"{valueName}\" van \"{name}\" is gereserveerd - een lid van Object.prototype.",
        // [Auto-translated] "The column \"{name}\" of \"{matrixName}\" is reserved - a member of Object.prototype."
        columnName: "De kolom \"{name}\" van \"{matrixName}\" is gereserveerd - een lid van Object.prototype.",
        // [Auto-translated] "The item \"{name}\" of \"{questionName}\" is reserved - a member of Object.prototype."
        itemName: "Het item \"{name}\" van \"{questionName}\" is gereserveerd - een lid van Object.prototype.",
        // [Auto-translated] "The row \"{rowValue}\" of \"{name}\" is reserved - a member of Object.prototype."
        rowValue: "De rij \"{rowValue}\" van \"{name}\" is gereserveerd - een lid van Object.prototype.",
        // [Auto-translated] "The calculated value \"{name}\" is reserved - a member of Object.prototype."
        calculatedValueName: "De berekende waarde \"{name}\" is gereserveerd - een lid van Object.prototype."
      },
      "element/unknown-type": {
        // [Auto-translated] "\"{name}\" has an unknown type \"{type}\"."
        unknownType: "\"{name}\" heeft een onbekend type \"{type}\".",
        // [Auto-translated] "\"{name}\" has no type - an element without a type is dropped."
        missingType: "\"{naam}\" heeft geen type - een element zonder type wordt weggelaten."
      },
      "property/unknown": {
        // [Auto-translated] "\"{key}\" is not a property of {ownerText} ({className})."
        unknownProperty: "\"{key}\" is geen eigenschap van {ownerText} ({className})."
      },
      "property/dead": {
        // [Auto-translated] "\"{key}\" of {ownerText} is not serializable - it takes effect on load, and is dropped from the JSON whenever the survey is saved again."
        notSerializable: "\"{key}\" van {ownerText} is niet serialiseerbaar - het wordt van kracht bij het laden en wordt uit de JSON verwijderd telkens wanneer de survey opnieuw wordt opgeslagen.",
        // [Auto-translated] "\"{key}\" and \"{aliasKey}\" of {ownerText} are two names of one property - the run time applies them in the order the JSON writes them, so \"{winner}\" wins."
        aliasDuplicate: "\"{key}\" en \"{aliasKey}\" van {ownerText} zijn twee namen van één eigenschap - de runtime past ze toe in de volgorde waarin de JSON ze schrijft, dus \"{winner}\" wint.",
        // [Auto-translated] "\"{key}\" is set on \"{name}\", but inputType \"{inputType}\" has no bounds - the run time ignores it."
        inertMinMax: "\"{key}\" is ingesteld op \"{name}\", maar inputType \"{inputType}\" kent geen grenzen - de looptijd negeert het."
      },
      "property/invalid-value": {
        // [Auto-translated] "The {key} of {ownerText} is {valueText} - not one of the allowed values ({allowedText})."
        notInChoices: "De {key} van {ownerText} is {valueText} - niet een van de toegestane waarden ({allowedText}).",
        // [Auto-translated] "The {key} of {ownerText} is {value}, outside its allowed range {rangeText}."
        outOfRange: "De {key} van {ownerText} is {value}, buiten het toegestane bereik {rangeText}.",
        // [Auto-translated] "The valueName \"{valueName}\" of \"{name}\" contains a \".\" - expressions read {{valueName}} as a path into \"{rootKey}\", so the data key itself can never be addressed."
        valueNameDotted: "De valueName \"{valueName}\" van \"{name}\" bevat een \".\" - expressies lezen {{valueName}} als een pad naar \"{rootKey}\", dus de datasleutel zelf kan nooit worden geadresseerd."
      },
      "property/required": {
        // [Auto-translated] "{ownerText} has no \"{key}\" - the property is required for a {className}."
        missing: "{ownerText} heeft geen \"{key}\" - de eigenschap is vereist voor een {className}.",
        // [Auto-translated] "The name of the {className} is {valueText}, not a string - the survey cannot load it."
        notAString: "De naam van de {className} is {valueText}, geen string - de survey kan deze niet laden."
      },
      "property/not-an-array": {
        // [Auto-translated] "The \"{key}\" of {ownerText} is not an array - the property holds a list, and the run time wraps the value into a one-item array."
        notAnArray: "De \"{key}\" van {ownerText} is geen array - de eigenschap bevat een lijst, en de runtime verpakt de waarde in een array met één item."
      },
      "variable/collision": {
        // [Auto-translated] "The variable definition declares \"{variable}\", which is also the data key of question \"{name}\" - setting the variable deletes the answer stored under that key, and {{name}} answers the host value from then on."
        questionShadowed: "De variabeledefinitie verklaart \"{variabele}\", wat ook de datasleutel is van vraag \"{name}\" - het instellen van de variabele verwijdert het antwoord dat onder die sleutel is opgeslagen, en {{name}} beantwoordt vanaf dat moment de hostwaarde.",
        // [Auto-translated] "The variable definition declares \"{variable}\", which is also the name of calculated value \"{name}\" - both write the same slot, and whichever runs last wins."
        calculatedValueShadowed: "De variabeledefinitie geeft \"{variabele}\" aan, wat ook de naam is van de berekende waarde \"{name}\" - beide schrijven dezelfde slot, en degene die het laatst draait wint."
      },
      "variable/preset": {
        // [Auto-translated] "variablePresets.definition is not a survey JSON object, so no variable is declared and no preset value can be checked."
        definitionNotAnObject: "variablePresets.definition is geen survey JSON-object, dus er wordt geen variabele gedeclareerd en geen presetwaarde kan worden gecontroleerd.",
        // [Auto-translated] "variablePresets.presets is not an array, so no preset is declared."
        presetsNotAnArray: "variablePresets.presets is geen array, dus er wordt geen preset gedeclareerd.",
        // [Auto-translated] "Preset #{index} is not an object."
        presetNotAnObject: "Preset #{index} is geen object.",
        // [Auto-translated] "Preset #{index} has no name, so nothing can reference it."
        presetNameMissing: "Preset #{index} heeft geen naam, dus niets kan ernaar verwijzen.",
        // [Auto-translated] "Preset \"{preset}\" carries no variables object, so it sets nothing."
        presetVariablesNotAnObject: "Preset \"{preset}\" draagt geen variabelenobject, dus het stelt niets in.",
        // [Auto-translated] "Preset \"{preset}\" is declared twice - a lookup by that name answers with the first one."
        duplicateName: "Preset \"{preset}\" wordt twee keer gedeclareerd - een zoekopdracht met die naam beantwoordt de eerste.",
        // [Auto-translated] "Preset \"{preset}\" sets \"{variable}\", which the variable definition does not declare."
        unknownVariable: "Preset \"{preset}\" stelt \"{variabele}\", wat de variabeledefinitie niet declareert.",
        // [Auto-translated] "Preset \"{preset}\" sets \"{variable}\" to a value the variable definition rejects: {errors}"
        invalidValue: "Preset \"{preset}\" zet \"{variabel}\" op een waarde die de variabeledefinitie afwijst: {error}"
      },
      "expression/unknown-function": {
        // [Auto-translated] "The function \"{functionName}\" is not registered."
        notRegistered: "De functie \"{functionName}\" wordt niet geregistreerd."
      },
      "cycle/calculated-value": {
        // [Auto-translated] "The calculated value \"{names}\" references itself in its own expression."
        self: "De berekende waarde \"{names}\" verwijst naar zichzelf in een eigen uitdrukking.",
        // [Auto-translated] "Calculated values {names} depend on each other."
        loop: "Berekende waarden {namen} hangen van elkaar af."
      },
      "cycle/trigger": {
        // [Auto-translated] "The trigger reacts to the value it sets itself (\"{setToName}\")."
        self: "De trigger reageert op de waarde die hij zelf zet (\"{setToName}\").",
        // [Auto-translated] "Triggers form a loop through the values they set: {setRoots}."
        loop: "Triggers vormen een lus via de waarden die ze instellen: {setRoots}."
      },
      "cycle/value-write": {
        // [Auto-translated] "The {label} computes the value it writes from that value itself - each run starts from the previous result, so the value depends on how many times it runs."
        self: "Het {label} berekent de waarde die het zelf uit die waarde schrijft – elke run begint bij het vorige resultaat, dus de waarde hangt af van hoe vaak het wordt uitgevoerd.",
        // [Auto-translated] "The {label} only copies the value it writes, so it never sets a value."
        copiesItself: "Het {label} kopieert alleen de waarde die het schrijft, dus het stelt nooit een waarde in.",
        // [Auto-translated] "Values are written in a loop: {chain}. Each write reruns the expressions that read it, so the final values depend on the order the questions are answered in."
        loop: "Waarden worden geschreven in een lus: {chain}. Elke schrijving voert de expressies die het lezen opnieuw uit, dus de uiteindelijke waarden hangen af van de volgorde waarin de vragen worden beantwoord."
      },
      "expression/unknown-choice": {
        // [Auto-translated] "The condition compares \"{name}\" to {values} - not among its choices. Available: {available}."
        notAmongChoices: "De voorwaarde vergelijkt \"{naam}\" met {waarden} - niet onder zijn keuzes. Beschikbaar: {beschikbaar}.",
        // [Auto-translated] "The condition compares \"{name}\" to {values} - no choice value contains it. Available: {available}."
        noChoiceContains: "De voorwaarde vergelijkt \"{naam}\" met {waarden} - geen keuzewaarde bevat het. Beschikbaar: {beschikbaar}."
      },
      "expression/type-mismatch": {
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" ({questionType}) has no value to compare."
        "no-value": "De voorwaarde past \"{operator}\" toe op \"{name}\": \"{recordName}\" ({questionType}) heeft geen waarde om te vergelijken.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" holds {valueShapeText} - ordering and arithmetic operators do not apply to it."
        "non-scalar": "De voorwaarde past \"{operator}\" toe op \"{name}\": \"{recordName}\" geldt {valueShapeText} - ordening en rekenkundige operatoren zijn niet van toepassing.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is a boolean question - ordering operators do not apply to it."
        "boolean-ordering": "De voorwaarde geldt voor \"{operator}\" op \"{name}\": \"{recordName}\" is een booleaanse vraag - ordeningsoperatoren zijn daar niet op van toepassing.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is a text question - its value is a string, so numeric comparison relies on implicit conversion."
        "text-ordering": "De voorwaarde past \"{operator}\" toe op \"{name}\": \"{recordName}\" is een tekstvraag - de waarde is een string, dus numerieke vergelijking is gebaseerd op impliciete conversie.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" holds a date string - comparing it to the number {constValue} cannot hold."
        "date-vs-number": "De voorwaarde past \"{operator}\" toe op \"{name}\": \"{recordName}\" bevat een datumstring - vergelijking met het getal {constValue} kan niet gelden.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is numeric - comparing it to the string \"{constValue}\" cannot hold."
        "number-vs-string": "De voorwaarde geldt voor \"{operator}\" op \"{name}\": \"{recordName}\" is numeriek - vergelijken met de string \"{constValue}\" kan niet gelden.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" holds an array of selected values, so \"=\" compares the whole array."
        "array-vs-scalar": "De voorwaarde past \"{operator}\" toe op \"{name}\": \"{recordName}\" bevat een array van geselecteerde waarden, dus \"=\" vergelijkt de hele array.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is a boolean question - comparing it to {constValue} cannot hold."
        "boolean-vs-const": "De voorwaarde past \"{operator}\" toe op \"{name}\": \"{recordName}\" is een booleaanse vraag - vergelijken met {constValue} kan niet gelden."
      },
      "expression/contradiction": {
        // [Auto-translated] "The {prop} \"{expression}\" is always false, so \"{name}\" is never shown."
        alwaysFalse: "De {prop} \"{expressie}\" is altijd onwaar, dus \"{naam}\" wordt nooit getoond.",
        // [Auto-translated] "The {prop} \"{expression}\" never holds, because {facts}."
        alwaysFalseViaConstants: "De {prop} \"{uitdrukking}\" geldt nooit, omdat {feiten}.",
        // [Auto-translated] "The {prop} \"{expression}\" never holds - no allowed value satisfies it: {facts}."
        outOfRange: "De {prop} \"{expressie}\" geldt nooit - geen toegestane waarde voldoet hieraan: {feiten}.",
        // [Auto-translated] "The {prop} \"{expression}\" contradicts itself: {facts}."
        unsatisfiable: "De {prop} \"{expressie}\" spreekt zichzelf tegen: {feiten}."
      },
      "expression/meaningless-condition": {
        // [Auto-translated] "The {prop} \"{expression}\" is always true, so it decides nothing."
        alwaysTrue: "De {prop} \"{expressie}\" is altijd waar, dus beslist hij niets.",
        // [Auto-translated] "The {prop} \"{expression}\" is arithmetic, not a comparison, so it never gives a yes or no."
        notABoolean: "De {prop} \"{expressie}\" is rekenkunde, geen vergelijking, dus het geeft nooit een ja of nee.",
        // [Auto-translated] "Part of the {prop} \"{expression}\" has a result that is known upfront."
        meaninglessFragment: "Een deel van de {prop} \"{expressie}\" heeft een resultaat dat vooraf bekend is.",
        // [Auto-translated] "The {prop} \"{expression}\" always holds, because {facts} - it decides nothing."
        alwaysTrueViaConstants: "De {prop} \"{expressie}\" geldt altijd, omdat {feiten} - het beslist niets."
      },
      "expression/no-reference": {
        // [Auto-translated] "The {prop} \"{expression}\" does not read any question or variable."
        noReference: "De {prop} \"{expressie}\" leest geen vraag of variabele."
      },
      "value/not-a-choice": {
        // [Auto-translated] "The default value of \"{name}\" is {valuesText}, which it can never hold. Allowed: {availableText}."
        defaultValue: "De standaardwaarde van \"{naam}\" is {valuesText}, die het nooit kan vasthouden. Toegestaan: {availableText}.",
        // [Auto-translated] "The correct answer of \"{name}\" is {valuesText}, which it can never hold. Allowed: {availableText}."
        correctAnswer: "Het juiste antwoord van \"{naam}\" is {valuesText}, wat het nooit kan vasthouden. Toegestaan: {availableText}.",
        // [Auto-translated] "The trigger sets \"{name}\" to {valuesText}, which it can never hold. Allowed: {availableText}."
        triggerSetValue: "De trigger zet \"{name}\" op {valuesText}, wat hij nooit kan vasthouden. Toegestaan: {availableText}.",
        // [Auto-translated] "The default row value sets \"{name}\" to {valuesText}, which it can never hold. Allowed: {availableText}."
        defaultRowValue: "De standaard rijwaarde zet \"{name}\" op {valuesText}, wat het nooit kan vasthouden. Toegestaan: {availableText}.",
        // [Auto-translated] "The default panel value sets \"{name}\" to {valuesText}, which it can never hold. Allowed: {availableText}."
        defaultPanelValue: "De standaard paneelwaarde zet \"{name}\" op {valuesText}, wat het nooit kan vasthouden. Toegestaan: {availableText}.",
        // [Auto-translated] "The {prop} of \"{name}\" names \"{key}\" - no such row. Available: {availableText}."
        unknownRowKey: "De {prop} van \"{name}\" noemt \"{key}\" - zo'n reeks is er niet. Beschikbaar: {availableText}.",
        // [Auto-translated] "The {prop} of \"{name}\" names \"{key}\" - no such column. Available: {availableText}."
        unknownColumnKey: "De {prop} van \"{name}\" noemt \"{key}\" - geen dergelijke kolom. Beschikbaar: {availableText}.",
        // [Auto-translated] "The {prop} of \"{name}\" names \"{key}\" - no such template question. Available: {availableText}."
        unknownQuestionKey: "De {prop} van \"{naam}\" noemt \"{key}\" - geen vraag over zo'n sjabloon. Beschikbaar: {availableText}.",
        // [Auto-translated] "The copyvalue trigger copies \"{fromName}\" into \"{setToName}\", but \"{fromName}\" holds {sourceShapeText} and \"{setToName}\" holds {targetShapeText}."
        copyValueShape: "De copyvalue-trigger kopieert \"{fromName}\" naar \"{setToName}\", maar \"{fromName}\" houdt {sourceShapeText} en \"{setToName}\" houdt {targetShapeText} vast.",
        // [Auto-translated] "The copyvalue trigger copies \"{fromName}\" into \"{setToName}\", but no value of \"{fromName}\" is among the values \"{setToName}\" can hold. Allowed: {availableText}."
        copyValueNoOverlap: "De kopieerwaarde-trigger kopieert \"{fromName}\" naar \"{setToName}\", maar geen waarde van \"{fromName}\" behoort tot de waarden die \"{setToName}\" kan bevatten. Toegestaan: {availableText}."
      },
      "choices/dead-source": {
        // [Auto-translated] "\"{name}\" copies its choices from \"{source}\", but no question with that name exists."
        missing: "\"{name}\" kopieert zijn keuzes van \"{source}\", maar er bestaat geen twijfel over die naam.",
        // [Auto-translated] "\"{name}\" copies its choices from itself."
        self: "\"{naam}\" kopieert zijn keuzes van zichzelf.",
        // [Auto-translated] "\"{name}\" copies its choices from \"{source}\" ({sourceType}), which provides neither choices nor an array of values."
        "not-a-source": "\"{name}\" kopieert zijn keuzes van \"{source}\" ({sourceType}), dat noch keuzes noch een array van waarden bevat.",
        // [Auto-translated] "\"{name}\" reads {prop} \"{field}\" from \"{source}\", but {sourceType} \"{source}\" has no such {fieldNoun}."
        "missing-field": "\"{name}\" leest {prop} \"{field}\" van \"{source}\", maar {sourceType} \"{source}\" heeft zo'n {fieldNoun} niet."
      },
      "choices/duplicate": {
        // [Auto-translated] "Another item of the {prop} of \"{name}\" already has the value {valueText} - the run time keeps both items."
        duplicateValue: "Een ander item van de {prop} van \"{name}\" heeft al de waarde {valueText} - de runtime houdt beide items behouden.",
        // [Auto-translated] "The choices of \"{name}\" contain {valueText} while {toggleProp} is on - it collides with the built-in {specialItemText} item."
        specialItemCollision: "De keuzes \"{name}\" bevatten {valueText} terwijl {toggleProp} aan staat - het botst met het ingebouwde {specialItemText}-item."
      },
      "trigger/unknown-target": {
        // [Auto-translated] "The {trigger} trigger targets page \"{name}\", which does not exist."
        pageNotFound: "De {trigger}-trigger richt zich op pagina \"{name}\", die niet bestaat.",
        // [Auto-translated] "The {trigger} trigger targets \"{name}\", but {containerType} \"{root}\" has no {segmentNoun} \"{segment}\"."
        segmentNotFound: "De {trigger}-trigger richt zich op \"{name}\", maar {containerType} \"{root}\" heeft geen {segmentNoun} \"{segment}\".",
        // [Auto-translated] "The {trigger} trigger {verb} \"{name}\", but no {kindText} with that name exists."
        rootNotFound: "De {trigger} trigger {werkwoord} \"{name}\", maar er bestaat geen {kindText} met die naam."
      },
      "trigger/unknown-type": {
        // [Auto-translated] "The trigger type \"{type}\" is not known."
        unknownType: "Het triggertype \"{type}\" is niet bekend.",
        // [Auto-translated] "The trigger has no type."
        noType: "De trekker heeft geen type."
      },
      "validator/unknown-type": {
        // [Auto-translated] "The validator type \"{type}\" of \"{name}\" is not known."
        unknownType: "Het validatortype \"{type}\" van \"{name}\" is niet bekend.",
        // [Auto-translated] "A validator of \"{name}\" has no type."
        noType: "Een validator van \"{naam}\" heeft geen type."
      },
      "validator/dead": {
        // [Auto-translated] "The {validatorType} validator of \"{name}\" {effectText}: {causeText} ({questionType})."
        wrongValueShape: "De {validatorType} validator van \"{name}\" {effectText}: {causeText} ({questionType}).",
        // [Auto-translated] "The {validatorType} validator of \"{name}\" requires at least {min} and at most {max} - no answer satisfies it."
        minAboveMax: "De {validatorType}-validator van \"{name}\" vereist minstens {min} en hooguit {max} - geen enkel antwoord voldoet eraan.",
        // [Auto-translated] "The answercount validator of \"{name}\" requires at least {minCount} answers, above the {selectable} choices that can be selected together."
        minCountAboveChoices: "De answercount-validator van \"{name}\" vereist minstens {minCount}-antwoorden, boven de {selectable} keuzes die samen kunnen worden geselecteerd.",
        // [Auto-translated] "The regex validator of \"{name}\" has a pattern the engine rejects: {error}."
        invalidRegex: "De regex-validator van \"{naam}\" heeft een patroon dat de engine afwijst: {error}.",
        // [Auto-translated] "The expression validator of \"{name}\" has no expression, so it always passes."
        emptyExpression: "De expressievalidator van \"{naam}\" heeft geen expressie, dus hij wordt altijd goedgekeurd."
      },
      "element/count-contradiction": {
        // [Auto-translated] "The {minProp} of \"{name}\" is {min}, above its {maxProp} of {max} - the run time silently adjusts one of them."
        minAboveMax: "De {minProp} van \"{name}\" is {min}, boven zijn {maxProp} van {max} - de looptijd past er stilletjes een van aan.",
        // [Auto-translated] "The {countProp} of \"{name}\" is {count}, {direction} its {boundProp} of {bound} - the run time clamps it."
        countOutOfBounds: "De {countProp} van \"{name}\" is {count}, {direction} is {boundProp} van {bound} - de run time klemt het.",
        // [Auto-translated] "The {stepProp} of \"{name}\" is {step}, but the range it steps through ({minProp}..{maxProp}) spans only {range} - the run time clamps it."
        stepAboveRange: "De {stepProp} van \"{name}\" is {step}, maar het bereik waar het doorheen stapt ({minProp}.. {maxProp}) bestrijkt alleen {range} - de run time klemt het aan.",
        // [Auto-translated] "The minSelectedChoices of \"{name}\" is {min}, above the {selectable} choices that can be selected together - the question can never be answered."
        minAboveChoicesCount: "De minSelectedChoices van \"{name}\" is {min}, boven de {selectable} keuzes die samen geselecteerd kunnen worden - de vraag kan nooit beantwoord worden."
      },
      "element/never-visible": {
        // [Auto-translated] "\"{name}\" can never become visible: its visibleIf reads {reads}, which {deadClause}, so the condition never holds."
        dependsOnDeadValue: "\"{naam}\" kan nooit zichtbaar worden: het is zichtbaarIf leest {reads}, wat {deadClause} is, dus de voorwaarde geldt nooit."
      },
      "mask/mismatch": {
        // [Auto-translated] "The maskType \"{maskType}\" of \"{name}\" is not a known mask - the run time falls back to no mask at all."
        unknownMaskType: "Het maskType \"{maskType}\" van \"{name}\" is geen bekend masker - de looptijd valt terug naar helemaal geen masker.",
        // [Auto-translated] "The maskSettings of \"{name}\" set \"{key}\", which is not a property of the \"{maskType}\" mask - the run time drops it silently."
        unknownSettingsKey: "De maskSettings van \"{name}\" stellen \"{key}\" in, wat geen eigenschap is van het \"{maskType}\"-masker - de run time laat het geruisloos vallen.",
        // [Auto-translated] "The maskSettings of \"{name}\" are set without a maskType - the run time keeps only \"saveMaskedValue\" and drops the rest."
        settingsWithoutMask: "De maskSettings van \"{name}\" worden ingesteld zonder maskType - de runtime behoudt alleen \"saveMaskedValue\" en laat de rest vallen.",
        // [Auto-translated] "The {maskType} mask of \"{name}\" applies to no input: inputType \"{inputType}\" is masked only for text and tel."
        maskInertForInputType: "Het {maskType}-masker van \"{name}\" geldt voor geen invoer: inputType \"{inputType}\" wordt alleen gemaskeerd voor tekst en tel.",
        // [Auto-translated] "The datetime mask of \"{name}\" sets min/max without a pattern - the bounds apply to the pattern's date parts, so without one they do nothing."
        minMaxWithoutPattern: "Het datetime-masker van \"{name}\" stelt min/max zonder patroon - de grenzen gelden voor de datumdelen van het patroon, dus zonder patroon doen ze niets.",
        // [Auto-translated] "The {maskType} mask of \"{name}\" allows at least {min} and at most {max} - no value satisfies it."
        minAboveMax: "Het {maskType}-masker van \"{name}\" staat ten minste {min} en maximaal {max} toe - geen enkele waarde voldoet eraan."
      },
      "page/empty": {
        // [Auto-translated] "The dynamic panel \"{name}\" has an empty template - its panels have nothing to render."
        emptyTemplate: "Het dynamische paneel \"{naam}\" heeft een leeg sjabloon - de panelen hebben niets om te renderen.",
        // [Auto-translated] "The {kindText} \"{name}\" has no elements."
        noElements: "De {kindText} \"{name}\" bevat geen elementen.",
        // [Auto-translated] "The {kindText} \"{name}\" has no elements that can ever render - every element is hidden, guarded by a condition that never holds, or empty."
        noRenderableElements: "De {kindText} \"{name}\" heeft geen elementen die ooit kunnen worden weergegeven - elk element is verborgen, bewaakt door een voorwaarde die nooit geldt, of leeg.",
        // [Auto-translated] "The detail elements of \"{name}\" are never shown: its detailPanelMode is \"none\", which is the default."
        detailElementsHidden: "De detailelementen van \"{name}\" worden nooit getoond: de detailPanelMode is \"none\", wat de standaard is."
      }
    },
    // Clauses appended to a base message, in this order
    suffixes: {
      // [Auto-translated] "Position: {0}."
      atPosition: "Positie: {0}.", // {0} character offset
      // [Auto-translated] "It was built from the legacy name, operator and value properties of the trigger."
      fromLegacyTrigger: "Het is opgebouwd uit de legacy naam, operator en waarde-eigenschappen van de trigger.",
      // [Auto-translated] "Inside: {0}."
      inScope: "Binnen: {0}.", // {0} name of the namespace
      // [Auto-translated] "Did you mean \"{0}\"?"
      didYouMean: "Bedoelde je \"{0}\"?",
      // [Auto-translated] "If it is a custom component, pass its definition to the linter to enable full analysis."
      customComponentHint: "Als het een aangepaste component is, geef dan de definitie door aan de linter om volledige analyse mogelijk te maken.",
      // [Auto-translated] "Register the function before linting, or list it in the linter options."
      registerFunctionHint: "Registreer de functie voordat je lint, of vermeld deze in de linteropties.",
      // [Auto-translated] "A misspelled type is silently dropped at run time, and a custom trigger is not covered by the target and cycle checks."
      triggerTypeDroppedHint: "Een verkeerd gespeld type wordt stilletjes weggelaten tijdens runtime, en een aangepaste trigger wordt niet gedekt door de doel- en cycluscontroles.",
      // [Auto-translated] "If it is a variable set at run time, list it in the linter options."
      knownVariablesHint: "Als het een variabele is die tijdens de run is ingesteld, vermeld deze dan in de linteropties.",
      // [Auto-translated] "The loop may be unreachable if the trigger conditions never hold together - verify the expressions."
      loopMayBeUnreachable: "De lus kan onbereikbaar zijn als de triggervoorwaarden nooit samenwerken - verifieer de expressies.",
      // [Auto-translated] "A defaultValueExpression applies only until its question is answered."
      defaultValueExpressionNote: "Een defaultValueExpression geldt alleen totdat de vraag is beantwoord.",
      // [Auto-translated] "In expression: {0}"
      inExpression: "In uitdrukking: {0}", // {0} the expression the defect was found in
      // [Auto-translated] "Referenced in bindings."
      inBindings: "Vermeld in bindingen.",
      // [Auto-translated] "Referenced in the choicesByUrl {0}."
      inChoicesByUrl: "Genoemd in de keuzes ByUrl {0}.", // {0} the url or the path property
      // [Auto-translated] "Referenced in the \"{0}\" text."
      inText: "Vermeld in de tekst \"{0}\".", // {0} the localizable property the text belongs to
      // [Auto-translated] "{0}() reads that name from every entry of {1} \"{2}\"."
      functionArgInContainer: "{0} () leest die naam uit elke vermelding van {1} \"{2}\".",
      // [Auto-translated] "The {0}() argument names no question, panel or page."
      functionArgStandalone: "Het {0}()-argument noemt geen vraag, paneel of pagina.",
      // [Auto-translated] "The deserializer drops a key it does not know."
      deserializerDropsKey: "De deserializer laat een sleutel vallen die hij niet kent.",
      // [Auto-translated] "The deserializer drops a validator it cannot resolve, so nothing validates."
      validatorDroppedHint: "De deserializer laat een validator vallen die hij niet kan oplossen, dus niets valideert.",
      // [Auto-translated] "The inputType is \"{0}\"."
      validatorInputType: "Het inputType is \"{0}\".",
      // [Auto-translated] "It is the data key of \"{0}\"."
      dataKeyOwner: "Het is de datasleutel van \"{0}\"." // {0} the element that answers under it
    },
    // The facts a contradiction rests on. {ref} is a reference as an expression writes it,
    facts: {
      // [Auto-translated] ", "
      separator: ",",
      // [Auto-translated] " and "
      and: "en",
      // [Auto-translated] "{ref} is always {value}"
      constant: "{ref} is altijd {waarde}",
      // [Auto-translated] "{ref} is {bounds}"
      range: "{ref} is {bounds}",
      // [Auto-translated] "at least {0}"
      atLeast: "Tenminste {0}",
      // [Auto-translated] "at most {0}"
      atMost: "hooguit {0}",
      conflict: {
        // [Auto-translated] "{ref} cannot be both {values}"
        equalValues: "{ref} kan niet beide {waarden} zijn",
        // [Auto-translated] "{ref} cannot be {value} and not be it"
        equalAndNotEqual: "{ref} kan niet {waarde} zijn en niet zijn",
        // [Auto-translated] "{ref} cannot be empty and be {value}"
        emptyAndValue: "{ref} kan niet leeg zijn en {waarde} zijn",
        // [Auto-translated] "{ref} cannot be empty and not empty"
        emptyAndNotEmpty: "{ref} kan niet leeg zijn en niet leeg",
        // [Auto-translated] "{ref} cannot be above {min} and below {max}"
        impossibleBounds: "{ref} kan niet boven {min} en onder {max} liggen",
        // [Auto-translated] "{ref} is asked to be one of no value at all"
        emptySet: "{ref} wordt gevraagd er een te zijn zonder enige waarde"
      }
    },
    // Scope hints of reference/unknown. {0} is the expression variable the hint is about.
    hints: {
      // [Auto-translated] "\"{0}.\" references are only available inside a matrix cell or a matrix detail panel."
      rowScopePrefix: "\"{0}.\"-referenties zijn alleen beschikbaar binnen een matrixcel of een matrixdetailpaneel.",
      // [Auto-translated] "\"{0}\" is only available inside a matrix cell or a matrix detail panel."
      rowScopeStandalone: "\"{0}\" is alleen beschikbaar in een matrixcel of een matrixdetailpaneel.",
      // [Auto-translated] "\"{0}.\" references are only available inside a dynamic panel or a panel container."
      panelScopePrefix: "\"{0}.\"-referenties zijn alleen beschikbaar binnen een dynamisch paneel of een paneelcontainer.",
      // [Auto-translated] "\"{0}.\" references are only available inside a dynamic panel."
      panelSiblingPrefix: "\"{0}.\"-referenties zijn alleen beschikbaar binnen een dynamisch paneel.",
      // [Auto-translated] "\"{0}\" is only available inside a dynamic panel."
      panelStandalone: "\"{0}\" is alleen beschikbaar in een dynamisch paneel.",
      // [Auto-translated] "\"{0}\" is only available inside choice, row and column conditions."
      itemScope: "\"{0}\" is alleen beschikbaar binnen keuze-, rij- en kolomcondities.",
      // [Auto-translated] "\"{0}.\" references are only available inside a composite question."
      compositeScopePrefix: "\"{0}.\"-referenties zijn alleen beschikbaar binnen een samengestelde kwestie.",
      // [Auto-translated] "\"{0}\" is not available inside an inArray filter, which runs against the item and then the survey."
      inArrayFilterScope: "\"{0}\" is niet beschikbaar binnen een inArray-filter, dat zowel tegen het item als de enquête draait.",
      // [Auto-translated] "\"{0}\" is a column of this matrix - reference it with the row prefix."
      matrixColumn: "\"{0}\" is een kolom van deze matrix - verwijs ernaar met het rijvoorvoegsel.",
      // [Auto-translated] "\"{0}\" is a question of this dynamic panel - reference it with the panel prefix."
      panelQuestion: "\"{0}\" is een kwestie van dit dynamische paneel - verwijs ernaar met het paneelprefix."
    },
    // Prose the linter reports as a "suggestion" instead of an identifier
    suggestions: {
      // [Auto-translated] "Set inputType: \"number\" on \"{0}\" if it collects numbers."
      setNumberInputType: "Stel inputType: \"number\" in op \"{0}\" als het nummers verzamelt.",
      // [Auto-translated] "Use \"contains\" or \"anyof\" for multi-select values."
      useContainsOrAnyof: "Gebruik \"contains\" of \"anyof\" voor multi-select waarden."
    },
    // Terms the linter splices into a message as a raw code identifier
    terms: {
      containerKind: {
        // [Auto-translated] "page"
        page: "pagina",
        // [Auto-translated] "panel"
        panel: "Paneel"
      },
      // which of the three name properties shadows a built-in variable
      nameKind: {
        // [Auto-translated] "name"
        name: "Naam",
        // [Auto-translated] "valueName"
        valueName: "valueName",
        // [Auto-translated] "name"
        calculatedValue: "Naam"
      },
      // the owner of a shadowed name, when the finding carries no element type
      nameOwner: {
        // [Auto-translated] "calculated value"
        calculatedValue: "Berekende waarde",
        // [Auto-translated] "element"
        default: "Element"
      },
      // the owner of a property, when the JSON gives it no name of its own
      owner: {
        // [Auto-translated] "the survey"
        survey: "De Survey",
        // [Auto-translated] "the {0}"
        className: "De {0}"
      },
      specialItem: {
        // [Auto-translated] "Other"
        other: "Overig",
        // [Auto-translated] "None"
        none: "Geen enkele",
        // [Auto-translated] "Refuse to answer"
        refuse: "Weiger te antwoorden",
        // [Auto-translated] "Don't know"
        dontknow: "Weet het niet"
      },
      deadValidatorEffect: {
        // [Auto-translated] "never fires"
        neverFires: "Nooit vuren",
        // [Auto-translated] "rejects every answer"
        rejectsEveryAnswer: "Wijst elk antwoord af",
        // [Auto-translated] "cannot validate"
        default: "kan niet valideren"
      },
      // what the answer's shape does to the validator
      deadValidatorCause: {
        // [Auto-translated] "the question holds no answer to validate"
        noAnswer: "De vraag bevat geen antwoord om te valideren",
        // [Auto-translated] "a length is read off a text value, and this answer has none"
        textLength: "Een lengte wordt van een tekstwaarde afgelezen, en dit antwoord bevat geen enkele",
        // [Auto-translated] "the answer is not a number and never can be"
        notANumber: "Het antwoord is geen getal en kan dat ook nooit zijn",
        // [Auto-translated] "a number never matches an e-mail address"
        numberVsEmail: "Een nummer komt nooit overeen met een e-mailadres",
        // [Auto-translated] "the answer is not a list of values"
        notAList: "Het antwoord is geen lijst met waarden",
        // [Auto-translated] "the answer is not a value it can check"
        default: "Het antwoord is geen waarde die het kan controleren"
      },
      valueShape: {
        // [Auto-translated] "an array"
        array: "een array",
        // [Auto-translated] "an object"
        object: "een object"
      },
      dropdownRowSharer: {
        // [Auto-translated] "a row of matrix"
        matrix: "een rij matrix",
        // [Auto-translated] "an item of multipletext"
        multipletext: "een item van meervoudige tekst",
        // [Auto-translated] "a row or item of a question"
        default: "een rij of item van een vraag"
      },
      sharedValueShape: {
        // [Auto-translated] "an array of objects"
        records: "een array van objecten",
        // [Auto-translated] "an object"
        object: "een object",
        // [Auto-translated] "a plain value"
        plain: "een gewone waarde",
        // [Auto-translated] "a value"
        default: "Een waarde"
      },
      // the shapes the two ends of a copyvalue trigger hold
      copyShape: {
        // [Auto-translated] "an array of selected values"
        array: "een array van geselecteerde waarden",
        // [Auto-translated] "a single value"
        scalar: "één enkele waarde",
        // [Auto-translated] "a value"
        default: "Een waarde"
      },
      // whether a row/panel count falls below its minimum or above its maximum
      countDirection: {
        // [Auto-translated] "below"
        below: "Hieronder",
        // [Auto-translated] "above"
        above: "Boven"
      },
      // the verb of element/never-visible, by the number of questions the condition reads
      deadValueClause: {
        // [Auto-translated] "is never visible and never receives a value"
        one: "nooit zichtbaar is en nooit een waarde ontvangt",
        // [Auto-translated] "are never visible and never receive a value"
        many: "nooit zichtbaar zijn en nooit een waarde ontvangen"
      },
      targetKind: {
        // [Auto-translated] "question"
        question: "Vraag",
        // [Auto-translated] "question or variable"
        questionvalue: "Vraag of variabele",
        // [Auto-translated] "page"
        page: "pagina"
      },
      triggerVerb: {
        // [Auto-translated] "reads"
        fromName: "Leest",
        // [Auto-translated] "navigates to"
        gotoName: "navigeert naar",
        // [Auto-translated] "sets"
        default: "Verzamelingen"
      },
      // no "operator" table on purpose: an operator stays the identifier the JSON spells,
      sourceField: {
        // [Auto-translated] "template question"
        paneldynamic: "Sjabloonvraag",
        // [Auto-translated] "column"
        default: "Kolom"
      },
      // the noun for the container level an unknown trigger-target segment belongs to
      segmentNoun: {
        // [Auto-translated] "template question"
        paneldynamic: "Sjabloonvraag",
        // [Auto-translated] "column"
        matrixdynamic: "Kolom",
        // [Auto-translated] "item"
        multipletext: "Item",
        // [Auto-translated] "row"
        matrix: "Rij",
        // [Auto-translated] "row"
        matrixdropdownRow: "Rij",
        // [Auto-translated] "column"
        matrixdropdownColumn: "Kolom",
        // [Auto-translated] "field"
        default: "Veld"
      }
    }
  },
  // Localized default JSON for new questions (see settings.toolbox.defaultJSON)
  defaultJson: {
    choices: [
      {
        value: "item1",
        // [Auto-translated] "Item 1"
        text: "Punt 1"
      },
      {
        value: "item2",
        // [Auto-translated] "Item 2"
        text: "Punt 2"
      },
      {
        value: "item3",
        // [Auto-translated] "Item 3"
        text: "Punt 3"
      }
    ],
    columns: [
      {
        value: "column1",
        // "Column 1"
        text: "Kolom 1"
      },
      {
        value: "column2",
        // "Column 2"
        text: "Kolom 2"
      },
      {
        value: "column3",
        // "Column 3"
        text: "Kolom 3"
      }
    ],
    rows: [
      {
        value: "row1",
        // "Row 1"
        text: "Rij 1"
      },
      {
        value: "row2",
        // "Row 2"
        text: "Rij 2"
      }
    ],
    matrixColumns: [
      {
        name: "column1",
        // "Column 1"
        title: "Kolom 1"
      },
      {
        name: "column2",
        // "Column 2"
        title: "Kolom 2"
      },
      {
        name: "column3",
        // "Column 3"
        title: "Kolom 3"
      }
    ]
  },
  expressionFunctions: {
    age: {
      // [Auto-translated] "Calculates the number of full years since a birth date."
      description: "Berekent het aantal volledige jaren sinds een geboortedatum.",
      params: {
        // [Auto-translated] "The date of birth, usually read from a question such as {birthdate}."
        birthdate: "De geboortedatum, meestal voorgelezen uit een vraag zoals {geboortedatum}."
      }
    },
    avg: {
      // [Auto-translated] "Calculates the average of numbers provided individually or in arrays."
      description: "Berekent het gemiddelde van de aantallen die individueel of in arrays worden opgegeven.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to average."
        values: "Individuele getallen of arrays van getallen om te gemiddelden."
      }
    },
    avgInArray: {
      // [Auto-translated] "Calculates the average of the numbers from a specified data field in a collection of items."
      description: "Berekent het gemiddelde van de getallen uit een opgegeven gegevensveld in een verzameling items.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "De verzameling te lezen items, zoals een Multi-Select Matrix, Dynamic Matrix of Dynamic Panel-antwoord dat wordt aangeduid als '{orders}'.",
        // [Auto-translated] "The quoted name of the data field to average, such as a matrix column or panel question named `'quantity'`."
        valueField: "De geciteerde naam van het dataveld om te gemiddelden, zoals een matrixkolom of paneelvraag met de naam ''quantity''.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`."
        filter: "Een expressie die items selecteert op basis van hun veldwaarden, zoals '{price} > 0'."
      }
    },
    count: {
      // [Auto-translated] "Counts individual values and array items together, including items in nested arrays. Skips `null` and `undefined`."
      description: "Telt individuele waarden en array-items samen, inclusief items in geneste arrays. Slaat 'null' en 'undefined' over.",
      params: {
        // [Auto-translated] "Individual values or arrays of values to count."
        values: "Individuele waarden of arrays van waarden om te tellen."
      }
    },
    countInArray: {
      // [Auto-translated] "Counts how many items have a nonempty value in the specified data field."
      description: "Telt hoeveel items een niet-lege waarde hebben in het opgegeven gegevensveld.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "De verzameling te lezen items, zoals een Multi-Select Matrix, Dynamic Matrix of Dynamic Panel-antwoord dat wordt aangeduid als '{orders}'.",
        // [Auto-translated] "The quoted name of the data field to check for a value, such as a matrix column or panel question named `'quantity'`."
        valueField: "De aangevoerde naam van het gegevensveld om een waarde te controleren, zoals een matrixkolom of paneelvraag met de naam ''quantity''.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`."
        filter: "Een expressie die items selecteert op basis van hun veldwaarden, zoals '{price} > 0'."
      }
    },
    currentDate: {
      // [Auto-translated] "Returns the current date and time."
      description: "Geeft de huidige datum en tijd terug."
    },
    currentYear: {
      // [Auto-translated] "Obsolete. Use the year() function instead."
      description: "Verouderd. Gebruik in plaats daarvan de year()-functie."
    },
    dateAdd: {
      // [Auto-translated] "Shifts a date by a given number of time units."
      description: "Verschuift een datum met een bepaald aantal tijdseenheden.",
      params: {
        // [Auto-translated] "The date to shift."
        date: "De datum om te verschuiven.",
        // [Auto-translated] "Number of units to add. Use a negative number to subtract."
        numberToAdd: "Aantal eenheden dat moet worden opgeteld. Gebruik een negatief getal om af te trekken.",
        // [Auto-translated] "Unit to add or subtract. Use 'days' (default), 'hours', 'minutes', 'seconds', 'months', or 'years'."
        interval: "Eenheid om op te tellen of af te trekken. Gebruik 'dagen' (standaard), 'uren', 'minuten', 'seconden', 'maanden' of 'jaren'."
      }
    },
    dateDiff: {
      // [Auto-translated] "Measures the difference between two dates in the requested unit."
      description: "Meet het verschil tussen twee data in de aangevraagde eenheid.",
      params: {
        // [Auto-translated] "The start date for the comparison."
        fromDate: "De startdatum voor de vergelijking.",
        // [Auto-translated] "The end date for the comparison."
        toDate: "De einddatum voor de vergelijking.",
        // [Auto-translated] "Unit of the result. Use 'days' (default), 'hours', 'minutes', 'seconds', 'months', or 'years'."
        interval: "Eenheid van het resultaat. Gebruik 'dagen' (standaard), 'uren', 'minuten', 'seconden', 'maanden' of 'jaren'."
      }
    },
    day: {
      // [Auto-translated] "Extracts the day of the month from a date as a number from 1 to 31."
      description: "Haalt de dag van de maand uit een datum als een getal van 1 tot 31.",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "Een datumwaarde, zoals {startDate}. Gebruikt de datum van vandaag als deze is weggelaten of leeg is."
      }
    },
    diffDays: {
      // [Auto-translated] "Obsolete. Use the diffDays() function instead."
      description: "Verouderd. Gebruik in plaats daarvan de diffDays()-functie."
    },
    displayValue: {
      // [Auto-translated] "Looks up the display text for a question's answer."
      description: "Zoekt de weergavetekst op voor het antwoord op een vraag.",
      params: {
        // [Auto-translated] "The quoted name of the question, such as 'q1'."
        questionName: "De aangehaalde naam van de vraag, zoals 'q1'.",
        // [Auto-translated] "The answer to look up, such as a choice's stored value. Uses the current answer if omitted or empty."
        value: "Het antwoord dat opgezocht moet worden, zoals de opgeslagen waarde van een keuze. Gebruikt het huidige antwoord als het is weggelaten of leeg is."
      }
    },
    getComment: {
      // [Auto-translated] "Returns the comment a respondent entered for a question: the one of a given choice, or of the 'Other' item and the question comment."
      description: "Geeft de opmerking terug die een respondent heeft ingediend voor een vraag: die van een gegeven keuze, of van het 'Overige' item en de reactie van de vraag.",
      params: {
        // [Auto-translated] "Quoted: 'q1'"
        questionName: "Geciteerd: 'q1'"
      }
    },
    getDate: {
      // [Auto-translated] "Converts a value to a JavaScript Date."
      description: "Converteert een waarde naar een JavaScript Date.",
      params: {
        // [Auto-translated] "A date question's answer or a date string, such as '2026-01-15'."
        value: "Het antwoord op een datumvraag of een datumstring, zoals '2026-01-15'."
      }
    },
    getYear: {
      // [Auto-translated] "Obsolete. Use the year() function instead."
      description: "Verouderd. Gebruik in plaats daarvan de year()-functie."
    },
    hasValue: {
      // [Auto-translated] "Returns true when the survey data holds the key, even when its value is empty (\"\", null, {} or []), and false when the key is missing."
      description: "Geeft true terug wanneer de enquêtegegevens de sleutel bevatten, zelfs wanneer de waarde leeg is (\"\", null, {} of []), en false wanneer de sleutel ontbreekt.",
      params: {
        // [Auto-translated] "A value name or a path, quoted: 'q1', 'panel.q1', 'matrix.row1.col1'"
        name: "Een waardenaam of een pad, met aanhalingsteken: 'q1', 'panel.q1', 'matrix.row1.col1'"
      }
    },
    iif: {
      // [Auto-translated] "Chooses between two values based on a condition."
      description: "Kiest tussen twee waarden op basis van een voorwaarde.",
      params: {
        // [Auto-translated] "An expression that determines which value to return."
        condition: "Een expressie die bepaalt welke waarde wordt teruggegeven.",
        // [Auto-translated] "The result when the condition is truthy."
        valueIfTrue: "Het resultaat wanneer de aandoening waarheidsgetrouw is.",
        // [Auto-translated] "The result when the condition is falsy."
        valueIfFalse: "Het resultaat wanneer de voorwaarde onwaar is."
      }
    },
    isContainerReady: {
      // [Auto-translated] "Returns true if every question in the specified page or panel passes validation."
      description: "Geeft true terug als elke vraag in de opgegeven pagina of het paneel de validatie doorstaat.",
      params: {
        // [Auto-translated] "The quoted name of the page or panel to validate, such as 'page1'."
        nameOfPanelOrPage: "De aangevoerde naam van de te valideren pagina of paneel, zoals 'page1'."
      }
    },
    isDisplayMode: {
      // [Auto-translated] "Returns true when the survey is in read-only display mode or preview mode."
      description: "Geeft true terug wanneer de enquête in alleen-lezen-weergavemodus of preview-modus staat."
    },
    max: {
      // [Auto-translated] "Finds the largest number among individual arguments and array items."
      description: "Vindt het grootste aantal onder individuele argumenten en array-items.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to compare."
        values: "Individuele getallen of arrays van getallen om te vergelijken."
      }
    },
    maxInArray: {
      // [Auto-translated] "Finds the largest number in a data field. Returns that number or a value from another field in the same item."
      description: "Vindt het grootste getal in een gegevensveld. Geeft dat getal of een waarde terug uit een ander veld in hetzelfde item.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "De verzameling te lezen items, zoals een Multi-Select Matrix, Dynamic Matrix of Dynamic Panel-antwoord dat wordt aangeduid als '{orders}'.",
        // [Auto-translated] "The quoted name of the data field to compare, such as a matrix column or panel question named `'price'`."
        valueField: "De geciteerde naam van het dataveld dat moet worden vergeleken, zoals een matrixkolom of paneelvraag met de naam ''price''.",
        // [Auto-translated] "A quoted data field name or a filter expression. If you pass a field name, the result comes from the item with the largest number."
        returnFieldOrFilter: "Een aangevoerde gegevensveldnaam of een filterexpressie. Als u een veldnaam doorgeeft, komt het resultaat van het item met het grootste nummer.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`. Use this parameter when `returnFieldOrFilter` specifies a data field."
        filter: "Een expressie die items selecteert op basis van hun veldwaarden, zoals '{price} > 0'. Gebruik deze parameter wanneer 'returnFieldOrFilter' een gegevensveld specificeert."
      }
    },
    min: {
      // [Auto-translated] "Finds the smallest number among individual arguments and array items."
      description: "Vindt het kleinste getal onder individuele argumenten en array-items.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to compare."
        values: "Individuele getallen of arrays van getallen om te vergelijken."
      }
    },
    minInArray: {
      // [Auto-translated] "Finds the smallest number in a data field. Returns that number or a value from another field in the same item."
      description: "Vindt het kleinste getal in een gegevensveld. Geeft dat getal of een waarde terug uit een ander veld in hetzelfde item.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "De verzameling te lezen items, zoals een Multi-Select Matrix, Dynamic Matrix of Dynamic Panel-antwoord dat wordt aangeduid als '{orders}'.",
        // [Auto-translated] "The quoted name of the data field to compare, such as a matrix column or panel question named `'price'`."
        valueField: "De geciteerde naam van het dataveld dat moet worden vergeleken, zoals een matrixkolom of paneelvraag met de naam ''price''.",
        // [Auto-translated] "A quoted data field name or a filter expression. If you pass a field name, the result comes from the item with the smallest number."
        returnFieldOrFilter: "Een aangehaalde gegevensveldnaam of een filterexpressie. Als u een veldnaam doorgeeft, komt het resultaat van het item met het kleinste getal.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`. Use this parameter when `returnFieldOrFilter` specifies a data field."
        filter: "Een expressie die items selecteert op basis van hun veldwaarden, zoals '{price} > 0'. Gebruik deze parameter wanneer 'returnFieldOrFilter' een gegevensveld specificeert."
      }
    },
    month: {
      // [Auto-translated] "Extracts the month from a date as a number from 1 (January) to 12 (December)."
      description: "Haalt de maand uit een datum als een nummer van 1 (januari) tot 12 (december).",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "Een datumwaarde, zoals {startDate}. Gebruikt de datum van vandaag als deze is weggelaten of leeg is."
      }
    },
    propertyValue: {
      // [Auto-translated] "Obsolete. Use a property reference such as `{$q1.visible}` instead."
      description: "Verouderd. Gebruik in plaats daarvan een eigenschapsreferentie zoals '{$q 1.visible}'.",
      params: {
        // [Auto-translated] "The quoted name of the question, such as 'q1'."
        questionName: "De aangehaalde naam van de vraag, zoals 'q1'.",
        // [Auto-translated] "The quoted name of the property to read, such as 'visible'."
        propertyName: "De aangevoerde naam van de eigenschap die gelezen moet worden, zoals 'zichtbaar'."
      }
    },
    round: {
      // [Auto-translated] "Rounds a number to the nearest value at the specified precision."
      description: "Rond een getal af naar de dichtstbijzijnde waarde met de opgegeven precisie.",
      params: {
        // [Auto-translated] "The number to round."
        num: "Het aantal dat afgerond moet worden.",
        // [Auto-translated] "Number of decimal places. Defaults to 0 for rounding to a whole number."
        precision: "Aantal decimalen. Standaard staat 0 voor afronding naar een geheel getal."
      }
    },
    substring: {
      // [Auto-translated] "Extracts a portion of text using zero-based character positions."
      description: "Extraheert een deel tekst met behulp van nul-gebaseerde tekenposities.",
      params: {
        // [Auto-translated] "The text to extract from. Numbers are converted to strings before characters are extracted."
        text: "De tekst waaruit extrahert moet worden. Getallen worden omgezet in reeksen voordat tekens worden geëxtraheerd.",
        // [Auto-translated] "Zero-based position of the first character to include."
        start: "Nul-gebaseerde positie van het eerste te includeren karakter.",
        // [Auto-translated] "Zero-based position of the first character to leave out. Defaults to the end of the text."
        end: "Nul-gebaseerde positie van het eerste teken dat wordt weggelaten. Standaard aan het einde van de tekst."
      }
    },
    sum: {
      // [Auto-translated] "Adds numbers from individual arguments and arrays, including nested arrays."
      description: "Voegt getallen op uit individuele argumenten en arrays, inclusief geneste arrays.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to add."
        values: "Individuele getallen of arrays van getallen om op te tellen."
      }
    },
    sumInArray: {
      // [Auto-translated] "Adds the numbers from a specified data field in a collection of items."
      description: "Voegt de nummers op uit een opgegeven gegevensveld in een verzameling items.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "De verzameling te lezen items, zoals een Multi-Select Matrix, Dynamic Matrix of Dynamic Panel-antwoord dat wordt aangeduid als '{orders}'.",
        // [Auto-translated] "The quoted name of the data field to sum, such as a matrix column or panel question named `'total'`."
        dataFieldName: "De aangevoerde naam van het dataveld dat opgeteld moet worden, zoals een matrixkolom of paneelvraag met de naam 'totaal''.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`."
        filter: "Een expressie die items selecteert op basis van hun veldwaarden, zoals '{price} > 0'."
      }
    },
    today: {
      // [Auto-translated] "Returns today's date with the time set to `00:00:00.000`. You can add or subtract days."
      description: "Geeft de datum van vandaag terug met de tijd ingesteld op '00:00:00.000'. U kunt dagen optellen of aftrekken.",
      params: {
        // [Auto-translated] "Days to shift from today. Defaults to 0. Use -1 for yesterday."
        daysToAdd: "Dagen om te verschuiven vanaf vandaag. Standaard staat 0. Gebruik -1 voor gisteren."
      }
    },
    trunc: {
      // [Auto-translated] "Discards digits beyond the specified number of decimal places."
      description: "Gooit cijfers weg boven het opgegeven aantal decimalen.",
      params: {
        // [Auto-translated] "The number to truncate."
        num: "Het aantal dat ingekort moet worden.",
        // [Auto-translated] "Number of decimal places to keep. Defaults to 0 to keep only the integer part."
        precision: "Aantal decimalplaatsen dat bewaard moet worden. Standaard staat 0 om alleen het geheel deel te behouden."
      }
    },
    weekday: {
      // [Auto-translated] "Extracts the day of the week from a date as a number from 0 (Sunday) to 6 (Saturday)."
      description: "Haalt de dag van de week uit een datum als een getal van 0 (zondag) tot 6 (zaterdag).",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "Een datumwaarde, zoals {startDate}. Gebruikt de datum van vandaag als deze is weggelaten of leeg is."
      }
    },
    year: {
      // [Auto-translated] "Extracts the calendar year from a date."
      description: "Haalt het kalenderjaar uit een datum.",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "Een datumwaarde, zoals {startDate}. Gebruikt de datum van vandaag als deze is weggelaten of leeg is."
      }
    }
  }
};
setupLocale({ localeCode: "nl", strings: nlStrings });