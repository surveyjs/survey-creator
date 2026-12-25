import { setupLocale } from "survey-creator-core";

export var portugueseTranslation = {
  // survey templates
  survey: {
    // "Duplicate"
    duplicate: "Duplicar"
  },
  // Creator tabs
  tabs: {
    // "Preview"
    preview: "Testar questionário",
    // "Themes"
    theme: "Temas",
    // "Translations"
    translation: "Tradução",
    // "Designer"
    designer: "Designer de Questionário",
    // "JSON Editor"
    json: "Editor de JSON",
    // "Logic"
    logic: "Lógica"
  },
  // Question types
  qt: {
    // "Default"
    default: "Pré-definido",
    // "Checkboxes"
    checkbox: "Caixas de Verificação",
    // "Long Text"
    comment: "Comentário",
    // [Auto-translated] "Rich Text"
    richtext: "Rich Text",
    // "Image Picker"
    imagepicker: "Selecionador de imagem",
    // "Ranking"
    ranking: "Classificação",
    // "Image"
    image: "Imagem",
    // "Dropdown"
    dropdown: "Lista",
    // "Multi-Select Dropdown"
    tagbox: "Tags",
    // "File Upload"
    file: "Arquivo",
    // "HTML"
    html: "Html",
    // "Single-Select Matrix"
    matrix: "Matriz (opção única)",
    // "Multi-Select Matrix"
    matrixdropdown: "Matriz (múltiplas opções)",
    // "Dynamic Matrix"
    matrixdynamic: "Matriz (linhas dinâmicas)",
    // "Multiple Textboxes"
    multipletext: "Texto múltiplo",
    // "Panel"
    panel: "Painel",
    // "Dynamic Panel"
    paneldynamic: "Painel (painéis dinâmicos)",
    // "Radio Button Group"
    radiogroup: "Grupo de rádio",
    // "Rating Scale"
    rating: "Avaliação",
    // [Auto-translated] "Slider"
    slider: "Controle deslizante",
    // "Single-Line Input"
    text: "Texto único",
    // "Yes/No (Boolean)"
    boolean: "Boleano",
    // "Expression (read-only)"
    expression: "Expressão",
    // "Signature"
    signaturepad: "Caixa de Assinatura",
    // [Auto-translated] "Filter"
    filter: "Filtro",
    // "Button Group"
    buttongroup: "Grupo de Botões"
  },
  toolboxCategories: {
    // "General"
    general: "Geral",
    // "Choice Questions"
    choice: "Questões de Escolha",
    // "Text Input Questions"
    text: "Questões de Texto",
    // "Containers"
    containers: "Áreas",
    // "Matrix Questions"
    matrix: "Questões em Matriz",
    // "Misc"
    misc: "Diversos"
  },
  // Strings in SurveyJS Creator
  ed: {
    // "Default ({0})"
    defaultLocale: "Pré-definido ({0})",
    // "Settings"
    settings: "Configurações da Pesquisa",
    // "Open settings"
    settingsTooltip: "Configurações",
    // "Survey Settings"
    surveySettings: "Configurações de Questionários",
    // "Survey settings"
    surveySettingsTooltip: "Configurações do questionário",
    // [Auto-translated] "Theme Settings"
    themeSettings: "Configurações do tema",
    // [Auto-translated] "Theme settings"
    themeSettingsTooltip: "Configurações do tema",
    // [Auto-translated] "Creator Settings"
    creatorSettingTitle: "Configurações do criador",
    // "Show Panel"
    showPanel: "Mostrar Painel",
    // "Hide Panel"
    hidePanel: "Esconder Painel",
    // "Select previous"
    prevSelected: "Selecionar anterior",
    // "Select next"
    nextSelected: "Selecionar próximo",
    // [Auto-translated] "Focus previous"
    prevFocus: "Foco anterior",
    // [Auto-translated] "Focus next"
    nextFocus: "Foco a seguir",
    // "Survey"
    surveyTypeName: "Questionário",
    // "Page"
    pageTypeName: "Página",
    // "page"
    newPageName: "página",
    // "question"
    newQuestionName: "pergunta",
    // "panel"
    newPanelName: "painel",
    // "Preview Survey Again"
    testSurveyAgain: "Testar questionário novamente",
    // "You had to navigate to"
    navigateToMsg: "Tem que navegar para",
    // "Save Survey"
    saveSurvey: "Salvar Questionário",
    // "Save Survey"
    saveSurveyTooltip: "Gravar Questionário",
    // [Auto-translated] "Save Theme"
    saveTheme: "Salvar tema",
    // [Auto-translated] "Save Theme"
    saveThemeTooltip: "Salvar tema",
    // "Hide errors"
    jsonHideErrors: "Esconder erros",
    // "Show errors"
    jsonShowErrors: "Mostrar erros",
    // [Auto-translated] "Fix error"
    jsonFixError: "Erro de correção",
    // [Auto-translated] "The survey JSON must be an object."
    jsonRootNotObject: "O JSON da pesquisa deve ser um objeto.",
    // "Undo"
    undo: "Desfazer",
    // "Redo"
    redo: "Refazer",
    // [Auto-translated] "Expand"
    expandTooltip: "Expandir",
    // [Auto-translated] "Collapse"
    collapseTooltip: "Colapso",
    // "Expand All"
    expandAllTooltip: "Expandir tudo",
    // "Collapse All"
    collapseAllTooltip: "Recolher tudo",
    // [Auto-translated] "Zoom In"
    zoomInTooltip: "Ampliar",
    // [Auto-translated] "Zoom to 100%"
    zoom100Tooltip: "Zoom para 100%",
    // [Auto-translated] "Zoom Out"
    zoomOutTooltip: "Diminuir o zoom",
    // [Auto-translated] "Lock expand/collapse state for questions"
    lockQuestionsTooltip: "Bloquear estado de expansão/recolhimento para perguntas",
    // "Show more"
    showMoreChoices: "Mostrar mais",
    // "Show less"
    showLessChoices: "Mostrar menos",
    // [Auto-translated] "Unknown function: \"{0}\"."
    expressionUnknownFunction: "Função desconhecida: \"{0}\".",
    // [Auto-translated] "Unknown functions: \"{0}\"."
    expressionUnknownFunctions: "Funções desconhecidas: \"{0}\".",
    // [Auto-translated] "Unknown variable: \"{0}\"."
    expressionUnknownVariable: "Variável desconhecida: \"{0}\".",
    // [Auto-translated] "Unknown variables: \"{0}\"."
    expressionUnknownVariables: "Variáveis desconhecidas: \"{0}\".",
    // [Auto-translated] "Syntax error."
    expressionSyntaxError: "Erro de sintaxe.",
    // [Auto-translated] "Semantic error."
    expressionSemanticsError: "Erro semântico.",
    // [Auto-translated] "Did you mean {0}?"
    expressionDidYouMean: "Você quis dizer {0}?",
    // [Auto-translated] "Insert question or variable"
    expressionInsertVariable: "Inserir pergunta ou variável",
    // [Auto-translated] "Insert function"
    expressionInsertFunction: "Função Insert",
    // [Auto-translated] "Type to search..."
    expressionPickerSearchPlaceholder: "Digite para pesquisar...",
    // [Auto-translated] "Suggestions"
    expressionSuggestions: "Sugestões",
    // [Auto-translated] "Returns: {0}"
    expressionFunctionReturns: "Retornos: {0}", // {0} the function's return type
    // [Auto-translated] "Show details"
    expressionShowDetails: "Detalhes do show",
    // [Auto-translated] "Hide details"
    expressionHideDetails: "Ocultar detalhes",
    // "Toolbox"
    toolbox: "Ferramentas",
    // [Auto-translated] "Search"
    toolboxSearch: "Procurar",
    // [Auto-translated] "Type to search..."
    toolboxFilteredTextPlaceholder: "Digite para pesquisar...",
    // [Auto-translated] "No results found"
    toolboxNoResultsFound: "Nenhum resultado encontrado",
    // [Auto-translated] "No properties to display"
    propertyGridEmptySurveyText: "Nenhuma propriedade para exibir",
    // "Type to search..."
    propertyGridFilteredTextPlaceholder: "Escreva para pesquisar...",
    // [Auto-translated] "No results found"
    propertyGridNoResultsFound: "Nenhum resultado encontrado",
    // [Auto-translated] "Start configuring your form"
    propertyGridPlaceholderTitle: "Comece a configurar seu formulário",
    // [Auto-translated] "Click any category icon to explore survey settings. Additional settings will become available once you add a survey element to the design surface."
    propertyGridPlaceholderDescription: "Clique em qualquer ícone de categoria para explorar as configurações do questionário. Configurações adicionais ficarão disponíveis quando você adicionar um elemento de levantamento topográfico à superfície de design.",
    // "Survey Results "
    surveyResults: "Resultado da pesquisa: ",
    // "As Table"
    surveyResultsTable: "Como Tabela",
    // "As JSON"
    surveyResultsJson: "Como JSON",
    // "Question Title"
    resultsTitle: "Título da Pergunta",
    // "Question Name"
    resultsName: "Nome da Pergunta",
    // "Answer Value"
    resultsValue: "Valor da Resposta",
    // "Display Value"
    resultsDisplayValue: "Mostrar Valor",
    // "Modified"
    modified: "Modificado",
    // "Saving"
    saving: "A gravar",
    // "Saved"
    saved: "Gravado",
    // "Error! Editor content is not saved."
    saveError: "Erro! Conteúdo do editor não foi salvo.",
    // [Auto-translated] "Theme Settings"
    themePropertyGridTitle: "Configurações do tema",
    // [Auto-translated] "Add Language"
    addLanguageTooltip: "Adicionar idioma",
    // "Languages"
    translationLanguages: "Idiomas",
    // [Auto-translated] "Are you certain you wish to delete all strings for this language?"
    translationDeleteLanguage: "Tem certeza de que deseja excluir todas as cadeias de caracteres para este idioma?",
    // "Select language to translate"
    translationAddLanguage: "Selecione o idioma para traduzir",
    // "All Strings"
    translationShowAllStrings: "Mostrar todos os textos",
    // "Used Strings Only"
    translationShowUsedStringsOnly: "Apenas textos utilizados",
    // [Auto-translated] "Used Strings"
    translationUsedStrings: "Cordas Usadas",
    // [Auto-translated] "Strings to show"
    translationStringsFilter: "Strings para mostrar",
    // "All Pages"
    translationShowAllPages: "Mostrar todas páginas",
    // "No strings to translate. Please change the filter."
    translationNoStrings: "Nenhum texto para traduzir. Por favor, altere o filtro.",
    // "Export to CSV"
    translationExportToSCVButton: "Exportar para CSV",
    // "Import from CSV"
    translationImportFromSCVButton: "Importar de CSV",
    // [Auto-translated] "Auto-translate All"
    translateUsigAI: "Tradução automática de todos",
    // [Auto-translated] "Translate from: "
    translateUsigAIFrom: "Traduzir do: ",
    // [Auto-translated] "Translate remaining strings"
    translateRemainingStrings: "Transferir as cordas restantes",
    // [Auto-translated] "Untranslated strings"
    translationDialogTitle: "Cadeias de caracteres não traduzidas",
    // "Merge {0} with default locale"
    translationMergeLocaleWithDefault: "Combinar {0} com o idioma pré-definido",
    // "Translation..."
    translationPlaceHolder: "Tradução...",
    // [Auto-translated] "Source: "
    translationSource: "Fonte: ",
    // [Auto-translated] "Target: "
    translationTarget: "Alvo: ",
    // [Auto-translated] "Element"
    translationColumnElement: "Elemento",
    // [Auto-translated] "String"
    translationColumnString: "String",
    // [Auto-translated] "Source language"
    translationSourceLanguage: "Língua de origem",
    // [Auto-translated] "Target language"
    translationTargetLanguage: "Idioma de destino",
    // [Auto-translated] "{0} of {1} strings translated"
    translationProgress: "{0} de {1} cordas traduzidas",
    // [Auto-translated] "Are you certain you wish to delete all translated strings for the selected language?"
    translationClearProgress: "Você tem certeza de que deseja deletar todas as strings traduzidas do idioma selecionado?",
    // [Auto-translated] "Form"
    translationSideBySideViewForm: "Forma",
    // [Auto-translated] "Grid"
    translationSideBySideViewGrid: "Grid",
    // [Auto-translated] "View"
    translationView: "Ver",
    // [Auto-translated] "Translate Manually"
    translationTranslateManually: "Traduzir manualmente",
    // [Auto-translated] "Clear All"
    translationClearAll: "Limpar tudo",
    // [Auto-translated] "Clear all translations for {0}?"
    translationClearAllTitle: "Limpar todas as traduções para {0}?",
    // [Auto-translated] "You can restore these translations with Undo."
    translationClearAllMessage: "Você pode restaurar estas traduções com “Desfazer”.",
    // [Auto-translated] "Actions"
    translationActions: "Ações",
    // [Auto-translated] "Download as CSV"
    translationDownloadCSV: "Baixar como CSV",
    // [Auto-translated] "Translate strings"
    translateStrings: "Transferir cordas",
    // [Auto-translated] "Survey Strings"
    translationSurveyStrings: "Cordas de Levantamento",
    // [Auto-translated] "No strings to translate"
    translationStateNothingToTranslate: "Sem cordas para traduzir",
    // [Auto-translated] "All strings are translated"
    translationStateAllTranslated: "Todas as cordas são traduzidas",
    // [Auto-translated] "{0} strings are not translated"
    translationStateUntranslated: "{0} as cordas não são traduzidas",
    // [Auto-translated] "YouTube links are not supported."
    translationYouTubeNotSupported: "Os links do YouTube não são suportados.",
    // [Auto-translated] "Export"
    themeExportButton: "Exportação",
    // [Auto-translated] "Import"
    themeImportButton: "Importação",
    // [Auto-translated] "Export"
    surveyJsonExportButton: "Exportação",
    // [Auto-translated] "Import"
    surveyJsonImportButton: "Importação",
    // [Auto-translated] "Copy to clipboard"
    surveyJsonCopyButton: "Copiar para área de transferência",
    // [Auto-translated] "Format JSON"
    surveyJsonFormatButton: "Formato JSON",
    // [Auto-translated] "Reset theme settings to default"
    themeResetButton: "Redefinir as configurações do tema para o padrão",
    // [Auto-translated] "Do you really want to reset the theme? All your customizations will be lost."
    themeResetConfirmation: "Você realmente quer redefinir o tema? Todas as suas personalizações serão perdidas.",
    // [Auto-translated] "Yes, reset the theme"
    themeResetConfirmationOk: "Sim, redefinir o tema",
    // "Add Question"
    addNewQuestion: "Adicionar Questão",
    // [Auto-translated] "Select question type"
    selectQuestionType: "Selecione o tipo de pergunta",
    // "Select page..."
    selectPage: "Selecionar página...",
    // [Auto-translated] "Choices are copied from"
    carryForwardChoicesCopied: "As opções são copiadas de",
    // [Auto-translated] "Choices are loaded from a web service."
    choicesLoadedFromWebText: "As opções são carregadas a partir de um serviço Web.",
    // [Auto-translated] "Go to settings"
    choicesLoadedFromWebLinkText: "Ir para configurações",
    // [Auto-translated] "Preview of loaded choice options"
    choicesLoadedFromWebPreviewTitle: "Pré-visualização das opções de escolha carregadas",
    // [Auto-translated] "Edit expression"
    expressionBannerLinkText: "Editar expressão",
    // "HTML content will be here."
    htmlPlaceHolder: "O conteúdo HTML ficará aqui.",
    // "Drop a question from the toolbox here."
    panelPlaceHolder: "Arraste uma questão da caixa de ferramentas aqui.",
    // "The survey is empty. Drag an element from the toolbox or click the button below."
    surveyPlaceHolder: "O questionário está vazio. Arraste um elemento da caixa de ferramentas ou clique no botão abaixo.",
    // [Auto-translated] "The page is empty. Drag an element from the toolbox or click the button below."
    pagePlaceHolder: "A página está vazia. Arraste um elemento da caixa de ferramentas ou clique no botão abaixo.",
    // [Auto-translated] "Drag and drop an image here or click the button below and choose an image to upload"
    imagePlaceHolder: "Arraste e solte uma imagem aqui ou clique no botão abaixo e escolha uma imagem para carregar",
    // "Click the \"Add Question\" button below to start creating your form."
    surveyPlaceHolderMobile: "Clique no botão \"Adicionar pergunta\" abaixo para começar a criar seu formulário.",
    // [Auto-translated] "Your form is empty"
    surveyPlaceholderTitle: "Seu formulário está vazio",
    // [Auto-translated] "Your form is empty"
    surveyPlaceholderTitleMobile: "Seu formulário está vazio",
    // [Auto-translated] "Drag an element from the toolbox or click the button below."
    surveyPlaceholderDescription: "Arraste um elemento da caixa de ferramentas ou clique no botão abaixo.",
    // [Auto-translated] "Drag an element from the toolbox or click the button below."
    surveyPlaceholderDescriptionMobile: "Arraste um elemento da caixa de ferramentas ou clique no botão abaixo.",
    // [Auto-translated] "No preview"
    previewPlaceholderTitle: "Sem visualização",
    // [Auto-translated] "No preview"
    previewPlaceholderTitleMobile: "Sem visualização",
    // [Auto-translated] "The survey doesn't contain any visible elements."
    previewPlaceholderDescription: "A pesquisa não contém nenhum elemento visível.",
    // [Auto-translated] "The survey doesn't contain any visible elements."
    previewPlaceholderDescriptionMobile: "A pesquisa não contém nenhum elemento visível.",
    // [Auto-translated] "No strings to translate"
    translationsPlaceholderTitle: "Sem strings para traduzir",
    // [Auto-translated] "No strings to translate"
    translationsPlaceholderTitleMobile: "Sem strings para traduzir",
    // [Auto-translated] "Add elements to your form or change the strings filter in the toolbar."
    translationsPlaceholderDescription: "Adicione elementos ao seu formulário ou altere o filtro de strings na barra de ferramentas.",
    // [Auto-translated] "Add elements to your form or change the strings filter in the toolbar."
    translationsPlaceholderDescriptionMobile: "Adicione elementos ao seu formulário ou altere o filtro de strings na barra de ferramentas.",
    // "Click the \"Add Question\" button below to add a new element to the page."
    pagePlaceHolderMobile: "Clique no botão \"Adicionar pergunta\" abaixo para adicionar um novo elemento à página.",
    // "Click the \"Add Question\" button below to add a new element to the panel."
    panelPlaceHolderMobile: "Clique no botão \"Adicionar pergunta\" abaixo para adicionar um novo elemento ao painel.",
    // [Auto-translated] "Click the button below and choose an image to upload"
    imagePlaceHolderMobile: "Clique no botão abaixo e escolha uma imagem para carregar",
    // [Auto-translated] "Choose Image"
    imageChooseImage: "Escolha a imagem",
    // "Add {0}"
    addNewTypeQuestion: "Adicionar {0}", // {0} is localizable question type
    // [Auto-translated] "[LOGO]"
    chooseLogoPlaceholder: "[LOGO]",
    // [Auto-translated] "Upload logo"
    chooseLogoAriaLabel: "Logo de upload",
    // [Auto-translated] "Item "
    choices_Item: "Item ",
    // [Auto-translated] "Select a file"
    selectFile: "Selecione um arquivo",
    // [Auto-translated] "Remove the file"
    removeFile: "Remover o arquivo",
    lg: {
      // "Add New Rule"
      addNewItem: "Adicionar nova regra",
      // "Create a rule to customize the flow of the survey."
      empty_tab: "Crie uma regra para personalizar o fluxo do questionário.",
      // [Auto-translated] "No logical rules"
      logicPlaceholderTitle: "Sem regras lógicas",
      // [Auto-translated] "No logical rules"
      logicPlaceholderTitleMobile: "Sem regras lógicas",
      // [Auto-translated] "Create a rule to customize the flow of the survey."
      logicPlaceholderDescription: "Crie uma regra para personalizar o fluxo da pesquisa.",
      // [Auto-translated] "Create a rule to customize the flow of the survey."
      logicPlaceholderDescriptionMobile: "Crie uma regra para personalizar o fluxo da pesquisa.",
      // "Show/hide page"
      page_visibilityName: "Mostrar (esconder) página",
      // "Enable/disable page"
      page_enableName: "Ativar (desativar) página",
      // [Auto-translated] "Make page required"
      page_requireName: "Tornar a página obrigatória",
      // "Show/hide panel"
      panel_visibilityName: "Mostrar (esconder) painel",
      // "Enable/disable panel"
      panel_enableName: "Ativar (desativar) painel",
      // [Auto-translated] "Make panel required"
      panel_requireName: "Tornar o painel necessário",
      // "Show/hide question"
      question_visibilityName: "Mostrar (esconder) questão",
      // "Enable/disable question"
      question_enableName: "Ativar (desativar) questão",
      // "Make question required"
      question_requireName: "Tornar a pergunta obrigatória",
      // [Auto-translated] "Reset question value"
      question_resetValueName: "Redefinir o valor da pergunta",
      // [Auto-translated] "Set question value"
      question_setValueName: "Definir o valor da pergunta",
      // "Show/hide column"
      column_visibilityName: "Mostrar (esconder) coluna",
      // "Enable/disable column"
      column_enableName: "Ativar (desativar) coluna",
      // "Make column required"
      column_requireName: "Tornar a coluna obrigatória",
      // [Auto-translated] "Reset column value"
      column_resetValueName: "Redefinir o valor da coluna",
      // [Auto-translated] "Set column value"
      column_setValueName: "Definir valor de coluna",
      // "Complete survey"
      trigger_completeName: "Completar questionário",
      // "Set answer"
      trigger_setvalueName: "Definir resposta",
      // "Copy answer"
      trigger_copyvalueName: "Copiar resposta",
      // "Skip to question"
      trigger_skipName: "Pular para a pergunta",
      // "Run expression"
      trigger_runExpressionName: "Executar expressão",
      // "Set \"Thank You\" page markup"
      completedHtmlOnConditionName: "Definir marcação de página de \"Questionário Completo\"",
      // "Make the page visible when the logical expression evaluates to true. Otherwise, keep the page invisible."
      page_visibilityDescription: "Torne a página visível quando a expressão lógica estiver ativa. Caso contrário, mantenha-o invisível.",
      // "Make the page visible when the logical expression evaluates to true. Otherwise, keep the panel invisible."
      panel_visibilityDescription: "Torne o painel visível quando a expressão lógica estiver ativa. Caso contrário, mantenha-o invisível.",
      // "Make the panel and all elements inside it enabled when the logical expression evaluates to true. Otherwise, keep them disabled."
      panel_enableDescription: "Faça com que o painel e todos os elementos dentro dele sejam ativos quando a expressão lógica estiver ativa. Caso contrário, mantenha-o invisível.",
      // "Make the question visible when the logical expression evaluates to true. Otherwise, keep the question invisible."
      question_visibilityDescription: "Torne a pergunta visível quando a expressão lógica estiver ativa. Caso contrário, mantenha-a invisível.",
      // "Make the question enabled when the logical expression evaluates to true. Otherwise, keep the question disabled."
      question_enableDescription: "Ative a pergunta quando a expressão lógica estiver ativa. Caso contrário, mantenha-a invisível.",
      // "Question becomes required when the logical expression evaluates to true."
      question_requireDescription: "A pergunta torna-se obrigatória quando a expressão lógica estiver ativa.",
      // "When the logical expression evaluates to true, the survey ends, and the respondent sees the \"Thank you\" page."
      trigger_completeDescription: "Quando a expressão lógica estiver ativa, a pesquisa será concluída e o utilizador verá a 'Página de Agradecimento'.",
      // "When question values used in the logical expression are changed, and the expression evaluates to true, the specified value is assigned to the selected question."
      trigger_setvalueDescription: "Quando os valores da pergunta, que são usados na expressão lógica, são alterados e a expressão lógica fica ativa, então o valor é definido para a pergunta seleccionada.",
      // "When question values used in the logical expression are changed, and the expression evaluates to true, the value of the selected question is copied to another question."
      trigger_copyvalueDescription: "Quando os valores das perguntas, que são usados na expressão lógica, são alterados e a expressão lógica fica ativa, então o valor de uma pergunta seleccionada é copiado para outra pergunta seleccionada.",
      // "When the logical expression evaluates to true, the survey focuses/jumps to the selected question."
      trigger_skipDescription: "Quando a expressão lógica volta a ser ativa, então o questionário salta para / focaliza a pergunta seleccionada.",
      // "When the logical expression evaluates to true, the survey evaluates another expression. Optionally, the result of the latter expression can be assigned as a value to the selected question"
      trigger_runExpressionDescription: "Quando a expressão lógica volta a ser ativaa, a expressão personalizada é executada. Opcionalmente, pode definir o resultado desta expressão para a pergunta seleccionada",
      // "If the logical expression evaluates to true, the \"Thank You\" page displays the specified content."
      completedHtmlOnConditionDescription: "Se a expressão lógica estiver ativa, então o texto padrão para a 'Página de agradecimento' é alterado para a dada.",
      // "New rule"
      itemEmptyExpressionText: "Nova regra",
      // "make page {0} visible"
      page_visibilityText: "tornar a página {0} visível", // {0} page name
      // "make panel {0} visible"
      panel_visibilityText: "tornar painel {0} visível", // {0} panel name
      // "make panel {0} enable"
      panel_enableText: "tornar painel {0} ativa", // {0} panel name
      // "make question {0} visible"
      question_visibilityText: "torna questão {0} visível", // {0} question name
      // "make question {0} enable"
      question_enableText: "tornar questão {0} ativa", // {0} question name
      // "make question {0} required"
      question_requireText: "tornar questão {0} obrigatória", // {0} question name
      // [Auto-translated] "reset value for question: {0}"
      question_resetValueText: "redefinir valor da pergunta: {0}", // {0} question name.
      // [Auto-translated] "assign value: {1} to question: {0}"
      question_setValueText: "atribuir valor: {1} à pergunta: {0}", // {0} question name and {1} setValueExpression
      // "make column {0} of question {1} visible"
      column_visibilityText: "tornar coluna {0} da questão {1} visível", // {0} column name, {1} question name
      // "make column {0} of question {1} enable"
      column_enableText: "tornar coluna {0} da questão {1} ativa", // {0} column name, {1} question name
      // "make column {0} of question {1} required"
      column_requireText: "torna coluna {0} da questão {1} obrigatória", // {0} column name, {1} question name
      // [Auto-translated] "reset cell value for column: {0}"
      column_resetValueText: "Redefinir o valor da célula para a coluna: {0}", // {0} column name
      // [Auto-translated] "assign cell value: {1} to column: {0}"
      column_setValueText: "Atribuir valor de célula: {1} à coluna: {0}", // {0} column name and {1} setValueExpression
      // [Auto-translated] "An expression whose result will be assigned to the target question."
      setValueExpressionPlaceholder: "Uma expressão cujo resultado será atribuído à pergunta de destino.",
      // [Auto-translated] "Enter a value..."
      calculatedValuePlaceholder: "Insira um valor...",
      // "survey becomes completed"
      trigger_completeText: "o questionário fica completo",
      // "set into question: {0} value {1}"
      trigger_setvalueText: "Colocar em questão: {0} valor {1}", // {0} question name, {1} setValue
      // [Auto-translated] "clear question value: {0}"
      trigger_setvalueEmptyText: "valor claro da pergunta: {0}", // {0} question name
      // "copy into question: {0} value from question {1}"
      trigger_copyvalueText: "Copiar a questão: {0} valor da questão {1}", // {0} and {1} question names
      // "survey skip to the question {0}"
      trigger_skipText: "pular para a questão do questionário {0}", // {0} question name
      // "run expression: '{0}'"
      trigger_runExpressionText1: "executar expressão: '{0}'", // {0} the expression
      // " and set its result into question: {0}"
      trigger_runExpressionText2: " e colocar seu resultado em questão: {0}", // {0} question name
      // "show custom text for the \"Thank You\" page."
      completedHtmlOnConditionText: "mostrar texto costumizado para a 'página de agradecimento'.",
      // "All Questions"
      showAllQuestions: "Todas as Questões",
      // "All Action Types"
      showAllActionTypes: "Todos os Tipos de Questões",
      // "Condition(s)"
      conditions: "Condição(ões)",
      // "Action(s)"
      actions: "Ação(ões)",
      // "Define action(s)"
      actionsEditorTitle: "Definir ação(ões)",
      // "Delete Action"
      deleteAction: "Eliminar Ação",
      // "Add Action"
      addNewAction: "Adicionar Ação",
      // "Select action..."
      selectedActionCaption: "Selecionar Ação...",
      // "The logic expression is empty or invalid. Please correct it."
      expressionInvalid: "A expressão lógica está vazia ou é inválida. Por favor corrija.",
      // "Please fix issues in your action(s)."
      actionInvalid: "Por favor, corrija os problemas nas sua(s) ação(ões).",
      // [Auto-translated] "Logical rules are incomplete"
      uncompletedRule_title: "As regras lógicas estão incompletas",
      // [Auto-translated] "You have not completed some of the logical rules. If you leave the tab now, the changes will be lost. Do you still want to leave the tab without completing the changes?"
      uncompletedRule_text: "Você não concluiu algumas das regras lógicas. Se você sair da guia agora, as alterações serão perdidas. Você ainda deseja sair da guia sem concluir as alterações?",
      // [Auto-translated] "Yes"
      uncompletedRule_apply: "Sim",
      // [Auto-translated] "No, I want to complete the rules"
      uncompletedRule_cancel: "Não, quero completar as regras"
    }
  },
  // Host application variables
  vp: {
    // [Auto-translated] "Variable preset"
    selectorTitle: "Preset variável",
    // [Auto-translated] "None"
    noPreset: "Nenhum",
    // [Auto-translated] "View variable values"
    view: "Valores de variáveis de visualização",
    // [Auto-translated] "Variable values"
    viewTitle: "Valores das variáveis",
    // [Auto-translated] "Manage presets"
    edit: "Presets de gerenciamento",
    // [Auto-translated] "Variable Presets"
    editorTitle: "Presets de variáveis",
    // [Auto-translated] "Preset"
    presetName: "Preset",
    // [Auto-translated] "Description"
    presetDescription: "Descrição",
    // [Auto-translated] "Add preset"
    addPreset: "Adicionar preset",
    // [Auto-translated] "New preset"
    newPresetName: "Novo preset",
    // [Auto-translated] "Delete preset"
    deletePreset: "Delete preset",
    // [Auto-translated] "Back"
    back: "Voltar",
    // [Auto-translated] "A preset with this name already exists"
    presetNameIsNotUnique: "Já existe um preset com esse nome",
    // [Auto-translated] "Enter a preset name"
    presetNameIsEmpty: "Insira um nome pré-definido",
    // [Auto-translated] "Preset"
    listNameColumn: "Preset",
    // [Auto-translated] "Description"
    listDescriptionColumn: "Descrição"
  },
  // AI assistant for expressions and conditions
  aiex: {
    // [Auto-translated] "Expression Assistant"
    title: "Assistente de Expressão",
    // [Auto-translated] "Write with AI"
    actionTitle: "Escreva com IA",
    // [Auto-translated] "Describe what the expression should do"
    promptTitle: "Descreva o que a expressão deve fazer",
    // [Auto-translated] "For example: show this question when the respondent is 18 or older"
    promptPlaceholder: "Por exemplo: mostre esta pergunta quando o respondente tiver 18 anos ou mais",
    // [Auto-translated] "Describe the condition in words"
    promptLineTitle: "Descreva a condição em palavras",
    // [Auto-translated] "Generate"
    generate: "Gerar",
    // [Auto-translated] "Refine"
    refine: "Refino",
    // [Auto-translated] "Explain"
    explain: "Explique",
    // [Auto-translated] "Stop"
    stop: "Pare",
    // [Auto-translated] "Accept"
    accept: "Aceite",
    // [Auto-translated] "Reject"
    reject: "Rejeitar",
    // [Auto-translated] "Apply fix: {0}"
    applyFix: "Aplicar a correção: {0}",
    // [Auto-translated] "Current expression"
    currentExpression: "Expressão atual",
    // [Auto-translated] "Suggested expression"
    newExpression: "Expressão sugerida",
    // [Auto-translated] "Reads as"
    readsAs: "Diz como",
    // [Auto-translated] "The assistant's explanation"
    explanation: "A explicação do assistente",
    // [Auto-translated] "Check results"
    findings: "Verifique os resultados",
    // [Auto-translated] "Error"
    severityError: "Erro",
    // [Auto-translated] "Warning"
    severityWarning: "Aviso",
    // [Auto-translated] "Info"
    severityInfo: "Informações",
    // [Auto-translated] "in \"{0}\""
    inAction: "em \"{0}\"",
    // [Auto-translated] "Describe the expression and select Generate."
    statusReady: "Descreva a expressão e selecione Gerar.",
    // [Auto-translated] "Waiting for the assistant..."
    statusLoading: "Esperando o assistente...",
    // [Auto-translated] "The request was cancelled."
    statusCancelled: "O pedido foi cancelado.",
    // [Auto-translated] "The assistant reported: {0}"
    statusError: "O assistente relatou: {0}",
    // [Auto-translated] "The assistant did not suggest an expression."
    statusEmpty: "O assistente não sugeriu nenhuma expressão.",
    // [Auto-translated] "Review the suggested expression."
    statusReview: "Revise a expressão sugerida.",
    // [Auto-translated] "The assistant explained the current expression."
    statusExplained: "A assistente explicou a expressão atual.",
    // [Auto-translated] "The suggested expression has errors and cannot be accepted."
    blockedByErrors: "A expressão sugerida contém erros e não pode ser aceita.",
    // [Auto-translated] "The suggested expression could not be checked for every place it is written to, so it cannot be accepted."
    notChecked: "A expressão sugerida não pôde ser verificada em todos os lugares onde foi escrita, então não pode ser aceita.",
    // [Auto-translated] "Add an action to the rule before asking the assistant."
    noActions: "Adicione uma ação à regra antes de perguntar ao assistente.",
    // [Auto-translated] "The first suggestion had errors and was corrected automatically."
    fixedAutomatically: "A primeira sugestão tinha erros e foi corrigida automaticamente."
  },
  // Property Editors
  pe: {
    panel: {
      // [Auto-translated] "Panel name"
      name: "Nome do painel",
      // [Auto-translated] "Panel title"
      title: "Título do painel",
      // [Auto-translated] "Panel description"
      description: "Descrição do painel",
      // [Auto-translated] "Make the panel visible if"
      visibleIf: "Tornar o painel visível se",
      // [Auto-translated] "Make the panel required if"
      requiredIf: "Tornar o painel obrigatório se",
      // [Auto-translated] "Question order within the panel"
      questionOrder: "Ordem das perguntas no painel",
      // [Auto-translated] "Move the panel to page"
      page: "Mover o painel para a página",
      // [Auto-translated] "Display the panel on a new line"
      startWithNewLine: "Exibir o painel em uma nova linha",
      // [Auto-translated] "Panel collapse state"
      state: "Estado de recolhimento do painel",
      // [Auto-translated] "Inline panel width"
      width: "Largura do painel embutido",
      // [Auto-translated] "Minimum panel width"
      minWidth: "Largura mínima do painel",
      // [Auto-translated] "Maximum panel width"
      maxWidth: "Largura máxima do painel",
      // [Auto-translated] "Number this panel"
      showNumber: "Numerar este painel"
    },
    panellayoutcolumn: {
      // [Auto-translated] "Effective width, %"
      effectiveWidth: "Largura efetiva, %",
      // [Auto-translated] "Question title width, px"
      questionTitleWidth: "Largura do título da pergunta, px"
    },
    paneldynamic: {
      // [Auto-translated] "Panel name"
      name: "Nome do painel",
      // [Auto-translated] "Panel title"
      title: "Título do painel",
      // [Auto-translated] "Panel description"
      description: "Descrição do painel",
      // [Auto-translated] "Entry display mode"
      displayMode: "Modo de exibição de entrada",
      // [Auto-translated] "Make the panel visible if"
      visibleIf: "Tornar o painel visível se",
      // [Auto-translated] "Make the panel required if"
      requiredIf: "Tornar o painel obrigatório se",
      // [Auto-translated] "Move the panel to page"
      page: "Mover o painel para a página",
      // [Auto-translated] "Display the panel on a new line"
      startWithNewLine: "Exibir o painel em uma nova linha",
      // [Auto-translated] "Panel collapse state"
      state: "Estado de recolhimento do painel",
      // [Auto-translated] "Inline panel width"
      width: "Largura do painel embutido",
      // [Auto-translated] "Minimum panel width"
      minWidth: "Largura mínima do painel",
      // [Auto-translated] "Maximum panel width"
      maxWidth: "Largura máxima do painel",
      // [Auto-translated] "Confirm entry removal"
      confirmDelete: "Confirmar remoção de entrada",
      // [Auto-translated] "Entry description pattern"
      templateDescription: "Padrão de descrição de entrada",
      // [Auto-translated] "Entry title pattern"
      templateTitle: "Padrão de título de entrada",
      // [Auto-translated] "Entry title placeholder"
      templateTitlePlaceholder: "Título de entrada provisório",
      // [Auto-translated] "Empty panel text"
      noEntriesText: "Texto vazio do painel",
      // [Auto-translated] "Tab title pattern"
      templateTabTitle: "Padrão de título de guia",
      // [Auto-translated] "Tab title placeholder"
      tabTitlePlaceholder: "Espaço reservado para título da guia",
      // [Auto-translated] "Make an individual entry visible if"
      templateVisibleIf: "Tornar uma entrada individual visível se",
      // [Auto-translated] "Number the panel"
      showNumber: "Numerar o painel",
      // [Auto-translated] "Panel title alignment"
      titleLocation: "Alinhamento do título do painel",
      // [Auto-translated] "Panel description alignment"
      descriptionLocation: "Alinhamento da descrição do painel",
      // [Auto-translated] "Question title alignment"
      templateQuestionTitleLocation: "Alinhamento do título da pergunta",
      // [Auto-translated] "Question title width"
      templateQuestionTitleWidth: "Largura do título da pergunta",
      // [Auto-translated] "Error message alignment"
      templateErrorLocation: "Alinhamento da mensagem de erro",
      // [Auto-translated] "New entry location"
      newPanelPosition: "Novo local de entrada",
      // [Auto-translated] "Entries per page"
      pageSize: "Entradas por página",
      // [Auto-translated] "Allow users to sort entries"
      allowSort: "Permitir que os usuários ordenem as entradas",
      // [Auto-translated] "Prevent duplicate responses in the following question"
      keyName: "Evite respostas duplicadas na seguinte pergunta"
    },
    question: {
      // [Auto-translated] "Question name"
      name: "Nome da pergunta",
      // [Auto-translated] "Question title"
      title: "Título da pergunta",
      // [Auto-translated] "Question description"
      description: "Descrição da pergunta",
      // [Auto-translated] "Show the title and description"
      showTitle: "Mostrar o título e a descrição",
      // [Auto-translated] "Make the question visible if"
      visibleIf: "Torne a pergunta visível se",
      // [Auto-translated] "Make the question required if"
      requiredIf: "Faça a pergunta obrigatória se",
      // [Auto-translated] "Move the question to page"
      page: "Mover a pergunta para a página",
      // [Auto-translated] "Question box collapse state"
      state: "Estado de recolhimento da caixa de pergunta",
      // [Auto-translated] "Number this question"
      showNumber: "Numere esta pergunta",
      // [Auto-translated] "Question title alignment"
      titleLocation: "Alinhamento do título da pergunta",
      // [Auto-translated] "Question description alignment"
      descriptionLocation: "Alinhamento da descrição da pergunta",
      // [Auto-translated] "Error message alignment"
      errorLocation: "Alinhamento da mensagem de erro",
      // [Auto-translated] "Increase the inner indent"
      indent: "Aumentar o recuo interno",
      // [Auto-translated] "Inline question width"
      width: "Largura da pergunta embutida",
      // [Auto-translated] "Minimum question width"
      minWidth: "Largura mínima da pergunta",
      // [Auto-translated] "Maximum question width"
      maxWidth: "Largura máxima da pergunta",
      // [Auto-translated] "Update input field value"
      textUpdateMode: "Atualizar valor do campo de entrada"
    },
    signaturepad: {
      // [Auto-translated] "Signature area width"
      signatureWidth: "Largura da área de assinatura",
      // [Auto-translated] "Signature area height"
      signatureHeight: "Altura da área de assinatura",
      // [Auto-translated] "Auto-scale the signature area"
      signatureAutoScaleEnabled: "Dimensionar automaticamente a área de assinatura",
      // [Auto-translated] "Show a placeholder within signature area"
      showPlaceholder: "Mostrar um espaço reservado na área de assinatura",
      // [Auto-translated] "Placeholder text"
      placeholder: "Texto de espaço reservado",
      // [Auto-translated] "Placeholder text in read-only or preview mode"
      placeholderReadOnly: "Texto de espaço reservado no modo somente leitura ou de visualização",
      // [Auto-translated] "Show the Clear button within signature area"
      allowClear: "Mostrar o botão Limpar na área de assinatura",
      // [Auto-translated] "Minimum stroke width"
      penMinWidth: "Largura mínima do curso",
      // [Auto-translated] "Maximum stroke width"
      penMaxWidth: "Largura máxima do curso",
      // [Auto-translated] "Stroke color"
      penColor: "Cor do traçado"
    },
    comment: {
      // [Auto-translated] "Input field height (in lines)"
      rows: "Altura do campo de entrada (em linhas)"
    },
    // "Question numbering"
    showQuestionNumbers: "Mostrar número das perguntas",
    // "Question indexing type"
    questionStartIndex: "Index das perguntas (1, 2 or 'A', 'a')",
    expression: {
      // [Auto-translated] "Expression name"
      name: "Nome da expressão",
      // [Auto-translated] "Expression title"
      title: "Título da expressão",
      // [Auto-translated] "Expression description"
      description: "Descrição da expressão",
      // [Auto-translated] "Expression"
      expression: "Expressão"
    },
    trigger: {
      // [Auto-translated] "Expression"
      expression: "Expressão"
    },
    calculatedvalue: {
      // [Auto-translated] "Expression"
      expression: "Expressão"
    },
    filter: {
      // [Auto-translated] "Question to filter"
      targetQuestion: "Pergunta para filtrar",
      // [Auto-translated] "Filter fields"
      fields: "Campos de filtro",
      // [Auto-translated] "Show quick filters"
      showQuickFilters: "Mostrar filtros rápidos",
      // [Auto-translated] "Show search bar"
      showSearchBar: "Mostrar barra de busca",
      // [Auto-translated] "Fields to search"
      searchFields: "Campos para pesquisar",
      // [Auto-translated] "Search placeholder text"
      searchPlaceholder: "Pesquisar texto marcador de posição",
      // [Auto-translated] "Show the All Filters button"
      showAllFiltersButton: "Mostrar o botão Todos os Filtros",
      // [Auto-translated] "Filter presets"
      presets: "Predefinições de filtro",
      // [Auto-translated] "Default preset"
      defaultPreset: "Predefinição padrão",
      // [Auto-translated] "Show presets"
      showPresets: "Mostrar predefinições",
      // [Auto-translated] "Allow users to edit presets"
      allowEditPresets: "Permitir que os usuários editem predefinições",
      // [Auto-translated] "Allow users to add presets"
      allowAddPresets: "Permitir que usuários adicionem predefinições",
      // [Auto-translated] "Allow users to delete presets"
      allowDeletePresets: "Permitir que usuários excluam predefinições"
    },
    filterpreset: {
      // [Auto-translated] "Preset name"
      name: "Nome pré-definido",
      // [Auto-translated] "Preset title"
      title: "Título pré-definido",
      // [Auto-translated] "Filter expression"
      expression: "Expressão de filtro",
      // [Auto-translated] "Allow users to edit this preset"
      allowEdit: "Permitir que os usuários editem este preset",
      // [Auto-translated] "Allow users to delete this preset"
      allowDelete: "Permitir que os usuários excluam este predefinido"
    },
    filterfield: {
      // [Auto-translated] "Field name"
      name: "Nome do campo",
      // [Auto-translated] "Field title"
      title: "Título do campo",
      // [Auto-translated] "Available operators"
      operators: "Operadores disponíveis",
      // [Auto-translated] "Show in quick filters"
      showInQuickFilters: "Mostrar em filtros rápidos"
    },
    sortcriterion: {
      // [Auto-translated] "Sort by"
      field: "Ordenar por",
      // [Auto-translated] "Order"
      direction: "Ordem"
    },
    urlconditionitem: {
      // [Auto-translated] "Expression"
      expression: "Expressão"
    },
    htmlconditionitem: {
      // [Auto-translated] "Expression"
      expression: "Expressão"
    },
    // survey templates
    survey: {
      // [Auto-translated] "Survey title"
      title: "Título da pesquisa",
      // [Auto-translated] "Survey description"
      description: "Descrição da pesquisa",
      // [Auto-translated] "Make the survey read-only"
      readOnly: "Tornar a pesquisa somente leitura",
      // [Auto-translated] "Regional formats"
      regionalFormat: "Formatos regionais"
    },
    page: {
      // [Auto-translated] "Page name"
      name: "Nome da página",
      // [Auto-translated] "Page title"
      title: "Título da página",
      // [Auto-translated] "Page description"
      description: "Descrição da página",
      // [Auto-translated] "Make the page visible if"
      visibleIf: "Tornar a página visível se",
      // [Auto-translated] "Make the page required if"
      requiredIf: "Tornar a página obrigatória se",
      // [Auto-translated] "Time limit to complete the page"
      timeLimit: "Limite de tempo para completar a página",
      // [Auto-translated] "Question order on the page"
      questionOrder: "Ordem das perguntas na página"
    },
    matrixdropdowncolumn: {
      // [Auto-translated] "Column name"
      name: "Nome da coluna",
      // [Auto-translated] "Column title"
      title: "Título da coluna",
      // [Auto-translated] "Prevent duplicate responses"
      isUnique: "Impedir respostas duplicadas",
      // [Auto-translated] "Column width"
      width: "Largura da coluna",
      // [Auto-translated] "Minimum column width"
      minWidth: "Largura mínima da coluna",
      // [Auto-translated] "Input field height (in lines)"
      rows: "Altura do campo de entrada (em linhas)",
      // [Auto-translated] "Make the column visible if"
      visibleIf: "Tornar a coluna visível se",
      // [Auto-translated] "Make the column required if"
      requiredIf: "Tornar a coluna obrigatória se",
      // [Auto-translated] "Each option in a separate column"
      showInMultipleColumns: "Cada opção em uma coluna separada",
      // [Auto-translated] "Allow sorting by this column"
      allowSort: "Permitir ordenação por esta coluna"
    },
    matrixcolumn: {
      // [Auto-translated] "Clear others in the same row"
      isExclusive: "Limpar outros na mesma linha"
    },
    multipletextitem: {
      // [Auto-translated] "Name"
      name: "Nome",
      // [Auto-translated] "Title"
      title: "Título"
    },
    masksettings: {
      // [Auto-translated] "Save masked value in survey results"
      saveMaskedValue: "Salvar valor mascarado nos resultados da pesquisa"
    },
    regionalformat: {
      // [Auto-translated] "Region"
      locale: "Região",
      // [Auto-translated] "Date pattern"
      datePattern: "Padrão de datas",
      // [Auto-translated] "Time pattern"
      timePattern: "Padrão temporal",
      // [Auto-translated] "Decimal separator"
      decimalSeparator: "Separador decimal",
      // [Auto-translated] "Thousands separator"
      thousandsSeparator: "Separador de milhares",
      // [Auto-translated] "Currency symbol"
      currencySymbol: "Símbolo de moeda",
      // [Auto-translated] "Currency pattern"
      currencyPattern: "Padrão monetário"
    },
    patternmask: {
      // [Auto-translated] "Value pattern"
      pattern: "Padrão de valor"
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
      thousandsSeparator: "Separador de milhares",
      // [Auto-translated] "Decimal separator"
      decimalSeparator: "Separador decimal",
      // [Auto-translated] "Value precision"
      precision: "Precisão de valor",
      // [Auto-translated] "Show trailing zeros"
      showTrailingZeros: "Mostrar zeros de arranque",
      // [Auto-translated] "Minimum value"
      min: "Valor mínimo",
      // [Auto-translated] "Maximum value"
      max: "Valor máximo"
    },
    currencymask: {
      // [Auto-translated] "Currency symbol"
      currencySymbol: "Símbolo de moeda",
      // [Auto-translated] "Currency pattern"
      currencyPattern: "Padrão monetário"
    },
    // [Auto-translated] "Clear others when selected"
    isExclusive: "Limpar outros quando selecionado",
    // [Auto-translated] "Display both text and value"
    showValue: "Exibir texto e valor",
    // [Auto-translated] "Require user to enter a comment"
    isCommentRequired: "Exigir que o usuário insira um comentário",
    // "Display area height"
    imageHeight: "Altura da imagem",
    // "Display area width"
    imageWidth: "Largura da imagem",
    // "Join identifier"
    valueName: "Nome do valor",
    // [Auto-translated] "Default display value for dynamic texts"
    defaultDisplayValue: "Valor de exibição padrão para textos dinâmicos",
    // [Auto-translated] "Label alignment"
    rateDescriptionLocation: "Alinhamento de rótulos",
    // [Auto-translated] "Cell error message alignment"
    cellErrorLocation: "Alinhamento da mensagem de erro da célula",
    // [Auto-translated] "Enabled"
    enabled: "Habilitado",
    // [Auto-translated] "Disabled"
    disabled: "Desactivado",
    // [Auto-translated] "Inherit"
    inherit: "Herdar",
    // "Clear"
    clear: "Limpar",
    // "Set"
    set: "Definir",
    // "Change"
    change: "Modificar",
    // "Close"
    close: "Fechar",
    // "Delete"
    delete: "Apagar",
    // "Add New"
    addNew: "Adicionar Novo",
    // "Click to add an item..."
    addItem: "Clique para adicionar o item...",
    // "Click to remove the item..."
    removeItem: "Clique para remover o item...",
    // [Auto-translated] "Add {0}"
    addItemAriaLabel: "Adicione {0}",
    // [Auto-translated] "Remove {0}"
    removeItemAriaLabel: "Remova {0}",
    // "Drag the item"
    dragItem: "Arraste o item",
    // [Auto-translated] "Expand nested choices"
    expandNestedChoices: "Expandir escolhas aninhadas",
    // [Auto-translated] "Collapse nested choices"
    collapseNestedChoices: "Colapso das escolhas aninhadas",
    // [Auto-translated] "Expand nested choices of {0}"
    expandNestedChoicesAriaLabel: "Expanda as escolhas aninhadas de {0}",
    // [Auto-translated] "Collapse nested choices of {0}"
    collapseNestedChoicesAriaLabel: "Colapso escolhas aninhadas de {0}",
    // [Auto-translated] "Show description"
    showDescription: "Descrição do programa",
    // [Auto-translated] "Hide description"
    hideDescription: "Descrição de esconder",
    // "Edit"
    edit: "Editar",
    // "Done"
    doneEditing: "Terminar",
    // "Value is empty"
    emptyValue: "Valor vazio",
    // "Manual Entry"
    fastEntry: "Entrada Rápida",
    // "Value '{0}' is not unique"
    fastEntryNonUniqueError: "Valor '{0}' não é o único",
    // "Please limit the number of items from {0} to {1}"
    fastEntryChoicesCountError: "Limite o número de itens de {0} a {1}",
    // [Auto-translated] "Please enter at least {0} items"
    fastEntryChoicesMinCountError: "Por favor, insira pelo menos {0} itens",
    // "Enter the list of choice options and their IDs in the following format:\n\nid|option\n\nA choice option ID is not visible to respondents and can be used in conditional rules."
    fastEntryPlaceholder: "Pode definir dados no seguinte formato:\nvalor1|texto\nvalor2",
    // "Please select the action"
    conditionActionEmpty: "Selecione a ação",
    // "Select a question..."
    conditionSelectQuestion: "Selecionar pergunta...",
    // "Select a page..."
    conditionSelectPage: "Selecione a página...",
    // "Select a panel..."
    conditionSelectPanel: "Selecione o painel...",
    // "Press ctrl+space to get expression completion hint"
    aceEditorHelp: "Pressione ctrl+space para autocompletar",
    // "Review before submit"
    showPreviewBeforeComplete: "Visualize as respostas antes de submeter o questionário",
    // [Auto-translated] "Enabled by a condition"
    overridingPropertyPrefix: "Habilitado por uma condição",
    // [Auto-translated] "Reset"
    resetToDefaultCaption: "Repor",
    // "Please enter a value"
    propertyIsEmpty: "Por favor informe um valor na propriedade",
    // "Please enter a unique value"
    propertyIsNoUnique: "Insira um valor exclusivo.",
    // "Please enter a unique name"
    propertyNameIsNotUnique: "Insira um nome único",
    // "Do not use reserved words: \"item\", \"choice\", \"panel\", \"row\"."
    propertyNameIsIncorrect: "Não use palavras reservadas: \"item\", \"escolha\", \"painel\", \"linha\".",
    // "You don't have any items yet"
    listIsEmpty: "Nenhum item foi adicionado ainda",
    // "You don't have any choices yet"
    "listIsEmpty@choices": "Nenhuma opção foi adicionada ainda",
    // [Auto-translated] "No custom rating values"
    "listIsEmpty@rateValues": "Sem valores de avaliação personalizados",
    // [Auto-translated] "No custom labels"
    "listIsEmpty@customLabels": "Sem etiquetas personalizadas",
    // [Auto-translated] "No areas"
    "listIsEmpty@areas": "Sem áreas",
    // [Auto-translated] "No columns"
    "listIsEmpty@columns": "Sem colunas",
    // [Auto-translated] "No layout columns"
    "listIsEmpty@gridLayoutColumns": "Sem colunas de layout",
    // [Auto-translated] "No rows"
    "listIsEmpty@rows": "Sem fileiras",
    // [Auto-translated] "No validation rules"
    "listIsEmpty@validators": "Sem regras de validação",
    // [Auto-translated] "No custom variables"
    "listIsEmpty@calculatedValues": "Sem variáveis personalizadas",
    // [Auto-translated] "No triggers"
    "listIsEmpty@triggers": "Sem gatilhos",
    // [Auto-translated] "No conditional markup"
    "listIsEmpty@completedHtmlOnCondition": "Sem marcação condicional",
    // [Auto-translated] "No links"
    "listIsEmpty@navigateToUrlOnCondition": "Sem links",
    // [Auto-translated] "No pages"
    "listIsEmpty@pages": "Sem páginas",
    // [Auto-translated] "No sort levels"
    "listIsEmpty@sortCriteria": "Sem níveis de sortagem",
    // [Auto-translated] "No presets"
    "listIsEmpty@filterPresets": "Sem predefinições",
    // [Auto-translated] "No fields"
    "listIsEmpty@filterFields": "Sem campos",
    // "Add new choice"
    "addNew@choices": "Adicionar uma opção",
    // [Auto-translated] "Add rating value"
    "addNew@rateValues": "Valor de avaliação adicional",
    // [Auto-translated] "Add label"
    "addNew@customLabels": "Adicionar rótulo",
    // [Auto-translated] "Add area"
    "addNew@areas": "Adicionar área",
    // [Auto-translated] "Add column"
    "addNew@columns": "Coluna de adicionar",
    // [Auto-translated] "Add row"
    "addNew@rows": "Adicionar linha",
    // [Auto-translated] "Add rule"
    "addNew@validators": "Regra de adicionar",
    // [Auto-translated] "Add variable"
    "addNew@calculatedValues": "Adicionar variável",
    // [Auto-translated] "Add trigger"
    "addNew@triggers": "Adicionar gatilho",
    // [Auto-translated] "Add markup"
    "addNew@completedHtmlOnCondition": "Adicionar marcação",
    // [Auto-translated] "Add link"
    "addNew@navigateToUrlOnCondition": "Adicionar link",
    // [Auto-translated] "Add page"
    "addNew@pages": "Adicionar página",
    // [Auto-translated] "Add sort level"
    "addNew@sortCriteria": "Adicionar nível de ordenação",
    // [Auto-translated] "Add preset"
    "addNew@filterPresets": "Adicionar predefinição",
    // [Auto-translated] "Add field"
    "addNew@filterFields": "Adicionar campo",
    // "Value"
    value: "Valor",
    // "Text"
    text: "Texto",
    // "Image or video file URL"
    imageLink: "Link da Imagem",
    // [Auto-translated] "URL"
    url: "URL",
    // "Path to data"
    path: "Caminho",
    choicesbyurl: {
      // [Auto-translated] "Web service URL"
      url: "URL do serviço Web",
      // "Get value to store from the following property"
      valueName: "Obtenha valores do seguinte campo JSON"
    },
    // "Get value to display from the following property"
    titleName: "Nome do título",
    // "Get file URLs from the following property"
    imageLinkName: "Obtenha URLs de imagem do seguinte campo JSON",
    // "Accept empty response"
    allowEmptyResponse: "Permitir resposta vazia",
    // "Survey Title"
    surveyTitlePlaceholder: "Título do Questionário",
    // "Page {num}"
    pageTitlePlaceholder: "Página {num}",
    // [Auto-translated] "Panel Title"
    panelTitlePlaceholder: "Título do Painel",
    // [Auto-translated] "Start Page"
    startPageTitlePlaceholder: "Página inicial",
    // "Description"
    descriptionPlaceholder: "Descrição",
    // "Description"
    surveyDescriptionPlaceholder: "Descrição",
    // "Description"
    pageDescriptionPlaceholder: "Descrição",
    // [Auto-translated] "Wrap choices"
    textWrapEnabled: "Opções de encapsulamento",
    // "Enable the \"Other\" option"
    showOtherItem: "Tem item 'outros'",
    // "Rename the \"Other\" option"
    otherText: "Texto do item 'outros'",
    // "Enable the \"None\" option"
    showNoneItem: "Permitir a opção Nenhum",
    // [Auto-translated] "Enable the \"Refuse to Answer\" option"
    showRefuseItem: "Ative a opção \"Recusar-se a responder\"",
    // [Auto-translated] "Enable the \"Don't Know\" option"
    showDontKnowItem: "Ative a opção \"Não sei\"",
    // "Rename the \"None\" option"
    noneText: "texto de opção Nenhum",
    // "Enable the \"Select All\" option"
    showSelectAllItem: "Permitir a opção Selecionar tudo",
    // "Rename the \"Select All\" option"
    selectAllText: "texto de opção Selecionar Todos",
    // "Minimum value for auto-generated items"
    choicesMin: "Valor mínimo para itens gerados automaticamente",
    // "Maximum value for auto-generated items"
    choicesMax: "Valor máximo para itens gerados automaticamente",
    // "Step value for auto-generated items"
    choicesStep: "Etapa para itens gerados automaticamente",
    // "Name"
    name: "Nome",
    // "Title"
    title: "Título",
    // "Cell input type"
    cellType: "Tipo de célula",
    // "Column count"
    colCount: "Contagem de células",
    // "Choice order"
    choicesOrder: "Selecione a ordem das alternativas",
    // [Auto-translated] "Allow custom choices"
    allowCustomChoices: "Permitir escolhas personalizadas",
    // [Auto-translated] "\"Create Custom Choice\" command text"
    createCustomChoiceText: "Texto do comando \"Criar Escolha Personalizada\"",
    // "Visible"
    visible: "É visível?",
    // "Required"
    isRequired: "É obrigatório?",
    // [Auto-translated] "Require a positive answer"
    requireTrue: "Exigir uma resposta positiva",
    // [Auto-translated] "Mark as required"
    markRequired: "Marcar conforme necessário",
    // [Auto-translated] "Remove the required mark"
    removeRequiredMark: "Remover a marca necessária",
    // "Require an answer in each row"
    eachRowRequired: "Exigir resposta para todas as linhas",
    // [Auto-translated] "Prevent duplicate responses in rows"
    eachRowUnique: "Impedir respostas duplicadas em linhas",
    // "Error message for required questions"
    requiredErrorText: "\"Obrigatório\" mensagem de erro",
    // [Auto-translated] "Error message when Yes is required"
    requireTrueErrorText: "Mensagem de erro quando sim é necessário",
    // "Display the question on a new line"
    startWithNewLine: "Começa com uma nova linha?",
    // "Rows"
    rows: "Contagem de linhas",
    // "Columns"
    cols: "Colunas",
    // "Placeholder text within input field"
    placeholder: "Texto de referência",
    // "Show preview area"
    showPreview: "Mostra pré-visualização de imagem?",
    // "Store file content in JSON result as text"
    storeDataAsText: "Gravar conteúdo de arquivo no resultado JSON como texto",
    // "Maximum file size (in bytes)"
    maxSize: "Tamanho máximo de arquivo em bytes",
    // [Auto-translated] "Maximum number of files"
    maxFiles: "Número máximo de arquivos",
    // "Row count"
    rowCount: "Contagem de linhas",
    // [Auto-translated] "Rows per page"
    pageSize: "Linhas por página",
    // [Auto-translated] "Allow users to sort rows"
    allowSort: "Permitir que os usuários ordenem linhas",
    // [Auto-translated] "Maximum sort levels"
    maxSortLevel: "Níveis máximos de ordenação",
    // [Auto-translated] "Default sort order"
    sortCriteria: "Ordem padrão de ordenação",
    // [Auto-translated] "Show sort bar"
    showSortBar: "Barra de ordenação para mostrar",
    // "Columns layout"
    columnLayout: "Layout das colunas",
    // "\"Add Row\" button alignment"
    addRowButtonLocation: "Localização do botão de adicionar linha",
    // [Auto-translated] "Transpose rows to columns"
    transposeData: "Transpor linhas para colunas",
    // "\"Add Row\" button text"
    addRowText: "Texto do botão para adicionar linhas",
    // "\"Remove Row\" button text"
    removeRowText: "Texto do botão para remover linhas",
    // [Auto-translated] "Input field title pattern"
    singleInputTitleTemplate: "Padrão de título do campo de entrada",
    // "Minimum rating value"
    rateMin: "Valor mínimo do valor",
    // "Maximum rating value"
    rateMax: "Valor máximo do valor",
    // "Step value"
    rateStep: "Etapa de taxa",
    // "Minimum value label"
    minRateDescription: "Descrição de qualificação mínima",
    // "Maximum value label"
    maxRateDescription: "Descrição de qualificação máxima",
    // "Input type"
    inputType: "Tipo de entrada",
    // "Default Answer"
    defaultValue: "Valor pré-definido",
    // "Default texts"
    cellsDefaultRow: "Texto pré-definido das células",
    // "Maximum character limit"
    maxLength: "Tamanho máximo",
    // "and"
    and: "e",
    // "or"
    or: "ou",
    // "Remove"
    remove: "Remover",
    // "Add Condition"
    addCondition: "Adicionar Condição",
    // "Select a question to start configuring conditions."
    emptyLogicPopupMessage: "Selecione uma pergunta para começar a configurar as condições.",
    // "If"
    if: "Se",
    // "then"
    then: "em seguida",
    // "Target question"
    setToName: "Questão alvo",
    // "Question to copy answer from"
    fromName: "Questão para copiar a resposta de",
    // "Question to skip to"
    gotoName: "Questão para pular para",
    // "Rule is incorrect"
    ruleIsNotSet: "Regra está incorreta",
    // "Add to the survey results"
    includeIntoResult: "Incluir nos resultados da pesquisa",
    // [Auto-translated] "Calculate only on survey completion"
    calculateOnComplete: "Calcule somente após a conclusão do levantamento",
    // "Make the title and description visible"
    showTitle: "Mostrar/ocultar título",
    // "Select a survey language"
    locale: "Idioma pré-definido",
    // "Select device type"
    simulator: "Selecione o tipo de dispositivo",
    // "Switch to landscape orientation"
    landscapeOrientation: "Alternar para orientação paisagem",
    // "Switch to portrait orientation"
    portraitOrientation: "Altrar para orientação de moldura",
    // "Clear hidden question values"
    clearInvisibleValues: "Limpar valores invisíveis",
    // "Limit to one response"
    cookieName: "Nome do cookie (para desativar rode a pesquisa duas vezes localmente)",
    // "Auto-save survey progress on page change"
    partialSendEnabled: "Enviar resultado da pesquisa na página seguinte",
    // "Save the \"Other\" option value as a separate property"
    storeOthersAsComment: "Armazenar 'outros' valores em um campo separado",
    // "Show page titles"
    showPageTitles: "Mostrar título da página",
    // "Show page numbers"
    showPageNumbers: "Mostrar número da página",
    // "\"Previous Page\" button text"
    pagePrevText: "Texto para botão de página anterior",
    // "\"Next Page\" button text"
    pageNextText: "Texto para botão de página seguinte",
    // "\"Complete Survey\" button text"
    completeText: "Texto para botão de completar",
    // "\"Review Answers\" button text"
    previewText: "Pré-visualizar o texto do botão Responder",
    // [Auto-translated] "Show the preview page in navigation"
    showPreviewInNavigation: "Mostrar a página de visualização na navegação",
    // [Auto-translated] "Preview page title in navigation"
    previewNavigationTitle: "Visualizar o título da página na navegação",
    // "\"Edit Answer\" button text"
    editText: "Editar o texto do botão Responder Answer button text",
    // "\"Start Survey\" button text"
    startSurveyText: "Texto para botão de começar",
    // "Show navigation buttons"
    showNavigationButtons: "Mostrar botões de navegação (navegação default)",
    // [Auto-translated] "Navigation buttons alignment"
    navigationButtonsLocation: "Alinhamento dos botões de navegação",
    // "Show the \"Previous Page\" button"
    showPrevButton: "Mostrar botão de voltar (usuário pode retornar para página anterior)",
    // "First page is a start page"
    firstPageIsStartPage: "Primeira página da pesquisa é a página de início.",
    // "Show the \"Thank You\" page"
    showCompletePage: "Mostrar a página de conclusão no final (completedHtml)",
    // "Auto-advance to the next page"
    autoAdvanceEnabled: "Ao responder todas as perguntas, ir automaticamente para a próxima página",
    // [Auto-translated] "Complete the survey automatically"
    autoAdvanceAllowComplete: "Preencha o questionário automaticamente",
    // "Show the progress bar"
    showProgressBar: "Mostrar barra de progresso",
    // [Auto-translated] "Progress bar alignment"
    progressBarLocation: "Alinhamento da barra de progresso",
    // "Question title alignment"
    questionTitleLocation: "Localização do título da pergunta",
    // "Question title width"
    questionTitleWidth: "Largura do título da pergunta",
    // "Required symbol(s)"
    requiredMark: "Símbolo(s) para perguntas obrigatórias",
    // "Question title template, default is: '{no}. {require} {title}'"
    questionTitleTemplate: "Template do título da pergunta, default é: '{no}. {obrigatório} {título}'",
    // "Error message alignment"
    questionErrorLocation: "Localização do erro da pergunta",
    // "Focus first question on a new page"
    autoFocusFirstQuestion: "Focar automaticamente na primeira pergunta ao trocar de página",
    // [Auto-translated] "Enable choice shortcuts"
    choiceShortcutsEnabled: "Ativar atalhos de escolha",
    // [Auto-translated] "Show formatting toolbar"
    toolbarVisibility: "Mostrar barra de formatação",
    // [Auto-translated] "Show keyboard hints"
    showKeyboardHints: "Mostrar dicas do teclado",
    // "Question order"
    questionOrder: "Ordenar elementos na página",
    // "Time limit to complete the survey"
    timeLimit: "Tempo máximo para finalizar pesquisa",
    // "Time limit to complete one page"
    timeLimitPerPage: "Tempo máximo para finalizar página da pesquisa",
    // [Auto-translated] "Use a timer"
    showTimer: "Use um cronômetro",
    // "Timer alignment"
    timerLocation: "Mostrar o painel de cronômetro",
    // "Timer mode"
    timerInfoMode: "Mostrar painel de modo de cronômetro",
    // "Enable entry addition"
    allowAddPanel: "Permitir adicionar painel",
    // "Enable entry removal"
    allowRemovePanel: "Permitir remover painel",
    // "\"Add Entry\" button text"
    addPanelText: "Texto de adicionar painel",
    // "\"Remove Entry\" button text"
    removePanelText: "Texto de remover painel",
    // "Show all elements on one page"
    isSinglePage: "Mostrar todos elementos em uma página",
    // [Auto-translated] "HTML markup"
    html: "Marcação HTML",
    // "Answer"
    setValue: "Responder",
    // "Storage format"
    dataFormat: "Formato de imagem",
    // "Enable row addition"
    allowAddRows: "Permitir adicionar linhas",
    // "Enable row removal"
    allowRemoveRows: "Permitir remover linhas",
    // "Enable row reordering"
    allowRowReorder: "Permitir arrastar e soltar linha",
    // "Does not apply if you specify the exact display area width or height."
    responsiveImageSizeHelp: "Não se aplica se especificar a largura ou altura exata da imagem.",
    // "Minimum display area width"
    minImageWidth: "Largura mínima da imagem",
    // "Maximum display area width"
    maxImageWidth: "Largura máxima da imagem",
    // "Minimum display area height"
    minImageHeight: "Altura mínima da imagem",
    // "Maximum display area height"
    maxImageHeight: "Altura máxima da imagem",
    // "Minimum value"
    minValue: "Valor mínimo",
    // "Maximum value"
    maxValue: "Valor máximo.",
    // [Auto-translated] "Case insensitive"
    caseInsensitive: "Diferencia maiúsculas de minúsculas",
    // "Minimum length (in characters)"
    minLength: "Comprimento mínimo (em caracteres)",
    // "Allow digits"
    allowDigits: "Permitir dígitos",
    // "Minimum count"
    minCount: "Contagem mínima",
    // "Maximum count"
    maxCount: "Contagem máxima",
    // "Regular expression"
    regex: "Expressão regular",
    surveyvalidator: {
      // [Auto-translated] "Notification message for invalid input"
      text: "Mensagem de notificação para entrada inválida",
      // [Auto-translated] "Valid when"
      expression: "Válido quando",
      // [Auto-translated] "Notification type"
      notificationType: "Tipo de notificação",
      // [Auto-translated] "Maximum length (in characters)"
      maxLength: "Comprimento máximo (em caracteres)"
    },
    // "Total row header"
    totalText: "Texto total da linha",
    // "Aggregation method"
    totalType: "Tipo total",
    // "Total value expression"
    totalExpression: "Expressão total",
    // "Total value display format"
    totalDisplayStyle: "Total value display style",
    // "Currency"
    totalCurrency: "Moeda",
    // "Formatted string"
    totalFormat: "String formatada",
    // "Survey logo"
    logo: "Logo (URL ou string codificada em base64)",
    // "Survey layout"
    questionsOnPageMode: "Estrutura de questionário",
    // "Restrict answer length"
    maxTextLength: "Tamanho máximo da resposta (em caracteres)",
    // "Restrict comment length"
    maxCommentLength: "Tamanho máximo do comentário (em caracteres)",
    // [Auto-translated] "Comment area height (in lines)"
    commentAreaRows: "Altura da área de comentário (em linhas)",
    // "Auto-expand text areas"
    autoGrowComment: "Expanda automaticamente a área de comentários, se necessário",
    // [Auto-translated] "Allow users to resize text areas"
    allowResizeComment: "Permitir que os usuários redimensionem áreas de texto",
    // "Update input field values"
    textUpdateMode: "Atualizar valor da pergunta de texto",
    // [Auto-translated] "Input mask type"
    maskType: "Tipo de máscara de entrada",
    // "Set focus on the first invalid answer"
    autoFocusFirstError: "Defina o foco na primeira resposta inválida",
    // "Run validation"
    checkErrorsMode: "Executar validação",
    // [Auto-translated] "Validate empty fields on lost focus"
    validateVisitedEmptyFields: "Validar campos vazios em caso de perda de foco",
    // "Redirect to an external link after submission"
    navigateToUrl: "Navegar para URL",
    // "Dynamic external link"
    navigateToUrlOnCondition: "URL Dinamico",
    // "Markup to show if the user already filled out this survey"
    completedBeforeHtml: "Marcação para mostrar se o utilizador já preencheu este questionário",
    // "\"Thank You\" page markup"
    completedHtml: "Marcação de página completa do questionário",
    // "Dynamic \"Thank You\" page markup"
    completedHtmlOnCondition: "Marcação de página completa de questionário dinâmico",
    // "Markup to show while survey model is loading"
    loadingHtml: "Marcação para mostrar enquanto o modelo de questionário está carregando",
    // "Comment area text"
    commentText: "Texto da área de comentários",
    // "Autocomplete type"
    autocomplete: "Tipo de preenchimento automático",
    // "Label for \"True\""
    labelTrue: "\"Verdadeiro\" rótulo",
    // "Label for \"False\""
    labelFalse: "\"Falso\" rótulo",
    // "Show the Clear button"
    allowClear: "Mostrar o botão Limpar",
    // [Auto-translated] "Search mode"
    searchMode: "Modo de pesquisa",
    // "Display format"
    displayStyle: "Estilo de exibição de valor",
    // "Formatted string"
    format: "String formatada",
    // "Maximum fractional digits"
    maximumFractionDigits: "Máximo de dígitos fracionários",
    // "Minimum fractional digits"
    minimumFractionDigits: "Mínimo de dígitos fracionários",
    // [Auto-translated] "Display grouping separators"
    useGrouping: "Separadores de agrupamento de exibição",
    // "Enable multiple file upload"
    allowMultiple: "Permitir vários arquivos",
    // "Preview uploaded images"
    allowImagesPreview: "Pré-visualizar imagens",
    // [Auto-translated] "Accepted file categories"
    acceptedCategories: "Categorias de arquivos aceitas",
    // [Auto-translated] "Additional file extensions"
    acceptedTypes: "Extensões adicionais de arquivo",
    // "Wait for upload to complete"
    waitForUpload: "Aguarde a conclusão do upload",
    // "Row details alignment"
    detailPanelMode: "Localização do painel de detalhes",
    // "Minimum row count"
    minRowCount: "Contagem mínima de linhas",
    // "Maximum row count"
    maxRowCount: "Contagem máxima de linhas",
    // [Auto-translated] "Row count expression"
    rowCountExpression: "Expressão de contagem de linhas",
    // "Confirm row removal"
    confirmDelete: "Confirme a eliminação da linha",
    // "Confirmation message"
    confirmDeleteText: "Mensagem de confirmação",
    // "Initial number of entries"
    panelCount: "Contagem inicial do painel",
    // "Minimum number of entries"
    minPanelCount: "Contagem mínima de painéis",
    // "Maximum number of entries"
    maxPanelCount: "Contagem máxima de painéis",
    // [Auto-translated] "Entry count expression"
    panelCountExpression: "Expressão de contagem de entradas",
    // "Initial entry state"
    panelsState: "Estado de expansão do painel interno",
    // "\"Previous Entry\" button text"
    prevPanelText: "Dica de ferramenta do botão do painel anterior",
    // "\"Next Entry\" button text"
    nextPanelText: "Dica de ferramenta do botão do painel seguinte",
    // "\"Remove Entry\" button alignment"
    removePanelButtonLocation: "Remover localização do botão do painel",
    // "Hide the question if it has no rows"
    hideIfRowsEmpty: "Oculte a pergunta se não houver linhas",
    // "Hide columns if there are no rows"
    hideColumnsIfEmpty: "Ocultar colunas se não houver linhas",
    // "Custom rating values"
    rateValues: "Valores de taxa personalizados",
    // [Auto-translated] "Rating count"
    rateCount: "Contagem de classificação",
    // [Auto-translated] "Rating configuration"
    autoGenerate: "Configuração de classificação",
    slider: {
      // [Auto-translated] "Min value"
      min: "Valor mínimo",
      // [Auto-translated] "Max value"
      max: "Valor máximo",
      // [Auto-translated] "Step value"
      step: "Valor da etapa",
      // [Auto-translated] "Show scale labels"
      showLabels: "Mostrar rótulos de escala",
      // [Auto-translated] "Show tooltips"
      tooltipVisibility: "Mostrar dicas de ferramentas",
      // [Auto-translated] "Allow thumb crossing"
      allowSwap: "Permitir o cruzamento do polegar",
      // [Auto-translated] "Number of auto-generated labels"
      labelCount: "Número de rótulos gerados automaticamente",
      // [Auto-translated] "Min value expression"
      minValueExpression: "Expressão de valor mínimo",
      // [Auto-translated] "Max value expression"
      maxValueExpression: "Expressão de valor máximo",
      // [Auto-translated] "Scale labels configuration"
      autoGenerate: "Configuração de rótulos de escala",
      // [Auto-translated] "Slider type"
      sliderType: "Tipo de controle deslizante",
      // [Auto-translated] "Min range length"
      minRangeLength: "Comprimento mínimo da faixa",
      // [Auto-translated] "Max range length"
      maxRangeLength: "Comprimento máximo da faixa",
      // [Auto-translated] "Custom labels"
      customLabels: "Rótulos personalizados",
      // [Auto-translated] "Label format"
      labelFormat: "Formato do rótulo",
      // [Auto-translated] "Tooltip format"
      tooltipFormat: "Formato da dica de ferramenta"
    },
    imagemap: {
      // [Auto-translated] "Image URL"
      imageLink: "URL da imagem",
      // [Auto-translated] "Areas"
      areas: "Áreas",
      // [Auto-translated] "Allow multiple selections"
      multiSelect: "Permitir múltiplas seleções",
      // [Auto-translated] "Value property name"
      valuePropertyName: "Valor nome da propriedade",
      // [Auto-translated] "Shape"
      shape: "Formato",
      // [Auto-translated] "Idle fill color"
      idleFillColor: "Cor de preenchimento em repouso",
      // [Auto-translated] "Idle stroke color"
      idleStrokeColor: "Cor do curso de marcha lenta",
      // [Auto-translated] "Idle stroke width"
      idleStrokeWidth: "Largura do curso de marcha lenta",
      // [Auto-translated] "Hover fill color"
      hoverFillColor: "Cor de preenchimento com o botão de suspensão",
      // [Auto-translated] "Hover stroke color"
      hoverStrokeColor: "Cor do traço suspensório",
      // [Auto-translated] "Hover stroke width"
      hoverStrokeWidth: "Largura do traço de pairação",
      // [Auto-translated] "Selected fill color"
      selectedFillColor: "Cor de preenchimento selecionada",
      // [Auto-translated] "Selected stroke color"
      selectedStrokeColor: "Cor selecionada do traço",
      // [Auto-translated] "Selected stroke width"
      selectedStrokeWidth: "Largura de traço selecionada",
      // [Auto-translated] "Maximum selected areas"
      maxSelectedAreas: "Áreas selecionadas no máximo",
      // [Auto-translated] "Minimum selected areas"
      minSelectedAreas: "Áreas mínimas selecionadas"
    },
    imagemaparea: {
      // [Auto-translated] "Value"
      value: "Valor",
      // [Auto-translated] "Shape"
      shape: "Formato",
      // [Auto-translated] "Coordinates"
      coords: "Coordenadas",
      // [Auto-translated] "Idle fill color"
      idleFillColor: "Cor de preenchimento em repouso",
      // [Auto-translated] "Idle stroke color"
      idleStrokeColor: "Cor do curso de marcha lenta",
      // [Auto-translated] "Idle stroke width"
      idleStrokeWidth: "Largura do curso de marcha lenta",
      // [Auto-translated] "Hover fill color"
      hoverFillColor: "Cor de preenchimento com o botão de suspensão",
      // [Auto-translated] "Hover stroke color"
      hoverStrokeColor: "Cor do traço suspensório",
      // [Auto-translated] "Hover stroke width"
      hoverStrokeWidth: "Largura do traço de pairação",
      // [Auto-translated] "Selected fill color"
      selectedFillColor: "Cor de preenchimento selecionada",
      // [Auto-translated] "Selected stroke color"
      selectedStrokeColor: "Cor selecionada do traço",
      // [Auto-translated] "Selected stroke width"
      selectedStrokeWidth: "Largura de traço selecionada"
    },
    file: {
      // [Auto-translated] "Image height"
      imageHeight: "Altura da imagem",
      // [Auto-translated] "Image width"
      imageWidth: "Largura da imagem",
      // [Auto-translated] "Confirm file deletion"
      confirmDelete: "Confirmar exclusão de arquivo"
    },
    // "Hide the question if it has no choices"
    hideIfChoicesEmpty: "Oculte a pergunta se ela não contiver opções",
    // "Minimum width"
    minWidth: "Largura mínima (em valores aceitos pelo CSS)",
    // "Maximum width"
    maxWidth: "Largura máxima (em valores aceitos pelo CSS)",
    // "Width"
    width: "Largura (em valores aceitos pelo CSS)",
    // "Show column headers"
    showHeader: "Mostrar cabeçalhos de coluna",
    // "Show horizontal scrollbar"
    horizontalScroll: "Mostrar barra de scroll horizontal",
    // "Minimum column width"
    columnMinWidth: "Largura mínima da coluna (em valores aceitos pelo CSS)",
    // "Row header width"
    rowTitleWidth: "Largura do cabeçalho da linha (em valores aceitos por CSS)",
    // "Value to store when \"True\" is selected"
    valueTrue: "\"Verdadeiro\" valor",
    // "Value to store when \"False\" is selected"
    valueFalse: "\"Falso\" valor",
    // "\"Value is below minimum\" error message"
    minErrorText: "\"O valor está abaixo do mínimo\" mensagem de erro",
    // "\"Value exceeds maximum\" error message"
    maxErrorText: "\"O valor excede o máximo\" mensagem de erro",
    // [Auto-translated] "\"Value does not match step size\" error message"
    stepErrorText: "Mensagem de erro \"O valor não corresponde ao tamanho do passo\"",
    // "\"Empty comment\" error message"
    otherErrorText: "\"Comentário vazio\" mensagem de erro",
    // "Error message for duplicate responses"
    keyDuplicationError: "\"Valor de chave não exclusivo\" mensagem de erro",
    // [Auto-translated] "Minimum choices to select"
    minSelectedChoices: "Opções mínimas para selecionar",
    // "Maximum choices to select"
    maxSelectedChoices: "Máximo de escolhas selecionadas",
    // "Logo width"
    logoWidth: "Largura do logotipo (em valores aceitos pelo CSS)",
    // "Logo height"
    logoHeight: "Altura do logotipo (em valores aceitos pelo CSS)",
    // "Read-only"
    readOnly: "Apenas para leitura",
    // [Auto-translated] "Read-only mode"
    readOnlyMode: "Modo somente leitura",
    // "Disable the read-only mode if"
    enableIf: "Editável se",
    // "\"No rows\" message"
    noRowsText: "\"Sem linhas\" mensagem",
    // "Separate special choices"
    separateSpecialChoices: "Escolhas especiais separadas (Nenhuma, Outra, Selecionar Tudo)",
    // "Copy choices from the following question"
    choicesFromQuestion: "Copie as opções da seguinte pergunta",
    // "Which choice options to copy"
    choicesFromQuestionMode: "Quais as opções pretendem copiar?",
    // [Auto-translated] "Use values from the following matrix column or panel question as choice IDs"
    choiceValuesFromQuestion: "Use valores da seguinte coluna de matriz ou pergunta de painel como IDs de escolha",
    // [Auto-translated] "Use values from the following matrix column or panel question as choice texts"
    choiceTextsFromQuestion: "Use valores da seguinte coluna de matriz ou pergunta de painel como textos de escolha",
    // [Auto-translated] "Display page titles in the progress bar"
    progressBarShowPageTitles: "Exibir títulos de página na barra de progresso",
    // [Auto-translated] "Display navigation text in the progress bar"
    progressBarShowNavigationText: "Exibir o texto da navegação na barra de progresso",
    // [Auto-translated] "Navigation text alignment"
    progressBarNavigationTextLocation: "Alinhamento do texto de navegação",
    // [Auto-translated] "Display page numbers in the progress bar"
    progressBarShowPageNumbers: "Exibir números de página na barra de progresso",
    // "Add a comment box"
    showCommentArea: "Mostrar a área de comentários",
    // "Placeholder text for the comment box"
    commentPlaceholder: "Espaço reservado para área de comentários",
    // "Show the labels as extreme values"
    displayRateDescriptionsAsExtremeItems: "Exibir descrições de taxa como valores extremos",
    // "Row order"
    rowOrder: "Ordem das linhas",
    // "Nested column count"
    columnColCount: "Contagem de colunas aninhadas",
    // "Correct Answer"
    correctAnswer: "Resposta correta",
    // "Default Values"
    defaultPanelValue: "Valores pré-definidos",
    // "Cell Texts"
    cells: "Textos de Célula",
    // [Auto-translated] "Select a file or paste a file link..."
    fileInputPlaceholder: "Selecione um arquivo ou cole um link de arquivo...",
    // "Prevent duplicate responses in the following column"
    keyName: "Coluna chave",
    itemvalue: {
      // [Auto-translated] "Make the option visible if"
      visibleIf: "Torne a opção visível se",
      // [Auto-translated] "Make the option selectable if"
      enableIf: "Torne a opção selecionável se"
    },
    "itemvalue@rows": {
      // [Auto-translated] "Make the row visible if"
      visibleIf: "Tornar a linha visível se",
      // [Auto-translated] "Make the row editable if"
      enableIf: "Tornar a linha editável se"
    },
    imageitemvalue: {
      // "Alt text"
      text: "Texto alternativo"
    },
    // "Logo alignment"
    logoPosition: "Posição do logo",
    // [Auto-translated] "Preview mode"
    previewMode: "Modo de visualização",
    // [Auto-translated] "Enable grid layout"
    gridLayoutEnabled: "Ativar layout de grade",
    // [Auto-translated] "Grid columns"
    gridLayoutColumns: "Colunas de grade",
    // [Auto-translated] "Mask settings"
    maskSettings: "Configurações de máscara",
    // [Auto-translated] "Row details error message alignment"
    detailErrorLocation: "Detalhes da linha Alinhamento da mensagem de erro",
    // Creator tabs
    tabs: {
      // "General"
      general: "Geral",
      // "HTML Editor"
      html: "Editor Html",
      // "Columns"
      columns: "Colunas",
      // "Rows"
      rows: "Linhas",
      // [Auto-translated] "Entries"
      entries: "Inscrições",
      // "Choice Options"
      choices: "Opções",
      // "Items"
      items: "Itens",
      // "Visible If"
      visibleIf: "Visível se",
      // "Editable If"
      enableIf: "Habilitar se",
      // "Required If"
      requiredIf: "Obrigatório se",
      // "Rating Values"
      rateValues: "Valores de qualificação",
      // [Auto-translated] "Slider Settings"
      sliderSettings: "Configurações do controle deslizante",
      // [Auto-translated] "Filter Settings"
      filterSettings: "Configurações de Filtro",
      // [Auto-translated] "Filter Presets"
      filterPresets: "Predefinições de Filtro",
      // "Choices from a Web Service"
      choicesByUrl: "Opções com origem na Web",
      // "Numbering"
      numbering: "Numeração",
      // "Validators"
      validators: "Validadores",
      // "Navigation"
      navigation: "Navegação",
      // "Question Settings"
      question: "Pergunta",
      // "Pages"
      pages: "Páginas",
      // [Auto-translated] "Regional Formats"
      regionalFormat: "Formatos regionais",
      // "Quiz Mode"
      timer: "Cronômetro/Quiz",
      // "Calculated Values"
      calculatedValues: "Valores Calculados",
      // [Auto-translated] "Triggers"
      triggers: "Gatilhos",
      // "Title template"
      templateTitle: "Título do template",
      // "Totals"
      totals: "Totais",
      // "Conditions"
      logic: "Lógica",
      // [Auto-translated] "Input Mask Settings"
      mask: "Configurações da máscara de entrada",
      layout: {
        // [Auto-translated] "Panel Layout"
        panel: "Layout do painel",
        // [Auto-translated] "Layout"
        question: "Layout",
        // [Auto-translated] "Layout"
        base: "Layout"
      },
      // [Auto-translated] "Data"
      data: "Dados",
      // "Validation"
      validation: "Validação",
      // "Individual Cell Texts"
      cells: "Texto de Células",
      // "\"Thank You\" Page"
      showOnCompleted: "Questionário Completo",
      // "Logo in the Survey Header"
      logo: "Logo no Título de Questionário",
      // "Expression"
      expression: "Expressão",
      // [Auto-translated] "Question Settings"
      questionSettings: "Configurações da pergunta",
      // "Header"
      header: "Cabeçalho",
      // "Background"
      background: "Fundo",
      // "Appearance"
      appearance: "Aparência",
      // [Auto-translated] "Accent colors"
      accentColors: "Cores de destaque",
      // [Auto-translated] "Surface background"
      surfaceBackground: "Fundo da superfície",
      // [Auto-translated] "Scaling"
      scaling: "Escala",
      // "Others"
      others: "Outros"
    },
    // "Items"
    items: "Itens",
    // "Make choices visible if"
    choicesVisibleIf: "Escolhas estão visiveis se",
    // "Make choices selectable if"
    choicesEnableIf: "Escolhas são selecionáveis se",
    // "Increase the inner indent"
    innerIndent: "Adicionar recuos internos",
    // [Auto-translated] "Use answers from the last entry as default"
    copyDefaultValueFromLastEntry: "Usar respostas da última entrada como padrão",
    // "Type expression here..."
    emptyExpressionPlaceHolder: "Escreva a expressão aqui...",
    // "Clear hidden question values"
    clearIfInvisible: "Limpe o valor se a questão for escondida",
    // "Store values in the following property"
    valuePropertyName: "Nome da propriedade do valor",
    // "Enable search-as-you-type"
    searchEnabled: "Ativar pesquisa",
    // "Hide selected items"
    hideSelectedItems: "Escolher os itens selecionados",
    // [Auto-translated] "Collapse the dropdown upon selection"
    closeOnSelect: "Recolher o menu suspenso após a seleção",
    // "Vertical alignment within cells"
    verticalAlign: "Alinhamento vertical",
    // "Alternate row colors"
    alternateRows: "Linhas alternativas",
    // "Make columns visible if"
    columnsVisibleIf: "Colunas estão visíveis se",
    // "Make rows visible if"
    rowsVisibleIf: "As linhas são visíveis se",
    // "Placeholder text for the comment box"
    otherPlaceholder: "Espaço reservado para área de comentários",
    // [Auto-translated] "Placeholder text for Local file"
    filePlaceholder: "Texto de espaço reservado para arquivo local",
    // [Auto-translated] "Placeholder text for Camera"
    photoPlaceholder: "Texto de espaço reservado para câmera",
    // [Auto-translated] "Placeholder text for Local file or Camera"
    fileOrPhotoPlaceholder: "Texto de espaço reservado para arquivo local ou câmera",
    // [Auto-translated] "Rating icon"
    rateType: "Ícone de classificação",
    // [Auto-translated] "Ex.: https://api.example.com/books"
    url_placeholder: "Ex.: https://api.example.com/books",
    // [Auto-translated] "Ex.: categories.fiction"
    path_placeholder: "Ex.: categorias.ficção",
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
      // [Auto-translated] "Theme"
      themeName: "Tema",
      // [Auto-translated] "Question appearance"
      isPanelless: "Aparência da pergunta",
      // [Auto-translated] "Background and corner radius"
      editorPanel: "Plano de fundo e raio do canto",
      // [Auto-translated] "Background and corner radius"
      questionPanel: "Plano de fundo e raio do canto",
      // [Auto-translated] "Accent color"
      primaryColor: "Cor de destaque",
      // [Auto-translated] "Panel and question box opacity"
      panelBackgroundTransparency: "Opacidade do painel e da caixa de perguntas",
      // [Auto-translated] "Input element opacity"
      questionBackgroundTransparency: "Opacidade do elemento de entrada",
      // [Auto-translated] "Survey font size"
      fontSize: "Tamanho da fonte da pesquisa",
      // [Auto-translated] "Survey scale factor"
      scale: "Fator de escala da pesquisa",
      // [Auto-translated] "Corner radius"
      cornerRadius: "Raio de canto",
      // [Auto-translated] "Advanced mode"
      advancedMode: "Modo avançado",
      // [Auto-translated] "Title font"
      pageTitle: "Fonte do título",
      // [Auto-translated] "Description font"
      pageDescription: "Fonte da descrição",
      // [Auto-translated] "Title font"
      questionTitle: "Fonte do título",
      // [Auto-translated] "Description font"
      questionDescription: "Fonte da descrição",
      // [Auto-translated] "Font"
      inputContent: "Fonte",
      // [Auto-translated] "Opacity"
      backgroundOpacity: "Opacidade", // Auto-generated string
      // [Auto-translated] "Survey font family"
      "--sjs2-typography-font-family-text": "Família de fontes de levantamento",
      // [Auto-translated] "Background color"
      "--sjs2-color-utility-surface-survey": "Cor de fundo",
      // [Auto-translated] "Accent background colors"
      "--sjs2-color-project-brand-600": "Cores de fundo de destaque",
      // [Auto-translated] "Accent foreground colors"
      "--sjs2-color-fg-brand-on-primary": "Cores de destaque em primeiro plano",
      // [Auto-translated] "Error message colors"
      "--sjs2-color-bg-alert-primary": "Cores da mensagem de erro",
      // [Auto-translated] "Shadow effects"
      "--sjs2-border-effect-surface-default": "Efeitos de sombra",
      // [Auto-translated] "Shadow effects"
      "--sjs2-border-effect-component-formbox-default": "Efeitos de sombra",
      // [Auto-translated] "Colors"
      "--sjs2-color-component-input-default-line": "Cores"
    },
    "header@header": {
      // [Auto-translated] "View"
      headerView: "Vista",
      // [Auto-translated] "Logo alignment"
      logoPosition: "Alinhamento do logotipo",
      // [Auto-translated] "Survey title font"
      surveyTitle: "Fonte do título do questionário",
      // [Auto-translated] "Survey description font"
      surveyDescription: "Fonte da descrição da pesquisa",
      // [Auto-translated] "Survey title font"
      headerTitle: "Fonte do título do questionário",
      // [Auto-translated] "Survey description font"
      headerDescription: "Fonte da descrição da pesquisa",
      // [Auto-translated] "Content area width"
      inheritWidthFrom: "Largura da área de conteúdo",
      // [Auto-translated] "Text width"
      textAreaWidth: "Largura do texto",
      // [Auto-translated] "Background color"
      backgroundColorSwitch: "Cor de fundo",
      // [Auto-translated] "Background image"
      backgroundImage: "Imagem de fundo",
      // [Auto-translated] "Opacity"
      backgroundImageOpacity: "Opacidade",
      // [Auto-translated] "Overlap"
      overlapEnabled: "Sobrepor",
      // [Auto-translated] "Logo alignment"
      logoPositionX: "Alinhamento do logotipo",
      // [Auto-translated] "Survey title alignment"
      titlePositionX: "Alinhamento do título da pesquisa",
      // [Auto-translated] "Survey description alignment"
      descriptionPositionX: "Alinhamento da descrição da pesquisa"
    }
  },
  // Property values
  pv: {
    // "true"
    "true": "verdadeiro",
    // "false"
    "false": "falso",
    // [Auto-translated] "Local file"
    file: "Arquivo local",
    // [Auto-translated] "Camera"
    camera: "Câmera",
    // [Auto-translated] "Local file or Camera"
    "file-camera": "Arquivo local ou câmera",
    // "Inherit"
    inherit: "herdar",
    // "Inherit"
    default: "padrão",
    // "Initial"
    initial: "inicial",
    // "Random"
    random: "aleatório",
    // "Collapsed"
    collapsed: "colapsado",
    // "Expanded"
    expanded: "expandido",
    // "None"
    none: "nenhum",
    // "Ascending"
    asc: "ascendente",
    // "Descending"
    desc: "descendente",
    // [Auto-translated] "Selected"
    selected: "Selecionado",
    // [Auto-translated] "Unselected"
    unselected: "Desmarcado",
    // [Auto-translated] "decimal"
    decimal: "Decimal",
    // "currency"
    currency: "moeda",
    // "percent"
    percent: "percentagem",
    // "First panel is expanded"
    firstExpanded: "primeiro expandido",
    // "Hide question numbers"
    off: "desligado",
    // "List"
    list: "lista",
    // [Auto-translated] "Carousel"
    carousel: "Carrossel",
    // [Auto-translated] "Tabs"
    tab: "Guias",
    // "Horizontal"
    horizontal: "horizontal",
    // "Vertical"
    vertical: "vertical",
    // "Top"
    top: "superior",
    // "Bottom"
    bottom: "inferior",
    // "Top and bottom"
    topBottom: "superior and bottom",
    // "Left"
    left: "esquerda",
    // "Right"
    right: "direita",
    // [Auto-translated] "Center"
    center: "Centro",
    // [Auto-translated] "Left and right"
    leftRight: "Esquerda e direita",
    // [Auto-translated] "Middle"
    middle: "Meio",
    // "color"
    color: "cor",
    // "date"
    date: "data",
    // "datetime"
    datetime: "data hora",
    // "datetime-local"
    "datetime-local": "data hora-local",
    // "email"
    email: "e-mail",
    // "month"
    month: "mês",
    // "number"
    number: "número",
    // [Auto-translated] "password"
    password: "senha",
    // "range"
    range: "intervalo",
    // [Auto-translated] "tel"
    tel: "tel",
    // "text"
    text: "texto",
    // "time"
    time: "tempo",
    // [Auto-translated] "url"
    url: "URL",
    // "week"
    week: "semana",
    // "Hidden"
    hidden: "oculto",
    // [Auto-translated] "Contain"
    contain: "Conter",
    // [Auto-translated] "Cover"
    cover: "Cobrir",
    // [Auto-translated] "Fill"
    fill: "Encher",
    // [Auto-translated] "Next"
    next: "Próximo",
    // [Auto-translated] "Last"
    last: "Último",
    // "Upon survey completion"
    onComplete: "ao completar",
    // "When question gets hidden"
    onHidden: "ao ocultar",
    // "When question or its panel/page gets hidden"
    onHiddenContainer: "Quando a pergunta ou seu painel/página fica oculto",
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
      readonly: "Somente leitura",
      // [Auto-translated] "View"
      view: "Visão"
    },
    // [Auto-translated] "Radio buttons"
    radio: "Botões de rádio",
    inputType: {
      // [Auto-translated] "Color"
      color: "Cor",
      // [Auto-translated] "Date"
      date: "Data",
      // [Auto-translated] "Date and Time"
      "datetime-local": "Data e Hora",
      // [Auto-translated] "Email"
      email: "Email",
      // [Auto-translated] "Month"
      month: "Mês",
      // [Auto-translated] "Number"
      number: "Número",
      // [Auto-translated] "Password"
      password: "Senha",
      // [Auto-translated] "Range"
      range: "Gama",
      // [Auto-translated] "Phone Number"
      tel: "Número de telefone",
      // [Auto-translated] "Text"
      text: "Texto",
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
      always: "Sempre",
      // [Auto-translated] "Never"
      never: "Nunca"
    },
    notificationType: {
      // [Auto-translated] "Error"
      error: "Erro",
      // [Auto-translated] "Warning"
      warning: "Aviso",
      // [Auto-translated] "Informational"
      info: "Informativo"
    },
    cameraFacingMode: {
      // [Auto-translated] "Front"
      user: "Frente",
      // [Auto-translated] "Rear"
      environment: "Traseira"
    },
    acceptedCategories: {
      // [Auto-translated] "Images"
      image: "Imagens",
      // [Auto-translated] "Videos"
      video: "Vídeos",
      // [Auto-translated] "Audio"
      audio: "Áudio",
      // [Auto-translated] "Documents"
      document: "Documentos",
      // [Auto-translated] "Archives"
      archive: "Arquivos",
      // [Auto-translated] "Custom"
      custom: "Costume"
    },
    autocomplete: {
      // [Auto-translated] "Full Name"
      name: "Nome completo",
      // [Auto-translated] "Prefix"
      "honorific-prefix": "Prefixo",
      // [Auto-translated] "First Name"
      "given-name": "Nome próprio",
      // [Auto-translated] "Middle Name"
      "additional-name": "Nome do meio",
      // [Auto-translated] "Last Name"
      "family-name": "Apelido",
      // [Auto-translated] "Suffix"
      "honorific-suffix": "Sufixo",
      // [Auto-translated] "Nickname"
      nickname: "Apelido",
      // [Auto-translated] "Job Title"
      "organization-title": "Cargo",
      // [Auto-translated] "User Name"
      username: "Nome de usuário",
      // [Auto-translated] "New Password"
      "new-password": "Nova senha",
      // [Auto-translated] "Current Password"
      "current-password": "Senha atual",
      // [Auto-translated] "Organization Name"
      organization: "Nome da organização",
      // [Auto-translated] "Full Street Address"
      "street-address": "Endereço completo",
      // [Auto-translated] "Address Line 1"
      "address-line1": "Linha de endereço 1",
      // [Auto-translated] "Address Line 2"
      "address-line2": "Linha de endereço 2",
      // [Auto-translated] "Address Line 3"
      "address-line3": "Linha de endereço 3",
      // [Auto-translated] "Level 4 Address"
      "address-level4": "Endereço de nível 4",
      // [Auto-translated] "Level 3 Address"
      "address-level3": "Endereço de Nível 3",
      // [Auto-translated] "Level 2 Address"
      "address-level2": "Endereço de Nível 2",
      // [Auto-translated] "Level 1 Address"
      "address-level1": "Endereço de Nível 1",
      // [Auto-translated] "Country Code"
      country: "Código do país",
      // [Auto-translated] "Country Name"
      "country-name": "Nome do país",
      // [Auto-translated] "Postal Code"
      "postal-code": "Código postal",
      // [Auto-translated] "Cardholder Name"
      "cc-name": "Nome do titular do cartão",
      // [Auto-translated] "Cardholder First Name"
      "cc-given-name": "Nome do titular do cartão",
      // [Auto-translated] "Cardholder Middle Name"
      "cc-additional-name": "Nome do meio do titular do cartão",
      // [Auto-translated] "Cardholder Last Name"
      "cc-family-name": "Sobrenome do titular do cartão",
      // [Auto-translated] "Credit Card Number"
      "cc-number": "Número do cartão de crédito",
      // [Auto-translated] "Expiration Date"
      "cc-exp": "Data de validade",
      // [Auto-translated] "Expiration Month"
      "cc-exp-month": "Mês de Expiração",
      // [Auto-translated] "Expiration Year"
      "cc-exp-year": "Ano de validade",
      // [Auto-translated] "Card Security Code"
      "cc-csc": "Código de segurança do cartão",
      // [Auto-translated] "Credit Card Type"
      "cc-type": "Tipo de cartão de crédito",
      // [Auto-translated] "Transaction Currency"
      "transaction-currency": "Moeda da transação",
      // [Auto-translated] "Transaction Amount"
      "transaction-amount": "Valor da transação",
      // [Auto-translated] "Preferred Language"
      language: "Idioma preferido",
      // [Auto-translated] "Birthday"
      bday: "Aniversário",
      // [Auto-translated] "Birthday Day"
      "bday-day": "Dia de aniversário",
      // [Auto-translated] "Birthday Month"
      "bday-month": "Mês de aniversário",
      // [Auto-translated] "Birthday Year"
      "bday-year": "Ano de aniversário",
      // [Auto-translated] "Gender"
      sex: "Gênero",
      // [Auto-translated] "Website URL"
      url: "URL do site",
      // [Auto-translated] "Profile Photo"
      photo: "Foto do perfil",
      // [Auto-translated] "Telephone Number"
      tel: "Número telefônico",
      // [Auto-translated] "Country Code for Phone"
      "tel-country-code": "Código do país para telefone",
      // [Auto-translated] "National Telephone Number"
      "tel-national": "Número de telefone nacional",
      // [Auto-translated] "Area Code"
      "tel-area-code": "Código de área",
      // [Auto-translated] "Local Phone Number"
      "tel-local": "Número de telefone local",
      // [Auto-translated] "Local Phone Prefix"
      "tel-local-prefix": "Prefixo de telefone local",
      // [Auto-translated] "Local Phone Suffix"
      "tel-local-suffix": "Sufixo de telefone local",
      // [Auto-translated] "Phone Extension"
      "tel-extension": "Ramal telefônico",
      // [Auto-translated] "Email Address"
      email: "Endereço eletrônico",
      // [Auto-translated] "Instant Messaging Protocol"
      impp: "Protocolo de mensagens instantâneas"
    },
    maskType: {
      // [Auto-translated] "None"
      none: "Nenhum",
      // [Auto-translated] "Pattern"
      pattern: "Padrão",
      // [Auto-translated] "Numeric"
      numeric: "Numérico",
      // [Auto-translated] "Date and Time"
      datetime: "Data e hora",
      // [Auto-translated] "Currency"
      currency: "Moeda"
    },
    inputTextAlignment: {
      // [Auto-translated] "Auto"
      auto: "Automático",
      // [Auto-translated] "Left"
      left: "Esquerda",
      // [Auto-translated] "Right"
      right: "Certo"
    },
    // "All"
    all: "todos",
    // "Page"
    page: "página",
    // "Survey"
    survey: "pesquisa",
    // "When switching to the next page"
    onNextPage: "na página seguinte",
    // "After an answer is changed"
    onValueChanged: "ao mudar valor",
    questionsOnPageMode: {
      // [Auto-translated] "Original structure"
      standard: "Estrutura original",
      // [Auto-translated] "Show all questions on one page"
      singlePage: "Mostrar todas as perguntas em uma página",
      // [Auto-translated] "Show single question per page"
      questionPerPage: "Mostrar uma única pergunta por página",
      // [Auto-translated] "Show single input field per page"
      inputPerPage: "Mostrar campo de entrada único por página"
    },
    // [Auto-translated] "Show all questions"
    allQuestions: "Mostrar todas as perguntas",
    // [Auto-translated] "Show answered questions only"
    answeredQuestions: "Mostrar apenas perguntas respondidas",
    // "Completed pages"
    pages: "Páginas completas",
    // "Answered questions"
    questions: "Questões respondidas",
    // "Answered required questions"
    requiredQuestions: "Perguntas obrigatórias respondidas",
    // "Valid answers"
    correctQuestions: "Respostas válidas",
    // "Completed pages (button UI)"
    buttons: "Páginas concluídas (interface do botão)",
    // "Under the input field"
    underInput: "Sob a entrada",
    // "Under the question title"
    underTitle: "Sob o título",
    // "On lost focus"
    onBlur: "Em desfoque",
    // "While typing"
    onTyping: "Enquanto digita",
    // "Under the row"
    underRow: "Sob a linha",
    // "Under the row, display one section only"
    underRowSingle: "Sob a linha, apenas um painel é visível",
    // "Auto"
    auto: "Automático",
    // [Auto-translated] "Always"
    always: "Sempre",
    timerInfoMode: {
      // "Both"
      combined: "Ambos"
    },
    addRowButtonLocation: {
      // "Based on matrix layout"
      default: "Depende do layout da matriz"
    },
    panelsState: {
      // "Locked"
      default: "Os utilizadores não podem expandir ou recolher painéis",
      // "Collapse all"
      collapsed: "Todos os painéis estão recolhidos",
      // "Expand all"
      expanded: "Todos os painéis estão espandidos",
      // [Auto-translated] "First expanded"
      firstExpanded: "Primeiro expandido"
    },
    widthMode: {
      // "Static"
      static: "Estático",
      // "Responsive"
      responsive: "Responsivo"
    },
    contentMode: {
      // "Image"
      image: "Imagem",
      // [Auto-translated] "Video"
      video: "Vídeo",
      // [Auto-translated] "YouTube"
      youtube: "YouTube"
    },
    displayMode: {
      // "Buttons"
      buttons: "Botões",
      // "Dropdown"
      dropdown: "Suspenso",
      // [Auto-translated] "Segmented toggle"
      segmented: "Alavanca segmentada",
      // [Auto-translated] "Radio buttons"
      radio: "Botões de rádio",
      // [Auto-translated] "Checkbox"
      checkbox: "Caixa de seleção",
      // [Auto-translated] "Switch"
      switch: "Troca",
      // [Auto-translated] "Custom"
      custom: "Costume"
    },
    rateColorMode: {
      // [Auto-translated] "Default"
      default: "Inadimplência",
      // [Auto-translated] "Scale"
      scale: "Escala"
    },
    scaleColorMode: {
      // [Auto-translated] "Monochrome"
      monochrome: "Monocromático",
      // [Auto-translated] "Colored"
      colored: "Colorido"
    },
    autoGenerate: {
      // [Auto-translated] "Auto-generate"
      "true": "Geração automática",
      // [Auto-translated] "Manual"
      "false": "Manual"
    },
    rateType: {
      // [Auto-translated] "Labels"
      labels: "Rótulos",
      // [Auto-translated] "Stars"
      stars: "Estrelas",
      // [Auto-translated] "Smileys"
      smileys: "Smileys"
    },
    state: {
      // [Auto-translated] "Locked"
      default: "Trancado"
    },
    showQuestionNumbers: {
      // [Auto-translated] "Auto-numbering"
      default: "Numeração automática",
      // [Auto-translated] "Auto-numbering"
      on: "Numeração automática",
      // [Auto-translated] "Reset on each page"
      onPage: "Redefinir em cada página",
      // [Auto-translated] "Reset on each panel"
      onpanel: "Redefinir em cada painel",
      // [Auto-translated] "Recursive numbering"
      recursive: "Numeração recursiva",
      // [Auto-translated] "No numbering"
      off: "Sem numeração"
    },
    descriptionLocation: {
      // [Auto-translated] "Under the question title"
      underTitle: "Sob o título da pergunta",
      // [Auto-translated] "Under the input field"
      underInput: "No campo de entrada"
    },
    selectToRankAreasLayout: {
      // [Auto-translated] "Next to choices"
      horizontal: "Ao lado das opções",
      // [Auto-translated] "Above choices"
      vertical: "Acima das escolhas"
    },
    displayStyle: {
      // [Auto-translated] "Decimal"
      decimal: "Decimal",
      // [Auto-translated] "Currency"
      currency: "Moeda",
      // [Auto-translated] "Percentage"
      percent: "Porcentagem",
      // [Auto-translated] "Date"
      date: "Data"
    },
    totalDisplayStyle: {
      // [Auto-translated] "Decimal"
      decimal: "Decimal",
      // [Auto-translated] "Currency"
      currency: "Moeda",
      // [Auto-translated] "Percentage"
      percent: "Porcentagem",
      // [Auto-translated] "Date"
      date: "Data"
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
      top: "Início",
      // [Auto-translated] "Bottom"
      bottom: "Fundo",
      // [Auto-translated] "Top and bottom"
      topbottom: "Superior e inferior",
      // [Auto-translated] "Above the header"
      aboveheader: "Acima do cabeçalho",
      // [Auto-translated] "Below the header"
      belowheader: "Abaixo do cabeçalho",
      // [Auto-translated] "Hidden"
      off: "Escondido"
    },
    progressBarNavigationTextLocation: {
      // [Auto-translated] "Inline"
      inline: "Inline"
    },
    // [Auto-translated] "Sum"
    sum: "Soma",
    // [Auto-translated] "Count"
    count: "Contar",
    // [Auto-translated] "Min"
    min: "Min",
    // [Auto-translated] "Max"
    max: "Max",
    // [Auto-translated] "Avg"
    avg: "Avg",
    searchMode: {
      // [Auto-translated] "Contains"
      contains: "Contém",
      // [Auto-translated] "Starts with"
      startsWith: "Começa com"
    },
    backgroundImageFit: {
      // [Auto-translated] "Auto"
      auto: "Automático",
      // [Auto-translated] "Cover"
      cover: "Cobrir",
      // [Auto-translated] "Contain"
      contain: "Conter",
      // [Auto-translated] "Stretch"
      fill: "Esticar",
      // [Auto-translated] "Tile"
      tile: "Telha"
    },
    backgroundImageAttachment: {
      // [Auto-translated] "Fixed"
      fixed: "Fixo",
      // [Auto-translated] "Scroll"
      scroll: "Rolar"
    },
    headerView: {
      // [Auto-translated] "Basic"
      basic: "Básico",
      // [Auto-translated] "Advanced"
      advanced: "Avançado"
    },
    inheritWidthFrom: {
      // [Auto-translated] "Same as survey"
      survey: "O mesmo que pesquisa",
      // [Auto-translated] "Same as container"
      container: "Mesmos que o recipiente"
    },
    backgroundColorSwitch: {
      // [Auto-translated] "None"
      none: "Nenhum",
      // [Auto-translated] "Accent color"
      accentColor: "Cor de destaque",
      // [Auto-translated] "Custom"
      custom: "Costume"
    },
    colorPalette: {
      // [Auto-translated] "Light"
      light: "Luz",
      // [Auto-translated] "Dark"
      dark: "Escuro"
    },
    isPanelless: {
      // [Auto-translated] "Default"
      "false": "Inadimplência",
      // [Auto-translated] "Without Panels"
      "true": "Sem Painéis"
    },
    progressBarInheritWidthFrom: {
      // [Auto-translated] "Same as survey"
      survey: "O mesmo que pesquisa",
      // [Auto-translated] "Same as container"
      container: "Igual ao contêiner"
    },
    toolbarVisibility: {
      // [Auto-translated] "Always"
      always: "Sempre",
      // [Auto-translated] "When the editor has focus"
      onFocus: "Quando o editor tem foco",
      // [Auto-translated] "When text is selected"
      onTextSelection: "Quando o texto é selecionado",
      // [Auto-translated] "Never (keyboard shortcuts only)"
      never: "Nunca (apenas atalhos de teclado)"
    },
    showKeyboardHints: {
      // [Auto-translated] "Inherit"
      auto: "Herança",
      // [Auto-translated] "Hide"
      "false": "Esconder",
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
    ca: "Catalão",
    // [Auto-translated] "Czech"
    cs: "Tcheco",
    // [Auto-translated] "Welsh"
    cy: "Galês",
    // [Auto-translated] "Danish"
    da: "Dinamarquês",
    // [Auto-translated] "German"
    de: "Alemão",
    // [Auto-translated] "Greek"
    el: "Grego",
    // [Auto-translated] "English"
    en: "Inglês",
    // [Auto-translated] "English (Australia)"
    "en-AU": "Inglês (Austrália)",
    // [Auto-translated] "English (Canada)"
    "en-CA": "Inglês (Canadá)",
    // [Auto-translated] "English (United Kingdom)"
    "en-GB": "Inglês (Reino Unido)",
    // [Auto-translated] "English (Ireland)"
    "en-IE": "Inglês (Irlanda)",
    // [Auto-translated] "English (India)"
    "en-IN": "Inglês (Índia)",
    // [Auto-translated] "English (New Zealand)"
    "en-NZ": "Inglês (Nova Zelândia)",
    // [Auto-translated] "English (South Africa)"
    "en-ZA": "Inglês (África do Sul)",
    // [Auto-translated] "Spanish"
    es: "Espanhol",
    // [Auto-translated] "Estonian"
    et: "Estoniano",
    // [Auto-translated] "Basque"
    eu: "Basco",
    // [Auto-translated] "Persian"
    fa: "Persa",
    // [Auto-translated] "Finnish"
    fi: "Finês",
    // [Auto-translated] "Filipino"
    fil: "Filipinas",
    // [Auto-translated] "French"
    fr: "Francês",
    // [Auto-translated] "French (Canada)"
    "fr-CA": "Francês (Canadá)",
    // [Auto-translated] "French (Switzerland)"
    "fr-CH": "Francês (Suíça)",
    // [Auto-translated] "Hebrew"
    he: "Hebraico",
    // [Auto-translated] "Hindi"
    hi: "Hindi",
    // [Auto-translated] "Croatian"
    hr: "Croata",
    // [Auto-translated] "Haitian Creole"
    ht: "Crioulo Haitiano",
    // [Auto-translated] "Hungarian"
    hu: "Húngaro",
    // [Auto-translated] "Indonesian"
    id: "Indonésio",
    // [Auto-translated] "Icelandic"
    is: "Islandês",
    // [Auto-translated] "Italian"
    it: "Italiano",
    // [Auto-translated] "Japanese"
    ja: "Japonês",
    // [Auto-translated] "Georgian"
    ka: "Georgiano",
    // [Auto-translated] "Kazakh"
    kk: "Cazaque",
    // [Auto-translated] "Korean"
    ko: "Coreano",
    // [Auto-translated] "Lithuanian"
    lt: "Lituânia",
    // [Auto-translated] "Latvian"
    lv: "Letão",
    // [Auto-translated] "Macedonian"
    mk: "Macedônio",
    // [Auto-translated] "Burmese"
    mm: "Birmanês",
    // [Auto-translated] "Malay"
    ms: "Malaio",
    // [Auto-translated] "Dutch"
    nl: "Holandês",
    // [Auto-translated] "Dutch (Belgium)"
    "nl-BE": "Holandês (Bélgica)",
    // [Auto-translated] "Norwegian"
    no: "Norueguês",
    // [Auto-translated] "Polish"
    pl: "Polonês",
    // [Auto-translated] "Portuguese"
    pt: "Português",
    // [Auto-translated] "Portuguese (Brazil)"
    "pt-BR": "Português (Brasil)",
    // [Auto-translated] "Romanian"
    ro: "Romeno",
    // [Auto-translated] "Russian"
    ru: "Russo",
    // [Auto-translated] "Slovak"
    sk: "Eslovaco",
    // [Auto-translated] "Slovenian"
    sl: "Esloveno",
    // [Auto-translated] "Serbian"
    sr: "Sérvio",
    // [Auto-translated] "Swedish"
    sv: "Sueco",
    // [Auto-translated] "Swahili"
    sw: "Suaíli",
    // [Auto-translated] "Telugu"
    tel: "Telugu",
    // [Auto-translated] "Tajik"
    tg: "Tajique",
    // [Auto-translated] "Thai"
    th: "Tailandês",
    // [Auto-translated] "Turkish"
    tr: "Turco",
    // [Auto-translated] "Ukrainian"
    uk: "Ucraniano",
    // [Auto-translated] "Urdu"
    ur: "Urdu",
    // [Auto-translated] "Vietnamese"
    vi: "Vietnamita",
    // [Auto-translated] "Chinese"
    zh: "Chinês",
    // [Auto-translated] "Chinese (Simplified)"
    "zh-CN": "Chinês (Simplificado)",
    // [Auto-translated] "Chinese (Traditional)"
    "zh-TW": "Chinês (Tradicional)"
  },
  // Operators
  op: {
    // "Empty"
    empty: "está vazio",
    // "Not empty"
    notempty: "não está vazio",
    // "Equals"
    equal: "é igual",
    // "Does not equal"
    notequal: "não é igual",
    // "Contains"
    contains: "contém",
    // "Does not contain"
    notcontains: "não contém",
    // "Any of"
    anyof: "Nenhum de",
    // [Auto-translated] "None of"
    noneof: "Nenhuma",
    // "All of"
    allof: "Todos de",
    // "Greater than"
    greater: "maior",
    // "Less than"
    less: "menor",
    // "Greater than or equal to"
    greaterorequal: "maior ou igual",
    // "Less than or equal to"
    lessorequal: "menor ou igual",
    // "and"
    and: "e",
    // "or"
    or: "ou"
  },
  // Preview (Survey)
  ts: {
    // "Select the page to test it"
    selectPage: "Selecione a página para testar:",
    // "Show invisible elements"
    showInvisibleElements: "Mostrar elementos invisíveis",
    // "Hide invisible elements"
    hideInvisibleElements: "Esconder elementos invisíveis",
    // [Auto-translated] "Previous"
    prevPage: "Anterior",
    // [Auto-translated] "Next"
    nextPage: "Próximo"
  },
  validators: {
    // "Answer count"
    answercountvalidator: "contador de respostas",
    // "Email"
    emailvalidator: "e-mail",
    // "Expression"
    expressionvalidator: "expressão",
    // "Number"
    numericvalidator: "numérico",
    // "Regex"
    regexvalidator: "regex",
    // "Text"
    textvalidator: "texto"
  },
  triggers: {
    // "Complete survey"
    completetrigger: "completar pesquisa",
    // "Set answer"
    setvaluetrigger: "definir valor",
    // "Copy answer"
    copyvaluetrigger: "copiar valor",
    // "Skip to question"
    skiptrigger: "Saltar para questão",
    // "Run expression"
    runexpressiontrigger: "rodar expressão",
    // "change visibility (deprecated)"
    visibletrigger: "alterar visibilidade"
  },
  peplaceholder: {
    regionalformat: {
      // [Auto-translated] "Same as survey language"
      locale: "Igual à linguagem da pesquisa"
    },
    patternmask: {
      // [Auto-translated] "Ex.: +1(999)-999-99-99"
      pattern: "Ex.: +1(999)-999-99-99"
    },
    datetimemask: {
      // [Auto-translated] "Ex.: mm/dd/yyyy HH:MM:ss"
      pattern: "Ex.: dd/mm/aaaa HH:MM:ss"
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
      name: "Um ID de painel que não está visível para os respondentes.",
      // [Auto-translated] "Type a panel subtitle."
      description: "Digite uma legenda do painel.",
      // "Use the magic wand icon to set a conditional rule that determines panel visibility."
      visibleIf: "Use o ícone de varinha mágica para definir uma regra condicional que determine a visibilidade do painel.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the panel."
      enableIf: "Use o ícone de varinha mágica para definir uma regra condicional que desabilite o modo somente leitura para o painel.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "Use o ícone de varinha mágica para definir uma regra condicional que impeça o envio de questionários, a menos que pelo menos uma pergunta aninhada tenha uma resposta.",
      // [Auto-translated] "Applies to all questions within this panel. When set to \"Hidden\", it also hides question descriptions. If you want to override this setting, define title alignment rules for individual questions. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default). "
      questionTitleLocation: "Aplica-se a todas as perguntas deste painel. Quando definido como \"Oculto\", ele também oculta as descrições das perguntas. Se você quiser substituir essa configuração, defina regras de alinhamento de título para perguntas individuais. A opção \"Herdar\" aplica a configuração de nível de página (se definido) ou de pesquisa (\"Superior\" por padrão). ",
      // [Auto-translated] "Sets consistent width for question titles when they are aligned to the left of their question boxes. Accepts CSS values (px, %, in, pt, etc.)."
      questionTitleWidth: "Define largura consistente para títulos de perguntas quando eles estão alinhados à esquerda de suas caixas de perguntas. Aceita valores CSS (px, %, in, pt, etc.).",
      // "Sets the location of an error message in relation to all questions within the panel. The \"Inherit\" option applies the page-level (if set) or survey-level setting."
      questionErrorLocation: "Define o local de uma mensagem de erro em relação a todas as perguntas no painel. A opção \"Herdar\" aplica a configuração de nível de página (se definida) ou de nível de pesquisa.",
      // [Auto-translated] "Keeps the original order of questions or randomizes them. The \"Inherit\" option applies the page-level (if set) or survey-level setting."
      questionOrder: "Mantém a ordem original das perguntas ou as randomiza. A opção \"Herdar\" aplica a configuração de nível de página (se definido) ou de pesquisa.",
      // "Repositions the panel to the end of a selected page."
      page: "Reposiciona o painel no final de uma página selecionada.",
      // [Auto-translated] "Adds space or margin between the panel content and the left border of the panel box."
      innerIndent: "Adiciona espaço ou margem entre o conteúdo do painel e a borda esquerda da caixa do painel.",
      // "Unselect to display the panel in one line with the previous question or panel. The setting doesn't apply if the panel is the first element in your form."
      startWithNewLine: "Desmarque para exibir o painel em uma linha com a pergunta ou painel anterior. A configuração não se aplica se o painel for o primeiro elemento do formulário.",
      // "Choose from: \"Expanded\" - the panel is displayed in full and can be collapsed; \"Collapsed\" - the panel displays only the title and description and can be expanded; \"Locked\" - the panel is displayed in full and cannot be collapsed."
      state: "Escolha entre: \"Expandido\" - o painel é exibido na íntegra e pode ser recolhido; \"Recolhido\" - o painel exibe apenas o título e a descrição e pode ser expandido; \"Bloqueado\" - o painel é exibido na íntegra e não pode ser recolhido.",
      // [Auto-translated] "Sets the width of the panel in proportion to other survey elements in the same line. Accepts CSS values (px, %, in, pt, etc.)."
      width: "Define a largura do painel proporcionalmente a outros elementos de levantamento topográfico na mesma linha. Aceita valores CSS (px, %, in, pt, etc.).",
      // [Auto-translated] "Assigns numbers to questions nested within this panel."
      showQuestionNumbers: "Atribui números a perguntas aninhadas neste painel.",
      // [Auto-translated] "Specifies how many columns this panel spans within the grid layout."
      effectiveColSpan: "Especifica quantas colunas esse painel abrange dentro do layout da grade.",
      // [Auto-translated] "This table lets you configure each grid column within the panel. It automatically sets the width percentage for each column based on the maximum number of elements in a row. To customize the grid layout, manually adjust these values and define the title width for all questions in each column."
      gridLayoutColumns: "Esta tabela permite configurar cada coluna de grade dentro do painel. Ele define automaticamente a porcentagem de largura para cada coluna com base no número máximo de elementos em uma linha. Para personalizar o layout da grade, ajuste manualmente esses valores e defina a largura do título para todas as perguntas em cada coluna.",
      // [Auto-translated] "Specifies how questions inside this panel appear when they are read-only. \"Read-Only\" displays the questions with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the parent panel, page, or survey (\"Read-Only\" by default)."
      readOnlyMode: "Especifica como as perguntas dentro deste painel aparecem quando são somente leitura. \"Somente leitura\" exibe as perguntas com seus controles de entrada habituais, mas desativado para edição. \"Visualizar\" exibe as respostas como texto ou outros elementos não interativos. \"Herdar\" usa o modo definido para o painel, página ou pesquisa principal (\"Somente leitura\" por padrão)."
    },
    paneldynamic: {
      // "A panel ID that is not visible to respondents."
      name: "Um ID de painel que não está visível para os respondentes.",
      // "Type a panel subtitle."
      description: "Digite uma legenda do painel.",
      // "Use the magic wand icon to set a conditional rule that determines panel visibility."
      visibleIf: "Use o ícone de varinha mágica para definir uma regra condicional que determine a visibilidade do painel.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the panel."
      enableIf: "Use o ícone de varinha mágica para definir uma regra condicional que desabilite o modo somente leitura para o painel.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "Use o ícone de varinha mágica para definir uma regra condicional que impeça o envio de questionários, a menos que pelo menos uma pergunta aninhada tenha uma resposta.",
      // "Applies to all questions within this dynamic panel. If you want to override this setting, define title alignment rules for individual questions. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default)."
      templateQuestionTitleLocation: "Aplica-se a todas as perguntas deste painel. Se você quiser substituir essa configuração, defina regras de alinhamento de título para perguntas individuais. A opção \"Herdar\" aplica a configuração de nível de página (se definida) ou de nível de pesquisa (\"Superior\" por padrão).",
      // "Sets consistent width for question titles when they are aligned to the left of their question boxes. Accepts CSS values (px, %, in, pt, etc.)."
      templateQuestionTitleWidth: "Define a largura consistente para os títulos das perguntas quando elas estão alinhadas à esquerda de suas caixas de perguntas. Aceita valores CSS (px, %, in, pt, etc.).",
      // "Sets the location of an error message in relation to a question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default)."
      templateErrorLocation: "Define o local de uma mensagem de erro em relação a uma pergunta com entrada inválida. Escolha entre: \"Top\" - um texto de erro é colocado na parte superior da caixa de perguntas; \"Inferior\" - um texto de erro é colocado na parte inferior da caixa de perguntas. A opção \"Herdar\" aplica a configuração de nível de página (se definida) ou de nível de pesquisa (\"Superior\" por padrão).",
      // "Sets the location of an error message in relation to all questions within the panel. The \"Inherit\" option applies the page-level (if set) or survey-level setting."
      errorLocation: "Define o local de uma mensagem de erro em relação a todas as perguntas no painel. A opção \"Herdar\" aplica a configuração de nível de página (se definida) ou de nível de pesquisa.",
      // "Repositions the panel to the end of a selected page."
      page: "Reposiciona o painel no final de uma página selecionada.",
      // [Auto-translated] "Adds space or margin between the panel content and the left border of the panel box."
      indent: "Adiciona espaço ou margem entre o conteúdo do painel e a borda esquerda da caixa do painel.",
      // "Unselect to display the panel in one line with the previous question or panel. The setting doesn't apply if the panel is the first element in your form."
      startWithNewLine: "Desmarque para exibir o painel em uma linha com a pergunta ou painel anterior. A configuração não se aplica se o painel for o primeiro elemento do formulário.",
      // "Choose from: \"Expanded\" - the panel is displayed in full and can be collapsed; \"Collapsed\" - the panel displays only the title and description and can be expanded; \"Locked\" - the panel is displayed in full and cannot be collapsed."
      state: "Escolha entre: \"Expandido\" - o painel é exibido na íntegra e pode ser recolhido; \"Recolhido\" - o painel exibe apenas o título e a descrição e pode ser expandido; \"Bloqueado\" - o painel é exibido na íntegra e não pode ser recolhido.",
      // "Sets the width of the panel in proportion to other survey elements in the same line. Accepts CSS values (px, %, in, pt, etc.)."
      width: "Define a largura do painel proporcionalmente a outros elementos de pesquisa na mesma linha. Aceita valores CSS (px, %, in, pt, etc.).",
      // "Type in a template for entry titles. Use {panelIndex} for the entry's general position and {visiblePanelIndex} for its order among visible entries. Insert these placeholders into the pattern to add automatic numbering."
      templateTitle: "Digite um modelo para títulos de painel dinâmico. Use {panelIndex} para a posição geral do painel e {visiblePanelIndex} para sua ordem entre os painéis visíveis. Insira esses espaços reservados no padrão para adicionar numeração automática.",
      // [Auto-translated] "A fallback text for entry titles that applies when the entry title pattern doesn't produce a meaningful value. Use {panelIndex} for the entry's general position and {visiblePanelIndex} for its order among visible entries."
      templateTitlePlaceholder: "Um texto de reserva para títulos de entradas que se aplica quando o padrão de título de entrada não produz um valor significativo. Use {panelIndex} para a posição geral da entrada e {visiblePanelIndex} para sua ordem entre as entradas visíveis.",
      // "Type in a template for tab titles. Use {panelIndex} for an entry's general position and {visiblePanelIndex} for its order among visible entries. Insert these placeholders into the pattern to add automatic numbering."
      templateTabTitle: "Digite um modelo para títulos de guias. Use {panelIndex} para a posição geral de um painel e {visiblePanelIndex} para sua ordem entre os painéis visíveis. Insira esses espaços reservados no padrão para adicionar numeração automática.",
      // "A fallback text for tab titles that applies when the tab title pattern doesn't produce a meaningful value."
      tabTitlePlaceholder: "Um texto de fallback para títulos de guia que se aplica quando o padrão de título de guia não produz um valor significativo.",
      // "This setting allows you to control the visibility of individual entries within the dynamic panel. Use the `{panel}` placeholder to reference the current entry in your expression."
      templateVisibleIf: "Essa configuração permite controlar a visibilidade de painéis individuais dentro do painel dinâmico. Use o espaço reservado '{panel}' para fazer referência ao painel atual em sua expressão.",
      // "This setting is automatically inherited by all questions within this dynamic panel. If you want to override this setting, define title alignment rules for individual questions. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default)."
      titleLocation: "Essa configuração é herdada automaticamente por todas as perguntas dentro deste painel. Se você quiser substituir essa configuração, defina regras de alinhamento de título para perguntas individuais. A opção \"Herdar\" aplica a configuração de nível de página (se definida) ou de nível de pesquisa (\"Superior\" por padrão).",
      // "The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Under the panel title\" by default)."
      descriptionLocation: "A opção \"Herdar\" aplica a configuração de nível de página (se definida) ou de nível de pesquisa (\"Sob o título do painel\" por padrão).",
      // "Defines the position of a newly added entry. By default, new entries are added to the end. Select \"Next\" to insert a new entry after the current one."
      newPanelPosition: "Define a posição de um painel recém-adicionado. Por padrão, novos painéis são adicionados ao final. Selecione \"Next\" para inserir um novo painel após o atual.",
      // [Auto-translated] "Duplicates answers from the last entry and assigns them to the next added entry."
      copyDefaultValueFromLastEntry: "Duplica as respostas da última entrada e as atribui à próxima entrada adicionada.",
      // "Reference a question name to require a user to provide a unique response for this question in each entry."
      keyName: "Faça referência a um nome de pergunta para exigir que um usuário forneça uma resposta exclusiva para essa pergunta em cada painel.",
      // [Auto-translated] "Triggers a confirmation prompt before removing an entry."
      confirmDelete: "Aciona um prompt de confirmação antes de remover uma entrada.",
      // [Auto-translated] "Specify an expression that calculates the number of entries. This expression overrides the \"Initial number of entries\" setting and is reevaluated whenever the values it references change. The result is limited by the \"Minimum number of entries\" and \"Maximum number of entries\" settings. While this expression is set, respondents cannot add or remove entries manually."
      panelCountExpression: "Especifique uma expressão que calcule o número de entradas. Essa expressão sobrepõe a configuração \"Número inicial de entradas\" e é reavaliada sempre que os valores referenciados mudam. O resultado é limitado pelas configurações \"Número mínimo de entradas\" e \"Número máximo de entradas\". Enquanto essa expressão está definida, os respondentes não podem adicionar ou remover entradas manualmente.",
      // [Auto-translated] "Specifies the number of entries displayed on each page of the panel. `0` disables pagination and displays all entries."
      pageSize: "Especifica o número de entradas exibidas em cada página do painel. '0' desativa a paginação e exibe todas as entradas.",
      // [Auto-translated] "Allows respondents to sort entries using the sort bar."
      allowSort: "Permite que os respondentes ordenem as entradas usando a barra de classificação.",
      // [Auto-translated] "Defines the initial entry order. Respondents can change it if sorting is allowed. When sorting by multiple questions, each question sorts entries within the order established by the preceding question. Drag questions to change their priority."
      sortCriteria: "Define a ordem inicial de entrada. Os respondentes podem mudá-la se a ordenação for permitida. Ao ordenar por múltiplas perguntas, cada pergunta ordena as entradas dentro da ordem estabelecida pela pergunta anterior. Arraste as perguntas para alterar sua prioridade.",
      // [Auto-translated] "Assigns numbers to questions nested within the dynamic panel."
      showQuestionNumbers: "Atribui números a perguntas aninhadas no painel dinâmico."
    },
    matrixdynamic: {
      // [Auto-translated] "Allows respondents to sort rows by clicking column headers or using the sort bar."
      allowSort: "Permite que os respondentes ordenem linhas clicando em cabeçalhos de colunas ou usando a barra de ordenação.",
      // [Auto-translated] "Defines the initial row order. Respondents can change it if sorting is allowed. When sorting by multiple columns, each column sorts rows within the order established by the preceding column. Drag columns to change their priority."
      sortCriteria: "Define a ordem inicial das linhas. Os respondentes podem alterá-la se a ordenação for permitida. Ao ordenar por múltiplas colunas, cada coluna ordena as linhas dentro da ordem estabelecida pela coluna anterior. Arraste as colunas para alterar sua prioridade.",
      // [Auto-translated] "\"Auto\" displays the sort bar only when the matrix has no sortable column headers: the headers are hidden, the matrix uses the mobile layout, or rows are transposed to columns. \"Always\" displays the sort bar even when sortable column headers are visible."
      showSortBar: "\"Auto\" exibe a barra de ordenação apenas quando a matriz não possui cabeçalhos de coluna ordenáveis: os cabeçalhos estão ocultos, a matriz usa o layout móvel ou as linhas são transpostas para colunas. \"Sempre\" exibe a barra de ordenação mesmo quando cabeçalhos de coluna ordenáveis são visíveis.",
      // [Auto-translated] "Specify an expression that calculates the number of rows. This expression overrides the \"Initial number of rows\" setting and is reevaluated whenever the values it references change. The result is limited by the \"Minimum number of rows\" and \"Maximum number of rows\" settings. While this expression is set, respondents cannot add or remove rows manually."
      rowCountExpression: "Especifique uma expressão que calcule o número de linhas. Essa expressão substitui a configuração \"Número inicial de linhas\" e é reavaliada sempre que os valores referenciados mudam. O resultado é limitado pelas configurações \"Número mínimo de linhas\" e \"Número máximo de linhas\". Enquanto essa expressão estiver definida, os respondentes não podem adicionar ou remover linhas manualmente.",
      // [Auto-translated] "Triggers a confirmation prompt before removing a row."
      confirmDelete: "Aciona um prompt de confirmação antes de remover uma linha.",
      // [Auto-translated] "Automatically expands the detail section when a new row is added to the matrix."
      detailPanelShowOnAdding: "Expande automaticamente a seção de detalhes quando uma nova linha é adicionada à matriz."
    },
    // [Auto-translated] "Specifies the number of rows displayed on each page of the matrix. `0` disables pagination and displays all rows."
    pageSize: "Especifica o número de linhas exibidas em cada página da matriz. '0' desativa a paginação e exibe todas as linhas.",
    // [Auto-translated] "Specifies how many fields a respondent can sort by at once."
    maxSortLevel: "Especifica quantos campos um respondente pode ordenar ao mesmo tempo.",
    // "Duplicates answers from the last row and assigns them to the next added dynamic row."
    copyDefaultValueFromLastEntry: "Duplica as respostas da última linha e as atribui à próxima linha dinâmica adicionada.",
    // [Auto-translated] "This setting allows you to assign a default answer value based on an expression. The expression can include basic calculations - `{q1_id} + {q2_id}`, Boolean expressions, such as `{age} > 60`, and functions: `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc. The value determined by this expression serves as the initial default value that can be overridden by a respondent's manual input."
    defaultValueExpression: "Essa configuração permite atribuir um valor de resposta padrão com base em uma expressão. A expressão pode incluir cálculos básicos - '{q1_id} + {q2_id}', expressões booleanas, como '{age} > 60', e funções: 'iif()', 'today()', 'age()', 'min()', 'max()', 'avg()', etc. O valor determinado por essa expressão serve como o valor padrão inicial que pode ser substituído pela entrada manual de um respondente.",
    // "Use the magic wand icon to set a conditional rule that determines when a respondent's input is reset to the value based on the \"Default value expression\" or \"Set value expression\" or to the \"Default answer\" value (if either is set)."
    resetValueIf: "Use o ícone de varinha mágica para definir uma regra condicional que determina quando a entrada de um respondente é redefinida para o valor com base no valor \"Expressão de valor padrão\" ou \"Definir expressão de valor\" ou no valor \"Resposta padrão\" (se um dos dois estiver definido).",
    // "Use the magic wand icon to set a conditional rule that determines when to run the \"Set value expression\" and dynamically assign the resulting value as a response."
    setValueIf: "Use o ícone de varinha mágica para definir uma regra condicional que determine quando executar a expressão \"Definir valor\" e atribuir dinamicamente o valor resultante como resposta.",
    // "Specify an expression that defines the value to be set when the conditions in the \"Set value if\" rule are met. The expression can include basic calculations - `{q1_id} + {q2_id}`, Boolean expressions, such as `{age} > 60`, and functions: `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc. The value determined by this expression can be overridden by a respondent's manual input."
    setValueExpression: "Especifique uma expressão que defina o valor a ser definido quando as condições na regra \"Definir valor se\" forem atendidas. A expressão pode incluir cálculos básicos - '{q1_id} + {q2_id}', expressões booleanas, como '{age} > 60', e funções: 'iif()', 'today()', 'age()', 'min()', 'max()', 'avg()', etc. O valor determinado por essa expressão pode ser substituído pela entrada manual de um respondente.",
    // "Survey Creator allows you to manually adjust the inline widths of form elements to control the layout. If this doesn't produce the desired outcome, you can enable the grid layout, which structures form elements using a column-based system. To configure layout columns, select a page or panel and use the \"Question Settings\" → \"Grid columns\" table. To adjust how many columns a question spans, select it and set the desired value in the \"Layout\" → \"Column span\" field."
    gridLayoutEnabled: "O Survey Creator permite ajustar manualmente as larguras embutidas dos elementos do formulário para controlar o layout. Se isso não produzir o resultado desejado, você poderá habilitar o layout da grade, que estrutura os elementos do formulário usando um sistema baseado em colunas. Para configurar colunas de layout, selecione uma página ou painel e use a tabela \"Configurações da pergunta\" → \"Colunas da grade\". Para ajustar quantas colunas uma pergunta abrange, selecione-a e defina o valor desejado no campo \"Layout\" → \"Extensão de coluna\".",
    question: {
      // "A question ID that is not visible to respondents."
      name: "Um ID de pergunta que não é visível para os respondentes.",
      // "Type a question subtitle."
      description: "Digite um subtítulo de pergunta.",
      // "Use the magic wand icon to set a conditional rule that determines question visibility."
      visibleIf: "Use o ícone de varinha mágica para definir uma regra condicional que determina a visibilidade da pergunta.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the question."
      enableIf: "Use o ícone de varinha mágica para definir uma regra condicional que desabilita o modo somente leitura para a pergunta.",
      // "Use the magic wand icon to set a conditional rule that prevents survey advancing or submission unless the question received an answer."
      requiredIf: "Use o ícone de varinha mágica para definir uma regra condicional que impeça o avanço ou o envio da pesquisa, a menos que a pergunta receba uma resposta.",
      // [Auto-translated] "Unselect to display the question in one line with the previous question or panel. The setting doesn't apply if the question is the first element in your form."
      startWithNewLine: "Desmarque para exibir a pergunta em uma linha com a pergunta ou painel anterior. A configuração não se aplica se a pergunta for o primeiro elemento do formulário.",
      // "Repositions the question to the end of a selected page."
      page: "Reposiciona a pergunta no final de uma página selecionada.",
      // "Choose from: \"Expanded\" - the question box is displayed in full and can be collapsed; \"Collapsed\" - the question box displays only the title and description and can be expanded; \"Locked\" - the question box is displayed in full and cannot be collapsed."
      state: "Escolha entre: \"Expandido\" - a caixa de perguntas é exibida na íntegra e pode ser recolhida; \"Recolhido\" - a caixa de perguntas exibe apenas o título e a descrição e pode ser expandida; \"Bloqueado\" - a caixa de perguntas é exibida na íntegra e não pode ser recolhida.",
      // "Overrides title alignment rules defined on a panel, page, or survey level. When set to \"Hidden\", it also hides question descriptions. The \"Inherit\" option applies any higher-level settings (if set) or survey-level setting (\"Top\" by default)."
      titleLocation: "Substitui as regras de alinhamento de título definidas em um painel, página ou nível de pesquisa. A opção \"Herdar\" aplica quaisquer configurações de nível superior (se definidas) ou configurações de nível de pesquisa (\"Superior\" por padrão).",
      // "The \"Inherit\" option applies the survey-level setting (\"Under the question title\" by default)."
      descriptionLocation: "A opção \"Herdar\" aplica a configuração de nível de pesquisa (\"Sob o título da pergunta\" por padrão).",
      // "Sets the location of an error message in relation to the question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box. The \"Inherit\" option applies the survey-level setting (\"Top\" by default)."
      errorLocation: "Define o local de uma mensagem de erro em relação à pergunta com entrada inválida. Escolha entre: \"Top\" - um texto de erro é colocado na parte superior da caixa de perguntas; \"Inferior\" - um texto de erro é colocado na parte inferior da caixa de perguntas. A opção \"Herdar\" aplica a configuração de nível de pesquisa (\"Superior\" por padrão).",
      // "Adds space or margin between the question content and the left border of the question box."
      indent: "Adiciona espaço ou margem entre o conteúdo da pergunta e a borda esquerda da caixa de perguntas.",
      // "Sets the width of the question in proportion to other survey elements in the same line. Accepts CSS values (px, %, in, pt, etc.)."
      width: "Define a largura da pergunta proporcionalmente a outros elementos do questionário na mesma linha. Aceita valores CSS (px, %, in, pt, etc.).",
      // "Choose from: \"On lost focus\" - the value is updated when the input field loses focus; \"While typing\" - the value is updated in real-time, as users are typing. The \"Inherit\" option applies the survey-level setting (\"On lost focus\" by default)."
      textUpdateMode: "Escolha entre: \"Em foco perdido\" - o valor é atualizado quando o campo de entrada perde o foco; \"Ao digitar\" - o valor é atualizado em tempo real, à medida que os usuários digitam. A opção \"Herdar\" aplica a configuração de nível de pesquisa (\"Em foco perdido\" por padrão).",
      // [Auto-translated] "You can use any web service as a data source for multiple-choice questions. To populate choice values, enter the URL of the service providing the data."
      url: "Você pode usar qualquer serviço Web como uma fonte de dados para perguntas de múltipla escolha. Para preencher valores de escolha, insira a URL do serviço que fornece os dados.",
      // [Auto-translated] "A comparison operation used to filter the drop-down list."
      searchMode: "Uma operação de comparação usada para filtrar a lista suspensa.",
      // [Auto-translated] "Long texts in choice options will automatically generate line breaks to fit within the drop-down menu. Unselect if you want the texts to clip."
      textWrapEnabled: "Textos longos nas opções de escolha gerarão automaticamente quebras de linha para caber no menu suspenso. Desmarque se quiser que os textos sejam recortados.",
      // [Auto-translated] "Specifies how many columns this question spans within the grid layout."
      effectiveColSpan: "Especifica quantas colunas essa pergunta abrange dentro do layout da grade.",
      // [Auto-translated] "Specifies how the question appears when it is read-only. \"Read-Only\" displays the question with its usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the parent panel, page, or survey (\"Read-Only\" by default)."
      readOnlyMode: "Especifica como a pergunta aparece quando é somente leitura. \"Somente leitura\" exibe a pergunta com seus controles de entrada habituais, mas desativados para edição. \"Visualizar\" exibe as respostas como texto ou outros elementos não interativos. \"Herdar\" usa o modo definido para o painel, página ou pesquisa principal (\"Somente leitura\" por padrão).",
      // [Auto-translated] "Displays hints for available keyboard actions below this question. The \"Inherit\" option applies the survey-level setting."
      showKeyboardHints: "Exibe dicas para ações disponíveis do teclado abaixo desta pergunta. A opção \"Herdar\" aplica a configuração em nível de pesquisa."
    },
    surveyvalidator: {
      // "Use the magic wand icon to define when the question's value is considered valid."
      expression: "Use o ícone de varinha mágica para definir quando o valor da pergunta é considerado válido.",
      // [Auto-translated] "Errors block progress until resolved. Warnings highlight issues but allow to continue. Informational notes offer additional context or neutral guidance. When using warnings or informational notes, we recommend enabling immediate validation: \"Survey\" → \"Validation\" → \"Run validation\" → \"After an answer has changed\"."
      notificationType: "Os erros bloqueiam o progresso até serem resolvidos. Os avisos destacam os problemas, mas permitem continuar. As notas informativas oferecem contexto adicional ou orientação neutra. Ao usar avisos ou notas informativas, recomendamos ativar a validação imediata: \"Pesquisa\" → \"Validação\" → \"Executar validação\" → \"Depois que uma resposta for alterada\"."
    },
    signaturepad: {
      // "Sets the width of the displayed signature area and the resulting image."
      signatureWidth: "Define a largura da área de assinatura exibida e a imagem resultante.",
      // "Sets the height of the displayed signature area and the resulting image."
      signatureHeight: "Define a altura da área de assinatura exibida e a imagem resultante.",
      // "Select if you want the signature area to fill all available space within the question box while maintaining the default 3:2 aspect ratio. When custom width and height values are set, the setting will keep the aspect ratio of these dimensions."
      signatureAutoScaleEnabled: "Selecione se deseja que a área de assinatura preencha todo o espaço disponível na caixa de pergunta, mantendo a proporção padrão de 3:2. Quando os valores personalizados de largura e altura são definidos, a configuração manterá a proporção dessas dimensões."
    },
    file: {
      // "Specifies the display height of uploaded images in the preview and the actual height of images taken with the camera. In single file upload mode, the display height is limited by the preview area; in multiple file upload mode, it is limited by the thumbnail area."
      imageHeight: "Especifica a altura de exibição das imagens carregadas na visualização e a altura real das imagens tiradas com a câmera. No modo de upload de arquivo único, a altura da tela é limitada pela área de visualização; No modo de upload de vários arquivos, ele é limitado pela área de miniaturas.",
      // "Specifies the display width of uploaded images in the preview and the actual width of images taken with the camera. In single file upload mode, the display width is limited by the preview area; in multiple file upload mode, it is limited by the thumbnail area."
      imageWidth: "Especifica a largura de exibição das imagens carregadas na visualização e a largura real das imagens tiradas com a câmera. No modo de upload de arquivo único, a largura da tela é limitada pela área de visualização; No modo de upload de vários arquivos, ele é limitado pela área de miniaturas.",
      // [Auto-translated] "Displays thumbnail previews for uploaded files when possible. Unselect if you want to show file icons instead."
      allowImagesPreview: "Exibe visualizações em miniatura para arquivos carregados quando possível. Desmarque se quiser mostrar ícones de arquivo.",
      // [Auto-translated] "Triggers a prompt asking to confirm the file deletion."
      confirmDelete: "Dispara um prompt pedindo para confirmar a exclusão do arquivo."
    },
    image: {
      // "The \"Auto\" option automatically determines the suitable mode for display - Image, Video, or YouTube - based on the source URL provided."
      contentMode: "A opção \"Auto\" determina automaticamente o modo adequado para exibição - Imagem, Vídeo ou YouTube - com base no URL de origem fornecido."
    },
    imagepicker: {
      // [Auto-translated] "Overrides the minimum and maximum height values."
      imageHeight: "Substitui os valores de altura mínima e máxima.",
      // [Auto-translated] "Overrides the minimum and maximum width values."
      imageWidth: "Substitui os valores de largura mínima e máxima.",
      // [Auto-translated] "\"Value\" serves as an item ID used in conditional rules; \"Text\" is displayed to respondents."
      choices: "\"Valor\" serve como uma ID de item usada em regras condicionais; \"Texto\" é exibido para os entrevistados.",
      // "Choose between \"Image\" and \"Video\" to set the content mode of the media selector. If \"Image\" is selected, ensure that all options provided are image files in the following formats: JPEG, GIF, PNG, APNG, SVG, BMP, ICO. Similarly, if \"Video\" is selected, ensure that all options are direct links to video files in the following formats: MP4, MOV, WMV, FLV, AVI, MKV. Please note that YouTube links are not supported for video options."
      contentMode: "Escolha entre \"Imagem\" e \"Vídeo\" para definir o modo de conteúdo do seletor de mídia. Se \"Imagem\" estiver selecionado, certifique-se de que todas as opções fornecidas são arquivos de imagem nos seguintes formatos: JPEG, GIF, PNG, APNG, SVG, BMP, ICO. Da mesma forma, se \"Vídeo\" estiver selecionado, certifique-se de que todas as opções sejam links diretos para arquivos de vídeo nos seguintes formatos: MP4, MOV, WMV, FLV, AVI, MKV. Observe que os links do YouTube não são compatíveis com as opções de vídeo."
    },
    comment: {
      // [Auto-translated] "Sets the number of displayed lines in the input field. If the input takes up more lines, the scroll bar will appear."
      rows: "Define o número de linhas exibidas no campo de entrada. Se a entrada ocupar mais linhas, a barra de rolagem aparecerá."
    },
    // survey templates
    survey: {
      // "Select if you want to prevent respondents from filling out your survey."
      readOnly: "Selecione se deseja impedir que os respondentes preencham seu questionário.",
      // [Auto-translated] "Specifies how read-only questions appear, including on the preview page. \"Read-Only\" (default) displays questions with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements."
      readOnlyMode: "Especifica como perguntas somente leitura aparecem, inclusive na página de prévia. \"Somente leitura\" (padrão) exibe perguntas com seus controles de entrada habituais, mas desativados para edição. \"Visualizar\" exibe as respostas como texto ou outros elementos não interativos.",
      // "Sets the location of the progress bar. The \"Auto\" value displays the progress bar above or below the survey header."
      progressBarLocation: "Define a localização da barra de progresso. O valor \"Auto\" exibe a barra de progresso acima ou abaixo do cabeçalho da pesquisa."
    },
    filter: {
      // [Auto-translated] "Select a Multi-Select Matrix or Dynamic Matrix to filter its rows, or a Dynamic Panel to filter its entries."
      targetQuestion: "Selecione uma Matriz Multi-Seleção ou Matriz Dinâmica para filtrar suas linhas, ou um Painel Dinâmico para filtrar suas entradas.",
      // [Auto-translated] "When you select a question under **Question to filter**, Survey Creator adds its visible matrix columns or panel questions as filter fields. Remove fields to exclude them from filtering and search. You can also add fields based on hidden columns or questions."
      fields: "Quando você seleciona uma pergunta em **Pergunta para filtrar**, o Survey Creator adiciona suas colunas de matriz visíveis ou perguntas de painel como campos de filtro. Remova campos para excluí-los do filtro e da busca. Você também pode adicionar campos com base em colunas ou perguntas ocultas.",
      // [Auto-translated] "The preset applied when the survey starts."
      defaultPreset: "O pré-ajuste aplicado quando a pesquisa começa.",
      // [Auto-translated] "The search bar looks for matches in the selected fields. Leave empty to search in all available fields."
      searchFields: "A barra de busca procura correspondências nos campos selecionados. Deixe vazio para pesquisar em todos os campos disponíveis."
    },
    filterpreset: {
      // [Auto-translated] "Use field names in curly brackets, for example: {price} < 20 and {category} anyof ['Beverages']."
      expression: "Use nomes de campos entre parênteses, por exemplo: {price} < 20 e {category} anyof ['Drinks']."
    },
    filterfield: {
      // [Auto-translated] "Select the operators users can apply when filtering by this field. Leave empty to offer all operators supported by the field type."
      operators: "Selecione os operadores que os usuários podem aplicar ao filtrar por este campo. Deixe vazio para oferecer todos os operadores suportados pelo tipo de campo."
    },
    matrixdropdowncolumn: {
      // "A column ID that is not visible to respondents."
      name: "Um ID de coluna que não está visível para os respondentes.",
      // "When enabled for a column, a respondent is required to provide a unique response for each question within this column."
      isUnique: "Quando habilitado para uma coluna, um respondente é obrigado a fornecer uma resposta exclusiva para cada pergunta dentro desta coluna.",
      // "Sets the number of displayed lines in the input field. If the input takes up more lines, the scroll bar will appear."
      rows: "Define o número de linhas exibidas no campo de entrada. Se a entrada ocupar mais linhas, a barra de rolagem aparecerá.",
      // "Use the magic wand icon to set a conditional rule that determines column visibility."
      visibleIf: "Use o ícone de varinha mágica para definir uma regra condicional que determina a visibilidade da coluna.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the column."
      enableIf: "Use o ícone de varinha mágica para definir uma regra condicional que desabilita o modo somente leitura para a coluna.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "Use o ícone de varinha mágica para definir uma regra condicional que impeça o envio de questionários, a menos que pelo menos uma pergunta aninhada tenha uma resposta.",
      // "When selected, creates an individual column for each choice option."
      showInMultipleColumns: "Quando selecionada, cria uma coluna individual para cada opção de escolha.",
      // [Auto-translated] "Arranges choice options in a multi-column layout. When set to 0, the options are displayed in a single line. When set to -1, the actual value is inherited from the \"Nested column count\" property of the parent matrix."
      colCount: "Organiza as opções de escolha em um layout de várias colunas. Quando definido como 0, as opções são exibidas em uma única linha. Quando definido como -1, o valor real é herdado da propriedade \"Contagem de colunas aninhadas\" da matriz pai.",
      // [Auto-translated] "Specifies how cells in this column appear when they are read-only. \"Read-Only\" displays the cells with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the matrix or survey (\"Read-Only\" by default)."
      readOnlyMode: "Especifica como as células desta coluna aparecem quando são somente leitura. \"Somente leitura\" exibe as células com seus controles de entrada habituais, mas desativadas para edição. \"Visualizar\" exibe respostas como texto ou outros elementos não interativos. \"Herdar\" usa o modo definido para a matriz ou pesquisa (\"Somente leitura\" por padrão)."
    },
    slider: {
      // "The lowest number that users can select."
      min: "O número mais baixo que os usuários podem selecionar.",
      // "The highest number that users can select."
      max: "O número mais alto que os usuários podem selecionar.",
      // "The interval between selectable scale values. For example, a step of 5 will allow users to select 0, 5, 10, etc."
      step: "O intervalo entre os valores de escala selecionáveis. Por exemplo, uma etapa de 5 permitirá que os usuários selecionem 0, 5, 10 etc.",
      // "The minimum distance between the slider thumbs a user can set."
      minRangeLength: "A distância mínima entre os polegares do controle deslizante que um usuário pode definir.",
      // "The maximum distance between the slider thumbs a user can set."
      maxRangeLength: "A distância máxima entre os polegares do controle deslizante que um usuário pode definir.",
      // "Specifies how many scale labels to generate. A value of -1 means the number is calculated automatically based on the Min value and Max value."
      labelCount: "Especifica quantos rótulos de escala devem ser gerados. Um valor de -1 significa que o número é calculado automaticamente com base no valor mínimo e no valor máximo.",
      // "Use `{0}` as a placeholder for the actual value."
      labelFormat: "Use '{0}' como um espaço reservado para o valor real.",
      // "Allows you to define custom labels at specific values and optionally assign corresponding text to them (e.g., 0 = \"Poor\", 100 = \"Excellent\")."
      customLabels: "Permite definir rótulos personalizados em valores específicos e, opcionalmente, atribuir texto correspondente a eles (por exemplo, 0 = \"Ruim\", 100 = \"Excelente\").",
      // "Use `{0}` as a placeholder for the actual value."
      tooltipFormat: "Use '{0}' como um espaço reservado para o valor real.",
      // "Allows users to move one thumb past the other."
      allowSwap: "Permite que os usuários movam um polegar sobre o outro.",
      // [Auto-translated] "Displays a button that clears the selected slider value and sets it to undefined."
      allowClear: "Exibe um botão que limpa o valor do controle deslizante selecionado e o define como indefinido.",
      // "Defines the slider's minimum value dynamically using an expression. Supports basic calculations (e.g, `{q1_id} + {q2_id}`), Boolean logic (e.g., `{age} > 60`), and functions like `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, and more."
      minValueExpression: "Define o valor mínimo do controle deslizante dinamicamente usando uma expressão. Suporta cálculos básicos (por exemplo, '{q1_id} + {q2_id}'), lógica booleana (por exemplo, '{age} > 60') e funções como 'iif()', 'today()', 'age()', 'min()', 'max()', 'avg()' e muito mais.",
      // "Defines the slider's maximum value dynamically using an expression. Supports basic calculations (e.g, `{q1_id} + {q2_id}`), Boolean logic (e.g., `{age} > 60`), and functions like `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, and more."
      maxValueExpression: "Define o valor máximo do controle deslizante dinamicamente usando uma expressão. Suporta cálculos básicos (por exemplo, '{q1_id} + {q2_id}'), lógica booleana (por exemplo, '{age} > 60') e funções como 'iif()', 'today()', 'age()', 'min()', 'max()', 'avg()' e muito mais."
    },
    // [Auto-translated] "Makes this choice exclusive. When selected by a user, it will automatically deselect all other options in the question."
    isExclusive: "Torna esta escolha exclusiva. Quando selecionado por um usuário, ele desmarcará automaticamente todas as outras opções na pergunta.",
    matrixcolumn: {
      // [Auto-translated] "Makes checkboxes in this column exclusive. When selected by a user, they will automatically deselect all other checkboxes in the same row."
      isExclusive: "Torna as caixas de seleção nesta coluna exclusivas. Quando selecionado por um usuário, ele desmarcará automaticamente todas as outras caixas de seleção na mesma linha."
    },
    // [Auto-translated] "Select if uppercase and lowercase letters in the regular expression must be treated as equivalent."
    caseInsensitive: "Selecione se letras maiúsculas e minúsculas na expressão regular devem ser tratadas como equivalentes.",
    // "Choose from: \"Static\" - sets a fixed width; \"Responsive\" - makes the survey occupy the full width of the screen; \"Auto\" - applies either of the two depending on the question types used."
    widthMode: "Escolha entre: \"Estático\" - define uma largura fixa; \"Responsivo\" - faz com que a pesquisa ocupe toda a largura da tela; \"Auto\" - aplica-se a qualquer um dos dois, dependendo dos tipos de pergunta usados.",
    // "Assign a unique cookie value for your survey. The cookie will be set in a respondent's browser upon survey completion to prevent repetitive survey submissions."
    cookieName: "Os cookies impedem que os usuários preencham a mesma pesquisa duas vezes.",
    // [Auto-translated] "Paste an image link (no size limits) or click the folder icon to browse a file from your computer (up to 64KB)."
    logo: "Cole um link de imagem (sem limites de tamanho) ou clique no ícone de pasta para procurar um arquivo do seu computador (até 64 KB).",
    // [Auto-translated] "Sets a logo width in CSS units (px, %, in, pt, etc.)."
    logoWidth: "Define a largura de um logotipo em unidades CSS (px, %, in, pt, etc.).",
    // [Auto-translated] "Sets a logo height in CSS units (px, %, in, pt, etc.)."
    logoHeight: "Define a altura do logotipo em unidades CSS (px, %, in, pt, etc.).",
    // "Choose from: \"None\" - image maintains its original size; \"Contain\" - image is resized to fit while maintaining its aspect ratio; \"Cover\" - image fills the entire box while maintaining its aspect ratio; \"Fill\" - image is stretched to fill the box without maintaining its aspect ratio."
    logoFit: "Escolha entre: \"Nenhum\" - a imagem mantém seu tamanho original; \"Conter\" - a imagem é redimensionada para se ajustar, mantendo sua proporção; \"Capa\" - a imagem preenche toda a caixa, mantendo sua proporção; \"Preencher\" - a imagem é esticada para preencher a caixa sem manter sua proporção.",
    // [Auto-translated] "Select if you want the survey to auto-advance to the next page once a respondent has answered all questions on the current page. This feature won't apply if the last question on the page is open-ended or allows multiple answers."
    autoAdvanceEnabled: "Selecione se deseja que o questionário avance automaticamente para a próxima página depois que o respondente responder a todas as perguntas na página atual. Esse recurso não se aplicará se a última pergunta da página for aberta ou permitir várias respostas.",
    // [Auto-translated] "Select if you want the survey to complete automatically after a respondent answers all questions."
    autoAdvanceAllowComplete: "Selecione se você deseja que o questionário seja concluído automaticamente depois que um respondente responder a todas as perguntas.",
    // [Auto-translated] "Sets the visibility of navigation buttons on a page."
    showNavigationButtons: "Define a visibilidade dos botões de navegação em uma página.",
    // [Auto-translated] "Sets the location of navigation buttons on a page."
    navigationButtonsLocation: "Define a localização dos botões de navegação em uma página.",
    // [Auto-translated] "Enable the preview page with all or answered questions only."
    showPreviewBeforeComplete: "Habilite a página de visualização apenas com todas as perguntas ou com as respostas respondidas.",
    // [Auto-translated] "Adds the preview page as the last step to the table of contents and to the progress bar of the \"Completed pages\" type."
    showPreviewInNavigation: "Adiciona a página de pré-visualização como o último passo ao sumário e à barra de progresso do tipo \"Páginas concluídas\".",
    // "Applies to all questions within the survey. This setting can be overridden by title alignment rules at lower levels: panel, page, or question. A lower-level setting will override those on a higher level."
    questionTitleLocation: "Aplica-se a todas as perguntas do questionário. Essa configuração pode ser substituída por regras de alinhamento de título em níveis inferiores: painel, página ou pergunta. Uma configuração de nível inferior substituirá as de nível superior.",
    // [Auto-translated] "A symbol or a sequence of symbols indicating that an answer is required."
    requiredMark: "Um símbolo ou uma sequência de símbolos indicando que uma resposta é necessária.",
    // [Auto-translated] "Enter a number or letter with which you want to start numbering."
    questionStartIndex: "Introduza um número ou letra com o qual pretende iniciar a numeração.",
    // "Sets the location of an error message in relation to the question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box."
    questionErrorLocation: "Define o local de uma mensagem de erro em relação à pergunta com entrada inválida. Escolha entre: \"Top\" - um texto de erro é colocado na parte superior da caixa de perguntas; \"Inferior\" - um texto de erro é colocado na parte inferior da caixa de perguntas.",
    // [Auto-translated] "Select if you want the first input field on each page ready for text entry."
    autoFocusFirstQuestion: "Selecione se deseja que o primeiro campo de entrada em cada página esteja pronto para entrada de texto.",
    // [Auto-translated] "Displays letters (A, B, C, ...) next to choices in Radio Button Group, Checkboxes, and Image Picker questions. Respondents can select choices by pressing the corresponding letter keys. You can override this setting for individual questions."
    choiceShortcutsEnabled: "Exibe letras (A, B, C, ...) ao lado das opções no Grupo de Botões de Rádio, Caixas de Seleção e Seleção de Imagens. Os respondentes podem selecionar escolhas pressionando as teclas correspondentes das letras. Você pode sobrescrever essa configuração para perguntas individuais.",
    checkboxbase: {
      // [Auto-translated] "Displays letters (A, B, C, ...) next to choices and lets respondents select them by pressing the corresponding letter keys. The \"Inherit\" option uses the survey-level setting."
      choiceShortcutsEnabled: "Exibe as letras (A, B, C, ...) ao lado das opções e permite que os respondentes as selecionem pressionando as teclas correspondentes. A opção \"Herdar\" usa a configuração em nível de pesquisa."
    },
    // [Auto-translated] "Displays hints for available keyboard actions below questions. You can override this setting for individual questions."
    showKeyboardHints: "Exibe dicas para as ações disponíveis do teclado abaixo das perguntas. Você pode sobrescrever essa configuração para perguntas individuais.",
    // "Keeps the original order of questions or randomizes them. The effect of this setting is only visible in the Preview tab."
    questionOrder: "Mantém a ordem original das perguntas ou as randomiza. O efeito dessa configuração só é visível na guia Visualização.",
    // [Auto-translated] "For text entry questions only."
    maxTextLength: "Apenas para perguntas de entrada de texto.",
    // [Auto-translated] "For question comments only."
    maxCommentLength: "Apenas para comentários de perguntas.",
    // [Auto-translated] "Sets the number of displayed lines in text areas for question comments. If the input takes up more lines, the scroll bar appears."
    commentAreaRows: "Define o número de linhas exibidas nas áreas de texto para comentários de perguntas. Se a entrada ocupar mais linhas, a barra de rolagem será exibida.",
    // [Auto-translated] "Select if you want question comments and Long Text questions to auto-grow in height based on the entered text length."
    autoGrowComment: "Selecione se você deseja que os comentários de perguntas e as perguntas de texto longo aumentem automaticamente em altura com base no comprimento do texto inserido.",
    // [Auto-translated] "For question comments and Long Text questions only."
    allowResizeComment: "Apenas para comentários de perguntas e perguntas de texto longo.",
    // [Auto-translated] "Custom variables serve as intermediate or auxiliary variables used in form calculations. They take respondent inputs as source values. Each custom variable has a unique name and an expression it's based on."
    calculatedValues: "As variáveis personalizadas servem como variáveis intermediárias ou auxiliares usadas em cálculos de formulário. Eles tomam as entradas dos respondentes como valores de origem. Cada variável personalizada tem um nome exclusivo e uma expressão na qual se baseia.",
    // [Auto-translated] "Select if you wish the calculated value of the expression to be saved along with survey results."
    includeIntoResult: "Selecione se deseja que o valor calculado da expressão seja salvo junto com os resultados do questionário.",
    // [Auto-translated] "When selected, the value stays empty until the respondent completes the survey. Leave this setting off if the value needs to update as answers change, or if a condition, trigger, or other expression uses it during the survey."
    calculateOnComplete: "Quando selecionado, o valor permanece vazio até que o respondente complete a pesquisa. Deixe essa configuração desligada se o valor precisar ser atualizado conforme as respostas mudam, ou se uma condição, gatilho ou outra expressão o usar durante a pesquisa.",
    // "A trigger is an event or condition that is based on an expression. Once the expression is evaluated to \"true\", a trigger sets off an action. Such an action can optionally have a target question it affects."
    triggers: "Um gatilho é um evento ou condição baseado em uma expressão. Uma vez que a expressão é avaliada como \"verdadeira\", um gatilho desencadeia uma ação. Tal ação pode, opcionalmente, ter uma questão-alvo que afeta.",
    // [Auto-translated] "Choose whether or not to clear values for questions hidden by conditional logic and when to do it."
    clearInvisibleValues: "Escolha se deseja ou não limpar valores para perguntas ocultas pela lógica condicional e quando fazê-lo.",
    // "Choose from: \"On lost focus\" - the value is updated when the input field loses focus; \"While typing\" - the value is updated in real-time, as users are typing."
    textUpdateMode: "Escolha entre: \"Em foco perdido\" - o valor é atualizado quando o campo de entrada perde o foco; \"Ao digitar\" - o valor é atualizado em tempo real, à medida que os usuários digitam.",
    // [Auto-translated] "The left value serves as a column ID used in conditional rules, the right value is displayed to respondents."
    columns: "O valor esquerdo serve como um ID de coluna usado em regras condicionais, o valor direito é exibido aos respondentes.",
    // "The left value serves as a row ID used in conditional rules, the right value is displayed to respondents."
    rows: "O valor esquerdo serve como um ID de linha usado em regras condicionais, o valor direito é exibido aos respondentes.",
    // [Auto-translated] "Accepts CSS values (px, %, in, pt, etc.)."
    columnMinWidth: "Aceita valores CSS (px, %, in, pt, etc.).",
    // [Auto-translated] "Accepts CSS values (px, %, in, pt, etc.)."
    rowTitleWidth: "Aceita valores CSS (px, %, in, pt, etc.).",
    // "Visible only if at least one column displays total values set with \"Aggregation method\" or \"Total value expression\"."
    totalText: "Visível apenas quando pelo menos uma coluna tiver tipo total ou expressão total.",
    // "Sets the location of an error message in relation to a cell with invalid input. The \"Inherit\" option applies the setting from the \"Error message alignment\" property."
    cellErrorLocation: "Define o local de uma mensagem de erro em relação a uma célula com entrada inválida. A opção \"Herdar\" aplica a configuração da propriedade \"Alinhamento da mensagem de erro\".",
    // "Sets the location of error messages for questions nested in detail sections. The \"Inherit\" option applies the setting from the \"Error message alignment\" property."
    detailErrorLocation: "Define o local das mensagens de erro para perguntas aninhadas em seções de detalhes. A opção \"Herdar\" aplica a configuração da propriedade \"Alinhamento da mensagem de erro\".",
    // "When the \"Prevent duplicate responses\" property is enabled, a respondent attempting to submit a duplicate entry will receive the following error message."
    keyDuplicationError: "Quando a propriedade \"Impedir respostas duplicadas\" está habilitada, um respondente tentando enviar uma entrada duplicada receberá a seguinte mensagem de erro.",
    matrixdropdown: {
      // [Auto-translated] "When the \"Prevent duplicate responses\" property is enabled for a matrix column, a respondent attempting to submit a duplicate entry will receive the following error message."
      keyDuplicationError: "Quando a propriedade \"Impedir respostas duplicadas\" estiver ativada para uma coluna de matriz, um respondente que tentar enviar uma entrada duplicada receberá a seguinte mensagem de erro."
    },
    // [Auto-translated] "Allows you to calculate total values based on an expression. The expression can include basic calculations (`{q1_id} + {q2_id}`), Boolean expressions (`{age} > 60`) and functions ('iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc.)."
    totalExpression: "Permite calcular valores totais com base em uma expressão. A expressão pode incluir cálculos básicos ('{q1_id} + {q2_id}'), expressões booleanas ('{age} > 60') e funções ('iif()', 'today()', 'age()', 'min()', 'max()', 'avg()', etc.).",
    // "Reference a column ID to require a user to provide a unique response for each question within the specified column."
    keyName: "Se a coluna especifica contiver valores idênticos, o questionário lançará o \"Valor de chave não exclusivo\" erro.",
    // "Type a subtitle."
    description: "Digite uma legenda.",
    // [Auto-translated] "Choose a language to begin creating your survey. To add a translation, switch to a new language and translate the original text here or in the Translations tab."
    locale: "Escolha um idioma para começar a criar seu questionário. Para adicionar uma tradução, alterne para um novo idioma e traduza o texto original aqui ou na guia Traduções.",
    // "Sets the location of a detail section in relation to a row. Choose from: \"None\" - no detail section is added; \"Under the row\" - a detail section is placed under each row of the matrix; \"Under the row, display one detail section only\" - a detail section is displayed under a single row only, the remaining sections are collapsed."
    detailPanelMode: "Define o local de uma seção de detalhes em relação a uma linha. Escolha entre: \"Nenhum\" - nenhuma expansão é adicionada; \"Sob a linha\" - uma expansão de linha é colocada sob cada linha da matriz; \"Sob a linha, exibir apenas uma expansão de linha\" - uma expansão é exibida em uma única linha apenas, as expansões de linha restantes são recolhidas.",
    // "Choose from: \"None\" - image maintains its original size; \"Contain\" - image is resized to fit while maintaining its aspect ratio; \"Cover\" - image fills the entire box while maintaining its aspect ratio; \"Fill\" - image is stretched to fill the box without maintaining its aspect ratio."
    imageFit: "Escolha entre: \"Nenhum\" - a imagem mantém seu tamanho original; \"Conter\" - a imagem é redimensionada para se ajustar, mantendo sua proporção; \"Capa\" - a imagem preenche toda a caixa, mantendo sua proporção; \"Preencher\" - a imagem é esticada para preencher a caixa sem manter sua proporção.",
    // "The \"Inherit\" option applies a survey-level setting (\"Disabled\" by default)."
    autoGrow: "Aumenta gradualmente a altura do campo de entrada à medida que os dados são inseridos. Substitui a configuração \"Altura do campo de entrada (em linhas)\".",
    // [Auto-translated] "The \"Inherit\" option applies a survey-level setting (\"Enabled\" by default)."
    allowResize: "A opção \"Herdar\" aplica uma configuração de nível de pesquisa (\"Ativado\" por padrão).",
    // [Auto-translated] "A time interval in seconds after which the survey auto-advances to the \"Thank You\" page. When set to 0, counts the time spent on the survey."
    timeLimit: "Um intervalo de tempo em segundos após o qual a pesquisa avança automaticamente para a página \"Obrigado\". Quando definido como 0, conta o tempo gasto na pesquisa.",
    // [Auto-translated] "A time interval in seconds after which the survey auto-advances to the next page. Hides the \"Previous\" navigation button. When set to 0, counts the time spent on the current page."
    timeLimitPerPage: "Um intervalo de tempo em segundos após o qual a pesquisa avança automaticamente para a próxima página. Oculta o botão de navegação \"Anterior\". Quando definido como 0, conta o tempo gasto na página atual.",
    // [Auto-translated] "Enable this option to trigger validation when a user focuses on an empty input field and then leaves it without making any changes."
    validateVisitedEmptyFields: "Ative essa opção para disparar a validação quando um usuário se concentrar em um campo de entrada vazio e deixá-lo sem fazer alterações.",
    page: {
      // "A page ID that is not visible to respondents."
      name: "Um código de página que não é visível para os respondentes.",
      // "Type a page subtitle."
      description: "Digite um subtítulo de página.",
      // "A caption displayed on a navigation button in the progress bar or table of contents (TOC). If you leave this field empty, the navigation button will use the page title or page name. To enable the progress bar or TOC, go to \"Survey\" → \"Navigation\"."
      navigationTitle: "Uma legenda exibida em um botão de navegação na barra de progresso ou sumário. Se você deixar esse campo vazio, o botão de navegação usará o título ou o nome da página. Para ativar a barra de progresso ou sumário, vá para \"Pesquisa\" → \"Navegação\".",
      // "A time interval in seconds after which the survey auto-advances to the next page. Hides the \"Previous\" navigation button. When set to 0, counts the time spent on the current page."
      timeLimit: "Um intervalo de tempo em segundos após o qual o questionário avança automaticamente para a próxima página.",
      // "Use the magic wand icon to set a conditional rule that determines page visibility."
      visibleIf: "Use o ícone de varinha mágica para definir uma regra condicional que determina a visibilidade da página.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the page."
      enableIf: "Use o ícone de varinha mágica para definir uma regra condicional que desabilita o modo somente leitura da página.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "Use o ícone de varinha mágica para definir uma regra condicional que impeça o envio de questionários, a menos que pelo menos uma pergunta aninhada tenha uma resposta.",
      // "Applies to all questions within this page. When set to \"Hidden\", it also hides question descriptions. If you want to override this setting, define title alignment rules for individual questions or panels. The \"Inherit\" option applies the survey-level setting (\"Top\" by default)."
      questionTitleLocation: "Aplica-se a todas as perguntas dentro desta página. Se você quiser substituir essa configuração, defina regras de alinhamento de título para perguntas ou painéis individuais. A opção \"Herdar\" aplica a configuração de nível de pesquisa (\"Superior\" por padrão).",
      // [Auto-translated] "Sets consistent width for question titles when they are aligned to the left of their question boxes. Accepts CSS values (px, %, in, pt, etc.)."
      questionTitleWidth: "Define largura consistente para títulos de perguntas quando eles estão alinhados à esquerda de suas caixas de perguntas. Aceita valores CSS (px, %, in, pt, etc.).",
      // "Sets the location of an error message in relation to the question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box. The \"Inherit\" option applies the survey-level setting (\"Top\" by default)."
      questionErrorLocation: "Define o local de uma mensagem de erro em relação à pergunta com entrada inválida. Escolha entre: \"Top\" - um texto de erro é colocado na parte superior da caixa de perguntas; \"Inferior\" - um texto de erro é colocado na parte inferior da caixa de perguntas. A opção \"Herdar\" aplica a configuração de nível de pesquisa (\"Superior\" por padrão).",
      // "Keeps the original order of questions or randomizes them. The \"Inherit\" option applies the survey-level setting (\"Original\" by default). The effect of this setting is only visible in the Preview tab."
      questionOrder: "Mantém a ordem original das perguntas ou as randomiza. A opção \"Herdar\" aplica a configuração de nível de pesquisa (\"Original\" por padrão). O efeito dessa configuração só é visível na guia Visualização.",
      // "Sets the visibility of navigation buttons on the page. The \"Inherit\" option applies the survey-level setting, which defaults to \"Visible\"."
      showNavigationButtons: "Define a visibilidade dos botões de navegação na página. A opção \"Herdar\" aplica a configuração de nível de pesquisa, que tem como padrão \"Visível\".",
      // [Auto-translated] "This table lets you configure each grid column on the page. It automatically sets the width percentage for each column based on the maximum number of elements in a row. To customize the grid layout, manually adjust these values and define the title width for all questions in each column."
      gridLayoutColumns: "Esta tabela permite configurar cada coluna de grade na página. Ele define automaticamente a porcentagem de largura para cada coluna com base no número máximo de elementos em uma linha. Para personalizar o layout da grade, ajuste manualmente esses valores e defina a largura do título para todas as perguntas em cada coluna.",
      // [Auto-translated] "Specifies how questions on this page appear when they are read-only. \"Read-Only\" displays the questions with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the survey (\"Read-Only\" by default)."
      readOnlyMode: "Especifica como as perguntas nesta página aparecem quando são somente leitura. \"Somente leitura\" exibe as perguntas com seus controles de entrada habituais, mas desativado para edição. \"Visualizar\" exibe as respostas como texto ou outros elementos não interativos. \"Herdar\" usa o modo definido para a pesquisa (\"Somente leitura\" por padrão)."
    },
    // [Auto-translated] "Sets the location of a timer on a page."
    timerLocation: "Define a localização de um cronômetro em uma página.",
    // "Choose from: \"Locked\" - users cannot expand or collapse entries; \"Collapse all\" - all entries start in a collapsed state; \"Expand all\" - all entries start in an expanded state; \"First expanded\" - only the first entry is initially expanded. Applies if \"Entry display mode\" is set to \"List\" and the \"Entry title pattern\" property is specified."
    panelsState: "Escolha entre: \"Bloqueado\" - os usuários não podem expandir ou recolher painéis; \"Recolher tudo\" - todos os painéis começam em estado colapsado; \"Expandir tudo\" - todos os painéis começam em um estado expandido; \"Primeiro expandido\" - apenas o primeiro painel é inicialmente expandido.",
    // [Auto-translated] "Enter a shared property name within the array of objects that contains the image or video file URLs you want to display in the choice list."
    imageLinkName: "Insira um nome de propriedade compartilhada na matriz de objetos que contém as URLs de arquivo de imagem ou vídeo que você deseja exibir na lista de opções.",
    // "The left value serves as an item ID used in conditional rules, the right value is displayed to respondents."
    choices: "O valor esquerdo serve como um ID de item usado em regras condicionais, o valor direito é exibido aos respondentes.",
    // [Auto-translated] "Type a user-friendly title to display."
    title: "Digite um título amigável para exibir.",
    // [Auto-translated] "Ensures that users won't complete the survey until files are uploaded."
    waitForUpload: "Garante que os usuários não concluam a pesquisa até que os arquivos sejam carregados.",
    // [Auto-translated] "Accepts CSS values (px, %, in, pt, etc.)."
    minWidth: "Aceita valores CSS (px, %, in, pt, etc.).",
    // [Auto-translated] "Accepts CSS values (px, %, in, pt, etc.)."
    maxWidth: "Aceita valores CSS (px, %, in, pt, etc.).",
    // "Accepts CSS values (px, %, in, pt, etc.)."
    width: "Aceita valores CSS (px, %, in, pt, etc.).",
    // "A join identifier is a custom key that you can assign to several questions to link them together and sync their values. These values will be merged into a single array or object and stored in survey results using the key as the property name."
    valueName: "Se você não definir esta propriedade, a resposta será armazenada em um campo especificado pela propriedade Nome.",
    // [Auto-translated] "A value displayed in HTML questions and in the dynamic titles and descriptions of survey elements when the question value is empty."
    defaultDisplayValue: "Um valor exibido em perguntas HTML e nos títulos dinâmicos e descrições de elementos de pesquisa quando o valor da pergunta está vazio.",
    // [Auto-translated] "In single- and multiple-selection question types, each choice option has an ID and display value. When selected, this setting shows a display value instead of an ID value in HTML questions and dynamic titles and descriptions of survey elements."
    useDisplayValuesInDynamicTexts: "Nos tipos de pergunta de seleção única e múltipla, cada opção de opção tem um ID e um valor de exibição. Quando selecionada, essa configuração mostra um valor de exibição em vez de um valor de ID em perguntas HTML e títulos dinâmicos e descrições de elementos de pesquisa.",
    // "Choose whether or not to clear question values hidden by conditional logic and when to do it. The \"Inherit\" option applies the survey-level setting (\"Upon survey completion\" by default)."
    clearIfInvisible: "Escolha se deseja ou não limpar valores de pergunta ocultos pela lógica condicional e quando fazê-lo. A opção \"Herdar\" aplica a configuração no nível do questionário (\"Após a conclusão do questionário\" por padrão).",
    // "Choose from: \"All\" - copies all choice options from the selected question; \"Selected\" - dynamically copies only selected choice options; \"Unselected\" - dynamically copies only unselected choice options. The \"None\" and \"Other\" options are copied by default if enabled in the source question."
    choicesFromQuestionMode: "Escolha entre: \"Todos\" - copia todas as opções de escolha da pergunta selecionada; \"Selecionado\" - copia dinamicamente apenas as opções de escolha selecionadas; \"Não selecionado\" - copia dinamicamente apenas as opções de escolha não selecionadas. As opções \"Nenhum\" e \"Outros\" são copiadas por padrão se ativadas na pergunta de origem.",
    // [Auto-translated] "In single- and multiple-selection question types, each choice option has an ID and display value. This setting specifies which matrix column or panel question should provide the IDs."
    choiceValuesFromQuestion: "Nos tipos de pergunta de seleção única e múltipla, cada opção de escolha tem um ID e um valor de exibição. Essa configuração especifica qual pergunta de matriz, coluna ou painel deve fornecer as IDs.",
    // [Auto-translated] "In single- and multiple-selection question types, each choice option has an ID and display value. This setting specifies which matrix column or panel question should provide the display texts."
    choiceTextsFromQuestion: "Nos tipos de pergunta de seleção única e múltipla, cada opção de escolha tem um ID e um valor de exibição. Essa configuração especifica qual coluna de matriz ou pergunta de painel deve fornecer os textos de exibição.",
    // [Auto-translated] "Select to let respondents add their own choices if the desired option isn't available in the dropdown. Custom choices will only be stored temporarily for the duration of the current browser session."
    allowCustomChoices: "Selecione para permitir que os respondentes adicionem suas próprias opções se a opção desejada não estiver disponível na lista suspensa. As opções personalizadas serão armazenadas apenas temporariamente durante a sessão atual do navegador.",
    // [Auto-translated] "When selected, users can include additional input in a separate comment box."
    showOtherItem: "Quando selecionada, os usuários podem incluir entrada adicional em uma caixa de comentário separada.",
    // "Displays each special choice option (\"None\", \"Other\", \"Select All\") on a new line, even when using a multiple-column layout."
    separateSpecialChoices: "Exibe cada opção de opção especial (\"Nenhuma\", \"Outra\", \"Selecionar Tudo\") em uma nova linha, mesmo ao usar um layout de várias colunas.",
    // [Auto-translated] "Specify the location within the service dataset where the target array of objects is located. Leave empty if the URL already points to the array."
    path: "Especifique o local dentro do conjunto de dados de serviço onde a matriz de objetos de destino está localizada. Deixe em branco se a URL já apontar para a matriz.",
    choicesbyurl: {
      // "Enter a uniform property name within the array of objects whose value will be stored as a response in survey results."
      valueName: "Nome"
    },
    // [Auto-translated] "Enter a uniform property name within the array of objects that contains the values you want to display in the choice list."
    titleName: "Insira um nome de propriedade uniforme dentro da matriz de objetos que contém os valores que você deseja exibir na lista de opções.",
    // [Auto-translated] "Select to allow the service to return an empty response or array."
    allowEmptyResponse: "Selecione esta opção para permitir que o serviço retorne uma resposta ou matriz vazia.",
    // [Auto-translated] "Use the magic wand icon to set a conditional rule that determines the visibility of all choice options."
    choicesVisibleIf: "Use o ícone de varinha mágica para definir uma regra condicional que determina a visibilidade de todas as opções de escolha.",
    // [Auto-translated] "The left value serves as an item ID used in conditional rules, the right value is displayed to respondents."
    rateValues: "O valor esquerdo serve como um ID de item usado em regras condicionais, o valor direito é exibido aos respondentes.",
    rating: {
      // "\"Auto\" selects between the \"Buttons\" and \"Dropdown\" modes based on the available width. When the width is insufficient to display buttons, the question displays a dropdown."
      displayMode: "\"Auto\" seleciona entre os modos \"Botões\" e \"Dropdown\" com base na largura disponível. Quando a largura é insuficiente para exibir botões, a pergunta exibe uma lista suspensa."
    },
    // [Auto-translated] "Allows you to connect questions that produce results in different formats. When such questions are linked together using a join identifier, this shared property stores selected question values."
    valuePropertyName: "Permite conectar perguntas que produzem resultados em diferentes formatos. Quando essas perguntas são vinculadas usando um identificador de junção, essa propriedade compartilhada armazena valores de pergunta selecionados.",
    // [Auto-translated] "Select if you want to update the drop-down menu contents to match the search query that a user is typing in the input field."
    searchEnabled: "Selecione se deseja atualizar o conteúdo do menu suspenso para corresponder à consulta de pesquisa que um usuário está digitando no campo de entrada.",
    // [Auto-translated] "A value to save in survey results when respondents give a positive answer."
    valueTrue: "Um valor a guardar nos resultados do inquérito quando os inquiridos dão uma resposta positiva.",
    // [Auto-translated] "A value to save in survey results when respondents give a negative answer."
    valueFalse: "Um valor a guardar nos resultados do inquérito quando os inquiridos dão uma resposta negativa.",
    // [Auto-translated] "It's not recommended that you disable this option as it overrides the Preview image and makes it hard for a user to understand whether the files have been uploaded."
    showPreview: "Não é recomendável desabilitar essa opção, pois ela substitui a imagem de visualização e torna difícil para o usuário entender se os arquivos foram carregados.",
    // [Auto-translated] "Adds a dropdown to each ranked choice to set its position without dragging."
    rankDropdownEnabled: "Adiciona um menu suspenso a cada escolha ranqueada para definir sua posição sem arrastar.",
    // [Auto-translated] "Enable to rank only selected choices. Users will drag selected items from the choice list to order them within the ranking area."
    selectToRankEnabled: "Habilite para classificar apenas as opções selecionadas. Os usuários arrastarão os itens selecionados da lista de opções para ordená-los dentro da área de classificação.",
    // [Auto-translated] "Enter a list of choices that will be suggested to the respondent during input."
    dataList: "Insira uma lista de opções que serão sugeridas ao respondente durante a entrada.",
    // [Auto-translated] "The setting only resizes the input fields and doesn't affect the width of the question box."
    inputSize: "A configuração redimensiona apenas os campos de entrada e não afeta a largura da caixa de pergunta.",
    // [Auto-translated] "Sets consistent width for all item labels. Accepts CSS values (px, %, in, pt, etc.)."
    itemTitleWidth: "Define a largura consistente para todos os rótulos de item. Aceita valores CSS (px, %, in, pt, etc.).",
    // "Select how to align input value within the field. The default setting \"Auto\" aligns the input value to the right if currency or numeric masking is applied and to the left if not."
    inputTextAlignment: "Selecione como alinhar o valor de entrada dentro do campo. A configuração padrão \"Auto\" alinha o valor de entrada à direita se o mascaramento de moeda ou numérico for aplicado e à esquerda se não.",
    // [Auto-translated] "Serves as a substitute when the image cannot be displayed on a user's device and for accessibility purposes."
    altText: "Serve como um substituto quando a imagem não pode ser exibida no dispositivo de um usuário e para fins de acessibilidade.",
    // "Defines the color of the selected emoji when the Rating icon type is set to \"Smileys\". Choose between: \"Default\" - the selected emoji appears in default survey color; \"Scale\" - the selected emoji inherits color from the rating scale."
    rateColorMode: "Define a cor do emoji selecionado quando o tipo de ícone Classificação é definido como \"Smileys\". Escolha entre: \"Padrão\" - o emoji selecionado aparece na cor padrão do questionário; \"Escala\" - o emoji selecionado herda a cor da escala de classificação.",
    expression: {
      // "An expression ID that is not visible to respondents."
      name: "Um ID de expressão que não está visível para os respondentes.",
      // "Type an expression subtitle."
      description: "Digite um subtítulo de expressão.",
      // "An expression can include basic calculations (`{q1_id} + {q2_id}`), conditions (`{age} > 60`), and functions ('iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc.)."
      expression: "Uma expressão pode incluir cálculos básicos ('{q1_id} + {q2_id}'), condições ('{age} > 60') e funções ('iif()', 'today()', 'age()', 'min()', 'max()', 'avg()', etc.)."
    },
    // "Select to store the \"Other\" option value as a separate property in survey results."
    storeOthersAsComment: "Selecione para armazenar o valor da opção \"Outro\" como uma propriedade separada nos resultados da pesquisa.",
    // "Use {0} as a placeholder for the actual value."
    format: "Utilizar {0} como um espaço reservado para o valor real.",
    // [Auto-translated] "Select \"Custom\" to add your own file extensions on top of the predefined categories."
    acceptedCategories: "Selecione \"Custom\" para adicionar suas próprias extensões de arquivo sobre as categorias predefinidas.",
    // [Auto-translated] "Enter file extensions separated by commas (e.g., .csv, .xml)."
    acceptedTypes: "Insira extensões de arquivo separadas por vírgulas (por exemplo, .csv, .xml).",
    // "Arranges choice options in a multi-column layout. When set to 0, the options are displayed in a single line. Applies only to columns with \"Cell input type\" set to Radio Button Group or Checkboxes."
    columnColCount: "Aplicável apenas aos tipos de célula Grupo de Rádio e Caixa de Seleção.",
    // "Select the data type that the user's browser can retrieve. This data is sourced either from past values entered by the user or from pre-configured values if any have been saved by the user for autocompletion."
    autocomplete: "Consulte o [autocompleto](https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/autocomplete) descrição do atributo para mais informações.",
    // "Applies when \"File source type\" is \"Local file\" or when camera is unavailable"
    filePlaceholder: "Aplica-se quando \"Tipo de origem\" é \"Arquivos locais\" ou quando a câmera não está disponível",
    // "Applies when \"File source type\" is \"Camera\"."
    photoPlaceholder: "Aplica-se quando \"Tipo de origem\" é \"Câmera\".",
    // "Applies when \"File source type\" is \"Local file or camera\"."
    fileOrPhotoPlaceholder: "Aplica-se quando \"Tipo de origem\" é \"Arquivos locais ou câmera\".",
    // "Arranges choice options in a multi-column layout. When set to 0, the options are displayed in a single line."
    colCount: "Organiza as opções de escolha em um layout de várias colunas. Quando definido como 0, as opções são exibidas em uma única linha.",
    multipletext: {
      // [Auto-translated] "Arranges text boxes in a multi-column layout."
      colCount: "Organiza caixas de texto em um layout de várias colunas."
    },
    masksettings: {
      // "Select if you want to store the question value with an applied mask in survey results."
      saveMaskedValue: "Selecione se deseja armazenar o valor da pergunta com uma máscara aplicada nos resultados do questionário."
    },
    regionalformat: {
      // [Auto-translated] "A region whose formats apply to date-time, numeric, and currency input masks. If not specified, the survey language is used."
      locale: "Uma região cujos formatos se aplicam a máscaras de entrada de data, hora numérica e moeda. Se não especificado, a linguagem da pesquisa é utilizada.",
      // [Auto-translated] "Overrides the region's date format used in input masks. The pattern can contain separator characters and the following placeholders:<br>`m` - Month number.<br>`mm` - Month number, with a leading zero for single-digit values.<br>`d` - Day of the month.<br>`dd` - Day of the month, with a leading zero for single-digit values.<br>`yy` - The last two digits of the year.<br>`yyyy` - Four-digit year."
      datePattern: "Sobrepõe o formato de data da região usado nas máscaras de entrada. O padrão pode conter caracteres separadores e os seguintes marcadores de posição: <br>'m' - Número do mês.<br> 'mm' - Número do mês, com zero à esquerda para valores de um dígito. <br>'d' - Dia do mês. <br>'dd' - Dia do mês, com zero à esquerda para valores de um dígito. <br>'yy' - Os dois últimos dígitos do ano. <br>'yyy' - Ano de quatro dígitos.",
      // [Auto-translated] "Overrides the region's time format used in input masks. The pattern can contain separator characters and the following placeholders:<br>`H` - Hours in 24-hour format.<br>`HH` - Hours in 24-hour format, with a leading zero for single-digit values.<br>`h` - Hours in 12-hour format.<br>`hh` - Hours in 12-hour format, with a leading zero for single-digit values.<br>`MM` - Minutes.<br>`ss` - Seconds.<br>`TT` - 12-hour clock period in uppercase (AM/PM).<br>`tt` - 12-hour clock period in lowercase (am/pm)."
      timePattern: "Anula o formato de tempo da região usado nas máscaras de entrada. O padrão pode conter caracteres separadores e os seguintes marcadores de posição: <br>'H' - Horas no formato de 24 horas.<br> 'HH' - Horas no formato de 24 horas, com zero inicial para valores de um dígito. <br>'h' - Horas no formato de 12 horas. <br>'hh' - Horas no formato de 12 horas, com zero à esquerda para valores de um dígito. <br>'MM' - Minutos. <br>'ss' - Segundos. <br>'TT' - Período de relógio de 12 horas em maiúsculas (AM/PM). <br>'tt' - Período de relógio de 12 horas em minúsculas (am/pm).",
      // [Auto-translated] "Overrides the symbol the region uses to separate the fractional part from the integer part of a displayed number in input masks."
      decimalSeparator: "Sobrepõe o símbolo que a região usa para separar a parte fracionária da parte inteira de um número exibido nas máscaras de entrada.",
      // [Auto-translated] "Overrides the symbol the region uses to separate the digits of a large number into groups of three in input masks."
      thousandsSeparator: "Sobrepõe o símbolo que a região usa para separar os dígitos de um grande número em grupos de três em máscaras de entrada.",
      // [Auto-translated] "Overrides the region's currency symbol or code used in input masks."
      currencySymbol: "Sobrepõe o símbolo ou código de moeda da região usado nas máscaras de entrada.",
      // [Auto-translated] "Overrides the region's currency pattern used in input masks. The pattern can contain the following placeholders:<br>`@` - Currency symbol or code.<br>`#` - Number.<br>`-` - Position of the minus sign in negative values (if omitted, the minus sign is placed at the beginning)."
      currencyPattern: "Sobrepõe o padrão monetário da região usado nas máscaras de entrada. O padrão pode conter os seguintes marcadores de posição: <br>'@' - Símbolo ou código de moeda.<br> '#' - Número. <br>'-' - Posição do sinal de menos em valores negativos (se omitido, o sinal de menos é colocado no início)."
    },
    patternmask: {
      // "The pattern can contain string literals and the following placeholders: `9` - for a digit; `a` - for an upper- or lower-case letter; `#` - for a digit or an upper- or lower-case letter. Use backslash `\\` to escape a character."
      pattern: "O padrão pode conter literais de cadeia de caracteres e os seguintes espaços reservados: '9' - para um dígito; «a» - para uma letra maiúscula ou minúscula; '#' - para um dígito ou uma letra maiúscula ou minúscula. Use barra invertida '\\' para escapar de um personagem."
    },
    datetimemask: {
      // "The pattern can contain separator characters and the following placeholders:<br>`m` - Month number.<br>`mm` - Month number, with leading zero for single-digit values.<br>`d` - Day of the month.<br>`dd` - Day of the month, with leading zero for single-digit values.<br>`yy` - The last two digits of the year.<br>`yyyy` - Four-digit year.<br>`H` - Hours in 24-hour format.<br>`HH` - Hours in 24-hour format, with leading zero for single-digit values.<br>`h` - Hours in 12-hour format.<br>`hh` - Hours in 12-hour format, with leading zero for single-digit values.<br>`MM` - Minutes.<br>`ss` - Seconds.<br>`TT` - 12-hour clock period in upper case (AM/PM).<br>`tt` - 12-hour clock period in lower case (am/pm)."
      pattern: "O padrão pode conter caracteres separadores e os seguintes espaços reservados:<br>'m' - Número do mês.<br>'mm' - Número do mês, com zero à esquerda para valores de um dígito. <br>'d' - Dia do mês. <br>'dd' - Dia do mês, com zero à esquerda para valores de um dígito. <br>'yy' - Os dois últimos dígitos do ano. <br>'yyyy' - Ano de quatro dígitos. <br>'H' - Horas em formato de 24 horas. <br>'HH' - Horas em formato de 24 horas, com zero à esquerda para valores de um dígito. <br>'h' - Horas em formato de 12 horas. <br>'hh' - Horas em formato de 12 horas, com zero à esquerda para valores de um dígito. <br>'MM' - Minutos. <br>'ss' - Segundos. <br>'TT' - Relógio de 12 horas em caixa alta (AM/PM). <br>'tt' - Relógio de 12 horas em minúsculas (am/pm)."
    },
    numericmask: {
      // "A symbol used to separate the fractional part from the integer part of a displayed number."
      decimalSeparator: "Um símbolo usado para separar a parte fracionária da parte inteira de um número exibido.",
      // "A symbol used to separate the digits of a large number into groups of three."
      thousandsSeparator: "Um símbolo usado para separar os dígitos de um grande número em grupos de três.",
      // "Limits how many digits to retain after the decimal point for a displayed number."
      precision: "Limita quantos dígitos devem ser retidos após o ponto decimal de um número exibido.",
      // [Auto-translated] "Displays trailing zeros in the fractional part up to the specified precision. For example, with a precision of 2, an input value of 1.2 is displayed as 1.20."
      showTrailingZeros: "Exibe zeros finais na parte fracionária até a precisão especificada. Por exemplo, com precisão 2, um valor de entrada de 1,2 é exibido como 1,20."
    },
    currencymask: {
      // [Auto-translated] "A currency symbol or code displayed with the value. The region's symbol is used by default. Clear this property to display no symbol."
      currencySymbol: "Um símbolo ou código de moeda exibido com o valor. O símbolo da região é usado por padrão. Limpe essa propriedade para não exibir nenhum símbolo.",
      // [Auto-translated] "Specifies the positions of the number, currency symbol, and minus sign. The pattern can contain the following placeholders:<br>`@` - Currency symbol or code.<br>`#` - Number.<br>`-` - Position of the minus sign in negative values (if omitted, the minus sign is placed at the beginning)."
      currencyPattern: "Especifica as posições do número, símbolo da moeda e sinal de menos. O padrão pode conter os seguintes marcadores de posição: <br>'@' - Símbolo ou código de moeda.<br> '#' - Número. <br>'-' - Posição do sinal de menos em valores negativos (se omitido, o sinal de menos é colocado no início)."
    },
    theme: {
      // "This setting applies only to questions outside of a panel."
      isPanelless: "Essa configuração se aplica somente a perguntas fora de um painel.",
      // "Sets a supplementary color that highlights key survey elements."
      primaryColor: "Define uma cor suplementar que destaca os principais elementos de levantamento topográfico.",
      // "Adjusts the transparency of panels and question boxes relative to the survey background."
      panelBackgroundTransparency: "Ajusta a transparência dos painéis e caixas de perguntas em relação ao plano de fundo da pesquisa.",
      // "Adjusts the transparency of input elements relative to the survey background."
      questionBackgroundTransparency: "Ajusta a transparência dos elementos de entrada em relação ao plano de fundo do questionário.",
      // "Sets the corner radius for all rectangular elements. Enable the Advanced Mode if you want to set individual corner radius values for input elements or panels and question boxes."
      cornerRadius: "Define o raio do canto para todos os elementos retangulares. Ative o Modo Avançado se quiser definir valores de raio de canto individuais para elementos de entrada ou painéis e caixas de perguntas.",
      // [Auto-translated] "Sets the main background color of the survey."
      "--sjs2-color-utility-surface-survey": "Define a cor principal de fundo da pesquisa."
    },
    header: {
      // "The \"Same as container\" option auto-adjusts the header content area width to fit into the HTML element the survey is placed in."
      inheritWidthFrom: "A opção \"Igual ao contêiner\" ajusta automaticamente a largura da área de conteúdo do cabeçalho para caber no elemento HTML em que a pesquisa é colocada.",
      // [Auto-translated] "The width of the header area that contains the survey title and description, measured in pixels."
      textAreaWidth: "A largura da área do cabeçalho que contém o título e a descrição da pesquisa, medida em pixels.",
      // [Auto-translated] "When enabled, the top of the survey overlays the bottom of the header."
      overlapEnabled: "Quando ativado, a parte superior da pesquisa se sobrepõe à parte inferior do cabeçalho.",
      // [Auto-translated] "When set to 0, the height is calculated automatically to accommodate the header's content."
      mobileHeight: "Quando definido como 0, a altura é calculada automaticamente para acomodar o conteúdo do cabeçalho."
    },
    // "The \"Same as container\" option auto-adjusts the progress bar area width to fit into the HTML element the survey is placed in."
    progressBarInheritWidthFrom: "A opção \"Igual ao contêiner\" ajusta automaticamente a largura da área da barra de progresso para caber no elemento HTML em que a pesquisa é colocada.",
    // [Auto-translated] "Used when the 'Survey layout' is set to 'Single input field per page'. In this layout, the matrix is split so that each input field appears on a separate page. Use the {rowIndex} placeholder to insert auto numbering, {rowTitle} or {rowName} to reference the row's title or ID, and {row.columnid} to include the value of a specific matrix column."
    singleInputTitleTemplate: "Usado quando o 'Layout da pesquisa' está definido como 'Campo de entrada único por página'. Nesse layout, a matriz é dividida para que cada campo de entrada apareça em uma página separada. Use o espaço reservado {rowIndex} para inserir numeração automática, {rowTitle} ou {rowName} para fazer referência ao título ou ID da linha e {row.columnid} para incluir o valor de uma coluna de matriz específica."
  },
  // Properties
  p: {
    title: {
      // "title"
      name: "título",
      // "Leave it empty, if it is the same as 'Name'"
      title: "Deixar vazio se for o mesmo que 'Nome'"
    },
    // "Allow multiple selection"
    multiSelect: "Permitir escolha múltipla",
    // "Show image and video captions"
    showLabel: "Mostrar legenda das imagens",
    // [Auto-translated] "Swap the order of Yes and No"
    swapOrder: "Troque a ordem de Sim e Não",
    // "Value"
    value: "Valor",
    // [Auto-translated] "Tab alignment"
    tabAlign: "Alinhamento de tabulação",
    // [Auto-translated] "File source type"
    sourceType: "Tipo de fonte do arquivo",
    // [Auto-translated] "Default camera"
    cameraFacingMode: "Câmera padrão",
    // [Auto-translated] "Fit to container"
    fitToContainer: "Ajuste ao contêiner",
    // [Auto-translated] "Set value expression"
    setValueExpression: "Definir expressão de valor",
    // "Description"
    description: "Descrição", // Auto-generated string
    // "Logo fit"
    logoFit: "Ajustar o logo",
    // "Pages"
    pages: "páginas", // Auto-generated string
    // "Questions"
    questions: "questões", // Auto-generated string
    // "Triggers"
    triggers: "Condições",
    // "Custom variables"
    calculatedValues: "Valores calculados",
    // "Survey id"
    surveyId: "Identificação do questionário", // Auto-generated string
    // "Survey post id"
    surveyPostId: "Identificação da publicação do questionário", // Auto-generated string
    // "Survey show data saving"
    surveyShowDataSaving: "Mostrar economia de dados do questionário", // Auto-generated string
    // "Question description alignment"
    questionDescriptionLocation: "Descrição da localização do questionário",
    // "Progress bar type"
    progressBarType: "Tipo de barra de progresso", // Auto-generated string
    // [Auto-translated] "Show table of contents (TOC)"
    showTOC: "Mostrar índice (TOC)",
    // [Auto-translated] "TOC alignment"
    tocLocation: "Alinhamento do sumário",
    // "Question title pattern"
    questionTitlePattern: "Padrão de título da pergunta", // Auto-generated string
    // "Survey width mode"
    widthMode: "Modo de largura",
    // "Show brand info"
    showBrandInfo: "Mostrar informações da marca", // Auto-generated string
    // "Use display values in dynamic texts"
    useDisplayValuesInDynamicTexts: "Usar valores de exibição em textos dinâmicos",
    // "Visible if"
    visibleIf: "Visível se", // Auto-generated string
    // "Default value expression"
    defaultValueExpression: "Valor de expressão pré-definida",
    // "Required if"
    requiredIf: "Obrigatório se", // Auto-generated string
    // [Auto-translated] "Reset value if"
    resetValueIf: "Redefinir valor se",
    // [Auto-translated] "Set value if"
    setValueIf: "Defina o valor se",
    // "Validation rules"
    validators: "Validadores",
    // "Bindings"
    bindings: "ligações", // Auto-generated string
    // "Render as"
    renderAs: "renderizar como", // Auto-generated string
    // "Attach original items"
    attachData: "anexar itens originais", // Auto-generated string
    // "Choices"
    choices: "Opções",
    // "Choices by url"
    choicesByUrl: "Opções com origem na Web", // Auto-generated string
    // "Currency"
    currency: "Moeda", // Auto-generated string
    // "Cell hint"
    cellHint: "Dica de célula", // Auto-generated string
    // "Total maximum fraction digits"
    totalMaximumFractionDigits: "Total Máximo de Dígitos da Fração", // Auto-generated string
    // "Total minimum fraction digits"
    totalMinimumFractionDigits: "Total Mínimo de Dígitos da Fração", // Auto-generated string
    // "Columns"
    columns: "Colunas", // Auto-generated string
    // "Detail elements"
    detailElements: "Detalhes elementos", // Auto-generated string
    // "Allow adaptive actions"
    allowAdaptiveActions: "Permitir ações adaptativas", // Auto-generated string
    // "Default row value"
    defaultRowValue: "valor default da linha", // Auto-generated string
    // [Auto-translated] "Auto-expand new row details"
    detailPanelShowOnAdding: "Expandir automaticamente os detalhes da nova linha",
    // "Choices lazy load enabled"
    choicesLazyLoadEnabled: "Escolha carga lenta habilitada", // Auto-generated string
    // "Choices lazy load page size"
    choicesLazyLoadPageSize: "Escolha carga lenta tamanho de página", // Auto-generated string
    // "Input field component"
    inputFieldComponent: "Componente de campo de entrada", // Auto-generated string
    // "Item component"
    itemComponent: "Componente de item", // Auto-generated string
    // "Min"
    min: "min", // Auto-generated string
    // "Max"
    max: "max", // Auto-generated string
    // "Min value expression"
    minValueExpression: "Expressão valor mínimo", // Auto-generated string
    // "Max value expression"
    maxValueExpression: "Expressão valor máximo", // Auto-generated string
    // "Step"
    step: "passo", // Auto-generated string
    // "Items for auto-suggest"
    dataList: "Lista",
    // "Input field width (in characters)"
    inputSize: "Tamanho do item",
    // [Auto-translated] "Item label width"
    itemTitleWidth: "Largura do rótulo do item",
    // [Auto-translated] "Input value alignment"
    inputTextAlignment: "Alinhamento de valor de entrada",
    // "Elements"
    elements: "elementos", // Auto-generated string
    // "Content"
    content: "conteúdo", // Auto-generated string
    // "Navigation title"
    navigationTitle: "Título de navegação", // Auto-generated string
    // "Navigation description"
    navigationDescription: "Descrição de navegação", // Auto-generated string
    // "Long tap"
    longTap: "Toque longo", // Auto-generated string
    // "Expand input field dynamically"
    autoGrow: "Crescimento automático",
    // [Auto-translated] "Enable resize handle"
    allowResize: "Ativar alça de redimensionamento",
    // "Accept carriage return"
    acceptCarriageReturn: "aceitar devolução de conteúdo", // Auto-generated string
    // "Display mode"
    displayMode: "Modo de exibição",
    // [Auto-translated] "Rate type"
    rateType: "Tipo de tarifa", // Auto-generated string
    // "Label"
    label: "Rótulo", // Auto-generated string
    // "Content mode"
    contentMode: "Modo de conteúdo",
    // "Image and thumbnail fit"
    imageFit: "Ajustar imagem",
    // "Alt text"
    altText: "Texto alternativo",
    // "Height"
    height: "altura", // Auto-generated string
    // [Auto-translated] "Height on smartphones"
    mobileHeight: "Altura em smartphones",
    // "Pen color"
    penColor: "Cor de caneta", // Auto-generated string
    // "Background color"
    backgroundColor: "Cor de fundo",
    // "Template elements"
    templateElements: "Modelo de elementos", // Auto-generated string
    // "Operator"
    operator: "operador", // Auto-generated string
    // "Is variable"
    isVariable: "É vairável", // Auto-generated string
    // "Run expression"
    runExpression: "Expressão de execução", // Auto-generated string
    // "Show caption"
    showCaption: "Mostrar descrição", // Auto-generated string
    // "Icon name"
    iconName: "Nome do ícone", // Auto-generated string
    // "Icon size"
    iconSize: "Tamanho do ícone", // Auto-generated string
    // [Auto-translated] "Precision"
    precision: "Precisão", // Auto-generated string
    // [Auto-translated] "Matrix drag handle area"
    matrixDragHandleArea: "Área da alça de arraste da matriz", // Auto-generated string
    // [Auto-translated] "Background image"
    backgroundImage: "Imagem de fundo",
    // [Auto-translated] "Background image fit"
    backgroundImageFit: "Ajuste de imagem de plano de fundo", // Auto-generated string
    // [Auto-translated] "Background image attachment"
    backgroundImageAttachment: "Anexo de imagem de plano de fundo", // Auto-generated string
    // [Auto-translated] "Background opacity"
    backgroundOpacity: "Opacidade de fundo", // Auto-generated string
    // [Auto-translated] "Enable rank dropdown"
    rankDropdownEnabled: "Ativar menu suspenso de classificação",
    // [Auto-translated] "Allow selective ranking"
    selectToRankEnabled: "Permitir classificação seletiva",
    // [Auto-translated] "Ranking area alignment"
    selectToRankAreasLayout: "Alinhamento da área de classificação",
    // [Auto-translated] "Text to show if all options are selected"
    selectToRankEmptyRankedAreaText: "Texto para mostrar se todas as opções estão selecionadas",
    // [Auto-translated] "Placeholder text for the ranking area"
    selectToRankEmptyUnrankedAreaText: "Texto de espaço reservado para a área de classificação",
    // [Auto-translated] "Allow camera access"
    allowCameraAccess: "Permitir acesso à câmera", // Auto-generated string
    // [Auto-translated] "Rating icon color mode"
    scaleColorMode: "Modo de cor do ícone de classificação",
    // [Auto-translated] "Smileys color scheme"
    rateColorMode: "Esquema de cores dos Smileys",
    // [Auto-translated] "Copy display value"
    copyDisplayValue: "Copiar valor de exibição", // Auto-generated string
    // [Auto-translated] "Column span"
    effectiveColSpan: "Extensão da coluna",
    // [Auto-translated] "Progress bar area width"
    progressBarInheritWidthFrom: "Largura da área da barra de progresso",
    // [Auto-translated] "Theme name"
    themeName: "Nome do tema"
  },
  theme: {
    // "Advanced mode"
    advancedMode: "Modo avançado",
    // "Page"
    pageTitle: "Fonte do título da página",
    // "Question box"
    questionTitle: "Fonte do título da pergunta",
    // "Input element"
    editorPanel: "Elemento de entrada",
    // [Auto-translated] "Lines"
    lines: "Linhas",
    // [Auto-translated] "Default"
    primaryDefaultColor: "Inadimplência",
    // [Auto-translated] "Hover"
    primaryDarkColor: "Pairar",
    // [Auto-translated] "Selected"
    primaryLightColor: "Selecionado",
    // "Corner radius"
    cornerRadius: "Raio de canto",
    // [Auto-translated] "Default background"
    backcolor: "Plano de fundo padrão",
    // [Auto-translated] "Hover background"
    hovercolor: "Plano de fundo do mouse",
    // [Auto-translated] "Font color"
    fontColor: "Cor da fonte",
    // [Auto-translated] "Background color"
    backgroundColor: "Cor de fundo",
    // [Auto-translated] "Default color"
    primaryForecolor: "Cor padrão",
    // [Auto-translated] "Disabled color"
    primaryForecolorLight: "Cor desativada",
    // [Auto-translated] "Darker"
    borderDefault: "Escuro",
    // [Auto-translated] "Lighter"
    borderLight: "Isqueiro",
    // [Auto-translated] "Font family"
    fontFamily: "Família de fontes",
    // [Auto-translated] "Regular"
    fontWeightRegular: "Regular",
    // [Auto-translated] "Heavy"
    fontWeightHeavy: "Pesado",
    // [Auto-translated] "Semi-bold"
    fontWeightSemiBold: "Semi-negrito",
    // [Auto-translated] "Bold"
    fontWeightBold: "Ousado",
    // [Auto-translated] "Color"
    color: "Cor",
    // [Auto-translated] "Placeholder color"
    placeholderColor: "Cor do espaço reservado",
    // [Auto-translated] "Size"
    size: "Tamanho",
    // [Auto-translated] "Line height"
    lineHeight: "Altura da linha",
    // [Auto-translated] "Opacity"
    opacity: "Opacidade",
    // [Auto-translated] "X"
    boxShadowX: "X",
    // [Auto-translated] "Y"
    boxShadowY: "Y",
    // [Auto-translated] "Add Shadow Effect"
    boxShadowAddRule: "Adicionar efeito de sombra",
    // [Auto-translated] "Blur"
    boxShadowBlur: "Borrão",
    // [Auto-translated] "Spread"
    boxShadowSpread: "Espalhar",
    // [Auto-translated] "Drop"
    boxShadowDrop: "Deixar cair",
    // [Auto-translated] "Inner"
    boxShadowInner: "Interno",
    names: {
      // [Auto-translated] "Default"
      default: "Inadimplência",
      // [Auto-translated] "Contrast"
      contrast: "Contraste",
      // [Auto-translated] "Borderless"
      borderless: "Sem fronteiras",
      // [Auto-translated] "Flat"
      flat: "Plano",
      // [Auto-translated] "Plain"
      plain: "Planície",
      // [Auto-translated] "Soft"
      soft: "Suave",
      // [Auto-translated] "3D"
      threedimensional: ".3D",
      // [Auto-translated] "Monochrome"
      monochrome: "Monocromático"
    },
    colors: {
      // [Auto-translated] "Teal"
      teal: "Azul-petróleo",
      // [Auto-translated] "Blue"
      blue: "Azul",
      // [Auto-translated] "Purple"
      purple: "Roxo",
      // [Auto-translated] "Orchid"
      orchid: "Orquídea",
      // [Auto-translated] "Tulip"
      tulip: "Tulipa",
      // [Auto-translated] "Brown"
      brown: "Marrom",
      // [Auto-translated] "Green"
      green: "Verde",
      // [Auto-translated] "Gray"
      gray: "Cinza"
    }
  },
  creatortheme: {
    // [Auto-translated] "Primary"
    "--sjs-primary-background-500": "Primário",
    // [Auto-translated] "Secondary"
    "--sjs-secondary-background-500": "Secundário",
    // [Auto-translated] "UI elements"
    userInterfaceBaseUnit: "Elementos da interface do usuário",
    // [Auto-translated] "Font"
    fontScale: "Fonte",
    names: {

    }
  },
  preset: {
    names: {
      // [Auto-translated] "Basic"
      basic: "Básico",
      // [Auto-translated] "Advanced"
      advanced: "Avançado",
      // [Auto-translated] "Expert"
      expert: "Especialista"
    },
    // [Auto-translated] "Preset applied"
    presetApplied: "Pré-definição aplicada"
  },
  // Results of survey-core/linter, shown in the JSON tab. A message key is composed as
  linter: {
    // [Auto-translated] "Line: {0}. "
    lineNumber: "Linha: {0}.", // {0} 1-based line number, prefixes an entry of the error list
    fixes: {
      "choices/dead-source": {
        // [Auto-translated] "Use the suggested name"
        setName: "Use o nome sugerido"
      },
      "choices/duplicate": {
        // [Auto-translated] "Remove the repeated item"
        removeItem: "Remova o item repetido"
      },
      "element/unknown-type": {
        // [Auto-translated] "Use the suggested type"
        setType: "Use o tipo sugerido"
      },
      "expression/unknown-function": {
        // [Auto-translated] "Use the suggested function"
        renameFunction: "Use a função sugerida"
      },
      "mask/mismatch": {
        // [Auto-translated] "Use the suggested mask"
        setMaskType: "Use a máscara sugerida"
      },
      "name/duplicate": {
        // [Auto-translated] "Give the element a free name"
        renameElement: "Dê ao elemento um nome livre"
      },
      "name/reserved": {
        // [Auto-translated] "Give the element a free name"
        renameElement: "Dê ao elemento um nome livre"
      },
      "property/dead": {
        // [Auto-translated] "Remove the property"
        removeKey: "Remover a propriedade"
      },
      "property/invalid-value": {
        // [Auto-translated] "Use the nearest allowed value"
        clampToRange: "Use o valor permitido mais próximo",
        // [Auto-translated] "Remove the property"
        removeKey: "Remover a propriedade",
        // [Auto-translated] "Use the suggested value"
        useAllowedValue: "Use o valor sugerido"
      },
      "property/not-an-array": {
        // [Auto-translated] "Turn the value into a list"
        wrapInArray: "Transforme o valor em uma lista"
      },
      "property/required": {
        // [Auto-translated] "Give the element a name"
        setName: "Dê um nome ao elemento"
      },
      "property/unknown": {
        // [Auto-translated] "Remove the property"
        removeKey: "Remover a propriedade",
        // [Auto-translated] "Rename the property"
        renameKey: "Renomear a propriedade"
      },
      "reference/unknown": {
        // [Auto-translated] "Use the suggested name"
        renameReference: "Use o nome sugerido",
        // [Auto-translated] "Use the suggested name"
        setKeyName: "Use o nome sugerido"
      },
      "trigger/unknown-target": {
        // [Auto-translated] "Use the suggested name"
        setName: "Use o nome sugerido"
      },
      "trigger/unknown-type": {
        // [Auto-translated] "Use the suggested type"
        setType: "Use o tipo sugerido"
      },
      "validator/unknown-type": {
        // [Auto-translated] "Use the suggested type"
        setType: "Use o tipo sugerido"
      }
    },
    messages: {
      "expression/syntax": {
        // [Auto-translated] "The expression \"{expression}\" cannot be parsed."
        unparsable: "A expressão \"{expressão}\" não pode ser analisada."
      },
      "reference/unknown": {
        // [Auto-translated] "\"{name}\" is not found - no question, panel, page, calculated value, or variable with that name exists."
        notFound: "\"{name}\" não é encontrado – não existe pergunta, painel, página, valor calculado ou variável com esse nome.",
        // [Auto-translated] "\"{segment}\" is not found in {containerType} \"{root}\" (reference: {name})."
        inContainer: "\"{segment}\" não é encontrado em {containerType} \"{root}\" (referência: {name}).",
        // [Auto-translated] "\"{segment}\" is not found in the \"{scopePrefix}\" scope (reference: {name})."
        scopedUnknown: "\"{segment}\" não é encontrado no escopo \"{scopePrefix}\" (referência: {name}).",
        // [Auto-translated] "The keyName of \"{name}\" names \"{key}\" - \"{name}\" has no {keyNoun} with that name, so duplicate-key validation never runs."
        keyNameNotFound: "O nome chave de \"{nome}\" nomeia \"{chave}\" - \"{nome}\" não tem {nome-chave} com esse nome, então a validação de chave duplicada nunca é executada.",
        // [Auto-translated] "\"{name}\" is not found."
        functionArgNotFound: "\"{name}\" não foi encontrado."
      },
      "reference/self": {
        // [Auto-translated] "The {prop} of \"{name}\" references the element itself (reference: {reference})."
        selfReference: "O {prop} de \"{name}\" faz referência ao próprio elemento (referência: {reference})."
      },
      "name/duplicate": {
        // [Auto-translated] "The name \"{name}\" is duplicated."
        elementNames: "O nome \"{name}\" é duplicado.",
        // [Auto-translated] "The calculated value name \"{name}\" is already used by another calculated value."
        calculatedValueNames: "O nome do valor calculado \"{name}\" já é usado por outro valor calculado.",
        // [Auto-translated] "The calculated value \"{name}\" shares its name with another element, so one of them shadows the other."
        calculatedValueShadowsElement: "O valor calculado \"{name}\" compartilha seu nome com outro elemento, então um deles sombreia o outro."
      },
      "name/shadowing": {
        // [Auto-translated] "The {nameKindText} \"{name}\" of this {ownerText} is also the built-in survey variable {{builtIn}} - the survey answers {{name}} first, so this one is unreachable in expressions."
        builtInVariable: "O {nameKindText} \"{name}\" desse {ownerText} também é a variável de pesquisa embutida {{builtIn}} - a pesquisa responde {{name}} primeiro, então essa é inacessível em expressões.",
        // [Auto-translated] "The valueName \"{valueName}\" of \"{name}\" shares the value of {otherType} \"{otherName}\", which has no valueName of its own - \"{otherName}\" treats the fields \"{name}\" adds as unknown, and clearIncorrectValues() deletes them. Set its valueName to \"{valueName}\" too."
        valueNameShadowsElement: "O valorNome \"{valorNome}\" de \"{nome}\" compartilha o valor de {outroTipo} \"{outroNome}\", que não tem valor próprio - \"{outroNome}\" trata os campos que \"{nome}\" adiciona como desconhecidos, e clearIncorrectValues() os exclui. Defina seu valorNome para \"{NomeValor}\" também.",
        // [Auto-translated] "The row \"{key}\" of matrixdropdown \"{otherName}\" is also {sharedKeyText} \"{name}\" sharing its value - a cell object and a single value cannot both live under one key; the runtime keeps one and deletes the other."
        dropdownRowConflict: "A linha \"{key}\" do matrixdropdown \"{otherName}\" também é {sharedKeyText} \"{name}\" compartilhando seu valor - um objeto célula e um único valor não podem ambos viver sob uma mesma chave; o runtime mantém um e exclui o outro.",
        // [Auto-translated] "The {type} \"{name}\" shares the data key \"{dataKey}\" with {otherType} \"{otherName}\" - it keeps {shapeText} there, while \"{otherName}\" keeps {otherShapeText}; one cannot hold the other's value, so clearIncorrectValues() deletes it."
        valueShapeConflict: "O {tipo} \"{nome}\" compartilha a chave de dados \"{{dataKey}\" com {otherType} \"{otherName}\" - ele mantém {shapeText} ali, enquanto \"{otherName}\" mantém {otherShapeText}; um não pode conter o valor do outro, então clearIncorrectValues() o exclui.",
        // [Auto-translated] "The data key \"{dataName}\" is also the comment key of \"{base}\" (its data key plus \"{suffix}\") - one write silently overwrites the other."
        commentKeyCollision: "A chave de dados \"{dataName}\" também é a chave de comentário de \"{base}\" (sua chave de dados mais \"{sufixo}\") – uma escrita sobrescrive silenciosamente a outra.",
        // [Auto-translated] "The data key \"{dataName}\" is also the totals key of \"{base}\" (its data key plus \"{suffix}\") - one write silently overwrites the other."
        totalKeyCollision: "A chave de dados \"{dataName}\" também é a chave de totais de \"{base}\" (sua chave de dados mais \"{sufixo}\") – uma gravação substitui silenciosamente a outra.",
        // [Auto-translated] "The {trigger} trigger sets the variable \"{name}\", which is also the data key of question \"{questionName}\" - the variable answers {{name}} from then on, not the question."
        variableShadowsQuestion: "O gatilho {trigger} define a variável \"{name}\", que também é a chave de dados da pergunta \"{questionName}\" - a variável responde {{name}} a partir daí, não a pergunta."
      },
      "name/reserved": {
        // [Auto-translated] "The name \"{name}\" is reserved - a member of Object.prototype."
        questionName: "O nome \"{name}\" é reservado - um membro do Object.prototype.",
        // [Auto-translated] "The valueName \"{valueName}\" of \"{name}\" is reserved - a member of Object.prototype."
        valueName: "O nome \"{nomeNome}\" de \"{nome}\" é reservado - um membro do Object.prototype.",
        // [Auto-translated] "The column \"{name}\" of \"{matrixName}\" is reserved - a member of Object.prototype."
        columnName: "A coluna \"{name}\" de \"{matrixName}\" é reservada - um membro do Object.prototype.",
        // [Auto-translated] "The item \"{name}\" of \"{questionName}\" is reserved - a member of Object.prototype."
        itemName: "O item \"{name}\" de \"{questionName}\" é reservado - um membro do Object.prototype.",
        // [Auto-translated] "The row \"{rowValue}\" of \"{name}\" is reserved - a member of Object.prototype."
        rowValue: "A linha \"{rowValue}\" de \"{name}\" é reservada - um membro do Object.prototype.",
        // [Auto-translated] "The calculated value \"{name}\" is reserved - a member of Object.prototype."
        calculatedValueName: "O valor calculado \"{name}\" é reservado - um membro do Object.prototype."
      },
      "element/unknown-type": {
        // [Auto-translated] "\"{name}\" has an unknown type \"{type}\"."
        unknownType: "\"{name}\" tem um tipo desconhecido \"{type}\".",
        // [Auto-translated] "\"{name}\" has no type - an element without a type is dropped."
        missingType: "\"{name}\" não tem tipo – um elemento sem tipo é eliminado."
      },
      "property/unknown": {
        // [Auto-translated] "\"{key}\" is not a property of {ownerText} ({className})."
        unknownProperty: "\"{chave}\" não é uma propriedade de {donoTexto} ({className})."
      },
      "property/dead": {
        // [Auto-translated] "\"{key}\" of {ownerText} is not serializable - it takes effect on load, and is dropped from the JSON whenever the survey is saved again."
        notSerializable: "\"{key}\" de {ownerText} não é serializável - ela entra em vigor ao carregar e é retirada do JSON sempre que a pesquisa é salva novamente.",
        // [Auto-translated] "\"{key}\" and \"{aliasKey}\" of {ownerText} are two names of one property - the run time applies them in the order the JSON writes them, so \"{winner}\" wins."
        aliasDuplicate: "\"{chave}\" e \"{aliasKey}\" de {ownerText} são dois nomes de uma propriedade – o tempo de execução os aplica na ordem em que o JSON os escreve, então \"{winner}\" vence.",
        // [Auto-translated] "\"{key}\" is set on \"{name}\", but inputType \"{inputType}\" has no bounds - the run time ignores it."
        inertMinMax: "\"{key}\" está definido em \"{name}\", mas inputType \"{inputType}\" não tem limites - o tempo de execução ignora isso."
      },
      "property/invalid-value": {
        // [Auto-translated] "The {key} of {ownerText} is {valueText} - not one of the allowed values ({allowedText})."
        notInChoices: "A {chave} de {ownerText} é {valueText} - não um dos valores permitidos ({allowedText}).",
        // [Auto-translated] "The {key} of {ownerText} is {value}, outside its allowed range {rangeText}."
        outOfRange: "A {chave} de {ownerText} é {value}, fora do seu alcance permitido {rangeText}.",
        // [Auto-translated] "The valueName \"{valueName}\" of \"{name}\" contains a \".\" - expressions read {{valueName}} as a path into \"{rootKey}\", so the data key itself can never be addressed."
        valueNameDotted: "O valueName \"{valueName}\" de \"{name}\" contém uma expressão \".\" - - lida {{valueName}} como um caminho para \"{rootKey}\", então a chave de dados em si nunca pode ser endereçada."
      },
      "property/required": {
        // [Auto-translated] "{ownerText} has no \"{key}\" - the property is required for a {className}."
        missing: "{ownerText} não possui \"{chave}\" - a propriedade é necessária para um {className}.",
        // [Auto-translated] "The name of the {className} is {valueText}, not a string - the survey cannot load it."
        notAString: "O nome do {className} é {valueText}, não uma string - a pesquisa não pode carregá-la."
      },
      "property/not-an-array": {
        // [Auto-translated] "The \"{key}\" of {ownerText} is not an array - the property holds a list, and the run time wraps the value into a one-item array."
        notAnArray: "A \"{chave}\" de {ownerText} não é um array - a propriedade contém uma lista, e o tempo de execução envolve o valor em um array de um único item."
      },
      "variable/collision": {
        // [Auto-translated] "The variable definition declares \"{variable}\", which is also the data key of question \"{name}\" - setting the variable deletes the answer stored under that key, and {{name}} answers the host value from then on."
        questionShadowed: "A definição da variável declara \"{variável}\", que também é a chave de dados da pergunta \"{name}\" - definir a variável apaga a resposta armazenada sob essa chave, e {{name}} responde ao valor do host a partir daí.",
        // [Auto-translated] "The variable definition declares \"{variable}\", which is also the name of calculated value \"{name}\" - both write the same slot, and whichever runs last wins."
        calculatedValueShadowed: "A definição da variável declara \"{variável}\", que também é o nome do valor calculado \"{name}\" - ambos escrevem o mesmo slot, e quem for o último vence."
      },
      "variable/preset": {
        // [Auto-translated] "variablePresets.definition is not a survey JSON object, so no variable is declared and no preset value can be checked."
        definitionNotAnObject: "variablePresets.definition não é um objeto JSON de levantamento, então nenhuma variável é declarada e nenhum valor pré-definido pode ser verificado.",
        // [Auto-translated] "variablePresets.presets is not an array, so no preset is declared."
        presetsNotAnArray: "variablePresets.presets não é um array, então nenhum preset é declarado.",
        // [Auto-translated] "Preset #{index} is not an object."
        presetNotAnObject: "Preset #{index} não é um objeto.",
        // [Auto-translated] "Preset #{index} has no name, so nothing can reference it."
        presetNameMissing: "O preset #{index} não tem nome, então nada pode referenciar.",
        // [Auto-translated] "Preset \"{preset}\" carries no variables object, so it sets nothing."
        presetVariablesNotAnObject: "O preset \"{preset}\" não carrega objeto de variáveis, então não define nada.",
        // [Auto-translated] "Preset \"{preset}\" is declared twice - a lookup by that name answers with the first one."
        duplicateName: "O preset \"{preset}\" é declarado duas vezes - uma busca com esse nome responde com a primeira.",
        // [Auto-translated] "Preset \"{preset}\" sets \"{variable}\", which the variable definition does not declare."
        unknownVariable: "O preset \"{preset}\" define \"{variável}\", que a definição da variável não declara.",
        // [Auto-translated] "Preset \"{preset}\" sets \"{variable}\" to a value the variable definition rejects: {errors}"
        invalidValue: "Preset \"{preset}\" define \"{variável}\" para um valor que a definição da variável rejeita: {errors}"
      },
      "expression/unknown-function": {
        // [Auto-translated] "The function \"{functionName}\" is not registered."
        notRegistered: "A função \"{functionName}\" não está registrada."
      },
      "cycle/calculated-value": {
        // [Auto-translated] "The calculated value \"{names}\" references itself in its own expression."
        self: "O valor calculado \"{names}\" se refere a si mesmo em sua própria expressão.",
        // [Auto-translated] "Calculated values {names} depend on each other."
        loop: "Valores calculados {names} dependem uns dos outros."
      },
      "cycle/trigger": {
        // [Auto-translated] "The trigger reacts to the value it sets itself (\"{setToName}\")."
        self: "O gatilho reage ao valor que ele mesmo define (\"{setToName}\").",
        // [Auto-translated] "Triggers form a loop through the values they set: {setRoots}."
        loop: "Os gatilhos formam um loop através dos valores que definem: {setRoots}."
      },
      "cycle/value-write": {
        // [Auto-translated] "The {label} computes the value it writes from that value itself - each run starts from the previous result, so the value depends on how many times it runs."
        self: "O {label} calcula o valor que escreve a partir desse valor em si – cada execução começa a partir do resultado anterior, então o valor depende de quantas vezes ela é executada.",
        // [Auto-translated] "The {label} only copies the value it writes, so it never sets a value."
        copiesItself: "O {label} só copia o valor que escreve, então nunca define um valor.",
        // [Auto-translated] "Values are written in a loop: {chain}. Each write reruns the expressions that read it, so the final values depend on the order the questions are answered in."
        loop: "Os valores são escritos em um loop: {chain}. Cada escrita reexecuta as expressões que a leem, então os valores finais dependem da ordem em que as perguntas são respondidas."
      },
      "expression/unknown-choice": {
        // [Auto-translated] "The condition compares \"{name}\" to {values} - not among its choices. Available: {available}."
        notAmongChoices: "A condição compara \"{name}\" a {values} - não está entre suas opções. Disponível: {available}.",
        // [Auto-translated] "The condition compares \"{name}\" to {values} - no choice value contains it. Available: {available}."
        noChoiceContains: "A condição compara \"{name}\" a {values} - nenhum valor de escolha a contém. Disponível: {available}."
      },
      "expression/type-mismatch": {
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" ({questionType}) has no value to compare."
        "no-value": "A condição aplica \"{operador}\" a \"{nome}\": \"{NomeRecordo}\" ({TipoPergunta}) não tem valor para comparar.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" holds {valueShapeText} - ordering and arithmetic operators do not apply to it."
        "non-scalar": "A condição aplica \"{operator}\" a \"{name}\": \"{recordName}\" vale {valueShapeText} - operadores de ordenação e aritmética não se aplicam a ele.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is a boolean question - ordering operators do not apply to it."
        "boolean-ordering": "A condição aplica \"{operador}\" a \"{nome}\": \"{recordName}\" é uma questão booleana - operadores de ordenação não se aplicam a ela.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is a text question - its value is a string, so numeric comparison relies on implicit conversion."
        "text-ordering": "A condição aplica \"{operador}\" a \"{nome}\": \"{recordName}\" é uma pergunta de texto – seu valor é uma cadeia, então a comparação numérica depende de conversão implícita.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" holds a date string - comparing it to the number {constValue} cannot hold."
        "date-vs-number": "A condição aplica \"{operator}\" a \"{name}\": \"{recordName}\" contém uma string de data - compará-la ao número {constValue} não pode ser válida.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is numeric - comparing it to the string \"{constValue}\" cannot hold."
        "number-vs-string": "A condição aplica \"{operador}\" a \"{nome}\": \"{recordName}\" é numérico - compará-la com a string \"{constValue}\" não pode ser válido.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" holds an array of selected values, so \"=\" compares the whole array."
        "array-vs-scalar": "A condição aplica \"{operador}\" a \"{nome}\": \"{recordName}\" mantém um array de valores selecionados, então \"=\" compara todo o array.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is a boolean question - comparing it to {constValue} cannot hold."
        "boolean-vs-const": "A condição aplica \"{operator}\" a \"{name}\": \"{recordName}\" é uma questão booleana – compará-la com {constValue} não pode valer."
      },
      "expression/contradiction": {
        // [Auto-translated] "The {prop} \"{expression}\" is always false, so \"{name}\" is never shown."
        alwaysFalse: "A {prop} \"{expressão}\" é sempre falsa, então \"{name}\" nunca é mostrada.",
        // [Auto-translated] "The {prop} \"{expression}\" never holds, because {facts}."
        alwaysFalseViaConstants: "A {prop} \"{expressão}\" nunca se aplica, porque {fatos}.",
        // [Auto-translated] "The {prop} \"{expression}\" never holds - no allowed value satisfies it: {facts}."
        outOfRange: "O {prop} \"{expressão}\" nunca é válido – nenhum valor permitido o satisfaz: {fatos}.",
        // [Auto-translated] "The {prop} \"{expression}\" contradicts itself: {facts}."
        unsatisfiable: "A {prop} \"{expressão}\" contradiz a si mesma: {fatos}."
      },
      "expression/meaningless-condition": {
        // [Auto-translated] "The {prop} \"{expression}\" is always true, so it decides nothing."
        alwaysTrue: "A {prop} \"{expressão}\" é sempre verdadeira, então não decide nada.",
        // [Auto-translated] "The {prop} \"{expression}\" is arithmetic, not a comparison, so it never gives a yes or no."
        notABoolean: "A {prop} \"{expressão}\" é aritmética, não uma comparação, então nunca dá um sim ou não.",
        // [Auto-translated] "Part of the {prop} \"{expression}\" has a result that is known upfront."
        meaninglessFragment: "Parte do {prop} \"{expressão}\" tem um resultado que é conhecido de antemão.",
        // [Auto-translated] "The {prop} \"{expression}\" always holds, because {facts} - it decides nothing."
        alwaysTrueViaConstants: "A {prop} \"{expressão}\" sempre se mantém, porque {fatos} - não decide nada."
      },
      "expression/no-reference": {
        // [Auto-translated] "The {prop} \"{expression}\" does not read any question or variable."
        noReference: "A {prop} \"{expressão}\" não lê nenhuma pergunta ou variável."
      },
      "value/not-a-choice": {
        // [Auto-translated] "The default value of \"{name}\" is {valuesText}, which it can never hold. Allowed: {availableText}."
        defaultValue: "O valor padrão de \"{name}\" é {valuesText}, que nunca poderá ser mantido. Permitido: {availableText}.",
        // [Auto-translated] "The correct answer of \"{name}\" is {valuesText}, which it can never hold. Allowed: {availableText}."
        correctAnswer: "A resposta correta para \"{name}\" é {valuesText}, que nunca pode valer. Permitido: {availableText}.",
        // [Auto-translated] "The trigger sets \"{name}\" to {valuesText}, which it can never hold. Allowed: {availableText}."
        triggerSetValue: "O gatilho define \"{name}\" para {valuesText}, que nunca pode ser mantido. Permitido: {availableText}.",
        // [Auto-translated] "The default row value sets \"{name}\" to {valuesText}, which it can never hold. Allowed: {availableText}."
        defaultRowValue: "O valor padrão da linha define \"{name}\" para {valuesText}, que nunca pode ser mantido. Permitido: {availableText}.",
        // [Auto-translated] "The default panel value sets \"{name}\" to {valuesText}, which it can never hold. Allowed: {availableText}."
        defaultPanelValue: "O valor padrão do painel define \"{name}\" como {valuesText}, que nunca pode ser mantido. Permitido: {availableText}.",
        // [Auto-translated] "The {prop} of \"{name}\" names \"{key}\" - no such row. Available: {availableText}."
        unknownRowKey: "O {prop} de \"{nome}\" nomeia \"{chave}\" - não existe essa linha. Disponível: {availableText}.",
        // [Auto-translated] "The {prop} of \"{name}\" names \"{key}\" - no such column. Available: {availableText}."
        unknownColumnKey: "O {prop} de \"{nome}\" nomeia \"{chave}\" - não existe tal coluna. Disponível: {availableText}.",
        // [Auto-translated] "The {prop} of \"{name}\" names \"{key}\" - no such template question. Available: {availableText}."
        unknownQuestionKey: "O {prop} de \"{nome}\" nomeia \"{chave}\" - não existe essa pergunta de modelo. Disponível: {availableText}.",
        // [Auto-translated] "The copyvalue trigger copies \"{fromName}\" into \"{setToName}\", but \"{fromName}\" holds {sourceShapeText} and \"{setToName}\" holds {targetShapeText}."
        copyValueShape: "O gatilho copyvalue copia \"{fromName}\" em \"{setToName}\", mas \"{fromName}\" contém {sourceShapeText} e \"{setToName}\" contém {targetShapeText}.",
        // [Auto-translated] "The copyvalue trigger copies \"{fromName}\" into \"{setToName}\", but no value of \"{fromName}\" is among the values \"{setToName}\" can hold. Allowed: {availableText}."
        copyValueNoOverlap: "O gatilho copyvalue copia \"{fromName}\" em \"{setToName}\", mas nenhum valor de \"{fromName}\" está entre os valores que \"{setToName}\" pode ser mantido. Permitido: {availableText}."
      },
      "choices/dead-source": {
        // [Auto-translated] "\"{name}\" copies its choices from \"{source}\", but no question with that name exists."
        missing: "\"{name}\" copia suas escolhas de \"{source}\", mas não há dúvida sobre esse nome.",
        // [Auto-translated] "\"{name}\" copies its choices from itself."
        self: "\"{name}\" copia suas escolhas de si mesmo.",
        // [Auto-translated] "\"{name}\" copies its choices from \"{source}\" ({sourceType}), which provides neither choices nor an array of values."
        "not-a-source": "\"{name}\" copia suas escolhas de \"{source}\" ({sourceType}), que não fornece nem escolhas nem um array de valores.",
        // [Auto-translated] "\"{name}\" reads {prop} \"{field}\" from \"{source}\", but {sourceType} \"{source}\" has no such {fieldNoun}."
        "missing-field": "\"{name}\" lê {prop} \"{field}\" de \"{source}\", mas {sourceType} \"{source}\" não possui tal {fieldNoun}."
      },
      "choices/duplicate": {
        // [Auto-translated] "Another item of the {prop} of \"{name}\" already has the value {valueText} - the run time keeps both items."
        duplicateValue: "Outro item do {prop} de \"{name}\" já tem o valor {valueText} - o tempo de execução mantém ambos os itens.",
        // [Auto-translated] "The choices of \"{name}\" contain {valueText} while {toggleProp} is on - it collides with the built-in {specialItemText} item."
        specialItemCollision: "As escolhas de \"{name}\" contêm {valueText} enquanto {toggleProp} está ativado – ele colide com o item embutido {specialItemText}."
      },
      "trigger/unknown-target": {
        // [Auto-translated] "The {trigger} trigger targets page \"{name}\", which does not exist."
        pageNotFound: "O gatilho {trigger} mira a página \"{name}\", que não existe.",
        // [Auto-translated] "The {trigger} trigger targets \"{name}\", but {containerType} \"{root}\" has no {segmentNoun} \"{segment}\"."
        segmentNotFound: "O gatilho {trigger} mira \"{name}\", mas {containerType} \"{root}\" não tem {segmentNoun} \"{segment}\".",
        // [Auto-translated] "The {trigger} trigger {verb} \"{name}\", but no {kindText} with that name exists."
        rootNotFound: "O {trigger} trigger {verbo} \"{name}\", mas não existe {kindText} com esse nome."
      },
      "trigger/unknown-type": {
        // [Auto-translated] "The trigger type \"{type}\" is not known."
        unknownType: "O tipo de gatilho \"{type}\" não é conhecido.",
        // [Auto-translated] "The trigger has no type."
        noType: "O gatilho não tem tipo."
      },
      "validator/unknown-type": {
        // [Auto-translated] "The validator type \"{type}\" of \"{name}\" is not known."
        unknownType: "O tipo de validador \"{type}\" de \"{name}\" não é conhecido.",
        // [Auto-translated] "A validator of \"{name}\" has no type."
        noType: "Um validador de \"{nome}\" não possui tipo."
      },
      "validator/dead": {
        // [Auto-translated] "The {validatorType} validator of \"{name}\" {effectText}: {causeText} ({questionType})."
        wrongValueShape: "O {validatorType} validador de \"{name}\" {effectText}: {causeText} ({questionType}).",
        // [Auto-translated] "The {validatorType} validator of \"{name}\" requires at least {min} and at most {max} - no answer satisfies it."
        minAboveMax: "O validador {validatorType} de \"{name}\" requer pelo menos {min} e no máximo {max} - nenhuma resposta o satisfaz.",
        // [Auto-translated] "The answercount validator of \"{name}\" requires at least {minCount} answers, above the {selectable} choices that can be selected together."
        minCountAboveChoices: "O validador de contagem de respostas de \"{nome}\" requer pelo menos {minCount} respostas, acima das escolhas {selecionáveis} que podem ser selecionadas juntas.",
        // [Auto-translated] "The regex validator of \"{name}\" has a pattern the engine rejects: {error}."
        invalidRegex: "O validador regex de \"{name}\" tem um padrão que o motor rejeita: {error}.",
        // [Auto-translated] "The expression validator of \"{name}\" has no expression, so it always passes."
        emptyExpression: "O validador de expressão \"{name}\" não tem expressão, então ele sempre passa."
      },
      "element/count-contradiction": {
        // [Auto-translated] "The {minProp} of \"{name}\" is {min}, above its {maxProp} of {max} - the run time silently adjusts one of them."
        minAboveMax: "O {minProp} de \"{name}\" é {min}, acima do seu {maxProp} de {max} - o tempo de execução ajusta silenciosamente um deles.",
        // [Auto-translated] "The {countProp} of \"{name}\" is {count}, {direction} its {boundProp} of {bound} - the run time clamps it."
        countOutOfBounds: "O {countProp} de \"{name}\" é {count}, {direction} seu {boundProp} de {bound} - o tempo de execução o limita.",
        // [Auto-translated] "The {stepProp} of \"{name}\" is {step}, but the range it steps through ({minProp}..{maxProp}) spans only {range} - the run time clamps it."
        stepAboveRange: "O {stepProp} de \"{name}\" é {step}, mas o alcance que ele percorre ({minProp}.. {maxProp}) abrange apenas {range} - o tempo de execução o limita.",
        // [Auto-translated] "The minSelectedChoices of \"{name}\" is {min}, above the {selectable} choices that can be selected together - the question can never be answered."
        minAboveChoicesCount: "As minSelectedChoices de \"{name}\" são {min}, acima das escolhas {selecionáveis} que podem ser selecionadas juntas – a pergunta nunca pode ser respondida."
      },
      "element/never-visible": {
        // [Auto-translated] "\"{name}\" can never become visible: its visibleIf reads {reads}, which {deadClause}, so the condition never holds."
        dependsOnDeadValue: "\"{name}\" nunca pode se tornar visível: é visível Se lê {lê}, o que {deadClause}, então a condição nunca se aplica."
      },
      "mask/mismatch": {
        // [Auto-translated] "The maskType \"{maskType}\" of \"{name}\" is not a known mask - the run time falls back to no mask at all."
        unknownMaskType: "O maskType \"{masType}\" de \"{name}\" não é uma máscara conhecida – o tempo de execução volta a não ter máscara.",
        // [Auto-translated] "The maskSettings of \"{name}\" set \"{key}\", which is not a property of the \"{maskType}\" mask - the run time drops it silently."
        unknownSettingsKey: "As configurações maskSettings de \"{name}\" definem \"{key}\", que não é uma propriedade da máscara \"{maskType}\" – o tempo de execução a perde silenciosamente.",
        // [Auto-translated] "The maskSettings of \"{name}\" are set without a maskType - the run time keeps only \"saveMaskedValue\" and drops the rest."
        settingsWithoutMask: "As configurações maskSettings de \"{name}\" são definidas sem um maskType - o tempo de execução mantém apenas \"saveMaskedValue\" e elimina o restante.",
        // [Auto-translated] "The {maskType} mask of \"{name}\" applies to no input: inputType \"{inputType}\" is masked only for text and tel."
        maskInertForInputType: "A máscara {maskType} de \"{name}\" não se aplica a nenhuma entrada: inputType \"{inputType}\" é mascarada apenas para texto e tel.",
        // [Auto-translated] "The datetime mask of \"{name}\" sets min/max without a pattern - the bounds apply to the pattern's date parts, so without one they do nothing."
        minMaxWithoutPattern: "A máscara de data-hora \"{name}\" define o mínimo/máximo sem um padrão – os limites se aplicam às partes de data do padrão, então sem um elas não fazem nada.",
        // [Auto-translated] "The {maskType} mask of \"{name}\" allows at least {min} and at most {max} - no value satisfies it."
        minAboveMax: "A máscara {maskType} de \"{name}\" permite pelo menos {min} e no máximo {max} - nenhum valor a satisfaz."
      },
      "page/empty": {
        // [Auto-translated] "The dynamic panel \"{name}\" has an empty template - its panels have nothing to render."
        emptyTemplate: "O painel dinâmico \"{name}\" tem um template vazio - seus painéis não têm nada para renderizar.",
        // [Auto-translated] "The {kindText} \"{name}\" has no elements."
        noElements: "O {kindText} \"{name}\" não possui elementos.",
        // [Auto-translated] "The {kindText} \"{name}\" has no elements that can ever render - every element is hidden, guarded by a condition that never holds, or empty."
        noRenderableElements: "O {kindText} \"{name}\" não possui elementos que possam ser renderizados – todo elemento é oculto, protegido por uma condição que nunca se confirma, ou vazio.",
        // [Auto-translated] "The detail elements of \"{name}\" are never shown: its detailPanelMode is \"none\", which is the default."
        detailElementsHidden: "Os elementos de detalhe de \"{name}\" nunca são mostrados: seu detailPanelMode é \"nenhum\", que é o padrão."
      }
    },
    // Clauses appended to a base message, in this order
    suffixes: {
      // [Auto-translated] "Position: {0}."
      atPosition: "Posição: {0}.", // {0} character offset
      // [Auto-translated] "It was built from the legacy name, operator and value properties of the trigger."
      fromLegacyTrigger: "Ele foi construído a partir das propriedades legadas do nome, operador e valor do gatilho.",
      // [Auto-translated] "Inside: {0}."
      inScope: "Dentro: {0}.", // {0} name of the namespace
      // [Auto-translated] "Did you mean \"{0}\"?"
      didYouMean: "Você quis dizer \"{0}\"?",
      // [Auto-translated] "If it is a custom component, pass its definition to the linter to enable full analysis."
      customComponentHint: "Se for um componente personalizado, passe sua definição para o linter para permitir uma análise completa.",
      // [Auto-translated] "Register the function before linting, or list it in the linter options."
      registerFunctionHint: "Registre a função antes do linting, ou liste-a nas opções de linter.",
      // [Auto-translated] "A misspelled type is silently dropped at run time, and a custom trigger is not covered by the target and cycle checks."
      triggerTypeDroppedHint: "Um tipo com erro de ortografia é silenciosamente descartado em tempo de execução, e um gatilho personalizado não é coberto pelas verificações de alvo e ciclo.",
      // [Auto-translated] "If it is a variable set at run time, list it in the linter options."
      knownVariablesHint: "Se for uma variável definida em tempo de execução, liste nas opções de linter.",
      // [Auto-translated] "The loop may be unreachable if the trigger conditions never hold together - verify the expressions."
      loopMayBeUnreachable: "O loop pode ser inacessível se as condições do gatilho nunca se mantiverem juntas – verifique as expressões.",
      // [Auto-translated] "A defaultValueExpression applies only until its question is answered."
      defaultValueExpressionNote: "Uma expressãoValorPadrão se aplica apenas até que sua pergunta seja respondida.",
      // [Auto-translated] "In expression: {0}"
      inExpression: "Em expressão: {0}", // {0} the expression the defect was found in
      // [Auto-translated] "Referenced in bindings."
      inBindings: "Referenciado em encadernações.",
      // [Auto-translated] "Referenced in the choicesByUrl {0}."
      inChoicesByUrl: "Referenciado na {0} choicesByUrl.", // {0} the url or the path property
      // [Auto-translated] "Referenced in the \"{0}\" text."
      inText: "Referenciado no texto \"{0}\".", // {0} the localizable property the text belongs to
      // [Auto-translated] "{0}() reads that name from every entry of {1} \"{2}\"."
      functionArgInContainer: "{0} () lê esse nome em todas as entradas de {1} \"{2}\".",
      // [Auto-translated] "The {0}() argument names no question, panel or page."
      functionArgStandalone: "O argumento {0}() não menciona pergunta, painel ou página.",
      // [Auto-translated] "The deserializer drops a key it does not know."
      deserializerDropsKey: "O desserializador deixa cair uma chave que não conhece.",
      // [Auto-translated] "The deserializer drops a validator it cannot resolve, so nothing validates."
      validatorDroppedHint: "O desserializador deixa cair um validador que não pode resolver, então nada valida.",
      // [Auto-translated] "The inputType is \"{0}\"."
      validatorInputType: "O inputType é \"{0}\".",
      // [Auto-translated] "It is the data key of \"{0}\"."
      dataKeyOwner: "É a chave de dados do \"{0}\"." // {0} the element that answers under it
    },
    // The facts a contradiction rests on. {ref} is a reference as an expression writes it,
    facts: {
      // [Auto-translated] ", "
      separator: ",",
      // [Auto-translated] " and "
      and: "e",
      // [Auto-translated] "{ref} is always {value}"
      constant: "{ref} é sempre {valor}",
      // [Auto-translated] "{ref} is {bounds}"
      range: "{ref} é {limites}",
      // [Auto-translated] "at least {0}"
      atLeast: "pelo menos {0}",
      // [Auto-translated] "at most {0}"
      atMost: "no máximo {0}",
      conflict: {
        // [Auto-translated] "{ref} cannot be both {values}"
        equalValues: "{ref} não pode ser ambos os {valores}",
        // [Auto-translated] "{ref} cannot be {value} and not be it"
        equalAndNotEqual: "{ref} não pode ser {valor} e não ser ele",
        // [Auto-translated] "{ref} cannot be empty and be {value}"
        emptyAndValue: "{ref} não pode ser vazio e ser {valor}",
        // [Auto-translated] "{ref} cannot be empty and not empty"
        emptyAndNotEmpty: "{ref} não pode ser vazio e não pode ser vazio",
        // [Auto-translated] "{ref} cannot be above {min} and below {max}"
        impossibleBounds: "{ref} não pode estar acima de {min} e abaixo de {max}",
        // [Auto-translated] "{ref} is asked to be one of no value at all"
        emptySet: "{ref} é solicitado a ser um sem valor algum"
      }
    },
    // Scope hints of reference/unknown. {0} is the expression variable the hint is about.
    hints: {
      // [Auto-translated] "\"{0}.\" references are only available inside a matrix cell or a matrix detail panel."
      rowScopePrefix: "Referências \"{0}.\" só estão disponíveis dentro de uma célula matricial ou em um painel de detalhes matriciais.",
      // [Auto-translated] "\"{0}\" is only available inside a matrix cell or a matrix detail panel."
      rowScopeStandalone: "\"{0}\" está disponível apenas dentro de uma célula matricial ou painel de detalhamento matricial.",
      // [Auto-translated] "\"{0}.\" references are only available inside a dynamic panel or a panel container."
      panelScopePrefix: "Referências \"{0}.\" estão disponíveis apenas dentro de um painel dinâmico ou de um recipiente de painel.",
      // [Auto-translated] "\"{0}.\" references are only available inside a dynamic panel."
      panelSiblingPrefix: "Referências \"{0}.\" só estão disponíveis dentro de um painel dinâmico.",
      // [Auto-translated] "\"{0}\" is only available inside a dynamic panel."
      panelStandalone: "\"{0}\" está disponível apenas dentro de um painel dinâmico.",
      // [Auto-translated] "\"{0}\" is only available inside choice, row and column conditions."
      itemScope: "\"{0}\" está disponível apenas dentro das condições de escolha, linha e coluna.",
      // [Auto-translated] "\"{0}.\" references are only available inside a composite question."
      compositeScopePrefix: "\"{0}.\" referências só estão disponíveis dentro de uma pergunta composta.",
      // [Auto-translated] "\"{0}\" is not available inside an inArray filter, which runs against the item and then the survey."
      inArrayFilterScope: "\"{0}\" não está disponível dentro de um filtro inArray, que roda contra o item e depois contra a pesquisa.",
      // [Auto-translated] "\"{0}\" is a column of this matrix - reference it with the row prefix."
      matrixColumn: "\"{0}\" é uma coluna dessa matriz - referencia-a com o prefixo da linha.",
      // [Auto-translated] "\"{0}\" is a question of this dynamic panel - reference it with the panel prefix."
      panelQuestion: "\"{0}\" é uma questão desse painel dinâmico – referencia-o com o prefixo do painel."
    },
    // Prose the linter reports as a "suggestion" instead of an identifier
    suggestions: {
      // [Auto-translated] "Set inputType: \"number\" on \"{0}\" if it collects numbers."
      setNumberInputType: "Defina inputType: \"number\" em \"{0}\" se coletar números.",
      // [Auto-translated] "Use \"contains\" or \"anyof\" for multi-select values."
      useContainsOrAnyof: "Use \"contains\" ou \"anyof\" para valores de multi-seleção."
    },
    // Terms the linter splices into a message as a raw code identifier
    terms: {
      containerKind: {
        // [Auto-translated] "page"
        page: "Página",
        // [Auto-translated] "panel"
        panel: "Painel"
      },
      // which of the three name properties shadows a built-in variable
      nameKind: {
        // [Auto-translated] "name"
        name: "Nome",
        // [Auto-translated] "valueName"
        valueName: "Nome do valor",
        // [Auto-translated] "name"
        calculatedValue: "Nome"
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
        survey: "A pesquisa",
        // [Auto-translated] "the {0}"
        className: "O {0}"
      },
      specialItem: {
        // [Auto-translated] "Other"
        other: "Outros",
        // [Auto-translated] "None"
        none: "Nenhum",
        // [Auto-translated] "Refuse to answer"
        refuse: "Recuse-se a responder",
        // [Auto-translated] "Don't know"
        dontknow: "Não sei"
      },
      deadValidatorEffect: {
        // [Auto-translated] "never fires"
        neverFires: "nunca dispara",
        // [Auto-translated] "rejects every answer"
        rejectsEveryAnswer: "rejeita toda resposta",
        // [Auto-translated] "cannot validate"
        default: "não pode validar"
      },
      // what the answer's shape does to the validator
      deadValidatorCause: {
        // [Auto-translated] "the question holds no answer to validate"
        noAnswer: "a pergunta não tem resposta para validar",
        // [Auto-translated] "a length is read off a text value, and this answer has none"
        textLength: "um comprimento é lido em um valor de texto, e essa resposta não tem nenhum",
        // [Auto-translated] "the answer is not a number and never can be"
        notANumber: "A resposta não é um número e nunca poderá ser",
        // [Auto-translated] "a number never matches an e-mail address"
        numberVsEmail: "Um número nunca corresponde a um endereço de e-mail",
        // [Auto-translated] "the answer is not a list of values"
        notAList: "A resposta não é uma lista de valores",
        // [Auto-translated] "the answer is not a value it can check"
        default: "A resposta não é um valor que ele possa verificar"
      },
      valueShape: {
        // [Auto-translated] "an array"
        array: "Um array",
        // [Auto-translated] "an object"
        object: "um objeto"
      },
      dropdownRowSharer: {
        // [Auto-translated] "a row of matrix"
        matrix: "uma fileira de matriz",
        // [Auto-translated] "an item of multipletext"
        multipletext: "um item de múltiplo texto",
        // [Auto-translated] "a row or item of a question"
        default: "uma linha ou item de uma pergunta"
      },
      sharedValueShape: {
        // [Auto-translated] "an array of objects"
        records: "um array de objetos",
        // [Auto-translated] "an object"
        object: "um objeto",
        // [Auto-translated] "a plain value"
        plain: "um valor simples",
        // [Auto-translated] "a value"
        default: "um valor"
      },
      // the shapes the two ends of a copyvalue trigger hold
      copyShape: {
        // [Auto-translated] "an array of selected values"
        array: "um array de valores selecionados",
        // [Auto-translated] "a single value"
        scalar: "um único valor",
        // [Auto-translated] "a value"
        default: "um valor"
      },
      // whether a row/panel count falls below its minimum or above its maximum
      countDirection: {
        // [Auto-translated] "below"
        below: "abaixo",
        // [Auto-translated] "above"
        above: "acima"
      },
      // the verb of element/never-visible, by the number of questions the condition reads
      deadValueClause: {
        // [Auto-translated] "is never visible and never receives a value"
        one: "nunca é visível e nunca recebe um valor",
        // [Auto-translated] "are never visible and never receive a value"
        many: "nunca são visíveis e nunca recebem um valor"
      },
      targetKind: {
        // [Auto-translated] "question"
        question: "Pergunta",
        // [Auto-translated] "question or variable"
        questionvalue: "Pergunta ou variável",
        // [Auto-translated] "page"
        page: "Página"
      },
      triggerVerb: {
        // [Auto-translated] "reads"
        fromName: "Leituras",
        // [Auto-translated] "navigates to"
        gotoName: "navega para",
        // [Auto-translated] "sets"
        default: "Conjuntos"
      },
      // no "operator" table on purpose: an operator stays the identifier the JSON spells,
      sourceField: {
        // [Auto-translated] "template question"
        paneldynamic: "Pergunta sobre o modelo",
        // [Auto-translated] "column"
        default: "coluna"
      },
      // the noun for the container level an unknown trigger-target segment belongs to
      segmentNoun: {
        // [Auto-translated] "template question"
        paneldynamic: "Pergunta sobre o modelo",
        // [Auto-translated] "column"
        matrixdynamic: "coluna",
        // [Auto-translated] "item"
        multipletext: "Item",
        // [Auto-translated] "row"
        matrix: "Linha",
        // [Auto-translated] "row"
        matrixdropdownRow: "Linha",
        // [Auto-translated] "column"
        matrixdropdownColumn: "coluna",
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
        // [Auto-translated] "Item 1"
        text: "Item 1"
      },
      {
        value: "item2",
        // [Auto-translated] "Item 2"
        text: "Item 2"
      },
      {
        value: "item3",
        // [Auto-translated] "Item 3"
        text: "Item 3"
      }
    ],
    columns: [
      {
        value: "column1",
        // "Column 1"
        text: "Coluna 1"
      },
      {
        value: "column2",
        // "Column 2"
        text: "Coluna 2"
      },
      {
        value: "column3",
        // "Column 3"
        text: "Coluna 3"
      }
    ],
    rows: [
      {
        value: "row1",
        // "Row 1"
        text: "Linha 1"
      },
      {
        value: "row2",
        // "Row 2"
        text: "Linha 2"
      }
    ],
    matrixColumns: [
      {
        name: "column1",
        // "Column 1"
        title: "Coluna 1"
      },
      {
        name: "column2",
        // "Column 2"
        title: "Coluna 2"
      },
      {
        name: "column3",
        // "Column 3"
        title: "Coluna 3"
      }
    ]
  },
  expressionFunctions: {
    age: {
      // [Auto-translated] "Calculates the number of full years since a birth date."
      description: "Calcula o número de anos completos desde a data de nascimento.",
      params: {
        // [Auto-translated] "The date of birth, usually read from a question such as {birthdate}."
        birthdate: "A data de nascimento, geralmente lida a partir de uma pergunta como {birthdate}."
      }
    },
    avg: {
      // [Auto-translated] "Calculates the average of numbers provided individually or in arrays."
      description: "Calcula a média dos números fornecidos individualmente ou em matrizes.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to average."
        values: "Números individuais ou matrizes de números para fazer a média."
      }
    },
    avgInArray: {
      // [Auto-translated] "Calculates the average of the numbers from a specified data field in a collection of items."
      description: "Calcula a média dos números a partir de um campo de dados especificado em uma coleção de itens.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "A coleção de itens a serem lidos, como uma Matriz Multi-Seleção, Matriz Dinâmica ou Painel Dinâmico, referenciada como '{orders}'.",
        // [Auto-translated] "The quoted name of the data field to average, such as a matrix column or panel question named `'quantity'`."
        valueField: "O nome entre aspas do campo de dados a fazer a média, como uma coluna matricial ou uma pergunta de painel chamada ''quantidade''.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`."
        filter: "Uma expressão que seleciona itens pelos valores de campo, como '{price} > 0'."
      }
    },
    count: {
      // [Auto-translated] "Counts individual values and array items together, including items in nested arrays. Skips `null` and `undefined`."
      description: "Conta valores individuais e itens do array juntos, incluindo itens em arrays aninhados. Ignora 'null' e 'undefined'.",
      params: {
        // [Auto-translated] "Individual values or arrays of values to count."
        values: "Valores individuais ou arrays de valores a serem contados."
      }
    },
    countInArray: {
      // [Auto-translated] "Counts how many items have a nonempty value in the specified data field."
      description: "Conta quantos itens têm um valor não vazio no campo de dados especificado.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "A coleção de itens a serem lidos, como uma Matriz Multi-Seleção, Matriz Dinâmica ou Painel Dinâmico, referenciada como '{orders}'.",
        // [Auto-translated] "The quoted name of the data field to check for a value, such as a matrix column or panel question named `'quantity'`."
        valueField: "O nome entre aspas do campo de dados a ser verificado por um valor, como uma coluna matricial ou uma pergunta de painel chamada ''quantidade''.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`."
        filter: "Uma expressão que seleciona itens pelos valores de campo, como '{price} > 0'."
      }
    },
    currentDate: {
      // [Auto-translated] "Returns the current date and time."
      description: "Retorna a data e hora atuais."
    },
    currentYear: {
      // [Auto-translated] "Obsolete. Use the year() function instead."
      description: "Obsoleto. Use a função year() em vez disso."
    },
    dateAdd: {
      // [Auto-translated] "Shifts a date by a given number of time units."
      description: "Desloca uma data por um determinado número de unidades de tempo.",
      params: {
        // [Auto-translated] "The date to shift."
        date: "A data para mudar.",
        // [Auto-translated] "Number of units to add. Use a negative number to subtract."
        numberToAdd: "Número de unidades a adicionar. Use um número negativo para subtrair.",
        // [Auto-translated] "Unit to add or subtract. Use 'days' (default), 'hours', 'minutes', 'seconds', 'months', or 'years'."
        interval: "Unidade para adicionar ou subtrair. Use 'dias' (padrão), 'horas', 'minutos', 'segundos', 'meses' ou 'anos'."
      }
    },
    dateDiff: {
      // [Auto-translated] "Measures the difference between two dates in the requested unit."
      description: "Mede a diferença entre duas datas na unidade solicitada.",
      params: {
        // [Auto-translated] "The start date for the comparison."
        fromDate: "A data de início da comparação.",
        // [Auto-translated] "The end date for the comparison."
        toDate: "A data final para a comparação.",
        // [Auto-translated] "Unit of the result. Use 'days' (default), 'hours', 'minutes', 'seconds', 'months', or 'years'."
        interval: "Unidade do resultado. Use 'dias' (padrão), 'horas', 'minutos', 'segundos', 'meses' ou 'anos'."
      }
    },
    day: {
      // [Auto-translated] "Extracts the day of the month from a date as a number from 1 to 31."
      description: "Extrai o dia do mês de uma data como número de 1 a 31.",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "Um valor de data, como {startDate}. Usa a data de hoje se omitida ou vazia."
      }
    },
    diffDays: {
      // [Auto-translated] "Obsolete. Use the diffDays() function instead."
      description: "Obsoleto. Use a função diffDays() em vez disso."
    },
    displayValue: {
      // [Auto-translated] "Looks up the display text for a question's answer."
      description: "Procura o texto de exibição para a resposta de uma pergunta.",
      params: {
        // [Auto-translated] "The quoted name of the question, such as 'q1'."
        questionName: "O nome citado da pergunta, como 'q1'.",
        // [Auto-translated] "The answer to look up, such as a choice's stored value. Uses the current answer if omitted or empty."
        value: "A resposta a ser pesquisada, como o valor armazenado de uma escolha. Usa a resposta atual se omitida ou vazia."
      }
    },
    getComment: {
      // [Auto-translated] "Returns the comment a respondent entered for a question: the one of a given choice, or of the 'Other' item and the question comment."
      description: "Retorna o comentário inserido por um respondente para uma pergunta: aquele de determinada escolha, ou do item 'Outro' e do comentário da pergunta.",
      params: {
        // [Auto-translated] "Quoted: 'q1'"
        questionName: "Citação: 'q1'"
      }
    },
    getDate: {
      // [Auto-translated] "Converts a value to a JavaScript Date."
      description: "Converte um valor em uma Data JavaScript.",
      params: {
        // [Auto-translated] "A date question's answer or a date string, such as '2026-01-15'."
        value: "A resposta de uma pergunta sobre data ou uma sequência de datas, como '2026-01-15'."
      }
    },
    getYear: {
      // [Auto-translated] "Obsolete. Use the year() function instead."
      description: "Obsoleto. Use a função year() em vez disso."
    },
    hasValue: {
      // [Auto-translated] "Returns true when the survey data holds the key, even when its value is empty (\"\", null, {} or []), and false when the key is missing."
      description: "Retorna true quando os dados da pesquisa contêm a chave, mesmo quando seu valor está vazio (\"\", null, {} ou []), e false quando a chave está ausente.",
      params: {
        // [Auto-translated] "A value name or a path, quoted: 'q1', 'panel.q1', 'matrix.row1.col1'"
        name: "Um nome de valor ou um caminho, entre aspas: 'q1', 'panel.q1', 'matrix.row1.col1'"
      }
    },
    iif: {
      // [Auto-translated] "Chooses between two values based on a condition."
      description: "Escolhe entre dois valores com base em uma condição.",
      params: {
        // [Auto-translated] "An expression that determines which value to return."
        condition: "Uma expressão que determina qual valor retornar.",
        // [Auto-translated] "The result when the condition is truthy."
        valueIfTrue: "O resultado é quando a condição é verdadeira.",
        // [Auto-translated] "The result when the condition is falsy."
        valueIfFalse: "O resultado quando a condição é falsa."
      }
    },
    isContainerReady: {
      // [Auto-translated] "Returns true if every question in the specified page or panel passes validation."
      description: "Retorna true se toda pergunta na página ou painel especificado passar pela validação.",
      params: {
        // [Auto-translated] "The quoted name of the page or panel to validate, such as 'page1'."
        nameOfPanelOrPage: "O nome entre aspas da página ou painel a ser validado, como 'page1'."
      }
    },
    isDisplayMode: {
      // [Auto-translated] "Returns true when the survey is in read-only display mode or preview mode."
      description: "Retorna true quando a pesquisa está em modo de exibição somente leitura ou modo de visualização."
    },
    max: {
      // [Auto-translated] "Finds the largest number among individual arguments and array items."
      description: "Encontra o maior número entre argumentos individuais e itens do array.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to compare."
        values: "Números individuais ou matrizes de números para comparar."
      }
    },
    maxInArray: {
      // [Auto-translated] "Finds the largest number in a data field. Returns that number or a value from another field in the same item."
      description: "Encontra o maior número em um campo de dados. Retorna esse número ou um valor de outro campo no mesmo item.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "A coleção de itens a serem lidos, como uma Matriz Multi-Seleção, Matriz Dinâmica ou Painel Dinâmico, referenciada como '{orders}'.",
        // [Auto-translated] "The quoted name of the data field to compare, such as a matrix column or panel question named `'price'`."
        valueField: "O nome citado do campo de dados a ser comparado, como uma coluna matricial ou uma pergunta de painel chamada ''preço''.",
        // [Auto-translated] "A quoted data field name or a filter expression. If you pass a field name, the result comes from the item with the largest number."
        returnFieldOrFilter: "Um nome de campo de dados entre aspas ou uma expressão de filtro. Se você passar um nome de campo, o resultado vem do item com o maior número.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`. Use this parameter when `returnFieldOrFilter` specifies a data field."
        filter: "Uma expressão que seleciona itens por seus valores de campo, como '{price} > 0'. Use este parâmetro quando 'returnFieldOrFilter' especificar um campo de dados."
      }
    },
    min: {
      // [Auto-translated] "Finds the smallest number among individual arguments and array items."
      description: "Encontra o menor número entre argumentos individuais e itens do array.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to compare."
        values: "Números individuais ou matrizes de números para comparar."
      }
    },
    minInArray: {
      // [Auto-translated] "Finds the smallest number in a data field. Returns that number or a value from another field in the same item."
      description: "Encontra o menor número em um campo de dados. Retorna esse número ou um valor de outro campo no mesmo item.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "A coleção de itens a serem lidos, como uma Matriz Multi-Seleção, Matriz Dinâmica ou Painel Dinâmico, referenciada como '{orders}'.",
        // [Auto-translated] "The quoted name of the data field to compare, such as a matrix column or panel question named `'price'`."
        valueField: "O nome citado do campo de dados a ser comparado, como uma coluna matricial ou uma pergunta de painel chamada ''preço''.",
        // [Auto-translated] "A quoted data field name or a filter expression. If you pass a field name, the result comes from the item with the smallest number."
        returnFieldOrFilter: "Nome de campo de dados entre aspas ou uma expressão de filtro. Se você passar um nome de campo, o resultado vem do item com o menor número.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`. Use this parameter when `returnFieldOrFilter` specifies a data field."
        filter: "Uma expressão que seleciona itens por seus valores de campo, como '{price} > 0'. Use este parâmetro quando 'returnFieldOrFilter' especificar um campo de dados."
      }
    },
    month: {
      // [Auto-translated] "Extracts the month from a date as a number from 1 (January) to 12 (December)."
      description: "Extrai o mês de uma data como número de 1 (janeiro) a 12 (dezembro).",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "Um valor de data, como {startDate}. Usa a data de hoje se omitida ou vazia."
      }
    },
    propertyValue: {
      // [Auto-translated] "Obsolete. Use a property reference such as `{$q1.visible}` instead."
      description: "Obsoleto. Use uma referência de propriedade como '{$q 1.visible}' em vez disso.",
      params: {
        // [Auto-translated] "The quoted name of the question, such as 'q1'."
        questionName: "O nome citado da pergunta, como 'q1'.",
        // [Auto-translated] "The quoted name of the property to read, such as 'visible'."
        propertyName: "O nome citado da propriedade a ser lida, como 'visível'."
      }
    },
    round: {
      // [Auto-translated] "Rounds a number to the nearest value at the specified precision."
      description: "Arredonda um número para o valor mais próximo na precisão especificada.",
      params: {
        // [Auto-translated] "The number to round."
        num: "O número a arredondar.",
        // [Auto-translated] "Number of decimal places. Defaults to 0 for rounding to a whole number."
        precision: "Número de casas decimais. Define como padrão 0 para arredondar para um número inteiro."
      }
    },
    substring: {
      // [Auto-translated] "Extracts a portion of text using zero-based character positions."
      description: "Extrai uma parte do texto usando posições de caracteres baseadas em zero.",
      params: {
        // [Auto-translated] "The text to extract from. Numbers are converted to strings before characters are extracted."
        text: "O texto a ser extraído. Os números são convertidos em strings antes de os caracteres serem extraídos.",
        // [Auto-translated] "Zero-based position of the first character to include."
        start: "Posição baseada em zero do primeiro caractere a ser incluído.",
        // [Auto-translated] "Zero-based position of the first character to leave out. Defaults to the end of the text."
        end: "Posição baseada em zero do primeiro caractere a ser omitido. Define como padrão o final do texto."
      }
    },
    sum: {
      // [Auto-translated] "Adds numbers from individual arguments and arrays, including nested arrays."
      description: "Soma números de argumentos e arrays individuais, incluindo arrays aninhados.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to add."
        values: "Números individuais ou matrizes de números para adicionar."
      }
    },
    sumInArray: {
      // [Auto-translated] "Adds the numbers from a specified data field in a collection of items."
      description: "Adiciona os números de um campo de dados especificado em uma coleção de itens.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "A coleção de itens a serem lidos, como uma Matriz Multi-Seleção, Matriz Dinâmica ou Painel Dinâmico, referenciada como '{orders}'.",
        // [Auto-translated] "The quoted name of the data field to sum, such as a matrix column or panel question named `'total'`."
        dataFieldName: "O nome entre aspas do campo de dados a somar, como uma matriz, coluna ou pergunta de painel chamada ''total''.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`."
        filter: "Uma expressão que seleciona itens pelos valores de campo, como '{price} > 0'."
      }
    },
    today: {
      // [Auto-translated] "Returns today's date with the time set to `00:00:00.000`. You can add or subtract days."
      description: "Retorna a data de hoje com o horário definido para '00:00:00.000'. Você pode adicionar ou subtrair dias.",
      params: {
        // [Auto-translated] "Days to shift from today. Defaults to 0. Use -1 for yesterday."
        daysToAdd: "Dias a deslocar a partir de hoje. Padrão para 0. Use -1 para ontem."
      }
    },
    trunc: {
      // [Auto-translated] "Discards digits beyond the specified number of decimal places."
      description: "Descarta dígitos além do número especificado de casas decimais.",
      params: {
        // [Auto-translated] "The number to truncate."
        num: "O número a ser truncar.",
        // [Auto-translated] "Number of decimal places to keep. Defaults to 0 to keep only the integer part."
        precision: "Número de casas decimais a serem mantidas. Padrão é 0 para manter apenas a parte inteira."
      }
    },
    weekday: {
      // [Auto-translated] "Extracts the day of the week from a date as a number from 0 (Sunday) to 6 (Saturday)."
      description: "Extrai o dia da semana de uma data como número de 0 (domingo) a 6 (sábado).",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "Um valor de data, como {startDate}. Usa a data de hoje se omitida ou vazia."
      }
    },
    year: {
      // [Auto-translated] "Extracts the calendar year from a date."
      description: "Extrai o ano civil de uma data.",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "Um valor de data, como {startDate}. Usa a data de hoje se omitida ou vazia."
      }
    }
  }
};

setupLocale({ localeCode: "pt", strings: portugueseTranslation });