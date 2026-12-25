import { setupLocale } from "survey-creator-core";

export var nbStrings = {
  // survey templates
  survey: {
    // [Auto-translated] "Duplicate"
    duplicate: "Duplikat"
  },
  // Creator tabs
  tabs: {
    // "Preview"
    preview: "Test skjema",
    // "Themes"
    theme: "Temaer",
    // "Translations"
    translation: "Oversettelse",
    // "Designer"
    designer: "Skjemadesigner",
    // "JSON Editor"
    json: "JSON-redigering",
    // "Logic"
    logic: "Skjemalogikk"
  },
  // Question types
  qt: {
    // "Default"
    default: "Standard",
    // "Checkboxes"
    checkbox: "Sjekkboks",
    // "Long Text"
    comment: "Kommentar",
    // [Auto-translated] "Rich Text"
    richtext: "Rich Text",
    // "Image Picker"
    imagepicker: "Bildevelger",
    // [Auto-translated] "Ranking"
    ranking: "Rangering",
    // "Image"
    image: "Bilde",
    // "Dropdown"
    dropdown: "Nedtrekksliste",
    // [Auto-translated] "Multi-Select Dropdown"
    tagbox: "Rullegardinmenyen for flere valg",
    // "File Upload"
    file: "Fil",
    // "HTML"
    html: "Html",
    // "Single-Select Matrix"
    matrix: "Matrise (enkelvalg)",
    // "Multi-Select Matrix"
    matrixdropdown: "Matrise (flervalg)",
    // "Dynamic Matrix"
    matrixdynamic: "Matrise (dynamiske rader)",
    // "Multiple Textboxes"
    multipletext: "Flerlinjetekst",
    // [Auto-translated] "Panel"
    panel: "Panel",
    // "Dynamic Panel"
    paneldynamic: "Panel (dynamiske paneler)",
    // "Radio Button Group"
    radiogroup: "Radiogruppe",
    // "Rating Scale"
    rating: "Rangering",
    // [Auto-translated] "Slider"
    slider: "Glidebryter",
    // "Single-Line Input"
    text: "Enkel tekst",
    // [Auto-translated] "Yes/No (Boolean)"
    boolean: "Ja/Nei (Boolesk)",
    // "Expression (read-only)"
    expression: "Formel",
    // "Signature"
    signaturepad: "Signatur",
    // [Auto-translated] "Filter"
    filter: "Filter",
    // [Auto-translated] "Button Group"
    buttongroup: "Knappegruppe"
  },
  toolboxCategories: {
    // "General"
    general: "Generelt",
    // "Choice Questions"
    choice: "Choice Spørsmål",
    // "Text Input Questions"
    text: "Spørsmål om tekstinndata",
    // "Containers"
    containers: "Beholdere",
    // "Matrix Questions"
    matrix: "Matrise Spørsmål",
    // [Auto-translated] "Misc"
    misc: "Diverse"
  },
  // Strings in SurveyJS Creator
  ed: {
    // "Default ({0})"
    defaultLocale: "Standard ({0})",
    // "Settings"
    settings: "Skjemainnstillinger",
    // "Open settings"
    settingsTooltip: "Åpne skjemainnstillinger",
    // [Auto-translated] "Survey Settings"
    surveySettings: "Innstillinger for undersøkelse",
    // [Auto-translated] "Survey settings"
    surveySettingsTooltip: "Innstillinger for undersøkelse",
    // [Auto-translated] "Theme Settings"
    themeSettings: "Tema innstillinger",
    // [Auto-translated] "Theme settings"
    themeSettingsTooltip: "Innstillinger for tema",
    // [Auto-translated] "Creator Settings"
    creatorSettingTitle: "Innstillinger for skapere",
    // "Show Panel"
    showPanel: "Vis panel",
    // "Hide Panel"
    hidePanel: "Skjul panel",
    // [Auto-translated] "Select previous"
    prevSelected: "Velg forrige",
    // [Auto-translated] "Select next"
    nextSelected: "Velg neste",
    // [Auto-translated] "Focus previous"
    prevFocus: "Fokus forrige",
    // [Auto-translated] "Focus next"
    nextFocus: "Fokus neste",
    // [Auto-translated] "Survey"
    surveyTypeName: "Undersøkelse",
    // [Auto-translated] "Page"
    pageTypeName: "Side",
    // "page"
    newPageName: "side",
    // "question"
    newQuestionName: "spørsmål",
    // [Auto-translated] "panel"
    newPanelName: "Panel",
    // "Preview Survey Again"
    testSurveyAgain: "Test skjema igjen",
    // "You had to navigate to"
    navigateToMsg: "Du måtte navigere til:",
    // "Save Survey"
    saveSurvey: "Lagre skjema",
    // "Save Survey"
    saveSurveyTooltip: "Lagre skjema",
    // [Auto-translated] "Save Theme"
    saveTheme: "Lagre tema",
    // [Auto-translated] "Save Theme"
    saveThemeTooltip: "Lagre tema",
    // [Auto-translated] "Hide errors"
    jsonHideErrors: "Skjul feil",
    // [Auto-translated] "Show errors"
    jsonShowErrors: "Vis feil",
    // [Auto-translated] "Fix error"
    jsonFixError: "Fiksefeil",
    // [Auto-translated] "The survey JSON must be an object."
    jsonRootNotObject: "Survey-JSON-en må være et objekt.",
    // "Undo"
    undo: "Angre",
    // "Redo"
    redo: "Gjenta",
    // [Auto-translated] "Expand"
    expandTooltip: "Utvide",
    // [Auto-translated] "Collapse"
    collapseTooltip: "Sammenbrudd",
    // "Expand All"
    expandAllTooltip: "Utvid alle",
    // "Collapse All"
    collapseAllTooltip: "Skjul alle",
    // [Auto-translated] "Zoom In"
    zoomInTooltip: "Zoom inn",
    // [Auto-translated] "Zoom to 100%"
    zoom100Tooltip: "Zoom til 100 %",
    // [Auto-translated] "Zoom Out"
    zoomOutTooltip: "Zoom ut",
    // [Auto-translated] "Lock expand/collapse state for questions"
    lockQuestionsTooltip: "Lås utvidelses-/skjuletilstand for spørsmål",
    // [Auto-translated] "Show more"
    showMoreChoices: "Vis mer",
    // [Auto-translated] "Show less"
    showLessChoices: "Vis mindre",
    // [Auto-translated] "Unknown function: \"{0}\"."
    expressionUnknownFunction: "Ukjent funksjon: \"{0}\".",
    // [Auto-translated] "Unknown functions: \"{0}\"."
    expressionUnknownFunctions: "Ukjente funksjoner: \"{0}\".",
    // [Auto-translated] "Unknown variable: \"{0}\"."
    expressionUnknownVariable: "Ukjent variabel: \"{0}\".",
    // [Auto-translated] "Unknown variables: \"{0}\"."
    expressionUnknownVariables: "Ukjente variabler: \"{0}\".",
    // [Auto-translated] "Syntax error."
    expressionSyntaxError: "Syntaksfeil.",
    // [Auto-translated] "Semantic error."
    expressionSemanticsError: "Semantisk feil.",
    // [Auto-translated] "Did you mean {0}?"
    expressionDidYouMean: "Mente du {0}?",
    // [Auto-translated] "Insert question or variable"
    expressionInsertVariable: "Sett inn spørsmål eller variabel",
    // [Auto-translated] "Insert function"
    expressionInsertFunction: "Sett inn funksjon",
    // [Auto-translated] "Type to search..."
    expressionPickerSearchPlaceholder: "Skriv for å søke...",
    // [Auto-translated] "Suggestions"
    expressionSuggestions: "Forslag",
    // [Auto-translated] "Returns: {0}"
    expressionFunctionReturns: "Avkastning: {0}", // {0} the function's return type
    // [Auto-translated] "Show details"
    expressionShowDetails: "Vis detaljer",
    // [Auto-translated] "Hide details"
    expressionHideDetails: "Skjul detaljer",
    // "Toolbox"
    toolbox: "Verktøyliste",
    // [Auto-translated] "Search"
    toolboxSearch: "Søke",
    // [Auto-translated] "Type to search..."
    toolboxFilteredTextPlaceholder: "Skriv for å søke ...",
    // [Auto-translated] "No results found"
    toolboxNoResultsFound: "Fant ingen resultater",
    // [Auto-translated] "No properties to display"
    propertyGridEmptySurveyText: "Ingen egenskaper å vise",
    // [Auto-translated] "Type to search..."
    propertyGridFilteredTextPlaceholder: "Skriv for å søke ...",
    // [Auto-translated] "No results found"
    propertyGridNoResultsFound: "Fant ingen resultater",
    // [Auto-translated] "Start configuring your form"
    propertyGridPlaceholderTitle: "Begynn å konfigurere skjemaet",
    // [Auto-translated] "Click any category icon to explore survey settings. Additional settings will become available once you add a survey element to the design surface."
    propertyGridPlaceholderDescription: "Klikk på et kategoriikon for å utforske undersøkelsesinnstillingene. Flere innstillinger blir tilgjengelige når du legger til et undersøkelseselement på designoverflaten.",
    // "Survey Results "
    surveyResults: "Skjemaresultat: ",
    // "As Table"
    surveyResultsTable: "Som tabell",
    // "As JSON"
    surveyResultsJson: "Som JSON",
    // "Question Title"
    resultsTitle: "Spørsmålstittel",
    // "Question Name"
    resultsName: "Spørsmålsnavn",
    // "Answer Value"
    resultsValue: "Svar",
    // "Display Value"
    resultsDisplayValue: "Vist verdi",
    // "Modified"
    modified: "Endret",
    // "Saving"
    saving: "Lagrer",
    // "Saved"
    saved: "Lagret",
    // "Error! Editor content is not saved."
    saveError: "Feil! Skjema innhold er ikke lagret.",
    // [Auto-translated] "Theme Settings"
    themePropertyGridTitle: "Tema innstillinger",
    // [Auto-translated] "Add Language"
    addLanguageTooltip: "Legg til språk",
    // [Auto-translated] "Languages"
    translationLanguages: "Språk",
    // [Auto-translated] "Are you certain you wish to delete all strings for this language?"
    translationDeleteLanguage: "Er du sikker på at du ønsker å slette alle strenger for dette språket?",
    // "Select language to translate"
    translationAddLanguage: "Velg språk for oversetting",
    // "All Strings"
    translationShowAllStrings: "Vis alle strenger",
    // [Auto-translated] "Used Strings Only"
    translationShowUsedStringsOnly: "Bare brukte strenger",
    // [Auto-translated] "Used Strings"
    translationUsedStrings: "Brukte strenger",
    // [Auto-translated] "Strings to show"
    translationStringsFilter: "Strenger å vise frem",
    // "All Pages"
    translationShowAllPages: "Vis alle sider",
    // "No strings to translate. Please change the filter."
    translationNoStrings: "Ingen strenger å oversette. Vennligst endre filteret.",
    // "Export to CSV"
    translationExportToSCVButton: "Eksporter til CSV",
    // "Import from CSV"
    translationImportFromSCVButton: "Importer fra CSV",
    // [Auto-translated] "Auto-translate All"
    translateUsigAI: "Oversett alle automatisk",
    // [Auto-translated] "Translate from: "
    translateUsigAIFrom: "Oversett fra: ",
    // [Auto-translated] "Translate remaining strings"
    translateRemainingStrings: "Oversett gjenværende strenger",
    // [Auto-translated] "Untranslated strings"
    translationDialogTitle: "Uoversatte strenger",
    // "Merge {0} with default locale"
    translationMergeLocaleWithDefault: "Flett {0} med standard språk",
    // [Auto-translated] "Translation..."
    translationPlaceHolder: "Oversettelse...",
    // [Auto-translated] "Source: "
    translationSource: "Kilde: ",
    // [Auto-translated] "Target: "
    translationTarget: "Mål: ",
    // [Auto-translated] "Element"
    translationColumnElement: "Element",
    // [Auto-translated] "String"
    translationColumnString: "Streng",
    // [Auto-translated] "Source language"
    translationSourceLanguage: "Kildespråk",
    // [Auto-translated] "Target language"
    translationTargetLanguage: "Målspråk",
    // [Auto-translated] "{0} of {1} strings translated"
    translationProgress: "{0} av {1} strenger oversatt",
    // [Auto-translated] "Are you certain you wish to delete all translated strings for the selected language?"
    translationClearProgress: "Er du sikker på at du ønsker å slette alle oversatte strenger for det valgte språket?",
    // [Auto-translated] "Form"
    translationSideBySideViewForm: "Form",
    // [Auto-translated] "Grid"
    translationSideBySideViewGrid: "Rutenett",
    // [Auto-translated] "View"
    translationView: "Vis",
    // [Auto-translated] "Translate Manually"
    translationTranslateManually: "Oversett manuelt",
    // [Auto-translated] "Clear All"
    translationClearAll: "Fjern alt",
    // [Auto-translated] "Clear all translations for {0}?"
    translationClearAllTitle: "Klarer du alle oversettelser for {0}?",
    // [Auto-translated] "You can restore these translations with Undo."
    translationClearAllMessage: "Du kan gjenopprette disse oversettelsene med «Angre».",
    // [Auto-translated] "Actions"
    translationActions: "Handlinger",
    // [Auto-translated] "Download as CSV"
    translationDownloadCSV: "Last ned som CSV",
    // [Auto-translated] "Translate strings"
    translateStrings: "Oversett strenger",
    // [Auto-translated] "Survey Strings"
    translationSurveyStrings: "Undersøkelsesstrenger",
    // [Auto-translated] "No strings to translate"
    translationStateNothingToTranslate: "Ingen forpliktelser for å oversette",
    // [Auto-translated] "All strings are translated"
    translationStateAllTranslated: "Alle strenger oversettes",
    // [Auto-translated] "{0} strings are not translated"
    translationStateUntranslated: "{0} strengene blir ikke oversatt",
    // [Auto-translated] "YouTube links are not supported."
    translationYouTubeNotSupported: "YouTube-linker støttes ikke.",
    // [Auto-translated] "Export"
    themeExportButton: "Eksport",
    // [Auto-translated] "Import"
    themeImportButton: "Importere",
    // [Auto-translated] "Export"
    surveyJsonExportButton: "Eksport",
    // [Auto-translated] "Import"
    surveyJsonImportButton: "Importere",
    // [Auto-translated] "Copy to clipboard"
    surveyJsonCopyButton: "Kopiere til utklippstavlen",
    // [Auto-translated] "Format JSON"
    surveyJsonFormatButton: "Format JSON",
    // [Auto-translated] "Reset theme settings to default"
    themeResetButton: "Tilbakestill temainnstillinger til standard",
    // [Auto-translated] "Do you really want to reset the theme? All your customizations will be lost."
    themeResetConfirmation: "Vil du virkelig tilbakestille temaet? Alle tilpasningene dine vil gå tapt.",
    // [Auto-translated] "Yes, reset the theme"
    themeResetConfirmationOk: "Ja, tilbakestill temaet",
    // "Add Question"
    addNewQuestion: "Legg til spørsmål",
    // [Auto-translated] "Select question type"
    selectQuestionType: "Velg spørsmålstype",
    // "Select page..."
    selectPage: "Velg side...",
    // [Auto-translated] "Choices are copied from"
    carryForwardChoicesCopied: "Valgene kopieres fra",
    // [Auto-translated] "Choices are loaded from a web service."
    choicesLoadedFromWebText: "Valgene lastes inn fra en webtjeneste.",
    // [Auto-translated] "Go to settings"
    choicesLoadedFromWebLinkText: "Gå til innstillinger",
    // [Auto-translated] "Preview of loaded choice options"
    choicesLoadedFromWebPreviewTitle: "Forhåndsvisning av alternativer for lastet valg",
    // [Auto-translated] "Edit expression"
    expressionBannerLinkText: "Redigeringsuttrykk",
    // [Auto-translated] "HTML content will be here."
    htmlPlaceHolder: "HTML-innhold vil være her.",
    // [Auto-translated] "Drop a question from the toolbox here."
    panelPlaceHolder: "Slipp et spørsmål fra verktøykassen her.",
    // [Auto-translated] "The survey is empty. Drag an element from the toolbox or click the button below."
    surveyPlaceHolder: "Undersøkelsen er tom. Dra et element fra verktøykassen, eller klikk på knappen nedenfor.",
    // [Auto-translated] "The page is empty. Drag an element from the toolbox or click the button below."
    pagePlaceHolder: "Siden er tom. Dra et element fra verktøykassen, eller klikk på knappen nedenfor.",
    // [Auto-translated] "Drag and drop an image here or click the button below and choose an image to upload"
    imagePlaceHolder: "Dra og slipp et bilde her, eller klikk på knappen nedenfor og velg et bilde du vil laste opp",
    // "Click the \"Add Question\" button below to start creating your form."
    surveyPlaceHolderMobile: "Klikk på \"Legg til spørsmål\" -knappen nedenfor for å begynne å lage skjemaet ditt.",
    // [Auto-translated] "Your form is empty"
    surveyPlaceholderTitle: "Skjemaet ditt er tomt",
    // [Auto-translated] "Your form is empty"
    surveyPlaceholderTitleMobile: "Skjemaet ditt er tomt",
    // [Auto-translated] "Drag an element from the toolbox or click the button below."
    surveyPlaceholderDescription: "Dra et element fra verktøykassen eller klikk på knappen nedenfor.",
    // [Auto-translated] "Drag an element from the toolbox or click the button below."
    surveyPlaceholderDescriptionMobile: "Dra et element fra verktøykassen eller klikk på knappen nedenfor.",
    // [Auto-translated] "No preview"
    previewPlaceholderTitle: "Ingen forhåndsvisning",
    // [Auto-translated] "No preview"
    previewPlaceholderTitleMobile: "Ingen forhåndsvisning",
    // [Auto-translated] "The survey doesn't contain any visible elements."
    previewPlaceholderDescription: "Undersøkelsen inneholder ingen synlige elementer.",
    // [Auto-translated] "The survey doesn't contain any visible elements."
    previewPlaceholderDescriptionMobile: "Undersøkelsen inneholder ingen synlige elementer.",
    // [Auto-translated] "No strings to translate"
    translationsPlaceholderTitle: "Ingen strenger å oversette",
    // [Auto-translated] "No strings to translate"
    translationsPlaceholderTitleMobile: "Ingen strenger å oversette",
    // [Auto-translated] "Add elements to your form or change the strings filter in the toolbar."
    translationsPlaceholderDescription: "Legg til elementer i skjemaet, eller endre strengfilteret på verktøylinjen.",
    // [Auto-translated] "Add elements to your form or change the strings filter in the toolbar."
    translationsPlaceholderDescriptionMobile: "Legg til elementer i skjemaet, eller endre strengfilteret på verktøylinjen.",
    // "Click the \"Add Question\" button below to add a new element to the page."
    pagePlaceHolderMobile: "Klikk på \"Legg til spørsmål\" -knappen nedenfor for å legge til et nytt element på siden.",
    // "Click the \"Add Question\" button below to add a new element to the panel."
    panelPlaceHolderMobile: "Klikk på \"Legg til spørsmål\" -knappen nedenfor for å legge til et nytt element i panelet.",
    // [Auto-translated] "Click the button below and choose an image to upload"
    imagePlaceHolderMobile: "Klikk på knappen nedenfor og velg et bilde du vil laste opp",
    // [Auto-translated] "Choose Image"
    imageChooseImage: "Velg bilde",
    // [Auto-translated] "Add {0}"
    addNewTypeQuestion: "Legg til {0}", // {0} is localizable question type
    // [Auto-translated] "[LOGO]"
    chooseLogoPlaceholder: "[LOGO]",
    // [Auto-translated] "Upload logo"
    chooseLogoAriaLabel: "Opplastingslogo",
    // [Auto-translated] "Item "
    choices_Item: "Vare ",
    // [Auto-translated] "Select a file"
    selectFile: "Velg en fil",
    // [Auto-translated] "Remove the file"
    removeFile: "Fjern filen",
    lg: {
      // "Add New Rule"
      addNewItem: "Legg til ny regel",
      // [Auto-translated] "Create a rule to customize the flow of the survey."
      empty_tab: "Opprett en regel for å tilpasse flyten i evalueringen.",
      // [Auto-translated] "No logical rules"
      logicPlaceholderTitle: "Ingen logiske regler",
      // [Auto-translated] "No logical rules"
      logicPlaceholderTitleMobile: "Ingen logiske regler",
      // [Auto-translated] "Create a rule to customize the flow of the survey."
      logicPlaceholderDescription: "Opprett en regel for å tilpasse flyten i evalueringen.",
      // [Auto-translated] "Create a rule to customize the flow of the survey."
      logicPlaceholderDescriptionMobile: "Opprett en regel for å tilpasse flyten i evalueringen.",
      // "Show/hide page"
      page_visibilityName: "Sidesynlighet",
      // [Auto-translated] "Enable/disable page"
      page_enableName: "Aktiver/deaktiver side",
      // [Auto-translated] "Make page required"
      page_requireName: "Gjøre siden obligatorisk",
      // "Show/hide panel"
      panel_visibilityName: "Panelsynlighet",
      // "Enable/disable panel"
      panel_enableName: "Panel aktivere/deaktivere",
      // [Auto-translated] "Make panel required"
      panel_requireName: "Gjør panelet obligatorisk",
      // "Show/hide question"
      question_visibilityName: "Spørsmålssynlghet",
      // "Enable/disable question"
      question_enableName: "Spørsmål aktivere/deaktivere",
      // "Make question required"
      question_requireName: "Spørsmål valgfritt/påkrevd",
      // [Auto-translated] "Reset question value"
      question_resetValueName: "Tilbakestille spørsmålsverdien",
      // [Auto-translated] "Set question value"
      question_setValueName: "Angi spørsmålsverdi",
      // [Auto-translated] "Show/hide column"
      column_visibilityName: "Vis/skjul kolonne",
      // [Auto-translated] "Enable/disable column"
      column_enableName: "Aktiver/deaktiver kolonne",
      // [Auto-translated] "Make column required"
      column_requireName: "Gjøre kolonne obligatorisk",
      // [Auto-translated] "Reset column value"
      column_resetValueName: "Tilbakestille kolonneverdi",
      // [Auto-translated] "Set column value"
      column_setValueName: "Angi kolonneverdi",
      // "Complete survey"
      trigger_completeName: "Fullfør skjema",
      // "Set answer"
      trigger_setvalueName: "Angi spørsmålsnavn",
      // "Copy answer"
      trigger_copyvalueName: "Kopier spørsmålsverdi",
      // "Skip to question"
      trigger_skipName: "Hopp til spørsmål",
      // "Run expression"
      trigger_runExpressionName: "Kjør tilpasset formel",
      // "Set \"Thank You\" page markup"
      completedHtmlOnConditionName: "Tilpasset 'Takk-side' tekst",
      // "Make the page visible when the logical expression evaluates to true. Otherwise, keep the page invisible."
      page_visibilityDescription: "Gjør siden synlig når formelen evalueres til 'sann', og holder den ellers usynlig.",
      // "Make the page visible when the logical expression evaluates to true. Otherwise, keep the panel invisible."
      panel_visibilityDescription: "Gjør panelet synlig når formelen evalueres til 'sann', og holder den ellers usynlig.",
      // "Make the panel and all elements inside it enabled when the logical expression evaluates to true. Otherwise, keep them disabled."
      panel_enableDescription: "Aktiverer panelet, og alle elementer inni, når formelen evalueres til 'sann'. I andre tilfeller holdes de deaktivert.",
      // "Make the question visible when the logical expression evaluates to true. Otherwise, keep the question invisible."
      question_visibilityDescription: "Gjør spørsmålet synlig når formelen evalueres til 'sann', og holder den ellers usynlig.",
      // "Make the question enabled when the logical expression evaluates to true. Otherwise, keep the question disabled."
      question_enableDescription: "Aktiverer spørsmålet når formelen evalueres til 'sann', og holder den ellers deaktivert.",
      // "Question becomes required when the logical expression evaluates to true."
      question_requireDescription: "Spørmsålet blir påkrevd når formelen evalueres til 'sann'.",
      // "When the logical expression evaluates to true, the survey ends, and the respondent sees the \"Thank you\" page."
      trigger_completeDescription: "Når formelen evalueres til 'sann' fullføres skjemaet og sluttbrukeren ser 'Takk-siden'.",
      // "When question values used in the logical expression are changed, and the expression evaluates to true, the specified value is assigned to the selected question."
      trigger_setvalueDescription: "Når spørsmålsverdier som er brukt i formelen endres, og formelen evalueres som 'sann', vil verdien settes i det valgte spørsmålet.",
      // "When question values used in the logical expression are changed, and the expression evaluates to true, the value of the selected question is copied to another question."
      trigger_copyvalueDescription: "Når spørsmålsverdier som er brukt i formelen endres, og formelen evalueres som 'sann', vil verdien i et valgt spørsmål kopieres til et annet valgt spørsmål.",
      // "When the logical expression evaluates to true, the survey focuses/jumps to the selected question."
      trigger_skipDescription: "Når formelen evalueres til 'sann' vil skjemaet hoppe til/fokusere på valgt spørsmål.",
      // "When the logical expression evaluates to true, the survey evaluates another expression. Optionally, the result of the latter expression can be assigned as a value to the selected question"
      trigger_runExpressionDescription: "Når formelen evauleres til 'sann' vil den tilpassede formelen utføres. Du kan valgfritt sette formelens resultat inn i det valgte spørsmålet.",
      // "If the logical expression evaluates to true, the \"Thank You\" page displays the specified content."
      completedHtmlOnConditionDescription: "Hvis formelen evalueres til 'sann' vil standardteksten på 'Takk siden' endres til den gitte teksten.",
      // [Auto-translated] "New rule"
      itemEmptyExpressionText: "Ny regel",
      // "make page {0} visible"
      page_visibilityText: "Gjøre side {0} synlig", // {0} page name
      // "make panel {0} visible"
      panel_visibilityText: "Gjør panel {0} synlig", // {0} panel name
      // "make panel {0} enable"
      panel_enableText: "Gjør panel {0} aktivert", // {0} panel name
      // "make question {0} visible"
      question_visibilityText: "Gjør spørsmål {0} synlig", // {0} question name
      // "make question {0} enable"
      question_enableText: "Gjør spørsmål {0} aktivert", // {0} question name
      // "make question {0} required"
      question_requireText: "Gjør spørsmål {0} påkrevd", // {0} question name
      // [Auto-translated] "reset value for question: {0}"
      question_resetValueText: "Tilbakestill verdi for spørsmål: {0}", // {0} question name.
      // [Auto-translated] "assign value: {1} to question: {0}"
      question_setValueText: "tilordne verdi: {1} til spørsmålet: {0}", // {0} question name and {1} setValueExpression
      // [Auto-translated] "make column {0} of question {1} visible"
      column_visibilityText: "Gjør kolonne {0} av spørsmålet {1} synlig", // {0} column name, {1} question name
      // [Auto-translated] "make column {0} of question {1} enable"
      column_enableText: "Gjør kolonne {0} av spørsmålet {1} aktiver", // {0} column name, {1} question name
      // [Auto-translated] "make column {0} of question {1} required"
      column_requireText: "Gjør kolonne {0} av spørsmålet {1} nødvendig", // {0} column name, {1} question name
      // [Auto-translated] "reset cell value for column: {0}"
      column_resetValueText: "Tilbakestill celleverdi for kolonne: {0}", // {0} column name
      // [Auto-translated] "assign cell value: {1} to column: {0}"
      column_setValueText: "Tilordne celleverdi: {1} til kolonne: {0}", // {0} column name and {1} setValueExpression
      // [Auto-translated] "An expression whose result will be assigned to the target question."
      setValueExpressionPlaceholder: "Et uttrykk der resultatet skal tilordnes målspørsmålet.",
      // [Auto-translated] "Enter a value..."
      calculatedValuePlaceholder: "Skriv inn en verdi...",
      // "survey becomes completed"
      trigger_completeText: "Skjemaet blir fullført",
      // "set into question: {0} value {1}"
      trigger_setvalueText: "Sett inn: {0} verdi {1}", // {0} question name, {1} setValue
      // [Auto-translated] "clear question value: {0}"
      trigger_setvalueEmptyText: "Klar spørsmålsverdi: {0}", // {0} question name
      // "copy into question: {0} value from question {1}"
      trigger_copyvalueText: "Kopier inn: {0} verdi fra spørsmål {1}", // {0} and {1} question names
      // "survey skip to the question {0}"
      trigger_skipText: "Hopp til spørsmål {0}", // {0} question name
      // "run expression: '{0}'"
      trigger_runExpressionText1: "Kjør formel: '{0}'", // {0} the expression
      // " and set its result into question: {0}"
      trigger_runExpressionText2: " og sett inn resultatet i spørsmål: {0}", // {0} question name
      // "show custom text for the \"Thank You\" page."
      completedHtmlOnConditionText: "Vis tilpasset tekst for 'Takk-siden'.",
      // [Auto-translated] "All Questions"
      showAllQuestions: "Alle spørsmål",
      // [Auto-translated] "All Action Types"
      showAllActionTypes: "Alle handlingstyper",
      // "Condition(s)"
      conditions: "Vilkår",
      // "Action(s)"
      actions: "Handling(er)",
      // "Define action(s)"
      actionsEditorTitle: "Definer handling(er)",
      // "Delete Action"
      deleteAction: "Slett handling",
      // "Add Action"
      addNewAction: "Legg til handling",
      // "Select action..."
      selectedActionCaption: "Velg handling som skal legges til...",
      // "The logic expression is empty or invalid. Please correct it."
      expressionInvalid: "Formelen er tom eller ugyldig. Vennligst korriger den.",
      // "Please fix issues in your action(s)."
      actionInvalid: "Vennligst korriger problemer med handlingen.",
      // [Auto-translated] "Logical rules are incomplete"
      uncompletedRule_title: "Logiske regler er ufullstendige",
      // [Auto-translated] "You have not completed some of the logical rules. If you leave the tab now, the changes will be lost. Do you still want to leave the tab without completing the changes?"
      uncompletedRule_text: "Noen av de logiske reglene har du ikke fullført. Hvis du forlater fanen nå, vil endringene gå tapt. Vil du fortsatt forlate fanen uten å fullføre endringene?",
      // [Auto-translated] "Yes"
      uncompletedRule_apply: "Ja",
      // [Auto-translated] "No, I want to complete the rules"
      uncompletedRule_cancel: "Nei, jeg vil fullføre reglene"
    }
  },
  // Host application variables
  vp: {
    // [Auto-translated] "Variable preset"
    selectorTitle: "Variabel forhåndsinnstilling",
    // [Auto-translated] "None"
    noPreset: "Ingen",
    // [Auto-translated] "View variable values"
    view: "Vis variableverdier",
    // [Auto-translated] "Variable values"
    viewTitle: "Variable verdier",
    // [Auto-translated] "Manage presets"
    edit: "Administrer forhåndsinnstillinger",
    // [Auto-translated] "Variable Presets"
    editorTitle: "Variable forhåndsinnstillinger",
    // [Auto-translated] "Preset"
    presetName: "Forhåndsinnstilt",
    // [Auto-translated] "Description"
    presetDescription: "Beskrivelse",
    // [Auto-translated] "Add preset"
    addPreset: "Legg til forhåndsinnstilling",
    // [Auto-translated] "New preset"
    newPresetName: "Ny forhåndsinnstilling",
    // [Auto-translated] "Delete preset"
    deletePreset: "Slett forhåndsinnstilling",
    // [Auto-translated] "Back"
    back: "Tilbake",
    // [Auto-translated] "A preset with this name already exists"
    presetNameIsNotUnique: "En forhåndsinnstilling med dette navnet eksisterer allerede",
    // [Auto-translated] "Enter a preset name"
    presetNameIsEmpty: "Skriv inn et forhåndsinnstilt navn",
    // [Auto-translated] "Preset"
    listNameColumn: "Forhåndsinnstilt",
    // [Auto-translated] "Description"
    listDescriptionColumn: "Beskrivelse"
  },
  // AI assistant for expressions and conditions
  aiex: {
    // [Auto-translated] "Expression Assistant"
    title: "Uttrykksassistent",
    // [Auto-translated] "Write with AI"
    actionTitle: "Skriv med AI",
    // [Auto-translated] "Describe what the expression should do"
    promptTitle: "Beskriv hva uttrykket skal gjøre",
    // [Auto-translated] "For example: show this question when the respondent is 18 or older"
    promptPlaceholder: "For eksempel: vis dette spørsmålet når respondenten er 18 år eller eldre",
    // [Auto-translated] "Describe the condition in words"
    promptLineTitle: "Beskriv tilstanden med ord",
    // [Auto-translated] "Generate"
    generate: "Generer",
    // [Auto-translated] "Refine"
    refine: "Foredle",
    // [Auto-translated] "Explain"
    explain: "Forklar",
    // [Auto-translated] "Stop"
    stop: "Stopp",
    // [Auto-translated] "Accept"
    accept: "Godta",
    // [Auto-translated] "Reject"
    reject: "Avvis",
    // [Auto-translated] "Apply fix: {0}"
    applyFix: "Påføringsretting: {0}",
    // [Auto-translated] "Current expression"
    currentExpression: "Nåværende uttrykk",
    // [Auto-translated] "Suggested expression"
    newExpression: "Foreslått uttrykk",
    // [Auto-translated] "Reads as"
    readsAs: "Lyder som",
    // [Auto-translated] "The assistant's explanation"
    explanation: "Assistentens forklaring",
    // [Auto-translated] "Check results"
    findings: "Sjekk resultatene",
    // [Auto-translated] "Error"
    severityError: "Feil",
    // [Auto-translated] "Warning"
    severityWarning: "Advarsel",
    // [Auto-translated] "Info"
    severityInfo: "Info",
    // [Auto-translated] "in \"{0}\""
    inAction: "i \"{0}\"",
    // [Auto-translated] "Describe the expression and select Generate."
    statusReady: "Beskriv uttrykket og velg Generer.",
    // [Auto-translated] "Waiting for the assistant..."
    statusLoading: "Venter på assistenten...",
    // [Auto-translated] "The request was cancelled."
    statusCancelled: "Forespørselen ble kansellert.",
    // [Auto-translated] "The assistant reported: {0}"
    statusError: "Assistenten rapporterte: {0}",
    // [Auto-translated] "The assistant did not suggest an expression."
    statusEmpty: "Assistenten foreslo ikke noe uttrykk.",
    // [Auto-translated] "Review the suggested expression."
    statusReview: "Gå gjennom det foreslåtte uttrykket.",
    // [Auto-translated] "The assistant explained the current expression."
    statusExplained: "Assistenten forklarte det nåværende uttrykket.",
    // [Auto-translated] "The suggested expression has errors and cannot be accepted."
    blockedByErrors: "Det foreslåtte uttrykket har feil og kan ikke aksepteres.",
    // [Auto-translated] "The suggested expression could not be checked for every place it is written to, so it cannot be accepted."
    notChecked: "Det foreslåtte uttrykket kunne ikke sjekkes for hvert sted det er skrevet til, så det kan ikke aksepteres.",
    // [Auto-translated] "Add an action to the rule before asking the assistant."
    noActions: "Legg til en handling i regelen før du spør assistenten.",
    // [Auto-translated] "The first suggestion had errors and was corrected automatically."
    fixedAutomatically: "Det første forslaget hadde feil og ble rettet automatisk."
  },
  // Property Editors
  pe: {
    panel: {
      // [Auto-translated] "Panel name"
      name: "Navn på panel",
      // [Auto-translated] "Panel title"
      title: "Panelets tittel",
      // [Auto-translated] "Panel description"
      description: "Beskrivelse av panelet",
      // [Auto-translated] "Make the panel visible if"
      visibleIf: "Gjør panelet synlig hvis",
      // [Auto-translated] "Make the panel required if"
      requiredIf: "Gjør panelet nødvendig hvis",
      // [Auto-translated] "Question order within the panel"
      questionOrder: "Spørsmålsrekkefølge i panelet",
      // [Auto-translated] "Move the panel to page"
      page: "Flytte panelet til side",
      // [Auto-translated] "Display the panel on a new line"
      startWithNewLine: "Vise panelet på en ny linje",
      // [Auto-translated] "Panel collapse state"
      state: "Tilstand for panelkollaps",
      // [Auto-translated] "Inline panel width"
      width: "Innebygd panelbredde",
      // [Auto-translated] "Minimum panel width"
      minWidth: "Minimum panelbredde",
      // [Auto-translated] "Maximum panel width"
      maxWidth: "Maksimal panelbredde",
      // [Auto-translated] "Number this panel"
      showNumber: "Nummerer dette panelet"
    },
    panellayoutcolumn: {
      // [Auto-translated] "Effective width, %"
      effectiveWidth: "Effektiv bredde, %",
      // [Auto-translated] "Question title width, px"
      questionTitleWidth: "Oppgavetittel bredde, px"
    },
    paneldynamic: {
      // [Auto-translated] "Panel name"
      name: "Navn på panel",
      // [Auto-translated] "Panel title"
      title: "Panelets tittel",
      // [Auto-translated] "Panel description"
      description: "Beskrivelse av panelet",
      // [Auto-translated] "Entry display mode"
      displayMode: "Inngangsvisningsmodus",
      // [Auto-translated] "Make the panel visible if"
      visibleIf: "Gjør panelet synlig hvis",
      // [Auto-translated] "Make the panel required if"
      requiredIf: "Gjør panelet nødvendig hvis",
      // [Auto-translated] "Move the panel to page"
      page: "Flytte panelet til siden",
      // [Auto-translated] "Display the panel on a new line"
      startWithNewLine: "Vise panelet på en ny linje",
      // [Auto-translated] "Panel collapse state"
      state: "Status for panelskjuling",
      // [Auto-translated] "Inline panel width"
      width: "Innebygd panelbredde",
      // [Auto-translated] "Minimum panel width"
      minWidth: "Minimum panelbredde",
      // [Auto-translated] "Maximum panel width"
      maxWidth: "Maksimal panelbredde",
      // [Auto-translated] "Confirm entry removal"
      confirmDelete: "Bekreft fjerning av oppføring",
      // [Auto-translated] "Entry description pattern"
      templateDescription: "Mønster for oppføringsbeskrivelse",
      // [Auto-translated] "Entry title pattern"
      templateTitle: "Mønster for oppføringstittel",
      // [Auto-translated] "Entry title placeholder"
      templateTitlePlaceholder: "Plassholder for påmeldingstittel",
      // [Auto-translated] "Empty panel text"
      noEntriesText: "Tom paneltekst",
      // [Auto-translated] "Tab title pattern"
      templateTabTitle: "Mønster for tabulatortittel",
      // [Auto-translated] "Tab title placeholder"
      tabTitlePlaceholder: "Plassholder for tabulatortittel",
      // [Auto-translated] "Make an individual entry visible if"
      templateVisibleIf: "Gjør en individuell oppføring synlig hvis",
      // [Auto-translated] "Number the panel"
      showNumber: "Nummerer panelet",
      // [Auto-translated] "Panel title alignment"
      titleLocation: "Justering av paneltittel",
      // [Auto-translated] "Panel description alignment"
      descriptionLocation: "Justering av panelbeskrivelse",
      // [Auto-translated] "Question title alignment"
      templateQuestionTitleLocation: "Justering av spørsmålstittel",
      // [Auto-translated] "Question title width"
      templateQuestionTitleWidth: "Bredde på oppgavetittel",
      // [Auto-translated] "Error message alignment"
      templateErrorLocation: "Justering av feilmelding",
      // [Auto-translated] "New entry location"
      newPanelPosition: "Ny inngangsplassering",
      // [Auto-translated] "Entries per page"
      pageSize: "Oppføringer per side",
      // [Auto-translated] "Allow users to sort entries"
      allowSort: "La brukere sortere oppføringer",
      // [Auto-translated] "Prevent duplicate responses in the following question"
      keyName: "Forhindre dupliserte svar i følgende spørsmål"
    },
    question: {
      // [Auto-translated] "Question name"
      name: "Spørsmål navn",
      // [Auto-translated] "Question title"
      title: "Spørsmål tittel",
      // [Auto-translated] "Question description"
      description: "Beskrivelse av spørsmål",
      // [Auto-translated] "Show the title and description"
      showTitle: "Vis tittelen og beskrivelsen",
      // [Auto-translated] "Make the question visible if"
      visibleIf: "Gjør spørsmålet synlig hvis",
      // [Auto-translated] "Make the question required if"
      requiredIf: "Gjør spørsmålet nødvendig hvis",
      // [Auto-translated] "Move the question to page"
      page: "Flytt spørsmålet til side",
      // [Auto-translated] "Question box collapse state"
      state: "Skjul tilstand for spørsmålsboks",
      // [Auto-translated] "Number this question"
      showNumber: "Nummerering av dette spørsmålet",
      // [Auto-translated] "Question title alignment"
      titleLocation: "Justering av spørsmålstittel",
      // [Auto-translated] "Question description alignment"
      descriptionLocation: "Justering av spørsmålsbeskrivelse",
      // [Auto-translated] "Error message alignment"
      errorLocation: "Justering av feilmelding",
      // [Auto-translated] "Increase the inner indent"
      indent: "Øke det indre innrykket",
      // [Auto-translated] "Inline question width"
      width: "Bredde på innebygde spørsmål",
      // [Auto-translated] "Minimum question width"
      minWidth: "Minimum spørsmålsbredde",
      // [Auto-translated] "Maximum question width"
      maxWidth: "Maksimal spørsmålsbredde",
      // [Auto-translated] "Update input field value"
      textUpdateMode: "Oppdater verdi for inndatafelt"
    },
    signaturepad: {
      // [Auto-translated] "Signature area width"
      signatureWidth: "Bredde på signaturområde",
      // [Auto-translated] "Signature area height"
      signatureHeight: "Signaturområdets høyde",
      // [Auto-translated] "Auto-scale the signature area"
      signatureAutoScaleEnabled: "Skalere signaturområdet automatisk",
      // [Auto-translated] "Show a placeholder within signature area"
      showPlaceholder: "Vise en plassholder i signaturområdet",
      // [Auto-translated] "Placeholder text"
      placeholder: "Plassholdertekst",
      // [Auto-translated] "Placeholder text in read-only or preview mode"
      placeholderReadOnly: "Plassholdertekst i skrivebeskyttet modus eller forhåndsvisningsmodus",
      // [Auto-translated] "Show the Clear button within signature area"
      allowClear: "Vis Slett-knappen i signaturområdet",
      // [Auto-translated] "Minimum stroke width"
      penMinWidth: "Minste strøkbredde",
      // [Auto-translated] "Maximum stroke width"
      penMaxWidth: "Maksimal strøkbredde",
      // [Auto-translated] "Stroke color"
      penColor: "Strekfarge"
    },
    comment: {
      // [Auto-translated] "Input field height (in lines)"
      rows: "Høyde på inndatafelt (i linjer)"
    },
    // "Question numbering"
    showQuestionNumbers: "Vis spørsmålsnummer",
    // "Question indexing type"
    questionStartIndex: "Spørsmål startindeks (1, 2 eller 'A', 'a')",
    expression: {
      // [Auto-translated] "Expression name"
      name: "Navn på uttrykk",
      // [Auto-translated] "Expression title"
      title: "Tittel på uttrykk",
      // [Auto-translated] "Expression description"
      description: "Beskrivelse av uttrykk",
      // [Auto-translated] "Expression"
      expression: "Uttrykk"
    },
    trigger: {
      // [Auto-translated] "Expression"
      expression: "Uttrykk"
    },
    calculatedvalue: {
      // [Auto-translated] "Expression"
      expression: "Uttrykk"
    },
    filter: {
      // [Auto-translated] "Question to filter"
      targetQuestion: "Spørsmål som skal filtreres",
      // [Auto-translated] "Filter fields"
      fields: "Filterfelt",
      // [Auto-translated] "Show quick filters"
      showQuickFilters: "Vis hurtigfiltre",
      // [Auto-translated] "Show search bar"
      showSearchBar: "Vis søkefelt",
      // [Auto-translated] "Fields to search"
      searchFields: "Felt å søke i",
      // [Auto-translated] "Search placeholder text"
      searchPlaceholder: "Søk i plassholdertekst",
      // [Auto-translated] "Show the All Filters button"
      showAllFiltersButton: "Vis knappen for alle filtre",
      // [Auto-translated] "Filter presets"
      presets: "Filterforhåndsinnstillinger",
      // [Auto-translated] "Default preset"
      defaultPreset: "Standard forhåndsinnstilling",
      // [Auto-translated] "Show presets"
      showPresets: "Vis forhåndsinnstillinger",
      // [Auto-translated] "Allow users to edit presets"
      allowEditPresets: "Tillat brukere å redigere forhåndsinnstillinger",
      // [Auto-translated] "Allow users to add presets"
      allowAddPresets: "Tillat brukere å legge til forhåndsinnstillinger",
      // [Auto-translated] "Allow users to delete presets"
      allowDeletePresets: "Tillat brukere å slette forhåndsinnstillinger"
    },
    filterpreset: {
      // [Auto-translated] "Preset name"
      name: "Forhåndsinnstilt navn",
      // [Auto-translated] "Preset title"
      title: "Forhåndsbestemt tittel",
      // [Auto-translated] "Filter expression"
      expression: "Filteruttrykk",
      // [Auto-translated] "Allow users to edit this preset"
      allowEdit: "Tillat brukere å redigere denne forhåndsinnstillingen",
      // [Auto-translated] "Allow users to delete this preset"
      allowDelete: "Tillat brukere å slette denne forhåndsinnstillingen"
    },
    filterfield: {
      // [Auto-translated] "Field name"
      name: "Feltnavn",
      // [Auto-translated] "Field title"
      title: "Felttittel",
      // [Auto-translated] "Available operators"
      operators: "Tilgjengelige operatører",
      // [Auto-translated] "Show in quick filters"
      showInQuickFilters: "Vis i hurtigfiltre"
    },
    sortcriterion: {
      // [Auto-translated] "Sort by"
      field: "Sorter etter",
      // [Auto-translated] "Order"
      direction: "Rekkefølge"
    },
    urlconditionitem: {
      // [Auto-translated] "Expression"
      expression: "Uttrykk"
    },
    htmlconditionitem: {
      // [Auto-translated] "Expression"
      expression: "Uttrykk"
    },
    // survey templates
    survey: {
      // [Auto-translated] "Survey title"
      title: "Tittel på undersøkelsen",
      // [Auto-translated] "Survey description"
      description: "Beskrivelse av undersøkelsen",
      // [Auto-translated] "Make the survey read-only"
      readOnly: "Gjør undersøkelsen skrivebeskyttet",
      // [Auto-translated] "Regional formats"
      regionalFormat: "Regionale formater"
    },
    page: {
      // [Auto-translated] "Page name"
      name: "Sidenavn",
      // [Auto-translated] "Page title"
      title: "Sidetittel",
      // [Auto-translated] "Page description"
      description: "Beskrivelse av siden",
      // [Auto-translated] "Make the page visible if"
      visibleIf: "Gjøre siden synlig hvis",
      // [Auto-translated] "Make the page required if"
      requiredIf: "Gjør siden obligatorisk hvis",
      // [Auto-translated] "Time limit to complete the page"
      timeLimit: "Tidsbegrensning for å fullføre siden",
      // [Auto-translated] "Question order on the page"
      questionOrder: "Spørsmålsrekkefølge på siden"
    },
    matrixdropdowncolumn: {
      // [Auto-translated] "Column name"
      name: "Navn på kolonne",
      // [Auto-translated] "Column title"
      title: "Kolonne tittel",
      // [Auto-translated] "Prevent duplicate responses"
      isUnique: "Forhindre dupliserte svar",
      // [Auto-translated] "Column width"
      width: "Kolonnebredden",
      // [Auto-translated] "Minimum column width"
      minWidth: "Minimum kolonnebredde",
      // [Auto-translated] "Input field height (in lines)"
      rows: "Høyde på inndatafelt (i linjer)",
      // [Auto-translated] "Make the column visible if"
      visibleIf: "Gjøre kolonnen synlig hvis",
      // [Auto-translated] "Make the column required if"
      requiredIf: "Gjør kolonnen obligatorisk hvis",
      // [Auto-translated] "Each option in a separate column"
      showInMultipleColumns: "Hvert alternativ i en egen kolonne",
      // [Auto-translated] "Allow sorting by this column"
      allowSort: "Tillat sortering etter denne kolonnen"
    },
    matrixcolumn: {
      // [Auto-translated] "Clear others in the same row"
      isExclusive: "Fjern andre i samme rad"
    },
    multipletextitem: {
      // [Auto-translated] "Name"
      name: "Navn",
      // [Auto-translated] "Title"
      title: "Tittel"
    },
    masksettings: {
      // [Auto-translated] "Save masked value in survey results"
      saveMaskedValue: "Lagre maskert verdi i undersøkelsesresultater"
    },
    regionalformat: {
      // [Auto-translated] "Region"
      locale: "Region",
      // [Auto-translated] "Date pattern"
      datePattern: "Datomønster",
      // [Auto-translated] "Time pattern"
      timePattern: "Tidsmønster",
      // [Auto-translated] "Decimal separator"
      decimalSeparator: "Desimalseparator",
      // [Auto-translated] "Thousands separator"
      thousandsSeparator: "Tusen-separator",
      // [Auto-translated] "Currency symbol"
      currencySymbol: "Valutasymbol",
      // [Auto-translated] "Currency pattern"
      currencyPattern: "Valutamønster"
    },
    patternmask: {
      // [Auto-translated] "Value pattern"
      pattern: "Verdimønster"
    },
    datetimemask: {
      // [Auto-translated] "Minimum value"
      min: "Minimumsverdi",
      // [Auto-translated] "Maximum value"
      max: "Maksimumsverdi"
    },
    numericmask: {
      // [Auto-translated] "Allow negative values"
      allowNegativeValues: "Tillat negative verdier",
      // [Auto-translated] "Thousands separator"
      thousandsSeparator: "Tusenskilletegn",
      // [Auto-translated] "Decimal separator"
      decimalSeparator: "Desimalskilletegn",
      // [Auto-translated] "Value precision"
      precision: "Prisgunstig presisjon",
      // [Auto-translated] "Show trailing zeros"
      showTrailingZeros: "Vis etterfølgende nuller",
      // [Auto-translated] "Minimum value"
      min: "Minimumsverdi",
      // [Auto-translated] "Maximum value"
      max: "Maksimumsverdi"
    },
    currencymask: {
      // [Auto-translated] "Currency symbol"
      currencySymbol: "Valutasymbol",
      // [Auto-translated] "Currency pattern"
      currencyPattern: "Valutamønster"
    },
    // [Auto-translated] "Clear others when selected"
    isExclusive: "Fjern andre når det er valgt",
    // [Auto-translated] "Display both text and value"
    showValue: "Vis både tekst og verdi",
    // [Auto-translated] "Require user to enter a comment"
    isCommentRequired: "Krev at brukeren skriver inn en kommentar",
    // "Display area height"
    imageHeight: "Bildehøyde",
    // "Display area width"
    imageWidth: "Bildebredde",
    // "Join identifier"
    valueName: "Verdinavn",
    // [Auto-translated] "Default display value for dynamic texts"
    defaultDisplayValue: "Standard visningsverdi for dynamiske tekster",
    // [Auto-translated] "Label alignment"
    rateDescriptionLocation: "Justering av etiketter",
    // [Auto-translated] "Cell error message alignment"
    cellErrorLocation: "Justering av cellefeilmelding",
    // [Auto-translated] "Enabled"
    enabled: "Aktivert",
    // [Auto-translated] "Disabled"
    disabled: "Ufør",
    // [Auto-translated] "Inherit"
    inherit: "Arve",
    // [Auto-translated] "Clear"
    clear: "Klar",
    // [Auto-translated] "Set"
    set: "Sett",
    // [Auto-translated] "Change"
    change: "Forandre",
    // [Auto-translated] "Close"
    close: "Lukke",
    // "Delete"
    delete: "Slett",
    // "Add New"
    addNew: "Legg til ny",
    // "Click to add an item..."
    addItem: "Klikk for å legge til...",
    // [Auto-translated] "Click to remove the item..."
    removeItem: "Klikk for å fjerne elementet...",
    // [Auto-translated] "Add {0}"
    addItemAriaLabel: "Legg til {0}",
    // [Auto-translated] "Remove {0}"
    removeItemAriaLabel: "Fjern {0}",
    // [Auto-translated] "Drag the item"
    dragItem: "Dra elementet",
    // [Auto-translated] "Expand nested choices"
    expandNestedChoices: "Utvid nestede valg",
    // [Auto-translated] "Collapse nested choices"
    collapseNestedChoices: "Kollaps-nestede valg",
    // [Auto-translated] "Expand nested choices of {0}"
    expandNestedChoicesAriaLabel: "Utvid nestede valg av {0}",
    // [Auto-translated] "Collapse nested choices of {0}"
    collapseNestedChoicesAriaLabel: "Kollaps-nestede valg av {0}",
    // [Auto-translated] "Show description"
    showDescription: "Seriens beskrivelse",
    // [Auto-translated] "Hide description"
    hideDescription: "Skjul beskrivelse",
    // "Edit"
    edit: "Rediger",
    // [Auto-translated] "Done"
    doneEditing: "Gjort",
    // [Auto-translated] "Value is empty"
    emptyValue: "Verdien er tom",
    // "Manual Entry"
    fastEntry: "Rask innfylling",
    // [Auto-translated] "Value '{0}' is not unique"
    fastEntryNonUniqueError: "Verdien «{0}» er ikke unik",
    // [Auto-translated] "Please limit the number of items from {0} to {1}"
    fastEntryChoicesCountError: "Begrens antall varer fra {0} til {1}",
    // [Auto-translated] "Please enter at least {0} items"
    fastEntryChoicesMinCountError: "Vennligst skriv inn minst {0} elementer",
    // [Auto-translated] "Enter the list of choice options and their IDs in the following format:\n\nid|option\n\nA choice option ID is not visible to respondents and can be used in conditional rules."
    fastEntryPlaceholder: "Skriv inn listen over valgalternativer og ID-ene deres i følgende format:\n\nid|alternativ\n\nEn valgalternativ-ID er ikke synlig for respondenter og kan brukes i betingede regler.",
    // "Please select the action"
    conditionActionEmpty: "Velg handlingen",
    // "Select a question..."
    conditionSelectQuestion: "Velg spørsmål...",
    // "Select a page..."
    conditionSelectPage: "Velg side...",
    // "Select a panel..."
    conditionSelectPanel: "Velg panel...",
    // "Press ctrl+space to get expression completion hint"
    aceEditorHelp: "Trykk ctrl+mellomrom for å få hint til å fullføre formler",
    // [Auto-translated] "Preview answers before submitting"
    showPreviewBeforeComplete: "Forhåndsvis svar før innsending",
    // [Auto-translated] "Enabled by a condition"
    overridingPropertyPrefix: "Aktivert av en betingelse",
    // [Auto-translated] "Reset"
    resetToDefaultCaption: "Nullstille",
    // "Please enter a value"
    propertyIsEmpty: "Vennligst fyll inn en verdi",
    // [Auto-translated] "Please enter a unique value"
    propertyIsNoUnique: "Angi en unik verdi",
    // "Please enter a unique name"
    propertyNameIsNotUnique: "Vennligst fyll inn et unikt navn",
    // "Do not use reserved words: \"item\", \"choice\", \"panel\", \"row\"."
    propertyNameIsIncorrect: "Ikke bruk reserverte ord: \"element\", \"valg\", \"panel\", \"rad\".",
    // "You don't have any items yet"
    listIsEmpty: "Legg til nytt element",
    // [Auto-translated] "No choices"
    "listIsEmpty@choices": "Ingen valg",
    // [Auto-translated] "No custom rating values"
    "listIsEmpty@rateValues": "Ingen egendefinerte vurderingsverdier",
    // [Auto-translated] "No custom labels"
    "listIsEmpty@customLabels": "Ingen egendefinerte etiketter",
    // [Auto-translated] "No areas"
    "listIsEmpty@areas": "Ingen områder",
    // [Auto-translated] "No columns"
    "listIsEmpty@columns": "Ingen søyler",
    // [Auto-translated] "No layout columns"
    "listIsEmpty@gridLayoutColumns": "Ingen layoutkolonner",
    // [Auto-translated] "No rows"
    "listIsEmpty@rows": "Ingen rader",
    // [Auto-translated] "No validation rules"
    "listIsEmpty@validators": "Ingen valideringsregler",
    // [Auto-translated] "No custom variables"
    "listIsEmpty@calculatedValues": "Ingen egendefinerte variabler",
    // [Auto-translated] "No triggers"
    "listIsEmpty@triggers": "Ingen triggere",
    // [Auto-translated] "No conditional markup"
    "listIsEmpty@completedHtmlOnCondition": "Ingen betinget markering",
    // [Auto-translated] "No links"
    "listIsEmpty@navigateToUrlOnCondition": "Ingen lenker",
    // [Auto-translated] "No pages"
    "listIsEmpty@pages": "Ingen sider",
    // [Auto-translated] "No sort levels"
    "listIsEmpty@sortCriteria": "Ingen sorteringsnivåer",
    // [Auto-translated] "No presets"
    "listIsEmpty@filterPresets": "Ingen forhåndsinnstillinger",
    // [Auto-translated] "No fields"
    "listIsEmpty@filterFields": "Ingen felt",
    // [Auto-translated] "Add choice"
    "addNew@choices": "Legg til valg",
    // [Auto-translated] "Add rating value"
    "addNew@rateValues": "Legg til vurderingsverdi",
    // [Auto-translated] "Add label"
    "addNew@customLabels": "Legg til etikett",
    // [Auto-translated] "Add area"
    "addNew@areas": "Legg til areal",
    // [Auto-translated] "Add column"
    "addNew@columns": "Legg til kolonne",
    // [Auto-translated] "Add row"
    "addNew@rows": "Legg til rad",
    // [Auto-translated] "Add rule"
    "addNew@validators": "Legg til regel",
    // [Auto-translated] "Add variable"
    "addNew@calculatedValues": "Legg til variabel",
    // [Auto-translated] "Add trigger"
    "addNew@triggers": "Legg til utløser",
    // [Auto-translated] "Add markup"
    "addNew@completedHtmlOnCondition": "Legg til pålegg",
    // [Auto-translated] "Add link"
    "addNew@navigateToUrlOnCondition": "Legg til lenke",
    // [Auto-translated] "Add page"
    "addNew@pages": "Legg til side",
    // [Auto-translated] "Add sort level"
    "addNew@sortCriteria": "Legg til sorteringsnivå",
    // [Auto-translated] "Add preset"
    "addNew@filterPresets": "Legg til forhåndsinnstilling",
    // [Auto-translated] "Add field"
    "addNew@filterFields": "Legg til felt",
    // "Value"
    value: "Verdi",
    // "Text"
    text: "Tekst",
    // "Image or video file URL"
    imageLink: "Bildelenke",
    // [Auto-translated] "URL"
    url: "URL",
    // "Path to data"
    path: "Sti",
    choicesbyurl: {
      // [Auto-translated] "Web service URL"
      url: "URL-adresse til webtjeneste",
      // [Auto-translated] "Get value to store from the following property"
      valueName: "Få verdi å lagre fra følgende egenskap"
    },
    // "Get value to display from the following property"
    titleName: "Tittelnavn",
    // [Auto-translated] "Get file URLs from the following property"
    imageLinkName: "Hent fil-URL-adresser fra følgende område",
    // [Auto-translated] "Accept empty response"
    allowEmptyResponse: "Godta tomt svar",
    // "Survey Title"
    surveyTitlePlaceholder: "Skriv skjematittel her",
    // "Page {num}"
    pageTitlePlaceholder: "Skriv sidetittel her",
    // [Auto-translated] "Panel Title"
    panelTitlePlaceholder: "Paneltittel",
    // [Auto-translated] "Start Page"
    startPageTitlePlaceholder: "Startside",
    // "Description"
    descriptionPlaceholder: "Skriv beskrivelse",
    // "Description"
    surveyDescriptionPlaceholder: "Skriv skjema-beskrivelse",
    // "Description"
    pageDescriptionPlaceholder: "Skriv side-beskrivelse",
    // [Auto-translated] "Wrap choices"
    textWrapEnabled: "Valg for innpakning",
    // "Enable the \"Other\" option"
    showOtherItem: "Har annet element",
    // "Rename the \"Other\" option"
    otherText: "Annet element-tekst",
    // "Enable the \"None\" option"
    showNoneItem: "Har velg ingen",
    // [Auto-translated] "Enable the \"Refuse to Answer\" option"
    showRefuseItem: "Aktiver alternativet \"Nekt å svare\"",
    // [Auto-translated] "Enable the \"Don't Know\" option"
    showDontKnowItem: "Aktiver alternativet \"Vet ikke\"",
    // "Rename the \"None\" option"
    noneText: "Velg ingen-tekst",
    // "Enable the \"Select All\" option"
    showSelectAllItem: "Har velg alt-element",
    // "Rename the \"Select All\" option"
    selectAllText: "Velg alt elememt-tekst",
    // "Minimum value for auto-generated items"
    choicesMin: "Minsteverdi for auto-genererte elementer",
    // "Maximum value for auto-generated items"
    choicesMax: "Maksverdi for auto-genererte elementer",
    // "Step value for auto-generated items"
    choicesStep: "Forskjellene mellom auto-genererte elementer",
    // "Name"
    name: "Navn",
    // "Title"
    title: "Tittel",
    // "Cell input type"
    cellType: "Celletype",
    // "Column count"
    colCount: "Antall kolonner",
    // "Choice order"
    choicesOrder: "Velg rekkefølge på valg",
    // [Auto-translated] "Allow custom choices"
    allowCustomChoices: "Tillat egendefinerte valg",
    // [Auto-translated] "\"Create Custom Choice\" command text"
    createCustomChoiceText: "\"Create Custom Choice\" kommandotekst",
    // "Visible"
    visible: "Er synlig?",
    // "Required"
    isRequired: "Er nødvendig?",
    // [Auto-translated] "Require a positive answer"
    requireTrue: "Krever et positivt svar",
    // [Auto-translated] "Mark as required"
    markRequired: "Merk etter behov",
    // [Auto-translated] "Remove the required mark"
    removeRequiredMark: "Fjern ønsket merke",
    // "Require an answer in each row"
    eachRowRequired: "Nødvendig svar for alle rader",
    // [Auto-translated] "Prevent duplicate responses in rows"
    eachRowUnique: "Forhindre dupliserte svar i rader",
    // "Error message for required questions"
    requiredErrorText: "Nødvendig feilmelding",
    // [Auto-translated] "Error message when Yes is required"
    requireTrueErrorText: "Feilmelding når Ja kreves",
    // "Display the question on a new line"
    startWithNewLine: "Må starte med ny linje?",
    // "Rows"
    rows: "Antall rader",
    // "Columns"
    cols: "Antall kolonner",
    // "Placeholder text within input field"
    placeholder: "Hjelpetekst",
    // "Show preview area"
    showPreview: "Er forhåndsvisning av bilde vist?",
    // "Store file content in JSON result as text"
    storeDataAsText: "Lagre filinnhold i JSON-resultat som tekst",
    // "Maximum file size (in bytes)"
    maxSize: "Maksimum filstørrelse i bytes",
    // [Auto-translated] "Maximum number of files"
    maxFiles: "Maksimalt antall filer",
    // "Row count"
    rowCount: "Antall rader",
    // [Auto-translated] "Rows per page"
    pageSize: "Rader per side",
    // [Auto-translated] "Allow users to sort rows"
    allowSort: "La brukere sortere rader",
    // [Auto-translated] "Maximum sort levels"
    maxSortLevel: "Maksimale sorteringsnivåer",
    // [Auto-translated] "Default sort order"
    sortCriteria: "Standard sorteringsrekkefølge",
    // [Auto-translated] "Show sort bar"
    showSortBar: "Sorteringslinje for visning",
    // "Columns layout"
    columnLayout: "Antall kolonner",
    // "\"Add Row\" button alignment"
    addRowButtonLocation: "Legg til rad knapp-plassering",
    // [Auto-translated] "Transpose rows to columns"
    transposeData: "Transponere rader til kolonner",
    // "\"Add Row\" button text"
    addRowText: "Legg til rad knapp-tekst",
    // "\"Remove Row\" button text"
    removeRowText: "Fjern rad knapp-tekst",
    // [Auto-translated] "Input field title pattern"
    singleInputTitleTemplate: "Tittelmønster for inndatafelt",
    // "Minimum rating value"
    rateMin: "Minimum sats",
    // "Maximum rating value"
    rateMax: "Maksimum sats",
    // "Step value"
    rateStep: "Sats steg",
    // "Minimum value label"
    minRateDescription: "Beskrivelse minimumsvudering",
    // "Maximum value label"
    maxRateDescription: "Beskrivelse maksimumsvurdering",
    // "Input type"
    inputType: "Inndata-type",
    // "Default Answer"
    defaultValue: "Standardverdi",
    // "Default texts"
    cellsDefaultRow: "Standard celletekster",
    // "Maximum character limit"
    maxLength: "Maksimum lengde",
    // [Auto-translated] "and"
    and: "og",
    // [Auto-translated] "or"
    or: "eller",
    // "Remove"
    remove: "Fjern",
    // "Add Condition"
    addCondition: "Legg til",
    // [Auto-translated] "Select a question to start configuring conditions."
    emptyLogicPopupMessage: "Velg et spørsmål for å begynne å konfigurere betingelsene.",
    // [Auto-translated] "If"
    if: "Hvis",
    // [Auto-translated] "then"
    then: "da",
    // [Auto-translated] "Target question"
    setToName: "Målspørsmål",
    // [Auto-translated] "Question to copy answer from"
    fromName: "Spørsmål å kopiere svar fra",
    // [Auto-translated] "Question to skip to"
    gotoName: "Spørsmål å hoppe til",
    // [Auto-translated] "Rule is incorrect"
    ruleIsNotSet: "Regelen er feil",
    // [Auto-translated] "Add to the survey results"
    includeIntoResult: "Legg til i undersøkelsesresultatene",
    // [Auto-translated] "Calculate only on survey completion"
    calculateOnComplete: "Beregn kun ut fra gjennomført undersøkelse",
    // "Make the title and description visible"
    showTitle: "Vis/skjul tittel",
    // "Select a survey language"
    locale: "Standard språk",
    // "Select device type"
    simulator: "Velg enhet",
    // "Switch to landscape orientation"
    landscapeOrientation: "Liggende",
    // [Auto-translated] "Switch to portrait orientation"
    portraitOrientation: "Bytte til stående papirretning",
    // "Clear hidden question values"
    clearInvisibleValues: "Fjern usynlige verdier",
    // "Limit to one response"
    cookieName: "Informasjonskapsel navn (for å hindre bruk av skjema to ganger lokalt)",
    // "Auto-save survey progress on page change"
    partialSendEnabled: "Send skjema resultat ved neste side",
    // "Save the \"Other\" option value as a separate property"
    storeOthersAsComment: "Lagre 'andre' verdier i et separat felt",
    // "Show page titles"
    showPageTitles: "Vis sidetittel",
    // "Show page numbers"
    showPageNumbers: "Vis sidenummer",
    // "\"Previous Page\" button text"
    pagePrevText: "Forrige side knapp tekst",
    // "\"Next Page\" button text"
    pageNextText: "Neste side knapp tekst",
    // "\"Complete Survey\" button text"
    completeText: "Fullfør knapp tekst",
    // "\"Review Answers\" button text"
    previewText: "Forhåndsvisning knapp tekst",
    // [Auto-translated] "Show the preview page in navigation"
    showPreviewInNavigation: "Vis forhåndsvisningssiden i navigasjonen",
    // [Auto-translated] "Preview page title in navigation"
    previewNavigationTitle: "Forhåndsvis sidetittel i navigasjon",
    // "\"Edit Answer\" button text"
    editText: "Rediger knapp tekst",
    // "\"Start Survey\" button text"
    startSurveyText: "Start knapp tekst",
    // "Show navigation buttons"
    showNavigationButtons: "Vis navigasjonsknapper (standard navigering)",
    // [Auto-translated] "Navigation buttons alignment"
    navigationButtonsLocation: "Justering av navigasjonsknapper",
    // "Show the \"Previous Page\" button"
    showPrevButton: "Vis forrige knapp (bruker kan gå til forrige side)",
    // "First page is a start page"
    firstPageIsStartPage: "Den første siden i skjema er startside.",
    // "Show the \"Thank You\" page"
    showCompletePage: "Vis ferdigsiden på slutten (completedHtml)",
    // "Auto-advance to the next page"
    autoAdvanceEnabled: "Når en har svart alle spørsmål, gå til neste side automatisk",
    // [Auto-translated] "Complete the survey automatically"
    autoAdvanceAllowComplete: "Fullfør undersøkelsen automatisk",
    // "Show the progress bar"
    showProgressBar: "Vis fremdriftslinje",
    // [Auto-translated] "Progress bar alignment"
    progressBarLocation: "Justering av fremdriftslinje",
    // "Question title alignment"
    questionTitleLocation: "Spørsmål tittel plassering",
    // "Question title width"
    questionTitleWidth: "Bredde på spørsmålstittel",
    // "Required symbol(s)"
    requiredMark: "Svar nødvendig symbol(er)",
    // "Question title template, default is: '{no}. {require} {title}'"
    questionTitleTemplate: "Spørsmål tittel mal, standard er: '{no}. {require} {title}'",
    // "Error message alignment"
    questionErrorLocation: "Spørsmål feil plassering",
    // "Focus first question on a new page"
    autoFocusFirstQuestion: "Sett fokus på første spørsmål når en endrer side",
    // [Auto-translated] "Enable choice shortcuts"
    choiceShortcutsEnabled: "Aktiver snarveier til valg",
    // [Auto-translated] "Show formatting toolbar"
    toolbarVisibility: "Vis formateringsverktøylinjen",
    // [Auto-translated] "Show keyboard hints"
    showKeyboardHints: "Show-tastaturtips",
    // "Question order"
    questionOrder: "Rekkefølge på elementer på siden",
    // "Time limit to complete the survey"
    timeLimit: "Maks tid for å gjøre ferdig skjema",
    // "Time limit to complete one page"
    timeLimitPerPage: "Maks tid til å gjøre ferdig en side i skjema",
    // [Auto-translated] "Use a timer"
    showTimer: "Bruk en tidtaker",
    // "Timer alignment"
    timerLocation: "Vis tidtaking",
    // "Timer mode"
    timerInfoMode: "Vis tidtaking-modus",
    // "Enable entry addition"
    allowAddPanel: "Tillat å legge til panel",
    // "Enable entry removal"
    allowRemovePanel: "Tillat å fjerne panel",
    // "\"Add Entry\" button text"
    addPanelText: "Legg til panel tekst",
    // "\"Remove Entry\" button text"
    removePanelText: "Fjern panel tekst",
    // "Show all elements on one page"
    isSinglePage: "Vis alle elementer på en side",
    // "HTML markup"
    html: "HTML",
    // [Auto-translated] "Answer"
    setValue: "Svare",
    // [Auto-translated] "Storage format"
    dataFormat: "Lagringsformat",
    // [Auto-translated] "Enable row addition"
    allowAddRows: "Aktivere radtillegg",
    // [Auto-translated] "Enable row removal"
    allowRemoveRows: "Aktiver fjerning av rader",
    // [Auto-translated] "Enable row reordering"
    allowRowReorder: "Aktivere omorganisering av rader",
    // [Auto-translated] "Does not apply if you specify the exact display area width or height."
    responsiveImageSizeHelp: "Gjelder ikke hvis du angir nøyaktig bredde eller høyde på visningsområdet.",
    // [Auto-translated] "Minimum display area width"
    minImageWidth: "Minste bredde på visningsområdet",
    // [Auto-translated] "Maximum display area width"
    maxImageWidth: "Maksimal bredde på visningsområdet",
    // [Auto-translated] "Minimum display area height"
    minImageHeight: "Minimum høyde på visningsområdet",
    // [Auto-translated] "Maximum display area height"
    maxImageHeight: "Maksimal visningsområdehøyde",
    // "Minimum value"
    minValue: "Minimumsverdi",
    // "Maximum value"
    maxValue: "Maksimal verdi",
    // [Auto-translated] "Case insensitive"
    caseInsensitive: "Skiller ikke mellom store og små bokstaver",
    // "Minimum length (in characters)"
    minLength: "Minimum lengde",
    // "Allow digits"
    allowDigits: "Tillat tall",
    // [Auto-translated] "Minimum count"
    minCount: "Minimumsantall",
    // [Auto-translated] "Maximum count"
    maxCount: "Maksimalt antall",
    // [Auto-translated] "Regular expression"
    regex: "Regulært uttrykk",
    surveyvalidator: {
      // [Auto-translated] "Notification message for invalid input"
      text: "Varslingsmelding for ugyldig input",
      // [Auto-translated] "Valid when"
      expression: "Gyldig når",
      // [Auto-translated] "Notification type"
      notificationType: "Type varsling",
      // [Auto-translated] "Maximum length (in characters)"
      maxLength: "Maksimal lengde (i tegn)"
    },
    // "Total row header"
    totalText: "Total tekst",
    // "Aggregation method"
    totalType: "Total type",
    // "Total value expression"
    totalExpression: "Total formel",
    // "Total value display format"
    totalDisplayStyle: "Total visningsstil",
    // "Currency"
    totalCurrency: "Total valuta",
    // "Formatted string"
    totalFormat: "Total format",
    // [Auto-translated] "Survey logo"
    logo: "Logo for undersøkelse",
    // [Auto-translated] "Survey layout"
    questionsOnPageMode: "Oppsett av undersøkelse",
    // [Auto-translated] "Restrict answer length"
    maxTextLength: "Begrens svarlengden",
    // [Auto-translated] "Restrict comment length"
    maxCommentLength: "Begrens kommentarlengden",
    // [Auto-translated] "Comment area height (in lines)"
    commentAreaRows: "Høyde i kommentarområdet (i linjer)",
    // [Auto-translated] "Auto-expand text areas"
    autoGrowComment: "Utvid tekstområder automatisk",
    // [Auto-translated] "Allow users to resize text areas"
    allowResizeComment: "Tillat brukere å endre størrelse på tekstområder",
    // "Update input field values"
    textUpdateMode: "Oppdatere tekstspørsmålsverdi",
    // [Auto-translated] "Input mask type"
    maskType: "Type inndatamaske",
    // [Auto-translated] "Set focus on the first invalid answer"
    autoFocusFirstError: "Sette fokus på det første ugyldige svaret",
    // [Auto-translated] "Run validation"
    checkErrorsMode: "Kjør validering",
    // [Auto-translated] "Validate empty fields on lost focus"
    validateVisitedEmptyFields: "Validere tomme felt ved tapt fokus",
    // [Auto-translated] "Redirect to an external link after submission"
    navigateToUrl: "Omdiriger til en ekstern lenke etter innsending",
    // [Auto-translated] "Dynamic external link"
    navigateToUrlOnCondition: "Dynamisk ekstern lenke",
    // [Auto-translated] "Markup to show if the user already filled out this survey"
    completedBeforeHtml: "Markering for å vise om brukeren allerede har fylt ut denne undersøkelsen",
    // [Auto-translated] "\"Thank You\" page markup"
    completedHtml: "«Takk»-sidemarkering",
    // [Auto-translated] "Dynamic \"Thank You\" page markup"
    completedHtmlOnCondition: "Dynamisk «Takk»-sidemarkering",
    // [Auto-translated] "Markup to show while survey model is loading"
    loadingHtml: "Markering som skal vises mens evalueringsmodellen lastes inn",
    // [Auto-translated] "Comment area text"
    commentText: "Tekst i kommentarfeltet",
    // [Auto-translated] "Autocomplete type"
    autocomplete: "Autofullfør type",
    // "Label for \"True\""
    labelTrue: "Etiketten «True»",
    // "Label for \"False\""
    labelFalse: "\"False\" etikett",
    // "Show the Clear button"
    allowClear: "Vis Fjern-knappen",
    // [Auto-translated] "Search mode"
    searchMode: "Søkemodus",
    // [Auto-translated] "Display format"
    displayStyle: "Visningsformat",
    // [Auto-translated] "Formatted string"
    format: "Formatert streng",
    // [Auto-translated] "Maximum fractional digits"
    maximumFractionDigits: "Maksimalt antall brøksifre",
    // [Auto-translated] "Minimum fractional digits"
    minimumFractionDigits: "Minimum brøksifre",
    // [Auto-translated] "Display grouping separators"
    useGrouping: "Skilletegn for skjermgruppering",
    // [Auto-translated] "Enable multiple file upload"
    allowMultiple: "Aktiver opplasting av flere filer",
    // [Auto-translated] "Preview uploaded images"
    allowImagesPreview: "Forhåndsvis opplastede bilder",
    // [Auto-translated] "Accepted file categories"
    acceptedCategories: "Aksepterte filkategorier",
    // [Auto-translated] "Additional file extensions"
    acceptedTypes: "Ytterligere filendelser",
    // [Auto-translated] "Wait for upload to complete"
    waitForUpload: "Vent til opplastingen er fullført",
    // [Auto-translated] "Row details alignment"
    detailPanelMode: "Justering av raddetaljer",
    // [Auto-translated] "Minimum number of rows"
    minRowCount: "Minimum antall rader",
    // [Auto-translated] "Maximum number of rows"
    maxRowCount: "Maksimalt antall rader",
    // [Auto-translated] "Row count expression"
    rowCountExpression: "Radantallsuttrykk",
    // "Confirm row removal"
    confirmDelete: "Bekreft radsletting",
    // [Auto-translated] "Confirmation message"
    confirmDeleteText: "Bekreftelsesmelding",
    // [Auto-translated] "Initial number of entries"
    panelCount: "Opprinnelig antall oppføringer",
    // [Auto-translated] "Minimum number of entries"
    minPanelCount: "Minimum antall påmeldinger",
    // [Auto-translated] "Maximum number of entries"
    maxPanelCount: "Maksimalt antall påmeldinger",
    // [Auto-translated] "Entry count expression"
    panelCountExpression: "Uttrykk for antall oppføringer",
    // [Auto-translated] "Initial entry state"
    panelsState: "Opprinnelig oppføringstilstand",
    // [Auto-translated] "\"Previous Entry\" button text"
    prevPanelText: "\"Forrige oppføring\"-knapptekst",
    // [Auto-translated] "\"Next Entry\" button text"
    nextPanelText: "Knappeteksten \"Neste oppføring\"",
    // [Auto-translated] "\"Remove Entry\" button alignment"
    removePanelButtonLocation: "\"Fjern oppføring\"-knappjustering",
    // [Auto-translated] "Hide the question if it has no rows"
    hideIfRowsEmpty: "Skjul spørsmålet hvis det ikke har noen rader",
    // [Auto-translated] "Hide columns if there are no rows"
    hideColumnsIfEmpty: "Skjule kolonner hvis det ikke er noen rader",
    // [Auto-translated] "Custom rating values"
    rateValues: "Egendefinerte vurderingsverdier",
    // [Auto-translated] "Rating count"
    rateCount: "Antall vurderinger",
    // [Auto-translated] "Rating configuration"
    autoGenerate: "Konfigurasjon av vurdering",
    slider: {
      // [Auto-translated] "Min value"
      min: "Min verdi",
      // [Auto-translated] "Max value"
      max: "Maks verdi",
      // [Auto-translated] "Step value"
      step: "Trinn verdi",
      // [Auto-translated] "Show scale labels"
      showLabels: "Vis skalaetiketter",
      // [Auto-translated] "Show tooltips"
      tooltipVisibility: "Vis verktøytips",
      // [Auto-translated] "Allow thumb crossing"
      allowSwap: "Tillat tommelkryssing",
      // [Auto-translated] "Number of auto-generated labels"
      labelCount: "Antall automatisk genererte etiketter",
      // [Auto-translated] "Min value expression"
      minValueExpression: "Uttrykk for minste verdi",
      // [Auto-translated] "Max value expression"
      maxValueExpression: "Uttrykk for maksverdi",
      // [Auto-translated] "Scale labels configuration"
      autoGenerate: "Konfigurasjon av skaleringsetiketter",
      // [Auto-translated] "Slider type"
      sliderType: "Type glidebryter",
      // [Auto-translated] "Min range length"
      minRangeLength: "Min rekkevidde lengde",
      // [Auto-translated] "Max range length"
      maxRangeLength: "Maks rekkevidde lengde",
      // [Auto-translated] "Custom labels"
      customLabels: "Tilpassede etiketter",
      // [Auto-translated] "Label format"
      labelFormat: "Etikett format",
      // [Auto-translated] "Tooltip format"
      tooltipFormat: "Format for verktøytips"
    },
    imagemap: {
      // [Auto-translated] "Image URL"
      imageLink: "Bilde-URL",
      // [Auto-translated] "Areas"
      areas: "Områder",
      // [Auto-translated] "Allow multiple selections"
      multiSelect: "Tillat flere valg",
      // [Auto-translated] "Value property name"
      valuePropertyName: "Verdieiendomsnavn",
      // [Auto-translated] "Shape"
      shape: "Form",
      // [Auto-translated] "Idle fill color"
      idleFillColor: "Idle fill-farge",
      // [Auto-translated] "Idle stroke color"
      idleStrokeColor: "Idle stroke-farge",
      // [Auto-translated] "Idle stroke width"
      idleStrokeWidth: "Bredde på tomgangsslag",
      // [Auto-translated] "Hover fill color"
      hoverFillColor: "Hover fill-farge",
      // [Auto-translated] "Hover stroke color"
      hoverStrokeColor: "Farge på svevestreken",
      // [Auto-translated] "Hover stroke width"
      hoverStrokeWidth: "Hoverstrekbredde",
      // [Auto-translated] "Selected fill color"
      selectedFillColor: "Valgt fyllfarge",
      // [Auto-translated] "Selected stroke color"
      selectedStrokeColor: "Valgt penselfarge",
      // [Auto-translated] "Selected stroke width"
      selectedStrokeWidth: "Valgt strekbredde",
      // [Auto-translated] "Maximum selected areas"
      maxSelectedAreas: "Maksimalt utvalgte områder",
      // [Auto-translated] "Minimum selected areas"
      minSelectedAreas: "Minimum utvalgte områder"
    },
    imagemaparea: {
      // [Auto-translated] "Value"
      value: "Verdi",
      // [Auto-translated] "Shape"
      shape: "Form",
      // [Auto-translated] "Coordinates"
      coords: "Koordinater",
      // [Auto-translated] "Idle fill color"
      idleFillColor: "Idle fill-farge",
      // [Auto-translated] "Idle stroke color"
      idleStrokeColor: "Idle stroke-farge",
      // [Auto-translated] "Idle stroke width"
      idleStrokeWidth: "Bredde på tomgangsslag",
      // [Auto-translated] "Hover fill color"
      hoverFillColor: "Hover fill-farge",
      // [Auto-translated] "Hover stroke color"
      hoverStrokeColor: "Farge på svevestreken",
      // [Auto-translated] "Hover stroke width"
      hoverStrokeWidth: "Hoverstrekbredde",
      // [Auto-translated] "Selected fill color"
      selectedFillColor: "Valgt fyllfarge",
      // [Auto-translated] "Selected stroke color"
      selectedStrokeColor: "Valgt penselfarge",
      // [Auto-translated] "Selected stroke width"
      selectedStrokeWidth: "Valgt strekbredde"
    },
    file: {
      // [Auto-translated] "Image height"
      imageHeight: "Høyde på bildet",
      // [Auto-translated] "Image width"
      imageWidth: "Bildets bredde",
      // [Auto-translated] "Confirm file deletion"
      confirmDelete: "Bekreft sletting av filer"
    },
    // [Auto-translated] "Hide the question if it has no choices"
    hideIfChoicesEmpty: "Skjul spørsmålet hvis det ikke har noen valg",
    // "Minimum width"
    minWidth: "Minimumsbredde (i CSS-godkjente verdier)",
    // "Maximum width"
    maxWidth: "Maksimal bredde (i CSS-godkjente verdier)",
    // "Width"
    width: "Bredde (i CSS-godkjente verdier)",
    // [Auto-translated] "Show column headers"
    showHeader: "Vise kolonneoverskrifter",
    // [Auto-translated] "Show horizontal scrollbar"
    horizontalScroll: "Vis vannrett rullefelt",
    // [Auto-translated] "Minimum column width"
    columnMinWidth: "Minste kolonnebredde",
    // [Auto-translated] "Row header width"
    rowTitleWidth: "Bredde på radoverskrift",
    // "Value to store when \"True\" is selected"
    valueTrue: "\"True\"-verdi",
    // "Value to store when \"False\" is selected"
    valueFalse: "\"False\" verdi",
    // "\"Value is below minimum\" error message"
    minErrorText: "Feilmeldingen «Verdien er under minimum»",
    // "\"Value exceeds maximum\" error message"
    maxErrorText: "Feilmeldingen \"Verdien overskrider maksimum\"",
    // [Auto-translated] "\"Value does not match step size\" error message"
    stepErrorText: "\"Verdi stemmer ikke med steglengde\" feilmelding",
    // "\"Empty comment\" error message"
    otherErrorText: "Feilmeldingen «Tom kommentar»",
    // "Error message for duplicate responses"
    keyDuplicationError: "Feilmeldingen \"Ikke-unik nøkkelverdi\"",
    // [Auto-translated] "Minimum choices to select"
    minSelectedChoices: "Minimumsvalg å velge",
    // [Auto-translated] "Maximum choices to select"
    maxSelectedChoices: "Maksimalt antall valg å velge",
    // [Auto-translated] "Logo width"
    logoWidth: "Logo bredde",
    // [Auto-translated] "Logo height"
    logoHeight: "Logo høyde",
    // "Read-only"
    readOnly: "Skrivebeskyttet",
    // [Auto-translated] "Read-only mode"
    readOnlyMode: "Skrivebeskyttet modus",
    // [Auto-translated] "Disable the read-only mode if"
    enableIf: "Deaktiver skrivebeskyttet modus hvis",
    // "\"No rows\" message"
    noRowsText: "Meldingen «Ingen rader»",
    // [Auto-translated] "Separate special choices"
    separateSpecialChoices: "Separate spesialvalg",
    // [Auto-translated] "Copy choices from the following question"
    choicesFromQuestion: "Kopier valg fra følgende spørsmål",
    // [Auto-translated] "Which choice options to copy"
    choicesFromQuestionMode: "Hvilke valgalternativer som skal kopieres",
    // [Auto-translated] "Use values from the following matrix column or panel question as choice IDs"
    choiceValuesFromQuestion: "Bruk verdier fra følgende matrisekolonne eller panelspørsmål som valg-ID-er",
    // [Auto-translated] "Use values from the following matrix column or panel question as choice texts"
    choiceTextsFromQuestion: "Bruk verdier fra følgende matrisekolonne eller paneloppgave som valgtekster",
    // [Auto-translated] "Display page titles in the progress bar"
    progressBarShowPageTitles: "Vise sidetitler i fremdriftslinjen",
    // [Auto-translated] "Display navigation text in the progress bar"
    progressBarShowNavigationText: "Vis navigasjonstekst i fremdriftslinjen",
    // [Auto-translated] "Navigation text alignment"
    progressBarNavigationTextLocation: "Navigasjonstekstjustering",
    // [Auto-translated] "Display page numbers in the progress bar"
    progressBarShowPageNumbers: "Vise sidetall i fremdriftslinjen",
    // [Auto-translated] "Add a comment box"
    showCommentArea: "Legg til en kommentarboks",
    // [Auto-translated] "Placeholder text for the comment box"
    commentPlaceholder: "Plassholdertekst for kommentarfeltet",
    // [Auto-translated] "Show the labels as extreme values"
    displayRateDescriptionsAsExtremeItems: "Vise etikettene som ekstreme verdier",
    // [Auto-translated] "Row order"
    rowOrder: "Rekkefølge på rad",
    // [Auto-translated] "Nested column count"
    columnColCount: "Nestet kolonneantall",
    // [Auto-translated] "Correct Answer"
    correctAnswer: "Riktig svar",
    // [Auto-translated] "Default Values"
    defaultPanelValue: "Standardverdier",
    // [Auto-translated] "Cell Texts"
    cells: "Cell Tekster",
    // [Auto-translated] "Select a file or paste a file link..."
    fileInputPlaceholder: "Velg en fil eller lim inn en filkobling ...",
    // "Prevent duplicate responses in the following column"
    keyName: "Nøkkelkolonne",
    itemvalue: {
      // [Auto-translated] "Make the option visible if"
      visibleIf: "Gjøre alternativet synlig hvis",
      // [Auto-translated] "Make the option selectable if"
      enableIf: "Gjør alternativet valgbart hvis"
    },
    "itemvalue@rows": {
      // [Auto-translated] "Make the row visible if"
      visibleIf: "Gjøre raden synlig hvis",
      // [Auto-translated] "Make the row editable if"
      enableIf: "Gjøre raden redigerbar hvis"
    },
    imageitemvalue: {
      // "Alt text"
      text: "Alternativ tekst"
    },
    // "Logo alignment"
    logoPosition: "Logo-posisjon",
    // [Auto-translated] "Preview mode"
    previewMode: "Forhåndsvisning-modus",
    // [Auto-translated] "Enable grid layout"
    gridLayoutEnabled: "Aktivere rutenettoppsett",
    // [Auto-translated] "Grid columns"
    gridLayoutColumns: "Kolonner i rutenettet",
    // [Auto-translated] "Mask settings"
    maskSettings: "Innstillinger for maske",
    // [Auto-translated] "Row details error message alignment"
    detailErrorLocation: "Justering av feilmeldinger for raddetaljer",
    // Creator tabs
    tabs: {
      // "General"
      general: "Generelt",
      // "HTML Editor"
      html: "HTML-editor",
      // "Columns"
      columns: "Kolonner",
      // "Rows"
      rows: "Rader",
      // [Auto-translated] "Entries"
      entries: "Påmeldinger",
      // "Choice Options"
      choices: "Valg",
      // "Items"
      items: "Elementer",
      // "Visible If"
      visibleIf: "Synlig hvis",
      // "Editable If"
      enableIf: "Tilgjengelig hvis",
      // "Required If"
      requiredIf: "Nødvendig hvis",
      // "Rating Values"
      rateValues: "Rangering verdier",
      // [Auto-translated] "Slider Settings"
      sliderSettings: "Innstillinger for glidebryter",
      // [Auto-translated] "Filter Settings"
      filterSettings: "Filterinnstillinger",
      // [Auto-translated] "Filter Presets"
      filterPresets: "Filterforhåndsinnstillinger",
      // "Choices from a Web Service"
      choicesByUrl: "Valg fra web",
      // "Numbering"
      numbering: "Nummerering",
      // "Validators"
      validators: "Valideringer",
      // "Navigation"
      navigation: "Navigering",
      // "Question Settings"
      question: "Spørsmål",
      // "Pages"
      pages: "Sider",
      // [Auto-translated] "Regional Formats"
      regionalFormat: "Regionale formater",
      // "Quiz Mode"
      timer: "Tidtaker/Quiz",
      // "Calculated Values"
      calculatedValues: "Beregnede verdier",
      // "Triggers"
      triggers: "Triggere",
      // "Title template"
      templateTitle: "Mal-tittel",
      // "Totals"
      totals: "Totaler",
      // "Conditions"
      logic: "Logikk",
      // [Auto-translated] "Input Mask Settings"
      mask: "Innstillinger for inndatamaske",
      layout: {
        // [Auto-translated] "Panel Layout"
        panel: "Paneloppsett",
        // [Auto-translated] "Layout"
        question: "Oppsett",
        // [Auto-translated] "Layout"
        base: "Oppsett"
      },
      // [Auto-translated] "Data"
      data: "Data",
      // "Validation"
      validation: "Validering",
      // "Individual Cell Texts"
      cells: "Celler",
      // "\"Thank You\" Page"
      showOnCompleted: "Vis når ferdig",
      // "Logo in the Survey Header"
      logo: "Logo i skjematittel",
      // [Auto-translated] "Expression"
      expression: "Uttrykk",
      // [Auto-translated] "Question Settings"
      questionSettings: "Spørsmål Innstillinger",
      // "Header"
      header: "Topptekst",
      // "Background"
      background: "Bakgrunn",
      // "Appearance"
      appearance: "Utseende",
      // [Auto-translated] "Accent colors"
      accentColors: "Aksentfarger",
      // [Auto-translated] "Surface background"
      surfaceBackground: "Overflate bakgrunn",
      // [Auto-translated] "Scaling"
      scaling: "Skalering",
      // "Others"
      others: "Andre"
    },
    // "Items"
    items: "[ Elementer: {0} ]",
    // [Auto-translated] "Make choices visible if"
    choicesVisibleIf: "Gjør valgene synlige hvis",
    // [Auto-translated] "Make choices selectable if"
    choicesEnableIf: "Gjør valgene valgbare hvis",
    // [Auto-translated] "Increase the inner indent"
    innerIndent: "Øke det indre innrykket",
    // [Auto-translated] "Use answers from the last entry as default"
    copyDefaultValueFromLastEntry: "Bruk svar fra siste oppføring som standard",
    // [Auto-translated] "Type expression here..."
    emptyExpressionPlaceHolder: "Skriv inn uttrykk her...",
    // [Auto-translated] "Clear hidden question values"
    clearIfInvisible: "Fjern skjulte spørsmålsverdier",
    // [Auto-translated] "Store values in the following property"
    valuePropertyName: "Lagre verdier i følgende egenskap",
    // [Auto-translated] "Enable search-as-you-type"
    searchEnabled: "Aktivere søk mens du skriver",
    // [Auto-translated] "Hide selected items"
    hideSelectedItems: "Skjule merkede elementer",
    // [Auto-translated] "Collapse the dropdown upon selection"
    closeOnSelect: "Skjul rullegardinlisten ved valg",
    // [Auto-translated] "Vertical alignment within cells"
    verticalAlign: "Vertikal justering i celler",
    // [Auto-translated] "Alternate row colors"
    alternateRows: "Alternative radfarger",
    // [Auto-translated] "Make columns visible if"
    columnsVisibleIf: "Gjøre kolonner synlige hvis",
    // [Auto-translated] "Make rows visible if"
    rowsVisibleIf: "Gjør rader synlige hvis",
    // [Auto-translated] "Placeholder text for the comment box"
    otherPlaceholder: "Plassholdertekst for kommentarfeltet",
    // [Auto-translated] "Placeholder text for Local file"
    filePlaceholder: "Plassholdertekst for lokal fil",
    // [Auto-translated] "Placeholder text for Camera"
    photoPlaceholder: "Plassholdertekst for kamera",
    // [Auto-translated] "Placeholder text for Local file or Camera"
    fileOrPhotoPlaceholder: "Plassholdertekst for lokal fil eller kamera",
    // [Auto-translated] "Rating icon"
    rateType: "Vurdering-ikon",
    // [Auto-translated] "Ex.: https://api.example.com/books"
    url_placeholder: "Eks.: https://api.example.com/books",
    // [Auto-translated] "Ex.: categories.fiction"
    path_placeholder: "Eks.: kategorier.fiksjon",
    // [Auto-translated] "Ex.: a)"
    questionStartIndex_placeholder: "Eks.: a)",
    // [Auto-translated] "Ex.: 6in"
    width_placeholder: "Eks.: 6in",
    // [Auto-translated] "Ex.: 600px"
    minWidth_placeholder: "Eksempel: 600 piksler",
    // [Auto-translated] "Ex.: 50%"
    maxWidth_placeholder: "Eks.: 50%",
    // [Auto-translated] "auto"
    imageHeight_placeholder: "Auto",
    // [Auto-translated] "auto"
    imageWidth_placeholder: "Auto",
    // [Auto-translated] "Ex.: 100px"
    itemTitleWidth_placeholder: "Eks.: 100px",
    theme: {
      // [Auto-translated] "Theme"
      themeName: "Tema",
      // [Auto-translated] "Question appearance"
      isPanelless: "Spørsmål utseende",
      // [Auto-translated] "Background and corner radius"
      editorPanel: "Bakgrunn og hjørneradius",
      // [Auto-translated] "Background and corner radius"
      questionPanel: "Bakgrunn og hjørneradius",
      // [Auto-translated] "Accent color"
      primaryColor: "Uthevingsfarge",
      // [Auto-translated] "Panel and question box opacity"
      panelBackgroundTransparency: "Panel- og spørsmålsboks ugjennomsiktighet",
      // [Auto-translated] "Input element opacity"
      questionBackgroundTransparency: "Opasitet for inngangselement",
      // [Auto-translated] "Survey font size"
      fontSize: "Skriftstørrelse for undersøkelse",
      // [Auto-translated] "Survey scale factor"
      scale: "Skalafaktor for undersøkelse",
      // [Auto-translated] "Corner radius"
      cornerRadius: "Hjørne radius",
      // [Auto-translated] "Advanced mode"
      advancedMode: "Avansert modus",
      // [Auto-translated] "Title font"
      pageTitle: "Tittel skrift",
      // [Auto-translated] "Description font"
      pageDescription: "Beskrivelse skrift",
      // [Auto-translated] "Title font"
      questionTitle: "Tittel skrift",
      // [Auto-translated] "Description font"
      questionDescription: "Beskrivelse skrift",
      // [Auto-translated] "Font"
      inputContent: "Font",
      // [Auto-translated] "Opacity"
      backgroundOpacity: "Ugjennomsiktighet", // Auto-generated string
      // [Auto-translated] "Survey font family"
      "--sjs2-typography-font-family-text": "Oppmålingsfontfamilie",
      // [Auto-translated] "Background color"
      "--sjs2-color-utility-surface-survey": "Bakgrunnsfarge",
      // [Auto-translated] "Accent background colors"
      "--sjs2-color-project-brand-600": "Aksentbakgrunnsfarger",
      // [Auto-translated] "Accent foreground colors"
      "--sjs2-color-fg-brand-on-primary": "Aksentfarger i forgrunnen",
      // [Auto-translated] "Error message colors"
      "--sjs2-color-bg-alert-primary": "Feilmeldingsfarger",
      // [Auto-translated] "Shadow effects"
      "--sjs2-border-effect-surface-default": "Skyggeeffekter",
      // [Auto-translated] "Shadow effects"
      "--sjs2-border-effect-component-formbox-default": "Skyggeeffekter",
      // [Auto-translated] "Colors"
      "--sjs2-color-component-input-default-line": "Farger"
    },
    "header@header": {
      // [Auto-translated] "View"
      headerView: "Utsikt",
      // [Auto-translated] "Logo alignment"
      logoPosition: "Justering av logo",
      // [Auto-translated] "Survey title font"
      surveyTitle: "Skrift for undersøkelsestittel",
      // [Auto-translated] "Survey description font"
      surveyDescription: "Skrift for undersøkelsesbeskrivelse",
      // [Auto-translated] "Survey title font"
      headerTitle: "Skrift for undersøkelsestittel",
      // [Auto-translated] "Survey description font"
      headerDescription: "Skrift for undersøkelsesbeskrivelse",
      // [Auto-translated] "Content area width"
      inheritWidthFrom: "Bredde på innholdsområdet",
      // [Auto-translated] "Text width"
      textAreaWidth: "Tekstbredde",
      // [Auto-translated] "Background color"
      backgroundColorSwitch: "Bakgrunnsfarge",
      // [Auto-translated] "Background image"
      backgroundImage: "Bakgrunnsbilde",
      // [Auto-translated] "Opacity"
      backgroundImageOpacity: "Ugjennomsiktighet",
      // [Auto-translated] "Overlap"
      overlapEnabled: "Overlappe",
      // [Auto-translated] "Logo alignment"
      logoPositionX: "Justering av logo",
      // [Auto-translated] "Survey title alignment"
      titlePositionX: "Justering av evalueringstittel",
      // [Auto-translated] "Survey description alignment"
      descriptionPositionX: "Justering av undersøkelsesbeskrivelse"
    }
  },
  // Property values
  pv: {
    // [Auto-translated] "true"
    "true": "sann",
    // [Auto-translated] "false"
    "false": "falsk",
    // [Auto-translated] "Local file"
    file: "Lokal fil",
    // [Auto-translated] "Camera"
    camera: "Kamera",
    // [Auto-translated] "Local file or Camera"
    "file-camera": "Lokal fil eller kamera",
    // "Inherit"
    inherit: "inherit",
    // "Inherit"
    default: "default",
    // "Initial"
    initial: "initial",
    // "Random"
    random: "random",
    // "Collapsed"
    collapsed: "collapsed",
    // "Expanded"
    expanded: "expanded",
    // "None"
    none: "none",
    // "Ascending"
    asc: "ascending",
    // "Descending"
    desc: "descending",
    // [Auto-translated] "Selected"
    selected: "Utvalgt",
    // [Auto-translated] "Unselected"
    unselected: "Umerkede",
    // [Auto-translated] "decimal"
    decimal: "desimal",
    // [Auto-translated] "currency"
    currency: "valuta",
    // [Auto-translated] "percent"
    percent: "prosent",
    // "First panel is expanded"
    firstExpanded: "firstExpanded",
    // "Hide question numbers"
    off: "off",
    // "List"
    list: "list",
    // [Auto-translated] "Carousel"
    carousel: "Karusell",
    // [Auto-translated] "Tabs"
    tab: "Kategoriene",
    // "Horizontal"
    horizontal: "horizontal",
    // "Vertical"
    vertical: "vertical",
    // "Top"
    top: "top",
    // "Bottom"
    bottom: "bottom",
    // "Top and bottom"
    topBottom: "top and bottom",
    // "Left"
    left: "left",
    // [Auto-translated] "Right"
    right: "Høyre",
    // [Auto-translated] "Center"
    center: "Sentrum",
    // [Auto-translated] "Left and right"
    leftRight: "Venstre og høyre",
    // [Auto-translated] "Middle"
    middle: "Midt",
    // [Auto-translated] "color"
    color: "farge",
    // [Auto-translated] "date"
    date: "daddel",
    // [Auto-translated] "datetime"
    datetime: "datetime",
    // [Auto-translated] "datetime-local"
    "datetime-local": "datetime-lokal",
    // [Auto-translated] "email"
    email: "E-post",
    // [Auto-translated] "month"
    month: "måned",
    // [Auto-translated] "number"
    number: "nummer",
    // [Auto-translated] "password"
    password: "passord",
    // [Auto-translated] "range"
    range: "rekkevidde",
    // [Auto-translated] "tel"
    tel: "Tel",
    // [Auto-translated] "text"
    text: "Tekst",
    // [Auto-translated] "time"
    time: "Tid",
    // [Auto-translated] "url"
    url: "URL",
    // [Auto-translated] "week"
    week: "uke",
    // "Hidden"
    hidden: "hidden",
    // [Auto-translated] "Contain"
    contain: "Inneholde",
    // [Auto-translated] "Cover"
    cover: "Lokk",
    // [Auto-translated] "Fill"
    fill: "Fylle",
    // [Auto-translated] "Next"
    next: "Neste",
    // [Auto-translated] "Last"
    last: "Siste",
    // "Upon survey completion"
    onComplete: "onComplete",
    // "When question gets hidden"
    onHidden: "onHidden",
    // [Auto-translated] "When question or its panel/page gets hidden"
    onHiddenContainer: "Når spørsmålet eller panelet/siden blir skjult",
    clearInvisibleValues: {
      // [Auto-translated] "Never"
      none: "Aldri"
    },
    clearIfInvisible: {
      // [Auto-translated] "Never"
      none: "Aldri"
    },
    readOnlyMode: {
      // [Auto-translated] "Read-only"
      readonly: "Skrivebeskyttet",
      // [Auto-translated] "View"
      view: "Utsikt"
    },
    // [Auto-translated] "Radio buttons"
    radio: "Radioknapper",
    inputType: {
      // [Auto-translated] "Color"
      color: "Farge",
      // [Auto-translated] "Date"
      date: "Daddel",
      // [Auto-translated] "Date and Time"
      "datetime-local": "Dato og klokkeslett",
      // [Auto-translated] "Email"
      email: "E-post",
      // [Auto-translated] "Month"
      month: "Måned",
      // [Auto-translated] "Number"
      number: "Nummer",
      // [Auto-translated] "Password"
      password: "Passord",
      // [Auto-translated] "Range"
      range: "Rekkevidde",
      // [Auto-translated] "Phone Number"
      tel: "Telefonnummer",
      // [Auto-translated] "Text"
      text: "Tekst",
      // [Auto-translated] "Time"
      time: "Tid",
      // [Auto-translated] "URL"
      url: "URL",
      // [Auto-translated] "Week"
      week: "Uke"
    },
    sliderType: {
      // [Auto-translated] "Single-Value"
      single: "Enkelt verdi",
      // [Auto-translated] "Range"
      range: "Rekkevidde"
    },
    tooltipVisibility: {
      // [Auto-translated] "Auto"
      auto: "Auto",
      // [Auto-translated] "Always"
      always: "Alltid",
      // [Auto-translated] "Never"
      never: "Aldri"
    },
    notificationType: {
      // [Auto-translated] "Error"
      error: "Feil",
      // [Auto-translated] "Warning"
      warning: "Advarsel",
      // [Auto-translated] "Informational"
      info: "Informativ"
    },
    cameraFacingMode: {
      // [Auto-translated] "Front"
      user: "Front",
      // [Auto-translated] "Rear"
      environment: "Bak"
    },
    acceptedCategories: {
      // [Auto-translated] "Images"
      image: "Bilder",
      // [Auto-translated] "Videos"
      video: "Videoer",
      // [Auto-translated] "Audio"
      audio: "Lyd",
      // [Auto-translated] "Documents"
      document: "Dokumenter",
      // [Auto-translated] "Archives"
      archive: "Arkiver",
      // [Auto-translated] "Custom"
      custom: "Skikk"
    },
    autocomplete: {
      // [Auto-translated] "Full Name"
      name: "Fullt navn",
      // [Auto-translated] "Prefix"
      "honorific-prefix": "Prefiks",
      // [Auto-translated] "First Name"
      "given-name": "Fornavn",
      // [Auto-translated] "Middle Name"
      "additional-name": "Mellomnavn",
      // [Auto-translated] "Last Name"
      "family-name": "Etternavn",
      // [Auto-translated] "Suffix"
      "honorific-suffix": "Endelse",
      // [Auto-translated] "Nickname"
      nickname: "Kallenavn",
      // [Auto-translated] "Job Title"
      "organization-title": "Stillingstittel",
      // [Auto-translated] "User Name"
      username: "Brukernavn",
      // [Auto-translated] "New Password"
      "new-password": "Nytt passord",
      // [Auto-translated] "Current Password"
      "current-password": "Nåværende passord",
      // [Auto-translated] "Organization Name"
      organization: "Organisasjonens navn",
      // [Auto-translated] "Full Street Address"
      "street-address": "Full gateadresse",
      // [Auto-translated] "Address Line 1"
      "address-line1": "Adresselinje 1",
      // [Auto-translated] "Address Line 2"
      "address-line2": "Adresselinje 2",
      // [Auto-translated] "Address Line 3"
      "address-line3": "Adresselinje 3",
      // [Auto-translated] "Level 4 Address"
      "address-level4": "Adresse på nivå 4",
      // [Auto-translated] "Level 3 Address"
      "address-level3": "Nivå 3-adresse",
      // [Auto-translated] "Level 2 Address"
      "address-level2": "Nivå 2-adresse",
      // [Auto-translated] "Level 1 Address"
      "address-level1": "Adresse på nivå 1",
      // [Auto-translated] "Country Code"
      country: "Landkode",
      // [Auto-translated] "Country Name"
      "country-name": "Navn på land",
      // [Auto-translated] "Postal Code"
      "postal-code": "Postnummer",
      // [Auto-translated] "Cardholder Name"
      "cc-name": "Kortinnehaverens navn",
      // [Auto-translated] "Cardholder First Name"
      "cc-given-name": "Kortinnehaverens fornavn",
      // [Auto-translated] "Cardholder Middle Name"
      "cc-additional-name": "Kortinnehaverens mellomnavn",
      // [Auto-translated] "Cardholder Last Name"
      "cc-family-name": "Kortinnehaverens etternavn",
      // [Auto-translated] "Credit Card Number"
      "cc-number": "Kredittkortnummer",
      // [Auto-translated] "Expiration Date"
      "cc-exp": "Utløpsdato",
      // [Auto-translated] "Expiration Month"
      "cc-exp-month": "Utløpsmåned",
      // [Auto-translated] "Expiration Year"
      "cc-exp-year": "Utløpsår",
      // [Auto-translated] "Card Security Code"
      "cc-csc": "Sikkerhetskode for kort",
      // [Auto-translated] "Credit Card Type"
      "cc-type": "Type kredittkort",
      // [Auto-translated] "Transaction Currency"
      "transaction-currency": "Transaksjonens valuta",
      // [Auto-translated] "Transaction Amount"
      "transaction-amount": "Transaksjonsbeløp",
      // [Auto-translated] "Preferred Language"
      language: "Foretrukket språk",
      // [Auto-translated] "Birthday"
      bday: "Fødselsdag",
      // [Auto-translated] "Birthday Day"
      "bday-day": "Bursdag",
      // [Auto-translated] "Birthday Month"
      "bday-month": "Bursdag måned",
      // [Auto-translated] "Birthday Year"
      "bday-year": "Bursdag år",
      // [Auto-translated] "Gender"
      sex: "Kjønn",
      // [Auto-translated] "Website URL"
      url: "URL-adresse til nettsted",
      // [Auto-translated] "Profile Photo"
      photo: "Profilbilde",
      // [Auto-translated] "Telephone Number"
      tel: "Telefonnummer",
      // [Auto-translated] "Country Code for Phone"
      "tel-country-code": "Landskode for telefon",
      // [Auto-translated] "National Telephone Number"
      "tel-national": "Nasjonalt telefonnummer",
      // [Auto-translated] "Area Code"
      "tel-area-code": "Retningsnummer",
      // [Auto-translated] "Local Phone Number"
      "tel-local": "Lokalt telefonnummer",
      // [Auto-translated] "Local Phone Prefix"
      "tel-local-prefix": "Lokalt telefonprefiks",
      // [Auto-translated] "Local Phone Suffix"
      "tel-local-suffix": "Lokalt telefonsuffiks",
      // [Auto-translated] "Phone Extension"
      "tel-extension": "Utvidelse av telefon",
      // [Auto-translated] "Email Address"
      email: "E-postadresse",
      // [Auto-translated] "Instant Messaging Protocol"
      impp: "Protokoll for direktemeldinger"
    },
    maskType: {
      // [Auto-translated] "None"
      none: "Ingen",
      // [Auto-translated] "Pattern"
      pattern: "Mønster",
      // [Auto-translated] "Numeric"
      numeric: "Numerisk",
      // [Auto-translated] "Date and Time"
      datetime: "Dato og klokkeslett",
      // [Auto-translated] "Currency"
      currency: "Valuta"
    },
    inputTextAlignment: {
      // [Auto-translated] "Auto"
      auto: "Auto",
      // [Auto-translated] "Left"
      left: "Venstre",
      // [Auto-translated] "Right"
      right: "Høyre"
    },
    // "All"
    all: "all",
    // "Page"
    page: "page",
    // "Survey"
    survey: "survey",
    // "When switching to the next page"
    onNextPage: "onNextPage",
    // "After an answer is changed"
    onValueChanged: "onValueChanged",
    questionsOnPageMode: {
      // [Auto-translated] "Original structure"
      standard: "Opprinnelig struktur",
      // [Auto-translated] "Show all questions on one page"
      singlePage: "Vis alle spørsmål på én side",
      // [Auto-translated] "Show single question per page"
      questionPerPage: "Vis ett spørsmål per side",
      // [Auto-translated] "Show single input field per page"
      inputPerPage: "Vis enkelt inndatafelt per side"
    },
    // [Auto-translated] "Show all questions"
    allQuestions: "Vis alle spørsmål",
    // [Auto-translated] "Show answered questions only"
    answeredQuestions: "Vis kun besvarte spørsmål",
    // [Auto-translated] "Completed pages"
    pages: "Fullførte sider",
    // [Auto-translated] "Answered questions"
    questions: "Besvarte spørsmål",
    // [Auto-translated] "Answered required questions"
    requiredQuestions: "Besvarte nødvendige spørsmål",
    // [Auto-translated] "Valid answers"
    correctQuestions: "Gyldige svar",
    // [Auto-translated] "Completed pages (button UI)"
    buttons: "Fullførte sider (brukergrensesnitt for knapp)",
    // [Auto-translated] "Under the input field"
    underInput: "Under inntastingsfeltet",
    // [Auto-translated] "Under the question title"
    underTitle: "Under spørsmålstittelen",
    // [Auto-translated] "On lost focus"
    onBlur: "På mistet fokus",
    // [Auto-translated] "While typing"
    onTyping: "Mens du skriver",
    // [Auto-translated] "Under the row"
    underRow: "Under raden",
    // [Auto-translated] "Under the row, display one section only"
    underRowSingle: "Under raden viser du bare én inndeling",
    // [Auto-translated] "Auto"
    auto: "Auto",
    // [Auto-translated] "Always"
    always: "Alltid",
    timerInfoMode: {
      // "Both"
      combined: "Begge"
    },
    addRowButtonLocation: {
      // [Auto-translated] "Based on matrix layout"
      default: "Basert på matriseoppsett"
    },
    panelsState: {
      // [Auto-translated] "Locked"
      default: "Låst",
      // [Auto-translated] "Collapse all"
      collapsed: "Skjul alle",
      // [Auto-translated] "Expand all"
      expanded: "Utvid alle",
      // [Auto-translated] "First expanded"
      firstExpanded: "Først utvidet"
    },
    widthMode: {
      // [Auto-translated] "Static"
      static: "Statisk",
      // [Auto-translated] "Responsive"
      responsive: "Lydhør"
    },
    contentMode: {
      // [Auto-translated] "Image"
      image: "Bilde",
      // [Auto-translated] "Video"
      video: "Video",
      // [Auto-translated] "YouTube"
      youtube: "YouTube"
    },
    displayMode: {
      // [Auto-translated] "Buttons"
      buttons: "Knapper",
      // [Auto-translated] "Dropdown"
      dropdown: "Rullegardinmeny",
      // [Auto-translated] "Segmented toggle"
      segmented: "Segmentert bryter",
      // [Auto-translated] "Radio buttons"
      radio: "Radioknapper",
      // [Auto-translated] "Checkbox"
      checkbox: "Avkrysningsboks",
      // [Auto-translated] "Switch"
      switch: "Bytte",
      // [Auto-translated] "Custom"
      custom: "Skikk"
    },
    rateColorMode: {
      // [Auto-translated] "Default"
      default: "Standard",
      // [Auto-translated] "Scale"
      scale: "Skala"
    },
    scaleColorMode: {
      // [Auto-translated] "Monochrome"
      monochrome: "Monokrom",
      // [Auto-translated] "Colored"
      colored: "Farget"
    },
    autoGenerate: {
      // [Auto-translated] "Auto-generate"
      "true": "Generer automatisk",
      // [Auto-translated] "Manual"
      "false": "Håndbok"
    },
    rateType: {
      // [Auto-translated] "Labels"
      labels: "Etiketter",
      // [Auto-translated] "Stars"
      stars: "Stjerner",
      // [Auto-translated] "Smileys"
      smileys: "Smilefjes"
    },
    state: {
      // [Auto-translated] "Locked"
      default: "Låst"
    },
    showQuestionNumbers: {
      // [Auto-translated] "Auto-numbering"
      default: "Automatisk nummerering",
      // [Auto-translated] "Auto-numbering"
      on: "Automatisk nummerering",
      // [Auto-translated] "Reset on each page"
      onPage: "Tilbakestill på hver side",
      // [Auto-translated] "Reset on each panel"
      onpanel: "Tilbakestill på hvert panel",
      // [Auto-translated] "Recursive numbering"
      recursive: "Rekursiv nummerering",
      // [Auto-translated] "No numbering"
      off: "Ingen nummerering"
    },
    descriptionLocation: {
      // [Auto-translated] "Under the question title"
      underTitle: "Under spørsmålstittelen",
      // [Auto-translated] "Under the input field"
      underInput: "Under inntastingsfeltet"
    },
    selectToRankAreasLayout: {
      // [Auto-translated] "Next to choices"
      horizontal: "Ved siden av valg",
      // [Auto-translated] "Above choices"
      vertical: "Ovennevnte valg"
    },
    displayStyle: {
      // [Auto-translated] "Decimal"
      decimal: "Desimal",
      // [Auto-translated] "Currency"
      currency: "Valuta",
      // [Auto-translated] "Percentage"
      percent: "Prosent",
      // [Auto-translated] "Date"
      date: "Daddel"
    },
    totalDisplayStyle: {
      // [Auto-translated] "Decimal"
      decimal: "Desimal",
      // [Auto-translated] "Currency"
      currency: "Valuta",
      // [Auto-translated] "Percentage"
      percent: "Prosent",
      // [Auto-translated] "Date"
      date: "Daddel"
    },
    rowOrder: {
      // [Auto-translated] "Original"
      initial: "Original"
    },
    questionOrder: {
      // [Auto-translated] "Original"
      initial: "Original"
    },
    progressBarLocation: {
      // [Auto-translated] "Top"
      top: "Topp",
      // [Auto-translated] "Bottom"
      bottom: "Bunn",
      // [Auto-translated] "Top and bottom"
      topbottom: "Topp og bunn",
      // [Auto-translated] "Above the header"
      aboveheader: "Over overskriften",
      // [Auto-translated] "Below the header"
      belowheader: "Under overskriften",
      // [Auto-translated] "Hidden"
      off: "Skjult"
    },
    progressBarNavigationTextLocation: {
      // [Auto-translated] "Inline"
      inline: "Inline"
    },
    // [Auto-translated] "Sum"
    sum: "Sum",
    // [Auto-translated] "Count"
    count: "Greve",
    // [Auto-translated] "Min"
    min: "Min",
    // [Auto-translated] "Max"
    max: "Maks",
    // [Auto-translated] "Avg"
    avg: "Avg",
    searchMode: {
      // [Auto-translated] "Contains"
      contains: "Inneholder",
      // [Auto-translated] "Starts with"
      startsWith: "Starter med"
    },
    backgroundImageFit: {
      // [Auto-translated] "Auto"
      auto: "Auto",
      // [Auto-translated] "Cover"
      cover: "Lokk",
      // [Auto-translated] "Contain"
      contain: "Inneholde",
      // [Auto-translated] "Stretch"
      fill: "Strekning",
      // [Auto-translated] "Tile"
      tile: "Flis"
    },
    backgroundImageAttachment: {
      // [Auto-translated] "Fixed"
      fixed: "Fast",
      // [Auto-translated] "Scroll"
      scroll: "Bla"
    },
    headerView: {
      // [Auto-translated] "Basic"
      basic: "Grunnleggende",
      // [Auto-translated] "Advanced"
      advanced: "Avansert"
    },
    inheritWidthFrom: {
      // [Auto-translated] "Same as survey"
      survey: "Samme som undersøkelse",
      // [Auto-translated] "Same as container"
      container: "Samme som container"
    },
    backgroundColorSwitch: {
      // [Auto-translated] "None"
      none: "Ingen",
      // [Auto-translated] "Accent color"
      accentColor: "Uthevingsfarge",
      // [Auto-translated] "Custom"
      custom: "Skikk"
    },
    colorPalette: {
      // [Auto-translated] "Light"
      light: "Lys",
      // [Auto-translated] "Dark"
      dark: "Mørk"
    },
    isPanelless: {
      // [Auto-translated] "Default"
      "false": "Standard",
      // [Auto-translated] "Without Panels"
      "true": "Uten paneler"
    },
    progressBarInheritWidthFrom: {
      // [Auto-translated] "Same as survey"
      survey: "Samme som undersøkelse",
      // [Auto-translated] "Same as container"
      container: "Samme som container"
    },
    toolbarVisibility: {
      // [Auto-translated] "Always"
      always: "Alltid",
      // [Auto-translated] "When the editor has focus"
      onFocus: "Når redaktøren har fokus",
      // [Auto-translated] "When text is selected"
      onTextSelection: "Når tekst er valgt",
      // [Auto-translated] "Never (keyboard shortcuts only)"
      never: "Aldri (kun hurtigtaster)"
    },
    showKeyboardHints: {
      // [Auto-translated] "Inherit"
      auto: "Arv",
      // [Auto-translated] "Hide"
      "false": "Gjem deg",
      // [Auto-translated] "Show"
      "true": "Show"
    }
  },
  // Regions of the "Regional Formats" category. Unlike survey languages, a region can be
  regionLocales: {
    // [Auto-translated] "Arabic"
    ar: "Arabisk",
    // [Auto-translated] "Bulgarian"
    bg: "Bulgarsk",
    // [Auto-translated] "Catalan"
    ca: "Katalansk",
    // [Auto-translated] "Czech"
    cs: "Tsjekkisk",
    // [Auto-translated] "Welsh"
    cy: "Walisisk",
    // [Auto-translated] "Danish"
    da: "Dansk",
    // [Auto-translated] "German"
    de: "Tysk",
    // [Auto-translated] "Greek"
    el: "Gresk",
    // [Auto-translated] "English"
    en: "Engelsk",
    // [Auto-translated] "English (Australia)"
    "en-AU": "Engelsk (Australia)",
    // [Auto-translated] "English (Canada)"
    "en-CA": "Engelsk (Canada)",
    // [Auto-translated] "English (United Kingdom)"
    "en-GB": "Engelsk (Storbritannia)",
    // [Auto-translated] "English (Ireland)"
    "en-IE": "Engelsk (Irland)",
    // [Auto-translated] "English (India)"
    "en-IN": "Engelsk (India)",
    // [Auto-translated] "English (New Zealand)"
    "en-NZ": "Engelsk (New Zealand)",
    // [Auto-translated] "English (South Africa)"
    "en-ZA": "Engelsk (Sør-Afrika)",
    // [Auto-translated] "Spanish"
    es: "Spansk",
    // [Auto-translated] "Estonian"
    et: "Estisk",
    // [Auto-translated] "Basque"
    eu: "Baskisk",
    // [Auto-translated] "Persian"
    fa: "Persisk",
    // [Auto-translated] "Finnish"
    fi: "Finsk",
    // [Auto-translated] "Filipino"
    fil: "Filippiner",
    // [Auto-translated] "French"
    fr: "Fransk",
    // [Auto-translated] "French (Canada)"
    "fr-CA": "Fransk (Canada)",
    // [Auto-translated] "French (Switzerland)"
    "fr-CH": "Fransk (Sveits)",
    // [Auto-translated] "Hebrew"
    he: "Hebraisk",
    // [Auto-translated] "Hindi"
    hi: "Hindi",
    // [Auto-translated] "Croatian"
    hr: "Kroatisk",
    // [Auto-translated] "Haitian Creole"
    ht: "Haitisk kreolsk",
    // [Auto-translated] "Hungarian"
    hu: "Ungarsk",
    // [Auto-translated] "Indonesian"
    id: "Indonesisk",
    // [Auto-translated] "Icelandic"
    is: "Islandsk",
    // [Auto-translated] "Italian"
    it: "Italiensk",
    // [Auto-translated] "Japanese"
    ja: "Japansk",
    // [Auto-translated] "Georgian"
    ka: "Georgisk",
    // [Auto-translated] "Kazakh"
    kk: "Kasakhisk",
    // [Auto-translated] "Korean"
    ko: "Koreansk",
    // [Auto-translated] "Lithuanian"
    lt: "Litauisk",
    // [Auto-translated] "Latvian"
    lv: "Latisk",
    // [Auto-translated] "Macedonian"
    mk: "Makedonsk",
    // [Auto-translated] "Burmese"
    mm: "Burmesisk",
    // [Auto-translated] "Malay"
    ms: "Malayisk",
    // [Auto-translated] "Dutch"
    nl: "Nederlandsk",
    // [Auto-translated] "Dutch (Belgium)"
    "nl-BE": "Nederlandsk (Belgia)",
    // [Auto-translated] "Norwegian"
    no: "Norsk",
    // [Auto-translated] "Polish"
    pl: "Polsk",
    // [Auto-translated] "Portuguese"
    pt: "Portugisisk",
    // [Auto-translated] "Portuguese (Brazil)"
    "pt-BR": "Portugisisk (Brasil)",
    // [Auto-translated] "Romanian"
    ro: "Rumensk",
    // [Auto-translated] "Russian"
    ru: "Russisk",
    // [Auto-translated] "Slovak"
    sk: "Slovakisk",
    // [Auto-translated] "Slovenian"
    sl: "Slovensk",
    // [Auto-translated] "Serbian"
    sr: "Serbisk",
    // [Auto-translated] "Swedish"
    sv: "Svensk",
    // [Auto-translated] "Swahili"
    sw: "Swahili",
    // [Auto-translated] "Telugu"
    tel: "Telugu",
    // [Auto-translated] "Tajik"
    tg: "Tadsjikist",
    // [Auto-translated] "Thai"
    th: "Thai",
    // [Auto-translated] "Turkish"
    tr: "Tyrkisk",
    // [Auto-translated] "Ukrainian"
    uk: "Ukrainsk",
    // [Auto-translated] "Urdu"
    ur: "Urdu",
    // [Auto-translated] "Vietnamese"
    vi: "Vietnamesere",
    // [Auto-translated] "Chinese"
    zh: "Kinesisk",
    // [Auto-translated] "Chinese (Simplified)"
    "zh-CN": "Kinesisk (forenklet)",
    // [Auto-translated] "Chinese (Traditional)"
    "zh-TW": "Kinesisk (tradisjonell)"
  },
  // Operators
  op: {
    // "Empty"
    empty: "er tom",
    // "Not empty"
    notempty: "er ikke tom",
    // "Equals"
    equal: "er lik",
    // "Does not equal"
    notequal: "er ikke lik",
    // "Contains"
    contains: "inneholder",
    // "Does not contain"
    notcontains: "inneholder ikke",
    // "Any of"
    anyof: "noen av",
    // [Auto-translated] "None of"
    noneof: "Ingen av",
    // "All of"
    allof: "alle av",
    // "Greater than"
    greater: "større enn",
    // "Less than"
    less: "mindre enn",
    // "Greater than or equal to"
    greaterorequal: "større eller lik",
    // "Less than or equal to"
    lessorequal: "mindre eller lik",
    // [Auto-translated] "and"
    and: "og",
    // [Auto-translated] "or"
    or: "eller"
  },
  // Preview (Survey)
  ts: {
    // "Select the page to test it"
    selectPage: "Velg side:",
    // "Show invisible elements"
    showInvisibleElements: "Vis usynlige elementer",
    // [Auto-translated] "Hide invisible elements"
    hideInvisibleElements: "Skjule usynlige elementer",
    // [Auto-translated] "Previous"
    prevPage: "Foregående",
    // [Auto-translated] "Next"
    nextPage: "Neste"
  },
  validators: {
    // "Answer count"
    answercountvalidator: "antall svar",
    // "Email"
    emailvalidator: "e-post",
    // "Expression"
    expressionvalidator: "formel",
    // "Number"
    numericvalidator: "numerisk",
    // "Regex"
    regexvalidator: "regex",
    // "Text"
    textvalidator: "tekst"
  },
  triggers: {
    // "Complete survey"
    completetrigger: "complete skjema",
    // "Set answer"
    setvaluetrigger: "set value",
    // "Copy answer"
    copyvaluetrigger: "copy value",
    // "Skip to question"
    skiptrigger: "hopp til spørsmål",
    // "Run expression"
    runexpressiontrigger: "kjør formel",
    // "change visibility (deprecated)"
    visibletrigger: "endre synlighet (deprecated)"
  },
  peplaceholder: {
    regionalformat: {
      // [Auto-translated] "Same as survey language"
      locale: "Samme som undersøkelsesspråk"
    },
    patternmask: {
      // "Ex.: +1(999)-999-99-99"
      pattern: "Eks.: +1(999)-999-99-99"
    },
    datetimemask: {
      // [Auto-translated] "Ex.: mm/dd/yyyy HH:MM:ss"
      pattern: "Eks.: mm/dd/åååå HH:MM:ss"
    },
    panelbase: {
      // [Auto-translated] "Ex.: 200px"
      questionTitleWidth: "Eks.: 200 piksler"
    },
    panellayoutcolumn: {
      // "Ex.: 30%"
      effectiveWidth: "Eks.: 30%",
      // "Ex.: 200px"
      questionTitleWidth: "Eks.: 200px"
    }
  },
  pehelp: {
    panel: {
      // "A panel ID that is not visible to respondents."
      name: "En panel-ID som ikke er synlig for respondentene.",
      // [Auto-translated] "Type a panel subtitle."
      description: "Skriv inn en undertittel i panelet.",
      // "Use the magic wand icon to set a conditional rule that determines panel visibility."
      visibleIf: "Bruk tryllestavikonet til å angi en betinget regel som bestemmer panelets synlighet.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the panel."
      enableIf: "Bruk tryllestavikonet til å angi en betinget regel som deaktiverer skrivebeskyttet modus for panelet.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "Bruk tryllestavikonet til å angi en betinget regel som forhindrer innsending av spørreundersøkelser med mindre minst ett nestet spørsmål har et svar.",
      // [Auto-translated] "Applies to all questions within this panel. When set to \"Hidden\", it also hides question descriptions. If you want to override this setting, define title alignment rules for individual questions. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default). "
      questionTitleLocation: "Gjelder for alle spørsmål i dette panelet. Når den er satt til «Skjult», skjuler den også spørsmålsbeskrivelser. Hvis du vil overstyre denne innstillingen, definerer du regler for titteljustering for enkeltspørsmål. Alternativet \"Arv\" bruker innstillingen på sidenivå (hvis angitt) eller undersøkelsesnivå (\"Topp\" som standard). ",
      // [Auto-translated] "Sets consistent width for question titles when they are aligned to the left of their question boxes. Accepts CSS values (px, %, in, pt, etc.)."
      questionTitleWidth: "Angir konsekvent bredde for spørsmålstitler når de er justert til venstre for spørsmålsboksene. Godtar CSS-verdier (px, %, i, pt osv.).",
      // "Sets the location of an error message in relation to all questions within the panel. The \"Inherit\" option applies the page-level (if set) or survey-level setting."
      questionErrorLocation: "Angir plasseringen av en feilmelding i forhold til alle spørsmålene i panelet. Alternativet «Arv» bruker innstillingen på sidenivå (hvis angitt) eller undersøkelsesnivå.",
      // [Auto-translated] "Keeps the original order of questions or randomizes them. The \"Inherit\" option applies the page-level (if set) or survey-level setting."
      questionOrder: "Beholder den opprinnelige rekkefølgen på spørsmålene eller randomiserer dem. Alternativet \"Arv\" bruker innstillingen på sidenivå (hvis angitt) eller undersøkelsesnivå.",
      // "Repositions the panel to the end of a selected page."
      page: "Flytter panelet til slutten av en merket side.",
      // [Auto-translated] "Adds space or margin between the panel content and the left border of the panel box."
      innerIndent: "Legger til mellomrom eller marg mellom panelinnholdet og venstre kant på panelboksen.",
      // "Unselect to display the panel in one line with the previous question or panel. The setting doesn't apply if the panel is the first element in your form."
      startWithNewLine: "Fjern merket for å vise panelet på én linje med forrige spørsmål eller panel. Innstillingen gjelder ikke hvis panelet er det første elementet i skjemaet.",
      // "Choose from: \"Expanded\" - the panel is displayed in full and can be collapsed; \"Collapsed\" - the panel displays only the title and description and can be expanded; \"Locked\" - the panel is displayed in full and cannot be collapsed."
      state: "Velg mellom: \"Utvidet\" - panelet vises i sin helhet og kan skjules; \"Kollapset\" - panelet viser bare tittelen og beskrivelsen og kan utvides; \"Låst\" - panelet vises i sin helhet og kan ikke skjules.",
      // [Auto-translated] "Sets the width of the panel in proportion to other survey elements in the same line. Accepts CSS values (px, %, in, pt, etc.)."
      width: "Angir bredden på panelet proporsjonalt med andre undersøkelseselementer på samme linje. Godtar CSS-verdier (px, %, in, pt, etc.).",
      // [Auto-translated] "Assigns numbers to questions nested within this panel."
      showQuestionNumbers: "Tildeler numre til spørsmål som er nestet i dette panelet.",
      // [Auto-translated] "Specifies how many columns this panel spans within the grid layout."
      effectiveColSpan: "Angir hvor mange kolonner dette panelet strekker seg over i rutenettoppsettet.",
      // [Auto-translated] "This table lets you configure each grid column within the panel. It automatically sets the width percentage for each column based on the maximum number of elements in a row. To customize the grid layout, manually adjust these values and define the title width for all questions in each column."
      gridLayoutColumns: "I denne tabellen kan du konfigurere hver rutenettkolonne i panelet. Den angir automatisk breddeprosenten for hver kolonne basert på maksimalt antall elementer på rad. For å tilpasse rutenettoppsettet, juster disse verdiene manuelt og definer tittelbredden for alle spørsmålene i hver kolonne.",
      // [Auto-translated] "Specifies how questions inside this panel appear when they are read-only. \"Read-Only\" displays the questions with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the parent panel, page, or survey (\"Read-Only\" by default)."
      readOnlyMode: "Spesifiserer hvordan spørsmål i dette panelet vises når de er skrivebeskyttet. \"Skrivebeskyttet\" viser spørsmålene med deres vanlige inndatakontroller, men deaktivert for redigering. \"Visning\" viser svar som tekst eller andre ikke-interaktive elementer. \"Inherit\" bruker modusen som er satt for foreldrepanelet, siden eller undersøkelsen (\"Read-Only\" som standard)."
    },
    paneldynamic: {
      // "A panel ID that is not visible to respondents."
      name: "En panel-ID som ikke er synlig for respondentene.",
      // "Type a panel subtitle."
      description: "Skriv inn en panelundertekst.",
      // "Use the magic wand icon to set a conditional rule that determines panel visibility."
      visibleIf: "Bruk tryllestavikonet til å angi en betinget regel som bestemmer panelets synlighet.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the panel."
      enableIf: "Bruk tryllestavikonet til å angi en betinget regel som deaktiverer skrivebeskyttet modus for panelet.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "Bruk tryllestavikonet til å angi en betinget regel som forhindrer innsending av spørreundersøkelser med mindre minst ett nestet spørsmål har et svar.",
      // "Applies to all questions within this dynamic panel. If you want to override this setting, define title alignment rules for individual questions. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default)."
      templateQuestionTitleLocation: "Gjelder alle spørsmålene i dette panelet. Hvis du vil overstyre denne innstillingen, definerer du regler for titteljustering for enkeltspørsmål. Alternativet \"Arv\" bruker innstillingen på sidenivå (hvis angitt) eller undersøkelsesnivå (\"Topp\" som standard).",
      // "Sets consistent width for question titles when they are aligned to the left of their question boxes. Accepts CSS values (px, %, in, pt, etc.)."
      templateQuestionTitleWidth: "Angir konsekvent bredde for spørsmålstitler når de er justert til venstre for spørsmålsboksene. Godtar CSS-verdier (px, %, in, pt, etc.).",
      // "Sets the location of an error message in relation to a question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default)."
      templateErrorLocation: "Angir plasseringen av en feilmelding i forhold til et spørsmål med ugyldige inndata. Velg mellom: \"Topp\" - en feiltekst plasseres øverst i spørsmålsboksen; \"Bunn\" - en feiltekst er plassert nederst i spørsmålsboksen. Alternativet \"Arv\" bruker innstillingen på sidenivå (hvis angitt) eller undersøkelsesnivå (\"Topp\" som standard).",
      // "Sets the location of an error message in relation to all questions within the panel. The \"Inherit\" option applies the page-level (if set) or survey-level setting."
      errorLocation: "Angir plasseringen av en feilmelding i forhold til alle spørsmålene i panelet. Alternativet «Arv» bruker innstillingen på sidenivå (hvis angitt) eller undersøkelsesnivå.",
      // "Repositions the panel to the end of a selected page."
      page: "Flytter panelet til slutten av en merket side.",
      // [Auto-translated] "Adds space or margin between the panel content and the left border of the panel box."
      indent: "Legger til mellomrom eller marg mellom panelinnholdet og den venstre kanten av panelboksen.",
      // "Unselect to display the panel in one line with the previous question or panel. The setting doesn't apply if the panel is the first element in your form."
      startWithNewLine: "Fjern merket for å vise panelet på én linje med forrige spørsmål eller panel. Innstillingen gjelder ikke hvis panelet er det første elementet i skjemaet.",
      // "Choose from: \"Expanded\" - the panel is displayed in full and can be collapsed; \"Collapsed\" - the panel displays only the title and description and can be expanded; \"Locked\" - the panel is displayed in full and cannot be collapsed."
      state: "Velg mellom: \"Utvidet\" - panelet vises i sin helhet og kan skjules; \"Kollapset\" - panelet viser bare tittelen og beskrivelsen og kan utvides; \"Låst\" - panelet vises i sin helhet og kan ikke skjules.",
      // "Sets the width of the panel in proportion to other survey elements in the same line. Accepts CSS values (px, %, in, pt, etc.)."
      width: "Angir bredden på panelet i forhold til andre undersøkelseselementer på samme linje. Godtar CSS-verdier (px, %, i, pt osv.).",
      // "Type in a template for entry titles. Use {panelIndex} for the entry's general position and {visiblePanelIndex} for its order among visible entries. Insert these placeholders into the pattern to add automatic numbering."
      templateTitle: "Skriv inn en mal for dynamiske paneltitler. Bruk {panelIndex} for panelets generelle posisjon og {visiblePanelIndex} for rekkefølgen blant synlige paneler. Sett inn disse plassholderne i mønsteret for å legge til automatisk nummerering.",
      // [Auto-translated] "A fallback text for entry titles that applies when the entry title pattern doesn't produce a meaningful value. Use {panelIndex} for the entry's general position and {visiblePanelIndex} for its order among visible entries."
      templateTitlePlaceholder: "En reservetekst for oppføringstitler som gjelder når oppføringstittelmønsteret ikke gir en meningsfull verdi. Bruk {panelIndex} for oppføringens generelle posisjon og {visiblePanelIndex} for rekkefølgen blant synlige oppføringer.",
      // "Type in a template for tab titles. Use {panelIndex} for an entry's general position and {visiblePanelIndex} for its order among visible entries. Insert these placeholders into the pattern to add automatic numbering."
      templateTabTitle: "Skriv inn en mal for fanetitler. Bruk {panelIndex} for panelets generelle posisjon og {visiblePanelIndex} for rekkefølgen blant synlige paneler. Sett inn disse plassholderne i mønsteret for å legge til automatisk nummerering.",
      // "A fallback text for tab titles that applies when the tab title pattern doesn't produce a meaningful value."
      tabTitlePlaceholder: "En basistekst for tabulatortitler som gjelder når mønsteret for tabulatortittel ikke gir meningsfull verdi.",
      // "This setting allows you to control the visibility of individual entries within the dynamic panel. Use the `{panel}` placeholder to reference the current entry in your expression."
      templateVisibleIf: "Med denne innstillingen kan du kontrollere synligheten til individuelle paneler i det dynamiske panelet. Bruk plassholderen {panel} til å referere til gjeldende panel i uttrykket.",
      // "This setting is automatically inherited by all questions within this dynamic panel. If you want to override this setting, define title alignment rules for individual questions. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default)."
      titleLocation: "Denne innstillingen arves automatisk av alle spørsmålene i dette panelet. Hvis du vil overstyre denne innstillingen, definerer du regler for titteljustering for enkeltspørsmål. Alternativet \"Arv\" bruker innstillingen på sidenivå (hvis angitt) eller undersøkelsesnivå (\"Topp\" som standard).",
      // "The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Under the panel title\" by default)."
      descriptionLocation: "Alternativet \"Arv\" bruker innstillingen på sidenivå (hvis angitt) eller innstilling på undersøkelsesnivå (\"Under paneltittelen\" som standard).",
      // "Defines the position of a newly added entry. By default, new entries are added to the end. Select \"Next\" to insert a new entry after the current one."
      newPanelPosition: "Definerer posisjonen til et nylig lagt til-panel. Som standard legges nye paneler til slutten. Velg \"Neste\" for å sette inn et nytt panel etter det nåværende.",
      // [Auto-translated] "Duplicates answers from the last entry and assigns them to the next added entry."
      copyDefaultValueFromLastEntry: "Dupliserer svar fra den siste oppføringen og tilordner dem til neste oppføring som er lagt til.",
      // "Reference a question name to require a user to provide a unique response for this question in each entry."
      keyName: "Referer til et spørsmålsnavn for å kreve at en bruker gir et unikt svar på dette spørsmålet i hvert panel.",
      // [Auto-translated] "Triggers a confirmation prompt before removing an entry."
      confirmDelete: "Utløser en bekreftelsesmelding før du fjerner en oppføring.",
      // [Auto-translated] "Specify an expression that calculates the number of entries. This expression overrides the \"Initial number of entries\" setting and is reevaluated whenever the values it references change. The result is limited by the \"Minimum number of entries\" and \"Maximum number of entries\" settings. While this expression is set, respondents cannot add or remove entries manually."
      panelCountExpression: "Spesifiser et uttrykk som beregner antall oppføringer. Dette uttrykket overstyrer innstillingen \"Innledende antall oppføringer\" og revurderes hver gang verdiene det refererer til endres. Resultatet er begrenset av innstillingene \"Minimum antall oppføringer\" og \"Maksimalt antall oppføringer\". Mens dette uttrykket er satt, kan ikke respondenter legge til eller fjerne oppføringer manuelt.",
      // [Auto-translated] "Specifies the number of entries displayed on each page of the panel. `0` disables pagination and displays all entries."
      pageSize: "Angir antall oppføringer som vises på hver side i panelet. '0' deaktiverer paginering og viser alle oppføringer.",
      // [Auto-translated] "Allows respondents to sort entries using the sort bar."
      allowSort: "Lar respondenter sortere oppføringer ved hjelp av sorteringslinjen.",
      // [Auto-translated] "Defines the initial entry order. Respondents can change it if sorting is allowed. When sorting by multiple questions, each question sorts entries within the order established by the preceding question. Drag questions to change their priority."
      sortCriteria: "Definerer den opprinnelige oppslagsrekkefølgen. Respondentene kan endre den hvis sortering er tillatt. Når man sorterer etter flere spørsmål, sorterer hvert spørsmål oppføringer innenfor rekkefølgen som er fastsatt av det foregående spørsmålet. Dra spørsmål for å endre prioritet.",
      // [Auto-translated] "Assigns numbers to questions nested within the dynamic panel."
      showQuestionNumbers: "Tildeler numre til spørsmål som er nestet i det dynamiske panelet."
    },
    matrixdynamic: {
      // [Auto-translated] "Allows respondents to sort rows by clicking column headers or using the sort bar."
      allowSort: "Lar respondenter sortere rader ved å klikke på kolonneoverskrifter eller bruke sorteringslinjen.",
      // [Auto-translated] "Defines the initial row order. Respondents can change it if sorting is allowed. When sorting by multiple columns, each column sorts rows within the order established by the preceding column. Drag columns to change their priority."
      sortCriteria: "Definerer den opprinnelige rekkefølgen. Respondenter kan endre den hvis sortering er tillatt. Når man sorterer etter flere kolonner, sorterer hver kolonne rader innenfor rekkefølgen som er fastsatt av den foregående kolonnen. Dra kolonnene for å endre prioriteten deres.",
      // [Auto-translated] "\"Auto\" displays the sort bar only when the matrix has no sortable column headers: the headers are hidden, the matrix uses the mobile layout, or rows are transposed to columns. \"Always\" displays the sort bar even when sortable column headers are visible."
      showSortBar: "\"Auto\" viser sorteringslinjen bare når matrisen ikke har sorterbare kolonneoverskrifter: overskriftene er skjult, matrisen bruker det mobile oppsettet, eller rader overføres til kolonner. \"Alltid\" viser sorteringslinjen selv når sorterbare kolonneoverskrifter er synlige.",
      // [Auto-translated] "Specify an expression that calculates the number of rows. This expression overrides the \"Initial number of rows\" setting and is reevaluated whenever the values it references change. The result is limited by the \"Minimum number of rows\" and \"Maximum number of rows\" settings. While this expression is set, respondents cannot add or remove rows manually."
      rowCountExpression: "Spesifiser et uttrykk som beregner antall rader. Dette uttrykket overstyrer innstillingen «Startantall rader» og revurderes hver gang verdiene det refererer til endres. Resultatet er begrenset av innstillingene «Minimum antall rader» og «Maksimalt antall rader». Mens dette uttrykket er satt, kan ikke respondenter legge til eller fjerne rader manuelt.",
      // [Auto-translated] "Triggers a confirmation prompt before removing a row."
      confirmDelete: "Utløser en bekreftelsesmelding før du fjerner en rad.",
      // [Auto-translated] "Automatically expands the detail section when a new row is added to the matrix."
      detailPanelShowOnAdding: "Utvider automatisk detaljdelen når en ny rad legges til i matrisen."
    },
    // [Auto-translated] "Specifies the number of rows displayed on each page of the matrix. `0` disables pagination and displays all rows."
    pageSize: "Angir antall rader som vises på hver side i matrisen. '0' deaktiverer paginering og viser alle rader.",
    // [Auto-translated] "Specifies how many fields a respondent can sort by at once."
    maxSortLevel: "Spesifiserer hvor mange felt en respondent kan sortere etter samtidig.",
    // "Duplicates answers from the last row and assigns them to the next added dynamic row."
    copyDefaultValueFromLastEntry: "Dupliserer svar fra den siste raden og tilordner dem til den neste dynamiske raden som er lagt til.",
    // [Auto-translated] "This setting allows you to assign a default answer value based on an expression. The expression can include basic calculations - `{q1_id} + {q2_id}`, Boolean expressions, such as `{age} > 60`, and functions: `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc. The value determined by this expression serves as the initial default value that can be overridden by a respondent's manual input."
    defaultValueExpression: "Med denne innstillingen kan du tilordne en standard svarverdi basert på et uttrykk. Uttrykket kan inneholde grunnleggende beregninger - '{q1_id} + {q2_id}', boolske uttrykk, for eksempel '{alder} > 60', og funksjoner: 'iif()', 'today()', 'age()', 'min()', 'max()', 'avg()', etc. Verdien som bestemmes av dette uttrykket, fungerer som den opprinnelige standardverdien som kan overstyres av en respondents manuelle inndata.",
    // "Use the magic wand icon to set a conditional rule that determines when a respondent's input is reset to the value based on the \"Default value expression\" or \"Set value expression\" or to the \"Default answer\" value (if either is set)."
    resetValueIf: "Bruk tryllestavikonet til å angi en betinget regel som bestemmer når en respondents inndata tilbakestilles til verdien basert på \"Standardverdiuttrykk\" eller \"Angi verdiuttrykk\" eller til \"Standard svar\"-verdien (hvis en av dem er angitt).",
    // "Use the magic wand icon to set a conditional rule that determines when to run the \"Set value expression\" and dynamically assign the resulting value as a response."
    setValueIf: "Bruk tryllestavikonet til å angi en betinget regel som bestemmer når \"Angi verdiuttrykk\" skal kjøres, og tilordne den resulterende verdien dynamisk som et svar.",
    // "Specify an expression that defines the value to be set when the conditions in the \"Set value if\" rule are met. The expression can include basic calculations - `{q1_id} + {q2_id}`, Boolean expressions, such as `{age} > 60`, and functions: `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc. The value determined by this expression can be overridden by a respondent's manual input."
    setValueExpression: "Angi et uttrykk som definerer verdien som skal angis når betingelsene i regelen Angi verdi hvis er oppfylt. Uttrykket kan inneholde grunnleggende beregninger - '{q1_id} + {q2_id}', boolske uttrykk, for eksempel '{alder} > 60', og funksjoner: 'iif()', 'today()', 'age()', 'min()', 'max()', 'avg()', etc. Verdien som bestemmes av dette uttrykket, kan overstyres av en respondents manuelle inndata.",
    // "Survey Creator allows you to manually adjust the inline widths of form elements to control the layout. If this doesn't produce the desired outcome, you can enable the grid layout, which structures form elements using a column-based system. To configure layout columns, select a page or panel and use the \"Question Settings\" → \"Grid columns\" table. To adjust how many columns a question spans, select it and set the desired value in the \"Layout\" → \"Column span\" field."
    gridLayoutEnabled: "Med Survey Creator kan du manuelt justere de innebygde breddene på skjemaelementer for å kontrollere oppsettet. Hvis dette ikke gir ønsket resultat, kan du aktivere rutenettoppsettet, som strukturerer skjemaelementer ved hjelp av et kolonnebasert system. For å konfigurere layoutkolonner, velg en side eller et panel og bruk tabellen \"Spørsmålsinnstillinger\" → \"Rutenettkolonner\". For å justere hvor mange kolonner et spørsmål strekker seg over, velg det og angi ønsket verdi i feltet \"Oppsett\" → \"Kolonnespenn\".",
    question: {
      // "A question ID that is not visible to respondents."
      name: "En spørsmåls-ID som ikke er synlig for respondentene.",
      // "Type a question subtitle."
      description: "Skriv inn en spørsmålsundertittel.",
      // "Use the magic wand icon to set a conditional rule that determines question visibility."
      visibleIf: "Bruk tryllestavikonet til å angi en betinget regel som bestemmer spørsmålets synlighet.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the question."
      enableIf: "Bruk tryllestavikonet til å angi en betinget regel som deaktiverer skrivebeskyttet modus for spørsmålet.",
      // "Use the magic wand icon to set a conditional rule that prevents survey advancing or submission unless the question received an answer."
      requiredIf: "Bruk tryllestavikonet til å angi en betinget regel som forhindrer avansement eller innsending av spørreundersøkelser med mindre spørsmålet fikk svar.",
      // [Auto-translated] "Unselect to display the question in one line with the previous question or panel. The setting doesn't apply if the question is the first element in your form."
      startWithNewLine: "Fjern merket for å vise spørsmålet på én linje med forrige spørsmål eller panel. Innstillingen gjelder ikke hvis spørsmålet er det første elementet i skjemaet.",
      // "Repositions the question to the end of a selected page."
      page: "Flytter spørsmålet til slutten av en merket side.",
      // "Choose from: \"Expanded\" - the question box is displayed in full and can be collapsed; \"Collapsed\" - the question box displays only the title and description and can be expanded; \"Locked\" - the question box is displayed in full and cannot be collapsed."
      state: "Velg mellom: \"Utvidet\" - spørsmålsboksen vises i sin helhet og kan skjules; \"Kollapset\" - spørsmålsboksen viser bare tittelen og beskrivelsen og kan utvides; \"Låst\" - spørsmålsboksen vises i sin helhet og kan ikke skjules.",
      // "Overrides title alignment rules defined on a panel, page, or survey level. When set to \"Hidden\", it also hides question descriptions. The \"Inherit\" option applies any higher-level settings (if set) or survey-level setting (\"Top\" by default)."
      titleLocation: "Overstyrer titteljusteringsregler som er definert på panel-, side- eller undersøkelsesnivå. Alternativet \"Arv\" bruker innstillinger på høyere nivå (hvis angitt) eller innstilling på undersøkelsesnivå (\"Topp\" som standard).",
      // "The \"Inherit\" option applies the survey-level setting (\"Under the question title\" by default)."
      descriptionLocation: "Alternativet \"Arv\" bruker innstillingen på undersøkelsesnivå (\"Under spørsmålstittelen\" som standard).",
      // "Sets the location of an error message in relation to the question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box. The \"Inherit\" option applies the survey-level setting (\"Top\" by default)."
      errorLocation: "Angir plasseringen til en feilmelding i forhold til spørsmålet med ugyldige inndata. Velg mellom: \"Topp\" - en feiltekst plasseres øverst i spørsmålsboksen; \"Bunn\" - en feiltekst er plassert nederst i spørsmålsboksen. Alternativet \"Arv\" bruker innstillingen på undersøkelsesnivå (\"Topp\" som standard).",
      // "Adds space or margin between the question content and the left border of the question box."
      indent: "Legger til mellomrom eller marg mellom spørsmålsinnholdet og venstre kantlinje i spørsmålsboksen.",
      // "Sets the width of the question in proportion to other survey elements in the same line. Accepts CSS values (px, %, in, pt, etc.)."
      width: "Angir bredden på spørsmålet i forhold til andre undersøkelseselementer på samme linje. Godtar CSS-verdier (px, %, i, pt osv.).",
      // "Choose from: \"On lost focus\" - the value is updated when the input field loses focus; \"While typing\" - the value is updated in real-time, as users are typing. The \"Inherit\" option applies the survey-level setting (\"On lost focus\" by default)."
      textUpdateMode: "Velg mellom: \"Ved tapt fokus\" - verdien oppdateres når inntastingsfeltet mister fokus; \"Mens du skriver\" - verdien oppdateres i sanntid, mens brukerne skriver. Alternativet \"Arv\" bruker innstillingen på undersøkelsesnivå (\"Ved tapt fokus\" som standard).",
      // [Auto-translated] "You can use any web service as a data source for multiple-choice questions. To populate choice values, enter the URL of the service providing the data."
      url: "Du kan bruke en hvilken som helst webtjeneste som datakilde for flervalgsspørsmål. Hvis du vil fylle ut valgverdier, angir du URL-adressen til tjenesten som leverer dataene.",
      // [Auto-translated] "A comparison operation used to filter the drop-down list."
      searchMode: "En sammenligningsoperasjon som brukes til å filtrere rullegardinlisten.",
      // [Auto-translated] "Long texts in choice options will automatically generate line breaks to fit within the drop-down menu. Unselect if you want the texts to clip."
      textWrapEnabled: "Lange tekster i valgalternativer genererer automatisk linjeskift slik at de passer inn i rullegardinmenyen. Fjern merket hvis du vil at tekstene skal klippes ut.",
      // [Auto-translated] "Specifies how many columns this question spans within the grid layout."
      effectiveColSpan: "Angir hvor mange kolonner dette spørsmålet strekker seg over i rutenettoppsettet.",
      // [Auto-translated] "Specifies how the question appears when it is read-only. \"Read-Only\" displays the question with its usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the parent panel, page, or survey (\"Read-Only\" by default)."
      readOnlyMode: "Spesifiserer hvordan spørsmålet vises når det er skrivebeskyttet. \"Skrivebeskyttet\" viser spørsmålet med vanlige inndatakontroller, men deaktivert for redigering. \"Visning\" viser svar som tekst eller andre ikke-interaktive elementer. \"Inherit\" bruker modusen som er satt for foreldrepanelet, siden eller undersøkelsen (\"Read-Only\" som standard).",
      // [Auto-translated] "Displays hints for available keyboard actions below this question. The \"Inherit\" option applies the survey-level setting."
      showKeyboardHints: "Viser hint for tilgjengelige tastaturhandlinger under dette spørsmålet. Alternativet \"Inherit\" bruker undersøkelsesnivå-innstillingen."
    },
    surveyvalidator: {
      // "Use the magic wand icon to define when the question's value is considered valid."
      expression: "Bruk tryllestavikonet for å definere når spørsmålets verdi anses som gyldig.",
      // [Auto-translated] "Errors block progress until resolved. Warnings highlight issues but allow to continue. Informational notes offer additional context or neutral guidance. When using warnings or informational notes, we recommend enabling immediate validation: \"Survey\" → \"Validation\" → \"Run validation\" → \"After an answer has changed\"."
      notificationType: "Feil blokkerer fremdriften til den løses. Advarsler fremhever problemer, men lar dem fortsette. Informasjonsnotater gir ekstra kontekst eller nøytral veiledning. Når du bruker advarsler eller informasjonsnotater, anbefaler vi at du aktiverer umiddelbar validering: «Undersøkelse» → «Validering» → «Kjør validering» → «Etter at et svar er endret»."
    },
    signaturepad: {
      // "Sets the width of the displayed signature area and the resulting image."
      signatureWidth: "Angir bredden på signaturområdet som vises, og det resulterende bildet.",
      // "Sets the height of the displayed signature area and the resulting image."
      signatureHeight: "Angir høyden på signaturområdet som vises, og det resulterende bildet.",
      // "Select if you want the signature area to fill all available space within the question box while maintaining the default 3:2 aspect ratio. When custom width and height values are set, the setting will keep the aspect ratio of these dimensions."
      signatureAutoScaleEnabled: "Velg dette alternativet hvis du vil at signaturområdet skal fylle all tilgjengelig plass i spørsmålsboksen, samtidig som standardforholdet 3:2 beholdes. Når egendefinerte bredde- og høydeverdier angis, beholdes innstillingen størrelsesforholdet for disse dimensjonene."
    },
    file: {
      // "Specifies the display height of uploaded images in the preview and the actual height of images taken with the camera. In single file upload mode, the display height is limited by the preview area; in multiple file upload mode, it is limited by the thumbnail area."
      imageHeight: "Spesifiserer visningshøyden for opplastede bilder i forhåndsvisningen og den faktiske høyden på bilder tatt med kameraet. I enkeltfilopplastingsmodus er visningshøyden begrenset av forhåndsvisningsområdet; I modus for opplasting av flere filer er den begrenset av miniatyrbildeområdet.",
      // "Specifies the display width of uploaded images in the preview and the actual width of images taken with the camera. In single file upload mode, the display width is limited by the preview area; in multiple file upload mode, it is limited by the thumbnail area."
      imageWidth: "Angir visningsbredden på opplastede bilder i forhåndsvisningen og den faktiske bredden på bilder som er tatt med kameraet. I enkeltfilopplastingsmodus er visningsbredden begrenset av forhåndsvisningsområdet; I modus for opplasting av flere filer er den begrenset av miniatyrbildeområdet.",
      // [Auto-translated] "Displays thumbnail previews for uploaded files when possible. Unselect if you want to show file icons instead."
      allowImagesPreview: "Viser miniatyrforhåndsvisninger for opplastede filer når det er mulig. Fjern merket hvis du vil vise filikoner i stedet.",
      // [Auto-translated] "Triggers a prompt asking to confirm the file deletion."
      confirmDelete: "Utløser en prompt som ber om å bekrefte slettingen av filen."
    },
    image: {
      // "The \"Auto\" option automatically determines the suitable mode for display - Image, Video, or YouTube - based on the source URL provided."
      contentMode: "Alternativet \"Auto\" bestemmer automatisk passende modus for visning - Bilde, Video eller YouTube - basert på kildens URL som er oppgitt."
    },
    imagepicker: {
      // [Auto-translated] "Overrides the minimum and maximum height values."
      imageHeight: "Overstyrer minimums- og maksimumshøydeverdiene.",
      // [Auto-translated] "Overrides the minimum and maximum width values."
      imageWidth: "Overstyrer verdiene for minimums- og maksimumsbredde.",
      // [Auto-translated] "\"Value\" serves as an item ID used in conditional rules; \"Text\" is displayed to respondents."
      choices: "\"Verdi\" fungerer som en vare-ID som brukes i betingede regler; \"Tekst\" vises til respondentene.",
      // "Choose between \"Image\" and \"Video\" to set the content mode of the media selector. If \"Image\" is selected, ensure that all options provided are image files in the following formats: JPEG, GIF, PNG, APNG, SVG, BMP, ICO. Similarly, if \"Video\" is selected, ensure that all options are direct links to video files in the following formats: MP4, MOV, WMV, FLV, AVI, MKV. Please note that YouTube links are not supported for video options."
      contentMode: "Velg mellom \"Image\" og \"Video\" for å stille inn innholdsmodusen til medievelgeren. Hvis \"Bilde\" er valgt, må du kontrollere at alle alternativene som er oppgitt, er bildefiler i følgende formater: JPEG, GIF, PNG, APNG, SVG, BMP, ICO. På samme måte, hvis \"Video\" er valgt, må du sørge for at alle alternativene er direkte koblinger til videofiler i følgende formater: MP4, MOV, WMV, FLV, AVI, MKV. Vær oppmerksom på at YouTube-koblinger ikke støttes for videoalternativer."
    },
    comment: {
      // [Auto-translated] "Sets the number of displayed lines in the input field. If the input takes up more lines, the scroll bar will appear."
      rows: "Angir antall linjer som vises i inndatafeltet. Hvis inngangen tar opp flere linjer, vises rullefeltet."
    },
    // survey templates
    survey: {
      // "Select if you want to prevent respondents from filling out your survey."
      readOnly: "Velg hvis du vil hindre respondenter i å fylle ut undersøkelsen.",
      // [Auto-translated] "Specifies how read-only questions appear, including on the preview page. \"Read-Only\" (default) displays questions with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements."
      readOnlyMode: "Spesifiserer hvordan skrivebeskyttede spørsmål vises, inkludert på forhåndsvisningssiden. \"Skrivebeskyttet\" (standard) viser spørsmål med deres vanlige inndatakontroller, men deaktivert for redigering. \"Vis\" viser svar som tekst eller andre ikke-interaktive elementer.",
      // "Sets the location of the progress bar. The \"Auto\" value displays the progress bar above or below the survey header."
      progressBarLocation: "Angir plasseringen av fremdriftslinjen. \"Auto\"-verdien viser fremdriftslinjen over eller under undersøkelsesoverskriften."
    },
    filter: {
      // [Auto-translated] "Select a Multi-Select Matrix or Dynamic Matrix to filter its rows, or a Dynamic Panel to filter its entries."
      targetQuestion: "Velg en flervalgsmatrise eller dynamisk matrise for å filtrere radene, eller et dynamisk panel for å filtrere oppføringene.",
      // [Auto-translated] "When you select a question under **Question to filter**, Survey Creator adds its visible matrix columns or panel questions as filter fields. Remove fields to exclude them from filtering and search. You can also add fields based on hidden columns or questions."
      fields: "Når du velger et spørsmål under **Spørsmål som skal filtreres**, legger Survey Creator til sine synlige matrisekolonner eller panelspørsmål som filterfelt. Fjern felt for å utelukke dem fra filtrering og søk. Du kan også legge til felt basert på skjulte kolonner eller spørsmål.",
      // [Auto-translated] "The preset applied when the survey starts."
      defaultPreset: "Forhåndsinnstillingen som gjelder når undersøkelsen starter.",
      // [Auto-translated] "The search bar looks for matches in the selected fields. Leave empty to search in all available fields."
      searchFields: "Søkefeltet leter etter treff i de valgte feltene. La det være tomt for å søke i alle tilgjengelige felt."
    },
    filterpreset: {
      // [Auto-translated] "Use field names in curly brackets, for example: {price} < 20 and {category} anyof ['Beverages']."
      expression: "Bruk feltnavn i krøllete parenteser, for eksempel: {price} < 20 og {category} any of ['Beverages']."
    },
    filterfield: {
      // [Auto-translated] "Select the operators users can apply when filtering by this field. Leave empty to offer all operators supported by the field type."
      operators: "Velg operatorene brukere kan bruke når de filtrerer etter dette feltet. La det stå tomt for å tilby alle operatorer som støttes av felttypen."
    },
    matrixdropdowncolumn: {
      // "A column ID that is not visible to respondents."
      name: "En kolonne-ID som ikke er synlig for respondentene.",
      // "When enabled for a column, a respondent is required to provide a unique response for each question within this column."
      isUnique: "Når en respondent er aktivert for en kolonne, må den gi et unikt svar for hvert spørsmål i denne kolonnen.",
      // "Sets the number of displayed lines in the input field. If the input takes up more lines, the scroll bar will appear."
      rows: "Angir antall viste linjer i inndatafeltet. Hvis inngangen tar opp flere linjer, vises rullefeltet.",
      // "Use the magic wand icon to set a conditional rule that determines column visibility."
      visibleIf: "Bruk tryllestavikonet til å angi en betinget regel som bestemmer kolonnens synlighet.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the column."
      enableIf: "Bruk tryllestavikonet til å angi en betinget regel som deaktiverer skrivebeskyttet modus for kolonnen.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "Bruk tryllestavikonet til å angi en betinget regel som forhindrer innsending av spørreundersøkelser med mindre minst ett nestet spørsmål har et svar.",
      // "When selected, creates an individual column for each choice option."
      showInMultipleColumns: "Når dette alternativet er valgt, opprettes det én kolonne for hvert valgalternativ.",
      // [Auto-translated] "Arranges choice options in a multi-column layout. When set to 0, the options are displayed in a single line. When set to -1, the actual value is inherited from the \"Nested column count\" property of the parent matrix."
      colCount: "Ordner valgalternativer i et oppsett med flere kolonner. Når den er satt til 0, vises alternativene på én enkelt linje. Når satt til -1, arves den faktiske verdien fra egenskapen \"Nestet kolonneantall\" for den overordnede matrisen.",
      // [Auto-translated] "Specifies how cells in this column appear when they are read-only. \"Read-Only\" displays the cells with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the matrix or survey (\"Read-Only\" by default)."
      readOnlyMode: "Spesifiserer hvordan cellene i denne kolonnen vises når de er skrivebeskyttet. \"Skrivebeskyttet\" viser cellene med deres vanlige inndatakontroller, men deaktivert for redigering. \"Visning\" viser svar som tekst eller andre ikke-interaktive elementer. \"Inherit\" bruker modusen som er satt for matrisen eller undersøkelsen (\"Skrivebeskyttet\" som standard)."
    },
    slider: {
      // "The lowest number that users can select."
      min: "Det laveste tallet som brukere kan velge.",
      // "The highest number that users can select."
      max: "Det høyeste tallet som brukere kan velge.",
      // "The interval between selectable scale values. For example, a step of 5 will allow users to select 0, 5, 10, etc."
      step: "Intervallet mellom valgbare skalaverdier. For eksempel vil et trinn på 5 tillate brukere å velge 0, 5, 10 osv.",
      // "The minimum distance between the slider thumbs a user can set."
      minRangeLength: "Minimumsavstanden mellom glidebrytertommelen en bruker kan angi.",
      // "The maximum distance between the slider thumbs a user can set."
      maxRangeLength: "Den maksimale avstanden mellom glidetommelen en bruker kan angi.",
      // "Specifies how many scale labels to generate. A value of -1 means the number is calculated automatically based on the Min value and Max value."
      labelCount: "Angir hvor mange skalaetiketter som skal genereres. En verdi på -1 betyr at tallet beregnes automatisk basert på Min-verdien og Max-verdien.",
      // "Use `{0}` as a placeholder for the actual value."
      labelFormat: "Bruk «{0}» som plassholder for den faktiske verdien.",
      // "Allows you to define custom labels at specific values and optionally assign corresponding text to them (e.g., 0 = \"Poor\", 100 = \"Excellent\")."
      customLabels: "Lar deg definere egendefinerte etiketter med bestemte verdier og eventuelt tilordne tilsvarende tekst til dem (f.eks. 0 = \"Dårlig\", 100 = \"Utmerket\").",
      // "Use `{0}` as a placeholder for the actual value."
      tooltipFormat: "Bruk «{0}» som plassholder for den faktiske verdien.",
      // "Allows users to move one thumb past the other."
      allowSwap: "Lar brukere flytte den ene tommelen forbi den andre.",
      // [Auto-translated] "Displays a button that clears the selected slider value and sets it to undefined."
      allowClear: "Viser en knapp som fjerner den valgte glidebryterverdien og setter den til udefinert.",
      // "Defines the slider's minimum value dynamically using an expression. Supports basic calculations (e.g, `{q1_id} + {q2_id}`), Boolean logic (e.g., `{age} > 60`), and functions like `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, and more."
      minValueExpression: "Definerer glidebryterens minimumsverdi dynamisk ved hjelp av et uttrykk. Støtter grunnleggende beregninger (f.eks. '{q1_id} + {q2_id}'), boolsk logikk (f.eks. '{age} > 60'), og funksjoner som 'iif()', 'today()', 'age()', 'min()', 'max()', 'avg()' og mer.",
      // "Defines the slider's maximum value dynamically using an expression. Supports basic calculations (e.g, `{q1_id} + {q2_id}`), Boolean logic (e.g., `{age} > 60`), and functions like `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, and more."
      maxValueExpression: "Definerer glidebryterens maksimumsverdi dynamisk ved hjelp av et uttrykk. Støtter grunnleggende beregninger (f.eks. '{q1_id} + {q2_id}'), boolsk logikk (f.eks. '{age} > 60'), og funksjoner som 'iif()', 'today()', 'age()', 'min()', 'max()', 'avg()' og mer."
    },
    // [Auto-translated] "Makes this choice exclusive. When selected by a user, it will automatically deselect all other options in the question."
    isExclusive: "Gjør dette valget eksklusivt. Når den velges av en bruker, vil den automatisk velge bort alle andre alternativer i spørsmålet.",
    matrixcolumn: {
      // [Auto-translated] "Makes checkboxes in this column exclusive. When selected by a user, they will automatically deselect all other checkboxes in the same row."
      isExclusive: "Gjør avmerkingsbokser i denne kolonnen eksklusive. Når de velges av en bruker, vil de automatisk fjerne merket for alle andre avmerkingsbokser i samme rad."
    },
    // [Auto-translated] "Select if uppercase and lowercase letters in the regular expression must be treated as equivalent."
    caseInsensitive: "Velg om store og små bokstaver i det regulære uttrykket må behandles som likeverdige.",
    // "Choose from: \"Static\" - sets a fixed width; \"Responsive\" - makes the survey occupy the full width of the screen; \"Auto\" - applies either of the two depending on the question types used."
    widthMode: "Velg mellom: \"Statisk\" - setter en fast bredde; \"Responsive\" - gjør at undersøkelsen opptar hele bredden på skjermen; \"Auto\" - gjelder en av de to avhengig av spørsmålstypene som brukes.",
    // [Auto-translated] "Assign a unique cookie value for your survey. The cookie will be set in a respondent's browser upon survey completion to prevent repetitive survey submissions."
    cookieName: "Tilordne en unik informasjonskapselverdi for undersøkelsen din. Informasjonskapselen vil bli satt i en respondents nettleser når undersøkelsen er fullført for å forhindre gjentatte undersøkelsesinnsendinger.",
    // [Auto-translated] "Paste an image link (no size limits) or click the folder icon to browse a file from your computer (up to 64KB)."
    logo: "Lim inn en bildekobling (ingen størrelsesbegrensninger) eller klikk på mappeikonet for å bla gjennom en fil fra datamaskinen din (opptil 64KB).",
    // [Auto-translated] "Sets a logo width in CSS units (px, %, in, pt, etc.)."
    logoWidth: "Setter en logo bredde i CSS enheter (px, %, i, pt, etc.).",
    // [Auto-translated] "Sets a logo height in CSS units (px, %, in, pt, etc.)."
    logoHeight: "Angir en logo høyde i CSS enheter (px, %, i, pt, etc.).",
    // "Choose from: \"None\" - image maintains its original size; \"Contain\" - image is resized to fit while maintaining its aspect ratio; \"Cover\" - image fills the entire box while maintaining its aspect ratio; \"Fill\" - image is stretched to fill the box without maintaining its aspect ratio."
    logoFit: "Velg mellom: \"Ingen\" - bildet opprettholder sin opprinnelige størrelse; \"Innehold\" - bildet endres for å passe samtidig som størrelsesforholdet opprettholdes; \"Cover\" - bildet fyller hele boksen mens du opprettholder størrelsesforholdet; \"Fyll\" - bildet strekkes for å fylle boksen uten å opprettholde størrelsesforholdet.",
    // [Auto-translated] "Select if you want the survey to auto-advance to the next page once a respondent has answered all questions on the current page. This feature won't apply if the last question on the page is open-ended or allows multiple answers."
    autoAdvanceEnabled: "Velg om du vil at evalueringen automatisk skal gå videre til neste side når en respondent har svart på alle spørsmålene på gjeldende side. Denne funksjonen gjelder ikke hvis det siste spørsmålet på siden er åpent eller tillater flere svar.",
    // [Auto-translated] "Select if you want the survey to complete automatically after a respondent answers all questions."
    autoAdvanceAllowComplete: "Velg om du vil at evalueringen skal fullføres automatisk etter at en svarperson har svart på alle spørsmålene.",
    // [Auto-translated] "Sets the visibility of navigation buttons on a page."
    showNavigationButtons: "Angir synligheten til navigasjonsknapper på en side.",
    // [Auto-translated] "Sets the location of navigation buttons on a page."
    navigationButtonsLocation: "Angir plasseringen av navigasjonsknapper på en side.",
    // [Auto-translated] "Enable the preview page with all or answered questions only."
    showPreviewBeforeComplete: "Aktiver forhåndsvisningssiden med alle eller besvarte spørsmål.",
    // [Auto-translated] "Adds the preview page as the last step to the table of contents and to the progress bar of the \"Completed pages\" type."
    showPreviewInNavigation: "Legger til forhåndsvisningssiden som siste steg i innholdsfortegnelsen og i fremdriftslinjen for typen «Fullførte sider».",
    // "Applies to all questions within the survey. This setting can be overridden by title alignment rules at lower levels: panel, page, or question. A lower-level setting will override those on a higher level."
    questionTitleLocation: "Gjelder alle spørsmålene i undersøkelsen. Denne innstillingen kan overstyres av titteljusteringsregler på lavere nivåer: panel, side eller spørsmål. En innstilling på lavere nivå vil overstyre de på et høyere nivå.",
    // [Auto-translated] "A symbol or a sequence of symbols indicating that an answer is required."
    requiredMark: "Et symbol eller en sekvens av symboler som indikerer at et svar er nødvendig.",
    // [Auto-translated] "Enter a number or letter with which you want to start numbering."
    questionStartIndex: "Skriv inn et tall eller bokstav du vil starte nummereringen med.",
    // "Sets the location of an error message in relation to the question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box."
    questionErrorLocation: "Angir plasseringen til en feilmelding i forhold til spørsmålet med ugyldige inndata. Velg mellom: \"Topp\" - en feiltekst plasseres øverst i spørsmålsboksen; \"Bunn\" - en feiltekst er plassert nederst i spørsmålsboksen.",
    // [Auto-translated] "Select if you want the first input field on each page ready for text entry."
    autoFocusFirstQuestion: "Velg om du vil at det første inntastingsfeltet på hver side skal være klart for tekstinntasting.",
    // [Auto-translated] "Displays letters (A, B, C, ...) next to choices in Radio Button Group, Checkboxes, and Image Picker questions. Respondents can select choices by pressing the corresponding letter keys. You can override this setting for individual questions."
    choiceShortcutsEnabled: "Viser bokstaver (A, B, C, ...) ved siden av valg i Radio Button Group, avkrysningsbokser og spørsmål i Image Picker. Respondenter kan velge valg ved å trykke på de tilsvarende bokstavtastene. Du kan overstyre denne innstillingen for individuelle spørsmål.",
    checkboxbase: {
      // [Auto-translated] "Displays letters (A, B, C, ...) next to choices and lets respondents select them by pressing the corresponding letter keys. The \"Inherit\" option uses the survey-level setting."
      choiceShortcutsEnabled: "Viser bokstaver (A, B, C, ...) ved siden av valgene og lar respondentene velge dem ved å trykke på de tilsvarende bokstavtastene. Alternativet \"Inherit\" bruker undersøkelsesnivå-innstillingen."
    },
    // [Auto-translated] "Displays hints for available keyboard actions below questions. You can override this setting for individual questions."
    showKeyboardHints: "Viser hint for tilgjengelige tastaturhandlinger under spørsmålene. Du kan overstyre denne innstillingen for individuelle spørsmål.",
    // "Keeps the original order of questions or randomizes them. The effect of this setting is only visible in the Preview tab."
    questionOrder: "Beholder den opprinnelige rekkefølgen på spørsmål eller randomiserer dem. Effekten av denne innstillingen er bare synlig i kategorien Forhåndsvisning.",
    // [Auto-translated] "For text entry questions only."
    maxTextLength: "Kun for spørsmål om tekstoppføring.",
    // [Auto-translated] "For question comments only."
    maxCommentLength: "Kun for spørsmålskommentarer.",
    // [Auto-translated] "Sets the number of displayed lines in text areas for question comments. If the input takes up more lines, the scroll bar appears."
    commentAreaRows: "Angir antall linjer som vises i tekstområder for spørsmålskommentarer. Hvis inndataene tar opp flere linjer, vises rullefeltet.",
    // [Auto-translated] "Select if you want question comments and Long Text questions to auto-grow in height based on the entered text length."
    autoGrowComment: "Velg om du vil at spørsmålskommentarer og Lang tekst-spørsmål skal vokse automatisk i høyde basert på den angitte tekstlengden.",
    // [Auto-translated] "For question comments and Long Text questions only."
    allowResizeComment: "Kun for spørsmålskommentarer og langtekstspørsmål.",
    // [Auto-translated] "Custom variables serve as intermediate or auxiliary variables used in form calculations. They take respondent inputs as source values. Each custom variable has a unique name and an expression it's based on."
    calculatedValues: "Egendefinerte variabler fungerer som mellomliggende variabler eller hjelpevariabler som brukes i skjemaberegninger. De tar respondentinnganger som kildeverdier. Hver egendefinerte variabel har et unikt navn og et uttrykk den er basert på.",
    // [Auto-translated] "Select if you wish the calculated value of the expression to be saved along with survey results."
    includeIntoResult: "Velg dette hvis du vil at den beregnede verdien for uttrykket skal lagres sammen med evalueringsresultatene.",
    // [Auto-translated] "When selected, the value stays empty until the respondent completes the survey. Leave this setting off if the value needs to update as answers change, or if a condition, trigger, or other expression uses it during the survey."
    calculateOnComplete: "Når den er valgt, forblir verdien tom til respondenten fullfører undersøkelsen. La denne innstillingen være av hvis verdien må oppdateres når svarene endres, eller hvis en betingelse, trigger eller annet uttrykk bruker den under undersøkelsen.",
    // "A trigger is an event or condition that is based on an expression. Once the expression is evaluated to \"true\", a trigger sets off an action. Such an action can optionally have a target question it affects."
    triggers: "En utløser er en hendelse eller betingelse som er basert på et uttrykk. Når uttrykket er evaluert til \"sann\", utløses en utløser en handling. En slik handling kan eventuelt ha et målspørsmål den påvirker.",
    // [Auto-translated] "Choose whether or not to clear values for questions hidden by conditional logic and when to do it."
    clearInvisibleValues: "Velg om du vil fjerne verdier for spørsmål skjult av betinget logikk, og når du vil gjøre det.",
    // "Choose from: \"On lost focus\" - the value is updated when the input field loses focus; \"While typing\" - the value is updated in real-time, as users are typing."
    textUpdateMode: "Velg mellom: \"Ved tapt fokus\" - verdien oppdateres når inntastingsfeltet mister fokus; \"Mens du skriver\" - verdien oppdateres i sanntid, mens brukerne skriver.",
    // [Auto-translated] "The left value serves as a column ID used in conditional rules, the right value is displayed to respondents."
    columns: "Den venstre verdien fungerer som en kolonne-ID som brukes i betingede regler, den riktige verdien vises for respondentene.",
    // "The left value serves as a row ID used in conditional rules, the right value is displayed to respondents."
    rows: "Den venstre verdien fungerer som en rad-ID som brukes i betingede regler, den riktige verdien vises for respondentene.",
    // [Auto-translated] "Accepts CSS values (px, %, in, pt, etc.)."
    columnMinWidth: "Godtar CSS-verdier (px, %, i, pt osv.).",
    // [Auto-translated] "Accepts CSS values (px, %, in, pt, etc.)."
    rowTitleWidth: "Godtar CSS-verdier (px, %, i, pt osv.).",
    // [Auto-translated] "Visible only if at least one column displays total values set with \"Aggregation method\" or \"Total value expression\"."
    totalText: "Vises bare hvis minst én kolonne viser totalverdier som er angitt med «Aggregasjonsmetode» eller «Totalt verdiuttrykk».",
    // "Sets the location of an error message in relation to a cell with invalid input. The \"Inherit\" option applies the setting from the \"Error message alignment\" property."
    cellErrorLocation: "Angir plasseringen til en feilmelding i forhold til en celle med ugyldige inndata. Alternativet \"Arv\" bruker innstillingen fra egenskapen \"Justering av feilmelding\".",
    // "Sets the location of error messages for questions nested in detail sections. The \"Inherit\" option applies the setting from the \"Error message alignment\" property."
    detailErrorLocation: "Angir plasseringen av feilmeldinger for spørsmål som er nestet i detaljdeler. Alternativet \"Arv\" bruker innstillingen fra egenskapen \"Feilmeldingsjustering\".",
    // "When the \"Prevent duplicate responses\" property is enabled, a respondent attempting to submit a duplicate entry will receive the following error message."
    keyDuplicationError: "Når egenskapen \"Forhindre dupliserte svar\" er aktivert, får en svarperson som prøver å sende inn en duplikatoppføring, følgende feilmelding.",
    matrixdropdown: {
      // [Auto-translated] "When the \"Prevent duplicate responses\" property is enabled for a matrix column, a respondent attempting to submit a duplicate entry will receive the following error message."
      keyDuplicationError: "Når egenskapen \"Forhindre dupliserte svar\" er aktivert for en matrisekolonne, vil en respondent som prøver å sende inn en duplikatoppføring motta følgende feilmelding."
    },
    // [Auto-translated] "Allows you to calculate total values based on an expression. The expression can include basic calculations (`{q1_id} + {q2_id}`), Boolean expressions (`{age} > 60`) and functions ('iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc.)."
    totalExpression: "Lar deg beregne totalverdier basert på et uttrykk. Uttrykket kan omfatte grunnleggende beregninger ('{q1_id} + {q2_id}'), boolske uttrykk ('{alder} > 60') og funksjoner ('iif()', 'today()', 'age()', 'min()', 'max()', 'avg()', etc.).",
    // "Reference a column ID to require a user to provide a unique response for each question within the specified column."
    keyName: "Hvis den angitte kolonnen inneholder identiske verdier, gir undersøkelsen feilen \"Ikke-unik nøkkelverdi\".",
    // "Type a subtitle."
    description: "Skriv inn en undertekst.",
    // [Auto-translated] "Choose a language to begin creating your survey. To add a translation, switch to a new language and translate the original text here or in the Translations tab."
    locale: "Velg et språk for å begynne å opprette evalueringen. Hvis du vil legge til en oversettelse, bytter du til et nytt språk og oversetter originalteksten her eller i Oversettelser-fanen.",
    // "Sets the location of a detail section in relation to a row. Choose from: \"None\" - no detail section is added; \"Under the row\" - a detail section is placed under each row of the matrix; \"Under the row, display one detail section only\" - a detail section is displayed under a single row only, the remaining sections are collapsed."
    detailPanelMode: "Angir plasseringen av en detaljinndeling i forhold til en rad. Velg mellom: \"Ingen\" - ingen utvidelse er lagt til; \"Under raden\" - en radutvidelse er plassert under hver rad av matrisen; \"Under raden, vis bare en radutvidelse\" - en utvidelse vises bare under en enkelt rad, de resterende radutvidelsene er skjult.",
    // "Choose from: \"None\" - image maintains its original size; \"Contain\" - image is resized to fit while maintaining its aspect ratio; \"Cover\" - image fills the entire box while maintaining its aspect ratio; \"Fill\" - image is stretched to fill the box without maintaining its aspect ratio."
    imageFit: "Velg mellom: \"Ingen\" - bildet opprettholder sin opprinnelige størrelse; \"Innehold\" - bildet endres for å passe samtidig som størrelsesforholdet opprettholdes; \"Cover\" - bildet fyller hele boksen mens du opprettholder størrelsesforholdet; \"Fyll\" - bildet strekkes for å fylle boksen uten å opprettholde størrelsesforholdet.",
    // "The \"Inherit\" option applies a survey-level setting (\"Disabled\" by default)."
    autoGrow: "Øker gradvis høyden på inndatafeltet etter hvert som data registreres. Overstyrer innstillingen \"Inndatafelthøyde (i linjer)\".",
    // [Auto-translated] "The \"Inherit\" option applies a survey-level setting (\"Enabled\" by default)."
    allowResize: "Alternativet \"Arv\" bruker en innstilling på undersøkelsesnivå (\"Aktivert\" som standard).",
    // [Auto-translated] "A time interval in seconds after which the survey auto-advances to the \"Thank You\" page. When set to 0, counts the time spent on the survey."
    timeLimit: "Et tidsintervall i sekunder, hvoretter undersøkelsen automatisk går videre til \"Takk\"-siden. Når satt til 0, teller tiden brukt på undersøkelsen.",
    // [Auto-translated] "A time interval in seconds after which the survey auto-advances to the next page. Hides the \"Previous\" navigation button. When set to 0, counts the time spent on the current page."
    timeLimitPerPage: "Et tidsintervall i sekunder hvoretter undersøkelsen automatisk går videre til neste side. Skjuler navigasjonsknappen \"Forrige\". Når satt til 0, teller tiden som er brukt på gjeldende side.",
    // [Auto-translated] "Enable this option to trigger validation when a user focuses on an empty input field and then leaves it without making any changes."
    validateVisitedEmptyFields: "Aktiver dette alternativet for å utløse validering når en bruker fokuserer på et tomt inndatafelt og deretter forlater det uten å gjøre noen endringer.",
    page: {
      // "A page ID that is not visible to respondents."
      name: "En side-ID som ikke er synlig for respondentene.",
      // "Type a page subtitle."
      description: "Skriv inn en sideundertittel.",
      // "A caption displayed on a navigation button in the progress bar or table of contents (TOC). If you leave this field empty, the navigation button will use the page title or page name. To enable the progress bar or TOC, go to \"Survey\" → \"Navigation\"."
      navigationTitle: "En bildetekst som vises på en navigasjonsknapp i fremdriftslinjen eller innholdsfortegnelsen. Hvis du lar dette feltet stå tomt, vil navigasjonsknappen bruke sidetittelen eller sidenavnet. For å aktivere fremdriftslinjen eller innholdsfortegnelsen, gå til \"Survey\" → \"Navigation\".",
      // "A time interval in seconds after which the survey auto-advances to the next page. Hides the \"Previous\" navigation button. When set to 0, counts the time spent on the current page."
      timeLimit: "Et tidsintervall i sekunder hvoretter undersøkelsen automatisk går videre til neste side.",
      // "Use the magic wand icon to set a conditional rule that determines page visibility."
      visibleIf: "Bruk tryllestavikonet til å angi en betinget regel som bestemmer sidens synlighet.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the page."
      enableIf: "Bruk tryllestavikonet til å angi en betinget regel som deaktiverer skrivebeskyttet modus for siden.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "Bruk tryllestavikonet til å angi en betinget regel som forhindrer innsending av spørreundersøkelser med mindre minst ett nestet spørsmål har et svar.",
      // "Applies to all questions within this page. When set to \"Hidden\", it also hides question descriptions. If you want to override this setting, define title alignment rules for individual questions or panels. The \"Inherit\" option applies the survey-level setting (\"Top\" by default)."
      questionTitleLocation: "Gjelder alle spørsmål på denne siden. Hvis du vil overstyre denne innstillingen, definerer du regler for titteljustering for enkeltspørsmål eller paneler. Alternativet \"Arv\" bruker innstillingen på undersøkelsesnivå (\"Topp\" som standard).",
      // [Auto-translated] "Sets consistent width for question titles when they are aligned to the left of their question boxes. Accepts CSS values (px, %, in, pt, etc.)."
      questionTitleWidth: "Angir konsekvent bredde for spørsmålstitler når de er justert til venstre for spørsmålsboksene. Godtar CSS-verdier (px, %, i, pt osv.).",
      // "Sets the location of an error message in relation to the question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box. The \"Inherit\" option applies the survey-level setting (\"Top\" by default)."
      questionErrorLocation: "Angir plasseringen til en feilmelding i forhold til spørsmålet med ugyldige inndata. Velg mellom: \"Topp\" - en feiltekst plasseres øverst i spørsmålsboksen; \"Bunn\" - en feiltekst er plassert nederst i spørsmålsboksen. Alternativet \"Arv\" bruker innstillingen på undersøkelsesnivå (\"Topp\" som standard).",
      // "Keeps the original order of questions or randomizes them. The \"Inherit\" option applies the survey-level setting (\"Original\" by default). The effect of this setting is only visible in the Preview tab."
      questionOrder: "Beholder den opprinnelige rekkefølgen på spørsmål eller randomiserer dem. Alternativet \"Arv\" bruker innstillingen på undersøkelsesnivå (\"Original\" som standard). Effekten av denne innstillingen er bare synlig i kategorien Forhåndsvisning.",
      // "Sets the visibility of navigation buttons on the page. The \"Inherit\" option applies the survey-level setting, which defaults to \"Visible\"."
      showNavigationButtons: "Angir synligheten til navigasjonsknapper på siden. Alternativet \"Arv\" bruker innstillingen på undersøkelsesnivå, som som standard er \"Synlig\".",
      // [Auto-translated] "This table lets you configure each grid column on the page. It automatically sets the width percentage for each column based on the maximum number of elements in a row. To customize the grid layout, manually adjust these values and define the title width for all questions in each column."
      gridLayoutColumns: "I denne tabellen kan du konfigurere hver rutenettkolonne på siden. Den angir automatisk breddeprosenten for hver kolonne basert på maksimalt antall elementer på rad. For å tilpasse rutenettoppsettet, juster disse verdiene manuelt og definer tittelbredden for alle spørsmålene i hver kolonne.",
      // [Auto-translated] "Specifies how questions on this page appear when they are read-only. \"Read-Only\" displays the questions with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the survey (\"Read-Only\" by default)."
      readOnlyMode: "Spesifiserer hvordan spørsmålene på denne siden vises når de er skrivebeskyttet. \"Skrivebeskyttet\" viser spørsmålene med deres vanlige inndatakontroller, men deaktivert for redigering. \"Vis\" viser svarene som tekst eller andre ikke-interaktive elementer. \"Inherit\" bruker modusen som er satt for undersøkelsen (\"Skrivebeskyttet\" som standard)."
    },
    // [Auto-translated] "Sets the location of a timer on a page."
    timerLocation: "Angir plasseringen av en tidtaker på en side.",
    // "Choose from: \"Locked\" - users cannot expand or collapse entries; \"Collapse all\" - all entries start in a collapsed state; \"Expand all\" - all entries start in an expanded state; \"First expanded\" - only the first entry is initially expanded. Applies if \"Entry display mode\" is set to \"List\" and the \"Entry title pattern\" property is specified."
    panelsState: "Velg mellom: \"Låst\" - brukere kan ikke utvide eller skjule paneler; \"Skjul alle\" - alle paneler starter i kollapset tilstand; \"Utvid alle\" - alle paneler starter i utvidet tilstand; \"Først utvidet\" - bare det første panelet er i utgangspunktet utvidet.",
    // [Auto-translated] "Enter a shared property name within the array of objects that contains the image or video file URLs you want to display in the choice list."
    imageLinkName: "Skriv inn et navn på en delt egenskap i matrisen med objekter som inneholder URL-adressene til bildet eller videofilen du vil vise i valglisten.",
    // "The left value serves as an item ID used in conditional rules, the right value is displayed to respondents."
    choices: "Den venstre verdien fungerer som en vare-ID som brukes i betingede regler, den riktige verdien vises for respondentene.",
    // [Auto-translated] "Type a user-friendly title to display."
    title: "Skriv inn en brukervennlig tittel som skal vises.",
    // [Auto-translated] "Ensures that users won't complete the survey until files are uploaded."
    waitForUpload: "Sikrer at brukerne ikke fullfører undersøkelsen før filene er lastet opp.",
    // [Auto-translated] "Accepts CSS values (px, %, in, pt, etc.)."
    minWidth: "Godtar CSS-verdier (px, %, i, pt osv.).",
    // [Auto-translated] "Accepts CSS values (px, %, in, pt, etc.)."
    maxWidth: "Godtar CSS-verdier (px, %, i, pt osv.).",
    // "Accepts CSS values (px, %, in, pt, etc.)."
    width: "Godtar CSS-verdier (px, %, i, pt osv.).",
    // [Auto-translated] "A join identifier is a custom key that you can assign to several questions to link them together and sync their values. These values will be merged into a single array or object and stored in survey results using the key as the property name."
    valueName: "En sammenføyningsidentifikator er en egendefinert nøkkel som du kan tilordne til flere spørsmål for å koble dem sammen og synkronisere verdiene deres. Disse verdiene slås sammen til én enkelt matrise eller ett enkelt objekt og lagres i undersøkelsesresultatene ved å bruke nøkkelen som egenskapsnavn.",
    // [Auto-translated] "A value displayed in HTML questions and in the dynamic titles and descriptions of survey elements when the question value is empty."
    defaultDisplayValue: "En verdi som vises i HTML-spørsmål og i de dynamiske titlene og beskrivelsene av undersøkelseselementer når spørsmålsverdien er tom.",
    // [Auto-translated] "In single- and multiple-selection question types, each choice option has an ID and display value. When selected, this setting shows a display value instead of an ID value in HTML questions and dynamic titles and descriptions of survey elements."
    useDisplayValuesInDynamicTexts: "I enkeltvalgs- og flervalgsspørsmålstyper har hvert valgalternativ en ID og visningsverdi. Når denne innstillingen er valgt, vises en visningsverdi i stedet for en ID-verdi i HTML-spørsmål og dynamiske titler og beskrivelser av evalueringselementer.",
    // "Choose whether or not to clear question values hidden by conditional logic and when to do it. The \"Inherit\" option applies the survey-level setting (\"Upon survey completion\" by default)."
    clearIfInvisible: "Velg om du vil fjerne spørsmålsverdier skjult av betinget logikk, og når du vil gjøre det. Alternativet \"Arv\" bruker innstillingen på undersøkelsesnivå (\"Når undersøkelsen er fullført\" som standard).",
    // "Choose from: \"All\" - copies all choice options from the selected question; \"Selected\" - dynamically copies only selected choice options; \"Unselected\" - dynamically copies only unselected choice options. The \"None\" and \"Other\" options are copied by default if enabled in the source question."
    choicesFromQuestionMode: "Velg mellom: \"Alle\" - kopierer alle valgalternativer fra det valgte spørsmålet; \"Valgt\" - kopierer dynamisk bare valgte valgalternativer; \"Unselected\" - kopierer dynamisk bare uvalgte valgalternativer. Alternativene \"Ingen\" og \"Annet\" kopieres som standard hvis de er aktivert i kildespørsmålet.",
    // [Auto-translated] "In single- and multiple-selection question types, each choice option has an ID and display value. This setting specifies which matrix column or panel question should provide the IDs."
    choiceValuesFromQuestion: "I spørsmålstyper med ett eller flere valg har hvert valgalternativ en ID og visningsverdi. Denne innstillingen angir hvilken matrisekolonne eller hvilket panelspørsmål som skal gi ID-ene.",
    // [Auto-translated] "In single- and multiple-selection question types, each choice option has an ID and display value. This setting specifies which matrix column or panel question should provide the display texts."
    choiceTextsFromQuestion: "I spørsmålstyper med ett eller flere valg har hvert valgalternativ en ID og visningsverdi. Denne innstillingen angir hvilken matrisekolonne eller hvilket panelspørsmål som skal inneholde visningstekstene.",
    // [Auto-translated] "Select to let respondents add their own choices if the desired option isn't available in the dropdown. Custom choices will only be stored temporarily for the duration of the current browser session."
    allowCustomChoices: "Velg dette alternativet for å la respondentene legge til sine egne valg hvis det ønskede alternativet ikke er tilgjengelig i rullegardinlisten. Egendefinerte valg lagres bare midlertidig så lenge den gjeldende nettleserøkten varer.",
    // [Auto-translated] "When selected, users can include additional input in a separate comment box."
    showOtherItem: "Når dette alternativet er valgt, kan brukerne inkludere flere inndata i et eget kommentarfelt.",
    // "Displays each special choice option (\"None\", \"Other\", \"Select All\") on a new line, even when using a multiple-column layout."
    separateSpecialChoices: "Viser hvert spesialvalgalternativ (\"Ingen\", \"Annet\", \"Merk alt\") på en ny linje, selv når du bruker et oppsett med flere kolonner.",
    // [Auto-translated] "Specify the location within the service dataset where the target array of objects is located. Leave empty if the URL already points to the array."
    path: "Angi plasseringen i tjenestedatasettet der målmatrisen med objekter er plassert. La stå tom hvis URL-adressen allerede peker på matrisen.",
    choicesbyurl: {
      // "Enter a uniform property name within the array of objects whose value will be stored as a response in survey results."
      valueName: " "
    },
    // [Auto-translated] "Enter a uniform property name within the array of objects that contains the values you want to display in the choice list."
    titleName: "Skriv inn et ensartet egenskapsnavn i matrisen med objekter som inneholder verdiene du vil vise i valglisten.",
    // [Auto-translated] "Select to allow the service to return an empty response or array."
    allowEmptyResponse: "Velg dette alternativet hvis du vil at tjenesten skal returnere et tomt svar eller en matrise.",
    // [Auto-translated] "Use the magic wand icon to set a conditional rule that determines the visibility of all choice options."
    choicesVisibleIf: "Bruk tryllestavikonet til å angi en betinget regel som bestemmer synligheten til alle valgalternativer.",
    // [Auto-translated] "The left value serves as an item ID used in conditional rules, the right value is displayed to respondents."
    rateValues: "Den venstre verdien fungerer som en vare-ID som brukes i betingede regler, den riktige verdien vises for respondentene.",
    rating: {
      // "\"Auto\" selects between the \"Buttons\" and \"Dropdown\" modes based on the available width. When the width is insufficient to display buttons, the question displays a dropdown."
      displayMode: "\"Auto\" velger mellom \"Knapper\" og \"Dropdown\" -modus basert på tilgjengelig bredde. Når bredden ikke er tilstrekkelig til å vise knapper, viser spørsmålet en rullegardinmeny."
    },
    // [Auto-translated] "Allows you to connect questions that produce results in different formats. When such questions are linked together using a join identifier, this shared property stores selected question values."
    valuePropertyName: "Lar deg koble til spørsmål som gir resultater i forskjellige formater. Når slike spørsmål kobles sammen ved hjelp av en sammenføyningsidentifikator, lagrer denne delte egenskapen valgte spørsmålsverdier.",
    // [Auto-translated] "Select if you want to update the drop-down menu contents to match the search query that a user is typing in the input field."
    searchEnabled: "Velg om du vil oppdatere innholdet på rullegardinmenyen slik at det samsvarer med søket som en bruker skriver inn i inndatafeltet.",
    // [Auto-translated] "A value to save in survey results when respondents give a positive answer."
    valueTrue: "En verdi å spare i undersøkelsesresultater når respondentene gir et positivt svar.",
    // [Auto-translated] "A value to save in survey results when respondents give a negative answer."
    valueFalse: "En verdi å lagre i undersøkelsesresultater når respondentene gir et negativt svar.",
    // [Auto-translated] "It's not recommended that you disable this option as it overrides the Preview image and makes it hard for a user to understand whether the files have been uploaded."
    showPreview: "Det anbefales ikke at du deaktiverer dette alternativet, da det overstyrer forhåndsvisningsbildet og gjør det vanskelig for en bruker å forstå om filene er lastet opp.",
    // [Auto-translated] "Adds a dropdown to each ranked choice to set its position without dragging."
    rankDropdownEnabled: "Legger til en nedtrekksmeny til hvert rangert valg for å sette posisjonen uten å dra.",
    // [Auto-translated] "Enable to rank only selected choices. Users will drag selected items from the choice list to order them within the ranking area."
    selectToRankEnabled: "Aktiver for å rangere bare valgte valg. Brukere vil dra valgte elementer fra valglisten for å sortere dem innenfor rangeringsområdet.",
    // [Auto-translated] "Enter a list of choices that will be suggested to the respondent during input."
    dataList: "Angi en liste over valg som skal foreslås for respondenten under inndata.",
    // [Auto-translated] "The setting only resizes the input fields and doesn't affect the width of the question box."
    inputSize: "Innstillingen endrer bare størrelsen på inndatafeltene og påvirker ikke bredden på spørsmålsboksen.",
    // [Auto-translated] "Sets consistent width for all item labels. Accepts CSS values (px, %, in, pt, etc.)."
    itemTitleWidth: "Angir konsekvent bredde for alle vareetiketter. Godtar CSS-verdier (px, %, in, pt, etc.).",
    // "Select how to align input value within the field. The default setting \"Auto\" aligns the input value to the right if currency or numeric masking is applied and to the left if not."
    inputTextAlignment: "Velg hvordan du vil justere inndataverdien i feltet. Standardinnstillingen \"Auto\" justerer inngangsverdien til høyre hvis valuta eller numerisk maskering brukes, og til venstre hvis ikke.",
    // [Auto-translated] "Serves as a substitute when the image cannot be displayed on a user's device and for accessibility purposes."
    altText: "Fungerer som en erstatning når bildet ikke kan vises på en brukers enhet og av tilgjengelighetshensyn.",
    // "Defines the color of the selected emoji when the Rating icon type is set to \"Smileys\". Choose between: \"Default\" - the selected emoji appears in default survey color; \"Scale\" - the selected emoji inherits color from the rating scale."
    rateColorMode: "Definerer fargen på den valgte emojien når Vurdering-ikontypen er satt til \"Smileys\". Velg mellom: \"Standard\" - den valgte emojien vises i standard undersøkelsesfarge; \"Skala\" - den valgte emojien arver farge fra vurderingsskalaen.",
    expression: {
      // "An expression ID that is not visible to respondents."
      name: "En uttrykks-ID som ikke er synlig for respondentene.",
      // "Type an expression subtitle."
      description: "Skriv inn en undertittel for uttrykk.",
      // "An expression can include basic calculations (`{q1_id} + {q2_id}`), conditions (`{age} > 60`), and functions ('iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc.)."
      expression: "Et uttrykk kan inneholde grunnleggende beregninger ('{q1_id} + {q2_id}'), betingelser ('{alder} > 60') og funksjoner ('iif()', 'today()', 'age()', 'min()', 'max()', 'avg()', etc.)."
    },
    // "Select to store the \"Other\" option value as a separate property in survey results."
    storeOthersAsComment: "Velg dette alternativet hvis du vil lagre alternativverdien «Annet» som en egen egenskap i undersøkelsesresultatene.",
    // [Auto-translated] "Use {0} as a placeholder for the actual value."
    format: "Bruk {0} som plassholder for den faktiske verdien.",
    // [Auto-translated] "Select \"Custom\" to add your own file extensions on top of the predefined categories."
    acceptedCategories: "Velg \"Custom\" for å legge til dine egne filendelser oppå de forhåndsdefinerte kategoriene.",
    // [Auto-translated] "Enter file extensions separated by commas (e.g., .csv, .xml)."
    acceptedTypes: "Skriv inn filendelser adskilt av kommaer (f.eks. .csv, .xml).",
    // [Auto-translated] "Arranges choice options in a multi-column layout. When set to 0, the options are displayed in a single line. Applies only to columns with \"Cell input type\" set to Radio Button Group or Checkboxes."
    columnColCount: "Ordner valgalternativer i et oppsett med flere kolonner. Når den er satt til 0, vises alternativene på én enkelt linje. Gjelder bare for kolonner med \"Celleinndatatype\" satt til Alternativknappgruppe eller avkrysningsbokser.",
    // [Auto-translated] "Select the data type that the user's browser can retrieve. This data is sourced either from past values entered by the user or from pre-configured values if any have been saved by the user for autocompletion."
    autocomplete: "Velg datatypen som brukerens nettleser kan hente. Disse dataene hentes enten fra tidligere verdier som er angitt av brukeren, eller fra forhåndskonfigurerte verdier hvis noen er lagret av brukeren for automatisk fullføring.",
    // "Applies when \"File source type\" is \"Local file\" or when camera is unavailable"
    filePlaceholder: "Gjelder når \"Kildetype\" er \"Lokale filer\" eller når kameraet er utilgjengelig",
    // "Applies when \"File source type\" is \"Camera\"."
    photoPlaceholder: "Gjelder når \"Kildetype\" er \"Kamera\".",
    // "Applies when \"File source type\" is \"Local file or camera\"."
    fileOrPhotoPlaceholder: "Gjelder når \"Kildetype\" er \"Lokale filer eller kamera\".",
    // "Arranges choice options in a multi-column layout. When set to 0, the options are displayed in a single line."
    colCount: "Ordner valgalternativer i et oppsett med flere kolonner. Når den er satt til 0, vises alternativene på én enkelt linje.",
    multipletext: {
      // [Auto-translated] "Arranges text boxes in a multi-column layout."
      colCount: "Ordner tekstbokser i et oppsett med flere kolonner."
    },
    masksettings: {
      // "Select if you want to store the question value with an applied mask in survey results."
      saveMaskedValue: "Velg om du vil lagre spørsmålsverdien med en brukt maske i evalueringsresultatene."
    },
    regionalformat: {
      // [Auto-translated] "A region whose formats apply to date-time, numeric, and currency input masks. If not specified, the survey language is used."
      locale: "Et område hvis formater gjelder for dato-tid, numeriske og valuta-inndatamasker. Hvis ikke spesifisert, brukes undersøkelsesspråket.",
      // [Auto-translated] "Overrides the region's date format used in input masks. The pattern can contain separator characters and the following placeholders:<br>`m` - Month number.<br>`mm` - Month number, with a leading zero for single-digit values.<br>`d` - Day of the month.<br>`dd` - Day of the month, with a leading zero for single-digit values.<br>`yy` - The last two digits of the year.<br>`yyyy` - Four-digit year."
      datePattern: "Overstyrer regionens datoformat som brukes i inngangsmasker. Mønsteret kan inneholde separatortegn og følgende plassholdere: <br>'m' - Månedsnummer.<br> 'mm' - Månedsnummer, med en ledende null for ensifrede verdier. <br>'d' - Månedsdag. <br>'dd' - Månedsdag, med en innledende null for ensifrede verdier. <br>'yy' - De to siste sifrene i året. <br>'yyyy' - Firesifret år.",
      // [Auto-translated] "Overrides the region's time format used in input masks. The pattern can contain separator characters and the following placeholders:<br>`H` - Hours in 24-hour format.<br>`HH` - Hours in 24-hour format, with a leading zero for single-digit values.<br>`h` - Hours in 12-hour format.<br>`hh` - Hours in 12-hour format, with a leading zero for single-digit values.<br>`MM` - Minutes.<br>`ss` - Seconds.<br>`TT` - 12-hour clock period in uppercase (AM/PM).<br>`tt` - 12-hour clock period in lowercase (am/pm)."
      timePattern: "Overstyrer regionens tidsformat brukt i inngangsmasker. Mønsteret kan inneholde separatortegn og følgende plassholdere: <br>'H' - Timer i 24-timers format.<br> 'HH' - Timer i 24-timers format, med en ledende null for ensifrede verdier. <br>'h' - Timer i 12-timers format. <br>'hh' - Timer i 12-timers format, med en ledende null for ensifrede verdier. <br>'MM' - Minutter. <br>'ss' - Sekunder. <br>'TT' - 12-timers klokkeperiode i store bokstaver (AM/PM). <br>'tt' - 12-timers klokkeperiode med små bokstaver (AM/PM).",
      // [Auto-translated] "Overrides the symbol the region uses to separate the fractional part from the integer part of a displayed number in input masks."
      decimalSeparator: "Overstyrer symbolet regionen bruker for å skille den brøkdelen fra heltallsdelen av et vist tall i inndatamasker.",
      // [Auto-translated] "Overrides the symbol the region uses to separate the digits of a large number into groups of three in input masks."
      thousandsSeparator: "Overstyrer symbolet regionen bruker for å dele sifrene til et stort tall i grupper på tre i inngangsmasker.",
      // [Auto-translated] "Overrides the region's currency symbol or code used in input masks."
      currencySymbol: "Overstyrer regionens valutasymbol eller kode brukt i input-masker.",
      // [Auto-translated] "Overrides the region's currency pattern used in input masks. The pattern can contain the following placeholders:<br>`@` - Currency symbol or code.<br>`#` - Number.<br>`-` - Position of the minus sign in negative values (if omitted, the minus sign is placed at the beginning)."
      currencyPattern: "Overstyrer regionens valutamønster brukt i inndata-masker. Mønsteret kan inneholde følgende plassholdere: <br>'@' - Valutasymbol eller kode.<br> '#' - Tall. <br>'-' - Posisjon for minustegnet i negative verdier (hvis det utelates, plasseres minustegnet i begynnelsen)."
    },
    patternmask: {
      // "The pattern can contain string literals and the following placeholders: `9` - for a digit; `a` - for an upper- or lower-case letter; `#` - for a digit or an upper- or lower-case letter. Use backslash `\\` to escape a character."
      pattern: "Mønsteret kan inneholde strenglitteraler og følgende plassholdere: '9' - for et siffer; 'a' - for en stor eller liten bokstav; '#' - for et siffer eller en stor eller liten bokstav. Bruk omvendt skråstrek '\\' for å unnslippe et tegn."
    },
    datetimemask: {
      // "The pattern can contain separator characters and the following placeholders:<br>`m` - Month number.<br>`mm` - Month number, with leading zero for single-digit values.<br>`d` - Day of the month.<br>`dd` - Day of the month, with leading zero for single-digit values.<br>`yy` - The last two digits of the year.<br>`yyyy` - Four-digit year.<br>`H` - Hours in 24-hour format.<br>`HH` - Hours in 24-hour format, with leading zero for single-digit values.<br>`h` - Hours in 12-hour format.<br>`hh` - Hours in 12-hour format, with leading zero for single-digit values.<br>`MM` - Minutes.<br>`ss` - Seconds.<br>`TT` - 12-hour clock period in upper case (AM/PM).<br>`tt` - 12-hour clock period in lower case (am/pm)."
      pattern: "Mønsteret kan inneholde skilletegn og følgende plassholdere:<br>'m' – Månedsnummer.<br>'mm' - Månedsnummer, med foranstilt null for ensifrede verdier. <br>'d' - Dag i måneden. <br>'dd' - Dagen i måneden, med foranstilt null for ensifrede verdier. <br>'yy' - De to siste sifrene i året. <br>'yyyy' - Firesifret år. <br>'H' - Timer i 24-timers format. <br>'HH' - Timer i 24-timers format, med foranstilt null for ensifrede verdier. <br>'h' - Timer i 12-timers format. <br>'hh' - Timer i 12-timers format, med ledende null for ensifrede verdier. <br>'MM' - minutter. <br>'ss' - Sekunder. <br>'TT' - 12-timers klokkeperiode med store bokstaver (AM / PM). <br>'TT' - 12-timers klokkeperiode med små bokstaver (AM / PM)."
    },
    numericmask: {
      // "A symbol used to separate the fractional part from the integer part of a displayed number."
      decimalSeparator: "Et symbol som brukes til å skille brøkdelen fra heltallsdelen av et tall som vises.",
      // "A symbol used to separate the digits of a large number into groups of three."
      thousandsSeparator: "Et symbol som brukes til å skille sifrene i et stort tall i grupper på tre.",
      // "Limits how many digits to retain after the decimal point for a displayed number."
      precision: "Begrenser hvor mange sifre som skal beholdes etter desimaltegnet for et tall som vises.",
      // [Auto-translated] "Displays trailing zeros in the fractional part up to the specified precision. For example, with a precision of 2, an input value of 1.2 is displayed as 1.20."
      showTrailingZeros: "Viser etterfølgende nuller i den brøkdelen opp til spesifisert presisjon. For eksempel, med presisjon på 2, vises en inngangsverdi på 1,2 som 1,20."
    },
    currencymask: {
      // [Auto-translated] "A currency symbol or code displayed with the value. The region's symbol is used by default. Clear this property to display no symbol."
      currencySymbol: "Et valutasymbol eller kode vises med verdien. Regionens symbol brukes som standard. Fjern denne egenskapen for å vise noe symbol.",
      // [Auto-translated] "Specifies the positions of the number, currency symbol, and minus sign. The pattern can contain the following placeholders:<br>`@` - Currency symbol or code.<br>`#` - Number.<br>`-` - Position of the minus sign in negative values (if omitted, the minus sign is placed at the beginning)."
      currencyPattern: "Angir posisjonene til tallet, valutasymbolet og minustegnet. Mønsteret kan inneholde følgende plassholdere: <br>'@' - Valutasymbol eller kode.<br> '#' - Tall. <br>'-' - Posisjonen til minustegnet i negative verdier (hvis utelatt, plasseres minustegnet i begynnelsen)."
    },
    theme: {
      // "This setting applies only to questions outside of a panel."
      isPanelless: "Denne innstillingen gjelder bare for spørsmål utenfor et panel.",
      // "Sets a supplementary color that highlights key survey elements."
      primaryColor: "Angir en tilleggsfarge som uthever viktige undersøkelseselementer.",
      // "Adjusts the transparency of panels and question boxes relative to the survey background."
      panelBackgroundTransparency: "Justerer gjennomsiktigheten til paneler og spørsmålsbokser i forhold til evalueringsbakgrunnen.",
      // "Adjusts the transparency of input elements relative to the survey background."
      questionBackgroundTransparency: "Justerer gjennomsiktigheten til inndataelementer i forhold til evalueringsbakgrunnen.",
      // "Sets the corner radius for all rectangular elements. Enable the Advanced Mode if you want to set individual corner radius values for input elements or panels and question boxes."
      cornerRadius: "Angir hjørneradiusen for alle rektangulære elementer. Aktiver avansert modus hvis du vil angi individuelle hjørneradiusverdier for inndataelementer eller paneler og spørsmålsbokser.",
      // [Auto-translated] "Sets the main background color of the survey."
      "--sjs2-color-utility-surface-survey": "Setter hovedfargen på bakgrunnen i undersøkelsen."
    },
    header: {
      // "The \"Same as container\" option auto-adjusts the header content area width to fit into the HTML element the survey is placed in."
      inheritWidthFrom: "Alternativet \"Samme som beholder\" justerer automatisk bredden på overskriftsinnholdsområdet slik at det passer inn i HTML-elementet undersøkelsen er plassert i.",
      // [Auto-translated] "The width of the header area that contains the survey title and description, measured in pixels."
      textAreaWidth: "Bredden på overskriftsområdet som inneholder evalueringstittelen og beskrivelsen, målt i piksler.",
      // [Auto-translated] "When enabled, the top of the survey overlays the bottom of the header."
      overlapEnabled: "Når den er aktivert, overlapper toppen av evalueringen bunnen av overskriften.",
      // [Auto-translated] "When set to 0, the height is calculated automatically to accommodate the header's content."
      mobileHeight: "Når den er satt til 0, beregnes høyden automatisk for å få plass til overskriftens innhold."
    },
    // "The \"Same as container\" option auto-adjusts the progress bar area width to fit into the HTML element the survey is placed in."
    progressBarInheritWidthFrom: "Alternativet \"Samme som beholder\" justerer automatisk fremdriftslinjens områdebredde slik at den passer inn i HTML-elementet undersøkelsen er plassert i.",
    // [Auto-translated] "Used when the 'Survey layout' is set to 'Single input field per page'. In this layout, the matrix is split so that each input field appears on a separate page. Use the {rowIndex} placeholder to insert auto numbering, {rowTitle} or {rowName} to reference the row's title or ID, and {row.columnid} to include the value of a specific matrix column."
    singleInputTitleTemplate: "Brukes når 'Undersøkelsesoppsett' er satt til 'Enkelt inndatafelt per side'. I dette oppsettet er matrisen delt slik at hvert inndatafelt vises på en egen side. Bruk plassholderen {rowIndex} til å sette inn automatisk nummerering, {rowTitle} eller {rowName} for å referere til radens tittel eller ID, og {row.columnid} for å inkludere verdien for en bestemt matrisekolonne."
  },
  // Properties
  p: {
    title: {
      // [Auto-translated] "title"
      name: "Tittel",
      // "Leave it empty, if it is the same as 'Name'"
      title: "La den være tom, dersom den skal være samme som navnet"
    },
    // [Auto-translated] "Allow multiple selection"
    multiSelect: "Tillat flere valg",
    // [Auto-translated] "Show image and video captions"
    showLabel: "Vis bilde- og videotekster",
    // [Auto-translated] "Swap the order of Yes and No"
    swapOrder: "Bytte rekkefølgen på Ja og Nei",
    // [Auto-translated] "Value"
    value: "Verdi",
    // [Auto-translated] "Tab alignment"
    tabAlign: "Justering av tabulatorer",
    // [Auto-translated] "File source type"
    sourceType: "Type filkilde",
    // [Auto-translated] "Default camera"
    cameraFacingMode: "Standardkamera",
    // [Auto-translated] "Fit to container"
    fitToContainer: "Tilpass til container",
    // [Auto-translated] "Set value expression"
    setValueExpression: "Angi verdiuttrykk",
    // "Description"
    description: "description", // Auto-generated string
    // [Auto-translated] "Logo fit"
    logoFit: "Logo passform",
    // [Auto-translated] "Pages"
    pages: "Sider", // Auto-generated string
    // [Auto-translated] "Questions"
    questions: "Spørsmål", // Auto-generated string
    // "Triggers"
    triggers: "triggers",
    // [Auto-translated] "Custom variables"
    calculatedValues: "Egendefinerte variabler",
    // [Auto-translated] "Survey id"
    surveyId: "Undersøkelses-ID", // Auto-generated string
    // [Auto-translated] "Survey post id"
    surveyPostId: "Post-ID for undersøkelse", // Auto-generated string
    // [Auto-translated] "Survey show data saving"
    surveyShowDataSaving: "Undersøkelse viser datalagring", // Auto-generated string
    // [Auto-translated] "Question description alignment"
    questionDescriptionLocation: "Justering av spørsmålsbeskrivelse",
    // [Auto-translated] "Progress bar type"
    progressBarType: "Type fremdriftsindikator", // Auto-generated string
    // [Auto-translated] "Show table of contents (TOC)"
    showTOC: "Vis innholdsfortegnelse (TOC)",
    // [Auto-translated] "TOC alignment"
    tocLocation: "Justering av innholdsfortegnelse",
    // [Auto-translated] "Question title pattern"
    questionTitlePattern: "Mønster for spørsmålstittel", // Auto-generated string
    // [Auto-translated] "Survey width mode"
    widthMode: "Modus for undersøkelsesbredde",
    // [Auto-translated] "Show brand info"
    showBrandInfo: "Vis merkeinformasjon", // Auto-generated string
    // [Auto-translated] "Use display values in dynamic texts"
    useDisplayValuesInDynamicTexts: "Bruke visningsverdier i dynamiske tekster",
    // "Visible if"
    visibleIf: "visibleIf", // Auto-generated string
    // [Auto-translated] "Default value expression"
    defaultValueExpression: "Uttrykk for standardverdi",
    // "Required if"
    requiredIf: "requiredIf", // Auto-generated string
    // [Auto-translated] "Reset value if"
    resetValueIf: "Tilbakestill verdien hvis",
    // [Auto-translated] "Set value if"
    setValueIf: "Angi verdi hvis",
    // "Validation rules"
    validators: "validators",
    // [Auto-translated] "Bindings"
    bindings: "Bindinger", // Auto-generated string
    // [Auto-translated] "Render as"
    renderAs: "Gjengi som", // Auto-generated string
    // [Auto-translated] "Attach original items"
    attachData: "Legg ved originale elementer", // Auto-generated string
    // "Choices"
    choices: "choices",
    // "Choices by url"
    choicesByUrl: "choicesByUrl", // Auto-generated string
    // "Currency"
    currency: "currency", // Auto-generated string
    // [Auto-translated] "Cell hint"
    cellHint: "Celle hint", // Auto-generated string
    // [Auto-translated] "Total maximum fraction digits"
    totalMaximumFractionDigits: "Totalt maksimum antall sifre i brøk", // Auto-generated string
    // [Auto-translated] "Total minimum fraction digits"
    totalMinimumFractionDigits: "Totalt antall minimumssifre i brøk", // Auto-generated string
    // "Columns"
    columns: "columns", // Auto-generated string
    // [Auto-translated] "Detail elements"
    detailElements: "Detaljelementer", // Auto-generated string
    // [Auto-translated] "Allow adaptive actions"
    allowAdaptiveActions: "Tillat adaptive handlinger", // Auto-generated string
    // "Default row value"
    defaultRowValue: "defaultRowValue", // Auto-generated string
    // [Auto-translated] "Auto-expand new row details"
    detailPanelShowOnAdding: "Utvid nye raddetaljer automatisk",
    // [Auto-translated] "Choices lazy load enabled"
    choicesLazyLoadEnabled: "Valg lat belastning aktivert", // Auto-generated string
    // [Auto-translated] "Choices lazy load page size"
    choicesLazyLoadPageSize: "Valg lat lastesidestørrelse", // Auto-generated string
    // [Auto-translated] "Input field component"
    inputFieldComponent: "Komponent for inntastingsfelt", // Auto-generated string
    // [Auto-translated] "Item component"
    itemComponent: "Element komponent", // Auto-generated string
    // [Auto-translated] "Min"
    min: "Min", // Auto-generated string
    // [Auto-translated] "Max"
    max: "Maks", // Auto-generated string
    // [Auto-translated] "Min value expression"
    minValueExpression: "Mitt verdiuttrykk", // Auto-generated string
    // [Auto-translated] "Max value expression"
    maxValueExpression: "Uttrykk med maksverdi", // Auto-generated string
    // [Auto-translated] "Step"
    step: "Skritt", // Auto-generated string
    // [Auto-translated] "Items for auto-suggest"
    dataList: "Elementer for automatisk forslag",
    // "Input field width (in characters)"
    inputSize: "inputSize",
    // [Auto-translated] "Item label width"
    itemTitleWidth: "Bredde på vareetikett",
    // [Auto-translated] "Input value alignment"
    inputTextAlignment: "Justering av inngangsverdi",
    // [Auto-translated] "Elements"
    elements: "Elementer", // Auto-generated string
    // [Auto-translated] "Content"
    content: "Innhold", // Auto-generated string
    // [Auto-translated] "Navigation title"
    navigationTitle: "Navigasjon tittel", // Auto-generated string
    // [Auto-translated] "Navigation description"
    navigationDescription: "Beskrivelse av navigasjon", // Auto-generated string
    // [Auto-translated] "Long tap"
    longTap: "Langt trykk", // Auto-generated string
    // [Auto-translated] "Expand input field dynamically"
    autoGrow: "Utvide inndatafeltet dynamisk",
    // [Auto-translated] "Enable resize handle"
    allowResize: "Aktiver størrelseshåndtak",
    // [Auto-translated] "Accept carriage return"
    acceptCarriageReturn: "Godta retur av frakt", // Auto-generated string
    // [Auto-translated] "Display mode"
    displayMode: "Visningsmodus",
    // [Auto-translated] "Rate type"
    rateType: "Type sats", // Auto-generated string
    // "Label"
    label: "label", // Auto-generated string
    // [Auto-translated] "Content mode"
    contentMode: "Innhold-modus",
    // [Auto-translated] "Image and thumbnail fit"
    imageFit: "Bilde og miniatyrbilde passer",
    // [Auto-translated] "Alt text"
    altText: "Alternativ tekst",
    // [Auto-translated] "Height"
    height: "Høyde", // Auto-generated string
    // [Auto-translated] "Height on smartphones"
    mobileHeight: "Høyde på smarttelefoner",
    // [Auto-translated] "Pen color"
    penColor: "Farge på penn", // Auto-generated string
    // [Auto-translated] "Background color"
    backgroundColor: "Bakgrunnsfarge",
    // [Auto-translated] "Template elements"
    templateElements: "Mal elementer", // Auto-generated string
    // [Auto-translated] "Operator"
    operator: "Operatør", // Auto-generated string
    // [Auto-translated] "Is variable"
    isVariable: "Er variabel", // Auto-generated string
    // [Auto-translated] "Run expression"
    runExpression: "Kjør uttrykk", // Auto-generated string
    // [Auto-translated] "Show caption"
    showCaption: "Vis bildetekst", // Auto-generated string
    // [Auto-translated] "Icon name"
    iconName: "Navn på ikon", // Auto-generated string
    // [Auto-translated] "Icon size"
    iconSize: "Ikon størrelse", // Auto-generated string
    // [Auto-translated] "Precision"
    precision: "Presisjon", // Auto-generated string
    // [Auto-translated] "Matrix drag handle area"
    matrixDragHandleArea: "Område for drahåndtak for matrise", // Auto-generated string
    // [Auto-translated] "Background image"
    backgroundImage: "Bakgrunnsbilde",
    // [Auto-translated] "Background image fit"
    backgroundImageFit: "Tilpasning til bakgrunnsbilde", // Auto-generated string
    // [Auto-translated] "Background image attachment"
    backgroundImageAttachment: "Vedlegg til bakgrunnsbilde", // Auto-generated string
    // [Auto-translated] "Background opacity"
    backgroundOpacity: "Ugjennomsiktighet i bakgrunnen", // Auto-generated string
    // [Auto-translated] "Enable rank dropdown"
    rankDropdownEnabled: "Aktiver rangeringsnedtrekksmeny",
    // [Auto-translated] "Allow selective ranking"
    selectToRankEnabled: "Tillat selektiv rangering",
    // [Auto-translated] "Ranking area alignment"
    selectToRankAreasLayout: "Justering av rangeringsområde",
    // [Auto-translated] "Text to show if all options are selected"
    selectToRankEmptyRankedAreaText: "Tekst som skal vises hvis alle alternativene er valgt",
    // [Auto-translated] "Placeholder text for the ranking area"
    selectToRankEmptyUnrankedAreaText: "Plassholdertekst for rangeringsområdet",
    // [Auto-translated] "Allow camera access"
    allowCameraAccess: "Tillat kameratilgang", // Auto-generated string
    // [Auto-translated] "Rating icon color mode"
    scaleColorMode: "Fargemodus for vurderingsikon",
    // [Auto-translated] "Smileys color scheme"
    rateColorMode: "Smilefjes fargevalg",
    // [Auto-translated] "Copy display value"
    copyDisplayValue: "Kopier visningsverdi", // Auto-generated string
    // [Auto-translated] "Column span"
    effectiveColSpan: "Spaltespenn",
    // [Auto-translated] "Progress bar area width"
    progressBarInheritWidthFrom: "Bredde på fremdriftslinjeområde",
    // [Auto-translated] "Theme name"
    themeName: "Tema navn"
  },
  theme: {
    // "Advanced mode"
    advancedMode: "Avansert modus",
    // "Page"
    pageTitle: "Skrift for sidetittel",
    // "Question box"
    questionTitle: "Spørsmål tittel skrift",
    // "Input element"
    editorPanel: "Inndata-element",
    // [Auto-translated] "Lines"
    lines: "Linjer",
    // [Auto-translated] "Default"
    primaryDefaultColor: "Standard",
    // [Auto-translated] "Hover"
    primaryDarkColor: "Sveve",
    // [Auto-translated] "Selected"
    primaryLightColor: "Utvalgt",
    // "Corner radius"
    cornerRadius: "Hjørne radius",
    // [Auto-translated] "Default background"
    backcolor: "Standard bakgrunn",
    // [Auto-translated] "Hover background"
    hovercolor: "Pekerfølsom bakgrunn",
    // [Auto-translated] "Font color"
    fontColor: "Skriftfarge",
    // [Auto-translated] "Background color"
    backgroundColor: "Bakgrunnsfarge",
    // [Auto-translated] "Default color"
    primaryForecolor: "Standardfarge",
    // [Auto-translated] "Disabled color"
    primaryForecolorLight: "Deaktivert farge",
    // [Auto-translated] "Darker"
    borderDefault: "Mørkere",
    // [Auto-translated] "Lighter"
    borderLight: "Lekter",
    // [Auto-translated] "Font family"
    fontFamily: "Skriftfamilie",
    // [Auto-translated] "Regular"
    fontWeightRegular: "Regelmessig",
    // [Auto-translated] "Heavy"
    fontWeightHeavy: "Tung",
    // [Auto-translated] "Semi-bold"
    fontWeightSemiBold: "Halvmodig",
    // [Auto-translated] "Bold"
    fontWeightBold: "Fet",
    // [Auto-translated] "Color"
    color: "Farge",
    // [Auto-translated] "Placeholder color"
    placeholderColor: "Plassholderfarge",
    // [Auto-translated] "Size"
    size: "Størrelse",
    // [Auto-translated] "Line height"
    lineHeight: "Linjehøyde",
    // [Auto-translated] "Opacity"
    opacity: "Ugjennomsiktighet",
    // [Auto-translated] "X"
    boxShadowX: "X",
    // [Auto-translated] "Y"
    boxShadowY: "Y",
    // [Auto-translated] "Add Shadow Effect"
    boxShadowAddRule: "Legg til skyggeeffekt",
    // [Auto-translated] "Blur"
    boxShadowBlur: "Dimme",
    // [Auto-translated] "Spread"
    boxShadowSpread: "Spredning",
    // [Auto-translated] "Drop"
    boxShadowDrop: "Dråpe",
    // [Auto-translated] "Inner"
    boxShadowInner: "Indre",
    names: {
      // [Auto-translated] "Default"
      default: "Standard",
      // [Auto-translated] "Contrast"
      contrast: "Kontrast",
      // [Auto-translated] "Borderless"
      borderless: "Kantløse",
      // [Auto-translated] "Flat"
      flat: "Flat",
      // [Auto-translated] "Plain"
      plain: "Slette",
      // [Auto-translated] "Soft"
      soft: "Myk",
      // [Auto-translated] "3D"
      threedimensional: ".3D",
      // [Auto-translated] "Monochrome"
      monochrome: "Monokrom"
    },
    colors: {
      // [Auto-translated] "Teal"
      teal: "Teal",
      // [Auto-translated] "Blue"
      blue: "Blå",
      // [Auto-translated] "Purple"
      purple: "Lilla",
      // [Auto-translated] "Orchid"
      orchid: "Orkidé",
      // [Auto-translated] "Tulip"
      tulip: "Tulipan",
      // [Auto-translated] "Brown"
      brown: "Brun",
      // [Auto-translated] "Green"
      green: "Grønn",
      // [Auto-translated] "Gray"
      gray: "Grå"
    }
  },
  creatortheme: {
    // [Auto-translated] "Primary"
    "--sjs-primary-background-500": "Primær",
    // [Auto-translated] "Secondary"
    "--sjs-secondary-background-500": "Sekundær",
    // [Auto-translated] "UI elements"
    userInterfaceBaseUnit: "Elementer i brukergrensesnittet",
    // [Auto-translated] "Font"
    fontScale: "Font",
    names: {

    }
  },
  preset: {
    names: {
      // [Auto-translated] "Basic"
      basic: "Grunnleggende",
      // [Auto-translated] "Advanced"
      advanced: "Avansert",
      // [Auto-translated] "Expert"
      expert: "Ekspert"
    },
    // [Auto-translated] "Preset applied"
    presetApplied: "Forhåndsinnstilling anvendt"
  },
  // Results of survey-core/linter, shown in the JSON tab. A message key is composed as
  linter: {
    // [Auto-translated] "Line: {0}. "
    lineNumber: "Linje: {0}.", // {0} 1-based line number, prefixes an entry of the error list
    fixes: {
      "choices/dead-source": {
        // [Auto-translated] "Use the suggested name"
        setName: "Bruk det foreslåtte navnet"
      },
      "choices/duplicate": {
        // [Auto-translated] "Remove the repeated item"
        removeItem: "Fjern det gjentatte elementet"
      },
      "element/unknown-type": {
        // [Auto-translated] "Use the suggested type"
        setType: "Bruk den foreslåtte typen"
      },
      "expression/unknown-function": {
        // [Auto-translated] "Use the suggested function"
        renameFunction: "Bruk den foreslåtte funksjonen"
      },
      "mask/mismatch": {
        // [Auto-translated] "Use the suggested mask"
        setMaskType: "Bruk den foreslåtte masken"
      },
      "name/duplicate": {
        // [Auto-translated] "Give the element a free name"
        renameElement: "Gi elementet et fritt navn"
      },
      "name/reserved": {
        // [Auto-translated] "Give the element a free name"
        renameElement: "Gi elementet et fritt navn"
      },
      "property/dead": {
        // [Auto-translated] "Remove the property"
        removeKey: "Fjern eiendommen"
      },
      "property/invalid-value": {
        // [Auto-translated] "Use the nearest allowed value"
        clampToRange: "Bruk nærmeste tillatte verdi",
        // [Auto-translated] "Remove the property"
        removeKey: "Fjern eiendommen",
        // [Auto-translated] "Use the suggested value"
        useAllowedValue: "Bruk den foreslåtte verdien"
      },
      "property/not-an-array": {
        // [Auto-translated] "Turn the value into a list"
        wrapInArray: "Gjør verdien om til en liste"
      },
      "property/required": {
        // [Auto-translated] "Give the element a name"
        setName: "Gi grunnstoffet et navn"
      },
      "property/unknown": {
        // [Auto-translated] "Remove the property"
        removeKey: "Fjern eiendommen",
        // [Auto-translated] "Rename the property"
        renameKey: "Gi eiendommen nytt navn"
      },
      "reference/unknown": {
        // [Auto-translated] "Use the suggested name"
        renameReference: "Bruk det foreslåtte navnet",
        // [Auto-translated] "Use the suggested name"
        setKeyName: "Bruk det foreslåtte navnet"
      },
      "trigger/unknown-target": {
        // [Auto-translated] "Use the suggested name"
        setName: "Bruk det foreslåtte navnet"
      },
      "trigger/unknown-type": {
        // [Auto-translated] "Use the suggested type"
        setType: "Bruk den foreslåtte typen"
      },
      "validator/unknown-type": {
        // [Auto-translated] "Use the suggested type"
        setType: "Bruk den foreslåtte typen"
      }
    },
    messages: {
      "expression/syntax": {
        // [Auto-translated] "The expression \"{expression}\" cannot be parsed."
        unparsable: "Uttrykket \"{uttrykk}\" kan ikke tolkes."
      },
      "reference/unknown": {
        // [Auto-translated] "\"{name}\" is not found - no question, panel, page, calculated value, or variable with that name exists."
        notFound: "\"{name}\" finnes ikke – ingen spørsmål, rute, side, beregnet verdi eller variabel med det navnet eksisterer.",
        // [Auto-translated] "\"{segment}\" is not found in {containerType} \"{root}\" (reference: {name})."
        inContainer: "\"{segment}\" finnes ikke i {containerType} \"{root}\" (referanse: {name}).",
        // [Auto-translated] "\"{segment}\" is not found in the \"{scopePrefix}\" scope (reference: {name})."
        scopedUnknown: "\"{segment}\" finnes ikke i \"{scopePrefix}\"-omfanget (referanse: {name}).",
        // [Auto-translated] "The keyName of \"{name}\" names \"{key}\" - \"{name}\" has no {keyNoun} with that name, so duplicate-key validation never runs."
        keyNameNotFound: "Nøkkelnavnet til \"{name}\" nevner \"{key}\" - \"{name}\" har ingen {keyNoun} med det navnet, så validering av duplikatnøkkel kjører aldri.",
        // [Auto-translated] "\"{name}\" is not found."
        functionArgNotFound: "\"{name}\" finnes ikke."
      },
      "reference/self": {
        // [Auto-translated] "The {prop} of \"{name}\" references the element itself (reference: {reference})."
        selfReference: "{prop} i \"{name}\" refererer til selve elementet (referanse: {reference})."
      },
      "name/duplicate": {
        // [Auto-translated] "The name \"{name}\" is duplicated."
        elementNames: "Navnet \"{name}\" er duplisert.",
        // [Auto-translated] "The calculated value name \"{name}\" is already used by another calculated value."
        calculatedValueNames: "Det beregnede verdinavnet \"{name}\" brukes allerede av en annen beregnet verdi.",
        // [Auto-translated] "The calculated value \"{name}\" shares its name with another element, so one of them shadows the other."
        calculatedValueShadowsElement: "Den beregnede verdien \"{navn}\" deler navn med et annet element, så ett av dem skygger det andre."
      },
      "name/shadowing": {
        // [Auto-translated] "The {nameKindText} \"{name}\" of this {ownerText} is also the built-in survey variable {{builtIn}} - the survey answers {{name}} first, so this one is unreachable in expressions."
        builtInVariable: "{nameKindText} \"{name}\" til denne {ownerText} er også den innebygde survey-variabelen {{builtIn}} – surveyen svarer først på {{name}}, så denne er utilgjengelig i uttrykk.",
        // [Auto-translated] "The valueName \"{valueName}\" of \"{name}\" shares the value of {otherType} \"{otherName}\", which has no valueName of its own - \"{otherName}\" treats the fields \"{name}\" adds as unknown, and clearIncorrectValues() deletes them. Set its valueName to \"{valueName}\" too."
        valueNameShadowsElement: "ValueName \"{valueName}\" av \"{name}\" deler verdien {otherType} \"{otherName}\", som ikke har noen egen verdiName – \"{otherName}\" behandler feltene \"{name}\" legger til som ukjent, og clearIncorrectValues() sletter dem. Sett også valueName til \"{valueName}\".",
        // [Auto-translated] "The row \"{key}\" of matrixdropdown \"{otherName}\" is also {sharedKeyText} \"{name}\" sharing its value - a cell object and a single value cannot both live under one key; the runtime keeps one and deletes the other."
        dropdownRowConflict: "Raden \"{key}\" i matrixdropdown-menyen \"{otherName}\" er også {sharedKeyText} \"{name}\" som deler sin verdi – et celleobjekt og en enkelt verdi kan ikke begge ligge under én nøkkel; kjøretiden beholder den ene og sletter den andre.",
        // [Auto-translated] "The {type} \"{name}\" shares the data key \"{dataKey}\" with {otherType} \"{otherName}\" - it keeps {shapeText} there, while \"{otherName}\" keeps {otherShapeText}; one cannot hold the other's value, so clearIncorrectValues() deletes it."
        valueShapeConflict: "{type} \"{name}\" deler datanøkkelen \"{dataKey}\" med {otherType} \"{otherName}\" – den beholder {shapeText} der, mens \"{otherName}\" beholder {otherShapeText}; én kan ikke holde den andres verdi, så clearIncorrectValues() sletter den.",
        // [Auto-translated] "The data key \"{dataName}\" is also the comment key of \"{base}\" (its data key plus \"{suffix}\") - one write silently overwrites the other."
        commentKeyCollision: "Datanøkkelen \"{dataName}\" er også kommentarnøkkelen til \"{base}\" (dens datanøkkel pluss \"{suffix}\") – den ene skrivingen overskriver stille den andre.",
        // [Auto-translated] "The data key \"{dataName}\" is also the totals key of \"{base}\" (its data key plus \"{suffix}\") - one write silently overwrites the other."
        totalKeyCollision: "Datanøkkelen \"{dataName}\" er også totalnøkkelen til \"{base}\" (dens datanøkkel pluss \"{suffiks}\") – én skriving overskriver stille den andre.",
        // [Auto-translated] "The {trigger} trigger sets the variable \"{name}\", which is also the data key of question \"{questionName}\" - the variable answers {{name}} from then on, not the question."
        variableShadowsQuestion: "{trigger}-triggeren setter variabelen «{name}», som også er datanøkkelen til spørsmålet «{questionName}» – variabelen svarer {{name}} fra da av, ikke spørsmålet."
      },
      "name/reserved": {
        // [Auto-translated] "The name \"{name}\" is reserved - a member of Object.prototype."
        questionName: "Navnet \"{name}\" er reservert – et medlem av Object.prototype.",
        // [Auto-translated] "The valueName \"{valueName}\" of \"{name}\" is reserved - a member of Object.prototype."
        valueName: "valueName \"{valueName}\" til \"{name}\" er reservert – et medlem av Object.prototype.",
        // [Auto-translated] "The column \"{name}\" of \"{matrixName}\" is reserved - a member of Object.prototype."
        columnName: "Kolonnen \"{name}\" i \"{matrixName}\" er reservert – et medlem av Object.prototype.",
        // [Auto-translated] "The item \"{name}\" of \"{questionName}\" is reserved - a member of Object.prototype."
        itemName: "Elementet \"{name}\" i \"{questionName}\" er reservert – et medlem av Object.prototype.",
        // [Auto-translated] "The row \"{rowValue}\" of \"{name}\" is reserved - a member of Object.prototype."
        rowValue: "Raden \"{rowValue}\" i \"{name}\" er reservert – et medlem av Object.prototype.",
        // [Auto-translated] "The calculated value \"{name}\" is reserved - a member of Object.prototype."
        calculatedValueName: "Den beregnede verdien \"{name}\" er reservert – et medlem av Object.prototype."
      },
      "element/unknown-type": {
        // [Auto-translated] "\"{name}\" has an unknown type \"{type}\"."
        unknownType: "\"{name}\" har en ukjent type \"{type}\".",
        // [Auto-translated] "\"{name}\" has no type - an element without a type is dropped."
        missingType: "\"{navn}\" har ingen type – et element uten type utelates."
      },
      "property/unknown": {
        // [Auto-translated] "\"{key}\" is not a property of {ownerText} ({className})."
        unknownProperty: "\"{key}\" er ikke en egenskap til {ownerText} ({className})."
      },
      "property/dead": {
        // [Auto-translated] "\"{key}\" of {ownerText} is not serializable - it takes effect on load, and is dropped from the JSON whenever the survey is saved again."
        notSerializable: "\"{key}\" i {ownerText} er ikke serialiserbar – den trer i kraft ved lasting, og fjernes fra JSON-filen hver gang undersøkelsen lagres igjen.",
        // [Auto-translated] "\"{key}\" and \"{aliasKey}\" of {ownerText} are two names of one property - the run time applies them in the order the JSON writes them, so \"{winner}\" wins."
        aliasDuplicate: "\"{key}\" og \"{aliasKey}\" i {ownerText} er to navn på én egenskap – kjøretiden bruker dem i den rekkefølgen JSON-en skriver dem, så \"{winner}\" vinner.",
        // [Auto-translated] "\"{key}\" is set on \"{name}\", but inputType \"{inputType}\" has no bounds - the run time ignores it."
        inertMinMax: "\"{key}\" settes på \"{name}\", men inputType \"{inputType}\" har ingen begrensninger – kjøretiden ignorerer det."
      },
      "property/invalid-value": {
        // [Auto-translated] "The {key} of {ownerText} is {valueText} - not one of the allowed values ({allowedText})."
        notInChoices: "{nøkkel} i {ownerText} er {valueText} – ikke en av de tillatte verdiene ({allowedText}).",
        // [Auto-translated] "The {key} of {ownerText} is {value}, outside its allowed range {rangeText}."
        outOfRange: "{nøkkel} i {ownerText} er {value}, utenfor sitt tillatte område {rangeText}.",
        // [Auto-translated] "The valueName \"{valueName}\" of \"{name}\" contains a \".\" - expressions read {{valueName}} as a path into \"{rootKey}\", so the data key itself can never be addressed."
        valueNameDotted: "valueName \"{valueName}\" av \"{name}\" inneholder en \".\" - uttrykk leses {{valueName}} som en sti inn i \"{rootKey}\", så datanøkkelen kan aldri adresseres."
      },
      "property/required": {
        // [Auto-translated] "{ownerText} has no \"{key}\" - the property is required for a {className}."
        missing: "{ownerText} har ingen \"{key}\" – egenskapen kreves for en {className}.",
        // [Auto-translated] "The name of the {className} is {valueText}, not a string - the survey cannot load it."
        notAString: "Navnet på {className} er {valueText}, ikke en streng – undersøkelsen kan ikke laste den."
      },
      "property/not-an-array": {
        // [Auto-translated] "The \"{key}\" of {ownerText} is not an array - the property holds a list, and the run time wraps the value into a one-item array."
        notAnArray: "\"{key}\" i {ownerText} er ikke et array – egenskapen holder en liste, og kjøretiden pakker verdien inn i et array med ett element."
      },
      "variable/collision": {
        // [Auto-translated] "The variable definition declares \"{variable}\", which is also the data key of question \"{name}\" - setting the variable deletes the answer stored under that key, and {{name}} answers the host value from then on."
        questionShadowed: "Variabeldefinisjonen erklærer \"{variabel}\", som også er datanøkkelen for spørsmålet \"{name}\" – å sette variabelen sletter svaret lagret under den nøkkelen, og {{name}} svarer på vertsverdien fra da av.",
        // [Auto-translated] "The variable definition declares \"{variable}\", which is also the name of calculated value \"{name}\" - both write the same slot, and whichever runs last wins."
        calculatedValueShadowed: "Variabeldefinisjonen erklærer \"{variabel}\", som også er navnet på den beregnede verdien \"{name}\" – begge skriver samme slot, og den som kjører sist vinner."
      },
      "variable/preset": {
        // [Auto-translated] "variablePresets.definition is not a survey JSON object, so no variable is declared and no preset value can be checked."
        definitionNotAnObject: "variablePresets.definition er ikke et survey-JSON-objekt, så ingen variabel er deklarert og ingen preset-verdi kan sjekkes.",
        // [Auto-translated] "variablePresets.presets is not an array, so no preset is declared."
        presetsNotAnArray: "variablePresets.presets er ikke et array, så ingen preset er deklarert.",
        // [Auto-translated] "Preset #{index} is not an object."
        presetNotAnObject: "Preset #{index} er ikke et objekt.",
        // [Auto-translated] "Preset #{index} has no name, so nothing can reference it."
        presetNameMissing: "Preset #{index} har ikke noe navn, så ingenting kan referere til den.",
        // [Auto-translated] "Preset \"{preset}\" carries no variables object, so it sets nothing."
        presetVariablesNotAnObject: "Preset \"{preset}\" bærer ikke noe variabelobjekt, så det setter ingenting.",
        // [Auto-translated] "Preset \"{preset}\" is declared twice - a lookup by that name answers with the first one."
        duplicateName: "Preset \"{preset}\" erklæres to ganger – et oppslag med det navnet svarer med det første.",
        // [Auto-translated] "Preset \"{preset}\" sets \"{variable}\", which the variable definition does not declare."
        unknownVariable: "Preset \"{preset}\" setter \"{variabel}\", som variabeldefinisjonen ikke erklærer.",
        // [Auto-translated] "Preset \"{preset}\" sets \"{variable}\" to a value the variable definition rejects: {errors}"
        invalidValue: "Preset \"{preset}\" setter \"{variable}\" til en verdi variabeldefinisjonen avviser: {errors}"
      },
      "expression/unknown-function": {
        // [Auto-translated] "The function \"{functionName}\" is not registered."
        notRegistered: "Funksjonen \"{functionName}\" er ikke registrert."
      },
      "cycle/calculated-value": {
        // [Auto-translated] "The calculated value \"{names}\" references itself in its own expression."
        self: "Den beregnede verdien \"{names}\" refererer til seg selv i sitt eget uttrykk.",
        // [Auto-translated] "Calculated values {names} depend on each other."
        loop: "Beregnede verdier {navn} avhenger av hverandre."
      },
      "cycle/trigger": {
        // [Auto-translated] "The trigger reacts to the value it sets itself (\"{setToName}\")."
        self: "Triggeren reagerer på verdien den setter (\"{setToName}\").",
        // [Auto-translated] "Triggers form a loop through the values they set: {setRoots}."
        loop: "Triggere danner en løkke gjennom verdiene de setter: {setRoots}."
      },
      "cycle/value-write": {
        // [Auto-translated] "The {label} computes the value it writes from that value itself - each run starts from the previous result, so the value depends on how many times it runs."
        self: "{label} beregner verdien den skriver ut fra den verdien selv – hver kjøring starter fra det forrige resultatet, så verdien avhenger av hvor mange ganger den kjører.",
        // [Auto-translated] "The {label} only copies the value it writes, so it never sets a value."
        copiesItself: "{label} kopierer bare verdien den skriver, så den setter aldri en verdi.",
        // [Auto-translated] "Values are written in a loop: {chain}. Each write reruns the expressions that read it, so the final values depend on the order the questions are answered in."
        loop: "Verdiene skrives i en løkke: {chain}. Hver skriving kjører uttrykkene som leser den på nytt, så de endelige verdiene avhenger av rekkefølgen spørsmålene besvares i."
      },
      "expression/unknown-choice": {
        // [Auto-translated] "The condition compares \"{name}\" to {values} - not among its choices. Available: {available}."
        notAmongChoices: "Betingelsen sammenligner \"{navn}\" med {verdier} – ikke blant dens valg. Tilgjengelig: {tilgjengelig}.",
        // [Auto-translated] "The condition compares \"{name}\" to {values} - no choice value contains it. Available: {available}."
        noChoiceContains: "Betingelsen sammenligner \"{navn}\" med {verdier} – ingen valgverdi inneholder den. Tilgjengelig: {tilgjengelig}."
      },
      "expression/type-mismatch": {
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" ({questionType}) has no value to compare."
        "no-value": "Betingelsen anvender \"{operator}\" på \"{name}\": \"{recordName}\" ({questionType}) har ingen verdi å sammenligne.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" holds {valueShapeText} - ordering and arithmetic operators do not apply to it."
        "non-scalar": "Betingelsen gjelder \"{operator}\" for \"{name}\": \"{recordName}\" gjelder {valueShapeText} – ordning og aritmetiske operatorer gjelder ikke for den.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is a boolean question - ordering operators do not apply to it."
        "boolean-ordering": "Betingelsen gjelder \"{operator}\" for \"{name}\": \"{recordName}\" er et boolsk spørsmål – ordningsoperatorer gjelder ikke for den.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is a text question - its value is a string, so numeric comparison relies on implicit conversion."
        "text-ordering": "Betingelsen gjelder \"{operator}\" for \"{name}\": \"{recordName}\" er et tekstspørsmål – verdien er en streng, så numerisk sammenligning bygger på implisitt konvertering.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" holds a date string - comparing it to the number {constValue} cannot hold."
        "date-vs-number": "Betingelsen gjelder \"{operator}\" for \"{name}\": \"{recordName}\" holder en datostreng – sammenlignet med tallet {constValue} ikke kan holde.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is numeric - comparing it to the string \"{constValue}\" cannot hold."
        "number-vs-string": "Betingelsen gjelder \"{operator}\" for \"{name}\": \"{recordName}\" er numerisk – sammenligning med strengen \"{constValue}\" kan ikke gjelde.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" holds an array of selected values, so \"=\" compares the whole array."
        "array-vs-scalar": "Betingelsen gjelder \"{operator}\" for \"{name}\": \"{recordName}\" inneholder et array av valgte verdier, så \"=\" sammenligner hele arrayet.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is a boolean question - comparing it to {constValue} cannot hold."
        "boolean-vs-const": "Betingelsen gjelder \"{operator}\" for \"{name}\": \"{recordName}\" er et boolsk spørsmål – å sammenligne det med {constValue} kan ikke gjelde."
      },
      "expression/contradiction": {
        // [Auto-translated] "The {prop} \"{expression}\" is always false, so \"{name}\" is never shown."
        alwaysFalse: "{prop} \"{uttrykk}\" er alltid falskt, så \"{name}\" vises aldri.",
        // [Auto-translated] "The {prop} \"{expression}\" never holds, because {facts}."
        alwaysFalseViaConstants: "{prop} \"{uttrykk}\" gjelder aldri, fordi {fakta}.",
        // [Auto-translated] "The {prop} \"{expression}\" never holds - no allowed value satisfies it: {facts}."
        outOfRange: "{prop} \"{uttrykk}\" gjelder aldri – ingen tillatt verdi tilfredsstiller det: {fakta}.",
        // [Auto-translated] "The {prop} \"{expression}\" contradicts itself: {facts}."
        unsatisfiable: "{prop} \"{uttrykk}\" motsier seg selv: {fakta}."
      },
      "expression/meaningless-condition": {
        // [Auto-translated] "The {prop} \"{expression}\" is always true, so it decides nothing."
        alwaysTrue: "{prop} \"{uttrykk}\" er alltid sann, så den avgjør ingenting.",
        // [Auto-translated] "The {prop} \"{expression}\" is arithmetic, not a comparison, so it never gives a yes or no."
        notABoolean: "{prop} \"{uttrykk}\" er aritmetikk, ikke en sammenligning, så det gir aldri et ja eller nei.",
        // [Auto-translated] "Part of the {prop} \"{expression}\" has a result that is known upfront."
        meaninglessFragment: "En del av {prop} \"{uttrykk}\" har et resultat som er kjent på forhånd.",
        // [Auto-translated] "The {prop} \"{expression}\" always holds, because {facts} - it decides nothing."
        alwaysTrueViaConstants: "{prop} \"{uttrykk}\" gjelder alltid, fordi {fakta} - det avgjør ingenting."
      },
      "expression/no-reference": {
        // [Auto-translated] "The {prop} \"{expression}\" does not read any question or variable."
        noReference: "{prop} \"{uttrykk}\" leser ikke noe spørsmål eller variabel."
      },
      "value/not-a-choice": {
        // [Auto-translated] "The default value of \"{name}\" is {valuesText}, which it can never hold. Allowed: {availableText}."
        defaultValue: "Standardverdien for \"{name}\" er {valuesText}, som den aldri kan holde. Tillatt: {availableText}.",
        // [Auto-translated] "The correct answer of \"{name}\" is {valuesText}, which it can never hold. Allowed: {availableText}."
        correctAnswer: "Det riktige svaret på \"{name}\" er {valuesText}, som den aldri kan holde. Tillatt: {availableText}.",
        // [Auto-translated] "The trigger sets \"{name}\" to {valuesText}, which it can never hold. Allowed: {availableText}."
        triggerSetValue: "Triggeren setter \"{name}\" til {valuesText}, som den aldri kan holde. Tillatt: {availableText}.",
        // [Auto-translated] "The default row value sets \"{name}\" to {valuesText}, which it can never hold. Allowed: {availableText}."
        defaultRowValue: "Standard radverdi setter \"{name}\" til {valuesText}, som den aldri kan holde. Tillatt: {availableText}.",
        // [Auto-translated] "The default panel value sets \"{name}\" to {valuesText}, which it can never hold. Allowed: {availableText}."
        defaultPanelValue: "Standard panelverdi setter \"{name}\" til {valuesText}, som den aldri kan holde. Tillatt: {availableText}.",
        // [Auto-translated] "The {prop} of \"{name}\" names \"{key}\" - no such row. Available: {availableText}."
        unknownRowKey: "{prop} av \"{name}\" navngir \"{key}\" – ingen slik rad. Tilgjengelig: {availableText}.",
        // [Auto-translated] "The {prop} of \"{name}\" names \"{key}\" - no such column. Available: {availableText}."
        unknownColumnKey: "{prop} i \"{name}\" navngir \"{key}\" – ingen slik kolonne. Tilgjengelig: {availableText}.",
        // [Auto-translated] "The {prop} of \"{name}\" names \"{key}\" - no such template question. Available: {availableText}."
        unknownQuestionKey: "{prop} av \"{name}\" navngir \"{key}\" – ingen slik mal-spørsmål. Tilgjengelig: {availableText}.",
        // [Auto-translated] "The copyvalue trigger copies \"{fromName}\" into \"{setToName}\", but \"{fromName}\" holds {sourceShapeText} and \"{setToName}\" holds {targetShapeText}."
        copyValueShape: "Copyvalue-triggeren kopierer \"{fromName}\" til \"{setToName}\", men \"{fromName}\" holder {sourceShapeText} og \"{setToName}\" holder {targetShapeText}.",
        // [Auto-translated] "The copyvalue trigger copies \"{fromName}\" into \"{setToName}\", but no value of \"{fromName}\" is among the values \"{setToName}\" can hold. Allowed: {availableText}."
        copyValueNoOverlap: "Kopiverdi-triggeren kopierer \"{fromName}\" til \"{setToName}\", men ingen verdi av \"{fromName}\" er blant verdiene \"{setToName}\" kan holde. Tillatt: {availableText}."
      },
      "choices/dead-source": {
        // [Auto-translated] "\"{name}\" copies its choices from \"{source}\", but no question with that name exists."
        missing: "\"{name}\" kopierer valgene sine fra \"{source}\", men det finnes ingen tvil om det navnet.",
        // [Auto-translated] "\"{name}\" copies its choices from itself."
        self: "\"{name}\" kopierer valgene sine fra seg selv.",
        // [Auto-translated] "\"{name}\" copies its choices from \"{source}\" ({sourceType}), which provides neither choices nor an array of values."
        "not-a-source": "\"{name}\" kopierer sine valg fra \"{source}\" ({sourceType}), som verken gir valg eller et array av verdier.",
        // [Auto-translated] "\"{name}\" reads {prop} \"{field}\" from \"{source}\", but {sourceType} \"{source}\" has no such {fieldNoun}."
        "missing-field": "\"{name}\" leser {prop} \"{field}\" fra \"{source}\", men {sourceType} \"{source}\" har ingen slik {fieldNoun}."
      },
      "choices/duplicate": {
        // [Auto-translated] "Another item of the {prop} of \"{name}\" already has the value {valueText} - the run time keeps both items."
        duplicateValue: "Et annet element i {prop} i \"{name}\" har allerede verdien {valueText} – kjøretiden beholder begge elementene.",
        // [Auto-translated] "The choices of \"{name}\" contain {valueText} while {toggleProp} is on - it collides with the built-in {specialItemText} item."
        specialItemCollision: "Valgene \"{name}\" inneholder {valueText} mens {toggleProp} er på – den kolliderer med det innebygde {specialItemText}-elementet."
      },
      "trigger/unknown-target": {
        // [Auto-translated] "The {trigger} trigger targets page \"{name}\", which does not exist."
        pageNotFound: "{trigger}-triggeren sikter mot siden \"{name}\", som ikke eksisterer.",
        // [Auto-translated] "The {trigger} trigger targets \"{name}\", but {containerType} \"{root}\" has no {segmentNoun} \"{segment}\"."
        segmentNotFound: "{trigger}-triggeren retter seg mot \"{name}\", men {containerType} \"{root}\" har ingen {segmentNoun} \"{segment}\".",
        // [Auto-translated] "The {trigger} trigger {verb} \"{name}\", but no {kindText} with that name exists."
        rootNotFound: "{trigger} trigger {verb} \"{name}\", men det finnes ingen {kindText} med det navnet."
      },
      "trigger/unknown-type": {
        // [Auto-translated] "The trigger type \"{type}\" is not known."
        unknownType: "Triggertypen \"{type}\" er ikke kjent.",
        // [Auto-translated] "The trigger has no type."
        noType: "Avtrekkeren har ingen type."
      },
      "validator/unknown-type": {
        // [Auto-translated] "The validator type \"{type}\" of \"{name}\" is not known."
        unknownType: "Valideringstypen \"{type}\" til \"{name}\" er ikke kjent.",
        // [Auto-translated] "A validator of \"{name}\" has no type."
        noType: "En validator av \"{name}\" har ingen type."
      },
      "validator/dead": {
        // [Auto-translated] "The {validatorType} validator of \"{name}\" {effectText}: {causeText} ({questionType})."
        wrongValueShape: "{validatorType}-validatoren til \"{name}\" {effectText}: {causeText} ({questionType}).",
        // [Auto-translated] "The {validatorType} validator of \"{name}\" requires at least {min} and at most {max} - no answer satisfies it."
        minAboveMax: "{validatorType}-validatoren for \"{name}\" krever minst {min} og maksimalt {max} – ingen svar tilfredsstiller den.",
        // [Auto-translated] "The answercount validator of \"{name}\" requires at least {minCount} answers, above the {selectable} choices that can be selected together."
        minCountAboveChoices: "Answercount-validatoren for «{name}» krever minst {minCount} svar, over de {selectable} valgene som kan velges sammen.",
        // [Auto-translated] "The regex validator of \"{name}\" has a pattern the engine rejects: {error}."
        invalidRegex: "Regex-validatoren av \"{name}\" har et mønster motoren avviser: {error}.",
        // [Auto-translated] "The expression validator of \"{name}\" has no expression, so it always passes."
        emptyExpression: "Uttrykksvalidatoren for \"{name}\" har ikke noe uttrykk, så den går alltid gjennom."
      },
      "element/count-contradiction": {
        // [Auto-translated] "The {minProp} of \"{name}\" is {min}, above its {maxProp} of {max} - the run time silently adjusts one of them."
        minAboveMax: "{minProp} av \"{name}\" er {min}, over {maxProp} av {max} – kjøretiden justerer stille en av dem.",
        // [Auto-translated] "The {countProp} of \"{name}\" is {count}, {direction} its {boundProp} of {bound} - the run time clamps it."
        countOutOfBounds: "{countProp} av \"{name}\" er {count}, {retning} dens {boundProp} av {bound} – kjøretiden klemmer den.",
        // [Auto-translated] "The {stepProp} of \"{name}\" is {step}, but the range it steps through ({minProp}..{maxProp}) spans only {range} - the run time clamps it."
        stepAboveRange: "{stepProp} av \"{name}\" er {step}, men området det går gjennom ({minProp}.. {maxProp}) dekker kun {range} - kjøretiden klemmer det.",
        // [Auto-translated] "The minSelectedChoices of \"{name}\" is {min}, above the {selectable} choices that can be selected together - the question can never be answered."
        minAboveChoicesCount: "minSelectedChoices i \"{name}\" er {min}, over de {selectable} valgene som kan velges sammen – spørsmålet kan aldri besvares."
      },
      "element/never-visible": {
        // [Auto-translated] "\"{name}\" can never become visible: its visibleIf reads {reads}, which {deadClause}, so the condition never holds."
        dependsOnDeadValue: "\"{name}\" kan aldri bli synlig: det er synligIf leser {reads}, som {deadClause}, så betingelsen gjelder aldri."
      },
      "mask/mismatch": {
        // [Auto-translated] "The maskType \"{maskType}\" of \"{name}\" is not a known mask - the run time falls back to no mask at all."
        unknownMaskType: "MaskType \"{maskType}\" av \"{name}\" er ikke en kjent maske – kjøretiden faller tilbake til ingen maske i det hele tatt.",
        // [Auto-translated] "The maskSettings of \"{name}\" set \"{key}\", which is not a property of the \"{maskType}\" mask - the run time drops it silently."
        unknownSettingsKey: "MaskSettings til \"{name}\" setter \"{key}\", som ikke er en egenskap ved \"{maskType}\"-masken – kjøretiden dropper den stille.",
        // [Auto-translated] "The maskSettings of \"{name}\" are set without a maskType - the run time keeps only \"saveMaskedValue\" and drops the rest."
        settingsWithoutMask: "MaskInnstillinger for \"{name}\" settes uten maskType – kjøretiden beholder bare \"saveMaskedValue\" og dropper resten.",
        // [Auto-translated] "The {maskType} mask of \"{name}\" applies to no input: inputType \"{inputType}\" is masked only for text and tel."
        maskInertForInputType: "{maskType}-masken \"{name}\" gjelder ingen input: inputType \"{inputType}\" er kun maskert for tekst og tel.",
        // [Auto-translated] "The datetime mask of \"{name}\" sets min/max without a pattern - the bounds apply to the pattern's date parts, so without one they do nothing."
        minMaxWithoutPattern: "Dato-tidsmasken \"{name}\" setter min/max uten mønster – grensene gjelder for mønsterets datodeler, så uten en gjør de ingenting.",
        // [Auto-translated] "The {maskType} mask of \"{name}\" allows at least {min} and at most {max} - no value satisfies it."
        minAboveMax: "{maskType}-masken \"{name}\" tillater minst {min} og maksimalt {max} – ingen verdi tilfredsstiller den."
      },
      "page/empty": {
        // [Auto-translated] "The dynamic panel \"{name}\" has an empty template - its panels have nothing to render."
        emptyTemplate: "Det dynamiske panelet \"{name}\" har en tom mal – panelene har ingenting å gjengi.",
        // [Auto-translated] "The {kindText} \"{name}\" has no elements."
        noElements: "{kindText} \"{name}\" har ingen elementer.",
        // [Auto-translated] "The {kindText} \"{name}\" has no elements that can ever render - every element is hidden, guarded by a condition that never holds, or empty."
        noRenderableElements: "{kindText} \"{name}\" har ingen elementer som noen gang kan gjengi – hvert element er skjult, beskyttet av en betingelse som aldri gjelder, eller tomt.",
        // [Auto-translated] "The detail elements of \"{name}\" are never shown: its detailPanelMode is \"none\", which is the default."
        detailElementsHidden: "Detaljelementene i \"{name}\" vises aldri: detailPanelMode er \"none\", som er standard."
      }
    },
    // Clauses appended to a base message, in this order
    suffixes: {
      // [Auto-translated] "Position: {0}."
      atPosition: "Posisjon: {0}.", // {0} character offset
      // [Auto-translated] "It was built from the legacy name, operator and value properties of the trigger."
      fromLegacyTrigger: "Den ble bygget ut fra de gamle navn-, operator- og verdiegenskapene til triggeren.",
      // [Auto-translated] "Inside: {0}."
      inScope: "Inne: {0}.", // {0} name of the namespace
      // [Auto-translated] "Did you mean \"{0}\"?"
      didYouMean: "Mente du \"{0}\"?",
      // [Auto-translated] "If it is a custom component, pass its definition to the linter to enable full analysis."
      customComponentHint: "Hvis det er en egendefinert komponent, send definisjonen til linteren for å muliggjøre full analyse.",
      // [Auto-translated] "Register the function before linting, or list it in the linter options."
      registerFunctionHint: "Registrer funksjonen før du linter, eller oppfør den i linter-alternativene.",
      // [Auto-translated] "A misspelled type is silently dropped at run time, and a custom trigger is not covered by the target and cycle checks."
      triggerTypeDroppedHint: "En feilstavet type droppes stille under kjøring, og en tilpasset trigger dekkes ikke av mål- og syklussjekkene.",
      // [Auto-translated] "If it is a variable set at run time, list it in the linter options."
      knownVariablesHint: "Hvis det er en variabel satt under kjøring, list den i linter-alternativene.",
      // [Auto-translated] "The loop may be unreachable if the trigger conditions never hold together - verify the expressions."
      loopMayBeUnreachable: "Løkken kan være utilgjengelig hvis triggerbetingelsene aldri holder sammen – verifiser uttrykkene.",
      // [Auto-translated] "A defaultValueExpression applies only until its question is answered."
      defaultValueExpressionNote: "En defaultValueExpression gjelder kun inntil spørsmålet er besvart.",
      // [Auto-translated] "In expression: {0}"
      inExpression: "I uttrykk: {0}", // {0} the expression the defect was found in
      // [Auto-translated] "Referenced in bindings."
      inBindings: "Referert i bindinger.",
      // [Auto-translated] "Referenced in the choicesByUrl {0}."
      inChoicesByUrl: "Referert i valgene ByUrl {0}.", // {0} the url or the path property
      // [Auto-translated] "Referenced in the \"{0}\" text."
      inText: "Referert i \"{0}\"-teksten.", // {0} the localizable property the text belongs to
      // [Auto-translated] "{0}() reads that name from every entry of {1} \"{2}\"."
      functionArgInContainer: "{0} () leser det navnet fra hver oppføring i {1} \"{2}\".",
      // [Auto-translated] "The {0}() argument names no question, panel or page."
      functionArgStandalone: "Argumentet {0}() nevner verken spørsmål, panel eller side.",
      // [Auto-translated] "The deserializer drops a key it does not know."
      deserializerDropsKey: "Deserializeren slipper en nøkkel den ikke kjenner.",
      // [Auto-translated] "The deserializer drops a validator it cannot resolve, so nothing validates."
      validatorDroppedHint: "Deserializeren dropper en validator den ikke kan løse, så ingenting validerer.",
      // [Auto-translated] "The inputType is \"{0}\"."
      validatorInputType: "InputType er \"{0}\".",
      // [Auto-translated] "It is the data key of \"{0}\"."
      dataKeyOwner: "Det er datanøkkelen til \"{0}\"." // {0} the element that answers under it
    },
    // The facts a contradiction rests on. {ref} is a reference as an expression writes it,
    facts: {
      // [Auto-translated] ", "
      separator: ",",
      // [Auto-translated] " and "
      and: "og",
      // [Auto-translated] "{ref} is always {value}"
      constant: "{ref} er alltid {verdi}",
      // [Auto-translated] "{ref} is {bounds}"
      range: "{ref} er {bounds}",
      // [Auto-translated] "at least {0}"
      atLeast: "I det minste {0}",
      // [Auto-translated] "at most {0}"
      atMost: "Høyst {0}",
      conflict: {
        // [Auto-translated] "{ref} cannot be both {values}"
        equalValues: "{ref} kan ikke være begge {verdier}",
        // [Auto-translated] "{ref} cannot be {value} and not be it"
        equalAndNotEqual: "{ref} kan ikke være {verdi} og ikke være det",
        // [Auto-translated] "{ref} cannot be empty and be {value}"
        emptyAndValue: "{ref} kan ikke være tom og være {verdi}",
        // [Auto-translated] "{ref} cannot be empty and not empty"
        emptyAndNotEmpty: "{ref} kan verken være tom eller tom",
        // [Auto-translated] "{ref} cannot be above {min} and below {max}"
        impossibleBounds: "{ref} kan ikke være over {min} og under {max}",
        // [Auto-translated] "{ref} is asked to be one of no value at all"
        emptySet: "{ref} blir bedt om å være en som ikke har noen verdi i det hele tatt"
      }
    },
    // Scope hints of reference/unknown. {0} is the expression variable the hint is about.
    hints: {
      // [Auto-translated] "\"{0}.\" references are only available inside a matrix cell or a matrix detail panel."
      rowScopePrefix: "\"{0}.\"-referanser er kun tilgjengelige inne i en matrisecelle eller et matrisedetaljpanel.",
      // [Auto-translated] "\"{0}\" is only available inside a matrix cell or a matrix detail panel."
      rowScopeStandalone: "\"{0}\" er kun tilgjengelig inne i en matrisecelle eller et matrisedetaljpanel.",
      // [Auto-translated] "\"{0}.\" references are only available inside a dynamic panel or a panel container."
      panelScopePrefix: "\"{0}.\"-referanser er kun tilgjengelige inne i et dynamisk panel eller en panelbeholder.",
      // [Auto-translated] "\"{0}.\" references are only available inside a dynamic panel."
      panelSiblingPrefix: "\"{0}.\"-referanser er kun tilgjengelige inne i et dynamisk panel.",
      // [Auto-translated] "\"{0}\" is only available inside a dynamic panel."
      panelStandalone: "\"{0}\" er kun tilgjengelig inne i et dynamisk panel.",
      // [Auto-translated] "\"{0}\" is only available inside choice, row and column conditions."
      itemScope: "\"{0}\" er kun tilgjengelig innenfor valg-, rad- og kolonneforhold.",
      // [Auto-translated] "\"{0}.\" references are only available inside a composite question."
      compositeScopePrefix: "\"{0}.\" referanser er kun tilgjengelige i et sammensatt spørsmål.",
      // [Auto-translated] "\"{0}\" is not available inside an inArray filter, which runs against the item and then the survey."
      inArrayFilterScope: "\"{0}\" er ikke tilgjengelig i et inArray-filter, som kjører mot elementet og deretter undersøkelsen.",
      // [Auto-translated] "\"{0}\" is a column of this matrix - reference it with the row prefix."
      matrixColumn: "\"{0}\" er en kolonne i denne matrisen – referer til den med radprefikset.",
      // [Auto-translated] "\"{0}\" is a question of this dynamic panel - reference it with the panel prefix."
      panelQuestion: "\"{0}\" er et spørsmål om dette dynamiske panelet – referer til det med panelprefikset."
    },
    // Prose the linter reports as a "suggestion" instead of an identifier
    suggestions: {
      // [Auto-translated] "Set inputType: \"number\" on \"{0}\" if it collects numbers."
      setNumberInputType: "Sett inputType: \"number\" på \"{0}\" hvis den samler tall.",
      // [Auto-translated] "Use \"contains\" or \"anyof\" for multi-select values."
      useContainsOrAnyof: "Bruk \"contains\" eller \"anyof\" for multi-select-verdier."
    },
    // Terms the linter splices into a message as a raw code identifier
    terms: {
      containerKind: {
        // [Auto-translated] "page"
        page: "Side",
        // [Auto-translated] "panel"
        panel: "Panel"
      },
      // which of the three name properties shadows a built-in variable
      nameKind: {
        // [Auto-translated] "name"
        name: "Navn",
        // [Auto-translated] "valueName"
        valueName: "valueName",
        // [Auto-translated] "name"
        calculatedValue: "Navn"
      },
      // the owner of a shadowed name, when the finding carries no element type
      nameOwner: {
        // [Auto-translated] "calculated value"
        calculatedValue: "beregnet verdi",
        // [Auto-translated] "element"
        default: "Element"
      },
      // the owner of a property, when the JSON gives it no name of its own
      owner: {
        // [Auto-translated] "the survey"
        survey: "Undersøkelsen",
        // [Auto-translated] "the {0}"
        className: "{0}"
      },
      specialItem: {
        // [Auto-translated] "Other"
        other: "Annet",
        // [Auto-translated] "None"
        none: "Ingen",
        // [Auto-translated] "Refuse to answer"
        refuse: "Nekter å svare",
        // [Auto-translated] "Don't know"
        dontknow: "Vet ikke"
      },
      deadValidatorEffect: {
        // [Auto-translated] "never fires"
        neverFires: "Skyter aldri",
        // [Auto-translated] "rejects every answer"
        rejectsEveryAnswer: "avviser alle svar",
        // [Auto-translated] "cannot validate"
        default: "kan ikke validere"
      },
      // what the answer's shape does to the validator
      deadValidatorCause: {
        // [Auto-translated] "the question holds no answer to validate"
        noAnswer: "Spørsmålet gir ikke noe svar som kan valideres",
        // [Auto-translated] "a length is read off a text value, and this answer has none"
        textLength: "En lengde leses fra en tekstverdi, og dette svaret har ingen",
        // [Auto-translated] "the answer is not a number and never can be"
        notANumber: "Svaret er ikke et tall og kan aldri bli det",
        // [Auto-translated] "a number never matches an e-mail address"
        numberVsEmail: "et nummer stemmer aldri overens med en e-postadresse",
        // [Auto-translated] "the answer is not a list of values"
        notAList: "Svaret er ikke en liste over verdier",
        // [Auto-translated] "the answer is not a value it can check"
        default: "Svaret er ikke en verdi den kan sjekke"
      },
      valueShape: {
        // [Auto-translated] "an array"
        array: "et array",
        // [Auto-translated] "an object"
        object: "et objekt"
      },
      dropdownRowSharer: {
        // [Auto-translated] "a row of matrix"
        matrix: "en rad med matrise",
        // [Auto-translated] "an item of multipletext"
        multipletext: "et flertekstelement",
        // [Auto-translated] "a row or item of a question"
        default: "en rad eller et spørsmål"
      },
      sharedValueShape: {
        // [Auto-translated] "an array of objects"
        records: "et array av objekter",
        // [Auto-translated] "an object"
        object: "et objekt",
        // [Auto-translated] "a plain value"
        plain: "en enkel verdi",
        // [Auto-translated] "a value"
        default: "en verdi"
      },
      // the shapes the two ends of a copyvalue trigger hold
      copyShape: {
        // [Auto-translated] "an array of selected values"
        array: "et array av valgte verdier",
        // [Auto-translated] "a single value"
        scalar: "en enkelt verdi",
        // [Auto-translated] "a value"
        default: "en verdi"
      },
      // whether a row/panel count falls below its minimum or above its maximum
      countDirection: {
        // [Auto-translated] "below"
        below: "Nedenfor",
        // [Auto-translated] "above"
        above: "Ovenfor"
      },
      // the verb of element/never-visible, by the number of questions the condition reads
      deadValueClause: {
        // [Auto-translated] "is never visible and never receives a value"
        one: "er aldri synlig og mottar aldri en verdi",
        // [Auto-translated] "are never visible and never receive a value"
        many: "aldri er synlige og mottar aldri en verdi"
      },
      targetKind: {
        // [Auto-translated] "question"
        question: "Spørsmål",
        // [Auto-translated] "question or variable"
        questionvalue: "Spørsmål eller variabel",
        // [Auto-translated] "page"
        page: "Side"
      },
      triggerVerb: {
        // [Auto-translated] "reads"
        fromName: "Leser",
        // [Auto-translated] "navigates to"
        gotoName: "navigerer til",
        // [Auto-translated] "sets"
        default: "Mengder"
      },
      // no "operator" table on purpose: an operator stays the identifier the JSON spells,
      sourceField: {
        // [Auto-translated] "template question"
        paneldynamic: "Malspørsmål",
        // [Auto-translated] "column"
        default: "Kolonne"
      },
      // the noun for the container level an unknown trigger-target segment belongs to
      segmentNoun: {
        // [Auto-translated] "template question"
        paneldynamic: "Malspørsmål",
        // [Auto-translated] "column"
        matrixdynamic: "Kolonne",
        // [Auto-translated] "item"
        multipletext: "Gjenstand",
        // [Auto-translated] "row"
        matrix: "Rad",
        // [Auto-translated] "row"
        matrixdropdownRow: "Rad",
        // [Auto-translated] "column"
        matrixdropdownColumn: "Kolonne",
        // [Auto-translated] "field"
        default: "Felt"
      }
    }
  },
  // Localized default JSON for new questions (see settings.toolbox.defaultJSON)
  defaultJson: {
    choices: [
      {
        value: "item1",
        // "Item 1"
        text: "Vare 1"
      },
      {
        value: "item2",
        // "Item 2"
        text: "Vare 2"
      },
      {
        value: "item3",
        // "Item 3"
        text: "Vare 3"
      }
    ],
    columns: [
      {
        value: "column1",
        // "Column 1"
        text: "Kolonne 1"
      },
      {
        value: "column2",
        // "Column 2"
        text: "Kolonne 2"
      },
      {
        value: "column3",
        // "Column 3"
        text: "Kolonne 3"
      }
    ],
    rows: [
      {
        value: "row1",
        // "Row 1"
        text: "Rad 1"
      },
      {
        value: "row2",
        // "Row 2"
        text: "Rad 2"
      }
    ],
    matrixColumns: [
      {
        name: "column1",
        // "Column 1"
        title: "Kolonne 1"
      },
      {
        name: "column2",
        // "Column 2"
        title: "Kolonne 2"
      },
      {
        name: "column3",
        // "Column 3"
        title: "Kolonne 3"
      }
    ]
  },
  expressionFunctions: {
    age: {
      // [Auto-translated] "Calculates the number of full years since a birth date."
      description: "Beregner antall hele år siden en fødselsdato.",
      params: {
        // [Auto-translated] "The date of birth, usually read from a question such as {birthdate}."
        birthdate: "Fødselsdatoen, vanligvis lest fra et spørsmål som {fødselsdato}."
      }
    },
    avg: {
      // [Auto-translated] "Calculates the average of numbers provided individually or in arrays."
      description: "Beregner gjennomsnittet av tallene som oppgis individuelt eller i matriser.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to average."
        values: "Individuelle tall eller matriser av tall til gjennomsnitt."
      }
    },
    avgInArray: {
      // [Auto-translated] "Calculates the average of the numbers from a specified data field in a collection of items."
      description: "Beregner gjennomsnittet av tallene fra et spesifisert datafelt i en samling elementer.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "Samlingen av elementer som skal leses, som et Multi-Select Matrix-, Dynamic Matrix- eller Dynamic Panel-svar referert til som '{orders}'.",
        // [Auto-translated] "The quoted name of the data field to average, such as a matrix column or panel question named `'quantity'`."
        valueField: "Det siterte navnet på datafeltet som skal gjennomsnittes, for eksempel en matrisekolonne eller et panelspørsmål med navnet «kvantitet».",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`."
        filter: "Et uttrykk som velger elementer etter feltverdiene deres, for eksempel '{price} > 0'."
      }
    },
    count: {
      // [Auto-translated] "Counts individual values and array items together, including items in nested arrays. Skips `null` and `undefined`."
      description: "Teller individuelle verdier og array-elementer sammen, inkludert elementer i nestede matriser. Hopper over 'null' og 'udefinert'.",
      params: {
        // [Auto-translated] "Individual values or arrays of values to count."
        values: "Individuelle verdier eller matriser av verdier som skal telles."
      }
    },
    countInArray: {
      // [Auto-translated] "Counts how many items have a nonempty value in the specified data field."
      description: "Teller hvor mange elementer som har en ikke-tom verdi i det angitte datafeltet.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "Samlingen av elementer som skal leses, som et Multi-Select Matrix-, Dynamic Matrix- eller Dynamic Panel-svar referert til som '{orders}'.",
        // [Auto-translated] "The quoted name of the data field to check for a value, such as a matrix column or panel question named `'quantity'`."
        valueField: "Det anførte navnet på datafeltet for å sjekke for en verdi, for eksempel en matrisekolonne eller panelspørsmål med navnet «quantity».",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`."
        filter: "Et uttrykk som velger elementer etter feltverdiene deres, for eksempel '{price} > 0'."
      }
    },
    currentDate: {
      // [Auto-translated] "Returns the current date and time."
      description: "Returnerer gjeldende dato og klokkeslett."
    },
    currentYear: {
      // [Auto-translated] "Obsolete. Use the year() function instead."
      description: "Utdatert. Bruk funksjonen year() i stedet."
    },
    dateAdd: {
      // [Auto-translated] "Shifts a date by a given number of time units."
      description: "Flytter en dato med et gitt antall tidsenheter.",
      params: {
        // [Auto-translated] "The date to shift."
        date: "Datoen for å skifte.",
        // [Auto-translated] "Number of units to add. Use a negative number to subtract."
        numberToAdd: "Antall enheter som skal legges til. Bruk et negativt tall for å trekke fra.",
        // [Auto-translated] "Unit to add or subtract. Use 'days' (default), 'hours', 'minutes', 'seconds', 'months', or 'years'."
        interval: "Enhet for å legge til eller trekke fra. Bruk 'dager' (standard), 'timer', 'minutter', 'sekunder', 'måneder' eller 'år'."
      }
    },
    dateDiff: {
      // [Auto-translated] "Measures the difference between two dates in the requested unit."
      description: "Måler forskjellen mellom to datoer i den forespurte enheten.",
      params: {
        // [Auto-translated] "The start date for the comparison."
        fromDate: "Startdatoen for sammenligningen.",
        // [Auto-translated] "The end date for the comparison."
        toDate: "Sluttdatoen for sammenligningen.",
        // [Auto-translated] "Unit of the result. Use 'days' (default), 'hours', 'minutes', 'seconds', 'months', or 'years'."
        interval: "Enhet for resultatet. Bruk 'dager' (standard), 'timer', 'minutter', 'sekunder', 'måneder' eller 'år'."
      }
    },
    day: {
      // [Auto-translated] "Extracts the day of the month from a date as a number from 1 to 31."
      description: "Trekker ut månedsdagen fra en dato som et tall fra 1 til 31.",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "En datoverdi, for eksempel {startDate}. Bruker dagens dato hvis den er utelatt eller tom."
      }
    },
    diffDays: {
      // [Auto-translated] "Obsolete. Use the diffDays() function instead."
      description: "Utdatert. Bruk diffDays()-funksjonen i stedet."
    },
    displayValue: {
      // [Auto-translated] "Looks up the display text for a question's answer."
      description: "Slår opp visningsteksten for svar på et spørsmål.",
      params: {
        // [Auto-translated] "The quoted name of the question, such as 'q1'."
        questionName: "Det siterte navnet på spørsmålet, for eksempel 'q1'.",
        // [Auto-translated] "The answer to look up, such as a choice's stored value. Uses the current answer if omitted or empty."
        value: "Svaret som skal slås opp, for eksempel et valgs lagrede verdi. Bruker det gjeldende svaret hvis det er utelatt eller tomt."
      }
    },
    getComment: {
      // [Auto-translated] "Returns the comment a respondent entered for a question: the one of a given choice, or of the 'Other' item and the question comment."
      description: "Returnerer kommentaren en respondent la inn for et spørsmål: den som er valgt av et gitt valg, eller kommentaren til «Annet»-elementet og spørsmålskommentaren.",
      params: {
        // [Auto-translated] "Quoted: 'q1'"
        questionName: "Sitat: «q1»"
      }
    },
    getDate: {
      // [Auto-translated] "Converts a value to a JavaScript Date."
      description: "Konverterer en verdi til en JavaScript-dato.",
      params: {
        // [Auto-translated] "A date question's answer or a date string, such as '2026-01-15'."
        value: "Svar på et datospørsmål eller en datostreng, for eksempel '2026-01-15'."
      }
    },
    getYear: {
      // [Auto-translated] "Obsolete. Use the year() function instead."
      description: "Utdatert. Bruk funksjonen year() i stedet."
    },
    hasValue: {
      // [Auto-translated] "Returns true when the survey data holds the key, even when its value is empty (\"\", null, {} or []), and false when the key is missing."
      description: "Returnerer true når undersøkelsesdataene inneholder nøkkelen, selv når verdien er tom (\"\", null, {} eller []), og false når nøkkelen mangler.",
      params: {
        // [Auto-translated] "A value name or a path, quoted: 'q1', 'panel.q1', 'matrix.row1.col1'"
        name: "Et verdinavn eller en sti, med sitater: 'q1', 'panel.q1', 'matrix.row1.col1'"
      }
    },
    iif: {
      // [Auto-translated] "Chooses between two values based on a condition."
      description: "Velger mellom to verdier basert på en betingelse.",
      params: {
        // [Auto-translated] "An expression that determines which value to return."
        condition: "Et uttrykk som bestemmer hvilken verdi som skal returneres.",
        // [Auto-translated] "The result when the condition is truthy."
        valueIfTrue: "Resultatet når tilstanden er sannferdig.",
        // [Auto-translated] "The result when the condition is falsy."
        valueIfFalse: "Resultatet når tilstanden er falsk."
      }
    },
    isContainerReady: {
      // [Auto-translated] "Returns true if every question in the specified page or panel passes validation."
      description: "Returnerer true hvis hvert spørsmål i den angitte siden eller panelet består valideringen.",
      params: {
        // [Auto-translated] "The quoted name of the page or panel to validate, such as 'page1'."
        nameOfPanelOrPage: "Det anførte navnet på siden eller panelet som skal valideres, for eksempel 'page1'."
      }
    },
    isDisplayMode: {
      // [Auto-translated] "Returns true when the survey is in read-only display mode or preview mode."
      description: "Returnerer true når undersøkelsen er i skrivebeskyttet visningsmodus eller forhåndsvisningsmodus."
    },
    max: {
      // [Auto-translated] "Finds the largest number among individual arguments and array items."
      description: "Finner det største antallet blant individuelle argumenter og array-elementer.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to compare."
        values: "Individuelle tall eller matriser av tall å sammenligne."
      }
    },
    maxInArray: {
      // [Auto-translated] "Finds the largest number in a data field. Returns that number or a value from another field in the same item."
      description: "Finner det største tallet i et datafelt. Returnerer det tallet eller en verdi fra et annet felt i samme element.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "Samlingen av elementer som skal leses, som et Multi-Select Matrix-, Dynamic Matrix- eller Dynamic Panel-svar referert til som '{orders}'.",
        // [Auto-translated] "The quoted name of the data field to compare, such as a matrix column or panel question named `'price'`."
        valueField: "Det oppgitte navnet på datafeltet som skal sammenlignes, for eksempel en matrisekolonne eller panelspørsmål med navnet «pris».",
        // [Auto-translated] "A quoted data field name or a filter expression. If you pass a field name, the result comes from the item with the largest number."
        returnFieldOrFilter: "Et anført datafeltnavn eller et filteruttrykk. Hvis du sender et feltnavn, kommer resultatet fra elementet med det største tallet.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`. Use this parameter when `returnFieldOrFilter` specifies a data field."
        filter: "Et uttrykk som velger elementer etter feltverdiene deres, for eksempel '{price} > 0'. Bruk denne parameteren når 'returnFieldOrFilter' spesifiserer et datafelt."
      }
    },
    min: {
      // [Auto-translated] "Finds the smallest number among individual arguments and array items."
      description: "Finner det minste tallet blant individuelle argumenter og array-elementer.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to compare."
        values: "Individuelle tall eller matriser av tall å sammenligne."
      }
    },
    minInArray: {
      // [Auto-translated] "Finds the smallest number in a data field. Returns that number or a value from another field in the same item."
      description: "Finner det minste tallet i et datafelt. Returnerer det tallet eller en verdi fra et annet felt i samme element.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "Samlingen av elementer som skal leses, som et Multi-Select Matrix-, Dynamic Matrix- eller Dynamic Panel-svar referert til som '{orders}'.",
        // [Auto-translated] "The quoted name of the data field to compare, such as a matrix column or panel question named `'price'`."
        valueField: "Det oppgitte navnet på datafeltet som skal sammenlignes, for eksempel en matrisekolonne eller panelspørsmål med navnet «pris».",
        // [Auto-translated] "A quoted data field name or a filter expression. If you pass a field name, the result comes from the item with the smallest number."
        returnFieldOrFilter: "Et angitt datafeltnavn eller et filteruttrykk. Hvis du sender et feltnavn, kommer resultatet fra elementet med det minste tallet.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`. Use this parameter when `returnFieldOrFilter` specifies a data field."
        filter: "Et uttrykk som velger elementer etter feltverdiene deres, for eksempel '{price} > 0'. Bruk denne parameteren når 'returnFieldOrFilter' spesifiserer et datafelt."
      }
    },
    month: {
      // [Auto-translated] "Extracts the month from a date as a number from 1 (January) to 12 (December)."
      description: "Trekker ut måneden fra en dato som et tall fra 1 (januar) til 12 (desember).",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "En datoverdi, for eksempel {startDate}. Bruker dagens dato hvis den er utelatt eller tom."
      }
    },
    propertyValue: {
      // [Auto-translated] "Obsolete. Use a property reference such as `{$q1.visible}` instead."
      description: "Utdatert. Bruk en egenskapsreferanse som for eksempel '{$q 1.visible}' i stedet.",
      params: {
        // [Auto-translated] "The quoted name of the question, such as 'q1'."
        questionName: "Det siterte navnet på spørsmålet, for eksempel 'q1'.",
        // [Auto-translated] "The quoted name of the property to read, such as 'visible'."
        propertyName: "Det anførte navnet på eiendommen som skal leses, for eksempel 'visible'."
      }
    },
    round: {
      // [Auto-translated] "Rounds a number to the nearest value at the specified precision."
      description: "Avrunder et tall til nærmeste verdi med angitt presisjon.",
      params: {
        // [Auto-translated] "The number to round."
        num: "Tallet som skal avrundes.",
        // [Auto-translated] "Number of decimal places. Defaults to 0 for rounding to a whole number."
        precision: "Antall desimaler. Standard er 0 for avrunding til heltall."
      }
    },
    substring: {
      // [Auto-translated] "Extracts a portion of text using zero-based character positions."
      description: "Henter ut en del av teksten ved hjelp av nullbaserte tegnposisjoner.",
      params: {
        // [Auto-translated] "The text to extract from. Numbers are converted to strings before characters are extracted."
        text: "Teksten som skal trekkes ut fra. Tall konverteres til strenger før tegn trekkes ut.",
        // [Auto-translated] "Zero-based position of the first character to include."
        start: "Nullbasert posisjon for det første tegnet som skal inkluderes.",
        // [Auto-translated] "Zero-based position of the first character to leave out. Defaults to the end of the text."
        end: "Nullbasert posisjon for det første tegnet som skal utelates. Standard til slutten av teksten."
      }
    },
    sum: {
      // [Auto-translated] "Adds numbers from individual arguments and arrays, including nested arrays."
      description: "Adderer tall fra individuelle argumenter og matriser, inkludert nestede matriser.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to add."
        values: "Individuelle tall eller matriser av tall som skal legges sammen."
      }
    },
    sumInArray: {
      // [Auto-translated] "Adds the numbers from a specified data field in a collection of items."
      description: "Legger til tallene fra et angitt datafelt i en samling elementer.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "Samlingen av elementer som skal leses, som et Multi-Select Matrix-, Dynamic Matrix- eller Dynamic Panel-svar referert til som '{orders}'.",
        // [Auto-translated] "The quoted name of the data field to sum, such as a matrix column or panel question named `'total'`."
        dataFieldName: "Det siterte navnet på datafeltet som skal summeres, for eksempel en matrisekolonne eller et panelspørsmål med navnet «total».",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`."
        filter: "Et uttrykk som velger elementer etter feltverdiene deres, for eksempel '{price} > 0'."
      }
    },
    today: {
      // [Auto-translated] "Returns today's date with the time set to `00:00:00.000`. You can add or subtract days."
      description: "Returnerer dagens dato med tiden satt til '00:00:00.000'. Du kan legge til eller trekke fra dager.",
      params: {
        // [Auto-translated] "Days to shift from today. Defaults to 0. Use -1 for yesterday."
        daysToAdd: "Dager til å skifte fra i dag. Standardinnstillingen er 0. Bruk -1 for i går."
      }
    },
    trunc: {
      // [Auto-translated] "Discards digits beyond the specified number of decimal places."
      description: "Kaster sifre utover det angitte antallet desimaler.",
      params: {
        // [Auto-translated] "The number to truncate."
        num: "Tallet som skal avkortes.",
        // [Auto-translated] "Number of decimal places to keep. Defaults to 0 to keep only the integer part."
        precision: "Antall desimalplasser som skal beholdes. Standard er 0 for å beholde bare heltallsdelen."
      }
    },
    weekday: {
      // [Auto-translated] "Extracts the day of the week from a date as a number from 0 (Sunday) to 6 (Saturday)."
      description: "Trekker ut ukedagen fra en dato som et tall fra 0 (søndag) til 6 (lørdag).",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "En datoverdi, for eksempel {startDate}. Bruker dagens dato hvis den er utelatt eller tom."
      }
    },
    year: {
      // [Auto-translated] "Extracts the calendar year from a date."
      description: "Henter ut kalenderåret fra en dato.",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "En datoverdi, for eksempel {startDate}. Bruker dagens dato hvis den er utelatt eller tom."
      }
    }
  }
};

setupLocale({ localeCode: "nb", strings: nbStrings });