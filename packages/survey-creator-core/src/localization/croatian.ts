import { setupLocale } from "survey-creator-core";

export var hrStrings = {
  // survey templates
  survey: {
    // "Duplicate"
    duplicate: "Duplikata"
  },
  // Creator tabs
  tabs: {
    // "Preview"
    preview: "Ispitna anketa",
    // "Themes"
    theme: "Teme",
    // "Translations"
    translation: "Prijevod",
    // "Designer"
    designer: "Dizajner ankete",
    // "JSON Editor"
    json: "JSON urednik",
    // "Logic"
    logic: "Logika ankete"
  },
  // Question types
  qt: {
    // "Default"
    default: "Zadani",
    // "Checkboxes"
    checkbox: "Ček",
    // "Long Text"
    comment: "Komentar",
    // [Auto-translated] "Rich Text"
    richtext: "Bogati tekst",
    // "Image Picker"
    imagepicker: "Berač slika",
    // [Auto-translated] "Ranking"
    ranking: "Rangiranje",
    // "Image"
    image: "Slike",
    // "Dropdown"
    dropdown: "Padajući",
    // [Auto-translated] "Multi-Select Dropdown"
    tagbox: "Padajući izbornik s višestrukim odabirom",
    // "File Upload"
    file: "Datoteku",
    // "HTML"
    html: "Html",
    // "Single-Select Matrix"
    matrix: "Matrica (jedan izbor)",
    // "Multi-Select Matrix"
    matrixdropdown: "Matrica (višestruki izbor)",
    // "Dynamic Matrix"
    matrixdynamic: "Matrica (dinamički redovi)",
    // "Multiple Textboxes"
    multipletext: "Više teksta",
    // "Panel"
    panel: "Ploča",
    // "Dynamic Panel"
    paneldynamic: "Ploča (dinamički paneli)",
    // "Radio Button Group"
    radiogroup: "Radiogrupa",
    // "Rating Scale"
    rating: "Ocjena",
    // [Auto-translated] "Slider"
    slider: "Klizač",
    // "Single-Line Input"
    text: "Jedan ulaz",
    // "Yes/No (Boolean)"
    boolean: "Booleova",
    // "Expression (read-only)"
    expression: "Izraz (samo za čitanje)",
    // "Signature"
    signaturepad: "Jastučić za potpis",
    // [Auto-translated] "Filter"
    filter: "Filtriraj",
    // [Auto-translated] "Button Group"
    buttongroup: "Grupa gumba"
  },
  toolboxCategories: {
    // "General"
    general: "Općenito",
    // "Choice Questions"
    choice: "Pitanja o izboru",
    // "Text Input Questions"
    text: "Pitanja o unosu teksta",
    // "Containers"
    containers: "Kontejnere",
    // "Matrix Questions"
    matrix: "Matrična pitanja",
    // "Misc"
    misc: "Ostalo"
  },
  // Strings in SurveyJS Creator
  ed: {
    // "Default ({0})"
    defaultLocale: "Zadani ({0})",
    // "Settings"
    settings: "Postavke ankete",
    // "Open settings"
    settingsTooltip: "Otvaranje postavki ankete",
    // [Auto-translated] "Survey Settings"
    surveySettings: "Postavke upitnika",
    // [Auto-translated] "Survey settings"
    surveySettingsTooltip: "Postavke upitnika",
    // [Auto-translated] "Theme Settings"
    themeSettings: "Postavke teme",
    // [Auto-translated] "Theme settings"
    themeSettingsTooltip: "Postavke teme",
    // [Auto-translated] "Creator Settings"
    creatorSettingTitle: "Postavke autora",
    // "Show Panel"
    showPanel: "Pokaži ploču",
    // "Hide Panel"
    hidePanel: "Sakrij ploču",
    // [Auto-translated] "Select previous"
    prevSelected: "Odaberi prethodno",
    // [Auto-translated] "Select next"
    nextSelected: "Odaberi sljedeće",
    // [Auto-translated] "Focus previous"
    prevFocus: "Fokusiraj prethodno",
    // [Auto-translated] "Focus next"
    nextFocus: "Usredotoči se sljedeće",
    // [Auto-translated] "Survey"
    surveyTypeName: "Anketa",
    // [Auto-translated] "Page"
    pageTypeName: "Stranica",
    // "page"
    newPageName: "stranica",
    // "question"
    newQuestionName: "pitanje",
    // "panel"
    newPanelName: "ploča",
    // "Preview Survey Again"
    testSurveyAgain: "Ponovno probna anketa",
    // "You had to navigate to"
    navigateToMsg: "Morao si navigirati do:",
    // "Save Survey"
    saveSurvey: "Spremi anketu",
    // "Save Survey"
    saveSurveyTooltip: "Spremi anketu",
    // [Auto-translated] "Save Theme"
    saveTheme: "Spremi temu",
    // [Auto-translated] "Save Theme"
    saveThemeTooltip: "Spremi temu",
    // [Auto-translated] "Hide errors"
    jsonHideErrors: "Sakrij pogreške",
    // [Auto-translated] "Show errors"
    jsonShowErrors: "Pokaži pogreške",
    // [Auto-translated] "Fix error"
    jsonFixError: "Ispravak pogreške",
    // [Auto-translated] "The survey JSON must be an object."
    jsonRootNotObject: "Survey JSON mora biti objekt.",
    // "Undo"
    undo: "Poništiti",
    // "Redo"
    redo: "Ponoviti",
    // [Auto-translated] "Expand"
    expandTooltip: "Proširiti",
    // [Auto-translated] "Collapse"
    collapseTooltip: "Kolaps",
    // "Expand All"
    expandAllTooltip: "Proširi sve",
    // "Collapse All"
    collapseAllTooltip: "Sažmi sve",
    // [Auto-translated] "Zoom In"
    zoomInTooltip: "Zumiranje",
    // [Auto-translated] "Zoom to 100%"
    zoom100Tooltip: "Zumiranje na 100%",
    // [Auto-translated] "Zoom Out"
    zoomOutTooltip: "Smanji",
    // [Auto-translated] "Lock expand/collapse state for questions"
    lockQuestionsTooltip: "Zaključavanje stanja proširenja/sažimanja za pitanja",
    // [Auto-translated] "Show more"
    showMoreChoices: "Pokaži više",
    // [Auto-translated] "Show less"
    showLessChoices: "Pokaži manje",
    // [Auto-translated] "Unknown function: \"{0}\"."
    expressionUnknownFunction: "Nepoznata funkcija: \"{0}\".",
    // [Auto-translated] "Unknown functions: \"{0}\"."
    expressionUnknownFunctions: "Nepoznate funkcije: \"{0}\".",
    // [Auto-translated] "Unknown variable: \"{0}\"."
    expressionUnknownVariable: "Nepoznata varijabla: \"{0}\".",
    // [Auto-translated] "Unknown variables: \"{0}\"."
    expressionUnknownVariables: "Nepoznate varijable: \"{0}\".",
    // [Auto-translated] "Syntax error."
    expressionSyntaxError: "Sintaksna pogreška.",
    // [Auto-translated] "Semantic error."
    expressionSemanticsError: "Semantička pogreška.",
    // [Auto-translated] "Did you mean {0}?"
    expressionDidYouMean: "Jesi li mislio {0}?",
    // [Auto-translated] "Insert question or variable"
    expressionInsertVariable: "Umetnite pitanje ili varijablu",
    // [Auto-translated] "Insert function"
    expressionInsertFunction: "Funkcija umetanja",
    // [Auto-translated] "Type to search..."
    expressionPickerSearchPlaceholder: "Upišite za pretraživanje...",
    // [Auto-translated] "Suggestions"
    expressionSuggestions: "Prijedlozi",
    // [Auto-translated] "Returns: {0}"
    expressionFunctionReturns: "Povrati: {0}", // {0} the function's return type
    // [Auto-translated] "Show details"
    expressionShowDetails: "Prikaži detalje",
    // [Auto-translated] "Hide details"
    expressionHideDetails: "Sakrij detalje",
    // "Toolbox"
    toolbox: "Alatni okvir",
    // [Auto-translated] "Search"
    toolboxSearch: "Pretraživanje",
    // [Auto-translated] "Type to search..."
    toolboxFilteredTextPlaceholder: "Upišite za pretraživanje...",
    // [Auto-translated] "No results found"
    toolboxNoResultsFound: "Nisu pronađeni rezultati",
    // [Auto-translated] "No properties to display"
    propertyGridEmptySurveyText: "Nema svojstava za prikaz",
    // [Auto-translated] "Type to search..."
    propertyGridFilteredTextPlaceholder: "Upišite za pretraživanje...",
    // [Auto-translated] "No results found"
    propertyGridNoResultsFound: "Nisu pronađeni rezultati",
    // [Auto-translated] "Start configuring your form"
    propertyGridPlaceholderTitle: "Počnite konfigurirati svoj obrazac",
    // [Auto-translated] "Click any category icon to explore survey settings. Additional settings will become available once you add a survey element to the design surface."
    propertyGridPlaceholderDescription: "Kliknite bilo koju ikonu kategorije da biste istražili postavke upitnika. Dodatne postavke postat će dostupne nakon što dodate element upitnika na površinu dizajna.",
    // "Survey Results "
    surveyResults: "Rezultat ankete: ",
    // "As Table"
    surveyResultsTable: "Kao tablica",
    // "As JSON"
    surveyResultsJson: "Kao JSON",
    // "Question Title"
    resultsTitle: "Naslov pitanja",
    // "Question Name"
    resultsName: "Naziv pitanja",
    // "Answer Value"
    resultsValue: "Vrijednost odgovora",
    // "Display Value"
    resultsDisplayValue: "Vrijednost prikaza",
    // "Modified"
    modified: "Izmjena",
    // "Saving"
    saving: "Spremanje",
    // "Saved"
    saved: "Spremiti",
    // "Error! Editor content is not saved."
    saveError: "Pogreška! Sadržaj urednika nije spremljen.",
    // [Auto-translated] "Theme Settings"
    themePropertyGridTitle: "Postavke teme",
    // [Auto-translated] "Add Language"
    addLanguageTooltip: "Dodavanje jezika",
    // [Auto-translated] "Languages"
    translationLanguages: "Jezici",
    // [Auto-translated] "Are you certain you wish to delete all strings for this language?"
    translationDeleteLanguage: "Jeste li sigurni da želite izbrisati sve nizove za ovaj jezik?",
    // "Select language to translate"
    translationAddLanguage: "Odaberite jezik za prevođenje",
    // "All Strings"
    translationShowAllStrings: "Pokažite sve žice",
    // [Auto-translated] "Used Strings Only"
    translationShowUsedStringsOnly: "Samo korišteni nizovi",
    // [Auto-translated] "Used Strings"
    translationUsedStrings: "Korišteni stringovi",
    // [Auto-translated] "Strings to show"
    translationStringsFilter: "Nizovi za prikaz",
    // "All Pages"
    translationShowAllPages: "Pokažite sve stranice",
    // "No strings to translate. Please change the filter."
    translationNoStrings: "Nema žica za prevođenje. Promijenite filtar.",
    // "Export to CSV"
    translationExportToSCVButton: "Izvoz u CSV",
    // "Import from CSV"
    translationImportFromSCVButton: "Uvoz iz CSV",
    // [Auto-translated] "Auto-translate All"
    translateUsigAI: "Automatski prevedi sve",
    // [Auto-translated] "Translate from: "
    translateUsigAIFrom: "Prevedi iz: ",
    // [Auto-translated] "Translate remaining strings"
    translateRemainingStrings: "Prevedite preostale stringove",
    // [Auto-translated] "Untranslated strings"
    translationDialogTitle: "Neprevedeni nizovi",
    // "Merge {0} with default locale"
    translationMergeLocaleWithDefault: "Spajanje {0} sa zadanim lokalomwith default locale.",
    // [Auto-translated] "Translation..."
    translationPlaceHolder: "Prevođenje...",
    // [Auto-translated] "Source: "
    translationSource: "Izvor: ",
    // [Auto-translated] "Target: "
    translationTarget: "Cilj: ",
    // [Auto-translated] "Element"
    translationColumnElement: "Element",
    // [Auto-translated] "String"
    translationColumnString: "String",
    // [Auto-translated] "Source language"
    translationSourceLanguage: "Izvorni jezik",
    // [Auto-translated] "Target language"
    translationTargetLanguage: "Ciljani jezik",
    // [Auto-translated] "{0} of {1} strings translated"
    translationProgress: "{0} {1} prevedenih žica",
    // [Auto-translated] "Are you certain you wish to delete all translated strings for the selected language?"
    translationClearProgress: "Jeste li sigurni da želite izbrisati sve prevedene nizove za odabrani jezik?",
    // [Auto-translated] "Form"
    translationSideBySideViewForm: "Oblik",
    // [Auto-translated] "Grid"
    translationSideBySideViewGrid: "Mreža",
    // [Auto-translated] "View"
    translationView: "Pogled",
    // [Auto-translated] "Translate Manually"
    translationTranslateManually: "Prevedi ručno",
    // [Auto-translated] "Clear All"
    translationClearAll: "Očisti sve",
    // [Auto-translated] "Clear all translations for {0}?"
    translationClearAllTitle: "Očistiti sve prijevode za {0}?",
    // [Auto-translated] "You can restore these translations with Undo."
    translationClearAllMessage: "Ove prijevode možete vratiti pomoću naredbe „Poništiti”.",
    // [Auto-translated] "Actions"
    translationActions: "Akcije",
    // [Auto-translated] "Download as CSV"
    translationDownloadCSV: "Preuzmi kao CSV",
    // [Auto-translated] "Translate strings"
    translateStrings: "Prevedite stringove",
    // [Auto-translated] "Survey Strings"
    translationSurveyStrings: "Nizovi pregleda",
    // [Auto-translated] "No strings to translate"
    translationStateNothingToTranslate: "Nema niza za prevođenje",
    // [Auto-translated] "All strings are translated"
    translationStateAllTranslated: "Svi nizovi su prevedeni",
    // [Auto-translated] "{0} strings are not translated"
    translationStateUntranslated: "{0} stringovi se ne prevode",
    // [Auto-translated] "YouTube links are not supported."
    translationYouTubeNotSupported: "YouTube veze nisu podržane.",
    // [Auto-translated] "Export"
    themeExportButton: "Izvoz",
    // [Auto-translated] "Import"
    themeImportButton: "Uvoz",
    // [Auto-translated] "Export"
    surveyJsonExportButton: "Izvoz",
    // [Auto-translated] "Import"
    surveyJsonImportButton: "Uvoz",
    // [Auto-translated] "Copy to clipboard"
    surveyJsonCopyButton: "Kopiraj u međuspremnik",
    // [Auto-translated] "Format JSON"
    surveyJsonFormatButton: "Format JSON",
    // [Auto-translated] "Reset theme settings to default"
    themeResetButton: "Vraćanje zadanih postavki teme na zadano",
    // [Auto-translated] "Do you really want to reset the theme? All your customizations will be lost."
    themeResetConfirmation: "Želite li zaista resetirati temu? Sve prilagodbe bit će izgubljene.",
    // [Auto-translated] "Yes, reset the theme"
    themeResetConfirmationOk: "Da, resetirajte temu",
    // "Add Question"
    addNewQuestion: "Dodaj pitanje",
    // [Auto-translated] "Select question type"
    selectQuestionType: "Odaberite vrstu pitanja",
    // "Select page..."
    selectPage: "Odaberite stranicu...",
    // [Auto-translated] "Choices are copied from"
    carryForwardChoicesCopied: "Odabiri se kopiraju iz",
    // [Auto-translated] "Choices are loaded from a web service."
    choicesLoadedFromWebText: "Izbori se učitavaju s web-usluge.",
    // [Auto-translated] "Go to settings"
    choicesLoadedFromWebLinkText: "Idi na postavke",
    // [Auto-translated] "Preview of loaded choice options"
    choicesLoadedFromWebPreviewTitle: "Pretpregled učitanih mogućnosti izbora",
    // [Auto-translated] "Edit expression"
    expressionBannerLinkText: "Izraz uređivanja",
    // [Auto-translated] "HTML content will be here."
    htmlPlaceHolder: "HTML sadržaj će biti ovdje.",
    // [Auto-translated] "Drop a question from the toolbox here."
    panelPlaceHolder: "Ovdje ispustite pitanje iz kutije s alatima.",
    // [Auto-translated] "The survey is empty. Drag an element from the toolbox or click the button below."
    surveyPlaceHolder: "Anketa je prazna. Povucite element iz alatnog okvira ili kliknite donji gumb.",
    // [Auto-translated] "The page is empty. Drag an element from the toolbox or click the button below."
    pagePlaceHolder: "Stranica je prazna. Povucite element iz alatnog okvira ili kliknite donji gumb.",
    // [Auto-translated] "Drag and drop an image here or click the button below and choose an image to upload"
    imagePlaceHolder: "Povucite i ispustite sliku ovdje ili kliknite donji gumb i odaberite sliku koju želite prenijeti",
    // "Click the \"Add Question\" button below to start creating your form."
    surveyPlaceHolderMobile: "Kliknite donji gumb \"Dodaj pitanje\" da biste započeli stvaranje obrasca.",
    // [Auto-translated] "Your form is empty"
    surveyPlaceholderTitle: "Obrazac je prazan",
    // [Auto-translated] "Your form is empty"
    surveyPlaceholderTitleMobile: "Obrazac je prazan",
    // [Auto-translated] "Drag an element from the toolbox or click the button below."
    surveyPlaceholderDescription: "Povucite element iz okvira s alatima ili kliknite gumb ispod.",
    // [Auto-translated] "Drag an element from the toolbox or click the button below."
    surveyPlaceholderDescriptionMobile: "Povucite element iz okvira s alatima ili kliknite gumb ispod.",
    // [Auto-translated] "No preview"
    previewPlaceholderTitle: "Nema pregleda",
    // [Auto-translated] "No preview"
    previewPlaceholderTitleMobile: "Nema pregleda",
    // [Auto-translated] "The survey doesn't contain any visible elements."
    previewPlaceholderDescription: "Anketa ne sadrži vidljive elemente.",
    // [Auto-translated] "The survey doesn't contain any visible elements."
    previewPlaceholderDescriptionMobile: "Anketa ne sadrži vidljive elemente.",
    // [Auto-translated] "No strings to translate"
    translationsPlaceholderTitle: "Nema obaveza za prevođenje",
    // [Auto-translated] "No strings to translate"
    translationsPlaceholderTitleMobile: "Nema obaveza za prevođenje",
    // [Auto-translated] "Add elements to your form or change the strings filter in the toolbar."
    translationsPlaceholderDescription: "Dodajte elemente u obrazac ili promijenite filtar nizova na alatnoj traci.",
    // [Auto-translated] "Add elements to your form or change the strings filter in the toolbar."
    translationsPlaceholderDescriptionMobile: "Dodajte elemente u obrazac ili promijenite filtar nizova na alatnoj traci.",
    // "Click the \"Add Question\" button below to add a new element to the page."
    pagePlaceHolderMobile: "Kliknite donji gumb \"Dodaj pitanje\" da biste na stranicu dodali novi element.",
    // "Click the \"Add Question\" button below to add a new element to the panel."
    panelPlaceHolderMobile: "Kliknite donji gumb \"Dodaj pitanje\" da biste na ploču dodali novi element.",
    // [Auto-translated] "Click the button below and choose an image to upload"
    imagePlaceHolderMobile: "Kliknite donji gumb i odaberite sliku koju želite prenijeti",
    // [Auto-translated] "Choose Image"
    imageChooseImage: "Odabir slike",
    // [Auto-translated] "Add {0}"
    addNewTypeQuestion: "Dodaj {0}", // {0} is localizable question type
    // [Auto-translated] "[LOGO]"
    chooseLogoPlaceholder: "[LOGO]",
    // [Auto-translated] "Upload logo"
    chooseLogoAriaLabel: "Upload logo",
    // [Auto-translated] "Item "
    choices_Item: "Stavka ",
    // [Auto-translated] "Select a file"
    selectFile: "Odabir datoteke",
    // [Auto-translated] "Remove the file"
    removeFile: "Uklanjanje datoteke",
    lg: {
      // [Auto-translated] "Add New Rule"
      addNewItem: "Dodaj novo pravilo",
      // [Auto-translated] "Create a rule to customize the flow of the survey."
      empty_tab: "Stvorite pravilo za prilagodbu tijeka upitnika.",
      // [Auto-translated] "No logical rules"
      logicPlaceholderTitle: "Nema logičkih pravila",
      // [Auto-translated] "No logical rules"
      logicPlaceholderTitleMobile: "Nema logičkih pravila",
      // [Auto-translated] "Create a rule to customize the flow of the survey."
      logicPlaceholderDescription: "Stvorite pravilo za prilagodbu tijeka upitnika.",
      // [Auto-translated] "Create a rule to customize the flow of the survey."
      logicPlaceholderDescriptionMobile: "Stvorite pravilo za prilagodbu tijeka upitnika.",
      // "Show/hide page"
      page_visibilityName: "Vidljivost stranice",
      // [Auto-translated] "Enable/disable page"
      page_enableName: "Omogući/onemogući stranicu",
      // [Auto-translated] "Make page required"
      page_requireName: "Učini stranicu obaveznom",
      // "Show/hide panel"
      panel_visibilityName: "Vidljivost panela",
      // "Enable/disable panel"
      panel_enableName: "Omogući/onemogući panel",
      // [Auto-translated] "Make panel required"
      panel_requireName: "Potrebna je ploča za izradu",
      // "Show/hide question"
      question_visibilityName: "Vidljivost pitanja",
      // "Enable/disable question"
      question_enableName: "Pitanje omogućuje/onesposobljava",
      // "Make question required"
      question_requireName: "Pitanje nije obavezno",
      // [Auto-translated] "Reset question value"
      question_resetValueName: "Vrati izvornu vrijednost pitanja",
      // [Auto-translated] "Set question value"
      question_setValueName: "Postavljanje vrijednosti pitanja",
      // [Auto-translated] "Show/hide column"
      column_visibilityName: "Prikaži/sakrij stupac",
      // [Auto-translated] "Enable/disable column"
      column_enableName: "Stupac Omogući/onemogući",
      // [Auto-translated] "Make column required"
      column_requireName: "Učini stupac obaveznim",
      // [Auto-translated] "Reset column value"
      column_resetValueName: "Vraćanje izvorne vrijednosti stupca",
      // [Auto-translated] "Set column value"
      column_setValueName: "Postavljanje vrijednosti stupca",
      // "Complete survey"
      trigger_completeName: "Potpuna anketa",
      // "Set answer"
      trigger_setvalueName: "Postavite vrijednost pitanja",
      // "Copy answer"
      trigger_copyvalueName: "Kopiranje vrijednosti pitanja",
      // "Skip to question"
      trigger_skipName: "Prijeđite na pitanje",
      // "Run expression"
      trigger_runExpressionName: "Pokretanje prilagođenog izraza",
      // "Set \"Thank You\" page markup"
      completedHtmlOnConditionName: "Prilagođeni 'Thank you page' tekst",
      // "Make the page visible when the logical expression evaluates to true. Otherwise, keep the page invisible."
      page_visibilityDescription: "Učinite stranicu vidljivom kada se logička ekspresija vrati istinitom. Inače neka bude nevidljivo.",
      // "Make the page visible when the logical expression evaluates to true. Otherwise, keep the panel invisible."
      panel_visibilityDescription: "Učinite ploču vidljivom kada se logička ekspresija vrati istinitom. Inače ga držati nevidljivim.",
      // "Make the panel and all elements inside it enabled when the logical expression evaluates to true. Otherwise, keep them disabled."
      panel_enableDescription: "Učinite ploču i sve elemente unutar nje omogućite kada se logička ekspresija vrati istinita. Inače ih držite onesposobljenima.",
      // "Make the question visible when the logical expression evaluates to true. Otherwise, keep the question invisible."
      question_visibilityDescription: "Učinite pitanje vidljivim kada se logička ekspresija vrati istinita. Inače ga držati nevidljivim.",
      // "Make the question enabled when the logical expression evaluates to true. Otherwise, keep the question disabled."
      question_enableDescription: "Omogućite pitanje kada se logička ekspresija vrati istinita. Inače ga držati onemogućen.",
      // "Question becomes required when the logical expression evaluates to true."
      question_requireDescription: "Pitanje postaje potrebno kada se logička ekspresija vrati istinita.",
      // "When the logical expression evaluates to true, the survey ends, and the respondent sees the \"Thank you\" page."
      trigger_completeDescription: "Kada se logička ekspresija vrati istinita, anketa postaje dovršena i krajnji korisnik vidi 'Thank you page'.",
      // "When question values used in the logical expression are changed, and the expression evaluates to true, the specified value is assigned to the selected question."
      trigger_setvalueDescription: "Kada se vrijednosti pitanja, koje se koriste u logičkom izrazu, mijenjaju i logička ekspresija se vraća istinita, tada se vrijednost postavlja na odabrano pitanje.",
      // "When question values used in the logical expression are changed, and the expression evaluates to true, the value of the selected question is copied to another question."
      trigger_copyvalueDescription: "Kada se vrijednosti pitanja, koje se koriste u logičkoj ekspresiji, mijenjaju i logička ekspresija se vraća istinita, tada se vrijednost jednog odabranog pitanja kopira na drugo odabrano pitanje.",
      // "When the logical expression evaluates to true, the survey focuses/jumps to the selected question."
      trigger_skipDescription: "Kada se logička ekspresija vrati istinita, anketa preskače na / fokusira odabrano pitanje.",
      // "When the logical expression evaluates to true, the survey evaluates another expression. Optionally, the result of the latter expression can be assigned as a value to the selected question"
      trigger_runExpressionDescription: "Kada se logička ekspresija vrati istinita, tada se izvodi prilagođeni izraz. Taj rezultat izraza možete neobavezno postaviti u odabrano pitanje.",
      // "If the logical expression evaluates to true, the \"Thank You\" page displays the specified content."
      completedHtmlOnConditionDescription: "Ako se logička ekspresija vrati istinita, zadani tekst za 'Thank you page' mijenja se u zadani.",
      // [Auto-translated] "New rule"
      itemEmptyExpressionText: "Novo pravilo",
      // "make page {0} visible"
      page_visibilityText: "Učinite stranicu {0} vidljivom", // {0} page name
      // "make panel {0} visible"
      panel_visibilityText: "Učinite ploču {0} vidljivom", // {0} panel name
      // "make panel {0} enable"
      panel_enableText: "Omogući panel x {0}", // {0} panel name
      // "make question {0} visible"
      question_visibilityText: "Učinite pitanje {0} vidljivim", // {0} question name
      // "make question {0} enable"
      question_enableText: "Omogući pitanje {0}", // {0} question name
      // "make question {0} required"
      question_requireText: "Neka pitanje {0} bude potrebno", // {0} question name
      // [Auto-translated] "reset value for question: {0}"
      question_resetValueText: "Vrati izvornu vrijednost za pitanje: {0}", // {0} question name.
      // [Auto-translated] "assign value: {1} to question: {0}"
      question_setValueText: "Dodijeli vrijednost: {1} pitanje: {0}", // {0} question name and {1} setValueExpression
      // [Auto-translated] "make column {0} of question {1} visible"
      column_visibilityText: "učiniti stupac {0} pitanja vidljivim {1}", // {0} column name, {1} question name
      // [Auto-translated] "make column {0} of question {1} enable"
      column_enableText: "{1} omogućivanje stupca {0} pitanja", // {0} column name, {1} question name
      // [Auto-translated] "make column {0} of question {1} required"
      column_requireText: "Učinite stupac {0} pitanja {1} potrebnim", // {0} column name, {1} question name
      // [Auto-translated] "reset cell value for column: {0}"
      column_resetValueText: "Vrati izvornu vrijednost ćelije za stupac: {0}", // {0} column name
      // [Auto-translated] "assign cell value: {1} to column: {0}"
      column_setValueText: "Dodijeli vrijednost ćelije: {1} stupcu: {0}", // {0} column name and {1} setValueExpression
      // [Auto-translated] "An expression whose result will be assigned to the target question."
      setValueExpressionPlaceholder: "Izraz čiji će rezultat biti dodijeljen ciljnom pitanju.",
      // [Auto-translated] "Enter a value..."
      calculatedValuePlaceholder: "Unesite vrijednost...",
      // "survey becomes completed"
      trigger_completeText: "Anketa se dovrša",
      // "set into question: {0} value {1}"
      trigger_setvalueText: "Postavljeno u pitanje: {0} vrijednost {1}", // {0} question name, {1} setValue
      // [Auto-translated] "clear question value: {0}"
      trigger_setvalueEmptyText: "Očisti vrijednost pitanja: {0}", // {0} question name
      // "copy into question: {0} value from question {1}"
      trigger_copyvalueText: "Kopirajte u pitanje: {0} vrijednost od pitanja {1}", // {0} and {1} question names
      // "survey skip to the question {0}"
      trigger_skipText: "Anketa preskače na pitanje {0}", // {0} question name
      // "run expression: '{0}'"
      trigger_runExpressionText1: "Pokretanje izraza: '{0}'", // {0} the expression
      // " and set its result into question: {0}"
      trigger_runExpressionText2: " i dovela u pitanje svoj rezultat: {0}", // {0} question name
      // "show custom text for the \"Thank You\" page."
      completedHtmlOnConditionText: "Prikazati prilagođeni tekst za 'Thank you page'.",
      // [Auto-translated] "All Questions"
      showAllQuestions: "Sva pitanja",
      // [Auto-translated] "All Action Types"
      showAllActionTypes: "Sve vrste akcija",
      // "Condition(s)"
      conditions: "Stanje/Stanja",
      // "Action(s)"
      actions: "Akcije",
      // "Define action(s)"
      actionsEditorTitle: "Definiranje radnji",
      // "Delete Action"
      deleteAction: "Brisanje radnje",
      // "Add Action"
      addNewAction: "Dodavanje nove akcije",
      // "Select action..."
      selectedActionCaption: "Odaberite radnju za dodavanje...",
      // "The logic expression is empty or invalid. Please correct it."
      expressionInvalid: "Logička ekspresija je prazna ili nevažeća. Molim vas, ispravite to.",
      // "Please fix issues in your action(s)."
      actionInvalid: "Molimo vas da riješite probleme u svojoj akciji.",
      // [Auto-translated] "Logical rules are incomplete"
      uncompletedRule_title: "Logička pravila nisu potpuna",
      // [Auto-translated] "You have not completed some of the logical rules. If you leave the tab now, the changes will be lost. Do you still want to leave the tab without completing the changes?"
      uncompletedRule_text: "Niste dovršili neka logička pravila. Ako sada napustite karticu, promjene će se izgubiti. Želite li ipak napustiti karticu bez dovršetka promjena?",
      // [Auto-translated] "Yes"
      uncompletedRule_apply: "Da",
      // [Auto-translated] "No, I want to complete the rules"
      uncompletedRule_cancel: "Ne, želim ispuniti pravila."
    }
  },
  // Host application variables
  vp: {
    // [Auto-translated] "Variable preset"
    selectorTitle: "Predskup varijabli",
    // [Auto-translated] "None"
    noPreset: "Nema",
    // [Auto-translated] "View variable values"
    view: "Prikaži vrijednosti varijabli",
    // [Auto-translated] "Variable values"
    viewTitle: "Vrijednosti varijabli",
    // [Auto-translated] "Manage presets"
    edit: "Upravljanje presetima",
    // [Auto-translated] "Variable Presets"
    editorTitle: "Predpostavke varijabli",
    // [Auto-translated] "Preset"
    presetName: "Preset",
    // [Auto-translated] "Description"
    presetDescription: "Opis",
    // [Auto-translated] "Add preset"
    addPreset: "Dodaj preset",
    // [Auto-translated] "New preset"
    newPresetName: "Novi preset",
    // [Auto-translated] "Delete preset"
    deletePreset: "Izbriši preset",
    // [Auto-translated] "Back"
    back: "Natrag",
    // [Auto-translated] "A preset with this name already exists"
    presetNameIsNotUnique: "Preset s ovim imenom već postoji",
    // [Auto-translated] "Enter a preset name"
    presetNameIsEmpty: "Unesite unaprijed postavljeno ime",
    // [Auto-translated] "Preset"
    listNameColumn: "Preset",
    // [Auto-translated] "Description"
    listDescriptionColumn: "Opis"
  },
  // AI assistant for expressions and conditions
  aiex: {
    // [Auto-translated] "Expression Assistant"
    title: "Asistent za izraze",
    // [Auto-translated] "Write with AI"
    actionTitle: "Pišite s umjetnom inteligencijom",
    // [Auto-translated] "Describe what the expression should do"
    promptTitle: "Opišite što izraz treba učiniti",
    // [Auto-translated] "For example: show this question when the respondent is 18 or older"
    promptPlaceholder: "Na primjer: pokažite ovo pitanje kada je ispitanik stariji od 18 godina",
    // [Auto-translated] "Describe the condition in words"
    promptLineTitle: "Opišite stanje riječima",
    // [Auto-translated] "Generate"
    generate: "Generirajte",
    // [Auto-translated] "Refine"
    refine: "Rafinirati",
    // [Auto-translated] "Explain"
    explain: "Objasnite",
    // [Auto-translated] "Stop"
    stop: "Stani",
    // [Auto-translated] "Accept"
    accept: "Prihvati",
    // [Auto-translated] "Reject"
    reject: "Odbij",
    // [Auto-translated] "Apply fix: {0}"
    applyFix: "Primijeni popravak: {0}",
    // [Auto-translated] "Current expression"
    currentExpression: "Trenutni izraz",
    // [Auto-translated] "Suggested expression"
    newExpression: "Predloženi izraz",
    // [Auto-translated] "Reads as"
    readsAs: "Čita se kao",
    // [Auto-translated] "The assistant's explanation"
    explanation: "Objašnjenje asistenta",
    // [Auto-translated] "Check results"
    findings: "Provjerite rezultate",
    // [Auto-translated] "Error"
    severityError: "Pogreška",
    // [Auto-translated] "Warning"
    severityWarning: "Upozorenje",
    // [Auto-translated] "Info"
    severityInfo: "Informacije",
    // [Auto-translated] "in \"{0}\""
    inAction: "u \"{0}\"",
    // [Auto-translated] "Describe the expression and select Generate."
    statusReady: "Opišite izraz i odaberite Generiraj.",
    // [Auto-translated] "Waiting for the assistant..."
    statusLoading: "Čekam asistenta...",
    // [Auto-translated] "The request was cancelled."
    statusCancelled: "Zahtjev je otkazan.",
    // [Auto-translated] "The assistant reported: {0}"
    statusError: "Pomoćnik je izvijestio: {0}",
    // [Auto-translated] "The assistant did not suggest an expression."
    statusEmpty: "Asistent nije predložio izraz lica.",
    // [Auto-translated] "Review the suggested expression."
    statusReview: "Pregledajte predloženi izraz.",
    // [Auto-translated] "The assistant explained the current expression."
    statusExplained: "Asistent je objasnio trenutni izraz.",
    // [Auto-translated] "The suggested expression has errors and cannot be accepted."
    blockedByErrors: "Predloženi izraz sadrži pogreške i ne može se prihvatiti.",
    // [Auto-translated] "The suggested expression could not be checked for every place it is written to, so it cannot be accepted."
    notChecked: "Predloženi izraz nije se mogao provjeriti na svakom mjestu na koje je napisan, pa se ne može prihvatiti.",
    // [Auto-translated] "Add an action to the rule before asking the assistant."
    noActions: "Dodajte radnju pravilu prije nego što pitate asistenta.",
    // [Auto-translated] "The first suggestion had errors and was corrected automatically."
    fixedAutomatically: "Prvi prijedlog imao je pogreške i automatski je ispravljen."
  },
  // Property Editors
  pe: {
    panel: {
      // [Auto-translated] "Panel name"
      name: "Naziv ploče",
      // [Auto-translated] "Panel title"
      title: "Naslov ploče",
      // [Auto-translated] "Panel description"
      description: "Opis ploče",
      // [Auto-translated] "Make the panel visible if"
      visibleIf: "Učini ploču vidljivom ako",
      // [Auto-translated] "Make the panel required if"
      requiredIf: "Učinite ploču potrebnom ako",
      // [Auto-translated] "Question order within the panel"
      questionOrder: "Redoslijed pitanja unutar ploče",
      // [Auto-translated] "Move the panel to page"
      page: "Premještanje ploče na stranicu",
      // [Auto-translated] "Display the panel on a new line"
      startWithNewLine: "Prikaz ploče na novom retku",
      // [Auto-translated] "Panel collapse state"
      state: "Stanje urušavanja ploče",
      // [Auto-translated] "Inline panel width"
      width: "Ugrađena širina ploče",
      // [Auto-translated] "Minimum panel width"
      minWidth: "Minimalna širina ploče",
      // [Auto-translated] "Maximum panel width"
      maxWidth: "Maksimalna širina panela",
      // [Auto-translated] "Number this panel"
      showNumber: "Numerirajte ovu ploču"
    },
    panellayoutcolumn: {
      // [Auto-translated] "Effective width, %"
      effectiveWidth: "Efektivna širina, %",
      // [Auto-translated] "Question title width, px"
      questionTitleWidth: "Širina naslova pitanja, px"
    },
    paneldynamic: {
      // [Auto-translated] "Panel name"
      name: "Naziv ploče",
      // [Auto-translated] "Panel title"
      title: "Naslov ploče",
      // [Auto-translated] "Panel description"
      description: "Opis ploče",
      // [Auto-translated] "Entry display mode"
      displayMode: "Način prikaza unosa",
      // [Auto-translated] "Make the panel visible if"
      visibleIf: "Učini ploču vidljivom ako",
      // [Auto-translated] "Make the panel required if"
      requiredIf: "Učinite ploču potrebnom ako",
      // [Auto-translated] "Move the panel to page"
      page: "Premještanje ploče na stranicu",
      // [Auto-translated] "Display the panel on a new line"
      startWithNewLine: "Prikaz ploče na novom retku",
      // [Auto-translated] "Panel collapse state"
      state: "Stanje sažimanja ploče",
      // [Auto-translated] "Inline panel width"
      width: "Širina umetnute ploče",
      // [Auto-translated] "Minimum panel width"
      minWidth: "Minimalna širina ploče",
      // [Auto-translated] "Maximum panel width"
      maxWidth: "Maksimalna širina ploče",
      // [Auto-translated] "Confirm entry removal"
      confirmDelete: "Potvrdite uklanjanje unosa",
      // [Auto-translated] "Entry description pattern"
      templateDescription: "Uzorak opisa unosa",
      // [Auto-translated] "Entry title pattern"
      templateTitle: "Uzorak naslova unosa",
      // [Auto-translated] "Entry title placeholder"
      templateTitlePlaceholder: "Privremeni naslov unosa",
      // [Auto-translated] "Empty panel text"
      noEntriesText: "Prazan tekst na ploči",
      // [Auto-translated] "Tab title pattern"
      templateTabTitle: "Uzorak naslova kartice",
      // [Auto-translated] "Tab title placeholder"
      tabTitlePlaceholder: "Rezervirano mjesto naslova tabulatora",
      // [Auto-translated] "Make an individual entry visible if"
      templateVisibleIf: "Učinite pojedinačni unos vidljivim ako",
      // [Auto-translated] "Number the panel"
      showNumber: "Numerirajte ploču",
      // [Auto-translated] "Panel title alignment"
      titleLocation: "Poravnanje naslova ploče",
      // [Auto-translated] "Panel description alignment"
      descriptionLocation: "Poravnanje opisa ploče",
      // [Auto-translated] "Question title alignment"
      templateQuestionTitleLocation: "Poravnanje naslova pitanja",
      // [Auto-translated] "Question title width"
      templateQuestionTitleWidth: "Širina naslova pitanja",
      // [Auto-translated] "Error message alignment"
      templateErrorLocation: "Poravnanje poruke o pogrešci",
      // [Auto-translated] "New entry location"
      newPanelPosition: "Nova lokacija ulaska",
      // [Auto-translated] "Entries per page"
      pageSize: "Unosi po stranici",
      // [Auto-translated] "Allow users to sort entries"
      allowSort: "Dopustite korisnicima sortiranje unosa",
      // [Auto-translated] "Prevent duplicate responses in the following question"
      keyName: "Sprječavanje dupliciranih odgovora u sljedećem pitanju"
    },
    question: {
      // [Auto-translated] "Question name"
      name: "Naziv pitanja",
      // [Auto-translated] "Question title"
      title: "Naslov pitanja",
      // [Auto-translated] "Question description"
      description: "Opis pitanja",
      // [Auto-translated] "Show the title and description"
      showTitle: "Pokažite naslov i opis",
      // [Auto-translated] "Make the question visible if"
      visibleIf: "Učinite pitanje vidljivim ako",
      // [Auto-translated] "Make the question required if"
      requiredIf: "Neka pitanje bude potrebno ako:",
      // [Auto-translated] "Move the question to page"
      page: "Premještanje pitanja na stranicu",
      // [Auto-translated] "Question box collapse state"
      state: "Stanje sažimanja okvira pitanja",
      // [Auto-translated] "Number this question"
      showNumber: "Brojite ovo pitanje",
      // [Auto-translated] "Question title alignment"
      titleLocation: "Poravnanje naslova pitanja",
      // [Auto-translated] "Question description alignment"
      descriptionLocation: "Poravnanje opisa pitanja",
      // [Auto-translated] "Error message alignment"
      errorLocation: "Poravnanje poruke o pogrešci",
      // [Auto-translated] "Increase the inner indent"
      indent: "Povećajte unutarnju uvlaku",
      // [Auto-translated] "Inline question width"
      width: "Širina umetnutog pitanja",
      // [Auto-translated] "Minimum question width"
      minWidth: "Minimalna širina pitanja",
      // [Auto-translated] "Maximum question width"
      maxWidth: "Maksimalna širina pitanja",
      // [Auto-translated] "Update input field value"
      textUpdateMode: "Ažuriranje vrijednosti polja za unos"
    },
    signaturepad: {
      // [Auto-translated] "Signature area width"
      signatureWidth: "Širina područja potpisa",
      // [Auto-translated] "Signature area height"
      signatureHeight: "Visina područja potpisa",
      // [Auto-translated] "Auto-scale the signature area"
      signatureAutoScaleEnabled: "Automatsko mijenjanje područja potpisa",
      // [Auto-translated] "Show a placeholder within signature area"
      showPlaceholder: "Prikaz rezerviranog mjesta unutar područja za potpis",
      // [Auto-translated] "Placeholder text"
      placeholder: "Tekst rezerviranog mjesta",
      // [Auto-translated] "Placeholder text in read-only or preview mode"
      placeholderReadOnly: "Tekst rezerviranog mjesta u načinu samo za čitanje ili pretpregledu",
      // [Auto-translated] "Show the Clear button within signature area"
      allowClear: "Prikaz gumba Očisti unutar područja potpisa",
      // [Auto-translated] "Minimum stroke width"
      penMinWidth: "Minimalna širina hoda",
      // [Auto-translated] "Maximum stroke width"
      penMaxWidth: "Maksimalna širina hoda",
      // [Auto-translated] "Stroke color"
      penColor: "Boja poteza"
    },
    comment: {
      // [Auto-translated] "Input field height (in lines)"
      rows: "Visina polja unosa (u recima)"
    },
    // "Question numbering"
    showQuestionNumbers: "Prikazate brojeve pitanja",
    // "Question indexing type"
    questionStartIndex: "Indeks pokretanja pitanja (1, 2 ili 'A', 'a')",
    expression: {
      // [Auto-translated] "Expression name"
      name: "Naziv izraza",
      // [Auto-translated] "Expression title"
      title: "Naslov izraza",
      // [Auto-translated] "Expression description"
      description: "Opis izraza",
      // [Auto-translated] "Expression"
      expression: "Izraz"
    },
    trigger: {
      // [Auto-translated] "Expression"
      expression: "Izraz"
    },
    calculatedvalue: {
      // [Auto-translated] "Expression"
      expression: "Izraz"
    },
    filter: {
      // [Auto-translated] "Question to filter"
      targetQuestion: "Pitanje za filtriranje",
      // [Auto-translated] "Filter fields"
      fields: "Polja filtra",
      // [Auto-translated] "Show quick filters"
      showQuickFilters: "Prikaži brze filtre",
      // [Auto-translated] "Show search bar"
      showSearchBar: "Prikaži traku za pretraživanje",
      // [Auto-translated] "Fields to search"
      searchFields: "Polja za pretraživanje",
      // [Auto-translated] "Search placeholder text"
      searchPlaceholder: "Pretraži tekst rezerviranog mjesta",
      // [Auto-translated] "Show the All Filters button"
      showAllFiltersButton: "Prikaži gumb Svi filtri",
      // [Auto-translated] "Filter presets"
      presets: "Predlošci filtera",
      // [Auto-translated] "Default preset"
      defaultPreset: "Zadani predložak",
      // [Auto-translated] "Show presets"
      showPresets: "Prikaži predloške",
      // [Auto-translated] "Allow users to edit presets"
      allowEditPresets: "Dopusti korisnicima uređivanje predložaka",
      // [Auto-translated] "Allow users to add presets"
      allowAddPresets: "Dopusti korisnicima dodavanje predložaka",
      // [Auto-translated] "Allow users to delete presets"
      allowDeletePresets: "Dopusti korisnicima brisanje predložaka"
    },
    filterpreset: {
      // [Auto-translated] "Preset name"
      name: "Naziv predloška",
      // [Auto-translated] "Preset title"
      title: "Unaprijed postavljeni naslov",
      // [Auto-translated] "Filter expression"
      expression: "Izraz filtra",
      // [Auto-translated] "Allow users to edit this preset"
      allowEdit: "Dopusti korisnicima uređivanje ovog predloška",
      // [Auto-translated] "Allow users to delete this preset"
      allowDelete: "Dopusti korisnicima brisanje ove unaprijed postavljene postavke"
    },
    filterfield: {
      // [Auto-translated] "Field name"
      name: "Naziv polja",
      // [Auto-translated] "Field title"
      title: "Naziv terena",
      // [Auto-translated] "Available operators"
      operators: "Dostupni operateri",
      // [Auto-translated] "Show in quick filters"
      showInQuickFilters: "Prikaži u brzim filtrima"
    },
    sortcriterion: {
      // [Auto-translated] "Sort by"
      field: "Sortiraj po",
      // [Auto-translated] "Order"
      direction: "Red"
    },
    urlconditionitem: {
      // [Auto-translated] "Expression"
      expression: "Izražavanje"
    },
    htmlconditionitem: {
      // [Auto-translated] "Expression"
      expression: "Izražavanje"
    },
    // survey templates
    survey: {
      // [Auto-translated] "Survey title"
      title: "Naziv ankete",
      // [Auto-translated] "Survey description"
      description: "Opis upitnika",
      // [Auto-translated] "Make the survey read-only"
      readOnly: "Neka anketa bude samo za čitanje",
      // [Auto-translated] "Regional formats"
      regionalFormat: "Regionalni formati"
    },
    page: {
      // [Auto-translated] "Page name"
      name: "Naziv stranice",
      // [Auto-translated] "Page title"
      title: "Naslov stranice",
      // [Auto-translated] "Page description"
      description: "Opis stranice",
      // [Auto-translated] "Make the page visible if"
      visibleIf: "Učini stranicu vidljivom ako",
      // [Auto-translated] "Make the page required if"
      requiredIf: "Učini stranicu potrebnom ako",
      // [Auto-translated] "Time limit to complete the page"
      timeLimit: "Vremensko ograničenje za dovršetak stranice",
      // [Auto-translated] "Question order on the page"
      questionOrder: "Redoslijed pitanja na stranici"
    },
    matrixdropdowncolumn: {
      // [Auto-translated] "Column name"
      name: "Naziv stupca",
      // [Auto-translated] "Column title"
      title: "Naslov stupca",
      // [Auto-translated] "Prevent duplicate responses"
      isUnique: "Sprječavanje dvostrukih odgovora",
      // [Auto-translated] "Column width"
      width: "Širina stupca",
      // [Auto-translated] "Minimum column width"
      minWidth: "Minimalna širina stupca",
      // [Auto-translated] "Input field height (in lines)"
      rows: "Visina polja unosa (u recima)",
      // [Auto-translated] "Make the column visible if"
      visibleIf: "Učini stupac vidljivim ako",
      // [Auto-translated] "Make the column required if"
      requiredIf: "Učinite stupac potrebnim ako",
      // [Auto-translated] "Each option in a separate column"
      showInMultipleColumns: "Svaka mogućnost u zasebnom stupcu",
      // [Auto-translated] "Allow sorting by this column"
      allowSort: "Dopustite sortiranje po ovom stupcu"
    },
    matrixcolumn: {
      // [Auto-translated] "Clear others in the same row"
      isExclusive: "Brisanje ostalih u istom retku"
    },
    multipletextitem: {
      // [Auto-translated] "Name"
      name: "Ime",
      // [Auto-translated] "Title"
      title: "Naslov"
    },
    masksettings: {
      // [Auto-translated] "Save masked value in survey results"
      saveMaskedValue: "Spremanje maskirane vrijednosti u rezultate upitnika"
    },
    regionalformat: {
      // [Auto-translated] "Region"
      locale: "Regija",
      // [Auto-translated] "Date pattern"
      datePattern: "Uzorak datuma",
      // [Auto-translated] "Time pattern"
      timePattern: "Vremenski obrazac",
      // [Auto-translated] "Decimal separator"
      decimalSeparator: "Decimalni separator",
      // [Auto-translated] "Thousands separator"
      thousandsSeparator: "Separator tisuća",
      // [Auto-translated] "Currency symbol"
      currencySymbol: "Simbol valute",
      // [Auto-translated] "Currency pattern"
      currencyPattern: "Valutni obrazac"
    },
    patternmask: {
      // [Auto-translated] "Value pattern"
      pattern: "Uzorak vrijednosti"
    },
    datetimemask: {
      // [Auto-translated] "Minimum value"
      min: "Minimalna vrijednost",
      // [Auto-translated] "Maximum value"
      max: "Maksimalna vrijednost"
    },
    numericmask: {
      // [Auto-translated] "Allow negative values"
      allowNegativeValues: "Dopusti negativne vrijednosti",
      // [Auto-translated] "Thousands separator"
      thousandsSeparator: "Razdjelnik tisućica",
      // [Auto-translated] "Decimal separator"
      decimalSeparator: "Decimalni razdjelnik",
      // [Auto-translated] "Value precision"
      precision: "Preciznost vrijednosti",
      // [Auto-translated] "Show trailing zeros"
      showTrailingZeros: "Prikaži zaostale nule",
      // [Auto-translated] "Minimum value"
      min: "Minimalna vrijednost",
      // [Auto-translated] "Maximum value"
      max: "Maksimalna vrijednost"
    },
    currencymask: {
      // [Auto-translated] "Currency symbol"
      currencySymbol: "Simbol valute",
      // [Auto-translated] "Currency pattern"
      currencyPattern: "Valutni obrazac"
    },
    // [Auto-translated] "Clear others when selected"
    isExclusive: "Brisanje drugih kada je odabrano",
    // [Auto-translated] "Display both text and value"
    showValue: "Prikaz teksta i vrijednosti",
    // [Auto-translated] "Require user to enter a comment"
    isCommentRequired: "Zahtijevanje od korisnika da unese komentar",
    // "Display area height"
    imageHeight: "Visina slike",
    // "Display area width"
    imageWidth: "Širina slike",
    // "Join identifier"
    valueName: "Naziv vrijednosti",
    // [Auto-translated] "Default display value for dynamic texts"
    defaultDisplayValue: "Zadana vrijednost prikaza za dinamičke tekstove",
    // [Auto-translated] "Label alignment"
    rateDescriptionLocation: "Poravnanje natpisa",
    // [Auto-translated] "Cell error message alignment"
    cellErrorLocation: "Poravnanje poruke o pogrešci ćelije",
    // [Auto-translated] "Enabled"
    enabled: "Omogućen",
    // [Auto-translated] "Disabled"
    disabled: "Onemogućen",
    // [Auto-translated] "Inherit"
    inherit: "Naslijediti",
    // [Auto-translated] "Clear"
    clear: "Jasan",
    // [Auto-translated] "Set"
    set: "Skup",
    // [Auto-translated] "Change"
    change: "Mijenjati",
    // [Auto-translated] "Close"
    close: "Blizak",
    // "Delete"
    delete: "Izbrisati",
    // "Add New"
    addNew: "Dodaj novo",
    // "Click to add an item..."
    addItem: "Kliknite da biste dodali stavku...",
    // [Auto-translated] "Click to remove the item..."
    removeItem: "Kliknite da biste uklonili stavku...",
    // [Auto-translated] "Add {0}"
    addItemAriaLabel: "Dodaj {0}",
    // [Auto-translated] "Remove {0}"
    removeItemAriaLabel: "Uklonite {0}",
    // [Auto-translated] "Drag the item"
    dragItem: "Vucite stavku",
    // [Auto-translated] "Expand nested choices"
    expandNestedChoices: "Proširi ugniježđene izbore",
    // [Auto-translated] "Collapse nested choices"
    collapseNestedChoices: "Collapse ugnježđeni izbori",
    // [Auto-translated] "Expand nested choices of {0}"
    expandNestedChoicesAriaLabel: "Proširite ugniježđene izbore {0}",
    // [Auto-translated] "Collapse nested choices of {0}"
    collapseNestedChoicesAriaLabel: "Kolaps ugniježđenih izbora {0}",
    // [Auto-translated] "Show description"
    showDescription: "Opis serije",
    // [Auto-translated] "Hide description"
    hideDescription: "Opis skrivanja",
    // "Edit"
    edit: "Uređivanje",
    // [Auto-translated] "Done"
    doneEditing: "Učinjeno",
    // [Auto-translated] "Value is empty"
    emptyValue: "Vrijednost je prazna",
    // "Manual Entry"
    fastEntry: "Brzi unos",
    // [Auto-translated] "Value '{0}' is not unique"
    fastEntryNonUniqueError: "Vrijednost '{0}' nije jedinstvena",
    // [Auto-translated] "Please limit the number of items from {0} to {1}"
    fastEntryChoicesCountError: "Ograničite broj stavki s {0} na {1}",
    // [Auto-translated] "Please enter at least {0} items"
    fastEntryChoicesMinCountError: "Unesite najmanje {0} stavki",
    // [Auto-translated] "Enter the list of choice options and their IDs in the following format:\n\nid|option\n\nA choice option ID is not visible to respondents and can be used in conditional rules."
    fastEntryPlaceholder: "Unesite popis opcija izbora i njihove ID-ove u sljedećem formatu:\n\nid|opcija\n\nID opcije izbora nije vidljiv ispitanicima i može se koristiti u uvjetnim pravilima.",
    // "Please select the action"
    conditionActionEmpty: "Odaberite radnju",
    // "Select a question..."
    conditionSelectQuestion: "Odaberite pitanje...",
    // "Select a page..."
    conditionSelectPage: "Odaberite stranicu...",
    // "Select a panel..."
    conditionSelectPanel: "Odabir ploče...",
    // "Press ctrl+space to get expression completion hint"
    aceEditorHelp: "Pritisnite ctrl + prostor kako biste dobili savjet o završetku ekspresije",
    // [Auto-translated] "Preview answers before submitting"
    showPreviewBeforeComplete: "Pregledajte odgovore prije slanja",
    // [Auto-translated] "Enabled by a condition"
    overridingPropertyPrefix: "Omogućeno uvjetom",
    // [Auto-translated] "Reset"
    resetToDefaultCaption: "Brisanje",
    // "Please enter a value"
    propertyIsEmpty: "Unesite vrijednost",
    // "Please enter a unique value"
    propertyIsNoUnique: "Unesite jedinstvenu vrijednost",
    // "Please enter a unique name"
    propertyNameIsNotUnique: "Unesite jedinstveno ime",
    // "Do not use reserved words: \"item\", \"choice\", \"panel\", \"row\"."
    propertyNameIsIncorrect: "Nemojte koristiti rezervirane riječi: \"stavka\", \"izbor\", \"ploča\", \"red\".",
    // "You don't have any items yet"
    listIsEmpty: "Dodavanje nove stavke",
    // [Auto-translated] "No choices"
    "listIsEmpty@choices": "Nema izbora",
    // [Auto-translated] "No custom rating values"
    "listIsEmpty@rateValues": "Nema prilagođenih ocjena",
    // [Auto-translated] "No custom labels"
    "listIsEmpty@customLabels": "Nema prilagođenih etiketa",
    // [Auto-translated] "No areas"
    "listIsEmpty@areas": "Nema područja",
    // [Auto-translated] "No columns"
    "listIsEmpty@columns": "Nema stupaca",
    // [Auto-translated] "No layout columns"
    "listIsEmpty@gridLayoutColumns": "Bez stupaca za raspored",
    // [Auto-translated] "No rows"
    "listIsEmpty@rows": "Nema svađa",
    // [Auto-translated] "No validation rules"
    "listIsEmpty@validators": "Nema pravila validacije",
    // [Auto-translated] "No custom variables"
    "listIsEmpty@calculatedValues": "Nema prilagođenih varijabli",
    // [Auto-translated] "No triggers"
    "listIsEmpty@triggers": "Nema okidača",
    // [Auto-translated] "No conditional markup"
    "listIsEmpty@completedHtmlOnCondition": "Nema uvjetnog označavanja",
    // [Auto-translated] "No links"
    "listIsEmpty@navigateToUrlOnCondition": "Nema poveznica",
    // [Auto-translated] "No pages"
    "listIsEmpty@pages": "Nema stranica",
    // [Auto-translated] "No sort levels"
    "listIsEmpty@sortCriteria": "Nema razina sortiranja",
    // [Auto-translated] "No presets"
    "listIsEmpty@filterPresets": "Bez predložaka",
    // [Auto-translated] "No fields"
    "listIsEmpty@filterFields": "Nema polja",
    // [Auto-translated] "Add choice"
    "addNew@choices": "Dodaj izbor",
    // [Auto-translated] "Add rating value"
    "addNew@rateValues": "Dodajte vrijednost ocjene",
    // [Auto-translated] "Add label"
    "addNew@customLabels": "Dodaj oznaku",
    // [Auto-translated] "Add area"
    "addNew@areas": "Dodaj površinu",
    // [Auto-translated] "Add column"
    "addNew@columns": "Dodaj stupac",
    // [Auto-translated] "Add row"
    "addNew@rows": "Dodaj red",
    // [Auto-translated] "Add rule"
    "addNew@validators": "Pravilo dodavanja",
    // [Auto-translated] "Add variable"
    "addNew@calculatedValues": "Dodaj varijablu",
    // [Auto-translated] "Add trigger"
    "addNew@triggers": "Dodaj okidač",
    // [Auto-translated] "Add markup"
    "addNew@completedHtmlOnCondition": "Dodaj oznake",
    // [Auto-translated] "Add link"
    "addNew@navigateToUrlOnCondition": "Dodaj poveznicu",
    // [Auto-translated] "Add page"
    "addNew@pages": "Dodaj stranicu",
    // [Auto-translated] "Add sort level"
    "addNew@sortCriteria": "Dodaj razinu sortiranja",
    // [Auto-translated] "Add preset"
    "addNew@filterPresets": "Dodaj predložak",
    // [Auto-translated] "Add field"
    "addNew@filterFields": "Dodaj polje",
    // "Value"
    value: "Vrijednost",
    // "Text"
    text: "tekst",
    // "Image or video file URL"
    imageLink: "Veza slike",
    // "URL"
    url: "Url",
    // "Path to data"
    path: "Put",
    choicesbyurl: {
      // [Auto-translated] "Web service URL"
      url: "URL web servisa",
      // [Auto-translated] "Get value to store from the following property"
      valueName: "Dobivanje vrijednosti za pohranu iz sljedećeg svojstva"
    },
    // "Get value to display from the following property"
    titleName: "Naziv naslova",
    // [Auto-translated] "Get file URLs from the following property"
    imageLinkName: "Dohvaćanje URL-ova datoteka iz sljedećeg entiteta",
    // [Auto-translated] "Accept empty response"
    allowEmptyResponse: "Prihvati prazan odgovor",
    // "Survey Title"
    surveyTitlePlaceholder: "Naslov ulazne ankete ovdje",
    // "Page {num}"
    pageTitlePlaceholder: "Naslov ulazne stranice ovdje",
    // [Auto-translated] "Panel Title"
    panelTitlePlaceholder: "Naslov panela",
    // [Auto-translated] "Start Page"
    startPageTitlePlaceholder: "Početna stranica",
    // "Description"
    descriptionPlaceholder: "Unesite opis",
    // "Description"
    surveyDescriptionPlaceholder: "Unesite opis ankete",
    // "Description"
    pageDescriptionPlaceholder: "Unesite opis stranice",
    // [Auto-translated] "Wrap choices"
    textWrapEnabled: "Prelamanje izbora",
    // "Enable the \"Other\" option"
    showOtherItem: "Ima i drugu stavku",
    // "Rename the \"Other\" option"
    otherText: "Tekst druge stavke",
    // "Enable the \"None\" option"
    showNoneItem: "Nema stavku",
    // [Auto-translated] "Enable the \"Refuse to Answer\" option"
    showRefuseItem: "Omogućite opciju \"Odbij odgovor\"",
    // [Auto-translated] "Enable the \"Don't Know\" option"
    showDontKnowItem: "Omogućite opciju \"Ne znam\"",
    // "Rename the \"None\" option"
    noneText: "Nijedan tekst stavke",
    // "Enable the \"Select All\" option"
    showSelectAllItem: "Sadrži odaberite sve stavke",
    // "Rename the \"Select All\" option"
    selectAllText: "Odaberite sve stavke tekst",
    // "Minimum value for auto-generated items"
    choicesMin: "Minimalna vrijednost za automatski generirane stavke",
    // "Maximum value for auto-generated items"
    choicesMax: "Maksimalna vrijednost za automatski generirane stavke",
    // "Step value for auto-generated items"
    choicesStep: "Razlika između automatski generiranih stavki",
    // "Name"
    name: "Ime",
    // "Title"
    title: "Naslov",
    // "Cell input type"
    cellType: "Vrsta ćelije",
    // "Column count"
    colCount: "Broj stupaca",
    // "Choice order"
    choicesOrder: "Odaberite redoslijed izbora",
    // [Auto-translated] "Allow custom choices"
    allowCustomChoices: "Dopusti prilagođene izbore",
    // [Auto-translated] "\"Create Custom Choice\" command text"
    createCustomChoiceText: "Tekst naredbe \"Create Custom Choice\"",
    // "Visible"
    visible: "Je li vidljivo?",
    // "Required"
    isRequired: "Je potrebno?",
    // [Auto-translated] "Require a positive answer"
    requireTrue: "Zahtijevajte pozitivan odgovor",
    // [Auto-translated] "Mark as required"
    markRequired: "Označi kao obavezno",
    // [Auto-translated] "Remove the required mark"
    removeRequiredMark: "Uklanjanje potrebne oznake",
    // "Require an answer in each row"
    eachRowRequired: "Zahtijevati odgovor za sve redove",
    // [Auto-translated] "Prevent duplicate responses in rows"
    eachRowUnique: "Sprječavanje dvostrukih odgovora u recima",
    // "Error message for required questions"
    requiredErrorText: "Potreban tekst pogreške",
    // [Auto-translated] "Error message when Yes is required"
    requireTrueErrorText: "Poruka o pogrešci kada je potreban 'da'",
    // "Display the question on a new line"
    startWithNewLine: "Počinje li s novom linijom?",
    // "Rows"
    rows: "Broj redaka",
    // "Columns"
    cols: "Broj stupaca",
    // "Placeholder text within input field"
    placeholder: "Držač ulaznog mjesta",
    // "Show preview area"
    showPreview: "Prikaz područja pretpregleda",
    // "Store file content in JSON result as text"
    storeDataAsText: "Pohranite sadržaj datoteke u rezultat JSON kao tekst",
    // "Maximum file size (in bytes)"
    maxSize: "Maksimalna veličina datoteke u bytes",
    // [Auto-translated] "Maximum number of files"
    maxFiles: "Maksimalan broj datoteka",
    // "Row count"
    rowCount: "Broj redaka",
    // [Auto-translated] "Rows per page"
    pageSize: "Redovi po stranici",
    // [Auto-translated] "Allow users to sort rows"
    allowSort: "Dopustite korisnicima sortiranje redaka",
    // [Auto-translated] "Maximum sort levels"
    maxSortLevel: "Maksimalne razine sortiranja",
    // [Auto-translated] "Default sort order"
    sortCriteria: "Zadani redoslijed sortiranja",
    // [Auto-translated] "Show sort bar"
    showSortBar: "Prikaži traku sortiranja",
    // "Columns layout"
    columnLayout: "Raspored stupaca",
    // "\"Add Row\" button alignment"
    addRowButtonLocation: "Dodavanje lokacije gumba redaka",
    // [Auto-translated] "Transpose rows to columns"
    transposeData: "Transponiranje redaka u stupce",
    // "\"Add Row\" button text"
    addRowText: "Dodavanje teksta gumba redak",
    // "\"Remove Row\" button text"
    removeRowText: "Uklanjanje teksta gumba redaka",
    // [Auto-translated] "Input field title pattern"
    singleInputTitleTemplate: "Uzorak naslova polja za unos",
    // "Minimum rating value"
    rateMin: "Minimalna stopa",
    // "Maximum rating value"
    rateMax: "Maksimalna stopa",
    // "Step value"
    rateStep: "Korak stope",
    // "Minimum value label"
    minRateDescription: "Opis minimalne stope",
    // "Maximum value label"
    maxRateDescription: "Opis maksimalne stope",
    // "Input type"
    inputType: "Vrsta unosa",
    // "Default Answer"
    defaultValue: "Zadana vrijednost",
    // "Default texts"
    cellsDefaultRow: "Zadani tekstovi ćelija",
    // "Maximum character limit"
    maxLength: "Maksimalna duljina",
    // [Auto-translated] "and"
    and: "i",
    // [Auto-translated] "or"
    or: "ili",
    // "Remove"
    remove: "Ukloniti",
    // "Add Condition"
    addCondition: "Dodavanje stanja",
    // [Auto-translated] "Select a question to start configuring conditions."
    emptyLogicPopupMessage: "Odaberite pitanje da biste započeli konfiguriranje uvjeta.",
    // [Auto-translated] "If"
    if: "Ako",
    // [Auto-translated] "then"
    then: "zatim",
    // [Auto-translated] "Target question"
    setToName: "Ciljno pitanje",
    // [Auto-translated] "Question to copy answer from"
    fromName: "Pitanje iz kojeg treba kopirati odgovor",
    // [Auto-translated] "Question to skip to"
    gotoName: "Pitanje na koje treba preskočiti",
    // [Auto-translated] "Rule is incorrect"
    ruleIsNotSet: "Pravilo nije ispravno",
    // [Auto-translated] "Add to the survey results"
    includeIntoResult: "Dodaj u rezultate ankete",
    // [Auto-translated] "Calculate only on survey completion"
    calculateOnComplete: "Izračunajte samo po završetku ankete",
    // "Make the title and description visible"
    showTitle: "Pokaži/sakrij naslov",
    // "Select a survey language"
    locale: "Zadani jezik",
    // "Select device type"
    simulator: "Odaberite uređaj",
    // "Switch to landscape orientation"
    landscapeOrientation: "Krajolik",
    // [Auto-translated] "Switch to portrait orientation"
    portraitOrientation: "Prebacivanje na okomito usmjerenje",
    // "Clear hidden question values"
    clearInvisibleValues: "Jasne nevidljive vrijednosti",
    // "Limit to one response"
    cookieName: "Naziv kolačića (onemogućiti anketu dva puta lokalno)",
    // "Auto-save survey progress on page change"
    partialSendEnabled: "Pošaljite rezultate ankete na sljedeću stranicu",
    // "Save the \"Other\" option value as a separate property"
    storeOthersAsComment: "Pohranite vrijednost 'others' u zasebnom polju",
    // "Show page titles"
    showPageTitles: "Prikazate naslove stranica",
    // "Show page numbers"
    showPageNumbers: "Prikazate brojeve stranica",
    // "\"Previous Page\" button text"
    pagePrevText: "Tekst prethodnog gumba stranice",
    // "\"Next Page\" button text"
    pageNextText: "Tekst sljedećeg gumba stranice",
    // "\"Complete Survey\" button text"
    completeText: "Complete button text",
    // "\"Review Answers\" button text"
    previewText: "Tekst gumba za pretpregled",
    // [Auto-translated] "Show the preview page in navigation"
    showPreviewInNavigation: "Prikaži stranicu pregleda u navigaciji",
    // [Auto-translated] "Preview page title in navigation"
    previewNavigationTitle: "Pregled naslova stranice u navigaciji",
    // "\"Edit Answer\" button text"
    editText: "Uređivanje teksta gumba",
    // "\"Start Survey\" button text"
    startSurveyText: "Tekst gumba za pokretanje",
    // "Show navigation buttons"
    showNavigationButtons: "Prikakanje navigacijskih tipki (zadana navigacija)",
    // [Auto-translated] "Navigation buttons alignment"
    navigationButtonsLocation: "Poravnanje navigacijskih gumba",
    // "Show the \"Previous Page\" button"
    showPrevButton: "Prikagnite prethodni gumb (korisnik se može vratiti na prethodnu stranicu)",
    // "First page is a start page"
    firstPageIsStartPage: "Prva stranica u anketi je početna stranica.",
    // "Show the \"Thank You\" page"
    showCompletePage: "Prikagušite dovršenu stranicu na kraju (completedHtml)",
    // "Auto-advance to the next page"
    autoAdvanceEnabled: "Kada odgovarate na sva pitanja, idite automatski na sljedeću stranicu",
    // [Auto-translated] "Complete the survey automatically"
    autoAdvanceAllowComplete: "Automatsko ispunjavanje upitnika",
    // "Show the progress bar"
    showProgressBar: "Pokaži traku napretka",
    // [Auto-translated] "Progress bar alignment"
    progressBarLocation: "Poravnanje trake napretka",
    // "Question title alignment"
    questionTitleLocation: "Lokacija naslova pitanja",
    // "Question title width"
    questionTitleWidth: "Širina naslova pitanja",
    // "Required symbol(s)"
    requiredMark: "Pitanje je zahtijevalo simbole",
    // "Question title template, default is: '{no}. {require} {title}'"
    questionTitleTemplate: "Predložak naslova pitanja, zadano je: '{no}. {require} {title}'",
    // "Error message alignment"
    questionErrorLocation: "Mjesto pogreške u pitanju",
    // "Focus first question on a new page"
    autoFocusFirstQuestion: "Usredotočite prvo pitanje na promjenu stranice",
    // [Auto-translated] "Enable choice shortcuts"
    choiceShortcutsEnabled: "Omogući prečace za odabir",
    // [Auto-translated] "Show formatting toolbar"
    toolbarVisibility: "Prikaži alatnu traku za oblikovanje",
    // [Auto-translated] "Show keyboard hints"
    showKeyboardHints: "Prikaži savjete za tipkovnicu",
    // "Question order"
    questionOrder: "Redoslijed elemenata na stranici",
    // "Time limit to complete the survey"
    timeLimit: "Maksimalno vrijeme za dovršaje ankete",
    // "Time limit to complete one page"
    timeLimitPerPage: "Maksimalno vrijeme za dovršanje stranice u anketi",
    // [Auto-translated] "Use a timer"
    showTimer: "Koristite mjerač vremena",
    // "Timer alignment"
    timerLocation: "Pokaži ploču timera",
    // "Timer mode"
    timerInfoMode: "Prikazate način rada timer panela",
    // "Enable entry addition"
    allowAddPanel: "Dopustite dodavanje ploče",
    // "Enable entry removal"
    allowRemovePanel: "Dopustite uklanjanje ploče",
    // "\"Add Entry\" button text"
    addPanelText: "Dodavanje teksta panela",
    // "\"Remove Entry\" button text"
    removePanelText: "Removing panel text",
    // "Show all elements on one page"
    isSinglePage: "Uklanjanje teksta ploče",
    // "HTML markup"
    html: "Html",
    // [Auto-translated] "Answer"
    setValue: "Odgovor",
    // [Auto-translated] "Storage format"
    dataFormat: "Format pohrane",
    // [Auto-translated] "Enable row addition"
    allowAddRows: "Omogućivanje dodavanja redaka",
    // [Auto-translated] "Enable row removal"
    allowRemoveRows: "Omogućivanje uklanjanja redaka",
    // [Auto-translated] "Enable row reordering"
    allowRowReorder: "Omogućivanje promjene redoslijeda redaka",
    // [Auto-translated] "Does not apply if you specify the exact display area width or height."
    responsiveImageSizeHelp: "Ne primjenjuje se ako odredite točnu širinu ili visinu područja prikaza.",
    // [Auto-translated] "Minimum display area width"
    minImageWidth: "Minimalna širina područja prikaza",
    // [Auto-translated] "Maximum display area width"
    maxImageWidth: "Maksimalna širina područja prikaza",
    // [Auto-translated] "Minimum display area height"
    minImageHeight: "Minimalna visina površine prikaza",
    // [Auto-translated] "Maximum display area height"
    maxImageHeight: "Maksimalna visina površine prikaza",
    // "Minimum value"
    minValue: "Minimalna vrijednost",
    // "Maximum value"
    maxValue: "Maksimalna vrijednost",
    // [Auto-translated] "Case insensitive"
    caseInsensitive: "Bez osjetljivosti na velika i mala slova",
    // "Minimum length (in characters)"
    minLength: "Minimalna duljina",
    // "Allow digits"
    allowDigits: "Dopustite znamenke",
    // "Minimum count"
    minCount: "Minimalno brojanje",
    // "Maximum count"
    maxCount: "Maksimalni broj",
    // "Regular expression"
    regex: "Redoviti izraz",
    surveyvalidator: {
      // [Auto-translated] "Notification message for invalid input"
      text: "Obavijest o nevažećem unosu",
      // [Auto-translated] "Valid when"
      expression: "Vrijedi kada",
      // [Auto-translated] "Notification type"
      notificationType: "Vrsta obavijesti",
      // [Auto-translated] "Maximum length (in characters)"
      maxLength: "Maksimalna duljina (u znakovima)"
    },
    // "Total row header"
    totalText: "Ukupan tekst",
    // "Aggregation method"
    totalType: "Ukupna vrsta",
    // "Total value expression"
    totalExpression: "Ukupni izraz",
    // "Total value display format"
    totalDisplayStyle: "Ukupan stil prikaza",
    // "Currency"
    totalCurrency: "Ukupna valuta",
    // "Formatted string"
    totalFormat: "Ukupan format",
    // [Auto-translated] "Survey logo"
    logo: "Logotip ankete",
    // [Auto-translated] "Survey layout"
    questionsOnPageMode: "Izgled ankete",
    // [Auto-translated] "Restrict answer length"
    maxTextLength: "Ograničite duljinu odgovora",
    // [Auto-translated] "Restrict comment length"
    maxCommentLength: "Ograničite duljinu komentara",
    // [Auto-translated] "Comment area height (in lines)"
    commentAreaRows: "Visina područja komentara (u recima)",
    // [Auto-translated] "Auto-expand text areas"
    autoGrowComment: "Automatsko proširivanje područja teksta",
    // [Auto-translated] "Allow users to resize text areas"
    allowResizeComment: "Dopusti korisnicima promjenu veličine tekstnih područja",
    // "Update input field values"
    textUpdateMode: "Ažuriranje vrijednosti tekstnog pitanja",
    // [Auto-translated] "Input mask type"
    maskType: "Vrsta maske za unos",
    // [Auto-translated] "Set focus on the first invalid answer"
    autoFocusFirstError: "Postavljanje fokusa na prvi odgovor koji nije valjan",
    // [Auto-translated] "Run validation"
    checkErrorsMode: "Pokreni provjeru valjanosti",
    // [Auto-translated] "Validate empty fields on lost focus"
    validateVisitedEmptyFields: "Provjera valjanosti praznih polja pri izgubljenom fokusu",
    // [Auto-translated] "Redirect to an external link after submission"
    navigateToUrl: "Preusmjeravanje na vanjsku poveznicu nakon slanja",
    // [Auto-translated] "Dynamic external link"
    navigateToUrlOnCondition: "Dinamička vanjska poveznica",
    // [Auto-translated] "Markup to show if the user already filled out this survey"
    completedBeforeHtml: "Oznaka koja pokazuje je li korisnik već ispunio ovu anketu",
    // [Auto-translated] "\"Thank You\" page markup"
    completedHtml: "Oznaka stranice \"Hvala\"",
    // [Auto-translated] "Dynamic \"Thank You\" page markup"
    completedHtmlOnCondition: "Dinamička oznaka stranice \"Zahvala\"",
    // [Auto-translated] "Markup to show while survey model is loading"
    loadingHtml: "Oznaka za prikaz tijekom učitavanja modela upitnika",
    // [Auto-translated] "Comment area text"
    commentText: "Tekst područja komentara",
    // [Auto-translated] "Autocomplete type"
    autocomplete: "Vrsta samodovršetka",
    // "Label for \"True\""
    labelTrue: "Oznaka \"True\"",
    // "Label for \"False\""
    labelFalse: "Oznaka \"False\"",
    // "Show the Clear button"
    allowClear: "Prikaz gumba Očisti",
    // [Auto-translated] "Search mode"
    searchMode: "Način pretraživanja",
    // [Auto-translated] "Display format"
    displayStyle: "Format prikaza",
    // [Auto-translated] "Formatted string"
    format: "Oblikovani niz",
    // [Auto-translated] "Maximum fractional digits"
    maximumFractionDigits: "Maksimalne djelomične znamenke",
    // [Auto-translated] "Minimum fractional digits"
    minimumFractionDigits: "Minimalne djelomične znamenke",
    // [Auto-translated] "Display grouping separators"
    useGrouping: "Prikaži razdjelnike grupiranja",
    // [Auto-translated] "Enable multiple file upload"
    allowMultiple: "Omogućivanje prijenosa više datoteka",
    // [Auto-translated] "Preview uploaded images"
    allowImagesPreview: "Pregled prenesenih slika",
    // [Auto-translated] "Accepted file categories"
    acceptedCategories: "Prihvaćene kategorije datoteka",
    // [Auto-translated] "Additional file extensions"
    acceptedTypes: "Dodatne ekstenzije datoteka",
    // [Auto-translated] "Wait for upload to complete"
    waitForUpload: "Pričekajte da se prijenos dovrši",
    // [Auto-translated] "Row details alignment"
    detailPanelMode: "Poravnanje pojedinosti retka",
    // [Auto-translated] "Minimum number of rows"
    minRowCount: "Minimalan broj redova",
    // [Auto-translated] "Maximum number of rows"
    maxRowCount: "Maksimalan broj redaka",
    // [Auto-translated] "Row count expression"
    rowCountExpression: "Izraz broja redaka",
    // "Confirm row removal"
    confirmDelete: "Potvrda brisanja retka",
    // [Auto-translated] "Confirmation message"
    confirmDeleteText: "Potvrdna poruka",
    // [Auto-translated] "Initial number of entries"
    panelCount: "Početni broj unosa",
    // [Auto-translated] "Minimum number of entries"
    minPanelCount: "Najmanji broj unosa",
    // [Auto-translated] "Maximum number of entries"
    maxPanelCount: "Maksimalan broj unosa",
    // [Auto-translated] "Entry count expression"
    panelCountExpression: "Izraz broja unosa",
    // [Auto-translated] "Initial entry state"
    panelsState: "Početno stanje unosa",
    // [Auto-translated] "\"Previous Entry\" button text"
    prevPanelText: "Tekst gumba \"Prethodni unos\"",
    // [Auto-translated] "\"Next Entry\" button text"
    nextPanelText: "Tekst gumba \"Sljedeći unos\"",
    // [Auto-translated] "\"Remove Entry\" button alignment"
    removePanelButtonLocation: "Poravnanje gumba \"Ukloni unos\"",
    // [Auto-translated] "Hide the question if it has no rows"
    hideIfRowsEmpty: "Sakrij pitanje ako nema redaka",
    // [Auto-translated] "Hide columns if there are no rows"
    hideColumnsIfEmpty: "Sakrij stupce ako nema redaka",
    // [Auto-translated] "Custom rating values"
    rateValues: "Prilagođene vrijednosti ocjene",
    // [Auto-translated] "Rating count"
    rateCount: "Broj ocjena",
    // [Auto-translated] "Rating configuration"
    autoGenerate: "Konfiguracija ocjene",
    slider: {
      // [Auto-translated] "Min value"
      min: "Minimalna vrijednost",
      // [Auto-translated] "Max value"
      max: "Maksimalna vrijednost",
      // [Auto-translated] "Step value"
      step: "Vrijednost koraka",
      // [Auto-translated] "Show scale labels"
      showLabels: "Prikaz oznaka ljestvice",
      // [Auto-translated] "Show tooltips"
      tooltipVisibility: "Prikaži opise alata",
      // [Auto-translated] "Allow thumb crossing"
      allowSwap: "Dopustite križanje palca",
      // [Auto-translated] "Number of auto-generated labels"
      labelCount: "Broj automatski generiranih naljepnica",
      // [Auto-translated] "Min value expression"
      minValueExpression: "Izraz minimalne vrijednosti",
      // [Auto-translated] "Max value expression"
      maxValueExpression: "Izraz maksimalne vrijednosti",
      // [Auto-translated] "Scale labels configuration"
      autoGenerate: "Konfiguracija naljepnica vage",
      // [Auto-translated] "Slider type"
      sliderType: "Vrsta klizača",
      // [Auto-translated] "Min range length"
      minRangeLength: "Minimalna duljina raspona",
      // [Auto-translated] "Max range length"
      maxRangeLength: "Maksimalna duljina dometa",
      // [Auto-translated] "Custom labels"
      customLabels: "Prilagođene naljepnice",
      // [Auto-translated] "Label format"
      labelFormat: "Format naljepnice",
      // [Auto-translated] "Tooltip format"
      tooltipFormat: "Format opisa alata"
    },
    imagemap: {
      // [Auto-translated] "Image URL"
      imageLink: "URL slike",
      // [Auto-translated] "Areas"
      areas: "Područja",
      // [Auto-translated] "Allow multiple selections"
      multiSelect: "Dopustite višestruke odabire",
      // [Auto-translated] "Value property name"
      valuePropertyName: "Naziv vrijednosne nekretnine",
      // [Auto-translated] "Shape"
      shape: "Oblik",
      // [Auto-translated] "Idle fill color"
      idleFillColor: "Boja za popunu u mirovanju",
      // [Auto-translated] "Idle stroke color"
      idleStrokeColor: "Boja praznog hoda",
      // [Auto-translated] "Idle stroke width"
      idleStrokeWidth: "Širina hoda u praznom hodu",
      // [Auto-translated] "Hover fill color"
      hoverFillColor: "Boja za popunjavanje mišem",
      // [Auto-translated] "Hover stroke color"
      hoverStrokeColor: "Boja poteza lebdenja",
      // [Auto-translated] "Hover stroke width"
      hoverStrokeWidth: "Širina pokreta lebdenja",
      // [Auto-translated] "Selected fill color"
      selectedFillColor: "Odabrana boja za popunu",
      // [Auto-translated] "Selected stroke color"
      selectedStrokeColor: "Odabrana boja poteza",
      // [Auto-translated] "Selected stroke width"
      selectedStrokeWidth: "Odabrana širina poteza",
      // [Auto-translated] "Maximum selected areas"
      maxSelectedAreas: "Maksimalno odabrana područja",
      // [Auto-translated] "Minimum selected areas"
      minSelectedAreas: "Minimalno odabrana područja"
    },
    imagemaparea: {
      // [Auto-translated] "Value"
      value: "Vrijednost",
      // [Auto-translated] "Shape"
      shape: "Oblik",
      // [Auto-translated] "Coordinates"
      coords: "Koordinate",
      // [Auto-translated] "Idle fill color"
      idleFillColor: "Boja za popunu u mirovanju",
      // [Auto-translated] "Idle stroke color"
      idleStrokeColor: "Boja praznog hoda",
      // [Auto-translated] "Idle stroke width"
      idleStrokeWidth: "Širina hoda u praznom hodu",
      // [Auto-translated] "Hover fill color"
      hoverFillColor: "Boja za popunjavanje mišem",
      // [Auto-translated] "Hover stroke color"
      hoverStrokeColor: "Boja poteza lebdenja",
      // [Auto-translated] "Hover stroke width"
      hoverStrokeWidth: "Širina pokreta lebdenja",
      // [Auto-translated] "Selected fill color"
      selectedFillColor: "Odabrana boja za popunu",
      // [Auto-translated] "Selected stroke color"
      selectedStrokeColor: "Odabrana boja poteza",
      // [Auto-translated] "Selected stroke width"
      selectedStrokeWidth: "Odabrana širina poteza"
    },
    file: {
      // [Auto-translated] "Image height"
      imageHeight: "Visina slike",
      // [Auto-translated] "Image width"
      imageWidth: "Širina slike",
      // [Auto-translated] "Confirm file deletion"
      confirmDelete: "Potvrdi brisanje datoteke"
    },
    // [Auto-translated] "Hide the question if it has no choices"
    hideIfChoicesEmpty: "Sakrij pitanje ako nema izbora",
    // "Minimum width"
    minWidth: "Minimalna širina (u CSS-prihvaćenim vrijednostima)",
    // "Maximum width"
    maxWidth: "Maksimalna širina (u CSS-prihvaćenim vrijednostima)",
    // "Width"
    width: "Širina (u CSS-prihvaćenim vrijednostima)",
    // [Auto-translated] "Show column headers"
    showHeader: "Pokaži zaglavlja stupaca",
    // [Auto-translated] "Show horizontal scrollbar"
    horizontalScroll: "Pokaži vodoravni klizač",
    // [Auto-translated] "Minimum column width"
    columnMinWidth: "Minimalna širina stupca",
    // [Auto-translated] "Row header width"
    rowTitleWidth: "Širina zaglavlja retka",
    // "Value to store when \"True\" is selected"
    valueTrue: "Vrijednost \"True\"",
    // "Value to store when \"False\" is selected"
    valueFalse: "Vrijednost \"False\"",
    // "\"Value is below minimum\" error message"
    minErrorText: "Poruka o pogrešci \"Vrijednost je ispod minimuma\"",
    // "\"Value exceeds maximum\" error message"
    maxErrorText: "Poruka o pogrešci \"Vrijednost premašuje maksimum\"",
    // [Auto-translated] "\"Value does not match step size\" error message"
    stepErrorText: "Poruka o pogrešci \"Vrijednost ne odgovara veličini koraka\"",
    // "\"Empty comment\" error message"
    otherErrorText: "Poruka o pogrešci \"Prazan komentar\"",
    // "Error message for duplicate responses"
    keyDuplicationError: "Poruka o pogrešci \"Nejedinstvena vrijednost ključa\"",
    // [Auto-translated] "Minimum choices to select"
    minSelectedChoices: "Minimalni izbori za odabir",
    // [Auto-translated] "Maximum choices to select"
    maxSelectedChoices: "Maksimalan izbor za odabir",
    // [Auto-translated] "Logo width"
    logoWidth: "Širina logotipa",
    // [Auto-translated] "Logo height"
    logoHeight: "Visina logotipa",
    // "Read-only"
    readOnly: "Samo za čitanje",
    // [Auto-translated] "Read-only mode"
    readOnlyMode: "Način samo za čitanje",
    // [Auto-translated] "Disable the read-only mode if"
    enableIf: "Onemogućite način rada samo za čitanje ako",
    // "\"No rows\" message"
    noRowsText: "Poruka \"Bez redaka\"",
    // [Auto-translated] "Separate special choices"
    separateSpecialChoices: "Zasebni posebni izbori",
    // [Auto-translated] "Copy choices from the following question"
    choicesFromQuestion: "Kopiraj odabire iz sljedećeg pitanja",
    // [Auto-translated] "Which choice options to copy"
    choicesFromQuestionMode: "Koje opcije izbora kopirati",
    // [Auto-translated] "Use values from the following matrix column or panel question as choice IDs"
    choiceValuesFromQuestion: "Koristite vrijednosti iz sljedećeg stupca matrice ili pitanja panela kao ID-ove izbora",
    // [Auto-translated] "Use values from the following matrix column or panel question as choice texts"
    choiceTextsFromQuestion: "Koristite vrijednosti iz sljedećeg stupca matrice ili pitanja na ploči kao tekstove izbora",
    // [Auto-translated] "Display page titles in the progress bar"
    progressBarShowPageTitles: "Prikaz naslova stranica na traci napretka",
    // [Auto-translated] "Display navigation text in the progress bar"
    progressBarShowNavigationText: "Prikaži tekst navigacije u traci napretka",
    // [Auto-translated] "Navigation text alignment"
    progressBarNavigationTextLocation: "Poravnanje navigacijskog teksta",
    // [Auto-translated] "Display page numbers in the progress bar"
    progressBarShowPageNumbers: "Prikaz brojeva stranica na traci napretka",
    // [Auto-translated] "Add a comment box"
    showCommentArea: "Dodavanje okvira za komentare",
    // [Auto-translated] "Placeholder text for the comment box"
    commentPlaceholder: "Tekst rezerviranog mjesta za okvir za komentare",
    // [Auto-translated] "Show the labels as extreme values"
    displayRateDescriptionsAsExtremeItems: "Prikaz oznaka kao ekstremnih vrijednosti",
    // [Auto-translated] "Row order"
    rowOrder: "Redoslijed redaka",
    // [Auto-translated] "Nested column count"
    columnColCount: "Broj ugniježđenih stupaca",
    // [Auto-translated] "Correct Answer"
    correctAnswer: "Točan odgovor",
    // [Auto-translated] "Default Values"
    defaultPanelValue: "Zadane vrijednosti",
    // [Auto-translated] "Cell Texts"
    cells: "Tekstovi ćelija",
    // [Auto-translated] "Select a file or paste a file link..."
    fileInputPlaceholder: "Odabir datoteke ili lijepljenje veze na datoteku...",
    // "Prevent duplicate responses in the following column"
    keyName: "Stupac ključa",
    itemvalue: {
      // [Auto-translated] "Make the option visible if"
      visibleIf: "Učini mogućnost vidljivom ako",
      // [Auto-translated] "Make the option selectable if"
      enableIf: "Učini mogućnost odabranom ako"
    },
    "itemvalue@rows": {
      // [Auto-translated] "Make the row visible if"
      visibleIf: "Učini redak vidljivim ako",
      // [Auto-translated] "Make the row editable if"
      enableIf: "Učinite redak mogućim za uređivanje ako"
    },
    imageitemvalue: {
      // "Alt text"
      text: "Zamjenski tekst"
    },
    // "Logo alignment"
    logoPosition: "Položaj logotipa",
    // [Auto-translated] "Preview mode"
    previewMode: "Način pregleda",
    // [Auto-translated] "Enable grid layout"
    gridLayoutEnabled: "Omogućivanje izgleda rešetke",
    // [Auto-translated] "Grid columns"
    gridLayoutColumns: "Stupci rešetke",
    // [Auto-translated] "Mask settings"
    maskSettings: "Postavke maske",
    // [Auto-translated] "Row details error message alignment"
    detailErrorLocation: "Poravnanje poruke o pogrešci s pojedinostima retka",
    // Creator tabs
    tabs: {
      // "General"
      general: "Općenito",
      // "HTML Editor"
      html: "Html Editor",
      // "Columns"
      columns: "Stupce",
      // "Rows"
      rows: "Redaka",
      // [Auto-translated] "Entries"
      entries: "Prijave",
      // "Choice Options"
      choices: "Izbora",
      // "Items"
      items: "Stavke",
      // "Visible If"
      visibleIf: "Vidljivo ako",
      // "Editable If"
      enableIf: "Omogući ako",
      // "Required If"
      requiredIf: "Potrebno ako",
      // "Rating Values"
      rateValues: "Vrijednosti cijena",
      // [Auto-translated] "Slider Settings"
      sliderSettings: "Postavke klizača",
      // [Auto-translated] "Filter Settings"
      filterSettings: "Postavke filtera",
      // [Auto-translated] "Filter Presets"
      filterPresets: "Predlošci filtera",
      // "Choices from a Web Service"
      choicesByUrl: "Izbori s weba",
      // "Numbering"
      numbering: "Numeriranje",
      // "Validators"
      validators: "Validatori",
      // "Navigation"
      navigation: "Navigacija",
      // "Question Settings"
      question: "Pitanje",
      // "Pages"
      pages: "Stranice",
      // [Auto-translated] "Regional Formats"
      regionalFormat: "Regionalni formati",
      // "Quiz Mode"
      timer: "Timer/Kviz",
      // "Calculated Values"
      calculatedValues: "Izračunate vrijednosti",
      // "Triggers"
      triggers: "Aktivira",
      // "Title template"
      templateTitle: "Naslov predloška",
      // "Totals"
      totals: "Zbrojeve",
      // "Conditions"
      logic: "Logika",
      // [Auto-translated] "Input Mask Settings"
      mask: "Postavke maske za unos",
      layout: {
        // [Auto-translated] "Panel Layout"
        panel: "Izgled ploče",
        // [Auto-translated] "Layout"
        question: "Tlocrt",
        // [Auto-translated] "Layout"
        base: "Tlocrt"
      },
      // "Data"
      data: "Podataka",
      // "Validation"
      validation: "Provjera valjanosti",
      // "Individual Cell Texts"
      cells: "Ćelije",
      // "\"Thank You\" Page"
      showOnCompleted: "Prikazuje se na dovršenom",
      // "Logo in the Survey Header"
      logo: "Logotip u naslovu ankete",
      // [Auto-translated] "Expression"
      expression: "Izraz",
      // [Auto-translated] "Question Settings"
      questionSettings: "Postavke pitanja",
      // "Header"
      header: "Zaglavlje",
      // "Background"
      background: "Pozadina",
      // "Appearance"
      appearance: "Izgled",
      // [Auto-translated] "Accent colors"
      accentColors: "Naglašavajuće boje",
      // [Auto-translated] "Surface background"
      surfaceBackground: "Pozadina površine",
      // [Auto-translated] "Scaling"
      scaling: "Skaliranje",
      // "Others"
      others: "Drugi"
    },
    // "Items"
    items: "[ Stavke: {0} ]",
    // [Auto-translated] "Make choices visible if"
    choicesVisibleIf: "Učinite izbore vidljivima ako",
    // [Auto-translated] "Make choices selectable if"
    choicesEnableIf: "Mogućnost odabira odabira ako",
    // [Auto-translated] "Increase the inner indent"
    innerIndent: "Povećajte unutarnju uvlaku",
    // [Auto-translated] "Use answers from the last entry as default"
    copyDefaultValueFromLastEntry: "Koristite odgovore iz posljednjeg unosa kao standardne",
    // [Auto-translated] "Type expression here..."
    emptyExpressionPlaceHolder: "Ovdje upišite izraz...",
    // [Auto-translated] "Clear hidden question values"
    clearIfInvisible: "Brisanje skrivenih vrijednosti pitanja",
    // [Auto-translated] "Store values in the following property"
    valuePropertyName: "Pohranite vrijednosti u sljedeće svojstvo",
    // [Auto-translated] "Enable search-as-you-type"
    searchEnabled: "Omogućite pretraživanje dok upisujete",
    // [Auto-translated] "Hide selected items"
    hideSelectedItems: "Sakrij odabrane stavke",
    // [Auto-translated] "Collapse the dropdown upon selection"
    closeOnSelect: "Sažmi padajući izbornik nakon odabira",
    // [Auto-translated] "Vertical alignment within cells"
    verticalAlign: "Okomito poravnanje unutar ćelija",
    // [Auto-translated] "Alternate row colors"
    alternateRows: "Alternativne boje redaka",
    // [Auto-translated] "Make columns visible if"
    columnsVisibleIf: "Učinite stupce vidljivima ako",
    // [Auto-translated] "Make rows visible if"
    rowsVisibleIf: "Učinite redove vidljivima ako",
    // [Auto-translated] "Placeholder text for the comment box"
    otherPlaceholder: "Tekst rezerviranog mjesta za okvir za komentare",
    // [Auto-translated] "Placeholder text for Local file"
    filePlaceholder: "Rezervirano mjesto za tekst za lokalnu datoteku",
    // [Auto-translated] "Placeholder text for Camera"
    photoPlaceholder: "Rezervirano mjesto za tekst za kameru",
    // [Auto-translated] "Placeholder text for Local file or Camera"
    fileOrPhotoPlaceholder: "Tekst rezerviranog mjesta za lokalnu datoteku ili kameru",
    // [Auto-translated] "Rating icon"
    rateType: "Ikona ocjenjivanja",
    // [Auto-translated] "Ex.: https://api.example.com/books"
    url_placeholder: "Npr.: https://api.example.com/books",
    // [Auto-translated] "Ex.: categories.fiction"
    path_placeholder: "Ex.: kategorije.fiction",
    // [Auto-translated] "Ex.: a)"
    questionStartIndex_placeholder: "Npr.: a)",
    // [Auto-translated] "Ex.: 6in"
    width_placeholder: "Npr.: 6 inča",
    // [Auto-translated] "Ex.: 600px"
    minWidth_placeholder: "Npr.: 600px",
    // [Auto-translated] "Ex.: 50%"
    maxWidth_placeholder: "Npr.: 50%",
    // "auto"
    imageHeight_placeholder: "Автоматично",
    // "auto"
    imageWidth_placeholder: "Автоматично",
    // [Auto-translated] "Ex.: 100px"
    itemTitleWidth_placeholder: "Primjer: 100px",
    theme: {
      // [Auto-translated] "Theme"
      themeName: "Tema",
      // [Auto-translated] "Question appearance"
      isPanelless: "Izgled pitanja",
      // [Auto-translated] "Background and corner radius"
      editorPanel: "Polumjer pozadine i kuta",
      // [Auto-translated] "Background and corner radius"
      questionPanel: "Polumjer pozadine i kuta",
      // [Auto-translated] "Accent color"
      primaryColor: "Boja isticanja",
      // [Auto-translated] "Panel and question box opacity"
      panelBackgroundTransparency: "Neprozirnost panela i okvira za pitanja",
      // [Auto-translated] "Input element opacity"
      questionBackgroundTransparency: "Neprozirnost ulaznog elementa",
      // [Auto-translated] "Survey font size"
      fontSize: "Veličina fonta upitnika",
      // [Auto-translated] "Survey scale factor"
      scale: "Faktor skale ankete",
      // [Auto-translated] "Corner radius"
      cornerRadius: "Kutni radijus",
      // [Auto-translated] "Advanced mode"
      advancedMode: "Napredni način rada",
      // [Auto-translated] "Title font"
      pageTitle: "Font naslova",
      // [Auto-translated] "Description font"
      pageDescription: "Opisni font",
      // [Auto-translated] "Title font"
      questionTitle: "Font naslova",
      // [Auto-translated] "Description font"
      questionDescription: "Opisni font",
      // [Auto-translated] "Font"
      inputContent: "Krstionica",
      // [Auto-translated] "Opacity"
      backgroundOpacity: "Neprozirnost", // Auto-generated string
      // [Auto-translated] "Survey font family"
      "--sjs2-typography-font-family-text": "Obitelj fontova za pregled",
      // [Auto-translated] "Background color"
      "--sjs2-color-utility-surface-survey": "Boja pozadine",
      // [Auto-translated] "Accent background colors"
      "--sjs2-color-project-brand-600": "Akcentne boje pozadine",
      // [Auto-translated] "Accent foreground colors"
      "--sjs2-color-fg-brand-on-primary": "Akcentne boje u prvom planu",
      // [Auto-translated] "Error message colors"
      "--sjs2-color-bg-alert-primary": "Boje poruka o pogrešci",
      // [Auto-translated] "Shadow effects"
      "--sjs2-border-effect-surface-default": "Efekti sjene",
      // [Auto-translated] "Shadow effects"
      "--sjs2-border-effect-component-formbox-default": "Efekti sjene",
      // [Auto-translated] "Colors"
      "--sjs2-color-component-input-default-line": "Boje"
    },
    "header@header": {
      // [Auto-translated] "View"
      headerView: "Pogled",
      // [Auto-translated] "Logo alignment"
      logoPosition: "Poravnanje logotipa",
      // [Auto-translated] "Survey title font"
      surveyTitle: "Font naslova upitnika",
      // [Auto-translated] "Survey description font"
      surveyDescription: "Font opisa upitnika",
      // [Auto-translated] "Survey title font"
      headerTitle: "Font naslova upitnika",
      // [Auto-translated] "Survey description font"
      headerDescription: "Font opisa upitnika",
      // [Auto-translated] "Content area width"
      inheritWidthFrom: "Širina područja sadržaja",
      // [Auto-translated] "Text width"
      textAreaWidth: "Širina teksta",
      // [Auto-translated] "Background color"
      backgroundColorSwitch: "Boja pozadine",
      // [Auto-translated] "Background image"
      backgroundImage: "Pozadinska slika",
      // [Auto-translated] "Opacity"
      backgroundImageOpacity: "Neprozirnost",
      // [Auto-translated] "Overlap"
      overlapEnabled: "Preklapanje",
      // [Auto-translated] "Logo alignment"
      logoPositionX: "Poravnanje logotipa",
      // [Auto-translated] "Survey title alignment"
      titlePositionX: "Poravnanje naslova upitnika",
      // [Auto-translated] "Survey description alignment"
      descriptionPositionX: "Poravnanje opisa upitnika"
    }
  },
  // Property values
  pv: {
    // [Auto-translated] "true"
    "true": "istinit",
    // [Auto-translated] "false"
    "false": "lažan",
    // [Auto-translated] "Local file"
    file: "Lokalna datoteka",
    // [Auto-translated] "Camera"
    camera: "Kamera",
    // [Auto-translated] "Local file or Camera"
    "file-camera": "Lokalna datoteka ili kamera",
    // "Inherit"
    inherit: "naslijediti",
    // "Inherit"
    default: "zadani",
    // "Initial"
    initial: "početni",
    // "Random"
    random: "slučajan",
    // "Collapsed"
    collapsed: "srušio",
    // "Expanded"
    expanded: "proširio",
    // "None"
    none: "nitko",
    // "Ascending"
    asc: "uzlazno",
    // "Descending"
    desc: "silazno",
    // [Auto-translated] "Selected"
    selected: "Odabrani",
    // [Auto-translated] "Unselected"
    unselected: "Neodabrano",
    // [Auto-translated] "decimal"
    decimal: "decimala",
    // [Auto-translated] "currency"
    currency: "valuta",
    // [Auto-translated] "percent"
    percent: "posto",
    // "First panel is expanded"
    firstExpanded: "firstExpanded",
    // "Hide question numbers"
    off: "isključeno",
    // "List"
    list: "popis",
    // [Auto-translated] "Carousel"
    carousel: "Vrtuljak",
    // [Auto-translated] "Tabs"
    tab: "Tabulatori",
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
    left: "lijevo",
    // [Auto-translated] "Right"
    right: "Desno",
    // [Auto-translated] "Center"
    center: "Središte",
    // [Auto-translated] "Left and right"
    leftRight: "Lijevo i desno",
    // [Auto-translated] "Middle"
    middle: "Sredina",
    // [Auto-translated] "color"
    color: "boja",
    // [Auto-translated] "date"
    date: "datum",
    // [Auto-translated] "datetime"
    datetime: "datum i vrijeme",
    // [Auto-translated] "datetime-local"
    "datetime-local": "datetime-local",
    // [Auto-translated] "email"
    email: "E-pošta",
    // [Auto-translated] "month"
    month: "mjesec",
    // [Auto-translated] "number"
    number: "broj",
    // [Auto-translated] "password"
    password: "lozinka",
    // [Auto-translated] "range"
    range: "domet",
    // [Auto-translated] "tel"
    tel: "Tel",
    // [Auto-translated] "text"
    text: "Tekstualna poruka",
    // [Auto-translated] "time"
    time: "Vrijeme",
    // [Auto-translated] "url"
    url: "URL",
    // [Auto-translated] "week"
    week: "tjedan",
    // "Hidden"
    hidden: "hidden",
    // [Auto-translated] "Contain"
    contain: "Sadržavati",
    // [Auto-translated] "Cover"
    cover: "Pokriti",
    // [Auto-translated] "Fill"
    fill: "Ispuniti",
    // [Auto-translated] "Next"
    next: "Sljedeći",
    // [Auto-translated] "Last"
    last: "Trajati",
    // "Upon survey completion"
    onComplete: "onComplete",
    // "When question gets hidden"
    onHidden: "onHidden",
    // [Auto-translated] "When question or its panel/page gets hidden"
    onHiddenContainer: "Kada se pitanje ili njegova ploča/stranica sakrije",
    clearInvisibleValues: {
      // [Auto-translated] "Never"
      none: "Nikada"
    },
    clearIfInvisible: {
      // [Auto-translated] "Never"
      none: "Nikada"
    },
    readOnlyMode: {
      // [Auto-translated] "Read-only"
      readonly: "Samo za čitanje",
      // [Auto-translated] "View"
      view: "Pogled"
    },
    // [Auto-translated] "Radio buttons"
    radio: "Radio tipke",
    inputType: {
      // [Auto-translated] "Color"
      color: "Boja",
      // [Auto-translated] "Date"
      date: "Datum",
      // [Auto-translated] "Date and Time"
      "datetime-local": "Datum i vrijeme",
      // [Auto-translated] "Email"
      email: "E-pošta",
      // [Auto-translated] "Month"
      month: "Mjesec",
      // [Auto-translated] "Number"
      number: "Broj",
      // [Auto-translated] "Password"
      password: "Lozinka",
      // [Auto-translated] "Range"
      range: "Domet",
      // [Auto-translated] "Phone Number"
      tel: "Telefonski broj",
      // [Auto-translated] "Text"
      text: "Tekstualna poruka",
      // [Auto-translated] "Time"
      time: "Vrijeme",
      // [Auto-translated] "URL"
      url: "URL",
      // [Auto-translated] "Week"
      week: "Tjedan"
    },
    sliderType: {
      // [Auto-translated] "Single-Value"
      single: "Jedna vrijednost",
      // [Auto-translated] "Range"
      range: "Domet"
    },
    tooltipVisibility: {
      // [Auto-translated] "Auto"
      auto: "Automobil",
      // [Auto-translated] "Always"
      always: "Uvijek",
      // [Auto-translated] "Never"
      never: "Nikada"
    },
    notificationType: {
      // [Auto-translated] "Error"
      error: "Greška",
      // [Auto-translated] "Warning"
      warning: "Upozorenje",
      // [Auto-translated] "Informational"
      info: "Informativan"
    },
    cameraFacingMode: {
      // [Auto-translated] "Front"
      user: "Prednji dio",
      // [Auto-translated] "Rear"
      environment: "Stražnji dio"
    },
    acceptedCategories: {
      // [Auto-translated] "Images"
      image: "Slike",
      // [Auto-translated] "Videos"
      video: "Videozapisi",
      // [Auto-translated] "Audio"
      audio: "Audio",
      // [Auto-translated] "Documents"
      document: "Dokumenti",
      // [Auto-translated] "Archives"
      archive: "Arhiva",
      // [Auto-translated] "Custom"
      custom: "Običaj"
    },
    autocomplete: {
      // [Auto-translated] "Full Name"
      name: "Puno ime i prezime",
      // [Auto-translated] "Prefix"
      "honorific-prefix": "Prefiks",
      // [Auto-translated] "First Name"
      "given-name": "Ime",
      // [Auto-translated] "Middle Name"
      "additional-name": "Srednje ime",
      // [Auto-translated] "Last Name"
      "family-name": "Prezime",
      // [Auto-translated] "Suffix"
      "honorific-suffix": "Sufiks",
      // [Auto-translated] "Nickname"
      nickname: "Nadimak",
      // [Auto-translated] "Job Title"
      "organization-title": "Naziv radnog mjesta",
      // [Auto-translated] "User Name"
      username: "Korisničko ime",
      // [Auto-translated] "New Password"
      "new-password": "Nova lozinka",
      // [Auto-translated] "Current Password"
      "current-password": "Trenutna lozinka",
      // [Auto-translated] "Organization Name"
      organization: "Naziv tvrtke ili ustanove",
      // [Auto-translated] "Full Street Address"
      "street-address": "Puna adresa",
      // [Auto-translated] "Address Line 1"
      "address-line1": "Redak adrese 1",
      // [Auto-translated] "Address Line 2"
      "address-line2": "Redak adrese 2",
      // [Auto-translated] "Address Line 3"
      "address-line3": "Redak adrese 3",
      // [Auto-translated] "Level 4 Address"
      "address-level4": "Adresa razine 4",
      // [Auto-translated] "Level 3 Address"
      "address-level3": "Adresa razine 3",
      // [Auto-translated] "Level 2 Address"
      "address-level2": "Adresa razine 2",
      // [Auto-translated] "Level 1 Address"
      "address-level1": "Adresa razine 1",
      // [Auto-translated] "Country Code"
      country: "Pozivni broj zemlje",
      // [Auto-translated] "Country Name"
      "country-name": "Naziv zemlje",
      // [Auto-translated] "Postal Code"
      "postal-code": "Poštanski broj",
      // [Auto-translated] "Cardholder Name"
      "cc-name": "Ime vlasnika kartice",
      // [Auto-translated] "Cardholder First Name"
      "cc-given-name": "Ime vlasnika kartice",
      // [Auto-translated] "Cardholder Middle Name"
      "cc-additional-name": "Srednje ime vlasnika kartice",
      // [Auto-translated] "Cardholder Last Name"
      "cc-family-name": "Prezime vlasnika kartice",
      // [Auto-translated] "Credit Card Number"
      "cc-number": "Broj kreditne kartice",
      // [Auto-translated] "Expiration Date"
      "cc-exp": "Isteka",
      // [Auto-translated] "Expiration Month"
      "cc-exp-month": "Mjesec isteka",
      // [Auto-translated] "Expiration Year"
      "cc-exp-year": "Godina isteka",
      // [Auto-translated] "Card Security Code"
      "cc-csc": "Sigurnosni kod kartice",
      // [Auto-translated] "Credit Card Type"
      "cc-type": "Vrsta kreditne kartice",
      // [Auto-translated] "Transaction Currency"
      "transaction-currency": "Valuta transakcije",
      // [Auto-translated] "Transaction Amount"
      "transaction-amount": "Iznos transakcije",
      // [Auto-translated] "Preferred Language"
      language: "Preferirani jezik",
      // [Auto-translated] "Birthday"
      bday: "Rođendan",
      // [Auto-translated] "Birthday Day"
      "bday-day": "Rođendanski dan",
      // [Auto-translated] "Birthday Month"
      "bday-month": "Rođendanski mjesec",
      // [Auto-translated] "Birthday Year"
      "bday-year": "Godina rođenja",
      // [Auto-translated] "Gender"
      sex: "Spol",
      // [Auto-translated] "Website URL"
      url: "URL web stranice",
      // [Auto-translated] "Profile Photo"
      photo: "Profilna fotografija",
      // [Auto-translated] "Telephone Number"
      tel: "Telefonski broj",
      // [Auto-translated] "Country Code for Phone"
      "tel-country-code": "Pozivni broj za telefon",
      // [Auto-translated] "National Telephone Number"
      "tel-national": "Nacionalni telefonski broj",
      // [Auto-translated] "Area Code"
      "tel-area-code": "Pozivni broj",
      // [Auto-translated] "Local Phone Number"
      "tel-local": "Lokalni telefonski broj",
      // [Auto-translated] "Local Phone Prefix"
      "tel-local-prefix": "Prefiks lokalnog telefona",
      // [Auto-translated] "Local Phone Suffix"
      "tel-local-suffix": "Sufiks lokalnog telefona",
      // [Auto-translated] "Phone Extension"
      "tel-extension": "Proširenje telefona",
      // [Auto-translated] "Email Address"
      email: "Adresa e-pošte",
      // [Auto-translated] "Instant Messaging Protocol"
      impp: "Protokol za razmjenu izravnih poruka"
    },
    maskType: {
      // [Auto-translated] "None"
      none: "Nijedan",
      // [Auto-translated] "Pattern"
      pattern: "Uzorak",
      // [Auto-translated] "Numeric"
      numeric: "Brojčani",
      // [Auto-translated] "Date and Time"
      datetime: "Datum i vrijeme",
      // [Auto-translated] "Currency"
      currency: "Valuta"
    },
    inputTextAlignment: {
      // [Auto-translated] "Auto"
      auto: "Automobil",
      // [Auto-translated] "Left"
      left: "Lijevo",
      // [Auto-translated] "Right"
      right: "Desno"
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
      standard: "Izvorna struktura",
      // [Auto-translated] "Show all questions on one page"
      singlePage: "Pokaži sva pitanja na jednoj stranici",
      // [Auto-translated] "Show single question per page"
      questionPerPage: "Pokaži jedno pitanje po stranici",
      // [Auto-translated] "Show single input field per page"
      inputPerPage: "Prikaz jednog polja za unos po stranici"
    },
    // [Auto-translated] "Show all questions"
    allQuestions: "Prikaži sva pitanja",
    // [Auto-translated] "Show answered questions only"
    answeredQuestions: "Prikaži samo odgovorena pitanja",
    // [Auto-translated] "Completed pages"
    pages: "Dovršene stranice",
    // [Auto-translated] "Answered questions"
    questions: "Odgovorena pitanja",
    // [Auto-translated] "Answered required questions"
    requiredQuestions: "Odgovoreno na obavezna pitanja",
    // [Auto-translated] "Valid answers"
    correctQuestions: "Valjani odgovori",
    // [Auto-translated] "Completed pages (button UI)"
    buttons: "Dovršene stranice (korisničko sučelje gumba)",
    // [Auto-translated] "Under the input field"
    underInput: "Ispod polja za unos",
    // [Auto-translated] "Under the question title"
    underTitle: "Pod naslovom pitanja",
    // [Auto-translated] "On lost focus"
    onBlur: "O izgubljenom fokusu",
    // [Auto-translated] "While typing"
    onTyping: "Tijekom tipkanja",
    // [Auto-translated] "Under the row"
    underRow: "Ispod retka",
    // [Auto-translated] "Under the row, display one section only"
    underRowSingle: "Ispod retka prikažite samo jedan odjeljak",
    // "Auto"
    auto: "Automobil",
    // [Auto-translated] "Always"
    always: "Uvijek",
    timerInfoMode: {
      // "Both"
      combined: "Oba"
    },
    addRowButtonLocation: {
      // [Auto-translated] "Based on matrix layout"
      default: "Na temelju matričnog izgleda"
    },
    panelsState: {
      // [Auto-translated] "Locked"
      default: "Zaključan",
      // [Auto-translated] "Collapse all"
      collapsed: "Sažmi sve",
      // [Auto-translated] "Expand all"
      expanded: "Proširi sve",
      // [Auto-translated] "First expanded"
      firstExpanded: "Prvo prošireno"
    },
    widthMode: {
      // [Auto-translated] "Static"
      static: "Statički",
      // [Auto-translated] "Responsive"
      responsive: "Odgovarajući"
    },
    contentMode: {
      // [Auto-translated] "Image"
      image: "Slika",
      // [Auto-translated] "Video"
      video: "Video",
      // [Auto-translated] "YouTube"
      youtube: "YouTube"
    },
    displayMode: {
      // [Auto-translated] "Buttons"
      buttons: "Gumbe",
      // [Auto-translated] "Dropdown"
      dropdown: "Padajući izbornik",
      // [Auto-translated] "Segmented toggle"
      segmented: "Segmentirani prekidač",
      // [Auto-translated] "Radio buttons"
      radio: "Radio tipke",
      // [Auto-translated] "Checkbox"
      checkbox: "Kvačica",
      // [Auto-translated] "Switch"
      switch: "Prekidač",
      // [Auto-translated] "Custom"
      custom: "Običaj"
    },
    rateColorMode: {
      // [Auto-translated] "Default"
      default: "Propust",
      // [Auto-translated] "Scale"
      scale: "Vaga"
    },
    scaleColorMode: {
      // [Auto-translated] "Monochrome"
      monochrome: "Jednobojni",
      // [Auto-translated] "Colored"
      colored: "Boji"
    },
    autoGenerate: {
      // [Auto-translated] "Auto-generate"
      "true": "Automatsko generiranje",
      // [Auto-translated] "Manual"
      "false": "Priručnik"
    },
    rateType: {
      // [Auto-translated] "Labels"
      labels: "Natpise",
      // [Auto-translated] "Stars"
      stars: "Zvijezde",
      // [Auto-translated] "Smileys"
      smileys: "Smajlići"
    },
    state: {
      // [Auto-translated] "Locked"
      default: "Zaključan"
    },
    showQuestionNumbers: {
      // [Auto-translated] "Auto-numbering"
      default: "Automatsko numeriranje",
      // [Auto-translated] "Auto-numbering"
      on: "Automatsko numeriranje",
      // [Auto-translated] "Reset on each page"
      onPage: "Vrati izvorno na svaku stranicu",
      // [Auto-translated] "Reset on each panel"
      onpanel: "Resetirajte na svakoj ploči",
      // [Auto-translated] "Recursive numbering"
      recursive: "Rekurzivno numeriranje",
      // [Auto-translated] "No numbering"
      off: "Bez numeriranja"
    },
    descriptionLocation: {
      // [Auto-translated] "Under the question title"
      underTitle: "Pod naslovom pitanja",
      // [Auto-translated] "Under the input field"
      underInput: "Ispod polja za unos"
    },
    selectToRankAreasLayout: {
      // [Auto-translated] "Next to choices"
      horizontal: "Pored izbora",
      // [Auto-translated] "Above choices"
      vertical: "Iznad izbora"
    },
    displayStyle: {
      // [Auto-translated] "Decimal"
      decimal: "Decimala",
      // [Auto-translated] "Currency"
      currency: "Valuta",
      // [Auto-translated] "Percentage"
      percent: "Postotak",
      // [Auto-translated] "Date"
      date: "Datum"
    },
    totalDisplayStyle: {
      // [Auto-translated] "Decimal"
      decimal: "Decimala",
      // [Auto-translated] "Currency"
      currency: "Valuta",
      // [Auto-translated] "Percentage"
      percent: "Postotak",
      // [Auto-translated] "Date"
      date: "Datum"
    },
    rowOrder: {
      // [Auto-translated] "Original"
      initial: "Originalan"
    },
    questionOrder: {
      // [Auto-translated] "Original"
      initial: "Originalan"
    },
    progressBarLocation: {
      // [Auto-translated] "Top"
      top: "Vrh",
      // [Auto-translated] "Bottom"
      bottom: "Dno",
      // [Auto-translated] "Top and bottom"
      topbottom: "Vrh i dno",
      // [Auto-translated] "Above the header"
      aboveheader: "Iznad zaglavlja",
      // [Auto-translated] "Below the header"
      belowheader: "Ispod zaglavlja",
      // [Auto-translated] "Hidden"
      off: "Skriven"
    },
    progressBarNavigationTextLocation: {
      // [Auto-translated] "Inline"
      inline: "Inline"
    },
    // [Auto-translated] "Sum"
    sum: "Suma",
    // [Auto-translated] "Count"
    count: "Brojati",
    // [Auto-translated] "Min"
    min: "Min",
    // [Auto-translated] "Max"
    max: "Max",
    // [Auto-translated] "Avg"
    avg: "Avg",
    searchMode: {
      // [Auto-translated] "Contains"
      contains: "Sadržava",
      // [Auto-translated] "Starts with"
      startsWith: "Počinje s"
    },
    backgroundImageFit: {
      // [Auto-translated] "Auto"
      auto: "Automobil",
      // [Auto-translated] "Cover"
      cover: "Pokriti",
      // [Auto-translated] "Contain"
      contain: "Sadržavati",
      // [Auto-translated] "Stretch"
      fill: "Parcela",
      // [Auto-translated] "Tile"
      tile: "Crijep"
    },
    backgroundImageAttachment: {
      // [Auto-translated] "Fixed"
      fixed: "Fiksirane",
      // [Auto-translated] "Scroll"
      scroll: "Svitak"
    },
    headerView: {
      // [Auto-translated] "Basic"
      basic: "Osnovni",
      // [Auto-translated] "Advanced"
      advanced: "Napredan"
    },
    inheritWidthFrom: {
      // [Auto-translated] "Same as survey"
      survey: "Isto kao i anketa",
      // [Auto-translated] "Same as container"
      container: "Isto kao spremnik"
    },
    backgroundColorSwitch: {
      // [Auto-translated] "None"
      none: "Nijedan",
      // [Auto-translated] "Accent color"
      accentColor: "Boja isticanja",
      // [Auto-translated] "Custom"
      custom: "Običaj"
    },
    colorPalette: {
      // [Auto-translated] "Light"
      light: "Svjetlo",
      // [Auto-translated] "Dark"
      dark: "Mračan"
    },
    isPanelless: {
      // [Auto-translated] "Default"
      "false": "Propust",
      // [Auto-translated] "Without Panels"
      "true": "Bez panela"
    },
    progressBarInheritWidthFrom: {
      // [Auto-translated] "Same as survey"
      survey: "Isto kao i anketa",
      // [Auto-translated] "Same as container"
      container: "Isto kao spremnik"
    },
    toolbarVisibility: {
      // [Auto-translated] "Always"
      always: "Uvijek",
      // [Auto-translated] "When the editor has focus"
      onFocus: "Kada uređivač ima fokus",
      // [Auto-translated] "When text is selected"
      onTextSelection: "Kada je tekst odabran",
      // [Auto-translated] "Never (keyboard shortcuts only)"
      never: "Nikad (samo prečaci na tipkovnici)"
    },
    showKeyboardHints: {
      // [Auto-translated] "Inherit"
      auto: "Naslijedi",
      // [Auto-translated] "Hide"
      "false": "Sakrij se",
      // [Auto-translated] "Show"
      "true": "Emisija"
    }
  },
  // Regions of the "Regional Formats" category. Unlike survey languages, a region can be
  regionLocales: {
    // [Auto-translated] "Arabic"
    ar: "Arapski",
    // [Auto-translated] "Bulgarian"
    bg: "Bugarski",
    // [Auto-translated] "Catalan"
    ca: "Katalonski",
    // [Auto-translated] "Czech"
    cs: "Češki",
    // [Auto-translated] "Welsh"
    cy: "Velški",
    // [Auto-translated] "Danish"
    da: "Danski",
    // [Auto-translated] "German"
    de: "Njemački",
    // [Auto-translated] "Greek"
    el: "Grčki",
    // [Auto-translated] "English"
    en: "Engleski",
    // [Auto-translated] "English (Australia)"
    "en-AU": "Engleski (Australija)",
    // [Auto-translated] "English (Canada)"
    "en-CA": "Engleski (Kanada)",
    // [Auto-translated] "English (United Kingdom)"
    "en-GB": "Engleski (Ujedinjeno Kraljevstvo)",
    // [Auto-translated] "English (Ireland)"
    "en-IE": "Engleski (Irska)",
    // [Auto-translated] "English (India)"
    "en-IN": "Engleski (Indija)",
    // [Auto-translated] "English (New Zealand)"
    "en-NZ": "Engleski (Novi Zeland)",
    // [Auto-translated] "English (South Africa)"
    "en-ZA": "Engleski (Južna Afrika)",
    // [Auto-translated] "Spanish"
    es: "Španjolski",
    // [Auto-translated] "Estonian"
    et: "Estonski",
    // [Auto-translated] "Basque"
    eu: "Baskijski",
    // [Auto-translated] "Persian"
    fa: "Perzijski",
    // [Auto-translated] "Finnish"
    fi: "Finski",
    // [Auto-translated] "Filipino"
    fil: "Filipinac",
    // [Auto-translated] "French"
    fr: "Francuski",
    // [Auto-translated] "French (Canada)"
    "fr-CA": "Francuski (Kanada)",
    // [Auto-translated] "French (Switzerland)"
    "fr-CH": "Francuski (Švicarska)",
    // [Auto-translated] "Hebrew"
    he: "Hebrejski",
    // [Auto-translated] "Hindi"
    hi: "Hindi",
    // [Auto-translated] "Croatian"
    hr: "Hrvatski",
    // [Auto-translated] "Haitian Creole"
    ht: "Haićanski kreolski",
    // [Auto-translated] "Hungarian"
    hu: "Mađarski",
    // [Auto-translated] "Indonesian"
    id: "Indonezijski",
    // [Auto-translated] "Icelandic"
    is: "Islandski",
    // [Auto-translated] "Italian"
    it: "Talijanski",
    // [Auto-translated] "Japanese"
    ja: "Japanski",
    // [Auto-translated] "Georgian"
    ka: "Gruzijski",
    // [Auto-translated] "Kazakh"
    kk: "Kazahstanski",
    // [Auto-translated] "Korean"
    ko: "Korejski",
    // [Auto-translated] "Lithuanian"
    lt: "Litvanski",
    // [Auto-translated] "Latvian"
    lv: "Latvijski",
    // [Auto-translated] "Macedonian"
    mk: "Makedonac",
    // [Auto-translated] "Burmese"
    mm: "Burmanski",
    // [Auto-translated] "Malay"
    ms: "Malajski",
    // [Auto-translated] "Dutch"
    nl: "Nizozemski",
    // [Auto-translated] "Dutch (Belgium)"
    "nl-BE": "Nizozemski (Belgija)",
    // [Auto-translated] "Norwegian"
    no: "Norveški",
    // [Auto-translated] "Polish"
    pl: "Poljski",
    // [Auto-translated] "Portuguese"
    pt: "Portugalski",
    // [Auto-translated] "Portuguese (Brazil)"
    "pt-BR": "Portugalski (Brazil)",
    // [Auto-translated] "Romanian"
    ro: "Rumunjski",
    // [Auto-translated] "Russian"
    ru: "Ruski",
    // [Auto-translated] "Slovak"
    sk: "Slovački",
    // [Auto-translated] "Slovenian"
    sl: "Slovenski",
    // [Auto-translated] "Serbian"
    sr: "Srpski",
    // [Auto-translated] "Swedish"
    sv: "Švedski",
    // [Auto-translated] "Swahili"
    sw: "Svahili",
    // [Auto-translated] "Telugu"
    tel: "Telugu",
    // [Auto-translated] "Tajik"
    tg: "Tadžik",
    // [Auto-translated] "Thai"
    th: "Tajlandski",
    // [Auto-translated] "Turkish"
    tr: "Turski",
    // [Auto-translated] "Ukrainian"
    uk: "Ukrajinski",
    // [Auto-translated] "Urdu"
    ur: "Urdu",
    // [Auto-translated] "Vietnamese"
    vi: "Vijetnamski",
    // [Auto-translated] "Chinese"
    zh: "Kineski",
    // [Auto-translated] "Chinese (Simplified)"
    "zh-CN": "Kineski (pojednostavljeno)",
    // [Auto-translated] "Chinese (Traditional)"
    "zh-TW": "Kineski (tradicionalni)"
  },
  // Operators
  op: {
    // "Empty"
    empty: "is empty",
    // "Not empty"
    notempty: "is not empty",
    // "Equals"
    equal: "equals",
    // "Does not equal"
    notequal: "not equals",
    // "Contains"
    contains: "contains",
    // "Does not contain"
    notcontains: "not contains",
    // "Any of"
    anyof: "any of",
    // [Auto-translated] "None of"
    noneof: "Ništa od",
    // "All of"
    allof: "all of",
    // "Greater than"
    greater: "greater",
    // "Less than"
    less: "less",
    // "Greater than or equal to"
    greaterorequal: "greater or equals",
    // "Less than or equal to"
    lessorequal: "less or equals",
    // [Auto-translated] "and"
    and: "i",
    // [Auto-translated] "or"
    or: "ili"
  },
  // Preview (Survey)
  ts: {
    // "Select the page to test it"
    selectPage: "Odaberite stranicu da biste je testirali:",
    // "Show invisible elements"
    showInvisibleElements: "Pokaži nevidljive elemente",
    // [Auto-translated] "Hide invisible elements"
    hideInvisibleElements: "Sakrij nevidljive elemente",
    // [Auto-translated] "Previous"
    prevPage: "Prethodan",
    // [Auto-translated] "Next"
    nextPage: "Sljedeći"
  },
  validators: {
    // "Answer count"
    answercountvalidator: "broj odgovora",
    // "Email"
    emailvalidator: "e-mail",
    // "Expression"
    expressionvalidator: "expression",
    // "Number"
    numericvalidator: "numeric",
    // "Regex"
    regexvalidator: "regex",
    // "Text"
    textvalidator: "text"
  },
  triggers: {
    // "Complete survey"
    completetrigger: "potpuna anketa",
    // "Set answer"
    setvaluetrigger: "postavljena vrijednost",
    // "Copy answer"
    copyvaluetrigger: "vrijednost kopiranja",
    // "Skip to question"
    skiptrigger: "preskočiti na pitanje",
    // "Run expression"
    runexpressiontrigger: "pokrenuti izraz",
    // "change visibility (deprecated)"
    visibletrigger: "promjena vidljivosti (amortizirati)"
  },
  peplaceholder: {
    regionalformat: {
      // [Auto-translated] "Same as survey language"
      locale: "Isto kao i geodetski jezik"
    },
    patternmask: {
      // "Ex.: +1(999)-999-99-99"
      pattern: "Npr.: +1(999)-999-99-99"
    },
    datetimemask: {
      // "Ex.: mm/dd/yyyy HH:MM:ss"
      pattern: "Npr.: mm/dd/gggg"
    },
    panelbase: {
      // [Auto-translated] "Ex.: 200px"
      questionTitleWidth: "Npr.: 200px"
    },
    panellayoutcolumn: {
      // "Ex.: 30%"
      effectiveWidth: "Npr.: 30%",
      // "Ex.: 200px"
      questionTitleWidth: "Primjer: 200px"
    }
  },
  pehelp: {
    panel: {
      // "A panel ID that is not visible to respondents."
      name: "ID ploče koji nije vidljiv ispitanicima.",
      // [Auto-translated] "Type a panel subtitle."
      description: "Upišite podnaslov ploče.",
      // "Use the magic wand icon to set a conditional rule that determines panel visibility."
      visibleIf: "Pomoću ikone čarobnog štapića postavite uvjetno pravilo koje određuje vidljivost ploče.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the panel."
      enableIf: "Pomoću ikone čarobnog štapića postavite uvjetno pravilo koje onemogućuje način samo za čitanje ploče.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "Pomoću ikone čarobnog štapića postavite uvjetno pravilo koje sprječava slanje upitnika, osim ako barem jedno ugniježđeno pitanje nema odgovor.",
      // [Auto-translated] "Applies to all questions within this panel. When set to \"Hidden\", it also hides question descriptions. If you want to override this setting, define title alignment rules for individual questions. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default). "
      questionTitleLocation: "Odnosi se na sva pitanja unutar ovog panela. Kada je postavljeno na \"Skriveno\", također skriva opise pitanja. Ako želite nadjačati ovu postavku, definirajte pravila poravnanja naslova za pojedinačna pitanja. Opcija \"Naslijedi\" primjenjuje postavku na razini stranice (ako je postavljena) ili na razini upitnika (\"Vrh\" prema zadanim postavkama). ",
      // [Auto-translated] "Sets consistent width for question titles when they are aligned to the left of their question boxes. Accepts CSS values (px, %, in, pt, etc.)."
      questionTitleWidth: "Postavlja dosljednu širinu za naslove pitanja kada su poravnati lijevo od okvira pitanja. Prihvaća CSS vrijednosti (px, %, in, pt itd.).",
      // "Sets the location of an error message in relation to all questions within the panel. The \"Inherit\" option applies the page-level (if set) or survey-level setting."
      questionErrorLocation: "Postavlja mjesto poruke o pogrešci u odnosu na sva pitanja unutar ploče. Opcija \"Naslijedi\" primjenjuje postavku na razini stranice (ako je postavljena) ili na razini upitnika.",
      // [Auto-translated] "Keeps the original order of questions or randomizes them. The \"Inherit\" option applies the page-level (if set) or survey-level setting."
      questionOrder: "Zadržava izvorni redoslijed pitanja ili ih nasumično razvrstava. Opcija \"Naslijedi\" primjenjuje postavku na razini stranice (ako je postavljena) ili na razini upitnika.",
      // "Repositions the panel to the end of a selected page."
      page: "Premješta ploču na kraj odabrane stranice.",
      // [Auto-translated] "Adds space or margin between the panel content and the left border of the panel box."
      innerIndent: "Dodaje razmak ili marginu između sadržaja ploče i lijevog obruba okvira ploče.",
      // "Unselect to display the panel in one line with the previous question or panel. The setting doesn't apply if the panel is the first element in your form."
      startWithNewLine: "Poništite odabir za prikaz ploče u jednom retku s prethodnim pitanjem ili pločom. Postavka se ne primjenjuje ako je ploča prvi element u obrascu.",
      // "Choose from: \"Expanded\" - the panel is displayed in full and can be collapsed; \"Collapsed\" - the panel displays only the title and description and can be expanded; \"Locked\" - the panel is displayed in full and cannot be collapsed."
      state: "Odaberite između: \"Prošireno\" - ploča je prikazana u cijelosti i može se sažeti; \"Sažeto\" - ploča prikazuje samo naslov i opis i može se proširiti; \"Zaključano\" - ploča je prikazana u cijelosti i ne može se sažeti.",
      // [Auto-translated] "Sets the width of the panel in proportion to other survey elements in the same line. Accepts CSS values (px, %, in, pt, etc.)."
      width: "Postavlja širinu ploče proporcionalno drugim elementima upitnika u istoj liniji. Prihvaća CSS vrijednosti (px, %, in, pt, itd.).",
      // [Auto-translated] "Assigns numbers to questions nested within this panel."
      showQuestionNumbers: "Dodjeljuje brojeve pitanjima ugniježđenim unutar ove ploče.",
      // [Auto-translated] "Specifies how many columns this panel spans within the grid layout."
      effectiveColSpan: "Određuje koliko stupaca ova ploča obuhvaća unutar rasporeda rešetke.",
      // [Auto-translated] "This table lets you configure each grid column within the panel. It automatically sets the width percentage for each column based on the maximum number of elements in a row. To customize the grid layout, manually adjust these values and define the title width for all questions in each column."
      gridLayoutColumns: "Ova tablica omogućuje konfiguriranje svakog stupca rešetke unutar ploče. Automatski postavlja postotak širine za svaki stupac na temelju maksimalnog broja elemenata u redu. Da biste prilagodili izgled rešetke, ručno prilagodite te vrijednosti i definirajte širinu naslova za sva pitanja u svakom stupcu.",
      // [Auto-translated] "Specifies how questions inside this panel appear when they are read-only. \"Read-Only\" displays the questions with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the parent panel, page, or survey (\"Read-Only\" by default)."
      readOnlyMode: "Specificira kako se pitanja unutar ovog panela pojavljuju kada su samo za čitanje. \"Samo za čitanje\" prikazuje pitanja s njihovim uobičajenim kontrolama unosa, ali je onemogućeno za uređivanje. \"Prikaz\" prikazuje odgovore kao tekst ili druge neinteraktivne elemente. \"Naslijedi\" koristi način rada postavljen za roditeljsku ploču, stranicu ili anketu (\"Samo za čitanje\" po defaultu)."
    },
    paneldynamic: {
      // "A panel ID that is not visible to respondents."
      name: "ID ploče koji nije vidljiv ispitanicima.",
      // "Type a panel subtitle."
      description: "Upišite podnaslov ploče.",
      // "Use the magic wand icon to set a conditional rule that determines panel visibility."
      visibleIf: "Pomoću ikone čarobnog štapića postavite uvjetno pravilo koje određuje vidljivost ploče.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the panel."
      enableIf: "Pomoću ikone čarobnog štapića postavite uvjetno pravilo koje onemogućuje način samo za čitanje ploče.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "Pomoću ikone čarobnog štapića postavite uvjetno pravilo koje sprječava slanje upitnika, osim ako barem jedno ugniježđeno pitanje nema odgovor.",
      // "Applies to all questions within this dynamic panel. If you want to override this setting, define title alignment rules for individual questions. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default)."
      templateQuestionTitleLocation: "Odnosi se na sva pitanja unutar ovog panela. Ako želite nadjačati ovu postavku, definirajte pravila poravnanja naslova za pojedinačna pitanja. Mogućnost \"Naslijedi\" primjenjuje postavku na razini stranice (ako je postavljena) ili na razini upitnika (\"Vrh\" prema zadanim postavkama).",
      // "Sets consistent width for question titles when they are aligned to the left of their question boxes. Accepts CSS values (px, %, in, pt, etc.)."
      templateQuestionTitleWidth: "Postavlja dosljednu širinu za naslove pitanja kada su poravnati s lijeve strane okvira za pitanja. Prihvaća CSS vrijednosti (px, %, in, pt, itd.).",
      // "Sets the location of an error message in relation to a question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default)."
      templateErrorLocation: "Postavlja mjesto poruke o pogrešci u odnosu na pitanje s unosom koji nije valjan. Odaberite između: \"Vrh\" - tekst pogreške nalazi se na vrhu okvira pitanja; \"Dno\" - tekst pogreške nalazi se na dnu okvira pitanja. Mogućnost \"Naslijedi\" primjenjuje postavku na razini stranice (ako je postavljena) ili na razini upitnika (\"Vrh\" prema zadanim postavkama).",
      // "Sets the location of an error message in relation to all questions within the panel. The \"Inherit\" option applies the page-level (if set) or survey-level setting."
      errorLocation: "Postavlja mjesto poruke o pogrešci u odnosu na sva pitanja unutar ploče. Opcija \"Naslijedi\" primjenjuje postavku na razini stranice (ako je postavljena) ili na razini upitnika.",
      // "Repositions the panel to the end of a selected page."
      page: "Premješta ploču na kraj odabrane stranice.",
      // [Auto-translated] "Adds space or margin between the panel content and the left border of the panel box."
      indent: "Dodaje razmak ili marginu između sadržaja ploče i lijevog ruba okvira prozora.",
      // "Unselect to display the panel in one line with the previous question or panel. The setting doesn't apply if the panel is the first element in your form."
      startWithNewLine: "Poništite odabir za prikaz ploče u jednom retku s prethodnim pitanjem ili pločom. Postavka se ne primjenjuje ako je ploča prvi element u obrascu.",
      // "Choose from: \"Expanded\" - the panel is displayed in full and can be collapsed; \"Collapsed\" - the panel displays only the title and description and can be expanded; \"Locked\" - the panel is displayed in full and cannot be collapsed."
      state: "Odaberite između: \"Prošireno\" - ploča je prikazana u cijelosti i može se sažeti; \"Sažeto\" - ploča prikazuje samo naslov i opis i može se proširiti; \"Zaključano\" - ploča je prikazana u cijelosti i ne može se sažeti.",
      // "Sets the width of the panel in proportion to other survey elements in the same line. Accepts CSS values (px, %, in, pt, etc.)."
      width: "Postavlja širinu ploče proporcionalno ostalim elementima istraživanja u istoj liniji. Prihvaća CSS vrijednosti (px, %, in, pt itd.).",
      // "Type in a template for entry titles. Use {panelIndex} for the entry's general position and {visiblePanelIndex} for its order among visible entries. Insert these placeholders into the pattern to add automatic numbering."
      templateTitle: "Upišite predložak za dinamičke naslove ploča. Koristite {panelIndex} za opći položaj panela i {visiblePanelIndex} za njegov redoslijed među vidljivim pločama. Umetnite ova rezervirana mjesta u uzorak da biste dodali automatsko numeriranje.",
      // [Auto-translated] "A fallback text for entry titles that applies when the entry title pattern doesn't produce a meaningful value. Use {panelIndex} for the entry's general position and {visiblePanelIndex} for its order among visible entries."
      templateTitlePlaceholder: "Rezervni tekst za naslove unosa koji se primjenjuje kada obrazac naslova unosa ne daje smislenu vrijednost. Koristite {panelIndex} za opći položaj unosa i {visiblePanelIndex} za njegov redoslijed među vidljivim unosima.",
      // "Type in a template for tab titles. Use {panelIndex} for an entry's general position and {visiblePanelIndex} for its order among visible entries. Insert these placeholders into the pattern to add automatic numbering."
      templateTabTitle: "Upišite predložak za naslove kartica. Koristite {panelIndex} za opći položaj panela i {visiblePanelIndex} za njegov redoslijed među vidljivim pločama. Umetnite ova rezervirana mjesta u uzorak da biste dodali automatsko numeriranje.",
      // "A fallback text for tab titles that applies when the tab title pattern doesn't produce a meaningful value."
      tabTitlePlaceholder: "Rezervni tekst za naslove kartica koji se primjenjuje kada uzorak naslova kartice ne daje značajnu vrijednost.",
      // "This setting allows you to control the visibility of individual entries within the dynamic panel. Use the `{panel}` placeholder to reference the current entry in your expression."
      templateVisibleIf: "Ova postavka omogućuje kontrolu vidljivosti pojedinih ploča unutar dinamičke ploče. Koristite rezervirano mjesto '{panel}' za referenciranje trenutne ploče u izrazu.",
      // "This setting is automatically inherited by all questions within this dynamic panel. If you want to override this setting, define title alignment rules for individual questions. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default)."
      titleLocation: "Ovu postavku automatski nasljeđuju sva pitanja unutar ove ploče. Ako želite nadjačati ovu postavku, definirajte pravila poravnanja naslova za pojedinačna pitanja. Mogućnost \"Naslijedi\" primjenjuje postavku na razini stranice (ako je postavljena) ili na razini upitnika (\"Vrh\" prema zadanim postavkama).",
      // "The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Under the panel title\" by default)."
      descriptionLocation: "Opcija \"Naslijedi\" primjenjuje postavku na razini stranice (ako je postavljena) ili na razini upitnika (\"Pod naslovom ploče\" prema zadanim postavkama).",
      // "Defines the position of a newly added entry. By default, new entries are added to the end. Select \"Next\" to insert a new entry after the current one."
      newPanelPosition: "Definira položaj novododane ploče. Prema zadanim postavkama na kraj se dodaju nove ploče. Odaberite \"Dalje\" da biste umetnuli novu ploču nakon trenutne.",
      // [Auto-translated] "Duplicates answers from the last entry and assigns them to the next added entry."
      copyDefaultValueFromLastEntry: "Duplicira odgovore iz posljednjeg unosa i dodjeljuje ih sljedećem dodanom unosu.",
      // "Reference a question name to require a user to provide a unique response for this question in each entry."
      keyName: "Pogledajte naziv pitanja kako biste od korisnika zahtijevali da pruži jedinstven odgovor za ovo pitanje na svakoj ploči.",
      // [Auto-translated] "Triggers a confirmation prompt before removing an entry."
      confirmDelete: "Aktivira upit za potvrdu prije uklanjanja unosa.",
      // [Auto-translated] "Specify an expression that calculates the number of entries. This expression overrides the \"Initial number of entries\" setting and is reevaluated whenever the values it references change. The result is limited by the \"Minimum number of entries\" and \"Maximum number of entries\" settings. While this expression is set, respondents cannot add or remove entries manually."
      panelCountExpression: "Specificirajte izraz koji izračunava broj unosa. Ovaj izraz nadjačava postavku \"Početni broj unosa\" i ponovno se procjenjuje kad god se vrijednosti na koje se odnosi promijene. Rezultat je ograničen postavkama \"Minimalan broj unosa\" i \"Maksimalan broj unosa\". Dok je ovaj izraz postavljen, ispitanici ne mogu ručno dodavati ili uklanjati unose.",
      // [Auto-translated] "Specifies the number of entries displayed on each page of the panel. `0` disables pagination and displays all entries."
      pageSize: "Specificira broj unosa prikazanih na svakoj stranici panela. '0' onemogućuje paginaciju i prikazuje sve unose.",
      // [Auto-translated] "Allows respondents to sort entries using the sort bar."
      allowSort: "Omogućuje ispitanicima sortiranje unosa pomoću trake za sortiranje.",
      // [Auto-translated] "Defines the initial entry order. Respondents can change it if sorting is allowed. When sorting by multiple questions, each question sorts entries within the order established by the preceding question. Drag questions to change their priority."
      sortCriteria: "Definira početni redoslijed unosa. Ispitanici ga mogu promijeniti ako je dopušteno sortiranje. Kod sortiranja po više pitanja, svako pitanje sortira unose unutar redoslijeda utvrđenog prethodnim pitanjem. Povlačite pitanja kako biste promijenili prioritet.",
      // [Auto-translated] "Assigns numbers to questions nested within the dynamic panel."
      showQuestionNumbers: "Dodjeljuje brojeve pitanjima ugniježđenim unutar dinamičke ploče."
    },
    matrixdynamic: {
      // [Auto-translated] "Allows respondents to sort rows by clicking column headers or using the sort bar."
      allowSort: "Omogućuje ispitanicima sortiranje redaka klikom na zaglavlje stupaca ili korištenjem trake za sortiranje.",
      // [Auto-translated] "Defines the initial row order. Respondents can change it if sorting is allowed. When sorting by multiple columns, each column sorts rows within the order established by the preceding column. Drag columns to change their priority."
      sortCriteria: "Definira početni redoslijed redaka. Ispitanici ga mogu promijeniti ako je dopušteno sortiranje. Kod sortiranja po više stupaca, svaki stupac sortira retke unutar redoslijeda koji je uspostavio prethodni stupac. Prevucite stupce kako biste promijenili njihov prioritet.",
      // [Auto-translated] "\"Auto\" displays the sort bar only when the matrix has no sortable column headers: the headers are hidden, the matrix uses the mobile layout, or rows are transposed to columns. \"Always\" displays the sort bar even when sortable column headers are visible."
      showSortBar: "\"Auto\" prikazuje traku za sortiranje samo kada matrica nema zaglavlja stupaca koja se mogu sortirati: zaglavlja su skrivena, matrica koristi mobilni raspored ili su retki prebačeni u stupce. \"Uvijek\" prikazuje traku za sortiranje čak i kada su vidljivi naslovi stupaca koji se mogu sortirati.",
      // [Auto-translated] "Specify an expression that calculates the number of rows. This expression overrides the \"Initial number of rows\" setting and is reevaluated whenever the values it references change. The result is limited by the \"Minimum number of rows\" and \"Maximum number of rows\" settings. While this expression is set, respondents cannot add or remove rows manually."
      rowCountExpression: "Specificirajte izraz koji izračunava broj redaka. Ovaj izraz nadjačava postavku \"Početni broj redaka\" i ponovno se procjenjuje svaki put kad se vrijednosti na koje se poziva promijene. Rezultat je ograničen postavkama \"Minimalan broj redaka\" i \"Maksimalan broj redaka\". Dok je ovaj izraz postavljen, ispitanici ne mogu ručno dodavati ili uklanjati retke.",
      // [Auto-translated] "Triggers a confirmation prompt before removing a row."
      confirmDelete: "Aktivira upit za potvrdu prije uklanjanja retka.",
      // [Auto-translated] "Automatically expands the detail section when a new row is added to the matrix."
      detailPanelShowOnAdding: "Automatski proširuje odjeljak s detaljima kada se u matricu doda novi redak."
    },
    // [Auto-translated] "Specifies the number of rows displayed on each page of the matrix. `0` disables pagination and displays all rows."
    pageSize: "Specificira broj redaka prikazanih na svakoj stranici matrice. '0' onemogućuje paginaciju i prikazuje sve retke.",
    // [Auto-translated] "Specifies how many fields a respondent can sort by at once."
    maxSortLevel: "Specificira po koliko polja ispitanik može sortirati istovremeno.",
    // "Duplicates answers from the last row and assigns them to the next added dynamic row."
    copyDefaultValueFromLastEntry: "Duplicira odgovore iz posljednjeg retka i dodjeljuje ih sljedećem dodanom dinamičkom retku.",
    // [Auto-translated] "This setting allows you to assign a default answer value based on an expression. The expression can include basic calculations - `{q1_id} + {q2_id}`, Boolean expressions, such as `{age} > 60`, and functions: `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc. The value determined by this expression serves as the initial default value that can be overridden by a respondent's manual input."
    defaultValueExpression: "Ova postavka omogućuje dodjeljivanje zadane vrijednosti odgovora na temelju izraza. Izraz može uključivati osnovne izračune - '{q1_id} + {q2_id}', Booleove izraze, kao što su '{age} > 60', i funkcije: 'iif()', 'today()', 'age()', 'min()', 'max()', 'avg()', itd. Vrijednost određena ovim izrazom služi kao početna zadana vrijednost koja se može nadjačati ručnim unosom ispitanika.",
    // "Use the magic wand icon to set a conditional rule that determines when a respondent's input is reset to the value based on the \"Default value expression\" or \"Set value expression\" or to the \"Default answer\" value (if either is set)."
    resetValueIf: "Pomoću ikone čarobnog štapića postavite uvjetno pravilo koje određuje kada se unos ispitanika vraća na vrijednost na temelju \"Zadani izraz vrijednosti\" ili \"Postavi izraz vrijednosti\" ili na vrijednost \"Zadani odgovor\" (ako je postavljena).",
    // "Use the magic wand icon to set a conditional rule that determines when to run the \"Set value expression\" and dynamically assign the resulting value as a response."
    setValueIf: "Pomoću ikone čarobnog štapića postavite uvjetno pravilo koje određuje kada pokrenuti \"Postavi izraz vrijednosti\" i dinamički dodijelite dobivenu vrijednost kao odgovor.",
    // "Specify an expression that defines the value to be set when the conditions in the \"Set value if\" rule are met. The expression can include basic calculations - `{q1_id} + {q2_id}`, Boolean expressions, such as `{age} > 60`, and functions: `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc. The value determined by this expression can be overridden by a respondent's manual input."
    setValueExpression: "Navedite izraz koji definira vrijednost koju treba postaviti kada se ispune uvjeti u pravilu \"Postavi vrijednost ako\". Izraz može uključivati osnovne izračune - '{q1_id} + {q2_id}', Booleove izraze, kao što su '{age} > 60', i funkcije: 'iif()', 'today()', 'age()', 'min()', 'max()', 'avg()', itd. Vrijednost određena ovim izrazom može se nadjačati ručnim unosom ispitanika.",
    // "Survey Creator allows you to manually adjust the inline widths of form elements to control the layout. If this doesn't produce the desired outcome, you can enable the grid layout, which structures form elements using a column-based system. To configure layout columns, select a page or panel and use the \"Question Settings\" → \"Grid columns\" table. To adjust how many columns a question spans, select it and set the desired value in the \"Layout\" → \"Column span\" field."
    gridLayoutEnabled: "Survey Creator omogućuje vam ručno podešavanje ugrađenih širina elemenata obrasca za kontrolu izgleda. Ako to ne daje željeni ishod, možete omogućiti raspored rešetke, čije strukture tvore elemente pomoću sustava temeljenog na stupcima. Da biste konfigurirali stupce izgleda, odaberite stranicu ili ploču i upotrijebite tablicu \"Postavke pitanja\" → \"Stupci rešetke\". Da biste prilagodili koliko stupaca obuhvaća pitanje, odaberite ga i postavite željenu vrijednost u polju \"Izgled\" → \"Raspon stupaca\".",
    question: {
      // "A question ID that is not visible to respondents."
      name: "ID pitanja koji nije vidljiv ispitanicima.",
      // "Type a question subtitle."
      description: "Upišite podnaslov pitanja.",
      // "Use the magic wand icon to set a conditional rule that determines question visibility."
      visibleIf: "Pomoću ikone čarobnog štapića postavite uvjetno pravilo koje određuje vidljivost pitanja.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the question."
      enableIf: "Pomoću ikone čarobnog štapića postavite uvjetno pravilo koje onemogućuje način samo za čitanje za pitanje.",
      // "Use the magic wand icon to set a conditional rule that prevents survey advancing or submission unless the question received an answer."
      requiredIf: "Pomoću ikone čarobnog štapića postavite uvjetno pravilo koje sprječava napredovanje ili podnošenje upitnika, osim ako pitanje ne dobije odgovor.",
      // [Auto-translated] "Unselect to display the question in one line with the previous question or panel. The setting doesn't apply if the question is the first element in your form."
      startWithNewLine: "Poništite odabir za prikaz pitanja u jednom retku s prethodnim pitanjem ili pločom. Postavka se ne primjenjuje ako je pitanje prvi element u obrascu.",
      // "Repositions the question to the end of a selected page."
      page: "Premješta pitanje na kraj odabrane stranice.",
      // "Choose from: \"Expanded\" - the question box is displayed in full and can be collapsed; \"Collapsed\" - the question box displays only the title and description and can be expanded; \"Locked\" - the question box is displayed in full and cannot be collapsed."
      state: "Odaberite između: \"Prošireno\" - okvir pitanja prikazuje se u cijelosti i može se sažeti; \"Sažeto\" - okvir pitanja prikazuje samo naslov i opis i može se proširiti; \"Zaključano\" - okvir s pitanjima prikazuje se u cijelosti i ne može se sažeti.",
      // "Overrides title alignment rules defined on a panel, page, or survey level. When set to \"Hidden\", it also hides question descriptions. The \"Inherit\" option applies any higher-level settings (if set) or survey-level setting (\"Top\" by default)."
      titleLocation: "Nadjačava pravila poravnanja naslova definirana na razini ploče, stranice ili upitnika. Opcija \"Naslijedi\" primjenjuje sve postavke više razine (ako su postavljene) ili postavku na razini upitnika (\"Vrh\" prema zadanim postavkama).",
      // "The \"Inherit\" option applies the survey-level setting (\"Under the question title\" by default)."
      descriptionLocation: "Opcija \"Naslijedi\" primjenjuje postavku na razini upitnika (\"Pod naslovom pitanja\" prema zadanim postavkama).",
      // "Sets the location of an error message in relation to the question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box. The \"Inherit\" option applies the survey-level setting (\"Top\" by default)."
      errorLocation: "Postavlja mjesto poruke o pogrešci u odnosu na pitanje s unosom koji nije valjan. Odaberite između: \"Vrh\" - tekst pogreške nalazi se na vrhu okvira pitanja; \"Dno\" - tekst pogreške nalazi se na dnu okvira pitanja. Mogućnost \"Naslijedi\" primjenjuje postavku na razini upitnika (\"Vrh\" prema zadanim postavkama).",
      // "Adds space or margin between the question content and the left border of the question box."
      indent: "Dodaje razmak ili marginu između sadržaja pitanja i lijevog obruba okvira pitanja.",
      // "Sets the width of the question in proportion to other survey elements in the same line. Accepts CSS values (px, %, in, pt, etc.)."
      width: "Postavlja širinu pitanja proporcionalno drugim elementima upitnika u istom retku. Prihvaća CSS vrijednosti (px, %, in, pt itd.).",
      // "Choose from: \"On lost focus\" - the value is updated when the input field loses focus; \"While typing\" - the value is updated in real-time, as users are typing. The \"Inherit\" option applies the survey-level setting (\"On lost focus\" by default)."
      textUpdateMode: "Odaberite između: \"Na izgubljenom fokusu\" - vrijednost se ažurira kada polje za unos izgubi fokus; \"Tijekom tipkanja\" - vrijednost se ažurira u stvarnom vremenu, jer korisnici tipkaju. Opcija \"Naslijedi\" primjenjuje postavku na razini upitnika (\"Pri izgubljenom fokusu\" prema zadanim postavkama).",
      // [Auto-translated] "You can use any web service as a data source for multiple-choice questions. To populate choice values, enter the URL of the service providing the data."
      url: "Bilo koju web-uslugu možete koristiti kao izvor podataka za pitanja s višestrukim izborom odgovora. Da biste popunili vrijednosti izbora, unesite URL usluge koja pruža podatke.",
      // [Auto-translated] "A comparison operation used to filter the drop-down list."
      searchMode: "Operacija usporedbe koja se koristi za filtriranje padajućeg popisa.",
      // [Auto-translated] "Long texts in choice options will automatically generate line breaks to fit within the drop-down menu. Unselect if you want the texts to clip."
      textWrapEnabled: "Dugi tekstovi u mogućnostima izbora automatski će generirati prijelome redaka kako bi stali unutar padajućeg izbornika. Poništite odabir ako želite da se tekstovi izrežu.",
      // [Auto-translated] "Specifies how many columns this question spans within the grid layout."
      effectiveColSpan: "Određuje koliko stupaca ovo pitanje obuhvaća unutar rasporeda rešetke.",
      // [Auto-translated] "Specifies how the question appears when it is read-only. \"Read-Only\" displays the question with its usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the parent panel, page, or survey (\"Read-Only\" by default)."
      readOnlyMode: "Specificira kako se pitanje pojavljuje kada je samo za čitanje. \"Samo za čitanje\" prikazuje pitanje s uobičajenim kontrolama unosa, ali je isključeno za uređivanje. \"Prikaz\" prikazuje odgovore kao tekst ili druge neinteraktivne elemente. \"Naslijedi\" koristi način rada postavljen za roditeljsku ploču, stranicu ili anketu (\"Samo za čitanje\" po defaultu).",
      // [Auto-translated] "Displays hints for available keyboard actions below this question. The \"Inherit\" option applies the survey-level setting."
      showKeyboardHints: "Ispod ovog pitanja prikazuje savjete za dostupne radnje tipkovnice. Opcija \"Naslijedi\" primjenjuje postavku na razini ankete."
    },
    surveyvalidator: {
      // "Use the magic wand icon to define when the question's value is considered valid."
      expression: "Upotrijebite ikonu čarobnog štapića kako biste odredili kada se vrijednost pitanja smatra valjanom.",
      // [Auto-translated] "Errors block progress until resolved. Warnings highlight issues but allow to continue. Informational notes offer additional context or neutral guidance. When using warnings or informational notes, we recommend enabling immediate validation: \"Survey\" → \"Validation\" → \"Run validation\" → \"After an answer has changed\"."
      notificationType: "Pogreške blokiraju napredak dok se ne riješe. Upozorenja ističu probleme, ali dopuštaju nastavak. Informativne bilješke nude dodatni kontekst ili neutralne smjernice. Kada koristite upozorenja ili informativne bilješke, preporučujemo da omogućite trenutnu provjeru valjanosti: \"Anketa\" → \"Provjera valjanosti\" → \"Pokreni provjeru valjanosti\" → \"Nakon promjene odgovora\"."
    },
    signaturepad: {
      // "Sets the width of the displayed signature area and the resulting image."
      signatureWidth: "Postavlja širinu prikazanog područja potpisa i rezultirajuću sliku.",
      // "Sets the height of the displayed signature area and the resulting image."
      signatureHeight: "Postavlja visinu prikazanog područja potpisa i rezultirajuću sliku.",
      // "Select if you want the signature area to fill all available space within the question box while maintaining the default 3:2 aspect ratio. When custom width and height values are set, the setting will keep the aspect ratio of these dimensions."
      signatureAutoScaleEnabled: "Odaberite želite li da područje potpisa ispuni sav raspoloživi prostor unutar okvira pitanja uz zadržavanje zadanog omjera slike 3:2. Kada su postavljene prilagođene vrijednosti širine i visine, postavka će zadržati omjer slike tih dimenzija."
    },
    file: {
      // "Specifies the display height of uploaded images in the preview and the actual height of images taken with the camera. In single file upload mode, the display height is limited by the preview area; in multiple file upload mode, it is limited by the thumbnail area."
      imageHeight: "Određuje visinu prikaza prenesenih slika u pregledu i stvarnu visinu slika snimljenih fotoaparatom. U načinu prijenosa jedne datoteke, visina prikaza ograničena je područjem pregleda; U načinu prijenosa više datoteka ograničen je područjem sličica.",
      // "Specifies the display width of uploaded images in the preview and the actual width of images taken with the camera. In single file upload mode, the display width is limited by the preview area; in multiple file upload mode, it is limited by the thumbnail area."
      imageWidth: "Određuje širinu prikaza prenesenih slika u pregledu i stvarnu širinu slika snimljenih fotoaparatom. U načinu prijenosa jedne datoteke, širina prikaza ograničena je područjem pregleda; U načinu prijenosa više datoteka ograničen je područjem sličica.",
      // [Auto-translated] "Displays thumbnail previews for uploaded files when possible. Unselect if you want to show file icons instead."
      allowImagesPreview: "Prikazuje pretpreglede minijatura za prenesene datoteke kada je to moguće. Poništite odabir želite li umjesto toga prikazati ikone datoteka.",
      // [Auto-translated] "Triggers a prompt asking to confirm the file deletion."
      confirmDelete: "Pokreće upit koji traži potvrdu brisanja datoteke."
    },
    image: {
      // "The \"Auto\" option automatically determines the suitable mode for display - Image, Video, or YouTube - based on the source URL provided."
      contentMode: "Opcija \"Automatski\" automatski određuje odgovarajući način prikaza - Slika, Videozapis ili YouTube - na temelju navedenog izvornog URL-a."
    },
    imagepicker: {
      // [Auto-translated] "Overrides the minimum and maximum height values."
      imageHeight: "Nadjačava vrijednosti minimalne i maksimalne visine.",
      // [Auto-translated] "Overrides the minimum and maximum width values."
      imageWidth: "Nadjačava vrijednosti minimalne i maksimalne širine.",
      // [Auto-translated] "\"Value\" serves as an item ID used in conditional rules; \"Text\" is displayed to respondents."
      choices: "\"Vrijednost\" služi kao ID stavke koji se koristi u uvjetnim pravilima; \"Tekst\" se prikazuje ispitanicima.",
      // "Choose between \"Image\" and \"Video\" to set the content mode of the media selector. If \"Image\" is selected, ensure that all options provided are image files in the following formats: JPEG, GIF, PNG, APNG, SVG, BMP, ICO. Similarly, if \"Video\" is selected, ensure that all options are direct links to video files in the following formats: MP4, MOV, WMV, FLV, AVI, MKV. Please note that YouTube links are not supported for video options."
      contentMode: "Odaberite između \"Slika\" i \"Videozapis\" da biste postavili način sadržaja birača medija. Ako je odabrana opcija \"Slika\", provjerite jesu li sve ponuđene opcije slikovne datoteke u sljedećim formatima: JPEG, GIF, PNG, APNG, SVG, BMP, ICO. Slično tome, ako je odabran \"Video\", provjerite jesu li sve opcije izravne veze na video datoteke u sljedećim formatima: MP4, MOV, WMV, FLV, AVI, MKV. Napominjemo da veze na YouTube nisu podržane za opcije videozapisa."
    },
    comment: {
      // [Auto-translated] "Sets the number of displayed lines in the input field. If the input takes up more lines, the scroll bar will appear."
      rows: "Postavlja broj prikazanih redaka u polju za unos. Ako ulaz zauzima više linija, pojavit će se traka za pomicanje."
    },
    // survey templates
    survey: {
      // "Select if you want to prevent respondents from filling out your survey."
      readOnly: "Odaberite želite li ispitanicima onemogućiti ispunjavanje upitnika.",
      // [Auto-translated] "Specifies how read-only questions appear, including on the preview page. \"Read-Only\" (default) displays questions with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements."
      readOnlyMode: "Specificira kako se pojavljuju pitanja samo za čitanje, uključujući i na stranici za pregled. \"Samo za čitanje\" (zadano) prikazuje pitanja s uobičajenim kontrolama unosa, ali je onemogućeno za uređivanje. \"Prikaz\" prikazuje odgovore kao tekst ili druge neinteraktivne elemente.",
      // "Sets the location of the progress bar. The \"Auto\" value displays the progress bar above or below the survey header."
      progressBarLocation: "Postavlja lokaciju trake napretka. Vrijednost \"Automatski\" prikazuje traku napretka iznad ili ispod zaglavlja ankete."
    },
    filter: {
      // [Auto-translated] "Select a Multi-Select Matrix or Dynamic Matrix to filter its rows, or a Dynamic Panel to filter its entries."
      targetQuestion: "Odaberite Matricu višestrukog odabira ili Dinamičku matricu za filtriranje redaka, ili Dinamički panel za filtriranje unosa.",
      // [Auto-translated] "When you select a question under **Question to filter**, Survey Creator adds its visible matrix columns or panel questions as filter fields. Remove fields to exclude them from filtering and search. You can also add fields based on hidden columns or questions."
      fields: "Kada odaberete pitanje pod **Pitanje za filtriranje**, Survey Creator dodaje njegove vidljive matrične stupce ili panel pitanja kao polja za filtriranje. Uklonite polja kako biste ih isključili iz filtriranja i pretraživanja. Također možete dodati polja temeljena na skrivenim stupcima ili pitanjima.",
      // [Auto-translated] "The preset applied when the survey starts."
      defaultPreset: "Predložak primijenjen na početku ankete.",
      // [Auto-translated] "The search bar looks for matches in the selected fields. Leave empty to search in all available fields."
      searchFields: "Traka za pretraživanje traži podudaranja u odabranim poljima. Ostavite prazno za pretraživanje u svim dostupnim poljima."
    },
    filterpreset: {
      // [Auto-translated] "Use field names in curly brackets, for example: {price} < 20 and {category} anyof ['Beverages']."
      expression: "Koristite nazive polja u vitičastim zagradama, na primjer: {price} < 20 i {category} bilo koji od ['Beverages']."
    },
    filterfield: {
      // [Auto-translated] "Select the operators users can apply when filtering by this field. Leave empty to offer all operators supported by the field type."
      operators: "Odaberite operatore koje korisnici mogu primijeniti prilikom filtriranja prema ovom polju. Ostavite prazno da biste ponudili sve operatore koje podržava tip polja."
    },
    matrixdropdowncolumn: {
      // "A column ID that is not visible to respondents."
      name: "ID stupca koji nije vidljiv ispitanicima.",
      // "When enabled for a column, a respondent is required to provide a unique response for each question within this column."
      isUnique: "Kada je omogućen stupac, ispitanik mora dati jedinstven odgovor za svako pitanje unutar ovog stupca.",
      // "Sets the number of displayed lines in the input field. If the input takes up more lines, the scroll bar will appear."
      rows: "Postavlja broj prikazanih redaka u polju za unos. Ako ulaz zauzima više redaka, pojavit će se klizač.",
      // "Use the magic wand icon to set a conditional rule that determines column visibility."
      visibleIf: "Pomoću ikone čarobnog štapića postavite uvjetno pravilo koje određuje vidljivost stupca.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the column."
      enableIf: "Pomoću ikone čarobnog štapića postavite uvjetno pravilo koje onemogućuje način samo za čitanje stupca.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "Pomoću ikone čarobnog štapića postavite uvjetno pravilo koje sprječava slanje upitnika, osim ako barem jedno ugniježđeno pitanje nema odgovor.",
      // "When selected, creates an individual column for each choice option."
      showInMultipleColumns: "Kada je odabrano, stvara pojedinačni stupac za svaku mogućnost izbora.",
      // [Auto-translated] "Arranges choice options in a multi-column layout. When set to 0, the options are displayed in a single line. When set to -1, the actual value is inherited from the \"Nested column count\" property of the parent matrix."
      colCount: "Raspoređuje opcije izbora u rasporedu s više stupaca. Kada je postavljena na 0, opcije se prikazuju u jednom retku. Kada je postavljena na -1, stvarna vrijednost nasljeđuje se iz svojstva \"Broj ugniježđenih stupaca\" nadređene matrice.",
      // [Auto-translated] "Specifies how cells in this column appear when they are read-only. \"Read-Only\" displays the cells with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the matrix or survey (\"Read-Only\" by default)."
      readOnlyMode: "Specificira kako se ćelije u ovom stupcu pojavljuju kada su samo za čitanje. \"Samo za čitanje\" prikazuje ćelije s njihovim uobičajenim kontrolama unosa, ali onemogućeno za uređivanje. \"Prikaz\" prikazuje odgovore kao tekst ili druge neinteraktivne elemente. \"Naslijedi\" koristi način rada postavljen za matricu ili anketu (\"Samo za čitanje\" po defaultu)."
    },
    slider: {
      // "The lowest number that users can select."
      min: "Najniži broj koji korisnici mogu odabrati.",
      // "The highest number that users can select."
      max: "Najveći broj koji korisnici mogu odabrati.",
      // "The interval between selectable scale values. For example, a step of 5 will allow users to select 0, 5, 10, etc."
      step: "Interval između vrijednosti ljestvice koje se mogu odabrati. Na primjer, korak od 5 omogućit će korisnicima da odaberu 0, 5, 10 itd.",
      // "The minimum distance between the slider thumbs a user can set."
      minRangeLength: "Minimalna udaljenost između palčeva klizača koje korisnik može postaviti.",
      // "The maximum distance between the slider thumbs a user can set."
      maxRangeLength: "Maksimalna udaljenost između palčeva klizača koje korisnik može postaviti.",
      // "Specifies how many scale labels to generate. A value of -1 means the number is calculated automatically based on the Min value and Max value."
      labelCount: "Određuje koliko oznaka ljestvice treba generirati. Vrijednost -1 znači da se broj izračunava automatski na temelju vrijednosti Min i Max vrijednosti.",
      // "Use `{0}` as a placeholder for the actual value."
      labelFormat: "Upotrijebite '{0}' kao rezervirano mjesto za stvarnu vrijednost.",
      // "Allows you to define custom labels at specific values and optionally assign corresponding text to them (e.g., 0 = \"Poor\", 100 = \"Excellent\")."
      customLabels: "Omogućuje vam definiranje prilagođenih oznaka na određenim vrijednostima i opcionalno im dodijelite odgovarajući tekst (npr. 0 = \"Loše\", 100 = \"Izvrsno\").",
      // "Use `{0}` as a placeholder for the actual value."
      tooltipFormat: "Upotrijebite '{0}' kao rezervirano mjesto za stvarnu vrijednost.",
      // "Allows users to move one thumb past the other."
      allowSwap: "Omogućuje korisnicima pomicanje jednog palca preko drugog.",
      // [Auto-translated] "Displays a button that clears the selected slider value and sets it to undefined."
      allowClear: "Prikazuje gumb koji briše odabranu vrijednost klizača i postavlja je na nedefinirano.",
      // "Defines the slider's minimum value dynamically using an expression. Supports basic calculations (e.g, `{q1_id} + {q2_id}`), Boolean logic (e.g., `{age} > 60`), and functions like `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, and more."
      minValueExpression: "Dinamički definira minimalnu vrijednost klizača pomoću izraza. Podržava osnovne izračune (npr. '{q1_id} + {q2_id}'), Booleovu logiku (npr. '{age} > 60') i funkcije kao što su 'iif()', 'today()', 'age()', 'min()', 'max()', 'avg()' i još mnogo toga.",
      // "Defines the slider's maximum value dynamically using an expression. Supports basic calculations (e.g, `{q1_id} + {q2_id}`), Boolean logic (e.g., `{age} > 60`), and functions like `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, and more."
      maxValueExpression: "Dinamički definira maksimalnu vrijednost klizača pomoću izraza. Podržava osnovne izračune (npr. '{q1_id} + {q2_id}'), Booleovu logiku (npr. '{age} > 60') i funkcije kao što su 'iif()', 'today()', 'age()', 'min()', 'max()', 'avg()' i još mnogo toga."
    },
    // [Auto-translated] "Makes this choice exclusive. When selected by a user, it will automatically deselect all other options in the question."
    isExclusive: "Čini ovaj izbor ekskluzivnim. Kada korisnik odabere, automatski će poništiti odabir svih ostalih opcija u pitanju.",
    matrixcolumn: {
      // [Auto-translated] "Makes checkboxes in this column exclusive. When selected by a user, they will automatically deselect all other checkboxes in the same row."
      isExclusive: "Čini potvrdne okvire u ovom stupcu isključivim. Kada korisnik odabere, automatski će poništiti odabir svih ostalih potvrdnih okvira u istom retku."
    },
    // [Auto-translated] "Select if uppercase and lowercase letters in the regular expression must be treated as equivalent."
    caseInsensitive: "Odaberite ako se velika i mala slova u regularnom izrazu moraju tretirati kao ekvivalentna.",
    // "Choose from: \"Static\" - sets a fixed width; \"Responsive\" - makes the survey occupy the full width of the screen; \"Auto\" - applies either of the two depending on the question types used."
    widthMode: "Odaberite između: \"Statika\" - postavlja fiksnu širinu; \"Responsive\" - čini da anketa zauzima punu širinu zaslona; \"Auto\" - primjenjuje se bilo koji od dva ovisno o korištenim vrstama pitanja.",
    // [Auto-translated] "Assign a unique cookie value for your survey. The cookie will be set in a respondent's browser upon survey completion to prevent repetitive survey submissions."
    cookieName: "Dodijelite jedinstvenu vrijednost kolačića za svoju anketu. Kolačić će se postaviti u preglednik ispitanika nakon završetka ankete kako bi se spriječilo ponavljanje ankete.",
    // [Auto-translated] "Paste an image link (no size limits) or click the folder icon to browse a file from your computer (up to 64KB)."
    logo: "Zalijepite slikovnu vezu (bez ograničenja veličine) ili kliknite ikonu mape da biste pregledali datoteku s računala (do 64 KB).",
    // [Auto-translated] "Sets a logo width in CSS units (px, %, in, pt, etc.)."
    logoWidth: "Postavlja širinu logotipa u CSS jedinicama (px, %, in, pt itd.).",
    // [Auto-translated] "Sets a logo height in CSS units (px, %, in, pt, etc.)."
    logoHeight: "Postavlja visinu logotipa u CSS jedinicama (px, %, in, pt itd.).",
    // "Choose from: \"None\" - image maintains its original size; \"Contain\" - image is resized to fit while maintaining its aspect ratio; \"Cover\" - image fills the entire box while maintaining its aspect ratio; \"Fill\" - image is stretched to fill the box without maintaining its aspect ratio."
    logoFit: "Odaberite između: \"Nema\" - slika zadržava svoju izvornu veličinu; \"Sadrži\" - slika se mijenja kako bi stala uz zadržavanje omjera slike; \"Poklopac\" - slika ispunjava cijelu kutiju zadržavajući omjer slike; \"Ispuna\" - slika se rasteže kako bi ispunila kutiju bez zadržavanja omjera slike.",
    // [Auto-translated] "Select if you want the survey to auto-advance to the next page once a respondent has answered all questions on the current page. This feature won't apply if the last question on the page is open-ended or allows multiple answers."
    autoAdvanceEnabled: "Odaberite želite li da se upitnik automatski prijeđe na sljedeću stranicu nakon što ispitanik odgovori na sva pitanja na trenutnoj stranici. Ova se značajka neće primijeniti ako je posljednje pitanje na stranici otvoreno ili dopušta više odgovora.",
    // [Auto-translated] "Select if you want the survey to complete automatically after a respondent answers all questions."
    autoAdvanceAllowComplete: "Odaberite želite li da se anketa automatski dovrši nakon što ispitanik odgovori na sva pitanja.",
    // [Auto-translated] "Sets the visibility of navigation buttons on a page."
    showNavigationButtons: "Postavlja vidljivost navigacijskih gumba na stranici.",
    // [Auto-translated] "Sets the location of navigation buttons on a page."
    navigationButtonsLocation: "Postavlja mjesto navigacijskih gumba na stranici.",
    // [Auto-translated] "Enable the preview page with all or answered questions only."
    showPreviewBeforeComplete: "Omogućite stranicu pretpregleda samo sa svim ili odgovorenim pitanjima.",
    // [Auto-translated] "Adds the preview page as the last step to the table of contents and to the progress bar of the \"Completed pages\" type."
    showPreviewInNavigation: "Dodaje stranicu pregleda kao posljednji korak u sadržaj i na traku napretka tipa \"Završene stranice\".",
    // "Applies to all questions within the survey. This setting can be overridden by title alignment rules at lower levels: panel, page, or question. A lower-level setting will override those on a higher level."
    questionTitleLocation: "Odnosi se na sva pitanja unutar ankete. Ova postavka može se nadjačati pravilima poravnanja naslova na nižim razinama: ploča, stranica ili pitanje. Postavka niže razine nadjačat će one na višoj razini.",
    // [Auto-translated] "A symbol or a sequence of symbols indicating that an answer is required."
    requiredMark: "Simbol ili niz simbola koji označavaju da je potreban odgovor.",
    // [Auto-translated] "Enter a number or letter with which you want to start numbering."
    questionStartIndex: "Unesite broj ili slovo s kojim želite započeti numeriranje.",
    // "Sets the location of an error message in relation to the question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box."
    questionErrorLocation: "Postavlja mjesto poruke o pogrešci u odnosu na pitanje s unosom koji nije valjan. Odaberite između: \"Vrh\" - tekst pogreške nalazi se na vrhu okvira pitanja; \"Dno\" - tekst pogreške nalazi se na dnu okvira pitanja.",
    // [Auto-translated] "Select if you want the first input field on each page ready for text entry."
    autoFocusFirstQuestion: "Odaberite želite li da prvo polje za unos na svakoj stranici bude spremno za unos teksta.",
    // [Auto-translated] "Displays letters (A, B, C, ...) next to choices in Radio Button Group, Checkboxes, and Image Picker questions. Respondents can select choices by pressing the corresponding letter keys. You can override this setting for individual questions."
    choiceShortcutsEnabled: "Prikazuje slova (A, B, C, ...) pored opcija u pitanjima Radio Button Group, Checkboxs i Image Picker. Ispitanici mogu odabrati opcije pritiskom na odgovarajuće tipke za slova. Ovu postavku možete nadjačati za pojedinačna pitanja.",
    checkboxbase: {
      // [Auto-translated] "Displays letters (A, B, C, ...) next to choices and lets respondents select them by pressing the corresponding letter keys. The \"Inherit\" option uses the survey-level setting."
      choiceShortcutsEnabled: "Prikazuje slova (A, B, C, ...) pored izbora i omogućuje ispitanicima da ih odaberu pritiskom na odgovarajuće tipke. Opcija \"Naslijedi\" koristi postavku na razini ankete."
    },
    // [Auto-translated] "Displays hints for available keyboard actions below questions. You can override this setting for individual questions."
    showKeyboardHints: "Ispod pitanja prikazuje savjete za dostupne radnje na tipkovnici. Ovu postavku možete nadjačati za pojedinačna pitanja.",
    // "Keeps the original order of questions or randomizes them. The effect of this setting is only visible in the Preview tab."
    questionOrder: "Zadržava izvorni redoslijed pitanja ili ih randomizira. Efekt ove postavke vidljiv je samo na kartici Pretpregled.",
    // [Auto-translated] "For text entry questions only."
    maxTextLength: "Samo za pitanja o unosu teksta.",
    // [Auto-translated] "For question comments only."
    maxCommentLength: "Samo za komentare pitanja.",
    // [Auto-translated] "Sets the number of displayed lines in text areas for question comments. If the input takes up more lines, the scroll bar appears."
    commentAreaRows: "Postavlja broj prikazanih redaka u tekstnim područjima za komentare pitanja. Ako ulaz zauzima više linija, pojavit će se klizač.",
    // [Auto-translated] "Select if you want question comments and Long Text questions to auto-grow in height based on the entered text length."
    autoGrowComment: "Odaberite želite li da komentari pitanja i pitanja dugog teksta automatski rastu u visinu na temelju unesene duljine teksta.",
    // [Auto-translated] "For question comments and Long Text questions only."
    allowResizeComment: "Samo za komentare pitanja i pitanja dugog teksta.",
    // [Auto-translated] "Custom variables serve as intermediate or auxiliary variables used in form calculations. They take respondent inputs as source values. Each custom variable has a unique name and an expression it's based on."
    calculatedValues: "Prilagođene varijable služe kao srednje ili pomoćne varijable koje se koriste u izračunima obrazaca. Oni uzimaju unose ispitanika kao izvorne vrijednosti. Svaka prilagođena varijabla ima jedinstveni naziv i izraz na kojem se temelji.",
    // [Auto-translated] "Select if you wish the calculated value of the expression to be saved along with survey results."
    includeIntoResult: "Odaberite želite li spremiti izračunatu vrijednost izraza zajedno s rezultatima upitnika.",
    // [Auto-translated] "When selected, the value stays empty until the respondent completes the survey. Leave this setting off if the value needs to update as answers change, or if a condition, trigger, or other expression uses it during the survey."
    calculateOnComplete: "Kada je odabrano, vrijednost ostaje prazna dok ispitanik ne dovrši anketu. Ostavite ovu postavku isključenom ako vrijednost treba ažurirati kako se odgovori mijenjaju ili ako je tijekom ankete koristi uvjet, okidač ili drugi izraz.",
    // "A trigger is an event or condition that is based on an expression. Once the expression is evaluated to \"true\", a trigger sets off an action. Such an action can optionally have a target question it affects."
    triggers: "Okidač je događaj ili uvjet koji se temelji na izrazu. Nakon što se izraz procijeni kao \"istinit\", okidač pokreće radnju. Takva radnja može po želji imati ciljano pitanje na koje utječe.",
    // [Auto-translated] "Choose whether or not to clear values for questions hidden by conditional logic and when to do it."
    clearInvisibleValues: "Odaberite želite li očistiti vrijednosti za pitanja skrivena uvjetnom logikom i kada to učiniti.",
    // "Choose from: \"On lost focus\" - the value is updated when the input field loses focus; \"While typing\" - the value is updated in real-time, as users are typing."
    textUpdateMode: "Odaberite između: \"Na izgubljenom fokusu\" - vrijednost se ažurira kada polje za unos izgubi fokus; \"Tijekom tipkanja\" - vrijednost se ažurira u stvarnom vremenu, jer korisnici tipkaju.",
    // [Auto-translated] "The left value serves as a column ID used in conditional rules, the right value is displayed to respondents."
    columns: "Lijeva vrijednost služi kao ID stupca koji se koristi u uvjetnim pravilima, a ispitanicima se prikazuje prava vrijednost.",
    // "The left value serves as a row ID used in conditional rules, the right value is displayed to respondents."
    rows: "Lijeva vrijednost služi kao ID retka koji se koristi u uvjetnim pravilima, a ispitanicima se prikazuje prava vrijednost.",
    // [Auto-translated] "Accepts CSS values (px, %, in, pt, etc.)."
    columnMinWidth: "Prihvaća CSS vrijednosti (px, %, in, pt itd.).",
    // [Auto-translated] "Accepts CSS values (px, %, in, pt, etc.)."
    rowTitleWidth: "Prihvaća CSS vrijednosti (px, %, in, pt itd.).",
    // [Auto-translated] "Visible only if at least one column displays total values set with \"Aggregation method\" or \"Total value expression\"."
    totalText: "Vidljivo samo ako barem jedan stupac prikazuje ukupne vrijednosti postavljene pomoću \"Metode agregacije\" ili \"Izraza ukupne vrijednosti\".",
    // "Sets the location of an error message in relation to a cell with invalid input. The \"Inherit\" option applies the setting from the \"Error message alignment\" property."
    cellErrorLocation: "Postavlja mjesto poruke o pogrešci u odnosu na ćeliju s unosom koji nije valjan. Mogućnost \"Naslijedi\" primjenjuje postavku iz svojstva \"Poravnanje poruke o pogrešci\".",
    // "Sets the location of error messages for questions nested in detail sections. The \"Inherit\" option applies the setting from the \"Error message alignment\" property."
    detailErrorLocation: "Postavlja mjesto poruka o pogreškama za pitanja ugniježđena u detaljnim odjeljcima. Mogućnost \"Naslijedi\" primjenjuje postavku iz svojstva \"Poravnanje poruke o pogrešci\".",
    // "When the \"Prevent duplicate responses\" property is enabled, a respondent attempting to submit a duplicate entry will receive the following error message."
    keyDuplicationError: "Kada je omogućeno svojstvo \"Spriječi duplicirane odgovore\", ispitanik koji pokuša poslati duplikat unosa primit će sljedeću poruku o pogrešci.",
    matrixdropdown: {
      // [Auto-translated] "When the \"Prevent duplicate responses\" property is enabled for a matrix column, a respondent attempting to submit a duplicate entry will receive the following error message."
      keyDuplicationError: "Kada je svojstvo \"Spriječi duplicirane odgovore\" omogućeno za stupac matrice, ispitanik koji pokušava poslati duplicirani unos primit će sljedeću poruku o pogrešci."
    },
    // [Auto-translated] "Allows you to calculate total values based on an expression. The expression can include basic calculations (`{q1_id} + {q2_id}`), Boolean expressions (`{age} > 60`) and functions ('iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc.)."
    totalExpression: "Omogućuje izračunavanje ukupnih vrijednosti na temelju izraza. Izraz može uključivati osnovne izračune ('{q1_id} + {q2_id}'), Booleove izraze ('{age} > 60') i funkcije ('iif()', 'today()', 'age()', 'min()', 'max()', 'avg()', itd.).",
    // "Reference a column ID to require a user to provide a unique response for each question within the specified column."
    keyName: "Ako navedeni stupac sadrži identične vrijednosti, anketa odbacuje pogrešku \"Nejedinstvena vrijednost ključa\".",
    // "Type a subtitle."
    description: "Upišite podnaslov.",
    // [Auto-translated] "Choose a language to begin creating your survey. To add a translation, switch to a new language and translate the original text here or in the Translations tab."
    locale: "Odaberite jezik za početak stvaranja upitnika. Da biste dodali prijevod, prijeđite na novi jezik i prevedite izvorni tekst ovdje ili na kartici Prijevodi.",
    // "Sets the location of a detail section in relation to a row. Choose from: \"None\" - no detail section is added; \"Under the row\" - a detail section is placed under each row of the matrix; \"Under the row, display one detail section only\" - a detail section is displayed under a single row only, the remaining sections are collapsed."
    detailPanelMode: "Postavlja mjesto sekcije s detaljima u odnosu na redak. Odaberite između: \"Nema\" - ne dodaje se proširenje; \"Ispod reda\" - proširenje retka nalazi se ispod svakog retka matrice; \"Ispod retka prikaži samo proširenje jednog retka\" - proširenje se prikazuje samo ispod jednog retka, preostala proširenja retka su sažeta.",
    // "Choose from: \"None\" - image maintains its original size; \"Contain\" - image is resized to fit while maintaining its aspect ratio; \"Cover\" - image fills the entire box while maintaining its aspect ratio; \"Fill\" - image is stretched to fill the box without maintaining its aspect ratio."
    imageFit: "Odaberite između: \"Nema\" - slika zadržava svoju izvornu veličinu; \"Sadrži\" - slika se mijenja kako bi stala uz zadržavanje omjera slike; \"Poklopac\" - slika ispunjava cijelu kutiju zadržavajući omjer slike; \"Ispuna\" - slika se rasteže kako bi ispunila kutiju bez zadržavanja omjera slike.",
    // "The \"Inherit\" option applies a survey-level setting (\"Disabled\" by default)."
    autoGrow: "Postupno povećava visinu polja unosa tijekom unosa podataka. Nadjačava postavku \"Visina polja unosa (u crtama)\".",
    // [Auto-translated] "The \"Inherit\" option applies a survey-level setting (\"Enabled\" by default)."
    allowResize: "Opcija \"Naslijedi\" primjenjuje postavku na razini upitnika (\"Omogućeno\" prema zadanim postavkama).",
    // [Auto-translated] "A time interval in seconds after which the survey auto-advances to the \"Thank You\" page. When set to 0, counts the time spent on the survey."
    timeLimit: "Vremenski interval u sekundama nakon kojeg anketa automatski prelazi na stranicu \"Zahvala\". Kada je postavljeno na 0, broji vrijeme provedeno u upitniku.",
    // [Auto-translated] "A time interval in seconds after which the survey auto-advances to the next page. Hides the \"Previous\" navigation button. When set to 0, counts the time spent on the current page."
    timeLimitPerPage: "Vremenski interval u sekundama nakon kojeg anketa automatski prelazi na sljedeću stranicu. Skriva navigacijski gumb \"Prethodna\". Kada je postavljen na 0, broji vrijeme provedeno na trenutnoj stranici.",
    // [Auto-translated] "Enable this option to trigger validation when a user focuses on an empty input field and then leaves it without making any changes."
    validateVisitedEmptyFields: "Omogućite ovu mogućnost da biste pokrenuli provjeru valjanosti kada se korisnik usredotoči na prazno polje za unos, a zatim ga napusti bez ikakvih promjena.",
    page: {
      // "A page ID that is not visible to respondents."
      name: "ID stranice koji nije vidljiv ispitanicima.",
      // "Type a page subtitle."
      description: "Upišite podnaslov stranice.",
      // "A caption displayed on a navigation button in the progress bar or table of contents (TOC). If you leave this field empty, the navigation button will use the page title or page name. To enable the progress bar or TOC, go to \"Survey\" → \"Navigation\"."
      navigationTitle: "Opis prikazan na navigacijskom gumbu na traci napretka ili kazalu sadržaja. Ako ovo polje ostavite prazno, navigacijski gumb koristit će naslov stranice ili naziv stranice. Da biste omogućili traku napretka ili sadržaj, idite na \"Anketa\" → \"Navigacija\".",
      // "A time interval in seconds after which the survey auto-advances to the next page. Hides the \"Previous\" navigation button. When set to 0, counts the time spent on the current page."
      timeLimit: "Vremenski interval u sekundama nakon kojeg anketa automatski prelazi na sljedeću stranicu.",
      // "Use the magic wand icon to set a conditional rule that determines page visibility."
      visibleIf: "Pomoću ikone čarobnog štapića postavite uvjetno pravilo koje određuje vidljivost stranice.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the page."
      enableIf: "Pomoću ikone čarobnog štapića postavite uvjetno pravilo koje onemogućuje način samo za čitanje stranice.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "Pomoću ikone čarobnog štapića postavite uvjetno pravilo koje sprječava slanje upitnika, osim ako barem jedno ugniježđeno pitanje nema odgovor.",
      // "Applies to all questions within this page. When set to \"Hidden\", it also hides question descriptions. If you want to override this setting, define title alignment rules for individual questions or panels. The \"Inherit\" option applies the survey-level setting (\"Top\" by default)."
      questionTitleLocation: "Odnosi se na sva pitanja unutar ove stranice. Ako želite nadjačati ovu postavku, definirajte pravila poravnanja naslova za pojedinačna pitanja ili ploče. Mogućnost \"Naslijedi\" primjenjuje postavku na razini upitnika (\"Vrh\" prema zadanim postavkama).",
      // [Auto-translated] "Sets consistent width for question titles when they are aligned to the left of their question boxes. Accepts CSS values (px, %, in, pt, etc.)."
      questionTitleWidth: "Postavlja dosljednu širinu za naslove pitanja kada su poravnati lijevo od okvira pitanja. Prihvaća CSS vrijednosti (px, %, in, pt itd.).",
      // "Sets the location of an error message in relation to the question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box. The \"Inherit\" option applies the survey-level setting (\"Top\" by default)."
      questionErrorLocation: "Postavlja mjesto poruke o pogrešci u odnosu na pitanje s unosom koji nije valjan. Odaberite između: \"Vrh\" - tekst pogreške nalazi se na vrhu okvira pitanja; \"Dno\" - tekst pogreške nalazi se na dnu okvira pitanja. Mogućnost \"Naslijedi\" primjenjuje postavku na razini upitnika (\"Vrh\" prema zadanim postavkama).",
      // "Keeps the original order of questions or randomizes them. The \"Inherit\" option applies the survey-level setting (\"Original\" by default). The effect of this setting is only visible in the Preview tab."
      questionOrder: "Zadržava izvorni redoslijed pitanja ili ih randomizira. Mogućnost \"Naslijedi\" primjenjuje postavku na razini upitnika (\"Original\" prema zadanim postavkama). Efekt ove postavke vidljiv je samo na kartici Pretpregled.",
      // "Sets the visibility of navigation buttons on the page. The \"Inherit\" option applies the survey-level setting, which defaults to \"Visible\"."
      showNavigationButtons: "Postavlja vidljivost navigacijskih gumba na stranici. Opcija \"Naslijedi\" primjenjuje postavku na razini upitnika, koja je zadana kao \"Vidljivo\".",
      // [Auto-translated] "This table lets you configure each grid column on the page. It automatically sets the width percentage for each column based on the maximum number of elements in a row. To customize the grid layout, manually adjust these values and define the title width for all questions in each column."
      gridLayoutColumns: "Ova tablica omogućuje konfiguriranje svakog stupca rešetke na stranici. Automatski postavlja postotak širine za svaki stupac na temelju maksimalnog broja elemenata u redu. Da biste prilagodili izgled rešetke, ručno prilagodite te vrijednosti i definirajte širinu naslova za sva pitanja u svakom stupcu.",
      // [Auto-translated] "Specifies how questions on this page appear when they are read-only. \"Read-Only\" displays the questions with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the survey (\"Read-Only\" by default)."
      readOnlyMode: "Specificira kako se pitanja na ovoj stranici pojavljuju kada su samo za čitanje. \"Samo za čitanje\" prikazuje pitanja s njihovim uobičajenim kontrolama unosa, ali je isključeno za uređivanje. \"Prikaz\" prikazuje odgovore kao tekst ili druge neinteraktivne elemente. \"Naslijedi\" koristi način rada postavljen za anketu (\"Samo za čitanje\" po zadanim postavkama)."
    },
    // [Auto-translated] "Sets the location of a timer on a page."
    timerLocation: "Postavlja lokaciju mjerača vremena na stranici.",
    // "Choose from: \"Locked\" - users cannot expand or collapse entries; \"Collapse all\" - all entries start in a collapsed state; \"Expand all\" - all entries start in an expanded state; \"First expanded\" - only the first entry is initially expanded. Applies if \"Entry display mode\" is set to \"List\" and the \"Entry title pattern\" property is specified."
    panelsState: "Odaberite između: \"Zaključano\" - korisnici ne mogu proširiti ili sažeti ploče; \"Sažmite sve\" - sve ploče počinju u urušenom stanju; \"Proširite sve\" - sve ploče počinju u proširenom stanju; \"Prvo prošireno\" - samo je prva ploča u početku proširena.",
    // [Auto-translated] "Enter a shared property name within the array of objects that contains the image or video file URLs you want to display in the choice list."
    imageLinkName: "Unesite naziv zajedničkog svojstva unutar polja objekata koje sadrži URL-ove slike ili videodatoteke koje želite prikazati na popisu izbora.",
    // "The left value serves as an item ID used in conditional rules, the right value is displayed to respondents."
    choices: "Lijeva vrijednost služi kao ID artikla koji se koristi u uvjetnim pravilima, a ispitanicima se prikazuje prava vrijednost.",
    // [Auto-translated] "Type a user-friendly title to display."
    title: "Upišite naslov prilagođen korisniku za prikaz.",
    // [Auto-translated] "Ensures that users won't complete the survey until files are uploaded."
    waitForUpload: "Osigurava da korisnici neće dovršiti anketu dok se datoteke ne prenesu.",
    // [Auto-translated] "Accepts CSS values (px, %, in, pt, etc.)."
    minWidth: "Prihvaća CSS vrijednosti (px, %, in, pt itd.).",
    // [Auto-translated] "Accepts CSS values (px, %, in, pt, etc.)."
    maxWidth: "Prihvaća CSS vrijednosti (px, %, in, pt itd.).",
    // "Accepts CSS values (px, %, in, pt, etc.)."
    width: "Prihvaća CSS vrijednosti (px, %, in, pt itd.).",
    // [Auto-translated] "A join identifier is a custom key that you can assign to several questions to link them together and sync their values. These values will be merged into a single array or object and stored in survey results using the key as the property name."
    valueName: "Identifikator spoja prilagođeni je ključ koji možete dodijeliti nekoliko pitanja da biste ih povezali i sinkronizirali njihove vrijednosti. Te će se vrijednosti spojiti u jedan niz ili objekt i pohraniti u rezultate ankete koristeći ključ kao naziv svojstva.",
    // [Auto-translated] "A value displayed in HTML questions and in the dynamic titles and descriptions of survey elements when the question value is empty."
    defaultDisplayValue: "Vrijednost koja se prikazuje u HTML pitanjima te u dinamičkim naslovima i opisima elemenata upitnika kada je vrijednost pitanja prazna.",
    // [Auto-translated] "In single- and multiple-selection question types, each choice option has an ID and display value. When selected, this setting shows a display value instead of an ID value in HTML questions and dynamic titles and descriptions of survey elements."
    useDisplayValuesInDynamicTexts: "U vrstama pitanja s jednim i višestrukim odabirom svaka mogućnost izbora ima ID i vrijednost prikaza. Kada je odabrana, ova postavka prikazuje prikazanu vrijednost umjesto ID vrijednosti u HTML pitanjima te dinamičke naslove i opise elemenata upitnika.",
    // "Choose whether or not to clear question values hidden by conditional logic and when to do it. The \"Inherit\" option applies the survey-level setting (\"Upon survey completion\" by default)."
    clearIfInvisible: "Odaberite želite li očistiti vrijednosti pitanja skrivene uvjetnom logikom i kada to učiniti. Opcija \"Naslijedi\" prema zadanim postavkama primjenjuje postavku na razini upitnika (\"Nakon završetka ankete\").",
    // "Choose from: \"All\" - copies all choice options from the selected question; \"Selected\" - dynamically copies only selected choice options; \"Unselected\" - dynamically copies only unselected choice options. The \"None\" and \"Other\" options are copied by default if enabled in the source question."
    choicesFromQuestionMode: "Odaberite između: \"Sve\" - kopira sve opcije izbora iz odabranog pitanja; \"Odabrano\" - dinamički kopira samo odabrane opcije izbora; \"Neodabrano\" - dinamički kopira samo neodabrane opcije izbora. Opcije \"Ništa\" i \"Ostalo\" kopiraju se prema zadanim postavkama ako su omogućene u izvornom pitanju.",
    // [Auto-translated] "In single- and multiple-selection question types, each choice option has an ID and display value. This setting specifies which matrix column or panel question should provide the IDs."
    choiceValuesFromQuestion: "U vrstama pitanja s jednim i višestrukim odabirom svaka opcija izbora ima ID i vrijednost prikaza. Ova postavka određuje koji stupac matrice ili pitanje na ploči treba dati ID-ove.",
    // [Auto-translated] "In single- and multiple-selection question types, each choice option has an ID and display value. This setting specifies which matrix column or panel question should provide the display texts."
    choiceTextsFromQuestion: "U vrstama pitanja s jednim i višestrukim odabirom svaka opcija izbora ima ID i vrijednost prikaza. Ova postavka određuje koji stupac matrice ili pitanje na ploči treba pružiti tekstove za prikaz.",
    // [Auto-translated] "Select to let respondents add their own choices if the desired option isn't available in the dropdown. Custom choices will only be stored temporarily for the duration of the current browser session."
    allowCustomChoices: "Odaberite da biste ispitanicima omogućili dodavanje vlastitih izbora ako željena opcija nije dostupna na padajućem izborniku. Prilagođeni odabiri bit će pohranjeni samo privremeno za vrijeme trajanja trenutne sesije preglednika.",
    // [Auto-translated] "When selected, users can include additional input in a separate comment box."
    showOtherItem: "Kada je odabrano, korisnici mogu uključiti dodatni unos u zaseban okvir za komentare.",
    // "Displays each special choice option (\"None\", \"Other\", \"Select All\") on a new line, even when using a multiple-column layout."
    separateSpecialChoices: "Prikazuje svaku mogućnost posebnog izbora (\"Nema\", \"Ostalo\", \"Odaberi sve\") u novom retku, čak i kada koristite izgled s više stupaca.",
    // [Auto-translated] "Specify the location within the service dataset where the target array of objects is located. Leave empty if the URL already points to the array."
    path: "Navedite mjesto unutar skupa podataka o usluzi na kojem se nalazi ciljno polje objekata. Ostavite prazno ako URL već pokazuje na polje.",
    choicesbyurl: {
      // "Enter a uniform property name within the array of objects whose value will be stored as a response in survey results."
      valueName: " "
    },
    // [Auto-translated] "Enter a uniform property name within the array of objects that contains the values you want to display in the choice list."
    titleName: "Unesite jedinstveni naziv svojstva unutar polja objekata koje sadrži vrijednosti koje želite prikazati na popisu izbora.",
    // [Auto-translated] "Select to allow the service to return an empty response or array."
    allowEmptyResponse: "Odaberite da biste servisu dopustili vraćanje praznog odgovora ili polja.",
    // [Auto-translated] "Use the magic wand icon to set a conditional rule that determines the visibility of all choice options."
    choicesVisibleIf: "Pomoću ikone čarobnog štapića postavite uvjetno pravilo koje određuje vidljivost svih opcija izbora.",
    // [Auto-translated] "The left value serves as an item ID used in conditional rules, the right value is displayed to respondents."
    rateValues: "Lijeva vrijednost služi kao ID artikla koji se koristi u uvjetnim pravilima, a ispitanicima se prikazuje prava vrijednost.",
    rating: {
      // "\"Auto\" selects between the \"Buttons\" and \"Dropdown\" modes based on the available width. When the width is insufficient to display buttons, the question displays a dropdown."
      displayMode: "\"Automatski\" odabire između načina rada \"Gumbi\" i \"Padajući izbornik\" na temelju dostupne širine. Kada širina nije dovoljna za prikaz gumba, pitanje prikazuje padajući izbornik."
    },
    // [Auto-translated] "Allows you to connect questions that produce results in different formats. When such questions are linked together using a join identifier, this shared property stores selected question values."
    valuePropertyName: "Omogućuje povezivanje pitanja koja daju rezultate u različitim formatima. Kada su takva pitanja povezana pomoću identifikatora spoja, ovo zajedničko svojstvo pohranjuje odabrane vrijednosti pitanja.",
    // [Auto-translated] "Select if you want to update the drop-down menu contents to match the search query that a user is typing in the input field."
    searchEnabled: "Odaberite želite li ažurirati sadržaj padajućeg izbornika tako da odgovara upitu za pretraživanje koji korisnik upisuje u polje za unos.",
    // [Auto-translated] "A value to save in survey results when respondents give a positive answer."
    valueTrue: "Vrijednost koju treba uštedjeti u rezultatima ankete kada ispitanici daju pozitivan odgovor.",
    // [Auto-translated] "A value to save in survey results when respondents give a negative answer."
    valueFalse: "Vrijednost koju treba spremiti u rezultatima ankete kada ispitanici daju negativan odgovor.",
    // [Auto-translated] "It's not recommended that you disable this option as it overrides the Preview image and makes it hard for a user to understand whether the files have been uploaded."
    showPreview: "Ne preporučuje se da onemogućite ovu opciju jer ona nadjačava sliku pretpregleda i otežava korisniku da shvati jesu li datoteke prenesene.",
    // [Auto-translated] "Adds a dropdown to each ranked choice to set its position without dragging."
    rankDropdownEnabled: "Dodaje padajući izbornik svakom rangiranom izboru za postavljanje pozicije bez povlačenja.",
    // [Auto-translated] "Enable to rank only selected choices. Users will drag selected items from the choice list to order them within the ranking area."
    selectToRankEnabled: "Omogućite rangiranje samo odabranih odabira. Korisnici će povući odabrane stavke s popisa izbora kako bi ih naručili unutar područja rangiranja.",
    // [Auto-translated] "Enter a list of choices that will be suggested to the respondent during input."
    dataList: "Unesite popis izbora koji će se predložiti ispitaniku tijekom unosa.",
    // [Auto-translated] "The setting only resizes the input fields and doesn't affect the width of the question box."
    inputSize: "Postavka samo mijenja veličinu ulaznih polja i ne utječe na širinu okvira pitanja.",
    // [Auto-translated] "Sets consistent width for all item labels. Accepts CSS values (px, %, in, pt, etc.)."
    itemTitleWidth: "Postavlja dosljednu širinu za sve oznake stavki. Prihvaća CSS vrijednosti (px, %, in, pt, itd.).",
    // "Select how to align input value within the field. The default setting \"Auto\" aligns the input value to the right if currency or numeric masking is applied and to the left if not."
    inputTextAlignment: "Odaberite način poravnanja ulazne vrijednosti unutar polja. Zadana postavka \"Automatski\" poravnava ulaznu vrijednost udesno ako se primjenjuje valutno ili numeričko maskiranje i ulijevo ako nije.",
    // [Auto-translated] "Serves as a substitute when the image cannot be displayed on a user's device and for accessibility purposes."
    altText: "Služi kao zamjena kada se slika ne može prikazati na korisnikovom uređaju i u svrhu pristupačnosti.",
    // "Defines the color of the selected emoji when the Rating icon type is set to \"Smileys\". Choose between: \"Default\" - the selected emoji appears in default survey color; \"Scale\" - the selected emoji inherits color from the rating scale."
    rateColorMode: "Definira boju odabranog emojija kada je vrsta ikone Ocjena postavljena na \"Smajlići\". Odaberite između: \"Zadano\" - odabrani emoji pojavljuje se u zadanoj boji ankete; \"Skala\" - odabrani emoji nasljeđuje boju od ljestvice ocjenjivanja.",
    expression: {
      // "An expression ID that is not visible to respondents."
      name: "ID izraza koji nije vidljiv ispitanicima.",
      // "Type an expression subtitle."
      description: "Upišite podnaslov izraza.",
      // "An expression can include basic calculations (`{q1_id} + {q2_id}`), conditions (`{age} > 60`), and functions ('iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc.)."
      expression: "Izraz može uključivati osnovne izračune ('{q1_id} + {q2_id}'), uvjete ('{age} > 60') i funkcije ('iif()', 'today()', 'age()', 'min()', 'max()', 'avg()', itd.)."
    },
    // "Select to store the \"Other\" option value as a separate property in survey results."
    storeOthersAsComment: "Odaberite za spremanje vrijednosti mogućnosti \"Ostalo\" kao zasebnog svojstva u rezultatima upitnika.",
    // [Auto-translated] "Use {0} as a placeholder for the actual value."
    format: "Koristite {0} kao rezervirano mjesto za stvarnu vrijednost.",
    // [Auto-translated] "Select \"Custom\" to add your own file extensions on top of the predefined categories."
    acceptedCategories: "Odaberite \"Custom\" kako biste dodali vlastite ekstenzije datoteka na vrh unaprijed definiranih kategorija.",
    // [Auto-translated] "Enter file extensions separated by commas (e.g., .csv, .xml)."
    acceptedTypes: "Unesite ekstenzije datoteka odvojene zarezima (npr. .csv, .xml).",
    // [Auto-translated] "Arranges choice options in a multi-column layout. When set to 0, the options are displayed in a single line. Applies only to columns with \"Cell input type\" set to Radio Button Group or Checkboxes."
    columnColCount: "Raspoređuje opcije izbora u rasporedu s više stupaca. Kada je postavljena na 0, opcije se prikazuju u jednom retku. Primjenjuje se samo na stupce s opcijom \"Vrsta unosa ćelije\" postavljenom na Grupa izbornih gumba ili Potvrdne okvire.",
    // [Auto-translated] "Select the data type that the user's browser can retrieve. This data is sourced either from past values entered by the user or from pre-configured values if any have been saved by the user for autocompletion."
    autocomplete: "Odaberite vrstu podataka koju korisnikov preglednik može dohvatiti. Ti se podaci dobivaju iz prošlih vrijednosti koje je unio korisnik ili iz unaprijed konfiguriranih vrijednosti ako ih je korisnik spremio za automatsko dovršavanje.",
    // "Applies when \"File source type\" is \"Local file\" or when camera is unavailable"
    filePlaceholder: "Primjenjuje se kada je \"Vrsta izvora\" \"Lokalne datoteke\" ili kada kamera nije dostupna",
    // "Applies when \"File source type\" is \"Camera\"."
    photoPlaceholder: "Primjenjuje se kada je \"Vrsta izvora\" \"Kamera\".",
    // "Applies when \"File source type\" is \"Local file or camera\"."
    fileOrPhotoPlaceholder: "Primjenjuje se kada je \"Vrsta izvora\" \"Lokalne datoteke ili kamera\".",
    // "Arranges choice options in a multi-column layout. When set to 0, the options are displayed in a single line."
    colCount: "Raspoređuje opcije izbora u rasporedu s više stupaca. Kada je postavljena na 0, opcije se prikazuju u jednom retku.",
    multipletext: {
      // [Auto-translated] "Arranges text boxes in a multi-column layout."
      colCount: "Raspoređuje tekstualne okvire u rasporedu s više stupaca."
    },
    masksettings: {
      // "Select if you want to store the question value with an applied mask in survey results."
      saveMaskedValue: "Odaberite želite li spremiti vrijednost pitanja s primijenjenom maskom u rezultatima upitnika."
    },
    regionalformat: {
      // [Auto-translated] "A region whose formats apply to date-time, numeric, and currency input masks. If not specified, the survey language is used."
      locale: "Regija čiji se formati primjenjuju na maske za ulaz datuma, vremena, brojeva i valute. Ako nije specificirano, koristi se jezik ankete.",
      // [Auto-translated] "Overrides the region's date format used in input masks. The pattern can contain separator characters and the following placeholders:<br>`m` - Month number.<br>`mm` - Month number, with a leading zero for single-digit values.<br>`d` - Day of the month.<br>`dd` - Day of the month, with a leading zero for single-digit values.<br>`yy` - The last two digits of the year.<br>`yyyy` - Four-digit year."
      datePattern: "Nadjačava format datuma regije koji se koristi u ulaznim maskama. Uzorak može sadržavati znakove razdjelnika i sljedeće privremene oznake: <br>'m' - Broj mjeseca.<br> 'mm' - Broj mjeseca, s vodećom nulom za jednoznamenkaste vrijednosti. <br>'d' - Dan u mjesecu. <br>'dd' - Dan u mjesecu, s vodećom nulom za jednoznamenkaste vrijednosti. <br>'yy' - Posljednje dvije znamenke godine. <br>'yyyy' - Četveroznamenkasta godina.",
      // [Auto-translated] "Overrides the region's time format used in input masks. The pattern can contain separator characters and the following placeholders:<br>`H` - Hours in 24-hour format.<br>`HH` - Hours in 24-hour format, with a leading zero for single-digit values.<br>`h` - Hours in 12-hour format.<br>`hh` - Hours in 12-hour format, with a leading zero for single-digit values.<br>`MM` - Minutes.<br>`ss` - Seconds.<br>`TT` - 12-hour clock period in uppercase (AM/PM).<br>`tt` - 12-hour clock period in lowercase (am/pm)."
      timePattern: "Nadjačava vremenski format regije koji se koristi u ulaznim maskama. Obrazac može sadržavati znakove razdjelnika i sljedeće privremene oznake: <br>'H' - Sati u 24-satnom formatu.<br> 'HH' - Sati u 24-satnom formatu, s vodećom nulom za jednoznamenkaste vrijednosti. <br>'h' - Sati u 12-satnom formatu. <br>'HH' - Sati u 12-satnom formatu, s vodećom nulom za jednoznamenkaste vrijednosti. <br>'MM' - Minute. <br>'ss' - Sekunde. <br>'TT' - 12-satni sat velikim slovima (AM/PM). <br>'TT' - 12-satni sat malim slovima (AM/PM).",
      // [Auto-translated] "Overrides the symbol the region uses to separate the fractional part from the integer part of a displayed number in input masks."
      decimalSeparator: "Nadjačava simbol koji regija koristi za odvajanje razlomka od cjelobrojnog dijela prikazanog broja u ulaznim maskama.",
      // [Auto-translated] "Overrides the symbol the region uses to separate the digits of a large number into groups of three in input masks."
      thousandsSeparator: "Nadjačava simbol koji regija koristi za razdvajanje znamenki velikog broja u skupine od tri u ulaznim maskama.",
      // [Auto-translated] "Overrides the region's currency symbol or code used in input masks."
      currencySymbol: "Nadjačava valutni simbol ili kod regije koji se koristi u ulaznim maskama.",
      // [Auto-translated] "Overrides the region's currency pattern used in input masks. The pattern can contain the following placeholders:<br>`@` - Currency symbol or code.<br>`#` - Number.<br>`-` - Position of the minus sign in negative values (if omitted, the minus sign is placed at the beginning)."
      currencyPattern: "Nadjačava valutni obrazac regije koji se koristi u ulaznim maskama. Obrazac može sadržavati sljedeće privremene oznake: <br>'@' - Simbol valute ili kod.<br> '#' - Broj. <br>'-' - Položaj minus znaka u negativnim vrijednostima (ako se izostavi, minus znak se stavlja na početak)."
    },
    patternmask: {
      // "The pattern can contain string literals and the following placeholders: `9` - for a digit; `a` - for an upper- or lower-case letter; `#` - for a digit or an upper- or lower-case letter. Use backslash `\\` to escape a character."
      pattern: "Uzorak može sadržavati slovne dijelove niza i sljedeća rezervirana mjesta: '9' - za znamenku; \"a\" – za veliko ili malo slovo; '#' - za znamenku ili veliko ili malo slovo. Koristite obrnutu kosu crtu '\\' da biste izbjegli znak."
    },
    datetimemask: {
      // "The pattern can contain separator characters and the following placeholders:<br>`m` - Month number.<br>`mm` - Month number, with leading zero for single-digit values.<br>`d` - Day of the month.<br>`dd` - Day of the month, with leading zero for single-digit values.<br>`yy` - The last two digits of the year.<br>`yyyy` - Four-digit year.<br>`H` - Hours in 24-hour format.<br>`HH` - Hours in 24-hour format, with leading zero for single-digit values.<br>`h` - Hours in 12-hour format.<br>`hh` - Hours in 12-hour format, with leading zero for single-digit values.<br>`MM` - Minutes.<br>`ss` - Seconds.<br>`TT` - 12-hour clock period in upper case (AM/PM).<br>`tt` - 12-hour clock period in lower case (am/pm)."
      pattern: "Uzorak može sadržavati znakove razdjelnika i sljedeća rezervirana mjesta:<br>'m' - Broj mjeseca.<br>'mm' - Broj mjeseca, s početnom nulom za jednoznamenkaste vrijednosti. <br>'d' - Dan u mjesecu. <br>'dd' - Dan u mjesecu, s početnom nulom za jednoznamenkaste vrijednosti. <br>'yy' - Posljednje dvije znamenke godine. <br>'gggg' - Četveroznamenkasta godina. <br>'H' - Sati u 24-satnom formatu. <br>'HH' - Sati u 24-satnom formatu, s početnom nulom za jednoznamenkaste vrijednosti. <br>'h' - Sati u 12-satnom formatu. <br>'hh' - Sati u 12-satnom formatu, s početnom nulom za jednoznamenkaste vrijednosti. <br>'MM' - Minute. <br>'ss' - Sekunde. <br>\"TT\" – razdoblje od 12 sati velikim slovima (AM/PM). <br>\"TT\" – 12-satno razdoblje u malim slovima (am/pm)."
    },
    numericmask: {
      // "A symbol used to separate the fractional part from the integer part of a displayed number."
      decimalSeparator: "Simbol koji se koristi za odvajanje djelomičnog dijela od cijelog broja prikazanog broja.",
      // "A symbol used to separate the digits of a large number into groups of three."
      thousandsSeparator: "Simbol koji se koristi za odvajanje znamenki velikog broja u grupe od tri.",
      // "Limits how many digits to retain after the decimal point for a displayed number."
      precision: "Ograničava broj znamenki koje treba zadržati nakon decimalnog zareza za prikazani broj.",
      // [Auto-translated] "Displays trailing zeros in the fractional part up to the specified precision. For example, with a precision of 2, an input value of 1.2 is displayed as 1.20."
      showTrailingZeros: "Prikazuje zaostale nule u frakcijskom dijelu do zadane preciznosti. Na primjer, s preciznošću 2, ulazna vrijednost 1.2 prikazuje se kao 1.20."
    },
    currencymask: {
      // [Auto-translated] "A currency symbol or code displayed with the value. The region's symbol is used by default. Clear this property to display no symbol."
      currencySymbol: "Simbol valute ili kod prikazan s vrijednošću. Simbol regije koristi se po zadanim postavkama. Obrišite ovo svojstvo da ne prikazuje simbol.",
      // [Auto-translated] "Specifies the positions of the number, currency symbol, and minus sign. The pattern can contain the following placeholders:<br>`@` - Currency symbol or code.<br>`#` - Number.<br>`-` - Position of the minus sign in negative values (if omitted, the minus sign is placed at the beginning)."
      currencyPattern: "Specificira položaje broja, simbola valute i minus znaka. Uzorak može sadržavati sljedeće privremene oznake: <br>'@' - Simbol valute ili kod.<br> '#' - Broj. <br>'-' - Položaj minus znaka u negativnim vrijednostima (ako se izostavi, minus znak se stavlja na početak)."
    },
    theme: {
      // "This setting applies only to questions outside of a panel."
      isPanelless: "Ova se postavka primjenjuje samo na pitanja izvan ploče.",
      // "Sets a supplementary color that highlights key survey elements."
      primaryColor: "Postavlja dodatnu boju koja ističe ključne elemente upitnika.",
      // "Adjusts the transparency of panels and question boxes relative to the survey background."
      panelBackgroundTransparency: "Prilagođava prozirnost panela i okvira s pitanjima u odnosu na pozadinu ankete.",
      // "Adjusts the transparency of input elements relative to the survey background."
      questionBackgroundTransparency: "Prilagođava prozirnost ulaznih elemenata u odnosu na pozadinu upitnika.",
      // "Sets the corner radius for all rectangular elements. Enable the Advanced Mode if you want to set individual corner radius values for input elements or panels and question boxes."
      cornerRadius: "Postavlja polumjer kuta za sve pravokutne elemente. Omogućite napredni način rada ako želite postaviti pojedinačne vrijednosti radijusa kuta za ulazne elemente ili ploče i okvire s pitanjima.",
      // [Auto-translated] "Sets the main background color of the survey."
      "--sjs2-color-utility-surface-survey": "Postavlja glavnu pozadinsku boju ankete."
    },
    header: {
      // "The \"Same as container\" option auto-adjusts the header content area width to fit into the HTML element the survey is placed in."
      inheritWidthFrom: "Opcija \"Isto kao spremnik\" automatski prilagođava širinu područja sadržaja zaglavlja kako bi se uklopila u HTML element u koji je upitnik postavljen.",
      // [Auto-translated] "The width of the header area that contains the survey title and description, measured in pixels."
      textAreaWidth: "Širina područja zaglavlja koje sadrži naslov i opis upitnika, mjerena u pikselima.",
      // [Auto-translated] "When enabled, the top of the survey overlays the bottom of the header."
      overlapEnabled: "Kada je omogućeno, vrh upitnika prekriva dno zaglavlja.",
      // [Auto-translated] "When set to 0, the height is calculated automatically to accommodate the header's content."
      mobileHeight: "Kada je postavljena na 0, visina se automatski izračunava kako bi se prilagodio sadržaju zaglavlja."
    },
    // "The \"Same as container\" option auto-adjusts the progress bar area width to fit into the HTML element the survey is placed in."
    progressBarInheritWidthFrom: "Opcija \"Isto kao spremnik\" automatski prilagođava širinu područja trake napretka kako bi se uklopila u HTML element u koji je upitnik postavljen.",
    // [Auto-translated] "Used when the 'Survey layout' is set to 'Single input field per page'. In this layout, the matrix is split so that each input field appears on a separate page. Use the {rowIndex} placeholder to insert auto numbering, {rowTitle} or {rowName} to reference the row's title or ID, and {row.columnid} to include the value of a specific matrix column."
    singleInputTitleTemplate: "Koristi se kada je 'Izgled upitnika' postavljen na 'Jedno polje za unos po stranici'. U ovom izgledu matrica je podijeljena tako da se svako polje za unos prikazuje na zasebnoj stranici. Upotrijebite rezervirano mjesto {rowIndex} za umetanje automatskog numeriranja, {rowTitle} ili {rowName} za referencu na naslov ili ID retka, a {row.columnid} za uključivanje vrijednosti određenog stupca matrice."
  },
  // Properties
  p: {
    title: {
      // [Auto-translated] "title"
      name: "Naslov",
      // "Leave it empty, if it is the same as 'Name'"
      title: "Ostavite prazno, ako je isto kao 'Name'"
    },
    // [Auto-translated] "Allow multiple selection"
    multiSelect: "Dopusti višestruki odabir",
    // [Auto-translated] "Show image and video captions"
    showLabel: "Prikaz opisa slika i videozapisa",
    // [Auto-translated] "Swap the order of Yes and No"
    swapOrder: "Zamjena redoslijeda Da i Ne",
    // [Auto-translated] "Value"
    value: "Vrijednost",
    // [Auto-translated] "Tab alignment"
    tabAlign: "Poravnanje tabulatora",
    // [Auto-translated] "File source type"
    sourceType: "Vrsta izvora datoteke",
    // [Auto-translated] "Default camera"
    cameraFacingMode: "Zadana kamera",
    // [Auto-translated] "Fit to container"
    fitToContainer: "Prilagodi spremniku",
    // [Auto-translated] "Set value expression"
    setValueExpression: "Postavljanje izraza vrijednosti",
    // "Description"
    description: "description", // Auto-generated string
    // [Auto-translated] "Logo fit"
    logoFit: "Prilagođavanje logotipa",
    // [Auto-translated] "Pages"
    pages: "Stranice", // Auto-generated string
    // [Auto-translated] "Questions"
    questions: "Pitanja", // Auto-generated string
    // "Triggers"
    triggers: "triggers",
    // [Auto-translated] "Custom variables"
    calculatedValues: "Prilagođene varijable",
    // [Auto-translated] "Survey id"
    surveyId: "ID upitnika", // Auto-generated string
    // [Auto-translated] "Survey post id"
    surveyPostId: "ID objave upitnika", // Auto-generated string
    // [Auto-translated] "Survey show data saving"
    surveyShowDataSaving: "Anketa pokazuje spremanje podataka", // Auto-generated string
    // [Auto-translated] "Question description alignment"
    questionDescriptionLocation: "Usklađivanje opisa pitanja",
    // [Auto-translated] "Progress bar type"
    progressBarType: "Vrsta trake napretka", // Auto-generated string
    // [Auto-translated] "Show table of contents (TOC)"
    showTOC: "Prikaži sadržaj (TOC)",
    // [Auto-translated] "TOC alignment"
    tocLocation: "Usklađivanje TOC-a",
    // [Auto-translated] "Question title pattern"
    questionTitlePattern: "Uzorak naslova pitanja", // Auto-generated string
    // [Auto-translated] "Survey width mode"
    widthMode: "Način prikaza širine",
    // [Auto-translated] "Show brand info"
    showBrandInfo: "Pokaži informacije o robnoj marki", // Auto-generated string
    // [Auto-translated] "Use display values in dynamic texts"
    useDisplayValuesInDynamicTexts: "Korištenje vrijednosti prikaza u dinamičkim tekstovima",
    // "Visible if"
    visibleIf: "visibleIf", // Auto-generated string
    // [Auto-translated] "Default value expression"
    defaultValueExpression: "Zadani izraz vrijednosti",
    // "Required if"
    requiredIf: "requiredIf", // Auto-generated string
    // [Auto-translated] "Reset value if"
    resetValueIf: "Vrati izvornu vrijednost ako",
    // [Auto-translated] "Set value if"
    setValueIf: "Postavi vrijednost ako",
    // "Validation rules"
    validators: "validators",
    // [Auto-translated] "Bindings"
    bindings: "Vezovi", // Auto-generated string
    // [Auto-translated] "Render as"
    renderAs: "Iscrtaj kao", // Auto-generated string
    // [Auto-translated] "Attach original items"
    attachData: "Priloži izvorne stavke", // Auto-generated string
    // "Choices"
    choices: "choices",
    // "Choices by url"
    choicesByUrl: "choicesByUrl", // Auto-generated string
    // "Currency"
    currency: "currency", // Auto-generated string
    // [Auto-translated] "Cell hint"
    cellHint: "Savjet za ćeliju", // Auto-generated string
    // [Auto-translated] "Total maximum fraction digits"
    totalMaximumFractionDigits: "Ukupan maksimalni broj znamenki razlomka", // Auto-generated string
    // [Auto-translated] "Total minimum fraction digits"
    totalMinimumFractionDigits: "Ukupan minimum znamenki razlomka", // Auto-generated string
    // "Columns"
    columns: "columns", // Auto-generated string
    // [Auto-translated] "Detail elements"
    detailElements: "Elementi detalja", // Auto-generated string
    // [Auto-translated] "Allow adaptive actions"
    allowAdaptiveActions: "Dopusti prilagodljive radnje", // Auto-generated string
    // "Default row value"
    defaultRowValue: "defaultRowValue", // Auto-generated string
    // [Auto-translated] "Auto-expand new row details"
    detailPanelShowOnAdding: "Automatsko proširenje pojedinosti o novom retku",
    // [Auto-translated] "Choices lazy load enabled"
    choicesLazyLoadEnabled: "Omogućeno lijeno opterećenje izbora", // Auto-generated string
    // [Auto-translated] "Choices lazy load page size"
    choicesLazyLoadPageSize: "Odabiri lijeno učitavanje veličine stranice", // Auto-generated string
    // [Auto-translated] "Input field component"
    inputFieldComponent: "Komponenta polja za unos", // Auto-generated string
    // [Auto-translated] "Item component"
    itemComponent: "Komponenta artikla", // Auto-generated string
    // [Auto-translated] "Min"
    min: "Min", // Auto-generated string
    // [Auto-translated] "Max"
    max: "Max", // Auto-generated string
    // [Auto-translated] "Min value expression"
    minValueExpression: "Izraz minimalne vrijednosti", // Auto-generated string
    // [Auto-translated] "Max value expression"
    maxValueExpression: "Izraz maksimalne vrijednosti", // Auto-generated string
    // [Auto-translated] "Step"
    step: "Korak", // Auto-generated string
    // [Auto-translated] "Items for auto-suggest"
    dataList: "Stavke za automatsko predlaganje",
    // "Input field width (in characters)"
    inputSize: "inputSize",
    // [Auto-translated] "Item label width"
    itemTitleWidth: "Širina naljepnice artikla",
    // [Auto-translated] "Input value alignment"
    inputTextAlignment: "Usklađivanje ulaznih vrijednosti",
    // [Auto-translated] "Elements"
    elements: "Elemenata", // Auto-generated string
    // [Auto-translated] "Content"
    content: "Sadržaj", // Auto-generated string
    // [Auto-translated] "Navigation title"
    navigationTitle: "Naslov navigacije", // Auto-generated string
    // [Auto-translated] "Navigation description"
    navigationDescription: "Opis navigacije", // Auto-generated string
    // [Auto-translated] "Long tap"
    longTap: "Dugi dodir", // Auto-generated string
    // [Auto-translated] "Expand input field dynamically"
    autoGrow: "Dinamičko proširivanje polja za unos",
    // [Auto-translated] "Enable resize handle"
    allowResize: "Omogući ručicu za promjenu veličine",
    // [Auto-translated] "Accept carriage return"
    acceptCarriageReturn: "Prihvati povratak prijevoza", // Auto-generated string
    // [Auto-translated] "Display mode"
    displayMode: "Način prikaza",
    // [Auto-translated] "Rate type"
    rateType: "Vrsta stope", // Auto-generated string
    // "Label"
    label: "label", // Auto-generated string
    // [Auto-translated] "Content mode"
    contentMode: "Način sadržaja",
    // [Auto-translated] "Image and thumbnail fit"
    imageFit: "Slika i sličica se uklapaju",
    // [Auto-translated] "Alt text"
    altText: "Zamjenski tekst",
    // [Auto-translated] "Height"
    height: "Visina", // Auto-generated string
    // [Auto-translated] "Height on smartphones"
    mobileHeight: "Visina na pametnim telefonima",
    // [Auto-translated] "Pen color"
    penColor: "Boja olovke", // Auto-generated string
    // [Auto-translated] "Background color"
    backgroundColor: "Boja pozadine",
    // [Auto-translated] "Template elements"
    templateElements: "Elementi predloška", // Auto-generated string
    // [Auto-translated] "Operator"
    operator: "Operator", // Auto-generated string
    // [Auto-translated] "Is variable"
    isVariable: "Je promjenjivo", // Auto-generated string
    // [Auto-translated] "Run expression"
    runExpression: "Pokreni izraz", // Auto-generated string
    // [Auto-translated] "Show caption"
    showCaption: "Pokaži opis", // Auto-generated string
    // [Auto-translated] "Icon name"
    iconName: "Naziv ikone", // Auto-generated string
    // [Auto-translated] "Icon size"
    iconSize: "Veličina ikone", // Auto-generated string
    // [Auto-translated] "Precision"
    precision: "Preciznost", // Auto-generated string
    // [Auto-translated] "Matrix drag handle area"
    matrixDragHandleArea: "Područje držača za povlačenje matrice", // Auto-generated string
    // [Auto-translated] "Background image"
    backgroundImage: "Pozadinska slika",
    // [Auto-translated] "Background image fit"
    backgroundImageFit: "Prilagodba pozadinske slike", // Auto-generated string
    // [Auto-translated] "Background image attachment"
    backgroundImageAttachment: "Privitak pozadinske slike", // Auto-generated string
    // [Auto-translated] "Background opacity"
    backgroundOpacity: "Neprozirnost pozadine", // Auto-generated string
    // [Auto-translated] "Enable rank dropdown"
    rankDropdownEnabled: "Padajući izbornik Omogući rang",
    // [Auto-translated] "Allow selective ranking"
    selectToRankEnabled: "Dopusti selektivno rangiranje",
    // [Auto-translated] "Ranking area alignment"
    selectToRankAreasLayout: "Poravnanje područja rangiranja",
    // [Auto-translated] "Text to show if all options are selected"
    selectToRankEmptyRankedAreaText: "Tekst koji prikazuje jesu li odabrane sve mogućnosti",
    // [Auto-translated] "Placeholder text for the ranking area"
    selectToRankEmptyUnrankedAreaText: "Tekst rezerviranog mjesta za područje rangiranja",
    // [Auto-translated] "Allow camera access"
    allowCameraAccess: "Dopusti pristup kameri", // Auto-generated string
    // [Auto-translated] "Rating icon color mode"
    scaleColorMode: "Način boje ikone ocjenjivanja",
    // [Auto-translated] "Smileys color scheme"
    rateColorMode: "Shema boja smajlića",
    // [Auto-translated] "Copy display value"
    copyDisplayValue: "Kopiraj vrijednost prikaza", // Auto-generated string
    // [Auto-translated] "Column span"
    effectiveColSpan: "Raspon stupaca",
    // [Auto-translated] "Progress bar area width"
    progressBarInheritWidthFrom: "Širina područja trake napretka",
    // [Auto-translated] "Theme name"
    themeName: "Naziv teme"
  },
  theme: {
    // "Advanced mode"
    advancedMode: "Napredni način rada",
    // "Page"
    pageTitle: "Font naslova stranice",
    // "Question box"
    questionTitle: "Font naslova pitanja",
    // "Input element"
    editorPanel: "Ulazni element",
    // [Auto-translated] "Lines"
    lines: "Linije",
    // [Auto-translated] "Default"
    primaryDefaultColor: "Propust",
    // [Auto-translated] "Hover"
    primaryDarkColor: "Lebdjeti",
    // [Auto-translated] "Selected"
    primaryLightColor: "Odabrani",
    // "Corner radius"
    cornerRadius: "Kutni radijus",
    // [Auto-translated] "Default background"
    backcolor: "Zadana pozadina",
    // [Auto-translated] "Hover background"
    hovercolor: "Pozadina držanja pokazivača miša",
    // [Auto-translated] "Font color"
    fontColor: "Boja fonta",
    // [Auto-translated] "Background color"
    backgroundColor: "Boja pozadine",
    // [Auto-translated] "Default color"
    primaryForecolor: "Zadana boja",
    // [Auto-translated] "Disabled color"
    primaryForecolorLight: "Onemogućena boja",
    // [Auto-translated] "Darker"
    borderDefault: "Tamnije",
    // [Auto-translated] "Lighter"
    borderLight: "Upaljač",
    // [Auto-translated] "Font family"
    fontFamily: "Obitelj fontova",
    // [Auto-translated] "Regular"
    fontWeightRegular: "Redovan",
    // [Auto-translated] "Heavy"
    fontWeightHeavy: "Težak",
    // [Auto-translated] "Semi-bold"
    fontWeightSemiBold: "Polupodebljano",
    // [Auto-translated] "Bold"
    fontWeightBold: "Odvažan",
    // [Auto-translated] "Color"
    color: "Boja",
    // [Auto-translated] "Placeholder color"
    placeholderColor: "Boja rezerviranog mjesta",
    // [Auto-translated] "Size"
    size: "Veličina",
    // [Auto-translated] "Line height"
    lineHeight: "Visina pruge",
    // [Auto-translated] "Opacity"
    opacity: "Neprozirnost",
    // [Auto-translated] "X"
    boxShadowX: "X",
    // [Auto-translated] "Y"
    boxShadowY: "Y",
    // [Auto-translated] "Add Shadow Effect"
    boxShadowAddRule: "Dodaj efekt sjene",
    // [Auto-translated] "Blur"
    boxShadowBlur: "Mrlja",
    // [Auto-translated] "Spread"
    boxShadowSpread: "Širenje",
    // [Auto-translated] "Drop"
    boxShadowDrop: "Ispustiti",
    // [Auto-translated] "Inner"
    boxShadowInner: "Unutarnji",
    names: {
      // [Auto-translated] "Default"
      default: "Propust",
      // [Auto-translated] "Contrast"
      contrast: "Razlika",
      // [Auto-translated] "Borderless"
      borderless: "Bez obruba",
      // [Auto-translated] "Flat"
      flat: "Stan",
      // [Auto-translated] "Plain"
      plain: "Ravnica",
      // [Auto-translated] "Soft"
      soft: "Mekano",
      // [Auto-translated] "3D"
      threedimensional: ".3D",
      // [Auto-translated] "Monochrome"
      monochrome: "Monokromatski"
    },
    colors: {
      // [Auto-translated] "Teal"
      teal: "Teal",
      // [Auto-translated] "Blue"
      blue: "Plav",
      // [Auto-translated] "Purple"
      purple: "Ljubičast",
      // [Auto-translated] "Orchid"
      orchid: "Orhideja",
      // [Auto-translated] "Tulip"
      tulip: "Lala",
      // [Auto-translated] "Brown"
      brown: "Smeđ",
      // [Auto-translated] "Green"
      green: "Zelen",
      // [Auto-translated] "Gray"
      gray: "Siv"
    }
  },
  creatortheme: {
    // [Auto-translated] "Primary"
    "--sjs-primary-background-500": "Glavni",
    // [Auto-translated] "Secondary"
    "--sjs-secondary-background-500": "Sekundaran",
    // [Auto-translated] "UI elements"
    userInterfaceBaseUnit: "Elementi korisničkog sučelja",
    // [Auto-translated] "Font"
    fontScale: "Krstionica",
    names: {

    }
  },
  preset: {
    names: {
      // [Auto-translated] "Basic"
      basic: "Osnovno",
      // [Auto-translated] "Advanced"
      advanced: "Napredno",
      // [Auto-translated] "Expert"
      expert: "Stručnjak"
    },
    // [Auto-translated] "Preset applied"
    presetApplied: "Primijenjen predpostavka"
  },
  // Results of survey-core/linter, shown in the JSON tab. A message key is composed as
  linter: {
    // [Auto-translated] "Line: {0}. "
    lineNumber: "Linija: {0}.", // {0} 1-based line number, prefixes an entry of the error list
    fixes: {
      "choices/dead-source": {
        // [Auto-translated] "Use the suggested name"
        setName: "Koristite predloženi naziv"
      },
      "choices/duplicate": {
        // [Auto-translated] "Remove the repeated item"
        removeItem: "Ukloni ponovljenu stavku"
      },
      "element/unknown-type": {
        // [Auto-translated] "Use the suggested type"
        setType: "Koristite preporučeni tip"
      },
      "expression/unknown-function": {
        // [Auto-translated] "Use the suggested function"
        renameFunction: "Koristite predloženu funkciju"
      },
      "mask/mismatch": {
        // [Auto-translated] "Use the suggested mask"
        setMaskType: "Koristi predloženu masku"
      },
      "name/duplicate": {
        // [Auto-translated] "Give the element a free name"
        renameElement: "Dajte elementu slobodno ime"
      },
      "name/reserved": {
        // [Auto-translated] "Give the element a free name"
        renameElement: "Dajte elementu slobodno ime"
      },
      "property/dead": {
        // [Auto-translated] "Remove the property"
        removeKey: "Uklonite nekretninu"
      },
      "property/invalid-value": {
        // [Auto-translated] "Use the nearest allowed value"
        clampToRange: "Koristite najbližu dopuštenu vrijednost",
        // [Auto-translated] "Remove the property"
        removeKey: "Uklonite nekretninu",
        // [Auto-translated] "Use the suggested value"
        useAllowedValue: "Iskoristite predloženu vrijednost"
      },
      "property/not-an-array": {
        // [Auto-translated] "Turn the value into a list"
        wrapInArray: "Pretvorite vrijednost u popis"
      },
      "property/required": {
        // [Auto-translated] "Give the element a name"
        setName: "Dajte elementu ime"
      },
      "property/unknown": {
        // [Auto-translated] "Remove the property"
        removeKey: "Uklonite nekretninu",
        // [Auto-translated] "Rename the property"
        renameKey: "Preimenovati nekretninu"
      },
      "reference/unknown": {
        // [Auto-translated] "Use the suggested name"
        renameReference: "Koristite predloženi naziv",
        // [Auto-translated] "Use the suggested name"
        setKeyName: "Koristite predloženi naziv"
      },
      "trigger/unknown-target": {
        // [Auto-translated] "Use the suggested name"
        setName: "Koristite predloženi naziv"
      },
      "trigger/unknown-type": {
        // [Auto-translated] "Use the suggested type"
        setType: "Koristite preporučeni tip"
      },
      "validator/unknown-type": {
        // [Auto-translated] "Use the suggested type"
        setType: "Koristite preporučeni tip"
      }
    },
    messages: {
      "expression/syntax": {
        // [Auto-translated] "The expression \"{expression}\" cannot be parsed."
        unparsable: "Izraz \"{expression}\" ne može se parsirati."
      },
      "reference/unknown": {
        // [Auto-translated] "\"{name}\" is not found - no question, panel, page, calculated value, or variable with that name exists."
        notFound: "\"{name}\" nije pronađen – ne postoji pitanje, panel, stranica, izračunata vrijednost ili varijabla s tim imenom.",
        // [Auto-translated] "\"{segment}\" is not found in {containerType} \"{root}\" (reference: {name})."
        inContainer: "\"{segment}\" se ne nalazi u {containerType} \"{root}\" (referenca: {name}).",
        // [Auto-translated] "\"{segment}\" is not found in the \"{scopePrefix}\" scope (reference: {name})."
        scopedUnknown: "\"{segment}\" se ne nalazi u opsegu \"{scopePrefix}\" (referenca: {name}).",
        // [Auto-translated] "The keyName of \"{name}\" names \"{key}\" - \"{name}\" has no {keyNoun} with that name, so duplicate-key validation never runs."
        keyNameNotFound: "KeyName od \"{name}\" naziva \"{key}\" - \"{name}\" nema {keyNoun} s tim imenom, pa se validacija duplikata ključa nikada ne izvršava.",
        // [Auto-translated] "\"{name}\" is not found."
        functionArgNotFound: "\"{name}\" nije pronađen."
      },
      "reference/self": {
        // [Auto-translated] "The {prop} of \"{name}\" references the element itself (reference: {reference})."
        selfReference: "{prop} u \"{name}\" referira se na sam element (referenca: {reference})."
      },
      "name/duplicate": {
        // [Auto-translated] "The name \"{name}\" is duplicated."
        elementNames: "Ime \"{name}\" je duplicirano.",
        // [Auto-translated] "The calculated value name \"{name}\" is already used by another calculated value."
        calculatedValueNames: "Izračunato ime vrijednosti \"{name}\" već koristi druga izračunata vrijednost.",
        // [Auto-translated] "The calculated value \"{name}\" shares its name with another element, so one of them shadows the other."
        calculatedValueShadowsElement: "Izračunata vrijednost \"{name}\" dijeli ime s drugim elementom, pa jedan od njih sjenjuje drugi."
      },
      "name/shadowing": {
        // [Auto-translated] "The {nameKindText} \"{name}\" of this {ownerText} is also the built-in survey variable {{builtIn}} - the survey answers {{name}} first, so this one is unreachable in expressions."
        builtInVariable: "{nameKindText} \"{name}\" ovog {ownerText} također je ugrađena varijabla ankete {{builtIn}} - anketa odgovara prva {{name}}, pa je ova nedostupna u izrazima.",
        // [Auto-translated] "The valueName \"{valueName}\" of \"{name}\" shares the value of {otherType} \"{otherName}\", which has no valueName of its own - \"{otherName}\" treats the fields \"{name}\" adds as unknown, and clearIncorrectValues() deletes them. Set its valueName to \"{valueName}\" too."
        valueNameShadowsElement: "valueName \"{valueName}\" od \"{name}\" dijeli vrijednost {otherType} \"{otherName}\", koja nema vlastitu valueName - \"{otherName}\" tretira polja koja se dodaje \"{name}\" kao nepoznata, a clearIncorrectValues() ih briše. Postavi i njegovu valueName na \"{valueName}\".",
        // [Auto-translated] "The row \"{key}\" of matrixdropdown \"{otherName}\" is also {sharedKeyText} \"{name}\" sharing its value - a cell object and a single value cannot both live under one key; the runtime keeps one and deletes the other."
        dropdownRowConflict: "Redak \"{key}\" u matrici padajućeg izbornika \"{otherName}\" također je {sharedKeyText} \"{name}\" koji dijeli svoju vrijednost – objekt ćelije i jedna vrijednost ne mogu istovremeno postojati pod istim ključem; runtime zadržava jedan i briše drugi.",
        // [Auto-translated] "The {type} \"{name}\" shares the data key \"{dataKey}\" with {otherType} \"{otherName}\" - it keeps {shapeText} there, while \"{otherName}\" keeps {otherShapeText}; one cannot hold the other's value, so clearIncorrectValues() deletes it."
        valueShapeConflict: "{type} \"{name}\" dijeli podatkovni ključ \"{dataKey}\" s {otherType} \"{otherName}\" - zadržava {shapeText} tamo, dok \"{otherName}\" zadržava {otherShapeText}; jedan ne može držati vrijednost drugog, pa clearIncorrectValues() briše taj ključ.",
        // [Auto-translated] "The data key \"{dataName}\" is also the comment key of \"{base}\" (its data key plus \"{suffix}\") - one write silently overwrites the other."
        commentKeyCollision: "Podatkovni ključ \"{dataName}\" je također komentarni ključ za \"{base}\" (njegov podatkovni ključ plus \"{suffix}\") – jedan zapis tiho prepisuje drugog.",
        // [Auto-translated] "The data key \"{dataName}\" is also the totals key of \"{base}\" (its data key plus \"{suffix}\") - one write silently overwrites the other."
        totalKeyCollision: "Podatkovni ključ \"{dataName}\" je također ukupni ključ za \"{base}\" (njegov podatkovni ključ plus \"{sufiks}\") – jedan zapis tiho prepisuje drugi.",
        // [Auto-translated] "The {trigger} trigger sets the variable \"{name}\", which is also the data key of question \"{questionName}\" - the variable answers {{name}} from then on, not the question."
        variableShadowsQuestion: "Okidač {trigger} postavlja varijablu \"{name}\", koja je također podatkovni ključ pitanja \"{questionName}\" – varijabla odgovori {{name}} od tada nadalje, a ne samo pitanje."
      },
      "name/reserved": {
        // [Auto-translated] "The name \"{name}\" is reserved - a member of Object.prototype."
        questionName: "Naziv \"{name}\" je rezerviran - član Object.prototype.",
        // [Auto-translated] "The valueName \"{valueName}\" of \"{name}\" is reserved - a member of Object.prototype."
        valueName: "ValueName \"{valueName}\" od \"{name}\" je rezerviran - član Object.prototype.",
        // [Auto-translated] "The column \"{name}\" of \"{matrixName}\" is reserved - a member of Object.prototype."
        columnName: "Stupac \"{name}\" u \"{matrixName}\" je rezerviran - član Object.prototype.",
        // [Auto-translated] "The item \"{name}\" of \"{questionName}\" is reserved - a member of Object.prototype."
        itemName: "Stavka \"{name}\" iz \"{questionName}\" je rezervirana - član Object.prototype.",
        // [Auto-translated] "The row \"{rowValue}\" of \"{name}\" is reserved - a member of Object.prototype."
        rowValue: "Redak \"{rowValue}\" od \"{name}\" je rezerviran - član Object.prototype.",
        // [Auto-translated] "The calculated value \"{name}\" is reserved - a member of Object.prototype."
        calculatedValueName: "Izračunata vrijednost \"{name}\" je rezervirana - član Object.prototype."
      },
      "element/unknown-type": {
        // [Auto-translated] "\"{name}\" has an unknown type \"{type}\"."
        unknownType: "\"{name}\" ima nepoznati tip \"{type}\".",
        // [Auto-translated] "\"{name}\" has no type - an element without a type is dropped."
        missingType: "\"{name}\" nema tip – element bez tipa se izbacuje."
      },
      "property/unknown": {
        // [Auto-translated] "\"{key}\" is not a property of {ownerText} ({className})."
        unknownProperty: "\"{key}\" nije svojstvo {ownerText} ({className})."
      },
      "property/dead": {
        // [Auto-translated] "\"{key}\" of {ownerText} is not serializable - it takes effect on load, and is dropped from the JSON whenever the survey is saved again."
        notSerializable: "\"{key}\" iz {ownerText} nije serijalizirajući – aktivira se pri učitavanju i uklanja se iz JSON-a svaki put kad se anketa ponovno sprema.",
        // [Auto-translated] "\"{key}\" and \"{aliasKey}\" of {ownerText} are two names of one property - the run time applies them in the order the JSON writes them, so \"{winner}\" wins."
        aliasDuplicate: "\"{key}\" i \"{aliasKey}\" iz {ownerText} su dva imena jednog svojstva – vrijeme izvršavanja ih primjenjuje redoslijedom kojim ih JSON piše, pa \"{winner}\" pobjeđuje.",
        // [Auto-translated] "\"{key}\" is set on \"{name}\", but inputType \"{inputType}\" has no bounds - the run time ignores it."
        inertMinMax: "\"{key}\" je postavljen na \"{name}\", ali inputType \"{inputType}\" nema granica – vrijeme izvršavanja ga ignorira."
      },
      "property/invalid-value": {
        // [Auto-translated] "The {key} of {ownerText} is {valueText} - not one of the allowed values ({allowedText})."
        notInChoices: "{key} od {ownerText} je {valueText} - nije jedna od dopuštenih vrijednosti ({allowedText}).",
        // [Auto-translated] "The {key} of {ownerText} is {value}, outside its allowed range {rangeText}."
        outOfRange: "{key} od {ownerText} je {value}, izvan dopuštenog raspona {rangeText}.",
        // [Auto-translated] "The valueName \"{valueName}\" of \"{name}\" contains a \".\" - expressions read {{valueName}} as a path into \"{rootKey}\", so the data key itself can never be addressed."
        valueNameDotted: "ValueName \"{valueName}\" od \"{name}\" sadrži \".\" - izraz čita {{valueName}} kao put u \"{rootKey}\", tako da se sam podatkovni ključ nikada ne može adresirati."
      },
      "property/required": {
        // [Auto-translated] "{ownerText} has no \"{key}\" - the property is required for a {className}."
        missing: "{ownerText} nema \"{key}\" - svojstvo je potrebno za {className}.",
        // [Auto-translated] "The name of the {className} is {valueText}, not a string - the survey cannot load it."
        notAString: "Naziv {className} je {valueText}, a ne string - anketa ga ne može učitati."
      },
      "property/not-an-array": {
        // [Auto-translated] "The \"{key}\" of {ownerText} is not an array - the property holds a list, and the run time wraps the value into a one-item array."
        notAnArray: "\"{key}\" u {ownerText} nije niz - svojstvo drži listu, a vrijeme izvršavanja umotava vrijednost u niz od jedne stavke."
      },
      "variable/collision": {
        // [Auto-translated] "The variable definition declares \"{variable}\", which is also the data key of question \"{name}\" - setting the variable deletes the answer stored under that key, and {{name}} answers the host value from then on."
        questionShadowed: "Definicija varijable deklarira \"{variable}\", što je također podatkovni ključ pitanja \"{name}\" - postavljanje varijable briše odgovor pohranjen pod tim ključem, a {{name}} od tada odgovara na vrijednost domaćina.",
        // [Auto-translated] "The variable definition declares \"{variable}\", which is also the name of calculated value \"{name}\" - both write the same slot, and whichever runs last wins."
        calculatedValueShadowed: "Definicija varijable deklarira \"{varijabla}\", što je također naziv izračunate vrijednosti \"{name}\" – oba upisuju isti slot, a onaj koji se zadnji pokrene pobjeđuje."
      },
      "variable/preset": {
        // [Auto-translated] "variablePresets.definition is not a survey JSON object, so no variable is declared and no preset value can be checked."
        definitionNotAnObject: "variablePresets.definition nije Survey JSON objekt, pa se ne deklarira varijabla niti se može provjeriti unaprijed postavljena vrijednost.",
        // [Auto-translated] "variablePresets.presets is not an array, so no preset is declared."
        presetsNotAnArray: "variablePresets.presets nije niz, pa se preset ne deklarira.",
        // [Auto-translated] "Preset #{index} is not an object."
        presetNotAnObject: "Preset #{index} nije objekt.",
        // [Auto-translated] "Preset #{index} has no name, so nothing can reference it."
        presetNameMissing: "Preset #{index} nema ime, pa ga ništa ne može referencirati.",
        // [Auto-translated] "Preset \"{preset}\" carries no variables object, so it sets nothing."
        presetVariablesNotAnObject: "Preset \"{preset}\" ne nosi objekt bez varijabli, pa ne postavlja ništa.",
        // [Auto-translated] "Preset \"{preset}\" is declared twice - a lookup by that name answers with the first one."
        duplicateName: "Preset \"{preset}\" se deklarira dvaput – pretraga s tim imenom odgovara prvom.",
        // [Auto-translated] "Preset \"{preset}\" sets \"{variable}\", which the variable definition does not declare."
        unknownVariable: "Preset \"{preset}\" postavlja \"{varijabla}\", što definicija varijable ne deklarira.",
        // [Auto-translated] "Preset \"{preset}\" sets \"{variable}\" to a value the variable definition rejects: {errors}"
        invalidValue: "Preset \"{preset}\" postavlja \"{varijabla}\" na vrijednost koju definicija varijable odbacuje: {errors}"
      },
      "expression/unknown-function": {
        // [Auto-translated] "The function \"{functionName}\" is not registered."
        notRegistered: "Funkcija \"{functionName}\" nije registrirana."
      },
      "cycle/calculated-value": {
        // [Auto-translated] "The calculated value \"{names}\" references itself in its own expression."
        self: "Izračunata vrijednost \"{names}\" referira se sama na sebe u vlastitom izrazu.",
        // [Auto-translated] "Calculated values {names} depend on each other."
        loop: "Izračunate vrijednosti {imena} ovise jedna o drugoj."
      },
      "cycle/trigger": {
        // [Auto-translated] "The trigger reacts to the value it sets itself (\"{setToName}\")."
        self: "Okidač reagira na vrijednost koju sam sebi postavi (\"{setToName}\").",
        // [Auto-translated] "Triggers form a loop through the values they set: {setRoots}."
        loop: "Okidači tvore petlju kroz vrijednosti koje postave: {setRoots}."
      },
      "cycle/value-write": {
        // [Auto-translated] "The {label} computes the value it writes from that value itself - each run starts from the previous result, so the value depends on how many times it runs."
        self: "{label} sam izračunava vrijednost koju zapisuje iz te vrijednosti – svako pokretanje počinje od prethodnog rezultata, pa vrijednost ovisi o tome koliko puta se izvrši.",
        // [Auto-translated] "The {label} only copies the value it writes, so it never sets a value."
        copiesItself: "{label} kopira samo vrijednost koju zapisuje, pa nikada ne postavlja vrijednost.",
        // [Auto-translated] "Values are written in a loop: {chain}. Each write reruns the expressions that read it, so the final values depend on the order the questions are answered in."
        loop: "Vrijednosti se zapisuju u petlji: {chain}. Svaki zapis ponovno pokreće izraze koji ga čitaju, pa konačne vrijednosti ovise o redoslijedu u kojem se pitanja odgovaraju."
      },
      "expression/unknown-choice": {
        // [Auto-translated] "The condition compares \"{name}\" to {values} - not among its choices. Available: {available}."
        notAmongChoices: "Uvjet uspoređuje \"{name}\" s {values} - nije među njegovim izborima. Dostupno: {available}.",
        // [Auto-translated] "The condition compares \"{name}\" to {values} - no choice value contains it. Available: {available}."
        noChoiceContains: "Uvjet uspoređuje \"{name}\" s {values} - nijedna vrijednost izbora ga ne sadrži. Dostupno: {available}."
      },
      "expression/type-mismatch": {
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" ({questionType}) has no value to compare."
        "no-value": "Uvjet primjenjuje \"{operator}\" na \"{name}\": \"{recordName}\" ({questionType}) nema vrijednost za usporedbu.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" holds {valueShapeText} - ordering and arithmetic operators do not apply to it."
        "non-scalar": "Uvjet primjenjuje \"{operator}\" na \"{name}\": \"{recordName}\" drži {valueShapeText} - redoslijed i aritmetički operatori se na njega ne primjenjuju.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is a boolean question - ordering operators do not apply to it."
        "boolean-ordering": "Uvjet primjenjuje \"{operator}\" na \"{name}\": \"{recordName}\" je booleovo pitanje – operatori redoslijeda se na njega ne primjenjuju.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is a text question - its value is a string, so numeric comparison relies on implicit conversion."
        "text-ordering": "Uvjet primjenjuje \"{operator}\" na \"{name}\": \"{recordName}\" je tekstualno pitanje - njegova vrijednost je string, pa se numerička usporedba oslanja na implicitnu konverziju.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" holds a date string - comparing it to the number {constValue} cannot hold."
        "date-vs-number": "Uvjet primjenjuje \"{operator}\" na \"{name}\": \"{recordName}\" sadrži niz datuma – uspoređujući ga s brojem koji {constValue} ne može držati.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is numeric - comparing it to the string \"{constValue}\" cannot hold."
        "number-vs-string": "Uvjet primjenjuje \"{operator}\" na \"{name}\": \"{recordName}\" je numerički - usporedba s nizom \"{constValue}\" ne može vrijediti.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" holds an array of selected values, so \"=\" compares the whole array."
        "array-vs-scalar": "Uvjet primjenjuje \"{operator}\" na \"{name}\": \"{recordName}\" sadrži niz odabranih vrijednosti, pa \"=\" uspoređuje cijeli niz.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is a boolean question - comparing it to {constValue} cannot hold."
        "boolean-vs-const": "Uvjet primjenjuje \"{operator}\" na \"{name}\": \"{recordName}\" je booleovo pitanje – usporedba s {constValue} ne može vrijediti."
      },
      "expression/contradiction": {
        // [Auto-translated] "The {prop} \"{expression}\" is always false, so \"{name}\" is never shown."
        alwaysFalse: "{prop} \"{expression}\" je uvijek lažan, pa se \"{name}\" nikada ne prikazuje.",
        // [Auto-translated] "The {prop} \"{expression}\" never holds, because {facts}."
        alwaysFalseViaConstants: "{prop} \"{expression}\" nikada ne vrijedi, jer {facts}.",
        // [Auto-translated] "The {prop} \"{expression}\" never holds - no allowed value satisfies it: {facts}."
        outOfRange: "{prop} \"{expression}\" nikada ne vrijedi – nijedna dopuštena vrijednost ga ne zadovoljava: {facts}.",
        // [Auto-translated] "The {prop} \"{expression}\" contradicts itself: {facts}."
        unsatisfiable: "{prop} \"{expression}\" proturječi sam sebi: {facts}."
      },
      "expression/meaningless-condition": {
        // [Auto-translated] "The {prop} \"{expression}\" is always true, so it decides nothing."
        alwaysTrue: "{prop} \"{expression}\" je uvijek istinit, pa ne odlučuje o ničemu.",
        // [Auto-translated] "The {prop} \"{expression}\" is arithmetic, not a comparison, so it never gives a yes or no."
        notABoolean: "{prop} \"{izraz}\" je aritmetika, a ne usporedba, pa nikad ne daje da ili ne.",
        // [Auto-translated] "Part of the {prop} \"{expression}\" has a result that is known upfront."
        meaninglessFragment: "Dio {prop} \"{expression}\" ima rezultat koji je poznat unaprijed.",
        // [Auto-translated] "The {prop} \"{expression}\" always holds, because {facts} - it decides nothing."
        alwaysTrueViaConstants: "{prop} \"{expression}\" uvijek vrijedi, jer {facts} - ne odlučuje ništa."
      },
      "expression/no-reference": {
        // [Auto-translated] "The {prop} \"{expression}\" does not read any question or variable."
        noReference: "{prop} \"{expression}\" ne čita nijedno pitanje ili varijablu."
      },
      "value/not-a-choice": {
        // [Auto-translated] "The default value of \"{name}\" is {valuesText}, which it can never hold. Allowed: {availableText}."
        defaultValue: "Zadana vrijednost \"{name}\" je {valuesText}, koju nikada ne može zadržati. Dopušteno: {availableText}.",
        // [Auto-translated] "The correct answer of \"{name}\" is {valuesText}, which it can never hold. Allowed: {availableText}."
        correctAnswer: "Točan odgovor na \"{name}\" je {valuesText}, koji nikada ne može zadržati. Dopušteno: {availableText}.",
        // [Auto-translated] "The trigger sets \"{name}\" to {valuesText}, which it can never hold. Allowed: {availableText}."
        triggerSetValue: "Okidač postavlja \"{name}\" na {valuesText}, što nikada ne može zadržati. Dopušteno: {availableText}.",
        // [Auto-translated] "The default row value sets \"{name}\" to {valuesText}, which it can never hold. Allowed: {availableText}."
        defaultRowValue: "Zadana vrijednost retka postavlja \"{name}\" na {valuesText}, što nikada ne može zadržati. Dopušteno: {availableText}.",
        // [Auto-translated] "The default panel value sets \"{name}\" to {valuesText}, which it can never hold. Allowed: {availableText}."
        defaultPanelValue: "Zadana vrijednost panela postavlja \"{name}\" na {valuesText}, što nikada ne može zadržati. Dopušteno: {availableText}.",
        // [Auto-translated] "The {prop} of \"{name}\" names \"{key}\" - no such row. Available: {availableText}."
        unknownRowKey: "{prop} \"{name}\" naziva \"{key}\" - nema takvog retka. Dostupno: {availableText}.",
        // [Auto-translated] "The {prop} of \"{name}\" names \"{key}\" - no such column. Available: {availableText}."
        unknownColumnKey: "{prop} u \"{name}\" naziva \"{key}\" - nema takvog stupca. Dostupno: {availableText}.",
        // [Auto-translated] "The {prop} of \"{name}\" names \"{key}\" - no such template question. Available: {availableText}."
        unknownQuestionKey: "{prop} \"{name}\" naziva \"{key}\" - nema takvog pitanja o predlošku. Dostupno: {availableText}.",
        // [Auto-translated] "The copyvalue trigger copies \"{fromName}\" into \"{setToName}\", but \"{fromName}\" holds {sourceShapeText} and \"{setToName}\" holds {targetShapeText}."
        copyValueShape: "Copyvalue okidač kopira \"{fromName}\" u \"{setToName}\", ali \"{fromName}\" drži {sourceShapeText}, a \"{setToName}\" drži {targetShapeText}.",
        // [Auto-translated] "The copyvalue trigger copies \"{fromName}\" into \"{setToName}\", but no value of \"{fromName}\" is among the values \"{setToName}\" can hold. Allowed: {availableText}."
        copyValueNoOverlap: "Copyvalue okidač kopira \"{fromName}\" u \"{setToName}\", ali nijedna vrijednost \"{fromName}\" nije među vrijednostima koje \"{setToName}\" može imati. Dopušteno: {availableText}."
      },
      "choices/dead-source": {
        // [Auto-translated] "\"{name}\" copies its choices from \"{source}\", but no question with that name exists."
        missing: "\"{name}\" kopira svoje odluke iz \"{source}\", ali s tim imenom nema dileme.",
        // [Auto-translated] "\"{name}\" copies its choices from itself."
        self: "\"{name}\" kopira svoje izbore od sebe.",
        // [Auto-translated] "\"{name}\" copies its choices from \"{source}\" ({sourceType}), which provides neither choices nor an array of values."
        "not-a-source": "\"{name}\" kopira svoje izbore iz \"{source}\" ({sourceType}), koja ne pruža ni izbore ni niz vrijednosti.",
        // [Auto-translated] "\"{name}\" reads {prop} \"{field}\" from \"{source}\", but {sourceType} \"{source}\" has no such {fieldNoun}."
        "missing-field": "\"{name}\" čita {prop} \"{field}\" iz \"{source}\", ali {sourceType} \"{source}\" nema takav {fieldNoun}."
      },
      "choices/duplicate": {
        // [Auto-translated] "Another item of the {prop} of \"{name}\" already has the value {valueText} - the run time keeps both items."
        duplicateValue: "Još jedan element {prop} \"{name}\" već ima vrijednost {valueText} - vrijeme izvršavanja zadržava oba elementa.",
        // [Auto-translated] "The choices of \"{name}\" contain {valueText} while {toggleProp} is on - it collides with the built-in {specialItemText} item."
        specialItemCollision: "Izbori \"{name}\" sadrže {valueText} dok je {toggleProp} uključen - to se sudara s ugrađenom stavkom {specialItemText}."
      },
      "trigger/unknown-target": {
        // [Auto-translated] "The {trigger} trigger targets page \"{name}\", which does not exist."
        pageNotFound: "Okidač {trigger} cilja stranicu \"{name}\", koja ne postoji.",
        // [Auto-translated] "The {trigger} trigger targets \"{name}\", but {containerType} \"{root}\" has no {segmentNoun} \"{segment}\"."
        segmentNotFound: "Okidač {trigger} cilja \"{name}\", ali {containerType} \"{root}\" nema {segmentNoun} \"{segment}\".",
        // [Auto-translated] "The {trigger} trigger {verb} \"{name}\", but no {kindText} with that name exists."
        rootNotFound: "Okidač {verb} \"{name}\", ali ne postoji {kindText} s tim imenom."
      },
      "trigger/unknown-type": {
        // [Auto-translated] "The trigger type \"{type}\" is not known."
        unknownType: "Tip okidača \"{tip}\" nije poznat.",
        // [Auto-translated] "The trigger has no type."
        noType: "Okidač nema tip."
      },
      "validator/unknown-type": {
        // [Auto-translated] "The validator type \"{type}\" of \"{name}\" is not known."
        unknownType: "Tip validatora \"{type}\" od \"{name}\" nije poznat.",
        // [Auto-translated] "A validator of \"{name}\" has no type."
        noType: "Validator \"{name}\" nema tip."
      },
      "validator/dead": {
        // [Auto-translated] "The {validatorType} validator of \"{name}\" {effectText}: {causeText} ({questionType})."
        wrongValueShape: "{validatorType} validator za \"{name}\" {effectText}: {causeText} ({questionType}).",
        // [Auto-translated] "The {validatorType} validator of \"{name}\" requires at least {min} and at most {max} - no answer satisfies it."
        minAboveMax: "{validatorType} validator za \"{name}\" zahtijeva barem {min} i najviše {max} - nijedan odgovor ga ne zadovoljava.",
        // [Auto-translated] "The answercount validator of \"{name}\" requires at least {minCount} answers, above the {selectable} choices that can be selected together."
        minCountAboveChoices: "Validator broja odgovora za \"{name}\" zahtijeva barem {minCount} odgovora, iznad {selectable} opcija koje se mogu odabrati zajedno.",
        // [Auto-translated] "The regex validator of \"{name}\" has a pattern the engine rejects: {error}."
        invalidRegex: "Regex validator za \"{name}\" ima obrazac koji engine odbacuje: {error}.",
        // [Auto-translated] "The expression validator of \"{name}\" has no expression, so it always passes."
        emptyExpression: "Izraz validator \"{name}\" nema izraz, pa uvijek prolazi."
      },
      "element/count-contradiction": {
        // [Auto-translated] "The {minProp} of \"{name}\" is {min}, above its {maxProp} of {max} - the run time silently adjusts one of them."
        minAboveMax: "{minProp} od \"{name}\" je {min}, iznad {maxProp} od {max} - vrijeme izvršavanja tiho prilagođava jedan od njih.",
        // [Auto-translated] "The {countProp} of \"{name}\" is {count}, {direction} its {boundProp} of {bound} - the run time clamps it."
        countOutOfBounds: "{countProp} od \"{name}\" je {count}, {direction} njegov {boundProp} od {bound} - vrijeme izvršavanja ga ograničava.",
        // [Auto-translated] "The {stepProp} of \"{name}\" is {step}, but the range it steps through ({minProp}..{maxProp}) spans only {range} - the run time clamps it."
        stepAboveRange: "{stepProp} od \"{name}\" je {step}, ali raspon kroz koji prolazi ({minProp}.. {maxProp}) obuhvaća samo {range} - vrijeme izvođenja ga ograničava.",
        // [Auto-translated] "The minSelectedChoices of \"{name}\" is {min}, above the {selectable} choices that can be selected together - the question can never be answered."
        minAboveChoicesCount: "minSelectedChoices za \"{name}\" je {min}, iznad {selectable} izbora koji se mogu odabrati zajedno – pitanje se nikada ne može odgovoriti."
      },
      "element/never-visible": {
        // [Auto-translated] "\"{name}\" can never become visible: its visibleIf reads {reads}, which {deadClause}, so the condition never holds."
        dependsOnDeadValue: "\"{name}\" nikada ne može postati vidljivo: vidljivo je Ako čita {reads}, što {deadClause}, pa uvjet nikada ne vrijedi."
      },
      "mask/mismatch": {
        // [Auto-translated] "The maskType \"{maskType}\" of \"{name}\" is not a known mask - the run time falls back to no mask at all."
        unknownMaskType: "MaskType \"{maskType}\" u \"{name}\" nije poznata maska – vrijeme izvođenja se vraća na potpuni nedostatak maske.",
        // [Auto-translated] "The maskSettings of \"{name}\" set \"{key}\", which is not a property of the \"{maskType}\" mask - the run time drops it silently."
        unknownSettingsKey: "maskPostavke \"{name}\" postavljaju \"{key}\", što nije svojstvo maske \"{maskType}\" - vrijeme izvođenja je tiho odbacuje.",
        // [Auto-translated] "The maskSettings of \"{name}\" are set without a maskType - the run time keeps only \"saveMaskedValue\" and drops the rest."
        settingsWithoutMask: "maskPostavke \"{name}\" su postavljene bez maskType - vrijeme izvršavanja zadržava samo \"saveMaskedValue\" i odbacuje ostatak.",
        // [Auto-translated] "The {maskType} mask of \"{name}\" applies to no input: inputType \"{inputType}\" is masked only for text and tel."
        maskInertForInputType: "Maska {maskType} za \"{name}\" primjenjuje se bez ulaza: inputType \"{inputType}\" je maskiran samo za tekst i tel.",
        // [Auto-translated] "The datetime mask of \"{name}\" sets min/max without a pattern - the bounds apply to the pattern's date parts, so without one they do nothing."
        minMaxWithoutPattern: "Maska datuma \"{name}\" postavlja minimum/maksimum bez obrasca – granice se primjenjuju na dijelove datuma uzorka, pa bez nje ne rade ništa.",
        // [Auto-translated] "The {maskType} mask of \"{name}\" allows at least {min} and at most {max} - no value satisfies it."
        minAboveMax: "Maska {maskType} od \"{name}\" dopušta barem {min}, a najviše {max} - nijedna vrijednost ne zadovoljava tu vrijednost."
      },
      "page/empty": {
        // [Auto-translated] "The dynamic panel \"{name}\" has an empty template - its panels have nothing to render."
        emptyTemplate: "Dinamički panel \"{name}\" ima prazan predložak - njegovi paneli nemaju što renderirati.",
        // [Auto-translated] "The {kindText} \"{name}\" has no elements."
        noElements: "{kindText} \"{name}\" nema elemenata.",
        // [Auto-translated] "The {kindText} \"{name}\" has no elements that can ever render - every element is hidden, guarded by a condition that never holds, or empty."
        noRenderableElements: "{kindText} \"{name}\" nema elemente koji se mogu prikazati – svaki element je skriven, zaštićen uvjetom koji nikada ne vrijedi ili prazan.",
        // [Auto-translated] "The detail elements of \"{name}\" are never shown: its detailPanelMode is \"none\", which is the default."
        detailElementsHidden: "Detalji u \"{name}\" nikada nisu prikazani: njegov detailPanelMode je \"none\", što je zadani dio."
      }
    },
    // Clauses appended to a base message, in this order
    suffixes: {
      // [Auto-translated] "Position: {0}."
      atPosition: "Pozicija: {0}.", // {0} character offset
      // [Auto-translated] "It was built from the legacy name, operator and value properties of the trigger."
      fromLegacyTrigger: "Izgrađen je na temelju naslijeđenog imena, operatora i svojstava vrijednosti okidača.",
      // [Auto-translated] "Inside: {0}."
      inScope: "Unutra: {0}.", // {0} name of the namespace
      // [Auto-translated] "Did you mean \"{0}\"?"
      didYouMean: "Jesi li mislio \"{0}\"?",
      // [Auto-translated] "If it is a custom component, pass its definition to the linter to enable full analysis."
      customComponentHint: "Ako je riječ o prilagođenoj komponenti, proslijedite njezinu definiciju linteru kako biste omogućili potpunu analizu.",
      // [Auto-translated] "Register the function before linting, or list it in the linter options."
      registerFunctionHint: "Registrirajte funkciju prije lintinga ili je navedite u opcijama lintera.",
      // [Auto-translated] "A misspelled type is silently dropped at run time, and a custom trigger is not covered by the target and cycle checks."
      triggerTypeDroppedHint: "Pogrešno napisana vrsta tiho se odbacuje tijekom izvođenja, a prilagođeni okidač nije pokriven provjerama cilja i ciklusa.",
      // [Auto-translated] "If it is a variable set at run time, list it in the linter options."
      knownVariablesHint: "Ako je varijabla postavljena u vrijeme izvođenja, navedite je u linter opcijama.",
      // [Auto-translated] "The loop may be unreachable if the trigger conditions never hold together - verify the expressions."
      loopMayBeUnreachable: "Petlja može biti nedostižna ako se okidački uvjeti nikada ne podrže - provjerite izraze.",
      // [Auto-translated] "A defaultValueExpression applies only until its question is answered."
      defaultValueExpressionNote: "DefaultValueExpression vrijedi samo dok se ne odgovori na njegovo pitanje.",
      // [Auto-translated] "In expression: {0}"
      inExpression: "U izrazu: {0}", // {0} the expression the defect was found in
      // [Auto-translated] "Referenced in bindings."
      inBindings: "Spomenuto u vezama.",
      // [Auto-translated] "Referenced in the choicesByUrl {0}."
      inChoicesByUrl: "Referencirano u choicesByUrl {0}.", // {0} the url or the path property
      // [Auto-translated] "Referenced in the \"{0}\" text."
      inText: "Spominje se u tekstu \"{0}\".", // {0} the localizable property the text belongs to
      // [Auto-translated] "{0}() reads that name from every entry of {1} \"{2}\"."
      functionArgInContainer: "{0} () to ime čita iz svakog unosa {1} \"{2}\".",
      // [Auto-translated] "The {0}() argument names no question, panel or page."
      functionArgStandalone: "Argument {0}() ne navodi pitanje, panel ni stranicu.",
      // [Auto-translated] "The deserializer drops a key it does not know."
      deserializerDropsKey: "Deserializator ispušta ključ koji ne poznaje.",
      // [Auto-translated] "The deserializer drops a validator it cannot resolve, so nothing validates."
      validatorDroppedHint: "Deserializator ispušta validator koji ne može riješiti, pa se ništa ne validira.",
      // [Auto-translated] "The inputType is \"{0}\"."
      validatorInputType: "Ulazni tip je \"{0}\".",
      // [Auto-translated] "It is the data key of \"{0}\"."
      dataKeyOwner: "To je podatkovni ključ za \"{0}\"." // {0} the element that answers under it
    },
    // The facts a contradiction rests on. {ref} is a reference as an expression writes it,
    facts: {
      // [Auto-translated] ", "
      separator: ",",
      // [Auto-translated] " and "
      and: "i",
      // [Auto-translated] "{ref} is always {value}"
      constant: "{ref} je uvijek {value}",
      // [Auto-translated] "{ref} is {bounds}"
      range: "{ref} je {bounds}",
      // [Auto-translated] "at least {0}"
      atLeast: "barem {0}",
      // [Auto-translated] "at most {0}"
      atMost: "najviše {0}",
      conflict: {
        // [Auto-translated] "{ref} cannot be both {values}"
        equalValues: "{ref} ne može biti i {vrijednosti}",
        // [Auto-translated] "{ref} cannot be {value} and not be it"
        equalAndNotEqual: "{ref} ne može biti {value} a ne biti to",
        // [Auto-translated] "{ref} cannot be empty and be {value}"
        emptyAndValue: "{ref} ne može biti prazan i biti {value}",
        // [Auto-translated] "{ref} cannot be empty and not empty"
        emptyAndNotEmpty: "{ref} ne može biti prazno i ne prazno",
        // [Auto-translated] "{ref} cannot be above {min} and below {max}"
        impossibleBounds: "{ref} ne može biti iznad {min} i ispod {max}",
        // [Auto-translated] "{ref} is asked to be one of no value at all"
        emptySet: "{ref} se traži da bude osoba bez ikakve vrijednosti"
      }
    },
    // Scope hints of reference/unknown. {0} is the expression variable the hint is about.
    hints: {
      // [Auto-translated] "\"{0}.\" references are only available inside a matrix cell or a matrix detail panel."
      rowScopePrefix: "\"{0}.\" reference dostupne su samo unutar matrične ćelije ili matričnog detaljskog panela.",
      // [Auto-translated] "\"{0}\" is only available inside a matrix cell or a matrix detail panel."
      rowScopeStandalone: "\"{0}\" je dostupan samo unutar matrične ćelije ili matričnog detaljskog panela.",
      // [Auto-translated] "\"{0}.\" references are only available inside a dynamic panel or a panel container."
      panelScopePrefix: "\"{0}.\" reference dostupne su samo unutar dinamičkog panela ili panel kontejnera.",
      // [Auto-translated] "\"{0}.\" references are only available inside a dynamic panel."
      panelSiblingPrefix: "\"{0}.\" reference dostupne su samo unutar dinamičkog panela.",
      // [Auto-translated] "\"{0}\" is only available inside a dynamic panel."
      panelStandalone: "\"{0}\" je dostupan samo unutar dinamičkog panela.",
      // [Auto-translated] "\"{0}\" is only available inside choice, row and column conditions."
      itemScope: "\"{0}\" je dostupan samo unutar uvjeta izbora, retka i stupca.",
      // [Auto-translated] "\"{0}.\" references are only available inside a composite question."
      compositeScopePrefix: "\"{0}.\" reference dostupne su samo unutar složenog pitanja.",
      // [Auto-translated] "\"{0}\" is not available inside an inArray filter, which runs against the item and then the survey."
      inArrayFilterScope: "\"{0}\" nije dostupan unutar inArray filtra, koji se pokreće protiv predmeta, a zatim i ankete.",
      // [Auto-translated] "\"{0}\" is a column of this matrix - reference it with the row prefix."
      matrixColumn: "\"{0}\" je stupac ove matrice – referencirajte je prefiksom retka.",
      // [Auto-translated] "\"{0}\" is a question of this dynamic panel - reference it with the panel prefix."
      panelQuestion: "\"{0}\" je pitanje ovog dinamičkog panela – referencirajte ga prefiksom panel."
    },
    // Prose the linter reports as a "suggestion" instead of an identifier
    suggestions: {
      // [Auto-translated] "Set inputType: \"number\" on \"{0}\" if it collects numbers."
      setNumberInputType: "Postavi inputType: \"number\" na \"{0}\" ako skuplja brojeve.",
      // [Auto-translated] "Use \"contains\" or \"anyof\" for multi-select values."
      useContainsOrAnyof: "Koristite \"contains\" ili \"anyof\" za višestruke odabire vrijednosti."
    },
    // Terms the linter splices into a message as a raw code identifier
    terms: {
      containerKind: {
        // [Auto-translated] "page"
        page: "stranica",
        // [Auto-translated] "panel"
        panel: "panel"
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
        calculatedValue: "izračunata vrijednost",
        // [Auto-translated] "element"
        default: "element"
      },
      // the owner of a property, when the JSON gives it no name of its own
      owner: {
        // [Auto-translated] "the survey"
        survey: "Popis",
        // [Auto-translated] "the {0}"
        className: "{0}"
      },
      specialItem: {
        // [Auto-translated] "Other"
        other: "Ostalo",
        // [Auto-translated] "None"
        none: "Nema",
        // [Auto-translated] "Refuse to answer"
        refuse: "Odbij odgovoriti",
        // [Auto-translated] "Don't know"
        dontknow: "Ne znam"
      },
      deadValidatorEffect: {
        // [Auto-translated] "never fires"
        neverFires: "Nikad ne puca",
        // [Auto-translated] "rejects every answer"
        rejectsEveryAnswer: "odbija svaki odgovor",
        // [Auto-translated] "cannot validate"
        default: "ne može validirati"
      },
      // what the answer's shape does to the validator
      deadValidatorCause: {
        // [Auto-translated] "the question holds no answer to validate"
        noAnswer: "Pitanje ne sadrži odgovor koji bi potvrdio",
        // [Auto-translated] "a length is read off a text value, and this answer has none"
        textLength: "Duljina se očitava s tekstualne vrijednosti, a ovaj odgovor nema nijednu",
        // [Auto-translated] "the answer is not a number and never can be"
        notANumber: "Odgovor nije broj i nikada ne može biti",
        // [Auto-translated] "a number never matches an e-mail address"
        numberVsEmail: "Broj nikada ne odgovara e-mail adresi",
        // [Auto-translated] "the answer is not a list of values"
        notAList: "Odgovor nije popis vrijednosti",
        // [Auto-translated] "the answer is not a value it can check"
        default: "Odgovor nije vrijednost koju može provjeriti"
      },
      valueShape: {
        // [Auto-translated] "an array"
        array: "niz",
        // [Auto-translated] "an object"
        object: "objekt"
      },
      dropdownRowSharer: {
        // [Auto-translated] "a row of matrix"
        matrix: "Redak matrice",
        // [Auto-translated] "an item of multipletext"
        multipletext: "stavka višestrukog teksta",
        // [Auto-translated] "a row or item of a question"
        default: "Redak ili stavka pitanja"
      },
      sharedValueShape: {
        // [Auto-translated] "an array of objects"
        records: "niz objekata",
        // [Auto-translated] "an object"
        object: "objekt",
        // [Auto-translated] "a plain value"
        plain: "Čista vrijednost",
        // [Auto-translated] "a value"
        default: "vrijednost"
      },
      // the shapes the two ends of a copyvalue trigger hold
      copyShape: {
        // [Auto-translated] "an array of selected values"
        array: "niz odabranih vrijednosti",
        // [Auto-translated] "a single value"
        scalar: "Jedna vrijednost",
        // [Auto-translated] "a value"
        default: "vrijednost"
      },
      // whether a row/panel count falls below its minimum or above its maximum
      countDirection: {
        // [Auto-translated] "below"
        below: "dolje",
        // [Auto-translated] "above"
        above: "gore"
      },
      // the verb of element/never-visible, by the number of questions the condition reads
      deadValueClause: {
        // [Auto-translated] "is never visible and never receives a value"
        one: "nikada nije vidljiv i nikada ne prima vrijednost",
        // [Auto-translated] "are never visible and never receive a value"
        many: "nikada nisu vidljivi i nikada ne primaju vrijednost"
      },
      targetKind: {
        // [Auto-translated] "question"
        question: "Pitanje",
        // [Auto-translated] "question or variable"
        questionvalue: "Pitanje ili varijabla",
        // [Auto-translated] "page"
        page: "stranica"
      },
      triggerVerb: {
        // [Auto-translated] "reads"
        fromName: "čita",
        // [Auto-translated] "navigates to"
        gotoName: "navigira prema",
        // [Auto-translated] "sets"
        default: "Setovi"
      },
      // no "operator" table on purpose: an operator stays the identifier the JSON spells,
      sourceField: {
        // [Auto-translated] "template question"
        paneldynamic: "Pitanje o predlošku",
        // [Auto-translated] "column"
        default: "stupac"
      },
      // the noun for the container level an unknown trigger-target segment belongs to
      segmentNoun: {
        // [Auto-translated] "template question"
        paneldynamic: "Pitanje o predlošku",
        // [Auto-translated] "column"
        matrixdynamic: "stupac",
        // [Auto-translated] "item"
        multipletext: "Predmet",
        // [Auto-translated] "row"
        matrix: "Veslajte",
        // [Auto-translated] "row"
        matrixdropdownRow: "Veslajte",
        // [Auto-translated] "column"
        matrixdropdownColumn: "stupac",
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
        text: "Stavka 1"
      },
      {
        value: "item2",
        // "Item 2"
        text: "Stavka 2"
      },
      {
        value: "item3",
        // "Item 3"
        text: "Stavka 3"
      }
    ],
    columns: [
      {
        value: "column1",
        // "Column 1"
        text: "Stupca 1"
      },
      {
        value: "column2",
        // "Column 2"
        text: "Stupca 2"
      },
      {
        value: "column3",
        // "Column 3"
        text: "Stupca 3"
      }
    ],
    rows: [
      {
        value: "row1",
        // "Row 1"
        text: "Redak 1"
      },
      {
        value: "row2",
        // "Row 2"
        text: "Redak 2"
      }
    ],
    matrixColumns: [
      {
        name: "column1",
        // "Column 1"
        title: "Stupca 1"
      },
      {
        name: "column2",
        // "Column 2"
        title: "Stupca 2"
      },
      {
        name: "column3",
        // "Column 3"
        title: "Stupca 3"
      }
    ]
  },
  expressionFunctions: {
    age: {
      // [Auto-translated] "Calculates the number of full years since a birth date."
      description: "Izračunava broj punih godina od datuma rođenja.",
      params: {
        // [Auto-translated] "The date of birth, usually read from a question such as {birthdate}."
        birthdate: "Datum rođenja, obično se čita iz pitanja poput {datum rođenja}."
      }
    },
    avg: {
      // [Auto-translated] "Calculates the average of numbers provided individually or in arrays."
      description: "Izračunava prosjek brojeva pojedinačno ili u nizovima.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to average."
        values: "Pojedinačni brojevi ili nizovi brojeva za prosjek."
      }
    },
    avgInArray: {
      // [Auto-translated] "Calculates the average of the numbers from a specified data field in a collection of items."
      description: "Izračunava prosjek brojeva iz određenog podatkovnog polja u zbirci stavki.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "Skup stavki za čitanje, poput odgovora Multi-Select Matrix, Dynamic Matrix ili Dynamic Panel označen kao '{orders}'.",
        // [Auto-translated] "The quoted name of the data field to average, such as a matrix column or panel question named `'quantity'`."
        valueField: "Navodnik naziva polja podataka za prosjek, poput matriksnog stupca ili pitanja u panelu nazvanog ''količina''.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`."
        filter: "Izraz koji odabire stavke prema njihovim vrijednostima polja, poput '{price} > 0'."
      }
    },
    count: {
      // [Auto-translated] "Counts individual values and array items together, including items in nested arrays. Skips `null` and `undefined`."
      description: "Broji pojedinačne vrijednosti i stavke niza zajedno, uključujući stavke u ugniježđenim nizovima. Preskače 'null' i 'undefined'.",
      params: {
        // [Auto-translated] "Individual values or arrays of values to count."
        values: "Pojedinačne vrijednosti ili nizovi vrijednosti za brojanje."
      }
    },
    countInArray: {
      // [Auto-translated] "Counts how many items have a nonempty value in the specified data field."
      description: "Broji koliko stavki ima nepraznu vrijednost u navedenom podatkovnom polju.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "Skup stavki za čitanje, poput odgovora Multi-Select Matrix, Dynamic Matrix ili Dynamic Panel označen kao '{orders}'.",
        // [Auto-translated] "The quoted name of the data field to check for a value, such as a matrix column or panel question named `'quantity'`."
        valueField: "Navodnik naziva polja podataka koje se provjerava za vrijednost, poput matrice, stupca ili pitanja u panelu nazvanog ''količina''.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`."
        filter: "Izraz koji odabire stavke prema njihovim vrijednostima polja, poput '{price} > 0'."
      }
    },
    currentDate: {
      // [Auto-translated] "Returns the current date and time."
      description: "Vraća trenutačni datum i vrijeme."
    },
    currentYear: {
      // [Auto-translated] "Obsolete. Use the year() function instead."
      description: "Zastarjelo. Umjesto toga koristite funkciju year()."
    },
    dateAdd: {
      // [Auto-translated] "Shifts a date by a given number of time units."
      description: "Pomakne datum za određeni broj vremenskih jedinica.",
      params: {
        // [Auto-translated] "The date to shift."
        date: "Datum za promjenu.",
        // [Auto-translated] "Number of units to add. Use a negative number to subtract."
        numberToAdd: "Broj jedinica za zbrajanje. Koristite negativan broj za oduzimanje.",
        // [Auto-translated] "Unit to add or subtract. Use 'days' (default), 'hours', 'minutes', 'seconds', 'months', or 'years'."
        interval: "Jedinica za zbrajanje ili oduzimanje. Koristite 'dane' (zadano), 'sate', 'minute', 'sekunde', 'mjesece' ili 'godine'."
      }
    },
    dateDiff: {
      // [Auto-translated] "Measures the difference between two dates in the requested unit."
      description: "Mjeri razliku između dva datuma u traženoj jedinici.",
      params: {
        // [Auto-translated] "The start date for the comparison."
        fromDate: "Datum početka usporedbe.",
        // [Auto-translated] "The end date for the comparison."
        toDate: "Datum završetka usporedbe.",
        // [Auto-translated] "Unit of the result. Use 'days' (default), 'hours', 'minutes', 'seconds', 'months', or 'years'."
        interval: "Jedinica rezultata. Koristite 'dani' (zadano), 'sati', 'minute', 'sekunde', 'mjeseci' ili 'godine'."
      }
    },
    day: {
      // [Auto-translated] "Extracts the day of the month from a date as a number from 1 to 31."
      description: "Izvlači dan u mjesecu iz datuma kao broj od 1 do 31.",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "Vrijednost datuma, poput {startDate}. Koristi današnji datum ako je izostavljen ili prazan."
      }
    },
    diffDays: {
      // [Auto-translated] "Obsolete. Use the diffDays() function instead."
      description: "Zastarjelo. Umjesto toga koristite funkciju diffDays()."
    },
    displayValue: {
      // [Auto-translated] "Looks up the display text for a question's answer."
      description: "Traži prikazni tekst za odgovor na pitanje.",
      params: {
        // [Auto-translated] "The quoted name of the question, such as 'q1'."
        questionName: "Citirani naziv pitanja, poput 'q1'.",
        // [Auto-translated] "The answer to look up, such as a choice's stored value. Uses the current answer if omitted or empty."
        value: "Odgovor koji treba potražiti, poput pohranjene vrijednosti izbora. Koristi trenutni odgovor ako je izostavljen ili prazan."
      }
    },
    getComment: {
      // [Auto-translated] "Returns the comment a respondent entered for a question: the one of a given choice, or of the 'Other' item and the question comment."
      description: "Vraća komentar koji je ispitanik unio za pitanje: komentar određenog izbora ili komentar 'Ostalo' i komentar pitanja.",
      params: {
        // [Auto-translated] "Quoted: 'q1'"
        questionName: "Citirano: 'q1'"
      }
    },
    getDate: {
      // [Auto-translated] "Converts a value to a JavaScript Date."
      description: "Pretvara vrijednost u JavaScript datum.",
      params: {
        // [Auto-translated] "A date question's answer or a date string, such as '2026-01-15'."
        value: "Odgovor na pitanje o datumu ili niz datuma, poput '2026-01-15'."
      }
    },
    getYear: {
      // [Auto-translated] "Obsolete. Use the year() function instead."
      description: "Zastarjelo. Umjesto toga koristite funkciju year()."
    },
    hasValue: {
      // [Auto-translated] "Returns true when the survey data holds the key, even when its value is empty (\"\", null, {} or []), and false when the key is missing."
      description: "Vraća true kada podaci ankete sadrže ključ, čak i kada je vrijednost prazna (\"\", null, {} ili []), a false kada ključ nedostaje.",
      params: {
        // [Auto-translated] "A value name or a path, quoted: 'q1', 'panel.q1', 'matrix.row1.col1'"
        name: "Naziv vrijednosti ili putanja, navodno: 'q1', 'panel.q1', 'matrix.row1.col1'"
      }
    },
    iif: {
      // [Auto-translated] "Chooses between two values based on a condition."
      description: "Odabire između dvije vrijednosti na temelju uvjeta.",
      params: {
        // [Auto-translated] "An expression that determines which value to return."
        condition: "Izraz koji određuje koju vrijednost vratiti.",
        // [Auto-translated] "The result when the condition is truthy."
        valueIfTrue: "Rezultat je kada je uvjet istinit.",
        // [Auto-translated] "The result when the condition is falsy."
        valueIfFalse: "Rezultat je kada je uvjet lažan."
      }
    },
    isContainerReady: {
      // [Auto-translated] "Returns true if every question in the specified page or panel passes validation."
      description: "Vraća true ako svako pitanje na određenoj stranici ili panelu prođe provjeru valjanosti.",
      params: {
        // [Auto-translated] "The quoted name of the page or panel to validate, such as 'page1'."
        nameOfPanelOrPage: "Navodnik naziva stranice ili panela koji treba validirati, poput 'page1'."
      }
    },
    isDisplayMode: {
      // [Auto-translated] "Returns true when the survey is in read-only display mode or preview mode."
      description: "Vraća true kada je anketa u načinu prikaza samo za čitanje ili načinu pregleda."
    },
    max: {
      // [Auto-translated] "Finds the largest number among individual arguments and array items."
      description: "Pronalazi najveći broj među pojedinačnim argumentima i elementima niza.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to compare."
        values: "Pojedinačni brojevi ili nizovi brojeva za usporedbu."
      }
    },
    maxInArray: {
      // [Auto-translated] "Finds the largest number in a data field. Returns that number or a value from another field in the same item."
      description: "Pronalazi najveći broj u polju podataka. Vraća taj broj ili vrijednost iz drugog polja u istoj stavci.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "Skup stavki za čitanje, poput odgovora Multi-Select Matrix, Dynamic Matrix ili Dynamic Panel označen kao '{orders}'.",
        // [Auto-translated] "The quoted name of the data field to compare, such as a matrix column or panel question named `'price'`."
        valueField: "Citirani naziv polja podataka za usporedbu, poput matrice, stupca ili pitanja u panelu nazvanog ''cijena''.",
        // [Auto-translated] "A quoted data field name or a filter expression. If you pass a field name, the result comes from the item with the largest number."
        returnFieldOrFilter: "Naziv polja podataka u navodnicima ili izraz filtra. Ako proslijedite naziv polja, rezultat dolazi od stavke s najvećim brojem.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`. Use this parameter when `returnFieldOrFilter` specifies a data field."
        filter: "Izraz koji odabire stavke prema njihovim vrijednostima polja, poput '{price} > 0'. Koristite ovaj parametar kada 'returnFieldOrFilter' specificira podatkovno polje."
      }
    },
    min: {
      // [Auto-translated] "Finds the smallest number among individual arguments and array items."
      description: "Pronalazi najmanji broj među pojedinačnim argumentima i elementima niza.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to compare."
        values: "Pojedinačni brojevi ili nizovi brojeva za usporedbu."
      }
    },
    minInArray: {
      // [Auto-translated] "Finds the smallest number in a data field. Returns that number or a value from another field in the same item."
      description: "Pronalazi najmanji broj u polju podataka. Vraća taj broj ili vrijednost iz drugog polja u istoj stavci.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "Skup stavki za čitanje, poput odgovora Multi-Select Matrix, Dynamic Matrix ili Dynamic Panel označen kao '{orders}'.",
        // [Auto-translated] "The quoted name of the data field to compare, such as a matrix column or panel question named `'price'`."
        valueField: "Citirani naziv polja podataka za usporedbu, poput matrice, stupca ili pitanja u panelu nazvanog ''cijena''.",
        // [Auto-translated] "A quoted data field name or a filter expression. If you pass a field name, the result comes from the item with the smallest number."
        returnFieldOrFilter: "Naziv polja podataka u navodnicima ili izraz filtra. Ako proslijedite naziv polja, rezultat dolazi od stavke s najmanjim brojem.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`. Use this parameter when `returnFieldOrFilter` specifies a data field."
        filter: "Izraz koji odabire stavke prema njihovim vrijednostima polja, poput '{price} > 0'. Koristite ovaj parametar kada 'returnFieldOrFilter' specificira podatkovno polje."
      }
    },
    month: {
      // [Auto-translated] "Extracts the month from a date as a number from 1 (January) to 12 (December)."
      description: "Izvlači mjesec iz datuma kao broj od 1 (siječanj) do 12 (prosinac).",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "Vrijednost datuma, poput {startDate}. Koristi današnji datum ako je izostavljen ili prazan."
      }
    },
    propertyValue: {
      // [Auto-translated] "Obsolete. Use a property reference such as `{$q1.visible}` instead."
      description: "Zastarjelo. Umjesto toga koristite referencu svojstva poput '{$q 1.visible}'.",
      params: {
        // [Auto-translated] "The quoted name of the question, such as 'q1'."
        questionName: "Citirani naziv pitanja, poput 'q1'.",
        // [Auto-translated] "The quoted name of the property to read, such as 'visible'."
        propertyName: "Navodnik svojstva koje treba pročitati, poput 'visible'."
      }
    },
    round: {
      // [Auto-translated] "Rounds a number to the nearest value at the specified precision."
      description: "Zaokružuje broj na najbližu vrijednost s određenom preciznošću.",
      params: {
        // [Auto-translated] "The number to round."
        num: "Broj koji se zaokružuje.",
        // [Auto-translated] "Number of decimal places. Defaults to 0 for rounding to a whole number."
        precision: "Broj decimalnih mjesta. Zadano je 0 za zaokruživanje na cijeli broj."
      }
    },
    substring: {
      // [Auto-translated] "Extracts a portion of text using zero-based character positions."
      description: "Izvlači dio teksta koristeći položaje znakova na nuli.",
      params: {
        // [Auto-translated] "The text to extract from. Numbers are converted to strings before characters are extracted."
        text: "Tekst iz kojeg se izdvaja. Brojevi se pretvaraju u nizove prije nego što se znakovi izdvoje.",
        // [Auto-translated] "Zero-based position of the first character to include."
        start: "Pozicija prvog znaka koja se uključuje s nulom.",
        // [Auto-translated] "Zero-based position of the first character to leave out. Defaults to the end of the text."
        end: "Položaj prvog znaka koji se izostavlja na nuli. Zadano na kraj teksta."
      }
    },
    sum: {
      // [Auto-translated] "Adds numbers from individual arguments and arrays, including nested arrays."
      description: "Zbraja brojeve iz pojedinačnih argumenata i nizova, uključujući ugniježđene nizove.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to add."
        values: "Pojedinačni brojevi ili nizovi brojeva za zbrajanje."
      }
    },
    sumInArray: {
      // [Auto-translated] "Adds the numbers from a specified data field in a collection of items."
      description: "Zbraja brojeve iz određenog polja podataka u kolekciji stavki.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "Skup stavki za čitanje, poput odgovora Multi-Select Matrix, Dynamic Matrix ili Dynamic Panel označen kao '{orders}'.",
        // [Auto-translated] "The quoted name of the data field to sum, such as a matrix column or panel question named `'total'`."
        dataFieldName: "Navodni naziv podatkovnog polja koje treba zbrojiti, poput matričnog stupca ili pitanja u panelu nazvanog ''total''.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`."
        filter: "Izraz koji odabire stavke prema njihovim vrijednostima polja, poput '{price} > 0'."
      }
    },
    today: {
      // [Auto-translated] "Returns today's date with the time set to `00:00:00.000`. You can add or subtract days."
      description: "Vraća današnji datum s vremenom postavljenim na '00:00:00.000'. Možete dodavati ili oduzimati dane.",
      params: {
        // [Auto-translated] "Days to shift from today. Defaults to 0. Use -1 for yesterday."
        daysToAdd: "Dani za pomak s današnjeg dana. Zadano je 0. Koristite -1 za jučer."
      }
    },
    trunc: {
      // [Auto-translated] "Discards digits beyond the specified number of decimal places."
      description: "Odbacuje znamenke izvan zadanog broja decimalnih mjesta.",
      params: {
        // [Auto-translated] "The number to truncate."
        num: "Broj koji treba skratiti.",
        // [Auto-translated] "Number of decimal places to keep. Defaults to 0 to keep only the integer part."
        precision: "Broj decimalnih mjesta za zadržavanje. Zadano je 0 za zadržavanje samo cjelobrojnog dijela."
      }
    },
    weekday: {
      // [Auto-translated] "Extracts the day of the week from a date as a number from 0 (Sunday) to 6 (Saturday)."
      description: "Izvlači dan u tjednu iz datuma kao broj od 0 (nedjelja) do 6 (subota).",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "Vrijednost datuma, poput {startDate}. Koristi današnji datum ako je izostavljen ili prazan."
      }
    },
    year: {
      // [Auto-translated] "Extracts the calendar year from a date."
      description: "Izvlači kalendarsku godinu iz datuma.",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "Vrijednost datuma, poput {startDate}. Koristi današnji datum ako je izostavljen ili prazan."
      }
    }
  }
};
setupLocale({ localeCode: "hr", strings: hrStrings });