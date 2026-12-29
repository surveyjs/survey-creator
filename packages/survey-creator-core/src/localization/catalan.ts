import { setupLocale } from "survey-creator-core";

export var catalanTranslation = {
  // survey templates
  survey: {
    // "Duplicate"
    duplicate: "Duplicar"
  },
  // Creator tabs
  tabs: {
    // "Preview"
    preview: "Vista prèvia",
    // "Themes"
    theme: "Temas",
    // "Translations"
    translation: "Traducció",
    // "Designer"
    designer: "Dissenyador de la enquesta",
    // "JSON Editor"
    json: "Editor de JSON",
    // "Logic"
    logic: "Lògica de la enquesta"
  },
  // Question types
  qt: {
    // "Default"
    default: "Defecte",
    // "Checkboxes"
    checkbox: "Caselles",
    // "Long Text"
    comment: "Text llarg",
    // [Auto-translated] "Rich Text"
    richtext: "Text enriquit",
    // "Image Picker"
    imagepicker: "Selector de imatges",
    // [Auto-translated] "Ranking"
    ranking: "Classificació",
    // "Image"
    image: "Imatge",
    // "Dropdown"
    dropdown: "Desplegable",
    // [Auto-translated] "Multi-Select Dropdown"
    tagbox: "Menú desplegable de selección múltiple",
    // "File Upload"
    file: "Fitxer",
    // "HTML"
    html: "Html",
    // "Single-Select Matrix"
    matrix: "Matriu (selecció única)",
    // "Multi-Select Matrix"
    matrixdropdown: "Matriu (opció múltiple)",
    // "Dynamic Matrix"
    matrixdynamic: "Matriu (files dinàmiques)",
    // "Multiple Textboxes"
    multipletext: "Múltiples textos",
    // "Panel"
    panel: "Panell",
    // "Dynamic Panell"
    paneldynamic: "Panell (panells dinámicos)",
    // "Radio Button Group"
    radiogroup: "Grup de botons d'opció",
    // "Rating Scale"
    rating: "Escala de valoració",
    // [Auto-translated] "Slider"
    slider: "Slider",
    // "Single-Line Input"
    text: "Entrada de línia única",
    // "Yes/No (Boolean)"
    boolean: "Sí/No (Booleà)",
    // "Expression (read-only)"
    expression: "Expressió (només lectura)",
    // "Signature"
    signaturepad: "Signatura",
    // [Auto-translated] "Filter"
    filter: "Filtre",
    // [Auto-translated] "Button Group"
    buttongroup: "Grup de botons"
  },
  toolboxCategories: {
    // "General"
    general: "general",
    // "Choice Questions"
    choice: "Preguntes de selecció",
    // "Text Input Questions"
    text: "Preguntes d'entrada de text",
    // "Containers"
    containers: "Contenidors",
    // "Matrix Questions"
    matrix: "Preguntes matriu",
    // [Auto-translated] "Misc"
    misc: "Diversos"
  },
  // Strings in SurveyJS Creator
  ed: {
    // "Default ({0})"
    defaultLocale: "Per defecte ({0})",
    // "Settings"
    settings: "Configuració de la enquesta",
    // "Open settings"
    settingsTooltip: "Configuració de enquesta abierta",
    // "Survey Settings"
    surveySettings: "Opcions enquesta",
    // "Survey settings"
    surveySettingsTooltip: "Configuració de la enquesta",
    // [Auto-translated] "Theme Settings"
    themeSettings: "Configuració del tema",
    // [Auto-translated] "Theme settings"
    themeSettingsTooltip: "Configuració del tema",
    // [Auto-translated] "Creator Settings"
    creatorSettingTitle: "Configuració del creador",
    // "Show Panell"
    showPanel: "Mostrar panell",
    // "Hide Panell"
    hidePanel: "Ocultar panell",
    // "Select previous"
    prevSelected: "Seleccionar anterior",
    // "Select next"
    nextSelected: "Seleccionar següent",
    // [Auto-translated] "Focus previous"
    prevFocus: "Enfoque anterior",
    // [Auto-translated] "Focus next"
    nextFocus: "Enfoque següent",
    // "Survey"
    surveyTypeName: "Enquesta",
    // "Page"
    pageTypeName: "Pàgina",
    // "page"
    newPageName: "Pàgina",
    // "question"
    newQuestionName: "Pregunta",
    // "panell"
    newPanelName: "Panell",
    // "Preview Survey Again"
    testSurveyAgain: "Enquesta de prueba de nou",
    // "You had to navigate to"
    navigateToMsg: "Tuviste que navegar a:",
    // "Save Survey"
    saveSurvey: "Desar la enquesta",
    // "Save Survey"
    saveSurveyTooltip: "Desar la enquesta",
    // [Auto-translated] "Save Theme"
    saveTheme: "Desar tema",
    // [Auto-translated] "Save Theme"
    saveThemeTooltip: "Desar tema",
    // "Hide errors"
    jsonHideErrors: "Ocultar errors",
    // "Show errors"
    jsonShowErrors: "Mostrar errors",
    // [Auto-translated] "Fix error"
    jsonFixError: "Error de correcció",
    // [Auto-translated] "The survey JSON must be an object."
    jsonRootNotObject: "El JSON de l'enquesta ha de ser un objecte.",
    // "Undo"
    undo: "Deshacer",
    // "Redo"
    redo: "Rehacer",
    // [Auto-translated] "Expand"
    expandTooltip: "Expandir",
    // [Auto-translated] "Collapse"
    collapseTooltip: "Colapso",
    // "Expand All"
    expandAllTooltip: "Expandir todo",
    // "Collapse All"
    collapseAllTooltip: "Contraer todo",
    // [Auto-translated] "Zoom In"
    zoomInTooltip: "Acercar",
    // [Auto-translated] "Zoom to 100%"
    zoom100Tooltip: "Zoom al 100%",
    // [Auto-translated] "Zoom Out"
    zoomOutTooltip: "Alejar",
    // [Auto-translated] "Lock expand/collapse state for questions"
    lockQuestionsTooltip: "Bloquear el estado de expansión/contracción de las preguntes",
    // "Show more"
    showMoreChoices: "Mostrar más",
    // "Show less"
    showLessChoices: "Mostrar menos",
    // [Auto-translated] "Unknown function: \"{0}\"."
    expressionUnknownFunction: "Funció desconeguda: \"{0}\".",
    // [Auto-translated] "Unknown functions: \"{0}\"."
    expressionUnknownFunctions: "Funcions desconegudes: \"{0}\".",
    // [Auto-translated] "Unknown variable: \"{0}\"."
    expressionUnknownVariable: "Variable desconeguda: \"{0}\".",
    // [Auto-translated] "Unknown variables: \"{0}\"."
    expressionUnknownVariables: "Variables desconegudes: \"{0}\".",
    // [Auto-translated] "Syntax error."
    expressionSyntaxError: "Error de sintaxi.",
    // [Auto-translated] "Semantic error."
    expressionSemanticsError: "Error semàntic.",
    // [Auto-translated] "Did you mean {0}?"
    expressionDidYouMean: "Volies dir {0}?",
    // [Auto-translated] "Insert question or variable"
    expressionInsertVariable: "Insereix pregunta o variable",
    // [Auto-translated] "Insert function"
    expressionInsertFunction: "Funció d'inserció",
    // [Auto-translated] "Type to search..."
    expressionPickerSearchPlaceholder: "Escriu per cercar...",
    // [Auto-translated] "Suggestions"
    expressionSuggestions: "Suggeriments",
    // [Auto-translated] "Returns: {0}"
    expressionFunctionReturns: "Retorns: {0}", // {0} the function's return type
    // [Auto-translated] "Show details"
    expressionShowDetails: "Detalls de l'espectacle",
    // [Auto-translated] "Hide details"
    expressionHideDetails: "Amaga detalls",
    // "Toolbox"
    toolbox: "Caja de herramientas",
    // [Auto-translated] "Search"
    toolboxSearch: "Buscar",
    // [Auto-translated] "Type to search..."
    toolboxFilteredTextPlaceholder: "Escriba para buscar...",
    // [Auto-translated] "No results found"
    toolboxNoResultsFound: "No se han encontrado resultados",
    // [Auto-translated] "No properties to display"
    propertyGridEmptySurveyText: "No hay propiedades que mostrar",
    // "Type to search..."
    propertyGridFilteredTextPlaceholder: "Escribe para buscar...",
    // [Auto-translated] "No results found"
    propertyGridNoResultsFound: "No se han encontrado resultados",
    // [Auto-translated] "Start configuring your form"
    propertyGridPlaceholderTitle: "Empieza a configurar tu formulario",
    // [Auto-translated] "Click any category icon to explore survey settings. Additional settings will become available once you add a survey element to the design surface."
    propertyGridPlaceholderDescription: "Haga clic en cualquier icono de categoría para explorar la configuració de la enquesta. Los ajustes adicionales estarán disponibles una vez que agregue un elemento de topografía a la superficie de diseño.",
    // "Survey Results "
    surveyResults: "Resultado de la enquesta:",
    // "As Table"
    surveyResultsTable: "Como Tabla",
    // "As JSON"
    surveyResultsJson: "Como JSON",
    // "Question Title"
    resultsTitle: "Títol de la pregunta",
    // "Question Name"
    resultsName: "Nom de la pregunta",
    // "Answer Value"
    resultsValue: "Valor de respuesta",
    // "Display Value"
    resultsDisplayValue: "Valor de visualización",
    // "Modified"
    modified: "Modificada",
    // "Saving"
    saving: "Guardando",
    // "Saved"
    saved: "Guardado",
    // "Error! Editor content is not saved."
    saveError: "¡Error!El contenido del editor no se ha guardado",
    // [Auto-translated] "Theme Settings"
    themePropertyGridTitle: "Configuració del tema",
    // [Auto-translated] "Add Language"
    addLanguageTooltip: "Agregar idioma",
    // "Languages"
    translationLanguages: "Lenguajes",
    // [Auto-translated] "Are you certain you wish to delete all strings for this language?"
    translationDeleteLanguage: "¿Está seguro de que desea eliminar todas las cadenas de este idioma?",
    // "Select language to translate"
    translationAddLanguage: "Seleccione el idioma para traducir",
    // "All Strings"
    translationShowAllStrings: "Mostrar todos los textos",
    // "Used Strings Only"
    translationShowUsedStringsOnly: "Sólo textos utilizados",
    // [Auto-translated] "Used Strings"
    translationUsedStrings: "Cordes usades",
    // [Auto-translated] "Strings to show"
    translationStringsFilter: "Cadenes per mostrar",
    // "All Pages"
    translationShowAllPages: "Mostrar todas las pàgines",
    // "No strings to translate. Please change the filter."
    translationNoStrings: "Sin cuerdas para traducir. Por favor, cambie el filtro",
    // "Export to CSV"
    translationExportToSCVButton: "Exportar a CSV",
    // "Import from CSV"
    translationImportFromSCVButton: "Importación de CSV",
    // [Auto-translated] "Auto-translate All"
    translateUsigAI: "Traducir automáticamente todo",
    // [Auto-translated] "Translate from: "
    translateUsigAIFrom: "Traducir de: ",
    // [Auto-translated] "Translate remaining strings"
    translateRemainingStrings: "Traslladar les cadenes restants",
    // [Auto-translated] "Untranslated strings"
    translationDialogTitle: "Cadenas sin traducir",
    // "Merge {0} with default locale"
    translationMergeLocaleWithDefault: "Merge {0} con lugar per defecte",
    // "Translation..."
    translationPlaceHolder: "Traducció...",
    // [Auto-translated] "Source: "
    translationSource: "Fuente: ",
    // [Auto-translated] "Target: "
    translationTarget: "Blanco: ",
    // [Auto-translated] "Element"
    translationColumnElement: "Element",
    // [Auto-translated] "String"
    translationColumnString: "String",
    // [Auto-translated] "Source language"
    translationSourceLanguage: "Llengua d'origen",
    // [Auto-translated] "Target language"
    translationTargetLanguage: "Llengua objectiu",
    // [Auto-translated] "{0} of {1} strings translated"
    translationProgress: "{0} de {1} cordes traduïdes",
    // [Auto-translated] "Are you certain you wish to delete all translated strings for the selected language?"
    translationClearProgress: "Estàs segur que vols eliminar totes les cadenes traduïdes de l'idioma seleccionat?",
    // [Auto-translated] "Form"
    translationSideBySideViewForm: "Forma",
    // [Auto-translated] "Grid"
    translationSideBySideViewGrid: "Quadrícula",
    // [Auto-translated] "View"
    translationView: "Veure",
    // [Auto-translated] "Translate Manually"
    translationTranslateManually: "Traduir manualment",
    // [Auto-translated] "Clear All"
    translationClearAll: "Esborrar-ho tot",
    // [Auto-translated] "Clear all translations for {0}?"
    translationClearAllTitle: "Pots aclarir totes les traduccions per {0}?",
    // [Auto-translated] "You can restore these translations with Undo."
    translationClearAllMessage: "Pots restaurar aquestes traduccions amb «Deshacer».",
    // [Auto-translated] "Actions"
    translationActions: "Accions",
    // [Auto-translated] "Download as CSV"
    translationDownloadCSV: "Descarrega com a CSV",
    // [Auto-translated] "Translate strings"
    translateStrings: "Traducció de cadenes",
    // [Auto-translated] "Survey Strings"
    translationSurveyStrings: "Cordes d'enquesta",
    // [Auto-translated] "No strings to translate"
    translationStateNothingToTranslate: "No hi ha cadenes per traduir",
    // [Auto-translated] "All strings are translated"
    translationStateAllTranslated: "Totes les cordes es tradueixen",
    // [Auto-translated] "{0} strings are not translated"
    translationStateUntranslated: "{0} cadenes no es tradueixen",
    // [Auto-translated] "YouTube links are not supported."
    translationYouTubeNotSupported: "Los enlaces de YouTube no son compatibles.",
    // [Auto-translated] "Export"
    themeExportButton: "Exportar",
    // [Auto-translated] "Import"
    themeImportButton: "Importación",
    // [Auto-translated] "Export"
    surveyJsonExportButton: "Exportar",
    // [Auto-translated] "Import"
    surveyJsonImportButton: "Importación",
    // [Auto-translated] "Copy to clipboard"
    surveyJsonCopyButton: "Copiar en el portapapeles",
    // [Auto-translated] "Format JSON"
    surveyJsonFormatButton: "Format JSON",
    // [Auto-translated] "Reset theme settings to default"
    themeResetButton: "Restablecer la configuració per defecte del tema",
    // [Auto-translated] "Do you really want to reset the theme? All your customizations will be lost."
    themeResetConfirmation: "¿Realmente quieres resetear el tema? Todas tus personalizaciones se perderán.",
    // [Auto-translated] "Yes, reset the theme"
    themeResetConfirmationOk: "Sí, restablece el tema",
    // "Add Question"
    addNewQuestion: "Afegir pregunta",
    // [Auto-translated] "Select question type"
    selectQuestionType: "Selecciona el tipus de pregunta",
    // "Select page..."
    selectPage: "Seleccionar pàgina ...",
    // [Auto-translated] "Choices are copied from"
    carryForwardChoicesCopied: "Las opcions se copian de",
    // [Auto-translated] "Choices are loaded from a web service."
    choicesLoadedFromWebText: "Las opcions se cargan desde un servicio web.",
    // [Auto-translated] "Go to settings"
    choicesLoadedFromWebLinkText: "Ir a la configuració",
    // [Auto-translated] "Preview of loaded choice options"
    choicesLoadedFromWebPreviewTitle: "Vista prèvia de las opcions de elección cargadas",
    // [Auto-translated] "Edit expression"
    expressionBannerLinkText: "Expressió d'edició",
    // "HTML content will be here."
    htmlPlaceHolder: "Contenido HTML irá aquí.",
    // "Drop a question from the toolbox here."
    panelPlaceHolder: "Arrastra aquí una pregunta desde la caja de herramientas.",
    // "The survey is empty. Drag an element from the toolbox or click the button below."
    surveyPlaceHolder: "La enquesta está vacía. Arrastra una pregunta desde la caja de herramientas o haz click en el botón de abajo.",
    // [Auto-translated] "The page is empty. Drag an element from the toolbox or click the button below."
    pagePlaceHolder: "La pàgina está vacía. Arrastre un elemento desde la caja de herramientas o haga clic en el botón de abajo.",
    // [Auto-translated] "Drag and drop an image here or click the button below and choose an image to upload"
    imagePlaceHolder: "Arrastre y suelte una imagen aquí o haga clic en el botón de abajo y elija una imatge para cargar",
    // "Click the \"Add Question\" button below to start creating your form."
    surveyPlaceHolderMobile: "Haga clic en el botón \"Agregar pregunta\" a continuación para comenzar a crear su formulario.",
    // [Auto-translated] "Your form is empty"
    surveyPlaceholderTitle: "Tu formulario está vacío",
    // [Auto-translated] "Your form is empty"
    surveyPlaceholderTitleMobile: "Tu formulario está vacío",
    // [Auto-translated] "Drag an element from the toolbox or click the button below."
    surveyPlaceholderDescription: "Arrastre un elemento desde la caja de herramientas o haga clic en el botón de abajo.",
    // [Auto-translated] "Drag an element from the toolbox or click the button below."
    surveyPlaceholderDescriptionMobile: "Arrastre un elemento desde la caja de herramientas o haga clic en el botón de abajo.",
    // [Auto-translated] "No preview"
    previewPlaceholderTitle: "Sin vista prèvia",
    // [Auto-translated] "No preview"
    previewPlaceholderTitleMobile: "Sin vista prèvia",
    // [Auto-translated] "The survey doesn't contain any visible elements."
    previewPlaceholderDescription: "La enquesta no contiene ningún elemento visible.",
    // [Auto-translated] "The survey doesn't contain any visible elements."
    previewPlaceholderDescriptionMobile: "La enquesta no contiene ningún elemento visible.",
    // [Auto-translated] "No strings to translate"
    translationsPlaceholderTitle: "Sin ataduras para traducir",
    // [Auto-translated] "No strings to translate"
    translationsPlaceholderTitleMobile: "Sin ataduras para traducir",
    // [Auto-translated] "Add elements to your form or change the strings filter in the toolbar."
    translationsPlaceholderDescription: "Agregue elementos a su formulario o cambie el filtro de cadenas en la barra de herramientas.",
    // [Auto-translated] "Add elements to your form or change the strings filter in the toolbar."
    translationsPlaceholderDescriptionMobile: "Agregue elementos a su formulario o cambie el filtro de cadenas en la barra de herramientas.",
    // "Click the \"Add Question\" button below to add a new element to the page."
    pagePlaceHolderMobile: "Haga clic en el botón \"Agregar pregunta\" a continuación para agregar un nou elemento a la pàgina.",
    // "Click the \"Add Question\" button below to add a new element to the panell."
    panelPlaceHolderMobile: "Haga clic en el botón \"Agregar pregunta\" a continuación para agregar un nou elemento al panell.",
    // [Auto-translated] "Click the button below and choose an image to upload"
    imagePlaceHolderMobile: "Haga clic en el botón de abajo y elija una imatge para cargar",
    // [Auto-translated] "Choose Image"
    imageChooseImage: "Elegir imatge",
    // "Add {0}"
    addNewTypeQuestion: "Afegir {0}", // {0} is localizable question type
    // [Auto-translated] "[LOGO]"
    chooseLogoPlaceholder: "[LOGOTIPO]",
    // [Auto-translated] "Upload logo"
    chooseLogoAriaLabel: "Logotip de pujada",
    // [Auto-translated] "Item "
    choices_Item: "Artículo ",
    // [Auto-translated] "Select a file"
    selectFile: "Seleccionar un fitxer",
    // [Auto-translated] "Remove the file"
    removeFile: "Eliminar el fitxer",
    lg: {
      // "Add New Rule"
      addNewItem: "Afegir nova regla",
      // "Create a rule to customize the flow of the survey."
      empty_tab: "Crea una regla para personalizar el flujo de la enquesta.",
      // [Auto-translated] "No logical rules"
      logicPlaceholderTitle: "Sin regles lógicas",
      // [Auto-translated] "No logical rules"
      logicPlaceholderTitleMobile: "Sin regles lógicas",
      // [Auto-translated] "Create a rule to customize the flow of the survey."
      logicPlaceholderDescription: "Cree una regla para personalizar el flujo de la enquesta.",
      // [Auto-translated] "Create a rule to customize the flow of the survey."
      logicPlaceholderDescriptionMobile: "Cree una regla para personalizar el flujo de la enquesta.",
      // "Show/hide page"
      page_visibilityName: "Visibilidad de la pagina",
      // "Enable/disable page"
      page_enableName: "Habilitar (deshabilitar) pàgina",
      // [Auto-translated] "Make page required"
      page_requireName: "Hacer que la pàgina sea obligatòria",
      // "Show/hide panell"
      panel_visibilityName: "Visibilidad del panell",
      // "Enable/disable panell"
      panel_enableName: "Panell habilitar / deshabilitar",
      // [Auto-translated] "Make panel required"
      panel_requireName: "Cal fer el panell",
      // "Show/hide question"
      question_visibilityName: "Pregunta visibilidad",
      // "Enable/disable question"
      question_enableName: "Pregunta habilitar / deshabilitar",
      // "Make question required"
      question_requireName: "Pregunta opcional requerida",
      // [Auto-translated] "Reset question value"
      question_resetValueName: "Restablecer valor de pregunta",
      // [Auto-translated] "Set question value"
      question_setValueName: "Establecer el valor de la pregunta",
      // "Show/hide column"
      column_visibilityName: "Mostrar (ocultar) columna",
      // "Enable/disable column"
      column_enableName: "Habilitar (deshabilitar) columna",
      // "Make column required"
      column_requireName: "Hacer columna requerida",
      // [Auto-translated] "Reset column value"
      column_resetValueName: "Restablecer valor de columna",
      // [Auto-translated] "Set column value"
      column_setValueName: "Establecer el valor de la columna",
      // "Complete survey"
      trigger_completeName: "Enquesta completa",
      // "Set answer"
      trigger_setvalueName: "Establecer valor de la pregunta",
      // "Copy answer"
      trigger_copyvalueName: "Copiar valor de la pregunta",
      // "Skip to question"
      trigger_skipName: "Saltar a la pregunta",
      // "Run expression"
      trigger_runExpressionName: "Ejecutar la expressió personalitzada",
      // "Set \"Thank You\" page markup"
      completedHtmlOnConditionName: "Text personalitzat 'Pàgina de agradecimiento'",
      // "Make the page visible when the logical expression evaluates to true. Otherwise, keep the page invisible."
      page_visibilityDescription: "Haga que la pàgina sea visible cuando la expressió lògica vuelva verdadera. De lo contrario, manténgalo invisible",
      // "Make the page visible when the logical expression evaluates to true. Otherwise, keep the panell invisible."
      panel_visibilityDescription: "Haga que el panell sea visible cuando la expressió lògica vuelva verdadera. De lo contrario, manténgalo invisible",
      // "Make the panell and all elements inside it enabled when the logical expression evaluates to true. Otherwise, keep them disabled."
      panel_enableDescription: "Haga el panell, y todos los elementos dentro de él, habiliten cuando la expressió lògica devuelve verdadero. De lo contrario, manténgalos deshabilitados",
      // "Make the question visible when the logical expression evaluates to true. Otherwise, keep the question invisible."
      question_visibilityDescription: "Haz que la pregunta sea visible cuando la expressió lògica se devuelve 'verdadero'. De lo contrario, se mantiene invisible",
      // "Make the question enabled when the logical expression evaluates to true. Otherwise, keep the question disabled."
      question_enableDescription: "Haz que la pregunta se habilite cuando la expressió lògica devuelve 'verdadero'. De lo contrario, se mantiene deshabilitat",
      // "Question becomes required when the logical expression evaluates to true."
      question_requireDescription: "La pregunta se requiere cuando la expressió lògica devuelve 'verdadero'",
      // "When the logical expression evaluates to true, the survey ends, and the respondent sees the \"Thank you\" page."
      trigger_completeDescription: "Cuando la expressió lògica devuelve 'verdadero', la enquesta se completa y el usuario final ve la 'pàgina de agradecimiento'",
      // "When question values used in the logical expression are changed, and the expression evaluates to true, the specified value is assigned to the selected question."
      trigger_setvalueDescription: "Cuando se cambian los valors de las preguntes, que se usan en la expresión lógica, se cambian y la expressió lògica devuelve 'verdadero', entonces el valor se establece en la pregunta seleccionada",
      // "When question values used in the logical expression are changed, and the expression evaluates to true, the value of the selected question is copied to another question."
      trigger_copyvalueDescription: "Cuando se cambian los valors de las preguntes, que se usan en la expresión lógica, se cambian y la expressió lògica devuelve 'verdadero', entonces el valor de una pregunta seleccionada se copia a otra pregunta seleccionada",
      // "When the logical expression evaluates to true, the survey focuses/jumps to the selected question."
      trigger_skipDescription: "Cuando la expressió lògica devuelve 'verdadero', la enquesta salta a la pregunta seleccionada",
      // "When the logical expression evaluates to true, the survey evaluates another expression. Optionally, the result of the latter expression can be assigned as a value to the selected question"
      trigger_runExpressionDescription: "Cuando la expresión lògica devuelve 'verdadero', entonces se realiza la expresión personalitzada. Es posible que opcionalmente establezca este resultado de expressió en la pregunta seleccionada",
      // "If the logical expression evaluates to true, the \"Thank You\" page displays the specified content."
      completedHtmlOnConditionDescription: "Si la expressió lògica devuelve 'verdadero', entonces el texto per defecte para la 'pàgina de agradecimiento' se cambia por el text dado",
      // "New rule"
      itemEmptyExpressionText: "Nova regla",
      // "make page {0} visible"
      page_visibilityText: "Hacer la pàgina {0} Visible", // {0} page name
      // "make panell {0} visible"
      panel_visibilityText: "Hacer panell {0} visible", // {0} panel name
      // "make panell {0} enable"
      panel_enableText: "Hacer panell {0} habilitar", // {0} panel name
      // "make question {0} visible"
      question_visibilityText: "Hacer Pregunta {0} Visible", // {0} question name
      // "make question {0} enable"
      question_enableText: "Hacer Pregunta {0} Habilitar", // {0} question name
      // "make question {0} required"
      question_requireText: "Hacer la pregunta {0} requerida", // {0} question name
      // [Auto-translated] "reset value for question: {0}"
      question_resetValueText: "Restablecer valor para la pregunta: {0}", // {0} question name.
      // [Auto-translated] "assign value: {1} to question: {0}"
      question_setValueText: "Asignar valor: {1} a la pregunta: {0}", // {0} question name and {1} setValueExpression
      // "make column {0} of question {1} visible"
      column_visibilityText: "hacer la columna {0} de la pregunta {1} visible", // {0} column name, {1} question name
      // "make column {0} of question {1} enable"
      column_enableText: "hacer la columna {0} de la pregunta {1} activa", // {0} column name, {1} question name
      // "make column {0} of question {1} required"
      column_requireText: "hacer la columna {0} de la pregunta {1} requerida", // {0} column name, {1} question name
      // [Auto-translated] "reset cell value for column: {0}"
      column_resetValueText: "Restablecer el valor de celda de la columna: {0}", // {0} column name
      // [Auto-translated] "assign cell value: {1} to column: {0}"
      column_setValueText: "Asignar valor de celda: {1} a columna: {0}", // {0} column name and {1} setValueExpression
      // [Auto-translated] "An expression whose result will be assigned to the target question."
      setValueExpressionPlaceholder: "Una expressió cuyo resultado se asignará a la pregunta de destino.",
      // [Auto-translated] "Enter a value..."
      calculatedValuePlaceholder: "Introdueix un valor...",
      // "survey becomes completed"
      trigger_completeText: "La enquesta se completa",
      // "set into question: {0} value {1}"
      trigger_setvalueText: "En cuestión: {0} valor {1}", // {0} question name, {1} setValue
      // [Auto-translated] "clear question value: {0}"
      trigger_setvalueEmptyText: "Valor de pregunta claro: {0}", // {0} question name
      // "copy into question: {0} value from question {1}"
      trigger_copyvalueText: "Copiar en cuestión: {0} valor de la pregunta {1}", // {0} and {1} question names
      // "survey skip to the question {0}"
      trigger_skipText: "Enquesta salta a la pregunta {0}", // {0} question name
      // "run expression: '{0}'"
      trigger_runExpressionText1: "Expressió de ejecución: '{0}'", // {0} the expression
      // " and set its result into question: {0}"
      trigger_runExpressionText2: "y establecer su resultado en cuestión: {0}", // {0} question name
      // "show custom text for the \"Thank You\" page."
      completedHtmlOnConditionText: "Mostrar text personalitzat para la 'gracias pàgina'",
      // "All Questions"
      showAllQuestions: "Todas las preguntes",
      // "All Action Types"
      showAllActionTypes: "Todos los tipos de acció",
      // "Condition(s)"
      conditions: "Condició(es)",
      // "Action(s)"
      actions: "Comportamiento",
      // "Define action(s)"
      actionsEditorTitle: "Definir la(s) acció(es)",
      // "Delete Action"
      deleteAction: "Eliminar acció",
      // "Add Action"
      addNewAction: "Afegir nova acció",
      // "Select action..."
      selectedActionCaption: "Seleccione una acció para agregar ...",
      // "The logic expression is empty or invalid. Please correct it."
      expressionInvalid: "La expressió lògica está vacía o inválida. Por favor corríjalo",
      // "Please fix issues in your action(s)."
      actionInvalid: "Por favor, solucione problemas en su(s) acció(es)",
      // [Auto-translated] "Logical rules are incomplete"
      uncompletedRule_title: "Las regles lógicas están incompletas",
      // [Auto-translated] "You have not completed some of the logical rules. If you leave the tab now, the changes will be lost. Do you still want to leave the tab without completing the changes?"
      uncompletedRule_text: "No ha completado algunas de las regles lógicas. Si deja la pestaña ahora, los cambios se perderán. ¿Aún desea salir de la pestaña sin completar los cambios?",
      // [Auto-translated] "Yes"
      uncompletedRule_apply: "Sí",
      // [Auto-translated] "No, I want to complete the rules"
      uncompletedRule_cancel: "No, quiero completar las regles"
    }
  },
  // Host application variables
  vp: {
    // [Auto-translated] "Variable preset"
    selectorTitle: "Preset de variables",
    // [Auto-translated] "None"
    noPreset: "Cap",
    // [Auto-translated] "View variable values"
    view: "Veure valors de variables",
    // [Auto-translated] "Variable values"
    viewTitle: "Valors variables",
    // [Auto-translated] "Manage presets"
    edit: "Gestionar presets",
    // [Auto-translated] "Variable Presets"
    editorTitle: "Presets de variables",
    // [Auto-translated] "Preset"
    presetName: "Preset",
    // [Auto-translated] "Description"
    presetDescription: "Descripció",
    // [Auto-translated] "Add preset"
    addPreset: "Afegir preset",
    // [Auto-translated] "New preset"
    newPresetName: "Nou preset",
    // [Auto-translated] "Delete preset"
    deletePreset: "Delete preset",
    // [Auto-translated] "Back"
    back: "Enrere",
    // [Auto-translated] "A preset with this name already exists"
    presetNameIsNotUnique: "Ja existeix un preset amb aquest nom",
    // [Auto-translated] "Enter a preset name"
    presetNameIsEmpty: "Introdueix un nom predefinit",
    // [Auto-translated] "Preset"
    listNameColumn: "Preset",
    // [Auto-translated] "Description"
    listDescriptionColumn: "Descripció"
  },
  // AI assistant for expressions and conditions
  aiex: {
    // [Auto-translated] "Expression Assistant"
    title: "Assistent d'expressió",
    // [Auto-translated] "Write with AI"
    actionTitle: "Escriu amb IA",
    // [Auto-translated] "Describe what the expression should do"
    promptTitle: "Descriu què hauria de fer l'expressió",
    // [Auto-translated] "For example: show this question when the respondent is 18 or older"
    promptPlaceholder: "Per exemple: mostra aquesta pregunta quan el respondent tingui 18 anys o més",
    // [Auto-translated] "Describe the condition in words"
    promptLineTitle: "Descriu la condició amb paraules",
    // [Auto-translated] "Generate"
    generate: "Generar",
    // [Auto-translated] "Refine"
    refine: "Refinar",
    // [Auto-translated] "Explain"
    explain: "Explica",
    // [Auto-translated] "Stop"
    stop: "Atura't",
    // [Auto-translated] "Accept"
    accept: "Accepta",
    // [Auto-translated] "Reject"
    reject: "Rebutjar",
    // [Auto-translated] "Apply fix: {0}"
    applyFix: "Aplica la solució: {0}",
    // [Auto-translated] "Current expression"
    currentExpression: "Expressió actual",
    // [Auto-translated] "Suggested expression"
    newExpression: "Expressió suggerida",
    // [Auto-translated] "Reads as"
    readsAs: "Es llegeix com",
    // [Auto-translated] "The assistant's explanation"
    explanation: "L'explicació de l'assistent",
    // [Auto-translated] "Check results"
    findings: "Comprova els resultats",
    // [Auto-translated] "Error"
    severityError: "Error",
    // [Auto-translated] "Warning"
    severityWarning: "Avís",
    // [Auto-translated] "Info"
    severityInfo: "Informació",
    // [Auto-translated] "in \"{0}\""
    inAction: "a \"{0}\"",
    // [Auto-translated] "Describe the expression and select Generate."
    statusReady: "Descriu l'expressió i selecciona Genera.",
    // [Auto-translated] "Waiting for the assistant..."
    statusLoading: "Esperant l'assistent...",
    // [Auto-translated] "The request was cancelled."
    statusCancelled: "La sol·licitud va ser cancel·lada.",
    // [Auto-translated] "The assistant reported: {0}"
    statusError: "L'assistent va informar: {0}",
    // [Auto-translated] "The assistant did not suggest an expression."
    statusEmpty: "L'assistent no va suggerir cap expressió.",
    // [Auto-translated] "Review the suggested expression."
    statusReview: "Revisa l'expressió suggerida.",
    // [Auto-translated] "The assistant explained the current expression."
    statusExplained: "L'assistent va explicar l'expressió actual.",
    // [Auto-translated] "The suggested expression has errors and cannot be accepted."
    blockedByErrors: "L'expressió suggerida té errors i no es pot acceptar.",
    // [Auto-translated] "The suggested expression could not be checked for every place it is written to, so it cannot be accepted."
    notChecked: "L'expressió suggerida no es podia comprovar a cada lloc on s'escrivia, així que no es pot acceptar.",
    // [Auto-translated] "Add an action to the rule before asking the assistant."
    noActions: "Afegeix una acció a la norma abans de preguntar a l'assistent.",
    // [Auto-translated] "The first suggestion had errors and was corrected automatically."
    fixedAutomatically: "La primera suggerència tenia errors i es corregia automàticament."
  },
  // Property Editors
  pe: {
    panel: {
      // [Auto-translated] "Panel name"
      name: "Nom del panell",
      // [Auto-translated] "Panel title"
      title: "Títol del panell",
      // [Auto-translated] "Panel description"
      description: "Descripció del panell",
      // [Auto-translated] "Make the panel visible if"
      visibleIf: "Fes visible el panell si",
      // [Auto-translated] "Make the panel required if"
      requiredIf: "Fes que el panell sigui obligatori si",
      // [Auto-translated] "Question order within the panel"
      questionOrder: "Ordre de les preguntes dins del panell",
      // [Auto-translated] "Move the panel to page"
      page: "Mou el panell a la pàgina",
      // [Auto-translated] "Display the panel on a new line"
      startWithNewLine: "Mostra el panell en una nova línia",
      // [Auto-translated] "Panel collapse state"
      state: "Estat de col·lapse del panell",
      // [Auto-translated] "Inline panel width"
      width: "Amplada del panell en línia",
      // [Auto-translated] "Minimum panel width"
      minWidth: "Amplada mínima del panell",
      // [Auto-translated] "Maximum panel width"
      maxWidth: "Amplada màxima del panell",
      // [Auto-translated] "Number this panel"
      showNumber: "Numeri aquest panell"
    },
    panellayoutcolumn: {
      // [Auto-translated] "Effective width, %"
      effectiveWidth: "Anchura efectiva, %",
      // [Auto-translated] "Question title width, px"
      questionTitleWidth: "Ancho del títol de la pregunta, px"
    },
    paneldynamic: {
      // [Auto-translated] "Panel name"
      name: "Nom del panell",
      // [Auto-translated] "Panel title"
      title: "Títol del panell",
      // [Auto-translated] "Panel description"
      description: "Descripció del panell",
      // [Auto-translated] "Entry display mode"
      displayMode: "Modo de visualización de entrada",
      // [Auto-translated] "Make the panel visible if"
      visibleIf: "Fes visible el panell si",
      // [Auto-translated] "Make the panel required if"
      requiredIf: "Fes que el panell sigui obligatori si",
      // [Auto-translated] "Move the panel to page"
      page: "Mou el panell a la pàgina",
      // [Auto-translated] "Display the panel on a new line"
      startWithNewLine: "Mostra el panell en una nova línia",
      // [Auto-translated] "Panel collapse state"
      state: "Estat de col·lapse del panell",
      // [Auto-translated] "Inline panel width"
      width: "Amplada del panell en línia",
      // [Auto-translated] "Minimum panel width"
      minWidth: "Amplada mínima del panell",
      // [Auto-translated] "Maximum panel width"
      maxWidth: "Amplada màxima del panell",
      // [Auto-translated] "Confirm entry removal"
      confirmDelete: "Confirmar la eliminación de la entrada",
      // [Auto-translated] "Entry description pattern"
      templateDescription: "Patrón de descripció de la entrada",
      // [Auto-translated] "Entry title pattern"
      templateTitle: "Patrón de títol de entrada",
      // [Auto-translated] "Entry title placeholder"
      templateTitlePlaceholder: "Títol d'entrada provisional",
      // [Auto-translated] "Empty panel text"
      noEntriesText: "Text de vinyeta buit",
      // [Auto-translated] "Tab title pattern"
      templateTabTitle: "Patrón de títol de tabulación",
      // [Auto-translated] "Tab title placeholder"
      tabTitlePlaceholder: "Marcador de posición del títol de la pestaña",
      // [Auto-translated] "Make an individual entry visible if"
      templateVisibleIf: "Haga visible una entrada individual si",
      // [Auto-translated] "Number the panel"
      showNumber: "Numera el panell",
      // [Auto-translated] "Panel title alignment"
      titleLocation: "Alineació amb els títols dels vinyetes",
      // [Auto-translated] "Panel description alignment"
      descriptionLocation: "Descripció del panell alineat",
      // [Auto-translated] "Question title alignment"
      templateQuestionTitleLocation: "Alineación del títol de la pregunta",
      // [Auto-translated] "Question title width"
      templateQuestionTitleWidth: "Ancho del títol de la pregunta",
      // [Auto-translated] "Error message alignment"
      templateErrorLocation: "Alineación de mensajes de error",
      // [Auto-translated] "New entry location"
      newPanelPosition: "Nova ubicación de entrada",
      // [Auto-translated] "Entries per page"
      pageSize: "Entrades per pàgina",
      // [Auto-translated] "Allow users to sort entries"
      allowSort: "Permetre als usuaris ordenar les entrades",
      // [Auto-translated] "Prevent duplicate responses in the following question"
      keyName: "Evitar respuestas duplicadas en la següent pregunta"
    },
    question: {
      // [Auto-translated] "Question name"
      name: "Nom de la pregunta",
      // [Auto-translated] "Question title"
      title: "Títol de la pregunta",
      // [Auto-translated] "Question description"
      description: "Descripció de la pregunta",
      // [Auto-translated] "Show the title and description"
      showTitle: "Mostrar el títol y la descripció",
      // [Auto-translated] "Make the question visible if"
      visibleIf: "Haz que la pregunta sea visible si",
      // [Auto-translated] "Make the question required if"
      requiredIf: "Haga que la pregunta sea obligatòria si:",
      // [Auto-translated] "Move the question to page"
      page: "Mover la pregunta a la pàgina",
      // [Auto-translated] "Question box collapse state"
      state: "Estado de contracción del cuadro de pregunta",
      // [Auto-translated] "Number this question"
      showNumber: "Numerar esta pregunta",
      // [Auto-translated] "Question title alignment"
      titleLocation: "Alineación del títol de la pregunta",
      // [Auto-translated] "Question description alignment"
      descriptionLocation: "Alineación de la descripció de la pregunta",
      // [Auto-translated] "Error message alignment"
      errorLocation: "Alineación de mensajes de error",
      // [Auto-translated] "Increase the inner indent"
      indent: "Aumentar la sangría interior",
      // [Auto-translated] "Inline question width"
      width: "Ancho de la pregunta en línea",
      // [Auto-translated] "Minimum question width"
      minWidth: "Ancho mínimo de la pregunta",
      // [Auto-translated] "Maximum question width"
      maxWidth: "Ancho máximo de la pregunta",
      // [Auto-translated] "Update input field value"
      textUpdateMode: "Actualizar el valor del campo de entrada"
    },
    signaturepad: {
      // [Auto-translated] "Signature area width"
      signatureWidth: "Ancho del área de firma",
      // [Auto-translated] "Signature area height"
      signatureHeight: "Altura del área de firma",
      // [Auto-translated] "Auto-scale the signature area"
      signatureAutoScaleEnabled: "Escalado automàtic del área de firma",
      // [Auto-translated] "Show a placeholder within signature area"
      showPlaceholder: "Mostrar un marcador de posición dentro del área de firma",
      // [Auto-translated] "Placeholder text"
      placeholder: "Text de marcador de posición",
      // [Auto-translated] "Placeholder text in read-only or preview mode"
      placeholderReadOnly: "Text de marcador de posición en modo de solo lectura o vista prèvia",
      // [Auto-translated] "Show the Clear button within signature area"
      allowClear: "Mostrar el botón Borrar dentro del área de firma",
      // [Auto-translated] "Minimum stroke width"
      penMinWidth: "Anchura mínima del trazo",
      // [Auto-translated] "Maximum stroke width"
      penMaxWidth: "Anchura máxima del trazo",
      // [Auto-translated] "Stroke color"
      penColor: "Color del trazo"
    },
    comment: {
      // [Auto-translated] "Input field height (in lines)"
      rows: "Altura del campo de entrada (en líneas)"
    },
    // "Question numbering"
    showQuestionNumbers: "Mostrar números de pregunta",
    // "Question indexing type"
    questionStartIndex: "Índice de inicio de la pregunta (1, 2 o 'A', 'A')",
    expression: {
      // [Auto-translated] "Expression name"
      name: "Nom de la expressió",
      // [Auto-translated] "Expression title"
      title: "Títol de la expressió",
      // [Auto-translated] "Expression description"
      description: "Descripció de la expressió",
      // [Auto-translated] "Expression"
      expression: "Expressió"
    },
    trigger: {
      // [Auto-translated] "Expression"
      expression: "Expressió"
    },
    calculatedvalue: {
      // [Auto-translated] "Expression"
      expression: "Expressió"
    },
    filter: {
      // [Auto-translated] "Question to filter"
      targetQuestion: "Pregunta per filtrar",
      // [Auto-translated] "Filter fields"
      fields: "Camps de filtre",
      // [Auto-translated] "Show quick filters"
      showQuickFilters: "Mostra filtres ràpids",
      // [Auto-translated] "Show search bar"
      showSearchBar: "Mostra la barra de cerca",
      // [Auto-translated] "Fields to search"
      searchFields: "Camps a cercar",
      // [Auto-translated] "Search placeholder text"
      searchPlaceholder: "Cerca text marcador de posició",
      // [Auto-translated] "Show the All Filters button"
      showAllFiltersButton: "Mostra el botó Tots els filtres",
      // [Auto-translated] "Filter presets"
      presets: "Presets de filtre",
      // [Auto-translated] "Default preset"
      defaultPreset: "Predefinició predeterminada",
      // [Auto-translated] "Show presets"
      showPresets: "Mostrar presets",
      // [Auto-translated] "Allow users to edit presets"
      allowEditPresets: "Permetre als usuaris editar presets",
      // [Auto-translated] "Allow users to add presets"
      allowAddPresets: "Permetre als usuaris afegir presets",
      // [Auto-translated] "Allow users to delete presets"
      allowDeletePresets: "Permetre als usuaris eliminar presets"
    },
    filterpreset: {
      // [Auto-translated] "Preset name"
      name: "Nom predefinit",
      // [Auto-translated] "Preset title"
      title: "Títol predefinit",
      // [Auto-translated] "Filter expression"
      expression: "Expressió del filtre",
      // [Auto-translated] "Allow users to edit this preset"
      allowEdit: "Permetre als usuaris editar aquest predefinit",
      // [Auto-translated] "Allow users to delete this preset"
      allowDelete: "Permetre als usuaris eliminar aquest predefinit"
    },
    filterfield: {
      // [Auto-translated] "Field name"
      name: "Nom del camp",
      // [Auto-translated] "Field title"
      title: "Títol del camp",
      // [Auto-translated] "Available operators"
      operators: "Operadors disponibles",
      // [Auto-translated] "Show in quick filters"
      showInQuickFilters: "Mostra en filtres ràpids"
    },
    sortcriterion: {
      // [Auto-translated] "Sort by"
      field: "Ordenar per",
      // [Auto-translated] "Order"
      direction: "Ordre"
    },
    urlconditionitem: {
      // [Auto-translated] "Expression"
      expression: "Expressió"
    },
    htmlconditionitem: {
      // [Auto-translated] "Expression"
      expression: "Expressió"
    },
    // survey templates
    survey: {
      // [Auto-translated] "Survey title"
      title: "Títol de la enquesta",
      // [Auto-translated] "Survey description"
      description: "Descripció de la enquesta",
      // [Auto-translated] "Make the survey read-only"
      readOnly: "Hacer que la enquesta sea de solo lectura",
      // [Auto-translated] "Regional formats"
      regionalFormat: "Formats regionals"
    },
    page: {
      // [Auto-translated] "Page name"
      name: "Nom de la pàgina",
      // [Auto-translated] "Page title"
      title: "Títol de la pàgina",
      // [Auto-translated] "Page description"
      description: "Descripció de la pàgina",
      // [Auto-translated] "Make the page visible if"
      visibleIf: "Hacer que la pàgina sea visible si",
      // [Auto-translated] "Make the page required if"
      requiredIf: "Haga que la pàgina sea obligatòria si",
      // [Auto-translated] "Time limit to complete the page"
      timeLimit: "Límite de tiempo para completar la pàgina",
      // [Auto-translated] "Question order on the page"
      questionOrder: "Orden de las preguntes en la pàgina"
    },
    matrixdropdowncolumn: {
      // [Auto-translated] "Column name"
      name: "Nom de la columna",
      // [Auto-translated] "Column title"
      title: "Títol de la columna",
      // [Auto-translated] "Prevent duplicate responses"
      isUnique: "Evitar respuestas duplicadas",
      // [Auto-translated] "Column width"
      width: "Anchura de columna",
      // [Auto-translated] "Minimum column width"
      minWidth: "Anchura mínima de columna",
      // [Auto-translated] "Input field height (in lines)"
      rows: "Altura del campo de entrada (en líneas)",
      // [Auto-translated] "Make the column visible if"
      visibleIf: "Haga que la columna sea visible si",
      // [Auto-translated] "Make the column required if"
      requiredIf: "Haga que la columna sea obligatòria si",
      // [Auto-translated] "Each option in a separate column"
      showInMultipleColumns: "Cada opción en una columna separada",
      // [Auto-translated] "Allow sorting by this column"
      allowSort: "Permet ordenar per aquesta columna"
    },
    matrixcolumn: {
      // [Auto-translated] "Clear others in the same row"
      isExclusive: "Borrar otros en la misma fila"
    },
    multipletextitem: {
      // [Auto-translated] "Name"
      name: "Nom",
      // [Auto-translated] "Title"
      title: "Títol"
    },
    masksettings: {
      // [Auto-translated] "Save masked value in survey results"
      saveMaskedValue: "Desar el valor enmascarado en los resultados de la enquesta"
    },
    regionalformat: {
      // [Auto-translated] "Region"
      locale: "Regió",
      // [Auto-translated] "Date pattern"
      datePattern: "Patró de dates",
      // [Auto-translated] "Time pattern"
      timePattern: "Patró horari",
      // [Auto-translated] "Decimal separator"
      decimalSeparator: "Separador decimal",
      // [Auto-translated] "Thousands separator"
      thousandsSeparator: "Separador de milers",
      // [Auto-translated] "Currency symbol"
      currencySymbol: "Símbol de moneda",
      // [Auto-translated] "Currency pattern"
      currencyPattern: "Patró monetari"
    },
    patternmask: {
      // [Auto-translated] "Value pattern"
      pattern: "Patrón de valors"
    },
    datetimemask: {
      // [Auto-translated] "Minimum value"
      min: "Valor mínimo",
      // [Auto-translated] "Maximum value"
      max: "Valor máximo"
    },
    numericmask: {
      // [Auto-translated] "Allow negative values"
      allowNegativeValues: "Permitir valors negativos",
      // [Auto-translated] "Thousands separator"
      thousandsSeparator: "Separador de millares",
      // [Auto-translated] "Decimal separator"
      decimalSeparator: "Separador decimal",
      // [Auto-translated] "Value precision"
      precision: "Precisión de valor",
      // [Auto-translated] "Show trailing zeros"
      showTrailingZeros: "Mostra zeros posteriors",
      // [Auto-translated] "Minimum value"
      min: "Valor mínimo",
      // [Auto-translated] "Maximum value"
      max: "Valor máximo"
    },
    currencymask: {
      // [Auto-translated] "Currency symbol"
      currencySymbol: "Símbol de moneda",
      // [Auto-translated] "Currency pattern"
      currencyPattern: "Patró monetari"
    },
    // [Auto-translated] "Clear others when selected"
    isExclusive: "Borrar otros cuando se selecciona",
    // [Auto-translated] "Display both text and value"
    showValue: "Mostrar text y valor",
    // [Auto-translated] "Require user to enter a comment"
    isCommentRequired: "Requerir al usuario que introduzca un comentario",
    // "Display area height"
    imageHeight: "Altura de imatge",
    // "Display area width"
    imageWidth: "Ancho de la imatge",
    // "Join identifier"
    valueName: "Nom de valor",
    // [Auto-translated] "Default display value for dynamic texts"
    defaultDisplayValue: "Valor de visualización per defecte para textos dinámicos",
    // [Auto-translated] "Label alignment"
    rateDescriptionLocation: "Alineación de etiquetas",
    // [Auto-translated] "Cell error message alignment"
    cellErrorLocation: "Alineación de mensajes de error de celda",
    // [Auto-translated] "Enabled"
    enabled: "Habilitat",
    // [Auto-translated] "Disabled"
    disabled: "Deshabilitat",
    // [Auto-translated] "Inherit"
    inherit: "Heretar",
    // "Clear"
    clear: "Limpiar",
    // [Auto-translated] "Set"
    set: "Poner",
    // "Change"
    change: "Cambiar",
    // "Close"
    close: "Cerrar",
    // "Delete"
    delete: "Borrar",
    // "Add New"
    addNew: "Afegir nou",
    // "Click to add an item..."
    addItem: "Haga clic para agregar un artículo ...",
    // "Click to remove the item..."
    removeItem: "Haga click para eliminar el elemento...",
    // [Auto-translated] "Add {0}"
    addItemAriaLabel: "Afegeix {0}",
    // [Auto-translated] "Remove {0}"
    removeItemAriaLabel: "Elimina {0}",
    // "Drag the item"
    dragItem: "Arrastra el elemento",
    // [Auto-translated] "Expand nested choices"
    expandNestedChoices: "Expandeix les opcions anidades",
    // [Auto-translated] "Collapse nested choices"
    collapseNestedChoices: "Col·lapse de les eleccions nidades",
    // [Auto-translated] "Expand nested choices of {0}"
    expandNestedChoicesAriaLabel: "Expandeix les opcions nidades de {0}",
    // [Auto-translated] "Collapse nested choices of {0}"
    collapseNestedChoicesAriaLabel: "Col·lapsa les eleccions nidades de {0}",
    // [Auto-translated] "Show description"
    showDescription: "Descripció de l'espectacle",
    // [Auto-translated] "Hide description"
    hideDescription: "Descripció de l'amagatall",
    // "Edit"
    edit: "Editar",
    // "Done"
    doneEditing: "Hecho",
    // "Value is empty"
    emptyValue: "El valor está vacío",
    // "Manual Entry"
    fastEntry: "Entrada rápida",
    // "Value '{0}' is not unique"
    fastEntryNonUniqueError: "Valor '{0}' no es único",
    // "Please limit the number of items from {0} to {1}"
    fastEntryChoicesCountError: "Por favor, limita el númeror de elementos de {0} a {1}",
    // [Auto-translated] "Please enter at least {0} items"
    fastEntryChoicesMinCountError: "Introduce al menos {0} artículos",
    // "Enter the list of choice options and their IDs in the following format:\n\nid|option\n\nA choice option ID is not visible to respondents and can be used in conditional rules."
    fastEntryPlaceholder: "Puedes introducir datos en el següent formato:\nvalue1|text\nvalue2",
    // "Please select the action"
    conditionActionEmpty: "Por favor seleccione la acció",
    // "Select a question..."
    conditionSelectQuestion: "Seleccionar pregunta ...",
    // "Select a page..."
    conditionSelectPage: "Seleccionar pàgina ...",
    // "Select a panell..."
    conditionSelectPanel: "Seleccionar panell ...",
    // "Press ctrl+space to get expression completion hint"
    aceEditorHelp: "Presione CTRL + ESPACIO para obtener sugerencia de completar la expressió",
    // "Review before submit"
    showPreviewBeforeComplete: "Previsualitzar respuestas entes de enviar la enquesta",
    // [Auto-translated] "Enabled by a condition"
    overridingPropertyPrefix: "Habilitat por una condició",
    // [Auto-translated] "Reset"
    resetToDefaultCaption: "Restablecimiento",
    // "Please enter a value"
    propertyIsEmpty: "Porfavor introduzca un valor",
    // "Please enter a unique value"
    propertyIsNoUnique: "Por favor ingrese un valor único",
    // "Please enter a unique name"
    propertyNameIsNotUnique: "Por favor ingrese un nom único",
    // "Do not use reserved words: \"item\", \"choice\", \"panell\", \"row\"."
    propertyNameIsIncorrect: "No utilice palabras reservadas: \"elemento\", \"elección\", \"panell\", \"fila\".",
    // "You don't have any items yet"
    listIsEmpty: "Afegir un nou artículo",
    // "You don't have any choices yet"
    "listIsEmpty@choices": "No se han añadido opcions todavía",
    // [Auto-translated] "No custom rating values"
    "listIsEmpty@rateValues": "No hi ha valors de valoració personalitzats",
    // [Auto-translated] "No custom labels"
    "listIsEmpty@customLabels": "No hi ha etiquetes personalitzades",
    // [Auto-translated] "No areas"
    "listIsEmpty@areas": "Sense zones",
    // [Auto-translated] "No columns"
    "listIsEmpty@columns": "Sense columnes",
    // [Auto-translated] "No layout columns"
    "listIsEmpty@gridLayoutColumns": "No hi ha columnes de disposició",
    // [Auto-translated] "No rows"
    "listIsEmpty@rows": "No hi ha files",
    // [Auto-translated] "No validation rules"
    "listIsEmpty@validators": "No hi ha regles de validació",
    // [Auto-translated] "No custom variables"
    "listIsEmpty@calculatedValues": "No hi ha variables personalitzades",
    // [Auto-translated] "No triggers"
    "listIsEmpty@triggers": "Sense desencadenants",
    // [Auto-translated] "No conditional markup"
    "listIsEmpty@completedHtmlOnCondition": "Sense marcatge condicional",
    // [Auto-translated] "No links"
    "listIsEmpty@navigateToUrlOnCondition": "Sense enllaços",
    // [Auto-translated] "No pages"
    "listIsEmpty@pages": "Sense pàgines",
    // [Auto-translated] "No sort levels"
    "listIsEmpty@sortCriteria": "No hi ha nivells de sort",
    // [Auto-translated] "No presets"
    "listIsEmpty@filterPresets": "Sense presets",
    // [Auto-translated] "No fields"
    "listIsEmpty@filterFields": "Sense camps",
    // "Add new choice"
    "addNew@choices": "Añade una opción",
    // [Auto-translated] "Add rating value"
    "addNew@rateValues": "Valor d'avaluació",
    // [Auto-translated] "Add label"
    "addNew@customLabels": "Afegir etiqueta",
    // [Auto-translated] "Add area"
    "addNew@areas": "Afegeix àrea",
    // [Auto-translated] "Add column"
    "addNew@columns": "Afegir columna",
    // [Auto-translated] "Add row"
    "addNew@rows": "Afegeix fila",
    // [Auto-translated] "Add rule"
    "addNew@validators": "Regla d'afegir",
    // [Auto-translated] "Add variable"
    "addNew@calculatedValues": "Suma la variable",
    // [Auto-translated] "Add trigger"
    "addNew@triggers": "Afegir disparador",
    // [Auto-translated] "Add markup"
    "addNew@completedHtmlOnCondition": "Afegeix el marge",
    // [Auto-translated] "Add link"
    "addNew@navigateToUrlOnCondition": "Afegeix enllaç",
    // [Auto-translated] "Add page"
    "addNew@pages": "Afegeix pàgina",
    // [Auto-translated] "Add sort level"
    "addNew@sortCriteria": "Afegeix nivell d'ordenació",
    // [Auto-translated] "Add preset"
    "addNew@filterPresets": "Afegeix un ajust predefinit",
    // [Auto-translated] "Add field"
    "addNew@filterFields": "Afegir camp",
    // "Value"
    value: "Valor",
    // [Auto-translated] "Text"
    text: "Text",
    // "Image or video file URL"
    imageLink: "Enlace de imágen",
    // [Auto-translated] "URL"
    url: "URL",
    // "Path to data"
    path: "Camino",
    choicesbyurl: {
      // [Auto-translated] "Web service URL"
      url: "URL del servicio web",
      // [Auto-translated] "Get value to store from the following property"
      valueName: "Obtenga el valor para almacenar de la següent propiedad"
    },
    // "Get value to display from the following property"
    titleName: "Nom del títol",
    // "Get file URLs from the following property"
    imageLinkName: "Obtener URLs de imatge desde el següent campo JSON",
    // "Accept empty response"
    allowEmptyResponse: "Permitir respuestas vacías",
    // "Survey Title"
    surveyTitlePlaceholder: "Títol de la enquesta de entrada aquí",
    // "Page {num}"
    pageTitlePlaceholder: "Títol de la pàgina de entrada aquí",
    // [Auto-translated] "Panel Title"
    panelTitlePlaceholder: "Títol del panell",
    // [Auto-translated] "Start Page"
    startPageTitlePlaceholder: "Pàgina de inicio",
    // "Description"
    descriptionPlaceholder: "Ingrese una descripció",
    // "Description"
    surveyDescriptionPlaceholder: "Ingrese una descripció de la enquesta",
    // "Description"
    pageDescriptionPlaceholder: "Ingrese una descripció de la pàgina",
    // [Auto-translated] "Wrap choices"
    textWrapEnabled: "Opcions de envoltura",
    // "Enable the \"Other\" option"
    showOtherItem: "Tiene opción 'Otro'",
    // "Rename the \"Other\" option"
    otherText: "Cambiar text 'Otro'",
    // "Enable the \"None\" option"
    showNoneItem: "Tiene opcion 'Ninguno'",
    // [Auto-translated] "Enable the \"Refuse to Answer\" option"
    showRefuseItem: "Habilite la opción \"Negarse a responder\"",
    // [Auto-translated] "Enable the \"Don't Know\" option"
    showDontKnowItem: "Habilite la opción \"No sé\"",
    // "Rename the \"None\" option"
    noneText: "Cambiar text 'Ninguno'",
    // "Enable the \"Select All\" option"
    showSelectAllItem: "Tiene opción 'Selecionar todo'",
    // "Rename the \"Select All\" option"
    selectAllText: "Cambiar text de 'Seleccionar todo'",
    // "Minimum value for auto-generated items"
    choicesMin: "Valor mínimo para artículos generados automàtics",
    // "Maximum value for auto-generated items"
    choicesMax: "Valor máximo para artículos generados automàtics",
    // "Step value for auto-generated items"
    choicesStep: "La diferencia entre los artículos generados automàtics",
    // "Name"
    name: "Nom",
    // "Title"
    title: "Títol",
    // "Cell input type"
    cellType: "Tipo de célula",
    // "Column count"
    colCount: "Recuento de columnes",
    // "Choice order"
    choicesOrder: "Seleccione el orden de las opcions",
    // [Auto-translated] "Allow custom choices"
    allowCustomChoices: "Permitir opcions personalitzades",
    // [Auto-translated] "\"Create Custom Choice\" command text"
    createCustomChoiceText: "Text de la comanda \"Crea una elecció personalitzada\"",
    // "Visible"
    visible: "¿Es visible?",
    // "Required"
    isRequired: "¿Se requiere?",
    // [Auto-translated] "Require a positive answer"
    requireTrue: "Cal una resposta positiva",
    // [Auto-translated] "Mark as required"
    markRequired: "Marcar según sea necesario",
    // [Auto-translated] "Remove the required mark"
    removeRequiredMark: "Quitar la marca requerida",
    // "Require an answer in each row"
    eachRowRequired: "Requerir respuesta para todas las files",
    // [Auto-translated] "Prevent duplicate responses in rows"
    eachRowUnique: "Evitar respuestas duplicadas en files",
    // "Error message for required questions"
    requiredErrorText: "Text de error requerit",
    // [Auto-translated] "Error message when Yes is required"
    requireTrueErrorText: "Missatge d'error quan es requereix Sí",
    // "Display the question on a new line"
    startWithNewLine: "¿Empieza con la nova línea?",
    // "Rows"
    rows: "Número de files",
    // "Columns"
    cols: "Recuento de columnes",
    // "Placeholder text within input field"
    placeholder: "Placeholder de entrada",
    // "Show preview area"
    showPreview: "Mostrar área de vista prèvia",
    // "Store file content in JSON result as text"
    storeDataAsText: "Tienda el contenido del fitxer en el resultado de JSON como text",
    // "Maximum file size (in bytes)"
    maxSize: "Tamaño máximo de fitxer en bytes",
    // [Auto-translated] "Maximum number of files"
    maxFiles: "Número máximo de fitxers",
    // "Row count"
    rowCount: "Número de files",
    // [Auto-translated] "Rows per page"
    pageSize: "Files per pàgina",
    // [Auto-translated] "Allow users to sort rows"
    allowSort: "Permetre als usuaris ordenar files",
    // [Auto-translated] "Maximum sort levels"
    maxSortLevel: "Nivells màxims d'ordenació",
    // [Auto-translated] "Default sort order"
    sortCriteria: "Ordre d'ordenació per defecte",
    // [Auto-translated] "Show sort bar"
    showSortBar: "Barra d'ordenació de mostrar",
    // "Columns layout"
    columnLayout: "Diseño de columnes",
    // "\"Add Row\" button alignment"
    addRowButtonLocation: "Afegir la ubicación del botón de la fila",
    // [Auto-translated] "Transpose rows to columns"
    transposeData: "Transponer files a columnes",
    // "\"Add Row\" button text"
    addRowText: "Afegir text de botón de fila",
    // "\"Remove Row\" button text"
    removeRowText: "Eliminar el text del botón de fila",
    // [Auto-translated] "Input field title pattern"
    singleInputTitleTemplate: "Patrón de títol de campo de entrada",
    // "Minimum rating value"
    rateMin: "Valor mínimo",
    // "Maximum rating value"
    rateMax: "Valor máximo",
    // "Step value"
    rateStep: "Rango de los valors",
    // "Minimum value label"
    minRateDescription: "Descripció del valor mínimo",
    // "Maximum value label"
    maxRateDescription: "Descripció del valor máximo",
    // "Input type"
    inputType: "Tipo de entrada",
    // "Default Answer"
    defaultValue: "Valor por defecte",
    // "Default texts"
    cellsDefaultRow: "Textos de celdas per defecte",
    // "Maximum character limit"
    maxLength: "Longitud máxima",
    // "and"
    and: "y",
    // "or"
    or: "o",
    // "Remove"
    remove: "Eliminar",
    // "Add Condition"
    addCondition: "Afegir condició",
    // "Select a question to start configuring conditions."
    emptyLogicPopupMessage: "Selecciona una pegunta para epezar a configurar condicions.",
    // "If"
    if: "Si",
    // "then"
    then: "entonces",
    // "Target question"
    setToName: "Pregunta target",
    // "Question to copy answer from"
    fromName: "Pregunta desde la que copiar su respuesta",
    // "Question to skip to"
    gotoName: "Pregunta a la que saltar",
    // "Rule is incorrect"
    ruleIsNotSet: "La regla no es correcta",
    // "Add to the survey results"
    includeIntoResult: "Incluir en los resultados de la enquesta",
    // [Auto-translated] "Calculate only on survey completion"
    calculateOnComplete: "Calcular només en finalitzar l'enquesta",
    // "Make the title and description visible"
    showTitle: "Mostrar / Ocultar Títol",
    // "Select a survey language"
    locale: "Idioma per defecte",
    // "Select device type"
    simulator: "Elige dispositivo",
    // "Switch to landscape orientation"
    landscapeOrientation: "Orientación horizontal ",
    // "Switch to portrait orientation"
    portraitOrientation: "Cambiar a orientatión retrato",
    // "Clear hidden question values"
    clearInvisibleValues: "Claros valors invisibles",
    // "Limit to one response"
    cookieName: "Nom de la cookie (para deshabilitar la enquesta de ejecución dos veces localmente)",
    // "Auto-save survey progress on page change"
    partialSendEnabled: "Enviar resultados de enquestes en la pàgina Següent",
    // "Save the \"Other\" option value as a separate property"
    storeOthersAsComment: "Almacenar 'Otros' valor en campo separado",
    // "Show page titles"
    showPageTitles: "Mostrar descripció de la pàgina",
    // "Show page numbers"
    showPageNumbers: "Mostrar números de pàgina",
    // "\"Previous Page\" button text"
    pagePrevText: "Pàgina de text del botón anterior",
    // "\"Next Page\" button text"
    pageNextText: "Pàgina Següent botón de text",
    // "\"Complete Survey\" button text"
    completeText: "Text complet del botón",
    // "\"Review Answers\" button text"
    previewText: "Vista prèvia del botón del botón",
    // [Auto-translated] "Show the preview page in navigation"
    showPreviewInNavigation: "Mostra la pàgina de vista prèvia a la navegació",
    // [Auto-translated] "Preview page title in navigation"
    previewNavigationTitle: "Previsualitza el títol de la pàgina en la navegació",
    // "\"Edit Answer\" button text"
    editText: "Editar botón de text",
    // "\"Start Survey\" button text"
    startSurveyText: "Text de inicio de la enquesta",
    // "Show navigation buttons"
    showNavigationButtons: "Mostrar botones de navegación (navegación per defecte)",
    // [Auto-translated] "Navigation buttons alignment"
    navigationButtonsLocation: "Alineación de los botones de navegación",
    // "Show the \"Previous Page\" button"
    showPrevButton: "Mostrar botón anterior (el usuario puede volver a la pàgina anterior)",
    // "First page is a start page"
    firstPageIsStartPage: "La primera página en la enquesta es una pàgina iniciada",
    // "Show the \"Thank You\" page"
    showCompletePage: "Mostrar la pàgina completa al final (HTML finalizado)",
    // "Auto-advance to the next page"
    autoAdvanceEnabled: "Al responder todas las preguntes, vaya a la pàgina següent automáticamente",
    // [Auto-translated] "Complete the survey automatically"
    autoAdvanceAllowComplete: "Completar la enquesta automáticamente",
    // "Show the progress bar"
    showProgressBar: "Mostrar barra de progreso",
    // [Auto-translated] "Progress bar alignment"
    progressBarLocation: "Alineación de la barra de progreso",
    // "Question title alignment"
    questionTitleLocation: "Ubicación del títol de la pregunta",
    // "Question title width"
    questionTitleWidth: "Ancho del títol de la pregunta",
    // "Required symbol(s)"
    requiredMark: "La pregunta requerida (s) símbolo (s)",
    // "Question title template, default is: '{no}. {require} {title}'"
    questionTitleTemplate: "Plantilla de título de la pregunta, el valor per defecte es: '{no}.{requiere} {títol} '",
    // "Error message alignment"
    questionErrorLocation: "Ubicación de error de la pregunta",
    // "Focus first question on a new page"
    autoFocusFirstQuestion: "Enfoca la primera pregunta al cambiar la pàgina",
    // [Auto-translated] "Enable choice shortcuts"
    choiceShortcutsEnabled: "Activar dreceres d'elecció",
    // [Auto-translated] "Show formatting toolbar"
    toolbarVisibility: "Mostra la barra d'eines de format",
    // [Auto-translated] "Show keyboard hints"
    showKeyboardHints: "Mostra consells de teclat",
    // "Question order"
    questionOrder: "Orden de elementos en la pàgina",
    // "Time limit to complete the survey"
    timeLimit: "Tiempo máximo para terminar la enquesta",
    // "Time limit to complete one page"
    timeLimitPerPage: "Tiempo máximo para terminar una pàgina en la enquesta",
    // [Auto-translated] "Use a timer"
    showTimer: "Usar un temporizador",
    // "Timer alignment"
    timerLocation: "Mostrar panell de temporizador",
    // "Timer mode"
    timerInfoMode: "Mostrar modo de panell del temporizador",
    // "Enable entry addition"
    allowAddPanel: "Permitir agregar un panell",
    // "Enable entry removal"
    allowRemovePanel: "Permitir eliminar el panell",
    // "\"Add Entry\" button text"
    addPanelText: "Añadiendo text del panell",
    // "\"Remove Entry\" button text"
    removePanelText: "Eliminar text del panell",
    // "Show all elements on one page"
    isSinglePage: "Mostrar todos los elementos en una pàgina",
    // "HTML markup"
    html: "Html",
    // "Answer"
    setValue: "Respuesta",
    // "Storage format"
    dataFormat: "Formato imatge",
    // "Enable row addition"
    allowAddRows: "Permitir afegir files",
    // "Enable row removal"
    allowRemoveRows: "Permitir eliminar files",
    // "Enable row reordering"
    allowRowReorder: "Permitor drag and drop de files",
    // "Does not apply if you specify the exact display area width or height."
    responsiveImageSizeHelp: "No aplica si especificas el ancho o alto exacto de la imatge.",
    // "Minimum display area width"
    minImageWidth: "Ancho de imatge mínimo",
    // "Maximum display area width"
    maxImageWidth: "Ancho de imatge máximo",
    // "Minimum display area height"
    minImageHeight: "Alto de imatge mínimo",
    // "Maximum display area height"
    maxImageHeight: "Alto de imatge máximo",
    // "Minimum value"
    minValue: "Valor mínimo",
    // "Maximum value"
    maxValue: "Valor máximo",
    // [Auto-translated] "Case insensitive"
    caseInsensitive: "No distingue entre mayúsculas y minúscu",
    // "Minimum length (in characters)"
    minLength: "Longitud mínima",
    // "Allow digits"
    allowDigits: "Permitir dígitos",
    // "Minimum count"
    minCount: "Cantidad mínima",
    // "Maximum count"
    maxCount: "Cantidad máxima",
    // "Regular expression"
    regex: "Expressió regular",
    surveyvalidator: {
      // [Auto-translated] "Notification message for invalid input"
      text: "Missatge de notificació per entrada invàlida",
      // [Auto-translated] "Valid when"
      expression: "Vàlid quan",
      // [Auto-translated] "Notification type"
      notificationType: "Tipo de notificación",
      // [Auto-translated] "Maximum length (in characters)"
      maxLength: "Longitud máxima (en caracteres)"
    },
    // "Total row header"
    totalText: "Text total",
    // "Aggregation method"
    totalType: "Tipo total",
    // "Total value expression"
    totalExpression: "Expressió total",
    // "Total value display format"
    totalDisplayStyle: "Estilo de visualización total",
    // "Currency"
    totalCurrency: "Moneda total",
    // "Formatted string"
    totalFormat: "Formato total",
    // "Survey logo"
    logo: "Logo (URL o cadene codificada en base64)",
    // "Survey layout"
    questionsOnPageMode: "Estructura de la enquesta",
    // "Restrict answer length"
    maxTextLength: "Longitud máxima de la respuesta (en caracteres)",
    // "Restrict comment length"
    maxCommentLength: "Longitud máxima de comentario (en caracteres)",
    // [Auto-translated] "Comment area height (in lines)"
    commentAreaRows: "Altura del área de comentarios (en líneas)",
    // "Auto-expand text areas"
    autoGrowComment: "Auto-expand de comentario si es necesario",
    // [Auto-translated] "Allow users to resize text areas"
    allowResizeComment: "Permitir a los usuarios cambiar el tamaño de las áreas de text",
    // "Update input field values"
    textUpdateMode: "Actualizar valor del text de la pregunta",
    // [Auto-translated] "Input mask type"
    maskType: "Tipo de máscara de entrada",
    // "Set focus on the first invalid answer"
    autoFocusFirstError: "Fijar foco en la primera respuesta no válida",
    // "Run validation"
    checkErrorsMode: "Ejecutar validació",
    // [Auto-translated] "Validate empty fields on lost focus"
    validateVisitedEmptyFields: "Validar campos vacíos en caso de pérdida de foco",
    // "Redirect to an external link after submission"
    navigateToUrl: "Navegar a URL",
    // "Dynamic external link"
    navigateToUrlOnCondition: "URL dinámica",
    // "Markup to show if the user already filled out this survey"
    completedBeforeHtml: "Markup para mostrar si el usuario ya completó la enquesta",
    // "\"Thank You\" page markup"
    completedHtml: "Markup de pàgina de enquesta completada",
    // "Dynamic \"Thank You\" page markup"
    completedHtmlOnCondition: "Markup de pàgina de enquesta dinámica completada",
    // "Markup to show while survey model is loading"
    loadingHtml: "Markup para mostrar mienstras que la enquesta se está cargando",
    // "Comment area text"
    commentText: "Area de text de comentario",
    // "Autocomplete type"
    autocomplete: "Tipo autocompletado",
    // "Label for \"True\""
    labelTrue: "Etiqueta \"Verdadero\"",
    // "Label for \"False\""
    labelFalse: "Etiqueta \"Falso\"",
    // "Show the Clear button"
    allowClear: "Mostrar el botón limpiar",
    // [Auto-translated] "Search mode"
    searchMode: "Modo de búsqueda",
    // [Auto-translated] "Display format"
    displayStyle: "Formato de visualización",
    // "Formatted string"
    format: "Cadena formateada",
    // "Maximum fractional digits"
    maximumFractionDigits: "Número máximo de dígitos de fracción",
    // "Minimum fractional digits"
    minimumFractionDigits: "Número mínimo de dígitos de fracción",
    // "Display grouping separators"
    useGrouping: "Mostrar seperadores de agrupación",
    // "Enable multiple file upload"
    allowMultiple: "Permitir múltiples ficheros",
    // "Preview uploaded images"
    allowImagesPreview: "Previsualitzar imatges",
    // [Auto-translated] "Accepted file categories"
    acceptedCategories: "Categorías de fitxer aceptadas",
    // [Auto-translated] "Additional file extensions"
    acceptedTypes: "Extensiones de fitxer adicionales",
    // "Wait for upload to complete"
    waitForUpload: "Espera a que se complete la carga",
    // "Row details alignment"
    detailPanelMode: "Localización del panell de detalle",
    // "Minimum row count"
    minRowCount: "Mínimo número de files",
    // "Maximum row count"
    maxRowCount: "Máximo número de files",
    // [Auto-translated] "Row count expression"
    rowCountExpression: "Expressió del recompte de files",
    // "Confirm row removal"
    confirmDelete: "Confirmar borrado de fila",
    // "Confirmation message"
    confirmDeleteText: "Mensaje de confirmación",
    // "Initial number of entries"
    panelCount: "Número incial de panell",
    // "Minimum number of entries"
    minPanelCount: "Número mínimo de panells",
    // "Maximum number of entries"
    maxPanelCount: "Número máximo de panells",
    // [Auto-translated] "Entry count expression"
    panelCountExpression: "Expressió del recompte d'entrades",
    // "Initial entry state"
    panelsState: "Estado de expansión del panell interno",
    // "\"Previous Entry\" button text"
    prevPanelText: "Tooltip del botón de panell previo",
    // "\"Next Entry\" button text"
    nextPanelText: "Tooltip del botón de següent panell",
    // "\"Remove Entry\" button alignment"
    removePanelButtonLocation: "Localización del botón eliminar panell",
    // "Hide the question if it has no rows"
    hideIfRowsEmpty: "Ocultar pregunta si no hay más files",
    // "Hide columns if there are no rows"
    hideColumnsIfEmpty: "Ocultar columnes si no hay files",
    // [Auto-translated] "Custom rating values"
    rateValues: "Valores de clasificación personalitzats",
    // [Auto-translated] "Rating count"
    rateCount: "Recuento de calificaciones",
    // [Auto-translated] "Rating configuration"
    autoGenerate: "Configuració de clasificación",
    slider: {
      // [Auto-translated] "Min value"
      min: "Valor mínimo",
      // [Auto-translated] "Max value"
      max: "Valor máximo",
      // [Auto-translated] "Step value"
      step: "Valor del paso",
      // [Auto-translated] "Show scale labels"
      showLabels: "Mostrar etiquetas de escala",
      // [Auto-translated] "Show tooltips"
      tooltipVisibility: "Mostrar información sobre herramientas",
      // [Auto-translated] "Allow thumb crossing"
      allowSwap: "Permitir el cruce de pulgares",
      // [Auto-translated] "Number of auto-generated labels"
      labelCount: "Número de etiquetas generadas automáticamente",
      // [Auto-translated] "Min value expression"
      minValueExpression: "Expressió de valor mínimo",
      // [Auto-translated] "Max value expression"
      maxValueExpression: "Expressió de valor máximo",
      // [Auto-translated] "Scale labels configuration"
      autoGenerate: "Configuració de etiquetas de escala",
      // [Auto-translated] "Slider type"
      sliderType: "Tipo de control deslizante",
      // [Auto-translated] "Min range length"
      minRangeLength: "Longitud mínima del rango",
      // [Auto-translated] "Max range length"
      maxRangeLength: "Longitud máxima de rango",
      // [Auto-translated] "Custom labels"
      customLabels: "Etiquetas personalitzades",
      // [Auto-translated] "Label format"
      labelFormat: "Formato de etiqueta",
      // [Auto-translated] "Tooltip format"
      tooltipFormat: "Formato de información sobre herramientas"
    },
    imagemap: {
      // [Auto-translated] "Image URL"
      imageLink: "URL de la imatge",
      // [Auto-translated] "Areas"
      areas: "Zones",
      // [Auto-translated] "Allow multiple selections"
      multiSelect: "Permetre múltiples seleccions",
      // [Auto-translated] "Value property name"
      valuePropertyName: "Nom de la propietat de valor",
      // [Auto-translated] "Shape"
      shape: "Forma",
      // [Auto-translated] "Idle fill color"
      idleFillColor: "Color d'ompliment en ralentí",
      // [Auto-translated] "Idle stroke color"
      idleStrokeColor: "Color del traç de ralentí",
      // [Auto-translated] "Idle stroke width"
      idleStrokeWidth: "Amplada de carrera al ralentí",
      // [Auto-translated] "Hover fill color"
      hoverFillColor: "Color de farciment en hover",
      // [Auto-translated] "Hover stroke color"
      hoverStrokeColor: "Color del traç flotant",
      // [Auto-translated] "Hover stroke width"
      hoverStrokeWidth: "Amplada del traç en vol estacionari",
      // [Auto-translated] "Selected fill color"
      selectedFillColor: "Color de farciment seleccionat",
      // [Auto-translated] "Selected stroke color"
      selectedStrokeColor: "Color de traç seleccionat",
      // [Auto-translated] "Selected stroke width"
      selectedStrokeWidth: "Amplada de traç seleccionada",
      // [Auto-translated] "Maximum selected areas"
      maxSelectedAreas: "Àrees màximes seleccionades",
      // [Auto-translated] "Minimum selected areas"
      minSelectedAreas: "Àrees mínimes seleccionades"
    },
    imagemaparea: {
      // [Auto-translated] "Value"
      value: "Valor",
      // [Auto-translated] "Shape"
      shape: "Forma",
      // [Auto-translated] "Coordinates"
      coords: "Coordenades",
      // [Auto-translated] "Idle fill color"
      idleFillColor: "Color d'ompliment en ralentí",
      // [Auto-translated] "Idle stroke color"
      idleStrokeColor: "Color del traç de ralentí",
      // [Auto-translated] "Idle stroke width"
      idleStrokeWidth: "Amplada de carrera al ralentí",
      // [Auto-translated] "Hover fill color"
      hoverFillColor: "Color de farciment en hover",
      // [Auto-translated] "Hover stroke color"
      hoverStrokeColor: "Color del traç flotant",
      // [Auto-translated] "Hover stroke width"
      hoverStrokeWidth: "Amplada del traç en vol estacionari",
      // [Auto-translated] "Selected fill color"
      selectedFillColor: "Color de farciment seleccionat",
      // [Auto-translated] "Selected stroke color"
      selectedStrokeColor: "Color de traç seleccionat",
      // [Auto-translated] "Selected stroke width"
      selectedStrokeWidth: "Amplada de traç seleccionada"
    },
    file: {
      // [Auto-translated] "Image height"
      imageHeight: "Altura de la imatge",
      // [Auto-translated] "Image width"
      imageWidth: "Ancho de la imatge",
      // [Auto-translated] "Confirm file deletion"
      confirmDelete: "Confirmar l'eliminació del fitxer"
    },
    // "Hide the question if it has no choices"
    hideIfChoicesEmpty: "Ocultar la pregunta si no contiene opcions",
    // "Minimum width"
    minWidth: "Anchura mímima (en valors aceptados CSS)",
    // "Maximum width"
    maxWidth: "Anchura máxima (en valors aceptados CSS)",
    // "Width"
    width: "Ancho (en valors aceptados CSS)",
    // "Show column headers"
    showHeader: "Mostrar cabeceras de columna",
    // "Show horizontal scrollbar"
    horizontalScroll: "Mostrar scrollbar horizontal",
    // "Minimum column width"
    columnMinWidth: "Anchura mímima de columna (en valors aceptados CSS)",
    // "Row header width"
    rowTitleWidth: "Anchura de cabecera de fila (en valors aceptados CSS)",
    // "Value to store when \"True\" is selected"
    valueTrue: "Valor \"verdadero\"",
    // "Value to store when \"False\" is selected"
    valueFalse: "Valor \"falso\"",
    // "\"Value is below minimum\" error message"
    minErrorText: "Mensaje de error \"El valor está por debajo del mínimo\"",
    // "\"Value exceeds maximum\" error message"
    maxErrorText: "Mensaje de error \"El valor supera el máximo\"",
    // [Auto-translated] "\"Value does not match step size\" error message"
    stepErrorText: "Missatge d'error \"El valor no coincideix amb la mida del pas\"",
    // "\"Empty comment\" error message"
    otherErrorText: "Mensaje de error \"Comentario vacío\"",
    // "Error message for duplicate responses"
    keyDuplicationError: "Mensaje de error \"Valor de clave no único\"",
    // [Auto-translated] "Minimum choices to select"
    minSelectedChoices: "Opcions mínimas para seleccionar",
    // [Auto-translated] "Maximum choices to select"
    maxSelectedChoices: "Máximo de opcions para seleccionar",
    // "Logo width"
    logoWidth: "Ancho de Logo (en valors aceptados CSS)",
    // "Logo height"
    logoHeight: "Alto de Logo (en valors aceptados CSS)",
    // "Read-only"
    readOnly: "Sólo-lectura",
    // [Auto-translated] "Read-only mode"
    readOnlyMode: "Mode de només lectura",
    // "Disable the read-only mode if"
    enableIf: "Editable si",
    // "\"No rows\" message"
    noRowsText: "Mensaje \"Sin files\"",
    // "Separate special choices"
    separateSpecialChoices: "Opcions de separación especiales (None, Other, Select All)",
    // "Copy choices from the following question"
    choicesFromQuestion: "Copiar opcions de la següent pregunta",
    // "Which choice options to copy"
    choicesFromQuestionMode: "Qué opcions a copiar?",
    // [Auto-translated] "Use values from the following matrix column or panel question as choice IDs"
    choiceValuesFromQuestion: "Utilitza valors de la següent columna de matriu o pregunta de panell com a identificadors d'elecció",
    // [Auto-translated] "Use values from the following matrix column or panel question as choice texts"
    choiceTextsFromQuestion: "Utilitza valors de la següent columna matricial o pregunta de vinyeta com a textos de tria",
    // [Auto-translated] "Display page titles in the progress bar"
    progressBarShowPageTitles: "Mostrar los títols de las pàgines en la barra de progreso",
    // [Auto-translated] "Display navigation text in the progress bar"
    progressBarShowNavigationText: "Mostra el text de navegació a la barra de progrés",
    // [Auto-translated] "Navigation text alignment"
    progressBarNavigationTextLocation: "Alineació del text de navegació",
    // [Auto-translated] "Display page numbers in the progress bar"
    progressBarShowPageNumbers: "Mostrar números de pàgina en la barra de progreso",
    // "Add a comment box"
    showCommentArea: "Mostrar el área de comentarios",
    // [Auto-translated] "Placeholder text for the comment box"
    commentPlaceholder: "Text de marcador de posición para el cuadro de comentarios",
    // [Auto-translated] "Show the labels as extreme values"
    displayRateDescriptionsAsExtremeItems: "Mostrar las etiquetas como valors extremos",
    // "Row order"
    rowOrder: "Orden de files",
    // "Nested column count"
    columnColCount: "Número de columnes anidadas",
    // "Correct Answer"
    correctAnswer: "Respuesta correcta",
    // "Default Values"
    defaultPanelValue: "Valores por defecte",
    // "Cell Texts"
    cells: "Textos de celda",
    // [Auto-translated] "Select a file or paste a file link..."
    fileInputPlaceholder: "Seleccione un archivo o pegue un enlace de fitxer...",
    // "Prevent duplicate responses in the following column"
    keyName: "Columna clave",
    itemvalue: {
      // [Auto-translated] "Make the option visible if"
      visibleIf: "Haga que la opción sea visible si",
      // [Auto-translated] "Make the option selectable if"
      enableIf: "Haga que la opción sea seleccionable si"
    },
    "itemvalue@rows": {
      // [Auto-translated] "Make the row visible if"
      visibleIf: "Haga que la fila sea visible si",
      // [Auto-translated] "Make the row editable if"
      enableIf: "Hacer que la fila sea editable si"
    },
    imageitemvalue: {
      // "Alt text"
      text: "Text alternativo"
    },
    // "Logo alignment"
    logoPosition: "Posición del logotipo",
    // [Auto-translated] "Preview mode"
    previewMode: "Modo de vista prèvia",
    // [Auto-translated] "Enable grid layout"
    gridLayoutEnabled: "Habilitar el diseño de cuadrícula",
    // [Auto-translated] "Grid columns"
    gridLayoutColumns: "Columnas de cuadrícula",
    // [Auto-translated] "Mask settings"
    maskSettings: "Ajustes de la máscara",
    // [Auto-translated] "Row details error message alignment"
    detailErrorLocation: "Alineación de mensajes de error de detalles de fila",
    // Creator tabs
    tabs: {
      // [Auto-translated] "General"
      general: "General",
      // "HTML Editor"
      html: "Editor HTML",
      // "Columns"
      columns: "Columnas",
      // "Rows"
      rows: "Filas",
      // [Auto-translated] "Entries"
      entries: "Inscripcions",
      // "Choice Options"
      choices: "Opcions",
      // "Items"
      items: "Artículos",
      // "Visible If"
      visibleIf: "Visible si",
      // "Editable If"
      enableIf: "Habilitar si",
      // "Required If"
      requiredIf: "Requerit si",
      // "Rating Values"
      rateValues: "Valores de la tasa",
      // [Auto-translated] "Slider Settings"
      sliderSettings: "Configuració del control deslizante",
      // [Auto-translated] "Filter Settings"
      filterSettings: "Configuració del filtre",
      // [Auto-translated] "Filter Presets"
      filterPresets: "Presets de filtre",
      // "Choices from a Web Service"
      choicesByUrl: "Opcions de la web",
      // "Numbering"
      numbering: "Numeración",
      // "Validators"
      validators: "Validadors",
      // "Navigation"
      navigation: "Navegación",
      // "Question Settings"
      question: "Pregunta",
      // "Pages"
      pages: "Páginas",
      // [Auto-translated] "Regional Formats"
      regionalFormat: "Formats regionals",
      // "Quiz Mode"
      timer: "Horas / cuestionario",
      // "Calculated Values"
      calculatedValues: "Valores calculados",
      // "Triggers"
      triggers: "Disparadors",
      // "Title template"
      templateTitle: "Títol de la plantilla",
      // "Totals"
      totals: "Totales",
      // "Conditions"
      logic: "Lògica",
      // [Auto-translated] "Input Mask Settings"
      mask: "Configuració de la máscara de entrada",
      layout: {
        // [Auto-translated] "Panel Layout"
        panel: "Disposició de panells",
        // [Auto-translated] "Layout"
        question: "Diseño",
        // [Auto-translated] "Layout"
        base: "Diseño"
      },
      // "Data"
      data: "Datos",
      // "Validation"
      validation: "Validació",
      // "Individual Cell Texts"
      cells: "Células",
      // "\"Thank You\" Page"
      showOnCompleted: "Mostrar en completado",
      // "Logo in the Survey Header"
      logo: "Logo en el títol de la enquesta",
      // "Expression"
      expression: "Expressió",
      // [Auto-translated] "Question Settings"
      questionSettings: "Configuració de la pregunta",
      // "Header"
      header: "Encabezado",
      // "Background"
      background: "Fondo",
      // "Appearance"
      appearance: "Apariencia",
      // [Auto-translated] "Accent colors"
      accentColors: "Colores de acento",
      // [Auto-translated] "Surface background"
      surfaceBackground: "Fondo de superficie",
      // [Auto-translated] "Scaling"
      scaling: "Escalada",
      // "Others"
      others: "Otras"
    },
    // "Items"
    items: "[Artículos: {0}]",
    // "Make choices visible if"
    choicesVisibleIf: "Opcions son visibles si",
    // "Make choices selectable if"
    choicesEnableIf: "Opcions son seleccionables si",
    // "Increase the inner indent"
    innerIndent: "Afegir indents internos",
    // [Auto-translated] "Use answers from the last entry as default"
    copyDefaultValueFromLastEntry: "Usar las respuestas de la última entrada como per defecte",
    // "Type expression here..."
    emptyExpressionPlaceHolder: "Escribir expressió aquí...",
    // "Clear hidden question values"
    clearIfInvisible: "Limpiar el valor si la pregunta se oculta",
    // "Store values in the following property"
    valuePropertyName: "Valor del nom de propiedad",
    // "Enable search-as-you-type"
    searchEnabled: "Habilitar búsqueda",
    // "Hide selected items"
    hideSelectedItems: "Ocultar elementos seleccionados",
    // [Auto-translated] "Collapse the dropdown upon selection"
    closeOnSelect: "Contraer el menú desplegable al seleccionarlo",
    // "Vertical alignment within cells"
    verticalAlign: "Alineación vertical",
    // "Alternate row colors"
    alternateRows: "Alternar files",
    // "Make columns visible if"
    columnsVisibleIf: "Columnas son visibles si",
    // "Make rows visible if"
    rowsVisibleIf: "Filas son visibes si",
    // [Auto-translated] "Placeholder text for the comment box"
    otherPlaceholder: "Text de marcador de posición para el cuadro de comentarios",
    // [Auto-translated] "Placeholder text for Local file"
    filePlaceholder: "Text de marcador de posición para fitxer local",
    // [Auto-translated] "Placeholder text for Camera"
    photoPlaceholder: "Text de marcador de posición para la cámara",
    // [Auto-translated] "Placeholder text for Local file or Camera"
    fileOrPhotoPlaceholder: "Text de marcador de posición para fitxer local o cámara",
    // [Auto-translated] "Rating icon"
    rateType: "Icono de calificación",
    // [Auto-translated] "Ex.: https://api.example.com/books"
    url_placeholder: "Ej.: https://api.example.com/books",
    // [Auto-translated] "Ex.: categories.fiction"
    path_placeholder: "Ej.: categories.fiction",
    // [Auto-translated] "Ex.: a)"
    questionStartIndex_placeholder: "Ej.: a)",
    // [Auto-translated] "Ex.: 6in"
    width_placeholder: "Ej.: 6 pulgadas",
    // [Auto-translated] "Ex.: 600px"
    minWidth_placeholder: "Ej.: 600px",
    // [Auto-translated] "Ex.: 50%"
    maxWidth_placeholder: "Ej.: 50%",
    // "auto"
    imageHeight_placeholder: "Automàtic",
    // "auto"
    imageWidth_placeholder: "Automàtic",
    // [Auto-translated] "Ex.: 100px"
    itemTitleWidth_placeholder: "Ej.: 100px",
    theme: {
      // [Auto-translated] "Theme"
      themeName: "Tema",
      // [Auto-translated] "Question appearance"
      isPanelless: "Apariencia de la pregunta",
      // [Auto-translated] "Background and corner radius"
      editorPanel: "Fondo y radio de esquina",
      // [Auto-translated] "Background and corner radius"
      questionPanel: "Fondo y radio de esquina",
      // [Auto-translated] "Accent color"
      primaryColor: "Color de acento",
      // [Auto-translated] "Panel and question box opacity"
      panelBackgroundTransparency: "Opacitat dels panells i de la caixa de preguntes",
      // [Auto-translated] "Input element opacity"
      questionBackgroundTransparency: "Opacidad del elemento de entrada",
      // [Auto-translated] "Survey font size"
      fontSize: "Tamaño de fuente de la enquesta",
      // [Auto-translated] "Survey scale factor"
      scale: "Factor de escala de la enquesta",
      // [Auto-translated] "Corner radius"
      cornerRadius: "Radio de esquina",
      // [Auto-translated] "Advanced mode"
      advancedMode: "Modo avanzado",
      // [Auto-translated] "Title font"
      pageTitle: "Fuente del títol",
      // [Auto-translated] "Description font"
      pageDescription: "Descripció fuente",
      // [Auto-translated] "Title font"
      questionTitle: "Fuente del títol",
      // [Auto-translated] "Description font"
      questionDescription: "Descripció fuente",
      // [Auto-translated] "Font"
      inputContent: "Fuente",
      // [Auto-translated] "Opacity"
      backgroundOpacity: "Opacidad", // Auto-generated string
      // [Auto-translated] "Survey font family"
      "--sjs2-typography-font-family-text": "Família tipogràfica d'enquesta",
      // [Auto-translated] "Background color"
      "--sjs2-color-utility-surface-survey": "Color de fons",
      // [Auto-translated] "Accent background colors"
      "--sjs2-color-project-brand-600": "Colors de fons d'accent",
      // [Auto-translated] "Accent foreground colors"
      "--sjs2-color-fg-brand-on-primary": "Colors d'accent en primer pla",
      // [Auto-translated] "Error message colors"
      "--sjs2-color-bg-alert-primary": "Colors del missatge d'error",
      // [Auto-translated] "Shadow effects"
      "--sjs2-border-effect-surface-default": "Efectes d'ombra",
      // [Auto-translated] "Shadow effects"
      "--sjs2-border-effect-component-formbox-default": "Efectes d'ombra",
      // [Auto-translated] "Colors"
      "--sjs2-color-component-input-default-line": "Colors"
    },
    "header@header": {
      // [Auto-translated] "View"
      headerView: "Vista",
      // [Auto-translated] "Logo alignment"
      logoPosition: "Alineación del logotipo",
      // [Auto-translated] "Survey title font"
      surveyTitle: "Fuente del títol de la enquesta",
      // [Auto-translated] "Survey description font"
      surveyDescription: "Fuente de descripció de la enquesta",
      // [Auto-translated] "Survey title font"
      headerTitle: "Fuente del títol de la enquesta",
      // [Auto-translated] "Survey description font"
      headerDescription: "Fuente de descripció de la enquesta",
      // [Auto-translated] "Content area width"
      inheritWidthFrom: "Ancho del área de contenido",
      // [Auto-translated] "Text width"
      textAreaWidth: "Ancho del text",
      // [Auto-translated] "Background color"
      backgroundColorSwitch: "Color de fondo",
      // [Auto-translated] "Background image"
      backgroundImage: "Imatge de fondo",
      // [Auto-translated] "Opacity"
      backgroundImageOpacity: "Opacidad",
      // [Auto-translated] "Overlap"
      overlapEnabled: "Solapar",
      // [Auto-translated] "Logo alignment"
      logoPositionX: "Alineación del logotipo",
      // [Auto-translated] "Survey title alignment"
      titlePositionX: "Alineación del títol de la enquesta",
      // [Auto-translated] "Survey description alignment"
      descriptionPositionX: "Alineación de la descripció de la enquesta"
    }
  },
  // Property values
  pv: {
    // [Auto-translated] "true"
    "true": "verdadero",
    // [Auto-translated] "false"
    "false": "falso",
    // [Auto-translated] "Local file"
    file: "Fitxer local",
    // [Auto-translated] "Camera"
    camera: "Cámara",
    // [Auto-translated] "Local file or Camera"
    "file-camera": "Fitxer local o cámara",
    // [Auto-translated] "Inherit"
    inherit: "Heretar",
    // "Heredar"
    default: "defecte",
    // "Initial"
    initial: "inicial",
    // "Random"
    random: "aleatoria",
    // "Collapsed"
    collapsed: "colapsada",
    // "Expanded"
    expanded: "expandida",
    // "None"
    none: "ninguna",
    // "Ascending"
    asc: "ascendente",
    // "Descending"
    desc: "descendiendo",
    // [Auto-translated] "Selected"
    selected: "Seleccionado",
    // [Auto-translated] "Unselected"
    unselected: "Sin seleccionar",
    // [Auto-translated] "decimal"
    decimal: "Decimal",
    // "currency"
    currency: "divisa",
    // "percent"
    percent: "porcentaje",
    // "First panell is expanded"
    firstExpanded: "Primer Expandido",
    // "Hide question numbers"
    off: "no mostrar",
    // "List"
    list: "lista",
    // [Auto-translated] "Carousel"
    carousel: "Carrusel",
    // [Auto-translated] "Tabs"
    tab: "Pestañas",
    // "Horizontal"
    horizontal: "horizontal",
    // "Vertical"
    vertical: "vertical",
    // "Top"
    top: "arriba",
    // "Bottom"
    bottom: "abajo",
    // "Top and bottom"
    topBottom: "arriba y abajo",
    // "Left"
    left: "izquierda",
    // "Right"
    right: "Derecha",
    // [Auto-translated] "Center"
    center: "Centro",
    // [Auto-translated] "Left and right"
    leftRight: "Izquierda y derecha",
    // [Auto-translated] "Middle"
    middle: "Medio",
    // [Auto-translated] "color"
    color: "Color",
    // "date"
    date: "fecha",
    // "datetime"
    datetime: "fecha hora",
    // "datetime-local"
    "datetime-local": "fecha hora-local",
    // [Auto-translated] "email"
    email: "Correo electrónico",
    // "month"
    month: "mes",
    // "number"
    number: "número",
    // [Auto-translated] "password"
    password: "contraseña",
    // "range"
    range: "rango",
    // [Auto-translated] "tel"
    tel: "Tel",
    // [Auto-translated] "text"
    text: "Text",
    // "time"
    time: "hora",
    // [Auto-translated] "url"
    url: "URL",
    // "week"
    week: "semana",
    // "Hidden"
    hidden: "oculta",
    // [Auto-translated] "Contain"
    contain: "Contener",
    // [Auto-translated] "Cover"
    cover: "Cubrir",
    // [Auto-translated] "Fill"
    fill: "Llenar",
    // [Auto-translated] "Next"
    next: "Próximo",
    // [Auto-translated] "Last"
    last: "Último",
    // "Upon survey completion"
    onComplete: "Al completarse",
    // "When question gets hidden"
    onHidden: "Al ocultarse",
    // "When question or its panell/page gets hidden"
    onHiddenContainer: "Cuando la pregunta o su panell/pàgina se oculta",
    clearInvisibleValues: {
      // "Never"
      none: "Nunca"
    },
    clearIfInvisible: {
      // [Auto-translated] "Never"
      none: "Nunca"
    },
    readOnlyMode: {
      // [Auto-translated] "Read-only"
      readonly: "Només lectura",
      // [Auto-translated] "View"
      view: "Vista"
    },
    // [Auto-translated] "Radio buttons"
    radio: "Botons de ràdio",
    inputType: {
      // [Auto-translated] "Color"
      color: "Color",
      // [Auto-translated] "Date"
      date: "Fecha",
      // [Auto-translated] "Date and Time"
      "datetime-local": "Fecha y hora",
      // [Auto-translated] "Email"
      email: "Correo electrónico",
      // [Auto-translated] "Month"
      month: "Mes",
      // [Auto-translated] "Number"
      number: "Número",
      // [Auto-translated] "Password"
      password: "Contraseña",
      // [Auto-translated] "Range"
      range: "Gama",
      // [Auto-translated] "Phone Number"
      tel: "Número de teléfono",
      // [Auto-translated] "Text"
      text: "Mensaje de text",
      // [Auto-translated] "Time"
      time: "Hora",
      // [Auto-translated] "URL"
      url: "URL",
      // [Auto-translated] "Week"
      week: "Semana"
    },
    sliderType: {
      // [Auto-translated] "Single-Value"
      single: "Valor único",
      // [Auto-translated] "Range"
      range: "Gama"
    },
    tooltipVisibility: {
      // [Auto-translated] "Auto"
      auto: "Automàtic",
      // [Auto-translated] "Always"
      always: "Siempre",
      // [Auto-translated] "Never"
      never: "Nunca"
    },
    notificationType: {
      // [Auto-translated] "Error"
      error: "Error",
      // [Auto-translated] "Warning"
      warning: "Advertencia",
      // [Auto-translated] "Informational"
      info: "Informativo"
    },
    cameraFacingMode: {
      // [Auto-translated] "Front"
      user: "Davant",
      // [Auto-translated] "Rear"
      environment: "Darrera"
    },
    acceptedCategories: {
      // [Auto-translated] "Images"
      image: "Imágenes",
      // [Auto-translated] "Videos"
      video: "Videos",
      // [Auto-translated] "Audio"
      audio: "Audio",
      // [Auto-translated] "Documents"
      document: "Documentos",
      // [Auto-translated] "Archives"
      archive: "Fitxer",
      // [Auto-translated] "Custom"
      custom: "Costumbre"
    },
    autocomplete: {
      // [Auto-translated] "Full Name"
      name: "Nom complet",
      // [Auto-translated] "Prefix"
      "honorific-prefix": "Prefijo",
      // [Auto-translated] "First Name"
      "given-name": "Nom",
      // [Auto-translated] "Middle Name"
      "additional-name": "Segundo nom",
      // [Auto-translated] "Last Name"
      "family-name": "Apellido",
      // [Auto-translated] "Suffix"
      "honorific-suffix": "Sufijo",
      // [Auto-translated] "Nickname"
      nickname: "Apodo",
      // [Auto-translated] "Job Title"
      "organization-title": "Títol del trabajo",
      // [Auto-translated] "User Name"
      username: "Nom de usuario",
      // [Auto-translated] "New Password"
      "new-password": "Nova contraseña",
      // [Auto-translated] "Current Password"
      "current-password": "Contraseña actual",
      // [Auto-translated] "Organization Name"
      organization: "Nom de la organización",
      // [Auto-translated] "Full Street Address"
      "street-address": "Dirección completa",
      // [Auto-translated] "Address Line 1"
      "address-line1": "Línea de dirección 1",
      // [Auto-translated] "Address Line 2"
      "address-line2": "Línea de dirección 2",
      // [Auto-translated] "Address Line 3"
      "address-line3": "Línea de dirección 3",
      // [Auto-translated] "Level 4 Address"
      "address-level4": "Dirección de nivel 4",
      // [Auto-translated] "Level 3 Address"
      "address-level3": "Dirección de nivel 3",
      // [Auto-translated] "Level 2 Address"
      "address-level2": "Dirección de nivel 2",
      // [Auto-translated] "Level 1 Address"
      "address-level1": "Dirección de nivel 1",
      // [Auto-translated] "Country Code"
      country: "Código de país",
      // [Auto-translated] "Country Name"
      "country-name": "Nom del país",
      // [Auto-translated] "Postal Code"
      "postal-code": "Código postal",
      // [Auto-translated] "Cardholder Name"
      "cc-name": "Nom del titular de la tarjeta",
      // [Auto-translated] "Cardholder First Name"
      "cc-given-name": "Nom del titular de la tarjeta",
      // [Auto-translated] "Cardholder Middle Name"
      "cc-additional-name": "Segundo nom del titular de la tarjeta",
      // [Auto-translated] "Cardholder Last Name"
      "cc-family-name": "Apellido del titular de la tarjeta",
      // [Auto-translated] "Credit Card Number"
      "cc-number": "Número de tarjeta de crédito",
      // [Auto-translated] "Expiration Date"
      "cc-exp": "Fecha de caducidad",
      // [Auto-translated] "Expiration Month"
      "cc-exp-month": "Mes de vencimiento",
      // [Auto-translated] "Expiration Year"
      "cc-exp-year": "Año de vencimiento",
      // [Auto-translated] "Card Security Code"
      "cc-csc": "Código de seguridad de la tarjeta",
      // [Auto-translated] "Credit Card Type"
      "cc-type": "Tipo de tarjeta de crédito",
      // [Auto-translated] "Transaction Currency"
      "transaction-currency": "Moneda de la transacción",
      // [Auto-translated] "Transaction Amount"
      "transaction-amount": "Monto de la transacción",
      // [Auto-translated] "Preferred Language"
      language: "Idioma preferido",
      // [Auto-translated] "Birthday"
      bday: "Cumpleaños",
      // [Auto-translated] "Birthday Day"
      "bday-day": "Día de cumpleaños",
      // [Auto-translated] "Birthday Month"
      "bday-month": "Mes de cumpleaños",
      // [Auto-translated] "Birthday Year"
      "bday-year": "Año de cumpleaños",
      // [Auto-translated] "Gender"
      sex: "Género",
      // [Auto-translated] "Website URL"
      url: "URL del sitio web",
      // [Auto-translated] "Profile Photo"
      photo: "Foto de perfil",
      // [Auto-translated] "Telephone Number"
      tel: "Número de teléfono",
      // [Auto-translated] "Country Code for Phone"
      "tel-country-code": "Código de país para el teléfono",
      // [Auto-translated] "National Telephone Number"
      "tel-national": "Número de teléfono nacional",
      // [Auto-translated] "Area Code"
      "tel-area-code": "Código de área",
      // [Auto-translated] "Local Phone Number"
      "tel-local": "Número de teléfono local",
      // [Auto-translated] "Local Phone Prefix"
      "tel-local-prefix": "Prefijo de teléfono local",
      // [Auto-translated] "Local Phone Suffix"
      "tel-local-suffix": "Sufijo de teléfono local",
      // [Auto-translated] "Phone Extension"
      "tel-extension": "Extensión de teléfono",
      // [Auto-translated] "Email Address"
      email: "Dirección de correo electrónico",
      // [Auto-translated] "Instant Messaging Protocol"
      impp: "Protocolo de mensajería instantánea"
    },
    maskType: {
      // [Auto-translated] "None"
      none: "Ninguno",
      // [Auto-translated] "Pattern"
      pattern: "Patrón",
      // [Auto-translated] "Numeric"
      numeric: "Numérico",
      // [Auto-translated] "Date and Time"
      datetime: "Fecha y hora",
      // [Auto-translated] "Currency"
      currency: "Divisa"
    },
    inputTextAlignment: {
      // [Auto-translated] "Auto"
      auto: "Automàtic",
      // [Auto-translated] "Left"
      left: "Izquierda",
      // [Auto-translated] "Right"
      right: "Derecha"
    },
    // "All"
    all: "todas",
    // "Page"
    page: "pàgina",
    // "Survey"
    survey: "enquesta",
    // "When switching to the next page"
    onNextPage: "Al cambiar pàgina",
    // "After an answer is changed"
    onValueChanged: "Al cambiar valor",
    questionsOnPageMode: {
      // [Auto-translated] "Original structure"
      standard: "Estructura original",
      // [Auto-translated] "Show all questions on one page"
      singlePage: "Mostrar todas las preguntes en una sola pàgina",
      // [Auto-translated] "Show single question per page"
      questionPerPage: "Mostrar una sola pregunta por pàgina",
      // [Auto-translated] "Show single input field per page"
      inputPerPage: "Mostrar un solo campo de entrada por pàgina"
    },
    // [Auto-translated] "Show all questions"
    allQuestions: "Mostrar todas las preguntes",
    // [Auto-translated] "Show answered questions only"
    answeredQuestions: "Mostrar solo las preguntes respondidas",
    // "Completed pages"
    pages: "pàgines",
    // "Answered questions"
    questions: "preguntes",
    // "Answered required questions"
    requiredQuestions: "preguntes requerides",
    // "Valid answers"
    correctQuestions: "preguntes correctas",
    // "Completed pages (button UI)"
    buttons: "botones",
    // "Under the input field"
    underInput: "debajo de la respuesta",
    // "Under the question title"
    underTitle: "debajo del títol",
    // [Auto-translated] "On lost focus"
    onBlur: "Sobre el enfoque perdido",
    // "While typing"
    onTyping: "Mientras se escribe",
    // "Under the row"
    underRow: "Debajo de la fila",
    // "Under the row, display one section only"
    underRowSingle: "Debajo de la fila, sólo un panell es visible",
    // "Auto"
    auto: "Automàtic",
    // [Auto-translated] "Always"
    always: "Sempre",
    timerInfoMode: {
      // "Both"
      combined: "Ambos"
    },
    addRowButtonLocation: {
      // "Based on matrix layout"
      default: "Depende de la disposición de la matriz"
    },
    panelsState: {
      // "Locked"
      default: "Usuarios no pueden expandir o colapsar panells",
      // "Collapse all"
      collapsed: "Todos los panells colapsados",
      // "Expand all"
      expanded: "Todos los panells expandidos",
      // [Auto-translated] "First expanded"
      firstExpanded: "Primera expansión"
    },
    widthMode: {
      // "Static"
      static: "Estático",
      // [Auto-translated] "Responsive"
      responsive: "Sensible"
    },
    contentMode: {
      // "Image"
      image: "Imatge",
      // [Auto-translated] "Video"
      video: "Vídeo",
      // [Auto-translated] "YouTube"
      youtube: "YouTube (en inglés)"
    },
    displayMode: {
      // "Buttons"
      buttons: "Botomes",
      // [Auto-translated] "Dropdown"
      dropdown: "Menú desplegable",
      // [Auto-translated] "Segmented toggle"
      segmented: "Interruptor segmentat",
      // [Auto-translated] "Radio buttons"
      radio: "Botons de ràdio",
      // [Auto-translated] "Checkbox"
      checkbox: "Casella de marcar",
      // [Auto-translated] "Switch"
      switch: "Canvi",
      // [Auto-translated] "Custom"
      custom: "Costum"
    },
    rateColorMode: {
      // [Auto-translated] "Default"
      default: "Per defecte",
      // [Auto-translated] "Scale"
      scale: "Escama"
    },
    scaleColorMode: {
      // [Auto-translated] "Monochrome"
      monochrome: "Monocromo",
      // [Auto-translated] "Colored"
      colored: "Coloreado"
    },
    autoGenerate: {
      // [Auto-translated] "Auto-generate"
      "true": "Generación automàtica",
      // [Auto-translated] "Manual"
      "false": "Manual"
    },
    rateType: {
      // [Auto-translated] "Labels"
      labels: "Etiquetas",
      // [Auto-translated] "Stars"
      stars: "Estrellas",
      // [Auto-translated] "Smileys"
      smileys: "Emoticonos"
    },
    state: {
      // [Auto-translated] "Locked"
      default: "Cerrado con llave"
    },
    showQuestionNumbers: {
      // [Auto-translated] "Auto-numbering"
      default: "Numeración automàtica",
      // [Auto-translated] "Auto-numbering"
      on: "Numeración automàtica",
      // [Auto-translated] "Reset on each page"
      onPage: "Restablecer en cada pàgina",
      // [Auto-translated] "Reset on each panel"
      onpanel: "Reinici a cada panell",
      // [Auto-translated] "Recursive numbering"
      recursive: "Numeración recursiva",
      // [Auto-translated] "No numbering"
      off: "Sin numeración"
    },
    descriptionLocation: {
      // [Auto-translated] "Under the question title"
      underTitle: "Bajo el títol de la pregunta",
      // [Auto-translated] "Under the input field"
      underInput: "En el campo de entrada"
    },
    selectToRankAreasLayout: {
      // [Auto-translated] "Next to choices"
      horizontal: "Junto a las opcions",
      // [Auto-translated] "Above choices"
      vertical: "Opcions anteriores"
    },
    displayStyle: {
      // [Auto-translated] "Decimal"
      decimal: "Decimal",
      // [Auto-translated] "Currency"
      currency: "Divisa",
      // [Auto-translated] "Percentage"
      percent: "Porcentaje",
      // [Auto-translated] "Date"
      date: "Fecha"
    },
    totalDisplayStyle: {
      // [Auto-translated] "Decimal"
      decimal: "Decimal",
      // [Auto-translated] "Currency"
      currency: "Divisa",
      // [Auto-translated] "Percentage"
      percent: "Porcentaje",
      // [Auto-translated] "Date"
      date: "Fecha"
    },
    rowOrder: {
      // [Auto-translated] "Original"
      initial: "Text original en"
    },
    questionOrder: {
      // [Auto-translated] "Original"
      initial: "Text original en"
    },
    progressBarLocation: {
      // [Auto-translated] "Top"
      top: "Arriba",
      // [Auto-translated] "Bottom"
      bottom: "Fondo",
      // [Auto-translated] "Top and bottom"
      topbottom: "Arriba y abajo",
      // [Auto-translated] "Above the header"
      aboveheader: "Encima del encabezado",
      // [Auto-translated] "Below the header"
      belowheader: "Debajo del encabezado",
      // [Auto-translated] "Hidden"
      off: "Escondido"
    },
    progressBarNavigationTextLocation: {
      // [Auto-translated] "Inline"
      inline: "En línia"
    },
    // [Auto-translated] "Sum"
    sum: "Suma",
    // [Auto-translated] "Count"
    count: "Contar",
    // [Auto-translated] "Min"
    min: "Min",
    // [Auto-translated] "Max"
    max: "Máximo",
    // [Auto-translated] "Avg"
    avg: "Avg",
    searchMode: {
      // [Auto-translated] "Contains"
      contains: "Contiene",
      // [Auto-translated] "Starts with"
      startsWith: "Comienza con"
    },
    backgroundImageFit: {
      // [Auto-translated] "Auto"
      auto: "Automàtic",
      // [Auto-translated] "Cover"
      cover: "Cubrir",
      // [Auto-translated] "Contain"
      contain: "Contener",
      // [Auto-translated] "Stretch"
      fill: "Elasticidad",
      // [Auto-translated] "Tile"
      tile: "Teja"
    },
    backgroundImageAttachment: {
      // [Auto-translated] "Fixed"
      fixed: "Fijo",
      // [Auto-translated] "Scroll"
      scroll: "Pergamino"
    },
    headerView: {
      // [Auto-translated] "Basic"
      basic: "Básico",
      // [Auto-translated] "Advanced"
      advanced: "Avanzado"
    },
    inheritWidthFrom: {
      // [Auto-translated] "Same as survey"
      survey: "Igual que la enquesta",
      // [Auto-translated] "Same as container"
      container: "Igual que el contenedor"
    },
    backgroundColorSwitch: {
      // [Auto-translated] "None"
      none: "Ninguno",
      // [Auto-translated] "Accent color"
      accentColor: "Color de acento",
      // [Auto-translated] "Custom"
      custom: "Costumbre"
    },
    colorPalette: {
      // [Auto-translated] "Light"
      light: "Luz",
      // [Auto-translated] "Dark"
      dark: "Oscuro"
    },
    isPanelless: {
      // [Auto-translated] "Default"
      "false": "Per defecte",
      // [Auto-translated] "Without Panels"
      "true": "Sin panells"
    },
    progressBarInheritWidthFrom: {
      // [Auto-translated] "Same as survey"
      survey: "Igual que la enquesta",
      // [Auto-translated] "Same as container"
      container: "Igual que el contenedor"
    },
    toolbarVisibility: {
      // [Auto-translated] "Always"
      always: "Sempre",
      // [Auto-translated] "When the editor has focus"
      onFocus: "Quan l'editor té focus",
      // [Auto-translated] "When text is selected"
      onTextSelection: "Quan es selecciona el text",
      // [Auto-translated] "Never (keyboard shortcuts only)"
      never: "Mai (només dreceres de teclat)"
    },
    showKeyboardHints: {
      // [Auto-translated] "Inherit"
      auto: "Heretar",
      // [Auto-translated] "Hide"
      "false": "Amaga't",
      // [Auto-translated] "Show"
      "true": "Espectacle"
    }
  },
  // Regions of the "Regional Formats" category. Unlike survey languages, a region can be
  regionLocales: {
    // [Auto-translated] "Arabic"
    ar: "Àrab",
    // [Auto-translated] "Bulgarian"
    bg: "Búlgar",
    // [Auto-translated] "Catalan"
    ca: "Català",
    // [Auto-translated] "Czech"
    cs: "Txec",
    // [Auto-translated] "Welsh"
    cy: "Gal·lès",
    // [Auto-translated] "Danish"
    da: "Danès",
    // [Auto-translated] "German"
    de: "Alemany",
    // [Auto-translated] "Greek"
    el: "Grec",
    // [Auto-translated] "English"
    en: "Anglès",
    // [Auto-translated] "English (Australia)"
    "en-AU": "Anglès (Austràlia)",
    // [Auto-translated] "English (Canada)"
    "en-CA": "Anglès (Canadà)",
    // [Auto-translated] "English (United Kingdom)"
    "en-GB": "Anglès (Regne Unit)",
    // [Auto-translated] "English (Ireland)"
    "en-IE": "Anglès (Irlanda)",
    // [Auto-translated] "English (India)"
    "en-IN": "Anglès (Índia)",
    // [Auto-translated] "English (New Zealand)"
    "en-NZ": "Anglès (Nova Zelanda)",
    // [Auto-translated] "English (South Africa)"
    "en-ZA": "Anglès (Sud-àfrica)",
    // [Auto-translated] "Spanish"
    es: "Espanyol",
    // [Auto-translated] "Estonian"
    et: "Estonià",
    // [Auto-translated] "Basque"
    eu: "Basc",
    // [Auto-translated] "Persian"
    fa: "Persa",
    // [Auto-translated] "Finnish"
    fi: "Finès",
    // [Auto-translated] "Filipino"
    fil: "Filipí",
    // [Auto-translated] "French"
    fr: "Francès",
    // [Auto-translated] "French (Canada)"
    "fr-CA": "Francès (Canadà)",
    // [Auto-translated] "French (Switzerland)"
    "fr-CH": "Francès (Suïssa)",
    // [Auto-translated] "Hebrew"
    he: "Hebreu",
    // [Auto-translated] "Hindi"
    hi: "Hindi",
    // [Auto-translated] "Croatian"
    hr: "Croat",
    // [Auto-translated] "Haitian Creole"
    ht: "Crioll d'Haití",
    // [Auto-translated] "Hungarian"
    hu: "Hongarès",
    // [Auto-translated] "Indonesian"
    id: "Indonèsi",
    // [Auto-translated] "Icelandic"
    is: "Islandès",
    // [Auto-translated] "Italian"
    it: "Italià",
    // [Auto-translated] "Japanese"
    ja: "Japonès",
    // [Auto-translated] "Georgian"
    ka: "Georgà",
    // [Auto-translated] "Kazakh"
    kk: "Kazakh",
    // [Auto-translated] "Korean"
    ko: "Coreà",
    // [Auto-translated] "Lithuanian"
    lt: "Lituà",
    // [Auto-translated] "Latvian"
    lv: "Letó",
    // [Auto-translated] "Macedonian"
    mk: "Macedoni",
    // [Auto-translated] "Burmese"
    mm: "Birmans",
    // [Auto-translated] "Malay"
    ms: "Malai",
    // [Auto-translated] "Dutch"
    nl: "Neerlandès",
    // [Auto-translated] "Dutch (Belgium)"
    "nl-BE": "Neerlandès (Bèlgica)",
    // [Auto-translated] "Norwegian"
    no: "Noruega",
    // [Auto-translated] "Polish"
    pl: "Polonès",
    // [Auto-translated] "Portuguese"
    pt: "Portuguès",
    // [Auto-translated] "Portuguese (Brazil)"
    "pt-BR": "Portuguès (Brasil)",
    // [Auto-translated] "Romanian"
    ro: "Romanès",
    // [Auto-translated] "Russian"
    ru: "Rus",
    // [Auto-translated] "Slovak"
    sk: "Eslovac",
    // [Auto-translated] "Slovenian"
    sl: "Eslovè",
    // [Auto-translated] "Serbian"
    sr: "Serbi",
    // [Auto-translated] "Swedish"
    sv: "Suec",
    // [Auto-translated] "Swahili"
    sw: "Suahili",
    // [Auto-translated] "Telugu"
    tel: "Telugu",
    // [Auto-translated] "Tajik"
    tg: "Tadjik",
    // [Auto-translated] "Thai"
    th: "Tailandès",
    // [Auto-translated] "Turkish"
    tr: "Turc",
    // [Auto-translated] "Ukrainian"
    uk: "Ucraïnès",
    // [Auto-translated] "Urdu"
    ur: "Urdú",
    // [Auto-translated] "Vietnamese"
    vi: "Vietnamita",
    // [Auto-translated] "Chinese"
    zh: "Xinès",
    // [Auto-translated] "Chinese (Simplified)"
    "zh-CN": "Xinès (Simplificat)",
    // [Auto-translated] "Chinese (Traditional)"
    "zh-TW": "Xinès (Tradicional)"
  },
  // Operators
  op: {
    // "Empty"
    empty: "esta vacio",
    // "Not empty"
    notempty: "no está vacío",
    // "Equals"
    equal: "es igual a",
    // "Does not equal"
    notequal: "no es igual a",
    // "Contains"
    contains: "contiene",
    // "Does not contain"
    notcontains: "no contiene",
    // "Any of"
    anyof: "cualquiera de",
    // [Auto-translated] "None of"
    noneof: "Ninguna de ellas",
    // "All of"
    allof: "todo",
    // "Greater than"
    greater: "mayor que",
    // "Less than"
    less: "menos",
    // "Greater than or equal to"
    greaterorequal: "Mayor o igual",
    // "Less than or equal to"
    lessorequal: "Menos o iguales",
    // [Auto-translated] "and"
    and: "y",
    // [Auto-translated] "or"
    or: "o"
  },
  // Preview (Survey)
  ts: {
    // "Select the page to test it"
    selectPage: "Seleccione la pàgina para probarlo:",
    // "Show invisible elements"
    showInvisibleElements: "Mostrar elementos invisibles",
    // "Hide invisible elements"
    hideInvisibleElements: "Ocultar elementos invisibles",
    // [Auto-translated] "Previous"
    prevPage: "Anterior",
    // [Auto-translated] "Next"
    nextPage: "Próximo"
  },
  validators: {
    // "Answer count"
    answercountvalidator: "Cantidad de respuestas",
    // [Auto-translated] "Email"
    emailvalidator: "Correu electrònic",
    // "Expression"
    expressionvalidator: "expressió",
    // "Number"
    numericvalidator: "numérica",
    // "Regex"
    regexvalidator: "regex",
    // "Text"
    textvalidator: "text"
  },
  triggers: {
    // "Complete survey"
    completetrigger: "enquesta completa",
    // "Set answer"
    setvaluetrigger: "valor ajustado",
    // "Copy answer"
    copyvaluetrigger: "Valor de copia",
    // "Skip to question"
    skiptrigger: "Saltar a la pregunta",
    // "Run expression"
    runexpressiontrigger: "expressió de ejecución",
    // "change visibility (deprecated)"
    visibletrigger: "Cambiar visibilidad"
  },
  peplaceholder: {
    regionalformat: {
      // [Auto-translated] "Same as survey language"
      locale: "El mateix que el llenguatge de l'enquesta"
    },
    patternmask: {
      // "Ex.: +1(999)-999-99-99"
      pattern: "Ej.: +1(999)-999-99-99"
    },
    datetimemask: {
      // [Auto-translated] "Ex.: mm/dd/yyyy HH:MM:ss"
      pattern: "Ej.: mm/dd/aaaa HH:MM:ss"
    },
    panelbase: {
      // [Auto-translated] "Ex.: 200px"
      questionTitleWidth: "Ej.: 200px"
    },
    panellayoutcolumn: {
      // "Ex.: 30%"
      effectiveWidth: "Ej.: 30%",
      // "Ex.: 200px"
      questionTitleWidth: "Ej.: 200px"
    }
  },
  pehelp: {
    panel: {
      // "A panel ID that is not visible to respondents."
      name: "Un ID de panell que no es visible para los encuestados.",
      // [Auto-translated] "Type a panel subtitle."
      description: "Escriu un subtítol de vinyeta.",
      // "Use the magic wand icon to set a conditional rule that determines panell visibility."
      visibleIf: "Utilice el icono de la varita mágica para establecer una regla condicional que determine la visibilidad del panell.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the panel."
      enableIf: "Utilitza la icona de la vareta màgica per establir una regla condicional que desactiva el mode de només lectura del panell.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "Utilice el icono de la varita mágica para establecer una regla condicional que impida el envío de enquestes a menos que al menos una pregunta anidada tenga una respuesta.",
      // [Auto-translated] "Applies to all questions within this panel. When set to \"Hidden\", it also hides question descriptions. If you want to override this setting, define title alignment rules for individual questions. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default). "
      questionTitleLocation: "S'aplica a totes les preguntes dins d'aquest panell. Quan està configurat a \"Ocult\", també amaga les descripcions de les preguntes. Si vols anul·lar aquesta configuració, defineix regles d'alineació de títols per a preguntes individuals. L'opció \"Heretar\" aplica la configuració a nivell de pàgina (si està configurada) o a nivell d'enquesta (\"Top\" per defecte). ",
      // [Auto-translated] "Sets consistent width for question titles when they are aligned to the left of their question boxes. Accepts CSS values (px, %, in, pt, etc.)."
      questionTitleWidth: "Establece un ancho coherente para los títols de las preguntas cuando están alineados a la izquierda de sus cuadros de preguntes. Acepta valors CSS (px, %, in, pt, etc.).",
      // "Sets the location of an error message in relation to all questions within the panell. The \"Heredar\" option applies the page-level (if set) or survey-level setting."
      questionErrorLocation: "Establece la ubicación de un mensaje de error en relación con todas las preguntes del panell. La opción \"Heredar\" aplica la configuració a nivel de pàgina (si se establece) o a nivel de enquesta.",
      // [Auto-translated] "Keeps the original order of questions or randomizes them. The \"Inherit\" option applies the page-level (if set) or survey-level setting."
      questionOrder: "Manté l'ordre original de les preguntes o les randomitza. L'opció \"Heretar\" aplica la configuració a nivell de pàgina (si està establerta) o a nivell d'enquesta.",
      // "Repositions the panell to the end of a selected page."
      page: "Cambia la posición del panell al final de una pàgina seleccionada.",
      // [Auto-translated] "Adds space or margin between the panel content and the left border of the panel box."
      innerIndent: "Afegeix espai o marge entre el contingut del panell i la vora esquerra de la caixa del panell.",
      // "Unselect to display the panel in one line with the previous question or panel. The setting doesn't apply if the panell is the first element in your form."
      startWithNewLine: "Anule la selección para mostrar el panel en una línea con la pregunta o el panel anterior. La configuració no se aplica si el panell es el primer elemento del formulario.",
      // "Choose from: \"Expanded\" - the panell is displayed in full and can be collapsed; \"Collapsed\" - the panell displays only the title and description and can be expanded; \"Locked\" - the panell is displayed in full and cannot be collapsed."
      state: "Elija entre: \"Expandido\": el panell se muestra en su totalidad y se puede contraer; \"Contraído\": el panell muestra solo el títol y la descripció y se puede expandir; \"Bloqueado\": el panell se muestra en su totalidad y no se puede contraer.",
      // [Auto-translated] "Sets the width of the panel in proportion to other survey elements in the same line. Accepts CSS values (px, %, in, pt, etc.)."
      width: "Estableix l'amplada del panell en proporció a altres elements de l'enquesta en la mateixa línia. Accepta valors CSS (px, %, in, pt, etc.).",
      // [Auto-translated] "Assigns numbers to questions nested within this panel."
      showQuestionNumbers: "Assigna números a preguntes entrades dins d'aquest panell.",
      // [Auto-translated] "Specifies how many columns this panel spans within the grid layout."
      effectiveColSpan: "Especifica quantes columnes abasta aquest panell dins la disposició de la quadrícula.",
      // [Auto-translated] "This table lets you configure each grid column within the panel. It automatically sets the width percentage for each column based on the maximum number of elements in a row. To customize the grid layout, manually adjust these values and define the title width for all questions in each column."
      gridLayoutColumns: "Aquesta taula et permet configurar cada columna de la graella dins del panell. Estableix automàticament el percentatge d'amplada per a cada columna basant-se en el nombre màxim d'elements en una fila. Per personalitzar la disposició de la graella, ajusta manualment aquests valors i defineix l'amplada del títol per a totes les preguntes de cada columna.",
      // [Auto-translated] "Specifies how questions inside this panel appear when they are read-only. \"Read-Only\" displays the questions with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the parent panel, page, or survey (\"Read-Only\" by default)."
      readOnlyMode: "Especifica com apareixen les preguntes dins d'aquest panell quan són de només lectura. \"Només lectura\" mostra les preguntes amb els seus controls d'entrada habituals, però desactivat per a l'edició. \"Veure\" mostra les respostes com a text o altres elements no interactius. \"Heretar\" utilitza el mode establert per al panell pare, la pàgina o l'enquesta (\"Només lectura\" per defecte)."
    },
    paneldynamic: {
      // "A panell ID that is not visible to respondents."
      name: "Un ID de panell que no es visible para los encuestados.",
      // "Type a panell subtitle."
      description: "Escriba un subtítulo de panell.",
      // "Use the magic wand icon to set a conditional rule that determines panell visibility."
      visibleIf: "Utilice el icono de la varita mágica para establecer una regla condicional que determine la visibilidad del panell.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the panel."
      enableIf: "Utilitza la icona de la vareta màgica per establir una regla condicional que desactiva el mode de només lectura del panell.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "Utilice el icono de la varita mágica para establecer una regla condicional que impida el envío de enquestes a menos que al menos una pregunta anidada tenga una respuesta.",
      // "Applies to all questions within this dynamic panell. If you want to override this setting, define title alignment rules for individual questions. The \"Heredar\" option applies the page-level (if set) or survey-level setting (\"Top\" by default)."
      templateQuestionTitleLocation: "Se aplica a todas las preguntas de este panell. Si desea anular esta configuració, defina regles de alineación de títols para preguntes individuales. La opción \"Heredar\" aplica la configuració a nivel de pàgina (si está establecida) o a nivel de enquesta (\"Superior\" de forma per defecte).",
      // "Sets consistent width for question titles when they are aligned to the left of their question boxes. Accepts CSS values (px, %, in, pt, etc.)."
      templateQuestionTitleWidth: "Establece un ancho coherente para los títols de las preguntes cuando están alineados a la izquierda de sus cuadros de pregunta. Acepta valors CSS (px, %, in, pt, etc.).",
      // "Sets the location of an error message in relation to a question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box. The \"Heredar\" option applies the page-level (if set) or survey-level setting (\"Top\" by default)."
      templateErrorLocation: "Establece la ubicación de un mensaje de error en relación con una pregunta con entrada no válida. Elija entre: \"Arriba\": se coloca un text de error en la parte superior del cuadro de pregunta; \"Abajo\": se coloca un text de error en la parte inferior del cuadro de pregunta. La opción \"Heredar\" aplica la configuració a nivel de pàgina (si está establecida) o a nivel de enquesta (\"Superior\" de forma per defecte).",
      // "Sets the location of an error message in relation to all questions within the panell. The \"Heredar\" option applies the page-level (if set) or survey-level setting."
      errorLocation: "Establece la ubicación de un mensaje de error en relación con todas las preguntes del panell. La opción \"Heredar\" aplica la configuració a nivel de pàgina (si se establece) o a nivel de enquesta.",
      // "Repositions the panell to the end of a selected page."
      page: "Cambia la posición del panell al final de una pàgina seleccionada.",
      // [Auto-translated] "Adds space or margin between the panel content and the left border of the panel box."
      indent: "Afegeix espai o marge entre el contingut del panell i la vora esquerra de la caixa del panell.",
      // "Unselect to display the panel in one line with the previous question or panel. The setting doesn't apply if the panell is the first element in your form."
      startWithNewLine: "Anule la selección para mostrar el panel en una línea con la pregunta o el panel anterior. La configuració no se aplica si el panell es el primer elemento del formulario.",
      // "Choose from: \"Expanded\" - the panell is displayed in full and can be collapsed; \"Collapsed\" - the panell displays only the title and description and can be expanded; \"Locked\" - the panell is displayed in full and cannot be collapsed."
      state: "Elija entre: \"Expandido\": el panell se muestra en su totalidad y se puede contraer; \"Contraído\": el panell muestra solo el títol y la descripció y se puede expandir; \"Bloqueado\": el panell se muestra en su totalidad y no se puede contraer.",
      // "Sets the width of the panell in proportion to other survey elements in the same line. Accepts CSS values (px, %, in, pt, etc.)."
      width: "Define la anchura del panell en proporción a otros elementos topográficos de la misma línea. Acepta valors CSS (px, %, in, pt, etc.).",
      // "Type in a template for entry titles. Use {panelIndex} for the entry's general position and {visiblePanelIndex} for its order among visible entries. Insert these placeholders into the pattern to add automatic numbering."
      templateTitle: "Escriba una plantilla para los títols de los paneles dinámicos. Utilice {panelIndex} para la posición general del panell y {visiblePanelIndex} para su orden entre los panells visibles. Inserte estos marcadores de posición en el patrón para agregar numeración automàtica.",
      // [Auto-translated] "A fallback text for entry titles that applies when the entry title pattern doesn't produce a meaningful value. Use {panelIndex} for the entry's general position and {visiblePanelIndex} for its order among visible entries."
      templateTitlePlaceholder: "Un text de reserva per als títols d'entrada que s'aplica quan el patró de títol d'entrada no produeix un valor significatiu. Utilitzeu {panelIndex} per a la posició general de l'entrada i {visiblePanelIndex} per a l'ordre entre les entrades visibles.",
      // "Type in a template for tab titles. Use {panelIndex} for an entry's general position and {visiblePanelIndex} for its order among visible entries. Insert these placeholders into the pattern to add automatic numbering."
      templateTabTitle: "Escriba una plantilla para los títols de las pestañas. Utilice {panelIndex} para la posición general de un panell y {visiblePanelIndex} para su orden entre los panells visibles. Inserte estos marcadores de posición en el patrón para agregar numeración automàtica.",
      // "A fallback text for tab titles that applies when the tab title pattern doesn't produce a meaningful value."
      tabTitlePlaceholder: "Text de reserva para los títols de tabulación que se aplica cuando el patrón de títol de tabulación no genera un valor significativo.",
      // "This setting allows you to control the visibility of individual entries within the dynamic panel. Use the `{panell}` placeholder to reference the current entry in your expression."
      templateVisibleIf: "Esta configuració le permite controlar la visibilidad de panells individuales dentro del panel dinámico. Utilice el marcador de posición '{panel}' para hacer referencia al panell actual en la expressió.",
      // "This setting is automatically inherited by all questions within this dynamic panell. If you want to override this setting, define title alignment rules for individual questions. The \"Heredar\" option applies the page-level (if set) or survey-level setting (\"Top\" by default)."
      titleLocation: "Esta configuración es heretada automáticamente por todas las preguntas dentro de este panell. Si desea anular esta configuració, defina regles de alineación de títols para preguntes individuales. La opción \"Heredar\" aplica la configuració a nivel de pàgina (si está establecida) o a nivel de enquesta (\"Superior\" de forma per defecte).",
      // "The \"Heredar\" option applies the page-level (if set) or survey-level setting (\"Under the panell title\" by default)."
      descriptionLocation: "La opción \"Heredar\" aplica la configuració a nivel de pàgina (si está establecida) o a nivel de enquesta (\"Debajo del títol del panell\" de forma per defecte).",
      // "Defines the position of a newly added entry. By default, new entries are added to the end. Select \"Next\" to insert a new entry after the current one."
      newPanelPosition: "Define la posición de un panell recién añadido. De forma per defecte, los nous panells se agregan al final. Seleccione \"Següent\" para insertar un nou panell después del actual.",
      // [Auto-translated] "Duplicates answers from the last entry and assigns them to the next added entry."
      copyDefaultValueFromLastEntry: "Duplica las respuestas de la última entrada y las asigna a la següent entrada agregada.",
      // "Reference a question name to require a user to provide a unique response for this question in each entry."
      keyName: "Haga referencia a un nom de pregunta para requerir que un usuario proporcione una respuesta única para esta pregunta en cada panell.",
      // [Auto-translated] "Triggers a confirmation prompt before removing an entry."
      confirmDelete: "Activa un mensaje de confirmación antes de eliminar una entrada.",
      // [Auto-translated] "Specify an expression that calculates the number of entries. This expression overrides the \"Initial number of entries\" setting and is reevaluated whenever the values it references change. The result is limited by the \"Minimum number of entries\" and \"Maximum number of entries\" settings. While this expression is set, respondents cannot add or remove entries manually."
      panelCountExpression: "Especifica una expressió que calculi el nombre d'entrades. Aquesta expressió sobreescriu l'opció \"Nombre inicial d'entrades\" i es reavalua sempre que canviïn els valors que referencia. El resultat està limitat per les configuracions \"Nombre mínim d'entrades\" i \"Nombre màxim d'entrades\". Mentre aquesta expressió està establerta, els participants no poden afegir o eliminar entrades manualment.",
      // [Auto-translated] "Specifies the number of entries displayed on each page of the panel. `0` disables pagination and displays all entries."
      pageSize: "Especifica el nombre d'entrades mostrades a cada pàgina del panell. El '0' desactiva la paginació i mostra totes les entrades.",
      // [Auto-translated] "Allows respondents to sort entries using the sort bar."
      allowSort: "Permet als participants ordenar les entrades utilitzant la barra d'ordenació.",
      // [Auto-translated] "Defines the initial entry order. Respondents can change it if sorting is allowed. When sorting by multiple questions, each question sorts entries within the order established by the preceding question. Drag questions to change their priority."
      sortCriteria: "Defineix l'ordre d'entrada inicial. Els enquestats poden canviar-lo si es permet ordenar. Quan ordenes per múltiples preguntes, cada pregunta ordena les entrades dins de l'ordre establert per la pregunta anterior. Arrossega les preguntes per canviar-ne la prioritat.",
      // [Auto-translated] "Assigns numbers to questions nested within the dynamic panel."
      showQuestionNumbers: "Assigna números a les preguntes anidades dins del panell dinàmic."
    },
    matrixdynamic: {
      // [Auto-translated] "Allows respondents to sort rows by clicking column headers or using the sort bar."
      allowSort: "Permet als enquestats ordenar files fent clic a les capçaleres de columnes o utilitzant la barra d'ordenació.",
      // [Auto-translated] "Defines the initial row order. Respondents can change it if sorting is allowed. When sorting by multiple columns, each column sorts rows within the order established by the preceding column. Drag columns to change their priority."
      sortCriteria: "Defineix l'ordre inicial de les files. Els enquestats poden canviar-lo si es permet ordenar. Quan ordenes per múltiples columnes, cada columna ordena les files dins de l'ordre establert per la columna anterior. Arrossega les columnes per canviar la seva prioritat.",
      // [Auto-translated] "\"Auto\" displays the sort bar only when the matrix has no sortable column headers: the headers are hidden, the matrix uses the mobile layout, or rows are transposed to columns. \"Always\" displays the sort bar even when sortable column headers are visible."
      showSortBar: "\"Auto\" mostra la barra d'ordenació només quan la matriu no té capçaleres de columna ordenables: les capçaleres estan ocultes, la matriu utilitza la disposició mòbil, o les files es transposen a columnes. \"Sempre\" mostra la barra d'ordenació fins i tot quan hi ha capçaleres de columna ordenables visibles.",
      // [Auto-translated] "Specify an expression that calculates the number of rows. This expression overrides the \"Initial number of rows\" setting and is reevaluated whenever the values it references change. The result is limited by the \"Minimum number of rows\" and \"Maximum number of rows\" settings. While this expression is set, respondents cannot add or remove rows manually."
      rowCountExpression: "Especifica una expressió que calculi el nombre de files. Aquesta expressió sobreescriu l'opció \"Nombre inicial de files\" i es reavalua sempre que canviïn els valors que referencia. El resultat està limitat per les configuracions \"Nombre mínim de files\" i \"Nombre màxim de files\". Mentre aquesta expressió està establerta, els enquestats no poden afegir ni eliminar files manualment.",
      // [Auto-translated] "Triggers a confirmation prompt before removing a row."
      confirmDelete: "Desencadena un mensaje de confirmación antes de quitar una fila.",
      // [Auto-translated] "Automatically expands the detail section when a new row is added to the matrix."
      detailPanelShowOnAdding: "Expande automáticamente la sección de detalles cuando se agrega una nova fila a la matriz."
    },
    // [Auto-translated] "Specifies the number of rows displayed on each page of the matrix. `0` disables pagination and displays all rows."
    pageSize: "Especifica el nombre de files que es mostren a cada pàgina de la matriu. '0' desactiva la paginació i mostra totes les files.",
    // [Auto-translated] "Specifies how many fields a respondent can sort by at once."
    maxSortLevel: "Especifica quants camps pot ordenar un respondent alhora.",
    // "Duplicates answers from the last row and assigns them to the next added dynamic row."
    copyDefaultValueFromLastEntry: "Duplica las respuestas de la última fila y las asigna a la següent fila dinámica agregada.",
    // [Auto-translated] "This setting allows you to assign a default answer value based on an expression. The expression can include basic calculations - `{q1_id} + {q2_id}`, Boolean expressions, such as `{age} > 60`, and functions: `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc. The value determined by this expression serves as the initial default value that can be overridden by a respondent's manual input."
    defaultValueExpression: "Esta configuració le permite asignar un valor de respuesta predeterminado basado en una expresión. La expresión puede incluir cálculos básicos: '{q1_id} + {q2_id}', expressions booleanas, como '{edad} > 60', y funciones: 'iif()', 'today()', 'age()', 'min()', 'max()', 'avg()', etc. El valor determinado por esta expressió sirve como el valor per defecte inicial que puede ser anulado por la entrada manual de un encuestado.",
    // "Use the magic wand icon to set a conditional rule that determines when a respondent's input is reset to the value based on the \"Default value expression\" or \"Set value expression\" or to the \"Default answer\" value (if either is set)."
    resetValueIf: "Usa el ícono de la varita mágica para establecer una regla condicional que determine cuándo la entrada de un encuestado se restablece al valor basado en la \"Expressió de valor per defecte\" o \"Expressió de valor establecido\" o al valor de \"Respuesta per defecte\" (si cualquiera de los dos está establecido).",
    // "Use the magic wand icon to set a conditional rule that determines when to run the \"Set value expression\" and dynamically assign the resulting value as a response."
    setValueIf: "Utilice el icono de la varita mágica para establecer una regla condicional que determine cuándo ejecutar la \"Expressió de valor establecido\" y asigne dinámicamente el valor resultante como respuesta.",
    // "Specify an expression that defines the value to be set when the conditions in the \"Set value if\" rule are met. The expression can include basic calculations - `{q1_id} + {q2_id}`, Boolean expressions, such as `{age} > 60`, and functions: `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc. The value determined by this expression can be overridden by a respondent's manual input."
    setValueExpression: "Especifique una expressió que defina el valor que se establecerá cuando se cumplan las condicions de la regla \"Establecer valor si\". La expresión puede incluir cálculos básicos: '{q1_id} + {q2_id}', expressions booleanas, como '{edad} > 60', y funciones: 'iif()', 'today()', 'age()', 'min()', 'max()', 'avg()', etc. El valor determinado por esta expressió puede ser anulado por la entrada manual de un encuestado.",
    // "Survey Creator allows you to manually adjust the inline widths of form elements to control the layout. If this doesn't produce the desired outcome, you can enable the grid layout, which structures form elements using a column-based system. To configure layout columns, select a page or panell and use the \"Question Settings\" → \"Grid columns\" table. To adjust how many columns a question spans, select it and set the desired value in the \"Layout\" → \"Column span\" field."
    gridLayoutEnabled: "Survey Creator le permite ajustar manualmente los anchos en línea de los elementos del formulario para controlar el diseño. Si esto no produce el resultado deseado, puede habilitar el diseño de cuadrícula, que estructura elementos mediante un sistema basado en columnas. Para configurar las columnes de diseño, seleccione una pàgina o un panell y utilice la tabla \"Configuració de preguntes\" → \"Columnas de cuadrícula\". Para ajustar el número de columnes que abarca una pregunta, selecciónela y establezca el valor deseado en el campo \"Diseño\" → \"Intervalo de columnes\".",
    question: {
      // "A question ID that is not visible to respondents."
      name: "Un identificador de pregunta que no es visible para los encuestados.",
      // "Type a question subtitle."
      description: "Escribe un subtítulo para la pregunta.",
      // "Use the magic wand icon to set a conditional rule that determines question visibility."
      visibleIf: "Utilice el icono de la varita mágica para establecer una regla condicional que determine la visibilidad de la pregunta.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the question."
      enableIf: "Utilice el icono de la varita mágica para establecer una regla condicional que deshabilite el modo de solo lectura para la pregunta.",
      // "Use the magic wand icon to set a conditional rule that prevents survey advancing or submission unless the question received an answer."
      requiredIf: "Utilice el icono de la varita mágica para establecer una regla condicional que impida que la enquesta avance o se envíe a menos que la pregunta reciba una respuesta.",
      // [Auto-translated] "Unselect to display the question in one line with the previous question or panel. The setting doesn't apply if the question is the first element in your form."
      startWithNewLine: "Desselecciona per mostrar la pregunta en una línia amb la pregunta o el panell anterior. L'opció no s'aplica si la pregunta és el primer element de la teva forma.",
      // "Repositions the question to the end of a selected page."
      page: "Cambia la posición de la pregunta al final de una pàgina seleccionada.",
      // "Choose from: \"Expanded\" - the question box is displayed in full and can be collapsed; \"Collapsed\" - the question box displays only the title and description and can be expanded; \"Locked\" - the question box is displayed in full and cannot be collapsed."
      state: "Elija entre: \"Expandido\": el cuadro de pregunta se muestra en su totalidad y se puede contraer; \"Contraído\": el cuadro de pregunta muestra solo el títol y la descripció y se puede expandir; \"Bloqueado\": el cuadro de pregunta se muestra en su totalidad y no se puede contraer.",
      // "Overrides title alignment rules defined on a panell, page, or survey level. When set to \"Hidden\", it also hides question descriptions. The \"Heredar\" option applies any higher-level settings (if set) or survey-level setting (\"Top\" by default)."
      titleLocation: "Anula las regles de alineación de títols definidas en un panell, pàgina o enquesta. La opción \"Heredar\" aplica cualquier configuración de nivel superior (si está establecida) o configuració de nivel de enquesta (\"Superior\" de forma per defecte).",
      // "The \"Heredar\" option applies the survey-level setting (\"Under the question title\" by default)."
      descriptionLocation: "La opción \"Heredar\" aplica la configuració a nivel de enquesta (\"Bajo el títol de la pregunta\" de forma per defecte).",
      // "Sets the location of an error message in relation to the question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box. The \"Heredar\" option applies the survey-level setting (\"Top\" by default)."
      errorLocation: "Establece la ubicación de un mensaje de error en relación con la pregunta con entrada no válida. Elija entre: \"Arriba\": se coloca un text de error en la parte superior del cuadro de pregunta; \"Abajo\": se coloca un text de error en la parte inferior del cuadro de pregunta. La opción \"Heredar\" aplica la configuració a nivel de enquesta (\"Superior\" de forma per defecte).",
      // "Adds space or margin between the question content and the left border of the question box."
      indent: "Agrega espacio o margen entre el contenido de la pregunta y el borde izquierdo del cuadro de pregunta.",
      // "Sets the width of the question in proportion to other survey elements in the same line. Accepts CSS values (px, %, in, pt, etc.)."
      width: "Establece el ancho de la pregunta en proporción a otros elementos de la enquesta en la misma línea. Acepta valors CSS (px, %, in, pt, etc.).",
      // "Choose from: \"On lost focus\" - the value is updated when the input field loses focus; \"While typing\" - the value is updated in real-time, as users are typing. The \"Heredar\" option applies the survey-level setting (\"On lost focus\" by default)."
      textUpdateMode: "Elija entre: \"Al perder el foco\": el valor se actualiza cuando el campo de entrada pierde el foco; \"Mientras escribes\": el valor se actualiza en tiempo real, a medida que los usuarios escriben. La opción \"Heredar\" aplica la configuració a nivel de enquesta (\"Al perder el foco\" de forma per defecte).",
      // [Auto-translated] "You can use any web service as a data source for multiple-choice questions. To populate choice values, enter the URL of the service providing the data."
      url: "Puede utilizar cualquier servicio web como fuente de datos para preguntes de opción múltiple. Para rellenar los valors de opción, introduzca la dirección URL del servicio que proporciona los datos.",
      // [Auto-translated] "A comparison operation used to filter the drop-down list."
      searchMode: "Operación de comparación que se utiliza para filtrar la lista desplegable.",
      // [Auto-translated] "Long texts in choice options will automatically generate line breaks to fit within the drop-down menu. Unselect if you want the texts to clip."
      textWrapEnabled: "Los textos largos en las opcions de elección generarán automáticamente saltos de línea para que se ajusten al menú desplegable. Anule la selección si desea que los textos se recorten.",
      // [Auto-translated] "Specifies how many columns this question spans within the grid layout."
      effectiveColSpan: "Especifica el número de columnes que abarca esta pregunta dentro del diseño de cuadrícula.",
      // [Auto-translated] "Specifies how the question appears when it is read-only. \"Read-Only\" displays the question with its usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the parent panel, page, or survey (\"Read-Only\" by default)."
      readOnlyMode: "Especifica com apareix la pregunta quan és només lectura. \"Només lectura\" mostra la pregunta amb els seus controls d'entrada habituals, però desactivats per editar. \"Veure\" mostra les respostes com a text o altres elements no interactius. \"Heretar\" utilitza el mode establert per al panell pare, pàgina o enquesta (\"Només lectura\" per defecte).",
      // [Auto-translated] "Displays hints for available keyboard actions below this question. The \"Inherit\" option applies the survey-level setting."
      showKeyboardHints: "Mostra pistes per a accions disponibles del teclat sota aquesta pregunta. L'opció \"Heretar\" aplica la configuració a nivell d'enquesta."
    },
    surveyvalidator: {
      // "Use the magic wand icon to define when the question's value is considered valid."
      expression: "Utilice el icono de la varita mágica para definir cuándo se considera válido el valor de la pregunta.",
      // [Auto-translated] "Errors block progress until resolved. Warnings highlight issues but allow to continue. Informational notes offer additional context or neutral guidance. When using warnings or informational notes, we recommend enabling immediate validation: \"Survey\" → \"Validation\" → \"Run validation\" → \"After an answer has changed\"."
      notificationType: "Los errors bloquean el progreso hasta que se resuelven. Las advertencias resaltan los problemas, pero permiten continuar. Las notas informativas ofrecen contexto adicional u orientación neutral. Cuando utilice advertencias o notas informativas, se recomienda habilitar la validació inmediata: \"Enquesta\" → \"Validació\" → \"Ejecutar validació\" → \"Después de que haya cambiado una respuesta\"."
    },
    signaturepad: {
      // "Sets the width of the displayed signature area and the resulting image."
      signatureWidth: "Define la anchura del área de firma mostrada y de la imatge resultante.",
      // "Sets the height of the displayed signature area and the resulting image."
      signatureHeight: "Define la altura del área de firma mostrada y de la imatge resultante.",
      // "Select if you want the signature area to fill all available space within the question box while maintaining the default 3:2 aspect ratio. When custom width and height values are set, the setting will keep the aspect ratio of these dimensions."
      signatureAutoScaleEnabled: "Seleccione esta opción si desea que el área de firma ocupe todo el espacio disponible dentro del cuadro de pregunta manteniendo la relación de aspecto per defecte de 3:2. Cuando se establecen valors de anchura y altura personalitzats, la configuració mantendrá la relación de aspecto de estas dimensiones."
    },
    file: {
      // "Specifies the display height of uploaded images in the preview and the actual height of images taken with the camera. In single file upload mode, the display height is limited by the preview area; in multiple file upload mode, it is limited by the thumbnail area."
      imageHeight: "Especifica la altura de visualización de las imágenes cargadas en la vista previa y la altura real de las imatges tomadas con la cámara. En el modo de carga de un solo fitxer, la altura de la pantalla está limitada por el área de vista prèvia; En el modo de carga de fitxers múltiples, está limitado por el área de miniaturas.",
      // "Specifies the display width of uploaded images in the preview and the actual width of images taken with the camera. In single file upload mode, the display width is limited by the preview area; in multiple file upload mode, it is limited by the thumbnail area."
      imageWidth: "Especifica la anchura de visualización de las imágenes cargadas en la vista previa y la anchura real de las imatges tomadas con la cámara. En el modo de carga de un solo fitxer, el ancho de la pantalla está limitado por el área de vista prèvia; En el modo de carga de fitxers múltiples, está limitado por el área de miniaturas.",
      // [Auto-translated] "Displays thumbnail previews for uploaded files when possible. Unselect if you want to show file icons instead."
      allowImagesPreview: "Muestra vistas previas en miniatura de los fitxers cargados cuando es posible. Anule la selección si desea mostrar los iconos de fitxer en su lugar.",
      // [Auto-translated] "Triggers a prompt asking to confirm the file deletion."
      confirmDelete: "Activa un missatge que demana confirmar l'eliminació del fitxer."
    },
    image: {
      // "The \"Auto\" option automatically determines the suitable mode for display - Image, Video, or YouTube - based on the source URL provided."
      contentMode: "La opción \"Auto\" determina automáticamente el modo adecuado para la visualización (Imatge, Video o YouTube) en función de la URL de origen proporcionada."
    },
    imagepicker: {
      // [Auto-translated] "Overrides the minimum and maximum height values."
      imageHeight: "Anula los valors de altura mínima y máxima.",
      // [Auto-translated] "Overrides the minimum and maximum width values."
      imageWidth: "Anula los valors de anchura mínima y máxima.",
      // [Auto-translated] "\"Value\" serves as an item ID used in conditional rules; \"Text\" is displayed to respondents."
      choices: "\"Valor\" sirve como identificador de elemento utilizado en regles condicionales; \"Text\" se muestra a los encuestados.",
      // "Choose between \"Image\" and \"Video\" to set the content mode of the media selector. If \"Image\" is selected, ensure that all options provided are image files in the following formats: JPEG, GIF, PNG, APNG, SVG, BMP, ICO. Similarly, if \"Video\" is selected, ensure that all options are direct links to video files in the following formats: MP4, MOV, WMV, FLV, AVI, MKV. Please note that YouTube links are not supported for video options."
      contentMode: "Elija entre \"Imatge\" y \"Video\" para configurar el modo de contenido del selector de medios. Si se selecciona \"Imatge\", asegúrese de que todas las opcions proporcionadas sean fitxers de imatge en los siguientes formatos: JPEG, GIF, PNG, APNG, SVG, BMP, ICO. Del mismo modo, si se selecciona \"Vídeo\", asegúrese de que todas las opciones sean enlaces directos a fitxers de vídeo en los siguientes formatos: MP4, MOV, WMV, FLV, AVI, MKV. Tenga en cuenta que los enlaces de YouTube no son compatibles con las opcions de video."
    },
    comment: {
      // [Auto-translated] "Sets the number of displayed lines in the input field. If the input takes up more lines, the scroll bar will appear."
      rows: "Establece el número de líneas mostradas en el campo de entrada. Si la entrada ocupa más líneas, aparecerá la barra de desplazamiento."
    },
    // survey templates
    survey: {
      // "Select if you want to prevent respondents from filling out your survey."
      readOnly: "Seleccione si desea evitar que los encuestados completen su enquesta.",
      // [Auto-translated] "Specifies how read-only questions appear, including on the preview page. \"Read-Only\" (default) displays questions with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements."
      readOnlyMode: "Especifica com apareixen les preguntes de només lectura, incloent-hi la pàgina de previsualització. \"Només lectura\" (per defecte) mostra les preguntes amb els seus controls d'entrada habituals, però desactivats per editar. \"Veure\" mostra les respostes com a text o altres elements no interactius.",
      // "Sets the location of the progress bar. The \"Auto\" value displays the progress bar above or below the survey header."
      progressBarLocation: "Establece la ubicación de la barra de progreso. El valor \"Auto\" muestra la barra de progreso por encima o por debajo del encabezado de la enquesta."
    },
    filter: {
      // [Auto-translated] "Select a Multi-Select Matrix or Dynamic Matrix to filter its rows, or a Dynamic Panel to filter its entries."
      targetQuestion: "Seleccioneu una matriu de selecció múltiple o una matriu dinàmica per filtrar-ne les files, o un panell dinàmic per filtrar-ne les entrades.",
      // [Auto-translated] "When you select a question under **Question to filter**, Survey Creator adds its visible matrix columns or panel questions as filter fields. Remove fields to exclude them from filtering and search. You can also add fields based on hidden columns or questions."
      fields: "Quan seleccioneu una pregunta a l'apartat **Pregunta per filtrar**, Survey Creator afegeix les seves columnes matricials visibles o preguntes del panell com a camps de filtratge. Elimineu camps per excloure'ls del filtratge i la cerca. També podeu afegir camps basats en columnes o preguntes ocultes.",
      // [Auto-translated] "The preset applied when the survey starts."
      defaultPreset: "El preajust s'aplica quan comença l'enquesta.",
      // [Auto-translated] "The search bar looks for matches in the selected fields. Leave empty to search in all available fields."
      searchFields: "La barra de cerca busca coincidències als camps seleccionats. Deixa buit per cercar en tots els camps disponibles."
    },
    filterpreset: {
      // [Auto-translated] "Use field names in curly brackets, for example: {price} < 20 and {category} anyof ['Beverages']."
      expression: "Utilitza noms de camps entre parèntesis, per exemple: {price} < 20 i {category} anyof ['Beverages']."
    },
    filterfield: {
      // [Auto-translated] "Select the operators users can apply when filtering by this field. Leave empty to offer all operators supported by the field type."
      operators: "Seleccioneu els operadors que els usuaris poden aplicar quan filtreu per aquest camp. Deixa buit per oferir tots els operadors compatibles amb el tipus de camp."
    },
    matrixdropdowncolumn: {
      // "A column ID that is not visible to respondents."
      name: "Un identificador de columna que no es visible para los encuestados.",
      // "When enabled for a column, a respondent is required to provide a unique response for each question within this column."
      isUnique: "Cuando se habilita para una columna, se requiere que un encuestado proporcione una respuesta única para cada pregunta dentro de esta columna.",
      // "Sets the number of displayed lines in the input field. If the input takes up more lines, the scroll bar will appear."
      rows: "Establece el número de líneas mostradas en el campo de entrada. Si la entrada ocupa más líneas, aparecerá la barra de desplazamiento.",
      // "Use the magic wand icon to set a conditional rule that determines column visibility."
      visibleIf: "Utilice el icono de la varita mágica para establecer una regla condicional que determine la visibilidad de la columna.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the column."
      enableIf: "Utilice el icono de la varita mágica para establecer una regla condicional que deshabilite el modo de solo lectura para la columna.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "Utilice el icono de la varita mágica para establecer una regla condicional que impida el envío de enquestes a menos que al menos una pregunta anidada tenga una respuesta.",
      // "When selected, creates an individual column for each choice option."
      showInMultipleColumns: "Cuando se selecciona, crea una columna individual para cada opción de opción.",
      // [Auto-translated] "Arranges choice options in a multi-column layout. When set to 0, the options are displayed in a single line. When set to -1, the actual value is inherited from the \"Nested column count\" property of the parent matrix."
      colCount: "Organiza las opciones de elección en un diseño de varias columnes. Cuando se establece en 0, las opcions se muestran en una sola línea. Cuando se establece en -1, el valor real se hereda de la propiedad \"Recuento de columnas anidadas\" de la matriz primaria.",
      // [Auto-translated] "Specifies how cells in this column appear when they are read-only. \"Read-Only\" displays the cells with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the matrix or survey (\"Read-Only\" by default)."
      readOnlyMode: "Especifica com apareixen les cel·les d'aquesta columna quan són de només lectura. \"Només lectura\" mostra les cel·les amb els seus controls d'entrada habituals, però desactivats per editar. \"Veure\" mostra les respostes com a text o altres elements no interactius. \"Heretar\" utilitza el mode establert per a la matriu o enquesta (\"Només lectura\" per defecte)."
    },
    slider: {
      // "The lowest number that users can select."
      min: "El número más bajo que los usuarios pueden seleccionar.",
      // "The highest number that users can select."
      max: "El número más alto que los usuarios pueden seleccionar.",
      // "The interval between selectable scale values. For example, a step of 5 will allow users to select 0, 5, 10, etc."
      step: "El intervalo entre los valors de escala seleccionables. Por ejemplo, un paso de 5 permitirá a los usuarios seleccionar 0, 5, 10, etc.",
      // "The minimum distance between the slider thumbs a user can set."
      minRangeLength: "La distancia mínima entre los pulgares del control deslizante que un usuario puede establecer.",
      // "The maximum distance between the slider thumbs a user can set."
      maxRangeLength: "La distancia máxima entre los pulgares del control deslizante que un usuario puede establecer.",
      // "Specifies how many scale labels to generate. A value of -1 means the number is calculated automatically based on the Min value and Max value."
      labelCount: "Especifica el número de etiquetas de escala que se van a generar. Un valor de -1 significa que el número se calcula automáticamente en función del valor mínimo y el valor máximo.",
      // "Use `{0}` as a placeholder for the actual value."
      labelFormat: "Utilice '{0}' como marcador de posición para el valor real.",
      // "Allows you to define custom labels at specific values and optionally assign corresponding text to them (e.g., 0 = \"Poor\", 100 = \"Excellent\")."
      customLabels: "Le permite definir etiquetas personalitzades en valors específicos y, opcionalmente, asignarles el text correspondiente (por ejemplo, 0 = \"Pobre\", 100 = \"Excelente\").",
      // "Use `{0}` as a placeholder for the actual value."
      tooltipFormat: "Utilice '{0}' como marcador de posición para el valor real.",
      // "Allows users to move one thumb past the other."
      allowSwap: "Permite a los usuarios mover un pulgar más allá del otro.",
      // [Auto-translated] "Displays a button that clears the selected slider value and sets it to undefined."
      allowClear: "Muestra un botón que borra el valor del control deslizante seleccionado y lo establece en indefinido.",
      // "Defines the slider's minimum value dynamically using an expression. Supports basic calculations (e.g, `{q1_id} + {q2_id}`), Boolean logic (e.g., `{age} > 60`), and functions like `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, and more."
      minValueExpression: "Define el valor mínimo del control deslizante de forma dinámica mediante una expressió. Admite cálculos básicos (por ejemplo, '{q1_id} + {q2_id}'), lògica booleana (por ejemplo, '{edad} > 60') y funciones como 'iif()', 'today()', 'age()', 'min()', 'max()', 'avg()' y más.",
      // "Defines the slider's maximum value dynamically using an expression. Supports basic calculations (e.g, `{q1_id} + {q2_id}`), Boolean logic (e.g., `{age} > 60`), and functions like `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, and more."
      maxValueExpression: "Define el valor máximo del control deslizante de forma dinámica mediante una expressió. Admite cálculos básicos (por ejemplo, '{q1_id} + {q2_id}'), lògica booleana (por ejemplo, '{edad} > 60') y funciones como 'iif()', 'today()', 'age()', 'min()', 'max()', 'avg()' y más."
    },
    // [Auto-translated] "Makes this choice exclusive. When selected by a user, it will automatically deselect all other options in the question."
    isExclusive: "Hace que esta elección sea exclusiva. Cuando un usuario lo selecciona, anulará automáticamente la selección de todas las demás opcions de la pregunta.",
    matrixcolumn: {
      // [Auto-translated] "Makes checkboxes in this column exclusive. When selected by a user, they will automatically deselect all other checkboxes in the same row."
      isExclusive: "Hace que las casillas de verificación de esta columna sean exclusivas. Cuando un usuario lo selecciona, anulará automáticamente la selección de todas las demás casillas de verificación en la misma fila."
    },
    // [Auto-translated] "Select if uppercase and lowercase letters in the regular expression must be treated as equivalent."
    caseInsensitive: "Seleccione si las letras mayúsculas y minúsculas de la expressió regular deben tratarse como equivalentes.",
    // "Choose from: \"Static\" - sets a fixed width; \"Responsive\" - makes the survey occupy the full width of the screen; \"Auto\" - applies either of the two depending on the question types used."
    widthMode: "Elija entre: \"Estático\": establece un ancho fijo; \"Responsivo\": hace que la enquesta ocupe todo el ancho de la pantalla; \"Auto\": aplica cualquiera de los dos dependiendo de los tipos de preguntes utilizados.",
    // [Auto-translated] "Assign a unique cookie value for your survey. The cookie will be set in a respondent's browser upon survey completion to prevent repetitive survey submissions."
    cookieName: "Asigne un valor de cookie único para su encuesta. La cookie se establecerá en el navegador del encuestado al completar la enquesta para evitar envíos repetitivos de enquestes.",
    // [Auto-translated] "Paste an image link (no size limits) or click the folder icon to browse a file from your computer (up to 64KB)."
    logo: "Pegue un enlace de imatge (sin límites de tamaño) o haga clic en el icono de la carpeta para buscar un fitxer desde su computadora (hasta 64 KB).",
    // [Auto-translated] "Sets a logo width in CSS units (px, %, in, pt, etc.)."
    logoWidth: "Establece el ancho del logotipo en unidades CSS (px, %, in, pt, etc.).",
    // [Auto-translated] "Sets a logo height in CSS units (px, %, in, pt, etc.)."
    logoHeight: "Establece la altura del logotipo en unidades CSS (px, %, in, pt, etc.).",
    // "Choose from: \"None\" - image maintains its original size; \"Contain\" - image is resized to fit while maintaining its aspect ratio; \"Cover\" - image fills the entire box while maintaining its aspect ratio; \"Fill\" - image is stretched to fill the box without maintaining its aspect ratio."
    logoFit: "Elija entre: \"Ninguno\": la imatge mantiene su tamaño original; \"Contener\": se cambia el tamaño de la imatge para que se ajuste manteniendo su relación de aspecto; \"Portada\": la imatge llena toda la caja manteniendo su relación de aspecto; \"Relleno\": la imatge se estira para llenar el cuadro sin mantener su relación de aspecto.",
    // [Auto-translated] "Select if you want the survey to auto-advance to the next page once a respondent has answered all questions on the current page. This feature won't apply if the last question on the page is open-ended or allows multiple answers."
    autoAdvanceEnabled: "Seleccione si desea que la enquesta avance automáticamente a la página següent una vez que un encuestado haya respondido todas las preguntes en la página actual. Esta función no se aplicará si la última pregunta de la pàgina es abierta o permite varias respuestas.",
    // [Auto-translated] "Select if you want the survey to complete automatically after a respondent answers all questions."
    autoAdvanceAllowComplete: "Seleccione si desea que la enquesta se complete automáticamente después de que un encuestado responda todas las preguntes.",
    // [Auto-translated] "Sets the visibility of navigation buttons on a page."
    showNavigationButtons: "Establece la visibilidad de los botones de navegación de una pàgina.",
    // [Auto-translated] "Sets the location of navigation buttons on a page."
    navigationButtonsLocation: "Establece la ubicación de los botones de navegación en una pàgina.",
    // [Auto-translated] "Enable the preview page with all or answered questions only."
    showPreviewBeforeComplete: "Habilite la pàgina de vista prèvia con todas las preguntes o solo las respondidas.",
    // [Auto-translated] "Adds the preview page as the last step to the table of contents and to the progress bar of the \"Completed pages\" type."
    showPreviewInNavigation: "Afegeix la pàgina de vista prèvia com a últim pas a la taula de continguts i a la barra de progrés del tipus \"Pàgines completades\".",
    // "Applies to all questions within the survey. This setting can be overridden by title alignment rules at lower levels: panell, page, or question. A lower-level setting will override those on a higher level."
    questionTitleLocation: "Se aplica a todas las preguntes de la enquesta. Esta configuración se puede anular mediante regles de alineación de títols en niveles inferiores: panell, pàgina o pregunta. Una configuració de nivel inferior anulará las de un nivel superior.",
    // [Auto-translated] "A symbol or a sequence of symbols indicating that an answer is required."
    requiredMark: "Un símbolo o una secuencia de símbolos que indican que se requiere una respuesta.",
    // [Auto-translated] "Enter a number or letter with which you want to start numbering."
    questionStartIndex: "Introduzca un número o una letra con la que desee empezar a numerar.",
    // "Sets the location of an error message in relation to the question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box."
    questionErrorLocation: "Establece la ubicación de un mensaje de error en relación con la pregunta con entrada no válida. Elija entre: \"Arriba\": se coloca un text de error en la parte superior del cuadro de pregunta; \"Abajo\": se coloca un text de error en la parte inferior del cuadro de pregunta.",
    // [Auto-translated] "Select if you want the first input field on each page ready for text entry."
    autoFocusFirstQuestion: "Seleccione si desea que el primer campo de entrada de cada pàgina esté listo para la entrada de text.",
    // [Auto-translated] "Displays letters (A, B, C, ...) next to choices in Radio Button Group, Checkboxes, and Image Picker questions. Respondents can select choices by pressing the corresponding letter keys. You can override this setting for individual questions."
    choiceShortcutsEnabled: "Mostra les lletres (A, B, C, ...) al costat de les opcions de les preguntes del Grup de Botons de Radio, Caselles de Verificació i Selector d'Imatges. Els participants poden seleccionar opcions prement les tecles corresponents de lletras. Pots sobreescriure aquesta configuració per a preguntes individuals.",
    checkboxbase: {
      // [Auto-translated] "Displays letters (A, B, C, ...) next to choices and lets respondents select them by pressing the corresponding letter keys. The \"Inherit\" option uses the survey-level setting."
      choiceShortcutsEnabled: "Mostra les lletres (A, B, C, ...) al costat de les opcions i permet als enquestats seleccionar-les prement les tecles corresponents. L'opció \"Heretar\" utilitza la configuració a nivell d'enquesta."
    },
    // [Auto-translated] "Displays hints for available keyboard actions below questions. You can override this setting for individual questions."
    showKeyboardHints: "Mostra pistes per a accions disponibles del teclat a sota de les preguntes. Pots sobreescriure aquesta configuració per a preguntes individuals.",
    // "Keeps the original order of questions or randomizes them. The effect of this setting is only visible in the Preview tab."
    questionOrder: "Mantiene el orden original de las preguntes o las aleatoriza. El efecto de esta configuració solo es visible en la pestaña Vista prèvia.",
    // [Auto-translated] "For text entry questions only."
    maxTextLength: "Solo para preguntes de entrada de text.",
    // [Auto-translated] "For question comments only."
    maxCommentLength: "Solo para comentarios de preguntes.",
    // [Auto-translated] "Sets the number of displayed lines in text areas for question comments. If the input takes up more lines, the scroll bar appears."
    commentAreaRows: "Establece el número de líneas mostradas en las áreas de text para los comentarios de las preguntes. Si la entrada ocupa más líneas, aparece la barra de desplazamiento.",
    // [Auto-translated] "Select if you want question comments and Long Text questions to auto-grow in height based on the entered text length."
    autoGrowComment: "Seleccione si desea que los comentarios de las preguntas y las preguntes de texto largo aumenten automáticamente en altura en función de la longitud del text introducido.",
    // [Auto-translated] "For question comments and Long Text questions only."
    allowResizeComment: "Solo para comentarios de preguntas y preguntes de text largo.",
    // [Auto-translated] "Custom variables serve as intermediate or auxiliary variables used in form calculations. They take respondent inputs as source values. Each custom variable has a unique name and an expression it's based on."
    calculatedValues: "Las variables personalitzades sirven como variables intermedias o auxiliares que se utilizan en los cálculos de formularios. Toman las entradas de los encuestados como valors de origen. Cada variable personalitzada tiene un nom único y una expressió en la que se basa.",
    // [Auto-translated] "Select if you wish the calculated value of the expression to be saved along with survey results."
    includeIntoResult: "Seleccione si desea que el valor calculado de la expressió se guarde junto con los resultados de la enquesta.",
    // [Auto-translated] "When selected, the value stays empty until the respondent completes the survey. Leave this setting off if the value needs to update as answers change, or if a condition, trigger, or other expression uses it during the survey."
    calculateOnComplete: "Quan està seleccionat, el valor es manté buit fins que el participant completa l'enquesta. Deixa desactivada aquesta configuració si el valor necessita actualitzar-se a mesura que canvien les respostes o si una condició, desencadenant o altra expressió l'utilitza durant l'enquesta.",
    // "A trigger is an event or condition that is based on an expression. Once the expression is evaluated to \"true\", a trigger sets off an action. Such an action can optionally have a target question it affects."
    triggers: "Un desencadenador es un evento o condició que se basa en una expresión. Una vez que la expressió se evalúa como \"verdadera\", un desencadenador desencadena una acción. Opcionalmente, una acció de este tipo puede tener una pregunta de destino a la que afecta.",
    // [Auto-translated] "Choose whether or not to clear values for questions hidden by conditional logic and when to do it."
    clearInvisibleValues: "Elija si desea o no borrar los valors de las preguntes ocultas por la lògica condicional y cuándo hacerlo.",
    // "Choose from: \"On lost focus\" - the value is updated when the input field loses focus; \"While typing\" - the value is updated in real-time, as users are typing."
    textUpdateMode: "Elija entre: \"Al perder el foco\": el valor se actualiza cuando el campo de entrada pierde el foco; \"Mientras escribes\": el valor se actualiza en tiempo real, a medida que los usuarios escriben.",
    // [Auto-translated] "The left value serves as a column ID used in conditional rules, the right value is displayed to respondents."
    columns: "El valor de la izquierda sirve como identificador de columna que se usa en las regles condicionales, el valor de la derecha se muestra a los encuestados.",
    // "The left value serves as a row ID used in conditional rules, the right value is displayed to respondents."
    rows: "El valor de la izquierda sirve como un ID de fila que se usa en las regles condicionales, el valor de la derecha se muestra a los encuestados.",
    // [Auto-translated] "Accepts CSS values (px, %, in, pt, etc.)."
    columnMinWidth: "Acepta valors CSS (px, %, in, pt, etc.).",
    // [Auto-translated] "Accepts CSS values (px, %, in, pt, etc.)."
    rowTitleWidth: "Acepta valors CSS (px, %, in, pt, etc.).",
    // [Auto-translated] "Visible only if at least one column displays total values set with \"Aggregation method\" or \"Total value expression\"."
    totalText: "Visible solo si al menos una columna muestra los valors totales establecidos con \"Método de agregación\" o \"Expressió de valor total\".",
    // "Sets the location of an error message in relation to a cell with invalid input. The \"Heredar\" option applies the setting from the \"Error message alignment\" property."
    cellErrorLocation: "Establece la ubicación de un mensaje de error en relación con una celda con entrada no válida. La opción \"Heredar\" aplica la configuració de la propiedad \"Alineación de mensajes de error\".",
    // "Sets the location of error messages for questions nested in detail sections. The \"Heredar\" option applies the setting from the \"Error message alignment\" property."
    detailErrorLocation: "Establece la ubicación de los mensajes de error para las preguntes anidadas en secciones de detalle. La opción \"Heredar\" aplica la configuració de la propiedad \"Alineación de mensajes de error\".",
    // "When the \"Prevent duplicate responses\" property is enabled, a respondent attempting to submit a duplicate entry will receive the following error message."
    keyDuplicationError: "Cuando la propiedad \"Evitar respuestas duplicadas\" está habilitada, un encuestado que intente enviar una entrada duplicada recibirá el següent mensaje de error.",
    matrixdropdown: {
      // [Auto-translated] "When the \"Prevent duplicate responses\" property is enabled for a matrix column, a respondent attempting to submit a duplicate entry will receive the following error message."
      keyDuplicationError: "Cuando la propiedad \"Evitar respuestas duplicadas\" está habilitada para una columna de matriz, un encuestado que intente enviar una entrada duplicada recibirá el següent mensaje de error."
    },
    // [Auto-translated] "Allows you to calculate total values based on an expression. The expression can include basic calculations (`{q1_id} + {q2_id}`), Boolean expressions (`{age} > 60`) and functions ('iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc.)."
    totalExpression: "Permite calcular los valors totales en función de una expresión. La expressió puede incluir cálculos básicos ('{q1_id} + {q2_id}'), expressions booleanas ('{edad} > 60') y funciones ('iif()', 'today()', 'age()', 'min()', 'max()', 'avg()', etc.).",
    // "Reference a column ID to require a user to provide a unique response for each question within the specified column."
    keyName: "Si la columna especificada contiene valors idénticos, la enquesta arroja el error \"Valor de clave no única\".",
    // "Type a subtitle."
    description: "Escribe un subtítulo.",
    // [Auto-translated] "Choose a language to begin creating your survey. To add a translation, switch to a new language and translate the original text here or in the Translations tab."
    locale: "Elige un idioma para comenzar a crear tu enquesta. Para agregar una traducció, cambie a un nou idioma y traduzca el text original aquí o en la pestaña Traducciones.",
    // "Sets the location of a detail section in relation to a row. Choose from: \"None\" - no detail section is added; \"Under the row\" - a detail section is placed under each row of the matrix; \"Under the row, display one detail section only\" - a detail section is displayed under a single row only, the remaining sections are collapsed."
    detailPanelMode: "Establece la ubicación de una sección de detalles en relación con una fila. Elija entre: \"Ninguno\": no se agrega ninguna expansión; \"Debajo de la fila\": se coloca una expansión de fila debajo de cada fila de la matriz; \"Debajo de la fila, mostrar solo una expansión de fila\": una expansión se muestra solo debajo de una sola fila, las expansiones de fila restantes se contraen.",
    // "Choose from: \"None\" - image maintains its original size; \"Contain\" - image is resized to fit while maintaining its aspect ratio; \"Cover\" - image fills the entire box while maintaining its aspect ratio; \"Fill\" - image is stretched to fill the box without maintaining its aspect ratio."
    imageFit: "Elija entre: \"Ninguno\": la imatge mantiene su tamaño original; \"Contener\": se cambia el tamaño de la imatge para que se ajuste manteniendo su relación de aspecto; \"Portada\": la imatge llena toda la caja manteniendo su relación de aspecto; \"Relleno\": la imatge se estira para llenar el cuadro sin mantener su relación de aspecto.",
    // "The \"Heredar\" option applies a survey-level setting (\"Disabled\" by default)."
    autoGrow: "Aumenta gradualmente la altura del campo de entrada a medida que se introducen los datos. Anula el ajuste \"Altura del campo de entrada (en líneas)\".",
    // [Auto-translated] "The \"Inherit\" option applies a survey-level setting (\"Enabled\" by default)."
    allowResize: "L'opció \"Heretar\" aplica una configuració a nivell d'enquesta (\"Activat\" per defecte).",
    // [Auto-translated] "A time interval in seconds after which the survey auto-advances to the \"Thank You\" page. When set to 0, counts the time spent on the survey."
    timeLimit: "Un intervalo de tiempo en segundos después del cual la enquesta avanza automáticamente a la pàgina \"Gracias\". Cuando se establece en 0, cuenta el tiempo dedicado a la enquesta.",
    // [Auto-translated] "A time interval in seconds after which the survey auto-advances to the next page. Hides the \"Previous\" navigation button. When set to 0, counts the time spent on the current page."
    timeLimitPerPage: "Intervalo de tiempo en segundos después del cual la enquesta avanza automáticamente a la pàgina següent. Oculta el botón de navegación \"Anterior\". Cuando se establece en 0, cuenta el tiempo dedicado a la pàgina actual.",
    // [Auto-translated] "Enable this option to trigger validation when a user focuses on an empty input field and then leaves it without making any changes."
    validateVisitedEmptyFields: "Habilite esta opción para desencadenar la validació cuando un usuario se centre en un campo de entrada vacío y, a continuación, lo abandone sin realizar ningún cambio.",
    page: {
      // "A page ID that is not visible to respondents."
      name: "Un ID de pàgina que no es visible para los encuestados.",
      // "Type a page subtitle."
      description: "Escribe un subtítulo de pàgina.",
      // "A caption displayed on a navigation button in the progress bar or table of contents (TOC). If you leave this field empty, the navigation button will use the page title or page name. To enable the progress bar or TOC, go to \"Survey\" → \"Navigation\"."
      navigationTitle: "Un título que se muestra en un botón de navegación en la barra de progreso o en la tabla de contenido (TDC). Si dejas este campo vacío, el botón de navegación utilizará el títol o el nom de la pàgina. Para habilitar la barra de progreso o la tabla de contenido, vaya a \"Enquesta\" → \"Navegación\".",
      // "A time interval in seconds after which the survey auto-advances to the next page. Hides the \"Previous\" navigation button. When set to 0, counts the time spent on the current page."
      timeLimit: "Un intervalo de tiempo en segundos después del cual la enquesta avanza automáticamente a la pàgina següent.",
      // "Use the magic wand icon to set a conditional rule that determines page visibility."
      visibleIf: "Utilice el icono de la varita mágica para establecer una regla condicional que determine la visibilidad de la pàgina.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the page."
      enableIf: "Utilice el icono de la varita mágica para establecer una regla condicional que deshabilite el modo de solo lectura de la pàgina.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "Utilice el icono de la varita mágica para establecer una regla condicional que impida el envío de enquestes a menos que al menos una pregunta anidada tenga una respuesta.",
      // "Applies to all questions within this page. When set to \"Hidden\", it also hides question descriptions. If you want to override this setting, define title alignment rules for individual questions or panels. The \"Heredar\" option applies the survey-level setting (\"Top\" by default)."
      questionTitleLocation: "Se aplica a todas las preguntas de esta pàgina. Si desea anular esta configuració, defina regles de alineación de títols para preguntes o panells individuales. La opción \"Heredar\" aplica la configuració a nivel de enquesta (\"Superior\" de forma per defecte).",
      // [Auto-translated] "Sets consistent width for question titles when they are aligned to the left of their question boxes. Accepts CSS values (px, %, in, pt, etc.)."
      questionTitleWidth: "Establece un ancho coherente para los títols de las preguntas cuando están alineados a la izquierda de sus cuadros de preguntes. Acepta valors CSS (px, %, in, pt, etc.).",
      // "Sets the location of an error message in relation to the question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box. The \"Heredar\" option applies the survey-level setting (\"Top\" by default)."
      questionErrorLocation: "Establece la ubicación de un mensaje de error en relación con la pregunta con entrada no válida. Elija entre: \"Arriba\": se coloca un text de error en la parte superior del cuadro de pregunta; \"Abajo\": se coloca un text de error en la parte inferior del cuadro de pregunta. La opción \"Heredar\" aplica la configuració a nivel de enquesta (\"Superior\" de forma per defecte).",
      // "Keeps the original order of questions or randomizes them. The \"Heredar\" option applies the survey-level setting (\"Original\" by default). The effect of this setting is only visible in the Preview tab."
      questionOrder: "Mantiene el orden original de las preguntes o las aleatoriza. La opción \"Heredar\" aplica la configuració a nivel de enquesta (\"Original\" de forma per defecte). El efecto de esta configuració solo es visible en la pestaña Vista prèvia.",
      // "Sets the visibility of navigation buttons on the page. The \"Heredar\" option applies the survey-level setting, which defaults to \"Visible\"."
      showNavigationButtons: "Establece la visibilidad de los botones de navegación en la pàgina. La opción \"Heredar\" aplica la configuració de nivel de enquesta, que por defecte es \"Visible\".",
      // [Auto-translated] "This table lets you configure each grid column on the page. It automatically sets the width percentage for each column based on the maximum number of elements in a row. To customize the grid layout, manually adjust these values and define the title width for all questions in each column."
      gridLayoutColumns: "Esta tabla le permite configurar cada columna de cuadrícula en la pàgina. Establece automáticamente el porcentaje de ancho para cada columna en función del número máximo de elementos en una fila. Para personalizar el diseño de la cuadrícula, ajuste manualmente estos valors y defina el ancho del títol para todas las preguntes de cada columna.",
      // [Auto-translated] "Specifies how questions on this page appear when they are read-only. \"Read-Only\" displays the questions with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the survey (\"Read-Only\" by default)."
      readOnlyMode: "Especifica com apareixen les preguntes d'aquesta pàgina quan són de només lectura. \"Només lectura\" mostra les preguntes amb els seus controls d'entrada habituals, però desactivats per editar. \"Veure\" mostra les respostes com a text o altres elements no interactius. \"Heretar\" utilitza el mode establert per a l'enquesta (\"Només lectura\" per defecte)."
    },
    // [Auto-translated] "Sets the location of a timer on a page."
    timerLocation: "Establece la ubicación de un temporizador en una pàgina.",
    // "Choose from: \"Locked\" - users cannot expand or collapse entries; \"Collapse all\" - all entries start in a collapsed state; \"Expand all\" - all entries start in an expanded state; \"First expanded\" - only the first entry is initially expanded. Applies if \"Entry display mode\" is set to \"List\" and the \"Entry title pattern\" property is specified."
    panelsState: "Elija entre: \"Bloqueado\": los usuarios no pueden expandir ni contraer panells; \"Contraer todo\": todos los panells comienzan en un estado contraído; \"Expandir todo\": todos los panells comienzan en un estado expandido; \"Primero expandido\": solo el primer panell se expande inicialmente.",
    // [Auto-translated] "Enter a shared property name within the array of objects that contains the image or video file URLs you want to display in the choice list."
    imageLinkName: "Introduzca un nom de propiedad compartida dentro de la matriz de objetos que contiene las direcciones URL de los fitxers de imatge o vídeo que desea mostrar en la lista de opcions.",
    // "The left value serves as an item ID used in conditional rules, the right value is displayed to respondents."
    choices: "El valor de la izquierda sirve como un identificador de elemento utilizado en las regles condicionales, el valor de la derecha se muestra a los encuestados.",
    // [Auto-translated] "Type a user-friendly title to display."
    title: "Escriba un títol fácil de usar para mostrar.",
    // [Auto-translated] "Ensures that users won't complete the survey until files are uploaded."
    waitForUpload: "Garantiza que los usuarios no completen la enquesta hasta que se carguen los fitxers.",
    // [Auto-translated] "Accepts CSS values (px, %, in, pt, etc.)."
    minWidth: "Acepta valors CSS (px, %, in, pt, etc.).",
    // [Auto-translated] "Accepts CSS values (px, %, in, pt, etc.)."
    maxWidth: "Acepta valors CSS (px, %, in, pt, etc.).",
    // "Accepts CSS values (px, %, in, pt, etc.)."
    width: "Acepta valors CSS (px, %, in, pt, etc.).",
    // [Auto-translated] "A join identifier is a custom key that you can assign to several questions to link them together and sync their values. These values will be merged into a single array or object and stored in survey results using the key as the property name."
    valueName: "Un identificador de combinación es una clave personalitzada que puede asignar a varias preguntes para vincularlas y sincronizar sus valores. Estos valors se combinarán en una sola matriz u objeto y se almacenarán en los resultados de la enquesta utilizando la clave como nom de propiedad.",
    // [Auto-translated] "A value displayed in HTML questions and in the dynamic titles and descriptions of survey elements when the question value is empty."
    defaultDisplayValue: "Un valor que se muestra en las preguntes HTML y en los títols dinámicos y las descripcions de los elementos de la enquesta cuando el valor de la pregunta está vacío.",
    // [Auto-translated] "In single- and multiple-selection question types, each choice option has an ID and display value. When selected, this setting shows a display value instead of an ID value in HTML questions and dynamic titles and descriptions of survey elements."
    useDisplayValuesInDynamicTexts: "En los tipos de preguntas de selección única y múltiple, cada opción de opción tiene un ID y un valor de visualización. Cuando se selecciona, esta configuració muestra un valor de visualización en lugar de un valor de ID en las preguntes HTML y en los títols dinámicos y las descripcions de los elementos de la enquesta.",
    // "Choose whether or not to clear question values hidden by conditional logic and when to do it. The \"Heredar\" option applies the survey-level setting (\"Upon survey completion\" by default)."
    clearIfInvisible: "Elija si desea o no borrar los valors de las preguntes ocultos por la lògica condicional y cuándo hacerlo. La opción \"Heredar\" aplica la configuració de nivel de enquesta (\"Al finalizar la encuesta\" de forma per defecte).",
    // "Choose from: \"All\" - copies all choice options from the selected question; \"Selected\" - dynamically copies only selected choice options; \"Unselected\" - dynamically copies only unselected choice options. The \"None\" and \"Other\" options are copied by default if enabled in the source question."
    choicesFromQuestionMode: "Elija entre: \"Todas\": copia todas las opcions de elección de la pregunta seleccionada; \"Seleccionado\": copia dinámicamente solo las opcions de elección seleccionadas; \"No seleccionado\": copia dinámicamente solo las opciones de elección no seleccionadas. Las opcions \"Ninguno\" y \"Otro\" se copian de forma per defecte si están habilitadas en la pregunta de origen.",
    // [Auto-translated] "In single- and multiple-selection question types, each choice option has an ID and display value. This setting specifies which matrix column or panel question should provide the IDs."
    choiceValuesFromQuestion: "En els tipus de pregunta de selecció única i múltiple, cada opció d'elecció té un ID i un valor de visualització. Aquesta configuració especifica quina columna de matriu o pregunta de panell ha de proporcionar els IDs.",
    // [Auto-translated] "In single- and multiple-selection question types, each choice option has an ID and display value. This setting specifies which matrix column or panel question should provide the display texts."
    choiceTextsFromQuestion: "En els tipus de pregunta de selecció única i múltiple, cada opció d'elecció té un ID i un valor de visualització. Aquesta configuració especifica quina columna de matriu o pregunta de panell ha de proporcionar els textos de visualització.",
    // [Auto-translated] "Select to let respondents add their own choices if the desired option isn't available in the dropdown. Custom choices will only be stored temporarily for the duration of the current browser session."
    allowCustomChoices: "Seleccione esta opción para permitir que los encuestados agreguen sus propias opciones si la opción deseada no está disponible en el menú desplegable. Las opcions personalitzades solo se almacenarán temporalmente durante la sesión actual del navegador.",
    // [Auto-translated] "When selected, users can include additional input in a separate comment box."
    showOtherItem: "Cuando se selecciona, los usuarios pueden incluir entradas adicionales en un cuadro de comentarios independiente.",
    // "Displays each special choice option (\"None\", \"Other\", \"Select All\") on a new line, even when using a multiple-column layout."
    separateSpecialChoices: "Muestra cada opción de opción especial (\"Ninguno\", \"Otro\", \"Seleccionar todo\") en una nova línea, incluso cuando se utiliza un diseño de varias columnes.",
    // [Auto-translated] "Specify the location within the service dataset where the target array of objects is located. Leave empty if the URL already points to the array."
    path: "Especifique la ubicación dentro del dataset de servicio donde se encuentra la matriz de objetos de destino. Déjelo en vacío si la dirección URL ya apunta a la matriz.",
    choicesbyurl: {
      // "Enter a uniform property name within the array of objects whose value will be stored as a response in survey results."
      valueName: " "
    },
    // [Auto-translated] "Enter a uniform property name within the array of objects that contains the values you want to display in the choice list."
    titleName: "Escriba un nom de propiedad uniforme dentro de la matriz de objetos que contiene los valors que desea mostrar en la lista de opcions.",
    // [Auto-translated] "Select to allow the service to return an empty response or array."
    allowEmptyResponse: "Seleccione esta opción para permitir que el servicio devuelva una respuesta o matriz vacía.",
    // [Auto-translated] "Use the magic wand icon to set a conditional rule that determines the visibility of all choice options."
    choicesVisibleIf: "Utilice el icono de la varita mágica para establecer una regla condicional que determine la visibilidad de todas las opcions de elección.",
    // [Auto-translated] "The left value serves as an item ID used in conditional rules, the right value is displayed to respondents."
    rateValues: "El valor de la izquierda sirve como un identificador de elemento utilizado en las regles condicionales, el valor de la derecha se muestra a los encuestados.",
    rating: {
      // "\"Auto\" selects between the \"Buttons\" and \"Dropdown\" modes based on the available width. When the width is insufficient to display buttons, the question displays a dropdown."
      displayMode: "\"Auto\" selecciona entre los modos \"Botones\" y \"Desplegable\" en función del ancho disponible. Cuando el ancho es insuficiente para mostrar los botones, la pregunta muestra un menú desplegable."
    },
    // [Auto-translated] "Allows you to connect questions that produce results in different formats. When such questions are linked together using a join identifier, this shared property stores selected question values."
    valuePropertyName: "Permite conectar preguntas que producen resultados en diferentes formatos. Cuando estas preguntes se vinculan entre sí mediante un identificador de combinación, esta propiedad compartida almacena los valors de pregunta seleccionados.",
    // [Auto-translated] "Select if you want to update the drop-down menu contents to match the search query that a user is typing in the input field."
    searchEnabled: "Seleccione si desea actualizar el contenido del menú desplegable para que coincida con la consulta de búsqueda que un usuario está escribiendo en el campo de entrada.",
    // [Auto-translated] "A value to save in survey results when respondents give a positive answer."
    valueTrue: "Un valor que se debe desar en los resultados de la enquesta cuando los encuestados dan una respuesta positiva.",
    // [Auto-translated] "A value to save in survey results when respondents give a negative answer."
    valueFalse: "Un valor que se debe desar en los resultados de la enquesta cuando los encuestados dan una respuesta negativa.",
    // [Auto-translated] "It's not recommended that you disable this option as it overrides the Preview image and makes it hard for a user to understand whether the files have been uploaded."
    showPreview: "No se recomienda deshabilitar esta opción, ya que invalida la imatge de vista prèvia y dificulta que un usuario comprenda si los fitxers se han cargado.",
    // [Auto-translated] "Adds a dropdown to each ranked choice to set its position without dragging."
    rankDropdownEnabled: "Afegeix un desplegable a cada elecció classificada per establir-ne la posició sense arrossegar-la.",
    // [Auto-translated] "Enable to rank only selected choices. Users will drag selected items from the choice list to order them within the ranking area."
    selectToRankEnabled: "Habilite esta opción para clasificar solo las opciones seleccionadas. Los usuarios arrastrarán los elementos seleccionados de la lista de opcions para ordenarlos dentro del área de clasificación.",
    // [Auto-translated] "Enter a list of choices that will be suggested to the respondent during input."
    dataList: "Ingrese una lista de opcions que se sugerirán al encuestado durante la entrada.",
    // [Auto-translated] "The setting only resizes the input fields and doesn't affect the width of the question box."
    inputSize: "La configuració solo cambia el tamaño de los campos de entrada y no afecta al ancho del cuadro de pregunta.",
    // [Auto-translated] "Sets consistent width for all item labels. Accepts CSS values (px, %, in, pt, etc.)."
    itemTitleWidth: "Establece un ancho consistente para todas las etiquetas de artículos. Acepta valors CSS (px, %, in, pt, etc.).",
    // "Select how to align input value within the field. The default setting \"Auto\" aligns the input value to the right if currency or numeric masking is applied and to the left if not."
    inputTextAlignment: "Seleccione cómo alinear el valor de entrada dentro del campo. La configuració per defecte \"Auto\" alinea el valor de entrada a la derecha si se aplica el enmascaramiento numérico o de moneda y a la izquierda si no se aplica.",
    // [Auto-translated] "Serves as a substitute when the image cannot be displayed on a user's device and for accessibility purposes."
    altText: "Sirve como sustituto cuando la imatge no se puede mostrar en el dispositivo de un usuario y por motivos de accesibilidad.",
    // "Defines the color of the selected emoji when the Rating icon type is set to \"Smileys\". Choose between: \"Default\" - the selected emoji appears in default survey color; \"Scale\" - the selected emoji inherits color from the rating scale."
    rateColorMode: "Define el color del emoji seleccionado cuando el tipo de icono de clasificación se establece en \"Emoticonos\". Elija entre: \"Per defecte\": el emoji seleccionado aparece en el color per defecte de la enquesta; \"Escala\": el emoji seleccionado hereda el color de la escala de calificación.",
    expression: {
      // "An expression ID that is not visible to respondents."
      name: "Un identificador de expressió que no es visible para los encuestados.",
      // "Type an expression subtitle."
      description: "Escriba un subtítulo de expressió.",
      // "An expression can include basic calculations (`{q1_id} + {q2_id}`), conditions (`{age} > 60`), and functions ('iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc.)."
      expression: "Una expressió puede incluir cálculos básicos ('{q1_id} + {q2_id}'), condicions ('{edad} > 60') y funciones ('iif()', 'hoy()', 'edad()', 'min()', 'max()', 'avg()', etc.)."
    },
    // "Select to store the \"Other\" option value as a separate property in survey results."
    storeOthersAsComment: "Seleccione esta opción para almacenar el valor de la opción \"Otro\" como una propiedad independiente en los resultados de la enquesta.",
    // [Auto-translated] "Use {0} as a placeholder for the actual value."
    format: "Utilice {0} como marcador de posición para el valor real.",
    // [Auto-translated] "Select \"Custom\" to add your own file extensions on top of the predefined categories."
    acceptedCategories: "Selecciona \"Personalitzat\" para afegir tus propias extensiones de fitxer encima de las categorías predefinidas.",
    // [Auto-translated] "Enter file extensions separated by commas (e.g., .csv, .xml)."
    acceptedTypes: "Introduce extensiones de fitxer separadas por comas (por ejemplo, .csv, .xml).",
    // [Auto-translated] "Arranges choice options in a multi-column layout. When set to 0, the options are displayed in a single line. Applies only to columns with \"Cell input type\" set to Radio Button Group or Checkboxes."
    columnColCount: "Organiza las opciones de elección en un diseño de varias columnas. Cuando se establece en 0, las opcions se muestran en una sola línea. Se aplica solo a las columnes con \"Tipo de entrada de celda\" establecido en Grupo de botones de opción o Casillas de verificación.",
    // [Auto-translated] "Select the data type that the user's browser can retrieve. This data is sourced either from past values entered by the user or from pre-configured values if any have been saved by the user for autocompletion."
    autocomplete: "Seleccione el tipo de datos que puede recuperar el explorador del usuario. Estos datos se obtienen de valores anteriores ingresados por el usuario o de valors preconfigurados si el usuario ha guardado alguno para completarlos automáticamente.",
    // "Applies when \"File source type\" is \"Local file\" or when camera is unavailable"
    filePlaceholder: "Se aplica cuando \"Tipo de fuente\" es \"Archivos locales\" o cuando la cámara no está disponible",
    // "Applies when \"File source type\" is \"Camera\"."
    photoPlaceholder: "Se aplica cuando \"Tipo de fuente\" es \"Cámara\".",
    // "Applies when \"File source type\" is \"Local file or camera\"."
    fileOrPhotoPlaceholder: "Se aplica cuando \"Tipo de fuente\" es \"Archivos locales o cámara\".",
    // "Arranges choice options in a multi-column layout. When set to 0, the options are displayed in a single line."
    colCount: "Organiza las opciones de elección en un diseño de varias columnes. Cuando se establece en 0, las opcions se muestran en una sola línea.",
    multipletext: {
      // [Auto-translated] "Arranges text boxes in a multi-column layout."
      colCount: "Organiza los cuadros de text en un diseño de varias columnes."
    },
    masksettings: {
      // "Select if you want to store the question value with an applied mask in survey results."
      saveMaskedValue: "Seleccione si desea almacenar el valor de la pregunta con una máscara aplicada en los resultados de la enquesta."
    },
    regionalformat: {
      // [Auto-translated] "A region whose formats apply to date-time, numeric, and currency input masks. If not specified, the survey language is used."
      locale: "Una regió els formats de la qual s'apliquen a màscares d'entrada de data, hora i moneda. Si no s'especifica, s'utilitza el llenguatge de l'enquesta.",
      // [Auto-translated] "Overrides the region's date format used in input masks. The pattern can contain separator characters and the following placeholders:<br>`m` - Month number.<br>`mm` - Month number, with a leading zero for single-digit values.<br>`d` - Day of the month.<br>`dd` - Day of the month, with a leading zero for single-digit values.<br>`yy` - The last two digits of the year.<br>`yyyy` - Four-digit year."
      datePattern: "Anul·la el format de data de la regió utilitzat en les màscares d'entrada. El patró pot contenir caràcters separadors i els següents marcadors: <br>'m' - Número de mes.<br> 'mm' - Número de mes, amb un zero inicial per a valors d'un sol dígit. <br>'d' - Dia del mes. <br>'dd' - Dia del mes, amb un zero inicial per als valors d'un sol dígit. <br>'yy' - Els dos últims dígits de l'any. <br>'yyy' - Any de quatre dígits.",
      // [Auto-translated] "Overrides the region's time format used in input masks. The pattern can contain separator characters and the following placeholders:<br>`H` - Hours in 24-hour format.<br>`HH` - Hours in 24-hour format, with a leading zero for single-digit values.<br>`h` - Hours in 12-hour format.<br>`hh` - Hours in 12-hour format, with a leading zero for single-digit values.<br>`MM` - Minutes.<br>`ss` - Seconds.<br>`TT` - 12-hour clock period in uppercase (AM/PM).<br>`tt` - 12-hour clock period in lowercase (am/pm)."
      timePattern: "Sobreescriu el format horari de la regió utilitzat en les màscares d'entrada. El patró pot contenir caràcters separadors i els següents marcadors de posició: <br>'H' - Hores en format de 24 hores.<br> 'HH' - Hores en format de 24 hores, amb un zero inicial per a valors d'un sol dígit. <br>'h' - Hores en format de 12 hores. <br>'hh' - Hores en format de 12 hores, amb un zero inicial per als valors d'un sol dígit. <br>'MM' - Minuts. <br>'ss' - Segons. <br>'TT' - Període de rellotge de 12 hores en majúscules (AM/PM). <br>'tt' - Període de rellotge de 12 hores en minúscules (am/pm).",
      // [Auto-translated] "Overrides the symbol the region uses to separate the fractional part from the integer part of a displayed number in input masks."
      decimalSeparator: "Sobreescriu el símbol que la regió utilitza per separar la part fraccionària de la part entera d'un nombre mostrat en les màscares d'entrada.",
      // [Auto-translated] "Overrides the symbol the region uses to separate the digits of a large number into groups of three in input masks."
      thousandsSeparator: "Sobreescriu el símbol que la regió utilitza per separar els dígits d'un gran nombre en grups de tres en màscares d'entrada.",
      // [Auto-translated] "Overrides the region's currency symbol or code used in input masks."
      currencySymbol: "Anul·la el símbol o codi de moneda de la regió utilitzat en les màscares d'entrada.",
      // [Auto-translated] "Overrides the region's currency pattern used in input masks. The pattern can contain the following placeholders:<br>`@` - Currency symbol or code.<br>`#` - Number.<br>`-` - Position of the minus sign in negative values (if omitted, the minus sign is placed at the beginning)."
      currencyPattern: "Anul·la el patró monetari de la regió utilitzat en les màscares d'entrada. El patró pot contenir els següents marcadors de posició: <br>'@' - Símbol o codi de moneda.<br> '#' - Nombre. <br>'-' - Posició del signe menys en valors negatius (si s'omet, el signe menys es col·loca a l'inici)."
    },
    patternmask: {
      // "The pattern can contain string literals and the following placeholders: `9` - for a digit; `a` - for an upper- or lower-case letter; `#` - for a digit or an upper- or lower-case letter. Use backslash `\\` to escape a character."
      pattern: "El patrón puede contener literales de cadena y los siguientes marcadores de posición: '9': para un dígito; 'a' - para una letra mayúscula o minúscula; '#' - para un dígito o una letra mayúscula o minúscula. Use la barra invertida '\\' para escapar de un carácter."
    },
    datetimemask: {
      // "The pattern can contain separator characters and the following placeholders:<br>`m` - Month number.<br>`mm` - Month number, with leading zero for single-digit values.<br>`d` - Day of the month.<br>`dd` - Day of the month, with leading zero for single-digit values.<br>`yy` - The last two digits of the year.<br>`yyyy` - Four-digit year.<br>`H` - Hours in 24-hour format.<br>`HH` - Hours in 24-hour format, with leading zero for single-digit values.<br>`h` - Hours in 12-hour format.<br>`hh` - Hours in 12-hour format, with leading zero for single-digit values.<br>`MM` - Minutes.<br>`ss` - Seconds.<br>`TT` - 12-hour clock period in upper case (AM/PM).<br>`tt` - 12-hour clock period in lower case (am/pm)."
      pattern: "El patrón puede contener caracteres separadores y los siguientes marcadores de posición:<br>'m' - Número de mes.<br>'mm': número de mes, con cero a la izquierda para valores de un solo dígito. <br>'d' - Día del mes. <br>'dd': día del mes, con cero a la izquierda para valores de un solo dígito. <br>'yy': los dos últimos dígitos del año. <br>'yyyy' - Año de cuatro dígitos. <br>'H' - Horas en formato de 24 horas. <br>'HH': horas en formato de 24 horas, con cero a la izquierda para valores de un solo dígito. <br>'h' - Horas en formato de 12 horas. <br>'hh': horas en formato de 12 horas, con cero a la izquierda para valors de un solo dígito. <br>'MM' - Actas. <br>'ss' - Segundos. <br>'TT': período de reloj de 12 horas en mayúsculas (AM/PM). <br>'tt' - Período de reloj de 12 horas en minúsculas (am/pm)."
    },
    numericmask: {
      // "A symbol used to separate the fractional part from the integer part of a displayed number."
      decimalSeparator: "Símbolo utilizado para separar la parte fraccionaria de la parte entera de un número mostrado.",
      // "A symbol used to separate the digits of a large number into groups of three."
      thousandsSeparator: "Símbolo que se utiliza para separar los dígitos de un número grande en grupos de tres.",
      // "Limits how many digits to retain after the decimal point for a displayed number."
      precision: "Limita el número de dígitos que se conservan después del punto decimal de un número mostrado.",
      // [Auto-translated] "Displays trailing zeros in the fractional part up to the specified precision. For example, with a precision of 2, an input value of 1.2 is displayed as 1.20."
      showTrailingZeros: "Mostra zeros posteriors a la part fraccionària fins a la precisió especificada. Per exemple, amb una precisió de 2, un valor d'entrada de 1,2 es mostra com a 1,20."
    },
    currencymask: {
      // [Auto-translated] "A currency symbol or code displayed with the value. The region's symbol is used by default. Clear this property to display no symbol."
      currencySymbol: "Un símbol o codi de moneda mostrat amb el valor. El símbol de la regió s'utilitza per defecte. Esborra aquesta propietat per no mostrar cap símbol.",
      // [Auto-translated] "Specifies the positions of the number, currency symbol, and minus sign. The pattern can contain the following placeholders:<br>`@` - Currency symbol or code.<br>`#` - Number.<br>`-` - Position of the minus sign in negative values (if omitted, the minus sign is placed at the beginning)."
      currencyPattern: "Especifica les posicions del número, símbol de moneda i signe de menys. El patró pot contenir els següents marcadors de posició: <br>'@' - Símbol o codi de moneda.<br> '#' - Nombre. <br>'-' - Posició del signe menys en valors negatius (si s'omet, el signe de menys es col·loca a l'inici)."
    },
    theme: {
      // "This setting applies only to questions outside of a panell."
      isPanelless: "Esta configuració solo se aplica a las preguntes fuera de un panell.",
      // "Sets a supplementary color that highlights key survey elements."
      primaryColor: "Establece un color complementario que resalta los elementos clave de la enquesta.",
      // "Adjusts the transparency of panels and question boxes relative to the survey background."
      panelBackgroundTransparency: "Ajusta la transparencia de los panells y cuadros de preguntes en relación con el fondo de la enquesta.",
      // "Adjusts the transparency of input elements relative to the survey background."
      questionBackgroundTransparency: "Ajusta la transparencia de los elementos de entrada en relación con el fondo de la enquesta.",
      // "Sets the corner radius for all rectangular elements. Enable the Advanced Mode if you want to set individual corner radius values for input elements or panels and question boxes."
      cornerRadius: "Define el radio de vértice de todos los elementos rectangulares. Active el modo avanzado si desea establecer valors de radio de vértice individuales para elementos de entrada o panells y cuadros de preguntes.",
      // [Auto-translated] "Sets the main background color of the survey."
      "--sjs2-color-utility-surface-survey": "Estableix el color de fons principal de l'enquesta."
    },
    header: {
      // "The \"Same as container\" option auto-adjusts the header content area width to fit into the HTML element the survey is placed in."
      inheritWidthFrom: "La opción \"Igual que el contenedor\" ajusta automáticamente el ancho del área de contenido del encabezado para que quepa en el elemento HTML en el que se coloca la enquesta.",
      // [Auto-translated] "The width of the header area that contains the survey title and description, measured in pixels."
      textAreaWidth: "El ancho del área de encabezado que contiene el títol y la descripció de la enquesta, medido en píxeles.",
      // [Auto-translated] "When enabled, the top of the survey overlays the bottom of the header."
      overlapEnabled: "Cuando se habilita, la parte superior de la enquesta se superpone a la parte inferior del encabezado.",
      // [Auto-translated] "When set to 0, the height is calculated automatically to accommodate the header's content."
      mobileHeight: "Cuando se establece en 0, la altura se calcula automáticamente para acomodar el contenido del encabezado."
    },
    // "The \"Same as container\" option auto-adjusts the progress bar area width to fit into the HTML element the survey is placed in."
    progressBarInheritWidthFrom: "La opción \"Igual que el contenedor\" ajusta automáticamente el ancho del área de la barra de progreso para que quepa en el elemento HTML en el que se coloca la enquesta.",
    // [Auto-translated] "Used when the 'Survey layout' is set to 'Single input field per page'. In this layout, the matrix is split so that each input field appears on a separate page. Use the {rowIndex} placeholder to insert auto numbering, {rowTitle} or {rowName} to reference the row's title or ID, and {row.columnid} to include the value of a specific matrix column."
    singleInputTitleTemplate: "Se utiliza cuando el 'Diseño de enquesta' se establece en 'Campo de entrada único por página'. En este diseño, la matriz se divide para que cada campo de entrada aparezca en una pàgina separada. Use el marcador de posición {rowIndex} para insertar la numeración automàtica, {rowTitle} o {rowName} para hacer referencia al títol o identificador de la fila y {row.columnid} para incluir el valor de una columna de matriz específica."
  },
  // Properties
  p: {
    title: {
      // "title"
      name: "títol",
      // "Leave it empty, if it is the same as 'Name'"
      title: "Dejarlo vacío, si es lo mismo que 'Name'"
    },
    // "Allow multiple selection"
    multiSelect: "Permitir múltiple selección",
    // "Show image and video captions"
    showLabel: "Mostrar leyenda de imatge",
    // [Auto-translated] "Swap the order of Yes and No"
    swapOrder: "Cambiar el orden de Sí y No",
    // "Value"
    value: "Valor",
    // [Auto-translated] "Tab alignment"
    tabAlign: "Alineación de tabulaciones",
    // [Auto-translated] "File source type"
    sourceType: "Tipo de origen de fitxer",
    // [Auto-translated] "Default camera"
    cameraFacingMode: "Càmera per defecte",
    // [Auto-translated] "Fit to container"
    fitToContainer: "Ajuste al contenedor",
    // [Auto-translated] "Set value expression"
    setValueExpression: "Establecer expressió de valor",
    // "Description"
    description: "Descripció", // Auto-generated string
    // [Auto-translated] "Logo fit"
    logoFit: "Ajuste del logotipo",
    // [Auto-translated] "Pages"
    pages: "Páginas", // Auto-generated string
    // [Auto-translated] "Questions"
    questions: "Preguntas", // Auto-generated string
    // "Triggers"
    triggers: "disparadors",
    // [Auto-translated] "Custom variables"
    calculatedValues: "Variables personalitzades",
    // [Auto-translated] "Survey id"
    surveyId: "ID de la enquesta", // Auto-generated string
    // [Auto-translated] "Survey post id"
    surveyPostId: "ID de publicación de la enquesta", // Auto-generated string
    // [Auto-translated] "Survey show data saving"
    surveyShowDataSaving: "La enquesta muestra el ahorro de datos", // Auto-generated string
    // [Auto-translated] "Question description alignment"
    questionDescriptionLocation: "Alineación de la descripció de la pregunta",
    // [Auto-translated] "Progress bar type"
    progressBarType: "Tipo de barra de progreso", // Auto-generated string
    // [Auto-translated] "Show table of contents (TOC)"
    showTOC: "Mostrar tabla de contenido (TDC)",
    // [Auto-translated] "TOC alignment"
    tocLocation: "Alineación de la tabla de contenido",
    // [Auto-translated] "Question title pattern"
    questionTitlePattern: "Patrón de títol de pregunta", // Auto-generated string
    // [Auto-translated] "Survey width mode"
    widthMode: "Modo de ancho de topografía",
    // [Auto-translated] "Show brand info"
    showBrandInfo: "Mostrar información de la marca", // Auto-generated string
    // [Auto-translated] "Use display values in dynamic texts"
    useDisplayValuesInDynamicTexts: "Usar valors de visualización en textos dinámicos",
    // "Visible if"
    visibleIf: "visible si", // Auto-generated string
    // [Auto-translated] "Default value expression"
    defaultValueExpression: "Expressió de valor per defecte",
    // "Required if"
    requiredIf: "Requerit si", // Auto-generated string
    // [Auto-translated] "Reset value if"
    resetValueIf: "Restablecer valor si",
    // [Auto-translated] "Set value if"
    setValueIf: "Establezca el valor si",
    // "Validation rules"
    validators: "Validadors",
    // [Auto-translated] "Bindings"
    bindings: "Enlaces", // Auto-generated string
    // [Auto-translated] "Render as"
    renderAs: "Renderizar como", // Auto-generated string
    // [Auto-translated] "Attach original items"
    attachData: "Adjuntar elementos originales", // Auto-generated string
    // "Choices"
    choices: "opcions",
    // "Choices by url"
    choicesByUrl: "opcions por URL", // Auto-generated string
    // "Currency"
    currency: "divisa", // Auto-generated string
    // [Auto-translated] "Cell hint"
    cellHint: "Sugerencia de celda", // Auto-generated string
    // [Auto-translated] "Total maximum fraction digits"
    totalMaximumFractionDigits: "Total máximo de fracción de dígitos", // Auto-generated string
    // [Auto-translated] "Total minimum fraction digits"
    totalMinimumFractionDigits: "Total de dígitos de fracción mínima", // Auto-generated string
    // "Columns"
    columns: "columnes", // Auto-generated string
    // [Auto-translated] "Detail elements"
    detailElements: "Elementos de detalle", // Auto-generated string
    // [Auto-translated] "Allow adaptive actions"
    allowAdaptiveActions: "Permitir accions adaptables", // Auto-generated string
    // "Default row value"
    defaultRowValue: "Valor por defecte Fila", // Auto-generated string
    // [Auto-translated] "Auto-expand new row details"
    detailPanelShowOnAdding: "Expandir automáticamente los detalles de las noves files",
    // [Auto-translated] "Choices lazy load enabled"
    choicesLazyLoadEnabled: "Opcions de carga diferida habilitadas", // Auto-generated string
    // [Auto-translated] "Choices lazy load page size"
    choicesLazyLoadPageSize: "Opcions de tamaño de pàgina de carga diferida", // Auto-generated string
    // [Auto-translated] "Input field component"
    inputFieldComponent: "Componente de campo de entrada", // Auto-generated string
    // [Auto-translated] "Item component"
    itemComponent: "Componente de elemento", // Auto-generated string
    // [Auto-translated] "Min"
    min: "Min", // Auto-generated string
    // [Auto-translated] "Max"
    max: "Máximo", // Auto-generated string
    // [Auto-translated] "Min value expression"
    minValueExpression: "Expressió de valor mínimo", // Auto-generated string
    // [Auto-translated] "Max value expression"
    maxValueExpression: "Expressió de valor máximo", // Auto-generated string
    // [Auto-translated] "Step"
    step: "Paso", // Auto-generated string
    // [Auto-translated] "Items for auto-suggest"
    dataList: "Elementos para sugerir automáticamente",
    // "Input field width (in characters)"
    inputSize: "artículos",
    // [Auto-translated] "Item label width"
    itemTitleWidth: "Ancho de la etiqueta del artículo",
    // [Auto-translated] "Input value alignment"
    inputTextAlignment: "Alineación de valors de entrada",
    // [Auto-translated] "Elements"
    elements: "Elementos", // Auto-generated string
    // [Auto-translated] "Content"
    content: "Contenido", // Auto-generated string
    // [Auto-translated] "Navigation title"
    navigationTitle: "Títol de navegación", // Auto-generated string
    // [Auto-translated] "Navigation description"
    navigationDescription: "Descripció de navegación", // Auto-generated string
    // [Auto-translated] "Long tap"
    longTap: "Toque largo", // Auto-generated string
    // [Auto-translated] "Expand input field dynamically"
    autoGrow: "Expandir el campo de entrada dinámicamente",
    // [Auto-translated] "Enable resize handle"
    allowResize: "Habilitar el identificador de cambio de tamaño",
    // [Auto-translated] "Accept carriage return"
    acceptCarriageReturn: "Acceptar devolución de transporte", // Auto-generated string
    // [Auto-translated] "Display mode"
    displayMode: "Modo de visualización",
    // [Auto-translated] "Rate type"
    rateType: "Tipo de tarifa", // Auto-generated string
    // "Label"
    label: "etiqueta", // Auto-generated string
    // [Auto-translated] "Content mode"
    contentMode: "Modo de contenido",
    // [Auto-translated] "Image and thumbnail fit"
    imageFit: "Ajuste de imatge y miniatura",
    // [Auto-translated] "Alt text"
    altText: "Text alternativo",
    // [Auto-translated] "Height"
    height: "Altura", // Auto-generated string
    // [Auto-translated] "Height on smartphones"
    mobileHeight: "Altura en smartphones",
    // [Auto-translated] "Pen color"
    penColor: "Color de la pluma", // Auto-generated string
    // [Auto-translated] "Background color"
    backgroundColor: "Color de fondo",
    // [Auto-translated] "Template elements"
    templateElements: "Elementos de plantilla", // Auto-generated string
    // [Auto-translated] "Operator"
    operator: "Operador", // Auto-generated string
    // [Auto-translated] "Is variable"
    isVariable: "Es variable", // Auto-generated string
    // [Auto-translated] "Run expression"
    runExpression: "Ejecutar expressió", // Auto-generated string
    // [Auto-translated] "Show caption"
    showCaption: "Mostrar pie de foto", // Auto-generated string
    // [Auto-translated] "Icon name"
    iconName: "Nom del icono", // Auto-generated string
    // [Auto-translated] "Icon size"
    iconSize: "Tamaño del icono", // Auto-generated string
    // [Auto-translated] "Precision"
    precision: "Precisión", // Auto-generated string
    // [Auto-translated] "Matrix drag handle area"
    matrixDragHandleArea: "Área del controlador de arrastre de matriz", // Auto-generated string
    // [Auto-translated] "Background image"
    backgroundImage: "Imatge de fondo",
    // [Auto-translated] "Background image fit"
    backgroundImageFit: "Ajuste de imatge de fondo", // Auto-generated string
    // [Auto-translated] "Background image attachment"
    backgroundImageAttachment: "Datos adjuntos de imatge de fondo", // Auto-generated string
    // [Auto-translated] "Background opacity"
    backgroundOpacity: "Opacidad de fondo", // Auto-generated string
    // [Auto-translated] "Enable rank dropdown"
    rankDropdownEnabled: "Activa el desplegable de rang",
    // [Auto-translated] "Allow selective ranking"
    selectToRankEnabled: "Permitir clasificación selectiva",
    // [Auto-translated] "Ranking area alignment"
    selectToRankAreasLayout: "Alineación del área de clasificación",
    // [Auto-translated] "Text to show if all options are selected"
    selectToRankEmptyRankedAreaText: "Text para mostrar si todas las opcions están seleccionadas",
    // [Auto-translated] "Placeholder text for the ranking area"
    selectToRankEmptyUnrankedAreaText: "Text de marcador de posición para el área de clasificación",
    // [Auto-translated] "Allow camera access"
    allowCameraAccess: "Permitir el acceso a la cámara", // Auto-generated string
    // [Auto-translated] "Rating icon color mode"
    scaleColorMode: "Modo de color del icono de clasificación",
    // [Auto-translated] "Smileys color scheme"
    rateColorMode: "Esquema de color de los emoticonos",
    // [Auto-translated] "Copy display value"
    copyDisplayValue: "Copiar valor de visualización", // Auto-generated string
    // [Auto-translated] "Column span"
    effectiveColSpan: "Tramo de columna",
    // [Auto-translated] "Progress bar area width"
    progressBarInheritWidthFrom: "Ancho del área de la barra de progreso",
    // [Auto-translated] "Theme name"
    themeName: "Nom del tema"
  },
  theme: {
    // "Advanced mode"
    advancedMode: "Modo avanzado",
    // "Page"
    pageTitle: "Fuente del títol de la pàgina",
    // "Question box"
    questionTitle: "Fuente del títol de la pregunta",
    // "Input element"
    editorPanel: "Elemento de entrada",
    // [Auto-translated] "Lines"
    lines: "Lineas",
    // [Auto-translated] "Default"
    primaryDefaultColor: "Per defecte",
    // [Auto-translated] "Hover"
    primaryDarkColor: "Cernerse",
    // [Auto-translated] "Selected"
    primaryLightColor: "Seleccionado",
    // "Corner radius"
    cornerRadius: "Radio de esquina",
    // [Auto-translated] "Default background"
    backcolor: "Fondo per defecte",
    // [Auto-translated] "Hover background"
    hovercolor: "Pasar el cursor de fondo",
    // [Auto-translated] "Font color"
    fontColor: "Color de la fuente",
    // [Auto-translated] "Background color"
    backgroundColor: "Color de fondo",
    // [Auto-translated] "Default color"
    primaryForecolor: "Color per defecte",
    // [Auto-translated] "Disabled color"
    primaryForecolorLight: "Color deshabilitat",
    // [Auto-translated] "Darker"
    borderDefault: "Oscuro",
    // [Auto-translated] "Lighter"
    borderLight: "Encendedor",
    // [Auto-translated] "Font family"
    fontFamily: "Familia tipográfica",
    // [Auto-translated] "Regular"
    fontWeightRegular: "Regular",
    // [Auto-translated] "Heavy"
    fontWeightHeavy: "Pesado",
    // [Auto-translated] "Semi-bold"
    fontWeightSemiBold: "Semi-negrita",
    // [Auto-translated] "Bold"
    fontWeightBold: "Audaz",
    // [Auto-translated] "Color"
    color: "Color",
    // [Auto-translated] "Placeholder color"
    placeholderColor: "Color del marcador de posición",
    // [Auto-translated] "Size"
    size: "Tamaño",
    // [Auto-translated] "Line height"
    lineHeight: "Alçada de la línia",
    // [Auto-translated] "Opacity"
    opacity: "Opacidad",
    // [Auto-translated] "X"
    boxShadowX: "X",
    // [Auto-translated] "Y"
    boxShadowY: "Y",
    // [Auto-translated] "Add Shadow Effect"
    boxShadowAddRule: "Agregar efecto de sombra",
    // [Auto-translated] "Blur"
    boxShadowBlur: "Desdibujar",
    // [Auto-translated] "Spread"
    boxShadowSpread: "Propagación",
    // [Auto-translated] "Drop"
    boxShadowDrop: "Soltar",
    // [Auto-translated] "Inner"
    boxShadowInner: "Interior",
    names: {
      // [Auto-translated] "Default"
      default: "Per defecte",
      // [Auto-translated] "Contrast"
      contrast: "Contraste",
      // [Auto-translated] "Borderless"
      borderless: "Sin bordes",
      // [Auto-translated] "Flat"
      flat: "Plano",
      // [Auto-translated] "Plain"
      plain: "Llanura",
      // [Auto-translated] "Soft"
      soft: "Suau",
      // [Auto-translated] "3D"
      threedimensional: ".3D",
      // [Auto-translated] "Monochrome"
      monochrome: "Monocrom"
    },
    colors: {
      // [Auto-translated] "Teal"
      teal: "Cerceta",
      // [Auto-translated] "Blue"
      blue: "Azul",
      // [Auto-translated] "Purple"
      purple: "Morado",
      // [Auto-translated] "Orchid"
      orchid: "Orquídea",
      // [Auto-translated] "Tulip"
      tulip: "Tulipán",
      // [Auto-translated] "Brown"
      brown: "Marrón",
      // [Auto-translated] "Green"
      green: "Verde",
      // [Auto-translated] "Gray"
      gray: "Gris"
    }
  },
  creatortheme: {
    // [Auto-translated] "Primary"
    "--sjs-primary-background-500": "Primario",
    // [Auto-translated] "Secondary"
    "--sjs-secondary-background-500": "Secundario",
    // [Auto-translated] "UI elements"
    userInterfaceBaseUnit: "Elementos de la interfaz de usuario",
    // [Auto-translated] "Font"
    fontScale: "Fuente",
    names: {

    }
  },
  preset: {
    names: {
      // [Auto-translated] "Basic"
      basic: "Bàsic",
      // [Auto-translated] "Advanced"
      advanced: "Avançat",
      // [Auto-translated] "Expert"
      expert: "Expert"
    },
    // [Auto-translated] "Preset applied"
    presetApplied: "Preset aplicat"
  },
  // Results of survey-core/linter, shown in the JSON tab. A message key is composed as
  linter: {
    // [Auto-translated] "Line: {0}. "
    lineNumber: "Línia: {0}.", // {0} 1-based line number, prefixes an entry of the error list
    fixes: {
      "choices/dead-source": {
        // [Auto-translated] "Use the suggested name"
        setName: "Utilitza el nom suggerit"
      },
      "choices/duplicate": {
        // [Auto-translated] "Remove the repeated item"
        removeItem: "Elimina l'element repetit"
      },
      "element/unknown-type": {
        // [Auto-translated] "Use the suggested type"
        setType: "Fes servir el tipus suggerit"
      },
      "expression/unknown-function": {
        // [Auto-translated] "Use the suggested function"
        renameFunction: "Utilitza la funció suggerida"
      },
      "mask/mismatch": {
        // [Auto-translated] "Use the suggested mask"
        setMaskType: "Utilitza la màscara suggerida"
      },
      "name/duplicate": {
        // [Auto-translated] "Give the element a free name"
        renameElement: "Dóna un nom lliure a l'element"
      },
      "name/reserved": {
        // [Auto-translated] "Give the element a free name"
        renameElement: "Dóna un nom lliure a l'element"
      },
      "property/dead": {
        // [Auto-translated] "Remove the property"
        removeKey: "Retira la propietat"
      },
      "property/invalid-value": {
        // [Auto-translated] "Use the nearest allowed value"
        clampToRange: "Utilitza el valor permès més proper",
        // [Auto-translated] "Remove the property"
        removeKey: "Retira la propietat",
        // [Auto-translated] "Use the suggested value"
        useAllowedValue: "Utilitza el valor suggerit"
      },
      "property/not-an-array": {
        // [Auto-translated] "Turn the value into a list"
        wrapInArray: "Converteix el valor en una llista"
      },
      "property/required": {
        // [Auto-translated] "Give the element a name"
        setName: "Dóna un nom a l'element"
      },
      "property/unknown": {
        // [Auto-translated] "Remove the property"
        removeKey: "Retira la propietat",
        // [Auto-translated] "Rename the property"
        renameKey: "Canvi de nom a la propietat"
      },
      "reference/unknown": {
        // [Auto-translated] "Use the suggested name"
        renameReference: "Utilitza el nom suggerit",
        // [Auto-translated] "Use the suggested name"
        setKeyName: "Utilitza el nom suggerit"
      },
      "trigger/unknown-target": {
        // [Auto-translated] "Use the suggested name"
        setName: "Utilitza el nom suggerit"
      },
      "trigger/unknown-type": {
        // [Auto-translated] "Use the suggested type"
        setType: "Fes servir el tipus suggerit"
      },
      "validator/unknown-type": {
        // [Auto-translated] "Use the suggested type"
        setType: "Fes servir el tipus suggerit"
      }
    },
    messages: {
      "expression/syntax": {
        // [Auto-translated] "The expression \"{expression}\" cannot be parsed."
        unparsable: "L'expressió \"{expressió}\" no es pot analitzar."
      },
      "reference/unknown": {
        // [Auto-translated] "\"{name}\" is not found - no question, panel, page, calculated value, or variable with that name exists."
        notFound: "\"{name}\" no es troba: no existeix cap pregunta, panell, pàgina, valor calculat o variable amb aquest nom.",
        // [Auto-translated] "\"{segment}\" is not found in {containerType} \"{root}\" (reference: {name})."
        inContainer: "\"{segment}\" no es troba a {containerType} \"{root}\" (referència: {name}).",
        // [Auto-translated] "\"{segment}\" is not found in the \"{scopePrefix}\" scope (reference: {name})."
        scopedUnknown: "\"{segment}\" no es troba a l'abast \"{scopePrefix}\" (referència: {name}).",
        // [Auto-translated] "The keyName of \"{name}\" names \"{key}\" - \"{name}\" has no {keyNoun} with that name, so duplicate-key validation never runs."
        keyNameNotFound: "El nom clau de \"{name}\" anomena \"{clau}\" - \"{nom}\" no té cap {nom clau} amb aquest nom, així que la validació de claus duplicades mai s'executa.",
        // [Auto-translated] "\"{name}\" is not found."
        functionArgNotFound: "\"{name}\" no s'ha trobat."
      },
      "reference/self": {
        // [Auto-translated] "The {prop} of \"{name}\" references the element itself (reference: {reference})."
        selfReference: "La {prop} de \"{nom}\" fa referència a l'element mateix (referència: {referència})."
      },
      "name/duplicate": {
        // [Auto-translated] "The name \"{name}\" is duplicated."
        elementNames: "El nom \"{name}\" és duplicat.",
        // [Auto-translated] "The calculated value name \"{name}\" is already used by another calculated value."
        calculatedValueNames: "El nom del valor calculat \"{name}\" ja s'utilitza per un altre valor calculat.",
        // [Auto-translated] "The calculated value \"{name}\" shares its name with another element, so one of them shadows the other."
        calculatedValueShadowsElement: "El valor calculat \"{name}\" comparteix el seu nom amb un altre element, així que un d'ells ombra l'altre."
      },
      "name/shadowing": {
        // [Auto-translated] "The {nameKindText} \"{name}\" of this {ownerText} is also the built-in survey variable {{builtIn}} - the survey answers {{name}} first, so this one is unreachable in expressions."
        builtInVariable: "El {nameKindText} \"{name}\" d'aquest {ownerText} també és la variable d'enquesta incorporada {{builtIn}} - l'enquesta respon {{name}} primer, així que aquesta és inabastable en expressions.",
        // [Auto-translated] "The valueName \"{valueName}\" of \"{name}\" shares the value of {otherType} \"{otherName}\", which has no valueName of its own - \"{otherName}\" treats the fields \"{name}\" adds as unknown, and clearIncorrectValues() deletes them. Set its valueName to \"{valueName}\" too."
        valueNameShadowsElement: "El valueName \"{valueName}\" de \"{name}\" comparteix el valor de {otherType} \"{otherName}\", que no té valorName propi - \"{otherName}\" tracta els camps que afegeix \"{name}\" com a desconeguts, i clearIncorrectValues() els elimina. Configura el seu valueName a \"{valueName}\" també.",
        // [Auto-translated] "The row \"{key}\" of matrixdropdown \"{otherName}\" is also {sharedKeyText} \"{name}\" sharing its value - a cell object and a single value cannot both live under one key; the runtime keeps one and deletes the other."
        dropdownRowConflict: "La fila \"{key}\" de matrixdropdown \"{otherName}\" també és {sharedKeyText} \"{name}\" compartint el seu valor: un objecte cel·la i un sol valor no poden viure tots dos sota una mateixa clau; el runtime manté un i elimina l'altre.",
        // [Auto-translated] "The {type} \"{name}\" shares the data key \"{dataKey}\" with {otherType} \"{otherName}\" - it keeps {shapeText} there, while \"{otherName}\" keeps {otherShapeText}; one cannot hold the other's value, so clearIncorrectValues() deletes it."
        valueShapeConflict: "El {tipus} \"{nom}\" comparteix la clau de dades \"{dataKey}\" amb {otherType} \"{otherName}\" - manté {shapeText} allà, mentre que \"{otherName}\" manté {otherShapeText}; un no pot retenir el valor de l'altre, així que clearIncorrectValues() l'elimina.",
        // [Auto-translated] "The data key \"{dataName}\" is also the comment key of \"{base}\" (its data key plus \"{suffix}\") - one write silently overwrites the other."
        commentKeyCollision: "La clau de dades \"{dataName}\" també és la clau de comentari de \"{base}\" (la seva clau de dades més \"{sufix}\") — una escriptura sobreescriu silenciosament l'altra.",
        // [Auto-translated] "The data key \"{dataName}\" is also the totals key of \"{base}\" (its data key plus \"{suffix}\") - one write silently overwrites the other."
        totalKeyCollision: "La clau de dades \"{dataName}\" també és la clau de totals de \"{base}\" (la seva clau de dades més \"{sufix}\") — una escriptura sobreescriu silenciosament l'altra.",
        // [Auto-translated] "The {trigger} trigger sets the variable \"{name}\", which is also the data key of question \"{questionName}\" - the variable answers {{name}} from then on, not the question."
        variableShadowsQuestion: "El trigger {trigger} estableix la variable \"{name}\", que també és la clau de dades de la pregunta \"{questionName}\" - la variable respon {{name}} a partir d'aquell moment, no la pregunta."
      },
      "name/reserved": {
        // [Auto-translated] "The name \"{name}\" is reserved - a member of Object.prototype."
        questionName: "El nom \"{name}\" està reservat: un membre d'Object.prototype.",
        // [Auto-translated] "The valueName \"{valueName}\" of \"{name}\" is reserved - a member of Object.prototype."
        valueName: "El valor \"{valueName}\" de \"{name}\" està reservat - un membre d'Object.prototype.",
        // [Auto-translated] "The column \"{name}\" of \"{matrixName}\" is reserved - a member of Object.prototype."
        columnName: "La columna \"{name}\" de \"{matrixName}\" està reservada - un membre d'Object.prototype.",
        // [Auto-translated] "The item \"{name}\" of \"{questionName}\" is reserved - a member of Object.prototype."
        itemName: "L'element \"{name}\" de \"{questionName}\" està reservat: un membre d'Object.prototype.",
        // [Auto-translated] "The row \"{rowValue}\" of \"{name}\" is reserved - a member of Object.prototype."
        rowValue: "La fila \"{rowValue}\" de \"{name}\" està reservada - un membre d'Object.prototype.",
        // [Auto-translated] "The calculated value \"{name}\" is reserved - a member of Object.prototype."
        calculatedValueName: "El valor calculat \"{name}\" està reservat: un membre d'Object.prototype."
      },
      "element/unknown-type": {
        // [Auto-translated] "\"{name}\" has an unknown type \"{type}\"."
        unknownType: "\"{name}\" té un tipus desconegut \"{type}\".",
        // [Auto-translated] "\"{name}\" has no type - an element without a type is dropped."
        missingType: "\"{name}\" no té tipus: un element sense tipus s'elimina."
      },
      "property/unknown": {
        // [Auto-translated] "\"{key}\" is not a property of {ownerText} ({className})."
        unknownProperty: "\"{clau}\" no és una propietat de {ownerText} ({className})."
      },
      "property/dead": {
        // [Auto-translated] "\"{key}\" of {ownerText} is not serializable - it takes effect on load, and is dropped from the JSON whenever the survey is saved again."
        notSerializable: "\"{key}\" de {ownerText} no és serialitzable: entra en efecte en la càrrega i s'elimina del JSON cada vegada que l'enquesta es torna a desar.",
        // [Auto-translated] "\"{key}\" and \"{aliasKey}\" of {ownerText} are two names of one property - the run time applies them in the order the JSON writes them, so \"{winner}\" wins."
        aliasDuplicate: "\"{key}\" i \"{aliasKey}\" de {ownerText} són dos noms d'una propietat: el temps d'execució els aplica en l'ordre en què el JSON els escriu, així que \"{winner}\" guanya.",
        // [Auto-translated] "\"{key}\" is set on \"{name}\", but inputType \"{inputType}\" has no bounds - the run time ignores it."
        inertMinMax: "\"{clau}\" està posat a \"{name}\", però inputType \"{inputType}\" no té límits: el temps d'execució l'ignora."
      },
      "property/invalid-value": {
        // [Auto-translated] "The {key} of {ownerText} is {valueText} - not one of the allowed values ({allowedText})."
        notInChoices: "La {clau} de {ownerText} és {valueText} - no és un dels valors permesos ({allowedText}).",
        // [Auto-translated] "The {key} of {ownerText} is {value}, outside its allowed range {rangeText}."
        outOfRange: "La {clau} de {ownerText} és {value}, fora del seu rang permès {rangeText}.",
        // [Auto-translated] "The valueName \"{valueName}\" of \"{name}\" contains a \".\" - expressions read {{valueName}} as a path into \"{rootKey}\", so the data key itself can never be addressed."
        valueNameDotted: "El valueName \"{valueName}\" de \"{name}\" conté una expressió \".\" - - llegeix {{valueName}} com un camí cap a \"{rootKey}\", de manera que la clau de dades en si mai no es pot adreçar."
      },
      "property/required": {
        // [Auto-translated] "{ownerText} has no \"{key}\" - the property is required for a {className}."
        missing: "{ownerText} no té cap \"{clau}\" - la propietat és necessària per a un {className}.",
        // [Auto-translated] "The name of the {className} is {valueText}, not a string - the survey cannot load it."
        notAString: "El nom de la {className} és {valueText}, no una cadena — l'enquesta no la pot carregar."
      },
      "property/not-an-array": {
        // [Auto-translated] "The \"{key}\" of {ownerText} is not an array - the property holds a list, and the run time wraps the value into a one-item array."
        notAnArray: "La \"{clau}\" de {ownerText} no és un array: la propietat conté una llista, i el temps d'execució embolica el valor en un array d'un sol element."
      },
      "variable/collision": {
        // [Auto-translated] "The variable definition declares \"{variable}\", which is also the data key of question \"{name}\" - setting the variable deletes the answer stored under that key, and {{name}} answers the host value from then on."
        questionShadowed: "La definició de la variable declara \"{variable}\", que també és la clau de dades de la pregunta \"{name}\" — establir la variable elimina la resposta emmagatzemada sota aquesta clau, i {{name}} respon al valor host a partir d'aquell moment.",
        // [Auto-translated] "The variable definition declares \"{variable}\", which is also the name of calculated value \"{name}\" - both write the same slot, and whichever runs last wins."
        calculatedValueShadowed: "La definició de la variable declara \"{variable}\", que també és el nom del valor calculat \"{name}\" — tots dos escriuen la mateixa ranura i guanya l'últim que s'executi."
      },
      "variable/preset": {
        // [Auto-translated] "variablePresets.definition is not a survey JSON object, so no variable is declared and no preset value can be checked."
        definitionNotAnObject: "variablePresets.definition no és un objecte JSON d'enquesta, així que no es declara cap variable i no es pot comprovar cap valor predefinit.",
        // [Auto-translated] "variablePresets.presets is not an array, so no preset is declared."
        presetsNotAnArray: "variablePresets.presets no és un array, així que no es declara cap preset.",
        // [Auto-translated] "Preset #{index} is not an object."
        presetNotAnObject: "El preset #{index} no és un objecte.",
        // [Auto-translated] "Preset #{index} has no name, so nothing can reference it."
        presetNameMissing: "El preset #{index} no té nom, així que res no el pot referenciar.",
        // [Auto-translated] "Preset \"{preset}\" carries no variables object, so it sets nothing."
        presetVariablesNotAnObject: "El preset \"{preset}\" no porta cap objecte de variables, així que no estableix res.",
        // [Auto-translated] "Preset \"{preset}\" is declared twice - a lookup by that name answers with the first one."
        duplicateName: "El preset \"{preset}\" es declara dues vegades: una cerca amb aquest nom respon amb la primera.",
        // [Auto-translated] "Preset \"{preset}\" sets \"{variable}\", which the variable definition does not declare."
        unknownVariable: "El preset \"{preset}\" estableix \"{variable}\", que la definició de variable no declara.",
        // [Auto-translated] "Preset \"{preset}\" sets \"{variable}\" to a value the variable definition rejects: {errors}"
        invalidValue: "El preset \"{preset}\" estableix \"{variable}\" a un valor que la definició de la variable rebutja: {errors}"
      },
      "expression/unknown-function": {
        // [Auto-translated] "The function \"{functionName}\" is not registered."
        notRegistered: "La funció \"{functionName}\" no està registrada."
      },
      "cycle/calculated-value": {
        // [Auto-translated] "The calculated value \"{names}\" references itself in its own expression."
        self: "El valor calculat \"{name}\" es refereix a si mateix en la seva pròpia expressió.",
        // [Auto-translated] "Calculated values {names} depend on each other."
        loop: "Els valors calculats {noms} depenen els uns dels altres."
      },
      "cycle/trigger": {
        // [Auto-translated] "The trigger reacts to the value it sets itself (\"{setToName}\")."
        self: "El disparador reacciona al valor que s'assigna (\"{setToName}\").",
        // [Auto-translated] "Triggers form a loop through the values they set: {setRoots}."
        loop: "Els triggers formen un bucle a través dels valors que estableixen: {setRoots}."
      },
      "cycle/value-write": {
        // [Auto-translated] "The {label} computes the value it writes from that value itself - each run starts from the previous result, so the value depends on how many times it runs."
        self: "El {label} calcula el valor que escriu a partir d'aquest valor: cada execució comença amb el resultat anterior, així que el valor depèn de quantes vegades s'executi.",
        // [Auto-translated] "The {label} only copies the value it writes, so it never sets a value."
        copiesItself: "El {label} només copia el valor que escriu, així que mai no estableix cap valor.",
        // [Auto-translated] "Values are written in a loop: {chain}. Each write reruns the expressions that read it, so the final values depend on the order the questions are answered in."
        loop: "Els valors s'escriuen en un bucle: {cadena}. Cada escriptura repeteix les expressions que la llegeixen, així que els valors finals depenen de l'ordre en què es responen les preguntes."
      },
      "expression/unknown-choice": {
        // [Auto-translated] "The condition compares \"{name}\" to {values} - not among its choices. Available: {available}."
        notAmongChoices: "La condició compara \"{name}\" amb {valors} - no entre les seves opcions. Disponible: {disponible}.",
        // [Auto-translated] "The condition compares \"{name}\" to {values} - no choice value contains it. Available: {available}."
        noChoiceContains: "La condició compara \"{name}\" amb {valors} - cap valor d'elecció el conté. Disponible: {disponible}."
      },
      "expression/type-mismatch": {
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" ({questionType}) has no value to compare."
        "no-value": "La condició aplica \"{operator}\" a \"{name}\": \"{recordName}\" ({questionType}) no té valor per comparar.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" holds {valueShapeText} - ordering and arithmetic operators do not apply to it."
        "non-scalar": "La condició aplica \"{operator}\" a \"{name}\": \"{recordName}\" conté {valueShapeText} - els operadors d'ordenació i aritmètica no s'hi apliquen.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is a boolean question - ordering operators do not apply to it."
        "boolean-ordering": "La condició aplica \"{operator}\" a \"{name}\": \"{recordName}\" és una qüestió booleana: els operadors d'ordre no s'hi apliquen.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is a text question - its value is a string, so numeric comparison relies on implicit conversion."
        "text-ordering": "La condició aplica \"{operator}\" a \"{name}\": \"{recordName}\" és una pregunta de text — el seu valor és una cadena, així que la comparació numèrica depèn de la conversió implícita.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" holds a date string - comparing it to the number {constValue} cannot hold."
        "date-vs-number": "La condició aplica \"{operator}\" a \"{name}\": \"{recordName}\" conté una cadena de dates - comparar-la amb el nombre {constValue} no pot ser vàlid.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is numeric - comparing it to the string \"{constValue}\" cannot hold."
        "number-vs-string": "La condició aplica \"{operator}\" a \"{name}\": \"{recordName}\" és numèrica: comparar-la amb la cadena \"{constValue}\" no pot ser vàlida.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" holds an array of selected values, so \"=\" compares the whole array."
        "array-vs-scalar": "La condició aplica \"{operator}\" a \"{name}\": \"{recordName}\" conté una matriu de valors seleccionats, així que \"=\" compara tota la matriu.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is a boolean question - comparing it to {constValue} cannot hold."
        "boolean-vs-const": "La condició aplica \"{operator}\" a \"{name}\": \"{recordName}\" és una pregunta booleana — comparar-la amb {constValue} no pot ser vàlida."
      },
      "expression/contradiction": {
        // [Auto-translated] "The {prop} \"{expression}\" is always false, so \"{name}\" is never shown."
        alwaysFalse: "El {prop} \"{expressió}\" sempre és fals, així que \"{name}\" mai es mostra.",
        // [Auto-translated] "The {prop} \"{expression}\" never holds, because {facts}."
        alwaysFalseViaConstants: "La {prop} \"{expressió}\" mai no es compleix, perquè {fets}.",
        // [Auto-translated] "The {prop} \"{expression}\" never holds - no allowed value satisfies it: {facts}."
        outOfRange: "La {prop} \"{expressió}\" mai no es compleix — cap valor permès la satisfà: {fets}.",
        // [Auto-translated] "The {prop} \"{expression}\" contradicts itself: {facts}."
        unsatisfiable: "El {prop} \"{expressió}\" es contradiu: {fets}."
      },
      "expression/meaningless-condition": {
        // [Auto-translated] "The {prop} \"{expression}\" is always true, so it decides nothing."
        alwaysTrue: "La {prop} \"{expressió}\" sempre és certa, així que no decideix res.",
        // [Auto-translated] "The {prop} \"{expression}\" is arithmetic, not a comparison, so it never gives a yes or no."
        notABoolean: "El {prop} \"{{expressió}\" és aritmètic, no una comparació, així que mai dona un sí o un no.",
        // [Auto-translated] "Part of the {prop} \"{expression}\" has a result that is known upfront."
        meaninglessFragment: "Part de la {prop} \"{expressió}\" té un resultat que es coneix d'entrada.",
        // [Auto-translated] "The {prop} \"{expression}\" always holds, because {facts} - it decides nothing."
        alwaysTrueViaConstants: "El {prop} \"{expressió}\" sempre es compleix, perquè {facts} - no decideix res."
      },
      "expression/no-reference": {
        // [Auto-translated] "The {prop} \"{expression}\" does not read any question or variable."
        noReference: "El {prop} \"{expressió}\" no llegeix cap pregunta ni variable."
      },
      "value/not-a-choice": {
        // [Auto-translated] "The default value of \"{name}\" is {valuesText}, which it can never hold. Allowed: {availableText}."
        defaultValue: "El valor per defecte de \"{name}\" és {valuesText}, que mai podrà mantenir. Permès: {availableText}.",
        // [Auto-translated] "The correct answer of \"{name}\" is {valuesText}, which it can never hold. Allowed: {availableText}."
        correctAnswer: "La resposta correcta de \"{name}\" és {valuesText}, que mai no podrà ser complerta. Permès: {availableText}.",
        // [Auto-translated] "The trigger sets \"{name}\" to {valuesText}, which it can never hold. Allowed: {availableText}."
        triggerSetValue: "El disparador estableix \"{name}\" a {valuesText}, que mai podrà mantenir. Permès: {availableText}.",
        // [Auto-translated] "The default row value sets \"{name}\" to {valuesText}, which it can never hold. Allowed: {availableText}."
        defaultRowValue: "El valor de la fila per defecte estableix \"{name}\" com {valuesText}, que mai podrà mantenir. Permès: {availableText}.",
        // [Auto-translated] "The default panel value sets \"{name}\" to {valuesText}, which it can never hold. Allowed: {availableText}."
        defaultPanelValue: "El valor per defecte del panell estableix \"{name}\" com {valuesText}, que mai podrà mantenir. Permès: {availableText}.",
        // [Auto-translated] "The {prop} of \"{name}\" names \"{key}\" - no such row. Available: {availableText}."
        unknownRowKey: "El {prop} de \"{name}\" anomena \"{key}\" - no hi ha aquesta fila. Disponible: {availableText}.",
        // [Auto-translated] "The {prop} of \"{name}\" names \"{key}\" - no such column. Available: {availableText}."
        unknownColumnKey: "El {prop} de \"{name}\" anomena \"{clau}\" - no hi ha columna d'aquest tipus. Disponible: {availableText}.",
        // [Auto-translated] "The {prop} of \"{name}\" names \"{key}\" - no such template question. Available: {availableText}."
        unknownQuestionKey: "El {prop} de \"{name}\" anomena \"{clau}\" - no hi ha aquesta pregunta de plantilla. Disponible: {availableText}.",
        // [Auto-translated] "The copyvalue trigger copies \"{fromName}\" into \"{setToName}\", but \"{fromName}\" holds {sourceShapeText} and \"{setToName}\" holds {targetShapeText}."
        copyValueShape: "El trigger copyvalue copia \"{fromName}\" en \"{setToName}\", però \"{fromName}\" conté {sourceShapeText} i \"{setToName}\" conté {targetShapeText}.",
        // [Auto-translated] "The copyvalue trigger copies \"{fromName}\" into \"{setToName}\", but no value of \"{fromName}\" is among the values \"{setToName}\" can hold. Allowed: {availableText}."
        copyValueNoOverlap: "El trigger copyvalue copia \"{fromName}\" en \"{setToName}\", però cap valor de \"{fromName}\" es troba entre els valors que \"{setToName}\" pot tenir. Permès: {availableText}."
      },
      "choices/dead-source": {
        // [Auto-translated] "\"{name}\" copies its choices from \"{source}\", but no question with that name exists."
        missing: "\"{name}\" copia les seves opcions de \"{source}\", però no hi ha cap dubte sobre aquest nom.",
        // [Auto-translated] "\"{name}\" copies its choices from itself."
        self: "\"{name}\" copia les seves eleccions d'ell mateix.",
        // [Auto-translated] "\"{name}\" copies its choices from \"{source}\" ({sourceType}), which provides neither choices nor an array of values."
        "not-a-source": "\"{name}\" copia les seves opcions de \"{source}\" ({sourceType}), que no proporciona ni eleccions ni un array de valors.",
        // [Auto-translated] "\"{name}\" reads {prop} \"{field}\" from \"{source}\", but {sourceType} \"{source}\" has no such {fieldNoun}."
        "missing-field": "\"{name}\" llegeix {prop} \"{field}\" de \"{source}\", però {sourceType} \"{source}\" no té aquest {fieldNoun}."
      },
      "choices/duplicate": {
        // [Auto-translated] "Another item of the {prop} of \"{name}\" already has the value {valueText} - the run time keeps both items."
        duplicateValue: "Un altre element del {prop} de \"{name}\" ja té el valor {valueText} - el temps d'execució manté ambdós elements.",
        // [Auto-translated] "The choices of \"{name}\" contain {valueText} while {toggleProp} is on - it collides with the built-in {specialItemText} item."
        specialItemCollision: "Les opcions de \"{name}\" contenen {valueText} mentre {toggleProp} està activat - col·lideix amb l'element integrat {specialItemText}."
      },
      "trigger/unknown-target": {
        // [Auto-translated] "The {trigger} trigger targets page \"{name}\", which does not exist."
        pageNotFound: "El trigger {trigger} apunta a la pàgina \"{name}\", que no existeix.",
        // [Auto-translated] "The {trigger} trigger targets \"{name}\", but {containerType} \"{root}\" has no {segmentNoun} \"{segment}\"."
        segmentNotFound: "El trigger {trigger} té com a objectiu \"{name}\", però {containerType} \"{root}\" no té {segmentNoun} \"{segment}\".",
        // [Auto-translated] "The {trigger} trigger {verb} \"{name}\", but no {kindText} with that name exists."
        rootNotFound: "El {trigger} desencadena {verb} \"{nom}\", però no existeix cap {kindText} amb aquest nom."
      },
      "trigger/unknown-type": {
        // [Auto-translated] "The trigger type \"{type}\" is not known."
        unknownType: "El tipus de disparador \"{type}\" no es coneix.",
        // [Auto-translated] "The trigger has no type."
        noType: "El disparador no té tipus."
      },
      "validator/unknown-type": {
        // [Auto-translated] "The validator type \"{type}\" of \"{name}\" is not known."
        unknownType: "El tipus de validador \"{type}\" de \"{name}\" no és conegut.",
        // [Auto-translated] "A validator of \"{name}\" has no type."
        noType: "Un validador de \"{name}\" no té tipus."
      },
      "validator/dead": {
        // [Auto-translated] "The {validatorType} validator of \"{name}\" {effectText}: {causeText} ({questionType})."
        wrongValueShape: "El {validatorType} validador de \"{name}\" {effectText}: {causeText} ({questionType}).",
        // [Auto-translated] "The {validatorType} validator of \"{name}\" requires at least {min} and at most {max} - no answer satisfies it."
        minAboveMax: "El {validatorType} validador de \"{name}\" requereix almenys {min} i com a màxim {max} - cap resposta el satisfà.",
        // [Auto-translated] "The answercount validator of \"{name}\" requires at least {minCount} answers, above the {selectable} choices that can be selected together."
        minCountAboveChoices: "El validador de recompte de respostes de \"{name}\" requereix almenys {minCount} respostes, per sobre de les opcions {seleccionables} que es poden seleccionar juntes.",
        // [Auto-translated] "The regex validator of \"{name}\" has a pattern the engine rejects: {error}."
        invalidRegex: "El validador regex de \"{name}\" té un patró que el motor rebutja: {error}.",
        // [Auto-translated] "The expression validator of \"{name}\" has no expression, so it always passes."
        emptyExpression: "El validador d'expressió de \"{name}\" no té expressió, així que sempre passa."
      },
      "element/count-contradiction": {
        // [Auto-translated] "The {minProp} of \"{name}\" is {min}, above its {maxProp} of {max} - the run time silently adjusts one of them."
        minAboveMax: "El {minProp} de \"{name}\" és {min}, per sobre del seu {maxProp} de {max} - el temps d'execució ajusta silenciosament un d'ells.",
        // [Auto-translated] "The {countProp} of \"{name}\" is {count}, {direction} its {boundProp} of {bound} - the run time clamps it."
        countOutOfBounds: "El {countProp} de \"{name}\" és {count}, {direction} el seu {boundProp} de {bound} - el temps d'execució el limita.",
        // [Auto-translated] "The {stepProp} of \"{name}\" is {step}, but the range it steps through ({minProp}..{maxProp}) spans only {range} - the run time clamps it."
        stepAboveRange: "El {stepProp} de \"{name}\" és {step}, però el rang pel qual passa ({minProp}.. {maxProp}) només abasta {rang} - el temps d'execució el limita.",
        // [Auto-translated] "The minSelectedChoices of \"{name}\" is {min}, above the {selectable} choices that can be selected together - the question can never be answered."
        minAboveChoicesCount: "El minSelectedChoices de \"{name}\" és {min}, per sobre de les {seleccionables} opcions que es poden seleccionar juntes — la pregunta mai no es pot respondre."
      },
      "element/never-visible": {
        // [Auto-translated] "\"{name}\" can never become visible: its visibleIf reads {reads}, which {deadClause}, so the condition never holds."
        dependsOnDeadValue: "\"{name}\" mai pot esdevenir visible: és visible Si llegeix {reads}, que {deadClause}, així que la condició mai no es compleix."
      },
      "mask/mismatch": {
        // [Auto-translated] "The maskType \"{maskType}\" of \"{name}\" is not a known mask - the run time falls back to no mask at all."
        unknownMaskType: "El maskType \"{maskType}\" de \"{name}\" no és una màscara coneguda: el temps d'execució torna a no tenir màscara en absolut.",
        // [Auto-translated] "The maskSettings of \"{name}\" set \"{key}\", which is not a property of the \"{maskType}\" mask - the run time drops it silently."
        unknownSettingsKey: "Les configuracions maskSettings de \"{name}\" estableixen \"{key}\", que no és una propietat de la màscara \"{masType}\" — el temps d'execució la perd silenciosament.",
        // [Auto-translated] "The maskSettings of \"{name}\" are set without a maskType - the run time keeps only \"saveMaskedValue\" and drops the rest."
        settingsWithoutMask: "Les configuracions maskSettings de \"{name}\" s'estableixen sense un maskType — el temps d'execució només manté \"saveMaskedValue\" i elimina la resta.",
        // [Auto-translated] "The {maskType} mask of \"{name}\" applies to no input: inputType \"{inputType}\" is masked only for text and tel."
        maskInertForInputType: "La màscara {maskType} de \"{name}\" no s'aplica a cap entrada: inputType \"{inputType}\" només està emmascarada per a text i tel.",
        // [Auto-translated] "The datetime mask of \"{name}\" sets min/max without a pattern - the bounds apply to the pattern's date parts, so without one they do nothing."
        minMaxWithoutPattern: "La màscara de data-hora de \"{name}\" estableix el mínim/màxim sense patró: els límits s'apliquen a les parts de data del patró, així que sense un no fan res.",
        // [Auto-translated] "The {maskType} mask of \"{name}\" allows at least {min} and at most {max} - no value satisfies it."
        minAboveMax: "La màscara {maskType} de \"{name}\" permet almenys {min} i com a màxim {max} - cap valor la satisfà."
      },
      "page/empty": {
        // [Auto-translated] "The dynamic panel \"{name}\" has an empty template - its panels have nothing to render."
        emptyTemplate: "El panell dinàmic \"{name}\" té una plantilla buida: els seus panells no tenen res per renderitzar.",
        // [Auto-translated] "The {kindText} \"{name}\" has no elements."
        noElements: "El {kindText} \"{name}\" no té elements.",
        // [Auto-translated] "The {kindText} \"{name}\" has no elements that can ever render - every element is hidden, guarded by a condition that never holds, or empty."
        noRenderableElements: "El {kindText} \"{name}\" no té elements que mai es puguin renderitzar: cada element està amagat, protegit per una condició que mai no es compleix, o buit.",
        // [Auto-translated] "The detail elements of \"{name}\" are never shown: its detailPanelMode is \"none\", which is the default."
        detailElementsHidden: "Els elements de detall de \"{name}\" mai no es mostren: el seu detallPanelMode és \"cap\", que és el valor per defecte."
      }
    },
    // Clauses appended to a base message, in this order
    suffixes: {
      // [Auto-translated] "Position: {0}."
      atPosition: "Posició: {0}.", // {0} character offset
      // [Auto-translated] "It was built from the legacy name, operator and value properties of the trigger."
      fromLegacyTrigger: "Es va construir a partir de les propietats antigues del nom, operador i valor del disparador.",
      // [Auto-translated] "Inside: {0}."
      inScope: "A dins: {0}.", // {0} name of the namespace
      // [Auto-translated] "Did you mean \"{0}\"?"
      didYouMean: "Volies dir \"{0}\"?",
      // [Auto-translated] "If it is a custom component, pass its definition to the linter to enable full analysis."
      customComponentHint: "Si és un component personalitzat, passa la seva definició al linter per permetre una anàlisi completa.",
      // [Auto-translated] "Register the function before linting, or list it in the linter options."
      registerFunctionHint: "Registra la funció abans de fer linting, o posa-la a les opcions de linter.",
      // [Auto-translated] "A misspelled type is silently dropped at run time, and a custom trigger is not covered by the target and cycle checks."
      triggerTypeDroppedHint: "Un tipus mal escrit es deixa caure silenciosament en temps d'execució, i un disparador personalitzat no està cobert per les comprovacions de l'objectiu i del cicle.",
      // [Auto-translated] "If it is a variable set at run time, list it in the linter options."
      knownVariablesHint: "Si és una variable establerta en temps d'execució, llista-la a les opcions de linter.",
      // [Auto-translated] "The loop may be unreachable if the trigger conditions never hold together - verify the expressions."
      loopMayBeUnreachable: "El bucle pot ser inabastable si les condicions de disparador mai no es mantenen unides — verifica les expressions.",
      // [Auto-translated] "A defaultValueExpression applies only until its question is answered."
      defaultValueExpressionNote: "Un defaultValueExpression s'aplica només fins que la seva pregunta sigui resposta.",
      // [Auto-translated] "In expression: {0}"
      inExpression: "En expressió: {0}", // {0} the expression the defect was found in
      // [Auto-translated] "Referenced in bindings."
      inBindings: "Referenciat en enquadernacions.",
      // [Auto-translated] "Referenced in the choicesByUrl {0}."
      inChoicesByUrl: "Referenciat a la {0} choicesByUrl.", // {0} the url or the path property
      // [Auto-translated] "Referenced in the \"{0}\" text."
      inText: "Referenciat al text \"{0}\".", // {0} the localizable property the text belongs to
      // [Auto-translated] "{0}() reads that name from every entry of {1} \"{2}\"."
      functionArgInContainer: "{0} () llegeix aquest nom de cada entrada de {1} \"{2}\".",
      // [Auto-translated] "The {0}() argument names no question, panel or page."
      functionArgStandalone: "L'argument {0}() no anomena cap pregunta, vinyeta ni pàgina.",
      // [Auto-translated] "The deserializer drops a key it does not know."
      deserializerDropsKey: "El desserialitzador deixa caure una clau que no coneix.",
      // [Auto-translated] "The deserializer drops a validator it cannot resolve, so nothing validates."
      validatorDroppedHint: "El desserialitzador deixa caure un validador que no pot resoldre, així que res no valida.",
      // [Auto-translated] "The inputType is \"{0}\"."
      validatorInputType: "L'inputType és \"{0}\".",
      // [Auto-translated] "It is the data key of \"{0}\"."
      dataKeyOwner: "És la clau de dades de \"{0}\"." // {0} the element that answers under it
    },
    // The facts a contradiction rests on. {ref} is a reference as an expression writes it,
    facts: {
      // [Auto-translated] ", "
      separator: ",",
      // [Auto-translated] " and "
      and: "i",
      // [Auto-translated] "{ref} is always {value}"
      constant: "{ref} és sempre {valor}",
      // [Auto-translated] "{ref} is {bounds}"
      range: "{ref} és {bounds}",
      // [Auto-translated] "at least {0}"
      atLeast: "Almenys {0}",
      // [Auto-translated] "at most {0}"
      atMost: "com a molt {0}",
      conflict: {
        // [Auto-translated] "{ref} cannot be both {values}"
        equalValues: "{ref} no pot ser ambdós {valors}",
        // [Auto-translated] "{ref} cannot be {value} and not be it"
        equalAndNotEqual: "{ref} no pot ser {value} i no ser",
        // [Auto-translated] "{ref} cannot be empty and be {value}"
        emptyAndValue: "{ref} no pot ser buit i ser {value}",
        // [Auto-translated] "{ref} cannot be empty and not empty"
        emptyAndNotEmpty: "{ref} no pot ser buit ni buit",
        // [Auto-translated] "{ref} cannot be above {min} and below {max}"
        impossibleBounds: "{ref} no pot estar per sobre de {min} i per sota de {max}",
        // [Auto-translated] "{ref} is asked to be one of no value at all"
        emptySet: "{ref} es demana que sigui un de no tenir cap valor"
      }
    },
    // Scope hints of reference/unknown. {0} is the expression variable the hint is about.
    hints: {
      // [Auto-translated] "\"{0}.\" references are only available inside a matrix cell or a matrix detail panel."
      rowScopePrefix: "Les referències \"{0}.\" només estan disponibles dins d'una cel·la de matriu o d'un panell de detall de matriu.",
      // [Auto-translated] "\"{0}\" is only available inside a matrix cell or a matrix detail panel."
      rowScopeStandalone: "\"{0}\" només està disponible dins d'una cel·la matricial o d'un panell de detall matricial.",
      // [Auto-translated] "\"{0}.\" references are only available inside a dynamic panel or a panel container."
      panelScopePrefix: "Les referències \"{0}.\" només estan disponibles dins d'un panell dinàmic o d'un contenidor de panell.",
      // [Auto-translated] "\"{0}.\" references are only available inside a dynamic panel."
      panelSiblingPrefix: "Les referències \"{0}.\" només estan disponibles dins d'un panell dinàmic.",
      // [Auto-translated] "\"{0}\" is only available inside a dynamic panel."
      panelStandalone: "\"{0}\" només està disponible dins d'un panell dinàmic.",
      // [Auto-translated] "\"{0}\" is only available inside choice, row and column conditions."
      itemScope: "\"{0}\" només està disponible dins de les condicions de elecció, fila i columna.",
      // [Auto-translated] "\"{0}.\" references are only available inside a composite question."
      compositeScopePrefix: "\"{0}.\" referències només estan disponibles dins d'una pregunta composta.",
      // [Auto-translated] "\"{0}\" is not available inside an inArray filter, which runs against the item and then the survey."
      inArrayFilterScope: "\"{0}\" no està disponible dins d'un filtre inArray, que s'executa contra l'element i després contra l'enquesta.",
      // [Auto-translated] "\"{0}\" is a column of this matrix - reference it with the row prefix."
      matrixColumn: "\"{0}\" és una columna d'aquesta matriu: referencia-la amb el prefix de la fila.",
      // [Auto-translated] "\"{0}\" is a question of this dynamic panel - reference it with the panel prefix."
      panelQuestion: "\"{0}\" és una qüestió d'aquest panell dinàmic: refereix-lo amb el prefix del panell."
    },
    // Prose the linter reports as a "suggestion" instead of an identifier
    suggestions: {
      // [Auto-translated] "Set inputType: \"number\" on \"{0}\" if it collects numbers."
      setNumberInputType: "Configura inputType: \"number\" sobre \"{0}\" si recull números.",
      // [Auto-translated] "Use \"contains\" or \"anyof\" for multi-select values."
      useContainsOrAnyof: "Utilitza \"contains\" o \"anyof\" per als valors de selecció múltiple."
    },
    // Terms the linter splices into a message as a raw code identifier
    terms: {
      containerKind: {
        // [Auto-translated] "page"
        page: "pàgina",
        // [Auto-translated] "panel"
        panel: "Panell"
      },
      // which of the three name properties shadows a built-in variable
      nameKind: {
        // [Auto-translated] "name"
        name: "Nom",
        // [Auto-translated] "valueName"
        valueName: "valueName",
        // [Auto-translated] "name"
        calculatedValue: "Nom"
      },
      // the owner of a shadowed name, when the finding carries no element type
      nameOwner: {
        // [Auto-translated] "calculated value"
        calculatedValue: "Valor calculat",
        // [Auto-translated] "element"
        default: "element"
      },
      // the owner of a property, when the JSON gives it no name of its own
      owner: {
        // [Auto-translated] "the survey"
        survey: "L'enquesta",
        // [Auto-translated] "the {0}"
        className: "el {0}"
      },
      specialItem: {
        // [Auto-translated] "Other"
        other: "Altres",
        // [Auto-translated] "None"
        none: "Cap",
        // [Auto-translated] "Refuse to answer"
        refuse: "Negar-se a respondre",
        // [Auto-translated] "Don't know"
        dontknow: "No ho sé"
      },
      deadValidatorEffect: {
        // [Auto-translated] "never fires"
        neverFires: "mai dispara",
        // [Auto-translated] "rejects every answer"
        rejectsEveryAnswer: "rebutja totes les respostes",
        // [Auto-translated] "cannot validate"
        default: "no es pot validar"
      },
      // what the answer's shape does to the validator
      deadValidatorCause: {
        // [Auto-translated] "the question holds no answer to validate"
        noAnswer: "La pregunta no té resposta per validar",
        // [Auto-translated] "a length is read off a text value, and this answer has none"
        textLength: "una longitud es llegeix d'un valor de text, i aquesta resposta no en té cap",
        // [Auto-translated] "the answer is not a number and never can be"
        notANumber: "La resposta no és un número i mai no podrà ser-ho",
        // [Auto-translated] "a number never matches an e-mail address"
        numberVsEmail: "Un número mai coincideix amb una adreça de correu electrònic",
        // [Auto-translated] "the answer is not a list of values"
        notAList: "La resposta no és una llista de valors",
        // [Auto-translated] "the answer is not a value it can check"
        default: "La resposta no és un valor que pugui comprovar"
      },
      valueShape: {
        // [Auto-translated] "an array"
        array: "una matriu",
        // [Auto-translated] "an object"
        object: "un objecte"
      },
      dropdownRowSharer: {
        // [Auto-translated] "a row of matrix"
        matrix: "una fila de matrius",
        // [Auto-translated] "an item of multipletext"
        multipletext: "un element de múltiples textos",
        // [Auto-translated] "a row or item of a question"
        default: "una fila o element d'una pregunta"
      },
      sharedValueShape: {
        // [Auto-translated] "an array of objects"
        records: "una matriu d'objectes",
        // [Auto-translated] "an object"
        object: "un objecte",
        // [Auto-translated] "a plain value"
        plain: "un valor pla",
        // [Auto-translated] "a value"
        default: "un valor"
      },
      // the shapes the two ends of a copyvalue trigger hold
      copyShape: {
        // [Auto-translated] "an array of selected values"
        array: "un array de valors seleccionats",
        // [Auto-translated] "a single value"
        scalar: "un valor únic",
        // [Auto-translated] "a value"
        default: "un valor"
      },
      // whether a row/panel count falls below its minimum or above its maximum
      countDirection: {
        // [Auto-translated] "below"
        below: "a continuació",
        // [Auto-translated] "above"
        above: "a dalt"
      },
      // the verb of element/never-visible, by the number of questions the condition reads
      deadValueClause: {
        // [Auto-translated] "is never visible and never receives a value"
        one: "mai no és visible i mai rep un valor",
        // [Auto-translated] "are never visible and never receive a value"
        many: "mai no són visibles i mai reben un valor"
      },
      targetKind: {
        // [Auto-translated] "question"
        question: "pregunta",
        // [Auto-translated] "question or variable"
        questionvalue: "pregunta o variable",
        // [Auto-translated] "page"
        page: "pàgina"
      },
      triggerVerb: {
        // [Auto-translated] "reads"
        fromName: "Llegeix",
        // [Auto-translated] "navigates to"
        gotoName: "navega cap a",
        // [Auto-translated] "sets"
        default: "Conjunts"
      },
      // no "operator" table on purpose: an operator stays the identifier the JSON spells,
      sourceField: {
        // [Auto-translated] "template question"
        paneldynamic: "Pregunta sobre la plantilla",
        // [Auto-translated] "column"
        default: "Columna"
      },
      // the noun for the container level an unknown trigger-target segment belongs to
      segmentNoun: {
        // [Auto-translated] "template question"
        paneldynamic: "Pregunta sobre la plantilla",
        // [Auto-translated] "column"
        matrixdynamic: "Columna",
        // [Auto-translated] "item"
        multipletext: "Punt",
        // [Auto-translated] "row"
        matrix: "Fila",
        // [Auto-translated] "row"
        matrixdropdownRow: "Fila",
        // [Auto-translated] "column"
        matrixdropdownColumn: "Columna",
        // [Auto-translated] "field"
        default: "Camp"
      }
    }
  },
  // Localized default JSON for new questions (see settings.toolbox.defaultJSON)
  defaultJson: {
    choices: [
      {
        value: "item1",
        // "Item 1"
        text: "Artículo 1"
      },
      {
        value: "item2",
        // "Item 2"
        text: "Artículo 2"
      },
      {
        value: "item3",
        // "Item 3"
        text: "Artículo 3"
      }
    ],
    columns: [
      {
        value: "column1",
        // "Column 1"
        text: "Columna 1"
      },
      {
        value: "column2",
        // "Column 2"
        text: "Columna 2"
      },
      {
        value: "column3",
        // "Column 3"
        text: "Columna 3"
      }
    ],
    rows: [
      {
        value: "row1",
        // "Row 1"
        text: "Filera 1"
      },
      {
        value: "row2",
        // "Row 2"
        text: "Filera 2"
      }
    ],
    matrixColumns: [
      {
        name: "column1",
        // "Column 1"
        title: "Columna 1"
      },
      {
        name: "column2",
        // "Column 2"
        title: "Columna 2"
      },
      {
        name: "column3",
        // "Column 3"
        title: "Columna 3"
      }
    ]
  },
  expressionFunctions: {
    age: {
      // [Auto-translated] "Calculates the number of full years since a birth date."
      description: "Calcula el nombre d'anys complets des d'una data de naixement.",
      params: {
        // [Auto-translated] "The date of birth, usually read from a question such as {birthdate}."
        birthdate: "La data de naixement, normalment es llegeix a partir d'una pregunta com {data de naixement}."
      }
    },
    avg: {
      // [Auto-translated] "Calculates the average of numbers provided individually or in arrays."
      description: "Calcula la mitjana dels nombres proporcionats individualment o en matrius.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to average."
        values: "Nombres individuals o conjunts de nombres per fer la mitjana."
      }
    },
    avgInArray: {
      // [Auto-translated] "Calculates the average of the numbers from a specified data field in a collection of items."
      description: "Calcula la mitjana dels nombres a partir d'un camp de dades especificat en una col·lecció d'elements.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "La col·lecció d'elements a llegir, com ara una Matriu Multi-Selecció, una Matriu Dinàmica o una resposta del Panell Dinàmic referenciada com a '{ordres}'.",
        // [Auto-translated] "The quoted name of the data field to average, such as a matrix column or panel question named `'quantity'`."
        valueField: "El nom entre cometes del camp de dades a promediar, com ara una columna de matriu o una pregunta de panell anomenada ''quantitat''.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`."
        filter: "Una expressió que selecciona elements segons els seus valors de camp, com ara '{price} > 0'."
      }
    },
    count: {
      // [Auto-translated] "Counts individual values and array items together, including items in nested arrays. Skips `null` and `undefined`."
      description: "Compta els valors individuals i els elements de l'array junts, incloent-hi els elements en matrius anidades. Salta 'null' i 'undefined'.",
      params: {
        // [Auto-translated] "Individual values or arrays of values to count."
        values: "Valors individuals o matrius de valors a comptar."
      }
    },
    countInArray: {
      // [Auto-translated] "Counts how many items have a nonempty value in the specified data field."
      description: "Compta quants elements tenen un valor no buit en el camp de dades especificat.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "La col·lecció d'elements a llegir, com ara una Matriu Multi-Selecció, una Matriu Dinàmica o una resposta del Panell Dinàmic referenciada com a '{ordres}'.",
        // [Auto-translated] "The quoted name of the data field to check for a value, such as a matrix column or panel question named `'quantity'`."
        valueField: "El nom entre cometes del camp de dades per comprovar un valor, com ara una columna matricial o una pregunta de panell anomenada ''quantity''.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`."
        filter: "Una expressió que selecciona elements segons els seus valors de camp, com ara '{price} > 0'."
      }
    },
    currentDate: {
      // [Auto-translated] "Returns the current date and time."
      description: "Retorna la data i l'hora actuals."
    },
    currentYear: {
      // [Auto-translated] "Obsolete. Use the year() function instead."
      description: "Obsolet. Utilitza la funció year() en lloc d'això."
    },
    dateAdd: {
      // [Auto-translated] "Shifts a date by a given number of time units."
      description: "Desplaça una data en un nombre determinat d'unitats de temps.",
      params: {
        // [Auto-translated] "The date to shift."
        date: "La data per canviar.",
        // [Auto-translated] "Number of units to add. Use a negative number to subtract."
        numberToAdd: "Nombre d'unitats a afegir. Utilitza un nombre negatiu per restar.",
        // [Auto-translated] "Unit to add or subtract. Use 'days' (default), 'hours', 'minutes', 'seconds', 'months', or 'years'."
        interval: "Unitat per afegir o restar. Utilitza 'dies' (per defecte), 'hores', 'minuts', 'segons', 'mesos' o 'anys'."
      }
    },
    dateDiff: {
      // [Auto-translated] "Measures the difference between two dates in the requested unit."
      description: "Mesura la diferència entre dues dates a la unitat sol·licitada.",
      params: {
        // [Auto-translated] "The start date for the comparison."
        fromDate: "La data d'inici de la comparació.",
        // [Auto-translated] "The end date for the comparison."
        toDate: "La data final per a la comparació.",
        // [Auto-translated] "Unit of the result. Use 'days' (default), 'hours', 'minutes', 'seconds', 'months', or 'years'."
        interval: "Unitat del resultat. Utilitza 'dies' (per defecte), 'hores', 'minuts', 'segons', 'mesos' o 'anys'."
      }
    },
    day: {
      // [Auto-translated] "Extracts the day of the month from a date as a number from 1 to 31."
      description: "Extreu el dia del mes d'una data com a número de l'1 al 31.",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "Un valor de data, com ara {startDate}. Utilitza la data d'avui si s'omet o està buida."
      }
    },
    diffDays: {
      // [Auto-translated] "Obsolete. Use the diffDays() function instead."
      description: "Obsolet. Utilitza la funció diffDays() en lloc d'això."
    },
    displayValue: {
      // [Auto-translated] "Looks up the display text for a question's answer."
      description: "Consulta el text de visualització per trobar la resposta d'una pregunta.",
      params: {
        // [Auto-translated] "The quoted name of the question, such as 'q1'."
        questionName: "El nom citat de la pregunta, com ara 'q1'.",
        // [Auto-translated] "The answer to look up, such as a choice's stored value. Uses the current answer if omitted or empty."
        value: "La resposta a consultar, com ara el valor emmagatzemat d'una elecció. Utilitza la resposta actual si s'omet o està buida."
      }
    },
    getComment: {
      // [Auto-translated] "Returns the comment a respondent entered for a question: the one of a given choice, or of the 'Other' item and the question comment."
      description: "Retorna el comentari que un respondent ha introduït per a una pregunta: el d'una determinada tria, o bé l'element 'Altre' i el comentari de la pregunta.",
      params: {
        // [Auto-translated] "Quoted: 'q1'"
        questionName: "Cita: 'q1'"
      }
    },
    getDate: {
      // [Auto-translated] "Converts a value to a JavaScript Date."
      description: "Converteix un valor en una Data de JavaScript.",
      params: {
        // [Auto-translated] "A date question's answer or a date string, such as '2026-01-15'."
        value: "La resposta d'una pregunta de data o una cadena de dates, com ara '2026-01-15'."
      }
    },
    getYear: {
      // [Auto-translated] "Obsolete. Use the year() function instead."
      description: "Obsolet. Utilitza la funció year() en lloc d'això."
    },
    hasValue: {
      // [Auto-translated] "Returns true when the survey data holds the key, even when its value is empty (\"\", null, {} or []), and false when the key is missing."
      description: "Retorna true quan les dades de l'enquesta contenen la clau, fins i tot quan el seu valor està buit (\"\", null, {} o []), i false quan falta la clau.",
      params: {
        // [Auto-translated] "A value name or a path, quoted: 'q1', 'panel.q1', 'matrix.row1.col1'"
        name: "Un nom de valor o una ruta, citada: 'q1', 'panel.q1', 'matrix.row1.col1'"
      }
    },
    iif: {
      // [Auto-translated] "Chooses between two values based on a condition."
      description: "Tria entre dos valors basant-se en una condició.",
      params: {
        // [Auto-translated] "An expression that determines which value to return."
        condition: "Una expressió que determina quin valor retornar.",
        // [Auto-translated] "The result when the condition is truthy."
        valueIfTrue: "El resultat quan la condició és veritable.",
        // [Auto-translated] "The result when the condition is falsy."
        valueIfFalse: "El resultat quan la condició és falsa."
      }
    },
    isContainerReady: {
      // [Auto-translated] "Returns true if every question in the specified page or panel passes validation."
      description: "Retorna true si cada pregunta de la pàgina o panell especificat passa la validació.",
      params: {
        // [Auto-translated] "The quoted name of the page or panel to validate, such as 'page1'."
        nameOfPanelOrPage: "El nom entre cometes de la pàgina o panell a validar, com ara 'page1'."
      }
    },
    isDisplayMode: {
      // [Auto-translated] "Returns true when the survey is in read-only display mode or preview mode."
      description: "Retorna true quan l'enquesta està en mode de visualització només de lectura o en mode de previsualització."
    },
    max: {
      // [Auto-translated] "Finds the largest number among individual arguments and array items."
      description: "Troba el nombre més gran entre els arguments individuals i els elements de la matriu.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to compare."
        values: "Nombres individuals o conjunts de números per comparar."
      }
    },
    maxInArray: {
      // [Auto-translated] "Finds the largest number in a data field. Returns that number or a value from another field in the same item."
      description: "Troba el nombre més gran en un camp de dades. Retorna aquest nombre o un valor d'un altre camp dins del mateix element.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "La col·lecció d'elements a llegir, com ara una Matriu Multi-Selecció, una Matriu Dinàmica o una resposta del Panell Dinàmic referenciada com a '{ordres}'.",
        // [Auto-translated] "The quoted name of the data field to compare, such as a matrix column or panel question named `'price'`."
        valueField: "El nom indicat del camp de dades a comparar, com ara una columna matricial o una pregunta de panell anomenada ''price''.",
        // [Auto-translated] "A quoted data field name or a filter expression. If you pass a field name, the result comes from the item with the largest number."
        returnFieldOrFilter: "Un nom de camp de dades entre cometes o una expressió de filtre. Si passes un nom de camp, el resultat prové de l'element amb el nombre més gran.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`. Use this parameter when `returnFieldOrFilter` specifies a data field."
        filter: "Una expressió que selecciona elements pels seus valors de camp, com ara '{price} > 0'. Utilitza aquest paràmetre quan 'returnFieldOrFilter' especifiqui un camp de dades."
      }
    },
    min: {
      // [Auto-translated] "Finds the smallest number among individual arguments and array items."
      description: "Troba el nombre més petit entre els arguments individuals i els elements de la matriu.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to compare."
        values: "Nombres individuals o conjunts de números per comparar."
      }
    },
    minInArray: {
      // [Auto-translated] "Finds the smallest number in a data field. Returns that number or a value from another field in the same item."
      description: "Troba el nombre més petit en un camp de dades. Retorna aquest nombre o un valor d'un altre camp dins del mateix element.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "La col·lecció d'elements a llegir, com ara una Matriu Multi-Selecció, una Matriu Dinàmica o una resposta del Panell Dinàmic referenciada com a '{ordres}'.",
        // [Auto-translated] "The quoted name of the data field to compare, such as a matrix column or panel question named `'price'`."
        valueField: "El nom indicat del camp de dades a comparar, com ara una columna matricial o una pregunta de panell anomenada ''price''.",
        // [Auto-translated] "A quoted data field name or a filter expression. If you pass a field name, the result comes from the item with the smallest number."
        returnFieldOrFilter: "Un nom de camp de dades entre cometes o una expressió de filtre. Si passes un nom de camp, el resultat prové de l'element amb el nombre més petit.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`. Use this parameter when `returnFieldOrFilter` specifies a data field."
        filter: "Una expressió que selecciona elements pels seus valors de camp, com ara '{price} > 0'. Utilitza aquest paràmetre quan 'returnFieldOrFilter' especifiqui un camp de dades."
      }
    },
    month: {
      // [Auto-translated] "Extracts the month from a date as a number from 1 (January) to 12 (December)."
      description: "Extreu el mes d'una data com a número de l'1 (gener) al 12 (desembre).",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "Un valor de data, com ara {startDate}. Utilitza la data d'avui si s'omet o està buida."
      }
    },
    propertyValue: {
      // [Auto-translated] "Obsolete. Use a property reference such as `{$q1.visible}` instead."
      description: "Obsolet. Utilitza una referència de propietat com ara '{$q 1.visible}' en lloc d'això.",
      params: {
        // [Auto-translated] "The quoted name of the question, such as 'q1'."
        questionName: "El nom citat de la pregunta, com ara 'q1'.",
        // [Auto-translated] "The quoted name of the property to read, such as 'visible'."
        propertyName: "El nom entre cometes de la propietat a llegir, com ara 'visible'."
      }
    },
    round: {
      // [Auto-translated] "Rounds a number to the nearest value at the specified precision."
      description: "Arrodoneix un nombre al valor més proper amb la precisió especificada.",
      params: {
        // [Auto-translated] "The number to round."
        num: "El número a arrodonir.",
        // [Auto-translated] "Number of decimal places. Defaults to 0 for rounding to a whole number."
        precision: "Nombre de decimals. Per defecte és 0 per arrodonir a un nombre sencer."
      }
    },
    substring: {
      // [Auto-translated] "Extracts a portion of text using zero-based character positions."
      description: "Extreu una part del text utilitzant posicions de caràcters basades en zero.",
      params: {
        // [Auto-translated] "The text to extract from. Numbers are converted to strings before characters are extracted."
        text: "El text d'on extreure. Els números es converteixen en cadenes abans d'extreure els caràcters.",
        // [Auto-translated] "Zero-based position of the first character to include."
        start: "Posició base zero del primer caràcter a incloure.",
        // [Auto-translated] "Zero-based position of the first character to leave out. Defaults to the end of the text."
        end: "Posició basada en zero del primer caràcter a deixar fora. Per defecte es posa al final del text."
      }
    },
    sum: {
      // [Auto-translated] "Adds numbers from individual arguments and arrays, including nested arrays."
      description: "Afegeix nombres d'arguments i arrays individuals, incloent-hi arrays anidads.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to add."
        values: "Nombres individuals o matrius de nombres a afegir."
      }
    },
    sumInArray: {
      // [Auto-translated] "Adds the numbers from a specified data field in a collection of items."
      description: "Afegeix els números d'un camp de dades especificat en una col·lecció d'elements.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "La col·lecció d'elements a llegir, com ara una Matriu Multi-Selecció, una Matriu Dinàmica o una resposta del Panell Dinàmic referenciada com a '{ordres}'.",
        // [Auto-translated] "The quoted name of the data field to sum, such as a matrix column or panel question named `'total'`."
        dataFieldName: "El nom entre cometes del camp de dades a sumar, com ara una columna matricial o una pregunta de panell anomenada ''total''.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`."
        filter: "Una expressió que selecciona elements segons els seus valors de camp, com ara '{price} > 0'."
      }
    },
    today: {
      // [Auto-translated] "Returns today's date with the time set to `00:00:00.000`. You can add or subtract days."
      description: "Retorna la data d'avui amb l'hora establerta a '00:00:00.000'. Pots afegir o restar dies.",
      params: {
        // [Auto-translated] "Days to shift from today. Defaults to 0. Use -1 for yesterday."
        daysToAdd: "Dies per canviar des d'avui. Per defecte és 0. Utilitza -1 per ahir."
      }
    },
    trunc: {
      // [Auto-translated] "Discards digits beyond the specified number of decimal places."
      description: "Descarta dígits més enllà del nombre especificat de decimals.",
      params: {
        // [Auto-translated] "The number to truncate."
        num: "El número a truncar.",
        // [Auto-translated] "Number of decimal places to keep. Defaults to 0 to keep only the integer part."
        precision: "Nombre de decimals a conservar. Per defecte és 0 per conservar només la part entera."
      }
    },
    weekday: {
      // [Auto-translated] "Extracts the day of the week from a date as a number from 0 (Sunday) to 6 (Saturday)."
      description: "Extreu el dia de la setmana d'una data com a número del 0 (diumenge) al 6 (dissabte).",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "Un valor de data, com ara {startDate}. Utilitza la data d'avui si s'omet o està buida."
      }
    },
    year: {
      // [Auto-translated] "Extracts the calendar year from a date."
      description: "Extreu l'any natural d'una data.",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "Un valor de data, com ara {startDate}. Utilitza la data d'avui si s'omet o està buida."
      }
    }
  }
};

setupLocale({ localeCode: "ca", strings: catalanTranslation });