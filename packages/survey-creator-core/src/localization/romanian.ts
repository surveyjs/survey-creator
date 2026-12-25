import { setupLocale } from "survey-creator-core";

export const roStrings = {
  // survey templates
  survey: {
    // "Duplicate"
    duplicate: "Duplică"
  },
  // Creator tabs
  tabs: {
    // "Preview"
    preview: "Previzualizare",
    // "Themes"
    theme: "Teme",
    // "Translations"
    translation: "Traduceri",
    // [Auto-translated] "Designer"
    designer: "Designer",
    // "JSON Editor"
    json: "Editor JSON",
    // "Logic"
    logic: "Logică"
  },
  // Question types
  qt: {
    // "Default"
    default: "Implicit",
    // "Checkboxes"
    checkbox: "Casete de selectare",
    // "Long Text"
    comment: "Text lung",
    // [Auto-translated] "Rich Text"
    richtext: "Text îmbogățit",
    // "Image Picker"
    imagepicker: "Selector de imagini",
    // "Ranking"
    ranking: "Clasament",
    // "Image"
    image: "Imagine",
    // [Auto-translated] "Dropdown"
    dropdown: "Derulare",
    // "Multi-Select Dropdown"
    tagbox: "Dropdown Multi-Select",
    // "File Upload"
    file: "Încărcare fișier",
    // [Auto-translated] "HTML"
    html: "HTML",
    // "Single-Select Matrix"
    matrix: "Matrice cu selecție unică",
    // "Multi-Select Matrix"
    matrixdropdown: "Matrice cu selecție multiplă",
    // "Dynamic Matrix"
    matrixdynamic: "Matrice dinamică",
    // "Multiple Textboxes"
    multipletext: "Casete de text multiple",
    // "Panel"
    panel: "Panou",
    // "Dynamic Panel"
    paneldynamic: "Panou dinamic",
    // "Radio Button Group"
    radiogroup: "Grup de butoane radio",
    // "Rating Scale"
    rating: "Scală de evaluare",
    // [Auto-translated] "Slider"
    slider: "Glisorul",
    // "Single-Line Input"
    text: "Intrare pe un singur rând",
    // "Yes/No (Boolean)"
    boolean: "Da/Nu (Boolean)",
    // "Expression (read-only)"
    expression: "Expresie (doar citire)",
    // "Signature"
    signaturepad: "Pad de semnătură",
    // [Auto-translated] "Filter"
    filter: "Filtru",
    // "Button Group"
    buttongroup: "Grup de butoane"
  },
  toolboxCategories: {
    // [Auto-translated] "General"
    general: "General",
    // "Choice Questions"
    choice: "Întrebări de alegere",
    // "Text Input Questions"
    text: "Întrebări cu răspuns text",
    // "Containers"
    containers: "Containere",
    // "Matrix Questions"
    matrix: "Întrebări matrice",
    // "Misc"
    misc: "Diverse"
  },
  // Strings in SurveyJS Creator
  ed: {
    // "Default ({0})"
    defaultLocale: "Implicit ({0})",
    // "Settings"
    settings: "Setări",
    // "Open settings"
    settingsTooltip: "Deschideți setările",
    // "Survey Settings"
    surveySettings: "Setările chestionarului",
    // "Survey settings"
    surveySettingsTooltip: "Setările chestionarului",
    // "Theme Settings"
    themeSettings: "Setările temei",
    // "Theme settings"
    themeSettingsTooltip: "Setările temei",
    // [Auto-translated] "Creator Settings"
    creatorSettingTitle: "Setările creatorului",
    // "Show Panel"
    showPanel: "Afișează panoul",
    // "Hide Panel"
    hidePanel: "Ascunde panoul",
    // "Select previous"
    prevSelected: "Selectează precedentul",
    // "Select next"
    nextSelected: "Selectează următorul",
    // "Focus previous"
    prevFocus: "Focalizează pe precedentul",
    // "Focus next"
    nextFocus: "Focalizează pe următorul",
    // "Survey"
    surveyTypeName: "Chestionar",
    // "Page"
    pageTypeName: "Pagină",
    // "page"
    newPageName: "pagină",
    // "question"
    newQuestionName: "întrebare",
    // "panel"
    newPanelName: "panou",
    // "Preview Survey Again"
    testSurveyAgain: "Previzualizați chestionarul din nou",
    // "You had to navigate to"
    navigateToMsg: "A trebuit să navighezi la",
    // "Save Survey"
    saveSurvey: "Salvează chestionarul",
    // "Save Survey"
    saveSurveyTooltip: "Salvează chestionarul",
    // "Save Theme"
    saveTheme: "Salvează tema",
    // "Save Theme"
    saveThemeTooltip: "Salvează tema",
    // "Hide errors"
    jsonHideErrors: "Ascunde erorile",
    // "Show errors"
    jsonShowErrors: "Afișează erorile",
    // [Auto-translated] "Fix error"
    jsonFixError: "Eroare de corectare",
    // [Auto-translated] "The survey JSON must be an object."
    jsonRootNotObject: "JSON-ul sondajului trebuie să fie un obiect.",
    // "Undo"
    undo: "Anulează",
    // "Redo"
    redo: "Refă",
    // [Auto-translated] "Expand"
    expandTooltip: "Expanda",
    // [Auto-translated] "Collapse"
    collapseTooltip: "Colaps",
    // "Expand All"
    expandAllTooltip: "Extindeți tot",
    // "Collapse All"
    collapseAllTooltip: "Restrângeți tot",
    // [Auto-translated] "Zoom In"
    zoomInTooltip: "Măriți",
    // [Auto-translated] "Zoom to 100%"
    zoom100Tooltip: "Măriți la 100%",
    // [Auto-translated] "Zoom Out"
    zoomOutTooltip: "Micșorare",
    // [Auto-translated] "Lock expand/collapse state for questions"
    lockQuestionsTooltip: "Blocați starea de extindere/restrângere pentru întrebări",
    // "Show more"
    showMoreChoices: "Afișează mai multe",
    // "Show less"
    showLessChoices: "Afișează mai puține",
    // [Auto-translated] "Unknown function: \"{0}\"."
    expressionUnknownFunction: "Funcție necunoscută: \"{0}\".",
    // [Auto-translated] "Unknown functions: \"{0}\"."
    expressionUnknownFunctions: "Funcții necunoscute: \"{0}\".",
    // [Auto-translated] "Unknown variable: \"{0}\"."
    expressionUnknownVariable: "Variabilă necunoscută: \"{0}\".",
    // [Auto-translated] "Unknown variables: \"{0}\"."
    expressionUnknownVariables: "Variabile necunoscute: \"{0}\".",
    // [Auto-translated] "Syntax error."
    expressionSyntaxError: "Eroare de sintaxă.",
    // [Auto-translated] "Semantic error."
    expressionSemanticsError: "Eroare semantică.",
    // [Auto-translated] "Did you mean {0}?"
    expressionDidYouMean: "Te refereai la {0}?",
    // [Auto-translated] "Insert question or variable"
    expressionInsertVariable: "Inserează întrebare sau variabilă",
    // [Auto-translated] "Insert function"
    expressionInsertFunction: "Funcția Insert",
    // [Auto-translated] "Type to search..."
    expressionPickerSearchPlaceholder: "Tastați pentru a căuta...",
    // [Auto-translated] "Suggestions"
    expressionSuggestions: "Sugestii",
    // [Auto-translated] "Returns: {0}"
    expressionFunctionReturns: "Retururi: {0}", // {0} the function's return type
    // [Auto-translated] "Show details"
    expressionShowDetails: "Detalii emisiunii",
    // [Auto-translated] "Hide details"
    expressionHideDetails: "Ascunde detalii",
    // "Toolbox"
    toolbox: "Cutia de instrumente",
    // [Auto-translated] "Search"
    toolboxSearch: "Căutare",
    // "Type to search..."
    toolboxFilteredTextPlaceholder: "Tastați pentru a căuta...",
    // "No results found"
    toolboxNoResultsFound: "Nu au fost găsite rezultate",
    // [Auto-translated] "No properties to display"
    propertyGridEmptySurveyText: "Nicio proprietate de afișat",
    // "Type to search..."
    propertyGridFilteredTextPlaceholder: "Tastați pentru a căuta...",
    // "No results found"
    propertyGridNoResultsFound: "Nu au fost găsite rezultate",
    // [Auto-translated] "Start configuring your form"
    propertyGridPlaceholderTitle: "Începeți să configurați formularul",
    // [Auto-translated] "Click any category icon to explore survey settings. Additional settings will become available once you add a survey element to the design surface."
    propertyGridPlaceholderDescription: "Faceți clic pe orice pictogramă de categorie pentru a explora setările sondajului. Setările suplimentare vor deveni disponibile odată ce adăugați un element de chestionar la suprafața de proiectare.",
    // "Survey Results "
    surveyResults: "Rezultatele chestionarului ",
    // "As Table"
    surveyResultsTable: "Ca tabel",
    // "As JSON"
    surveyResultsJson: "Ca JSON",
    // "Question Title"
    resultsTitle: "Titlul întrebării",
    // "Question Name"
    resultsName: "Numele întrebării",
    // "Answer Value"
    resultsValue: "Valoarea răspunsului",
    // "Display Value"
    resultsDisplayValue: "Valoare afișată",
    // "Modified"
    modified: "Modificat",
    // "Saving"
    saving: "Se salvează",
    // "Saved"
    saved: "Salvat",
    // "Error! Editor content is not saved."
    saveError: "Eroare! Conținutul editorului nu este salvat.",
    // "Theme Settings"
    themePropertyGridTitle: "Setări de temă",
    // [Auto-translated] "Add Language"
    addLanguageTooltip: "Adăugați limbă",
    // "Languages"
    translationLanguages: "Limbi",
    // "Are you certain you wish to delete all strings for this language?"
    translationDeleteLanguage: "Sigur doriți să ștergeți toate șirurile pentru această limbă?",
    // "Select language to translate"
    translationAddLanguage: "Selectați limba pentru traducere",
    // "All Strings"
    translationShowAllStrings: "Toate șirurile",
    // "Used Strings Only"
    translationShowUsedStringsOnly: "Doar șirurile folosite",
    // [Auto-translated] "Used Strings"
    translationUsedStrings: "Corzi folosite",
    // [Auto-translated] "Strings to show"
    translationStringsFilter: "Șiruri de arătat",
    // "All Pages"
    translationShowAllPages: "Toate paginile",
    // "No strings to translate. Please change the filter."
    translationNoStrings: "Nu există șiruri de tradus. Vă rugăm să schimbați filtrul.",
    // "Export to CSV"
    translationExportToSCVButton: "Exportă în CSV",
    // "Import from CSV"
    translationImportFromSCVButton: "Importă din CSV",
    // "Auto-translate All"
    translateUsigAI: "Traducere automată a tuturor",
    // "Translate from: "
    translateUsigAIFrom: "Traducere din: ",
    // [Auto-translated] "Translate remaining strings"
    translateRemainingStrings: "Translatează corzile rămase",
    // "Untranslated strings"
    translationDialogTitle: "Șiruri netraduse",
    // "Merge {0} with default locale"
    translationMergeLocaleWithDefault: "Fuzionați {0} cu locația implicită",
    // "Translation..."
    translationPlaceHolder: "Traducere...",
    // "Source: "
    translationSource: "Sursă: ",
    // "Target: "
    translationTarget: "Țintă: ",
    // [Auto-translated] "Element"
    translationColumnElement: "Element",
    // [Auto-translated] "String"
    translationColumnString: "String",
    // [Auto-translated] "Source language"
    translationSourceLanguage: "Limba sursă",
    // [Auto-translated] "Target language"
    translationTargetLanguage: "Limba țintă",
    // [Auto-translated] "{0} of {1} strings translated"
    translationProgress: "{0} {1} corzi traduse",
    // [Auto-translated] "Are you certain you wish to delete all translated strings for the selected language?"
    translationClearProgress: "Ești sigur că dorești să ștergi toate șirurile traduse pentru limba selectată?",
    // [Auto-translated] "Form"
    translationSideBySideViewForm: "Formă",
    // [Auto-translated] "Grid"
    translationSideBySideViewGrid: "Grid",
    // [Auto-translated] "View"
    translationView: "Vizualizare",
    // [Auto-translated] "Translate Manually"
    translationTranslateManually: "Traduce manual",
    // [Auto-translated] "Clear All"
    translationClearAll: "Șterge totul",
    // [Auto-translated] "Clear all translations for {0}?"
    translationClearAllTitle: "Ștergi toate traducerile pentru {0}?",
    // [Auto-translated] "You can restore these translations with Undo."
    translationClearAllMessage: "Poți restaura aceste traduceri cu butonul „Anulează” din bara de instrumente.",
    // [Auto-translated] "Actions"
    translationActions: "Acțiuni",
    // [Auto-translated] "Download as CSV"
    translationDownloadCSV: "Descarcă ca CSV",
    // [Auto-translated] "Translate strings"
    translateStrings: "Translatează corzile",
    // [Auto-translated] "Survey Strings"
    translationSurveyStrings: "String de sondaj",
    // [Auto-translated] "No strings to translate"
    translationStateNothingToTranslate: "Fără corzi de tradus",
    // [Auto-translated] "All strings are translated"
    translationStateAllTranslated: "Toate corzile sunt traduse",
    // [Auto-translated] "{0} strings are not translated"
    translationStateUntranslated: "{0} șirurile nu sunt traduse",
    // [Auto-translated] "YouTube links are not supported."
    translationYouTubeNotSupported: "Linkurile YouTube nu sunt acceptate.",
    // "Export"
    themeExportButton: "Exportă",
    // "Import"
    themeImportButton: "Importă",
    // "Export"
    surveyJsonExportButton: "Exportă",
    // "Import"
    surveyJsonImportButton: "Importă",
    // "Copy to clipboard"
    surveyJsonCopyButton: "Copiază în clipboard",
    // [Auto-translated] "Format JSON"
    surveyJsonFormatButton: "Format JSON",
    // "Reset theme settings to default"
    themeResetButton: "Resetează setările temei la implicit",
    // "Do you really want to reset the theme? All your customizations will be lost."
    themeResetConfirmation: "Sigur doriți să resetați tema? Toate personalizările dvs. vor fi pierdute.",
    // "Yes, reset the theme"
    themeResetConfirmationOk: "Da, resetează tema",
    // "Add Question"
    addNewQuestion: "Adaugă întrebare",
    // [Auto-translated] "Select question type"
    selectQuestionType: "Selectează tipul întrebării",
    // "Select page..."
    selectPage: "Selectează pagina...",
    // "Choices are copied from"
    carryForwardChoicesCopied: "Opțiunile sunt copiate de la",
    // "Choices are loaded from a web service."
    choicesLoadedFromWebText: "Opțiunile sunt încărcate de la un serviciu web.",
    // "Go to settings"
    choicesLoadedFromWebLinkText: "Mergeți la setări",
    // "Preview of loaded choice options"
    choicesLoadedFromWebPreviewTitle: "Previzualizare opțiuni încărcate",
    // [Auto-translated] "Edit expression"
    expressionBannerLinkText: "Editare expresie",
    // "HTML content will be here."
    htmlPlaceHolder: "Conținutul HTML va fi aici.",
    // "Drop a question from the toolbox here."
    panelPlaceHolder: "Lăsați o întrebare din cutia de instrumente aici.",
    // "The survey is empty. Drag an element from the toolbox or click the button below."
    surveyPlaceHolder: "Chestionarul este gol. Trageți un element din cutia de instrumente sau faceți clic pe butonul de mai jos.",
    // "The page is empty. Drag an element from the toolbox or click the button below."
    pagePlaceHolder: "Pagina este goală. Trageți un element din cutia de instrumente sau faceți clic pe butonul de mai jos.",
    // "Drag and drop an image here or click the button below and choose an image to upload"
    imagePlaceHolder: "Trageți și lăsați o imagine aici sau faceți clic pe butonul de mai jos și alegeți o imagine de încărcat",
    // "Click the \"Add Question\" button below to start creating your form."
    surveyPlaceHolderMobile: "Faceți clic pe butonul \"Adaugă întrebare\" de mai jos pentru a începe crearea formularului.",
    // [Auto-translated] "Your form is empty"
    surveyPlaceholderTitle: "Formularul tău este gol",
    // [Auto-translated] "Your form is empty"
    surveyPlaceholderTitleMobile: "Formularul tău este gol",
    // [Auto-translated] "Drag an element from the toolbox or click the button below."
    surveyPlaceholderDescription: "Trageți un element din caseta de instrumente sau faceți clic pe butonul de mai jos.",
    // [Auto-translated] "Drag an element from the toolbox or click the button below."
    surveyPlaceholderDescriptionMobile: "Trageți un element din caseta de instrumente sau faceți clic pe butonul de mai jos.",
    // [Auto-translated] "No preview"
    previewPlaceholderTitle: "Fără previzualizare",
    // [Auto-translated] "No preview"
    previewPlaceholderTitleMobile: "Fără previzualizare",
    // [Auto-translated] "The survey doesn't contain any visible elements."
    previewPlaceholderDescription: "Sondajul nu conține elemente vizibile.",
    // [Auto-translated] "The survey doesn't contain any visible elements."
    previewPlaceholderDescriptionMobile: "Sondajul nu conține elemente vizibile.",
    // [Auto-translated] "No strings to translate"
    translationsPlaceholderTitle: "Fără șiruri de tradus",
    // [Auto-translated] "No strings to translate"
    translationsPlaceholderTitleMobile: "Fără șiruri de tradus",
    // [Auto-translated] "Add elements to your form or change the strings filter in the toolbar."
    translationsPlaceholderDescription: "Adăugați elemente la formular sau modificați filtrul șiruri din bara de instrumente.",
    // [Auto-translated] "Add elements to your form or change the strings filter in the toolbar."
    translationsPlaceholderDescriptionMobile: "Adăugați elemente la formular sau modificați filtrul șiruri din bara de instrumente.",
    // "Click the \"Add Question\" button below to add a new element to the page."
    pagePlaceHolderMobile: "Faceți clic pe butonul \"Adaugă întrebare\" de mai jos pentru a adăuga un nou element pe pagină.",
    // "Click the \"Add Question\" button below to add a new element to the panel."
    panelPlaceHolderMobile: "Faceți clic pe butonul \"Adaugă întrebare\" de mai jos pentru a adăuga un nou element în panou.",
    // "Click the button below and choose an image to upload"
    imagePlaceHolderMobile: "Faceți clic pe butonul de mai jos și alegeți o imagine de încărcat",
    // "Choose Image"
    imageChooseImage: "Alegeți imaginea",
    // "Add {0}"
    addNewTypeQuestion: "Adăugați {0}", // {0} is localizable question type
    // [Auto-translated] "[LOGO]"
    chooseLogoPlaceholder: "[LOGO]",
    // [Auto-translated] "Upload logo"
    chooseLogoAriaLabel: "Logo-ul de încărcare",
    // "Item "
    choices_Item: "Element ",
    // "Select a file"
    selectFile: "Selectați un fișier",
    // "Remove the file"
    removeFile: "Eliminați fișierul",
    lg: {
      // "Add New Rule"
      addNewItem: "Adăugați regulă nouă",
      // "Create a rule to customize the flow of the survey."
      empty_tab: "Creați o regulă pentru a personaliza fluxul chestionarului.",
      // [Auto-translated] "No logical rules"
      logicPlaceholderTitle: "Fără reguli logice",
      // [Auto-translated] "No logical rules"
      logicPlaceholderTitleMobile: "Fără reguli logice",
      // [Auto-translated] "Create a rule to customize the flow of the survey."
      logicPlaceholderDescription: "Creați o regulă pentru a personaliza fluxul sondajului.",
      // [Auto-translated] "Create a rule to customize the flow of the survey."
      logicPlaceholderDescriptionMobile: "Creați o regulă pentru a personaliza fluxul sondajului.",
      // "Show/hide page"
      page_visibilityName: "Afișează/ascunde pagina",
      // "Enable/disable page"
      page_enableName: "Activează/dezactivează pagina",
      // "Make page required"
      page_requireName: "Fă pagina obligatorie",
      // "Show/hide panel"
      panel_visibilityName: "Afișează/ascunde panoul",
      // "Enable/disable panel"
      panel_enableName: "Activează/dezactivează panoul",
      // "Make panel required"
      panel_requireName: "Fă panoul obligatoriu",
      // "Show/hide question"
      question_visibilityName: "Afișează/ascunde întrebarea",
      // "Enable/disable question"
      question_enableName: "Activează/dezactivează întrebarea",
      // "Make question required"
      question_requireName: "Fă întrebarea obligatorie",
      // "Reset question value"
      question_resetValueName: "Resetează valoarea întrebării",
      // "Set question value"
      question_setValueName: "Setează valoarea întrebării",
      // "Show/hide column"
      column_visibilityName: "Afișează/ascunde coloana",
      // "Enable/disable column"
      column_enableName: "Activează/dezactivează coloana",
      // "Make column required"
      column_requireName: "Fă coloana obligatorie",
      // "Reset column value"
      column_resetValueName: "Resetează valoarea coloanei",
      // "Set column value"
      column_setValueName: "Setează valoarea coloanei",
      // "Complete survey"
      trigger_completeName: "Finalizează chestionarul",
      // "Set answer"
      trigger_setvalueName: "Setează răspunsul",
      // "Copy answer"
      trigger_copyvalueName: "Copiază răspunsul",
      // "Skip to question"
      trigger_skipName: "Sari la întrebare",
      // "Run expression"
      trigger_runExpressionName: "Execută expresia",
      // "Set \"Thank You\" page markup"
      completedHtmlOnConditionName: "Setează marcajul paginii de „Mulțumire”",
      // "Make the page visible when the logical expression evaluates to true. Otherwise, keep the page invisible."
      page_visibilityDescription: "Faceți pagina vizibilă atunci când expresia logică evaluează la adevărat. În caz contrar, mențineți pagina invizibilă.",
      // "Make the page visible when the logical expression evaluates to true. Otherwise, keep the panel invisible."
      panel_visibilityDescription: "Faceți pagina vizibilă atunci când expresia logică evaluează la adevărat. În caz contrar, mențineți panoul invizibil.",
      // "Make the panel and all elements inside it enabled when the logical expression evaluates to true. Otherwise, keep them disabled."
      panel_enableDescription: "Faceți panoul și toate elementele din interiorul său activate atunci când expresia logică evaluează la adevărat. În caz contrar, mențineți-le dezactivate.",
      // "Make the question visible when the logical expression evaluates to true. Otherwise, keep the question invisible."
      question_visibilityDescription: "Faceți întrebarea vizibilă atunci când expresia logică evaluează la adevărat. În caz contrar, mențineți întrebarea invizibilă.",
      // "Make the question enabled when the logical expression evaluates to true. Otherwise, keep the question disabled."
      question_enableDescription: "Faceți întrebarea activată atunci când expresia logică evaluează la adevărat. În caz contrar, mențineți întrebarea dezactivată.",
      // "Question becomes required when the logical expression evaluates to true."
      question_requireDescription: "Întrebarea devine obligatorie atunci când expresia logică evaluează la adevărat.",
      // "When the logical expression evaluates to true, the survey ends, and the respondent sees the \"Thank you\" page."
      trigger_completeDescription: "Când expresia logică evaluează la adevărat, chestionarul se încheie, iar respondentul vede pagina de „Mulțumire”.",
      // "When question values used in the logical expression are changed, and the expression evaluates to true, the specified value is assigned to the selected question."
      trigger_setvalueDescription: "Când valorile întrebărilor utilizate în expresia logică se schimbă și expresia evaluează la adevărat, valoarea specificată este atribuită întrebării selectate.",
      // "When question values used in the logical expression are changed, and the expression evaluates to true, the value of the selected question is copied to another question."
      trigger_copyvalueDescription: "Când valorile întrebărilor utilizate în expresia logică se schimbă și expresia evaluează la adevărat, valoarea întrebării selectate este copiată în altă întrebare.",
      // "When the logical expression evaluates to true, the survey focuses/jumps to the selected question."
      trigger_skipDescription: "Când expresia logică evaluează la adevărat, chestionarul se concentrează/sare la întrebarea selectată.",
      // "When the logical expression evaluates to true, the survey evaluates another expression. Optionally, the result of the latter expression can be assigned as a value to the selected question"
      trigger_runExpressionDescription: "Când expresia logică evaluează la adevărat, chestionarul evaluează o altă expresie. Opțional, rezultatul ultimei expresii poate fi atribuit ca valoare întrebării selectate",
      // "If the logical expression evaluates to true, the \"Thank You\" page displays the specified content."
      completedHtmlOnConditionDescription: "Dacă expresia logică evaluează la adevărat, pagina de „Mulțumire” afișează conținutul specificat.",
      // "New rule"
      itemEmptyExpressionText: "Regulă nouă",
      // "make page {0} visible"
      page_visibilityText: "face pagina {0} vizibilă", // {0} page name
      // "make panel {0} visible"
      panel_visibilityText: "face panoul {0} vizibil", // {0} panel name
      // "make panel {0} enable"
      panel_enableText: "face panoul {0} activ", // {0} panel name
      // "make question {0} visible"
      question_visibilityText: "face întrebarea {0} vizibilă", // {0} question name
      // "make question {0} enable"
      question_enableText: "face întrebarea {0} activă", // {0} question name
      // "make question {0} required"
      question_requireText: "face întrebarea {0} obligatorie", // {0} question name
      // "reset value for question: {0}"
      question_resetValueText: "resetează valoarea pentru întrebarea: {0}", // {0} question name.
      // "assign value: {1} to question: {0}"
      question_setValueText: "atribuiți valoarea: {1} întrebării: {0}", // {0} question name and {1} setValueExpression
      // "make column {0} of question {1} visible"
      column_visibilityText: "face coloana {0} a întrebării {1} vizibilă", // {0} column name, {1} question name
      // "make column {0} of question {1} enable"
      column_enableText: "face coloana {0} a întrebării {1} activă", // {0} column name, {1} question name
      // "make column {0} of question {1} required"
      column_requireText: "face coloana {0} a întrebării {1} obligatorie", // {0} column name, {1} question name
      // "reset cell value for column: {0}"
      column_resetValueText: "resetează valoarea celulei pentru coloana: {0}", // {0} column name
      // "assign cell value: {1} to column: {0}"
      column_setValueText: "atribuiți valoarea celulei: {1} coloanei: {0}", // {0} column name and {1} setValueExpression
      // "An expression whose result will be assigned to the target question."
      setValueExpressionPlaceholder: "O expresie al cărei rezultat va fi atribuit întrebării țintă.",
      // [Auto-translated] "Enter a value..."
      calculatedValuePlaceholder: "Introdu o valoare...",
      // "survey becomes completed"
      trigger_completeText: "chestionarul devine completat",
      // "set into question: {0} value {1}"
      trigger_setvalueText: "setați în întrebarea: {0} valoarea {1}", // {0} question name, {1} setValue
      // "clear question value: {0}"
      trigger_setvalueEmptyText: "ștergeți valoarea întrebării: {0}", // {0} question name
      // "copy into question: {0} value from question {1}"
      trigger_copyvalueText: "copiați în întrebarea: {0} valoarea din întrebarea {1}", // {0} and {1} question names
      // "survey skip to the question {0}"
      trigger_skipText: "chestionarul sare la întrebarea {0}", // {0} question name
      // "run expression: '{0}'"
      trigger_runExpressionText1: "execută expresia: '{0}'", // {0} the expression
      // " and set its result into question: {0}"
      trigger_runExpressionText2: " și setați rezultatul acesteia în întrebarea: {0}", // {0} question name
      // "show custom text for the \"Thank You\" page."
      completedHtmlOnConditionText: "afișați text personalizat pentru pagina de „Mulțumire”.",
      // "All Questions"
      showAllQuestions: "Toate întrebările",
      // "All Action Types"
      showAllActionTypes: "Toate tipurile de acțiuni",
      // "Condition(s)"
      conditions: "Condiție(i)",
      // "Action(s)"
      actions: "Acțiune(i)",
      // "Define action(s)"
      actionsEditorTitle: "Definește acțiune(i)",
      // "Delete Action"
      deleteAction: "Șterge acțiunea",
      // "Add Action"
      addNewAction: "Adaugă acțiune",
      // "Select action..."
      selectedActionCaption: "Selectează acțiunea...",
      // "The logic expression is empty or invalid. Please correct it."
      expressionInvalid: "Expresia logică este goală sau invalidă. Vă rugăm să o corectați.",
      // "Please fix issues in your action(s)."
      actionInvalid: "Vă rugăm să remediați problemele în acțiunile dvs.",
      // "Logical rules are incomplete"
      uncompletedRule_title: "Regulile logice sunt incomplete",
      // "You have not completed some of the logical rules. If you leave the tab now, the changes will be lost. Do you still want to leave the tab without completing the changes?"
      uncompletedRule_text: "Nu ați completat unele dintre regulile logice. Dacă părăsiți fila acum, modificările vor fi pierdute. Doriți să părăsiți fila fără a completa modificările?",
      // "Yes"
      uncompletedRule_apply: "Da",
      // "No, I want to complete the rules"
      uncompletedRule_cancel: "Nu, vreau să completez regulile"
    }
  },
  // Host application variables
  vp: {
    // [Auto-translated] "Variable preset"
    selectorTitle: "Presetare variabilă",
    // [Auto-translated] "None"
    noPreset: "Niciuna",
    // [Auto-translated] "View variable values"
    view: "Vizualizarea valorilor variabilelor",
    // [Auto-translated] "Variable values"
    viewTitle: "Valori ale variabilelor",
    // [Auto-translated] "Manage presets"
    edit: "Presetări de gestionare",
    // [Auto-translated] "Variable Presets"
    editorTitle: "Presetări variabile",
    // [Auto-translated] "Preset"
    presetName: "Presetare",
    // [Auto-translated] "Description"
    presetDescription: "Descriere",
    // [Auto-translated] "Add preset"
    addPreset: "Adăugă preset",
    // [Auto-translated] "New preset"
    newPresetName: "Noua presetare",
    // [Auto-translated] "Delete preset"
    deletePreset: "Șterge preseta",
    // [Auto-translated] "Back"
    back: "Înapoi",
    // [Auto-translated] "A preset with this name already exists"
    presetNameIsNotUnique: "Există deja un preset cu acest nume",
    // [Auto-translated] "Enter a preset name"
    presetNameIsEmpty: "Introduceți un nume presetat",
    // [Auto-translated] "Preset"
    listNameColumn: "Presetare",
    // [Auto-translated] "Description"
    listDescriptionColumn: "Descriere"
  },
  // AI assistant for expressions and conditions
  aiex: {
    // [Auto-translated] "Expression Assistant"
    title: "Asistent de expresie",
    // [Auto-translated] "Write with AI"
    actionTitle: "Scrie cu AI",
    // [Auto-translated] "Describe what the expression should do"
    promptTitle: "Descrie ce ar trebui să facă expresia",
    // [Auto-translated] "For example: show this question when the respondent is 18 or older"
    promptPlaceholder: "De exemplu: arată această întrebare când respondentul are 18 ani sau mai mult",
    // [Auto-translated] "Describe the condition in words"
    promptLineTitle: "Descrie condiția în cuvinte",
    // [Auto-translated] "Generate"
    generate: "Generează",
    // [Auto-translated] "Refine"
    refine: "Rafinare",
    // [Auto-translated] "Explain"
    explain: "Explică",
    // [Auto-translated] "Stop"
    stop: "Stop",
    // [Auto-translated] "Accept"
    accept: "Acceptă",
    // [Auto-translated] "Reject"
    reject: "Respinge",
    // [Auto-translated] "Apply fix: {0}"
    applyFix: "Aplică soluția: {0}",
    // [Auto-translated] "Current expression"
    currentExpression: "Expresia curentă",
    // [Auto-translated] "Suggested expression"
    newExpression: "Expresie sugerată",
    // [Auto-translated] "Reads as"
    readsAs: "Se citește ca",
    // [Auto-translated] "The assistant's explanation"
    explanation: "Explicația asistentului",
    // [Auto-translated] "Check results"
    findings: "Verifică rezultatele",
    // [Auto-translated] "Error"
    severityError: "Eroare",
    // [Auto-translated] "Warning"
    severityWarning: "Atenție",
    // [Auto-translated] "Info"
    severityInfo: "Informații",
    // [Auto-translated] "in \"{0}\""
    inAction: "în \"{0}\"",
    // [Auto-translated] "Describe the expression and select Generate."
    statusReady: "Descrie expresia și selectează Generate.",
    // [Auto-translated] "Waiting for the assistant..."
    statusLoading: "Așteptând asistenta...",
    // [Auto-translated] "The request was cancelled."
    statusCancelled: "Cererea a fost anulată.",
    // [Auto-translated] "The assistant reported: {0}"
    statusError: "Asistentul a raportat: {0}",
    // [Auto-translated] "The assistant did not suggest an expression."
    statusEmpty: "Asistentul nu a sugerat nicio expresie.",
    // [Auto-translated] "Review the suggested expression."
    statusReview: "Revizuiește expresia sugerată.",
    // [Auto-translated] "The assistant explained the current expression."
    statusExplained: "Asistentul i-a explicat expresia curentă.",
    // [Auto-translated] "The suggested expression has errors and cannot be accepted."
    blockedByErrors: "Expresia sugerată conține erori și nu poate fi acceptată.",
    // [Auto-translated] "The suggested expression could not be checked for every place it is written to, so it cannot be accepted."
    notChecked: "Expresia sugerată nu putea fi verificată pentru fiecare loc în care este scrisă, deci nu poate fi acceptată.",
    // [Auto-translated] "Add an action to the rule before asking the assistant."
    noActions: "Adaugă o acțiune la regulă înainte de a întreba asistentul.",
    // [Auto-translated] "The first suggestion had errors and was corrected automatically."
    fixedAutomatically: "Prima sugestie avea erori și a fost corectată automat."
  },
  // Property Editors
  pe: {
    panel: {
      // "Panel name"
      name: "Numele panoului",
      // "Panel title"
      title: "Titlul panoului",
      // "Panel description"
      description: "Descrierea panoului",
      // "Make the panel visible if"
      visibleIf: "Fă panoul vizibil dacă",
      // "Make the panel required if"
      requiredIf: "Fă panoul obligatoriu dacă",
      // "Question order within the panel"
      questionOrder: "Ordinea întrebărilor în panou",
      // "Move the panel to page"
      page: "Mută panoul la pagina",
      // "Display the panel on a new line"
      startWithNewLine: "Afișează panoul pe un rând nou",
      // "Panel collapse state"
      state: "Starea de colaps a panoului",
      // "Inline panel width"
      width: "Lățimea panoului inline",
      // "Minimum panel width"
      minWidth: "Lățimea minimă a panoului",
      // "Maximum panel width"
      maxWidth: "Lățimea maximă a panoului",
      // [Auto-translated] "Number this panel"
      showNumber: "Numerotați acest panou"
    },
    panellayoutcolumn: {
      // [Auto-translated] "Effective width, %"
      effectiveWidth: "Lățimea efectivă, %",
      // [Auto-translated] "Question title width, px"
      questionTitleWidth: "Lățimea titlului întrebării, px"
    },
    paneldynamic: {
      // "Panel name"
      name: "Numele panoului",
      // "Panel title"
      title: "Titlul panoului",
      // "Panel description"
      description: "Descrierea panoului",
      // [Auto-translated] "Entry display mode"
      displayMode: "Mod de afișare a intrării",
      // "Make the panel visible if"
      visibleIf: "Fă panoul vizibil dacă",
      // "Make the panel required if"
      requiredIf: "Fă panoul obligatoriu dacă",
      // "Move the panel to page"
      page: "Mută panoul la pagina",
      // "Display the panel on a new line"
      startWithNewLine: "Afișează panoul pe un rând nou",
      // "Panel collapse state"
      state: "Starea de colaps a panoului",
      // "Inline panel width"
      width: "Lățimea panoului inline",
      // "Minimum panel width"
      minWidth: "Lățimea minimă a panoului",
      // "Maximum panel width"
      maxWidth: "Lățimea maximă a panoului",
      // [Auto-translated] "Confirm entry removal"
      confirmDelete: "Confirmați eliminarea intrării",
      // "Entry description pattern"
      templateDescription: "Model de descriere a panoului",
      // "Entry title pattern"
      templateTitle: "Model de titlu a panoului",
      // [Auto-translated] "Entry title placeholder"
      templateTitlePlaceholder: "Titlu de intrare provizoriu",
      // "Empty panel text"
      noEntriesText: "Text panou gol",
      // "Tab title pattern"
      templateTabTitle: "Model de titlu a filei",
      // "Tab title placeholder"
      tabTitlePlaceholder: "Locaș pentru titlul filei",
      // "Make an individual entry visible if"
      templateVisibleIf: "Fă un panou individual vizibil dacă",
      // [Auto-translated] "Number the panel"
      showNumber: "Numerotați panoul",
      // "Panel title alignment"
      titleLocation: "Alinierea titlului panoului",
      // "Panel description alignment"
      descriptionLocation: "Alinierea descrierii panoului",
      // "Question title alignment"
      templateQuestionTitleLocation: "Alinierea titlului întrebării",
      // [Auto-translated] "Question title width"
      templateQuestionTitleWidth: "Lățimea titlului întrebării",
      // "Error message alignment"
      templateErrorLocation: "Alinierea mesajului de eroare",
      // "New entry location"
      newPanelPosition: "Locația noului panou",
      // [Auto-translated] "Entries per page"
      pageSize: "Înscrieri pe pagină",
      // [Auto-translated] "Allow users to sort entries"
      allowSort: "Permite utilizatorilor să sorteze intrările",
      // "Prevent duplicate responses in the following question"
      keyName: "Prevenirea răspunsurilor duplicate în următoarea întrebare"
    },
    question: {
      // "Question name"
      name: "Numele întrebării",
      // "Question title"
      title: "Titlul întrebării",
      // "Question description"
      description: "Descrierea întrebării",
      // [Auto-translated] "Show the title and description"
      showTitle: "Afișați titlul și descrierea",
      // "Make the question visible if"
      visibleIf: "Fă întrebarea vizibilă dacă",
      // "Make the question required if"
      requiredIf: "Fă întrebarea obligatorie dacă",
      // "Move the question to page"
      page: "Mută întrebarea la pagina",
      // "Question box collapse state"
      state: "Starea de colaps a casetei întrebării",
      // [Auto-translated] "Number this question"
      showNumber: "Numerotați această întrebare",
      // "Question title alignment"
      titleLocation: "Alinierea titlului întrebării",
      // "Question description alignment"
      descriptionLocation: "Alinierea descrierii întrebării",
      // "Error message alignment"
      errorLocation: "Alinierea mesajului de eroare",
      // "Increase the inner indent"
      indent: "Crește indentarea internă",
      // "Inline question width"
      width: "Lățimea întrebării inline",
      // "Minimum question width"
      minWidth: "Lățimea minimă a întrebării",
      // "Maximum question width"
      maxWidth: "Lățimea maximă a întrebării",
      // "Update input field value"
      textUpdateMode: "Actualizează valoarea câmpului de intrare"
    },
    signaturepad: {
      // "Signature area width"
      signatureWidth: "Lățimea zonei de semnătură",
      // "Signature area height"
      signatureHeight: "Înălțimea zonei de semnătură",
      // "Auto-scale the signature area"
      signatureAutoScaleEnabled: "Auto-scalare zona de semnătură",
      // "Show a placeholder within signature area"
      showPlaceholder: "Afișează un locaș în zona de semnătură",
      // "Placeholder text"
      placeholder: "Text locaș",
      // "Placeholder text in read-only or preview mode"
      placeholderReadOnly: "Text locaș în modul doar citire sau previzualizare",
      // "Show the Clear button within signature area"
      allowClear: "Afișează butonul de ștergere în zona de semnătură",
      // "Minimum stroke width"
      penMinWidth: "Lățimea minimă a creionului",
      // "Maximum stroke width"
      penMaxWidth: "Lățimea maximă a creionului",
      // "Stroke color"
      penColor: "Culoarea creionului"
    },
    comment: {
      // "Input field height (in lines)"
      rows: "Înălțimea câmpului de intrare (în linii)"
    },
    // "Question numbering"
    showQuestionNumbers: "Numerotarea întrebărilor",
    // "Question indexing type"
    questionStartIndex: "Tipul de indexare a întrebărilor",
    expression: {
      // "Expression name"
      name: "Numele expresiei",
      // "Expression title"
      title: "Titlul expresiei",
      // "Expression description"
      description: "Descrierea expresiei",
      // "Expression"
      expression: "Expresie"
    },
    trigger: {
      // "Expression"
      expression: "Expresie"
    },
    calculatedvalue: {
      // "Expression"
      expression: "Expresie"
    },
    filter: {
      // [Auto-translated] "Question to filter"
      targetQuestion: "Întrebare de filtrat",
      // [Auto-translated] "Filter fields"
      fields: "Câmpuri de filtrare",
      // [Auto-translated] "Show quick filters"
      showQuickFilters: "Afișează filtre rapide",
      // [Auto-translated] "Show search bar"
      showSearchBar: "Afișează bara de căutare",
      // [Auto-translated] "Fields to search"
      searchFields: "Câmpuri de căutat",
      // [Auto-translated] "Search placeholder text"
      searchPlaceholder: "Caută textul placeholder",
      // [Auto-translated] "Show the All Filters button"
      showAllFiltersButton: "Afișează butonul Toate filtrele",
      // [Auto-translated] "Filter presets"
      presets: "Presetări de filtru",
      // [Auto-translated] "Default preset"
      defaultPreset: "Presetare implicită",
      // [Auto-translated] "Show presets"
      showPresets: "Afișează presetările",
      // [Auto-translated] "Allow users to edit presets"
      allowEditPresets: "Permiteți utilizatorilor să editeze presetările",
      // [Auto-translated] "Allow users to add presets"
      allowAddPresets: "Permiteți utilizatorilor să adauge presetări",
      // [Auto-translated] "Allow users to delete presets"
      allowDeletePresets: "Permiteți utilizatorilor să șteargă presetările"
    },
    filterpreset: {
      // [Auto-translated] "Preset name"
      name: "Nume presetat",
      // [Auto-translated] "Preset title"
      title: "Titlu presetat",
      // [Auto-translated] "Filter expression"
      expression: "Expresie de filtru",
      // [Auto-translated] "Allow users to edit this preset"
      allowEdit: "Permiteți utilizatorilor să editeze această presetare",
      // [Auto-translated] "Allow users to delete this preset"
      allowDelete: "Permiteți utilizatorilor să șteargă această presetare"
    },
    filterfield: {
      // [Auto-translated] "Field name"
      name: "Denumirea domeniului",
      // [Auto-translated] "Field title"
      title: "Titlul terenului",
      // [Auto-translated] "Available operators"
      operators: "Operatori disponibili",
      // [Auto-translated] "Show in quick filters"
      showInQuickFilters: "Afișează în filtre rapide"
    },
    sortcriterion: {
      // [Auto-translated] "Sort by"
      field: "Sortează după",
      // [Auto-translated] "Order"
      direction: "Ordinea"
    },
    urlconditionitem: {
      // [Auto-translated] "Expression"
      expression: "Exprimare"
    },
    htmlconditionitem: {
      // [Auto-translated] "Expression"
      expression: "Exprimare"
    },
    // survey templates
    survey: {
      // "Survey title"
      title: "Titlul chestionarului",
      // "Survey description"
      description: "Descrierea chestionarului",
      // [Auto-translated] "Make the survey read-only"
      readOnly: "Faceți chestionarul doar în citire",
      // [Auto-translated] "Regional formats"
      regionalFormat: "Formate regionale"
    },
    page: {
      // [Auto-translated] "Page name"
      name: "Numele paginii",
      // "Page title"
      title: "Titlul paginii",
      // [Auto-translated] "Page description"
      description: "Descrierea paginii",
      // "Make the page visible if"
      visibleIf: "Fă pagina vizibilă dacă",
      // "Make the page required if"
      requiredIf: "Fă pagina obligatorie dacă",
      // "Time limit to complete the page"
      timeLimit: "Limită de timp pentru finalizarea paginii",
      // "Question order on the page"
      questionOrder: "Ordinea întrebărilor pe pagină"
    },
    matrixdropdowncolumn: {
      // "Column name"
      name: "Numele coloanei",
      // "Column title"
      title: "Titlul coloanei",
      // "Prevent duplicate responses"
      isUnique: "Prevenirea răspunsurilor duplicate",
      // "Column width"
      width: "Lățimea coloanei",
      // "Minimum column width"
      minWidth: "Lățimea minimă a coloanei",
      // "Input field height (in lines)"
      rows: "Înălțimea câmpului de intrare (în linii)",
      // "Make the column visible if"
      visibleIf: "Fă coloana vizibilă dacă",
      // "Make the column required if"
      requiredIf: "Fă coloana obligatorie dacă",
      // "Each option in a separate column"
      showInMultipleColumns: "Fiecare opțiune într-o coloană separată",
      // [Auto-translated] "Allow sorting by this column"
      allowSort: "Permiteți sortarea după această coloană"
    },
    matrixcolumn: {
      // [Auto-translated] "Clear others in the same row"
      isExclusive: "Ștergeți altele din același rând"
    },
    multipletextitem: {
      // "Name"
      name: "Nume",
      // "Title"
      title: "Titlu"
    },
    masksettings: {
      // "Save masked value in survey results"
      saveMaskedValue: "Salvați valoarea mascată în rezultatele chestionarului"
    },
    regionalformat: {
      // [Auto-translated] "Region"
      locale: "Regiune",
      // [Auto-translated] "Date pattern"
      datePattern: "Modelul de date",
      // [Auto-translated] "Time pattern"
      timePattern: "Tipar temporal",
      // [Auto-translated] "Decimal separator"
      decimalSeparator: "Separator zecimal",
      // [Auto-translated] "Thousands separator"
      thousandsSeparator: "Separator de mii",
      // [Auto-translated] "Currency symbol"
      currencySymbol: "Simbol valutar",
      // [Auto-translated] "Currency pattern"
      currencyPattern: "Modelul monetar"
    },
    patternmask: {
      // "Value pattern"
      pattern: "Model de valoare"
    },
    datetimemask: {
      // "Minimum value"
      min: "Valoarea minimă",
      // "Maximum value"
      max: "Valoarea maximă"
    },
    numericmask: {
      // "Allow negative values"
      allowNegativeValues: "Permiteți valori negative",
      // "Thousands separator"
      thousandsSeparator: "Separator de mii",
      // "Decimal separator"
      decimalSeparator: "Separator zecimal",
      // "Value precision"
      precision: "Precizia valorii",
      // [Auto-translated] "Show trailing zeros"
      showTrailingZeros: "Afișează zerourile de la final",
      // "Minimum value"
      min: "Valoarea minimă",
      // "Maximum value"
      max: "Valoarea maximă"
    },
    currencymask: {
      // [Auto-translated] "Currency symbol"
      currencySymbol: "Simbol valutar",
      // [Auto-translated] "Currency pattern"
      currencyPattern: "Modelul monetar"
    },
    // [Auto-translated] "Clear others when selected"
    isExclusive: "Ștergeți altele când este selectat",
    // [Auto-translated] "Display both text and value"
    showValue: "Afișați atât textul, cât și valoarea",
    // [Auto-translated] "Require user to enter a comment"
    isCommentRequired: "Solicitați utilizatorului să introducă un comentariu",
    // "Display area height"
    imageHeight: "Înălțimea zonei de afișare",
    // "Display area width"
    imageWidth: "Lățimea zonei de afișare",
    // "Join identifier"
    valueName: "Identificator de îmbinare",
    // [Auto-translated] "Default display value for dynamic texts"
    defaultDisplayValue: "Valoarea de afișare implicită pentru textele dinamice",
    // "Label alignment"
    rateDescriptionLocation: "Alinierea etichetei",
    // "Cell error message alignment"
    cellErrorLocation: "Alinierea mesajului de eroare al celulei",
    // "Enabled"
    enabled: "Activat",
    // "Disabled"
    disabled: "Dezactivat",
    // "Inherit"
    inherit: "Moștenit",
    // "Clear"
    clear: "Șterge",
    // "Set"
    set: "Setează",
    // "Change"
    change: "Schimbă",
    // "Close"
    close: "Închide",
    // "Delete"
    delete: "Șterge",
    // "Add New"
    addNew: "Adaugă nou",
    // "Click to add an item..."
    addItem: "Faceți clic pentru a adăuga un element...",
    // "Click to remove the item..."
    removeItem: "Faceți clic pentru a elimina elementul...",
    // [Auto-translated] "Add {0}"
    addItemAriaLabel: "Adaugă {0}",
    // [Auto-translated] "Remove {0}"
    removeItemAriaLabel: "Scoate {0}",
    // "Drag the item"
    dragItem: "Trageți elementul",
    // [Auto-translated] "Expand nested choices"
    expandNestedChoices: "Extinde alegerile imbricate",
    // [Auto-translated] "Collapse nested choices"
    collapseNestedChoices: "Colapsul alegerilor imbricate",
    // [Auto-translated] "Expand nested choices of {0}"
    expandNestedChoicesAriaLabel: "Extinde opțiunile imbricate ale {0}",
    // [Auto-translated] "Collapse nested choices of {0}"
    collapseNestedChoicesAriaLabel: "Colapsul alegerii imbriculate de {0}",
    // [Auto-translated] "Show description"
    showDescription: "Descrierea emisiunii",
    // [Auto-translated] "Hide description"
    hideDescription: "Descrierea ascunsului",
    // "Edit"
    edit: "Editează",
    // "Done"
    doneEditing: "Gata",
    // "Value is empty"
    emptyValue: "Valoarea este goală",
    // "Manual Entry"
    fastEntry: "Intrare manuală",
    // "Value '{0}' is not unique"
    fastEntryNonUniqueError: "Valoarea '{0}' nu este unică",
    // "Please limit the number of items from {0} to {1}"
    fastEntryChoicesCountError: "Vă rugăm să limitați numărul de elemente de la {0} la {1}",
    // "Please enter at least {0} items"
    fastEntryChoicesMinCountError: "Vă rugăm să introduceți cel puțin {0} elemente",
    // "Enter the list of choice options and their IDs in the following format:\n\nid|option\n\nA choice option ID is not visible to respondents and can be used in conditional rules."
    fastEntryPlaceholder: "Introduceți lista opțiunilor de alegere și ID-urile acestora în următorul format:\n\nid|opțiune\n\nUn ID de opțiune de alegere nu este vizibil pentru respondenți și poate fi utilizat în regulile condiționale.",
    // "Please select the action"
    conditionActionEmpty: "Vă rugăm să selectați acțiunea",
    // "Select a question..."
    conditionSelectQuestion: "Selectează o întrebare...",
    // "Select a page..."
    conditionSelectPage: "Selectează o pagină...",
    // "Select a panel..."
    conditionSelectPanel: "Selectează un panou...",
    // "Press ctrl+space to get expression completion hint"
    aceEditorHelp: "Apăsați ctrl+spațiu pentru a obține sugestii de completare a expresiei",
    // "Review before submit"
    showPreviewBeforeComplete: "Revizuire înainte de a trimite",
    // "Enabled by a condition"
    overridingPropertyPrefix: "Activat de o condiție",
    // "Reset"
    resetToDefaultCaption: "Resetează",
    // "Please enter a value"
    propertyIsEmpty: "Vă rugăm să introduceți o valoare",
    // "Please enter a unique value"
    propertyIsNoUnique: "Vă rugăm să introduceți o valoare unică",
    // "Please enter a unique name"
    propertyNameIsNotUnique: "Vă rugăm să introduceți un nume unic",
    // "Do not use reserved words: \"item\", \"choice\", \"panel\", \"row\"."
    propertyNameIsIncorrect: "Nu folosiți cuvinte rezervate: \"item\", \"choice\", \"panel\", \"row\".",
    // "You don't have any items yet"
    listIsEmpty: "Nu aveți încă niciun element",
    // "You don't have any choices yet"
    "listIsEmpty@choices": "Nu aveți încă nicio alegere",
    // [Auto-translated] "No custom rating values"
    "listIsEmpty@rateValues": "Fără valori de rating personalizate",
    // [Auto-translated] "No custom labels"
    "listIsEmpty@customLabels": "Fără etichete personalizate",
    // [Auto-translated] "No areas"
    "listIsEmpty@areas": "Nicio zonă",
    // "You don't have any columns yet"
    "listIsEmpty@columns": "Nu aveți încă nicio coloană",
    // [Auto-translated] "No layout columns"
    "listIsEmpty@gridLayoutColumns": "Fără coloane de layout",
    // "You don't have any rows yet"
    "listIsEmpty@rows": "Nu aveți încă niciun rând",
    // "You don't have any validation rules yet"
    "listIsEmpty@validators": "Nu aveți încă nicio regulă de validare",
    // "You don't have any custom variables yet"
    "listIsEmpty@calculatedValues": "Nu aveți încă nicio variabilă personalizată",
    // "You don't have any triggers yet"
    "listIsEmpty@triggers": "Nu aveți încă niciun declanșator",
    // [Auto-translated] "No conditional markup"
    "listIsEmpty@completedHtmlOnCondition": "Fără marcare condiționată",
    // "You don't have any links yet"
    "listIsEmpty@navigateToUrlOnCondition": "Nu aveți încă niciun link",
    // [Auto-translated] "No pages"
    "listIsEmpty@pages": "Fără pagini",
    // [Auto-translated] "No sort levels"
    "listIsEmpty@sortCriteria": "Fără niveluri de sortare",
    // [Auto-translated] "No presets"
    "listIsEmpty@filterPresets": "Fără presetări",
    // [Auto-translated] "No fields"
    "listIsEmpty@filterFields": "Fără câmpuri",
    // "Add new choice"
    "addNew@choices": "Adăugați o alegere nouă",
    // [Auto-translated] "Add rating value"
    "addNew@rateValues": "Valoare de rating adăugat",
    // [Auto-translated] "Add label"
    "addNew@customLabels": "Adaugă etichetă",
    // [Auto-translated] "Add area"
    "addNew@areas": "Adaugă arie",
    // "Add new column"
    "addNew@columns": "Adăugați o coloană nouă",
    // "Add new row"
    "addNew@rows": "Adăugați un rând nou",
    // "Add new rule"
    "addNew@validators": "Adăugați o regulă nouă",
    // "Add new variable"
    "addNew@calculatedValues": "Adăugați o variabilă nouă",
    // "Add new trigger"
    "addNew@triggers": "Adăugați un declanșator nou",
    // [Auto-translated] "Add markup"
    "addNew@completedHtmlOnCondition": "Adaugă marajul",
    // "Add new URL"
    "addNew@navigateToUrlOnCondition": "Adăugați un URL nou",
    // [Auto-translated] "Add page"
    "addNew@pages": "Adaugă pagină",
    // [Auto-translated] "Add sort level"
    "addNew@sortCriteria": "Adaugă nivelul de sortare",
    // [Auto-translated] "Add preset"
    "addNew@filterPresets": "Adaugă preset",
    // [Auto-translated] "Add field"
    "addNew@filterFields": "Câmp Adaugă",
    // "Value"
    value: "Valoare",
    // [Auto-translated] "Text"
    text: "Text",
    // "Image or video file URL"
    imageLink: "URL fișier imagine sau video",
    // [Auto-translated] "URL"
    url: "URL",
    // "Path to data"
    path: "Calea către date",
    choicesbyurl: {
      // "Web service URL"
      url: "URL serviciu web",
      // "Get value to store from the following property"
      valueName: "Obțineți valoarea de stocat din următoarea proprietate"
    },
    // "Get value to display from the following property"
    titleName: "Obțineți valoarea de afișat din următoarea proprietate",
    // "Get file URLs from the following property"
    imageLinkName: "Obțineți URL-urile fișierelor din următoarea proprietate",
    // "Accept empty response"
    allowEmptyResponse: "Acceptă răspuns gol",
    // "Survey Title"
    surveyTitlePlaceholder: "Titlul chestionarului",
    // "Page {num}"
    pageTitlePlaceholder: "Pagina {num}",
    // [Auto-translated] "Panel Title"
    panelTitlePlaceholder: "Titlul panelului",
    // [Auto-translated] "Start Page"
    startPageTitlePlaceholder: "Pagina de pornire",
    // "Description"
    descriptionPlaceholder: "Descriere",
    // "Description"
    surveyDescriptionPlaceholder: "Descriere",
    // "Description"
    pageDescriptionPlaceholder: "Descriere",
    // "Wrap choices"
    textWrapEnabled: "Înfășurați alegerile",
    // "Enable the \"Other\" option"
    showOtherItem: "Activează opțiunea „Altul”",
    // "Rename the \"Other\" option"
    otherText: "Redenumește opțiunea „Altul”",
    // "Enable the \"None\" option"
    showNoneItem: "Activează opțiunea „Niciunul”",
    // "Enable the \"Refuse to Answer\" option"
    showRefuseItem: "Activează opțiunea „Refuz să răspund”",
    // "Enable the \"Don't Know\" option"
    showDontKnowItem: "Activează opțiunea „Nu știu”",
    // "Rename the \"None\" option"
    noneText: "Redenumește opțiunea „Niciunul”",
    // "Enable the \"Select All\" option"
    showSelectAllItem: "Activează opțiunea „Selectează tot”",
    // "Rename the \"Select All\" option"
    selectAllText: "Redenumește opțiunea „Selectează tot”",
    // "Minimum value for auto-generated items"
    choicesMin: "Valoarea minimă pentru elementele auto-generate",
    // "Maximum value for auto-generated items"
    choicesMax: "Valoarea maximă pentru elementele auto-generate",
    // "Step value for auto-generated items"
    choicesStep: "Valoarea pasului pentru elementele auto-generate",
    // "Name"
    name: "Nume",
    // "Title"
    title: "Titlu",
    // "Cell input type"
    cellType: "Tip intrare celulă",
    // "Column count"
    colCount: "Număr de coloane",
    // "Choice order"
    choicesOrder: "Ordinea alegerilor",
    // [Auto-translated] "Allow custom choices"
    allowCustomChoices: "Permiteți opțiuni personalizate",
    // [Auto-translated] "\"Create Custom Choice\" command text"
    createCustomChoiceText: "Textul comenzii \"Creează alegere personalizată\"",
    // "Visible"
    visible: "Vizibil",
    // "Required"
    isRequired: "Obligatoriu",
    // [Auto-translated] "Require a positive answer"
    requireTrue: "Cer un răspuns pozitiv",
    // "Mark as required"
    markRequired: "Marchează ca obligatoriu",
    // "Remove the required mark"
    removeRequiredMark: "Elimină marcajul obligatoriu",
    // "Require an answer in each row"
    eachRowRequired: "Necesită un răspuns în fiecare rând",
    // "Prevent duplicate responses in rows"
    eachRowUnique: "Prevenirea răspunsurilor duplicate în rânduri",
    // "Error message for required questions"
    requiredErrorText: "Mesaj de eroare pentru întrebările obligatorii",
    // [Auto-translated] "Error message when Yes is required"
    requireTrueErrorText: "Mesaj de eroare când Da este necesar",
    // "Display the question on a new line"
    startWithNewLine: "Afișează întrebarea pe un rând nou",
    // "Rows"
    rows: "Rânduri",
    // "Columns"
    cols: "Coloane",
    // "Placeholder text within input field"
    placeholder: "Text locaș în câmpul de intrare",
    // "Show preview area"
    showPreview: "Afișează zona de previzualizare",
    // "Store file content in JSON result as text"
    storeDataAsText: "Stocați conținutul fișierului în rezultatul JSON ca text",
    // "Maximum file size (in bytes)"
    maxSize: "Dimensiunea maximă a fișierului (în octeți)",
    // [Auto-translated] "Maximum number of files"
    maxFiles: "Numărul maxim de fișiere",
    // "Row count"
    rowCount: "Număr de rânduri",
    // [Auto-translated] "Rows per page"
    pageSize: "Rânduri pe pagină",
    // [Auto-translated] "Allow users to sort rows"
    allowSort: "Permite utilizatorilor să sorteze rândurile",
    // [Auto-translated] "Maximum sort levels"
    maxSortLevel: "Niveluri maxime de sortare",
    // [Auto-translated] "Default sort order"
    sortCriteria: "Ordinea implicită de sortare",
    // [Auto-translated] "Show sort bar"
    showSortBar: "Afișează bara de sortare",
    // "Columns layout"
    columnLayout: "Aspect coloane",
    // "\"Add Row\" button alignment"
    addRowButtonLocation: "Alinierea butonului „Adaugă rând”",
    // "Transpose rows to columns"
    transposeData: "Transpune rândurile în coloane",
    // "\"Add Row\" button text"
    addRowText: "Textul butonului „Adaugă rând”",
    // "\"Remove Row\" button text"
    removeRowText: "Textul butonului „Elimină rând”",
    // [Auto-translated] "Input field title pattern"
    singleInputTitleTemplate: "Modelul de titlu al câmpului de intrare",
    // "Minimum rating value"
    rateMin: "Valoarea minimă a evaluării",
    // "Maximum rating value"
    rateMax: "Valoarea maximă a evaluării",
    // "Step value"
    rateStep: "Valoarea pasului",
    // "Minimum value label"
    minRateDescription: "Etichetă valoare minimă",
    // "Maximum value label"
    maxRateDescription: "Etichetă valoare maximă",
    // "Input type"
    inputType: "Tip intrare",
    // "Default Answer"
    defaultValue: "Răspuns implicit",
    // "Default texts"
    cellsDefaultRow: "Texte implicite",
    // "Maximum character limit"
    maxLength: "Limită maximă de caractere",
    // "and"
    and: "și",
    // "or"
    or: "sau",
    // "Remove"
    remove: "Elimină",
    // "Add Condition"
    addCondition: "Adaugă condiție",
    // "Select a question to start configuring conditions."
    emptyLogicPopupMessage: "Selectați o întrebare pentru a începe configurarea condițiilor.",
    // "If"
    if: "Dacă",
    // "then"
    then: "atunci",
    // "Target question"
    setToName: "Întrebarea țintă",
    // "Question to copy answer from"
    fromName: "Întrebarea de unde se copiază răspunsul",
    // "Question to skip to"
    gotoName: "Întrebarea la care săriți",
    // "Rule is incorrect"
    ruleIsNotSet: "Regula este incorectă",
    // "Add to the survey results"
    includeIntoResult: "Adăugați la rezultatele chestionarului",
    // [Auto-translated] "Calculate only on survey completion"
    calculateOnComplete: "Calculați doar la finalizarea sondajului",
    // "Make the title and description visible"
    showTitle: "Faceți titlul și descrierea vizibile",
    // "Select a survey language"
    locale: "Selectați o limbă pentru chestionar",
    // "Select device type"
    simulator: "Selectați tipul de dispozitiv",
    // "Switch to landscape orientation"
    landscapeOrientation: "Comutați la orientarea peisaj",
    // "Switch to portrait orientation"
    portraitOrientation: "Comutați la orientarea portret",
    // "Clear hidden question values"
    clearInvisibleValues: "Ștergeți valorile întrebărilor ascunse",
    // "Limit to one response"
    cookieName: "Limitează la un singur răspuns",
    // "Auto-save survey progress on page change"
    partialSendEnabled: "Auto-salvați progresul chestionarului la schimbarea paginii",
    // "Save the \"Other\" option value as a separate property"
    storeOthersAsComment: "Salvați valoarea opțiunii „Altul” ca proprietate separată",
    // "Show page titles"
    showPageTitles: "Afișați titlurile paginilor",
    // "Show page numbers"
    showPageNumbers: "Afișați numerele paginilor",
    // "\"Previous Page\" button text"
    pagePrevText: "Textul butonului „Pagina anterioară”",
    // "\"Next Page\" button text"
    pageNextText: "Textul butonului „Pagina următoare”",
    // "\"Complete Survey\" button text"
    completeText: "Textul butonului „Completează chestionarul”",
    // "\"Review Answers\" button text"
    previewText: "Textul butonului „Revizuiește răspunsurile”",
    // [Auto-translated] "Show the preview page in navigation"
    showPreviewInNavigation: "Afișează pagina de previzualizare în navigare",
    // [Auto-translated] "Preview page title in navigation"
    previewNavigationTitle: "Previzualizează titlul paginii în navigare",
    // "\"Edit Answer\" button text"
    editText: "Textul butonului „Editează răspunsul”",
    // "\"Start Survey\" button text"
    startSurveyText: "Textul butonului „Începe chestionarul”",
    // "Show navigation buttons"
    showNavigationButtons: "Afișați/ascundeți butoanele de navigare",
    // [Auto-translated] "Navigation buttons alignment"
    navigationButtonsLocation: "Alinierea butoanelor de navigare",
    // "Show the \"Previous Page\" button"
    showPrevButton: "Afișați butonul „Pagina anterioară”",
    // "First page is a start page"
    firstPageIsStartPage: "Prima pagină este o pagină de început",
    // "Show the \"Thank You\" page"
    showCompletePage: "Afișați pagina de „Mulțumire”",
    // "Auto-advance to the next page"
    autoAdvanceEnabled: "Trecerea automată la pagina următoare",
    // "Complete the survey automatically"
    autoAdvanceAllowComplete: "Finalizați chestionarul automat",
    // "Show the progress bar"
    showProgressBar: "Alinierea barei de progres",
    // [Auto-translated] "Progress bar alignment"
    progressBarLocation: "Alinierea barei de progres",
    // "Question title alignment"
    questionTitleLocation: "Alinierea titlului întrebării",
    // "Question title width"
    questionTitleWidth: "Lățimea titlului întrebării",
    // "Required symbol(s)"
    requiredMark: "Simbol(uri) obligatoriu(e)",
    // "Question title template, default is: '{no}. {require} {title}'"
    questionTitleTemplate: "Șablon titlu întrebare, implicit este: '{no}. {require} {title}'",
    // "Error message alignment"
    questionErrorLocation: "Alinierea mesajului de eroare",
    // "Focus first question on a new page"
    autoFocusFirstQuestion: "Focalizați pe prima întrebare la o pagină nouă",
    // [Auto-translated] "Enable choice shortcuts"
    choiceShortcutsEnabled: "Activează scurtăturile de alegere",
    // [Auto-translated] "Show formatting toolbar"
    toolbarVisibility: "Afișează bara de formatare",
    // [Auto-translated] "Show keyboard hints"
    showKeyboardHints: "Arată indicii pentru tastatură",
    // "Question order"
    questionOrder: "Ordinea întrebărilor",
    // "Time limit to complete the survey"
    timeLimit: "Limită de timp pentru finalizarea chestionarului",
    // "Time limit to complete one page"
    timeLimitPerPage: "Limită de timp pentru finalizarea unei pagini",
    // [Auto-translated] "Use a timer"
    showTimer: "Utilizarea unui cronometru",
    // "Timer alignment"
    timerLocation: "Alinierea timerului",
    // "Timer mode"
    timerInfoMode: "Modul timerului",
    // "Enable entry addition"
    allowAddPanel: "Permite adăugarea panoului",
    // "Enable entry removal"
    allowRemovePanel: "Permite eliminarea panoului",
    // "\"Add Entry\" button text"
    addPanelText: "Textul butonului „Adaugă panou”",
    // "\"Remove Entry\" button text"
    removePanelText: "Textul butonului „Elimină panou”",
    // "Show all elements on one page"
    isSinglePage: "Afișează toate elementele pe o singură pagină",
    // "HTML markup"
    html: "Marcaj HTML",
    // "Answer"
    setValue: "Răspuns",
    // "Storage format"
    dataFormat: "Format de stocare",
    // "Enable row addition"
    allowAddRows: "Permite adăugarea rândului",
    // "Enable row removal"
    allowRemoveRows: "Permite eliminarea rândului",
    // "Enable row reordering"
    allowRowReorder: "Permite reordonarea rândurilor",
    // "Does not apply if you specify the exact display area width or height."
    responsiveImageSizeHelp: "Nu se aplică dacă specificați lățimea sau înălțimea exactă a zonei de afișare.",
    // "Minimum display area width"
    minImageWidth: "Lățimea minimă a zonei de afișare",
    // "Maximum display area width"
    maxImageWidth: "Lățimea maximă a zonei de afișare",
    // "Minimum display area height"
    minImageHeight: "Înălțimea minimă a zonei de afișare",
    // "Maximum display area height"
    maxImageHeight: "Înălțimea maximă a zonei de afișare",
    // "Minimum value"
    minValue: "Valoarea minimă",
    // "Maximum value"
    maxValue: "Valoarea maximă",
    // [Auto-translated] "Case insensitive"
    caseInsensitive: "Insensibil la majuscule și minuscule",
    // "Minimum length (in characters)"
    minLength: "Lungimea minimă (în caractere)",
    // "Allow digits"
    allowDigits: "Permiteți cifre",
    // "Minimum count"
    minCount: "Numărul minim",
    // "Maximum count"
    maxCount: "Numărul maxim",
    // "Regular expression"
    regex: "Expresie regulată",
    surveyvalidator: {
      // [Auto-translated] "Notification message for invalid input"
      text: "Mesaj de notificare pentru intrare invalidă",
      // [Auto-translated] "Valid when"
      expression: "Valabil când",
      // [Auto-translated] "Notification type"
      notificationType: "Tip de notificare",
      // [Auto-translated] "Maximum length (in characters)"
      maxLength: "Lungime maximă (în caractere)"
    },
    // "Total row header"
    totalText: "Antet rând total",
    // "Aggregation method"
    totalType: "Metoda de agregare",
    // "Total value expression"
    totalExpression: "Expresie valoare totală",
    // "Total value display format"
    totalDisplayStyle: "Format de afișare a valorii totale",
    // "Currency"
    totalCurrency: "Monedă",
    // "Formatted string"
    totalFormat: "Șir formatat",
    // "Survey logo"
    logo: "Logo-ul chestionarului",
    // "Survey layout"
    questionsOnPageMode: "Aspectul chestionarului",
    // "Restrict answer length"
    maxTextLength: "Restricționează lungimea răspunsului",
    // "Restrict comment length"
    maxCommentLength: "Restricționează lungimea comentariului",
    // "Comment area height (in lines)"
    commentAreaRows: "Înălțimea zonei de comentarii (în linii)",
    // "Auto-expand text areas"
    autoGrowComment: "Auto-extindere a zonelor de text",
    // "Allow users to resize text areas"
    allowResizeComment: "Permite utilizatorilor să redimensioneze zonele de text",
    // "Update input field values"
    textUpdateMode: "Actualizează valorile câmpurilor de intrare",
    // "Input mask type"
    maskType: "Tip mască de intrare",
    // "Set focus on the first invalid answer"
    autoFocusFirstError: "Focalizați pe primul răspuns invalid",
    // "Run validation"
    checkErrorsMode: "Rulați validarea",
    // [Auto-translated] "Validate empty fields on lost focus"
    validateVisitedEmptyFields: "Validarea câmpurilor goale pentru focalizarea pierdută",
    // "Redirect to an external link after submission"
    navigateToUrl: "Redirecționare către un link extern după trimitere",
    // "Dynamic external link"
    navigateToUrlOnCondition: "Link extern dinamic",
    // "Markup to show if the user already filled out this survey"
    completedBeforeHtml: "Marcaj de afișat dacă utilizatorul a completat deja acest chestionar",
    // "\"Thank You\" page markup"
    completedHtml: "Marcaj pagina de „Mulțumire”",
    // "Dynamic \"Thank You\" page markup"
    completedHtmlOnCondition: "Marcaj dinamic pentru pagina de „Mulțumire”",
    // "Markup to show while survey model is loading"
    loadingHtml: "Marcaj de afișat în timp ce modelul chestionarului se încarcă",
    // "Comment area text"
    commentText: "Text zona de comentarii",
    // "Autocomplete type"
    autocomplete: "Tip autocompletare",
    // "Label for \"True\""
    labelTrue: "Etichetă pentru „Adevărat”",
    // "Label for \"False\""
    labelFalse: "Etichetă pentru „Fals”",
    // "Show the Clear button"
    allowClear: "Afișează butonul de ștergere",
    // [Auto-translated] "Search mode"
    searchMode: "Mod de căutare",
    // "Display format"
    displayStyle: "Format de afișare",
    // "Formatted string"
    format: "Șir formatat",
    // "Maximum fractional digits"
    maximumFractionDigits: "Numărul maxim de cifre fracționare",
    // "Minimum fractional digits"
    minimumFractionDigits: "Numărul minim de cifre fracționare",
    // "Display grouping separators"
    useGrouping: "Afișează separatori de grupare",
    // "Enable multiple file upload"
    allowMultiple: "Permite încărcarea multiplă de fișiere",
    // "Preview uploaded images"
    allowImagesPreview: "Previzualizează imaginile încărcate",
    // [Auto-translated] "Accepted file categories"
    acceptedCategories: "Categorii de fișiere acceptate",
    // [Auto-translated] "Additional file extensions"
    acceptedTypes: "Extensii suplimentare de fișiere",
    // "Wait for upload to complete"
    waitForUpload: "Așteptați finalizarea încărcării",
    // "Row details alignment"
    detailPanelMode: "Alinierea extinderii rândului",
    // "Minimum row count"
    minRowCount: "Număr minim de rânduri",
    // "Maximum row count"
    maxRowCount: "Număr maxim de rânduri",
    // [Auto-translated] "Row count expression"
    rowCountExpression: "Expresia numărului de rânduri",
    // "Confirm row removal"
    confirmDelete: "Confirmați ștergerea rândului",
    // "Confirmation message"
    confirmDeleteText: "Mesaj de confirmare",
    // "Initial number of entries"
    panelCount: "Număr inițial de panouri",
    // "Minimum number of entries"
    minPanelCount: "Număr minim de panouri",
    // "Maximum number of entries"
    maxPanelCount: "Număr maxim de panouri",
    // [Auto-translated] "Entry count expression"
    panelCountExpression: "Expresia numărului de intrări",
    // "Initial entry state"
    panelsState: "Starea de colaps a panoului intern",
    // "\"Previous Entry\" button text"
    prevPanelText: "Textul butonului „Panoul anterior”",
    // "\"Next Entry\" button text"
    nextPanelText: "Textul butonului „Panoul următor”",
    // "\"Remove Entry\" button alignment"
    removePanelButtonLocation: "Alinierea butonului „Elimină panou”",
    // "Hide the question if it has no rows"
    hideIfRowsEmpty: "Ascunde întrebarea dacă nu are rânduri",
    // "Hide columns if there are no rows"
    hideColumnsIfEmpty: "Ascunde coloanele dacă nu sunt rânduri",
    // "Custom rating values"
    rateValues: "Valori personalizate de evaluare",
    // "Rating count"
    rateCount: "Număr de evaluări",
    // "Rating configuration"
    autoGenerate: "Configurare evaluare",
    slider: {
      // [Auto-translated] "Min value"
      min: "Valoarea minimă",
      // [Auto-translated] "Max value"
      max: "Valoarea maximă",
      // [Auto-translated] "Step value"
      step: "Valoarea pasului",
      // [Auto-translated] "Show scale labels"
      showLabels: "Afișarea etichetelor de scară",
      // [Auto-translated] "Show tooltips"
      tooltipVisibility: "Afișarea sfaturilor ecran",
      // [Auto-translated] "Allow thumb crossing"
      allowSwap: "Permiteți încrucișarea degetului mare",
      // [Auto-translated] "Number of auto-generated labels"
      labelCount: "Numărul de etichete generate automat",
      // [Auto-translated] "Min value expression"
      minValueExpression: "Expresia valorii minime",
      // [Auto-translated] "Max value expression"
      maxValueExpression: "Expresie valoare maximă",
      // [Auto-translated] "Scale labels configuration"
      autoGenerate: "Configurarea etichetelor de scară",
      // [Auto-translated] "Slider type"
      sliderType: "Tip glisor",
      // [Auto-translated] "Min range length"
      minRangeLength: "Lungimea minimă a intervalului",
      // [Auto-translated] "Max range length"
      maxRangeLength: "Lungimea maximă a intervalului",
      // [Auto-translated] "Custom labels"
      customLabels: "Etichete personalizate",
      // [Auto-translated] "Label format"
      labelFormat: "Formatul etichetei",
      // [Auto-translated] "Tooltip format"
      tooltipFormat: "Formatul sfatului ecran"
    },
    imagemap: {
      // [Auto-translated] "Image URL"
      imageLink: "URL al imaginii",
      // [Auto-translated] "Areas"
      areas: "Zone",
      // [Auto-translated] "Allow multiple selections"
      multiSelect: "Permite selecții multiple",
      // [Auto-translated] "Value property name"
      valuePropertyName: "Denumirea proprietății de valoare",
      // [Auto-translated] "Shape"
      shape: "Formă",
      // [Auto-translated] "Idle fill color"
      idleFillColor: "Culoare de umplere la repaus",
      // [Auto-translated] "Idle stroke color"
      idleStrokeColor: "Culoarea cursei de relație",
      // [Auto-translated] "Idle stroke width"
      idleStrokeWidth: "Lățimea cursei la ralanti",
      // [Auto-translated] "Hover fill color"
      hoverFillColor: "Culoare de umplere cu cursor",
      // [Auto-translated] "Hover stroke color"
      hoverStrokeColor: "Culoarea treptelor de plutire",
      // [Auto-translated] "Hover stroke width"
      hoverStrokeWidth: "Lățimea cursei de plutire",
      // [Auto-translated] "Selected fill color"
      selectedFillColor: "Culoarea de umplere selectată",
      // [Auto-translated] "Selected stroke color"
      selectedStrokeColor: "Culoarea de linie selectată",
      // [Auto-translated] "Selected stroke width"
      selectedStrokeWidth: "Lățimea aleasă a cursei",
      // [Auto-translated] "Maximum selected areas"
      maxSelectedAreas: "Zone maxime selectate",
      // [Auto-translated] "Minimum selected areas"
      minSelectedAreas: "Zone minime selectate"
    },
    imagemaparea: {
      // [Auto-translated] "Value"
      value: "Valoare",
      // [Auto-translated] "Shape"
      shape: "Formă",
      // [Auto-translated] "Coordinates"
      coords: "Coordonate",
      // [Auto-translated] "Idle fill color"
      idleFillColor: "Culoare de umplere la repaus",
      // [Auto-translated] "Idle stroke color"
      idleStrokeColor: "Culoarea cursei de relație",
      // [Auto-translated] "Idle stroke width"
      idleStrokeWidth: "Lățimea cursei la ralanti",
      // [Auto-translated] "Hover fill color"
      hoverFillColor: "Culoare de umplere cu cursor",
      // [Auto-translated] "Hover stroke color"
      hoverStrokeColor: "Culoarea treptelor de plutire",
      // [Auto-translated] "Hover stroke width"
      hoverStrokeWidth: "Lățimea cursei de plutire",
      // [Auto-translated] "Selected fill color"
      selectedFillColor: "Culoarea de umplere selectată",
      // [Auto-translated] "Selected stroke color"
      selectedStrokeColor: "Culoarea de linie selectată",
      // [Auto-translated] "Selected stroke width"
      selectedStrokeWidth: "Lățimea aleasă a cursei"
    },
    file: {
      // [Auto-translated] "Image height"
      imageHeight: "Înălțimea imaginii",
      // [Auto-translated] "Image width"
      imageWidth: "Lățimea imaginii",
      // [Auto-translated] "Confirm file deletion"
      confirmDelete: "Confirmă ștergerea fișierului"
    },
    // "Hide the question if it has no choices"
    hideIfChoicesEmpty: "Ascunde întrebarea dacă nu are alegeri",
    // "Minimum width"
    minWidth: "Lățime minimă",
    // "Maximum width"
    maxWidth: "Lățime maximă",
    // "Width"
    width: "Lățime",
    // "Show column headers"
    showHeader: "Afișează anteturile coloanelor",
    // "Show horizontal scrollbar"
    horizontalScroll: "Afișează bara de derulare orizontală",
    // "Minimum column width"
    columnMinWidth: "Lățimea minimă a coloanei",
    // "Row header width"
    rowTitleWidth: "Lățimea antetului rândului",
    // "Value to store when \"True\" is selected"
    valueTrue: "Valoare de stocat când se selectează „Adevărat”",
    // "Value to store when \"False\" is selected"
    valueFalse: "Valoare de stocat când se selectează „Fals”",
    // "\"Value is below minimum\" error message"
    minErrorText: "Mesaj de eroare pentru „Valoarea este sub minim”",
    // "\"Value exceeds maximum\" error message"
    maxErrorText: "Mesaj de eroare pentru „Valoarea depășește maximul”",
    // [Auto-translated] "\"Value does not match step size\" error message"
    stepErrorText: "Mesajul de eroare \"Valoarea nu se potrivește cu dimensiunea pasului\"",
    // "\"Empty comment\" error message"
    otherErrorText: "Mesaj de eroare pentru „Comentariu gol”",
    // "Error message for duplicate responses"
    keyDuplicationError: "Mesaj de eroare pentru răspunsuri duplicate",
    // "Minimum choices to select"
    minSelectedChoices: "Alegere minimă pentru selectare",
    // "Maximum choices to select"
    maxSelectedChoices: "Alegere maximă pentru selectare",
    // "Logo width"
    logoWidth: "Lățimea logo-ului",
    // "Logo height"
    logoHeight: "Înălțimea logo-ului",
    // "Read-only"
    readOnly: "Doar citire",
    // [Auto-translated] "Read-only mode"
    readOnlyMode: "Modul doar citire",
    // "Disable the read-only mode if"
    enableIf: "Dezactivează modul doar citire dacă",
    // "\"No rows\" message"
    noRowsText: "Mesaj „Nu sunt rânduri”",
    // "Separate special choices"
    separateSpecialChoices: "Separă alegerile speciale",
    // "Copy choices from the following question"
    choicesFromQuestion: "Copiază alegerile din următoarea întrebare",
    // "Which choice options to copy"
    choicesFromQuestionMode: "Care opțiuni de alegere să fie copiate",
    // [Auto-translated] "Use values from the following matrix column or panel question as choice IDs"
    choiceValuesFromQuestion: "Utilizați valorile din următoarea coloană de matrice sau întrebare de panou ca ID-uri de alegere",
    // [Auto-translated] "Use values from the following matrix column or panel question as choice texts"
    choiceTextsFromQuestion: "Utilizați valorile din următoarea coloană de matrice sau întrebare de panou ca texte de alegere",
    // "Display page titles in the progress bar"
    progressBarShowPageTitles: "Afișează titlurile paginilor în bara de progres",
    // [Auto-translated] "Display navigation text in the progress bar"
    progressBarShowNavigationText: "Afișează textul de navigare în bara de progres",
    // [Auto-translated] "Navigation text alignment"
    progressBarNavigationTextLocation: "Alinierea textului de navigare",
    // "Display page numbers in the progress bar"
    progressBarShowPageNumbers: "Afișează numerele paginilor în bara de progres",
    // "Add a comment box"
    showCommentArea: "Adaugă o casetă de comentarii",
    // "Placeholder text for the comment box"
    commentPlaceholder: "Text locaș pentru caseta de comentarii",
    // "Show the labels as extreme values"
    displayRateDescriptionsAsExtremeItems: "Afișați etichetele ca valori extreme",
    // "Row order"
    rowOrder: "Ordinea rândurilor",
    // "Nested column count"
    columnColCount: "Număr coloane imbricate",
    // "Correct Answer"
    correctAnswer: "Răspuns corect",
    // "Default Values"
    defaultPanelValue: "Valori implicite",
    // "Cell Texts"
    cells: "Texte celulă",
    // "Select a file or paste a file link..."
    fileInputPlaceholder: "Selectați un fișier sau introduceți un link către fișier...",
    // "Prevent duplicate responses in the following column"
    keyName: "Prevenirea răspunsurilor duplicate în următoarea coloană",
    itemvalue: {
      // "Make the option visible if"
      visibleIf: "Fă opțiunea vizibilă dacă",
      // "Make the option selectable if"
      enableIf: "Fă opțiunea selectabilă dacă"
    },
    "itemvalue@rows": {
      // "Make the row visible if"
      visibleIf: "Fă rândul vizibil dacă",
      // "Make the row editable if"
      enableIf: "Fă rândul editabil dacă"
    },
    imageitemvalue: {
      // "Alt text"
      text: "Text alternativ"
    },
    // "Logo alignment"
    logoPosition: "Alinierea logo-ului",
    // [Auto-translated] "Preview mode"
    previewMode: "Modul de previzualizare",
    // [Auto-translated] "Enable grid layout"
    gridLayoutEnabled: "Activați aspectul grilei",
    // [Auto-translated] "Grid columns"
    gridLayoutColumns: "Coloane grilă",
    // [Auto-translated] "Mask settings"
    maskSettings: "Setările măștii",
    // [Auto-translated] "Row details error message alignment"
    detailErrorLocation: "Alinierea mesajelor de eroare cu detaliile rândului",
    // Creator tabs
    tabs: {
      // [Auto-translated] "General"
      general: "General",
      // "HTML Editor"
      html: "Editor HTML",
      // "Columns"
      columns: "Coloane",
      // "Rows"
      rows: "Rânduri",
      // [Auto-translated] "Entries"
      entries: "Înscrieri",
      // "Choice Options"
      choices: "Opțiuni de alegere",
      // "Items"
      items: "Elemente",
      // "Visible If"
      visibleIf: "Vizibil dacă",
      // "Editable If"
      enableIf: "Editabil dacă",
      // "Required If"
      requiredIf: "Obligatoriu dacă",
      // "Rating Values"
      rateValues: "Valori evaluare",
      // [Auto-translated] "Slider Settings"
      sliderSettings: "Setări glisor",
      // [Auto-translated] "Filter Settings"
      filterSettings: "Setări filtru",
      // [Auto-translated] "Filter Presets"
      filterPresets: "Presetări de filtru",
      // "Choices from a Web Service"
      choicesByUrl: "Alegeri dintr-un serviciu web",
      // "Numbering"
      numbering: "Numerotare",
      // "Validators"
      validators: "Validatori",
      // "Navigation"
      navigation: "Navigare",
      // "Question Settings"
      question: "Setări întrebare",
      // "Pages"
      pages: "Pagini",
      // [Auto-translated] "Regional Formats"
      regionalFormat: "Formate regionale",
      // "Quiz Mode"
      timer: "Modul chestionar",
      // "Calculated Values"
      calculatedValues: "Valori calculate",
      // "Triggers"
      triggers: "Declanșatori",
      // "Title template"
      templateTitle: "Șablon titlu",
      // "Totals"
      totals: "Totaluri",
      // "Conditions"
      logic: "Condiții",
      // "Input Mask Settings"
      mask: "Setări mască de intrare",
      layout: {
        // "Panel Layout"
        panel: "Aspect panou",
        // "Layout"
        question: "Aspect",
        // "Layout"
        base: "Aspect"
      },
      // "Data"
      data: "Date",
      // "Validation"
      validation: "Validare",
      // "Individual Cell Texts"
      cells: "Texte celulă individuale",
      // "\"Thank You\" Page"
      showOnCompleted: "Pagina de „Mulțumire”",
      // "Logo in the Survey Header"
      logo: "Logo-ul în antetul chestionarului",
      // "Expression"
      expression: "Expresie",
      // "Question Settings"
      questionSettings: "Setări întrebare",
      // "Header"
      header: "Antet",
      // "Background"
      background: "Fundal",
      // "Appearance"
      appearance: "Aspect",
      // [Auto-translated] "Accent colors"
      accentColors: "Culori de accent",
      // [Auto-translated] "Surface background"
      surfaceBackground: "Fundal de suprafață",
      // [Auto-translated] "Scaling"
      scaling: "Scalare",
      // "Others"
      others: "Altele"
    },
    // "Items"
    items: "Elemente",
    // "Make choices visible if"
    choicesVisibleIf: "Fă alegerile vizibile dacă",
    // "Make choices selectable if"
    choicesEnableIf: "Fă alegerile selectabile dacă",
    // "Increase the inner indent"
    innerIndent: "Crește indentarea internă",
    // [Auto-translated] "Use answers from the last entry as default"
    copyDefaultValueFromLastEntry: "Utilizați răspunsurile de la ultima intrare ca implicit",
    // "Type expression here..."
    emptyExpressionPlaceHolder: "Tastați expresia aici...",
    // "Clear hidden question values"
    clearIfInvisible: "Ștergeți valorile întrebărilor ascunse",
    // "Store values in the following property"
    valuePropertyName: "Stocați valorile în următoarea proprietate",
    // "Enable search-as-you-type"
    searchEnabled: "Activează căutarea în timp real",
    // "Hide selected items"
    hideSelectedItems: "Ascunde elementele selectate",
    // "Collapse the dropdown upon selection"
    closeOnSelect: "Colapsează lista derulantă la selecție",
    // "Vertical alignment within cells"
    verticalAlign: "Aliniere verticală în celule",
    // "Alternate row colors"
    alternateRows: "Culori alternante ale rândurilor",
    // "Make columns visible if"
    columnsVisibleIf: "Fă coloanele vizibile dacă",
    // "Make rows visible if"
    rowsVisibleIf: "Fă rândurile vizibile dacă",
    // "Placeholder text for the comment box"
    otherPlaceholder: "Text locaș pentru caseta de comentarii",
    // "Placeholder text for Local file"
    filePlaceholder: "Text locaș pentru fișier local",
    // "Placeholder text for Camera"
    photoPlaceholder: "Text locaș pentru cameră",
    // "Placeholder text for Local file or Camera"
    fileOrPhotoPlaceholder: "Text locaș pentru fișier local sau cameră",
    // "Rating icon"
    rateType: "Pictogramă de evaluare",
    // "Ex.: https://api.example.com/books"
    url_placeholder: "Ex.: https://api.example.com/cărți",
    // "Ex.: categories.fiction"
    path_placeholder: "Ex.: categorii.ficțiune",
    // [Auto-translated] "Ex.: a)"
    questionStartIndex_placeholder: "Ex.: a)",
    // [Auto-translated] "Ex.: 6in"
    width_placeholder: "Ex.: 6in",
    // [Auto-translated] "Ex.: 600px"
    minWidth_placeholder: "Ex.: 600px",
    // [Auto-translated] "Ex.: 50%"
    maxWidth_placeholder: "Ex.: 50%",
    // [Auto-translated] "auto"
    imageHeight_placeholder: "Auto",
    // [Auto-translated] "auto"
    imageWidth_placeholder: "Auto",
    // [Auto-translated] "Ex.: 100px"
    itemTitleWidth_placeholder: "Ex.: 100px",
    theme: {
      // "Theme"
      themeName: "Temă",
      // "Question appearance"
      isPanelless: "Aspect întrebări",
      // "Background and corner radius"
      editorPanel: "Fundal și rază de colț",
      // "Background and corner radius"
      questionPanel: "Fundal și rază de colț",
      // "Accent color"
      primaryColor: "Culoare accent",
      // "Panel and question box opacity"
      panelBackgroundTransparency: "Opacitatea panoului și a casetei de întrebări",
      // "Input element opacity"
      questionBackgroundTransparency: "Opacitatea elementelor de intrare",
      // "Survey font size"
      fontSize: "Dimensiunea fontului chestionarului",
      // "Survey scale factor"
      scale: "Factor de scalare chestionar",
      // "Corner radius"
      cornerRadius: "Raza colțului",
      // [Auto-translated] "Advanced mode"
      advancedMode: "Mod avansat",
      // "Title font"
      pageTitle: "Font titlu",
      // "Description font"
      pageDescription: "Font descriere",
      // "Title font"
      questionTitle: "Font titlu",
      // "Description font"
      questionDescription: "Font descriere",
      // [Auto-translated] "Font"
      inputContent: "Font",
      // "Opacity"
      backgroundOpacity: "Opacitate", // Auto-generated string
      // [Auto-translated] "Survey font family"
      "--sjs2-typography-font-family-text": "Familia fonturilor de sondaj",
      // [Auto-translated] "Background color"
      "--sjs2-color-utility-surface-survey": "Culoare de fundal",
      // [Auto-translated] "Accent background colors"
      "--sjs2-color-project-brand-600": "Culori de fundal de accent",
      // [Auto-translated] "Accent foreground colors"
      "--sjs2-color-fg-brand-on-primary": "Culori de accent în prim-plan",
      // [Auto-translated] "Error message colors"
      "--sjs2-color-bg-alert-primary": "Culorile mesajului de eroare",
      // [Auto-translated] "Shadow effects"
      "--sjs2-border-effect-surface-default": "Efecte de umbră",
      // [Auto-translated] "Shadow effects"
      "--sjs2-border-effect-component-formbox-default": "Efecte de umbră",
      // [Auto-translated] "Colors"
      "--sjs2-color-component-input-default-line": "Culori"
    },
    "header@header": {
      // "View"
      headerView: "Vizualizare",
      // "Logo alignment"
      logoPosition: "Alinierea logo-ului",
      // "Survey title font"
      surveyTitle: "Font titlu chestionar",
      // "Survey description font"
      surveyDescription: "Font descriere chestionar",
      // "Survey title font"
      headerTitle: "Font titlu chestionar",
      // "Survey description font"
      headerDescription: "Font descriere chestionar",
      // "Content area width"
      inheritWidthFrom: "Lățimea zonei de conținut",
      // "Text width"
      textAreaWidth: "Lățimea textului",
      // "Background color"
      backgroundColorSwitch: "Culoarea fundalului",
      // "Background image"
      backgroundImage: "Imagine fundal",
      // "Opacity"
      backgroundImageOpacity: "Opacitate",
      // "Overlap"
      overlapEnabled: "Suprapunere",
      // "Logo alignment"
      logoPositionX: "Alinierea logo-ului",
      // "Survey title alignment"
      titlePositionX: "Alinierea titlului chestionarului",
      // "Survey description alignment"
      descriptionPositionX: "Alinierea descrierii chestionarului"
    }
  },
  // Property values
  pv: {
    // "true"
    "true": "adevărat",
    // "false"
    "false": "fals",
    // "Local file"
    file: "Fișier local",
    // "Camera"
    camera: "Cameră",
    // "Local file or Camera"
    "file-camera": "Fișier local sau cameră",
    // "Inherit"
    inherit: "Moștenit",
    // "Inherit"
    default: "Moștenit",
    // "Initial"
    initial: "Inițial",
    // "Random"
    random: "Aleatoriu",
    // "Collapsed"
    collapsed: "Colapsat",
    // "Expanded"
    expanded: "Extins",
    // "None"
    none: "Niciunul",
    // "Ascending"
    asc: "Ascendent",
    // "Descending"
    desc: "Descendent",
    // "Selected"
    selected: "Selectat",
    // "Unselected"
    unselected: "Neselectat",
    // "decimal"
    decimal: "zecimal",
    // "currency"
    currency: "valută",
    // "percent"
    percent: "procent",
    // "First panel is expanded"
    firstExpanded: "Primul panou este extins",
    // "Hide question numbers"
    off: "Ascunde numerele întrebărilor",
    // "List"
    list: "Listă",
    // [Auto-translated] "Carousel"
    carousel: "Carusel",
    // "Tabs"
    tab: "File",
    // "Horizontal"
    horizontal: "Orizontal",
    // [Auto-translated] "Vertical"
    vertical: "Vertical",
    // "Top"
    top: "Deasupra",
    // "Bottom"
    bottom: "Dedesubt",
    // "Top and bottom"
    topBottom: "Deasupra și dedesubt",
    // "Left"
    left: "Stânga",
    // "Right"
    right: "Dreapta",
    // "Center"
    center: "Centru",
    // "Left and right"
    leftRight: "Stânga și dreapta",
    // "Middle"
    middle: "Mijloc",
    // "color"
    color: "culoare",
    // "date"
    date: "dată",
    // "datetime"
    datetime: "data și ora",
    // "datetime-local"
    "datetime-local": "data și ora locală",
    // [Auto-translated] "email"
    email: "Email",
    // "month"
    month: "lună",
    // "number"
    number: "număr",
    // "password"
    password: "parolă",
    // "range"
    range: "interval",
    // "tel"
    tel: "număr de telefon",
    // [Auto-translated] "text"
    text: "Text",
    // "time"
    time: "ora",
    // "url"
    url: "URL",
    // "week"
    week: "săptămână",
    // "Hidden"
    hidden: "Ascuns",
    // "Contain"
    contain: "Conține",
    // "Cover"
    cover: "Acoperă",
    // "Fill"
    fill: "Umple",
    // "Next"
    next: "Următor",
    // "Last"
    last: "Ultim",
    // "Upon survey completion"
    onComplete: "La finalizarea chestionarului",
    // "When question gets hidden"
    onHidden: "Când întrebarea este ascunsă",
    // "When question or its panel/page gets hidden"
    onHiddenContainer: "Când întrebarea sau panoul/pagina este ascuns(ă)",
    clearInvisibleValues: {
      // "Never"
      none: "Niciodată"
    },
    clearIfInvisible: {
      // "Never"
      none: "Niciodată"
    },
    readOnlyMode: {
      // [Auto-translated] "Read-only"
      readonly: "Doar citire",
      // [Auto-translated] "View"
      view: "Vizualizare"
    },
    // [Auto-translated] "Radio buttons"
    radio: "Butoane radio",
    inputType: {
      // "Color"
      color: "Culoare",
      // "Date"
      date: "Dată",
      // "Date and Time"
      "datetime-local": "Dată și oră",
      // [Auto-translated] "Email"
      email: "Email",
      // "Month"
      month: "Lună",
      // "Number"
      number: "Număr",
      // "Password"
      password: "Parolă",
      // "Range"
      range: "Interval",
      // "Phone Number"
      tel: "Număr de telefon",
      // [Auto-translated] "Text"
      text: "Text",
      // "Time"
      time: "Ora",
      // [Auto-translated] "URL"
      url: "URL",
      // "Week"
      week: "Săptămână"
    },
    sliderType: {
      // [Auto-translated] "Single-Value"
      single: "Valoare unică",
      // [Auto-translated] "Range"
      range: "Gama"
    },
    tooltipVisibility: {
      // [Auto-translated] "Auto"
      auto: "Automobil",
      // [Auto-translated] "Always"
      always: "Întotdeauna",
      // [Auto-translated] "Never"
      never: "Niciodată"
    },
    notificationType: {
      // [Auto-translated] "Error"
      error: "Eroare",
      // [Auto-translated] "Warning"
      warning: "Avertisment",
      // [Auto-translated] "Informational"
      info: "Informaţionale"
    },
    cameraFacingMode: {
      // [Auto-translated] "Front"
      user: "Față",
      // [Auto-translated] "Rear"
      environment: "Partea din spate"
    },
    acceptedCategories: {
      // [Auto-translated] "Images"
      image: "Imagini",
      // [Auto-translated] "Videos"
      video: "Videoclipuri",
      // [Auto-translated] "Audio"
      audio: "Audio",
      // [Auto-translated] "Documents"
      document: "Documente",
      // [Auto-translated] "Archives"
      archive: "Arhive",
      // [Auto-translated] "Custom"
      custom: "Obiceiuri"
    },
    autocomplete: {
      // [Auto-translated] "Full Name"
      name: "Nume complet",
      // [Auto-translated] "Prefix"
      "honorific-prefix": "Prefix",
      // [Auto-translated] "First Name"
      "given-name": "Prenume",
      // [Auto-translated] "Middle Name"
      "additional-name": "Al doilea nume",
      // [Auto-translated] "Last Name"
      "family-name": "Nume de familie",
      // [Auto-translated] "Suffix"
      "honorific-suffix": "Sufix",
      // [Auto-translated] "Nickname"
      nickname: "Poreclă",
      // [Auto-translated] "Job Title"
      "organization-title": "Titlul postului",
      // [Auto-translated] "User Name"
      username: "Nume de utilizator",
      // [Auto-translated] "New Password"
      "new-password": "Parolă nouă",
      // [Auto-translated] "Current Password"
      "current-password": "Parolă curentă",
      // [Auto-translated] "Organization Name"
      organization: "Numele organizației",
      // [Auto-translated] "Full Street Address"
      "street-address": "Adresa stradală completă",
      // [Auto-translated] "Address Line 1"
      "address-line1": "Linia de adresă 1",
      // [Auto-translated] "Address Line 2"
      "address-line2": "Linia de adresă 2",
      // [Auto-translated] "Address Line 3"
      "address-line3": "Linia de adresă 3",
      // [Auto-translated] "Level 4 Address"
      "address-level4": "Adresa de nivel 4",
      // [Auto-translated] "Level 3 Address"
      "address-level3": "Nivel 3 Adresă",
      // [Auto-translated] "Level 2 Address"
      "address-level2": "Nivel 2 Adresă",
      // [Auto-translated] "Level 1 Address"
      "address-level1": "Adresa de nivel 1",
      // [Auto-translated] "Country Code"
      country: "Codul țării",
      // [Auto-translated] "Country Name"
      "country-name": "Numele țării",
      // [Auto-translated] "Postal Code"
      "postal-code": "Cod poștal",
      // [Auto-translated] "Cardholder Name"
      "cc-name": "Numele titularului cardului",
      // [Auto-translated] "Cardholder First Name"
      "cc-given-name": "Prenumele titularului cardului",
      // [Auto-translated] "Cardholder Middle Name"
      "cc-additional-name": "Al doilea prenume al deținătorului cardului",
      // [Auto-translated] "Cardholder Last Name"
      "cc-family-name": "Numele de familie al titularului cardului",
      // [Auto-translated] "Credit Card Number"
      "cc-number": "Numărul cardului de credit",
      // [Auto-translated] "Expiration Date"
      "cc-exp": "Data de expirare",
      // [Auto-translated] "Expiration Month"
      "cc-exp-month": "Luna de expirare",
      // [Auto-translated] "Expiration Year"
      "cc-exp-year": "Anul de expirare",
      // [Auto-translated] "Card Security Code"
      "cc-csc": "Codul de securitate al cardului",
      // [Auto-translated] "Credit Card Type"
      "cc-type": "Tip card de credit",
      // [Auto-translated] "Transaction Currency"
      "transaction-currency": "Moneda tranzacției",
      // [Auto-translated] "Transaction Amount"
      "transaction-amount": "Suma tranzacției",
      // [Auto-translated] "Preferred Language"
      language: "Limba preferată",
      // [Auto-translated] "Birthday"
      bday: "Aniversare",
      // [Auto-translated] "Birthday Day"
      "bday-day": "Ziua zilei de naștere",
      // [Auto-translated] "Birthday Month"
      "bday-month": "Luna zilei de naștere",
      // [Auto-translated] "Birthday Year"
      "bday-year": "Anul zilei de naștere",
      // [Auto-translated] "Gender"
      sex: "Gen",
      // [Auto-translated] "Website URL"
      url: "Adresa URL a site-ului web",
      // [Auto-translated] "Profile Photo"
      photo: "Fotografie de profil",
      // [Auto-translated] "Telephone Number"
      tel: "Număr telefonic",
      // [Auto-translated] "Country Code for Phone"
      "tel-country-code": "Codul de țară pentru telefon",
      // [Auto-translated] "National Telephone Number"
      "tel-national": "Număr de telefon național",
      // [Auto-translated] "Area Code"
      "tel-area-code": "Prefix",
      // [Auto-translated] "Local Phone Number"
      "tel-local": "Număr de telefon local",
      // [Auto-translated] "Local Phone Prefix"
      "tel-local-prefix": "Prefix telefon local",
      // [Auto-translated] "Local Phone Suffix"
      "tel-local-suffix": "Sufixul telefonului local",
      // [Auto-translated] "Phone Extension"
      "tel-extension": "Extensie de telefon",
      // [Auto-translated] "Email Address"
      email: "Adresa de e-mail",
      // [Auto-translated] "Instant Messaging Protocol"
      impp: "Protocol de mesagerie instantanee"
    },
    maskType: {
      // [Auto-translated] "None"
      none: "Niciunul",
      // [Auto-translated] "Pattern"
      pattern: "Model",
      // [Auto-translated] "Numeric"
      numeric: "Numerică",
      // [Auto-translated] "Date and Time"
      datetime: "Data și ora",
      // [Auto-translated] "Currency"
      currency: "Valută"
    },
    inputTextAlignment: {
      // [Auto-translated] "Auto"
      auto: "Automobil",
      // [Auto-translated] "Left"
      left: "Stânga",
      // [Auto-translated] "Right"
      right: "Dreapta"
    },
    // "All"
    all: "Toate",
    // "Page"
    page: "Pagină",
    // "Survey"
    survey: "Chestionar",
    // "When switching to the next page"
    onNextPage: "La trecerea la pagina următoare",
    // "After an answer is changed"
    onValueChanged: "După modificarea unui răspuns",
    questionsOnPageMode: {
      // "Original structure"
      standard: "Structură originală",
      // "Show all questions on one page"
      singlePage: "Afișați toate întrebările pe o singură pagină",
      // "Show single question per page"
      questionPerPage: "Afișați o singură întrebare pe pagină",
      // [Auto-translated] "Show single input field per page"
      inputPerPage: "Afișează un singur câmp de introducere pe pagină"
    },
    // [Auto-translated] "Show all questions"
    allQuestions: "Afișează toate întrebările",
    // [Auto-translated] "Show answered questions only"
    answeredQuestions: "Afișați numai întrebările la care au răspuns",
    // "Completed pages"
    pages: "Pagini completate",
    // "Answered questions"
    questions: "Întrebări cu răspuns",
    // "Answered required questions"
    requiredQuestions: "Întrebări obligatorii cu răspuns",
    // "Valid answers"
    correctQuestions: "Răspunsuri valide",
    // "Completed pages (button UI)"
    buttons: "Pagini completate (interfață buton)",
    // "Under the input field"
    underInput: "Sub câmpul de intrare",
    // "Under the question title"
    underTitle: "Sub titlul întrebării",
    // "On lost focus"
    onBlur: "La pierderea focalizării",
    // "While typing"
    onTyping: "În timp ce se tastează",
    // "Under the row"
    underRow: "Sub rând",
    // "Under the row, display one section only"
    underRowSingle: "Sub rând, afișați doar o singură extindere de rând",
    // [Auto-translated] "Auto"
    auto: "Auto",
    // [Auto-translated] "Always"
    always: "Întotdeauna",
    timerInfoMode: {
      // "Both"
      combined: "Ambele"
    },
    addRowButtonLocation: {
      // "Based on matrix layout"
      default: "Pe baza aspectului matricei"
    },
    panelsState: {
      // "Locked"
      default: "Blocat",
      // "Collapse all"
      collapsed: "Colapsați toate",
      // "Expand all"
      expanded: "Extindeți toate",
      // "First expanded"
      firstExpanded: "Primul extins"
    },
    widthMode: {
      // [Auto-translated] "Static"
      static: "Static",
      // [Auto-translated] "Responsive"
      responsive: "Responsive"
    },
    contentMode: {
      // "Image"
      image: "Imagine",
      // [Auto-translated] "Video"
      video: "Video",
      // [Auto-translated] "YouTube"
      youtube: "YouTube"
    },
    displayMode: {
      // "Buttons"
      buttons: "Butoane",
      // [Auto-translated] "Dropdown"
      dropdown: "Derulare",
      // [Auto-translated] "Segmented toggle"
      segmented: "Comutator segmentat",
      // [Auto-translated] "Radio buttons"
      radio: "Butoane radio",
      // [Auto-translated] "Checkbox"
      checkbox: "Bifă",
      // [Auto-translated] "Switch"
      switch: "Schimbare",
      // [Auto-translated] "Custom"
      custom: "Obiceiuri"
    },
    rateColorMode: {
      // "Default"
      default: "Implicit",
      // "Scale"
      scale: "Scară"
    },
    scaleColorMode: {
      // "Monochrome"
      monochrome: "Monocrom",
      // "Colored"
      colored: "Colorat"
    },
    autoGenerate: {
      // "Auto-generate"
      "true": "Auto-generat",
      // [Auto-translated] "Manual"
      "false": "Manual"
    },
    rateType: {
      // "Labels"
      labels: "Etichete",
      // "Stars"
      stars: "Stele",
      // "Smileys"
      smileys: "Emoji"
    },
    state: {
      // "Locked"
      default: "Blocat"
    },
    showQuestionNumbers: {
      // "Auto-numbering"
      default: "Auto-numerotare",
      // "Auto-numbering"
      on: "Auto-numerotare",
      // "Reset on each page"
      onPage: "Resetare pe fiecare pagină",
      // "Reset on each panel"
      onpanel: "Resetare pe fiecare panou",
      // [Auto-translated] "Recursive numbering"
      recursive: "Numerotare recursivă",
      // "No numbering"
      off: "Fără numerotare"
    },
    descriptionLocation: {
      // "Under the question title"
      underTitle: "Sub titlul întrebării",
      // "Under the input field"
      underInput: "Sub câmpul de intrare"
    },
    selectToRankAreasLayout: {
      // "Next to choices"
      horizontal: "Lângă alegeri",
      // "Above choices"
      vertical: "Deasupra alegerilor"
    },
    displayStyle: {
      // "Decimal"
      decimal: "Zecimal",
      // "Currency"
      currency: "Valută",
      // "Percentage"
      percent: "Procent",
      // "Date"
      date: "Dată"
    },
    totalDisplayStyle: {
      // "Decimal"
      decimal: "Zecimal",
      // "Currency"
      currency: "Valută",
      // "Percentage"
      percent: "Procent",
      // "Date"
      date: "Dată"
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
      top: "Culme",
      // [Auto-translated] "Bottom"
      bottom: "Fund",
      // [Auto-translated] "Top and bottom"
      topbottom: "Sus și jos",
      // [Auto-translated] "Above the header"
      aboveheader: "Deasupra antetului",
      // [Auto-translated] "Below the header"
      belowheader: "Sub antet",
      // [Auto-translated] "Hidden"
      off: "Ascuns"
    },
    progressBarNavigationTextLocation: {
      // [Auto-translated] "Inline"
      inline: "Inline"
    },
    // "Sum"
    sum: "Sumă",
    // "Count"
    count: "Numără",
    // [Auto-translated] "Min"
    min: "Min",
    // [Auto-translated] "Max"
    max: "Max",
    // "Avg"
    avg: "Medie",
    searchMode: {
      // "Contains"
      contains: "Conține",
      // "Starts with"
      startsWith: "Începe cu"
    },
    backgroundImageFit: {
      // [Auto-translated] "Auto"
      auto: "Auto",
      // "Cover"
      cover: "Acoperă",
      // "Contain"
      contain: "Conține",
      // "Stretch"
      fill: "Umple",
      // "Tile"
      tile: "Placă"
    },
    backgroundImageAttachment: {
      // "Fixed"
      fixed: "Fix",
      // "Scroll"
      scroll: "Derulare"
    },
    headerView: {
      // "Basic"
      basic: "De bază",
      // "Advanced"
      advanced: "Avansat"
    },
    inheritWidthFrom: {
      // "Same as survey"
      survey: "La fel ca chestionarul",
      // "Same as container"
      container: "La fel ca containerul"
    },
    backgroundColorSwitch: {
      // "None"
      none: "Niciunul",
      // "Accent color"
      accentColor: "Culoare accent",
      // "Custom"
      custom: "Personalizat"
    },
    colorPalette: {
      // "Light"
      light: "Deschis",
      // "Dark"
      dark: "Întunecat"
    },
    isPanelless: {
      // "Default"
      "false": "Implicit",
      // "Without Panels"
      "true": "Fără panouri"
    },
    progressBarInheritWidthFrom: {
      // [Auto-translated] "Same as survey"
      survey: "La fel ca sondajul",
      // [Auto-translated] "Same as container"
      container: "La fel ca containerul"
    },
    toolbarVisibility: {
      // [Auto-translated] "Always"
      always: "Întotdeauna",
      // [Auto-translated] "When the editor has focus"
      onFocus: "Când editorul are focus",
      // [Auto-translated] "When text is selected"
      onTextSelection: "Când este selectat textul",
      // [Auto-translated] "Never (keyboard shortcuts only)"
      never: "Niciodată (doar scurtături de tastatură)"
    },
    showKeyboardHints: {
      // [Auto-translated] "Inherit"
      auto: "Moștenire",
      // [Auto-translated] "Hide"
      "false": "Ascunde-te",
      // [Auto-translated] "Show"
      "true": "Emisiune"
    }
  },
  // Regions of the "Regional Formats" category. Unlike survey languages, a region can be
  regionLocales: {
    // [Auto-translated] "Arabic"
    ar: "Arabă",
    // [Auto-translated] "Bulgarian"
    bg: "Bulgară",
    // [Auto-translated] "Catalan"
    ca: "catalană",
    // [Auto-translated] "Czech"
    cs: "Cehă",
    // [Auto-translated] "Welsh"
    cy: "Galeză",
    // [Auto-translated] "Danish"
    da: "Daneza",
    // [Auto-translated] "German"
    de: "Germană",
    // [Auto-translated] "Greek"
    el: "Greacă",
    // [Auto-translated] "English"
    en: "Engleză",
    // [Auto-translated] "English (Australia)"
    "en-AU": "Engleză (Australia)",
    // [Auto-translated] "English (Canada)"
    "en-CA": "Engleză (Canada)",
    // [Auto-translated] "English (United Kingdom)"
    "en-GB": "Engleză (Regatul Unit)",
    // [Auto-translated] "English (Ireland)"
    "en-IE": "Engleză (Irlanda)",
    // [Auto-translated] "English (India)"
    "en-IN": "Engleză (India)",
    // [Auto-translated] "English (New Zealand)"
    "en-NZ": "Engleză (Noua Zeelandă)",
    // [Auto-translated] "English (South Africa)"
    "en-ZA": "Engleză (Africa de Sud)",
    // [Auto-translated] "Spanish"
    es: "Spaniolă",
    // [Auto-translated] "Estonian"
    et: "Estoniană",
    // [Auto-translated] "Basque"
    eu: "Basca",
    // [Auto-translated] "Persian"
    fa: "Persană",
    // [Auto-translated] "Finnish"
    fi: "Finlandeză",
    // [Auto-translated] "Filipino"
    fil: "Filipino",
    // [Auto-translated] "French"
    fr: "Franceză",
    // [Auto-translated] "French (Canada)"
    "fr-CA": "Franceză (Canada)",
    // [Auto-translated] "French (Switzerland)"
    "fr-CH": "Franceză (Elveția)",
    // [Auto-translated] "Hebrew"
    he: "Ebraică",
    // [Auto-translated] "Hindi"
    hi: "Hindi",
    // [Auto-translated] "Croatian"
    hr: "Croată",
    // [Auto-translated] "Haitian Creole"
    ht: "Creolă haitiană",
    // [Auto-translated] "Hungarian"
    hu: "Maghiară",
    // [Auto-translated] "Indonesian"
    id: "Indoneziană",
    // [Auto-translated] "Icelandic"
    is: "Islandeză",
    // [Auto-translated] "Italian"
    it: "Italiană",
    // [Auto-translated] "Japanese"
    ja: "Japoneză",
    // [Auto-translated] "Georgian"
    ka: "Gruzină",
    // [Auto-translated] "Kazakh"
    kk: "Kazahă",
    // [Auto-translated] "Korean"
    ko: "Coreeană",
    // [Auto-translated] "Lithuanian"
    lt: "Lituaniană",
    // [Auto-translated] "Latvian"
    lv: "Letonă",
    // [Auto-translated] "Macedonian"
    mk: "Macedoneană",
    // [Auto-translated] "Burmese"
    mm: "Birmanez",
    // [Auto-translated] "Malay"
    ms: "Malay",
    // [Auto-translated] "Dutch"
    nl: "Olandeză",
    // [Auto-translated] "Dutch (Belgium)"
    "nl-BE": "Olandez (Belgia)",
    // [Auto-translated] "Norwegian"
    no: "Norvegiană",
    // [Auto-translated] "Polish"
    pl: "Poloneză",
    // [Auto-translated] "Portuguese"
    pt: "Portugheză",
    // [Auto-translated] "Portuguese (Brazil)"
    "pt-BR": "Portugheză (Brazilia)",
    // [Auto-translated] "Romanian"
    ro: "Româna",
    // [Auto-translated] "Russian"
    ru: "Rusă",
    // [Auto-translated] "Slovak"
    sk: "Slovaca",
    // [Auto-translated] "Slovenian"
    sl: "Slovenă",
    // [Auto-translated] "Serbian"
    sr: "Sârbă",
    // [Auto-translated] "Swedish"
    sv: "Suedeza",
    // [Auto-translated] "Swahili"
    sw: "Swahili",
    // [Auto-translated] "Telugu"
    tel: "Telugu",
    // [Auto-translated] "Tajik"
    tg: "Tadjik",
    // [Auto-translated] "Thai"
    th: "Thai",
    // [Auto-translated] "Turkish"
    tr: "Turcă",
    // [Auto-translated] "Ukrainian"
    uk: "Ucraineană",
    // [Auto-translated] "Urdu"
    ur: "Urdu",
    // [Auto-translated] "Vietnamese"
    vi: "Vietnameză",
    // [Auto-translated] "Chinese"
    zh: "Chineză",
    // [Auto-translated] "Chinese (Simplified)"
    "zh-CN": "Chineză (Simplificat)",
    // [Auto-translated] "Chinese (Traditional)"
    "zh-TW": "Chineză (tradițională)"
  },
  // Operators
  op: {
    // "Empty"
    empty: "Gol",
    // "Not empty"
    notempty: "Nu este gol",
    // "Equals"
    equal: "Egal cu",
    // "Does not equal"
    notequal: "Nu este egal cu",
    // "Contains"
    contains: "Conține",
    // "Does not contain"
    notcontains: "Nu conține",
    // "Any of"
    anyof: "Oricare dintre",
    // [Auto-translated] "None of"
    noneof: "Niciunul dintre ele",
    // "All of"
    allof: "Toate dintre",
    // "Greater than"
    greater: "Mai mare decât",
    // "Less than"
    less: "Mai mic decât",
    // "Greater than or equal to"
    greaterorequal: "Mai mare sau egal cu",
    // "Less than or equal to"
    lessorequal: "Mai mic sau egal cu",
    // "and"
    and: "și",
    // "or"
    or: "sau"
  },
  // Preview (Survey)
  ts: {
    // "Select the page to test it"
    selectPage: "Selectați pagina pentru a o testa",
    // "Show invisible elements"
    showInvisibleElements: "Afișează elementele invizibile",
    // "Hide invisible elements"
    hideInvisibleElements: "Ascunde elementele invizibile",
    // [Auto-translated] "Previous"
    prevPage: "Precedent",
    // [Auto-translated] "Next"
    nextPage: "Următor"
  },
  validators: {
    // "Answer count"
    answercountvalidator: "Număr de răspunsuri",
    // [Auto-translated] "Email"
    emailvalidator: "Email",
    // "Expression"
    expressionvalidator: "Expresie",
    // "Number"
    numericvalidator: "Număr",
    // "Regex"
    regexvalidator: "Expresie regulată",
    // [Auto-translated] "Text"
    textvalidator: "Text"
  },
  triggers: {
    // "Complete survey"
    completetrigger: "Completează chestionarul",
    // "Set answer"
    setvaluetrigger: "Setează răspunsul",
    // "Copy answer"
    copyvaluetrigger: "Copiază răspunsul",
    // "Skip to question"
    skiptrigger: "Sari la întrebare",
    // "Run expression"
    runexpressiontrigger: "Execută expresia",
    // "change visibility (deprecated)"
    visibletrigger: "schimbare vizibilitate (depreciat)"
  },
  peplaceholder: {
    regionalformat: {
      // [Auto-translated] "Same as survey language"
      locale: "La fel ca limbajul sondajului"
    },
    patternmask: {
      // [Auto-translated] "Ex.: +1(999)-999-99-99"
      pattern: "Ex.: +1(999)-999-99-99"
    },
    datetimemask: {
      // [Auto-translated] "Ex.: mm/dd/yyyy HH:MM:ss"
      pattern: "Ex.: mm/dd/yyyy HH:MM:ss"
    },
    panelbase: {
      // [Auto-translated] "Ex.: 200px"
      questionTitleWidth: "Ex.: 200px"
    },
    panellayoutcolumn: {
      // [Auto-translated] "Ex.: 30%"
      effectiveWidth: "Ex.: 30%",
      // [Auto-translated] "Ex.: 200px"
      questionTitleWidth: "Ex.: 200px"
    }
  },
  pehelp: {
    panel: {
      // "A panel ID that is not visible to respondents."
      name: "Un ID al panoului care nu este vizibil pentru respondenți.",
      // "Type a panel subtitle."
      description: "Introduceți un subtitlu pentru panou.",
      // "Use the magic wand icon to set a conditional rule that determines panel visibility."
      visibleIf: "Utilizați pictograma bagheta magică pentru a seta o regulă condițională care determină vizibilitatea panoului.",
      // "Use the magic wand icon to set a conditional rule that disables the read-only mode for the panel."
      enableIf: "Utilizați pictograma bagheta magică pentru a seta o regulă condițională care dezactivează modul doar citire pentru panou.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "Utilizați pictograma bagheta magică pentru a seta o regulă condițională care împiedică trimiterea chestionarului dacă cel puțin o întrebare inclusă nu are un răspuns.",
      // "Applies to all questions within this panel. When set to \"Hidden\", it also hides question descriptions. If you want to override this setting, define title alignment rules for individual questions. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default). "
      questionTitleLocation: "Se aplică tuturor întrebărilor din acest panou. Dacă doriți să înlocuiți această setare, definiți reguli de aliniere a titlului pentru întrebările individuale. Opțiunea „Moștenește” aplică setarea de la nivel de pagină (dacă este setată) sau setarea de la nivel de chestionar („Sus” implicit).",
      // "Sets consistent width for question titles when they are aligned to the left of their question boxes. Accepts CSS values (px, %, in, pt, etc.)."
      questionTitleWidth: "Setează lățimea titlurilor întrebărilor atunci când sunt aliniate la stânga casetelor de întrebări. Acceptă valori CSS (px, %, in, pt etc.).",
      // "Sets the location of an error message in relation to all questions within the panel. The \"Inherit\" option applies the page-level (if set) or survey-level setting."
      questionErrorLocation: "Setează locația unui mesaj de eroare în raport cu toate întrebările din panou. Opțiunea „Moștenește” aplică setarea de la nivel de pagină (dacă este setată) sau setarea de la nivel de chestionar.",
      // "Keeps the original order of questions or randomizes them. The \"Inherit\" option applies the page-level (if set) or survey-level setting."
      questionOrder: "Păstrează ordinea originală a întrebărilor sau le randomizează. Opțiunea „Moștenește” aplică setarea de la nivel de pagină (dacă este setată) sau setarea de la nivel de chestionar.",
      // "Repositions the panel to the end of a selected page."
      page: "Repoziționează panoul la sfârșitul unei pagini selectate.",
      // "Adds space or margin between the panel content and the left border of the panel box."
      innerIndent: "Adaugă spațiu sau margine între conținutul panoului și marginea stângă a casetei panoului.",
      // "Unselect to display the panel in one line with the previous question or panel. The setting doesn't apply if the panel is the first element in your form."
      startWithNewLine: "Deselectați pentru a afișa panoul pe un rând cu întrebarea sau panoul anterior. Setarea nu se aplică dacă panoul este primul element din formular.",
      // "Choose from: \"Expanded\" - the panel is displayed in full and can be collapsed; \"Collapsed\" - the panel displays only the title and description and can be expanded; \"Locked\" - the panel is displayed in full and cannot be collapsed."
      state: "Alegeți dintre: „Extins” - panoul este afișat complet și poate fi colapsat; „Colapsat” - panoul afișează doar titlul și descrierea și poate fi extins; „Blocat” - panoul este afișat complet și nu poate fi colapsat.",
      // "Sets the width of the panel in proportion to other survey elements in the same line. Accepts CSS values (px, %, in, pt, etc.)."
      width: "Setează lățimea panoului în proporție cu alte elemente ale chestionarului de pe același rând. Acceptă valori CSS (px, %, in, pt etc.).",
      // [Auto-translated] "Assigns numbers to questions nested within this panel."
      showQuestionNumbers: "Atribuie numere întrebărilor imbricate în acest panou.",
      // [Auto-translated] "Specifies how many columns this panel spans within the grid layout."
      effectiveColSpan: "Specifică câte coloane se întinde acest panou în aspectul grilei.",
      // [Auto-translated] "This table lets you configure each grid column within the panel. It automatically sets the width percentage for each column based on the maximum number of elements in a row. To customize the grid layout, manually adjust these values and define the title width for all questions in each column."
      gridLayoutColumns: "Acest tabel vă permite să configurați fiecare coloană de grilă din panou. Setează automat procentul de lățime pentru fiecare coloană pe baza numărului maxim de elemente dintr-un rând. Pentru a particulariza aspectul grilei, ajustați manual aceste valori și definiți lățimea titlului pentru toate întrebările din fiecare coloană.",
      // [Auto-translated] "Specifies how questions inside this panel appear when they are read-only. \"Read-Only\" displays the questions with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the parent panel, page, or survey (\"Read-Only\" by default)."
      readOnlyMode: "Specifică cum apar întrebările din acest panou atunci când sunt doar citire. \"Read-Only\" afișează întrebările cu controalele lor obișnuite de intrare, dar dezactivate pentru editare. \"View\" afișează răspunsurile ca text sau alte elemente neinteractive. \"Inherit\" folosește modul setat pentru panoul părinte, pagina sau sondajul (\"Read-Only\" implicit)."
    },
    paneldynamic: {
      // "A panel ID that is not visible to respondents."
      name: "Un ID al panoului care nu este vizibil pentru respondenți.",
      // "Type a panel subtitle."
      description: "Introduceți un subtitlu pentru panou.",
      // "Use the magic wand icon to set a conditional rule that determines panel visibility."
      visibleIf: "Utilizați pictograma bagheta magică pentru a seta o regulă condițională care determină vizibilitatea panoului.",
      // "Use the magic wand icon to set a conditional rule that disables the read-only mode for the panel."
      enableIf: "Utilizați pictograma bagheta magică pentru a seta o regulă condițională care dezactivează modul doar citire pentru panou.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "Utilizați pictograma bagheta magică pentru a seta o regulă condițională care împiedică trimiterea chestionarului dacă cel puțin o întrebare inclusă nu are un răspuns.",
      // "Applies to all questions within this dynamic panel. If you want to override this setting, define title alignment rules for individual questions. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default)."
      templateQuestionTitleLocation: "Se aplică tuturor întrebărilor din acest panou. Dacă doriți să înlocuiți această setare, definiți reguli de aliniere a titlului pentru întrebările individuale. Opțiunea „Moștenește” aplică setarea de la nivel de pagină (dacă este setată) sau setarea de la nivel de chestionar („Sus” implicit).",
      // "Sets consistent width for question titles when they are aligned to the left of their question boxes. Accepts CSS values (px, %, in, pt, etc.)."
      templateQuestionTitleWidth: "Setează lățimea consecventă pentru titlurile întrebărilor atunci când sunt aliniate la stânga casetelor de întrebări. Acceptă valori CSS (px, %, in, pt etc.).",
      // "Sets the location of an error message in relation to a question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default)."
      templateErrorLocation: "Setează locația unui mesaj de eroare în raport cu o întrebare cu intrare invalidă. Alegeți dintre: „Sus” - un text de eroare este plasat în partea de sus a casetei întrebării; „Jos” - un text de eroare este plasat în partea de jos a casetei întrebării. Opțiunea „Moștenește” aplică setarea de la nivel de pagină (dacă este setată) sau setarea de la nivel de chestionar („Sus” implicit).",
      // "Sets the location of an error message in relation to all questions within the panel. The \"Inherit\" option applies the page-level (if set) or survey-level setting."
      errorLocation: "Setează locația unui mesaj de eroare în raport cu toate întrebările din panou. Opțiunea „Moștenește” aplică setarea de la nivel de pagină (dacă este setată) sau setarea de la nivel de chestionar.",
      // "Repositions the panel to the end of a selected page."
      page: "Repoziționează panoul la sfârșitul unei pagini selectate.",
      // [Auto-translated] "Adds space or margin between the panel content and the left border of the panel box."
      indent: "Adaugă spațiu sau margine între conținutul panoului și marginea din stânga a casetei panoului.",
      // "Unselect to display the panel in one line with the previous question or panel. The setting doesn't apply if the panel is the first element in your form."
      startWithNewLine: "Deselectați pentru a afișa panoul pe un rând cu întrebarea sau panoul anterior. Setarea nu se aplică dacă panoul este primul element din formular.",
      // "Choose from: \"Expanded\" - the panel is displayed in full and can be collapsed; \"Collapsed\" - the panel displays only the title and description and can be expanded; \"Locked\" - the panel is displayed in full and cannot be collapsed."
      state: "Alegeți dintre: „Extins” - panoul este afișat complet și poate fi colapsat; „Colapsat” - panoul afișează doar titlul și descrierea și poate fi extins; „Blocat” - panoul este afișat complet și nu poate fi colapsat.",
      // "Sets the width of the panel in proportion to other survey elements in the same line. Accepts CSS values (px, %, in, pt, etc.)."
      width: "Setează lățimea panoului în proporție cu alte elemente ale chestionarului de pe același rând. Acceptă valori CSS (px, %, in, pt etc.).",
      // "Type in a template for entry titles. Use {panelIndex} for the entry's general position and {visiblePanelIndex} for its order among visible entries. Insert these placeholders into the pattern to add automatic numbering."
      templateTitle: "Introduceți un șablon pentru titlurile panourilor dinamice. Utilizați {panelIndex} pentru poziția generală a panoului și {visiblePanelIndex} pentru ordinea acestuia printre panourile vizibile. Introduceți aceste substituenți în model pentru a adăuga numerotare automată.",
      // [Auto-translated] "A fallback text for entry titles that applies when the entry title pattern doesn't produce a meaningful value. Use {panelIndex} for the entry's general position and {visiblePanelIndex} for its order among visible entries."
      templateTitlePlaceholder: "Un text de rezervă pentru titlurile intrărilor care se aplică atunci când tiparul titlului nu produce o valoare semnificativă. Folosiți {panelIndex} pentru poziția generală a intrării și {visiblePanelIndex} pentru ordinea sa dintre intrările vizibile.",
      // "Type in a template for tab titles. Use {panelIndex} for an entry's general position and {visiblePanelIndex} for its order among visible entries. Insert these placeholders into the pattern to add automatic numbering."
      templateTabTitle: "Introduceți un șablon pentru titlurile filelor. Utilizați {panelIndex} pentru poziția generală a unui panou și {visiblePanelIndex} pentru ordinea acestuia printre panourile vizibile. Introduceți aceste substituenți în model pentru a adăuga numerotare automată.",
      // "A fallback text for tab titles that applies when the tab title pattern doesn't produce a meaningful value."
      tabTitlePlaceholder: "Un text fallback pentru titlurile filelor care se aplică atunci când șablonul titlului filei nu produce o valoare semnificativă.",
      // "This setting allows you to control the visibility of individual entries within the dynamic panel. Use the `{panel}` placeholder to reference the current entry in your expression."
      templateVisibleIf: "Această setare vă permite să controlați vizibilitatea panourilor individuale din panoul dinamic. Utilizați substituentul `{panel}` pentru a face referire la panoul curent în expresia dvs.",
      // "This setting is automatically inherited by all questions within this dynamic panel. If you want to override this setting, define title alignment rules for individual questions. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default)."
      titleLocation: "Această setare este moștenită automat de toate întrebările din acest panou. Dacă doriți să înlocuiți această setare, definiți reguli de aliniere a titlului pentru întrebările individuale. Opțiunea „Moștenește” aplică setarea de la nivel de pagină (dacă este setată) sau setarea de la nivel de chestionar („Sus” implicit).",
      // "The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Under the panel title\" by default)."
      descriptionLocation: "Opțiunea „Moștenește” aplică setarea de la nivel de pagină (dacă este setată) sau setarea de la nivel de chestionar („Sub titlul panoului” implicit).",
      // "Defines the position of a newly added entry. By default, new entries are added to the end. Select \"Next\" to insert a new entry after the current one."
      newPanelPosition: "Definește poziția unui panou nou adăugat. În mod implicit, panourile noi sunt adăugate la sfârșit. Selectați „Următor” pentru a introduce un nou panou după cel curent.",
      // "Duplicates answers from the last entry and assigns them to the next added entry."
      copyDefaultValueFromLastEntry: "Duplică răspunsurile din ultimul panou și le atribuie următorului panou dinamic adăugat.",
      // "Reference a question name to require a user to provide a unique response for this question in each entry."
      keyName: "Faceți referire la un nume de întrebare pentru a solicita unui utilizator să furnizeze un răspuns unic pentru această întrebare în fiecare panou.",
      // "Triggers a confirmation prompt before removing an entry."
      confirmDelete: "Declanșează o solicitare de confirmare înainte de a elimina un panou.",
      // [Auto-translated] "Specify an expression that calculates the number of entries. This expression overrides the \"Initial number of entries\" setting and is reevaluated whenever the values it references change. The result is limited by the \"Minimum number of entries\" and \"Maximum number of entries\" settings. While this expression is set, respondents cannot add or remove entries manually."
      panelCountExpression: "Specifică o expresie care calculează numărul de intrări. Această expresie suprascrie setarea \"Număr inițial de intrări\" și este reevaluată ori de câte ori valorile la care face referire se schimbă. Rezultatul este limitat de setările \"Număr minim de intrări\" și \"Număr maxim de intrări\". Deși această expresie este setată, respondenții nu pot adăuga sau elimina manual elementele.",
      // [Auto-translated] "Specifies the number of entries displayed on each page of the panel. `0` disables pagination and displays all entries."
      pageSize: "Specifică numărul de intrări afișate pe fiecare pagină a panoului. '0' dezactivează paginarea și afișează toate intrările.",
      // [Auto-translated] "Allows respondents to sort entries using the sort bar."
      allowSort: "Permite respondenților să sorteze intrările folosind bara de sortare.",
      // [Auto-translated] "Defines the initial entry order. Respondents can change it if sorting is allowed. When sorting by multiple questions, each question sorts entries within the order established by the preceding question. Drag questions to change their priority."
      sortCriteria: "Definește ordinea inițială a intrărilor. Respondenții o pot schimba dacă sortarea este permisă. Când sortezi după mai multe întrebări, fiecare întrebare sortează intrările în ordinea stabilită de întrebarea precedentă. Trage întrebările pentru a-și schimba prioritatea.",
      // [Auto-translated] "Assigns numbers to questions nested within the dynamic panel."
      showQuestionNumbers: "Atribuie numere întrebărilor imbricate în panoul dinamic."
    },
    matrixdynamic: {
      // [Auto-translated] "Allows respondents to sort rows by clicking column headers or using the sort bar."
      allowSort: "Permite respondenților să sorteze rândurile făcând clic pe anteturile de coloană sau folosind bara de sortare.",
      // [Auto-translated] "Defines the initial row order. Respondents can change it if sorting is allowed. When sorting by multiple columns, each column sorts rows within the order established by the preceding column. Drag columns to change their priority."
      sortCriteria: "Definește ordinea inițială a rândurilor. Respondenții o pot schimba dacă sortarea este permisă. Când sortezi după mai multe coloane, fiecare coloană sortează rândurile în ordinea stabilită de coloana precedentă. Trage coloanele pentru a le schimba prioritatea.",
      // [Auto-translated] "\"Auto\" displays the sort bar only when the matrix has no sortable column headers: the headers are hidden, the matrix uses the mobile layout, or rows are transposed to columns. \"Always\" displays the sort bar even when sortable column headers are visible."
      showSortBar: "\"Auto\" afișează bara de sortare doar atunci când matricea nu are antete de coloană sortabile: antetele sunt ascunse, matricea folosește configurația mobilă sau rândurile sunt transpuse în coloane. \"Întotdeauna\" afișează bara de sortare chiar și atunci când sunt vizibile antete de coloane sortabile.",
      // [Auto-translated] "Specify an expression that calculates the number of rows. This expression overrides the \"Initial number of rows\" setting and is reevaluated whenever the values it references change. The result is limited by the \"Minimum number of rows\" and \"Maximum number of rows\" settings. While this expression is set, respondents cannot add or remove rows manually."
      rowCountExpression: "Specifică o expresie care calculează numărul de rânduri. Această expresie suprascrie setarea \"Număr inițial de rânduri\" și este reevaluată ori de câte ori valorile la care face referire se schimbă. Rezultatul este limitat de setările \"Număr minim de rânduri\" și \"Număr maxim de rânduri\". În timp ce această expresie este setată, respondenții nu pot adăuga sau elimina rânduri manual.",
      // [Auto-translated] "Triggers a confirmation prompt before removing a row."
      confirmDelete: "Declanșează o solicitare de confirmare înainte de a elimina un rând.",
      // [Auto-translated] "Automatically expands the detail section when a new row is added to the matrix."
      detailPanelShowOnAdding: "Extinde automat secțiunea de detalii atunci când se adaugă un rând nou la matrice."
    },
    // [Auto-translated] "Specifies the number of rows displayed on each page of the matrix. `0` disables pagination and displays all rows."
    pageSize: "Specifică numărul de rânduri afișate pe fiecare pagină a matricei. '0' dezactivează paginarea și afișează toate rândurile.",
    // [Auto-translated] "Specifies how many fields a respondent can sort by at once."
    maxSortLevel: "Specifică câte câmpuri poate sorta un respondent simultan.",
    // "Duplicates answers from the last row and assigns them to the next added dynamic row."
    copyDefaultValueFromLastEntry: "Duplică răspunsurile din ultimul rând și le atribuie următorului rând dinamic adăugat.",
    // "This setting allows you to assign a default answer value based on an expression. The expression can include basic calculations - `{q1_id} + {q2_id}`, Boolean expressions, such as `{age} > 60`, and functions: `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc. The value determined by this expression serves as the initial default value that can be overridden by a respondent's manual input."
    defaultValueExpression: "Această setare vă permite să atribuiți o valoare implicită a răspunsului pe baza unei expresii. Expresia poate include calcule de bază - `{q1_id} + {q2_id}`, expresii booleene, cum ar fi `{age} > 60`, și funcții: `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc. Valoarea determinată de această expresie servește ca valoare implicită inițială care poate fi suprascrisă de o intrare manuală a respondentului.",
    // "Use the magic wand icon to set a conditional rule that determines when a respondent's input is reset to the value based on the \"Default value expression\" or \"Set value expression\" or to the \"Default answer\" value (if either is set)."
    resetValueIf: "Utilizați pictograma bagheta magică pentru a seta o regulă condițională care determină când o intrare a respondentului este resetată la valoarea pe baza „Expresiei valorii implicite” sau „Expresiei de setare a valorii” sau la valoarea „Răspuns implicit” (dacă oricare este setată).",
    // "Use the magic wand icon to set a conditional rule that determines when to run the \"Set value expression\" and dynamically assign the resulting value as a response."
    setValueIf: "Utilizați pictograma bagheta magică pentru a seta o regulă condițională care determină când să rulați „Expresia de setare a valorii” și să atribuiți dinamic valoarea rezultată ca răspuns.",
    // "Specify an expression that defines the value to be set when the conditions in the \"Set value if\" rule are met. The expression can include basic calculations - `{q1_id} + {q2_id}`, Boolean expressions, such as `{age} > 60`, and functions: `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc. The value determined by this expression can be overridden by a respondent's manual input."
    setValueExpression: "Specificați o expresie care definește valoarea ce trebuie setată atunci când condițiile din regula „Setați valoarea dacă” sunt îndeplinite. Expresia poate include calcule de bază - `{q1_id} + {q2_id}`, expresii booleene, cum ar fi `{age} > 60`, și funcții: `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc. Valoarea determinată de această expresie poate fi suprascrisă de o intrare manuală a respondentului.",
    // "Survey Creator allows you to manually adjust the inline widths of form elements to control the layout. If this doesn't produce the desired outcome, you can enable the grid layout, which structures form elements using a column-based system. To configure layout columns, select a page or panel and use the \"Question Settings\" → \"Grid columns\" table. To adjust how many columns a question spans, select it and set the desired value in the \"Layout\" → \"Column span\" field."
    gridLayoutEnabled: "Survey Creator vă permite să ajustați manual lățimile în linie ale elementelor de formular pentru a controla aspectul. Dacă acest lucru nu produce rezultatul dorit, puteți activa aspectul grilei, care structuri formează elemente folosind un sistem bazat pe coloane. Pentru a configura coloanele de aspect, selectați o pagină sau un panou și utilizați tabelul \"Setări întrebări\" → \"Coloane grilă\". Pentru a ajusta câte coloane se întinde pe o întrebare, selectați-o și setați valoarea dorită în câmpul \"Aspect\" → \"Spania coloanelor\".",
    question: {
      // "A question ID that is not visible to respondents."
      name: "Un ID al întrebării care nu este vizibil pentru respondenți.",
      // "Type a question subtitle."
      description: "Introduceți un subtitlu pentru întrebare.",
      // "Use the magic wand icon to set a conditional rule that determines question visibility."
      visibleIf: "Utilizați pictograma bagheta magică pentru a seta o regulă condițională care determină vizibilitatea întrebării.",
      // "Use the magic wand icon to set a conditional rule that disables the read-only mode for the question."
      enableIf: "Utilizați pictograma bagheta magică pentru a seta o regulă condițională care dezactivează modul doar citire pentru întrebare.",
      // "Use the magic wand icon to set a conditional rule that prevents survey advancing or submission unless the question received an answer."
      requiredIf: "Utilizați pictograma bagheta magică pentru a seta o regulă condițională care împiedică avansarea sau trimiterea chestionarului dacă întrebarea nu a primit un răspuns.",
      // "Unselect to display the question in one line with the previous question or panel. The setting doesn't apply if the question is the first element in your form."
      startWithNewLine: "Deselectați pentru a afișa întrebarea pe un rând cu întrebarea sau panoul anterior. Setarea nu se aplică dacă întrebarea este primul element din formular.",
      // "Repositions the question to the end of a selected page."
      page: "Repoziționează întrebarea la sfârșitul unei pagini selectate.",
      // "Choose from: \"Expanded\" - the question box is displayed in full and can be collapsed; \"Collapsed\" - the question box displays only the title and description and can be expanded; \"Locked\" - the question box is displayed in full and cannot be collapsed."
      state: "Alegeți dintre: „Extins” - caseta întrebării este afișată complet și poate fi colapsată; „Colapsat” - caseta întrebării afișează doar titlul și descrierea și poate fi extinsă; „Blocat” - caseta întrebării este afișată complet și nu poate fi colapsată.",
      // "Overrides title alignment rules defined on a panel, page, or survey level. When set to \"Hidden\", it also hides question descriptions. The \"Inherit\" option applies any higher-level settings (if set) or survey-level setting (\"Top\" by default)."
      titleLocation: "Înlocuiește regulile de aliniere a titlului definite la nivel de panou, pagină sau chestionar. Opțiunea „Moștenește” aplică orice setare de nivel superior (dacă este setată) sau setarea de la nivel de chestionar („Sus” implicit).",
      // "The \"Inherit\" option applies the survey-level setting (\"Under the question title\" by default)."
      descriptionLocation: "Opțiunea „Moștenește” aplică setarea de la nivel de chestionar („Sub titlul întrebării” implicit).",
      // "Sets the location of an error message in relation to the question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box. The \"Inherit\" option applies the survey-level setting (\"Top\" by default)."
      errorLocation: "Setează locația unui mesaj de eroare în raport cu întrebarea cu intrare invalidă. Alegeți dintre: „Sus” - un text de eroare este plasat în partea de sus a casetei întrebării; „Jos” - un text de eroare este plasat în partea de jos a casetei întrebării. Opțiunea „Moștenește” aplică setarea de la nivel de chestionar („Sus” implicit).",
      // "Adds space or margin between the question content and the left border of the question box."
      indent: "Adaugă spațiu sau margine între conținutul întrebării și marginea stângă a casetei întrebării.",
      // "Sets the width of the question in proportion to other survey elements in the same line. Accepts CSS values (px, %, in, pt, etc.)."
      width: "Setează lățimea întrebării în proporție cu alte elemente ale chestionarului de pe același rând. Acceptă valori CSS (px, %, in, pt etc.).",
      // "Choose from: \"On lost focus\" - the value is updated when the input field loses focus; \"While typing\" - the value is updated in real-time, as users are typing. The \"Inherit\" option applies the survey-level setting (\"On lost focus\" by default)."
      textUpdateMode: "Alegeți dintre: „La pierderea focalizării” - valoarea este actualizată când câmpul de intrare pierde focalizarea; „În timp ce se tastează” - valoarea este actualizată în timp real, pe măsură ce utilizatorii tastează. Opțiunea „Moștenește” aplică setarea de la nivel de chestionar („La pierderea focalizării” implicit).",
      // "You can use any web service as a data source for multiple-choice questions. To populate choice values, enter the URL of the service providing the data."
      url: "Puteți utiliza orice serviciu web ca sursă de date pentru întrebările cu multiple opțiuni de alegere. Pentru a popula valorile opțiunilor, introduceți URL-ul serviciului care furnizează datele.",
      // "A comparison operation used to filter the drop-down list."
      searchMode: "O operație de comparație utilizată pentru a filtra lista derulantă.",
      // "Long texts in choice options will automatically generate line breaks to fit within the drop-down menu. Unselect if you want the texts to clip."
      textWrapEnabled: "Textele lungi din opțiunile de alegere vor genera automat întreruperi de linie pentru a se încadra în meniul derulant. Deselectați dacă doriți ca textele să fie tăiate.",
      // [Auto-translated] "Specifies how many columns this question spans within the grid layout."
      effectiveColSpan: "Specifică câte coloane se întinde această întrebare în aspectul grilei.",
      // [Auto-translated] "Specifies how the question appears when it is read-only. \"Read-Only\" displays the question with its usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the parent panel, page, or survey (\"Read-Only\" by default)."
      readOnlyMode: "Specifică cum apare întrebarea când este doar citire. \"Doar citire\" afișează întrebarea cu controalele sale obișnuite de intrare, dar dezactivat pentru editare. \"Vizualizare\" afișează răspunsurile ca text sau alte elemente neinteractive. \"Inherit\" folosește modul setat pentru panoul părinte, pagina sau sondajul (\"Doar citire\" implicit).",
      // [Auto-translated] "Displays hints for available keyboard actions below this question. The \"Inherit\" option applies the survey-level setting."
      showKeyboardHints: "Afișează indicii pentru acțiunile tastaturii disponibile sub această întrebare. Opțiunea \"Inherit\" aplică setarea la nivel de sondaj."
    },
    surveyvalidator: {
      // "Use the magic wand icon to define when the question's value is considered valid."
      expression: "Utilizați pictograma baghetă magică pentru a defini când valoarea întrebării este considerată validă.",
      // [Auto-translated] "Errors block progress until resolved. Warnings highlight issues but allow to continue. Informational notes offer additional context or neutral guidance. When using warnings or informational notes, we recommend enabling immediate validation: \"Survey\" → \"Validation\" → \"Run validation\" → \"After an answer has changed\"."
      notificationType: "Erorile blochează progresul până la rezolvare. Avertismentele evidențiază problemele, dar permit continuarea. Notele informative oferă context suplimentar sau îndrumări neutre. Când utilizați avertismente sau note informative, vă recomandăm să activați validarea imediată: \"Sondaj\" → \"Validare\" → \"Validare rulare\" → \"După ce un răspuns s-a schimbat\"."
    },
    signaturepad: {
      // "Sets the width of the displayed signature area and the resulting image."
      signatureWidth: "Setează lățimea zonei de semnătură afișate și a imaginii rezultate.",
      // "Sets the height of the displayed signature area and the resulting image."
      signatureHeight: "Setează înălțimea zonei de semnătură afișate și a imaginii rezultate.",
      // "Select if you want the signature area to fill all available space within the question box while maintaining the default 3:2 aspect ratio. When custom width and height values are set, the setting will keep the aspect ratio of these dimensions."
      signatureAutoScaleEnabled: "Selectați dacă doriți ca zona de semnătură să umple tot spațiul disponibil din caseta întrebării menținând aspectul implicit 3:2. Când sunt setate valori de lățime și înălțime personalizate, setarea va menține aspectul acestor dimensiuni."
    },
    file: {
      // "Specifies the display height of uploaded images in the preview and the actual height of images taken with the camera. In single file upload mode, the display height is limited by the preview area; in multiple file upload mode, it is limited by the thumbnail area."
      imageHeight: "Specifică înălțimea de afișare a imaginilor încărcate în previzualizare și înălțimea reală a imaginilor realizate cu aparatul foto. În modul de încărcare a unui singur fișier, înălțimea afișajului este limitată de zona de previzualizare; În modul de încărcare a mai multor fișiere, este limitat de zona de miniaturi.",
      // "Specifies the display width of uploaded images in the preview and the actual width of images taken with the camera. In single file upload mode, the display width is limited by the preview area; in multiple file upload mode, it is limited by the thumbnail area."
      imageWidth: "Specifică lățimea de afișare a imaginilor încărcate în previzualizare și lățimea reală a imaginilor realizate cu camera. În modul de încărcare a unui singur fișier, lățimea afișării este limitată de zona de previzualizare; În modul de încărcare a mai multor fișiere, este limitat de zona de miniaturi.",
      // [Auto-translated] "Displays thumbnail previews for uploaded files when possible. Unselect if you want to show file icons instead."
      allowImagesPreview: "Afișează previzualizări în miniatură pentru fișierele încărcate atunci când este posibil. Deselectați dacă doriți să afișați pictogramele fișierelor.",
      // [Auto-translated] "Triggers a prompt asking to confirm the file deletion."
      confirmDelete: "Declanșează un prompt care cere confirmarea ștergerii fișierului."
    },
    image: {
      // "The \"Auto\" option automatically determines the suitable mode for display - Image, Video, or YouTube - based on the source URL provided."
      contentMode: "Opțiunea „Auto” determină automat modul potrivit pentru afișare - Imagine, Video sau YouTube - pe baza URL-ului sursă furnizat."
    },
    imagepicker: {
      // "Overrides the minimum and maximum height values."
      imageHeight: "Înlocuiește valorile minime și maxime de înălțime.",
      // "Overrides the minimum and maximum width values."
      imageWidth: "Înlocuiește valorile minime și maxime de lățime.",
      // "\"Value\" serves as an item ID used in conditional rules; \"Text\" is displayed to respondents."
      choices: "\"Valoare\" servește ca un ID al elementului utilizat în regulile condiționale; „Text” este afișat respondenților.",
      // "Choose between \"Image\" and \"Video\" to set the content mode of the media selector. If \"Image\" is selected, ensure that all options provided are image files in the following formats: JPEG, GIF, PNG, APNG, SVG, BMP, ICO. Similarly, if \"Video\" is selected, ensure that all options are direct links to video files in the following formats: MP4, MOV, WMV, FLV, AVI, MKV. Please note that YouTube links are not supported for video options."
      contentMode: "Alegeți între „Imagine” și „Video” pentru a seta modul de conținut al selectorului media. Dacă este selectată „Imagine”, asigurați-vă că toate opțiunile furnizate sunt fișiere de imagine în următoarele formate: JPEG, GIF, PNG, APNG, SVG, BMP, ICO. În mod similar, dacă este selectat „Video”, asigurați-vă că toate opțiunile sunt linkuri directe către fișiere video în următoarele formate: MP4, MOV, WMV, FLV, AVI, MKV. Vă rugăm să rețineți că linkurile YouTube nu sunt acceptate pentru opțiunile video."
    },
    comment: {
      // "Sets the number of displayed lines in the input field. If the input takes up more lines, the scroll bar will appear."
      rows: "Setează numărul de linii afișate în câmpul de intrare. Dacă intrarea ocupă mai multe linii, va apărea bara de derulare."
    },
    // survey templates
    survey: {
      // "Select if you want to prevent respondents from filling out your survey."
      readOnly: "Selectați dacă doriți să împiedicați respondenții să completeze chestionarul.",
      // [Auto-translated] "Specifies how read-only questions appear, including on the preview page. \"Read-Only\" (default) displays questions with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements."
      readOnlyMode: "Specifică modul în care apar întrebările doar pentru citire, inclusiv pe pagina de previzualizare. \"Doar citire\" (implicit) afișează întrebările cu comenzile lor obișnuite de intrare, dar dezactivate pentru editare. \"Vizualizare\" afișează răspunsurile ca text sau alte elemente neinteractive.",
      // "Sets the location of the progress bar. The \"Auto\" value displays the progress bar above or below the survey header."
      progressBarLocation: "Setează locația barei de progres. Valoarea \"Auto\" afișează bara de progres deasupra sau dedesubtul antetului sondajului."
    },
    filter: {
      // [Auto-translated] "Select a Multi-Select Matrix or Dynamic Matrix to filter its rows, or a Dynamic Panel to filter its entries."
      targetQuestion: "Selectați o matrice multi-selectare sau o matrice dinamică pentru a filtra rândurile sale, sau un panou dinamic pentru a filtra intrările acesteia.",
      // [Auto-translated] "When you select a question under **Question to filter**, Survey Creator adds its visible matrix columns or panel questions as filter fields. Remove fields to exclude them from filtering and search. You can also add fields based on hidden columns or questions."
      fields: "Când selectezi o întrebare sub **Întrebare de filtrat**, Survey Creator adaugă coloanele sale matriciale vizibile sau întrebările din panou ca câmpuri de filtrare. Elimină câmpurile pentru a le exclude din filtrare și căutare. De asemenea, puteți adăuga câmpuri bazate pe coloane sau întrebări ascunse.",
      // [Auto-translated] "The preset applied when the survey starts."
      defaultPreset: "Presetul aplicat la începutul sondajului.",
      // [Auto-translated] "The search bar looks for matches in the selected fields. Leave empty to search in all available fields."
      searchFields: "Bara de căutare caută potriviri în câmpurile selectate. Lasă gol pentru a căuta în toate câmpurile disponibile."
    },
    filterpreset: {
      // [Auto-translated] "Use field names in curly brackets, for example: {price} < 20 and {category} anyof ['Beverages']."
      expression: "Folosiți numele câmpurilor între paranteze, de exemplu: {price} < 20 și {category} anyof ['Drinks']."
    },
    filterfield: {
      // [Auto-translated] "Select the operators users can apply when filtering by this field. Leave empty to offer all operators supported by the field type."
      operators: "Selectați operatorii pe care utilizatorii îi pot aplica atunci când filtrați după acest câmp. Lasă gol pentru a oferi toți operatorii suportați de tipul câmpului."
    },
    matrixdropdowncolumn: {
      // "A column ID that is not visible to respondents."
      name: "Un ID al coloanei care nu este vizibil pentru respondenți.",
      // "When enabled for a column, a respondent is required to provide a unique response for each question within this column."
      isUnique: "Când este activată pentru o coloană, un respondent este obligat să furnizeze un răspuns unic pentru fiecare întrebare din această coloană.",
      // "Sets the number of displayed lines in the input field. If the input takes up more lines, the scroll bar will appear."
      rows: "Setează numărul de linii afișate în câmpul de intrare. Dacă intrarea ocupă mai multe linii, va apărea bara de derulare.",
      // "Use the magic wand icon to set a conditional rule that determines column visibility."
      visibleIf: "Utilizați pictograma bagheta magică pentru a seta o regulă condițională care determină vizibilitatea coloanei.",
      // "Use the magic wand icon to set a conditional rule that disables the read-only mode for the column."
      enableIf: "Utilizați pictograma bagheta magică pentru a seta o regulă condițională care dezactivează modul doar citire pentru coloană.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "Utilizați pictograma bagheta magică pentru a seta o regulă condițională care împiedică trimiterea chestionarului dacă cel puțin o întrebare inclusă nu are un răspuns.",
      // "When selected, creates an individual column for each choice option."
      showInMultipleColumns: "Când este selectat, creează o coloană individuală pentru fiecare opțiune de alegere.",
      // "Arranges choice options in a multi-column layout. When set to 0, the options are displayed in a single line. When set to -1, the actual value is inherited from the \"Nested column count\" property of the parent matrix."
      colCount: "Aranjează opțiunile de alegere într-un aspect cu mai multe coloane. Când este setat la 0, opțiunile sunt afișate într-o singură linie. Când este setată la -1, valoarea reală este moștenită de la proprietatea \"Număr de coloane imbricate\" a matricei părinte.",
      // [Auto-translated] "Specifies how cells in this column appear when they are read-only. \"Read-Only\" displays the cells with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the matrix or survey (\"Read-Only\" by default)."
      readOnlyMode: "Specifică cum apar celulele din această coloană când sunt doar citire. \"Doar citire\" afișează celulele cu controalele lor obișnuite de intrare, dar dezactivate pentru editare. \"Vizualizare\" afișează răspunsurile ca text sau alte elemente neinteractive. \"Inherit\" folosește modul setat pentru matrice sau sondaj (\"Read-Only\" implicit)."
    },
    slider: {
      // "The lowest number that users can select."
      min: "Cel mai mic număr pe care îl pot selecta utilizatorii.",
      // "The highest number that users can select."
      max: "Cel mai mare număr pe care îl pot selecta utilizatorii.",
      // "The interval between selectable scale values. For example, a step of 5 will allow users to select 0, 5, 10, etc."
      step: "Intervalul dintre valorile scalei selectabile. De exemplu, un pas de 5 va permite utilizatorilor să selecteze 0, 5, 10 etc.",
      // "The minimum distance between the slider thumbs a user can set."
      minRangeLength: "Distanța minimă dintre degetele glisante pe care le poate seta un utilizator.",
      // "The maximum distance between the slider thumbs a user can set."
      maxRangeLength: "Distanța maximă dintre degetele glisante pe care le poate seta un utilizator.",
      // "Specifies how many scale labels to generate. A value of -1 means the number is calculated automatically based on the Min value and Max value."
      labelCount: "Specifică câte etichete de scară să genereze. O valoare de -1 înseamnă că numărul este calculat automat pe baza valorii minime și a valorii maxime.",
      // "Use `{0}` as a placeholder for the actual value."
      labelFormat: "Utilizați \"{0}\" ca substituent pentru valoarea reală.",
      // "Allows you to define custom labels at specific values and optionally assign corresponding text to them (e.g., 0 = \"Poor\", 100 = \"Excellent\")."
      customLabels: "Vă permite să definiți etichete personalizate la anumite valori și, opțional, să le atribuiți textul corespunzător (de exemplu, 0 = \"Slab\", 100 = \"Excelent\").",
      // "Use `{0}` as a placeholder for the actual value."
      tooltipFormat: "Utilizați \"{0}\" ca substituent pentru valoarea reală.",
      // "Allows users to move one thumb past the other."
      allowSwap: "Permite utilizatorilor să treacă cu degetul mare pe lângă celălalt.",
      // [Auto-translated] "Displays a button that clears the selected slider value and sets it to undefined."
      allowClear: "Afișează un buton care șterge valoarea glisorului selectată și o setează la nedefinită.",
      // "Defines the slider's minimum value dynamically using an expression. Supports basic calculations (e.g, `{q1_id} + {q2_id}`), Boolean logic (e.g., `{age} > 60`), and functions like `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, and more."
      minValueExpression: "Definește valoarea minimă a glisorului în mod dinamic folosind o expresie. Suportă calcule de bază (de exemplu, '{q1_id} + {q2_id}'), logică booleană (de exemplu, '{age} > 60') și funcții precum 'iif()', 'today()', 'age()', 'min()', 'max()', 'avg()' și multe altele.",
      // "Defines the slider's maximum value dynamically using an expression. Supports basic calculations (e.g, `{q1_id} + {q2_id}`), Boolean logic (e.g., `{age} > 60`), and functions like `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, and more."
      maxValueExpression: "Definește valoarea maximă a glisorului în mod dinamic folosind o expresie. Suportă calcule de bază (de exemplu, '{q1_id} + {q2_id}'), logică booleană (de exemplu, '{age} > 60') și funcții precum 'iif()', 'today()', 'age()', 'min()', 'max()', 'avg()' și multe altele."
    },
    // [Auto-translated] "Makes this choice exclusive. When selected by a user, it will automatically deselect all other options in the question."
    isExclusive: "Face ca această alegere să fie exclusivă. Când este selectat de un utilizator, acesta va deselecta automat toate celelalte opțiuni din întrebare.",
    matrixcolumn: {
      // [Auto-translated] "Makes checkboxes in this column exclusive. When selected by a user, they will automatically deselect all other checkboxes in the same row."
      isExclusive: "Face casetele de selectare din această coloană exclusive. Când este selectat de un utilizator, acesta va deselecta automat toate celelalte casete de selectare din același rând."
    },
    // [Auto-translated] "Select if uppercase and lowercase letters in the regular expression must be treated as equivalent."
    caseInsensitive: "Selectați dacă literele mari și mici din expresia regulată trebuie tratate ca echivalente.",
    // "Choose from: \"Static\" - sets a fixed width; \"Responsive\" - makes the survey occupy the full width of the screen; \"Auto\" - applies either of the two depending on the question types used."
    widthMode: "Alegeți dintre: „Static” - setează o lățime fixă; „Responsive” - face ca chestionarul să ocupe întreaga lățime a ecranului; „Auto” - aplică una dintre cele două în funcție de tipurile de întrebări utilizate.",
    // "Assign a unique cookie value for your survey. The cookie will be set in a respondent's browser upon survey completion to prevent repetitive survey submissions."
    cookieName: "Atribuiți o valoare unică cookie-ului pentru chestionarul dvs. Cookie-ul va fi setat în browserul unui respondent la finalizarea chestionarului pentru a preveni trimiterea repetată a chestionarului.",
    // "Paste an image link (no size limits) or click the folder icon to browse a file from your computer (up to 64KB)."
    logo: "Introduceți un link către o imagine (fără limită de dimensiune) sau faceți clic pe pictograma folder pentru a naviga un fișier de pe computerul dvs. (până la 64KB).",
    // "Sets a logo width in CSS units (px, %, in, pt, etc.)."
    logoWidth: "Setează o lățime a logo-ului în unități CSS (px, %, in, pt etc.).",
    // "Sets a logo height in CSS units (px, %, in, pt, etc.)."
    logoHeight: "Setează o înălțime a logo-ului în unități CSS (px, %, in, pt etc.).",
    // "Choose from: \"None\" - image maintains its original size; \"Contain\" - image is resized to fit while maintaining its aspect ratio; \"Cover\" - image fills the entire box while maintaining its aspect ratio; \"Fill\" - image is stretched to fill the box without maintaining its aspect ratio."
    logoFit: "Alegeți dintre: „Niciunul” - imaginea își menține dimensiunea originală; „Conține” - imaginea este redimensionată pentru a se potrivi păstrând aspectul său; „Acoperă” - imaginea umple întreaga casetă păstrând aspectul său; „Umple” - imaginea este întinsă pentru a umple caseta fără a păstra aspectul său.",
    // [Auto-translated] "Select if you want the survey to auto-advance to the next page once a respondent has answered all questions on the current page. This feature won't apply if the last question on the page is open-ended or allows multiple answers."
    autoAdvanceEnabled: "Selectați dacă doriți ca chestionarul să avanseze automat la pagina următoare după ce un respondent a răspuns la toate întrebările de pe pagina curentă. Această funcție nu se va aplica dacă ultima întrebare de pe pagină este deschisă sau permite răspunsuri multiple.",
    // "Select if you want the survey to complete automatically after a respondent answers all questions."
    autoAdvanceAllowComplete: "Selectați dacă doriți ca chestionarul să se completeze automat după ce un respondent răspunde la toate întrebările.",
    // "Sets the visibility of navigation buttons on a page."
    showNavigationButtons: "Setează vizibilitatea și locația butoanelor de navigare pe o pagină.",
    // [Auto-translated] "Sets the location of navigation buttons on a page."
    navigationButtonsLocation: "Setează locația butoanelor de navigare dintr-o pagină.",
    // "Enable the preview page with all or answered questions only."
    showPreviewBeforeComplete: "Activează pagina de previzualizare cu toate sau doar întrebările la care s-a răspuns.",
    // [Auto-translated] "Adds the preview page as the last step to the table of contents and to the progress bar of the \"Completed pages\" type."
    showPreviewInNavigation: "Adaugă pagina de previzualizare ca ultim pas în cuprins și în bara de progres a tipului \"Pagini finalizate\".",
    // "Applies to all questions within the survey. This setting can be overridden by title alignment rules at lower levels: panel, page, or question. A lower-level setting will override those on a higher level."
    questionTitleLocation: "Se aplică tuturor întrebărilor din chestionar. Această setare poate fi înlocuită de regulile de aliniere a titlului la niveluri inferioare: panou, pagină sau întrebare. O setare de nivel inferior va înlocui setările de nivel superior.",
    // "A symbol or a sequence of symbols indicating that an answer is required."
    requiredMark: "Un simbol sau o secvență de simboluri care indică faptul că este necesar un răspuns.",
    // "Enter a number or letter with which you want to start numbering."
    questionStartIndex: "Introduceți un număr sau o literă cu care doriți să începeți numerotarea.",
    // "Sets the location of an error message in relation to the question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box."
    questionErrorLocation: "Setează locația unui mesaj de eroare în raport cu întrebarea cu intrare invalidă. Alegeți dintre: „Sus” - un text de eroare este plasat în partea de sus a casetei întrebării; „Jos” - un text de eroare este plasat în partea de jos a casetei întrebării.",
    // "Select if you want the first input field on each page ready for text entry."
    autoFocusFirstQuestion: "Selectați dacă doriți ca primul câmp de intrare de pe fiecare pagină să fie pregătit pentru introducerea textului.",
    // [Auto-translated] "Displays letters (A, B, C, ...) next to choices in Radio Button Group, Checkboxes, and Image Picker questions. Respondents can select choices by pressing the corresponding letter keys. You can override this setting for individual questions."
    choiceShortcutsEnabled: "Afișează literele (A, B, C, ...) lângă opțiunile din Grupul de butoane Radio, Casele de bifat și întrebările cu selectorul de imagini. Respondenții pot selecta opțiuni apăsând tastele corespunzătoare ale literelor. Poți suprascrie această setare pentru întrebările individuale.",
    checkboxbase: {
      // [Auto-translated] "Displays letters (A, B, C, ...) next to choices and lets respondents select them by pressing the corresponding letter keys. The \"Inherit\" option uses the survey-level setting."
      choiceShortcutsEnabled: "Afișează literele (A, B, C, ...) lângă opțiuni și permite respondenților să le selecteze apăsând tastele corespunzătoare. Opțiunea \"Moștenește\" folosește setarea la nivel de sondaj."
    },
    // [Auto-translated] "Displays hints for available keyboard actions below questions. You can override this setting for individual questions."
    showKeyboardHints: "Afișează indicii pentru acțiunile tastaturii disponibile sub întrebări. Poți suprascrie această setare pentru întrebările individuale.",
    // "Keeps the original order of questions or randomizes them. The effect of this setting is only visible in the Preview tab."
    questionOrder: "Păstrează ordinea originală a întrebărilor sau le randomizează. Efectul acestei setări este vizibil doar în fila Previzualizare.",
    // "For text entry questions only."
    maxTextLength: "Doar pentru întrebările de introducere a textului.",
    // "For question comments only."
    maxCommentLength: "Doar pentru comentariile întrebărilor.",
    // [Auto-translated] "Sets the number of displayed lines in text areas for question comments. If the input takes up more lines, the scroll bar appears."
    commentAreaRows: "Setează numărul de linii afișate în zonele de text pentru comentariile la întrebări. Dacă intrarea ocupă mai multe linii, apare bara de derulare.",
    // "Select if you want question comments and Long Text questions to auto-grow in height based on the entered text length."
    autoGrowComment: "Selectați dacă doriți ca comentariile întrebărilor și întrebările de Text lung să se extindă automat în funcție de lungimea textului introdus.",
    // "For question comments and Long Text questions only."
    allowResizeComment: "Doar pentru comentariile întrebărilor și întrebările de Text lung.",
    // "Custom variables serve as intermediate or auxiliary variables used in form calculations. They take respondent inputs as source values. Each custom variable has a unique name and an expression it's based on."
    calculatedValues: "Variabilele personalizate servesc drept variabile intermediare sau auxiliareutilizate în calculele formularului. Acestea iau intrările respondenților ca valori sursă. Fiecare variabilă personalizată are un nume unic și o expresie pe care se bazează.",
    // "Select if you wish the calculated value of the expression to be saved along with survey results."
    includeIntoResult: "Selectați dacă doriți ca valoarea calculată a expresiei să fie salvată împreună cu rezultatele chestionarului.",
    // [Auto-translated] "When selected, the value stays empty until the respondent completes the survey. Leave this setting off if the value needs to update as answers change, or if a condition, trigger, or other expression uses it during the survey."
    calculateOnComplete: "Când este selectată, valoarea rămâne goală până când respondentul completează sondajul. Lasă această setare dezactivată dacă valoarea trebuie actualizată pe măsură ce răspunsurile se schimbă sau dacă o condiție, un declanșator sau o altă expresie o folosește în timpul sondajului.",
    // "A trigger is an event or condition that is based on an expression. Once the expression is evaluated to \"true\", a trigger sets off an action. Such an action can optionally have a target question it affects."
    triggers: "Un declanșator este un eveniment sau o condiție bazată pe o expresie. Odată ce expresia este evaluată ca „adevărată”, declanșatorul declanșează o acțiune. O astfel de acțiune poate avea opțional o întrebare țintă pe care o afectează.",
    // "Choose whether or not to clear values for questions hidden by conditional logic and when to do it."
    clearInvisibleValues: "Alegeți dacă doriți sau nu să ștergeți valorile întrebărilor ascunse prin logica condițională și când să o faceți.",
    // "Choose from: \"On lost focus\" - the value is updated when the input field loses focus; \"While typing\" - the value is updated in real-time, as users are typing."
    textUpdateMode: "Alegeți dintre: „La pierderea focalizării” - valoarea este actualizată când câmpul de intrare pierde focalizarea; „În timp ce se tastează” - valoarea este actualizată în timp real, pe măsură ce utilizatorii tastează.",
    // "The left value serves as a column ID used in conditional rules, the right value is displayed to respondents."
    columns: "Valoarea din stânga servește ca ID al coloanei utilizat în regulile condiționale, valoarea din dreapta este afișată respondenților.",
    // "The left value serves as a row ID used in conditional rules, the right value is displayed to respondents."
    rows: "Valoarea din stânga servește ca ID al rândului utilizat în regulile condiționale, valoarea din dreapta este afișată respondenților.",
    // "Accepts CSS values (px, %, in, pt, etc.)."
    columnMinWidth: "Acceptă valori CSS (px, %, in, pt etc.).",
    // "Accepts CSS values (px, %, in, pt, etc.)."
    rowTitleWidth: "Acceptă valori CSS (px, %, in, pt etc.).",
    // "Visible only if at least one column displays total values set with \"Aggregation method\" or \"Total value expression\"."
    totalText: "Vizibil numai dacă cel puțin o coloană afișează valorile totale setate cu „Metoda de agregare” sau „Expresia valorii totale”.",
    // "Sets the location of an error message in relation to a cell with invalid input. The \"Inherit\" option applies the setting from the \"Error message alignment\" property."
    cellErrorLocation: "Setează locația unui mesaj de eroare în raport cu o celulă cu intrare invalidă. Opțiunea „Moștenește” aplică setarea din proprietatea „Alinierea mesajului de eroare”.",
    // "Sets the location of error messages for questions nested in detail sections. The \"Inherit\" option applies the setting from the \"Error message alignment\" property."
    detailErrorLocation: "Setează locația mesajelor de eroare pentru întrebările imbricate în secțiunile de detaliu. Opțiunea \"Moștenire\" aplică setarea din proprietatea \"Alinierea mesajului de eroare\".",
    // "When the \"Prevent duplicate responses\" property is enabled, a respondent attempting to submit a duplicate entry will receive the following error message."
    keyDuplicationError: "Când proprietatea „Împiedică răspunsurile duplicate” este activată, un respondent care încearcă să trimită o intrare duplicat va primi următorul mesaj de eroare.",
    matrixdropdown: {
      // [Auto-translated] "When the \"Prevent duplicate responses\" property is enabled for a matrix column, a respondent attempting to submit a duplicate entry will receive the following error message."
      keyDuplicationError: "Când proprietatea \"Preveniți răspunsurile duplicate\" este activată pentru o coloană matrice, un respondent care încearcă să trimită o intrare dublată va primi următorul mesaj de eroare."
    },
    // "Allows you to calculate total values based on an expression. The expression can include basic calculations (`{q1_id} + {q2_id}`), Boolean expressions (`{age} > 60`) and functions ('iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc.)."
    totalExpression: "Vă permite să calculați valorile totale pe baza unei expresii. Expresia poate include calcule de bază (`{q1_id} + {q2_id}`), expresii booleene (`{age} > 60`) și funcții (`iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc.).",
    // "Reference a column ID to require a user to provide a unique response for each question within the specified column."
    keyName: "Faceți referire la un ID al coloanei pentru a solicita unui utilizator să furnizeze un răspuns unic pentru fiecare întrebare din coloana specificată.",
    // "Type a subtitle."
    description: "Introduceți un subtitlu.",
    // "Choose a language to begin creating your survey. To add a translation, switch to a new language and translate the original text here or in the Translations tab."
    locale: "Alegeți o limbă pentru a începe să creați chestionarul. Pentru a adăuga o traducere, comutați la o limbă nouă și traduceți textul original aici sau în fila Traduceri.",
    // "Sets the location of a detail section in relation to a row. Choose from: \"None\" - no detail section is added; \"Under the row\" - a detail section is placed under each row of the matrix; \"Under the row, display one detail section only\" - a detail section is displayed under a single row only, the remaining sections are collapsed."
    detailPanelMode: "Setează locația unei secțiuni de detalii în raport cu un rând. Alegeți dintre: „Niciunul” - nu se adaugă nicio extindere; „Sub rând” - o extindere a rândului este plasată sub fiecare rând al matricei; „Sub rând, afișați doar o singură extindere de rând” - o extindere este afișată sub un singur rând, celelalte extinderi de rând fiind colapsate.",
    // "Choose from: \"None\" - image maintains its original size; \"Contain\" - image is resized to fit while maintaining its aspect ratio; \"Cover\" - image fills the entire box while maintaining its aspect ratio; \"Fill\" - image is stretched to fill the box without maintaining its aspect ratio."
    imageFit: "Alegeți dintre: „Niciunul” - imaginea își menține dimensiunea originală; „Conține” - imaginea este redimensionată pentru a se potrivi păstrând aspectul său; „Acoperă” - imaginea umple întreaga casetă păstrând aspectul său; „Umple” - imaginea este întinsă pentru a umple caseta fără a păstra aspectul său.",
    // "The \"Inherit\" option applies a survey-level setting (\"Disabled\" by default)."
    autoGrow: "Opțiunea „Moștenește” aplică setarea de la nivel de chestionar („Dezactivat” implicit).",
    // "The \"Inherit\" option applies a survey-level setting (\"Enabled\" by default)."
    allowResize: "Opțiunea „Moștenește” aplică setarea de la nivel de chestionar („Activat” implicit).",
    // "A time interval in seconds after which the survey auto-advances to the \"Thank You\" page. When set to 0, counts the time spent on the survey."
    timeLimit: "Un interval de timp în secunde după care chestionarul avansează automat la pagina „Mulțumim”.",
    // "A time interval in seconds after which the survey auto-advances to the next page. Hides the \"Previous\" navigation button. When set to 0, counts the time spent on the current page."
    timeLimitPerPage: "Un interval de timp în secunde după care chestionarul avansează automat la pagina următoare. Ascunde butonul de navigare „Anterior”.",
    // [Auto-translated] "Enable this option to trigger validation when a user focuses on an empty input field and then leaves it without making any changes."
    validateVisitedEmptyFields: "Activați această opțiune pentru a declanșa validarea atunci când un utilizator se concentrează pe un câmp de introducere gol și apoi îl lasă fără a efectua modificări.",
    page: {
      // "A page ID that is not visible to respondents."
      name: "Un cod de pagină care nu este vizibil pentru respondenți.",
      // "Type a page subtitle."
      description: "Tastați o subtitrare a paginii.",
      // "A caption displayed on a navigation button in the progress bar or table of contents (TOC). If you leave this field empty, the navigation button will use the page title or page name. To enable the progress bar or TOC, go to \"Survey\" → \"Navigation\"."
      navigationTitle: "O legendă afișată pe un buton de navigare din bara de progres sau din cuprinsul (TOC). Dacă lăsați acest câmp gol, butonul de navigare va folosi titlul paginii sau numele paginii. Pentru a activa bara de progres sau TOC, accesați \"Sondaj\" → \"Navigare\".",
      // "A time interval in seconds after which the survey auto-advances to the next page. Hides the \"Previous\" navigation button. When set to 0, counts the time spent on the current page."
      timeLimit: "Un interval de timp în secunde după care chestionarul avansează automat la pagina următoare. Ascunde butonul de navigare „Anterior”.",
      // "Use the magic wand icon to set a conditional rule that determines page visibility."
      visibleIf: "Utilizați pictograma bagheta magică pentru a seta o regulă condițională care determină vizibilitatea paginii.",
      // "Use the magic wand icon to set a conditional rule that disables the read-only mode for the page."
      enableIf: "Utilizați pictograma bagheta magică pentru a seta o regulă condițională care dezactivează modul doar citire pentru pagină.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "Utilizați pictograma bagheta magică pentru a seta o regulă condițională care împiedică trimiterea chestionarului dacă cel puțin o întrebare inclusă nu are un răspuns.",
      // "Applies to all questions within this page. When set to \"Hidden\", it also hides question descriptions. If you want to override this setting, define title alignment rules for individual questions or panels. The \"Inherit\" option applies the survey-level setting (\"Top\" by default)."
      questionTitleLocation: "Se aplică tuturor întrebărilor din această pagină. Dacă doriți să înlocuiți această setare, definiți reguli de aliniere a titlului pentru întrebările individuale sau panouri. Opțiunea „Moștenește” aplică setarea de la nivel de chestionar („Sus” implicit).",
      // "Sets consistent width for question titles when they are aligned to the left of their question boxes. Accepts CSS values (px, %, in, pt, etc.)."
      questionTitleWidth: "Setează lățimea titlurilor întrebărilor atunci când sunt aliniate la stânga casetelor de întrebări. Acceptă valori CSS (px, %, in, pt etc.).",
      // "Sets the location of an error message in relation to the question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box. The \"Inherit\" option applies the survey-level setting (\"Top\" by default)."
      questionErrorLocation: "Setează locația unui mesaj de eroare în raport cu întrebarea cu intrare invalidă. Alegeți dintre: „Sus” - un text de eroare este plasat în partea de sus a casetei întrebării; „Jos” - un text de eroare este plasat în partea de jos a casetei întrebării. Opțiunea „Moștenește” aplică setarea de la nivel de chestionar.",
      // "Keeps the original order of questions or randomizes them. The \"Inherit\" option applies the survey-level setting (\"Original\" by default). The effect of this setting is only visible in the Preview tab."
      questionOrder: "Păstrează ordinea originală a întrebărilor sau le randomizează. Opțiunea „Moștenește” aplică setarea de la nivel de chestionar („Original” implicit). Efectul acestei setări este vizibil doar în fila Previzualizare.",
      // "Sets the visibility of navigation buttons on the page. The \"Inherit\" option applies the survey-level setting, which defaults to \"Visible\"."
      showNavigationButtons: "Setează vizibilitatea butoanelor de navigare pe pagină. Opțiunea „Moștenește” aplică setarea de la nivel de chestionar, care implicit este „Vizibilă”.",
      // [Auto-translated] "This table lets you configure each grid column on the page. It automatically sets the width percentage for each column based on the maximum number of elements in a row. To customize the grid layout, manually adjust these values and define the title width for all questions in each column."
      gridLayoutColumns: "Acest tabel vă permite să configurați fiecare coloană de grilă din pagină. Setează automat procentul de lățime pentru fiecare coloană pe baza numărului maxim de elemente dintr-un rând. Pentru a particulariza aspectul grilei, ajustați manual aceste valori și definiți lățimea titlului pentru toate întrebările din fiecare coloană.",
      // [Auto-translated] "Specifies how questions on this page appear when they are read-only. \"Read-Only\" displays the questions with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the survey (\"Read-Only\" by default)."
      readOnlyMode: "Specifică modul în care apar întrebările de pe această pagină atunci când sunt doar citire. \"Read-Only\" afișează întrebările cu comenzile lor obișnuite de intrare, dar dezactivate pentru editare. \"View\" afișează răspunsurile ca text sau alte elemente neinteractive. \"Inherit\" folosește modul setat pentru chestionar (\"Read-Only\" implicit)."
    },
    // [Auto-translated] "Sets the location of a timer on a page."
    timerLocation: "Setează locația unui cronometru pe o pagină.",
    // "Choose from: \"Locked\" - users cannot expand or collapse entries; \"Collapse all\" - all entries start in a collapsed state; \"Expand all\" - all entries start in an expanded state; \"First expanded\" - only the first entry is initially expanded. Applies if \"Entry display mode\" is set to \"List\" and the \"Entry title pattern\" property is specified."
    panelsState: "Alegeți dintre: „Blocat” - utilizatorii nu pot extinde sau colapsa panouri; „Colapsați toate” - toate panourile încep într-o stare colapsată; „Extindeți toate” - toate panourile încep într-o stare extinsă; „Primul extins” - doar primul panou este extins inițial. Se aplică dacă „Modul de afișare a panoului” este setat la „Listă” și proprietatea „Șablon titlu panou” este specificată.",
    // "Enter a shared property name within the array of objects that contains the image or video file URLs you want to display in the choice list."
    imageLinkName: "Introduceți un nume de proprietate comun în cadrul array-ului de obiecte care conține URL-urile fișierelor imagine sau video pe care doriți să le afișați în lista de opțiuni.",
    // "The left value serves as an item ID used in conditional rules, the right value is displayed to respondents."
    choices: "Valoarea din stânga servește ca un ID al elementului utilizat în regulile condiționale, valoarea din dreapta este afișată respondenților.",
    // "Type a user-friendly title to display."
    title: "Introduceți un titlu prietenos pentru utilizator care să fie afișat.",
    // "Ensures that users won't complete the survey until files are uploaded."
    waitForUpload: "Asigură că utilizatorii nu vor putea finaliza chestionarul până când fișierele nu sunt încărcate.",
    // "Accepts CSS values (px, %, in, pt, etc.)."
    minWidth: "Acceptă valori CSS (px, %, in, pt etc.).",
    // "Accepts CSS values (px, %, in, pt, etc.)."
    maxWidth: "Acceptă valori CSS (px, %, in, pt etc.).",
    // "Accepts CSS values (px, %, in, pt, etc.)."
    width: "Acceptă valori CSS (px, %, in, pt etc.).",
    // "A join identifier is a custom key that you can assign to several questions to link them together and sync their values. These values will be merged into a single array or object and stored in survey results using the key as the property name."
    valueName: "Un identificator comun este o cheie personalizată pe care o puteți atribui mai multor întrebări pentru a le lega împreună și a sincroniza valorile acestora. Aceste valori vor fi îmbinate într-un singur array sau obiect și stocate în rezultatele chestionarului folosind cheia ca nume de proprietate.",
    // [Auto-translated] "A value displayed in HTML questions and in the dynamic titles and descriptions of survey elements when the question value is empty."
    defaultDisplayValue: "O valoare afișată în întrebările HTML și în titlurile și descrierile dinamice ale elementelor chestionarului atunci când valoarea întrebării este goală.",
    // "In single- and multiple-selection question types, each choice option has an ID and display value. When selected, this setting shows a display value instead of an ID value in HTML questions and dynamic titles and descriptions of survey elements."
    useDisplayValuesInDynamicTexts: "În tipurile de întrebări de selecție unică și multiplă, fiecare opțiune de alegere are un ID și o valoare de afișare. Când este selectată, această setare afișează o valoare de afișare în loc de o valoare ID în întrebările HTML și în titlurile și descrierile dinamice ale elementelor chestionarului.",
    // "Choose whether or not to clear question values hidden by conditional logic and when to do it. The \"Inherit\" option applies the survey-level setting (\"Upon survey completion\" by default)."
    clearIfInvisible: "Alegeți dacă doriți sau nu să ștergeți valorile întrebărilor ascunse prin logica condițională și când să o faceți. Opțiunea „Moștenește” aplică setarea de la nivel de chestionar („La finalizarea chestionarului” implicit).",
    // "Choose from: \"All\" - copies all choice options from the selected question; \"Selected\" - dynamically copies only selected choice options; \"Unselected\" - dynamically copies only unselected choice options. The \"None\" and \"Other\" options are copied by default if enabled in the source question."
    choicesFromQuestionMode: "Alegeți dintre: „Toate” - copiază toate opțiunile de alegere din întrebarea selectată; „Selectate” - copiază dinamic doar opțiunile de alegere selectate; „Neselectate” - copiază dinamic doar opțiunile de alegere neselectate. Opțiunile „Niciuna” și „Altele” sunt copiate implicit dacă sunt activate în întrebarea sursă.",
    // [Auto-translated] "In single- and multiple-selection question types, each choice option has an ID and display value. This setting specifies which matrix column or panel question should provide the IDs."
    choiceValuesFromQuestion: "În tipurile de întrebări cu selecție unică și multiplă, fiecare opțiune de alegere are un ID și o valoare afișată. Această setare specifică ce coloană de matrice sau întrebare de panou ar trebui să furnizeze ID-urile.",
    // [Auto-translated] "In single- and multiple-selection question types, each choice option has an ID and display value. This setting specifies which matrix column or panel question should provide the display texts."
    choiceTextsFromQuestion: "În tipurile de întrebări cu selecție unică și multiplă, fiecare opțiune de alegere are un ID și o valoare afișată. Această setare specifică ce coloană de matrice sau întrebare de panou ar trebui să furnizeze textele afișate.",
    // [Auto-translated] "Select to let respondents add their own choices if the desired option isn't available in the dropdown. Custom choices will only be stored temporarily for the duration of the current browser session."
    allowCustomChoices: "Selectați pentru a permite respondenților să-și adauge propriile opțiuni dacă opțiunea dorită nu este disponibilă în meniul drop-down. Opțiunile personalizate vor fi stocate doar temporar pe durata sesiunii curente a browserului.",
    // "When selected, users can include additional input in a separate comment box."
    showOtherItem: "Când este selectat, utilizatorii pot include intrare suplimentară într-o casetă de comentarii separată.",
    // "Displays each special choice option (\"None\", \"Other\", \"Select All\") on a new line, even when using a multiple-column layout."
    separateSpecialChoices: "Afișează fiecare opțiune de alegere specială („Niciuna”, „Altele”, „Selectează toate”) pe un rând nou, chiar și atunci când utilizați un layout pe mai multe coloane.",
    // "Specify the location within the service dataset where the target array of objects is located. Leave empty if the URL already points to the array."
    path: "Specificați locația din cadrul setului de date al serviciului unde se află array-ul de obiecte țintă. Lăsați gol dacă URL-ul indică deja către array.",
    choicesbyurl: {
      // "Enter a uniform property name within the array of objects whose value will be stored as a response in survey results."
      valueName: "Introduceți un nume de proprietate uniform în cadrul array-ului de obiecte a cărui valoare va fi stocată ca răspuns în rezultatele chestionarului."
    },
    // "Enter a uniform property name within the array of objects that contains the values you want to display in the choice list."
    titleName: "Introduceți un nume de proprietate uniform în cadrul array-ului de obiecte care conține valorile pe care doriți să le afișați în lista de opțiuni.",
    // "Select to allow the service to return an empty response or array."
    allowEmptyResponse: "Selectați pentru a permite serviciului să returneze un răspuns sau un array gol.",
    // "Use the magic wand icon to set a conditional rule that determines the visibility of all choice options."
    choicesVisibleIf: "Utilizați pictograma bagheta magică pentru a seta o regulă condițională care determină vizibilitatea tuturor opțiunilor de alegere.",
    // "The left value serves as an item ID used in conditional rules, the right value is displayed to respondents."
    rateValues: "Valoarea din stânga servește ca un ID al elementului utilizat în regulile condiționale, valoarea din dreapta este afișată respondenților.",
    rating: {
      // "\"Auto\" selects between the \"Buttons\" and \"Dropdown\" modes based on the available width. When the width is insufficient to display buttons, the question displays a dropdown."
      displayMode: "\"Auto\" selectează între modurile „Butoane” și „Dropdown” pe baza lățimii disponibile. Când lățimea este insuficientă pentru a afișa butoanele, întrebarea afișează un meniu derulant."
    },
    // "Allows you to connect questions that produce results in different formats. When such questions are linked together using a join identifier, this shared property stores selected question values."
    valuePropertyName: "Vă permite să conectați întrebările care produc rezultate în diferite formate. Când astfel de întrebări sunt legate împreună folosind un identificator comun, această proprietate partajată stochează valorile întrebărilor selectate.",
    // "Select if you want to update the drop-down menu contents to match the search query that a user is typing in the input field."
    searchEnabled: "Selectați dacă doriți să actualizați conținutul meniului derulant pentru a se potrivi cu interogarea de căutare pe care un utilizator o tastează în câmpul de intrare.",
    // "A value to save in survey results when respondents give a positive answer."
    valueTrue: "O valoare de salvat în rezultatele chestionarului atunci când respondenții oferă un răspuns pozitiv.",
    // "A value to save in survey results when respondents give a negative answer."
    valueFalse: "O valoare de salvat în rezultatele chestionarului atunci când respondenții oferă un răspuns negativ.",
    // "It's not recommended that you disable this option as it overrides the Preview image and makes it hard for a user to understand whether the files have been uploaded."
    showPreview: "Nu este recomandat să dezactivați această opțiune, deoarece suprascrie Previzualizarea imaginii și face dificilă pentru utilizator înțelegerea dacă fișierele au fost încărcate.",
    // [Auto-translated] "Adds a dropdown to each ranked choice to set its position without dragging."
    rankDropdownEnabled: "Adaugă un meniu derulant fiecărei opțiuni clasate pentru a-i seta poziția fără a trage.",
    // "Enable to rank only selected choices. Users will drag selected items from the choice list to order them within the ranking area."
    selectToRankEnabled: "Activați pentru a clasifica doar opțiunile selectate. Utilizatorii vor trage elementele selectate din lista de opțiuni pentru a le ordona în zona de clasificare.",
    // "Enter a list of choices that will be suggested to the respondent during input."
    dataList: "Introduceți o listă de opțiuni care vor fi sugerate respondentului în timpul introducerii.",
    // "The setting only resizes the input fields and doesn't affect the width of the question box."
    inputSize: "Setarea redimensionează doar câmpurile de intrare și nu afectează lățimea casetei întrebării.",
    // [Auto-translated] "Sets consistent width for all item labels. Accepts CSS values (px, %, in, pt, etc.)."
    itemTitleWidth: "Setează lățimea consecventă pentru toate etichetele articolelor. Acceptă valori CSS (px, %, in, pt etc.).",
    // "Select how to align input value within the field. The default setting \"Auto\" aligns the input value to the right if currency or numeric masking is applied and to the left if not."
    inputTextAlignment: "Selectați modul de aliniere a valorii de intrare în câmp. Setarea implicită \"Auto\" aliniază valoarea de intrare la dreapta dacă se aplică mascare monedară sau numerică și la stânga dacă nu.",
    // "Serves as a substitute when the image cannot be displayed on a user's device and for accessibility purposes."
    altText: "Servește ca un substitut atunci când imaginea nu poate fi afișată pe dispozitivul utilizatorului și pentru scopuri de accesibilitate.",
    // "Defines the color of the selected emoji when the Rating icon type is set to \"Smileys\". Choose between: \"Default\" - the selected emoji appears in default survey color; \"Scale\" - the selected emoji inherits color from the rating scale."
    rateColorMode: "Definește culoarea emoji-ului selectat când tipul pictogramei de evaluare este setat la „Smileys”. Alegeți dintre: „Implicit” - emoji-ul selectat apare în culoarea implicită a chestionarului; „Scală” - emoji-ul selectat moștenește culoarea de la scala de evaluare.",
    expression: {
      // "An expression ID that is not visible to respondents."
      name: "Un ID al expresiei care nu este vizibil pentru respondenți.",
      // "Type an expression subtitle."
      description: "Introduceți un subtitlu pentru expresie.",
      // "An expression can include basic calculations (`{q1_id} + {q2_id}`), conditions (`{age} > 60`), and functions ('iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc.)."
      expression: "O expresie poate include calcule de bază (`{q1_id} + {q2_id}`), condiții (`{age} > 60`) și funcții ('iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc.)."
    },
    // "Select to store the \"Other\" option value as a separate property in survey results."
    storeOthersAsComment: "Selectați pentru a stoca valoarea opțiunii „Altele” ca o proprietate separată în rezultatele chestionarului.",
    // "Use {0} as a placeholder for the actual value."
    format: "Utilizați {0} ca substituent pentru valoarea actuală.",
    // [Auto-translated] "Select \"Custom\" to add your own file extensions on top of the predefined categories."
    acceptedCategories: "Selectează \"Custom\" pentru a-ți adăuga propriile extensii de fișier peste categoriile predefinite.",
    // [Auto-translated] "Enter file extensions separated by commas (e.g., .csv, .xml)."
    acceptedTypes: "Introduceți extensiile de fișiere separate prin virgule (de exemplu, .csv, .xml).",
    // "Arranges choice options in a multi-column layout. When set to 0, the options are displayed in a single line. Applies only to columns with \"Cell input type\" set to Radio Button Group or Checkboxes."
    columnColCount: "Se aplică doar dacă „Tip de intrare a celulei” este setat la Grup de butoane radio sau Casete de selectare.",
    // "Select the data type that the user's browser can retrieve. This data is sourced either from past values entered by the user or from pre-configured values if any have been saved by the user for autocompletion."
    autocomplete: "Selectați tipul de date pe care browserul utilizatorului îl poate recupera. Aceste date sunt sursă fie din valorile introduse anterior de utilizator, fie din valorile preconfigurate dacă există valori salvate de utilizator pentru completare automată.",
    // "Applies when \"File source type\" is \"Local file\" or when camera is unavailable"
    filePlaceholder: "Se aplică atunci când „Tip sursă fișier” este „Fișier local” sau când camera nu este disponibilă",
    // "Applies when \"File source type\" is \"Camera\"."
    photoPlaceholder: "Se aplică atunci când „Tip sursă fișier” este „Cameră”.",
    // "Applies when \"File source type\" is \"Local file or camera\"."
    fileOrPhotoPlaceholder: "Se aplică atunci când „Tip sursă fișier” este „Fișier local sau cameră”.",
    // "Arranges choice options in a multi-column layout. When set to 0, the options are displayed in a single line."
    colCount: "Aranjează opțiunile de alegere într-un layout pe mai multe coloane. Când este setat la 0, opțiunile sunt afișate pe un singur rând.",
    multipletext: {
      // [Auto-translated] "Arranges text boxes in a multi-column layout."
      colCount: "Aranjează casetele text într-un aspect cu mai multe coloane."
    },
    masksettings: {
      // "Select if you want to store the question value with an applied mask in survey results."
      saveMaskedValue: "Selectați dacă doriți să stocați valoarea întrebării cu o mască aplicată în rezultatele chestionarului."
    },
    regionalformat: {
      // [Auto-translated] "A region whose formats apply to date-time, numeric, and currency input masks. If not specified, the survey language is used."
      locale: "O regiune ale cărei formate se aplică măștilor de intrare de date-oră, numerice și valutare. Dacă nu este specificat, se folosește limbajul sondajului.",
      // [Auto-translated] "Overrides the region's date format used in input masks. The pattern can contain separator characters and the following placeholders:<br>`m` - Month number.<br>`mm` - Month number, with a leading zero for single-digit values.<br>`d` - Day of the month.<br>`dd` - Day of the month, with a leading zero for single-digit values.<br>`yy` - The last two digits of the year.<br>`yyyy` - Four-digit year."
      datePattern: "Suprascrie formatul de dată al regiunii folosit în măștile de intrare. Modelul poate conține caractere separatoare și următoarele elemente de înlocuire: <br>'m' - Numărul lunii.<br> 'mm' - Numărul lunii, cu zero la început pentru valorile cu o singură cifră. <br>'d' - Ziua lunii. <br>'dd' - Ziua lunii, cu un zero la început pentru valorile cu o singură cifră. <br>'yy' - Ultimele două cifre ale anului. <br>'yyy' - Anul cu patru cifre.",
      // [Auto-translated] "Overrides the region's time format used in input masks. The pattern can contain separator characters and the following placeholders:<br>`H` - Hours in 24-hour format.<br>`HH` - Hours in 24-hour format, with a leading zero for single-digit values.<br>`h` - Hours in 12-hour format.<br>`hh` - Hours in 12-hour format, with a leading zero for single-digit values.<br>`MM` - Minutes.<br>`ss` - Seconds.<br>`TT` - 12-hour clock period in uppercase (AM/PM).<br>`tt` - 12-hour clock period in lowercase (am/pm)."
      timePattern: "Suprascrie formatul de timp al regiunii folosit în măștile de intrare. Modelul poate conține caractere separatoare și următoarele elemente provizorii: <br>'H' - Ore în format de 24 de ore.<br> 'HH' - Ore în format de 24 de ore, cu un zero la început pentru valorile de o singură cifră. <br>'h' - Ore în format de 12 ore. <br>'hh' - Ore în format de 12 ore, cu un zero la început pentru valorile de o singură cifră. <br>'MM' - Minute. <br>'ss' - Secunde. <br>'TT' - Perioadă de ceas de 12 ore cu majuscule (AM/PM). <br>'TT' - Perioadă de ceas de 12 ore cu litere mici (AM/PM).",
      // [Auto-translated] "Overrides the symbol the region uses to separate the fractional part from the integer part of a displayed number in input masks."
      decimalSeparator: "Suprascrie simbolul folosit de regiune pentru a separa partea fracționară de partea întreagă a unui număr afișat în măștile de intrare.",
      // [Auto-translated] "Overrides the symbol the region uses to separate the digits of a large number into groups of three in input masks."
      thousandsSeparator: "Suprascrie simbolul pe care regiunea îl folosește pentru a separa cifrele unui număr mare în grupuri de trei în măștile de intrare.",
      // [Auto-translated] "Overrides the region's currency symbol or code used in input masks."
      currencySymbol: "Suprascrie simbolul sau codul valutar al regiunii folosit în măștile de intrare.",
      // [Auto-translated] "Overrides the region's currency pattern used in input masks. The pattern can contain the following placeholders:<br>`@` - Currency symbol or code.<br>`#` - Number.<br>`-` - Position of the minus sign in negative values (if omitted, the minus sign is placed at the beginning)."
      currencyPattern: "Suprascrie modelul valutar al regiunii folosit în măștile de intrare. Modelul poate conține următoarele poziții provizorii: <br>'@' - Simbol sau cod valutar.<br> '#' - Număr. <br>'-' - Poziția semnului minus în valori negative (dacă este omis, semnul minus este plasat la început)."
    },
    patternmask: {
      // "The pattern can contain string literals and the following placeholders: `9` - for a digit; `a` - for an upper- or lower-case letter; `#` - for a digit or an upper- or lower-case letter. Use backslash `\\` to escape a character."
      pattern: "Modelul poate conține litere de șir și următorii substituenți: `9` - pentru o cifră; `a` - pentru o literă mare sau mică; `#` - pentru o cifră sau o literă mare sau mică. Utilizați backslash `\\` pentru a scăpa un caracter."
    },
    datetimemask: {
      // "The pattern can contain separator characters and the following placeholders:<br>`m` - Month number.<br>`mm` - Month number, with leading zero for single-digit values.<br>`d` - Day of the month.<br>`dd` - Day of the month, with leading zero for single-digit values.<br>`yy` - The last two digits of the year.<br>`yyyy` - Four-digit year.<br>`H` - Hours in 24-hour format.<br>`HH` - Hours in 24-hour format, with leading zero for single-digit values.<br>`h` - Hours in 12-hour format.<br>`hh` - Hours in 12-hour format, with leading zero for single-digit values.<br>`MM` - Minutes.<br>`ss` - Seconds.<br>`TT` - 12-hour clock period in upper case (AM/PM).<br>`tt` - 12-hour clock period in lower case (am/pm)."
      pattern: "Modelul poate conține caractere de separator și următorii substituenți:<br>`m` - Număr lună.<br>`mm` - Număr lună, cu zero la început pentru valori de o cifră.<br>`d` - Ziua lunii.<br>`dd` - Ziua lunii, cu zero la început pentru valori de o cifră.<br>`yy` - Ultimele două cifre ale anului.<br>`yyyy` - An de patru cifre.<br>`H` - Ore în format 24 de ore.<br>`HH` - Ore în format 24 de ore, cu zero la început pentru valori de o cifră.<br>`h` - Ore în format 12 de ore.<br>` `hh` - Ore în format de 12 ore, cu zero înainte pentru valorile cu o singură cifră.<br>`MM` - Minute.<br>`ss` - Secunde.<br>`TT` - Perioada de ceas de 12 ore cu litere mari (AM/PM).<br>`tt` - perioada ceasului de 12 ore cu litere mici (am/pm)"
    },
    numericmask: {
      // "A symbol used to separate the fractional part from the integer part of a displayed number."
      decimalSeparator: "Un simbol folosit pentru a separa partea fracționară de partea întreagă a unui număr afișat.",
      // "A symbol used to separate the digits of a large number into groups of three."
      thousandsSeparator: "Un simbol folosit pentru a separa cifrele unui număr mare în grupuri de câte trei.",
      // "Limits how many digits to retain after the decimal point for a displayed number."
      precision: "Limitează câte cifre să fie reținute după punctul zecimal pentru un număr afișat.",
      // [Auto-translated] "Displays trailing zeros in the fractional part up to the specified precision. For example, with a precision of 2, an input value of 1.2 is displayed as 1.20."
      showTrailingZeros: "Afișează zerourile din urmă în partea fracționară până la precizia specificată. De exemplu, cu o precizie de 2, o valoare de intrare de 1,2 este afișată ca 1,20."
    },
    currencymask: {
      // [Auto-translated] "A currency symbol or code displayed with the value. The region's symbol is used by default. Clear this property to display no symbol."
      currencySymbol: "Un simbol sau cod de monedă afișat împreună cu valoarea. Simbolul regiunii este folosit implicit. Șterge această proprietate pentru a nu afișa niciun simbol.",
      // [Auto-translated] "Specifies the positions of the number, currency symbol, and minus sign. The pattern can contain the following placeholders:<br>`@` - Currency symbol or code.<br>`#` - Number.<br>`-` - Position of the minus sign in negative values (if omitted, the minus sign is placed at the beginning)."
      currencyPattern: "Specifică pozițiile numărului, simbolului monedei și semnului minus. Modelul poate conține următoarele poziții provizorii: <br>'@' - Simbol sau cod monetar.<br> '#' - Număr. <br>'-' - Poziția semnului minus în valori negative (dacă este omis, semnul minus este plasat la început)."
    },
    theme: {
      // "This setting applies only to questions outside of a panel."
      isPanelless: "Această setare se aplică doar întrebărilor din afara unui panou.",
      // "Sets a supplementary color that highlights key survey elements."
      primaryColor: "Setează o culoare suplimentară care evidențiază elementele cheie ale chestionarului.",
      // "Adjusts the transparency of panels and question boxes relative to the survey background."
      panelBackgroundTransparency: "Ajustează transparența panourilor și casetelor de întrebări în raport cu fundalul chestionarului.",
      // "Adjusts the transparency of input elements relative to the survey background."
      questionBackgroundTransparency: "Ajustează transparența elementelor de intrare în raport cu fundalul chestionarului.",
      // "Sets the corner radius for all rectangular elements. Enable the Advanced Mode if you want to set individual corner radius values for input elements or panels and question boxes."
      cornerRadius: "Setează raza colțurilor pentru toate elementele dreptunghiulare. Activați modul avansat dacă doriți să setați valori individuale pentru raza colțurilor pentru elementele de intrare sau panourile și casetele de întrebări.",
      // [Auto-translated] "Sets the main background color of the survey."
      "--sjs2-color-utility-surface-survey": "Setează culoarea principală de fundal a sondajului."
    },
    header: {
      // "The \"Same as container\" option auto-adjusts the header content area width to fit into the HTML element the survey is placed in."
      inheritWidthFrom: "Opțiunea \"La fel ca și containerul\" ajustează automat lățimea zonei de conținut a antetului pentru a se potrivi în elementul HTML în care este plasat chestionarul.",
      // "The width of the header area that contains the survey title and description, measured in pixels."
      textAreaWidth: "Lățimea zonei de antet care conține titlul și descrierea chestionarului, măsurată în pixeli.",
      // [Auto-translated] "When enabled, the top of the survey overlays the bottom of the header."
      overlapEnabled: "Când este activată, partea de sus a chestionarului se suprapune cu partea de jos a antetului.",
      // [Auto-translated] "When set to 0, the height is calculated automatically to accommodate the header's content."
      mobileHeight: "Când este setată la 0, înălțimea este calculată automat pentru a găzdui conținutul antetului."
    },
    // "The \"Same as container\" option auto-adjusts the progress bar area width to fit into the HTML element the survey is placed in."
    progressBarInheritWidthFrom: "Opțiunea \"La fel ca containerul\" ajustează automat lățimea zonei barei de progres pentru a se potrivi cu elementul HTML în care este plasat sondajul.",
    // "Used when the 'Survey layout' is set to 'Single input field per page'. In this layout, the matrix is split so that each input field appears on a separate page. Use the {rowIndex} placeholder to insert auto numbering, {rowTitle} or {rowName} to reference the row's title or ID, and {row.columnid} to include the value of a specific matrix column."
    singleInputTitleTemplate: "Folosit atunci când \"Aspectul sondajului\" este setat la \"Un singur câmp de intrare pe pagină\". În acest aspect, matricea este împărțită astfel încât fiecare câmp de intrare să apară pe o pagină separată. Utilizați substituentul {rowIndex} pentru a insera numerotarea automată, {rowTitle} sau {rowName} pentru a face referire la titlul sau ID-ul rândului și {row.columnid} pentru a include valoarea unei anumite coloane de matrice."
  },
  // Properties
  p: {
    title: {
      // [Auto-translated] "title"
      name: "Titlu",
      // "Leave it empty, if it is the same as 'Name'"
      title: "Lăsați gol, dacă este la fel ca 'Nume'"
    },
    // "Allow multiple selection"
    multiSelect: "Permite selecția multiplă",
    // "Show image and video captions"
    showLabel: "Arată subtitlurile pentru imagini și videoclipuri",
    // "Swap the order of Yes and No"
    swapOrder: "Schimbă ordinea dintre Da și Nu",
    // "Value"
    value: "Valoare",
    // "Tab alignment"
    tabAlign: "Alinierea tabului",
    // "File source type"
    sourceType: "Tipul sursei de fișier",
    // [Auto-translated] "Default camera"
    cameraFacingMode: "Cameră implicită",
    // "Fit to container"
    fitToContainer: "Potrivește în container",
    // "Set value expression"
    setValueExpression: "Setează expresia valorii",
    // "Description"
    description: "Descriere", // Auto-generated string
    // "Logo fit"
    logoFit: "Potrivirea logo-ului",
    // "Pages"
    pages: "Pagini", // Auto-generated string
    // "Questions"
    questions: "Întrebări", // Auto-generated string
    // "Triggers"
    triggers: "Declanșatori",
    // "Custom variables"
    calculatedValues: "Variabile personalizate",
    // "Survey id"
    surveyId: "ID-ul chestionarului", // Auto-generated string
    // "Survey post id"
    surveyPostId: "ID-ul postării chestionarului", // Auto-generated string
    // "Survey show data saving"
    surveyShowDataSaving: "Afișează salvarea datelor chestionarului", // Auto-generated string
    // "Question description alignment"
    questionDescriptionLocation: "Alinierea descrierii întrebării",
    // "Progress bar type"
    progressBarType: "Tipul barei de progres", // Auto-generated string
    // "Show table of contents (TOC)"
    showTOC: "Arată tabelul de conținut (TOC)",
    // "TOC alignment"
    tocLocation: "Alinierea TOC",
    // "Question title pattern"
    questionTitlePattern: "Modelul titlului întrebării", // Auto-generated string
    // "Survey width mode"
    widthMode: "Modul de lățime al chestionarului",
    // "Show brand info"
    showBrandInfo: "Arată informații despre marcă", // Auto-generated string
    // "Use display values in dynamic texts"
    useDisplayValuesInDynamicTexts: "Utilizați valorile afișate în textele dinamice",
    // "Visible if"
    visibleIf: "Vizibil dacă", // Auto-generated string
    // "Default value expression"
    defaultValueExpression: "Expresia valorii implicite",
    // "Required if"
    requiredIf: "Necesar dacă", // Auto-generated string
    // "Reset value if"
    resetValueIf: "Resetați valoarea dacă",
    // "Set value if"
    setValueIf: "Setează valoarea dacă",
    // "Validation rules"
    validators: "Reguli de validare",
    // "Bindings"
    bindings: "Legături", // Auto-generated string
    // "Render as"
    renderAs: "Renderizare ca", // Auto-generated string
    // "Attach original items"
    attachData: "Atașați elementele originale", // Auto-generated string
    // "Choices"
    choices: "Opțiuni",
    // "Choices by url"
    choicesByUrl: "Opțiuni de la URL", // Auto-generated string
    // "Currency"
    currency: "Valută", // Auto-generated string
    // "Cell hint"
    cellHint: "Sugestie celulă", // Auto-generated string
    // "Total maximum fraction digits"
    totalMaximumFractionDigits: "Numărul maxim de zecimale totale", // Auto-generated string
    // "Total minimum fraction digits"
    totalMinimumFractionDigits: "Numărul minim de zecimale totale", // Auto-generated string
    // "Columns"
    columns: "Coloane", // Auto-generated string
    // "Detail elements"
    detailElements: "Elemente detaliate", // Auto-generated string
    // "Allow adaptive actions"
    allowAdaptiveActions: "Permite acțiuni adaptive", // Auto-generated string
    // "Default row value"
    defaultRowValue: "Valoarea implicită a rândului", // Auto-generated string
    // [Auto-translated] "Auto-expand new row details"
    detailPanelShowOnAdding: "Extinderea automată a detaliilor noului rând",
    // "Choices lazy load enabled"
    choicesLazyLoadEnabled: "Încărcare întârziată activată pentru opțiuni", // Auto-generated string
    // "Choices lazy load page size"
    choicesLazyLoadPageSize: "Dimensiunea paginii pentru încărcarea întârziată a opțiunilor", // Auto-generated string
    // "Input field component"
    inputFieldComponent: "Componenta câmpului de intrare", // Auto-generated string
    // "Item component"
    itemComponent: "Componentă element", // Auto-generated string
    // [Auto-translated] "Min"
    min: "Min", // Auto-generated string
    // [Auto-translated] "Max"
    max: "Max", // Auto-generated string
    // "Min value expression"
    minValueExpression: "Expresia valorii minime", // Auto-generated string
    // "Max value expression"
    maxValueExpression: "Expresia valorii maxime", // Auto-generated string
    // "Step"
    step: "Pas", // Auto-generated string
    // "Items for auto-suggest"
    dataList: "Elemente pentru sugestii automate",
    // "Input field width (in characters)"
    inputSize: "Lățimea câmpului de intrare (în caractere)",
    // "Item label width"
    itemTitleWidth: "Lățimea etichetei elementului (în px)",
    // [Auto-translated] "Input value alignment"
    inputTextAlignment: "Alinierea valorilor de intrare",
    // "Elements"
    elements: "Elemente", // Auto-generated string
    // "Content"
    content: "Conținut", // Auto-generated string
    // "Navigation title"
    navigationTitle: "Titlul navigării", // Auto-generated string
    // "Navigation description"
    navigationDescription: "Descrierea navigării", // Auto-generated string
    // "Long tap"
    longTap: "Apăsare lungă", // Auto-generated string
    // "Expand input field dynamically"
    autoGrow: "Extinderea dinamică a câmpului de intrare",
    // "Enable resize handle"
    allowResize: "Permite redimensionarea",
    // "Accept carriage return"
    acceptCarriageReturn: "Acceptă întoarcerea la linie", // Auto-generated string
    // "Display mode"
    displayMode: "Mod de afișare",
    // "Rate type"
    rateType: "Tip de evaluare", // Auto-generated string
    // "Label"
    label: "Etichetă", // Auto-generated string
    // "Content mode"
    contentMode: "Mod de conținut",
    // "Image and thumbnail fit"
    imageFit: "Potrivirea imaginii și miniaturilor",
    // "Alt text"
    altText: "Text alternativ",
    // "Height"
    height: "Înălțime", // Auto-generated string
    // [Auto-translated] "Height on smartphones"
    mobileHeight: "Înălțimea pe smartphone-uri",
    // "Pen color"
    penColor: "Culoarea stiloului", // Auto-generated string
    // "Background color"
    backgroundColor: "Culoarea fundalului",
    // "Template elements"
    templateElements: "Elemente template", // Auto-generated string
    // [Auto-translated] "Operator"
    operator: "Operator", // Auto-generated string
    // "Is variable"
    isVariable: "Este variabil", // Auto-generated string
    // "Run expression"
    runExpression: "Rulează expresia", // Auto-generated string
    // "Show caption"
    showCaption: "Arată subtitlul", // Auto-generated string
    // "Icon name"
    iconName: "Nume pictogramă", // Auto-generated string
    // "Icon size"
    iconSize: "Dimensiunea pictogramei", // Auto-generated string
    // "Precision"
    precision: "Precizie", // Auto-generated string
    // "Matrix drag handle area"
    matrixDragHandleArea: "Zona de manipulare a matricei", // Auto-generated string
    // "Background image"
    backgroundImage: "Imagine de fundal",
    // "Background image fit"
    backgroundImageFit: "Potrivirea imaginii de fundal", // Auto-generated string
    // "Background image attachment"
    backgroundImageAttachment: "Atașament imagine de fundal", // Auto-generated string
    // "Background opacity"
    backgroundOpacity: "Opacitatea fundalului", // Auto-generated string
    // [Auto-translated] "Enable rank dropdown"
    rankDropdownEnabled: "Activează meniul derulant clasament",
    // "Allow selective ranking"
    selectToRankEnabled: "Permite clasificarea selectivă",
    // "Ranking area alignment"
    selectToRankAreasLayout: "Alinierea zonei de clasificare",
    // "Text to show if all options are selected"
    selectToRankEmptyRankedAreaText: "Text de afișat dacă toate opțiunile sunt selectate",
    // "Placeholder text for the ranking area"
    selectToRankEmptyUnrankedAreaText: "Textul substitut pentru zona de clasificare",
    // "Allow camera access"
    allowCameraAccess: "Permite accesul la cameră", // Auto-generated string
    // "Rating icon color mode"
    scaleColorMode: "Modul de culoare al pictogramei de evaluare",
    // "Smileys color scheme"
    rateColorMode: "Schema de culori a pictogramelor Smileys",
    // "Copy display value"
    copyDisplayValue: "Copiază valoarea afișată", // Auto-generated string
    // "Column span"
    effectiveColSpan: "Span de coloană eficient",
    // [Auto-translated] "Progress bar area width"
    progressBarInheritWidthFrom: "Lățimea zonei barei de progres",
    // [Auto-translated] "Theme name"
    themeName: "Numele temei"
  },
  theme: {
    // "Advanced mode"
    advancedMode: "Mod avansat",
    // "Page"
    pageTitle: "Pagină",
    // "Question box"
    questionTitle: "Caseta de întrebare",
    // "Input element"
    editorPanel: "Element de intrare",
    // "Lines"
    lines: "Linii",
    // "Default"
    primaryDefaultColor: "Implicit",
    // [Auto-translated] "Hover"
    primaryDarkColor: "Plutește",
    // "Selected"
    primaryLightColor: "Selectat",
    // "Corner radius"
    cornerRadius: "Raza colțului",
    // "Default background"
    backcolor: "Fundal implicit",
    // "Hover background"
    hovercolor: "Fundal la trecere",
    // "Font color"
    fontColor: "Culoarea fontului",
    // "Background color"
    backgroundColor: "Culoarea fundalului",
    // "Default color"
    primaryForecolor: "Culoare implicită",
    // "Disabled color"
    primaryForecolorLight: "Culoare dezactivată",
    // "Darker"
    borderDefault: "Mai întunecat",
    // "Lighter"
    borderLight: "Mai deschis",
    // "Font family"
    fontFamily: "Familia de fonturi",
    // [Auto-translated] "Regular"
    fontWeightRegular: "Regulat",
    // [Auto-translated] "Heavy"
    fontWeightHeavy: "Greu",
    // [Auto-translated] "Semi-bold"
    fontWeightSemiBold: "Semi-îndrăzneț",
    // [Auto-translated] "Bold"
    fontWeightBold: "Îndrăzneț",
    // "Color"
    color: "Culoare",
    // "Placeholder color"
    placeholderColor: "Culoarea textului substitut",
    // "Size"
    size: "Dimensiune",
    // [Auto-translated] "Line height"
    lineHeight: "Înălțimea liniei",
    // "Opacity"
    opacity: "Opacitate",
    // [Auto-translated] "X"
    boxShadowX: "X",
    // [Auto-translated] "Y"
    boxShadowY: "Y",
    // "Add Shadow Effect"
    boxShadowAddRule: "Adăugați efect de umbră",
    // [Auto-translated] "Blur"
    boxShadowBlur: "Blur",
    // "Spread"
    boxShadowSpread: "Întindere",
    // [Auto-translated] "Drop"
    boxShadowDrop: "Drop",
    // "Inner"
    boxShadowInner: "Interior",
    names: {
      // "Default"
      default: "Implicit",
      // [Auto-translated] "Contrast"
      contrast: "Contrast",
      // "Borderless"
      borderless: "Fără bordură",
      // [Auto-translated] "Flat"
      flat: "Plat",
      // "Plain"
      plain: "Simplu",
      // [Auto-translated] "Soft"
      soft: "Moale",
      // [Auto-translated] "3D"
      threedimensional: "3D",
      // [Auto-translated] "Monochrome"
      monochrome: "Monocrom"
    },
    colors: {
      // [Auto-translated] "Teal"
      teal: "Teal",
      // "Blue"
      blue: "Albastru",
      // "Purple"
      purple: "Violet",
      // "Orchid"
      orchid: "Orhidee",
      // "Tulip"
      tulip: "Lalea",
      // "Brown"
      brown: "Maro",
      // "Green"
      green: "Verde",
      // [Auto-translated] "Gray"
      gray: "Gri"
    }
  },
  creatortheme: {
    // [Auto-translated] "Primary"
    "--sjs-primary-background-500": "Primar",
    // [Auto-translated] "Secondary"
    "--sjs-secondary-background-500": "Secundar",
    // [Auto-translated] "UI elements"
    userInterfaceBaseUnit: "Elemente de interfață",
    // [Auto-translated] "Font"
    fontScale: "Font",
    names: {

    }
  },
  preset: {
    names: {
      // [Auto-translated] "Basic"
      basic: "Bază",
      // [Auto-translated] "Advanced"
      advanced: "Avansat",
      // [Auto-translated] "Expert"
      expert: "Expert"
    },
    // [Auto-translated] "Preset applied"
    presetApplied: "Presetare aplicată"
  },
  // Results of survey-core/linter, shown in the JSON tab. A message key is composed as
  linter: {
    // [Auto-translated] "Line: {0}. "
    lineNumber: "Replică: {0}.", // {0} 1-based line number, prefixes an entry of the error list
    fixes: {
      "choices/dead-source": {
        // [Auto-translated] "Use the suggested name"
        setName: "Folosește numele sugerat"
      },
      "choices/duplicate": {
        // [Auto-translated] "Remove the repeated item"
        removeItem: "Elimină obiectul repetat"
      },
      "element/unknown-type": {
        // [Auto-translated] "Use the suggested type"
        setType: "Folosește tipul sugerat"
      },
      "expression/unknown-function": {
        // [Auto-translated] "Use the suggested function"
        renameFunction: "Folosește funcția sugerată"
      },
      "mask/mismatch": {
        // [Auto-translated] "Use the suggested mask"
        setMaskType: "Folosește masca sugerată"
      },
      "name/duplicate": {
        // [Auto-translated] "Give the element a free name"
        renameElement: "Dă elementului un nume liber"
      },
      "name/reserved": {
        // [Auto-translated] "Give the element a free name"
        renameElement: "Dă elementului un nume liber"
      },
      "property/dead": {
        // [Auto-translated] "Remove the property"
        removeKey: "Îndepărtați proprietatea"
      },
      "property/invalid-value": {
        // [Auto-translated] "Use the nearest allowed value"
        clampToRange: "Folosește cea mai apropiată valoare permisă",
        // [Auto-translated] "Remove the property"
        removeKey: "Îndepărtați proprietatea",
        // [Auto-translated] "Use the suggested value"
        useAllowedValue: "Folosește valoarea sugerată"
      },
      "property/not-an-array": {
        // [Auto-translated] "Turn the value into a list"
        wrapInArray: "Transformă valoarea într-o listă"
      },
      "property/required": {
        // [Auto-translated] "Give the element a name"
        setName: "Dă un nume elementului"
      },
      "property/unknown": {
        // [Auto-translated] "Remove the property"
        removeKey: "Îndepărtați proprietatea",
        // [Auto-translated] "Rename the property"
        renameKey: "Redenumirea proprietății"
      },
      "reference/unknown": {
        // [Auto-translated] "Use the suggested name"
        renameReference: "Folosește numele sugerat",
        // [Auto-translated] "Use the suggested name"
        setKeyName: "Folosește numele sugerat"
      },
      "trigger/unknown-target": {
        // [Auto-translated] "Use the suggested name"
        setName: "Folosește numele sugerat"
      },
      "trigger/unknown-type": {
        // [Auto-translated] "Use the suggested type"
        setType: "Folosește tipul sugerat"
      },
      "validator/unknown-type": {
        // [Auto-translated] "Use the suggested type"
        setType: "Folosește tipul sugerat"
      }
    },
    messages: {
      "expression/syntax": {
        // [Auto-translated] "The expression \"{expression}\" cannot be parsed."
        unparsable: "Expresia \"{expression}\" nu poate fi analizată."
      },
      "reference/unknown": {
        // [Auto-translated] "\"{name}\" is not found - no question, panel, page, calculated value, or variable with that name exists."
        notFound: "\"{name}\" nu este găsit - nu există nicio întrebare, panou, pagină, valoare calculată sau variabilă cu acel nume.",
        // [Auto-translated] "\"{segment}\" is not found in {containerType} \"{root}\" (reference: {name})."
        inContainer: "\"{segment}\" nu se găsește în {containerType} \"{root}\" (referință: {name}).",
        // [Auto-translated] "\"{segment}\" is not found in the \"{scopePrefix}\" scope (reference: {name})."
        scopedUnknown: "\"{segment}\" nu se găsește în domeniul \"{scopePrefix}\" (referință: {name}).",
        // [Auto-translated] "The keyName of \"{name}\" names \"{key}\" - \"{name}\" has no {keyNoun} with that name, so duplicate-key validation never runs."
        keyNameNotFound: "Numele cheie al \"{name}\" numește \"{key}\" - \"{name}\" nu are {keyNoun} cu acest nume, astfel încât validarea cheii duplicate nu rulează niciodată.",
        // [Auto-translated] "\"{name}\" is not found."
        functionArgNotFound: "\"{name}\" nu a fost găsit."
      },
      "reference/self": {
        // [Auto-translated] "The {prop} of \"{name}\" references the element itself (reference: {reference})."
        selfReference: "{prop}-ul \"{name}\" face referire la elementul în sine (referință: {reference})."
      },
      "name/duplicate": {
        // [Auto-translated] "The name \"{name}\" is duplicated."
        elementNames: "Numele \"{name}\" este duplicat.",
        // [Auto-translated] "The calculated value name \"{name}\" is already used by another calculated value."
        calculatedValueNames: "Valoarea calculată \"{name}\" este deja folosită de o altă valoare calculată.",
        // [Auto-translated] "The calculated value \"{name}\" shares its name with another element, so one of them shadows the other."
        calculatedValueShadowsElement: "Valoarea calculată \"{name}\" își împărtășește numele cu un alt element, astfel încât unul dintre ele îl umbrește pe celălalt."
      },
      "name/shadowing": {
        // [Auto-translated] "The {nameKindText} \"{name}\" of this {ownerText} is also the built-in survey variable {{builtIn}} - the survey answers {{name}} first, so this one is unreachable in expressions."
        builtInVariable: "{nameKindText} \"{name}\" al acestui {ownerText} este și variabila de sondaj încorporată {{builtIn}} - sondajul răspunde mai întâi la {{name}}, deci aceasta este inaccesibilă în expresii.",
        // [Auto-translated] "The valueName \"{valueName}\" of \"{name}\" shares the value of {otherType} \"{otherName}\", which has no valueName of its own - \"{otherName}\" treats the fields \"{name}\" adds as unknown, and clearIncorrectValues() deletes them. Set its valueName to \"{valueName}\" too."
        valueNameShadowsElement: "ValueName \"{valueName}\" din \"{name}\" împărtășește valoarea {otherType} \"{otherName}\", care nu are nicio valoare proprie - \"{otherName}\" tratează câmpurile adăugate de \"{name}\" ca necunoscute, iar clearIncorrectValues() le șterge. Setează valueName pe \"{valueName}\" de asemenea.",
        // [Auto-translated] "The row \"{key}\" of matrixdropdown \"{otherName}\" is also {sharedKeyText} \"{name}\" sharing its value - a cell object and a single value cannot both live under one key; the runtime keeps one and deletes the other."
        dropdownRowConflict: "Rândul \"{key}\" din matrixdropdown \"{otherName}\" este, de asemenea, {sharedKeyText} \"{name}\" împărțind valoarea sa – un obiect celulă și o singură valoare nu pot trăi ambele sub aceeași cheie; runtime-ul păstrează una și șterge cealaltă.",
        // [Auto-translated] "The {type} \"{name}\" shares the data key \"{dataKey}\" with {otherType} \"{otherName}\" - it keeps {shapeText} there, while \"{otherName}\" keeps {otherShapeText}; one cannot hold the other's value, so clearIncorrectValues() deletes it."
        valueShapeConflict: "{Type} \"{name}\" împarte cheia de date \"{dataKey}\" cu {otherType} \"{otherName}\" - păstrează {shapeText} acolo, în timp ce \"{otherName}\" păstrează {otherShapeText}; unul nu poate ține valoarea celuilalt, așa că clearIncorrectValues() o șterge.",
        // [Auto-translated] "The data key \"{dataName}\" is also the comment key of \"{base}\" (its data key plus \"{suffix}\") - one write silently overwrites the other."
        commentKeyCollision: "Cheia de date \"{dataName}\" este de asemenea cheia de comentariu pentru \"{base}\" (cheia sa de date plus \"{sufix}\") – o scriere suprascrie silențios cealaltă.",
        // [Auto-translated] "The data key \"{dataName}\" is also the totals key of \"{base}\" (its data key plus \"{suffix}\") - one write silently overwrites the other."
        totalKeyCollision: "Cheia de date \"{dataName}\" este și cheia totalurilor pentru \"{base}\" (cheia sa de date plus \"{sufix}\") – o scriere suprascrie silențios pe cealaltă.",
        // [Auto-translated] "The {trigger} trigger sets the variable \"{name}\", which is also the data key of question \"{questionName}\" - the variable answers {{name}} from then on, not the question."
        variableShadowsQuestion: "Declanșatorul {trigger} setează variabila \"{name}\", care este și cheia de date a întrebării \"{questionName}\" - variabila răspunde {{name}} de atunci înainte, nu la întrebare."
      },
      "name/reserved": {
        // [Auto-translated] "The name \"{name}\" is reserved - a member of Object.prototype."
        questionName: "Numele \"{name}\" este rezervat - un membru al Object.prototype.",
        // [Auto-translated] "The valueName \"{valueName}\" of \"{name}\" is reserved - a member of Object.prototype."
        valueName: "ValueName \"{valueName}\" din \"{name}\" este rezervat - un membru al Object.prototype.",
        // [Auto-translated] "The column \"{name}\" of \"{matrixName}\" is reserved - a member of Object.prototype."
        columnName: "Coloana \"{name}\" din \"{matrixName}\" este rezervată - un membru al Object.prototype.",
        // [Auto-translated] "The item \"{name}\" of \"{questionName}\" is reserved - a member of Object.prototype."
        itemName: "Elementul \"{name}\" din \"{questionName}\" este rezervat - un membru al Object.prototype.",
        // [Auto-translated] "The row \"{rowValue}\" of \"{name}\" is reserved - a member of Object.prototype."
        rowValue: "Rândul \"{rowValue}\" din \"{name}\" este rezervat - un membru al Object.prototype.",
        // [Auto-translated] "The calculated value \"{name}\" is reserved - a member of Object.prototype."
        calculatedValueName: "Valoarea calculată \"{name}\" este rezervată - un membru al Object.prototype."
      },
      "element/unknown-type": {
        // [Auto-translated] "\"{name}\" has an unknown type \"{type}\"."
        unknownType: "\"{name}\" are un tip necunoscut \"{type}\".",
        // [Auto-translated] "\"{name}\" has no type - an element without a type is dropped."
        missingType: "\"{name}\" nu are tip - un element fără tip este eliminat."
      },
      "property/unknown": {
        // [Auto-translated] "\"{key}\" is not a property of {ownerText} ({className})."
        unknownProperty: "\"{key}\" nu este o proprietate a {ownerText} ({className})."
      },
      "property/dead": {
        // [Auto-translated] "\"{key}\" of {ownerText} is not serializable - it takes effect on load, and is dropped from the JSON whenever the survey is saved again."
        notSerializable: "\"{key}\" din {ownerText} nu este serializabilă - are efect la încărcare și este eliminată din JSON ori de câte ori sondajul este salvat din nou.",
        // [Auto-translated] "\"{key}\" and \"{aliasKey}\" of {ownerText} are two names of one property - the run time applies them in the order the JSON writes them, so \"{winner}\" wins."
        aliasDuplicate: "\"{key}\" și \"{aliasKey}\" din {ownerText} sunt două nume ale unei proprietăți – timpul de rulare le aplică în ordinea în care JSON-ul le scrie, deci \"{winner}\" câștigă.",
        // [Auto-translated] "\"{key}\" is set on \"{name}\", but inputType \"{inputType}\" has no bounds - the run time ignores it."
        inertMinMax: "\"{key}\" este setat pe \"{name}\", dar inputType \"{inputType}\" nu are limite - timpul de execuție îl ignoră."
      },
      "property/invalid-value": {
        // [Auto-translated] "The {key} of {ownerText} is {valueText} - not one of the allowed values ({allowedText})."
        notInChoices: "{Cheia} a {ownerText} este {valueText} - nu una dintre valorile permise ({allowedText}).",
        // [Auto-translated] "The {key} of {ownerText} is {value}, outside its allowed range {rangeText}."
        outOfRange: "{Cheia} a {ownerText} este {value}, în afara intervalului său permis {rangeText}.",
        // [Auto-translated] "The valueName \"{valueName}\" of \"{name}\" contains a \".\" - expressions read {{valueName}} as a path into \"{rootKey}\", so the data key itself can never be addressed."
        valueNameDotted: "ValueName \"{valueName}\" din \"{name}\" conține o expresie \".\" - citită {{valueName}} ca o cale către \"{rootKey}\", astfel încât cheia de date în sine nu poate fi niciodată adresată."
      },
      "property/required": {
        // [Auto-translated] "{ownerText} has no \"{key}\" - the property is required for a {className}."
        missing: "{ownerText} nu are \"{cheie}\" - proprietatea este necesară pentru un {className}.",
        // [Auto-translated] "The name of the {className} is {valueText}, not a string - the survey cannot load it."
        notAString: "Numele {className} este {valueText}, nu un șir de șir - sondajul nu îl poate încărca."
      },
      "property/not-an-array": {
        // [Auto-translated] "The \"{key}\" of {ownerText} is not an array - the property holds a list, and the run time wraps the value into a one-item array."
        notAnArray: "\"{cheia}\" a {ownerText} nu este un tablou - proprietatea conține o listă, iar timpul de execuție încapsulează valoarea într-un tablou de un singur element."
      },
      "variable/collision": {
        // [Auto-translated] "The variable definition declares \"{variable}\", which is also the data key of question \"{name}\" - setting the variable deletes the answer stored under that key, and {{name}} answers the host value from then on."
        questionShadowed: "Definiția variabilei declară \"{variabilă}\", care este și cheia de date a întrebării \"{name}\" - setarea variabilei șterge răspunsul stocat sub acea cheie, iar {{name}} răspunde valorii gazdei de atunci înainte.",
        // [Auto-translated] "The variable definition declares \"{variable}\", which is also the name of calculated value \"{name}\" - both write the same slot, and whichever runs last wins."
        calculatedValueShadowed: "Definiția variabilei declară \"{variabilă}\", care este și numele valorii calculate \"{name}\" – ambele scriu același slot, iar cel care rulează ultimul câștigă."
      },
      "variable/preset": {
        // [Auto-translated] "variablePresets.definition is not a survey JSON object, so no variable is declared and no preset value can be checked."
        definitionNotAnObject: "variablePresets.definition nu este un obiect JSON de sondaj, deci nicio variabilă nu este declarată și nicio valoare presetată nu poate fi verificată.",
        // [Auto-translated] "variablePresets.presets is not an array, so no preset is declared."
        presetsNotAnArray: "variablePresets.presets nu este un tablou, deci nu este declarat niciun preset.",
        // [Auto-translated] "Preset #{index} is not an object."
        presetNotAnObject: "Presetarea #{index} nu este un obiect.",
        // [Auto-translated] "Preset #{index} has no name, so nothing can reference it."
        presetNameMissing: "Presetul #{index} nu are nume, deci nimic nu poate face referință la el.",
        // [Auto-translated] "Preset \"{preset}\" carries no variables object, so it sets nothing."
        presetVariablesNotAnObject: "Presetul \"{preset}\" nu poartă obiectul variabilelor, deci nu setează nimic.",
        // [Auto-translated] "Preset \"{preset}\" is declared twice - a lookup by that name answers with the first one."
        duplicateName: "Presetul \"{preset}\" este declarat de două ori - o căutare cu acel nume răspunde cu prima.",
        // [Auto-translated] "Preset \"{preset}\" sets \"{variable}\", which the variable definition does not declare."
        unknownVariable: "Presetarea \"{preset}\" setează \"{variabilă}\", pe care definiția variabilei nu o declară.",
        // [Auto-translated] "Preset \"{preset}\" sets \"{variable}\" to a value the variable definition rejects: {errors}"
        invalidValue: "Presetarea \"{preset}\" setează \"{variabila}\" la o valoare pe care definiția variabilei o respinge: {erori}"
      },
      "expression/unknown-function": {
        // [Auto-translated] "The function \"{functionName}\" is not registered."
        notRegistered: "Funcția \"{functionName}\" nu este înregistrată."
      },
      "cycle/calculated-value": {
        // [Auto-translated] "The calculated value \"{names}\" references itself in its own expression."
        self: "Valoarea calculată \"{name}\" se referă la sine însăși în propria sa expresie.",
        // [Auto-translated] "Calculated values {names} depend on each other."
        loop: "Valorile calculate {names} depind una de cealaltă."
      },
      "cycle/trigger": {
        // [Auto-translated] "The trigger reacts to the value it sets itself (\"{setToName}\")."
        self: "Declanșatorul reacționează la valoarea pe care și-o setează (\"{setToName}\").",
        // [Auto-translated] "Triggers form a loop through the values they set: {setRoots}."
        loop: "Declanșatoarele formează o buclă prin valorile pe care le setează: {setRoots}."
      },
      "cycle/value-write": {
        // [Auto-translated] "The {label} computes the value it writes from that value itself - each run starts from the previous result, so the value depends on how many times it runs."
        self: "{label} calculează valoarea pe care o scrie chiar din acea valoare – fiecare rulare pornește de la rezultatul anterior, deci valoarea depinde de câte ori rulează ea.",
        // [Auto-translated] "The {label} only copies the value it writes, so it never sets a value."
        copiesItself: "{label} copiază doar valoarea pe care o scrie, deci nu setează niciodată o valoare.",
        // [Auto-translated] "Values are written in a loop: {chain}. Each write reruns the expressions that read it, so the final values depend on the order the questions are answered in."
        loop: "Valorile sunt scrise într-o buclă: {chain}. Fiecare scriere rerulează expresiile care o citesc, astfel încât valorile finale depind de ordinea în care sunt răspunse la întrebări."
      },
      "expression/unknown-choice": {
        // [Auto-translated] "The condition compares \"{name}\" to {values} - not among its choices. Available: {available}."
        notAmongChoices: "Condiția compară \"{name}\" cu {valori} - nu printre opțiunile sale. Disponibil: {disponibil}.",
        // [Auto-translated] "The condition compares \"{name}\" to {values} - no choice value contains it. Available: {available}."
        noChoiceContains: "Condiția compară \"{name}\" cu {value} - nicio valoare de alegere nu o conține. Disponibil: {disponibil}."
      },
      "expression/type-mismatch": {
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" ({questionType}) has no value to compare."
        "no-value": "Condiția se aplică \"{operator}\" la \"{name}\": \"{recordName}\" ({questionType}) nu are valoare de comparat.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" holds {valueShapeText} - ordering and arithmetic operators do not apply to it."
        "non-scalar": "Condiția aplică \"{operator}\" la \"{name}\": \"{recordName}\" este {valueShapeText} - operatorii de ordonare și aritmetică nu se aplică acesteia.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is a boolean question - ordering operators do not apply to it."
        "boolean-ordering": "Condiția aplică \"{operator}\" la \"{name}\": \"{recordName}\" este o întrebare booleană - operatorii de ordine nu se aplică acesteia.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is a text question - its value is a string, so numeric comparison relies on implicit conversion."
        "text-ordering": "Condiția aplică \"{operator}\" la \"{name}\": \"{recordName}\" este o întrebare de text – valoarea ei este un șir, astfel încât comparația numerică se bazează pe conversia implicită.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" holds a date string - comparing it to the number {constValue} cannot hold."
        "date-vs-number": "Condiția aplică \"{operator}\" la \"{name}\": \"{recordName}\" deține un șir de date - compararea cu numărul {constValue} nu poate fi valabil.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is numeric - comparing it to the string \"{constValue}\" cannot hold."
        "number-vs-string": "Condiția aplică \"{operator}\" la \"{name}\": \"{recordName}\" este numeric - compararea cu șirul \"{constValue}\" nu poate fi valabilă.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" holds an array of selected values, so \"=\" compares the whole array."
        "array-vs-scalar": "Condiția aplică \"{operator}\" la \"{name}\": \"{recordName}\" conține un tablou de valori selectate, astfel încât \"=\" compară întregul tablou.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is a boolean question - comparing it to {constValue} cannot hold."
        "boolean-vs-const": "Condiția aplică \"{operator}\" la \"{name}\": \"{recordName}\" este o întrebare booleană - compararea ei cu {constValue} nu poate fi valabilă."
      },
      "expression/contradiction": {
        // [Auto-translated] "The {prop} \"{expression}\" is always false, so \"{name}\" is never shown."
        alwaysFalse: "{prop} \"{expresie}\" este întotdeauna fals, astfel încât \"{name}\" nu este niciodată afișat.",
        // [Auto-translated] "The {prop} \"{expression}\" never holds, because {facts}."
        alwaysFalseViaConstants: "{prop} \"{expresie}\" nu este valabilă niciodată, pentru că {facts}.",
        // [Auto-translated] "The {prop} \"{expression}\" never holds - no allowed value satisfies it: {facts}."
        outOfRange: "Valoarea {prop} \"{{expression}\" nu este niciodată valabilă – nicio valoare permisă nu o satisface: {facts}.",
        // [Auto-translated] "The {prop} \"{expression}\" contradicts itself: {facts}."
        unsatisfiable: "{prop} \"{{expresie}\" se contrazice: {fapte}."
      },
      "expression/meaningless-condition": {
        // [Auto-translated] "The {prop} \"{expression}\" is always true, so it decides nothing."
        alwaysTrue: "{prop} \"{expresie}\" este întotdeauna adevărată, deci nu decide nimic.",
        // [Auto-translated] "The {prop} \"{expression}\" is arithmetic, not a comparison, so it never gives a yes or no."
        notABoolean: "{prop} \"{{expresie}\" este aritmetică, nu o comparație, deci nu oferă niciodată un da sau un nu.",
        // [Auto-translated] "Part of the {prop} \"{expression}\" has a result that is known upfront."
        meaninglessFragment: "O parte din {prop} \"{expresie}\" are un rezultat cunoscut dinainte.",
        // [Auto-translated] "The {prop} \"{expression}\" always holds, because {facts} - it decides nothing."
        alwaysTrueViaConstants: "{Prop} \"{expresie}\" este întotdeauna valabilă, pentru că {faptele} - nu decide nimic."
      },
      "expression/no-reference": {
        // [Auto-translated] "The {prop} \"{expression}\" does not read any question or variable."
        noReference: "{prop} \"{expresie}\" nu citește nicio întrebare sau variabilă."
      },
      "value/not-a-choice": {
        // [Auto-translated] "The default value of \"{name}\" is {valuesText}, which it can never hold. Allowed: {availableText}."
        defaultValue: "Valoarea implicită a \"{name}\" este {valuesText}, pe care nu o poate menține niciodată. Permis: {availableText}.",
        // [Auto-translated] "The correct answer of \"{name}\" is {valuesText}, which it can never hold. Allowed: {availableText}."
        correctAnswer: "Răspunsul corect la \"{name}\" este {valuesText}, pe care nu îl poate susține niciodată. Permis: {availableText}.",
        // [Auto-translated] "The trigger sets \"{name}\" to {valuesText}, which it can never hold. Allowed: {availableText}."
        triggerSetValue: "Declanșatorul setează \"{name}\" la {valuesText}, pe care nu îl poate ține niciodată. Permis: {availableText}.",
        // [Auto-translated] "The default row value sets \"{name}\" to {valuesText}, which it can never hold. Allowed: {availableText}."
        defaultRowValue: "Valoarea implicită a rândului setează \"{name}\" pe {valuesText}, pe care nu o poate menține niciodată. Permis: {availableText}.",
        // [Auto-translated] "The default panel value sets \"{name}\" to {valuesText}, which it can never hold. Allowed: {availableText}."
        defaultPanelValue: "Valoarea implicită a panoului setează \"{name}\" la {valuesText}, pe care nu îl poate menține niciodată. Permis: {availableText}.",
        // [Auto-translated] "The {prop} of \"{name}\" names \"{key}\" - no such row. Available: {availableText}."
        unknownRowKey: "{prop}-ul \"{name}\" numește \"{key}\" - nu există o astfel de linie. Disponibil: {availableText}.",
        // [Auto-translated] "The {prop} of \"{name}\" names \"{key}\" - no such column. Available: {availableText}."
        unknownColumnKey: "{prop}-ul \"{name}\" denumește \"{cheia}\" - nu există o astfel de coloană. Disponibil: {availableText}.",
        // [Auto-translated] "The {prop} of \"{name}\" names \"{key}\" - no such template question. Available: {availableText}."
        unknownQuestionKey: "{prop} din \"{name}\" numește \"{cheie}\" - nu există o astfel de întrebare de șablon. Disponibil: {availableText}.",
        // [Auto-translated] "The copyvalue trigger copies \"{fromName}\" into \"{setToName}\", but \"{fromName}\" holds {sourceShapeText} and \"{setToName}\" holds {targetShapeText}."
        copyValueShape: "Declanșatorul copyvalue copiază \"{fromName}\" în \"{setToName}\", dar \"{fromName}\" conține {sourceShapeText}, iar \"{setToName}\" conține {targetShapeText}.",
        // [Auto-translated] "The copyvalue trigger copies \"{fromName}\" into \"{setToName}\", but no value of \"{fromName}\" is among the values \"{setToName}\" can hold. Allowed: {availableText}."
        copyValueNoOverlap: "Declanșatorul copyvalue copiază \"{fromName}\" în \"{setToName}\", dar nicio valoare a \"{fromName}\" nu se numără printre valorile pe care \"{setToName}\" le poate ține. Permis: {availableText}."
      },
      "choices/dead-source": {
        // [Auto-translated] "\"{name}\" copies its choices from \"{source}\", but no question with that name exists."
        missing: "\"{name}\" își copiază alegerile din \"{source}\", dar nu există nicio îndoială cu acest nume.",
        // [Auto-translated] "\"{name}\" copies its choices from itself."
        self: "\"{name}\" își copiază alegerile de la sine.",
        // [Auto-translated] "\"{name}\" copies its choices from \"{source}\" ({sourceType}), which provides neither choices nor an array of values."
        "not-a-source": "\"{name}\" își copiază alegerile din \"{source}\" ({sourceType}), care nu oferă nici alegeri, nici un tablou de valori.",
        // [Auto-translated] "\"{name}\" reads {prop} \"{field}\" from \"{source}\", but {sourceType} \"{source}\" has no such {fieldNoun}."
        "missing-field": "\"{name}\" citește {prop} \"{field}\" din \"{source}\", dar {sourceType} \"{source}\" nu are un astfel {fieldNoun}."
      },
      "choices/duplicate": {
        // [Auto-translated] "Another item of the {prop} of \"{name}\" already has the value {valueText} - the run time keeps both items."
        duplicateValue: "Un alt element din {prop} al \"{name}\" are deja valoarea {valueText} - timpul de execuție păstrează ambele elemente.",
        // [Auto-translated] "The choices of \"{name}\" contain {valueText} while {toggleProp} is on - it collides with the built-in {specialItemText} item."
        specialItemCollision: "Alegerile \"{name}\" conțin {valueText} în timp ce {toggleProp} este activat – colizionează cu elementul încorporat {specialItemText}."
      },
      "trigger/unknown-target": {
        // [Auto-translated] "The {trigger} trigger targets page \"{name}\", which does not exist."
        pageNotFound: "Declanșatorul {trigger} vizează pagina \"{name}\", care nu există.",
        // [Auto-translated] "The {trigger} trigger targets \"{name}\", but {containerType} \"{root}\" has no {segmentNoun} \"{segment}\"."
        segmentNotFound: "Declanșatorul {trigger} țintește \"{name}\", dar {containerType} \"{root}\" nu are {segmentNoun} \"{segment}\".",
        // [Auto-translated] "The {trigger} trigger {verb} \"{name}\", but no {kindText} with that name exists."
        rootNotFound: "{declanșator} declanșează {verbul} \"{nume}\", dar nu există niciun {kindText} cu acest nume."
      },
      "trigger/unknown-type": {
        // [Auto-translated] "The trigger type \"{type}\" is not known."
        unknownType: "Tipul de declanșator \"{type}\" nu este cunoscut.",
        // [Auto-translated] "The trigger has no type."
        noType: "Trăgaciul nu are tip."
      },
      "validator/unknown-type": {
        // [Auto-translated] "The validator type \"{type}\" of \"{name}\" is not known."
        unknownType: "Tipul de validator \"{type}\" al \"{name}\" nu este cunoscut.",
        // [Auto-translated] "A validator of \"{name}\" has no type."
        noType: "Un validator al \"{name}\" nu are tip."
      },
      "validator/dead": {
        // [Auto-translated] "The {validatorType} validator of \"{name}\" {effectText}: {causeText} ({questionType})."
        wrongValueShape: "Validatorul {validatorType} al \"{name}\" {effectText}: {causeText} ({questionType}).",
        // [Auto-translated] "The {validatorType} validator of \"{name}\" requires at least {min} and at most {max} - no answer satisfies it."
        minAboveMax: "Validatorul {validatorType} al \"{name}\" necesită cel puțin {min} și cel mult {max} - niciun răspuns nu îl satisface.",
        // [Auto-translated] "The answercount validator of \"{name}\" requires at least {minCount} answers, above the {selectable} choices that can be selected together."
        minCountAboveChoices: "Validatorul de număr de răspunsuri pentru \"{name}\" necesită cel puțin {minCount} răspunsuri, deasupra opțiunilor {selectable} care pot fi selectate împreună.",
        // [Auto-translated] "The regex validator of \"{name}\" has a pattern the engine rejects: {error}."
        invalidRegex: "Validatorul regex al \"{name}\" are un tipar pe care motorul îl respinge: {eroare}.",
        // [Auto-translated] "The expression validator of \"{name}\" has no expression, so it always passes."
        emptyExpression: "Validatorul expresiei \"{name}\" nu are nicio expresie, deci trece întotdeauna."
      },
      "element/count-contradiction": {
        // [Auto-translated] "The {minProp} of \"{name}\" is {min}, above its {maxProp} of {max} - the run time silently adjusts one of them."
        minAboveMax: "{minProp} al \"{name}\" este {min}, deasupra {maxProp} al său de {max} - timpul de rulare ajustează în tăcere unul dintre ele.",
        // [Auto-translated] "The {countProp} of \"{name}\" is {count}, {direction} its {boundProp} of {bound} - the run time clamps it."
        countOutOfBounds: "{countProp} al \"{name}\" este {count}, {direction} {boundProp} al {bound} - timpul de execuție îl fixează.",
        // [Auto-translated] "The {stepProp} of \"{name}\" is {step}, but the range it steps through ({minProp}..{maxProp}) spans only {range} - the run time clamps it."
        stepAboveRange: "{stepProp} al \"{name}\" este {step}, dar distanța prin care trece ({minProp}.. {maxProp}) acoperă doar {intervalul} - timpul de funcționare îl blochează.",
        // [Auto-translated] "The minSelectedChoices of \"{name}\" is {min}, above the {selectable} choices that can be selected together - the question can never be answered."
        minAboveChoicesCount: "MinSelectedChoices din \"{name}\" este {min}, deasupra op��iunilor {selectable} care pot fi selectate împreună – întrebarea nu poate fi niciodată răspunsă."
      },
      "element/never-visible": {
        // [Auto-translated] "\"{name}\" can never become visible: its visibleIf reads {reads}, which {deadClause}, so the condition never holds."
        dependsOnDeadValue: "\"{name}\" nu poate deveni niciodată vizibil: este vizibilIf citește {reads}, ceea ce {deadClause}, deci condiția nu este niciodată valabilă."
      },
      "mask/mismatch": {
        // [Auto-translated] "The maskType \"{maskType}\" of \"{name}\" is not a known mask - the run time falls back to no mask at all."
        unknownMaskType: "Tipul mască \"{maskType}\" din \"{name}\" nu este o mască cunoscută – timpul de rulare scade la nicio mască deloc.",
        // [Auto-translated] "The maskSettings of \"{name}\" set \"{key}\", which is not a property of the \"{maskType}\" mask - the run time drops it silently."
        unknownSettingsKey: "Setările maskSettings ale \"{name}\" setează \"{key}\", care nu este o proprietate a măștii \"{maskType}\" – timpul de rulare îl întrerupe silențios.",
        // [Auto-translated] "The maskSettings of \"{name}\" are set without a maskType - the run time keeps only \"saveMaskedValue\" and drops the rest."
        settingsWithoutMask: "Setările maskSettings ale \"{name}\" sunt setate fără un maskType - timpul de execuție păstrează doar \"saveMaskedValue\" și elimină restul.",
        // [Auto-translated] "The {maskType} mask of \"{name}\" applies to no input: inputType \"{inputType}\" is masked only for text and tel."
        maskInertForInputType: "Masca {maskType} a \"{name}\" nu se aplică niciunui input: inputType \"{inputType}\" este mascată doar pentru text și tel.",
        // [Auto-translated] "The datetime mask of \"{name}\" sets min/max without a pattern - the bounds apply to the pattern's date parts, so without one they do nothing."
        minMaxWithoutPattern: "Masca datetime \"{name}\" setează min/max fără un model - limitele se aplică părților de dată ale modelului, deci fără unul nu fac nimic.",
        // [Auto-translated] "The {maskType} mask of \"{name}\" allows at least {min} and at most {max} - no value satisfies it."
        minAboveMax: "Masca {maskType} a \"{name}\" permite cel puțin {min} și cel mult {max} - nicio valoare nu o satisface."
      },
      "page/empty": {
        // [Auto-translated] "The dynamic panel \"{name}\" has an empty template - its panels have nothing to render."
        emptyTemplate: "Panoul dinamic \"{name}\" are un șablon gol – panourile sale nu au nimic de randat.",
        // [Auto-translated] "The {kindText} \"{name}\" has no elements."
        noElements: "{kindText} \"{name}\" nu are elemente.",
        // [Auto-translated] "The {kindText} \"{name}\" has no elements that can ever render - every element is hidden, guarded by a condition that never holds, or empty."
        noRenderableElements: "{kindText} \"{name}\" nu are elemente care să poată fi redate vreodată – fiecare element este ascuns, păzit de o condiție care nu se respectă niciodată, sau gol.",
        // [Auto-translated] "The detail elements of \"{name}\" are never shown: its detailPanelMode is \"none\", which is the default."
        detailElementsHidden: "Elementele de detaliu ale \"{name}\" nu sunt niciodată afișate: detaliulPanelMode este \"none\", care este implicit."
      }
    },
    // Clauses appended to a base message, in this order
    suffixes: {
      // [Auto-translated] "Position: {0}."
      atPosition: "Poziție: {0}.", // {0} character offset
      // [Auto-translated] "It was built from the legacy name, operator and value properties of the trigger."
      fromLegacyTrigger: "A fost construit din proprietățile moștenite ale numelui, operatorului și valorii declanșatorului.",
      // [Auto-translated] "Inside: {0}."
      inScope: "Înăuntru: {0}.", // {0} name of the namespace
      // [Auto-translated] "Did you mean \"{0}\"?"
      didYouMean: "Ai vrut să spui \"{0}\"?",
      // [Auto-translated] "If it is a custom component, pass its definition to the linter to enable full analysis."
      customComponentHint: "Dacă este o componentă personalizată, transmiteți definiția acesteia linter-ului pentru a permite o analiză completă.",
      // [Auto-translated] "Register the function before linting, or list it in the linter options."
      registerFunctionHint: "Înregistrează funcția înainte de linting sau listează-o în opțiunile linter.",
      // [Auto-translated] "A misspelled type is silently dropped at run time, and a custom trigger is not covered by the target and cycle checks."
      triggerTypeDroppedHint: "Un tip scris greșit este eliminat silențios la rulare, iar un declanșator personalizat nu este acoperit de verificările țintă și ciclu.",
      // [Auto-translated] "If it is a variable set at run time, list it in the linter options."
      knownVariablesHint: "Dacă este o variabilă setată la rulare, listează-o în opțiunile linter.",
      // [Auto-translated] "The loop may be unreachable if the trigger conditions never hold together - verify the expressions."
      loopMayBeUnreachable: "Bucla poate fi inaccesibilă dacă condițiile de declanșare nu se mențin niciodată – verifică expresiile.",
      // [Auto-translated] "A defaultValueExpression applies only until its question is answered."
      defaultValueExpressionNote: "Un defaultValueExpression se aplică doar până când întrebarea sa este răspunsă.",
      // [Auto-translated] "In expression: {0}"
      inExpression: "În exprimare: {0}", // {0} the expression the defect was found in
      // [Auto-translated] "Referenced in bindings."
      inBindings: "Menționat în legături.",
      // [Auto-translated] "Referenced in the choicesByUrl {0}."
      inChoicesByUrl: "Menționat în opțiunile ByUrl {0}.", // {0} the url or the path property
      // [Auto-translated] "Referenced in the \"{0}\" text."
      inText: "Menționat în textul \"{0}\".", // {0} the localizable property the text belongs to
      // [Auto-translated] "{0}() reads that name from every entry of {1} \"{2}\"."
      functionArgInContainer: "{0} () citește acest nume din fiecare intrare din {1} \"{2}\".",
      // [Auto-translated] "The {0}() argument names no question, panel or page."
      functionArgStandalone: "Argumentul {0}() nu numește nicio întrebare, panou sau pagină.",
      // [Auto-translated] "The deserializer drops a key it does not know."
      deserializerDropsKey: "Deserializatorul pierde o cheie pe care nu o cunoaște.",
      // [Auto-translated] "The deserializer drops a validator it cannot resolve, so nothing validates."
      validatorDroppedHint: "Deserializatorul renunță la un validator pe care nu îl poate rezolva, deci nimic nu validează.",
      // [Auto-translated] "The inputType is \"{0}\"."
      validatorInputType: "Tipul de intrare este \"{0}\".",
      // [Auto-translated] "It is the data key of \"{0}\"."
      dataKeyOwner: "Este cheia de date a \"{0}\"." // {0} the element that answers under it
    },
    // The facts a contradiction rests on. {ref} is a reference as an expression writes it,
    facts: {
      // [Auto-translated] ", "
      separator: ",",
      // [Auto-translated] " and "
      and: "și",
      // [Auto-translated] "{ref} is always {value}"
      constant: "{ref} este întotdeauna {valoare}",
      // [Auto-translated] "{ref} is {bounds}"
      range: "{ref} este {bounds}",
      // [Auto-translated] "at least {0}"
      atLeast: "Cel puțin {0}",
      // [Auto-translated] "at most {0}"
      atMost: "cel mult {0}",
      conflict: {
        // [Auto-translated] "{ref} cannot be both {values}"
        equalValues: "{ref} nu poate fi ambele {valori}",
        // [Auto-translated] "{ref} cannot be {value} and not be it"
        equalAndNotEqual: "{ref} nu poate fi {value} și să nu fie el",
        // [Auto-translated] "{ref} cannot be empty and be {value}"
        emptyAndValue: "{ref} nu poate fi gol și nu poate fi {value}",
        // [Auto-translated] "{ref} cannot be empty and not empty"
        emptyAndNotEmpty: "{ref} nu poate fi gol și nici gol",
        // [Auto-translated] "{ref} cannot be above {min} and below {max}"
        impossibleBounds: "{ref} nu poate fi peste {min} și sub {max}",
        // [Auto-translated] "{ref} is asked to be one of no value at all"
        emptySet: "{ref} este întrebat să fie unul fără valoare deloc"
      }
    },
    // Scope hints of reference/unknown. {0} is the expression variable the hint is about.
    hints: {
      // [Auto-translated] "\"{0}.\" references are only available inside a matrix cell or a matrix detail panel."
      rowScopePrefix: "Referințele \"{0}.\" sunt disponibile doar în interiorul unei celule de matrice sau a unui panou de detaliu de matrice.",
      // [Auto-translated] "\"{0}\" is only available inside a matrix cell or a matrix detail panel."
      rowScopeStandalone: "\"{0}\" este disponibil doar în interiorul unei celule de matrice sau a unui panou de detaliu de matrice.",
      // [Auto-translated] "\"{0}.\" references are only available inside a dynamic panel or a panel container."
      panelScopePrefix: "Referințele \"{0}.\" sunt disponibile doar în interiorul unui panou dinamic sau al unui container de panouri.",
      // [Auto-translated] "\"{0}.\" references are only available inside a dynamic panel."
      panelSiblingPrefix: "Referințele \"{0}.\" sunt disponibile doar în interiorul unui panou dinamic.",
      // [Auto-translated] "\"{0}\" is only available inside a dynamic panel."
      panelStandalone: "\"{0}\" este disponibil doar în interiorul unui panou dinamic.",
      // [Auto-translated] "\"{0}\" is only available inside choice, row and column conditions."
      itemScope: "\"{0}\" este disponibil doar în interiorul condițiilor de alegere, rând și coloană.",
      // [Auto-translated] "\"{0}.\" references are only available inside a composite question."
      compositeScopePrefix: "Referințele \"{0}.\" sunt disponibile doar în interiorul unei întrebări compozite.",
      // [Auto-translated] "\"{0}\" is not available inside an inArray filter, which runs against the item and then the survey."
      inArrayFilterScope: "\"{0}\" nu este disponibil în interiorul unui filtru inArray, care rulează atât pe element, cât și apoi pe sondaj.",
      // [Auto-translated] "\"{0}\" is a column of this matrix - reference it with the row prefix."
      matrixColumn: "\"{0}\" este o coloană a acestei matrice – refereți-o cu prefixul rândului.",
      // [Auto-translated] "\"{0}\" is a question of this dynamic panel - reference it with the panel prefix."
      panelQuestion: "\"{0}\" este o chestiune legată de acest panou dinamic – referă-te la el cu prefixul panoului."
    },
    // Prose the linter reports as a "suggestion" instead of an identifier
    suggestions: {
      // [Auto-translated] "Set inputType: \"number\" on \"{0}\" if it collects numbers."
      setNumberInputType: "Setează inputType: \"number\" pe \"{0}\" dacă colectează numere.",
      // [Auto-translated] "Use \"contains\" or \"anyof\" for multi-select values."
      useContainsOrAnyof: "Folosește \"contains\" sau \"anyof\" pentru valori multi-select."
    },
    // Terms the linter splices into a message as a raw code identifier
    terms: {
      containerKind: {
        // [Auto-translated] "page"
        page: "Pagină",
        // [Auto-translated] "panel"
        panel: "Panel"
      },
      // which of the three name properties shadows a built-in variable
      nameKind: {
        // [Auto-translated] "name"
        name: "Nume",
        // [Auto-translated] "valueName"
        valueName: "Numelevalorice",
        // [Auto-translated] "name"
        calculatedValue: "Nume"
      },
      // the owner of a shadowed name, when the finding carries no element type
      nameOwner: {
        // [Auto-translated] "calculated value"
        calculatedValue: "Valoare calculată",
        // [Auto-translated] "element"
        default: "element"
      },
      // the owner of a property, when the JSON gives it no name of its own
      owner: {
        // [Auto-translated] "the survey"
        survey: "Sondajul",
        // [Auto-translated] "the {0}"
        className: "The {0}"
      },
      specialItem: {
        // [Auto-translated] "Other"
        other: "Altele",
        // [Auto-translated] "None"
        none: "Niciuna",
        // [Auto-translated] "Refuse to answer"
        refuse: "Refuză să răspundă",
        // [Auto-translated] "Don't know"
        dontknow: "Nu știu"
      },
      deadValidatorEffect: {
        // [Auto-translated] "never fires"
        neverFires: "nu trage niciodată",
        // [Auto-translated] "rejects every answer"
        rejectsEveryAnswer: "respinge orice răspuns",
        // [Auto-translated] "cannot validate"
        default: "nu se poate valida"
      },
      // what the answer's shape does to the validator
      deadValidatorCause: {
        // [Auto-translated] "the question holds no answer to validate"
        noAnswer: "Întrebarea nu are răspuns pentru validare",
        // [Auto-translated] "a length is read off a text value, and this answer has none"
        textLength: "O lungime este citită dintr-o valoare de text, iar acest răspuns nu are niciun răspuns",
        // [Auto-translated] "the answer is not a number and never can be"
        notANumber: "Răspunsul nu este un număr și nu va putea fi niciodată",
        // [Auto-translated] "a number never matches an e-mail address"
        numberVsEmail: "Un număr nu corespunde niciodată unei adrese de e-mail",
        // [Auto-translated] "the answer is not a list of values"
        notAList: "Răspunsul nu este o listă de valori",
        // [Auto-translated] "the answer is not a value it can check"
        default: "Răspunsul nu este o valoare pe care o poate verifica"
      },
      valueShape: {
        // [Auto-translated] "an array"
        array: "Un tablou",
        // [Auto-translated] "an object"
        object: "un obiect"
      },
      dropdownRowSharer: {
        // [Auto-translated] "a row of matrix"
        matrix: "un rând de matrice",
        // [Auto-translated] "an item of multipletext"
        multipletext: "un element de multipletext",
        // [Auto-translated] "a row or item of a question"
        default: "un rând sau un element al unei întrebări"
      },
      sharedValueShape: {
        // [Auto-translated] "an array of objects"
        records: "o matrice de obiecte",
        // [Auto-translated] "an object"
        object: "un obiect",
        // [Auto-translated] "a plain value"
        plain: "o valoare simplă",
        // [Auto-translated] "a value"
        default: "o valoare"
      },
      // the shapes the two ends of a copyvalue trigger hold
      copyShape: {
        // [Auto-translated] "an array of selected values"
        array: "un tablou de valori selectate",
        // [Auto-translated] "a single value"
        scalar: "o singură valoare",
        // [Auto-translated] "a value"
        default: "o valoare"
      },
      // whether a row/panel count falls below its minimum or above its maximum
      countDirection: {
        // [Auto-translated] "below"
        below: "mai jos",
        // [Auto-translated] "above"
        above: "mai sus"
      },
      // the verb of element/never-visible, by the number of questions the condition reads
      deadValueClause: {
        // [Auto-translated] "is never visible and never receives a value"
        one: "nu este niciodată vizibil și nu primește niciodată o valoare",
        // [Auto-translated] "are never visible and never receive a value"
        many: "nu sunt niciodată vizibile și nu primesc niciodată o valoare"
      },
      targetKind: {
        // [Auto-translated] "question"
        question: "Întrebare",
        // [Auto-translated] "question or variable"
        questionvalue: "Întrebare sau variabilă",
        // [Auto-translated] "page"
        page: "Pagină"
      },
      triggerVerb: {
        // [Auto-translated] "reads"
        fromName: "Citește",
        // [Auto-translated] "navigates to"
        gotoName: "navighează către",
        // [Auto-translated] "sets"
        default: "Seturi"
      },
      // no "operator" table on purpose: an operator stays the identifier the JSON spells,
      sourceField: {
        // [Auto-translated] "template question"
        paneldynamic: "Întrebare despre șablon",
        // [Auto-translated] "column"
        default: "Coloană"
      },
      // the noun for the container level an unknown trigger-target segment belongs to
      segmentNoun: {
        // [Auto-translated] "template question"
        paneldynamic: "Întrebare despre șablon",
        // [Auto-translated] "column"
        matrixdynamic: "Coloană",
        // [Auto-translated] "item"
        multipletext: "Punct",
        // [Auto-translated] "row"
        matrix: "Rând",
        // [Auto-translated] "row"
        matrixdropdownRow: "Rând",
        // [Auto-translated] "column"
        matrixdropdownColumn: "Coloană",
        // [Auto-translated] "field"
        default: "Teren"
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
        text: "Coloană 1"
      },
      {
        value: "column2",
        // "Column 2"
        text: "Coloană 2"
      },
      {
        value: "column3",
        // "Column 3"
        text: "Coloană 3"
      }
    ],
    rows: [
      {
        value: "row1",
        // "Row 1"
        text: "Rând 1"
      },
      {
        value: "row2",
        // "Row 2"
        text: "Rând 2"
      }
    ],
    matrixColumns: [
      {
        name: "column1",
        // "Column 1"
        title: "Coloană 1"
      },
      {
        name: "column2",
        // "Column 2"
        title: "Coloană 2"
      },
      {
        name: "column3",
        // "Column 3"
        title: "Coloană 3"
      }
    ]
  },
  expressionFunctions: {
    age: {
      // [Auto-translated] "Calculates the number of full years since a birth date."
      description: "Calculează numărul de ani întregi de la data nașterii.",
      params: {
        // [Auto-translated] "The date of birth, usually read from a question such as {birthdate}."
        birthdate: "Data nașterii, de obicei citită dintr-o întrebare precum {birthdate}."
      }
    },
    avg: {
      // [Auto-translated] "Calculates the average of numbers provided individually or in arrays."
      description: "Calculează media numerelor furnizate individual sau în tablouri.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to average."
        values: "Numere individuale sau serii de numere pentru medie."
      }
    },
    avgInArray: {
      // [Auto-translated] "Calculates the average of the numbers from a specified data field in a collection of items."
      description: "Calculează media numerelor dintr-un câmp de date specificat dintr-o colecție de elemente.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "Colecția de elemente de citit, cum ar fi răspunsul Multi-Select Matrix, Dynamic Matrix sau Dynamic Panel, referitat ca \"{orders}\".",
        // [Auto-translated] "The quoted name of the data field to average, such as a matrix column or panel question named `'quantity'`."
        valueField: "Numele citat al câmpului de date pentru medie, cum ar fi o întrebare matricială, coloană sau panou numită \"cantitate\".",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`."
        filter: "O expresie care selectează elementele după valorile câmpurilor lor, cum ar fi '{price} > 0'."
      }
    },
    count: {
      // [Auto-translated] "Counts individual values and array items together, including items in nested arrays. Skips `null` and `undefined`."
      description: "Numără valorile individuale și elementele din array împreună, inclusiv elementele din matrici imbricate. Sare peste 'null' și 'undefined'.",
      params: {
        // [Auto-translated] "Individual values or arrays of values to count."
        values: "Valori individuale sau tablouri de valori de numărat."
      }
    },
    countInArray: {
      // [Auto-translated] "Counts how many items have a nonempty value in the specified data field."
      description: "Numără câte elemente au o valoare negoală în câmpul de date specificat.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "Colecția de elemente de citit, cum ar fi răspunsul Multi-Select Matrix, Dynamic Matrix sau Dynamic Panel, referitat ca \"{orders}\".",
        // [Auto-translated] "The quoted name of the data field to check for a value, such as a matrix column or panel question named `'quantity'`."
        valueField: "Numele ghilimelat al câmpului de date pentru a verifica o valoare, cum ar fi o coloană matricială sau o întrebare pe panou numită \"cantity\".",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`."
        filter: "O expresie care selectează elementele după valorile câmpurilor lor, cum ar fi '{price} > 0'."
      }
    },
    currentDate: {
      // [Auto-translated] "Returns the current date and time."
      description: "Returnează data și ora curente."
    },
    currentYear: {
      // [Auto-translated] "Obsolete. Use the year() function instead."
      description: "Învechit. Folosiți în schimb funcția year()."
    },
    dateAdd: {
      // [Auto-translated] "Shifts a date by a given number of time units."
      description: "Schimbă o dată cu un număr dat de unități de timp.",
      params: {
        // [Auto-translated] "The date to shift."
        date: "Data de schimbare.",
        // [Auto-translated] "Number of units to add. Use a negative number to subtract."
        numberToAdd: "Numărul de unități de adăugat. Folosiți un număr negativ pentru a scăde.",
        // [Auto-translated] "Unit to add or subtract. Use 'days' (default), 'hours', 'minutes', 'seconds', 'months', or 'years'."
        interval: "Unitate de adăugat sau scăzut. Folosiți \"zile\" (implicit), \"ore\", \"minute\", \"secunde\", \"luni\" sau \"ani\"."
      }
    },
    dateDiff: {
      // [Auto-translated] "Measures the difference between two dates in the requested unit."
      description: "Măsoară diferența dintre două date în unitatea solicitată.",
      params: {
        // [Auto-translated] "The start date for the comparison."
        fromDate: "Data de începere a comparației.",
        // [Auto-translated] "The end date for the comparison."
        toDate: "Data de sfârșit pentru comparație.",
        // [Auto-translated] "Unit of the result. Use 'days' (default), 'hours', 'minutes', 'seconds', 'months', or 'years'."
        interval: "Unitatea rezultatului. Folosiți \"zile\" (implicit), \"ore\", \"minute\", \"secunde\", \"luni\" sau \"ani\"."
      }
    },
    day: {
      // [Auto-translated] "Extracts the day of the month from a date as a number from 1 to 31."
      description: "Extrage ziua lunii dintr-o dată sub formă de număr de la 1 la 31.",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "O valoare de dată, cum ar fi {startDate}. Folosește data de astăzi dacă este omisă sau este goală."
      }
    },
    diffDays: {
      // [Auto-translated] "Obsolete. Use the diffDays() function instead."
      description: "Învechit. Folosiți în schimb funcția diffDays()."
    },
    displayValue: {
      // [Auto-translated] "Looks up the display text for a question's answer."
      description: "Caută textul afișat pentru răspunsul unei întrebări.",
      params: {
        // [Auto-translated] "The quoted name of the question, such as 'q1'."
        questionName: "Numele citat al întrebării, cum ar fi \"q1\".",
        // [Auto-translated] "The answer to look up, such as a choice's stored value. Uses the current answer if omitted or empty."
        value: "Răspunsul de căutat, cum ar fi valoarea stocată a unei opțiuni. Folosește răspunsul curent dacă este omis sau gol."
      }
    },
    getComment: {
      // [Auto-translated] "Returns the comment a respondent entered for a question: the one of a given choice, or of the 'Other' item and the question comment."
      description: "Returnează comentariul introdus de un respondent pentru o întrebare: cel de la o anumită opțiune sau al elementului \"Altul\" și comentariul la întrebare.",
      params: {
        // [Auto-translated] "Quoted: 'q1'"
        questionName: "Citat: 'q1'"
      }
    },
    getDate: {
      // [Auto-translated] "Converts a value to a JavaScript Date."
      description: "Convertește o valoare într-o dată JavaScript.",
      params: {
        // [Auto-translated] "A date question's answer or a date string, such as '2026-01-15'."
        value: "Răspunsul unei întrebări legate de dată sau un șir de date, cum ar fi \"2026-01-15\"."
      }
    },
    getYear: {
      // [Auto-translated] "Obsolete. Use the year() function instead."
      description: "Învechit. Folosiți în schimb funcția year()."
    },
    hasValue: {
      // [Auto-translated] "Returns true when the survey data holds the key, even when its value is empty (\"\", null, {} or []), and false when the key is missing."
      description: "Returnează true când datele sondajului dețin cheia, chiar și atunci când valoarea acesteia este goală (\"\", null, {} sau []), și false când cheia lipsește.",
      params: {
        // [Auto-translated] "A value name or a path, quoted: 'q1', 'panel.q1', 'matrix.row1.col1'"
        name: "Un nume de valoare sau o cale, citată: 'q1', 'panel.q1', 'matrix.row1.col1'"
      }
    },
    iif: {
      // [Auto-translated] "Chooses between two values based on a condition."
      description: "Alege între două valori pe baza unei condiții.",
      params: {
        // [Auto-translated] "An expression that determines which value to return."
        condition: "O expresie care determină ce valoare să fie returnată.",
        // [Auto-translated] "The result when the condition is truthy."
        valueIfTrue: "Rezultatul este când condiția este adevărată.",
        // [Auto-translated] "The result when the condition is falsy."
        valueIfFalse: "Rezultatul când condiția este falsă."
      }
    },
    isContainerReady: {
      // [Auto-translated] "Returns true if every question in the specified page or panel passes validation."
      description: "Returnează true dacă fiecare întrebare din pagina sau panoul specificat trece validarea.",
      params: {
        // [Auto-translated] "The quoted name of the page or panel to validate, such as 'page1'."
        nameOfPanelOrPage: "Numele citat al paginii sau al panoului de validat, cum ar fi \"page1\"."
      }
    },
    isDisplayMode: {
      // [Auto-translated] "Returns true when the survey is in read-only display mode or preview mode."
      description: "Returnează true când sondajul este în modul de afișare doar pentru citire sau în modul de previzualizare."
    },
    max: {
      // [Auto-translated] "Finds the largest number among individual arguments and array items."
      description: "Găsește cel mai mare număr dintre argumente individuale și elemente din array.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to compare."
        values: "Numere individuale sau serii de numere pentru comparație."
      }
    },
    maxInArray: {
      // [Auto-translated] "Finds the largest number in a data field. Returns that number or a value from another field in the same item."
      description: "Găsește cel mai mare număr dintr-un câmp de date. Returnează acel număr sau o valoare dintr-un alt câmp din același element.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "Colecția de elemente de citit, cum ar fi răspunsul Multi-Select Matrix, Dynamic Matrix sau Dynamic Panel, referitat ca \"{orders}\".",
        // [Auto-translated] "The quoted name of the data field to compare, such as a matrix column or panel question named `'price'`."
        valueField: "Numele citat al câmpului de date de comparat, cum ar fi o coloană matricială sau o întrebare pe panou numită \"price\".",
        // [Auto-translated] "A quoted data field name or a filter expression. If you pass a field name, the result comes from the item with the largest number."
        returnFieldOrFilter: "Un nume de câmp de date între ghilimele sau o expresie de filtru. Dacă treci un nume de câmp, rezultatul provine de la elementul cu cel mai mare număr.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`. Use this parameter when `returnFieldOrFilter` specifies a data field."
        filter: "O expresie care selectează elementele după valorile câmpului lor, cum ar fi '{price} > 0'. Folosiți acest parametru când 'returnFieldOrFilter' specifică un câmp de date."
      }
    },
    min: {
      // [Auto-translated] "Finds the smallest number among individual arguments and array items."
      description: "Găsește cel mai mic număr dintre argumente individuale și elemente din tablou.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to compare."
        values: "Numere individuale sau serii de numere pentru comparație."
      }
    },
    minInArray: {
      // [Auto-translated] "Finds the smallest number in a data field. Returns that number or a value from another field in the same item."
      description: "Găsește cel mai mic număr dintr-un câmp de date. Returnează acel număr sau o valoare dintr-un alt câmp din același element.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "Colecția de elemente de citit, cum ar fi răspunsul Multi-Select Matrix, Dynamic Matrix sau Dynamic Panel, referitat ca \"{orders}\".",
        // [Auto-translated] "The quoted name of the data field to compare, such as a matrix column or panel question named `'price'`."
        valueField: "Numele citat al câmpului de date de comparat, cum ar fi o coloană matricială sau o întrebare pe panou numită \"price\".",
        // [Auto-translated] "A quoted data field name or a filter expression. If you pass a field name, the result comes from the item with the smallest number."
        returnFieldOrFilter: "Un nume de câmp de date între ghilimele sau o expresie de filtru. Dacă treci un nume de câmp, rezultatul provine de la elementul cu cel mai mic număr.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`. Use this parameter when `returnFieldOrFilter` specifies a data field."
        filter: "O expresie care selectează elementele după valorile câmpului lor, cum ar fi '{price} > 0'. Folosiți acest parametru când 'returnFieldOrFilter' specifică un câmp de date."
      }
    },
    month: {
      // [Auto-translated] "Extracts the month from a date as a number from 1 (January) to 12 (December)."
      description: "Extrage luna dintr-o dată ca număr de la 1 (ianuarie) la 12 (decembrie).",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "O valoare de dată, cum ar fi {startDate}. Folosește data de astăzi dacă este omisă sau este goală."
      }
    },
    propertyValue: {
      // [Auto-translated] "Obsolete. Use a property reference such as `{$q1.visible}` instead."
      description: "Învechit. Folosiți o referință de proprietate precum '$q 1.visible}' în schimb.",
      params: {
        // [Auto-translated] "The quoted name of the question, such as 'q1'."
        questionName: "Numele citat al întrebării, cum ar fi \"q1\".",
        // [Auto-translated] "The quoted name of the property to read, such as 'visible'."
        propertyName: "Numele citat al proprietății de citat, cum ar fi \"vizibil\"."
      }
    },
    round: {
      // [Auto-translated] "Rounds a number to the nearest value at the specified precision."
      description: "Rotunjește un număr la cea mai apropiată valoare la precizia specificată.",
      params: {
        // [Auto-translated] "The number to round."
        num: "Numărul de rotunjit.",
        // [Auto-translated] "Number of decimal places. Defaults to 0 for rounding to a whole number."
        precision: "Numărul de zecimale. Se face la 0 pentru rotunjire la un număr întreg."
      }
    },
    substring: {
      // [Auto-translated] "Extracts a portion of text using zero-based character positions."
      description: "Extrage o porțiune de text folosind poziții de caractere bazate pe zero.",
      params: {
        // [Auto-translated] "The text to extract from. Numbers are converted to strings before characters are extracted."
        text: "Textul din care să extragi. Numerele sunt convertite în șiruri înainte de extragerea caracterelor.",
        // [Auto-translated] "Zero-based position of the first character to include."
        start: "Poziția bazată pe zero a primului caracter care trebuie inclus.",
        // [Auto-translated] "Zero-based position of the first character to leave out. Defaults to the end of the text."
        end: "Poziția bazată pe zero a primului caracter care trebuie omisit. Implicit este la sfârșitul textului."
      }
    },
    sum: {
      // [Auto-translated] "Adds numbers from individual arguments and arrays, including nested arrays."
      description: "Adaugă numere din argumente și tablouri individuale, inclusiv matrici imbricate.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to add."
        values: "Numere individuale sau tablouri de numere de adăugat."
      }
    },
    sumInArray: {
      // [Auto-translated] "Adds the numbers from a specified data field in a collection of items."
      description: "Adaugă numerele dintr-un câmp de date specificat într-o colecție de elemente.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "Colecția de elemente de citit, cum ar fi răspunsul Multi-Select Matrix, Dynamic Matrix sau Dynamic Panel, referitat ca \"{orders}\".",
        // [Auto-translated] "The quoted name of the data field to sum, such as a matrix column or panel question named `'total'`."
        dataFieldName: "Numele citat al câmpului de date care trebuie sumat, cum ar fi o întrebare matricială, coloană sau panou numită \"total\".",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`."
        filter: "O expresie care selectează elementele după valorile câmpurilor lor, cum ar fi '{price} > 0'."
      }
    },
    today: {
      // [Auto-translated] "Returns today's date with the time set to `00:00:00.000`. You can add or subtract days."
      description: "Returnează data de astăzi cu ora setată la '00:00:00.000'. Puteți adăuga sau scădea zile.",
      params: {
        // [Auto-translated] "Days to shift from today. Defaults to 0. Use -1 for yesterday."
        daysToAdd: "Zile pentru trecerea de azi. Implicit este 0. Folosiți -1 pentru ieri."
      }
    },
    trunc: {
      // [Auto-translated] "Discards digits beyond the specified number of decimal places."
      description: "Elimină cifrele dincolo de numărul specificat de zecimale.",
      params: {
        // [Auto-translated] "The number to truncate."
        num: "Numărul de truncat.",
        // [Auto-translated] "Number of decimal places to keep. Defaults to 0 to keep only the integer part."
        precision: "Numărul de zecimale de păstrat. Implicit este 0 pentru a păstra doar partea cu numerul întreg."
      }
    },
    weekday: {
      // [Auto-translated] "Extracts the day of the week from a date as a number from 0 (Sunday) to 6 (Saturday)."
      description: "Extrage ziua săptămânii dintr-o dată sub formă de număr de la 0 (duminică) la 6 (sâmbătă).",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "O valoare de dată, cum ar fi {startDate}. Folosește data de astăzi dacă este omisă sau este goală."
      }
    },
    year: {
      // [Auto-translated] "Extracts the calendar year from a date."
      description: "Extrage anul calendaristic dintr-o dată.",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "O valoare de dată, cum ar fi {startDate}. Folosește data de astăzi dacă este omisă sau este goală."
      }
    }
  }
};

setupLocale({ localeCode: "ro", strings: roStrings });