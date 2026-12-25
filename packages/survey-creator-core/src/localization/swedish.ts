import { setupLocale } from "survey-creator-core";

export let svStrings = {
  // survey templates
  survey: {
    // [Auto-translated] "Duplicate"
    duplicate: "Duplicera"
  },
  // Creator tabs
  tabs: {
    // "Preview"
    preview: "Testa enkät",
    // "Themes"
    theme: "Teman",
    // "Translations"
    translation: "Översättning",
    // "Designer"
    designer: "Enkät Designer",
    // "JSON Editor"
    json: "JSON Redigering",
    // [Auto-translated] "Logic"
    logic: "Logik"
  },
  // Question types
  qt: {
    // "Default"
    default: "Standard",
    // [Auto-translated] "Checkboxes"
    checkbox: "Kryssrutor",
    // "Long Text"
    comment: "Kommentar",
    // [Auto-translated] "Rich Text"
    richtext: "Rich Text",
    // "Image Picker"
    imagepicker: "Bild-väljare",
    // [Auto-translated] "Ranking"
    ranking: "Rankning",
    // [Auto-translated] "Image"
    image: "Bild",
    // "Dropdown"
    dropdown: "Rullgardinsmeny",
    // [Auto-translated] "Multi-Select Dropdown"
    tagbox: "Listruta med flerval",
    // "File Upload"
    file: "Fil",
    // "HTML"
    html: "Html",
    // "Single-Select Matrix"
    matrix: "Matris (enkel val)",
    // "Multi-Select Matrix"
    matrixdropdown: "Matris(flera val)",
    // "Dynamic Matrix"
    matrixdynamic: "Matris (dynamiska rader)",
    // "Multiple Textboxes"
    multipletext: "Flera texter",
    // [Auto-translated] "Panel"
    panel: "Panel",
    // "Dynamic Panel"
    paneldynamic: "Panel (dynamisk panel)",
    // "Radio Button Group"
    radiogroup: "Radiogrupper",
    // "Rating Scale"
    rating: "Rankning",
    // [Auto-translated] "Slider"
    slider: "Skjutreglage",
    // "Single-Line Input"
    text: "Enkel text",
    // [Auto-translated] "Yes/No (Boolean)"
    boolean: "Ja/Nej (Boolesk)",
    // "Expression (read-only)"
    expression: "Formel",
    // [Auto-translated] "Signature"
    signaturepad: "Underskrift",
    // [Auto-translated] "Filter"
    filter: "Filter",
    // [Auto-translated] "Button Group"
    buttongroup: "Knappgrupp"
  },
  toolboxCategories: {
    // "General"
    general: "Generellt",
    // "Choice Questions"
    choice: "Frågor om val",
    // "Text Input Questions"
    text: "Frågor om textinmatning",
    // "Containers"
    containers: "Behållare",
    // "Matrix Questions"
    matrix: "Matris frågor",
    // [Auto-translated] "Misc"
    misc: "Diverse"
  },
  // Strings in SurveyJS Creator
  ed: {
    // "Default ({0})"
    defaultLocale: "Standard ({0})",
    // "Settings"
    settings: "Enkät inställningar",
    // [Auto-translated] "Open settings"
    settingsTooltip: "Öppna inställningar",
    // [Auto-translated] "Survey Settings"
    surveySettings: "Inställningar för undersökning",
    // [Auto-translated] "Survey settings"
    surveySettingsTooltip: "Inställningar för undersökning",
    // [Auto-translated] "Theme Settings"
    themeSettings: "Tema Inställningar",
    // [Auto-translated] "Theme settings"
    themeSettingsTooltip: "Inställningar för tema",
    // [Auto-translated] "Creator Settings"
    creatorSettingTitle: "Inställningar för kreatör",
    // [Auto-translated] "Show Panel"
    showPanel: "Visa panel",
    // [Auto-translated] "Hide Panel"
    hidePanel: "Dölj panel",
    // [Auto-translated] "Select previous"
    prevSelected: "Välj föregående",
    // [Auto-translated] "Select next"
    nextSelected: "Välj nästa",
    // [Auto-translated] "Focus previous"
    prevFocus: "Fokus föregående",
    // [Auto-translated] "Focus next"
    nextFocus: "Fokus nästa",
    // [Auto-translated] "Survey"
    surveyTypeName: "Undersökning",
    // [Auto-translated] "Page"
    pageTypeName: "Sida",
    // "page"
    newPageName: "sida",
    // "question"
    newQuestionName: "fråga",
    // [Auto-translated] "panel"
    newPanelName: "Panel",
    // "Preview Survey Again"
    testSurveyAgain: "Testa enkät igen",
    // [Auto-translated] "You had to navigate to"
    navigateToMsg: "Du var tvungen att navigera till",
    // "Save Survey"
    saveSurvey: "Spara Enkät",
    // [Auto-translated] "Save Survey"
    saveSurveyTooltip: "Spara undersökning",
    // [Auto-translated] "Save Theme"
    saveTheme: "Spara tema",
    // [Auto-translated] "Save Theme"
    saveThemeTooltip: "Spara tema",
    // [Auto-translated] "Hide errors"
    jsonHideErrors: "Dölj fel",
    // [Auto-translated] "Show errors"
    jsonShowErrors: "Visa fel",
    // [Auto-translated] "Fix error"
    jsonFixError: "Fixfel",
    // [Auto-translated] "The survey JSON must be an object."
    jsonRootNotObject: "Survey JSON måste vara ett objekt.",
    // "Undo"
    undo: "Ångra",
    // "Redo"
    redo: "Göra om",
    // [Auto-translated] "Expand"
    expandTooltip: "Expandera",
    // [Auto-translated] "Collapse"
    collapseTooltip: "Kollaps",
    // "Expand All"
    expandAllTooltip: "Expandera alla",
    // "Collapse All"
    collapseAllTooltip: "Komprimera alla",
    // [Auto-translated] "Zoom In"
    zoomInTooltip: "Zooma in",
    // [Auto-translated] "Zoom to 100%"
    zoom100Tooltip: "Zooma till 100 %",
    // [Auto-translated] "Zoom Out"
    zoomOutTooltip: "Zooma ut",
    // [Auto-translated] "Lock expand/collapse state for questions"
    lockQuestionsTooltip: "Lås expandera/komprimera tillstånd för frågor",
    // [Auto-translated] "Show more"
    showMoreChoices: "Visa mer",
    // [Auto-translated] "Show less"
    showLessChoices: "Visa mindre",
    // [Auto-translated] "Unknown function: \"{0}\"."
    expressionUnknownFunction: "Okänd funktion: \"{0}\".",
    // [Auto-translated] "Unknown functions: \"{0}\"."
    expressionUnknownFunctions: "Okända funktioner: \"{0}\".",
    // [Auto-translated] "Unknown variable: \"{0}\"."
    expressionUnknownVariable: "Okänd variabel: \"{0}\".",
    // [Auto-translated] "Unknown variables: \"{0}\"."
    expressionUnknownVariables: "Okända variabler: \"{0}\".",
    // [Auto-translated] "Syntax error."
    expressionSyntaxError: "Syntaxfel.",
    // [Auto-translated] "Semantic error."
    expressionSemanticsError: "Semantiskt fel.",
    // [Auto-translated] "Did you mean {0}?"
    expressionDidYouMean: "Menade du {0}?",
    // [Auto-translated] "Insert question or variable"
    expressionInsertVariable: "Infoga fråga eller variabel",
    // [Auto-translated] "Insert function"
    expressionInsertFunction: "Infoga-funktion",
    // [Auto-translated] "Type to search..."
    expressionPickerSearchPlaceholder: "Skriv för att söka...",
    // [Auto-translated] "Suggestions"
    expressionSuggestions: "Förslag",
    // [Auto-translated] "Returns: {0}"
    expressionFunctionReturns: "Returer: {0}", // {0} the function's return type
    // [Auto-translated] "Show details"
    expressionShowDetails: "Visa detaljer",
    // [Auto-translated] "Hide details"
    expressionHideDetails: "Dölj detaljer",
    // "Toolbox"
    toolbox: "Verktygslista",
    // [Auto-translated] "Search"
    toolboxSearch: "Söka",
    // [Auto-translated] "Type to search..."
    toolboxFilteredTextPlaceholder: "Skriv för att söka...",
    // [Auto-translated] "No results found"
    toolboxNoResultsFound: "Inga resultat hittades",
    // [Auto-translated] "No properties to display"
    propertyGridEmptySurveyText: "Inga egenskaper att visa",
    // [Auto-translated] "Type to search..."
    propertyGridFilteredTextPlaceholder: "Skriv för att söka...",
    // [Auto-translated] "No results found"
    propertyGridNoResultsFound: "Inga resultat hittades",
    // [Auto-translated] "Start configuring your form"
    propertyGridPlaceholderTitle: "Börja konfigurera formuläret",
    // [Auto-translated] "Click any category icon to explore survey settings. Additional settings will become available once you add a survey element to the design surface."
    propertyGridPlaceholderDescription: "Klicka på en kategoriikon för att utforska undersökningsinställningarna. Ytterligare inställningar blir tillgängliga när du lägger till ett undersökningselement på designytan.",
    // "Survey Results "
    surveyResults: "Enkät resultat: ",
    // "As Table"
    surveyResultsTable: "Som tabell",
    // "As JSON"
    surveyResultsJson: "Som JSON",
    // "Question Title"
    resultsTitle: "Frågetitel",
    // "Question Name"
    resultsName: "Frågenamn",
    // "Answer Value"
    resultsValue: "Resultat värde",
    // "Display Value"
    resultsDisplayValue: "Visnings värde",
    // "Modified"
    modified: "Ändrat",
    // "Saving"
    saving: "Sparar",
    // "Saved"
    saved: "Sparat",
    // "Error! Editor content is not saved."
    saveError: "Fel! Innehållet i enkäten är inte sparat.",
    // [Auto-translated] "Theme Settings"
    themePropertyGridTitle: "Tema Inställningar",
    // [Auto-translated] "Add Language"
    addLanguageTooltip: "Lägg till språk",
    // [Auto-translated] "Languages"
    translationLanguages: "Språk",
    // [Auto-translated] "Are you certain you wish to delete all strings for this language?"
    translationDeleteLanguage: "Är du säker på att du vill ta bort alla strängar för det här språket?",
    // "Select language to translate"
    translationAddLanguage: "Välj språk för oversättning",
    // "All Strings"
    translationShowAllStrings: "Visa alla strängar",
    // [Auto-translated] "Used Strings Only"
    translationShowUsedStringsOnly: "Endast använda strängar",
    // [Auto-translated] "Used Strings"
    translationUsedStrings: "Använda strängar",
    // [Auto-translated] "Strings to show"
    translationStringsFilter: "Strängar att visa",
    // "All Pages"
    translationShowAllPages: "Visa alla sidor",
    // "No strings to translate. Please change the filter."
    translationNoStrings: "Inga strängar är översatta. Vänligen ändra filtret.",
    // "Export to CSV"
    translationExportToSCVButton: "Exportera till CSV",
    // "Import from CSV"
    translationImportFromSCVButton: "Importera från CSV",
    // [Auto-translated] "Auto-translate All"
    translateUsigAI: "Översätt alla automatiskt",
    // [Auto-translated] "Translate from: "
    translateUsigAIFrom: "Översätt från: ",
    // [Auto-translated] "Translate remaining strings"
    translateRemainingStrings: "Översätt återstående strängar",
    // [Auto-translated] "Untranslated strings"
    translationDialogTitle: "Oöversatta strängar",
    // "Merge {0} with default locale"
    translationMergeLocaleWithDefault: "Mergea {0} med standard språk",
    // [Auto-translated] "Translation..."
    translationPlaceHolder: "Översättning...",
    // [Auto-translated] "Source: "
    translationSource: "Källa: ",
    // [Auto-translated] "Target: "
    translationTarget: "Mål: ",
    // [Auto-translated] "Element"
    translationColumnElement: "Element",
    // [Auto-translated] "String"
    translationColumnString: "String",
    // [Auto-translated] "Source language"
    translationSourceLanguage: "Källspråk",
    // [Auto-translated] "Target language"
    translationTargetLanguage: "Målspråket",
    // [Auto-translated] "{0} of {1} strings translated"
    translationProgress: "{0} av {1} strängar översatta",
    // [Auto-translated] "Are you certain you wish to delete all translated strings for the selected language?"
    translationClearProgress: "Är du säker på att du vill radera alla översatta strängar för det valda språket?",
    // [Auto-translated] "Form"
    translationSideBySideViewForm: "Form",
    // [Auto-translated] "Grid"
    translationSideBySideViewGrid: "Rutnät",
    // [Auto-translated] "View"
    translationView: "Visa",
    // [Auto-translated] "Translate Manually"
    translationTranslateManually: "Översätt manuellt",
    // [Auto-translated] "Clear All"
    translationClearAll: "Rensa allt",
    // [Auto-translated] "Clear all translations for {0}?"
    translationClearAllTitle: "Rensa alla översättningar för {0}?",
    // [Auto-translated] "You can restore these translations with Undo."
    translationClearAllMessage: "Du kan återställa de här översättningarna med ”Ångra”.",
    // [Auto-translated] "Actions"
    translationActions: "Åtgärder",
    // [Auto-translated] "Download as CSV"
    translationDownloadCSV: "Ladda ner som CSV",
    // [Auto-translated] "Translate strings"
    translateStrings: "Översätt strängar",
    // [Auto-translated] "Survey Strings"
    translationSurveyStrings: "Undersökningssträngar",
    // [Auto-translated] "No strings to translate"
    translationStateNothingToTranslate: "Inga krav att översätta",
    // [Auto-translated] "All strings are translated"
    translationStateAllTranslated: "Alla strängar översätts",
    // [Auto-translated] "{0} strings are not translated"
    translationStateUntranslated: "{0} strängar översätts inte",
    // [Auto-translated] "YouTube links are not supported."
    translationYouTubeNotSupported: "YouTube-länkar stöds inte.",
    // [Auto-translated] "Export"
    themeExportButton: "Export",
    // [Auto-translated] "Import"
    themeImportButton: "Import",
    // [Auto-translated] "Export"
    surveyJsonExportButton: "Export",
    // [Auto-translated] "Import"
    surveyJsonImportButton: "Import",
    // [Auto-translated] "Copy to clipboard"
    surveyJsonCopyButton: "Kopiera till Urklipp",
    // [Auto-translated] "Format JSON"
    surveyJsonFormatButton: "Format JSON",
    // [Auto-translated] "Reset theme settings to default"
    themeResetButton: "Återställ temainställningarna till standard",
    // [Auto-translated] "Do you really want to reset the theme? All your customizations will be lost."
    themeResetConfirmation: "Vill du verkligen återställa temat? Alla dina anpassningar kommer att gå förlorade.",
    // [Auto-translated] "Yes, reset the theme"
    themeResetConfirmationOk: "Ja, återställ temat",
    // [Auto-translated] "Add Question"
    addNewQuestion: "Lägg till fråga",
    // [Auto-translated] "Select question type"
    selectQuestionType: "Välj frågetyp",
    // [Auto-translated] "Select page..."
    selectPage: "Välj sida...",
    // [Auto-translated] "Choices are copied from"
    carryForwardChoicesCopied: "Alternativen kopieras från",
    // [Auto-translated] "Choices are loaded from a web service."
    choicesLoadedFromWebText: "Alternativen läses in från en webbtjänst.",
    // [Auto-translated] "Go to settings"
    choicesLoadedFromWebLinkText: "Gå till inställningar",
    // [Auto-translated] "Preview of loaded choice options"
    choicesLoadedFromWebPreviewTitle: "Förhandsgranskning av inlästa alternativalternativ",
    // [Auto-translated] "Edit expression"
    expressionBannerLinkText: "Redigeringsuttryck",
    // [Auto-translated] "HTML content will be here."
    htmlPlaceHolder: "HTML-innehåll kommer att finnas här.",
    // [Auto-translated] "Drop a question from the toolbox here."
    panelPlaceHolder: "Släpp en fråga från verktygslådan här.",
    // [Auto-translated] "The survey is empty. Drag an element from the toolbox or click the button below."
    surveyPlaceHolder: "Enkäten är tom. Dra ett element från verktygslådan eller klicka på knappen nedan.",
    // [Auto-translated] "The page is empty. Drag an element from the toolbox or click the button below."
    pagePlaceHolder: "Sidan är tom. Dra ett element från verktygslådan eller klicka på knappen nedan.",
    // [Auto-translated] "Drag and drop an image here or click the button below and choose an image to upload"
    imagePlaceHolder: "Dra och släpp en bild här eller klicka på knappen nedan och välj en bild att ladda upp",
    // "Click the \"Add Question\" button below to start creating your form."
    surveyPlaceHolderMobile: "Klicka på knappen \"Lägg till fråga\" nedan för att börja skapa ditt formulär.",
    // [Auto-translated] "Your form is empty"
    surveyPlaceholderTitle: "Formuläret är tomt",
    // [Auto-translated] "Your form is empty"
    surveyPlaceholderTitleMobile: "Formuläret är tomt",
    // [Auto-translated] "Drag an element from the toolbox or click the button below."
    surveyPlaceholderDescription: "Dra ett element från verktygslådan eller klicka på knappen nedan.",
    // [Auto-translated] "Drag an element from the toolbox or click the button below."
    surveyPlaceholderDescriptionMobile: "Dra ett element från verktygslådan eller klicka på knappen nedan.",
    // [Auto-translated] "No preview"
    previewPlaceholderTitle: "Ingen förhandsgranskning",
    // [Auto-translated] "No preview"
    previewPlaceholderTitleMobile: "Ingen förhandsgranskning",
    // [Auto-translated] "The survey doesn't contain any visible elements."
    previewPlaceholderDescription: "Undersökningen innehåller inga synliga element.",
    // [Auto-translated] "The survey doesn't contain any visible elements."
    previewPlaceholderDescriptionMobile: "Undersökningen innehåller inga synliga element.",
    // [Auto-translated] "No strings to translate"
    translationsPlaceholderTitle: "Inga strängar att översätta",
    // [Auto-translated] "No strings to translate"
    translationsPlaceholderTitleMobile: "Inga strängar att översätta",
    // [Auto-translated] "Add elements to your form or change the strings filter in the toolbar."
    translationsPlaceholderDescription: "Lägg till element i formuläret eller ändra strängfiltret i verktygsfältet.",
    // [Auto-translated] "Add elements to your form or change the strings filter in the toolbar."
    translationsPlaceholderDescriptionMobile: "Lägg till element i formuläret eller ändra strängfiltret i verktygsfältet.",
    // "Click the \"Add Question\" button below to add a new element to the page."
    pagePlaceHolderMobile: "Klicka på knappen \"Lägg till fråga\" nedan för att lägga till ett nytt element på sidan.",
    // "Click the \"Add Question\" button below to add a new element to the panel."
    panelPlaceHolderMobile: "Klicka på knappen \"Lägg till fråga\" nedan för att lägga till ett nytt element i panelen.",
    // [Auto-translated] "Click the button below and choose an image to upload"
    imagePlaceHolderMobile: "Klicka på knappen nedan och välj en bild att ladda upp",
    // [Auto-translated] "Choose Image"
    imageChooseImage: "Välj bild",
    // [Auto-translated] "Add {0}"
    addNewTypeQuestion: "Lägg till {0}", // {0} is localizable question type
    // [Auto-translated] "[LOGO]"
    chooseLogoPlaceholder: "[LOGOTYP]",
    // [Auto-translated] "Upload logo"
    chooseLogoAriaLabel: "Uppladdningslogotyp",
    // [Auto-translated] "Item "
    choices_Item: "Sak ",
    // [Auto-translated] "Select a file"
    selectFile: "Välj en fil",
    // [Auto-translated] "Remove the file"
    removeFile: "Ta bort filen",
    lg: {
      // [Auto-translated] "Add New Rule"
      addNewItem: "Lägg till ny regel",
      // [Auto-translated] "Create a rule to customize the flow of the survey."
      empty_tab: "Skapa en regel för att anpassa undersökningens flöde.",
      // [Auto-translated] "No logical rules"
      logicPlaceholderTitle: "Inga logiska regler",
      // [Auto-translated] "No logical rules"
      logicPlaceholderTitleMobile: "Inga logiska regler",
      // [Auto-translated] "Create a rule to customize the flow of the survey."
      logicPlaceholderDescription: "Skapa en regel för att anpassa flödet i undersökningen.",
      // [Auto-translated] "Create a rule to customize the flow of the survey."
      logicPlaceholderDescriptionMobile: "Skapa en regel för att anpassa flödet i undersökningen.",
      // [Auto-translated] "Show/hide page"
      page_visibilityName: "Visa/dölj sida",
      // [Auto-translated] "Enable/disable page"
      page_enableName: "Aktivera/inaktivera sida",
      // [Auto-translated] "Make page required"
      page_requireName: "Gör sidan obligatorisk",
      // [Auto-translated] "Show/hide panel"
      panel_visibilityName: "Visa/dölj panel",
      // [Auto-translated] "Enable/disable panel"
      panel_enableName: "Aktivera/inaktivera panel",
      // [Auto-translated] "Make panel required"
      panel_requireName: "Gör panel obligatorisk",
      // [Auto-translated] "Show/hide question"
      question_visibilityName: "Visa/dölj fråga",
      // [Auto-translated] "Enable/disable question"
      question_enableName: "Aktivera/inaktivera fråga",
      // [Auto-translated] "Make question required"
      question_requireName: "Gör frågan obligatorisk",
      // [Auto-translated] "Reset question value"
      question_resetValueName: "Återställ frågevärde",
      // [Auto-translated] "Set question value"
      question_setValueName: "Ange frågevärde",
      // [Auto-translated] "Show/hide column"
      column_visibilityName: "Visa/dölj kolumn",
      // [Auto-translated] "Enable/disable column"
      column_enableName: "Aktivera/inaktivera kolumn",
      // [Auto-translated] "Make column required"
      column_requireName: "Gör kolumnen obligatorisk",
      // [Auto-translated] "Reset column value"
      column_resetValueName: "Återställ kolumnvärde",
      // [Auto-translated] "Set column value"
      column_setValueName: "Ange kolumnvärde",
      // [Auto-translated] "Complete survey"
      trigger_completeName: "Fullständig undersökning",
      // [Auto-translated] "Set answer"
      trigger_setvalueName: "Ställ in svar",
      // [Auto-translated] "Copy answer"
      trigger_copyvalueName: "Kopiera svar",
      // [Auto-translated] "Skip to question"
      trigger_skipName: "Hoppa till fråga",
      // [Auto-translated] "Run expression"
      trigger_runExpressionName: "Kör uttryck",
      // "Set \"Thank You\" page markup"
      completedHtmlOnConditionName: "Ställ in sidmarkeringen \"Undersökningen slutförd\"",
      // [Auto-translated] "Make the page visible when the logical expression evaluates to true. Otherwise, keep the page invisible."
      page_visibilityDescription: "Gör sidan synlig när det logiska uttrycket utvärderas till sant. Annars kan du hålla sidan osynlig.",
      // [Auto-translated] "Make the page visible when the logical expression evaluates to true. Otherwise, keep the panel invisible."
      panel_visibilityDescription: "Gör sidan synlig när det logiska uttrycket utvärderas till sant. Annars, håll panelen osynlig.",
      // [Auto-translated] "Make the panel and all elements inside it enabled when the logical expression evaluates to true. Otherwise, keep them disabled."
      panel_enableDescription: "Gör panelen och alla element i den aktiverade när det logiska uttrycket utvärderas till sant. Annars, håll dem inaktiverade.",
      // [Auto-translated] "Make the question visible when the logical expression evaluates to true. Otherwise, keep the question invisible."
      question_visibilityDescription: "Gör frågan synlig när det logiska uttrycket utvärderas till sant. Annars kan du hålla frågan osynlig.",
      // [Auto-translated] "Make the question enabled when the logical expression evaluates to true. Otherwise, keep the question disabled."
      question_enableDescription: "Gör frågan aktiverad när det logiska uttrycket utvärderas till sant. Annars håller du frågan inaktiverad.",
      // [Auto-translated] "Question becomes required when the logical expression evaluates to true."
      question_requireDescription: "Frågan blir obligatorisk när det logiska uttrycket utvärderas till sant.",
      // [Auto-translated] "When the logical expression evaluates to true, the survey ends, and the respondent sees the \"Thank you\" page."
      trigger_completeDescription: "När det logiska uttrycket utvärderas till sant avslutas undersökningen och den svarande ser sidan \"Tack\".",
      // [Auto-translated] "When question values used in the logical expression are changed, and the expression evaluates to true, the specified value is assigned to the selected question."
      trigger_setvalueDescription: "När frågevärden som används i det logiska uttrycket ändras, och uttrycket utvärderas till sant, tilldelas det angivna värdet till den valda frågan.",
      // [Auto-translated] "When question values used in the logical expression are changed, and the expression evaluates to true, the value of the selected question is copied to another question."
      trigger_copyvalueDescription: "När frågevärden som används i det logiska uttrycket ändras, och uttrycket utvärderas till sant, kopieras värdet för den valda frågan till en annan fråga.",
      // [Auto-translated] "When the logical expression evaluates to true, the survey focuses/jumps to the selected question."
      trigger_skipDescription: "När det logiska uttrycket utvärderas till sant, fokuserar/hoppar undersökningen till den valda frågan.",
      // [Auto-translated] "When the logical expression evaluates to true, the survey evaluates another expression. Optionally, the result of the latter expression can be assigned as a value to the selected question"
      trigger_runExpressionDescription: "När det logiska uttrycket utvärderas till true utvärderar undersökningen ett annat uttryck. Du kan också tilldela resultatet av det senare uttrycket som ett värde till den valda frågan",
      // [Auto-translated] "If the logical expression evaluates to true, the \"Thank You\" page displays the specified content."
      completedHtmlOnConditionDescription: "Om det logiska uttrycket utvärderas till true visas det angivna innehållet på sidan \"Tack\".",
      // [Auto-translated] "New rule"
      itemEmptyExpressionText: "Ny regel",
      // [Auto-translated] "make page {0} visible"
      page_visibilityText: "Gör sidan {0} synlig", // {0} page name
      // [Auto-translated] "make panel {0} visible"
      panel_visibilityText: "Gör panelen {0} synlig", // {0} panel name
      // [Auto-translated] "make panel {0} enable"
      panel_enableText: "Gör panelen {0} aktivera", // {0} panel name
      // [Auto-translated] "make question {0} visible"
      question_visibilityText: "Gör frågan {0} synlig", // {0} question name
      // [Auto-translated] "make question {0} enable"
      question_enableText: "Gör frågan {0} aktivera", // {0} question name
      // [Auto-translated] "make question {0} required"
      question_requireText: "Gör frågan {0} krävs", // {0} question name
      // [Auto-translated] "reset value for question: {0}"
      question_resetValueText: "Återställ värde för fråga: {0}", // {0} question name.
      // [Auto-translated] "assign value: {1} to question: {0}"
      question_setValueText: "Tilldela värde: {1} till fråga: {0}", // {0} question name and {1} setValueExpression
      // [Auto-translated] "make column {0} of question {1} visible"
      column_visibilityText: "Synliggör kolumn {0} av fråga {1}", // {0} column name, {1} question name
      // [Auto-translated] "make column {0} of question {1} enable"
      column_enableText: "Gör kolumn {0} av fråga {1} aktivera", // {0} column name, {1} question name
      // [Auto-translated] "make column {0} of question {1} required"
      column_requireText: "Gör kolumn {0} av fråga {1} krävs", // {0} column name, {1} question name
      // [Auto-translated] "reset cell value for column: {0}"
      column_resetValueText: "Återställ cellvärde för kolumn: {0}", // {0} column name
      // [Auto-translated] "assign cell value: {1} to column: {0}"
      column_setValueText: "Tilldela cellvärde: {1} till kolumn: {0}", // {0} column name and {1} setValueExpression
      // [Auto-translated] "An expression whose result will be assigned to the target question."
      setValueExpressionPlaceholder: "Ett uttryck vars resultat kommer att tilldelas målfrågan.",
      // [Auto-translated] "Enter a value..."
      calculatedValuePlaceholder: "Ange ett värde...",
      // [Auto-translated] "survey becomes completed"
      trigger_completeText: "Undersökningen blir slutförd",
      // [Auto-translated] "set into question: {0} value {1}"
      trigger_setvalueText: "ifrågasätts: {0} värde {1}", // {0} question name, {1} setValue
      // [Auto-translated] "clear question value: {0}"
      trigger_setvalueEmptyText: "Tydligt frågevärde: {0}", // {0} question name
      // [Auto-translated] "copy into question: {0} value from question {1}"
      trigger_copyvalueText: "Kopiera till fråga: {0} värde från fråga {1}", // {0} and {1} question names
      // [Auto-translated] "survey skip to the question {0}"
      trigger_skipText: "Enkät hoppa till frågan {0}", // {0} question name
      // [Auto-translated] "run expression: '{0}'"
      trigger_runExpressionText1: "kör uttryck: '{0}'", // {0} the expression
      // [Auto-translated] " and set its result into question: {0}"
      trigger_runExpressionText2: " och ifrågasatte resultatet: {0}", // {0} question name
      // [Auto-translated] "show custom text for the \"Thank You\" page."
      completedHtmlOnConditionText: "visa anpassad text för sidan \"Tack\".",
      // [Auto-translated] "All Questions"
      showAllQuestions: "Alla frågor",
      // [Auto-translated] "All Action Types"
      showAllActionTypes: "Alla åtgärdstyper",
      // [Auto-translated] "Condition(s)"
      conditions: "Skick",
      // [Auto-translated] "Action(s)"
      actions: "Åtgärd(er)",
      // [Auto-translated] "Define action(s)"
      actionsEditorTitle: "Definiera åtgärder",
      // [Auto-translated] "Delete Action"
      deleteAction: "Ta bort åtgärd",
      // [Auto-translated] "Add Action"
      addNewAction: "Lägg till åtgärd",
      // [Auto-translated] "Select action..."
      selectedActionCaption: "Välj åtgärd...",
      // [Auto-translated] "The logic expression is empty or invalid. Please correct it."
      expressionInvalid: "Logikuttrycket är tomt eller ogiltigt. Var snäll och rätta till det.",
      // [Auto-translated] "Please fix issues in your action(s)."
      actionInvalid: "Åtgärda problem i din(a) åtgärd(er).",
      // [Auto-translated] "Logical rules are incomplete"
      uncompletedRule_title: "Logiska regler är ofullständiga",
      // [Auto-translated] "You have not completed some of the logical rules. If you leave the tab now, the changes will be lost. Do you still want to leave the tab without completing the changes?"
      uncompletedRule_text: "Du har inte slutfört några av de logiska reglerna. Om du lämnar fliken nu kommer ändringarna att gå förlorade. Vill du fortfarande lämna fliken utan att slutföra ändringarna?",
      // [Auto-translated] "Yes"
      uncompletedRule_apply: "Ja",
      // [Auto-translated] "No, I want to complete the rules"
      uncompletedRule_cancel: "Nej, jag vill komplettera reglerna"
    }
  },
  // Host application variables
  vp: {
    // [Auto-translated] "Variable preset"
    selectorTitle: "Variabelförinställning",
    // [Auto-translated] "None"
    noPreset: "Inga",
    // [Auto-translated] "View variable values"
    view: "Visa variabelvärden",
    // [Auto-translated] "Variable values"
    viewTitle: "Variabelvärden",
    // [Auto-translated] "Manage presets"
    edit: "Hantera förinställningar",
    // [Auto-translated] "Variable Presets"
    editorTitle: "Variabel förinställningar",
    // [Auto-translated] "Preset"
    presetName: "Förinställd",
    // [Auto-translated] "Description"
    presetDescription: "Beskrivning",
    // [Auto-translated] "Add preset"
    addPreset: "Lägg till förinställning",
    // [Auto-translated] "New preset"
    newPresetName: "Ny förinställning",
    // [Auto-translated] "Delete preset"
    deletePreset: "Ta bort förinställningen",
    // [Auto-translated] "Back"
    back: "Tillbaka",
    // [Auto-translated] "A preset with this name already exists"
    presetNameIsNotUnique: "En förinställning med detta namn finns redan",
    // [Auto-translated] "Enter a preset name"
    presetNameIsEmpty: "Ange ett förinställt namn",
    // [Auto-translated] "Preset"
    listNameColumn: "Förinställd",
    // [Auto-translated] "Description"
    listDescriptionColumn: "Beskrivning"
  },
  // AI assistant for expressions and conditions
  aiex: {
    // [Auto-translated] "Expression Assistant"
    title: "Expressionsassistent",
    // [Auto-translated] "Write with AI"
    actionTitle: "Skriv med AI",
    // [Auto-translated] "Describe what the expression should do"
    promptTitle: "Beskriv vad uttrycket ska göra",
    // [Auto-translated] "For example: show this question when the respondent is 18 or older"
    promptPlaceholder: "Till exempel: visa denna fråga när respondenten är 18 år eller äldre",
    // [Auto-translated] "Describe the condition in words"
    promptLineTitle: "Beskriv tillståndet med ord",
    // [Auto-translated] "Generate"
    generate: "Generera",
    // [Auto-translated] "Refine"
    refine: "Förfina",
    // [Auto-translated] "Explain"
    explain: "Förklara",
    // [Auto-translated] "Stop"
    stop: "Stopp",
    // [Auto-translated] "Accept"
    accept: "Acceptera",
    // [Auto-translated] "Reject"
    reject: "Avvisa",
    // [Auto-translated] "Apply fix: {0}"
    applyFix: "Applicera fix: {0}",
    // [Auto-translated] "Current expression"
    currentExpression: "Aktuell uttryck",
    // [Auto-translated] "Suggested expression"
    newExpression: "Föreslagen uttrycksform",
    // [Auto-translated] "Reads as"
    readsAs: "Lyder som",
    // [Auto-translated] "The assistant's explanation"
    explanation: "Assistentens förklaring",
    // [Auto-translated] "Check results"
    findings: "Kontrollera resultat",
    // [Auto-translated] "Error"
    severityError: "Fel",
    // [Auto-translated] "Warning"
    severityWarning: "Varning",
    // [Auto-translated] "Info"
    severityInfo: "Info",
    // [Auto-translated] "in \"{0}\""
    inAction: "I \"{0}\"",
    // [Auto-translated] "Describe the expression and select Generate."
    statusReady: "Beskriv uttrycket och välj Generera.",
    // [Auto-translated] "Waiting for the assistant..."
    statusLoading: "Väntar på assistenten...",
    // [Auto-translated] "The request was cancelled."
    statusCancelled: "Begäran avbröts.",
    // [Auto-translated] "The assistant reported: {0}"
    statusError: "Assistenten rapporterade: {0}",
    // [Auto-translated] "The assistant did not suggest an expression."
    statusEmpty: "Assistenten visade ingen min.",
    // [Auto-translated] "Review the suggested expression."
    statusReview: "Gå igenom det föreslagna uttrycket.",
    // [Auto-translated] "The assistant explained the current expression."
    statusExplained: "Assistenten förklarade det nuvarande uttrycket.",
    // [Auto-translated] "The suggested expression has errors and cannot be accepted."
    blockedByErrors: "Det föreslagna uttrycket har fel och kan inte accepteras.",
    // [Auto-translated] "The suggested expression could not be checked for every place it is written to, so it cannot be accepted."
    notChecked: "Det föreslagna uttrycket kunde inte kontrolleras för varje plats det är skrivet till, så det kan inte accepteras.",
    // [Auto-translated] "Add an action to the rule before asking the assistant."
    noActions: "Lägg till en åtgärd i regeln innan du frågar assistenten.",
    // [Auto-translated] "The first suggestion had errors and was corrected automatically."
    fixedAutomatically: "Det första förslaget hade fel och rättades automatiskt."
  },
  // Property Editors
  pe: {
    panel: {
      // [Auto-translated] "Panel name"
      name: "Panelens namn",
      // [Auto-translated] "Panel title"
      title: "Panelens titel",
      // [Auto-translated] "Panel description"
      description: "Beskrivning av panelen",
      // [Auto-translated] "Make the panel visible if"
      visibleIf: "Gör panelen synlig om",
      // [Auto-translated] "Make the panel required if"
      requiredIf: "Gör panelen obligatorisk om",
      // [Auto-translated] "Question order within the panel"
      questionOrder: "Frågeordning i panelen",
      // [Auto-translated] "Move the panel to page"
      page: "Flytta panelen till sidan",
      // [Auto-translated] "Display the panel on a new line"
      startWithNewLine: "Visa panelen på en ny rad",
      // [Auto-translated] "Panel collapse state"
      state: "Panelens komprimerade läge",
      // [Auto-translated] "Inline panel width"
      width: "Bredd på den infogade panelen",
      // [Auto-translated] "Minimum panel width"
      minWidth: "Minsta panelbredd",
      // [Auto-translated] "Maximum panel width"
      maxWidth: "Maximal panelbredd",
      // [Auto-translated] "Number this panel"
      showNumber: "Numrera den här panelen"
    },
    panellayoutcolumn: {
      // [Auto-translated] "Effective width, %"
      effectiveWidth: "Effektiv bredd, %",
      // [Auto-translated] "Question title width, px"
      questionTitleWidth: "Frågans titelbredd, px"
    },
    paneldynamic: {
      // [Auto-translated] "Panel name"
      name: "Panelens namn",
      // [Auto-translated] "Panel title"
      title: "Panelens titel",
      // [Auto-translated] "Panel description"
      description: "Beskrivning av panelen",
      // [Auto-translated] "Entry display mode"
      displayMode: "Visningsläge för inmatning",
      // [Auto-translated] "Make the panel visible if"
      visibleIf: "Gör panelen synlig om",
      // [Auto-translated] "Make the panel required if"
      requiredIf: "Gör panelen obligatorisk om",
      // [Auto-translated] "Move the panel to page"
      page: "Flytta panelen till sidan",
      // [Auto-translated] "Display the panel on a new line"
      startWithNewLine: "Visa panelen på en ny rad",
      // [Auto-translated] "Panel collapse state"
      state: "Panelens komprimerade tillstånd",
      // [Auto-translated] "Inline panel width"
      width: "Bredd på infogad panel",
      // [Auto-translated] "Minimum panel width"
      minWidth: "Minsta panelbredd",
      // [Auto-translated] "Maximum panel width"
      maxWidth: "Maximal panelbredd",
      // [Auto-translated] "Confirm entry removal"
      confirmDelete: "Bekräfta borttagning av post",
      // [Auto-translated] "Entry description pattern"
      templateDescription: "Mönster för postbeskrivning",
      // [Auto-translated] "Entry title pattern"
      templateTitle: "Mönster för posttitel",
      // [Auto-translated] "Entry title placeholder"
      templateTitlePlaceholder: "Platshållare för deltagartiteln",
      // [Auto-translated] "Empty panel text"
      noEntriesText: "Tomma paneltext",
      // [Auto-translated] "Tab title pattern"
      templateTabTitle: "Mönster för flikrubrik",
      // [Auto-translated] "Tab title placeholder"
      tabTitlePlaceholder: "Platshållare för flikrubrik",
      // [Auto-translated] "Make an individual entry visible if"
      templateVisibleIf: "Gör en enskild post synlig om",
      // [Auto-translated] "Number the panel"
      showNumber: "Numrera panelen",
      // [Auto-translated] "Panel title alignment"
      titleLocation: "Justering av panelrubrik",
      // [Auto-translated] "Panel description alignment"
      descriptionLocation: "Justering av panelbeskrivning",
      // [Auto-translated] "Question title alignment"
      templateQuestionTitleLocation: "Justering av frågetitel",
      // [Auto-translated] "Question title width"
      templateQuestionTitleWidth: "Bredd på frågetitel",
      // [Auto-translated] "Error message alignment"
      templateErrorLocation: "Justering av felmeddelande",
      // [Auto-translated] "New entry location"
      newPanelPosition: "Ny plats för inresa",
      // [Auto-translated] "Entries per page"
      pageSize: "Poster per sida",
      // [Auto-translated] "Allow users to sort entries"
      allowSort: "Tillåt användare att sortera poster",
      // [Auto-translated] "Prevent duplicate responses in the following question"
      keyName: "Förhindra dubbla svar i följande fråga"
    },
    question: {
      // [Auto-translated] "Question name"
      name: "Frågans namn",
      // [Auto-translated] "Question title"
      title: "Frågans rubrik",
      // [Auto-translated] "Question description"
      description: "Beskrivning av frågan",
      // [Auto-translated] "Show the title and description"
      showTitle: "Visa titel och beskrivning",
      // [Auto-translated] "Make the question visible if"
      visibleIf: "Gör frågan synlig om",
      // [Auto-translated] "Make the question required if"
      requiredIf: "Gör frågan obligatorisk om",
      // [Auto-translated] "Move the question to page"
      page: "Flytta frågan till sidan",
      // [Auto-translated] "Question box collapse state"
      state: "Komprimeringstillstånd för frågeruta",
      // [Auto-translated] "Number this question"
      showNumber: "Numrera den här frågan",
      // [Auto-translated] "Question title alignment"
      titleLocation: "Justering av frågerubrik",
      // [Auto-translated] "Question description alignment"
      descriptionLocation: "Justering av frågebeskrivning",
      // [Auto-translated] "Error message alignment"
      errorLocation: "Justering av felmeddelande",
      // [Auto-translated] "Increase the inner indent"
      indent: "Öka det inre indraget",
      // [Auto-translated] "Inline question width"
      width: "Bredd på infogade frågor",
      // [Auto-translated] "Minimum question width"
      minWidth: "Minsta frågebredd",
      // [Auto-translated] "Maximum question width"
      maxWidth: "Maximal frågebredd",
      // [Auto-translated] "Update input field value"
      textUpdateMode: "Uppdatera indatafältsvärde"
    },
    signaturepad: {
      // [Auto-translated] "Signature area width"
      signatureWidth: "Bredd på signaturområdet",
      // [Auto-translated] "Signature area height"
      signatureHeight: "Signaturområdets höjd",
      // [Auto-translated] "Auto-scale the signature area"
      signatureAutoScaleEnabled: "Skala signaturområdet automatiskt",
      // [Auto-translated] "Show a placeholder within signature area"
      showPlaceholder: "Visa en platshållare i signaturområdet",
      // [Auto-translated] "Placeholder text"
      placeholder: "Platshållartext",
      // [Auto-translated] "Placeholder text in read-only or preview mode"
      placeholderReadOnly: "Platshållartext i skrivskyddat läge eller förhandsgranskningsläge",
      // [Auto-translated] "Show the Clear button within signature area"
      allowClear: "Visa knappen Rensa i signaturområdet",
      // [Auto-translated] "Minimum stroke width"
      penMinWidth: "Minsta linjebredd",
      // [Auto-translated] "Maximum stroke width"
      penMaxWidth: "Maximal linjebredd",
      // [Auto-translated] "Stroke color"
      penColor: "Linjefärg"
    },
    comment: {
      // [Auto-translated] "Input field height (in lines)"
      rows: "Inmatningsfältets höjd (i rader)"
    },
    // "Question numbering"
    showQuestionNumbers: "Visa frågenummer",
    // "Question indexing type"
    questionStartIndex: "Fråga start index (1, 2 eller 'A', 'a')",
    // [Auto-translated] "Expression"
    expression: {
      // [Auto-translated] "Expression name"
      name: "Namn på uttryck",
      // [Auto-translated] "Expression title"
      title: "Uttryckets titel",
      // [Auto-translated] "Expression description"
      description: "Beskrivning av uttryck",
      // [Auto-translated] "Expression"
      expression: "Uttryck"
    },
    trigger: {
      // [Auto-translated] "Expression"
      expression: "Uttryck"
    },
    calculatedvalue: {
      // [Auto-translated] "Expression"
      expression: "Uttryck"
    },
    filter: {
      // [Auto-translated] "Question to filter"
      targetQuestion: "Fråga att filtrera",
      // [Auto-translated] "Filter fields"
      fields: "Filterfält",
      // [Auto-translated] "Show quick filters"
      showQuickFilters: "Visa snabba filter",
      // [Auto-translated] "Show search bar"
      showSearchBar: "Visa sökfält",
      // [Auto-translated] "Fields to search"
      searchFields: "Fält att söka i",
      // [Auto-translated] "Search placeholder text"
      searchPlaceholder: "Sök i platshållartext",
      // [Auto-translated] "Show the All Filters button"
      showAllFiltersButton: "Visa knappen Alla filter",
      // [Auto-translated] "Filter presets"
      presets: "Filterförinställningar",
      // [Auto-translated] "Default preset"
      defaultPreset: "Standardförinställning",
      // [Auto-translated] "Show presets"
      showPresets: "Visa förinställningar",
      // [Auto-translated] "Allow users to edit presets"
      allowEditPresets: "Tillåt användare att redigera förinställningar",
      // [Auto-translated] "Allow users to add presets"
      allowAddPresets: "Tillåt användare att lägga till förinställningar",
      // [Auto-translated] "Allow users to delete presets"
      allowDeletePresets: "Tillåt användare att ta bort förinställningar"
    },
    filterpreset: {
      // [Auto-translated] "Preset name"
      name: "Förinställt namn",
      // [Auto-translated] "Preset title"
      title: "Förinställd titel",
      // [Auto-translated] "Filter expression"
      expression: "Filteruttryck",
      // [Auto-translated] "Allow users to edit this preset"
      allowEdit: "Tillåt användare att redigera denna förinställning",
      // [Auto-translated] "Allow users to delete this preset"
      allowDelete: "Tillåt användare att ta bort denna förinställning"
    },
    filterfield: {
      // [Auto-translated] "Field name"
      name: "Fältnamn",
      // [Auto-translated] "Field title"
      title: "Fälttitel",
      // [Auto-translated] "Available operators"
      operators: "Tillgängliga operatörer",
      // [Auto-translated] "Show in quick filters"
      showInQuickFilters: "Visa i snabba filter"
    },
    sortcriterion: {
      // [Auto-translated] "Sort by"
      field: "Sortera efter",
      // [Auto-translated] "Order"
      direction: "Ordning"
    },
    urlconditionitem: {
      // [Auto-translated] "Expression"
      expression: "Uttryck"
    },
    htmlconditionitem: {
      // [Auto-translated] "Expression"
      expression: "Uttryck"
    },
    // survey templates
    survey: {
      // [Auto-translated] "Survey title"
      title: "Undersökningens titel",
      // [Auto-translated] "Survey description"
      description: "Beskrivning av undersökningen",
      // [Auto-translated] "Make the survey read-only"
      readOnly: "Gör undersökningen skrivskyddad",
      // [Auto-translated] "Regional formats"
      regionalFormat: "Regionala format"
    },
    page: {
      // [Auto-translated] "Page name"
      name: "Sidans namn",
      // [Auto-translated] "Page title"
      title: "Sidans titel",
      // [Auto-translated] "Page description"
      description: "Beskrivning av sidan",
      // [Auto-translated] "Make the page visible if"
      visibleIf: "Gör sidan synlig om",
      // [Auto-translated] "Make the page required if"
      requiredIf: "Gör sidan obligatorisk om",
      // [Auto-translated] "Time limit to complete the page"
      timeLimit: "Tidsgräns för att slutföra sidan",
      // [Auto-translated] "Question order on the page"
      questionOrder: "Frågeordning på sidan"
    },
    matrixdropdowncolumn: {
      // [Auto-translated] "Column name"
      name: "Kolumnens namn",
      // [Auto-translated] "Column title"
      title: "Kolumnens rubrik",
      // [Auto-translated] "Prevent duplicate responses"
      isUnique: "Förhindra dubbletter av svar",
      // [Auto-translated] "Column width"
      width: "Kolumnbredd",
      // [Auto-translated] "Minimum column width"
      minWidth: "Minsta kolumnbredd",
      // [Auto-translated] "Input field height (in lines)"
      rows: "Inmatningsfältets höjd (i rader)",
      // [Auto-translated] "Make the column visible if"
      visibleIf: "Gör kolumnen synlig om",
      // [Auto-translated] "Make the column required if"
      requiredIf: "Gör kolumnen obligatorisk om",
      // [Auto-translated] "Each option in a separate column"
      showInMultipleColumns: "Varje alternativ i en separat kolumn",
      // [Auto-translated] "Allow sorting by this column"
      allowSort: "Tillåt sortering efter denna kolumn"
    },
    matrixcolumn: {
      // [Auto-translated] "Clear others in the same row"
      isExclusive: "Ta bort andra i samma rad"
    },
    multipletextitem: {
      // [Auto-translated] "Name"
      name: "Namn",
      // [Auto-translated] "Title"
      title: "Titel"
    },
    masksettings: {
      // [Auto-translated] "Save masked value in survey results"
      saveMaskedValue: "Spara maskerat värde i undersökningsresultat"
    },
    regionalformat: {
      // [Auto-translated] "Region"
      locale: "Region",
      // [Auto-translated] "Date pattern"
      datePattern: "Datummönster",
      // [Auto-translated] "Time pattern"
      timePattern: "Tidsmönster",
      // [Auto-translated] "Decimal separator"
      decimalSeparator: "Decimalseparator",
      // [Auto-translated] "Thousands separator"
      thousandsSeparator: "Tusentalsseparator",
      // [Auto-translated] "Currency symbol"
      currencySymbol: "Valutasymbol",
      // [Auto-translated] "Currency pattern"
      currencyPattern: "Valutamönster"
    },
    patternmask: {
      // [Auto-translated] "Value pattern"
      pattern: "Värdemönster"
    },
    datetimemask: {
      // [Auto-translated] "Minimum value"
      min: "Minsta värde",
      // [Auto-translated] "Maximum value"
      max: "Maximalt värde"
    },
    numericmask: {
      // [Auto-translated] "Allow negative values"
      allowNegativeValues: "Tillåt negativa värden",
      // [Auto-translated] "Thousands separator"
      thousandsSeparator: "Avgränsare för tusental",
      // [Auto-translated] "Decimal separator"
      decimalSeparator: "Decimaltecknet",
      // [Auto-translated] "Value precision"
      precision: "Värde precision",
      // [Auto-translated] "Show trailing zeros"
      showTrailingZeros: "Visa efterföljande nollor",
      // [Auto-translated] "Minimum value"
      min: "Minsta värde",
      // [Auto-translated] "Maximum value"
      max: "Maximalt värde"
    },
    currencymask: {
      // [Auto-translated] "Currency symbol"
      currencySymbol: "Valutasymbol",
      // [Auto-translated] "Currency pattern"
      currencyPattern: "Valutamönster"
    },
    // [Auto-translated] "Clear others when selected"
    isExclusive: "Rensa andra när du väljer det här alternativet",
    // [Auto-translated] "Display both text and value"
    showValue: "Visa både text och värde",
    // [Auto-translated] "Require user to enter a comment"
    isCommentRequired: "Kräv att användaren anger en kommentar",
    // "Display area height"
    imageHeight: "Bild höjd",
    // "Display area width"
    imageWidth: "Bild bredd",
    // "Join identifier"
    valueName: "Värde namn",
    // [Auto-translated] "Default display value for dynamic texts"
    defaultDisplayValue: "Standardvisningsvärde för dynamiska texter",
    // [Auto-translated] "Label alignment"
    rateDescriptionLocation: "Justering av etiketter",
    // [Auto-translated] "Cell error message alignment"
    cellErrorLocation: "Justering av cellfelmeddelande",
    // [Auto-translated] "Enabled"
    enabled: "Aktiverat",
    // [Auto-translated] "Disabled"
    disabled: "Inaktiverad",
    // [Auto-translated] "Inherit"
    inherit: "Ärva",
    // [Auto-translated] "Clear"
    clear: "Klar",
    // [Auto-translated] "Set"
    set: "Ställa",
    // [Auto-translated] "Change"
    change: "Förändring",
    // "Close"
    close: "Stäng",
    // "Delete"
    delete: "Radera",
    // "Add New"
    addNew: "Lägg till ny",
    // "Click to add an item..."
    addItem: "Klicka för att lägga till...",
    // [Auto-translated] "Click to remove the item..."
    removeItem: "Klicka för att ta bort objektet...",
    // [Auto-translated] "Add {0}"
    addItemAriaLabel: "Lägg till {0}",
    // [Auto-translated] "Remove {0}"
    removeItemAriaLabel: "Ta bort {0}",
    // [Auto-translated] "Drag the item"
    dragItem: "Dra objektet",
    // [Auto-translated] "Expand nested choices"
    expandNestedChoices: "Utöka nästlade val",
    // [Auto-translated] "Collapse nested choices"
    collapseNestedChoices: "Kollapsnästlade val",
    // [Auto-translated] "Expand nested choices of {0}"
    expandNestedChoicesAriaLabel: "Utöka nästlade val av {0}",
    // [Auto-translated] "Collapse nested choices of {0}"
    collapseNestedChoicesAriaLabel: "Kollapsa inbäddade val av {0}",
    // [Auto-translated] "Show description"
    showDescription: "Showbeskrivning",
    // [Auto-translated] "Hide description"
    hideDescription: "Beskrivning av gömma",
    // "Edit"
    edit: "Redigera",
    // [Auto-translated] "Done"
    doneEditing: "Färdig",
    // [Auto-translated] "Value is empty"
    emptyValue: "Värdet är tomt",
    // "Manual Entry"
    fastEntry: "Snabb ifyllning",
    // "Value '{0}' is not unique"
    fastEntryNonUniqueError: "Värdet \"{0}\" är inte unikt",
    // [Auto-translated] "Please limit the number of items from {0} to {1}"
    fastEntryChoicesCountError: "Begränsa antalet artiklar från {0} till {1}",
    // [Auto-translated] "Please enter at least {0} items"
    fastEntryChoicesMinCountError: "Ange minst {0} artiklar",
    // [Auto-translated] "Enter the list of choice options and their IDs in the following format:\n\nid|option\n\nA choice option ID is not visible to respondents and can be used in conditional rules."
    fastEntryPlaceholder: "Ange listan med alternativ och deras ID:n i följande format:\n\nid|alternativ\n\nEtt alternativalternativ-ID är inte synligt för respondenterna och kan användas i villkorsregler.",
    // [Auto-translated] "Please select the action"
    conditionActionEmpty: "Välj åtgärd",
    // "Select a question..."
    conditionSelectQuestion: "Välj fråga...",
    // [Auto-translated] "Select a page..."
    conditionSelectPage: "Välj en sida...",
    // [Auto-translated] "Select a panel..."
    conditionSelectPanel: "Välj en panel...",
    // "Press ctrl+space to get expression completion hint"
    aceEditorHelp: "Tryck ctrl+mellanslag för att få en ledtråd",
    // [Auto-translated] "Preview answers before submitting"
    showPreviewBeforeComplete: "Förhandsgranska svar innan du skickar in",
    // [Auto-translated] "Enabled by a condition"
    overridingPropertyPrefix: "Aktiveras av ett villkor",
    // [Auto-translated] "Reset"
    resetToDefaultCaption: "Nollställa",
    // "Please enter a value"
    propertyIsEmpty: "Vänligen fyll i ett värde",
    // [Auto-translated] "Please enter a unique value"
    propertyIsNoUnique: "Ange ett unikt värde",
    // [Auto-translated] "Please enter a unique name"
    propertyNameIsNotUnique: "Ange ett unikt namn",
    // "Do not use reserved words: \"item\", \"choice\", \"panel\", \"row\"."
    propertyNameIsIncorrect: "Använd inte reserverade ord: \"objekt\", \"val\", \"panel\", \"rad\".",
    // [Auto-translated] "No items"
    listIsEmpty: "Inga föremål",
    // [Auto-translated] "No choices"
    "listIsEmpty@choices": "Inga val",
    // [Auto-translated] "No custom rating values"
    "listIsEmpty@rateValues": "Inga anpassade betygsvärden",
    // [Auto-translated] "No custom labels"
    "listIsEmpty@customLabels": "Inga egna etiketter",
    // [Auto-translated] "No areas"
    "listIsEmpty@areas": "Inga områden",
    // [Auto-translated] "No columns"
    "listIsEmpty@columns": "Inga kolumner",
    // [Auto-translated] "No layout columns"
    "listIsEmpty@gridLayoutColumns": "Inga layoutkolonner",
    // [Auto-translated] "No rows"
    "listIsEmpty@rows": "Inga rader",
    // [Auto-translated] "No validation rules"
    "listIsEmpty@validators": "Inga valideringsregler",
    // [Auto-translated] "No custom variables"
    "listIsEmpty@calculatedValues": "Inga anpassade variabler",
    // [Auto-translated] "No triggers"
    "listIsEmpty@triggers": "Inga utlösare",
    // [Auto-translated] "No conditional markup"
    "listIsEmpty@completedHtmlOnCondition": "Ingen villkorlig markering",
    // [Auto-translated] "No links"
    "listIsEmpty@navigateToUrlOnCondition": "Inga länkar",
    // [Auto-translated] "No pages"
    "listIsEmpty@pages": "Inga sidor",
    // [Auto-translated] "No sort levels"
    "listIsEmpty@sortCriteria": "Inga sorteringsnivåer",
    // [Auto-translated] "No presets"
    "listIsEmpty@filterPresets": "Inga förinställningar",
    // [Auto-translated] "No fields"
    "listIsEmpty@filterFields": "Inga fält",
    // [Auto-translated] "Add choice"
    "addNew@choices": "Lägg till valmöjligheter",
    // [Auto-translated] "Add rating value"
    "addNew@rateValues": "Lägg till betygsvärde",
    // [Auto-translated] "Add label"
    "addNew@customLabels": "Lägg till etikett",
    // [Auto-translated] "Add area"
    "addNew@areas": "Lägg till område",
    // [Auto-translated] "Add column"
    "addNew@columns": "Lägg till kolumn",
    // [Auto-translated] "Add row"
    "addNew@rows": "Lägg till rad",
    // [Auto-translated] "Add rule"
    "addNew@validators": "Lägg till regel",
    // [Auto-translated] "Add variable"
    "addNew@calculatedValues": "Lägg till variabel",
    // [Auto-translated] "Add trigger"
    "addNew@triggers": "Lägg till avtryckare",
    // [Auto-translated] "Add markup"
    "addNew@completedHtmlOnCondition": "Lägg till påslag",
    // [Auto-translated] "Add link"
    "addNew@navigateToUrlOnCondition": "Lägg till länk",
    // [Auto-translated] "Add page"
    "addNew@pages": "Lägg till sida",
    // [Auto-translated] "Add sort level"
    "addNew@sortCriteria": "Lägg till sorteringsnivå",
    // [Auto-translated] "Add preset"
    "addNew@filterPresets": "Lägg till förinställning",
    // [Auto-translated] "Add field"
    "addNew@filterFields": "Lägg till fält",
    // "Value"
    value: "Värde",
    // [Auto-translated] "Text"
    text: "Text",
    // "Image or video file URL"
    imageLink: "Bild länk",
    // [Auto-translated] "URL"
    url: "URL",
    // "Path to data"
    path: "Sökväg",
    choicesbyurl: {
      // [Auto-translated] "Web service URL"
      url: "URL för webbtjänst",
      // [Auto-translated] "Get value to store from the following property"
      valueName: "Hämta värde att lagra från följande egenskap"
    },
    // "Get value to display from the following property"
    titleName: "Titel namn",
    // [Auto-translated] "Get file URLs from the following property"
    imageLinkName: "Hämta fil-URL:er från följande egenskap",
    // [Auto-translated] "Accept empty response"
    allowEmptyResponse: "Acceptera tomt svar",
    // [Auto-translated] "Survey Title"
    surveyTitlePlaceholder: "Undersökningens titel",
    // [Auto-translated] "Page {num}"
    pageTitlePlaceholder: "Sida {num}",
    // [Auto-translated] "Panel Title"
    panelTitlePlaceholder: "Panelens titel",
    // [Auto-translated] "Start Page"
    startPageTitlePlaceholder: "Startsida",
    // [Auto-translated] "Description"
    descriptionPlaceholder: "Beskrivning",
    // [Auto-translated] "Description"
    surveyDescriptionPlaceholder: "Beskrivning",
    // [Auto-translated] "Description"
    pageDescriptionPlaceholder: "Beskrivning",
    // [Auto-translated] "Wrap choices"
    textWrapEnabled: "Radbryt val",
    // "Enable the \"Other\" option"
    showOtherItem: "Har annat element",
    // "Rename the \"Other\" option"
    otherText: "Annat",
    // [Auto-translated] "Enable the \"None\" option"
    showNoneItem: "Aktivera alternativet \"Ingen\"",
    // [Auto-translated] "Enable the \"Refuse to Answer\" option"
    showRefuseItem: "Aktivera alternativet \"Vägra svara\"",
    // [Auto-translated] "Enable the \"Don't Know\" option"
    showDontKnowItem: "Aktivera alternativet \"Vet inte\"",
    // [Auto-translated] "Rename the \"None\" option"
    noneText: "Byt namn på alternativet \"Ingen\"",
    // [Auto-translated] "Enable the \"Select All\" option"
    showSelectAllItem: "Aktivera alternativet \"Välj alla\"",
    // [Auto-translated] "Rename the \"Select All\" option"
    selectAllText: "Byt namn på alternativet \"Välj alla\"",
    // [Auto-translated] "Minimum value for auto-generated items"
    choicesMin: "Minimivärde för automatiskt genererade objekt",
    // [Auto-translated] "Maximum value for auto-generated items"
    choicesMax: "Maximalt värde för automatiskt genererade objekt",
    // [Auto-translated] "Step value for auto-generated items"
    choicesStep: "Stegvärde för automatiskt genererade artiklar",
    // "Name"
    name: "Namn",
    // "Title"
    title: "Titel",
    // "Cell input type"
    cellType: "Cell typ",
    // "Column count"
    colCount: "Antal kolumner",
    // "Choice order"
    choicesOrder: "Välj ordning på valet",
    // [Auto-translated] "Allow custom choices"
    allowCustomChoices: "Tillåt anpassade val",
    // [Auto-translated] "\"Create Custom Choice\" command text"
    createCustomChoiceText: "\"Create Custom Choice\"-kommandotext",
    // "Visible"
    visible: "Synlig?",
    // "Required"
    isRequired: "Nödvändig?",
    // [Auto-translated] "Require a positive answer"
    requireTrue: "Kräv ett positivt svar",
    // [Auto-translated] "Mark as required"
    markRequired: "Markera efter behov",
    // [Auto-translated] "Remove the required mark"
    removeRequiredMark: "Ta bort det obligatoriska märket",
    // [Auto-translated] "Require an answer in each row"
    eachRowRequired: "Kräv ett svar på varje rad",
    // [Auto-translated] "Prevent duplicate responses in rows"
    eachRowUnique: "Förhindra dubbletter av svar i rader",
    // "Error message for required questions"
    requiredErrorText: "Felmeddelandet \"Obligatoriskt\"",
    // [Auto-translated] "Error message when Yes is required"
    requireTrueErrorText: "Felmeddelande när Ja krävs",
    // "Display the question on a new line"
    startWithNewLine: "Starta på en ny rad?",
    // "Rows"
    rows: "Antal rader",
    // [Auto-translated] "Columns"
    cols: "Kolumner",
    // "Placeholder text within input field"
    placeholder: "Mata in i fältet",
    // "Show preview area"
    showPreview: "Förhandsvinsning av bild?",
    // "Store file content in JSON result as text"
    storeDataAsText: "Lagra filinnehållet i JSON som text",
    // "Maximum file size (in bytes)"
    maxSize: "Max filstorlek i bytes",
    // [Auto-translated] "Maximum number of files"
    maxFiles: "Maximalt antal filer",
    // "Row count"
    rowCount: "Antal rader",
    // [Auto-translated] "Rows per page"
    pageSize: "Rader per sida",
    // [Auto-translated] "Allow users to sort rows"
    allowSort: "Tillåt användare att sortera rader",
    // [Auto-translated] "Maximum sort levels"
    maxSortLevel: "Maximala sorteringsnivåer",
    // [Auto-translated] "Default sort order"
    sortCriteria: "Standardsorteringsordning",
    // [Auto-translated] "Show sort bar"
    showSortBar: "Showsorteringsbar",
    // "Columns layout"
    columnLayout: "Stil på kolumn",
    // "\"Add Row\" button alignment"
    addRowButtonLocation: "Lägg till radknapp plats",
    // [Auto-translated] "Transpose rows to columns"
    transposeData: "Transponera rader till kolumner",
    // "\"Add Row\" button text"
    addRowText: "Lägg till knapp text",
    // "\"Remove Row\" button text"
    removeRowText: "Ta bort rad knapp text",
    // [Auto-translated] "Input field title pattern"
    singleInputTitleTemplate: "Titelmönster för inmatningsfält",
    // [Auto-translated] "Minimum rating value"
    rateMin: "Lägsta betygsvärde",
    // [Auto-translated] "Maximum rating value"
    rateMax: "Maximalt betygsvärde",
    // [Auto-translated] "Step value"
    rateStep: "Steg-värde",
    // "Minimum value label"
    minRateDescription: "Minsta betyg beskrivning",
    // "Maximum value label"
    maxRateDescription: "Maximala betyg beskrivning",
    // "Input type"
    inputType: "Indata typ",
    // "Default Answer"
    defaultValue: "Standard värde",
    // "Default texts"
    cellsDefaultRow: "Standard cell texter",
    // "Maximum character limit"
    maxLength: "Max längd",
    // [Auto-translated] "and"
    and: "och",
    // [Auto-translated] "or"
    or: "eller",
    // [Auto-translated] "Remove"
    remove: "Avlägsna",
    // [Auto-translated] "Add Condition"
    addCondition: "Lägg till villkor",
    // [Auto-translated] "Select a question to start configuring conditions."
    emptyLogicPopupMessage: "Välj en fråga för att börja konfigurera villkor.",
    // [Auto-translated] "If"
    if: "Om",
    // [Auto-translated] "then"
    then: "då",
    // [Auto-translated] "Target question"
    setToName: "Målfråga",
    // [Auto-translated] "Question to copy answer from"
    fromName: "Fråga att kopiera svar från",
    // [Auto-translated] "Question to skip to"
    gotoName: "Fråga att hoppa till",
    // [Auto-translated] "Rule is incorrect"
    ruleIsNotSet: "Regeln är felaktig",
    // [Auto-translated] "Add to the survey results"
    includeIntoResult: "Lägg till i undersökningsresultaten",
    // [Auto-translated] "Calculate only on survey completion"
    calculateOnComplete: "Beräkna endast vid slutförd undersökning",
    // "Make the title and description visible"
    showTitle: "Visa/dölj titel",
    // "Select a survey language"
    locale: "Standard språk",
    // [Auto-translated] "Select device type"
    simulator: "Välj enhetstyp",
    // [Auto-translated] "Switch to landscape orientation"
    landscapeOrientation: "Växla till liggande orientering",
    // [Auto-translated] "Switch to portrait orientation"
    portraitOrientation: "Växla till stående orientering",
    // "Clear hidden question values"
    clearInvisibleValues: "Rensa osynliga värden",
    // "Limit to one response"
    cookieName: "Kaknamn (för att inaktivera kör enkäten två gånger lokalt)",
    // "Auto-save survey progress on page change"
    partialSendEnabled: "Skicka enkät resultatet till nästa sida",
    // "Save the \"Other\" option value as a separate property"
    storeOthersAsComment: "Lagra 'andra' värden i ett separat fält",
    // "Show page titles"
    showPageTitles: "Visa sidtitel",
    // "Show page numbers"
    showPageNumbers: "Visa sidnummer",
    // "\"Previous Page\" button text"
    pagePrevText: "Föregående",
    // "\"Next Page\" button text"
    pageNextText: "Nästa",
    // "\"Complete Survey\" button text"
    completeText: "Färdig",
    // [Auto-translated] "\"Preview Answers\" button text"
    previewText: "\"Förhandsgranska svar\"-knapptext",
    // [Auto-translated] "Show the preview page in navigation"
    showPreviewInNavigation: "Visa förhandsgranskningssidan i navigering",
    // [Auto-translated] "Preview page title in navigation"
    previewNavigationTitle: "Förhandsgranska sidtitel i navigering",
    // [Auto-translated] "\"Edit Answer\" button text"
    editText: "Knapptexten \"Redigera svar\"",
    // "\"Start Survey\" button text"
    startSurveyText: "Start knapp text",
    // "Show navigation buttons"
    showNavigationButtons: "Visa navigationsknappar (standard navigering)",
    // [Auto-translated] "Navigation buttons alignment"
    navigationButtonsLocation: "Justering av navigeringsknappar",
    // "Show the \"Previous Page\" button"
    showPrevButton: "Visa föregående knapp (användaren kan gå återgå till föregående sida)",
    // "First page is a start page"
    firstPageIsStartPage: "Den första sidan i enkäten är startsidan.",
    // "Show the \"Thank You\" page"
    showCompletePage: "Visa den slutförda sidan på slutet (completedHtml)",
    // "Auto-advance to the next page"
    autoAdvanceEnabled: "Vid besvarande av alla frågor, gå till nästa sida automatiskt",
    // [Auto-translated] "Complete the survey automatically"
    autoAdvanceAllowComplete: "Fyll i enkäten automatiskt",
    // "Show the progress bar"
    showProgressBar: "Visa händelsförlopp",
    // [Auto-translated] "Progress bar alignment"
    progressBarLocation: "Justering av förloppsindikator",
    // "Question title alignment"
    questionTitleLocation: "Fråga titel placering",
    // "Question title width"
    questionTitleWidth: "Bredd på frågerubrik",
    // "Required symbol(s)"
    requiredMark: "Var vänlig skriv en text",
    // "Question title template, default is: '{no}. {require} {title}'"
    questionTitleTemplate: "Fråga titel mall, standard är: '{no}. {require} {title}'",
    // "Error message alignment"
    questionErrorLocation: "Fråga fel placerad",
    // "Focus first question on a new page"
    autoFocusFirstQuestion: "Fokusera på första frågan vid ändring av sidan",
    // [Auto-translated] "Enable choice shortcuts"
    choiceShortcutsEnabled: "Aktivera valgenvägar",
    // [Auto-translated] "Show formatting toolbar"
    toolbarVisibility: "Visa formateringsverktygsfält",
    // [Auto-translated] "Show keyboard hints"
    showKeyboardHints: "Visa tangentbordstips",
    // "Question order"
    questionOrder: "Element ordning på sidan",
    // "Time limit to complete the survey"
    timeLimit: "Max tid för att slutföra enkäten",
    // "Time limit to complete one page"
    timeLimitPerPage: "Max tid för att göra färdigt en sida i enkäten",
    // [Auto-translated] "Use a timer"
    showTimer: "Använd en timer",
    // "Timer alignment"
    timerLocation: "Visa tidtagning",
    // "Timer mode"
    timerInfoMode: "Visa tidtagning läge",
    // "Enable entry addition"
    allowAddPanel: "Tillåt att lägga till panel",
    // "Enable entry removal"
    allowRemovePanel: "Tillåt att ta bort panel",
    // "\"Add Entry\" button text"
    addPanelText: "Lägg till panel text",
    // "\"Remove Entry\" button text"
    removePanelText: "Ta bort panel text",
    // "Show all elements on one page"
    isSinglePage: "Visa alla element på en sida",
    // [Auto-translated] "HTML markup"
    html: "HTML-kod",
    // [Auto-translated] "Answer"
    setValue: "Svar",
    // [Auto-translated] "Storage format"
    dataFormat: "Format för lagring",
    // [Auto-translated] "Enable row addition"
    allowAddRows: "Aktivera radtillägg",
    // [Auto-translated] "Enable row removal"
    allowRemoveRows: "Aktivera borttagning av rader",
    // [Auto-translated] "Enable row reordering"
    allowRowReorder: "Aktivera omordning av rader",
    // [Auto-translated] "Does not apply if you specify the exact display area width or height."
    responsiveImageSizeHelp: "Gäller inte om du anger det exakta visningsområdet, bredden eller höjden.",
    // [Auto-translated] "Minimum display area width"
    minImageWidth: "Minsta bredd på visningsområdet",
    // [Auto-translated] "Maximum display area width"
    maxImageWidth: "Maximal bredd på visningsområdet",
    // [Auto-translated] "Minimum display area height"
    minImageHeight: "Minsta visningsområdeshöjd",
    // [Auto-translated] "Maximum display area height"
    maxImageHeight: "Maximal visningsområdeshöjd",
    // [Auto-translated] "Minimum value"
    minValue: "Minsta värde",
    // [Auto-translated] "Maximum value"
    maxValue: "Maximalt värde",
    // [Auto-translated] "Case insensitive"
    caseInsensitive: "Skiftlägesokänsligt",
    // [Auto-translated] "Minimum length (in characters)"
    minLength: "Minsta längd (i tecken)",
    // [Auto-translated] "Allow digits"
    allowDigits: "Tillåt siffror",
    // [Auto-translated] "Minimum count"
    minCount: "Minsta antal",
    // [Auto-translated] "Maximum count"
    maxCount: "Maximalt antal",
    // [Auto-translated] "Regular expression"
    regex: "Reguljärt uttryck",
    surveyvalidator: {
      // [Auto-translated] "Notification message for invalid input"
      text: "Notifikationsmeddelande för ogiltig inmatning",
      // [Auto-translated] "Valid when"
      expression: "Giltigt när",
      // [Auto-translated] "Notification type"
      notificationType: "Typ av anmälan",
      // [Auto-translated] "Maximum length (in characters)"
      maxLength: "Maximal längd (i tecken)"
    },
    // [Auto-translated] "Total row header"
    totalText: "Radrubrik för totalt antal",
    // [Auto-translated] "Aggregation method"
    totalType: "Metod för aggregering",
    // [Auto-translated] "Total value expression"
    totalExpression: "Uttryck för totalt värde",
    // [Auto-translated] "Total value display format"
    totalDisplayStyle: "Visningsformat för totalt värde",
    // [Auto-translated] "Currency"
    totalCurrency: "Valuta",
    // [Auto-translated] "Formatted string"
    totalFormat: "Formaterad sträng",
    // [Auto-translated] "Survey logo"
    logo: "Logotyp för undersökning",
    // [Auto-translated] "Survey layout"
    questionsOnPageMode: "Undersökningens layout",
    // [Auto-translated] "Restrict answer length"
    maxTextLength: "Begränsa svarslängden",
    // [Auto-translated] "Restrict comment length"
    maxCommentLength: "Begränsa kommentarlängden",
    // [Auto-translated] "Comment area height (in lines)"
    commentAreaRows: "Kommentarsfältets höjd (i rader)",
    // [Auto-translated] "Auto-expand text areas"
    autoGrowComment: "Expandera textområden automatiskt",
    // [Auto-translated] "Allow users to resize text areas"
    allowResizeComment: "Tillåt användare att ändra storlek på textområden",
    // "Update input field values"
    textUpdateMode: "Uppdatera textfrågevärde",
    // [Auto-translated] "Input mask type"
    maskType: "Typ av indatamask",
    // [Auto-translated] "Set focus on the first invalid answer"
    autoFocusFirstError: "Ställ in fokus på det första ogiltiga svaret",
    // [Auto-translated] "Run validation"
    checkErrorsMode: "Kör validering",
    // [Auto-translated] "Validate empty fields on lost focus"
    validateVisitedEmptyFields: "Validera tomma fält vid förlorat fokus",
    // [Auto-translated] "Redirect to an external link after submission"
    navigateToUrl: "Omdirigera till en extern länk efter inlämning",
    // [Auto-translated] "Dynamic external link"
    navigateToUrlOnCondition: "Dynamisk extern länk",
    // [Auto-translated] "Markup to show if the user already filled out this survey"
    completedBeforeHtml: "Markering för att visa om användaren redan har fyllt i undersökningen",
    // [Auto-translated] "\"Thank You\" page markup"
    completedHtml: "Markering på sidan \"Tack\"",
    // [Auto-translated] "Dynamic \"Thank You\" page markup"
    completedHtmlOnCondition: "Dynamisk markering av \"Tack\"-sidor",
    // [Auto-translated] "Markup to show while survey model is loading"
    loadingHtml: "Markering som ska visas medan undersökningsmodellen läses in",
    // [Auto-translated] "Comment area text"
    commentText: "Text i kommentarsområdet",
    // [Auto-translated] "Autocomplete type"
    autocomplete: "Typ av komplettera automatiskt",
    // "Label for \"True\""
    labelTrue: "Etiketten \"Sant\"",
    // "Label for \"False\""
    labelFalse: "Etiketten \"Falskt\"",
    // "Show the Clear button"
    allowClear: "Visa knappen Rensa",
    // [Auto-translated] "Search mode"
    searchMode: "Sökläge",
    // [Auto-translated] "Display format"
    displayStyle: "Visningsformat",
    // [Auto-translated] "Formatted string"
    format: "Formaterad sträng",
    // [Auto-translated] "Maximum fractional digits"
    maximumFractionDigits: "Maximala bråktal",
    // [Auto-translated] "Minimum fractional digits"
    minimumFractionDigits: "Minsta bråktal",
    // [Auto-translated] "Display grouping separators"
    useGrouping: "Visa grupperingsavgränsare",
    // [Auto-translated] "Enable multiple file upload"
    allowMultiple: "Aktivera uppladdning av flera filer",
    // [Auto-translated] "Preview uploaded images"
    allowImagesPreview: "Förhandsgranska uppladdade bilder",
    // [Auto-translated] "Accepted file categories"
    acceptedCategories: "Godkända filkategorier",
    // [Auto-translated] "Additional file extensions"
    acceptedTypes: "Ytterligare filtillägg",
    // [Auto-translated] "Wait for upload to complete"
    waitForUpload: "Vänta tills uppladdningen är klar",
    // [Auto-translated] "Row details alignment"
    detailPanelMode: "Justering av raddetaljer",
    // [Auto-translated] "Minimum number of rows"
    minRowCount: "Minsta antal rader",
    // [Auto-translated] "Maximum number of rows"
    maxRowCount: "Maximalt antal rader",
    // [Auto-translated] "Row count expression"
    rowCountExpression: "Radräkningsuttryck",
    // "Confirm row removal"
    confirmDelete: "Bekräfta borttagning av rad",
    // [Auto-translated] "Confirmation message"
    confirmDeleteText: "Bekräftelsemeddelande",
    // [Auto-translated] "Initial number of entries"
    panelCount: "Ursprungligt antal anmälningar",
    // [Auto-translated] "Minimum number of entries"
    minPanelCount: "Minsta antal anmälningar",
    // [Auto-translated] "Maximum number of entries"
    maxPanelCount: "Maximalt antal anmälningar",
    // [Auto-translated] "Entry count expression"
    panelCountExpression: "Uttryck för antal poster",
    // [Auto-translated] "Initial entry state"
    panelsState: "Ursprungligt starttillstånd",
    // [Auto-translated] "\"Previous Entry\" button text"
    prevPanelText: "Texten på knappen \"Föregående inmatning\"",
    // [Auto-translated] "\"Next Entry\" button text"
    nextPanelText: "Knapptexten \"Nästa post\"",
    // [Auto-translated] "\"Remove Entry\" button alignment"
    removePanelButtonLocation: "Knappjustering \"Ta bort post\"",
    // [Auto-translated] "Hide the question if it has no rows"
    hideIfRowsEmpty: "Dölj frågan om den inte har några rader",
    // [Auto-translated] "Hide columns if there are no rows"
    hideColumnsIfEmpty: "Dölj kolumner om det inte finns några rader",
    // [Auto-translated] "Custom rating values"
    rateValues: "Anpassade betygsvärden",
    // [Auto-translated] "Rating count"
    rateCount: "Antal betyg",
    // [Auto-translated] "Rating configuration"
    autoGenerate: "Konfiguration av klassificering",
    slider: {
      // [Auto-translated] "Min value"
      min: "Minsta värde",
      // [Auto-translated] "Max value"
      max: "Max värde",
      // [Auto-translated] "Step value"
      step: "Steg-värde",
      // [Auto-translated] "Show scale labels"
      showLabels: "Visa skaletiketter",
      // [Auto-translated] "Show tooltips"
      tooltipVisibility: "Visa verktygstips",
      // [Auto-translated] "Allow thumb crossing"
      allowSwap: "Tillåt tumkorsning",
      // [Auto-translated] "Number of auto-generated labels"
      labelCount: "Antal automatiskt genererade etiketter",
      // [Auto-translated] "Min value expression"
      minValueExpression: "Uttryck för minsta värde",
      // [Auto-translated] "Max value expression"
      maxValueExpression: "Uttryck för maximalt värde",
      // [Auto-translated] "Scale labels configuration"
      autoGenerate: "Konfiguration av skalningsetiketter",
      // [Auto-translated] "Slider type"
      sliderType: "Typ av skjutreglage",
      // [Auto-translated] "Min range length"
      minRangeLength: "Minsta räckviddslängd",
      // [Auto-translated] "Max range length"
      maxRangeLength: "Maximal räckviddslängd",
      // [Auto-translated] "Custom labels"
      customLabels: "Anpassade etiketter",
      // [Auto-translated] "Label format"
      labelFormat: "Etikettens format",
      // [Auto-translated] "Tooltip format"
      tooltipFormat: "Format för knappbeskrivningar"
    },
    imagemap: {
      // [Auto-translated] "Image URL"
      imageLink: "Bild-URL",
      // [Auto-translated] "Areas"
      areas: "Områden",
      // [Auto-translated] "Allow multiple selections"
      multiSelect: "Tillåt flera val",
      // [Auto-translated] "Value property name"
      valuePropertyName: "Värdefastighetens namn",
      // [Auto-translated] "Shape"
      shape: "Form",
      // [Auto-translated] "Idle fill color"
      idleFillColor: "Idle fill-färg",
      // [Auto-translated] "Idle stroke color"
      idleStrokeColor: "Idle stroke-färg",
      // [Auto-translated] "Idle stroke width"
      idleStrokeWidth: "Viloslagbredd",
      // [Auto-translated] "Hover fill color"
      hoverFillColor: "Hover fill-färg",
      // [Auto-translated] "Hover stroke color"
      hoverStrokeColor: "Svepfärg",
      // [Auto-translated] "Hover stroke width"
      hoverStrokeWidth: "Svevedragbredd",
      // [Auto-translated] "Selected fill color"
      selectedFillColor: "Vald fyllnadsfärg",
      // [Auto-translated] "Selected stroke color"
      selectedStrokeColor: "Vald penselfärg",
      // [Auto-translated] "Selected stroke width"
      selectedStrokeWidth: "Vald streckbredd",
      // [Auto-translated] "Maximum selected areas"
      maxSelectedAreas: "Maximalt utvalda områden",
      // [Auto-translated] "Minimum selected areas"
      minSelectedAreas: "Minimum utvalda områden"
    },
    imagemaparea: {
      // [Auto-translated] "Value"
      value: "Värde",
      // [Auto-translated] "Shape"
      shape: "Form",
      // [Auto-translated] "Coordinates"
      coords: "Koordinater",
      // [Auto-translated] "Idle fill color"
      idleFillColor: "Idle fill-färg",
      // [Auto-translated] "Idle stroke color"
      idleStrokeColor: "Idle stroke-färg",
      // [Auto-translated] "Idle stroke width"
      idleStrokeWidth: "Viloslagbredd",
      // [Auto-translated] "Hover fill color"
      hoverFillColor: "Hover fill-färg",
      // [Auto-translated] "Hover stroke color"
      hoverStrokeColor: "Svepfärg",
      // [Auto-translated] "Hover stroke width"
      hoverStrokeWidth: "Svevedragbredd",
      // [Auto-translated] "Selected fill color"
      selectedFillColor: "Vald fyllnadsfärg",
      // [Auto-translated] "Selected stroke color"
      selectedStrokeColor: "Vald penselfärg",
      // [Auto-translated] "Selected stroke width"
      selectedStrokeWidth: "Vald streckbredd"
    },
    file: {
      // [Auto-translated] "Image height"
      imageHeight: "Bildens höjd",
      // [Auto-translated] "Image width"
      imageWidth: "Bildens bredd",
      // [Auto-translated] "Confirm file deletion"
      confirmDelete: "Bekräfta filradering"
    },
    // [Auto-translated] "Hide the question if it has no choices"
    hideIfChoicesEmpty: "Dölj frågan om den inte har några val",
    // "Minimum width"
    minWidth: "Minsta bredd (i CSS-godkända värden)",
    // "Maximum width"
    maxWidth: "Maximal bredd (i CSS-godkända värden)",
    // "Width"
    width: "Bredd (i CSS-accepterade värden)",
    // [Auto-translated] "Show column headers"
    showHeader: "Visa kolumnrubriker",
    // [Auto-translated] "Show horizontal scrollbar"
    horizontalScroll: "Visa vågrät rullningslist",
    // [Auto-translated] "Minimum column width"
    columnMinWidth: "Minsta kolumnbredd",
    // [Auto-translated] "Row header width"
    rowTitleWidth: "Bredd på radhuvud",
    // "Value to store when \"True\" is selected"
    valueTrue: "\"Sant\" värde",
    // "Value to store when \"False\" is selected"
    valueFalse: "\"Falskt\" värde",
    // "\"Value is below minimum\" error message"
    minErrorText: "Felmeddelandet \"Värdet är under minimum\"",
    // "\"Value exceeds maximum\" error message"
    maxErrorText: "Felmeddelandet \"Värdet överskrider max\"",
    // [Auto-translated] "\"Value does not match step size\" error message"
    stepErrorText: "\"Värdet matchar inte steglängden\" felmeddelande",
    // "\"Empty comment\" error message"
    otherErrorText: "Felmeddelandet \"Tom kommentar\"",
    // "Error message for duplicate responses"
    keyDuplicationError: "Felmeddelandet \"Icke-unikt nyckelvärde\"",
    // [Auto-translated] "Minimum choices to select"
    minSelectedChoices: "Minsta val att välja",
    // [Auto-translated] "Maximum choices to select"
    maxSelectedChoices: "Maximalt antal val",
    // [Auto-translated] "Logo width"
    logoWidth: "Logotypens bredd",
    // [Auto-translated] "Logo height"
    logoHeight: "Logotypens höjd",
    // "Read-only"
    readOnly: "Skrivskyddad",
    // [Auto-translated] "Read-only mode"
    readOnlyMode: "Skrivskyddat läge",
    // [Auto-translated] "Disable the read-only mode if"
    enableIf: "Inaktivera det skrivskyddade läget om",
    // "\"No rows\" message"
    noRowsText: "Meddelandet \"Inga rader\"",
    // [Auto-translated] "Separate special choices"
    separateSpecialChoices: "Separata specialval",
    // [Auto-translated] "Copy choices from the following question"
    choicesFromQuestion: "Kopiera alternativ från följande fråga",
    // [Auto-translated] "Which choice options to copy"
    choicesFromQuestionMode: "Vilka alternativ som ska kopieras?",
    // [Auto-translated] "Use values from the following matrix column or panel question as choice IDs"
    choiceValuesFromQuestion: "Använd värden från följande matriskolumn eller panelfråga som val-ID:t",
    // [Auto-translated] "Use values from the following matrix column or panel question as choice texts"
    choiceTextsFromQuestion: "Använd värden från följande matriskolumn eller panelfråga som valtexter",
    // [Auto-translated] "Display page titles in the progress bar"
    progressBarShowPageTitles: "Visa sidtitlar i förloppsindikatorn",
    // [Auto-translated] "Display navigation text in the progress bar"
    progressBarShowNavigationText: "Visa navigationstext i progressfältet",
    // [Auto-translated] "Navigation text alignment"
    progressBarNavigationTextLocation: "Navigeringstextjustering",
    // [Auto-translated] "Display page numbers in the progress bar"
    progressBarShowPageNumbers: "Visa sidnummer i förloppsindikatorn",
    // [Auto-translated] "Add a comment box"
    showCommentArea: "Lägga till en kommentarsruta",
    // [Auto-translated] "Placeholder text for the comment box"
    commentPlaceholder: "Platshållartext för kommentarsrutan",
    // [Auto-translated] "Show the labels as extreme values"
    displayRateDescriptionsAsExtremeItems: "Visa etiketterna som extrema värden",
    // [Auto-translated] "Row order"
    rowOrder: "Radordning",
    // [Auto-translated] "Nested column count"
    columnColCount: "Kapslat antal kolumner",
    // [Auto-translated] "Correct Answer"
    correctAnswer: "Rätt svar",
    // [Auto-translated] "Default Values"
    defaultPanelValue: "Standardvärden",
    // [Auto-translated] "Cell Texts"
    cells: "Cell texter",
    // [Auto-translated] "Select a file or paste a file link..."
    fileInputPlaceholder: "Välj en fil eller klistra in en fillänk...",
    // "Prevent duplicate responses in the following column"
    keyName: "Kolumnen Nyckel",
    itemvalue: {
      // [Auto-translated] "Make the option visible if"
      visibleIf: "Gör alternativet synligt om",
      // [Auto-translated] "Make the option selectable if"
      enableIf: "Gör alternativet valbart om"
    },
    "itemvalue@rows": {
      // [Auto-translated] "Make the row visible if"
      visibleIf: "Gör raden synlig om",
      // [Auto-translated] "Make the row editable if"
      enableIf: "Gör raden redigerbar om"
    },
    imageitemvalue: {
      // "Alt text"
      text: "Alt-text"
    },
    // [Auto-translated] "Logo alignment"
    logoPosition: "Justering av logotyp",
    // [Auto-translated] "Preview mode"
    previewMode: "Förhandsgranska läge",
    // [Auto-translated] "Enable grid layout"
    gridLayoutEnabled: "Aktivera rutnätslayout",
    // [Auto-translated] "Grid columns"
    gridLayoutColumns: "Rutnät kolumner",
    // [Auto-translated] "Mask settings"
    maskSettings: "Inställningar för mask",
    // [Auto-translated] "Row details error message alignment"
    detailErrorLocation: "Justering av felmeddelande med radinformation",
    // Creator tabs
    tabs: {
      // "General"
      general: "Generellt",
      // "HTML Editor"
      html: "Html-editor",
      // "Columns"
      columns: "Kolumner",
      // "Rows"
      rows: "Rader",
      // [Auto-translated] "Entries"
      entries: "Bidrag",
      // "Choice Options"
      choices: "Välj",
      // "Items"
      items: "Element",
      // "Visible If"
      visibleIf: "Synlig",
      // "Editable If"
      enableIf: "Tillgänlig",
      // [Auto-translated] "Required If"
      requiredIf: "Obligatoriskt om",
      // "Rating Values"
      rateValues: "Ordna värden",
      // [Auto-translated] "Slider Settings"
      sliderSettings: "Inställningar för skjutreglage",
      // [Auto-translated] "Filter Settings"
      filterSettings: "Filterinställningar",
      // [Auto-translated] "Filter Presets"
      filterPresets: "Filterförinställningar",
      // "Choices from a Web Service"
      choicesByUrl: "Välj från webben",
      // [Auto-translated] "Numbering"
      numbering: "Numrering",
      // "Validators"
      validators: "Valideringar",
      // "Navigation"
      navigation: "Navigering",
      // "Question Settings"
      question: "Fråga",
      // [Auto-translated] "Pages"
      pages: "Sidor",
      // [Auto-translated] "Regional Formats"
      regionalFormat: "Regionala format",
      // "Quiz Mode"
      timer: "Tidtagare/Quiz",
      // [Auto-translated] "Calculated Values"
      calculatedValues: "Beräknade värden",
      // "Triggers"
      triggers: "Triggare",
      // "Title template"
      templateTitle: "Mall titel",
      // [Auto-translated] "Totals"
      totals: "Summor",
      // "Conditions"
      logic: "Logik",
      // [Auto-translated] "Input Mask Settings"
      mask: "Inställningar för inmatningsmask",
      layout: {
        // [Auto-translated] "Panel Layout"
        panel: "Panelens layout",
        // [Auto-translated] "Layout"
        question: "Layout",
        // [Auto-translated] "Layout"
        base: "Layout"
      },
      // [Auto-translated] "Data"
      data: "Data",
      // [Auto-translated] "Validation"
      validation: "Validering",
      // [Auto-translated] "Individual Cell Texts"
      cells: "Enskilda celltexter",
      // [Auto-translated] "\"Thank You\" Page"
      showOnCompleted: "Sidan \"Tack\"",
      // [Auto-translated] "Logo in the Survey Header"
      logo: "Logotyp i undersökningens sidhuvud",
      // [Auto-translated] "Expression"
      expression: "Uttryck",
      // [Auto-translated] "Question Settings"
      questionSettings: "Inställningar för frågor",
      // "Header"
      header: "Rubrik",
      // "Background"
      background: "Bakgrund",
      // "Appearance"
      appearance: "Utseende",
      // [Auto-translated] "Accent colors"
      accentColors: "Accentfärger",
      // [Auto-translated] "Surface background"
      surfaceBackground: "Bakgrund på ytan",
      // [Auto-translated] "Scaling"
      scaling: "Skalning",
      // [Auto-translated] "Others"
      others: "Andra"
    },
    // "Items"
    items: "[ Element: {0} ]",
    // [Auto-translated] "Make choices visible if"
    choicesVisibleIf: "Gör valen synliga om",
    // [Auto-translated] "Make choices selectable if"
    choicesEnableIf: "Gör valbara val om",
    // [Auto-translated] "Increase the inner indent"
    innerIndent: "Öka det inre indraget",
    // [Auto-translated] "Use answers from the last entry as default"
    copyDefaultValueFromLastEntry: "Använd svar från den senaste posten som standard",
    // [Auto-translated] "Type expression here..."
    emptyExpressionPlaceHolder: "Skriv uttryck här...",
    // [Auto-translated] "Clear hidden question values"
    clearIfInvisible: "Rensa dolda frågevärden",
    // [Auto-translated] "Store values in the following property"
    valuePropertyName: "Lagra värden i följande egenskap",
    // [Auto-translated] "Enable search-as-you-type"
    searchEnabled: "Aktivera sökning medan du skriver",
    // [Auto-translated] "Hide selected items"
    hideSelectedItems: "Dölja markerade objekt",
    // [Auto-translated] "Collapse the dropdown upon selection"
    closeOnSelect: "Komprimera rullgardinsmenyn när du väljer",
    // [Auto-translated] "Vertical alignment within cells"
    verticalAlign: "Lodrät justering i celler",
    // [Auto-translated] "Alternate row colors"
    alternateRows: "Alternativa radfärger",
    // [Auto-translated] "Make columns visible if"
    columnsVisibleIf: "Gör kolumner synliga om",
    // [Auto-translated] "Make rows visible if"
    rowsVisibleIf: "Gör rader synliga om",
    // [Auto-translated] "Placeholder text for the comment box"
    otherPlaceholder: "Platshållartext för kommentarsrutan",
    // [Auto-translated] "Placeholder text for Local file"
    filePlaceholder: "Platshållartext för lokal fil",
    // [Auto-translated] "Placeholder text for Camera"
    photoPlaceholder: "Platshållartext för Kamera",
    // [Auto-translated] "Placeholder text for Local file or Camera"
    fileOrPhotoPlaceholder: "Platshållartext för lokal fil eller kamera",
    // [Auto-translated] "Rating icon"
    rateType: "Ikon för betyg",
    // [Auto-translated] "Ex.: https://api.example.com/books"
    url_placeholder: "Ex.: https://api.example.com/books",
    // [Auto-translated] "Ex.: categories.fiction"
    path_placeholder: "Ex.: kategorier.skönlitteratur",
    // [Auto-translated] "Ex.: a)"
    questionStartIndex_placeholder: "Ex.: a)",
    // [Auto-translated] "Ex.: 6in"
    width_placeholder: "Ex.: 6 tum",
    // [Auto-translated] "Ex.: 600px"
    minWidth_placeholder: "Ex.: 600px",
    // [Auto-translated] "Ex.: 50%"
    maxWidth_placeholder: "Ex.: 50%",
    // "auto"
    imageHeight_placeholder: "bil",
    // "auto"
    imageWidth_placeholder: "bil",
    // [Auto-translated] "Ex.: 100px"
    itemTitleWidth_placeholder: "Ex.: 100px",
    theme: {
      // [Auto-translated] "Theme"
      themeName: "Tema",
      // [Auto-translated] "Question appearance"
      isPanelless: "Frågans utseende",
      // [Auto-translated] "Background and corner radius"
      editorPanel: "Bakgrund och hörnradie",
      // [Auto-translated] "Background and corner radius"
      questionPanel: "Bakgrund och hörnradie",
      // [Auto-translated] "Accent color"
      primaryColor: "Accentfärg",
      // [Auto-translated] "Panel and question box opacity"
      panelBackgroundTransparency: "Opacitet för panel och frågelåda",
      // [Auto-translated] "Input element opacity"
      questionBackgroundTransparency: "Opacitet för indataelement",
      // [Auto-translated] "Survey font size"
      fontSize: "Teckenstorlek för undersökning",
      // [Auto-translated] "Survey scale factor"
      scale: "Skalfaktor för undersökning",
      // [Auto-translated] "Corner radius"
      cornerRadius: "Hörn radie",
      // [Auto-translated] "Advanced mode"
      advancedMode: "Avancerat läge",
      // [Auto-translated] "Title font"
      pageTitle: "Typsnitt för titel",
      // [Auto-translated] "Description font"
      pageDescription: "Beskrivning typsnitt",
      // [Auto-translated] "Title font"
      questionTitle: "Typsnitt för titel",
      // [Auto-translated] "Description font"
      questionDescription: "Beskrivning typsnitt",
      // [Auto-translated] "Font"
      inputContent: "Teckensnitt",
      // [Auto-translated] "Opacity"
      backgroundOpacity: "Ogenomskinlighet", // Auto-generated string
      // [Auto-translated] "Survey font family"
      "--sjs2-typography-font-family-text": "Undersökningstypsnittsfamilj",
      // [Auto-translated] "Background color"
      "--sjs2-color-utility-surface-survey": "Bakgrundsfärg",
      // [Auto-translated] "Accent background colors"
      "--sjs2-color-project-brand-600": "Accentfärger i bakgrunden",
      // [Auto-translated] "Accent foreground colors"
      "--sjs2-color-fg-brand-on-primary": "Accentfärger i förgrunden",
      // [Auto-translated] "Error message colors"
      "--sjs2-color-bg-alert-primary": "Felmeddelandens färger",
      // [Auto-translated] "Shadow effects"
      "--sjs2-border-effect-surface-default": "Skuggeffekter",
      // [Auto-translated] "Shadow effects"
      "--sjs2-border-effect-component-formbox-default": "Skuggeffekter",
      // [Auto-translated] "Colors"
      "--sjs2-color-component-input-default-line": "Färger"
    },
    "header@header": {
      // [Auto-translated] "View"
      headerView: "Utsikt",
      // [Auto-translated] "Logo alignment"
      logoPosition: "Justering av logotyp",
      // [Auto-translated] "Survey title font"
      surveyTitle: "Teckensnitt för undersökningens titel",
      // [Auto-translated] "Survey description font"
      surveyDescription: "Teckensnitt för undersökningsbeskrivning",
      // [Auto-translated] "Survey title font"
      headerTitle: "Teckensnitt för undersökningens titel",
      // [Auto-translated] "Survey description font"
      headerDescription: "Teckensnitt för undersökningsbeskrivning",
      // [Auto-translated] "Content area width"
      inheritWidthFrom: "Bredd på innehållsområdet",
      // [Auto-translated] "Text width"
      textAreaWidth: "Textens bredd",
      // [Auto-translated] "Background color"
      backgroundColorSwitch: "Bakgrundsfärg",
      // [Auto-translated] "Background image"
      backgroundImage: "Bakgrundsbild",
      // [Auto-translated] "Opacity"
      backgroundImageOpacity: "Ogenomskinlighet",
      // [Auto-translated] "Overlap"
      overlapEnabled: "Överlappa",
      // [Auto-translated] "Logo alignment"
      logoPositionX: "Justering av logotyp",
      // [Auto-translated] "Survey title alignment"
      titlePositionX: "Justering av undersökningstitel",
      // [Auto-translated] "Survey description alignment"
      descriptionPositionX: "Justering av undersökningsbeskrivning"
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
    selected: "Vald",
    // [Auto-translated] "Unselected"
    unselected: "Omarkerade",
    // [Auto-translated] "decimal"
    decimal: "decimal",
    // [Auto-translated] "currency"
    currency: "valuta",
    // [Auto-translated] "percent"
    percent: "procent",
    // "First panel is expanded"
    firstExpanded: "firstExpanded",
    // "Hide question numbers"
    off: "off",
    // "List"
    list: "list",
    // [Auto-translated] "Carousel"
    carousel: "Karusell",
    // [Auto-translated] "Tabs"
    tab: "Flikar",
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
    right: "Höger",
    // [Auto-translated] "Center"
    center: "Centrum",
    // [Auto-translated] "Left and right"
    leftRight: "Vänster och höger",
    // [Auto-translated] "Middle"
    middle: "Mitt",
    // [Auto-translated] "color"
    color: "färg",
    // [Auto-translated] "date"
    date: "datum",
    // [Auto-translated] "datetime"
    datetime: "datetime",
    // [Auto-translated] "datetime-local"
    "datetime-local": "datetime-lokal",
    // [Auto-translated] "email"
    email: "E-post",
    // [Auto-translated] "month"
    month: "månad",
    // [Auto-translated] "number"
    number: "nummer",
    // [Auto-translated] "password"
    password: "lösenord",
    // [Auto-translated] "range"
    range: "sortiment",
    // [Auto-translated] "tel"
    tel: "Tel",
    // "text"
    text: "Text",
    // [Auto-translated] "time"
    time: "Tid",
    // [Auto-translated] "url"
    url: "URL",
    // [Auto-translated] "week"
    week: "vecka",
    // "Hidden"
    hidden: "hidden",
    // [Auto-translated] "Contain"
    contain: "Innehålla",
    // [Auto-translated] "Cover"
    cover: "Täcka",
    // [Auto-translated] "Fill"
    fill: "Fylla",
    // [Auto-translated] "Next"
    next: "Nästa",
    // [Auto-translated] "Last"
    last: "Sist",
    // "Upon survey completion"
    onComplete: "onComplete",
    // "When question gets hidden"
    onHidden: "onHidden",
    // [Auto-translated] "When question or its panel/page gets hidden"
    onHiddenContainer: "När frågan eller dess panel/sida döljs",
    clearInvisibleValues: {
      // [Auto-translated] "Never"
      none: "Aldrig"
    },
    clearIfInvisible: {
      // [Auto-translated] "Never"
      none: "Aldrig"
    },
    readOnlyMode: {
      // [Auto-translated] "Read-only"
      readonly: "Skrivbart",
      // [Auto-translated] "View"
      view: "Vy"
    },
    // [Auto-translated] "Radio buttons"
    radio: "Radioknappar",
    inputType: {
      // [Auto-translated] "Color"
      color: "Färg",
      // [Auto-translated] "Date"
      date: "Datum",
      // [Auto-translated] "Date and Time"
      "datetime-local": "Datum och tid",
      // [Auto-translated] "Email"
      email: "E-post",
      // [Auto-translated] "Month"
      month: "Månad",
      // [Auto-translated] "Number"
      number: "Nummer",
      // [Auto-translated] "Password"
      password: "Lösenord",
      // [Auto-translated] "Range"
      range: "Sortiment",
      // [Auto-translated] "Phone Number"
      tel: "Telefonnummer",
      // [Auto-translated] "Text"
      text: "Text",
      // [Auto-translated] "Time"
      time: "Tid",
      // [Auto-translated] "URL"
      url: "URL",
      // [Auto-translated] "Week"
      week: "Vecka"
    },
    sliderType: {
      // [Auto-translated] "Single-Value"
      single: "Enkelt värde",
      // [Auto-translated] "Range"
      range: "Sortiment"
    },
    tooltipVisibility: {
      // [Auto-translated] "Auto"
      auto: "Bil",
      // [Auto-translated] "Always"
      always: "Alltid",
      // [Auto-translated] "Never"
      never: "Aldrig"
    },
    notificationType: {
      // [Auto-translated] "Error"
      error: "Fel",
      // [Auto-translated] "Warning"
      warning: "Varning",
      // [Auto-translated] "Informational"
      info: "Informativt"
    },
    cameraFacingMode: {
      // [Auto-translated] "Front"
      user: "Front",
      // [Auto-translated] "Rear"
      environment: "Bakre"
    },
    acceptedCategories: {
      // [Auto-translated] "Images"
      image: "Bilder",
      // [Auto-translated] "Videos"
      video: "Videor",
      // [Auto-translated] "Audio"
      audio: "Ljud",
      // [Auto-translated] "Documents"
      document: "Dokument",
      // [Auto-translated] "Archives"
      archive: "Arkiv",
      // [Auto-translated] "Custom"
      custom: "Sed"
    },
    autocomplete: {
      // [Auto-translated] "Full Name"
      name: "Fullständigt namn",
      // [Auto-translated] "Prefix"
      "honorific-prefix": "Prefix",
      // [Auto-translated] "First Name"
      "given-name": "Förnamn",
      // [Auto-translated] "Middle Name"
      "additional-name": "Mellannamn",
      // [Auto-translated] "Last Name"
      "family-name": "Efternamn",
      // [Auto-translated] "Suffix"
      "honorific-suffix": "Suffix",
      // [Auto-translated] "Nickname"
      nickname: "Smeknamn",
      // [Auto-translated] "Job Title"
      "organization-title": "Befattning",
      // [Auto-translated] "User Name"
      username: "Användarnamn",
      // [Auto-translated] "New Password"
      "new-password": "Nytt lösenord",
      // [Auto-translated] "Current Password"
      "current-password": "Aktuellt lösenord",
      // [Auto-translated] "Organization Name"
      organization: "Organisationens namn",
      // [Auto-translated] "Full Street Address"
      "street-address": "Fullständig gatuadress",
      // [Auto-translated] "Address Line 1"
      "address-line1": "Adress, rad 1",
      // [Auto-translated] "Address Line 2"
      "address-line2": "Adress Rad 2",
      // [Auto-translated] "Address Line 3"
      "address-line3": "Adress: Rad 3",
      // [Auto-translated] "Level 4 Address"
      "address-level4": "Nivå 4 Adress",
      // [Auto-translated] "Level 3 Address"
      "address-level3": "Nivå 3 Adress",
      // [Auto-translated] "Level 2 Address"
      "address-level2": "Nivå 2 Adress",
      // [Auto-translated] "Level 1 Address"
      "address-level1": "Nivå 1 Adress",
      // [Auto-translated] "Country Code"
      country: "Landskod",
      // [Auto-translated] "Country Name"
      "country-name": "Landets namn",
      // [Auto-translated] "Postal Code"
      "postal-code": "Postnummer",
      // [Auto-translated] "Cardholder Name"
      "cc-name": "Kortinnehavarens namn",
      // [Auto-translated] "Cardholder First Name"
      "cc-given-name": "Kortinnehavarens förnamn",
      // [Auto-translated] "Cardholder Middle Name"
      "cc-additional-name": "Kortinnehavarens mellannamn",
      // [Auto-translated] "Cardholder Last Name"
      "cc-family-name": "Kortinnehavarens efternamn",
      // [Auto-translated] "Credit Card Number"
      "cc-number": "Kreditkortsnummer",
      // [Auto-translated] "Expiration Date"
      "cc-exp": "Utgångsdatum",
      // [Auto-translated] "Expiration Month"
      "cc-exp-month": "Förfallomånad",
      // [Auto-translated] "Expiration Year"
      "cc-exp-year": "Utgångsdatum",
      // [Auto-translated] "Card Security Code"
      "cc-csc": "Kortets säkerhetskod",
      // [Auto-translated] "Credit Card Type"
      "cc-type": "Typ av kreditkort",
      // [Auto-translated] "Transaction Currency"
      "transaction-currency": "Transaktionsvalutan",
      // [Auto-translated] "Transaction Amount"
      "transaction-amount": "Transaktionens belopp",
      // [Auto-translated] "Preferred Language"
      language: "Önskat språk",
      // [Auto-translated] "Birthday"
      bday: "Födelsedag",
      // [Auto-translated] "Birthday Day"
      "bday-day": "Födelsedag",
      // [Auto-translated] "Birthday Month"
      "bday-month": "Födelsedag Månad",
      // [Auto-translated] "Birthday Year"
      "bday-year": "Födelsedag År",
      // [Auto-translated] "Gender"
      sex: "Genus",
      // [Auto-translated] "Website URL"
      url: "Webbadress",
      // [Auto-translated] "Profile Photo"
      photo: "Profilbild",
      // [Auto-translated] "Telephone Number"
      tel: "Telefonnummer",
      // [Auto-translated] "Country Code for Phone"
      "tel-country-code": "Landskod för telefon",
      // [Auto-translated] "National Telephone Number"
      "tel-national": "Nationellt telefonnummer",
      // [Auto-translated] "Area Code"
      "tel-area-code": "Riktnummer",
      // [Auto-translated] "Local Phone Number"
      "tel-local": "Lokalt telefonnummer",
      // [Auto-translated] "Local Phone Prefix"
      "tel-local-prefix": "Prefix för lokal telefon",
      // [Auto-translated] "Local Phone Suffix"
      "tel-local-suffix": "Suffix för lokal telefon",
      // [Auto-translated] "Phone Extension"
      "tel-extension": "Telefonanknytning",
      // [Auto-translated] "Email Address"
      email: "E-postadress",
      // [Auto-translated] "Instant Messaging Protocol"
      impp: "Protokoll för snabbmeddelanden"
    },
    maskType: {
      // [Auto-translated] "None"
      none: "Ingen",
      // [Auto-translated] "Pattern"
      pattern: "Mönster",
      // [Auto-translated] "Numeric"
      numeric: "Numerisk",
      // [Auto-translated] "Date and Time"
      datetime: "Datum och tid",
      // [Auto-translated] "Currency"
      currency: "Valuta"
    },
    inputTextAlignment: {
      // [Auto-translated] "Auto"
      auto: "Automatisk",
      // [Auto-translated] "Left"
      left: "Vänster",
      // [Auto-translated] "Right"
      right: "Höger"
    },
    // "All"
    all: "Alla",
    // "Page"
    page: "Sidan",
    // "Survey"
    survey: "Enkät",
    // "When switching to the next page"
    onNextPage: "På nästa sida",
    // "After an answer is changed"
    onValueChanged: "På värdeförändring",
    questionsOnPageMode: {
      // [Auto-translated] "Original structure"
      standard: "Ursprunglig struktur",
      // [Auto-translated] "Show all questions on one page"
      singlePage: "Visa alla frågor på en sida",
      // [Auto-translated] "Show single question per page"
      questionPerPage: "Visa en fråga per sida",
      // [Auto-translated] "Show single input field per page"
      inputPerPage: "Visa ett enskilt inmatningsfält per sida"
    },
    // [Auto-translated] "Show all questions"
    allQuestions: "Visa alla frågor",
    // [Auto-translated] "Show answered questions only"
    answeredQuestions: "Visa endast besvarade frågor",
    // [Auto-translated] "Completed pages"
    pages: "Avslutade sidor",
    // [Auto-translated] "Answered questions"
    questions: "Besvarade frågor",
    // [Auto-translated] "Answered required questions"
    requiredQuestions: "Besvarade obligatoriska frågor",
    // [Auto-translated] "Valid answers"
    correctQuestions: "Giltiga svar",
    // [Auto-translated] "Completed pages (button UI)"
    buttons: "Slutförda sidor (knappgränssnitt)",
    // [Auto-translated] "Under the input field"
    underInput: "Under inmatningsfältet",
    // [Auto-translated] "Under the question title"
    underTitle: "Under frågans titel",
    // [Auto-translated] "On lost focus"
    onBlur: "Om tappat fokus",
    // [Auto-translated] "While typing"
    onTyping: "Medan du skriver",
    // [Auto-translated] "Under the row"
    underRow: "Under raden",
    // [Auto-translated] "Under the row, display one section only"
    underRowSingle: "Under raden visas endast ett avsnitt",
    // "Auto"
    auto: "Automatisk",
    // [Auto-translated] "Always"
    always: "Alltid",
    timerInfoMode: {
      // "Both"
      combined: "Båda"
    },
    addRowButtonLocation: {
      // [Auto-translated] "Based on matrix layout"
      default: "Baserat på matrislayout"
    },
    panelsState: {
      // [Auto-translated] "Locked"
      default: "Låst",
      // [Auto-translated] "Collapse all"
      collapsed: "Komprimera alla",
      // [Auto-translated] "Expand all"
      expanded: "Expandera alla",
      // [Auto-translated] "First expanded"
      firstExpanded: "Först utökad"
    },
    widthMode: {
      // [Auto-translated] "Static"
      static: "Statisk",
      // [Auto-translated] "Responsive"
      responsive: "Responsiv"
    },
    contentMode: {
      // [Auto-translated] "Image"
      image: "Bild",
      // [Auto-translated] "Video"
      video: "Video",
      // [Auto-translated] "YouTube"
      youtube: "YouTube"
    },
    displayMode: {
      // [Auto-translated] "Buttons"
      buttons: "Knappar",
      // [Auto-translated] "Dropdown"
      dropdown: "Rullgardinsmeny",
      // [Auto-translated] "Segmented toggle"
      segmented: "Segmenterad växling",
      // [Auto-translated] "Radio buttons"
      radio: "Radioknappar",
      // [Auto-translated] "Checkbox"
      checkbox: "Kryssruta",
      // [Auto-translated] "Switch"
      switch: "Switch",
      // [Auto-translated] "Custom"
      custom: "Sedvänja"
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
      colored: "Färgad"
    },
    autoGenerate: {
      // [Auto-translated] "Auto-generate"
      "true": "Generera automatiskt",
      // [Auto-translated] "Manual"
      "false": "Handbok"
    },
    rateType: {
      // [Auto-translated] "Labels"
      labels: "Etiketter",
      // [Auto-translated] "Stars"
      stars: "Stjärnor",
      // [Auto-translated] "Smileys"
      smileys: "Smileys"
    },
    state: {
      // [Auto-translated] "Locked"
      default: "Låst"
    },
    showQuestionNumbers: {
      // [Auto-translated] "Auto-numbering"
      default: "Automatisk numrering",
      // [Auto-translated] "Auto-numbering"
      on: "Automatisk numrering",
      // [Auto-translated] "Reset on each page"
      onPage: "Återställ på varje sida",
      // [Auto-translated] "Reset on each panel"
      onpanel: "Återställ på varje panel",
      // [Auto-translated] "Recursive numbering"
      recursive: "Rekursiv numrering",
      // [Auto-translated] "No numbering"
      off: "Ingen numrering"
    },
    descriptionLocation: {
      // [Auto-translated] "Under the question title"
      underTitle: "Under frågans rubrik",
      // [Auto-translated] "Under the input field"
      underInput: "Under inmatningsfältet"
    },
    selectToRankAreasLayout: {
      // [Auto-translated] "Next to choices"
      horizontal: "Bredvid alternativ",
      // [Auto-translated] "Above choices"
      vertical: "Ovanstående val"
    },
    displayStyle: {
      // [Auto-translated] "Decimal"
      decimal: "Decimal",
      // [Auto-translated] "Currency"
      currency: "Valuta",
      // [Auto-translated] "Percentage"
      percent: "Procent",
      // [Auto-translated] "Date"
      date: "Datum"
    },
    totalDisplayStyle: {
      // [Auto-translated] "Decimal"
      decimal: "Decimal",
      // [Auto-translated] "Currency"
      currency: "Valuta",
      // [Auto-translated] "Percentage"
      percent: "Procent",
      // [Auto-translated] "Date"
      date: "Datum"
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
      bottom: "Botten",
      // [Auto-translated] "Top and bottom"
      topbottom: "Topp och botten",
      // [Auto-translated] "Above the header"
      aboveheader: "Ovanför sidhuvudet",
      // [Auto-translated] "Below the header"
      belowheader: "Nedanför sidhuvudet",
      // [Auto-translated] "Hidden"
      off: "Dold"
    },
    progressBarNavigationTextLocation: {
      // [Auto-translated] "Inline"
      inline: "Inline"
    },
    // [Auto-translated] "Sum"
    sum: "Summa",
    // [Auto-translated] "Count"
    count: "Räkna",
    // [Auto-translated] "Min"
    min: "Min",
    // [Auto-translated] "Max"
    max: "Max",
    // [Auto-translated] "Avg"
    avg: "Avg",
    searchMode: {
      // [Auto-translated] "Contains"
      contains: "Innehåller",
      // [Auto-translated] "Starts with"
      startsWith: "Börjar med"
    },
    backgroundImageFit: {
      // [Auto-translated] "Auto"
      auto: "Automatisk",
      // [Auto-translated] "Cover"
      cover: "Täcka",
      // [Auto-translated] "Contain"
      contain: "Innehålla",
      // [Auto-translated] "Stretch"
      fill: "Tänja",
      // [Auto-translated] "Tile"
      tile: "Kakel"
    },
    backgroundImageAttachment: {
      // [Auto-translated] "Fixed"
      fixed: "Fast",
      // [Auto-translated] "Scroll"
      scroll: "Rulla"
    },
    headerView: {
      // [Auto-translated] "Basic"
      basic: "Grundläggande",
      // [Auto-translated] "Advanced"
      advanced: "Avancerad"
    },
    inheritWidthFrom: {
      // [Auto-translated] "Same as survey"
      survey: "Samma som enkät",
      // [Auto-translated] "Same as container"
      container: "Samma som behållare"
    },
    backgroundColorSwitch: {
      // [Auto-translated] "None"
      none: "Ingen",
      // [Auto-translated] "Accent color"
      accentColor: "Accentfärg",
      // [Auto-translated] "Custom"
      custom: "Sed"
    },
    colorPalette: {
      // [Auto-translated] "Light"
      light: "Ljus",
      // [Auto-translated] "Dark"
      dark: "Mörk"
    },
    isPanelless: {
      // [Auto-translated] "Default"
      "false": "Standard",
      // [Auto-translated] "Without Panels"
      "true": "Utan paneler"
    },
    progressBarInheritWidthFrom: {
      // [Auto-translated] "Same as survey"
      survey: "Samma som undersökning",
      // [Auto-translated] "Same as container"
      container: "Samma som behållare"
    },
    toolbarVisibility: {
      // [Auto-translated] "Always"
      always: "Alltid",
      // [Auto-translated] "When the editor has focus"
      onFocus: "När redigeraren har fokus",
      // [Auto-translated] "When text is selected"
      onTextSelection: "När text är markerad",
      // [Auto-translated] "Never (keyboard shortcuts only)"
      never: "Aldrig (endast tangentbordsgenvägar)"
    },
    showKeyboardHints: {
      // [Auto-translated] "Inherit"
      auto: "Ärva",
      // [Auto-translated] "Hide"
      "false": "Göm dig",
      // [Auto-translated] "Show"
      "true": "Show"
    }
  },
  // Regions of the "Regional Formats" category. Unlike survey languages, a region can be
  regionLocales: {
    // [Auto-translated] "Arabic"
    ar: "Arabiska",
    // [Auto-translated] "Bulgarian"
    bg: "Bulgariska",
    // [Auto-translated] "Catalan"
    ca: "Katalanska",
    // [Auto-translated] "Czech"
    cs: "Tjeckiska",
    // [Auto-translated] "Welsh"
    cy: "Wales",
    // [Auto-translated] "Danish"
    da: "Dansk",
    // [Auto-translated] "German"
    de: "Tyska",
    // [Auto-translated] "Greek"
    el: "Grekiska",
    // [Auto-translated] "English"
    en: "Engelska",
    // [Auto-translated] "English (Australia)"
    "en-AU": "Engelska (Australien)",
    // [Auto-translated] "English (Canada)"
    "en-CA": "Engelska (Kanada)",
    // [Auto-translated] "English (United Kingdom)"
    "en-GB": "Engelska (Storbritannien)",
    // [Auto-translated] "English (Ireland)"
    "en-IE": "Engelska (Irland)",
    // [Auto-translated] "English (India)"
    "en-IN": "Engelska (Indien)",
    // [Auto-translated] "English (New Zealand)"
    "en-NZ": "Engelska (Nya Zeeland)",
    // [Auto-translated] "English (South Africa)"
    "en-ZA": "Engelska (Sydafrika)",
    // [Auto-translated] "Spanish"
    es: "Spanska",
    // [Auto-translated] "Estonian"
    et: "Estniska",
    // [Auto-translated] "Basque"
    eu: "Baskiska",
    // [Auto-translated] "Persian"
    fa: "Persiska",
    // [Auto-translated] "Finnish"
    fi: "Finska",
    // [Auto-translated] "Filipino"
    fil: "Filipino",
    // [Auto-translated] "French"
    fr: "Franska",
    // [Auto-translated] "French (Canada)"
    "fr-CA": "Franska (Kanada)",
    // [Auto-translated] "French (Switzerland)"
    "fr-CH": "Franska (Schweiz)",
    // [Auto-translated] "Hebrew"
    he: "Hebreiska",
    // [Auto-translated] "Hindi"
    hi: "Hindi",
    // [Auto-translated] "Croatian"
    hr: "Kroatisk",
    // [Auto-translated] "Haitian Creole"
    ht: "Haitisk kreol",
    // [Auto-translated] "Hungarian"
    hu: "Ungerskt",
    // [Auto-translated] "Indonesian"
    id: "Indonesiska",
    // [Auto-translated] "Icelandic"
    is: "Isländska",
    // [Auto-translated] "Italian"
    it: "Italienska",
    // [Auto-translated] "Japanese"
    ja: "Japanska",
    // [Auto-translated] "Georgian"
    ka: "Georgisk",
    // [Auto-translated] "Kazakh"
    kk: "Kazakisk",
    // [Auto-translated] "Korean"
    ko: "Koreanska",
    // [Auto-translated] "Lithuanian"
    lt: "Litauiska",
    // [Auto-translated] "Latvian"
    lv: "Lettiska",
    // [Auto-translated] "Macedonian"
    mk: "Makedonska",
    // [Auto-translated] "Burmese"
    mm: "Burmesiska",
    // [Auto-translated] "Malay"
    ms: "Malajiska",
    // [Auto-translated] "Dutch"
    nl: "Nederländska",
    // [Auto-translated] "Dutch (Belgium)"
    "nl-BE": "Dutch (Belgien)",
    // [Auto-translated] "Norwegian"
    no: "Norska",
    // [Auto-translated] "Polish"
    pl: "Polska",
    // [Auto-translated] "Portuguese"
    pt: "Portugisiska",
    // [Auto-translated] "Portuguese (Brazil)"
    "pt-BR": "Portugisiska (Brasilien)",
    // [Auto-translated] "Romanian"
    ro: "Rumänska",
    // [Auto-translated] "Russian"
    ru: "Ryska",
    // [Auto-translated] "Slovak"
    sk: "Slovakiska",
    // [Auto-translated] "Slovenian"
    sl: "Slovenska",
    // [Auto-translated] "Serbian"
    sr: "Serbiska",
    // [Auto-translated] "Swedish"
    sv: "Svenska",
    // [Auto-translated] "Swahili"
    sw: "Swahili",
    // [Auto-translated] "Telugu"
    tel: "Telugu",
    // [Auto-translated] "Tajik"
    tg: "Tadzjikiska",
    // [Auto-translated] "Thai"
    th: "Thai",
    // [Auto-translated] "Turkish"
    tr: "Turkiska",
    // [Auto-translated] "Ukrainian"
    uk: "Ukrainska",
    // [Auto-translated] "Urdu"
    ur: "Urdu",
    // [Auto-translated] "Vietnamese"
    vi: "Vietnameser",
    // [Auto-translated] "Chinese"
    zh: "Kinesiska",
    // [Auto-translated] "Chinese (Simplified)"
    "zh-CN": "Kinesiska (förenklat)",
    // [Auto-translated] "Chinese (Traditional)"
    "zh-TW": "Kinesisk (traditionell)"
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
    anyof: "Någon av",
    // [Auto-translated] "None of"
    noneof: "Inget av",
    // [Auto-translated] "All of"
    allof: "Alla",
    // "Greater than"
    greater: "greater",
    // "Less than"
    less: "less",
    // "Greater than or equal to"
    greaterorequal: "greater or equals",
    // "Less than or equal to"
    lessorequal: "less or equals",
    // [Auto-translated] "and"
    and: "och",
    // [Auto-translated] "or"
    or: "eller"
  },
  // Preview (Survey)
  ts: {
    // "Select the page to test it"
    selectPage: "Välj sida för att testa den:",
    // "Show invisible elements"
    showInvisibleElements: "Visa osynliga element",
    // [Auto-translated] "Hide invisible elements"
    hideInvisibleElements: "Dölj osynliga element",
    // [Auto-translated] "Previous"
    prevPage: "Föregående",
    // [Auto-translated] "Next"
    nextPage: "Nästa"
  },
  validators: {
    // "Answer count"
    answercountvalidator: "answer count",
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
    completetrigger: "Enkät slutförd",
    // "Set answer"
    setvaluetrigger: "Sätt värde",
    // "Copy answer"
    copyvaluetrigger: "Kopiera värde",
    // [Auto-translated] "Skip to question"
    skiptrigger: "Hoppa till fråga",
    // "Run expression"
    runexpressiontrigger: "Kör uttryck",
    // "change visibility (deprecated)"
    visibletrigger: "Ändra synlighet"
  },
  peplaceholder: {
    regionalformat: {
      // [Auto-translated] "Same as survey language"
      locale: "Samma som undersökningsspråk"
    },
    patternmask: {
      // [Auto-translated] "Ex.: +1(999)-999-99-99"
      pattern: "Ex.: +1(999)-999-99-99"
    },
    datetimemask: {
      // "Ex.: mm/dd/yyyy HH:MM:ss"
      pattern: "Ex.: mm/dd/åååå"
    },
    panelbase: {
      // [Auto-translated] "Ex.: 200px"
      questionTitleWidth: "Ex.: 200px"
    },
    panellayoutcolumn: {
      // [Auto-translated] "Ex.: 30%"
      effectiveWidth: "Exempel: 30 %",
      // [Auto-translated] "Ex.: 200px"
      questionTitleWidth: "Exempel: 200px"
    }
  },
  pehelp: {
    panel: {
      // "A panel ID that is not visible to respondents."
      name: "Ett panel-ID som inte är synligt för svarande.",
      // [Auto-translated] "Type a panel subtitle."
      description: "Skriv en underrubrik för panelen.",
      // "Use the magic wand icon to set a conditional rule that determines panel visibility."
      visibleIf: "Använd trollstavsikonen för att ställa in en villkorsregel som bestämmer panelens synlighet.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the panel."
      enableIf: "Använd trollstavsikonen för att ställa in en villkorsregel som inaktiverar det skrivskyddade läget för panelen.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "Använd trollstavsikonen för att ställa in en villkorsregel som förhindrar att undersökningen skickas in om inte minst en kapslad fråga har ett svar.",
      // [Auto-translated] "Applies to all questions within this panel. When set to \"Hidden\", it also hides question descriptions. If you want to override this setting, define title alignment rules for individual questions. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default). "
      questionTitleLocation: "Gäller för alla frågor i den här panelen. När den är inställd på \"Dold\" döljer den också frågebeskrivningar. Om du vill åsidosätta den här inställningen definierar du regler för titeljustering för enskilda frågor. Alternativet \"Ärv\" tillämpar inställningen på sidnivå (om den är inställd) eller på undersökningsnivå (\"Överst\" som standard). ",
      // [Auto-translated] "Sets consistent width for question titles when they are aligned to the left of their question boxes. Accepts CSS values (px, %, in, pt, etc.)."
      questionTitleWidth: "Anger konsekvent bredd för frågerubriker när de är justerade till vänster om frågerutorna. Accepterar CSS-värden (px, %, in, pt, etc.).",
      // "Sets the location of an error message in relation to all questions within the panel. The \"Inherit\" option applies the page-level (if set) or survey-level setting."
      questionErrorLocation: "Anger platsen för ett felmeddelande i förhållande till alla frågor i panelen. Alternativet \"Ärv\" tillämpar inställningen på sidnivå (om den är inställd) eller på undersökningsnivå.",
      // [Auto-translated] "Keeps the original order of questions or randomizes them. The \"Inherit\" option applies the page-level (if set) or survey-level setting."
      questionOrder: "Behåller den ursprungliga ordningen på frågorna eller slumpar dem. Alternativet \"Ärv\" tillämpar inställningen på sidnivå (om den är inställd) eller på undersökningsnivå.",
      // "Repositions the panel to the end of a selected page."
      page: "Flyttar panelen till slutet av en markerad sida.",
      // [Auto-translated] "Adds space or margin between the panel content and the left border of the panel box."
      innerIndent: "Lägger till utrymme eller marginal mellan panelinnehållet och panelrutans vänstra kant.",
      // "Unselect to display the panel in one line with the previous question or panel. The setting doesn't apply if the panel is the first element in your form."
      startWithNewLine: "Avmarkera om du vill visa panelen på en rad med föregående fråga eller panel. Inställningen gäller inte om panelen är det första elementet i formuläret.",
      // "Choose from: \"Expanded\" - the panel is displayed in full and can be collapsed; \"Collapsed\" - the panel displays only the title and description and can be expanded; \"Locked\" - the panel is displayed in full and cannot be collapsed."
      state: "Välj mellan: \"Expanderad\" - panelen visas i sin helhet och kan fällas ihop; \"Komprimerad\" - panelen visar endast titel och beskrivning och kan expanderas; \"Låst\" - panelen visas i sin helhet och kan inte fällas ihop.",
      // [Auto-translated] "Sets the width of the panel in proportion to other survey elements in the same line. Accepts CSS values (px, %, in, pt, etc.)."
      width: "Ställer in panelens bredd i proportion till andra mätelement på samma linje. Accepterar CSS-värden (px, %, in, pt, etc.).",
      // [Auto-translated] "Assigns numbers to questions nested within this panel."
      showQuestionNumbers: "Tilldelar nummer till frågor som är kapslade i den här panelen.",
      // [Auto-translated] "Specifies how many columns this panel spans within the grid layout."
      effectiveColSpan: "Anger hur många kolumner den här panelen sträcker sig över i rutnätslayouten.",
      // [Auto-translated] "This table lets you configure each grid column within the panel. It automatically sets the width percentage for each column based on the maximum number of elements in a row. To customize the grid layout, manually adjust these values and define the title width for all questions in each column."
      gridLayoutColumns: "I den här tabellen kan du konfigurera varje rutnätskolumn i panelen. Den ställer automatiskt in breddprocenten för varje kolumn baserat på det maximala antalet element i en rad. Om du vill anpassa rutnätslayouten justerar du dessa värden manuellt och definierar rubrikbredden för alla frågor i varje kolumn.",
      // [Auto-translated] "Specifies how questions inside this panel appear when they are read-only. \"Read-Only\" displays the questions with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the parent panel, page, or survey (\"Read-Only\" by default)."
      readOnlyMode: "Specificerar hur frågor i denna panel visas när de är skrivskyddade. \"Skrivskyddad\" visar frågorna med deras vanliga inmatningskontroller, men inaktiverade för redigering. \"Visa\" visar svaren som text eller andra icke-interaktiva element. \"Inherit\" använder läget som är inställt för föräldrapanelen, sidan eller undersökningen (\"Skrivskyddad\" som standard)."
    },
    paneldynamic: {
      // "A panel ID that is not visible to respondents."
      name: "Ett panel-ID som inte är synligt för svarande.",
      // "Type a panel subtitle."
      description: "Skriv en panelundertext.",
      // "Use the magic wand icon to set a conditional rule that determines panel visibility."
      visibleIf: "Använd trollstavsikonen för att ställa in en villkorsregel som bestämmer panelens synlighet.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the panel."
      enableIf: "Använd trollstavsikonen för att ställa in en villkorsregel som inaktiverar det skrivskyddade läget för panelen.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "Använd trollstavsikonen för att ställa in en villkorsregel som förhindrar att undersökningen skickas in om inte minst en kapslad fråga har ett svar.",
      // "Applies to all questions within this dynamic panel. If you want to override this setting, define title alignment rules for individual questions. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default)."
      templateQuestionTitleLocation: "Gäller alla frågor i den här panelen. Om du vill åsidosätta den här inställningen definierar du regler för rubrikjustering för enskilda frågor. Alternativet \"Ärv\" tillämpar inställningen på sidnivå (om den är inställd) eller på undersökningsnivå (\"Topp\" som standard).",
      // "Sets consistent width for question titles when they are aligned to the left of their question boxes. Accepts CSS values (px, %, in, pt, etc.)."
      templateQuestionTitleWidth: "Ställer in konsekvent bredd för frågetitlar när de är justerade till vänster om sina frågerutor. Accepterar CSS-värden (px, %, in, pt, etc.).",
      // "Sets the location of an error message in relation to a question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default)."
      templateErrorLocation: "Anger platsen för ett felmeddelande i förhållande till en fråga med ogiltiga indata. Välj mellan: \"Överst\" - en feltext placeras högst upp i frågerutan; \"Nederst\" - en feltext placeras längst ner i frågerutan. Alternativet \"Ärv\" tillämpar inställningen på sidnivå (om den är inställd) eller på undersökningsnivå (\"Topp\" som standard).",
      // "Sets the location of an error message in relation to all questions within the panel. The \"Inherit\" option applies the page-level (if set) or survey-level setting."
      errorLocation: "Anger platsen för ett felmeddelande i förhållande till alla frågor i panelen. Alternativet \"Ärv\" tillämpar inställningen på sidnivå (om den är inställd) eller på undersökningsnivå.",
      // "Repositions the panel to the end of a selected page."
      page: "Flyttar panelen till slutet av en markerad sida.",
      // [Auto-translated] "Adds space or margin between the panel content and the left border of the panel box."
      indent: "Lägger till utrymme eller marginal mellan panelinnehållet och panelrutans vänstra kant.",
      // "Unselect to display the panel in one line with the previous question or panel. The setting doesn't apply if the panel is the first element in your form."
      startWithNewLine: "Avmarkera om du vill visa panelen på en rad med föregående fråga eller panel. Inställningen gäller inte om panelen är det första elementet i formuläret.",
      // "Choose from: \"Expanded\" - the panel is displayed in full and can be collapsed; \"Collapsed\" - the panel displays only the title and description and can be expanded; \"Locked\" - the panel is displayed in full and cannot be collapsed."
      state: "Välj mellan: \"Expanderad\" - panelen visas i sin helhet och kan fällas ihop; \"Komprimerad\" - panelen visar endast titel och beskrivning och kan expanderas; \"Låst\" - panelen visas i sin helhet och kan inte fällas ihop.",
      // "Sets the width of the panel in proportion to other survey elements in the same line. Accepts CSS values (px, %, in, pt, etc.)."
      width: "Ställer in panelens bredd i proportion till andra undersökningselement på samma rad. Accepterar CSS-värden (px, %, in, pt, etc.).",
      // "Type in a template for entry titles. Use {panelIndex} for the entry's general position and {visiblePanelIndex} for its order among visible entries. Insert these placeholders into the pattern to add automatic numbering."
      templateTitle: "Skriv in en mall för dynamiska panelrubriker. Använd {panelIndex} för panelens allmänna position och {visiblePanelIndex} för dess ordning bland de synliga panelerna. Infoga dessa platshållare i mönstret för att lägga till automatisk numrering.",
      // [Auto-translated] "A fallback text for entry titles that applies when the entry title pattern doesn't produce a meaningful value. Use {panelIndex} for the entry's general position and {visiblePanelIndex} for its order among visible entries."
      templateTitlePlaceholder: "En reservtext för posttitlar som gäller när posttitelmönstret inte ger ett meningsfullt värde. Använd {panelIndex} för postens allmänna position och {visiblePanelIndex} för dess ordning bland synliga poster.",
      // "Type in a template for tab titles. Use {panelIndex} for an entry's general position and {visiblePanelIndex} for its order among visible entries. Insert these placeholders into the pattern to add automatic numbering."
      templateTabTitle: "Skriv in en mall för flikrubriker. Använd {panelIndex} för en panels allmänna position och {visiblePanelIndex} för dess ordning bland synliga paneler. Infoga dessa platshållare i mönstret för att lägga till automatisk numrering.",
      // "A fallback text for tab titles that applies when the tab title pattern doesn't produce a meaningful value."
      tabTitlePlaceholder: "En reservtext för flikrubriker som gäller när flikrubrikmönstret inte ger ett meningsfullt värde.",
      // "This setting allows you to control the visibility of individual entries within the dynamic panel. Use the `{panel}` placeholder to reference the current entry in your expression."
      templateVisibleIf: "Med den här inställningen kan du styra synligheten för enskilda paneler i den dynamiska panelen. Använd platshållaren {panel} för att referera till den aktuella panelen i uttrycket.",
      // "This setting is automatically inherited by all questions within this dynamic panel. If you want to override this setting, define title alignment rules for individual questions. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default)."
      titleLocation: "Den här inställningen ärvs automatiskt av alla frågor i den här panelen. Om du vill åsidosätta den här inställningen definierar du regler för rubrikjustering för enskilda frågor. Alternativet \"Ärv\" tillämpar inställningen på sidnivå (om den är inställd) eller på undersökningsnivå (\"Topp\" som standard).",
      // "The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Under the panel title\" by default)."
      descriptionLocation: "Alternativet \"Ärv\" tillämpar inställningen på sidnivå (om den är inställd) eller på undersökningsnivå (\"Under panelrubriken\" som standard).",
      // "Defines the position of a newly added entry. By default, new entries are added to the end. Select \"Next\" to insert a new entry after the current one."
      newPanelPosition: "Definierar placeringen av en nyligen tillagd panel. Som standard läggs nya paneler till i slutet. Välj \"Nästa\" för att infoga en ny panel efter den nuvarande.",
      // [Auto-translated] "Duplicates answers from the last entry and assigns them to the next added entry."
      copyDefaultValueFromLastEntry: "Duplicerar svar från den senaste posten och tilldelar dem till nästa tillagda post.",
      // "Reference a question name to require a user to provide a unique response for this question in each entry."
      keyName: "Referera till ett frågenamn för att kräva att en användare anger ett unikt svar för den här frågan i varje panel.",
      // [Auto-translated] "Triggers a confirmation prompt before removing an entry."
      confirmDelete: "Utlöser en bekräftelseprompt innan en post tas bort.",
      // [Auto-translated] "Specify an expression that calculates the number of entries. This expression overrides the \"Initial number of entries\" setting and is reevaluated whenever the values it references change. The result is limited by the \"Minimum number of entries\" and \"Maximum number of entries\" settings. While this expression is set, respondents cannot add or remove entries manually."
      panelCountExpression: "Ange ett uttryck som beräknar antalet poster. Detta uttryck åsidosätter inställningen \"Initialt antal poster\" och omvärderas varje gång värdena det refererar till ändras. Resultatet begränsas av inställningarna \"Minsta antal poster\" och \"Maximalt antal poster\". Medan detta uttryck är inställt kan respondenter inte lägga till eller ta bort poster manuellt.",
      // [Auto-translated] "Specifies the number of entries displayed on each page of the panel. `0` disables pagination and displays all entries."
      pageSize: "Specificerar antalet poster som visas på varje sida i panelen. '0' inaktiverar paginering och visar alla poster.",
      // [Auto-translated] "Allows respondents to sort entries using the sort bar."
      allowSort: "Tillåter respondenter att sortera poster med hjälp av sorteringsfältet.",
      // [Auto-translated] "Defines the initial entry order. Respondents can change it if sorting is allowed. When sorting by multiple questions, each question sorts entries within the order established by the preceding question. Drag questions to change their priority."
      sortCriteria: "Definierar den initiala inmatningsordningen. Respondenter kan ändra den om sortering är tillåten. När man sorterar efter flera frågor sorterar varje fråga poster inom den ordning som fastställts av föregående fråga. Dra frågor för att ändra deras prioritet.",
      // [Auto-translated] "Assigns numbers to questions nested within the dynamic panel."
      showQuestionNumbers: "Tilldelar nummer till frågor som är kapslade i den dynamiska panelen."
    },
    matrixdynamic: {
      // [Auto-translated] "Allows respondents to sort rows by clicking column headers or using the sort bar."
      allowSort: "Tillåter respondenter att sortera rader genom att klicka på kolumnrubriker eller använda sorteringsfältet.",
      // [Auto-translated] "Defines the initial row order. Respondents can change it if sorting is allowed. When sorting by multiple columns, each column sorts rows within the order established by the preceding column. Drag columns to change their priority."
      sortCriteria: "Definierar den initiala radordningen. Respondenter kan ändra den om sortering är tillåten. När man sorterar efter flera kolumner sorterar varje kolumn rader inom den ordning som fastställts av föregående kolumn. Dra kolumner för att ändra deras prioritet.",
      // [Auto-translated] "\"Auto\" displays the sort bar only when the matrix has no sortable column headers: the headers are hidden, the matrix uses the mobile layout, or rows are transposed to columns. \"Always\" displays the sort bar even when sortable column headers are visible."
      showSortBar: "\"Auto\" visar sorteringsfältet endast när matrisen inte har några sorterbara kolumnrubriker: rubrikerna är dolda, matrisen använder den mobila layouten, eller rader transponeras till kolumner. \"Alltid\" visar sorteringsfältet även när sorterbara kolumnhuvuden är synliga.",
      // [Auto-translated] "Specify an expression that calculates the number of rows. This expression overrides the \"Initial number of rows\" setting and is reevaluated whenever the values it references change. The result is limited by the \"Minimum number of rows\" and \"Maximum number of rows\" settings. While this expression is set, respondents cannot add or remove rows manually."
      rowCountExpression: "Specificera ett uttryck som beräknar antalet rader. Detta uttryck åsidosätter inställningen \"Initialt antal rader\" och omvärderas när de värden det refererar till ändras. Resultatet begränsas av inställningarna \"Minsta antal rader\" och \"Maximalt antal rader\". Medan detta uttryck är satt kan respondenter inte lägga till eller ta bort rader manuellt.",
      // [Auto-translated] "Triggers a confirmation prompt before removing a row."
      confirmDelete: "Utlöser en bekräftelseprompt innan en rad tas bort.",
      // [Auto-translated] "Automatically expands the detail section when a new row is added to the matrix."
      detailPanelShowOnAdding: "Expanderar automatiskt detaljavsnittet när en ny rad läggs till i matrisen."
    },
    // [Auto-translated] "Specifies the number of rows displayed on each page of the matrix. `0` disables pagination and displays all rows."
    pageSize: "Specificerar antalet rader som visas på varje sida i matrisen. '0' inaktiverar paginering och visar alla rader.",
    // [Auto-translated] "Specifies how many fields a respondent can sort by at once."
    maxSortLevel: "Specificerar hur många fält en respondent kan sortera efter samtidigt.",
    // "Duplicates answers from the last row and assigns them to the next added dynamic row."
    copyDefaultValueFromLastEntry: "Duplicerar svar från den sista raden och tilldelar dem till nästa tillagda dynamiska rad.",
    // [Auto-translated] "This setting allows you to assign a default answer value based on an expression. The expression can include basic calculations - `{q1_id} + {q2_id}`, Boolean expressions, such as `{age} > 60`, and functions: `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc. The value determined by this expression serves as the initial default value that can be overridden by a respondent's manual input."
    defaultValueExpression: "Med den här inställningen kan du tilldela ett standardsvarsvärde baserat på ett uttryck. Uttrycket kan innehålla grundläggande beräkningar – {q1_id} + {q2_id}, booleska uttryck, till exempel {age} > 60 och funktioner: 'iif()', 'today()', 'age()', 'min()', 'max()', 'avg()' osv. Värdet som bestäms av detta uttryck fungerar som det initiala standardvärdet som kan åsidosättas av en svarandes manuella inmatning.",
    // "Use the magic wand icon to set a conditional rule that determines when a respondent's input is reset to the value based on the \"Default value expression\" or \"Set value expression\" or to the \"Default answer\" value (if either is set)."
    resetValueIf: "Använd trollstavsikonen för att ställa in en villkorsregel som avgör när en respondents inmatning återställs till värdet baserat på \"Standardvärdesuttryck\" eller \"Ange värdeuttryck\" eller till värdet \"Standardsvar\" (om något av dem är inställt).",
    // "Use the magic wand icon to set a conditional rule that determines when to run the \"Set value expression\" and dynamically assign the resulting value as a response."
    setValueIf: "Använd trollstavsikonen för att ställa in en villkorsregel som avgör när \"Ange värdeuttryck\" ska köras och dynamiskt tilldela det resulterande värdet som ett svar.",
    // "Specify an expression that defines the value to be set when the conditions in the \"Set value if\" rule are met. The expression can include basic calculations - `{q1_id} + {q2_id}`, Boolean expressions, such as `{age} > 60`, and functions: `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc. The value determined by this expression can be overridden by a respondent's manual input."
    setValueExpression: "Ange ett uttryck som definierar det värde som ska anges när villkoren i regeln \"Ange värde om\" uppfylls. Uttrycket kan innehålla grundläggande beräkningar – {q1_id} + {q2_id}, booleska uttryck, till exempel {age} > 60 och funktioner: 'iif()', 'today()', 'age()', 'min()', 'max()', 'avg()' osv. Värdet som bestäms av detta uttryck kan åsidosättas av en svarandes manuella inmatning.",
    // "Survey Creator allows you to manually adjust the inline widths of form elements to control the layout. If this doesn't produce the desired outcome, you can enable the grid layout, which structures form elements using a column-based system. To configure layout columns, select a page or panel and use the \"Question Settings\" → \"Grid columns\" table. To adjust how many columns a question spans, select it and set the desired value in the \"Layout\" → \"Column span\" field."
    gridLayoutEnabled: "Med Survey Creator kan du manuellt justera de infogade bredderna på formulärelement för att styra layouten. Om detta inte ger önskat resultat kan du aktivera rutnätslayouten, som strukturerar bildelement med hjälp av ett kolumnbaserat system. För att konfigurera layoutkolumner, välj en sida eller panel och använd tabellen \"Frågeinställningar\" → \"Rutnätskolumner\". För att justera hur många kolumner en fråga sträcker sig över, markera den och ställ in önskat värde i fältet \"Layout\" → \"Kolumnintervall\".",
    question: {
      // "A question ID that is not visible to respondents."
      name: "Ett fråge-ID som inte är synligt för svarande.",
      // "Type a question subtitle."
      description: "Skriv en underrubrik för frågan.",
      // "Use the magic wand icon to set a conditional rule that determines question visibility."
      visibleIf: "Använd trollstavsikonen för att ställa in en villkorsregel som avgör frågans synlighet.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the question."
      enableIf: "Använd trollstavsikonen för att ställa in en villkorsregel som inaktiverar det skrivskyddade läget för frågan.",
      // "Use the magic wand icon to set a conditional rule that prevents survey advancing or submission unless the question received an answer."
      requiredIf: "Använd trollstavsikonen för att ställa in en villkorsregel som förhindrar att undersökningen går vidare eller skickas in om inte frågan har fått ett svar.",
      // [Auto-translated] "Unselect to display the question in one line with the previous question or panel. The setting doesn't apply if the question is the first element in your form."
      startWithNewLine: "Avmarkera om du vill visa frågan på en rad med föregående fråga eller panel. Inställningen gäller inte om frågan är det första elementet i formuläret.",
      // "Repositions the question to the end of a selected page."
      page: "Flyttar frågan till slutet av en markerad sida.",
      // "Choose from: \"Expanded\" - the question box is displayed in full and can be collapsed; \"Collapsed\" - the question box displays only the title and description and can be expanded; \"Locked\" - the question box is displayed in full and cannot be collapsed."
      state: "Välj mellan: \"Expanderad\" - frågerutan visas i sin helhet och kan fällas ihop; \"Komprimerad\" - frågerutan visar endast titel och beskrivning och kan expanderas; \"Låst\" - frågerutan visas i sin helhet och kan inte fällas ihop.",
      // "Overrides title alignment rules defined on a panel, page, or survey level. When set to \"Hidden\", it also hides question descriptions. The \"Inherit\" option applies any higher-level settings (if set) or survey-level setting (\"Top\" by default)."
      titleLocation: "Åsidosätter regler för justering av titlar som definierats på panel-, sid- eller undersökningsnivå. Alternativet \"Ärv\" tillämpar alla inställningar på högre nivå (om de är inställda) eller inställningar på undersökningsnivå (\"Överst\" som standard).",
      // "The \"Inherit\" option applies the survey-level setting (\"Under the question title\" by default)."
      descriptionLocation: "Alternativet \"Ärv\" tillämpar inställningen på undersökningsnivå (\"Under frågans titel\" som standard).",
      // "Sets the location of an error message in relation to the question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box. The \"Inherit\" option applies the survey-level setting (\"Top\" by default)."
      errorLocation: "Anger platsen för ett felmeddelande i förhållande till frågan med ogiltig inmatning. Välj mellan: \"Överst\" - en feltext placeras högst upp i frågerutan; \"Nederst\" - en feltext placeras längst ner i frågerutan. Alternativet \"Ärv\" tillämpar inställningen på undersökningsnivå (\"Topp\" som standard).",
      // "Adds space or margin between the question content and the left border of the question box."
      indent: "Lägger till utrymme eller marginal mellan frågeinnehållet och frågerutans vänstra kant.",
      // "Sets the width of the question in proportion to other survey elements in the same line. Accepts CSS values (px, %, in, pt, etc.)."
      width: "Anger frågans bredd i proportion till andra undersökningselement på samma rad. Accepterar CSS-värden (px, %, in, pt, etc.).",
      // "Choose from: \"On lost focus\" - the value is updated when the input field loses focus; \"While typing\" - the value is updated in real-time, as users are typing. The \"Inherit\" option applies the survey-level setting (\"On lost focus\" by default)."
      textUpdateMode: "Välj mellan: \"Vid förlorat fokus\" - värdet uppdateras när inmatningsfältet tappar fokus; \"Medan du skriver\" - värdet uppdateras i realtid när användarna skriver. Alternativet \"Ärv\" tillämpar inställningen på undersökningsnivå (\"Vid förlorat fokus\" som standard).",
      // [Auto-translated] "You can use any web service as a data source for multiple-choice questions. To populate choice values, enter the URL of the service providing the data."
      url: "Du kan använda valfri webbtjänst som datakälla för flervalsfrågor. Om du vill fylla i alternativvärden anger du URL:en för den tjänst som tillhandahåller data.",
      // [Auto-translated] "A comparison operation used to filter the drop-down list."
      searchMode: "En jämförelseåtgärd som används för att filtrera listrutan.",
      // [Auto-translated] "Long texts in choice options will automatically generate line breaks to fit within the drop-down menu. Unselect if you want the texts to clip."
      textWrapEnabled: "Långa texter i valalternativ genererar automatiskt radbrytningar för att passa in i rullgardinsmenyn. Avmarkera om du vill att texterna ska klippas.",
      // [Auto-translated] "Specifies how many columns this question spans within the grid layout."
      effectiveColSpan: "Anger hur många kolumner den här frågan sträcker sig över i rutnätslayouten.",
      // [Auto-translated] "Specifies how the question appears when it is read-only. \"Read-Only\" displays the question with its usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the parent panel, page, or survey (\"Read-Only\" by default)."
      readOnlyMode: "Specificerar hur frågan visas när den är skrivskyddad. \"Skrivskyddad\" visar frågan med dess vanliga inmatningskontroller, men inaktiverad för redigering. \"Visa\" visar svaren som text eller andra icke-interaktiva element. \"Inherit\" använder det läge som är inställt för föräldrapanelen, sidan eller undersökningen (\"Skrivskyddad\" som standard).",
      // [Auto-translated] "Displays hints for available keyboard actions below this question. The \"Inherit\" option applies the survey-level setting."
      showKeyboardHints: "Visar ledtrådar för tillgängliga tangentbordsåtgärder under denna fråga. Alternativet \"Inherit\" applicerar undersökningsnivåinställningen."
    },
    surveyvalidator: {
      // "Use the magic wand icon to define when the question's value is considered valid."
      expression: "Använd trollstavsikonen för att definiera när frågans värde anses vara giltigt.",
      // [Auto-translated] "Errors block progress until resolved. Warnings highlight issues but allow to continue. Informational notes offer additional context or neutral guidance. When using warnings or informational notes, we recommend enabling immediate validation: \"Survey\" → \"Validation\" → \"Run validation\" → \"After an answer has changed\"."
      notificationType: "Fel blockerar förloppet tills de har lösts. Varningar markerar problem men gör det möjligt att fortsätta. Informationsanteckningar ger ytterligare sammanhang eller neutral vägledning. När du använder varningar eller informationsanteckningar rekommenderar vi att du aktiverar omedelbar validering: \"Undersökning\" → \"Validering\" → \"Kör validering\" → \"När ett svar har ändrats\"."
    },
    signaturepad: {
      // "Sets the width of the displayed signature area and the resulting image."
      signatureWidth: "Anger bredden på det visade signaturområdet och den resulterande bilden.",
      // "Sets the height of the displayed signature area and the resulting image."
      signatureHeight: "Anger höjden på det visade signaturområdet och den resulterande bilden.",
      // "Select if you want the signature area to fill all available space within the question box while maintaining the default 3:2 aspect ratio. When custom width and height values are set, the setting will keep the aspect ratio of these dimensions."
      signatureAutoScaleEnabled: "Välj om du vill att signaturområdet ska fylla allt tillgängligt utrymme i frågerutan samtidigt som standardproportionerna 3:2 bibehålls. När anpassade bredd- och höjdvärden anges behåller inställningen proportionerna för dessa dimensioner."
    },
    file: {
      // "Specifies the display height of uploaded images in the preview and the actual height of images taken with the camera. In single file upload mode, the display height is limited by the preview area; in multiple file upload mode, it is limited by the thumbnail area."
      imageHeight: "Anger visningshöjden för överförda bilder i förhandsgranskningen och den faktiska höjden för bilder som tagits med kameran. I läget för uppladdning av en fil begränsas visningshöjden av förhandsgranskningsområdet. I läget för uppladdning av flera filer begränsas den av miniatyrbildsområdet.",
      // "Specifies the display width of uploaded images in the preview and the actual width of images taken with the camera. In single file upload mode, the display width is limited by the preview area; in multiple file upload mode, it is limited by the thumbnail area."
      imageWidth: "Anger visningsbredden för överförda bilder i förhandsgranskningen och den faktiska bredden för bilder som tagits med kameran. I läget för uppladdning av en fil begränsas visningsbredden av förhandsgranskningsområdet. I läget för uppladdning av flera filer begränsas den av miniatyrbildsområdet.",
      // [Auto-translated] "Displays thumbnail previews for uploaded files when possible. Unselect if you want to show file icons instead."
      allowImagesPreview: "Visar miniatyrbilder av uppladdade filer när det är möjligt. Avmarkera om du vill visa filikoner i stället.",
      // [Auto-translated] "Triggers a prompt asking to confirm the file deletion."
      confirmDelete: "Det utlöser en uppmaning om att bekräfta filborttagningen."
    },
    image: {
      // "The \"Auto\" option automatically determines the suitable mode for display - Image, Video, or YouTube - based on the source URL provided."
      contentMode: "Alternativet \"Auto\" bestämmer automatiskt vilket läge som är lämpligt för visning - bild, video eller YouTube - baserat på den angivna källadressen."
    },
    imagepicker: {
      // [Auto-translated] "Overrides the minimum and maximum height values."
      imageHeight: "Åsidosätter värdena för lägsta och högsta höjd.",
      // [Auto-translated] "Overrides the minimum and maximum width values."
      imageWidth: "Åsidosätter värdena för minsta och största bredd.",
      // [Auto-translated] "\"Value\" serves as an item ID used in conditional rules; \"Text\" is displayed to respondents."
      choices: "\"Värde\" fungerar som ett objekt-ID som används i villkorsregler. \"Text\" visas för de svarande.",
      // "Choose between \"Image\" and \"Video\" to set the content mode of the media selector. If \"Image\" is selected, ensure that all options provided are image files in the following formats: JPEG, GIF, PNG, APNG, SVG, BMP, ICO. Similarly, if \"Video\" is selected, ensure that all options are direct links to video files in the following formats: MP4, MOV, WMV, FLV, AVI, MKV. Please note that YouTube links are not supported for video options."
      contentMode: "Välj mellan \"Bild\" och \"Video\" för att ställa in innehållsläget för medieväljaren. Om \"Bild\" är valt, se till att alla alternativ som tillhandahålls är bildfiler i följande format: JPEG, GIF, PNG, APNG, SVG, BMP, ICO. På samma sätt, om \"Video\" är valt, se till att alla alternativ är direktlänkar till videofiler i följande format: MP4, MOV, WMV, FLV, AVI, MKV. Observera att YouTube-länkar inte stöds för videoalternativ."
    },
    comment: {
      // [Auto-translated] "Sets the number of displayed lines in the input field. If the input takes up more lines, the scroll bar will appear."
      rows: "Ställer in antalet rader som visas i inmatningsfältet. Om inmatningen tar upp fler rader visas rullningslisten."
    },
    // survey templates
    survey: {
      // "Select if you want to prevent respondents from filling out your survey."
      readOnly: "Välj om du vill hindra respondenterna från att fylla i din undersökning.",
      // [Auto-translated] "Specifies how read-only questions appear, including on the preview page. \"Read-Only\" (default) displays questions with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements."
      readOnlyMode: "Specificerar hur skrivskyddade frågor visas, inklusive på förhandsgranskningssidan. \"Skrivskyddad\" (standard) visar frågor med deras vanliga inmatningskontroller, men inaktiverade för redigering. \"Visa\" visar svar som text eller andra icke-interaktiva element.",
      // "Sets the location of the progress bar. The \"Auto\" value displays the progress bar above or below the survey header."
      progressBarLocation: "Ställer in platsen för förloppsindikatorn. Värdet \"Auto\" visar förloppsindikatorn ovanför eller under undersökningshuvudet."
    },
    filter: {
      // [Auto-translated] "Select a Multi-Select Matrix or Dynamic Matrix to filter its rows, or a Dynamic Panel to filter its entries."
      targetQuestion: "Välj en flervalsmatris eller dynamisk matris för att filtrera dess rader, eller en dynamisk panel för att filtrera dess poster.",
      // [Auto-translated] "When you select a question under **Question to filter**, Survey Creator adds its visible matrix columns or panel questions as filter fields. Remove fields to exclude them from filtering and search. You can also add fields based on hidden columns or questions."
      fields: "När du väljer en fråga under **Fråga att filtrera** lägger Survey Creator till sina synliga matriskolumner eller panelfrågor som filterfält. Ta bort fält för att utesluta dem från filtrering och sökning. Du kan också lägga till fält baserade på dolda kolumner eller frågor.",
      // [Auto-translated] "The preset applied when the survey starts."
      defaultPreset: "Förinställningen som tillämpas när undersökningen startar.",
      // [Auto-translated] "The search bar looks for matches in the selected fields. Leave empty to search in all available fields."
      searchFields: "Sökfältet letar efter matchningar i de markerade fälten. Lämna tomt för att söka i alla tillgängliga fält."
    },
    filterpreset: {
      // [Auto-translated] "Use field names in curly brackets, for example: {price} < 20 and {category} anyof ['Beverages']."
      expression: "Använd fältnamn inom klammer, till exempel: {price} < 20 och {category} någon av ['Beverages']."
    },
    filterfield: {
      // [Auto-translated] "Select the operators users can apply when filtering by this field. Leave empty to offer all operators supported by the field type."
      operators: "Välj de operatorer som användare kan använda när de filtrerar efter detta fält. Lämna tomt för att erbjuda alla operatorer som stöds av fälttypen."
    },
    matrixdropdowncolumn: {
      // "A column ID that is not visible to respondents."
      name: "Ett kolumn-ID som inte är synligt för svarande.",
      // "When enabled for a column, a respondent is required to provide a unique response for each question within this column."
      isUnique: "När den är aktiverad för en kolumn måste en svarande ange ett unikt svar för varje fråga i den här kolumnen.",
      // "Sets the number of displayed lines in the input field. If the input takes up more lines, the scroll bar will appear."
      rows: "Ställer in antalet rader som visas i inmatningsfältet. Om inmatningen tar upp fler rader visas rullningslisten.",
      // "Use the magic wand icon to set a conditional rule that determines column visibility."
      visibleIf: "Använd trollstavsikonen för att ange en villkorsregel som bestämmer kolumnens synlighet.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the column."
      enableIf: "Använd trollstavsikonen för att ange en villkorsregel som inaktiverar skrivskyddat läge för kolumnen.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "Använd trollstavsikonen för att ställa in en villkorsregel som förhindrar att undersökningen skickas in om inte minst en kapslad fråga har ett svar.",
      // "When selected, creates an individual column for each choice option."
      showInMultipleColumns: "När du väljer det här alternativet skapas en enskild kolumn för varje alternativ.",
      // [Auto-translated] "Arranges choice options in a multi-column layout. When set to 0, the options are displayed in a single line. When set to -1, the actual value is inherited from the \"Nested column count\" property of the parent matrix."
      colCount: "Ordnar valalternativ i en layout med flera kolumner. När värdet är 0 visas alternativen på en enda rad. När värdet är -1 ärvs det faktiska värdet från egenskapen \"Kapslad kolumnantal\" i den överordnade matrisen.",
      // [Auto-translated] "Specifies how cells in this column appear when they are read-only. \"Read-Only\" displays the cells with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the matrix or survey (\"Read-Only\" by default)."
      readOnlyMode: "Specificerar hur celler i denna kolumn visas när de är skrivskyddade. \"Skrivskyddad\" visar cellerna med deras vanliga inmatningskontroller, men inaktiverade för redigering. \"Visa\" visar svar som text eller andra icke-interaktiva element. \"Inherit\" använder det läge som är inställt för matrisen eller undersökningen (\"Skrivskyddat\" som standard)."
    },
    slider: {
      // "The lowest number that users can select."
      min: "Det lägsta tal som användarna kan välja.",
      // "The highest number that users can select."
      max: "Det högsta tal som användarna kan välja.",
      // "The interval between selectable scale values. For example, a step of 5 will allow users to select 0, 5, 10, etc."
      step: "Intervallet mellan valbara skalvärden. Till exempel kommer ett steg på 5 att tillåta användare att välja 0, 5, 10 osv.",
      // "The minimum distance between the slider thumbs a user can set."
      minRangeLength: "Det minsta avståndet mellan skjutreglagets tummar som en användare kan ställa in.",
      // "The maximum distance between the slider thumbs a user can set."
      maxRangeLength: "Det maximala avståndet mellan skjutreglagets tummar som en användare kan ställa in.",
      // "Specifies how many scale labels to generate. A value of -1 means the number is calculated automatically based on the Min value and Max value."
      labelCount: "Anger hur många skalningsetiketter som ska genereras. Värdet -1 innebär att talet beräknas automatiskt baserat på Min-värdet och Max-värdet.",
      // "Use `{0}` as a placeholder for the actual value."
      labelFormat: "Använd \"{0}\" som platshållare för det faktiska värdet.",
      // "Allows you to define custom labels at specific values and optionally assign corresponding text to them (e.g., 0 = \"Poor\", 100 = \"Excellent\")."
      customLabels: "Gör att du kan definiera anpassade etiketter med specifika värden och eventuellt tilldela motsvarande text till dem (t.ex. 0 = \"Dålig\", 100 = \"Utmärkt\").",
      // "Use `{0}` as a placeholder for the actual value."
      tooltipFormat: "Använd \"{0}\" som platshållare för det faktiska värdet.",
      // "Allows users to move one thumb past the other."
      allowSwap: "Gör det möjligt för användare att flytta en tumme förbi den andra.",
      // [Auto-translated] "Displays a button that clears the selected slider value and sets it to undefined."
      allowClear: "Visar en knapp som rensar det valda skjutreglagets värde och ställer in det på odefinierat.",
      // "Defines the slider's minimum value dynamically using an expression. Supports basic calculations (e.g, `{q1_id} + {q2_id}`), Boolean logic (e.g., `{age} > 60`), and functions like `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, and more."
      minValueExpression: "Definierar skjutreglagets minimivärde dynamiskt med hjälp av ett uttryck. Stöder grundläggande beräkningar (t.ex. {q1_id} + {q2_id}), boolesk logik (t.ex. {age} > 60') och funktioner som 'iif()', 'today()', 'age()', 'min()', 'max()', 'avg()' med mera.",
      // "Defines the slider's maximum value dynamically using an expression. Supports basic calculations (e.g, `{q1_id} + {q2_id}`), Boolean logic (e.g., `{age} > 60`), and functions like `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, and more."
      maxValueExpression: "Definierar skjutreglagets maximala värde dynamiskt med hjälp av ett uttryck. Stöder grundläggande beräkningar (t.ex. {q1_id} + {q2_id}), boolesk logik (t.ex. {age} > 60') och funktioner som 'iif()', 'today()', 'age()', 'min()', 'max()', 'avg()' med mera."
    },
    // [Auto-translated] "Makes this choice exclusive. When selected by a user, it will automatically deselect all other options in the question."
    isExclusive: "Gör detta val exklusivt. När den väljs av en användare kommer den automatiskt att avmarkera alla andra alternativ i frågan.",
    matrixcolumn: {
      // [Auto-translated] "Makes checkboxes in this column exclusive. When selected by a user, they will automatically deselect all other checkboxes in the same row."
      isExclusive: "Gör kryssrutorna i den här kolumnen exklusiva. När de väljs av en användare kommer de automatiskt att avmarkera alla andra kryssrutor på samma rad."
    },
    // [Auto-translated] "Select if uppercase and lowercase letters in the regular expression must be treated as equivalent."
    caseInsensitive: "Välj om versaler och gemener i det reguljära uttrycket ska behandlas som likvärdiga.",
    // "Choose from: \"Static\" - sets a fixed width; \"Responsive\" - makes the survey occupy the full width of the screen; \"Auto\" - applies either of the two depending on the question types used."
    widthMode: "Välj mellan: \"Statisk\" - ställer in en fast bredd; \"Responsiv\" - gör att undersökningen upptar hela skärmens bredd; \"Auto\" - gäller någon av de två beroende på vilka frågetyper som används.",
    // [Auto-translated] "Assign a unique cookie value for your survey. The cookie will be set in a respondent's browser upon survey completion to prevent repetitive survey submissions."
    cookieName: "Tilldela ett unikt cookie-värde för din undersökning. Cookien kommer att ställas in i en respondents webbläsare när undersökningen är klar för att förhindra upprepade undersökningsinlämningar.",
    // [Auto-translated] "Paste an image link (no size limits) or click the folder icon to browse a file from your computer (up to 64KB)."
    logo: "Klistra in en bildlänk (inga storleksbegränsningar) eller klicka på mappikonen för att bläddra i en fil från din dator (upp till 64 kB).",
    // [Auto-translated] "Sets a logo width in CSS units (px, %, in, pt, etc.)."
    logoWidth: "Anger en logotypbredd i CSS-enheter (px, %, in, pt, etc.).",
    // [Auto-translated] "Sets a logo height in CSS units (px, %, in, pt, etc.)."
    logoHeight: "Anger en logotyphöjd i CSS-enheter (px, %, in, pt, etc.).",
    // "Choose from: \"None\" - image maintains its original size; \"Contain\" - image is resized to fit while maintaining its aspect ratio; \"Cover\" - image fills the entire box while maintaining its aspect ratio; \"Fill\" - image is stretched to fill the box without maintaining its aspect ratio."
    logoFit: "Välj mellan: \"Ingen\" - bilden behåller sin ursprungliga storlek; \"Innehåll\" - bildens storlek ändras så att den passar samtidigt som bildförhållandet bibehålls. \"Cover\" - bilden fyller hela rutan samtidigt som bildförhållandet bibehålls; \"Fyll\" - bilden sträcks ut för att fylla rutan utan att behålla bildförhållandet.",
    // [Auto-translated] "Select if you want the survey to auto-advance to the next page once a respondent has answered all questions on the current page. This feature won't apply if the last question on the page is open-ended or allows multiple answers."
    autoAdvanceEnabled: "Välj om du vill att undersökningen automatiskt ska gå vidare till nästa sida när en svarande har svarat på alla frågor på den aktuella sidan. Den här funktionen gäller inte om den sista frågan på sidan är öppen eller tillåter flera svar.",
    // [Auto-translated] "Select if you want the survey to complete automatically after a respondent answers all questions."
    autoAdvanceAllowComplete: "Välj om du vill att undersökningen ska slutföras automatiskt efter att en svarande har svarat på alla frågor.",
    // [Auto-translated] "Sets the visibility of navigation buttons on a page."
    showNavigationButtons: "Ställer in synligheten för navigeringsknappar på en sida.",
    // [Auto-translated] "Sets the location of navigation buttons on a page."
    navigationButtonsLocation: "Anger placeringen av navigeringsknapparna på en sida.",
    // [Auto-translated] "Enable the preview page with all or answered questions only."
    showPreviewBeforeComplete: "Aktivera förhandsgranskningssidan med alla eller endast besvarade frågor.",
    // [Auto-translated] "Adds the preview page as the last step to the table of contents and to the progress bar of the \"Completed pages\" type."
    showPreviewInNavigation: "Lägger till förhandsgranskningssidan som sista steg i innehållsförteckningen och i framstegslistan för typen \"Färdiga sidor\".",
    // "Applies to all questions within the survey. This setting can be overridden by title alignment rules at lower levels: panel, page, or question. A lower-level setting will override those on a higher level."
    questionTitleLocation: "Gäller alla frågor i undersökningen. Den här inställningen kan åsidosättas av regler för justering av rubriker på lägre nivåer: panel, sida eller fråga. En inställning på lägre nivå åsidosätter de på en högre nivå.",
    // [Auto-translated] "A symbol or a sequence of symbols indicating that an answer is required."
    requiredMark: "En symbol eller en sekvens av symboler som anger att ett svar krävs.",
    // [Auto-translated] "Enter a number or letter with which you want to start numbering."
    questionStartIndex: "Ange en siffra eller bokstav som du vill börja numrera med.",
    // "Sets the location of an error message in relation to the question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box."
    questionErrorLocation: "Anger platsen för ett felmeddelande i förhållande till frågan med ogiltig inmatning. Välj mellan: \"Överst\" - en feltext placeras högst upp i frågerutan; \"Nederst\" - en feltext placeras längst ner i frågerutan.",
    // [Auto-translated] "Select if you want the first input field on each page ready for text entry."
    autoFocusFirstQuestion: "Välj om du vill att det första inmatningsfältet på varje sida ska vara klart för textinmatning.",
    // [Auto-translated] "Displays letters (A, B, C, ...) next to choices in Radio Button Group, Checkboxes, and Image Picker questions. Respondents can select choices by pressing the corresponding letter keys. You can override this setting for individual questions."
    choiceShortcutsEnabled: "Visar bokstäver (A, B, C, ...) bredvid val i Radio Button Group, kryssrutor och frågor i Bildväljare. Respondenter kan välja val genom att trycka på motsvarande bokstavstangenter. Du kan åsidosätta denna inställning för enskilda frågor.",
    checkboxbase: {
      // [Auto-translated] "Displays letters (A, B, C, ...) next to choices and lets respondents select them by pressing the corresponding letter keys. The \"Inherit\" option uses the survey-level setting."
      choiceShortcutsEnabled: "Visar bokstäver (A, B, C, ...) bredvid valen och låter respondenter välja dem genom att trycka på motsvarande bokstavstangenter. Alternativet \"Inherit\" använder undersökningsnivåinställningen."
    },
    // [Auto-translated] "Displays hints for available keyboard actions below questions. You can override this setting for individual questions."
    showKeyboardHints: "Visar ledtrådar för tillgängliga tangentbordsåtgärder under frågorna. Du kan åsidosätta denna inställning för enskilda frågor.",
    // "Keeps the original order of questions or randomizes them. The effect of this setting is only visible in the Preview tab."
    questionOrder: "Behåller den ursprungliga ordningen på frågorna eller slumpar dem. Effekten av den här inställningen visas bara på fliken Förhandsgranska.",
    // [Auto-translated] "For text entry questions only."
    maxTextLength: "Endast för textinmatningsfrågor.",
    // [Auto-translated] "For question comments only."
    maxCommentLength: "Endast för frågekommentarer.",
    // [Auto-translated] "Sets the number of displayed lines in text areas for question comments. If the input takes up more lines, the scroll bar appears."
    commentAreaRows: "Ställer in antalet rader som visas i textområden för frågekommentarer. Om inmatningen tar upp fler rader visas rullningslisten.",
    // [Auto-translated] "Select if you want question comments and Long Text questions to auto-grow in height based on the entered text length."
    autoGrowComment: "Välj om du vill att frågekommentarer och långa textfrågor automatiskt ska öka i höjd baserat på den angivna textlängden.",
    // [Auto-translated] "For question comments and Long Text questions only."
    allowResizeComment: "Endast för frågekommentarer och långa textfrågor.",
    // [Auto-translated] "Custom variables serve as intermediate or auxiliary variables used in form calculations. They take respondent inputs as source values. Each custom variable has a unique name and an expression it's based on."
    calculatedValues: "Anpassade variabler fungerar som mellanliggande variabler eller hjälpvariabler som används i formulärberäkningar. De tar svarandes indata som källvärden. Varje anpassad variabel har ett unikt namn och ett uttryck som den baseras på.",
    // [Auto-translated] "Select if you wish the calculated value of the expression to be saved along with survey results."
    includeIntoResult: "Välj om du vill att det beräknade värdet av uttrycket ska sparas tillsammans med undersökningsresultaten.",
    // [Auto-translated] "When selected, the value stays empty until the respondent completes the survey. Leave this setting off if the value needs to update as answers change, or if a condition, trigger, or other expression uses it during the survey."
    calculateOnComplete: "När det är valt förblir värdet tomt tills respondenten slutför enkäten. Lämna denna inställning avstängd om värdet behöver uppdateras när svaren ändras, eller om ett villkor, en trigger eller något annat uttryck använder det under undersökningen.",
    // "A trigger is an event or condition that is based on an expression. Once the expression is evaluated to \"true\", a trigger sets off an action. Such an action can optionally have a target question it affects."
    triggers: "En utlösare är en händelse eller ett villkor som baseras på ett uttryck. När uttrycket har utvärderats till \"true\" utlöser en utlösare en åtgärd. En sådan åtgärd kan valfritt ha en målfråga som den påverkar.",
    // [Auto-translated] "Choose whether or not to clear values for questions hidden by conditional logic and when to do it."
    clearInvisibleValues: "Välj om du vill rensa värden för frågor som döljs av villkorsstyrd logik och när du vill göra det.",
    // "Choose from: \"On lost focus\" - the value is updated when the input field loses focus; \"While typing\" - the value is updated in real-time, as users are typing."
    textUpdateMode: "Välj mellan: \"Vid förlorat fokus\" - värdet uppdateras när inmatningsfältet tappar fokus; \"Medan du skriver\" - värdet uppdateras i realtid när användarna skriver.",
    // [Auto-translated] "The left value serves as a column ID used in conditional rules, the right value is displayed to respondents."
    columns: "Det vänstra värdet fungerar som ett kolumn-ID som används i villkorsregler, det högra värdet visas för respondenterna.",
    // "The left value serves as a row ID used in conditional rules, the right value is displayed to respondents."
    rows: "Det vänstra värdet fungerar som ett rad-ID som används i villkorsregler, det högra värdet visas för respondenterna.",
    // [Auto-translated] "Accepts CSS values (px, %, in, pt, etc.)."
    columnMinWidth: "Accepterar CSS-värden (px, %, in, pt, etc.).",
    // [Auto-translated] "Accepts CSS values (px, %, in, pt, etc.)."
    rowTitleWidth: "Accepterar CSS-värden (px, %, in, pt, etc.).",
    // [Auto-translated] "Visible only if at least one column displays total values set with \"Aggregation method\" or \"Total value expression\"."
    totalText: "Visas endast om minst en kolumn visar totalvärden som ställts in med \"Aggregeringsmetod\" eller \"Uttryck för totalvärde\".",
    // "Sets the location of an error message in relation to a cell with invalid input. The \"Inherit\" option applies the setting from the \"Error message alignment\" property."
    cellErrorLocation: "Anger platsen för ett felmeddelande i förhållande till en cell med ogiltiga indata. Alternativet \"Ärv\" tillämpar inställningen från egenskapen \"Justering av felmeddelande\".",
    // "Sets the location of error messages for questions nested in detail sections. The \"Inherit\" option applies the setting from the \"Error message alignment\" property."
    detailErrorLocation: "Anger platsen för felmeddelanden för frågor som är kapslade i detaljavsnitt. Alternativet \"Ärv\" tillämpar inställningen från egenskapen \"Justering av felmeddelande\".",
    // "When the \"Prevent duplicate responses\" property is enabled, a respondent attempting to submit a duplicate entry will receive the following error message."
    keyDuplicationError: "När egenskapen \"Förhindra dubblettsvar\" är aktiverad kommer en svarande som försöker skicka in en dubblett att få följande felmeddelande.",
    matrixdropdown: {
      // [Auto-translated] "When the \"Prevent duplicate responses\" property is enabled for a matrix column, a respondent attempting to submit a duplicate entry will receive the following error message."
      keyDuplicationError: "När egenskapen \"Förhindra dubblettsvar\" är aktiverad för en matriskolumn kommer en svarande som försöker skicka en dubblettpost att få följande felmeddelande."
    },
    // [Auto-translated] "Allows you to calculate total values based on an expression. The expression can include basic calculations (`{q1_id} + {q2_id}`), Boolean expressions (`{age} > 60`) and functions ('iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc.)."
    totalExpression: "Gör att du kan beräkna totalvärden baserat på ett uttryck. Uttrycket kan innehålla grundläggande beräkningar ('{q1_id} + {q2_id}'), booleska uttryck ('{age} > 60') och funktioner ('iif()', 'today()', 'age()', 'min()', 'max()', 'avg()', etc.).",
    // "Reference a column ID to require a user to provide a unique response for each question within the specified column."
    keyName: "Om den angivna kolumnen innehåller identiska värden genereras felet \"Icke-unikt nyckelvärde\".",
    // "Type a subtitle."
    description: "Skriv en undertext.",
    // [Auto-translated] "Choose a language to begin creating your survey. To add a translation, switch to a new language and translate the original text here or in the Translations tab."
    locale: "Välj ett språk för att börja skapa din undersökning. Om du vill lägga till en översättning byter du till ett nytt språk och översätter originaltexten här eller på fliken Översättningar.",
    // "Sets the location of a detail section in relation to a row. Choose from: \"None\" - no detail section is added; \"Under the row\" - a detail section is placed under each row of the matrix; \"Under the row, display one detail section only\" - a detail section is displayed under a single row only, the remaining sections are collapsed."
    detailPanelMode: "Anger platsen för ett detaljavsnitt i förhållande till en rad. Välj mellan: \"Ingen\" - ingen expansion läggs till; \"Under raden\" - en radexpansion placeras under varje rad i matrisen; \"Visa endast en radexpansion under raden\" - en expansion visas endast under en enda rad, de återstående radexpansionerna är komprimerade.",
    // "Choose from: \"None\" - image maintains its original size; \"Contain\" - image is resized to fit while maintaining its aspect ratio; \"Cover\" - image fills the entire box while maintaining its aspect ratio; \"Fill\" - image is stretched to fill the box without maintaining its aspect ratio."
    imageFit: "Välj mellan: \"Ingen\" - bilden behåller sin ursprungliga storlek; \"Innehåll\" - bildens storlek ändras så att den passar samtidigt som bildförhållandet bibehålls. \"Cover\" - bilden fyller hela rutan samtidigt som bildförhållandet bibehålls; \"Fyll\" - bilden sträcks ut för att fylla rutan utan att behålla bildförhållandet.",
    // "The \"Inherit\" option applies a survey-level setting (\"Disabled\" by default)."
    autoGrow: "Ökar gradvis höjden på inmatningsfältet när data matas in. Åsidosätter inställningen \"Inmatningsfältets höjd (i rader)\".",
    // [Auto-translated] "The \"Inherit\" option applies a survey-level setting (\"Enabled\" by default)."
    allowResize: "Alternativet \"Ärv\" tillämpar en inställning på undersökningsnivå (\"Aktiverad\" som standard).",
    // [Auto-translated] "A time interval in seconds after which the survey auto-advances to the \"Thank You\" page. When set to 0, counts the time spent on the survey."
    timeLimit: "Ett tidsintervall i sekunder efter vilket undersökningen automatiskt går vidare till sidan \"Tack\". När värdet är 0 räknas den tid som spenderas på undersökningen.",
    // [Auto-translated] "A time interval in seconds after which the survey auto-advances to the next page. Hides the \"Previous\" navigation button. When set to 0, counts the time spent on the current page."
    timeLimitPerPage: "Ett tidsintervall i sekunder varefter undersökningen automatiskt går vidare till nästa sida. Döljer navigeringsknappen \"Föregående\". När värdet är 0 räknas den tid som spenderas på den aktuella sidan.",
    // [Auto-translated] "Enable this option to trigger validation when a user focuses on an empty input field and then leaves it without making any changes."
    validateVisitedEmptyFields: "Aktivera det här alternativet för att utlösa validering när en användare fokuserar på ett tomt inmatningsfält och sedan lämnar det utan att göra några ändringar.",
    page: {
      // "A page ID that is not visible to respondents."
      name: "Ett sid-ID som inte är synligt för svarande.",
      // "Type a page subtitle."
      description: "Skriv en underrubrik på sidan.",
      // "A caption displayed on a navigation button in the progress bar or table of contents (TOC). If you leave this field empty, the navigation button will use the page title or page name. To enable the progress bar or TOC, go to \"Survey\" → \"Navigation\"."
      navigationTitle: "En bildtext som visas på en navigeringsknapp i förloppsindikatorn eller innehållsförteckningen. Om du lämnar det här fältet tomt kommer navigeringsknappen att använda sidans titel eller sidnamn. För att aktivera förloppsindikatorn eller innehållsförteckningen, gå till \"Undersökning\" → \"Navigering\".",
      // "A time interval in seconds after which the survey auto-advances to the next page. Hides the \"Previous\" navigation button. When set to 0, counts the time spent on the current page."
      timeLimit: "Ett tidsintervall i sekunder varefter undersökningen automatiskt går vidare till nästa sida.",
      // "Use the magic wand icon to set a conditional rule that determines page visibility."
      visibleIf: "Använd trollstavsikonen för att ställa in en villkorsregel som bestämmer sidans synlighet.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the page."
      enableIf: "Använd trollstavsikonen för att ställa in en villkorsregel som inaktiverar det skrivskyddade läget för sidan.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "Använd trollstavsikonen för att ställa in en villkorsregel som förhindrar att undersökningen skickas in om inte minst en kapslad fråga har ett svar.",
      // "Applies to all questions within this page. When set to \"Hidden\", it also hides question descriptions. If you want to override this setting, define title alignment rules for individual questions or panels. The \"Inherit\" option applies the survey-level setting (\"Top\" by default)."
      questionTitleLocation: "Gäller alla frågor på denna sida. Om du vill åsidosätta den här inställningen definierar du regler för titeljustering för enskilda frågor eller paneler. Alternativet \"Ärv\" tillämpar inställningen på undersökningsnivå (\"Topp\" som standard).",
      // [Auto-translated] "Sets consistent width for question titles when they are aligned to the left of their question boxes. Accepts CSS values (px, %, in, pt, etc.)."
      questionTitleWidth: "Anger konsekvent bredd för frågerubriker när de är justerade till vänster om frågerutorna. Accepterar CSS-värden (px, %, in, pt, etc.).",
      // "Sets the location of an error message in relation to the question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box. The \"Inherit\" option applies the survey-level setting (\"Top\" by default)."
      questionErrorLocation: "Anger platsen för ett felmeddelande i förhållande till frågan med ogiltig inmatning. Välj mellan: \"Överst\" - en feltext placeras högst upp i frågerutan; \"Nederst\" - en feltext placeras längst ner i frågerutan. Alternativet \"Ärv\" tillämpar inställningen på undersökningsnivå (\"Topp\" som standard).",
      // "Keeps the original order of questions or randomizes them. The \"Inherit\" option applies the survey-level setting (\"Original\" by default). The effect of this setting is only visible in the Preview tab."
      questionOrder: "Behåller den ursprungliga ordningen på frågorna eller slumpar dem. Alternativet \"Ärv\" tillämpar inställningen på undersökningsnivå (\"Original\" som standard). Effekten av den här inställningen visas bara på fliken Förhandsgranska.",
      // "Sets the visibility of navigation buttons on the page. The \"Inherit\" option applies the survey-level setting, which defaults to \"Visible\"."
      showNavigationButtons: "Ställer in synligheten för navigeringsknapparna på sidan. Alternativet \"Ärv\" tillämpar inställningen på undersökningsnivå, som standard är \"Synlig\".",
      // [Auto-translated] "This table lets you configure each grid column on the page. It automatically sets the width percentage for each column based on the maximum number of elements in a row. To customize the grid layout, manually adjust these values and define the title width for all questions in each column."
      gridLayoutColumns: "I den här tabellen kan du konfigurera varje rutnätskolumn på sidan. Den ställer automatiskt in breddprocenten för varje kolumn baserat på det maximala antalet element i en rad. Om du vill anpassa rutnätslayouten justerar du dessa värden manuellt och definierar rubrikbredden för alla frågor i varje kolumn.",
      // [Auto-translated] "Specifies how questions on this page appear when they are read-only. \"Read-Only\" displays the questions with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the survey (\"Read-Only\" by default)."
      readOnlyMode: "Specificerar hur frågorna på denna sida visas när de är skrivskyddade. \"Endast läsvara\" visar frågorna med deras vanliga inmatningskontroller, men inaktiverade för redigering. \"Visa\" visar svaren som text eller andra icke-interaktiva element. \"Inherit\" använder det läge som är inställt för undersökningen (\"Endast läsvara\" som standard)."
    },
    // [Auto-translated] "Sets the location of a timer on a page."
    timerLocation: "Ställer in platsen för en timer på en sida.",
    // "Choose from: \"Locked\" - users cannot expand or collapse entries; \"Collapse all\" - all entries start in a collapsed state; \"Expand all\" - all entries start in an expanded state; \"First expanded\" - only the first entry is initially expanded. Applies if \"Entry display mode\" is set to \"List\" and the \"Entry title pattern\" property is specified."
    panelsState: "Välj mellan: \"Låst\" - användare kan inte expandera eller komprimera paneler; \"Komprimera alla\" - alla paneler börjar i ett komprimerat tillstånd; \"Expandera alla\" - alla paneler börjar i ett expanderat tillstånd; \"Först expanderad\" - endast den första panelen expanderas initialt.",
    // [Auto-translated] "Enter a shared property name within the array of objects that contains the image or video file URLs you want to display in the choice list."
    imageLinkName: "Ange ett delat egenskapsnamn i matrisen med objekt som innehåller de bild- eller videofils-URL:er som du vill visa i alternativlistan.",
    // "The left value serves as an item ID used in conditional rules, the right value is displayed to respondents."
    choices: "Det vänstra värdet fungerar som ett objekt-ID som används i villkorsregler, det högra värdet visas för respondenterna.",
    // [Auto-translated] "Type a user-friendly title to display."
    title: "Skriv en användarvänlig titel som ska visas.",
    // [Auto-translated] "Ensures that users won't complete the survey until files are uploaded."
    waitForUpload: "Säkerställer att användarna inte slutför undersökningen förrän filerna har laddats upp.",
    // [Auto-translated] "Accepts CSS values (px, %, in, pt, etc.)."
    minWidth: "Accepterar CSS-värden (px, %, in, pt, etc.).",
    // [Auto-translated] "Accepts CSS values (px, %, in, pt, etc.)."
    maxWidth: "Accepterar CSS-värden (px, %, in, pt, etc.).",
    // "Accepts CSS values (px, %, in, pt, etc.)."
    width: "Accepterar CSS-värden (px, %, in, pt, etc.).",
    // [Auto-translated] "A join identifier is a custom key that you can assign to several questions to link them together and sync their values. These values will be merged into a single array or object and stored in survey results using the key as the property name."
    valueName: "En kopplingsidentifierare är en anpassad nyckel som du kan tilldela till flera frågor för att länka ihop dem och synkronisera deras värden. Dessa värden kommer att sammanfogas till en enda matris eller ett objekt och lagras i undersökningsresultat med hjälp av nyckeln som egenskapsnamn.",
    // [Auto-translated] "A value displayed in HTML questions and in the dynamic titles and descriptions of survey elements when the question value is empty."
    defaultDisplayValue: "Ett värde som visas i HTML-frågor och i dynamiska titlar och beskrivningar av undersökningselement när frågevärdet är tomt.",
    // [Auto-translated] "In single- and multiple-selection question types, each choice option has an ID and display value. When selected, this setting shows a display value instead of an ID value in HTML questions and dynamic titles and descriptions of survey elements."
    useDisplayValuesInDynamicTexts: "I frågetyperna med ett eller flera val har varje alternativ ett ID och ett visningsvärde. När du väljer det här alternativet visar den här inställningen ett visningsvärde i stället för ett ID-värde i HTML-frågor och dynamiska rubriker och beskrivningar av undersökningselement.",
    // "Choose whether or not to clear question values hidden by conditional logic and when to do it. The \"Inherit\" option applies the survey-level setting (\"Upon survey completion\" by default)."
    clearIfInvisible: "Välj om du vill rensa frågevärden som döljs av villkorslogik och när du vill göra det. Alternativet \"Ärv\" tillämpar inställningen på undersökningsnivå (\"När undersökningen är klar\" som standard).",
    // "Choose from: \"All\" - copies all choice options from the selected question; \"Selected\" - dynamically copies only selected choice options; \"Unselected\" - dynamically copies only unselected choice options. The \"None\" and \"Other\" options are copied by default if enabled in the source question."
    choicesFromQuestionMode: "Välj mellan: \"Alla\" - kopierar alla valalternativ från den valda frågan; \"Markerad\" - kopierar dynamiskt endast valda alternativ; \"Omarkerad\" - kopierar endast omarkerade alternativ dynamiskt. Alternativen \"Ingen\" och \"Annat\" kopieras som standard om de är aktiverade i källfrågan.",
    // [Auto-translated] "In single- and multiple-selection question types, each choice option has an ID and display value. This setting specifies which matrix column or panel question should provide the IDs."
    choiceValuesFromQuestion: "I frågetyper med ett eller flera val har varje alternativ ett ID och ett visningsvärde. Den här inställningen anger vilken matriskolumn eller panelfråga som ska ange ID:n.",
    // [Auto-translated] "In single- and multiple-selection question types, each choice option has an ID and display value. This setting specifies which matrix column or panel question should provide the display texts."
    choiceTextsFromQuestion: "I frågetyper med ett eller flera val har varje alternativ ett ID och ett visningsvärde. Den här inställningen anger vilken matris-, kolumn- eller panelfråga som ska tillhandahålla visningstexterna.",
    // [Auto-translated] "Select to let respondents add their own choices if the desired option isn't available in the dropdown. Custom choices will only be stored temporarily for the duration of the current browser session."
    allowCustomChoices: "Välj om du vill att de svarande ska kunna lägga till sina egna alternativ om det önskade alternativet inte är tillgängligt i rullgardinsmenyn. Anpassade val kommer endast att lagras tillfälligt under den aktuella webbläsarsessionen.",
    // [Auto-translated] "When selected, users can include additional input in a separate comment box."
    showOtherItem: "När du väljer det här alternativet kan användarna inkludera ytterligare indata i en separat kommentarsruta.",
    // "Displays each special choice option (\"None\", \"Other\", \"Select All\") on a new line, even when using a multiple-column layout."
    separateSpecialChoices: "Visar varje specialalternativ (\"Ingen\", \"Annan\", \"Markera alla\") på en ny rad, även när du använder en layout med flera kolumner.",
    // [Auto-translated] "Specify the location within the service dataset where the target array of objects is located. Leave empty if the URL already points to the array."
    path: "Ange den plats i tjänstdatauppsättningen där målmatrisen med objekt finns. Lämna tomt om URL:en redan pekar på matrisen.",
    choicesbyurl: {
      // "Enter a uniform property name within the array of objects whose value will be stored as a response in survey results."
      valueName: " "
    },
    // [Auto-translated] "Enter a uniform property name within the array of objects that contains the values you want to display in the choice list."
    titleName: "Ange ett enhetligt egenskapsnamn i den objektmatris som innehåller de värden som du vill visa i urvalslistan.",
    // [Auto-translated] "Select to allow the service to return an empty response or array."
    allowEmptyResponse: "Välj det här alternativet om du vill tillåta att tjänsten returnerar ett tomt svar eller en tom matris.",
    // [Auto-translated] "Use the magic wand icon to set a conditional rule that determines the visibility of all choice options."
    choicesVisibleIf: "Använd trollstavsikonen för att ställa in en villkorsregel som bestämmer synligheten för alla alternativ.",
    // [Auto-translated] "The left value serves as an item ID used in conditional rules, the right value is displayed to respondents."
    rateValues: "Det vänstra värdet fungerar som ett objekt-ID som används i villkorsregler, det högra värdet visas för respondenterna.",
    rating: {
      // "\"Auto\" selects between the \"Buttons\" and \"Dropdown\" modes based on the available width. When the width is insufficient to display buttons, the question displays a dropdown."
      displayMode: "\"Auto\" väljer mellan lägena \"Knappar\" och \"Rullgardinsmeny\" baserat på den tillgängliga bredden. När bredden inte räcker till för att visa knappar visas en listruta i frågan."
    },
    // [Auto-translated] "Allows you to connect questions that produce results in different formats. When such questions are linked together using a join identifier, this shared property stores selected question values."
    valuePropertyName: "Gör att du kan koppla ihop frågor som ger resultat i olika format. När sådana frågor länkas samman med hjälp av en kopplingsidentifierare lagrar den här delade egenskapen valda frågevärden.",
    // [Auto-translated] "Select if you want to update the drop-down menu contents to match the search query that a user is typing in the input field."
    searchEnabled: "Välj det här alternativet om du vill uppdatera innehållet i den nedrullningsbara menyn så att det matchar den sökfråga som användaren skriver i inmatningsfältet.",
    // [Auto-translated] "A value to save in survey results when respondents give a positive answer."
    valueTrue: "Ett värde att spara i undersökningsresultaten när respondenterna ger ett positivt svar.",
    // [Auto-translated] "A value to save in survey results when respondents give a negative answer."
    valueFalse: "Ett värde att spara i undersökningsresultaten när respondenterna ger ett negativt svar.",
    // [Auto-translated] "It's not recommended that you disable this option as it overrides the Preview image and makes it hard for a user to understand whether the files have been uploaded."
    showPreview: "Vi rekommenderar inte att du inaktiverar det här alternativet eftersom det åsidosätter förhandsgranskningsbilden och gör det svårt för en användare att förstå om filerna har laddats upp.",
    // [Auto-translated] "Adds a dropdown to each ranked choice to set its position without dragging."
    rankDropdownEnabled: "Lägger till en rullgardinsmeny till varje rankat val för att ställa in dess position utan att dra.",
    // [Auto-translated] "Enable to rank only selected choices. Users will drag selected items from the choice list to order them within the ranking area."
    selectToRankEnabled: "Aktivera för att endast rangordna valda alternativ. Användarna drar de valda objekten från urvalslistan för att ordna dem i rangordningsområdet.",
    // [Auto-translated] "Enter a list of choices that will be suggested to the respondent during input."
    dataList: "Ange en lista med alternativ som kommer att föreslås för respondenten under inmatningen.",
    // [Auto-translated] "The setting only resizes the input fields and doesn't affect the width of the question box."
    inputSize: "Inställningen ändrar bara storleken på inmatningsfälten och påverkar inte frågerutans bredd.",
    // [Auto-translated] "Sets consistent width for all item labels. Accepts CSS values (px, %, in, pt, etc.)."
    itemTitleWidth: "Ställer in konsekvent bredd för alla objektetiketter. Accepterar CSS-värden (px, %, in, pt, etc.).",
    // "Select how to align input value within the field. The default setting \"Auto\" aligns the input value to the right if currency or numeric masking is applied and to the left if not."
    inputTextAlignment: "Välj hur du vill justera indatavärdet i fältet. Standardinställningen \"Auto\" justerar indatavärdet till höger om valutamaskering eller numerisk maskering används och till vänster om inte.",
    // [Auto-translated] "Serves as a substitute when the image cannot be displayed on a user's device and for accessibility purposes."
    altText: "Fungerar som ersättning när bilden inte kan visas på en användares enhet och i tillgänglighetssyfte.",
    // "Defines the color of the selected emoji when the Rating icon type is set to \"Smileys\". Choose between: \"Default\" - the selected emoji appears in default survey color; \"Scale\" - the selected emoji inherits color from the rating scale."
    rateColorMode: "Definierar färgen på den valda emojin när typen av betygsikon är inställd på \"Smileys\". Välj mellan: \"Standard\" - den valda emojin visas i standardundersökningsfärgen; \"Skala\" - den valda emojin ärver färg från betygsskalan.",
    expression: {
      // "An expression ID that is not visible to respondents."
      name: "Ett uttrycks-ID som inte är synligt för svarande.",
      // "Type an expression subtitle."
      description: "Skriv en underrubrik för uttrycket.",
      // "An expression can include basic calculations (`{q1_id} + {q2_id}`), conditions (`{age} > 60`), and functions ('iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc.)."
      expression: "Ett uttryck kan innehålla grundläggande beräkningar ('{q1_id} + {q2_id}'), villkor ('{age} > 60') och funktioner ('iif()', 'today()', 'age()', 'min()', 'max()', 'avg()', etc.)."
    },
    // "Select to store the \"Other\" option value as a separate property in survey results."
    storeOthersAsComment: "Välj det här alternativet om du vill lagra alternativvärdet \"Annat\" som en separat egenskap i undersökningsresultaten.",
    // [Auto-translated] "Use {0} as a placeholder for the actual value."
    format: "Använd {0} som platshållare för det faktiska värdet.",
    // [Auto-translated] "Select \"Custom\" to add your own file extensions on top of the predefined categories."
    acceptedCategories: "Välj \"Custom\" för att lägga till egna filfiendelser ovanpå de fördefinierade kategorierna.",
    // [Auto-translated] "Enter file extensions separated by commas (e.g., .csv, .xml)."
    acceptedTypes: "Ange filextenser separerade med kommatecken (t.ex. .csv, .xml).",
    // [Auto-translated] "Arranges choice options in a multi-column layout. When set to 0, the options are displayed in a single line. Applies only to columns with \"Cell input type\" set to Radio Button Group or Checkboxes."
    columnColCount: "Ordnar valalternativ i en layout med flera kolumner. När värdet är 0 visas alternativen på en enda rad. Gäller endast för kolumner med \"Cellindatatyp\" inställt på Alternativknappsgrupp eller Kryssrutor.",
    // [Auto-translated] "Select the data type that the user's browser can retrieve. This data is sourced either from past values entered by the user or from pre-configured values if any have been saved by the user for autocompletion."
    autocomplete: "Välj den datatyp som användarens webbläsare kan hämta. Dessa data hämtas antingen från tidigare värden som angetts av användaren eller från förkonfigurerade värden om sådana har sparats av användaren för automatisk komplettering.",
    // "Applies when \"File source type\" is \"Local file\" or when camera is unavailable"
    filePlaceholder: "Gäller när \"Källtyp\" är \"Lokala filer\" eller när kameran inte är tillgänglig",
    // "Applies when \"File source type\" is \"Camera\"."
    photoPlaceholder: "Gäller när \"Källtyp\" är \"Kamera\".",
    // "Applies when \"File source type\" is \"Local file or camera\"."
    fileOrPhotoPlaceholder: "Gäller när \"Källtyp\" är \"Lokala filer eller kamera\".",
    // "Arranges choice options in a multi-column layout. When set to 0, the options are displayed in a single line."
    colCount: "Ordnar valalternativ i en layout med flera kolumner. När värdet är 0 visas alternativen på en enda rad.",
    multipletext: {
      // [Auto-translated] "Arranges text boxes in a multi-column layout."
      colCount: "Ordnar textrutor i en layout med flera kolumner."
    },
    masksettings: {
      // "Select if you want to store the question value with an applied mask in survey results."
      saveMaskedValue: "Välj om du vill lagra frågevärdet med en tillämpad mask i undersökningsresultaten."
    },
    regionalformat: {
      // [Auto-translated] "A region whose formats apply to date-time, numeric, and currency input masks. If not specified, the survey language is used."
      locale: "Ett område vars format gäller för datum-, tid-, numeriska och valutainmatningsmasker. Om det inte specificeras används undersökningsspråket.",
      // [Auto-translated] "Overrides the region's date format used in input masks. The pattern can contain separator characters and the following placeholders:<br>`m` - Month number.<br>`mm` - Month number, with a leading zero for single-digit values.<br>`d` - Day of the month.<br>`dd` - Day of the month, with a leading zero for single-digit values.<br>`yy` - The last two digits of the year.<br>`yyyy` - Four-digit year."
      datePattern: "Åsidosätter regionens datumformat som används i inmatningsmasker. Mönstret kan innehålla separatortecken och följande platshållare: <br>'m' - Månadsnummer.<br> 'mm' - Månadsnummer, med en inledande nolla för ensiffriga värden. <br>'d' - Månadens dag. <br>'dd' - Månadens dag, med en inledande nolla för ensiffriga värden. <br>'yyy' - De två sista siffrorna i året. <br>'yyyy' - Fyrsiffrigt år.",
      // [Auto-translated] "Overrides the region's time format used in input masks. The pattern can contain separator characters and the following placeholders:<br>`H` - Hours in 24-hour format.<br>`HH` - Hours in 24-hour format, with a leading zero for single-digit values.<br>`h` - Hours in 12-hour format.<br>`hh` - Hours in 12-hour format, with a leading zero for single-digit values.<br>`MM` - Minutes.<br>`ss` - Seconds.<br>`TT` - 12-hour clock period in uppercase (AM/PM).<br>`tt` - 12-hour clock period in lowercase (am/pm)."
      timePattern: "Överskriver regionens tidsformat som används i inmatningsmasker. Mönstret kan innehålla separatortecken och följande platshållare: <br>'H' - Timmar i 24-timmarsformat.<br> 'HH' - Timmar i 24-timmarsformat, med en inledande nolla för ensiffriga värden. <br>'h' - Timmar i 12-timmarsformat. <br>'hh' - Timmar i 12-timmarsformat, med en inledande nolla för ensiffriga värden. <br>'MM' - Minuter. <br>'ss' - Sekunder. <br>'TT' - 12-timmars klockperiod med versaler (AM/PM). <br>'tt' - 12-timmars klockperiod med liten text (AM/PM).",
      // [Auto-translated] "Overrides the symbol the region uses to separate the fractional part from the integer part of a displayed number in input masks."
      decimalSeparator: "Åsidosätter symbolen som regionen använder för att separera den bråkdelade delen från heltalsdelen av ett visat tal i inmatningsmasker.",
      // [Auto-translated] "Overrides the symbol the region uses to separate the digits of a large number into groups of three in input masks."
      thousandsSeparator: "Överskriver symbolen som regionen använder för att dela upp siffrorna i ett stort tal i grupper om tre i inmatningsmasker.",
      // [Auto-translated] "Overrides the region's currency symbol or code used in input masks."
      currencySymbol: "Åsidosätter regionens valutasymbol eller kod som används i inmatningsmasker.",
      // [Auto-translated] "Overrides the region's currency pattern used in input masks. The pattern can contain the following placeholders:<br>`@` - Currency symbol or code.<br>`#` - Number.<br>`-` - Position of the minus sign in negative values (if omitted, the minus sign is placed at the beginning)."
      currencyPattern: "Åsidosätter regionens valutamönster som används i inmatningsmasker. Mönstret kan innehålla följande platshållare: <br>'@' - Valutasymbol eller kod.<br> '#' - Nummer. <br>'-' - Minustecknets position i negativa värden (om det utelämnas placeras minustecknet i början)."
    },
    patternmask: {
      // "The pattern can contain string literals and the following placeholders: `9` - for a digit; `a` - for an upper- or lower-case letter; `#` - for a digit or an upper- or lower-case letter. Use backslash `\\` to escape a character."
      pattern: "Mönstret kan innehålla strängliteraler och följande platshållare: \"9\" – för en siffra; \"a\" - för en stor eller liten bokstav; \"#\" – för en siffra eller en stor eller liten bokstav. Använd omvänt snedstreck \"\\\" för att undvika ett tecken."
    },
    datetimemask: {
      // "The pattern can contain separator characters and the following placeholders:<br>`m` - Month number.<br>`mm` - Month number, with leading zero for single-digit values.<br>`d` - Day of the month.<br>`dd` - Day of the month, with leading zero for single-digit values.<br>`yy` - The last two digits of the year.<br>`yyyy` - Four-digit year.<br>`H` - Hours in 24-hour format.<br>`HH` - Hours in 24-hour format, with leading zero for single-digit values.<br>`h` - Hours in 12-hour format.<br>`hh` - Hours in 12-hour format, with leading zero for single-digit values.<br>`MM` - Minutes.<br>`ss` - Seconds.<br>`TT` - 12-hour clock period in upper case (AM/PM).<br>`tt` - 12-hour clock period in lower case (am/pm)."
      pattern: "Mönstret kan innehålla avgränsningstecken och följande platshållare:<br>'m' – Månadsnummer.<br>\"mm\" – Månadsnummer, med inledande nolla för ensiffriga värden. <br>\"d\" – Dag i månaden. <br>\"dd\" – Dag i månaden, med inledande noll för ensiffriga värden. <br>\"yy\" – De två sista siffrorna i årtalet. <br>\"yyyy\" – Fyrsiffrigt årtal. <br>\"H\" – Timmar i 24-timmarsformat. <br>\"HH\" – Timmar i 24-timmarsformat, med inledande nolla för ensiffriga värden. <br>\"h\" – Timmar i 12-timmarsformat. <br>\"hh\" – Timmar i 12-timmarsformat, med inledande nolla för ensiffriga värden. <br>\"MM\" - Minuter. <br>\"ss\" – sekunder. <br>\"TT\" - 12-timmars klockperiod med versaler (AM/PM). <br>\"tt\" - 12-timmars klockperiod med gemener (am/pm)."
    },
    numericmask: {
      // "A symbol used to separate the fractional part from the integer part of a displayed number."
      decimalSeparator: "En symbol som används för att skilja bråkdelen från heltalsdelen av ett visat tal.",
      // "A symbol used to separate the digits of a large number into groups of three."
      thousandsSeparator: "En symbol som används för att dela upp siffrorna i ett stort tal i grupper om tre.",
      // "Limits how many digits to retain after the decimal point for a displayed number."
      precision: "Begränsar hur många siffror som ska behållas efter decimaltecknet för ett tal som visas.",
      // [Auto-translated] "Displays trailing zeros in the fractional part up to the specified precision. For example, with a precision of 2, an input value of 1.2 is displayed as 1.20."
      showTrailingZeros: "Visar efterföljande nollor i den bråkdelade delen upp till angiven precision. Till exempel, med en precision på 2, visas ett indatavärde på 1,2 som 1,20."
    },
    currencymask: {
      // [Auto-translated] "A currency symbol or code displayed with the value. The region's symbol is used by default. Clear this property to display no symbol."
      currencySymbol: "En valutasymbol eller kod visas med värdet. Regionens symbol används som standard. Rensa denna egenskap för att visa ingen symbol.",
      // [Auto-translated] "Specifies the positions of the number, currency symbol, and minus sign. The pattern can contain the following placeholders:<br>`@` - Currency symbol or code.<br>`#` - Number.<br>`-` - Position of the minus sign in negative values (if omitted, the minus sign is placed at the beginning)."
      currencyPattern: "Specificerar positionerna för siffran, valutasymbolen och minustecknet. Mönstret kan innehålla följande platshållare: <br>'@' - Valutasymbol eller kod.<br> '#' - Nummer. <br>'-' - Minustecknets position i negativa värden (om det utelämnas placeras minustecknet i början)."
    },
    theme: {
      // "This setting applies only to questions outside of a panel."
      isPanelless: "Den här inställningen gäller endast för frågor utanför en panel.",
      // "Sets a supplementary color that highlights key survey elements."
      primaryColor: "Ställer in en extra färg som framhäver viktiga undersökningselement.",
      // "Adjusts the transparency of panels and question boxes relative to the survey background."
      panelBackgroundTransparency: "Justerar transparensen för paneler och frågerutor i förhållande till undersökningens bakgrund.",
      // "Adjusts the transparency of input elements relative to the survey background."
      questionBackgroundTransparency: "Justerar transparensen för indataelement i förhållande till undersökningens bakgrund.",
      // "Sets the corner radius for all rectangular elements. Enable the Advanced Mode if you want to set individual corner radius values for input elements or panels and question boxes."
      cornerRadius: "Anger hörnradien för alla rektangulära element. Aktivera Avancerat läge om du vill ställa in individuella hörnradievärden för inmatningselement eller paneler och frågerutor.",
      // [Auto-translated] "Sets the main background color of the survey."
      "--sjs2-color-utility-surface-survey": "Sätter huvudfärgen på bakgrunden i undersökningen."
    },
    header: {
      // "The \"Same as container\" option auto-adjusts the header content area width to fit into the HTML element the survey is placed in."
      inheritWidthFrom: "Alternativet \"Samma som behållare\" justerar automatiskt bredden på rubrikens innehållsområde så att det passar in i HTML-elementet som undersökningen placeras i.",
      // [Auto-translated] "The width of the header area that contains the survey title and description, measured in pixels."
      textAreaWidth: "Bredden på rubrikområdet som innehåller undersökningens titel och beskrivning, mätt i pixlar.",
      // [Auto-translated] "When enabled, the top of the survey overlays the bottom of the header."
      overlapEnabled: "När det här alternativet är aktiverat täcker den övre delen av undersökningen den nedre delen av sidhuvudet.",
      // [Auto-translated] "When set to 0, the height is calculated automatically to accommodate the header's content."
      mobileHeight: "När värdet är 0 beräknas höjden automatiskt för att passa rubrikens innehåll."
    },
    // "The \"Same as container\" option auto-adjusts the progress bar area width to fit into the HTML element the survey is placed in."
    progressBarInheritWidthFrom: "Alternativet \"Samma som behållare\" justerar automatiskt förloppsindikatorns bredd så att den passar in i HTML-elementet som undersökningen är placerad i.",
    // [Auto-translated] "Used when the 'Survey layout' is set to 'Single input field per page'. In this layout, the matrix is split so that each input field appears on a separate page. Use the {rowIndex} placeholder to insert auto numbering, {rowTitle} or {rowName} to reference the row's title or ID, and {row.columnid} to include the value of a specific matrix column."
    singleInputTitleTemplate: "Används när 'Undersökningslayout' är inställt på 'Enskilt inmatningsfält per sida'. I den här layouten är matrisen uppdelad så att varje inmatningsfält visas på en separat sida. Använd platshållaren {rowIndex} för att infoga automatisk numrering, {rowTitle} eller {rowName} för att referera till radens rubrik eller ID och {row.columnid} för att inkludera värdet för en specifik matriskolumn."
  },
  // Properties
  p: {
    title: {
      // [Auto-translated] "title"
      name: "Titel",
      // "Leave it empty, if it is the same as 'Name'"
      title: "Lämna den tom, ifall det är samma som 'Name'"
    },
    // [Auto-translated] "Allow multiple selection"
    multiSelect: "Tillåt flera val",
    // [Auto-translated] "Show image and video captions"
    showLabel: "Visa bildtexter för bilder och videor",
    // [Auto-translated] "Swap the order of Yes and No"
    swapOrder: "Byt ordning på Ja och Nej",
    // [Auto-translated] "Value"
    value: "Värde",
    // [Auto-translated] "Tab alignment"
    tabAlign: "Justering av tabb",
    // [Auto-translated] "File source type"
    sourceType: "Typ av filkälla",
    // [Auto-translated] "Default camera"
    cameraFacingMode: "Standardkamera",
    // [Auto-translated] "Fit to container"
    fitToContainer: "Passa till behållare",
    // [Auto-translated] "Set value expression"
    setValueExpression: "Ange värde-uttryck",
    // "Description"
    description: "description", // Auto-generated string
    // [Auto-translated] "Logo fit"
    logoFit: "Logotyp passform",
    // [Auto-translated] "Pages"
    pages: "Sidor", // Auto-generated string
    // [Auto-translated] "Questions"
    questions: "Frågor", // Auto-generated string
    // "Triggers"
    triggers: "triggers",
    // [Auto-translated] "Custom variables"
    calculatedValues: "Anpassade variabler",
    // [Auto-translated] "Survey id"
    surveyId: "Undersöknings-id", // Auto-generated string
    // [Auto-translated] "Survey post id"
    surveyPostId: "Post-id för undersökning", // Auto-generated string
    // [Auto-translated] "Survey show data saving"
    surveyShowDataSaving: "Undersökning visar datasparande", // Auto-generated string
    // [Auto-translated] "Question description alignment"
    questionDescriptionLocation: "Justering av frågebeskrivning",
    // [Auto-translated] "Progress bar type"
    progressBarType: "Typ av förloppsindikator", // Auto-generated string
    // [Auto-translated] "Show table of contents (TOC)"
    showTOC: "Visa innehållsförteckning (TOC)",
    // [Auto-translated] "TOC alignment"
    tocLocation: "Justering av innehållsförteckning",
    // [Auto-translated] "Question title pattern"
    questionTitlePattern: "Mönster för frågerubrik", // Auto-generated string
    // [Auto-translated] "Survey width mode"
    widthMode: "Läge för undersökningsbredd",
    // [Auto-translated] "Show brand info"
    showBrandInfo: "Visa varumärkesinformation", // Auto-generated string
    // [Auto-translated] "Use display values in dynamic texts"
    useDisplayValuesInDynamicTexts: "Använda visningsvärden i dynamiska texter",
    // "Visible if"
    visibleIf: "visibleIf", // Auto-generated string
    // [Auto-translated] "Default value expression"
    defaultValueExpression: "Uttryck för standardvärde",
    // [Auto-translated] "Required if"
    requiredIf: "Obligatoriskt om", // Auto-generated string
    // [Auto-translated] "Reset value if"
    resetValueIf: "Återställ värde om",
    // [Auto-translated] "Set value if"
    setValueIf: "Ange värde om",
    // "Validation rules"
    validators: "validators",
    // [Auto-translated] "Bindings"
    bindings: "Bindningar", // Auto-generated string
    // [Auto-translated] "Render as"
    renderAs: "Återge som", // Auto-generated string
    // [Auto-translated] "Attach original items"
    attachData: "Bifoga originalföremål", // Auto-generated string
    // "Choices"
    choices: "choices",
    // "Choices by url"
    choicesByUrl: "choicesByUrl", // Auto-generated string
    // "Currency"
    currency: "currency", // Auto-generated string
    // [Auto-translated] "Cell hint"
    cellHint: "Cell tips", // Auto-generated string
    // [Auto-translated] "Total maximum fraction digits"
    totalMaximumFractionDigits: "Totalt antal maximala bråksiffror", // Auto-generated string
    // [Auto-translated] "Total minimum fraction digits"
    totalMinimumFractionDigits: "Totala minsta bråksiffror", // Auto-generated string
    // "Columns"
    columns: "columns", // Auto-generated string
    // [Auto-translated] "Detail elements"
    detailElements: "Detaljelement", // Auto-generated string
    // [Auto-translated] "Allow adaptive actions"
    allowAdaptiveActions: "Tillåt anpassningsbara åtgärder", // Auto-generated string
    // "Default row value"
    defaultRowValue: "defaultRowValue", // Auto-generated string
    // [Auto-translated] "Auto-expand new row details"
    detailPanelShowOnAdding: "Expandera automatiskt information om ny rad",
    // [Auto-translated] "Choices lazy load enabled"
    choicesLazyLoadEnabled: "Val lat belastning aktiverad", // Auto-generated string
    // [Auto-translated] "Choices lazy load page size"
    choicesLazyLoadPageSize: "Val lat ladda sidstorlek", // Auto-generated string
    // [Auto-translated] "Input field component"
    inputFieldComponent: "Komponent för inmatningsfält", // Auto-generated string
    // [Auto-translated] "Item component"
    itemComponent: "Komponent för objekt", // Auto-generated string
    // [Auto-translated] "Min"
    min: "Min", // Auto-generated string
    // [Auto-translated] "Max"
    max: "Max", // Auto-generated string
    // [Auto-translated] "Min value expression"
    minValueExpression: "Minsta värdeuttryck", // Auto-generated string
    // [Auto-translated] "Max value expression"
    maxValueExpression: "Uttryck för maximalt värde", // Auto-generated string
    // [Auto-translated] "Step"
    step: "Steg", // Auto-generated string
    // [Auto-translated] "Items for auto-suggest"
    dataList: "Objekt för automatiska förslag",
    // "Input field width (in characters)"
    inputSize: "inputSize",
    // [Auto-translated] "Item label width"
    itemTitleWidth: "Bredd på objektetikett",
    // [Auto-translated] "Input value alignment"
    inputTextAlignment: "Justering av indatavärde",
    // [Auto-translated] "Elements"
    elements: "Element", // Auto-generated string
    // [Auto-translated] "Content"
    content: "Innehåll", // Auto-generated string
    // [Auto-translated] "Navigation title"
    navigationTitle: "Navigering titel", // Auto-generated string
    // [Auto-translated] "Navigation description"
    navigationDescription: "Beskrivning av navigering", // Auto-generated string
    // [Auto-translated] "Long tap"
    longTap: "Långt tryck", // Auto-generated string
    // [Auto-translated] "Expand input field dynamically"
    autoGrow: "Expandera inmatningsfältet dynamiskt",
    // [Auto-translated] "Enable resize handle"
    allowResize: "Aktivera handtag för att ändra storlek",
    // [Auto-translated] "Accept carriage return"
    acceptCarriageReturn: "Acceptera retur av transport", // Auto-generated string
    // [Auto-translated] "Display mode"
    displayMode: "Visningsläge",
    // [Auto-translated] "Rate type"
    rateType: "Typ av hastighet", // Auto-generated string
    // "Label"
    label: "label", // Auto-generated string
    // [Auto-translated] "Content mode"
    contentMode: "Innehållsläge",
    // [Auto-translated] "Image and thumbnail fit"
    imageFit: "Bild och miniatyrbild passar",
    // [Auto-translated] "Alt text"
    altText: "Alt-text",
    // [Auto-translated] "Height"
    height: "Höjd", // Auto-generated string
    // [Auto-translated] "Height on smartphones"
    mobileHeight: "Höjd på smartphones",
    // [Auto-translated] "Pen color"
    penColor: "Pennans färg", // Auto-generated string
    // [Auto-translated] "Background color"
    backgroundColor: "Bakgrundsfärg",
    // [Auto-translated] "Template elements"
    templateElements: "Mallelement", // Auto-generated string
    // [Auto-translated] "Operator"
    operator: "Operatör", // Auto-generated string
    // [Auto-translated] "Is variable"
    isVariable: "Är variabel", // Auto-generated string
    // [Auto-translated] "Run expression"
    runExpression: "Kör uttryck", // Auto-generated string
    // [Auto-translated] "Show caption"
    showCaption: "Visa bildtext", // Auto-generated string
    // [Auto-translated] "Icon name"
    iconName: "Ikonens namn", // Auto-generated string
    // [Auto-translated] "Icon size"
    iconSize: "Ikonens storlek", // Auto-generated string
    // [Auto-translated] "Precision"
    precision: "Precision", // Auto-generated string
    // [Auto-translated] "Matrix drag handle area"
    matrixDragHandleArea: "Matrisens draghandtagsområde", // Auto-generated string
    // [Auto-translated] "Background image"
    backgroundImage: "Bakgrundsbild",
    // [Auto-translated] "Background image fit"
    backgroundImageFit: "Anpassa bakgrundsbild", // Auto-generated string
    // [Auto-translated] "Background image attachment"
    backgroundImageAttachment: "Bilaga till bakgrundsbild", // Auto-generated string
    // [Auto-translated] "Background opacity"
    backgroundOpacity: "Bakgrunds opacitet", // Auto-generated string
    // [Auto-translated] "Enable rank dropdown"
    rankDropdownEnabled: "Aktivera rankningsmeny-rullgardinsmeny",
    // [Auto-translated] "Allow selective ranking"
    selectToRankEnabled: "Tillåt selektiv rangordning",
    // [Auto-translated] "Ranking area alignment"
    selectToRankAreasLayout: "Justering av rankningsområde",
    // [Auto-translated] "Text to show if all options are selected"
    selectToRankEmptyRankedAreaText: "Text som ska visas om alla alternativ är markerade",
    // [Auto-translated] "Placeholder text for the ranking area"
    selectToRankEmptyUnrankedAreaText: "Platshållartext för rangordningsområdet",
    // [Auto-translated] "Allow camera access"
    allowCameraAccess: "Tillåt kameraåtkomst", // Auto-generated string
    // [Auto-translated] "Rating icon color mode"
    scaleColorMode: "Färgläge för betygsikon",
    // [Auto-translated] "Smileys color scheme"
    rateColorMode: "Smileys färgschema",
    // [Auto-translated] "Copy display value"
    copyDisplayValue: "Kopiera visningsvärde", // Auto-generated string
    // [Auto-translated] "Column span"
    effectiveColSpan: "Kolumn spännvidd",
    // [Auto-translated] "Progress bar area width"
    progressBarInheritWidthFrom: "Bredd på förloppsindikatorns area",
    // [Auto-translated] "Theme name"
    themeName: "Temats namn"
  },
  theme: {
    // "Advanced mode"
    advancedMode: "Avancerat läge",
    // "Page"
    pageTitle: "Teckensnitt för sidtitel",
    // "Question box"
    questionTitle: "Teckensnitt för frågerubrik",
    // "Input element"
    editorPanel: "Inmatningselement",
    // [Auto-translated] "Lines"
    lines: "Linjer",
    // [Auto-translated] "Default"
    primaryDefaultColor: "Standard",
    // [Auto-translated] "Hover"
    primaryDarkColor: "Sväva",
    // [Auto-translated] "Selected"
    primaryLightColor: "Vald",
    // "Corner radius"
    cornerRadius: "Hörn radie",
    // [Auto-translated] "Default background"
    backcolor: "Standardbakgrund",
    // [Auto-translated] "Hover background"
    hovercolor: "Håll muspekaren bakgrund",
    // [Auto-translated] "Font color"
    fontColor: "Teckenfärg",
    // [Auto-translated] "Background color"
    backgroundColor: "Bakgrundsfärg",
    // [Auto-translated] "Default color"
    primaryForecolor: "Standardfärg",
    // [Auto-translated] "Disabled color"
    primaryForecolorLight: "Inaktiverad färg",
    // [Auto-translated] "Darker"
    borderDefault: "Mörkare",
    // [Auto-translated] "Lighter"
    borderLight: "Tändare",
    // [Auto-translated] "Font family"
    fontFamily: "Teckensnitt familj",
    // [Auto-translated] "Regular"
    fontWeightRegular: "Ordinarie",
    // [Auto-translated] "Heavy"
    fontWeightHeavy: "Tung",
    // [Auto-translated] "Semi-bold"
    fontWeightSemiBold: "Halvfet stil",
    // [Auto-translated] "Bold"
    fontWeightBold: "Djärv",
    // [Auto-translated] "Color"
    color: "Färg",
    // [Auto-translated] "Placeholder color"
    placeholderColor: "Platshållarens färg",
    // [Auto-translated] "Size"
    size: "Storlek",
    // [Auto-translated] "Line height"
    lineHeight: "Linjehöjd",
    // [Auto-translated] "Opacity"
    opacity: "Ogenomskinlighet",
    // [Auto-translated] "X"
    boxShadowX: "X",
    // [Auto-translated] "Y"
    boxShadowY: "Y",
    // [Auto-translated] "Add Shadow Effect"
    boxShadowAddRule: "Lägg till skuggeffekt",
    // [Auto-translated] "Blur"
    boxShadowBlur: "Oskärpa",
    // [Auto-translated] "Spread"
    boxShadowSpread: "Sprida",
    // [Auto-translated] "Drop"
    boxShadowDrop: "Droppe",
    // [Auto-translated] "Inner"
    boxShadowInner: "Inre",
    names: {
      // [Auto-translated] "Default"
      default: "Standard",
      // [Auto-translated] "Contrast"
      contrast: "Kontrast",
      // [Auto-translated] "Borderless"
      borderless: "Marginalfri",
      // [Auto-translated] "Flat"
      flat: "Flat",
      // [Auto-translated] "Plain"
      plain: "Slätt",
      // [Auto-translated] "Soft"
      soft: "Mjuk",
      // [Auto-translated] "3D"
      threedimensional: ".3D",
      // [Auto-translated] "Monochrome"
      monochrome: "Monokromt"
    },
    colors: {
      // [Auto-translated] "Teal"
      teal: "Turkos",
      // [Auto-translated] "Blue"
      blue: "Blå",
      // [Auto-translated] "Purple"
      purple: "Lila",
      // [Auto-translated] "Orchid"
      orchid: "Orkidé",
      // [Auto-translated] "Tulip"
      tulip: "Tulpan",
      // [Auto-translated] "Brown"
      brown: "Brun",
      // [Auto-translated] "Green"
      green: "Grön",
      // [Auto-translated] "Gray"
      gray: "Grå"
    }
  },
  creatortheme: {
    // [Auto-translated] "Primary"
    "--sjs-primary-background-500": "Primär",
    // [Auto-translated] "Secondary"
    "--sjs-secondary-background-500": "Sekundär",
    // [Auto-translated] "UI elements"
    userInterfaceBaseUnit: "Element i användargränssnittet",
    // [Auto-translated] "Font"
    fontScale: "Teckensnitt",
    names: {

    }
  },
  preset: {
    names: {
      // [Auto-translated] "Basic"
      basic: "Grundläggande",
      // [Auto-translated] "Advanced"
      advanced: "Avancerad",
      // [Auto-translated] "Expert"
      expert: "Expert"
    },
    // [Auto-translated] "Preset applied"
    presetApplied: "Förinställning applicerad"
  },
  // Results of survey-core/linter, shown in the JSON tab. A message key is composed as
  linter: {
    // [Auto-translated] "Line: {0}. "
    lineNumber: "Replik: {0}.", // {0} 1-based line number, prefixes an entry of the error list
    fixes: {
      "choices/dead-source": {
        // [Auto-translated] "Use the suggested name"
        setName: "Använd det föreslagna namnet"
      },
      "choices/duplicate": {
        // [Auto-translated] "Remove the repeated item"
        removeItem: "Ta bort det upprepade föremålet"
      },
      "element/unknown-type": {
        // [Auto-translated] "Use the suggested type"
        setType: "Använd den föreslagna typen"
      },
      "expression/unknown-function": {
        // [Auto-translated] "Use the suggested function"
        renameFunction: "Använd den föreslagna funktionen"
      },
      "mask/mismatch": {
        // [Auto-translated] "Use the suggested mask"
        setMaskType: "Använd den föreslagna masken"
      },
      "name/duplicate": {
        // [Auto-translated] "Give the element a free name"
        renameElement: "Ge elementet ett fritt namn"
      },
      "name/reserved": {
        // [Auto-translated] "Give the element a free name"
        renameElement: "Ge elementet ett fritt namn"
      },
      "property/dead": {
        // [Auto-translated] "Remove the property"
        removeKey: "Ta bort fastigheten"
      },
      "property/invalid-value": {
        // [Auto-translated] "Use the nearest allowed value"
        clampToRange: "Använd det närmaste tillåtna värdet",
        // [Auto-translated] "Remove the property"
        removeKey: "Ta bort fastigheten",
        // [Auto-translated] "Use the suggested value"
        useAllowedValue: "Använd det föreslagna värdet"
      },
      "property/not-an-array": {
        // [Auto-translated] "Turn the value into a list"
        wrapInArray: "Omvandla värdet till en lista"
      },
      "property/required": {
        // [Auto-translated] "Give the element a name"
        setName: "Ge grundämnet ett namn"
      },
      "property/unknown": {
        // [Auto-translated] "Remove the property"
        removeKey: "Ta bort fastigheten",
        // [Auto-translated] "Rename the property"
        renameKey: "Byt namn på fastigheten"
      },
      "reference/unknown": {
        // [Auto-translated] "Use the suggested name"
        renameReference: "Använd det föreslagna namnet",
        // [Auto-translated] "Use the suggested name"
        setKeyName: "Använd det föreslagna namnet"
      },
      "trigger/unknown-target": {
        // [Auto-translated] "Use the suggested name"
        setName: "Använd det föreslagna namnet"
      },
      "trigger/unknown-type": {
        // [Auto-translated] "Use the suggested type"
        setType: "Använd den föreslagna typen"
      },
      "validator/unknown-type": {
        // [Auto-translated] "Use the suggested type"
        setType: "Använd den föreslagna typen"
      }
    },
    messages: {
      "expression/syntax": {
        // [Auto-translated] "The expression \"{expression}\" cannot be parsed."
        unparsable: "Uttrycket \"{expression}\" kan inte tolkas."
      },
      "reference/unknown": {
        // [Auto-translated] "\"{name}\" is not found - no question, panel, page, calculated value, or variable with that name exists."
        notFound: "\"{name}\" hittas inte – ingen fråga, ruta, sida, beräknat värde eller variabel med det namnet finns.",
        // [Auto-translated] "\"{segment}\" is not found in {containerType} \"{root}\" (reference: {name})."
        inContainer: "\"{segment}\" finns inte i {containerType} \"{root}\" (referens: {name}).",
        // [Auto-translated] "\"{segment}\" is not found in the \"{scopePrefix}\" scope (reference: {name})."
        scopedUnknown: "\"{segment}\" finns inte i \"{scopePrefix}\"-omfånget (referens: {name}).",
        // [Auto-translated] "The keyName of \"{name}\" names \"{key}\" - \"{name}\" has no {keyNoun} with that name, so duplicate-key validation never runs."
        keyNameNotFound: "KeyName för \"{name}\" som heter \"{key}\" - \"{name}\" har ingen {keyNoun} med det namnet, så validering av dubblettnyckeln körs aldrig.",
        // [Auto-translated] "\"{name}\" is not found."
        functionArgNotFound: "\"{name}\" hittas inte."
      },
      "reference/self": {
        // [Auto-translated] "The {prop} of \"{name}\" references the element itself (reference: {reference})."
        selfReference: "{prop} i \"{name}\" refererar till själva elementet (referens: {reference})."
      },
      "name/duplicate": {
        // [Auto-translated] "The name \"{name}\" is duplicated."
        elementNames: "Namnet \"{name}\" är duplicerat.",
        // [Auto-translated] "The calculated value name \"{name}\" is already used by another calculated value."
        calculatedValueNames: "Det beräknade värdenamnet \"{name}\" används redan av ett annat beräknat värde.",
        // [Auto-translated] "The calculated value \"{name}\" shares its name with another element, so one of them shadows the other."
        calculatedValueShadowsElement: "Det beräknade värdet \"{name}\" delar namn med ett annat element, så det ena skuggar det andra."
      },
      "name/shadowing": {
        // [Auto-translated] "The {nameKindText} \"{name}\" of this {ownerText} is also the built-in survey variable {{builtIn}} - the survey answers {{name}} first, so this one is unreachable in expressions."
        builtInVariable: "{nameKindText} \"{name}\" för denna {ownerText} är också den inbyggda surveyvariabeln {{builtIn}} – undersökningen svarar först på {{name}}, så denna är otillgänglig i uttryck.",
        // [Auto-translated] "The valueName \"{valueName}\" of \"{name}\" shares the value of {otherType} \"{otherName}\", which has no valueName of its own - \"{otherName}\" treats the fields \"{name}\" adds as unknown, and clearIncorrectValues() deletes them. Set its valueName to \"{valueName}\" too."
        valueNameShadowsElement: "valueName \"{valueName}\" i \"{name}\" delar värdet {otherType} \"{otherName}\", som inte har något eget värdeName – \"{otherName}\" behandlar fälten som \"{name}\" lägger till som okända, och clearIncorrectValues() tar bort dem. Sätt även sitt valueName till \"{valueName}\".",
        // [Auto-translated] "The row \"{key}\" of matrixdropdown \"{otherName}\" is also {sharedKeyText} \"{name}\" sharing its value - a cell object and a single value cannot both live under one key; the runtime keeps one and deletes the other."
        dropdownRowConflict: "Raden \"{key}\" i matrixdropdown-menyn \"{otherName}\" är också {sharedKeyText} \"{name}\" som delar sitt värde – ett cellobjekt och ett enda värde kan inte båda ligga under en nyckel; körtiden behåller den ena och tar bort den andra.",
        // [Auto-translated] "The {type} \"{name}\" shares the data key \"{dataKey}\" with {otherType} \"{otherName}\" - it keeps {shapeText} there, while \"{otherName}\" keeps {otherShapeText}; one cannot hold the other's value, so clearIncorrectValues() deletes it."
        valueShapeConflict: "{type} \"{name}\" delar datanyckeln \"{dataKey}\" med {otherType} \"{otherName}\" – den behåller {shapeText}} där, medan \"{otherName}\" behåller {otherShapeText}; en kan inte hålla den andres värde, så clearIncorrectValues() tar bort det.",
        // [Auto-translated] "The data key \"{dataName}\" is also the comment key of \"{base}\" (its data key plus \"{suffix}\") - one write silently overwrites the other."
        commentKeyCollision: "Datanyckeln \"{dataName}\" är också kommentarsnyckeln till \"{base}\" (dess datanyckel plus \"{suffix}\") – en skrivning skriver tyst över den andra.",
        // [Auto-translated] "The data key \"{dataName}\" is also the totals key of \"{base}\" (its data key plus \"{suffix}\") - one write silently overwrites the other."
        totalKeyCollision: "Datanyckeln \"{dataName}\" är också totalnyckeln för \"{base}\" (dess datanyckel plus \"{suffix}\") – en skrivning skriver tyst över den andra.",
        // [Auto-translated] "The {trigger} trigger sets the variable \"{name}\", which is also the data key of question \"{questionName}\" - the variable answers {{name}} from then on, not the question."
        variableShadowsQuestion: "{trigger}-triggern sätter variabeln \"{name}\", som också är datanyckeln för frågan \"{questionName}\" – variabeln svarar {{name}} från och med då, inte frågan."
      },
      "name/reserved": {
        // [Auto-translated] "The name \"{name}\" is reserved - a member of Object.prototype."
        questionName: "Namnet \"{name}\" är reserverat – en medlem i Object.prototype.",
        // [Auto-translated] "The valueName \"{valueName}\" of \"{name}\" is reserved - a member of Object.prototype."
        valueName: "valueName \"{valueName}\" i \"{name}\" är reserverat – en medlem i Object.prototype.",
        // [Auto-translated] "The column \"{name}\" of \"{matrixName}\" is reserved - a member of Object.prototype."
        columnName: "Kolumnen \"{name}\" i \"{matrixName}\" är reserverad – en medlem i Object.prototype.",
        // [Auto-translated] "The item \"{name}\" of \"{questionName}\" is reserved - a member of Object.prototype."
        itemName: "Föremålet \"{name}\" i \"{questionName}\" är reserverat – en medlem i Object.prototype.",
        // [Auto-translated] "The row \"{rowValue}\" of \"{name}\" is reserved - a member of Object.prototype."
        rowValue: "Raden \"{rowValue}\" i \"{name}\" är reserverad – en medlem i Object.prototype.",
        // [Auto-translated] "The calculated value \"{name}\" is reserved - a member of Object.prototype."
        calculatedValueName: "Det beräknade värdet \"{name}\" är reserverat – en medlem i Object.prototype."
      },
      "element/unknown-type": {
        // [Auto-translated] "\"{name}\" has an unknown type \"{type}\"."
        unknownType: "\"{name}\" har en okänd typ \"{type}\".",
        // [Auto-translated] "\"{name}\" has no type - an element without a type is dropped."
        missingType: "\"{name}\" har ingen typ – ett element utan typ tas bort."
      },
      "property/unknown": {
        // [Auto-translated] "\"{key}\" is not a property of {ownerText} ({className})."
        unknownProperty: "\"{key}\" är inte en egenskap hos {ownerText} ({className})."
      },
      "property/dead": {
        // [Auto-translated] "\"{key}\" of {ownerText} is not serializable - it takes effect on load, and is dropped from the JSON whenever the survey is saved again."
        notSerializable: "\"{key}\" i {ownerText} är inte serialiserbar – den börjar gälla vid inlastning och tas bort från JSON varje gång undersökningen sparas igen.",
        // [Auto-translated] "\"{key}\" and \"{aliasKey}\" of {ownerText} are two names of one property - the run time applies them in the order the JSON writes them, so \"{winner}\" wins."
        aliasDuplicate: "\"{key}\" och \"{aliasKey}\" i {ownerText} är två namn på en och samma egenskap – körtiden tillämpar dem i den ordning JSON skriver dem, så \"{winner}\" vinner.",
        // [Auto-translated] "\"{key}\" is set on \"{name}\", but inputType \"{inputType}\" has no bounds - the run time ignores it."
        inertMinMax: "\"{key}\" är satt på \"{name}\", men inputType \"{inputType}\" har inga begränsningar – körtiden ignorerar det."
      },
      "property/invalid-value": {
        // [Auto-translated] "The {key} of {ownerText} is {valueText} - not one of the allowed values ({allowedText})."
        notInChoices: "{nyckel} i {ownerText} är {valueText} – inte ett av de tillåtna värdena ({allowedText}).",
        // [Auto-translated] "The {key} of {ownerText} is {value}, outside its allowed range {rangeText}."
        outOfRange: "{nyckel} i {ownerText} är {value}, utanför dess tillåtna intervall {rangeText}.",
        // [Auto-translated] "The valueName \"{valueName}\" of \"{name}\" contains a \".\" - expressions read {{valueName}} as a path into \"{rootKey}\", so the data key itself can never be addressed."
        valueNameDotted: "valueName \"{valueName}\" av \"{name}\" innehåller ett \".\" - uttryck läses {{valueName}} som en väg in till \"{rootKey}\", så datanyckeln kan aldrig adresseras."
      },
      "property/required": {
        // [Auto-translated] "{ownerText} has no \"{key}\" - the property is required for a {className}."
        missing: "{ownerText} har ingen \"{key}\" – egenskapen krävs för en {className}.",
        // [Auto-translated] "The name of the {className} is {valueText}, not a string - the survey cannot load it."
        notAString: "Namnet på {className} är {valueText}, inte en sträng – undersökningen kan inte ladda den."
      },
      "property/not-an-array": {
        // [Auto-translated] "The \"{key}\" of {ownerText} is not an array - the property holds a list, and the run time wraps the value into a one-item array."
        notAnArray: "\"{key}\" i {ownerText} är inte en array – egenskapen innehåller en lista, och körtiden slår in värdet i en array med ett enda element."
      },
      "variable/collision": {
        // [Auto-translated] "The variable definition declares \"{variable}\", which is also the data key of question \"{name}\" - setting the variable deletes the answer stored under that key, and {{name}} answers the host value from then on."
        questionShadowed: "Variabeldefinitionen deklarerar \"{variabel}\", som också är datanyckeln för frågan \"{name}\" – att sätta variabeln tar bort svaret som lagrats under den nyckeln, och {{name}} svarar på värdvärdet från och med då.",
        // [Auto-translated] "The variable definition declares \"{variable}\", which is also the name of calculated value \"{name}\" - both write the same slot, and whichever runs last wins."
        calculatedValueShadowed: "Variabeldefinitionen deklarerar \"{variabel}\", vilket också är namnet på det beräknade värdet \"{name}\" – båda skriver samma slot, och den som körs sist vinner."
      },
      "variable/preset": {
        // [Auto-translated] "variablePresets.definition is not a survey JSON object, so no variable is declared and no preset value can be checked."
        definitionNotAnObject: "variablePresets.definition är inte ett survey JSON-objekt, så ingen variabel deklareras och inget förinställt värde kan kontrolleras.",
        // [Auto-translated] "variablePresets.presets is not an array, so no preset is declared."
        presetsNotAnArray: "variablePresets.presets är inte en array, så ingen preset deklareras.",
        // [Auto-translated] "Preset #{index} is not an object."
        presetNotAnObject: "Preset #{index} är inte ett objekt.",
        // [Auto-translated] "Preset #{index} has no name, so nothing can reference it."
        presetNameMissing: "Preset #{index} har inget namn, så inget kan referera till den.",
        // [Auto-translated] "Preset \"{preset}\" carries no variables object, so it sets nothing."
        presetVariablesNotAnObject: "Preset \"{preset}\" innehåller inget variabelobjekt, så det sätter ingenting.",
        // [Auto-translated] "Preset \"{preset}\" is declared twice - a lookup by that name answers with the first one."
        duplicateName: "Preset \"{preset}\" deklareras två gånger – en sökning med det namnet svarar med den första.",
        // [Auto-translated] "Preset \"{preset}\" sets \"{variable}\", which the variable definition does not declare."
        unknownVariable: "Preset \"{preset}\" sätter \"{variabel}\", vilket variabeldefinitionen inte deklarerar.",
        // [Auto-translated] "Preset \"{preset}\" sets \"{variable}\" to a value the variable definition rejects: {errors}"
        invalidValue: "Förinställningen \"{förinställning}\" sätter \"{variabel}\" till ett värde som variabeldefinitionen avvisar: {errors}"
      },
      "expression/unknown-function": {
        // [Auto-translated] "The function \"{functionName}\" is not registered."
        notRegistered: "Funktionen \"{functionName}\" är inte registrerad."
      },
      "cycle/calculated-value": {
        // [Auto-translated] "The calculated value \"{names}\" references itself in its own expression."
        self: "Det beräknade värdet \"{names}\" refererar till sig självt i sitt eget uttryck.",
        // [Auto-translated] "Calculated values {names} depend on each other."
        loop: "Beräknade värden {namn} beror på varandra."
      },
      "cycle/trigger": {
        // [Auto-translated] "The trigger reacts to the value it sets itself (\"{setToName}\")."
        self: "Triggern reagerar på det värde den sätter (\"{setToName}\").",
        // [Auto-translated] "Triggers form a loop through the values they set: {setRoots}."
        loop: "Triggers bildar en loop genom de värden de sätter: {setRoots}."
      },
      "cycle/value-write": {
        // [Auto-translated] "The {label} computes the value it writes from that value itself - each run starts from the previous result, so the value depends on how many times it runs."
        self: "{label} beräknar det värde den skriver från det värdet själv – varje körning börjar från det föregående resultatet, så värdet beror på hur många gånger den körs.",
        // [Auto-translated] "The {label} only copies the value it writes, so it never sets a value."
        copiesItself: "{label} kopierar bara det värde den skriver, så den anger aldrig något värde.",
        // [Auto-translated] "Values are written in a loop: {chain}. Each write reruns the expressions that read it, so the final values depend on the order the questions are answered in."
        loop: "Värden skrivs i en loop: {chain}. Varje skrivning kör om uttrycken som läste dem, så de slutgiltiga värdena beror på i vilken ordning frågorna besvaras."
      },
      "expression/unknown-choice": {
        // [Auto-translated] "The condition compares \"{name}\" to {values} - not among its choices. Available: {available}."
        notAmongChoices: "Villkoret jämför \"{name}\" med {values} – inte bland dess val. Tillgängligt: {available}.",
        // [Auto-translated] "The condition compares \"{name}\" to {values} - no choice value contains it. Available: {available}."
        noChoiceContains: "Villkoret jämför \"{name}\" med {values} – inget valvärde innehåller det. Tillgängligt: {available}."
      },
      "expression/type-mismatch": {
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" ({questionType}) has no value to compare."
        "no-value": "Villkoret tillämpar \"{operator}\" på \"{name}\": \"{recordName}\" ({questionType}) har inget värde att jämföra med.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" holds {valueShapeText} - ordering and arithmetic operators do not apply to it."
        "non-scalar": "Villkoret gäller \"{operator}\" för \"{name}\": \"{recordName}\" gäller {valueShapeText} – ordning och aritmetiska operatorer gäller inte för det.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is a boolean question - ordering operators do not apply to it."
        "boolean-ordering": "Villkoret gäller \"{operator}\" på \"{name}\": \"{recordName}\" är en boolesk fråga – ordningsoperatorer gäller inte för den.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is a text question - its value is a string, so numeric comparison relies on implicit conversion."
        "text-ordering": "Villkoret gäller \"{operator}\" på \"{name}\": \"{recordName}\" är en textfråga – dess värde är en sträng, så numerisk jämförelse bygger på implicit konvertering.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" holds a date string - comparing it to the number {constValue} cannot hold."
        "date-vs-number": "Villkoret tillämpar \"{operator}\" på \"{name}\": \"{recordName}\" håller en datumsträng – att jämföra den med det tal {constValue} inte kan gälla.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is numeric - comparing it to the string \"{constValue}\" cannot hold."
        "number-vs-string": "Villkoret gäller \"{operator}\" på \"{name}\": \"{recordName}\" är numeriskt – att jämföra det med strängen \"{constValue}\" kan inte gälla.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" holds an array of selected values, so \"=\" compares the whole array."
        "array-vs-scalar": "Villkoret tillämpar \"{operator}\" på \"{name}\": \"{recordName}\" innehåller en array av valda värden, så \"=\" jämför hela arrayen.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is a boolean question - comparing it to {constValue} cannot hold."
        "boolean-vs-const": "Villkoret gäller \"{operator}\" på \"{name}\": \"{recordName}\" är en boolesk fråga – att jämföra med {constValue} kan inte gälla."
      },
      "expression/contradiction": {
        // [Auto-translated] "The {prop} \"{expression}\" is always false, so \"{name}\" is never shown."
        alwaysFalse: "{prop} \"{uttryck}\" är alltid falskt, så \"{name}\" visas aldrig.",
        // [Auto-translated] "The {prop} \"{expression}\" never holds, because {facts}."
        alwaysFalseViaConstants: "{prop} \"{uttryck}\" gäller aldrig, eftersom {fakta}.",
        // [Auto-translated] "The {prop} \"{expression}\" never holds - no allowed value satisfies it: {facts}."
        outOfRange: "{prop} \"{uttryck}\" gäller aldrig – inget tillåtet värde uppfyller det: {fakta}.",
        // [Auto-translated] "The {prop} \"{expression}\" contradicts itself: {facts}."
        unsatisfiable: "{prop} \"{uttryck}\" motsäger sig själv: {fakta}."
      },
      "expression/meaningless-condition": {
        // [Auto-translated] "The {prop} \"{expression}\" is always true, so it decides nothing."
        alwaysTrue: "{prop} \"{uttryck}\" är alltid sant, så den avgör ingenting.",
        // [Auto-translated] "The {prop} \"{expression}\" is arithmetic, not a comparison, so it never gives a yes or no."
        notABoolean: "{prop} \"{uttryck}\" är aritmetik, inte en jämförelse, så den ger aldrig ett ja eller nej.",
        // [Auto-translated] "Part of the {prop} \"{expression}\" has a result that is known upfront."
        meaninglessFragment: "En del av {prop} \"{expression}\" har ett resultat som är känt i förväg.",
        // [Auto-translated] "The {prop} \"{expression}\" always holds, because {facts} - it decides nothing."
        alwaysTrueViaConstants: "{prop} \"{uttryck}\" gäller alltid, eftersom {fakta} – den avgör ingenting."
      },
      "expression/no-reference": {
        // [Auto-translated] "The {prop} \"{expression}\" does not read any question or variable."
        noReference: "{prop} \"{expression}\" läser ingen fråga eller variabel."
      },
      "value/not-a-choice": {
        // [Auto-translated] "The default value of \"{name}\" is {valuesText}, which it can never hold. Allowed: {availableText}."
        defaultValue: "Standardvärdet för \"{name}\" är {valuesText}, vilket den aldrig kan hålla. Tillåtet: {availableText}.",
        // [Auto-translated] "The correct answer of \"{name}\" is {valuesText}, which it can never hold. Allowed: {availableText}."
        correctAnswer: "Det korrekta svaret på \"{name}\" är {valuesText}, vilket den aldrig kan hålla. Tillåtet: {availableText}.",
        // [Auto-translated] "The trigger sets \"{name}\" to {valuesText}, which it can never hold. Allowed: {availableText}."
        triggerSetValue: "Triggern sätter \"{name}\" till {valuesText}, vilket den aldrig kan hålla. Tillåtet: {availableText}.",
        // [Auto-translated] "The default row value sets \"{name}\" to {valuesText}, which it can never hold. Allowed: {availableText}."
        defaultRowValue: "Standardvärdet på raden sätter \"{name}\" till {valuesText}, vilket det aldrig kan hålla. Tillåtet: {availableText}.",
        // [Auto-translated] "The default panel value sets \"{name}\" to {valuesText}, which it can never hold. Allowed: {availableText}."
        defaultPanelValue: "Standardpanelvärdet sätter \"{name}\" till {valuesText}, vilket det aldrig kan hålla. Tillåtet: {availableText}.",
        // [Auto-translated] "The {prop} of \"{name}\" names \"{key}\" - no such row. Available: {availableText}."
        unknownRowKey: "{prop} av \"{name}\" heter \"{key}\" – ingen sådan rad. Tillgänglig: {availableText}.",
        // [Auto-translated] "The {prop} of \"{name}\" names \"{key}\" - no such column. Available: {availableText}."
        unknownColumnKey: "{prop} i \"{name}\" nämner \"{key}\" – ingen sådan kolumn. Tillgänglig: {availableText}.",
        // [Auto-translated] "The {prop} of \"{name}\" names \"{key}\" - no such template question. Available: {availableText}."
        unknownQuestionKey: "{prop} av \"{name}\" namnger \"{key}\" – ingen sådan mallfråga. Tillgänglig: {availableText}.",
        // [Auto-translated] "The copyvalue trigger copies \"{fromName}\" into \"{setToName}\", but \"{fromName}\" holds {sourceShapeText} and \"{setToName}\" holds {targetShapeText}."
        copyValueShape: "Copyvalue-triggern kopierar \"{fromName}\" till \"{setToName}\", men \"{fromName}\" håller {sourceShapeText} och \"{setToName}\" håller {targetShapeText}.",
        // [Auto-translated] "The copyvalue trigger copies \"{fromName}\" into \"{setToName}\", but no value of \"{fromName}\" is among the values \"{setToName}\" can hold. Allowed: {availableText}."
        copyValueNoOverlap: "Copyvalue-triggern kopierar \"{fromName}\" till \"{setToName}\", men inget värde av \"{fromName}\" finns bland de värden \"{setToName}\" kan innehålla. Tillåtet: {availableText}."
      },
      "choices/dead-source": {
        // [Auto-translated] "\"{name}\" copies its choices from \"{source}\", but no question with that name exists."
        missing: "\"{name}\" kopierar sina val från \"{source}\", men det finns ingen tvekan om det namnet.",
        // [Auto-translated] "\"{name}\" copies its choices from itself."
        self: "\"{name}\" kopierar sina val från sig själv.",
        // [Auto-translated] "\"{name}\" copies its choices from \"{source}\" ({sourceType}), which provides neither choices nor an array of values."
        "not-a-source": "\"{name}\" kopierar sina val från \"{source}\" ({sourceType}), som varken ger val eller en uppsättning värden.",
        // [Auto-translated] "\"{name}\" reads {prop} \"{field}\" from \"{source}\", but {sourceType} \"{source}\" has no such {fieldNoun}."
        "missing-field": "\"{name}\" läser {prop} \"{field}\" från \"{source}\", men {sourceType} \"{source}\" har inget sådant {fieldNoun}."
      },
      "choices/duplicate": {
        // [Auto-translated] "Another item of the {prop} of \"{name}\" already has the value {valueText} - the run time keeps both items."
        duplicateValue: "Ett annat element i {prop} i \"{name}\" har redan värdet {valueText} – körtiden behåller båda objekten.",
        // [Auto-translated] "The choices of \"{name}\" contain {valueText} while {toggleProp} is on - it collides with the built-in {specialItemText} item."
        specialItemCollision: "Valen \"{name}\" innehåller {valueText} medan {toggleProp} är på – den kolliderar med det inbyggda {specialItemText}-objektet."
      },
      "trigger/unknown-target": {
        // [Auto-translated] "The {trigger} trigger targets page \"{name}\", which does not exist."
        pageNotFound: "{trigger}-triggern riktar sig mot sidan \"{name}\", som inte existerar.",
        // [Auto-translated] "The {trigger} trigger targets \"{name}\", but {containerType} \"{root}\" has no {segmentNoun} \"{segment}\"."
        segmentNotFound: "{trigger}-triggern riktar sig mot \"{name}\", men {containerType} \"{root}\" har ingen {segmentNoun} \"{segment}\".",
        // [Auto-translated] "The {trigger} trigger {verb} \"{name}\", but no {kindText} with that name exists."
        rootNotFound: "{trigger}-triggern {verb} \"{name}\", men det finns ingen {kindText} med det namnet."
      },
      "trigger/unknown-type": {
        // [Auto-translated] "The trigger type \"{type}\" is not known."
        unknownType: "Triggertypen \"{type}\" är inte känd.",
        // [Auto-translated] "The trigger has no type."
        noType: "Avtryckaren har ingen typ."
      },
      "validator/unknown-type": {
        // [Auto-translated] "The validator type \"{type}\" of \"{name}\" is not known."
        unknownType: "Valideringstypen \"{type}\" för \"{name}\" är inte känd.",
        // [Auto-translated] "A validator of \"{name}\" has no type."
        noType: "En validerare av \"{name}\" har ingen typ."
      },
      "validator/dead": {
        // [Auto-translated] "The {validatorType} validator of \"{name}\" {effectText}: {causeText} ({questionType})."
        wrongValueShape: "{validatorType}-validatorn av \"{name}\" {effectText}: {causeText} ({questionType}).",
        // [Auto-translated] "The {validatorType} validator of \"{name}\" requires at least {min} and at most {max} - no answer satisfies it."
        minAboveMax: "{validatorType}-validatorn för \"{name}\" kräver minst {min} och högst {max} – inget svar uppfyller den.",
        // [Auto-translated] "The answercount validator of \"{name}\" requires at least {minCount} answers, above the {selectable} choices that can be selected together."
        minCountAboveChoices: "Answercount-validatorn för \"{name}\" kräver minst {minCount}-svar, ovanför de {selectable}-alternativ som kan väljas tillsammans.",
        // [Auto-translated] "The regex validator of \"{name}\" has a pattern the engine rejects: {error}."
        invalidRegex: "Regex-validatorn av \"{name}\" har ett mönster som motorn avvisar: {error}.",
        // [Auto-translated] "The expression validator of \"{name}\" has no expression, so it always passes."
        emptyExpression: "Uttrycksvalidatorn för \"{name}\" har inget uttryck, så det går alltid igenom."
      },
      "element/count-contradiction": {
        // [Auto-translated] "The {minProp} of \"{name}\" is {min}, above its {maxProp} of {max} - the run time silently adjusts one of them."
        minAboveMax: "{minProp} av \"{name}\" är {min}, över dess {maxProp} av {max} – körtiden justerar tyst en av dem.",
        // [Auto-translated] "The {countProp} of \"{name}\" is {count}, {direction} its {boundProp} of {bound} - the run time clamps it."
        countOutOfBounds: "{countProp} av \"{name}\" är {count}, {direction} dess {boundProp} av {bound} – körtiden klämmer den.",
        // [Auto-translated] "The {stepProp} of \"{name}\" is {step}, but the range it steps through ({minProp}..{maxProp}) spans only {range} - the run time clamps it."
        stepAboveRange: "{stepProp} av \"{name}\" är {step}, men intervallet det går igenom ({minProp}.. {maxProp}) sträcker sig endast över {range} – körtiden klämmer det.",
        // [Auto-translated] "The minSelectedChoices of \"{name}\" is {min}, above the {selectable} choices that can be selected together - the question can never be answered."
        minAboveChoicesCount: "minSelectedChoices i \"{name}\" är {min}, ovanför de {selectable} val som kan väljas tillsammans – frågan kan aldrig besvaras."
      },
      "element/never-visible": {
        // [Auto-translated] "\"{name}\" can never become visible: its visibleIf reads {reads}, which {deadClause}, so the condition never holds."
        dependsOnDeadValue: "\"{name}\" kan aldrig bli synligt: dess visibleIf läser {reads}, vilket {deadClause}, så villkoret gäller aldrig."
      },
      "mask/mismatch": {
        // [Auto-translated] "The maskType \"{maskType}\" of \"{name}\" is not a known mask - the run time falls back to no mask at all."
        unknownMaskType: "MaskType \"{maskType}\" i \"{name}\" är inte en känd mask – körtiden faller tillbaka till att det inte finns någon mask alls.",
        // [Auto-translated] "The maskSettings of \"{name}\" set \"{key}\", which is not a property of the \"{maskType}\" mask - the run time drops it silently."
        unknownSettingsKey: "MaskSettings för \"{name}\" sätter \"{key}\", vilket inte är en egenskap hos \"{maskType}\"-masken – körtiden släpper den tyst.",
        // [Auto-translated] "The maskSettings of \"{name}\" are set without a maskType - the run time keeps only \"saveMaskedValue\" and drops the rest."
        settingsWithoutMask: "MaskInställningarna för \"{name}\" är satta utan maskType – körtiden behåller bara \"saveMaskedValue\" och tar bort resten.",
        // [Auto-translated] "The {maskType} mask of \"{name}\" applies to no input: inputType \"{inputType}\" is masked only for text and tel."
        maskInertForInputType: "{maskType}-masken \"{name}\" gäller ingen inmatning: inputType \"{inputType}\" är endast maskerad för text och tel.",
        // [Auto-translated] "The datetime mask of \"{name}\" sets min/max without a pattern - the bounds apply to the pattern's date parts, so without one they do nothing."
        minMaxWithoutPattern: "Datetime-masken \"{name}\" sätter min/max utan ett mönster – gränserna gäller för mönstrets datumdelar, så utan en gör de ingenting.",
        // [Auto-translated] "The {maskType} mask of \"{name}\" allows at least {min} and at most {max} - no value satisfies it."
        minAboveMax: "{maskType}-masken \"{name}\" tillåter minst {min} och högst {max} – inget värde uppfyller den."
      },
      "page/empty": {
        // [Auto-translated] "The dynamic panel \"{name}\" has an empty template - its panels have nothing to render."
        emptyTemplate: "Den dynamiska panelen \"{name}\" har en tom mall – dess paneler har inget att rendera.",
        // [Auto-translated] "The {kindText} \"{name}\" has no elements."
        noElements: "{kindText} \"{name}\" har inga element.",
        // [Auto-translated] "The {kindText} \"{name}\" has no elements that can ever render - every element is hidden, guarded by a condition that never holds, or empty."
        noRenderableElements: "{kindText} \"{name}\" har inga element som någonsin kan renderas – varje element är dolt, skyddat av ett villkor som aldrig gäller, eller tomt.",
        // [Auto-translated] "The detail elements of \"{name}\" are never shown: its detailPanelMode is \"none\", which is the default."
        detailElementsHidden: "Detaljelementen i \"{name}\" visas aldrig: dess detailPanelMode är \"none\", vilket är standard."
      }
    },
    // Clauses appended to a base message, in this order
    suffixes: {
      // [Auto-translated] "Position: {0}."
      atPosition: "Position: {0}.", // {0} character offset
      // [Auto-translated] "It was built from the legacy name, operator and value properties of the trigger."
      fromLegacyTrigger: "Den byggdes utifrån triggerns äldre namn-, operator- och värdeegenskaper.",
      // [Auto-translated] "Inside: {0}."
      inScope: "Inuti: {0}.", // {0} name of the namespace
      // [Auto-translated] "Did you mean \"{0}\"?"
      didYouMean: "Menade du \"{0}\"?",
      // [Auto-translated] "If it is a custom component, pass its definition to the linter to enable full analysis."
      customComponentHint: "Om det är en anpassad komponent, skicka dess definition till lintern för att möjliggöra fullständig analys.",
      // [Auto-translated] "Register the function before linting, or list it in the linter options."
      registerFunctionHint: "Registrera funktionen innan linting, eller lista den i linter-alternativen.",
      // [Auto-translated] "A misspelled type is silently dropped at run time, and a custom trigger is not covered by the target and cycle checks."
      triggerTypeDroppedHint: "En felstavad typ släpps tyst under körning, och en anpassad trigger täcks inte av mål- och cykelkontrollerna.",
      // [Auto-translated] "If it is a variable set at run time, list it in the linter options."
      knownVariablesHint: "Om det är en variabel som är inställd vid körning, lista den i linter-alternativen.",
      // [Auto-translated] "The loop may be unreachable if the trigger conditions never hold together - verify the expressions."
      loopMayBeUnreachable: "Loopen kan vara ouppnåelig om triggervillkoren aldrig håller ihop – verifiera uttrycken.",
      // [Auto-translated] "A defaultValueExpression applies only until its question is answered."
      defaultValueExpressionNote: "En defaultValueExpression gäller endast tills dess fråga har besvarats.",
      // [Auto-translated] "In expression: {0}"
      inExpression: "I uttryck: {0}", // {0} the expression the defect was found in
      // [Auto-translated] "Referenced in bindings."
      inBindings: "Refereras i bindningar.",
      // [Auto-translated] "Referenced in the choicesByUrl {0}."
      inChoicesByUrl: "Refererad i valen ByUrl {0}.", // {0} the url or the path property
      // [Auto-translated] "Referenced in the \"{0}\" text."
      inText: "Refererat i texten \"{0}\".", // {0} the localizable property the text belongs to
      // [Auto-translated] "{0}() reads that name from every entry of {1} \"{2}\"."
      functionArgInContainer: "{0} () läser det namnet från varje post i {1} \"{2}\".",
      // [Auto-translated] "The {0}() argument names no question, panel or page."
      functionArgStandalone: "{0}()-argumentet nämner ingen fråga, panel eller sida.",
      // [Auto-translated] "The deserializer drops a key it does not know."
      deserializerDropsKey: "Deserializern tappar en nyckel den inte känner till.",
      // [Auto-translated] "The deserializer drops a validator it cannot resolve, so nothing validates."
      validatorDroppedHint: "Deserializern tappar en validator som den inte kan lösa, så inget validerar.",
      // [Auto-translated] "The inputType is \"{0}\"."
      validatorInputType: "InputType är \"{0}\".",
      // [Auto-translated] "It is the data key of \"{0}\"."
      dataKeyOwner: "Det är datanyckeln för \"{0}\"." // {0} the element that answers under it
    },
    // The facts a contradiction rests on. {ref} is a reference as an expression writes it,
    facts: {
      // [Auto-translated] ", "
      separator: ",",
      // [Auto-translated] " and "
      and: "och",
      // [Auto-translated] "{ref} is always {value}"
      constant: "{ref} är alltid {värde}",
      // [Auto-translated] "{ref} is {bounds}"
      range: "{ref} är {gränser}",
      // [Auto-translated] "at least {0}"
      atLeast: "Åtminstone {0}",
      // [Auto-translated] "at most {0}"
      atMost: "högst {0}",
      conflict: {
        // [Auto-translated] "{ref} cannot be both {values}"
        equalValues: "{ref} kan inte vara båda {värden}",
        // [Auto-translated] "{ref} cannot be {value} and not be it"
        equalAndNotEqual: "{ref} kan inte vara {värde} och inte vara det",
        // [Auto-translated] "{ref} cannot be empty and be {value}"
        emptyAndValue: "{ref} kan inte vara tomt och vara {value}",
        // [Auto-translated] "{ref} cannot be empty and not empty"
        emptyAndNotEmpty: "{ref} kan inte vara tomt och inte tomt",
        // [Auto-translated] "{ref} cannot be above {min} and below {max}"
        impossibleBounds: "{ref} kan inte vara över {min} och under {max}",
        // [Auto-translated] "{ref} is asked to be one of no value at all"
        emptySet: "{ref} ombeds vara en som inte har något värde alls"
      }
    },
    // Scope hints of reference/unknown. {0} is the expression variable the hint is about.
    hints: {
      // [Auto-translated] "\"{0}.\" references are only available inside a matrix cell or a matrix detail panel."
      rowScopePrefix: "\"{0}.\"-referenser finns endast tillgängliga i en matriscell eller en matrisdetaljpanel.",
      // [Auto-translated] "\"{0}\" is only available inside a matrix cell or a matrix detail panel."
      rowScopeStandalone: "\"{0}\" finns endast inuti en matriscell eller en matrisdetaljpanel.",
      // [Auto-translated] "\"{0}.\" references are only available inside a dynamic panel or a panel container."
      panelScopePrefix: "\"{0}.\"-referenser finns endast tillgängliga i en dynamisk panel eller en panelbehållare.",
      // [Auto-translated] "\"{0}.\" references are only available inside a dynamic panel."
      panelSiblingPrefix: "\"{0}.\"-referenser finns endast tillgängliga i en dynamisk panel.",
      // [Auto-translated] "\"{0}\" is only available inside a dynamic panel."
      panelStandalone: "\"{0}\" finns endast inuti en dynamisk panel.",
      // [Auto-translated] "\"{0}\" is only available inside choice, row and column conditions."
      itemScope: "\"{0}\" finns endast i val-, rad- och kolumnförhållanden.",
      // [Auto-translated] "\"{0}.\" references are only available inside a composite question."
      compositeScopePrefix: "\"{0}.\" referenser finns endast i en sammansatt fråga.",
      // [Auto-translated] "\"{0}\" is not available inside an inArray filter, which runs against the item and then the survey."
      inArrayFilterScope: "\"{0}\" finns inte tillgängligt i ett inArray-filter, som körs mot objektet och sedan undersökningen.",
      // [Auto-translated] "\"{0}\" is a column of this matrix - reference it with the row prefix."
      matrixColumn: "\"{0}\" är en kolumn i denna matris – referera till den med radprefixet.",
      // [Auto-translated] "\"{0}\" is a question of this dynamic panel - reference it with the panel prefix."
      panelQuestion: "\"{0}\" är en fråga om denna dynamiska panel – referera den med panelprefixet."
    },
    // Prose the linter reports as a "suggestion" instead of an identifier
    suggestions: {
      // [Auto-translated] "Set inputType: \"number\" on \"{0}\" if it collects numbers."
      setNumberInputType: "Sätt inputType: \"number\" på \"{0}\" om den samlar in nummer.",
      // [Auto-translated] "Use \"contains\" or \"anyof\" for multi-select values."
      useContainsOrAnyof: "Använd \"innehåller\" eller \"anyof\" för multi-select-värden."
    },
    // Terms the linter splices into a message as a raw code identifier
    terms: {
      containerKind: {
        // [Auto-translated] "page"
        page: "sida",
        // [Auto-translated] "panel"
        panel: "Panel"
      },
      // which of the three name properties shadows a built-in variable
      nameKind: {
        // [Auto-translated] "name"
        name: "Namn",
        // [Auto-translated] "valueName"
        valueName: "valueName",
        // [Auto-translated] "name"
        calculatedValue: "Namn"
      },
      // the owner of a shadowed name, when the finding carries no element type
      nameOwner: {
        // [Auto-translated] "calculated value"
        calculatedValue: "Beräknat värde",
        // [Auto-translated] "element"
        default: "Element"
      },
      // the owner of a property, when the JSON gives it no name of its own
      owner: {
        // [Auto-translated] "the survey"
        survey: "Undersökningen",
        // [Auto-translated] "the {0}"
        className: "{0}"
      },
      specialItem: {
        // [Auto-translated] "Other"
        other: "Övrigt",
        // [Auto-translated] "None"
        none: "Inga",
        // [Auto-translated] "Refuse to answer"
        refuse: "Vägra svara",
        // [Auto-translated] "Don't know"
        dontknow: "Vet inte"
      },
      deadValidatorEffect: {
        // [Auto-translated] "never fires"
        neverFires: "skjuter aldrig",
        // [Auto-translated] "rejects every answer"
        rejectsEveryAnswer: "avvisar alla svar",
        // [Auto-translated] "cannot validate"
        default: "kan inte validera"
      },
      // what the answer's shape does to the validator
      deadValidatorCause: {
        // [Auto-translated] "the question holds no answer to validate"
        noAnswer: "Frågan har inget svar som validerar",
        // [Auto-translated] "a length is read off a text value, and this answer has none"
        textLength: "en längd läses av från ett textvärde, och detta svar har inget",
        // [Auto-translated] "the answer is not a number and never can be"
        notANumber: "Svaret är inte ett nummer och kan aldrig bli det",
        // [Auto-translated] "a number never matches an e-mail address"
        numberVsEmail: "Ett nummer stämmer aldrig överens med en e-postadress",
        // [Auto-translated] "the answer is not a list of values"
        notAList: "Svaret är inte en lista med värden",
        // [Auto-translated] "the answer is not a value it can check"
        default: "Svaret är inte ett värde den kan kontrollera"
      },
      valueShape: {
        // [Auto-translated] "an array"
        array: "en array",
        // [Auto-translated] "an object"
        object: "ett objekt"
      },
      dropdownRowSharer: {
        // [Auto-translated] "a row of matrix"
        matrix: "en rad av matris",
        // [Auto-translated] "an item of multipletext"
        multipletext: "ett objekt med flera texter",
        // [Auto-translated] "a row or item of a question"
        default: "en rad eller fråga"
      },
      sharedValueShape: {
        // [Auto-translated] "an array of objects"
        records: "en array av objekt",
        // [Auto-translated] "an object"
        object: "ett objekt",
        // [Auto-translated] "a plain value"
        plain: "ett rent värde",
        // [Auto-translated] "a value"
        default: "ett värde"
      },
      // the shapes the two ends of a copyvalue trigger hold
      copyShape: {
        // [Auto-translated] "an array of selected values"
        array: "en array av valda värden",
        // [Auto-translated] "a single value"
        scalar: "ett enda värde",
        // [Auto-translated] "a value"
        default: "ett värde"
      },
      // whether a row/panel count falls below its minimum or above its maximum
      countDirection: {
        // [Auto-translated] "below"
        below: "nedan",
        // [Auto-translated] "above"
        above: "ovan"
      },
      // the verb of element/never-visible, by the number of questions the condition reads
      deadValueClause: {
        // [Auto-translated] "is never visible and never receives a value"
        one: "aldrig är synlig och får aldrig ett värde",
        // [Auto-translated] "are never visible and never receive a value"
        many: "aldrig är synliga och får aldrig något värde"
      },
      targetKind: {
        // [Auto-translated] "question"
        question: "Fråga",
        // [Auto-translated] "question or variable"
        questionvalue: "Fråga eller variabel",
        // [Auto-translated] "page"
        page: "sida"
      },
      triggerVerb: {
        // [Auto-translated] "reads"
        fromName: "Läser",
        // [Auto-translated] "navigates to"
        gotoName: "navigerar till",
        // [Auto-translated] "sets"
        default: "Mängder"
      },
      // no "operator" table on purpose: an operator stays the identifier the JSON spells,
      sourceField: {
        // [Auto-translated] "template question"
        paneldynamic: "Mallfråga",
        // [Auto-translated] "column"
        default: "Kolumn"
      },
      // the noun for the container level an unknown trigger-target segment belongs to
      segmentNoun: {
        // [Auto-translated] "template question"
        paneldynamic: "Mallfråga",
        // [Auto-translated] "column"
        matrixdynamic: "Kolumn",
        // [Auto-translated] "item"
        multipletext: "Föremål",
        // [Auto-translated] "row"
        matrix: "Rodd",
        // [Auto-translated] "row"
        matrixdropdownRow: "Rodd",
        // [Auto-translated] "column"
        matrixdropdownColumn: "Kolumn",
        // [Auto-translated] "field"
        default: "Fält"
      }
    }
  },
  // Localized default JSON for new questions (see settings.toolbox.defaultJSON)
  defaultJson: {
    choices: [
      {
        value: "item1",
        // "Item 1"
        text: "Sak 1"
      },
      {
        value: "item2",
        // "Item 2"
        text: "Sak 2"
      },
      {
        value: "item3",
        // "Item 3"
        text: "Sak 3"
      }
    ],
    columns: [
      {
        value: "column1",
        // "Column 1"
        text: "Kolumn 1"
      },
      {
        value: "column2",
        // "Column 2"
        text: "Kolumn 2"
      },
      {
        value: "column3",
        // "Column 3"
        text: "Kolumn 3"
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
        title: "Kolumn 1"
      },
      {
        name: "column2",
        // "Column 2"
        title: "Kolumn 2"
      },
      {
        name: "column3",
        // "Column 3"
        title: "Kolumn 3"
      }
    ]
  },
  expressionFunctions: {
    age: {
      // [Auto-translated] "Calculates the number of full years since a birth date."
      description: "Beräknar antalet hela år sedan ett födelsedatum.",
      params: {
        // [Auto-translated] "The date of birth, usually read from a question such as {birthdate}."
        birthdate: "Födelsedatumet, vanligtvis läst från en fråga som {födelsedatum}."
      }
    },
    avg: {
      // [Auto-translated] "Calculates the average of numbers provided individually or in arrays."
      description: "Beräknar medelvärdet av antalet som tillhandahålls individuellt eller i arrayer.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to average."
        values: "Individuella tal eller arrayer av tal till genomsnitt."
      }
    },
    avgInArray: {
      // [Auto-translated] "Calculates the average of the numbers from a specified data field in a collection of items."
      description: "Beräknar genomsnittet av siffrorna från ett angivet datafält i en samling objekt.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "Samlingen av objekt som ska läsas, såsom ett Multi-Select Matrix-, Dynamic Matrix- eller Dynamic Panel-svar som refereras till '{orders}'.",
        // [Auto-translated] "The quoted name of the data field to average, such as a matrix column or panel question named `'quantity'`."
        valueField: "Det citerade namnet på datafältet som ska medelvärdes, till exempel en matriskolumn eller panelfråga med namnet ''kvantitet''.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`."
        filter: "Ett uttryck som väljer objekt utifrån deras fältvärden, såsom '{price} > 0'."
      }
    },
    count: {
      // [Auto-translated] "Counts individual values and array items together, including items in nested arrays. Skips `null` and `undefined`."
      description: "Räknar enskilda värden och arrayobjekt tillsammans, inklusive objekt i nästlade arrayer. Hoppar över 'null' och 'odefinierad'.",
      params: {
        // [Auto-translated] "Individual values or arrays of values to count."
        values: "Enskilda värden eller matriser av värden att räkna."
      }
    },
    countInArray: {
      // [Auto-translated] "Counts how many items have a nonempty value in the specified data field."
      description: "Räknar hur många objekt som har ett icke-tomt värde i det angivna datafältet.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "Samlingen av objekt som ska läsas, såsom ett Multi-Select Matrix-, Dynamic Matrix- eller Dynamic Panel-svar som refereras till '{orders}'.",
        // [Auto-translated] "The quoted name of the data field to check for a value, such as a matrix column or panel question named `'quantity'`."
        valueField: "Det citerade namnet på datafältet som ska kontrolleras för ett värde, såsom en matriskolumn eller panelfråga med namnet ''kvantitet''.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`."
        filter: "Ett uttryck som väljer objekt utifrån deras fältvärden, såsom '{price} > 0'."
      }
    },
    currentDate: {
      // [Auto-translated] "Returns the current date and time."
      description: "Returnerar aktuellt datum och tid."
    },
    currentYear: {
      // [Auto-translated] "Obsolete. Use the year() function instead."
      description: "Föråldrad. Använd funktionen year() istället."
    },
    dateAdd: {
      // [Auto-translated] "Shifts a date by a given number of time units."
      description: "Flyttar ett datum med ett visst antal tidsenheter.",
      params: {
        // [Auto-translated] "The date to shift."
        date: "Datumet för skiftet.",
        // [Auto-translated] "Number of units to add. Use a negative number to subtract."
        numberToAdd: "Antal enheter att addera. Använd ett negativt tal för att subtrahera.",
        // [Auto-translated] "Unit to add or subtract. Use 'days' (default), 'hours', 'minutes', 'seconds', 'months', or 'years'."
        interval: "Enhet för att lägga till eller dra av. Använd 'dagar' (standard), 'timmar', 'minuter', 'sekunder', 'månader' eller 'år'."
      }
    },
    dateDiff: {
      // [Auto-translated] "Measures the difference between two dates in the requested unit."
      description: "Mäter skillnaden mellan två datum i den begärda enheten.",
      params: {
        // [Auto-translated] "The start date for the comparison."
        fromDate: "Startdatumet för jämförelsen.",
        // [Auto-translated] "The end date for the comparison."
        toDate: "Slutdatumet för jämförelsen.",
        // [Auto-translated] "Unit of the result. Use 'days' (default), 'hours', 'minutes', 'seconds', 'months', or 'years'."
        interval: "Enhet för resultatet. Använd 'dagar' (standard), 'timmar', 'minuter', 'sekunder', 'månader' eller 'år'."
      }
    },
    day: {
      // [Auto-translated] "Extracts the day of the month from a date as a number from 1 to 31."
      description: "Extraherar månadsdagen från ett datum som ett tal från 1 till 31.",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "Ett datumvärde, såsom {startDate}. Använder dagens datum om det utelämnas eller är tomt."
      }
    },
    diffDays: {
      // [Auto-translated] "Obsolete. Use the diffDays() function instead."
      description: "Föråldrad. Använd istället funktionen diffDays()."
    },
    displayValue: {
      // [Auto-translated] "Looks up the display text for a question's answer."
      description: "Slår upp visningstexten för svar på en fråga.",
      params: {
        // [Auto-translated] "The quoted name of the question, such as 'q1'."
        questionName: "Det citerade namnet på frågan, såsom 'q1'.",
        // [Auto-translated] "The answer to look up, such as a choice's stored value. Uses the current answer if omitted or empty."
        value: "Svaret att slå upp, till exempel ett vals lagrade värde. Använder det aktuella svaret om det utelämnas eller är tomt."
      }
    },
    getComment: {
      // [Auto-translated] "Returns the comment a respondent entered for a question: the one of a given choice, or of the 'Other' item and the question comment."
      description: "Returnerar kommentaren som en respondent angav för en fråga: den som valts av ett givet val, eller den som svarade till 'Annat'-punkten och frågakommentaren.",
      params: {
        // [Auto-translated] "Quoted: 'q1'"
        questionName: "Citat: 'q1'"
      }
    },
    getDate: {
      // [Auto-translated] "Converts a value to a JavaScript Date."
      description: "Konverterar ett värde till ett JavaScript-datum.",
      params: {
        // [Auto-translated] "A date question's answer or a date string, such as '2026-01-15'."
        value: "Svar på en datumfråga eller en datumsträng, till exempel '2026-01-15'."
      }
    },
    getYear: {
      // [Auto-translated] "Obsolete. Use the year() function instead."
      description: "Föråldrad. Använd funktionen year() istället."
    },
    hasValue: {
      // [Auto-translated] "Returns true when the survey data holds the key, even when its value is empty (\"\", null, {} or []), and false when the key is missing."
      description: "Returnerar true när enkätdata innehåller nyckeln, även när dess värde är tomt (\"\", null, {} eller []), och false när nyckeln saknas.",
      params: {
        // [Auto-translated] "A value name or a path, quoted: 'q1', 'panel.q1', 'matrix.row1.col1'"
        name: "Ett värdenamn eller en sökväg, citat: 'q1', 'panel.q1', 'matrix.row1.col1'"
      }
    },
    iif: {
      // [Auto-translated] "Chooses between two values based on a condition."
      description: "Väljer mellan två värden baserat på ett villkor.",
      params: {
        // [Auto-translated] "An expression that determines which value to return."
        condition: "Ett uttryck som avgör vilket värde som ska returneras.",
        // [Auto-translated] "The result when the condition is truthy."
        valueIfTrue: "Resultatet när tillståndet är sanningsenligt.",
        // [Auto-translated] "The result when the condition is falsy."
        valueIfFalse: "Resultatet när villkoret är falskt."
      }
    },
    isContainerReady: {
      // [Auto-translated] "Returns true if every question in the specified page or panel passes validation."
      description: "Returnerar true om varje fråga på den angivna sidan eller panelen klarar valideringen.",
      params: {
        // [Auto-translated] "The quoted name of the page or panel to validate, such as 'page1'."
        nameOfPanelOrPage: "Det citerade namnet på sidan eller panelen som ska valideras, till exempel 'page1'."
      }
    },
    isDisplayMode: {
      // [Auto-translated] "Returns true when the survey is in read-only display mode or preview mode."
      description: "Returnerar true när undersökningen är i skrivskyddad visningsläge eller förhandsgranskningsläge."
    },
    max: {
      // [Auto-translated] "Finds the largest number among individual arguments and array items."
      description: "Hittar det största antalet bland enskilda argument och arrayobjekt.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to compare."
        values: "Enskilda tal eller talformationer att jämföra."
      }
    },
    maxInArray: {
      // [Auto-translated] "Finds the largest number in a data field. Returns that number or a value from another field in the same item."
      description: "Hittar det största numret i ett datafält. Returnerar det numret eller ett värde från ett annat fält i samma objekt.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "Samlingen av objekt som ska läsas, såsom ett Multi-Select Matrix-, Dynamic Matrix- eller Dynamic Panel-svar som refereras till '{orders}'.",
        // [Auto-translated] "The quoted name of the data field to compare, such as a matrix column or panel question named `'price'`."
        valueField: "Det angivna namnet på datafältet att jämföra, till exempel en matriskolumn eller panelfråga med namnet ''price''.",
        // [Auto-translated] "A quoted data field name or a filter expression. If you pass a field name, the result comes from the item with the largest number."
        returnFieldOrFilter: "Ett citatangivet datafältnamn eller ett filteruttryck. Om du skickar ett fältnamn kommer resultatet från det objekt med störst nummer.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`. Use this parameter when `returnFieldOrFilter` specifies a data field."
        filter: "Ett uttryck som väljer objekt efter deras fältvärden, såsom '{price} > 0'. Använd denna parameter när 'returnFieldOrFilter' anger ett datafält."
      }
    },
    min: {
      // [Auto-translated] "Finds the smallest number among individual arguments and array items."
      description: "Hittar det minsta antalet bland enskilda argument och arrayobjekt.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to compare."
        values: "Enskilda tal eller talformationer att jämföra."
      }
    },
    minInArray: {
      // [Auto-translated] "Finds the smallest number in a data field. Returns that number or a value from another field in the same item."
      description: "Hittar det minsta talet i ett datafält. Returnerar det numret eller ett värde från ett annat fält i samma objekt.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "Samlingen av objekt som ska läsas, såsom ett Multi-Select Matrix-, Dynamic Matrix- eller Dynamic Panel-svar som refereras till '{orders}'.",
        // [Auto-translated] "The quoted name of the data field to compare, such as a matrix column or panel question named `'price'`."
        valueField: "Det angivna namnet på datafältet att jämföra, till exempel en matriskolumn eller panelfråga med namnet ''price''.",
        // [Auto-translated] "A quoted data field name or a filter expression. If you pass a field name, the result comes from the item with the smallest number."
        returnFieldOrFilter: "Ett citatangivet datafältnamn eller ett filteruttryck. Om du skickar ett fältnamn kommer resultatet från objektet med det minsta talet.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`. Use this parameter when `returnFieldOrFilter` specifies a data field."
        filter: "Ett uttryck som väljer objekt efter deras fältvärden, såsom '{price} > 0'. Använd denna parameter när 'returnFieldOrFilter' anger ett datafält."
      }
    },
    month: {
      // [Auto-translated] "Extracts the month from a date as a number from 1 (January) to 12 (December)."
      description: "Extraherar månaden från ett datum som ett nummer från 1 (januari) till 12 (december).",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "Ett datumvärde, såsom {startDate}. Använder dagens datum om det utelämnas eller är tomt."
      }
    },
    propertyValue: {
      // [Auto-translated] "Obsolete. Use a property reference such as `{$q1.visible}` instead."
      description: "Föråldrad. Använd istället en egenskapsreferens som '{$q 1.visible}'.",
      params: {
        // [Auto-translated] "The quoted name of the question, such as 'q1'."
        questionName: "Det citerade namnet på frågan, såsom 'q1'.",
        // [Auto-translated] "The quoted name of the property to read, such as 'visible'."
        propertyName: "Det citerade namnet på den egendom som ska läsas, såsom 'visible'."
      }
    },
    round: {
      // [Auto-translated] "Rounds a number to the nearest value at the specified precision."
      description: "Avrundar ett tal till närmaste värde med angiven precision.",
      params: {
        // [Auto-translated] "The number to round."
        num: "Antalet som ska avrundas.",
        // [Auto-translated] "Number of decimal places. Defaults to 0 for rounding to a whole number."
        precision: "Antal decimaler. Standard är 0 vid avrundning till ett heltal som standard."
      }
    },
    substring: {
      // [Auto-translated] "Extracts a portion of text using zero-based character positions."
      description: "Extraherar en del av texten med nollbaserade teckenpositioner.",
      params: {
        // [Auto-translated] "The text to extract from. Numbers are converted to strings before characters are extracted."
        text: "Texten att extrahera från. Siffror konverteras till strängar innan tecken extraheras.",
        // [Auto-translated] "Zero-based position of the first character to include."
        start: "Nollbaserad position för det första tecknet att inkludera.",
        // [Auto-translated] "Zero-based position of the first character to leave out. Defaults to the end of the text."
        end: "Nollbaserad position för det första tecknet som ska utelämnas. Standardanger att texten är slut."
      }
    },
    sum: {
      // [Auto-translated] "Adds numbers from individual arguments and arrays, including nested arrays."
      description: "Adderar tal från enskilda argument och arrayer, inklusive nästlade arrayer.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to add."
        values: "Enskilda tal eller talformationer att addera."
      }
    },
    sumInArray: {
      // [Auto-translated] "Adds the numbers from a specified data field in a collection of items."
      description: "Lägger till siffrorna från ett angivet datafält i en samling objekt.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "Samlingen av objekt som ska läsas, såsom ett Multi-Select Matrix-, Dynamic Matrix- eller Dynamic Panel-svar som refereras till '{orders}'.",
        // [Auto-translated] "The quoted name of the data field to sum, such as a matrix column or panel question named `'total'`."
        dataFieldName: "Det citerade namnet på datafältet som ska summeras, såsom en matriskolumn eller panelfråga med namnet ''total''.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`."
        filter: "Ett uttryck som väljer objekt utifrån deras fältvärden, såsom '{price} > 0'."
      }
    },
    today: {
      // [Auto-translated] "Returns today's date with the time set to `00:00:00.000`. You can add or subtract days."
      description: "Returnerar dagens datum med tiden inställd på '00:00:00.000'. Du kan lägga till eller dra bort dagar.",
      params: {
        // [Auto-translated] "Days to shift from today. Defaults to 0. Use -1 for yesterday."
        daysToAdd: "Dagar för att flytta från idag. Standardinställningar är 0. Använd -1 för igår."
      }
    },
    trunc: {
      // [Auto-translated] "Discards digits beyond the specified number of decimal places."
      description: "Kasserar siffror bortom det angivna antalet decimaler.",
      params: {
        // [Auto-translated] "The number to truncate."
        num: "Numret som ska kortas ner.",
        // [Auto-translated] "Number of decimal places to keep. Defaults to 0 to keep only the integer part."
        precision: "Antal decimalställen att behålla. Standardstället är 0 för att behålla endast heltalsdelen."
      }
    },
    weekday: {
      // [Auto-translated] "Extracts the day of the week from a date as a number from 0 (Sunday) to 6 (Saturday)."
      description: "Extraherar veckodagen från ett datum som ett nummer från 0 (söndag) till 6 (lördag).",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "Ett datumvärde, såsom {startDate}. Använder dagens datum om det utelämnas eller är tomt."
      }
    },
    year: {
      // [Auto-translated] "Extracts the calendar year from a date."
      description: "Extraherar kalenderåret från ett datum.",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "Ett datumvärde, såsom {startDate}. Använder dagens datum om det utelämnas eller är tomt."
      }
    }
  }
};

setupLocale({ localeCode: "sv", strings: svStrings });