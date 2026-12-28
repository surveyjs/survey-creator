import { setupLocale } from "survey-creator-core";

export var polishStrings = {
  // survey templates
  survey: {
    // [Auto-translated] "Duplicate"
    duplicate: "Duplikat"
  },
  // Creator tabs
  tabs: {
    // "Preview"
    preview: "Testuj ankietę",
    // "Themes"
    theme: "Tematy",
    // "Translations"
    translation: "Tłumaczenie",
    // "Designer"
    designer: "Projektant ankiety",
    // [Auto-translated] "JSON Editor"
    json: "Redaktor JSON",
    // [Auto-translated] "Logic"
    logic: "Logika"
  },
  // Question types
  qt: {
    // [Auto-translated] "Default"
    default: "Domyślny",
    // "Checkboxes"
    checkbox: "Wielokrotny wybór",
    // "Long Text"
    comment: "Komentarz",
    // [Auto-translated] "Rich Text"
    richtext: "Tekst sformatowany",
    // [Auto-translated] "Image Picker"
    imagepicker: "Selektor obrazów",
    // [Auto-translated] "Ranking"
    ranking: "Ranking",
    // [Auto-translated] "Image"
    image: "Obraz",
    // "Dropdown"
    dropdown: "Lista wyboru",
    // [Auto-translated] "Multi-Select Dropdown"
    tagbox: "Lista rozwijana Multi-Select",
    // "File Upload"
    file: "Plik",
    // "HTML"
    html: "Html",
    // "Single-Select Matrix"
    matrix: "Macierz (jednokrotny wybór)",
    // "Multi-Select Matrix"
    matrixdropdown: "Matrix (wielokrotny wybór)",
    // "Dynamic Matrix"
    matrixdynamic: "Matrix (dynamiczne wiersze)",
    // "Multiple Textboxes"
    multipletext: "Wiele linii tekstu",
    // [Auto-translated] "Panel"
    panel: "Panel",
    // "Dynamic Panel"
    paneldynamic: "Panel (dynamiczne panele)",
    // "Radio Button Group"
    radiogroup: "Jednokrotny wybór",
    // "Rating Scale"
    rating: "Ocena",
    // [Auto-translated] "Slider"
    slider: "Suwak",
    // "Single-Line Input"
    text: "Pojedyncza odpowiedź",
    // "Yes/No (Boolean)"
    boolean: "Prawda/Fałsz",
    // "Expression (read-only)"
    expression: "Wyrażenie",
    // [Auto-translated] "Signature"
    signaturepad: "Podpis",
    // [Auto-translated] "Filter"
    filter: "Filtr",
    // [Auto-translated] "Button Group"
    buttongroup: "Grupa przycisków"
  },
  toolboxCategories: {
    // "General"
    general: "Ogólne",
    // "Choice Questions"
    choice: "Pytania wyboru",
    // "Text Input Questions"
    text: "Pytania dotyczące wprowadzania tekstu",
    // "Containers"
    containers: "Pojemniki",
    // "Matrix Questions"
    matrix: "Pytania macierzowe",
    // "Misc"
    misc: "Różne"
  },
  // Strings in SurveyJS Creator
  ed: {
    // [Auto-translated] "Default ({0})"
    defaultLocale: "Domyślne ({0})",
    // [Auto-translated] "Settings"
    settings: "Ustawienia",
    // [Auto-translated] "Open settings"
    settingsTooltip: "Otwórz ustawienia",
    // [Auto-translated] "Survey Settings"
    surveySettings: "Ustawienia ankiety",
    // [Auto-translated] "Survey settings"
    surveySettingsTooltip: "Ustawienia ankiety",
    // [Auto-translated] "Theme Settings"
    themeSettings: "Ustawienia motywu",
    // [Auto-translated] "Theme settings"
    themeSettingsTooltip: "Ustawienia motywu",
    // [Auto-translated] "Creator Settings"
    creatorSettingTitle: "Ustawienia twórcy",
    // [Auto-translated] "Show Panel"
    showPanel: "Pokaż panel",
    // [Auto-translated] "Hide Panel"
    hidePanel: "Panel Ukryj",
    // [Auto-translated] "Select previous"
    prevSelected: "Wybierz poprzedni",
    // [Auto-translated] "Select next"
    nextSelected: "Wybierz następny",
    // [Auto-translated] "Focus previous"
    prevFocus: "Fokus poprzedni",
    // [Auto-translated] "Focus next"
    nextFocus: "Ostrość następna",
    // [Auto-translated] "Survey"
    surveyTypeName: "Sondaż",
    // [Auto-translated] "Page"
    pageTypeName: "Strona",
    // "page"
    newPageName: "sekcja",
    // "question"
    newQuestionName: "pytanie",
    // [Auto-translated] "panel"
    newPanelName: "panel",
    // "Preview Survey Again"
    testSurveyAgain: "Testuj ponownie",
    // [Auto-translated] "You had to navigate to"
    navigateToMsg: "Trzeba było nawigować do",
    // "Save Survey"
    saveSurvey: "Zapisz ankietę",
    // [Auto-translated] "Save Survey"
    saveSurveyTooltip: "Zapisz ankietę",
    // [Auto-translated] "Save Theme"
    saveTheme: "Zapisz motyw",
    // [Auto-translated] "Save Theme"
    saveThemeTooltip: "Zapisz motyw",
    // [Auto-translated] "Hide errors"
    jsonHideErrors: "Ukryj błędy",
    // [Auto-translated] "Show errors"
    jsonShowErrors: "Pokaż błędy",
    // [Auto-translated] "Fix error"
    jsonFixError: "Napraw błąd",
    // [Auto-translated] "The survey JSON must be an object."
    jsonRootNotObject: "JSON ankietowy musi być obiektem.",
    // "Undo"
    undo: "Cofnij",
    // "Redo"
    redo: "Ponów",
    // [Auto-translated] "Expand"
    expandTooltip: "Rozszerzać",
    // [Auto-translated] "Collapse"
    collapseTooltip: "Zapaść",
    // "Expand All"
    expandAllTooltip: "Rozwiń wszystko",
    // "Collapse All"
    collapseAllTooltip: "Zwiń wszystko",
    // [Auto-translated] "Zoom In"
    zoomInTooltip: "Powiększenie",
    // [Auto-translated] "Zoom to 100%"
    zoom100Tooltip: "Powiększenie do 100%",
    // [Auto-translated] "Zoom Out"
    zoomOutTooltip: "Pomniejszanie",
    // [Auto-translated] "Lock expand/collapse state for questions"
    lockQuestionsTooltip: "Zablokuj stan rozwijania/zwijania dla pytań",
    // [Auto-translated] "Show more"
    showMoreChoices: "Pokaż więcej",
    // [Auto-translated] "Show less"
    showLessChoices: "Pokaż mniej",
    // [Auto-translated] "Unknown function: \"{0}\"."
    expressionUnknownFunction: "Nieznana funkcja: \"{0}\".",
    // [Auto-translated] "Unknown functions: \"{0}\"."
    expressionUnknownFunctions: "Nieznane funkcje: \"{0}\".",
    // [Auto-translated] "Unknown variable: \"{0}\"."
    expressionUnknownVariable: "Nieznana zmienna: \"{0}\".",
    // [Auto-translated] "Unknown variables: \"{0}\"."
    expressionUnknownVariables: "Nieznane zmienne: \"{0}\".",
    // [Auto-translated] "Syntax error."
    expressionSyntaxError: "Błąd składniowy.",
    // [Auto-translated] "Semantic error."
    expressionSemanticsError: "Błąd semantyczny.",
    // [Auto-translated] "Did you mean {0}?"
    expressionDidYouMean: "Mówiłeś o {0}?",
    // [Auto-translated] "Insert question or variable"
    expressionInsertVariable: "Wstaw pytanie lub zmienną",
    // [Auto-translated] "Insert function"
    expressionInsertFunction: "Funkcja wstaw",
    // [Auto-translated] "Type to search..."
    expressionPickerSearchPlaceholder: "Wpisz, aby wyszukać...",
    // [Auto-translated] "Suggestions"
    expressionSuggestions: "Sugestie",
    // [Auto-translated] "Returns: {0}"
    expressionFunctionReturns: "Zwroty: {0}", // {0} the function's return type
    // [Auto-translated] "Show details"
    expressionShowDetails: "Pokaż szczegóły",
    // [Auto-translated] "Hide details"
    expressionHideDetails: "Ukryj szczegóły",
    // "Toolbox"
    toolbox: "Paleta",
    // [Auto-translated] "Search"
    toolboxSearch: "Szukać",
    // [Auto-translated] "Type to search..."
    toolboxFilteredTextPlaceholder: "Wpisz, aby wyszukać...",
    // [Auto-translated] "No results found"
    toolboxNoResultsFound: "Nie znaleziono wyników",
    // [Auto-translated] "No properties to display"
    propertyGridEmptySurveyText: "Brak właściwości do pokazania",
    // [Auto-translated] "Type to search..."
    propertyGridFilteredTextPlaceholder: "Wpisz, aby wyszukać...",
    // [Auto-translated] "No results found"
    propertyGridNoResultsFound: "Nie znaleziono wyników",
    // [Auto-translated] "Start configuring your form"
    propertyGridPlaceholderTitle: "Rozpocznij konfigurowanie formularza",
    // [Auto-translated] "Click any category icon to explore survey settings. Additional settings will become available once you add a survey element to the design surface."
    propertyGridPlaceholderDescription: "Kliknij dowolną ikonę kategorii, aby zapoznać się z ustawieniami ankiety. Dodatkowe ustawienia staną się dostępne po dodaniu elementu ankiety do powierzchni projektowej.",
    // "Survey Results "
    surveyResults: "Wynik ankiety: ",
    // [Auto-translated] "As Table"
    surveyResultsTable: "Jako tabela",
    // [Auto-translated] "As JSON"
    surveyResultsJson: "Jako JSON",
    // [Auto-translated] "Question Title"
    resultsTitle: "Tytuł pytania",
    // [Auto-translated] "Question Name"
    resultsName: "Nazwa pytania",
    // [Auto-translated] "Answer Value"
    resultsValue: "Wartość odpowiedzi",
    // [Auto-translated] "Display Value"
    resultsDisplayValue: "Wyświetl wartość",
    // "Modified"
    modified: "Zmodyfikowana",
    // "Saving"
    saving: "Trwa zapis",
    // "Saved"
    saved: "Zapisano",
    // [Auto-translated] "Error! Editor content is not saved."
    saveError: "Błąd! Zawartość edytora nie jest zapisywana.",
    // [Auto-translated] "Theme Settings"
    themePropertyGridTitle: "Ustawienia motywu",
    // [Auto-translated] "Add Language"
    addLanguageTooltip: "Dodaj język",
    // [Auto-translated] "Languages"
    translationLanguages: "Języki",
    // [Auto-translated] "Are you certain you wish to delete all strings for this language?"
    translationDeleteLanguage: "Czy na pewno chcesz usunąć wszystkie ciągi znaków dla tego języka?",
    // [Auto-translated] "Select language to translate"
    translationAddLanguage: "Wybierz język do przetłumaczenia",
    // [Auto-translated] "All Strings"
    translationShowAllStrings: "Wszystkie struny",
    // [Auto-translated] "Used Strings Only"
    translationShowUsedStringsOnly: "Tylko używane ciągi",
    // [Auto-translated] "Used Strings"
    translationUsedStrings: "Używane struny",
    // [Auto-translated] "Strings to show"
    translationStringsFilter: "Ciągi do pokazania",
    // [Auto-translated] "All Pages"
    translationShowAllPages: "Wszystkie strony",
    // [Auto-translated] "No strings to translate. Please change the filter."
    translationNoStrings: "Nie ma żadnych zobowiązań do tłumaczenia. Zmień filtr.",
    // [Auto-translated] "Export to CSV"
    translationExportToSCVButton: "Eksport do pliku CSV",
    // [Auto-translated] "Import from CSV"
    translationImportFromSCVButton: "Importowanie z pliku CSV",
    // [Auto-translated] "Auto-translate All"
    translateUsigAI: "Automatycznie tłumacz wszystko",
    // [Auto-translated] "Translate from: "
    translateUsigAIFrom: "Przetłumacz z: ",
    // [Auto-translated] "Translate remaining strings"
    translateRemainingStrings: "Przekłóń pozostałe ciągi",
    // [Auto-translated] "Untranslated strings"
    translationDialogTitle: "Nieprzetłumaczone ciągi znaków",
    // [Auto-translated] "Merge {0} with default locale"
    translationMergeLocaleWithDefault: "Scalanie {0} z domyślnymi ustawieniami regionalnymi",
    // [Auto-translated] "Translation..."
    translationPlaceHolder: "Tłumaczenie...",
    // [Auto-translated] "Source: "
    translationSource: "Źródło: ",
    // [Auto-translated] "Target: "
    translationTarget: "Cel: ",
    // [Auto-translated] "Element"
    translationColumnElement: "Pierwiastek",
    // [Auto-translated] "String"
    translationColumnString: "String",
    // [Auto-translated] "Source language"
    translationSourceLanguage: "Język źródłowy",
    // [Auto-translated] "Target language"
    translationTargetLanguage: "Język docelowy",
    // [Auto-translated] "{0} of {1} strings translated"
    translationProgress: "{0} {1} przetłumaczonych strun",
    // [Auto-translated] "Are you certain you wish to delete all translated strings for the selected language?"
    translationClearProgress: "Czy jesteś pewien, że chcesz usunąć wszystkie przetłumaczone ciągi znaków dla wybranego języka?",
    // [Auto-translated] "Form"
    translationSideBySideViewForm: "Forma",
    // [Auto-translated] "Grid"
    translationSideBySideViewGrid: "Siatka",
    // [Auto-translated] "View"
    translationView: "Zobacz",
    // [Auto-translated] "Translate Manually"
    translationTranslateManually: "Tłumaczenie ręczne",
    // [Auto-translated] "Clear All"
    translationClearAll: "Wyczyść wszystko",
    // [Auto-translated] "Clear all translations for {0}?"
    translationClearAllTitle: "Wyczyścić wszystkie tłumaczenia dla {0}?",
    // [Auto-translated] "You can restore these translations with Undo."
    translationClearAllMessage: "Możesz przywrócić te tłumaczenia za pomocą opcji „Cofnij”.",
    // [Auto-translated] "Actions"
    translationActions: "Działania",
    // [Auto-translated] "Download as CSV"
    translationDownloadCSV: "Pobierz jako plik CSV",
    // [Auto-translated] "Translate strings"
    translateStrings: "Tłumaczenie ciągów znaków",
    // [Auto-translated] "Survey Strings"
    translationSurveyStrings: "Stringi pomiarowe",
    // [Auto-translated] "No strings to translate"
    translationStateNothingToTranslate: "Brak żadnych strików do tłumaczenia",
    // [Auto-translated] "All strings are translated"
    translationStateAllTranslated: "Wszystkie ciągi są tłumaczone",
    // [Auto-translated] "{0} strings are not translated"
    translationStateUntranslated: "{0} ciągów nie są tłumaczone",
    // [Auto-translated] "YouTube links are not supported."
    translationYouTubeNotSupported: "Linki do YouTube nie są obsługiwane.",
    // [Auto-translated] "Export"
    themeExportButton: "Eksport",
    // [Auto-translated] "Import"
    themeImportButton: "Import",
    // [Auto-translated] "Export"
    surveyJsonExportButton: "Eksport",
    // [Auto-translated] "Import"
    surveyJsonImportButton: "Import",
    // [Auto-translated] "Copy to clipboard"
    surveyJsonCopyButton: "Kopiuj do schowka",
    // [Auto-translated] "Format JSON"
    surveyJsonFormatButton: "Format JSON",
    // [Auto-translated] "Reset theme settings to default"
    themeResetButton: "Przywracanie domyślnych ustawień motywu",
    // [Auto-translated] "Do you really want to reset the theme? All your customizations will be lost."
    themeResetConfirmation: "Czy naprawdę chcesz zresetować motyw? Wszystkie Twoje dostosowania zostaną utracone.",
    // [Auto-translated] "Yes, reset the theme"
    themeResetConfirmationOk: "Tak, zresetuj motyw",
    // [Auto-translated] "Add Question"
    addNewQuestion: "Dodaj pytanie",
    // [Auto-translated] "Select question type"
    selectQuestionType: "Wybierz typ pytania",
    // [Auto-translated] "Select page..."
    selectPage: "Wybierz stronę...",
    // [Auto-translated] "Choices are copied from"
    carryForwardChoicesCopied: "Wybory są kopiowane z",
    // [Auto-translated] "Choices are loaded from a web service."
    choicesLoadedFromWebText: "Opcje są ładowane z usługi internetowej.",
    // [Auto-translated] "Go to settings"
    choicesLoadedFromWebLinkText: "Przejdź do ustawień",
    // [Auto-translated] "Preview of loaded choice options"
    choicesLoadedFromWebPreviewTitle: "Podgląd wczytanych opcji wyboru",
    // [Auto-translated] "Edit expression"
    expressionBannerLinkText: "Wyrażenie edytucyjne",
    // [Auto-translated] "HTML content will be here."
    htmlPlaceHolder: "Zawartość HTML będzie tutaj.",
    // [Auto-translated] "Drop a question from the toolbox here."
    panelPlaceHolder: "Upuść pytanie z przybornika tutaj.",
    // [Auto-translated] "The survey is empty. Drag an element from the toolbox or click the button below."
    surveyPlaceHolder: "Ankieta jest pusta. Przeciągnij element z przybornika lub kliknij przycisk poniżej.",
    // [Auto-translated] "The page is empty. Drag an element from the toolbox or click the button below."
    pagePlaceHolder: "Strona jest pusta. Przeciągnij element z przybornika lub kliknij przycisk poniżej.",
    // [Auto-translated] "Drag and drop an image here or click the button below and choose an image to upload"
    imagePlaceHolder: "Przeciągnij i upuść obraz tutaj lub kliknij przycisk poniżej i wybierz obraz do przesłania",
    // "Click the \"Add Question\" button below to start creating your form."
    surveyPlaceHolderMobile: "Kliknij przycisk \"Dodaj pytanie\" poniżej, aby rozpocząć tworzenie formularza.",
    // [Auto-translated] "Your form is empty"
    surveyPlaceholderTitle: "Twój formularz jest pusty",
    // [Auto-translated] "Your form is empty"
    surveyPlaceholderTitleMobile: "Twój formularz jest pusty",
    // [Auto-translated] "Drag an element from the toolbox or click the button below."
    surveyPlaceholderDescription: "Przeciągnij element z przybornika lub kliknij przycisk poniżej.",
    // [Auto-translated] "Drag an element from the toolbox or click the button below."
    surveyPlaceholderDescriptionMobile: "Przeciągnij element z przybornika lub kliknij przycisk poniżej.",
    // [Auto-translated] "No preview"
    previewPlaceholderTitle: "Brak podglądu",
    // [Auto-translated] "No preview"
    previewPlaceholderTitleMobile: "Brak podglądu",
    // [Auto-translated] "The survey doesn't contain any visible elements."
    previewPlaceholderDescription: "Ankieta nie zawiera żadnych widocznych elementów.",
    // [Auto-translated] "The survey doesn't contain any visible elements."
    previewPlaceholderDescriptionMobile: "Ankieta nie zawiera żadnych widocznych elementów.",
    // [Auto-translated] "No strings to translate"
    translationsPlaceholderTitle: "Brak ciągów do tłumaczenia",
    // [Auto-translated] "No strings to translate"
    translationsPlaceholderTitleMobile: "Brak ciągów do tłumaczenia",
    // [Auto-translated] "Add elements to your form or change the strings filter in the toolbar."
    translationsPlaceholderDescription: "Dodaj elementy do formularza lub zmień filtr ciągów na pasku narzędzi.",
    // [Auto-translated] "Add elements to your form or change the strings filter in the toolbar."
    translationsPlaceholderDescriptionMobile: "Dodaj elementy do formularza lub zmień filtr ciągów na pasku narzędzi.",
    // "Click the \"Add Question\" button below to add a new element to the page."
    pagePlaceHolderMobile: "Kliknij przycisk \"Dodaj pytanie\" poniżej, aby dodać nowy element do strony.",
    // "Click the \"Add Question\" button below to add a new element to the panel."
    panelPlaceHolderMobile: "Kliknij przycisk \"Dodaj pytanie\" poniżej, aby dodać nowy element do panelu.",
    // [Auto-translated] "Click the button below and choose an image to upload"
    imagePlaceHolderMobile: "Kliknij poniższy przycisk i wybierz obraz do przesłania",
    // [Auto-translated] "Choose Image"
    imageChooseImage: "Wybierz obraz",
    // [Auto-translated] "Add {0}"
    addNewTypeQuestion: "Dodaj {0}", // {0} is localizable question type
    // [Auto-translated] "[LOGO]"
    chooseLogoPlaceholder: "[LOGO]",
    // [Auto-translated] "Upload logo"
    chooseLogoAriaLabel: "Logo Upload",
    // [Auto-translated] "Item "
    choices_Item: "Przedmiot ",
    // [Auto-translated] "Select a file"
    selectFile: "Wybierz plik",
    // [Auto-translated] "Remove the file"
    removeFile: "Usuń plik",
    lg: {
      // [Auto-translated] "Add New Rule"
      addNewItem: "Dodaj nową regułę",
      // [Auto-translated] "Create a rule to customize the flow of the survey."
      empty_tab: "Utwórz regułę, aby dostosować przepływ ankiety.",
      // [Auto-translated] "No logical rules"
      logicPlaceholderTitle: "Brak reguł logicznych",
      // [Auto-translated] "No logical rules"
      logicPlaceholderTitleMobile: "Brak reguł logicznych",
      // [Auto-translated] "Create a rule to customize the flow of the survey."
      logicPlaceholderDescription: "Utwórz regułę, aby dostosować przepływ ankiety.",
      // [Auto-translated] "Create a rule to customize the flow of the survey."
      logicPlaceholderDescriptionMobile: "Utwórz regułę, aby dostosować przepływ ankiety.",
      // [Auto-translated] "Show/hide page"
      page_visibilityName: "Pokaż/ukryj stronę",
      // [Auto-translated] "Enable/disable page"
      page_enableName: "Włącz/wyłącz stronę",
      // [Auto-translated] "Make page required"
      page_requireName: "Ustaw stronę jako wymaganą",
      // [Auto-translated] "Show/hide panel"
      panel_visibilityName: "Pokaż/ukryj panel",
      // [Auto-translated] "Enable/disable panel"
      panel_enableName: "Panel włączania/wyłączania",
      // [Auto-translated] "Make panel required"
      panel_requireName: "Ustaw panel jako wymagany",
      // [Auto-translated] "Show/hide question"
      question_visibilityName: "Pokaż/ukryj pytanie",
      // [Auto-translated] "Enable/disable question"
      question_enableName: "Włącz/wyłącz pytanie",
      // [Auto-translated] "Make question required"
      question_requireName: "Zadbaj o pytanie wymagane",
      // [Auto-translated] "Reset question value"
      question_resetValueName: "Zresetuj wartość pytania",
      // [Auto-translated] "Set question value"
      question_setValueName: "Ustawianie wartości pytania",
      // [Auto-translated] "Show/hide column"
      column_visibilityName: "Pokaż/ukryj kolumnę",
      // [Auto-translated] "Enable/disable column"
      column_enableName: "Kolumna Włącz/wyłącz",
      // [Auto-translated] "Make column required"
      column_requireName: "Ustaw kolumnę jako wymaganą",
      // [Auto-translated] "Reset column value"
      column_resetValueName: "Resetowanie wartości kolumny",
      // [Auto-translated] "Set column value"
      column_setValueName: "Ustawianie wartości kolumny",
      // [Auto-translated] "Complete survey"
      trigger_completeName: "Wypełnij ankietę",
      // [Auto-translated] "Set answer"
      trigger_setvalueName: "Ustaw odpowiedź",
      // [Auto-translated] "Copy answer"
      trigger_copyvalueName: "Kopiuj odpowiedź",
      // [Auto-translated] "Skip to question"
      trigger_skipName: "Przejdź do pytania",
      // [Auto-translated] "Run expression"
      trigger_runExpressionName: "Uruchom wyrażenie",
      // "Set \"Thank You\" page markup"
      completedHtmlOnConditionName: "Ustaw znaczniki strony \"Ankieta ukończona\"",
      // [Auto-translated] "Make the page visible when the logical expression evaluates to true. Otherwise, keep the page invisible."
      page_visibilityDescription: "Ustawianie strony jako widocznej, gdy wyrażenie logiczne ma wartość true. W przeciwnym razie strona powinna być niewidoczna.",
      // [Auto-translated] "Make the page visible when the logical expression evaluates to true. Otherwise, keep the panel invisible."
      panel_visibilityDescription: "Ustawianie strony jako widocznej, gdy wyrażenie logiczne ma wartość true. W przeciwnym razie panel powinien pozostać niewidoczny.",
      // [Auto-translated] "Make the panel and all elements inside it enabled when the logical expression evaluates to true. Otherwise, keep them disabled."
      panel_enableDescription: "Włącz panel i wszystkie znajdujące się w nim elementy, gdy wyrażenie logiczne ma wartość true. W przeciwnym razie pozostaw je wyłączone.",
      // [Auto-translated] "Make the question visible when the logical expression evaluates to true. Otherwise, keep the question invisible."
      question_visibilityDescription: "Uwidocznij pytanie, gdy wyrażenie logiczne ma wartość true. W przeciwnym razie pytanie powinno być niewidoczne.",
      // [Auto-translated] "Make the question enabled when the logical expression evaluates to true. Otherwise, keep the question disabled."
      question_enableDescription: "Włącz pytanie, gdy wyrażenie logiczne ma wartość true. W przeciwnym razie pozostaw to pytanie wyłączone.",
      // [Auto-translated] "Question becomes required when the logical expression evaluates to true."
      question_requireDescription: "Pytanie staje się wymagane, gdy wyrażenie logiczne ma wartość true.",
      // "When the logical expression evaluates to true, the survey ends, and the respondent sees the \"Thank you\" page."
      trigger_completeDescription: "Gdy wyrażenie logiczne zwraca wartość true, ankieta zostaje wypełniona, a użytkownik końcowy zobaczy stronę \"Dziękuję\".",
      // [Auto-translated] "When question values used in the logical expression are changed, and the expression evaluates to true, the specified value is assigned to the selected question."
      trigger_setvalueDescription: "Gdy wartości pytania użyte w wyrażeniu logicznym zostaną zmienione, a wyrażenie ma wartość true, określona wartość zostanie przypisana do wybranego pytania.",
      // [Auto-translated] "When question values used in the logical expression are changed, and the expression evaluates to true, the value of the selected question is copied to another question."
      trigger_copyvalueDescription: "Gdy wartości pytania użyte w wyrażeniu logicznym zostaną zmienione, a wyrażenie zostanie obliczone na wartość true, wartość wybranego pytania zostanie skopiowana do innego pytania.",
      // [Auto-translated] "When the logical expression evaluates to true, the survey focuses/jumps to the selected question."
      trigger_skipDescription: "Gdy wyrażenie logiczne ma wartość true, ankieta skupia się na wybranym pytaniu/przeskakuje do niego.",
      // [Auto-translated] "When the logical expression evaluates to true, the survey evaluates another expression. Optionally, the result of the latter expression can be assigned as a value to the selected question"
      trigger_runExpressionDescription: "Gdy wyrażenie logiczne ma wartość true, ankieta oblicza wartość innego wyrażenia. Opcjonalnie wynik tego ostatniego wyrażenia może zostać przypisany jako wartość do wybranego pytania",
      // "If the logical expression evaluates to true, the \"Thank You\" page displays the specified content."
      completedHtmlOnConditionDescription: "Jeśli wyrażenie logiczne zwróci wartość true, domyślny tekst strony \"Dziękuję\" zostanie zmieniony na podany.",
      // [Auto-translated] "New rule"
      itemEmptyExpressionText: "Nowa reguła",
      // [Auto-translated] "make page {0} visible"
      page_visibilityText: "Ustawianie {0} strony", // {0} page name
      // [Auto-translated] "make panel {0} visible"
      panel_visibilityText: "Uwidocznienie {0} panelu", // {0} panel name
      // [Auto-translated] "make panel {0} enable"
      panel_enableText: "Włączanie {0} panelu", // {0} panel name
      // [Auto-translated] "make question {0} visible"
      question_visibilityText: "Uczyń {0} pytań widocznymi", // {0} question name
      // [Auto-translated] "make question {0} enable"
      question_enableText: "Utwórz pytanie {0} włącz", // {0} question name
      // [Auto-translated] "make question {0} required"
      question_requireText: "Pytanie {0} wymagane", // {0} question name
      // [Auto-translated] "reset value for question: {0}"
      question_resetValueText: "Zresetuj wartość dla pytania: {0}", // {0} question name.
      // [Auto-translated] "assign value: {1} to question: {0}"
      question_setValueText: "Przypisz wartość: {1} do pytania: {0}", // {0} question name and {1} setValueExpression
      // [Auto-translated] "make column {0} of question {1} visible"
      column_visibilityText: "Uwidocznienie {0}  {1}pytania", // {0} column name, {1} question name
      // [Auto-translated] "make column {0} of question {1} enable"
      column_enableText: "Ustaw kolumnę {0} pytania{1} włączyć", // {0} column name, {1} question name
      // [Auto-translated] "make column {0} of question {1} required"
      column_requireText: "Ustaw kolumnę {0} pytania {1} wymagane", // {0} column name, {1} question name
      // [Auto-translated] "reset cell value for column: {0}"
      column_resetValueText: "Zresetuj wartość komórki dla kolumny: {0}", // {0} column name
      // [Auto-translated] "assign cell value: {1} to column: {0}"
      column_setValueText: "Przypisz wartość komórki: {1} do kolumny: {0}", // {0} column name and {1} setValueExpression
      // [Auto-translated] "An expression whose result will be assigned to the target question."
      setValueExpressionPlaceholder: "Wyrażenie, którego wynik zostanie przypisany do pytania docelowego.",
      // [Auto-translated] "Enter a value..."
      calculatedValuePlaceholder: "Wprowadź wartość...",
      // [Auto-translated] "survey becomes completed"
      trigger_completeText: "Ankieta zostaje zakończona",
      // [Auto-translated] "set into question: {0} value {1}"
      trigger_setvalueText: "Ustaw pod znakiem zapytania: {0} wartość {1}", // {0} question name, {1} setValue
      // [Auto-translated] "clear question value: {0}"
      trigger_setvalueEmptyText: "Wyczyść wartość pytania: {0}", // {0} question name
      // [Auto-translated] "copy into question: {0} value from question {1}"
      trigger_copyvalueText: "Kopiuj do pytania: {0} wartość z pytania {1}", // {0} and {1} question names
      // [Auto-translated] "survey skip to the question {0}"
      trigger_skipText: "Przejdź do pytania {0}", // {0} question name
      // [Auto-translated] "run expression: '{0}'"
      trigger_runExpressionText1: "Uruchom wyrażenie: '{0}'", // {0} the expression
      // [Auto-translated] " and set its result into question: {0}"
      trigger_runExpressionText2: " i zakwestionować jego wynik: {0}", // {0} question name
      // "show custom text for the \"Thank You\" page."
      completedHtmlOnConditionText: "pokaż niestandardowy tekst dla strony \"Dziękuję\".",
      // [Auto-translated] "All Questions"
      showAllQuestions: "Wszystkie pytania",
      // [Auto-translated] "All Action Types"
      showAllActionTypes: "Wszystkie rodzaje akcji",
      // [Auto-translated] "Condition(s)"
      conditions: "Warunek (warunki)",
      // [Auto-translated] "Action(s)"
      actions: "Działania(e)",
      // [Auto-translated] "Define action(s)"
      actionsEditorTitle: "Definiowanie akcji",
      // [Auto-translated] "Delete Action"
      deleteAction: "Akcja usuwania",
      // [Auto-translated] "Add Action"
      addNewAction: "Dodaj akcję",
      // [Auto-translated] "Select action..."
      selectedActionCaption: "Wybierz akcję...",
      // [Auto-translated] "The logic expression is empty or invalid. Please correct it."
      expressionInvalid: "Wyrażenie logiczne jest puste lub nieprawidłowe. Proszę to poprawić.",
      // [Auto-translated] "Please fix issues in your action(s)."
      actionInvalid: "Rozwiąż problemy z działaniami.",
      // [Auto-translated] "Logical rules are incomplete"
      uncompletedRule_title: "Reguły logiczne są niekompletne",
      // [Auto-translated] "You have not completed some of the logical rules. If you leave the tab now, the changes will be lost. Do you still want to leave the tab without completing the changes?"
      uncompletedRule_text: "Nie ukończyłeś niektórych reguł logicznych. Jeśli opuścisz kartę teraz, zmiany zostaną utracone. Czy nadal chcesz opuścić kartę bez dokończenia zmian?",
      // [Auto-translated] "Yes"
      uncompletedRule_apply: "Tak",
      // [Auto-translated] "No, I want to complete the rules"
      uncompletedRule_cancel: "Nie, chcę wypełnić zasady"
    }
  },
  // Host application variables
  vp: {
    // [Auto-translated] "Variable preset"
    selectorTitle: "Preset zmiennych",
    // [Auto-translated] "None"
    noPreset: "Brak",
    // [Auto-translated] "View variable values"
    view: "Zobacz wartości zmiennych",
    // [Auto-translated] "Variable values"
    viewTitle: "Wartości zmiennych",
    // [Auto-translated] "Manage presets"
    edit: "Zarządzanie presetami",
    // [Auto-translated] "Variable Presets"
    editorTitle: "Zmienne presety",
    // [Auto-translated] "Preset"
    presetName: "Preset",
    // [Auto-translated] "Description"
    presetDescription: "Opis",
    // [Auto-translated] "Add preset"
    addPreset: "Dodaj preset",
    // [Auto-translated] "New preset"
    newPresetName: "Nowy preset",
    // [Auto-translated] "Delete preset"
    deletePreset: "Usuń preset",
    // [Auto-translated] "Back"
    back: "Z powrotem",
    // [Auto-translated] "A preset with this name already exists"
    presetNameIsNotUnique: "Preset o tej nazwie już istnieje",
    // [Auto-translated] "Enter a preset name"
    presetNameIsEmpty: "Wprowadź preset nazwę",
    // [Auto-translated] "Preset"
    listNameColumn: "Preset",
    // [Auto-translated] "Description"
    listDescriptionColumn: "Opis"
  },
  // AI assistant for expressions and conditions
  aiex: {
    // [Auto-translated] "Expression Assistant"
    title: "Asystent ekspresji",
    // [Auto-translated] "Write with AI"
    actionTitle: "Pisz z pomocą AI",
    // [Auto-translated] "Describe what the expression should do"
    promptTitle: "Opisać, co powinno robić wyrażenie",
    // [Auto-translated] "For example: show this question when the respondent is 18 or older"
    promptPlaceholder: "Na przykład: pokaż to pytanie, gdy respondent ma 18 lat lub więcej",
    // [Auto-translated] "Describe the condition in words"
    promptLineTitle: "Opisz stan słowami",
    // [Auto-translated] "Generate"
    generate: "Generuj",
    // [Auto-translated] "Refine"
    refine: "Udoskonal",
    // [Auto-translated] "Explain"
    explain: "Wyjaśnij",
    // [Auto-translated] "Stop"
    stop: "Stop",
    // [Auto-translated] "Accept"
    accept: "Akceptuj",
    // [Auto-translated] "Reject"
    reject: "Odrzuć",
    // [Auto-translated] "Apply fix: {0}"
    applyFix: "Stosuj naprawę: {0}",
    // [Auto-translated] "Current expression"
    currentExpression: "Obecne wyrażenie",
    // [Auto-translated] "Suggested expression"
    newExpression: "Sugerowana ekspresja",
    // [Auto-translated] "Reads as"
    readsAs: "Brzmi to jako",
    // [Auto-translated] "The assistant's explanation"
    explanation: "Wyjaśnienie asystenta",
    // [Auto-translated] "Check results"
    findings: "Sprawdź wyniki",
    // [Auto-translated] "Error"
    severityError: "Błąd",
    // [Auto-translated] "Warning"
    severityWarning: "Ostrzeżenie",
    // [Auto-translated] "Info"
    severityInfo: "Informacje",
    // [Auto-translated] "in \"{0}\""
    inAction: "w \"{0}\"",
    // [Auto-translated] "Describe the expression and select Generate."
    statusReady: "Opisz wyrażenie i wybierz Generuj.",
    // [Auto-translated] "Waiting for the assistant..."
    statusLoading: "Czekam na asystenta...",
    // [Auto-translated] "The request was cancelled."
    statusCancelled: "Wniosek został anulowany.",
    // [Auto-translated] "The assistant reported: {0}"
    statusError: "Asystent poinformował: {0}",
    // [Auto-translated] "The assistant did not suggest an expression."
    statusEmpty: "Asystent nie zasugerował żadnego wyrazu twarzy.",
    // [Auto-translated] "Review the suggested expression."
    statusReview: "Przejrzyj sugerowane wyrażenie.",
    // [Auto-translated] "The assistant explained the current expression."
    statusExplained: "Asystent wyjaśnił obecny wyraz twarzy.",
    // [Auto-translated] "The suggested expression has errors and cannot be accepted."
    blockedByErrors: "Sugerowane wyrażenie zawiera błędy i nie może być zaakceptowane.",
    // [Auto-translated] "The suggested expression could not be checked for every place it is written to, so it cannot be accepted."
    notChecked: "Sugerowanego wyrażenia nie można sprawdzić dla każdego miejsca, do którego jest zapisane, więc nie można go zaakceptować.",
    // [Auto-translated] "Add an action to the rule before asking the assistant."
    noActions: "Dodaj akcję do reguły przed zapytaniem asystenta.",
    // [Auto-translated] "The first suggestion had errors and was corrected automatically."
    fixedAutomatically: "Pierwsza sugestia zawierała błędy i została automatycznie poprawiona."
  },
  // Property Editors
  pe: {
    panel: {
      // [Auto-translated] "Panel name"
      name: "Nazwa panelu",
      // [Auto-translated] "Panel title"
      title: "Tytuł panelu",
      // [Auto-translated] "Panel description"
      description: "Opis panelu",
      // [Auto-translated] "Make the panel visible if"
      visibleIf: "Uwidocznij panel, jeśli",
      // [Auto-translated] "Make the panel required if"
      requiredIf: "Ustaw panel jako wymagany, jeśli",
      // [Auto-translated] "Question order within the panel"
      questionOrder: "Kolejność pytań w panelu",
      // [Auto-translated] "Move the panel to page"
      page: "Przenoszenie panelu na stronę",
      // [Auto-translated] "Display the panel on a new line"
      startWithNewLine: "Wyświetlanie panelu w nowym wierszu",
      // [Auto-translated] "Panel collapse state"
      state: "Stan zwinięcia panelu",
      // [Auto-translated] "Inline panel width"
      width: "Szerokość panelu w wierszu",
      // [Auto-translated] "Minimum panel width"
      minWidth: "Minimalna szerokość panelu",
      // [Auto-translated] "Maximum panel width"
      maxWidth: "Maksymalna szerokość panelu",
      // [Auto-translated] "Number this panel"
      showNumber: "Numeruj ten panel"
    },
    panellayoutcolumn: {
      // [Auto-translated] "Effective width, %"
      effectiveWidth: "Szerokość efektywna, %",
      // [Auto-translated] "Question title width, px"
      questionTitleWidth: "Szerokość tytułu pytania, px"
    },
    paneldynamic: {
      // [Auto-translated] "Panel name"
      name: "Nazwa panelu",
      // [Auto-translated] "Panel title"
      title: "Tytuł panelu",
      // [Auto-translated] "Panel description"
      description: "Opis panelu",
      // [Auto-translated] "Entry display mode"
      displayMode: "Podstawowy tryb wyświetlania",
      // [Auto-translated] "Make the panel visible if"
      visibleIf: "Uwidocznij panel, jeśli",
      // [Auto-translated] "Make the panel required if"
      requiredIf: "Ustaw panel jako wymagany, jeśli",
      // [Auto-translated] "Move the panel to page"
      page: "Przenieś panel na stronę",
      // [Auto-translated] "Display the panel on a new line"
      startWithNewLine: "Wyświetlanie panelu w nowym wierszu",
      // [Auto-translated] "Panel collapse state"
      state: "Stan zwijania panelu",
      // [Auto-translated] "Inline panel width"
      width: "Szerokość panelu w linii",
      // [Auto-translated] "Minimum panel width"
      minWidth: "Minimalna szerokość panelu",
      // [Auto-translated] "Maximum panel width"
      maxWidth: "Maksymalna szerokość panelu",
      // [Auto-translated] "Confirm entry removal"
      confirmDelete: "Potwierdź usunięcie wpisu",
      // [Auto-translated] "Entry description pattern"
      templateDescription: "Wzorzec opisu wpisu",
      // [Auto-translated] "Entry title pattern"
      templateTitle: "Wzorzec tytułu wpisu",
      // [Auto-translated] "Entry title placeholder"
      templateTitlePlaceholder: "Tytuł wpisu tymczasowy",
      // [Auto-translated] "Empty panel text"
      noEntriesText: "Pusty tekst w panelu",
      // [Auto-translated] "Tab title pattern"
      templateTabTitle: "Wzorzec tytułu tabulatora",
      // [Auto-translated] "Tab title placeholder"
      tabTitlePlaceholder: "Symbol zastępczy tytułu tabulatora",
      // [Auto-translated] "Make an individual entry visible if"
      templateVisibleIf: "Uwidocznij pojedynczy wpis, jeśli",
      // [Auto-translated] "Number the panel"
      showNumber: "Numerowanie panelu",
      // [Auto-translated] "Panel title alignment"
      titleLocation: "Wyrównanie tytułu panelu",
      // [Auto-translated] "Panel description alignment"
      descriptionLocation: "Wyrównanie opisu panelu",
      // [Auto-translated] "Question title alignment"
      templateQuestionTitleLocation: "Wyrównanie tytułu pytania",
      // [Auto-translated] "Question title width"
      templateQuestionTitleWidth: "Szerokość tytułu pytania",
      // [Auto-translated] "Error message alignment"
      templateErrorLocation: "Wyrównanie komunikatu o błędzie",
      // [Auto-translated] "New entry location"
      newPanelPosition: "Nowa lokalizacja wejścia",
      // [Auto-translated] "Entries per page"
      pageSize: "Wpisy na stronę",
      // [Auto-translated] "Allow users to sort entries"
      allowSort: "Pozwól użytkownikom na sortowanie wpisów",
      // [Auto-translated] "Prevent duplicate responses in the following question"
      keyName: "Zapobiegaj zduplikowanym odpowiedziom w następującym pytaniu"
    },
    question: {
      // [Auto-translated] "Question name"
      name: "Nazwa pytania",
      // [Auto-translated] "Question title"
      title: "Tytuł pytania",
      // [Auto-translated] "Question description"
      description: "Opis pytania",
      // [Auto-translated] "Show the title and description"
      showTitle: "Pokaż tytuł i opis",
      // [Auto-translated] "Make the question visible if"
      visibleIf: "Uwidocznij pytanie, jeśli",
      // [Auto-translated] "Make the question required if"
      requiredIf: "Zadbaj o to, aby pytanie było wymagane, jeśli",
      // [Auto-translated] "Move the question to page"
      page: "Przenoszenie pytania na stronę",
      // [Auto-translated] "Question box collapse state"
      state: "Stan zwinięcia pola pytania",
      // [Auto-translated] "Number this question"
      showNumber: "Ponumeruj to pytanie",
      // [Auto-translated] "Question title alignment"
      titleLocation: "Wyrównanie tytułu pytania",
      // [Auto-translated] "Question description alignment"
      descriptionLocation: "Wyrównanie opisu pytania",
      // [Auto-translated] "Error message alignment"
      errorLocation: "Wyrównanie komunikatu o błędzie",
      // [Auto-translated] "Increase the inner indent"
      indent: "Zwiększ wcięcie wewnętrzne",
      // [Auto-translated] "Inline question width"
      width: "Szerokość pytania w tekście",
      // [Auto-translated] "Minimum question width"
      minWidth: "Minimalna szerokość pytania",
      // [Auto-translated] "Maximum question width"
      maxWidth: "Maksymalna szerokość pytania",
      // [Auto-translated] "Update input field value"
      textUpdateMode: "Aktualizowanie wartości pola wejściowego"
    },
    signaturepad: {
      // [Auto-translated] "Signature area width"
      signatureWidth: "Szerokość obszaru podpisu",
      // [Auto-translated] "Signature area height"
      signatureHeight: "Wysokość obszaru podpisu",
      // [Auto-translated] "Auto-scale the signature area"
      signatureAutoScaleEnabled: "Automatyczne skalowanie obszaru podpisu",
      // [Auto-translated] "Show a placeholder within signature area"
      showPlaceholder: "Pokazywanie symbolu zastępczego w obszarze podpisu",
      // [Auto-translated] "Placeholder text"
      placeholder: "Tekst zastępczy",
      // [Auto-translated] "Placeholder text in read-only or preview mode"
      placeholderReadOnly: "Tekst zastępczy w trybie tylko do odczytu lub podglądu",
      // [Auto-translated] "Show the Clear button within signature area"
      allowClear: "Pokazywanie przycisku Wyczyść w obszarze podpisu",
      // [Auto-translated] "Minimum stroke width"
      penMinWidth: "Minimalna szerokość obrysu",
      // [Auto-translated] "Maximum stroke width"
      penMaxWidth: "Maksymalna szerokość obrysu",
      // [Auto-translated] "Stroke color"
      penColor: "Kolor obrysu"
    },
    comment: {
      // [Auto-translated] "Input field height (in lines)"
      rows: "Wysokość pola wejściowego (w wierszach)"
    },
    // "Question numbering"
    showQuestionNumbers: "Show question numbers",
    // "Question indexing type"
    questionStartIndex: "Question start index (1, 2 or 'A', 'a')",
    // [Auto-translated] "Expression"
    expression: {
      // [Auto-translated] "Expression name"
      name: "Nazwa wyrażenia",
      // [Auto-translated] "Expression title"
      title: "Tytuł wyrażenia",
      // [Auto-translated] "Expression description"
      description: "Opis wyrażenia",
      // [Auto-translated] "Expression"
      expression: "Wyrażenie"
    },
    trigger: {
      // [Auto-translated] "Expression"
      expression: "Wyrażenie"
    },
    calculatedvalue: {
      // [Auto-translated] "Expression"
      expression: "Wyrażenie"
    },
    filter: {
      // [Auto-translated] "Question to filter"
      targetQuestion: "Pytanie do filtrowania",
      // [Auto-translated] "Filter fields"
      fields: "Pola filtrowania",
      // [Auto-translated] "Show quick filters"
      showQuickFilters: "Pokaż szybkie filtry",
      // [Auto-translated] "Show search bar"
      showSearchBar: "Pokaż pasek wyszukiwania",
      // [Auto-translated] "Fields to search"
      searchFields: "Pola do wyszukiwania",
      // [Auto-translated] "Search placeholder text"
      searchPlaceholder: "Wyszukaj tekst zastępczy",
      // [Auto-translated] "Show the All Filters button"
      showAllFiltersButton: "Pokaż przycisk Wszystkie filtry",
      // [Auto-translated] "Filter presets"
      presets: "Presety filtrów",
      // [Auto-translated] "Default preset"
      defaultPreset: "Domyślny preset",
      // [Auto-translated] "Show presets"
      showPresets: "Pokaż presety",
      // [Auto-translated] "Allow users to edit presets"
      allowEditPresets: "Pozwól użytkownikom edytować presety",
      // [Auto-translated] "Allow users to add presets"
      allowAddPresets: "Pozwól użytkownikom na dodawanie ustawień wstępnych",
      // [Auto-translated] "Allow users to delete presets"
      allowDeletePresets: "Pozwól użytkownikom usuwać presety"
    },
    filterpreset: {
      // [Auto-translated] "Preset name"
      name: "Nazwa presetu",
      // [Auto-translated] "Preset title"
      title: "Tytuł presetu",
      // [Auto-translated] "Filter expression"
      expression: "Wyrażenie filtra",
      // [Auto-translated] "Allow users to edit this preset"
      allowEdit: "Pozwól użytkownikom edytować ten preset",
      // [Auto-translated] "Allow users to delete this preset"
      allowDelete: "Zezwól użytkownikom na usunięcie tego ustawienia wstępnego"
    },
    filterfield: {
      // [Auto-translated] "Field name"
      name: "Nazwa pola",
      // [Auto-translated] "Field title"
      title: "Tytuł boiska",
      // [Auto-translated] "Available operators"
      operators: "Dostępne operatorzy",
      // [Auto-translated] "Show in quick filters"
      showInQuickFilters: "Pokaż w szybkich filtrach"
    },
    sortcriterion: {
      // [Auto-translated] "Sort by"
      field: "Sortuj według",
      // [Auto-translated] "Order"
      direction: "Zamówienie"
    },
    urlconditionitem: {
      // [Auto-translated] "Expression"
      expression: "Ekspresja"
    },
    htmlconditionitem: {
      // [Auto-translated] "Expression"
      expression: "Ekspresja"
    },
    // survey templates
    survey: {
      // [Auto-translated] "Survey title"
      title: "Tytuł ankiety",
      // [Auto-translated] "Survey description"
      description: "Opis ankiety",
      // [Auto-translated] "Make the survey read-only"
      readOnly: "Ustawianie ankiety jako tylko do odczytu",
      // [Auto-translated] "Regional formats"
      regionalFormat: "Formaty regionalne"
    },
    page: {
      // [Auto-translated] "Page name"
      name: "Nazwa strony",
      // [Auto-translated] "Page title"
      title: "Tytuł strony",
      // [Auto-translated] "Page description"
      description: "Opis strony",
      // [Auto-translated] "Make the page visible if"
      visibleIf: "Spraw, aby strona była widoczna, jeśli",
      // [Auto-translated] "Make the page required if"
      requiredIf: "Ustaw stronę jako wymaganą, jeśli",
      // [Auto-translated] "Time limit to complete the page"
      timeLimit: "Limit czasu na ukończenie strony",
      // [Auto-translated] "Question order on the page"
      questionOrder: "Kolejność pytań na stronie"
    },
    matrixdropdowncolumn: {
      // [Auto-translated] "Column name"
      name: "Nazwa kolumny",
      // [Auto-translated] "Column title"
      title: "Tytuł kolumny",
      // [Auto-translated] "Prevent duplicate responses"
      isUnique: "Zapobieganie zduplikowanym odpowiedziom",
      // [Auto-translated] "Column width"
      width: "Szerokość kolumny",
      // [Auto-translated] "Minimum column width"
      minWidth: "Minimalna szerokość kolumny",
      // [Auto-translated] "Input field height (in lines)"
      rows: "Wysokość pola wejściowego (w wierszach)",
      // [Auto-translated] "Make the column visible if"
      visibleIf: "Ustaw kolumnę jako widoczną, jeśli",
      // [Auto-translated] "Make the column required if"
      requiredIf: "Ustaw kolumnę jako wymaganą, jeśli",
      // [Auto-translated] "Each option in a separate column"
      showInMultipleColumns: "Każda opcja w osobnej kolumnie",
      // [Auto-translated] "Allow sorting by this column"
      allowSort: "Zezwalaj na sortowanie według tej kolumny"
    },
    matrixcolumn: {
      // [Auto-translated] "Clear others in the same row"
      isExclusive: "Wyczyść inne w tym samym wierszu"
    },
    multipletextitem: {
      // [Auto-translated] "Name"
      name: "Nazwa",
      // [Auto-translated] "Title"
      title: "Tytuł"
    },
    masksettings: {
      // [Auto-translated] "Save masked value in survey results"
      saveMaskedValue: "Zapisywanie zamaskowanej wartości w wynikach ankiety"
    },
    regionalformat: {
      // [Auto-translated] "Region"
      locale: "Region",
      // [Auto-translated] "Date pattern"
      datePattern: "Wzorzec dat",
      // [Auto-translated] "Time pattern"
      timePattern: "Układ czasowy",
      // [Auto-translated] "Decimal separator"
      decimalSeparator: "Separator dziesiętny",
      // [Auto-translated] "Thousands separator"
      thousandsSeparator: "Separator tysięcy",
      // [Auto-translated] "Currency symbol"
      currencySymbol: "Symbol walutowy",
      // [Auto-translated] "Currency pattern"
      currencyPattern: "Wzorzec walutowy"
    },
    patternmask: {
      // [Auto-translated] "Value pattern"
      pattern: "Wzorzec wartości"
    },
    datetimemask: {
      // [Auto-translated] "Minimum value"
      min: "Wartość minimalna",
      // [Auto-translated] "Maximum value"
      max: "Wartość maksymalna"
    },
    numericmask: {
      // [Auto-translated] "Allow negative values"
      allowNegativeValues: "Zezwalaj na wartości ujemne",
      // [Auto-translated] "Thousands separator"
      thousandsSeparator: "Separator tysięcy",
      // [Auto-translated] "Decimal separator"
      decimalSeparator: "Separator dziesiętny",
      // [Auto-translated] "Value precision"
      precision: "Precyzja wartości",
      // [Auto-translated] "Show trailing zeros"
      showTrailingZeros: "Pokaż zera końcowe",
      // [Auto-translated] "Minimum value"
      min: "Wartość minimalna",
      // [Auto-translated] "Maximum value"
      max: "Wartość maksymalna"
    },
    currencymask: {
      // [Auto-translated] "Currency symbol"
      currencySymbol: "Symbol walutowy",
      // [Auto-translated] "Currency pattern"
      currencyPattern: "Wzorzec walutowy"
    },
    // [Auto-translated] "Clear others when selected"
    isExclusive: "Wyczyść inne po wybraniu",
    // [Auto-translated] "Display both text and value"
    showValue: "Wyświetlanie zarówno tekstu, jak i wartości",
    // [Auto-translated] "Require user to enter a comment"
    isCommentRequired: "Wymagaj od użytkownika wprowadzenia komentarza",
    // "Display area height"
    imageHeight: "Image height",
    // "Display area width"
    imageWidth: "Image width",
    // "Join identifier"
    valueName: "Value name",
    // [Auto-translated] "Default display value for dynamic texts"
    defaultDisplayValue: "Domyślna wartość wyświetlana dla tekstów dynamicznych",
    // [Auto-translated] "Label alignment"
    rateDescriptionLocation: "Wyrównanie etykiety",
    // [Auto-translated] "Cell error message alignment"
    cellErrorLocation: "Wyrównanie komunikatu o błędzie komórki",
    // [Auto-translated] "Enabled"
    enabled: "Włączone",
    // [Auto-translated] "Disabled"
    disabled: "Niepełnosprawny",
    // [Auto-translated] "Inherit"
    inherit: "Odziedziczyć",
    // [Auto-translated] "Clear"
    clear: "Jasny",
    // [Auto-translated] "Set"
    set: "Zbiór",
    // [Auto-translated] "Change"
    change: "Zmieniać",
    // "Close"
    close: "Zamknij",
    // "Delete"
    delete: "Usuń",
    // "Add New"
    addNew: "Dodaj nową",
    // [Auto-translated] "Click to add an item..."
    addItem: "Kliknij, aby dodać element...",
    // [Auto-translated] "Click to remove the item..."
    removeItem: "Kliknij, aby usunąć element...",
    // [Auto-translated] "Add {0}"
    addItemAriaLabel: "Dodaj {0}",
    // [Auto-translated] "Remove {0}"
    removeItemAriaLabel: "Usuń {0}",
    // [Auto-translated] "Drag the item"
    dragItem: "Przeciągnij element",
    // [Auto-translated] "Expand nested choices"
    expandNestedChoices: "Rozwiń zagnieżdżone wybory",
    // [Auto-translated] "Collapse nested choices"
    collapseNestedChoices: "Wybory zagnieżdżone w upadku",
    // [Auto-translated] "Expand nested choices of {0}"
    expandNestedChoicesAriaLabel: "Rozwiń zagnieżdżone wybory {0}",
    // [Auto-translated] "Collapse nested choices of {0}"
    collapseNestedChoicesAriaLabel: "Upadek zagnieżdżonych wyborów {0}",
    // [Auto-translated] "Show description"
    showDescription: "Opis programu",
    // [Auto-translated] "Hide description"
    hideDescription: "Opis ukrycia",
    // "Edit"
    edit: "Edytuj",
    // [Auto-translated] "Done"
    doneEditing: "Gotowy",
    // [Auto-translated] "Value is empty"
    emptyValue: "Wartość jest pusta",
    // "Manual Entry"
    fastEntry: "Szybkie wprowadzanie",
    // "Value '{0}' is not unique"
    fastEntryNonUniqueError: "Wartość \"{0}\" nie jest unikalna",
    // [Auto-translated] "Please limit the number of items from {0} to {1}"
    fastEntryChoicesCountError: "Ogranicz liczbę przedmiotów od {0} do {1}",
    // [Auto-translated] "Please enter at least {0} items"
    fastEntryChoicesMinCountError: "Podaj co najmniej {0} przedmiotów",
    // [Auto-translated] "Enter the list of choice options and their IDs in the following format:\n\nid|option\n\nA choice option ID is not visible to respondents and can be used in conditional rules."
    fastEntryPlaceholder: "Wprowadź listę opcji wyboru i ich identyfikatory w następującym formacie:\n\nid|opcja\n\nIdentyfikator opcji wyboru nie jest widoczny dla respondentów i może być używany w regułach warunkowych.",
    // [Auto-translated] "Please select the action"
    conditionActionEmpty: "Wybierz akcję",
    // [Auto-translated] "Select a question..."
    conditionSelectQuestion: "Wybierz pytanie...",
    // [Auto-translated] "Select a page..."
    conditionSelectPage: "Wybierz stronę...",
    // [Auto-translated] "Select a panel..."
    conditionSelectPanel: "Wybierz panel...",
    // [Auto-translated] "Press ctrl+space to get expression completion hint"
    aceEditorHelp: "Naciśnij ctrl+space, aby uzyskać wskazówkę o ukończeniu wyrażeń",
    // [Auto-translated] "Preview answers before submitting"
    showPreviewBeforeComplete: "Podgląd odpowiedzi przed przesłaniem",
    // [Auto-translated] "Enabled by a condition"
    overridingPropertyPrefix: "Włączone przez warunek",
    // [Auto-translated] "Reset"
    resetToDefaultCaption: "Resetować",
    // "Please enter a value"
    propertyIsEmpty: "Podaj wartość",
    // [Auto-translated] "Please enter a unique value"
    propertyIsNoUnique: "Podaj unikatową wartość",
    // [Auto-translated] "Please enter a unique name"
    propertyNameIsNotUnique: "Podaj unikalną nazwę",
    // "Do not use reserved words: \"item\", \"choice\", \"panel\", \"row\"."
    propertyNameIsIncorrect: "Nie używaj zastrzeżonych słów: \"element\", \"wybór\", \"panel\", \"wiersz\".",
    // [Auto-translated] "No items"
    listIsEmpty: "Brak przedmiotów",
    // [Auto-translated] "No choices"
    "listIsEmpty@choices": "Brak wyboru",
    // [Auto-translated] "No custom rating values"
    "listIsEmpty@rateValues": "Brak niestandardowych wartości ocen",
    // [Auto-translated] "No custom labels"
    "listIsEmpty@customLabels": "Brak indywidualnych etykiet",
    // [Auto-translated] "No areas"
    "listIsEmpty@areas": "Brak obszarów",
    // [Auto-translated] "No columns"
    "listIsEmpty@columns": "Brak kolumn",
    // [Auto-translated] "No layout columns"
    "listIsEmpty@gridLayoutColumns": "Brak kolumn układu",
    // [Auto-translated] "No rows"
    "listIsEmpty@rows": "Bez kłótni",
    // [Auto-translated] "No validation rules"
    "listIsEmpty@validators": "Brak reguł walidacji",
    // [Auto-translated] "No custom variables"
    "listIsEmpty@calculatedValues": "Brak niestandardowych zmiennych",
    // [Auto-translated] "No triggers"
    "listIsEmpty@triggers": "Brak wyzwalaczy",
    // [Auto-translated] "No conditional markup"
    "listIsEmpty@completedHtmlOnCondition": "Brak warunkowego marżowania",
    // [Auto-translated] "No links"
    "listIsEmpty@navigateToUrlOnCondition": "Brak linków",
    // [Auto-translated] "No pages"
    "listIsEmpty@pages": "Brak stron",
    // [Auto-translated] "No sort levels"
    "listIsEmpty@sortCriteria": "Brak poziomów sortowania",
    // [Auto-translated] "No presets"
    "listIsEmpty@filterPresets": "Brak presetów",
    // [Auto-translated] "No fields"
    "listIsEmpty@filterFields": "Brak pól",
    // [Auto-translated] "Add choice"
    "addNew@choices": "Dodaj wybór",
    // [Auto-translated] "Add rating value"
    "addNew@rateValues": "Dodaj wartość ratingową",
    // [Auto-translated] "Add label"
    "addNew@customLabels": "Dodaj etykietę",
    // [Auto-translated] "Add area"
    "addNew@areas": "Dodaj obszar",
    // [Auto-translated] "Add column"
    "addNew@columns": "Dodaj kolumnę",
    // [Auto-translated] "Add row"
    "addNew@rows": "Dodaj wiersz",
    // [Auto-translated] "Add rule"
    "addNew@validators": "Reguła dodawania",
    // [Auto-translated] "Add variable"
    "addNew@calculatedValues": "Dodaj zmienną",
    // [Auto-translated] "Add trigger"
    "addNew@triggers": "Dodaj trigger",
    // [Auto-translated] "Add markup"
    "addNew@completedHtmlOnCondition": "Dodaj znaczniki",
    // [Auto-translated] "Add link"
    "addNew@navigateToUrlOnCondition": "Dodaj link",
    // [Auto-translated] "Add page"
    "addNew@pages": "Dodaj stronę",
    // [Auto-translated] "Add sort level"
    "addNew@sortCriteria": "Dodaj poziom sortowania",
    // [Auto-translated] "Add preset"
    "addNew@filterPresets": "Dodaj preset",
    // [Auto-translated] "Add field"
    "addNew@filterFields": "Dodaj pole",
    // "Value"
    value: "Wartość",
    // "Text"
    text: "Etykieta",
    // [Auto-translated] "Image or video file URL"
    imageLink: "Adres URL obrazu lub pliku wideo",
    // [Auto-translated] "URL"
    url: "URL",
    // "Path to data"
    path: "Path",
    choicesbyurl: {
      // [Auto-translated] "Web service URL"
      url: "Adres URL usługi sieci Web",
      // [Auto-translated] "Get value to store from the following property"
      valueName: "Pobierz wartość do przechowywania z następującej właściwości"
    },
    // "Get value to display from the following property"
    titleName: "Title name",
    // [Auto-translated] "Get file URLs from the following property"
    imageLinkName: "Pobierz adresy URL plików z następującej właściwości",
    // [Auto-translated] "Accept empty response"
    allowEmptyResponse: "Zaakceptuj pustą odpowiedź",
    // [Auto-translated] "Survey Title"
    surveyTitlePlaceholder: "Tytuł ankiety",
    // [Auto-translated] "Page {num}"
    pageTitlePlaceholder: "Strona {num}",
    // [Auto-translated] "Panel Title"
    panelTitlePlaceholder: "Tytuł panelu",
    // [Auto-translated] "Start Page"
    startPageTitlePlaceholder: "Strona startowa",
    // [Auto-translated] "Description"
    descriptionPlaceholder: "Opis",
    // [Auto-translated] "Description"
    surveyDescriptionPlaceholder: "Opis",
    // [Auto-translated] "Description"
    pageDescriptionPlaceholder: "Opis",
    // [Auto-translated] "Wrap choices"
    textWrapEnabled: "Opcje zawijania",
    // "Enable the \"Other\" option"
    showOtherItem: "Czy możliwa własna odpowiedź",
    // "Rename the \"Other\" option"
    otherText: "Other item text",
    // [Auto-translated] "Enable the \"None\" option"
    showNoneItem: "Włącz opcję \"Brak\"",
    // [Auto-translated] "Enable the \"Refuse to Answer\" option"
    showRefuseItem: "Włącz opcję \"Nie odpowiadaj\"",
    // [Auto-translated] "Enable the \"Don't Know\" option"
    showDontKnowItem: "Włącz opcję \"Nie wiem\"",
    // [Auto-translated] "Rename the \"None\" option"
    noneText: "Zmień nazwę opcji \"Brak\"",
    // [Auto-translated] "Enable the \"Select All\" option"
    showSelectAllItem: "Włącz opcję \"Zaznacz wszystko\"",
    // [Auto-translated] "Rename the \"Select All\" option"
    selectAllText: "Zmień nazwę opcji \"Zaznacz wszystko\"",
    // [Auto-translated] "Minimum value for auto-generated items"
    choicesMin: "Minimalna wartość dla automatycznie wygenerowanych elementów",
    // [Auto-translated] "Maximum value for auto-generated items"
    choicesMax: "Maksymalna wartość dla automatycznie wygenerowanych elementów",
    // [Auto-translated] "Step value for auto-generated items"
    choicesStep: "Wartość kroku dla elementów generowanych automatycznie",
    // "Name"
    name: "Nazwa",
    // "Title"
    title: "Etykieta",
    // "Cell input type"
    cellType: "Typ komórki",
    // "Column count"
    colCount: "Liczba kolumn",
    // "Choice order"
    choicesOrder: "Kolejność odpowiedzi",
    // [Auto-translated] "Allow custom choices"
    allowCustomChoices: "Zezwalaj na niestandardowe wybory",
    // [Auto-translated] "\"Create Custom Choice\" command text"
    createCustomChoiceText: "Tekst polecenia \"Create Custom Choice\"",
    // "Visible"
    visible: "Czy widoczne?",
    // "Required"
    isRequired: "Czy wymagalne?",
    // [Auto-translated] "Require a positive answer"
    requireTrue: "Wymagaj odpowiedzi pozytywnej",
    // [Auto-translated] "Mark as required"
    markRequired: "Oznacz jako wymagane",
    // [Auto-translated] "Remove the required mark"
    removeRequiredMark: "Usuń wymagany znacznik",
    // [Auto-translated] "Require an answer in each row"
    eachRowRequired: "Wymagaj odpowiedzi w każdym wierszu",
    // [Auto-translated] "Prevent duplicate responses in rows"
    eachRowUnique: "Zapobieganie zduplikowanym odpowiedziom w wierszach",
    // "Error message for required questions"
    requiredErrorText: "Komunikat o błędzie \"Wymagane\"",
    // [Auto-translated] "Error message when Yes is required"
    requireTrueErrorText: "Komunikat o błędzie, gdy wymagane jest \"Tak\"",
    // "Display the question on a new line"
    startWithNewLine: "Czy rozpoczyna się nową linią?",
    // "Rows"
    rows: "Liczba wierszy",
    // [Auto-translated] "Columns"
    cols: "Kolumny",
    // "Placeholder text within input field"
    placeholder: "Input place holder",
    // [Auto-translated] "Show preview area"
    showPreview: "Obszar podglądowy pokazu",
    // [Auto-translated] "Store file content in JSON result as text"
    storeDataAsText: "Przechowuj zawartość pliku w wyniku JSON jako tekst",
    // "Maximum file size (in bytes)"
    maxSize: "Maximum file size in bytes",
    // [Auto-translated] "Maximum number of files"
    maxFiles: "Maksymalna liczba plików",
    // [Auto-translated] "Initial number of rows"
    rowCount: "Początkowa liczba wierszy",
    // [Auto-translated] "Rows per page"
    pageSize: "Wiersze na stronę",
    // [Auto-translated] "Allow users to sort rows"
    allowSort: "Pozwól użytkownikom na sortowanie wierszy",
    // [Auto-translated] "Maximum sort levels"
    maxSortLevel: "Maksymalne poziomy sortowania",
    // [Auto-translated] "Default sort order"
    sortCriteria: "Domyślna kolejność sortowania",
    // [Auto-translated] "Show sort bar"
    showSortBar: "Pasek sortowania pokaż",
    // [Auto-translated] "Columns layout"
    columnLayout: "Układ kolumn",
    // [Auto-translated] "\"Add Row\" button alignment"
    addRowButtonLocation: "Wyrównanie przycisku \"Dodaj wiersz\"",
    // [Auto-translated] "Transpose rows to columns"
    transposeData: "Transponowanie wierszy do kolumn",
    // "\"Add Row\" button text"
    addRowText: "Add row button text",
    // "\"Remove Row\" button text"
    removeRowText: "Remove row button text",
    // [Auto-translated] "Input field title pattern"
    singleInputTitleTemplate: "Wzorzec tytułu pola wejściowego",
    // [Auto-translated] "Minimum rating value"
    rateMin: "Minimalna wartość oceny",
    // [Auto-translated] "Maximum rating value"
    rateMax: "Maksymalna wartość oceny",
    // [Auto-translated] "Step value"
    rateStep: "Wartość kroku",
    // "Minimum value label"
    minRateDescription: "Opis najniższej oceny",
    // "Maximum value label"
    maxRateDescription: "Opis najwyższej oceny",
    // [Auto-translated] "Input type"
    inputType: "Typ wejścia",
    // "Default Answer"
    defaultValue: "Default value",
    // [Auto-translated] "Default texts"
    cellsDefaultRow: "Teksty domyślne",
    // [Auto-translated] "Maximum character limit"
    maxLength: "Maksymalny limit znaków",
    // [Auto-translated] "and"
    and: "i",
    // [Auto-translated] "or"
    or: "lub",
    // [Auto-translated] "Remove"
    remove: "Usunąć",
    // [Auto-translated] "Add Condition"
    addCondition: "Dodaj warunek",
    // [Auto-translated] "Select a question to start configuring conditions."
    emptyLogicPopupMessage: "Wybierz pytanie, aby rozpocząć konfigurowanie warunków.",
    // [Auto-translated] "If"
    if: "Jeśli",
    // [Auto-translated] "then"
    then: "wtedy",
    // [Auto-translated] "Target question"
    setToName: "Pytanie docelowe",
    // [Auto-translated] "Question to copy answer from"
    fromName: "Pytanie, z którego należy skopiować odpowiedź",
    // [Auto-translated] "Question to skip to"
    gotoName: "Pytanie, do którego należy przejść",
    // [Auto-translated] "Rule is incorrect"
    ruleIsNotSet: "Reguła jest nieprawidłowa",
    // [Auto-translated] "Add to the survey results"
    includeIntoResult: "Dodaj do wyników ankiety",
    // [Auto-translated] "Calculate only on survey completion"
    calculateOnComplete: "Obliczaj tylko po zakończeniu badania",
    // "Make the title and description visible"
    showTitle: "Pokaż/ukryj tytuł",
    // "Select a survey language"
    locale: "Domyślny język",
    // [Auto-translated] "Select device type"
    simulator: "Wybierz typ urządzenia",
    // [Auto-translated] "Switch to landscape orientation"
    landscapeOrientation: "Przełączanie na orientację poziomą",
    // [Auto-translated] "Switch to portrait orientation"
    portraitOrientation: "Przełączanie na orientację pionową",
    // "Clear hidden question values"
    clearInvisibleValues: "Usuń niewidoczne odpowiedzi",
    // "Limit to one response"
    cookieName: "Cookie name (to disable run survey two times locally)",
    // "Auto-save survey progress on page change"
    partialSendEnabled: "Send survey results on page next",
    // "Save the \"Other\" option value as a separate property"
    storeOthersAsComment: "Store 'others' value in separate field",
    // [Auto-translated] "Show page titles"
    showPageTitles: "Tytuły stron programu",
    // [Auto-translated] "Show page numbers"
    showPageNumbers: "Pokazuj numery stron",
    // "\"Previous Page\" button text"
    pagePrevText: "Page previous button text",
    // "\"Next Page\" button text"
    pageNextText: "Page next button text",
    // "\"Complete Survey\" button text"
    completeText: "Complete button text",
    // [Auto-translated] "\"Preview Answers\" button text"
    previewText: "Tekst przycisku \"Podglądaj odpowiedzi\"",
    // [Auto-translated] "Show the preview page in navigation"
    showPreviewInNavigation: "Pokaż stronę podglądu w nawigacji",
    // [Auto-translated] "Preview page title in navigation"
    previewNavigationTitle: "Podgląd tytułu strony w nawigacji",
    // [Auto-translated] "\"Edit Answer\" button text"
    editText: "Tekst przycisku \"Edytuj odpowiedź\"",
    // "\"Start Survey\" button text"
    startSurveyText: "Start button text",
    // "Show navigation buttons"
    showNavigationButtons: "Show navigation buttons (default navigation)",
    // [Auto-translated] "Navigation buttons alignment"
    navigationButtonsLocation: "Wyrównanie przycisków nawigacyjnych",
    // "Show the \"Previous Page\" button"
    showPrevButton: "Show previous button (user may return on previous page)",
    // "First page is a start page"
    firstPageIsStartPage: "The first page in the survey is a started page.",
    // "Show the \"Thank You\" page"
    showCompletePage: "Show the completed page at the end (completedHtml)",
    // "Auto-advance to the next page"
    autoAdvanceEnabled: "On answering all questions, go to the next page automatically",
    // [Auto-translated] "Complete the survey automatically"
    autoAdvanceAllowComplete: "Wypełnij ankietę automatycznie",
    // "Show the progress bar"
    showProgressBar: "Show progress bar",
    // [Auto-translated] "Progress bar alignment"
    progressBarLocation: "Wyrównanie paska postępu",
    // "Question title alignment"
    questionTitleLocation: "Question title location",
    // "Question title width"
    questionTitleWidth: "Szerokość tytułu pytania",
    // "Required symbol(s)"
    requiredMark: "The question required symbol(s)",
    // [Auto-translated] "Question title template, default is: '{no}. {require} {title}'"
    questionTitleTemplate: "Szablon tytułu pytania, domyślnie to: '{no}. {wymaga} {tytuł}'",
    // "Error message alignment"
    questionErrorLocation: "Question error location",
    // "Focus first question on a new page"
    autoFocusFirstQuestion: "Focus first question on changing the page",
    // [Auto-translated] "Enable choice shortcuts"
    choiceShortcutsEnabled: "Włącz skróty wyboru",
    // [Auto-translated] "Show formatting toolbar"
    toolbarVisibility: "Pokaż pasek narzędzi formatowania",
    // [Auto-translated] "Show keyboard hints"
    showKeyboardHints: "Pokaż wskazówki klawiatury",
    // "Question order"
    questionOrder: "Elements order on the page",
    // "Time limit to complete the survey"
    timeLimit: "Maximum time to finish the survey",
    // "Time limit to complete one page"
    timeLimitPerPage: "Maximum time to finish a page in the survey",
    // [Auto-translated] "Use a timer"
    showTimer: "Korzystanie z minutnika",
    // "Timer alignment"
    timerLocation: "Show timer panel",
    // "Timer mode"
    timerInfoMode: "Show timer panel mode",
    // "Enable entry addition"
    allowAddPanel: "Allow adding a panel",
    // "Enable entry removal"
    allowRemovePanel: "Allow removing the panel",
    // "\"Add Entry\" button text"
    addPanelText: "Adding panel text",
    // "\"Remove Entry\" button text"
    removePanelText: "Removing panel text",
    // [Auto-translated] "Show all elements on one page"
    isSinglePage: "Pokaż wszystkie elementy na jednej stronie",
    // [Auto-translated] "HTML markup"
    html: "Znaczniki HTML",
    // [Auto-translated] "Answer"
    setValue: "Odpowiedź",
    // [Auto-translated] "Storage format"
    dataFormat: "Format przechowywania",
    // [Auto-translated] "Enable row addition"
    allowAddRows: "Włącz dodawanie wierszy",
    // [Auto-translated] "Enable row removal"
    allowRemoveRows: "Włącz usuwanie wierszy",
    // [Auto-translated] "Enable row reordering"
    allowRowReorder: "Włącz zmianę kolejności wierszy",
    // [Auto-translated] "Does not apply if you specify the exact display area width or height."
    responsiveImageSizeHelp: "Nie ma zastosowania, jeśli określisz dokładną szerokość lub wysokość obszaru wyświetlania.",
    // [Auto-translated] "Minimum display area width"
    minImageWidth: "Minimalna szerokość obszaru wyświetlania",
    // [Auto-translated] "Maximum display area width"
    maxImageWidth: "Maksymalna szerokość obszaru wyświetlania",
    // [Auto-translated] "Minimum display area height"
    minImageHeight: "Minimalna wysokość obszaru wyświetlania",
    // [Auto-translated] "Maximum display area height"
    maxImageHeight: "Maksymalna wysokość obszaru wyświetlania",
    // [Auto-translated] "Minimum value"
    minValue: "Wartość minimalna",
    // [Auto-translated] "Maximum value"
    maxValue: "Wartość maksymalna",
    // [Auto-translated] "Case insensitive"
    caseInsensitive: "Bez uwzględniania wielkości liter",
    // [Auto-translated] "Minimum length (in characters)"
    minLength: "Minimalna długość (w znakach)",
    // [Auto-translated] "Allow digits"
    allowDigits: "Zezwalaj na cyfry",
    // [Auto-translated] "Minimum count"
    minCount: "Minimalna liczba",
    // [Auto-translated] "Maximum count"
    maxCount: "Maksymalna liczba",
    // [Auto-translated] "Regular expression"
    regex: "Wyrażenie regularne",
    surveyvalidator: {
      // [Auto-translated] "Notification message for invalid input"
      text: "Powiadomienie o nieprawidłowym wejściu",
      // [Auto-translated] "Valid when"
      expression: "Ważne, gdy",
      // [Auto-translated] "Notification type"
      notificationType: "Typ powiadomienia",
      // [Auto-translated] "Maximum length (in characters)"
      maxLength: "Maksymalna długość (w znakach)"
    },
    // [Auto-translated] "Total row header"
    totalText: "Nagłówek wiersza sumy",
    // [Auto-translated] "Aggregation method"
    totalType: "Metoda agregacji",
    // [Auto-translated] "Total value expression"
    totalExpression: "Wyrażenie wartości sumy",
    // [Auto-translated] "Total value display format"
    totalDisplayStyle: "Format wyświetlania wartości całkowitej",
    // [Auto-translated] "Currency"
    totalCurrency: "Waluta",
    // [Auto-translated] "Formatted string"
    totalFormat: "Sformatowany ciąg znaków",
    // [Auto-translated] "Survey logo"
    logo: "Logo ankiety",
    // [Auto-translated] "Survey layout"
    questionsOnPageMode: "Układ ankiety",
    // [Auto-translated] "Restrict answer length"
    maxTextLength: "Ogranicz długość odpowiedzi",
    // [Auto-translated] "Restrict comment length"
    maxCommentLength: "Ogranicz długość komentarza",
    // [Auto-translated] "Comment area height (in lines)"
    commentAreaRows: "Wysokość obszaru komentarza (w wierszach)",
    // [Auto-translated] "Auto-expand text areas"
    autoGrowComment: "Automatyczne rozwijanie obszarów tekstowych",
    // [Auto-translated] "Allow users to resize text areas"
    allowResizeComment: "Zezwalaj użytkownikom na zmianę rozmiaru obszarów tekstu",
    // "Update input field values"
    textUpdateMode: "Aktualizowanie wartości pytania tekstowego",
    // [Auto-translated] "Input mask type"
    maskType: "Typ maski wprowadzania",
    // [Auto-translated] "Set focus on the first invalid answer"
    autoFocusFirstError: "Ustaw fokus na pierwszej nieprawidłowej odpowiedzi",
    // [Auto-translated] "Run validation"
    checkErrorsMode: "Sprawdzanie poprawności uruchamiania",
    // [Auto-translated] "Validate empty fields on lost focus"
    validateVisitedEmptyFields: "Weryfikowanie pustych pól w przypadku utraty fokusu",
    // [Auto-translated] "Redirect to an external link after submission"
    navigateToUrl: "Przekieruj do linku zewnętrznego po przesłaniu",
    // [Auto-translated] "Dynamic external link"
    navigateToUrlOnCondition: "Dynamiczny link zewnętrzny",
    // [Auto-translated] "Markup to show if the user already filled out this survey"
    completedBeforeHtml: "Znaczniki, aby pokazać, czy użytkownik już wypełnił tę ankietę",
    // [Auto-translated] "\"Thank You\" page markup"
    completedHtml: "Znacznik strony \"Dziękujemy\"",
    // [Auto-translated] "Dynamic \"Thank You\" page markup"
    completedHtmlOnCondition: "Dynamiczne znaczniki strony z podziękowaniem",
    // [Auto-translated] "Markup to show while survey model is loading"
    loadingHtml: "Znaczniki do pokazania podczas ładowania modelu ankiety",
    // [Auto-translated] "Comment area text"
    commentText: "Tekst w obszarze komentarza",
    // [Auto-translated] "Autocomplete type"
    autocomplete: "Typ autouzupełniania",
    // "Label for \"True\""
    labelTrue: "Etykieta \"prawdziwa\"",
    // "Label for \"False\""
    labelFalse: "Etykieta \"Fałsz\"",
    // "Show the Clear button"
    allowClear: "Pokaż przycisk Wyczyść",
    // [Auto-translated] "Search mode"
    searchMode: "Tryb wyszukiwania",
    // [Auto-translated] "Display format"
    displayStyle: "Format wyświetlania",
    // [Auto-translated] "Formatted string"
    format: "Sformatowany ciąg znaków",
    // [Auto-translated] "Maximum fractional digits"
    maximumFractionDigits: "Maksymalna liczba cyfr ułamkowych",
    // [Auto-translated] "Minimum fractional digits"
    minimumFractionDigits: "Minimalne cyfry ułamkowe",
    // [Auto-translated] "Display grouping separators"
    useGrouping: "Wyświetlanie separatorów grupujących",
    // [Auto-translated] "Enable multiple file upload"
    allowMultiple: "Włącz przesyłanie wielu plików",
    // [Auto-translated] "Preview uploaded images"
    allowImagesPreview: "Podgląd przesłanych obrazów",
    // [Auto-translated] "Accepted file categories"
    acceptedCategories: "Akceptowane kategorie plików",
    // [Auto-translated] "Additional file extensions"
    acceptedTypes: "Dodatkowe rozszerzenia plików",
    // [Auto-translated] "Wait for upload to complete"
    waitForUpload: "Poczekaj na zakończenie przesyłania",
    // [Auto-translated] "Row details alignment"
    detailPanelMode: "Wyrównanie szczegółów wiersza",
    // [Auto-translated] "Minimum number of rows"
    minRowCount: "Minimalna liczba wierszy",
    // [Auto-translated] "Maximum number of rows"
    maxRowCount: "Maksymalna liczba wierszy",
    // [Auto-translated] "Row count expression"
    rowCountExpression: "Wyrażenie o liczbie wierszy",
    // "Confirm row removal"
    confirmDelete: "Potwierdź usunięcie wiersza",
    // [Auto-translated] "Confirmation message"
    confirmDeleteText: "Komunikat potwierdzenia",
    // [Auto-translated] "Initial number of entries"
    panelCount: "Początkowa liczba wpisów",
    // [Auto-translated] "Minimum number of entries"
    minPanelCount: "Minimalna liczba zgłoszeń",
    // [Auto-translated] "Maximum number of entries"
    maxPanelCount: "Maksymalna liczba wpisów",
    // [Auto-translated] "Entry count expression"
    panelCountExpression: "Wyrażenie liczby wpisów",
    // [Auto-translated] "Initial entry state"
    panelsState: "Początkowy stan wpisu",
    // [Auto-translated] "\"Previous Entry\" button text"
    prevPanelText: "Tekst przycisku \"Poprzedni wpis\"",
    // [Auto-translated] "\"Next Entry\" button text"
    nextPanelText: "Tekst przycisku \"Następny wpis\"",
    // [Auto-translated] "\"Remove Entry\" button alignment"
    removePanelButtonLocation: "Wyrównanie przycisku \"Usuń wpis\"",
    // [Auto-translated] "Hide the question if it has no rows"
    hideIfRowsEmpty: "Ukryj pytanie, jeśli nie ma wierszy",
    // [Auto-translated] "Hide columns if there are no rows"
    hideColumnsIfEmpty: "Ukryj kolumny, jeśli nie ma wierszy",
    // [Auto-translated] "Custom rating values"
    rateValues: "Niestandardowe wartości ocen",
    // [Auto-translated] "Rating count"
    rateCount: "Liczba ocen",
    // [Auto-translated] "Rating configuration"
    autoGenerate: "Konfiguracja oceny",
    slider: {
      // [Auto-translated] "Min value"
      min: "Wartość minimalna",
      // [Auto-translated] "Max value"
      max: "Wartość maksymalna",
      // [Auto-translated] "Step value"
      step: "Wartość kroku",
      // [Auto-translated] "Show scale labels"
      showLabels: "Pokazywanie etykiet skali",
      // [Auto-translated] "Show tooltips"
      tooltipVisibility: "Pokaż podpowiedzi",
      // [Auto-translated] "Allow thumb crossing"
      allowSwap: "Zezwalaj na krzyżowanie kciuka",
      // [Auto-translated] "Number of auto-generated labels"
      labelCount: "Liczba automatycznie wygenerowanych etykiet",
      // [Auto-translated] "Min value expression"
      minValueExpression: "Wyrażenie wartości minimalnej",
      // [Auto-translated] "Max value expression"
      maxValueExpression: "Wyrażenie wartości maksymalnej",
      // [Auto-translated] "Scale labels configuration"
      autoGenerate: "Konfiguracja etykiet skalowania",
      // [Auto-translated] "Slider type"
      sliderType: "Typ suwaka",
      // [Auto-translated] "Min range length"
      minRangeLength: "Minimalna długość zakresu",
      // [Auto-translated] "Max range length"
      maxRangeLength: "Maksymalna długość zasięgu",
      // [Auto-translated] "Custom labels"
      customLabels: "Etykiety niestandardowe",
      // [Auto-translated] "Label format"
      labelFormat: "Format etykiety",
      // [Auto-translated] "Tooltip format"
      tooltipFormat: "Format podpowiedzi"
    },
    imagemap: {
      // [Auto-translated] "Image URL"
      imageLink: "URL obrazu",
      // [Auto-translated] "Areas"
      areas: "Obszary",
      // [Auto-translated] "Allow multiple selections"
      multiSelect: "Pozwól na wielokrotne wybory",
      // [Auto-translated] "Value property name"
      valuePropertyName: "Nazwa nieruchomości wartościowej",
      // [Auto-translated] "Shape"
      shape: "Kształt",
      // [Auto-translated] "Idle fill color"
      idleFillColor: "Kolor wypełnienia bezczynnego",
      // [Auto-translated] "Idle stroke color"
      idleStrokeColor: "Kolor pociągnięcia jałowego",
      // [Auto-translated] "Idle stroke width"
      idleStrokeWidth: "Szerokość suwu biegu jałowego",
      // [Auto-translated] "Hover fill color"
      hoverFillColor: "Kolor wypełniający kursorem wiorem",
      // [Auto-translated] "Hover stroke color"
      hoverStrokeColor: "Kolor pociągnięcia kursorem",
      // [Auto-translated] "Hover stroke width"
      hoverStrokeWidth: "Szerokość ruchu kursorem",
      // [Auto-translated] "Selected fill color"
      selectedFillColor: "Wybrany kolor wypełnienia",
      // [Auto-translated] "Selected stroke color"
      selectedStrokeColor: "Wybrany kolor kreski",
      // [Auto-translated] "Selected stroke width"
      selectedStrokeWidth: "Wybrana szerokość kreski",
      // [Auto-translated] "Maximum selected areas"
      maxSelectedAreas: "Maksymalna liczba wybranych obszarów",
      // [Auto-translated] "Minimum selected areas"
      minSelectedAreas: "Minimalne wybrane obszary"
    },
    imagemaparea: {
      // [Auto-translated] "Value"
      value: "Wartość",
      // [Auto-translated] "Shape"
      shape: "Kształt",
      // [Auto-translated] "Coordinates"
      coords: "Współrzędne",
      // [Auto-translated] "Idle fill color"
      idleFillColor: "Kolor wypełnienia bezczynnego",
      // [Auto-translated] "Idle stroke color"
      idleStrokeColor: "Kolor pociągnięcia jałowego",
      // [Auto-translated] "Idle stroke width"
      idleStrokeWidth: "Szerokość suwu biegu jałowego",
      // [Auto-translated] "Hover fill color"
      hoverFillColor: "Kolor wypełniający kursorem wiorem",
      // [Auto-translated] "Hover stroke color"
      hoverStrokeColor: "Kolor pociągnięcia kursorem",
      // [Auto-translated] "Hover stroke width"
      hoverStrokeWidth: "Szerokość ruchu kursorem",
      // [Auto-translated] "Selected fill color"
      selectedFillColor: "Wybrany kolor wypełnienia",
      // [Auto-translated] "Selected stroke color"
      selectedStrokeColor: "Wybrany kolor kreski",
      // [Auto-translated] "Selected stroke width"
      selectedStrokeWidth: "Wybrana szerokość kreski"
    },
    file: {
      // [Auto-translated] "Image height"
      imageHeight: "Wysokość obrazu",
      // [Auto-translated] "Image width"
      imageWidth: "Szerokość obrazu",
      // [Auto-translated] "Confirm file deletion"
      confirmDelete: "Potwierdź usunięcie pliku"
    },
    // [Auto-translated] "Hide the question if it has no choices"
    hideIfChoicesEmpty: "Ukryj pytanie, jeśli nie ma opcji",
    // "Minimum width"
    minWidth: "Minimalna szerokość (w wartościach akceptowanych przez CSS)",
    // "Maximum width"
    maxWidth: "Maksymalna szerokość (w wartościach akceptowanych przez CSS)",
    // "Width"
    width: "Szerokość (w wartościach akceptowanych przez CSS)",
    // [Auto-translated] "Show column headers"
    showHeader: "Pokaż nagłówki kolumn",
    // [Auto-translated] "Show horizontal scrollbar"
    horizontalScroll: "Pokaż poziomy pasek przewijania",
    // [Auto-translated] "Minimum column width"
    columnMinWidth: "Minimalna szerokość kolumny",
    // [Auto-translated] "Row header width"
    rowTitleWidth: "Szerokość nagłówka wiersza",
    // "Value to store when \"True\" is selected"
    valueTrue: "\"Prawdziwa\" wartość",
    // "Value to store when \"False\" is selected"
    valueFalse: "Wartość \"False\"",
    // "\"Value is below minimum\" error message"
    minErrorText: "Komunikat o błędzie \"Wartość jest niższa niż minimalna\"",
    // "\"Value exceeds maximum\" error message"
    maxErrorText: "Komunikat o błędzie \"Wartość przekracza maksimum\"",
    // [Auto-translated] "\"Value does not match step size\" error message"
    stepErrorText: "Komunikat błędu \"Wartość nie zgadza się z rozmiarem kroku\"",
    // "\"Empty comment\" error message"
    otherErrorText: "Komunikat o błędzie \"Pusty komentarz\"",
    // "Error message for duplicate responses"
    keyDuplicationError: "Komunikat o błędzie \"Nieunikalna wartość klucza\"",
    // [Auto-translated] "Minimum choices to select"
    minSelectedChoices: "Minimalne opcje do wyboru",
    // [Auto-translated] "Maximum choices to select"
    maxSelectedChoices: "Maksymalna liczba wyborów do wyboru",
    // [Auto-translated] "Logo width"
    logoWidth: "Szerokość logo",
    // [Auto-translated] "Logo height"
    logoHeight: "Wysokość logo",
    // "Read-only"
    readOnly: "Tylko do odczytu",
    // [Auto-translated] "Read-only mode"
    readOnlyMode: "Tryb tylko do odczytu",
    // [Auto-translated] "Disable the read-only mode if"
    enableIf: "Wyłącz tryb tylko do odczytu, jeśli",
    // "\"No rows\" message"
    noRowsText: "Komunikat \"Brak wierszy\"",
    // [Auto-translated] "Separate special choices"
    separateSpecialChoices: "Oddzielne wybory specjalne",
    // [Auto-translated] "Copy choices from the following question"
    choicesFromQuestion: "Kopiowanie opcji z następującego pytania",
    // [Auto-translated] "Which choice options to copy"
    choicesFromQuestionMode: "Które opcje wyboru należy skopiować",
    // [Auto-translated] "Use values from the following matrix column or panel question as choice IDs"
    choiceValuesFromQuestion: "Użyj wartości z poniższego pytania typu matrix, kolumna lub pytanie panelowe jako identyfikatory wyborów",
    // [Auto-translated] "Use values from the following matrix column or panel question as choice texts"
    choiceTextsFromQuestion: "Użyj wartości z poniższego pytania macierzowego, kolumnowego lub panelowego jako tekstów wyboru",
    // [Auto-translated] "Display page titles in the progress bar"
    progressBarShowPageTitles: "Wyświetlanie tytułów stron na pasku postępu",
    // [Auto-translated] "Display navigation text in the progress bar"
    progressBarShowNavigationText: "Wyświetlaj tekst nawigacji na pasku postępu",
    // [Auto-translated] "Navigation text alignment"
    progressBarNavigationTextLocation: "Wyrównanie tekstu nawigacyjnego",
    // [Auto-translated] "Display page numbers in the progress bar"
    progressBarShowPageNumbers: "Wyświetlanie numerów stron na pasku postępu",
    // [Auto-translated] "Add a comment box"
    showCommentArea: "Dodawanie pola komentarza",
    // [Auto-translated] "Placeholder text for the comment box"
    commentPlaceholder: "Tekst zastępczy dla pola komentarza",
    // [Auto-translated] "Show the labels as extreme values"
    displayRateDescriptionsAsExtremeItems: "Pokazywanie etykiet jako wartości skrajnych",
    // [Auto-translated] "Row order"
    rowOrder: "Kolejność wierszy",
    // [Auto-translated] "Nested column count"
    columnColCount: "Liczba kolumn zagnieżdżonych",
    // [Auto-translated] "Correct Answer"
    correctAnswer: "Prawidłowa odpowiedź",
    // [Auto-translated] "Default Values"
    defaultPanelValue: "Wartości domyślne",
    // [Auto-translated] "Cell Texts"
    cells: "Teksty komórek",
    // [Auto-translated] "Select a file or paste a file link..."
    fileInputPlaceholder: "Wybierz plik lub wklej link do pliku...",
    // "Prevent duplicate responses in the following column"
    keyName: "Kolumna klucza",
    itemvalue: {
      // [Auto-translated] "Make the option visible if"
      visibleIf: "Uwidocznij opcję, jeśli",
      // [Auto-translated] "Make the option selectable if"
      enableIf: "Spraw, aby opcja była wybieralna, jeśli"
    },
    "itemvalue@rows": {
      // [Auto-translated] "Make the row visible if"
      visibleIf: "Uwidocznij wiersz, jeśli",
      // [Auto-translated] "Make the row editable if"
      enableIf: "Umożliwia edycję wiersza, jeśli"
    },
    imageitemvalue: {
      // "Alt text"
      text: "Tekst alternatywny"
    },
    // [Auto-translated] "Logo alignment"
    logoPosition: "Wyrównanie logo",
    // [Auto-translated] "Preview mode"
    previewMode: "Tryb podglądu",
    // [Auto-translated] "Enable grid layout"
    gridLayoutEnabled: "Włączanie układu siatki",
    // [Auto-translated] "Grid columns"
    gridLayoutColumns: "Kolumny siatki",
    // [Auto-translated] "Mask settings"
    maskSettings: "Ustawienia maski",
    // [Auto-translated] "Row details error message alignment"
    detailErrorLocation: "Wyrównanie komunikatu o błędzie szczegółów wiersza",
    // Creator tabs
    tabs: {
      // "General"
      general: "Ogólne",
      // "HTML Editor"
      html: "Html Editor",
      // "Columns"
      columns: "Kolumny",
      // "Rows"
      rows: "Wiersze",
      // [Auto-translated] "Entries"
      entries: "Zgłoszenia",
      // "Choice Options"
      choices: "Odpowiedzi",
      // [Auto-translated] "Items"
      items: "Elementy",
      // "Visible If"
      visibleIf: "Widoczne jeśli",
      // "Editable If"
      enableIf: "Enable If",
      // [Auto-translated] "Required If"
      requiredIf: "Wymagane, jeśli",
      // "Rating Values"
      rateValues: "Wartość oceny",
      // [Auto-translated] "Slider Settings"
      sliderSettings: "Ustawienia suwaka",
      // [Auto-translated] "Filter Settings"
      filterSettings: "Ustawienia filtra",
      // [Auto-translated] "Filter Presets"
      filterPresets: "Presety filtrów",
      // "Choices from a Web Service"
      choicesByUrl: "Odpowiedzi z webserwisu",
      // [Auto-translated] "Numbering"
      numbering: "Numerowanie",
      // [Auto-translated] "Validators"
      validators: "Walidatory",
      // [Auto-translated] "Navigation"
      navigation: "Nawigacja",
      // "Question Settings"
      question: "Question",
      // [Auto-translated] "Pages"
      pages: "Stron",
      // [Auto-translated] "Regional Formats"
      regionalFormat: "Formaty regionalne",
      // "Quiz Mode"
      timer: "Timer/Quiz",
      // [Auto-translated] "Calculated Values"
      calculatedValues: "Obliczone wartości",
      // [Auto-translated] "Triggers"
      triggers: "Wyzwalacze",
      // "Title template"
      templateTitle: "Template title",
      // [Auto-translated] "Totals"
      totals: "Sumy",
      // "Conditions"
      logic: "Logika",
      // [Auto-translated] "Input Mask Settings"
      mask: "Ustawienia maski wprowadzania",
      layout: {
        // [Auto-translated] "Panel Layout"
        panel: "Układ panelu",
        // [Auto-translated] "Layout"
        question: "Układ",
        // [Auto-translated] "Layout"
        base: "Układ"
      },
      // [Auto-translated] "Data"
      data: "Dane",
      // [Auto-translated] "Validation"
      validation: "Walidacja",
      // [Auto-translated] "Individual Cell Texts"
      cells: "Teksty poszczególnych komórek",
      // [Auto-translated] "\"Thank You\" Page"
      showOnCompleted: "Strona z podziękowaniami",
      // [Auto-translated] "Logo in the Survey Header"
      logo: "Logo w nagłówku ankiety",
      // [Auto-translated] "Expression"
      expression: "Wyrażenie",
      // [Auto-translated] "Question Settings"
      questionSettings: "Ustawienia pytań",
      // "Header"
      header: "Nagłówek",
      // "Background"
      background: "Tło",
      // "Appearance"
      appearance: "Wygląd",
      // [Auto-translated] "Accent colors"
      accentColors: "Akcenty kolorystyczne",
      // [Auto-translated] "Surface background"
      surfaceBackground: "Tło powierzchni",
      // [Auto-translated] "Scaling"
      scaling: "Skalowanie",
      // [Auto-translated] "Others"
      others: "Inni"
    },
    // [Auto-translated] "Items"
    items: "Przedmioty",
    // [Auto-translated] "Make choices visible if"
    choicesVisibleIf: "Uwidocznij wybory, jeśli",
    // [Auto-translated] "Make choices selectable if"
    choicesEnableIf: "Dokonaj wyboru opcji, jeśli",
    // [Auto-translated] "Increase the inner indent"
    innerIndent: "Zwiększ wcięcie wewnętrzne",
    // [Auto-translated] "Use answers from the last entry as default"
    copyDefaultValueFromLastEntry: "Domyślnie używaj odpowiedzi z ostatniego wpisu",
    // [Auto-translated] "Type expression here..."
    emptyExpressionPlaceHolder: "Wpisz wyrażenie tutaj...",
    // [Auto-translated] "Clear hidden question values"
    clearIfInvisible: "Wyczyść ukryte wartości pytań",
    // [Auto-translated] "Store values in the following property"
    valuePropertyName: "Przechowuj wartości w następującej właściwości",
    // [Auto-translated] "Enable search-as-you-type"
    searchEnabled: "Włącz wyszukiwanie podczas pisania",
    // [Auto-translated] "Hide selected items"
    hideSelectedItems: "Ukrywanie zaznaczonych elementów",
    // [Auto-translated] "Collapse the dropdown upon selection"
    closeOnSelect: "Zwiń listę rozwijaną po wybraniu",
    // [Auto-translated] "Vertical alignment within cells"
    verticalAlign: "Wyrównanie pionowe w komórkach",
    // [Auto-translated] "Alternate row colors"
    alternateRows: "Alternatywne kolory wierszy",
    // [Auto-translated] "Make columns visible if"
    columnsVisibleIf: "Uwidocznij kolumny, jeśli",
    // [Auto-translated] "Make rows visible if"
    rowsVisibleIf: "Uwidocznij wiersze, jeśli",
    // [Auto-translated] "Placeholder text for the comment box"
    otherPlaceholder: "Tekst zastępczy dla pola komentarza",
    // [Auto-translated] "Placeholder text for Local file"
    filePlaceholder: "Tekst zastępczy dla pliku lokalnego",
    // [Auto-translated] "Placeholder text for Camera"
    photoPlaceholder: "Tekst zastępczy dla aparatu",
    // [Auto-translated] "Placeholder text for Local file or Camera"
    fileOrPhotoPlaceholder: "Tekst zastępczy dla pliku lokalnego lub kamery",
    // [Auto-translated] "Rating icon"
    rateType: "Ikona oceny",
    // [Auto-translated] "Ex.: https://api.example.com/books"
    url_placeholder: "Przykład: https://api.example.com/books",
    // [Auto-translated] "Ex.: categories.fiction"
    path_placeholder: "Np.: kategorie.beletrystyka",
    // [Auto-translated] "Ex.: a)"
    questionStartIndex_placeholder: "Np.: a)",
    // [Auto-translated] "Ex.: 6in"
    width_placeholder: "Np.: 6 cali",
    // [Auto-translated] "Ex.: 600px"
    minWidth_placeholder: "Przykład: 600 pikseli",
    // [Auto-translated] "Ex.: 50%"
    maxWidth_placeholder: "Przykład: 50%",
    // "auto"
    imageHeight_placeholder: "Automatycznie",
    // "auto"
    imageWidth_placeholder: "Automatycznie",
    // [Auto-translated] "Ex.: 100px"
    itemTitleWidth_placeholder: "Przykład: 100px",
    theme: {
      // [Auto-translated] "Theme"
      themeName: "Kompozycja",
      // [Auto-translated] "Question appearance"
      isPanelless: "Wygląd pytania",
      // [Auto-translated] "Background and corner radius"
      editorPanel: "Tło i promień narożnika",
      // [Auto-translated] "Background and corner radius"
      questionPanel: "Tło i promień narożnika",
      // [Auto-translated] "Accent color"
      primaryColor: "Kolor akcentujący",
      // [Auto-translated] "Panel and question box opacity"
      panelBackgroundTransparency: "Przezroczystość panelu i pola pytania",
      // [Auto-translated] "Input element opacity"
      questionBackgroundTransparency: "Przezroczystość elementu wejściowego",
      // [Auto-translated] "Survey font size"
      fontSize: "Rozmiar czcionki ankiety",
      // [Auto-translated] "Survey scale factor"
      scale: "Współczynnik skali ankiety",
      // [Auto-translated] "Corner radius"
      cornerRadius: "Promień naroża",
      // [Auto-translated] "Advanced mode"
      advancedMode: "Tryb zaawansowany",
      // [Auto-translated] "Title font"
      pageTitle: "Czcionka tytułu",
      // [Auto-translated] "Description font"
      pageDescription: "Czcionka opisu",
      // [Auto-translated] "Title font"
      questionTitle: "Czcionka tytułu",
      // [Auto-translated] "Description font"
      questionDescription: "Czcionka opisu",
      // [Auto-translated] "Font"
      inputContent: "Czcionka",
      // [Auto-translated] "Opacity"
      backgroundOpacity: "Nieprzezroczystość", // Auto-generated string
      // [Auto-translated] "Survey font family"
      "--sjs2-typography-font-family-text": "Rodzina czcionek ankietowych",
      // [Auto-translated] "Background color"
      "--sjs2-color-utility-surface-survey": "Kolor tła",
      // [Auto-translated] "Accent background colors"
      "--sjs2-color-project-brand-600": "Kolory tła akcentowego",
      // [Auto-translated] "Accent foreground colors"
      "--sjs2-color-fg-brand-on-primary": "Kolory akcentowe na pierwszym planie",
      // [Auto-translated] "Error message colors"
      "--sjs2-color-bg-alert-primary": "Kolory komunikatów o błędzie",
      // [Auto-translated] "Shadow effects"
      "--sjs2-border-effect-surface-default": "Efekty cienia",
      // [Auto-translated] "Shadow effects"
      "--sjs2-border-effect-component-formbox-default": "Efekty cienia",
      // [Auto-translated] "Colors"
      "--sjs2-color-component-input-default-line": "Kolory"
    },
    "header@header": {
      // [Auto-translated] "View"
      headerView: "Widok",
      // [Auto-translated] "Logo alignment"
      logoPosition: "Wyrównanie logo",
      // [Auto-translated] "Survey title font"
      surveyTitle: "Czcionka tytułu ankiety",
      // [Auto-translated] "Survey description font"
      surveyDescription: "Czcionka opisu ankiety",
      // [Auto-translated] "Survey title font"
      headerTitle: "Czcionka tytułu ankiety",
      // [Auto-translated] "Survey description font"
      headerDescription: "Czcionka opisu ankiety",
      // [Auto-translated] "Content area width"
      inheritWidthFrom: "Szerokość obszaru zawartości",
      // [Auto-translated] "Text width"
      textAreaWidth: "Szerokość tekstu",
      // [Auto-translated] "Background color"
      backgroundColorSwitch: "Kolor tła",
      // [Auto-translated] "Background image"
      backgroundImage: "Obraz w tle",
      // [Auto-translated] "Opacity"
      backgroundImageOpacity: "Nieprzezroczystość",
      // [Auto-translated] "Overlap"
      overlapEnabled: "Zachodzić na siebie",
      // [Auto-translated] "Logo alignment"
      logoPositionX: "Wyrównanie logo",
      // [Auto-translated] "Survey title alignment"
      titlePositionX: "Wyrównanie tytułu ankiety",
      // [Auto-translated] "Survey description alignment"
      descriptionPositionX: "Wyrównanie opisu ankiety"
    }
  },
  // Property values
  pv: {
    // [Auto-translated] "true"
    "true": "prawdziwy",
    // [Auto-translated] "false"
    "false": "fałszywy",
    // [Auto-translated] "Local file"
    file: "Plik lokalny",
    // [Auto-translated] "Camera"
    camera: "Kamera",
    // [Auto-translated] "Local file or Camera"
    "file-camera": "Plik lokalny lub kamera",
    // [Auto-translated] "Inherit"
    inherit: "Odziedziczyć",
    // [Auto-translated] "Inherit"
    default: "Odziedziczyć",
    // [Auto-translated] "Initial"
    initial: "Inicjał",
    // [Auto-translated] "Random"
    random: "Losowy",
    // [Auto-translated] "Collapsed"
    collapsed: "Zwinięty",
    // [Auto-translated] "Expanded"
    expanded: "Rozszerzony",
    // [Auto-translated] "None"
    none: "Żaden",
    // [Auto-translated] "Ascending"
    asc: "Rosnąco",
    // [Auto-translated] "Descending"
    desc: "Malejąco",
    // [Auto-translated] "Selected"
    selected: "Wybrany",
    // [Auto-translated] "Unselected"
    unselected: "Niezaznaczone",
    // [Auto-translated] "decimal"
    decimal: "dziesiętny",
    // [Auto-translated] "currency"
    currency: "waluta",
    // [Auto-translated] "percent"
    percent: "procent",
    // [Auto-translated] "First panel is expanded"
    firstExpanded: "Pierwszy panel jest rozwinięty",
    // [Auto-translated] "Hide question numbers"
    off: "Ukryj numery pytań",
    // [Auto-translated] "List"
    list: "Lista",
    // [Auto-translated] "Carousel"
    carousel: "Karuzela",
    // [Auto-translated] "Tabs"
    tab: "Karty",
    // [Auto-translated] "Horizontal"
    horizontal: "Poziomy",
    // [Auto-translated] "Vertical"
    vertical: "Pionowy",
    // [Auto-translated] "Top"
    top: "Do góry",
    // [Auto-translated] "Bottom"
    bottom: "Dno",
    // [Auto-translated] "Top and bottom"
    topBottom: "Góra i dół",
    // [Auto-translated] "Left"
    left: "Lewy",
    // [Auto-translated] "Right"
    right: "Prawy",
    // [Auto-translated] "Center"
    center: "Centrum",
    // [Auto-translated] "Left and right"
    leftRight: "Lewy i prawy",
    // [Auto-translated] "Middle"
    middle: "Środek",
    // [Auto-translated] "color"
    color: "Kolor",
    // [Auto-translated] "date"
    date: "data",
    // [Auto-translated] "datetime"
    datetime: "datagodzina",
    // [Auto-translated] "datetime-local"
    "datetime-local": "datetime-local",
    // [Auto-translated] "email"
    email: "E-mail",
    // [Auto-translated] "month"
    month: "miesiąc",
    // [Auto-translated] "number"
    number: "numer",
    // [Auto-translated] "password"
    password: "hasło",
    // [Auto-translated] "range"
    range: "zakres",
    // [Auto-translated] "tel"
    tel: "Tel",
    // [Auto-translated] "text"
    text: "Tekst",
    // [Auto-translated] "time"
    time: "Godzina",
    // [Auto-translated] "url"
    url: "adres URL",
    // [Auto-translated] "week"
    week: "tydzień",
    // [Auto-translated] "Hidden"
    hidden: "Ukryty",
    // [Auto-translated] "Contain"
    contain: "Zawierać",
    // [Auto-translated] "Cover"
    cover: "Pokryć",
    // [Auto-translated] "Fill"
    fill: "Wypełnić",
    // [Auto-translated] "Next"
    next: "Następny",
    // [Auto-translated] "Last"
    last: "Ostatni",
    // [Auto-translated] "Upon survey completion"
    onComplete: "Po wypełnieniu ankiety",
    // [Auto-translated] "When question gets hidden"
    onHidden: "Gdy pytanie staje się ukryte",
    // [Auto-translated] "When question or its panel/page gets hidden"
    onHiddenContainer: "Gdy pytanie lub jego panel/strona zostaną ukryte",
    clearInvisibleValues: {
      // [Auto-translated] "Never"
      none: "Nigdy"
    },
    clearIfInvisible: {
      // [Auto-translated] "Never"
      none: "Nigdy"
    },
    readOnlyMode: {
      // [Auto-translated] "Read-only"
      readonly: "Tylko do odczytu",
      // [Auto-translated] "View"
      view: "Zobacz"
    },
    // [Auto-translated] "Radio buttons"
    radio: "Przyciski radiowe",
    inputType: {
      // [Auto-translated] "Color"
      color: "Kolor",
      // [Auto-translated] "Date"
      date: "Data",
      // [Auto-translated] "Date and Time"
      "datetime-local": "Data i godzina",
      // [Auto-translated] "Email"
      email: "E-mail",
      // [Auto-translated] "Month"
      month: "Miesiąc",
      // [Auto-translated] "Number"
      number: "Numer",
      // [Auto-translated] "Password"
      password: "Hasło",
      // [Auto-translated] "Range"
      range: "Zakres",
      // [Auto-translated] "Phone Number"
      tel: "Numer",
      // [Auto-translated] "Text"
      text: "Tekst",
      // [Auto-translated] "Time"
      time: "Godzina",
      // [Auto-translated] "URL"
      url: "Adres URL",
      // [Auto-translated] "Week"
      week: "Tydzień"
    },
    sliderType: {
      // [Auto-translated] "Single-Value"
      single: "Pojedyncza wartość",
      // [Auto-translated] "Range"
      range: "Zakres"
    },
    tooltipVisibility: {
      // [Auto-translated] "Auto"
      auto: "Automatycznie",
      // [Auto-translated] "Always"
      always: "Zawsze",
      // [Auto-translated] "Never"
      never: "Nigdy"
    },
    notificationType: {
      // [Auto-translated] "Error"
      error: "Błąd",
      // [Auto-translated] "Warning"
      warning: "Ostrzeżenie",
      // [Auto-translated] "Informational"
      info: "Informacyjne"
    },
    cameraFacingMode: {
      // [Auto-translated] "Front"
      user: "Front",
      // [Auto-translated] "Rear"
      environment: "Tył"
    },
    acceptedCategories: {
      // [Auto-translated] "Images"
      image: "Obrazy",
      // [Auto-translated] "Videos"
      video: "Filmy",
      // [Auto-translated] "Audio"
      audio: "Audio",
      // [Auto-translated] "Documents"
      document: "Dokumenty",
      // [Auto-translated] "Archives"
      archive: "Archiwa",
      // [Auto-translated] "Custom"
      custom: "Zwyczaj"
    },
    autocomplete: {
      // [Auto-translated] "Full Name"
      name: "Imię i nazwisko",
      // [Auto-translated] "Prefix"
      "honorific-prefix": "Przedrostek",
      // [Auto-translated] "First Name"
      "given-name": "Imię",
      // [Auto-translated] "Middle Name"
      "additional-name": "Drugie imię",
      // [Auto-translated] "Last Name"
      "family-name": "Nazwisko",
      // [Auto-translated] "Suffix"
      "honorific-suffix": "Przyrostek",
      // [Auto-translated] "Nickname"
      nickname: "Przydomek",
      // [Auto-translated] "Job Title"
      "organization-title": "Stanowisko",
      // [Auto-translated] "User Name"
      username: "Nazwa użytkownika",
      // [Auto-translated] "New Password"
      "new-password": "Nowe hasło",
      // [Auto-translated] "Current Password"
      "current-password": "Aktualne hasło",
      // [Auto-translated] "Organization Name"
      organization: "Nazwa organizacji",
      // [Auto-translated] "Full Street Address"
      "street-address": "Pełna ulica i numer domu",
      // [Auto-translated] "Address Line 1"
      "address-line1": "Adres (wiersz 1)",
      // [Auto-translated] "Address Line 2"
      "address-line2": "Wiersz adresu 2",
      // [Auto-translated] "Address Line 3"
      "address-line3": "Adres (wiersz 3)",
      // [Auto-translated] "Level 4 Address"
      "address-level4": "Adres poziomu 4",
      // [Auto-translated] "Level 3 Address"
      "address-level3": "Adres poziomu 3",
      // [Auto-translated] "Level 2 Address"
      "address-level2": "Adres poziomu 2",
      // [Auto-translated] "Level 1 Address"
      "address-level1": "Adres poziomu 1",
      // [Auto-translated] "Country Code"
      country: "Kod kraju",
      // [Auto-translated] "Country Name"
      "country-name": "Nazwa kraju",
      // [Auto-translated] "Postal Code"
      "postal-code": "Kod pocztowy",
      // [Auto-translated] "Cardholder Name"
      "cc-name": "Imię i nazwisko posiadacza karty",
      // [Auto-translated] "Cardholder First Name"
      "cc-given-name": "Imię posiadacza karty",
      // [Auto-translated] "Cardholder Middle Name"
      "cc-additional-name": "Drugie imię posiadacza karty",
      // [Auto-translated] "Cardholder Last Name"
      "cc-family-name": "Nazwisko posiadacza karty",
      // [Auto-translated] "Credit Card Number"
      "cc-number": "Numer karty kredytowej",
      // [Auto-translated] "Expiration Date"
      "cc-exp": "Data ważności",
      // [Auto-translated] "Expiration Month"
      "cc-exp-month": "Miesiąc wygaśnięcia",
      // [Auto-translated] "Expiration Year"
      "cc-exp-year": "Rok wygaśnięcia",
      // [Auto-translated] "Card Security Code"
      "cc-csc": "Kod zabezpieczający karty",
      // [Auto-translated] "Credit Card Type"
      "cc-type": "Rodzaj karty kredytowej",
      // [Auto-translated] "Transaction Currency"
      "transaction-currency": "Waluta transakcji",
      // [Auto-translated] "Transaction Amount"
      "transaction-amount": "Kwota transakcji",
      // [Auto-translated] "Preferred Language"
      language: "Preferowany język",
      // [Auto-translated] "Birthday"
      bday: "Urodziny",
      // [Auto-translated] "Birthday Day"
      "bday-day": "Dzień urodzin",
      // [Auto-translated] "Birthday Month"
      "bday-month": "Miesiąc urodzin",
      // [Auto-translated] "Birthday Year"
      "bday-year": "Rok urodzin",
      // [Auto-translated] "Gender"
      sex: "Płeć",
      // [Auto-translated] "Website URL"
      url: "Adres URL strony internetowej",
      // [Auto-translated] "Profile Photo"
      photo: "Zdjęcie profilowe",
      // [Auto-translated] "Telephone Number"
      tel: "Numer telefonu",
      // [Auto-translated] "Country Code for Phone"
      "tel-country-code": "Numer kierunkowy kraju do telefonu",
      // [Auto-translated] "National Telephone Number"
      "tel-national": "Krajowy numer telefonu",
      // [Auto-translated] "Area Code"
      "tel-area-code": "Numer kierunkowy",
      // [Auto-translated] "Local Phone Number"
      "tel-local": "Lokalny numer telefonu",
      // [Auto-translated] "Local Phone Prefix"
      "tel-local-prefix": "Prefiks telefonu lokalnego",
      // [Auto-translated] "Local Phone Suffix"
      "tel-local-suffix": "Sufiks telefonu lokalnego",
      // [Auto-translated] "Phone Extension"
      "tel-extension": "Rozszerzenie telefonu",
      // [Auto-translated] "Email Address"
      email: "Adres e-mail",
      // [Auto-translated] "Instant Messaging Protocol"
      impp: "Protokół wiadomości błyskawicznych"
    },
    maskType: {
      // [Auto-translated] "None"
      none: "Żaden",
      // [Auto-translated] "Pattern"
      pattern: "Deseń",
      // [Auto-translated] "Numeric"
      numeric: "Numeryczny",
      // [Auto-translated] "Date and Time"
      datetime: "Data i godzina",
      // [Auto-translated] "Currency"
      currency: "Waluta"
    },
    inputTextAlignment: {
      // [Auto-translated] "Auto"
      auto: "Automatycznie",
      // [Auto-translated] "Left"
      left: "Lewy",
      // [Auto-translated] "Right"
      right: "Prawy"
    },
    // [Auto-translated] "All"
    all: "Cały",
    // [Auto-translated] "Page"
    page: "Strona",
    // [Auto-translated] "Survey"
    survey: "Sondaż",
    // [Auto-translated] "When switching to the next page"
    onNextPage: "Podczas przełączania do następnej strony",
    // [Auto-translated] "After an answer is changed"
    onValueChanged: "Po zmianie odpowiedzi",
    questionsOnPageMode: {
      // [Auto-translated] "Original structure"
      standard: "Oryginalna struktura",
      // [Auto-translated] "Show all questions on one page"
      singlePage: "Pokaż wszystkie pytania na jednej stronie",
      // [Auto-translated] "Show single question per page"
      questionPerPage: "Pokaż pojedyncze pytanie na stronie",
      // [Auto-translated] "Show single input field per page"
      inputPerPage: "Pokaż pojedyncze pole wejściowe na stronę"
    },
    // [Auto-translated] "Show all questions"
    allQuestions: "Pokaż wszystkie pytania",
    // [Auto-translated] "Show answered questions only"
    answeredQuestions: "Pokaż tylko pytania, na które udzielono odpowiedzi",
    // [Auto-translated] "Completed pages"
    pages: "Ukończone strony",
    // [Auto-translated] "Answered questions"
    questions: "Odpowiedzi na pytania",
    // [Auto-translated] "Answered required questions"
    requiredQuestions: "Odpowiedzi na wymagane pytania",
    // [Auto-translated] "Valid answers"
    correctQuestions: "Prawidłowe odpowiedzi",
    // [Auto-translated] "Completed pages (button UI)"
    buttons: "Ukończone strony (interfejs użytkownika)",
    // [Auto-translated] "Under the input field"
    underInput: "W polu wprowadzania danych",
    // [Auto-translated] "Under the question title"
    underTitle: "Pod tytułem pytania",
    // [Auto-translated] "On lost focus"
    onBlur: "O utracie koncentracji",
    // [Auto-translated] "While typing"
    onTyping: "Podczas pisania",
    // [Auto-translated] "Under the row"
    underRow: "Pod rzędem",
    // [Auto-translated] "Under the row, display one section only"
    underRowSingle: "Pod wierszem wyświetl tylko jedną sekcję",
    // "Auto"
    auto: "Automatycznie",
    // [Auto-translated] "Always"
    always: "Zawsze",
    timerInfoMode: {
      // "Both"
      combined: "Obie"
    },
    addRowButtonLocation: {
      // [Auto-translated] "Based on matrix layout"
      default: "Na podstawie układu macierzy"
    },
    panelsState: {
      // [Auto-translated] "Locked"
      default: "Zablokowany",
      // [Auto-translated] "Collapse all"
      collapsed: "Zwiń wszystko",
      // [Auto-translated] "Expand all"
      expanded: "Rozwiń wszystko",
      // [Auto-translated] "First expanded"
      firstExpanded: "Pierwsze rozszerzone"
    },
    widthMode: {
      // [Auto-translated] "Static"
      static: "Statyczny",
      // [Auto-translated] "Responsive"
      responsive: "Elastyczne"
    },
    contentMode: {
      // [Auto-translated] "Image"
      image: "Obraz",
      // [Auto-translated] "Video"
      video: "Wideo",
      // [Auto-translated] "YouTube"
      youtube: "Serwis YouTube"
    },
    displayMode: {
      // [Auto-translated] "Buttons"
      buttons: "Przyciski",
      // [Auto-translated] "Dropdown"
      dropdown: "Lista rozwijana",
      // [Auto-translated] "Segmented toggle"
      segmented: "Przełącznik segmentowany",
      // [Auto-translated] "Radio buttons"
      radio: "Przyciski radiowe",
      // [Auto-translated] "Checkbox"
      checkbox: "Pole do odhaczenia",
      // [Auto-translated] "Switch"
      switch: "Zmiana",
      // [Auto-translated] "Custom"
      custom: "Zwyczaj"
    },
    rateColorMode: {
      // [Auto-translated] "Default"
      default: "Domyślny",
      // [Auto-translated] "Scale"
      scale: "Skala"
    },
    scaleColorMode: {
      // [Auto-translated] "Monochrome"
      monochrome: "Monochromatyczny",
      // [Auto-translated] "Colored"
      colored: "Kolorowe"
    },
    autoGenerate: {
      // [Auto-translated] "Auto-generate"
      "true": "Automatyczne generowanie",
      // [Auto-translated] "Manual"
      "false": "Ręcznie"
    },
    rateType: {
      // [Auto-translated] "Labels"
      labels: "Etykiety",
      // [Auto-translated] "Stars"
      stars: "Gwiazdy",
      // [Auto-translated] "Smileys"
      smileys: "Uśmieszki"
    },
    state: {
      // [Auto-translated] "Locked"
      default: "Zablokowany"
    },
    showQuestionNumbers: {
      // [Auto-translated] "Auto-numbering"
      default: "Automatyczne numerowanie",
      // [Auto-translated] "Auto-numbering"
      on: "Automatyczne numerowanie",
      // [Auto-translated] "Reset on each page"
      onPage: "Resetuj na każdej stronie",
      // [Auto-translated] "Reset on each panel"
      onpanel: "Resetuj na każdym panelu",
      // [Auto-translated] "Recursive numbering"
      recursive: "Numeracja rekurencyjna",
      // [Auto-translated] "No numbering"
      off: "Brak numeracji"
    },
    descriptionLocation: {
      // [Auto-translated] "Under the question title"
      underTitle: "Pod tytułem pytania",
      // [Auto-translated] "Under the input field"
      underInput: "Pod polem wprowadzania danych"
    },
    selectToRankAreasLayout: {
      // [Auto-translated] "Next to choices"
      horizontal: "Obok opcji do wyboru",
      // [Auto-translated] "Above choices"
      vertical: "Powyższe wybory"
    },
    displayStyle: {
      // [Auto-translated] "Decimal"
      decimal: "Dziesiętny",
      // [Auto-translated] "Currency"
      currency: "Waluta",
      // [Auto-translated] "Percentage"
      percent: "Procent",
      // [Auto-translated] "Date"
      date: "Data"
    },
    totalDisplayStyle: {
      // [Auto-translated] "Decimal"
      decimal: "Dziesiętny",
      // [Auto-translated] "Currency"
      currency: "Waluta",
      // [Auto-translated] "Percentage"
      percent: "Procent",
      // [Auto-translated] "Date"
      date: "Data"
    },
    rowOrder: {
      // [Auto-translated] "Original"
      initial: "Oryginał"
    },
    questionOrder: {
      // [Auto-translated] "Original"
      initial: "Oryginał"
    },
    progressBarLocation: {
      // [Auto-translated] "Top"
      top: "Do góry",
      // [Auto-translated] "Bottom"
      bottom: "Dno",
      // [Auto-translated] "Top and bottom"
      topbottom: "Góra i dół",
      // [Auto-translated] "Above the header"
      aboveheader: "Nad nagłówkiem",
      // [Auto-translated] "Below the header"
      belowheader: "Pod nagłówkiem",
      // [Auto-translated] "Hidden"
      off: "Ukryty"
    },
    progressBarNavigationTextLocation: {
      // [Auto-translated] "Inline"
      inline: "Inline"
    },
    // [Auto-translated] "Sum"
    sum: "Suma",
    // [Auto-translated] "Count"
    count: "Hrabia",
    // [Auto-translated] "Min"
    min: "Min",
    // [Auto-translated] "Max"
    max: "Max",
    // [Auto-translated] "Avg"
    avg: "Avg",
    searchMode: {
      // [Auto-translated] "Contains"
      contains: "Contains",
      // [Auto-translated] "Starts with"
      startsWith: "Zaczyna się od"
    },
    backgroundImageFit: {
      // [Auto-translated] "Auto"
      auto: "Automatycznie",
      // [Auto-translated] "Cover"
      cover: "Pokryć",
      // [Auto-translated] "Contain"
      contain: "Zawierać",
      // [Auto-translated] "Stretch"
      fill: "Rozciągnąć",
      // [Auto-translated] "Tile"
      tile: "Kafelek"
    },
    backgroundImageAttachment: {
      // [Auto-translated] "Fixed"
      fixed: "Stały",
      // [Auto-translated] "Scroll"
      scroll: "Przewijać"
    },
    headerView: {
      // [Auto-translated] "Basic"
      basic: "Podstawowy",
      // [Auto-translated] "Advanced"
      advanced: "Zaawansowany"
    },
    inheritWidthFrom: {
      // [Auto-translated] "Same as survey"
      survey: "Tak samo jak ankieta",
      // [Auto-translated] "Same as container"
      container: "Tak samo jak kontener"
    },
    backgroundColorSwitch: {
      // [Auto-translated] "None"
      none: "Żaden",
      // [Auto-translated] "Accent color"
      accentColor: "Kolor akcentujący",
      // [Auto-translated] "Custom"
      custom: "Zwyczaj"
    },
    colorPalette: {
      // [Auto-translated] "Light"
      light: "Światło",
      // [Auto-translated] "Dark"
      dark: "Ciemny"
    },
    isPanelless: {
      // [Auto-translated] "Default"
      "false": "Domyślny",
      // [Auto-translated] "Without Panels"
      "true": "Bez paneli"
    },
    progressBarInheritWidthFrom: {
      // [Auto-translated] "Same as survey"
      survey: "Tak samo jak w przypadku ankiety",
      // [Auto-translated] "Same as container"
      container: "Tak samo jak kontener"
    },
    toolbarVisibility: {
      // [Auto-translated] "Always"
      always: "Zawsze",
      // [Auto-translated] "When the editor has focus"
      onFocus: "Gdy edytor ma fokus",
      // [Auto-translated] "When text is selected"
      onTextSelection: "Gdy tekst jest zaznaczony",
      // [Auto-translated] "Never (keyboard shortcuts only)"
      never: "Nigdy (tylko skróty klawiaturowe)"
    },
    showKeyboardHints: {
      // [Auto-translated] "Inherit"
      auto: "Dziedziczenie",
      // [Auto-translated] "Hide"
      "false": "Ukryj się",
      // [Auto-translated] "Show"
      "true": "Pokaz"
    }
  },
  // Regions of the "Regional Formats" category. Unlike survey languages, a region can be
  regionLocales: {
    // [Auto-translated] "Arabic"
    ar: "Arabski",
    // [Auto-translated] "Bulgarian"
    bg: "Bułgarski",
    // [Auto-translated] "Catalan"
    ca: "Kataloński",
    // [Auto-translated] "Czech"
    cs: "Czeski",
    // [Auto-translated] "Welsh"
    cy: "Walijski",
    // [Auto-translated] "Danish"
    da: "Duński",
    // [Auto-translated] "German"
    de: "Niemiecki",
    // [Auto-translated] "Greek"
    el: "Greka",
    // [Auto-translated] "English"
    en: "Angielski",
    // [Auto-translated] "English (Australia)"
    "en-AU": "Angielski (Australia)",
    // [Auto-translated] "English (Canada)"
    "en-CA": "Angielski (Kanada)",
    // [Auto-translated] "English (United Kingdom)"
    "en-GB": "Angielski (Wielka Brytania)",
    // [Auto-translated] "English (Ireland)"
    "en-IE": "Angielski (Irlandia)",
    // [Auto-translated] "English (India)"
    "en-IN": "Angielski (Indie)",
    // [Auto-translated] "English (New Zealand)"
    "en-NZ": "Angielski (Nowa Zelandia)",
    // [Auto-translated] "English (South Africa)"
    "en-ZA": "Angielski (RPA)",
    // [Auto-translated] "Spanish"
    es: "Hiszpański",
    // [Auto-translated] "Estonian"
    et: "Estoński",
    // [Auto-translated] "Basque"
    eu: "Basków",
    // [Auto-translated] "Persian"
    fa: "Perski",
    // [Auto-translated] "Finnish"
    fi: "Fińska",
    // [Auto-translated] "Filipino"
    fil: "Filipińczyk",
    // [Auto-translated] "French"
    fr: "Francuski",
    // [Auto-translated] "French (Canada)"
    "fr-CA": "Francuski (Kanada)",
    // [Auto-translated] "French (Switzerland)"
    "fr-CH": "Francuski (Szwajcaria)",
    // [Auto-translated] "Hebrew"
    he: "Hebrajski",
    // [Auto-translated] "Hindi"
    hi: "Hindi",
    // [Auto-translated] "Croatian"
    hr: "Chorwacki",
    // [Auto-translated] "Haitian Creole"
    ht: "Kreolski haitański",
    // [Auto-translated] "Hungarian"
    hu: "Węgierski",
    // [Auto-translated] "Indonesian"
    id: "Indonezyjski",
    // [Auto-translated] "Icelandic"
    is: "Islandzki",
    // [Auto-translated] "Italian"
    it: "Włoski",
    // [Auto-translated] "Japanese"
    ja: "Japoński",
    // [Auto-translated] "Georgian"
    ka: "Gruziński",
    // [Auto-translated] "Kazakh"
    kk: "Kazachski",
    // [Auto-translated] "Korean"
    ko: "Koreański",
    // [Auto-translated] "Lithuanian"
    lt: "Litewski",
    // [Auto-translated] "Latvian"
    lv: "Łotewski",
    // [Auto-translated] "Macedonian"
    mk: "Macedoński",
    // [Auto-translated] "Burmese"
    mm: "Birmański",
    // [Auto-translated] "Malay"
    ms: "Malajski",
    // [Auto-translated] "Dutch"
    nl: "Holenderski",
    // [Auto-translated] "Dutch (Belgium)"
    "nl-BE": "Holenderski (Belgia)",
    // [Auto-translated] "Norwegian"
    no: "Norweski",
    // [Auto-translated] "Polish"
    pl: "Polska",
    // [Auto-translated] "Portuguese"
    pt: "Portugalski",
    // [Auto-translated] "Portuguese (Brazil)"
    "pt-BR": "Portugal (Brazylia)",
    // [Auto-translated] "Romanian"
    ro: "Rumuński",
    // [Auto-translated] "Russian"
    ru: "Rosyjski",
    // [Auto-translated] "Slovak"
    sk: "Słowacki",
    // [Auto-translated] "Slovenian"
    sl: "Słoweńczyk",
    // [Auto-translated] "Serbian"
    sr: "Serbski",
    // [Auto-translated] "Swedish"
    sv: "Szwedzki",
    // [Auto-translated] "Swahili"
    sw: "Suahili",
    // [Auto-translated] "Telugu"
    tel: "Telugu",
    // [Auto-translated] "Tajik"
    tg: "Tadżykijczyk",
    // [Auto-translated] "Thai"
    th: "Tajski",
    // [Auto-translated] "Turkish"
    tr: "Turcja",
    // [Auto-translated] "Ukrainian"
    uk: "Ukraiński",
    // [Auto-translated] "Urdu"
    ur: "Urdu",
    // [Auto-translated] "Vietnamese"
    vi: "Wietnamski",
    // [Auto-translated] "Chinese"
    zh: "Chiński",
    // [Auto-translated] "Chinese (Simplified)"
    "zh-CN": "Chiński (uproszczony)",
    // [Auto-translated] "Chinese (Traditional)"
    "zh-TW": "Chiński (tradycyjny)"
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
    // [Auto-translated] "Any of"
    anyof: "Dowolny z",
    // [Auto-translated] "None of"
    noneof: "Żadne z",
    // [Auto-translated] "All of"
    allof: "Wszystko z",
    // "Greater than"
    greater: "greater",
    // "Less than"
    less: "less",
    // "Greater than or equal to"
    greaterorequal: "greater or equals",
    // "Less than or equal to"
    lessorequal: "Less or Equals",
    // [Auto-translated] "and"
    and: "i",
    // [Auto-translated] "or"
    or: "lub"
  },
  // Preview (Survey)
  ts: {
    // "Select the page to test it"
    selectPage: "Wybierz stronę, aby ją przetestować:",
    // [Auto-translated] "Show invisible elements"
    showInvisibleElements: "Pokaż niewidoczne elementy",
    // [Auto-translated] "Hide invisible elements"
    hideInvisibleElements: "Ukryj niewidoczne elementy",
    // [Auto-translated] "Previous"
    prevPage: "Poprzedni",
    // [Auto-translated] "Next"
    nextPage: "Następny"
  },
  validators: {
    // "Answer count"
    answercountvalidator: "answer count",
    // "Email"
    emailvalidator: "e-mail",
    // [Auto-translated] "Expression"
    expressionvalidator: "Wyrażenie",
    // "Number"
    numericvalidator: "numeric",
    // "Regex"
    regexvalidator: "regex",
    // "Text"
    textvalidator: "text"
  },
  triggers: {
    // "Complete survey"
    completetrigger: "complete survey",
    // "Set answer"
    setvaluetrigger: "set value",
    // [Auto-translated] "Copy answer"
    copyvaluetrigger: "Kopiuj odpowiedź",
    // [Auto-translated] "Skip to question"
    skiptrigger: "Przejdź do pytania",
    // [Auto-translated] "Run expression"
    runexpressiontrigger: "Uruchom wyrażenie",
    // "change visibility (deprecated)"
    visibletrigger: "change visibility"
  },
  peplaceholder: {
    regionalformat: {
      // [Auto-translated] "Same as survey language"
      locale: "Tak samo jak język ankietowy"
    },
    patternmask: {
      // "Ex.: +1(999)-999-99-99"
      pattern: "Np.: +1(999)-999-99-99"
    },
    datetimemask: {
      // "Ex.: mm/dd/yyyy HH:MM:ss"
      pattern: "Np.: mm/dd/rrrr"
    },
    panelbase: {
      // [Auto-translated] "Ex.: 200px"
      questionTitleWidth: "Przykład: 200 pikseli"
    },
    panellayoutcolumn: {
      // "Ex.: 30%"
      effectiveWidth: "Przykład: 30%",
      // "Ex.: 200px"
      questionTitleWidth: "Przykład: 200px"
    }
  },
  pehelp: {
    panel: {
      // "A panel ID that is not visible to respondents."
      name: "Identyfikator panelu, który nie jest widoczny dla respondentów.",
      // [Auto-translated] "Type a panel subtitle."
      description: "Wpisz podtytuł panelu.",
      // "Use the magic wand icon to set a conditional rule that determines panel visibility."
      visibleIf: "Użyj ikony magicznej różdżki, aby ustawić regułę warunkową, która określa widoczność panelu.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the panel."
      enableIf: "Użyj ikony magicznej różdżki, aby ustawić regułę warunkową, która wyłącza tryb tylko do odczytu dla panelu.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "Użyj ikony magicznej różdżki, aby ustawić regułę warunkową, która uniemożliwia przesłanie ankiety, chyba że co najmniej jedno zagnieżdżone pytanie ma odpowiedź.",
      // [Auto-translated] "Applies to all questions within this panel. When set to \"Hidden\", it also hides question descriptions. If you want to override this setting, define title alignment rules for individual questions. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default). "
      questionTitleLocation: "Dotyczy wszystkich pytań w tym panelu. Po ustawieniu na \"Ukryte\" ukrywa również opisy pytań. Jeśli chcesz zastąpić to ustawienie, zdefiniuj reguły wyrównania tytułów dla poszczególnych pytań. Opcja \"Dziedzicz\" stosuje ustawienie na poziomie strony (jeśli jest ustawione) lub na poziomie ankiety (\"Domyślne Góra\"). ",
      // [Auto-translated] "Sets consistent width for question titles when they are aligned to the left of their question boxes. Accepts CSS values (px, %, in, pt, etc.)."
      questionTitleWidth: "Ustawia spójną szerokość tytułów pytań, gdy są one wyrównane do lewej strony pól pytań. Akceptuje wartości CSS (px, %, in, pt itp.).",
      // "Sets the location of an error message in relation to all questions within the panel. The \"Inherit\" option applies the page-level (if set) or survey-level setting."
      questionErrorLocation: "Ustawia lokalizację komunikatu o błędzie w odniesieniu do wszystkich pytań w panelu. Opcja \"Dziedzicz\" stosuje ustawienie na poziomie strony (jeśli jest ustawione) lub na poziomie ankiety.",
      // [Auto-translated] "Keeps the original order of questions or randomizes them. The \"Inherit\" option applies the page-level (if set) or survey-level setting."
      questionOrder: "Zachowuje oryginalną kolejność pytań lub dobiera je losowo. Opcja \"Dziedzicz\" powoduje zastosowanie ustawienia na poziomie strony (jeśli jest ustawione) lub na poziomie ankiety.",
      // "Repositions the panel to the end of a selected page."
      page: "Przesuwa panel na koniec zaznaczonej strony.",
      // [Auto-translated] "Adds space or margin between the panel content and the left border of the panel box."
      innerIndent: "Dodaje odstęp lub margines między zawartością panelu a lewą krawędzią ramki panelu.",
      // "Unselect to display the panel in one line with the previous question or panel. The setting doesn't apply if the panel is the first element in your form."
      startWithNewLine: "Usuń zaznaczenie, aby wyświetlić panel w jednym wierszu z poprzednim pytaniem lub panelem. To ustawienie nie ma zastosowania, jeśli panel jest pierwszym elementem formularza.",
      // "Choose from: \"Expanded\" - the panel is displayed in full and can be collapsed; \"Collapsed\" - the panel displays only the title and description and can be expanded; \"Locked\" - the panel is displayed in full and cannot be collapsed."
      state: "Do wyboru: \"Rozwinięty\" - panel wyświetla się w całości i można go zwinąć; \"Zwinięty\" - panel wyświetla tylko tytuł i opis i można go rozwinąć; \"Zablokowany\" - panel jest wyświetlany w całości i nie można go zwinąć.",
      // [Auto-translated] "Sets the width of the panel in proportion to other survey elements in the same line. Accepts CSS values (px, %, in, pt, etc.)."
      width: "Ustawia szerokość panelu proporcjonalnie do innych elementów pomiarowych w tym samym wierszu. Akceptuje wartości CSS (px, %, in, pt itd.).",
      // [Auto-translated] "Assigns numbers to questions nested within this panel."
      showQuestionNumbers: "Przypisuje numery pytaniom zagnieżdżonym w tym panelu.",
      // [Auto-translated] "Specifies how many columns this panel spans within the grid layout."
      effectiveColSpan: "Określa, ile kolumn w układzie siatki obejmuje ten panel.",
      // [Auto-translated] "This table lets you configure each grid column within the panel. It automatically sets the width percentage for each column based on the maximum number of elements in a row. To customize the grid layout, manually adjust these values and define the title width for all questions in each column."
      gridLayoutColumns: "Ta tabela umożliwia skonfigurowanie każdej kolumny siatki w panelu. Automatycznie ustawia procent szerokości dla każdej kolumny na podstawie maksymalnej liczby elementów w wierszu. Aby dostosować układ siatki, ręcznie dostosuj te wartości i zdefiniuj szerokość tytułu dla wszystkich pytań w każdej kolumnie.",
      // [Auto-translated] "Specifies how questions inside this panel appear when they are read-only. \"Read-Only\" displays the questions with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the parent panel, page, or survey (\"Read-Only\" by default)."
      readOnlyMode: "Określa, jak pytania w tym panelu pojawiają się, gdy są tylko do odczytu. \"Tylko do odczytu\" wyświetla pytania z ich standardowymi kontrolkami wprowadzania, ale wyłączone dla edycji. \"Widok\" wyświetla odpowiedzi jako tekst lub inne elementy nieinteraktywne. \"Dziedzicz\" używa trybu ustawionego dla panelu nadrzędnego, strony lub ankiety (\"Domyślnie tylko do odczytu\")."
    },
    paneldynamic: {
      // "A panel ID that is not visible to respondents."
      name: "Identyfikator panelu, który nie jest widoczny dla respondentów.",
      // "Type a panel subtitle."
      description: "Wpisz podtytuł panelu.",
      // "Use the magic wand icon to set a conditional rule that determines panel visibility."
      visibleIf: "Użyj ikony magicznej różdżki, aby ustawić regułę warunkową, która określa widoczność panelu.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the panel."
      enableIf: "Użyj ikony magicznej różdżki, aby ustawić regułę warunkową, która wyłącza tryb tylko do odczytu dla panelu.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "Użyj ikony magicznej różdżki, aby ustawić regułę warunkową, która uniemożliwia przesłanie ankiety, chyba że co najmniej jedno zagnieżdżone pytanie ma odpowiedź.",
      // "Applies to all questions within this dynamic panel. If you want to override this setting, define title alignment rules for individual questions. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default)."
      templateQuestionTitleLocation: "Dotyczy wszystkich pytań w tym panelu. Jeśli chcesz zastąpić to ustawienie, zdefiniuj reguły wyrównania tytułów dla poszczególnych pytań. Opcja \"Dziedzicz\" stosuje ustawienie na poziomie strony (jeśli jest ustawione) lub na poziomie ankiety (domyślnie \"Góra\").",
      // "Sets consistent width for question titles when they are aligned to the left of their question boxes. Accepts CSS values (px, %, in, pt, etc.)."
      templateQuestionTitleWidth: "Ustawia stałą szerokość tytułów pytań, gdy są one wyrównane do lewej strony pól pytań. Akceptuje wartości CSS (px, %, in, pt itd.).",
      // "Sets the location of an error message in relation to a question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default)."
      templateErrorLocation: "Ustawia lokalizację komunikatu o błędzie w odniesieniu do pytania z nieprawidłowymi danymi wejściowymi. Wybierz pomiędzy: \"Góra\" - tekst błędu jest umieszczany w górnej części pola pytania; \"Na dole\" — tekst błędu jest umieszczany u dołu pola pytania. Opcja \"Dziedzicz\" stosuje ustawienie na poziomie strony (jeśli jest ustawione) lub na poziomie ankiety (domyślnie \"Góra\").",
      // "Sets the location of an error message in relation to all questions within the panel. The \"Inherit\" option applies the page-level (if set) or survey-level setting."
      errorLocation: "Ustawia lokalizację komunikatu o błędzie w odniesieniu do wszystkich pytań w panelu. Opcja \"Dziedzicz\" stosuje ustawienie na poziomie strony (jeśli jest ustawione) lub na poziomie ankiety.",
      // "Repositions the panel to the end of a selected page."
      page: "Przesuwa panel na koniec zaznaczonej strony.",
      // [Auto-translated] "Adds space or margin between the panel content and the left border of the panel box."
      indent: "Dodaje odstęp lub margines między zawartością panelu a lewą krawędzią pola panelu.",
      // "Unselect to display the panel in one line with the previous question or panel. The setting doesn't apply if the panel is the first element in your form."
      startWithNewLine: "Usuń zaznaczenie, aby wyświetlić panel w jednym wierszu z poprzednim pytaniem lub panelem. To ustawienie nie ma zastosowania, jeśli panel jest pierwszym elementem formularza.",
      // "Choose from: \"Expanded\" - the panel is displayed in full and can be collapsed; \"Collapsed\" - the panel displays only the title and description and can be expanded; \"Locked\" - the panel is displayed in full and cannot be collapsed."
      state: "Do wyboru: \"Rozwinięty\" - panel wyświetla się w całości i można go zwinąć; \"Zwinięty\" - panel wyświetla tylko tytuł i opis i można go rozwinąć; \"Zablokowany\" - panel jest wyświetlany w całości i nie można go zwinąć.",
      // "Sets the width of the panel in proportion to other survey elements in the same line. Accepts CSS values (px, %, in, pt, etc.)."
      width: "Ustawia szerokość panelu proporcjonalnie do innych elementów pomiarowych w tej samej linii. Akceptuje wartości CSS (px, %, in, pt itp.).",
      // "Type in a template for entry titles. Use {panelIndex} for the entry's general position and {visiblePanelIndex} for its order among visible entries. Insert these placeholders into the pattern to add automatic numbering."
      templateTitle: "Wpisz szablon dynamicznych tytułów paneli. Użyj {panelIndex} dla ogólnego położenia panelu i {visiblePanelIndex} dla jego kolejności wśród widocznych paneli. Wstaw te symbole zastępcze do wzoru, aby dodać automatyczną numerację.",
      // [Auto-translated] "A fallback text for entry titles that applies when the entry title pattern doesn't produce a meaningful value. Use {panelIndex} for the entry's general position and {visiblePanelIndex} for its order among visible entries."
      templateTitlePlaceholder: "Tekst awaryjny dla tytułów wpisów, który ma zastosowanie, gdy wzór tytułu wpisu nie generuje znaczącej wartości. Użyj {panelIndex} dla ogólnej pozycji wpisu oraz {visiblePanelIndex} dla kolejności wśród widocznych wpisów.",
      // "Type in a template for tab titles. Use {panelIndex} for an entry's general position and {visiblePanelIndex} for its order among visible entries. Insert these placeholders into the pattern to add automatic numbering."
      templateTabTitle: "Wpisz szablon tytułów kart. Użyj {panelIndex} dla ogólnego położenia panelu i {visiblePanelIndex} dla jego kolejności wśród widocznych paneli. Wstaw te symbole zastępcze do wzoru, aby dodać automatyczną numerację.",
      // "A fallback text for tab titles that applies when the tab title pattern doesn't produce a meaningful value."
      tabTitlePlaceholder: "Tekst zastępczy dla tytułów tabulatorów, który ma zastosowanie, gdy wzorzec tytułu tabulatora nie generuje znaczącej wartości.",
      // "This setting allows you to control the visibility of individual entries within the dynamic panel. Use the `{panel}` placeholder to reference the current entry in your expression."
      templateVisibleIf: "To ustawienie umożliwia sterowanie widocznością poszczególnych paneli w panelu dynamicznym. Użyj symbolu zastępczego \"{panel}\", aby odwołać się do bieżącego panelu w wyrażeniu.",
      // "This setting is automatically inherited by all questions within this dynamic panel. If you want to override this setting, define title alignment rules for individual questions. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default)."
      titleLocation: "To ustawienie jest automatycznie dziedziczone przez wszystkie pytania w tym panelu. Jeśli chcesz zastąpić to ustawienie, zdefiniuj reguły wyrównania tytułów dla poszczególnych pytań. Opcja \"Dziedzicz\" stosuje ustawienie na poziomie strony (jeśli jest ustawione) lub na poziomie ankiety (domyślnie \"Góra\").",
      // "The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Under the panel title\" by default)."
      descriptionLocation: "Opcja \"Dziedzicz\" stosuje ustawienie na poziomie strony (jeśli jest ustawione) lub na poziomie ankiety (domyślnie \"Pod tytułem panelu\").",
      // "Defines the position of a newly added entry. By default, new entries are added to the end. Select \"Next\" to insert a new entry after the current one."
      newPanelPosition: "Określa położenie nowo dodanego panelu. Domyślnie nowe panele są dodawane na końcu. Wybierz \"Dalej\", aby wstawić nowy panel po bieżącym.",
      // [Auto-translated] "Duplicates answers from the last entry and assigns them to the next added entry."
      copyDefaultValueFromLastEntry: "Duplikuje odpowiedzi z ostatniego wpisu i przypisuje je do następnego dodanego wpisu.",
      // "Reference a question name to require a user to provide a unique response for this question in each entry."
      keyName: "Odwołaj się do nazwy pytania, aby wymagać od użytkownika podania unikatowej odpowiedzi na to pytanie w każdym panelu.",
      // [Auto-translated] "Triggers a confirmation prompt before removing an entry."
      confirmDelete: "Powoduje wyświetlenie monitu o potwierdzenie przed usunięciem wpisu.",
      // [Auto-translated] "Specify an expression that calculates the number of entries. This expression overrides the \"Initial number of entries\" setting and is reevaluated whenever the values it references change. The result is limited by the \"Minimum number of entries\" and \"Maximum number of entries\" settings. While this expression is set, respondents cannot add or remove entries manually."
      panelCountExpression: "Określ wyrażenie, które oblicza liczbę wpisów. To wyrażenie nadpisuje ustawienie \"Początkowa liczba wpisów\" i jest ponownie oceniane za każdym razem, gdy zmieniają się wartości, do których się odwołuje. Wynik jest ograniczony ustawieniami \"Minimalna liczba wpisów\" i \"Maksymalna liczba wpisów\". Podczas gdy to wyrażenie jest ustawione, respondenci nie mogą ręcznie dodawać ani usuwać wpisów.",
      // [Auto-translated] "Specifies the number of entries displayed on each page of the panel. `0` disables pagination and displays all entries."
      pageSize: "Określa liczbę wpisów wyświetlanych na każdej stronie panelu. '0' wyłącza paginację i wyświetla wszystkie wpisy.",
      // [Auto-translated] "Allows respondents to sort entries using the sort bar."
      allowSort: "Pozwala respondentom sortować wpisy za pomocą paska sortowania.",
      // [Auto-translated] "Defines the initial entry order. Respondents can change it if sorting is allowed. When sorting by multiple questions, each question sorts entries within the order established by the preceding question. Drag questions to change their priority."
      sortCriteria: "Definiuje kolejność początkowych wpisów. Respondentzy mogą ją zmienić, jeśli dozwolone jest sortowanie. Podczas sortowania według wielu pytań, każde pytanie sortuje wpisy w kolejności ustalonej przez poprzednie pytanie. Przeciągnij pytania, aby zmienić ich priorytet.",
      // [Auto-translated] "Assigns numbers to questions nested within the dynamic panel."
      showQuestionNumbers: "Przypisuje numery pytaniom zagnieżdżonym w panelu dynamicznym."
    },
    matrixdynamic: {
      // [Auto-translated] "Allows respondents to sort rows by clicking column headers or using the sort bar."
      allowSort: "Pozwala respondentom sortować wiersze poprzez kliknięcie nagłówków kolumn lub użycie paska sortowania.",
      // [Auto-translated] "Defines the initial row order. Respondents can change it if sorting is allowed. When sorting by multiple columns, each column sorts rows within the order established by the preceding column. Drag columns to change their priority."
      sortCriteria: "Definiuje początkową kolejność wierszy. Respondenci mogą ją zmienić, jeśli dozwolone jest sortowanie. Podczas sortowania według wielu kolumn każda kolumna sortuje wiersze w kolejności ustalonej przez poprzednią kolumnę. Przeciągnij kolumny, aby zmienić ich priorytet.",
      // [Auto-translated] "\"Auto\" displays the sort bar only when the matrix has no sortable column headers: the headers are hidden, the matrix uses the mobile layout, or rows are transposed to columns. \"Always\" displays the sort bar even when sortable column headers are visible."
      showSortBar: "\"Auto\" wyświetla pasek sortowania tylko wtedy, gdy macierz nie ma nagłówków kolumn do sortowania: nagłówki są ukryte, macierz korzysta z układu mobilnego lub wiersze są przekształcane w kolumny. \"Zawsze\" wyświetla pasek sortowania nawet wtedy, gdy nagłówki kolumn do sortowania są widoczne.",
      // [Auto-translated] "Specify an expression that calculates the number of rows. This expression overrides the \"Initial number of rows\" setting and is reevaluated whenever the values it references change. The result is limited by the \"Minimum number of rows\" and \"Maximum number of rows\" settings. While this expression is set, respondents cannot add or remove rows manually."
      rowCountExpression: "Określ wyrażenie, które oblicza liczbę wierszy. To wyrażenie nadpisuje ustawienie \"Początkowa liczba wierszy\" i jest ponownie oceniane za każdym razem, gdy zmieniają się wartości, do których się odwołuje. Wynik jest ograniczony ustawieniami \"Minimalna liczba wierszy\" i \"Maksymalna liczba wierszy\". Podczas gdy to wyrażenie jest ustawione, respondenci nie mogą ręcznie dodawać ani usuwać wierszy.",
      // [Auto-translated] "Triggers a confirmation prompt before removing a row."
      confirmDelete: "Powoduje wyzwolenie monitu o potwierdzenie przed usunięciem wiersza.",
      // [Auto-translated] "Automatically expands the detail section when a new row is added to the matrix."
      detailPanelShowOnAdding: "Automatycznie rozwija sekcję szczegółów po dodaniu nowego wiersza do macierzy."
    },
    // [Auto-translated] "Specifies the number of rows displayed on each page of the matrix. `0` disables pagination and displays all rows."
    pageSize: "Określa liczbę wierszy wyświetlanych na każdej stronie macierzy. '0' wyłącza paginację i wyświetla wszystkie wiersze.",
    // [Auto-translated] "Specifies how many fields a respondent can sort by at once."
    maxSortLevel: "Określa, ile pól respondent może sortować jednocześnie.",
    // "Duplicates answers from the last row and assigns them to the next added dynamic row."
    copyDefaultValueFromLastEntry: "Duplikuje odpowiedzi z ostatniego wiersza i przypisuje je do następnego dodanego wiersza dynamicznego.",
    // [Auto-translated] "This setting allows you to assign a default answer value based on an expression. The expression can include basic calculations - `{q1_id} + {q2_id}`, Boolean expressions, such as `{age} > 60`, and functions: `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc. The value determined by this expression serves as the initial default value that can be overridden by a respondent's manual input."
    defaultValueExpression: "To ustawienie umożliwia przypisanie domyślnej wartości odpowiedzi na podstawie wyrażenia. Wyrażenie może zawierać podstawowe obliczenia - '{q1_id} + {q2_id}', wyrażenia logiczne, takie jak '{wiek} > 60' oraz funkcje: 'iif()', 'today()', 'age()', 'min()', 'max()', 'avg()' itp. Wartość określona przez to wyrażenie służy jako początkowa wartość domyślna, która może zostać zastąpiona przez ręczne wprowadzanie danych przez respondenta.",
    // "Use the magic wand icon to set a conditional rule that determines when a respondent's input is reset to the value based on the \"Default value expression\" or \"Set value expression\" or to the \"Default answer\" value (if either is set)."
    resetValueIf: "Użyj ikony magicznej różdżki, aby ustawić regułę warunkową, która określa, kiedy dane wejściowe respondenta są resetowane do wartości na podstawie \"Wyrażenia wartości domyślnej\" lub \"Wyrażenia wartości domyślnej\" lub wartości \"Odpowiedź domyślna\" (jeśli którakolwiek z nich jest ustawiona).",
    // "Use the magic wand icon to set a conditional rule that determines when to run the \"Set value expression\" and dynamically assign the resulting value as a response."
    setValueIf: "Użyj ikony magicznej różdżki, aby ustawić regułę warunkową, która określa, kiedy uruchomić \"Wyrażenie wartości zestawu\" i dynamicznie przypisać wynikową wartość jako odpowiedź.",
    // "Specify an expression that defines the value to be set when the conditions in the \"Set value if\" rule are met. The expression can include basic calculations - `{q1_id} + {q2_id}`, Boolean expressions, such as `{age} > 60`, and functions: `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc. The value determined by this expression can be overridden by a respondent's manual input."
    setValueExpression: "Określ wyrażenie definiujące wartość, która ma zostać ustawiona, gdy zostaną spełnione warunki reguły \"Ustaw wartość, jeśli\". Wyrażenie może zawierać podstawowe obliczenia - '{q1_id} + {q2_id}', wyrażenia logiczne, takie jak '{wiek} > 60' oraz funkcje: 'iif()', 'today()', 'age()', 'min()', 'max()', 'avg()' itp. Wartość określona przez to wyrażenie może zostać zastąpiona przez ręczne wprowadzenie danych przez respondenta.",
    // "Survey Creator allows you to manually adjust the inline widths of form elements to control the layout. If this doesn't produce the desired outcome, you can enable the grid layout, which structures form elements using a column-based system. To configure layout columns, select a page or panel and use the \"Question Settings\" → \"Grid columns\" table. To adjust how many columns a question spans, select it and set the desired value in the \"Layout\" → \"Column span\" field."
    gridLayoutEnabled: "Kreator ankiet umożliwia ręczne dostosowanie szerokości elementów formularza w tekście w celu kontrolowania układu. Jeśli nie przyniesie to pożądanego rezultatu, można włączyć układ siatki, w którym struktury tworzą elementy przy użyciu systemu opartego na kolumnach. Aby skonfigurować kolumny układu, wybierz stronę lub panel i użyj tabeli \"Ustawienia pytań\" → \"Kolumny siatki\". Aby dostosować liczbę kolumn obejmujących pytanie, zaznacz je i ustaw żądaną wartość w polu \"Układ\" → \"Zakres kolumn\".",
    question: {
      // "A question ID that is not visible to respondents."
      name: "Identyfikator pytania, który nie jest widoczny dla respondentów.",
      // "Type a question subtitle."
      description: "Wpisz podtytuł pytania.",
      // "Use the magic wand icon to set a conditional rule that determines question visibility."
      visibleIf: "Użyj ikony magicznej różdżki, aby ustawić regułę warunkową, która określa widoczność pytania.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the question."
      enableIf: "Użyj ikony magicznej różdżki, aby ustawić regułę warunkową, która wyłącza tryb tylko do odczytu dla pytania.",
      // "Use the magic wand icon to set a conditional rule that prevents survey advancing or submission unless the question received an answer."
      requiredIf: "Użyj ikony magicznej różdżki, aby ustawić regułę warunkową, która uniemożliwia przejście do przodu lub przesłanie ankiety, chyba że na pytanie otrzymano odpowiedź.",
      // [Auto-translated] "Unselect to display the question in one line with the previous question or panel. The setting doesn't apply if the question is the first element in your form."
      startWithNewLine: "Usuń zaznaczenie, aby wyświetlić pytanie w jednym wierszu z poprzednim pytaniem lub panelem. To ustawienie nie ma zastosowania, jeśli pytanie jest pierwszym elementem formularza.",
      // "Repositions the question to the end of a selected page."
      page: "Zmienia położenie pytania na końcu zaznaczonej strony.",
      // "Choose from: \"Expanded\" - the question box is displayed in full and can be collapsed; \"Collapsed\" - the question box displays only the title and description and can be expanded; \"Locked\" - the question box is displayed in full and cannot be collapsed."
      state: "Do wyboru: \"Rozwinięte\" - pole pytania wyświetla się w całości i można je zwinąć; \"Zwinięte\" - pole pytania wyświetla tylko tytuł i opis i można je rozwinąć; \"Zablokowane\" - pole pytania jest wyświetlane w całości i nie można go zwinąć.",
      // "Overrides title alignment rules defined on a panel, page, or survey level. When set to \"Hidden\", it also hides question descriptions. The \"Inherit\" option applies any higher-level settings (if set) or survey-level setting (\"Top\" by default)."
      titleLocation: "Zastępuje reguły wyrównania tytułów zdefiniowane na poziomie panelu, strony lub ankiety. Opcja \"Dziedzicz\" stosuje wszystkie ustawienia wyższego poziomu (jeśli są ustawione) lub ustawienia na poziomie ankiety (domyślnie \"Góra\").",
      // "The \"Inherit\" option applies the survey-level setting (\"Under the question title\" by default)."
      descriptionLocation: "Opcja \"Dziedzicz\" stosuje ustawienie na poziomie ankiety (domyślnie \"Pod tytułem pytania\").",
      // "Sets the location of an error message in relation to the question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box. The \"Inherit\" option applies the survey-level setting (\"Top\" by default)."
      errorLocation: "Ustawia lokalizację komunikatu o błędzie w odniesieniu do pytania z nieprawidłowymi danymi wejściowymi. Wybierz pomiędzy: \"Góra\" - tekst błędu jest umieszczany w górnej części pola pytania; \"Na dole\" — tekst błędu jest umieszczany u dołu pola pytania. Opcja \"Dziedzicz\" stosuje ustawienie na poziomie ankiety (domyślnie \"Góra\").",
      // "Adds space or margin between the question content and the left border of the question box."
      indent: "Dodaje spację lub margines między treścią pytania a lewą krawędzią pola pytania.",
      // "Sets the width of the question in proportion to other survey elements in the same line. Accepts CSS values (px, %, in, pt, etc.)."
      width: "Ustawia szerokość pytania proporcjonalnie do innych elementów ankiety w tym samym wierszu. Akceptuje wartości CSS (px, %, in, pt itp.).",
      // "Choose from: \"On lost focus\" - the value is updated when the input field loses focus; \"While typing\" - the value is updated in real-time, as users are typing. The \"Inherit\" option applies the survey-level setting (\"On lost focus\" by default)."
      textUpdateMode: "Do wyboru: \"W przypadku utraty fokusu\" - wartość jest aktualizowana, gdy pole wejściowe traci fokus; \"Podczas pisania\" - wartość jest aktualizowana w czasie rzeczywistym, w miarę pisania przez użytkowników. Opcja \"Dziedzicz\" stosuje ustawienie na poziomie ankiety (domyślnie \"Po utracie fokusu\").",
      // [Auto-translated] "You can use any web service as a data source for multiple-choice questions. To populate choice values, enter the URL of the service providing the data."
      url: "Możesz użyć dowolnej usługi internetowej jako źródła danych dla pytań wielokrotnego wyboru. Aby wypełnić wartości wyborów, wprowadź adres URL usługi udostępniającej dane.",
      // [Auto-translated] "A comparison operation used to filter the drop-down list."
      searchMode: "Operacja porównania używana do filtrowania listy rozwijanej.",
      // [Auto-translated] "Long texts in choice options will automatically generate line breaks to fit within the drop-down menu. Unselect if you want the texts to clip."
      textWrapEnabled: "Długie teksty w opcjach wyboru automatycznie wygenerują podziały wierszy, aby zmieścić się w menu rozwijanym. Usuń zaznaczenie, jeśli chcesz, aby teksty zostały przycięte.",
      // [Auto-translated] "Specifies how many columns this question spans within the grid layout."
      effectiveColSpan: "Określa, ile kolumn obejmuje to pytanie w układzie siatki.",
      // [Auto-translated] "Specifies how the question appears when it is read-only. \"Read-Only\" displays the question with its usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the parent panel, page, or survey (\"Read-Only\" by default)."
      readOnlyMode: "Określa, jak pytanie pojawia się, gdy jest tylko do odczytu. \"Tylko do odczytu\" wyświetla pytanie z jego standardowymi kontrolkami wprowadzania, ale wyłączone dla edycji. \"Widok\" wyświetla odpowiedzi jako tekst lub inne elementy nieinteraktywne. \"Dziedzicz\" używa trybu ustawionego dla panelu nadrzędnego, strony lub ankiety (\"Domyślnie tylko do odczytu\").",
      // [Auto-translated] "Displays hints for available keyboard actions below this question. The \"Inherit\" option applies the survey-level setting."
      showKeyboardHints: "Poniżej tego pytania wyświetlane są wskazówki dotyczące dostępnych czynności klawiatury. Opcja \"Dziedzicz\" stosuje ustawienie na poziomie ankiety."
    },
    surveyvalidator: {
      // "Use the magic wand icon to define when the question's value is considered valid."
      expression: "Użyj ikony magicznej różdżki, aby określić, kiedy wartość pytania jest uznawana za prawidłową.",
      // [Auto-translated] "Errors block progress until resolved. Warnings highlight issues but allow to continue. Informational notes offer additional context or neutral guidance. When using warnings or informational notes, we recommend enabling immediate validation: \"Survey\" → \"Validation\" → \"Run validation\" → \"After an answer has changed\"."
      notificationType: "Błędy blokują postęp do momentu ich rozwiązania. Ostrzeżenia wskazują problemy, ale pozwalają kontynuować. Notatki informacyjne oferują dodatkowy kontekst lub neutralne wskazówki. W przypadku korzystania z ostrzeżeń lub notatek informacyjnych zalecamy włączenie natychmiastowej walidacji: \"Ankieta\" → \"Walidacja\" → \"Uruchom walidację\" → \"Po zmianie odpowiedzi\"."
    },
    signaturepad: {
      // "Sets the width of the displayed signature area and the resulting image."
      signatureWidth: "Ustawia szerokość wyświetlanego obszaru podpisu i wynikowego obrazu.",
      // "Sets the height of the displayed signature area and the resulting image."
      signatureHeight: "Ustawia wysokość wyświetlanego obszaru podpisu i wynikowego obrazu.",
      // "Select if you want the signature area to fill all available space within the question box while maintaining the default 3:2 aspect ratio. When custom width and height values are set, the setting will keep the aspect ratio of these dimensions."
      signatureAutoScaleEnabled: "Wybierz, czy chcesz, aby obszar podpisu wypełniał całą dostępną przestrzeń w polu pytania, zachowując domyślny współczynnik proporcji 3:2. Po ustawieniu niestandardowych wartości szerokości i wysokości ustawienie zachowa proporcje tych wymiarów."
    },
    file: {
      // "Specifies the display height of uploaded images in the preview and the actual height of images taken with the camera. In single file upload mode, the display height is limited by the preview area; in multiple file upload mode, it is limited by the thumbnail area."
      imageHeight: "Określa wysokość wyświetlania przesyłanych obrazów w podglądzie oraz rzeczywistą wysokość zdjęć wykonanych aparatem. W trybie przesyłania pojedynczego pliku wysokość wyświetlania jest ograniczona przez obszar podglądu; W trybie przesyłania wielu plików jest on ograniczony przez obszar miniatur.",
      // "Specifies the display width of uploaded images in the preview and the actual width of images taken with the camera. In single file upload mode, the display width is limited by the preview area; in multiple file upload mode, it is limited by the thumbnail area."
      imageWidth: "Określa szerokość wyświetlania przesyłanych obrazów w podglądzie oraz rzeczywistą szerokość zdjęć wykonanych aparatem. W trybie przesyłania pojedynczego pliku szerokość wyświetlania jest ograniczona przez obszar podglądu; W trybie przesyłania wielu plików jest on ograniczony przez obszar miniatur.",
      // [Auto-translated] "Displays thumbnail previews for uploaded files when possible. Unselect if you want to show file icons instead."
      allowImagesPreview: "Wyświetla podgląd miniatur przesłanych plików, jeśli to możliwe. Usuń zaznaczenie, jeśli zamiast tego chcesz wyświetlać ikony plików.",
      // [Auto-translated] "Triggers a prompt asking to confirm the file deletion."
      confirmDelete: "Uruchamia się komunikat o potwierdzeniu usunięcia pliku."
    },
    image: {
      // "The \"Auto\" option automatically determines the suitable mode for display - Image, Video, or YouTube - based on the source URL provided."
      contentMode: "Opcja \"Auto\" automatycznie określa odpowiedni tryb wyświetlania - Obraz, Wideo lub YouTube - na podstawie podanego źródłowego adresu URL."
    },
    imagepicker: {
      // [Auto-translated] "Overrides the minimum and maximum height values."
      imageHeight: "Zastępuje minimalne i maksymalne wartości wysokości.",
      // [Auto-translated] "Overrides the minimum and maximum width values."
      imageWidth: "Zastępuje minimalne i maksymalne wartości szerokości.",
      // [Auto-translated] "\"Value\" serves as an item ID used in conditional rules; \"Text\" is displayed to respondents."
      choices: "\"Wartość\" służy jako identyfikator elementu używany w regułach warunkowych; Respondentom wyświetlany jest \"Tekst\".",
      // "Choose between \"Image\" and \"Video\" to set the content mode of the media selector. If \"Image\" is selected, ensure that all options provided are image files in the following formats: JPEG, GIF, PNG, APNG, SVG, BMP, ICO. Similarly, if \"Video\" is selected, ensure that all options are direct links to video files in the following formats: MP4, MOV, WMV, FLV, AVI, MKV. Please note that YouTube links are not supported for video options."
      contentMode: "Wybierz pomiędzy \"Obraz\" i \"Wideo\", aby ustawić tryb zawartości selektora multimediów. W przypadku wybrania opcji \"Obraz\" upewnij się, że wszystkie dostępne opcje są plikami graficznymi w następujących formatach: JPEG, GIF, PNG, APNG, SVG, BMP, ICO. Podobnie, jeśli wybrana jest opcja \"Wideo\", upewnij się, że wszystkie opcje są bezpośrednimi linkami do plików wideo w następujących formatach: MP4, MOV, WMV, FLV, AVI, MKV. Należy pamiętać, że linki do YouTube nie są obsługiwane w przypadku opcji wideo."
    },
    comment: {
      // [Auto-translated] "Sets the number of displayed lines in the input field. If the input takes up more lines, the scroll bar will appear."
      rows: "Ustawia liczbę wyświetlanych wierszy w polu wprowadzania. Jeśli dane wejściowe zajmują więcej wierszy, pojawi się pasek przewijania."
    },
    // survey templates
    survey: {
      // "Select if you want to prevent respondents from filling out your survey."
      readOnly: "Wybierz, czy chcesz uniemożliwić respondentom wypełnianie ankiety.",
      // [Auto-translated] "Specifies how read-only questions appear, including on the preview page. \"Read-Only\" (default) displays questions with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements."
      readOnlyMode: "Określa, jak pojawiają się pytania tylko do czytania, w tym na stronie podglądowej. \"Tylko do czytania\" (domyślnie) wyświetla pytania z ich standardowymi kontrolkami wprowadzania, ale wyłączone do edycji. \"Widok\" wyświetla odpowiedzi jako tekst lub inne elementy nieinteraktywne.",
      // "Sets the location of the progress bar. The \"Auto\" value displays the progress bar above or below the survey header."
      progressBarLocation: "Ustawia położenie paska postępu. Wartość \"Auto\" wyświetla pasek postępu powyżej lub poniżej nagłówka ankiety."
    },
    filter: {
      // [Auto-translated] "Select a Multi-Select Matrix or Dynamic Matrix to filter its rows, or a Dynamic Panel to filter its entries."
      targetQuestion: "Wybierz Macierz wielokrotnego wyboru lub macierz dynamiczną, aby filtrować wiersze, albo panel dynamiczny, aby filtrować wpisy.",
      // [Auto-translated] "When you select a question under **Question to filter**, Survey Creator adds its visible matrix columns or panel questions as filter fields. Remove fields to exclude them from filtering and search. You can also add fields based on hidden columns or questions."
      fields: "Gdy wybierzesz pytanie w sekcji **Pytanie do filtrowania**, Kreator ankiety dodaje jego widoczne kolumny macierzowe lub pytania panelowe jako pola filtra. Usuń pola, aby wykluczyć je z filtrowania i wyszukiwania. Możesz także dodawać pola na podstawie ukrytych kolumn lub pytań.",
      // [Auto-translated] "The preset applied when the survey starts."
      defaultPreset: "Ustawienie wstępne zastosowane na początku ankiety.",
      // [Auto-translated] "The search bar looks for matches in the selected fields. Leave empty to search in all available fields."
      searchFields: "Pasek wyszukiwania szuka dopasowań w wybranych polach. Pozostaw puste, aby wyszukiwać we wszystkich dostępnych polach."
    },
    filterpreset: {
      // [Auto-translated] "Use field names in curly brackets, for example: {price} < 20 and {category} anyof ['Beverages']."
      expression: "Używaj nazw pól w nawiasach spiralnych, na przykład: {price} < 20 oraz {category} dowolnego z ['Napojów']."
    },
    filterfield: {
      // [Auto-translated] "Select the operators users can apply when filtering by this field. Leave empty to offer all operators supported by the field type."
      operators: "Wybierz operatory, które użytkownicy mogą stosować podczas filtrowania według tego pola. Pozostaw puste, aby zaoferować wszystkie operatory obsługiwane przez dany typ pola."
    },
    matrixdropdowncolumn: {
      // "A column ID that is not visible to respondents."
      name: "Identyfikator kolumny, który nie jest widoczny dla respondentów.",
      // "When enabled for a column, a respondent is required to provide a unique response for each question within this column."
      isUnique: "Po włączeniu tej opcji dla kolumny respondent musi udzielić unikatowej odpowiedzi na każde pytanie w tej kolumnie.",
      // "Sets the number of displayed lines in the input field. If the input takes up more lines, the scroll bar will appear."
      rows: "Ustawia liczbę wyświetlanych wierszy w polu wprowadzania. Jeśli dane wejściowe zajmują więcej wierszy, pojawi się pasek przewijania.",
      // "Use the magic wand icon to set a conditional rule that determines column visibility."
      visibleIf: "Użyj ikony magicznej różdżki, aby ustawić regułę warunkową, która określa widoczność kolumny.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the column."
      enableIf: "Użyj ikony magicznej różdżki, aby ustawić regułę warunkową, która wyłącza tryb tylko do odczytu dla kolumny.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "Użyj ikony magicznej różdżki, aby ustawić regułę warunkową, która uniemożliwia przesłanie ankiety, chyba że co najmniej jedno zagnieżdżone pytanie ma odpowiedź.",
      // "When selected, creates an individual column for each choice option."
      showInMultipleColumns: "Gdy ta opcja jest zaznaczona, tworzy osobną kolumnę dla każdej opcji wyboru.",
      // [Auto-translated] "Arranges choice options in a multi-column layout. When set to 0, the options are displayed in a single line. When set to -1, the actual value is inherited from the \"Nested column count\" property of the parent matrix."
      colCount: "Rozmieszcza opcje wyboru w układzie wielokolumnowym. Po ustawieniu wartości 0 opcje są wyświetlane w jednym wierszu. Po ustawieniu wartości -1 rzeczywista wartość jest dziedziczona z właściwości \"Liczba kolumn zagnieżdżonych\" macierzy nadrzędnej.",
      // [Auto-translated] "Specifies how cells in this column appear when they are read-only. \"Read-Only\" displays the cells with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the matrix or survey (\"Read-Only\" by default)."
      readOnlyMode: "Określa, jak komórki w tej kolumnie pojawiają się, gdy są tylko do odczytu. \"Tylko do odczytu\" wyświetla komórki z ich standardowymi kontrolkami wejściowymi, ale wyłączone dla edycji. \"Widok\" wyświetla odpowiedzi jako tekst lub inne elementy nieinteraktywne. \"Dziedzicz\" używa trybu ustawionego dla macierzy lub ankiety (\"Domyślnie tylko do odczytu\")."
    },
    slider: {
      // "The lowest number that users can select."
      min: "Najniższa liczba, jaką mogą wybrać użytkownicy.",
      // "The highest number that users can select."
      max: "Najwyższa liczba, jaką mogą wybrać użytkownicy.",
      // "The interval between selectable scale values. For example, a step of 5 will allow users to select 0, 5, 10, etc."
      step: "Interwał między możliwymi do wybrania wartościami skali. Na przykład krok 5 pozwoli użytkownikom wybrać 0, 5, 10 itd.",
      // "The minimum distance between the slider thumbs a user can set."
      minRangeLength: "Minimalna odległość między kciukami suwaka, jaką może ustawić użytkownik.",
      // "The maximum distance between the slider thumbs a user can set."
      maxRangeLength: "Maksymalna odległość między kciukami suwaka, jaką może ustawić użytkownik.",
      // "Specifies how many scale labels to generate. A value of -1 means the number is calculated automatically based on the Min value and Max value."
      labelCount: "Określa, ile etykiet skali ma zostać wygenerowanych. Wartość -1 oznacza, że liczba jest obliczana automatycznie na podstawie wartości Min. i Wartości Max.",
      // "Use `{0}` as a placeholder for the actual value."
      labelFormat: "Użyj \"{0}\" jako symbolu zastępczego dla rzeczywistej wartości.",
      // "Allows you to define custom labels at specific values and optionally assign corresponding text to them (e.g., 0 = \"Poor\", 100 = \"Excellent\")."
      customLabels: "Umożliwia definiowanie etykiet niestandardowych o określonych wartościach i opcjonalnie przypisywanie do nich odpowiedniego tekstu (np. 0 = \"Słaby\", 100 = \"Doskonały\").",
      // "Use `{0}` as a placeholder for the actual value."
      tooltipFormat: "Użyj \"{0}\" jako symbolu zastępczego dla rzeczywistej wartości.",
      // "Allows users to move one thumb past the other."
      allowSwap: "Umożliwia użytkownikom przesuwanie jednego kciuka obok drugiego.",
      // [Auto-translated] "Displays a button that clears the selected slider value and sets it to undefined."
      allowClear: "Wyświetla przycisk, który czyści wybraną wartość suwaka i ustawia ją na niezdefiniowaną.",
      // "Defines the slider's minimum value dynamically using an expression. Supports basic calculations (e.g, `{q1_id} + {q2_id}`), Boolean logic (e.g., `{age} > 60`), and functions like `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, and more."
      minValueExpression: "Dynamicznie definiuje minimalną wartość suwaka za pomocą wyrażenia. Obsługuje podstawowe obliczenia (np. '{q1_id} + {q2_id}'), logikę logiczną (np. '{wiek} > 60') oraz funkcje takie jak 'iif()', 'today()', 'age()', 'min()', 'max()', 'avg()' i inne.",
      // "Defines the slider's maximum value dynamically using an expression. Supports basic calculations (e.g, `{q1_id} + {q2_id}`), Boolean logic (e.g., `{age} > 60`), and functions like `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, and more."
      maxValueExpression: "Dynamicznie definiuje maksymalną wartość suwaka za pomocą wyrażenia. Obsługuje podstawowe obliczenia (np. '{q1_id} + {q2_id}'), logikę logiczną (np. '{wiek} > 60') oraz funkcje takie jak 'iif()', 'today()', 'age()', 'min()', 'max()', 'avg()' i inne."
    },
    // [Auto-translated] "Makes this choice exclusive. When selected by a user, it will automatically deselect all other options in the question."
    isExclusive: "To sprawia, że ten wybór jest wyjątkowy. Po wybraniu przez użytkownika automatycznie odznaczy wszystkie inne opcje w pytaniu.",
    matrixcolumn: {
      // [Auto-translated] "Makes checkboxes in this column exclusive. When selected by a user, they will automatically deselect all other checkboxes in the same row."
      isExclusive: "Sprawia, że pola wyboru w tej kolumnie są wyłączne. Po wybraniu przez użytkownika automatycznie odznaczą one wszystkie inne pola wyboru w tym samym wierszu."
    },
    // [Auto-translated] "Select if uppercase and lowercase letters in the regular expression must be treated as equivalent."
    caseInsensitive: "Wybierz, czy wielkie i małe litery w wyrażeniu regularnym mają być traktowane jako równoważne.",
    // "Choose from: \"Static\" - sets a fixed width; \"Responsive\" - makes the survey occupy the full width of the screen; \"Auto\" - applies either of the two depending on the question types used."
    widthMode: "Do wyboru: \"Statyczny\" - ustawia stałą szerokość; \"Responsywny\" - sprawia, że ankieta zajmuje całą szerokość ekranu; \"Auto\" – stosuje jedną z tych dwóch opcji w zależności od użytych typów pytań.",
    // [Auto-translated] "Assign a unique cookie value for your survey. The cookie will be set in a respondent's browser upon survey completion to prevent repetitive survey submissions."
    cookieName: "Przypisz unikalną wartość pliku cookie do swojej ankiety. Plik cookie zostanie umieszczony w przeglądarce respondenta po wypełnieniu ankiety, aby zapobiec powtarzającemu się przesyłaniu ankiety.",
    // [Auto-translated] "Paste an image link (no size limits) or click the folder icon to browse a file from your computer (up to 64KB)."
    logo: "Wklej link do obrazu (bez ograniczeń rozmiaru) lub kliknij ikonę folderu, aby przeglądać plik z komputera (do 64 KB).",
    // [Auto-translated] "Sets a logo width in CSS units (px, %, in, pt, etc.)."
    logoWidth: "Ustawia szerokość logo w jednostkach CSS (px, %, in, pt itd.).",
    // [Auto-translated] "Sets a logo height in CSS units (px, %, in, pt, etc.)."
    logoHeight: "Ustawia wysokość logo w jednostkach CSS (px, %, in, pt itd.).",
    // "Choose from: \"None\" - image maintains its original size; \"Contain\" - image is resized to fit while maintaining its aspect ratio; \"Cover\" - image fills the entire box while maintaining its aspect ratio; \"Fill\" - image is stretched to fill the box without maintaining its aspect ratio."
    logoFit: "Do wyboru: \"Brak\" - obraz zachowuje swój oryginalny rozmiar; \"Zawieraj\" - rozmiar obrazu jest zmieniany tak, aby pasował przy zachowaniu proporcji; \"Okładka\" - obraz wypełnia całe pole z zachowaniem proporcji; \"Wypełnij\" - obraz jest rozciągany w celu wypełnienia pola bez zachowania jego proporcji.",
    // [Auto-translated] "Select if you want the survey to auto-advance to the next page once a respondent has answered all questions on the current page. This feature won't apply if the last question on the page is open-ended or allows multiple answers."
    autoAdvanceEnabled: "Wybierz, czy chcesz, aby ankieta automatycznie przechodziła do następnej strony, gdy respondent odpowie na wszystkie pytania na bieżącej stronie. Ta funkcja nie będzie miała zastosowania, jeśli ostatnie pytanie na stronie jest otwarte lub umożliwia udzielenie wielu odpowiedzi.",
    // [Auto-translated] "Select if you want the survey to complete automatically after a respondent answers all questions."
    autoAdvanceAllowComplete: "Wybierz, jeśli chcesz, aby ankieta była wypełniana automatycznie po udzieleniu odpowiedzi respondenta na wszystkie pytania.",
    // [Auto-translated] "Sets the visibility of navigation buttons on a page."
    showNavigationButtons: "Ustawia widoczność przycisków nawigacyjnych na stronie.",
    // [Auto-translated] "Sets the location of navigation buttons on a page."
    navigationButtonsLocation: "Określa położenie przycisków nawigacyjnych na stronie.",
    // [Auto-translated] "Enable the preview page with all or answered questions only."
    showPreviewBeforeComplete: "Włącz stronę podglądu ze wszystkimi pytaniami lub tylko odpowiedziami.",
    // [Auto-translated] "Adds the preview page as the last step to the table of contents and to the progress bar of the \"Completed pages\" type."
    showPreviewInNavigation: "Dodaje stronę podglądu jako ostatni krok do spisu treści oraz do paska postępu typu \"Zakończone strony\".",
    // "Applies to all questions within the survey. This setting can be overridden by title alignment rules at lower levels: panel, page, or question. A lower-level setting will override those on a higher level."
    questionTitleLocation: "Dotyczy wszystkich pytań w ankiecie. To ustawienie może zostać zastąpione przez reguły wyrównania tytułu na niższych poziomach: panelu, strony lub pytania. Ustawienie niższego poziomu zastąpi ustawienia wyższego poziomu.",
    // [Auto-translated] "A symbol or a sequence of symbols indicating that an answer is required."
    requiredMark: "Symbol lub sekwencja symboli wskazująca, że odpowiedź jest wymagana.",
    // [Auto-translated] "Enter a number or letter with which you want to start numbering."
    questionStartIndex: "Wprowadź cyfrę lub literę, od której chcesz rozpocząć numerację.",
    // "Sets the location of an error message in relation to the question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box."
    questionErrorLocation: "Ustawia lokalizację komunikatu o błędzie w odniesieniu do pytania z nieprawidłowymi danymi wejściowymi. Wybierz pomiędzy: \"Góra\" - tekst błędu jest umieszczany w górnej części pola pytania; \"Na dole\" — tekst błędu jest umieszczany u dołu pola pytania.",
    // [Auto-translated] "Select if you want the first input field on each page ready for text entry."
    autoFocusFirstQuestion: "Wybierz, jeśli chcesz, aby pierwsze pole wejściowe na każdej stronie było gotowe do wprowadzenia tekstu.",
    // [Auto-translated] "Displays letters (A, B, C, ...) next to choices in Radio Button Group, Checkboxes, and Image Picker questions. Respondents can select choices by pressing the corresponding letter keys. You can override this setting for individual questions."
    choiceShortcutsEnabled: "Wyświetla litery (A, B, C, ...) obok opcji w pytaniach Grupa Przycisków Radiowych, Pola Checkboxa oraz Wybór Obrazów. Respondenci mogą wybierać wybory, naciskając odpowiednie klawisze literowe. Możesz nadpisać to ustawienie dla poszczególnych pytań.",
    checkboxbase: {
      // [Auto-translated] "Displays letters (A, B, C, ...) next to choices and lets respondents select them by pressing the corresponding letter keys. The \"Inherit\" option uses the survey-level setting."
      choiceShortcutsEnabled: "Wyświetla litery (A, B, C, ...) obok opcji i pozwala respondentom wybrać je przez naciśnięcie odpowiednich klawiszy literowych. Opcja \"Dziedzicz\" wykorzystuje ustawienie na poziomie ankiety."
    },
    // [Auto-translated] "Displays hints for available keyboard actions below questions. You can override this setting for individual questions."
    showKeyboardHints: "Poniżej pytań wyświetlane są wskazówki dotyczące dostępnych czynności klawiatury. Możesz nadpisać to ustawienie dla poszczególnych pytań.",
    // "Keeps the original order of questions or randomizes them. The effect of this setting is only visible in the Preview tab."
    questionOrder: "Zachowuje pierwotną kolejność pytań lub losuje je. Efekt tego ustawienia jest widoczny tylko na karcie Podgląd.",
    // [Auto-translated] "For text entry questions only."
    maxTextLength: "Tylko w przypadku pytań tekstowych.",
    // [Auto-translated] "For question comments only."
    maxCommentLength: "Tylko w przypadku komentarzy do pytań.",
    // [Auto-translated] "Sets the number of displayed lines in text areas for question comments. If the input takes up more lines, the scroll bar appears."
    commentAreaRows: "Ustawia liczbę wierszy wyświetlanych w obszarach tekstowych dla komentarzy do pytań. Jeśli dane wejściowe zajmują więcej wierszy, pojawi się pasek przewijania.",
    // [Auto-translated] "Select if you want question comments and Long Text questions to auto-grow in height based on the entered text length."
    autoGrowComment: "Zaznacz, jeśli chcesz, aby komentarze do pytań i pytania z długim tekstem automatycznie zwiększały się na podstawie wprowadzonej długości tekstu.",
    // [Auto-translated] "For question comments and Long Text questions only."
    allowResizeComment: "Tylko w przypadku komentarzy do pytań i pytań z długim tekstem.",
    // [Auto-translated] "Custom variables serve as intermediate or auxiliary variables used in form calculations. They take respondent inputs as source values. Each custom variable has a unique name and an expression it's based on."
    calculatedValues: "Zmienne niestandardowe służą jako zmienne pośrednie lub pomocnicze używane w obliczeniach formularzy. Przyjmują dane wejściowe respondentów jako wartości źródłowe. Każda zmienna niestandardowa ma unikatową nazwę i wyrażenie, na którym jest oparta.",
    // [Auto-translated] "Select if you wish the calculated value of the expression to be saved along with survey results."
    includeIntoResult: "Wybierz, czy obliczona wartość wyrażenia ma być zapisywana wraz z wynikami ankiety.",
    // [Auto-translated] "When selected, the value stays empty until the respondent completes the survey. Leave this setting off if the value needs to update as answers change, or if a condition, trigger, or other expression uses it during the survey."
    calculateOnComplete: "Po wybraniu wartość pozostaje pusta, dopóki respondent nie ukończy ankiety. Pozostaw to ustawienie, jeśli wartość musi się aktualizować wraz ze zmianą odpowiedzi lub jeśli warunek, wyzwalacz lub inne wyrażenie używa jej podczas ankiety.",
    // "A trigger is an event or condition that is based on an expression. Once the expression is evaluated to \"true\", a trigger sets off an action. Such an action can optionally have a target question it affects."
    triggers: "Wyzwalacz to zdarzenie lub warunek oparty na wyrażeniu. Gdy wyrażenie zostanie ocenione na wartość \"true\", wyzwalacz uruchamia akcję. Taka akcja może opcjonalnie mieć pytanie docelowe, na które wpływa.",
    // [Auto-translated] "Choose whether or not to clear values for questions hidden by conditional logic and when to do it."
    clearInvisibleValues: "Wybierz, czy chcesz wyczyścić wartości pytań ukrytych przez logikę warunkową i kiedy to zrobić.",
    // "Choose from: \"On lost focus\" - the value is updated when the input field loses focus; \"While typing\" - the value is updated in real-time, as users are typing."
    textUpdateMode: "Do wyboru: \"W przypadku utraty fokusu\" - wartość jest aktualizowana, gdy pole wejściowe traci fokus; \"Podczas pisania\" - wartość jest aktualizowana w czasie rzeczywistym, w miarę pisania przez użytkowników.",
    // [Auto-translated] "The left value serves as a column ID used in conditional rules, the right value is displayed to respondents."
    columns: "Lewa wartość służy jako identyfikator kolumny używany w regułach warunkowych, prawa wartość jest wyświetlana respondentom.",
    // "The left value serves as a row ID used in conditional rules, the right value is displayed to respondents."
    rows: "Lewa wartość służy jako identyfikator wiersza używany w regułach warunkowych, prawa wartość jest wyświetlana respondentom.",
    // [Auto-translated] "Accepts CSS values (px, %, in, pt, etc.)."
    columnMinWidth: "Akceptuje wartości CSS (px, %, in, pt itp.).",
    // [Auto-translated] "Accepts CSS values (px, %, in, pt, etc.)."
    rowTitleWidth: "Akceptuje wartości CSS (px, %, in, pt itp.).",
    // [Auto-translated] "Visible only if at least one column displays total values set with \"Aggregation method\" or \"Total value expression\"."
    totalText: "Widoczne tylko wtedy, gdy co najmniej jedna kolumna wyświetla łączne wartości ustawione za pomocą opcji \"Metoda agregacji\" lub \"Wyrażenie wartości całkowitej\".",
    // "Sets the location of an error message in relation to a cell with invalid input. The \"Inherit\" option applies the setting from the \"Error message alignment\" property."
    cellErrorLocation: "Ustawia lokalizację komunikatu o błędzie w odniesieniu do komórki z nieprawidłowymi danymi wejściowymi. Opcja \"Dziedzicz\" stosuje ustawienie z właściwości \"Wyrównanie komunikatu o błędzie\".",
    // "Sets the location of error messages for questions nested in detail sections. The \"Inherit\" option applies the setting from the \"Error message alignment\" property."
    detailErrorLocation: "Ustawia lokalizację komunikatów o błędach dla pytań zagnieżdżonych w sekcjach szczegółowych. Opcja \"Dziedzicz\" stosuje ustawienie z właściwości \"Wyrównanie komunikatu o błędzie\".",
    // "When the \"Prevent duplicate responses\" property is enabled, a respondent attempting to submit a duplicate entry will receive the following error message."
    keyDuplicationError: "Gdy właściwość \"Zapobiegaj zduplikowanym odpowiedziom\" jest włączona, respondent próbujący przesłać zduplikowany wpis otrzyma następujący komunikat o błędzie.",
    matrixdropdown: {
      // [Auto-translated] "When the \"Prevent duplicate responses\" property is enabled for a matrix column, a respondent attempting to submit a duplicate entry will receive the following error message."
      keyDuplicationError: "Gdy właściwość \"Zapobiegaj zduplikowanym odpowiedziom\" jest włączona dla kolumny macierzy, respondent próbujący przesłać zduplikowany wpis otrzyma następujący komunikat o błędzie."
    },
    // [Auto-translated] "Allows you to calculate total values based on an expression. The expression can include basic calculations (`{q1_id} + {q2_id}`), Boolean expressions (`{age} > 60`) and functions ('iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc.)."
    totalExpression: "Umożliwia obliczanie wartości całkowitych na podstawie wyrażenia. Wyrażenie może zawierać podstawowe obliczenia ('{q1_id} + {q2_id}'), wyrażenia logiczne ('{age} > 60') i funkcje ('iif()', 'today()', 'age()', 'min()', 'max()', 'avg()' itp.).",
    // "Reference a column ID to require a user to provide a unique response for each question within the specified column."
    keyName: "Jeśli określona kolumna zawiera identyczne wartości, ankieta zgłasza błąd \"Nieunikalna wartość klucza\".",
    // "Type a subtitle."
    description: "Wpisz napisy.",
    // [Auto-translated] "Choose a language to begin creating your survey. To add a translation, switch to a new language and translate the original text here or in the Translations tab."
    locale: "Wybierz język, aby rozpocząć tworzenie ankiety. Aby dodać tłumaczenie, przełącz się na nowy język i przetłumacz oryginalny tekst tutaj lub na karcie Tłumaczenia.",
    // "Sets the location of a detail section in relation to a row. Choose from: \"None\" - no detail section is added; \"Under the row\" - a detail section is placed under each row of the matrix; \"Under the row, display one detail section only\" - a detail section is displayed under a single row only, the remaining sections are collapsed."
    detailPanelMode: "Ustawia położenie sekcji szczegółów w odniesieniu do wiersza. Do wyboru: \"Brak\" - nie jest dodawane rozszerzenie; \"Pod wierszem\" - pod każdym rzędem macierzy umieszcza się rozwinięcie wiersza; \"Pod wierszem wyświetl tylko rozwinięcie jednego wiersza\" - rozwinięcie jest wyświetlane tylko pod jednym wierszem, pozostałe rozwinięcia wierszy są zwinięte.",
    // "Choose from: \"None\" - image maintains its original size; \"Contain\" - image is resized to fit while maintaining its aspect ratio; \"Cover\" - image fills the entire box while maintaining its aspect ratio; \"Fill\" - image is stretched to fill the box without maintaining its aspect ratio."
    imageFit: "Do wyboru: \"Brak\" - obraz zachowuje swój oryginalny rozmiar; \"Zawieraj\" - rozmiar obrazu jest zmieniany tak, aby pasował przy zachowaniu proporcji; \"Okładka\" - obraz wypełnia całe pole z zachowaniem proporcji; \"Wypełnij\" - obraz jest rozciągany w celu wypełnienia pola bez zachowania jego proporcji.",
    // "The \"Inherit\" option applies a survey-level setting (\"Disabled\" by default)."
    autoGrow: "Stopniowo zwiększa wysokość pola wprowadzania danych podczas wprowadzania danych. Zastępuje ustawienie \"Wysokość pola wprowadzania (w wierszach)\".",
    // [Auto-translated] "The \"Inherit\" option applies a survey-level setting (\"Enabled\" by default)."
    allowResize: "Opcja \"Dziedzicz\" stosuje ustawienie na poziomie ankiety (\"domyślnie włączone\").",
    // [Auto-translated] "A time interval in seconds after which the survey auto-advances to the \"Thank You\" page. When set to 0, counts the time spent on the survey."
    timeLimit: "Przedział czasu w sekundach, po przekroczeniu którego ankieta automatycznie przechodzi do strony \"Dziękujemy\". Po ustawieniu wartości 0 zlicza czas spędzony na ankiecie.",
    // [Auto-translated] "A time interval in seconds after which the survey auto-advances to the next page. Hides the \"Previous\" navigation button. When set to 0, counts the time spent on the current page."
    timeLimitPerPage: "Przedział czasu w sekundach, po przekroczeniu którego ankieta automatycznie przechodzi do następnej strony. Ukrywa przycisk nawigacyjny \"Poprzedni\". Po ustawieniu wartości 0 zlicza czas spędzony na bieżącej stronie.",
    // [Auto-translated] "Enable this option to trigger validation when a user focuses on an empty input field and then leaves it without making any changes."
    validateVisitedEmptyFields: "Włącz tę opcję, aby wyzwolić walidację, gdy użytkownik skupi się na pustym polu wejściowym, a następnie opuści je bez wprowadzania żadnych zmian.",
    page: {
      // "A page ID that is not visible to respondents."
      name: "Identyfikator strony, który nie jest widoczny dla respondentów.",
      // "Type a page subtitle."
      description: "Wpisz podtytuł strony.",
      // "A caption displayed on a navigation button in the progress bar or table of contents (TOC). If you leave this field empty, the navigation button will use the page title or page name. To enable the progress bar or TOC, go to \"Survey\" → \"Navigation\"."
      navigationTitle: "Podpis wyświetlany na przycisku nawigacyjnym na pasku postępu lub w spisie treści. Jeśli pozostawisz to pole puste, przycisk nawigacyjny użyje tytułu lub nazwy strony. Aby włączyć pasek postępu lub spis treści, przejdź do \"Ankieta\" → \"Nawigacja\".",
      // "A time interval in seconds after which the survey auto-advances to the next page. Hides the \"Previous\" navigation button. When set to 0, counts the time spent on the current page."
      timeLimit: "Przedział czasu w sekundach, po którym ankieta automatycznie przechodzi do następnej strony.",
      // "Use the magic wand icon to set a conditional rule that determines page visibility."
      visibleIf: "Użyj ikony magicznej różdżki, aby ustawić regułę warunkową, która określa widoczność strony.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the page."
      enableIf: "Użyj ikony magicznej różdżki, aby ustawić regułę warunkową, która wyłącza tryb tylko do odczytu dla strony.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "Użyj ikony magicznej różdżki, aby ustawić regułę warunkową, która uniemożliwia przesłanie ankiety, chyba że co najmniej jedno zagnieżdżone pytanie ma odpowiedź.",
      // "Applies to all questions within this page. When set to \"Hidden\", it also hides question descriptions. If you want to override this setting, define title alignment rules for individual questions or panels. The \"Inherit\" option applies the survey-level setting (\"Top\" by default)."
      questionTitleLocation: "Dotyczy wszystkich pytań na tej stronie. Jeśli chcesz zastąpić to ustawienie, zdefiniuj reguły wyrównania tytułów dla poszczególnych pytań lub paneli. Opcja \"Dziedzicz\" stosuje ustawienie na poziomie ankiety (domyślnie \"Góra\").",
      // [Auto-translated] "Sets consistent width for question titles when they are aligned to the left of their question boxes. Accepts CSS values (px, %, in, pt, etc.)."
      questionTitleWidth: "Ustawia spójną szerokość tytułów pytań, gdy są one wyrównane do lewej strony pól pytań. Akceptuje wartości CSS (px, %, in, pt itp.).",
      // "Sets the location of an error message in relation to the question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box. The \"Inherit\" option applies the survey-level setting (\"Top\" by default)."
      questionErrorLocation: "Ustawia lokalizację komunikatu o błędzie w odniesieniu do pytania z nieprawidłowymi danymi wejściowymi. Wybierz pomiędzy: \"Góra\" - tekst błędu jest umieszczany w górnej części pola pytania; \"Na dole\" — tekst błędu jest umieszczany u dołu pola pytania. Opcja \"Dziedzicz\" stosuje ustawienie na poziomie ankiety (domyślnie \"Góra\").",
      // "Keeps the original order of questions or randomizes them. The \"Inherit\" option applies the survey-level setting (\"Original\" by default). The effect of this setting is only visible in the Preview tab."
      questionOrder: "Zachowuje pierwotną kolejność pytań lub losuje je. Opcja \"Dziedzicz\" stosuje ustawienie na poziomie ankiety (domyślnie \"Oryginalne\"). Efekt tego ustawienia jest widoczny tylko na karcie Podgląd.",
      // "Sets the visibility of navigation buttons on the page. The \"Inherit\" option applies the survey-level setting, which defaults to \"Visible\"."
      showNavigationButtons: "Ustawia widoczność przycisków nawigacyjnych na stronie. Opcja \"Dziedzicz\" stosuje ustawienie na poziomie ankiety, które domyślnie ma wartość \"Widoczny\".",
      // [Auto-translated] "This table lets you configure each grid column on the page. It automatically sets the width percentage for each column based on the maximum number of elements in a row. To customize the grid layout, manually adjust these values and define the title width for all questions in each column."
      gridLayoutColumns: "Ta tabela umożliwia skonfigurowanie każdej kolumny siatki na stronie. Automatycznie ustawia procent szerokości dla każdej kolumny na podstawie maksymalnej liczby elementów w wierszu. Aby dostosować układ siatki, ręcznie dostosuj te wartości i zdefiniuj szerokość tytułu dla wszystkich pytań w każdej kolumnie.",
      // [Auto-translated] "Specifies how questions on this page appear when they are read-only. \"Read-Only\" displays the questions with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the survey (\"Read-Only\" by default)."
      readOnlyMode: "Określa, jak pytania na tej stronie pojawiają się, gdy są tylko do odczytu. \"Tylko do odczytu\" wyświetla pytania z ich standardowymi kontrolkami wprowadzania, ale wyłączone do edycji. \"Widok\" wyświetla odpowiedzi jako tekst lub inne elementy nieinteraktywne. \"Dziedzicz\" używa trybu ustawionego dla ankiety (\"Domyślnie tylko do odczytu\")."
    },
    // [Auto-translated] "Sets the location of a timer on a page."
    timerLocation: "Ustawia położenie czasomierza na stronie.",
    // "Choose from: \"Locked\" - users cannot expand or collapse entries; \"Collapse all\" - all entries start in a collapsed state; \"Expand all\" - all entries start in an expanded state; \"First expanded\" - only the first entry is initially expanded. Applies if \"Entry display mode\" is set to \"List\" and the \"Entry title pattern\" property is specified."
    panelsState: "Do wyboru: \"Zablokowany\" - użytkownicy nie mogą rozwijać ani zwijać paneli; \"Zwiń wszystko\" - wszystkie panele rozpoczynają się w stanie zwiniętym; \"Rozwiń wszystko\" - wszystkie panele rozpoczynają się w stanie rozwiniętym; \"Pierwszy rozwinięty\" - początkowo rozwijany jest tylko pierwszy panel.",
    // [Auto-translated] "Enter a shared property name within the array of objects that contains the image or video file URLs you want to display in the choice list."
    imageLinkName: "Wprowadź nazwę właściwości współużytkowanej w tablicy obiektów zawierających adresy URL obrazów lub plików wideo, które mają być wyświetlane na liście wyborów.",
    // "The left value serves as an item ID used in conditional rules, the right value is displayed to respondents."
    choices: "Lewa wartość służy jako identyfikator elementu używany w regułach warunkowych, prawa wartość jest wyświetlana respondentom.",
    // [Auto-translated] "Type a user-friendly title to display."
    title: "Wpisz przyjazny dla użytkownika tytuł do wyświetlenia.",
    // [Auto-translated] "Ensures that users won't complete the survey until files are uploaded."
    waitForUpload: "Gwarantuje, że użytkownicy nie ukończą ankiety, dopóki pliki nie zostaną przekazane.",
    // [Auto-translated] "Accepts CSS values (px, %, in, pt, etc.)."
    minWidth: "Akceptuje wartości CSS (px, %, in, pt itp.).",
    // [Auto-translated] "Accepts CSS values (px, %, in, pt, etc.)."
    maxWidth: "Akceptuje wartości CSS (px, %, in, pt itp.).",
    // "Accepts CSS values (px, %, in, pt, etc.)."
    width: "Akceptuje wartości CSS (px, %, in, pt itp.).",
    // [Auto-translated] "A join identifier is a custom key that you can assign to several questions to link them together and sync their values. These values will be merged into a single array or object and stored in survey results using the key as the property name."
    valueName: "Identyfikator sprzężenia to klucz niestandardowy, który można przypisać do kilku pytań, aby połączyć je ze sobą i zsynchronizować ich wartości. Wartości te zostaną scalone w pojedynczą tablicę lub obiekt i będą przechowywane w wynikach ankiety przy użyciu klucza jako nazwy właściwości.",
    // [Auto-translated] "A value displayed in HTML questions and in the dynamic titles and descriptions of survey elements when the question value is empty."
    defaultDisplayValue: "Wartość wyświetlana w pytaniach HTML oraz w dynamicznych tytułach i opisach elementów ankiety, gdy wartość pytania jest pusta.",
    // [Auto-translated] "In single- and multiple-selection question types, each choice option has an ID and display value. When selected, this setting shows a display value instead of an ID value in HTML questions and dynamic titles and descriptions of survey elements."
    useDisplayValuesInDynamicTexts: "W pytaniach typu jednokrotnego i wielokrotnego wyboru każda opcja wyboru ma identyfikator i wartość wyświetlaną. Po wybraniu tej opcji w pytaniach HTML oraz dynamicznych tytułach i opisach elementów ankiety wyświetlana jest wartość wyświetlana zamiast wartości identyfikatora.",
    // "Choose whether or not to clear question values hidden by conditional logic and when to do it. The \"Inherit\" option applies the survey-level setting (\"Upon survey completion\" by default)."
    clearIfInvisible: "Wybierz, czy chcesz wyczyścić wartości pytań ukryte przez logikę warunkową i kiedy to zrobić. Opcja \"Dziedzicz\" stosuje ustawienie na poziomie ankiety (domyślnie \"Po zakończeniu ankiety\").",
    // "Choose from: \"All\" - copies all choice options from the selected question; \"Selected\" - dynamically copies only selected choice options; \"Unselected\" - dynamically copies only unselected choice options. The \"None\" and \"Other\" options are copied by default if enabled in the source question."
    choicesFromQuestionMode: "Wybierz spośród: \"Wszystkie\" - kopiuje wszystkie opcje wyboru z wybranego pytania; \"Wybrane\" - dynamicznie kopiuje tylko wybrane opcje wyboru; \"Niewybrane\" - dynamicznie kopiuje tylko niezaznaczone opcje wyboru. Opcje \"Brak\" i \"Inne\" są domyślnie kopiowane, jeśli są włączone w pytaniu źródłowym.",
    // [Auto-translated] "In single- and multiple-selection question types, each choice option has an ID and display value. This setting specifies which matrix column or panel question should provide the IDs."
    choiceValuesFromQuestion: "W pytaniach jednokrotnego i wielokrotnego wyboru każda opcja wyboru ma identyfikator i wartość wyświetlaną. To ustawienie określa, która kolumna macierzy lub pytanie typu panel powinno zawierać identyfikatory.",
    // [Auto-translated] "In single- and multiple-selection question types, each choice option has an ID and display value. This setting specifies which matrix column or panel question should provide the display texts."
    choiceTextsFromQuestion: "W pytaniach jednokrotnego i wielokrotnego wyboru każda opcja wyboru ma identyfikator i wartość wyświetlaną. To ustawienie określa, która kolumna macierzy lub pytanie typu panel powinno zawierać tekst wyświetlany.",
    // [Auto-translated] "Select to let respondents add their own choices if the desired option isn't available in the dropdown. Custom choices will only be stored temporarily for the duration of the current browser session."
    allowCustomChoices: "Zaznacz, aby umożliwić respondentom dodawanie własnych wyborów, jeśli żądana opcja nie jest dostępna na liście rozwijanej. Niestandardowe wybory będą przechowywane tylko tymczasowo na czas trwania bieżącej sesji przeglądarki.",
    // [Auto-translated] "When selected, users can include additional input in a separate comment box."
    showOtherItem: "Po wybraniu tej opcji użytkownicy mogą uwzględnić dodatkowe dane wejściowe w osobnym polu komentarza.",
    // "Displays each special choice option (\"None\", \"Other\", \"Select All\") on a new line, even when using a multiple-column layout."
    separateSpecialChoices: "Wyświetla każdą opcję wyboru specjalnego (\"Brak\", \"Inne\", \"Zaznacz wszystko\") w nowym wierszu, nawet w przypadku korzystania z układu wielokolumnowego.",
    // [Auto-translated] "Specify the location within the service dataset where the target array of objects is located. Leave empty if the URL already points to the array."
    path: "Określ lokalizację w zestawie danych usługi, w której znajduje się docelowa tablica obiektów. Pozostaw puste, jeśli adres URL wskazuje już tablicę.",
    choicesbyurl: {
      // "Enter a uniform property name within the array of objects whose value will be stored as a response in survey results."
      valueName: " "
    },
    // [Auto-translated] "Enter a uniform property name within the array of objects that contains the values you want to display in the choice list."
    titleName: "Wprowadź jednolitą nazwę właściwości w tablicy obiektów, która zawiera wartości, które mają być wyświetlane na liście wyborów.",
    // [Auto-translated] "Select to allow the service to return an empty response or array."
    allowEmptyResponse: "Zaznacz, aby zezwolić usłudze na zwrócenie pustej odpowiedzi lub tablicy.",
    // [Auto-translated] "Use the magic wand icon to set a conditional rule that determines the visibility of all choice options."
    choicesVisibleIf: "Użyj ikony magicznej różdżki, aby ustawić regułę warunkową, która określa widoczność wszystkich opcji wyboru.",
    // [Auto-translated] "The left value serves as an item ID used in conditional rules, the right value is displayed to respondents."
    rateValues: "Lewa wartość służy jako identyfikator elementu używany w regułach warunkowych, prawa wartość jest wyświetlana respondentom.",
    rating: {
      // "\"Auto\" selects between the \"Buttons\" and \"Dropdown\" modes based on the available width. When the width is insufficient to display buttons, the question displays a dropdown."
      displayMode: "\"Auto\" wybiera między trybami \"Przyciski\" i \"Rozwijane\" w zależności od dostępnej szerokości. Gdy szerokość jest niewystarczająca do wyświetlenia przycisków, w pytaniu zostanie wyświetlona lista rozwijana."
    },
    // [Auto-translated] "Allows you to connect questions that produce results in different formats. When such questions are linked together using a join identifier, this shared property stores selected question values."
    valuePropertyName: "Umożliwia łączenie pytań, które dają wyniki w różnych formatach. Gdy takie pytania są połączone ze sobą za pomocą identyfikatora sprzężenia, ta właściwość współużytkowana przechowuje wybrane wartości pytań.",
    // [Auto-translated] "Select if you want to update the drop-down menu contents to match the search query that a user is typing in the input field."
    searchEnabled: "Wybierz, czy chcesz zaktualizować zawartość menu rozwijanego, aby pasowała do zapytania wyszukiwania wpisywanego przez użytkownika w polu wejściowym.",
    // [Auto-translated] "A value to save in survey results when respondents give a positive answer."
    valueTrue: "Wartość, którą należy zapisać w wynikach ankiety, gdy respondenci udzielą pozytywnej odpowiedzi.",
    // [Auto-translated] "A value to save in survey results when respondents give a negative answer."
    valueFalse: "Wartość, która ma zostać zapisana w wynikach ankiety, gdy respondenci udzielą odpowiedzi negatywnej.",
    // [Auto-translated] "It's not recommended that you disable this option as it overrides the Preview image and makes it hard for a user to understand whether the files have been uploaded."
    showPreview: "Nie zaleca się wyłączania tej opcji, ponieważ zastępuje ona obraz podglądu i utrudnia użytkownikowi zrozumienie, czy pliki zostały przekazane.",
    // [Auto-translated] "Adds a dropdown to each ranked choice to set its position without dragging."
    rankDropdownEnabled: "Dodaje rozwijane menu do każdego ranked choice, aby ustawić pozycję bez przeciągania.",
    // [Auto-translated] "Enable to rank only selected choices. Users will drag selected items from the choice list to order them within the ranking area."
    selectToRankEnabled: "Włącz, aby uszeregować tylko wybrane wybory. Użytkownicy będą przeciągać wybrane elementy z listy wyboru, aby uporządkować je w obszarze rankingu.",
    // [Auto-translated] "Enter a list of choices that will be suggested to the respondent during input."
    dataList: "Wprowadź listę opcji, które zostaną zasugerowane respondentowi podczas wprowadzania danych.",
    // [Auto-translated] "The setting only resizes the input fields and doesn't affect the width of the question box."
    inputSize: "To ustawienie zmienia tylko rozmiar pól wejściowych i nie wpływa na szerokość pola pytania.",
    // [Auto-translated] "Sets consistent width for all item labels. Accepts CSS values (px, %, in, pt, etc.)."
    itemTitleWidth: "Ustawia spójną szerokość dla wszystkich etykiet elementów. Akceptuje wartości CSS (px, %, in, pt itd.).",
    // "Select how to align input value within the field. The default setting \"Auto\" aligns the input value to the right if currency or numeric masking is applied and to the left if not."
    inputTextAlignment: "Wybierz sposób wyrównania wartości wejściowej w polu. Ustawienie domyślne \"Auto\" wyrównuje wartość wejściową do prawej, jeśli stosowane jest maskowanie walutowe lub numeryczne, i do lewej, jeśli nie.",
    // [Auto-translated] "Serves as a substitute when the image cannot be displayed on a user's device and for accessibility purposes."
    altText: "Służy jako substytut, gdy obraz nie może być wyświetlany na urządzeniu użytkownika oraz w celu ułatwienia dostępu.",
    // "Defines the color of the selected emoji when the Rating icon type is set to \"Smileys\". Choose between: \"Default\" - the selected emoji appears in default survey color; \"Scale\" - the selected emoji inherits color from the rating scale."
    rateColorMode: "Określa kolor wybranego emoji, gdy typ ikony oceny jest ustawiony na \"Emotikony\". Wybierz pomiędzy: \"Domyślny\" - wybrany emoji pojawia się w domyślnym kolorze ankiety; \"Skala\" - wybrany emoji dziedziczy kolor ze skali ocen.",
    expression: {
      // "An expression ID that is not visible to respondents."
      name: "Identyfikator wyrażenia, który nie jest widoczny dla respondentów.",
      // "Type an expression subtitle."
      description: "Wpisz podtytuł wyrażenia.",
      // "An expression can include basic calculations (`{q1_id} + {q2_id}`), conditions (`{age} > 60`), and functions ('iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc.)."
      expression: "Wyrażenie może zawierać podstawowe obliczenia ('{q1_id} + {q2_id}'), warunki ('{wiek} > 60') i funkcje ('iif()', 'today()', 'age()', 'min()', 'max()', 'avg()' itp.)."
    },
    // "Select to store the \"Other\" option value as a separate property in survey results."
    storeOthersAsComment: "Wybierz, aby zapisać wartość opcji \"Inne\" jako oddzielną właściwość w wynikach ankiety.",
    // [Auto-translated] "Use {0} as a placeholder for the actual value."
    format: "Użyj {0} jako symbolu zastępczego dla rzeczywistej wartości.",
    // [Auto-translated] "Select \"Custom\" to add your own file extensions on top of the predefined categories."
    acceptedCategories: "Wybierz \"Custom\", aby dodać własne rozszerzenia plików na górę zdefiniowanych kategorii.",
    // [Auto-translated] "Enter file extensions separated by commas (e.g., .csv, .xml)."
    acceptedTypes: "Wprowadź rozszerzenia plików oddzielone przecinkami (np. .csv, .xml).",
    // [Auto-translated] "Arranges choice options in a multi-column layout. When set to 0, the options are displayed in a single line. Applies only to columns with \"Cell input type\" set to Radio Button Group or Checkboxes."
    columnColCount: "Rozmieszcza opcje wyboru w układzie wielokolumnowym. Po ustawieniu wartości 0 opcje są wyświetlane w jednym wierszu. Dotyczy tylko kolumn z ustawioną opcją \"Typ danych wejściowych komórki\" na Grupa przycisków radiowych lub Pola wyboru.",
    // [Auto-translated] "Select the data type that the user's browser can retrieve. This data is sourced either from past values entered by the user or from pre-configured values if any have been saved by the user for autocompletion."
    autocomplete: "Wybierz typ danych, który może zostać pobrany przez przeglądarkę użytkownika. Dane te pochodzą albo z poprzednich wartości wprowadzonych przez użytkownika, albo ze wstępnie skonfigurowanych wartości, jeśli takie zostały zapisane przez użytkownika do automatycznego uzupełniania.",
    // "Applies when \"File source type\" is \"Local file\" or when camera is unavailable"
    filePlaceholder: "Ma zastosowanie, gdy \"Typ źródła\" to \"Pliki lokalne\" lub gdy kamera jest niedostępna",
    // "Applies when \"File source type\" is \"Camera\"."
    photoPlaceholder: "Ma zastosowanie, gdy \"Typ źródła\" to \"Kamera\".",
    // "Applies when \"File source type\" is \"Local file or camera\"."
    fileOrPhotoPlaceholder: "Ma zastosowanie, gdy \"Typ źródła\" to \"Pliki lokalne lub kamera\".",
    // "Arranges choice options in a multi-column layout. When set to 0, the options are displayed in a single line."
    colCount: "Rozmieszcza opcje wyboru w układzie wielokolumnowym. Po ustawieniu wartości 0 opcje są wyświetlane w jednym wierszu.",
    multipletext: {
      // [Auto-translated] "Arranges text boxes in a multi-column layout."
      colCount: "Rozmieszcza pola tekstowe w układzie wielokolumnowym."
    },
    masksettings: {
      // "Select if you want to store the question value with an applied mask in survey results."
      saveMaskedValue: "Wybierz, czy chcesz przechowywać wartość pytania z zastosowaną maską w wynikach ankiety."
    },
    regionalformat: {
      // [Auto-translated] "A region whose formats apply to date-time, numeric, and currency input masks. If not specified, the survey language is used."
      locale: "Region, którego formaty dotyczą masek wejściowych daty, czasu, numerów i walut. Jeśli nie jest to określone, używany jest język ankietowy.",
      // [Auto-translated] "Overrides the region's date format used in input masks. The pattern can contain separator characters and the following placeholders:<br>`m` - Month number.<br>`mm` - Month number, with a leading zero for single-digit values.<br>`d` - Day of the month.<br>`dd` - Day of the month, with a leading zero for single-digit values.<br>`yy` - The last two digits of the year.<br>`yyyy` - Four-digit year."
      datePattern: "Nadpisuje format daty regionu używany w maskach wejściowych. Wzór może zawierać znaki separatora oraz następujące zastępcze: <br>'m' - Numer miesiąca.<br> 'mm' - Numer miesiąca, z wiodącym zerem dla wartości jednocyfrowych. <br>'d' - Dzień miesiąca. <br>'dd' - Dzień miesiąca, z wiodącym zerem dla wartości jednocyfrowych. <br>'yy' - Ostatnie dwie cyfry roku. <br>'yyyy' - Czterocyfrowy rok.",
      // [Auto-translated] "Overrides the region's time format used in input masks. The pattern can contain separator characters and the following placeholders:<br>`H` - Hours in 24-hour format.<br>`HH` - Hours in 24-hour format, with a leading zero for single-digit values.<br>`h` - Hours in 12-hour format.<br>`hh` - Hours in 12-hour format, with a leading zero for single-digit values.<br>`MM` - Minutes.<br>`ss` - Seconds.<br>`TT` - 12-hour clock period in uppercase (AM/PM).<br>`tt` - 12-hour clock period in lowercase (am/pm)."
      timePattern: "Nadpisuje format czasu regionu używany w maskach wejściowych. Wzór może zawierać znaki separatorów oraz następujące zastępcze: <br>'H' - Godziny w formacie 24-godzinnym.<br> 'HH' - Godziny w formacie 24-godzinnym, z wiodącym zerem dla wartości jednocyfrowych. <br>'h' - Godziny w formacie 12-godzinnym. <br>'hh' - Godziny w formacie 12-godzinnym, z zerem wiodącym dla wartości jednocyfrowych. <br>'MM' - Minuty. <br>'ss' - Sekundy. <br>'TT' - 12-godzinny okres zegara wielkimi literami (AM/PM). <br>'tt' - 12-godzinny okres zegara małymi literami (AM/PM).",
      // [Auto-translated] "Overrides the symbol the region uses to separate the fractional part from the integer part of a displayed number in input masks."
      decimalSeparator: "Nadpisuje symbol, którego obszar używa do oddzielenia części ułamkowej od całkowitej części wyświetlanej liczby w maskach wejściowych.",
      // [Auto-translated] "Overrides the symbol the region uses to separate the digits of a large number into groups of three in input masks."
      thousandsSeparator: "Nadpisuje symbol, którego region używa do rozdzielania cyfr dużej liczby na grupy po trzy w maskach wejściowych.",
      // [Auto-translated] "Overrides the region's currency symbol or code used in input masks."
      currencySymbol: "Nadpisuje symbol walutowy lub kod regionu używany w maskach wejściowych.",
      // [Auto-translated] "Overrides the region's currency pattern used in input masks. The pattern can contain the following placeholders:<br>`@` - Currency symbol or code.<br>`#` - Number.<br>`-` - Position of the minus sign in negative values (if omitted, the minus sign is placed at the beginning)."
      currencyPattern: "Nadpisuje wzór walutowy regionu używany w maskach wejściowych. Wzór może zawierać następujące zastępcze znaki: <br>'@' - symbol walutowy lub kod.<br> '#' - Numer. <br>'-' - Pozycja znaku minus w wartościach ujemnych (jeśli jest pomijany, znak minus umieszcza się na początku)."
    },
    patternmask: {
      // "The pattern can contain string literals and the following placeholders: `9` - for a digit; `a` - for an upper- or lower-case letter; `#` - for a digit or an upper- or lower-case letter. Use backslash `\\` to escape a character."
      pattern: "Wzorzec może zawierać literały ciągu i następujące symbole zastępcze: \"9\" — dla cyfry; 'a' - dla wielkiej lub małej litery; '#' - dla cyfry lub wielkiej lub małej litery. Użyj ukośnika odwrotnego \"\\\", aby uciec od znaku."
    },
    datetimemask: {
      // "The pattern can contain separator characters and the following placeholders:<br>`m` - Month number.<br>`mm` - Month number, with leading zero for single-digit values.<br>`d` - Day of the month.<br>`dd` - Day of the month, with leading zero for single-digit values.<br>`yy` - The last two digits of the year.<br>`yyyy` - Four-digit year.<br>`H` - Hours in 24-hour format.<br>`HH` - Hours in 24-hour format, with leading zero for single-digit values.<br>`h` - Hours in 12-hour format.<br>`hh` - Hours in 12-hour format, with leading zero for single-digit values.<br>`MM` - Minutes.<br>`ss` - Seconds.<br>`TT` - 12-hour clock period in upper case (AM/PM).<br>`tt` - 12-hour clock period in lower case (am/pm)."
      pattern: "Wzorzec może zawierać znaki separatora i następujące symbole zastępcze:<br>'m' - Numer miesiąca.<br>'mm' - Numer miesiąca z zerem wiodącym dla wartości jednocyfrowych. <br>'d' - Dzień miesiąca. <br>'dd' — dzień miesiąca, z zerem wiodącym dla wartości jednocyfrowych. <br>'yy' - Dwie ostatnie cyfry roku. <br>'yyyy' - Rok czterocyfrowy. <br>\"H\" - Godziny w formacie 24-godzinnym. <br>\"HH\" — godziny w formacie 24-godzinnym, z zerem wiodącym dla wartości jednocyfrowych. <br>'h' - Godziny w formacie 12-godzinnym. <br>\"hh\" — godziny w formacie 12-godzinnym, z zerem wiodącym dla wartości jednocyfrowych. <br>'MM' - minuty. <br>'ss' - Sekundy. <br>\"TT\" - 12-godzinny okres zegara pisany wielkimi literami (AM/PM). <br>'tt' - 12-godzinny okres zegara pisany małymi literami (am/pm)."
    },
    numericmask: {
      // "A symbol used to separate the fractional part from the integer part of a displayed number."
      decimalSeparator: "Symbol używany do oddzielenia części ułamkowej od części całkowitej wyświetlanej liczby.",
      // "A symbol used to separate the digits of a large number into groups of three."
      thousandsSeparator: "Symbol używany do rozdzielania cyfr dużej liczby na grupy po trzy.",
      // "Limits how many digits to retain after the decimal point for a displayed number."
      precision: "Ogranicza liczbę cyfr, które mają być zachowywane po przecinku dziesiętnym wyświetlanej liczby.",
      // [Auto-translated] "Displays trailing zeros in the fractional part up to the specified precision. For example, with a precision of 2, an input value of 1.2 is displayed as 1.20."
      showTrailingZeros: "Wyświetla końcowe zera w części ułamkowej do określonej precyzji. Na przykład, przy precyzji 2, wartość wejściowa 1.2 jest wyświetlana jako 1.20."
    },
    currencymask: {
      // [Auto-translated] "A currency symbol or code displayed with the value. The region's symbol is used by default. Clear this property to display no symbol."
      currencySymbol: "Symbol waluty lub kod wyświetlany z wartością. Domyślnie używany jest symbol regionu. Usuń tę właściwość, aby nie wyświetlać symbolu.",
      // [Auto-translated] "Specifies the positions of the number, currency symbol, and minus sign. The pattern can contain the following placeholders:<br>`@` - Currency symbol or code.<br>`#` - Number.<br>`-` - Position of the minus sign in negative values (if omitted, the minus sign is placed at the beginning)."
      currencyPattern: "Określa pozycje numeru, symbolu waluty i znaku minus. Wzór może zawierać następujące zastępcze znaki: <br>'@' - symbol waluty lub kod.<br> '#' - Liczba. <br>'-' - Pozycja znaku minus w wartościach ujemnych (jeśli pominięty, znak minus umieszcza się na początku)."
    },
    theme: {
      // "This setting applies only to questions outside of a panel."
      isPanelless: "To ustawienie ma zastosowanie tylko do pytań znajdujących się poza panelem.",
      // "Sets a supplementary color that highlights key survey elements."
      primaryColor: "Ustawia kolor dodatkowy, który wyróżnia kluczowe elementy ankiety.",
      // "Adjusts the transparency of panels and question boxes relative to the survey background."
      panelBackgroundTransparency: "Dostosowuje przezroczystość paneli i pól pytań względem tła ankiety.",
      // "Adjusts the transparency of input elements relative to the survey background."
      questionBackgroundTransparency: "Dostosowuje przezroczystość elementów wejściowych względem tła ankiety.",
      // "Sets the corner radius for all rectangular elements. Enable the Advanced Mode if you want to set individual corner radius values for input elements or panels and question boxes."
      cornerRadius: "Ustawia promień narożnika dla wszystkich elementów prostokątnych. Włącz tryb zaawansowany, jeśli chcesz ustawić indywidualne wartości promienia narożnika dla elementów wejściowych lub paneli i pól pytań.",
      // [Auto-translated] "Sets the main background color of the survey."
      "--sjs2-color-utility-surface-survey": "Ustala główny kolor tła ankiety."
    },
    header: {
      // "The \"Same as container\" option auto-adjusts the header content area width to fit into the HTML element the survey is placed in."
      inheritWidthFrom: "Opcja \"Taki sam jak kontener\" automatycznie dostosowuje szerokość obszaru zawartości nagłówka, aby pasowała do elementu HTML, w którym umieszczono ankietę.",
      // [Auto-translated] "The width of the header area that contains the survey title and description, measured in pixels."
      textAreaWidth: "Szerokość obszaru nagłówka, który zawiera tytuł i opis ankiety, mierzona w pikselach.",
      // [Auto-translated] "When enabled, the top of the survey overlays the bottom of the header."
      overlapEnabled: "Gdy ta opcja jest włączona, górna krawędź ankiety nakłada się na dolną część nagłówka.",
      // [Auto-translated] "When set to 0, the height is calculated automatically to accommodate the header's content."
      mobileHeight: "Po ustawieniu wartości 0 wysokość jest obliczana automatycznie, aby pomieścić zawartość nagłówka."
    },
    // "The \"Same as container\" option auto-adjusts the progress bar area width to fit into the HTML element the survey is placed in."
    progressBarInheritWidthFrom: "Opcja \"Tak samo jak kontener\" automatycznie dostosowuje szerokość obszaru paska postępu, aby pasowała do elementu HTML, w którym umieszczona jest ankieta.",
    // "Used when the 'Survey layout' is set to 'Single input field per page'. In this layout, the matrix is split so that each input field appears on a separate page. Use the {rowIndex} placeholder to insert auto numbering, {rowTitle} or {rowName} to reference the row's title or ID, and {row.columnid} to include the value of a specific matrix column."
    singleInputTitleTemplate: "Używane, gdy opcja \"Układ ankiety\" jest ustawiona na \"Pojedyncze pole wprowadzania danych na stronę\". W tym układzie macierz jest podzielona w taki sposób, że każde pole wejściowe pojawia się na osobnej stronie. Użyj symbolu zastępczego {rowIndex}, aby wstawić numerację automatyczną, {rowTitle} lub {rowName}, aby odwołać się do tytułu lub identyfikatora wiersza, oraz {row.columnid}, aby uwzględnić wartość określonej kolumny macierzy."
  },
  // Properties
  p: {
    title: {
      // "title"
      name: "tytuł",
      // "Leave it empty, if it is the same as 'Name'"
      title: "Pozostaw pusty, jeśli ma być taki sam, jak 'Nazwa'"
    },
    // [Auto-translated] "Allow multiple selection"
    multiSelect: "Zezwalaj na wielokrotny wybór",
    // [Auto-translated] "Show image and video captions"
    showLabel: "Pokazywanie podpisów obrazów i filmów",
    // [Auto-translated] "Swap the order of Yes and No"
    swapOrder: "Zamień kolejność Tak i Nie",
    // [Auto-translated] "Value"
    value: "Wartość",
    // [Auto-translated] "Tab alignment"
    tabAlign: "Wyrównanie tabulatorów",
    // [Auto-translated] "File source type"
    sourceType: "Typ źródła pliku",
    // [Auto-translated] "Default camera"
    cameraFacingMode: "Domyślna kamera",
    // [Auto-translated] "Fit to container"
    fitToContainer: "Pasuje do pojemnika",
    // [Auto-translated] "Set value expression"
    setValueExpression: "Wyrażenie wartości zadanej",
    // [Auto-translated] "Description"
    description: "Opis", // Auto-generated string
    // [Auto-translated] "Logo fit"
    logoFit: "Dopasowanie logo",
    // [Auto-translated] "Pages"
    pages: "Stron", // Auto-generated string
    // [Auto-translated] "Questions"
    questions: "Pytania", // Auto-generated string
    // [Auto-translated] "Triggers"
    triggers: "Wyzwalaczy",
    // [Auto-translated] "Custom variables"
    calculatedValues: "Zmienne niestandardowe",
    // [Auto-translated] "Survey id"
    surveyId: "Identyfikator ankiety", // Auto-generated string
    // [Auto-translated] "Survey post id"
    surveyPostId: "Identyfikator posta ankiety", // Auto-generated string
    // [Auto-translated] "Survey show data saving"
    surveyShowDataSaving: "Ankieta pokazuje zapisywanie danych", // Auto-generated string
    // [Auto-translated] "Question description alignment"
    questionDescriptionLocation: "Wyrównanie opisu pytania",
    // [Auto-translated] "Progress bar type"
    progressBarType: "Typ paska postępu", // Auto-generated string
    // [Auto-translated] "Show table of contents (TOC)"
    showTOC: "Pokaż spis treści (spis treści)",
    // [Auto-translated] "TOC alignment"
    tocLocation: "Wyrównanie TOC",
    // [Auto-translated] "Question title pattern"
    questionTitlePattern: "Wzorzec tytułu pytania", // Auto-generated string
    // [Auto-translated] "Survey width mode"
    widthMode: "Tryb szerokości ankiety",
    // [Auto-translated] "Show brand info"
    showBrandInfo: "Pokaż informacje o marce", // Auto-generated string
    // [Auto-translated] "Use display values in dynamic texts"
    useDisplayValuesInDynamicTexts: "Używanie wartości wyświetlanych w tekstach dynamicznych",
    // [Auto-translated] "Visible if"
    visibleIf: "Widoczne, jeśli", // Auto-generated string
    // [Auto-translated] "Default value expression"
    defaultValueExpression: "Wyrażenie wartości domyślnej",
    // [Auto-translated] "Required if"
    requiredIf: "Wymagane, jeśli:", // Auto-generated string
    // [Auto-translated] "Reset value if"
    resetValueIf: "Zresetuj wartość, jeśli",
    // [Auto-translated] "Set value if"
    setValueIf: "Ustaw wartość, jeśli",
    // [Auto-translated] "Validation rules"
    validators: "Reguły walidacji",
    // [Auto-translated] "Bindings"
    bindings: "Powiązania", // Auto-generated string
    // [Auto-translated] "Render as"
    renderAs: "Renderuj jako", // Auto-generated string
    // [Auto-translated] "Attach original items"
    attachData: "Dołączanie oryginalnych elementów", // Auto-generated string
    // [Auto-translated] "Choices"
    choices: "Wyborów",
    // [Auto-translated] "Choices by url"
    choicesByUrl: "Opcje według adresu URL", // Auto-generated string
    // [Auto-translated] "Currency"
    currency: "Waluta", // Auto-generated string
    // [Auto-translated] "Cell hint"
    cellHint: "Wskazówka do komórki", // Auto-generated string
    // [Auto-translated] "Total maximum fraction digits"
    totalMaximumFractionDigits: "Łączne maksymalne cyfry ułamkowe", // Auto-generated string
    // [Auto-translated] "Total minimum fraction digits"
    totalMinimumFractionDigits: "Łączne minimalne cyfry ułamkowe", // Auto-generated string
    // [Auto-translated] "Columns"
    columns: "Kolumny", // Auto-generated string
    // [Auto-translated] "Detail elements"
    detailElements: "Elementy szczegółowe", // Auto-generated string
    // [Auto-translated] "Allow adaptive actions"
    allowAdaptiveActions: "Zezwalaj na działania adaptacyjne", // Auto-generated string
    // [Auto-translated] "Default row value"
    defaultRowValue: "Domyślna wartość wiersza", // Auto-generated string
    // [Auto-translated] "Auto-expand new row details"
    detailPanelShowOnAdding: "Automatyczne rozwijanie szczegółów nowego wiersza",
    // [Auto-translated] "Choices lazy load enabled"
    choicesLazyLoadEnabled: "Opcje: leniwe ładowanie włączone", // Auto-generated string
    // [Auto-translated] "Choices lazy load page size"
    choicesLazyLoadPageSize: "Opcje: leniwy rozmiar strony ładowania", // Auto-generated string
    // [Auto-translated] "Input field component"
    inputFieldComponent: "Składnik pola wejściowego", // Auto-generated string
    // [Auto-translated] "Item component"
    itemComponent: "Składnik elementu", // Auto-generated string
    // [Auto-translated] "Min"
    min: "Min", // Auto-generated string
    // [Auto-translated] "Max"
    max: "Max", // Auto-generated string
    // [Auto-translated] "Min value expression"
    minValueExpression: "Minimalne wyrażenie wartości", // Auto-generated string
    // [Auto-translated] "Max value expression"
    maxValueExpression: "Wyrażenie wartości maksymalnej", // Auto-generated string
    // [Auto-translated] "Step"
    step: "Krok", // Auto-generated string
    // [Auto-translated] "Items for auto-suggest"
    dataList: "Elementy do automatycznego sugerowania",
    // [Auto-translated] "Input field width (in characters)"
    inputSize: "Szerokość pola wejściowego (w znakach)",
    // [Auto-translated] "Item label width"
    itemTitleWidth: "Szerokość etykiety produktu",
    // [Auto-translated] "Input value alignment"
    inputTextAlignment: "Wyrównanie wartości wejściowej",
    // [Auto-translated] "Elements"
    elements: "Pierwiastki", // Auto-generated string
    // [Auto-translated] "Content"
    content: "Zawartość", // Auto-generated string
    // [Auto-translated] "Navigation title"
    navigationTitle: "Tytuł nawigacji", // Auto-generated string
    // [Auto-translated] "Navigation description"
    navigationDescription: "Opis nawigacji", // Auto-generated string
    // [Auto-translated] "Long tap"
    longTap: "Długie dotknięcie", // Auto-generated string
    // [Auto-translated] "Expand input field dynamically"
    autoGrow: "Dynamiczne rozszerzanie pola wejściowego",
    // [Auto-translated] "Enable resize handle"
    allowResize: "Włącz uchwyt zmiany rozmiaru",
    // [Auto-translated] "Accept carriage return"
    acceptCarriageReturn: "Zaakceptuj zwrot karetki", // Auto-generated string
    // [Auto-translated] "Display mode"
    displayMode: "Tryb wyświetlania",
    // [Auto-translated] "Rate type"
    rateType: "Rodzaj stawki", // Auto-generated string
    // [Auto-translated] "Label"
    label: "Etykieta", // Auto-generated string
    // [Auto-translated] "Content mode"
    contentMode: "Tryb zawartości",
    // [Auto-translated] "Image and thumbnail fit"
    imageFit: "Dopasowanie obrazu i miniatury",
    // [Auto-translated] "Alt text"
    altText: "Tekst alternatywny",
    // [Auto-translated] "Height"
    height: "Wysokość", // Auto-generated string
    // [Auto-translated] "Height on smartphones"
    mobileHeight: "Wysokość na smartfonach",
    // [Auto-translated] "Pen color"
    penColor: "Kolor pióra", // Auto-generated string
    // [Auto-translated] "Background color"
    backgroundColor: "Kolor tła",
    // [Auto-translated] "Template elements"
    templateElements: "Elementy szablonu", // Auto-generated string
    // [Auto-translated] "Operator"
    operator: "Operator", // Auto-generated string
    // [Auto-translated] "Is variable"
    isVariable: "Jest zmienna", // Auto-generated string
    // [Auto-translated] "Run expression"
    runExpression: "Uruchom wyrażenie", // Auto-generated string
    // [Auto-translated] "Show caption"
    showCaption: "Pokaż podpis", // Auto-generated string
    // [Auto-translated] "Icon name"
    iconName: "Nazwa ikony", // Auto-generated string
    // [Auto-translated] "Icon size"
    iconSize: "Rozmiar ikony", // Auto-generated string
    // [Auto-translated] "Precision"
    precision: "Precyzja", // Auto-generated string
    // [Auto-translated] "Matrix drag handle area"
    matrixDragHandleArea: "Obszar uchwytu przeciągania macierzy", // Auto-generated string
    // [Auto-translated] "Background image"
    backgroundImage: "Obraz tła",
    // [Auto-translated] "Background image fit"
    backgroundImageFit: "Dopasowanie obrazu tła", // Auto-generated string
    // [Auto-translated] "Background image attachment"
    backgroundImageAttachment: "Załącznik obrazu tła", // Auto-generated string
    // [Auto-translated] "Background opacity"
    backgroundOpacity: "Krycie tła", // Auto-generated string
    // [Auto-translated] "Enable rank dropdown"
    rankDropdownEnabled: "Rozwijane menu Włącz stopnie",
    // [Auto-translated] "Allow selective ranking"
    selectToRankEnabled: "Zezwalaj na selektywne klasyfikowanie",
    // [Auto-translated] "Ranking area alignment"
    selectToRankAreasLayout: "Wyrównanie obszaru klasyfikacji",
    // [Auto-translated] "Text to show if all options are selected"
    selectToRankEmptyRankedAreaText: "Tekst pokazujący, czy wszystkie opcje są zaznaczone",
    // [Auto-translated] "Placeholder text for the ranking area"
    selectToRankEmptyUnrankedAreaText: "Tekst zastępczy dla obszaru klasyfikacji",
    // [Auto-translated] "Allow camera access"
    allowCameraAccess: "Zezwalaj na dostęp do kamery", // Auto-generated string
    // [Auto-translated] "Rating icon color mode"
    scaleColorMode: "Ikona oceny, tryb koloru",
    // [Auto-translated] "Smileys color scheme"
    rateColorMode: "Schemat kolorów uśmieszków",
    // [Auto-translated] "Copy display value"
    copyDisplayValue: "Kopiowanie wyświetlanej wartości", // Auto-generated string
    // [Auto-translated] "Column span"
    effectiveColSpan: "Rozpiętość kolumn",
    // [Auto-translated] "Progress bar area width"
    progressBarInheritWidthFrom: "Szerokość obszaru paska postępu",
    // [Auto-translated] "Theme name"
    themeName: "Nazwa motywu"
  },
  theme: {
    // "Advanced mode"
    advancedMode: "Tryb zaawansowany",
    // "Page"
    pageTitle: "Czcionka tytułu strony",
    // "Question box"
    questionTitle: "Czcionka tytułu pytania",
    // "Input element"
    editorPanel: "Element wejściowy",
    // [Auto-translated] "Lines"
    lines: "Linie",
    // [Auto-translated] "Default"
    primaryDefaultColor: "Domyślny",
    // [Auto-translated] "Hover"
    primaryDarkColor: "Hover",
    // [Auto-translated] "Selected"
    primaryLightColor: "Wybrany",
    // "Corner radius"
    cornerRadius: "Promień naroża",
    // [Auto-translated] "Default background"
    backcolor: "Domyślne tło",
    // [Auto-translated] "Hover background"
    hovercolor: "Najedź kursorem na tło",
    // [Auto-translated] "Font color"
    fontColor: "Kolor czcionki",
    // [Auto-translated] "Background color"
    backgroundColor: "Kolor tła",
    // [Auto-translated] "Default color"
    primaryForecolor: "Kolor domyślny",
    // [Auto-translated] "Disabled color"
    primaryForecolorLight: "Kolor wyłączony",
    // [Auto-translated] "Darker"
    borderDefault: "Ciemniejsze",
    // [Auto-translated] "Lighter"
    borderLight: "Zapalniczka",
    // [Auto-translated] "Font family"
    fontFamily: "Rodzina czcionek",
    // [Auto-translated] "Regular"
    fontWeightRegular: "Regularny",
    // [Auto-translated] "Heavy"
    fontWeightHeavy: "Ciężki",
    // [Auto-translated] "Semi-bold"
    fontWeightSemiBold: "Półpogrubienie",
    // [Auto-translated] "Bold"
    fontWeightBold: "Śmiały",
    // [Auto-translated] "Color"
    color: "Kolor",
    // [Auto-translated] "Placeholder color"
    placeholderColor: "Kolor symbolu zastępczego",
    // [Auto-translated] "Size"
    size: "Rozmiar",
    // [Auto-translated] "Line height"
    lineHeight: "Wysokość linii",
    // [Auto-translated] "Opacity"
    opacity: "Nieprzezroczystość",
    // [Auto-translated] "X"
    boxShadowX: "X",
    // [Auto-translated] "Y"
    boxShadowY: "Y",
    // [Auto-translated] "Add Shadow Effect"
    boxShadowAddRule: "Dodaj efekt cienia",
    // [Auto-translated] "Blur"
    boxShadowBlur: "Zacierać",
    // [Auto-translated] "Spread"
    boxShadowSpread: "Rozprzestrzenianie się",
    // [Auto-translated] "Drop"
    boxShadowDrop: "Kropla",
    // [Auto-translated] "Inner"
    boxShadowInner: "Wewnętrzny",
    names: {
      // [Auto-translated] "Default"
      default: "Domyślny",
      // [Auto-translated] "Contrast"
      contrast: "Kontrast",
      // [Auto-translated] "Borderless"
      borderless: "Bez obramowania",
      // [Auto-translated] "Flat"
      flat: "Płaski",
      // [Auto-translated] "Plain"
      plain: "Równina",
      // [Auto-translated] "Soft"
      soft: "Miękkie",
      // [Auto-translated] "3D"
      threedimensional: ".3D",
      // [Auto-translated] "Monochrome"
      monochrome: "Monochrom"
    },
    colors: {
      // [Auto-translated] "Teal"
      teal: "Teal",
      // [Auto-translated] "Blue"
      blue: "Niebieski",
      // [Auto-translated] "Purple"
      purple: "Purpura",
      // [Auto-translated] "Orchid"
      orchid: "Orchidea",
      // [Auto-translated] "Tulip"
      tulip: "Tulipan",
      // [Auto-translated] "Brown"
      brown: "Brązowy",
      // [Auto-translated] "Green"
      green: "Zielony",
      // [Auto-translated] "Gray"
      gray: "Szary"
    }
  },
  creatortheme: {
    // [Auto-translated] "Primary"
    "--sjs-primary-background-500": "Podstawowy",
    // [Auto-translated] "Secondary"
    "--sjs-secondary-background-500": "Wtórny",
    // [Auto-translated] "UI elements"
    userInterfaceBaseUnit: "Elementy interfejsu użytkownika",
    // [Auto-translated] "Font"
    fontScale: "Czcionka",
    names: {

    }
  },
  preset: {
    names: {
      // [Auto-translated] "Basic"
      basic: "Podstawy",
      // [Auto-translated] "Advanced"
      advanced: "Zaawansowane",
      // [Auto-translated] "Expert"
      expert: "Ekspert"
    },
    // [Auto-translated] "Preset applied"
    presetApplied: "Zastosowano preset"
  },
  // Results of survey-core/linter, shown in the JSON tab. A message key is composed as
  linter: {
    // [Auto-translated] "Line: {0}. "
    lineNumber: "Linia: {0}.", // {0} 1-based line number, prefixes an entry of the error list
    fixes: {
      "choices/dead-source": {
        // [Auto-translated] "Use the suggested name"
        setName: "Użyj sugerowanej nazwy"
      },
      "choices/duplicate": {
        // [Auto-translated] "Remove the repeated item"
        removeItem: "Usuń powtarzający się element"
      },
      "element/unknown-type": {
        // [Auto-translated] "Use the suggested type"
        setType: "Użyj sugerowanego typu"
      },
      "expression/unknown-function": {
        // [Auto-translated] "Use the suggested function"
        renameFunction: "Użyj sugerowanej funkcji"
      },
      "mask/mismatch": {
        // [Auto-translated] "Use the suggested mask"
        setMaskType: "Używaj zalecanej maski"
      },
      "name/duplicate": {
        // [Auto-translated] "Give the element a free name"
        renameElement: "Nadaj pierwiastkowi wolną nazwę"
      },
      "name/reserved": {
        // [Auto-translated] "Give the element a free name"
        renameElement: "Nadaj pierwiastkowi wolną nazwę"
      },
      "property/dead": {
        // [Auto-translated] "Remove the property"
        removeKey: "Usuń nieruchomość"
      },
      "property/invalid-value": {
        // [Auto-translated] "Use the nearest allowed value"
        clampToRange: "Użyj najbliższej dozwolonej wartości",
        // [Auto-translated] "Remove the property"
        removeKey: "Usuń nieruchomość",
        // [Auto-translated] "Use the suggested value"
        useAllowedValue: "Użyj sugerowanej wartości"
      },
      "property/not-an-array": {
        // [Auto-translated] "Turn the value into a list"
        wrapInArray: "Przekształć wartość w listę"
      },
      "property/required": {
        // [Auto-translated] "Give the element a name"
        setName: "Nadaj temu pierwiastkowi nazwę"
      },
      "property/unknown": {
        // [Auto-translated] "Remove the property"
        removeKey: "Usuń nieruchomość",
        // [Auto-translated] "Rename the property"
        renameKey: "Zmiana nazwy nieruchomości"
      },
      "reference/unknown": {
        // [Auto-translated] "Use the suggested name"
        renameReference: "Użyj sugerowanej nazwy",
        // [Auto-translated] "Use the suggested name"
        setKeyName: "Użyj sugerowanej nazwy"
      },
      "trigger/unknown-target": {
        // [Auto-translated] "Use the suggested name"
        setName: "Użyj sugerowanej nazwy"
      },
      "trigger/unknown-type": {
        // [Auto-translated] "Use the suggested type"
        setType: "Użyj sugerowanego typu"
      },
      "validator/unknown-type": {
        // [Auto-translated] "Use the suggested type"
        setType: "Użyj sugerowanego typu"
      }
    },
    messages: {
      "expression/syntax": {
        // [Auto-translated] "The expression \"{expression}\" cannot be parsed."
        unparsable: "Wyrażenie \"{expression}\" nie może być parsowane."
      },
      "reference/unknown": {
        // [Auto-translated] "\"{name}\" is not found - no question, panel, page, calculated value, or variable with that name exists."
        notFound: "\"{name}\" nie znajduje się – nie istnieje pytanie, panel, strona, obliczona wartość ani zmienna o tej nazwie.",
        // [Auto-translated] "\"{segment}\" is not found in {containerType} \"{root}\" (reference: {name})."
        inContainer: "\"{segment}\" nie występuje w {containerType} \"{root}\" (źródło: {name}).",
        // [Auto-translated] "\"{segment}\" is not found in the \"{scopePrefix}\" scope (reference: {name})."
        scopedUnknown: "\"{segment}\" nie znajduje się w zakresie \"{scopePrefix}\" (źródło: {name}).",
        // [Auto-translated] "The keyName of \"{name}\" names \"{key}\" - \"{name}\" has no {keyNoun} with that name, so duplicate-key validation never runs."
        keyNameNotFound: "KeyName od \"{name}\" oznacza \"{key}\" - \"{name}\" nie zawiera {keyNoun} o tej nazwie, więc walidacja duplikatów klucza nigdy nie jest wykonywana.",
        // [Auto-translated] "\"{name}\" is not found."
        functionArgNotFound: "\"{name}\" nie zostaje znalezione."
      },
      "reference/self": {
        // [Auto-translated] "The {prop} of \"{name}\" references the element itself (reference: {reference})."
        selfReference: "Znak {prop} \"{name}\" odnosi się do samego elementu (źródło: {reference})."
      },
      "name/duplicate": {
        // [Auto-translated] "The name \"{name}\" is duplicated."
        elementNames: "Nazwa \"{name}\" jest powielona.",
        // [Auto-translated] "The calculated value name \"{name}\" is already used by another calculated value."
        calculatedValueNames: "Nazwa obliczonej wartości \"{name}\" jest już używana przez inną obliczoną wartość.",
        // [Auto-translated] "The calculated value \"{name}\" shares its name with another element, so one of them shadows the other."
        calculatedValueShadowsElement: "Obliczona wartość \"{name}\" dzieli nazwę z innym elementem, więc jeden z nich zacienia drugi."
      },
      "name/shadowing": {
        // [Auto-translated] "The {nameKindText} \"{name}\" of this {ownerText} is also the built-in survey variable {{builtIn}} - the survey answers {{name}} first, so this one is unreachable in expressions."
        builtInVariable: "{nameKindText} \"{name}\" tego {ownerText} jest również wbudowaną zmienną ankiety {{builtIn}} – ankieta odpowiada jako pierwsza {{name}}, więc ta jest nieosiągalna w wyrażeniach.",
        // [Auto-translated] "The valueName \"{valueName}\" of \"{name}\" shares the value of {otherType} \"{otherName}\", which has no valueName of its own - \"{otherName}\" treats the fields \"{name}\" adds as unknown, and clearIncorrectValues() deletes them. Set its valueName to \"{valueName}\" too."
        valueNameShadowsElement: "valueName \"{valueName}\" w \"{name}\" dzieli wartość {otherType} \"{otherName}\", które nie ma własnej valueName – \"{otherName}\" traktuje pola dodawane przez \"{name}\" jako nieznane, a clearIncorrectValues() je usuwa. Ustaw również valueName na \"{valueName}\".",
        // [Auto-translated] "The row \"{key}\" of matrixdropdown \"{otherName}\" is also {sharedKeyText} \"{name}\" sharing its value - a cell object and a single value cannot both live under one key; the runtime keeps one and deletes the other."
        dropdownRowConflict: "Wiersz \"{key}\" w rozkładanym menu macierzy \"{otherName}\" to także {sharedKeyText}} \"{name}\" dzielący swoją wartość – obiekt komórki i pojedyncza wartość nie mogą istnieć pod jednym kluczem; środowisko uruchomieniowe zachowuje jeden klucz, a usuwa drugi.",
        // [Auto-translated] "The {type} \"{name}\" shares the data key \"{dataKey}\" with {otherType} \"{otherName}\" - it keeps {shapeText} there, while \"{otherName}\" keeps {otherShapeText}; one cannot hold the other's value, so clearIncorrectValues() deletes it."
        valueShapeConflict: "{type} \"{name}\" dzieli klucz danych \"{dataKey}\" z {otherType} \"{otherName}\" – zachowuje {shapeText}, podczas gdy \"{otherName}\" zachowuje {otherShapeText}; jeden nie może przechowywać wartości drugiego, więc clearIncorrectValues() go usuwa.",
        // [Auto-translated] "The data key \"{dataName}\" is also the comment key of \"{base}\" (its data key plus \"{suffix}\") - one write silently overwrites the other."
        commentKeyCollision: "Klucz danych \"{dataName}\" jest także kluczem komentarza \"{base}\" (jego klucz danych plus \"{suffix}\") – jeden zapis bezgłośnie nadpisuje drugi.",
        // [Auto-translated] "The data key \"{dataName}\" is also the totals key of \"{base}\" (its data key plus \"{suffix}\") - one write silently overwrites the other."
        totalKeyCollision: "Klucz danych \"{dataName}\" jest także kluczem sum \"{base}\" (jego klucz danych plus \"{suffix}\") – jeden zapis bezgłośnie nadpisuje drugi.",
        // [Auto-translated] "The {trigger} trigger sets the variable \"{name}\", which is also the data key of question \"{questionName}\" - the variable answers {{name}} from then on, not the question."
        variableShadowsQuestion: "Wyzwalacz {trigger} ustawia zmienną \"{name}\", która jest także kluczem danych pytania \"{questionName}\" – zmienna odpowiada od tego momentu {{name}}, a nie pytanie."
      },
      "name/reserved": {
        // [Auto-translated] "The name \"{name}\" is reserved - a member of Object.prototype."
        questionName: "Nazwa \"{name}\" jest zarezerwowana – jest członkiem Object.prototype.",
        // [Auto-translated] "The valueName \"{valueName}\" of \"{name}\" is reserved - a member of Object.prototype."
        valueName: "ValueName \"{valueName}\" w \"{name}\" jest zarezerwowany – jest członkiem Object.prototype.",
        // [Auto-translated] "The column \"{name}\" of \"{matrixName}\" is reserved - a member of Object.prototype."
        columnName: "Kolumna \"{name}\" w \"{matrixName}\" jest zarezerwowana – jest członkiem Object.prototype.",
        // [Auto-translated] "The item \"{name}\" of \"{questionName}\" is reserved - a member of Object.prototype."
        itemName: "Element \"{name}\" w \"{questionName}\" jest zarezerwowany – jest członkiem Object.prototype.",
        // [Auto-translated] "The row \"{rowValue}\" of \"{name}\" is reserved - a member of Object.prototype."
        rowValue: "Wiersz \"{rowValue}\" w \"{name}\" jest zarezerwowany – jest członkiem Object.prototype.",
        // [Auto-translated] "The calculated value \"{name}\" is reserved - a member of Object.prototype."
        calculatedValueName: "Obliczona wartość \"{name}\" jest zarezerwowana – jest członkiem Object.prototype."
      },
      "element/unknown-type": {
        // [Auto-translated] "\"{name}\" has an unknown type \"{type}\"."
        unknownType: "\"{name}\" ma nieznany typ \"{type}\".",
        // [Auto-translated] "\"{name}\" has no type - an element without a type is dropped."
        missingType: "\"{name}\" nie ma typu – element bez typu jest porzucany."
      },
      "property/unknown": {
        // [Auto-translated] "\"{key}\" is not a property of {ownerText} ({className})."
        unknownProperty: "\"{key}\" nie jest właściwością {ownerText} ({className})."
      },
      "property/dead": {
        // [Auto-translated] "\"{key}\" of {ownerText} is not serializable - it takes effect on load, and is dropped from the JSON whenever the survey is saved again."
        notSerializable: "\"{key}\" w {ownerText} nie jest serializowalny – aktywuje się przy ładowaniu i jest usuwany z JSON za każdym razem, gdy ankieta jest ponownie zapisana.",
        // [Auto-translated] "\"{key}\" and \"{aliasKey}\" of {ownerText} are two names of one property - the run time applies them in the order the JSON writes them, so \"{winner}\" wins."
        aliasDuplicate: "\"{key}\" i \"{aliasKey}\" z {ownerText} to dwie nazwy jednej właściwości – czas wykonania stosuje je w kolejności, w jakiej zapisuje je JSON, więc \"{winner}\" wygrywa.",
        // [Auto-translated] "\"{key}\" is set on \"{name}\", but inputType \"{inputType}\" has no bounds - the run time ignores it."
        inertMinMax: "\"{key}\" jest ustawione na \"{name}\", ale input Type \"{inputType}\" nie ma żadnych ograniczeń – czas działania go ignoruje."
      },
      "property/invalid-value": {
        // [Auto-translated] "The {key} of {ownerText} is {valueText} - not one of the allowed values ({allowedText})."
        notInChoices: "{key} {ownerText} to {valueText} – nie jedna z dozwolonych wartości ({allowedText}).",
        // [Auto-translated] "The {key} of {ownerText} is {value}, outside its allowed range {rangeText}."
        outOfRange: "{klucz} {ownerText} to {value}, poza dozwolonym zakresem {rangeText}.",
        // [Auto-translated] "The valueName \"{valueName}\" of \"{name}\" contains a \".\" - expressions read {{valueName}} as a path into \"{rootKey}\", so the data key itself can never be addressed."
        valueNameDotted: "ValueName \"{valueName}\" lub \"{name}\" zawiera wyrażenie \".\" - odczytuje {{valueName}} jako ścieżkę do \"{rootKey}\", więc sam klucz danych nigdy nie może być adresowany."
      },
      "property/required": {
        // [Auto-translated] "{ownerText} has no \"{key}\" - the property is required for a {className}."
        missing: "{ownerText} nie ma \"{key}\" – właściwość ta jest wymagana dla {className}.",
        // [Auto-translated] "The name of the {className} is {valueText}, not a string - the survey cannot load it."
        notAString: "Nazwa {className} to {valueText}, a nie ciąg łańcuchowy – ankieta nie może jej załadować."
      },
      "property/not-an-array": {
        // [Auto-translated] "The \"{key}\" of {ownerText} is not an array - the property holds a list, and the run time wraps the value into a one-item array."
        notAnArray: "\"{key}\" w {ownerText} nie jest tablicą – właściwość zawiera listę, a czas działania owija tę wartość w tablicę składającą się z jednego elementu."
      },
      "variable/collision": {
        // [Auto-translated] "The variable definition declares \"{variable}\", which is also the data key of question \"{name}\" - setting the variable deletes the answer stored under that key, and {{name}} answers the host value from then on."
        questionShadowed: "Definicja zmiennej deklaruje \"{variable}\", która jest także kluczem danych pytania \"{name}\" – ustawienie zmiennej usuwa odpowiedź zapisaną pod tym kluczem, a {{name}} odpowiada na wartość hosta od tego momentu.",
        // [Auto-translated] "The variable definition declares \"{variable}\", which is also the name of calculated value \"{name}\" - both write the same slot, and whichever runs last wins."
        calculatedValueShadowed: "Definicja zmiennej deklaruje \"{variable}\", co jest także nazwą obliczonej wartości \"{name}\" – oba zapisują ten sam slot, a wygrywa ten, który uruchomi ostatni."
      },
      "variable/preset": {
        // [Auto-translated] "variablePresets.definition is not a survey JSON object, so no variable is declared and no preset value can be checked."
        definitionNotAnObject: "variablePresets.definition nie jest obiektem JSON w Survey, więc żadna zmienna nie jest deklarowana i nie można sprawdzić wartości preset.",
        // [Auto-translated] "variablePresets.presets is not an array, so no preset is declared."
        presetsNotAnArray: "variablePresets.presets nie jest tablicą, więc nie jest deklarowany żaden preset.",
        // [Auto-translated] "Preset #{index} is not an object."
        presetNotAnObject: "Preset #{index} nie jest obiektem.",
        // [Auto-translated] "Preset #{index} has no name, so nothing can reference it."
        presetNameMissing: "Preset #{index} nie ma nazwy, więc nic nie może się do niego odnieść.",
        // [Auto-translated] "Preset \"{preset}\" carries no variables object, so it sets nothing."
        presetVariablesNotAnObject: "Preset \"{preset}\" nie zawiera obiektu zmiennych, więc nie ustawia niczego.",
        // [Auto-translated] "Preset \"{preset}\" is declared twice - a lookup by that name answers with the first one."
        duplicateName: "Preset \"{preset}\" jest deklarowany dwukrotnie – wyszukiwanie o tej nazwie odpowiada pierwszym zadaniem.",
        // [Auto-translated] "Preset \"{preset}\" sets \"{variable}\", which the variable definition does not declare."
        unknownVariable: "Preset \"{preset}\" ustawia \"{variable}\", którego definicja zmiennej nie deklaruje.",
        // [Auto-translated] "Preset \"{preset}\" sets \"{variable}\" to a value the variable definition rejects: {errors}"
        invalidValue: "Preset \"{preset}\" ustawia \"{variable}\" na wartość, której definicja zmiennej odrzuca: {errors}"
      },
      "expression/unknown-function": {
        // [Auto-translated] "The function \"{functionName}\" is not registered."
        notRegistered: "Funkcja \"{functionName}\" nie jest zarejestrowana."
      },
      "cycle/calculated-value": {
        // [Auto-translated] "The calculated value \"{names}\" references itself in its own expression."
        self: "Obliczona wartość \"{names}\" odnosi się do siebie w swoim własnym wyrażeniu.",
        // [Auto-translated] "Calculated values {names} depend on each other."
        loop: "Obliczone wartości {names} zależą od siebie nawzajem."
      },
      "cycle/trigger": {
        // [Auto-translated] "The trigger reacts to the value it sets itself (\"{setToName}\")."
        self: "Wyzwalacz reaguje na wartość przypisaną sobie (\"{setToName}\").",
        // [Auto-translated] "Triggers form a loop through the values they set: {setRoots}."
        loop: "Wyzwalacze tworzą pętlę na podstawie wartości, które ustawiają: {setRoots}."
      },
      "cycle/value-write": {
        // [Auto-translated] "The {label} computes the value it writes from that value itself - each run starts from the previous result, so the value depends on how many times it runs."
        self: "{label} oblicza wartość, którą zapisuje z tej wartości – każdy start zaczyna się od poprzedniego wyniku, więc wartość zależy od liczby uruchomień.",
        // [Auto-translated] "The {label} only copies the value it writes, so it never sets a value."
        copiesItself: "{label} kopiuje tylko zapisaną wartość, więc nigdy nie ustawia wartości.",
        // [Auto-translated] "Values are written in a loop: {chain}. Each write reruns the expressions that read it, so the final values depend on the order the questions are answered in."
        loop: "Wartości zapisywane są w pętli: {chain}. Każdy zapis powtarza wyrażenia, które je odczytują, więc ostateczne wartości zależą od kolejności odpowiedzi na pytania."
      },
      "expression/unknown-choice": {
        // [Auto-translated] "The condition compares \"{name}\" to {values} - not among its choices. Available: {available}."
        notAmongChoices: "Warunek porównuje \"{name}\" do {values} – nie jest jednym z jego wyborów. Dostępne: {available}.",
        // [Auto-translated] "The condition compares \"{name}\" to {values} - no choice value contains it. Available: {available}."
        noChoiceContains: "Warunek porównuje \"{name}\" do {values} – żadna wartość wyboru go nie zawiera. Dostępne: {available}."
      },
      "expression/type-mismatch": {
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" ({questionType}) has no value to compare."
        "no-value": "Warunek ten stosuje \"{operator}\" do \"{name}\": \"{recordName}\" ({questionType}) nie ma wartości do porównania.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" holds {valueShapeText} - ordering and arithmetic operators do not apply to it."
        "non-scalar": "Warunek ten stosuje \"{operator}\" do \"{name}\": \"{recordName}\" zawiera {valueShapeText} – nie stosuje się do niego porządku ani operatorów arytmetycznych.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is a boolean question - ordering operators do not apply to it."
        "boolean-ordering": "Warunek ten stosuje \"{operator}\" do \"{name}\": \"{recordName}\" to pytanie boolowskie – operatory porządkowania nie mają do niego zastosowania.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is a text question - its value is a string, so numeric comparison relies on implicit conversion."
        "text-ordering": "Warunek ten stosuje \"{operator}\" do \"{name}\": \"{recordName}\" to pytanie tekstowe – jego wartość to ciąg znaków, więc porównanie liczbowe opiera się na konwersji niejawnej.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" holds a date string - comparing it to the number {constValue} cannot hold."
        "date-vs-number": "Warunek ten stosuje \"{operator}\" do \"{name}\": \"{recordName}\" zawiera ciąg dat – porównując go z liczbą, której {constValue} nie może obejmować.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is numeric - comparing it to the string \"{constValue}\" cannot hold."
        "number-vs-string": "Warunek ten stosuje \"{operator}\" do \"{name}\": \"{recordName}\" jest numeryczne – porównanie go z ciągiem \"{constValue}\" nie jest możliwe.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" holds an array of selected values, so \"=\" compares the whole array."
        "array-vs-scalar": "Warunek ten stosuje \"{operator}\" do \"{name}\": \"{recordName}\" zawiera tablicę wybranych wartości, więc \"=\" porównuje całą tablicę.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is a boolean question - comparing it to {constValue} cannot hold."
        "boolean-vs-const": "Warunek ten stosuje \"{operator}\" do \"{name}\": \"{recordName}\" to pytanie boole'owskie – porównanie go z {constValue} nie może być spełnione."
      },
      "expression/contradiction": {
        // [Auto-translated] "The {prop} \"{expression}\" is always false, so \"{name}\" is never shown."
        alwaysFalse: "Funkcja {prop} \"{expression}\" jest zawsze fałszywa, więc \"{name}\" nigdy nie jest wyświetlane.",
        // [Auto-translated] "The {prop} \"{expression}\" never holds, because {facts}."
        alwaysFalseViaConstants: "Zasada {prop} \"{expression}\" nigdy nie zachodzi, ponieważ {facts}.",
        // [Auto-translated] "The {prop} \"{expression}\" never holds - no allowed value satisfies it: {facts}."
        outOfRange: "Zasada {prop} \"{expression}\" nigdy nie zachodzi – żadna dozwolona wartość go nie spełnia: {facts}.",
        // [Auto-translated] "The {prop} \"{expression}\" contradicts itself: {facts}."
        unsatisfiable: "{prop} \"{expression}\" sam sobie przeczy: {facts}."
      },
      "expression/meaningless-condition": {
        // [Auto-translated] "The {prop} \"{expression}\" is always true, so it decides nothing."
        alwaysTrue: "To {prop} \"{expression}\" jest zawsze prawdziwe, więc nic nie rozstrzyga.",
        // [Auto-translated] "The {prop} \"{expression}\" is arithmetic, not a comparison, so it never gives a yes or no."
        notABoolean: "Rektor \"{wyrażenie}\" jest arytmetyką, a nie porównaniem, więc nigdy nie daje ani tak, ani nie.",
        // [Auto-translated] "Part of the {prop} \"{expression}\" has a result that is known upfront."
        meaninglessFragment: "Część {prop} \"{expression}\" ma wynik znany od razu.",
        // [Auto-translated] "The {prop} \"{expression}\" always holds, because {facts} - it decides nothing."
        alwaysTrueViaConstants: "Zasada {prop} \"{expression}\" zawsze się sprawdza, bo {facts} – nic nie decyduje."
      },
      "expression/no-reference": {
        // [Auto-translated] "The {prop} \"{expression}\" does not read any question or variable."
        noReference: "{prop} \"{expression}\" nie odczytuje żadnego pytania ani zmiennej."
      },
      "value/not-a-choice": {
        // [Auto-translated] "The default value of \"{name}\" is {valuesText}, which it can never hold. Allowed: {availableText}."
        defaultValue: "Domyślna wartość \"{name}\" to {valuesText}, której nigdy nie może utrzymać. Dozwolone: {availableText}.",
        // [Auto-translated] "The correct answer of \"{name}\" is {valuesText}, which it can never hold. Allowed: {availableText}."
        correctAnswer: "Poprawna odpowiedź na \"{name}\" to {valuesText}, której nigdy nie może utrzymać. Dozwolone: {availableText}.",
        // [Auto-translated] "The trigger sets \"{name}\" to {valuesText}, which it can never hold. Allowed: {availableText}."
        triggerSetValue: "Wyzwalacz ustawia \"{name}\" na {valuesText}, którego nigdy nie może zatrzymać. Dozwolone: {availableText}.",
        // [Auto-translated] "The default row value sets \"{name}\" to {valuesText}, which it can never hold. Allowed: {availableText}."
        defaultRowValue: "Domyślna wartość wiersza ustawia \"{name}\" na {valuesText}, którego nigdy nie może zatrzymać. Dozwolone: {availableText}.",
        // [Auto-translated] "The default panel value sets \"{name}\" to {valuesText}, which it can never hold. Allowed: {availableText}."
        defaultPanelValue: "Domyślna wartość panelu ustawia \"{name}\" na {valuesText}, której nigdy nie może zatrzymać. Dozwolone: {availableText}.",
        // [Auto-translated] "The {prop} of \"{name}\" names \"{key}\" - no such row. Available: {availableText}."
        unknownRowKey: "{prop} \"{name}\" nazywa \"{key}\" – brak takiego wiersza. Dostępne: {availableText}.",
        // [Auto-translated] "The {prop} of \"{name}\" names \"{key}\" - no such column. Available: {availableText}."
        unknownColumnKey: "{prop} \"{name}\" nazywa \"{key}\" – nie ma takiej kolumny. Dostępne: {availableText}.",
        // [Auto-translated] "The {prop} of \"{name}\" names \"{key}\" - no such template question. Available: {availableText}."
        unknownQuestionKey: "{prop} \"{name}\" nazywa \"{key}\" – nie ma takiego pytania o szablon. Dostępne: {availableText}.",
        // [Auto-translated] "The copyvalue trigger copies \"{fromName}\" into \"{setToName}\", but \"{fromName}\" holds {sourceShapeText} and \"{setToName}\" holds {targetShapeText}."
        copyValueShape: "Wyzwalacz copyvalue kopiuje \"{fromName}\" do \"{setToName}\", ale \"{fromName}\" zawiera {sourceShapeText}, a \"{setToName}\" {targetShapeText}.",
        // [Auto-translated] "The copyvalue trigger copies \"{fromName}\" into \"{setToName}\", but no value of \"{fromName}\" is among the values \"{setToName}\" can hold. Allowed: {availableText}."
        copyValueNoOverlap: "Wyzwalacz copyvalue kopiuje \"{fromName}\" do \"{setToName}\", ale żadna wartość \"{fromName}\" nie znajduje się wśród wartości, które \"{setToName}\" może zawierać. Dozwolone: {availableText}."
      },
      "choices/dead-source": {
        // [Auto-translated] "\"{name}\" copies its choices from \"{source}\", but no question with that name exists."
        missing: "\"{name}\" kopiuje swoje wybory z \"{source}\", ale nie ma wątpliwości co do tej nazwy.",
        // [Auto-translated] "\"{name}\" copies its choices from itself."
        self: "\"{name}\" kopiuje swoje wybory od siebie.",
        // [Auto-translated] "\"{name}\" copies its choices from \"{source}\" ({sourceType}), which provides neither choices nor an array of values."
        "not-a-source": "\"{name}\" kopiuje swoje wybory z \"{source}\" ({sourceType}), które nie dostarcza ani wyborów, ani tablicy wartości.",
        // [Auto-translated] "\"{name}\" reads {prop} \"{field}\" from \"{source}\", but {sourceType} \"{source}\" has no such {fieldNoun}."
        "missing-field": "\"{name}\" odczytuje {prop} \"{field}\" z \"{source}\", ale {sourceType} \"{source}\" nie zawiera takiego {fieldNoun}."
      },
      "choices/duplicate": {
        // [Auto-translated] "Another item of the {prop} of \"{name}\" already has the value {valueText} - the run time keeps both items."
        duplicateValue: "Inny element {prop} \"{name}\" już ma wartość {valueText} – czas działania zachowuje oba elementy.",
        // [Auto-translated] "The choices of \"{name}\" contain {valueText} while {toggleProp} is on - it collides with the built-in {specialItemText} item."
        specialItemCollision: "Opcje \"{name}\" zawierają {valueText}, gdy {toggleProp} jest włączone – koliduje to z wbudowanym elementem {specialItemText}."
      },
      "trigger/unknown-target": {
        // [Auto-translated] "The {trigger} trigger targets page \"{name}\", which does not exist."
        pageNotFound: "Wyzwalacz {trigger} celuje w stronę \"{name}\", która nie istnieje.",
        // [Auto-translated] "The {trigger} trigger targets \"{name}\", but {containerType} \"{root}\" has no {segmentNoun} \"{segment}\"."
        segmentNotFound: "Wyzwalacz {trigger} celuje w \"{name}\", ale {containerType} \"{root}\" nie ma {segmentNoun} \"{segment}\".",
        // [Auto-translated] "The {trigger} trigger {verb} \"{name}\", but no {kindText} with that name exists."
        rootNotFound: "Wyzwalacz {trigger} {verb} \"{name}\", ale nie istnieje żaden {kindText} o tej nazwie."
      },
      "trigger/unknown-type": {
        // [Auto-translated] "The trigger type \"{type}\" is not known."
        unknownType: "Typ wyzwalacza \"{type}\" nie jest znany.",
        // [Auto-translated] "The trigger has no type."
        noType: "Spust nie ma typu."
      },
      "validator/unknown-type": {
        // [Auto-translated] "The validator type \"{type}\" of \"{name}\" is not known."
        unknownType: "Typ walidatora \"{type}\" w \"{name}\" nie jest znany.",
        // [Auto-translated] "A validator of \"{name}\" has no type."
        noType: "Walidator \"{name}\" nie ma typu."
      },
      "validator/dead": {
        // [Auto-translated] "The {validatorType} validator of \"{name}\" {effectText}: {causeText} ({questionType})."
        wrongValueShape: "Walidator {validatorType} dla \"{name}\" {effectText}: {causeText} ({questionType}).",
        // [Auto-translated] "The {validatorType} validator of \"{name}\" requires at least {min} and at most {max} - no answer satisfies it."
        minAboveMax: "Walidator {validatorType} \"{name}\" wymaga co najmniej {min}, a maksymalnie {max} – żadna odpowiedź go nie spełnia.",
        // [Auto-translated] "The answercount validator of \"{name}\" requires at least {minCount} answers, above the {selectable} choices that can be selected together."
        minCountAboveChoices: "Walidator liczby odpowiedzi \"{name}\" wymaga co najmniej {minCount}, ponad {selectable} wyborami, które można wybrać razem.",
        // [Auto-translated] "The regex validator of \"{name}\" has a pattern the engine rejects: {error}."
        invalidRegex: "Weryfikator regex \"{name}\" ma wzór, który silnik odrzuca: {error}.",
        // [Auto-translated] "The expression validator of \"{name}\" has no expression, so it always passes."
        emptyExpression: "Wyrażenie walidujące \"{name}\" nie ma wyrażenia, więc zawsze przechodzi."
      },
      "element/count-contradiction": {
        // [Auto-translated] "The {minProp} of \"{name}\" is {min}, above its {maxProp} of {max} - the run time silently adjusts one of them."
        minAboveMax: "{minProp} \"{name}\" to {min}, powyżej {maxProp} {max} – czas działania cicho dostosowuje jeden z nich.",
        // [Auto-translated] "The {countProp} of \"{name}\" is {count}, {direction} its {boundProp} of {bound} - the run time clamps it."
        countOutOfBounds: "{countProp} z \"{name}\" to {count}, {direction} jego {boundProp} z {bound} – czas działania go zaciska.",
        // [Auto-translated] "The {stepProp} of \"{name}\" is {step}, but the range it steps through ({minProp}..{maxProp}) spans only {range} - the run time clamps it."
        stepAboveRange: "{stepProp} w \"{name}\" to {step}, ale zakres, przez który przechodzi ({minProp}.. {maxProp}) obejmuje tylko {zakres} – czas działania go zaciska.",
        // [Auto-translated] "The minSelectedChoices of \"{name}\" is {min}, above the {selectable} choices that can be selected together - the question can never be answered."
        minAboveChoicesCount: "minSelectedChoices \"{name}\" to {min}, powyżej {selectable} wyborów, które można wybrać razem – pytanie nigdy nie może być odpowiedziane."
      },
      "element/never-visible": {
        // [Auto-translated] "\"{name}\" can never become visible: its visibleIf reads {reads}, which {deadClause}, so the condition never holds."
        dependsOnDeadValue: "\"{name}\" nigdy nie może stać się widoczne: jest widoczneJeśli odczytuje {czyta}, czyli {deadClause}, więc warunek nigdy nie zachodzi."
      },
      "mask/mismatch": {
        // [Auto-translated] "The maskType \"{maskType}\" of \"{name}\" is not a known mask - the run time falls back to no mask at all."
        unknownMaskType: "MaskType \"{maskType}\" w \"{name}\" nie jest znaną maską – czas działania w ogóle nie ma maski.",
        // [Auto-translated] "The maskSettings of \"{name}\" set \"{key}\", which is not a property of the \"{maskType}\" mask - the run time drops it silently."
        unknownSettingsKey: "MaskSettings, czyli \"{name}\", ustawiono \"{key}\", która nie jest właściwością maski \"{maskType}\" – czas działania powoduje jej bezszelestne pominięcie.",
        // [Auto-translated] "The maskSettings of \"{name}\" are set without a maskType - the run time keeps only \"saveMaskedValue\" and drops the rest."
        settingsWithoutMask: "Ustawienia maski \"{name}\" są ustawione bez maskType – czas działania zachowuje tylko \"saveMaskedValue\" i usuwa resztę.",
        // [Auto-translated] "The {maskType} mask of \"{name}\" applies to no input: inputType \"{inputType}\" is masked only for text and tel."
        maskInertForInputType: "Maska {maskType} \"{name}\" nie dotyczy żadnego wejścia: inputType \"{inputType}\" jest maskowany tylko dla tekstu i tel.",
        // [Auto-translated] "The datetime mask of \"{name}\" sets min/max without a pattern - the bounds apply to the pattern's date parts, so without one they do nothing."
        minMaxWithoutPattern: "Maska datowej \"{name}\" ustawia min/max bez wzoru – ograniczenia dotyczą części datowych wzoru, więc bez niej nic się nie dzieje.",
        // [Auto-translated] "The {maskType} mask of \"{name}\" allows at least {min} and at most {max} - no value satisfies it."
        minAboveMax: "Maska {maskType} \"{name}\" pozwala na co najmniej {min}, a maksymalnie {max} – żadna wartość go nie spełnia."
      },
      "page/empty": {
        // [Auto-translated] "The dynamic panel \"{name}\" has an empty template - its panels have nothing to render."
        emptyTemplate: "Panel dynamiczny \"{name}\" ma pusty szablon – jego panele nie mają nic do renderowania.",
        // [Auto-translated] "The {kindText} \"{name}\" has no elements."
        noElements: "{kindText} \"{name}\" nie zawiera elementów.",
        // [Auto-translated] "The {kindText} \"{name}\" has no elements that can ever render - every element is hidden, guarded by a condition that never holds, or empty."
        noRenderableElements: "{kindText} \"{name}\" nie zawiera elementów, które mogą się wyrenderować – każdy element jest ukryty, chroniony przez warunek, który nigdy nie zachodzi, lub pusty.",
        // [Auto-translated] "The detail elements of \"{name}\" are never shown: its detailPanelMode is \"none\", which is the default."
        detailElementsHidden: "Elementy szczegółów \"{name}\" nigdy nie są wyświetlane: jego detailPanelMode to \"none\", co jest domyślnym ustawieniem (domyślnym)."
      }
    },
    // Clauses appended to a base message, in this order
    suffixes: {
      // [Auto-translated] "Position: {0}."
      atPosition: "Pozycja: {0}.", // {0} character offset
      // [Auto-translated] "It was built from the legacy name, operator and value properties of the trigger."
      fromLegacyTrigger: "Został zbudowany na podstawie legacy nazwy, operatora i właściwości wartości wyzwalacza.",
      // [Auto-translated] "Inside: {0}."
      inScope: "W środku: {0}.", // {0} name of the namespace
      // [Auto-translated] "Did you mean \"{0}\"?"
      didYouMean: "Chodziło ci o \"{0}\"?",
      // [Auto-translated] "If it is a custom component, pass its definition to the linter to enable full analysis."
      customComponentHint: "Jeśli jest to komponent niestandardowy, przekaż jego definicję do lintera, aby umożliwić pełną analizę.",
      // [Auto-translated] "Register the function before linting, or list it in the linter options."
      registerFunctionHint: "Zarejestruj funkcję przed lintingiem lub wymień ją w opcjach lintera.",
      // [Auto-translated] "A misspelled type is silently dropped at run time, and a custom trigger is not covered by the target and cycle checks."
      triggerTypeDroppedHint: "Błędnie napisany typ jest cicho usuwany w czasie działania, a niestandardowy wyzwalacz nie jest pokryty przez target i cycle check.",
      // [Auto-translated] "If it is a variable set at run time, list it in the linter options."
      knownVariablesHint: "Jeśli jest to zmienna ustawiona w czasie działania, wymień ją w opcjach lintera.",
      // [Auto-translated] "The loop may be unreachable if the trigger conditions never hold together - verify the expressions."
      loopMayBeUnreachable: "Pętla może być nieosiągalna, jeśli warunki wyzwalające nigdy się nie utrzymają – zweryfikowaj wyrażenia.",
      // [Auto-translated] "A defaultValueExpression applies only until its question is answered."
      defaultValueExpressionNote: "DefaultValueExpression obowiązuje tylko do momentu udzielenia odpowiedzi na jego pytanie.",
      // [Auto-translated] "In expression: {0}"
      inExpression: "W wyrażeniu: {0}", // {0} the expression the defect was found in
      // [Auto-translated] "Referenced in bindings."
      inBindings: "Wspomniane w oprawach.",
      // [Auto-translated] "Referenced in the choicesByUrl {0}."
      inChoicesByUrl: "Wspomniane w choicesByUrl {0}.", // {0} the url or the path property
      // [Auto-translated] "Referenced in the \"{0}\" text."
      inText: "Wspomniane w tekście \"{0}\".", // {0} the localizable property the text belongs to
      // [Auto-translated] "{0}() reads that name from every entry of {1} \"{2}\"."
      functionArgInContainer: "{0} () odczytuje to nazwisko z każdego wpisu {1} \"{2}\".",
      // [Auto-translated] "The {0}() argument names no question, panel or page."
      functionArgStandalone: "Argument {0}() nie wymienia pytania, panelu ani strony.",
      // [Auto-translated] "The deserializer drops a key it does not know."
      deserializerDropsKey: "Deserializator upuszcza klucz, którego nie zna.",
      // [Auto-translated] "The deserializer drops a validator it cannot resolve, so nothing validates."
      validatorDroppedHint: "Deserializator upuszcza walidator, którego nie może rozwiązać, więc nic się nie waliduje.",
      // [Auto-translated] "The inputType is \"{0}\"."
      validatorInputType: "Typ wejścia to \"{0}\".",
      // [Auto-translated] "It is the data key of \"{0}\"."
      dataKeyOwner: "Jest to klucz danych \"{0}\"." // {0} the element that answers under it
    },
    // The facts a contradiction rests on. {ref} is a reference as an expression writes it,
    facts: {
      // [Auto-translated] ", "
      separator: ",",
      // [Auto-translated] " and "
      and: "oraz",
      // [Auto-translated] "{ref} is always {value}"
      constant: "{ref} jest zawsze {value}",
      // [Auto-translated] "{ref} is {bounds}"
      range: "{ref} to {bounds}",
      // [Auto-translated] "at least {0}"
      atLeast: "Przynajmniej {0}",
      // [Auto-translated] "at most {0}"
      atMost: "maksymalnie {0}",
      conflict: {
        // [Auto-translated] "{ref} cannot be both {values}"
        equalValues: "{ref} nie może być obie {wartości}",
        // [Auto-translated] "{ref} cannot be {value} and not be it"
        equalAndNotEqual: "{ref} nie może być {value} i nie być nim",
        // [Auto-translated] "{ref} cannot be empty and be {value}"
        emptyAndValue: "{ref} nie może być pusty i być {value}",
        // [Auto-translated] "{ref} cannot be empty and not empty"
        emptyAndNotEmpty: "{ref} nie może być puste i nie puste",
        // [Auto-translated] "{ref} cannot be above {min} and below {max}"
        impossibleBounds: "{ref} nie może być powyżej {min} ani poniżej {max}",
        // [Auto-translated] "{ref} is asked to be one of no value at all"
        emptySet: "{ref} jest proszony, by był którymś bez żadnej wartości"
      }
    },
    // Scope hints of reference/unknown. {0} is the expression variable the hint is about.
    hints: {
      // [Auto-translated] "\"{0}.\" references are only available inside a matrix cell or a matrix detail panel."
      rowScopePrefix: "Odniesienia \"{0}.\" są dostępne tylko wewnątrz komórki macierzy lub panelu szczegółów macierzy.",
      // [Auto-translated] "\"{0}\" is only available inside a matrix cell or a matrix detail panel."
      rowScopeStandalone: "\"{0}\" jest dostępne tylko wewnątrz komórki macierzy lub panelu szczegółów macierzy.",
      // [Auto-translated] "\"{0}.\" references are only available inside a dynamic panel or a panel container."
      panelScopePrefix: "Odniesienia do \"{0}.\" są dostępne tylko w panelu dynamicznym lub kontenerze panelu.",
      // [Auto-translated] "\"{0}.\" references are only available inside a dynamic panel."
      panelSiblingPrefix: "Odniesienia do \"{0}.\" są dostępne tylko w panelu dynamicznym.",
      // [Auto-translated] "\"{0}\" is only available inside a dynamic panel."
      panelStandalone: "\"{0}\" jest dostępne tylko wewnątrz panelu dynamicznego.",
      // [Auto-translated] "\"{0}\" is only available inside choice, row and column conditions."
      itemScope: "\"{0}\" jest dostępne tylko w warunkach wyboru, wiersza i kolumny.",
      // [Auto-translated] "\"{0}.\" references are only available inside a composite question."
      compositeScopePrefix: "Odniesienia do \"{0}.\" są dostępne tylko w złożonym pytaniu.",
      // [Auto-translated] "\"{0}\" is not available inside an inArray filter, which runs against the item and then the survey."
      inArrayFilterScope: "\"{0}\" nie jest dostępne w filtrze inArray, który działa na tym elementie, a następnie na ankiecie.",
      // [Auto-translated] "\"{0}\" is a column of this matrix - reference it with the row prefix."
      matrixColumn: "\"{0}\" to kolumna tej macierzy – odniesiej do niej za pomocą przedrostka wiersza.",
      // [Auto-translated] "\"{0}\" is a question of this dynamic panel - reference it with the panel prefix."
      panelQuestion: "\"{0}\" to pytanie dotyczące tego panelu dynamicznego – odniesienie do niego za pomocą przedrostka panel."
    },
    // Prose the linter reports as a "suggestion" instead of an identifier
    suggestions: {
      // [Auto-translated] "Set inputType: \"number\" on \"{0}\" if it collects numbers."
      setNumberInputType: "Ustaw inputType: \"number\" na \"{0}\", jeśli zbiera liczby.",
      // [Auto-translated] "Use \"contains\" or \"anyof\" for multi-select values."
      useContainsOrAnyof: "Użyj \"zawiera\" lub \"anyof\" dla wartości wielokrotnego wyboru."
    },
    // Terms the linter splices into a message as a raw code identifier
    terms: {
      containerKind: {
        // [Auto-translated] "page"
        page: "Strona",
        // [Auto-translated] "panel"
        panel: "panel"
      },
      // which of the three name properties shadows a built-in variable
      nameKind: {
        // [Auto-translated] "name"
        name: "Nazwa",
        // [Auto-translated] "valueName"
        valueName: "valueName",
        // [Auto-translated] "name"
        calculatedValue: "Nazwa"
      },
      // the owner of a shadowed name, when the finding carries no element type
      nameOwner: {
        // [Auto-translated] "calculated value"
        calculatedValue: "Wartość obliczona",
        // [Auto-translated] "element"
        default: "Element"
      },
      // the owner of a property, when the JSON gives it no name of its own
      owner: {
        // [Auto-translated] "the survey"
        survey: "Inwentaryzacja",
        // [Auto-translated] "the {0}"
        className: "{0}"
      },
      specialItem: {
        // [Auto-translated] "Other"
        other: "Inne",
        // [Auto-translated] "None"
        none: "Brak",
        // [Auto-translated] "Refuse to answer"
        refuse: "Odmówić odpowiedzi",
        // [Auto-translated] "Don't know"
        dontknow: "Nie wiem"
      },
      deadValidatorEffect: {
        // [Auto-translated] "never fires"
        neverFires: "nigdy nie strzela",
        // [Auto-translated] "rejects every answer"
        rejectsEveryAnswer: "odrzuca każdą odpowiedź",
        // [Auto-translated] "cannot validate"
        default: "nie może zweryfikować"
      },
      // what the answer's shape does to the validator
      deadValidatorCause: {
        // [Auto-translated] "the question holds no answer to validate"
        noAnswer: "Pytanie nie daje odpowiedzi, by ją zweryfikować",
        // [Auto-translated] "a length is read off a text value, and this answer has none"
        textLength: "Długość odczytywana jest z wartości tekstowej, a ta odpowiedź nie ma żadnej",
        // [Auto-translated] "the answer is not a number and never can be"
        notANumber: "Odpowiedź nie brzmi liczbą i nigdy nie może być",
        // [Auto-translated] "a number never matches an e-mail address"
        numberVsEmail: "Numer nigdy nie pasuje do adresu e-mail",
        // [Auto-translated] "the answer is not a list of values"
        notAList: "Odpowiedź nie jest listą wartości",
        // [Auto-translated] "the answer is not a value it can check"
        default: "Odpowiedź nie jest wartością, którą może sprawdzić"
      },
      valueShape: {
        // [Auto-translated] "an array"
        array: "tablica",
        // [Auto-translated] "an object"
        object: "obiekt"
      },
      dropdownRowSharer: {
        // [Auto-translated] "a row of matrix"
        matrix: "Rząd macierzy",
        // [Auto-translated] "an item of multipletext"
        multipletext: "element wielotekstowy",
        // [Auto-translated] "a row or item of a question"
        default: "Wiersz lub punkt pytania"
      },
      sharedValueShape: {
        // [Auto-translated] "an array of objects"
        records: "tablica obiektów",
        // [Auto-translated] "an object"
        object: "obiekt",
        // [Auto-translated] "a plain value"
        plain: "wartość czysta",
        // [Auto-translated] "a value"
        default: "wartość"
      },
      // the shapes the two ends of a copyvalue trigger hold
      copyShape: {
        // [Auto-translated] "an array of selected values"
        array: "tablica wybranych wartości",
        // [Auto-translated] "a single value"
        scalar: "jedna wartość",
        // [Auto-translated] "a value"
        default: "wartość"
      },
      // whether a row/panel count falls below its minimum or above its maximum
      countDirection: {
        // [Auto-translated] "below"
        below: "poniżej",
        // [Auto-translated] "above"
        above: "powyżej"
      },
      // the verb of element/never-visible, by the number of questions the condition reads
      deadValueClause: {
        // [Auto-translated] "is never visible and never receives a value"
        one: "nigdy nie jest widoczna i nigdy nie otrzymuje wartości",
        // [Auto-translated] "are never visible and never receive a value"
        many: "nigdy nie są widoczne i nigdy nie otrzymują wartości"
      },
      targetKind: {
        // [Auto-translated] "question"
        question: "Pytanie",
        // [Auto-translated] "question or variable"
        questionvalue: "Pytanie lub zmienna",
        // [Auto-translated] "page"
        page: "Strona"
      },
      triggerVerb: {
        // [Auto-translated] "reads"
        fromName: "czyta",
        // [Auto-translated] "navigates to"
        gotoName: "nawiguje do",
        // [Auto-translated] "sets"
        default: "Zestawy"
      },
      // no "operator" table on purpose: an operator stays the identifier the JSON spells,
      sourceField: {
        // [Auto-translated] "template question"
        paneldynamic: "Pytanie o szablon",
        // [Auto-translated] "column"
        default: "kolumna"
      },
      // the noun for the container level an unknown trigger-target segment belongs to
      segmentNoun: {
        // [Auto-translated] "template question"
        paneldynamic: "Pytanie o szablon",
        // [Auto-translated] "column"
        matrixdynamic: "kolumna",
        // [Auto-translated] "item"
        multipletext: "Przedmiot",
        // [Auto-translated] "row"
        matrix: "Rząd",
        // [Auto-translated] "row"
        matrixdropdownRow: "Rząd",
        // [Auto-translated] "column"
        matrixdropdownColumn: "kolumna",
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
        text: "Przedmiot 1"
      },
      {
        value: "item2",
        // "Item 2"
        text: "Przedmiot 2"
      },
      {
        value: "item3",
        // "Item 3"
        text: "Przedmiot 3"
      }
    ],
    columns: [
      {
        value: "column1",
        // "Column 1"
        text: "Kolumna 1"
      },
      {
        value: "column2",
        // "Column 2"
        text: "Kolumna 2"
      },
      {
        value: "column3",
        // "Column 3"
        text: "Kolumna 3"
      }
    ],
    rows: [
      {
        value: "row1",
        // "Row 1"
        text: "Wiersz 1"
      },
      {
        value: "row2",
        // "Row 2"
        text: "Wiersz 2"
      }
    ],
    matrixColumns: [
      {
        name: "column1",
        // "Column 1"
        title: "Kolumna 1"
      },
      {
        name: "column2",
        // "Column 2"
        title: "Kolumna 2"
      },
      {
        name: "column3",
        // "Column 3"
        title: "Kolumna 3"
      }
    ]
  },
  expressionFunctions: {
    age: {
      // [Auto-translated] "Calculates the number of full years since a birth date."
      description: "Oblicza liczbę pełnych lat od daty urodzenia.",
      params: {
        // [Auto-translated] "The date of birth, usually read from a question such as {birthdate}."
        birthdate: "Data urodzenia, zwykle odczytywana z pytania takiego jak {data urodzenia}."
      }
    },
    avg: {
      // [Auto-translated] "Calculates the average of numbers provided individually or in arrays."
      description: "Oblicza średnią liczb podanych pojedynczo lub w tablicach.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to average."
        values: "Pojedyncze liczby lub tablice liczb do uśrednienia."
      }
    },
    avgInArray: {
      // [Auto-translated] "Calculates the average of the numbers from a specified data field in a collection of items."
      description: "Oblicza średnią liczb z określonego pola danych w kolekcji elementów.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "Zbiór elementów do odczytu, takich jak odpowiedź Multi-Select Matrix, Dynamic Matrix lub Dynamic Panel, określana jako '{orders}'.",
        // [Auto-translated] "The quoted name of the data field to average, such as a matrix column or panel question named `'quantity'`."
        valueField: "Nazwa pola, którą podano w cudzysłowie pola danych do uśrednienia, na przykład macierzowe pytanie kolumnowe lub panelowe o nazwie \"quantity\".",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`."
        filter: "Wyrażenie, które wybiera elementy według wartości pól, takich jak '{price} > 0'."
      }
    },
    count: {
      // [Auto-translated] "Counts individual values and array items together, including items in nested arrays. Skips `null` and `undefined`."
      description: "Zlicza pojedyncze wartości i elementy tablicy razem, w tym elementy w zagnieżdżonych tablicach. Pomija funkcje 'null' i 'undefined'.",
      params: {
        // [Auto-translated] "Individual values or arrays of values to count."
        values: "Pojedyncze wartości lub tablice wartości do zliczenia."
      }
    },
    countInArray: {
      // [Auto-translated] "Counts how many items have a nonempty value in the specified data field."
      description: "Zlicza, ile elementów ma wartość niepustą w określonym polu danych.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "Zbiór elementów do odczytu, takich jak odpowiedź Multi-Select Matrix, Dynamic Matrix lub Dynamic Panel, określana jako '{orders}'.",
        // [Auto-translated] "The quoted name of the data field to check for a value, such as a matrix column or panel question named `'quantity'`."
        valueField: "Cudzysłow nazwy pola danych, które ma się sprawdzić pod kątem wartości, na przykład pytania macierzowego, kolumnowego lub panelu o nazwie \"quantity\".",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`."
        filter: "Wyrażenie, które wybiera elementy według wartości pól, takich jak '{price} > 0'."
      }
    },
    currentDate: {
      // [Auto-translated] "Returns the current date and time."
      description: "Zwraca bieżącą datę i godzinę."
    },
    currentYear: {
      // [Auto-translated] "Obsolete. Use the year() function instead."
      description: "Przestarzałe. Zamiast tego użyj funkcji year()."
    },
    dateAdd: {
      // [Auto-translated] "Shifts a date by a given number of time units."
      description: "Przesuwa datę o określoną liczbę jednostek czasu.",
      params: {
        // [Auto-translated] "The date to shift."
        date: "Data do przesunięcia.",
        // [Auto-translated] "Number of units to add. Use a negative number to subtract."
        numberToAdd: "Liczba jednostek do dodania. Użyj liczby ujemnej do odejmowania.",
        // [Auto-translated] "Unit to add or subtract. Use 'days' (default), 'hours', 'minutes', 'seconds', 'months', or 'years'."
        interval: "Jednostka do dodawania lub odejmowania. Użyj 'dni' (domyślnie), 'godzin', 'minut', 'sekund', 'miesięcy' lub 'lat'."
      }
    },
    dateDiff: {
      // [Auto-translated] "Measures the difference between two dates in the requested unit."
      description: "Mierzy różnicę między dwoma datami w żądanej jednostce.",
      params: {
        // [Auto-translated] "The start date for the comparison."
        fromDate: "Data rozpoczęcia porównania.",
        // [Auto-translated] "The end date for the comparison."
        toDate: "Data zakończenia porównania.",
        // [Auto-translated] "Unit of the result. Use 'days' (default), 'hours', 'minutes', 'seconds', 'months', or 'years'."
        interval: "Jednostka wyniku. Użyj 'dni' (domyślnie), 'godzin', 'minut', 'sekund', 'miesięcy' lub 'lat'."
      }
    },
    day: {
      // [Auto-translated] "Extracts the day of the month from a date as a number from 1 to 31."
      description: "Wyodrębnia dzień miesiąca z daty jako liczbę od 1 do 31.",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "Wartość daty, na przykład {startDate}. Używa dzisiejszej daty, jeśli jest pominięta lub pusta."
      }
    },
    diffDays: {
      // [Auto-translated] "Obsolete. Use the diffDays() function instead."
      description: "Przestarzałe. Zamiast tego użyj funkcji diffDays()."
    },
    displayValue: {
      // [Auto-translated] "Looks up the display text for a question's answer."
      description: "Wyszukuje tekst wyświetlany w poszukiwaniu odpowiedzi na pytanie.",
      params: {
        // [Auto-translated] "The quoted name of the question, such as 'q1'."
        questionName: "Cytowana nazwa pytania, na przykład 'q1'.",
        // [Auto-translated] "The answer to look up, such as a choice's stored value. Uses the current answer if omitted or empty."
        value: "Odpowiedź do wyszukania, na przykład wartość zapisana wyboru. Używa aktualnej odpowiedzi, jeśli jest pominięta lub pusta."
      }
    },
    getComment: {
      // [Auto-translated] "Returns the comment a respondent entered for a question: the one of a given choice, or of the 'Other' item and the question comment."
      description: "Zwraca komentarz wpisany przez respondenta do pytania: komentarz do danego wyboru lub komentarz \"Inny\" i komentarz pytany.",
      params: {
        // [Auto-translated] "Quoted: 'q1'"
        questionName: "Cytat: 'q1'"
      }
    },
    getDate: {
      // [Auto-translated] "Converts a value to a JavaScript Date."
      description: "Konwertuje wartość na datę JavaScript.",
      params: {
        // [Auto-translated] "A date question's answer or a date string, such as '2026-01-15'."
        value: "Odpowiedź na pytanie o datę lub ciąg dat, na przykład '2026-01-15'."
      }
    },
    getYear: {
      // [Auto-translated] "Obsolete. Use the year() function instead."
      description: "Przestarzałe. Zamiast tego użyj funkcji year()."
    },
    hasValue: {
      // [Auto-translated] "Returns true when the survey data holds the key, even when its value is empty (\"\", null, {} or []), and false when the key is missing."
      description: "Zwraca true, gdy dane ankiety zawierają klucz, nawet gdy ich wartość jest pusta (\"\", null, {} lub []), oraz false, gdy klucz jest brakujący.",
      params: {
        // [Auto-translated] "A value name or a path, quoted: 'q1', 'panel.q1', 'matrix.row1.col1'"
        name: "Nazwa wartości lub ścieżka, cytaty: 'q1', 'panel.q1', 'matrix.row1.col1'"
      }
    },
    iif: {
      // [Auto-translated] "Chooses between two values based on a condition."
      description: "Wybiera między dwiema wartościami na podstawie warunku.",
      params: {
        // [Auto-translated] "An expression that determines which value to return."
        condition: "Wyrażenie, które określa, którą wartość zwrócić.",
        // [Auto-translated] "The result when the condition is truthy."
        valueIfTrue: "Wynik jest prawdziwy.",
        // [Auto-translated] "The result when the condition is falsy."
        valueIfFalse: "Wynik jest wtedy, gdy warunek jest fałszywy."
      }
    },
    isContainerReady: {
      // [Auto-translated] "Returns true if every question in the specified page or panel passes validation."
      description: "Zwraca true, jeśli każde pytanie na określonej stronie lub panelu przejdzie weryfikację.",
      params: {
        // [Auto-translated] "The quoted name of the page or panel to validate, such as 'page1'."
        nameOfPanelOrPage: "Cudzysłow nazwy strony lub panelu do weryfikacji, na przykład 'page1'."
      }
    },
    isDisplayMode: {
      // [Auto-translated] "Returns true when the survey is in read-only display mode or preview mode."
      description: "Zwraca true, gdy ankieta jest w trybie wyświetlania tylko do odczytu lub podglądu."
    },
    max: {
      // [Auto-translated] "Finds the largest number among individual arguments and array items."
      description: "Znajduje największą liczbę spośród pojedynczych argumentów i elementów tablicy.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to compare."
        values: "Pojedyncze liczby lub tablice liczb do porównania."
      }
    },
    maxInArray: {
      // [Auto-translated] "Finds the largest number in a data field. Returns that number or a value from another field in the same item."
      description: "Znajduje największą liczbę w polu danych. Zwraca tę liczbę lub wartość z innego pola w tym samym elemencie.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "Zbiór elementów do odczytu, takich jak odpowiedź Multi-Select Matrix, Dynamic Matrix lub Dynamic Panel, określana jako '{orders}'.",
        // [Auto-translated] "The quoted name of the data field to compare, such as a matrix column or panel question named `'price'`."
        valueField: "Podana nazwa pola danych do porównania, na przykład kolumna macierzowa lub pytanie panelowe o nazwie \"cena\".",
        // [Auto-translated] "A quoted data field name or a filter expression. If you pass a field name, the result comes from the item with the largest number."
        returnFieldOrFilter: "Nazwa pola danych w cudzysłowie lub wyrażenie filtra. Jeśli przekażesz nazwę pola, wynik pochodzi z elementu o największej liczbie.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`. Use this parameter when `returnFieldOrFilter` specifies a data field."
        filter: "Wyrażenie, które wybiera elementy według wartości pól, takich jak '{price} > 0'. Użyj tego parametru, gdy 'returnFieldOrFilter' określa pole danych."
      }
    },
    min: {
      // [Auto-translated] "Finds the smallest number among individual arguments and array items."
      description: "Znajduje najmniejszą liczbę spośród pojedynczych argumentów i elementów tablicy.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to compare."
        values: "Pojedyncze liczby lub tablice liczb do porównania."
      }
    },
    minInArray: {
      // [Auto-translated] "Finds the smallest number in a data field. Returns that number or a value from another field in the same item."
      description: "Znajduje najmniejszą liczbę w polu danych. Zwraca tę liczbę lub wartość z innego pola w tym samym elemencie.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "Zbiór elementów do odczytu, takich jak odpowiedź Multi-Select Matrix, Dynamic Matrix lub Dynamic Panel, określana jako '{orders}'.",
        // [Auto-translated] "The quoted name of the data field to compare, such as a matrix column or panel question named `'price'`."
        valueField: "Podana nazwa pola danych do porównania, na przykład kolumna macierzowa lub pytanie panelowe o nazwie \"cena\".",
        // [Auto-translated] "A quoted data field name or a filter expression. If you pass a field name, the result comes from the item with the smallest number."
        returnFieldOrFilter: "Nazwa pola danych w cudzysłowie lub wyrażenie filtra. Jeśli przekażesz nazwę pola, wynik pochodzi z elementu o najmniejszej liczbie.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`. Use this parameter when `returnFieldOrFilter` specifies a data field."
        filter: "Wyrażenie, które wybiera elementy według wartości pól, takich jak '{price} > 0'. Użyj tego parametru, gdy 'returnFieldOrFilter' określa pole danych."
      }
    },
    month: {
      // [Auto-translated] "Extracts the month from a date as a number from 1 (January) to 12 (December)."
      description: "Wyodrębnia miesiąc z daty jako liczbę od 1 (styczeń) do 12 (grudzień).",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "Wartość daty, na przykład {startDate}. Używa dzisiejszej daty, jeśli jest pominięta lub pusta."
      }
    },
    propertyValue: {
      // [Auto-translated] "Obsolete. Use a property reference such as `{$q1.visible}` instead."
      description: "Nieaktualne. Zamiast tego użyj odwołania do właściwości, takiego jak '{$q 1.visible}'.",
      params: {
        // [Auto-translated] "The quoted name of the question, such as 'q1'."
        questionName: "Cytowana nazwa pytania, na przykład 'q1'.",
        // [Auto-translated] "The quoted name of the property to read, such as 'visible'."
        propertyName: "Nazwa właściwości do odczytu w cudzysłowie, na przykład 'visible'."
      }
    },
    round: {
      // [Auto-translated] "Rounds a number to the nearest value at the specified precision."
      description: "Zaokrągla liczbę do najbliższej wartości z określoną precyzją.",
      params: {
        // [Auto-translated] "The number to round."
        num: "Liczba do zaokrąglenia.",
        // [Auto-translated] "Number of decimal places. Defaults to 0 for rounding to a whole number."
        precision: "Liczba miejsc po przecinku. Domyślnie 0 dla zaokrąglania do liczby całkowitej."
      }
    },
    substring: {
      // [Auto-translated] "Extracts a portion of text using zero-based character positions."
      description: "Wyodrębnia fragment tekstu z zerowymi pozycjami znaków.",
      params: {
        // [Auto-translated] "The text to extract from. Numbers are converted to strings before characters are extracted."
        text: "Tekst do wyodrębnienia. Liczby są konwertowane na ciągi znaków przed wyodrębnieniem znaków.",
        // [Auto-translated] "Zero-based position of the first character to include."
        start: "Pozycja oparta na zerze pierwszego znaku do uwzględnienia.",
        // [Auto-translated] "Zero-based position of the first character to leave out. Defaults to the end of the text."
        end: "Pozycja pierwszego znaku od zera, którą należy pominąć. Domyślnie na końcu tekstu."
      }
    },
    sum: {
      // [Auto-translated] "Adds numbers from individual arguments and arrays, including nested arrays."
      description: "Dodaje liczby z pojedynczych argumentów i tablic, w tym tablic zagnieżdżonych.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to add."
        values: "Pojedyncze liczby lub tablice liczb do dodania."
      }
    },
    sumInArray: {
      // [Auto-translated] "Adds the numbers from a specified data field in a collection of items."
      description: "Dodaje liczby z określonego pola danych w kolekcji elementów.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "Zbiór elementów do odczytu, takich jak odpowiedź Multi-Select Matrix, Dynamic Matrix lub Dynamic Panel, określana jako '{orders}'.",
        // [Auto-translated] "The quoted name of the data field to sum, such as a matrix column or panel question named `'total'`."
        dataFieldName: "Cudzysłow nazwy pola danych do sumowania, na przykład pytanie macierzowe, kolumnowe lub panelowe o nazwie \"total\".",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`."
        filter: "Wyrażenie, które wybiera elementy według wartości pól, takich jak '{price} > 0'."
      }
    },
    today: {
      // [Auto-translated] "Returns today's date with the time set to `00:00:00.000`. You can add or subtract days."
      description: "Zwraca dzisiejszą datę z ustawioną godziną na '00:00:00.000'. Możesz dodawać lub odejmować dni.",
      params: {
        // [Auto-translated] "Days to shift from today. Defaults to 0. Use -1 for yesterday."
        daysToAdd: "Dni do przesunięcia z dzisiaj. Domyślnie 0. Użyj -1 dla wczoraj."
      }
    },
    trunc: {
      // [Auto-translated] "Discards digits beyond the specified number of decimal places."
      description: "Odrzuca cyfry przekraczające określoną liczbę miejsc po przecinku.",
      params: {
        // [Auto-translated] "The number to truncate."
        num: "Numer do cięcia.",
        // [Auto-translated] "Number of decimal places to keep. Defaults to 0 to keep only the integer part."
        precision: "Liczba miejsc dziesiętnych do zachowania. Domyślnie 0, aby zachować tylko część całkowitą."
      }
    },
    weekday: {
      // [Auto-translated] "Extracts the day of the week from a date as a number from 0 (Sunday) to 6 (Saturday)."
      description: "Wyodrębnia dzień tygodnia z daty jako liczbę od 0 (niedziela) do 6 (sobota).",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "Wartość daty, na przykład {startDate}. Używa dzisiejszej daty, jeśli jest pominięta lub pusta."
      }
    },
    year: {
      // [Auto-translated] "Extracts the calendar year from a date."
      description: "Wyodrębnia rok kalendarzowy z daty.",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "Wartość daty, na przykład {startDate}. Używa dzisiejszej daty, jeśli jest pominięta lub pusta."
      }
    }
  }
};

setupLocale({ localeCode: "pl", strings: polishStrings });