import { setupLocale } from "survey-creator-core";

export var fiStrings = {
  // survey templates
  survey: {
    // "Duplicate"
    duplicate: "Monista"
  },
  // Creator tabs
  tabs: {
    // "Preview"
    preview: "Testaa kysely",
    // "Themes"
    theme: "Teemat",
    // "Translations"
    translation: "Käännökset",
    // "Designer"
    designer: "Kyselyn suunnittelija",
    // [Auto-translated] "JSON Editor"
    json: "JSON-editori",
    // "Logic"
    logic: "Kyselyn säännöstö"
  },
  // Question types
  qt: {
    // "Default"
    default: "Oletusarvo",
    // "Checkboxes"
    checkbox: "Valintaruutu",
    // "Long Text"
    comment: "Kommentti",
    // [Auto-translated] "Rich Text"
    richtext: "Rikas teksti",
    // "Image Picker"
    imagepicker: "Kuvanvalitsin",
    // "Ranking"
    ranking: "Sijoitus",
    // "Image"
    image: "Kuva",
    // "Dropdown"
    dropdown: "Pudotusvalikko",
    // [Auto-translated] "Multi-Select Dropdown"
    tagbox: "Avattava monivalintavalikko",
    // "File Upload"
    file: "Tiedosto",
    // "HTML"
    html: "Html",
    // "Single-Select Matrix"
    matrix: "Matriisi (yksi valinta)",
    // "Multi-Select Matrix"
    matrixdropdown: "Matriisi (monivalinta)",
    // "Dynamic Matrix"
    matrixdynamic: "Matriisi (dynaamiset rivit)",
    // "Multiple Textboxes"
    multipletext: "Useita tekstejä",
    // "Panel"
    panel: "Paneeli",
    // "Dynamic Panel"
    paneldynamic: "Paneeli (dynaamiset paneelit)",
    // "Radio Button Group"
    radiogroup: "Radiopainikeryhmä",
    // "Rating Scale"
    rating: "Luokitus",
    // [Auto-translated] "Slider"
    slider: "Liukusäädin",
    // "Single-Line Input"
    text: "Teksti",
    // "Yes/No (Boolean)"
    boolean: "Totuusarvomuuttuja",
    // "Expression (read-only)"
    expression: "Lauseke(vain luku)",
    // "Signature"
    signaturepad: "Allekirjoitusalusta",
    // [Auto-translated] "Filter"
    filter: "Suodatin",
    // [Auto-translated] "Button Group"
    buttongroup: "Painike-ryhmä"
  },
  toolboxCategories: {
    // "General"
    general: "Yleinen",
    // "Choice Questions"
    choice: "Valintaa koskevat kysymykset",
    // "Text Input Questions"
    text: "Tekstinsyöttökysymykset",
    // "Containers"
    containers: "Säiliöt",
    // "Matrix Questions"
    matrix: "Matriisin kysymykset",
    // "Misc"
    misc: "Muut"
  },
  // Strings in SurveyJS Creator
  ed: {
    // "Default ({0})"
    defaultLocale: "Vakio ({0})",
    // "Settings"
    settings: "Kyselyn asetukset",
    // "Open settings"
    settingsTooltip: "Avaa kyselyn asetukset",
    // [Auto-translated] "Survey Settings"
    surveySettings: "Kyselyn asetukset",
    // [Auto-translated] "Survey settings"
    surveySettingsTooltip: "Kyselyn asetukset",
    // [Auto-translated] "Theme Settings"
    themeSettings: "Teeman asetukset",
    // [Auto-translated] "Theme settings"
    themeSettingsTooltip: "Teeman asetukset",
    // [Auto-translated] "Creator Settings"
    creatorSettingTitle: "Luontiasetukset",
    // "Show Panel"
    showPanel: "Näytä Paneeli",
    // "Hide Panel"
    hidePanel: "Piilota Paneeli",
    // [Auto-translated] "Select previous"
    prevSelected: "Valitse edellinen",
    // [Auto-translated] "Select next"
    nextSelected: "Valitse seuraava",
    // [Auto-translated] "Focus previous"
    prevFocus: "Keskity edelliseen",
    // [Auto-translated] "Focus next"
    nextFocus: "Keskity seuraavaksi",
    // "Survey"
    surveyTypeName: "Kysely",
    // [Auto-translated] "Page"
    pageTypeName: "Sivu",
    // "page"
    newPageName: "sivu",
    // "question"
    newQuestionName: "kysymys",
    // "panel"
    newPanelName: "paneeli",
    // "Preview Survey Again"
    testSurveyAgain: "Testaa kysely uudestaan",
    // "You had to navigate to"
    navigateToMsg: "Sinun piti navigoida:",
    // "Save Survey"
    saveSurvey: "Tallenna kysely",
    // "Save Survey"
    saveSurveyTooltip: "Tallenna kysely",
    // [Auto-translated] "Save Theme"
    saveTheme: "Tallenna teema",
    // [Auto-translated] "Save Theme"
    saveThemeTooltip: "Tallenna teema",
    // [Auto-translated] "Hide errors"
    jsonHideErrors: "Piilota virheet",
    // [Auto-translated] "Show errors"
    jsonShowErrors: "Näytä virheet",
    // [Auto-translated] "Fix error"
    jsonFixError: "Korjausvirhe",
    // [Auto-translated] "The survey JSON must be an object."
    jsonRootNotObject: "Kyselyn JSON on oltava objekti.",
    // "Undo"
    undo: "Kumoa",
    // "Redo"
    redo: "Tee uudelleen",
    // [Auto-translated] "Expand"
    expandTooltip: "Laajenna",
    // [Auto-translated] "Collapse"
    collapseTooltip: "Tiivistä",
    // "Expand All"
    expandAllTooltip: "Laajenna kaikki",
    // "Collapse All"
    collapseAllTooltip: "Kutista kaikki",
    // [Auto-translated] "Zoom In"
    zoomInTooltip: "Lähennä",
    // [Auto-translated] "Zoom to 100%"
    zoom100Tooltip: "100% kokoon",
    // [Auto-translated] "Zoom Out"
    zoomOutTooltip: "Loitonna",
    // [Auto-translated] "Lock expand/collapse state for questions"
    lockQuestionsTooltip: "Lukitse laajenna/kutista tila kysymyksiä varten",
    // [Auto-translated] "Show more"
    showMoreChoices: "Näytä lisää",
    // [Auto-translated] "Show less"
    showLessChoices: "Näytä vähemmän",
    // [Auto-translated] "Unknown function: \"{0}\"."
    expressionUnknownFunction: "Tuntematon funktio: \"{0}\".",
    // [Auto-translated] "Unknown functions: \"{0}\"."
    expressionUnknownFunctions: "Tuntemattomat toiminnot: \"{0}\".",
    // [Auto-translated] "Unknown variable: \"{0}\"."
    expressionUnknownVariable: "Tuntematon muuttuja: \"{0}\".",
    // [Auto-translated] "Unknown variables: \"{0}\"."
    expressionUnknownVariables: "Tuntemattomat muuttujat: \"{0}\".",
    // [Auto-translated] "Syntax error."
    expressionSyntaxError: "Syntaksivirhe.",
    // [Auto-translated] "Semantic error."
    expressionSemanticsError: "Semanttinen virhe.",
    // [Auto-translated] "Did you mean {0}?"
    expressionDidYouMean: "Tarkoititko {0}?",
    // [Auto-translated] "Insert question or variable"
    expressionInsertVariable: "Lisää kysymys tai muuttuja",
    // [Auto-translated] "Insert function"
    expressionInsertFunction: "Lisää-toiminto",
    // [Auto-translated] "Type to search..."
    expressionPickerSearchPlaceholder: "Kirjoita hakua varten...",
    // [Auto-translated] "Suggestions"
    expressionSuggestions: "Ehdotuksia",
    // [Auto-translated] "Returns: {0}"
    expressionFunctionReturns: "Palautukset: {0}", // {0} the function's return type
    // [Auto-translated] "Show details"
    expressionShowDetails: "Näytä tiedot",
    // [Auto-translated] "Hide details"
    expressionHideDetails: "Piilota tiedot",
    // "Toolbox"
    toolbox: "Työkalupakki",
    // [Auto-translated] "Search"
    toolboxSearch: "Etsiä",
    // [Auto-translated] "Type to search..."
    toolboxFilteredTextPlaceholder: "Kirjoita etsiäksesi...",
    // [Auto-translated] "No results found"
    toolboxNoResultsFound: "Tuloksia ei löytynyt",
    // [Auto-translated] "No properties to display"
    propertyGridEmptySurveyText: "Ei ominaisuuksia näytettäväksi",
    // [Auto-translated] "Type to search..."
    propertyGridFilteredTextPlaceholder: "Kirjoita etsiäksesi...",
    // [Auto-translated] "No results found"
    propertyGridNoResultsFound: "Tuloksia ei löytynyt",
    // [Auto-translated] "Start configuring your form"
    propertyGridPlaceholderTitle: "Aloita lomakkeen määrittäminen",
    // [Auto-translated] "Click any category icon to explore survey settings. Additional settings will become available once you add a survey element to the design surface."
    propertyGridPlaceholderDescription: "Napsauta mitä tahansa luokkakuvaketta tutustuaksesi kyselyn asetuksiin. Lisäasetukset ovat käytettävissä, kun lisäät mittauselementin suunnittelupintaan.",
    // "Survey Results "
    surveyResults: "Kyselyn tulos:",
    // "As Table"
    surveyResultsTable: "Taulukossa",
    // "As JSON"
    surveyResultsJson: "JSON:ssa",
    // "Question Title"
    resultsTitle: "Kysymyksen otsikko",
    // "Question Name"
    resultsName: "Kysymyksen nimi",
    // "Answer Value"
    resultsValue: "Vastauksen arvo",
    // "Display Value"
    resultsDisplayValue: "Näytä arvo",
    // "Modified"
    modified: "Muokattu",
    // "Saving"
    saving: "Tallentaa",
    // "Saved"
    saved: "Tallennettu",
    // "Error! Editor content is not saved."
    saveError: "Virhe! Editorin sisältöä ei ole tallennettu.",
    // [Auto-translated] "Theme Settings"
    themePropertyGridTitle: "Teeman asetukset",
    // [Auto-translated] "Add Language"
    addLanguageTooltip: "Lisää kieli",
    // [Auto-translated] "Languages"
    translationLanguages: "Kielet",
    // [Auto-translated] "Are you certain you wish to delete all strings for this language?"
    translationDeleteLanguage: "Oletko varma, että haluat poistaa kaikki merkkijonot tältä kieleltä?",
    // "Select language to translate"
    translationAddLanguage: "Valitse käännettävä kieli",
    // "All Strings"
    translationShowAllStrings: "Näytä kaikki merkkijonot",
    // [Auto-translated] "Used Strings Only"
    translationShowUsedStringsOnly: "Vain käytetyt merkkijonot",
    // [Auto-translated] "Used Strings"
    translationUsedStrings: "Käytetyt merkkijonot",
    // [Auto-translated] "Strings to show"
    translationStringsFilter: "Näytettävät merkkijonot",
    // "All Pages"
    translationShowAllPages: "Näytä kaikki sivut",
    // "No strings to translate. Please change the filter."
    translationNoStrings: "Ei merkkijonoja käännettäväksi. Vaihda suodatin.",
    // "Export to CSV"
    translationExportToSCVButton: "Vie (CSV)",
    // "Import from CSV"
    translationImportFromSCVButton: "Tuo (CSV)",
    // [Auto-translated] "Auto-translate All"
    translateUsigAI: "Käännä kaikki automaattisesti",
    // [Auto-translated] "Translate from: "
    translateUsigAIFrom: "Käännös: ",
    // [Auto-translated] "Translate remaining strings"
    translateRemainingStrings: "Käännä jäljellä olevat jouset",
    // [Auto-translated] "Untranslated strings"
    translationDialogTitle: "Kääntämättömät merkkijonot",
    // "Merge {0} with default locale"
    translationMergeLocaleWithDefault: "Yhdistä {0} oletuskielellä",
    // [Auto-translated] "Translation..."
    translationPlaceHolder: "Käännös...",
    // [Auto-translated] "Source: "
    translationSource: "Lähde: ",
    // [Auto-translated] "Target: "
    translationTarget: "Kohde: ",
    // [Auto-translated] "Element"
    translationColumnElement: "Elementti",
    // [Auto-translated] "String"
    translationColumnString: "String",
    // [Auto-translated] "Source language"
    translationSourceLanguage: "Lähdekieli",
    // [Auto-translated] "Target language"
    translationTargetLanguage: "Kohdekieli",
    // [Auto-translated] "{0} of {1} strings translated"
    translationProgress: "{0} {1} kieliä käännetty",
    // [Auto-translated] "Are you certain you wish to delete all translated strings for the selected language?"
    translationClearProgress: "Oletko varma, että haluat poistaa kaikki käännetyt merkkijonot valitulta kieleleltä?",
    // [Auto-translated] "Form"
    translationSideBySideViewForm: "Muoto",
    // [Auto-translated] "Grid"
    translationSideBySideViewGrid: "Ruudukko",
    // [Auto-translated] "View"
    translationView: "Näytä",
    // [Auto-translated] "Translate Manually"
    translationTranslateManually: "Käännä manuaalisesti",
    // [Auto-translated] "Clear All"
    translationClearAll: "Tyhjennä kaikki",
    // [Auto-translated] "Clear all translations for {0}?"
    translationClearAllTitle: "Tyhjennetäänkö kaikki käännökset {0}?",
    // [Auto-translated] "You can restore these translations with Undo."
    translationClearAllMessage: "Voit palauttaa nämä käännökset Kumoa-toiminnolla.",
    // [Auto-translated] "Actions"
    translationActions: "Toiminta",
    // [Auto-translated] "Download as CSV"
    translationDownloadCSV: "Lataa CSV-muodossa",
    // [Auto-translated] "Translate strings"
    translateStrings: "Käännä merkkijonot",
    // [Auto-translated] "Survey Strings"
    translationSurveyStrings: "Survey Strings",
    // [Auto-translated] "No strings to translate"
    translationStateNothingToTranslate: "Ei ehtoja käännettäväksi",
    // [Auto-translated] "All strings are translated"
    translationStateAllTranslated: "Kaikki merkkijonot käännetään",
    // [Auto-translated] "{0} strings are not translated"
    translationStateUntranslated: "{0} kieliä ei käännetä",
    // [Auto-translated] "YouTube links are not supported."
    translationYouTubeNotSupported: "YouTube-linkkejä ei tueta.",
    // [Auto-translated] "Export"
    themeExportButton: "Vie",
    // [Auto-translated] "Import"
    themeImportButton: "Tuo",
    // [Auto-translated] "Export"
    surveyJsonExportButton: "Vie",
    // [Auto-translated] "Import"
    surveyJsonImportButton: "Tuo",
    // [Auto-translated] "Copy to clipboard"
    surveyJsonCopyButton: "Kopioi leikepöydälle",
    // [Auto-translated] "Format JSON"
    surveyJsonFormatButton: "JSON-muoto",
    // [Auto-translated] "Reset theme settings to default"
    themeResetButton: "Palauta teema-asetukset oletusasetuksiin",
    // [Auto-translated] "Do you really want to reset the theme? All your customizations will be lost."
    themeResetConfirmation: "Haluatko todella nollata teeman? Kaikki mukautuksesi menetetään.",
    // [Auto-translated] "Yes, reset the theme"
    themeResetConfirmationOk: "Kyllä, nollaa teema",
    // "Add Question"
    addNewQuestion: "Lisää kysymys",
    // [Auto-translated] "Select question type"
    selectQuestionType: "Valitse kysymystyyppi",
    // "Select page..."
    selectPage: "Valitse sivu...",
    // [Auto-translated] "Choices are copied from"
    carryForwardChoicesCopied: "Valinnat kopioidaan kohteesta",
    // [Auto-translated] "Choices are loaded from a web service."
    choicesLoadedFromWebText: "Valinnat ladataan verkkopalvelusta.",
    // [Auto-translated] "Go to settings"
    choicesLoadedFromWebLinkText: "Siirry asetuksiin",
    // [Auto-translated] "Preview of loaded choice options"
    choicesLoadedFromWebPreviewTitle: "Ladattujen valintavaihtoehtojen esikatselu",
    // [Auto-translated] "Edit expression"
    expressionBannerLinkText: "Muokkauslauseke",
    // [Auto-translated] "HTML content will be here."
    htmlPlaceHolder: "HTML-sisältö on täällä.",
    // [Auto-translated] "Drop a question from the toolbox here."
    panelPlaceHolder: "Pudota kysymys työkalupakista tähän.",
    // [Auto-translated] "The survey is empty. Drag an element from the toolbox or click the button below."
    surveyPlaceHolder: "Kysely on tyhjä. Vedä elementti työkalupakista tai napsauta alla olevaa painiketta.",
    // [Auto-translated] "The page is empty. Drag an element from the toolbox or click the button below."
    pagePlaceHolder: "Sivu on tyhjä. Vedä elementti työkalupakista tai napsauta alla olevaa painiketta.",
    // [Auto-translated] "Drag and drop an image here or click the button below and choose an image to upload"
    imagePlaceHolder: "Vedä ja pudota kuva tähän tai napsauta alla olevaa painiketta ja valitse ladattava kuva",
    // "Click the \"Add Question\" button below to start creating your form."
    surveyPlaceHolderMobile: "Napsauta alla olevaa Lisää kysymys -painiketta aloittaaksesi lomakkeen luomisen.",
    // [Auto-translated] "Your form is empty"
    surveyPlaceholderTitle: "Lomake on tyhjä",
    // [Auto-translated] "Your form is empty"
    surveyPlaceholderTitleMobile: "Lomake on tyhjä",
    // [Auto-translated] "Drag an element from the toolbox or click the button below."
    surveyPlaceholderDescription: "Vedä elementti työkalupakista tai napsauta alla olevaa painiketta.",
    // [Auto-translated] "Drag an element from the toolbox or click the button below."
    surveyPlaceholderDescriptionMobile: "Vedä elementti työkalupakista tai napsauta alla olevaa painiketta.",
    // [Auto-translated] "No preview"
    previewPlaceholderTitle: "Ei esikatselua",
    // [Auto-translated] "No preview"
    previewPlaceholderTitleMobile: "Ei esikatselua",
    // [Auto-translated] "The survey doesn't contain any visible elements."
    previewPlaceholderDescription: "Kysely ei sisällä näkyviä elementtejä.",
    // [Auto-translated] "The survey doesn't contain any visible elements."
    previewPlaceholderDescriptionMobile: "Kysely ei sisällä näkyviä elementtejä.",
    // [Auto-translated] "No strings to translate"
    translationsPlaceholderTitle: "Ei käännettäviä merkkijonoja",
    // [Auto-translated] "No strings to translate"
    translationsPlaceholderTitleMobile: "Ei käännettäviä merkkijonoja",
    // [Auto-translated] "Add elements to your form or change the strings filter in the toolbar."
    translationsPlaceholderDescription: "Lisää elementtejä lomakkeeseen tai muuta työkalurivin merkkijonosuodatinta.",
    // [Auto-translated] "Add elements to your form or change the strings filter in the toolbar."
    translationsPlaceholderDescriptionMobile: "Lisää elementtejä lomakkeeseen tai muuta työkalurivin merkkijonosuodatinta.",
    // "Click the \"Add Question\" button below to add a new element to the page."
    pagePlaceHolderMobile: "Napsauta alla olevaa Lisää kysymys -painiketta lisätäksesi sivulle uuden elementin.",
    // "Click the \"Add Question\" button below to add a new element to the panel."
    panelPlaceHolderMobile: "Napsauta alla olevaa Lisää kysymys -painiketta lisätäksesi uuden elementin paneeliin.",
    // [Auto-translated] "Click the button below and choose an image to upload"
    imagePlaceHolderMobile: "Klikkaa alla olevaa painiketta ja valitse ladattava kuva",
    // [Auto-translated] "Choose Image"
    imageChooseImage: "Valitse kuva",
    // [Auto-translated] "Add {0}"
    addNewTypeQuestion: "Lisää {0}", // {0} is localizable question type
    // [Auto-translated] "[LOGO]"
    chooseLogoPlaceholder: "[LOGO]",
    // [Auto-translated] "Upload logo"
    chooseLogoAriaLabel: "Latauslogo",
    // [Auto-translated] "Item "
    choices_Item: "Kohta ",
    // [Auto-translated] "Select a file"
    selectFile: "Valitse tiedosto",
    // [Auto-translated] "Remove the file"
    removeFile: "Poista tiedosto",
    lg: {
      // [Auto-translated] "Add New Rule"
      addNewItem: "Lisää uusi sääntö",
      // [Auto-translated] "Create a rule to customize the flow of the survey."
      empty_tab: "Luo sääntö kyselyn kulun mukauttamista varten.",
      // [Auto-translated] "No logical rules"
      logicPlaceholderTitle: "Ei loogisia sääntöjä",
      // [Auto-translated] "No logical rules"
      logicPlaceholderTitleMobile: "Ei loogisia sääntöjä",
      // [Auto-translated] "Create a rule to customize the flow of the survey."
      logicPlaceholderDescription: "Luo sääntö kyselyn kulun mukauttamista varten.",
      // [Auto-translated] "Create a rule to customize the flow of the survey."
      logicPlaceholderDescriptionMobile: "Luo sääntö kyselyn kulun mukauttamista varten.",
      // "Show/hide page"
      page_visibilityName: "Sivun näkyvyys",
      // [Auto-translated] "Enable/disable page"
      page_enableName: "Ota sivu käyttöön/poista se käytöstä",
      // [Auto-translated] "Make page required"
      page_requireName: "Tee sivusta pakollinen",
      // "Show/hide panel"
      panel_visibilityName: "Paneelin näkyvyys",
      // "Enable/disable panel"
      panel_enableName: "Paneeli käytössä/Ei käytössä",
      // [Auto-translated] "Make panel required"
      panel_requireName: "Tee paneelista pakollinen",
      // "Show/hide question"
      question_visibilityName: "Kysymyksen näkyvyys",
      // "Enable/disable question"
      question_enableName: "Kysymys käytössä/Ei käytössä",
      // "Make question required"
      question_requireName: "Kysymys valinnainen vaaditaan",
      // [Auto-translated] "Reset question value"
      question_resetValueName: "Palauta kysymyksen arvo",
      // [Auto-translated] "Set question value"
      question_setValueName: "Aseta kysymyksen arvo",
      // [Auto-translated] "Show/hide column"
      column_visibilityName: "Sarakkeen näyttäminen/piilottaminen",
      // [Auto-translated] "Enable/disable column"
      column_enableName: "Ota sarake käyttöön/poista se käytöstä",
      // [Auto-translated] "Make column required"
      column_requireName: "Tee sarakkeesta pakollinen",
      // [Auto-translated] "Reset column value"
      column_resetValueName: "Palauta sarakkeen arvo",
      // [Auto-translated] "Set column value"
      column_setValueName: "Sarakkeen arvon määrittäminen",
      // "Complete survey"
      trigger_completeName: "Valmis kysely",
      // "Set answer"
      trigger_setvalueName: "Aseta kysymyksen arvo",
      // "Copy answer"
      trigger_copyvalueName: "Kopioi kysymyksen arvo",
      // "Skip to question"
      trigger_skipName: "Ohita kysymys",
      // "Run expression"
      trigger_runExpressionName: "Suorita mukautettu lauseke",
      // "Set \"Thank You\" page markup"
      completedHtmlOnConditionName: "Mukautettu Kiitos -sivuteksti",
      // "Make the page visible when the logical expression evaluates to true. Otherwise, keep the page invisible."
      page_visibilityDescription: "Tee sivusta näkyvä, kun looginen lauseke palauttaa arvon tosi. Muuten pidä se näkymättömänä.",
      // "Make the page visible when the logical expression evaluates to true. Otherwise, keep the panel invisible."
      panel_visibilityDescription: "Tee paneelista näkyvä, kun looginen lauseke palauttaa arvon tosi. Muuten pidä se näkymättömänä.",
      // "Make the panel and all elements inside it enabled when the logical expression evaluates to true. Otherwise, keep them disabled."
      panel_enableDescription: "Ota paneeli ja kaikki sen sisällä olevat elementit käyttöön, kun looginen lauseke palauttaa arvon tosi. Muuten pidä ne poissa käytöstä.",
      // "Make the question visible when the logical expression evaluates to true. Otherwise, keep the question invisible."
      question_visibilityDescription: "Tee kysymyksestä näkyvä, kun looginen lauseke palauttaa arvon tosi. Muuten pidä se näkymättömänä.",
      // "Make the question enabled when the logical expression evaluates to true. Otherwise, keep the question disabled."
      question_enableDescription: "Ota kysymys käyttöön, kun looginen lauseke palauttaa arvon tosi. Muussa tapauksessa pidä se poissa käytöstä.",
      // "Question becomes required when the logical expression evaluates to true."
      question_requireDescription: "Kysymys tulee pakolliseksi, kun looginen lauseke palauttaa arvon tosi.",
      // "When the logical expression evaluates to true, the survey ends, and the respondent sees the \"Thank you\" page."
      trigger_completeDescription: "Kun looginen lauseke palauttaa arvon tosi, kysely valmistuu ja loppukäyttäjä näkee Kiitos -sivun.",
      // "When question values used in the logical expression are changed, and the expression evaluates to true, the specified value is assigned to the selected question."
      trigger_setvalueDescription: "Kun loogisessa lausekkeessa käytettyjä kysymysarvoja muutetaan ja looginen lauseke palauttaa arvon tosi, arvo asetetaan valitulle kysymykselle.",
      // "When question values used in the logical expression are changed, and the expression evaluates to true, the value of the selected question is copied to another question."
      trigger_copyvalueDescription: "Kun loogisessa lausekkeessa käytettyjä kysymysarvoja muutetaan ja looginen lauseke palauttaa arvon tosi, yhden valitun kysymyksen arvo kopioidaan toiseen valittuun kysymykseen.",
      // "When the logical expression evaluates to true, the survey focuses/jumps to the selected question."
      trigger_skipDescription: "Kun looginen lauseke palauttaa arvon tosi, kysely siirtyy valittuun kysymykseen / kohdista valittu kysymys.",
      // "When the logical expression evaluates to true, the survey evaluates another expression. Optionally, the result of the latter expression can be assigned as a value to the selected question"
      trigger_runExpressionDescription: "Kun looginen lauseke palauttaa arvon tosi, mukautettu lauseke suoritetaan. Voit valinnaisesti asettaa tämän lausekkeen tuloksen valittuun kysymykseen.",
      // "If the logical expression evaluates to true, the \"Thank You\" page displays the specified content."
      completedHtmlOnConditionDescription: "Jos looginen lauseke palauttaa arvon tosi, 'Kiitos-sivun' oletusteksti muutetaan annetuksi tekstiksi.",
      // [Auto-translated] "New rule"
      itemEmptyExpressionText: "Uusi sääntö",
      // "make page {0} visible"
      page_visibilityText: "Tee sivu {0} näkyväksi", // {0} page name
      // "make panel {0} visible"
      panel_visibilityText: "Tee paneelista {0} näkyvä", // {0} panel name
      // "make panel {0} enable"
      panel_enableText: "Ota paneeli {0} käyttöön", // {0} panel name
      // "make question {0} visible"
      question_visibilityText: "Tee kysymys {0} näkyväksi", // {0} question name
      // "make question {0} enable"
      question_enableText: "Ota kysymys {0} käyttöön", // {0} question name
      // "make question {0} required"
      question_requireText: "Tee kysymyksestä {0} pakollinen", // {0} question name
      // [Auto-translated] "reset value for question: {0}"
      question_resetValueText: "Nollaa kysymyksen arvo: {0}", // {0} question name.
      // [Auto-translated] "assign value: {1} to question: {0}"
      question_setValueText: "Määritä arvo: {1} kysymykseen: {0}", // {0} question name and {1} setValueExpression
      // [Auto-translated] "make column {0} of question {1} visible"
      column_visibilityText: "Tee kysymyksen {1} sarakkeesta {0} näkyvä", // {0} column name, {1} question name
      // [Auto-translated] "make column {0} of question {1} enable"
      column_enableText: "Ota kysymyksen sarake {0} {1} käyttöön", // {0} column name, {1} question name
      // [Auto-translated] "make column {0} of question {1} required"
      column_requireText: "Tee kysymyksen sarake {0} {1} pakollinen", // {0} column name, {1} question name
      // [Auto-translated] "reset cell value for column: {0}"
      column_resetValueText: "Palauta sarakkeen soluarvo: {0}", // {0} column name
      // [Auto-translated] "assign cell value: {1} to column: {0}"
      column_setValueText: "Määritä solun arvo: {1} sarakkeeseen: {0}", // {0} column name and {1} setValueExpression
      // [Auto-translated] "An expression whose result will be assigned to the target question."
      setValueExpressionPlaceholder: "Lauseke, jonka tulos määritetään kohdekysymykseen.",
      // [Auto-translated] "Enter a value..."
      calculatedValuePlaceholder: "Syötä arvo...",
      // "survey becomes completed"
      trigger_completeText: "Kyselystä tulee täytetty",
      // "set into question: {0} value {1}"
      trigger_setvalueText: "Laita arvo {1} kysymykseen {0}", // {0} question name, {1} setValue
      // [Auto-translated] "clear question value: {0}"
      trigger_setvalueEmptyText: "Selkeän kysymyksen arvo: {0}", // {0} question name
      // "copy into question: {0} value from question {1}"
      trigger_copyvalueText: "Kopioi kysymykseen: {0} arvo kysymyksestä {1}", // {0} and {1} question names
      // "survey skip to the question {0}"
      trigger_skipText: "Siirry kyselyn kysymykseen {0}", // {0} question name
      // "run expression: '{0}'"
      trigger_runExpressionText1: "Suorita lauseke: '{0}'", // {0} the expression
      // " and set its result into question: {0}"
      trigger_runExpressionText2: " ja aseta sen tulos kysymykseen: {0}", // {0} question name
      // "show custom text for the \"Thank You\" page."
      completedHtmlOnConditionText: "Näytä mukautettu teksti Kiitos -sivulle.",
      // [Auto-translated] "All Questions"
      showAllQuestions: "Kaikki kysymykset",
      // [Auto-translated] "All Action Types"
      showAllActionTypes: "Kaikki toimintotyypit",
      // "Condition(s)"
      conditions: "Ehdot",
      // "Action(s)"
      actions: "Toiminnot",
      // "Define action(s)"
      actionsEditorTitle: "Määritä toiminnot",
      // "Delete Action"
      deleteAction: "Poista toiminto",
      // "Add Action"
      addNewAction: "Lisää uusi toiminto",
      // "Select action..."
      selectedActionCaption: "Valitse lisättävä toiminto ...",
      // "The logic expression is empty or invalid. Please correct it."
      expressionInvalid: "Looginen lauseke on tyhjä tai virheellinen. Korjaa se.",
      // "Please fix issues in your action(s)."
      actionInvalid: "Korjaa ongelmat toiminnoissa.",
      // [Auto-translated] "Logical rules are incomplete"
      uncompletedRule_title: "Loogiset säännöt ovat epätäydellisiä",
      // [Auto-translated] "You have not completed some of the logical rules. If you leave the tab now, the changes will be lost. Do you still want to leave the tab without completing the changes?"
      uncompletedRule_text: "Et ole suorittanut joitakin loogisia sääntöjä. Jos poistut välilehdestä nyt, muutokset menetetään. Haluatko silti poistua välilehdeltä suorittamatta muutoksia?",
      // [Auto-translated] "Yes"
      uncompletedRule_apply: "Kyllä",
      // [Auto-translated] "No, I want to complete the rules"
      uncompletedRule_cancel: "Ei, haluan täyttää säännöt"
    }
  },
  // Host application variables
  vp: {
    // [Auto-translated] "Variable preset"
    selectorTitle: "Muuttujan esiasetus",
    // [Auto-translated] "None"
    noPreset: "Ei mitään",
    // [Auto-translated] "View variable values"
    view: "Katso muuttujan arvot",
    // [Auto-translated] "Variable values"
    viewTitle: "Muuttujaarvot",
    // [Auto-translated] "Manage presets"
    edit: "Hallinnoi esiasetuksia",
    // [Auto-translated] "Variable Presets"
    editorTitle: "Muuttuvat esiasetukset",
    // [Auto-translated] "Preset"
    presetName: "Esiasetus",
    // [Auto-translated] "Description"
    presetDescription: "Kuvaus",
    // [Auto-translated] "Add preset"
    addPreset: "Lisää esiasetus",
    // [Auto-translated] "New preset"
    newPresetName: "Uusi esiasetettu",
    // [Auto-translated] "Delete preset"
    deletePreset: "Poista esiasetus",
    // [Auto-translated] "Back"
    back: "Takaisin",
    // [Auto-translated] "A preset with this name already exists"
    presetNameIsNotUnique: "Esiasetus tällä nimellä on jo olemassa",
    // [Auto-translated] "Enter a preset name"
    presetNameIsEmpty: "Syötä esiasetettu nimi",
    // [Auto-translated] "Preset"
    listNameColumn: "Esiasetus",
    // [Auto-translated] "Description"
    listDescriptionColumn: "Kuvaus"
  },
  // AI assistant for expressions and conditions
  aiex: {
    // [Auto-translated] "Expression Assistant"
    title: "Expression Assistant",
    // [Auto-translated] "Write with AI"
    actionTitle: "Kirjoita tekoälyllä",
    // [Auto-translated] "Describe what the expression should do"
    promptTitle: "Kuvaile, mitä lausekkeen tulisi tehdä",
    // [Auto-translated] "For example: show this question when the respondent is 18 or older"
    promptPlaceholder: "Esimerkiksi: näytä tämä kysymys, kun vastaaja on vähintään 18-vuotias",
    // [Auto-translated] "Describe the condition in words"
    promptLineTitle: "Kuvaile tilaa sanoin",
    // [Auto-translated] "Generate"
    generate: "Luo",
    // [Auto-translated] "Refine"
    refine: "Jalostus",
    // [Auto-translated] "Explain"
    explain: "Selitä",
    // [Auto-translated] "Stop"
    stop: "Seis",
    // [Auto-translated] "Accept"
    accept: "Hyväksy",
    // [Auto-translated] "Reject"
    reject: "Hylkää",
    // [Auto-translated] "Apply fix: {0}"
    applyFix: "Apply fix: {0}",
    // [Auto-translated] "Current expression"
    currentExpression: "Nykyinen lauseke",
    // [Auto-translated] "Suggested expression"
    newExpression: "Ehdotettu ilmaus",
    // [Auto-translated] "Reads as"
    readsAs: "Lukee seuraavasti",
    // [Auto-translated] "The assistant's explanation"
    explanation: "Avustajan selitys",
    // [Auto-translated] "Check results"
    findings: "Tarkista tulokset",
    // [Auto-translated] "Error"
    severityError: "Virhe",
    // [Auto-translated] "Warning"
    severityWarning: "Varoitus",
    // [Auto-translated] "Info"
    severityInfo: "Tietoa",
    // [Auto-translated] "in \"{0}\""
    inAction: "\"{0}\"",
    // [Auto-translated] "Describe the expression and select Generate."
    statusReady: "Kuvaile ilmentymä ja valitse Generoi.",
    // [Auto-translated] "Waiting for the assistant..."
    statusLoading: "Odotan avustajaa...",
    // [Auto-translated] "The request was cancelled."
    statusCancelled: "Pyyntö peruttiin.",
    // [Auto-translated] "The assistant reported: {0}"
    statusError: "Avustaja raportoi: {0}",
    // [Auto-translated] "The assistant did not suggest an expression."
    statusEmpty: "Avustaja ei ehdottanut ilmettä.",
    // [Auto-translated] "Review the suggested expression."
    statusReview: "Käy läpi ehdotettu ilmaus.",
    // [Auto-translated] "The assistant explained the current expression."
    statusExplained: "Avustaja selitti nykyisen ilmeen.",
    // [Auto-translated] "The suggested expression has errors and cannot be accepted."
    blockedByErrors: "Ehdotettu lauseke sisältää virheitä eikä sitä voi hyväksyä.",
    // [Auto-translated] "The suggested expression could not be checked for every place it is written to, so it cannot be accepted."
    notChecked: "Ehdotettua lauseketta ei voitu tarkistaa jokaisessa paikassa, johon se on kirjoitettu, joten sitä ei voi hyväksyä.",
    // [Auto-translated] "Add an action to the rule before asking the assistant."
    noActions: "Lisää sääntöön toiminto ennen kuin kysyt avustajalta.",
    // [Auto-translated] "The first suggestion had errors and was corrected automatically."
    fixedAutomatically: "Ensimmäisessä ehdotuksessa oli virheitä ja se korjattiin automaattisesti."
  },
  // Property Editors
  pe: {
    panel: {
      // [Auto-translated] "Panel name"
      name: "Paneelin nimi",
      // [Auto-translated] "Panel title"
      title: "Paneelin otsikko",
      // [Auto-translated] "Panel description"
      description: "Paneelin kuvaus",
      // [Auto-translated] "Make the panel visible if"
      visibleIf: "Tee paneeli näkyväksi, jos",
      // [Auto-translated] "Make the panel required if"
      requiredIf: "Tee paneeli pakolliseksi, jos",
      // [Auto-translated] "Question order within the panel"
      questionOrder: "Kysymysjärjestys paneelissa",
      // [Auto-translated] "Move the panel to page"
      page: "Siirrä paneeli sivulle",
      // [Auto-translated] "Display the panel on a new line"
      startWithNewLine: "Näytä paneeli uudella rivillä",
      // [Auto-translated] "Panel collapse state"
      state: "Paneelin kutistustila",
      // [Auto-translated] "Inline panel width"
      width: "Sidotun paneelin leveys",
      // [Auto-translated] "Minimum panel width"
      minWidth: "Paneelin vähimmäisleveys",
      // [Auto-translated] "Maximum panel width"
      maxWidth: "Paneelin enimmäisleveys",
      // [Auto-translated] "Number this panel"
      showNumber: "Numeroi tämä paneeli"
    },
    panellayoutcolumn: {
      // [Auto-translated] "Effective width, %"
      effectiveWidth: "Tehollinen leveys, %",
      // [Auto-translated] "Question title width, px"
      questionTitleWidth: "Kysymyksen otsikon leveys, px"
    },
    paneldynamic: {
      // [Auto-translated] "Panel name"
      name: "Paneelin nimi",
      // [Auto-translated] "Panel title"
      title: "Paneelin otsikko",
      // [Auto-translated] "Panel description"
      description: "Paneelin kuvaus",
      // [Auto-translated] "Entry display mode"
      displayMode: "Sisääntulon näyttötila",
      // [Auto-translated] "Make the panel visible if"
      visibleIf: "Tee paneeli näkyväksi, jos",
      // [Auto-translated] "Make the panel required if"
      requiredIf: "Tee paneeli pakolliseksi, jos",
      // [Auto-translated] "Move the panel to page"
      page: "Paneelin siirtäminen sivulle",
      // [Auto-translated] "Display the panel on a new line"
      startWithNewLine: "Näytä paneeli uudella rivillä",
      // [Auto-translated] "Panel collapse state"
      state: "Paneelin tiivistystila",
      // [Auto-translated] "Inline panel width"
      width: "Tekstiin sidotun paneelin leveys",
      // [Auto-translated] "Minimum panel width"
      minWidth: "Paneelin vähimmäisleveys",
      // [Auto-translated] "Maximum panel width"
      maxWidth: "Paneelin enimmäisleveys",
      // [Auto-translated] "Confirm entry removal"
      confirmDelete: "Vahvista merkinnän poisto",
      // [Auto-translated] "Entry description pattern"
      templateDescription: "Merkinnän kuvausmalli",
      // [Auto-translated] "Entry title pattern"
      templateTitle: "Merkinnän otsikon malli",
      // [Auto-translated] "Entry title placeholder"
      templateTitlePlaceholder: "Entry title -paikkamerkki",
      // [Auto-translated] "Empty panel text"
      noEntriesText: "Tyhjä paneeliteksti",
      // [Auto-translated] "Tab title pattern"
      templateTabTitle: "Välilehden otsikkomalli",
      // [Auto-translated] "Tab title placeholder"
      tabTitlePlaceholder: "Välilehden otsikon paikkamerkki",
      // [Auto-translated] "Make an individual entry visible if"
      templateVisibleIf: "Tee yksittäinen merkintä näkyväksi, jos",
      // [Auto-translated] "Number the panel"
      showNumber: "Paneelin numerointi",
      // [Auto-translated] "Panel title alignment"
      titleLocation: "Paneelin otsikon tasaus",
      // [Auto-translated] "Panel description alignment"
      descriptionLocation: "Paneelin kuvauksen tasaus",
      // [Auto-translated] "Question title alignment"
      templateQuestionTitleLocation: "Kysymyksen otsikon tasaus",
      // [Auto-translated] "Question title width"
      templateQuestionTitleWidth: "Kysymyksen otsikon leveys",
      // [Auto-translated] "Error message alignment"
      templateErrorLocation: "Virhesanoman tasaus",
      // [Auto-translated] "New entry location"
      newPanelPosition: "Uusi sisääntulopaikka",
      // [Auto-translated] "Entries per page"
      pageSize: "Merkinnät per sivu",
      // [Auto-translated] "Allow users to sort entries"
      allowSort: "Salli käyttäjien lajitella merkintöjä",
      // [Auto-translated] "Prevent duplicate responses in the following question"
      keyName: "Estä päällekkäiset vastaukset seuraavassa kysymyksessä"
    },
    question: {
      // [Auto-translated] "Question name"
      name: "Kysymyksen nimi",
      // [Auto-translated] "Question title"
      title: "Kysymyksen otsikko",
      // [Auto-translated] "Question description"
      description: "Kysymyksen kuvaus",
      // [Auto-translated] "Show the title and description"
      showTitle: "Näytä otsikko ja kuvaus",
      // [Auto-translated] "Make the question visible if"
      visibleIf: "Tee kysymys näkyväksi, jos",
      // [Auto-translated] "Make the question required if"
      requiredIf: "Tee kysymys pakolliseksi, jos",
      // [Auto-translated] "Move the question to page"
      page: "Siirrä kysymys sivulle",
      // [Auto-translated] "Question box collapse state"
      state: "Kysymysruudun tiivistystila",
      // [Auto-translated] "Number this question"
      showNumber: "Numeroi tämä kysymys",
      // [Auto-translated] "Question title alignment"
      titleLocation: "Kysymyksen otsikon tasaus",
      // [Auto-translated] "Question description alignment"
      descriptionLocation: "Kysymyksen kuvauksen tasaus",
      // [Auto-translated] "Error message alignment"
      errorLocation: "Virhesanoman tasaus",
      // [Auto-translated] "Increase the inner indent"
      indent: "Suurenna sisemmän sisennyksen",
      // [Auto-translated] "Inline question width"
      width: "Tekstiin sitoutuvan kysymyksen leveys",
      // [Auto-translated] "Minimum question width"
      minWidth: "Kysymyksen vähimmäisleveys",
      // [Auto-translated] "Maximum question width"
      maxWidth: "Kysymyksen enimmäisleveys",
      // [Auto-translated] "Update input field value"
      textUpdateMode: "Päivitä syöttökentän arvo"
    },
    signaturepad: {
      // [Auto-translated] "Signature area width"
      signatureWidth: "Allekirjoitusalueen leveys",
      // [Auto-translated] "Signature area height"
      signatureHeight: "Allekirjoitusalueen korkeus",
      // [Auto-translated] "Auto-scale the signature area"
      signatureAutoScaleEnabled: "Allekirjoitusalueen automaattinen skaalaus",
      // [Auto-translated] "Show a placeholder within signature area"
      showPlaceholder: "Paikkamerkin näyttäminen allekirjoitusalueella",
      // [Auto-translated] "Placeholder text"
      placeholder: "Paikkamerkkiteksti",
      // [Auto-translated] "Placeholder text in read-only or preview mode"
      placeholderReadOnly: "Paikkamerkkiteksti vain luku -tilassa tai esikatselutilassa",
      // [Auto-translated] "Show the Clear button within signature area"
      allowClear: "Tyhjennä-painikkeen näyttäminen allekirjoitusalueella",
      // [Auto-translated] "Minimum stroke width"
      penMinWidth: "Viivan vähimmäisleveys",
      // [Auto-translated] "Maximum stroke width"
      penMaxWidth: "Viivan enimmäisleveys",
      // [Auto-translated] "Stroke color"
      penColor: "Kynän väri"
    },
    comment: {
      // [Auto-translated] "Input field height (in lines)"
      rows: "Syöttökentän korkeus (viivoina)"
    },
    // "Question numbering"
    showQuestionNumbers: "Näytä kysymysnumerot",
    // "Question indexing type"
    questionStartIndex: "Kysymyksen aloitus indeksi (1, 2 or 'A', 'a')",
    expression: {
      // [Auto-translated] "Expression name"
      name: "Lausekkeen nimi",
      // [Auto-translated] "Expression title"
      title: "Lausekkeen otsikko",
      // [Auto-translated] "Expression description"
      description: "Lausekkeen kuvaus",
      // [Auto-translated] "Expression"
      expression: "Lauseke"
    },
    trigger: {
      // [Auto-translated] "Expression"
      expression: "Lauseke"
    },
    calculatedvalue: {
      // [Auto-translated] "Expression"
      expression: "Lauseke"
    },
    filter: {
      // [Auto-translated] "Question to filter"
      targetQuestion: "Suodatettava kysymys",
      // [Auto-translated] "Filter fields"
      fields: "Suodata kenttiä",
      // [Auto-translated] "Show quick filters"
      showQuickFilters: "Näytä pikasuodattimet",
      // [Auto-translated] "Show search bar"
      showSearchBar: "Näytä hakupalkki",
      // [Auto-translated] "Fields to search"
      searchFields: "Haettavat kentät",
      // [Auto-translated] "Search placeholder text"
      searchPlaceholder: "Hae paikkamerkkitekstiä",
      // [Auto-translated] "Show the All Filters button"
      showAllFiltersButton: "Näytä Kaikki suodattimet -painike",
      // [Auto-translated] "Filter presets"
      presets: "Suodatinesiasetukset",
      // [Auto-translated] "Default preset"
      defaultPreset: "Oletusesiasetus",
      // [Auto-translated] "Show presets"
      showPresets: "Näytä esiasetukset",
      // [Auto-translated] "Allow users to edit presets"
      allowEditPresets: "Salli käyttäjien muokata esiasetuksia",
      // [Auto-translated] "Allow users to add presets"
      allowAddPresets: "Salli käyttäjien lisätä esiasetuksia",
      // [Auto-translated] "Allow users to delete presets"
      allowDeletePresets: "Salli käyttäjien poistaa esiasetuksia"
    },
    filterpreset: {
      // [Auto-translated] "Preset name"
      name: "Esiasetuksen nimi",
      // [Auto-translated] "Preset title"
      title: "Esiasetettu otsikko",
      // [Auto-translated] "Filter expression"
      expression: "Suodatinlauseke",
      // [Auto-translated] "Allow users to edit this preset"
      allowEdit: "Salli käyttäjien muokata tätä esiasetusta",
      // [Auto-translated] "Allow users to delete this preset"
      allowDelete: "Salli käyttäjien poistaa tämä esiasetus"
    },
    filterfield: {
      // [Auto-translated] "Field name"
      name: "Kentän nimi",
      // [Auto-translated] "Field title"
      title: "Kenttämestaruus",
      // [Auto-translated] "Available operators"
      operators: "Saatavilla olevat operaattorit",
      // [Auto-translated] "Show in quick filters"
      showInQuickFilters: "Näytä pikasuodattimissa"
    },
    sortcriterion: {
      // [Auto-translated] "Sort by"
      field: "Lajittele mukaan",
      // [Auto-translated] "Order"
      direction: "Järjestys"
    },
    urlconditionitem: {
      // [Auto-translated] "Expression"
      expression: "Ilmentyminen"
    },
    htmlconditionitem: {
      // [Auto-translated] "Expression"
      expression: "Ilmentyminen"
    },
    // survey templates
    survey: {
      // [Auto-translated] "Survey title"
      title: "Kyselyn otsikko",
      // [Auto-translated] "Survey description"
      description: "Kyselyn kuvaus",
      // [Auto-translated] "Make the survey read-only"
      readOnly: "Kyselyn tekeminen vain luku -muotoiseksi",
      // [Auto-translated] "Regional formats"
      regionalFormat: "Alueelliset formaatit"
    },
    page: {
      // [Auto-translated] "Page name"
      name: "Sivun nimi",
      // [Auto-translated] "Page title"
      title: "Sivun otsikko",
      // [Auto-translated] "Page description"
      description: "Sivun kuvaus",
      // [Auto-translated] "Make the page visible if"
      visibleIf: "Tee sivusta näkyvä, jos",
      // [Auto-translated] "Make the page required if"
      requiredIf: "Tee sivusta pakollinen, jos",
      // [Auto-translated] "Time limit to complete the page"
      timeLimit: "Sivun valmistumisen aikaraja",
      // [Auto-translated] "Question order on the page"
      questionOrder: "Kysymysjärjestys sivulla"
    },
    matrixdropdowncolumn: {
      // [Auto-translated] "Column name"
      name: "Sarakkeen nimi",
      // [Auto-translated] "Column title"
      title: "Sarakkeen otsikko",
      // [Auto-translated] "Prevent duplicate responses"
      isUnique: "Päällekkäisten vastausten estäminen",
      // [Auto-translated] "Column width"
      width: "Sarakeleveys",
      // [Auto-translated] "Minimum column width"
      minWidth: "Sarakkeen vähimmäisleveys",
      // [Auto-translated] "Input field height (in lines)"
      rows: "Syöttökentän korkeus (viivoina)",
      // [Auto-translated] "Make the column visible if"
      visibleIf: "Tee sarakkeesta näkyvä, jos",
      // [Auto-translated] "Make the column required if"
      requiredIf: "Tee sarakkeesta pakollinen, jos",
      // [Auto-translated] "Each option in a separate column"
      showInMultipleColumns: "Jokainen vaihtoehto erillisessä sarakkeessa",
      // [Auto-translated] "Allow sorting by this column"
      allowSort: "Salli lajittelu tämän sarakkeen mukaan"
    },
    matrixcolumn: {
      // [Auto-translated] "Clear others in the same row"
      isExclusive: "Poista muut samalla rivillä olevat"
    },
    multipletextitem: {
      // [Auto-translated] "Name"
      name: "Nimi",
      // [Auto-translated] "Title"
      title: "Otsikko"
    },
    masksettings: {
      // [Auto-translated] "Save masked value in survey results"
      saveMaskedValue: "Peitetyn arvon tallentaminen kyselyn tuloksiin"
    },
    regionalformat: {
      // [Auto-translated] "Region"
      locale: "Alue",
      // [Auto-translated] "Date pattern"
      datePattern: "Ajoitusmalli",
      // [Auto-translated] "Time pattern"
      timePattern: "Aikakuvio",
      // [Auto-translated] "Decimal separator"
      decimalSeparator: "Desimaalierotin",
      // [Auto-translated] "Thousands separator"
      thousandsSeparator: "Tuhansien erottelija",
      // [Auto-translated] "Currency symbol"
      currencySymbol: "Valuuttasymboli",
      // [Auto-translated] "Currency pattern"
      currencyPattern: "Valuuttamalli"
    },
    patternmask: {
      // [Auto-translated] "Value pattern"
      pattern: "Arvon kuvio"
    },
    datetimemask: {
      // [Auto-translated] "Minimum value"
      min: "Pienin arvo",
      // [Auto-translated] "Maximum value"
      max: "Suurin arvo"
    },
    numericmask: {
      // [Auto-translated] "Allow negative values"
      allowNegativeValues: "Salli negatiiviset arvot",
      // [Auto-translated] "Thousands separator"
      thousandsSeparator: "Tuhansien erotin",
      // [Auto-translated] "Decimal separator"
      decimalSeparator: "Desimaalierotin",
      // [Auto-translated] "Value precision"
      precision: "Arvon tarkkuus",
      // [Auto-translated] "Show trailing zeros"
      showTrailingZeros: "Näytä jäljessä olevat nollat",
      // [Auto-translated] "Minimum value"
      min: "Pienin arvo",
      // [Auto-translated] "Maximum value"
      max: "Suurin arvo"
    },
    currencymask: {
      // [Auto-translated] "Currency symbol"
      currencySymbol: "Valuuttasymboli",
      // [Auto-translated] "Currency pattern"
      currencyPattern: "Valuuttamalli"
    },
    // [Auto-translated] "Clear others when selected"
    isExclusive: "Poista muut, kun se on valittuna",
    // [Auto-translated] "Display both text and value"
    showValue: "Näytä sekä teksti että arvo",
    // [Auto-translated] "Require user to enter a comment"
    isCommentRequired: "Vaadi käyttäjää kirjoittamaan kommentti",
    // "Display area height"
    imageHeight: "Kuvan korkeus",
    // "Display area width"
    imageWidth: "Kuvan leveys",
    // "Join identifier"
    valueName: "Arvon nimi",
    // [Auto-translated] "Default display value for dynamic texts"
    defaultDisplayValue: "Dynaamisten tekstien oletusnäyttöarvo",
    // [Auto-translated] "Label alignment"
    rateDescriptionLocation: "Otsikon tasaus",
    // [Auto-translated] "Cell error message alignment"
    cellErrorLocation: "Solun virhesanoman tasaus",
    // [Auto-translated] "Enabled"
    enabled: "Käytössä",
    // "Disabled"
    disabled: "Pois käytöstä",
    // [Auto-translated] "Inherit"
    inherit: "Peri",
    // [Auto-translated] "Clear"
    clear: "Tyhjennä",
    // [Auto-translated] "Set"
    set: "Aseta",
    // [Auto-translated] "Change"
    change: "Muuttaa",
    // [Auto-translated] "Close"
    close: "Sulje",
    // "Delete"
    delete: "Poista",
    // "Add New"
    addNew: "Lisää uusi",
    // "Click to add an item..."
    addItem: "Klikkaa lisätäksesi uusi kohde...",
    // [Auto-translated] "Click to remove the item..."
    removeItem: "Poista kohde napsauttamalla...",
    // [Auto-translated] "Add {0}"
    addItemAriaLabel: "Lisää {0}",
    // [Auto-translated] "Remove {0}"
    removeItemAriaLabel: "Poista {0}",
    // [Auto-translated] "Drag the item"
    dragItem: "Kohteen vetäminen",
    // [Auto-translated] "Expand nested choices"
    expandNestedChoices: "Laajenna sisäkkäisiä valintoja",
    // [Auto-translated] "Collapse nested choices"
    collapseNestedChoices: "Collapse sisäkkäiset valinnat",
    // [Auto-translated] "Expand nested choices of {0}"
    expandNestedChoicesAriaLabel: "Laajenna sisäkkäisiä vaihtoehtoja {0}",
    // [Auto-translated] "Collapse nested choices of {0}"
    collapseNestedChoicesAriaLabel: "Romahda sisäkkäiset {0}",
    // [Auto-translated] "Show description"
    showDescription: "Ohjelman kuvaus",
    // [Auto-translated] "Hide description"
    hideDescription: "Piilotuskuvaus",
    // "Edit"
    edit: "Muokkaa",
    // [Auto-translated] "Done"
    doneEditing: "Valmis",
    // [Auto-translated] "Value is empty"
    emptyValue: "Arvo on tyhjä",
    // "Manual Entry"
    fastEntry: "Nopea pääsy",
    // "Value '{0}' is not unique"
    fastEntryNonUniqueError: "Arvo \"{0}\" ei ole ainutkertainen",
    // [Auto-translated] "Please limit the number of items from {0} to {1}"
    fastEntryChoicesCountError: "Rajoita tuotteiden määrä {0} {1}",
    // [Auto-translated] "Please enter at least {0} items"
    fastEntryChoicesMinCountError: "Anna vähintään {0} kohdetta",
    // [Auto-translated] "Enter the list of choice options and their IDs in the following format:\n\nid|option\n\nA choice option ID is not visible to respondents and can be used in conditional rules."
    fastEntryPlaceholder: "Kirjoita valintavaihtoehtojen luettelo ja niiden tunnukset seuraavassa muodossa:\n\nid|vaihtoehto\n\nValintavaihtoehdon tunnus ei näy vastaajille, ja sitä voidaan käyttää ehdollisissa säännöissä.",
    // "Please select the action"
    conditionActionEmpty: "Valitse toiminto",
    // "Select a question..."
    conditionSelectQuestion: "Valitse kysymys...",
    // "Select a page..."
    conditionSelectPage: "Valitse sivu...",
    // "Select a panel..."
    conditionSelectPanel: "Valitse paneeli...",
    // "Press ctrl+space to get expression completion hint"
    aceEditorHelp: "Paina ctrl + välilyönti saadaksesi lausekkeen täydennysvihje",
    // [Auto-translated] "Preview answers before submitting"
    showPreviewBeforeComplete: "Esikatsele vastauksia ennen lähettämistä",
    // [Auto-translated] "Enabled by a condition"
    overridingPropertyPrefix: "Ehto ottaa käyttöön",
    // [Auto-translated] "Reset"
    resetToDefaultCaption: "Nollata",
    // "Please enter a value"
    propertyIsEmpty: "Anna arvo",
    // "Please enter a unique value"
    propertyIsNoUnique: "Anna yksilöllinen arvo",
    // "Please enter a unique name"
    propertyNameIsNotUnique: "Anna yksilöllinen nimi",
    // "Do not use reserved words: \"item\", \"choice\", \"panel\", \"row\"."
    propertyNameIsIncorrect: "Älä käytä varattuja sanoja: \"kohde\", \"valinta\", \"paneeli\", \"rivi\".",
    // "You don't have any items yet"
    listIsEmpty: "Lisää uusi kohde",
    // [Auto-translated] "No choices"
    "listIsEmpty@choices": "Ei vaihtoehtoja",
    // [Auto-translated] "No custom rating values"
    "listIsEmpty@rateValues": "Ei mukautettuja luokitusarvoja",
    // [Auto-translated] "No custom labels"
    "listIsEmpty@customLabels": "Ei räätälöityjä etikettejä",
    // [Auto-translated] "No areas"
    "listIsEmpty@areas": "Ei alueita",
    // [Auto-translated] "No columns"
    "listIsEmpty@columns": "Ei kolumneja",
    // [Auto-translated] "No layout columns"
    "listIsEmpty@gridLayoutColumns": "Ei layout-sarakkeita",
    // [Auto-translated] "No rows"
    "listIsEmpty@rows": "Ei rivejä",
    // [Auto-translated] "No validation rules"
    "listIsEmpty@validators": "Ei validointisääntöjä",
    // [Auto-translated] "No custom variables"
    "listIsEmpty@calculatedValues": "Ei mukautettuja muuttujia",
    // [Auto-translated] "No triggers"
    "listIsEmpty@triggers": "Ei laukaisevia tekijöitä",
    // [Auto-translated] "No conditional markup"
    "listIsEmpty@completedHtmlOnCondition": "Ei ehdollista merkintää",
    // [Auto-translated] "No links"
    "listIsEmpty@navigateToUrlOnCondition": "Ei linkkejä",
    // [Auto-translated] "No pages"
    "listIsEmpty@pages": "Ei sivuja",
    // [Auto-translated] "No sort levels"
    "listIsEmpty@sortCriteria": "Ei lajittelutasoja",
    // [Auto-translated] "No presets"
    "listIsEmpty@filterPresets": "Ei esiasetuksia",
    // [Auto-translated] "No fields"
    "listIsEmpty@filterFields": "Ei kenttiä",
    // [Auto-translated] "Add choice"
    "addNew@choices": "Lisää valinta",
    // [Auto-translated] "Add rating value"
    "addNew@rateValues": "Lisää arvostusarvoa",
    // [Auto-translated] "Add label"
    "addNew@customLabels": "Lisää etiketti",
    // [Auto-translated] "Add area"
    "addNew@areas": "Lisää alue",
    // [Auto-translated] "Add column"
    "addNew@columns": "Lisää sarake",
    // [Auto-translated] "Add row"
    "addNew@rows": "Lisää rivi",
    // [Auto-translated] "Add rule"
    "addNew@validators": "Lisää sääntö",
    // [Auto-translated] "Add variable"
    "addNew@calculatedValues": "Lisää muuttuja",
    // [Auto-translated] "Add trigger"
    "addNew@triggers": "Lisää liipaisin",
    // [Auto-translated] "Add markup"
    "addNew@completedHtmlOnCondition": "Lisää merkintä",
    // [Auto-translated] "Add link"
    "addNew@navigateToUrlOnCondition": "Lisää linkki",
    // [Auto-translated] "Add page"
    "addNew@pages": "Lisää sivu",
    // [Auto-translated] "Add sort level"
    "addNew@sortCriteria": "Lisää lajittelutaso",
    // [Auto-translated] "Add preset"
    "addNew@filterPresets": "Lisää esiasetus",
    // [Auto-translated] "Add field"
    "addNew@filterFields": "Lisää kenttä",
    // "Value"
    value: "Arvo",
    // "Text"
    text: "Teksti",
    // "Image or video file URL"
    imageLink: "Kuvalinkki",
    // [Auto-translated] "URL"
    url: "URL",
    // "Path to data"
    path: "Polku",
    choicesbyurl: {
      // [Auto-translated] "Web service URL"
      url: "Verkkopalvelun URL-osoite",
      // [Auto-translated] "Get value to store from the following property"
      valueName: "Hanki tallennettavaa arvoa seuraavasta ominaisuudesta"
    },
    // "Get value to display from the following property"
    titleName: "Otsikon nimi",
    // [Auto-translated] "Get file URLs from the following property"
    imageLinkName: "Hae tiedostojen URL-osoitteet seuraavasta omaisuudesta",
    // [Auto-translated] "Accept empty response"
    allowEmptyResponse: "Hyväksy tyhjä vastaus",
    // "Survey Title"
    surveyTitlePlaceholder: "Syötä kyselyn otsikko tähän",
    // "Page {num}"
    pageTitlePlaceholder: "Syötä sivun otsikko tähän",
    // [Auto-translated] "Panel Title"
    panelTitlePlaceholder: "Paneelin nimi",
    // [Auto-translated] "Start Page"
    startPageTitlePlaceholder: "Aloitussivu",
    // "Description"
    descriptionPlaceholder: "Lisää kuvaus",
    // "Description"
    surveyDescriptionPlaceholder: "Lisää kyselyn kuvaus",
    // "Description"
    pageDescriptionPlaceholder: "Lisää sivun kuvaus",
    // [Auto-translated] "Wrap choices"
    textWrapEnabled: "Kääri valinnat",
    // "Enable the \"Other\" option"
    showOtherItem: "On muu",
    // "Rename the \"Other\" option"
    otherText: "Muu teksti",
    // "Enable the \"None\" option"
    showNoneItem: "Ei mitään",
    // [Auto-translated] "Enable the \"Refuse to Answer\" option"
    showRefuseItem: "Ota käyttöön \"Kieltäydy vastaamasta\" -vaihtoehto",
    // [Auto-translated] "Enable the \"Don't Know\" option"
    showDontKnowItem: "Ota käyttöön \"En tiedä\" -vaihtoehto",
    // "Rename the \"None\" option"
    noneText: "Ei mitään tekstiä",
    // "Enable the \"Select All\" option"
    showSelectAllItem: "On valinnut kaikki",
    // "Rename the \"Select All\" option"
    selectAllText: "Valitse kaikki tekstit",
    // "Minimum value for auto-generated items"
    choicesMin: "Automaattisesti luotujen valintojen vähimmäisarvo",
    // "Maximum value for auto-generated items"
    choicesMax: "Automaattisesti luotujen valintojen enimmäisarvo",
    // "Step value for auto-generated items"
    choicesStep: "Automaattisesti luotujen valintojen ero",
    // "Name"
    name: "Nimi",
    // "Title"
    title: "Otsikko",
    // "Cell input type"
    cellType: "Solutyyppi",
    // "Column count"
    colCount: "Sarakemäärä",
    // "Choice order"
    choicesOrder: "Valitse valintojen järjestys",
    // [Auto-translated] "Allow custom choices"
    allowCustomChoices: "Salli mukautetut valinnat",
    // [Auto-translated] "\"Create Custom Choice\" command text"
    createCustomChoiceText: "\"Create Custom Choice\" -komentoteksti",
    // "Visible"
    visible: "Näkyvissä",
    // "Required"
    isRequired: "Pakollinen",
    // [Auto-translated] "Require a positive answer"
    requireTrue: "Vaadi myönteinen vastaus",
    // [Auto-translated] "Mark as required"
    markRequired: "Merkitse pakollisesti",
    // [Auto-translated] "Remove the required mark"
    removeRequiredMark: "Poista pakollisuusmerkintä",
    // "Require an answer in each row"
    eachRowRequired: "Vaadi vastaus kaikille riveille",
    // [Auto-translated] "Prevent duplicate responses in rows"
    eachRowUnique: "Estä päällekkäiset vastaukset riveillä",
    // "Error message for required questions"
    requiredErrorText: "Vaadittu virheteksti",
    // [Auto-translated] "Error message when Yes is required"
    requireTrueErrorText: "Virheilmoitus, kun Kyllä vaaditaan",
    // "Display the question on a new line"
    startWithNewLine: "Onko aloitus uudella rivillä?",
    // "Rows"
    rows: "Rivit",
    // "Columns"
    cols: "Sarakeet",
    // "Placeholder text within input field"
    placeholder: "Syötä paikkamerkintä",
    // "Show preview area"
    showPreview: "Näytä esikatselu",
    // "Store file content in JSON result as text"
    storeDataAsText: "Tallenna tiedostosisältö JSON-tulokseen tekstinä",
    // "Maximum file size (in bytes)"
    maxSize: "Tiedoston enimmäiskoko tavuina",
    // [Auto-translated] "Maximum number of files"
    maxFiles: "Tiedostojen enimmäismäärä",
    // "Row count"
    rowCount: "Rivien määrä",
    // [Auto-translated] "Rows per page"
    pageSize: "Rivit per sivu",
    // [Auto-translated] "Allow users to sort rows"
    allowSort: "Salli käyttäjien lajitella rivejä",
    // [Auto-translated] "Maximum sort levels"
    maxSortLevel: "Maksimilajittelutasot",
    // [Auto-translated] "Default sort order"
    sortCriteria: "Oletuslajittelujärjestys",
    // [Auto-translated] "Show sort bar"
    showSortBar: "Näytä lajittelupalkki",
    // "Columns layout"
    columnLayout: "Sarakkeiden asettelu",
    // "\"Add Row\" button alignment"
    addRowButtonLocation: "Lisää rivipainikkeen sijainti",
    // [Auto-translated] "Transpose rows to columns"
    transposeData: "Rivien transponointi sarakkeisiin",
    // "\"Add Row\" button text"
    addRowText: "Lisää rivipainikkeen teksti",
    // "\"Remove Row\" button text"
    removeRowText: "Poista rivipainikkeen teksti",
    // [Auto-translated] "Input field title pattern"
    singleInputTitleTemplate: "Syöttökentän otsikkomalli",
    // "Minimum rating value"
    rateMin: "Vähimmäismäärä",
    // "Maximum rating value"
    rateMax: "Enimmäismäärä",
    // "Step value"
    rateStep: "Arvostele askel",
    // "Minimum value label"
    minRateDescription: "Vähimmäismäärän kuvaus",
    // "Maximum value label"
    maxRateDescription: "Enimmäismäärän kuvaus",
    // "Input type"
    inputType: "Syötä tyyppi",
    // "Default Answer"
    defaultValue: "Oletusarvo",
    // "Default texts"
    cellsDefaultRow: "Oletussolutekstit",
    // "Maximum character limit"
    maxLength: "Enimmäispituus",
    // [Auto-translated] "and"
    and: "ja",
    // [Auto-translated] "or"
    or: "tai",
    // "Remove"
    remove: "Poista",
    // "Add Condition"
    addCondition: "Lisää ehto",
    // [Auto-translated] "Select a question to start configuring conditions."
    emptyLogicPopupMessage: "Aloita ehtojen määrittäminen valitsemalla kysymys.",
    // [Auto-translated] "If"
    if: "Jos",
    // [Auto-translated] "then"
    then: "sitten",
    // [Auto-translated] "Target question"
    setToName: "Kohteen kysymys",
    // [Auto-translated] "Question to copy answer from"
    fromName: "Kysymys, josta vastaus kopioidaan",
    // [Auto-translated] "Question to skip to"
    gotoName: "Kysymys, johon kannattaa siirtyä",
    // [Auto-translated] "Rule is incorrect"
    ruleIsNotSet: "Sääntö on virheellinen",
    // [Auto-translated] "Add to the survey results"
    includeIntoResult: "Lisää kyselyn tuloksiin",
    // [Auto-translated] "Calculate only on survey completion"
    calculateOnComplete: "Laske vain kyselyn päättyessä",
    // "Make the title and description visible"
    showTitle: "Näytä/piilota otsikko",
    // "Select a survey language"
    locale: "Oletus kieli",
    // "Select device type"
    simulator: "Valitse laite",
    // "Switch to landscape orientation"
    landscapeOrientation: "Vaakasuunta",
    // [Auto-translated] "Switch to portrait orientation"
    portraitOrientation: "Pystysuuntaan vaihtaminen",
    // "Clear hidden question values"
    clearInvisibleValues: "Tyhjennä näkymättömät arvot",
    // "Limit to one response"
    cookieName: "Evästeen nimi (poistaaksesi kysely käytöstä suorita kysely kaksi kertaa paikallisesti)",
    // "Auto-save survey progress on page change"
    partialSendEnabled: "Lähetä kyselyn tulokset seuraavalla sivulla",
    // "Save the \"Other\" option value as a separate property"
    storeOthersAsComment: "Tallenna 'muut' arvo erilliseen kenttään",
    // "Show page titles"
    showPageTitles: "Näytä sivun otsikot",
    // "Show page numbers"
    showPageNumbers: "Näytä sivunumerot",
    // "\"Previous Page\" button text"
    pagePrevText: "Edellinen sivu -painikkeen teksti",
    // "\"Next Page\" button text"
    pageNextText: "Seuraava sivu -painikkeen teksti",
    // "\"Complete Survey\" button text"
    completeText: "Valmis -painikkeen teksti",
    // "\"Review Answers\" button text"
    previewText: "Esikatsele -painikkeen teksti",
    // [Auto-translated] "Show the preview page in navigation"
    showPreviewInNavigation: "Näytä esikatselusivu navigoinnissa",
    // [Auto-translated] "Preview page title in navigation"
    previewNavigationTitle: "Esikatsele sivun otsikko navigaatiossa",
    // "\"Edit Answer\" button text"
    editText: "Muokkaa -painikkeen teksti",
    // "\"Start Survey\" button text"
    startSurveyText: "Aloita -painikkeen teksti",
    // "Show navigation buttons"
    showNavigationButtons: "Näytä navigointipainikkeet (oletusnavigointi)",
    // [Auto-translated] "Navigation buttons alignment"
    navigationButtonsLocation: "Siirtymispainikkeiden tasaus",
    // "Show the \"Previous Page\" button"
    showPrevButton: "Näytä edellinen -painike (käyttäjä voi palata edelliselle sivulle)",
    // "First page is a start page"
    firstPageIsStartPage: "Kyselyn ensimmäinen sivu on aloitussivu.",
    // "Show the \"Thank You\" page"
    showCompletePage: "Näytä valmis sivu lopussa (completeHtml)",
    // "Auto-advance to the next page"
    autoAdvanceEnabled: "Kun vastaat kaikkiin kysymyksiin, siirryt seuraavalle sivulle automaattisesti",
    // [Auto-translated] "Complete the survey automatically"
    autoAdvanceAllowComplete: "Vastaa kyselyyn automaattisesti",
    // "Show the progress bar"
    showProgressBar: "Näytä edistymispalkki",
    // [Auto-translated] "Progress bar alignment"
    progressBarLocation: "Edistymispalkin sijainti",
    // "Question title alignment"
    questionTitleLocation: "Kysymyksen otsikon sijainti",
    // "Question title width"
    questionTitleWidth: "Kysymyksen otsikon leveys",
    // "Required symbol(s)"
    requiredMark: "Kysymys vaadittu symboli(t)",
    // "Question title template, default is: '{no}. {require} {title}'"
    questionTitleTemplate: "Kysymyksen otsikkomalli, oletusarvo: '{no}. {require} {title}'",
    // "Error message alignment"
    questionErrorLocation: "Kysymyksen virheen sijainti",
    // "Focus first question on a new page"
    autoFocusFirstQuestion: "Fokusoi ensimmäiseen kysymykseen sivun vaihtuessa",
    // [Auto-translated] "Enable choice shortcuts"
    choiceShortcutsEnabled: "Ota valintapikakuvakkeet käyttöön",
    // [Auto-translated] "Show formatting toolbar"
    toolbarVisibility: "Näytä muotoilutyökalurivi",
    // [Auto-translated] "Show keyboard hints"
    showKeyboardHints: "Näytä näppäimistövihjeet",
    // "Question order"
    questionOrder: "Kysymysten järjestys sivulla",
    // "Time limit to complete the survey"
    timeLimit: "Enimmäisaika saada kysely täytettyä",
    // "Time limit to complete one page"
    timeLimitPerPage: "Enimmäisaika kyselyn sivun täyttämiseen",
    // [Auto-translated] "Use a timer"
    showTimer: "Käytä ajastinta",
    // "Timer alignment"
    timerLocation: "Näytä ajastus -paneeli",
    // "Timer mode"
    timerInfoMode: "Näytä ajastus -paneelin tila",
    // "Enable entry addition"
    allowAddPanel: "Salli paneelin lisääminen",
    // "Enable entry removal"
    allowRemovePanel: "Salli paneelin poistaminen",
    // "\"Add Entry\" button text"
    addPanelText: "Paneelin tekstin lisääminen",
    // "\"Remove Entry\" button text"
    removePanelText: "Paneelin tekstin poistaminen",
    // "Show all elements on one page"
    isSinglePage: "Näytä kaikki elementit yhdellä sivulla",
    // "HTML markup"
    html: "Html",
    // [Auto-translated] "Answer"
    setValue: "Vastata",
    // [Auto-translated] "Storage format"
    dataFormat: "Tallennustilan muoto",
    // [Auto-translated] "Enable row addition"
    allowAddRows: "Ota rivien lisäys käyttöön",
    // [Auto-translated] "Enable row removal"
    allowRemoveRows: "Ota rivin poisto käyttöön",
    // [Auto-translated] "Enable row reordering"
    allowRowReorder: "Ota rivien uudelleenjärjestäminen käyttöön",
    // [Auto-translated] "Does not apply if you specify the exact display area width or height."
    responsiveImageSizeHelp: "Ei koske, jos määrität tarkan näyttöalueen leveyden tai korkeuden.",
    // [Auto-translated] "Minimum display area width"
    minImageWidth: "Näyttöalueen vähimmäisleveys",
    // [Auto-translated] "Maximum display area width"
    maxImageWidth: "Näyttöalueen enimmäisleveys",
    // [Auto-translated] "Minimum display area height"
    minImageHeight: "Näyttöalueen vähimmäiskorkeus",
    // [Auto-translated] "Maximum display area height"
    maxImageHeight: "Näyttöalueen enimmäiskorkeus",
    // "Minimum value"
    minValue: "Vähimmäisarvo",
    // "Maximum value"
    maxValue: "Suurin arvo",
    // [Auto-translated] "Case insensitive"
    caseInsensitive: "Isot ja pienet kirjaimet eivät ole merkitseviä",
    // "Minimum length (in characters)"
    minLength: "Vähimmäispituus",
    // "Allow digits"
    allowDigits: "Salli numerot",
    // "Minimum count"
    minCount: "Vähimmäismäärä",
    // "Maximum count"
    maxCount: "Enimmäismäärä",
    // "Regular expression"
    regex: "Säännöllinen lauseke",
    surveyvalidator: {
      // [Auto-translated] "Notification message for invalid input"
      text: "Ilmoitusviesti virheellisestä syötteestä",
      // [Auto-translated] "Valid when"
      expression: "Voimassa kun",
      // [Auto-translated] "Notification type"
      notificationType: "Ilmoituksen tyyppi",
      // [Auto-translated] "Maximum length (in characters)"
      maxLength: "Enimmäispituus (merkkeinä)"
    },
    // [Auto-translated] "Total row header"
    totalText: "Rivin otsikon kokonaissumma",
    // [Auto-translated] "Aggregation method"
    totalType: "Yhdistämismenetelmä",
    // [Auto-translated] "Total value expression"
    totalExpression: "Kokonaisarvon lauseke",
    // [Auto-translated] "Total value display format"
    totalDisplayStyle: "Kokonaisarvon näyttömuoto",
    // [Auto-translated] "Currency"
    totalCurrency: "Valuutta",
    // [Auto-translated] "Formatted string"
    totalFormat: "Muotoiltu merkkijono",
    // [Auto-translated] "Survey logo"
    logo: "Kyselyn logo",
    // [Auto-translated] "Survey layout"
    questionsOnPageMode: "Kyselyn asettelu",
    // [Auto-translated] "Restrict answer length"
    maxTextLength: "Vastauksen pituuden rajoittaminen",
    // [Auto-translated] "Restrict comment length"
    maxCommentLength: "Kommenttien pituuden rajoittaminen",
    // [Auto-translated] "Comment area height (in lines)"
    commentAreaRows: "Kommenttialueen korkeus (riveinä)",
    // [Auto-translated] "Auto-expand text areas"
    autoGrowComment: "Laajenna tekstialueet automaattisesti",
    // [Auto-translated] "Allow users to resize text areas"
    allowResizeComment: "Salli käyttäjien muuttaa tekstialueiden kokoa",
    // "Update input field values"
    textUpdateMode: "Tekstikysymyksen arvon päivittäminen",
    // [Auto-translated] "Input mask type"
    maskType: "Syöttörajoitteen tyyppi",
    // [Auto-translated] "Set focus on the first invalid answer"
    autoFocusFirstError: "Aseta kohdistus ensimmäiseen virheelliseen vastaukseen",
    // [Auto-translated] "Run validation"
    checkErrorsMode: "Suorita vahvistus",
    // [Auto-translated] "Validate empty fields on lost focus"
    validateVisitedEmptyFields: "Vahvista tyhjät kentät, kun kohdistus on kadonnut",
    // [Auto-translated] "Redirect to an external link after submission"
    navigateToUrl: "Uudelleenohjaus ulkoiseen linkkiin lähettämisen jälkeen",
    // [Auto-translated] "Dynamic external link"
    navigateToUrlOnCondition: "Dynaaminen ulkoinen linkki",
    // [Auto-translated] "Markup to show if the user already filled out this survey"
    completedBeforeHtml: "Merkintä, joka osoittaa, onko käyttäjä jo täyttänyt tämän kyselyn",
    // [Auto-translated] "\"Thank You\" page markup"
    completedHtml: "\"Kiitos\"-sivun merkintä",
    // [Auto-translated] "Dynamic \"Thank You\" page markup"
    completedHtmlOnCondition: "Dynaaminen \"Kiitos\"-sivun merkintä",
    // [Auto-translated] "Markup to show while survey model is loading"
    loadingHtml: "Merkintä, joka näkyy, kun kyselymalli latautuu",
    // [Auto-translated] "Comment area text"
    commentText: "Kommenttialueen teksti",
    // [Auto-translated] "Autocomplete type"
    autocomplete: "Automaattisen täydennyksen tyyppi",
    // "Label for \"True\""
    labelTrue: "Tosi-merkintä",
    // "Label for \"False\""
    labelFalse: "Epätosi-merkintä",
    // "Show the Clear button"
    allowClear: "Näytä Tyhjennä-painike",
    // [Auto-translated] "Search mode"
    searchMode: "Hakutila",
    // [Auto-translated] "Display format"
    displayStyle: "Näytön muoto",
    // [Auto-translated] "Formatted string"
    format: "Muotoiltu merkkijono",
    // [Auto-translated] "Maximum fractional digits"
    maximumFractionDigits: "Murtolukujen enimmäismäärä",
    // [Auto-translated] "Minimum fractional digits"
    minimumFractionDigits: "Murtolukujen vähimmäismäärä",
    // [Auto-translated] "Display grouping separators"
    useGrouping: "Näytä ryhmittelyerottimet",
    // [Auto-translated] "Enable multiple file upload"
    allowMultiple: "Ota käyttöön useiden tiedostojen lataus",
    // [Auto-translated] "Preview uploaded images"
    allowImagesPreview: "Esikatsele ladattuja kuvia",
    // [Auto-translated] "Accepted file categories"
    acceptedCategories: "Hyväksytyt tiedostokategoriat",
    // [Auto-translated] "Additional file extensions"
    acceptedTypes: "Lisätiedostopäätteet",
    // [Auto-translated] "Wait for upload to complete"
    waitForUpload: "Odota latauksen valmistumista",
    // [Auto-translated] "Row details alignment"
    detailPanelMode: "Rivin tietojen tasaus",
    // [Auto-translated] "Minimum number of rows"
    minRowCount: "Rivien minimimäärä",
    // [Auto-translated] "Maximum number of rows"
    maxRowCount: "Suurin rivimäärä",
    // [Auto-translated] "Row count expression"
    rowCountExpression: "Rivimäärälauseke",
    // "Confirm row removal"
    confirmDelete: "Vahvista rivin poisto",
    // [Auto-translated] "Confirmation message"
    confirmDeleteText: "Vahvistussanoma",
    // [Auto-translated] "Initial number of entries"
    panelCount: "Alkuperäisten merkintöjen määrä",
    // [Auto-translated] "Minimum number of entries"
    minPanelCount: "Osallistumisten vähimmäismäärä",
    // [Auto-translated] "Maximum number of entries"
    maxPanelCount: "Osallistumisten enimmäismäärä",
    // [Auto-translated] "Entry count expression"
    panelCountExpression: "Osallistumismäärälauseke",
    // [Auto-translated] "Initial entry state"
    panelsState: "Alkuperäinen saapumistila",
    // [Auto-translated] "\"Previous Entry\" button text"
    prevPanelText: "\"Edellinen merkintä\" -painikkeen teksti",
    // [Auto-translated] "\"Next Entry\" button text"
    nextPanelText: "\"Seuraava merkintä\" -painikkeen teksti",
    // [Auto-translated] "\"Remove Entry\" button alignment"
    removePanelButtonLocation: "\"Poista merkintä\" -painikkeen kohdistus",
    // [Auto-translated] "Hide the question if it has no rows"
    hideIfRowsEmpty: "Piilota kysymys, jos siinä ei ole rivejä",
    // [Auto-translated] "Hide columns if there are no rows"
    hideColumnsIfEmpty: "Piilota sarakkeet, jos rivejä ei ole",
    // [Auto-translated] "Custom rating values"
    rateValues: "Mukautetut luokitusarvot",
    // [Auto-translated] "Rating count"
    rateCount: "Luokitusten määrä",
    // [Auto-translated] "Rating configuration"
    autoGenerate: "Luokituksen määritys",
    slider: {
      // [Auto-translated] "Min value"
      min: "Minimiarvo",
      // [Auto-translated] "Max value"
      max: "Suurin arvo",
      // [Auto-translated] "Step value"
      step: "Vaiheen arvo",
      // [Auto-translated] "Show scale labels"
      showLabels: "Näytä asteikon otsikot",
      // [Auto-translated] "Show tooltips"
      tooltipVisibility: "Näytä työkaluvihjeet",
      // [Auto-translated] "Allow thumb crossing"
      allowSwap: "Salli peukalon ylitys",
      // [Auto-translated] "Number of auto-generated labels"
      labelCount: "Automaattisesti luotujen tarrojen määrä",
      // [Auto-translated] "Min value expression"
      minValueExpression: "Minimiarvon lauseke",
      // [Auto-translated] "Max value expression"
      maxValueExpression: "Maksimiarvon lauseke",
      // [Auto-translated] "Scale labels configuration"
      autoGenerate: "Skaalausotsikoiden määritys",
      // [Auto-translated] "Slider type"
      sliderType: "Liukusäätimen tyyppi",
      // [Auto-translated] "Min range length"
      minRangeLength: "Alueen vähimmäispituus",
      // [Auto-translated] "Max range length"
      maxRangeLength: "Suurin kantaman pituus",
      // [Auto-translated] "Custom labels"
      customLabels: "Mukautetut tunnisteet",
      // [Auto-translated] "Label format"
      labelFormat: "Etiketin muoto",
      // [Auto-translated] "Tooltip format"
      tooltipFormat: "Työkaluvihjeen muoto"
    },
    imagemap: {
      // [Auto-translated] "Image URL"
      imageLink: "Kuvan URL",
      // [Auto-translated] "Areas"
      areas: "Alueet",
      // [Auto-translated] "Allow multiple selections"
      multiSelect: "Salli useita valintoja",
      // [Auto-translated] "Value property name"
      valuePropertyName: "Arvo-ominaisuuden nimi",
      // [Auto-translated] "Shape"
      shape: "Muoto",
      // [Auto-translated] "Idle fill color"
      idleFillColor: "Lepotilan täyttöväri",
      // [Auto-translated] "Idle stroke color"
      idleStrokeColor: "Tyhjäkäyntiviivan väri",
      // [Auto-translated] "Idle stroke width"
      idleStrokeWidth: "Tyhjäkäynnin leveys",
      // [Auto-translated] "Hover fill color"
      hoverFillColor: "Hover fill -väri",
      // [Auto-translated] "Hover stroke color"
      hoverStrokeColor: "Leijuvan veturin väri",
      // [Auto-translated] "Hover stroke width"
      hoverStrokeWidth: "Leijuntaviivan leveys",
      // [Auto-translated] "Selected fill color"
      selectedFillColor: "Valittu täyttöväri",
      // [Auto-translated] "Selected stroke color"
      selectedStrokeColor: "Valittu viivaväri",
      // [Auto-translated] "Selected stroke width"
      selectedStrokeWidth: "Valittu viivan leveys",
      // [Auto-translated] "Maximum selected areas"
      maxSelectedAreas: "Enimmäisvalitut alueet",
      // [Auto-translated] "Minimum selected areas"
      minSelectedAreas: "Vähimmäisvalitut alueet"
    },
    imagemaparea: {
      // [Auto-translated] "Value"
      value: "Arvo",
      // [Auto-translated] "Shape"
      shape: "Muoto",
      // [Auto-translated] "Coordinates"
      coords: "Koordinaatit",
      // [Auto-translated] "Idle fill color"
      idleFillColor: "Lepotilan täyttöväri",
      // [Auto-translated] "Idle stroke color"
      idleStrokeColor: "Tyhjäkäyntiviivan väri",
      // [Auto-translated] "Idle stroke width"
      idleStrokeWidth: "Tyhjäkäynnin leveys",
      // [Auto-translated] "Hover fill color"
      hoverFillColor: "Hover fill -väri",
      // [Auto-translated] "Hover stroke color"
      hoverStrokeColor: "Leijuvan veturin väri",
      // [Auto-translated] "Hover stroke width"
      hoverStrokeWidth: "Leijuntaviivan leveys",
      // [Auto-translated] "Selected fill color"
      selectedFillColor: "Valittu täyttöväri",
      // [Auto-translated] "Selected stroke color"
      selectedStrokeColor: "Valittu viivaväri",
      // [Auto-translated] "Selected stroke width"
      selectedStrokeWidth: "Valittu viivan leveys"
    },
    file: {
      // [Auto-translated] "Image height"
      imageHeight: "Kuvan korkeus",
      // [Auto-translated] "Image width"
      imageWidth: "Kuvan leveys",
      // [Auto-translated] "Confirm file deletion"
      confirmDelete: "Vahvista tiedoston poisto"
    },
    // [Auto-translated] "Hide the question if it has no choices"
    hideIfChoicesEmpty: "Piilota kysymys, jos sillä ei ole vaihtoehtoja",
    // "Minimum width"
    minWidth: "Vähimmäisleveys (CSS-hyväksyttyinä arvoina)",
    // "Maximum width"
    maxWidth: "Suurin leveys (CSS-hyväksytyissä arvoissa)",
    // "Width"
    width: "Leveys (CSS-hyväksytyissä arvoissa)",
    // [Auto-translated] "Show column headers"
    showHeader: "Näytä sarakeotsikot",
    // [Auto-translated] "Show horizontal scrollbar"
    horizontalScroll: "Näytä vaakasuora vierityspalkki",
    // [Auto-translated] "Minimum column width"
    columnMinWidth: "Sarakkeen vähimmäisleveys",
    // [Auto-translated] "Row header width"
    rowTitleWidth: "Rivin otsikon leveys",
    // "Value to store when \"True\" is selected"
    valueTrue: "Tosi-arvo",
    // "Value to store when \"False\" is selected"
    valueFalse: "Epätosi-arvo",
    // "\"Value is below minimum\" error message"
    minErrorText: "Arvo on alle minimin -virhesanoma",
    // "\"Value exceeds maximum\" error message"
    maxErrorText: "\"Arvo ylittää maksimin\" -virhesanoma",
    // [Auto-translated] "\"Value does not match step size\" error message"
    stepErrorText: "\"Arvo ei vastaa askelkokoa\" -virheviesti",
    // "\"Empty comment\" error message"
    otherErrorText: "Tyhjä kommentti -virhesanoma",
    // "Error message for duplicate responses"
    keyDuplicationError: "Ei-yksilöllinen avainarvo -virhesanoma",
    // [Auto-translated] "Minimum choices to select"
    minSelectedChoices: "Valittavat vähimmäisvalinnat",
    // [Auto-translated] "Maximum choices to select"
    maxSelectedChoices: "Valittavien valintojen enimmäismäärä",
    // [Auto-translated] "Logo width"
    logoWidth: "Logon leveys",
    // [Auto-translated] "Logo height"
    logoHeight: "Logon korkeus",
    // "Read-only"
    readOnly: "Vain luku -tilassa",
    // [Auto-translated] "Read-only mode"
    readOnlyMode: "Vain luku -tila",
    // [Auto-translated] "Disable the read-only mode if"
    enableIf: "Poista vain luku -tila käytöstä, jos",
    // "\"No rows\" message"
    noRowsText: "Ei rivejä -viesti",
    // [Auto-translated] "Separate special choices"
    separateSpecialChoices: "Erilliset erikoisvalinnat",
    // [Auto-translated] "Copy choices from the following question"
    choicesFromQuestion: "Kopioi valinnat seuraavasta kysymyksestä",
    // [Auto-translated] "Which choice options to copy"
    choicesFromQuestionMode: "Kopioitavat vaihtoehdot",
    // [Auto-translated] "Use values from the following matrix column or panel question as choice IDs"
    choiceValuesFromQuestion: "Käytä seuraavan matriisin sarakkeen tai paneelikysymyksen arvoja valintatunnuksina",
    // [Auto-translated] "Use values from the following matrix column or panel question as choice texts"
    choiceTextsFromQuestion: "Käytä seuraavan matriisin sarakkeen tai paneelikysymyksen arvoja valintateksteinä",
    // [Auto-translated] "Display page titles in the progress bar"
    progressBarShowPageTitles: "Näytä sivujen otsikot edistymispalkissa",
    // [Auto-translated] "Display navigation text in the progress bar"
    progressBarShowNavigationText: "Näytä navigointiteksti etenemispalkissa",
    // [Auto-translated] "Navigation text alignment"
    progressBarNavigationTextLocation: "Navigointitekstin kohdistus",
    // [Auto-translated] "Display page numbers in the progress bar"
    progressBarShowPageNumbers: "Sivunumeroiden näyttäminen edistymispalkissa",
    // [Auto-translated] "Add a comment box"
    showCommentArea: "Lisää kommenttiruutu",
    // [Auto-translated] "Placeholder text for the comment box"
    commentPlaceholder: "Kommenttiruudun paikkamerkkiteksti",
    // [Auto-translated] "Show the labels as extreme values"
    displayRateDescriptionsAsExtremeItems: "Otsikoiden näyttäminen ääriarvoina",
    // [Auto-translated] "Row order"
    rowOrder: "Rivien järjestys",
    // [Auto-translated] "Nested column count"
    columnColCount: "Sisäkkäisten sarakkeiden määrä",
    // [Auto-translated] "Correct Answer"
    correctAnswer: "Oikea vastaus",
    // [Auto-translated] "Default Values"
    defaultPanelValue: "Oletusarvot",
    // [Auto-translated] "Cell Texts"
    cells: "Solujen tekstit",
    // [Auto-translated] "Select a file or paste a file link..."
    fileInputPlaceholder: "Valitse tiedosto tai liitä tiedostolinkki...",
    // "Prevent duplicate responses in the following column"
    keyName: "Avainsarake",
    itemvalue: {
      // [Auto-translated] "Make the option visible if"
      visibleIf: "Tee vaihtoehto näkyväksi, jos",
      // [Auto-translated] "Make the option selectable if"
      enableIf: "Tee vaihtoehdosta valittava, jos"
    },
    "itemvalue@rows": {
      // [Auto-translated] "Make the row visible if"
      visibleIf: "Tee rivistä näkyvä, jos",
      // [Auto-translated] "Make the row editable if"
      enableIf: "Tee rivistä muokattava, jos"
    },
    imageitemvalue: {
      // "Alt text"
      text: "Vaihtoehtoinen teksti"
    },
    // "Logo alignment"
    logoPosition: "Logo sijainti",
    // [Auto-translated] "Preview mode"
    previewMode: "Esikatselu-tila",
    // [Auto-translated] "Enable grid layout"
    gridLayoutEnabled: "Ota ruudukon asettelu käyttöön",
    // [Auto-translated] "Grid columns"
    gridLayoutColumns: "Ruudukon sarakkeet",
    // [Auto-translated] "Mask settings"
    maskSettings: "Maskin asetukset",
    // [Auto-translated] "Row details error message alignment"
    detailErrorLocation: "Rivin tietojen virhesanoman tasaus",
    // Creator tabs
    tabs: {
      // "General"
      general: "Yleinen",
      // "HTML Editor"
      html: "Html Editori",
      // "Columns"
      columns: "Sarakkeet",
      // "Rows"
      rows: "Rivit",
      // [Auto-translated] "Entries"
      entries: "Osallistujat",
      // "Choice Options"
      choices: "Valinnat",
      // "Items"
      items: "Kohteet",
      // "Visible If"
      visibleIf: "Näkyvä jos",
      // "Editable If"
      enableIf: "Käytössä jos",
      // "Required If"
      requiredIf: "Vaadittu jos",
      // "Rating Values"
      rateValues: "Järjestä arvot",
      // [Auto-translated] "Slider Settings"
      sliderSettings: "Liukusäätimen asetukset",
      // [Auto-translated] "Filter Settings"
      filterSettings: "Suodatinasetukset",
      // [Auto-translated] "Filter Presets"
      filterPresets: "Suodatinesiasetukset",
      // "Choices from a Web Service"
      choicesByUrl: "Valintoja verkosta",
      // "Numbering"
      numbering: "Numerointi",
      // "Validators"
      validators: "Validattorit",
      // "Navigation"
      navigation: "Navigointi",
      // "Question Settings"
      question: "Kysymys",
      // "Pages"
      pages: "Sivut",
      // [Auto-translated] "Regional Formats"
      regionalFormat: "Alueelliset formaatit",
      // "Quiz Mode"
      timer: "Ajastin / tietovisa",
      // "Calculated Values"
      calculatedValues: "Lasketut arvot",
      // "Triggers"
      triggers: "Triggerit",
      // "Title template"
      templateTitle: "Mallin otsikko",
      // "Totals"
      totals: "Yhteensä",
      // "Conditions"
      logic: "Logiikka",
      // [Auto-translated] "Input Mask Settings"
      mask: "Syöttörajoitteen asetukset",
      layout: {
        // [Auto-translated] "Panel Layout"
        panel: "Paneelin asettelu",
        // [Auto-translated] "Layout"
        question: "Asettelu",
        // [Auto-translated] "Layout"
        base: "Asettelu"
      },
      // [Auto-translated] "Data"
      data: "Tiedot",
      // "Validation"
      validation: "Validointi",
      // "Individual Cell Texts"
      cells: "Solut",
      // "\"Thank You\" Page"
      showOnCompleted: "Näytä kun valmis",
      // "Logo in the Survey Header"
      logo: "Logo kyselyn otsikossa",
      // [Auto-translated] "Expression"
      expression: "Lauseke",
      // [Auto-translated] "Question Settings"
      questionSettings: "Kysymyksen asetukset",
      // "Header"
      header: "Otsikko",
      // "Background"
      background: "Tausta",
      // "Appearance"
      appearance: "Ulkonäkö",
      // [Auto-translated] "Accent colors"
      accentColors: "Korostusvärit",
      // [Auto-translated] "Surface background"
      surfaceBackground: "Pinnan tausta",
      // [Auto-translated] "Scaling"
      scaling: "Skaalaus",
      // "Others"
      others: "Muut"
    },
    // "Items"
    items: "[ Kohteet: {0} ]",
    // [Auto-translated] "Make choices visible if"
    choicesVisibleIf: "Tee valinnat näkyviksi, jos",
    // [Auto-translated] "Make choices selectable if"
    choicesEnableIf: "Tee valinnoista valittavia, jos",
    // [Auto-translated] "Increase the inner indent"
    innerIndent: "Suurenna sisemmän sisennyksen",
    // [Auto-translated] "Use answers from the last entry as default"
    copyDefaultValueFromLastEntry: "Käytä viimeisimmän merkinnän arvoja oletuksena",
    // [Auto-translated] "Type expression here..."
    emptyExpressionPlaceHolder: "Kirjoita lauseke tähän...",
    // [Auto-translated] "Clear hidden question values"
    clearIfInvisible: "Tyhjennä piilokysymysten arvot",
    // [Auto-translated] "Store values in the following property"
    valuePropertyName: "Tallenna arvot seuraavaan ominaisuuteen",
    // [Auto-translated] "Enable search-as-you-type"
    searchEnabled: "Ota haku käyttöön kirjoittaessasi",
    // [Auto-translated] "Hide selected items"
    hideSelectedItems: "Piilota valitut kohteet",
    // [Auto-translated] "Collapse the dropdown upon selection"
    closeOnSelect: "Kutista avattava valikko valinnan yhteydessä",
    // [Auto-translated] "Vertical alignment within cells"
    verticalAlign: "Pystysuuntainen tasaus solujen sisällä",
    // [Auto-translated] "Alternate row colors"
    alternateRows: "Vaihtoehtoiset rivivärit",
    // [Auto-translated] "Make columns visible if"
    columnsVisibleIf: "Tee sarakkeet näkyviksi, jos",
    // [Auto-translated] "Make rows visible if"
    rowsVisibleIf: "Tee rivit näkyviksi, jos",
    // [Auto-translated] "Placeholder text for the comment box"
    otherPlaceholder: "Kommenttiruudun paikkamerkkiteksti",
    // [Auto-translated] "Placeholder text for Local file"
    filePlaceholder: "Paikallisen tiedoston paikkamerkkiteksti",
    // [Auto-translated] "Placeholder text for Camera"
    photoPlaceholder: "Kameran paikkamerkkiteksti",
    // [Auto-translated] "Placeholder text for Local file or Camera"
    fileOrPhotoPlaceholder: "Paikanvaraajateksti paikalliselle tiedostolle tai kameralle",
    // [Auto-translated] "Rating icon"
    rateType: "Rating-kuvake",
    // [Auto-translated] "Ex.: https://api.example.com/books"
    url_placeholder: "Esimerkki: https://api.example.com/books",
    // [Auto-translated] "Ex.: categories.fiction"
    path_placeholder: "Esimerkki: categories.fiction",
    // [Auto-translated] "Ex.: a)"
    questionStartIndex_placeholder: "Esim.: a)",
    // [Auto-translated] "Ex.: 6in"
    width_placeholder: "Esimerkki: 6 tuumaa",
    // [Auto-translated] "Ex.: 600px"
    minWidth_placeholder: "Esimerkki: 600 pikseliä",
    // [Auto-translated] "Ex.: 50%"
    maxWidth_placeholder: "Esimerkki: 50 %",
    // [Auto-translated] "auto"
    imageHeight_placeholder: "Auto",
    // [Auto-translated] "auto"
    imageWidth_placeholder: "Auto",
    // [Auto-translated] "Ex.: 100px"
    itemTitleWidth_placeholder: "Esimerkki: 100px",
    theme: {
      // [Auto-translated] "Theme"
      themeName: "Teema",
      // [Auto-translated] "Question appearance"
      isPanelless: "Kysymyksen ulkonäkö",
      // [Auto-translated] "Background and corner radius"
      editorPanel: "Tausta ja kulmasäde",
      // [Auto-translated] "Background and corner radius"
      questionPanel: "Tausta ja kulmasäde",
      // [Auto-translated] "Accent color"
      primaryColor: "Korostusväri",
      // [Auto-translated] "Panel and question box opacity"
      panelBackgroundTransparency: "Paneelin ja kysymyslaatikon peittävyys",
      // [Auto-translated] "Input element opacity"
      questionBackgroundTransparency: "Syöttöelementin peittävyys",
      // [Auto-translated] "Survey font size"
      fontSize: "Kyselyn fonttikoko",
      // [Auto-translated] "Survey scale factor"
      scale: "Kyselyn mittakaavakerroin",
      // [Auto-translated] "Corner radius"
      cornerRadius: "Kulman säde",
      // [Auto-translated] "Advanced mode"
      advancedMode: "Edistynyt tila",
      // [Auto-translated] "Title font"
      pageTitle: "Otsikon fontti",
      // [Auto-translated] "Description font"
      pageDescription: "Kuvaus fontti",
      // [Auto-translated] "Title font"
      questionTitle: "Otsikon fontti",
      // [Auto-translated] "Description font"
      questionDescription: "Kuvaus fontti",
      // [Auto-translated] "Font"
      inputContent: "Fontti",
      // [Auto-translated] "Opacity"
      backgroundOpacity: "Läpikuultamattomuus", // Auto-generated string
      // [Auto-translated] "Survey font family"
      "--sjs2-typography-font-family-text": "Survey fonttiperhe",
      // [Auto-translated] "Background color"
      "--sjs2-color-utility-surface-survey": "Taustaväri",
      // [Auto-translated] "Accent background colors"
      "--sjs2-color-project-brand-600": "Korostustaustavärit",
      // [Auto-translated] "Accent foreground colors"
      "--sjs2-color-fg-brand-on-primary": "Korostusetualan värit",
      // [Auto-translated] "Error message colors"
      "--sjs2-color-bg-alert-primary": "Vikaviestin värit",
      // [Auto-translated] "Shadow effects"
      "--sjs2-border-effect-surface-default": "Varjovaikutukset",
      // [Auto-translated] "Shadow effects"
      "--sjs2-border-effect-component-formbox-default": "Varjovaikutukset",
      // [Auto-translated] "Colors"
      "--sjs2-color-component-input-default-line": "Värit"
    },
    "header@header": {
      // [Auto-translated] "View"
      headerView: "Näkymä",
      // [Auto-translated] "Logo alignment"
      logoPosition: "Logon kohdistus",
      // [Auto-translated] "Survey title font"
      surveyTitle: "Kyselyn otsikon fontti",
      // [Auto-translated] "Survey description font"
      surveyDescription: "Kyselyn kuvauksen fontti",
      // [Auto-translated] "Survey title font"
      headerTitle: "Kyselyn otsikon fontti",
      // [Auto-translated] "Survey description font"
      headerDescription: "Kyselyn kuvauksen fontti",
      // [Auto-translated] "Content area width"
      inheritWidthFrom: "Sisältöalueen leveys",
      // [Auto-translated] "Text width"
      textAreaWidth: "Tekstin leveys",
      // [Auto-translated] "Background color"
      backgroundColorSwitch: "Taustaväri",
      // [Auto-translated] "Background image"
      backgroundImage: "Taustakuvan",
      // [Auto-translated] "Opacity"
      backgroundImageOpacity: "Läpikuultamattomuus",
      // [Auto-translated] "Overlap"
      overlapEnabled: "Limittyä",
      // [Auto-translated] "Logo alignment"
      logoPositionX: "Logon kohdistus",
      // [Auto-translated] "Survey title alignment"
      titlePositionX: "Kyselyn otsikon tasaus",
      // [Auto-translated] "Survey description alignment"
      descriptionPositionX: "Kyselyn kuvauksen tasaus"
    }
  },
  // Property values
  pv: {
    // [Auto-translated] "true"
    "true": "tosi",
    // [Auto-translated] "false"
    "false": "epätosi",
    // [Auto-translated] "Local file"
    file: "Paikallinen tiedosto",
    // [Auto-translated] "Camera"
    camera: "Kamera",
    // [Auto-translated] "Local file or Camera"
    "file-camera": "Paikallinen tiedosto tai kamera",
    // "Inherit"
    inherit: "Peri",
    // "Inherit"
    default: "Oletusarvo",
    // "Initial"
    initial: "Alkuarvo",
    // "Random"
    random: "Satunnainen",
    // "Collapsed"
    collapsed: "Tiivistä",
    // "Expanded"
    expanded: "Laajenna",
    // "None"
    none: "Ei mikään",
    // "Ascending"
    asc: "Nouseva",
    // "Descending"
    desc: "Laskeva",
    // [Auto-translated] "Selected"
    selected: "Valittu",
    // [Auto-translated] "Unselected"
    unselected: "Valitsematta",
    // [Auto-translated] "decimal"
    decimal: "desimaali",
    // [Auto-translated] "currency"
    currency: "valuutta",
    // [Auto-translated] "percent"
    percent: "prosentti",
    // "First panel is expanded"
    firstExpanded: "Ensimmäinen laajennettu",
    // "Hide question numbers"
    off: "Pois päältä",
    // "List"
    list: "Lista",
    // [Auto-translated] "Carousel"
    carousel: "Karuselli",
    // [Auto-translated] "Tabs"
    tab: "Välilehdet",
    // "Horizontal"
    horizontal: "Vaaka",
    // "Vertical"
    vertical: "Pysty",
    // "Top"
    top: "Ylhäällä",
    // "Bottom"
    bottom: "Alhaalla",
    // "Top and bottom"
    topBottom: "Ylhäällä ja alhaalla",
    // "Left"
    left: "Vasen",
    // [Auto-translated] "Right"
    right: "Oikea",
    // [Auto-translated] "Center"
    center: "Keskitetty",
    // [Auto-translated] "Left and right"
    leftRight: "Vasen ja oikea",
    // [Auto-translated] "Middle"
    middle: "Keskellä",
    // [Auto-translated] "color"
    color: "Väri",
    // [Auto-translated] "date"
    date: "Päivämäärä",
    // [Auto-translated] "datetime"
    datetime: "Päivämäärä ja aika",
    // [Auto-translated] "datetime-local"
    "datetime-local": "datetime-local",
    // [Auto-translated] "email"
    email: "Sähköposti",
    // [Auto-translated] "month"
    month: "Kuukausi",
    // [Auto-translated] "number"
    number: "Numero",
    // [Auto-translated] "password"
    password: "Salasana",
    // [Auto-translated] "range"
    range: "Etäisyys",
    // [Auto-translated] "tel"
    tel: "Puh",
    // [Auto-translated] "text"
    text: "Tekstiviesti",
    // [Auto-translated] "time"
    time: "Aika",
    // [Auto-translated] "url"
    url: "URL",
    // [Auto-translated] "week"
    week: "viikko",
    // "Hidden"
    hidden: "Piilotettu",
    // [Auto-translated] "Contain"
    contain: "Sisältää",
    // [Auto-translated] "Cover"
    cover: "Peittää",
    // [Auto-translated] "Fill"
    fill: "Täyttää",
    // [Auto-translated] "Next"
    next: "Seuraava",
    // "Last"
    last: "Viimeinen",
    // "Upon survey completion"
    onComplete: "Valmistuessa",
    // "When question gets hidden"
    onHidden: "Piilotettaessa",
    // [Auto-translated] "When question or its panel/page gets hidden"
    onHiddenContainer: "Kun kysymys tai sen paneeli/sivu piilotetaan",
    clearInvisibleValues: {
      // [Auto-translated] "Never"
      none: "Ei koskaan"
    },
    clearIfInvisible: {
      // [Auto-translated] "Never"
      none: "Ei koskaan"
    },
    readOnlyMode: {
      // [Auto-translated] "Read-only"
      readonly: "Vain luku",
      // [Auto-translated] "View"
      view: "Näkymä"
    },
    // [Auto-translated] "Radio buttons"
    radio: "Radiopainikkeet",
    inputType: {
      // [Auto-translated] "Color"
      color: "Väri",
      // [Auto-translated] "Date"
      date: "Päivämäärä",
      // [Auto-translated] "Date and Time"
      "datetime-local": "Päivämäärä ja kellonaika",
      // [Auto-translated] "Email"
      email: "Sähköposti",
      // [Auto-translated] "Month"
      month: "Kuukausi",
      // [Auto-translated] "Number"
      number: "Numero",
      // [Auto-translated] "Password"
      password: "Salasana",
      // [Auto-translated] "Range"
      range: "Etäisyys",
      // [Auto-translated] "Phone Number"
      tel: "Puhelinnumero",
      // [Auto-translated] "Text"
      text: "Tekstiviesti",
      // [Auto-translated] "Time"
      time: "Aika",
      // [Auto-translated] "URL"
      url: "URL",
      // [Auto-translated] "Week"
      week: "Viikko"
    },
    sliderType: {
      // [Auto-translated] "Single-Value"
      single: "Yksittäinen arvo",
      // [Auto-translated] "Range"
      range: "Etäisyys"
    },
    tooltipVisibility: {
      // [Auto-translated] "Auto"
      auto: "Auto",
      // [Auto-translated] "Always"
      always: "Aina",
      // [Auto-translated] "Never"
      never: "Koskaan"
    },
    notificationType: {
      // [Auto-translated] "Error"
      error: "Virhe",
      // [Auto-translated] "Warning"
      warning: "Varoitus",
      // [Auto-translated] "Informational"
      info: "Tiedottava"
    },
    cameraFacingMode: {
      // [Auto-translated] "Front"
      user: "Etuosa",
      // [Auto-translated] "Rear"
      environment: "Takaosa"
    },
    acceptedCategories: {
      // [Auto-translated] "Images"
      image: "Kuvia",
      // [Auto-translated] "Videos"
      video: "Videot",
      // [Auto-translated] "Audio"
      audio: "Audio",
      // [Auto-translated] "Documents"
      document: "Asiakirjat",
      // [Auto-translated] "Archives"
      archive: "Arkisto",
      // [Auto-translated] "Custom"
      custom: "Tapa"
    },
    autocomplete: {
      // [Auto-translated] "Full Name"
      name: "Koko nimi",
      // [Auto-translated] "Prefix"
      "honorific-prefix": "Etuliite",
      // [Auto-translated] "First Name"
      "given-name": "Etunimi",
      // [Auto-translated] "Middle Name"
      "additional-name": "Toinen nimi",
      // [Auto-translated] "Last Name"
      "family-name": "Sukunimi",
      // [Auto-translated] "Suffix"
      "honorific-suffix": "Suffiksi",
      // [Auto-translated] "Nickname"
      nickname: "Lempinimi",
      // [Auto-translated] "Job Title"
      "organization-title": "Tehtävänimike",
      // [Auto-translated] "User Name"
      username: "Käyttäjänimi",
      // [Auto-translated] "New Password"
      "new-password": "Uusi salasana",
      // [Auto-translated] "Current Password"
      "current-password": "Nykyinen salasana",
      // [Auto-translated] "Organization Name"
      organization: "Organisaation nimi",
      // [Auto-translated] "Full Street Address"
      "street-address": "Koko kadun osoite",
      // [Auto-translated] "Address Line 1"
      "address-line1": "Osoite, rivi 1",
      // [Auto-translated] "Address Line 2"
      "address-line2": "Osoite, rivi 2",
      // [Auto-translated] "Address Line 3"
      "address-line3": "Osoite, rivi 3",
      // [Auto-translated] "Level 4 Address"
      "address-level4": "Tason 4 osoite",
      // [Auto-translated] "Level 3 Address"
      "address-level3": "Tason 3 osoite",
      // [Auto-translated] "Level 2 Address"
      "address-level2": "Tason 2 osoite",
      // [Auto-translated] "Level 1 Address"
      "address-level1": "Tason 1 osoite",
      // [Auto-translated] "Country Code"
      country: "Maakoodi",
      // [Auto-translated] "Country Name"
      "country-name": "Maan nimi",
      // [Auto-translated] "Postal Code"
      "postal-code": "Postinumero",
      // [Auto-translated] "Cardholder Name"
      "cc-name": "Kortinhaltijan nimi",
      // [Auto-translated] "Cardholder First Name"
      "cc-given-name": "Kortinhaltijan etunimi",
      // [Auto-translated] "Cardholder Middle Name"
      "cc-additional-name": "Kortinhaltijan toinen nimi",
      // [Auto-translated] "Cardholder Last Name"
      "cc-family-name": "Kortinhaltijan sukunimi",
      // [Auto-translated] "Credit Card Number"
      "cc-number": "Luottokortin numero",
      // [Auto-translated] "Expiration Date"
      "cc-exp": "Vanhentumispäivä",
      // [Auto-translated] "Expiration Month"
      "cc-exp-month": "Viimeinen voimassaolokuukausi",
      // [Auto-translated] "Expiration Year"
      "cc-exp-year": "Vanhentumisvuosi",
      // [Auto-translated] "Card Security Code"
      "cc-csc": "Kortin turvakoodi",
      // [Auto-translated] "Credit Card Type"
      "cc-type": "Luottokortin tyyppi",
      // [Auto-translated] "Transaction Currency"
      "transaction-currency": "Tapahtuman valuutta",
      // [Auto-translated] "Transaction Amount"
      "transaction-amount": "Tapahtuman summa",
      // [Auto-translated] "Preferred Language"
      language: "Ensisijainen kieli",
      // [Auto-translated] "Birthday"
      bday: "Syntymäpäivä",
      // [Auto-translated] "Birthday Day"
      "bday-day": "Syntymäpäivä",
      // [Auto-translated] "Birthday Month"
      "bday-month": "Syntymäpäivä kuukausi",
      // [Auto-translated] "Birthday Year"
      "bday-year": "Syntymäpäivä vuosi",
      // [Auto-translated] "Gender"
      sex: "Sukupuoli",
      // [Auto-translated] "Website URL"
      url: "Verkkosivuston URL-osoite",
      // [Auto-translated] "Profile Photo"
      photo: "Profiilikuva",
      // [Auto-translated] "Telephone Number"
      tel: "Puhelinnumero",
      // [Auto-translated] "Country Code for Phone"
      "tel-country-code": "Puhelimen maakoodi",
      // [Auto-translated] "National Telephone Number"
      "tel-national": "Kansallinen puhelinnumero",
      // [Auto-translated] "Area Code"
      "tel-area-code": "Suuntanumero",
      // [Auto-translated] "Local Phone Number"
      "tel-local": "Paikallinen puhelinnumero",
      // [Auto-translated] "Local Phone Prefix"
      "tel-local-prefix": "Paikallisen puhelimen etuliite",
      // [Auto-translated] "Local Phone Suffix"
      "tel-local-suffix": "Paikallisen puhelimen pääte",
      // [Auto-translated] "Phone Extension"
      "tel-extension": "Puhelimen laajennus",
      // [Auto-translated] "Email Address"
      email: "Sähköpostiosoite",
      // [Auto-translated] "Instant Messaging Protocol"
      impp: "Pikaviestiprotokolla"
    },
    maskType: {
      // [Auto-translated] "None"
      none: "Ei mitään",
      // [Auto-translated] "Pattern"
      pattern: "Kuvio",
      // [Auto-translated] "Numeric"
      numeric: "Numeerinen",
      // [Auto-translated] "Date and Time"
      datetime: "Päivämäärä ja kellonaika",
      // [Auto-translated] "Currency"
      currency: "Valuutta"
    },
    inputTextAlignment: {
      // [Auto-translated] "Auto"
      auto: "Automaattinen",
      // [Auto-translated] "Left"
      left: "Vasen",
      // [Auto-translated] "Right"
      right: "Oikea"
    },
    // "All"
    all: "Kaikki",
    // "Page"
    page: "Sivu",
    // "Survey"
    survey: "Kysely",
    // "When switching to the next page"
    onNextPage: "Seuraavalla sivulla",
    // "After an answer is changed"
    onValueChanged: "Vastauksen muuttuessa",
    questionsOnPageMode: {
      // [Auto-translated] "Original structure"
      standard: "Alkuperäinen rakenne",
      // [Auto-translated] "Show all questions on one page"
      singlePage: "Näytä kaikki kysymykset yhdellä sivulla",
      // [Auto-translated] "Show single question per page"
      questionPerPage: "Näytä yksittäinen kysymys sivua kohden",
      // [Auto-translated] "Show single input field per page"
      inputPerPage: "Näytä yksi syöttökenttä sivua kohden"
    },
    // [Auto-translated] "Show all questions"
    allQuestions: "Näytä kaikki kysymykset",
    // [Auto-translated] "Show answered questions only"
    answeredQuestions: "Näytä vain vastatut kysymykset",
    // [Auto-translated] "Completed pages"
    pages: "Valmiit sivut",
    // [Auto-translated] "Answered questions"
    questions: "Vastatut kysymykset",
    // [Auto-translated] "Answered required questions"
    requiredQuestions: "Vastatut vaaditut kysymykset",
    // [Auto-translated] "Valid answers"
    correctQuestions: "Oikeat vastaukset",
    // [Auto-translated] "Completed pages (button UI)"
    buttons: "Valmiit sivut (painike Käyttöliittymä)",
    // [Auto-translated] "Under the input field"
    underInput: "Syöttökentän alla",
    // [Auto-translated] "Under the question title"
    underTitle: "Kysymyksen otsikon alla",
    // [Auto-translated] "On lost focus"
    onBlur: "Keskittymisen menetyksestä",
    // [Auto-translated] "While typing"
    onTyping: "Kirjoittamisen aikana",
    // [Auto-translated] "Under the row"
    underRow: "Rivin alla",
    // [Auto-translated] "Under the row, display one section only"
    underRowSingle: "Näytä rivin alla vain yksi osio",
    // "Auto"
    auto: "Automaattinen",
    // [Auto-translated] "Always"
    always: "Aina",
    timerInfoMode: {
      // "Both"
      combined: "Molemmat"
    },
    addRowButtonLocation: {
      // [Auto-translated] "Based on matrix layout"
      default: "Matriisiasettelun perusteella"
    },
    panelsState: {
      // [Auto-translated] "Locked"
      default: "Lukittu",
      // [Auto-translated] "Collapse all"
      collapsed: "Kutista kaikki",
      // [Auto-translated] "Expand all"
      expanded: "Laajenna kaikki",
      // [Auto-translated] "First expanded"
      firstExpanded: "Ensimmäinen laajennettu"
    },
    widthMode: {
      // [Auto-translated] "Static"
      static: "Staattinen",
      // [Auto-translated] "Responsive"
      responsive: "Responsiivinen"
    },
    contentMode: {
      // [Auto-translated] "Image"
      image: "Kuva",
      // [Auto-translated] "Video"
      video: "Video",
      // [Auto-translated] "YouTube"
      youtube: "YouTubessa"
    },
    displayMode: {
      // [Auto-translated] "Buttons"
      buttons: "Painikkeet",
      // [Auto-translated] "Dropdown"
      dropdown: "Avattava valikko",
      // [Auto-translated] "Segmented toggle"
      segmented: "Segmentoitu kytkin",
      // [Auto-translated] "Radio buttons"
      radio: "Radiopainikkeet",
      // [Auto-translated] "Checkbox"
      checkbox: "Valintaruutu",
      // [Auto-translated] "Switch"
      switch: "Kytkin",
      // [Auto-translated] "Custom"
      custom: "Tapana"
    },
    rateColorMode: {
      // "Default"
      default: "Oletus",
      // [Auto-translated] "Scale"
      scale: "Mittakaava"
    },
    scaleColorMode: {
      // [Auto-translated] "Monochrome"
      monochrome: "Yksivärinen",
      // [Auto-translated] "Colored"
      colored: "Värillinen"
    },
    autoGenerate: {
      // "Auto-generate"
      "true": "Luo automaattisesti",
      // [Auto-translated] "Manual"
      "false": "Manuaalinen"
    },
    rateType: {
      // [Auto-translated] "Labels"
      labels: "Otsikot",
      // "Stars"
      stars: "Tähdet",
      // [Auto-translated] "Smileys"
      smileys: "Hymiöt"
    },
    state: {
      // [Auto-translated] "Locked"
      default: "Lukittu"
    },
    showQuestionNumbers: {
      // [Auto-translated] "Auto-numbering"
      default: "Automaattinen numerointi",
      // [Auto-translated] "Auto-numbering"
      on: "Automaattinen numerointi",
      // [Auto-translated] "Reset on each page"
      onPage: "Nollaa jokaisella sivulla",
      // [Auto-translated] "Reset on each panel"
      onpanel: "Nollaa jokaisessa paneelissa",
      // [Auto-translated] "Recursive numbering"
      recursive: "Rekursiivinen numerointi",
      // [Auto-translated] "No numbering"
      off: "Ei numerointia"
    },
    descriptionLocation: {
      // [Auto-translated] "Under the question title"
      underTitle: "Kysymyksen otsikon alla",
      // [Auto-translated] "Under the input field"
      underInput: "Syöttökentän alla"
    },
    selectToRankAreasLayout: {
      // [Auto-translated] "Next to choices"
      horizontal: "Valintojen vieressä",
      // [Auto-translated] "Above choices"
      vertical: "Yllä olevat valinnat"
    },
    displayStyle: {
      // [Auto-translated] "Decimal"
      decimal: "Desimaali",
      // [Auto-translated] "Currency"
      currency: "Valuutta",
      // [Auto-translated] "Percentage"
      percent: "Prosenttiosuus",
      // [Auto-translated] "Date"
      date: "Päivämäärä"
    },
    totalDisplayStyle: {
      // [Auto-translated] "Decimal"
      decimal: "Desimaali",
      // [Auto-translated] "Currency"
      currency: "Valuutta",
      // [Auto-translated] "Percentage"
      percent: "Prosenttiosuus",
      // [Auto-translated] "Date"
      date: "Päivämäärä"
    },
    rowOrder: {
      // [Auto-translated] "Original"
      initial: "Alkuperäinen"
    },
    questionOrder: {
      // [Auto-translated] "Original"
      initial: "Alkuperäinen"
    },
    progressBarLocation: {
      // [Auto-translated] "Top"
      top: "Huippu",
      // [Auto-translated] "Bottom"
      bottom: "Pohja",
      // [Auto-translated] "Top and bottom"
      topbottom: "Ylhäällä ja alhaalla",
      // [Auto-translated] "Above the header"
      aboveheader: "Otsikon yläpuolella",
      // [Auto-translated] "Below the header"
      belowheader: "Otsikon alapuolella",
      // [Auto-translated] "Hidden"
      off: "Piilotettu"
    },
    progressBarNavigationTextLocation: {
      // [Auto-translated] "Inline"
      inline: "Inline-versio"
    },
    // [Auto-translated] "Sum"
    sum: "Summa",
    // "Count"
    count: "Lukumäärä",
    // [Auto-translated] "Min"
    min: "Min.",
    // [Auto-translated] "Max"
    max: "Maks.",
    // [Auto-translated] "Avg"
    avg: "Keskiarvo",
    searchMode: {
      // [Auto-translated] "Contains"
      contains: "Sisältää",
      // [Auto-translated] "Starts with"
      startsWith: "Alkaa"
    },
    backgroundImageFit: {
      // [Auto-translated] "Auto"
      auto: "Automaattinen",
      // [Auto-translated] "Cover"
      cover: "Peittää",
      // [Auto-translated] "Contain"
      contain: "Sisältää",
      // [Auto-translated] "Stretch"
      fill: "Venyy",
      // [Auto-translated] "Tile"
      tile: "Laatta"
    },
    backgroundImageAttachment: {
      // [Auto-translated] "Fixed"
      fixed: "Kiinteä",
      // [Auto-translated] "Scroll"
      scroll: "Vieritetty"
    },
    headerView: {
      // "Basic"
      basic: "Perus",
      // [Auto-translated] "Advanced"
      advanced: "Edistynyt"
    },
    inheritWidthFrom: {
      // [Auto-translated] "Same as survey"
      survey: "Sama kuin kyselyssä",
      // [Auto-translated] "Same as container"
      container: "Sama kuin kontti"
    },
    backgroundColorSwitch: {
      // [Auto-translated] "None"
      none: "Ei lainkaan",
      // [Auto-translated] "Accent color"
      accentColor: "Korostusväri",
      // [Auto-translated] "Custom"
      custom: "Kustomoitu"
    },
    colorPalette: {
      // [Auto-translated] "Light"
      light: "Vaalea",
      // [Auto-translated] "Dark"
      dark: "Tumma"
    },
    isPanelless: {
      // "Default"
      "false": "Paneelit",
      // [Auto-translated] "Without Panels"
      "true": "Ilman paneeleja"
    },
    progressBarInheritWidthFrom: {
      // [Auto-translated] "Same as survey"
      survey: "Sama kuin kyselyssä",
      // [Auto-translated] "Same as container"
      container: "Sama kuin kontti"
    },
    toolbarVisibility: {
      // [Auto-translated] "Always"
      always: "Aina",
      // [Auto-translated] "When the editor has focus"
      onFocus: "Kun editorilla on fokus",
      // [Auto-translated] "When text is selected"
      onTextSelection: "Kun teksti on valittu",
      // [Auto-translated] "Never (keyboard shortcuts only)"
      never: "Ei koskaan (vain pikanäppäimet)"
    },
    showKeyboardHints: {
      // [Auto-translated] "Inherit"
      auto: "Perity",
      // [Auto-translated] "Hide"
      "false": "Piiloudu",
      // [Auto-translated] "Show"
      "true": "Ohjelma"
    }
  },
  // Regions of the "Regional Formats" category. Unlike survey languages, a region can be
  regionLocales: {
    // [Auto-translated] "Arabic"
    ar: "Arabia",
    // [Auto-translated] "Bulgarian"
    bg: "Bulgaria",
    // [Auto-translated] "Catalan"
    ca: "Katalaani",
    // [Auto-translated] "Czech"
    cs: "Tšekki",
    // [Auto-translated] "Welsh"
    cy: "Kymri (Wales)",
    // [Auto-translated] "Danish"
    da: "Tanska",
    // [Auto-translated] "German"
    de: "Saksa",
    // [Auto-translated] "Greek"
    el: "Kreikka",
    // [Auto-translated] "English"
    en: "Englanti",
    // [Auto-translated] "English (Australia)"
    "en-AU": "Englanti (Australia)",
    // [Auto-translated] "English (Canada)"
    "en-CA": "Englanti (Kanada)",
    // [Auto-translated] "English (United Kingdom)"
    "en-GB": "Englanti (Yhdistynyt kuningaskunta)",
    // [Auto-translated] "English (Ireland)"
    "en-IE": "Englanti (Irlanti)",
    // [Auto-translated] "English (India)"
    "en-IN": "Englanti (Intia)",
    // [Auto-translated] "English (New Zealand)"
    "en-NZ": "Englanti (Uusi-Seelanti)",
    // [Auto-translated] "English (South Africa)"
    "en-ZA": "Englanti (Etelä-Afrikka)",
    // [Auto-translated] "Spanish"
    es: "Espanja",
    // [Auto-translated] "Estonian"
    et: "Viro",
    // [Auto-translated] "Basque"
    eu: "Baski",
    // [Auto-translated] "Persian"
    fa: "Persia",
    // [Auto-translated] "Finnish"
    fi: "Suomi",
    // [Auto-translated] "Filipino"
    fil: "Filippiini",
    // [Auto-translated] "French"
    fr: "Ranska",
    // [Auto-translated] "French (Canada)"
    "fr-CA": "Ranska (Kanada)",
    // [Auto-translated] "French (Switzerland)"
    "fr-CH": "Ranska (Sveitsi)",
    // [Auto-translated] "Hebrew"
    he: "Heprea",
    // [Auto-translated] "Hindi"
    hi: "Hindi",
    // [Auto-translated] "Croatian"
    hr: "Kroaatti",
    // [Auto-translated] "Haitian Creole"
    ht: "Haitin kieli",
    // [Auto-translated] "Hungarian"
    hu: "Unkari",
    // [Auto-translated] "Indonesian"
    id: "Indonesia",
    // [Auto-translated] "Icelandic"
    is: "Islanti",
    // [Auto-translated] "Italian"
    it: "Italia",
    // [Auto-translated] "Japanese"
    ja: "Japani",
    // [Auto-translated] "Georgian"
    ka: "Georgia",
    // [Auto-translated] "Kazakh"
    kk: "Kazakki",
    // [Auto-translated] "Korean"
    ko: "Korea",
    // [Auto-translated] "Lithuanian"
    lt: "Liettua",
    // [Auto-translated] "Latvian"
    lv: "Latvia",
    // [Auto-translated] "Macedonian"
    mk: "Makedonialainen",
    // [Auto-translated] "Burmese"
    mm: "Burmalainen",
    // [Auto-translated] "Malay"
    ms: "Malaiji",
    // [Auto-translated] "Dutch"
    nl: "Hollanti",
    // [Auto-translated] "Dutch (Belgium)"
    "nl-BE": "Hollanti (Belgia)",
    // [Auto-translated] "Norwegian"
    no: "Norja",
    // [Auto-translated] "Polish"
    pl: "Puola",
    // [Auto-translated] "Portuguese"
    pt: "Portugali",
    // [Auto-translated] "Portuguese (Brazil)"
    "pt-BR": "Portugali (Brasilia)",
    // [Auto-translated] "Romanian"
    ro: "Romania",
    // [Auto-translated] "Russian"
    ru: "Venäjä",
    // [Auto-translated] "Slovak"
    sk: "Slovakki",
    // [Auto-translated] "Slovenian"
    sl: "Sloveeni",
    // [Auto-translated] "Serbian"
    sr: "Serbia",
    // [Auto-translated] "Swedish"
    sv: "Ruotsi",
    // [Auto-translated] "Swahili"
    sw: "Suahili",
    // [Auto-translated] "Telugu"
    tel: "Telugu",
    // [Auto-translated] "Tajik"
    tg: "Tadžikiksi",
    // [Auto-translated] "Thai"
    th: "Thai",
    // [Auto-translated] "Turkish"
    tr: "Turkki",
    // [Auto-translated] "Ukrainian"
    uk: "Ukraina",
    // [Auto-translated] "Urdu"
    ur: "Urdu",
    // [Auto-translated] "Vietnamese"
    vi: "Vietnam",
    // [Auto-translated] "Chinese"
    zh: "Kiina",
    // [Auto-translated] "Chinese (Simplified)"
    "zh-CN": "Kiina (yksinkertaistettu)",
    // [Auto-translated] "Chinese (Traditional)"
    "zh-TW": "Kiina (perinteinen)"
  },
  // Operators
  op: {
    // "Empty"
    empty: "on tyhjä",
    // "Not empty"
    notempty: "ei ole tyhjä",
    // "Equals"
    equal: "yhtä suuri kuin",
    // "Does not equal"
    notequal: "ei ole yhtä suuri kuin",
    // "Contains"
    contains: "sisältää",
    // "Does not contain"
    notcontains: "ei sisällä",
    // "Any of"
    anyof: "mikä tahansa",
    // [Auto-translated] "None of"
    noneof: "Ei mitään",
    // "All of"
    allof: "kaikki",
    // "Greater than"
    greater: "suurempi",
    // "Less than"
    less: "vähemmän",
    // "Greater than or equal to"
    greaterorequal: "suurempi tai yhtä suuri kuin",
    // "Less than or equal to"
    lessorequal: "vähemmän tai yhtä suuri kuin",
    // [Auto-translated] "and"
    and: "ja",
    // [Auto-translated] "or"
    or: "tai"
  },
  // Preview (Survey)
  ts: {
    // "Select the page to test it"
    selectPage: "Valitse sivu testataksesi sitä:",
    // "Show invisible elements"
    showInvisibleElements: "Näytä näkymätön elementti",
    // [Auto-translated] "Hide invisible elements"
    hideInvisibleElements: "Piilota näkymättömät elementit",
    // [Auto-translated] "Previous"
    prevPage: "Edellinen",
    // [Auto-translated] "Next"
    nextPage: "Seuraava"
  },
  validators: {
    // "Answer count"
    answercountvalidator: "vastausten määrä",
    // "Email"
    emailvalidator: "sähköposti",
    // "Expression"
    expressionvalidator: "lauseke",
    // "Number"
    numericvalidator: "lukumääräinen",
    // "Regex"
    regexvalidator: "säännöllinen lauseke",
    // "Text"
    textvalidator: "teksti"
  },
  triggers: {
    // "Complete survey"
    completetrigger: "valmis kysely",
    // "Set answer"
    setvaluetrigger: "aseta arvo",
    // "Copy answer"
    copyvaluetrigger: "kopioi arvo",
    // "Skip to question"
    skiptrigger: "siirry kysymykseen",
    // "Run expression"
    runexpressiontrigger: "suorita lauseke",
    // "change visibility (deprecated)"
    visibletrigger: "muuta näkyvyyttä (vanhentunut)"
  },
  peplaceholder: {
    regionalformat: {
      // [Auto-translated] "Same as survey language"
      locale: "Sama kuin kyselykieli"
    },
    patternmask: {
      // "Ex.: +1(999)-999-99-99"
      pattern: "Esimerkki: +1(999)-999-99-99"
    },
    datetimemask: {
      // "Ex.: mm/dd/yyyy HH:MM:ss"
      pattern: "Esimerkki: kk/pp/v"
    },
    panelbase: {
      // [Auto-translated] "Ex.: 200px"
      questionTitleWidth: "Esimerkki: 200px"
    },
    panellayoutcolumn: {
      // "Ex.: 30%"
      effectiveWidth: "Esimerkki: 30 %",
      // "Ex.: 200px"
      questionTitleWidth: "Esimerkki: 200px"
    }
  },
  pehelp: {
    panel: {
      // "A panel ID that is not visible to respondents."
      name: "Paneelin tunnus, joka ei näy vastaajille.",
      // [Auto-translated] "Type a panel subtitle."
      description: "Kirjoita paneelin tekstitys.",
      // "Use the magic wand icon to set a conditional rule that determines panel visibility."
      visibleIf: "Käytä taikasauvakuvaketta asettaaksesi ehdollisen säännön, joka määrittää paneelin näkyvyyden.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the panel."
      enableIf: "Määritä taikasauvakuvakkeen avulla ehdollinen sääntö, joka poistaa paneelin vain luku -tilan käytöstä.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "Määritä taikasauvakuvakkeen avulla ehdollinen sääntö, joka estää kyselyn lähettämisen, ellei vähintään yhteen sisäkkäiseen kysymykseen ole vastausta.",
      // [Auto-translated] "Applies to all questions within this panel. When set to \"Hidden\", it also hides question descriptions. If you want to override this setting, define title alignment rules for individual questions. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default). "
      questionTitleLocation: "Koskee kaikkia tämän paneelin kysymyksiä. Kun asetuksena on \"Piilotettu\", se piilottaa myös kysymysten kuvaukset. Jos haluat ohittaa tämän asetuksen, määritä otsikon tasaussäännöt yksittäisille kysymyksille. \"Peri\" -vaihtoehto käyttää sivutason (jos määritetty) tai kyselytason asetusta (\"Top\" oletuksena). ",
      // [Auto-translated] "Sets consistent width for question titles when they are aligned to the left of their question boxes. Accepts CSS values (px, %, in, pt, etc.)."
      questionTitleWidth: "Määrittää kysymysten otsikoiden tasaisen leveyden, kun ne tasataan kysymysruutujen vasemmalle puolelle. Hyväksyy CSS-arvot (px, %, in, pt jne.).",
      // "Sets the location of an error message in relation to all questions within the panel. The \"Inherit\" option applies the page-level (if set) or survey-level setting."
      questionErrorLocation: "Määrittää virhesanoman sijainnin suhteessa kaikkiin paneelin kysymyksiin. Peri-vaihtoehto käyttää sivutason (jos määritetty) tai kyselytason asetusta.",
      // [Auto-translated] "Keeps the original order of questions or randomizes them. The \"Inherit\" option applies the page-level (if set) or survey-level setting."
      questionOrder: "Säilyttää kysymysten alkuperäisen järjestyksen tai satunnaistaa ne. \"Peri\" -vaihtoehto käyttää sivutason (jos määritetty) tai kyselytason asetusta.",
      // "Repositions the panel to the end of a selected page."
      page: "Siirtää paneelin valitun sivun loppuun.",
      // [Auto-translated] "Adds space or margin between the panel content and the left border of the panel box."
      innerIndent: "Lisää tilaa tai reunuksen paneelin sisällön ja paneeliruudun vasemman reunan väliin.",
      // "Unselect to display the panel in one line with the previous question or panel. The setting doesn't apply if the panel is the first element in your form."
      startWithNewLine: "Poista valinta, jos haluat näyttää paneelin yhdellä rivillä edellisen kysymyksen tai paneelin kanssa. Asetusta ei käytetä, jos paneeli on lomakkeen ensimmäinen elementti.",
      // "Choose from: \"Expanded\" - the panel is displayed in full and can be collapsed; \"Collapsed\" - the panel displays only the title and description and can be expanded; \"Locked\" - the panel is displayed in full and cannot be collapsed."
      state: "Valitse seuraavista: \"Laajennettu\" - paneeli näytetään kokonaisuudessaan ja se voidaan kutistaa; \"Tiivistetty\" - paneeli näyttää vain otsikon ja kuvauksen ja sitä voidaan laajentaa; \"Lukittu\" - paneeli näkyy kokonaisuudessaan eikä sitä voi kutistaa.",
      // [Auto-translated] "Sets the width of the panel in proportion to other survey elements in the same line. Accepts CSS values (px, %, in, pt, etc.)."
      width: "Määrittää paneelin leveyden suhteessa muihin saman rivin mittauselementteihin. Hyväksyy CSS-arvot (px, %, in, pt jne.).",
      // [Auto-translated] "Assigns numbers to questions nested within this panel."
      showQuestionNumbers: "Määrittää numerot tässä paneelissa sisäkkäisille kysymyksille.",
      // [Auto-translated] "Specifies how many columns this panel spans within the grid layout."
      effectiveColSpan: "Määrittää, kuinka monta saraketta tämä paneeli kattaa ruudukkoasettelussa.",
      // [Auto-translated] "This table lets you configure each grid column within the panel. It automatically sets the width percentage for each column based on the maximum number of elements in a row. To customize the grid layout, manually adjust these values and define the title width for all questions in each column."
      gridLayoutColumns: "Tämän taulukon avulla voit määrittää paneelin jokaisen ruudukkosarakkeen. Se määrittää automaattisesti kunkin sarakkeen leveysprosentin rivin elementtien enimmäismäärän perusteella. Jos haluat mukauttaa ruudukon asettelua, säädä näitä arvoja manuaalisesti ja määritä otsikon leveys kunkin sarakkeen kaikille kysymyksille.",
      // [Auto-translated] "Specifies how questions inside this panel appear when they are read-only. \"Read-Only\" displays the questions with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the parent panel, page, or survey (\"Read-Only\" by default)."
      readOnlyMode: "Määrittelee, miltä kysymykset tässä paneelissa näyttävät, kun ne ovat vain luku -tilassa. \"Vain luku\" näyttää kysymykset niiden tavallisilla syöteohjauksilla, mutta muokkaus on pois päältä. \"Näkymä\" näyttää vastaukset tekstinä tai muina ei-vuorovaikutteisina elementteinä. \"Peri\" käyttää vanhemman paneelin, sivun tai kyselyn tilaa (\"Vain luku\" oletuksena)."
    },
    paneldynamic: {
      // "A panel ID that is not visible to respondents."
      name: "Paneelin tunnus, joka ei näy vastaajille.",
      // "Type a panel subtitle."
      description: "Kirjoita paneelin tekstitys.",
      // "Use the magic wand icon to set a conditional rule that determines panel visibility."
      visibleIf: "Käytä taikasauvakuvaketta asettaaksesi ehdollisen säännön, joka määrittää paneelin näkyvyyden.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the panel."
      enableIf: "Määritä taikasauvakuvakkeen avulla ehdollinen sääntö, joka poistaa paneelin vain luku -tilan käytöstä.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "Määritä taikasauvakuvakkeen avulla ehdollinen sääntö, joka estää kyselyn lähettämisen, ellei vähintään yhteen sisäkkäiseen kysymykseen ole vastausta.",
      // "Applies to all questions within this dynamic panel. If you want to override this setting, define title alignment rules for individual questions. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default)."
      templateQuestionTitleLocation: "Koskee kaikkia tämän paneelin kysymyksiä. Jos haluat ohittaa tämän asetuksen, määritä otsikon tasaussäännöt yksittäisille kysymyksille. Peri-vaihtoehto käyttää sivutason (jos määritetty) tai kyselytason asetusta (\"Ylin\" oletuksena).",
      // "Sets consistent width for question titles when they are aligned to the left of their question boxes. Accepts CSS values (px, %, in, pt, etc.)."
      templateQuestionTitleWidth: "Määrittää kysymysotsikoille yhtenäisen leveyden, kun ne on tasattu kysymysruutujen vasemmalle puolelle. Hyväksyy CSS-arvot (px, %, in, pt jne.).",
      // "Sets the location of an error message in relation to a question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default)."
      templateErrorLocation: "Määrittää virhesanoman sijainnin suhteessa kysymykseen, jonka syöte on virheellinen. Valitse seuraavista: \"Top\" - virheteksti sijoitetaan kysymysruudun yläosaan; \"Pohja\" - virheteksti sijoitetaan kysymysruudun alaosaan. Peri-vaihtoehto käyttää sivutason (jos määritetty) tai kyselytason asetusta (\"Ylin\" oletuksena).",
      // "Sets the location of an error message in relation to all questions within the panel. The \"Inherit\" option applies the page-level (if set) or survey-level setting."
      errorLocation: "Määrittää virhesanoman sijainnin suhteessa kaikkiin paneelin kysymyksiin. Peri-vaihtoehto käyttää sivutason (jos määritetty) tai kyselytason asetusta.",
      // "Repositions the panel to the end of a selected page."
      page: "Siirtää paneelin valitun sivun loppuun.",
      // [Auto-translated] "Adds space or margin between the panel content and the left border of the panel box."
      indent: "Lisää tilaa tai marginaalia paneelin sisällön ja paneeliruudun vasemman reunan väliin.",
      // "Unselect to display the panel in one line with the previous question or panel. The setting doesn't apply if the panel is the first element in your form."
      startWithNewLine: "Poista valinta, jos haluat näyttää paneelin yhdellä rivillä edellisen kysymyksen tai paneelin kanssa. Asetusta ei käytetä, jos paneeli on lomakkeen ensimmäinen elementti.",
      // "Choose from: \"Expanded\" - the panel is displayed in full and can be collapsed; \"Collapsed\" - the panel displays only the title and description and can be expanded; \"Locked\" - the panel is displayed in full and cannot be collapsed."
      state: "Valitse seuraavista: \"Laajennettu\" - paneeli näytetään kokonaisuudessaan ja se voidaan kutistaa; \"Tiivistetty\" - paneeli näyttää vain otsikon ja kuvauksen ja sitä voidaan laajentaa; \"Lukittu\" - paneeli näkyy kokonaisuudessaan eikä sitä voi kutistaa.",
      // "Sets the width of the panel in proportion to other survey elements in the same line. Accepts CSS values (px, %, in, pt, etc.)."
      width: "Asettaa paneelin leveyden suhteessa muihin saman rivin mittauselementteihin. Hyväksyy CSS-arvot (px, %, in, pt jne.).",
      // "Type in a template for entry titles. Use {panelIndex} for the entry's general position and {visiblePanelIndex} for its order among visible entries. Insert these placeholders into the pattern to add automatic numbering."
      templateTitle: "Kirjoita malli dynaamisten paneelien otsikoille. Käytä {panelIndex} paneelin yleistä sijaintia ja {visiblePanelIndex} sen järjestystä näkyvien paneelien joukossa. Lisää nämä paikkamerkit kuvioon lisätäksesi automaattisen numeroinnin.",
      // [Auto-translated] "A fallback text for entry titles that applies when the entry title pattern doesn't produce a meaningful value. Use {panelIndex} for the entry's general position and {visiblePanelIndex} for its order among visible entries."
      templateTitlePlaceholder: "Varateksti merkintäotsikoille, joka koskee silloin, kun merkintäotsikon malli ei tuota merkityksellistä arvoa. Käytä {panelIndex} merkinnän yleiseen sijaintiin ja {visiblePanelIndex} sen järjestykseen näkyvien merkintöjen välillä.",
      // "Type in a template for tab titles. Use {panelIndex} for an entry's general position and {visiblePanelIndex} for its order among visible entries. Insert these placeholders into the pattern to add automatic numbering."
      templateTabTitle: "Kirjoita välilehtien otsikoiden malli. Käytä {panelIndex} paneelin yleistä sijaintia ja {visiblePanelIndex} sen järjestystä näkyvien paneelien joukossa. Lisää nämä paikkamerkit kuvioon lisätäksesi automaattisen numeroinnin.",
      // "A fallback text for tab titles that applies when the tab title pattern doesn't produce a meaningful value."
      tabTitlePlaceholder: "Välilehtien otsikoiden varateksti, jota käytetään, kun välilehden otsikkomalli ei tuota merkityksellistä arvoa.",
      // "This setting allows you to control the visibility of individual entries within the dynamic panel. Use the `{panel}` placeholder to reference the current entry in your expression."
      templateVisibleIf: "Tämän asetuksen avulla voit hallita yksittäisten paneelien näkyvyyttä dynaamisessa paneelissa. {panel}-paikkamerkin avulla voit viitata lausekkeen nykyiseen paneeliin.",
      // "This setting is automatically inherited by all questions within this dynamic panel. If you want to override this setting, define title alignment rules for individual questions. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default)."
      titleLocation: "Tämä asetus periytyy automaattisesti kaikkiin tämän paneelin kysymyksiin. Jos haluat ohittaa tämän asetuksen, määritä otsikon tasaussäännöt yksittäisille kysymyksille. Peri-vaihtoehto käyttää sivutason (jos määritetty) tai kyselytason asetusta (\"Ylin\" oletuksena).",
      // "The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Under the panel title\" by default)."
      descriptionLocation: "\"Peri\" -vaihtoehto käyttää sivutason (jos määritetty) tai kyselytason asetusta (\"Paneelin otsikon alla\" oletuksena).",
      // "Defines the position of a newly added entry. By default, new entries are added to the end. Select \"Next\" to insert a new entry after the current one."
      newPanelPosition: "Määrittää juuri lisätyn paneelin sijainnin. Oletuksena uudet paneelit lisätään loppuun. Valitse \"Seuraava\" lisätäksesi uuden paneelin nykyisen jälkeen.",
      // [Auto-translated] "Duplicates answers from the last entry and assigns them to the next added entry."
      copyDefaultValueFromLastEntry: "Kopioi vastaukset viimeisestä merkinnästä ja liittää ne seuraavaan lisättyyn merkintään.",
      // "Reference a question name to require a user to provide a unique response for this question in each entry."
      keyName: "Viittaa kysymyksen nimeen, jos haluat edellyttää, että käyttäjä antaa yksilöllisen vastauksen tähän kysymykseen kussakin paneelissa.",
      // [Auto-translated] "Triggers a confirmation prompt before removing an entry."
      confirmDelete: "Käynnistää vahvistuskehotteen ennen merkinnän poistamista.",
      // [Auto-translated] "Specify an expression that calculates the number of entries. This expression overrides the \"Initial number of entries\" setting and is reevaluated whenever the values it references change. The result is limited by the \"Minimum number of entries\" and \"Maximum number of entries\" settings. While this expression is set, respondents cannot add or remove entries manually."
      panelCountExpression: "Määritä lauseke, joka laskee merkintöjen määrän. Tämä lauseke ohittaa \"Alkuperäinen merkintöjen määrä\" -asetuksen ja sitä arvioidaan uudelleen aina, kun viittaavat arvot muuttuvat. Tulos on rajoitettu \"Vähimmäismäärä merkintöjä\" ja \"Suurin määrä merkintöjä\" -asetuksilla. Kun tämä lauseke on asetettu, vastaajat eivät voi lisätä tai poistaa merkintöjä manuaalisesti.",
      // [Auto-translated] "Specifies the number of entries displayed on each page of the panel. `0` disables pagination and displays all entries."
      pageSize: "Määrittää, kuinka monta merkintää näytetään jokaisella paneelin sivulla. '0' poistaa sivuttamisen käytöstä ja näyttää kaikki merkinnät.",
      // [Auto-translated] "Allows respondents to sort entries using the sort bar."
      allowSort: "Sallii vastaajien lajitella merkintöjä lajittelupalkin avulla.",
      // [Auto-translated] "Defines the initial entry order. Respondents can change it if sorting is allowed. When sorting by multiple questions, each question sorts entries within the order established by the preceding question. Drag questions to change their priority."
      sortCriteria: "Määrittelee alkuperäisen merkintäjärjestyksen. Vastaajat voivat muuttaa sitä, jos lajittelu on sallittua. Kun lajitellaan useamman kysymyksen mukaan, jokainen kysymys lajittelee merkinnät edellisen kysymyksen määrittelemässä järjestyksessä. Vedä kysymyksiä muuttaaksesi niiden prioriteettia.",
      // [Auto-translated] "Assigns numbers to questions nested within the dynamic panel."
      showQuestionNumbers: "Määrittää numerot kysymyksiin, jotka on sisäkkäin dynaamisessa paneelissa."
    },
    matrixdynamic: {
      // [Auto-translated] "Allows respondents to sort rows by clicking column headers or using the sort bar."
      allowSort: "Antaa vastaajille mahdollisuuden lajitella rivejä klikkaamalla sarakeotsikoita tai käyttämällä lajittelupalkkia.",
      // [Auto-translated] "Defines the initial row order. Respondents can change it if sorting is allowed. When sorting by multiple columns, each column sorts rows within the order established by the preceding column. Drag columns to change their priority."
      sortCriteria: "Määrittelee alkuperäisen rivijärjestyksen. Vastaajat voivat muuttaa sitä, jos lajittelu on sallittua. Kun lajitellaan useamman sarakkeen mukaan, jokainen sarake lajittelee rivit edellisen sarakkeen asettaman järjestyksen mukaisesti. Vedä sarakkeita muuttaaksesi niiden prioriteettia.",
      // [Auto-translated] "\"Auto\" displays the sort bar only when the matrix has no sortable column headers: the headers are hidden, the matrix uses the mobile layout, or rows are transposed to columns. \"Always\" displays the sort bar even when sortable column headers are visible."
      showSortBar: "\"Auto\" näyttää lajittelupalkin vain, kun matriisissa ei ole lajiteltavia sarakeotsikoita: otsikot ovat piilotettuja, matriisi käyttää mobiiliasettelua tai rivit siirretään sarakkeisiin. \"Aina\" näyttää lajittelupalkin, vaikka lajitteltavat sarakkeen otsikot näkyisivät.",
      // [Auto-translated] "Specify an expression that calculates the number of rows. This expression overrides the \"Initial number of rows\" setting and is reevaluated whenever the values it references change. The result is limited by the \"Minimum number of rows\" and \"Maximum number of rows\" settings. While this expression is set, respondents cannot add or remove rows manually."
      rowCountExpression: "Määritä lauseke, joka laskee rivien määrän. Tämä lauseke ohittaa \"Alkuperäinen rivien määrä\" -asetuksen ja arvioidaan uudelleen aina, kun viittaamat arvot muuttuvat. Tulos on rajoitettu asetuksilla \"Minimimäärä rivejä\" ja \"Suurin määrä rivejä\". Vaikka tämä lauseke on asetettu, vastaajat eivät voi lisätä tai poistaa rivejä manuaalisesti.",
      // [Auto-translated] "Triggers a confirmation prompt before removing a row."
      confirmDelete: "Käynnistää vahvistuskehotteen ennen rivin poistamista.",
      // [Auto-translated] "Automatically expands the detail section when a new row is added to the matrix."
      detailPanelShowOnAdding: "Laajentaa tieto-osan automaattisesti, kun matriisiin lisätään uusi rivi."
    },
    // [Auto-translated] "Specifies the number of rows displayed on each page of the matrix. `0` disables pagination and displays all rows."
    pageSize: "Määrittää, kuinka monta riviä näytetään jokaisella matriisin sivulla. '0' poistaa sivuttamisen käytöstä ja näyttää kaikki rivit.",
    // [Auto-translated] "Specifies how many fields a respondent can sort by at once."
    maxSortLevel: "Määrittelee, kuinka monen kentän mukaan vastaaja voi lajitella yhtä aikaa.",
    // "Duplicates answers from the last row and assigns them to the next added dynamic row."
    copyDefaultValueFromLastEntry: "Monistaa vastaukset viimeiseltä riviltä ja määrittää ne seuraavalle lisätylle dynaamiselle riville.",
    // [Auto-translated] "This setting allows you to assign a default answer value based on an expression. The expression can include basic calculations - `{q1_id} + {q2_id}`, Boolean expressions, such as `{age} > 60`, and functions: `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc. The value determined by this expression serves as the initial default value that can be overridden by a respondent's manual input."
    defaultValueExpression: "Tämän asetuksen avulla voit määrittää oletusarvoisen vastausarvon lausekkeen perusteella. Lauseke voi sisältää peruslaskutoimituksia - '{q1_id} + {q2_id}', totuusarvolausekkeita, kuten '{age} > 60', ja funktioita: 'iif()', 'today()', 'age()', 'min()', 'max()', 'avg()' jne. Tämän lausekkeen määrittämä arvo toimii alkuperäisenä oletusarvona, jonka vastaajan manuaalinen syöttö voi ohittaa.",
    // "Use the magic wand icon to set a conditional rule that determines when a respondent's input is reset to the value based on the \"Default value expression\" or \"Set value expression\" or to the \"Default answer\" value (if either is set)."
    resetValueIf: "Käytä taikasauvakuvaketta asettaaksesi ehdollisen säännön, joka määrittää, milloin vastaajan syöte palautetaan arvoon \"Oletusarvolauseke\" tai \"Aseta arvolauseke\" tai \"Oletusvastaus\" -arvoon (jos jompikumpi on asetettu).",
    // "Use the magic wand icon to set a conditional rule that determines when to run the \"Set value expression\" and dynamically assign the resulting value as a response."
    setValueIf: "Käytä taikasauvakuvaketta asettaaksesi ehdollisen säännön, joka määrittää, milloin \"Aseta arvolauseke\" suoritetaan, ja määritä tuloksena oleva arvo dynaamisesti vastauksena.",
    // "Specify an expression that defines the value to be set when the conditions in the \"Set value if\" rule are met. The expression can include basic calculations - `{q1_id} + {q2_id}`, Boolean expressions, such as `{age} > 60`, and functions: `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc. The value determined by this expression can be overridden by a respondent's manual input."
    setValueExpression: "Määritä lauseke, joka määrittää arvon, joka määritetään, kun Aseta arvo jos -säännön ehdot täyttyvät. Lauseke voi sisältää peruslaskutoimituksia - '{q1_id} + {q2_id}', totuusarvolausekkeita, kuten '{age} > 60', ja funktioita: 'iif()', 'today()', 'age()', 'min()', 'max()', 'avg()' jne. Tämän lausekkeen määrittämä arvo voidaan ohittaa vastaajan manuaalisella syötöllä.",
    // "Survey Creator allows you to manually adjust the inline widths of form elements to control the layout. If this doesn't produce the desired outcome, you can enable the grid layout, which structures form elements using a column-based system. To configure layout columns, select a page or panel and use the \"Question Settings\" → \"Grid columns\" table. To adjust how many columns a question spans, select it and set the desired value in the \"Layout\" → \"Column span\" field."
    gridLayoutEnabled: "Survey Creatorin avulla voit manuaalisesti säätää lomake-elementtien sisäisiä leveyksiä asettelun hallitsemiseksi. Jos tämä ei tuota toivottua tulosta, voit ottaa käyttöön ruudukkoasettelun, joka jäsentää elementtejä sarakepohjaisen järjestelmän avulla. Määritä asettelusarakkeet valitsemalla sivu tai paneeli ja käyttämällä \"Kysymysasetukset\" → \"Ruudukkosarakkeet\" -taulukkoa. Jos haluat säätää, kuinka monta saraketta kysymys kattaa, valitse se ja aseta haluamasi arvo \"Asettelu\" → \"Sarakeväli\" -kenttään.",
    question: {
      // "A question ID that is not visible to respondents."
      name: "Kysymystunnus, joka ei näy vastaajille.",
      // "Type a question subtitle."
      description: "Kirjoita kysymyksen alaotsikko.",
      // "Use the magic wand icon to set a conditional rule that determines question visibility."
      visibleIf: "Käytä taikasauvakuvaketta asettaaksesi ehdollisen säännön, joka määrittää kysymyksen näkyvyyden.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the question."
      enableIf: "Määritä taikasauvakuvakkeen avulla ehdollinen sääntö, joka poistaa kysymyksen vain luku -tilan käytöstä.",
      // "Use the magic wand icon to set a conditional rule that prevents survey advancing or submission unless the question received an answer."
      requiredIf: "Määritä taikasauvakuvakkeen avulla ehdollinen sääntö, joka estää kyselyn etenemisen tai lähettämisen, ellei kysymykseen ole vastattu.",
      // [Auto-translated] "Unselect to display the question in one line with the previous question or panel. The setting doesn't apply if the question is the first element in your form."
      startWithNewLine: "Poista valinta, jos haluat näyttää kysymyksen yhdellä rivillä edellisen kysymyksen tai paneelin kanssa. Asetusta ei käytetä, jos kysymys on lomakkeen ensimmäinen elementti.",
      // "Repositions the question to the end of a selected page."
      page: "Sijoittaa kysymyksen uudelleen valitun sivun loppuun.",
      // "Choose from: \"Expanded\" - the question box is displayed in full and can be collapsed; \"Collapsed\" - the question box displays only the title and description and can be expanded; \"Locked\" - the question box is displayed in full and cannot be collapsed."
      state: "Valitse seuraavista: \"Laajennettu\" - kysymysruutu näytetään kokonaisuudessaan ja se voidaan kutistaa; \"Tiivistetty\" - kysymysruutu näyttää vain otsikon ja kuvauksen ja sitä voidaan laajentaa; \"Lukittu\" - kysymysruutu näkyy kokonaisuudessaan eikä sitä voi kutistaa.",
      // "Overrides title alignment rules defined on a panel, page, or survey level. When set to \"Hidden\", it also hides question descriptions. The \"Inherit\" option applies any higher-level settings (if set) or survey-level setting (\"Top\" by default)."
      titleLocation: "Ohittaa paneeli-, sivu- tai kyselytasolla määritetyt otsikon tasaussäännöt. \"Peri\"-vaihtoehto käyttää kaikkia ylemmän tason asetuksia (jos määritetty) tai kyselytason asetuksia (\"Ylin\" oletuksena).",
      // "The \"Inherit\" option applies the survey-level setting (\"Under the question title\" by default)."
      descriptionLocation: "\"Peri\"-vaihtoehto käyttää kyselytason asetusta (\"Kysymyksen otsikon alla\" oletuksena).",
      // "Sets the location of an error message in relation to the question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box. The \"Inherit\" option applies the survey-level setting (\"Top\" by default)."
      errorLocation: "Määrittää virhesanoman sijainnin suhteessa kysymykseen, jonka syöte on virheellinen. Valitse seuraavista: \"Top\" - virheteksti sijoitetaan kysymysruudun yläosaan; \"Pohja\" - virheteksti sijoitetaan kysymysruudun alaosaan. \"Peri\"-vaihtoehto käyttää kyselytason asetusta (\"Ylin\" oletuksena).",
      // "Adds space or margin between the question content and the left border of the question box."
      indent: "Lisää välilyönnin tai reunuksen kysymyksen sisällön ja kysymysruudun vasemman reunan väliin.",
      // "Sets the width of the question in proportion to other survey elements in the same line. Accepts CSS values (px, %, in, pt, etc.)."
      width: "Määrittää kysymyksen leveyden suhteessa saman rivin muihin kyselyelementteihin. Hyväksyy CSS-arvot (px, %, in, pt jne.).",
      // "Choose from: \"On lost focus\" - the value is updated when the input field loses focus; \"While typing\" - the value is updated in real-time, as users are typing. The \"Inherit\" option applies the survey-level setting (\"On lost focus\" by default)."
      textUpdateMode: "Valitse seuraavista: \"Kadonneessa tarkennuksessa\" - arvo päivitetään, kun syöttökenttä menettää tarkennuksen; \"Kirjoitettaessa\" - arvo päivitetään reaaliajassa, kun käyttäjät kirjoittavat. \"Peri\"-vaihtoehto käyttää kyselytason asetusta (\"Oletusarvoisesti menetetty kohdistus\").",
      // [Auto-translated] "You can use any web service as a data source for multiple-choice questions. To populate choice values, enter the URL of the service providing the data."
      url: "Voit käyttää mitä tahansa verkkopalvelua tietolähteenä monivalintakysymyksissä. Voit täyttää valinta-arvot antamalla tiedot tarjoavan palvelun URL-osoitteen.",
      // [Auto-translated] "A comparison operation used to filter the drop-down list."
      searchMode: "Vertailutoiminto, jota käytetään avattavan luettelon suodattamiseen.",
      // [Auto-translated] "Long texts in choice options will automatically generate line breaks to fit within the drop-down menu. Unselect if you want the texts to clip."
      textWrapEnabled: "Valintavaihtoehtojen pitkät tekstit luovat automaattisesti rivinvaihdot, jotka mahtuvat avattavaan valikkoon. Poista valinta, jos haluat leikata tekstit.",
      // [Auto-translated] "Specifies how many columns this question spans within the grid layout."
      effectiveColSpan: "Määrittää, kuinka monta saraketta tämä kysymys kattaa ruudukkoasettelussa.",
      // [Auto-translated] "Specifies how the question appears when it is read-only. \"Read-Only\" displays the question with its usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the parent panel, page, or survey (\"Read-Only\" by default)."
      readOnlyMode: "Määrittelee, miltä kysymys näyttää, kun se on vain luku -tilassa. \"Vain luku\" näyttää kysymyksen tavallisilla syöteohjauksillaan, mutta muokkaus on pois päältä. \"View\" näyttää vastaukset tekstinä tai muina ei-interaktiivisena elementtinä. \"Inherit\" käyttää vanhemman paneelin, sivun tai kyselyn tilaa (\"Vain luku\" oletuksena).",
      // [Auto-translated] "Displays hints for available keyboard actions below this question. The \"Inherit\" option applies the survey-level setting."
      showKeyboardHints: "Näyttää vihjeet saatavilla olevista näppäimistötoiminnoista tämän kysymyksen alapuolella. \"Inherit\"-vaihtoehto soveltaa kyselytason asetusta."
    },
    surveyvalidator: {
      // "Use the magic wand icon to define when the question's value is considered valid."
      expression: "Käytä taikasauvakuvaketta määrittääksesi, milloin kysymyksen arvoa pidetään kelvollisena",
      // [Auto-translated] "Errors block progress until resolved. Warnings highlight issues but allow to continue. Informational notes offer additional context or neutral guidance. When using warnings or informational notes, we recommend enabling immediate validation: \"Survey\" → \"Validation\" → \"Run validation\" → \"After an answer has changed\"."
      notificationType: "Virheet estävät edistymisen, kunnes ne on ratkaistu. Varoitukset korostavat ongelmia, mutta antavat jatkaa. Tiedotusmuistiinpanot tarjoavat lisäkontekstia tai neutraalia ohjausta. Kun käytät varoituksia tai informatiivisia huomautuksia, suosittelemme ottamaan käyttöön välittömän vahvistuksen: \"Kysely\" → \"Vahvistus\" → \"Suorita vahvistus\" → \"Kun vastaus on muuttunut\"."
    },
    signaturepad: {
      // "Sets the width of the displayed signature area and the resulting image."
      signatureWidth: "Määrittää näytettävän allekirjoitusalueen ja tuloksena olevan kuvan leveyden.",
      // "Sets the height of the displayed signature area and the resulting image."
      signatureHeight: "Määrittää näytettävän allekirjoitusalueen ja tuloksena olevan kuvan korkeuden.",
      // "Select if you want the signature area to fill all available space within the question box while maintaining the default 3:2 aspect ratio. When custom width and height values are set, the setting will keep the aspect ratio of these dimensions."
      signatureAutoScaleEnabled: "Valitse tämä, jos haluat, että allekirjoitusalue täyttää kaiken kysymysruudussa käytettävissä olevan tilan säilyttäen oletusarvoisen 3:2-kuvasuhteen. Kun mukautetut leveys- ja korkeusarvot on määritetty, asetus säilyttää näiden mittojen kuvasuhteen."
    },
    file: {
      // "Specifies the display height of uploaded images in the preview and the actual height of images taken with the camera. In single file upload mode, the display height is limited by the preview area; in multiple file upload mode, it is limited by the thumbnail area."
      imageHeight: "Määrittää ladattujen kuvien näyttökorkeuden esikatselussa ja kameralla otettujen kuvien todellisen korkeuden. Yhden tiedoston lataustilassa esikatselualue rajoittaa näytön korkeutta. Usean tiedoston lataustilassa sitä rajoittaa pikkukuva-alue.",
      // "Specifies the display width of uploaded images in the preview and the actual width of images taken with the camera. In single file upload mode, the display width is limited by the preview area; in multiple file upload mode, it is limited by the thumbnail area."
      imageWidth: "Määrittää ladattujen kuvien näyttöleveyden esikatselussa ja kameralla otettujen kuvien todellisen leveyden. Yhden tiedoston lataustilassa esikatselualue rajoittaa näytön leveyttä. Usean tiedoston lataustilassa sitä rajoittaa pikkukuva-alue.",
      // [Auto-translated] "Displays thumbnail previews for uploaded files when possible. Unselect if you want to show file icons instead."
      allowImagesPreview: "Näyttää ladattujen tiedostojen pikkukuvien esikatselut, kun mahdollista. Poista valinta, jos haluat näyttää tiedostokuvakkeet sen sijaan.",
      // [Auto-translated] "Triggers a prompt asking to confirm the file deletion."
      confirmDelete: "Se käynnistää kehotteen, jossa pyydetään vahvistamaan tiedoston poisto."
    },
    image: {
      // "The \"Auto\" option automatically determines the suitable mode for display - Image, Video, or YouTube - based on the source URL provided."
      contentMode: "\"Auto\" -vaihtoehto määrittää automaattisesti sopivan näyttötilan - Kuva, Video tai YouTube - annetun lähde-URL-osoitteen perusteella."
    },
    imagepicker: {
      // [Auto-translated] "Overrides the minimum and maximum height values."
      imageHeight: "Ohittaa vähimmäis- ja enimmäiskorkeusarvot.",
      // [Auto-translated] "Overrides the minimum and maximum width values."
      imageWidth: "Ohittaa vähimmäis- ja enimmäisleveysarvot.",
      // [Auto-translated] "\"Value\" serves as an item ID used in conditional rules; \"Text\" is displayed to respondents."
      choices: "\"Arvo\" toimii ehdollisissa säännöissä käytettävänä nimiketunnuksena; \"Teksti\" näytetään vastaajille.",
      // "Choose between \"Image\" and \"Video\" to set the content mode of the media selector. If \"Image\" is selected, ensure that all options provided are image files in the following formats: JPEG, GIF, PNG, APNG, SVG, BMP, ICO. Similarly, if \"Video\" is selected, ensure that all options are direct links to video files in the following formats: MP4, MOV, WMV, FLV, AVI, MKV. Please note that YouTube links are not supported for video options."
      contentMode: "Valitse \"Kuva\" tai \"Video\" asettaaksesi mediavalitsimen sisältötilan. Jos \"Kuva\" on valittuna, varmista, että kaikki annetut vaihtoehdot ovat kuvatiedostoja seuraavissa muodoissa: JPEG, GIF, PNG, APNG, SVG, BMP, ICO. Samoin, jos \"Video\" on valittuna, varmista, että kaikki vaihtoehdot ovat suoria linkkejä videotiedostoihin seuraavissa muodoissa: MP4, MOV, WMV, FLV, AVI, MKV. Huomaa, että YouTube-linkkejä ei tueta videoasetuksissa."
    },
    comment: {
      // [Auto-translated] "Sets the number of displayed lines in the input field. If the input takes up more lines, the scroll bar will appear."
      rows: "Määrittää syöttökentässä näytettävien rivien määrän. Jos syöttö vie enemmän rivejä, vierityspalkki tulee näkyviin."
    },
    // survey templates
    survey: {
      // "Select if you want to prevent respondents from filling out your survey."
      readOnly: "Valitse tämä, jos haluat estää vastaajia vastaamasta kyselyyn.",
      // [Auto-translated] "Specifies how read-only questions appear, including on the preview page. \"Read-Only\" (default) displays questions with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements."
      readOnlyMode: "Määrittelee, miten vain luku -kysymykset näyttävät, myös esikatselusivulla. \"Vain luku -tilassa\" (oletus) näyttää kysymykset tavallisilla syöteohjauksillaan, mutta muokkauksen vuoksi pois käytöstä. \"Näytä\" näyttää vastaukset tekstinä tai muina ei-interaktiivisena elementtinä.",
      // "Sets the location of the progress bar. The \"Auto\" value displays the progress bar above or below the survey header."
      progressBarLocation: "Määrittää edistymispalkin sijainnin. \"Auto\"-arvo näyttää edistymispalkin kyselyn otsikon ylä- tai alapuolella."
    },
    filter: {
      // [Auto-translated] "Select a Multi-Select Matrix or Dynamic Matrix to filter its rows, or a Dynamic Panel to filter its entries."
      targetQuestion: "Valitse monivalintamatriisi tai dynaaminen matriisi suodatetaksesi sen rivejä, tai Dynaaminen paneeli suodattaaksesi sen merkinnät.",
      // [Auto-translated] "When you select a question under **Question to filter**, Survey Creator adds its visible matrix columns or panel questions as filter fields. Remove fields to exclude them from filtering and search. You can also add fields based on hidden columns or questions."
      fields: "Kun valitset kysymyksen kohdasta **Suodatettava kysymys**, Survey Creator lisää näkyvät matriisisarakkeet tai paneelikysymykset suodatinkenttinä. Poista kenttiä, jotta ne suljetaan pois suodatuksesta ja hausta. Voit myös lisätä kenttiä piilotettujen sarakkeiden tai kysymysten perusteella.",
      // [Auto-translated] "The preset applied when the survey starts."
      defaultPreset: "Esiasetus otetaan käyttöön kyselyn alkaessa.",
      // [Auto-translated] "The search bar looks for matches in the selected fields. Leave empty to search in all available fields."
      searchFields: "Hakupalkki etsii osumia valituista kentistä. Jätä tyhjäksi etsiäksesi kaikista käytettävissä olevista kentistä."
    },
    filterpreset: {
      // [Auto-translated] "Use field names in curly brackets, for example: {price} < 20 and {category} anyof ['Beverages']."
      expression: "Käytä kenttien nimiä kiharoissa sulkeissa, esimerkiksi: {price} < 20 ja {category} jokin ['Juomat']."
    },
    filterfield: {
      // [Auto-translated] "Select the operators users can apply when filtering by this field. Leave empty to offer all operators supported by the field type."
      operators: "Valitse operaattorit, joita käyttäjät voivat käyttää suodattaessaan tämän kentän perusteella. Jätä tyhjäksi tarjotaksesi kaikki kenttätyypin tukemat operaattorit."
    },
    matrixdropdowncolumn: {
      // "A column ID that is not visible to respondents."
      name: "Sarakkeen tunnus, joka ei näy vastaajille.",
      // "When enabled for a column, a respondent is required to provide a unique response for each question within this column."
      isUnique: "Kun sarake on otettu käyttöön, vastaajan on annettava yksilöllinen vastaus jokaiseen tämän sarakkeen kysymykseen.",
      // "Sets the number of displayed lines in the input field. If the input takes up more lines, the scroll bar will appear."
      rows: "Määrittää syöttökentässä näytettävien rivien määrän. Jos tulo vie enemmän rivejä, vierityspalkki tulee näkyviin.",
      // "Use the magic wand icon to set a conditional rule that determines column visibility."
      visibleIf: "Määritä taikasauvakuvakkeen avulla ehdollinen sääntö, joka määrittää sarakkeen näkyvyyden.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the column."
      enableIf: "Määritä taikasauvakuvakkeen avulla ehdollinen sääntö, joka poistaa sarakkeen vain luku -tilan käytöstä.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "Määritä taikasauvakuvakkeen avulla ehdollinen sääntö, joka estää kyselyn lähettämisen, ellei vähintään yhteen sisäkkäiseen kysymykseen ole vastausta.",
      // "When selected, creates an individual column for each choice option."
      showInMultipleColumns: "Kun tämä asetus on valittuna, kullekin vaihtoehdolle luodaan oma sarake.",
      // [Auto-translated] "Arranges choice options in a multi-column layout. When set to 0, the options are displayed in a single line. When set to -1, the actual value is inherited from the \"Nested column count\" property of the parent matrix."
      colCount: "Järjestää valintavaihtoehdot monisarakkeiseen asetteluun. Kun asetuksena on 0, vaihtoehdot näkyvät yhdellä rivillä. Kun arvoksi on määritetty -1, todellinen arvo periytyy päämatriisin Sisäkkäisten sarakkeiden määrä -ominaisuudesta.",
      // [Auto-translated] "Specifies how cells in this column appear when they are read-only. \"Read-Only\" displays the cells with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the matrix or survey (\"Read-Only\" by default)."
      readOnlyMode: "Määrittelee, miltä tämän sarakkeen solut näyttävät, kun ne ovat vain luku -tilassa. \"Vain luku\" näyttää solut, joissa on tavalliset syötteenohjaimet, mutta ne on pois päältä muokkauksen vuoksi. \"View\" näyttää vastaukset tekstinä tai muina ei-interaktiivisena elementtinä. \"Inherit\" käyttää matriisin tai kyselyn tilaa (\"Read-only\" oletuksena)."
    },
    slider: {
      // "The lowest number that users can select."
      min: "Pienin luku, jonka käyttäjät voivat valita.",
      // "The highest number that users can select."
      max: "Suurin luku, jonka käyttäjät voivat valita.",
      // "The interval between selectable scale values. For example, a step of 5 will allow users to select 0, 5, 10, etc."
      step: "Valittavissa olevien asteikkoarvojen välinen aikaväli. Esimerkiksi vaihe 5 antaa käyttäjille mahdollisuuden valita 0, 5, 10 jne.",
      // "The minimum distance between the slider thumbs a user can set."
      minRangeLength: "Liukusäätimen peukaoiden välinen vähimmäisetäisyys, jonka käyttäjä voi asettaa.",
      // "The maximum distance between the slider thumbs a user can set."
      maxRangeLength: "Käyttäjän asettamien liukusäätimien peukaloiden välinen enimmäisetäisyys.",
      // "Specifies how many scale labels to generate. A value of -1 means the number is calculated automatically based on the Min value and Max value."
      labelCount: "Määrittää, kuinka monta asteikon otsikkoa luodaan. Arvo -1 tarkoittaa, että luku lasketaan automaattisesti minimi- ja maksimiarvojen perusteella.",
      // "Use `{0}` as a placeholder for the actual value."
      labelFormat: "Käytä \"{0}\" todellisen arvon paikkamerkkinä.",
      // "Allows you to define custom labels at specific values and optionally assign corresponding text to them (e.g., 0 = \"Poor\", 100 = \"Excellent\")."
      customLabels: "Voit määrittää mukautettuja otsikoita tietyillä arvoilla ja halutessasi määrittää niille vastaavan tekstin (esim. 0 = \"Huono\", 100 = \"Erinomainen\").",
      // "Use `{0}` as a placeholder for the actual value."
      tooltipFormat: "Käytä \"{0}\" todellisen arvon paikkamerkkinä.",
      // "Allows users to move one thumb past the other."
      allowSwap: "Antaa käyttäjien siirtää peukalon toisen ohi.",
      // [Auto-translated] "Displays a button that clears the selected slider value and sets it to undefined."
      allowClear: "Näyttää painikkeen, joka tyhjentää valitun liukusäätimen arvon ja asettaa sen määrittämättömäksi.",
      // "Defines the slider's minimum value dynamically using an expression. Supports basic calculations (e.g, `{q1_id} + {q2_id}`), Boolean logic (e.g., `{age} > 60`), and functions like `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, and more."
      minValueExpression: "Määrittää liukusäätimen vähimmäisarvon dynaamisesti lausekkeen avulla. Tukee peruslaskutoimituksia (esim. '{q1_id} + {q2_id}'), Boolen logiikkaa (esim. '{age} > 60') ja funktioita, kuten 'iif()', 'today()', 'age()', 'min()', 'max()', 'avg()' ja paljon muuta.",
      // "Defines the slider's maximum value dynamically using an expression. Supports basic calculations (e.g, `{q1_id} + {q2_id}`), Boolean logic (e.g., `{age} > 60`), and functions like `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, and more."
      maxValueExpression: "Määrittää liukusäätimen enimmäisarvon dynaamisesti lausekkeen avulla. Tukee peruslaskutoimituksia (esim. '{q1_id} + {q2_id}'), Boolen logiikkaa (esim. '{age} > 60') ja funktioita, kuten 'iif()', 'today()', 'age()', 'min()', 'max()', 'avg()' ja paljon muuta."
    },
    // [Auto-translated] "Makes this choice exclusive. When selected by a user, it will automatically deselect all other options in the question."
    isExclusive: "Tekee tästä valinnasta eksklusiivisen. Kun käyttäjä valitsee sen, se poistaa automaattisesti kaikkien muiden kysymyksen vaihtoehtojen valinnan.",
    matrixcolumn: {
      // [Auto-translated] "Makes checkboxes in this column exclusive. When selected by a user, they will automatically deselect all other checkboxes in the same row."
      isExclusive: "Tekee tämän sarakkeen valintaruuduista eksklusiivisia. Kun käyttäjä valitsee sen, hän poistaa automaattisesti kaikkien muiden saman rivin valintaruutujen valinnan."
    },
    // [Auto-translated] "Select if uppercase and lowercase letters in the regular expression must be treated as equivalent."
    caseInsensitive: "Valitse, onko säännöllisen lausekkeen isoja ja pieniä kirjaimia käsiteltävä vastaavina.",
    // "Choose from: \"Static\" - sets a fixed width; \"Responsive\" - makes the survey occupy the full width of the screen; \"Auto\" - applies either of the two depending on the question types used."
    widthMode: "Valitse seuraavista: \"Staattinen\" - asettaa kiinteän leveyden; \"Reagoiva\" - tekee kyselystä koko näytön leveyden; \"Auto\" - soveltaa jompaakumpaa näistä kahdesta riippuen käytetyistä kysymystyypeistä.",
    // [Auto-translated] "Assign a unique cookie value for your survey. The cookie will be set in a respondent's browser upon survey completion to prevent repetitive survey submissions."
    cookieName: "Määritä kyselyllesi yksilöllinen evästearvo. Eväste asetetaan vastaajan selaimeen kyselyn päätyttyä, jotta kyselyyn ei lähetetä toistuvia.",
    // [Auto-translated] "Paste an image link (no size limits) or click the folder icon to browse a file from your computer (up to 64KB)."
    logo: "Liitä kuvalinkki (ei kokorajoituksia) tai napsauta kansiokuvaketta selataksesi tiedostoa tietokoneeltasi (enintään 64 kt).",
    // [Auto-translated] "Sets a logo width in CSS units (px, %, in, pt, etc.)."
    logoWidth: "Määrittää logon leveyden CSS-yksiköissä (px, %, in, pt jne.).",
    // [Auto-translated] "Sets a logo height in CSS units (px, %, in, pt, etc.)."
    logoHeight: "Asettaa logon korkeuden CSS-yksiköinä (px, %, in, pt jne.).",
    // "Choose from: \"None\" - image maintains its original size; \"Contain\" - image is resized to fit while maintaining its aspect ratio; \"Cover\" - image fills the entire box while maintaining its aspect ratio; \"Fill\" - image is stretched to fill the box without maintaining its aspect ratio."
    logoFit: "Valitse seuraavista: \"Ei mitään\" - kuva säilyttää alkuperäisen kokonsa; \"Sisältää\" - kuvan kokoa muutetaan sopivaksi säilyttäen samalla kuvasuhteensa; \"Kansi\" - kuva täyttää koko laatikon säilyttäen samalla kuvasuhteensa; \"Täytä\" - kuva venytetään täyttämään laatikko säilyttämättä sen kuvasuhdetta.",
    // [Auto-translated] "Select if you want the survey to auto-advance to the next page once a respondent has answered all questions on the current page. This feature won't apply if the last question on the page is open-ended or allows multiple answers."
    autoAdvanceEnabled: "Valitse tämä, jos haluat, että kysely siirtyy automaattisesti seuraavalle sivulle, kun vastaaja on vastannut kaikkiin nykyisen sivun kysymyksiin. Tätä ominaisuutta ei käytetä, jos sivun viimeinen kysymys on avoin tai sallii useita vastauksia.",
    // [Auto-translated] "Select if you want the survey to complete automatically after a respondent answers all questions."
    autoAdvanceAllowComplete: "Valitse, haluatko kyselyn täyttyvän automaattisesti, kun vastaaja on vastannut kaikkiin kysymyksiin.",
    // [Auto-translated] "Sets the visibility of navigation buttons on a page."
    showNavigationButtons: "Määrittää navigointipainikkeiden näkyvyyden sivulla.",
    // [Auto-translated] "Sets the location of navigation buttons on a page."
    navigationButtonsLocation: "Määrittää navigointipainikkeiden sijainnin sivulla.",
    // [Auto-translated] "Enable the preview page with all or answered questions only."
    showPreviewBeforeComplete: "Ota esikatselusivu käyttöön vain kaikilla kysymyksillä tai vastatuilla kysymyksillä.",
    // [Auto-translated] "Adds the preview page as the last step to the table of contents and to the progress bar of the \"Completed pages\" type."
    showPreviewInNavigation: "Lisää esikatselusivun sisällysluettelon viimeisenä vaiheena ja \"Valmiit sivut\" -tyypin etenemispalkkiin.",
    // "Applies to all questions within the survey. This setting can be overridden by title alignment rules at lower levels: panel, page, or question. A lower-level setting will override those on a higher level."
    questionTitleLocation: "Koskee kaikkia kyselyn kysymyksiä. Tämä asetus voidaan ohittaa otsikon tasaussäännöillä alemmilla tasoilla: paneeli, sivu tai kysymys. Alemman tason asetus ohittaa korkeammalla tasolla olevat.",
    // [Auto-translated] "A symbol or a sequence of symbols indicating that an answer is required."
    requiredMark: "Symboli tai symbolisarja, joka osoittaa, että vastaus vaaditaan.",
    // [Auto-translated] "Enter a number or letter with which you want to start numbering."
    questionStartIndex: "Kirjoita numero tai kirjain, jolla haluat aloittaa numeroinnin.",
    // "Sets the location of an error message in relation to the question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box."
    questionErrorLocation: "Määrittää virhesanoman sijainnin suhteessa kysymykseen, jonka syöte on virheellinen. Valitse seuraavista: \"Top\" - virheteksti sijoitetaan kysymysruudun yläosaan; \"Pohja\" - virheteksti sijoitetaan kysymysruudun alaosaan.",
    // [Auto-translated] "Select if you want the first input field on each page ready for text entry."
    autoFocusFirstQuestion: "Valitse tämä, jos haluat, että kunkin sivun ensimmäinen syöttökenttä on valmis tekstinsyöttöä varten.",
    // [Auto-translated] "Displays letters (A, B, C, ...) next to choices in Radio Button Group, Checkboxes, and Image Picker questions. Respondents can select choices by pressing the corresponding letter keys. You can override this setting for individual questions."
    choiceShortcutsEnabled: "Näyttää kirjaimet (A, B, C, ...) vaihtoehtojen vieressä Radio Button Groupissa, Valintaruuduissa ja Kuvanvalitsijan kysymyksissä. Vastaajat voivat valita vaihtoehtoja painamalla vastaavia kirjainnäppäimiä. Voit ohittaa tämän asetuksen yksittäisille kysymyksille.",
    checkboxbase: {
      // [Auto-translated] "Displays letters (A, B, C, ...) next to choices and lets respondents select them by pressing the corresponding letter keys. The \"Inherit\" option uses the survey-level setting."
      choiceShortcutsEnabled: "Näyttää kirjaimet (A, B, C, ...) vaihtoehtojen vieressä ja antaa vastaajien valita ne painamalla vastaavia kirjainnäppäimiä. \"Peritä\"-vaihtoehto käyttää kyselytason asetusta."
    },
    // [Auto-translated] "Displays hints for available keyboard actions below questions. You can override this setting for individual questions."
    showKeyboardHints: "Näyttää vihjeet saatavilla olevista näppäimistötoiminnoista kysymysten alla. Voit ohittaa tämän asetuksen yksittäisille kysymyksille.",
    // "Keeps the original order of questions or randomizes them. The effect of this setting is only visible in the Preview tab."
    questionOrder: "Säilyttää kysymysten alkuperäisen järjestyksen tai satunnaistaa ne. Tämän asetuksen vaikutus näkyy vain Esikatselu-välilehdessä.",
    // [Auto-translated] "For text entry questions only."
    maxTextLength: "Vain tekstinsyöttökysymykset.",
    // [Auto-translated] "For question comments only."
    maxCommentLength: "Vain kysymysten kommentit.",
    // [Auto-translated] "Sets the number of displayed lines in text areas for question comments. If the input takes up more lines, the scroll bar appears."
    commentAreaRows: "Määrittää kysymyskommenttien tekstialueilla näytettävien rivien määrän. Jos syöttö vie enemmän rivejä, vierityspalkki tulee näkyviin.",
    // [Auto-translated] "Select if you want question comments and Long Text questions to auto-grow in height based on the entered text length."
    autoGrowComment: "Valitse tämä, jos haluat, että kysymysten kommentit ja pitkät tekstit -kysymykset kasvavat automaattisesti syötetyn tekstin pituuden perusteella.",
    // [Auto-translated] "For question comments and Long Text questions only."
    allowResizeComment: "Vain kysymyskommentit ja pitkän tekstin kysymykset.",
    // [Auto-translated] "Custom variables serve as intermediate or auxiliary variables used in form calculations. They take respondent inputs as source values. Each custom variable has a unique name and an expression it's based on."
    calculatedValues: "Mukautetut muuttujat toimivat väli- tai apumuuttujina, joita käytetään lomakelaskelmissa. He ottavat vastaajan syötteet lähdearvoina. Jokaisella mukautetulla muuttujalla on yksilöllinen nimi ja lauseke, johon se perustuu.",
    // [Auto-translated] "Select if you wish the calculated value of the expression to be saved along with survey results."
    includeIntoResult: "Valitse tämä, jos haluat, että lausekkeen laskettu arvo tallennetaan yhdessä kyselyn tulosten kanssa.",
    // [Auto-translated] "When selected, the value stays empty until the respondent completes the survey. Leave this setting off if the value needs to update as answers change, or if a condition, trigger, or other expression uses it during the survey."
    calculateOnComplete: "Kun arvo on valittu, se pysyy tyhjänä, kunnes vastaaja suorittaa kyselyn. Jätä tämä asetus pois päältä, jos arvoa täytyy päivittää vastausten muuttuessa tai jos ehto, laukaisin tai muu lauseke käyttää sitä kyselyn aikana.",
    // "A trigger is an event or condition that is based on an expression. Once the expression is evaluated to \"true\", a trigger sets off an action. Such an action can optionally have a target question it affects."
    triggers: "Käynnistin on tapahtuma tai ehto, joka perustuu lausekkeeseen. Kun lausekkeen arvoksi on arvioitu \"tosi\", käynnistin käynnistää toiminnon. Tällaisella toiminnalla voi valinnaisesti olla kohdekysymys, johon se vaikuttaa.",
    // [Auto-translated] "Choose whether or not to clear values for questions hidden by conditional logic and when to do it."
    clearInvisibleValues: "Valitse, tyhjennetäänkö ehdollisen logiikan piilottamien kysymysten arvot ja milloin se tehdään.",
    // "Choose from: \"On lost focus\" - the value is updated when the input field loses focus; \"While typing\" - the value is updated in real-time, as users are typing."
    textUpdateMode: "Valitse seuraavista: \"Kadonneessa tarkennuksessa\" - arvo päivitetään, kun syöttökenttä menettää tarkennuksen; \"Kirjoitettaessa\" - arvo päivitetään reaaliajassa, kun käyttäjät kirjoittavat.",
    // [Auto-translated] "The left value serves as a column ID used in conditional rules, the right value is displayed to respondents."
    columns: "Vasen arvo toimii ehdollisissa säännöissä käytettynä saraketunnuksena, oikea arvo näkyy vastaajille.",
    // "The left value serves as a row ID used in conditional rules, the right value is displayed to respondents."
    rows: "Vasen arvo toimii rivitunnuksena, jota käytetään ehdollisissa säännöissä, oikea arvo näytetään vastaajille.",
    // [Auto-translated] "Accepts CSS values (px, %, in, pt, etc.)."
    columnMinWidth: "Hyväksyy CSS-arvot (px, %, in, pt jne.).",
    // [Auto-translated] "Accepts CSS values (px, %, in, pt, etc.)."
    rowTitleWidth: "Hyväksyy CSS-arvot (px, %, in, pt jne.).",
    // [Auto-translated] "Visible only if at least one column displays total values set with \"Aggregation method\" or \"Total value expression\"."
    totalText: "Näkyy vain, jos vähintään yhdessä sarakkeessa näkyvät kokonaisarvot, jotka on määritetty \"Koostemenetelmällä\" tai \"Kokonaisarvon lausekkeella\".",
    // "Sets the location of an error message in relation to a cell with invalid input. The \"Inherit\" option applies the setting from the \"Error message alignment\" property."
    cellErrorLocation: "Määrittää virhesanoman sijainnin suhteessa soluun, jonka syöte on virheellinen. \"Peri\" -vaihtoehto käyttää asetusta \"Virheilmoituksen kohdistus\" -ominaisuudesta.",
    // "Sets the location of error messages for questions nested in detail sections. The \"Inherit\" option applies the setting from the \"Error message alignment\" property."
    detailErrorLocation: "Määrittää tieto-osiin sisältyvien kysymysten virhesanomien sijainnin. \"Peri\" -vaihtoehto käyttää asetusta \"Virheilmoituksen kohdistus\" -ominaisuudesta.",
    // "When the \"Prevent duplicate responses\" property is enabled, a respondent attempting to submit a duplicate entry will receive the following error message."
    keyDuplicationError: "Kun Estä päällekkäiset vastaukset -ominaisuus on käytössä, vastaaja, joka yrittää lähettää merkinnän kaksoiskappaleen, saa seuraavan virhesanoman.",
    matrixdropdown: {
      // [Auto-translated] "When the \"Prevent duplicate responses\" property is enabled for a matrix column, a respondent attempting to submit a duplicate entry will receive the following error message."
      keyDuplicationError: "Kun \"Estä päällekkäiset vastaukset\" -ominaisuus on otettu käyttöön matriisisarakkeessa, vastaaja, joka yrittää lähettää päällekkäisen merkinnän, saa seuraavan virhesanoman."
    },
    // [Auto-translated] "Allows you to calculate total values based on an expression. The expression can include basic calculations (`{q1_id} + {q2_id}`), Boolean expressions (`{age} > 60`) and functions ('iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc.)."
    totalExpression: "Voit laskea kokonaisarvot lausekkeen perusteella. Lauseke voi sisältää peruslaskutoimituksia ('{q1_id} + {q2_id}'), totuusarvolausekkeita ('{age} > 60') ja funktioita ('iif()', 'today()', 'age()', 'min()', 'max()', 'avg()' jne.).",
    // "Reference a column ID to require a user to provide a unique response for each question within the specified column."
    keyName: "Jos määritetty sarake sisältää samat arvot, kysely heittää \"Ei-yksilöllinen avainarvo\" -virheen.",
    // "Type a subtitle."
    description: "Kirjoita tekstitys.",
    // [Auto-translated] "Choose a language to begin creating your survey. To add a translation, switch to a new language and translate the original text here or in the Translations tab."
    locale: "Aloita kyselyn luominen valitsemalla kieli. Jos haluat lisätä käännöksen, vaihda uuteen kieleen ja käännä alkuperäinen teksti täällä tai Käännökset-välilehdessä.",
    // "Sets the location of a detail section in relation to a row. Choose from: \"None\" - no detail section is added; \"Under the row\" - a detail section is placed under each row of the matrix; \"Under the row, display one detail section only\" - a detail section is displayed under a single row only, the remaining sections are collapsed."
    detailPanelMode: "Määrittää tieto-osan sijainnin suhteessa riviin. Valitse seuraavista: \"Ei mitään\" - laajennusta ei lisätä; \"Rivin alla\" - matriisin jokaisen rivin alle sijoitetaan rivilaajennus; \"Näytä rivin alla vain yhden rivin laajennus\" - laajennus näkyy vain yhden rivin alla, loput rivilaajennukset kutistetaan.",
    // "Choose from: \"None\" - image maintains its original size; \"Contain\" - image is resized to fit while maintaining its aspect ratio; \"Cover\" - image fills the entire box while maintaining its aspect ratio; \"Fill\" - image is stretched to fill the box without maintaining its aspect ratio."
    imageFit: "Valitse seuraavista: \"Ei mitään\" - kuva säilyttää alkuperäisen kokonsa; \"Sisältää\" - kuvan kokoa muutetaan sopivaksi säilyttäen samalla kuvasuhteensa; \"Kansi\" - kuva täyttää koko laatikon säilyttäen samalla kuvasuhteensa; \"Täytä\" - kuva venytetään täyttämään laatikko säilyttämättä sen kuvasuhdetta.",
    // "The \"Inherit\" option applies a survey-level setting (\"Disabled\" by default)."
    autoGrow: "Lisää vähitellen syöttökentän korkeutta, kun tietoja syötetään. Ohittaa \"Syöttökentän korkeus (viivoina)\" -asetuksen.",
    // [Auto-translated] "The \"Inherit\" option applies a survey-level setting (\"Enabled\" by default)."
    allowResize: "\"Peri\" -vaihtoehto käyttää kyselytason asetusta (\"Käytössä\" oletuksena).",
    // [Auto-translated] "A time interval in seconds after which the survey auto-advances to the \"Thank You\" page. When set to 0, counts the time spent on the survey."
    timeLimit: "Aikaväli sekunteina, jonka jälkeen kysely siirtyy automaattisesti \"Kiitos\"-sivulle. Kun arvoksi on määritetty 0, laskee kyselyyn käytetyn ajan.",
    // [Auto-translated] "A time interval in seconds after which the survey auto-advances to the next page. Hides the \"Previous\" navigation button. When set to 0, counts the time spent on the current page."
    timeLimitPerPage: "Aikaväli sekunteina, jonka jälkeen kysely siirtyy automaattisesti seuraavalle sivulle. Piilottaa \"Edellinen\"-navigointipainikkeen. Kun arvoksi on määritetty 0, laskee nykyisellä sivulla vietetyn ajan.",
    // [Auto-translated] "Enable this option to trigger validation when a user focuses on an empty input field and then leaves it without making any changes."
    validateVisitedEmptyFields: "Ota tämä asetus käyttöön, jos haluat käynnistää vahvistuksen, kun käyttäjä keskittyy tyhjään syöttökenttään ja poistuu siitä tekemättä muutoksia.",
    page: {
      // "A page ID that is not visible to respondents."
      name: "Sivun tunnus, joka ei näy vastaajille.",
      // "Type a page subtitle."
      description: "Kirjoita sivun alaotsikko.",
      // "A caption displayed on a navigation button in the progress bar or table of contents (TOC). If you leave this field empty, the navigation button will use the page title or page name. To enable the progress bar or TOC, go to \"Survey\" → \"Navigation\"."
      navigationTitle: "Kuvateksti, joka näkyy edistymispalkin tai sisällysluettelon siirtymispainikkeessa. Jos jätät tämän kentän tyhjäksi, navigointipainike käyttää sivun otsikkoa tai nimeä. Ota edistymispalkki tai sisällysluettelo käyttöön siirtymällä kohtaan \"Kysely\" → \"Navigointi\".",
      // "A time interval in seconds after which the survey auto-advances to the next page. Hides the \"Previous\" navigation button. When set to 0, counts the time spent on the current page."
      timeLimit: "Sekunteina ilmaistu aikaväli, jonka jälkeen kysely siirtyy automaattisesti seuraavalle sivulle.",
      // "Use the magic wand icon to set a conditional rule that determines page visibility."
      visibleIf: "Käytä taikasauvakuvaketta asettaaksesi ehdollisen säännön, joka määrittää sivun näkyvyyden.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the page."
      enableIf: "Määritä taikasauvakuvakkeen avulla ehdollinen sääntö, joka poistaa sivun vain luku -tilan käytöstä.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "Määritä taikasauvakuvakkeen avulla ehdollinen sääntö, joka estää kyselyn lähettämisen, ellei vähintään yhteen sisäkkäiseen kysymykseen ole vastausta.",
      // "Applies to all questions within this page. When set to \"Hidden\", it also hides question descriptions. If you want to override this setting, define title alignment rules for individual questions or panels. The \"Inherit\" option applies the survey-level setting (\"Top\" by default)."
      questionTitleLocation: "Koskee kaikkia tämän sivun kysymyksiä. Jos haluat ohittaa tämän asetuksen, määritä otsikon tasaussäännöt yksittäisille kysymyksille tai paneeleille. \"Peri\"-vaihtoehto käyttää kyselytason asetusta (\"Ylin\" oletuksena).",
      // [Auto-translated] "Sets consistent width for question titles when they are aligned to the left of their question boxes. Accepts CSS values (px, %, in, pt, etc.)."
      questionTitleWidth: "Määrittää kysymysten otsikoiden tasaisen leveyden, kun ne tasataan kysymysruutujen vasemmalle puolelle. Hyväksyy CSS-arvot (px, %, in, pt jne.).",
      // "Sets the location of an error message in relation to the question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box. The \"Inherit\" option applies the survey-level setting (\"Top\" by default)."
      questionErrorLocation: "Määrittää virhesanoman sijainnin suhteessa kysymykseen, jonka syöte on virheellinen. Valitse seuraavista: \"Top\" - virheteksti sijoitetaan kysymysruudun yläosaan; \"Pohja\" - virheteksti sijoitetaan kysymysruudun alaosaan. \"Peri\"-vaihtoehto käyttää kyselytason asetusta (\"Ylin\" oletuksena).",
      // "Keeps the original order of questions or randomizes them. The \"Inherit\" option applies the survey-level setting (\"Original\" by default). The effect of this setting is only visible in the Preview tab."
      questionOrder: "Säilyttää kysymysten alkuperäisen järjestyksen tai satunnaistaa ne. \"Peri\" -vaihtoehto käyttää kyselytason asetusta (\"Alkuperäinen\" oletuksena). Tämän asetuksen vaikutus näkyy vain Esikatselu-välilehdessä.",
      // "Sets the visibility of navigation buttons on the page. The \"Inherit\" option applies the survey-level setting, which defaults to \"Visible\"."
      showNavigationButtons: "Määrittää navigointipainikkeiden näkyvyyden sivulla. \"Peri\" -vaihtoehto käyttää kyselytason asetusta, jonka oletusarvo on \"Näkyvä\".",
      // [Auto-translated] "This table lets you configure each grid column on the page. It automatically sets the width percentage for each column based on the maximum number of elements in a row. To customize the grid layout, manually adjust these values and define the title width for all questions in each column."
      gridLayoutColumns: "Tämän taulukon avulla voit määrittää sivun jokaisen ruudukkosarakkeen. Se määrittää automaattisesti kunkin sarakkeen leveysprosentin rivin elementtien enimmäismäärän perusteella. Jos haluat mukauttaa ruudukon asettelua, säädä näitä arvoja manuaalisesti ja määritä otsikon leveys kunkin sarakkeen kaikille kysymyksille.",
      // [Auto-translated] "Specifies how questions on this page appear when they are read-only. \"Read-Only\" displays the questions with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the survey (\"Read-Only\" by default)."
      readOnlyMode: "Määrittelee, miltä kysymykset tällä sivulla näyttävät, kun ne ovat vain luku -tilassa. \"Vain luku -tilassa\" näyttää kysymykset niiden tavanomaisilla syöttöohjauksilla, mutta ne on poistettu käytöstä muokkauksen vuoksi. \"Näytä\" näyttää vastaukset tekstinä tai muina ei-interaktiivisena elementtinä. \"Inherit\" käyttää kyselylle asetettua tilaa (\"Vain luku\" oletuksena)."
    },
    // [Auto-translated] "Sets the location of a timer on a page."
    timerLocation: "Määrittää ajastimen sijainnin sivulla.",
    // "Choose from: \"Locked\" - users cannot expand or collapse entries; \"Collapse all\" - all entries start in a collapsed state; \"Expand all\" - all entries start in an expanded state; \"First expanded\" - only the first entry is initially expanded. Applies if \"Entry display mode\" is set to \"List\" and the \"Entry title pattern\" property is specified."
    panelsState: "Valitse seuraavista: \"Lukittu\" - käyttäjät eivät voi laajentaa tai kutistaa paneeleja; \"Kutista kaikki\" - kaikki paneelit alkavat romahtaneessa tilassa; \"Laajenna kaikki\" - kaikki paneelit alkavat laajennetussa tilassa; \"Ensimmäinen laajennettu\" - vain ensimmäistä paneelia laajennetaan aluksi.",
    // [Auto-translated] "Enter a shared property name within the array of objects that contains the image or video file URLs you want to display in the choice list."
    imageLinkName: "Kirjoita jaetun ominaisuuden nimi objektiryhmään, joka sisältää valintaluettelossa näytettävät kuvan tai videotiedoston URL-osoitteet.",
    // "The left value serves as an item ID used in conditional rules, the right value is displayed to respondents."
    choices: "Vasen arvo toimii ehdollisissa säännöissä käytettynä kohteen tunnuksena, oikea arvo näytetään vastaajille.",
    // [Auto-translated] "Type a user-friendly title to display."
    title: "Kirjoita käyttäjäystävällinen otsikko näytettäväksi.",
    // [Auto-translated] "Ensures that users won't complete the survey until files are uploaded."
    waitForUpload: "Varmistaa, että käyttäjät eivät vastaa kyselyyn, ennen kuin tiedostot on ladattu.",
    // [Auto-translated] "Accepts CSS values (px, %, in, pt, etc.)."
    minWidth: "Hyväksyy CSS-arvot (px, %, in, pt jne.).",
    // [Auto-translated] "Accepts CSS values (px, %, in, pt, etc.)."
    maxWidth: "Hyväksyy CSS-arvot (px, %, in, pt jne.).",
    // "Accepts CSS values (px, %, in, pt, etc.)."
    width: "Hyväksyy CSS-arvot (px, %, in, pt jne.).",
    // [Auto-translated] "A join identifier is a custom key that you can assign to several questions to link them together and sync their values. These values will be merged into a single array or object and stored in survey results using the key as the property name."
    valueName: "Liitostunniste on mukautettu avain, jonka voit määrittää useille kysymyksille linkittääksesi ne toisiinsa ja synkronoidaksesi niiden arvot. Nämä arvot yhdistetään yhdeksi taulukoksi tai objektiksi ja tallennetaan mittaustuloksiin käyttämällä avainta ominaisuuden nimenä.",
    // [Auto-translated] "A value displayed in HTML questions and in the dynamic titles and descriptions of survey elements when the question value is empty."
    defaultDisplayValue: "Arvo, joka näkyy HTML-kysymyksissä ja kyselyn elementtien dynaamisissa otsikoissa ja kuvauksissa, kun kysymyksen arvo on tyhjä.",
    // [Auto-translated] "In single- and multiple-selection question types, each choice option has an ID and display value. When selected, this setting shows a display value instead of an ID value in HTML questions and dynamic titles and descriptions of survey elements."
    useDisplayValuesInDynamicTexts: "Yksi- ja monivalintakysymystyypeissä kullakin valintavaihtoehdolla on tunnus ja näyttöarvo. Kun tämä asetus on valittuna, se näyttää tunnusarvon sijaan HTML-kysymyksissä ja kyselyelementtien dynaamisissa otsikoissa ja kuvauksissa.",
    // "Choose whether or not to clear question values hidden by conditional logic and when to do it. The \"Inherit\" option applies the survey-level setting (\"Upon survey completion\" by default)."
    clearIfInvisible: "Valitse, poistetaanko ehdollisen logiikan piilottamat kysymysarvot ja milloin se tehdään. \"Peri\"-vaihtoehto käyttää kyselytason asetusta (\"Kyselyn valmistuttua\" oletuksena).",
    // "Choose from: \"All\" - copies all choice options from the selected question; \"Selected\" - dynamically copies only selected choice options; \"Unselected\" - dynamically copies only unselected choice options. The \"None\" and \"Other\" options are copied by default if enabled in the source question."
    choicesFromQuestionMode: "Valitse seuraavista: \"Kaikki\" - kopioi kaikki valintavaihtoehdot valitusta kysymyksestä; \"Valittu\" - kopioi dynaamisesti vain valitut valintavaihtoehdot; \"Ei valittu\" - kopioi dynaamisesti vain valitsemattomat valintavaihtoehdot. Vaihtoehdot \"Ei mitään\" ja \"Muut\" kopioidaan oletusarvoisesti, jos ne on otettu käyttöön lähdekysymyksessä.",
    // [Auto-translated] "In single- and multiple-selection question types, each choice option has an ID and display value. This setting specifies which matrix column or panel question should provide the IDs."
    choiceValuesFromQuestion: "Yksi- ja monivalintakysymystyypeissä kullakin valintavaihtoehdolla on tunnus ja näyttöarvo. Tämä asetus määrittää, mikä matriisisarake tai paneelikysymys antaa tunnukset.",
    // [Auto-translated] "In single- and multiple-selection question types, each choice option has an ID and display value. This setting specifies which matrix column or panel question should provide the display texts."
    choiceTextsFromQuestion: "Yksi- ja monivalintakysymystyypeissä kullakin valintavaihtoehdolla on tunnus ja näyttöarvo. Tämä asetus määrittää, mikä matriisisarake tai paneelikysymys sisältää näyttötekstit.",
    // [Auto-translated] "Select to let respondents add their own choices if the desired option isn't available in the dropdown. Custom choices will only be stored temporarily for the duration of the current browser session."
    allowCustomChoices: "Valitse tämä, jos haluat, että vastaajat voivat lisätä omia vaihtoehtojaan, jos haluttu vaihtoehto ei ole käytettävissä avattavassa valikossa. Mukautetut valinnat tallennetaan vain väliaikaisesti nykyisen selainistunnon ajaksi.",
    // [Auto-translated] "When selected, users can include additional input in a separate comment box."
    showOtherItem: "Kun tämä on valittuna, käyttäjät voivat lisätä lisätietoja erilliseen kommenttiruutuun.",
    // "Displays each special choice option (\"None\", \"Other\", \"Select All\") on a new line, even when using a multiple-column layout."
    separateSpecialChoices: "Näyttää jokaisen erityisen valintavaihtoehdon (\"Ei mitään\", \"Muu\", \"Valitse kaikki\") uudella rivillä, vaikka käytettäisiin monisarakkeista asettelua.",
    // [Auto-translated] "Specify the location within the service dataset where the target array of objects is located. Leave empty if the URL already points to the array."
    path: "Määritä palvelutietojoukon sijainti, jossa objektien kohderyhmä sijaitsee. Jätä tyhjäksi, jos URL-osoite osoittaa jo matriisiin.",
    choicesbyurl: {
      // "Enter a uniform property name within the array of objects whose value will be stored as a response in survey results."
      valueName: " "
    },
    // [Auto-translated] "Enter a uniform property name within the array of objects that contains the values you want to display in the choice list."
    titleName: "Kirjoita objektimatriisiin yhtenäinen ominaisuuden nimi, joka sisältää valintaluettelossa näytettävät arvot.",
    // [Auto-translated] "Select to allow the service to return an empty response or array."
    allowEmptyResponse: "Valitse tämä, jos haluat, että palvelu palauttaa tyhjän vastauksen tai matriisin.",
    // [Auto-translated] "Use the magic wand icon to set a conditional rule that determines the visibility of all choice options."
    choicesVisibleIf: "Taikasauvakuvakkeen avulla voit määrittää ehdollisen säännön, joka määrittää kaikkien valintavaihtoehtojen näkyvyyden.",
    // [Auto-translated] "The left value serves as an item ID used in conditional rules, the right value is displayed to respondents."
    rateValues: "Vasen arvo toimii ehdollisissa säännöissä käytettynä kohteen tunnuksena, oikea arvo näytetään vastaajille.",
    rating: {
      // "\"Auto\" selects between the \"Buttons\" and \"Dropdown\" modes based on the available width. When the width is insufficient to display buttons, the question displays a dropdown."
      displayMode: "\"Auto\" valitsee \"Painikkeet\" ja \"Avattava\" -tilojen välillä käytettävissä olevan leveyden perusteella. Kun leveys ei riitä painikkeiden näyttämiseen, kysymyksessä näkyy avattava valikko."
    },
    // [Auto-translated] "Allows you to connect questions that produce results in different formats. When such questions are linked together using a join identifier, this shared property stores selected question values."
    valuePropertyName: "Voit yhdistää kysymyksiä, jotka tuottavat tuloksia eri muodoissa. Kun tällaiset kysymykset linkitetään toisiinsa liitostunnuksen avulla, tähän jaettuun ominaisuuteen tallennetaan valitut kysymysarvot.",
    // [Auto-translated] "Select if you want to update the drop-down menu contents to match the search query that a user is typing in the input field."
    searchEnabled: "Valitse tämä, jos haluat päivittää avattavan valikon sisällön vastaamaan hakukyselyä, jonka käyttäjä kirjoittaa syöttökenttään.",
    // [Auto-translated] "A value to save in survey results when respondents give a positive answer."
    valueTrue: "Arvo, joka tallennetaan kyselyn tuloksiin, kun vastaajat antavat myönteisen vastauksen.",
    // [Auto-translated] "A value to save in survey results when respondents give a negative answer."
    valueFalse: "Arvo, joka tallennetaan kyselyn tuloksiin, kun vastaajat antavat kielteisen vastauksen.",
    // [Auto-translated] "It's not recommended that you disable this option as it overrides the Preview image and makes it hard for a user to understand whether the files have been uploaded."
    showPreview: "Tätä asetusta ei suositella poistettavaksi käytöstä, koska se ohittaa esikatselukuvan ja vaikeuttaa käyttäjän ymmärtämistä, onko tiedostot ladattu.",
    // [Auto-translated] "Adds a dropdown to each ranked choice to set its position without dragging."
    rankDropdownEnabled: "Lisää pudotusvalikon jokaiseen järjestettyyn valintaan asettaakseen sen sijainnin ilman vetämistä.",
    // [Auto-translated] "Enable to rank only selected choices. Users will drag selected items from the choice list to order them within the ranking area."
    selectToRankEnabled: "Ota käyttöön, jos haluat luokitella vain valitut vaihtoehdot. Käyttäjät vetävät valitut kohteet valintaluettelosta järjestääkseen ne sijoitusalueella.",
    // [Auto-translated] "Enter a list of choices that will be suggested to the respondent during input."
    dataList: "Kirjoita luettelo vaihtoehdoista, joita vastaajalle ehdotetaan syötteen aikana.",
    // [Auto-translated] "The setting only resizes the input fields and doesn't affect the width of the question box."
    inputSize: "Asetus muuttaa vain syöttökenttien kokoa eikä vaikuta kysymysruudun leveyteen.",
    // [Auto-translated] "Sets consistent width for all item labels. Accepts CSS values (px, %, in, pt, etc.)."
    itemTitleWidth: "Määrittää yhtenäisen leveyden kaikille nimikkeiden otsikoille. Hyväksyy CSS-arvot (px, %, in, pt jne.).",
    // "Select how to align input value within the field. The default setting \"Auto\" aligns the input value to the right if currency or numeric masking is applied and to the left if not."
    inputTextAlignment: "Valitse, miten syötteen arvo tasataan kenttään. Oletusasetus \"Auto\" kohdistaa syöttöarvon oikealle, jos valuuttaa tai numeerista peittoa käytetään, ja vasemmalle, jos ei.",
    // [Auto-translated] "Serves as a substitute when the image cannot be displayed on a user's device and for accessibility purposes."
    altText: "Toimii korvikkeena, kun kuvaa ei voida näyttää käyttäjän laitteella, ja esteettömyyssyistä.",
    // "Defines the color of the selected emoji when the Rating icon type is set to \"Smileys\". Choose between: \"Default\" - the selected emoji appears in default survey color; \"Scale\" - the selected emoji inherits color from the rating scale."
    rateColorMode: "Määrittää valitun emojin värin, kun luokituskuvakkeen tyypiksi on asetettu \"Hymiöt\". Valitse seuraavista: \"Oletus\" - valittu emoji näkyy kyselyn oletusvärillä; \"Scale\" - valittu emoji perii värin luokitusasteikolta.",
    expression: {
      // "An expression ID that is not visible to respondents."
      name: "Lausekkeen tunnus, joka ei näy vastaajille.",
      // "Type an expression subtitle."
      description: "Kirjoita lausekkeen alaotsikko.",
      // "An expression can include basic calculations (`{q1_id} + {q2_id}`), conditions (`{age} > 60`), and functions ('iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc.)."
      expression: "Lauseke voi sisältää peruslaskutoimituksia ('{q1_id} + {q2_id}'), ehtoja ('{age} > 60') ja funktioita ('iif()', 'today()', 'age()', 'min()', 'max()', 'avg()' jne.)."
    },
    // "Select to store the \"Other\" option value as a separate property in survey results."
    storeOthersAsComment: "Valitse tämä, jos haluat tallentaa Muu-vaihtoehdon arvon erillisenä ominaisuutena kyselyn tuloksiin.",
    // [Auto-translated] "Use {0} as a placeholder for the actual value."
    format: "Käytä {0} todellisen arvon paikkamerkkinä.",
    // [Auto-translated] "Select \"Custom\" to add your own file extensions on top of the predefined categories."
    acceptedCategories: "Valitse \"Custom\" lisätäksesi omat tiedostopäätteesi ennalta määriteltyjen kategorioiden päälle.",
    // [Auto-translated] "Enter file extensions separated by commas (e.g., .csv, .xml)."
    acceptedTypes: "Syötä tiedostopäätteet, jotka on erotettu pilkuilla (esim. .csv, .xml).",
    // [Auto-translated] "Arranges choice options in a multi-column layout. When set to 0, the options are displayed in a single line. Applies only to columns with \"Cell input type\" set to Radio Button Group or Checkboxes."
    columnColCount: "Järjestää valintavaihtoehdot monisarakkeiseen asetteluun. Kun asetuksena on 0, vaihtoehdot näkyvät yhdellä rivillä. Koskee vain sarakkeita, joiden Solusyötteen tyyppi -asetuksena on Valintanappiryhmä tai Valintaneliöt.",
    // [Auto-translated] "Select the data type that the user's browser can retrieve. This data is sourced either from past values entered by the user or from pre-configured values if any have been saved by the user for autocompletion."
    autocomplete: "Valitse tietotyyppi, jonka käyttäjän selain voi noutaa. Nämä tiedot ovat peräisin joko käyttäjän syöttämistä aiemmista arvoista tai ennalta määritetyistä arvoista, jos käyttäjä on tallentanut sellaisia automaattista täydennystä varten.",
    // "Applies when \"File source type\" is \"Local file\" or when camera is unavailable"
    filePlaceholder: "Käytetään, kun \"Lähdetyyppi\" on \"Paikalliset tiedostot\" tai kun kamera ei ole käytettävissä",
    // "Applies when \"File source type\" is \"Camera\"."
    photoPlaceholder: "Käytetään, kun \"Lähdetyyppi\" on \"Kamera\".",
    // "Applies when \"File source type\" is \"Local file or camera\"."
    fileOrPhotoPlaceholder: "Käytetään, kun \"Lähdetyyppi\" on \"Paikalliset tiedostot tai kamera\".",
    // "Arranges choice options in a multi-column layout. When set to 0, the options are displayed in a single line."
    colCount: "Järjestää valintavaihtoehdot monisarakkeiseen asetteluun. Kun asetuksena on 0, asetukset näytetään yhdellä rivillä.",
    multipletext: {
      // [Auto-translated] "Arranges text boxes in a multi-column layout."
      colCount: "Järjestää tekstiruudut monisarakkeiseen asetteluun."
    },
    masksettings: {
      // "Select if you want to store the question value with an applied mask in survey results."
      saveMaskedValue: "Valitse, haluatko tallentaa kyselyn tuloksiin kysymyksen arvon käyttämällä maskia."
    },
    regionalformat: {
      // [Auto-translated] "A region whose formats apply to date-time, numeric, and currency input masks. If not specified, the survey language is used."
      locale: "Alue, jonka muodot koskevat päivämäärä-, aika-, numeeriset ja valuuttasyötteen maskit. Jos ei ole määritelty, käytetään kyselykieltä.",
      // [Auto-translated] "Overrides the region's date format used in input masks. The pattern can contain separator characters and the following placeholders:<br>`m` - Month number.<br>`mm` - Month number, with a leading zero for single-digit values.<br>`d` - Day of the month.<br>`dd` - Day of the month, with a leading zero for single-digit values.<br>`yy` - The last two digits of the year.<br>`yyyy` - Four-digit year."
      datePattern: "Korvaa alueen päivämäärämuodon, jota käytetään syötemaskeissa. Kuvio voi sisältää erottelumerkit ja seuraavat paikkamerkit: <br>'m' - Kuukauden numero.<br> 'mm' - Kuukauden numero, jossa yksinumeroisille arvoille on etupuolella nolla. <br>'d' - Kuukauden päivä. <br>'dd' - Kuukauden päivä, jossa yksinumeroisille arvoille on etupuolella nolla. <br>'yy' - Vuoden kaksi viimeistä numeroa. <br>'yyyy' - Nelinumeroinen vuosi.",
      // [Auto-translated] "Overrides the region's time format used in input masks. The pattern can contain separator characters and the following placeholders:<br>`H` - Hours in 24-hour format.<br>`HH` - Hours in 24-hour format, with a leading zero for single-digit values.<br>`h` - Hours in 12-hour format.<br>`hh` - Hours in 12-hour format, with a leading zero for single-digit values.<br>`MM` - Minutes.<br>`ss` - Seconds.<br>`TT` - 12-hour clock period in uppercase (AM/PM).<br>`tt` - 12-hour clock period in lowercase (am/pm)."
      timePattern: "Korvaa alueen aikamuodon, jota käytetään syötemaskeissa. Kuvio voi sisältää erotinmerkit ja seuraavat paikkamerkit: <br>'H' - Tunnit 24 tunnin muodossa.<br> 'HH' - Tunnit 24 tunnin muodossa, jossa yksinumeroisille arvoille on etunolla. <br>'h' - Tunnit 12 tunnin muodossa. <br>'hh' - Tunnit 12 tunnin muodossa, etunollalla yksinumeroisille arvoille. <br>'MM' - Minuutit. <br>'ss' - Sekuntit. <br>'TT' - 12 tunnin kellojakso isolla kirjaimella (AM/PM). <br>'TT' - 12 tunnin kellojakso pienellä (AM/PM).",
      // [Auto-translated] "Overrides the symbol the region uses to separate the fractional part from the integer part of a displayed number in input masks."
      decimalSeparator: "Korvaa symbolin, jota alue käyttää erottaakseen murtolukuosan ja kokonaislukuosan näytetystä numerosta syötemaskeissa.",
      // [Auto-translated] "Overrides the symbol the region uses to separate the digits of a large number into groups of three in input masks."
      thousandsSeparator: "Korvaa symbolin, jolla alue erottaa suuren luvun numerot kolmen ryhmiin syöttömaskeissa.",
      // [Auto-translated] "Overrides the region's currency symbol or code used in input masks."
      currencySymbol: "Korvaa alueen valuuttasymbolin tai koodin, jota käytetään syöttömaskeissa.",
      // [Auto-translated] "Overrides the region's currency pattern used in input masks. The pattern can contain the following placeholders:<br>`@` - Currency symbol or code.<br>`#` - Number.<br>`-` - Position of the minus sign in negative values (if omitted, the minus sign is placed at the beginning)."
      currencyPattern: "Ohittaa alueen valuuttakuvion, jota käytetään syötemaskeissa. Kuvio voi sisältää seuraavat paikkamerkit: <br>'@' - Valuuttasymboli tai koodi.<br> '#' - Numero. <br>'-' - miinusmerkin sijainti negatiivisissa arvoissa (jos se jätetään pois, miinusmerkki asetetaan alkuun)."
    },
    patternmask: {
      // "The pattern can contain string literals and the following placeholders: `9` - for a digit; `a` - for an upper- or lower-case letter; `#` - for a digit or an upper- or lower-case letter. Use backslash `\\` to escape a character."
      pattern: "Kuvio voi sisältää merkkijonoliteraaleja ja seuraavia paikkamerkkejä: '9' - numerolle; \"a\" - isoille tai pienille kirjaimille; '#' - numerolle tai isolle tai pienelle kirjaimelle. Käytä kenoviivaa '\\' paetaksesi hahmoa."
    },
    datetimemask: {
      // "The pattern can contain separator characters and the following placeholders:<br>`m` - Month number.<br>`mm` - Month number, with leading zero for single-digit values.<br>`d` - Day of the month.<br>`dd` - Day of the month, with leading zero for single-digit values.<br>`yy` - The last two digits of the year.<br>`yyyy` - Four-digit year.<br>`H` - Hours in 24-hour format.<br>`HH` - Hours in 24-hour format, with leading zero for single-digit values.<br>`h` - Hours in 12-hour format.<br>`hh` - Hours in 12-hour format, with leading zero for single-digit values.<br>`MM` - Minutes.<br>`ss` - Seconds.<br>`TT` - 12-hour clock period in upper case (AM/PM).<br>`tt` - 12-hour clock period in lower case (am/pm)."
      pattern: "Kuvio voi sisältää erotinmerkkejä ja seuraavia paikkamerkkejä:<br>'m' - Kuukauden numero.<br>'mm' - Kuukauden numero, jonka alussa on nolla yksinumeroisille arvoille. <br>'d' - kuukauden päivä. <br>'dd' - kuukauden päivä, jonka alussa on nolla yksinumeroisille arvoille. <br>'yy' - Vuoden kaksi viimeistä numeroa. <br>\"yyyy\" - nelinumeroinen vuosi. <br>'H' - Tunnit 24 tunnin muodossa. <br>\"HH\" - Tunnit 24 tunnin muodossa, jonka alussa on nolla yksinumeroisille arvoille. <br>'h' - Tunnit 12 tunnin muodossa. <br>\"hh\" - Tunnit 12 tunnin muodossa, jonka alussa on nolla yksinumeroisille arvoille. <br>'MM' - Pöytäkirja. <br>'ss' - sekuntia. <br>\"TT\" - 12 tunnin kellojakso isoilla kirjaimilla (AM/PM). <br>'TT' - 12 tunnin kellonaika pienillä kirjaimilla (am/pm)."
    },
    numericmask: {
      // "A symbol used to separate the fractional part from the integer part of a displayed number."
      decimalSeparator: "Symboli, jota käytetään erottamaan murto-osa näytetyn luvun kokonaislukuosasta.",
      // "A symbol used to separate the digits of a large number into groups of three."
      thousandsSeparator: "Symboli, jota käytetään erottamaan suuren luvun numerot kolmen ryhmiin.",
      // "Limits how many digits to retain after the decimal point for a displayed number."
      precision: "Rajoittaa näytettävän luvun desimaalipilkun jälkeen säilytettävien numeroiden määrää.",
      // [Auto-translated] "Displays trailing zeros in the fractional part up to the specified precision. For example, with a precision of 2, an input value of 1.2 is displayed as 1.20."
      showTrailingZeros: "Näyttää jäljessä olevat nollat murto-osassa määriteltyyn tarkkuuteen asti. Esimerkiksi tarkkuudella 2 syötearvo 1.2 esitetään 1.20."
    },
    currencymask: {
      // [Auto-translated] "A currency symbol or code displayed with the value. The region's symbol is used by default. Clear this property to display no symbol."
      currencySymbol: "Valuuttasymboli tai koodi, joka näytetään arvon kanssa. Alueen symbolia käytetään oletuksena. Tyhjennä tämä ominaisuus, jotta symbolia ei näytetä.",
      // [Auto-translated] "Specifies the positions of the number, currency symbol, and minus sign. The pattern can contain the following placeholders:<br>`@` - Currency symbol or code.<br>`#` - Number.<br>`-` - Position of the minus sign in negative values (if omitted, the minus sign is placed at the beginning)."
      currencyPattern: "Määrittää numeron, valuuttasymbolin ja miinusmerkin sijainnit. Kuvio voi sisältää seuraavat paikkamerkit: <br>'@' - Valuuttasymboli tai koodi.<br> '#' - Luku. <br>'-' - miinusmerkin sijainti negatiivisissa arvoissa (jos se jätetään pois, miinusmerkki sijoitetaan alkuun)."
    },
    theme: {
      // "This setting applies only to questions outside of a panel."
      isPanelless: "Tämä asetus koskee vain paneelin ulkopuolisia kysymyksiä.",
      // "Sets a supplementary color that highlights key survey elements."
      primaryColor: "Määrittää lisävärin, joka korostaa kyselyn tärkeimmät elementit.",
      // "Adjusts the transparency of panels and question boxes relative to the survey background."
      panelBackgroundTransparency: "Säätää paneelien ja kysymysruutujen läpinäkyvyyttä suhteessa kyselyn taustaan.",
      // "Adjusts the transparency of input elements relative to the survey background."
      questionBackgroundTransparency: "Säätää syöttöelementtien läpinäkyvyyttä suhteessa kyselyn taustaan.",
      // "Sets the corner radius for all rectangular elements. Enable the Advanced Mode if you want to set individual corner radius values for input elements or panels and question boxes."
      cornerRadius: "Asettaa kulmasäteen kaikille suorakaiteen muotoisille elementeille. Ota edistynyt tila käyttöön, jos haluat määrittää syöttöelementtien tai paneelien ja kysymysruutujen yksittäiset kulmasäteen arvot.",
      // [Auto-translated] "Sets the main background color of the survey."
      "--sjs2-color-utility-surface-survey": "Asettaa kyselyn päätaustavärin."
    },
    header: {
      // "The \"Same as container\" option auto-adjusts the header content area width to fit into the HTML element the survey is placed in."
      inheritWidthFrom: "Sama kuin säilö -vaihtoehto säätää automaattisesti otsikon sisältöalueen leveyttä sopimaan HTML-elementtiin, johon kysely sijoitetaan.",
      // [Auto-translated] "The width of the header area that contains the survey title and description, measured in pixels."
      textAreaWidth: "Kyselyn otsikon ja kuvauksen sisältävän otsikkoalueen leveys pikseleinä mitattuna.",
      // [Auto-translated] "When enabled, the top of the survey overlays the bottom of the header."
      overlapEnabled: "Kun tämä asetus on käytössä, kyselyn yläosa peittää otsikon alaosan.",
      // [Auto-translated] "When set to 0, the height is calculated automatically to accommodate the header's content."
      mobileHeight: "Kun arvoksi on määritetty 0, korkeus lasketaan automaattisesti otsikon sisällön mukaan."
    },
    // "The \"Same as container\" option auto-adjusts the progress bar area width to fit into the HTML element the survey is placed in."
    progressBarInheritWidthFrom: "Sama kuin säilö -vaihtoehto säätää edistymispalkin alueen leveyttä automaattisesti sopimaan HTML-elementtiin, johon kysely sijoitetaan.",
    // "Used when the 'Survey layout' is set to 'Single input field per page'. In this layout, the matrix is split so that each input field appears on a separate page. Use the {rowIndex} placeholder to insert auto numbering, {rowTitle} or {rowName} to reference the row's title or ID, and {row.columnid} to include the value of a specific matrix column."
    singleInputTitleTemplate: "Käytetään, kun \"Kyselyn asettelu\" -asetuksena on \"Yksi syöttökenttä sivulla\". Tässä asettelussa matriisi on jaettu siten, että jokainen syöttökenttä näkyy erillisellä sivulla. Käytä {rowIndex}-paikkamerkkiä automaattisen numeroinnin lisäämiseen, {rowTitle} tai {rowName} viittaamaan rivin otsikkoon tai tunnukseen ja {row.columnid} sisällyttääksesi tietyn matriisisarakkeen arvon."
  },
  // Properties
  p: {
    title: {
      // "title"
      name: "otsikko",
      // "Leave it empty, if it is the same as 'Name'"
      title: "Jätä se tyhjäksi, jos se on sama kuin 'Nimi'"
    },
    // [Auto-translated] "Allow multiple selection"
    multiSelect: "Salli monivalinta",
    // [Auto-translated] "Show image and video captions"
    showLabel: "Näytä kuva- ja videotekstitykset",
    // [Auto-translated] "Swap the order of Yes and No"
    swapOrder: "Kyllä- ja Ei-järjestyksen vaihtaminen",
    // [Auto-translated] "Value"
    value: "Arvo",
    // [Auto-translated] "Tab alignment"
    tabAlign: "Sarkaimen tasaus",
    // [Auto-translated] "File source type"
    sourceType: "Tiedostolähteen tyyppi",
    // [Auto-translated] "Default camera"
    cameraFacingMode: "Oletuskamera",
    // [Auto-translated] "Fit to container"
    fitToContainer: "Sovita konttiin",
    // [Auto-translated] "Set value expression"
    setValueExpression: "Arvolausekkeen määrittäminen",
    // "Description"
    description: "Kuvaus", // Auto-generated string
    // [Auto-translated] "Logo fit"
    logoFit: "Logon sopivuus",
    // [Auto-translated] "Pages"
    pages: "Sivut", // Auto-generated string
    // [Auto-translated] "Questions"
    questions: "Kysymyksiä", // Auto-generated string
    // "Triggers"
    triggers: "Triggerit",
    // [Auto-translated] "Custom variables"
    calculatedValues: "Mukautetut muuttujat",
    // [Auto-translated] "Survey id"
    surveyId: "Kyselyn tunnus", // Auto-generated string
    // [Auto-translated] "Survey post id"
    surveyPostId: "Kyselyn viestin tunnus", // Auto-generated string
    // [Auto-translated] "Survey show data saving"
    surveyShowDataSaving: "Kysely näyttää tietojen tallennuksen", // Auto-generated string
    // [Auto-translated] "Question description alignment"
    questionDescriptionLocation: "Kysymyksen kuvauksen kohdistus",
    // [Auto-translated] "Progress bar type"
    progressBarType: "Edistymispalkin tyyppi", // Auto-generated string
    // [Auto-translated] "Show table of contents (TOC)"
    showTOC: "Näytä sisällysluettelo (TOC)",
    // [Auto-translated] "TOC alignment"
    tocLocation: "Sisällysluettelon kohdistus",
    // [Auto-translated] "Question title pattern"
    questionTitlePattern: "Kysymyksen otsikkomalli", // Auto-generated string
    // [Auto-translated] "Survey width mode"
    widthMode: "Mittauksen leveystila",
    // [Auto-translated] "Show brand info"
    showBrandInfo: "Näytä brändin tiedot", // Auto-generated string
    // [Auto-translated] "Use display values in dynamic texts"
    useDisplayValuesInDynamicTexts: "Näyttöarvojen käyttäminen dynaamisissa teksteissä",
    // "Visible if"
    visibleIf: "Näkyvissä jos", // Auto-generated string
    // [Auto-translated] "Default value expression"
    defaultValueExpression: "Oletusarvon lauseke",
    // "Required if"
    requiredIf: "Vaadittu jos", // Auto-generated string
    // [Auto-translated] "Reset value if"
    resetValueIf: "Nollaa arvo, jos",
    // [Auto-translated] "Set value if"
    setValueIf: "Aseta arvo, jos",
    // "Validation rules"
    validators: "Validoijat",
    // [Auto-translated] "Bindings"
    bindings: "Siteet", // Auto-generated string
    // [Auto-translated] "Render as"
    renderAs: "Hahmonna muodossa", // Auto-generated string
    // [Auto-translated] "Attach original items"
    attachData: "Alkuperäisten kohteiden liittäminen", // Auto-generated string
    // "Choices"
    choices: "Valinnat",
    // "Choices by url"
    choicesByUrl: "Valintoja verkosta", // Auto-generated string
    // "Currency"
    currency: "Valuutta", // Auto-generated string
    // [Auto-translated] "Cell hint"
    cellHint: "Solun vihje", // Auto-generated string
    // [Auto-translated] "Total maximum fraction digits"
    totalMaximumFractionDigits: "Murtolukujen enimmäismäärä yhteensä", // Auto-generated string
    // [Auto-translated] "Total minimum fraction digits"
    totalMinimumFractionDigits: "Murtolukujen vähimmäismäärä", // Auto-generated string
    // "Columns"
    columns: "Sarakkeet", // Auto-generated string
    // [Auto-translated] "Detail elements"
    detailElements: "Yksityiskohtaiset elementit", // Auto-generated string
    // [Auto-translated] "Allow adaptive actions"
    allowAdaptiveActions: "Salli mukautuvat toiminnot", // Auto-generated string
    // "Default row value"
    defaultRowValue: "Rivin oletusarvo", // Auto-generated string
    // [Auto-translated] "Auto-expand new row details"
    detailPanelShowOnAdding: "Laajenna uuden rivin tiedot automaattisesti",
    // [Auto-translated] "Choices lazy load enabled"
    choicesLazyLoadEnabled: "Valinnat laiska kuorma käytössä", // Auto-generated string
    // [Auto-translated] "Choices lazy load page size"
    choicesLazyLoadPageSize: "Valinnat laiska lataussivun koko", // Auto-generated string
    // [Auto-translated] "Input field component"
    inputFieldComponent: "Syöttökentän komponentti", // Auto-generated string
    // [Auto-translated] "Item component"
    itemComponent: "Kohteen osa", // Auto-generated string
    // [Auto-translated] "Min"
    min: "Min.", // Auto-generated string
    // [Auto-translated] "Max"
    max: "Maks.", // Auto-generated string
    // [Auto-translated] "Min value expression"
    minValueExpression: "Pienin arvon lauseke", // Auto-generated string
    // [Auto-translated] "Max value expression"
    maxValueExpression: "Enimmäisarvon lauseke", // Auto-generated string
    // [Auto-translated] "Step"
    step: "Askel", // Auto-generated string
    // [Auto-translated] "Items for auto-suggest"
    dataList: "Kohteet automaattiseen ehdotukseen",
    // "Input field width (in characters)"
    inputSize: "Kohteen koko",
    // [Auto-translated] "Item label width"
    itemTitleWidth: "Nimikkeen etiketin leveys",
    // [Auto-translated] "Input value alignment"
    inputTextAlignment: "Syöttöarvon tasaus",
    // [Auto-translated] "Elements"
    elements: "Elementit", // Auto-generated string
    // [Auto-translated] "Content"
    content: "Sisältö", // Auto-generated string
    // [Auto-translated] "Navigation title"
    navigationTitle: "Navigoinnin otsikko", // Auto-generated string
    // [Auto-translated] "Navigation description"
    navigationDescription: "Navigoinnin kuvaus", // Auto-generated string
    // [Auto-translated] "Long tap"
    longTap: "Pitkä napautus", // Auto-generated string
    // [Auto-translated] "Expand input field dynamically"
    autoGrow: "Laajenna syöttökenttä dynaamisesti",
    // [Auto-translated] "Enable resize handle"
    allowResize: "Ota koon muuttamiskahva käyttöön",
    // [Auto-translated] "Accept carriage return"
    acceptCarriageReturn: "Hyväksy kursorin palautus", // Auto-generated string
    // [Auto-translated] "Display mode"
    displayMode: "Näyttötila",
    // [Auto-translated] "Rate type"
    rateType: "Hinnan tyyppi", // Auto-generated string
    // "Label"
    label: "Merkintä", // Auto-generated string
    // [Auto-translated] "Content mode"
    contentMode: "Sisältö-tila",
    // [Auto-translated] "Image and thumbnail fit"
    imageFit: "Kuvan ja pikkukuvan sovitus",
    // [Auto-translated] "Alt text"
    altText: "Vaihtoehtoinen teksti",
    // [Auto-translated] "Height"
    height: "Korkeus", // Auto-generated string
    // [Auto-translated] "Height on smartphones"
    mobileHeight: "Korkeus älypuhelimissa",
    // [Auto-translated] "Pen color"
    penColor: "Kynän väri", // Auto-generated string
    // [Auto-translated] "Background color"
    backgroundColor: "Taustaväri",
    // [Auto-translated] "Template elements"
    templateElements: "Mallin elementit", // Auto-generated string
    // [Auto-translated] "Operator"
    operator: "Operaattori", // Auto-generated string
    // [Auto-translated] "Is variable"
    isVariable: "On vaihteleva", // Auto-generated string
    // [Auto-translated] "Run expression"
    runExpression: "Suorita lauseke", // Auto-generated string
    // [Auto-translated] "Show caption"
    showCaption: "Näytä kuvateksti", // Auto-generated string
    // [Auto-translated] "Icon name"
    iconName: "Kuvakkeen nimi", // Auto-generated string
    // [Auto-translated] "Icon size"
    iconSize: "Kuvakkeen koko", // Auto-generated string
    // [Auto-translated] "Precision"
    precision: "Tarkkuus", // Auto-generated string
    // [Auto-translated] "Matrix drag handle area"
    matrixDragHandleArea: "Matriisin vetokahva-alue", // Auto-generated string
    // [Auto-translated] "Background image"
    backgroundImage: "Taustakuvan",
    // [Auto-translated] "Background image fit"
    backgroundImageFit: "Taustakuvan sovitus", // Auto-generated string
    // [Auto-translated] "Background image attachment"
    backgroundImageAttachment: "Taustakuvan liite", // Auto-generated string
    // [Auto-translated] "Background opacity"
    backgroundOpacity: "Taustan peittävyys", // Auto-generated string
    // [Auto-translated] "Enable rank dropdown"
    rankDropdownEnabled: "Ota sijoitus käyttöön pudotusvalikko",
    // [Auto-translated] "Allow selective ranking"
    selectToRankEnabled: "Salli valikoiva sijoitus",
    // [Auto-translated] "Ranking area alignment"
    selectToRankAreasLayout: "Sijoitusalueen linjaus",
    // [Auto-translated] "Text to show if all options are selected"
    selectToRankEmptyRankedAreaText: "Teksti, joka näyttää, onko kaikki asetukset valittu",
    // [Auto-translated] "Placeholder text for the ranking area"
    selectToRankEmptyUnrankedAreaText: "Sijoitusalueen paikkamerkkiteksti",
    // [Auto-translated] "Allow camera access"
    allowCameraAccess: "Salli kameran käyttö", // Auto-generated string
    // [Auto-translated] "Rating icon color mode"
    scaleColorMode: "Luokituskuvakkeen väritila",
    // [Auto-translated] "Smileys color scheme"
    rateColorMode: "Hymiöiden värimaailma",
    // [Auto-translated] "Copy display value"
    copyDisplayValue: "Kopioi näyttöarvo", // Auto-generated string
    // [Auto-translated] "Column span"
    effectiveColSpan: "Sarakkeen jänneväli",
    // [Auto-translated] "Progress bar area width"
    progressBarInheritWidthFrom: "Edistymispalkin alueen leveys",
    // [Auto-translated] "Theme name"
    themeName: "Teeman nimi"
  },
  theme: {
    // "Advanced mode"
    advancedMode: "Edistynyt tila",
    // "Page"
    pageTitle: "Sivun otsikon fontti",
    // "Question box"
    questionTitle: "Kysymyksen otsikon fontti",
    // "Input element"
    editorPanel: "Syötä elementti",
    // [Auto-translated] "Lines"
    lines: "Rivit",
    // "Default"
    primaryDefaultColor: "Oletusväri",
    // "Hover"
    primaryDarkColor: "Tumma väri",
    // "Selected"
    primaryLightColor: "Vaalea väri",
    // "Corner radius"
    cornerRadius: "Kulman säde",
    // "Default background"
    backcolor: "Taustan väri",
    // [Auto-translated] "Hover background"
    hovercolor: "Vie hiiri taustalle",
    // [Auto-translated] "Font color"
    fontColor: "Fontin väri",
    // [Auto-translated] "Background color"
    backgroundColor: "Taustaväri",
    // "Default color"
    primaryForecolor: "Etuosan väri",
    // "Disabled color"
    primaryForecolorLight: "Vaalea etuosan väri",
    // "Darker"
    borderDefault: "Oletus",
    // "Lighter"
    borderLight: "Ohut",
    // [Auto-translated] "Font family"
    fontFamily: "Fonttiperhe",
    // [Auto-translated] "Regular"
    fontWeightRegular: "Normaali",
    // [Auto-translated] "Heavy"
    fontWeightHeavy: "Voimakas",
    // [Auto-translated] "Semi-bold"
    fontWeightSemiBold: "Puoliksi lihavoitu",
    // [Auto-translated] "Bold"
    fontWeightBold: "Lihavoitu",
    // [Auto-translated] "Color"
    color: "Väri",
    // [Auto-translated] "Placeholder color"
    placeholderColor: "Paikkamerkin väri",
    // [Auto-translated] "Size"
    size: "Koko",
    // [Auto-translated] "Line height"
    lineHeight: "Linjakorkeus",
    // [Auto-translated] "Opacity"
    opacity: "Läpikuultavuus",
    // [Auto-translated] "X"
    boxShadowX: "X",
    // [Auto-translated] "Y"
    boxShadowY: "Y",
    // [Auto-translated] "Add Shadow Effect"
    boxShadowAddRule: "Lisää varjotehoste",
    // [Auto-translated] "Blur"
    boxShadowBlur: "Hämärtyä",
    // [Auto-translated] "Spread"
    boxShadowSpread: "Leviäminen",
    // [Auto-translated] "Drop"
    boxShadowDrop: "Pisara",
    // [Auto-translated] "Inner"
    boxShadowInner: "Sisäinen",
    names: {
      // "Default"
      default: "Oletus",
      // [Auto-translated] "Contrast"
      contrast: "Kontrasti",
      // [Auto-translated] "Borderless"
      borderless: "Reunukseton",
      // [Auto-translated] "Flat"
      flat: "Tasainen",
      // "Plain"
      plain: "Yksinkertainen",
      // [Auto-translated] "Soft"
      soft: "Pehmeä",
      // [Auto-translated] "3D"
      threedimensional: ".3D",
      // [Auto-translated] "Monochrome"
      monochrome: "Mustavalkoinen"
    },
    colors: {
      // "Teal"
      teal: "Turkoosi",
      // [Auto-translated] "Blue"
      blue: "Sininen",
      // [Auto-translated] "Purple"
      purple: "Purppura",
      // [Auto-translated] "Orchid"
      orchid: "Orkidea",
      // [Auto-translated] "Tulip"
      tulip: "Tulppaani",
      // [Auto-translated] "Brown"
      brown: "Ruskea",
      // [Auto-translated] "Green"
      green: "Vihreä",
      // [Auto-translated] "Gray"
      gray: "Harmaa"
    }
  },
  creatortheme: {
    // [Auto-translated] "Primary"
    "--sjs-primary-background-500": "Ensisijainen",
    // [Auto-translated] "Secondary"
    "--sjs-secondary-background-500": "Toissijainen",
    // [Auto-translated] "UI elements"
    userInterfaceBaseUnit: "Käyttöliittymän elementit",
    // [Auto-translated] "Font"
    fontScale: "Fontti",
    names: {

    }
  },
  preset: {
    names: {
      // [Auto-translated] "Basic"
      basic: "Perus",
      // [Auto-translated] "Advanced"
      advanced: "Edistynyt",
      // [Auto-translated] "Expert"
      expert: "Asiantuntija"
    },
    // [Auto-translated] "Preset applied"
    presetApplied: "Esiasetus käytössä"
  },
  // Results of survey-core/linter, shown in the JSON tab. A message key is composed as
  linter: {
    // [Auto-translated] "Line: {0}. "
    lineNumber: "Repliikki: {0}.", // {0} 1-based line number, prefixes an entry of the error list
    fixes: {
      "choices/dead-source": {
        // [Auto-translated] "Use the suggested name"
        setName: "Käytä ehdotettua nimeä"
      },
      "choices/duplicate": {
        // [Auto-translated] "Remove the repeated item"
        removeItem: "Poista toistuva kohde"
      },
      "element/unknown-type": {
        // [Auto-translated] "Use the suggested type"
        setType: "Käytä ehdotettua tyyppiä"
      },
      "expression/unknown-function": {
        // [Auto-translated] "Use the suggested function"
        renameFunction: "Käytä ehdotettua funktiota"
      },
      "mask/mismatch": {
        // [Auto-translated] "Use the suggested mask"
        setMaskType: "Käytä ehdotettua maskia"
      },
      "name/duplicate": {
        // [Auto-translated] "Give the element a free name"
        renameElement: "Anna alkiolle vapaa nimi"
      },
      "name/reserved": {
        // [Auto-translated] "Give the element a free name"
        renameElement: "Anna alkiolle vapaa nimi"
      },
      "property/dead": {
        // [Auto-translated] "Remove the property"
        removeKey: "Poista kiinteistö"
      },
      "property/invalid-value": {
        // [Auto-translated] "Use the nearest allowed value"
        clampToRange: "Käytä lähintä sallittua arvoa",
        // [Auto-translated] "Remove the property"
        removeKey: "Poista kiinteistö",
        // [Auto-translated] "Use the suggested value"
        useAllowedValue: "Käytä ehdotettua arvoa"
      },
      "property/not-an-array": {
        // [Auto-translated] "Turn the value into a list"
        wrapInArray: "Muunna arvo listaksi"
      },
      "property/required": {
        // [Auto-translated] "Give the element a name"
        setName: "Anna alkiolle nimi"
      },
      "property/unknown": {
        // [Auto-translated] "Remove the property"
        removeKey: "Poista kiinteistö",
        // [Auto-translated] "Rename the property"
        renameKey: "Kiinteistön nimi muutetaan"
      },
      "reference/unknown": {
        // [Auto-translated] "Use the suggested name"
        renameReference: "Käytä ehdotettua nimeä",
        // [Auto-translated] "Use the suggested name"
        setKeyName: "Käytä ehdotettua nimeä"
      },
      "trigger/unknown-target": {
        // [Auto-translated] "Use the suggested name"
        setName: "Käytä ehdotettua nimeä"
      },
      "trigger/unknown-type": {
        // [Auto-translated] "Use the suggested type"
        setType: "Käytä ehdotettua tyyppiä"
      },
      "validator/unknown-type": {
        // [Auto-translated] "Use the suggested type"
        setType: "Käytä ehdotettua tyyppiä"
      }
    },
    messages: {
      "expression/syntax": {
        // [Auto-translated] "The expression \"{expression}\" cannot be parsed."
        unparsable: "Ilmaisua \"{expression}\" ei voi jäsentää."
      },
      "reference/unknown": {
        // [Auto-translated] "\"{name}\" is not found - no question, panel, page, calculated value, or variable with that name exists."
        notFound: "\"{name}\" ei löydy – ei ole olemassa kysymystä, paneelia, sivua, laskettua arvoa tai muuttujaa kyseisellä nimellä.",
        // [Auto-translated] "\"{segment}\" is not found in {containerType} \"{root}\" (reference: {name})."
        inContainer: "\"{segment}\" ei esiinny tiedostosta {containerType} \"{root}\" (viite: {name}).",
        // [Auto-translated] "\"{segment}\" is not found in the \"{scopePrefix}\" scope (reference: {name})."
        scopedUnknown: "\"{segment}\" ei esiinny \"{scopePrefix}\" -laajuudessa (viite: {name}).",
        // [Auto-translated] "The keyName of \"{name}\" names \"{key}\" - \"{name}\" has no {keyNoun} with that name, so duplicate-key validation never runs."
        keyNameNotFound: "\"{name}\":n keyName nimeää \"{key}\" - \"{name}\" ei sisällä {keyNoun} sillä nimellä, joten kaksoisavaimen validointia ei koskaan suoriteta.",
        // [Auto-translated] "\"{name}\" is not found."
        functionArgNotFound: "\"{name}\" ei löytynyt."
      },
      "reference/self": {
        // [Auto-translated] "The {prop} of \"{name}\" references the element itself (reference: {reference})."
        selfReference: "Lauseen \"{nimi}\" {prop} viittaa itse alkioon (viite: {viite})."
      },
      "name/duplicate": {
        // [Auto-translated] "The name \"{name}\" is duplicated."
        elementNames: "Nimi \"{name}\" on kopioitu.",
        // [Auto-translated] "The calculated value name \"{name}\" is already used by another calculated value."
        calculatedValueNames: "Laskettu arvonimi \"{name}\" on jo käytössä toisessa lasketussa arvossa.",
        // [Auto-translated] "The calculated value \"{name}\" shares its name with another element, so one of them shadows the other."
        calculatedValueShadowsElement: "Laskettu arvo \"{name}\" jakaa nimensä toisen alkion kanssa, joten toinen niistä varjostaa toista."
      },
      "name/shadowing": {
        // [Auto-translated] "The {nameKindText} \"{name}\" of this {ownerText} is also the built-in survey variable {{builtIn}} - the survey answers {{name}} first, so this one is unreachable in expressions."
        builtInVariable: "Tämän {ownerText}:n {nameKindText} \"{name}\" on myös sisäänrakennettu kyselymuuttuja {{builtIn}} – kysely vastaa ensin {{name}}, joten tämä ei ole saavutettavissa lausekkeissa.",
        // [Auto-translated] "The valueName \"{valueName}\" of \"{name}\" shares the value of {otherType} \"{otherName}\", which has no valueName of its own - \"{otherName}\" treats the fields \"{name}\" adds as unknown, and clearIncorrectValues() deletes them. Set its valueName to \"{valueName}\" too."
        valueNameShadowsElement: "valueName \"{valueName}\" \"{name}\" jakaa arvon {otherType} \"{otherName}\", jolla ei ole omaa valueName - \"{otherName}\" käsittelee kentät, jotka \"{name}\" lisää, tuntemattomina, ja clearIncorrectValues() poistaa ne. Aseta myös sen valueName muotoon \"{valueName}\".",
        // [Auto-translated] "The row \"{key}\" of matrixdropdown \"{otherName}\" is also {sharedKeyText} \"{name}\" sharing its value - a cell object and a single value cannot both live under one key; the runtime keeps one and deletes the other."
        dropdownRowConflict: "Matrixin pudotusvalikon \"{otherName}\" rivi \"{key}\" on myös {sharedKeyText} \"{name}\" jakaa arvonsa – soluobjekti ja yksittäinen arvo eivät voi molemmat olla saman avaimen alla; ajonaikainen laite säilyttää toisen ja poistaa toisen.",
        // [Auto-translated] "The {type} \"{name}\" shares the data key \"{dataKey}\" with {otherType} \"{otherName}\" - it keeps {shapeText} there, while \"{otherName}\" keeps {otherShapeText}; one cannot hold the other's value, so clearIncorrectValues() deletes it."
        valueShapeConflict: "{type} \"{name}\" jakaa tietoavaimen \"{dataKey}\" {otherType} \"{otherName}\" kanssa – se pitää {shapeText} siellä, kun taas \"{otherName}\" säilyttää {otherShapeText}; toisen arvoa ei voi pitää sisällään, joten clearIncorrectValues() poistaa sen.",
        // [Auto-translated] "The data key \"{dataName}\" is also the comment key of \"{base}\" (its data key plus \"{suffix}\") - one write silently overwrites the other."
        commentKeyCollision: "Dataavain \"{dataName}\" on myös kommenttiavain \"{base}\" (sen data key plus \"{suffix}\") – yksi kirjoitus korvaa hiljaisesti toisen.",
        // [Auto-translated] "The data key \"{dataName}\" is also the totals key of \"{base}\" (its data key plus \"{suffix}\") - one write silently overwrites the other."
        totalKeyCollision: "Dataavain \"{dataName}\" on myös \"{base}\" (sen dataavain plus \"{suffix}\") kokonaisavain – yksi kirjoitus korvaa hiljaisesti toisen.",
        // [Auto-translated] "The {trigger} trigger sets the variable \"{name}\", which is also the data key of question \"{questionName}\" - the variable answers {{name}} from then on, not the question."
        variableShadowsQuestion: "{trigger}-trigger asettaa muuttujan \"{name}\", joka on myös kysymyksen \"{questionName}\" dataavain – muuttuja vastaa siitä eteenpäin {{name}}, ei kysymys."
      },
      "name/reserved": {
        // [Auto-translated] "The name \"{name}\" is reserved - a member of Object.prototype."
        questionName: "Nimi \"{name}\" on varattu – se on Object.prototypen jäsen.",
        // [Auto-translated] "The valueName \"{valueName}\" of \"{name}\" is reserved - a member of Object.prototype."
        valueName: "valueName \"{valueName}\" on varattu – jäsen Object.prototype-tiedostoon.",
        // [Auto-translated] "The column \"{name}\" of \"{matrixName}\" is reserved - a member of Object.prototype."
        columnName: "\"{MatrixName}\" -sarake \"{name}\" on varattu – se on Object.prototype-jäsen.",
        // [Auto-translated] "The item \"{name}\" of \"{questionName}\" is reserved - a member of Object.prototype."
        itemName: "\"{questionName}\" -alkio \"{name}\" on varattu – Object.prototype-jäsen.",
        // [Auto-translated] "The row \"{rowValue}\" of \"{name}\" is reserved - a member of Object.prototype."
        rowValue: "Rivi \"{rowValue}\" on varattu – se on Object.prototype-jäsen.",
        // [Auto-translated] "The calculated value \"{name}\" is reserved - a member of Object.prototype."
        calculatedValueName: "Laskettu arvo \"{name}\" on varattu – Object.prototype-jäsen."
      },
      "element/unknown-type": {
        // [Auto-translated] "\"{name}\" has an unknown type \"{type}\"."
        unknownType: "\"{name}\" on tuntematon tyyppi \"{type}\".",
        // [Auto-translated] "\"{name}\" has no type - an element without a type is dropped."
        missingType: "\"{name}\" ei ole tyyppiä – alkio ilman tyyppiä jätetään pois."
      },
      "property/unknown": {
        // [Auto-translated] "\"{key}\" is not a property of {ownerText} ({className})."
        unknownProperty: "\"{key}\" ei ole {ownerText} ({className}) ominaisuus."
      },
      "property/dead": {
        // [Auto-translated] "\"{key}\" of {ownerText} is not serializable - it takes effect on load, and is dropped from the JSON whenever the survey is saved again."
        notSerializable: "\"{key}\" {ownerText}:stä ei ole sarjoitettavaa – se astuu voimaan latauksessa ja pudotetaan JSON:sta aina, kun kysely tallennetaan uudelleen.",
        // [Auto-translated] "\"{key}\" and \"{aliasKey}\" of {ownerText} are two names of one property - the run time applies them in the order the JSON writes them, so \"{winner}\" wins."
        aliasDuplicate: "\"{key}\" ja \"{aliasKey}\" {ownerText} ovat yhden ominaisuuden kaksi nimeä – suoritusaika soveltaa niitä siinä järjestyksessä kuin JSON ne kirjoittaa, joten \"{winner}\" voittaa.",
        // [Auto-translated] "\"{key}\" is set on \"{name}\", but inputType \"{inputType}\" has no bounds - the run time ignores it."
        inertMinMax: "\"{key}\" on asetettu \"{name}\", mutta inputType \"{inputType}\" ei rajoita – suoritusaika ei huomioi sitä."
      },
      "property/invalid-value": {
        // [Auto-translated] "The {key} of {ownerText} is {valueText} - not one of the allowed values ({allowedText})."
        notInChoices: "{ownerText}:n {avain} on {valueText} – ei yksi sallituista arvoista ({allowedText}).",
        // [Auto-translated] "The {key} of {ownerText} is {value}, outside its allowed range {rangeText}."
        outOfRange: "{ownerText}:n {avain} on {value}, sen sallitun alueen {rangeText} ulkopuolella.",
        // [Auto-translated] "The valueName \"{valueName}\" of \"{name}\" contains a \".\" - expressions read {{valueName}} as a path into \"{rootKey}\", so the data key itself can never be addressed."
        valueNameDotted: "valueName \"{valueName}\" ({name}\" sisältää \".\" - lausekkeet lukevat {{valueName}} reittinä kohti \"{rootKey}\", joten itse dataavainta ei voi koskaan osoittaa."
      },
      "property/required": {
        // [Auto-translated] "{ownerText} has no \"{key}\" - the property is required for a {className}."
        missing: "{ownerText} ei sisällä \"{key}\" -ominaisuutta – ominaisuus vaaditaan {className}:lle.",
        // [Auto-translated] "The name of the {className} is {valueText}, not a string - the survey cannot load it."
        notAString: "{className}:n nimi on {valueText}, ei merkkijono – kysely ei voi ladata sitä."
      },
      "property/not-an-array": {
        // [Auto-translated] "The \"{key}\" of {ownerText} is not an array - the property holds a list, and the run time wraps the value into a one-item array."
        notAnArray: "{ownerText}:n \"{key}\" ei ole taulukko – ominaisuus sisältää listan, ja suoritusaika käärii arvon yhdeksi alkioksi."
      },
      "variable/collision": {
        // [Auto-translated] "The variable definition declares \"{variable}\", which is also the data key of question \"{name}\" - setting the variable deletes the answer stored under that key, and {{name}} answers the host value from then on."
        questionShadowed: "Muuttujan määritelmä määrittelee \"{muuttuja}\", joka on myös kysymyksen \"{name}\" avain – muuttujan asettaminen poistaa avaimen alle tallennetun vastauksen, ja {{name}} vastaa isäntäarvoon tästä eteenpäin.",
        // [Auto-translated] "The variable definition declares \"{variable}\", which is also the name of calculated value \"{name}\" - both write the same slot, and whichever runs last wins."
        calculatedValueShadowed: "Muuttujan määritelmä määrittelee \"{muuttuja}\", joka on myös lasketun arvon \"{name}\" nimi – molemmat kirjoittavat saman slotin, ja viimeinen suoritus voittaa."
      },
      "variable/preset": {
        // [Auto-translated] "variablePresets.definition is not a survey JSON object, so no variable is declared and no preset value can be checked."
        definitionNotAnObject: "variablePresets.definition ei ole kyselyn JSON-objekti, joten muuttujaa ei ole ilmoitettu eikä esiasetettua arvoa voi tarkistaa.",
        // [Auto-translated] "variablePresets.presets is not an array, so no preset is declared."
        presetsNotAnArray: "variablePresets.presets ei ole taulukko, joten esijoukkoa ei ole ilmoitettu.",
        // [Auto-translated] "Preset #{index} is not an object."
        presetNotAnObject: "Esiasetus #{index} ei ole objekti.",
        // [Auto-translated] "Preset #{index} has no name, so nothing can reference it."
        presetNameMissing: "Esiasetuksella #{index} ei ole nimeä, joten mikään ei voi viitata siihen.",
        // [Auto-translated] "Preset \"{preset}\" carries no variables object, so it sets nothing."
        presetVariablesNotAnObject: "Esiasetus \"{preset}\" ei kanna muuttujien objektia, joten se ei aseta mitään.",
        // [Auto-translated] "Preset \"{preset}\" is declared twice - a lookup by that name answers with the first one."
        duplicateName: "Esiasetus \"{preset}\" julistetaan kahdesti – kyseisen nimen haku vastaa ensimmäisellä hakulla.",
        // [Auto-translated] "Preset \"{preset}\" sets \"{variable}\", which the variable definition does not declare."
        unknownVariable: "Esiasetus \"{preset}\" asettaa \"{muuttuja}\", jota muuttujan määritelmä ei ilmoita.",
        // [Auto-translated] "Preset \"{preset}\" sets \"{variable}\" to a value the variable definition rejects: {errors}"
        invalidValue: "Preset \"{preset}\" asettaa \"{variable}\" arvoksi, jonka muuttujan määritelmä hylkää: {errors}"
      },
      "expression/unknown-function": {
        // [Auto-translated] "The function \"{functionName}\" is not registered."
        notRegistered: "Funktiota \"{functionName}\" ei rekisteröidy."
      },
      "cycle/calculated-value": {
        // [Auto-translated] "The calculated value \"{names}\" references itself in its own expression."
        self: "Laskettu arvo \"{names}\" viittaa itseensä omassa lausekkeessaan.",
        // [Auto-translated] "Calculated values {names} depend on each other."
        loop: "Lasketut arvot {nimet} riippuvat toisistaan."
      },
      "cycle/trigger": {
        // [Auto-translated] "The trigger reacts to the value it sets itself (\"{setToName}\")."
        self: "Laukaisija reagoi itselleen asettamaansa arvoon (\"{setToName}\").",
        // [Auto-translated] "Triggers form a loop through the values they set: {setRoots}."
        loop: "Triggerit muodostavat silmukan niiden arvojen läpi: {setRoots}."
      },
      "cycle/value-write": {
        // [Auto-translated] "The {label} computes the value it writes from that value itself - each run starts from the previous result, so the value depends on how many times it runs."
        self: "{label} laskee itse kirjoittamansa arvon – jokainen ajo alkaa edellisestä tuloksesta, joten arvo riippuu siitä, kuinka monta kertaa se suoritetaan.",
        // [Auto-translated] "The {label} only copies the value it writes, so it never sets a value."
        copiesItself: "{label} kopioi vain kirjoittamansa arvon, joten se ei koskaan aseta arvoa.",
        // [Auto-translated] "Values are written in a loop: {chain}. Each write reruns the expressions that read it, so the final values depend on the order the questions are answered in."
        loop: "Arvot kirjoitetaan silmukassa: {chain}. Jokainen kirjoitus toistaa lausekkeet, jotka sen lukevat, joten lopulliset arvot riippuvat siitä, missä järjestyksessä kysymyksiin vastataan."
      },
      "expression/unknown-choice": {
        // [Auto-translated] "The condition compares \"{name}\" to {values} - not among its choices. Available: {available}."
        notAmongChoices: "Ehto vertaa \"{name}\" ja {values} - ei sen valinnoissa. Saatavilla: {available}.",
        // [Auto-translated] "The condition compares \"{name}\" to {values} - no choice value contains it. Available: {available}."
        noChoiceContains: "Ehto vertaa \"{name}\" ja {values} – mikään valintaarvo ei sisällä sitä. Saatavilla: {available}."
      },
      "expression/type-mismatch": {
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" ({questionType}) has no value to compare."
        "no-value": "Ehto koskee \"{operator}\" \"{name}\":ään: \"{recordName}\" ({questionType}) ei ole verrattavissa arvoa.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" holds {valueShapeText} - ordering and arithmetic operators do not apply to it."
        "non-scalar": "Ehto koskee \"{operator}\" myös \"{name}\":a: \"{recordName}\" sisältää {valueShapeText} – järjestys- ja aritmeettiset operaattorit eivät koske sitä.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is a boolean question - ordering operators do not apply to it."
        "boolean-ordering": "Ehto koskee \"{operator}\" myös \"{name}\":a: \"{recordName}\" on totuusarvokysymys – järjestysoperaattorit eivät koske sitä.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is a text question - its value is a string, so numeric comparison relies on implicit conversion."
        "text-ordering": "Ehto koskee \"{operator}\" myös \"{name}\": \"{recordName}\" on tekstikysymys – sen arvo on merkkijono, joten numeerinen vertailu perustuu implisiittiseen muunnokseen.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" holds a date string - comparing it to the number {constValue} cannot hold."
        "date-vs-number": "Ehto koskee \"{operator}\" myös \"{name}\":a: \"{recordName}\" sisältää päivämääräjonon – verratessa sitä numeroon {constValue} ei voi pitää.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is numeric - comparing it to the string \"{constValue}\" cannot hold."
        "number-vs-string": "Ehto soveltaa \"{operator}\" \"{name}\":ään: \"{recordName}\" on numeerinen – vertaaminen merkkijonoon \"{constValue}\" ei pidä paikkaansa.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" holds an array of selected values, so \"=\" compares the whole array."
        "array-vs-scalar": "Ehto koskee \"{operator}\" \"{name}\":a: \"{recordName}\" sisältää taulukon valittuja arvoja, joten \"=\" vertaa koko taulukkoa.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is a boolean question - comparing it to {constValue} cannot hold."
        "boolean-vs-const": "Ehto koskee \"{operator}\" myös \"{name}\":ää: \"{recordName}\" on totuusarvokysymys – vertaaminen {constValue}:ään ei pidä paikkaansa."
      },
      "expression/contradiction": {
        // [Auto-translated] "The {prop} \"{expression}\" is always false, so \"{name}\" is never shown."
        alwaysFalse: "{prop} \"{expression}\" on aina epätosi, joten \"{name}\" ei koskaan näytetä.",
        // [Auto-translated] "The {prop} \"{expression}\" never holds, because {facts}."
        alwaysFalseViaConstants: "{Prop} \"{expression}\" ei koskaan päde, koska {faktat}.",
        // [Auto-translated] "The {prop} \"{expression}\" never holds - no allowed value satisfies it: {facts}."
        outOfRange: "{prop} \"{expression}\" ei koskaan päde – mikään sallittu arvo ei täytä sitä: {facts}.",
        // [Auto-translated] "The {prop} \"{expression}\" contradicts itself: {facts}."
        unsatisfiable: "{prop} \"{expression}\" on ristiriidassa: {facts}."
      },
      "expression/meaningless-condition": {
        // [Auto-translated] "The {prop} \"{expression}\" is always true, so it decides nothing."
        alwaysTrue: "{prop} \"{lauseke}\" on aina tosi, joten se ei ratkaise mitään.",
        // [Auto-translated] "The {prop} \"{expression}\" is arithmetic, not a comparison, so it never gives a yes or no."
        notABoolean: "{Prop} \"{lauseke}\" on aritmetiikkaa, ei vertailua, joten se ei koskaan anna kyllä tai ei.",
        // [Auto-translated] "Part of the {prop} \"{expression}\" has a result that is known upfront."
        meaninglessFragment: "Osa {prop} \"{expression}\" -lauseesta saa tuloksen, joka on tiedossa etukäteen.",
        // [Auto-translated] "The {prop} \"{expression}\" always holds, because {facts} - it decides nothing."
        alwaysTrueViaConstants: "{Prop} \"{expression}\" pätee aina, koska {faktat} - se ei ratkaise mitään."
      },
      "expression/no-reference": {
        // [Auto-translated] "The {prop} \"{expression}\" does not read any question or variable."
        noReference: "{prop} \"{expression}\" ei lue mitään kysymystä tai muuttujaa."
      },
      "value/not-a-choice": {
        // [Auto-translated] "The default value of \"{name}\" is {valuesText}, which it can never hold. Allowed: {availableText}."
        defaultValue: "\"{name}\" oletusarvo on {valuesText}, jota se ei koskaan voi pitää. Sallittu: {availableText}.",
        // [Auto-translated] "The correct answer of \"{name}\" is {valuesText}, which it can never hold. Allowed: {availableText}."
        correctAnswer: "Oikea vastaus \"{name}\" on {valuesText}, jota se ei koskaan voi pitää. Sallittu: {availableText}.",
        // [Auto-translated] "The trigger sets \"{name}\" to {valuesText}, which it can never hold. Allowed: {availableText}."
        triggerSetValue: "Laukaisin asettaa \"{name}\" muotoon {valuesText}, jota se ei koskaan voi pitää sisällään. Sallittu: {availableText}.",
        // [Auto-translated] "The default row value sets \"{name}\" to {valuesText}, which it can never hold. Allowed: {availableText}."
        defaultRowValue: "Oletusriviarvo asettaa \"{name}\" muotoon {valuesText}, jota se ei voi koskaan pitää. Sallittu: {availableText}.",
        // [Auto-translated] "The default panel value sets \"{name}\" to {valuesText}, which it can never hold. Allowed: {availableText}."
        defaultPanelValue: "Oletuspaneelin arvo asettaa \"{name}\" muotoon {valuesText}, jota se ei voi koskaan pitää. Sallittu: {availableText}.",
        // [Auto-translated] "The {prop} of \"{name}\" names \"{key}\" - no such row. Available: {availableText}."
        unknownRowKey: "\"{name}\":n {prop} nimeä \"{key}\" – ei tällaista riviä. Saatavilla: {availableText}.",
        // [Auto-translated] "The {prop} of \"{name}\" names \"{key}\" - no such column. Available: {availableText}."
        unknownColumnKey: "\"{name}\":n {prop} nimeää \"{key}\" - ei tällaista sarakkeeta. Saatavilla: {availableText}.",
        // [Auto-translated] "The {prop} of \"{name}\" names \"{key}\" - no such template question. Available: {availableText}."
        unknownQuestionKey: "\"{name}\":n {prop} nimeä \"{key}\" – tällaista mallipohjakysymystä ei ole. Saatavilla: {availableText}.",
        // [Auto-translated] "The copyvalue trigger copies \"{fromName}\" into \"{setToName}\", but \"{fromName}\" holds {sourceShapeText} and \"{setToName}\" holds {targetShapeText}."
        copyValueShape: "Copyvalue-laukaisija kopioi \"{fromName}\" muotoon \"{setToName}\", mutta \"{fromName}\" sisältää {sourceShapeText} ja \"{setToName}\" sisältää {targetShapeText}.",
        // [Auto-translated] "The copyvalue trigger copies \"{fromName}\" into \"{setToName}\", but no value of \"{fromName}\" is among the values \"{setToName}\" can hold. Allowed: {availableText}."
        copyValueNoOverlap: "Copyvalue-trigger kopioi \"{fromName}\" muotoon \"{setToName}\", mutta mikään \"{fromName}\" -arvo ei kuulu niihin arvoihin, joita \"{setToName}\" voi pitää. Sallittu: {availableText}."
      },
      "choices/dead-source": {
        // [Auto-translated] "\"{name}\" copies its choices from \"{source}\", but no question with that name exists."
        missing: "\"{name}\" kopioi valintansa sanasta \"{source}\", mutta kyseisestä nimestä ei ole epäilystäkään.",
        // [Auto-translated] "\"{name}\" copies its choices from itself."
        self: "\"{name}\" kopioi valintansa itseltään.",
        // [Auto-translated] "\"{name}\" copies its choices from \"{source}\" ({sourceType}), which provides neither choices nor an array of values."
        "not-a-source": "\"{name}\" kopioi valintansa \"{source}\" ({sourceType}), joka ei tarjoa vaihtoehtoja eikä arvotaulukkoa.",
        // [Auto-translated] "\"{name}\" reads {prop} \"{field}\" from \"{source}\", but {sourceType} \"{source}\" has no such {fieldNoun}."
        "missing-field": "\"{name}\" lukee {prop} \"{field}\" sanasta \"{source}\", mutta {sourceType} \"{source}\" ei sisällä tällaista {fieldNoun}."
      },
      "choices/duplicate": {
        // [Auto-translated] "Another item of the {prop} of \"{name}\" already has the value {valueText} - the run time keeps both items."
        duplicateValue: "Toinen {prop}:n alkio \"{name}\" sisältää jo arvon {valueText} – suoritusaika säilyttää molemmat kohteet.",
        // [Auto-translated] "The choices of \"{name}\" contain {valueText} while {toggleProp} is on - it collides with the built-in {specialItemText} item."
        specialItemCollision: "Valinnat \"{name}\" sisältävät {valueText}, kun taas {toggleProp} on päällä – se törmää sisäänrakennettuun {specialItemText} -kohteeseen."
      },
      "trigger/unknown-target": {
        // [Auto-translated] "The {trigger} trigger targets page \"{name}\", which does not exist."
        pageNotFound: "{trigger} kohdistuu sivuun \"{name}\", jota ei ole olemassa.",
        // [Auto-translated] "The {trigger} trigger targets \"{name}\", but {containerType} \"{root}\" has no {segmentNoun} \"{segment}\"."
        segmentNotFound: "{trigger} kohdistuu \"{name}\", mutta {containerType} \"{root}\" ei sisällä {segmentNoun} \"{segment}\".",
        // [Auto-translated] "The {trigger} trigger {verb} \"{name}\", but no {kindText} with that name exists."
        rootNotFound: "{trigger} laukaisee {verbin} \"{name}\", mutta sillä nimellä ei ole {kindText} tunnettua."
      },
      "trigger/unknown-type": {
        // [Auto-translated] "The trigger type \"{type}\" is not known."
        unknownType: "Laukaisutyyppiä \"{type}\" ei tunneta.",
        // [Auto-translated] "The trigger has no type."
        noType: "Liipaisimella ei ole tyyppiä."
      },
      "validator/unknown-type": {
        // [Auto-translated] "The validator type \"{type}\" of \"{name}\" is not known."
        unknownType: "Validointityyppiä \"{type}\" \"{name}\" ei tunneta.",
        // [Auto-translated] "A validator of \"{name}\" has no type."
        noType: "\"{name}\":n validoijalla ei ole tyyppiä."
      },
      "validator/dead": {
        // [Auto-translated] "The {validatorType} validator of \"{name}\" {effectText}: {causeText} ({questionType})."
        wrongValueShape: "{{name}\" {effectText}: {causeText} ({questionType}) {validatorType} validaattori.",
        // [Auto-translated] "The {validatorType} validator of \"{name}\" requires at least {min} and at most {max} - no answer satisfies it."
        minAboveMax: "{validatorType}-validaattori \"{name}\":lle vaatii vähintään {min} ja korkeintaan {max} – mikään vastaus ei täytä sitä.",
        // [Auto-translated] "The answercount validator of \"{name}\" requires at least {minCount} answers, above the {selectable} choices that can be selected together."
        minCountAboveChoices: "Answercount-validaattori \"{name}\":lle vaatii vähintään {minCount} vastaukset, enemmän kuin {valittavissa} vaihtoehdot, jotka voidaan valita yhdessä.",
        // [Auto-translated] "The regex validator of \"{name}\" has a pattern the engine rejects: {error}."
        invalidRegex: "Regex-validaattorilla \"{name}\" on kaava, jonka moottori hylkää: {error}.",
        // [Auto-translated] "The expression validator of \"{name}\" has no expression, so it always passes."
        emptyExpression: "Lausekkeen validaattorilla \"{name}\" ei ole lauseketta, joten se menee aina läpi."
      },
      "element/count-contradiction": {
        // [Auto-translated] "The {minProp} of \"{name}\" is {min}, above its {maxProp} of {max} - the run time silently adjusts one of them."
        minAboveMax: "{{name}\":n {minProp} on {min}, sen {maxProp} yläpuolella {max} – suoritusaika säätää hiljaisesti yhtä niistä.",
        // [Auto-translated] "The {countProp} of \"{name}\" is {count}, {direction} its {boundProp} of {bound} - the run time clamps it."
        countOutOfBounds: "\"{name}\" {countProp} on {count}, {direction} sen {boundProp} on {bound} - suoritusaika rajoittaa sitä.",
        // [Auto-translated] "The {stepProp} of \"{name}\" is {step}, but the range it steps through ({minProp}..{maxProp}) spans only {range} - the run time clamps it."
        stepAboveRange: "\"{name}\":n {stepProp} on {step}, mutta se alue, jonka läpi se astuu ({minProp}.. {maxProp}) kattaa vain {range} – suoritusaika rajoittaa sitä.",
        // [Auto-translated] "The minSelectedChoices of \"{name}\" is {min}, above the {selectable} choices that can be selected together - the question can never be answered."
        minAboveChoicesCount: "\"{name}\" minSelectedChoices on {min}, yläpuolella {valittavissa} valinnoissa, jotka voidaan valita yhdessä – kysymykseen ei koskaan voi vastata."
      },
      "element/never-visible": {
        // [Auto-translated] "\"{name}\" can never become visible: its visibleIf reads {reads}, which {deadClause}, so the condition never holds."
        dependsOnDeadValue: "\"{name}\" ei voi koskaan tulla näkyväksi: sen visibleIf lukee {reads}, mikä {deadClause}, joten ehto ei koskaan päde."
      },
      "mask/mismatch": {
        // [Auto-translated] "The maskType \"{maskType}\" of \"{name}\" is not a known mask - the run time falls back to no mask at all."
        unknownMaskType: "Maskityyppi \"{maskType}\" tai \"{name}\" ei ole tunnettu maski – suoritusaika palautuu siihen, ettei maskia ole lainkaan.",
        // [Auto-translated] "The maskSettings of \"{name}\" set \"{key}\", which is not a property of the \"{maskType}\" mask - the run time drops it silently."
        unknownSettingsKey: "\"{name}\":n mask-asetukset asettavat \"{key}\", joka ei ole \"{maskType}\"-maskin ominaisuus – suoritusaika pudottaa sen hiljaisesti.",
        // [Auto-translated] "The maskSettings of \"{name}\" are set without a maskType - the run time keeps only \"saveMaskedValue\" and drops the rest."
        settingsWithoutMask: "\"{name}\":n maskiasetukset asetetaan ilman maskityyppiä – suoritusaika säilyttää vain \"saveMaskedValue\" ja poistaa loput.",
        // [Auto-translated] "The {maskType} mask of \"{name}\" applies to no input: inputType \"{inputType}\" is masked only for text and tel."
        maskInertForInputType: "\"{name}\":n {maskType} maski koskee ei syötettä: inputType \"{inputType}\" on peitetty vain tekstille ja telille.",
        // [Auto-translated] "The datetime mask of \"{name}\" sets min/max without a pattern - the bounds apply to the pattern's date parts, so without one they do nothing."
        minMaxWithoutPattern: "Datetime-maski \"{name}\" asettaa min/maxin ilman kuviota – rajat koskevat kaavan päivämääräosia, joten ilman sitä ne eivät tee mitään.",
        // [Auto-translated] "The {maskType} mask of \"{name}\" allows at least {min} and at most {max} - no value satisfies it."
        minAboveMax: "{maskType}-maski \"{name}\" sallii vähintään {min} ja korkeintaan {max} - mikään arvo ei tyydytä sitä."
      },
      "page/empty": {
        // [Auto-translated] "The dynamic panel \"{name}\" has an empty template - its panels have nothing to render."
        emptyTemplate: "Dynaamisessa paneelissa \"{name}\" on tyhjä mallipohja – sen paneeleissa ei ole mitään renderöitävää.",
        // [Auto-translated] "The {kindText} \"{name}\" has no elements."
        noElements: "{kindText} \"{name}\" ei sisällä alkioita.",
        // [Auto-translated] "The {kindText} \"{name}\" has no elements that can ever render - every element is hidden, guarded by a condition that never holds, or empty."
        noRenderableElements: "{kindText} \"{name}\" ei sisällä elementtejä, jotka voisivat koskaan renderöidä – jokainen alkio on piilotettu, suojattu ehdolla, joka ei koskaan päde, tai tyhjä.",
        // [Auto-translated] "The detail elements of \"{name}\" are never shown: its detailPanelMode is \"none\", which is the default."
        detailElementsHidden: "\"{name}\":n yksityiskohtaisia elementtejä ei koskaan näytetä: sen detailPanelMode on \"none\", joka on oletus."
      }
    },
    // Clauses appended to a base message, in this order
    suffixes: {
      // [Auto-translated] "Position: {0}."
      atPosition: "Sijainti: {0}.", // {0} character offset
      // [Auto-translated] "It was built from the legacy name, operator and value properties of the trigger."
      fromLegacyTrigger: "Se rakennettiin laukaisimen perintönimen, operaattorin ja arvon ominaisuuksista.",
      // [Auto-translated] "Inside: {0}."
      inScope: "Sisällä: {0}.", // {0} name of the namespace
      // [Auto-translated] "Did you mean \"{0}\"?"
      didYouMean: "Tarkoititko \"{0}\"?",
      // [Auto-translated] "If it is a custom component, pass its definition to the linter to enable full analysis."
      customComponentHint: "Jos kyseessä on mukautettu komponentti, välitä sen määritelmä linterille täydellisen analyysin mahdollistamiseksi.",
      // [Auto-translated] "Register the function before linting, or list it in the linter options."
      registerFunctionHint: "Rekisteröi funktio ennen linttausta tai listaa se linter-asetuksiin.",
      // [Auto-translated] "A misspelled type is silently dropped at run time, and a custom trigger is not covered by the target and cycle checks."
      triggerTypeDroppedHint: "Väärin kirjoitettu tyyppi pudotetaan hiljaisesti ajonhetkellä, eikä mukautettu laukaisin ole kohteen ja syklin tarkistuksissa.",
      // [Auto-translated] "If it is a variable set at run time, list it in the linter options."
      knownVariablesHint: "Jos kyseessä on muuttuja, joka on asetettu ajonaikaisesti, listaa se linter-asetuksissa.",
      // [Auto-translated] "The loop may be unreachable if the trigger conditions never hold together - verify the expressions."
      loopMayBeUnreachable: "Silmukka voi olla saavuttamaton, jos laukaisuehdot eivät koskaan pysy yhdessä – tarkista lausekkeet.",
      // [Auto-translated] "A defaultValueExpression applies only until its question is answered."
      defaultValueExpressionNote: "defaultValueExpression pätee vain, kunnes sen kysymykseen on vastattu.",
      // [Auto-translated] "In expression: {0}"
      inExpression: "Ilmaisussa: {0}", // {0} the expression the defect was found in
      // [Auto-translated] "Referenced in bindings."
      inBindings: "Viitataan sidoksissa.",
      // [Auto-translated] "Referenced in the choicesByUrl {0}."
      inChoicesByUrl: "Viitataan choicesByUrl-{0}.", // {0} the url or the path property
      // [Auto-translated] "Referenced in the \"{0}\" text."
      inText: "Viitataan \"{0}\"-tekstissä.", // {0} the localizable property the text belongs to
      // [Auto-translated] "{0}() reads that name from every entry of {1} \"{2}\"."
      functionArgInContainer: "{0} () lukee kyseisen nimen jokaisesta {1} \"{2}\"-merkinnästä.",
      // [Auto-translated] "The {0}() argument names no question, panel or page."
      functionArgStandalone: "{0}() argumentti ei nimeä mitään kysymystä, paneelia tai sivua.",
      // [Auto-translated] "The deserializer drops a key it does not know."
      deserializerDropsKey: "Deserialisaattori pudottaa avaimen, jota se ei tunne.",
      // [Auto-translated] "The deserializer drops a validator it cannot resolve, so nothing validates."
      validatorDroppedHint: "Deserialisaattori pudottaa validaattorin, jota se ei pysty ratkaisemaan, joten mikään ei validoi.",
      // [Auto-translated] "The inputType is \"{0}\"."
      validatorInputType: "InputType on \"{0}\".",
      // [Auto-translated] "It is the data key of \"{0}\"."
      dataKeyOwner: "Se on \"{0}\":n dataavain." // {0} the element that answers under it
    },
    // The facts a contradiction rests on. {ref} is a reference as an expression writes it,
    facts: {
      // [Auto-translated] ", "
      separator: ",",
      // [Auto-translated] " and "
      and: "ja",
      // [Auto-translated] "{ref} is always {value}"
      constant: "{ref} on aina {value}",
      // [Auto-translated] "{ref} is {bounds}"
      range: "{ref} on {rajat}",
      // [Auto-translated] "at least {0}"
      atLeast: "Vähintään {0}",
      // [Auto-translated] "at most {0}"
      atMost: "korkeintaan {0}",
      conflict: {
        // [Auto-translated] "{ref} cannot be both {values}"
        equalValues: "{ref} ei voi olla molempia {arvoja}",
        // [Auto-translated] "{ref} cannot be {value} and not be it"
        equalAndNotEqual: "{viite} ei voi olla {arvo} eikä olla se",
        // [Auto-translated] "{ref} cannot be empty and be {value}"
        emptyAndValue: "{ref} ei voi olla tyhjä ja olla {value}",
        // [Auto-translated] "{ref} cannot be empty and not empty"
        emptyAndNotEmpty: "{ref} ei voi olla tyhjä eikä tyhjä",
        // [Auto-translated] "{ref} cannot be above {min} and below {max}"
        impossibleBounds: "{ref} ei saa olla yli {min} ja alle {max}",
        // [Auto-translated] "{ref} is asked to be one of no value at all"
        emptySet: "{viite} pyydetään olemaan täysin arvoton"
      }
    },
    // Scope hints of reference/unknown. {0} is the expression variable the hint is about.
    hints: {
      // [Auto-translated] "\"{0}.\" references are only available inside a matrix cell or a matrix detail panel."
      rowScopePrefix: "\"{0}.\" -viittaukset ovat saatavilla vain matriisisolussa tai matriisiyksityiskohtapaneelissa.",
      // [Auto-translated] "\"{0}\" is only available inside a matrix cell or a matrix detail panel."
      rowScopeStandalone: "\"{0}\" on saatavilla vain matriisisolun tai matriisiyksityiskohtapaneelin sisällä.",
      // [Auto-translated] "\"{0}.\" references are only available inside a dynamic panel or a panel container."
      panelScopePrefix: "\"{0}.\" -viittaukset ovat saatavilla vain dynaamisessa paneelissa tai paneelisäiliössä.",
      // [Auto-translated] "\"{0}.\" references are only available inside a dynamic panel."
      panelSiblingPrefix: "\"{0}.\" -viittaukset ovat saatavilla vain dynaamisen paneelin sisällä.",
      // [Auto-translated] "\"{0}\" is only available inside a dynamic panel."
      panelStandalone: "\"{0}\" on saatavilla vain dynaamisessa paneelissa.",
      // [Auto-translated] "\"{0}\" is only available inside choice, row and column conditions."
      itemScope: "\"{0}\" on saatavilla vain valinta-, rivi- ja sarakkeehtojen sisällä.",
      // [Auto-translated] "\"{0}.\" references are only available inside a composite question."
      compositeScopePrefix: "\"{0}.\" -viitteet ovat saatavilla vain koostetehtävässä.",
      // [Auto-translated] "\"{0}\" is not available inside an inArray filter, which runs against the item and then the survey."
      inArrayFilterScope: "\"{0}\" ei ole saatavilla inArray-suodattimessa, joka toimii kohteen ja sitten kyselyn kanssa.",
      // [Auto-translated] "\"{0}\" is a column of this matrix - reference it with the row prefix."
      matrixColumn: "\"{0}\" on tämän matriisin sarake – viittaa siihen rivin etuliitteellä.",
      // [Auto-translated] "\"{0}\" is a question of this dynamic panel - reference it with the panel prefix."
      panelQuestion: "\"{0}\" on tämän dynaamisen paneelin kysymys – viittaa siihen paneelin etuliitteellä."
    },
    // Prose the linter reports as a "suggestion" instead of an identifier
    suggestions: {
      // [Auto-translated] "Set inputType: \"number\" on \"{0}\" if it collects numbers."
      setNumberInputType: "Aseta inputType: \"number\" päälle \"{0}\", jos se kerää numeroita.",
      // [Auto-translated] "Use \"contains\" or \"anyof\" for multi-select values."
      useContainsOrAnyof: "Käytä \"contains\" tai \"anyof\" monivalintaarvoihin."
    },
    // Terms the linter splices into a message as a raw code identifier
    terms: {
      containerKind: {
        // [Auto-translated] "page"
        page: "sivu",
        // [Auto-translated] "panel"
        panel: "paneeli"
      },
      // which of the three name properties shadows a built-in variable
      nameKind: {
        // [Auto-translated] "name"
        name: "Nimi",
        // [Auto-translated] "valueName"
        valueName: "valueName",
        // [Auto-translated] "name"
        calculatedValue: "Nimi"
      },
      // the owner of a shadowed name, when the finding carries no element type
      nameOwner: {
        // [Auto-translated] "calculated value"
        calculatedValue: "Laskettu arvo",
        // [Auto-translated] "element"
        default: "alkio"
      },
      // the owner of a property, when the JSON gives it no name of its own
      owner: {
        // [Auto-translated] "the survey"
        survey: "Kartoitus",
        // [Auto-translated] "the {0}"
        className: "{0}"
      },
      specialItem: {
        // [Auto-translated] "Other"
        other: "Muut",
        // [Auto-translated] "None"
        none: "Ei mitään",
        // [Auto-translated] "Refuse to answer"
        refuse: "Kieltäydy vastaamasta",
        // [Auto-translated] "Don't know"
        dontknow: "Ei tiedä"
      },
      deadValidatorEffect: {
        // [Auto-translated] "never fires"
        neverFires: "ei koskaan ammu",
        // [Auto-translated] "rejects every answer"
        rejectsEveryAnswer: "hylkää kaikki vastaukset",
        // [Auto-translated] "cannot validate"
        default: "ei voi validoida"
      },
      // what the answer's shape does to the validator
      deadValidatorCause: {
        // [Auto-translated] "the question holds no answer to validate"
        noAnswer: "Kysymykseen ei ole vastausta validoitavaksi",
        // [Auto-translated] "a length is read off a text value, and this answer has none"
        textLength: "tekstiarvosta luetaan pituus, eikä tässä vastauksessa ole mitään",
        // [Auto-translated] "the answer is not a number and never can be"
        notANumber: "Vastaus ei ole luku, eikä sitä voi koskaan olla",
        // [Auto-translated] "a number never matches an e-mail address"
        numberVsEmail: "numero ei koskaan vastaa sähköpostiosoitetta",
        // [Auto-translated] "the answer is not a list of values"
        notAList: "Vastaus ei ole arvolista",
        // [Auto-translated] "the answer is not a value it can check"
        default: "Vastaus ei ole arvo, jota se voi tarkistaa"
      },
      valueShape: {
        // [Auto-translated] "an array"
        array: "taulukko",
        // [Auto-translated] "an object"
        object: "objekti"
      },
      dropdownRowSharer: {
        // [Auto-translated] "a row of matrix"
        matrix: "matriisirivi",
        // [Auto-translated] "an item of multipletext"
        multipletext: "monitekstin alkio",
        // [Auto-translated] "a row or item of a question"
        default: "rivi tai kysymys"
      },
      sharedValueShape: {
        // [Auto-translated] "an array of objects"
        records: "taulukko objekteja",
        // [Auto-translated] "an object"
        object: "objekti",
        // [Auto-translated] "a plain value"
        plain: "pelkkä arvo",
        // [Auto-translated] "a value"
        default: "arvo"
      },
      // the shapes the two ends of a copyvalue trigger hold
      copyShape: {
        // [Auto-translated] "an array of selected values"
        array: "valikoitujen arvojen taulukko",
        // [Auto-translated] "a single value"
        scalar: "Yksi arvo",
        // [Auto-translated] "a value"
        default: "arvo"
      },
      // whether a row/panel count falls below its minimum or above its maximum
      countDirection: {
        // [Auto-translated] "below"
        below: "alla",
        // [Auto-translated] "above"
        above: "yllä"
      },
      // the verb of element/never-visible, by the number of questions the condition reads
      deadValueClause: {
        // [Auto-translated] "is never visible and never receives a value"
        one: "ei ole koskaan näkyvissä eikä koskaan saa arvoa",
        // [Auto-translated] "are never visible and never receive a value"
        many: "eivät koskaan ole näkyviä eivätkä saa arvoa"
      },
      targetKind: {
        // [Auto-translated] "question"
        question: "Kysymys",
        // [Auto-translated] "question or variable"
        questionvalue: "kysymys vai muuttuja",
        // [Auto-translated] "page"
        page: "sivu"
      },
      triggerVerb: {
        // [Auto-translated] "reads"
        fromName: "lukee",
        // [Auto-translated] "navigates to"
        gotoName: "navigoi kohtaan",
        // [Auto-translated] "sets"
        default: "Joukot"
      },
      // no "operator" table on purpose: an operator stays the identifier the JSON spells,
      sourceField: {
        // [Auto-translated] "template question"
        paneldynamic: "Mallipohjakysymys",
        // [Auto-translated] "column"
        default: "Pylväs"
      },
      // the noun for the container level an unknown trigger-target segment belongs to
      segmentNoun: {
        // [Auto-translated] "template question"
        paneldynamic: "Mallipohjakysymys",
        // [Auto-translated] "column"
        matrixdynamic: "Pylväs",
        // [Auto-translated] "item"
        multipletext: "Tuote",
        // [Auto-translated] "row"
        matrix: "Rivi",
        // [Auto-translated] "row"
        matrixdropdownRow: "Rivi",
        // [Auto-translated] "column"
        matrixdropdownColumn: "Pylväs",
        // [Auto-translated] "field"
        default: "Kenttä"
      }
    }
  },
  // Localized default JSON for new questions (see settings.toolbox.defaultJSON)
  defaultJson: {
    choices: [
      {
        value: "item1",
        // "Item 1"
        text: "Kohta 1"
      },
      {
        value: "item2",
        // "Item 2"
        text: "Kohta 2"
      },
      {
        value: "item3",
        // "Item 3"
        text: "Kohta 3"
      }
    ],
    columns: [
      {
        value: "column1",
        // "Column 1"
        text: "Sarake 1"
      },
      {
        value: "column2",
        // "Column 2"
        text: "Sarake 2"
      },
      {
        value: "column3",
        // "Column 3"
        text: "Sarake 3"
      }
    ],
    rows: [
      {
        value: "row1",
        // "Row 1"
        text: "Rivi 1"
      },
      {
        value: "row2",
        // "Row 2"
        text: "Rivi 2"
      }
    ],
    matrixColumns: [
      {
        name: "column1",
        // "Column 1"
        title: "Sarake 1"
      },
      {
        name: "column2",
        // "Column 2"
        title: "Sarake 2"
      },
      {
        name: "column3",
        // "Column 3"
        title: "Sarake 3"
      }
    ]
  },
  expressionFunctions: {
    age: {
      // [Auto-translated] "Calculates the number of full years since a birth date."
      description: "Laskee kokonaiset vuodet syntymäpäivästä.",
      params: {
        // [Auto-translated] "The date of birth, usually read from a question such as {birthdate}."
        birthdate: "Syntymäaika, yleensä luetaan kysymyksestä, kuten {birthdate}."
      }
    },
    avg: {
      // [Auto-translated] "Calculates the average of numbers provided individually or in arrays."
      description: "Laskee yksittäisesti tai taulukoissa annettujen lukujen keskiarvon.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to average."
        values: "Yksittäiset luvut tai lukutaulukot keskiarvoistettavaksi."
      }
    },
    avgInArray: {
      // [Auto-translated] "Calculates the average of the numbers from a specified data field in a collection of items."
      description: "Laskee määritellyn tietokentän lukujen keskiarvon kokoelmassa.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "Luettavien kohteiden kokoelma, kuten Multi-Select Matrix, Dynamic Matrix tai Dynamic Panel -vastaus, johon viitataan '{orders}'.",
        // [Auto-translated] "The quoted name of the data field to average, such as a matrix column or panel question named `'quantity'`."
        valueField: "Keskiarvoistettavan tietokentän lainausmerkitty nimi, kuten matriisisarake tai paneelikysymys nimeltä ''määrä''.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`."
        filter: "Lauseke, joka valitsee kohteet niiden kenttäarvojen perusteella, kuten '{price} > 0'."
      }
    },
    count: {
      // [Auto-translated] "Counts individual values and array items together, including items in nested arrays. Skips `null` and `undefined`."
      description: "Laskee yksittäiset arvot ja taulukon kohteet yhdessä, mukaan lukien sisäkkäisissä taulukoissa olevat kohteet. Ohittaa 'null' ja 'undefined'.",
      params: {
        // [Auto-translated] "Individual values or arrays of values to count."
        values: "Yksittäiset arvot tai arvotaulukot, jotka lasketaan."
      }
    },
    countInArray: {
      // [Auto-translated] "Counts how many items have a nonempty value in the specified data field."
      description: "Laskee, kuinka monella kohteella määritetyssä tietokentässä on ei-tyhjä arvo.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "Luettavien kohteiden kokoelma, kuten Multi-Select Matrix, Dynamic Matrix tai Dynamic Panel -vastaus, johon viitataan '{orders}'.",
        // [Auto-translated] "The quoted name of the data field to check for a value, such as a matrix column or panel question named `'quantity'`."
        valueField: "Tietokentän lainausmerkitty nimi arvon tarkistamista varten, kuten matriisisarake tai paneelikysymys nimeltä ''määrä''.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`."
        filter: "Lauseke, joka valitsee kohteet niiden kenttäarvojen perusteella, kuten '{price} > 0'."
      }
    },
    currentDate: {
      // [Auto-translated] "Returns the current date and time."
      description: "Palauttaa nykyisen päivämäärän ja ajan."
    },
    currentYear: {
      // [Auto-translated] "Obsolete. Use the year() function instead."
      description: "Vanhentunut. Käytä sen sijaan year()-funktiota."
    },
    dateAdd: {
      // [Auto-translated] "Shifts a date by a given number of time units."
      description: "Siirtää päivämäärää tietyllä määrällä aikayksiköitä.",
      params: {
        // [Auto-translated] "The date to shift."
        date: "Muutospäivä.",
        // [Auto-translated] "Number of units to add. Use a negative number to subtract."
        numberToAdd: "Lisättävien yksiköiden määrä. Käytä negatiivista lukua vähentämiseen.",
        // [Auto-translated] "Unit to add or subtract. Use 'days' (default), 'hours', 'minutes', 'seconds', 'months', or 'years'."
        interval: "Yksikkö, johon lisätään tai vähennetään. Käytä 'päiviä' (oletus), 'tunteja', 'minuutteja', 'sekunteja', 'kuukausia' tai 'vuosia'."
      }
    },
    dateDiff: {
      // [Auto-translated] "Measures the difference between two dates in the requested unit."
      description: "Mittaa kahden päivämäärän erotuksen pyydetyssä yksikössä.",
      params: {
        // [Auto-translated] "The start date for the comparison."
        fromDate: "Vertailun aloituspäivä.",
        // [Auto-translated] "The end date for the comparison."
        toDate: "Vertailun päättymispäivä.",
        // [Auto-translated] "Unit of the result. Use 'days' (default), 'hours', 'minutes', 'seconds', 'months', or 'years'."
        interval: "Tuloksen yksikkö. Käytä 'päiviä' (oletus), 'tunteja', 'minuutteja', 'sekunteja', 'kuukausia' tai 'vuosia'."
      }
    },
    day: {
      // [Auto-translated] "Extracts the day of the month from a date as a number from 1 to 31."
      description: "Erottaa kuukauden päivän päivämäärästä numerona 1–31.",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "Päivämääräarvo, kuten {startDate}. Käyttää tämän päivän päivämäärää, jos se on jätetty pois tai tyhjä."
      }
    },
    diffDays: {
      // [Auto-translated] "Obsolete. Use the diffDays() function instead."
      description: "Vanhentunut. Käytä diffDays()-funktiota sen sijaan."
    },
    displayValue: {
      // [Auto-translated] "Looks up the display text for a question's answer."
      description: "Etsii näyttötekstiä kysymyksen vastausta varten.",
      params: {
        // [Auto-translated] "The quoted name of the question, such as 'q1'."
        questionName: "Kysymyksen lainattu nimi, kuten 'q1'.",
        // [Auto-translated] "The answer to look up, such as a choice's stored value. Uses the current answer if omitted or empty."
        value: "Etsittävä vastaus, kuten valinnan tallennettu arvo. Käyttää nykyistä vastausta, jos se on jätetty pois tai tyhjä."
      }
    },
    getComment: {
      // [Auto-translated] "Returns the comment a respondent entered for a question: the one of a given choice, or of the 'Other' item and the question comment."
      description: "Palauttaa vastauksen, jonka vastaaja syötti kysymykseen: valinnan tai 'Muu'-kohdan ja kysymyksen kommentin.",
      params: {
        // [Auto-translated] "Quoted: 'q1'"
        questionName: "Lainaus: 'q1'"
      }
    },
    getDate: {
      // [Auto-translated] "Converts a value to a JavaScript Date."
      description: "Muuntaa arvon JavaScript-päivämääräksi.",
      params: {
        // [Auto-translated] "A date question's answer or a date string, such as '2026-01-15'."
        value: "Päivämääräkysymyksen vastaus tai päivämäärämerkkijono, kuten '2026-01-15'."
      }
    },
    getYear: {
      // [Auto-translated] "Obsolete. Use the year() function instead."
      description: "Vanhentunut. Käytä sen sijaan year()-funktiota."
    },
    hasValue: {
      // [Auto-translated] "Returns true when the survey data holds the key, even when its value is empty (\"\", null, {} or []), and false when the key is missing."
      description: "Palauttaa true:n, kun kyselydatassa on avain, vaikka sen arvo olisi tyhjä (\"\", null, {} tai []), ja epätosi, kun avain puuttuu.",
      params: {
        // [Auto-translated] "A value name or a path, quoted: 'q1', 'panel.q1', 'matrix.row1.col1'"
        name: "Arvon nimi tai polku, lainausmerkitty: 'q1', 'panel.q1', 'matrix.row1.col1'"
      }
    },
    iif: {
      // [Auto-translated] "Chooses between two values based on a condition."
      description: "Valitsee kahden arvon välillä ehdon perusteella.",
      params: {
        // [Auto-translated] "An expression that determines which value to return."
        condition: "Lauseke, joka määrittää, minkä arvon palautetaan.",
        // [Auto-translated] "The result when the condition is truthy."
        valueIfTrue: "Tulos, kun ehto on totuudenmukainen.",
        // [Auto-translated] "The result when the condition is falsy."
        valueIfFalse: "Tulos, kun ehto on väärä."
      }
    },
    isContainerReady: {
      // [Auto-translated] "Returns true if every question in the specified page or panel passes validation."
      description: "Palauttaa true, jos jokainen kysymys määritetyllä sivulla tai paneelissa läpäisee validoinnin.",
      params: {
        // [Auto-translated] "The quoted name of the page or panel to validate, such as 'page1'."
        nameOfPanelOrPage: "Validoitava sivun tai paneelin lainausmerkitty nimi, kuten 'page1'."
      }
    },
    isDisplayMode: {
      // [Auto-translated] "Returns true when the survey is in read-only display mode or preview mode."
      description: "Palauttaa true, kun kysely on vain luku -tilassa tai esikatselutilassa."
    },
    max: {
      // [Auto-translated] "Finds the largest number among individual arguments and array items."
      description: "Löytää suurimman määrän yksittäisistä argumenteista ja taulukon kohteista.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to compare."
        values: "Yksittäisiä numeroita tai numerotaulukoita vertailtavaksi."
      }
    },
    maxInArray: {
      // [Auto-translated] "Finds the largest number in a data field. Returns that number or a value from another field in the same item."
      description: "Löytää suurimman numeron tietokentästä. Palauttaa kyseisen numeron tai arvon toisesta samassa kohteessa olevasta kentästä.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "Luettavien kohteiden kokoelma, kuten Multi-Select Matrix, Dynamic Matrix tai Dynamic Panel -vastaus, johon viitataan '{orders}'.",
        // [Auto-translated] "The quoted name of the data field to compare, such as a matrix column or panel question named `'price'`."
        valueField: "Vertailtavan tietokentän lainausmerkitty nimi, kuten matriisisarake tai paneelikysymys nimeltä ''price''.",
        // [Auto-translated] "A quoted data field name or a filter expression. If you pass a field name, the result comes from the item with the largest number."
        returnFieldOrFilter: "Lainausmerkityn tietokentän nimi tai suodatinlauseke. Jos annat kentän nimen, tulos tulee kohteesta, jolla on suurin numero.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`. Use this parameter when `returnFieldOrFilter` specifies a data field."
        filter: "Lauseke, joka valitsee kohteet niiden kenttäarvojen perusteella, kuten '{price} > 0'. Käytä tätä parametria, kun 'returnFieldOrFilter' määrittää tietokentän."
      }
    },
    min: {
      // [Auto-translated] "Finds the smallest number among individual arguments and array items."
      description: "Löytää pienimmän määrän yksittäisistä argumenteista ja taulukon kohteista.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to compare."
        values: "Yksittäisiä numeroita tai numerotaulukoita vertailtavaksi."
      }
    },
    minInArray: {
      // [Auto-translated] "Finds the smallest number in a data field. Returns that number or a value from another field in the same item."
      description: "Löytää pienimmän numeron tietokentästä. Palauttaa kyseisen numeron tai arvon toisesta saman kohteen kentästä.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "Luettavien kohteiden kokoelma, kuten Multi-Select Matrix, Dynamic Matrix tai Dynamic Panel -vastaus, johon viitataan '{orders}'.",
        // [Auto-translated] "The quoted name of the data field to compare, such as a matrix column or panel question named `'price'`."
        valueField: "Vertailtavan tietokentän lainausmerkitty nimi, kuten matriisisarake tai paneelikysymys nimeltä ''price''.",
        // [Auto-translated] "A quoted data field name or a filter expression. If you pass a field name, the result comes from the item with the smallest number."
        returnFieldOrFilter: "Lainausmerkityn tietokentän nimi tai suodatinlauseke. Jos annat kentän nimen, tulos tulee kohteesta, jolla on pienin numero.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`. Use this parameter when `returnFieldOrFilter` specifies a data field."
        filter: "Lauseke, joka valitsee kohteet niiden kenttäarvojen perusteella, kuten '{price} > 0'. Käytä tätä parametria, kun 'returnFieldOrFilter' määrittää tietokentän."
      }
    },
    month: {
      // [Auto-translated] "Extracts the month from a date as a number from 1 (January) to 12 (December)."
      description: "Poimee kuukauden päivämäärästä numerona 1. (tammikuu) – 12. (joulukuu).",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "Päivämääräarvo, kuten {startDate}. Käyttää tämän päivän päivämäärää, jos se on jätetty pois tai tyhjä."
      }
    },
    propertyValue: {
      // [Auto-translated] "Obsolete. Use a property reference such as `{$q1.visible}` instead."
      description: "Vanhentunut. Käytä sen sijaan ominaisuusviitettä kuten '{$q 1.visible}'.",
      params: {
        // [Auto-translated] "The quoted name of the question, such as 'q1'."
        questionName: "Kysymyksen lainattu nimi, kuten 'q1'.",
        // [Auto-translated] "The quoted name of the property to read, such as 'visible'."
        propertyName: "Luettavan ominaisuuden lainausmerkitty nimi, kuten 'visible'."
      }
    },
    round: {
      // [Auto-translated] "Rounds a number to the nearest value at the specified precision."
      description: "Pyöristää luvun lähimpään arvoon määritetyllä tarkkuudella.",
      params: {
        // [Auto-translated] "The number to round."
        num: "Kierrosluku.",
        // [Auto-translated] "Number of decimal places. Defaults to 0 for rounding to a whole number."
        precision: "Desimaalien lukumäärä. Oletusarvo on 0 pyöristettäessä kokonaislukuon."
      }
    },
    substring: {
      // [Auto-translated] "Extracts a portion of text using zero-based character positions."
      description: "Poimii osan tekstistä käyttäen nollapohjaisia merkkisijainteja.",
      params: {
        // [Auto-translated] "The text to extract from. Numbers are converted to strings before characters are extracted."
        text: "Teksti, josta poimitaan. Numerot muunnetaan merkkijonoiksi ennen merkkien poimimista.",
        // [Auto-translated] "Zero-based position of the first character to include."
        start: "Ensimmäisen mukaan ottavan merkin nolla-pohjainen sijainti.",
        // [Auto-translated] "Zero-based position of the first character to leave out. Defaults to the end of the text."
        end: "Nollapohjainen sijainti ensimmäiselle pois jätetylle merkille. Oletuksena on tekstin loppu."
      }
    },
    sum: {
      // [Auto-translated] "Adds numbers from individual arguments and arrays, including nested arrays."
      description: "Lisää lukuja yksittäisistä argumenteista ja taulukoista, mukaan lukien sisäkkäiset taulukot.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to add."
        values: "Yksittäiset numerot tai numerotaulukot lisättäväksi."
      }
    },
    sumInArray: {
      // [Auto-translated] "Adds the numbers from a specified data field in a collection of items."
      description: "Lisää määritetyn tietokentän numerot kokoelmaan kohteita.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "Luettavien kohteiden kokoelma, kuten Multi-Select Matrix, Dynamic Matrix tai Dynamic Panel -vastaus, johon viitataan '{orders}'.",
        // [Auto-translated] "The quoted name of the data field to sum, such as a matrix column or panel question named `'total'`."
        dataFieldName: "Summattavan tietokentän lainausmerkitty nimi, kuten matriisisarake tai paneelikysymys nimeltä ''total''.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`."
        filter: "Lauseke, joka valitsee kohteet niiden kenttäarvojen perusteella, kuten '{price} > 0'."
      }
    },
    today: {
      // [Auto-translated] "Returns today's date with the time set to `00:00:00.000`. You can add or subtract days."
      description: "Palauttaa tämän päivän päivämäärän, jonka aika on asetettu arvoon '00:00:00.000'. Voit lisätä tai vähentää päiviä.",
      params: {
        // [Auto-translated] "Days to shift from today. Defaults to 0. Use -1 for yesterday."
        daysToAdd: "Päiviä siirtyä tästä päivästä. Oletusarvo on 0. Käytä eilistä -1."
      }
    },
    trunc: {
      // [Auto-translated] "Discards digits beyond the specified number of decimal places."
      description: "Hylkää numerot, jotka ylittävät määritetyn desimaalimäärän.",
      params: {
        // [Auto-translated] "The number to truncate."
        num: "Luku, joka leikataan.",
        // [Auto-translated] "Number of decimal places to keep. Defaults to 0 to keep only the integer part."
        precision: "Säilytettävien desimaalien määrä. Oletuksena arvo on 0, jolloin säilytetään vain kokonaislukuosa."
      }
    },
    weekday: {
      // [Auto-translated] "Extracts the day of the week from a date as a number from 0 (Sunday) to 6 (Saturday)."
      description: "Poimee viikonpäivän päivämäärästä numerona 0:sta (sunnuntai) kuuteen (lauantai).",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "Päivämääräarvo, kuten {startDate}. Käyttää tämän päivän päivämäärää, jos se on jätetty pois tai tyhjä."
      }
    },
    year: {
      // [Auto-translated] "Extracts the calendar year from a date."
      description: "Poimii kalenterivuoden päivämäärästä.",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "Päivämääräarvo, kuten {startDate}. Käyttää tämän päivän päivämäärää, jos se on jätetty pois tai tyhjä."
      }
    }
  }
};
setupLocale({ localeCode: "fi", strings: fiStrings });