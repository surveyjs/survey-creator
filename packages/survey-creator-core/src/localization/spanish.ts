import { setupLocale } from "survey-creator-core";

export var spanishTranslation = {
  // survey templates
  survey: {
    // "Duplicate"
    duplicate: "Duplicar"
  },
  // Creator tabs
  tabs: {
    // "Preview"
    preview: "Encuesta de prueba",
    // "Themes"
    theme: "Temas",
    // "Translations"
    translation: "Traducción",
    // "Designer"
    designer: "Diseñador de la encuesta",
    // "JSON Editor"
    json: "Editor de JSON",
    // "Logic"
    logic: "Lógica de la encuesta"
  },
  // Question types
  qt: {
    // "Default"
    default: "Defecto",
    // "Checkboxes"
    checkbox: "Caja",
    // "Long Text"
    comment: "Comentario",
    // "Image Picker"
    imagepicker: "Selector de imágenes",
    // [Auto-translated] "Ranking"
    ranking: "Clasificación",
    // "Image"
    image: "Imagen",
    // "Dropdown"
    dropdown: "Desplegable",
    // [Auto-translated] "Multi-Select Dropdown"
    tagbox: "Menú desplegable de selección múltiple",
    // "File Upload"
    file: "Archivo",
    // "HTML"
    html: "Html",
    // "Single-Select Matrix"
    matrix: "Matriz (selección única)",
    // "Multi-Select Matrix"
    matrixdropdown: "Matriz (opción múltiple)",
    // "Dynamic Matrix"
    matrixdynamic: "Matriz (filas dinámicas)",
    // "Multiple Textboxes"
    multipletext: "Múltiples textos",
    // [Auto-translated] "Panel"
    panel: "Panel",
    // "Dynamic Panel"
    paneldynamic: "Panel (paneles dinámicos)",
    // "Radio Button Group"
    radiogroup: "Grupo de radio",
    // "Rating Scale"
    rating: "Clasificación",
    // [Auto-translated] "Slider"
    slider: "Slider",
    // "Single-Line Input"
    text: "Entrada única",
    // "Yes/No (Boolean)"
    boolean: "Booleano",
    // "Expression (read-only)"
    expression: "Expresión (solo lectura)",
    // "Signature"
    signaturepad: "Almohadilla de firma",
    // [Auto-translated] "Filter"
    filter: "Filtro",
    // [Auto-translated] "Button Group"
    buttongroup: "Grupo de botones"
  },
  toolboxCategories: {
    // "General"
    general: "general",
    // "Choice Questions"
    choice: "Preguntas de selección",
    // "Text Input Questions"
    text: "Preguntas entrada de texto",
    // "Containers"
    containers: "Contenedores",
    // "Matrix Questions"
    matrix: "Preguntas matriz",
    // [Auto-translated] "Misc"
    misc: "Misceláneos"
  },
  // Strings in SurveyJS Creator
  ed: {
    // "Default ({0})"
    defaultLocale: "Predeterminado ({0})",
    // "Settings"
    settings: "Configuración de la encuesta",
    // "Open settings"
    settingsTooltip: "Configuración de encuesta abierta",
    // "Survey Settings"
    surveySettings: "Opciones encuesta",
    // "Survey settings"
    surveySettingsTooltip: "Configuración de la encuesta",
    // [Auto-translated] "Theme Settings"
    themeSettings: "Configuración del tema",
    // [Auto-translated] "Theme settings"
    themeSettingsTooltip: "Configuración del tema",
    // [Auto-translated] "Creator Settings"
    creatorSettingTitle: "Configuración del creador",
    // "Show Panel"
    showPanel: "Mostrar panel",
    // "Hide Panel"
    hidePanel: "Ocultar panel",
    // "Select previous"
    prevSelected: "Seleccionar anterior",
    // "Select next"
    nextSelected: "Seleccionar siguiente",
    // [Auto-translated] "Focus previous"
    prevFocus: "Enfoque anterior",
    // [Auto-translated] "Focus next"
    nextFocus: "Enfoque siguiente",
    // "Survey"
    surveyTypeName: "Encuesta",
    // "Page"
    pageTypeName: "Página",
    // "page"
    newPageName: "Página",
    // "question"
    newQuestionName: "Pregunta",
    // "panel"
    newPanelName: "Panel",
    // "Preview Survey Again"
    testSurveyAgain: "Encuesta de prueba de nuevo",
    // "You had to navigate to"
    navigateToMsg: "Tuviste que navegar a:",
    // "Save Survey"
    saveSurvey: "Guardar la encuesta",
    // "Save Survey"
    saveSurveyTooltip: "Guardar la encuesta",
    // [Auto-translated] "Save Theme"
    saveTheme: "Guardar tema",
    // [Auto-translated] "Save Theme"
    saveThemeTooltip: "Guardar tema",
    // "Hide errors"
    jsonHideErrors: "Ocultar errores",
    // "Show errors"
    jsonShowErrors: "Mostrar errores",
    // [Auto-translated] "Fix error"
    jsonFixError: "Error de corrección",
    // [Auto-translated] "The survey JSON must be an object."
    jsonRootNotObject: "El JSON de la encuesta debe ser un objeto.",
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
    lockQuestionsTooltip: "Bloquear el estado de expansión/contracción de las preguntas",
    // "Show more"
    showMoreChoices: "Mostrar más",
    // "Show less"
    showLessChoices: "Mostrar menos",
    // [Auto-translated] "Unknown function: \"{0}\"."
    expressionUnknownFunction: "Función desconocida: \"{0}\".",
    // [Auto-translated] "Unknown functions: \"{0}\"."
    expressionUnknownFunctions: "Funciones desconocidas: \"{0}\".",
    // [Auto-translated] "Unknown variable: \"{0}\"."
    expressionUnknownVariable: "Variable desconocida: \"{0}\".",
    // [Auto-translated] "Unknown variables: \"{0}\"."
    expressionUnknownVariables: "Variables desconocidas: \"{0}\".",
    // [Auto-translated] "Syntax error."
    expressionSyntaxError: "Error de sintaxis.",
    // [Auto-translated] "Semantic error."
    expressionSemanticsError: "Error semántico.",
    // [Auto-translated] "Did you mean {0}?"
    expressionDidYouMean: "¿Te referías a {0}?",
    // [Auto-translated] "Insert question or variable"
    expressionInsertVariable: "Insertar pregunta o variable",
    // [Auto-translated] "Insert function"
    expressionInsertFunction: "Función de inserción",
    // [Auto-translated] "Type to search..."
    expressionPickerSearchPlaceholder: "Escribe para buscar...",
    // [Auto-translated] "Suggestions"
    expressionSuggestions: "Sugerencias",
    // [Auto-translated] "Returns: {0}"
    expressionFunctionReturns: "Regresos: {0}", // {0} the function's return type
    // [Auto-translated] "Show details"
    expressionShowDetails: "Detalles del programa",
    // [Auto-translated] "Hide details"
    expressionHideDetails: "Ocultar detalles",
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
    propertyGridPlaceholderDescription: "Haga clic en cualquier icono de categoría para explorar la configuración de la encuesta. Los ajustes adicionales estarán disponibles una vez que agregue un elemento de topografía a la superficie de diseño.",
    // "Survey Results "
    surveyResults: "Resultado de la encuesta:",
    // "As Table"
    surveyResultsTable: "Como Tabla",
    // "As JSON"
    surveyResultsJson: "Como JSON",
    // "Question Title"
    resultsTitle: "Título de la pregunta",
    // "Question Name"
    resultsName: "Nombre de la pregunta",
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
    // "Language Settings"
    translationPropertyGridTitle: "Opciones de lenguaje",
    // [Auto-translated] "Theme Settings"
    themePropertyGridTitle: "Configuración del tema",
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
    translationUsedStrings: "Cuerdas usadas",
    // [Auto-translated] "Strings to show"
    translationStringsFilter: "Cadenas para mostrar",
    // "All Pages"
    translationShowAllPages: "Mostrar todas las páginas",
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
    translateRemainingStrings: "Trasladar las cadenas restantes",
    // [Auto-translated] "Untranslated strings"
    translationDialogTitle: "Cadenas sin traducir",
    // "Merge {0} with default locale"
    translationMergeLocaleWithDefault: "Merge {0} con lugar predeterminado",
    // "Translation..."
    translationPlaceHolder: "Traducción...",
    // [Auto-translated] "Source: "
    translationSource: "Fuente: ",
    // [Auto-translated] "Target: "
    translationTarget: "Blanco: ",
    // [Auto-translated] "Element"
    translationColumnElement: "Elemento",
    // [Auto-translated] "String"
    translationColumnString: "String",
    // [Auto-translated] "Source language"
    translationSourceLanguage: "Idioma fuente",
    // [Auto-translated] "Target language"
    translationTargetLanguage: "Idioma objetivo",
    // [Auto-translated] "{0} of {1} strings translated"
    translationProgress: "{0} de {1} cuerdas traducidas",
    // [Auto-translated] "Are you certain you wish to delete all translated strings for the selected language?"
    translationClearProgress: "¿Estás seguro de que quieres eliminar todas las cadenas traducidas del idioma seleccionado?",
    // [Auto-translated] "Form"
    translationSideBySideViewForm: "Forma",
    // [Auto-translated] "Grid"
    translationSideBySideViewGrid: "Cuadrícula",
    // [Auto-translated] "View"
    translationView: "Ver",
    // [Auto-translated] "Translate manually"
    translationTranslateManually: "Traducir manualmente",
    // [Auto-translated] "Clear all"
    translationClearAll: "Borrar todo",
    // [Auto-translated] "Clear all translations in this language?"
    translationClearAllTitle: "¿Borrar todas las traducciones en este idioma?",
    // [Auto-translated] "You will not be able to restore it"
    translationClearAllMessage: "No podrás restaurarlo",
    // [Auto-translated] "Actions"
    translationActions: "Acciones",
    // [Auto-translated] "Download as CSV"
    translationDownloadCSV: "Descargar como CSV",
    // [Auto-translated] "Translate strings"
    translateStrings: "Traducir cadenas",
    // [Auto-translated] "Survey Strings"
    translationSurveyStrings: "Cadenas de Encuesta",
    // [Auto-translated] "No strings to translate"
    translationStateNothingToTranslate: "No hay cuerdas que traducir",
    // [Auto-translated] "All strings are translated"
    translationStateAllTranslated: "Todas las cadenas se traducen",
    // [Auto-translated] "{0} strings are not translated"
    translationStateUntranslated: "{0} cadenas no se traducen",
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
    surveyJsonFormatButton: "Formato JSON",
    // [Auto-translated] "Reset theme settings to default"
    themeResetButton: "Restablecer la configuración predeterminada del tema",
    // [Auto-translated] "Do you really want to reset the theme? All your customizations will be lost."
    themeResetConfirmation: "¿Realmente quieres resetear el tema? Todas tus personalizaciones se perderán.",
    // [Auto-translated] "Yes, reset the theme"
    themeResetConfirmationOk: "Sí, restablece el tema",
    // "Add Question"
    addNewQuestion: "Añadir pregunta",
    // [Auto-translated] "Select question type"
    selectQuestionType: "Seleccionar tipo de pregunta",
    // "Select page..."
    selectPage: "Seleccionar página ...",
    // [Auto-translated] "Choices are copied from"
    carryForwardChoicesCopied: "Las opciones se copian de",
    // [Auto-translated] "Choices are loaded from a web service."
    choicesLoadedFromWebText: "Las opciones se cargan desde un servicio web.",
    // [Auto-translated] "Go to settings"
    choicesLoadedFromWebLinkText: "Ir a la configuración",
    // [Auto-translated] "Preview of loaded choice options"
    choicesLoadedFromWebPreviewTitle: "Vista previa de las opciones de elección cargadas",
    // [Auto-translated] "No expression set"
    expressionBannerPlaceholder: "Sin conjunto de expresiones",
    // [Auto-translated] "Edit expression"
    expressionBannerLinkText: "Expresión de edición",
    // "HTML content will be here."
    htmlPlaceHolder: "Contenido HTML irá aquí.",
    // "Drop a question from the toolbox here."
    panelPlaceHolder: "Arrastra aquí una pregunta desde la caja de herramientas.",
    // "The survey is empty. Drag an element from the toolbox or click the button below."
    surveyPlaceHolder: "La encuesta está vacía. Arrastra una pregunta desde la caja de herramientas o haz click en el botón de abajo.",
    // [Auto-translated] "The page is empty. Drag an element from the toolbox or click the button below."
    pagePlaceHolder: "La página está vacía. Arrastre un elemento desde la caja de herramientas o haga clic en el botón de abajo.",
    // [Auto-translated] "Drag and drop an image here or click the button below and choose an image to upload"
    imagePlaceHolder: "Arrastre y suelte una imagen aquí o haga clic en el botón de abajo y elija una imagen para cargar",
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
    previewPlaceholderTitle: "Sin vista previa",
    // [Auto-translated] "No preview"
    previewPlaceholderTitleMobile: "Sin vista previa",
    // [Auto-translated] "The survey doesn't contain any visible elements."
    previewPlaceholderDescription: "La encuesta no contiene ningún elemento visible.",
    // [Auto-translated] "The survey doesn't contain any visible elements."
    previewPlaceholderDescriptionMobile: "La encuesta no contiene ningún elemento visible.",
    // [Auto-translated] "No strings to translate"
    translationsPlaceholderTitle: "Sin ataduras para traducir",
    // [Auto-translated] "No strings to translate"
    translationsPlaceholderTitleMobile: "Sin ataduras para traducir",
    // [Auto-translated] "Add elements to your form or change the strings filter in the toolbar."
    translationsPlaceholderDescription: "Agregue elementos a su formulario o cambie el filtro de cadenas en la barra de herramientas.",
    // [Auto-translated] "Add elements to your form or change the strings filter in the toolbar."
    translationsPlaceholderDescriptionMobile: "Agregue elementos a su formulario o cambie el filtro de cadenas en la barra de herramientas.",
    // "Click the \"Add Question\" button below to add a new element to the page."
    pagePlaceHolderMobile: "Haga clic en el botón \"Agregar pregunta\" a continuación para agregar un nuevo elemento a la página.",
    // "Click the \"Add Question\" button below to add a new element to the panel."
    panelPlaceHolderMobile: "Haga clic en el botón \"Agregar pregunta\" a continuación para agregar un nuevo elemento al panel.",
    // [Auto-translated] "Click the button below and choose an image to upload"
    imagePlaceHolderMobile: "Haga clic en el botón de abajo y elija una imagen para cargar",
    // [Auto-translated] "Choose Image"
    imageChooseImage: "Elegir imagen",
    // "Add {0}"
    addNewTypeQuestion: "Añadir {0}", // {0} is localizable question type
    // [Auto-translated] "[LOGO]"
    chooseLogoPlaceholder: "[LOGOTIPO]",
    // [Auto-translated] "Upload logo"
    chooseLogoAriaLabel: "Logo de subida",
    // [Auto-translated] "Item "
    choices_Item: "Artículo ",
    // [Auto-translated] "Select a file"
    selectFile: "Seleccionar un archivo",
    // [Auto-translated] "Remove the file"
    removeFile: "Eliminar el archivo",
    lg: {
      // "Add New Rule"
      addNewItem: "Añadir nueva regla",
      // "Create a rule to customize the flow of the survey."
      empty_tab: "Crea una regla para personalizar el flujo de la encuesta.",
      // [Auto-translated] "No logical rules"
      logicPlaceholderTitle: "Sin reglas lógicas",
      // [Auto-translated] "No logical rules"
      logicPlaceholderTitleMobile: "Sin reglas lógicas",
      // [Auto-translated] "Create a rule to customize the flow of the survey."
      logicPlaceholderDescription: "Cree una regla para personalizar el flujo de la encuesta.",
      // [Auto-translated] "Create a rule to customize the flow of the survey."
      logicPlaceholderDescriptionMobile: "Cree una regla para personalizar el flujo de la encuesta.",
      // "Show/hide page"
      page_visibilityName: "Visibilidad de la pagina",
      // "Enable/disable page"
      page_enableName: "Habilitar (deshabilitar) página",
      // [Auto-translated] "Make page required"
      page_requireName: "Hacer que la página sea obligatoria",
      // "Show/hide panel"
      panel_visibilityName: "Visibilidad del panel",
      // "Enable/disable panel"
      panel_enableName: "Panel habilitar / deshabilitar",
      // [Auto-translated] "Make panel required"
      panel_requireName: "Hacer que el panel sea obligatorio",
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
      trigger_completeName: "Encuesta completa",
      // "Set answer"
      trigger_setvalueName: "Establecer valor de la pregunta",
      // "Copy answer"
      trigger_copyvalueName: "Copiar valor de la pregunta",
      // "Skip to question"
      trigger_skipName: "Saltar a la pregunta",
      // "Run expression"
      trigger_runExpressionName: "Ejecutar la expresión personalizada",
      // "Set \"Thank You\" page markup"
      completedHtmlOnConditionName: "Texto personalizado 'Página de agradecimiento'",
      // "Make the page visible when the logical expression evaluates to true. Otherwise, keep the page invisible."
      page_visibilityDescription: "Haga que la página sea visible cuando la expresión lógica vuelva verdadera. De lo contrario, manténgalo invisible",
      // "Make the page visible when the logical expression evaluates to true. Otherwise, keep the panel invisible."
      panel_visibilityDescription: "Haga que el panel sea visible cuando la expresión lógica vuelva verdadera. De lo contrario, manténgalo invisible",
      // "Make the panel and all elements inside it enabled when the logical expression evaluates to true. Otherwise, keep them disabled."
      panel_enableDescription: "Haga el panel, y todos los elementos dentro de él, habiliten cuando la expresión lógica devuelve verdadero. De lo contrario, manténgalos deshabilitados",
      // "Make the question visible when the logical expression evaluates to true. Otherwise, keep the question invisible."
      question_visibilityDescription: "Haz que la pregunta sea visible cuando la expresión lógica se devuelve 'verdadero'. De lo contrario, se mantiene invisible",
      // "Make the question enabled when the logical expression evaluates to true. Otherwise, keep the question disabled."
      question_enableDescription: "Haz que la pregunta se habilite cuando la expresión lógica devuelve 'verdadero'. De lo contrario, se mantiene deshabilitado",
      // "Question becomes required when the logical expression evaluates to true."
      question_requireDescription: "La pregunta se requiere cuando la expresión lógica devuelve 'verdadero'",
      // "When the logical expression evaluates to true, the survey ends, and the respondent sees the \"Thank you\" page."
      trigger_completeDescription: "Cuando la expresión lógica devuelve 'verdadero', la encuesta se completa y el usuario final ve la 'página de agradecimiento'",
      // "When question values used in the logical expression are changed, and the expression evaluates to true, the specified value is assigned to the selected question."
      trigger_setvalueDescription: "Cuando se cambian los valores de las preguntas, que se usan en la expresión lógica, se cambian y la expresión lógica devuelve 'verdadero', entonces el valor se establece en la pregunta seleccionada",
      // "When question values used in the logical expression are changed, and the expression evaluates to true, the value of the selected question is copied to another question."
      trigger_copyvalueDescription: "Cuando se cambian los valores de las preguntas, que se usan en la expresión lógica, se cambian y la expresión lógica devuelve 'verdadero', entonces el valor de una pregunta seleccionada se copia a otra pregunta seleccionada",
      // "When the logical expression evaluates to true, the survey focuses/jumps to the selected question."
      trigger_skipDescription: "Cuando la expresión lógica devuelve 'verdadero', la encuesta salta a la pregunta seleccionada",
      // "When the logical expression evaluates to true, the survey evaluates another expression. Optionally, the result of the latter expression can be assigned as a value to the selected question"
      trigger_runExpressionDescription: "Cuando la expresión lógica devuelve 'verdadero', entonces se realiza la expresión personalizada. Es posible que opcionalmente establezca este resultado de expresión en la pregunta seleccionada",
      // "If the logical expression evaluates to true, the \"Thank You\" page displays the specified content."
      completedHtmlOnConditionDescription: "Si la expresión lógica devuelve 'verdadero', entonces el texto predeterminado para la 'página de agradecimiento' se cambia por el texto dado",
      // "New rule"
      itemEmptyExpressionText: "Nueva regla",
      // "make page {0} visible"
      page_visibilityText: "Hacer la página {0} Visible", // {0} page name
      // "make panel {0} visible"
      panel_visibilityText: "Hacer panel {0} visible", // {0} panel name
      // "make panel {0} enable"
      panel_enableText: "Hacer panel {0} habilitar", // {0} panel name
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
      setValueExpressionPlaceholder: "Una expresión cuyo resultado se asignará a la pregunta de destino.",
      // [Auto-translated] "Enter a value..."
      calculatedValuePlaceholder: "Introduce un valor...",
      // "survey becomes completed"
      trigger_completeText: "La encuesta se completa",
      // "set into question: {0} value {1}"
      trigger_setvalueText: "En cuestión: {0} valor {1}", // {0} question name, {1} setValue
      // [Auto-translated] "clear question value: {0}"
      trigger_setvalueEmptyText: "Valor de pregunta claro: {0}", // {0} question name
      // "copy into question: {0} value from question {1}"
      trigger_copyvalueText: "Copiar en cuestión: {0} valor de la pregunta {1}", // {0} and {1} question names
      // "survey skip to the question {0}"
      trigger_skipText: "Encuesta salta a la pregunta {0}", // {0} question name
      // "run expression: '{0}'"
      trigger_runExpressionText1: "Expresión de ejecución: '{0}'", // {0} the expression
      // " and set its result into question: {0}"
      trigger_runExpressionText2: "y establecer su resultado en cuestión: {0}", // {0} question name
      // "show custom text for the \"Thank You\" page."
      completedHtmlOnConditionText: "Mostrar texto personalizado para la 'gracias página'",
      // "All Questions"
      showAllQuestions: "Todas las preguntas",
      // "All Action Types"
      showAllActionTypes: "Todos los tipos de acción",
      // "Condition(s)"
      conditions: "Condición(es)",
      // "Action(s)"
      actions: "Comportamiento",
      // "Define action(s)"
      actionsEditorTitle: "Definir la(s) acción(es)",
      // "Delete Action"
      deleteAction: "Eliminar acción",
      // "Add Action"
      addNewAction: "Añadir nueva acción",
      // "Select action..."
      selectedActionCaption: "Seleccione una acción para agregar ...",
      // "The logic expression is empty or invalid. Please correct it."
      expressionInvalid: "La expresión lógica está vacía o inválida. Por favor corríjalo",
      // "Please fix issues in your action(s)."
      actionInvalid: "Por favor, solucione problemas en su(s) acción(es)",
      // [Auto-translated] "Logical rules are incomplete"
      uncompletedRule_title: "Las reglas lógicas están incompletas",
      // [Auto-translated] "You have not completed some of the logical rules. If you leave the tab now, the changes will be lost. Do you still want to leave the tab without completing the changes?"
      uncompletedRule_text: "No ha completado algunas de las reglas lógicas. Si deja la pestaña ahora, los cambios se perderán. ¿Aún desea salir de la pestaña sin completar los cambios?",
      // [Auto-translated] "Yes"
      uncompletedRule_apply: "Sí",
      // [Auto-translated] "No, I want to complete the rules"
      uncompletedRule_cancel: "No, quiero completar las reglas"
    }
  },
  // Host application variables
  vp: {
    // [Auto-translated] "Variable preset"
    selectorTitle: "Preajuste de variables",
    // [Auto-translated] "None"
    noPreset: "Ninguno",
    // [Auto-translated] "View variable values"
    view: "Valores de variables de visualización",
    // [Auto-translated] "Variable values"
    viewTitle: "Valores variables",
    // [Auto-translated] "Manage presets"
    edit: "Preajustes de gestión",
    // [Auto-translated] "Variable Presets"
    editorTitle: "Preajustes de variables",
    // [Auto-translated] "Preset"
    presetName: "Preset",
    // [Auto-translated] "Description"
    presetDescription: "Descripción",
    // [Auto-translated] "Add preset"
    addPreset: "Añadir preset",
    // [Auto-translated] "New preset"
    newPresetName: "Nuevo preset",
    // [Auto-translated] "Delete preset"
    deletePreset: "Borrar preajuste",
    // [Auto-translated] "Back"
    back: "Atrás",
    // [Auto-translated] "A preset with this name already exists"
    presetNameIsNotUnique: "Ya existe un preset con este nombre",
    // [Auto-translated] "Enter a preset name"
    presetNameIsEmpty: "Introduce un nombre predefinido",
    // [Auto-translated] "Preset"
    listNameColumn: "Preset",
    // [Auto-translated] "Description"
    listDescriptionColumn: "Descripción"
  },
  // AI assistant for expressions and conditions
  aiex: {
    // [Auto-translated] "Expression Assistant"
    title: "Asistente de Expresión",
    // [Auto-translated] "Write with AI"
    actionTitle: "Escribe con IA",
    // [Auto-translated] "Describe what the expression should do"
    promptTitle: "Describe qué debería hacer la expresión",
    // [Auto-translated] "For example: show this question when the respondent is 18 or older"
    promptPlaceholder: "Por ejemplo: muestra esta pregunta cuando el encuestado tenga 18 años o más",
    // [Auto-translated] "Describe the condition in words"
    promptLineTitle: "Describe la condición con palabras",
    // [Auto-translated] "Generate"
    generate: "Generar",
    // [Auto-translated] "Refine"
    refine: "Refinar",
    // [Auto-translated] "Explain"
    explain: "Explica",
    // [Auto-translated] "Stop"
    stop: "¡Para",
    // [Auto-translated] "Accept"
    accept: "Aceptar",
    // [Auto-translated] "Reject"
    reject: "Rechazar",
    // [Auto-translated] "Apply fix: {0}"
    applyFix: "Aplica la solución: {0}",
    // [Auto-translated] "Current expression"
    currentExpression: "Expresión actual",
    // [Auto-translated] "Suggested expression"
    newExpression: "Expresión sugerida",
    // [Auto-translated] "Reads as"
    readsAs: "Se lee como",
    // [Auto-translated] "The assistant's explanation"
    explanation: "La explicación del asistente",
    // [Auto-translated] "Check results"
    findings: "Consulta los resultados",
    // [Auto-translated] "Error"
    severityError: "Error",
    // [Auto-translated] "Warning"
    severityWarning: "Advertencia",
    // [Auto-translated] "Info"
    severityInfo: "Información",
    // [Auto-translated] "in \"{0}\""
    inAction: "en \"{0}\"",
    // [Auto-translated] "Describe the expression and select Generate."
    statusReady: "Describe la expresión y selecciona Generar.",
    // [Auto-translated] "Waiting for the assistant..."
    statusLoading: "Esperando al asistente...",
    // [Auto-translated] "The request was cancelled."
    statusCancelled: "La solicitud fue cancelada.",
    // [Auto-translated] "The assistant reported: {0}"
    statusError: "El asistente informó: {0}",
    // [Auto-translated] "The assistant did not suggest an expression."
    statusEmpty: "El asistente no sugirió ninguna expresión.",
    // [Auto-translated] "Review the suggested expression."
    statusReview: "Revisa la expresión sugerida.",
    // [Auto-translated] "The assistant explained the current expression."
    statusExplained: "La asistente explicó la expresión actual.",
    // [Auto-translated] "The suggested expression has errors and cannot be accepted."
    blockedByErrors: "La expresión sugerida contiene errores y no puede ser aceptada.",
    // [Auto-translated] "The suggested expression could not be checked for every place it is written to, so it cannot be accepted."
    notChecked: "La expresión sugerida no pudo comprobarse en todos los lugares donde se escribe, por lo que no puede ser aceptada.",
    // [Auto-translated] "Add an action to the rule before asking the assistant."
    noActions: "Añade una acción a la regla antes de preguntar al asistente.",
    // [Auto-translated] "The first suggestion had errors and was corrected automatically."
    fixedAutomatically: "La primera sugerencia tenía errores y se corrigió automáticamente."
  },
  // Property Editors
  pe: {
    panel: {
      // [Auto-translated] "Panel name"
      name: "Nombre del panel",
      // [Auto-translated] "Panel title"
      title: "Título de la viñeta",
      // [Auto-translated] "Panel description"
      description: "Descripción del panel",
      // [Auto-translated] "Make the panel visible if"
      visibleIf: "Haga que el panel sea visible si",
      // [Auto-translated] "Make the panel required if"
      requiredIf: "Haga que el panel sea obligatorio si",
      // [Auto-translated] "Question order within the panel"
      questionOrder: "Orden de las preguntas dentro del panel",
      // [Auto-translated] "Move the panel to page"
      page: "Mover el panel a la página",
      // [Auto-translated] "Display the panel on a new line"
      startWithNewLine: "Mostrar el panel en una nueva línea",
      // [Auto-translated] "Panel collapse state"
      state: "Estado de contracción del panel",
      // [Auto-translated] "Inline panel width"
      width: "Ancho del panel en línea",
      // [Auto-translated] "Minimum panel width"
      minWidth: "Anchura mínima del panel",
      // [Auto-translated] "Maximum panel width"
      maxWidth: "Anchura máxima del panel",
      // [Auto-translated] "Number this panel"
      showNumber: "Numerar este panel"
    },
    panellayoutcolumn: {
      // [Auto-translated] "Effective width, %"
      effectiveWidth: "Anchura efectiva, %",
      // [Auto-translated] "Question title width, px"
      questionTitleWidth: "Ancho del título de la pregunta, px"
    },
    paneldynamic: {
      // [Auto-translated] "Panel name"
      name: "Nombre del panel",
      // [Auto-translated] "Panel title"
      title: "Título de la viñeta",
      // [Auto-translated] "Panel description"
      description: "Descripción del panel",
      // [Auto-translated] "Entry display mode"
      displayMode: "Modo de visualización de entrada",
      // [Auto-translated] "Make the panel visible if"
      visibleIf: "Haga que el panel sea visible si",
      // [Auto-translated] "Make the panel required if"
      requiredIf: "Haga que el panel sea obligatorio si",
      // [Auto-translated] "Move the panel to page"
      page: "Mover el panel a la página",
      // [Auto-translated] "Display the panel on a new line"
      startWithNewLine: "Mostrar el panel en una nueva línea",
      // [Auto-translated] "Panel collapse state"
      state: "Estado de contracción del panel",
      // [Auto-translated] "Inline panel width"
      width: "Ancho del panel en línea",
      // [Auto-translated] "Minimum panel width"
      minWidth: "Anchura mínima del panel",
      // [Auto-translated] "Maximum panel width"
      maxWidth: "Anchura máxima del panel",
      // [Auto-translated] "Confirm entry removal"
      confirmDelete: "Confirmar la eliminación de la entrada",
      // [Auto-translated] "Entry description pattern"
      templateDescription: "Patrón de descripción de la entrada",
      // [Auto-translated] "Entry title pattern"
      templateTitle: "Patrón de título de entrada",
      // [Auto-translated] "Entry title placeholder"
      templateTitlePlaceholder: "Título de entrada provisional",
      // [Auto-translated] "Empty panel text"
      noEntriesText: "Texto de panel vacío",
      // [Auto-translated] "Tab title pattern"
      templateTabTitle: "Patrón de título de tabulación",
      // [Auto-translated] "Tab title placeholder"
      tabTitlePlaceholder: "Marcador de posición del título de la pestaña",
      // [Auto-translated] "Make an individual entry visible if"
      templateVisibleIf: "Haga visible una entrada individual si",
      // [Auto-translated] "Number the panel"
      showNumber: "Numerar el panel",
      // [Auto-translated] "Panel title alignment"
      titleLocation: "Alineación del título del panel",
      // [Auto-translated] "Panel description alignment"
      descriptionLocation: "Alineación de la descripción del panel",
      // [Auto-translated] "Question title alignment"
      templateQuestionTitleLocation: "Alineación del título de la pregunta",
      // [Auto-translated] "Question title width"
      templateQuestionTitleWidth: "Ancho del título de la pregunta",
      // [Auto-translated] "Error message alignment"
      templateErrorLocation: "Alineación de mensajes de error",
      // [Auto-translated] "New entry location"
      newPanelPosition: "Nueva ubicación de entrada",
      // [Auto-translated] "Entries per page"
      pageSize: "Entradas por página",
      // [Auto-translated] "Allow users to sort entries"
      allowSort: "Permitir que los usuarios ordenen las entradas",
      // [Auto-translated] "Prevent duplicate responses in the following question"
      keyName: "Evitar respuestas duplicadas en la siguiente pregunta"
    },
    question: {
      // [Auto-translated] "Question name"
      name: "Nombre de la pregunta",
      // [Auto-translated] "Question title"
      title: "Título de la pregunta",
      // [Auto-translated] "Question description"
      description: "Descripción de la pregunta",
      // [Auto-translated] "Show the title and description"
      showTitle: "Mostrar el título y la descripción",
      // [Auto-translated] "Make the question visible if"
      visibleIf: "Haz que la pregunta sea visible si",
      // [Auto-translated] "Make the question required if"
      requiredIf: "Haga que la pregunta sea obligatoria si:",
      // [Auto-translated] "Move the question to page"
      page: "Mover la pregunta a la página",
      // [Auto-translated] "Question box collapse state"
      state: "Estado de contracción del cuadro de pregunta",
      // [Auto-translated] "Number this question"
      showNumber: "Numerar esta pregunta",
      // [Auto-translated] "Question title alignment"
      titleLocation: "Alineación del título de la pregunta",
      // [Auto-translated] "Question description alignment"
      descriptionLocation: "Alineación de la descripción de la pregunta",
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
      signatureAutoScaleEnabled: "Escalado automático del área de firma",
      // [Auto-translated] "Show a placeholder within signature area"
      showPlaceholder: "Mostrar un marcador de posición dentro del área de firma",
      // [Auto-translated] "Placeholder text"
      placeholder: "Texto de marcador de posición",
      // [Auto-translated] "Placeholder text in read-only or preview mode"
      placeholderReadOnly: "Texto de marcador de posición en modo de solo lectura o vista previa",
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
      name: "Nombre de la expresión",
      // [Auto-translated] "Expression title"
      title: "Título de la expresión",
      // [Auto-translated] "Expression description"
      description: "Descripción de la expresión",
      // [Auto-translated] "Expression"
      expression: "Expresión"
    },
    trigger: {
      // [Auto-translated] "Expression"
      expression: "Expresión"
    },
    calculatedvalue: {
      // [Auto-translated] "Expression"
      expression: "Expresión"
    },
    filter: {
      // [Auto-translated] "Question to filter"
      targetQuestion: "Pregunta a filtrar",
      // [Auto-translated] "Filter fields"
      fields: "Campos de filtro",
      // [Auto-translated] "Show quick filters"
      showQuickFilters: "Mostrar filtros rápidos",
      // [Auto-translated] "Show search bar"
      showSearchBar: "Mostrar barra de búsqueda",
      // [Auto-translated] "Fields to search"
      searchFields: "Campos a buscar",
      // [Auto-translated] "Search placeholder text"
      searchPlaceholder: "Buscar texto marcador de posición",
      // [Auto-translated] "Show the All Filters button"
      showAllFiltersButton: "Mostrar el botón Todos los filtros",
      // [Auto-translated] "Filter presets"
      presets: "Preajustes de filtro",
      // [Auto-translated] "Default preset"
      defaultPreset: "Ajuste predeterminado",
      // [Auto-translated] "Show presets"
      showPresets: "Mostrar presets",
      // [Auto-translated] "Allow users to edit presets"
      allowEditPresets: "Permitir a los usuarios editar ajustes preestablecidos",
      // [Auto-translated] "Allow users to add presets"
      allowAddPresets: "Permitir que los usuarios añadan ajustes preestablecidos",
      // [Auto-translated] "Allow users to delete presets"
      allowDeletePresets: "Permitir que los usuarios eliminen ajustes preestablecidos"
    },
    filterpreset: {
      // [Auto-translated] "Preset name"
      name: "Nombre predefinido",
      // [Auto-translated] "Preset title"
      title: "Título predefinido",
      // [Auto-translated] "Filter expression"
      expression: "Expresión del filtro",
      // [Auto-translated] "Allow users to edit this preset"
      allowEdit: "Permitir que los usuarios editen este ajuste preestablecido",
      // [Auto-translated] "Allow users to delete this preset"
      allowDelete: "Permitir que los usuarios eliminen este ajuste preestablecido"
    },
    filterfield: {
      // [Auto-translated] "Field name"
      name: "Nombre del campo",
      // [Auto-translated] "Field title"
      title: "Título del campo",
      // [Auto-translated] "Available operators"
      operators: "Operadores disponibles",
      // [Auto-translated] "Show in quick filters"
      showInQuickFilters: "Mostrar en filtros rápidos"
    },
    sortcriterion: {
      // [Auto-translated] "Sort by"
      field: "Ordenar por",
      // [Auto-translated] "Order"
      direction: "Orden"
    },
    urlconditionitem: {
      // [Auto-translated] "Expression"
      expression: "Expresión"
    },
    htmlconditionitem: {
      // [Auto-translated] "Expression"
      expression: "Expresión"
    },
    // survey templates
    survey: {
      // [Auto-translated] "Survey title"
      title: "Título de la encuesta",
      // [Auto-translated] "Survey description"
      description: "Descripción de la encuesta",
      // [Auto-translated] "Make the survey read-only"
      readOnly: "Hacer que la encuesta sea de solo lectura",
      // [Auto-translated] "Regional formats"
      regionalFormat: "Formatos regionales"
    },
    page: {
      // [Auto-translated] "Page name"
      name: "Nombre de la página",
      // [Auto-translated] "Page title"
      title: "Título de la página",
      // [Auto-translated] "Page description"
      description: "Descripción de la página",
      // [Auto-translated] "Make the page visible if"
      visibleIf: "Hacer que la página sea visible si",
      // [Auto-translated] "Make the page required if"
      requiredIf: "Haga que la página sea obligatoria si",
      // [Auto-translated] "Time limit to complete the page"
      timeLimit: "Límite de tiempo para completar la página",
      // [Auto-translated] "Question order on the page"
      questionOrder: "Orden de las preguntas en la página"
    },
    matrixdropdowncolumn: {
      // [Auto-translated] "Column name"
      name: "Nombre de la columna",
      // [Auto-translated] "Column title"
      title: "Título de la columna",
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
      requiredIf: "Haga que la columna sea obligatoria si",
      // [Auto-translated] "Each option in a separate column"
      showInMultipleColumns: "Cada opción en una columna separada",
      // [Auto-translated] "Allow sorting by this column"
      allowSort: "Permitir ordenación por esta columna"
    },
    matrixcolumn: {
      // [Auto-translated] "Clear others in the same row"
      isExclusive: "Borrar otros en la misma fila"
    },
    multipletextitem: {
      // [Auto-translated] "Name"
      name: "Nombre",
      // [Auto-translated] "Title"
      title: "Título"
    },
    masksettings: {
      // [Auto-translated] "Save masked value in survey results"
      saveMaskedValue: "Guardar el valor enmascarado en los resultados de la encuesta"
    },
    regionalformat: {
      // [Auto-translated] "Region"
      locale: "Región",
      // [Auto-translated] "Date pattern"
      datePattern: "Patrón de fechas",
      // [Auto-translated] "Time pattern"
      timePattern: "Patrón temporal",
      // [Auto-translated] "Decimal separator"
      decimalSeparator: "Separador decimal",
      // [Auto-translated] "Thousands separator"
      thousandsSeparator: "Separador de miles",
      // [Auto-translated] "Currency symbol"
      currencySymbol: "Símbolo de moneda",
      // [Auto-translated] "Currency pattern"
      currencyPattern: "Patrón monetario"
    },
    patternmask: {
      // [Auto-translated] "Value pattern"
      pattern: "Patrón de valores"
    },
    datetimemask: {
      // [Auto-translated] "Minimum value"
      min: "Valor mínimo",
      // [Auto-translated] "Maximum value"
      max: "Valor máximo"
    },
    numericmask: {
      // [Auto-translated] "Allow negative values"
      allowNegativeValues: "Permitir valores negativos",
      // [Auto-translated] "Thousands separator"
      thousandsSeparator: "Separador de millares",
      // [Auto-translated] "Decimal separator"
      decimalSeparator: "Separador decimal",
      // [Auto-translated] "Value precision"
      precision: "Precisión de valor",
      // [Auto-translated] "Show trailing zeros"
      showTrailingZeros: "Mostrar ceros que se muestran",
      // [Auto-translated] "Minimum value"
      min: "Valor mínimo",
      // [Auto-translated] "Maximum value"
      max: "Valor máximo"
    },
    currencymask: {
      // [Auto-translated] "Currency symbol"
      currencySymbol: "Símbolo de moneda",
      // [Auto-translated] "Currency pattern"
      currencyPattern: "Patrón monetario"
    },
    // [Auto-translated] "Clear others when selected"
    isExclusive: "Borrar otros cuando se selecciona",
    // [Auto-translated] "Display both text and value"
    showValue: "Mostrar texto y valor",
    // [Auto-translated] "Require user to enter a comment"
    isCommentRequired: "Requerir al usuario que introduzca un comentario",
    // "Display area height"
    imageHeight: "Altura de imagen",
    // "Display area width"
    imageWidth: "Ancho de la imagen",
    // "Join identifier"
    valueName: "Nombre de valor",
    // [Auto-translated] "Default display value for dynamic texts"
    defaultDisplayValue: "Valor de visualización predeterminado para textos dinámicos",
    // [Auto-translated] "Label alignment"
    rateDescriptionLocation: "Alineación de etiquetas",
    // [Auto-translated] "Cell error message alignment"
    cellErrorLocation: "Alineación de mensajes de error de celda",
    // [Auto-translated] "Enabled"
    enabled: "Habilitado",
    // [Auto-translated] "Disabled"
    disabled: "Deshabilitado",
    // [Auto-translated] "Inherit"
    inherit: "Heredar",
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
    addNew: "Añadir nuevo",
    // "Click to add an item..."
    addItem: "Haga clic para agregar un artículo ...",
    // "Click to remove the item..."
    removeItem: "Haga click para eliminar el elemento...",
    // [Auto-translated] "Add {0}"
    addItemAriaLabel: "Añadir {0}",
    // [Auto-translated] "Remove {0}"
    removeItemAriaLabel: "Elimina {0}",
    // "Drag the item"
    dragItem: "Arrastra el elemento",
    // [Auto-translated] "Expand nested choices"
    expandNestedChoices: "Expandir las opciones anidadas",
    // [Auto-translated] "Collapse nested choices"
    collapseNestedChoices: "Colapso de las elecciones anidadas",
    // [Auto-translated] "Expand nested choices of {0}"
    expandNestedChoicesAriaLabel: "Expande las opciones anidadas de {0}",
    // [Auto-translated] "Collapse nested choices of {0}"
    collapseNestedChoicesAriaLabel: "Colapsar las elecciones anidadas de {0}",
    // [Auto-translated] "Show description"
    showDescription: "Descripción del programa",
    // [Auto-translated] "Hide description"
    hideDescription: "Descripción del escondite",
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
    fastEntryPlaceholder: "Puedes introducir datos en el siguiente formato:\nvalue1|text\nvalue2",
    // "Please select the action"
    conditionActionEmpty: "Por favor seleccione la acción",
    // "Select a question..."
    conditionSelectQuestion: "Seleccionar pregunta ...",
    // "Select a page..."
    conditionSelectPage: "Seleccionar página ...",
    // "Select a panel..."
    conditionSelectPanel: "Seleccionar panel ...",
    // "Press ctrl+space to get expression completion hint"
    aceEditorHelp: "Presione CTRL + ESPACIO para obtener sugerencia de completar la expresión",
    // "Review before submit"
    showPreviewBeforeComplete: "Previsualizar respuestas entes de enviar la encuesta",
    // [Auto-translated] "Enabled by a condition"
    overridingPropertyPrefix: "Habilitado por una condición",
    // [Auto-translated] "Reset"
    resetToDefaultCaption: "Restablecimiento",
    // "Please enter a value"
    propertyIsEmpty: "Porfavor introduzca un valor",
    // "Please enter a unique value"
    propertyIsNoUnique: "Por favor ingrese un valor único",
    // "Please enter a unique name"
    propertyNameIsNotUnique: "Por favor ingrese un nombre único",
    // "Do not use reserved words: \"item\", \"choice\", \"panel\", \"row\"."
    propertyNameIsIncorrect: "No utilice palabras reservadas: \"elemento\", \"elección\", \"panel\", \"fila\".",
    // "You don't have any items yet"
    listIsEmpty: "Añadir un nuevo artículo",
    // "You don't have any choices yet"
    "listIsEmpty@choices": "No se han añadido opciones todavía",
    // [Auto-translated] "No custom rating values"
    "listIsEmpty@rateValues": "No hay valores de valoración personalizados",
    // [Auto-translated] "No custom labels"
    "listIsEmpty@customLabels": "No hay etiquetas personalizadas",
    // [Auto-translated] "No areas"
    "listIsEmpty@areas": "Sin zonas",
    // [Auto-translated] "No columns"
    "listIsEmpty@columns": "Sin columnas",
    // [Auto-translated] "No layout columns"
    "listIsEmpty@gridLayoutColumns": "No hay columnas de distribución",
    // [Auto-translated] "No rows"
    "listIsEmpty@rows": "Sin filas",
    // [Auto-translated] "No validation rules"
    "listIsEmpty@validators": "Sin reglas de validación",
    // [Auto-translated] "No custom variables"
    "listIsEmpty@calculatedValues": "Sin variables personalizadas",
    // [Auto-translated] "No triggers"
    "listIsEmpty@triggers": "Sin desencadenantes",
    // [Auto-translated] "No conditional markup"
    "listIsEmpty@completedHtmlOnCondition": "Sin marcado condicional",
    // [Auto-translated] "No links"
    "listIsEmpty@navigateToUrlOnCondition": "Sin enlaces",
    // [Auto-translated] "No pages"
    "listIsEmpty@pages": "Sin páginas",
    // [Auto-translated] "No sort levels"
    "listIsEmpty@sortCriteria": "No hay niveles de suerte",
    // [Auto-translated] "No presets"
    "listIsEmpty@filterPresets": "Sin ajustes preestablecidos",
    // [Auto-translated] "No fields"
    "listIsEmpty@filterFields": "Sin campos",
    // "Add new choice"
    "addNew@choices": "Añade una opción",
    // [Auto-translated] "Add rating value"
    "addNew@rateValues": "Valor de valoración añadida",
    // [Auto-translated] "Add label"
    "addNew@customLabels": "Añadir etiqueta",
    // [Auto-translated] "Add area"
    "addNew@areas": "Añadir área",
    // [Auto-translated] "Add column"
    "addNew@columns": "Añadir columna",
    // [Auto-translated] "Add row"
    "addNew@rows": "Añadir fila",
    // [Auto-translated] "Add rule"
    "addNew@validators": "Regla de añadir",
    // [Auto-translated] "Add variable"
    "addNew@calculatedValues": "Añadir variable",
    // [Auto-translated] "Add trigger"
    "addNew@triggers": "Disparador adicional",
    // [Auto-translated] "Add markup"
    "addNew@completedHtmlOnCondition": "Suma el marcado",
    // [Auto-translated] "Add link"
    "addNew@navigateToUrlOnCondition": "Añadir enlace",
    // [Auto-translated] "Add page"
    "addNew@pages": "Añadir página",
    // [Auto-translated] "Add sort level"
    "addNew@sortCriteria": "Añadir nivel de ordenación",
    // [Auto-translated] "Add preset"
    "addNew@filterPresets": "Añadir preajuste",
    // [Auto-translated] "Add field"
    "addNew@filterFields": "Campo Agregar",
    // "Value"
    value: "Valor",
    // "Text"
    text: "Texto",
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
      valueName: "Obtenga el valor para almacenar de la siguiente propiedad"
    },
    // "Get value to display from the following property"
    titleName: "Nombre del título",
    // "Get file URLs from the following property"
    imageLinkName: "Obtener URLs de imagen desde el siguiente campo JSON",
    // "Accept empty response"
    allowEmptyResponse: "Permitir respuestas vacías",
    // "Survey Title"
    surveyTitlePlaceholder: "Título de la encuesta de entrada aquí",
    // "Page {num}"
    pageTitlePlaceholder: "Título de la página de entrada aquí",
    // [Auto-translated] "Panel Title"
    panelTitlePlaceholder: "Título del panel",
    // [Auto-translated] "Start Page"
    startPageTitlePlaceholder: "Página de inicio",
    // "Description"
    descriptionPlaceholder: "Ingrese una descripción",
    // "Description"
    surveyDescriptionPlaceholder: "Ingrese una descripción de la encuesta",
    // "Description"
    pageDescriptionPlaceholder: "Ingrese una descripción de la página",
    // [Auto-translated] "Wrap choices"
    textWrapEnabled: "Opciones de envoltura",
    // "Enable the \"Other\" option"
    showOtherItem: "Tiene opción 'Otro'",
    // "Rename the \"Other\" option"
    otherText: "Cambiar texto 'Otro'",
    // "Enable the \"None\" option"
    showNoneItem: "Tiene opcion 'Ninguno'",
    // [Auto-translated] "Enable the \"Refuse to Answer\" option"
    showRefuseItem: "Habilite la opción \"Negarse a responder\"",
    // [Auto-translated] "Enable the \"Don't Know\" option"
    showDontKnowItem: "Habilite la opción \"No sé\"",
    // "Rename the \"None\" option"
    noneText: "Cambiar texto 'Ninguno'",
    // "Enable the \"Select All\" option"
    showSelectAllItem: "Tiene opción 'Selecionar todo'",
    // "Rename the \"Select All\" option"
    selectAllText: "Cambiar texto de 'Seleccionar todo'",
    // "Minimum value for auto-generated items"
    choicesMin: "Valor mínimo para artículos generados automáticos",
    // "Maximum value for auto-generated items"
    choicesMax: "Valor máximo para artículos generados automáticos",
    // "Step value for auto-generated items"
    choicesStep: "La diferencia entre los artículos generados automáticos",
    // "Name"
    name: "Nombre",
    // "Title"
    title: "Título",
    // "Cell input type"
    cellType: "Tipo de célula",
    // "Column count"
    colCount: "Recuento de columnas",
    // "Choice order"
    choicesOrder: "Seleccione el orden de las opciones",
    // [Auto-translated] "Allow custom choices"
    allowCustomChoices: "Permitir opciones personalizadas",
    // [Auto-translated] "\"Create Custom Choice\" command text"
    createCustomChoiceText: "Texto del comando \"Crear elección personalizada\"",
    // "Visible"
    visible: "¿Es visible?",
    // "Required"
    isRequired: "¿Se requiere?",
    // [Auto-translated] "Require a positive answer"
    requireTrue: "Requiere una respuesta positiva",
    // [Auto-translated] "Mark as required"
    markRequired: "Marcar según sea necesario",
    // [Auto-translated] "Remove the required mark"
    removeRequiredMark: "Quitar la marca requerida",
    // "Require an answer in each row"
    eachRowRequired: "Requerir respuesta para todas las filas",
    // [Auto-translated] "Prevent duplicate responses in rows"
    eachRowUnique: "Evitar respuestas duplicadas en filas",
    // "Error message for required questions"
    requiredErrorText: "Texto de error requerido",
    // [Auto-translated] "Error message when Yes is required"
    requireTrueErrorText: "Mensaje de error cuando se requiere Sí",
    // "Display the question on a new line"
    startWithNewLine: "¿Empieza con la nueva línea?",
    // "Rows"
    rows: "Número de filas",
    // "Columns"
    cols: "Recuento de columnas",
    // "Placeholder text within input field"
    placeholder: "Placeholder de entrada",
    // "Show preview area"
    showPreview: "Mostrar área de vista previa",
    // "Store file content in JSON result as text"
    storeDataAsText: "Tienda el contenido del archivo en el resultado de JSON como texto",
    // "Maximum file size (in bytes)"
    maxSize: "Tamaño máximo de archivo en bytes",
    // [Auto-translated] "Maximum number of files"
    maxFiles: "Número máximo de archivos",
    // "Row count"
    rowCount: "Número de filas",
    // [Auto-translated] "Rows per page"
    pageSize: "Filas por página",
    // [Auto-translated] "Allow users to sort rows"
    allowSort: "Permitir a los usuarios ordenar filas",
    // [Auto-translated] "Maximum sort levels"
    maxSortLevel: "Niveles máximos de ordenación",
    // [Auto-translated] "Default sort order"
    sortCriteria: "Orden de ordenamiento por defecto",
    // [Auto-translated] "Show sort bar"
    showSortBar: "Barra de ordenación de mostrar",
    // "Columns layout"
    columnLayout: "Diseño de columnas",
    // "\"Add Row\" button alignment"
    addRowButtonLocation: "Añadir la ubicación del botón de la fila",
    // [Auto-translated] "Transpose rows to columns"
    transposeData: "Transponer filas a columnas",
    // "\"Add Row\" button text"
    addRowText: "Añadir texto de botón de fila",
    // "\"Remove Row\" button text"
    removeRowText: "Eliminar el texto del botón de fila",
    // [Auto-translated] "Input field title pattern"
    singleInputTitleTemplate: "Patrón de título de campo de entrada",
    // "Minimum rating value"
    rateMin: "Valor mínimo",
    // "Maximum rating value"
    rateMax: "Valor máximo",
    // "Step value"
    rateStep: "Rango de los valores",
    // "Minimum value label"
    minRateDescription: "Descripción del valor mínimo",
    // "Maximum value label"
    maxRateDescription: "Descripción del valor máximo",
    // "Input type"
    inputType: "Tipo de entrada",
    // "Default Answer"
    defaultValue: "Valor por defecto",
    // "Default texts"
    cellsDefaultRow: "Textos de celdas predeterminados",
    // "Maximum character limit"
    maxLength: "Longitud máxima",
    // "and"
    and: "y",
    // "or"
    or: "o",
    // "Remove"
    remove: "Eliminar",
    // "Add Condition"
    addCondition: "Añadir condición",
    // "Select a question to start configuring conditions."
    emptyLogicPopupMessage: "Selecciona una pegunta para epezar a configurar condiciones.",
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
    includeIntoResult: "Incluir en los resultados de la encuesta",
    // [Auto-translated] "Calculate only on survey completion"
    calculateOnComplete: "Calcular solo al completar la encuesta",
    // "Make the title and description visible"
    showTitle: "Mostrar / Ocultar Título",
    // "Select a survey language"
    locale: "Idioma predeterminado",
    // "Select device type"
    simulator: "Elige dispositivo",
    // "Switch to landscape orientation"
    landscapeOrientation: "Orientación horizontal ",
    // "Switch to portrait orientation"
    portraitOrientation: "Cambiar a orientatión retrato",
    // "Clear hidden question values"
    clearInvisibleValues: "Claros valores invisibles",
    // "Limit to one response"
    cookieName: "Nombre de la cookie (para deshabilitar la encuesta de ejecución dos veces localmente)",
    // "Auto-save survey progress on page change"
    partialSendEnabled: "Enviar resultados de encuestas en la página Siguiente",
    // "Save the \"Other\" option value as a separate property"
    storeOthersAsComment: "Almacenar 'Otros' valor en campo separado",
    // "Show page titles"
    showPageTitles: "Mostrar descripción de la página",
    // "Show page numbers"
    showPageNumbers: "Mostrar números de página",
    // "\"Previous Page\" button text"
    pagePrevText: "Página de texto del botón anterior",
    // "\"Next Page\" button text"
    pageNextText: "Página Siguiente botón de texto",
    // "\"Complete Survey\" button text"
    completeText: "Texto completo del botón",
    // "\"Review Answers\" button text"
    previewText: "Vista previa del botón del botón",
    // "\"Edit Answer\" button text"
    editText: "Editar botón de texto",
    // "\"Start Survey\" button text"
    startSurveyText: "Texto de inicio de la encuesta",
    // "Show navigation buttons"
    showNavigationButtons: "Mostrar botones de navegación (navegación predeterminada)",
    // [Auto-translated] "Navigation buttons alignment"
    navigationButtonsLocation: "Alineación de los botones de navegación",
    // "Show the \"Previous Page\" button"
    showPrevButton: "Mostrar botón anterior (el usuario puede volver a la página anterior)",
    // "First page is a start page"
    firstPageIsStartPage: "La primera página en la encuesta es una página iniciada",
    // "Show the \"Thank You\" page"
    showCompletePage: "Mostrar la página completa al final (HTML finalizado)",
    // "Auto-advance to the next page"
    autoAdvanceEnabled: "Al responder todas las preguntas, vaya a la página siguiente automáticamente",
    // [Auto-translated] "Complete the survey automatically"
    autoAdvanceAllowComplete: "Completar la encuesta automáticamente",
    // "Show the progress bar"
    showProgressBar: "Mostrar barra de progreso",
    // [Auto-translated] "Progress bar alignment"
    progressBarLocation: "Alineación de la barra de progreso",
    // "Question title alignment"
    questionTitleLocation: "Ubicación del título de la pregunta",
    // "Question title width"
    questionTitleWidth: "Ancho del título de la pregunta",
    // "Required symbol(s)"
    requiredMark: "La pregunta requerida (s) símbolo (s)",
    // "Question title template, default is: '{no}. {require} {title}'"
    questionTitleTemplate: "Plantilla de título de la pregunta, el valor predeterminado es: '{no}.{requiere} {título} '",
    // "Error message alignment"
    questionErrorLocation: "Ubicación de error de la pregunta",
    // "Focus first question on a new page"
    autoFocusFirstQuestion: "Enfoca la primera pregunta al cambiar la página",
    // [Auto-translated] "Enable choice shortcuts"
    choiceShortcutsEnabled: "Activar accesos directos de elección",
    // [Auto-translated] "Show keyboard hints"
    showKeyboardHints: "Consejos para mostrar el teclado",
    // "Question order"
    questionOrder: "Orden de elementos en la página",
    // "Time limit to complete the survey"
    timeLimit: "Tiempo máximo para terminar la encuesta",
    // "Time limit to complete one page"
    timeLimitPerPage: "Tiempo máximo para terminar una página en la encuesta",
    // [Auto-translated] "Use a timer"
    showTimer: "Usar un temporizador",
    // "Timer alignment"
    timerLocation: "Mostrar panel de temporizador",
    // "Timer mode"
    timerInfoMode: "Mostrar modo de panel del temporizador",
    // "Enable entry addition"
    allowAddPanel: "Permitir agregar un panel",
    // "Enable entry removal"
    allowRemovePanel: "Permitir eliminar el panel",
    // "\"Add Entry\" button text"
    addPanelText: "Añadiendo texto del panel",
    // "\"Remove Entry\" button text"
    removePanelText: "Eliminar texto del panel",
    // "Show all elements on one page"
    isSinglePage: "Mostrar todos los elementos en una página",
    // "HTML markup"
    html: "Html",
    // "Answer"
    setValue: "Respuesta",
    // "Storage format"
    dataFormat: "Formato imagen",
    // "Enable row addition"
    allowAddRows: "Permitir añadir filas",
    // "Enable row removal"
    allowRemoveRows: "Permitir eliminar filas",
    // "Enable row reordering"
    allowRowReorder: "Permitor drag and drop de filas",
    // "Does not apply if you specify the exact display area width or height."
    responsiveImageSizeHelp: "No aplica si especificas el ancho o alto exacto de la imagen.",
    // "Minimum display area width"
    minImageWidth: "Ancho de imagen mínimo",
    // "Maximum display area width"
    maxImageWidth: "Ancho de imagen máximo",
    // "Minimum display area height"
    minImageHeight: "Alto de imagen mínimo",
    // "Maximum display area height"
    maxImageHeight: "Alto de imagen máximo",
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
    regex: "Expresión regular",
    surveyvalidator: {
      // [Auto-translated] "Notification message for invalid input"
      text: "Mensaje de notificación para entrada inválida",
      // [Auto-translated] "Valid when"
      expression: "Válido cuando",
      // [Auto-translated] "Notification type"
      notificationType: "Tipo de notificación",
      // [Auto-translated] "Maximum length (in characters)"
      maxLength: "Longitud máxima (en caracteres)"
    },
    // "Total row header"
    totalText: "Texto total",
    // "Aggregation method"
    totalType: "Tipo total",
    // "Total value expression"
    totalExpression: "Expresión total",
    // "Total value display format"
    totalDisplayStyle: "Estilo de visualización total",
    // "Currency"
    totalCurrency: "Moneda total",
    // "Formatted string"
    totalFormat: "Formato total",
    // "Survey logo"
    logo: "Logo (URL o cadene codificada en base64)",
    // "Survey layout"
    questionsOnPageMode: "Estructura de la encuesta",
    // "Restrict answer length"
    maxTextLength: "Longitud máxima de la respuesta (en caracteres)",
    // "Restrict comment length"
    maxCommentLength: "Longitud máxima de comentario (en caracteres)",
    // [Auto-translated] "Comment area height (in lines)"
    commentAreaRows: "Altura del área de comentarios (en líneas)",
    // "Auto-expand text areas"
    autoGrowComment: "Auto-expand de comentario si es necesario",
    // [Auto-translated] "Allow users to resize text areas"
    allowResizeComment: "Permitir a los usuarios cambiar el tamaño de las áreas de texto",
    // "Update input field values"
    textUpdateMode: "Actualizar valor del texto de la pregunta",
    // [Auto-translated] "Input mask type"
    maskType: "Tipo de máscara de entrada",
    // "Set focus on the first invalid answer"
    autoFocusFirstError: "Fijar foco en la primera respuesta no válida",
    // "Run validation"
    checkErrorsMode: "Ejecutar validación",
    // [Auto-translated] "Validate empty fields on lost focus"
    validateVisitedEmptyFields: "Validar campos vacíos en caso de pérdida de foco",
    // "Redirect to an external link after submission"
    navigateToUrl: "Navegar a URL",
    // "Dynamic external link"
    navigateToUrlOnCondition: "URL dinámica",
    // "Markup to show if the user already filled out this survey"
    completedBeforeHtml: "Markup para mostrar si el usuario ya completó la encuesta",
    // "\"Thank You\" page markup"
    completedHtml: "Markup de página de encuesta completada",
    // "Dynamic \"Thank You\" page markup"
    completedHtmlOnCondition: "Markup de página de encuesta dinámica completada",
    // "Markup to show while survey model is loading"
    loadingHtml: "Markup para mostrar mienstras que la encuesta se está cargando",
    // "Comment area text"
    commentText: "Area de texto de comentario",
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
    allowImagesPreview: "Previsualizar imágenes",
    // [Auto-translated] "Accepted file categories"
    acceptedCategories: "Categorías de archivo aceptadas",
    // [Auto-translated] "Additional file extensions"
    acceptedTypes: "Extensiones de archivo adicionales",
    // "Wait for upload to complete"
    waitForUpload: "Espera a que se complete la carga",
    // "Row details alignment"
    detailPanelMode: "Localización del panel de detalle",
    // "Minimum row count"
    minRowCount: "Mínimo número de filas",
    // "Maximum row count"
    maxRowCount: "Máximo número de filas",
    // [Auto-translated] "Row count expression"
    rowCountExpression: "Expresión de recuento de filas",
    // "Confirm row removal"
    confirmDelete: "Confirmar borrado de fila",
    // "Confirmation message"
    confirmDeleteText: "Mensaje de confirmación",
    // "Initial number of entries"
    panelCount: "Número incial de panel",
    // "Minimum number of entries"
    minPanelCount: "Número mínimo de paneles",
    // "Maximum number of entries"
    maxPanelCount: "Número máximo de paneles",
    // [Auto-translated] "Entry count expression"
    panelCountExpression: "Expresión de recuento de entradas",
    // "Initial entry state"
    panelsState: "Estado de expansión del panel interno",
    // "\"Previous Entry\" button text"
    prevPanelText: "Tooltip del botón de panel previo",
    // "\"Next Entry\" button text"
    nextPanelText: "Tooltip del botón de siguiente panel",
    // "\"Remove Entry\" button alignment"
    removePanelButtonLocation: "Localización del botón eliminar panel",
    // "Hide the question if it has no rows"
    hideIfRowsEmpty: "Ocultar pregunta si no hay más filas",
    // "Hide columns if there are no rows"
    hideColumnsIfEmpty: "Ocultar columnas si no hay filas",
    // [Auto-translated] "Custom rating values"
    rateValues: "Valores de clasificación personalizados",
    // [Auto-translated] "Rating count"
    rateCount: "Recuento de calificaciones",
    // [Auto-translated] "Rating configuration"
    autoGenerate: "Configuración de clasificación",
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
      minValueExpression: "Expresión de valor mínimo",
      // [Auto-translated] "Max value expression"
      maxValueExpression: "Expresión de valor máximo",
      // [Auto-translated] "Scale labels configuration"
      autoGenerate: "Configuración de etiquetas de escala",
      // [Auto-translated] "Slider type"
      sliderType: "Tipo de control deslizante",
      // [Auto-translated] "Min range length"
      minRangeLength: "Longitud mínima del rango",
      // [Auto-translated] "Max range length"
      maxRangeLength: "Longitud máxima de rango",
      // [Auto-translated] "Custom labels"
      customLabels: "Etiquetas personalizadas",
      // [Auto-translated] "Label format"
      labelFormat: "Formato de etiqueta",
      // [Auto-translated] "Tooltip format"
      tooltipFormat: "Formato de información sobre herramientas"
    },
    imagemap: {
      // [Auto-translated] "Image URL"
      imageLink: "URL de la imagen",
      // [Auto-translated] "Areas"
      areas: "Zonas",
      // [Auto-translated] "Allow multiple selections"
      multiSelect: "Permitir múltiples selecciones",
      // [Auto-translated] "Value property name"
      valuePropertyName: "Nombre de la propiedad de valor",
      // [Auto-translated] "Shape"
      shape: "Forma",
      // [Auto-translated] "Idle fill color"
      idleFillColor: "Color de relleno en reposo",
      // [Auto-translated] "Idle stroke color"
      idleStrokeColor: "Color de la carrera en ralentí",
      // [Auto-translated] "Idle stroke width"
      idleStrokeWidth: "Ancho de carrera en ralentí",
      // [Auto-translated] "Hover fill color"
      hoverFillColor: "Color de relleno flotante",
      // [Auto-translated] "Hover stroke color"
      hoverStrokeColor: "Color de trazo flotante",
      // [Auto-translated] "Hover stroke width"
      hoverStrokeWidth: "Ancho de la carrera en vuelo estacionario",
      // [Auto-translated] "Selected fill color"
      selectedFillColor: "Color de relleno seleccionado",
      // [Auto-translated] "Selected stroke color"
      selectedStrokeColor: "Color de trazo seleccionado",
      // [Auto-translated] "Selected stroke width"
      selectedStrokeWidth: "Ancho de trazo seleccionado",
      // [Auto-translated] "Maximum selected areas"
      maxSelectedAreas: "Áreas seleccionadas máximas",
      // [Auto-translated] "Minimum selected areas"
      minSelectedAreas: "Áreas mínimas seleccionadas"
    },
    imagemaparea: {
      // [Auto-translated] "Value"
      value: "Valor",
      // [Auto-translated] "Shape"
      shape: "Forma",
      // [Auto-translated] "Coordinates"
      coords: "Coordenadas",
      // [Auto-translated] "Idle fill color"
      idleFillColor: "Color de relleno en reposo",
      // [Auto-translated] "Idle stroke color"
      idleStrokeColor: "Color de la carrera en ralentí",
      // [Auto-translated] "Idle stroke width"
      idleStrokeWidth: "Ancho de carrera en ralentí",
      // [Auto-translated] "Hover fill color"
      hoverFillColor: "Color de relleno flotante",
      // [Auto-translated] "Hover stroke color"
      hoverStrokeColor: "Color de trazo flotante",
      // [Auto-translated] "Hover stroke width"
      hoverStrokeWidth: "Ancho de la carrera en vuelo estacionario",
      // [Auto-translated] "Selected fill color"
      selectedFillColor: "Color de relleno seleccionado",
      // [Auto-translated] "Selected stroke color"
      selectedStrokeColor: "Color de trazo seleccionado",
      // [Auto-translated] "Selected stroke width"
      selectedStrokeWidth: "Ancho de trazo seleccionado"
    },
    file: {
      // [Auto-translated] "Image height"
      imageHeight: "Altura de la imagen",
      // [Auto-translated] "Image width"
      imageWidth: "Ancho de la imagen",
      // [Auto-translated] "Confirm file deletion"
      confirmDelete: "Confirmar eliminación de archivo"
    },
    // "Hide the question if it has no choices"
    hideIfChoicesEmpty: "Ocultar la pregunta si no contiene opciones",
    // "Minimum width"
    minWidth: "Anchura mímima (en valores aceptados CSS)",
    // "Maximum width"
    maxWidth: "Anchura máxima (en valores aceptados CSS)",
    // "Width"
    width: "Ancho (en valores aceptados CSS)",
    // "Show column headers"
    showHeader: "Mostrar cabeceras de columna",
    // "Show horizontal scrollbar"
    horizontalScroll: "Mostrar scrollbar horizontal",
    // "Minimum column width"
    columnMinWidth: "Anchura mímima de columna (en valores aceptados CSS)",
    // "Row header width"
    rowTitleWidth: "Anchura de cabecera de fila (en valores aceptados CSS)",
    // "Value to store when \"True\" is selected"
    valueTrue: "Valor \"verdadero\"",
    // "Value to store when \"False\" is selected"
    valueFalse: "Valor \"falso\"",
    // "\"Value is below minimum\" error message"
    minErrorText: "Mensaje de error \"El valor está por debajo del mínimo\"",
    // "\"Value exceeds maximum\" error message"
    maxErrorText: "Mensaje de error \"El valor supera el máximo\"",
    // [Auto-translated] "\"Value does not match step size\" error message"
    stepErrorText: "Mensaje de error \"El valor no coincide con el tamaño del paso\"",
    // "\"Empty comment\" error message"
    otherErrorText: "Mensaje de error \"Comentario vacío\"",
    // "Error message for duplicate responses"
    keyDuplicationError: "Mensaje de error \"Valor de clave no único\"",
    // [Auto-translated] "Minimum choices to select"
    minSelectedChoices: "Opciones mínimas para seleccionar",
    // [Auto-translated] "Maximum choices to select"
    maxSelectedChoices: "Máximo de opciones para seleccionar",
    // "Logo width"
    logoWidth: "Ancho de Logo (en valores aceptados CSS)",
    // "Logo height"
    logoHeight: "Alto de Logo (en valores aceptados CSS)",
    // "Read-only"
    readOnly: "Sólo-lectura",
    // [Auto-translated] "Read-only mode"
    readOnlyMode: "Modo de solo lectura",
    // "Disable the read-only mode if"
    enableIf: "Editable si",
    // "\"No rows\" message"
    noRowsText: "Mensaje \"Sin filas\"",
    // "Separate special choices"
    separateSpecialChoices: "Opciones de separación especiales (None, Other, Select All)",
    // "Copy choices from the following question"
    choicesFromQuestion: "Copiar opciones de la siguiente pregunta",
    // "Which choice options to copy"
    choicesFromQuestionMode: "Qué opciones a copiar?",
    // [Auto-translated] "Use values from the following matrix column or panel question as choice IDs"
    choiceValuesFromQuestion: "Utilice los valores de la siguiente columna de matriz o pregunta de panel como ID de opción",
    // [Auto-translated] "Use values from the following matrix column or panel question as choice texts"
    choiceTextsFromQuestion: "Utilice los valores de la siguiente columna de matriz o pregunta de panel como textos de elección",
    // [Auto-translated] "Display page titles in the progress bar"
    progressBarShowPageTitles: "Mostrar los títulos de las páginas en la barra de progreso",
    // [Auto-translated] "Display navigation text in the progress bar"
    progressBarShowNavigationText: "Mostrar el texto de navegación en la barra de progreso",
    // [Auto-translated] "Navigation text alignment"
    progressBarNavigationTextLocation: "Alineación de texto de navegación",
    // [Auto-translated] "Display page numbers in the progress bar"
    progressBarShowPageNumbers: "Mostrar números de página en la barra de progreso",
    // "Add a comment box"
    showCommentArea: "Mostrar el área de comentarios",
    // [Auto-translated] "Placeholder text for the comment box"
    commentPlaceholder: "Texto de marcador de posición para el cuadro de comentarios",
    // [Auto-translated] "Show the labels as extreme values"
    displayRateDescriptionsAsExtremeItems: "Mostrar las etiquetas como valores extremos",
    // "Row order"
    rowOrder: "Orden de filas",
    // "Nested column count"
    columnColCount: "Número de columnas anidadas",
    // "Correct Answer"
    correctAnswer: "Respuesta correcta",
    // "Default Values"
    defaultPanelValue: "Valores por defecto",
    // "Cell Texts"
    cells: "Textos de celda",
    // [Auto-translated] "Select a file or paste a file link..."
    fileInputPlaceholder: "Seleccione un archivo o pegue un enlace de archivo...",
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
      text: "Texto alternativo"
    },
    // "Logo alignment"
    logoPosition: "Posición del logotipo",
    // [Auto-translated] "Preview mode"
    previewMode: "Modo de vista previa",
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
      entries: "Inscripciones",
      // "Choice Options"
      choices: "Opciones",
      // "Items"
      items: "Artículos",
      // "Visible If"
      visibleIf: "Visible si",
      // "Editable If"
      enableIf: "Habilitar si",
      // "Required If"
      requiredIf: "Requerido si",
      // "Rating Values"
      rateValues: "Valores de la tasa",
      // [Auto-translated] "Slider Settings"
      sliderSettings: "Configuración del control deslizante",
      // [Auto-translated] "Filter Settings"
      filterSettings: "Configuración del filtro",
      // [Auto-translated] "Filter Presets"
      filterPresets: "Preajustes de filtro",
      // "Choices from a Web Service"
      choicesByUrl: "Opciones de la web",
      // "Numbering"
      numbering: "Numeración",
      // "Validators"
      validators: "Validadores",
      // "Navigation"
      navigation: "Navegación",
      // "Question Settings"
      question: "Pregunta",
      // "Pages"
      pages: "Páginas",
      // [Auto-translated] "Regional Formats"
      regionalFormat: "Formatos regionales",
      // "Quiz Mode"
      timer: "Horas / cuestionario",
      // "Calculated Values"
      calculatedValues: "Valores calculados",
      // "Triggers"
      triggers: "Disparadores",
      // "Title template"
      templateTitle: "Título de la plantilla",
      // "Totals"
      totals: "Totales",
      // "Conditions"
      logic: "Lógica",
      // [Auto-translated] "Input Mask Settings"
      mask: "Configuración de la máscara de entrada",
      layout: {
        // [Auto-translated] "Panel Layout"
        panel: "Diseño de panel",
        // [Auto-translated] "Layout"
        question: "Diseño",
        // [Auto-translated] "Layout"
        base: "Diseño"
      },
      // "Data"
      data: "Datos",
      // "Validation"
      validation: "Validación",
      // "Individual Cell Texts"
      cells: "Células",
      // "\"Thank You\" Page"
      showOnCompleted: "Mostrar en completado",
      // "Logo in the Survey Header"
      logo: "Logo en el título de la encuesta",
      // "Expression"
      expression: "Expresión",
      // [Auto-translated] "Question Settings"
      questionSettings: "Configuración de la pregunta",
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
    choicesVisibleIf: "Opciones son visibles si",
    // "Make choices selectable if"
    choicesEnableIf: "Opciones son seleccionables si",
    // "Increase the inner indent"
    innerIndent: "Añadir indents internos",
    // [Auto-translated] "Use answers from the last entry as default"
    copyDefaultValueFromLastEntry: "Usar las respuestas de la última entrada como predeterminadas",
    // "Type expression here..."
    emptyExpressionPlaceHolder: "Escribir expresión aquí...",
    // "Clear hidden question values"
    clearIfInvisible: "Limpiar el valor si la pregunta se oculta",
    // "Store values in the following property"
    valuePropertyName: "Valor del nombre de propiedad",
    // "Enable search-as-you-type"
    searchEnabled: "Habilitar búsqueda",
    // "Hide selected items"
    hideSelectedItems: "Ocultar elementos seleccionados",
    // [Auto-translated] "Collapse the dropdown upon selection"
    closeOnSelect: "Contraer el menú desplegable al seleccionarlo",
    // "Vertical alignment within cells"
    verticalAlign: "Alineación vertical",
    // "Alternate row colors"
    alternateRows: "Alternar filas",
    // "Make columns visible if"
    columnsVisibleIf: "Columnas son visibles si",
    // "Make rows visible if"
    rowsVisibleIf: "Filas son visibes si",
    // [Auto-translated] "Placeholder text for the comment box"
    otherPlaceholder: "Texto de marcador de posición para el cuadro de comentarios",
    // [Auto-translated] "Placeholder text for Local file"
    filePlaceholder: "Texto de marcador de posición para archivo local",
    // [Auto-translated] "Placeholder text for Camera"
    photoPlaceholder: "Texto de marcador de posición para la cámara",
    // [Auto-translated] "Placeholder text for Local file or Camera"
    fileOrPhotoPlaceholder: "Texto de marcador de posición para archivo local o cámara",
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
    imageHeight_placeholder: "Automático",
    // "auto"
    imageWidth_placeholder: "Automático",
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
      panelBackgroundTransparency: "Opacidad del panel y del cuadro de preguntas",
      // [Auto-translated] "Input element opacity"
      questionBackgroundTransparency: "Opacidad del elemento de entrada",
      // [Auto-translated] "Survey font size"
      fontSize: "Tamaño de fuente de la encuesta",
      // [Auto-translated] "Survey scale factor"
      scale: "Factor de escala de la encuesta",
      // [Auto-translated] "Corner radius"
      cornerRadius: "Radio de esquina",
      // [Auto-translated] "Advanced mode"
      advancedMode: "Modo avanzado",
      // [Auto-translated] "Title font"
      pageTitle: "Fuente del título",
      // [Auto-translated] "Description font"
      pageDescription: "Descripción fuente",
      // [Auto-translated] "Title font"
      questionTitle: "Fuente del título",
      // [Auto-translated] "Description font"
      questionDescription: "Descripción fuente",
      // [Auto-translated] "Font"
      inputContent: "Fuente",
      // [Auto-translated] "Opacity"
      backgroundOpacity: "Opacidad", // Auto-generated string
      // [Auto-translated] "Survey font family"
      "--sjs2-typography-font-family-text": "Familia de fuentes de encuesta",
      // [Auto-translated] "Background color"
      "--sjs2-color-utility-surface-survey": "Color de fondo",
      // [Auto-translated] "Accent background colors"
      "--sjs2-color-project-brand-600": "Colores de fondo de acento",
      // [Auto-translated] "Accent foreground colors"
      "--sjs2-color-fg-brand-on-primary": "Colores de acento en primer plano",
      // [Auto-translated] "Error message colors"
      "--sjs2-color-bg-alert-primary": "Colores de mensajes de error",
      // [Auto-translated] "Shadow effects"
      "--sjs2-border-effect-surface-default": "Efectos de sombra",
      // [Auto-translated] "Shadow effects"
      "--sjs2-border-effect-component-formbox-default": "Efectos de sombra",
      // [Auto-translated] "Colors"
      "--sjs2-color-component-input-default-line": "Colores"
    },
    "header@header": {
      // [Auto-translated] "View"
      headerView: "Vista",
      // [Auto-translated] "Logo alignment"
      logoPosition: "Alineación del logotipo",
      // [Auto-translated] "Survey title font"
      surveyTitle: "Fuente del título de la encuesta",
      // [Auto-translated] "Survey description font"
      surveyDescription: "Fuente de descripción de la encuesta",
      // [Auto-translated] "Survey title font"
      headerTitle: "Fuente del título de la encuesta",
      // [Auto-translated] "Survey description font"
      headerDescription: "Fuente de descripción de la encuesta",
      // [Auto-translated] "Content area width"
      inheritWidthFrom: "Ancho del área de contenido",
      // [Auto-translated] "Text width"
      textAreaWidth: "Ancho del texto",
      // [Auto-translated] "Background color"
      backgroundColorSwitch: "Color de fondo",
      // [Auto-translated] "Background image"
      backgroundImage: "Imagen de fondo",
      // [Auto-translated] "Opacity"
      backgroundImageOpacity: "Opacidad",
      // [Auto-translated] "Overlap"
      overlapEnabled: "Solapar",
      // [Auto-translated] "Logo alignment"
      logoPositionX: "Alineación del logotipo",
      // [Auto-translated] "Survey title alignment"
      titlePositionX: "Alineación del título de la encuesta",
      // [Auto-translated] "Survey description alignment"
      descriptionPositionX: "Alineación de la descripción de la encuesta"
    }
  },
  // Property values
  pv: {
    // [Auto-translated] "true"
    "true": "verdadero",
    // [Auto-translated] "false"
    "false": "falso",
    // [Auto-translated] "Local file"
    file: "Archivo local",
    // [Auto-translated] "Camera"
    camera: "Cámara",
    // [Auto-translated] "Local file or Camera"
    "file-camera": "Archivo local o cámara",
    // "Inherit"
    inherit: "heredar",
    // "Inherit"
    default: "defecto",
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
    decimal: "decimal",
    // "currency"
    currency: "divisa",
    // "percent"
    percent: "porcentaje",
    // "First panel is expanded"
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
    // "text"
    text: "texto",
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
    // "When question or its panel/page gets hidden"
    onHiddenContainer: "Cuando la pregunta o su panel/página se oculta",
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
      readonly: "Solo lectura",
      // [Auto-translated] "View"
      view: "Vista"
    },
    // [Auto-translated] "Radio buttons"
    radio: "Botones de radio",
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
      text: "Mensaje de texto",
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
      auto: "Automático",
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
      user: "Frente",
      // [Auto-translated] "Rear"
      environment: "Parte trasera"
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
      archive: "Archivo",
      // [Auto-translated] "Custom"
      custom: "Costumbre"
    },
    autocomplete: {
      // [Auto-translated] "Full Name"
      name: "Nombre completo",
      // [Auto-translated] "Prefix"
      "honorific-prefix": "Prefijo",
      // [Auto-translated] "First Name"
      "given-name": "Nombre",
      // [Auto-translated] "Middle Name"
      "additional-name": "Segundo nombre",
      // [Auto-translated] "Last Name"
      "family-name": "Apellido",
      // [Auto-translated] "Suffix"
      "honorific-suffix": "Sufijo",
      // [Auto-translated] "Nickname"
      nickname: "Apodo",
      // [Auto-translated] "Job Title"
      "organization-title": "Título del trabajo",
      // [Auto-translated] "User Name"
      username: "Nombre de usuario",
      // [Auto-translated] "New Password"
      "new-password": "Nueva contraseña",
      // [Auto-translated] "Current Password"
      "current-password": "Contraseña actual",
      // [Auto-translated] "Organization Name"
      organization: "Nombre de la organización",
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
      "country-name": "Nombre del país",
      // [Auto-translated] "Postal Code"
      "postal-code": "Código postal",
      // [Auto-translated] "Cardholder Name"
      "cc-name": "Nombre del titular de la tarjeta",
      // [Auto-translated] "Cardholder First Name"
      "cc-given-name": "Nombre del titular de la tarjeta",
      // [Auto-translated] "Cardholder Middle Name"
      "cc-additional-name": "Segundo nombre del titular de la tarjeta",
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
      auto: "Automático",
      // [Auto-translated] "Left"
      left: "Izquierda",
      // [Auto-translated] "Right"
      right: "Derecha"
    },
    // "All"
    all: "todas",
    // "Page"
    page: "página",
    // "Survey"
    survey: "encuesta",
    // "When switching to the next page"
    onNextPage: "Al cambiar página",
    // "After an answer is changed"
    onValueChanged: "Al cambiar valor",
    questionsOnPageMode: {
      // [Auto-translated] "Original structure"
      standard: "Estructura original",
      // [Auto-translated] "Show all questions on one page"
      singlePage: "Mostrar todas las preguntas en una sola página",
      // [Auto-translated] "Show single question per page"
      questionPerPage: "Mostrar una sola pregunta por página",
      // [Auto-translated] "Show single input field per page"
      inputPerPage: "Mostrar un solo campo de entrada por página"
    },
    // [Auto-translated] "Show all questions"
    allQuestions: "Mostrar todas las preguntas",
    // [Auto-translated] "Show answered questions only"
    answeredQuestions: "Mostrar solo las preguntas respondidas",
    // "Completed pages"
    pages: "páginas",
    // "Answered questions"
    questions: "preguntas",
    // "Answered required questions"
    requiredQuestions: "preguntas requeridas",
    // "Valid answers"
    correctQuestions: "preguntas correctas",
    // "Completed pages (button UI)"
    buttons: "botones",
    // "Under the input field"
    underInput: "debajo de la respuesta",
    // "Under the question title"
    underTitle: "debajo del título",
    // [Auto-translated] "On lost focus"
    onBlur: "Sobre el enfoque perdido",
    // "While typing"
    onTyping: "Mientras se escribe",
    // "Under the row"
    underRow: "Debajo de la fila",
    // "Under the row, display one section only"
    underRowSingle: "Debajo de la fila, sólo un panel es visible",
    // "Auto"
    auto: "Automático",
    // [Auto-translated] "Always"
    always: "Siempre",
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
      default: "Usuarios no pueden expandir o colapsar paneles",
      // "Collapse all"
      collapsed: "Todos los paneles colapsados",
      // "Expand all"
      expanded: "Todos los paneles expandidos",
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
      image: "Imagen",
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
      segmented: "Palanca segmentada",
      // [Auto-translated] "Radio buttons"
      radio: "Botones de radio",
      // [Auto-translated] "Checkbox"
      checkbox: "Casilla para marcar",
      // [Auto-translated] "Switch"
      switch: "Cambio",
      // [Auto-translated] "Custom"
      custom: "Costumbres"
    },
    rateColorMode: {
      // [Auto-translated] "Default"
      default: "Predeterminado",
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
      "true": "Generación automática",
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
      default: "Numeración automática",
      // [Auto-translated] "Auto-numbering"
      on: "Numeración automática",
      // [Auto-translated] "Reset on each page"
      onPage: "Restablecer en cada página",
      // [Auto-translated] "Reset on each panel"
      onpanel: "Restablecer en cada panel",
      // [Auto-translated] "Recursive numbering"
      recursive: "Numeración recursiva",
      // [Auto-translated] "No numbering"
      off: "Sin numeración"
    },
    descriptionLocation: {
      // [Auto-translated] "Under the question title"
      underTitle: "Bajo el título de la pregunta",
      // [Auto-translated] "Under the input field"
      underInput: "En el campo de entrada"
    },
    selectToRankAreasLayout: {
      // [Auto-translated] "Next to choices"
      horizontal: "Junto a las opciones",
      // [Auto-translated] "Above choices"
      vertical: "Opciones anteriores"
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
      initial: "Texto original en"
    },
    questionOrder: {
      // [Auto-translated] "Original"
      initial: "Texto original en"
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
      inline: "En línea"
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
      auto: "Automático",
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
      survey: "Igual que la encuesta",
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
      "false": "Predeterminado",
      // [Auto-translated] "Without Panels"
      "true": "Sin paneles"
    },
    progressBarInheritWidthFrom: {
      // [Auto-translated] "Same as survey"
      survey: "Igual que la encuesta",
      // [Auto-translated] "Same as container"
      container: "Igual que el contenedor"
    },
    showKeyboardHints: {
      // [Auto-translated] "Inherit"
      auto: "Heredaje",
      // [Auto-translated] "Hide"
      "false": "Escóndete",
      // [Auto-translated] "Show"
      "true": "Programa"
    }
  },
  // Regions of the "Regional Formats" category. Unlike survey languages, a region can be
  regionLocales: {
    // [Auto-translated] "Arabic"
    ar: "Árabe",
    // [Auto-translated] "Bulgarian"
    bg: "Búlgaro",
    // [Auto-translated] "Catalan"
    ca: "Catalán",
    // [Auto-translated] "Czech"
    cs: "Checo",
    // [Auto-translated] "Welsh"
    cy: "Galés",
    // [Auto-translated] "Danish"
    da: "Danés",
    // [Auto-translated] "German"
    de: "Alemán",
    // [Auto-translated] "Greek"
    el: "Griego",
    // [Auto-translated] "English"
    en: "Inglés",
    // [Auto-translated] "English (Australia)"
    "en-AU": "Inglés (Australia)",
    // [Auto-translated] "English (Canada)"
    "en-CA": "Inglés (Canadá)",
    // [Auto-translated] "English (United Kingdom)"
    "en-GB": "Inglés (Reino Unido)",
    // [Auto-translated] "English (Ireland)"
    "en-IE": "Inglés (Irlanda)",
    // [Auto-translated] "English (India)"
    "en-IN": "Inglés (India)",
    // [Auto-translated] "English (New Zealand)"
    "en-NZ": "Inglés (Nueva Zelanda)",
    // [Auto-translated] "English (South Africa)"
    "en-ZA": "Inglés (Sudáfrica)",
    // [Auto-translated] "Spanish"
    es: "Español",
    // [Auto-translated] "Estonian"
    et: "Estonio",
    // [Auto-translated] "Basque"
    eu: "Vasco",
    // [Auto-translated] "Persian"
    fa: "Persa",
    // [Auto-translated] "Finnish"
    fi: "Finés",
    // [Auto-translated] "Filipino"
    fil: "Filipino",
    // [Auto-translated] "French"
    fr: "Francés",
    // [Auto-translated] "French (Canada)"
    "fr-CA": "Francés (Canadá)",
    // [Auto-translated] "French (Switzerland)"
    "fr-CH": "Francés (Suiza)",
    // [Auto-translated] "Hebrew"
    he: "Hebreo",
    // [Auto-translated] "Hindi"
    hi: "Hindi",
    // [Auto-translated] "Croatian"
    hr: "Croata",
    // [Auto-translated] "Haitian Creole"
    ht: "Criollo haitiano",
    // [Auto-translated] "Hungarian"
    hu: "Húngaro",
    // [Auto-translated] "Indonesian"
    id: "Indonesio",
    // [Auto-translated] "Icelandic"
    is: "Islandés",
    // [Auto-translated] "Italian"
    it: "Italiano",
    // [Auto-translated] "Japanese"
    ja: "Japonés",
    // [Auto-translated] "Georgian"
    ka: "Georgiano",
    // [Auto-translated] "Kazakh"
    kk: "Kazajo",
    // [Auto-translated] "Korean"
    ko: "Coreano",
    // [Auto-translated] "Lithuanian"
    lt: "Lituano",
    // [Auto-translated] "Latvian"
    lv: "Letón",
    // [Auto-translated] "Macedonian"
    mk: "Macedonio",
    // [Auto-translated] "Burmese"
    mm: "Birmano",
    // [Auto-translated] "Malay"
    ms: "Malayo",
    // [Auto-translated] "Dutch"
    nl: "Neerlandés",
    // [Auto-translated] "Dutch (Belgium)"
    "nl-BE": "Neerlandés (Bélgica)",
    // [Auto-translated] "Norwegian"
    no: "Noruego",
    // [Auto-translated] "Polish"
    pl: "Polaco",
    // [Auto-translated] "Portuguese"
    pt: "Portugués",
    // [Auto-translated] "Portuguese (Brazil)"
    "pt-BR": "Portugués (Brasil)",
    // [Auto-translated] "Romanian"
    ro: "Rumano",
    // [Auto-translated] "Russian"
    ru: "Ruso",
    // [Auto-translated] "Slovak"
    sk: "Eslovaco",
    // [Auto-translated] "Slovenian"
    sl: "Esloveno",
    // [Auto-translated] "Serbian"
    sr: "Serbia",
    // [Auto-translated] "Swedish"
    sv: "Sueco",
    // [Auto-translated] "Swahili"
    sw: "Suajili",
    // [Auto-translated] "Telugu"
    tel: "Telugu",
    // [Auto-translated] "Tajik"
    tg: "Tayiko",
    // [Auto-translated] "Thai"
    th: "Tailandés",
    // [Auto-translated] "Turkish"
    tr: "Turco",
    // [Auto-translated] "Ukrainian"
    uk: "Ucraniano",
    // [Auto-translated] "Urdu"
    ur: "Urdu",
    // [Auto-translated] "Vietnamese"
    vi: "Vietnamita",
    // [Auto-translated] "Chinese"
    zh: "Chino",
    // [Auto-translated] "Chinese (Simplified)"
    "zh-CN": "Chino (Simplificado)",
    // [Auto-translated] "Chinese (Traditional)"
    "zh-TW": "Chino (tradicional)"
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
    selectPage: "Seleccione la página para probarlo:",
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
    emailvalidator: "Correo electrónico",
    // "Expression"
    expressionvalidator: "expresión",
    // "Number"
    numericvalidator: "numérica",
    // "Regex"
    regexvalidator: "regex",
    // "Text"
    textvalidator: "texto"
  },
  triggers: {
    // "Complete survey"
    completetrigger: "encuesta completa",
    // "Set answer"
    setvaluetrigger: "valor ajustado",
    // "Copy answer"
    copyvaluetrigger: "Valor de copia",
    // "Skip to question"
    skiptrigger: "Saltar a la pregunta",
    // "Run expression"
    runexpressiontrigger: "expresión de ejecución",
    // "change visibility (deprecated)"
    visibletrigger: "Cambiar visibilidad"
  },
  peplaceholder: {
    regionalformat: {
      // [Auto-translated] "Same as survey language"
      locale: "Igual que el lenguaje de la encuesta"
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
      name: "Un ID de panel que no es visible para los encuestados.",
      // [Auto-translated] "Type a panel subtitle."
      description: "Escriba un subtítulo de panel.",
      // "Use the magic wand icon to set a conditional rule that determines panel visibility."
      visibleIf: "Utilice el icono de la varita mágica para establecer una regla condicional que determine la visibilidad del panel.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the panel."
      enableIf: "Utilice el icono de la varita mágica para establecer una regla condicional que desactive el modo de solo lectura para el panel.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "Utilice el icono de la varita mágica para establecer una regla condicional que impida el envío de encuestas a menos que al menos una pregunta anidada tenga una respuesta.",
      // [Auto-translated] "Applies to all questions within this panel. When set to \"Hidden\", it also hides question descriptions. If you want to override this setting, define title alignment rules for individual questions. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default). "
      questionTitleLocation: "Se aplica a todas las preguntas dentro de este panel. Cuando se establece en \"Oculto\", también oculta las descripciones de las preguntas. Si desea anular esta configuración, defina reglas de alineación de títulos para preguntas individuales. La opción \"Heredar\" aplica la configuración a nivel de página (si está establecida) o a nivel de encuesta (\"Superior\" de forma predeterminada). ",
      // [Auto-translated] "Sets consistent width for question titles when they are aligned to the left of their question boxes. Accepts CSS values (px, %, in, pt, etc.)."
      questionTitleWidth: "Establece un ancho coherente para los títulos de las preguntas cuando están alineados a la izquierda de sus cuadros de preguntas. Acepta valores CSS (px, %, in, pt, etc.).",
      // "Sets the location of an error message in relation to all questions within the panel. The \"Inherit\" option applies the page-level (if set) or survey-level setting."
      questionErrorLocation: "Establece la ubicación de un mensaje de error en relación con todas las preguntas del panel. La opción \"Heredar\" aplica la configuración a nivel de página (si se establece) o a nivel de encuesta.",
      // [Auto-translated] "Keeps the original order of questions or randomizes them. The \"Inherit\" option applies the page-level (if set) or survey-level setting."
      questionOrder: "Mantiene el orden original de las preguntas o las aleatoriza. La opción \"Heredar\" aplica la configuración de nivel de página (si está establecida) o de nivel de encuesta.",
      // "Repositions the panel to the end of a selected page."
      page: "Cambia la posición del panel al final de una página seleccionada.",
      // [Auto-translated] "Adds space or margin between the panel content and the left border of the panel box."
      innerIndent: "Añade espacio o margen entre el contenido del panel y el borde izquierdo del cuadro del panel.",
      // "Unselect to display the panel in one line with the previous question or panel. The setting doesn't apply if the panel is the first element in your form."
      startWithNewLine: "Anule la selección para mostrar el panel en una línea con la pregunta o el panel anterior. La configuración no se aplica si el panel es el primer elemento del formulario.",
      // "Choose from: \"Expanded\" - the panel is displayed in full and can be collapsed; \"Collapsed\" - the panel displays only the title and description and can be expanded; \"Locked\" - the panel is displayed in full and cannot be collapsed."
      state: "Elija entre: \"Expandido\": el panel se muestra en su totalidad y se puede contraer; \"Contraído\": el panel muestra solo el título y la descripción y se puede expandir; \"Bloqueado\": el panel se muestra en su totalidad y no se puede contraer.",
      // [Auto-translated] "Sets the width of the panel in proportion to other survey elements in the same line. Accepts CSS values (px, %, in, pt, etc.)."
      width: "Establece la anchura del panel en proporción a otros elementos de topografía de la misma línea. Acepta valores CSS (px, %, in, pt, etc.).",
      // [Auto-translated] "Assigns numbers to questions nested within this panel."
      showQuestionNumbers: "Asigna números a las preguntas anidadas dentro de este panel.",
      // [Auto-translated] "Specifies how many columns this panel spans within the grid layout."
      effectiveColSpan: "Especifica el número de columnas que abarca este panel dentro del diseño de cuadrícula.",
      // [Auto-translated] "This table lets you configure each grid column within the panel. It automatically sets the width percentage for each column based on the maximum number of elements in a row. To customize the grid layout, manually adjust these values and define the title width for all questions in each column."
      gridLayoutColumns: "Esta tabla le permite configurar cada columna de cuadrícula dentro del panel. Establece automáticamente el porcentaje de ancho para cada columna en función del número máximo de elementos en una fila. Para personalizar el diseño de la cuadrícula, ajuste manualmente estos valores y defina el ancho del título para todas las preguntas de cada columna.",
      // [Auto-translated] "Specifies how questions inside this panel appear when they are read-only. \"Read-Only\" displays the questions with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the parent panel, page, or survey (\"Read-Only\" by default)."
      readOnlyMode: "Especifica cómo aparecen las preguntas dentro de este panel cuando son de solo lectura. \"Solo lectura\" muestra las preguntas con sus controles habituales de entrada, pero deshabilitados para edición. \"Ver\" muestra las respuestas como texto u otros elementos no interactivos. \"Heredar\" utiliza el modo establecido para el panel principal, página o encuesta (\"Solo lectura\" por defecto)."
    },
    paneldynamic: {
      // "A panel ID that is not visible to respondents."
      name: "Un ID de panel que no es visible para los encuestados.",
      // "Type a panel subtitle."
      description: "Escriba un subtítulo de panel.",
      // "Use the magic wand icon to set a conditional rule that determines panel visibility."
      visibleIf: "Utilice el icono de la varita mágica para establecer una regla condicional que determine la visibilidad del panel.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the panel."
      enableIf: "Utilice el icono de la varita mágica para establecer una regla condicional que desactive el modo de solo lectura para el panel.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "Utilice el icono de la varita mágica para establecer una regla condicional que impida el envío de encuestas a menos que al menos una pregunta anidada tenga una respuesta.",
      // "Applies to all questions within this dynamic panel. If you want to override this setting, define title alignment rules for individual questions. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default)."
      templateQuestionTitleLocation: "Se aplica a todas las preguntas de este panel. Si desea anular esta configuración, defina reglas de alineación de títulos para preguntas individuales. La opción \"Heredar\" aplica la configuración a nivel de página (si está establecida) o a nivel de encuesta (\"Superior\" de forma predeterminada).",
      // "Sets consistent width for question titles when they are aligned to the left of their question boxes. Accepts CSS values (px, %, in, pt, etc.)."
      templateQuestionTitleWidth: "Establece un ancho coherente para los títulos de las preguntas cuando están alineados a la izquierda de sus cuadros de pregunta. Acepta valores CSS (px, %, in, pt, etc.).",
      // "Sets the location of an error message in relation to a question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default)."
      templateErrorLocation: "Establece la ubicación de un mensaje de error en relación con una pregunta con entrada no válida. Elija entre: \"Arriba\": se coloca un texto de error en la parte superior del cuadro de pregunta; \"Abajo\": se coloca un texto de error en la parte inferior del cuadro de pregunta. La opción \"Heredar\" aplica la configuración a nivel de página (si está establecida) o a nivel de encuesta (\"Superior\" de forma predeterminada).",
      // "Sets the location of an error message in relation to all questions within the panel. The \"Inherit\" option applies the page-level (if set) or survey-level setting."
      errorLocation: "Establece la ubicación de un mensaje de error en relación con todas las preguntas del panel. La opción \"Heredar\" aplica la configuración a nivel de página (si se establece) o a nivel de encuesta.",
      // "Repositions the panel to the end of a selected page."
      page: "Cambia la posición del panel al final de una página seleccionada.",
      // [Auto-translated] "Adds space or margin between the panel content and the left border of the panel box."
      indent: "Añade espacio o margen entre el contenido del panel y el borde izquierdo del cuadro del panel.",
      // "Unselect to display the panel in one line with the previous question or panel. The setting doesn't apply if the panel is the first element in your form."
      startWithNewLine: "Anule la selección para mostrar el panel en una línea con la pregunta o el panel anterior. La configuración no se aplica si el panel es el primer elemento del formulario.",
      // "Choose from: \"Expanded\" - the panel is displayed in full and can be collapsed; \"Collapsed\" - the panel displays only the title and description and can be expanded; \"Locked\" - the panel is displayed in full and cannot be collapsed."
      state: "Elija entre: \"Expandido\": el panel se muestra en su totalidad y se puede contraer; \"Contraído\": el panel muestra solo el título y la descripción y se puede expandir; \"Bloqueado\": el panel se muestra en su totalidad y no se puede contraer.",
      // "Sets the width of the panel in proportion to other survey elements in the same line. Accepts CSS values (px, %, in, pt, etc.)."
      width: "Define la anchura del panel en proporción a otros elementos topográficos de la misma línea. Acepta valores CSS (px, %, in, pt, etc.).",
      // "Type in a template for entry titles. Use {panelIndex} for the entry's general position and {visiblePanelIndex} for its order among visible entries. Insert these placeholders into the pattern to add automatic numbering."
      templateTitle: "Escriba una plantilla para los títulos de los paneles dinámicos. Utilice {panelIndex} para la posición general del panel y {visiblePanelIndex} para su orden entre los paneles visibles. Inserte estos marcadores de posición en el patrón para agregar numeración automática.",
      // [Auto-translated] "A fallback text for entry titles that applies when the entry title pattern doesn't produce a meaningful value. Use {panelIndex} for the entry's general position and {visiblePanelIndex} for its order among visible entries."
      templateTitlePlaceholder: "Un texto de respaldo para los títulos de entrada que se aplica cuando el patrón de título de entrada no produce un valor significativo. Usa {panelIndex} para la posición general de la entrada y {visiblePanelIndex} para su orden entre las entradas visibles.",
      // "Type in a template for tab titles. Use {panelIndex} for an entry's general position and {visiblePanelIndex} for its order among visible entries. Insert these placeholders into the pattern to add automatic numbering."
      templateTabTitle: "Escriba una plantilla para los títulos de las pestañas. Utilice {panelIndex} para la posición general de un panel y {visiblePanelIndex} para su orden entre los paneles visibles. Inserte estos marcadores de posición en el patrón para agregar numeración automática.",
      // "A fallback text for tab titles that applies when the tab title pattern doesn't produce a meaningful value."
      tabTitlePlaceholder: "Texto de reserva para los títulos de tabulación que se aplica cuando el patrón de título de tabulación no genera un valor significativo.",
      // "This setting allows you to control the visibility of individual entries within the dynamic panel. Use the `{panel}` placeholder to reference the current entry in your expression."
      templateVisibleIf: "Esta configuración le permite controlar la visibilidad de paneles individuales dentro del panel dinámico. Utilice el marcador de posición '{panel}' para hacer referencia al panel actual en la expresión.",
      // "This setting is automatically inherited by all questions within this dynamic panel. If you want to override this setting, define title alignment rules for individual questions. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default)."
      titleLocation: "Esta configuración es heredada automáticamente por todas las preguntas dentro de este panel. Si desea anular esta configuración, defina reglas de alineación de títulos para preguntas individuales. La opción \"Heredar\" aplica la configuración a nivel de página (si está establecida) o a nivel de encuesta (\"Superior\" de forma predeterminada).",
      // "The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Under the panel title\" by default)."
      descriptionLocation: "La opción \"Heredar\" aplica la configuración a nivel de página (si está establecida) o a nivel de encuesta (\"Debajo del título del panel\" de forma predeterminada).",
      // "Defines the position of a newly added entry. By default, new entries are added to the end. Select \"Next\" to insert a new entry after the current one."
      newPanelPosition: "Define la posición de un panel recién añadido. De forma predeterminada, los nuevos paneles se agregan al final. Seleccione \"Siguiente\" para insertar un nuevo panel después del actual.",
      // [Auto-translated] "Duplicates answers from the last entry and assigns them to the next added entry."
      copyDefaultValueFromLastEntry: "Duplica las respuestas de la última entrada y las asigna a la siguiente entrada agregada.",
      // "Reference a question name to require a user to provide a unique response for this question in each entry."
      keyName: "Haga referencia a un nombre de pregunta para requerir que un usuario proporcione una respuesta única para esta pregunta en cada panel.",
      // [Auto-translated] "Triggers a confirmation prompt before removing an entry."
      confirmDelete: "Activa un mensaje de confirmación antes de eliminar una entrada.",
      // [Auto-translated] "Specify an expression that calculates the number of entries. This expression overrides the \"Initial number of entries\" setting and is reevaluated whenever the values it references change. The result is limited by the \"Minimum number of entries\" and \"Maximum number of entries\" settings. While this expression is set, respondents cannot add or remove entries manually."
      panelCountExpression: "Especifica una expresión que calcule el número de entradas. Esta expresión anula la configuración de \"Número inicial de entradas\" y se reevalúa cada vez que cambian los valores a los que se referencia. El resultado está limitado por las configuraciones de \"Número mínimo de entradas\" y \"Número máximo de entradas\". Mientras esta expresión está establecida, los encuestados no pueden añadir ni eliminar entradas manualmente.",
      // [Auto-translated] "Specifies the number of entries displayed on each page of the panel. `0` disables pagination and displays all entries."
      pageSize: "Especifica el número de entradas que aparecen en cada página del panel. '0' desactiva la paginación y muestra todas las entradas.",
      // [Auto-translated] "Allows respondents to sort entries using the sort bar."
      allowSort: "Permite a los encuestados ordenar las entradas usando la barra de ordenación.",
      // [Auto-translated] "Defines the initial entry order. Respondents can change it if sorting is allowed. When sorting by multiple questions, each question sorts entries within the order established by the preceding question. Drag questions to change their priority."
      sortCriteria: "Define el orden inicial de entrada. Los encuestados pueden cambiarlo si se permite ordenar. Al ordenar por varias preguntas, cada pregunta ordena las entradas dentro del orden establecido por la pregunta anterior. Arrastra las preguntas para cambiar su prioridad.",
      // [Auto-translated] "Assigns numbers to questions nested within the dynamic panel."
      showQuestionNumbers: "Asigna números a las preguntas anidadas dentro del panel dinámico."
    },
    matrixdynamic: {
      // [Auto-translated] "Allows respondents to sort rows by clicking column headers or using the sort bar."
      allowSort: "Permite a los encuestados ordenar filas haciendo clic en cabeceras de columnas o usando la barra de ordenación.",
      // [Auto-translated] "Defines the initial row order. Respondents can change it if sorting is allowed. When sorting by multiple columns, each column sorts rows within the order established by the preceding column. Drag columns to change their priority."
      sortCriteria: "Define el orden inicial de las filas. Los encuestados pueden cambiarlo si se permite ordenar. Al ordenar por varias columnas, cada columna ordena las filas dentro del orden establecido por la columna anterior. Arrastra las columnas para cambiar su prioridad.",
      // [Auto-translated] "\"Auto\" displays the sort bar only when the matrix has no sortable column headers: the headers are hidden, the matrix uses the mobile layout, or rows are transposed to columns. \"Always\" displays the sort bar even when sortable column headers are visible."
      showSortBar: "\"Auto\" muestra la barra de ordenación solo cuando la matriz no tiene cabeceras de columna ordenables: las cabeceras están ocultas, la matriz usa la disposición móvil o las filas se transponen a columnas. \"Siempre\" muestra la barra de ordenación incluso cuando se ven cabeceras de columna ordenables.",
      // [Auto-translated] "Specify an expression that calculates the number of rows. This expression overrides the \"Initial number of rows\" setting and is reevaluated whenever the values it references change. The result is limited by the \"Minimum number of rows\" and \"Maximum number of rows\" settings. While this expression is set, respondents cannot add or remove rows manually."
      rowCountExpression: "Especifique una expresión que calcule el número de filas. Esta expresión anula el ajuste de \"Número inicial de filas\" y se reevalúa cada vez que cambian los valores a los que se referencia. El resultado está limitado por los ajustes de \"Número mínimo de filas\" y \"Número máximo de filas\". Mientras esta expresión está establecida, los encuestados no pueden añadir ni eliminar filas manualmente.",
      // [Auto-translated] "Triggers a confirmation prompt before removing a row."
      confirmDelete: "Desencadena un mensaje de confirmación antes de quitar una fila.",
      // [Auto-translated] "Automatically expands the detail section when a new row is added to the matrix."
      detailPanelShowOnAdding: "Expande automáticamente la sección de detalles cuando se agrega una nueva fila a la matriz."
    },
    // [Auto-translated] "Specifies the number of rows displayed on each page of the matrix. `0` disables pagination and displays all rows."
    pageSize: "Especifica el número de filas que se muestran en cada página de la matriz. '0' desactiva la paginación y muestra todas las filas.",
    // [Auto-translated] "Specifies how many fields a respondent can sort by at once."
    maxSortLevel: "Especifica cuántos campos puede ordenar un encuestado a la vez.",
    // "Duplicates answers from the last row and assigns them to the next added dynamic row."
    copyDefaultValueFromLastEntry: "Duplica las respuestas de la última fila y las asigna a la siguiente fila dinámica agregada.",
    // [Auto-translated] "This setting allows you to assign a default answer value based on an expression. The expression can include basic calculations - `{q1_id} + {q2_id}`, Boolean expressions, such as `{age} > 60`, and functions: `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc. The value determined by this expression serves as the initial default value that can be overridden by a respondent's manual input."
    defaultValueExpression: "Esta configuración le permite asignar un valor de respuesta predeterminado basado en una expresión. La expresión puede incluir cálculos básicos: '{q1_id} + {q2_id}', expresiones booleanas, como '{edad} > 60', y funciones: 'iif()', 'today()', 'age()', 'min()', 'max()', 'avg()', etc. El valor determinado por esta expresión sirve como el valor predeterminado inicial que puede ser anulado por la entrada manual de un encuestado.",
    // "Use the magic wand icon to set a conditional rule that determines when a respondent's input is reset to the value based on the \"Default value expression\" or \"Set value expression\" or to the \"Default answer\" value (if either is set)."
    resetValueIf: "Usa el ícono de la varita mágica para establecer una regla condicional que determine cuándo la entrada de un encuestado se restablece al valor basado en la \"Expresión de valor predeterminado\" o \"Expresión de valor establecido\" o al valor de \"Respuesta predeterminada\" (si cualquiera de los dos está establecido).",
    // "Use the magic wand icon to set a conditional rule that determines when to run the \"Set value expression\" and dynamically assign the resulting value as a response."
    setValueIf: "Utilice el icono de la varita mágica para establecer una regla condicional que determine cuándo ejecutar la \"Expresión de valor establecido\" y asigne dinámicamente el valor resultante como respuesta.",
    // "Specify an expression that defines the value to be set when the conditions in the \"Set value if\" rule are met. The expression can include basic calculations - `{q1_id} + {q2_id}`, Boolean expressions, such as `{age} > 60`, and functions: `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc. The value determined by this expression can be overridden by a respondent's manual input."
    setValueExpression: "Especifique una expresión que defina el valor que se establecerá cuando se cumplan las condiciones de la regla \"Establecer valor si\". La expresión puede incluir cálculos básicos: '{q1_id} + {q2_id}', expresiones booleanas, como '{edad} > 60', y funciones: 'iif()', 'today()', 'age()', 'min()', 'max()', 'avg()', etc. El valor determinado por esta expresión puede ser anulado por la entrada manual de un encuestado.",
    // "Survey Creator allows you to manually adjust the inline widths of form elements to control the layout. If this doesn't produce the desired outcome, you can enable the grid layout, which structures form elements using a column-based system. To configure layout columns, select a page or panel and use the \"Question Settings\" → \"Grid columns\" table. To adjust how many columns a question spans, select it and set the desired value in the \"Layout\" → \"Column span\" field."
    gridLayoutEnabled: "Survey Creator le permite ajustar manualmente los anchos en línea de los elementos del formulario para controlar el diseño. Si esto no produce el resultado deseado, puede habilitar el diseño de cuadrícula, que estructura elementos mediante un sistema basado en columnas. Para configurar las columnas de diseño, seleccione una página o un panel y utilice la tabla \"Configuración de preguntas\" → \"Columnas de cuadrícula\". Para ajustar el número de columnas que abarca una pregunta, selecciónela y establezca el valor deseado en el campo \"Diseño\" → \"Intervalo de columnas\".",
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
      requiredIf: "Utilice el icono de la varita mágica para establecer una regla condicional que impida que la encuesta avance o se envíe a menos que la pregunta reciba una respuesta.",
      // [Auto-translated] "Unselect to display the question in one line with the previous question or panel. The setting doesn't apply if the question is the first element in your form."
      startWithNewLine: "Anule la selección para mostrar la pregunta en una línea con la pregunta o el panel anterior. La configuración no se aplica si la pregunta es el primer elemento del formulario.",
      // "Repositions the question to the end of a selected page."
      page: "Cambia la posición de la pregunta al final de una página seleccionada.",
      // "Choose from: \"Expanded\" - the question box is displayed in full and can be collapsed; \"Collapsed\" - the question box displays only the title and description and can be expanded; \"Locked\" - the question box is displayed in full and cannot be collapsed."
      state: "Elija entre: \"Expandido\": el cuadro de pregunta se muestra en su totalidad y se puede contraer; \"Contraído\": el cuadro de pregunta muestra solo el título y la descripción y se puede expandir; \"Bloqueado\": el cuadro de pregunta se muestra en su totalidad y no se puede contraer.",
      // "Overrides title alignment rules defined on a panel, page, or survey level. When set to \"Hidden\", it also hides question descriptions. The \"Inherit\" option applies any higher-level settings (if set) or survey-level setting (\"Top\" by default)."
      titleLocation: "Anula las reglas de alineación de títulos definidas en un panel, página o encuesta. La opción \"Heredar\" aplica cualquier configuración de nivel superior (si está establecida) o configuración de nivel de encuesta (\"Superior\" de forma predeterminada).",
      // "The \"Inherit\" option applies the survey-level setting (\"Under the question title\" by default)."
      descriptionLocation: "La opción \"Heredar\" aplica la configuración a nivel de encuesta (\"Bajo el título de la pregunta\" de forma predeterminada).",
      // "Sets the location of an error message in relation to the question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box. The \"Inherit\" option applies the survey-level setting (\"Top\" by default)."
      errorLocation: "Establece la ubicación de un mensaje de error en relación con la pregunta con entrada no válida. Elija entre: \"Arriba\": se coloca un texto de error en la parte superior del cuadro de pregunta; \"Abajo\": se coloca un texto de error en la parte inferior del cuadro de pregunta. La opción \"Heredar\" aplica la configuración a nivel de encuesta (\"Superior\" de forma predeterminada).",
      // "Adds space or margin between the question content and the left border of the question box."
      indent: "Agrega espacio o margen entre el contenido de la pregunta y el borde izquierdo del cuadro de pregunta.",
      // "Sets the width of the question in proportion to other survey elements in the same line. Accepts CSS values (px, %, in, pt, etc.)."
      width: "Establece el ancho de la pregunta en proporción a otros elementos de la encuesta en la misma línea. Acepta valores CSS (px, %, in, pt, etc.).",
      // "Choose from: \"On lost focus\" - the value is updated when the input field loses focus; \"While typing\" - the value is updated in real-time, as users are typing. The \"Inherit\" option applies the survey-level setting (\"On lost focus\" by default)."
      textUpdateMode: "Elija entre: \"Al perder el foco\": el valor se actualiza cuando el campo de entrada pierde el foco; \"Mientras escribes\": el valor se actualiza en tiempo real, a medida que los usuarios escriben. La opción \"Heredar\" aplica la configuración a nivel de encuesta (\"Al perder el foco\" de forma predeterminada).",
      // [Auto-translated] "You can use any web service as a data source for multiple-choice questions. To populate choice values, enter the URL of the service providing the data."
      url: "Puede utilizar cualquier servicio web como fuente de datos para preguntas de opción múltiple. Para rellenar los valores de opción, introduzca la dirección URL del servicio que proporciona los datos.",
      // [Auto-translated] "A comparison operation used to filter the drop-down list."
      searchMode: "Operación de comparación que se utiliza para filtrar la lista desplegable.",
      // [Auto-translated] "Long texts in choice options will automatically generate line breaks to fit within the drop-down menu. Unselect if you want the texts to clip."
      textWrapEnabled: "Los textos largos en las opciones de elección generarán automáticamente saltos de línea para que se ajusten al menú desplegable. Anule la selección si desea que los textos se recorten.",
      // [Auto-translated] "Specifies how many columns this question spans within the grid layout."
      effectiveColSpan: "Especifica el número de columnas que abarca esta pregunta dentro del diseño de cuadrícula.",
      // [Auto-translated] "Specifies how the question appears when it is read-only. \"Read-Only\" displays the question with its usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the parent panel, page, or survey (\"Read-Only\" by default)."
      readOnlyMode: "Especifica cómo aparece la pregunta cuando es de solo lectura. \"Solo lectura\" muestra la pregunta con sus controles habituales de entrada, pero deshabilitada para edición. \"Ver\" muestra las respuestas como texto u otros elementos no interactivos. \"Heredar\" utiliza el modo establecido para el panel principal, página o encuesta (\"Solo lectura\" por defecto).",
      // [Auto-translated] "Displays hints for available keyboard actions below this question. The \"Inherit\" option applies the survey-level setting."
      showKeyboardHints: "Muestra pistas para las acciones disponibles del teclado debajo de esta pregunta. La opción \"Heredar\" aplica la configuración a nivel de encuesta."
    },
    surveyvalidator: {
      // "Use the magic wand icon to define when the question's value is considered valid."
      expression: "Utilice el icono de la varita mágica para definir cuándo se considera válido el valor de la pregunta.",
      // [Auto-translated] "Errors block progress until resolved. Warnings highlight issues but allow to continue. Informational notes offer additional context or neutral guidance. When using warnings or informational notes, we recommend enabling immediate validation: \"Survey\" → \"Validation\" → \"Run validation\" → \"After an answer has changed\"."
      notificationType: "Los errores bloquean el progreso hasta que se resuelven. Las advertencias resaltan los problemas, pero permiten continuar. Las notas informativas ofrecen contexto adicional u orientación neutral. Cuando utilice advertencias o notas informativas, se recomienda habilitar la validación inmediata: \"Encuesta\" → \"Validación\" → \"Ejecutar validación\" → \"Después de que haya cambiado una respuesta\"."
    },
    signaturepad: {
      // "Sets the width of the displayed signature area and the resulting image."
      signatureWidth: "Define la anchura del área de firma mostrada y de la imagen resultante.",
      // "Sets the height of the displayed signature area and the resulting image."
      signatureHeight: "Define la altura del área de firma mostrada y de la imagen resultante.",
      // "Select if you want the signature area to fill all available space within the question box while maintaining the default 3:2 aspect ratio. When custom width and height values are set, the setting will keep the aspect ratio of these dimensions."
      signatureAutoScaleEnabled: "Seleccione esta opción si desea que el área de firma ocupe todo el espacio disponible dentro del cuadro de pregunta manteniendo la relación de aspecto predeterminada de 3:2. Cuando se establecen valores de anchura y altura personalizados, la configuración mantendrá la relación de aspecto de estas dimensiones."
    },
    file: {
      // "Specifies the display height of uploaded images in the preview and the actual height of images taken with the camera. In single file upload mode, the display height is limited by the preview area; in multiple file upload mode, it is limited by the thumbnail area."
      imageHeight: "Especifica la altura de visualización de las imágenes cargadas en la vista previa y la altura real de las imágenes tomadas con la cámara. En el modo de carga de un solo archivo, la altura de la pantalla está limitada por el área de vista previa; En el modo de carga de archivos múltiples, está limitado por el área de miniaturas.",
      // "Specifies the display width of uploaded images in the preview and the actual width of images taken with the camera. In single file upload mode, the display width is limited by the preview area; in multiple file upload mode, it is limited by the thumbnail area."
      imageWidth: "Especifica la anchura de visualización de las imágenes cargadas en la vista previa y la anchura real de las imágenes tomadas con la cámara. En el modo de carga de un solo archivo, el ancho de la pantalla está limitado por el área de vista previa; En el modo de carga de archivos múltiples, está limitado por el área de miniaturas.",
      // [Auto-translated] "Displays thumbnail previews for uploaded files when possible. Unselect if you want to show file icons instead."
      allowImagesPreview: "Muestra vistas previas en miniatura de los archivos cargados cuando es posible. Anule la selección si desea mostrar los iconos de archivo en su lugar.",
      // [Auto-translated] "Triggers a prompt asking to confirm the file deletion."
      confirmDelete: "Activa un aviso pidiendo confirmar la eliminación del archivo."
    },
    image: {
      // "The \"Auto\" option automatically determines the suitable mode for display - Image, Video, or YouTube - based on the source URL provided."
      contentMode: "La opción \"Auto\" determina automáticamente el modo adecuado para la visualización (Imagen, Video o YouTube) en función de la URL de origen proporcionada."
    },
    imagepicker: {
      // [Auto-translated] "Overrides the minimum and maximum height values."
      imageHeight: "Anula los valores de altura mínima y máxima.",
      // [Auto-translated] "Overrides the minimum and maximum width values."
      imageWidth: "Anula los valores de anchura mínima y máxima.",
      // [Auto-translated] "\"Value\" serves as an item ID used in conditional rules; \"Text\" is displayed to respondents."
      choices: "\"Valor\" sirve como identificador de elemento utilizado en reglas condicionales; \"Texto\" se muestra a los encuestados.",
      // "Choose between \"Image\" and \"Video\" to set the content mode of the media selector. If \"Image\" is selected, ensure that all options provided are image files in the following formats: JPEG, GIF, PNG, APNG, SVG, BMP, ICO. Similarly, if \"Video\" is selected, ensure that all options are direct links to video files in the following formats: MP4, MOV, WMV, FLV, AVI, MKV. Please note that YouTube links are not supported for video options."
      contentMode: "Elija entre \"Imagen\" y \"Video\" para configurar el modo de contenido del selector de medios. Si se selecciona \"Imagen\", asegúrese de que todas las opciones proporcionadas sean archivos de imagen en los siguientes formatos: JPEG, GIF, PNG, APNG, SVG, BMP, ICO. Del mismo modo, si se selecciona \"Vídeo\", asegúrese de que todas las opciones sean enlaces directos a archivos de vídeo en los siguientes formatos: MP4, MOV, WMV, FLV, AVI, MKV. Tenga en cuenta que los enlaces de YouTube no son compatibles con las opciones de video."
    },
    comment: {
      // [Auto-translated] "Sets the number of displayed lines in the input field. If the input takes up more lines, the scroll bar will appear."
      rows: "Establece el número de líneas mostradas en el campo de entrada. Si la entrada ocupa más líneas, aparecerá la barra de desplazamiento."
    },
    // survey templates
    survey: {
      // "Select if you want to prevent respondents from filling out your survey."
      readOnly: "Seleccione si desea evitar que los encuestados completen su encuesta.",
      // [Auto-translated] "Specifies how read-only questions appear, including on the preview page. \"Read-Only\" (default) displays questions with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements."
      readOnlyMode: "Especifica cómo aparecen las preguntas de solo lectura, incluyendo la página de vista previa. \"Solo lectura\" (por defecto) muestra las preguntas con sus controles habituales de entrada, pero deshabilitadas para editar. \"Ver\" muestra las respuestas como texto u otros elementos no interactivos.",
      // "Sets the location of the progress bar. The \"Auto\" value displays the progress bar above or below the survey header."
      progressBarLocation: "Establece la ubicación de la barra de progreso. El valor \"Auto\" muestra la barra de progreso por encima o por debajo del encabezado de la encuesta."
    },
    filter: {
      // [Auto-translated] "Select a Multi-Select Matrix or Dynamic Matrix to filter its rows, or a Dynamic Panel to filter its entries."
      targetQuestion: "Seleccione una matriz de selección múltiple o una matriz dinámica para filtrar sus filas, o un panel dinámico para filtrar sus entradas.",
      // [Auto-translated] "When you select a question under **Question to filter**, Survey Creator adds its visible matrix columns or panel questions as filter fields. Remove fields to exclude them from filtering and search. You can also add fields based on hidden columns or questions."
      fields: "Cuando seleccionas una pregunta bajo **Pregunta a filtrar**, Survey Creator añade sus columnas matriciales visibles o preguntas de panel como campos de filtro. Elimina campos para excluirlos del filtrado y la búsqueda. También puedes añadir campos basados en columnas o preguntas ocultas.",
      // [Auto-translated] "The preset applied when the survey starts."
      defaultPreset: "El ajuste preestablecido se aplica cuando comienza la encuesta.",
      // [Auto-translated] "The search bar looks for matches in the selected fields. Leave empty to search in all available fields."
      searchFields: "La barra de búsqueda busca coincidencias en los campos seleccionados. Deje vacío para buscar en todos los campos disponibles."
    },
    filterpreset: {
      // [Auto-translated] "Use field names in curly brackets, for example: {price} < 20 and {category} anyof ['Beverages']."
      expression: "Utilice nombres de campos entre corchetes, por ejemplo: {price} < 20 y {category} anyof ['Beverages']."
    },
    filterfield: {
      // [Auto-translated] "Select the operators users can apply when filtering by this field. Leave empty to offer all operators supported by the field type."
      operators: "Seleccione los operadores que los usuarios pueden aplicar al filtrar por este campo. Deje vacío para ofrecer todos los operadores soportados por el tipo de campo."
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
      requiredIf: "Utilice el icono de la varita mágica para establecer una regla condicional que impida el envío de encuestas a menos que al menos una pregunta anidada tenga una respuesta.",
      // "When selected, creates an individual column for each choice option."
      showInMultipleColumns: "Cuando se selecciona, crea una columna individual para cada opción de opción.",
      // [Auto-translated] "Arranges choice options in a multi-column layout. When set to 0, the options are displayed in a single line. When set to -1, the actual value is inherited from the \"Nested column count\" property of the parent matrix."
      colCount: "Organiza las opciones de elección en un diseño de varias columnas. Cuando se establece en 0, las opciones se muestran en una sola línea. Cuando se establece en -1, el valor real se hereda de la propiedad \"Recuento de columnas anidadas\" de la matriz primaria.",
      // [Auto-translated] "Specifies how cells in this column appear when they are read-only. \"Read-Only\" displays the cells with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the matrix or survey (\"Read-Only\" by default)."
      readOnlyMode: "Especifica cómo aparecen las celdas de esta columna cuando son de solo lectura. \"Solo lectura\" muestra las celdas con sus controles habituales de entrada, pero deshabilitadas para editar. \"Ver\" muestra las respuestas como texto u otros elementos no interactivos. \"Heredar\" utiliza el modo establecido para la matriz o encuesta (\"Solo lectura\" por defecto)."
    },
    slider: {
      // "The lowest number that users can select."
      min: "El número más bajo que los usuarios pueden seleccionar.",
      // "The highest number that users can select."
      max: "El número más alto que los usuarios pueden seleccionar.",
      // "The interval between selectable scale values. For example, a step of 5 will allow users to select 0, 5, 10, etc."
      step: "El intervalo entre los valores de escala seleccionables. Por ejemplo, un paso de 5 permitirá a los usuarios seleccionar 0, 5, 10, etc.",
      // "The minimum distance between the slider thumbs a user can set."
      minRangeLength: "La distancia mínima entre los pulgares del control deslizante que un usuario puede establecer.",
      // "The maximum distance between the slider thumbs a user can set."
      maxRangeLength: "La distancia máxima entre los pulgares del control deslizante que un usuario puede establecer.",
      // "Specifies how many scale labels to generate. A value of -1 means the number is calculated automatically based on the Min value and Max value."
      labelCount: "Especifica el número de etiquetas de escala que se van a generar. Un valor de -1 significa que el número se calcula automáticamente en función del valor mínimo y el valor máximo.",
      // "Use `{0}` as a placeholder for the actual value."
      labelFormat: "Utilice '{0}' como marcador de posición para el valor real.",
      // "Allows you to define custom labels at specific values and optionally assign corresponding text to them (e.g., 0 = \"Poor\", 100 = \"Excellent\")."
      customLabels: "Le permite definir etiquetas personalizadas en valores específicos y, opcionalmente, asignarles el texto correspondiente (por ejemplo, 0 = \"Pobre\", 100 = \"Excelente\").",
      // "Use `{0}` as a placeholder for the actual value."
      tooltipFormat: "Utilice '{0}' como marcador de posición para el valor real.",
      // "Allows users to move one thumb past the other."
      allowSwap: "Permite a los usuarios mover un pulgar más allá del otro.",
      // [Auto-translated] "Displays a button that clears the selected slider value and sets it to undefined."
      allowClear: "Muestra un botón que borra el valor del control deslizante seleccionado y lo establece en indefinido.",
      // "Defines the slider's minimum value dynamically using an expression. Supports basic calculations (e.g, `{q1_id} + {q2_id}`), Boolean logic (e.g., `{age} > 60`), and functions like `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, and more."
      minValueExpression: "Define el valor mínimo del control deslizante de forma dinámica mediante una expresión. Admite cálculos básicos (por ejemplo, '{q1_id} + {q2_id}'), lógica booleana (por ejemplo, '{edad} > 60') y funciones como 'iif()', 'today()', 'age()', 'min()', 'max()', 'avg()' y más.",
      // "Defines the slider's maximum value dynamically using an expression. Supports basic calculations (e.g, `{q1_id} + {q2_id}`), Boolean logic (e.g., `{age} > 60`), and functions like `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, and more."
      maxValueExpression: "Define el valor máximo del control deslizante de forma dinámica mediante una expresión. Admite cálculos básicos (por ejemplo, '{q1_id} + {q2_id}'), lógica booleana (por ejemplo, '{edad} > 60') y funciones como 'iif()', 'today()', 'age()', 'min()', 'max()', 'avg()' y más."
    },
    // [Auto-translated] "Makes this choice exclusive. When selected by a user, it will automatically deselect all other options in the question."
    isExclusive: "Hace que esta elección sea exclusiva. Cuando un usuario lo selecciona, anulará automáticamente la selección de todas las demás opciones de la pregunta.",
    matrixcolumn: {
      // [Auto-translated] "Makes checkboxes in this column exclusive. When selected by a user, they will automatically deselect all other checkboxes in the same row."
      isExclusive: "Hace que las casillas de verificación de esta columna sean exclusivas. Cuando un usuario lo selecciona, anulará automáticamente la selección de todas las demás casillas de verificación en la misma fila."
    },
    // [Auto-translated] "Select if uppercase and lowercase letters in the regular expression must be treated as equivalent."
    caseInsensitive: "Seleccione si las letras mayúsculas y minúsculas de la expresión regular deben tratarse como equivalentes.",
    // "Choose from: \"Static\" - sets a fixed width; \"Responsive\" - makes the survey occupy the full width of the screen; \"Auto\" - applies either of the two depending on the question types used."
    widthMode: "Elija entre: \"Estático\": establece un ancho fijo; \"Responsivo\": hace que la encuesta ocupe todo el ancho de la pantalla; \"Auto\": aplica cualquiera de los dos dependiendo de los tipos de preguntas utilizados.",
    // [Auto-translated] "Assign a unique cookie value for your survey. The cookie will be set in a respondent's browser upon survey completion to prevent repetitive survey submissions."
    cookieName: "Asigne un valor de cookie único para su encuesta. La cookie se establecerá en el navegador del encuestado al completar la encuesta para evitar envíos repetitivos de encuestas.",
    // [Auto-translated] "Paste an image link (no size limits) or click the folder icon to browse a file from your computer (up to 64KB)."
    logo: "Pegue un enlace de imagen (sin límites de tamaño) o haga clic en el icono de la carpeta para buscar un archivo desde su computadora (hasta 64 KB).",
    // [Auto-translated] "Sets a logo width in CSS units (px, %, in, pt, etc.)."
    logoWidth: "Establece el ancho del logotipo en unidades CSS (px, %, in, pt, etc.).",
    // [Auto-translated] "Sets a logo height in CSS units (px, %, in, pt, etc.)."
    logoHeight: "Establece la altura del logotipo en unidades CSS (px, %, in, pt, etc.).",
    // "Choose from: \"None\" - image maintains its original size; \"Contain\" - image is resized to fit while maintaining its aspect ratio; \"Cover\" - image fills the entire box while maintaining its aspect ratio; \"Fill\" - image is stretched to fill the box without maintaining its aspect ratio."
    logoFit: "Elija entre: \"Ninguno\": la imagen mantiene su tamaño original; \"Contener\": se cambia el tamaño de la imagen para que se ajuste manteniendo su relación de aspecto; \"Portada\": la imagen llena toda la caja manteniendo su relación de aspecto; \"Relleno\": la imagen se estira para llenar el cuadro sin mantener su relación de aspecto.",
    // [Auto-translated] "Select if you want the survey to auto-advance to the next page once a respondent has answered all questions on the current page. This feature won't apply if the last question on the page is open-ended or allows multiple answers."
    autoAdvanceEnabled: "Seleccione si desea que la encuesta avance automáticamente a la página siguiente una vez que un encuestado haya respondido todas las preguntas en la página actual. Esta función no se aplicará si la última pregunta de la página es abierta o permite varias respuestas.",
    // [Auto-translated] "Select if you want the survey to complete automatically after a respondent answers all questions."
    autoAdvanceAllowComplete: "Seleccione si desea que la encuesta se complete automáticamente después de que un encuestado responda todas las preguntas.",
    // [Auto-translated] "Sets the visibility of navigation buttons on a page."
    showNavigationButtons: "Establece la visibilidad de los botones de navegación de una página.",
    // [Auto-translated] "Sets the location of navigation buttons on a page."
    navigationButtonsLocation: "Establece la ubicación de los botones de navegación en una página.",
    // [Auto-translated] "Enable the preview page with all or answered questions only."
    showPreviewBeforeComplete: "Habilite la página de vista previa con todas las preguntas o solo las respondidas.",
    // "Applies to all questions within the survey. This setting can be overridden by title alignment rules at lower levels: panel, page, or question. A lower-level setting will override those on a higher level."
    questionTitleLocation: "Se aplica a todas las preguntas de la encuesta. Esta configuración se puede anular mediante reglas de alineación de títulos en niveles inferiores: panel, página o pregunta. Una configuración de nivel inferior anulará las de un nivel superior.",
    // [Auto-translated] "A symbol or a sequence of symbols indicating that an answer is required."
    requiredMark: "Un símbolo o una secuencia de símbolos que indican que se requiere una respuesta.",
    // [Auto-translated] "Enter a number or letter with which you want to start numbering."
    questionStartIndex: "Introduzca un número o una letra con la que desee empezar a numerar.",
    // "Sets the location of an error message in relation to the question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box."
    questionErrorLocation: "Establece la ubicación de un mensaje de error en relación con la pregunta con entrada no válida. Elija entre: \"Arriba\": se coloca un texto de error en la parte superior del cuadro de pregunta; \"Abajo\": se coloca un texto de error en la parte inferior del cuadro de pregunta.",
    // [Auto-translated] "Select if you want the first input field on each page ready for text entry."
    autoFocusFirstQuestion: "Seleccione si desea que el primer campo de entrada de cada página esté listo para la entrada de texto.",
    // [Auto-translated] "Displays letters (A, B, C, ...) next to choices in Radio Button Group, Checkboxes, and Image Picker questions. Respondents can select choices by pressing the corresponding letter keys. You can override this setting for individual questions."
    choiceShortcutsEnabled: "Muestra las letras (A, B, C, ...) junto a las opciones en el Grupo de Botones de Radio, Casillas de Verificación y preguntas del selector de imágenes. Los encuestados pueden seleccionar opciones pulsando las teclas correspondientes de letras. Puedes anular esta configuración para preguntas individuales.",
    checkboxbase: {
      // [Auto-translated] "Displays letters (A, B, C, ...) next to choices and lets respondents select them by pressing the corresponding letter keys. The \"Inherit\" option uses the survey-level setting."
      choiceShortcutsEnabled: "Muestra las letras (A, B, C, ...) junto a las opciones y permite a los encuestados seleccionarlas pulsando las teclas correspondientes. La opción \"Heredar\" utiliza la configuración a nivel de encuesta."
    },
    // [Auto-translated] "Displays hints for available keyboard actions below questions. You can override this setting for individual questions."
    showKeyboardHints: "Muestra consejos para las acciones disponibles del teclado debajo de las preguntas. Puedes anular esta configuración para preguntas individuales.",
    // "Keeps the original order of questions or randomizes them. The effect of this setting is only visible in the Preview tab."
    questionOrder: "Mantiene el orden original de las preguntas o las aleatoriza. El efecto de esta configuración solo es visible en la pestaña Vista previa.",
    // [Auto-translated] "For text entry questions only."
    maxTextLength: "Solo para preguntas de entrada de texto.",
    // [Auto-translated] "For question comments only."
    maxCommentLength: "Solo para comentarios de preguntas.",
    // [Auto-translated] "Sets the number of displayed lines in text areas for question comments. If the input takes up more lines, the scroll bar appears."
    commentAreaRows: "Establece el número de líneas mostradas en las áreas de texto para los comentarios de las preguntas. Si la entrada ocupa más líneas, aparece la barra de desplazamiento.",
    // [Auto-translated] "Select if you want question comments and Long Text questions to auto-grow in height based on the entered text length."
    autoGrowComment: "Seleccione si desea que los comentarios de las preguntas y las preguntas de texto largo aumenten automáticamente en altura en función de la longitud del texto introducido.",
    // [Auto-translated] "For question comments and Long Text questions only."
    allowResizeComment: "Solo para comentarios de preguntas y preguntas de texto largo.",
    // [Auto-translated] "Custom variables serve as intermediate or auxiliary variables used in form calculations. They take respondent inputs as source values. Each custom variable has a unique name and an expression it's based on."
    calculatedValues: "Las variables personalizadas sirven como variables intermedias o auxiliares que se utilizan en los cálculos de formularios. Toman las entradas de los encuestados como valores de origen. Cada variable personalizada tiene un nombre único y una expresión en la que se basa.",
    // [Auto-translated] "Select if you wish the calculated value of the expression to be saved along with survey results."
    includeIntoResult: "Seleccione si desea que el valor calculado de la expresión se guarde junto con los resultados de la encuesta.",
    // [Auto-translated] "When selected, the value stays empty until the respondent completes the survey. Leave this setting off if the value needs to update as answers change, or if a condition, trigger, or other expression uses it during the survey."
    calculateOnComplete: "Cuando se selecciona, el valor permanece vacío hasta que el encuestado complete la encuesta. Deja desactivada esta configuración si el valor necesita actualizarse a medida que cambian las respuestas, o si una condición, disparador u otra expresión lo utiliza durante la encuesta.",
    // "A trigger is an event or condition that is based on an expression. Once the expression is evaluated to \"true\", a trigger sets off an action. Such an action can optionally have a target question it affects."
    triggers: "Un desencadenador es un evento o condición que se basa en una expresión. Una vez que la expresión se evalúa como \"verdadera\", un desencadenador desencadena una acción. Opcionalmente, una acción de este tipo puede tener una pregunta de destino a la que afecta.",
    // [Auto-translated] "Choose whether or not to clear values for questions hidden by conditional logic and when to do it."
    clearInvisibleValues: "Elija si desea o no borrar los valores de las preguntas ocultas por la lógica condicional y cuándo hacerlo.",
    // "Choose from: \"On lost focus\" - the value is updated when the input field loses focus; \"While typing\" - the value is updated in real-time, as users are typing."
    textUpdateMode: "Elija entre: \"Al perder el foco\": el valor se actualiza cuando el campo de entrada pierde el foco; \"Mientras escribes\": el valor se actualiza en tiempo real, a medida que los usuarios escriben.",
    // [Auto-translated] "The left value serves as a column ID used in conditional rules, the right value is displayed to respondents."
    columns: "El valor de la izquierda sirve como identificador de columna que se usa en las reglas condicionales, el valor de la derecha se muestra a los encuestados.",
    // "The left value serves as a row ID used in conditional rules, the right value is displayed to respondents."
    rows: "El valor de la izquierda sirve como un ID de fila que se usa en las reglas condicionales, el valor de la derecha se muestra a los encuestados.",
    // [Auto-translated] "Accepts CSS values (px, %, in, pt, etc.)."
    columnMinWidth: "Acepta valores CSS (px, %, in, pt, etc.).",
    // [Auto-translated] "Accepts CSS values (px, %, in, pt, etc.)."
    rowTitleWidth: "Acepta valores CSS (px, %, in, pt, etc.).",
    // [Auto-translated] "Visible only if at least one column displays total values set with \"Aggregation method\" or \"Total value expression\"."
    totalText: "Visible solo si al menos una columna muestra los valores totales establecidos con \"Método de agregación\" o \"Expresión de valor total\".",
    // "Sets the location of an error message in relation to a cell with invalid input. The \"Inherit\" option applies the setting from the \"Error message alignment\" property."
    cellErrorLocation: "Establece la ubicación de un mensaje de error en relación con una celda con entrada no válida. La opción \"Heredar\" aplica la configuración de la propiedad \"Alineación de mensajes de error\".",
    // "Sets the location of error messages for questions nested in detail sections. The \"Inherit\" option applies the setting from the \"Error message alignment\" property."
    detailErrorLocation: "Establece la ubicación de los mensajes de error para las preguntas anidadas en secciones de detalle. La opción \"Heredar\" aplica la configuración de la propiedad \"Alineación de mensajes de error\".",
    // "When the \"Prevent duplicate responses\" property is enabled, a respondent attempting to submit a duplicate entry will receive the following error message."
    keyDuplicationError: "Cuando la propiedad \"Evitar respuestas duplicadas\" está habilitada, un encuestado que intente enviar una entrada duplicada recibirá el siguiente mensaje de error.",
    matrixdropdown: {
      // [Auto-translated] "When the \"Prevent duplicate responses\" property is enabled for a matrix column, a respondent attempting to submit a duplicate entry will receive the following error message."
      keyDuplicationError: "Cuando la propiedad \"Evitar respuestas duplicadas\" está habilitada para una columna de matriz, un encuestado que intente enviar una entrada duplicada recibirá el siguiente mensaje de error."
    },
    // [Auto-translated] "Allows you to calculate total values based on an expression. The expression can include basic calculations (`{q1_id} + {q2_id}`), Boolean expressions (`{age} > 60`) and functions ('iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc.)."
    totalExpression: "Permite calcular los valores totales en función de una expresión. La expresión puede incluir cálculos básicos ('{q1_id} + {q2_id}'), expresiones booleanas ('{edad} > 60') y funciones ('iif()', 'today()', 'age()', 'min()', 'max()', 'avg()', etc.).",
    // "Reference a column ID to require a user to provide a unique response for each question within the specified column."
    keyName: "Si la columna especificada contiene valores idénticos, la encuesta arroja el error \"Valor de clave no única\".",
    // "Type a subtitle."
    description: "Escribe un subtítulo.",
    // [Auto-translated] "Choose a language to begin creating your survey. To add a translation, switch to a new language and translate the original text here or in the Translations tab."
    locale: "Elige un idioma para comenzar a crear tu encuesta. Para agregar una traducción, cambie a un nuevo idioma y traduzca el texto original aquí o en la pestaña Traducciones.",
    // "Sets the location of a detail section in relation to a row. Choose from: \"None\" - no detail section is added; \"Under the row\" - a detail section is placed under each row of the matrix; \"Under the row, display one detail section only\" - a detail section is displayed under a single row only, the remaining sections are collapsed."
    detailPanelMode: "Establece la ubicación de una sección de detalles en relación con una fila. Elija entre: \"Ninguno\": no se agrega ninguna expansión; \"Debajo de la fila\": se coloca una expansión de fila debajo de cada fila de la matriz; \"Debajo de la fila, mostrar solo una expansión de fila\": una expansión se muestra solo debajo de una sola fila, las expansiones de fila restantes se contraen.",
    // "Choose from: \"None\" - image maintains its original size; \"Contain\" - image is resized to fit while maintaining its aspect ratio; \"Cover\" - image fills the entire box while maintaining its aspect ratio; \"Fill\" - image is stretched to fill the box without maintaining its aspect ratio."
    imageFit: "Elija entre: \"Ninguno\": la imagen mantiene su tamaño original; \"Contener\": se cambia el tamaño de la imagen para que se ajuste manteniendo su relación de aspecto; \"Portada\": la imagen llena toda la caja manteniendo su relación de aspecto; \"Relleno\": la imagen se estira para llenar el cuadro sin mantener su relación de aspecto.",
    // "The \"Inherit\" option applies a survey-level setting (\"Disabled\" by default)."
    autoGrow: "Aumenta gradualmente la altura del campo de entrada a medida que se introducen los datos. Anula el ajuste \"Altura del campo de entrada (en líneas)\".",
    // [Auto-translated] "The \"Inherit\" option applies a survey-level setting (\"Enabled\" by default)."
    allowResize: "La opción \"Heredar\" aplica una configuración a nivel de encuesta (\"Habilitado\" de forma predeterminada).",
    // [Auto-translated] "A time interval in seconds after which the survey auto-advances to the \"Thank You\" page. When set to 0, counts the time spent on the survey."
    timeLimit: "Un intervalo de tiempo en segundos después del cual la encuesta avanza automáticamente a la página \"Gracias\". Cuando se establece en 0, cuenta el tiempo dedicado a la encuesta.",
    // [Auto-translated] "A time interval in seconds after which the survey auto-advances to the next page. Hides the \"Previous\" navigation button. When set to 0, counts the time spent on the current page."
    timeLimitPerPage: "Intervalo de tiempo en segundos después del cual la encuesta avanza automáticamente a la página siguiente. Oculta el botón de navegación \"Anterior\". Cuando se establece en 0, cuenta el tiempo dedicado a la página actual.",
    // [Auto-translated] "Enable this option to trigger validation when a user focuses on an empty input field and then leaves it without making any changes."
    validateVisitedEmptyFields: "Habilite esta opción para desencadenar la validación cuando un usuario se centre en un campo de entrada vacío y, a continuación, lo abandone sin realizar ningún cambio.",
    page: {
      // "A page ID that is not visible to respondents."
      name: "Un ID de página que no es visible para los encuestados.",
      // "Type a page subtitle."
      description: "Escribe un subtítulo de página.",
      // "A caption displayed on a navigation button in the progress bar or table of contents (TOC). If you leave this field empty, the navigation button will use the page title or page name. To enable the progress bar or TOC, go to \"Survey\" → \"Navigation\"."
      navigationTitle: "Un título que se muestra en un botón de navegación en la barra de progreso o en la tabla de contenido (TDC). Si dejas este campo vacío, el botón de navegación utilizará el título o el nombre de la página. Para habilitar la barra de progreso o la tabla de contenido, vaya a \"Encuesta\" → \"Navegación\".",
      // "A time interval in seconds after which the survey auto-advances to the next page. Hides the \"Previous\" navigation button. When set to 0, counts the time spent on the current page."
      timeLimit: "Un intervalo de tiempo en segundos después del cual la encuesta avanza automáticamente a la página siguiente.",
      // "Use the magic wand icon to set a conditional rule that determines page visibility."
      visibleIf: "Utilice el icono de la varita mágica para establecer una regla condicional que determine la visibilidad de la página.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the page."
      enableIf: "Utilice el icono de la varita mágica para establecer una regla condicional que deshabilite el modo de solo lectura de la página.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "Utilice el icono de la varita mágica para establecer una regla condicional que impida el envío de encuestas a menos que al menos una pregunta anidada tenga una respuesta.",
      // "Applies to all questions within this page. When set to \"Hidden\", it also hides question descriptions. If you want to override this setting, define title alignment rules for individual questions or panels. The \"Inherit\" option applies the survey-level setting (\"Top\" by default)."
      questionTitleLocation: "Se aplica a todas las preguntas de esta página. Si desea anular esta configuración, defina reglas de alineación de títulos para preguntas o paneles individuales. La opción \"Heredar\" aplica la configuración a nivel de encuesta (\"Superior\" de forma predeterminada).",
      // [Auto-translated] "Sets consistent width for question titles when they are aligned to the left of their question boxes. Accepts CSS values (px, %, in, pt, etc.)."
      questionTitleWidth: "Establece un ancho coherente para los títulos de las preguntas cuando están alineados a la izquierda de sus cuadros de preguntas. Acepta valores CSS (px, %, in, pt, etc.).",
      // "Sets the location of an error message in relation to the question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box. The \"Inherit\" option applies the survey-level setting (\"Top\" by default)."
      questionErrorLocation: "Establece la ubicación de un mensaje de error en relación con la pregunta con entrada no válida. Elija entre: \"Arriba\": se coloca un texto de error en la parte superior del cuadro de pregunta; \"Abajo\": se coloca un texto de error en la parte inferior del cuadro de pregunta. La opción \"Heredar\" aplica la configuración a nivel de encuesta (\"Superior\" de forma predeterminada).",
      // "Keeps the original order of questions or randomizes them. The \"Inherit\" option applies the survey-level setting (\"Original\" by default). The effect of this setting is only visible in the Preview tab."
      questionOrder: "Mantiene el orden original de las preguntas o las aleatoriza. La opción \"Heredar\" aplica la configuración a nivel de encuesta (\"Original\" de forma predeterminada). El efecto de esta configuración solo es visible en la pestaña Vista previa.",
      // "Sets the visibility of navigation buttons on the page. The \"Inherit\" option applies the survey-level setting, which defaults to \"Visible\"."
      showNavigationButtons: "Establece la visibilidad de los botones de navegación en la página. La opción \"Heredar\" aplica la configuración de nivel de encuesta, que por defecto es \"Visible\".",
      // [Auto-translated] "This table lets you configure each grid column on the page. It automatically sets the width percentage for each column based on the maximum number of elements in a row. To customize the grid layout, manually adjust these values and define the title width for all questions in each column."
      gridLayoutColumns: "Esta tabla le permite configurar cada columna de cuadrícula en la página. Establece automáticamente el porcentaje de ancho para cada columna en función del número máximo de elementos en una fila. Para personalizar el diseño de la cuadrícula, ajuste manualmente estos valores y defina el ancho del título para todas las preguntas de cada columna.",
      // [Auto-translated] "Specifies how questions on this page appear when they are read-only. \"Read-Only\" displays the questions with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the survey (\"Read-Only\" by default)."
      readOnlyMode: "Especifica cómo aparecen las preguntas de esta página cuando son de solo lectura. \"Solo lectura\" muestra las preguntas con sus controles habituales de entrada, pero deshabilitados para edición. \"Ver\" muestra las respuestas como texto u otros elementos no interactivos. \"Heredar\" utiliza el modo establecido para la encuesta (\"Solo lectura\" por defecto)."
    },
    // [Auto-translated] "Sets the location of a timer on a page."
    timerLocation: "Establece la ubicación de un temporizador en una página.",
    // "Choose from: \"Locked\" - users cannot expand or collapse entries; \"Collapse all\" - all entries start in a collapsed state; \"Expand all\" - all entries start in an expanded state; \"First expanded\" - only the first entry is initially expanded. Applies if \"Entry display mode\" is set to \"List\" and the \"Entry title pattern\" property is specified."
    panelsState: "Elija entre: \"Bloqueado\": los usuarios no pueden expandir ni contraer paneles; \"Contraer todo\": todos los paneles comienzan en un estado contraído; \"Expandir todo\": todos los paneles comienzan en un estado expandido; \"Primero expandido\": solo el primer panel se expande inicialmente.",
    // [Auto-translated] "Enter a shared property name within the array of objects that contains the image or video file URLs you want to display in the choice list."
    imageLinkName: "Introduzca un nombre de propiedad compartida dentro de la matriz de objetos que contiene las direcciones URL de los archivos de imagen o vídeo que desea mostrar en la lista de opciones.",
    // "The left value serves as an item ID used in conditional rules, the right value is displayed to respondents."
    choices: "El valor de la izquierda sirve como un identificador de elemento utilizado en las reglas condicionales, el valor de la derecha se muestra a los encuestados.",
    // [Auto-translated] "Type a user-friendly title to display."
    title: "Escriba un título fácil de usar para mostrar.",
    // [Auto-translated] "Ensures that users won't complete the survey until files are uploaded."
    waitForUpload: "Garantiza que los usuarios no completen la encuesta hasta que se carguen los archivos.",
    // [Auto-translated] "Accepts CSS values (px, %, in, pt, etc.)."
    minWidth: "Acepta valores CSS (px, %, in, pt, etc.).",
    // [Auto-translated] "Accepts CSS values (px, %, in, pt, etc.)."
    maxWidth: "Acepta valores CSS (px, %, in, pt, etc.).",
    // "Accepts CSS values (px, %, in, pt, etc.)."
    width: "Acepta valores CSS (px, %, in, pt, etc.).",
    // [Auto-translated] "A join identifier is a custom key that you can assign to several questions to link them together and sync their values. These values will be merged into a single array or object and stored in survey results using the key as the property name."
    valueName: "Un identificador de combinación es una clave personalizada que puede asignar a varias preguntas para vincularlas y sincronizar sus valores. Estos valores se combinarán en una sola matriz u objeto y se almacenarán en los resultados de la encuesta utilizando la clave como nombre de propiedad.",
    // [Auto-translated] "A value displayed in HTML questions and in the dynamic titles and descriptions of survey elements when the question value is empty."
    defaultDisplayValue: "Un valor que se muestra en las preguntas HTML y en los títulos dinámicos y las descripciones de los elementos de la encuesta cuando el valor de la pregunta está vacío.",
    // [Auto-translated] "In single- and multiple-selection question types, each choice option has an ID and display value. When selected, this setting shows a display value instead of an ID value in HTML questions and dynamic titles and descriptions of survey elements."
    useDisplayValuesInDynamicTexts: "En los tipos de preguntas de selección única y múltiple, cada opción de opción tiene un ID y un valor de visualización. Cuando se selecciona, esta configuración muestra un valor de visualización en lugar de un valor de ID en las preguntas HTML y en los títulos dinámicos y las descripciones de los elementos de la encuesta.",
    // "Choose whether or not to clear question values hidden by conditional logic and when to do it. The \"Inherit\" option applies the survey-level setting (\"Upon survey completion\" by default)."
    clearIfInvisible: "Elija si desea o no borrar los valores de las preguntas ocultos por la lógica condicional y cuándo hacerlo. La opción \"Heredar\" aplica la configuración de nivel de encuesta (\"Al finalizar la encuesta\" de forma predeterminada).",
    // "Choose from: \"All\" - copies all choice options from the selected question; \"Selected\" - dynamically copies only selected choice options; \"Unselected\" - dynamically copies only unselected choice options. The \"None\" and \"Other\" options are copied by default if enabled in the source question."
    choicesFromQuestionMode: "Elija entre: \"Todas\": copia todas las opciones de elección de la pregunta seleccionada; \"Seleccionado\": copia dinámicamente solo las opciones de elección seleccionadas; \"No seleccionado\": copia dinámicamente solo las opciones de elección no seleccionadas. Las opciones \"Ninguno\" y \"Otro\" se copian de forma predeterminada si están habilitadas en la pregunta de origen.",
    // [Auto-translated] "In single- and multiple-selection question types, each choice option has an ID and display value. This setting specifies which matrix column or panel question should provide the IDs."
    choiceValuesFromQuestion: "En los tipos de preguntas de selección única y múltiple, cada opción de opción tiene un ID y un valor de visualización. Esta configuración especifica qué columna de matriz o pregunta de panel debe proporcionar los identificadores.",
    // [Auto-translated] "In single- and multiple-selection question types, each choice option has an ID and display value. This setting specifies which matrix column or panel question should provide the display texts."
    choiceTextsFromQuestion: "En los tipos de preguntas de selección única y múltiple, cada opción de opción tiene un ID y un valor de visualización. Esta configuración especifica qué columna de matriz o pregunta de panel debe proporcionar los textos de visualización.",
    // [Auto-translated] "Select to let respondents add their own choices if the desired option isn't available in the dropdown. Custom choices will only be stored temporarily for the duration of the current browser session."
    allowCustomChoices: "Seleccione esta opción para permitir que los encuestados agreguen sus propias opciones si la opción deseada no está disponible en el menú desplegable. Las opciones personalizadas solo se almacenarán temporalmente durante la sesión actual del navegador.",
    // [Auto-translated] "When selected, users can include additional input in a separate comment box."
    showOtherItem: "Cuando se selecciona, los usuarios pueden incluir entradas adicionales en un cuadro de comentarios independiente.",
    // "Displays each special choice option (\"None\", \"Other\", \"Select All\") on a new line, even when using a multiple-column layout."
    separateSpecialChoices: "Muestra cada opción de opción especial (\"Ninguno\", \"Otro\", \"Seleccionar todo\") en una nueva línea, incluso cuando se utiliza un diseño de varias columnas.",
    // [Auto-translated] "Specify the location within the service dataset where the target array of objects is located. Leave empty if the URL already points to the array."
    path: "Especifique la ubicación dentro del dataset de servicio donde se encuentra la matriz de objetos de destino. Déjelo en vacío si la dirección URL ya apunta a la matriz.",
    choicesbyurl: {
      // "Enter a uniform property name within the array of objects whose value will be stored as a response in survey results."
      valueName: " "
    },
    // [Auto-translated] "Enter a uniform property name within the array of objects that contains the values you want to display in the choice list."
    titleName: "Escriba un nombre de propiedad uniforme dentro de la matriz de objetos que contiene los valores que desea mostrar en la lista de opciones.",
    // [Auto-translated] "Select to allow the service to return an empty response or array."
    allowEmptyResponse: "Seleccione esta opción para permitir que el servicio devuelva una respuesta o matriz vacía.",
    // [Auto-translated] "Use the magic wand icon to set a conditional rule that determines the visibility of all choice options."
    choicesVisibleIf: "Utilice el icono de la varita mágica para establecer una regla condicional que determine la visibilidad de todas las opciones de elección.",
    // [Auto-translated] "The left value serves as an item ID used in conditional rules, the right value is displayed to respondents."
    rateValues: "El valor de la izquierda sirve como un identificador de elemento utilizado en las reglas condicionales, el valor de la derecha se muestra a los encuestados.",
    rating: {
      // "\"Auto\" selects between the \"Buttons\" and \"Dropdown\" modes based on the available width. When the width is insufficient to display buttons, the question displays a dropdown."
      displayMode: "\"Auto\" selecciona entre los modos \"Botones\" y \"Desplegable\" en función del ancho disponible. Cuando el ancho es insuficiente para mostrar los botones, la pregunta muestra un menú desplegable."
    },
    // [Auto-translated] "Allows you to connect questions that produce results in different formats. When such questions are linked together using a join identifier, this shared property stores selected question values."
    valuePropertyName: "Permite conectar preguntas que producen resultados en diferentes formatos. Cuando estas preguntas se vinculan entre sí mediante un identificador de combinación, esta propiedad compartida almacena los valores de pregunta seleccionados.",
    // [Auto-translated] "Select if you want to update the drop-down menu contents to match the search query that a user is typing in the input field."
    searchEnabled: "Seleccione si desea actualizar el contenido del menú desplegable para que coincida con la consulta de búsqueda que un usuario está escribiendo en el campo de entrada.",
    // [Auto-translated] "A value to save in survey results when respondents give a positive answer."
    valueTrue: "Un valor que se debe guardar en los resultados de la encuesta cuando los encuestados dan una respuesta positiva.",
    // [Auto-translated] "A value to save in survey results when respondents give a negative answer."
    valueFalse: "Un valor que se debe guardar en los resultados de la encuesta cuando los encuestados dan una respuesta negativa.",
    // [Auto-translated] "It's not recommended that you disable this option as it overrides the Preview image and makes it hard for a user to understand whether the files have been uploaded."
    showPreview: "No se recomienda deshabilitar esta opción, ya que invalida la imagen de vista previa y dificulta que un usuario comprenda si los archivos se han cargado.",
    // [Auto-translated] "Enable to rank only selected choices. Users will drag selected items from the choice list to order them within the ranking area."
    selectToRankEnabled: "Habilite esta opción para clasificar solo las opciones seleccionadas. Los usuarios arrastrarán los elementos seleccionados de la lista de opciones para ordenarlos dentro del área de clasificación.",
    // [Auto-translated] "Enter a list of choices that will be suggested to the respondent during input."
    dataList: "Ingrese una lista de opciones que se sugerirán al encuestado durante la entrada.",
    // [Auto-translated] "The setting only resizes the input fields and doesn't affect the width of the question box."
    inputSize: "La configuración solo cambia el tamaño de los campos de entrada y no afecta al ancho del cuadro de pregunta.",
    // [Auto-translated] "Sets consistent width for all item labels. Accepts CSS values (px, %, in, pt, etc.)."
    itemTitleWidth: "Establece un ancho consistente para todas las etiquetas de artículos. Acepta valores CSS (px, %, in, pt, etc.).",
    // "Select how to align input value within the field. The default setting \"Auto\" aligns the input value to the right if currency or numeric masking is applied and to the left if not."
    inputTextAlignment: "Seleccione cómo alinear el valor de entrada dentro del campo. La configuración predeterminada \"Auto\" alinea el valor de entrada a la derecha si se aplica el enmascaramiento numérico o de moneda y a la izquierda si no se aplica.",
    // [Auto-translated] "Serves as a substitute when the image cannot be displayed on a user's device and for accessibility purposes."
    altText: "Sirve como sustituto cuando la imagen no se puede mostrar en el dispositivo de un usuario y por motivos de accesibilidad.",
    // "Defines the color of the selected emoji when the Rating icon type is set to \"Smileys\". Choose between: \"Default\" - the selected emoji appears in default survey color; \"Scale\" - the selected emoji inherits color from the rating scale."
    rateColorMode: "Define el color del emoji seleccionado cuando el tipo de icono de clasificación se establece en \"Emoticonos\". Elija entre: \"Predeterminado\": el emoji seleccionado aparece en el color predeterminado de la encuesta; \"Escala\": el emoji seleccionado hereda el color de la escala de calificación.",
    expression: {
      // "An expression ID that is not visible to respondents."
      name: "Un identificador de expresión que no es visible para los encuestados.",
      // "Type an expression subtitle."
      description: "Escriba un subtítulo de expresión.",
      // "An expression can include basic calculations (`{q1_id} + {q2_id}`), conditions (`{age} > 60`), and functions ('iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc.)."
      expression: "Una expresión puede incluir cálculos básicos ('{q1_id} + {q2_id}'), condiciones ('{edad} > 60') y funciones ('iif()', 'hoy()', 'edad()', 'min()', 'max()', 'avg()', etc.)."
    },
    // "Select to store the \"Other\" option value as a separate property in survey results."
    storeOthersAsComment: "Seleccione esta opción para almacenar el valor de la opción \"Otro\" como una propiedad independiente en los resultados de la encuesta.",
    // [Auto-translated] "Use {0} as a placeholder for the actual value."
    format: "Utilice {0} como marcador de posición para el valor real.",
    // [Auto-translated] "Select \"Custom\" to add your own file extensions on top of the predefined categories."
    acceptedCategories: "Selecciona \"Personalizado\" para añadir tus propias extensiones de archivo encima de las categorías predefinidas.",
    // [Auto-translated] "Enter file extensions separated by commas (e.g., .csv, .xml)."
    acceptedTypes: "Introduce extensiones de archivo separadas por comas (por ejemplo, .csv, .xml).",
    // [Auto-translated] "Arranges choice options in a multi-column layout. When set to 0, the options are displayed in a single line. Applies only to columns with \"Cell input type\" set to Radio Button Group or Checkboxes."
    columnColCount: "Organiza las opciones de elección en un diseño de varias columnas. Cuando se establece en 0, las opciones se muestran en una sola línea. Se aplica solo a las columnas con \"Tipo de entrada de celda\" establecido en Grupo de botones de opción o Casillas de verificación.",
    // [Auto-translated] "Select the data type that the user's browser can retrieve. This data is sourced either from past values entered by the user or from pre-configured values if any have been saved by the user for autocompletion."
    autocomplete: "Seleccione el tipo de datos que puede recuperar el explorador del usuario. Estos datos se obtienen de valores anteriores ingresados por el usuario o de valores preconfigurados si el usuario ha guardado alguno para completarlos automáticamente.",
    // "Applies when \"File source type\" is \"Local file\" or when camera is unavailable"
    filePlaceholder: "Se aplica cuando \"Tipo de fuente\" es \"Archivos locales\" o cuando la cámara no está disponible",
    // "Applies when \"File source type\" is \"Camera\"."
    photoPlaceholder: "Se aplica cuando \"Tipo de fuente\" es \"Cámara\".",
    // "Applies when \"File source type\" is \"Local file or camera\"."
    fileOrPhotoPlaceholder: "Se aplica cuando \"Tipo de fuente\" es \"Archivos locales o cámara\".",
    // "Arranges choice options in a multi-column layout. When set to 0, the options are displayed in a single line."
    colCount: "Organiza las opciones de elección en un diseño de varias columnas. Cuando se establece en 0, las opciones se muestran en una sola línea.",
    multipletext: {
      // [Auto-translated] "Arranges text boxes in a multi-column layout."
      colCount: "Organiza los cuadros de texto en un diseño de varias columnas."
    },
    masksettings: {
      // "Select if you want to store the question value with an applied mask in survey results."
      saveMaskedValue: "Seleccione si desea almacenar el valor de la pregunta con una máscara aplicada en los resultados de la encuesta."
    },
    regionalformat: {
      // [Auto-translated] "A region whose formats apply to date-time, numeric, and currency input masks. If not specified, the survey language is used."
      locale: "Una región cuyos formatos se aplican a máscaras de entrada de fecha, hora y moneda. Si no se especifica, se utiliza el lenguaje de la encuesta.",
      // [Auto-translated] "Overrides the region's date format used in input masks. The pattern can contain separator characters and the following placeholders:<br>`m` - Month number.<br>`mm` - Month number, with a leading zero for single-digit values.<br>`d` - Day of the month.<br>`dd` - Day of the month, with a leading zero for single-digit values.<br>`yy` - The last two digits of the year.<br>`yyyy` - Four-digit year."
      datePattern: "Anula el formato de fecha de la región usado en las máscaras de entrada. El patrón puede contener caracteres separados y los siguientes marcadores: <br>'m' - Número de mes.<br> 'mm' - Número de mes, con un cero inicial para valores de un solo dígito. <br>'d' - Día del mes. <br>'dd' - Día del mes, con un cero inicial para valores de un solo dígito. <br>'yy' - Los dos últimos dígitos del año. <br>'yyy' - Año de cuatro dígitos.",
      // [Auto-translated] "Overrides the region's time format used in input masks. The pattern can contain separator characters and the following placeholders:<br>`H` - Hours in 24-hour format.<br>`HH` - Hours in 24-hour format, with a leading zero for single-digit values.<br>`h` - Hours in 12-hour format.<br>`hh` - Hours in 12-hour format, with a leading zero for single-digit values.<br>`MM` - Minutes.<br>`ss` - Seconds.<br>`TT` - 12-hour clock period in uppercase (AM/PM).<br>`tt` - 12-hour clock period in lowercase (am/pm)."
      timePattern: "Anula el formato de tiempo de la región usado en las máscaras de entrada. El patrón puede contener caracteres separados y los siguientes marcadores: <br>'H' - Horas en formato de 24 horas.<br> 'HH' - Horas en formato de 24 horas, con cero inicial para valores de un solo dígito. <br>'h' - Horas en formato de 12 horas. <br>'hh' - Horas en formato de 12 horas, con cero inicial para valores de un solo dígito. <br>'MM' - Minutos. <br>'ss' - Segundos. <br>'TT' - Periodo de reloj de 12 horas en mayúsculas (AM/PM). <br>'tt' - Periodo de reloj de 12 horas en minúsculas (am/pm).",
      // [Auto-translated] "Overrides the symbol the region uses to separate the fractional part from the integer part of a displayed number in input masks."
      decimalSeparator: "Anula el símbolo que la región utiliza para separar la parte fraccionaria de la parte entera de un número mostrado en las máscaras de entrada.",
      // [Auto-translated] "Overrides the symbol the region uses to separate the digits of a large number into groups of three in input masks."
      thousandsSeparator: "Anula el símbolo que la región utiliza para separar los dígitos de un gran número en grupos de tres en las máscaras de entrada.",
      // [Auto-translated] "Overrides the region's currency symbol or code used in input masks."
      currencySymbol: "Anula el símbolo o código de la moneda de la región utilizado en las máscaras de entrada.",
      // [Auto-translated] "Overrides the region's currency pattern used in input masks. The pattern can contain the following placeholders:<br>`@` - Currency symbol or code.<br>`#` - Number.<br>`-` - Position of the minus sign in negative values (if omitted, the minus sign is placed at the beginning)."
      currencyPattern: "Anula el patrón de moneda de la región usado en las máscaras de entrada. El patrón puede contener los siguientes marcadores de posición: <br>'@' - Símbolo o código de moneda.<br> '#' - Número. <br>'-' - Posición del signo menos en valores negativos (si se omite, el signo menos se coloca al principio)."
    },
    patternmask: {
      // "The pattern can contain string literals and the following placeholders: `9` - for a digit; `a` - for an upper- or lower-case letter; `#` - for a digit or an upper- or lower-case letter. Use backslash `\\` to escape a character."
      pattern: "El patrón puede contener literales de cadena y los siguientes marcadores de posición: '9': para un dígito; 'a' - para una letra mayúscula o minúscula; '#' - para un dígito o una letra mayúscula o minúscula. Use la barra invertida '\\' para escapar de un carácter."
    },
    datetimemask: {
      // "The pattern can contain separator characters and the following placeholders:<br>`m` - Month number.<br>`mm` - Month number, with leading zero for single-digit values.<br>`d` - Day of the month.<br>`dd` - Day of the month, with leading zero for single-digit values.<br>`yy` - The last two digits of the year.<br>`yyyy` - Four-digit year.<br>`H` - Hours in 24-hour format.<br>`HH` - Hours in 24-hour format, with leading zero for single-digit values.<br>`h` - Hours in 12-hour format.<br>`hh` - Hours in 12-hour format, with leading zero for single-digit values.<br>`MM` - Minutes.<br>`ss` - Seconds.<br>`TT` - 12-hour clock period in upper case (AM/PM).<br>`tt` - 12-hour clock period in lower case (am/pm)."
      pattern: "El patrón puede contener caracteres separadores y los siguientes marcadores de posición:<br>'m' - Número de mes.<br>'mm': número de mes, con cero a la izquierda para valores de un solo dígito. <br>'d' - Día del mes. <br>'dd': día del mes, con cero a la izquierda para valores de un solo dígito. <br>'yy': los dos últimos dígitos del año. <br>'yyyy' - Año de cuatro dígitos. <br>'H' - Horas en formato de 24 horas. <br>'HH': horas en formato de 24 horas, con cero a la izquierda para valores de un solo dígito. <br>'h' - Horas en formato de 12 horas. <br>'hh': horas en formato de 12 horas, con cero a la izquierda para valores de un solo dígito. <br>'MM' - Actas. <br>'ss' - Segundos. <br>'TT': período de reloj de 12 horas en mayúsculas (AM/PM). <br>'tt' - Período de reloj de 12 horas en minúsculas (am/pm)."
    },
    numericmask: {
      // "A symbol used to separate the fractional part from the integer part of a displayed number."
      decimalSeparator: "Símbolo utilizado para separar la parte fraccionaria de la parte entera de un número mostrado.",
      // "A symbol used to separate the digits of a large number into groups of three."
      thousandsSeparator: "Símbolo que se utiliza para separar los dígitos de un número grande en grupos de tres.",
      // "Limits how many digits to retain after the decimal point for a displayed number."
      precision: "Limita el número de dígitos que se conservan después del punto decimal de un número mostrado.",
      // [Auto-translated] "Displays trailing zeros in the fractional part up to the specified precision. For example, with a precision of 2, an input value of 1.2 is displayed as 1.20."
      showTrailingZeros: "Muestra ceros que van a la parte fraccional hasta la precisión especificada. Por ejemplo, con una precisión de 2, un valor de entrada de 1,2 se muestra como 1,20."
    },
    currencymask: {
      // [Auto-translated] "A currency symbol or code displayed with the value. The region's symbol is used by default. Clear this property to display no symbol."
      currencySymbol: "Un símbolo o código de moneda mostrado con el valor. El símbolo de la región se usa por defecto. Borra esta propiedad para no mostrar ningún símbolo.",
      // [Auto-translated] "Specifies the positions of the number, currency symbol, and minus sign. The pattern can contain the following placeholders:<br>`@` - Currency symbol or code.<br>`#` - Number.<br>`-` - Position of the minus sign in negative values (if omitted, the minus sign is placed at the beginning)."
      currencyPattern: "Especifica las posiciones del número, símbolo de moneda y signo de menos. El patrón puede contener los siguientes marcadores de posición: <br>'@' - Símbolo o código de moneda.<br> '#' - Número. <br>'-' - Posición del signo menos en valores negativos (si se omite, el signo menos se coloca al principio)."
    },
    theme: {
      // "This setting applies only to questions outside of a panel."
      isPanelless: "Esta configuración solo se aplica a las preguntas fuera de un panel.",
      // "Sets a supplementary color that highlights key survey elements."
      primaryColor: "Establece un color complementario que resalta los elementos clave de la encuesta.",
      // "Adjusts the transparency of panels and question boxes relative to the survey background."
      panelBackgroundTransparency: "Ajusta la transparencia de los paneles y cuadros de preguntas en relación con el fondo de la encuesta.",
      // "Adjusts the transparency of input elements relative to the survey background."
      questionBackgroundTransparency: "Ajusta la transparencia de los elementos de entrada en relación con el fondo de la encuesta.",
      // "Sets the corner radius for all rectangular elements. Enable the Advanced Mode if you want to set individual corner radius values for input elements or panels and question boxes."
      cornerRadius: "Define el radio de vértice de todos los elementos rectangulares. Active el modo avanzado si desea establecer valores de radio de vértice individuales para elementos de entrada o paneles y cuadros de preguntas.",
      // [Auto-translated] "Sets the main background color of the survey."
      "--sjs2-color-utility-surface-survey": "Establece el color de fondo principal de la encuesta."
    },
    header: {
      // "The \"Same as container\" option auto-adjusts the header content area width to fit into the HTML element the survey is placed in."
      inheritWidthFrom: "La opción \"Igual que el contenedor\" ajusta automáticamente el ancho del área de contenido del encabezado para que quepa en el elemento HTML en el que se coloca la encuesta.",
      // [Auto-translated] "The width of the header area that contains the survey title and description, measured in pixels."
      textAreaWidth: "El ancho del área de encabezado que contiene el título y la descripción de la encuesta, medido en píxeles.",
      // [Auto-translated] "When enabled, the top of the survey overlays the bottom of the header."
      overlapEnabled: "Cuando se habilita, la parte superior de la encuesta se superpone a la parte inferior del encabezado.",
      // [Auto-translated] "When set to 0, the height is calculated automatically to accommodate the header's content."
      mobileHeight: "Cuando se establece en 0, la altura se calcula automáticamente para acomodar el contenido del encabezado."
    },
    // "The \"Same as container\" option auto-adjusts the progress bar area width to fit into the HTML element the survey is placed in."
    progressBarInheritWidthFrom: "La opción \"Igual que el contenedor\" ajusta automáticamente el ancho del área de la barra de progreso para que quepa en el elemento HTML en el que se coloca la encuesta.",
    // [Auto-translated] "Used when the 'Survey layout' is set to 'Single input field per page'. In this layout, the matrix is split so that each input field appears on a separate page. Use the {rowIndex} placeholder to insert auto numbering, {rowTitle} or {rowName} to reference the row's title or ID, and {row.columnid} to include the value of a specific matrix column."
    singleInputTitleTemplate: "Se utiliza cuando el 'Diseño de encuesta' se establece en 'Campo de entrada único por página'. En este diseño, la matriz se divide para que cada campo de entrada aparezca en una página separada. Use el marcador de posición {rowIndex} para insertar la numeración automática, {rowTitle} o {rowName} para hacer referencia al título o identificador de la fila y {row.columnid} para incluir el valor de una columna de matriz específica."
  },
  // Properties
  p: {
    title: {
      // "title"
      name: "título",
      // "Leave it empty, if it is the same as 'Name'"
      title: "Dejarlo vacío, si es lo mismo que 'Name'"
    },
    // "Allow multiple selection"
    multiSelect: "Permitir múltiple selección",
    // "Show image and video captions"
    showLabel: "Mostrar leyenda de imagen",
    // [Auto-translated] "Swap the order of Yes and No"
    swapOrder: "Cambiar el orden de Sí y No",
    // "Value"
    value: "Valor",
    // [Auto-translated] "Tab alignment"
    tabAlign: "Alineación de tabulaciones",
    // [Auto-translated] "File source type"
    sourceType: "Tipo de origen de archivo",
    // [Auto-translated] "Default camera"
    cameraFacingMode: "Cámara predeterminada",
    // [Auto-translated] "Fit to container"
    fitToContainer: "Ajuste al contenedor",
    // [Auto-translated] "Set value expression"
    setValueExpression: "Establecer expresión de valor",
    // "Description"
    description: "Descripción", // Auto-generated string
    // [Auto-translated] "Logo fit"
    logoFit: "Ajuste del logotipo",
    // [Auto-translated] "Pages"
    pages: "Páginas", // Auto-generated string
    // [Auto-translated] "Questions"
    questions: "Preguntas", // Auto-generated string
    // "Triggers"
    triggers: "disparadores",
    // [Auto-translated] "Custom variables"
    calculatedValues: "Variables personalizadas",
    // [Auto-translated] "Survey id"
    surveyId: "ID de la encuesta", // Auto-generated string
    // [Auto-translated] "Survey post id"
    surveyPostId: "ID de publicación de la encuesta", // Auto-generated string
    // [Auto-translated] "Survey show data saving"
    surveyShowDataSaving: "La encuesta muestra el ahorro de datos", // Auto-generated string
    // [Auto-translated] "Question description alignment"
    questionDescriptionLocation: "Alineación de la descripción de la pregunta",
    // [Auto-translated] "Progress bar type"
    progressBarType: "Tipo de barra de progreso", // Auto-generated string
    // [Auto-translated] "Show table of contents (TOC)"
    showTOC: "Mostrar tabla de contenido (TDC)",
    // [Auto-translated] "TOC alignment"
    tocLocation: "Alineación de la tabla de contenido",
    // [Auto-translated] "Question title pattern"
    questionTitlePattern: "Patrón de título de pregunta", // Auto-generated string
    // [Auto-translated] "Survey width mode"
    widthMode: "Modo de ancho de topografía",
    // [Auto-translated] "Show brand info"
    showBrandInfo: "Mostrar información de la marca", // Auto-generated string
    // [Auto-translated] "Use display values in dynamic texts"
    useDisplayValuesInDynamicTexts: "Usar valores de visualización en textos dinámicos",
    // "Visible if"
    visibleIf: "visible si", // Auto-generated string
    // [Auto-translated] "Default value expression"
    defaultValueExpression: "Expresión de valor predeterminada",
    // "Required if"
    requiredIf: "Requerido si", // Auto-generated string
    // [Auto-translated] "Reset value if"
    resetValueIf: "Restablecer valor si",
    // [Auto-translated] "Set value if"
    setValueIf: "Establezca el valor si",
    // "Validation rules"
    validators: "Validadores",
    // [Auto-translated] "Bindings"
    bindings: "Enlaces", // Auto-generated string
    // [Auto-translated] "Render as"
    renderAs: "Renderizar como", // Auto-generated string
    // [Auto-translated] "Attach original items"
    attachData: "Adjuntar elementos originales", // Auto-generated string
    // "Choices"
    choices: "opciones",
    // "Choices by url"
    choicesByUrl: "opciones por URL", // Auto-generated string
    // "Currency"
    currency: "divisa", // Auto-generated string
    // [Auto-translated] "Cell hint"
    cellHint: "Sugerencia de celda", // Auto-generated string
    // [Auto-translated] "Total maximum fraction digits"
    totalMaximumFractionDigits: "Total máximo de fracción de dígitos", // Auto-generated string
    // [Auto-translated] "Total minimum fraction digits"
    totalMinimumFractionDigits: "Total de dígitos de fracción mínima", // Auto-generated string
    // "Columns"
    columns: "columnas", // Auto-generated string
    // [Auto-translated] "Detail elements"
    detailElements: "Elementos de detalle", // Auto-generated string
    // [Auto-translated] "Allow adaptive actions"
    allowAdaptiveActions: "Permitir acciones adaptables", // Auto-generated string
    // "Default row value"
    defaultRowValue: "Valor por defecto Fila", // Auto-generated string
    // [Auto-translated] "Auto-expand new row details"
    detailPanelShowOnAdding: "Expandir automáticamente los detalles de las nuevas filas",
    // [Auto-translated] "Choices lazy load enabled"
    choicesLazyLoadEnabled: "Opciones de carga diferida habilitadas", // Auto-generated string
    // [Auto-translated] "Choices lazy load page size"
    choicesLazyLoadPageSize: "Opciones de tamaño de página de carga diferida", // Auto-generated string
    // [Auto-translated] "Input field component"
    inputFieldComponent: "Componente de campo de entrada", // Auto-generated string
    // [Auto-translated] "Item component"
    itemComponent: "Componente de elemento", // Auto-generated string
    // [Auto-translated] "Min"
    min: "Min", // Auto-generated string
    // [Auto-translated] "Max"
    max: "Máximo", // Auto-generated string
    // [Auto-translated] "Min value expression"
    minValueExpression: "Expresión de valor mínimo", // Auto-generated string
    // [Auto-translated] "Max value expression"
    maxValueExpression: "Expresión de valor máximo", // Auto-generated string
    // [Auto-translated] "Step"
    step: "Paso", // Auto-generated string
    // [Auto-translated] "Items for auto-suggest"
    dataList: "Elementos para sugerir automáticamente",
    // "Input field width (in characters)"
    inputSize: "artículos",
    // [Auto-translated] "Item label width"
    itemTitleWidth: "Ancho de la etiqueta del artículo",
    // [Auto-translated] "Input value alignment"
    inputTextAlignment: "Alineación de valores de entrada",
    // [Auto-translated] "Elements"
    elements: "Elementos", // Auto-generated string
    // [Auto-translated] "Content"
    content: "Contenido", // Auto-generated string
    // [Auto-translated] "Navigation title"
    navigationTitle: "Título de navegación", // Auto-generated string
    // [Auto-translated] "Navigation description"
    navigationDescription: "Descripción de navegación", // Auto-generated string
    // [Auto-translated] "Long tap"
    longTap: "Toque largo", // Auto-generated string
    // [Auto-translated] "Expand input field dynamically"
    autoGrow: "Expandir el campo de entrada dinámicamente",
    // [Auto-translated] "Enable resize handle"
    allowResize: "Habilitar el identificador de cambio de tamaño",
    // [Auto-translated] "Accept carriage return"
    acceptCarriageReturn: "Aceptar devolución de transporte", // Auto-generated string
    // [Auto-translated] "Display mode"
    displayMode: "Modo de visualización",
    // [Auto-translated] "Rate type"
    rateType: "Tipo de tarifa", // Auto-generated string
    // "Label"
    label: "etiqueta", // Auto-generated string
    // [Auto-translated] "Content mode"
    contentMode: "Modo de contenido",
    // [Auto-translated] "Image and thumbnail fit"
    imageFit: "Ajuste de imagen y miniatura",
    // [Auto-translated] "Alt text"
    altText: "Texto alternativo",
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
    runExpression: "Ejecutar expresión", // Auto-generated string
    // [Auto-translated] "Show caption"
    showCaption: "Mostrar pie de foto", // Auto-generated string
    // [Auto-translated] "Icon name"
    iconName: "Nombre del icono", // Auto-generated string
    // [Auto-translated] "Icon size"
    iconSize: "Tamaño del icono", // Auto-generated string
    // [Auto-translated] "Precision"
    precision: "Precisión", // Auto-generated string
    // [Auto-translated] "Matrix drag handle area"
    matrixDragHandleArea: "Área del controlador de arrastre de matriz", // Auto-generated string
    // [Auto-translated] "Background image"
    backgroundImage: "Imagen de fondo",
    // [Auto-translated] "Background image fit"
    backgroundImageFit: "Ajuste de imagen de fondo", // Auto-generated string
    // [Auto-translated] "Background image attachment"
    backgroundImageAttachment: "Datos adjuntos de imagen de fondo", // Auto-generated string
    // [Auto-translated] "Background opacity"
    backgroundOpacity: "Opacidad de fondo", // Auto-generated string
    // [Auto-translated] "Allow selective ranking"
    selectToRankEnabled: "Permitir clasificación selectiva",
    // [Auto-translated] "Ranking area alignment"
    selectToRankAreasLayout: "Alineación del área de clasificación",
    // [Auto-translated] "Text to show if all options are selected"
    selectToRankEmptyRankedAreaText: "Texto para mostrar si todas las opciones están seleccionadas",
    // [Auto-translated] "Placeholder text for the ranking area"
    selectToRankEmptyUnrankedAreaText: "Texto de marcador de posición para el área de clasificación",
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
    themeName: "Nombre del tema"
  },
  theme: {
    // "Advanced mode"
    advancedMode: "Modo avanzado",
    // "Page"
    pageTitle: "Fuente del título de la página",
    // "Question box"
    questionTitle: "Fuente del título de la pregunta",
    // "Input element"
    editorPanel: "Elemento de entrada",
    // [Auto-translated] "Lines"
    lines: "Lineas",
    // [Auto-translated] "Default"
    primaryDefaultColor: "Predeterminado",
    // [Auto-translated] "Hover"
    primaryDarkColor: "Cernerse",
    // [Auto-translated] "Selected"
    primaryLightColor: "Seleccionado",
    // "Corner radius"
    cornerRadius: "Radio de esquina",
    // [Auto-translated] "Default background"
    backcolor: "Fondo predeterminado",
    // [Auto-translated] "Hover background"
    hovercolor: "Pasar el cursor de fondo",
    // [Auto-translated] "Font color"
    fontColor: "Color de la fuente",
    // [Auto-translated] "Background color"
    backgroundColor: "Color de fondo",
    // [Auto-translated] "Default color"
    primaryForecolor: "Color predeterminado",
    // [Auto-translated] "Disabled color"
    primaryForecolorLight: "Color deshabilitado",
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
    lineHeight: "Altura de la línea",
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
      default: "Predeterminado",
      // [Auto-translated] "Contrast"
      contrast: "Contraste",
      // [Auto-translated] "Borderless"
      borderless: "Sin bordes",
      // [Auto-translated] "Flat"
      flat: "Plano",
      // [Auto-translated] "Plain"
      plain: "Llanura",
      // [Auto-translated] "Soft"
      soft: "Suave",
      // [Auto-translated] "3D"
      threedimensional: ".3D",
      // [Auto-translated] "Monochrome"
      monochrome: "Monocromo"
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
      basic: "Básico",
      // [Auto-translated] "Advanced"
      advanced: "Avanzado",
      // [Auto-translated] "Expert"
      expert: "Experto"
    },
    // [Auto-translated] "Preset applied"
    presetApplied: "Preajuste aplicado"
  },
  // Results of survey-core/linter, shown in the JSON tab. A message key is composed as
  linter: {
    // [Auto-translated] "Line: {0}. "
    lineNumber: "Línea: {0}.", // {0} 1-based line number, prefixes an entry of the error list
    fixes: {
      "choices/dead-source": {
        // [Auto-translated] "Use the suggested name"
        setName: "Usa el nombre sugerido"
      },
      "choices/duplicate": {
        // [Auto-translated] "Remove the repeated item"
        removeItem: "Elimina el elemento repetido"
      },
      "element/unknown-type": {
        // [Auto-translated] "Use the suggested type"
        setType: "Utiliza el tipo sugerido"
      },
      "expression/unknown-function": {
        // [Auto-translated] "Use the suggested function"
        renameFunction: "Utiliza la función sugerida"
      },
      "mask/mismatch": {
        // [Auto-translated] "Use the suggested mask"
        setMaskType: "Usa la máscara sugerida"
      },
      "name/duplicate": {
        // [Auto-translated] "Give the element a free name"
        renameElement: "Dale al elemento un nombre libre"
      },
      "name/reserved": {
        // [Auto-translated] "Give the element a free name"
        renameElement: "Dale al elemento un nombre libre"
      },
      "property/dead": {
        // [Auto-translated] "Remove the property"
        removeKey: "Retirar la propiedad"
      },
      "property/invalid-value": {
        // [Auto-translated] "Use the nearest allowed value"
        clampToRange: "Utiliza el valor permitido más cercano",
        // [Auto-translated] "Remove the property"
        removeKey: "Retirar la propiedad",
        // [Auto-translated] "Use the suggested value"
        useAllowedValue: "Utiliza el valor sugerido"
      },
      "property/not-an-array": {
        // [Auto-translated] "Turn the value into a list"
        wrapInArray: "Convierte el valor en una lista"
      },
      "property/required": {
        // [Auto-translated] "Give the element a name"
        setName: "Dale un nombre al elemento"
      },
      "property/unknown": {
        // [Auto-translated] "Remove the property"
        removeKey: "Retirar la propiedad",
        // [Auto-translated] "Rename the property"
        renameKey: "Renombrar la propiedad"
      },
      "reference/unknown": {
        // [Auto-translated] "Use the suggested name"
        renameReference: "Usa el nombre sugerido",
        // [Auto-translated] "Use the suggested name"
        setKeyName: "Usa el nombre sugerido"
      },
      "trigger/unknown-target": {
        // [Auto-translated] "Use the suggested name"
        setName: "Usa el nombre sugerido"
      },
      "trigger/unknown-type": {
        // [Auto-translated] "Use the suggested type"
        setType: "Utiliza el tipo sugerido"
      },
      "validator/unknown-type": {
        // [Auto-translated] "Use the suggested type"
        setType: "Utiliza el tipo sugerido"
      }
    },
    messages: {
      "expression/syntax": {
        // [Auto-translated] "The expression \"{expression}\" cannot be parsed."
        unparsable: "La expresión \"{expresión}\" no puede ser analizada."
      },
      "reference/unknown": {
        // [Auto-translated] "\"{name}\" is not found - no question, panel, page, calculated value, or variable with that name exists."
        notFound: "\"{name}\" no se encuentra: no existe ninguna pregunta, panel, página, valor calculado o variable con ese nombre.",
        // [Auto-translated] "\"{segment}\" is not found in {containerType} \"{root}\" (reference: {name})."
        inContainer: "\"{segment}\" no se encuentra en {containerType} \"{root}\" (referencia: {name}).",
        // [Auto-translated] "\"{segment}\" is not found in the \"{scopePrefix}\" scope (reference: {name})."
        scopedUnknown: "\"{segment}\" no se encuentra en el ámbito \"{scopePrefix}\" (referencia: {name}).",
        // [Auto-translated] "The keyName of \"{name}\" names \"{key}\" - \"{name}\" has no {keyNoun} with that name, so duplicate-key validation never runs."
        keyNameNotFound: "El nombre clave de \"{name}\" nombra \"{key}\" - \"{name}\" no tiene {keyNoun} con ese nombre, por lo que la validación de clave duplicada nunca se ejecuta.",
        // [Auto-translated] "\"{name}\" is not found."
        functionArgNotFound: "\"{name}\" no se ha encontrado."
      },
      "reference/self": {
        // [Auto-translated] "The {prop} of \"{name}\" references the element itself (reference: {reference})."
        selfReference: "El {prop} de \"{name}\" hace referencia al propio elemento (referencia: {reference})."
      },
      "name/duplicate": {
        // [Auto-translated] "The name \"{name}\" is duplicated."
        elementNames: "El nombre \"{name}\" es duplicado.",
        // [Auto-translated] "The calculated value name \"{name}\" is already used by another calculated value."
        calculatedValueNames: "El nombre de valor calculado \"{name}\" ya está usado por otro valor calculado.",
        // [Auto-translated] "The calculated value \"{name}\" shares its name with another element, so one of them shadows the other."
        calculatedValueShadowsElement: "El valor calculado \"{name}\" comparte su nombre con otro elemento, por lo que uno de ellos sombrea al otro."
      },
      "name/shadowing": {
        // [Auto-translated] "The {nameKindText} \"{name}\" of this {ownerText} is also the built-in survey variable {{builtIn}} - the survey answers {{name}} first, so this one is unreachable in expressions."
        builtInVariable: "El {nameKindText} \"{name}\" de este {ownerText} también es la variable de encuesta incorporada {{builtIn}} - la encuesta responde {{name}} primero, por lo que esta es inaccesible en las expresiones.",
        // [Auto-translated] "The valueName \"{valueName}\" of \"{name}\" shares the value of {otherType} \"{otherName}\", which has no valueName of its own - \"{otherName}\" treats the fields \"{name}\" adds as unknown, and clearIncorrectValues() deletes them. Set its valueName to \"{valueName}\" too."
        valueNameShadowsElement: "El valorName \"{nombreDevalor}\" de \"{nombre}\" comparte el valor de {otroTipo} \"{otroNombre}\", que no tiene valor propio - \"{otroNombre}\" trata los campos que \"{nombre}\" añade como desconocidos y clearIncorrectValues() los elimina. Establece su valorName en \"{NombreValor}\" también.",
        // [Auto-translated] "The row \"{key}\" of matrixdropdown \"{otherName}\" is also {sharedKeyText} \"{name}\" sharing its value - a cell object and a single value cannot both live under one key; the runtime keeps one and deletes the other."
        dropdownRowConflict: "La fila \"{key}\" de matrixdropdown \"{otherName}\" también es {sharedKeyText} \"{name}\" compartiendo su valor: un objeto celda y un solo valor no pueden estar ambos bajo una misma clave; el runtime mantiene uno y elimina el otro.",
        // [Auto-translated] "The {type} \"{name}\" shares the data key \"{dataKey}\" with {otherType} \"{otherName}\" - it keeps {shapeText} there, while \"{otherName}\" keeps {otherShapeText}; one cannot hold the other's value, so clearIncorrectValues() deletes it."
        valueShapeConflict: "El {tipo} \"{nombre}\" comparte la clave de datos \"{llaveDatos}\" con {otroTipo} \"{otroNombre}\" - mantiene a {shapeText} allí, mientras que \"{otroNombre}\" mantiene {otroTextoForma}; uno no puede contener el valor del otro, por lo que clearIncorrectValues() lo elimina.",
        // [Auto-translated] "The data key \"{dataName}\" is also the comment key of \"{base}\" (its data key plus \"{suffix}\") - one write silently overwrites the other."
        commentKeyCollision: "La clave de datos \"{dataName}\" es también la clave de comentario de \"{base}\" (su clave de datos más \"{sufijo}\") — una escritura sobrescribe silenciosamente a la otra.",
        // [Auto-translated] "The data key \"{dataName}\" is also the totals key of \"{base}\" (its data key plus \"{suffix}\") - one write silently overwrites the other."
        totalKeyCollision: "La clave de datos \"{dataName}\" es también la clave de totales de \"{base}\" (su clave de datos más \"{sufijo}\") — una escritura sobrescribe silenciosamente a la otra.",
        // [Auto-translated] "The {trigger} trigger sets the variable \"{name}\", which is also the data key of question \"{questionName}\" - the variable answers {{name}} from then on, not the question."
        variableShadowsQuestion: "El disparador {trigger} establece la variable \"{name}\", que también es la clave de datos de la pregunta \"{questionName}\" - la variable responde a {{name}} a partir de ese momento, no a la pregunta."
      },
      "name/reserved": {
        // [Auto-translated] "The name \"{name}\" is reserved - a member of Object.prototype."
        questionName: "El nombre \"{name}\" está reservado: un miembro de Object.prototype.",
        // [Auto-translated] "The valueName \"{valueName}\" of \"{name}\" is reserved - a member of Object.prototype."
        valueName: "El valor \"{valueName}\" de \"{name}\" está reservado: un miembro de Object.prototype.",
        // [Auto-translated] "The column \"{name}\" of \"{matrixName}\" is reserved - a member of Object.prototype."
        columnName: "La columna \"{name}\" de \"{matrixName}\" está reservada: un miembro de Object.prototype.",
        // [Auto-translated] "The item \"{name}\" of \"{questionName}\" is reserved - a member of Object.prototype."
        itemName: "El elemento \"{name}\" de \"{questionName}\" está reservado: un miembro de Object.prototype.",
        // [Auto-translated] "The row \"{rowValue}\" of \"{name}\" is reserved - a member of Object.prototype."
        rowValue: "La fila \"{rowValue}\" de \"{name}\" está reservada: un miembro de Object.prototype.",
        // [Auto-translated] "The calculated value \"{name}\" is reserved - a member of Object.prototype."
        calculatedValueName: "El valor calculado \"{name}\" está reservado - un miembro de Object.prototype."
      },
      "element/unknown-type": {
        // [Auto-translated] "\"{name}\" has an unknown type \"{type}\"."
        unknownType: "\"{name}\" tiene un tipo desconocido \"{type}\".",
        // [Auto-translated] "\"{name}\" has no type - an element without a type is dropped."
        missingType: "\"{name}\" no tiene tipo: un elemento sin tipo se omite."
      },
      "property/unknown": {
        // [Auto-translated] "\"{key}\" is not a property of {ownerText} ({className})."
        unknownProperty: "\"{key}\" no es una propiedad de {ownerText} ({NombreClase})."
      },
      "property/dead": {
        // [Auto-translated] "\"{key}\" of {ownerText} is not serializable - it takes effect on load, and is dropped from the JSON whenever the survey is saved again."
        notSerializable: "\"{key}\" de {ownerText} no es serializable: se activa al cargar y se elimina del JSON cada vez que la encuesta se guarda de nuevo.",
        // [Auto-translated] "\"{key}\" and \"{aliasKey}\" of {ownerText} are two names of one property - the run time applies them in the order the JSON writes them, so \"{winner}\" wins."
        aliasDuplicate: "\"{key}\" y \"{aliasKey}\" de {ownerText} son dos nombres de una sola propiedad: el tiempo de ejecución los aplica en el orden en que el JSON los escribe, así que \"{winner}\" gana.",
        // [Auto-translated] "\"{key}\" is set on \"{name}\", but inputType \"{inputType}\" has no bounds - the run time ignores it."
        inertMinMax: "\"{key}\" está configurado en \"{name}\", pero inputType \"{inputType}\" no tiene límites: el tiempo de ejecución lo ignora."
      },
      "property/invalid-value": {
        // [Auto-translated] "The {key} of {ownerText} is {valueText} - not one of the allowed values ({allowedText})."
        notInChoices: "La {clave} de {ownerText} es {valueText} - no uno de los valores permitidos ({allowedText}).",
        // [Auto-translated] "The {key} of {ownerText} is {value}, outside its allowed range {rangeText}."
        outOfRange: "La {clave} de {ownerText} es {value}, fuera de su rango permitido {rangeText}.",
        // [Auto-translated] "The valueName \"{valueName}\" of \"{name}\" contains a \".\" - expressions read {{valueName}} as a path into \"{rootKey}\", so the data key itself can never be addressed."
        valueNameDotted: "El nombrevalorNombre \"{NombreValor}\" de \"{nombre}\" contiene una expresiones \".\" - - que leen {{NombreValor}} como un camino hacia \"{RootKey}\", por lo que la clave de datos en sí nunca puede ser direccionada."
      },
      "property/required": {
        // [Auto-translated] "{ownerText} has no \"{key}\" - the property is required for a {className}."
        missing: "{ownerText} no tiene \"{key}\" - la propiedad es necesaria para un {nombreclase}.",
        // [Auto-translated] "The name of the {className} is {valueText}, not a string - the survey cannot load it."
        notAString: "El nombre del {NombreClase} es {valueText}, no una cadena; la encuesta no puede cargarla."
      },
      "property/not-an-array": {
        // [Auto-translated] "The \"{key}\" of {ownerText} is not an array - the property holds a list, and the run time wraps the value into a one-item array."
        notAnArray: "La \"{clave}\" de {ownerText} no es un array: la propiedad contiene una lista, y el tiempo de ejecución envuelve el valor en un array de un solo elemento."
      },
      "variable/collision": {
        // [Auto-translated] "The variable definition declares \"{variable}\", which is also the data key of question \"{name}\" - setting the variable deletes the answer stored under that key, and {{name}} answers the host value from then on."
        questionShadowed: "La definición de la variable declara \"{variable}\", que también es la clave de datos de la pregunta \"{name}\"; al establecer la variable, se elimina la respuesta almacenada bajo esa clave, y {{name}} responde al valor del host a partir de entonces.",
        // [Auto-translated] "The variable definition declares \"{variable}\", which is also the name of calculated value \"{name}\" - both write the same slot, and whichever runs last wins."
        calculatedValueShadowed: "La definición de variable declara \"{variable}\", que también es el nombre del valor calculado \"{name}\"; ambos escriben la misma ranura, y el que se ejecute último gana."
      },
      "variable/preset": {
        // [Auto-translated] "variablePresets.definition is not a survey JSON object, so no variable is declared and no preset value can be checked."
        definitionNotAnObject: "variablePresets.definition no es un objeto JSON de encuesta, por lo que no se declara ninguna variable ni se puede comprobar ningún valor preestablecido.",
        // [Auto-translated] "variablePresets.presets is not an array, so no preset is declared."
        presetsNotAnArray: "variablePresets.presets no es un array, por lo que no se declara ningún preestablecido.",
        // [Auto-translated] "Preset #{index} is not an object."
        presetNotAnObject: "El preset #{index} no es un objeto.",
        // [Auto-translated] "Preset #{index} has no name, so nothing can reference it."
        presetNameMissing: "El preset #{index} no tiene nombre, así que nada puede referenciarlo.",
        // [Auto-translated] "Preset \"{preset}\" carries no variables object, so it sets nothing."
        presetVariablesNotAnObject: "El preset \"{preset}\" no lleva ningún objeto de variables, así que no establece nada.",
        // [Auto-translated] "Preset \"{preset}\" is declared twice - a lookup by that name answers with the first one."
        duplicateName: "El preset \"{preset}\" se declara dos veces: una búsqueda con ese nombre responde con la primera.",
        // [Auto-translated] "Preset \"{preset}\" sets \"{variable}\", which the variable definition does not declare."
        unknownVariable: "El preset \"{preset}\" establece \"{variable}\", que la definición de variable no declara.",
        // [Auto-translated] "Preset \"{preset}\" sets \"{variable}\" to a value the variable definition rejects: {errors}"
        invalidValue: "El preset \"{preset}\" establece \"{variable}\" a un valor que la definición de variable rechaza: {errors}"
      },
      "expression/unknown-function": {
        // [Auto-translated] "The function \"{functionName}\" is not registered."
        notRegistered: "La función \"{functionName}\" no está registrada."
      },
      "cycle/calculated-value": {
        // [Auto-translated] "The calculated value \"{names}\" references itself in its own expression."
        self: "El valor calculado \"{nombres}\" se refiere a sí mismo en su propia expresión.",
        // [Auto-translated] "Calculated values {names} depend on each other."
        loop: "Los valores calculados {nombres} dependen entre sí."
      },
      "cycle/trigger": {
        // [Auto-translated] "The trigger reacts to the value it sets itself (\"{setToName}\")."
        self: "El disparador reacciona al valor que se asigna (\"{setToName}\").",
        // [Auto-translated] "Triggers form a loop through the values they set: {setRoots}."
        loop: "Los disparadores forman un bucle a través de los valores que establecen: {setRoots}."
      },
      "cycle/value-write": {
        // [Auto-translated] "The {label} computes the value it writes from that value itself - each run starts from the previous result, so the value depends on how many times it runs."
        self: "La {etiqueta} calcula el valor que escribe a partir de ese valor por sí misma: cada ejecución comienza desde el resultado anterior, así que el valor depende de cuántas veces se ejecute.",
        // [Auto-translated] "The {label} only copies the value it writes, so it never sets a value."
        copiesItself: "El {label} solo copia el valor que escribe, por lo que nunca establece un valor.",
        // [Auto-translated] "Values are written in a loop: {chain}. Each write reruns the expressions that read it, so the final values depend on the order the questions are answered in."
        loop: "Los valores se escriben en un bucle: {chain}. Cada escritura reejecuta las expresiones que la leen, por lo que los valores finales dependen del orden en que se responden las preguntas."
      },
      "expression/unknown-choice": {
        // [Auto-translated] "The condition compares \"{name}\" to {values} - not among its choices. Available: {available}."
        notAmongChoices: "La condición compara \"{name}\" con {valores}, no entre sus opciones. Disponible: {disponible}.",
        // [Auto-translated] "The condition compares \"{name}\" to {values} - no choice value contains it. Available: {available}."
        noChoiceContains: "La condición compara \"{name}\" con {values} - ningún valor de elección la contiene. Disponible: {disponible}."
      },
      "expression/type-mismatch": {
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" ({questionType}) has no value to compare."
        "no-value": "La condición aplica \"{operador}\" a \"{nombre}\": \"{nombreRecord}\" ({TipoPregunta}) no tiene valor para comparar.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" holds {valueShapeText} - ordering and arithmetic operators do not apply to it."
        "non-scalar": "La condición aplica \"{operator}\" a \"{name}\": \"{recordName}\" cumple {valueShapeText} - los operadores de ordenación y aritmética no se aplican a él.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is a boolean question - ordering operators do not apply to it."
        "boolean-ordering": "La condición aplica \"{operador}\" a \"{nombre}\": \"{nombreRegistro}\" es una cuestión booleana: los operadores de orden no se aplican a ella.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is a text question - its value is a string, so numeric comparison relies on implicit conversion."
        "text-ordering": "La condición aplica \"{operador}\" a \"{nombre}\": \"{recordName}\" es una pregunta de texto: su valor es una cadena, por lo que la comparación numérica depende de la conversión implícita.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" holds a date string - comparing it to the number {constValue} cannot hold."
        "date-vs-number": "La condición aplica \"{operador}\" a \"{nombre}\": \"{recordName}\" contiene una cadena de fechas; compararla con el número {constValue} no puede cumplirse.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is numeric - comparing it to the string \"{constValue}\" cannot hold."
        "number-vs-string": "La condición aplica \"{operator}\" a \"{name}\": \"{recordName}\" es numérico; compararlo con la cadena \"{constValue}\" no puede cumplirse.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" holds an array of selected values, so \"=\" compares the whole array."
        "array-vs-scalar": "La condición aplica \"{operator}\" a \"{name}\": \"{recordName}\" contiene un array de valores seleccionados, por lo que \"=\" compara todo el array.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is a boolean question - comparing it to {constValue} cannot hold."
        "boolean-vs-const": "La condición aplica \"{operador}\" a \"{nombre}\": \"{nombreRecord}\" es una pregunta booleana: compararla con {constValue} no puede cumplirse."
      },
      "expression/contradiction": {
        // [Auto-translated] "The {prop} \"{expression}\" is always false, so \"{name}\" is never shown."
        alwaysFalse: "La {proposición} \"{expresión}\" siempre es falsa, por lo que \"{name}\" nunca se muestra.",
        // [Auto-translated] "The {prop} \"{expression}\" never holds, because {facts}."
        alwaysFalseViaConstants: "La {prop} \"{expresión}\" nunca se cumple, porque {hechos}.",
        // [Auto-translated] "The {prop} \"{expression}\" never holds - no allowed value satisfies it: {facts}."
        outOfRange: "El {prop} \"{expresión}\" nunca se cumple: ningún valor permitido lo satisface: {hechos}.",
        // [Auto-translated] "The {prop} \"{expression}\" contradicts itself: {facts}."
        unsatisfiable: "La {prop} \"{expresión}\" se contradice a sí misma: {hechos}."
      },
      "expression/meaningless-condition": {
        // [Auto-translated] "The {prop} \"{expression}\" is always true, so it decides nothing."
        alwaysTrue: "La {prop} \"{expresión}\" siempre es verdadera, así que no decide nada.",
        // [Auto-translated] "The {prop} \"{expression}\" is arithmetic, not a comparison, so it never gives a yes or no."
        notABoolean: "La {proposición} \"{expresión}\" es aritmética, no una comparación, así que nunca da un sí o un no.",
        // [Auto-translated] "Part of the {prop} \"{expression}\" has a result that is known upfront."
        meaninglessFragment: "Parte de la {expresión} de {prop} tiene un resultado que se conoce de antemano.",
        // [Auto-translated] "The {prop} \"{expression}\" always holds, because {facts} - it decides nothing."
        alwaysTrueViaConstants: "La {prop} \"{expresión}\" siempre se cumple, porque {hechos} - no decide nada."
      },
      "expression/no-reference": {
        // [Auto-translated] "The {prop} \"{expression}\" does not read any question or variable."
        noReference: "La {proposición} \"{expresión}\" no lee ninguna pregunta ni variable."
      },
      "value/not-a-choice": {
        // [Auto-translated] "The default value of \"{name}\" is {valuesText}, which it can never hold. Allowed: {availableText}."
        defaultValue: "El valor predeterminado de \"{name}\" es {valuesText}, que nunca podrá cumplir. Permitido: {availableText}.",
        // [Auto-translated] "The correct answer of \"{name}\" is {valuesText}, which it can never hold. Allowed: {availableText}."
        correctAnswer: "La respuesta correcta de \"{nombre}\" es {valuesText}, que nunca podrá cumplir. Permitido: {availableText}.",
        // [Auto-translated] "The trigger sets \"{name}\" to {valuesText}, which it can never hold. Allowed: {availableText}."
        triggerSetValue: "El disparador establece \"{name}\" en {valuesText}, que nunca puede mantener. Permitido: {availableText}.",
        // [Auto-translated] "The default row value sets \"{name}\" to {valuesText}, which it can never hold. Allowed: {availableText}."
        defaultRowValue: "El valor predeterminado de la fila establece \"{name}\" en {valuesText}, que nunca podrá cumplir. Permitido: {availableText}.",
        // [Auto-translated] "The default panel value sets \"{name}\" to {valuesText}, which it can never hold. Allowed: {availableText}."
        defaultPanelValue: "El valor predeterminado del panel establece \"{name}\" como {valuesText}, que nunca podrá cumplir. Permitido: {availableText}.",
        // [Auto-translated] "The {prop} of \"{name}\" names \"{key}\" - no such row. Available: {availableText}."
        unknownRowKey: "El {prop} de \"{name}\" nombra \"{key}\" - no hay tal fila. Disponible: {availableText}.",
        // [Auto-translated] "The {prop} of \"{name}\" names \"{key}\" - no such column. Available: {availableText}."
        unknownColumnKey: "El {prop} de \"{nombre}\" nombra \"{clave}\" - no existe tal columna. Disponible: {availableText}.",
        // [Auto-translated] "The {prop} of \"{name}\" names \"{key}\" - no such template question. Available: {availableText}."
        unknownQuestionKey: "La {prop} de \"{nombre}\" nombra \"{clave}\" - no hay tal pregunta de plantilla. Disponible: {availableText}.",
        // [Auto-translated] "The copyvalue trigger copies \"{fromName}\" into \"{setToName}\", but \"{fromName}\" holds {sourceShapeText} and \"{setToName}\" holds {targetShapeText}."
        copyValueShape: "El disparador copyvalue copia \"{fromName}\" en \"{setToName}\", pero \"{fromName}\" contiene {sourceShapeText} y \"{setToName}\" contiene {targetShapeText}.",
        // [Auto-translated] "The copyvalue trigger copies \"{fromName}\" into \"{setToName}\", but no value of \"{fromName}\" is among the values \"{setToName}\" can hold. Allowed: {availableText}."
        copyValueNoOverlap: "El disparador copyvalue copia \"{fromName}\" en \"{setToName}\", pero ningún valor de \"{fromName}\" está entre los valores que \"{setToName}\" puede contenerse. Permitido: {availableText}."
      },
      "choices/dead-source": {
        // [Auto-translated] "\"{name}\" copies its choices from \"{source}\", but no question with that name exists."
        missing: "\"{name}\" copia sus opciones de \"{source}\", pero no existe duda de ese nombre.",
        // [Auto-translated] "\"{name}\" copies its choices from itself."
        self: "\"{name}\" copia sus elecciones de sí mismo.",
        // [Auto-translated] "\"{name}\" copies its choices from \"{source}\" ({sourceType}), which provides neither choices nor an array of values."
        "not-a-source": "\"{name}\" copia sus elecciones de \"{source}\" ({sourceType}), que no proporciona ni elecciones ni un array de valores.",
        // [Auto-translated] "\"{name}\" reads {prop} \"{field}\" from \"{source}\", but {sourceType} \"{source}\" has no such {fieldNoun}."
        "missing-field": "\"{name}\" lee {prop} \"{field}\" de \"{source}\", pero {sourceType} \"{source}\" no tiene tal {fieldNoun}."
      },
      "choices/duplicate": {
        // [Auto-translated] "Another item of the {prop} of \"{name}\" already has the value {valueText} - the run time keeps both items."
        duplicateValue: "Otro elemento del {prop} de \"{name}\" ya tiene el valor {valueText}: el tiempo de ejecución mantiene ambos elementos.",
        // [Auto-translated] "The choices of \"{name}\" contain {valueText} while {toggleProp} is on - it collides with the built-in {specialItemText} item."
        specialItemCollision: "Las opciones de \"{name}\" contienen {valueText} mientras {toggleProp} está activado: colisiona con el elemento {specialItemText} incorporado."
      },
      "trigger/unknown-target": {
        // [Auto-translated] "The {trigger} trigger targets page \"{name}\", which does not exist."
        pageNotFound: "El disparador {trigger} apunta a la página \"{name}\", que no existe.",
        // [Auto-translated] "The {trigger} trigger targets \"{name}\", but {containerType} \"{root}\" has no {segmentNoun} \"{segment}\"."
        segmentNotFound: "El disparador {trigger} apunta a \"{nombre}\", pero {containerType} \"{root}\" no tiene {segmentNoun} \"{segment}\".",
        // [Auto-translated] "The {trigger} trigger {verb} \"{name}\", but no {kindText} with that name exists."
        rootNotFound: "El {trigger} desencadena {verbo} \"{nombre}\", pero no existe ningún {kindText} con ese nombre."
      },
      "trigger/unknown-type": {
        // [Auto-translated] "The trigger type \"{type}\" is not known."
        unknownType: "El tipo de disparador \"{type}\" no se conoce.",
        // [Auto-translated] "The trigger has no type."
        noType: "El gatillo no tiene tipo."
      },
      "validator/unknown-type": {
        // [Auto-translated] "The validator type \"{type}\" of \"{name}\" is not known."
        unknownType: "El tipo de validador \"{type}\" de \"{name}\" no se conoce.",
        // [Auto-translated] "A validator of \"{name}\" has no type."
        noType: "Un validador de \"{name}\" no tiene tipo."
      },
      "validator/dead": {
        // [Auto-translated] "The {validatorType} validator of \"{name}\" {effectText}: {causeText} ({questionType})."
        wrongValueShape: "El {validatorType} validador de \"{nombre}\" {effectText}: {causaText} ({questionType}).",
        // [Auto-translated] "The {validatorType} validator of \"{name}\" requires at least {min} and at most {max} - no answer satisfies it."
        minAboveMax: "El validador {validatorType} de \"{name}\" requiere al menos {min} y como máximo {max}; ninguna respuesta lo satisface.",
        // [Auto-translated] "The answercount validator of \"{name}\" requires at least {minCount} answers, above the {selectable} choices that can be selected together."
        minCountAboveChoices: "El validador de conteo de respuestas de \"{nombre}\" requiere al menos {minCount} respuestas, por encima de las opciones {seleccionables} que pueden seleccionarse juntas.",
        // [Auto-translated] "The regex validator of \"{name}\" has a pattern the engine rejects: {error}."
        invalidRegex: "El validador regex de \"{name}\" tiene un patrón que el motor rechaza: {error}.",
        // [Auto-translated] "The expression validator of \"{name}\" has no expression, so it always passes."
        emptyExpression: "El validador de expresión de \"{name}\" no tiene expresión, por lo que siempre pasa."
      },
      "element/count-contradiction": {
        // [Auto-translated] "The {minProp} of \"{name}\" is {min}, above its {maxProp} of {max} - the run time silently adjusts one of them."
        minAboveMax: "El {minProp} de \"{name}\" es {min}, por encima de su {maxProp} de {max} - el tiempo de ejecución ajusta silenciosamente uno de ellos.",
        // [Auto-translated] "The {countProp} of \"{name}\" is {count}, {direction} its {boundProp} of {bound} - the run time clamps it."
        countOutOfBounds: "El {countProp} de \"{name}\" es {count}, {direction} su {boundProp} de {bound} - el tiempo de ejecución lo limita.",
        // [Auto-translated] "The {stepProp} of \"{name}\" is {step}, but the range it steps through ({minProp}..{maxProp}) spans only {range} - the run time clamps it."
        stepAboveRange: "El {stepProp} de \"{name}\" es {step}, pero el rango que atraviesa ({minProp}.. {maxProp}) abarca solo {rango} - el tiempo de ejecución lo limita.",
        // [Auto-translated] "The minSelectedChoices of \"{name}\" is {min}, above the {selectable} choices that can be selected together - the question can never be answered."
        minAboveChoicesCount: "Las minSelectedChoices de \"{name}\" son {min}, por encima de las {seleccionables} opciones que se pueden seleccionar juntas; la pregunta nunca podrá responderse."
      },
      "element/never-visible": {
        // [Auto-translated] "\"{name}\" can never become visible: its visibleIf reads {reads}, which {deadClause}, so the condition never holds."
        dependsOnDeadValue: "\"{name}\" nunca puede volverse visible: es visibleIf lee {reads}, que {deadClause}, por lo que la condición nunca se cumple."
      },
      "mask/mismatch": {
        // [Auto-translated] "The maskType \"{maskType}\" of \"{name}\" is not a known mask - the run time falls back to no mask at all."
        unknownMaskType: "El type-masque \"{masType}\" de \"{name}\" no es una máscara conocida: el tiempo de ejecución vuelve a no tener máscara.",
        // [Auto-translated] "The maskSettings of \"{name}\" set \"{key}\", which is not a property of the \"{maskType}\" mask - the run time drops it silently."
        unknownSettingsKey: "La configuración de masqueSettings de \"{name}\" se establece en \"{key}\", que no es una propiedad de la máscara \"{maskType}\"; el tiempo de ejecución la pierde silenciosamente.",
        // [Auto-translated] "The maskSettings of \"{name}\" are set without a maskType - the run time keeps only \"saveMaskedValue\" and drops the rest."
        settingsWithoutMask: "Los ajustes de masqueSettings de \"{name}\" se establecen sin un tipo de masque: el tiempo de ejecución solo conserva \"saveMaskedValue\" y elimina el resto.",
        // [Auto-translated] "The {maskType} mask of \"{name}\" applies to no input: inputType \"{inputType}\" is masked only for text and tel."
        maskInertForInputType: "La máscara {mascherType} de \"{name}\" no se aplica a ninguna entrada: inputType \"{inputType}\" solo está enmascarada para texto y tel.",
        // [Auto-translated] "The datetime mask of \"{name}\" sets min/max without a pattern - the bounds apply to the pattern's date parts, so without one they do nothing."
        minMaxWithoutPattern: "La máscara de fecha y hora de \"{name}\" establece el mínimo/máximo sin patrón: los límites se aplican a las partes de fecha del patrón, así que sin uno no hacen nada.",
        // [Auto-translated] "The {maskType} mask of \"{name}\" allows at least {min} and at most {max} - no value satisfies it."
        minAboveMax: "La máscara {maskType} de \"{name}\" permite al menos {min} y como máximo {max} - ningún valor la satisface."
      },
      "page/empty": {
        // [Auto-translated] "The dynamic panel \"{name}\" has an empty template - its panels have nothing to render."
        emptyTemplate: "El panel dinámico \"{name}\" tiene una plantilla vacía: sus viñetas no tienen nada que renderizar.",
        // [Auto-translated] "The {kindText} \"{name}\" has no elements."
        noElements: "El {kindText} \"{name}\" no tiene elementos.",
        // [Auto-translated] "The {kindText} \"{name}\" has no elements that can ever render - every element is hidden, guarded by a condition that never holds, or empty."
        noRenderableElements: "El {kindText} \"{name}\" no tiene elementos que puedan renderizarse: cada elemento está oculto, protegido por una condición que nunca se cumple, o vacío.",
        // [Auto-translated] "The detail elements of \"{name}\" are never shown: its detailPanelMode is \"none\", which is the default."
        detailElementsHidden: "Los elementos de detalle de \"{name}\" nunca se muestran: su detallPanelMode es \"ninguno\", que es el valor predeterminado."
      }
    },
    // Clauses appended to a base message, in this order
    suffixes: {
      // [Auto-translated] "Position: {0}."
      atPosition: "Posición: {0}.", // {0} character offset
      // [Auto-translated] "It was built from the legacy name, operator and value properties of the trigger."
      fromLegacyTrigger: "Se construyó a partir de las propiedades heredadas del nombre, operador y valor del disparador.",
      // [Auto-translated] "Inside: {0}."
      inScope: "Dentro: {0}.", // {0} name of the namespace
      // [Auto-translated] "Did you mean \"{0}\"?"
      didYouMean: "¿Te referías a \"{0}\"?",
      // [Auto-translated] "If it is a custom component, pass its definition to the linter to enable full analysis."
      customComponentHint: "Si es un componente personalizado, pasa su definición al linter para permitir un análisis completo.",
      // [Auto-translated] "Register the function before linting, or list it in the linter options."
      registerFunctionHint: "Registra la función antes de hacer linting, o anúntala en las opciones de linter.",
      // [Auto-translated] "A misspelled type is silently dropped at run time, and a custom trigger is not covered by the target and cycle checks."
      triggerTypeDroppedHint: "Un tipo mal escrito se descarta silenciosamente en tiempo de ejecución, y un disparador personalizado no está cubierto por las comprobaciones de objetivo y ciclo.",
      // [Auto-translated] "If it is a variable set at run time, list it in the linter options."
      knownVariablesHint: "Si es una variable establecida en tiempo de ejecución, anónigala en las opciones de linter.",
      // [Auto-translated] "The loop may be unreachable if the trigger conditions never hold together - verify the expressions."
      loopMayBeUnreachable: "El bucle puede ser inaccesible si las condiciones del disparador nunca se mantienen juntas: verifica las expresiones.",
      // [Auto-translated] "A defaultValueExpression applies only until its question is answered."
      defaultValueExpressionNote: "Una expresión de valorValor por defecto solo se aplica hasta que su pregunta sea respondida.",
      // [Auto-translated] "In expression: {0}"
      inExpression: "En expresión: {0}", // {0} the expression the defect was found in
      // [Auto-translated] "Referenced in bindings."
      inBindings: "Referenciado en encuadernaciones.",
      // [Auto-translated] "Referenced in the choicesByUrl {0}."
      inChoicesByUrl: "Referenciado en la {0} choicesByUrl.", // {0} the url or the path property
      // [Auto-translated] "Referenced in the \"{0}\" text."
      inText: "Referenciado en el texto \"{0}\".", // {0} the localizable property the text belongs to
      // [Auto-translated] "{0}() reads that name from every entry of {1} \"{2}\"."
      functionArgInContainer: "{0} () se lee ese nombre en cada entrada de {1} \"{2}\".",
      // [Auto-translated] "The {0}() argument names no question, panel or page."
      functionArgStandalone: "El argumento {0}() no nombra ninguna pregunta, viñeta ni página.",
      // [Auto-translated] "The deserializer drops a key it does not know."
      deserializerDropsKey: "El deserializador deja caer una clave que no conoce.",
      // [Auto-translated] "The deserializer drops a validator it cannot resolve, so nothing validates."
      validatorDroppedHint: "El deserializador deja caer un validador que no puede resolver, así que nada valida.",
      // [Auto-translated] "The inputType is \"{0}\"."
      validatorInputType: "El inputType es \"{0}\".",
      // [Auto-translated] "It is the data key of \"{0}\"."
      dataKeyOwner: "Es la clave de datos de \"{0}\"." // {0} the element that answers under it
    },
    // The facts a contradiction rests on. {ref} is a reference as an expression writes it,
    facts: {
      // [Auto-translated] ", "
      separator: ",",
      // [Auto-translated] " and "
      and: "y",
      // [Auto-translated] "{ref} is always {value}"
      constant: "{ref} es siempre {valor}",
      // [Auto-translated] "{ref} is {bounds}"
      range: "{ref} es {límites}",
      // [Auto-translated] "at least {0}"
      atLeast: "al menos {0}",
      // [Auto-translated] "at most {0}"
      atMost: "como mucho {0}",
      conflict: {
        // [Auto-translated] "{ref} cannot be both {values}"
        equalValues: "{ref} no puede ser ambos {valores}",
        // [Auto-translated] "{ref} cannot be {value} and not be it"
        equalAndNotEqual: "{ref} no puede ser {valor} y no ser",
        // [Auto-translated] "{ref} cannot be empty and be {value}"
        emptyAndValue: "{ref} no puede estar vacío y ser {value}",
        // [Auto-translated] "{ref} cannot be empty and not empty"
        emptyAndNotEmpty: "{ref} no puede estar vacío ni estar vacío",
        // [Auto-translated] "{ref} cannot be above {min} and below {max}"
        impossibleBounds: "{ref} no puede estar por encima de {min} ni por debajo de {max}",
        // [Auto-translated] "{ref} is asked to be one of no value at all"
        emptySet: "{ref} se pide que no tenga ningún valor"
      }
    },
    // Scope hints of reference/unknown. {0} is the expression variable the hint is about.
    hints: {
      // [Auto-translated] "\"{0}.\" references are only available inside a matrix cell or a matrix detail panel."
      rowScopePrefix: "Las referencias \"{0}.\" solo están disponibles dentro de una celda de matriz o en un panel de detalle de matriz.",
      // [Auto-translated] "\"{0}\" is only available inside a matrix cell or a matrix detail panel."
      rowScopeStandalone: "\"{0}\" solo está disponible dentro de una celda matricial o en un panel de detalle matricial.",
      // [Auto-translated] "\"{0}.\" references are only available inside a dynamic panel or a panel container."
      panelScopePrefix: "Las referencias \"{0}.\" solo están disponibles dentro de un panel dinámico o de un contenedor de panel.",
      // [Auto-translated] "\"{0}.\" references are only available inside a dynamic panel."
      panelSiblingPrefix: "Las referencias \"{0}.\" solo están disponibles dentro de un panel dinámico.",
      // [Auto-translated] "\"{0}\" is only available inside a dynamic panel."
      panelStandalone: "\"{0}\" solo está disponible dentro de un panel dinámico.",
      // [Auto-translated] "\"{0}\" is only available inside choice, row and column conditions."
      itemScope: "\"{0}\" solo está disponible dentro de las condiciones de elección, fila y columna.",
      // [Auto-translated] "\"{0}.\" references are only available inside a composite question."
      compositeScopePrefix: "\"{0}.\" referencias solo están disponibles dentro de una pregunta compuesta.",
      // [Auto-translated] "\"{0}\" is not available inside an inArray filter, which runs against the item and then the survey."
      inArrayFilterScope: "\"{0}\" no está disponible dentro de un filtro inArray, que se ejecuta sobre el elemento y luego contra la encuesta.",
      // [Auto-translated] "\"{0}\" is a column of this matrix - reference it with the row prefix."
      matrixColumn: "\"{0}\" es una columna de esta matriz: refírala con el prefijo de fila.",
      // [Auto-translated] "\"{0}\" is a question of this dynamic panel - reference it with the panel prefix."
      panelQuestion: "\"{0}\" es una cuestión de este panel dinámico: regíralo con el prefijo del panel."
    },
    // Prose the linter reports as a "suggestion" instead of an identifier
    suggestions: {
      // [Auto-translated] "Set inputType: \"number\" on \"{0}\" if it collects numbers."
      setNumberInputType: "Establece inputType: \"number\" en \"{0}\" si recoge numbers.",
      // [Auto-translated] "Use \"contains\" or \"anyof\" for multi-select values."
      useContainsOrAnyof: "Usa \"contains\" o \"anyof\" para los valores de selección múltiple."
    },
    // Terms the linter splices into a message as a raw code identifier
    terms: {
      containerKind: {
        // [Auto-translated] "page"
        page: "Página",
        // [Auto-translated] "panel"
        panel: "Panel"
      },
      // which of the three name properties shadows a built-in variable
      nameKind: {
        // [Auto-translated] "name"
        name: "Nombre",
        // [Auto-translated] "valueName"
        valueName: "Nombrevalue",
        // [Auto-translated] "name"
        calculatedValue: "Nombre"
      },
      // the owner of a shadowed name, when the finding carries no element type
      nameOwner: {
        // [Auto-translated] "calculated value"
        calculatedValue: "Valor calculado",
        // [Auto-translated] "element"
        default: "elemento"
      },
      // the owner of a property, when the JSON gives it no name of its own
      owner: {
        // [Auto-translated] "the survey"
        survey: "La encuesta",
        // [Auto-translated] "the {0}"
        className: "El {0}"
      },
      specialItem: {
        // [Auto-translated] "Other"
        other: "Otros",
        // [Auto-translated] "None"
        none: "Ninguno",
        // [Auto-translated] "Refuse to answer"
        refuse: "Negarse a responder",
        // [Auto-translated] "Don't know"
        dontknow: "No lo sé"
      },
      deadValidatorEffect: {
        // [Auto-translated] "never fires"
        neverFires: "nunca dispara",
        // [Auto-translated] "rejects every answer"
        rejectsEveryAnswer: "rechaza todas las respuestas",
        // [Auto-translated] "cannot validate"
        default: "no puede validar"
      },
      // what the answer's shape does to the validator
      deadValidatorCause: {
        // [Auto-translated] "the question holds no answer to validate"
        noAnswer: "La pregunta no tiene respuesta para validar",
        // [Auto-translated] "a length is read off a text value, and this answer has none"
        textLength: "Se lee una longitud de un valor de texto, y esta respuesta no tiene ninguno",
        // [Auto-translated] "the answer is not a number and never can be"
        notANumber: "La respuesta no es un número y nunca podrá serlo",
        // [Auto-translated] "a number never matches an e-mail address"
        numberVsEmail: "Un número nunca coincide con una dirección de correo electrónico",
        // [Auto-translated] "the answer is not a list of values"
        notAList: "La respuesta no es una lista de valores",
        // [Auto-translated] "the answer is not a value it can check"
        default: "La respuesta no es un valor que pueda comprobar"
      },
      valueShape: {
        // [Auto-translated] "an array"
        array: "un arreglo",
        // [Auto-translated] "an object"
        object: "un objeto"
      },
      dropdownRowSharer: {
        // [Auto-translated] "a row of matrix"
        matrix: "una fila de matrices",
        // [Auto-translated] "an item of multipletext"
        multipletext: "un elemento de texto múltiple",
        // [Auto-translated] "a row or item of a question"
        default: "una fila o elemento de una pregunta"
      },
      sharedValueShape: {
        // [Auto-translated] "an array of objects"
        records: "un array de objetos",
        // [Auto-translated] "an object"
        object: "un objeto",
        // [Auto-translated] "a plain value"
        plain: "un valor plano",
        // [Auto-translated] "a value"
        default: "un valor"
      },
      // the shapes the two ends of a copyvalue trigger hold
      copyShape: {
        // [Auto-translated] "an array of selected values"
        array: "un array de valores seleccionados",
        // [Auto-translated] "a single value"
        scalar: "un valor único",
        // [Auto-translated] "a value"
        default: "un valor"
      },
      // whether a row/panel count falls below its minimum or above its maximum
      countDirection: {
        // [Auto-translated] "below"
        below: "abajo",
        // [Auto-translated] "above"
        above: "arriba"
      },
      // the verb of element/never-visible, by the number of questions the condition reads
      deadValueClause: {
        // [Auto-translated] "is never visible and never receives a value"
        one: "nunca es visible y nunca recibe un valor",
        // [Auto-translated] "are never visible and never receive a value"
        many: "nunca son visibles y nunca reciben un valor"
      },
      targetKind: {
        // [Auto-translated] "question"
        question: "pregunta",
        // [Auto-translated] "question or variable"
        questionvalue: "pregunta o variable",
        // [Auto-translated] "page"
        page: "Página"
      },
      triggerVerb: {
        // [Auto-translated] "reads"
        fromName: "lecturas",
        // [Auto-translated] "navigates to"
        gotoName: "navega hacia",
        // [Auto-translated] "sets"
        default: "Conjuntos"
      },
      // no "operator" table on purpose: an operator stays the identifier the JSON spells,
      sourceField: {
        // [Auto-translated] "template question"
        paneldynamic: "Pregunta sobre plantilla",
        // [Auto-translated] "column"
        default: "columna"
      },
      // the noun for the container level an unknown trigger-target segment belongs to
      segmentNoun: {
        // [Auto-translated] "template question"
        paneldynamic: "Pregunta sobre plantilla",
        // [Auto-translated] "column"
        matrixdynamic: "columna",
        // [Auto-translated] "item"
        multipletext: "Ítem",
        // [Auto-translated] "row"
        matrix: "Fila",
        // [Auto-translated] "row"
        matrixdropdownRow: "Fila",
        // [Auto-translated] "column"
        matrixdropdownColumn: "columna",
        // [Auto-translated] "field"
        default: "Campo"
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
        text: "Hilera 1"
      },
      {
        value: "row2",
        // "Row 2"
        text: "Hilera 2"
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
      description: "Calcula el número de años completos transcurridos desde una fecha de nacimiento.",
      params: {
        // [Auto-translated] "The date of birth, usually read from a question such as {birthdate}."
        birthdate: "La fecha de nacimiento, normalmente se lee a partir de una pregunta como {fecha de nacimiento}."
      }
    },
    avg: {
      // [Auto-translated] "Calculates the average of numbers provided individually or in arrays."
      description: "Calcula la media de los números proporcionados individualmente o en arrays.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to average."
        values: "Números individuales o conjuntos de números para promediar."
      }
    },
    avgInArray: {
      // [Auto-translated] "Calculates the average of the numbers from a specified data field in a collection of items."
      description: "Calcula el promedio de los números a partir de un campo de datos especificado en una colección de elementos.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "La colección de elementos a leer, como una matriz Multi-Select, Matriz Dinámica o Panel Dinámico, que se refiere como '{orders}'.",
        // [Auto-translated] "The quoted name of the data field to average, such as a matrix column or panel question named `'quantity'`."
        valueField: "El nombre entre comillas del campo de datos a promediar, como una columna matricial o una pregunta de panel llamada ''cantidad''.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`."
        filter: "Una expresión que selecciona elementos por sus valores de campo, como '{price} > 0'."
      }
    },
    count: {
      // [Auto-translated] "Counts individual values and array items together, including items in nested arrays. Skips `null` and `undefined`."
      description: "Cuenta valores individuales y elementos del array juntos, incluidos los elementos en matrices anidadas. Omite 'null' y 'undefined'.",
      params: {
        // [Auto-translated] "Individual values or arrays of values to count."
        values: "Valores individuales o matrices de valores a contar."
      }
    },
    countInArray: {
      // [Auto-translated] "Counts how many items have a nonempty value in the specified data field."
      description: "Cuenta cuántos elementos tienen un valor no vacío en el campo de datos especificado.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "La colección de elementos a leer, como una matriz Multi-Select, Matriz Dinámica o Panel Dinámico, que se refiere como '{orders}'.",
        // [Auto-translated] "The quoted name of the data field to check for a value, such as a matrix column or panel question named `'quantity'`."
        valueField: "El nombre entre comillas del campo de datos para comprobar un valor, como una columna matricial o una pregunta de panel llamada ''quantity''.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`."
        filter: "Una expresión que selecciona elementos por sus valores de campo, como '{price} > 0'."
      }
    },
    currentDate: {
      // [Auto-translated] "Returns the current date and time."
      description: "Devuelve la fecha y hora actuales."
    },
    currentYear: {
      // [Auto-translated] "Obsolete. Use the year() function instead."
      description: "Obsoleto. Utilice la función year() en su lugar."
    },
    dateAdd: {
      // [Auto-translated] "Shifts a date by a given number of time units."
      description: "Despliega una fecha en un número determinado de unidades de tiempo.",
      params: {
        // [Auto-translated] "The date to shift."
        date: "La fecha para cambiar.",
        // [Auto-translated] "Number of units to add. Use a negative number to subtract."
        numberToAdd: "Número de unidades a añadir. Utilice un número negativo para restar.",
        // [Auto-translated] "Unit to add or subtract. Use 'days' (default), 'hours', 'minutes', 'seconds', 'months', or 'years'."
        interval: "Unidad para añadir o restar. Usa 'días' (por defecto), 'horas', 'minutos', 'segundos', 'meses' o 'años'."
      }
    },
    dateDiff: {
      // [Auto-translated] "Measures the difference between two dates in the requested unit."
      description: "Mide la diferencia entre dos fechas en la unidad solicitada.",
      params: {
        // [Auto-translated] "The start date for the comparison."
        fromDate: "La fecha de inicio de la comparación.",
        // [Auto-translated] "The end date for the comparison."
        toDate: "La fecha de finalización para la comparación.",
        // [Auto-translated] "Unit of the result. Use 'days' (default), 'hours', 'minutes', 'seconds', 'months', or 'years'."
        interval: "Unidad del resultado. Usa 'días' (por defecto), 'horas', 'minutos', 'segundos', 'meses' o 'años'."
      }
    },
    day: {
      // [Auto-translated] "Extracts the day of the month from a date as a number from 1 to 31."
      description: "Extrae el día del mes de una fecha como número del 1 al 31.",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "Un valor de fecha, como {startDate}. Utiliza la fecha de hoy si se omite o está vacía."
      }
    },
    diffDays: {
      // [Auto-translated] "Obsolete. Use the diffDays() function instead."
      description: "Obsoleto. Usa la función diffDays() en su lugar."
    },
    displayValue: {
      // [Auto-translated] "Looks up the display text for a question's answer."
      description: "Busca el texto de visualización para ver la respuesta de una pregunta.",
      params: {
        // [Auto-translated] "The quoted name of the question, such as 'q1'."
        questionName: "El nombre citado de la pregunta, como 'q1'.",
        // [Auto-translated] "The answer to look up, such as a choice's stored value. Uses the current answer if omitted or empty."
        value: "La respuesta a consultar, como el valor almacenado de una elección. Utiliza la respuesta actual si se omite o está vacía."
      }
    },
    getComment: {
      // [Auto-translated] "Returns the comment a respondent entered for a question: the one of a given choice, or of the 'Other' item and the question comment."
      description: "Devuelve el comentario que un encuestado introdujo para una pregunta: el de una elección determinada, o el elemento 'Otro' y el comentario de la pregunta.",
      params: {
        // [Auto-translated] "Quoted: 'q1'"
        questionName: "Citado: 'q1'"
      }
    },
    getDate: {
      // [Auto-translated] "Converts a value to a JavaScript Date."
      description: "Convierte un valor a una fecha de JavaScript.",
      params: {
        // [Auto-translated] "A date question's answer or a date string, such as '2026-01-15'."
        value: "La respuesta de una pregunta de fecha o una cadena de fechas, como '2026-01-15'."
      }
    },
    getYear: {
      // [Auto-translated] "Obsolete. Use the year() function instead."
      description: "Obsoleto. Utilice la función year() en su lugar."
    },
    hasValue: {
      // [Auto-translated] "Returns true when the survey data holds the key, even when its value is empty (\"\", null, {} or []), and false when the key is missing."
      description: "Devuelve true cuando los datos de la encuesta contienen la clave, incluso cuando su valor está vacío (\"\", null, {} o []), y false cuando falta la clave.",
      params: {
        // [Auto-translated] "A value name or a path, quoted: 'q1', 'panel.q1', 'matrix.row1.col1'"
        name: "Un nombre de valor o una ruta, entre comillas: 'q1', 'panel.q1', 'matrix.row1.col1'"
      }
    },
    iif: {
      // [Auto-translated] "Chooses between two values based on a condition."
      description: "Elige entre dos valores basándose en una condición.",
      params: {
        // [Auto-translated] "An expression that determines which value to return."
        condition: "Una expresión que determina qué valor devolver.",
        // [Auto-translated] "The result when the condition is truthy."
        valueIfTrue: "El resultado es cuando la condición es vera.",
        // [Auto-translated] "The result when the condition is falsy."
        valueIfFalse: "El resultado cuando la condición es falsa."
      }
    },
    isContainerReady: {
      // [Auto-translated] "Returns true if every question in the specified page or panel passes validation."
      description: "Devuelve true si cada pregunta en la página o panel especificado pasa la validación.",
      params: {
        // [Auto-translated] "The quoted name of the page or panel to validate, such as 'page1'."
        nameOfPanelOrPage: "El nombre entre comillas de la página o panel a validar, como 'page1'."
      }
    },
    isDisplayMode: {
      // [Auto-translated] "Returns true when the survey is in read-only display mode or preview mode."
      description: "Devuelve true cuando la encuesta está en modo de visualización solo lectura o en modo de vista previa."
    },
    max: {
      // [Auto-translated] "Finds the largest number among individual arguments and array items."
      description: "Encuentra el mayor número entre los argumentos individuales y los elementos del array.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to compare."
        values: "Números individuales o conjuntos de números para comparar."
      }
    },
    maxInArray: {
      // [Auto-translated] "Finds the largest number in a data field. Returns that number or a value from another field in the same item."
      description: "Encuentra el número más grande en un campo de datos. Devuelve ese número o un valor de otro campo dentro del mismo elemento.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "La colección de elementos a leer, como una matriz Multi-Select, Matriz Dinámica o Panel Dinámico, que se refiere como '{orders}'.",
        // [Auto-translated] "The quoted name of the data field to compare, such as a matrix column or panel question named `'price'`."
        valueField: "El nombre citado del campo de datos a comparar, como una columna matricial o una pregunta de panel llamada ''precio''.",
        // [Auto-translated] "A quoted data field name or a filter expression. If you pass a field name, the result comes from the item with the largest number."
        returnFieldOrFilter: "Un nombre de campo de datos entre comillas o una expresión de filtro. Si pasas un nombre de campo, el resultado proviene del elemento con el número más grande.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`. Use this parameter when `returnFieldOrFilter` specifies a data field."
        filter: "Una expresión que selecciona elementos por sus valores de campo, como '{price} > 0'. Usa este parámetro cuando 'returnFieldOrFilter' especifique un campo de datos."
      }
    },
    min: {
      // [Auto-translated] "Finds the smallest number among individual arguments and array items."
      description: "Encuentra el número más pequeño entre los argumentos individuales y los elementos del array.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to compare."
        values: "Números individuales o conjuntos de números para comparar."
      }
    },
    minInArray: {
      // [Auto-translated] "Finds the smallest number in a data field. Returns that number or a value from another field in the same item."
      description: "Encuentra el número más pequeño en un campo de datos. Devuelve ese número o un valor de otro campo dentro del mismo elemento.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "La colección de elementos a leer, como una matriz Multi-Select, Matriz Dinámica o Panel Dinámico, que se refiere como '{orders}'.",
        // [Auto-translated] "The quoted name of the data field to compare, such as a matrix column or panel question named `'price'`."
        valueField: "El nombre citado del campo de datos a comparar, como una columna matricial o una pregunta de panel llamada ''precio''.",
        // [Auto-translated] "A quoted data field name or a filter expression. If you pass a field name, the result comes from the item with the smallest number."
        returnFieldOrFilter: "Un nombre de campo de datos entre comillas o una expresión de filtro. Si pasas un nombre de campo, el resultado proviene del elemento con el número más pequeño.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`. Use this parameter when `returnFieldOrFilter` specifies a data field."
        filter: "Una expresión que selecciona elementos por sus valores de campo, como '{price} > 0'. Usa este parámetro cuando 'returnFieldOrFilter' especifique un campo de datos."
      }
    },
    month: {
      // [Auto-translated] "Extracts the month from a date as a number from 1 (January) to 12 (December)."
      description: "Extrae el mes de una fecha como número del 1 (enero) al 12 (diciembre).",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "Un valor de fecha, como {startDate}. Utiliza la fecha de hoy si se omite o está vacía."
      }
    },
    propertyValue: {
      // [Auto-translated] "Obsolete. Use a property reference such as `{$q1.visible}` instead."
      description: "Obsoleto. Utilice una referencia de propiedad como '{$q 1.visible}' en su lugar.",
      params: {
        // [Auto-translated] "The quoted name of the question, such as 'q1'."
        questionName: "El nombre citado de la pregunta, como 'q1'.",
        // [Auto-translated] "The quoted name of the property to read, such as 'visible'."
        propertyName: "El nombre entre comillas de la propiedad a leer, como 'visible'."
      }
    },
    round: {
      // [Auto-translated] "Rounds a number to the nearest value at the specified precision."
      description: "Redondea un número al valor más cercano con la precisión especificada.",
      params: {
        // [Auto-translated] "The number to round."
        num: "El número a redondear.",
        // [Auto-translated] "Number of decimal places. Defaults to 0 for rounding to a whole number."
        precision: "Número de decimales. Por defecto es 0 para redondear a un número entero."
      }
    },
    substring: {
      // [Auto-translated] "Extracts a portion of text using zero-based character positions."
      description: "Extrae una porción de texto usando posiciones de caracteres basadas en cero.",
      params: {
        // [Auto-translated] "The text to extract from. Numbers are converted to strings before characters are extracted."
        text: "El texto del que extraer se debe extraer. Los números se convierten en cadenas antes de extraer caracteres.",
        // [Auto-translated] "Zero-based position of the first character to include."
        start: "Posición base cero del primer carácter que se incluye.",
        // [Auto-translated] "Zero-based position of the first character to leave out. Defaults to the end of the text."
        end: "Posición base cero del primer carácter a omitir. Por defecto se establece al final del texto."
      }
    },
    sum: {
      // [Auto-translated] "Adds numbers from individual arguments and arrays, including nested arrays."
      description: "Suma números de argumentos y matrices individuales, incluyendo matrices anidadas.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to add."
        values: "Números individuales o matrices de números para añadir."
      }
    },
    sumInArray: {
      // [Auto-translated] "Adds the numbers from a specified data field in a collection of items."
      description: "Suma los números de un campo de datos especificado en una colección de elementos.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "La colección de elementos a leer, como una matriz Multi-Select, Matriz Dinámica o Panel Dinámico, que se refiere como '{orders}'.",
        // [Auto-translated] "The quoted name of the data field to sum, such as a matrix column or panel question named `'total'`."
        dataFieldName: "El nombre entre comillas del campo de datos a sumar, como una columna matricial o una pregunta de panel llamada ''total''.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`."
        filter: "Una expresión que selecciona elementos por sus valores de campo, como '{price} > 0'."
      }
    },
    today: {
      // [Auto-translated] "Returns today's date with the time set to `00:00:00.000`. You can add or subtract days."
      description: "Devuelve la fecha de hoy con la hora establecida en '00:00:00.000'. Puedes añadir o restar días.",
      params: {
        // [Auto-translated] "Days to shift from today. Defaults to 0. Use -1 for yesterday."
        daysToAdd: "Días para cambiar desde hoy. Por defecto es 0. Usa -1 para ayer."
      }
    },
    trunc: {
      // [Auto-translated] "Discards digits beyond the specified number of decimal places."
      description: "Descarta dígitos que superen el número especificado de decimales.",
      params: {
        // [Auto-translated] "The number to truncate."
        num: "El número a recortar.",
        // [Auto-translated] "Number of decimal places to keep. Defaults to 0 to keep only the integer part."
        precision: "Número de decimales a conservar. Por defecto es 0 para conservar solo la parte entera."
      }
    },
    weekday: {
      // [Auto-translated] "Extracts the day of the week from a date as a number from 0 (Sunday) to 6 (Saturday)."
      description: "Extrae el día de la semana de una fecha como número del 0 (domingo) al 6 (sábado).",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "Un valor de fecha, como {startDate}. Utiliza la fecha de hoy si se omite o está vacía."
      }
    },
    year: {
      // [Auto-translated] "Extracts the calendar year from a date."
      description: "Extrae el año natural de una fecha.",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "Un valor de fecha, como {startDate}. Utiliza la fecha de hoy si se omite o está vacía."
      }
    }
  }
};

setupLocale({ localeCode: "es", strings: spanishTranslation });