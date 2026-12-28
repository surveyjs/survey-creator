import { setupLocale } from "survey-creator-core";

export var jaStrings = {
  // survey templates
  survey: {
    // "Duplicate"
    duplicate: "複製"
  },
  // Creator tabs
  tabs: {
    // "Preview"
    preview: "プレビュー",
    // "Themes"
    theme: "テーマ",
    // "Translations"
    translation: "翻訳",
    // "Designer"
    designer: "編集",
    // "JSON Editor"
    json: "JSONエディタ",
    // "Logic"
    logic: "アンケートのロジック"
  },
  // Question types
  qt: {
    // "Default"
    default: "デフォルト",
    // "Checkboxes"
    checkbox: "チェックボックス",
    // "Long Text"
    comment: "コメント",
    // [Auto-translated] "Rich Text"
    richtext: "リッチテキスト",
    // "Image Picker"
    imagepicker: "画像選択",
    // "Ranking"
    ranking: "ランキング",
    // "Image"
    image: "画像",
    // "Dropdown"
    dropdown: "ドロップダウン",
    // [Auto-translated] "Multi-Select Dropdown"
    tagbox: "複数選択ドロップダウン",
    // "File Upload"
    file: "ファイル",
    // [Auto-translated] "HTML"
    html: "HTML",
    // "Single-Select Matrix"
    matrix: "マトリックス（単一選択）",
    // "Multi-Select Matrix"
    matrixdropdown: "マトリックス（多項選択）",
    // "Dynamic Matrix"
    matrixdynamic: "マトリックス（動的行）",
    // "Multiple Textboxes"
    multipletext: "複数のテキスト",
    // "Panel"
    panel: "パネル",
    // "Dynamic Panel"
    paneldynamic: "パネル（動的パネル）",
    // "Radio Button Group"
    radiogroup: "ラジオグループ",
    // "Rating Scale"
    rating: "評価",
    // [Auto-translated] "Slider"
    slider: "スライダー",
    // "Single-Line Input"
    text: "単一入力",
    // "Yes/No (Boolean)"
    boolean: "二者択一",
    // "Expression (read-only)"
    expression: "式（読み取り専用）",
    // "Signature"
    signaturepad: "署名パッド",
    // [Auto-translated] "Filter"
    filter: "フィルター",
    // [Auto-translated] "Button Group"
    buttongroup: "ボタングループ"
  },
  toolboxCategories: {
    // "General"
    general: "全体の設定",
    // "Choice Questions"
    choice: "選択の質問",
    // "Text Input Questions"
    text: "テキスト入力の質問",
    // "Containers"
    containers: "コンテナー",
    // "Matrix Questions"
    matrix: "マトリックスの質問",
    // "Misc"
    misc: "その他"
  },
  // Strings in SurveyJS Creator
  ed: {
    // "Default ({0})"
    defaultLocale: "デフォルト（{0}）",
    // "Settings"
    settings: "アンケートの設定",
    // "Open settings"
    settingsTooltip: "アンケートの設定を開く",
    // [Auto-translated] "Survey Settings"
    surveySettings: "アンケート設定",
    // [Auto-translated] "Survey settings"
    surveySettingsTooltip: "アンケート設定",
    // [Auto-translated] "Theme Settings"
    themeSettings: "テーマ設定",
    // [Auto-translated] "Theme settings"
    themeSettingsTooltip: "テーマ設定",
    // [Auto-translated] "Creator Settings"
    creatorSettingTitle: "クリエイター設定",
    // "Show Panel"
    showPanel: "パネルを表示する",
    // "Hide Panel"
    hidePanel: "パネルを非表示にする",
    // [Auto-translated] "Select previous"
    prevSelected: "前を選択",
    // [Auto-translated] "Select next"
    nextSelected: "[次へ] を選択します。",
    // [Auto-translated] "Focus previous"
    prevFocus: "前にフォーカス",
    // [Auto-translated] "Focus next"
    nextFocus: "次にフォーカス",
    // [Auto-translated] "Survey"
    surveyTypeName: "アンケート",
    // [Auto-translated] "Page"
    pageTypeName: "ページ",
    // "page"
    newPageName: "ページ",
    // "question"
    newQuestionName: "質問",
    // "panel"
    newPanelName: "パネル",
    // "Preview Survey Again"
    testSurveyAgain: "アンケートを再度テストする",
    // "You had to navigate to"
    navigateToMsg: "次の場所に移動する必要がありました：",
    // "Save Survey"
    saveSurvey: "アンケートを保存する",
    // "Save Survey"
    saveSurveyTooltip: "アンケートを保存する",
    // [Auto-translated] "Save Theme"
    saveTheme: "テーマを保存",
    // [Auto-translated] "Save Theme"
    saveThemeTooltip: "テーマを保存",
    // [Auto-translated] "Hide errors"
    jsonHideErrors: "エラーを隠す",
    // [Auto-translated] "Show errors"
    jsonShowErrors: "エラーを表示",
    // [Auto-translated] "Fix error"
    jsonFixError: "修正エラー",
    // [Auto-translated] "The survey JSON must be an object."
    jsonRootNotObject: "調査JSONはオブジェクトでなければなりません。",
    // "Undo"
    undo: "元に戻す",
    // "Redo"
    redo: "やり直す",
    // [Auto-translated] "Expand"
    expandTooltip: "膨らむ",
    // [Auto-translated] "Collapse"
    collapseTooltip: "倒れる",
    // "Expand All"
    expandAllTooltip: "すべて展開",
    // "Collapse All"
    collapseAllTooltip: "すべて折りたたむ",
    // [Auto-translated] "Zoom In"
    zoomInTooltip: "ズームインする",
    // [Auto-translated] "Zoom to 100%"
    zoom100Tooltip: "100%にズーム",
    // [Auto-translated] "Zoom Out"
    zoomOutTooltip: "ズームアウト",
    // [Auto-translated] "Lock expand/collapse state for questions"
    lockQuestionsTooltip: "質問の展開/折りたたみ状態のロック",
    // [Auto-translated] "Show more"
    showMoreChoices: "さらに表示",
    // [Auto-translated] "Show less"
    showLessChoices: "表示を減らす",
    // [Auto-translated] "Unknown function: \"{0}\"."
    expressionUnknownFunction: "不明な機能:「{0}」。",
    // [Auto-translated] "Unknown functions: \"{0}\"."
    expressionUnknownFunctions: "未知の機能:「{0}」。",
    // [Auto-translated] "Unknown variable: \"{0}\"."
    expressionUnknownVariable: "未知変数:「{0}」。",
    // [Auto-translated] "Unknown variables: \"{0}\"."
    expressionUnknownVariables: "未知の変数:「{0}」。",
    // [Auto-translated] "Syntax error."
    expressionSyntaxError: "構文の誤りです。",
    // [Auto-translated] "Semantic error."
    expressionSemanticsError: "意味誤りです。",
    // [Auto-translated] "Did you mean {0}?"
    expressionDidYouMean: "{0}って言いたかったの?",
    // [Auto-translated] "Insert question or variable"
    expressionInsertVariable: "質問または変数を挿入",
    // [Auto-translated] "Insert function"
    expressionInsertFunction: "Insert関数",
    // [Auto-translated] "Type to search..."
    expressionPickerSearchPlaceholder: "検索するには入力してください...",
    // [Auto-translated] "Suggestions"
    expressionSuggestions: "提案",
    // [Auto-translated] "Returns: {0}"
    expressionFunctionReturns: "返品:{0}", // {0} the function's return type
    // [Auto-translated] "Show details"
    expressionShowDetails: "詳細を表示",
    // [Auto-translated] "Hide details"
    expressionHideDetails: "詳細を非表示",
    // "Toolbox"
    toolbox: "ツールボックス",
    // [Auto-translated] "Search"
    toolboxSearch: "捜索",
    // [Auto-translated] "Type to search..."
    toolboxFilteredTextPlaceholder: "「検索」...",
    // [Auto-translated] "No results found"
    toolboxNoResultsFound: "結果が見つかりませんでした",
    // [Auto-translated] "No properties to display"
    propertyGridEmptySurveyText: "表示するプロパティがありません",
    // [Auto-translated] "Type to search..."
    propertyGridFilteredTextPlaceholder: "検索するタイプ...",
    // [Auto-translated] "No results found"
    propertyGridNoResultsFound: "結果が見つかりませんでした",
    // [Auto-translated] "Start configuring your form"
    propertyGridPlaceholderTitle: "フォームの設定を開始する",
    // [Auto-translated] "Click any category icon to explore survey settings. Additional settings will become available once you add a survey element to the design surface."
    propertyGridPlaceholderDescription: "任意のカテゴリアイコンをクリックして、アンケート設定を探索します。追加の設定は、デザイン画面にアンケート要素を追加すると使用可能になります。",
    // "Survey Results "
    surveyResults: "アンケート結果： ",
    // "As Table"
    surveyResultsTable: "表として",
    // "As JSON"
    surveyResultsJson: "JSONとして",
    // "Question Title"
    resultsTitle: "質問のタイトル",
    // "Question Name"
    resultsName: "質問名",
    // "Answer Value"
    resultsValue: "回答値",
    // "Display Value"
    resultsDisplayValue: "表示値",
    // "Modified"
    modified: "修正済み",
    // "Saving"
    saving: "保存",
    // "Saved"
    saved: "保存済み",
    // "Error! Editor content is not saved."
    saveError: "エラー！ エディタのコンテンツは保存されません。",
    // [Auto-translated] "Theme Settings"
    themePropertyGridTitle: "テーマ設定",
    // [Auto-translated] "Add Language"
    addLanguageTooltip: "言語を追加",
    // [Auto-translated] "Languages"
    translationLanguages: "言語",
    // [Auto-translated] "Are you certain you wish to delete all strings for this language?"
    translationDeleteLanguage: "この言語のすべての文字列を削除してもよろしいですか?",
    // "Select language to translate"
    translationAddLanguage: "翻訳する言語を選択する",
    // "All Strings"
    translationShowAllStrings: "すべての文字列を表示する",
    // [Auto-translated] "Used Strings Only"
    translationShowUsedStringsOnly: "使用される文字列のみ",
    // [Auto-translated] "Used Strings"
    translationUsedStrings: "使用済み文字列",
    // [Auto-translated] "Strings to show"
    translationStringsFilter: "表示する文字列",
    // "All Pages"
    translationShowAllPages: "すべてのページを表示する",
    // "No strings to translate. Please change the filter."
    translationNoStrings: "翻訳する文字列がありません。フィルターを変更してください。",
    // "Export to CSV"
    translationExportToSCVButton: "CSVにエクスポートする",
    // "Import from CSV"
    translationImportFromSCVButton: "CSVからインポートする",
    // [Auto-translated] "Auto-translate All"
    translateUsigAI: "すべて自動翻訳",
    // [Auto-translated] "Translate from: "
    translateUsigAIFrom: "言語の選択：",
    // [Auto-translated] "Translate remaining strings"
    translateRemainingStrings: "残りの文字列を翻訳する",
    // [Auto-translated] "Untranslated strings"
    translationDialogTitle: "未翻訳の文字列",
    // "Merge {0} with default locale"
    translationMergeLocaleWithDefault: "{0}をデフォルトのロケールにマージする",
    // [Auto-translated] "Translation..."
    translationPlaceHolder: "翻訳。。。",
    // [Auto-translated] "Source: "
    translationSource: "源：",
    // [Auto-translated] "Target: "
    translationTarget: "ターゲット：",
    // [Auto-translated] "Element"
    translationColumnElement: "要素",
    // [Auto-translated] "String"
    translationColumnString: "ストリング",
    // [Auto-translated] "Source language"
    translationSourceLanguage: "出典言語",
    // [Auto-translated] "Target language"
    translationTargetLanguage: "対象言語",
    // [Auto-translated] "{0} of {1} strings translated"
    translationProgress: "翻訳された文字列{1}の音{0}",
    // [Auto-translated] "Are you certain you wish to delete all translated strings for the selected language?"
    translationClearProgress: "選択した言語の翻訳文字列をすべて削除したいと確信していますか?",
    // [Auto-translated] "Form"
    translationSideBySideViewForm: "形式",
    // [Auto-translated] "Grid"
    translationSideBySideViewGrid: "グリッド",
    // [Auto-translated] "View"
    translationView: "View",
    // [Auto-translated] "Translate Manually"
    translationTranslateManually: "手動で翻訳",
    // [Auto-translated] "Clear All"
    translationClearAll: "すべてクリア",
    // [Auto-translated] "Clear all translations for {0}?"
    translationClearAllTitle: "{0}の翻訳をすべてクリアしますか?",
    // [Auto-translated] "You can restore these translations with Undo."
    translationClearAllMessage: "「元に戻す」でこれらの翻訳を復元できます。",
    // [Auto-translated] "Actions"
    translationActions: "行動",
    // [Auto-translated] "Download as CSV"
    translationDownloadCSV: "CSV としてダウンロード",
    // [Auto-translated] "Translate strings"
    translateStrings: "文字列を翻訳する",
    // [Auto-translated] "Survey Strings"
    translationSurveyStrings: "調査のストリングス",
    // [Auto-translated] "No strings to translate"
    translationStateNothingToTranslate: "翻訳する必要のない条件",
    // [Auto-translated] "All strings are translated"
    translationStateAllTranslated: "すべての文字列は翻訳されています",
    // [Auto-translated] "{0} strings are not translated"
    translationStateUntranslated: "{0}文字列は翻訳されません",
    // [Auto-translated] "YouTube links are not supported."
    translationYouTubeNotSupported: "YouTube リンクはサポートされていません。",
    // [Auto-translated] "Export"
    themeExportButton: "輸出",
    // [Auto-translated] "Import"
    themeImportButton: "輸入",
    // [Auto-translated] "Export"
    surveyJsonExportButton: "輸出",
    // [Auto-translated] "Import"
    surveyJsonImportButton: "輸入",
    // [Auto-translated] "Copy to clipboard"
    surveyJsonCopyButton: "クリップボードにコピー",
    // [Auto-translated] "Format JSON"
    surveyJsonFormatButton: "JSON のフォーマット",
    // [Auto-translated] "Reset theme settings to default"
    themeResetButton: "テーマ設定をデフォルトにリセットする",
    // [Auto-translated] "Do you really want to reset the theme? All your customizations will be lost."
    themeResetConfirmation: "本当にテーマをリセットしますか?すべてのカスタマイズが失われます。",
    // [Auto-translated] "Yes, reset the theme"
    themeResetConfirmationOk: "はい、テーマをリセットします",
    // "Add Question"
    addNewQuestion: "質問を追加",
    // [Auto-translated] "Select question type"
    selectQuestionType: "選択問題タイプ",
    // "Select page..."
    selectPage: "ページを選択...",
    // [Auto-translated] "Choices are copied from"
    carryForwardChoicesCopied: "選択肢は",
    // [Auto-translated] "Choices are loaded from a web service."
    choicesLoadedFromWebText: "選択肢は Web サービスから読み込まれます。",
    // [Auto-translated] "Go to settings"
    choicesLoadedFromWebLinkText: "設定に移動",
    // [Auto-translated] "Preview of loaded choice options"
    choicesLoadedFromWebPreviewTitle: "読み込まれた選択肢オプションのプレビュー",
    // [Auto-translated] "Edit expression"
    expressionBannerLinkText: "編集式",
    // [Auto-translated] "HTML content will be here."
    htmlPlaceHolder: "HTMLコンテンツはここにあります。",
    // [Auto-translated] "Drop a question from the toolbox here."
    panelPlaceHolder: "ここにツールボックスから質問をドロップします。",
    // [Auto-translated] "The survey is empty. Drag an element from the toolbox or click the button below."
    surveyPlaceHolder: "アンケートは空です。ツールボックスから要素をドラッグするか、下のボタンをクリックします。",
    // [Auto-translated] "The page is empty. Drag an element from the toolbox or click the button below."
    pagePlaceHolder: "ページは空です。ツールボックスから要素をドラッグするか、下のボタンをクリックします。",
    // [Auto-translated] "Drag and drop an image here or click the button below and choose an image to upload"
    imagePlaceHolder: "ここに画像をドラッグ&ドロップするか、下のボタンをクリックしてアップロードする画像を選択してください",
    // "Click the \"Add Question\" button below to start creating your form."
    surveyPlaceHolderMobile: "下の「質問を追加」ボタンをクリックして、フォームの作成を開始してください。",
    // [Auto-translated] "Your form is empty"
    surveyPlaceholderTitle: "フォームが空です",
    // [Auto-translated] "Your form is empty"
    surveyPlaceholderTitleMobile: "フォームが空です",
    // [Auto-translated] "Drag an element from the toolbox or click the button below."
    surveyPlaceholderDescription: "ツールボックスから要素をドラッグするか、下のボタンをクリックします。",
    // [Auto-translated] "Drag an element from the toolbox or click the button below."
    surveyPlaceholderDescriptionMobile: "ツールボックスから要素をドラッグするか、下のボタンをクリックします。",
    // [Auto-translated] "No preview"
    previewPlaceholderTitle: "プレビューなし",
    // [Auto-translated] "No preview"
    previewPlaceholderTitleMobile: "プレビューなし",
    // [Auto-translated] "The survey doesn't contain any visible elements."
    previewPlaceholderDescription: "調査には、表示されている要素は含まれていません。",
    // [Auto-translated] "The survey doesn't contain any visible elements."
    previewPlaceholderDescriptionMobile: "調査には、表示されている要素は含まれていません。",
    // [Auto-translated] "No strings to translate"
    translationsPlaceholderTitle: "翻訳する文字列はありません",
    // [Auto-translated] "No strings to translate"
    translationsPlaceholderTitleMobile: "翻訳する文字列はありません",
    // [Auto-translated] "Add elements to your form or change the strings filter in the toolbar."
    translationsPlaceholderDescription: "フォームに要素を追加するか、ツールバーの文字列フィルターを変更します。",
    // [Auto-translated] "Add elements to your form or change the strings filter in the toolbar."
    translationsPlaceholderDescriptionMobile: "フォームに要素を追加するか、ツールバーの文字列フィルターを変更します。",
    // "Click the \"Add Question\" button below to add a new element to the page."
    pagePlaceHolderMobile: "下の「質問を追加」ボタンをクリックして、ページに新しい要素を追加します。",
    // "Click the \"Add Question\" button below to add a new element to the panel."
    panelPlaceHolderMobile: "下の「質問を追加」ボタンをクリックして、パネルに新しい要素を追加します。",
    // [Auto-translated] "Click the button below and choose an image to upload"
    imagePlaceHolderMobile: "下のボタンをクリックして、アップロードする画像を選択してください",
    // [Auto-translated] "Choose Image"
    imageChooseImage: "画像を選択",
    // [Auto-translated] "Add {0}"
    addNewTypeQuestion: "{0}を追加", // {0} is localizable question type
    // [Auto-translated] "[LOGO]"
    chooseLogoPlaceholder: "[ロゴ]",
    // [Auto-translated] "Upload logo"
    chooseLogoAriaLabel: "アップロードロゴ",
    // [Auto-translated] "Item "
    choices_Item: "アイテム",
    // [Auto-translated] "Select a file"
    selectFile: "ファイルを選択",
    // [Auto-translated] "Remove the file"
    removeFile: "ファイルを削除する",
    lg: {
      // "Add New Rule"
      addNewItem: "新しいルールを追加",
      // [Auto-translated] "Create a rule to customize the flow of the survey."
      empty_tab: "調査のフローをカスタマイズするルールを作成します。",
      // [Auto-translated] "No logical rules"
      logicPlaceholderTitle: "論理的なルールはありません",
      // [Auto-translated] "No logical rules"
      logicPlaceholderTitleMobile: "論理的なルールはありません",
      // [Auto-translated] "Create a rule to customize the flow of the survey."
      logicPlaceholderDescription: "調査のフローをカスタマイズするルールを作成します。",
      // [Auto-translated] "Create a rule to customize the flow of the survey."
      logicPlaceholderDescriptionMobile: "調査のフローをカスタマイズするルールを作成します。",
      // "Show/hide page"
      page_visibilityName: "ページの可視性",
      // [Auto-translated] "Enable/disable page"
      page_enableName: "ページの有効化/無効化",
      // [Auto-translated] "Make page required"
      page_requireName: "ページを必須にする",
      // "Show/hide panel"
      panel_visibilityName: "パネルの可視性",
      // "Enable/disable panel"
      panel_enableName: "パネルの有効化/無効化",
      // [Auto-translated] "Make panel required"
      panel_requireName: "パネルを必須にする",
      // "Show/hide question"
      question_visibilityName: "質問の可視性",
      // "Enable/disable question"
      question_enableName: "質問の有効化/無効化",
      // "Make question required"
      question_requireName: "質問オプションが必要",
      // [Auto-translated] "Reset question value"
      question_resetValueName: "質問値のリセット",
      // [Auto-translated] "Set question value"
      question_setValueName: "質問値の設定",
      // [Auto-translated] "Show/hide column"
      column_visibilityName: "列の表示/非表示",
      // [Auto-translated] "Enable/disable column"
      column_enableName: "列の有効化/無効化",
      // [Auto-translated] "Make column required"
      column_requireName: "列を必須にする",
      // [Auto-translated] "Reset column value"
      column_resetValueName: "列の値をリセット",
      // [Auto-translated] "Set column value"
      column_setValueName: "列の値を設定する",
      // "Complete survey"
      trigger_completeName: "アンケートを完了する",
      // "Set answer"
      trigger_setvalueName: "質問の値を設定する",
      // "Copy answer"
      trigger_copyvalueName: "質問の値をコピーする",
      // "Skip to question"
      trigger_skipName: "質問にスキップする",
      // "Run expression"
      trigger_runExpressionName: "カスタム式を実行する",
      // "Set \"Thank You\" page markup"
      completedHtmlOnConditionName: "カスタムの「サンキューページ」テキスト",
      // "Make the page visible when the logical expression evaluates to true. Otherwise, keep the page invisible."
      page_visibilityDescription: "論理式がtrue（真）を返した場合、ページを表示にします。それ以外の場合は、非表示にしておきます。",
      // "Make the page visible when the logical expression evaluates to true. Otherwise, keep the panel invisible."
      panel_visibilityDescription: "論理式がtrue（真）を返した場合、パネルを表示にします。それ以外の場合は、非表示にしておきます。",
      // "Make the panel and all elements inside it enabled when the logical expression evaluates to true. Otherwise, keep them disabled."
      panel_enableDescription: "論理式がtrue（真）を返した場合、パネルとその中のすべての要素を有効にします。それ以外の場合は、無効にしておきます。",
      // "Make the question visible when the logical expression evaluates to true. Otherwise, keep the question invisible."
      question_visibilityDescription: "論理式がtrue（真）を返した場合、質問を表示にします。それ以外の場合は、非表示にしておきます。",
      // "Make the question enabled when the logical expression evaluates to true. Otherwise, keep the question disabled."
      question_enableDescription: "論理式がtrue（真）を返した場合、質問を有効にします。それ以外の場合は、無効にしておきます。",
      // "Question becomes required when the logical expression evaluates to true."
      question_requireDescription: "論理式がtrue（真）を返した場合、質問が必須になります。",
      // "When the logical expression evaluates to true, the survey ends, and the respondent sees the \"Thank you\" page."
      trigger_completeDescription: "論理式がtrue（真）を返した場合、アンケートが完了し、エンドユーザーに「サンキューページ」が表示されます。",
      // "When question values used in the logical expression are changed, and the expression evaluates to true, the specified value is assigned to the selected question."
      trigger_setvalueDescription: "論理式で使用される質問の値が変更され、論理式がtrue（真）を返した場合、その値は選択された質問に設定されます。",
      // "When question values used in the logical expression are changed, and the expression evaluates to true, the value of the selected question is copied to another question."
      trigger_copyvalueDescription: "論理式で使用される質問の値が変更され、論理式がtrue（真）を返した場合、選択された1つの質問の値が別の選択された質問にコピーされます。",
      // "When the logical expression evaluates to true, the survey focuses/jumps to the selected question."
      trigger_skipDescription: "論理式がtrue（真）を返した場合、アンケートは選択された質問にスキップ/フォーカスされます。",
      // "When the logical expression evaluates to true, the survey evaluates another expression. Optionally, the result of the latter expression can be assigned as a value to the selected question"
      trigger_runExpressionDescription: "論理式がtrue（真）を返した場合、カスタム式が実行されます。オプションで、この式の結果を選択した質問に設定することができます。",
      // "If the logical expression evaluates to true, the \"Thank You\" page displays the specified content."
      completedHtmlOnConditionDescription: "論理式がtrue（真）を返した場合、「サンキューページ」のデフォルトテキストは指定されたものに変更されます。",
      // [Auto-translated] "New rule"
      itemEmptyExpressionText: "新しいルール",
      // "make page {0} visible"
      page_visibilityText: "ページ{0}を表示にする", // {0} page name
      // "make panel {0} visible"
      panel_visibilityText: "パネル{0}を表示にする", // {0} panel name
      // "make panel {0} enable"
      panel_enableText: "パネル{0}を有効にする", // {0} panel name
      // "make question {0} visible"
      question_visibilityText: "質問{0}を表示にする", // {0} question name
      // "make question {0} enable"
      question_enableText: "質問{0}を有効にする", // {0} question name
      // "make question {0} required"
      question_requireText: "質問{0}を必須にする", // {0} question name
      // [Auto-translated] "reset value for question: {0}"
      question_resetValueText: "質問のリセット値:{0}", // {0} question name.
      // [Auto-translated] "assign value: {1} to question: {0}"
      question_setValueText: "値の割り当て: 質問への{1}: {0}", // {0} question name and {1} setValueExpression
      // [Auto-translated] "make column {0} of question {1} visible"
      column_visibilityText: "質問{1}の列{0}を表示する", // {0} column name, {1} question name
      // [Auto-translated] "make column {0} of question {1} enable"
      column_enableText: "質問の列{0}を有効にする{1}", // {0} column name, {1} question name
      // [Auto-translated] "make column {0} of question {1} required"
      column_requireText: "質問{1}の列{0}を必須にする", // {0} column name, {1} question name
      // [Auto-translated] "reset cell value for column: {0}"
      column_resetValueText: "列のセル値をリセット:{0}", // {0} column name
      // [Auto-translated] "assign cell value: {1} to column: {0}"
      column_setValueText: "セル値の割り当て:列への{1}:{0}", // {0} column name and {1} setValueExpression
      // [Auto-translated] "An expression whose result will be assigned to the target question."
      setValueExpressionPlaceholder: "結果が対象の質問に割り当てられる式。",
      // [Auto-translated] "Enter a value..."
      calculatedValuePlaceholder: "値を入力する...",
      // "survey becomes completed"
      trigger_completeText: "アンケートが完了する",
      // "set into question: {0} value {1}"
      trigger_setvalueText: "質問：{0}値{1}に設定する", // {0} question name, {1} setValue
      // [Auto-translated] "clear question value: {0}"
      trigger_setvalueEmptyText: "明確な質問値:{0}", // {0} question name
      // "copy into question: {0} value from question {1}"
      trigger_copyvalueText: "質問{1}から質問：{0}値にコピーする", // {0} and {1} question names
      // "survey skip to the question {0}"
      trigger_skipText: "アンケートは質問{0}にスキップする", // {0} question name
      // "run expression: '{0}'"
      trigger_runExpressionText1: "式：「{0}」を実行する", // {0} the expression
      // " and set its result into question: {0}"
      trigger_runExpressionText2: " そして、その結果を質問：{0}に設定する", // {0} question name
      // "show custom text for the \"Thank You\" page."
      completedHtmlOnConditionText: "「サンキューページ」のカスタムテキストを表示します。",
      // [Auto-translated] "All Questions"
      showAllQuestions: "すべての質問",
      // [Auto-translated] "All Action Types"
      showAllActionTypes: "すべてのアクションタイプ",
      // "Condition(s)"
      conditions: "条件",
      // "Action(s)"
      actions: "アクション",
      // "Define action(s)"
      actionsEditorTitle: "アクションを定義する",
      // "Delete Action"
      deleteAction: "アクションを削除する",
      // "Add Action"
      addNewAction: "新しいアクションを追加する",
      // "Select action..."
      selectedActionCaption: "追加するアクションを選択…",
      // "The logic expression is empty or invalid. Please correct it."
      expressionInvalid: "論理式が空または無効です。修正してください。",
      // "Please fix issues in your action(s)."
      actionInvalid: "アクションの問題を解決してください。",
      // [Auto-translated] "Logical rules are incomplete"
      uncompletedRule_title: "論理ルールが不完全です",
      // [Auto-translated] "You have not completed some of the logical rules. If you leave the tab now, the changes will be lost. Do you still want to leave the tab without completing the changes?"
      uncompletedRule_text: "一部の論理ルールが完了していません。ここでタブを離れると、変更は失われます。変更を完了せずにタブを離れますか?",
      // [Auto-translated] "Yes"
      uncompletedRule_apply: "はい",
      // [Auto-translated] "No, I want to complete the rules"
      uncompletedRule_cancel: "いいえ、ルールを完成させたい"
    }
  },
  // Host application variables
  vp: {
    // [Auto-translated] "Variable preset"
    selectorTitle: "変数プリセット",
    // [Auto-translated] "None"
    noPreset: "全くありません",
    // [Auto-translated] "View variable values"
    view: "変数値を見る",
    // [Auto-translated] "Variable values"
    viewTitle: "変数の価値",
    // [Auto-translated] "Manage presets"
    edit: "プリセット管理",
    // [Auto-translated] "Variable Presets"
    editorTitle: "可変プリセット",
    // [Auto-translated] "Preset"
    presetName: "プリセット",
    // [Auto-translated] "Description"
    presetDescription: "概要",
    // [Auto-translated] "Add preset"
    addPreset: "プリセットを追加",
    // [Auto-translated] "New preset"
    newPresetName: "新しいプリセット",
    // [Auto-translated] "Delete preset"
    deletePreset: "プリセットを削除",
    // [Auto-translated] "Back"
    back: "戻る",
    // [Auto-translated] "A preset with this name already exists"
    presetNameIsNotUnique: "この名前のプリセットはすでに存在します",
    // [Auto-translated] "Enter a preset name"
    presetNameIsEmpty: "プリセット名を入力してください",
    // [Auto-translated] "Preset"
    listNameColumn: "プリセット",
    // [Auto-translated] "Description"
    listDescriptionColumn: "概要"
  },
  // AI assistant for expressions and conditions
  aiex: {
    // [Auto-translated] "Expression Assistant"
    title: "表現アシスタント",
    // [Auto-translated] "Write with AI"
    actionTitle: "AIで書く",
    // [Auto-translated] "Describe what the expression should do"
    promptTitle: "表現が何をすべきか説明してください",
    // [Auto-translated] "For example: show this question when the respondent is 18 or older"
    promptPlaceholder: "例えば:回答者が18歳以上の場合にこの質問を提示してください",
    // [Auto-translated] "Describe the condition in words"
    promptLineTitle: "その状態を言葉で説明してください",
    // [Auto-translated] "Generate"
    generate: "生成",
    // [Auto-translated] "Refine"
    refine: "リファイン",
    // [Auto-translated] "Explain"
    explain: "説明してください",
    // [Auto-translated] "Stop"
    stop: "やめて",
    // [Auto-translated] "Accept"
    accept: "受け入れろ",
    // [Auto-translated] "Reject"
    reject: "拒否",
    // [Auto-translated] "Apply fix: {0}"
    applyFix: "修正を適用:{0}",
    // [Auto-translated] "Current expression"
    currentExpression: "現在の表現",
    // [Auto-translated] "Suggested expression"
    newExpression: "提案表現",
    // [Auto-translated] "Reads as"
    readsAs: "読み上げは",
    // [Auto-translated] "The assistant's explanation"
    explanation: "助手の説明",
    // [Auto-translated] "Check results"
    findings: "結果を確認してください",
    // [Auto-translated] "Error"
    severityError: "エラー",
    // [Auto-translated] "Warning"
    severityWarning: "警告",
    // [Auto-translated] "Info"
    severityInfo: "情報",
    // [Auto-translated] "in \"{0}\""
    inAction: "「{0}」にて",
    // [Auto-translated] "Describe the expression and select Generate."
    statusReady: "式を説明し、「生成」を選択します。",
    // [Auto-translated] "Waiting for the assistant..."
    statusLoading: "助手を待ってる...",
    // [Auto-translated] "The request was cancelled."
    statusCancelled: "その要請は取り消されました。",
    // [Auto-translated] "The assistant reported: {0}"
    statusError: "助手はこう報告しました。{0}",
    // [Auto-translated] "The assistant did not suggest an expression."
    statusEmpty: "助手は表情を示さなかった。",
    // [Auto-translated] "Review the suggested expression."
    statusReview: "提案された表現を見直してください。",
    // [Auto-translated] "The assistant explained the current expression."
    statusExplained: "助手はその表情について説明した。",
    // [Auto-translated] "The suggested expression has errors and cannot be accepted."
    blockedByErrors: "提案された表現には誤りがあり、受け入れられません。",
    // [Auto-translated] "The suggested expression could not be checked for every place it is written to, so it cannot be accepted."
    notChecked: "提案された式は、書き込まれたすべての場所で検証できないため、受け入れられません。",
    // [Auto-translated] "Add an action to the rule before asking the assistant."
    noActions: "アシスタントに聞く前にルールにアクションを追加してください。",
    // [Auto-translated] "The first suggestion had errors and was corrected automatically."
    fixedAutomatically: "最初の提案には誤りがあり、自動的に修正されました。"
  },
  // Property Editors
  pe: {
    panel: {
      // [Auto-translated] "Panel name"
      name: "パネル名",
      // [Auto-translated] "Panel title"
      title: "パネルタイトル",
      // [Auto-translated] "Panel description"
      description: "パネルの説明",
      // [Auto-translated] "Make the panel visible if"
      visibleIf: "パネルを表示するのは、次の場合です",
      // [Auto-translated] "Make the panel required if"
      requiredIf: "次の場合は、パネルを必須にします",
      // [Auto-translated] "Question order within the panel"
      questionOrder: "パネル内の質問の順序",
      // [Auto-translated] "Move the panel to page"
      page: "パネルをページに移動する",
      // [Auto-translated] "Display the panel on a new line"
      startWithNewLine: "パネルを新しい行に表示する",
      // [Auto-translated] "Panel collapse state"
      state: "パネルの折りたたみ状態",
      // [Auto-translated] "Inline panel width"
      width: "インラインパネル幅",
      // [Auto-translated] "Minimum panel width"
      minWidth: "最小パネル幅",
      // [Auto-translated] "Maximum panel width"
      maxWidth: "パネル幅の最大幅",
      // [Auto-translated] "Number this panel"
      showNumber: "このパネルに番号を付ける"
    },
    panellayoutcolumn: {
      // [Auto-translated] "Effective width, %"
      effectiveWidth: "有効幅、%",
      // [Auto-translated] "Question title width, px"
      questionTitleWidth: "質問タイトルの幅、px"
    },
    paneldynamic: {
      // [Auto-translated] "Panel name"
      name: "パネル名",
      // [Auto-translated] "Panel title"
      title: "パネルタイトル",
      // [Auto-translated] "Panel description"
      description: "パネルの説明",
      // [Auto-translated] "Entry display mode"
      displayMode: "エントリー表示モード",
      // [Auto-translated] "Make the panel visible if"
      visibleIf: "パネルを表示するのは、次の場合です",
      // [Auto-translated] "Make the panel required if"
      requiredIf: "次の場合は、パネルを必須にします",
      // [Auto-translated] "Move the panel to page"
      page: "パネルをページに移動する",
      // [Auto-translated] "Display the panel on a new line"
      startWithNewLine: "パネルを新しい行に表示する",
      // [Auto-translated] "Panel collapse state"
      state: "パネル折りたたみ状態",
      // [Auto-translated] "Inline panel width"
      width: "インラインパネルの幅",
      // [Auto-translated] "Minimum panel width"
      minWidth: "最小パネル幅",
      // [Auto-translated] "Maximum panel width"
      maxWidth: "最大パネル幅",
      // [Auto-translated] "Confirm entry removal"
      confirmDelete: "エントリの削除を確認する",
      // [Auto-translated] "Entry description pattern"
      templateDescription: "エントリの説明パターン",
      // [Auto-translated] "Entry title pattern"
      templateTitle: "エントリータイトルパターン",
      // [Auto-translated] "Entry title placeholder"
      templateTitlePlaceholder: "エントリータイトルのプレースホルダー",
      // [Auto-translated] "Empty panel text"
      noEntriesText: "空のパネルテキスト",
      // [Auto-translated] "Tab title pattern"
      templateTabTitle: "タブ タイトルのパターン",
      // [Auto-translated] "Tab title placeholder"
      tabTitlePlaceholder: "タブ タイトルのプレースホルダー",
      // [Auto-translated] "Make an individual entry visible if"
      templateVisibleIf: "次の場合、個々のエントリを表示する",
      // [Auto-translated] "Number the panel"
      showNumber: "パネルに番号を付ける",
      // [Auto-translated] "Panel title alignment"
      titleLocation: "パネルタイトルの配置",
      // [Auto-translated] "Panel description alignment"
      descriptionLocation: "パネル記述の位置合わせ",
      // [Auto-translated] "Question title alignment"
      templateQuestionTitleLocation: "質問タイトルの配置",
      // [Auto-translated] "Question title width"
      templateQuestionTitleWidth: "質問タイトルの幅",
      // [Auto-translated] "Error message alignment"
      templateErrorLocation: "エラー・メッセージのアライメント",
      // [Auto-translated] "New entry location"
      newPanelPosition: "新しいエントリー場所",
      // [Auto-translated] "Entries per page"
      pageSize: "ページごとのエントリー数",
      // [Auto-translated] "Allow users to sort entries"
      allowSort: "ユーザーがエントリーを並べ替えられるように",
      // [Auto-translated] "Prevent duplicate responses in the following question"
      keyName: "次の質問の重複回答の防止"
    },
    question: {
      // [Auto-translated] "Question name"
      name: "質問名",
      // [Auto-translated] "Question title"
      title: "質問のタイトル",
      // [Auto-translated] "Question description"
      description: "質問の説明",
      // [Auto-translated] "Show the title and description"
      showTitle: "タイトルと説明を表示する",
      // [Auto-translated] "Make the question visible if"
      visibleIf: "次の場合に質問を表示します。",
      // [Auto-translated] "Make the question required if"
      requiredIf: "次の場合は質問を必須にします",
      // [Auto-translated] "Move the question to page"
      page: "質問をページに移動する",
      // [Auto-translated] "Question box collapse state"
      state: "質問ボックスの折りたたみ状態",
      // [Auto-translated] "Number this question"
      showNumber: "この質問に番号を付ける",
      // [Auto-translated] "Question title alignment"
      titleLocation: "質問タイトルの配置",
      // [Auto-translated] "Question description alignment"
      descriptionLocation: "質問の説明の配置",
      // [Auto-translated] "Error message alignment"
      errorLocation: "エラー・メッセージのアライメント",
      // [Auto-translated] "Increase the inner indent"
      indent: "内側のインデントを増やす",
      // [Auto-translated] "Inline question width"
      width: "インラインの質問の幅",
      // [Auto-translated] "Minimum question width"
      minWidth: "質問の最小幅",
      // [Auto-translated] "Maximum question width"
      maxWidth: "質問の最大幅",
      // [Auto-translated] "Update input field value"
      textUpdateMode: "入力フィールド値の更新"
    },
    signaturepad: {
      // [Auto-translated] "Signature area width"
      signatureWidth: "署名領域の幅",
      // [Auto-translated] "Signature area height"
      signatureHeight: "署名領域の高さ",
      // [Auto-translated] "Auto-scale the signature area"
      signatureAutoScaleEnabled: "署名領域の自動スケーリング",
      // [Auto-translated] "Show a placeholder within signature area"
      showPlaceholder: "署名領域内にプレースホルダーを表示する",
      // [Auto-translated] "Placeholder text"
      placeholder: "プレースホルダテキスト",
      // [Auto-translated] "Placeholder text in read-only or preview mode"
      placeholderReadOnly: "読み取り専用モードまたはプレビューモードのプレースホルダーテキスト",
      // [Auto-translated] "Show the Clear button within signature area"
      allowClear: "署名領域内にクリアボタンを表示する",
      // [Auto-translated] "Minimum stroke width"
      penMinWidth: "最小ストローク幅",
      // [Auto-translated] "Maximum stroke width"
      penMaxWidth: "最大ストローク幅",
      // [Auto-translated] "Stroke color"
      penColor: "ストロークの色"
    },
    comment: {
      // [Auto-translated] "Input field height (in lines)"
      rows: "入力フィールドの高さ (行単位)"
    },
    // "Question numbering"
    showQuestionNumbers: "質問番号を表示する",
    // "Question indexing type"
    questionStartIndex: "質問開始インデックス（1、2または「A」、「a」）",
    expression: {
      // [Auto-translated] "Expression name"
      name: "エクスプレッション名",
      // [Auto-translated] "Expression title"
      title: "エクスプレッションのタイトル",
      // [Auto-translated] "Expression description"
      description: "式の説明",
      // [Auto-translated] "Expression"
      expression: "表現"
    },
    trigger: {
      // [Auto-translated] "Expression"
      expression: "表現"
    },
    calculatedvalue: {
      // [Auto-translated] "Expression"
      expression: "表現"
    },
    filter: {
      // [Auto-translated] "Question to filter"
      targetQuestion: "フィルターをかける質問",
      // [Auto-translated] "Filter fields"
      fields: "フィルターフィールド",
      // [Auto-translated] "Show quick filters"
      showQuickFilters: "クイックフィルターを表示",
      // [Auto-translated] "Show search bar"
      showSearchBar: "検索バーを表示",
      // [Auto-translated] "Fields to search"
      searchFields: "検索するフィールド",
      // [Auto-translated] "Search placeholder text"
      searchPlaceholder: "検索プレースホルダーテキスト",
      // [Auto-translated] "Show the All Filters button"
      showAllFiltersButton: "すべてのフィルターを表示ボタン",
      // [Auto-translated] "Filter presets"
      presets: "フィルタープリセット",
      // [Auto-translated] "Default preset"
      defaultPreset: "デフォルトプリセット",
      // [Auto-translated] "Show presets"
      showPresets: "プリセットを表示",
      // [Auto-translated] "Allow users to edit presets"
      allowEditPresets: "ユーザーがプリセットを編集できるようにする",
      // [Auto-translated] "Allow users to add presets"
      allowAddPresets: "ユーザーがプリセットを追加できるようにする",
      // [Auto-translated] "Allow users to delete presets"
      allowDeletePresets: "ユーザーがプリセットを削除できるようにする"
    },
    filterpreset: {
      // [Auto-translated] "Preset name"
      name: "プリセット名",
      // [Auto-translated] "Preset title"
      title: "プリセットタイトル",
      // [Auto-translated] "Filter expression"
      expression: "フィルター式",
      // [Auto-translated] "Allow users to edit this preset"
      allowEdit: "ユーザーがこのプリセットを編集できるようにする",
      // [Auto-translated] "Allow users to delete this preset"
      allowDelete: "ユーザーがこのプリセットを削除できるようにします"
    },
    filterfield: {
      // [Auto-translated] "Field name"
      name: "フィールド名",
      // [Auto-translated] "Field title"
      title: "フィールドタイトル",
      // [Auto-translated] "Available operators"
      operators: "利用可能なオペレーター",
      // [Auto-translated] "Show in quick filters"
      showInQuickFilters: "クイックフィルターで表示"
    },
    sortcriterion: {
      // [Auto-translated] "Sort by"
      field: "並べ替え",
      // [Auto-translated] "Order"
      direction: "秩序"
    },
    urlconditionitem: {
      // [Auto-translated] "Expression"
      expression: "表現"
    },
    htmlconditionitem: {
      // [Auto-translated] "Expression"
      expression: "表現"
    },
    // survey templates
    survey: {
      // [Auto-translated] "Survey title"
      title: "調査タイトル",
      // [Auto-translated] "Survey description"
      description: "調査内容",
      // [Auto-translated] "Make the survey read-only"
      readOnly: "調査を読み取り専用にする",
      // [Auto-translated] "Regional formats"
      regionalFormat: "地域フォーマット"
    },
    page: {
      // [Auto-translated] "Page name"
      name: "ページ名",
      // [Auto-translated] "Page title"
      title: "ページタイトル",
      // [Auto-translated] "Page description"
      description: "ページの説明",
      // [Auto-translated] "Make the page visible if"
      visibleIf: "次の場合にページを表示します",
      // [Auto-translated] "Make the page required if"
      requiredIf: "次の場合は、ページを必須にします",
      // [Auto-translated] "Time limit to complete the page"
      timeLimit: "ページを完成させるための制限時間",
      // [Auto-translated] "Question order on the page"
      questionOrder: "ページ上の質問の順序"
    },
    matrixdropdowncolumn: {
      // [Auto-translated] "Column name"
      name: "列名",
      // [Auto-translated] "Column title"
      title: "列のタイトル",
      // [Auto-translated] "Prevent duplicate responses"
      isUnique: "回答の重複を防ぐ",
      // [Auto-translated] "Column width"
      width: "列幅",
      // [Auto-translated] "Minimum column width"
      minWidth: "最小列幅",
      // [Auto-translated] "Input field height (in lines)"
      rows: "入力フィールドの高さ (行単位)",
      // [Auto-translated] "Make the column visible if"
      visibleIf: "次の場合に列を表示します",
      // [Auto-translated] "Make the column required if"
      requiredIf: "次の場合は、列を必須にします",
      // [Auto-translated] "Each option in a separate column"
      showInMultipleColumns: "個別の列に各オプション",
      // [Auto-translated] "Allow sorting by this column"
      allowSort: "この列によるソートを許可してください"
    },
    matrixcolumn: {
      // [Auto-translated] "Clear others in the same row"
      isExclusive: "同じ行の他のものをクリアする"
    },
    multipletextitem: {
      // [Auto-translated] "Name"
      name: "名前",
      // [Auto-translated] "Title"
      title: "タイトル"
    },
    masksettings: {
      // [Auto-translated] "Save masked value in survey results"
      saveMaskedValue: "アンケート結果にマスクされた値を保存する"
    },
    regionalformat: {
      // [Auto-translated] "Region"
      locale: "地域",
      // [Auto-translated] "Date pattern"
      datePattern: "日付パターン",
      // [Auto-translated] "Time pattern"
      timePattern: "時間パターン",
      // [Auto-translated] "Decimal separator"
      decimalSeparator: "十進区分器",
      // [Auto-translated] "Thousands separator"
      thousandsSeparator: "千区切り記号",
      // [Auto-translated] "Currency symbol"
      currencySymbol: "通貨記号",
      // [Auto-translated] "Currency pattern"
      currencyPattern: "通貨パターン"
    },
    patternmask: {
      // [Auto-translated] "Value pattern"
      pattern: "値パターン"
    },
    datetimemask: {
      // [Auto-translated] "Minimum value"
      min: "最小値",
      // [Auto-translated] "Maximum value"
      max: "最大値"
    },
    numericmask: {
      // [Auto-translated] "Allow negative values"
      allowNegativeValues: "負の値を許可する",
      // [Auto-translated] "Thousands separator"
      thousandsSeparator: "1000 の位の区切り記号",
      // [Auto-translated] "Decimal separator"
      decimalSeparator: "小数点記号",
      // [Auto-translated] "Value precision"
      precision: "値の精度",
      // [Auto-translated] "Show trailing zeros"
      showTrailingZeros: "ゼロの後ろを表示",
      // [Auto-translated] "Minimum value"
      min: "最小値",
      // [Auto-translated] "Maximum value"
      max: "最大値"
    },
    currencymask: {
      // [Auto-translated] "Currency symbol"
      currencySymbol: "通貨記号",
      // [Auto-translated] "Currency pattern"
      currencyPattern: "通貨パターン"
    },
    // [Auto-translated] "Clear others when selected"
    isExclusive: "選択時に他のユーザーをクリアする",
    // [Auto-translated] "Display both text and value"
    showValue: "テキストと値の両方を表示する",
    // [Auto-translated] "Require user to enter a comment"
    isCommentRequired: "ユーザーにコメントの入力を要求する",
    // "Display area height"
    imageHeight: "イメージの高さ",
    // "Display area width"
    imageWidth: "イメージの幅",
    // "Join identifier"
    valueName: "値名",
    // [Auto-translated] "Default display value for dynamic texts"
    defaultDisplayValue: "ダイナミックテキストのデフォルトの表示値",
    // [Auto-translated] "Label alignment"
    rateDescriptionLocation: "ラベルの配置",
    // [Auto-translated] "Cell error message alignment"
    cellErrorLocation: "セル・エラー・メッセージの配置",
    // [Auto-translated] "Enabled"
    enabled: "有効",
    // [Auto-translated] "Disabled"
    disabled: "無効",
    // [Auto-translated] "Inherit"
    inherit: "受け継ぐ",
    // [Auto-translated] "Clear"
    clear: "クリア",
    // [Auto-translated] "Set"
    set: "セット",
    // [Auto-translated] "Change"
    change: "変える",
    // [Auto-translated] "Close"
    close: "閉める",
    // "Delete"
    delete: "削除",
    // "Add New"
    addNew: "新規追加:",
    // "Click to add an item..."
    addItem: "クリックしてアイテムを追加…",
    // [Auto-translated] "Click to remove the item..."
    removeItem: "クリックしてアイテムを削除します...",
    // [Auto-translated] "Add {0}"
    addItemAriaLabel: "{0}",
    // [Auto-translated] "Remove {0}"
    removeItemAriaLabel: "{0}を外してください",
    // [Auto-translated] "Drag the item"
    dragItem: "アイテムをドラッグする",
    // [Auto-translated] "Expand nested choices"
    expandNestedChoices: "ネストされた選択肢を拡大する",
    // [Auto-translated] "Collapse nested choices"
    collapseNestedChoices: "崩壊入れ子選択",
    // [Auto-translated] "Expand nested choices of {0}"
    expandNestedChoicesAriaLabel: "{0}の入れ子型の選択肢を拡大する",
    // [Auto-translated] "Collapse nested choices of {0}"
    collapseNestedChoicesAriaLabel: "{0}の崩壊ネスト選択",
    // [Auto-translated] "Show description"
    showDescription: "番組の説明",
    // [Auto-translated] "Hide description"
    hideDescription: "隠れ家の説明",
    // "Edit"
    edit: "編集",
    // [Auto-translated] "Done"
    doneEditing: "完成です",
    // [Auto-translated] "Value is empty"
    emptyValue: "値が空です",
    // "Manual Entry"
    fastEntry: "高速入力",
    // [Auto-translated] "Value '{0}' is not unique"
    fastEntryNonUniqueError: "値 '{0}' は一意ではありません",
    // [Auto-translated] "Please limit the number of items from {0} to {1}"
    fastEntryChoicesCountError: "アイテムの数は{0}から{1}に制限してください",
    // [Auto-translated] "Please enter at least {0} items"
    fastEntryChoicesMinCountError: "{0}項目以上入力してください",
    // [Auto-translated] "Enter the list of choice options and their IDs in the following format:\n\nid|option\n\nA choice option ID is not visible to respondents and can be used in conditional rules."
    fastEntryPlaceholder: "選択肢のリストとその ID を次の形式で入力します。\n\nid|オプション\n\n選択肢 ID は回答者には表示されず、条件付きルールで使用できます。",
    // "Please select the action"
    conditionActionEmpty: "アクションを選択してください",
    // "Select a question..."
    conditionSelectQuestion: "質問を選択...",
    // "Select a page..."
    conditionSelectPage: "ページを選択...",
    // "Select a panel..."
    conditionSelectPanel: "パネルを選択...",
    // "Press ctrl+space to get expression completion hint"
    aceEditorHelp: "表現の補完のヒントを取得するには「ctrl+space」を押してください",
    // [Auto-translated] "Preview answers before submitting"
    showPreviewBeforeComplete: "提出前に回答をプレビューする",
    // [Auto-translated] "Enabled by a condition"
    overridingPropertyPrefix: "条件によって有効にされる",
    // [Auto-translated] "Reset"
    resetToDefaultCaption: "リセット",
    // "Please enter a value"
    propertyIsEmpty: "値を入力してください",
    // "Please enter a unique value"
    propertyIsNoUnique: "固有値を入力してください",
    // "Please enter a unique name"
    propertyNameIsNotUnique: "固有名を入力してください",
    // "Do not use reserved words: \"item\", \"choice\", \"panel\", \"row\"."
    propertyNameIsIncorrect: "予約語は使用しないでください: \"アイテム\"、 \"選択肢\"、 \"パネル\"、 \"行\"。",
    // "You don't have any items yet"
    listIsEmpty: "新しいアイテムを追加",
    // [Auto-translated] "No choices"
    "listIsEmpty@choices": "選択肢はない",
    // [Auto-translated] "No custom rating values"
    "listIsEmpty@rateValues": "カスタム評価値はありません",
    // [Auto-translated] "No custom labels"
    "listIsEmpty@customLabels": "カスタムラベルは使いません",
    // [Auto-translated] "No areas"
    "listIsEmpty@areas": "エリアはない",
    // [Auto-translated] "No columns"
    "listIsEmpty@columns": "柱はありません",
    // [Auto-translated] "No layout columns"
    "listIsEmpty@gridLayoutColumns": "レイアウト欄はありません",
    // [Auto-translated] "No rows"
    "listIsEmpty@rows": "列はなし",
    // [Auto-translated] "No validation rules"
    "listIsEmpty@validators": "検証ルールはありません",
    // [Auto-translated] "No custom variables"
    "listIsEmpty@calculatedValues": "カスタム変数は使いません",
    // [Auto-translated] "No triggers"
    "listIsEmpty@triggers": "トリガーなし",
    // [Auto-translated] "No conditional markup"
    "listIsEmpty@completedHtmlOnCondition": "条件付きマークアップはありません",
    // [Auto-translated] "No links"
    "listIsEmpty@navigateToUrlOnCondition": "リンクはありません",
    // [Auto-translated] "No pages"
    "listIsEmpty@pages": "ページはない",
    // [Auto-translated] "No sort levels"
    "listIsEmpty@sortCriteria": "レベルはない",
    // [Auto-translated] "No presets"
    "listIsEmpty@filterPresets": "プリセットなし",
    // [Auto-translated] "No fields"
    "listIsEmpty@filterFields": "フィールドなし",
    // [Auto-translated] "Add choice"
    "addNew@choices": "選択肢を加える",
    // [Auto-translated] "Add rating value"
    "addNew@rateValues": "評価価値の追加",
    // [Auto-translated] "Add label"
    "addNew@customLabels": "ラベルを追加",
    // [Auto-translated] "Add area"
    "addNew@areas": "面積の追加",
    // [Auto-translated] "Add column"
    "addNew@columns": "列を追加",
    // [Auto-translated] "Add row"
    "addNew@rows": "行を追加",
    // [Auto-translated] "Add rule"
    "addNew@validators": "ルールを追加",
    // [Auto-translated] "Add variable"
    "addNew@calculatedValues": "変数を追加する",
    // [Auto-translated] "Add trigger"
    "addNew@triggers": "トリガーを追加する",
    // [Auto-translated] "Add markup"
    "addNew@completedHtmlOnCondition": "マークアップを足します",
    // [Auto-translated] "Add link"
    "addNew@navigateToUrlOnCondition": "リンクを追加",
    // [Auto-translated] "Add page"
    "addNew@pages": "ページを追加",
    // [Auto-translated] "Add sort level"
    "addNew@sortCriteria": "ソートレベルを追加",
    // [Auto-translated] "Add preset"
    "addNew@filterPresets": "プリセットを追加",
    // [Auto-translated] "Add field"
    "addNew@filterFields": "追加フィールド",
    // "Value"
    value: "値",
    // "Text"
    text: "テキスト",
    // "Image or video file URL"
    imageLink: "画像リンク",
    // [Auto-translated] "URL"
    url: "URL",
    // "Path to data"
    path: "パス",
    choicesbyurl: {
      // [Auto-translated] "Web service URL"
      url: "Web サービス URL",
      // [Auto-translated] "Get value to store from the following property"
      valueName: "次のプロパティから格納する値を取得します"
    },
    // "Get value to display from the following property"
    titleName: "タイトル名",
    // [Auto-translated] "Get file URLs from the following property"
    imageLinkName: "次のプロパティからファイル URL を取得する",
    // "Accept empty response"
    allowEmptyResponse: "空の応答を許可",
    // "Survey Title"
    surveyTitlePlaceholder: "調査タイトルを入力",
    // "Page {num}"
    pageTitlePlaceholder: "ページタイトルを入力",
    // [Auto-translated] "Panel Title"
    panelTitlePlaceholder: "パネルタイトル",
    // [Auto-translated] "Start Page"
    startPageTitlePlaceholder: "スタートページ",
    // "Description"
    descriptionPlaceholder: "詳細を入力",
    // "Description"
    surveyDescriptionPlaceholder: "調査の詳細を入力",
    // "Description"
    pageDescriptionPlaceholder: "ページの詳細を入力",
    // [Auto-translated] "Wrap choices"
    textWrapEnabled: "ラップの選択肢",
    // "Enable the \"Other\" option"
    showOtherItem: "他のアイテム",
    // "Rename the \"Other\" option"
    otherText: "他のアイテムのテキスト",
    // "Enable the \"None\" option"
    showNoneItem: "ノーアイテム",
    // [Auto-translated] "Enable the \"Refuse to Answer\" option"
    showRefuseItem: "「応答を拒否」オプションを有効にする",
    // [Auto-translated] "Enable the \"Don't Know\" option"
    showDontKnowItem: "「わからない」オプションを有効にする",
    // "Rename the \"None\" option"
    noneText: "ノーアイテムのテキスト",
    // "Enable the \"Select All\" option"
    showSelectAllItem: "アイテムを全て選択",
    // "Rename the \"Select All\" option"
    selectAllText: "アイテムを全て選択のテキスト",
    // "Minimum value for auto-generated items"
    choicesMin: "自動生成アイテムの最小値",
    // "Maximum value for auto-generated items"
    choicesMax: "自動生成アイテムの最大値",
    // "Step value for auto-generated items"
    choicesStep: "自動生成アイテムの差",
    // "Name"
    name: "名前",
    // "Title"
    title: "タイトル",
    // "Cell input type"
    cellType: "セルタイプ",
    // "Column count"
    colCount: "行の数",
    // "Choice order"
    choicesOrder: "選択順",
    // [Auto-translated] "Allow custom choices"
    allowCustomChoices: "カスタム選択を許可する",
    // [Auto-translated] "\"Create Custom Choice\" command text"
    createCustomChoiceText: "「Create Custom Choice」コマンドテキスト",
    // "Visible"
    visible: "表示",
    // "Required"
    isRequired: "必須",
    // [Auto-translated] "Require a positive answer"
    requireTrue: "肯定的な答えを求める",
    // [Auto-translated] "Mark as required"
    markRequired: "必須としてマーク",
    // [Auto-translated] "Remove the required mark"
    removeRequiredMark: "必要なマークを削除する",
    // "Require an answer in each row"
    eachRowRequired: "全ての列で回答必須",
    // [Auto-translated] "Prevent duplicate responses in rows"
    eachRowUnique: "行での回答の重複を防ぐ",
    // "Error message for required questions"
    requiredErrorText: "必要なエラーテキスト",
    // [Auto-translated] "Error message when Yes is required"
    requireTrueErrorText: "「はい」が必要な場合のエラーメッセージ",
    // "Display the question on a new line"
    startWithNewLine: "ニューラインで開始",
    // "Rows"
    rows: "列数",
    // "Columns"
    cols: "行の数",
    // "Placeholder text within input field"
    placeholder: "プレースホルダの入力",
    // "Show preview area"
    showPreview: "プレビューエリア表示",
    // "Store file content in JSON result as text"
    storeDataAsText: "ファイルのコンテンツをテキストとしてJSONの結果に保存",
    // "Maximum file size (in bytes)"
    maxSize: "ファイルの最大サイズ（byte）",
    // [Auto-translated] "Maximum number of files"
    maxFiles: "最大ファイル数",
    // "Row count"
    rowCount: "列数",
    // [Auto-translated] "Rows per page"
    pageSize: "ページあたりの行数",
    // [Auto-translated] "Allow users to sort rows"
    allowSort: "ユーザーが行を並べ替えることを許可します",
    // [Auto-translated] "Maximum sort levels"
    maxSortLevel: "最大ソートレベル",
    // [Auto-translated] "Default sort order"
    sortCriteria: "デフォルトのソート順序",
    // [Auto-translated] "Show sort bar"
    showSortBar: "ソートバー表示",
    // "Columns layout"
    columnLayout: "行のレイアウト",
    // "\"Add Row\" button alignment"
    addRowButtonLocation: "列ボタンのロケーションを追加",
    // [Auto-translated] "Transpose rows to columns"
    transposeData: "行を列に転置する",
    // "\"Add Row\" button text"
    addRowText: "行ボタンのテキストを追加",
    // "\"Remove Row\" button text"
    removeRowText: "行ボタンのテキストを削除",
    // [Auto-translated] "Input field title pattern"
    singleInputTitleTemplate: "入力フィールドのタイトルパターン",
    // "Minimum rating value"
    rateMin: "最小レート",
    // "Maximum rating value"
    rateMax: "最大レート",
    // "Step value"
    rateStep: "レートステップ",
    // "Minimum value label"
    minRateDescription: "最小レートの詳細",
    // "Maximum value label"
    maxRateDescription: "最大レートの説明",
    // "Input type"
    inputType: "入力タイプ",
    // "Default Answer"
    defaultValue: "デフォルト値",
    // "Default texts"
    cellsDefaultRow: "デフォルトのセルテキスト",
    // "Maximum character limit"
    maxLength: "最大長",
    // [Auto-translated] "and"
    and: "そして",
    // [Auto-translated] "or"
    or: "又は",
    // "Remove"
    remove: "削除する",
    // "Add Condition"
    addCondition: "条件を追加する",
    // [Auto-translated] "Select a question to start configuring conditions."
    emptyLogicPopupMessage: "質問を選択して、条件の設定を開始します。",
    // [Auto-translated] "If"
    if: "もし",
    // [Auto-translated] "then"
    then: "そうしたら",
    // [Auto-translated] "Target question"
    setToName: "ターゲットの質問",
    // [Auto-translated] "Question to copy answer from"
    fromName: "回答をコピーする質問",
    // [Auto-translated] "Question to skip to"
    gotoName: "スキップする質問",
    // [Auto-translated] "Rule is incorrect"
    ruleIsNotSet: "ルールが正しくありません",
    // [Auto-translated] "Add to the survey results"
    includeIntoResult: "アンケート結果に追加する",
    // [Auto-translated] "Calculate only on survey completion"
    calculateOnComplete: "調査完了時のみ計算",
    // "Make the title and description visible"
    showTitle: "タイトルの表示/非表示",
    // "Select a survey language"
    locale: "デフォルトの言語",
    // "Select device type"
    simulator: "デバイスを選択する",
    // "Switch to landscape orientation"
    landscapeOrientation: "横向き",
    // [Auto-translated] "Switch to portrait orientation"
    portraitOrientation: "縦向きに切り替える",
    // "Clear hidden question values"
    clearInvisibleValues: "非表示の値をクリアする",
    // "Limit to one response"
    cookieName: "Cookie名（ローカルで2回アンケートを実行しないようにするため）",
    // "Auto-save survey progress on page change"
    partialSendEnabled: "次のページにアンケート結果を送信する",
    // "Save the \"Other\" option value as a separate property"
    storeOthersAsComment: "「その他」の値を別のフィールドに保存する",
    // "Show page titles"
    showPageTitles: "ページタイトルを表示する",
    // "Show page numbers"
    showPageNumbers: "ページ番号を表示する",
    // "\"Previous Page\" button text"
    pagePrevText: "「前のページへ」ボタンのテキスト",
    // "\"Next Page\" button text"
    pageNextText: "「次のページへ」ボタンのテキスト",
    // "\"Complete Survey\" button text"
    completeText: "「完了」ボタンのテキスト",
    // "\"Review Answers\" button text"
    previewText: "「プレビュー」ボタンのテキスト",
    // [Auto-translated] "Show the preview page in navigation"
    showPreviewInNavigation: "ナビゲーションでプレビューページを表示する",
    // [Auto-translated] "Preview page title in navigation"
    previewNavigationTitle: "ナビゲーションでページタイトルをプレビューする",
    // "\"Edit Answer\" button text"
    editText: "「編集」ボタンのテキスト",
    // "\"Start Survey\" button text"
    startSurveyText: "「開始」ボタンのテキスト",
    // "Show navigation buttons"
    showNavigationButtons: "ナビゲーションボタンを表示する（デフォルトのナビゲーション）",
    // [Auto-translated] "Navigation buttons alignment"
    navigationButtonsLocation: "ナビゲーション ボタンの配置",
    // "Show the \"Previous Page\" button"
    showPrevButton: "「前へ」ボタンを表示する（ユーザーは前のページに戻ることができます）",
    // "First page is a start page"
    firstPageIsStartPage: "アンケートの最初のページは、開始ページです。",
    // "Show the \"Thank You\" page"
    showCompletePage: "完了したページを最後に表示する（completedHtml）",
    // "Auto-advance to the next page"
    autoAdvanceEnabled: "すべての質問に回答すると、自動的に次のページに移動します",
    // [Auto-translated] "Complete the survey automatically"
    autoAdvanceAllowComplete: "調査に自動的に回答する",
    // "Show the progress bar"
    showProgressBar: "プログレスバーを表示する",
    // [Auto-translated] "Progress bar alignment"
    progressBarLocation: "プログレスバーの配置",
    // "Question title alignment"
    questionTitleLocation: "質問のタイトルの場所",
    // "Question title width"
    questionTitleWidth: "質問タイトルの幅",
    // "Required symbol(s)"
    requiredMark: "質問には記号が必要",
    // "Question title template, default is: '{no}. {require} {title}'"
    questionTitleTemplate: "質問タイトルのテンプレート、デフォルトは「{no}. {require} {title}」です",
    // "Error message alignment"
    questionErrorLocation: "質問エラーの場所",
    // "Focus first question on a new page"
    autoFocusFirstQuestion: "ページを変える際に最初の質問に焦点を合わせる",
    // [Auto-translated] "Enable choice shortcuts"
    choiceShortcutsEnabled: "選択ショートカットを有効にする",
    // [Auto-translated] "Show formatting toolbar"
    toolbarVisibility: "書式設定ツールバーを表示",
    // [Auto-translated] "Show keyboard hints"
    showKeyboardHints: "キーボードのヒントを表示",
    // "Question order"
    questionOrder: "ページ上の要素の順序",
    // "Time limit to complete the survey"
    timeLimit: "アンケート終了までの最長時間",
    // "Time limit to complete one page"
    timeLimitPerPage: "アンケートの1ページを終了するまでの最長時間",
    // [Auto-translated] "Use a timer"
    showTimer: "タイマーを使用する",
    // "Timer alignment"
    timerLocation: "タイマーパネルを表示する",
    // "Timer mode"
    timerInfoMode: "タイマーパネルモードを表示",
    // "Enable entry addition"
    allowAddPanel: "パネルの追加を許可",
    // "Enable entry removal"
    allowRemovePanel: "パネルの削除を許可",
    // "\"Add Entry\" button text"
    addPanelText: "パネルテキストを追加しています",
    // "\"Remove Entry\" button text"
    removePanelText: "パネルテキストを削除しています",
    // "Show all elements on one page"
    isSinglePage: "1ページ上にすべてのエレメントを表示",
    // "HTML markup"
    html: "HTML",
    // [Auto-translated] "Answer"
    setValue: "答える",
    // [Auto-translated] "Storage format"
    dataFormat: "ストレージ形式",
    // [Auto-translated] "Enable row addition"
    allowAddRows: "行の追加を有効にする",
    // [Auto-translated] "Enable row removal"
    allowRemoveRows: "行の削除を有効にする",
    // [Auto-translated] "Enable row reordering"
    allowRowReorder: "行の並べ替えを有効にする",
    // [Auto-translated] "Does not apply if you specify the exact display area width or height."
    responsiveImageSizeHelp: "正確な表示領域の幅または高さを指定した場合は適用されません。",
    // [Auto-translated] "Minimum display area width"
    minImageWidth: "最小表示領域幅",
    // [Auto-translated] "Maximum display area width"
    maxImageWidth: "最大表示領域幅",
    // [Auto-translated] "Minimum display area height"
    minImageHeight: "最小表示領域の高さ",
    // [Auto-translated] "Maximum display area height"
    maxImageHeight: "最大表示領域高さ",
    // "Minimum value"
    minValue: "最小値",
    // "Maximum value"
    maxValue: "最大値",
    // [Auto-translated] "Case insensitive"
    caseInsensitive: "大文字と小文字を区別しない",
    // "Minimum length (in characters)"
    minLength: "最小長",
    // "Allow digits"
    allowDigits: "数字を許可",
    // "Minimum count"
    minCount: "最小数",
    // "Maximum count"
    maxCount: "最大数",
    // "Regular expression"
    regex: "正規表現",
    surveyvalidator: {
      // [Auto-translated] "Notification message for invalid input"
      text: "無効な入力の通知メッセージ",
      // [Auto-translated] "Valid when"
      expression: "有効の場合",
      // [Auto-translated] "Notification type"
      notificationType: "通知タイプ",
      // [Auto-translated] "Maximum length (in characters)"
      maxLength: "最大長 (文字数)"
    },
    // "Total row header"
    totalText: "テキストの合計",
    // "Aggregation method"
    totalType: "タイプの合計",
    // "Total value expression"
    totalExpression: "表現の合計",
    // "Total value display format"
    totalDisplayStyle: "表示スタイルの合計",
    // "Currency"
    totalCurrency: "通貨の合計",
    // "Formatted string"
    totalFormat: "形式の合計",
    // [Auto-translated] "Survey logo"
    logo: "調査ロゴ",
    // [Auto-translated] "Survey layout"
    questionsOnPageMode: "調査レイアウト",
    // [Auto-translated] "Restrict answer length"
    maxTextLength: "回答の長さを制限する",
    // [Auto-translated] "Restrict comment length"
    maxCommentLength: "コメントの長さを制限する",
    // [Auto-translated] "Comment area height (in lines)"
    commentAreaRows: "コメント領域の高さ (行単位)",
    // [Auto-translated] "Auto-expand text areas"
    autoGrowComment: "テキスト領域の自動展開",
    // [Auto-translated] "Allow users to resize text areas"
    allowResizeComment: "ユーザーがテキスト領域のサイズを変更できるようにする",
    // "Update input field values"
    textUpdateMode: "テキストの質問値を更新する",
    // [Auto-translated] "Input mask type"
    maskType: "定型入力の種類",
    // [Auto-translated] "Set focus on the first invalid answer"
    autoFocusFirstError: "最初の無効な回答にフォーカスを設定する",
    // [Auto-translated] "Run validation"
    checkErrorsMode: "検証の実行",
    // [Auto-translated] "Validate empty fields on lost focus"
    validateVisitedEmptyFields: "フォーカスを失った空のフィールドの検証",
    // [Auto-translated] "Redirect to an external link after submission"
    navigateToUrl: "送信後に外部リンクにリダイレクトする",
    // [Auto-translated] "Dynamic external link"
    navigateToUrlOnCondition: "動的外部リンク",
    // [Auto-translated] "Markup to show if the user already filled out this survey"
    completedBeforeHtml: "ユーザーがこのアンケートに既に記入しているかどうかを示すマークアップ",
    // [Auto-translated] "\"Thank You\" page markup"
    completedHtml: "「ありがとう」ページのマークアップ",
    // [Auto-translated] "Dynamic \"Thank You\" page markup"
    completedHtmlOnCondition: "動的な「ありがとう」ページマークアップ",
    // [Auto-translated] "Markup to show while survey model is loading"
    loadingHtml: "アンケートモデルの読み込み中に表示するマークアップ",
    // [Auto-translated] "Comment area text"
    commentText: "コメント領域のテキスト",
    // [Auto-translated] "Autocomplete type"
    autocomplete: "オートコンプリートの種類",
    // "Label for \"True\""
    labelTrue: "「真の」ラベル",
    // "Label for \"False\""
    labelFalse: "「虚偽」ラベル",
    // "Show the Clear button"
    allowClear: "オプションのキャプションを表示する",
    // [Auto-translated] "Search mode"
    searchMode: "検索モード",
    // [Auto-translated] "Display format"
    displayStyle: "表示形式",
    // [Auto-translated] "Formatted string"
    format: "書式設定された文字列",
    // [Auto-translated] "Maximum fractional digits"
    maximumFractionDigits: "小数部の最大数桁数",
    // [Auto-translated] "Minimum fractional digits"
    minimumFractionDigits: "小数部の最小桁数",
    // [Auto-translated] "Display grouping separators"
    useGrouping: "グループ化区切りの表示",
    // [Auto-translated] "Enable multiple file upload"
    allowMultiple: "複数のファイルのアップロードを有効にする",
    // [Auto-translated] "Preview uploaded images"
    allowImagesPreview: "アップロードされた画像をプレビューする",
    // [Auto-translated] "Accepted file categories"
    acceptedCategories: "受け入れられるファイルカテゴリ",
    // [Auto-translated] "Additional file extensions"
    acceptedTypes: "追加のファイル拡張子",
    // [Auto-translated] "Wait for upload to complete"
    waitForUpload: "アップロードが完了するまで待ちます",
    // [Auto-translated] "Row details alignment"
    detailPanelMode: "行の詳細の配置",
    // [Auto-translated] "Minimum number of rows"
    minRowCount: "最小行数",
    // [Auto-translated] "Maximum number of rows"
    maxRowCount: "最大行数",
    // [Auto-translated] "Row count expression"
    rowCountExpression: "行数の表現",
    // "Confirm row removal"
    confirmDelete: "行の削除を確認する",
    // [Auto-translated] "Confirmation message"
    confirmDeleteText: "確認メッセージ",
    // [Auto-translated] "Initial number of entries"
    panelCount: "初期エントリー数",
    // [Auto-translated] "Minimum number of entries"
    minPanelCount: "最小エントリー数",
    // [Auto-translated] "Maximum number of entries"
    maxPanelCount: "最大エントリー数",
    // [Auto-translated] "Entry count expression"
    panelCountExpression: "エントリカウント式",
    // [Auto-translated] "Initial entry state"
    panelsState: "初期エントリ状態",
    // [Auto-translated] "\"Previous Entry\" button text"
    prevPanelText: "「前のエントリ」ボタンのテキスト",
    // [Auto-translated] "\"Next Entry\" button text"
    nextPanelText: "「次のエントリ」ボタンのテキスト",
    // [Auto-translated] "\"Remove Entry\" button alignment"
    removePanelButtonLocation: "「エントリを削除」ボタンの配置",
    // [Auto-translated] "Hide the question if it has no rows"
    hideIfRowsEmpty: "行がない場合は質問を非表示にする",
    // [Auto-translated] "Hide columns if there are no rows"
    hideColumnsIfEmpty: "行がない場合は列を非表示にする",
    // [Auto-translated] "Custom rating values"
    rateValues: "カスタム評価値",
    // [Auto-translated] "Rating count"
    rateCount: "評価数",
    // [Auto-translated] "Rating configuration"
    autoGenerate: "評価構成",
    slider: {
      // [Auto-translated] "Min value"
      min: "最小値",
      // [Auto-translated] "Max value"
      max: "最大値",
      // [Auto-translated] "Step value"
      step: "ステップ値",
      // [Auto-translated] "Show scale labels"
      showLabels: "縮尺ラベルの表示",
      // [Auto-translated] "Show tooltips"
      tooltipVisibility: "ツールチップを表示する",
      // [Auto-translated] "Allow thumb crossing"
      allowSwap: "親指の交差を許可する",
      // [Auto-translated] "Number of auto-generated labels"
      labelCount: "自動生成されたラベルの数",
      // [Auto-translated] "Min value expression"
      minValueExpression: "最小値式",
      // [Auto-translated] "Max value expression"
      maxValueExpression: "最大値の式",
      // [Auto-translated] "Scale labels configuration"
      autoGenerate: "スケール ラベルの構成",
      // [Auto-translated] "Slider type"
      sliderType: "スライダータイプ",
      // [Auto-translated] "Min range length"
      minRangeLength: "最小範囲長",
      // [Auto-translated] "Max range length"
      maxRangeLength: "最大範囲長",
      // [Auto-translated] "Custom labels"
      customLabels: "カスタムラベル",
      // [Auto-translated] "Label format"
      labelFormat: "ラベルの形式",
      // [Auto-translated] "Tooltip format"
      tooltipFormat: "ツールチップの形式"
    },
    imagemap: {
      // [Auto-translated] "Image URL"
      imageLink: "画像URL",
      // [Auto-translated] "Areas"
      areas: "地域",
      // [Auto-translated] "Allow multiple selections"
      multiSelect: "複数選択を許可する",
      // [Auto-translated] "Value property name"
      valuePropertyName: "価値のプロパティ名",
      // [Auto-translated] "Shape"
      shape: "形状",
      // [Auto-translated] "Idle fill color"
      idleFillColor: "アイドルフィルカラー",
      // [Auto-translated] "Idle stroke color"
      idleStrokeColor: "アイドルストロークカラー",
      // [Auto-translated] "Idle stroke width"
      idleStrokeWidth: "アイドルストローク幅",
      // [Auto-translated] "Hover fill color"
      hoverFillColor: "ホバーフィルカラー",
      // [Auto-translated] "Hover stroke color"
      hoverStrokeColor: "ホバーストロークカラー",
      // [Auto-translated] "Hover stroke width"
      hoverStrokeWidth: "ホバーストローク幅",
      // [Auto-translated] "Selected fill color"
      selectedFillColor: "選択された塗りつぶし色",
      // [Auto-translated] "Selected stroke color"
      selectedStrokeColor: "選択されたストロークカラー",
      // [Auto-translated] "Selected stroke width"
      selectedStrokeWidth: "選択ストローク幅",
      // [Auto-translated] "Maximum selected areas"
      maxSelectedAreas: "最大選択エリア",
      // [Auto-translated] "Minimum selected areas"
      minSelectedAreas: "最小選択エリア"
    },
    imagemaparea: {
      // [Auto-translated] "Value"
      value: "価値",
      // [Auto-translated] "Shape"
      shape: "形状",
      // [Auto-translated] "Coordinates"
      coords: "座標",
      // [Auto-translated] "Idle fill color"
      idleFillColor: "アイドルフィルカラー",
      // [Auto-translated] "Idle stroke color"
      idleStrokeColor: "アイドルストロークカラー",
      // [Auto-translated] "Idle stroke width"
      idleStrokeWidth: "アイドルストローク幅",
      // [Auto-translated] "Hover fill color"
      hoverFillColor: "ホバーフィルカラー",
      // [Auto-translated] "Hover stroke color"
      hoverStrokeColor: "ホバーストロークカラー",
      // [Auto-translated] "Hover stroke width"
      hoverStrokeWidth: "ホバーストローク幅",
      // [Auto-translated] "Selected fill color"
      selectedFillColor: "選択された塗りつぶし色",
      // [Auto-translated] "Selected stroke color"
      selectedStrokeColor: "選択されたストロークカラー",
      // [Auto-translated] "Selected stroke width"
      selectedStrokeWidth: "選択ストローク幅"
    },
    file: {
      // [Auto-translated] "Image height"
      imageHeight: "画像の高さ",
      // [Auto-translated] "Image width"
      imageWidth: "画像幅",
      // [Auto-translated] "Confirm file deletion"
      confirmDelete: "ファイル削除確認"
    },
    // [Auto-translated] "Hide the question if it has no choices"
    hideIfChoicesEmpty: "選択肢がない場合は質問を非表示にする",
    // "Minimum width"
    minWidth: "最小幅 (CSS で受け入れられる値)",
    // "Maximum width"
    maxWidth: "最大幅 (CSS で受け入れられる値)",
    // "Width"
    width: "幅 (CSS で受け入れられる値)",
    // [Auto-translated] "Show column headers"
    showHeader: "列ヘッダーを表示する",
    // [Auto-translated] "Show horizontal scrollbar"
    horizontalScroll: "水平スクロールバーを表示",
    // [Auto-translated] "Minimum column width"
    columnMinWidth: "最小列幅",
    // [Auto-translated] "Row header width"
    rowTitleWidth: "行ヘッダーの幅",
    // "Value to store when \"True\" is selected"
    valueTrue: "「真」の値",
    // "Value to store when \"False\" is selected"
    valueFalse: "\"偽\" の値",
    // "\"Value is below minimum\" error message"
    minErrorText: "\"値が最小値を下回っています\" というエラー メッセージ",
    // "\"Value exceeds maximum\" error message"
    maxErrorText: "\"値が最大値を超えています\" というエラー メッセージ",
    // [Auto-translated] "\"Value does not match step size\" error message"
    stepErrorText: "「値がステップサイズと一致しません」というエラーメッセージ",
    // "\"Empty comment\" error message"
    otherErrorText: "「コメントを空にしました」というエラーメッセージ",
    // "Error message for duplicate responses"
    keyDuplicationError: "\"一意でないキー値\" エラー メッセージ",
    // [Auto-translated] "Minimum choices to select"
    minSelectedChoices: "選択する最小限の選択肢",
    // [Auto-translated] "Maximum choices to select"
    maxSelectedChoices: "選択できる最大選択肢",
    // [Auto-translated] "Logo width"
    logoWidth: "ロゴの幅",
    // [Auto-translated] "Logo height"
    logoHeight: "ロゴの高さ",
    // "Read-only"
    readOnly: "読み取り専用",
    // [Auto-translated] "Read-only mode"
    readOnlyMode: "読み取り専用モード",
    // [Auto-translated] "Disable the read-only mode if"
    enableIf: "次の場合は読み取り専用モードを無効にします。",
    // "\"No rows\" message"
    noRowsText: "\"行なし\" メッセージ",
    // [Auto-translated] "Separate special choices"
    separateSpecialChoices: "個別の特別な選択肢",
    // [Auto-translated] "Copy choices from the following question"
    choicesFromQuestion: "次の質問から選択肢をコピーする",
    // [Auto-translated] "Which choice options to copy"
    choicesFromQuestionMode: "コピーする選択肢オプション",
    // [Auto-translated] "Use values from the following matrix column or panel question as choice IDs"
    choiceValuesFromQuestion: "次の行列列またはパネルの質問の値を選択肢IDとして使用します",
    // [Auto-translated] "Use values from the following matrix column or panel question as choice texts"
    choiceTextsFromQuestion: "次の行列の列またはパネルの質問の値を選択テキストとして使用します",
    // [Auto-translated] "Display page titles in the progress bar"
    progressBarShowPageTitles: "進行状況バーにページタイトルを表示する",
    // [Auto-translated] "Display navigation text in the progress bar"
    progressBarShowNavigationText: "進行バーにナビゲーションテキストを表示します",
    // [Auto-translated] "Navigation text alignment"
    progressBarNavigationTextLocation: "ナビゲーションテキストのアラインメント",
    // [Auto-translated] "Display page numbers in the progress bar"
    progressBarShowPageNumbers: "進行状況バーにページ番号を表示する",
    // [Auto-translated] "Add a comment box"
    showCommentArea: "コメントボックスを追加する",
    // [Auto-translated] "Placeholder text for the comment box"
    commentPlaceholder: "コメントボックスのプレースホルダテキスト",
    // [Auto-translated] "Show the labels as extreme values"
    displayRateDescriptionsAsExtremeItems: "ラベルを極値として表示する",
    // [Auto-translated] "Row order"
    rowOrder: "行の順序",
    // [Auto-translated] "Nested column count"
    columnColCount: "ネストされた列数",
    // [Auto-translated] "Correct Answer"
    correctAnswer: "正解",
    // [Auto-translated] "Default Values"
    defaultPanelValue: "デフォルト値",
    // [Auto-translated] "Cell Texts"
    cells: "セルテキスト",
    // [Auto-translated] "Select a file or paste a file link..."
    fileInputPlaceholder: "ファイルを選択するか、ファイルリンクを貼り付けます...",
    // "Prevent duplicate responses in the following column"
    keyName: "キー列",
    itemvalue: {
      // [Auto-translated] "Make the option visible if"
      visibleIf: "次の場合にオプションを表示します",
      // [Auto-translated] "Make the option selectable if"
      enableIf: "次の場合は、オプションを選択可能にします"
    },
    "itemvalue@rows": {
      // [Auto-translated] "Make the row visible if"
      visibleIf: "次の場合に行を表示します。",
      // [Auto-translated] "Make the row editable if"
      enableIf: "次の場合に行を編集可能にします"
    },
    imageitemvalue: {
      // "Alt text"
      text: "代替テキスト"
    },
    // "Logo alignment"
    logoPosition: "ロゴの位置",
    // [Auto-translated] "Preview mode"
    previewMode: "プレビューモード",
    // [Auto-translated] "Enable grid layout"
    gridLayoutEnabled: "グリッドレイアウトを有効にする",
    // [Auto-translated] "Grid columns"
    gridLayoutColumns: "グリッド列",
    // [Auto-translated] "Mask settings"
    maskSettings: "マスク設定",
    // [Auto-translated] "Row details error message alignment"
    detailErrorLocation: "行の詳細エラーメッセージの配置",
    // Creator tabs
    tabs: {
      // "General"
      general: "一般",
      // "HTML Editor"
      html: "HTMLエディター",
      // "Columns"
      columns: "列",
      // "Rows"
      rows: "行",
      // [Auto-translated] "Entries"
      entries: "エントリー",
      // "Choice Options"
      choices: "選択",
      // "Items"
      items: "アイテム",
      // "Visible If"
      visibleIf: "以下の場合、見える：",
      // "Editable If"
      enableIf: "以下の場合、有効にする：",
      // "Required If"
      requiredIf: "以下の場合、必須：",
      // "Rating Values"
      rateValues: "レート値",
      // [Auto-translated] "Slider Settings"
      sliderSettings: "スライダー設定",
      // [Auto-translated] "Filter Settings"
      filterSettings: "フィルター設定",
      // [Auto-translated] "Filter Presets"
      filterPresets: "フィルタープリセット",
      // "Choices from a Web Service"
      choicesByUrl: "ウェブの選択",
      // "Numbering"
      numbering: "番号付け",
      // "Validators"
      validators: "バリデータ",
      // "Navigation"
      navigation: "ナビゲーション",
      // "Question Settings"
      question: "質問",
      // "Pages"
      pages: "ページ",
      // [Auto-translated] "Regional Formats"
      regionalFormat: "地域フォーマット",
      // "Quiz Mode"
      timer: "タイマー/クイズ",
      // "Calculated Values"
      calculatedValues: "算出された値",
      // "Triggers"
      triggers: "トリガー",
      // "Title template"
      templateTitle: "テンプレートタイトル",
      // "Totals"
      totals: "合計",
      // "Conditions"
      logic: "ロジック",
      // [Auto-translated] "Input Mask Settings"
      mask: "定型入力設定",
      layout: {
        // [Auto-translated] "Panel Layout"
        panel: "パネルレイアウト",
        // [Auto-translated] "Layout"
        question: "レイアウト",
        // [Auto-translated] "Layout"
        base: "レイアウト"
      },
      // "Data"
      data: "データ",
      // "Validation"
      validation: "検証",
      // "Individual Cell Texts"
      cells: "セル",
      // "\"Thank You\" Page"
      showOnCompleted: "完成したものに表示",
      // "Logo in the Survey Header"
      logo: "アンケートタイトルのロゴ",
      // [Auto-translated] "Expression"
      expression: "表現",
      // [Auto-translated] "Question Settings"
      questionSettings: "質問設定",
      // "Header"
      header: "ヘッダ",
      // "Background"
      background: "バックグラウンド",
      // "Appearance"
      appearance: "様子",
      // [Auto-translated] "Accent colors"
      accentColors: "アクセントカラー",
      // [Auto-translated] "Surface background"
      surfaceBackground: "表面の背景",
      // [Auto-translated] "Scaling"
      scaling: "スケーリング",
      // "Others"
      others: "その他"
    },
    // "Items"
    items: "[ アイテム: {0} ]",
    // [Auto-translated] "Make choices visible if"
    choicesVisibleIf: "次の場合に選択肢を表示する",
    // [Auto-translated] "Make choices selectable if"
    choicesEnableIf: "次の場合に選択肢を選択可能にする",
    // [Auto-translated] "Increase the inner indent"
    innerIndent: "内側のインデントを増やす",
    // [Auto-translated] "Use answers from the last entry as default"
    copyDefaultValueFromLastEntry: "最後のエントリの回答をデフォルトとして使用する",
    // [Auto-translated] "Type expression here..."
    emptyExpressionPlaceHolder: "ここに式を入力してください...",
    // [Auto-translated] "Clear hidden question values"
    clearIfInvisible: "非表示の質問値をクリアする",
    // [Auto-translated] "Store values in the following property"
    valuePropertyName: "次のプロパティに値を格納します",
    // [Auto-translated] "Enable search-as-you-type"
    searchEnabled: "入力時の検索を有効にする",
    // [Auto-translated] "Hide selected items"
    hideSelectedItems: "選択した項目を非表示にする",
    // [Auto-translated] "Collapse the dropdown upon selection"
    closeOnSelect: "選択時にドロップダウンを折りたたむ",
    // [Auto-translated] "Vertical alignment within cells"
    verticalAlign: "セル内の垂直方向の配置",
    // [Auto-translated] "Alternate row colors"
    alternateRows: "代替行の色",
    // [Auto-translated] "Make columns visible if"
    columnsVisibleIf: "次の場合に列を表示する",
    // [Auto-translated] "Make rows visible if"
    rowsVisibleIf: "次の場合に行を表示する",
    // [Auto-translated] "Placeholder text for the comment box"
    otherPlaceholder: "コメントボックスのプレースホルダテキスト",
    // [Auto-translated] "Placeholder text for Local file"
    filePlaceholder: "ローカルファイルのプレースホルダテキスト",
    // [Auto-translated] "Placeholder text for Camera"
    photoPlaceholder: "カメラのプレースホルダテキスト",
    // [Auto-translated] "Placeholder text for Local file or Camera"
    fileOrPhotoPlaceholder: "ローカルファイルまたはカメラのプレースホルダテキスト",
    // [Auto-translated] "Rating icon"
    rateType: "評価アイコン",
    // [Auto-translated] "Ex.: https://api.example.com/books"
    url_placeholder: "例:https://api.example.com/books",
    // [Auto-translated] "Ex.: categories.fiction"
    path_placeholder: "例:categories.fiction",
    // [Auto-translated] "Ex.: a)"
    questionStartIndex_placeholder: "例:a)",
    // [Auto-translated] "Ex.: 6in"
    width_placeholder: "例:6インチ",
    // [Auto-translated] "Ex.: 600px"
    minWidth_placeholder: "例:600px",
    // [Auto-translated] "Ex.: 50%"
    maxWidth_placeholder: "例:50%",
    // "auto"
    imageHeight_placeholder: "自動",
    // "auto"
    imageWidth_placeholder: "自動",
    // [Auto-translated] "Ex.: 100px"
    itemTitleWidth_placeholder: "例:100px",
    theme: {
      // [Auto-translated] "Theme"
      themeName: "テーマ",
      // [Auto-translated] "Question appearance"
      isPanelless: "質問の表示設定",
      // [Auto-translated] "Background and corner radius"
      editorPanel: "背景とコーナー半径",
      // [Auto-translated] "Background and corner radius"
      questionPanel: "背景とコーナー半径",
      // [Auto-translated] "Accent color"
      primaryColor: "アクセントカラー",
      // [Auto-translated] "Panel and question box opacity"
      panelBackgroundTransparency: "パネルと質問ボックスの不透明度",
      // [Auto-translated] "Input element opacity"
      questionBackgroundTransparency: "入力要素の不透明度",
      // [Auto-translated] "Survey font size"
      fontSize: "アンケートのフォントサイズ",
      // [Auto-translated] "Survey scale factor"
      scale: "調査スケールファクター",
      // [Auto-translated] "Corner radius"
      cornerRadius: "コーナR(Corner Radius)",
      // [Auto-translated] "Advanced mode"
      advancedMode: "詳細モード",
      // [Auto-translated] "Title font"
      pageTitle: "タイトルフォント",
      // [Auto-translated] "Description font"
      pageDescription: "説明フォント",
      // [Auto-translated] "Title font"
      questionTitle: "タイトルフォント",
      // [Auto-translated] "Description font"
      questionDescription: "説明フォント",
      // [Auto-translated] "Font"
      inputContent: "フォント",
      // [Auto-translated] "Opacity"
      backgroundOpacity: "不透明", // Auto-generated string
      // [Auto-translated] "Survey font family"
      "--sjs2-typography-font-family-text": "サーベイフォントファミリー",
      // [Auto-translated] "Background color"
      "--sjs2-color-utility-surface-survey": "背景色",
      // [Auto-translated] "Accent background colors"
      "--sjs2-color-project-brand-600": "アクセントの背景色",
      // [Auto-translated] "Accent foreground colors"
      "--sjs2-color-fg-brand-on-primary": "アクセントの前景色",
      // [Auto-translated] "Error message colors"
      "--sjs2-color-bg-alert-primary": "エラーメッセージの色",
      // [Auto-translated] "Shadow effects"
      "--sjs2-border-effect-surface-default": "影効果",
      // [Auto-translated] "Shadow effects"
      "--sjs2-border-effect-component-formbox-default": "影効果",
      // [Auto-translated] "Colors"
      "--sjs2-color-component-input-default-line": "カラー"
    },
    "header@header": {
      // [Auto-translated] "View"
      headerView: "眺める",
      // [Auto-translated] "Logo alignment"
      logoPosition: "ロゴの配置",
      // [Auto-translated] "Survey title font"
      surveyTitle: "調査タイトルのフォント",
      // [Auto-translated] "Survey description font"
      surveyDescription: "調査の説明フォント",
      // [Auto-translated] "Survey title font"
      headerTitle: "調査タイトルのフォント",
      // [Auto-translated] "Survey description font"
      headerDescription: "調査の説明フォント",
      // [Auto-translated] "Content area width"
      inheritWidthFrom: "コンテンツ領域の幅",
      // [Auto-translated] "Text width"
      textAreaWidth: "文字幅",
      // [Auto-translated] "Background color"
      backgroundColorSwitch: "背景色",
      // [Auto-translated] "Background image"
      backgroundImage: "背景画像",
      // [Auto-translated] "Opacity"
      backgroundImageOpacity: "不透明",
      // [Auto-translated] "Overlap"
      overlapEnabled: "オーバーラップ",
      // [Auto-translated] "Logo alignment"
      logoPositionX: "ロゴの配置",
      // [Auto-translated] "Survey title alignment"
      titlePositionX: "調査タイトルの配置",
      // [Auto-translated] "Survey description alignment"
      descriptionPositionX: "調査の説明の配置"
    }
  },
  // Property values
  pv: {
    // [Auto-translated] "true"
    "true": "真",
    // [Auto-translated] "false"
    "false": "偽",
    // [Auto-translated] "Local file"
    file: "ローカルファイル",
    // [Auto-translated] "Camera"
    camera: "カメラ",
    // [Auto-translated] "Local file or Camera"
    "file-camera": "ローカルファイルまたはカメラ",
    // "Inherit"
    inherit: "継承する",
    // "Inherit"
    default: "デフォルト",
    // "Initial"
    initial: "最初の",
    // "Random"
    random: "ランダム",
    // "Collapsed"
    collapsed: "折り畳んだ",
    // "Expanded"
    expanded: "展開した",
    // "None"
    none: "なし",
    // "Ascending"
    asc: "昇順",
    // "Descending"
    desc: "降順",
    // [Auto-translated] "Selected"
    selected: "入選",
    // [Auto-translated] "Unselected"
    unselected: "未選択",
    // [Auto-translated] "decimal"
    decimal: "小数",
    // [Auto-translated] "currency"
    currency: "通貨",
    // [Auto-translated] "percent"
    percent: "パーセント",
    // "First panel is expanded"
    firstExpanded: "firstExpanded",
    // "Hide question numbers"
    off: "オフ",
    // "List"
    list: "リスト",
    // [Auto-translated] "Carousel"
    carousel: "回転木馬",
    // [Auto-translated] "Tabs"
    tab: "タブ",
    // "Horizontal"
    horizontal: "水平",
    // "Vertical"
    vertical: "垂直",
    // "Top"
    top: "上",
    // "Bottom"
    bottom: "下",
    // "Top and bottom"
    topBottom: "上と下",
    // "Left"
    left: "左",
    // [Auto-translated] "Right"
    right: "右",
    // [Auto-translated] "Center"
    center: "センター",
    // [Auto-translated] "Left and right"
    leftRight: "左右",
    // [Auto-translated] "Middle"
    middle: "中央",
    // [Auto-translated] "color"
    color: "色",
    // [Auto-translated] "date"
    date: "日付",
    // [Auto-translated] "datetime"
    datetime: "日時",
    // [Auto-translated] "datetime-local"
    "datetime-local": "日時ローカル",
    // [Auto-translated] "email"
    email: "電子メール",
    // [Auto-translated] "month"
    month: "月",
    // [Auto-translated] "number"
    number: "数",
    // [Auto-translated] "password"
    password: "パスワード",
    // [Auto-translated] "range"
    range: "範囲",
    // [Auto-translated] "tel"
    tel: "電話",
    // [Auto-translated] "text"
    text: "テキスト",
    // [Auto-translated] "time"
    time: "時間",
    // [Auto-translated] "url"
    url: "リンク",
    // [Auto-translated] "week"
    week: "週",
    // "Hidden"
    hidden: "非表示",
    // [Auto-translated] "Contain"
    contain: "含む",
    // [Auto-translated] "Cover"
    cover: "覆う",
    // [Auto-translated] "Fill"
    fill: "注ぐ",
    // [Auto-translated] "Next"
    next: "次に",
    // [Auto-translated] "Last"
    last: "前の",
    // "Upon survey completion"
    onComplete: "onComplete",
    // "When question gets hidden"
    onHidden: "onHidden",
    // [Auto-translated] "When question or its panel/page gets hidden"
    onHiddenContainer: "質問またはそのパネル/ページが非表示になった場合",
    clearInvisibleValues: {
      // [Auto-translated] "Never"
      none: "なし"
    },
    clearIfInvisible: {
      // [Auto-translated] "Never"
      none: "一度もない"
    },
    readOnlyMode: {
      // [Auto-translated] "Read-only"
      readonly: "読み取り専用",
      // [Auto-translated] "View"
      view: "眺め"
    },
    // [Auto-translated] "Radio buttons"
    radio: "ラジオボタン",
    inputType: {
      // [Auto-translated] "Color"
      color: "色",
      // [Auto-translated] "Date"
      date: "日付",
      // [Auto-translated] "Date and Time"
      "datetime-local": "日付と時刻",
      // [Auto-translated] "Email"
      email: "電子メール",
      // [Auto-translated] "Month"
      month: "月",
      // [Auto-translated] "Number"
      number: "数",
      // [Auto-translated] "Password"
      password: "パスワード",
      // [Auto-translated] "Range"
      range: "範囲",
      // [Auto-translated] "Phone Number"
      tel: "電話番号",
      // [Auto-translated] "Text"
      text: "テキスト",
      // [Auto-translated] "Time"
      time: "時間",
      // [Auto-translated] "URL"
      url: "リンク",
      // [Auto-translated] "Week"
      week: "週"
    },
    sliderType: {
      // [Auto-translated] "Single-Value"
      single: "単一値",
      // [Auto-translated] "Range"
      range: "範囲"
    },
    tooltipVisibility: {
      // [Auto-translated] "Auto"
      auto: "自動",
      // [Auto-translated] "Always"
      always: "いつも",
      // [Auto-translated] "Never"
      never: "一度もない"
    },
    notificationType: {
      // [Auto-translated] "Error"
      error: "エラー",
      // [Auto-translated] "Warning"
      warning: "警告",
      // [Auto-translated] "Informational"
      info: "情報"
    },
    cameraFacingMode: {
      // [Auto-translated] "Front"
      user: "正面",
      // [Auto-translated] "Rear"
      environment: "後方"
    },
    acceptedCategories: {
      // [Auto-translated] "Images"
      image: "画像",
      // [Auto-translated] "Videos"
      video: "ビデオ",
      // [Auto-translated] "Audio"
      audio: "オーディオ",
      // [Auto-translated] "Documents"
      document: "書類",
      // [Auto-translated] "Archives"
      archive: "史料",
      // [Auto-translated] "Custom"
      custom: "習慣"
    },
    autocomplete: {
      // [Auto-translated] "Full Name"
      name: "フルネーム",
      // [Auto-translated] "Prefix"
      "honorific-prefix": "接頭辞",
      // [Auto-translated] "First Name"
      "given-name": "名前",
      // [Auto-translated] "Middle Name"
      "additional-name": "ミドルネーム",
      // [Auto-translated] "Last Name"
      "family-name": "名字",
      // [Auto-translated] "Suffix"
      "honorific-suffix": "接尾辞",
      // [Auto-translated] "Nickname"
      nickname: "ニックネーム",
      // [Auto-translated] "Job Title"
      "organization-title": "役職",
      // [Auto-translated] "User Name"
      username: "ユーザー名",
      // [Auto-translated] "New Password"
      "new-password": "新しいパスワード",
      // [Auto-translated] "Current Password"
      "current-password": "現在のパスワード",
      // [Auto-translated] "Organization Name"
      organization: "組織名",
      // [Auto-translated] "Full Street Address"
      "street-address": "フルストリートアドレス",
      // [Auto-translated] "Address Line 1"
      "address-line1": "住所1",
      // [Auto-translated] "Address Line 2"
      "address-line2": "住所2",
      // [Auto-translated] "Address Line 3"
      "address-line3": "住所3",
      // [Auto-translated] "Level 4 Address"
      "address-level4": "レベル4アドレス",
      // [Auto-translated] "Level 3 Address"
      "address-level3": "レベル3アドレス",
      // [Auto-translated] "Level 2 Address"
      "address-level2": "レベル2アドレス",
      // [Auto-translated] "Level 1 Address"
      "address-level1": "レベル1アドレス",
      // [Auto-translated] "Country Code"
      country: "国コード",
      // [Auto-translated] "Country Name"
      "country-name": "国名",
      // [Auto-translated] "Postal Code"
      "postal-code": "郵便番号",
      // [Auto-translated] "Cardholder Name"
      "cc-name": "カード名義人氏名",
      // [Auto-translated] "Cardholder First Name"
      "cc-given-name": "カード所有者の名",
      // [Auto-translated] "Cardholder Middle Name"
      "cc-additional-name": "カード名義人のミドルネーム",
      // [Auto-translated] "Cardholder Last Name"
      "cc-family-name": "カード名義人の姓",
      // [Auto-translated] "Credit Card Number"
      "cc-number": "クレジットカード番号",
      // [Auto-translated] "Expiration Date"
      "cc-exp": "有効期限",
      // [Auto-translated] "Expiration Month"
      "cc-exp-month": "有効期限月",
      // [Auto-translated] "Expiration Year"
      "cc-exp-year": "有効期限",
      // [Auto-translated] "Card Security Code"
      "cc-csc": "カードセキュリティコード",
      // [Auto-translated] "Credit Card Type"
      "cc-type": "クレジットカードの種類",
      // [Auto-translated] "Transaction Currency"
      "transaction-currency": "取引通貨",
      // [Auto-translated] "Transaction Amount"
      "transaction-amount": "取引金額",
      // [Auto-translated] "Preferred Language"
      language: "優先言語",
      // [Auto-translated] "Birthday"
      bday: "誕生日",
      // [Auto-translated] "Birthday Day"
      "bday-day": "誕生日",
      // [Auto-translated] "Birthday Month"
      "bday-month": "誕生日月",
      // [Auto-translated] "Birthday Year"
      "bday-year": "誕生日の年",
      // [Auto-translated] "Gender"
      sex: "ジェンダー",
      // [Auto-translated] "Website URL"
      url: "ウェブサイトURL",
      // [Auto-translated] "Profile Photo"
      photo: "プロフィール写真",
      // [Auto-translated] "Telephone Number"
      tel: "電話番号",
      // [Auto-translated] "Country Code for Phone"
      "tel-country-code": "電話の国番号",
      // [Auto-translated] "National Telephone Number"
      "tel-national": "国内電話番号",
      // [Auto-translated] "Area Code"
      "tel-area-code": "市外局番",
      // [Auto-translated] "Local Phone Number"
      "tel-local": "市内電話番号",
      // [Auto-translated] "Local Phone Prefix"
      "tel-local-prefix": "ローカル電話プレフィックス",
      // [Auto-translated] "Local Phone Suffix"
      "tel-local-suffix": "ローカル電話サフィックス",
      // [Auto-translated] "Phone Extension"
      "tel-extension": "内線",
      // [Auto-translated] "Email Address"
      email: "アドレス",
      // [Auto-translated] "Instant Messaging Protocol"
      impp: "インスタントメッセージングプロトコル"
    },
    maskType: {
      // [Auto-translated] "None"
      none: "何一つ",
      // [Auto-translated] "Pattern"
      pattern: "パターン",
      // [Auto-translated] "Numeric"
      numeric: "数値",
      // [Auto-translated] "Date and Time"
      datetime: "日付と時刻",
      // [Auto-translated] "Currency"
      currency: "通貨"
    },
    inputTextAlignment: {
      // [Auto-translated] "Auto"
      auto: "自動",
      // [Auto-translated] "Left"
      left: "左",
      // [Auto-translated] "Right"
      right: "右"
    },
    // "All"
    all: "すべて",
    // "Page"
    page: "ページ",
    // "Survey"
    survey: "アンケート",
    // "When switching to the next page"
    onNextPage: "onNextPage",
    // "After an answer is changed"
    onValueChanged: "onValueChanged",
    questionsOnPageMode: {
      // [Auto-translated] "Original structure"
      standard: "元の構造",
      // [Auto-translated] "Show all questions on one page"
      singlePage: "すべての質問を 1 ページに表示する",
      // [Auto-translated] "Show single question per page"
      questionPerPage: "1ページにつき1つの質問を表示する",
      // [Auto-translated] "Show single input field per page"
      inputPerPage: "ページごとに 1 つの入力フィールドを表示"
    },
    // [Auto-translated] "Show all questions"
    allQuestions: "すべての質問を表示",
    // [Auto-translated] "Show answered questions only"
    answeredQuestions: "回答済みの質問のみを表示する",
    // "Completed pages"
    pages: "ページ",
    // "Answered questions"
    questions: "質問",
    // "Answered required questions"
    requiredQuestions: "必須の質問",
    // "Valid answers"
    correctQuestions: "正しい質問",
    // "Completed pages (button UI)"
    buttons: "ボタン",
    // "Under the input field"
    underInput: "インプットの下",
    // "Under the question title"
    underTitle: "タイトルの下",
    // [Auto-translated] "On lost focus"
    onBlur: "焦点の喪失について",
    // [Auto-translated] "While typing"
    onTyping: "入力中",
    // [Auto-translated] "Under the row"
    underRow: "行の下",
    // [Auto-translated] "Under the row, display one section only"
    underRowSingle: "行の下には、1 つのセクションのみを表示します",
    // "Auto"
    auto: "自動",
    // [Auto-translated] "Always"
    always: "いつも",
    timerInfoMode: {
      // "Both"
      combined: "両方とも"
    },
    addRowButtonLocation: {
      // [Auto-translated] "Based on matrix layout"
      default: "マトリックスレイアウトに基づく"
    },
    panelsState: {
      // [Auto-translated] "Locked"
      default: "締まる",
      // [Auto-translated] "Collapse all"
      collapsed: "すべて折りたたむ",
      // [Auto-translated] "Expand all"
      expanded: "すべて展開",
      // [Auto-translated] "First expanded"
      firstExpanded: "最初の展開"
    },
    widthMode: {
      // [Auto-translated] "Static"
      static: "静的",
      // [Auto-translated] "Responsive"
      responsive: "応答"
    },
    contentMode: {
      // [Auto-translated] "Image"
      image: "画像",
      // [Auto-translated] "Video"
      video: "ビデオ",
      // [Auto-translated] "YouTube"
      youtube: "ユーチューブ"
    },
    displayMode: {
      // [Auto-translated] "Buttons"
      buttons: "ボタン",
      // [Auto-translated] "Dropdown"
      dropdown: "ドロップダウン",
      // [Auto-translated] "Segmented toggle"
      segmented: "セグメントトグル",
      // [Auto-translated] "Radio buttons"
      radio: "ラジオボタン",
      // [Auto-translated] "Checkbox"
      checkbox: "チェックボックス",
      // [Auto-translated] "Switch"
      switch: "スイッチ",
      // [Auto-translated] "Custom"
      custom: "習慣"
    },
    rateColorMode: {
      // [Auto-translated] "Default"
      default: "デフォルト",
      // [Auto-translated] "Scale"
      scale: "規模"
    },
    scaleColorMode: {
      // [Auto-translated] "Monochrome"
      monochrome: "モノクロ",
      // [Auto-translated] "Colored"
      colored: "有色"
    },
    autoGenerate: {
      // [Auto-translated] "Auto-generate"
      "true": "自動生成",
      // [Auto-translated] "Manual"
      "false": "手動"
    },
    rateType: {
      // [Auto-translated] "Labels"
      labels: "ラベル",
      // [Auto-translated] "Stars"
      stars: "星",
      // [Auto-translated] "Smileys"
      smileys: "スマイリー"
    },
    state: {
      // [Auto-translated] "Locked"
      default: "締まる"
    },
    showQuestionNumbers: {
      // [Auto-translated] "Auto-numbering"
      default: "自動番号付け",
      // [Auto-translated] "Auto-numbering"
      on: "自動番号付け",
      // [Auto-translated] "Reset on each page"
      onPage: "各ページでリセット",
      // [Auto-translated] "Reset on each panel"
      onpanel: "各パネルでリセット",
      // [Auto-translated] "Recursive numbering"
      recursive: "再帰的なナンバリング",
      // [Auto-translated] "No numbering"
      off: "ナンバリングなし"
    },
    descriptionLocation: {
      // [Auto-translated] "Under the question title"
      underTitle: "質問タイトルの下",
      // [Auto-translated] "Under the input field"
      underInput: "入力欄の下"
    },
    selectToRankAreasLayout: {
      // [Auto-translated] "Next to choices"
      horizontal: "選択肢の横",
      // [Auto-translated] "Above choices"
      vertical: "上記の選択肢"
    },
    displayStyle: {
      // [Auto-translated] "Decimal"
      decimal: "小数",
      // [Auto-translated] "Currency"
      currency: "通貨",
      // [Auto-translated] "Percentage"
      percent: "百分率",
      // [Auto-translated] "Date"
      date: "日付"
    },
    totalDisplayStyle: {
      // [Auto-translated] "Decimal"
      decimal: "小数",
      // [Auto-translated] "Currency"
      currency: "通貨",
      // [Auto-translated] "Percentage"
      percent: "百分率",
      // [Auto-translated] "Date"
      date: "日付"
    },
    rowOrder: {
      // [Auto-translated] "Original"
      initial: "翻訳元"
    },
    questionOrder: {
      // [Auto-translated] "Original"
      initial: "翻訳元"
    },
    progressBarLocation: {
      // [Auto-translated] "Top"
      top: "ページのトップへ",
      // [Auto-translated] "Bottom"
      bottom: "底",
      // [Auto-translated] "Top and bottom"
      topbottom: "上部と下部",
      // [Auto-translated] "Above the header"
      aboveheader: "ヘッダーの上",
      // [Auto-translated] "Below the header"
      belowheader: "ヘッダーの下",
      // [Auto-translated] "Hidden"
      off: "隠れた"
    },
    progressBarNavigationTextLocation: {
      // [Auto-translated] "Inline"
      inline: "インライン"
    },
    // [Auto-translated] "Sum"
    sum: "和",
    // [Auto-translated] "Count"
    count: "数える",
    // [Auto-translated] "Min"
    min: "分",
    // [Auto-translated] "Max"
    max: "マックス",
    // [Auto-translated] "Avg"
    avg: "平均",
    searchMode: {
      // [Auto-translated] "Contains"
      contains: "含む",
      // [Auto-translated] "Starts with"
      startsWith: "次で始まる"
    },
    backgroundImageFit: {
      // [Auto-translated] "Auto"
      auto: "自動",
      // [Auto-translated] "Cover"
      cover: "覆う",
      // [Auto-translated] "Contain"
      contain: "含む",
      // [Auto-translated] "Stretch"
      fill: "伸ばす",
      // [Auto-translated] "Tile"
      tile: "瓦"
    },
    backgroundImageAttachment: {
      // [Auto-translated] "Fixed"
      fixed: "付け",
      // [Auto-translated] "Scroll"
      scroll: "スクロール"
    },
    headerView: {
      // [Auto-translated] "Basic"
      basic: "基本的な",
      // [Auto-translated] "Advanced"
      advanced: "アドバンスド"
    },
    inheritWidthFrom: {
      // [Auto-translated] "Same as survey"
      survey: "調査と同じ",
      // [Auto-translated] "Same as container"
      container: "コンテナと同じ"
    },
    backgroundColorSwitch: {
      // [Auto-translated] "None"
      none: "何一つ",
      // [Auto-translated] "Accent color"
      accentColor: "アクセントカラー",
      // [Auto-translated] "Custom"
      custom: "習慣"
    },
    colorPalette: {
      // [Auto-translated] "Light"
      light: "光",
      // [Auto-translated] "Dark"
      dark: "暗い"
    },
    isPanelless: {
      // [Auto-translated] "Default"
      "false": "デフォルト",
      // [Auto-translated] "Without Panels"
      "true": "パネルなし"
    },
    progressBarInheritWidthFrom: {
      // [Auto-translated] "Same as survey"
      survey: "調査と同じ",
      // [Auto-translated] "Same as container"
      container: "コンテナと同じ"
    },
    toolbarVisibility: {
      // [Auto-translated] "Always"
      always: "いつも",
      // [Auto-translated] "When the editor has focus"
      onFocus: "エディターに焦点があるとき",
      // [Auto-translated] "When text is selected"
      onTextSelection: "テキストが選択されたとき",
      // [Auto-translated] "Never (keyboard shortcuts only)"
      never: "決して(キーボードショートカットのみ)"
    },
    showKeyboardHints: {
      // [Auto-translated] "Inherit"
      auto: "継承",
      // [Auto-translated] "Hide"
      "false": "隠れて",
      // [Auto-translated] "Show"
      "true": "番組"
    }
  },
  // Regions of the "Regional Formats" category. Unlike survey languages, a region can be
  regionLocales: {
    // [Auto-translated] "Arabic"
    ar: "アラビア語",
    // [Auto-translated] "Bulgarian"
    bg: "ブルガリア語",
    // [Auto-translated] "Catalan"
    ca: "カタルーニャ語",
    // [Auto-translated] "Czech"
    cs: "チェコ語",
    // [Auto-translated] "Welsh"
    cy: "ウェールズ語",
    // [Auto-translated] "Danish"
    da: "デンマーク語",
    // [Auto-translated] "German"
    de: "ドイツ語",
    // [Auto-translated] "Greek"
    el: "ギリシャ語",
    // [Auto-translated] "English"
    en: "英語",
    // [Auto-translated] "English (Australia)"
    "en-AU": "英語(オーストラリア)",
    // [Auto-translated] "English (Canada)"
    "en-CA": "英語(カナダ)",
    // [Auto-translated] "English (United Kingdom)"
    "en-GB": "英語(イギリス)",
    // [Auto-translated] "English (Ireland)"
    "en-IE": "イングランド(アイルランド)",
    // [Auto-translated] "English (India)"
    "en-IN": "英語(インド)",
    // [Auto-translated] "English (New Zealand)"
    "en-NZ": "英語(ニュージーランド)",
    // [Auto-translated] "English (South Africa)"
    "en-ZA": "イングランド(南アフリカ)",
    // [Auto-translated] "Spanish"
    es: "スペイン語",
    // [Auto-translated] "Estonian"
    et: "エストニア語",
    // [Auto-translated] "Basque"
    eu: "バスク語",
    // [Auto-translated] "Persian"
    fa: "ペルシア語",
    // [Auto-translated] "Finnish"
    fi: "フィンランド語",
    // [Auto-translated] "Filipino"
    fil: "フィリピン語",
    // [Auto-translated] "French"
    fr: "フランス語",
    // [Auto-translated] "French (Canada)"
    "fr-CA": "フランス語(カナダ)",
    // [Auto-translated] "French (Switzerland)"
    "fr-CH": "フランス(スイス)",
    // [Auto-translated] "Hebrew"
    he: "ヘブライ語",
    // [Auto-translated] "Hindi"
    hi: "ヒンディー語",
    // [Auto-translated] "Croatian"
    hr: "クロアチア語",
    // [Auto-translated] "Haitian Creole"
    ht: "ハイチ・クレオール",
    // [Auto-translated] "Hungarian"
    hu: "ハンガリー語",
    // [Auto-translated] "Indonesian"
    id: "インドネシア語",
    // [Auto-translated] "Icelandic"
    is: "アイスランド語",
    // [Auto-translated] "Italian"
    it: "イタリア語",
    // [Auto-translated] "Japanese"
    ja: "日本語",
    // [Auto-translated] "Georgian"
    ka: "グルジア語",
    // [Auto-translated] "Kazakh"
    kk: "カザフ語",
    // [Auto-translated] "Korean"
    ko: "韓国語",
    // [Auto-translated] "Lithuanian"
    lt: "リトアニア語",
    // [Auto-translated] "Latvian"
    lv: "ラトビア語",
    // [Auto-translated] "Macedonian"
    mk: "マケドニアの",
    // [Auto-translated] "Burmese"
    mm: "ビルマ語",
    // [Auto-translated] "Malay"
    ms: "マレー語",
    // [Auto-translated] "Dutch"
    nl: "オランダ語",
    // [Auto-translated] "Dutch (Belgium)"
    "nl-BE": "オランダ語(ベルギー)",
    // [Auto-translated] "Norwegian"
    no: "ノルウェー語",
    // [Auto-translated] "Polish"
    pl: "ポーランド語",
    // [Auto-translated] "Portuguese"
    pt: "ポルトガル語",
    // [Auto-translated] "Portuguese (Brazil)"
    "pt-BR": "ポルトガル(ブラジル)",
    // [Auto-translated] "Romanian"
    ro: "ルーマニア語",
    // [Auto-translated] "Russian"
    ru: "ロシア語",
    // [Auto-translated] "Slovak"
    sk: "スロバキア語",
    // [Auto-translated] "Slovenian"
    sl: "スロベニア語",
    // [Auto-translated] "Serbian"
    sr: "セルビア語",
    // [Auto-translated] "Swedish"
    sv: "スウェーデン語",
    // [Auto-translated] "Swahili"
    sw: "スワヒリ語",
    // [Auto-translated] "Telugu"
    tel: "テルグ語",
    // [Auto-translated] "Tajik"
    tg: "タジキスタン",
    // [Auto-translated] "Thai"
    th: "タイ語",
    // [Auto-translated] "Turkish"
    tr: "トルコ語",
    // [Auto-translated] "Ukrainian"
    uk: "ウクライナ語",
    // [Auto-translated] "Urdu"
    ur: "ウルドゥー語",
    // [Auto-translated] "Vietnamese"
    vi: "ベトナム語",
    // [Auto-translated] "Chinese"
    zh: "中国語",
    // [Auto-translated] "Chinese (Simplified)"
    "zh-CN": "中国語(簡体字)",
    // [Auto-translated] "Chinese (Traditional)"
    "zh-TW": "中国語(繁体)"
  },
  // Operators
  op: {
    // "Empty"
    empty: "は空白です",
    // "Not empty"
    notempty: "は空白ではありません",
    // "Equals"
    equal: "等しい",
    // "Does not equal"
    notequal: "等しくない",
    // "Contains"
    contains: "含む",
    // "Does not contain"
    notcontains: "含まない",
    // "Any of"
    anyof: "次のいずれか",
    // [Auto-translated] "None of"
    noneof: "いずれも",
    // "All of"
    allof: "次のすべて",
    // "Greater than"
    greater: "より大きい",
    // "Less than"
    less: "より小さい",
    // "Greater than or equal to"
    greaterorequal: "等しいかより大きい",
    // "Less than or equal to"
    lessorequal: "等しいかより小さい",
    // [Auto-translated] "and"
    and: "そして",
    // [Auto-translated] "or"
    or: "又は"
  },
  // Preview (Survey)
  ts: {
    // "Select the page to test it"
    selectPage: "それをテストするためのページを選択:",
    // "Show invisible elements"
    showInvisibleElements: "不可視エレメントを表示",
    // [Auto-translated] "Hide invisible elements"
    hideInvisibleElements: "非表示の要素を非表示にする",
    // [Auto-translated] "Previous"
    prevPage: "先の",
    // [Auto-translated] "Next"
    nextPage: "次に"
  },
  validators: {
    // "Answer count"
    answercountvalidator: "答えの数",
    // "Email"
    emailvalidator: "メール",
    // "Expression"
    expressionvalidator: "表現",
    // "Number"
    numericvalidator: "数字の",
    // "Regex"
    regexvalidator: "正規表現",
    // "Text"
    textvalidator: "テキスト"
  },
  triggers: {
    // "Complete survey"
    completetrigger: "アンケートを完了",
    // "Set answer"
    setvaluetrigger: "値を設定",
    // "Copy answer"
    copyvaluetrigger: "値をコピー",
    // "Skip to question"
    skiptrigger: "質問へスキップ",
    // "Run expression"
    runexpressiontrigger: "数式を実行",
    // "change visibility (deprecated)"
    visibletrigger: "可視性を変更 (非推奨)"
  },
  peplaceholder: {
    regionalformat: {
      // [Auto-translated] "Same as survey language"
      locale: "調査の言語と同じです"
    },
    patternmask: {
      // [Auto-translated] "Ex.: +1(999)-999-99-99"
      pattern: "例:+1(999)-999-99-99"
    },
    datetimemask: {
      // [Auto-translated] "Ex.: mm/dd/yyyy HH:MM:ss"
      pattern: "例:mm / dd / yyyy HH:MM:ss"
    },
    panelbase: {
      // [Auto-translated] "Ex.: 200px"
      questionTitleWidth: "例:200px"
    },
    panellayoutcolumn: {
      // "Ex.: 30%"
      effectiveWidth: "例:30%",
      // "Ex.: 200px"
      questionTitleWidth: "例:200px"
    }
  },
  pehelp: {
    panel: {
      // "A panel ID that is not visible to respondents."
      name: "回答者には表示されないパネルID。",
      // [Auto-translated] "Type a panel subtitle."
      description: "パネルのサブタイトルを入力します。",
      // "Use the magic wand icon to set a conditional rule that determines panel visibility."
      visibleIf: "魔法の杖アイコンを使用して、パネルの表示を決定する条件付きルールを設定します。",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the panel."
      enableIf: "魔法の杖アイコンを使用して、パネルの読み取り専用モードを無効にする条件付きルールを設定します。",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "魔法の杖アイコンを使用して、ネストされた質問に回答が少なくとも1つない限り、調査の送信を禁止する条件付きルールを設定します。",
      // [Auto-translated] "Applies to all questions within this panel. When set to \"Hidden\", it also hides question descriptions. If you want to override this setting, define title alignment rules for individual questions. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default). "
      questionTitleLocation: "このパネル内のすべての質問に適用されます。「非表示」に設定すると、質問の説明も非表示になります。この設定を上書きする場合は、個々の質問のタイトルの配置ルールを定義します。「継承」オプションは、ページレベル(設定されている場合)またはアンケートレベルの設定(デフォルトでは「トップ」)���適���します。",
      // [Auto-translated] "Sets consistent width for question titles when they are aligned to the left of their question boxes. Accepts CSS values (px, %, in, pt, etc.)."
      questionTitleWidth: "質問タイトルが質問ボックスの左側に配置されている場合に、質問タイトルの幅を一定に設定します。CSS 値 (px、%、in、pt など) を受け入れます。",
      // "Sets the location of an error message in relation to all questions within the panel. The \"Inherit\" option applies the page-level (if set) or survey-level setting."
      questionErrorLocation: "パネル内のすべての質問に関連するエラーメッセージの位置を設定します。[継承] オプションは、ページレベル(設定されている場合)またはアンケートレベルの設定を適用します。",
      // [Auto-translated] "Keeps the original order of questions or randomizes them. The \"Inherit\" option applies the page-level (if set) or survey-level setting."
      questionOrder: "質問の元の順序を維持するか、ランダム化します。「継承」オプションは、ページレベル(設定されている場合)またはアンケートレベルの設定を適用します。",
      // "Repositions the panel to the end of a selected page."
      page: "パネルを選択したページの末尾に再配置します。",
      // [Auto-translated] "Adds space or margin between the panel content and the left border of the panel box."
      innerIndent: "パネルの内容とパネルボックスの左の境界線の間にスペースまたは余白を追加します。",
      // "Unselect to display the panel in one line with the previous question or panel. The setting doesn't apply if the panel is the first element in your form."
      startWithNewLine: "選択を解除すると、前の質問またはパネルと 1 行でパネルが表示されます。パネルがフォームの最初の要素である場合、この設定は適用されません。",
      // "Choose from: \"Expanded\" - the panel is displayed in full and can be collapsed; \"Collapsed\" - the panel displays only the title and description and can be expanded; \"Locked\" - the panel is displayed in full and cannot be collapsed."
      state: "次から選択します: 「展開」 - パネルは完全に表示され、折りたたむことができます。「折りたたまれた」 - パネルにはタイトルと説明のみが表示され、展開できます。「ロック」 - パネルは完全に表示され、折りたたむことはできません。",
      // [Auto-translated] "Sets the width of the panel in proportion to other survey elements in the same line. Accepts CSS values (px, %, in, pt, etc.)."
      width: "同じ線内の他の測量要素に比例してパネルの幅を設定します。CSS 値 (px、%、in、pt など) を受け入れます。",
      // [Auto-translated] "Assigns numbers to questions nested within this panel."
      showQuestionNumbers: "このパネル内にネストされた質問に番号を割り当てます。",
      // [Auto-translated] "Specifies how many columns this panel spans within the grid layout."
      effectiveColSpan: "このパネルがグリッドレイアウト内で何列にまたがっているかを指定します。",
      // [Auto-translated] "This table lets you configure each grid column within the panel. It automatically sets the width percentage for each column based on the maximum number of elements in a row. To customize the grid layout, manually adjust these values and define the title width for all questions in each column."
      gridLayoutColumns: "このテーブルでは、パネル内の各グリッド列を構成できます。行内の要素の最大数に基づいて、各列の幅の割合が自動的に設定されます。グリッドレイアウトをカスタマイズするには、これらの値を手動で調整し、各列のすべての質問のタイトル幅を定義します。",
      // [Auto-translated] "Specifies how questions inside this panel appear when they are read-only. \"Read-Only\" displays the questions with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the parent panel, page, or survey (\"Read-Only\" by default)."
      readOnlyMode: "このパネル内の問題が読み取り専用のときにどのように表示されるかを指定します。「読み取り専用」は通常の入力コントロール付きで問題を表示しますが、編集時には無効化されています。「表示」は回答をテキストやその他の非インタラクティブな要素として表示します。「継承」は親パネル、ページ、または調査のモード(デフォルトで「読み取り専用」)を使用します。"
    },
    paneldynamic: {
      // "A panel ID that is not visible to respondents."
      name: "回答者には表示されないパネルID。",
      // "Type a panel subtitle."
      description: "パネルのサブタイトルを入力します。",
      // "Use the magic wand icon to set a conditional rule that determines panel visibility."
      visibleIf: "魔法の杖アイコンを使用して、パネルの表示を決定する条件付きルールを設定します。",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the panel."
      enableIf: "魔法の杖アイコンを使用して、パネルの読み取り専用モードを無効にする条件付きルールを設定します。",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "魔法の杖アイコンを使用して、ネストされた質問に回答が少なくとも1つない限り、調査の送信を禁止する条件付きルールを設定します。",
      // "Applies to all questions within this dynamic panel. If you want to override this setting, define title alignment rules for individual questions. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default)."
      templateQuestionTitleLocation: "このパネル内のすべての質問に適用されます。この設定を上書きする場合は、個々の質問のタイトル配置ルールを定義します。「継承」オプションは、ページレベル(設定されている場合)またはアンケートレベルの設定(デフォルトでは「上」)を適用します。",
      // "Sets consistent width for question titles when they are aligned to the left of their question boxes. Accepts CSS values (px, %, in, pt, etc.)."
      templateQuestionTitleWidth: "質問タイトルが問題ボックスの左側に配置されている場合に、質問タイトルの一貫した幅を設定します。CSS 値 (px、%、in、pt など) を受け入れます。",
      // "Sets the location of an error message in relation to a question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default)."
      templateErrorLocation: "無効な入力を含む質問に関連するエラーメッセージの場所を設定します。次から選択します: \"Top\" - 質問ボックスの上部にエラーテキストが配置されます。\"Bottom\" - 質問ボックスの下部にエラーテキストが配置されます。「継承」オプションは、ページレベル(設定されている場合)またはアンケートレベルの設定(デフォルトでは「上」)を適用します。",
      // "Sets the location of an error message in relation to all questions within the panel. The \"Inherit\" option applies the page-level (if set) or survey-level setting."
      errorLocation: "パネル内のすべての質問に関連するエラーメッセージの位置を設定します。[継承] オプションは、ページレベル(設定されている場合)またはアンケートレベルの設定を適用します。",
      // "Repositions the panel to the end of a selected page."
      page: "パネルを選択したページの末尾に再配置します。",
      // [Auto-translated] "Adds space or margin between the panel content and the left border of the panel box."
      indent: "パネルコンテンツとパネルボックスの左境界線の間にスペースまたは余白を追加します。",
      // "Unselect to display the panel in one line with the previous question or panel. The setting doesn't apply if the panel is the first element in your form."
      startWithNewLine: "選択を解除すると、前の質問またはパネルと 1 行でパネルが表示されます。パネルがフォームの最初の要素である場合、この設定は適用されません。",
      // "Choose from: \"Expanded\" - the panel is displayed in full and can be collapsed; \"Collapsed\" - the panel displays only the title and description and can be expanded; \"Locked\" - the panel is displayed in full and cannot be collapsed."
      state: "次から選択します: 「展開」 - パネルは完全に表示され、折りたたむことができます。「折りたたまれた」 - パネルにはタイトルと説明のみが表示され、展開できます。「ロック」 - パネルは完全に表示され、折りたたむことはできません。",
      // "Sets the width of the panel in proportion to other survey elements in the same line. Accepts CSS values (px, %, in, pt, etc.)."
      width: "パネルの幅を、同じ行内の他の調査要素に比例して設定します。CSS 値 (px、%、in、pt など) を受け入れます。",
      // "Type in a template for entry titles. Use {panelIndex} for the entry's general position and {visiblePanelIndex} for its order among visible entries. Insert these placeholders into the pattern to add automatic numbering."
      templateTitle: "動的パネルタイトルのテンプレートを入力します。パネルの一般的な位置には {panelIndex} を使用し、表示されているパネル間の順序には {visiblePanelIndex} を使用します。これらのプレースホルダーをパターンに挿入して、自動番号付けを追加します。",
      // [Auto-translated] "A fallback text for entry titles that applies when the entry title pattern doesn't produce a meaningful value. Use {panelIndex} for the entry's general position and {visiblePanelIndex} for its order among visible entries."
      templateTitlePlaceholder: "エントリタイトルのフォールバックテキストで、エントリタイトルパターンが意味のある値を生成しない場合に適用されます。エントリの一般的な位置には{panelIndex}、表示されるエントリ間の順序には{visiblePanelIndex}を使いましょう。",
      // "Type in a template for tab titles. Use {panelIndex} for an entry's general position and {visiblePanelIndex} for its order among visible entries. Insert these placeholders into the pattern to add automatic numbering."
      templateTabTitle: "タブタイトルのテンプレートを入力します。パネルの一般的な位置には {panelIndex} を使用し、可視パネル間の順序には {visiblePanelIndex} を使用します。これらのプレースホルダーをパターンに挿入して、自動番号付けを追加します。",
      // "A fallback text for tab titles that applies when the tab title pattern doesn't produce a meaningful value."
      tabTitlePlaceholder: "タブ タイトル パターンが意味のある値を生成しない場合に適用されるタブ タイトルのフォールバック テキスト。",
      // "This setting allows you to control the visibility of individual entries within the dynamic panel. Use the `{panel}` placeholder to reference the current entry in your expression."
      templateVisibleIf: "この設定では、動的パネル内の個々のパネルの表示を制御できます。'{panel}' プレースホルダーを使用して、式で現在のパネルを参照します。",
      // "This setting is automatically inherited by all questions within this dynamic panel. If you want to override this setting, define title alignment rules for individual questions. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default)."
      titleLocation: "この設定は、このパネル内のすべての質問に自動的に継承されます。この設定を上書きする場合は、個々の質問のタイトル配置ルールを定義します。「継承」オプションは、ページレベル(設定されている場合)またはアンケートレベルの設定(デフォルトでは「上」)を適用します。",
      // "The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Under the panel title\" by default)."
      descriptionLocation: "「継承」オプションは、ページレベル(設定されている場合)またはアンケートレベルの設定(デフォルトでは「パネルタイトルの下」)を適用します。",
      // "Defines the position of a newly added entry. By default, new entries are added to the end. Select \"Next\" to insert a new entry after the current one."
      newPanelPosition: "新しく追加されたパネルの位置を定義します。デフォルトでは、新しいパネルが最後に追加されます。「次へ」を選択して、現在のパネルの後に新しいパネルを挿入します。",
      // [Auto-translated] "Duplicates answers from the last entry and assigns them to the next added entry."
      copyDefaultValueFromLastEntry: "最後のエントリの回答を複製し、次に追加されたエントリに割り当てます。",
      // "Reference a question name to require a user to provide a unique response for this question in each entry."
      keyName: "質問名を参照して、各パネルでこの質問に対して一意の回答を提供するようユーザーに要求します。",
      // [Auto-translated] "Triggers a confirmation prompt before removing an entry."
      confirmDelete: "エントリを削除する前に確認プロンプトをトリガーします。",
      // [Auto-translated] "Specify an expression that calculates the number of entries. This expression overrides the \"Initial number of entries\" setting and is reevaluated whenever the values it references change. The result is limited by the \"Minimum number of entries\" and \"Maximum number of entries\" settings. While this expression is set, respondents cannot add or remove entries manually."
      panelCountExpression: "エントリ数を計算する式を指定します。この式は「初期エントリ数」設定を上書きし、参照する値が変わるたびに再評価されます。結果は「最小エントリ数」と「最大エントリ数」設定によって制限されます。この式が設定されている間、回答者は手動でエントリを追加または削除することはできません。",
      // [Auto-translated] "Specifies the number of entries displayed on each page of the panel. `0` disables pagination and displays all entries."
      pageSize: "パネルの各ページに表示されるエントリ数を指定します。「0」はページ分けを無効にし、すべてのエントリーを表示します。",
      // [Auto-translated] "Allows respondents to sort entries using the sort bar."
      allowSort: "回答者がソートバーを使ってエントリーを並べ替えられます。",
      // [Auto-translated] "Defines the initial entry order. Respondents can change it if sorting is allowed. When sorting by multiple questions, each question sorts entries within the order established by the preceding question. Drag questions to change their priority."
      sortCriteria: "最初の入力順序を定義します。ソートが許可されている場合、回答者はそれを変更することができます。複数の質問でソートする場合、各質問は前の質問が定めた順序に従ってエントリーをソートします。質問をドラッグすると優先順位を変えられます。",
      // [Auto-translated] "Assigns numbers to questions nested within the dynamic panel."
      showQuestionNumbers: "動的パネル内にネストされた質問に番号を割り当てます。"
    },
    matrixdynamic: {
      // [Auto-translated] "Allows respondents to sort rows by clicking column headers or using the sort bar."
      allowSort: "回答者は列ヘッダーをクリックしたりソートバーを使って行をソートできます。",
      // [Auto-translated] "Defines the initial row order. Respondents can change it if sorting is allowed. When sorting by multiple columns, each column sorts rows within the order established by the preceding column. Drag columns to change their priority."
      sortCriteria: "最初の行の順序を定義します。ソートが許可されている場合、回答者は変更できます。複数列でソートする場合、各列は前の列が定めた順序に従って行をソートします。カラムをドラッグすると優先順位が変わります。",
      // [Auto-translated] "\"Auto\" displays the sort bar only when the matrix has no sortable column headers: the headers are hidden, the matrix uses the mobile layout, or rows are transposed to columns. \"Always\" displays the sort bar even when sortable column headers are visible."
      showSortBar: "「Auto」は、マトリックスにソート可能な列ヘッダーがない場合にのみソートバーを表示します。つまり、ヘッダーが非表示の場合、マトリックスがモバイルレイアウトを使用している場合、または行が列に転置されている場合です。「Always」はソート可能な列ヘッダーが見えてもソートバーを表示します。",
      // [Auto-translated] "Specify an expression that calculates the number of rows. This expression overrides the \"Initial number of rows\" setting and is reevaluated whenever the values it references change. The result is limited by the \"Minimum number of rows\" and \"Maximum number of rows\" settings. While this expression is set, respondents cannot add or remove rows manually."
      rowCountExpression: "行数を計算する式を指定します。この式は「初期行数」設定を上書きし、参照する値が変わるたびに再評価されます。結果は「最小行数」と「最大行数」設定によって制限されます。この式が設定されている間、回答者は手動で行を追加または削除することはできません。",
      // [Auto-translated] "Triggers a confirmation prompt before removing a row."
      confirmDelete: "行を削除する前に確認プロンプトをトリガーします。",
      // [Auto-translated] "Automatically expands the detail section when a new row is added to the matrix."
      detailPanelShowOnAdding: "新しい行がマトリックスに追加されると、詳細セクションが自動的に展開されます。"
    },
    // [Auto-translated] "Specifies the number of rows displayed on each page of the matrix. `0` disables pagination and displays all rows."
    pageSize: "行列の各ページに表示される行数を指定します。「0」はページングを無効にし、すべての行を表示します。",
    // [Auto-translated] "Specifies how many fields a respondent can sort by at once."
    maxSortLevel: "回答者が一度に何つのフィールドでソートできるかを指定します。",
    // "Duplicates answers from the last row and assigns them to the next added dynamic row."
    copyDefaultValueFromLastEntry: "最後の行から回答を複製し、次に追加された動的行に割り当てます。",
    // [Auto-translated] "This setting allows you to assign a default answer value based on an expression. The expression can include basic calculations - `{q1_id} + {q2_id}`, Boolean expressions, such as `{age} > 60`, and functions: `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc. The value determined by this expression serves as the initial default value that can be overridden by a respondent's manual input."
    defaultValueExpression: "この設定では、式に基づいてデフォルトの回答値を割り当てることができます。式には、基本的な計算 - '{q1_id} + {q2_id}'、'{age} > 60' などのブール式、関数 'iif()'、'today()'、'age()'、'min()'、'max()'、'avg()' などを含めることができます。この式によって決定される値は、回答者の手動入力で上書きできる初期デフォルト値として機能します。",
    // "Use the magic wand icon to set a conditional rule that determines when a respondent's input is reset to the value based on the \"Default value expression\" or \"Set value expression\" or to the \"Default answer\" value (if either is set)."
    resetValueIf: "魔法の杖アイコンを使用して、回答者の入力を「デフォルト値式」または「値式の設定」に基づく値、または「デフォルト回答」値(どちらかが設定されている場合)にリセットするタイミングを決定する条件付きルールを設定します。",
    // "Use the magic wand icon to set a conditional rule that determines when to run the \"Set value expression\" and dynamically assign the resulting value as a response."
    setValueIf: "魔法の杖アイコンを使用して、「値の設定式」をいつ実行するかを決定し、結果の値を応答として動的に割り当てる条件付きルールを設定します。",
    // "Specify an expression that defines the value to be set when the conditions in the \"Set value if\" rule are met. The expression can include basic calculations - `{q1_id} + {q2_id}`, Boolean expressions, such as `{age} > 60`, and functions: `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc. The value determined by this expression can be overridden by a respondent's manual input."
    setValueExpression: "「値を設定する条件」ルールの条件が満たされた場合に設定される値を定義する式を指定します。式には、基本的な計算 - '{q1_id} + {q2_id}'、'{age} > 60' などのブール式、関数 'iif()'、'today()'、'age()'、'min()'、'max()'、'avg()' などを含めることができます。この式によって決定される値は、回答者の手動入力によって上書きできます。",
    // "Survey Creator allows you to manually adjust the inline widths of form elements to control the layout. If this doesn't produce the desired outcome, you can enable the grid layout, which structures form elements using a column-based system. To configure layout columns, select a page or panel and use the \"Question Settings\" → \"Grid columns\" table. To adjust how many columns a question spans, select it and set the desired value in the \"Layout\" → \"Column span\" field."
    gridLayoutEnabled: "Survey Creator では、フォーム要素のインライン幅を手動で調整して、レイアウトを制御できます。これで目的の結果が得られない場合は、列ベースのシステムを使用してフォーム要素を構成するグリッドレイアウトを有効にすることができます。レイアウト列を設定するには、ページまたはパネルを選択し、「質問設定」→「グリッド列」テーブルを使用します。質問の列数を調整するには、質問を選択し、「レイアウト」→「列範囲」フィールドで目的の値を設定します。",
    question: {
      // "A question ID that is not visible to respondents."
      name: "回答者に表示されない質問ID。",
      // "Type a question subtitle."
      description: "質問のサブタイトルを入力します。",
      // "Use the magic wand icon to set a conditional rule that determines question visibility."
      visibleIf: "魔法の杖アイコンを使用して、質問の表示を決定する条件付きルールを設定します。",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the question."
      enableIf: "魔法の杖アイコンを使用して、質問の読み取り専用モードを無効にする条件付きルールを設定します。",
      // "Use the magic wand icon to set a conditional rule that prevents survey advancing or submission unless the question received an answer."
      requiredIf: "魔法の杖アイコンを使用して、質問に回答がない限り、アンケートの進行や送信を禁止する条件付きルールを設定します。",
      // [Auto-translated] "Unselect to display the question in one line with the previous question or panel. The setting doesn't apply if the question is the first element in your form."
      startWithNewLine: "選択を解除すると、前の質問またはパネルと 1 行で質問が表示されます。この設定は、質問がフォームの最初の要素である場合には適用されません。",
      // "Repositions the question to the end of a selected page."
      page: "選択したページの最後に質問を再配置します。",
      // "Choose from: \"Expanded\" - the question box is displayed in full and can be collapsed; \"Collapsed\" - the question box displays only the title and description and can be expanded; \"Locked\" - the question box is displayed in full and cannot be collapsed."
      state: "選択肢: 「展開」 - 質問ボックスは完全に表示され、折りたたむことができます。「折りたたまれた」 - 質問ボックスにはタイトルと説明のみが表示され、展開できます。\"Locked\" - 質問ボックスは完全に表示され、折りたたむことはできません。",
      // "Overrides title alignment rules defined on a panel, page, or survey level. When set to \"Hidden\", it also hides question descriptions. The \"Inherit\" option applies any higher-level settings (if set) or survey-level setting (\"Top\" by default)."
      titleLocation: "パネル、ページ、またはアンケートレベルで定義されたタイトル配置ルールを上書きします。「継承」オプションは、上位レベルの設定(設定されている場合)またはアンケートレベルの設定(デフォルトでは「トップ」)を適用します。",
      // "The \"Inherit\" option applies the survey-level setting (\"Under the question title\" by default)."
      descriptionLocation: "「継承」オプションは、アンケートレベルの設定(デフォルトでは「質問タイトルの下」)を適用します。",
      // "Sets the location of an error message in relation to the question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box. The \"Inherit\" option applies the survey-level setting (\"Top\" by default)."
      errorLocation: "無効な入力を含む質問に関連するエラーメッセージの場所を設定します。次から選択します: \"Top\" - 質問ボックスの上部にエラーテキストが配置されます。\"Bottom\" - 質問ボックスの下部にエラーテキストが配置されます。「継承」オプションは、アンケートレベルの設定(デフォルトでは「トップ」)を適用します。",
      // "Adds space or margin between the question content and the left border of the question box."
      indent: "質問の内容と質問ボックスの左の境界線の間にスペースまたは余白を追加します。",
      // "Sets the width of the question in proportion to other survey elements in the same line. Accepts CSS values (px, %, in, pt, etc.)."
      width: "同じ行内の他のアンケート要素に比例して質問の幅を設定します。CSS 値 (px、%、in、pt など) を受け入れます。",
      // "Choose from: \"On lost focus\" - the value is updated when the input field loses focus; \"While typing\" - the value is updated in real-time, as users are typing. The \"Inherit\" option applies the survey-level setting (\"On lost focus\" by default)."
      textUpdateMode: "次から選択します: \"On lost focus\" - 入力フィールドがフォーカスを失ったときに値が更新されます。「入力中」 - ユーザーが入力しているときに、値がリアルタイムで更新されます。「継承」オプションは、アンケートレベルの設定(デフォルトでは「フォーカスを失ったとき」)を適用します。",
      // [Auto-translated] "You can use any web service as a data source for multiple-choice questions. To populate choice values, enter the URL of the service providing the data."
      url: "任意の Web サービスを多肢選択式の質問のデータ ソースとして使用できます。選択肢の値を入力するには、データを提供するサービスの URL を入力します。",
      // [Auto-translated] "A comparison operation used to filter the drop-down list."
      searchMode: "ドロップダウン リストをフィルター処理するために使用される比較演算。",
      // [Auto-translated] "Long texts in choice options will automatically generate line breaks to fit within the drop-down menu. Unselect if you want the texts to clip."
      textWrapEnabled: "選択肢オプションのテキスト(長い)は、ドロップダウンメニュー内に収まるように改行を自動的に生成します。テキストをクリップする場合は、選択を解除します。",
      // [Auto-translated] "Specifies how many columns this question spans within the grid layout."
      effectiveColSpan: "この質問がグリッドレイアウト内で何列にまたがっているかを指定します。",
      // [Auto-translated] "Specifies how the question appears when it is read-only. \"Read-Only\" displays the question with its usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the parent panel, page, or survey (\"Read-Only\" by default)."
      readOnlyMode: "問題が読み取り専用のときにどのように表示されるかを指定します。「読み取り専用」は通常の入力コントロールで問題を表示しますが、編集は無効化されています。「表示」は回答をテキストやその他の非インタラクティブな要素として表示します。「継承」は親パネル、ページ、または調査のモード(デフォルトで「読み取り専用」)を使用します。",
      // [Auto-translated] "Displays hints for available keyboard actions below this question. The \"Inherit\" option applies the survey-level setting."
      showKeyboardHints: "この質問の下に利用可能なキーボード操作のヒントが表示されます。「継承」オプションは調査レベルの設定を適用します。"
    },
    surveyvalidator: {
      // "Use the magic wand icon to define when the question's value is considered valid."
      expression: "魔法の杖アイコンを使用して、質問の値が有効と見なされるタイミングを定義します。",
      // [Auto-translated] "Errors block progress until resolved. Warnings highlight issues but allow to continue. Informational notes offer additional context or neutral guidance. When using warnings or informational notes, we recommend enabling immediate validation: \"Survey\" → \"Validation\" → \"Run validation\" → \"After an answer has changed\"."
      notificationType: "エラーは解決されるまで進行をブロックします。警告は問題を強調表示しますが、続行できます。情報メモは、追加のコンテキストまたは中立的なガイダンスを提供します。警告または情報メモを使用する場合は、「アンケート」→「検証」→「検証の実行」→「回答が変更された後」の即時検証を有効にすることをお勧めします。"
    },
    signaturepad: {
      // "Sets the width of the displayed signature area and the resulting image."
      signatureWidth: "表示される署名領域と結果の画像の幅を設定します。",
      // "Sets the height of the displayed signature area and the resulting image."
      signatureHeight: "表示される署名領域と結果の画像の高さを設定します。",
      // "Select if you want the signature area to fill all available space within the question box while maintaining the default 3:2 aspect ratio. When custom width and height values are set, the setting will keep the aspect ratio of these dimensions."
      signatureAutoScaleEnabled: "デフォルトの3:2の縦横比を維持したまま、質問ボックス内の使用可能なすべてのスペースを署名領域に埋める場合に選択します。カスタムの幅と高さの値が設定されている場合、設定ではこれらの寸法の縦横比が維持されます。"
    },
    file: {
      // "Specifies the display height of uploaded images in the preview and the actual height of images taken with the camera. In single file upload mode, the display height is limited by the preview area; in multiple file upload mode, it is limited by the thumbnail area."
      imageHeight: "プレビューでアップロードした画像の表示高さと、カメラで撮影した画像の実際の高さを指定します。単一ファイルのアップロード モードでは、表示の高さはプレビュー領域によって制限されます。複数ファイルのアップロードモードでは、サムネイル領域によって制限されます。",
      // "Specifies the display width of uploaded images in the preview and the actual width of images taken with the camera. In single file upload mode, the display width is limited by the preview area; in multiple file upload mode, it is limited by the thumbnail area."
      imageWidth: "プレビューでアップロードした画像の表示幅と、カメラで撮影した画像の実際の幅を指定します。単一ファイルのアップロード モードでは、表示幅はプレビュー領域によって制限されます。複数ファイルのアップロードモードでは、サムネイル領域によって制限されます。",
      // [Auto-translated] "Displays thumbnail previews for uploaded files when possible. Unselect if you want to show file icons instead."
      allowImagesPreview: "可能な場合は、アップロードされたファイルのサムネイル プレビューを表示します。代わりにファイルアイコンを表示する場合は、選択を解除します。",
      // [Auto-translated] "Triggers a prompt asking to confirm the file deletion."
      confirmDelete: "ファイル削除確認を求めるプロンプトが発生します。"
    },
    image: {
      // "The \"Auto\" option automatically determines the suitable mode for display - Image, Video, or YouTube - based on the source URL provided."
      contentMode: "「自動」オプションでは、指定されたソースURLに基づいて、表示に適したモード(画像、動画、YouTube)が自動的に決定されます。"
    },
    imagepicker: {
      // [Auto-translated] "Overrides the minimum and maximum height values."
      imageHeight: "高さの最小値と最大値の値を上書きします。",
      // [Auto-translated] "Overrides the minimum and maximum width values."
      imageWidth: "幅の最小値と最大値を上書きします。",
      // [Auto-translated] "\"Value\" serves as an item ID used in conditional rules; \"Text\" is displayed to respondents."
      choices: "「値」は、条件付きルールで使用されるアイテム ID として機能します。回答者には「テキスト」が表示されます。",
      // "Choose between \"Image\" and \"Video\" to set the content mode of the media selector. If \"Image\" is selected, ensure that all options provided are image files in the following formats: JPEG, GIF, PNG, APNG, SVG, BMP, ICO. Similarly, if \"Video\" is selected, ensure that all options are direct links to video files in the following formats: MP4, MOV, WMV, FLV, AVI, MKV. Please note that YouTube links are not supported for video options."
      contentMode: "「画像」と「動画」のどちらかを選択して、メディアセレクタのコンテンツモードを設定します。「画像」を選択した場合は、提供されるすべてのオプションが、JPEG、GIF、PNG、APNG、SVG、BMP、ICO形式の画像ファイルであることを確認してください。同様に、「ビデオ」を選択した場合は、すべてのオプションがMP4、MOV、WMV、FLV、AVI、MKV形式のビデオファイルへの直接リンクであることを確認してください。YouTubeのリンクは動画オプションではサポートされていませんのでご注意ください。"
    },
    comment: {
      // [Auto-translated] "Sets the number of displayed lines in the input field. If the input takes up more lines, the scroll bar will appear."
      rows: "入力欄に表示される行数を設定します。入力がより多くの行を占めると、スクロールバーが表示されます。"
    },
    // survey templates
    survey: {
      // "Select if you want to prevent respondents from filling out your survey."
      readOnly: "回答者がアンケートに回答できないようにする場合に選択します。",
      // [Auto-translated] "Specifies how read-only questions appear, including on the preview page. \"Read-Only\" (default) displays questions with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements."
      readOnlyMode: "読み取り専用問題の表示方法を指定し、プレビューページにも表示されます。「読み取り専用」(デフォルト)は通常の入力コントロールを持つ問題を表示しますが、編集時には無効化されています。「表示」は回答をテキストやその他の非インタラクティブな要素として表示します。",
      // "Sets the location of the progress bar. The \"Auto\" value displays the progress bar above or below the survey header."
      progressBarLocation: "プログレスバーの位置を設定します。「自動」の値は、調査ヘッダーの上または下に進行状況バーを表示します。"
    },
    filter: {
      // [Auto-translated] "Select a Multi-Select Matrix or Dynamic Matrix to filter its rows, or a Dynamic Panel to filter its entries."
      targetQuestion: "行をフィルタリングするにはマルチセレクトマトリックスまたはダイナミックマトリックス、またはエントリをフィルタリングするにはダイナミックパネルを選択します。",
      // [Auto-translated] "When you select a question under **Question to filter**, Survey Creator adds its visible matrix columns or panel questions as filter fields. Remove fields to exclude them from filtering and search. You can also add fields based on hidden columns or questions."
      fields: "**フィルター対象の質問**で質問を選択すると、Survey Creatorは表示されるマトリックス列やパネル質問をフィルターフィールドとして追加します。フィールドを削除してフィルターや検索から除外します。隠しカラムや質問に基づいてフィールドを追加することもできます。",
      // [Auto-translated] "The preset applied when the survey starts."
      defaultPreset: "調査開始時に適用されたプリセット。",
      // [Auto-translated] "The search bar looks for matches in the selected fields. Leave empty to search in all available fields."
      searchFields: "検索バーは選択したフィールド内の一致を探します。空欄のままにして、利用可能なすべてのフィールドを検索します。"
    },
    filterpreset: {
      // [Auto-translated] "Use field names in curly brackets, for example: {price} < 20 and {category} anyof ['Beverages']."
      expression: "フィールド名はカールボッコで囲み、例:{price} < 20 や {category} anyof ['Beverages']] を選びます。"
    },
    filterfield: {
      // [Auto-translated] "Select the operators users can apply when filtering by this field. Leave empty to offer all operators supported by the field type."
      operators: "このフィールドでフィルタリングする際にユーザーが適用できる演算子を選択します。フィールドタイプでサポートされているすべての演算子を提供する場合は、空欄のままにします。"
    },
    matrixdropdowncolumn: {
      // "A column ID that is not visible to respondents."
      name: "回答者に表示されない列 ID。",
      // "When enabled for a column, a respondent is required to provide a unique response for each question within this column."
      isUnique: "列に対して有効にすると、回答者はこの列内の質問ごとに一意の回答を提供する必要があります。",
      // "Sets the number of displayed lines in the input field. If the input takes up more lines, the scroll bar will appear."
      rows: "入力欄に表示する行数を設定します。入力の行数が多い場合は、スクロールバーが表示されます。",
      // "Use the magic wand icon to set a conditional rule that determines column visibility."
      visibleIf: "魔法の杖アイコンを使用して、列の表示を決定する条件付きルールを設定します。",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the column."
      enableIf: "魔法の杖アイコンを使用して、列の読み取り専用モードを無効にする条件付きルールを設定します。",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "魔法の杖アイコンを使用して、ネストされた質問に回答が少なくとも1つない限り、調査の送信を禁止する条件付きルールを設定します。",
      // "When selected, creates an individual column for each choice option."
      showInMultipleColumns: "選択すると、選択肢オプションごとに個別の列が作成されます。",
      // [Auto-translated] "Arranges choice options in a multi-column layout. When set to 0, the options are displayed in a single line. When set to -1, the actual value is inherited from the \"Nested column count\" property of the parent matrix."
      colCount: "選択肢を複数列のレイアウトに配置します。0 に設定すると、オプションが 1 行に表示されます。-1 に設定すると、実際の値は親行列の \"入れ子になった列数\" プロパティから継承されます。",
      // [Auto-translated] "Specifies how cells in this column appear when they are read-only. \"Read-Only\" displays the cells with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the matrix or survey (\"Read-Only\" by default)."
      readOnlyMode: "この列のセルが読み取り専用のときにどのように表示されるかを指定します。「読み取り専用」は通常の入力コントロール付きセルを表示しますが、編集時には無効化されています。「表示」は回答をテキストやその他の非インタラクティブな要素として表示します。「継承」はマトリックスまたは調査のモード(デフォルトで「読み取り専用」)を使用します。"
    },
    slider: {
      // "The lowest number that users can select."
      min: "ユーザーが選択できる最小の数値。",
      // "The highest number that users can select."
      max: "ユーザーが選択できる最大数。",
      // "The interval between selectable scale values. For example, a step of 5 will allow users to select 0, 5, 10, etc."
      step: "選択可能なスケール値の間隔。たとえば、ステップを 5 にすると、ユーザーは 0、5、10 などを選択できます。",
      // "The minimum distance between the slider thumbs a user can set."
      minRangeLength: "ユーザーが設定できるスライダーの親指間の最小距離。",
      // "The maximum distance between the slider thumbs a user can set."
      maxRangeLength: "ユーザーが設定できるスライダーのつまみ間の最大距離。",
      // "Specifies how many scale labels to generate. A value of -1 means the number is calculated automatically based on the Min value and Max value."
      labelCount: "生成する縮尺ラベルの数を指定します。値 -1 は、数値が [最小] 値と [最大値] に基づいて自動的に計算されることを意味します。",
      // "Use `{0}` as a placeholder for the actual value."
      labelFormat: "実際の値のプレースホルダーとして「{0}」を使用します。",
      // "Allows you to define custom labels at specific values and optionally assign corresponding text to them (e.g., 0 = \"Poor\", 100 = \"Excellent\")."
      customLabels: "特定の値でカスタムラベルを定義し、オプションで対応するテキストを割り当てることができます(例:0 = \"Poor\"、100 = \"Excellent\")。",
      // "Use `{0}` as a placeholder for the actual value."
      tooltipFormat: "実際の値のプレースホルダーとして「{0}」を使用します。",
      // "Allows users to move one thumb past the other."
      allowSwap: "ユーザーは、一方の親指をもう一方の親指を超えて移動できます。",
      // [Auto-translated] "Displays a button that clears the selected slider value and sets it to undefined."
      allowClear: "選択したスライダーの値をクリアし、未定義に設定するボタンを表示します。",
      // "Defines the slider's minimum value dynamically using an expression. Supports basic calculations (e.g, `{q1_id} + {q2_id}`), Boolean logic (e.g., `{age} > 60`), and functions like `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, and more."
      minValueExpression: "スライダの最小値を式を使用して動的に定義します。基本的な計算 (例: '{q1_id} + {q2_id}')、ブール論理 (例: '{age} > 60')、および 'iif()'、'today()'、'age()'、'min()'、'max()'、'avg()' などの関数をサポートします。",
      // "Defines the slider's maximum value dynamically using an expression. Supports basic calculations (e.g, `{q1_id} + {q2_id}`), Boolean logic (e.g., `{age} > 60`), and functions like `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, and more."
      maxValueExpression: "スライダの最大値を式を使用して動的に定義します。基本的な計算 (例: '{q1_id} + {q2_id}')、ブール論理 (例: '{age} > 60')、および 'iif()'、'today()'、'age()'、'min()'、'max()'、'avg()' などの関数をサポートします。"
    },
    // [Auto-translated] "Makes this choice exclusive. When selected by a user, it will automatically deselect all other options in the question."
    isExclusive: "この選択肢を排他的にします。ユーザーが選択すると、質問内の他のすべてのオプションの選択が自動的に解除されます。",
    matrixcolumn: {
      // [Auto-translated] "Makes checkboxes in this column exclusive. When selected by a user, they will automatically deselect all other checkboxes in the same row."
      isExclusive: "この列のチェックボックスを排他的にします。ユーザーが選択すると、同じ行内の他のすべてのチェックボックスが自動的に選択解除されます。"
    },
    // [Auto-translated] "Select if uppercase and lowercase letters in the regular expression must be treated as equivalent."
    caseInsensitive: "正規表現の大文字と小文字を同等に扱う必要がある場合に選択します。",
    // "Choose from: \"Static\" - sets a fixed width; \"Responsive\" - makes the survey occupy the full width of the screen; \"Auto\" - applies either of the two depending on the question types used."
    widthMode: "次から選択します: \"Static\" - 固定幅を設定します。「レスポンシブ」 - アンケートを画面の全幅に表示します。「自動」 - 使用する質問タイプに応じて、2つのいずれかを適用します。",
    // [Auto-translated] "Assign a unique cookie value for your survey. The cookie will be set in a respondent's browser upon survey completion to prevent repetitive survey submissions."
    cookieName: "アンケートに一意の Cookie 値を割り当てます。Cookieは、アンケートの繰り返し送信を防ぐために、アンケートの完了時に回答者のブラウザに設定されます。",
    // [Auto-translated] "Paste an image link (no size limits) or click the folder icon to browse a file from your computer (up to 64KB)."
    logo: "画像リンクを貼り付けるか(サイズ制限なし)、フォルダアイコンをクリックして、コンピューターからファイルを参照します(最大64KB)。",
    // [Auto-translated] "Sets a logo width in CSS units (px, %, in, pt, etc.)."
    logoWidth: "ロゴの幅をCSS単位(px、%、in、ptなど)で設定します。",
    // [Auto-translated] "Sets a logo height in CSS units (px, %, in, pt, etc.)."
    logoHeight: "ロゴの高さを CSS 単位 (px、%、in、pt など) で設定します。",
    // "Choose from: \"None\" - image maintains its original size; \"Contain\" - image is resized to fit while maintaining its aspect ratio; \"Cover\" - image fills the entire box while maintaining its aspect ratio; \"Fill\" - image is stretched to fill the box without maintaining its aspect ratio."
    logoFit: "次から選択: 「なし」 - 画像は元のサイズを維持します。\"Contain\" - 画像はアスペクト比を維持しながらサイズ変更されます。「表紙」-画像は縦横比を維持しながらボックス全体を埋めます。\"Fill\" - 画像は、アスペクト比を維持せずにボックスを埋めるように引き伸ばされます。",
    // [Auto-translated] "Select if you want the survey to auto-advance to the next page once a respondent has answered all questions on the current page. This feature won't apply if the last question on the page is open-ended or allows multiple answers."
    autoAdvanceEnabled: "回答者が現在のページのすべての質問に答えると、アンケートが自動的に次のページに進むようにする場合に選択します。この機能は、ページの最後の質問が自由回答形式の場合、または複数の回答が許可されている場合には適用されません。",
    // [Auto-translated] "Select if you want the survey to complete automatically after a respondent answers all questions."
    autoAdvanceAllowComplete: "回答者がすべての質問に回答した後にアンケートを自動的に完了する場合に選択します。",
    // [Auto-translated] "Sets the visibility of navigation buttons on a page."
    showNavigationButtons: "ページ上のナビゲーションボタンの表示設定を設定します。",
    // [Auto-translated] "Sets the location of navigation buttons on a page."
    navigationButtonsLocation: "ページ上のナビゲーション ボタンの位置を設定します。",
    // [Auto-translated] "Enable the preview page with all or answered questions only."
    showPreviewBeforeComplete: "すべての質問または回答済みの質問のみを含むプレビューページを有効にします。",
    // [Auto-translated] "Adds the preview page as the last step to the table of contents and to the progress bar of the \"Completed pages\" type."
    showPreviewInNavigation: "プレビューページを目次および「完了ページ」タイプの進行状況バーの最後のステップとして追加します。",
    // "Applies to all questions within the survey. This setting can be overridden by title alignment rules at lower levels: panel, page, or question. A lower-level setting will override those on a higher level."
    questionTitleLocation: "アンケート内のすべての質問に適用されます。この設定は、下位レベル(パネル、ページ、または質問)のタイトル配置ルールによって上書きできます。下位レベルの設定は、上位レベルの設定よりも優先されます。",
    // [Auto-translated] "A symbol or a sequence of symbols indicating that an answer is required."
    requiredMark: "回答が必要であることを示す記号または記号のシーケンス。",
    // [Auto-translated] "Enter a number or letter with which you want to start numbering."
    questionStartIndex: "番号付けを開始する番号または文字を入力します。",
    // "Sets the location of an error message in relation to the question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box."
    questionErrorLocation: "無効な入力を含む質問に関連するエラーメッセージの場所を設定します。次から選択します: \"Top\" - 質問ボックスの上部にエラーテキストが配置されます。\"Bottom\" - 質問ボックスの下部にエラーテキストが配置されます。",
    // [Auto-translated] "Select if you want the first input field on each page ready for text entry."
    autoFocusFirstQuestion: "各ページの最初の入力フィールドをテキスト入力可能にするかどうかを選択します。",
    // [Auto-translated] "Displays letters (A, B, C, ...) next to choices in Radio Button Group, Checkboxes, and Image Picker questions. Respondents can select choices by pressing the corresponding letter keys. You can override this setting for individual questions."
    choiceShortcutsEnabled: "ラジオボタングループ、チェックボックス、画像ピッカーの質問の選択肢の横に文字(A、B、C、...)を表示します。回答者は対応する文字キーを押すことで選択肢を選択できます。個別の質問ではこの設定を上書きできます。",
    checkboxbase: {
      // [Auto-translated] "Displays letters (A, B, C, ...) next to choices and lets respondents select them by pressing the corresponding letter keys. The \"Inherit\" option uses the survey-level setting."
      choiceShortcutsEnabled: "選択肢の横に文字(A、B、C、...)が表示され、回答者は対応するアルファベットキーを押して選択できます。「継承」オプションはアンケートレベルの設定を使用しています。"
    },
    // [Auto-translated] "Displays hints for available keyboard actions below questions. You can override this setting for individual questions."
    showKeyboardHints: "質問の下に利用可能なキーボード操作のヒントが表示されます。個別の質問ではこの設定を上書きできます。",
    // "Keeps the original order of questions or randomizes them. The effect of this setting is only visible in the Preview tab."
    questionOrder: "質問の元の順序を維持するか、ランダム化します。この設定の効果は、「プレビュー」タブにのみ表示されます。",
    // [Auto-translated] "For text entry questions only."
    maxTextLength: "テキスト入力の質問専用です。",
    // [Auto-translated] "For question comments only."
    maxCommentLength: "質問コメント専用です。",
    // [Auto-translated] "Sets the number of displayed lines in text areas for question comments. If the input takes up more lines, the scroll bar appears."
    commentAreaRows: "質問コメントのテキスト領域に表示される行数を設定します。入力がより多くの行を占める場合は、スクロールバーが表示されます。",
    // [Auto-translated] "Select if you want question comments and Long Text questions to auto-grow in height based on the entered text length."
    autoGrowComment: "質問のコメントと長いテキストの質問の高さを、入力したテキストの長さに基づいて自動的に拡大する場合に選択します。",
    // [Auto-translated] "For question comments and Long Text questions only."
    allowResizeComment: "質問コメントとテキスト(長文)の質問のみ。",
    // [Auto-translated] "Custom variables serve as intermediate or auxiliary variables used in form calculations. They take respondent inputs as source values. Each custom variable has a unique name and an expression it's based on."
    calculatedValues: "カスタム変数は、フォーム計算で使用される中間変数または補助変数として機能します。回答者の入力をソース値として受け取ります。各カスタム変数には、一意の名前と基になる式があります。",
    // [Auto-translated] "Select if you wish the calculated value of the expression to be saved along with survey results."
    includeIntoResult: "式の計算値をアンケート結果とともに保存する場合に選択します。",
    // [Auto-translated] "When selected, the value stays empty until the respondent completes the survey. Leave this setting off if the value needs to update as answers change, or if a condition, trigger, or other expression uses it during the survey."
    calculateOnComplete: "選択すると、回答者がアンケートを完了するまでその値は空のままです。回答の変化に応じて値を更新する必要がある場合や、調査中に条件、トリガー、その他の式が使用する場合は、この設定をオフにしてください。",
    // "A trigger is an event or condition that is based on an expression. Once the expression is evaluated to \"true\", a trigger sets off an action. Such an action can optionally have a target question it affects."
    triggers: "トリガーは、式に基づくイベントまたは条件です。式が \"true\" と評価されると、トリガーによってアクションが開始されます。このようなアクションには、必要に応じて、影響するターゲットの質問を含めることができます。",
    // [Auto-translated] "Choose whether or not to clear values for questions hidden by conditional logic and when to do it."
    clearInvisibleValues: "条件付きロジックによって非表示にされた質問の値をクリアするかどうか、およびいつクリアするかを選択します。",
    // "Choose from: \"On lost focus\" - the value is updated when the input field loses focus; \"While typing\" - the value is updated in real-time, as users are typing."
    textUpdateMode: "次から選択します: \"On lost focus\" - 入力フィールドがフォーカスを失ったときに値が更新されます。「入力中」 - ユーザーが入力しているときに、値がリアルタイムで更新されます。",
    // [Auto-translated] "The left value serves as a column ID used in conditional rules, the right value is displayed to respondents."
    columns: "左の値は条件付きルールで使用される列IDとして機能し、右の値は回答者に表示されます。",
    // "The left value serves as a row ID used in conditional rules, the right value is displayed to respondents."
    rows: "左の値は条件付きルールで使用される行IDとして機能し、右の値は回答者に表示されます。",
    // [Auto-translated] "Accepts CSS values (px, %, in, pt, etc.)."
    columnMinWidth: "CSS 値 (px、%、in、pt など) を受け入れます。",
    // [Auto-translated] "Accepts CSS values (px, %, in, pt, etc.)."
    rowTitleWidth: "CSS 値 (px、%、in、pt など) を受け入れます。",
    // [Auto-translated] "Visible only if at least one column displays total values set with \"Aggregation method\" or \"Total value expression\"."
    totalText: "少なくとも 1 つの列に「集計方法」または「合計値式」で設定された合計値が表示されている場合にのみ表示されます。",
    // "Sets the location of an error message in relation to a cell with invalid input. The \"Inherit\" option applies the setting from the \"Error message alignment\" property."
    cellErrorLocation: "無効な入力があるセルに関連するエラーメッセージの位置を設定します。「継承」オプションは、「エラーメッセージの配置」プロパティの設定を適用します。",
    // "Sets the location of error messages for questions nested in detail sections. The \"Inherit\" option applies the setting from the \"Error message alignment\" property."
    detailErrorLocation: "詳細セクションにネストされた質問のエラーメッセージの場所を設定します。「継承」オプションは、「エラーメッセージの配置」プロパティの設定を適用します。",
    // "When the \"Prevent duplicate responses\" property is enabled, a respondent attempting to submit a duplicate entry will receive the following error message."
    keyDuplicationError: "「重複回答の防止」プロパティが有効な場合、重複したエントリを送信しようとする回答者は、次のエラーメッセージを受け取ります。",
    matrixdropdown: {
      // [Auto-translated] "When the \"Prevent duplicate responses\" property is enabled for a matrix column, a respondent attempting to submit a duplicate entry will receive the following error message."
      keyDuplicationError: "マトリックス列に対して「重複応答の防止」プロパティが有効になっている場合、重複エントリを送信しようとすると、回答者に次のエラーメッセージが表示されます。"
    },
    // [Auto-translated] "Allows you to calculate total values based on an expression. The expression can include basic calculations (`{q1_id} + {q2_id}`), Boolean expressions (`{age} > 60`) and functions ('iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc.)."
    totalExpression: "式に基づいて合計値を計算できます。式には、基本的な計算 ('{q1_id} + {q2_id}')、ブール式 ('{age} > 60')、関数 ('iif()'、'today()'、'age()'、'min()'、'max()'、'avg()' など) を含めることができます。",
    // "Reference a column ID to require a user to provide a unique response for each question within the specified column."
    keyName: "指定した列に同じ値が含まれている場合、調査は「一意でないキー値」エラーをスローします。",
    // "Type a subtitle."
    description: "字幕を入力します。",
    // [Auto-translated] "Choose a language to begin creating your survey. To add a translation, switch to a new language and translate the original text here or in the Translations tab."
    locale: "言語を選択してアンケートの作成を開始します。翻訳を追加するには、新しい言語に切り替えて、ここまたは [翻訳] タブで元のテキストを翻訳します。",
    // "Sets the location of a detail section in relation to a row. Choose from: \"None\" - no detail section is added; \"Under the row\" - a detail section is placed under each row of the matrix; \"Under the row, display one detail section only\" - a detail section is displayed under a single row only, the remaining sections are collapsed."
    detailPanelMode: "行を基準にした詳細セクションの位置を設定します。次から選択します: \"None\" - 展開は追加されません。\"Under the row\" - 行列の各行の下に行展開が配置されます。\"Under the row, display one row expansion only\" - 展開は 1 行の下にのみ表示され、残りの行展開は折りたたまれます。",
    // "Choose from: \"None\" - image maintains its original size; \"Contain\" - image is resized to fit while maintaining its aspect ratio; \"Cover\" - image fills the entire box while maintaining its aspect ratio; \"Fill\" - image is stretched to fill the box without maintaining its aspect ratio."
    imageFit: "次から選択: 「なし」 - 画像は元のサイズを維持します。\"Contain\" - 画像はアスペクト比を維持しながらサイズ変更されます。「表紙」-画像は縦横比を維持しながらボックス全体を埋めます。\"Fill\" - 画像は、アスペクト比を維持せずにボックスを埋めるように引き伸ばされます。",
    // "The \"Inherit\" option applies a survey-level setting (\"Disabled\" by default)."
    autoGrow: "データの入力中に入力フィールドの高さを徐々に増やします。「入力フィールドの高さ(行単位)」の設定を上書きします。",
    // [Auto-translated] "The \"Inherit\" option applies a survey-level setting (\"Enabled\" by default)."
    allowResize: "「継承」オプションは、アンケートレベルの設定を適用します(デフォルトでは「有効」)。",
    // [Auto-translated] "A time interval in seconds after which the survey auto-advances to the \"Thank You\" page. When set to 0, counts the time spent on the survey."
    timeLimit: "アンケートが「ありがとう」ページに自動的に進むまでの秒単位の時間間隔。0 に設定すると、アンケートに費やされた時間をカウントします。",
    // [Auto-translated] "A time interval in seconds after which the survey auto-advances to the next page. Hides the \"Previous\" navigation button. When set to 0, counts the time spent on the current page."
    timeLimitPerPage: "アンケートが自動的に次のページに進むまでの時間間隔(秒単位)。「前へ」ナビゲーションボタンを非表示にします。0 に設定すると、現在のページで費やされた時間をカウントします。",
    // [Auto-translated] "Enable this option to trigger validation when a user focuses on an empty input field and then leaves it without making any changes."
    validateVisitedEmptyFields: "このオプションを有効にすると、ユーザーが空の入力フィールドに注目し、変更を加えずにそのフィールドを離れたときに検証がトリガーされます。",
    page: {
      // "A page ID that is not visible to respondents."
      name: "回答者に表示されないページID。",
      // "Type a page subtitle."
      description: "ページのサブタイトルを入力します。",
      // "A caption displayed on a navigation button in the progress bar or table of contents (TOC). If you leave this field empty, the navigation button will use the page title or page name. To enable the progress bar or TOC, go to \"Survey\" → \"Navigation\"."
      navigationTitle: "進行状況バーまたは目次 (TOC) のナビゲーション ボタンに表示されるキャプション。このフィールドを空のままにすると、ナビゲーション ボタンはページ タイトルまたはページ名を使用します。プログレスバーまたは目次を有効にするには、「アンケート」→「ナビゲーション」に移動します。",
      // "A time interval in seconds after which the survey auto-advances to the next page. Hides the \"Previous\" navigation button. When set to 0, counts the time spent on the current page."
      timeLimit: "アンケートが次のページに自動進むまでの時間間隔 (秒単位)。",
      // "Use the magic wand icon to set a conditional rule that determines page visibility."
      visibleIf: "魔法の杖アイコンを使用して、ページの表示を決定する条件付きルールを設定します。",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the page."
      enableIf: "魔法の杖アイコンを使用して、ページの読み取り専用モードを無効にする条件付きルールを設定します。",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "魔法の杖アイコンを使用して、ネストされた質問に回答が少なくとも1つない限り、調査の送信を禁止する条件付きルールを設定します。",
      // "Applies to all questions within this page. When set to \"Hidden\", it also hides question descriptions. If you want to override this setting, define title alignment rules for individual questions or panels. The \"Inherit\" option applies the survey-level setting (\"Top\" by default)."
      questionTitleLocation: "このページ内のすべての質問に適用されます。この設定を上書きする場合は、個々の質問またはパネルのタイトル配置ルールを定義します。「継承」オプションは、アンケートレベルの設定(デフォルトでは「トップ」)を適用します。",
      // [Auto-translated] "Sets consistent width for question titles when they are aligned to the left of their question boxes. Accepts CSS values (px, %, in, pt, etc.)."
      questionTitleWidth: "質問タイトルが質問ボックスの左側に配置されている場合に、質問タイトルの幅を一定に設定します。CSS 値 (px、%、in、pt など) を受け入れます。",
      // "Sets the location of an error message in relation to the question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box. The \"Inherit\" option applies the survey-level setting (\"Top\" by default)."
      questionErrorLocation: "無効な入力を含む質問に関連するエラーメッセージの場所を設定します。次から選択します: \"Top\" - 質問ボックスの上部にエラーテキストが配置されます。\"Bottom\" - 質問ボックスの下部にエラーテキストが配置されます。「継承」オプションは、アンケートレベルの設定(デフォルトでは「トップ」)を適用します。",
      // "Keeps the original order of questions or randomizes them. The \"Inherit\" option applies the survey-level setting (\"Original\" by default). The effect of this setting is only visible in the Preview tab."
      questionOrder: "質問の元の順序を維持するか、ランダム化します。「継承」オプションは、アンケートレベルの設定(デフォルトでは「オリジナル」)を適用します。この設定の効果は、「プレビュー」タブにのみ表示されます。",
      // "Sets the visibility of navigation buttons on the page. The \"Inherit\" option applies the survey-level setting, which defaults to \"Visible\"."
      showNavigationButtons: "ページ上のナビゲーションボタンの表示を設定します。「継承」オプションは、アンケートレベルの設定を適用し、デフォルトは「表示」です。",
      // [Auto-translated] "This table lets you configure each grid column on the page. It automatically sets the width percentage for each column based on the maximum number of elements in a row. To customize the grid layout, manually adjust these values and define the title width for all questions in each column."
      gridLayoutColumns: "このテーブルでは、ページ上の各グリッド列を構成できます。行内の要素の最大数に基づいて、各列の幅の割合が自動的に設定されます。グリッドレイアウトをカスタマイズするには、これらの値を手動で調整し、各列のすべての質問のタイトル幅を定義します。",
      // [Auto-translated] "Specifies how questions on this page appear when they are read-only. \"Read-Only\" displays the questions with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the survey (\"Read-Only\" by default)."
      readOnlyMode: "このページ上の問題が読み取り専用のときにどのように表示されるかを指定します。「読み取り専用」は通常の入力コントロール付きで質問を表示しますが、編集時には無効化されています。「表示」では回答をテキストやその他の非インタラクティブ要素として表示します。「継承」は調査用に設定されたモード(デフォルトで「読み取り専用」)を使用します。"
    },
    // [Auto-translated] "Sets the location of a timer on a page."
    timerLocation: "ページ上のタイマーの位置を設定します。",
    // "Choose from: \"Locked\" - users cannot expand or collapse entries; \"Collapse all\" - all entries start in a collapsed state; \"Expand all\" - all entries start in an expanded state; \"First expanded\" - only the first entry is initially expanded. Applies if \"Entry display mode\" is set to \"List\" and the \"Entry title pattern\" property is specified."
    panelsState: "次から選択します: 「ロック」 - ユーザーはパネルを展開または折りたたむことはできません。\"Collapse all\" - すべてのパネルが折りたたまれた状態で開始されます。\"Expand all\" - すべてのパネルが展開された状態で開始されます。\"First expanded\" - 最初のパネルのみが最初に展開されます。",
    // [Auto-translated] "Enter a shared property name within the array of objects that contains the image or video file URLs you want to display in the choice list."
    imageLinkName: "選択リストに表示する画像またはビデオ ファイルの URL を含むオブジェクトの配列内に共有プロパティ名を入力します。",
    // "The left value serves as an item ID used in conditional rules, the right value is displayed to respondents."
    choices: "左の値は条件付きルールで使用される項目IDとして機能し、右の値は回答者に表示されます。",
    // [Auto-translated] "Type a user-friendly title to display."
    title: "表示するわかりやすいタイトルを入力します。",
    // [Auto-translated] "Ensures that users won't complete the survey until files are uploaded."
    waitForUpload: "ファイルがアップロードされるまで、ユーザーが調査を完了しないようにします。",
    // [Auto-translated] "Accepts CSS values (px, %, in, pt, etc.)."
    minWidth: "CSS 値 (px、%、in、pt など) を受け入れます。",
    // [Auto-translated] "Accepts CSS values (px, %, in, pt, etc.)."
    maxWidth: "CSS 値 (px、%、in、pt など) を受け入れます。",
    // "Accepts CSS values (px, %, in, pt, etc.)."
    width: "CSS 値 (px、%、in、pt など) を受け入れます。",
    // [Auto-translated] "A join identifier is a custom key that you can assign to several questions to link them together and sync their values. These values will be merged into a single array or object and stored in survey results using the key as the property name."
    valueName: "結合識別子は、複数の質問に割り当ててリンクし、値を同期できるカスタム キーです。これらの値は 1 つの配列またはオブジェクトにマージされ、キーをプロパティ名として使用して調査結果に格納されます。",
    // [Auto-translated] "A value displayed in HTML questions and in the dynamic titles and descriptions of survey elements when the question value is empty."
    defaultDisplayValue: "HTML の質問、および質問の値が空の場合にアンケート要素の動的なタイトルと説明に表示される値。",
    // [Auto-translated] "In single- and multiple-selection question types, each choice option has an ID and display value. When selected, this setting shows a display value instead of an ID value in HTML questions and dynamic titles and descriptions of survey elements."
    useDisplayValuesInDynamicTexts: "単一選択および複数選択の質問タイプでは、各選択肢にIDと表示値があります。この設定を選択すると、HTML の質問やアンケート エレメントの動的なタイトルと説明に ID 値ではなく表示値が表示されます。",
    // "Choose whether or not to clear question values hidden by conditional logic and when to do it. The \"Inherit\" option applies the survey-level setting (\"Upon survey completion\" by default)."
    clearIfInvisible: "条件付きロジックで非表示にした質問値をクリアするかどうか、およびいつクリアするかを選択します。「継承」オプションは、アンケートレベルの設定(デフォルトでは「アンケート完了時」)を適用します。",
    // "Choose from: \"All\" - copies all choice options from the selected question; \"Selected\" - dynamically copies only selected choice options; \"Unselected\" - dynamically copies only unselected choice options. The \"None\" and \"Other\" options are copied by default if enabled in the source question."
    choicesFromQuestionMode: "選択元: 「すべて」 - 選択した質問からすべての選択肢をコピーします。\"Selected\" - 選択した選択肢オプションのみを動的にコピーします。「未選択」 - 選択されていない選択肢オプションのみを動的にコピーします。「なし」と「その他」のオプションは、ソースの質問で有効になっている場合、デフォルトでコピーされます。",
    // [Auto-translated] "In single- and multiple-selection question types, each choice option has an ID and display value. This setting specifies which matrix column or panel question should provide the IDs."
    choiceValuesFromQuestion: "単一選択問題タイプと複数選択問題タイプでは、各選択肢オプションにIDと表示値があります。この設定では、どの行列列またはパネルの質問がIDを提供するかを指定します。",
    // [Auto-translated] "In single- and multiple-selection question types, each choice option has an ID and display value. This setting specifies which matrix column or panel question should provide the display texts."
    choiceTextsFromQuestion: "単一選択問題タイプと複数選択問題タイプでは、各選択肢オプションにIDと表示値があります。この設定では、表示テキストを提供する行列列またはパネルの質問を指定します。",
    // [Auto-translated] "Select to let respondents add their own choices if the desired option isn't available in the dropdown. Custom choices will only be stored temporarily for the duration of the current browser session."
    allowCustomChoices: "選択すると、回答者は、目的のオプションがドロップダウンにない場合に、独自の選択肢を追加できます。カスタム選択は、現在のブラウザセッションの期間中のみ一時的に保存されます。",
    // [Auto-translated] "When selected, users can include additional input in a separate comment box."
    showOtherItem: "選択すると、ユーザーは別のコメント ボックスに追加の入力を含めることができます。",
    // "Displays each special choice option (\"None\", \"Other\", \"Select All\") on a new line, even when using a multiple-column layout."
    separateSpecialChoices: "各特殊選択オプション(「なし」、「その他」、「すべて選択」)を、複数列のレイアウトを使用している場合でも、新しい行に表示します。",
    // [Auto-translated] "Specify the location within the service dataset where the target array of objects is located. Leave empty if the URL already points to the array."
    path: "サービス データセット内で、オブジェクトのターゲット配列が配置されている場所を指定します。URL が既に配列を指している場合は、空のままにします。",
    choicesbyurl: {
      // "Enter a uniform property name within the array of objects whose value will be stored as a response in survey results."
      valueName: " "
    },
    // [Auto-translated] "Enter a uniform property name within the array of objects that contains the values you want to display in the choice list."
    titleName: "選択リストに表示する値を含むオブジェクトの配列内に、統一プロパティ名を入力します。",
    // [Auto-translated] "Select to allow the service to return an empty response or array."
    allowEmptyResponse: "選択すると、サービスが空の応答または配列を返すことができます。",
    // [Auto-translated] "Use the magic wand icon to set a conditional rule that determines the visibility of all choice options."
    choicesVisibleIf: "魔法の杖アイコンを使用して、すべての選択肢オプションの表示を決定する条件付きルールを設定します。",
    // [Auto-translated] "The left value serves as an item ID used in conditional rules, the right value is displayed to respondents."
    rateValues: "左の値は条件付きルールで使用される項目IDとして機能し、右の値は回答者に表示されます。",
    rating: {
      // "\"Auto\" selects between the \"Buttons\" and \"Dropdown\" modes based on the available width. When the width is insufficient to display buttons, the question displays a dropdown."
      displayMode: "「自動」は、使用可能な幅に基づいて「ボタン」モードと「ドロップダウン」モードのいずれかを選択します。幅がボタンを表示するのに不十分な場合、質問にはドロップダウンが表示されます。"
    },
    // [Auto-translated] "Allows you to connect questions that produce results in different formats. When such questions are linked together using a join identifier, this shared property stores selected question values."
    valuePropertyName: "さまざまな形式で結果を生成する質問を接続できます。このような質問が結合識別子を使用してリンクされている場合、この共有プロパティには選択された質問値が格納されます。",
    // [Auto-translated] "Select if you want to update the drop-down menu contents to match the search query that a user is typing in the input field."
    searchEnabled: "ドロップダウンメニューの内容を更新して、ユーザーが入力フィールドに入力している検索クエリに一致させる場合に選択します。",
    // [Auto-translated] "A value to save in survey results when respondents give a positive answer."
    valueTrue: "回答者が肯定的な回答をした場合にアンケート結果に保存する値。",
    // [Auto-translated] "A value to save in survey results when respondents give a negative answer."
    valueFalse: "回答者が否定的な回答をした場合にアンケート結果に保存する値。",
    // [Auto-translated] "It's not recommended that you disable this option as it overrides the Preview image and makes it hard for a user to understand whether the files have been uploaded."
    showPreview: "このオプションはプレビュー画像を上書きし、ファイルがアップロードされたかどうかをユーザーが理解しにくくなるため、無効にすることはお勧めしません。",
    // [Auto-translated] "Adds a dropdown to each ranked choice to set its position without dragging."
    rankDropdownEnabled: "各ランク選択にドロップダウンを追加し、ドラッグせずに位置を設定することができます。",
    // [Auto-translated] "Enable to rank only selected choices. Users will drag selected items from the choice list to order them within the ranking area."
    selectToRankEnabled: "選択した選択肢のみをランク付けできるようにします。ユーザーは、選択した項目を選択リストからドラッグして、ランキング領域内で並べ替えます。",
    // [Auto-translated] "Enter a list of choices that will be suggested to the respondent during input."
    dataList: "入力時に回答者に提案される選択肢のリストを入力します。",
    // [Auto-translated] "The setting only resizes the input fields and doesn't affect the width of the question box."
    inputSize: "この設定では、入力フィールドのサイズが変更されるだけで、質問ボックスの幅には影響しません。",
    // [Auto-translated] "Sets consistent width for all item labels. Accepts CSS values (px, %, in, pt, etc.)."
    itemTitleWidth: "すべてのアイテムラベルに一貫した幅を設定します。CSS 値 (px、%、in、pt など) を受け入れます。",
    // "Select how to align input value within the field. The default setting \"Auto\" aligns the input value to the right if currency or numeric masking is applied and to the left if not."
    inputTextAlignment: "フィールド内で入力値を揃える方法を選択します。デフォルト設定の「自動」では、通貨または数値のマスキングが適用されている場合は入力値が右に、適用されていない場合は左に揃えられます。",
    // [Auto-translated] "Serves as a substitute when the image cannot be displayed on a user's device and for accessibility purposes."
    altText: "ユーザーのデバイスに画像を表示できない場合や、アクセシビリティの目的で代用します。",
    // "Defines the color of the selected emoji when the Rating icon type is set to \"Smileys\". Choose between: \"Default\" - the selected emoji appears in default survey color; \"Scale\" - the selected emoji inherits color from the rating scale."
    rateColorMode: "レーティングアイコンの種類が「スマイリー」に設定されている場合に選択した絵文字の色を定義します。以下から選択します: \"デフォルト\" - 選択した絵文字はデフォルトのアンケートカラーで表示されます。「スケール」 - 選択した絵文字は、評価スケールから色を継承します。",
    expression: {
      // "An expression ID that is not visible to respondents."
      name: "回答者に表示されない式 ID。",
      // "Type an expression subtitle."
      description: "エクスプレッションのサブタイトルを入力します。",
      // "An expression can include basic calculations (`{q1_id} + {q2_id}`), conditions (`{age} > 60`), and functions ('iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc.)."
      expression: "式には、基本的な計算 ('{q1_id} + {q2_id}')、条件 ('{age} > 60')、関数 ('iif()'、'today()'、'age()'、'min()'、'max()'、'avg()' など) を含めることができます。"
    },
    // "Select to store the \"Other\" option value as a separate property in survey results."
    storeOthersAsComment: "「その他」オプションの値をアンケート結果に別のプロパティとして保存する場合に選択します。",
    // [Auto-translated] "Use {0} as a placeholder for the actual value."
    format: "{0} を実際の値のプレースホルダーとして使用します。",
    // [Auto-translated] "Select \"Custom\" to add your own file extensions on top of the predefined categories."
    acceptedCategories: "「カスタム」を選択して、あらかじめ定義されたカテゴリの上に自分のファイル拡張子を追加してください。",
    // [Auto-translated] "Enter file extensions separated by commas (e.g., .csv, .xml)."
    acceptedTypes: "カンマで区切られたファイル拡張子(例:.csv、.xml)を入力してください。",
    // [Auto-translated] "Arranges choice options in a multi-column layout. When set to 0, the options are displayed in a single line. Applies only to columns with \"Cell input type\" set to Radio Button Group or Checkboxes."
    columnColCount: "選択肢を複数列のレイアウトに配置します。0 に設定すると、オプションが 1 行に表示されます。「���ル���力タイプ」がラジオボタングループまたはチェックボックスに設定されている列にのみ適用されます。",
    // [Auto-translated] "Select the data type that the user's browser can retrieve. This data is sourced either from past values entered by the user or from pre-configured values if any have been saved by the user for autocompletion."
    autocomplete: "ユーザーのブラウザーが取得できるデータ型を選択します。このデータは、ユーザーが入力した過去の値、またはオートコンプリート用にユーザーが保存した事前構成された値から取得されます。",
    // "Applies when \"File source type\" is \"Local file\" or when camera is unavailable"
    filePlaceholder: "「ソースタイプ」が「ローカルファイル」の場合、またはカメラが利用できない場合に適用されます",
    // "Applies when \"File source type\" is \"Camera\"."
    photoPlaceholder: "「ソースタイプ」が「カメラ」の場合に適用されます。",
    // "Applies when \"File source type\" is \"Local file or camera\"."
    fileOrPhotoPlaceholder: "「ソースタイプ」が「ローカルファイルまたはカメラ」の場合に適用されます。",
    // "Arranges choice options in a multi-column layout. When set to 0, the options are displayed in a single line."
    colCount: "選択オプションを複数列のレイアウトで配置します。0 に設定すると、オプションは 1 行で表示されます。",
    multipletext: {
      // [Auto-translated] "Arranges text boxes in a multi-column layout."
      colCount: "テキストボックスを複数列レイアウトに配置します。"
    },
    masksettings: {
      // "Select if you want to store the question value with an applied mask in survey results."
      saveMaskedValue: "マスクを適用した質問値をアンケート結果に保存する場合に選択します。"
    },
    regionalformat: {
      // [Auto-translated] "A region whose formats apply to date-time, numeric, and currency input masks. If not specified, the survey language is used."
      locale: "日付時、数値、通貨入力マスクにフォーマットが適用される地域。指定がない場合は調査言語が使用されます。",
      // [Auto-translated] "Overrides the region's date format used in input masks. The pattern can contain separator characters and the following placeholders:<br>`m` - Month number.<br>`mm` - Month number, with a leading zero for single-digit values.<br>`d` - Day of the month.<br>`dd` - Day of the month, with a leading zero for single-digit values.<br>`yy` - The last two digits of the year.<br>`yyyy` - Four-digit year."
      datePattern: "入力マスクで使われる地域の日付フォーマットを上書きします。パターンには区切り文字と以下のプレースホルダーを含めることができます:<br>'m' - 月番号。<br>'mm' - 月番号で、1桁の値は先頭にゼロ。<br>'d' - 月の<br>日、1桁の値は先頭にゼロ。<br>'yy' - 年の最後の2桁。<br>'yyyy' - 4桁の年。",
      // [Auto-translated] "Overrides the region's time format used in input masks. The pattern can contain separator characters and the following placeholders:<br>`H` - Hours in 24-hour format.<br>`HH` - Hours in 24-hour format, with a leading zero for single-digit values.<br>`h` - Hours in 12-hour format.<br>`hh` - Hours in 12-hour format, with a leading zero for single-digit values.<br>`MM` - Minutes.<br>`ss` - Seconds.<br>`TT` - 12-hour clock period in uppercase (AM/PM).<br>`tt` - 12-hour clock period in lowercase (am/pm)."
      timePattern: "入力マスクで使われる地域の時間フォーマットを上書きします。パターンには区切り文字や以下のプレースホルダーを含めることができます:<br>'H' - 24時間表示の時間。<br>'HH' - 24時間表示の時間で、1桁の値に対して先頭にゼロがあります。<br>'h' - 12時間表示の時間。<br>'hh' - 12時間表示の時間、1桁の値には先頭のゼロがあります。<br>'MM' - 分。<br>'ss' - 秒。<br>'TT' - 大文字の12時間の時計期間(AM/<br>PM)。'TT' - 小文字の12時間時計の期間(AM/PM)。",
      // [Auto-translated] "Overrides the symbol the region uses to separate the fractional part from the integer part of a displayed number in input masks."
      decimalSeparator: "入力マスクで表示された数値の整数部分と分数部分を分離するために領域が使用する記号を上書きします。",
      // [Auto-translated] "Overrides the symbol the region uses to separate the digits of a large number into groups of three in input masks."
      thousandsSeparator: "入力マスクで多くの数字の数字を3つずつのグループに分けるために使う記号を上書きします。",
      // [Auto-translated] "Overrides the region's currency symbol or code used in input masks."
      currencySymbol: "入力マスクで使われる地域の通貨記号やコードを上書きします。",
      // [Auto-translated] "Overrides the region's currency pattern used in input masks. The pattern can contain the following placeholders:<br>`@` - Currency symbol or code.<br>`#` - Number.<br>`-` - Position of the minus sign in negative values (if omitted, the minus sign is placed at the beginning)."
      currencyPattern: "入力マスクで使われている地域の通貨パターンを上書きします。パターンには以下のプレースホルダーを含めることができます:<br>'@' - 通貨記号またはコード。<br>'#' - 数字。<br>'-' - マイナス記号の負の位置(省略した場合、マイナス記号は冒頭に置かれます)。"
    },
    patternmask: {
      // "The pattern can contain string literals and the following placeholders: `9` - for a digit; `a` - for an upper- or lower-case letter; `#` - for a digit or an upper- or lower-case letter. Use backslash `\\` to escape a character."
      pattern: "パターンには、文字列リテラルと次のプレースホルダーを含めることができます: '9' - 数字の場合。'a' - 大文字または小文字。'#' - 数字または大文字または小文字。文字をエスケープするには、バックスラッシュ '\\' を使用します。"
    },
    datetimemask: {
      // "The pattern can contain separator characters and the following placeholders:<br>`m` - Month number.<br>`mm` - Month number, with leading zero for single-digit values.<br>`d` - Day of the month.<br>`dd` - Day of the month, with leading zero for single-digit values.<br>`yy` - The last two digits of the year.<br>`yyyy` - Four-digit year.<br>`H` - Hours in 24-hour format.<br>`HH` - Hours in 24-hour format, with leading zero for single-digit values.<br>`h` - Hours in 12-hour format.<br>`hh` - Hours in 12-hour format, with leading zero for single-digit values.<br>`MM` - Minutes.<br>`ss` - Seconds.<br>`TT` - 12-hour clock period in upper case (AM/PM).<br>`tt` - 12-hour clock period in lower case (am/pm)."
      pattern: "パターンには、区切り文字と次のプレースホルダーを含めることができます<br>:'m' - 月番号。<br>'mm' - 月番号 (先頭に 0 を付けて 1 桁の値)。<br>'d' - 日付。<br>'dd' - 日付で、1 桁の値の先頭に 0 が付きます。<br>'yy' - 年の最後の 2 桁。<br>'yyyy' - 4 桁の年。<br>'H' - 24 時間形式の時間。<br>'HH' - 24 時間形式の時間で、1 桁の値の先頭に 0 が付きます。<br>'h' - 12 時間形式の時間。<br>'hh' - 12 時間形式の時間で、1 桁の値の先頭に 0 が付きます。<br>'MM' - 分。<br>'ss' - 秒。<br>'TT' - 大文字の 12 時間制 (AM/PM)。<br>'tt' - 小文字の 12 時間制 (am/pm)。"
    },
    numericmask: {
      // "A symbol used to separate the fractional part from the integer part of a displayed number."
      decimalSeparator: "表示される数値の小数部と整数部を区切るために使用される記号。",
      // "A symbol used to separate the digits of a large number into groups of three."
      thousandsSeparator: "大きな数字を 3 つのグループに区切るために使用される記号。",
      // "Limits how many digits to retain after the decimal point for a displayed number."
      precision: "表示される数値の小数点以下の桁数を制限します。",
      // [Auto-translated] "Displays trailing zeros in the fractional part up to the specified precision. For example, with a precision of 2, an input value of 1.2 is displayed as 1.20."
      showTrailingZeros: "指定された精度まで分数部分の後ろのゼロを表示します。例えば、精度が2の場合、入力値1.2は1.20として表示されます。"
    },
    currencymask: {
      // [Auto-translated] "A currency symbol or code displayed with the value. The region's symbol is used by default. Clear this property to display no symbol."
      currencySymbol: "通貨のシンボルまたはコードが値とともに表示されます。その地域のシンボルがデフォルトで使用されます。このプロパティをクリアしてシンボルが表示されないようにしてください。",
      // [Auto-translated] "Specifies the positions of the number, currency symbol, and minus sign. The pattern can contain the following placeholders:<br>`@` - Currency symbol or code.<br>`#` - Number.<br>`-` - Position of the minus sign in negative values (if omitted, the minus sign is placed at the beginning)."
      currencyPattern: "数字、通貨記号、マイナス記号の位置を指定します。パターンには以下のプレースホルダーを含めることができます:<br>'@' - 通貨記号またはコード。<br>'#' - 数字。<br>'-' - マイナス記号の負の位置(省略した場合、マイナス記号は最初に配置されます)。"
    },
    theme: {
      // "This setting applies only to questions outside of a panel."
      isPanelless: "この設定は、パネル外の質問にのみ適用されます。",
      // "Sets a supplementary color that highlights key survey elements."
      primaryColor: "主要な調査要素を強調表示する補助色を設定します。",
      // "Adjusts the transparency of panels and question boxes relative to the survey background."
      panelBackgroundTransparency: "調査の背景に対するパネルと質問ボックスの透明度を調整します。",
      // "Adjusts the transparency of input elements relative to the survey background."
      questionBackgroundTransparency: "調査の背景に対する入力エレメントの透過表示を調整します。",
      // "Sets the corner radius for all rectangular elements. Enable the Advanced Mode if you want to set individual corner radius values for input elements or panels and question boxes."
      cornerRadius: "すべての長方形要素のコーナー半径を設定します。詳細モードを有効にするのは、入力要素またはパネルと質問ボックスに個々のコーナー半径値を設定する場合です。",
      // [Auto-translated] "Sets the main background color of the survey."
      "--sjs2-color-utility-surface-survey": "調査のメイン背景色を設定します。"
    },
    header: {
      // "The \"Same as container\" option auto-adjusts the header content area width to fit into the HTML element the survey is placed in."
      inheritWidthFrom: "「コンテナと同じ」オプションは、アンケートが配置されるHTML要素に収まるようにヘッダーコンテンツ領域の幅を自動調整します。",
      // [Auto-translated] "The width of the header area that contains the survey title and description, measured in pixels."
      textAreaWidth: "調査のタイトルと説明を含むヘッダー領域の幅 (ピクセル単位)。",
      // [Auto-translated] "When enabled, the top of the survey overlays the bottom of the header."
      overlapEnabled: "有効にすると、調査の上部がヘッダーの下部に重なります。",
      // [Auto-translated] "When set to 0, the height is calculated automatically to accommodate the header's content."
      mobileHeight: "0 に設定すると、ヘッダーのコンテンツに合わせて高さが自動的に計算されます。"
    },
    // "The \"Same as container\" option auto-adjusts the progress bar area width to fit into the HTML element the survey is placed in."
    progressBarInheritWidthFrom: "「コンテナと同じ」オプションは、調査が配置されているHTML要素に収まるようにプログレスバーの領域幅を自動調整します。",
    // [Auto-translated] "Used when the 'Survey layout' is set to 'Single input field per page'. In this layout, the matrix is split so that each input field appears on a separate page. Use the {rowIndex} placeholder to insert auto numbering, {rowTitle} or {rowName} to reference the row's title or ID, and {row.columnid} to include the value of a specific matrix column."
    singleInputTitleTemplate: "「調査レイアウト」が「1ページにつき1つの入力フィールド」に設定されている場合に使用されます。このレイアウトでは、各入力フィールドが別々のページに表示されるようにマトリックスが分割されています。{rowIndex} プレースホルダーを使用して自動番号を挿入し、{rowTitle} または {rowName} を使用して行のタイトルまたは ID を参照し、{row.columnid} を使用して特定の行列列の値を含めます。"
  },
  // Properties
  p: {
    title: {
      // [Auto-translated] "title"
      name: "タイトル",
      // "Leave it empty, if it is the same as 'Name'"
      title: "「名前」と同じ場合は空白のままにしてください"
    },
    // [Auto-translated] "Allow multiple selection"
    multiSelect: "複数選択を許可",
    // [Auto-translated] "Show image and video captions"
    showLabel: "画像と動画のキャプションを表示する",
    // [Auto-translated] "Swap the order of Yes and No"
    swapOrder: "「はい」と「いいえ」の順序を入れ替える",
    // [Auto-translated] "Value"
    value: "価値",
    // [Auto-translated] "Tab alignment"
    tabAlign: "タブの配置",
    // [Auto-translated] "File source type"
    sourceType: "ファイルソースタイプ",
    // [Auto-translated] "Default camera"
    cameraFacingMode: "デフォルトのカメラ",
    // [Auto-translated] "Fit to container"
    fitToContainer: "コンテナにフィット",
    // [Auto-translated] "Set value expression"
    setValueExpression: "設定値式",
    // [Auto-translated] "Description"
    description: "形容", // Auto-generated string
    // [Auto-translated] "Logo fit"
    logoFit: "ロゴフィット",
    // [Auto-translated] "Pages"
    pages: "ページ", // Auto-generated string
    // [Auto-translated] "Questions"
    questions: "問", // Auto-generated string
    // [Auto-translated] "Triggers"
    triggers: "トリガー",
    // [Auto-translated] "Custom variables"
    calculatedValues: "カスタム変数",
    // [Auto-translated] "Survey id"
    surveyId: "アンケート ID", // Auto-generated string
    // [Auto-translated] "Survey post id"
    surveyPostId: "アンケート投稿 ID", // Auto-generated string
    // [Auto-translated] "Survey show data saving"
    surveyShowDataSaving: "測量ショーのデータ保存", // Auto-generated string
    // [Auto-translated] "Question description alignment"
    questionDescriptionLocation: "質問の説明の配置",
    // [Auto-translated] "Progress bar type"
    progressBarType: "進行状況バーの種類", // Auto-generated string
    // [Auto-translated] "Show table of contents (TOC)"
    showTOC: "目次 (TOC) を表示",
    // [Auto-translated] "TOC alignment"
    tocLocation: "目次アライメント",
    // [Auto-translated] "Question title pattern"
    questionTitlePattern: "質問のタイトルパターン", // Auto-generated string
    // [Auto-translated] "Survey width mode"
    widthMode: "測量幅モード",
    // [Auto-translated] "Show brand info"
    showBrandInfo: "ブランド情報を表示する", // Auto-generated string
    // [Auto-translated] "Use display values in dynamic texts"
    useDisplayValuesInDynamicTexts: "ダイナミックテキストでの表示値の使用",
    // [Auto-translated] "Visible if"
    visibleIf: "次の場合に表示", // Auto-generated string
    // [Auto-translated] "Default value expression"
    defaultValueExpression: "デフォルト値式",
    // [Auto-translated] "Required if"
    requiredIf: "次の場合に必要", // Auto-generated string
    // [Auto-translated] "Reset value if"
    resetValueIf: "次の場合に値をリセット",
    // [Auto-translated] "Set value if"
    setValueIf: "次の場合に値を設定します",
    // [Auto-translated] "Validation rules"
    validators: "検証ルール",
    // [Auto-translated] "Bindings"
    bindings: "バインド", // Auto-generated string
    // [Auto-translated] "Render as"
    renderAs: "レンダリング形式", // Auto-generated string
    // [Auto-translated] "Attach original items"
    attachData: "オリジナルアイテムを添付する", // Auto-generated string
    // [Auto-translated] "Choices"
    choices: "選択肢",
    // [Auto-translated] "Choices by url"
    choicesByUrl: "URL による選択肢", // Auto-generated string
    // [Auto-translated] "Currency"
    currency: "通貨", // Auto-generated string
    // [Auto-translated] "Cell hint"
    cellHint: "セルヒント", // Auto-generated string
    // [Auto-translated] "Total maximum fraction digits"
    totalMaximumFractionDigits: "最大小数部の合計桁数", // Auto-generated string
    // [Auto-translated] "Total minimum fraction digits"
    totalMinimumFractionDigits: "最小小数桁の合計", // Auto-generated string
    // [Auto-translated] "Columns"
    columns: "列", // Auto-generated string
    // [Auto-translated] "Detail elements"
    detailElements: "詳細要素", // Auto-generated string
    // [Auto-translated] "Allow adaptive actions"
    allowAdaptiveActions: "アダプティブアクションを許可する", // Auto-generated string
    // [Auto-translated] "Default row value"
    defaultRowValue: "既定の行の値", // Auto-generated string
    // [Auto-translated] "Auto-expand new row details"
    detailPanelShowOnAdding: "新しい行の詳細を自動展開する",
    // [Auto-translated] "Choices lazy load enabled"
    choicesLazyLoadEnabled: "遅延読み込みの選択肢が有効", // Auto-generated string
    // [Auto-translated] "Choices lazy load page size"
    choicesLazyLoadPageSize: "選択肢遅延読み込みページ・サイズ", // Auto-generated string
    // [Auto-translated] "Input field component"
    inputFieldComponent: "入力フィールドコンポーネント", // Auto-generated string
    // [Auto-translated] "Item component"
    itemComponent: "アイテムコンポーネント", // Auto-generated string
    // [Auto-translated] "Min"
    min: "分", // Auto-generated string
    // [Auto-translated] "Max"
    max: "マックス", // Auto-generated string
    // [Auto-translated] "Min value expression"
    minValueExpression: "最小値の式", // Auto-generated string
    // [Auto-translated] "Max value expression"
    maxValueExpression: "最大値式", // Auto-generated string
    // [Auto-translated] "Step"
    step: "歩", // Auto-generated string
    // [Auto-translated] "Items for auto-suggest"
    dataList: "自動提案の項目",
    // [Auto-translated] "Input field width (in characters)"
    inputSize: "入力フィールド幅 (文字)",
    // [Auto-translated] "Item label width"
    itemTitleWidth: "アイテムラベルの幅",
    // [Auto-translated] "Input value alignment"
    inputTextAlignment: "入力値の配置",
    // [Auto-translated] "Elements"
    elements: "元素", // Auto-generated string
    // [Auto-translated] "Content"
    content: "コンテンツ", // Auto-generated string
    // [Auto-translated] "Navigation title"
    navigationTitle: "ナビゲーション タイトル", // Auto-generated string
    // [Auto-translated] "Navigation description"
    navigationDescription: "ナビゲーションの説明", // Auto-generated string
    // [Auto-translated] "Long tap"
    longTap: "ロングタップ", // Auto-generated string
    // [Auto-translated] "Expand input field dynamically"
    autoGrow: "入力フィールドを動的に展開する",
    // [Auto-translated] "Enable resize handle"
    allowResize: "サイズ変更ハンドルを有効にする",
    // [Auto-translated] "Accept carriage return"
    acceptCarriageReturn: "キャリッジリターンを受け入れる", // Auto-generated string
    // [Auto-translated] "Display mode"
    displayMode: "表示モード",
    // [Auto-translated] "Rate type"
    rateType: "レートタイプ", // Auto-generated string
    // [Auto-translated] "Label"
    label: "ラベル", // Auto-generated string
    // [Auto-translated] "Content mode"
    contentMode: "コンテンツモード",
    // [Auto-translated] "Image and thumbnail fit"
    imageFit: "画像とサムネイルのフィット感",
    // [Auto-translated] "Alt text"
    altText: "代替テキスト",
    // [Auto-translated] "Height"
    height: "高さ", // Auto-generated string
    // [Auto-translated] "Height on smartphones"
    mobileHeight: "スマートフォンでの高さ",
    // [Auto-translated] "Pen color"
    penColor: "ペンの色", // Auto-generated string
    // [Auto-translated] "Background color"
    backgroundColor: "背景色",
    // [Auto-translated] "Template elements"
    templateElements: "テンプレート要素", // Auto-generated string
    // [Auto-translated] "Operator"
    operator: "演算子", // Auto-generated string
    // [Auto-translated] "Is variable"
    isVariable: "可変", // Auto-generated string
    // [Auto-translated] "Run expression"
    runExpression: "実行式", // Auto-generated string
    // [Auto-translated] "Show caption"
    showCaption: "キャプションを表示", // Auto-generated string
    // [Auto-translated] "Icon name"
    iconName: "アイコン名", // Auto-generated string
    // [Auto-translated] "Icon size"
    iconSize: "アイコンのサイズ", // Auto-generated string
    // [Auto-translated] "Precision"
    precision: "精度", // Auto-generated string
    // [Auto-translated] "Matrix drag handle area"
    matrixDragHandleArea: "マトリックスドラッグハンドル領域", // Auto-generated string
    // [Auto-translated] "Background image"
    backgroundImage: "背景画像",
    // [Auto-translated] "Background image fit"
    backgroundImageFit: "背景画像のフィット", // Auto-generated string
    // [Auto-translated] "Background image attachment"
    backgroundImageAttachment: "背景画像の添付", // Auto-generated string
    // [Auto-translated] "Background opacity"
    backgroundOpacity: "背景の不透明度", // Auto-generated string
    // [Auto-translated] "Enable rank dropdown"
    rankDropdownEnabled: "ランクドロップダウンを有効にする",
    // [Auto-translated] "Allow selective ranking"
    selectToRankEnabled: "選択的ランク付けを許可する",
    // [Auto-translated] "Ranking area alignment"
    selectToRankAreasLayout: "ランキングエリアの配置",
    // [Auto-translated] "Text to show if all options are selected"
    selectToRankEmptyRankedAreaText: "すべてのオプションが選択されている場合に表示されるテキスト",
    // [Auto-translated] "Placeholder text for the ranking area"
    selectToRankEmptyUnrankedAreaText: "ランキングエリアのプレースホルダーテキスト",
    // [Auto-translated] "Allow camera access"
    allowCameraAccess: "カメラへのアクセスを許可する", // Auto-generated string
    // [Auto-translated] "Rating icon color mode"
    scaleColorMode: "レーティングアイコンのカラーモード",
    // [Auto-translated] "Smileys color scheme"
    rateColorMode: "スマイリーの配色",
    // [Auto-translated] "Copy display value"
    copyDisplayValue: "表示値をコピー", // Auto-generated string
    // [Auto-translated] "Column span"
    effectiveColSpan: "列スパン",
    // [Auto-translated] "Progress bar area width"
    progressBarInheritWidthFrom: "プログレスバー領域の幅",
    // [Auto-translated] "Theme name"
    themeName: "テーマ名"
  },
  theme: {
    // "Advanced mode"
    advancedMode: "詳細モード",
    // "Page"
    pageTitle: "ページタイトルのフォント",
    // "Question box"
    questionTitle: "質問タイトルのフォント",
    // "Input element"
    editorPanel: "入力要素",
    // [Auto-translated] "Lines"
    lines: "台詞",
    // [Auto-translated] "Default"
    primaryDefaultColor: "デフォルト",
    // [Auto-translated] "Hover"
    primaryDarkColor: "ホバー",
    // [Auto-translated] "Selected"
    primaryLightColor: "入選",
    // "Corner radius"
    cornerRadius: "コーナR(Corner Radius)",
    // [Auto-translated] "Default background"
    backcolor: "デフォルトの背景",
    // [Auto-translated] "Hover background"
    hovercolor: "ホバー背景",
    // [Auto-translated] "Font color"
    fontColor: "フォントの色",
    // [Auto-translated] "Background color"
    backgroundColor: "背景色",
    // [Auto-translated] "Default color"
    primaryForecolor: "デフォルトの色",
    // [Auto-translated] "Disabled color"
    primaryForecolorLight: "無効色",
    // [Auto-translated] "Darker"
    borderDefault: "暗い",
    // [Auto-translated] "Lighter"
    borderLight: "ライター",
    // [Auto-translated] "Font family"
    fontFamily: "フォントファミリー",
    // [Auto-translated] "Regular"
    fontWeightRegular: "レギュラー",
    // [Auto-translated] "Heavy"
    fontWeightHeavy: "重い",
    // [Auto-translated] "Semi-bold"
    fontWeightSemiBold: "半太字",
    // [Auto-translated] "Bold"
    fontWeightBold: "ボールド",
    // [Auto-translated] "Color"
    color: "色",
    // [Auto-translated] "Placeholder color"
    placeholderColor: "プレースホルダーの色",
    // [Auto-translated] "Size"
    size: "大きさ",
    // [Auto-translated] "Line height"
    lineHeight: "線高",
    // [Auto-translated] "Opacity"
    opacity: "不透明",
    // [Auto-translated] "X"
    boxShadowX: "X",
    // [Auto-translated] "Y"
    boxShadowY: "Y",
    // [Auto-translated] "Add Shadow Effect"
    boxShadowAddRule: "シャドウ効果を追加",
    // [Auto-translated] "Blur"
    boxShadowBlur: "滲む",
    // [Auto-translated] "Spread"
    boxShadowSpread: "まん延",
    // [Auto-translated] "Drop"
    boxShadowDrop: "落とす",
    // [Auto-translated] "Inner"
    boxShadowInner: "内的",
    names: {
      // [Auto-translated] "Default"
      default: "デフォルト",
      // [Auto-translated] "Contrast"
      contrast: "対照",
      // [Auto-translated] "Borderless"
      borderless: "ボーダレス",
      // [Auto-translated] "Flat"
      flat: "平",
      // [Auto-translated] "Plain"
      plain: "平地",
      // [Auto-translated] "Soft"
      soft: "柔らかい",
      // [Auto-translated] "3D"
      threedimensional: ".3D",
      // [Auto-translated] "Monochrome"
      monochrome: "モノクロ"
    },
    colors: {
      // [Auto-translated] "Teal"
      teal: "小鴨",
      // [Auto-translated] "Blue"
      blue: "青い",
      // [Auto-translated] "Purple"
      purple: "紫",
      // [Auto-translated] "Orchid"
      orchid: "蘭",
      // [Auto-translated] "Tulip"
      tulip: "チューリップ",
      // [Auto-translated] "Brown"
      brown: "褐色",
      // [Auto-translated] "Green"
      green: "緑",
      // [Auto-translated] "Gray"
      gray: "灰色"
    }
  },
  creatortheme: {
    // [Auto-translated] "Primary"
    "--sjs-primary-background-500": "原発",
    // [Auto-translated] "Secondary"
    "--sjs-secondary-background-500": "付帯",
    // [Auto-translated] "UI elements"
    userInterfaceBaseUnit: "UI 要素",
    // [Auto-translated] "Font"
    fontScale: "フォント",
    names: {

    }
  },
  preset: {
    names: {
      // [Auto-translated] "Basic"
      basic: "基本的な",
      // [Auto-translated] "Advanced"
      advanced: "上級",
      // [Auto-translated] "Expert"
      expert: "専門家"
    },
    // [Auto-translated] "Preset applied"
    presetApplied: "プリセット適用"
  },
  // Results of survey-core/linter, shown in the JSON tab. A message key is composed as
  linter: {
    // [Auto-translated] "Line: {0}. "
    lineNumber: "ライン:{0}。", // {0} 1-based line number, prefixes an entry of the error list
    fixes: {
      "choices/dead-source": {
        // [Auto-translated] "Use the suggested name"
        setName: "提案された名前を使ってください"
      },
      "choices/duplicate": {
        // [Auto-translated] "Remove the repeated item"
        removeItem: "繰り返し表示される項目を削除してください"
      },
      "element/unknown-type": {
        // [Auto-translated] "Use the suggested type"
        setType: "推奨されたタイプを使ってください"
      },
      "expression/unknown-function": {
        // [Auto-translated] "Use the suggested function"
        renameFunction: "推奨関数を使え"
      },
      "mask/mismatch": {
        // [Auto-translated] "Use the suggested mask"
        setMaskType: "推奨されたマスクを使いましょう"
      },
      "name/duplicate": {
        // [Auto-translated] "Give the element a free name"
        renameElement: "その要素に自由な名前を付ける"
      },
      "name/reserved": {
        // [Auto-translated] "Give the element a free name"
        renameElement: "その要素に自由な名前を付ける"
      },
      "property/dead": {
        // [Auto-translated] "Remove the property"
        removeKey: "物件を撤去してください"
      },
      "property/invalid-value": {
        // [Auto-translated] "Use the nearest allowed value"
        clampToRange: "最も近い許容値を使います",
        // [Auto-translated] "Remove the property"
        removeKey: "物件を撤去してください",
        // [Auto-translated] "Use the suggested value"
        useAllowedValue: "推奨値を使ってください"
      },
      "property/not-an-array": {
        // [Auto-translated] "Turn the value into a list"
        wrapInArray: "値をリストに変換します"
      },
      "property/required": {
        // [Auto-translated] "Give the element a name"
        setName: "その元素に名前をつける"
      },
      "property/unknown": {
        // [Auto-translated] "Remove the property"
        removeKey: "物件を撤去してください",
        // [Auto-translated] "Rename the property"
        renameKey: "物件名の変更"
      },
      "reference/unknown": {
        // [Auto-translated] "Use the suggested name"
        renameReference: "提案された名前を使ってください",
        // [Auto-translated] "Use the suggested name"
        setKeyName: "提案された名前を使ってください"
      },
      "trigger/unknown-target": {
        // [Auto-translated] "Use the suggested name"
        setName: "提案された名前を使ってください"
      },
      "trigger/unknown-type": {
        // [Auto-translated] "Use the suggested type"
        setType: "推奨されたタイプを使ってください"
      },
      "validator/unknown-type": {
        // [Auto-translated] "Use the suggested type"
        setType: "推奨されたタイプを使ってください"
      }
    },
    messages: {
      "expression/syntax": {
        // [Auto-translated] "The expression \"{expression}\" cannot be parsed."
        unparsable: "「{expression}」という式は解析できません。"
      },
      "reference/unknown": {
        // [Auto-translated] "\"{name}\" is not found - no question, panel, page, calculated value, or variable with that name exists."
        notFound: "「{name}」は見つからず、その名前の質問、パネル、ページ、計算値、変数などは存在しません。",
        // [Auto-translated] "\"{segment}\" is not found in {containerType} \"{root}\" (reference: {name})."
        inContainer: "「{segment}」は{containerType}「{root}」(参照:{name})には見つかりません。",
        // [Auto-translated] "\"{segment}\" is not found in the \"{scopePrefix}\" scope (reference: {name})."
        scopedUnknown: "「{segment}」は「{scopePrefix}」スコープ(参照:{name})には含まれていません。",
        // [Auto-translated] "The keyName of \"{name}\" names \"{key}\" - \"{name}\" has no {keyNoun} with that name, so duplicate-key validation never runs."
        keyNameNotFound: "「{name}」のキー名は「{key}」と名付けられ、「{name}」にはその名前の{keyNoun}がないため、重複鍵の検証は実行されません。",
        // [Auto-translated] "\"{name}\" is not found."
        functionArgNotFound: "「{name}」は見つかりません。"
      },
      "reference/self": {
        // [Auto-translated] "The {prop} of \"{name}\" references the element itself (reference: {reference})."
        selfReference: "「{name}」の{prop}は要素自体を参照します(参照:{reference})。"
      },
      "name/duplicate": {
        // [Auto-translated] "The name \"{name}\" is duplicated."
        elementNames: "「{name}」という名前が重複しています。",
        // [Auto-translated] "The calculated value name \"{name}\" is already used by another calculated value."
        calculatedValueNames: "計算値名「{name}」はすでに別の計算値によって使われています。",
        // [Auto-translated] "The calculated value \"{name}\" shares its name with another element, so one of them shadows the other."
        calculatedValueShadowsElement: "計算された値「{name}」は別の要素と名前を共有しているため、どちらか一方がもう一方をシャドウします。"
      },
      "name/shadowing": {
        // [Auto-translated] "The {nameKindText} \"{name}\" of this {ownerText} is also the built-in survey variable {{builtIn}} - the survey answers {{name}} first, so this one is unreachable in expressions."
        builtInVariable: "この{ownerText}の{nameKindText} 「{name}」は組み込みの調査変数{{builtIn}}でもあります。調査は先に{{name}}に答えるため、この変数は式で到達できません。",
        // [Auto-translated] "The valueName \"{valueName}\" of \"{name}\" shares the value of {otherType} \"{otherName}\", which has no valueName of its own - \"{otherName}\" treats the fields \"{name}\" adds as unknown, and clearIncorrectValues() deletes them. Set its valueName to \"{valueName}\" too."
        valueNameShadowsElement: "「{name}」のvalueName「{valueName}」は{otherType}「{otherName}」の値を共有しており、後者は独自のvalueNameを持ちません。「{otherName}」は「{name}」が「{name}」を追加したフィールドを未知と扱い、clearIncorrectValues()がそれらを削除します。値Nameも「{valueName}」に設定してください。",
        // [Auto-translated] "The row \"{key}\" of matrixdropdown \"{otherName}\" is also {sharedKeyText} \"{name}\" sharing its value - a cell object and a single value cannot both live under one key; the runtime keeps one and deletes the other."
        dropdownRowConflict: "matrixドロップダウン「{otherName}」の行「{key}」は{sharedKeyText}と「{name}」でもあり、同じ値を共有しています。セルオブジェクトと単一の値は同時に1つのキーの下に存在することはできません。ランタイムは一方を保持し、もう一方を削除します。",
        // [Auto-translated] "The {type} \"{name}\" shares the data key \"{dataKey}\" with {otherType} \"{otherName}\" - it keeps {shapeText} there, while \"{otherName}\" keeps {otherShapeText}; one cannot hold the other's value, so clearIncorrectValues() deletes it."
        valueShapeConflict: "{type} 「{name}」は{otherType} \"{otherName}}とデータキー「{dataKey}」を共有し、{shapeText}を保持し、「{otherName}」は{otherShapeText}を保持します。一方がもう一方の値を保持できないため、clearIncorrectValues() は削除します。",
        // [Auto-translated] "The data key \"{dataName}\" is also the comment key of \"{base}\" (its data key plus \"{suffix}\") - one write silently overwrites the other."
        commentKeyCollision: "データキー「{dataName}」は「{base}」のコメントキーでもあり(そのデータキーと「{suffix}」)、一方の書き込みはもう一方を無言で上書きします。",
        // [Auto-translated] "The data key \"{dataName}\" is also the totals key of \"{base}\" (its data key plus \"{suffix}\") - one write silently overwrites the other."
        totalKeyCollision: "データキー「{dataName}」は「{base}」(そのデータキーと「{suffix}」)の合計キーでもあり、書き込みが静かに上書きされます。",
        // [Auto-translated] "The {trigger} trigger sets the variable \"{name}\", which is also the data key of question \"{questionName}\" - the variable answers {{name}} from then on, not the question."
        variableShadowsQuestion: "{trigger}トリガーは変数「{name}」を設定します。これは質問「{questionName}」のデータキーでもあります。以降は変数が質問ではなく{{name}}に答えます。"
      },
      "name/reserved": {
        // [Auto-translated] "The name \"{name}\" is reserved - a member of Object.prototype."
        questionName: "「{name}」という名前はObject.prototypeのメンバーとして予約されています。",
        // [Auto-translated] "The valueName \"{valueName}\" of \"{name}\" is reserved - a member of Object.prototype."
        valueName: "「{name}」のvalueName「{valueName}」はObject.prototypeのメンバーとして予約されています。",
        // [Auto-translated] "The column \"{name}\" of \"{matrixName}\" is reserved - a member of Object.prototype."
        columnName: "「{matrixName}」の「{name}」列はObject.prototypeのメンバーとして予約されています。",
        // [Auto-translated] "The item \"{name}\" of \"{questionName}\" is reserved - a member of Object.prototype."
        itemName: "「{questionName}」の項目「{name}」はObject.prototypeのメンバーとして予約されています。",
        // [Auto-translated] "The row \"{rowValue}\" of \"{name}\" is reserved - a member of Object.prototype."
        rowValue: "「{name}」の「{rowValue}」行はObject.prototypeのメンバーとして予約されています。",
        // [Auto-translated] "The calculated value \"{name}\" is reserved - a member of Object.prototype."
        calculatedValueName: "計算された値「{name}」はObject.prototypeのメンバーとして予約されています。"
      },
      "element/unknown-type": {
        // [Auto-translated] "\"{name}\" has an unknown type \"{type}\"."
        unknownType: "「{name}」は未知の型「{type}」を持っています。",
        // [Auto-translated] "\"{name}\" has no type - an element without a type is dropped."
        missingType: "「{name}」には型がありません。型のない要素は省略されます。"
      },
      "property/unknown": {
        // [Auto-translated] "\"{key}\" is not a property of {ownerText} ({className})."
        unknownProperty: "「{key}」は{ownerText}({className})のプロパティではありません。"
      },
      "property/dead": {
        // [Auto-translated] "\"{key}\" of {ownerText} is not serializable - it takes effect on load, and is dropped from the JSON whenever the survey is saved again."
        notSerializable: "{ownerText}の「{key}」はシリアライズできず、読み込み時に有効となり、アンケートが再度保存されるたびにJSONから削除されます。",
        // [Auto-translated] "\"{key}\" and \"{aliasKey}\" of {ownerText} are two names of one property - the run time applies them in the order the JSON writes them, so \"{winner}\" wins."
        aliasDuplicate: "{ownerText}の「{key}」と「{aliasKey}」は1つのプロパティの名前であり、実行時間はJSONが書く順に適用されるため、「{winner}」が勝ちます。",
        // [Auto-translated] "\"{key}\" is set on \"{name}\", but inputType \"{inputType}\" has no bounds - the run time ignores it."
        inertMinMax: "「{key}」は「{name}」に設定されていますが、inputType「{inputType}」には境界がなく、実行時間上は無視されます。"
      },
      "property/invalid-value": {
        // [Auto-translated] "The {key} of {ownerText} is {valueText} - not one of the allowed values ({allowedText})."
        notInChoices: "{ownerText}の{key}は{valueText}であり、許可されている値({allowedText})の一つではありません。",
        // [Auto-translated] "The {key} of {ownerText} is {value}, outside its allowed range {rangeText}."
        outOfRange: "{ownerText}の{key}は{value}であり、許容範囲の{rangeText}を超えています。",
        // [Auto-translated] "The valueName \"{valueName}\" of \"{name}\" contains a \".\" - expressions read {{valueName}} as a path into \"{rootKey}\", so the data key itself can never be addressed."
        valueNameDotted: "「{name}」のvalueName「{valueName}」には「.」が含まれています。- 式は{{valueName}}を「{rootKey}」へのパスとして読み取るため、データキー自体はアドレスを付けられません。"
      },
      "property/required": {
        // [Auto-translated] "{ownerText} has no \"{key}\" - the property is required for a {className}."
        missing: "{ownerText}には「{key}」はなく、{className}にはこのプロパティが必要です。",
        // [Auto-translated] "The name of the {className} is {valueText}, not a string - the survey cannot load it."
        notAString: "{className} の名前は文字列ではなく {valueText} です。調査では読み込めません。"
      },
      "property/not-an-array": {
        // [Auto-translated] "The \"{key}\" of {ownerText} is not an array - the property holds a list, and the run time wraps the value into a one-item array."
        notAnArray: "{ownerText}の「{key}」は配列ではありません。プロパティはリストを保持し、実行時はその値を1項目配列にラップします。"
      },
      "variable/collision": {
        // [Auto-translated] "The variable definition declares \"{variable}\", which is also the data key of question \"{name}\" - setting the variable deletes the answer stored under that key, and {{name}} answers the host value from then on."
        questionShadowed: "変数定義は「{variable}」を宣言し、これは質問「{name}」のデータキーでもあります。変数を設定するとそのキーで保存された回答が削除され、{{name}}はそれ以降ホスト値に答えます。",
        // [Auto-translated] "The variable definition declares \"{variable}\", which is also the name of calculated value \"{name}\" - both write the same slot, and whichever runs last wins."
        calculatedValueShadowed: "変数定義は「{variable}」と宣言し、これは計算された値「{name}」の名前でもあります。両者は同じスロットを書き、最後に出した方が勝ちです。"
      },
      "variable/preset": {
        // [Auto-translated] "variablePresets.definition is not a survey JSON object, so no variable is declared and no preset value can be checked."
        definitionNotAnObject: "variablePresets.definitionはSurvey JSONオブジェクトではないため、変数は宣言されず、プリセット値もチェックできません。",
        // [Auto-translated] "variablePresets.presets is not an array, so no preset is declared."
        presetsNotAnArray: "variablePresets.presets は配列ではないため、プリセットは宣言されません。",
        // [Auto-translated] "Preset #{index} is not an object."
        presetNotAnObject: "プリセット #{index} はオブジェクトではありません。",
        // [Auto-translated] "Preset #{index} has no name, so nothing can reference it."
        presetNameMissing: "プリセット #{index} には名前がないため、何も参照できません。",
        // [Auto-translated] "Preset \"{preset}\" carries no variables object, so it sets nothing."
        presetVariablesNotAnObject: "プリセット「{preset}」は変数オブジェクトを持たないため、何も設定しません。",
        // [Auto-translated] "Preset \"{preset}\" is declared twice - a lookup by that name answers with the first one."
        duplicateName: "プリセット「{preset}」は2回宣言され、その名前で検索すると最初の回答が得られます。",
        // [Auto-translated] "Preset \"{preset}\" sets \"{variable}\", which the variable definition does not declare."
        unknownVariable: "プリセット「{preset}」は「{variable}」を設定しますが、変数定義はこれを宣言しません。",
        // [Auto-translated] "Preset \"{preset}\" sets \"{variable}\" to a value the variable definition rejects: {errors}"
        invalidValue: "プリセット「{preset}」は「{variable}」を変数定義が拒否する値にします:{errors}"
      },
      "expression/unknown-function": {
        // [Auto-translated] "The function \"{functionName}\" is not registered."
        notRegistered: "「{functionName}」という関数は登録されていません。"
      },
      "cycle/calculated-value": {
        // [Auto-translated] "The calculated value \"{names}\" references itself in its own expression."
        self: "計算された値「{names}」は、自身の式で自分自身を参照します。",
        // [Auto-translated] "Calculated values {names} depend on each other."
        loop: "計算された値{names}は互いに依存します。"
      },
      "cycle/trigger": {
        // [Auto-translated] "The trigger reacts to the value it sets itself (\"{setToName}\")."
        self: "トリガーは自ら設定した値(「{setToName}」)に反応します。",
        // [Auto-translated] "Triggers form a loop through the values they set: {setRoots}."
        loop: "トリガーは設定した値({setRoots})をループします。"
      },
      "cycle/value-write": {
        // [Auto-translated] "The {label} computes the value it writes from that value itself - each run starts from the previous result, so the value depends on how many times it runs."
        self: "{label} はその値から書き込む値を計算します。各実行は前回の結果から始まるため、値は実行回数に応じて決まります。",
        // [Auto-translated] "The {label} only copies the value it writes, so it never sets a value."
        copiesItself: "{label} は自分が書き込んだ値だけをコピーするため、値を設定することはありません。",
        // [Auto-translated] "Values are written in a loop: {chain}. Each write reruns the expressions that read it, so the final values depend on the order the questions are answered in."
        loop: "値はループ形式で書き込まれます:{chain}。各書き込みは読み取った式を繰り返し実行するため、最終的な値は質問の回答順に依存します。"
      },
      "expression/unknown-choice": {
        // [Auto-translated] "The condition compares \"{name}\" to {values} - not among its choices. Available: {available}."
        notAmongChoices: "この条件は「{name}」と{values}を比較しますが、選択肢には含まれていません。利用可能:{available}。",
        // [Auto-translated] "The condition compares \"{name}\" to {values} - no choice value contains it. Available: {available}."
        noChoiceContains: "この条件は「{name}」と{values}を比較します。選択値にはこの名前が含まれていません。利用可能:{available}。"
      },
      "expression/type-mismatch": {
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" ({questionType}) has no value to compare."
        "no-value": "条件は「{operator}」を「{name}」に適用します:「{recordName}」({questionType})は比較できる値を持ちません。",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" holds {valueShapeText} - ordering and arithmetic operators do not apply to it."
        "non-scalar": "条件は「{operator}」を「{name}」に適用します:「{recordName}」は{valueShapeText}を保持します。順序や算術演算子は適用されません。",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is a boolean question - ordering operators do not apply to it."
        "boolean-ordering": "条件は「{operator}」を「{name}」に適用します:「{recordName}」はブール問題であり、順序演算子は適用されません。",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is a text question - its value is a string, so numeric comparison relies on implicit conversion."
        "text-ordering": "条件は「{operator}」を「{name}」に適用します。「{recordName}」はテキスト質問であり、その値は文字列であるため、数値比較は暗黙の変換に依存します。",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" holds a date string - comparing it to the number {constValue} cannot hold."
        "date-vs-number": "この条件は「{operator}」を「{name}」に適用します:「{recordName}」は日付文字列を保持しており、{constValue}と比較することはできません。",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is numeric - comparing it to the string \"{constValue}\" cannot hold."
        "number-vs-string": "条件は「{operator}」を「{name}」に適用します:「{recordName}」は数値であり、「{constValue}」という文字列と比較することはできません。",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" holds an array of selected values, so \"=\" compares the whole array."
        "array-vs-scalar": "条件は「{operator}」を「{name}」に適用します:「{recordName}」は選択した値の配列を保持するため、「=」は配列全体を比較します。",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is a boolean question - comparing it to {constValue} cannot hold."
        "boolean-vs-const": "条件は「{operator}」を「{name}」に適用します:「{recordName}」はブール問題であり、{constValue}と比較することは成り立ちません。"
      },
      "expression/contradiction": {
        // [Auto-translated] "The {prop} \"{expression}\" is always false, so \"{name}\" is never shown."
        alwaysFalse: "{prop} 「{expression}」は常に偽であるため、「{name}」は表示されません。",
        // [Auto-translated] "The {prop} \"{expression}\" never holds, because {facts}."
        alwaysFalseViaConstants: "{prop} 「{expression}」は成り立ちません。なぜなら {facts} だからです。",
        // [Auto-translated] "The {prop} \"{expression}\" never holds - no allowed value satisfies it: {facts}."
        outOfRange: "{prop} 「{expression}」は決して成り立たず、許される値が満たさない:{facts}。",
        // [Auto-translated] "The {prop} \"{expression}\" contradicts itself: {facts}."
        unsatisfiable: "{prop} 「{expression}」は矛盾しています:{facts}。"
      },
      "expression/meaningless-condition": {
        // [Auto-translated] "The {prop} \"{expression}\" is always true, so it decides nothing."
        alwaysTrue: "{prop} 「{expression}」は常に真なので、何も決定しません。",
        // [Auto-translated] "The {prop} \"{expression}\" is arithmetic, not a comparison, so it never gives a yes or no."
        notABoolean: "{prop} 「{expression}」は算術であり比較ではないため、イエスかノーを出すことはありません。",
        // [Auto-translated] "Part of the {prop} \"{expression}\" has a result that is known upfront."
        meaninglessFragment: "{prop} 「{expression}」の一部は、事前に知られている結果を持っています。",
        // [Auto-translated] "The {prop} \"{expression}\" always holds, because {facts} - it decides nothing."
        alwaysTrueViaConstants: "{prop} 「{expression}」は常に成り立つ。なぜなら{facts}は何も決定しないからだ。"
      },
      "expression/no-reference": {
        // [Auto-translated] "The {prop} \"{expression}\" does not read any question or variable."
        noReference: "{prop} 「{expression}」は質問や変数を読み取っていません。"
      },
      "value/not-a-choice": {
        // [Auto-translated] "The default value of \"{name}\" is {valuesText}, which it can never hold. Allowed: {availableText}."
        defaultValue: "「{name}」のデフォルト値は{valuesText}であり、保持することはできません。許可:{availableText}。",
        // [Auto-translated] "The correct answer of \"{name}\" is {valuesText}, which it can never hold. Allowed: {availableText}."
        correctAnswer: "「{name}」の正解は{valuesText}で、保持することはできません。許可:{availableText}。",
        // [Auto-translated] "The trigger sets \"{name}\" to {valuesText}, which it can never hold. Allowed: {availableText}."
        triggerSetValue: "トリガーは「{name}」を{valuesText}に設定し、この値を保持することはできません。許可:{availableText}。",
        // [Auto-translated] "The default row value sets \"{name}\" to {valuesText}, which it can never hold. Allowed: {availableText}."
        defaultRowValue: "デフォルトの行値は「{name}」を{valuesText}に設定し、保持することはできません。許可:{availableText}。",
        // [Auto-translated] "The default panel value sets \"{name}\" to {valuesText}, which it can never hold. Allowed: {availableText}."
        defaultPanelValue: "デフォルトのパネル値は「{name}」を{valuesText}に設定し、これを保持することはできません。許可:{availableText}。",
        // [Auto-translated] "The {prop} of \"{name}\" names \"{key}\" - no such row. Available: {availableText}."
        unknownRowKey: "「{name}」の{prop}は「{key}」と名付けていますが、そのような行は存在しません。利用可能:{availableText}。",
        // [Auto-translated] "The {prop} of \"{name}\" names \"{key}\" - no such column. Available: {availableText}."
        unknownColumnKey: "「{name}」の{prop}は「{key}」と名付けており、そのような列は存在しません。利用可能:{availableText}。",
        // [Auto-translated] "The {prop} of \"{name}\" names \"{key}\" - no such template question. Available: {availableText}."
        unknownQuestionKey: "「{name}」の{prop}は「{key}」と名付けていますが、そのようなテンプレート質問はありません。利用可能:{availableText}。",
        // [Auto-translated] "The copyvalue trigger copies \"{fromName}\" into \"{setToName}\", but \"{fromName}\" holds {sourceShapeText} and \"{setToName}\" holds {targetShapeText}."
        copyValueShape: "copyvalueトリガーは「{fromName}」を「{setToName}」にコピーしますが、「{fromName}」は{sourceShapeText}を保持し、「{setToName}」は{targetShapeText}を保持します。",
        // [Auto-translated] "The copyvalue trigger copies \"{fromName}\" into \"{setToName}\", but no value of \"{fromName}\" is among the values \"{setToName}\" can hold. Allowed: {availableText}."
        copyValueNoOverlap: "copyvalueトリガーは「{fromName}」を「{setToName}」にコピーしますが、「{fromName}」の値は「{setToName}」を保持できる値には含まれていません。許可:{availableText}。"
      },
      "choices/dead-source": {
        // [Auto-translated] "\"{name}\" copies its choices from \"{source}\", but no question with that name exists."
        missing: "「{name}」は「{source}」から選択をコピーしていますが、その名前に疑問はありません。",
        // [Auto-translated] "\"{name}\" copies its choices from itself."
        self: "「{name}」は自分自身の選択をコピーします。",
        // [Auto-translated] "\"{name}\" copies its choices from \"{source}\" ({sourceType}), which provides neither choices nor an array of values."
        "not-a-source": "「{name}」は「{source}」から選択をコピーしますが、後者は選択肢も値の配列も提供しません。",
        // [Auto-translated] "\"{name}\" reads {prop} \"{field}\" from \"{source}\", but {sourceType} \"{source}\" has no such {fieldNoun}."
        "missing-field": "「{name}」は「{source}」から{prop} 「{field}」と読み取られますが、{sourceType} 「{source}」にはそのような{fieldNoun}はありません。"
      },
      "choices/duplicate": {
        // [Auto-translated] "Another item of the {prop} of \"{name}\" already has the value {valueText} - the run time keeps both items."
        duplicateValue: "「{name}」の{prop}の別の項目はすでに{valueText}の値を持ち、実行時間は両方の項目を保持します。",
        // [Auto-translated] "The choices of \"{name}\" contain {valueText} while {toggleProp} is on - it collides with the built-in {specialItemText} item."
        specialItemCollision: "「{name}」の選択肢には{valueText}が含まれ、{toggleProp}がオンになっている間に組み込みの{specialItemText}アイテムと衝突します。"
      },
      "trigger/unknown-target": {
        // [Auto-translated] "The {trigger} trigger targets page \"{name}\", which does not exist."
        pageNotFound: "{trigger} トリガーは存在しない「{name}」ページをターゲットにします。",
        // [Auto-translated] "The {trigger} trigger targets \"{name}\", but {containerType} \"{root}\" has no {segmentNoun} \"{segment}\"."
        segmentNotFound: "{trigger} トリガーは「{name}」をターゲットにしますが、{containerType} 「{root}」には {segmentNoun} 「{segment}」がありません。",
        // [Auto-translated] "The {trigger} trigger {verb} \"{name}\", but no {kindText} with that name exists."
        rootNotFound: "{trigger}は動詞「{name}」をトリガーしますが、その名前の{kindText}は存在しません。"
      },
      "trigger/unknown-type": {
        // [Auto-translated] "The trigger type \"{type}\" is not known."
        unknownType: "トリガータイプ「{type}」は不明です。",
        // [Auto-translated] "The trigger has no type."
        noType: "トリガーにはタイプがありません。"
      },
      "validator/unknown-type": {
        // [Auto-translated] "The validator type \"{type}\" of \"{name}\" is not known."
        unknownType: "「{name}」のバリデータ型「{type}」は不明です。",
        // [Auto-translated] "A validator of \"{name}\" has no type."
        noType: "「{name}」のバリデータには型がありません。"
      },
      "validator/dead": {
        // [Auto-translated] "The {validatorType} validator of \"{name}\" {effectText}: {causeText} ({questionType})."
        wrongValueShape: "{validatorType} の「{name}」{effectText}: {causeText} ({questionType}) の検証子です。",
        // [Auto-translated] "The {validatorType} validator of \"{name}\" requires at least {min} and at most {max} - no answer satisfies it."
        minAboveMax: "「{name}」の{validatorType}検証器は最低でも{min}、最大{max}を必要としますが、どの答えも満たしません。",
        // [Auto-translated] "The answercount validator of \"{name}\" requires at least {minCount} answers, above the {selectable} choices that can be selected together."
        minCountAboveChoices: "「{name}」のanswercount検証器は、{selectable}の選択肢を一緒に選ぶよりも、少なくとも{minCount}の回答を必要とします。",
        // [Auto-translated] "The regex validator of \"{name}\" has a pattern the engine rejects: {error}."
        invalidRegex: "「{name}」の正則表現検証器には、エンジンが拒否するパターンがあります:{error}。",
        // [Auto-translated] "The expression validator of \"{name}\" has no expression, so it always passes."
        emptyExpression: "「{name}」の式バリデータには式がないため、常にパスされます。"
      },
      "element/count-contradiction": {
        // [Auto-translated] "The {minProp} of \"{name}\" is {min}, above its {maxProp} of {max} - the run time silently adjusts one of them."
        minAboveMax: "「{name}」の{minProp}は{min}であり、{max}の{maxProp}よりも上にあります。実行時間は静かに一方を調整します。",
        // [Auto-translated] "The {countProp} of \"{name}\" is {count}, {direction} its {boundProp} of {bound} - the run time clamps it."
        countOutOfBounds: "「{name}」の{countProp}は{count}、{direction}は{bound}の{boundProp}です。実行時間がそれを固定しています。",
        // [Auto-translated] "The {stepProp} of \"{name}\" is {step}, but the range it steps through ({minProp}..{maxProp}) spans only {range} - the run time clamps it."
        stepAboveRange: "「{name}」の{stepProp}は{step}ですが、その通過範囲({minProp}..{maxProp})は{range}だけを広げます - 実行時間がそれを制限します。",
        // [Auto-translated] "The minSelectedChoices of \"{name}\" is {min}, above the {selectable} choices that can be selected together - the question can never be answered."
        minAboveChoicesCount: "「{name}」のminSelectedChoicesは{min}であり、{selectable}の選択肢の上にあります。この質問は決して答えられません。"
      },
      "element/never-visible": {
        // [Auto-translated] "\"{name}\" can never become visible: its visibleIf reads {reads}, which {deadClause}, so the condition never holds."
        dependsOnDeadValue: "「{name}」は決して可視化されません。its visibleIfは{reads}と読み、{deadClause}なので、この条件は成り立ちません。"
      },
      "mask/mismatch": {
        // [Auto-translated] "The maskType \"{maskType}\" of \"{name}\" is not a known mask - the run time falls back to no mask at all."
        unknownMaskType: "「{name}」のmaskType「{maskType}」は既知のマスクではなく、実行時間はマスクなしに戻されます。",
        // [Auto-translated] "The maskSettings of \"{name}\" set \"{key}\", which is not a property of the \"{maskType}\" mask - the run time drops it silently."
        unknownSettingsKey: "「{name}」のmaskSettingsは「{key}」を設定しますが、これは「{maskType}」マスクのプロパティではありません。実行時間上は静かにドロップします。",
        // [Auto-translated] "The maskSettings of \"{name}\" are set without a maskType - the run time keeps only \"saveMaskedValue\" and drops the rest."
        settingsWithoutMask: "「{name}」のmaskSettingsはmaskTypeなしで設定されており、実行時間は「saveMaskedValue」のみを保持し、残りは削除されます。",
        // [Auto-translated] "The {maskType} mask of \"{name}\" applies to no input: inputType \"{inputType}\" is masked only for text and tel."
        maskInertForInputType: "「{name}」の{maskType}マスクは入力なしに適用されます:inputType「{inputType}」はテキストとtelのみにマスクされます。",
        // [Auto-translated] "The datetime mask of \"{name}\" sets min/max without a pattern - the bounds apply to the pattern's date parts, so without one they do nothing."
        minMaxWithoutPattern: "「{name}」のdatetimeマスクはパターンなしで最小/最大値を設定します。境界はパターンの日付部分に適用されるため、パターンがなければ何もしません。",
        // [Auto-translated] "The {maskType} mask of \"{name}\" allows at least {min} and at most {max} - no value satisfies it."
        minAboveMax: "「{name}」の{maskType}マスクは少なくとも{min}、最大{max}までを許容します。どの値も満たしません。"
      },
      "page/empty": {
        // [Auto-translated] "The dynamic panel \"{name}\" has an empty template - its panels have nothing to render."
        emptyTemplate: "動的パネル「{name}」はテンプレートが空で、そのパネルにはレンダリングするものがありません。",
        // [Auto-translated] "The {kindText} \"{name}\" has no elements."
        noElements: "{kindText} 「{name}」には要素がありません。",
        // [Auto-translated] "The {kindText} \"{name}\" has no elements that can ever render - every element is hidden, guarded by a condition that never holds, or empty."
        noRenderableElements: "{kindText} 「{name}」にはレンダリング可能な要素は一切なく、すべての要素は隠されており、成り立たない条件、つまり空の条件で守られています。",
        // [Auto-translated] "The detail elements of \"{name}\" are never shown: its detailPanelMode is \"none\", which is the default."
        detailElementsHidden: "「{name}」の詳細要素は表示されません。そのdetailPanelModeはデフォルトで「none」です。"
      }
    },
    // Clauses appended to a base message, in this order
    suffixes: {
      // [Auto-translated] "Position: {0}."
      atPosition: "ポジション:{0}。", // {0} character offset
      // [Auto-translated] "It was built from the legacy name, operator and value properties of the trigger."
      fromLegacyTrigger: "これはトリガーのレガシー名、演算子、値プロパティから構築されました。",
      // [Auto-translated] "Inside: {0}."
      inScope: "内部:{0}。", // {0} name of the namespace
      // [Auto-translated] "Did you mean \"{0}\"?"
      didYouMean: "「{0}」のこと?",
      // [Auto-translated] "If it is a custom component, pass its definition to the linter to enable full analysis."
      customComponentHint: "カスタムコンポーネントの場合は、その定義をリンターに渡して完全な解析を可能にします。",
      // [Auto-translated] "Register the function before linting, or list it in the linter options."
      registerFunctionHint: "リントする前に関数を登録するか、リンターオプションにリストアップしてください。",
      // [Auto-translated] "A misspelled type is silently dropped at run time, and a custom trigger is not covered by the target and cycle checks."
      triggerTypeDroppedHint: "誤字のタイプは実行時に静かに削除され、カスタムトリガーはターゲットとサイクル判定でカバーされません。",
      // [Auto-translated] "If it is a variable set at run time, list it in the linter options."
      knownVariablesHint: "実行時に変数が設定されている場合は、linterオプションにリストアップしてください。",
      // [Auto-translated] "The loop may be unreachable if the trigger conditions never hold together - verify the expressions."
      loopMayBeUnreachable: "トリガー条件がうまく機能しない場合、ループに到達できない場合があります。式を確認しましょう。",
      // [Auto-translated] "A defaultValueExpression applies only until its question is answered."
      defaultValueExpressionNote: "defaultValueExpressionは、その質問に答えられるまでのみ適用されます。",
      // [Auto-translated] "In expression: {0}"
      inExpression: "表現:{0}", // {0} the expression the defect was found in
      // [Auto-translated] "Referenced in bindings."
      inBindings: "綴じ文で言及されています。",
      // [Auto-translated] "Referenced in the choicesByUrl {0}."
      inChoicesByUrl: "choicesByUrl {0}で参照されています。", // {0} the url or the path property
      // [Auto-translated] "Referenced in the \"{0}\" text."
      inText: "「{0}」テキストで言及されています。", // {0} the localizable property the text belongs to
      // [Auto-translated] "{0}() reads that name from every entry of {1} \"{2}\"."
      functionArgInContainer: "{0}()は「{2}」の項目からその名前{1}読み取られます。",
      // [Auto-translated] "The {0}() argument names no question, panel or page."
      functionArgStandalone: "{0}()の議論では、質問、パネル、ページの名前は一切ありません。",
      // [Auto-translated] "The deserializer drops a key it does not know."
      deserializerDropsKey: "デシリアライザーは知らないキーを落とします。",
      // [Auto-translated] "The deserializer drops a validator it cannot resolve, so nothing validates."
      validatorDroppedHint: "デシリアライザーは解決できないバリデーターをドロップするため、何も検証されません。",
      // [Auto-translated] "The inputType is \"{0}\"."
      validatorInputType: "inputTypeは「{0}」です。",
      // [Auto-translated] "It is the data key of \"{0}\"."
      dataKeyOwner: "これは「{0}」のデータキーです。" // {0} the element that answers under it
    },
    // The facts a contradiction rests on. {ref} is a reference as an expression writes it,
    facts: {
      // [Auto-translated] ", "
      separator: ",",
      // [Auto-translated] " and "
      and: "および",
      // [Auto-translated] "{ref} is always {value}"
      constant: "{ref} は常に {value} です。",
      // [Auto-translated] "{ref} is {bounds}"
      range: "{ref} は {bounds} です",
      // [Auto-translated] "at least {0}"
      atLeast: "少なくとも{0}",
      // [Auto-translated] "at most {0}"
      atMost: "せいぜい{0}",
      conflict: {
        // [Auto-translated] "{ref} cannot be both {values}"
        equalValues: "{ref} は両方の {value} であってはなりません",
        // [Auto-translated] "{ref} cannot be {value} and not be it"
        equalAndNotEqual: "{ref} は {value} でありながら it でないはずがない",
        // [Auto-translated] "{ref} cannot be empty and be {value}"
        emptyAndValue: "{ref} は空で {value} ではありえません",
        // [Auto-translated] "{ref} cannot be empty and not empty"
        emptyAndNotEmpty: "{ref} は空でありながら空でない",
        // [Auto-translated] "{ref} cannot be above {min} and below {max}"
        impossibleBounds: "{ref}は{min}を上回って{max}より小さいことはできません。",
        // [Auto-translated] "{ref} is asked to be one of no value at all"
        emptySet: "{ref} は全く価値のないものであることを求められます"
      }
    },
    // Scope hints of reference/unknown. {0} is the expression variable the hint is about.
    hints: {
      // [Auto-translated] "\"{0}.\" references are only available inside a matrix cell or a matrix detail panel."
      rowScopePrefix: "「{0}.」の参照は、マトリックスセルまたはマトリックスの詳細パネル内でのみ利用可能です。",
      // [Auto-translated] "\"{0}\" is only available inside a matrix cell or a matrix detail panel."
      rowScopeStandalone: "「{0}」はマトリックスセルまたはマトリックスの詳細パネルの中でのみ利用可能です。",
      // [Auto-translated] "\"{0}.\" references are only available inside a dynamic panel or a panel container."
      panelScopePrefix: "「{0}.」参照は動的パネル内またはパネルコンテナ内でのみ利用可能です。",
      // [Auto-translated] "\"{0}.\" references are only available inside a dynamic panel."
      panelSiblingPrefix: "「{0}」の参照は動的パネル内でのみ利用可能です。",
      // [Auto-translated] "\"{0}\" is only available inside a dynamic panel."
      panelStandalone: "「{0}」は動的パネル内でのみ利用可能です。",
      // [Auto-translated] "\"{0}\" is only available inside choice, row and column conditions."
      itemScope: "「{0}」は選択肢、行、列の条件の内側のみ利用可能です。",
      // [Auto-translated] "\"{0}.\" references are only available inside a composite question."
      compositeScopePrefix: "「{0}.」の参照は、複合質問の中でのみ利用可能です。",
      // [Auto-translated] "\"{0}\" is not available inside an inArray filter, which runs against the item and then the survey."
      inArrayFilterScope: "「{0}」はinArrayフィルター内では利用できず、アイテムとアンケートの両方で処理されます。",
      // [Auto-translated] "\"{0}\" is a column of this matrix - reference it with the row prefix."
      matrixColumn: "「{0}」はこの行列の一列であり、行プレフィックスで参照してください。",
      // [Auto-translated] "\"{0}\" is a question of this dynamic panel - reference it with the panel prefix."
      panelQuestion: "「{0}」はこの動的パネルの問題で、パネルプレフィックスで参照します。"
    },
    // Prose the linter reports as a "suggestion" instead of an identifier
    suggestions: {
      // [Auto-translated] "Set inputType: \"number\" on \"{0}\" if it collects numbers."
      setNumberInputType: "数値を集める場合は「{0}」にinputType: \"number\"を設定してください。",
      // [Auto-translated] "Use \"contains\" or \"anyof\" for multi-select values."
      useContainsOrAnyof: "マルチセレクトの値は「contains」や「anyof」を使ってください。"
    },
    // Terms the linter splices into a message as a raw code identifier
    terms: {
      containerKind: {
        // [Auto-translated] "page"
        page: "ページ",
        // [Auto-translated] "panel"
        panel: "パネル"
      },
      // which of the three name properties shadows a built-in variable
      nameKind: {
        // [Auto-translated] "name"
        name: "名称",
        // [Auto-translated] "valueName"
        valueName: "valueName(価値名)",
        // [Auto-translated] "name"
        calculatedValue: "名称"
      },
      // the owner of a shadowed name, when the finding carries no element type
      nameOwner: {
        // [Auto-translated] "calculated value"
        calculatedValue: "計算価値",
        // [Auto-translated] "element"
        default: "要素"
      },
      // the owner of a property, when the JSON gives it no name of its own
      owner: {
        // [Auto-translated] "the survey"
        survey: "調査",
        // [Auto-translated] "the {0}"
        className: "{0}"
      },
      specialItem: {
        // [Auto-translated] "Other"
        other: "その他",
        // [Auto-translated] "None"
        none: "全くありません",
        // [Auto-translated] "Refuse to answer"
        refuse: "答えるのを拒否してください",
        // [Auto-translated] "Don't know"
        dontknow: "わからない"
      },
      deadValidatorEffect: {
        // [Auto-translated] "never fires"
        neverFires: "決して発射しない",
        // [Auto-translated] "rejects every answer"
        rejectsEveryAnswer: "すべての答えを拒否する",
        // [Auto-translated] "cannot validate"
        default: "検証できません"
      },
      // what the answer's shape does to the validator
      deadValidatorCause: {
        // [Auto-translated] "the question holds no answer to validate"
        noAnswer: "この問いには検証する答えはありません",
        // [Auto-translated] "a length is read off a text value, and this answer has none"
        textLength: "テキスト値から長さを読み取るが、この回答には長さは含まれていない",
        // [Auto-translated] "the answer is not a number and never can be"
        notANumber: "答えは数字ではなく、決して数字になり得ません",
        // [Auto-translated] "a number never matches an e-mail address"
        numberVsEmail: "番号がメールアドレスと一致することは決してありません",
        // [Auto-translated] "the answer is not a list of values"
        notAList: "答えは価値観のリストではありません",
        // [Auto-translated] "the answer is not a value it can check"
        default: "答えは検証できる値ではありません"
      },
      valueShape: {
        // [Auto-translated] "an array"
        array: "配列",
        // [Auto-translated] "an object"
        object: "物体"
      },
      dropdownRowSharer: {
        // [Auto-translated] "a row of matrix"
        matrix: "行列",
        // [Auto-translated] "an item of multipletext"
        multipletext: "マルチテキストの項目",
        // [Auto-translated] "a row or item of a question"
        default: "質問の行や項目"
      },
      sharedValueShape: {
        // [Auto-translated] "an array of objects"
        records: "オブジェクトの配列",
        // [Auto-translated] "an object"
        object: "物体",
        // [Auto-translated] "a plain value"
        plain: "単純な値",
        // [Auto-translated] "a value"
        default: "値"
      },
      // the shapes the two ends of a copyvalue trigger hold
      copyShape: {
        // [Auto-translated] "an array of selected values"
        array: "選択された値の配列",
        // [Auto-translated] "a single value"
        scalar: "単一の値",
        // [Auto-translated] "a value"
        default: "値"
      },
      // whether a row/panel count falls below its minimum or above its maximum
      countDirection: {
        // [Auto-translated] "below"
        below: "下記",
        // [Auto-translated] "above"
        above: "上"
      },
      // the verb of element/never-visible, by the number of questions the condition reads
      deadValueClause: {
        // [Auto-translated] "is never visible and never receives a value"
        one: "は決して見えず、値も得られません",
        // [Auto-translated] "are never visible and never receive a value"
        many: "決して見えず、価値も決して受け取らない"
      },
      targetKind: {
        // [Auto-translated] "question"
        question: "質問",
        // [Auto-translated] "question or variable"
        questionvalue: "質問か変数か",
        // [Auto-translated] "page"
        page: "ページ"
      },
      triggerVerb: {
        // [Auto-translated] "reads"
        fromName: "読む",
        // [Auto-translated] "navigates to"
        gotoName: "ナビゲート",
        // [Auto-translated] "sets"
        default: "集合"
      },
      // no "operator" table on purpose: an operator stays the identifier the JSON spells,
      sourceField: {
        // [Auto-translated] "template question"
        paneldynamic: "テンプレートに関する質問",
        // [Auto-translated] "column"
        default: "柱"
      },
      // the noun for the container level an unknown trigger-target segment belongs to
      segmentNoun: {
        // [Auto-translated] "template question"
        paneldynamic: "テンプレートに関する質問",
        // [Auto-translated] "column"
        matrixdynamic: "柱",
        // [Auto-translated] "item"
        multipletext: "アイテム",
        // [Auto-translated] "row"
        matrix: "ロウ",
        // [Auto-translated] "row"
        matrixdropdownRow: "ロウ",
        // [Auto-translated] "column"
        matrixdropdownColumn: "柱",
        // [Auto-translated] "field"
        default: "フィールド"
      }
    }
  },
  // Localized default JSON for new questions (see settings.toolbox.defaultJSON)
  defaultJson: {
    choices: [
      {
        value: "item1",
        // "Item 1"
        text: "アイテム1"
      },
      {
        value: "item2",
        // "Item 2"
        text: "アイテム2"
      },
      {
        value: "item3",
        // "Item 3"
        text: "アイテム3"
      }
    ],
    columns: [
      {
        value: "column1",
        // "Column 1"
        text: "列 1"
      },
      {
        value: "column2",
        // "Column 2"
        text: "列 2"
      },
      {
        value: "column3",
        // "Column 3"
        text: "列 3"
      }
    ],
    rows: [
      {
        value: "row1",
        // "Row 1"
        text: "行 1"
      },
      {
        value: "row2",
        // "Row 2"
        text: "行 2"
      }
    ],
    matrixColumns: [
      {
        name: "column1",
        // "Column 1"
        title: "列 1"
      },
      {
        name: "column2",
        // "Column 2"
        title: "列 2"
      },
      {
        name: "column3",
        // "Column 3"
        title: "列 3"
      }
    ]
  },
  expressionFunctions: {
    age: {
      // [Auto-translated] "Calculates the number of full years since a birth date."
      description: "生年月日から丸ごと年数を計算します。",
      params: {
        // [Auto-translated] "The date of birth, usually read from a question such as {birthdate}."
        birthdate: "生年月日。通常は「{birthdate}」のような質問から読み取られます。"
      }
    },
    avg: {
      // [Auto-translated] "Calculates the average of numbers provided individually or in arrays."
      description: "個別または配列で提供された数値の平均を計算します。",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to average."
        values: "個々の数値、または数値の配列で平均化します。"
      }
    },
    avgInArray: {
      // [Auto-translated] "Calculates the average of the numbers from a specified data field in a collection of items."
      description: "指定されたデータフィールドのアイテムコレクション内の数値の平均を計算します。",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "マルチセレクトマトリックス、ダイナミックマトリックス、ダイナミックパネルの回答など、読みたいアイテムの集合で「{orders}」として参照されます。",
        // [Auto-translated] "The quoted name of the data field to average, such as a matrix column or panel question named `'quantity'`."
        valueField: "平均値としてデータフィールドの名前を引用したもの(例:マトリックス列やパネル質問「quantity」など)。",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`."
        filter: "項目をフィールド値(例:'{price} > 0' で選択する式。"
      }
    },
    count: {
      // [Auto-translated] "Counts individual values and array items together, including items in nested arrays. Skips `null` and `undefined`."
      description: "入れ子された配列内の項目を含め、個々の値と配列項目を一緒に数えます。「null」と「undefined」はスキップします。",
      params: {
        // [Auto-translated] "Individual values or arrays of values to count."
        values: "カウントする個々の値または値の配列。"
      }
    },
    countInArray: {
      // [Auto-translated] "Counts how many items have a nonempty value in the specified data field."
      description: "指定されたデータフィールドに非空の値を持つアイテムの数をカウントします。",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "マルチセレクトマトリックス、ダイナミックマトリックス、ダイナミックパネルの回答など、読みたいアイテムの集合で「{orders}」として参照されます。",
        // [Auto-translated] "The quoted name of the data field to check for a value, such as a matrix column or panel question named `'quantity'`."
        valueField: "値を確認するためのデータフィールドの引用符付き名前(例:行列列やパネル質問 ''quantity' など)。",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`."
        filter: "項目をフィールド値(例:'{price} > 0' で選択する式。"
      }
    },
    currentDate: {
      // [Auto-translated] "Returns the current date and time."
      description: "現在の日付と時刻を返します。"
    },
    currentYear: {
      // [Auto-translated] "Obsolete. Use the year() function instead."
      description: "不要です。代わりにyear()関数を使用してください。"
    },
    dateAdd: {
      // [Auto-translated] "Shifts a date by a given number of time units."
      description: "日付を一定時間単位だけずらします。",
      params: {
        // [Auto-translated] "The date to shift."
        date: "移動の日。",
        // [Auto-translated] "Number of units to add. Use a negative number to subtract."
        numberToAdd: "足し算する単位数。減算には負の数を使います。",
        // [Auto-translated] "Unit to add or subtract. Use 'days' (default), 'hours', 'minutes', 'seconds', 'months', or 'years'."
        interval: "加算または減算する単位。「日」(デフォルト)、「時間」、「分」、「秒」、「月」、「年」を使用します。"
      }
    },
    dateDiff: {
      // [Auto-translated] "Measures the difference between two dates in the requested unit."
      description: "要求された単位内の2つの日付の差を測定します。",
      params: {
        // [Auto-translated] "The start date for the comparison."
        fromDate: "比較開始日。",
        // [Auto-translated] "The end date for the comparison."
        toDate: "比較の終了日。",
        // [Auto-translated] "Unit of the result. Use 'days' (default), 'hours', 'minutes', 'seconds', 'months', or 'years'."
        interval: "結果の単位。「日」(デフォルト)、「時間」、「分」、「秒」、「月」、または「年」を使用します。"
      }
    },
    day: {
      // [Auto-translated] "Extracts the day of the month from a date as a number from 1 to 31."
      description: "日付から月の日を1から31までの数字として抽出します。",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "{startDate} のような日付値。省略または空の場合は今日の日付を使用します。"
      }
    },
    diffDays: {
      // [Auto-translated] "Obsolete. Use the diffDays() function instead."
      description: "廃止済み。代わりにdiffDays()関数を使用してください。"
    },
    displayValue: {
      // [Auto-translated] "Looks up the display text for a question's answer."
      description: "質問の回答を表示テキストで検索します。",
      params: {
        // [Auto-translated] "The quoted name of the question, such as 'q1'."
        questionName: "質問の引用された名前(例:『q1』)。",
        // [Auto-translated] "The answer to look up, such as a choice's stored value. Uses the current answer if omitted or empty."
        value: "検索する答え(例えば、選択肢の保存値など)。省略または空の場合は現在の回答を使用します。"
      }
    },
    getComment: {
      // [Auto-translated] "Returns the comment a respondent entered for a question: the one of a given choice, or of the 'Other' item and the question comment."
      description: "回答者が質問に対して入力したコメントを返します。すなわち、与えられた選択肢のコメント、または「その他」項目と質問コメントのコメントのコメントです。",
      params: {
        // [Auto-translated] "Quoted: 'q1'"
        questionName: "引用:「q1」"
      }
    },
    getDate: {
      // [Auto-translated] "Converts a value to a JavaScript Date."
      description: "値を JavaScript 日付に変換します。",
      params: {
        // [Auto-translated] "A date question's answer or a date string, such as '2026-01-15'."
        value: "日付質問の回答や日付文字列(例:『2026-01-15』)。"
      }
    },
    getYear: {
      // [Auto-translated] "Obsolete. Use the year() function instead."
      description: "不要です。代わりにyear()関数を使用してください。"
    },
    hasValue: {
      // [Auto-translated] "Returns true when the survey data holds the key, even when its value is empty (\"\", null, {} or []), and false when the key is missing."
      description: "キーが空(「\"、null、{}、または[]」)であっても、調査データにキーが保持されている場合はtrueを返し、キーが欠落している場合はfalseを返します。",
      params: {
        // [Auto-translated] "A value name or a path, quoted: 'q1', 'panel.q1', 'matrix.row1.col1'"
        name: "値名またはパス(引用符付き:'q1', 'panel.q1', 'matrix.row1.col1')"
      }
    },
    iif: {
      // [Auto-translated] "Chooses between two values based on a condition."
      description: "条件に基づいて2つの値のいずれかを選択します。",
      params: {
        // [Auto-translated] "An expression that determines which value to return."
        condition: "返す値を決定する式です。",
        // [Auto-translated] "The result when the condition is truthy."
        valueIfTrue: "条件が真理である場合の結果。",
        // [Auto-translated] "The result when the condition is falsy."
        valueIfFalse: "条件がファルシーの場合の結果。"
      }
    },
    isContainerReady: {
      // [Auto-translated] "Returns true if every question in the specified page or panel passes validation."
      description: "指定されたページまたはパネルのすべての質問が検証に合格した場合にtrueを返します。",
      params: {
        // [Auto-translated] "The quoted name of the page or panel to validate, such as 'page1'."
        nameOfPanelOrPage: "検証対象のページまたはパネルの名前(例:'page1')。"
      }
    },
    isDisplayMode: {
      // [Auto-translated] "Returns true when the survey is in read-only display mode or preview mode."
      description: "アンケートが読み取り専用表示モードまたはプレビューモードの場合にtrueを返します。"
    },
    max: {
      // [Auto-translated] "Finds the largest number among individual arguments and array items."
      description: "個々の引数および配列項目の中で最も多くの数を見つけます。",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to compare."
        values: "比較するための個々の数字や数字の配列。"
      }
    },
    maxInArray: {
      // [Auto-translated] "Finds the largest number in a data field. Returns that number or a value from another field in the same item."
      description: "データフィールド内で最大の数値を見つけます。同じアイテム内の別のフィールドからその数値または値を返します。",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "マルチセレクトマトリックス、ダイナミックマトリックス、ダイナミックパネルの回答など、読みたいアイテムの集合で「{orders}」として参照されます。",
        // [Auto-translated] "The quoted name of the data field to compare, such as a matrix column or panel question named `'price'`."
        valueField: "比較対象のデータフィールドの引用名(例:マトリックス列やパネル質問「price」など)。",
        // [Auto-translated] "A quoted data field name or a filter expression. If you pass a field name, the result comes from the item with the largest number."
        returnFieldOrFilter: "引用符付きのデータフィールド名またはフィルター式。フィールド名を渡すと、結果は最大の番号を持つ項目から取得されます。",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`. Use this parameter when `returnFieldOrFilter` specifies a data field."
        filter: "項目をフィールド値で選択する式(例:'{price} > 0'。'returnFieldOrFilter' がデータフィールドを指定する場合にこのパラメーターを使用します。"
      }
    },
    min: {
      // [Auto-translated] "Finds the smallest number among individual arguments and array items."
      description: "個々の引数および配列項目の中で最も小さい数を見つけます。",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to compare."
        values: "比較するための個々の数字や数字の配列。"
      }
    },
    minInArray: {
      // [Auto-translated] "Finds the smallest number in a data field. Returns that number or a value from another field in the same item."
      description: "データフィールド内の最小数を見つけます。同じ項目内の別のフィールドからその数値または値を返します。",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "マルチセレクトマトリックス、ダイナミックマトリックス、ダイナミックパネルの回答など、読みたいアイテムの集合で「{orders}」として参照されます。",
        // [Auto-translated] "The quoted name of the data field to compare, such as a matrix column or panel question named `'price'`."
        valueField: "比較対象のデータフィールドの引用名(例:マトリックス列やパネル質問「price」など)。",
        // [Auto-translated] "A quoted data field name or a filter expression. If you pass a field name, the result comes from the item with the smallest number."
        returnFieldOrFilter: "引用符付きのデータフィールド名またはフィルター式。フィールド名を渡すと、結果は最も数字の小さい項目から取得されます。",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`. Use this parameter when `returnFieldOrFilter` specifies a data field."
        filter: "項目をフィールド値で選択する式(例:'{price} > 0'。'returnFieldOrFilter' がデータフィールドを指定する場合にこのパラメーターを使用します。"
      }
    },
    month: {
      // [Auto-translated] "Extracts the month from a date as a number from 1 (January) to 12 (December)."
      description: "1(1月)から12(12月)までの数字から月を抽出します。",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "{startDate} のような日付値。省略または空の場合は今日の日付を使用します。"
      }
    },
    propertyValue: {
      // [Auto-translated] "Obsolete. Use a property reference such as `{$q1.visible}` instead."
      description: "不要です。代わりに '{$q 1.visible}' のようなプロパティ参照を使用してください。",
      params: {
        // [Auto-translated] "The quoted name of the question, such as 'q1'."
        questionName: "質問の引用された名前(例:『q1』)。",
        // [Auto-translated] "The quoted name of the property to read, such as 'visible'."
        propertyName: "読みたいプロパティの引用された名前(例:『visible』など)。"
      }
    },
    round: {
      // [Auto-translated] "Rounds a number to the nearest value at the specified precision."
      description: "指定した精度で数値を最も近い値に丸めます。",
      params: {
        // [Auto-translated] "The number to round."
        num: "四捨五入すべき数字。",
        // [Auto-translated] "Number of decimal places. Defaults to 0 for rounding to a whole number."
        precision: "小数点以下の桁数。整数に丸めた場合はデフォルトで0になります。"
      }
    },
    substring: {
      // [Auto-translated] "Extracts a portion of text using zero-based character positions."
      description: "ゼロベースの文字位置を使ってテキストの一部を抽出します。",
      params: {
        // [Auto-translated] "The text to extract from. Numbers are converted to strings before characters are extracted."
        text: "抽出するテキスト。文字を抽出する前に数値が文字列に変換されます。",
        // [Auto-translated] "Zero-based position of the first character to include."
        start: "最初に含める文字のゼロ基位置。",
        // [Auto-translated] "Zero-based position of the first character to leave out. Defaults to the end of the text."
        end: "最初に省略する文字のゼロベースの位置。テキストの末尾にデフォルト設定されます。"
      }
    },
    sum: {
      // [Auto-translated] "Adds numbers from individual arguments and arrays, including nested arrays."
      description: "入れ子された配列を含む個々の引数や配列から数値を加算します。",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to add."
        values: "個別の数値、または加算する数値の配列。"
      }
    },
    sumInArray: {
      // [Auto-translated] "Adds the numbers from a specified data field in a collection of items."
      description: "指定されたデータフィールドからアイテムのコレクション内の数値を合計します。",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "マルチセレクトマトリックス、ダイナミックマトリックス、ダイナミックパネルの回答など、読みたいアイテムの集合で「{orders}」として参照されます。",
        // [Auto-translated] "The quoted name of the data field to sum, such as a matrix column or panel question named `'total'`."
        dataFieldName: "合計対象のデータフィールドの引用符付き名前(例:行列列やパネル質問「total」など)。",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`."
        filter: "項目をフィールド値(例:'{price} > 0' で選択する式。"
      }
    },
    today: {
      // [Auto-translated] "Returns today's date with the time set to `00:00:00.000`. You can add or subtract days."
      description: "今日の日付を、時刻を「00:00:00.000」に設定したものを返します。日数を追加または減算できます。",
      params: {
        // [Auto-translated] "Days to shift from today. Defaults to 0. Use -1 for yesterday."
        daysToAdd: "今日からシフトする日数。デフォルトは0です。昨日には -1 を使用します。"
      }
    },
    trunc: {
      // [Auto-translated] "Discards digits beyond the specified number of decimal places."
      description: "指定された小数点以下の桁数を超える数字は破棄します。",
      params: {
        // [Auto-translated] "The number to truncate."
        num: "切り捨てる数。",
        // [Auto-translated] "Number of decimal places to keep. Defaults to 0 to keep only the integer part."
        precision: "保持する小数点以下の桁数。整数部分のみを保持する場合はデフォルトで0にします。"
      }
    },
    weekday: {
      // [Auto-translated] "Extracts the day of the week from a date as a number from 0 (Sunday) to 6 (Saturday)."
      description: "日付から曜日を0(日曜日)から6(土曜日)までの数字として抽出します。",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "{startDate} のような日付値。省略または空の場合は今日の日付を使用します。"
      }
    },
    year: {
      // [Auto-translated] "Extracts the calendar year from a date."
      description: "日付から暦年を抽出します。",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "{startDate} のような日付値。省略または空の場合は今日の日付を使用します。"
      }
    }
  }
};

setupLocale({ localeCode: "ja", strings: jaStrings });