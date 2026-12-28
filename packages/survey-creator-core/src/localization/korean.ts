import { setupLocale } from "survey-creator-core";

export var koreanStrings = {
  // survey templates
  survey: {
    // "Duplicate"
    duplicate: "복제"
  },
  // Creator tabs
  tabs: {
    // "Preview"
    preview: "테스트 설문지",
    // "Themes"
    theme: "테마",
    // "Translations"
    translation: "번역",
    // "Designer"
    designer: "설문지 디자인",
    // "JSON Editor"
    json: "JSON 편집기",
    // [Auto-translated] "Logic"
    logic: "논리학"
  },
  // Question types
  qt: {
    // "Default"
    default: "기본값",
    // "Checkboxes"
    checkbox: "체크박스",
    // "Long Text"
    comment: "설명",
    // [Auto-translated] "Rich Text"
    richtext: "리치 텍스트",
    // [Auto-translated] "Image Picker"
    imagepicker: "이미지 선택기",
    // [Auto-translated] "Ranking"
    ranking: "순위",
    // [Auto-translated] "Image"
    image: "이미지",
    // "Dropdown"
    dropdown: "드롭다운",
    // [Auto-translated] "Multi-Select Dropdown"
    tagbox: "다중 선택 드롭다운",
    // "File Upload"
    file: "파일",
    // [Auto-translated] "HTML"
    html: "HTML",
    // "Single-Select Matrix"
    matrix: "행렬 (단일 선택)",
    // "Multi-Select Matrix"
    matrixdropdown: "행렬 (복수 선택)",
    // "Dynamic Matrix"
    matrixdynamic: "행렬 (동적 행)",
    // "Multiple Textboxes"
    multipletext: "텍스트 상자 그룹",
    // "Panel"
    panel: "패널",
    // "Dynamic Panel"
    paneldynamic: "패널 (동적 패널)",
    // "Radio Button Group"
    radiogroup: "라디오 그룹",
    // "Rating Scale"
    rating: "등급",
    // [Auto-translated] "Slider"
    slider: "슬라이더",
    // "Single-Line Input"
    text: "텍스트 상자",
    // "Yes/No (Boolean)"
    boolean: "불린(boolean)",
    // "Expression (read-only)"
    expression: "표현식",
    // [Auto-translated] "Signature"
    signaturepad: "서명",
    // [Auto-translated] "Filter"
    filter: "필터",
    // [Auto-translated] "Button Group"
    buttongroup: "단추 그룹"
  },
  toolboxCategories: {
    // "General"
    general: "일반",
    // "Choice Questions"
    choice: "선택 질문",
    // "Text Input Questions"
    text: "텍스트 입력 질문",
    // "Containers"
    containers: "컨테이너",
    // "Matrix Questions"
    matrix: "행렬 질문",
    // "Misc"
    misc: "기타"
  },
  // Strings in SurveyJS Creator
  ed: {
    // [Auto-translated] "Default ({0})"
    defaultLocale: "기본값({0})",
    // "Settings"
    settings: "설정",
    // [Auto-translated] "Open settings"
    settingsTooltip: "설정 열기",
    // [Auto-translated] "Survey Settings"
    surveySettings: "설문조사 설정",
    // [Auto-translated] "Survey settings"
    surveySettingsTooltip: "설문조사 설정",
    // [Auto-translated] "Theme Settings"
    themeSettings: "테마 설정",
    // [Auto-translated] "Theme settings"
    themeSettingsTooltip: "테마 설정",
    // [Auto-translated] "Creator Settings"
    creatorSettingTitle: "크리에이터 설정",
    // [Auto-translated] "Show Panel"
    showPanel: "패널 표시",
    // [Auto-translated] "Hide Panel"
    hidePanel: "패널 숨기기",
    // [Auto-translated] "Select previous"
    prevSelected: "이전 선택",
    // [Auto-translated] "Select next"
    nextSelected: "다음을 선택합니다",
    // [Auto-translated] "Focus previous"
    prevFocus: "포커스 이전",
    // [Auto-translated] "Focus next"
    nextFocus: "다음 초점",
    // [Auto-translated] "Survey"
    surveyTypeName: "조사",
    // [Auto-translated] "Page"
    pageTypeName: "페이지",
    // "page"
    newPageName: "페이지",
    // "question"
    newQuestionName: "질문",
    // "panel"
    newPanelName: "패널",
    // "Preview Survey Again"
    testSurveyAgain: "테스트 설문지 다시하기",
    // [Auto-translated] "You had to navigate to"
    navigateToMsg: "다음으로 이동해야 했습니다.",
    // "Save Survey"
    saveSurvey: "설문지 저장",
    // [Auto-translated] "Save Survey"
    saveSurveyTooltip: "설문조사 저장",
    // [Auto-translated] "Save Theme"
    saveTheme: "테마 저장",
    // [Auto-translated] "Save Theme"
    saveThemeTooltip: "테마 저장",
    // [Auto-translated] "Hide errors"
    jsonHideErrors: "오류 숨기기",
    // [Auto-translated] "Show errors"
    jsonShowErrors: "오류 표시",
    // [Auto-translated] "Fix error"
    jsonFixError: "오류 수정",
    // [Auto-translated] "The survey JSON must be an object."
    jsonRootNotObject: "설문조사 JSON은 객체여야 합니다.",
    // "Undo"
    undo: "실행 취소",
    // "Redo"
    redo: "복원",
    // "Expand"
    expandTooltip: "펼치기",
    // "Collapse"
    collapseTooltip: "접기",
    // "Expand All"
    expandAllTooltip: "모두 확장",
    // "Collapse All"
    collapseAllTooltip: "모두 축소",
    // [Auto-translated] "Zoom In"
    zoomInTooltip: "확대",
    // [Auto-translated] "Zoom to 100%"
    zoom100Tooltip: "100%로 확대/축소",
    // [Auto-translated] "Zoom Out"
    zoomOutTooltip: "축소",
    // [Auto-translated] "Lock expand/collapse state for questions"
    lockQuestionsTooltip: "질문의 확장/축소 상태 잠금",
    // [Auto-translated] "Show more"
    showMoreChoices: "더 보기",
    // [Auto-translated] "Show less"
    showLessChoices: "간략하게 표시",
    // [Auto-translated] "Unknown function: \"{0}\"."
    expressionUnknownFunction: "알 수 없는 기능: \"{0}\".",
    // [Auto-translated] "Unknown functions: \"{0}\"."
    expressionUnknownFunctions: "미지의 기능: \"{0}\".",
    // [Auto-translated] "Unknown variable: \"{0}\"."
    expressionUnknownVariable: "미확인 변수: \"{0}\".",
    // [Auto-translated] "Unknown variables: \"{0}\"."
    expressionUnknownVariables: "미확인 변수: \"{0}\".",
    // [Auto-translated] "Syntax error."
    expressionSyntaxError: "문법 오류입니다.",
    // [Auto-translated] "Semantic error."
    expressionSemanticsError: "의미 오류입니다.",
    // [Auto-translated] "Did you mean {0}?"
    expressionDidYouMean: "{0}를 말한 거야?",
    // [Auto-translated] "Insert question or variable"
    expressionInsertVariable: "질문 또는 변수 삽입",
    // [Auto-translated] "Insert function"
    expressionInsertFunction: "삽입 함수",
    // [Auto-translated] "Type to search..."
    expressionPickerSearchPlaceholder: "검색하려면 입력하세요...",
    // [Auto-translated] "Suggestions"
    expressionSuggestions: "제안",
    // [Auto-translated] "Returns: {0}"
    expressionFunctionReturns: "반품: {0}", // {0} the function's return type
    // [Auto-translated] "Show details"
    expressionShowDetails: "상세 정보 보기",
    // [Auto-translated] "Hide details"
    expressionHideDetails: "세부 정보 숨기기",
    // "Toolbox"
    toolbox: "도구상자",
    // [Auto-translated] "Search"
    toolboxSearch: "검색",
    // [Auto-translated] "Type to search..."
    toolboxFilteredTextPlaceholder: "검색하려면 입력...",
    // [Auto-translated] "No results found"
    toolboxNoResultsFound: "결과를 찾을 수 없습니다.",
    // [Auto-translated] "No properties to display"
    propertyGridEmptySurveyText: "표시할 속성이 없습니다",
    // [Auto-translated] "Type to search..."
    propertyGridFilteredTextPlaceholder: "검색하려면 입력...",
    // [Auto-translated] "No results found"
    propertyGridNoResultsFound: "결과를 찾을 수 없습니다.",
    // [Auto-translated] "Start configuring your form"
    propertyGridPlaceholderTitle: "양식 구성 시작",
    // [Auto-translated] "Click any category icon to explore survey settings. Additional settings will become available once you add a survey element to the design surface."
    propertyGridPlaceholderDescription: "범주 아이콘을 클릭하여 설문조사 설정을 탐색합니다. 디자인 화면에 설문 조사 요소를 추가하면 추가 설정을 사용할 수 있게 됩니다.",
    // "Survey Results "
    surveyResults: "설문 결과: ",
    // [Auto-translated] "As Table"
    surveyResultsTable: "테이블로",
    // [Auto-translated] "As JSON"
    surveyResultsJson: "JSON으로",
    // [Auto-translated] "Question Title"
    resultsTitle: "질문 제목",
    // [Auto-translated] "Question Name"
    resultsName: "질문 이름",
    // [Auto-translated] "Answer Value"
    resultsValue: "답변 값",
    // [Auto-translated] "Display Value"
    resultsDisplayValue: "표시 값",
    // "Modified"
    modified: "수정됨",
    // "Saving"
    saving: "저장중",
    // "Saved"
    saved: "저장됨",
    // [Auto-translated] "Error! Editor content is not saved."
    saveError: "오류! 편집기 컨텐츠는 저장되지 않습니다.",
    // [Auto-translated] "Theme Settings"
    themePropertyGridTitle: "테마 설정",
    // [Auto-translated] "Add Language"
    addLanguageTooltip: "언어 추가",
    // [Auto-translated] "Languages"
    translationLanguages: "언어들",
    // [Auto-translated] "Are you certain you wish to delete all strings for this language?"
    translationDeleteLanguage: "이 언어에 대한 모든 문자열을 삭제하시겠습니까?",
    // [Auto-translated] "Select language to translate"
    translationAddLanguage: "번역할 언어 선택",
    // [Auto-translated] "All Strings"
    translationShowAllStrings: "모든 문자열",
    // [Auto-translated] "Used Strings Only"
    translationShowUsedStringsOnly: "사용된 문자열만",
    // [Auto-translated] "Used Strings"
    translationUsedStrings: "사용한 문자열",
    // [Auto-translated] "Strings to show"
    translationStringsFilter: "표시할 문자열",
    // [Auto-translated] "All Pages"
    translationShowAllPages: "모든 페이지",
    // [Auto-translated] "No strings to translate. Please change the filter."
    translationNoStrings: "번역할 문자열이 없습니다. 필터를 변경하십시오.",
    // [Auto-translated] "Export to CSV"
    translationExportToSCVButton: "CSV로 내보내기",
    // [Auto-translated] "Import from CSV"
    translationImportFromSCVButton: "CSV에서 가져오기",
    // [Auto-translated] "Auto-translate All"
    translateUsigAI: "모두 자동 번역",
    // [Auto-translated] "Translate from: "
    translateUsigAIFrom: "언어 선택(원문-번역): ",
    // [Auto-translated] "Translate remaining strings"
    translateRemainingStrings: "남은 문자열을 번역하기",
    // [Auto-translated] "Untranslated strings"
    translationDialogTitle: "번역되지 않은 문자열",
    // [Auto-translated] "Merge {0} with default locale"
    translationMergeLocaleWithDefault: "{0} 기본 로캘과 병합",
    // [Auto-translated] "Translation..."
    translationPlaceHolder: "번역...",
    // [Auto-translated] "Source: "
    translationSource: "근원: ",
    // [Auto-translated] "Target: "
    translationTarget: "과녁: ",
    // [Auto-translated] "Element"
    translationColumnElement: "원소",
    // [Auto-translated] "String"
    translationColumnString: "스트링",
    // [Auto-translated] "Source language"
    translationSourceLanguage: "원천 언어",
    // [Auto-translated] "Target language"
    translationTargetLanguage: "목표 언어",
    // [Auto-translated] "{0} of {1} strings translated"
    translationProgress: "번역된 {1} 줄의 {0}",
    // [Auto-translated] "Are you certain you wish to delete all translated strings for the selected language?"
    translationClearProgress: "선택한 언어에 대해 모든 번역된 문자열을 삭제하고 싶으신가요?",
    // [Auto-translated] "Form"
    translationSideBySideViewForm: "형식",
    // [Auto-translated] "Grid"
    translationSideBySideViewGrid: "그리드",
    // [Auto-translated] "View"
    translationView: "보기",
    // [Auto-translated] "Translate Manually"
    translationTranslateManually: "수동으로 번역하기",
    // [Auto-translated] "Clear All"
    translationClearAll: "모두 지우기",
    // [Auto-translated] "Clear all translations for {0}?"
    translationClearAllTitle: "{0}의 모든 번역을 지우나요?",
    // [Auto-translated] "You can restore these translations with Undo."
    translationClearAllMessage: "‘실행 취소’로 이 번역을 복원할 수 있습니다.",
    // [Auto-translated] "Actions"
    translationActions: "행동",
    // [Auto-translated] "Download as CSV"
    translationDownloadCSV: "CSV 형식으로 다운로드",
    // [Auto-translated] "Translate strings"
    translateStrings: "문자열 번역",
    // [Auto-translated] "Survey Strings"
    translationSurveyStrings: "조사 연합",
    // [Auto-translated] "No strings to translate"
    translationStateNothingToTranslate: "번역할 조건 없어",
    // [Auto-translated] "All strings are translated"
    translationStateAllTranslated: "모든 문자열은 번역됩니다",
    // [Auto-translated] "{0} strings are not translated"
    translationStateUntranslated: "{0} 스트링은 번역되지 않습니다",
    // [Auto-translated] "YouTube links are not supported."
    translationYouTubeNotSupported: "YouTube 링크는 지원되지 않습니다.",
    // "Export"
    themeExportButton: "내보내기",
    // "Import"
    themeImportButton: "가져오기",
    // "Export"
    surveyJsonExportButton: "내보내기",
    // "Import"
    surveyJsonImportButton: "가져오기",
    // [Auto-translated] "Copy to clipboard"
    surveyJsonCopyButton: "클립보드에 복사",
    // [Auto-translated] "Format JSON"
    surveyJsonFormatButton: "JSON 형식 지정",
    // [Auto-translated] "Reset theme settings to default"
    themeResetButton: "테마 설정을 기본값으로 재설정",
    // [Auto-translated] "Do you really want to reset the theme? All your customizations will be lost."
    themeResetConfirmation: "테마를 재설정 하시겠습니까? 모든 사용자 지정이 손실됩니다.",
    // [Auto-translated] "Yes, reset the theme"
    themeResetConfirmationOk: "예, 테마를 재설정합니다.",
    // [Auto-translated] "Add Question"
    addNewQuestion: "질문 추가",
    // [Auto-translated] "Select question type"
    selectQuestionType: "문제 유형 선택",
    // [Auto-translated] "Select page..."
    selectPage: "페이지 선택...",
    // [Auto-translated] "Choices are copied from"
    carryForwardChoicesCopied: "선택 항목은 다음에서 복사됩니다.",
    // [Auto-translated] "Choices are loaded from a web service."
    choicesLoadedFromWebText: "선택 항목은 웹 서비스에서 로드됩니다.",
    // [Auto-translated] "Go to settings"
    choicesLoadedFromWebLinkText: "설정으로 바로 가기",
    // [Auto-translated] "Preview of loaded choice options"
    choicesLoadedFromWebPreviewTitle: "로드된 선택 옵션 미리보기",
    // [Auto-translated] "Edit expression"
    expressionBannerLinkText: "편집 표현",
    // [Auto-translated] "HTML content will be here."
    htmlPlaceHolder: "HTML 콘텐츠가 여기에 있습니다.",
    // [Auto-translated] "Drop a question from the toolbox here."
    panelPlaceHolder: "도구 상자에서 질문을 삭제하세요.",
    // [Auto-translated] "The survey is empty. Drag an element from the toolbox or click the button below."
    surveyPlaceHolder: "설문 조사가 비어 있습니다. 도구 상자에서 요소를 드래그하거나 아래 버튼을 클릭합니다.",
    // [Auto-translated] "The page is empty. Drag an element from the toolbox or click the button below."
    pagePlaceHolder: "페이지가 비어 있습니다. 도구 상자에서 요소를 드래그하거나 아래 버튼을 클릭합니다.",
    // [Auto-translated] "Drag and drop an image here or click the button below and choose an image to upload"
    imagePlaceHolder: "여기에 이미지를 끌어다 놓거나 아래 버튼을 클릭하고 업로드할 이미지를 선택하세요.",
    // "Click the \"Add Question\" button below to start creating your form."
    surveyPlaceHolderMobile: "아래의 \"질문 추가\" 버튼을 클릭하여 양식 작성을 시작하십시오.",
    // [Auto-translated] "Your form is empty"
    surveyPlaceholderTitle: "양식이 비어 있습니다.",
    // [Auto-translated] "Your form is empty"
    surveyPlaceholderTitleMobile: "양식이 비어 있습니다.",
    // [Auto-translated] "Drag an element from the toolbox or click the button below."
    surveyPlaceholderDescription: "도구 상자에서 요소를 드래그하거나 아래 버튼을 클릭합니다.",
    // [Auto-translated] "Drag an element from the toolbox or click the button below."
    surveyPlaceholderDescriptionMobile: "도구 상자에서 요소를 드래그하거나 아래 버튼을 클릭합니다.",
    // [Auto-translated] "No preview"
    previewPlaceholderTitle: "미리보기 없음",
    // [Auto-translated] "No preview"
    previewPlaceholderTitleMobile: "미리보기 없음",
    // [Auto-translated] "The survey doesn't contain any visible elements."
    previewPlaceholderDescription: "설문조사에 가시적인 요소가 포함되어 있지 않습니다.",
    // [Auto-translated] "The survey doesn't contain any visible elements."
    previewPlaceholderDescriptionMobile: "설문조사에 가시적인 요소가 포함되어 있지 않습니다.",
    // [Auto-translated] "No strings to translate"
    translationsPlaceholderTitle: "번역할 문자열이 없습니다.",
    // [Auto-translated] "No strings to translate"
    translationsPlaceholderTitleMobile: "번역할 문자열이 없습니다.",
    // [Auto-translated] "Add elements to your form or change the strings filter in the toolbar."
    translationsPlaceholderDescription: "양식에 요소를 추가하거나 도구 모음에서 문자열 필터를 변경합니다.",
    // [Auto-translated] "Add elements to your form or change the strings filter in the toolbar."
    translationsPlaceholderDescriptionMobile: "양식에 요소를 추가하거나 도구 모음에서 문자열 필터를 변경합니다.",
    // "Click the \"Add Question\" button below to add a new element to the page."
    pagePlaceHolderMobile: "아래의 \"질문 추가\" 버튼을 클릭하여 페이지에 새 요소를 추가하세요.",
    // "Click the \"Add Question\" button below to add a new element to the panel."
    panelPlaceHolderMobile: "아래의 \"질문 추가\" 버튼을 클릭하여 패널에 새 요소를 추가합니다.",
    // [Auto-translated] "Click the button below and choose an image to upload"
    imagePlaceHolderMobile: "아래 버튼을 클릭하고 업로드할 이미지를 선택하세요.",
    // [Auto-translated] "Choose Image"
    imageChooseImage: "이미지 선택",
    // [Auto-translated] "Add {0}"
    addNewTypeQuestion: "{0} 추가", // {0} is localizable question type
    // [Auto-translated] "[LOGO]"
    chooseLogoPlaceholder: "[로고]",
    // [Auto-translated] "Upload logo"
    chooseLogoAriaLabel: "업로드 로고",
    // [Auto-translated] "Item "
    choices_Item: "항목 ",
    // [Auto-translated] "Select a file"
    selectFile: "파일 선택",
    // [Auto-translated] "Remove the file"
    removeFile: "파일 제거",
    lg: {
      // [Auto-translated] "Add New Rule"
      addNewItem: "새 규칙 추가",
      // [Auto-translated] "Create a rule to customize the flow of the survey."
      empty_tab: "설문 조사의 흐름을 사용자 지정하는 규칙을 만듭니다.",
      // [Auto-translated] "No logical rules"
      logicPlaceholderTitle: "논리적 규칙 없음",
      // [Auto-translated] "No logical rules"
      logicPlaceholderTitleMobile: "논리적 규칙 없음",
      // [Auto-translated] "Create a rule to customize the flow of the survey."
      logicPlaceholderDescription: "설문조사의 흐름을 사용자 지정하는 규칙을 만듭니다.",
      // [Auto-translated] "Create a rule to customize the flow of the survey."
      logicPlaceholderDescriptionMobile: "설문조사의 흐름을 사용자 지정하는 규칙을 만듭니다.",
      // [Auto-translated] "Show/hide page"
      page_visibilityName: "페이지 표시/숨기기",
      // [Auto-translated] "Enable/disable page"
      page_enableName: "페이지 활성화/비활성화",
      // [Auto-translated] "Make page required"
      page_requireName: "페이지를 필수로 설정",
      // [Auto-translated] "Show/hide panel"
      panel_visibilityName: "패널 표시/숨기기",
      // [Auto-translated] "Enable/disable panel"
      panel_enableName: "패널 활성화/비활성화",
      // [Auto-translated] "Make panel required"
      panel_requireName: "패널을 필수로 설정",
      // [Auto-translated] "Show/hide question"
      question_visibilityName: "질문 표시/숨기기",
      // [Auto-translated] "Enable/disable question"
      question_enableName: "질문 사용/사용 안 함",
      // [Auto-translated] "Make question required"
      question_requireName: "질문 필수 항목 만들기",
      // [Auto-translated] "Reset question value"
      question_resetValueName: "질문 값 재설정",
      // [Auto-translated] "Set question value"
      question_setValueName: "질문 값 설정",
      // [Auto-translated] "Show/hide column"
      column_visibilityName: "열 표시/숨기기",
      // [Auto-translated] "Enable/disable column"
      column_enableName: "열 사용/사용 안 함",
      // [Auto-translated] "Make column required"
      column_requireName: "열을 필수로 설정",
      // [Auto-translated] "Reset column value"
      column_resetValueName: "열 값 재설정",
      // [Auto-translated] "Set column value"
      column_setValueName: "열 값 설정",
      // [Auto-translated] "Complete survey"
      trigger_completeName: "설문 조사 완료",
      // [Auto-translated] "Set answer"
      trigger_setvalueName: "정답 설정",
      // [Auto-translated] "Copy answer"
      trigger_copyvalueName: "답변 복사",
      // [Auto-translated] "Skip to question"
      trigger_skipName: "질문으로 건너뛰기",
      // [Auto-translated] "Run expression"
      trigger_runExpressionName: "표현식 실행",
      // "Set \"Thank You\" page markup"
      completedHtmlOnConditionName: "\"설문조사 완료\" 페이지 마크업 설정",
      // [Auto-translated] "Make the page visible when the logical expression evaluates to true. Otherwise, keep the page invisible."
      page_visibilityDescription: "논리식이 true로 평가될 때 페이지를 표시하도록 합니다. 그렇지 않으면 페이지를 보이지 않게 유지합니다.",
      // [Auto-translated] "Make the page visible when the logical expression evaluates to true. Otherwise, keep the panel invisible."
      panel_visibilityDescription: "논리식이 true로 평가될 때 페이지를 표시하도록 합니다. 그렇지 않으면 패널을 보이지 않게 유지하십시오.",
      // [Auto-translated] "Make the panel and all elements inside it enabled when the logical expression evaluates to true. Otherwise, keep them disabled."
      panel_enableDescription: "논리 표현식이 true로 평가될 때 패널과 그 안의 모든 요소를 활성화합니다. 그렇지 않으면 비활성화된 상태로 유지하십시오.",
      // [Auto-translated] "Make the question visible when the logical expression evaluates to true. Otherwise, keep the question invisible."
      question_visibilityDescription: "논리식이 true로 평가될 때 질문을 표시하도록 합니다. 그렇지 않으면 질문을 보이지 않게 유지하십시오.",
      // [Auto-translated] "Make the question enabled when the logical expression evaluates to true. Otherwise, keep the question disabled."
      question_enableDescription: "논리식이 true로 평가될 때 질문을 사용하도록 설정합니다. 그렇지 않으면 질문을 비활성화된 상태로 유지합니다.",
      // "Question becomes required when the logical expression evaluates to true."
      question_requireDescription: "논리식이 true로 평가되면 질문이 필수 항목이 됩니다.",
      // [Auto-translated] "When the logical expression evaluates to true, the survey ends, and the respondent sees the \"Thank you\" page."
      trigger_completeDescription: "논리식이 true로 평가되면 설문조사가 종료되고 응답자에게 \"감사합니다\" 페이지가 표시됩니다.",
      // [Auto-translated] "When question values used in the logical expression are changed, and the expression evaluates to true, the specified value is assigned to the selected question."
      trigger_setvalueDescription: "논리식에 사용된 질문 값이 변경되고 식이 true로 평가되면 지정된 값이 선택한 질문에 할당됩니다.",
      // [Auto-translated] "When question values used in the logical expression are changed, and the expression evaluates to true, the value of the selected question is copied to another question."
      trigger_copyvalueDescription: "논리식에 사용된 질문 값이 변경되고 표현식이 true로 평가되면 선택한 질문의 값이 다른 질문에 복사됩니다.",
      // [Auto-translated] "When the logical expression evaluates to true, the survey focuses/jumps to the selected question."
      trigger_skipDescription: "논리식 값이 true로 평가되면 설문 조사가 선택한 질문에 초점을 맞추거나 이동합니다.",
      // [Auto-translated] "When the logical expression evaluates to true, the survey evaluates another expression. Optionally, the result of the latter expression can be assigned as a value to the selected question"
      trigger_runExpressionDescription: "논리식 값이 true로 평가되면 설문 조사는 다른 식을 평가합니다. 선택적으로 후자의 표현식의 결과를 선택한 질문에 값으로 할당할 수 있습니다",
      // [Auto-translated] "If the logical expression evaluates to true, the \"Thank You\" page displays the specified content."
      completedHtmlOnConditionDescription: "논리식이 true로 평가되면 \"감사합니다\" 페이지에 지정된 내용이 표시됩니다.",
      // [Auto-translated] "New rule"
      itemEmptyExpressionText: "새 규칙",
      // [Auto-translated] "make page {0} visible"
      page_visibilityText: "페이지 {0} 표시", // {0} page name
      // [Auto-translated] "make panel {0} visible"
      panel_visibilityText: "패널 {0} 표시", // {0} panel name
      // [Auto-translated] "make panel {0} enable"
      panel_enableText: "패널을 활성화{0}", // {0} panel name
      // [Auto-translated] "make question {0} visible"
      question_visibilityText: "질문 {0} 표시", // {0} question name
      // [Auto-translated] "make question {0} enable"
      question_enableText: "질문 {0} 사용 설정", // {0} question name
      // [Auto-translated] "make question {0} required"
      question_requireText: "질문 {0} 필수", // {0} question name
      // [Auto-translated] "reset value for question: {0}"
      question_resetValueText: "질문에 대한 재설정 값: {0}", // {0} question name.
      // [Auto-translated] "assign value: {1} to question: {0}"
      question_setValueText: "할당 값: {1} 질문: {0}", // {0} question name and {1} setValueExpression
      // [Auto-translated] "make column {0} of question {1} visible"
      column_visibilityText: "질문의 열 {0} {1} 표시", // {0} column name, {1} question name
      // [Auto-translated] "make column {0} of question {1} enable"
      column_enableText: "질문의 열 {0} {1} 사용하도록 설정", // {0} column name, {1} question name
      // [Auto-translated] "make column {0} of question {1} required"
      column_requireText: "질문의 열 {0} {1} 필수", // {0} column name, {1} question name
      // [Auto-translated] "reset cell value for column: {0}"
      column_resetValueText: "열의 셀 값 재설정: {0}", // {0} column name
      // [Auto-translated] "assign cell value: {1} to column: {0}"
      column_setValueText: "셀 값 할당 : {1} 열 : {0}", // {0} column name and {1} setValueExpression
      // [Auto-translated] "An expression whose result will be assigned to the target question."
      setValueExpressionPlaceholder: "결과가 대상 질문에 할당되는 표현식입니다.",
      // [Auto-translated] "Enter a value..."
      calculatedValuePlaceholder: "값을 입력하세요...",
      // [Auto-translated] "survey becomes completed"
      trigger_completeText: "조사가 완료됩니다",
      // [Auto-translated] "set into question: {0} value {1}"
      trigger_setvalueText: "질문으로 설정: {0} 값 {1}", // {0} question name, {1} setValue
      // [Auto-translated] "clear question value: {0}"
      trigger_setvalueEmptyText: "명확한 질문 값: {0}", // {0} question name
      // [Auto-translated] "copy into question: {0} value from question {1}"
      trigger_copyvalueText: "질문으로 복사: 질문 {1}의 {0} 값", // {0} and {1} question names
      // [Auto-translated] "survey skip to the question {0}"
      trigger_skipText: "설문 조사 질문으로 건너 뛰기 {0}", // {0} question name
      // [Auto-translated] "run expression: '{0}'"
      trigger_runExpressionText1: "실행 식: '{0}'", // {0} the expression
      // [Auto-translated] " and set its result into question: {0}"
      trigger_runExpressionText2: " 그 결과에 의문을 제기하십시오 : {0}", // {0} question name
      // [Auto-translated] "show custom text for the \"Thank You\" page."
      completedHtmlOnConditionText: "\"감사합니다\" 페이지에 대한 사용자 지정 텍스트를 표시합니다.",
      // [Auto-translated] "All Questions"
      showAllQuestions: "모든 질문",
      // [Auto-translated] "All Action Types"
      showAllActionTypes: "모든 작업 유형",
      // [Auto-translated] "Condition(s)"
      conditions: "조건",
      // [Auto-translated] "Action(s)"
      actions: "작업",
      // [Auto-translated] "Define action(s)"
      actionsEditorTitle: "작업 정의",
      // [Auto-translated] "Delete Action"
      deleteAction: "삭제 작업",
      // [Auto-translated] "Add Action"
      addNewAction: "작업 추가",
      // [Auto-translated] "Select action..."
      selectedActionCaption: "작업 선택...",
      // [Auto-translated] "The logic expression is empty or invalid. Please correct it."
      expressionInvalid: "논리 표현식이 비어 있거나 올바르지 않습니다. 수정해 주세요.",
      // [Auto-translated] "Please fix issues in your action(s)."
      actionInvalid: "작업에서 문제를 해결하십시오.",
      // [Auto-translated] "Logical rules are incomplete"
      uncompletedRule_title: "논리적 규칙이 불완전합니다.",
      // [Auto-translated] "You have not completed some of the logical rules. If you leave the tab now, the changes will be lost. Do you still want to leave the tab without completing the changes?"
      uncompletedRule_text: "일부 논리적 규칙을 완료하지 않았습니다. 지금 탭을 나가면 변경 내용이 손실됩니다. 변경을 완료하지 않고 탭을 종료하시겠습니까?",
      // [Auto-translated] "Yes"
      uncompletedRule_apply: "예",
      // [Auto-translated] "No, I want to complete the rules"
      uncompletedRule_cancel: "아니요, 규칙을 완료하고 싶습니다."
    }
  },
  // Host application variables
  vp: {
    // [Auto-translated] "Variable preset"
    selectorTitle: "변수 프리셋",
    // [Auto-translated] "None"
    noPreset: "전혀 없습니다",
    // [Auto-translated] "View variable values"
    view: "변수 값 보기",
    // [Auto-translated] "Variable values"
    viewTitle: "변수 값",
    // [Auto-translated] "Manage presets"
    edit: "프리셋 관리",
    // [Auto-translated] "Variable Presets"
    editorTitle: "가변 프리셋",
    // [Auto-translated] "Preset"
    presetName: "프리셋",
    // [Auto-translated] "Description"
    presetDescription: "설명",
    // [Auto-translated] "Add preset"
    addPreset: "프리셋 추가",
    // [Auto-translated] "New preset"
    newPresetName: "새로운 프리셋",
    // [Auto-translated] "Delete preset"
    deletePreset: "프리셋 삭제",
    // [Auto-translated] "Back"
    back: "뒤로",
    // [Auto-translated] "A preset with this name already exists"
    presetNameIsNotUnique: "이미 이 이름을 가진 프리셋이 존재합니다",
    // [Auto-translated] "Enter a preset name"
    presetNameIsEmpty: "미리 설정된 이름을 입력하세요",
    // [Auto-translated] "Preset"
    listNameColumn: "프리셋",
    // [Auto-translated] "Description"
    listDescriptionColumn: "설명"
  },
  // AI assistant for expressions and conditions
  aiex: {
    // [Auto-translated] "Expression Assistant"
    title: "표현 어시스턴트",
    // [Auto-translated] "Write with AI"
    actionTitle: "AI로 글쓰기",
    // [Auto-translated] "Describe what the expression should do"
    promptTitle: "표현이 무엇을 해야 하는지 설명해 주세요",
    // [Auto-translated] "For example: show this question when the respondent is 18 or older"
    promptPlaceholder: "예를 들어: 응답자가 18세 이상일 때 이 질문을 보여주세요",
    // [Auto-translated] "Describe the condition in words"
    promptLineTitle: "상태를 말로 설명하세요",
    // [Auto-translated] "Generate"
    generate: "생성",
    // [Auto-translated] "Refine"
    refine: "정제",
    // [Auto-translated] "Explain"
    explain: "설명해 주세요",
    // [Auto-translated] "Stop"
    stop: "멈춰",
    // [Auto-translated] "Accept"
    accept: "수락하세요",
    // [Auto-translated] "Reject"
    reject: "거부",
    // [Auto-translated] "Apply fix: {0}"
    applyFix: "수정 적용: {0}",
    // [Auto-translated] "Current expression"
    currentExpression: "현재 표현",
    // [Auto-translated] "Suggested expression"
    newExpression: "제안 표현",
    // [Auto-translated] "Reads as"
    readsAs: "읽기:",
    // [Auto-translated] "The assistant's explanation"
    explanation: "조수의 설명",
    // [Auto-translated] "Check results"
    findings: "결과 확인",
    // [Auto-translated] "Error"
    severityError: "오류",
    // [Auto-translated] "Warning"
    severityWarning: "경고",
    // [Auto-translated] "Info"
    severityInfo: "정보",
    // [Auto-translated] "in \"{0}\""
    inAction: "\"{0}\"에서",
    // [Auto-translated] "Describe the expression and select Generate."
    statusReady: "표현식을 설명하고 생성을 선택하세요.",
    // [Auto-translated] "Waiting for the assistant..."
    statusLoading: "조수 기다리는 중...",
    // [Auto-translated] "The request was cancelled."
    statusCancelled: "요청은 취소되었습니다.",
    // [Auto-translated] "The assistant reported: {0}"
    statusError: "조수는 다음과 같이 보고했다: {0}",
    // [Auto-translated] "The assistant did not suggest an expression."
    statusEmpty: "조수는 어떤 표현도 제안하지 않았다.",
    // [Auto-translated] "Review the suggested expression."
    statusReview: "제안된 표현을 검토해 보세요.",
    // [Auto-translated] "The assistant explained the current expression."
    statusExplained: "조수가 현재 표정을 설명했다.",
    // [Auto-translated] "The suggested expression has errors and cannot be accepted."
    blockedByErrors: "제안된 표현에는 오류가 있어 받아들일 수 없습니다.",
    // [Auto-translated] "The suggested expression could not be checked for every place it is written to, so it cannot be accepted."
    notChecked: "제안된 표현식은 쓰여진 모든 위치에 대해 검증할 수 없으므로 받아들일 수 없습니다.",
    // [Auto-translated] "Add an action to the rule before asking the assistant."
    noActions: "조수에게 요청하기 전에 규칙에 액션을 추가하세요.",
    // [Auto-translated] "The first suggestion had errors and was corrected automatically."
    fixedAutomatically: "첫 번째 제안에는 오류가 있었고 자동으로 수정되었습니다."
  },
  // Property Editors
  pe: {
    panel: {
      // [Auto-translated] "Panel name"
      name: "패널 이름",
      // [Auto-translated] "Panel title"
      title: "패널 제목",
      // [Auto-translated] "Panel description"
      description: "패널 설명",
      // [Auto-translated] "Make the panel visible if"
      visibleIf: "다음과 같은 경우 패널을 표시합니다.",
      // [Auto-translated] "Make the panel required if"
      requiredIf: "다음과 같은 경우 패널을 필수로 만듭니다.",
      // [Auto-translated] "Question order within the panel"
      questionOrder: "패널 내의 질문 순서",
      // [Auto-translated] "Move the panel to page"
      page: "패널을 페이지로 이동",
      // [Auto-translated] "Display the panel on a new line"
      startWithNewLine: "새 줄에 패널 표시",
      // [Auto-translated] "Panel collapse state"
      state: "패널 축소 상태",
      // [Auto-translated] "Inline panel width"
      width: "인라인 패널 너비",
      // [Auto-translated] "Minimum panel width"
      minWidth: "최소 패널 폭",
      // [Auto-translated] "Maximum panel width"
      maxWidth: "최대 패널 너비",
      // [Auto-translated] "Number this panel"
      showNumber: "이 패널에 번호를 매기는"
    },
    panellayoutcolumn: {
      // [Auto-translated] "Effective width, %"
      effectiveWidth: "유효 폭, %",
      // [Auto-translated] "Question title width, px"
      questionTitleWidth: "질문 제목 너비, px"
    },
    paneldynamic: {
      // [Auto-translated] "Panel name"
      name: "패널 이름",
      // [Auto-translated] "Panel title"
      title: "패널 제목",
      // [Auto-translated] "Panel description"
      description: "패널 설명",
      // [Auto-translated] "Entry display mode"
      displayMode: "엔트리 디스플레이 모드",
      // [Auto-translated] "Make the panel visible if"
      visibleIf: "다음과 같은 경우 패널을 표시합니다.",
      // [Auto-translated] "Make the panel required if"
      requiredIf: "다음과 같은 경우 패널을 필수로 만듭니다.",
      // [Auto-translated] "Move the panel to page"
      page: "패널을 페이지로 이동",
      // [Auto-translated] "Display the panel on a new line"
      startWithNewLine: "새 줄에 패널 표시",
      // [Auto-translated] "Panel collapse state"
      state: "패널 축소 상태",
      // [Auto-translated] "Inline panel width"
      width: "인라인 패널 너비",
      // [Auto-translated] "Minimum panel width"
      minWidth: "최소 패널 너비",
      // [Auto-translated] "Maximum panel width"
      maxWidth: "최대 패널 너비",
      // [Auto-translated] "Confirm entry removal"
      confirmDelete: "항목 제거 확인",
      // [Auto-translated] "Entry description pattern"
      templateDescription: "항목 설명 패턴",
      // [Auto-translated] "Entry title pattern"
      templateTitle: "항목 제목 패턴",
      // [Auto-translated] "Entry title placeholder"
      templateTitlePlaceholder: "항목 제목 자리표",
      // [Auto-translated] "Empty panel text"
      noEntriesText: "빈 패널 텍스트",
      // [Auto-translated] "Tab title pattern"
      templateTabTitle: "탭 제목 패턴",
      // [Auto-translated] "Tab title placeholder"
      tabTitlePlaceholder: "탭 제목 자리 표시자",
      // [Auto-translated] "Make an individual entry visible if"
      templateVisibleIf: "다음과 같은 경우 개별 항목을 표시합니다.",
      // [Auto-translated] "Number the panel"
      showNumber: "패널 번호 매기기",
      // [Auto-translated] "Panel title alignment"
      titleLocation: "패널 제목 정렬",
      // [Auto-translated] "Panel description alignment"
      descriptionLocation: "패널 설명 정렬",
      // [Auto-translated] "Question title alignment"
      templateQuestionTitleLocation: "질문 제목 정렬",
      // [Auto-translated] "Question title width"
      templateQuestionTitleWidth: "질문 제목 너비",
      // [Auto-translated] "Error message alignment"
      templateErrorLocation: "오류 메시지 맞춤",
      // [Auto-translated] "New entry location"
      newPanelPosition: "새로운 진입 위치",
      // [Auto-translated] "Entries per page"
      pageSize: "페이지당 항목 수",
      // [Auto-translated] "Allow users to sort entries"
      allowSort: "사용자가 항목을 정렬할 수 있게 합니다",
      // [Auto-translated] "Prevent duplicate responses in the following question"
      keyName: "다음 질문에서 중복 응답 방지"
    },
    question: {
      // [Auto-translated] "Question name"
      name: "질문 이름",
      // [Auto-translated] "Question title"
      title: "질문 제목",
      // [Auto-translated] "Question description"
      description: "질문 설명",
      // [Auto-translated] "Show the title and description"
      showTitle: "제목 및 설명 표시",
      // [Auto-translated] "Make the question visible if"
      visibleIf: "다음과 같은 경우 질문을 표시합니다.",
      // [Auto-translated] "Make the question required if"
      requiredIf: "다음과 같은 경우 질문을 필수로 만듭니다.",
      // [Auto-translated] "Move the question to page"
      page: "질문을 페이지로 이동",
      // [Auto-translated] "Question box collapse state"
      state: "질문 상자 축소 상태",
      // [Auto-translated] "Number this question"
      showNumber: "이 질문에 번호를 매기십시오.",
      // [Auto-translated] "Question title alignment"
      titleLocation: "질문 제목 정렬",
      // [Auto-translated] "Question description alignment"
      descriptionLocation: "질문 설명 정렬",
      // [Auto-translated] "Error message alignment"
      errorLocation: "오류 메시지 맞춤",
      // [Auto-translated] "Increase the inner indent"
      indent: "내부 들여쓰기 늘리기",
      // [Auto-translated] "Inline question width"
      width: "인라인 질문 너비",
      // [Auto-translated] "Minimum question width"
      minWidth: "최소 질문 너비",
      // [Auto-translated] "Maximum question width"
      maxWidth: "최대 질문 너비",
      // [Auto-translated] "Update input field value"
      textUpdateMode: "입력 필드 값 업데이트"
    },
    signaturepad: {
      // [Auto-translated] "Signature area width"
      signatureWidth: "서명 영역 너비",
      // [Auto-translated] "Signature area height"
      signatureHeight: "서명 영역 높이",
      // [Auto-translated] "Auto-scale the signature area"
      signatureAutoScaleEnabled: "서명 영역 자동 크기 조정",
      // [Auto-translated] "Show a placeholder within signature area"
      showPlaceholder: "서명 영역 내에 자리 표시자 표시",
      // [Auto-translated] "Placeholder text"
      placeholder: "자리 표시자 텍스트",
      // [Auto-translated] "Placeholder text in read-only or preview mode"
      placeholderReadOnly: "읽기 전용 또는 미리 보기 모드의 자리 표시자 텍스트",
      // [Auto-translated] "Show the Clear button within signature area"
      allowClear: "서명 영역 내에 지우기 버튼 표시",
      // [Auto-translated] "Minimum stroke width"
      penMinWidth: "최소 획 폭",
      // [Auto-translated] "Maximum stroke width"
      penMaxWidth: "최대 획 폭",
      // [Auto-translated] "Stroke color"
      penColor: "획 색상"
    },
    comment: {
      // [Auto-translated] "Input field height (in lines)"
      rows: "입력 필드 높이(줄)"
    },
    // "Question numbering"
    showQuestionNumbers: "질문 번호 표시",
    // "Question indexing type"
    questionStartIndex: "질문 시작 색인 (1, 2 또는 'A', 'a')",
    // [Auto-translated] "Expression"
    expression: {
      // [Auto-translated] "Expression name"
      name: "표현식 이름",
      // [Auto-translated] "Expression title"
      title: "표현식 제목",
      // [Auto-translated] "Expression description"
      description: "표현식 설명",
      // [Auto-translated] "Expression"
      expression: "식"
    },
    trigger: {
      // [Auto-translated] "Expression"
      expression: "식"
    },
    calculatedvalue: {
      // [Auto-translated] "Expression"
      expression: "식"
    },
    filter: {
      // [Auto-translated] "Question to filter"
      targetQuestion: "필터링할 질문",
      // [Auto-translated] "Filter fields"
      fields: "필터 필드",
      // [Auto-translated] "Show quick filters"
      showQuickFilters: "빠른 필터 보기",
      // [Auto-translated] "Show search bar"
      showSearchBar: "검색 표시줄 보기",
      // [Auto-translated] "Fields to search"
      searchFields: "검색할 필드",
      // [Auto-translated] "Search placeholder text"
      searchPlaceholder: "검색 자리 표시자 텍스트",
      // [Auto-translated] "Show the All Filters button"
      showAllFiltersButton: "모든 필터 표시 버튼",
      // [Auto-translated] "Filter presets"
      presets: "필터 프리셋",
      // [Auto-translated] "Default preset"
      defaultPreset: "기본 프리셋",
      // [Auto-translated] "Show presets"
      showPresets: "프리셋 표시",
      // [Auto-translated] "Allow users to edit presets"
      allowEditPresets: "사용자가 프리셋을 편집할 수 있도록 허용하기",
      // [Auto-translated] "Allow users to add presets"
      allowAddPresets: "사용자가 프리셋을 추가할 수 있도록 허용",
      // [Auto-translated] "Allow users to delete presets"
      allowDeletePresets: "사용자가 프리셋을 삭제할 수 있도록 허용"
    },
    filterpreset: {
      // [Auto-translated] "Preset name"
      name: "프리셋 이름",
      // [Auto-translated] "Preset title"
      title: "프리셋 제목",
      // [Auto-translated] "Filter expression"
      expression: "필터 표현식",
      // [Auto-translated] "Allow users to edit this preset"
      allowEdit: "사용자가 이 프리셋을 편집할 수 있도록 허용합니다.",
      // [Auto-translated] "Allow users to delete this preset"
      allowDelete: "사용자가 이 프리셋을 삭제하도록 허용합니다."
    },
    filterfield: {
      // [Auto-translated] "Field name"
      name: "필드 이름",
      // [Auto-translated] "Field title"
      title: "필드 타이틀",
      // [Auto-translated] "Available operators"
      operators: "사용 가능한 운영자",
      // [Auto-translated] "Show in quick filters"
      showInQuickFilters: "빠른 필터에서 표시"
    },
    sortcriterion: {
      // [Auto-translated] "Sort by"
      field: "정렬",
      // [Auto-translated] "Order"
      direction: "순서"
    },
    urlconditionitem: {
      // [Auto-translated] "Expression"
      expression: "표현"
    },
    htmlconditionitem: {
      // [Auto-translated] "Expression"
      expression: "표현"
    },
    // survey templates
    survey: {
      // [Auto-translated] "Survey title"
      title: "설문조사 제목",
      // [Auto-translated] "Survey description"
      description: "설문조사 설명",
      // [Auto-translated] "Make the survey read-only"
      readOnly: "설문조사를 읽기 전용으로 설정",
      // [Auto-translated] "Regional formats"
      regionalFormat: "지역 포맷"
    },
    page: {
      // [Auto-translated] "Page name"
      name: "페이지 이름",
      // [Auto-translated] "Page title"
      title: "페이지 제목",
      // [Auto-translated] "Page description"
      description: "페이지 설명",
      // [Auto-translated] "Make the page visible if"
      visibleIf: "다음과 같은 경우 페이지를 표시합니다.",
      // [Auto-translated] "Make the page required if"
      requiredIf: "다음과 같은 경우 페이지를 필수로 만듭니다.",
      // [Auto-translated] "Time limit to complete the page"
      timeLimit: "페이지 완료 시간 제한",
      // [Auto-translated] "Question order on the page"
      questionOrder: "페이지의 질문 순서"
    },
    matrixdropdowncolumn: {
      // [Auto-translated] "Column name"
      name: "열 이름",
      // [Auto-translated] "Column title"
      title: "열 제목",
      // [Auto-translated] "Prevent duplicate responses"
      isUnique: "중복 응답 방지",
      // [Auto-translated] "Column width"
      width: "열 너비",
      // [Auto-translated] "Minimum column width"
      minWidth: "최소 열 너비",
      // [Auto-translated] "Input field height (in lines)"
      rows: "입력 필드 높이(줄)",
      // [Auto-translated] "Make the column visible if"
      visibleIf: "다음과 같은 경우 열을 표시합니다.",
      // [Auto-translated] "Make the column required if"
      requiredIf: "다음과 같은 경우 열을 필수로 만듭니다.",
      // [Auto-translated] "Each option in a separate column"
      showInMultipleColumns: "별도의 열에 있는 각 옵션",
      // [Auto-translated] "Allow sorting by this column"
      allowSort: "이 열에 따라 정렬 허용"
    },
    matrixcolumn: {
      // [Auto-translated] "Clear others in the same row"
      isExclusive: "같은 행에 있는 다른 항목 지우기"
    },
    multipletextitem: {
      // [Auto-translated] "Name"
      name: "이름",
      // [Auto-translated] "Title"
      title: "타이틀"
    },
    masksettings: {
      // [Auto-translated] "Save masked value in survey results"
      saveMaskedValue: "설문조사 결과에 마스킹된 값 저장"
    },
    regionalformat: {
      // [Auto-translated] "Region"
      locale: "지역",
      // [Auto-translated] "Date pattern"
      datePattern: "날짜 패턴",
      // [Auto-translated] "Time pattern"
      timePattern: "시간 패턴",
      // [Auto-translated] "Decimal separator"
      decimalSeparator: "십진법 구분자",
      // [Auto-translated] "Thousands separator"
      thousandsSeparator: "천 구분자",
      // [Auto-translated] "Currency symbol"
      currencySymbol: "통화 기호",
      // [Auto-translated] "Currency pattern"
      currencyPattern: "통화 패턴"
    },
    patternmask: {
      // [Auto-translated] "Value pattern"
      pattern: "값 패턴"
    },
    datetimemask: {
      // [Auto-translated] "Minimum value"
      min: "최솟값",
      // [Auto-translated] "Maximum value"
      max: "최대값"
    },
    numericmask: {
      // [Auto-translated] "Allow negative values"
      allowNegativeValues: "음수 값 허용",
      // [Auto-translated] "Thousands separator"
      thousandsSeparator: "1000 단위 구분 기호",
      // [Auto-translated] "Decimal separator"
      decimalSeparator: "소수 구분 기호",
      // [Auto-translated] "Value precision"
      precision: "값 정밀도",
      // [Auto-translated] "Show trailing zeros"
      showTrailingZeros: "0 뒤에 있는 것을 보여줘",
      // [Auto-translated] "Minimum value"
      min: "최솟값",
      // [Auto-translated] "Maximum value"
      max: "최대값"
    },
    currencymask: {
      // [Auto-translated] "Currency symbol"
      currencySymbol: "통화 기호",
      // [Auto-translated] "Currency pattern"
      currencyPattern: "통화 패턴"
    },
    // [Auto-translated] "Clear others when selected"
    isExclusive: "선택하면 다른 항목 지우기",
    // [Auto-translated] "Display both text and value"
    showValue: "텍스트와 값 모두 표시",
    // [Auto-translated] "Require user to enter a comment"
    isCommentRequired: "사용자에게 주석 입력 요구",
    // "Display area height"
    imageHeight: "이미지 높이",
    // "Display area width"
    imageWidth: "이미지 너비",
    // "Join identifier"
    valueName: "값 이름",
    // [Auto-translated] "Default display value for dynamic texts"
    defaultDisplayValue: "동적 텍스트에 대한 기본 표시 값",
    // [Auto-translated] "Label alignment"
    rateDescriptionLocation: "레이블 정렬",
    // [Auto-translated] "Cell error message alignment"
    cellErrorLocation: "셀 오류 메시지 맞춤",
    // [Auto-translated] "Enabled"
    enabled: "사용",
    // [Auto-translated] "Disabled"
    disabled: "비활성화",
    // [Auto-translated] "Inherit"
    inherit: "물려받다",
    // [Auto-translated] "Clear"
    clear: "맑다",
    // [Auto-translated] "Set"
    set: "집합",
    // [Auto-translated] "Change"
    change: "잔돈",
    // "Close"
    close: "닫기",
    // "Delete"
    delete: "삭제",
    // "Add New"
    addNew: "새로 만들기",
    // "Click to add an item..."
    addItem: "항목을 추가하려면 클립하십시오.",
    // [Auto-translated] "Click to remove the item..."
    removeItem: "항목을 제거하려면 클릭하세요...",
    // [Auto-translated] "Add {0}"
    addItemAriaLabel: "추가{0}",
    // [Auto-translated] "Remove {0}"
    removeItemAriaLabel: "제거{0}",
    // [Auto-translated] "Drag the item"
    dragItem: "항목을 드래그합니다",
    // [Auto-translated] "Expand nested choices"
    expandNestedChoices: "중첩 선택 확장",
    // [Auto-translated] "Collapse nested choices"
    collapseNestedChoices: "붕괴 중첩 선택",
    // [Auto-translated] "Expand nested choices of {0}"
    expandNestedChoicesAriaLabel: "중첩된 선택지를 확장{0}",
    // [Auto-translated] "Collapse nested choices of {0}"
    collapseNestedChoicesAriaLabel: "중첩된 선택지 붕괴{0}",
    // [Auto-translated] "Show description"
    showDescription: "쇼 설명",
    // [Auto-translated] "Hide description"
    hideDescription: "숨기기 설명",
    // "Edit"
    edit: "편집",
    // [Auto-translated] "Done"
    doneEditing: "수행",
    // [Auto-translated] "Value is empty"
    emptyValue: "값이 비어 있습니다.",
    // "Manual Entry"
    fastEntry: "빠른 입력",
    // [Auto-translated] "Value '{0}' is not unique"
    fastEntryNonUniqueError: "'{0}' 값은 고유하지 않습니다.",
    // [Auto-translated] "Please limit the number of items from {0} to {1}"
    fastEntryChoicesCountError: "항목 수를 {0}개에서 {1}개로 제한하십시오.",
    // [Auto-translated] "Please enter at least {0} items"
    fastEntryChoicesMinCountError: "최소 {0} 항목을 입력하십시오.",
    // [Auto-translated] "Enter the list of choice options and their IDs in the following format:\n\nid|option\n\nA choice option ID is not visible to respondents and can be used in conditional rules."
    fastEntryPlaceholder: "선택 옵션 목록과 해당 ID를 다음 형식으로 입력합니다.\n\nid|옵션\n\n선택 옵션 ID는 응답자에게 표시되지 않으며 조건부 규칙에서 사용할 수 있습니다.",
    // [Auto-translated] "Please select the action"
    conditionActionEmpty: "작업을 선택하십시오.",
    // "Select a question..."
    conditionSelectQuestion: "질문 선택...",
    // [Auto-translated] "Select a page..."
    conditionSelectPage: "페이지 선택...",
    // [Auto-translated] "Select a panel..."
    conditionSelectPanel: "패널 선택...",
    // "Press ctrl+space to get expression completion hint"
    aceEditorHelp: "Ctrl+Space를 누르면 수식 자동 완성 힌트가 표시됩니다",
    // [Auto-translated] "Preview answers before submitting"
    showPreviewBeforeComplete: "제출 전에 답변을 미리 보기",
    // [Auto-translated] "Enabled by a condition"
    overridingPropertyPrefix: "조건에 의해 활성화됨",
    // [Auto-translated] "Reset"
    resetToDefaultCaption: "재설정",
    // "Please enter a value"
    propertyIsEmpty: "값을 입력하십시오",
    // [Auto-translated] "Please enter a unique value"
    propertyIsNoUnique: "고유한 값을 입력하십시오.",
    // [Auto-translated] "Please enter a unique name"
    propertyNameIsNotUnique: "고유한 이름을 입력하십시오.",
    // "Do not use reserved words: \"item\", \"choice\", \"panel\", \"row\"."
    propertyNameIsIncorrect: "예약어를 사용하지 마십시오: \"item\", \"choice\", \"panel\", \"row\".",
    // [Auto-translated] "No items"
    listIsEmpty: "아이템 없음",
    // [Auto-translated] "No choices"
    "listIsEmpty@choices": "선택의 여지가 없다",
    // [Auto-translated] "No custom rating values"
    "listIsEmpty@rateValues": "사용자 지정 등급 값은 없습니다",
    // [Auto-translated] "No custom labels"
    "listIsEmpty@customLabels": "커스텀 라벨은 없습니다",
    // [Auto-translated] "No areas"
    "listIsEmpty@areas": "구역 없음",
    // "No columns"
    "listIsEmpty@columns": "열이 없습니다",
    // [Auto-translated] "No layout columns"
    "listIsEmpty@gridLayoutColumns": "레이아웃 칼럼은 없습니다",
    // "No rows"
    "listIsEmpty@rows": "행이 없습니다",
    // [Auto-translated] "No validation rules"
    "listIsEmpty@validators": "검증 규칙은 없습니다",
    // [Auto-translated] "No custom variables"
    "listIsEmpty@calculatedValues": "사용자 지정 변수 없음",
    // [Auto-translated] "No triggers"
    "listIsEmpty@triggers": "트리거가 없어요",
    // [Auto-translated] "No conditional markup"
    "listIsEmpty@completedHtmlOnCondition": "조건부 마크업 없음",
    // [Auto-translated] "No links"
    "listIsEmpty@navigateToUrlOnCondition": "링크 없음",
    // [Auto-translated] "No pages"
    "listIsEmpty@pages": "부지 없어",
    // [Auto-translated] "No sort levels"
    "listIsEmpty@sortCriteria": "분류 없는 레벨",
    // [Auto-translated] "No presets"
    "listIsEmpty@filterPresets": "프리셋 없음",
    // [Auto-translated] "No fields"
    "listIsEmpty@filterFields": "필드 없음",
    // [Auto-translated] "Add choice"
    "addNew@choices": "선택권 추가로",
    // [Auto-translated] "Add rating value"
    "addNew@rateValues": "평가 가치 추가",
    // [Auto-translated] "Add label"
    "addNew@customLabels": "라벨 추가하기",
    // [Auto-translated] "Add area"
    "addNew@areas": "면적 추가",
    // [Auto-translated] "Add column"
    "addNew@columns": "열 추가",
    // [Auto-translated] "Add row"
    "addNew@rows": "행 추가하기",
    // [Auto-translated] "Add rule"
    "addNew@validators": "규칙 추가",
    // [Auto-translated] "Add variable"
    "addNew@calculatedValues": "변수 추가",
    // [Auto-translated] "Add trigger"
    "addNew@triggers": "트리거 추가하세요",
    // [Auto-translated] "Add markup"
    "addNew@completedHtmlOnCondition": "마크업 추가하기",
    // [Auto-translated] "Add link"
    "addNew@navigateToUrlOnCondition": "링크 추가하기",
    // [Auto-translated] "Add page"
    "addNew@pages": "페이지 추가",
    // [Auto-translated] "Add sort level"
    "addNew@sortCriteria": "정렬 단계 추가",
    // [Auto-translated] "Add preset"
    "addNew@filterPresets": "프리셋 추가",
    // [Auto-translated] "Add field"
    "addNew@filterFields": "필드 추가",
    // "Value"
    value: "값",
    // "Text"
    text: "텍스트",
    // [Auto-translated] "Image or video file URL"
    imageLink: "이미지 또는 동영상 파일 URL",
    // [Auto-translated] "URL"
    url: "URL",
    // "Path to data"
    path: "경로",
    choicesbyurl: {
      // [Auto-translated] "Web service URL"
      url: "웹 서비스 URL",
      // [Auto-translated] "Get value to store from the following property"
      valueName: "다음 속성에서 저장할 값 가져오기"
    },
    // "Get value to display from the following property"
    titleName: "제목 이름",
    // [Auto-translated] "Get file URLs from the following property"
    imageLinkName: "다음 속성에서 파일 URL 가져오기",
    // [Auto-translated] "Accept empty response"
    allowEmptyResponse: "빈 응답 수락",
    // [Auto-translated] "Survey Title"
    surveyTitlePlaceholder: "설문조사 제목",
    // [Auto-translated] "Page {num}"
    pageTitlePlaceholder: "페이지 {num}",
    // [Auto-translated] "Panel Title"
    panelTitlePlaceholder: "패널 제목",
    // [Auto-translated] "Start Page"
    startPageTitlePlaceholder: "시작 페이지",
    // [Auto-translated] "Description"
    descriptionPlaceholder: "묘사",
    // [Auto-translated] "Description"
    surveyDescriptionPlaceholder: "묘사",
    // [Auto-translated] "Description"
    pageDescriptionPlaceholder: "묘사",
    // [Auto-translated] "Wrap choices"
    textWrapEnabled: "줄 바꿈 선택",
    // "Enable the \"Other\" option"
    showOtherItem: "다른 항목이 있습니다",
    // "Rename the \"Other\" option"
    otherText: "기타 항목 텍스트",
    // [Auto-translated] "Enable the \"None\" option"
    showNoneItem: "\"없음\" 옵션 활성화",
    // [Auto-translated] "Enable the \"Refuse to Answer\" option"
    showRefuseItem: "\"응답 거부\" 옵션을 활성화합니다.",
    // [Auto-translated] "Enable the \"Don't Know\" option"
    showDontKnowItem: "\"모름\" 옵션 활성화",
    // [Auto-translated] "Rename the \"None\" option"
    noneText: "\"없음\" 옵션 이름 바꾸기",
    // [Auto-translated] "Enable the \"Select All\" option"
    showSelectAllItem: "\"모두 선택\" 옵션을 활성화합니다.",
    // [Auto-translated] "Rename the \"Select All\" option"
    selectAllText: "\"모두 선택\" 옵션 이름 바꾸기",
    // [Auto-translated] "Minimum value for auto-generated items"
    choicesMin: "자동 생성된 항목의 최소값",
    // [Auto-translated] "Maximum value for auto-generated items"
    choicesMax: "자동 생성된 항목의 최대값",
    // [Auto-translated] "Step value for auto-generated items"
    choicesStep: "자동 생성 항목의 단계 값",
    // "Name"
    name: "이름",
    // "Title"
    title: "제목",
    // "Cell input type"
    cellType: "셀 유형",
    // "Column count"
    colCount: "열 개수",
    // "Choice order"
    choicesOrder: "항목 순서 선택",
    // [Auto-translated] "Allow custom choices"
    allowCustomChoices: "사용자 지정 선택 허용",
    // [Auto-translated] "\"Create Custom Choice\" command text"
    createCustomChoiceText: "\"Create Custom Choice\" 명령어 텍스트",
    // "Visible"
    visible: "보입니까??",
    // "Required"
    isRequired: "필수입니까?",
    // [Auto-translated] "Require a positive answer"
    requireTrue: "긍정적인 답변을 요구하세요",
    // [Auto-translated] "Mark as required"
    markRequired: "필요에 따라 표시",
    // [Auto-translated] "Remove the required mark"
    removeRequiredMark: "필요한 표시를 제거하십시오",
    // [Auto-translated] "Require an answer in each row"
    eachRowRequired: "각 행에 답변 요구",
    // [Auto-translated] "Prevent duplicate responses in rows"
    eachRowUnique: "행의 중복 응답 방지",
    // "Error message for required questions"
    requiredErrorText: "\"필수\" 오류 메시지",
    // [Auto-translated] "Error message when Yes is required"
    requireTrueErrorText: "예 입력이 필요할 때 오류 메시지",
    // "Display the question on a new line"
    startWithNewLine: "새 줄로 시작하겠습니까?",
    // "Rows"
    rows: "행 수",
    // [Auto-translated] "Columns"
    cols: "열",
    // "Placeholder text within input field"
    placeholder: "입력 자리 표시자 ",
    // "Show preview area"
    showPreview: "이미지 미리보기가 표시됩니까?",
    // "Store file content in JSON result as text"
    storeDataAsText: "파일 내용을 JSON 결과에 텍스트로 저장",
    // "Maximum file size (in bytes)"
    maxSize: "최대 파일 크기(bytes)",
    // [Auto-translated] "Maximum number of files"
    maxFiles: "최대 파일 수",
    // "Row count"
    rowCount: "행 수",
    // [Auto-translated] "Rows per page"
    pageSize: "페이지당 행 수",
    // [Auto-translated] "Allow users to sort rows"
    allowSort: "사용자가 행을 정렬할 수 있게 합니다",
    // [Auto-translated] "Maximum sort levels"
    maxSortLevel: "최대 정렬 단계",
    // [Auto-translated] "Default sort order"
    sortCriteria: "기본 정렬 순서",
    // [Auto-translated] "Show sort bar"
    showSortBar: "쇼 정렬 바",
    // "Columns layout"
    columnLayout: "열 위치",
    // "\"Add Row\" button alignment"
    addRowButtonLocation: "행 버튼 위치 추가",
    // [Auto-translated] "Transpose rows to columns"
    transposeData: "행을 열로 바꾸기",
    // "\"Add Row\" button text"
    addRowText: "행 버튼 텍스트 추가",
    // "\"Remove Row\" button text"
    removeRowText: "행 버튼 텍스트 제거",
    // [Auto-translated] "Input field title pattern"
    singleInputTitleTemplate: "입력 필드 제목 패턴",
    // [Auto-translated] "Minimum rating value"
    rateMin: "최소 등급 값",
    // [Auto-translated] "Maximum rating value"
    rateMax: "최대 등급 값",
    // [Auto-translated] "Step value"
    rateStep: "단계 값",
    // "Minimum value label"
    minRateDescription: "최소 설명 길이",
    // "Maximum value label"
    maxRateDescription: "최대 설명 길이",
    // "Input type"
    inputType: "입력 유형",
    // "Default Answer"
    defaultValue: "기본값",
    // "Default texts"
    cellsDefaultRow: "기본 셀 텍스트",
    // [Auto-translated] "Maximum character limit"
    maxLength: "최대 글자 수 제한",
    // [Auto-translated] "and"
    and: "그리고",
    // [Auto-translated] "or"
    or: "또는",
    // "Remove"
    remove: "제거",
    // [Auto-translated] "Add Condition"
    addCondition: "조건 추가",
    // [Auto-translated] "Select a question to start configuring conditions."
    emptyLogicPopupMessage: "질문을 선택하여 조건 구성을 시작합니다.",
    // [Auto-translated] "If"
    if: "면",
    // [Auto-translated] "then"
    then: "그러면",
    // [Auto-translated] "Target question"
    setToName: "대상 질문",
    // [Auto-translated] "Question to copy answer from"
    fromName: "답변을 복사할 질문",
    // [Auto-translated] "Question to skip to"
    gotoName: "건너뛸 질문",
    // [Auto-translated] "Rule is incorrect"
    ruleIsNotSet: "규칙이 올바르지 않습니다.",
    // [Auto-translated] "Add to the survey results"
    includeIntoResult: "설문조사 결과에 추가",
    // [Auto-translated] "Calculate only on survey completion"
    calculateOnComplete: "설문 완료 시에만 계산",
    // "Make the title and description visible"
    showTitle: "제목 표시/숨김",
    // "Select a survey language"
    locale: "기본 언어",
    // [Auto-translated] "Select device type"
    simulator: "장치 유형 선택",
    // [Auto-translated] "Switch to landscape orientation"
    landscapeOrientation: "가로 방향으로 전환",
    // [Auto-translated] "Switch to portrait orientation"
    portraitOrientation: "세로 방향으로 전환",
    // "Clear hidden question values"
    clearInvisibleValues: "보이지 않는 값 지우기",
    // "Limit to one response"
    cookieName: "쿠키 이름(로컬에서 설문 조사를 두 번 사용하지 않도록 설정)",
    // "Auto-save survey progress on page change"
    partialSendEnabled: "다음 페이지에서 설문 조사 결과 보내기",
    // "Save the \"Other\" option value as a separate property"
    storeOthersAsComment: "다른 사용자의 값을 별도의 필드에 저장",
    // "Show page titles"
    showPageTitles: "페이지 제목 표시",
    // "Show page numbers"
    showPageNumbers: "페이지 번호 표시",
    // "\"Previous Page\" button text"
    pagePrevText: "이전 페이지 버튼 텍스트",
    // "\"Next Page\" button text"
    pageNextText: "다음 페이지 버튼 텍스트",
    // "\"Complete Survey\" button text"
    completeText: "완료 버튼 텍스트",
    // [Auto-translated] "\"Preview Answers\" button text"
    previewText: "\"답안 미리보기\" 버튼 텍스트",
    // [Auto-translated] "Show the preview page in navigation"
    showPreviewInNavigation: "탐색 화면에서 미리보기 페이지 표시",
    // [Auto-translated] "Preview page title in navigation"
    previewNavigationTitle: "탐색에서 페이지 제목 미리보기",
    // [Auto-translated] "\"Edit Answer\" button text"
    editText: "\"답안 편집\" 버튼 텍스트",
    // "\"Start Survey\" button text"
    startSurveyText: "시작 버튼 텍스트",
    // "Show navigation buttons"
    showNavigationButtons: "탐색 버튼 표시 (기본 탐색)",
    // [Auto-translated] "Navigation buttons alignment"
    navigationButtonsLocation: "탐색 단추 정렬",
    // "Show the \"Previous Page\" button"
    showPrevButton: "이전 버튼 표시 (사용자가 이전 페이지로 돌아갈 수 있음)",
    // "First page is a start page"
    firstPageIsStartPage: "설문지의 첫 번째 페이지는 시작 페이지입니다",
    // "Show the \"Thank You\" page"
    showCompletePage: "끝 부분에 완료된 페이지 표시 (완료된 HTML)",
    // "Auto-advance to the next page"
    autoAdvanceEnabled: "모든 질문에 응답 후 자동으로 다음 페이지로 이동",
    // [Auto-translated] "Complete the survey automatically"
    autoAdvanceAllowComplete: "설문조사 자동 완성",
    // "Show the progress bar"
    showProgressBar: "진행률 막대 표시",
    // [Auto-translated] "Progress bar alignment"
    progressBarLocation: "진행률 표시줄 맞춤",
    // "Question title alignment"
    questionTitleLocation: "질문 제목 위치",
    // "Question title width"
    questionTitleWidth: "질문 제목 너비",
    // "Required symbol(s)"
    requiredMark: "질문에 필요한 기호",
    // "Question title template, default is: '{no}. {require} {title}'"
    questionTitleTemplate: "질문 제목 템플릿입니다. 기본값: '{no}. {require} {title}'",
    // "Error message alignment"
    questionErrorLocation: "질문 위치 오류",
    // "Focus first question on a new page"
    autoFocusFirstQuestion: "페이지 변경시 첫 번째 질문에 초점",
    // [Auto-translated] "Enable choice shortcuts"
    choiceShortcutsEnabled: "선택 단축키를 활성화하세요",
    // [Auto-translated] "Show formatting toolbar"
    toolbarVisibility: "서식 도구 모음 표시",
    // [Auto-translated] "Show keyboard hints"
    showKeyboardHints: "키보드 힌트 보여주기",
    // "Question order"
    questionOrder: "페이지의 요소 순서",
    // "Time limit to complete the survey"
    timeLimit: "설문 조사를 마칠 수있는 최대 시간",
    // "Time limit to complete one page"
    timeLimitPerPage: "설문 조사에서 페이지를 마칠 수있는 최대 시간",
    // [Auto-translated] "Use a timer"
    showTimer: "타이머 사용",
    // "Timer alignment"
    timerLocation: "타이머 패널 표시",
    // "Timer mode"
    timerInfoMode: "타이머 패널 모드 표시",
    // "Enable entry addition"
    allowAddPanel: "패널 추가 허용",
    // "Enable entry removal"
    allowRemovePanel: "패널 제거 허용",
    // "\"Add Entry\" button text"
    addPanelText: "패널 텍스트 추가",
    // "\"Remove Entry\" button text"
    removePanelText: "패널 텍스트 삭제",
    // "Show all elements on one page"
    isSinglePage: "한 페이지에 모든 요소 표시",
    // [Auto-translated] "HTML markup"
    html: "HTML 마크업",
    // [Auto-translated] "Answer"
    setValue: "대답",
    // [Auto-translated] "Storage format"
    dataFormat: "저장 형식",
    // [Auto-translated] "Enable row addition"
    allowAddRows: "행 추가 사용",
    // [Auto-translated] "Enable row removal"
    allowRemoveRows: "행 제거 사용",
    // [Auto-translated] "Enable row reordering"
    allowRowReorder: "행 재정렬 사용",
    // [Auto-translated] "Does not apply if you specify the exact display area width or height."
    responsiveImageSizeHelp: "정���한 표시 영역 너비 또는 높이를 지정하는 경우에는 적용되지 않습니다.",
    // [Auto-translated] "Minimum display area width"
    minImageWidth: "최소 표시 영역 너비",
    // [Auto-translated] "Maximum display area width"
    maxImageWidth: "최대 디스플레이 영역 너비",
    // [Auto-translated] "Minimum display area height"
    minImageHeight: "최소 표시 영역 높이",
    // [Auto-translated] "Maximum display area height"
    maxImageHeight: "최대 디스플레이 영역 높이",
    // [Auto-translated] "Minimum value"
    minValue: "최소값",
    // [Auto-translated] "Maximum value"
    maxValue: "최대값",
    // [Auto-translated] "Case insensitive"
    caseInsensitive: "대소문자 구분 안 함",
    // [Auto-translated] "Minimum length (in characters)"
    minLength: "최소 길이(문자)",
    // [Auto-translated] "Allow digits"
    allowDigits: "숫자 허용",
    // [Auto-translated] "Minimum count"
    minCount: "최소 개수",
    // [Auto-translated] "Maximum count"
    maxCount: "최대 개수",
    // [Auto-translated] "Regular expression"
    regex: "정규식",
    surveyvalidator: {
      // [Auto-translated] "Notification message for invalid input"
      text: "잘못된 입력에 대한 알림 메시지",
      // [Auto-translated] "Valid when"
      expression: "유효한 경우는",
      // [Auto-translated] "Notification type"
      notificationType: "알림 유형",
      // [Auto-translated] "Maximum length (in characters)"
      maxLength: "최대 길이(문자)"
    },
    // [Auto-translated] "Total row header"
    totalText: "총 행 머리글",
    // [Auto-translated] "Aggregation method"
    totalType: "집계 방법",
    // [Auto-translated] "Total value expression"
    totalExpression: "총값 표현식",
    // [Auto-translated] "Total value display format"
    totalDisplayStyle: "총액 표시 형식",
    // [Auto-translated] "Currency"
    totalCurrency: "통화",
    // [Auto-translated] "Formatted string"
    totalFormat: "서식이 지정된 문자열",
    // [Auto-translated] "Survey logo"
    logo: "설문조사 로고",
    // [Auto-translated] "Survey layout"
    questionsOnPageMode: "현장조사 레이아웃",
    // [Auto-translated] "Restrict answer length"
    maxTextLength: "답변 길이 제한",
    // [Auto-translated] "Restrict comment length"
    maxCommentLength: "주석 길이 제한",
    // [Auto-translated] "Comment area height (in lines)"
    commentAreaRows: "주석 영역 높이(줄)",
    // [Auto-translated] "Auto-expand text areas"
    autoGrowComment: "텍스트 영역 자동 확장",
    // [Auto-translated] "Allow users to resize text areas"
    allowResizeComment: "사용자가 텍스트 영역의 크기를 조정할 수 있도록 허용",
    // "Update input field values"
    textUpdateMode: "텍스트 질문 값 업데이트",
    // [Auto-translated] "Input mask type"
    maskType: "입력 마스크 유형",
    // [Auto-translated] "Set focus on the first invalid answer"
    autoFocusFirstError: "첫 번째 오답에 포커스 설정",
    // [Auto-translated] "Run validation"
    checkErrorsMode: "유효성 검사 실행",
    // [Auto-translated] "Validate empty fields on lost focus"
    validateVisitedEmptyFields: "초점이 손실된 빈 필드 유효성 검사",
    // [Auto-translated] "Redirect to an external link after submission"
    navigateToUrl: "제출 후 외부 링크로 리디렉션",
    // [Auto-translated] "Dynamic external link"
    navigateToUrlOnCondition: "동적 외부 링크",
    // [Auto-translated] "Markup to show if the user already filled out this survey"
    completedBeforeHtml: "사용자가 이미 이 설문조사를 작성했는지 여부를 표시하는 마크업",
    // [Auto-translated] "\"Thank You\" page markup"
    completedHtml: "\"감사합니다\" 페이지 마크업",
    // [Auto-translated] "Dynamic \"Thank You\" page markup"
    completedHtmlOnCondition: "동적 \"감사합니다\" 페이지 마크업",
    // [Auto-translated] "Markup to show while survey model is loading"
    loadingHtml: "측량 모델이 로드되는 동안 표시할 마크업",
    // [Auto-translated] "Comment area text"
    commentText: "주석 영역 텍스트",
    // [Auto-translated] "Autocomplete type"
    autocomplete: "자동 완성 유형",
    // "Label for \"True\""
    labelTrue: "\"True\" 레이블",
    // "Label for \"False\""
    labelFalse: "\"거짓\" 레이블",
    // "Show the Clear button"
    allowClear: "지우기 단추 표시",
    // [Auto-translated] "Search mode"
    searchMode: "검색 모드",
    // [Auto-translated] "Display format"
    displayStyle: "표시 형식",
    // [Auto-translated] "Formatted string"
    format: "서식이 지정된 문자열",
    // [Auto-translated] "Maximum fractional digits"
    maximumFractionDigits: "최대 소수 자릿수",
    // [Auto-translated] "Minimum fractional digits"
    minimumFractionDigits: "최소 소수 자릿수",
    // [Auto-translated] "Display grouping separators"
    useGrouping: "그룹화 구분 기호 표시",
    // [Auto-translated] "Enable multiple file upload"
    allowMultiple: "여러 파일 업로드 사용",
    // [Auto-translated] "Preview uploaded images"
    allowImagesPreview: "업로드된 이미지 미리보기",
    // [Auto-translated] "Accepted file categories"
    acceptedCategories: "허용되는 파일 분류",
    // [Auto-translated] "Additional file extensions"
    acceptedTypes: "추가 파일 확장자",
    // [Auto-translated] "Wait for upload to complete"
    waitForUpload: "업로드가 완료될 때까지 기다리십시오.",
    // [Auto-translated] "Row details alignment"
    detailPanelMode: "행 세부 정보 정렬",
    // [Auto-translated] "Minimum number of rows"
    minRowCount: "최소 행 수",
    // [Auto-translated] "Maximum number of rows"
    maxRowCount: "최대 행 수",
    // [Auto-translated] "Row count expression"
    rowCountExpression: "행 수 표현식",
    // "Confirm row removal"
    confirmDelete: "행 삭제 확인",
    // [Auto-translated] "Confirmation message"
    confirmDeleteText: "확인 메시지",
    // [Auto-translated] "Initial number of entries"
    panelCount: "초기 항목 수",
    // [Auto-translated] "Minimum number of entries"
    minPanelCount: "최소 참가 작가",
    // [Auto-translated] "Maximum number of entries"
    maxPanelCount: "최대 출품작 수",
    // [Auto-translated] "Entry count expression"
    panelCountExpression: "항목 수 표현식",
    // [Auto-translated] "Initial entry state"
    panelsState: "초기 진입 상태",
    // [Auto-translated] "\"Previous Entry\" button text"
    prevPanelText: "\"이전 항목\" 버튼 텍스트",
    // [Auto-translated] "\"Next Entry\" button text"
    nextPanelText: "\"다음 항목\" 버튼 텍스트",
    // [Auto-translated] "\"Remove Entry\" button alignment"
    removePanelButtonLocation: "\"항목 제거\" 버튼 정렬",
    // [Auto-translated] "Hide the question if it has no rows"
    hideIfRowsEmpty: "행이 없는 경우 질문 숨기기",
    // [Auto-translated] "Hide columns if there are no rows"
    hideColumnsIfEmpty: "행이 없는 경우 열 숨기기",
    // [Auto-translated] "Custom rating values"
    rateValues: "맞춤 평점 값",
    // [Auto-translated] "Rating count"
    rateCount: "등급 수",
    // [Auto-translated] "Rating configuration"
    autoGenerate: "등급 구성",
    slider: {
      // [Auto-translated] "Min value"
      min: "최소값",
      // [Auto-translated] "Max value"
      max: "최대값",
      // [Auto-translated] "Step value"
      step: "단계 값",
      // [Auto-translated] "Show scale labels"
      showLabels: "축척 레이블 표시",
      // [Auto-translated] "Show tooltips"
      tooltipVisibility: "툴팁 표시",
      // [Auto-translated] "Allow thumb crossing"
      allowSwap: "엄지 교차점 허용",
      // [Auto-translated] "Number of auto-generated labels"
      labelCount: "자동 생성된 레이블의 수",
      // [Auto-translated] "Min value expression"
      minValueExpression: "최소값 표현식",
      // [Auto-translated] "Max value expression"
      maxValueExpression: "최대 값 표현식",
      // [Auto-translated] "Scale labels configuration"
      autoGenerate: "레이블 구성 크기 조정",
      // [Auto-translated] "Slider type"
      sliderType: "슬라이더 유형",
      // [Auto-translated] "Min range length"
      minRangeLength: "최소 범위 길이",
      // [Auto-translated] "Max range length"
      maxRangeLength: "최대 범위 길이",
      // [Auto-translated] "Custom labels"
      customLabels: "사용자 지정 레이블",
      // [Auto-translated] "Label format"
      labelFormat: "라벨 형식",
      // [Auto-translated] "Tooltip format"
      tooltipFormat: "툴팁 형식"
    },
    imagemap: {
      // [Auto-translated] "Image URL"
      imageLink: "이미지 URL",
      // [Auto-translated] "Areas"
      areas: "지역",
      // [Auto-translated] "Allow multiple selections"
      multiSelect: "여러 선택 허용",
      // [Auto-translated] "Value property name"
      valuePropertyName: "가치 부동산 이름",
      // [Auto-translated] "Shape"
      shape: "형태",
      // [Auto-translated] "Idle fill color"
      idleFillColor: "유휴 채우기 색상",
      // [Auto-translated] "Idle stroke color"
      idleStrokeColor: "유휴 획 색상",
      // [Auto-translated] "Idle stroke width"
      idleStrokeWidth: "아이들 스트로크 폭",
      // [Auto-translated] "Hover fill color"
      hoverFillColor: "호버 필 색상",
      // [Auto-translated] "Hover stroke color"
      hoverStrokeColor: "호버 획 색상",
      // [Auto-translated] "Hover stroke width"
      hoverStrokeWidth: "호버 스트로크 폭",
      // [Auto-translated] "Selected fill color"
      selectedFillColor: "선택된 채우기 색상",
      // [Auto-translated] "Selected stroke color"
      selectedStrokeColor: "선택된 획 색상",
      // [Auto-translated] "Selected stroke width"
      selectedStrokeWidth: "선택된 획 폭",
      // [Auto-translated] "Maximum selected areas"
      maxSelectedAreas: "최대 선택 구역",
      // [Auto-translated] "Minimum selected areas"
      minSelectedAreas: "최소 선택 구역"
    },
    imagemaparea: {
      // [Auto-translated] "Value"
      value: "가치",
      // [Auto-translated] "Shape"
      shape: "형태",
      // [Auto-translated] "Coordinates"
      coords: "좌표",
      // [Auto-translated] "Idle fill color"
      idleFillColor: "유휴 채우기 색상",
      // [Auto-translated] "Idle stroke color"
      idleStrokeColor: "유휴 획 색상",
      // [Auto-translated] "Idle stroke width"
      idleStrokeWidth: "아이들 스트로크 폭",
      // [Auto-translated] "Hover fill color"
      hoverFillColor: "호버 필 색상",
      // [Auto-translated] "Hover stroke color"
      hoverStrokeColor: "호버 획 색상",
      // [Auto-translated] "Hover stroke width"
      hoverStrokeWidth: "호버 스트로크 폭",
      // [Auto-translated] "Selected fill color"
      selectedFillColor: "선택된 채우기 색상",
      // [Auto-translated] "Selected stroke color"
      selectedStrokeColor: "선택된 획 색상",
      // [Auto-translated] "Selected stroke width"
      selectedStrokeWidth: "선택된 획 폭"
    },
    file: {
      // [Auto-translated] "Image height"
      imageHeight: "이미지 높이",
      // [Auto-translated] "Image width"
      imageWidth: "이미지 너비",
      // [Auto-translated] "Confirm file deletion"
      confirmDelete: "파일 삭제 확인"
    },
    // [Auto-translated] "Hide the question if it has no choices"
    hideIfChoicesEmpty: "선택의 여지가 없는 경우 질문을 숨깁니다.",
    // "Minimum width"
    minWidth: "최소 너비(CSS에서 허용하는 값)",
    // "Maximum width"
    maxWidth: "최대 너비(CSS에서 허용하는 값)",
    // "Width"
    width: "너비(CSS에서 허용하는 값)",
    // [Auto-translated] "Show column headers"
    showHeader: "열 머리글 표시",
    // [Auto-translated] "Show horizontal scrollbar"
    horizontalScroll: "가로 스크롤 막대 표시",
    // [Auto-translated] "Minimum column width"
    columnMinWidth: "최소 열 너비",
    // [Auto-translated] "Row header width"
    rowTitleWidth: "행 머리글 너비",
    // "Value to store when \"True\" is selected"
    valueTrue: "\"True\"를 선택했을 때 저장할 값",
    // "Value to store when \"False\" is selected"
    valueFalse: "\"False\"를 선택했을 때 저장할 값",
    // "\"Value is below minimum\" error message"
    minErrorText: "\"값이 최소값 미만입니다.\" 오류 메시지",
    // "\"Value exceeds maximum\" error message"
    maxErrorText: "\"값이 최대값을 초과합니다.\" 오류 메시지",
    // [Auto-translated] "\"Value does not match step size\" error message"
    stepErrorText: "\"값이 스텝 사이즈와 일치하지 않음\" 오류 메시지",
    // "\"Empty comment\" error message"
    otherErrorText: "'빈 댓글' 오류 메시지",
    // "Error message for duplicate responses"
    keyDuplicationError: "\"고유하지 않은 키 값\" 오류 메시지",
    // [Auto-translated] "Minimum choices to select"
    minSelectedChoices: "선택할 수 있는 최소 선택 항목",
    // [Auto-translated] "Maximum choices to select"
    maxSelectedChoices: "선택할 수 있는 최대 선택 항목",
    // [Auto-translated] "Logo width"
    logoWidth: "로고 폭",
    // [Auto-translated] "Logo height"
    logoHeight: "로고 높이",
    // "Read-only"
    readOnly: "읽기 전용",
    // [Auto-translated] "Read-only mode"
    readOnlyMode: "읽기 전용 모드",
    // [Auto-translated] "Disable the read-only mode if"
    enableIf: "다음과 같은 경우 읽기 전용 모드를 비활성화합니다.",
    // "\"No rows\" message"
    noRowsText: "'행 없음' 메시지",
    // [Auto-translated] "Separate special choices"
    separateSpecialChoices: "별도의 특별 선택",
    // [Auto-translated] "Copy choices from the following question"
    choicesFromQuestion: "다음 질문에서 선택 항목을 복사합니다.",
    // [Auto-translated] "Which choice options to copy"
    choicesFromQuestionMode: "복사할 선택 옵션",
    // [Auto-translated] "Use values from the following matrix column or panel question as choice IDs"
    choiceValuesFromQuestion: "다음 행렬 열 또는 패널 질문의 값을 선택 ID로 사용합니다.",
    // [Auto-translated] "Use values from the following matrix column or panel question as choice texts"
    choiceTextsFromQuestion: "다음 행렬 열 또는 패널 질문의 값을 선택 텍스트로 사용합니다.",
    // [Auto-translated] "Display page titles in the progress bar"
    progressBarShowPageTitles: "진행률 표시줄에 페이지 제목 표시",
    // [Auto-translated] "Display navigation text in the progress bar"
    progressBarShowNavigationText: "진행 바에 내비게이션 텍스트를 표시하세요",
    // [Auto-translated] "Navigation text alignment"
    progressBarNavigationTextLocation: "내비게이션 텍스트 정렬",
    // [Auto-translated] "Display page numbers in the progress bar"
    progressBarShowPageNumbers: "진행률 표시줄에 페이지 번호 표시",
    // [Auto-translated] "Add a comment box"
    showCommentArea: "주석 상자 추가",
    // [Auto-translated] "Placeholder text for the comment box"
    commentPlaceholder: "주석 상자의 자리 표시자 텍스트",
    // [Auto-translated] "Show the labels as extreme values"
    displayRateDescriptionsAsExtremeItems: "레이블을 극단값으로 표시",
    // [Auto-translated] "Row order"
    rowOrder: "행 순서",
    // [Auto-translated] "Nested column count"
    columnColCount: "중첩된 열 개수",
    // [Auto-translated] "Correct Answer"
    correctAnswer: "정답",
    // [Auto-translated] "Default Values"
    defaultPanelValue: "기본값",
    // [Auto-translated] "Cell Texts"
    cells: "셀 텍스트",
    // [Auto-translated] "Select a file or paste a file link..."
    fileInputPlaceholder: "파일 선택 또는 파일 링크 붙여넣기...",
    // "Prevent duplicate responses in the following column"
    keyName: "키 열",
    itemvalue: {
      // [Auto-translated] "Make the option visible if"
      visibleIf: "다음과 같은 경우 옵션을 표시합니다.",
      // [Auto-translated] "Make the option selectable if"
      enableIf: "다음과 같은 경우 옵션을 선택할 수 있도록 합니다."
    },
    "itemvalue@rows": {
      // [Auto-translated] "Make the row visible if"
      visibleIf: "다음과 같은 경우 행을 표시합니다.",
      // [Auto-translated] "Make the row editable if"
      enableIf: "다음과 같은 경우 행을 편집 가능하게 만듭니다."
    },
    imageitemvalue: {
      // "Alt text"
      text: "대체 텍스트"
    },
    // [Auto-translated] "Logo alignment"
    logoPosition: "로고 정렬",
    // [Auto-translated] "Preview mode"
    previewMode: "미리보기 모드",
    // [Auto-translated] "Enable grid layout"
    gridLayoutEnabled: "그리드 레이아웃 활성화",
    // [Auto-translated] "Grid columns"
    gridLayoutColumns: "그리드 열",
    // [Auto-translated] "Mask settings"
    maskSettings: "마스크 설정",
    // [Auto-translated] "Row details error message alignment"
    detailErrorLocation: "행 세부사항 오류 메시지 정렬",
    // Creator tabs
    tabs: {
      // "General"
      general: "일반",
      // "HTML Editor"
      html: "Html 편집기",
      // "Columns"
      columns: "열",
      // "Rows"
      rows: "행",
      // [Auto-translated] "Entries"
      entries: "출전",
      // "Choice Options"
      choices: "선택",
      // "Items"
      items: "항목",
      // "Visible If"
      visibleIf: "조건 충족시 보기",
      // "Editable If"
      enableIf: "조건 충족시 허용",
      // [Auto-translated] "Required If"
      requiredIf: "다음과 같은 경우 필수입니다.",
      // "Rating Values"
      rateValues: "길이 값",
      // [Auto-translated] "Slider Settings"
      sliderSettings: "슬라이더 설정",
      // [Auto-translated] "Filter Settings"
      filterSettings: "필터 설정",
      // [Auto-translated] "Filter Presets"
      filterPresets: "필터 프리셋",
      // "Choices from a Web Service"
      choicesByUrl: "웹에서 선택",
      // [Auto-translated] "Numbering"
      numbering: "번호 매기기",
      // "Validators"
      validators: "유효성 검사기",
      // "Navigation"
      navigation: "탐색",
      // "Question Settings"
      question: "질문",
      // [Auto-translated] "Pages"
      pages: "페이지",
      // [Auto-translated] "Regional Formats"
      regionalFormat: "지역 포맷",
      // "Quiz Mode"
      timer: "타이머 / 퀴즈",
      // [Auto-translated] "Calculated Values"
      calculatedValues: "계산된 값",
      // "Triggers"
      triggers: "트리거",
      // "Title template"
      templateTitle: "템플릿 제목",
      // [Auto-translated] "Totals"
      totals: "합계",
      // "Conditions"
      logic: "논리학",
      // [Auto-translated] "Input Mask Settings"
      mask: "입력 마스크 설정",
      layout: {
        // [Auto-translated] "Panel Layout"
        panel: "패널 레이아웃",
        // [Auto-translated] "Layout"
        question: "레이아웃",
        // [Auto-translated] "Layout"
        base: "레이아웃"
      },
      // [Auto-translated] "Data"
      data: "데이터",
      // [Auto-translated] "Validation"
      validation: "유효성 검사",
      // [Auto-translated] "Individual Cell Texts"
      cells: "개별 셀 텍스트",
      // [Auto-translated] "\"Thank You\" Page"
      showOnCompleted: "\"감사합니다\" 페이지",
      // [Auto-translated] "Logo in the Survey Header"
      logo: "설문조사 헤더의 로고",
      // [Auto-translated] "Expression"
      expression: "식",
      // [Auto-translated] "Question Settings"
      questionSettings: "질문 설정",
      // "Header"
      header: "머리글",
      // "Background"
      background: "배경",
      // "Appearance"
      appearance: "외관",
      // [Auto-translated] "Accent colors"
      accentColors: "강조 색상",
      // [Auto-translated] "Surface background"
      surfaceBackground: "표면 배경",
      // [Auto-translated] "Scaling"
      scaling: "스케일링",
      // [Auto-translated] "Others"
      others: "다른"
    },
    // "Items"
    items: "[ 항목: {0} ]",
    // [Auto-translated] "Make choices visible if"
    choicesVisibleIf: "다음과 같은 경우 선택 사항을 표시합니다.",
    // [Auto-translated] "Make choices selectable if"
    choicesEnableIf: "다음과 같은 경우 선택 항목을 선택할 수 있습니다.",
    // [Auto-translated] "Increase the inner indent"
    innerIndent: "내부 들여쓰기 늘리기",
    // [Auto-translated] "Use answers from the last entry as default"
    copyDefaultValueFromLastEntry: "마지막 항목의 답변을 기본값으로 사용",
    // [Auto-translated] "Type expression here..."
    emptyExpressionPlaceHolder: "여기에 표현식을 입력하십시오 ...",
    // [Auto-translated] "Clear hidden question values"
    clearIfInvisible: "숨겨진 질문 값 지우기",
    // [Auto-translated] "Store values in the following property"
    valuePropertyName: "다음 속성에 값을 저장합니다.",
    // [Auto-translated] "Enable search-as-you-type"
    searchEnabled: "입력대로 검색 사용",
    // [Auto-translated] "Hide selected items"
    hideSelectedItems: "선택한 항목 숨기기",
    // [Auto-translated] "Collapse the dropdown upon selection"
    closeOnSelect: "선택 시 드롭다운 축소",
    // [Auto-translated] "Vertical alignment within cells"
    verticalAlign: "셀 내의 세로 정렬",
    // [Auto-translated] "Alternate row colors"
    alternateRows: "대체 행 색상",
    // [Auto-translated] "Make columns visible if"
    columnsVisibleIf: "다음과 같은 경우 열을 표시합니다.",
    // [Auto-translated] "Make rows visible if"
    rowsVisibleIf: "다음과 같은 경우 행을 표시합니다.",
    // [Auto-translated] "Placeholder text for the comment box"
    otherPlaceholder: "주석 상자의 자리 표시자 텍스트",
    // [Auto-translated] "Placeholder text for Local file"
    filePlaceholder: "로컬 파일의 자리 표시자 텍스트",
    // [Auto-translated] "Placeholder text for Camera"
    photoPlaceholder: "카메라의 자리 표시자 텍스트",
    // [Auto-translated] "Placeholder text for Local file or Camera"
    fileOrPhotoPlaceholder: "로컬 파일 또는 카메라에 대한 자리 표시자 텍스트",
    // [Auto-translated] "Rating icon"
    rateType: "등급 아이콘",
    // [Auto-translated] "Ex.: https://api.example.com/books"
    url_placeholder: "예: https://api.example.com/books",
    // [Auto-translated] "Ex.: categories.fiction"
    path_placeholder: "예: categories.fiction",
    // [Auto-translated] "Ex.: a)"
    questionStartIndex_placeholder: "예: a)",
    // [Auto-translated] "Ex.: 6in"
    width_placeholder: "예: 6in",
    // [Auto-translated] "Ex.: 600px"
    minWidth_placeholder: "예: 600px",
    // [Auto-translated] "Ex.: 50%"
    maxWidth_placeholder: "예: 50%",
    // "auto"
    imageHeight_placeholder: "자동",
    // "auto"
    imageWidth_placeholder: "자동",
    // [Auto-translated] "Ex.: 100px"
    itemTitleWidth_placeholder: "예: 100px",
    theme: {
      // [Auto-translated] "Theme"
      themeName: "주제",
      // [Auto-translated] "Question appearance"
      isPanelless: "질문 모양",
      // [Auto-translated] "Background and corner radius"
      editorPanel: "배경 및 모서리 반경",
      // [Auto-translated] "Background and corner radius"
      questionPanel: "배경 및 모서리 반경",
      // [Auto-translated] "Accent color"
      primaryColor: "강조 색상",
      // [Auto-translated] "Panel and question box opacity"
      panelBackgroundTransparency: "패널 및 질문 상자 불투명도",
      // [Auto-translated] "Input element opacity"
      questionBackgroundTransparency: "입력 요소 불투명도",
      // [Auto-translated] "Survey font size"
      fontSize: "설문조사 글꼴 크기",
      // [Auto-translated] "Survey scale factor"
      scale: "측량 배율",
      // [Auto-translated] "Corner radius"
      cornerRadius: "코너 반경",
      // [Auto-translated] "Advanced mode"
      advancedMode: "어드밴스드 모드",
      // [Auto-translated] "Title font"
      pageTitle: "제목 글꼴",
      // [Auto-translated] "Description font"
      pageDescription: "설명 글꼴",
      // [Auto-translated] "Title font"
      questionTitle: "제목 글꼴",
      // [Auto-translated] "Description font"
      questionDescription: "설명 글꼴",
      // [Auto-translated] "Font"
      inputContent: "글꼴",
      // [Auto-translated] "Opacity"
      backgroundOpacity: "불투명도", // Auto-generated string
      // [Auto-translated] "Survey font family"
      "--sjs2-typography-font-family-text": "측량 폰트 계열",
      // [Auto-translated] "Background color"
      "--sjs2-color-utility-surface-survey": "배경색",
      // [Auto-translated] "Accent background colors"
      "--sjs2-color-project-brand-600": "악센트 배경 색상",
      // [Auto-translated] "Accent foreground colors"
      "--sjs2-color-fg-brand-on-primary": "악센트 전경 색상",
      // [Auto-translated] "Error message colors"
      "--sjs2-color-bg-alert-primary": "오류 메시지 색상",
      // [Auto-translated] "Shadow effects"
      "--sjs2-border-effect-surface-default": "그림자 효과",
      // [Auto-translated] "Shadow effects"
      "--sjs2-border-effect-component-formbox-default": "그림자 효과",
      // [Auto-translated] "Colors"
      "--sjs2-color-component-input-default-line": "색상"
    },
    "header@header": {
      // [Auto-translated] "View"
      headerView: "보기",
      // [Auto-translated] "Logo alignment"
      logoPosition: "로고 정렬",
      // [Auto-translated] "Survey title font"
      surveyTitle: "설문조사 제목 글꼴",
      // [Auto-translated] "Survey description font"
      surveyDescription: "설문조사 설명 글꼴",
      // [Auto-translated] "Survey title font"
      headerTitle: "설문조사 제목 글꼴",
      // [Auto-translated] "Survey description font"
      headerDescription: "설문조사 설명 글꼴",
      // [Auto-translated] "Content area width"
      inheritWidthFrom: "콘텐츠 영역 너비",
      // [Auto-translated] "Text width"
      textAreaWidth: "텍스트 너비",
      // [Auto-translated] "Background color"
      backgroundColorSwitch: "배경색",
      // [Auto-translated] "Background image"
      backgroundImage: "배경 이미지",
      // [Auto-translated] "Opacity"
      backgroundImageOpacity: "불투명도",
      // [Auto-translated] "Overlap"
      overlapEnabled: "겹침",
      // [Auto-translated] "Logo alignment"
      logoPositionX: "로고 정렬",
      // [Auto-translated] "Survey title alignment"
      titlePositionX: "현장조사 제목 정렬",
      // [Auto-translated] "Survey description alignment"
      descriptionPositionX: "현장조사 설명 정렬"
    }
  },
  // Property values
  pv: {
    // [Auto-translated] "true"
    "true": "참",
    // [Auto-translated] "false"
    "false": "거짓",
    // [Auto-translated] "Local file"
    file: "로컬 파일",
    // [Auto-translated] "Camera"
    camera: "사진기",
    // [Auto-translated] "Local file or Camera"
    "file-camera": "로컬 파일 또는 카메라",
    // "Inherit"
    inherit: "상속",
    // "Inherit"
    default: "기본값",
    // "Initial"
    initial: "초기값",
    // "Random"
    random: "무작위",
    // "Collapsed"
    collapsed: "축소",
    // "Expanded"
    expanded: "확장",
    // "None"
    none: "없음",
    // "Ascending"
    asc: "오름차순",
    // "Descending"
    desc: "내림차순",
    // [Auto-translated] "Selected"
    selected: "선택한",
    // [Auto-translated] "Unselected"
    unselected: "하지 않은",
    // [Auto-translated] "decimal"
    decimal: "십진법",
    // [Auto-translated] "currency"
    currency: "통화",
    // [Auto-translated] "percent"
    percent: "퍼센트",
    // "First panel is expanded"
    firstExpanded: "우선 확장",
    // "Hide question numbers"
    off: "꺼짐",
    // "List"
    list: "목록",
    // [Auto-translated] "Carousel"
    carousel: "회전목마",
    // [Auto-translated] "Tabs"
    tab: "탭",
    // "Horizontal"
    horizontal: "가로",
    // "Vertical"
    vertical: "세로",
    // "Top"
    top: "위",
    // "Bottom"
    bottom: "아래",
    // "Top and bottom"
    topBottom: "위아래",
    // "Left"
    left: "왼쪽",
    // [Auto-translated] "Right"
    right: "오른쪽",
    // [Auto-translated] "Center"
    center: "중",
    // [Auto-translated] "Left and right"
    leftRight: "왼쪽 및 오른쪽",
    // [Auto-translated] "Middle"
    middle: "중간",
    // [Auto-translated] "color"
    color: "색",
    // [Auto-translated] "date"
    date: "날짜",
    // [Auto-translated] "datetime"
    datetime: "날짜/시간",
    // [Auto-translated] "datetime-local"
    "datetime-local": "날짜/시간 로컬",
    // [Auto-translated] "email"
    email: "이메일",
    // [Auto-translated] "month"
    month: "달",
    // [Auto-translated] "number"
    number: "수",
    // [Auto-translated] "password"
    password: "암호",
    // [Auto-translated] "range"
    range: "레인지",
    // [Auto-translated] "tel"
    tel: "전화",
    // [Auto-translated] "text"
    text: "문자 메시지",
    // [Auto-translated] "time"
    time: "시간",
    // [Auto-translated] "url"
    url: "URL (영문)",
    // [Auto-translated] "week"
    week: "주",
    // "Hidden"
    hidden: "숨김",
    // "Contain"
    contain: "맞춤",
    // "Cover"
    cover: "채우기",
    // "Fill"
    fill: "늘이기",
    // [Auto-translated] "Next"
    next: "다음",
    // [Auto-translated] "Last"
    last: "지난",
    // "Upon survey completion"
    onComplete: "완료",
    // "When question gets hidden"
    onHidden: "숨김",
    // [Auto-translated] "When question or its panel/page gets hidden"
    onHiddenContainer: "질문 또는 해당 패널/페이지가 숨겨지는 경우",
    clearInvisibleValues: {
      // [Auto-translated] "Never"
      none: "결코"
    },
    clearIfInvisible: {
      // [Auto-translated] "Never"
      none: "결코"
    },
    readOnlyMode: {
      // [Auto-translated] "Read-only"
      readonly: "읽기 전용",
      // [Auto-translated] "View"
      view: "전망"
    },
    // [Auto-translated] "Radio buttons"
    radio: "라디오 버튼",
    inputType: {
      // [Auto-translated] "Color"
      color: "색",
      // [Auto-translated] "Date"
      date: "날짜",
      // [Auto-translated] "Date and Time"
      "datetime-local": "날짜 및 시간",
      // [Auto-translated] "Email"
      email: "이메일",
      // [Auto-translated] "Month"
      month: "달",
      // [Auto-translated] "Number"
      number: "수",
      // [Auto-translated] "Password"
      password: "암호",
      // [Auto-translated] "Range"
      range: "레인지",
      // [Auto-translated] "Phone Number"
      tel: "전화번호",
      // [Auto-translated] "Text"
      text: "문자 메시지",
      // [Auto-translated] "Time"
      time: "시간",
      // [Auto-translated] "URL"
      url: "URL (영문)",
      // [Auto-translated] "Week"
      week: "주"
    },
    sliderType: {
      // [Auto-translated] "Single-Value"
      single: "단일 값",
      // [Auto-translated] "Range"
      range: "레인지"
    },
    tooltipVisibility: {
      // [Auto-translated] "Auto"
      auto: "자동",
      // [Auto-translated] "Always"
      always: "늘",
      // [Auto-translated] "Never"
      never: "결코"
    },
    notificationType: {
      // [Auto-translated] "Error"
      error: "오류",
      // [Auto-translated] "Warning"
      warning: "경고",
      // [Auto-translated] "Informational"
      info: "정보"
    },
    cameraFacingMode: {
      // [Auto-translated] "Front"
      user: "전면",
      // [Auto-translated] "Rear"
      environment: "후면"
    },
    acceptedCategories: {
      // [Auto-translated] "Images"
      image: "이미지",
      // [Auto-translated] "Videos"
      video: "비디오",
      // [Auto-translated] "Audio"
      audio: "오디오",
      // [Auto-translated] "Documents"
      document: "문서",
      // [Auto-translated] "Archives"
      archive: "기록 보관소",
      // [Auto-translated] "Custom"
      custom: "관습"
    },
    autocomplete: {
      // [Auto-translated] "Full Name"
      name: "성명",
      // [Auto-translated] "Prefix"
      "honorific-prefix": "접두사",
      // [Auto-translated] "First Name"
      "given-name": "이름",
      // [Auto-translated] "Middle Name"
      "additional-name": "중간 이름",
      // [Auto-translated] "Last Name"
      "family-name": "성",
      // [Auto-translated] "Suffix"
      "honorific-suffix": "접미사",
      // [Auto-translated] "Nickname"
      nickname: "별명",
      // [Auto-translated] "Job Title"
      "organization-title": "직책",
      // [Auto-translated] "User Name"
      username: "사용자 이름",
      // [Auto-translated] "New Password"
      "new-password": "새 비밀번호",
      // [Auto-translated] "Current Password"
      "current-password": "현재 비밀번호",
      // [Auto-translated] "Organization Name"
      organization: "조직 이름",
      // [Auto-translated] "Full Street Address"
      "street-address": "전체 주소",
      // [Auto-translated] "Address Line 1"
      "address-line1": "주소란 1",
      // [Auto-translated] "Address Line 2"
      "address-line2": "주소란 2",
      // [Auto-translated] "Address Line 3"
      "address-line3": "주소란 3",
      // [Auto-translated] "Level 4 Address"
      "address-level4": "레벨 4 주소",
      // [Auto-translated] "Level 3 Address"
      "address-level3": "레벨 3 주소",
      // [Auto-translated] "Level 2 Address"
      "address-level2": "레벨 2 주소",
      // [Auto-translated] "Level 1 Address"
      "address-level1": "레벨 1 주소",
      // [Auto-translated] "Country Code"
      country: "국가 코드",
      // [Auto-translated] "Country Name"
      "country-name": "국가 이름",
      // [Auto-translated] "Postal Code"
      "postal-code": "우편번호",
      // [Auto-translated] "Cardholder Name"
      "cc-name": "카드 소지자 이름",
      // [Auto-translated] "Cardholder First Name"
      "cc-given-name": "카드 소지자 이름",
      // [Auto-translated] "Cardholder Middle Name"
      "cc-additional-name": "카드 소지자 중간 이름",
      // [Auto-translated] "Cardholder Last Name"
      "cc-family-name": "카드 소지자의 성",
      // [Auto-translated] "Credit Card Number"
      "cc-number": "신용 카드 번호",
      // [Auto-translated] "Expiration Date"
      "cc-exp": "만료 날짜",
      // [Auto-translated] "Expiration Month"
      "cc-exp-month": "만료 월",
      // [Auto-translated] "Expiration Year"
      "cc-exp-year": "만료 연도",
      // [Auto-translated] "Card Security Code"
      "cc-csc": "카드 보안 코드",
      // [Auto-translated] "Credit Card Type"
      "cc-type": "신용 카드 유형",
      // [Auto-translated] "Transaction Currency"
      "transaction-currency": "거래 통화(Transaction Currency)",
      // [Auto-translated] "Transaction Amount"
      "transaction-amount": "거래 금액",
      // [Auto-translated] "Preferred Language"
      language: "선호 언어",
      // [Auto-translated] "Birthday"
      bday: "생일",
      // [Auto-translated] "Birthday Day"
      "bday-day": "생일 날",
      // [Auto-translated] "Birthday Month"
      "bday-month": "생일의 달",
      // [Auto-translated] "Birthday Year"
      "bday-year": "생일 연도",
      // [Auto-translated] "Gender"
      sex: "성별",
      // [Auto-translated] "Website URL"
      url: "웹 사이트 URL",
      // [Auto-translated] "Profile Photo"
      photo: "프로필 사진",
      // [Auto-translated] "Telephone Number"
      tel: "전화번호",
      // [Auto-translated] "Country Code for Phone"
      "tel-country-code": "전화의 국가 코드",
      // [Auto-translated] "National Telephone Number"
      "tel-national": "국내 전화번호",
      // [Auto-translated] "Area Code"
      "tel-area-code": "지역 번호",
      // [Auto-translated] "Local Phone Number"
      "tel-local": "현지 전화번호",
      // [Auto-translated] "Local Phone Prefix"
      "tel-local-prefix": "로컬 전화 접두사",
      // [Auto-translated] "Local Phone Suffix"
      "tel-local-suffix": "지역 전화 접미사",
      // [Auto-translated] "Phone Extension"
      "tel-extension": "전화 내선 번호",
      // [Auto-translated] "Email Address"
      email: "이메일 주소",
      // [Auto-translated] "Instant Messaging Protocol"
      impp: "인스턴트 메시징 프로토콜"
    },
    maskType: {
      // [Auto-translated] "None"
      none: "없음",
      // [Auto-translated] "Pattern"
      pattern: "무늬",
      // [Auto-translated] "Numeric"
      numeric: "숫자",
      // [Auto-translated] "Date and Time"
      datetime: "날짜 및 시간",
      // [Auto-translated] "Currency"
      currency: "통화"
    },
    inputTextAlignment: {
      // [Auto-translated] "Auto"
      auto: "자동",
      // [Auto-translated] "Left"
      left: "왼쪽",
      // [Auto-translated] "Right"
      right: "오른쪽"
    },
    // "All"
    all: "모두",
    // "Page"
    page: "페이지",
    // "Survey"
    survey: "설문지",
    // "When switching to the next page"
    onNextPage: "다음 페이지로",
    // "After an answer is changed"
    onValueChanged: "값 변경",
    questionsOnPageMode: {
      // [Auto-translated] "Original structure"
      standard: "원래 구조",
      // [Auto-translated] "Show all questions on one page"
      singlePage: "한 페이지에 모든 질문 표시",
      // [Auto-translated] "Show single question per page"
      questionPerPage: "페이지당 단일 질문 표시",
      // [Auto-translated] "Show single input field per page"
      inputPerPage: "페이지당 단일 입력 필드 표시"
    },
    // [Auto-translated] "Show all questions"
    allQuestions: "모든 질문 보기",
    // [Auto-translated] "Show answered questions only"
    answeredQuestions: "답변된 질문만 표시",
    // [Auto-translated] "Completed pages"
    pages: "완성된 페이지",
    // [Auto-translated] "Answered questions"
    questions: "답변된 질문",
    // [Auto-translated] "Answered required questions"
    requiredQuestions: "필수 질문에 답변했습니다.",
    // [Auto-translated] "Valid answers"
    correctQuestions: "유효한 답변",
    // [Auto-translated] "Completed pages (button UI)"
    buttons: "완성된 페이지(버튼 UI)",
    // [Auto-translated] "Under the input field"
    underInput: "입력 필드 아래",
    // [Auto-translated] "Under the question title"
    underTitle: "질문 제목 아래",
    // "On lost focus"
    onBlur: "포커스를 잃을 때",
    // [Auto-translated] "While typing"
    onTyping: "입력하는 동안",
    // [Auto-translated] "Under the row"
    underRow: "행 아래",
    // [Auto-translated] "Under the row, display one section only"
    underRowSingle: "행 아래에 하나의 섹션만 표시합니다.",
    // "Auto"
    auto: "자동",
    // [Auto-translated] "Always"
    always: "항상",
    timerInfoMode: {
      // "Both"
      combined: "둘다"
    },
    addRowButtonLocation: {
      // [Auto-translated] "Based on matrix layout"
      default: "행렬 레이아웃 기반"
    },
    panelsState: {
      // [Auto-translated] "Locked"
      default: "잠긴",
      // [Auto-translated] "Collapse all"
      collapsed: "모두 접기",
      // [Auto-translated] "Expand all"
      expanded: "모두 펼치기",
      // [Auto-translated] "First expanded"
      firstExpanded: "첫 번째 확장"
    },
    widthMode: {
      // [Auto-translated] "Static"
      static: "정적인",
      // [Auto-translated] "Responsive"
      responsive: "반응"
    },
    contentMode: {
      // [Auto-translated] "Image"
      image: "이미지",
      // [Auto-translated] "Video"
      video: "비디오",
      // [Auto-translated] "YouTube"
      youtube: "유튜브"
    },
    displayMode: {
      // [Auto-translated] "Buttons"
      buttons: "단추",
      // [Auto-translated] "Dropdown"
      dropdown: "드롭다운(Dropdown)",
      // [Auto-translated] "Segmented toggle"
      segmented: "분할 토글",
      // [Auto-translated] "Radio buttons"
      radio: "라디오 버튼",
      // [Auto-translated] "Checkbox"
      checkbox: "체크박스",
      // [Auto-translated] "Switch"
      switch: "스위치",
      // [Auto-translated] "Custom"
      custom: "관습"
    },
    rateColorMode: {
      // [Auto-translated] "Default"
      default: "기본값",
      // [Auto-translated] "Scale"
      scale: "저울"
    },
    scaleColorMode: {
      // [Auto-translated] "Monochrome"
      monochrome: "단색",
      // [Auto-translated] "Colored"
      colored: "유색"
    },
    autoGenerate: {
      // [Auto-translated] "Auto-generate"
      "true": "자동 생성",
      // [Auto-translated] "Manual"
      "false": "수동"
    },
    rateType: {
      // [Auto-translated] "Labels"
      labels: "레이블",
      // [Auto-translated] "Stars"
      stars: "별",
      // [Auto-translated] "Smileys"
      smileys: "스마일리"
    },
    state: {
      // [Auto-translated] "Locked"
      default: "잠긴"
    },
    showQuestionNumbers: {
      // [Auto-translated] "Auto-numbering"
      default: "자동 번호 매기기",
      // [Auto-translated] "Auto-numbering"
      on: "자동 번호 매기기",
      // [Auto-translated] "Reset on each page"
      onPage: "각 페이지에서 재설정",
      // [Auto-translated] "Reset on each panel"
      onpanel: "각 패널에서 재설정",
      // [Auto-translated] "Recursive numbering"
      recursive: "재귀 번호 매기기",
      // [Auto-translated] "No numbering"
      off: "번호 매기기 없음"
    },
    descriptionLocation: {
      // [Auto-translated] "Under the question title"
      underTitle: "질문 제목 아래",
      // [Auto-translated] "Under the input field"
      underInput: "입력 필드 아래"
    },
    selectToRankAreasLayout: {
      // [Auto-translated] "Next to choices"
      horizontal: "선택 항목 옆",
      // [Auto-translated] "Above choices"
      vertical: "위의 선택 사항"
    },
    displayStyle: {
      // [Auto-translated] "Decimal"
      decimal: "십진법",
      // [Auto-translated] "Currency"
      currency: "통화",
      // [Auto-translated] "Percentage"
      percent: "백분율",
      // [Auto-translated] "Date"
      date: "날짜"
    },
    totalDisplayStyle: {
      // [Auto-translated] "Decimal"
      decimal: "십진법",
      // [Auto-translated] "Currency"
      currency: "통화",
      // [Auto-translated] "Percentage"
      percent: "백분율",
      // [Auto-translated] "Date"
      date: "날짜"
    },
    rowOrder: {
      // [Auto-translated] "Original"
      initial: "원문 언어"
    },
    questionOrder: {
      // [Auto-translated] "Original"
      initial: "원문 언어"
    },
    progressBarLocation: {
      // [Auto-translated] "Top"
      top: "맨 위로",
      // [Auto-translated] "Bottom"
      bottom: "밑바닥",
      // [Auto-translated] "Top and bottom"
      topbottom: "위쪽 및 아래쪽",
      // [Auto-translated] "Above the header"
      aboveheader: "헤더 위",
      // [Auto-translated] "Below the header"
      belowheader: "헤더 아래",
      // [Auto-translated] "Hidden"
      off: "숨겨진"
    },
    progressBarNavigationTextLocation: {
      // [Auto-translated] "Inline"
      inline: "인라인"
    },
    // [Auto-translated] "Sum"
    sum: "합계",
    // [Auto-translated] "Count"
    count: "세다",
    // [Auto-translated] "Min"
    min: "분",
    // [Auto-translated] "Max"
    max: "최대",
    // [Auto-translated] "Avg"
    avg: "평균",
    searchMode: {
      // [Auto-translated] "Contains"
      contains: "포함",
      // [Auto-translated] "Starts with"
      startsWith: "다음으로 시작"
    },
    backgroundImageFit: {
      // [Auto-translated] "Auto"
      auto: "자동",
      // "Cover"
      cover: "채우기",
      // "Contain"
      contain: "맞춤",
      // "Stretch"
      fill: "늘이기",
      // [Auto-translated] "Tile"
      tile: "타일"
    },
    backgroundImageAttachment: {
      // [Auto-translated] "Fixed"
      fixed: "부정하게 결정된",
      // [Auto-translated] "Scroll"
      scroll: "스크롤"
    },
    headerView: {
      // [Auto-translated] "Basic"
      basic: "기초의",
      // [Auto-translated] "Advanced"
      advanced: "고급"
    },
    inheritWidthFrom: {
      // [Auto-translated] "Same as survey"
      survey: "설문 조사와 동일",
      // [Auto-translated] "Same as container"
      container: "컨테이너와 동일"
    },
    backgroundColorSwitch: {
      // [Auto-translated] "None"
      none: "없음",
      // [Auto-translated] "Accent color"
      accentColor: "강조 색상",
      // [Auto-translated] "Custom"
      custom: "관습"
    },
    colorPalette: {
      // [Auto-translated] "Light"
      light: "광",
      // [Auto-translated] "Dark"
      dark: "어둠"
    },
    isPanelless: {
      // [Auto-translated] "Default"
      "false": "기본값",
      // [Auto-translated] "Without Panels"
      "true": "패널 없음"
    },
    progressBarInheritWidthFrom: {
      // [Auto-translated] "Same as survey"
      survey: "설문 조사와 동일",
      // [Auto-translated] "Same as container"
      container: "컨테이너와 동일"
    },
    toolbarVisibility: {
      // [Auto-translated] "Always"
      always: "항상요",
      // [Auto-translated] "When the editor has focus"
      onFocus: "에디터가 초점을 가질 때",
      // [Auto-translated] "When text is selected"
      onTextSelection: "텍스트가 선택된 경우",
      // [Auto-translated] "Never (keyboard shortcuts only)"
      never: "절대 안 됩니다 (키보드 단축키만 해당)"
    },
    showKeyboardHints: {
      // [Auto-translated] "Inherit"
      auto: "상속",
      // [Auto-translated] "Hide"
      "false": "숨어",
      // [Auto-translated] "Show"
      "true": "쇼"
    }
  },
  // Regions of the "Regional Formats" category. Unlike survey languages, a region can be
  regionLocales: {
    // [Auto-translated] "Arabic"
    ar: "아랍어",
    // [Auto-translated] "Bulgarian"
    bg: "불가리아어",
    // [Auto-translated] "Catalan"
    ca: "카탈루냐어",
    // [Auto-translated] "Czech"
    cs: "체코어",
    // [Auto-translated] "Welsh"
    cy: "웨일스어",
    // [Auto-translated] "Danish"
    da: "덴마크어",
    // [Auto-translated] "German"
    de: "독일어",
    // [Auto-translated] "Greek"
    el: "그리스어",
    // [Auto-translated] "English"
    en: "영어",
    // [Auto-translated] "English (Australia)"
    "en-AU": "영어 (호주)",
    // [Auto-translated] "English (Canada)"
    "en-CA": "영어 (캐나다)",
    // [Auto-translated] "English (United Kingdom)"
    "en-GB": "영어 (영국)",
    // [Auto-translated] "English (Ireland)"
    "en-IE": "잉글랜드 (아일랜드)",
    // [Auto-translated] "English (India)"
    "en-IN": "영어 (인도)",
    // [Auto-translated] "English (New Zealand)"
    "en-NZ": "영어 (뉴질랜드)",
    // [Auto-translated] "English (South Africa)"
    "en-ZA": "영어 (남아프리카)",
    // [Auto-translated] "Spanish"
    es: "스페인어",
    // [Auto-translated] "Estonian"
    et: "에스토니아어",
    // [Auto-translated] "Basque"
    eu: "바스크어",
    // [Auto-translated] "Persian"
    fa: "페르시아어",
    // [Auto-translated] "Finnish"
    fi: "핀란드어",
    // [Auto-translated] "Filipino"
    fil: "필리핀어",
    // [Auto-translated] "French"
    fr: "프랑스어",
    // [Auto-translated] "French (Canada)"
    "fr-CA": "프랑스어 (캐나다)",
    // [Auto-translated] "French (Switzerland)"
    "fr-CH": "프랑스 (스위스)",
    // [Auto-translated] "Hebrew"
    he: "히브리어",
    // [Auto-translated] "Hindi"
    hi: "힌디어",
    // [Auto-translated] "Croatian"
    hr: "크로아티아어",
    // [Auto-translated] "Haitian Creole"
    ht: "아이티 크리올",
    // [Auto-translated] "Hungarian"
    hu: "헝가리어",
    // [Auto-translated] "Indonesian"
    id: "인도네시아",
    // [Auto-translated] "Icelandic"
    is: "아이슬란드어",
    // [Auto-translated] "Italian"
    it: "이탈리아어",
    // [Auto-translated] "Japanese"
    ja: "일본어",
    // [Auto-translated] "Georgian"
    ka: "그루지야어",
    // [Auto-translated] "Kazakh"
    kk: "카자흐",
    // [Auto-translated] "Korean"
    ko: "한국어",
    // [Auto-translated] "Lithuanian"
    lt: "리투아니아어",
    // [Auto-translated] "Latvian"
    lv: "라트비아어",
    // [Auto-translated] "Macedonian"
    mk: "마케도니아인",
    // [Auto-translated] "Burmese"
    mm: "버마어",
    // [Auto-translated] "Malay"
    ms: "말레이어",
    // [Auto-translated] "Dutch"
    nl: "네덜란드어",
    // [Auto-translated] "Dutch (Belgium)"
    "nl-BE": "네덜란드어 (벨기에)",
    // [Auto-translated] "Norwegian"
    no: "노르웨이어",
    // [Auto-translated] "Polish"
    pl: "폴란드어",
    // [Auto-translated] "Portuguese"
    pt: "포르투갈어",
    // [Auto-translated] "Portuguese (Brazil)"
    "pt-BR": "포르투갈어 (브라질)",
    // [Auto-translated] "Romanian"
    ro: "루마니아어",
    // [Auto-translated] "Russian"
    ru: "러시아어",
    // [Auto-translated] "Slovak"
    sk: "슬로바키아",
    // [Auto-translated] "Slovenian"
    sl: "슬로베니아어",
    // [Auto-translated] "Serbian"
    sr: "세르비아어",
    // [Auto-translated] "Swedish"
    sv: "스웨덴어",
    // [Auto-translated] "Swahili"
    sw: "스와힐리어",
    // [Auto-translated] "Telugu"
    tel: "텔루구",
    // [Auto-translated] "Tajik"
    tg: "타지크",
    // [Auto-translated] "Thai"
    th: "태국어",
    // [Auto-translated] "Turkish"
    tr: "터키어",
    // [Auto-translated] "Ukrainian"
    uk: "우크라이나어",
    // [Auto-translated] "Urdu"
    ur: "우르두어",
    // [Auto-translated] "Vietnamese"
    vi: "베트남어",
    // [Auto-translated] "Chinese"
    zh: "중국어",
    // [Auto-translated] "Chinese (Simplified)"
    "zh-CN": "중국어 (간체)",
    // [Auto-translated] "Chinese (Traditional)"
    "zh-TW": "중국어 (전통)"
  },
  // Operators
  op: {
    // "Empty"
    empty: "비어있습니다",
    // "Not empty"
    notempty: "비어있지 않습니다",
    // "Equals"
    equal: "같습니다",
    // "Does not equal"
    notequal: "같지 않습니다",
    // "Contains"
    contains: "포함합니다",
    // "Does not contain"
    notcontains: "포함하지 않습니다",
    // [Auto-translated] "Any of"
    anyof: "다음 중 하나",
    // [Auto-translated] "None of"
    noneof: "전혀",
    // [Auto-translated] "All of"
    allof: "모든",
    // "Greater than"
    greater: "큰",
    // "Less than"
    less: "작은",
    // "Greater than or equal to"
    greaterorequal: "크거나 같음",
    // "Less than or equal to"
    lessorequal: "작거나 같음",
    // [Auto-translated] "and"
    and: "그리고",
    // [Auto-translated] "or"
    or: "또는"
  },
  // Preview (Survey)
  ts: {
    // "Select the page to test it"
    selectPage: "테스트 할 페이지를 선택하십시오:",
    // [Auto-translated] "Show invisible elements"
    showInvisibleElements: "보이지 않는 요소 표시",
    // [Auto-translated] "Hide invisible elements"
    hideInvisibleElements: "보이지 않는 요소 숨기기",
    // [Auto-translated] "Previous"
    prevPage: "이전의",
    // [Auto-translated] "Next"
    nextPage: "다음"
  },
  validators: {
    // "Answer count"
    answercountvalidator: "답 개수",
    // "Email"
    emailvalidator: "이메일",
    // "Expression"
    expressionvalidator: "표현식",
    // "Number"
    numericvalidator: "숫자",
    // "Regex"
    regexvalidator: "정규식",
    // "Text"
    textvalidator: "텍스트"
  },
  triggers: {
    // "Complete survey"
    completetrigger: "설문 완료",
    // "Set answer"
    setvaluetrigger: "값 설정",
    // [Auto-translated] "Copy answer"
    copyvaluetrigger: "답변 복사",
    // [Auto-translated] "Skip to question"
    skiptrigger: "질문으로 건너뛰기",
    // [Auto-translated] "Run expression"
    runexpressiontrigger: "표현식 실행",
    // "change visibility (deprecated)"
    visibletrigger: "선명도 변경"
  },
  peplaceholder: {
    regionalformat: {
      // [Auto-translated] "Same as survey language"
      locale: "설문조사 언어와 동일합니다"
    },
    patternmask: {
      // "Ex.: +1(999)-999-99-99"
      pattern: "예: +1(999)-999-99-99"
    },
    datetimemask: {
      // [Auto-translated] "Ex.: mm/dd/yyyy HH:MM:ss"
      pattern: "예: mm/dd/yyyy HH:MM:ss"
    },
    panelbase: {
      // [Auto-translated] "Ex.: 200px"
      questionTitleWidth: "예: 200px"
    },
    panellayoutcolumn: {
      // "Ex.: 30%"
      effectiveWidth: "예: 30%",
      // "Ex.: 200px"
      questionTitleWidth: "예: 200px"
    }
  },
  pehelp: {
    panel: {
      // "A panel ID that is not visible to respondents."
      name: "응답자에게 표시되지 않는 패널 ID입니다.",
      // [Auto-translated] "Type a panel subtitle."
      description: "패널 부제목을 입력합니다.",
      // "Use the magic wand icon to set a conditional rule that determines panel visibility."
      visibleIf: "마술 지팡이 아이콘을 사용하여 패널 가시성을 결정하는 조건부 규칙을 설정합니다.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the panel."
      enableIf: "마술 지팡이 아이콘을 사용하여 패널에 대해 읽기 전용 모드를 비활성화하는 조건부 규칙을 설정합니다.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "마술 지팡이 아이콘을 사용하여 하나 이상의 중첩된 질문에 답변이 없는 한 설문조사 제출을 금지하는 조건부 규칙을 설정합니다.",
      // [Auto-translated] "Applies to all questions within this panel. When set to \"Hidden\", it also hides question descriptions. If you want to override this setting, define title alignment rules for individual questions. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default). "
      questionTitleLocation: "이 패널의 모든 질문에 적용됩니다. \"숨김\"으로 설정하면 질문 설명도 숨겨집니다. 이 설정을 재정의하려면 개별 질문에 대한 제목 정렬 규칙을 정의합니다. \"상속\" 옵션은 페이지 수준(설정된 경우) 또는 설문조사 수준 설정(기본적으로 \"상단\")을 적용합니다. ",
      // [Auto-translated] "Sets consistent width for question titles when they are aligned to the left of their question boxes. Accepts CSS values (px, %, in, pt, etc.)."
      questionTitleWidth: "질문 제목이 질문 상자의 왼쪽에 정렬될 때 일관된 너비를 설정합니다. CSS 값(px, %, in, pt 등)을 허용합니다.",
      // "Sets the location of an error message in relation to all questions within the panel. The \"Inherit\" option applies the page-level (if set) or survey-level setting."
      questionErrorLocation: "패널 내의 모든 질문과 관련된 오류 메시지의 위치를 설정합니다. \"상속\" 옵션은 페이지 수준(설정된 경우) 또는 설문조사 수준 설정을 적용합니다.",
      // [Auto-translated] "Keeps the original order of questions or randomizes them. The \"Inherit\" option applies the page-level (if set) or survey-level setting."
      questionOrder: "질문의 원래 순서를 유지하거나 무작위로 지정합니다. '상속' 옵션은 페이지 수준(설정된 경우) 또는 설문조사 수준 설정을 적용합니다.",
      // "Repositions the panel to the end of a selected page."
      page: "선택한 페이지의 끝으로 패널의 위치를 변경합니다.",
      // [Auto-translated] "Adds space or margin between the panel content and the left border of the panel box."
      innerIndent: "패널 내용과 패널 상자의 왼쪽 테두리 사이에 공백 또는 여백을 추가합니다.",
      // "Unselect to display the panel in one line with the previous question or panel. The setting doesn't apply if the panel is the first element in your form."
      startWithNewLine: "이전 질문 또는 패널과 함께 한 줄로 패널을 표시하려면 선택을 취소합니다. 패널이 양식의 첫 번째 요소인 경우에는 설정이 적용되지 않습니다.",
      // "Choose from: \"Expanded\" - the panel is displayed in full and can be collapsed; \"Collapsed\" - the panel displays only the title and description and can be expanded; \"Locked\" - the panel is displayed in full and cannot be collapsed."
      state: "다음 중에서 선택: \"확장\" - 패널이 전체적으로 표시되며 축소할 수 있습니다. \"축소됨\" - 패널에 제목과 설명만 표시되며 확장할 수 있습니다. \"잠김\" - 패널이 완전히 표시되며 축소할 수 없습니다.",
      // [Auto-translated] "Sets the width of the panel in proportion to other survey elements in the same line. Accepts CSS values (px, %, in, pt, etc.)."
      width: "같은 줄에 있는 다른 측량 요소에 비례하여 패널의 폭을 설정합니다. CSS 값(px, %, in, pt 등)을 허용합니다.",
      // [Auto-translated] "Assigns numbers to questions nested within this panel."
      showQuestionNumbers: "이 패널 내에 중첩된 질문에 번호를 할당합니다.",
      // [Auto-translated] "Specifies how many columns this panel spans within the grid layout."
      effectiveColSpan: "이 패널이 그리드 레이아웃 내에서 확장되는 열의 수를 지정합니다.",
      // [Auto-translated] "This table lets you configure each grid column within the panel. It automatically sets the width percentage for each column based on the maximum number of elements in a row. To customize the grid layout, manually adjust these values and define the title width for all questions in each column."
      gridLayoutColumns: "이 테이블에서는 패널 내의 각 그리드 열을 구성할 수 있습니다. 행의 최대 요소 수를 기준으로 각 열의 너비 백분율을 자동으로 설정합니다. 그리드 레이아웃을 사용자 지정하려면 이러한 값을 수동으로 조정하고 각 열의 모든 질문에 대한 제목 너비를 정의하십시오.",
      // [Auto-translated] "Specifies how questions inside this panel appear when they are read-only. \"Read-Only\" displays the questions with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the parent panel, page, or survey (\"Read-Only\" by default)."
      readOnlyMode: "이 패널 내에서 질문이 읽기 전용일 때 어떻게 보이는지 지정합니다. \"읽기 전용\"은 일반적인 입력 컨트롤이 있는 질문을 표시하지만, 편집은 비활성화되어 있습니다. \"보기\"는 답변을 텍스트 또는 기타 비인터랙티브 요소로 표시합니다. \"상속\"은 부모 패널, 페이지 또는 설문조사에서 설정된 모드를 사용합니다(\"기본적으로 읽기 전용\")."
    },
    paneldynamic: {
      // "A panel ID that is not visible to respondents."
      name: "응답자에게 표시되지 않는 패널 ID입니다.",
      // "Type a panel subtitle."
      description: "패널 부제목을 입력합니다.",
      // "Use the magic wand icon to set a conditional rule that determines panel visibility."
      visibleIf: "마술 지팡이 아이콘을 사용하여 패널 가시성을 결정하는 조건부 규칙을 설정합니다.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the panel."
      enableIf: "마술 지팡이 아이콘을 사용하여 패널에 대해 읽기 전용 모드를 비활성화하는 조건부 규칙을 설정합니다.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "마술 지팡이 아이콘을 사용하여 하나 이상의 중첩된 질문에 답변이 없는 한 설문조사 제출을 금지하는 조건부 규칙을 설정합니다.",
      // "Applies to all questions within this dynamic panel. If you want to override this setting, define title alignment rules for individual questions. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default)."
      templateQuestionTitleLocation: "이 패널 내의 모든 질문에 적용됩니다. 이 설정을 재정의하려면 개별 질문에 대한 제목 정렬 규칙을 정의합니다. \"상속\" 옵션은 페이지 수준(설정된 경우) 또는 설문조사 수준 설정(기본적으로 \"상단\")을 적용합니다.",
      // "Sets consistent width for question titles when they are aligned to the left of their question boxes. Accepts CSS values (px, %, in, pt, etc.)."
      templateQuestionTitleWidth: "질문 제목이 질문 상자의 왼쪽에 정렬될 때 일관된 너비를 설정합니다. CSS 값(px, %, in, pt 등)을 허용합니다.",
      // "Sets the location of an error message in relation to a question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default)."
      templateErrorLocation: "잘못된 입력이 있는 질문과 관련된 오류 메시지의 위치를 설정합니다. 다음 중 하나를 선택합니다. \"상단\" - 오류 텍스트가 질문 상자 상단에 배치됩니다. \"하단\" - 오류 텍스트가 질문 상자 하단에 배치됩니다. \"상속\" 옵션은 페이지 수준(설정된 경우) 또는 설문조사 수준 설정(기본적으로 \"상단\")을 적용합니다.",
      // "Sets the location of an error message in relation to all questions within the panel. The \"Inherit\" option applies the page-level (if set) or survey-level setting."
      errorLocation: "패널 내의 모든 질문과 관련된 오류 메시지의 위치를 설정합니다. \"상속\" 옵션은 페이지 수준(설정된 경우) 또는 설문조사 수준 설정을 적용합니다.",
      // "Repositions the panel to the end of a selected page."
      page: "선택한 페이지의 끝으로 패널의 위치를 변경합니다.",
      // [Auto-translated] "Adds space or margin between the panel content and the left border of the panel box."
      indent: "패널 내용과 패널 상자의 왼쪽 테두리 사이에 공간 또는 여백을 추가합니다.",
      // "Unselect to display the panel in one line with the previous question or panel. The setting doesn't apply if the panel is the first element in your form."
      startWithNewLine: "이전 질문 또는 패널과 함께 한 줄로 패널을 표시하려면 선택을 취소합니다. 패널이 양식의 첫 번째 요소인 경우에는 설정이 적용되지 않습니다.",
      // "Choose from: \"Expanded\" - the panel is displayed in full and can be collapsed; \"Collapsed\" - the panel displays only the title and description and can be expanded; \"Locked\" - the panel is displayed in full and cannot be collapsed."
      state: "다음 중에서 선택: \"확장\" - 패널이 전체적으로 표시되며 축소할 수 있습니다. \"축소됨\" - 패널에 제목과 설명만 표시되며 확장할 수 있습니다. \"잠김\" - 패널이 완전히 표시되며 축소할 수 없습니다.",
      // "Sets the width of the panel in proportion to other survey elements in the same line. Accepts CSS values (px, %, in, pt, etc.)."
      width: "패널의 폭을 같은 줄에 있는 다른 측량 요소에 비례하여 설정합니다. CSS 값(px, %, in, pt 등)을 허용합니다.",
      // "Type in a template for entry titles. Use {panelIndex} for the entry's general position and {visiblePanelIndex} for its order among visible entries. Insert these placeholders into the pattern to add automatic numbering."
      templateTitle: "동적 패널 제목에 대한 템플릿을 입력합니다. 패널의 일반 위치에는 {panelIndex}를 사용하고 표시되는 패널 간의 순서에는 {visiblePanelIndex}를 사용합니다. 이러한 자리 표시자를 패턴에 삽입하여 자동 번호 매기기를 추가합니다.",
      // [Auto-translated] "A fallback text for entry titles that applies when the entry title pattern doesn't produce a meaningful value. Use {panelIndex} for the entry's general position and {visiblePanelIndex} for its order among visible entries."
      templateTitlePlaceholder: "항목 제목 패턴이 의미 있는 값을 생성하지 못할 때 적용되는 대체 텍스트입니다. 항목의 일반적인 위치는 {panelIndex}를, 보이는 항목들 사이에서의 순서는 {visiblePanelIndex}를 사용하세요.",
      // "Type in a template for tab titles. Use {panelIndex} for an entry's general position and {visiblePanelIndex} for its order among visible entries. Insert these placeholders into the pattern to add automatic numbering."
      templateTabTitle: "탭 제목에 대한 템플릿을 입력합니다. 패널의 일반적인 위치에는 {panelIndex}를 사용하고 표시되는 패널 간의 순서에는 {visiblePanelIndex}를 사용합니다. 이러한 자리 표시자를 패턴에 삽입하여 자동 번호 매기기를 추가합니다.",
      // "A fallback text for tab titles that applies when the tab title pattern doesn't produce a meaningful value."
      tabTitlePlaceholder: "탭 제목 패턴이 의미 있는 값을 생성하지 않을 때 적용되는 탭 제목에 대한 대체 텍스트입니다.",
      // "This setting allows you to control the visibility of individual entries within the dynamic panel. Use the `{panel}` placeholder to reference the current entry in your expression."
      templateVisibleIf: "이 설정을 사용하면 동적 패널 내에서 개별 패널의 가시성을 제어할 수 있습니다. '{panel}' 자리 표시자를 사용하여 표현식의 현재 패널을 참조합니다.",
      // "This setting is automatically inherited by all questions within this dynamic panel. If you want to override this setting, define title alignment rules for individual questions. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default)."
      titleLocation: "이 설정은 이 패널 내의 모든 질문에 자동으로 상속됩니다. 이 설정을 재정의하려면 개별 질문에 대한 제목 정렬 규칙을 정의합니다. \"상속\" 옵션은 페이지 수준(설정된 경우) 또는 설문조사 수준 설정(기본적으로 \"상단\")을 적용합니다.",
      // "The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Under the panel title\" by default)."
      descriptionLocation: "\"상속\" 옵션은 페이지 수준(설정된 경우) 또는 설문조사 수준 설정(기본적으로 \"패널 제목 아래\")을 적용합니다.",
      // "Defines the position of a newly added entry. By default, new entries are added to the end. Select \"Next\" to insert a new entry after the current one."
      newPanelPosition: "새로 추가된 패널의 위치를 정의합니다. 기본적으로 새 패널이 끝에 추가됩니다. \"다음\"을 선택하여 현재 패널 뒤에 새 패널을 삽입합니다.",
      // [Auto-translated] "Duplicates answers from the last entry and assigns them to the next added entry."
      copyDefaultValueFromLastEntry: "마지막 항목의 답변을 복제하고 추가된 다음 항목에 할당합니다.",
      // "Reference a question name to require a user to provide a unique response for this question in each entry."
      keyName: "사용자가 각 패널에서 이 질문에 대해 고유한 응답을 제공하도록 요구하려면 질문 이름을 참조합니다.",
      // [Auto-translated] "Triggers a confirmation prompt before removing an entry."
      confirmDelete: "항목을 제거하기 전에 확인 프롬프트를 트리거합니다.",
      // [Auto-translated] "Specify an expression that calculates the number of entries. This expression overrides the \"Initial number of entries\" setting and is reevaluated whenever the values it references change. The result is limited by the \"Minimum number of entries\" and \"Maximum number of entries\" settings. While this expression is set, respondents cannot add or remove entries manually."
      panelCountExpression: "항목 수를 계산하는 표현식을 지정하세요. 이 표현식은 \"초기 항목 수\" 설정을 덮어쓰며, 참조하는 값이 바뀔 때마다 재평가됩니다. 결과는 \"최소 항목 수\"와 \"최대 항목 수\" 설정에 의해 제한됩니다. 이 표현식이 설정된 동안, 응답자는 수동으로 항목을 추가하거나 제거할 수 없습니다.",
      // [Auto-translated] "Specifies the number of entries displayed on each page of the panel. `0` disables pagination and displays all entries."
      pageSize: "패널의 각 페이지에 표시되는 항목 수를 지정합니다. '0'은 페이지 지정을 비활성화하고 모든 항목을 표시합니다.",
      // [Auto-translated] "Allows respondents to sort entries using the sort bar."
      allowSort: "응답자가 정렬 바를 사용해 항목을 정렬할 수 있게 합니다.",
      // [Auto-translated] "Defines the initial entry order. Respondents can change it if sorting is allowed. When sorting by multiple questions, each question sorts entries within the order established by the preceding question. Drag questions to change their priority."
      sortCriteria: "초기 입력 순서를 정의합니다. 정렬이 허용된다면 응답자는 이를 변경할 수 있습니다. 여러 질문으로 정렬할 때, 각 질문은 이전 질문이 정한 순서로 항목을 정렬합니다. 질문을 드래그하여 우선순위를 변경합니다.",
      // [Auto-translated] "Assigns numbers to questions nested within the dynamic panel."
      showQuestionNumbers: "동적 패널 내에 중첩된 질문에 번호를 할당합니다."
    },
    matrixdynamic: {
      // [Auto-translated] "Allows respondents to sort rows by clicking column headers or using the sort bar."
      allowSort: "응답자가 열 헤더를 클릭하거나 정렬 바를 사용하여 행을 정렬할 수 있게 합니다.",
      // [Auto-translated] "Defines the initial row order. Respondents can change it if sorting is allowed. When sorting by multiple columns, each column sorts rows within the order established by the preceding column. Drag columns to change their priority."
      sortCriteria: "초기 행 순서를 정의합니다. 정렬이 허용되면 응답자가 변경할 수 있습니다. 여러 열로 정렬할 때, 각 열은 앞선 열이 정한 순서 내에서 행을 정렬합니다. 열을 드래그하면 우선순위를 변경할 수 있습니다.",
      // [Auto-translated] "\"Auto\" displays the sort bar only when the matrix has no sortable column headers: the headers are hidden, the matrix uses the mobile layout, or rows are transposed to columns. \"Always\" displays the sort bar even when sortable column headers are visible."
      showSortBar: "\"Auto\"는 정렬 가능한 열 헤더가 없을 때만 정렬 바를 표시합니다: 헤더가 숨겨져 있거나, 매트릭스가 모바일 레이아웃을 사용하거나, 행이 열로 옮겨졌을 때입니다. \"Always\"는 정렬 가능한 열 헤더가 보여도 정렬 바를 표시합니다.",
      // [Auto-translated] "Specify an expression that calculates the number of rows. This expression overrides the \"Initial number of rows\" setting and is reevaluated whenever the values it references change. The result is limited by the \"Minimum number of rows\" and \"Maximum number of rows\" settings. While this expression is set, respondents cannot add or remove rows manually."
      rowCountExpression: "행 수를 계산하는 식을 지정하세요. 이 표현식은 \"초기 행 수\" 설정을 덮어쓰며, 참조하는 값이 바뀔 때마다 재평가됩니다. 결과는 \"최소 행 수\"와 \"최대 행 수\" 설정에 의해 제한됩니다. 이 표현식이 설정된 동안, 응답자는 수동으로 행을 추가하거나 제거할 수 없습니다.",
      // [Auto-translated] "Triggers a confirmation prompt before removing a row."
      confirmDelete: "행을 제거하기 전에 확인 프롬프트를 트리거합니다.",
      // [Auto-translated] "Automatically expands the detail section when a new row is added to the matrix."
      detailPanelShowOnAdding: "행렬에 새 행이 추가될 때 세부 정보 섹션을 자동으로 확장합니다."
    },
    // [Auto-translated] "Specifies the number of rows displayed on each page of the matrix. `0` disables pagination and displays all rows."
    pageSize: "매트릭스의 각 페이지에 표시되는 행 수를 지정합니다. '0'은 페이지네이션을 비활성화하고 모든 행을 표시합니다.",
    // [Auto-translated] "Specifies how many fields a respondent can sort by at once."
    maxSortLevel: "응답자가 한 번에 정렬할 수 있는 필드 수를 지정합니다.",
    // "Duplicates answers from the last row and assigns them to the next added dynamic row."
    copyDefaultValueFromLastEntry: "마지막 행의 답변을 복제하여 다음에 추가된 동적 행에 할당합니다.",
    // [Auto-translated] "This setting allows you to assign a default answer value based on an expression. The expression can include basic calculations - `{q1_id} + {q2_id}`, Boolean expressions, such as `{age} > 60`, and functions: `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc. The value determined by this expression serves as the initial default value that can be overridden by a respondent's manual input."
    defaultValueExpression: "이 설정을 사용하면 표현식에 따라 기본 답안 값을 할당할 수 있습니다. 표현식에는 기본 계산('{q1_id} + {q2_id}'), 부울 표현식(예: '{age} > 60') 및 함수 'iif()', 'today()', 'age()', 'min()', 'max()', 'avg()' 등이 포함될 수 있습니다. 이 표현식에 의해 결정된 값은 응답자의 수동 입력으로 재정의할 수 있는 초기 기본값으로 사용됩니다.",
    // "Use the magic wand icon to set a conditional rule that determines when a respondent's input is reset to the value based on the \"Default value expression\" or \"Set value expression\" or to the \"Default answer\" value (if either is set)."
    resetValueIf: "마술 지팡이 아이콘을 사용하여 응답자의 입력이 \"기본값 표현식\" 또는 \"설정 값 표현식\" 또는 \"기본 답변\" 값(둘 중 하나가 설정된 경우)에 기반한 값으로 재설정되는 시점을 결정하는 조건부 규칙을 설정합니다.",
    // "Use the magic wand icon to set a conditional rule that determines when to run the \"Set value expression\" and dynamically assign the resulting value as a response."
    setValueIf: "마술 지팡이 아이콘을 사용하여 \"값 설정 표현식\"을 실행할 시기를 결정하는 조건부 규칙을 설정하고 결과 값을 응답으로 동적으로 할당합니다.",
    // "Specify an expression that defines the value to be set when the conditions in the \"Set value if\" rule are met. The expression can include basic calculations - `{q1_id} + {q2_id}`, Boolean expressions, such as `{age} > 60`, and functions: `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc. The value determined by this expression can be overridden by a respondent's manual input."
    setValueExpression: "\"Set value if\" 규칙의 조건이 충족될 때 설정할 값을 정의하는 표현식을 지정합니다. 표현식에는 기본 계산('{q1_id} + {q2_id}'), 부울 표현식(예: '{age} > 60') 및 함수 'iif()', 'today()', 'age()', 'min()', 'max()', 'avg()' 등이 포함될 수 있습니다. 이 표현식에 의해 결정된 값은 응답자의 수동 입력에 의해 재정의될 수 있습니다.",
    // "Survey Creator allows you to manually adjust the inline widths of form elements to control the layout. If this doesn't produce the desired outcome, you can enable the grid layout, which structures form elements using a column-based system. To configure layout columns, select a page or panel and use the \"Question Settings\" → \"Grid columns\" table. To adjust how many columns a question spans, select it and set the desired value in the \"Layout\" → \"Column span\" field."
    gridLayoutEnabled: "Survey Creator를 사용하면 양식 요소의 인라인 너비를 수동으로 조정하여 레이아웃을 제어할 수 있습니다. 이렇게 해도 원하는 결과가 나오지 않으면 열 기반 시스템을 사용하여 요소를 형성하는 구조체인 그리드 레이아웃을 활성화할 수 있습니다. 레이아웃 열을 구성하려면 페이지 또는 패널을 선택하고 \"질문 설정\" → \"그리드 열\" 테이블을 사용합니다. 질문의 열 수를 조정하려면 질문을 선택하고 \"레이아웃\" → \"열 범위\" 입력란에서 원하는 값을 설정합니다.",
    question: {
      // "A question ID that is not visible to respondents."
      name: "응답자에게 표시되지 않는 질문 ID입니다.",
      // "Type a question subtitle."
      description: "질문 부제목을 입력합니다.",
      // "Use the magic wand icon to set a conditional rule that determines question visibility."
      visibleIf: "마술 지팡이 아이콘을 사용하여 질문 가시성을 결정하는 조건부 규칙을 설정합니다.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the question."
      enableIf: "마술 지팡이 아이콘을 사용하여 질문에 대한 읽기 전용 모드를 비활성화하는 조건부 규칙을 설정합니다.",
      // "Use the magic wand icon to set a conditional rule that prevents survey advancing or submission unless the question received an answer."
      requiredIf: "마술 지팡이 아이콘을 사용하여 질문에 대한 답변을 받지 않는 한 설문조사 진행 또는 제출을 금지하는 조건부 규칙을 설정합니다.",
      // [Auto-translated] "Unselect to display the question in one line with the previous question or panel. The setting doesn't apply if the question is the first element in your form."
      startWithNewLine: "질문을 이전 질문 또는 패널과 함께 한 줄로 표시하려면 선택을 취소합니다. 질문이 양식의 첫 번째 요소인 경우에는 설정이 적용되지 않습니다.",
      // "Repositions the question to the end of a selected page."
      page: "선택한 페이지의 끝으로 질문의 위치를 변경합니다.",
      // "Choose from: \"Expanded\" - the question box is displayed in full and can be collapsed; \"Collapsed\" - the question box displays only the title and description and can be expanded; \"Locked\" - the question box is displayed in full and cannot be collapsed."
      state: "다음 중에서 선택: \"확장\" - 질문 상자가 전체적으로 표시되며 축소할 수 있습니다. \"축소됨\" - 질문 상자에는 제목과 설명만 표시되며 확장할 수 있습니다. \"잠김\" - 질문 상자가 완전히 표시되며 축소할 수 없습니다.",
      // "Overrides title alignment rules defined on a panel, page, or survey level. When set to \"Hidden\", it also hides question descriptions. The \"Inherit\" option applies any higher-level settings (if set) or survey-level setting (\"Top\" by default)."
      titleLocation: "패널, 페이지 또는 설문조사 수준에 정의된 제목 정렬 규칙을 재정의합니다. \"상속\" 옵션은 더 높은 수준의 설정(설정된 경우) 또는 설문조사 수준 설정(기본적으로 \"맨 위\")을 적용합니다.",
      // "The \"Inherit\" option applies the survey-level setting (\"Under the question title\" by default)."
      descriptionLocation: "\"상속\" 옵션은 현장조사 수준 설정(기본 설정에 따라 \"질문 제목 아래\")을 적용합니다.",
      // "Sets the location of an error message in relation to the question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box. The \"Inherit\" option applies the survey-level setting (\"Top\" by default)."
      errorLocation: "잘못된 입력이 있는 질문과 관련된 오류 메시지의 위치를 설정합니다. 다음 중 하나를 선택합니다. \"상단\" - 오류 텍스트가 질문 상자 상단에 배치됩니다. \"하단\" - 오류 텍스트가 질문 상자 하단에 배치됩니다. \"상속\" 옵션은 설문조사 수준 설정(기본적으로 \"상단\")을 적용합니다.",
      // "Adds space or margin between the question content and the left border of the question box."
      indent: "질문 콘텐츠와 질문 상자의 왼쪽 테두리 사이에 공백 또는 여백을 추가합니다.",
      // "Sets the width of the question in proportion to other survey elements in the same line. Accepts CSS values (px, %, in, pt, etc.)."
      width: "같은 줄에 있는 다른 설문조사 요소에 비례하여 질문의 너비를 설정합니다. CSS 값(px, %, in, pt 등)을 허용합니다.",
      // "Choose from: \"On lost focus\" - the value is updated when the input field loses focus; \"While typing\" - the value is updated in real-time, as users are typing. The \"Inherit\" option applies the survey-level setting (\"On lost focus\" by default)."
      textUpdateMode: "다음 중에서 선택: \"포커스를 잃을 때\" - 입력 필드가 포커스를 잃을 때 값이 업데이트됩니다. \"입력하는 동안\" - 사용자가 입력하는 동안 값이 실시간으로 업데이트됩니다. \"상속\" 옵션은 설문조사 수준 설정(기본값 \"포커스를 잃을 때\")을 적용합니다.",
      // [Auto-translated] "You can use any web service as a data source for multiple-choice questions. To populate choice values, enter the URL of the service providing the data."
      url: "모든 웹 서비스를 객관식 질문의 데이터 소스로 사용할 수 있습니다. 선택 항목 값을 채우려면 데이터를 제공하는 서비스의 URL을 입력합니다.",
      // [Auto-translated] "A comparison operation used to filter the drop-down list."
      searchMode: "드롭다운 목록을 필터링하는 데 사용되는 비교 작업입니다.",
      // [Auto-translated] "Long texts in choice options will automatically generate line breaks to fit within the drop-down menu. Unselect if you want the texts to clip."
      textWrapEnabled: "선택 옵션의 긴 텍스트는 드롭다운 메뉴에 맞게 줄 바꿈을 자동으로 생성합니다. 텍스트를 자르려면 선택을 취소합니다.",
      // [Auto-translated] "Specifies how many columns this question spans within the grid layout."
      effectiveColSpan: "이 질문이 그리드 레이아웃 내에서 얼마나 많은 열에 걸쳐 있는지 지정합니다.",
      // [Auto-translated] "Specifies how the question appears when it is read-only. \"Read-Only\" displays the question with its usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the parent panel, page, or survey (\"Read-Only\" by default)."
      readOnlyMode: "읽기 전용일 때 질문이 어떻게 나타나는지 지정합니다. \"읽기 전용\"은 일반적인 입력 제어와 함께 질문을 표시하지만, 편집은 비활성화되어 있습니다. \"보기\"는 답변을 텍스트나 기타 비상호작용 요소로 표시합니다. \"상속\"은 부모 패널, 페이지 또는 설문조사 모드(\"기본적으로 읽기 전용\")를 사용합니다.",
      // [Auto-translated] "Displays hints for available keyboard actions below this question. The \"Inherit\" option applies the survey-level setting."
      showKeyboardHints: "이 질문 아래에 사용 가능한 키보드 동작에 대한 힌트가 표시됩니다. \"상속\" 옵션은 설문조사 수준 설정을 적용합니다."
    },
    surveyvalidator: {
      // "Use the magic wand icon to define when the question's value is considered valid."
      expression: "마술 지팡이 아이콘을 사용하여 질문의 값이 유효한 것으로 간주되는 시기를 정의합니다.",
      // [Auto-translated] "Errors block progress until resolved. Warnings highlight issues but allow to continue. Informational notes offer additional context or neutral guidance. When using warnings or informational notes, we recommend enabling immediate validation: \"Survey\" → \"Validation\" → \"Run validation\" → \"After an answer has changed\"."
      notificationType: "오류는 해결될 때까지 진행을 차단합니다. 경고는 문제를 강조 표시하지만 계속할 수 있습니다. 정보 메모는 추가 컨텍스트 또는 중립적인 지침을 제공합니다. 경고 또는 정보 메모를 사용할 때 \"설문 조사\" → \"유효성 검사\" → \"유효성 검사 실행\" → \"답변이 변경된 후\"와 같은 즉각적인 유효성 검사를 활성화하는 것이 좋습니다."
    },
    signaturepad: {
      // "Sets the width of the displayed signature area and the resulting image."
      signatureWidth: "표시된 서명 영역과 결과 이미지의 너비를 설정합니다.",
      // "Sets the height of the displayed signature area and the resulting image."
      signatureHeight: "표시된 서명 영역과 결과 이미지의 높이를 설정합니다.",
      // "Select if you want the signature area to fill all available space within the question box while maintaining the default 3:2 aspect ratio. When custom width and height values are set, the setting will keep the aspect ratio of these dimensions."
      signatureAutoScaleEnabled: "기본 3:2 종횡비를 유지하면서 서명 영역이 질문 상자 내의 사용 가능한 모든 공간을 채우도록 하려면 선택합니다. 사용자 지정 너비 및 높이 값을 설정하면 설정은 이러한 치수의 가로 세로 비율을 유지합니다."
    },
    file: {
      // "Specifies the display height of uploaded images in the preview and the actual height of images taken with the camera. In single file upload mode, the display height is limited by the preview area; in multiple file upload mode, it is limited by the thumbnail area."
      imageHeight: "미리보기에 업로드된 이미지의 표시 높이와 카메라로 촬영한 이미지의 실제 높이를 지정합니다. 단일 파일 업로드 모드에서는 디스플레이 높이가 미리보기 영역에 의해 제한됩니다. 다중 파일 업로드 모드에서는 썸네일 영역에 의해 제한됩니다.",
      // "Specifies the display width of uploaded images in the preview and the actual width of images taken with the camera. In single file upload mode, the display width is limited by the preview area; in multiple file upload mode, it is limited by the thumbnail area."
      imageWidth: "미리보기에 업로드된 이미지의 표시 너비와 카메라로 촬영한 이미지의 실제 너비를 지정합니다. 단일 파일 업로드 모드에서는 디스플레이 너비가 미리보기 영역에 의해 제한됩니다. 다중 파일 업로드 모드에서는 썸네일 영역에 의해 제한됩니다.",
      // [Auto-translated] "Displays thumbnail previews for uploaded files when possible. Unselect if you want to show file icons instead."
      allowImagesPreview: "가능한 경우 업로드된 파일에 대한 썸네일 미리보기를 표시합니다. 대신 파일 아이콘을 표시하려면 선택을 취소합니다.",
      // [Auto-translated] "Triggers a prompt asking to confirm the file deletion."
      confirmDelete: "파일 삭제 확인 요청 프롬프트가 트리거됩니다."
    },
    image: {
      // "The \"Auto\" option automatically determines the suitable mode for display - Image, Video, or YouTube - based on the source URL provided."
      contentMode: "\"자동\" 옵션은 제공된 소스 URL을 기반으로 표시에 적합한 모드(이미지, 비디오 또는 YouTube)를 자동으로 결정합니다."
    },
    imagepicker: {
      // [Auto-translated] "Overrides the minimum and maximum height values."
      imageHeight: "최소 및 최대 높이 값을 재정의합니다.",
      // [Auto-translated] "Overrides the minimum and maximum width values."
      imageWidth: "최소 및 최대 너비 값을 재정의합니다.",
      // [Auto-translated] "\"Value\" serves as an item ID used in conditional rules; \"Text\" is displayed to respondents."
      choices: "\"값\"은 조건부 규칙에 사용되는 항목 ID 역할을 합니다. 응답자에게 \"텍스트\"가 표시됩니다.",
      // "Choose between \"Image\" and \"Video\" to set the content mode of the media selector. If \"Image\" is selected, ensure that all options provided are image files in the following formats: JPEG, GIF, PNG, APNG, SVG, BMP, ICO. Similarly, if \"Video\" is selected, ensure that all options are direct links to video files in the following formats: MP4, MOV, WMV, FLV, AVI, MKV. Please note that YouTube links are not supported for video options."
      contentMode: "\"이미지\"와 \"비디오\" 중에서 선택하여 미디어 선택기의 콘텐츠 모드를 설정합니다. \"이미지\"를 선택한 경우 제공된 모든 옵션이 JPEG, GIF, PNG, APNG, SVG, BMP, ICO 형식의 이미지 파일인지 확인하십시오. 마찬가지로 \"비디오\"를 선택한 경우 모든 옵션이 MP4, MOV, WMV, FLV, AVI, MKV 형식의 비디오 파일에 대한 직접 링크인지 확인하십시오. YouTube 링크는 비디오 옵션에서 지원되지 않습니다."
    },
    comment: {
      // [Auto-translated] "Sets the number of displayed lines in the input field. If the input takes up more lines, the scroll bar will appear."
      rows: "입력 필드에 표시되는 줄 수를 설정합니다. 입력이 더 많은 줄을 차지하면 스크롤 막대가 나타납니다."
    },
    // survey templates
    survey: {
      // "Select if you want to prevent respondents from filling out your survey."
      readOnly: "응답자가 설문조사를 작성하지 못하도록 하려면 선택합니다.",
      // [Auto-translated] "Specifies how read-only questions appear, including on the preview page. \"Read-Only\" (default) displays questions with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements."
      readOnlyMode: "읽기 전용 질문이 미리보기 페이지 포함 어떻게 나타나는지 지정합니다. \"읽기 전용\"(기본값)은 일반적인 입력 제어가 있는 질문을 표시하지만 편집 시 비활성화되어 있습니다. \"보기\"는 답변을 텍스트 또는 기타 비인터랙티브 요소로 표시합니다.",
      // "Sets the location of the progress bar. The \"Auto\" value displays the progress bar above or below the survey header."
      progressBarLocation: "진행률 표시줄의 위치를 설정합니다. \"자동\" 값은 설문조사 헤더 위 또는 아래에 진행률 표시줄을 표시합니다."
    },
    filter: {
      // [Auto-translated] "Select a Multi-Select Matrix or Dynamic Matrix to filter its rows, or a Dynamic Panel to filter its entries."
      targetQuestion: "행을 필터링하려면 다중 선택 매트릭스 또는 동적 매트릭스를, 항목을 필터링하려면 동적 패널을 선택하세요.",
      // [Auto-translated] "When you select a question under **Question to filter**, Survey Creator adds its visible matrix columns or panel questions as filter fields. Remove fields to exclude them from filtering and search. You can also add fields based on hidden columns or questions."
      fields: "**필터링할 질문**에서 질문을 선택하면, 설문 제작자는 보이는 매트릭스 열이나 패널 질문을 필터 필드로 추가합니다. 필드를 제거하면 필터링 및 검색에서 제외됩니다. 숨겨진 열이나 질문을 기반으로 필드를 추가할 수도 있습니다.",
      // [Auto-translated] "The preset applied when the survey starts."
      defaultPreset: "설문조사가 시작될 때 적용된 프리셋입니다.",
      // [Auto-translated] "The search bar looks for matches in the selected fields. Leave empty to search in all available fields."
      searchFields: "검색 창은 선택한 필드에서 일치하는 항목을 찾습니다. 모든 사용 가능한 필드를 검색하려면 빈 상태로 두세요."
    },
    filterpreset: {
      // "Use field names in curly brackets, for example: {price} < 20 and {category} anyof ['Beverages']."
      expression: "필드 이름은 중괄호로 감싸서 사용하세요. 예: {price} < 20 and {category} anyof ['Beverages']."
    },
    filterfield: {
      // [Auto-translated] "Select the operators users can apply when filtering by this field. Leave empty to offer all operators supported by the field type."
      operators: "이 필드로 필터링할 때 사용자가 적용할 수 있는 연산자를 선택하세요. 필드 유형에서 지원되는 모든 연산자를 제공하려면 빈 상태로 두세요."
    },
    matrixdropdowncolumn: {
      // "A column ID that is not visible to respondents."
      name: "응답자에게 표시되지 않는 열 ID입니다.",
      // "When enabled for a column, a respondent is required to provide a unique response for each question within this column."
      isUnique: "열에 대해 활성화된 경우, 응답자는 이 열 내의 각 질문에 대해 고유한 응답을 제공해야 합니다.",
      // "Sets the number of displayed lines in the input field. If the input takes up more lines, the scroll bar will appear."
      rows: "입력 필드에 표시되는 줄 수를 설정합니다. 입력이 더 많은 줄을 차지하면 스크롤 막대가 나타납니다.",
      // "Use the magic wand icon to set a conditional rule that determines column visibility."
      visibleIf: "마술 지팡이 아이콘을 사용하여 열 표시 유형을 결정하는 조건부 규칙을 설정합니다.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the column."
      enableIf: "마술 지팡이 아이콘을 사용하여 열에 대해 읽기 전용 모드를 비활성화하는 조건부 규칙을 설정합니다.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "마술 지팡이 아이콘을 사용하여 하나 이상의 중첩된 질문에 답변이 없는 한 설문조사 제출을 금지하는 조건부 규칙을 설정합니다.",
      // "When selected, creates an individual column for each choice option."
      showInMultipleColumns: "이 옵션을 선택하면 각 선택 옵션에 대한 개별 열이 만들어집니다.",
      // [Auto-translated] "Arranges choice options in a multi-column layout. When set to 0, the options are displayed in a single line. When set to -1, the actual value is inherited from the \"Nested column count\" property of the parent matrix."
      colCount: "선택 옵션을 다중 열 레이아웃으로 정렬합니다. 0으로 설정하면 옵션이 한 줄로 표시됩니다. -1로 설정하면 실제 값이 부모 행렬의 \"중첩된 열 수\" 속성에서 상속됩니다.",
      // [Auto-translated] "Specifies how cells in this column appear when they are read-only. \"Read-Only\" displays the cells with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the matrix or survey (\"Read-Only\" by default)."
      readOnlyMode: "이 열의 셀이 읽기 전용일 때 어떻게 나타나는지 지정합니다. \"읽기 전용\"은 일반적인 입력 제어가 있는 셀을 표시하지만, 편집은 비활성화되어 있습니다. \"보기\"는 답변을 텍스트나 기타 비인터랙티브 요소로 표시합니다. \"상속\"은 매트릭스 또는 설문조사 모드(\"기본적으로 읽기 전용\")를 사용합니다."
    },
    slider: {
      // "The lowest number that users can select."
      min: "사용자가 선택할 수 있는 가장 낮은 숫자입니다.",
      // "The highest number that users can select."
      max: "사용자가 선택할 수 있는 가장 높은 숫자입니다.",
      // "The interval between selectable scale values. For example, a step of 5 will allow users to select 0, 5, 10, etc."
      step: "선택 가능한 배율 값 사이의 간격입니다. 예를 들어 5단계를 통해 사용자는 0, 5, 10 등을 선택할 수 있습니다.",
      // "The minimum distance between the slider thumbs a user can set."
      minRangeLength: "사용자가 설정할 수 있는 슬라이더 엄지 단추 사이의 최소 거리입니다.",
      // "The maximum distance between the slider thumbs a user can set."
      maxRangeLength: "사용자가 설정할 수 있는 슬라이더 썸 사이의 최대 거리입니다.",
      // "Specifies how many scale labels to generate. A value of -1 means the number is calculated automatically based on the Min value and Max value."
      labelCount: "생성할 축척 레이블 수를 지정합니다. 값이 -1이면 숫자가 Min 값과 Max 값을 기준으로 자동으로 계산됩니다.",
      // "Use `{0}` as a placeholder for the actual value."
      labelFormat: "'{0}'를 실제 값의 자리 표시자로 사용합니다.",
      // "Allows you to define custom labels at specific values and optionally assign corresponding text to them (e.g., 0 = \"Poor\", 100 = \"Excellent\")."
      customLabels: "특정 값에서 사용자 지정 레이블을 정의하고 선택적으로 해당 텍스트를 할당할 수 있습니다(예: 0 = \"나쁨\", 100 = \"우수\").",
      // "Use `{0}` as a placeholder for the actual value."
      tooltipFormat: "'{0}'를 실제 값의 자리 표시자로 사용합니다.",
      // "Allows users to move one thumb past the other."
      allowSwap: "사용자가 한 엄지 손가락을 다른 엄지 손가락 뒤로 이동할 수 있습니다.",
      // [Auto-translated] "Displays a button that clears the selected slider value and sets it to undefined."
      allowClear: "선택한 슬라이더 값을 지우고 undefined로 설정하는 버튼을 표시합니다.",
      // "Defines the slider's minimum value dynamically using an expression. Supports basic calculations (e.g, `{q1_id} + {q2_id}`), Boolean logic (e.g., `{age} > 60`), and functions like `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, and more."
      minValueExpression: "표현식을 사용하여 슬라이더의 최소값을 동적���로 정의합니다. 기본 계산(예: '{q1_id} + {q2_id}'), 부울 논리(예: '{age} > 60') 및 'iif()', 'today()', 'age()', 'min()', 'max()', 'avg()' 등과 같은 함수를 지원합니다.",
      // "Defines the slider's maximum value dynamically using an expression. Supports basic calculations (e.g, `{q1_id} + {q2_id}`), Boolean logic (e.g., `{age} > 60`), and functions like `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, and more."
      maxValueExpression: "표현식을 사용하여 슬라이더의 최대값을 동적으로 정의합니다. 기본 계산(예: '{q1_id} + {q2_id}'), 부울 논리(예: '{age} > 60') 및 'iif()', 'today()', 'age()', 'min()', 'max()', 'avg()' 등과 같은 함수를 지원합니다."
    },
    // [Auto-translated] "Makes this choice exclusive. When selected by a user, it will automatically deselect all other options in the question."
    isExclusive: "이 선택은 배타적입니다. 사용자가 선택하면 질문의 다른 모든 옵션이 자동으로 선택 해제됩니다.",
    matrixcolumn: {
      // [Auto-translated] "Makes checkboxes in this column exclusive. When selected by a user, they will automatically deselect all other checkboxes in the same row."
      isExclusive: "이 열의 확인란을 배타적으로 만듭니다. 사용자가 선택하면 동일한 행의 다른 모든 확인란을 자동으로 선택 취소합니다."
    },
    // [Auto-translated] "Select if uppercase and lowercase letters in the regular expression must be treated as equivalent."
    caseInsensitive: "정규식에서 대문자와 소문자를 동등하게 취급해야 하는 경우 선택합니다.",
    // "Choose from: \"Static\" - sets a fixed width; \"Responsive\" - makes the survey occupy the full width of the screen; \"Auto\" - applies either of the two depending on the question types used."
    widthMode: "다음 중에서 선택합니다. \"정적\" - 고정 너비를 설정합니다. \"반응형\" - 설문조사가 화면의 전체 너비를 차지하도록 합니다. \"자동\" - 사용된 질문 유형에 따라 둘 중 하나를 적용합니다.",
    // [Auto-translated] "Assign a unique cookie value for your survey. The cookie will be set in a respondent's browser upon survey completion to prevent repetitive survey submissions."
    cookieName: "설문조사에 고유한 쿠키 값을 할당합니다. 쿠키는 설문조사가 완료되면 응답자의 브라우저에 설정되어 반복적인 설문조사 제출을 방지합니다.",
    // [Auto-translated] "Paste an image link (no size limits) or click the folder icon to browse a file from your computer (up to 64KB)."
    logo: "이미지 링크(크기 제한 없음)를 붙여넣거나 폴더 아이콘을 클릭하여 컴퓨터에서 파일을 찾습니다(최대 64KB).",
    // [Auto-translated] "Sets a logo width in CSS units (px, %, in, pt, etc.)."
    logoWidth: "로고 너비를 CSS 단위(px, %, in, pt 등)로 설정합니다.",
    // [Auto-translated] "Sets a logo height in CSS units (px, %, in, pt, etc.)."
    logoHeight: "로고 높이를 CSS 단위(px, %, in, pt 등)로 설정합니다.",
    // "Choose from: \"None\" - image maintains its original size; \"Contain\" - image is resized to fit while maintaining its aspect ratio; \"Cover\" - image fills the entire box while maintaining its aspect ratio; \"Fill\" - image is stretched to fill the box without maintaining its aspect ratio."
    logoFit: "다음 중에서 선택: \"없음\" - 이미지가 원래 크기를 유지합니다. \"Contain\" - 가로 세로 비율을 유지하면서 이미지의 크기가 조정됩니다. \"표지\" - 이미지가 종횡비를 유지하면서 전체 상자를 채웁니다. \"채우기\" - 가로 세로 비율을 유지하지 않고 상자를 채우기 위해 이미지가 늘어납니다.",
    // [Auto-translated] "Select if you want the survey to auto-advance to the next page once a respondent has answered all questions on the current page. This feature won't apply if the last question on the page is open-ended or allows multiple answers."
    autoAdvanceEnabled: "응답자가 현재 페이지의 모든 질문에 답변한 후 설문조사가 다음 페이지로 자동 진행되도록 하려면 선택합니다. 페이지의 마지막 질문이 서술형이거나 여러 답변을 허용하는 경우에는 이 기능이 적용되지 않습니다.",
    // [Auto-translated] "Select if you want the survey to complete automatically after a respondent answers all questions."
    autoAdvanceAllowComplete: "응답자가 모든 질문에 답변한 후 설문조사가 자동으로 완료되도록 하려면 선택합니다.",
    // [Auto-translated] "Sets the visibility of navigation buttons on a page."
    showNavigationButtons: "페이지에서 탐색 단추의 가시성을 설정합니다.",
    // [Auto-translated] "Sets the location of navigation buttons on a page."
    navigationButtonsLocation: "페이지에서 탐색 단추의 위치를 설정합니다.",
    // [Auto-translated] "Enable the preview page with all or answered questions only."
    showPreviewBeforeComplete: "모든 질문 또는 답변된 질문만 있는 미리보기 페이지를 활성화합니다.",
    // [Auto-translated] "Adds the preview page as the last step to the table of contents and to the progress bar of the \"Completed pages\" type."
    showPreviewInNavigation: "미리보기 페이지를 목차의 마지막 단계로 추가하고, \"완료된 페이지\" 유형의 진행 표시줄에 추가합니다.",
    // "Applies to all questions within the survey. This setting can be overridden by title alignment rules at lower levels: panel, page, or question. A lower-level setting will override those on a higher level."
    questionTitleLocation: "설문조사 내의 모든 질문에 적용됩니다. 이 설정은 하위 수준(패널, 페이지 또는 질문)의 제목 정렬 규칙으로 재정의할 수 있습니다. 낮은 수준의 설정은 더 높은 수준의 설정보다 우선합니다.",
    // [Auto-translated] "A symbol or a sequence of symbols indicating that an answer is required."
    requiredMark: "답변이 필요함을 나타내는 기호 또는 일련의 기호입니다.",
    // [Auto-translated] "Enter a number or letter with which you want to start numbering."
    questionStartIndex: "번호 매기기를 시작할 숫자 또는 문자를 입력합니다.",
    // "Sets the location of an error message in relation to the question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box."
    questionErrorLocation: "잘못된 입력이 있는 질문과 관련된 오류 메시지의 위치를 설정합니다. 다음 중 하나를 선택합니다. \"상단\" - 오류 텍스트가 질문 상자 상단에 배치됩니다. \"하단\" - 오류 텍스트가 질문 상자 하단에 배치됩니다.",
    // [Auto-translated] "Select if you want the first input field on each page ready for text entry."
    autoFocusFirstQuestion: "각 페이지의 첫 번째 입력 필드를 텍스트 입력에 사용할 수 있도록 준비하려면 선택합니다.",
    // [Auto-translated] "Displays letters (A, B, C, ...) next to choices in Radio Button Group, Checkboxes, and Image Picker questions. Respondents can select choices by pressing the corresponding letter keys. You can override this setting for individual questions."
    choiceShortcutsEnabled: "라디오 버튼 그룹, 체크박스, 이미지 선택기 질문의 선택 옆에 문자(A, B, C, ...)가 표시됩니다. 응답자는 해당 문자 키를 눌러 선택지를 선택할 수 있습니다. 개별 질문에 대해서는 이 설정을 무시할 수 있습니다.",
    checkboxbase: {
      // [Auto-translated] "Displays letters (A, B, C, ...) next to choices and lets respondents select them by pressing the corresponding letter keys. The \"Inherit\" option uses the survey-level setting."
      choiceShortcutsEnabled: "선택지 옆에 문자(A, B, C, ...)를 표시하며, 응답자가 해당 문자 키를 눌러 선택할 수 있습니다. \"상속\" 옵션은 설문 수준 설정을 사용합니다."
    },
    // [Auto-translated] "Displays hints for available keyboard actions below questions. You can override this setting for individual questions."
    showKeyboardHints: "질문 아래에 사용 가능한 키보드 동작에 대한 힌트를 표시합니다. 개별 질문에 대해서는 이 설정을 덮어쓸 수 있습니다.",
    // "Keeps the original order of questions or randomizes them. The effect of this setting is only visible in the Preview tab."
    questionOrder: "질문의 원래 순서를 유지하거나 무작위화합니다. 이 설정의 효과는 미리보기 탭에서만 볼 수 있습니다.",
    // [Auto-translated] "For text entry questions only."
    maxTextLength: "텍스트 입력 질문에만 해당됩니다.",
    // [Auto-translated] "For question comments only."
    maxCommentLength: "질문 댓글에만 해당됩니다.",
    // [Auto-translated] "Sets the number of displayed lines in text areas for question comments. If the input takes up more lines, the scroll bar appears."
    commentAreaRows: "질문 주석에 대한 텍스트 영역에 표시되는 줄 수를 설정합니다. 입력이 더 많은 줄을 차지하면 스크롤 막대가 나타납니다.",
    // [Auto-translated] "Select if you want question comments and Long Text questions to auto-grow in height based on the entered text length."
    autoGrowComment: "질문 댓글과 긴 텍스트 질문의 높이가 입력한 텍스트 길이에 따라 자동으로 커지도록 하려면 선택합니다.",
    // [Auto-translated] "For question comments and Long Text questions only."
    allowResizeComment: "질문 댓글 및 긴 텍스트 질문에만 해당됩니다.",
    // [Auto-translated] "Custom variables serve as intermediate or auxiliary variables used in form calculations. They take respondent inputs as source values. Each custom variable has a unique name and an expression it's based on."
    calculatedValues: "사용자 지정 변수는 양식 계산에 사용되는 중간 또는 보조 변수 역할을 합니다. 응답자 입력을 소스 값으로 사용합니다. 각 맞춤 변수에는 고유한 이름과 기준이 되는 표현식이 있습니다.",
    // [Auto-translated] "Select if you wish the calculated value of the expression to be saved along with survey results."
    includeIntoResult: "표현식의 계산된 값을 현장조사 결과와 함께 저장하려면 선택합니다.",
    // [Auto-translated] "When selected, the value stays empty until the respondent completes the survey. Leave this setting off if the value needs to update as answers change, or if a condition, trigger, or other expression uses it during the survey."
    calculateOnComplete: "선택하면, 응답자가 설문을 완료할 때까지 값은 비어 있습니다. 응답 변경 시 값이 업데이트되어야 하거나, 설문 도중에 조건, 트리거 또는 다른 표현식이 이를 사용하는 경우 이 설정을 끄지 마세요.",
    // "A trigger is an event or condition that is based on an expression. Once the expression is evaluated to \"true\", a trigger sets off an action. Such an action can optionally have a target question it affects."
    triggers: "트리거는 표현식을 기반으로 하는 이벤트 또는 조건입니다. 표현식이 \"true\"로 평가되면 트리거가 작업을 시작합니다. 이러한 작업에는 선택적으로 영향을 미치는 대상 질문이 있을 수 있습니다.",
    // [Auto-translated] "Choose whether or not to clear values for questions hidden by conditional logic and when to do it."
    clearInvisibleValues: "조건부 논리에 의해 숨겨진 질문의 값을 지울지 여부와 지울 시기를 선택합니다.",
    // "Choose from: \"On lost focus\" - the value is updated when the input field loses focus; \"While typing\" - the value is updated in real-time, as users are typing."
    textUpdateMode: "다음 중에서 선택: \"초점을 잃을 때\" - 입력 필드가 초점을 잃을 때 값이 업데이트됩니다. \"While typing\" - 사용자가 입력할 때 값이 실시간으로 업데이트됩니다.",
    // [Auto-translated] "The left value serves as a column ID used in conditional rules, the right value is displayed to respondents."
    columns: "왼쪽 값은 조건부 규칙에 사용되는 열 ID 역할을 하며, 오른쪽 값은 응답자에게 표시됩니다.",
    // "The left value serves as a row ID used in conditional rules, the right value is displayed to respondents."
    rows: "왼쪽 값은 조건부 규칙에 사용되는 행 ID 역할을 하며, 오른쪽 값은 응답자에게 표시됩니다.",
    // [Auto-translated] "Accepts CSS values (px, %, in, pt, etc.)."
    columnMinWidth: "CSS 값(px, %, in, pt 등)을 허용합니다.",
    // [Auto-translated] "Accepts CSS values (px, %, in, pt, etc.)."
    rowTitleWidth: "CSS 값(px, %, in, pt 등)을 허용합니다.",
    // [Auto-translated] "Visible only if at least one column displays total values set with \"Aggregation method\" or \"Total value expression\"."
    totalText: "하나 이상의 열에 \"집계 방법\" 또는 \"합계 값 식\"으로 설정된 합계 값이 표시되는 경우에만 표시됩니다.",
    // "Sets the location of an error message in relation to a cell with invalid input. The \"Inherit\" option applies the setting from the \"Error message alignment\" property."
    cellErrorLocation: "잘못된 입력이 있는 셀과 관련하여 오류 메시지의 위치를 설정합니다. \"상속\" 옵션은 \"오류 메시지 맞춤\" 속성의 설정을 적용합니다.",
    // "Sets the location of error messages for questions nested in detail sections. The \"Inherit\" option applies the setting from the \"Error message alignment\" property."
    detailErrorLocation: "세부 섹션에 중첩된 질문에 대한 오류 메시지의 위치를 설정합니다. \"Inherit\" 옵션은 \"Error message alignment\" 속성의 설정을 적용합니다.",
    // "When the \"Prevent duplicate responses\" property is enabled, a respondent attempting to submit a duplicate entry will receive the following error message."
    keyDuplicationError: "\"중복 응답 방지\" 속성이 활성화된 경우, 중복 항목을 제출하려는 응답자는 다음과 같은 오류 메시지를 받게 됩니다.",
    matrixdropdown: {
      // [Auto-translated] "When the \"Prevent duplicate responses\" property is enabled for a matrix column, a respondent attempting to submit a duplicate entry will receive the following error message."
      keyDuplicationError: "행렬 열에 대해 \"중복 응답 방지\" 속성을 사용하도록 설정하면 중복 항목을 제출하려는 응답자에게 다음과 같은 오류 메시지가 표시됩니다."
    },
    // [Auto-translated] "Allows you to calculate total values based on an expression. The expression can include basic calculations (`{q1_id} + {q2_id}`), Boolean expressions (`{age} > 60`) and functions ('iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc.)."
    totalExpression: "표현식을 기준으로 합계 값을 계산할 수 있습니다. 표현식에는 기본 계산('{q1_id} + {q2_id}'), 부울 표현식('{age} > 60') 및 함수('iif()', 'today()', 'age()', 'min()', 'max()', 'avg()' 등)이 포함될 수 있습니다.",
    // "Reference a column ID to require a user to provide a unique response for each question within the specified column."
    keyName: "지정된 열에 동일한 값이 포함되어 있으면 현장조사에서 \"고유하지 않은 키 값\" 오류가 발생합니다.",
    // "Type a subtitle."
    description: "자막을 입력합니다.",
    // [Auto-translated] "Choose a language to begin creating your survey. To add a translation, switch to a new language and translate the original text here or in the Translations tab."
    locale: "설문조사 만들기를 시작할 언어를 선택합니다. 번역을 추가하려면 새 언어로 전환하고 여기 또는 번역 탭에서 원본 텍스트를 번역합니다.",
    // "Sets the location of a detail section in relation to a row. Choose from: \"None\" - no detail section is added; \"Under the row\" - a detail section is placed under each row of the matrix; \"Under the row, display one detail section only\" - a detail section is displayed under a single row only, the remaining sections are collapsed."
    detailPanelMode: "행을 기준으로 세부 정보 섹션의 위치를 설정합니다. 다음 중에서 선택: \"없음\" - 확장이 추가되지 않습니다. \"행 아래\" - 행 확장이 행렬의 각 행 아래에 배치됩니다. \"행 아래에 한 행 확장만 표시\" - 확장은 단일 행 아래에만 표시되고 나머지 행 확장은 축소됩니다.",
    // "Choose from: \"None\" - image maintains its original size; \"Contain\" - image is resized to fit while maintaining its aspect ratio; \"Cover\" - image fills the entire box while maintaining its aspect ratio; \"Fill\" - image is stretched to fill the box without maintaining its aspect ratio."
    imageFit: "다음 중에서 선택: \"없음\" - 이미지가 원래 크기를 유지합니다. \"Contain\" - 가로 세로 비율을 유지하면서 이미지의 크기가 조정됩니다. \"표지\" - 이미지가 종횡비를 유지하면서 전체 상자를 채웁니다. \"채우기\" - 가로 세로 비율을 유지하지 않고 상자를 채우기 위해 이미지가 늘어납니다.",
    // "The \"Inherit\" option applies a survey-level setting (\"Disabled\" by default)."
    autoGrow: "데이터가 입력될 때 입력 필드의 높이를 점진적으로 늘립니다. \"입력 필드 높이(줄 단위)\" 설정을 재정의합니다.",
    // [Auto-translated] "The \"Inherit\" option applies a survey-level setting (\"Enabled\" by default)."
    allowResize: "\"상속\" 옵션은 설문조사 수준 설정을 적용합니다(기본적으로 \"활성화됨).",
    // [Auto-translated] "A time interval in seconds after which the survey auto-advances to the \"Thank You\" page. When set to 0, counts the time spent on the survey."
    timeLimit: "설문조사가 자동으로 \"감사합니다\" 페이지로 이동하는 시간 간격(초)입니다. 0으로 설정하면 현장조사에 소요된 시간을 계산합니다.",
    // [Auto-translated] "A time interval in seconds after which the survey auto-advances to the next page. Hides the \"Previous\" navigation button. When set to 0, counts the time spent on the current page."
    timeLimitPerPage: "설문조사가 자동으로 다음 페이지로 진행되는 시간 간격(초)입니다. \"이전\" 탐색 버튼을 숨깁니다. 0으로 설정하면 현재 페이지에서 보낸 시간을 계산합니다.",
    // [Auto-translated] "Enable this option to trigger validation when a user focuses on an empty input field and then leaves it without making any changes."
    validateVisitedEmptyFields: "이 옵션을 사용하면 사용자가 빈 입력 필드에 집중한 다음 변경하지 않고 떠날 때 유효성 검사를 트리거합니다.",
    page: {
      // "A page ID that is not visible to respondents."
      name: "응답자에게 표시되지 않는 페이지 ID입니다.",
      // "Type a page subtitle."
      description: "페이지 부제목을 입력합니다.",
      // "A caption displayed on a navigation button in the progress bar or table of contents (TOC). If you leave this field empty, the navigation button will use the page title or page name. To enable the progress bar or TOC, go to \"Survey\" → \"Navigation\"."
      navigationTitle: "진행률 표시줄 또는 목차(TOC)의 탐색 단추에 표시되는 캡션입니다. 이 필드를 비워 두면 탐색 버튼에서 페이지 제목 또는 페이지 이름을 사용합니다. 진행률 표시줄 또는 TOC를 활성화하려면 \"설문 조사\" → \"탐색\"으로 이동합니다.",
      // "A time interval in seconds after which the survey auto-advances to the next page. Hides the \"Previous\" navigation button. When set to 0, counts the time spent on the current page."
      timeLimit: "설문조사가 다음 페이지로 자동 넘어가는 시간 간격(초)입니다.",
      // "Use the magic wand icon to set a conditional rule that determines page visibility."
      visibleIf: "마술 지팡이 아이콘을 사용하여 페이지 표시 여부를 결정하는 조건부 규칙을 설정할 수 있습니다.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the page."
      enableIf: "마술 지팡이 아이콘을 사용하여 페이지에 대해 읽기 전용 모드를 비활성화하는 조건부 규칙을 설정합니다.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "마술 지팡이 아이콘을 사용하여 하나 이상의 중첩된 질문에 답변이 없는 한 설문조사 제출을 금지하는 조건부 규칙을 설정합니다.",
      // "Applies to all questions within this page. When set to \"Hidden\", it also hides question descriptions. If you want to override this setting, define title alignment rules for individual questions or panels. The \"Inherit\" option applies the survey-level setting (\"Top\" by default)."
      questionTitleLocation: "이 페이지 내의 모든 질문에 적용됩니다. 이 설정을 재정의하려면 개별 질문 또는 패널에 대한 제목 정렬 규칙을 정의합니다. \"상속\" 옵션은 설문조사 수준 설정(기본적으로 \"상단\")을 적용합니다.",
      // [Auto-translated] "Sets consistent width for question titles when they are aligned to the left of their question boxes. Accepts CSS values (px, %, in, pt, etc.)."
      questionTitleWidth: "질문 제목이 질문 상자의 왼쪽에 정렬될 때 일관된 너비를 설정합니다. CSS 값(px, %, in, pt 등)을 허용합니다.",
      // "Sets the location of an error message in relation to the question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box. The \"Inherit\" option applies the survey-level setting (\"Top\" by default)."
      questionErrorLocation: "잘못된 입력이 있는 질문과 관련된 오류 메시지의 위치를 설정합니다. 다음 중 하나를 선택합니다. \"상단\" - 오류 텍스트가 질문 상자 상단에 배치됩니다. \"하단\" - 오류 텍스트가 질문 상자 하단에 배치됩니다. \"상속\" 옵션은 설문조사 수준 설정(기본적으로 \"상단\")을 적용합니다.",
      // "Keeps the original order of questions or randomizes them. The \"Inherit\" option applies the survey-level setting (\"Original\" by default). The effect of this setting is only visible in the Preview tab."
      questionOrder: "질문의 원래 순서를 유지하거나 무작위화합니다. \"상속\" 옵션은 설문조사 수준 설정(기본적으로 \"원본\")을 적용합니다. 이 설정의 효과는 미리보기 탭에서만 볼 수 있습니다.",
      // "Sets the visibility of navigation buttons on the page. The \"Inherit\" option applies the survey-level setting, which defaults to \"Visible\"."
      showNavigationButtons: "페이지에서 탐색 단추의 표시 여부를 설정합니다. \"상속\" 옵션은 설문조사 수준 설정을 적용하며, 기본값은 \"표시\"입니다.",
      // [Auto-translated] "This table lets you configure each grid column on the page. It automatically sets the width percentage for each column based on the maximum number of elements in a row. To customize the grid layout, manually adjust these values and define the title width for all questions in each column."
      gridLayoutColumns: "이 테이블을 사용하면 페이지의 각 그리드 열을 구성할 수 있습니다. 행의 최대 요소 수를 기준으로 각 열의 너비 백분율을 자동으로 설정합니다. 그리드 레이아웃을 사용자 지정하려면 이러한 값을 수동으로 조정하고 각 열의 모든 질문에 대한 제목 너비를 정의하십시오.",
      // [Auto-translated] "Specifies how questions on this page appear when they are read-only. \"Read-Only\" displays the questions with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the survey (\"Read-Only\" by default)."
      readOnlyMode: "이 페이지의 질문이 읽기 전용일 때 어떻게 나타나는지 명시합니다. \"읽기 전용\"은 질문을 평소 입력 컨트롤로 표시하지만 편집 시 비활성화되어 있습니다. \"보기\"는 답변을 텍스트나 기타 비인터라믹 요소로 표시합니다. \"상속\"은 설문조사 모드(\"기본적으로 읽기 전용\")를 사용합니다."
    },
    // [Auto-translated] "Sets the location of a timer on a page."
    timerLocation: "페이지에서 타이머의 위치를 설정합니다.",
    // "Choose from: \"Locked\" - users cannot expand or collapse entries; \"Collapse all\" - all entries start in a collapsed state; \"Expand all\" - all entries start in an expanded state; \"First expanded\" - only the first entry is initially expanded. Applies if \"Entry display mode\" is set to \"List\" and the \"Entry title pattern\" property is specified."
    panelsState: "다음 중에서 선택: \"잠김\" - 사용자가 패널을 확장하거나 축소할 수 없습니다. \"모두 축소\" - 모든 패널이 축소된 상태에서 시작됩니다. \"모두 확장\" - 모든 패널이 확장된 상태에서 시작됩니다. \"첫 번째 확장\" - 첫 번째 패널만 처음에 확장됩니다.",
    // [Auto-translated] "Enter a shared property name within the array of objects that contains the image or video file URLs you want to display in the choice list."
    imageLinkName: "선택 목록에 표시할 이미지 또는 비디오 파일 URL이 포함된 객체 배열 내에 공유 속성 이름을 입력합니다.",
    // "The left value serves as an item ID used in conditional rules, the right value is displayed to respondents."
    choices: "왼쪽 값은 조건부 규칙에 사용되는 항목 ID 역할을 하며, 오른쪽 값은 응답자에게 표시됩니다.",
    // [Auto-translated] "Type a user-friendly title to display."
    title: "표시할 사용자에게 친숙한 제목을 입력합니다.",
    // [Auto-translated] "Ensures that users won't complete the survey until files are uploaded."
    waitForUpload: "파일이 업로드될 때까지 사용자가 설문조사를 완료하지 않도록 합니다.",
    // [Auto-translated] "Accepts CSS values (px, %, in, pt, etc.)."
    minWidth: "CSS 값(px, %, in, pt 등)을 허용합니다.",
    // [Auto-translated] "Accepts CSS values (px, %, in, pt, etc.)."
    maxWidth: "CSS 값(px, %, in, pt 등)을 허용합니다.",
    // "Accepts CSS values (px, %, in, pt, etc.)."
    width: "CSS 값(px, %, in, pt 등)을 허용합니다.",
    // [Auto-translated] "A join identifier is a custom key that you can assign to several questions to link them together and sync their values. These values will be merged into a single array or object and stored in survey results using the key as the property name."
    valueName: "조인 식별자는 여러 질문에 할당하여 서로 연결하고 값을 동기화할 수 있는 사용자 지정 키입니다. 이러한 값은 단일 배열 또는 객체로 병합되고 키를 속성 이름으로 사용하여 현장조사 결과에 저장됩니다.",
    // [Auto-translated] "A value displayed in HTML questions and in the dynamic titles and descriptions of survey elements when the question value is empty."
    defaultDisplayValue: "HTML 질문과 설문 요소의 동적 제목 및 설명에 표시되는 값으로, 질문 값이 비어 있을 때 표시됩니다.",
    // [Auto-translated] "In single- and multiple-selection question types, each choice option has an ID and display value. When selected, this setting shows a display value instead of an ID value in HTML questions and dynamic titles and descriptions of survey elements."
    useDisplayValuesInDynamicTexts: "단답형 및 다중선택 질문 유형에서 각 선택 옵션에는 ID와 표시 값이 있습니다. 이 설정을 선택하면 HTML 질문과 동적 제목 및 현장조사 요소에 대한 설명에서 ID 값 대신 표시 값이 표시됩니다.",
    // "Choose whether or not to clear question values hidden by conditional logic and when to do it. The \"Inherit\" option applies the survey-level setting (\"Upon survey completion\" by default)."
    clearIfInvisible: "조건부 논리에 의해 숨겨진 질문 값을 지울지 여부와 지울 시기를 선택합니다. \"상속\" 옵션은 설문조사 수준 설정(기본적으로 \"설문조사 완료 시\")을 적용합니다.",
    // "Choose from: \"All\" - copies all choice options from the selected question; \"Selected\" - dynamically copies only selected choice options; \"Unselected\" - dynamically copies only unselected choice options. The \"None\" and \"Other\" options are copied by default if enabled in the source question."
    choicesFromQuestionMode: "다음 중에서 선택: \"모두\" - 선택한 질문의 모든 선택 옵션을 복사합니다. \"선택됨\" - 선택한 선택 옵션만 동적으로 복사합니다. \"선택되지 않음\" - 선택되지 않은 선택 옵션만 동적으로 복사합니다. \"없음\" 및 \"기타\" 옵션은 원본 질문에서 활성화된 경우 기본적으로 복사됩니다.",
    // [Auto-translated] "In single- and multiple-selection question types, each choice option has an ID and display value. This setting specifies which matrix column or panel question should provide the IDs."
    choiceValuesFromQuestion: "단일 선택 및 다중 선택 질문 유형에서 각 선택 옵션에는 ID와 표시 값이 있습니다. 이 설정은 ID를 제공해야 하는 행렬 열 또는 패널 질문을 지정합니다.",
    // [Auto-translated] "In single- and multiple-selection question types, each choice option has an ID and display value. This setting specifies which matrix column or panel question should provide the display texts."
    choiceTextsFromQuestion: "단일 선택 및 다중 선택 질문 유형에서 각 선택 옵션에는 ID와 표시 값이 있습니다. 이 설정은 표시 텍스트를 제공해야 하는 행렬 열 또는 패널 질문을 지정합니다.",
    // [Auto-translated] "Select to let respondents add their own choices if the desired option isn't available in the dropdown. Custom choices will only be stored temporarily for the duration of the current browser session."
    allowCustomChoices: "드롭다운에서 원하는 옵션을 사용할 수 없는 경우 응답자가 자신의 선택 항목을 추가할 수 있도록 하려면 선택합니다. 사용자 지정 선택 항목은 현재 브라우저 세션 동안 일시적으로만 저장됩니다.",
    // [Auto-translated] "When selected, users can include additional input in a separate comment box."
    showOtherItem: "이 옵션을 선택하면 사용자가 별도의 주석 상자에 추가 입력을 포함할 수 있습니다.",
    // "Displays each special choice option (\"None\", \"Other\", \"Select All\") on a new line, even when using a multiple-column layout."
    separateSpecialChoices: "각 특수 선택 옵션(\"없음\", \"기타\", \"모두 선택\")을 새 줄에 표시합니다(여러 열 레이아웃을 사용하는 경우에도 마찬가지임).",
    // [Auto-translated] "Specify the location within the service dataset where the target array of objects is located. Leave empty if the URL already points to the array."
    path: "서비스 데이터 세트 내에서 대상 객체 배열이 있는 위치를 지정합니다. URL이 이미 배열을 가리키는 경우 비워 둡니다.",
    choicesbyurl: {
      // "Enter a uniform property name within the array of objects whose value will be stored as a response in survey results."
      valueName: " "
    },
    // [Auto-translated] "Enter a uniform property name within the array of objects that contains the values you want to display in the choice list."
    titleName: "선택 목록에 표시할 값을 포함하는 객체 배열 내에 균일한 특성 이름을 입력합니다.",
    // [Auto-translated] "Select to allow the service to return an empty response or array."
    allowEmptyResponse: "서비스가 빈 응답 또는 배열을 반환하도록 허용하려면 선택합니다.",
    // [Auto-translated] "Use the magic wand icon to set a conditional rule that determines the visibility of all choice options."
    choicesVisibleIf: "마술 지팡이 아이콘을 사용하여 모든 선택 옵션의 표시 유형을 결정하는 조건부 규칙을 설정합니다.",
    // [Auto-translated] "The left value serves as an item ID used in conditional rules, the right value is displayed to respondents."
    rateValues: "왼쪽 값은 조건부 규칙에 사용되는 항목 ID 역할을 하며, 오른쪽 값은 응답자에게 표시됩니다.",
    rating: {
      // "\"Auto\" selects between the \"Buttons\" and \"Dropdown\" modes based on the available width. When the width is insufficient to display buttons, the question displays a dropdown."
      displayMode: "\"자동\"은 사용 가능한 너비에 따라 \"버튼\"과 \"드롭다운\" 모드 중에서 선택합니다. 너비가 부족하여 버튼을 표시할 수 없는 경우 질문에 드롭다운이 표시됩니다."
    },
    // [Auto-translated] "Allows you to connect questions that produce results in different formats. When such questions are linked together using a join identifier, this shared property stores selected question values."
    valuePropertyName: "다양한 형식의 결과를 생성하는 질문을 연결할 수 있습니다. 이러한 질문이 조인 식별자를 사용하여 서로 연결되면 이 공유 속성은 선택한 질문 값을 저장합니다.",
    // [Auto-translated] "Select if you want to update the drop-down menu contents to match the search query that a user is typing in the input field."
    searchEnabled: "사용자가 입력 필드에 입력하는 검색어와 일치하도록 드롭다운 메뉴 내용을 업데이트하려면 선택합니다.",
    // [Auto-translated] "A value to save in survey results when respondents give a positive answer."
    valueTrue: "응답자들이 긍정적인 답변을 할 때 설문조사 결과에 저장하는 값입니다.",
    // [Auto-translated] "A value to save in survey results when respondents give a negative answer."
    valueFalse: "응답자들이 부정적인 답변을 할 때 설문조사 결과에 저장하는 값입니다.",
    // [Auto-translated] "It's not recommended that you disable this option as it overrides the Preview image and makes it hard for a user to understand whether the files have been uploaded."
    showPreview: "이 옵션은 미리 보기 이미지를 재정의하고 사용자가 파일이 업로드되었는지 여부를 이해하기 어렵게 만들기 때문에 사용하지 않도록 설정하지 않는 것이 좋습니다.",
    // [Auto-translated] "Adds a dropdown to each ranked choice to set its position without dragging."
    rankDropdownEnabled: "각 랭크 선택에 드래그 없이 위치를 설정할 수 있는 드롭다운을 추가합니다.",
    // [Auto-translated] "Enable to rank only selected choices. Users will drag selected items from the choice list to order them within the ranking area."
    selectToRankEnabled: "선택한 선택 항목만 순위를 지정할 수 있습니다. 사용자는 선택 목록에서 선택한 항목을 끌어 순위 영역 내에서 정렬합니다.",
    // [Auto-translated] "Enter a list of choices that will be suggested to the respondent during input."
    dataList: "입력 시 응답자에게 제안될 선택 사항 목록을 입력합니다.",
    // [Auto-translated] "The setting only resizes the input fields and doesn't affect the width of the question box."
    inputSize: "이 설정은 입력 필드의 크기만 조정하며 질문 상자의 너비에는 영향을 주지 않습니다.",
    // [Auto-translated] "Sets consistent width for all item labels. Accepts CSS values (px, %, in, pt, etc.)."
    itemTitleWidth: "모든 항목 레이블에 대해 일관된 너비를 설정합니다. CSS 값(px, %, in, pt 등)을 허용합니다.",
    // "Select how to align input value within the field. The default setting \"Auto\" aligns the input value to the right if currency or numeric masking is applied and to the left if not."
    inputTextAlignment: "필드 내에서 입력 값을 정렬하는 방법을 선택합니다. 기본 설정인 \"Auto\"는 통화 또는 숫자 마스킹이 적용된 경우 입력 값을 오른쪽에 정렬하고 그렇지 않은 경우 왼쪽에 정렬합니다.",
    // [Auto-translated] "Serves as a substitute when the image cannot be displayed on a user's device and for accessibility purposes."
    altText: "사용자의 장치에 이미지를 표시할 수 없는 경우 접근성을 위해 대신 사용할 수 있습니다.",
    // "Defines the color of the selected emoji when the Rating icon type is set to \"Smileys\". Choose between: \"Default\" - the selected emoji appears in default survey color; \"Scale\" - the selected emoji inherits color from the rating scale."
    rateColorMode: "등급 아이콘 유형이 \"스마일리\"로 설정된 경우 선택한 이모티콘의 색상을 정의합니다. 다음 중 하나를 선택합니다. \"기본값\" - 선택한 이모티콘이 기본 설문조사 색상으로 표시됩니다. \"척도\"-선택한 이모티콘은 등급 척도에서 색상을 상속합니다.",
    expression: {
      // "An expression ID that is not visible to respondents."
      name: "응답자에게 표시되지 않는 표현식 ID입니다.",
      // "Type an expression subtitle."
      description: "표현식 부제목을 입력합니다.",
      // "An expression can include basic calculations (`{q1_id} + {q2_id}`), conditions (`{age} > 60`), and functions ('iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc.)."
      expression: "표현식에는 기본 계산('{q1_id} + {q2_id}'), 조건('{age} > 60') 및 함수('iif()', 'today()', 'age()', 'min()', 'max()', 'avg()' 등)가 포함될 수 있습니다."
    },
    // "Select to store the \"Other\" option value as a separate property in survey results."
    storeOthersAsComment: "\"기타\" 옵션 값을 측량 결과에 별도의 속성으로 저장하려면 선택합니다.",
    // [Auto-translated] "Use {0} as a placeholder for the actual value."
    format: "{0} 실제 값의 자리 표시자로 사용합니다.",
    // [Auto-translated] "Select \"Custom\" to add your own file extensions on top of the predefined categories."
    acceptedCategories: "\"커스텀\"을 선택해 미리 정의된 카테고리 위에 자신만의 파일 확장자를 추가하세요.",
    // [Auto-translated] "Enter file extensions separated by commas (e.g., .csv, .xml)."
    acceptedTypes: "쉼표로 구분된 파일 확장자(예: .csv, .xml)를 입력하세요.",
    // [Auto-translated] "Arranges choice options in a multi-column layout. When set to 0, the options are displayed in a single line. Applies only to columns with \"Cell input type\" set to Radio Button Group or Checkboxes."
    columnColCount: "선택 옵션을 다중 열 레이아웃으로 정렬합니다. 0으로 설정하면 옵션이 한 줄로 표시됩니다. \"셀 입력 유형\"이 라디오 단추 그룹 또는 확인란으로 설정된 열에만 적용됩니다.",
    // [Auto-translated] "Select the data type that the user's browser can retrieve. This data is sourced either from past values entered by the user or from pre-configured values if any have been saved by the user for autocompletion."
    autocomplete: "사용자의 브라우저에서 검색할 수 있는 데이터 유형을 선택합니다. 이 데이터는 사용자가 입력한 과거 값 또는 자동 완성을 위해 사용자가 저장한 미리 구성된 값(있는 경우)에서 가져옵니다.",
    // "Applies when \"File source type\" is \"Local file\" or when camera is unavailable"
    filePlaceholder: "\"소스 유형\"이 \"로컬 파일\"이거나 카메라를 사용할 수 없는 경우에 적용됩니다.",
    // "Applies when \"File source type\" is \"Camera\"."
    photoPlaceholder: "\"소스 유형\"이 \"카메라\"인 경우에 적용됩니다.",
    // "Applies when \"File source type\" is \"Local file or camera\"."
    fileOrPhotoPlaceholder: "\"소스 유형\"이 \"로컬 파일 또는 카메라\"인 경우에 적용됩니다.",
    // "Arranges choice options in a multi-column layout. When set to 0, the options are displayed in a single line."
    colCount: "선택 옵션을 다중 열 레이아웃으로 정렬합니다. 0으로 설정하면 옵션이 한 줄로 표시됩니다.",
    multipletext: {
      // [Auto-translated] "Arranges text boxes in a multi-column layout."
      colCount: "텍스트 상자를 다중 열 레이아웃으로 정렬합니다."
    },
    masksettings: {
      // "Select if you want to store the question value with an applied mask in survey results."
      saveMaskedValue: "마스크가 적용된 질문 값을 현장조사 결과에 저장하려면 선택합니다."
    },
    regionalformat: {
      // [Auto-translated] "A region whose formats apply to date-time, numeric, and currency input masks. If not specified, the survey language is used."
      locale: "날짜-시간, 숫자, 통화 입력 마스크에 적용되는 형식의 지역입니다. 명시되지 않은 경우, 설문 언어가 사용됩니다.",
      // [Auto-translated] "Overrides the region's date format used in input masks. The pattern can contain separator characters and the following placeholders:<br>`m` - Month number.<br>`mm` - Month number, with a leading zero for single-digit values.<br>`d` - Day of the month.<br>`dd` - Day of the month, with a leading zero for single-digit values.<br>`yy` - The last two digits of the year.<br>`yyyy` - Four-digit year."
      datePattern: "입력 마스크에 사용되는 지역의 날짜 형식을 덮어씁니다. 패턴은 구분자 문자와 다음 자리 표시자를 포함할 수 있습니다: <br>'m' - 월 번호.<br> 'mm' - 월 번호, 1자리 값은 0이 있는 월. <br>'d' - 월의 요일<br>. 'dd' - 월의 요일, 1자리 숫자는 0이 있는 날짜. <br>'yy' - 연도의 마지막 두 자리. <br>'yyyy' - 4자리 연도.",
      // [Auto-translated] "Overrides the region's time format used in input masks. The pattern can contain separator characters and the following placeholders:<br>`H` - Hours in 24-hour format.<br>`HH` - Hours in 24-hour format, with a leading zero for single-digit values.<br>`h` - Hours in 12-hour format.<br>`hh` - Hours in 12-hour format, with a leading zero for single-digit values.<br>`MM` - Minutes.<br>`ss` - Seconds.<br>`TT` - 12-hour clock period in uppercase (AM/PM).<br>`tt` - 12-hour clock period in lowercase (am/pm)."
      timePattern: "입력 마스크에서 사용되는 지역 시간 형식을 덮어쓴다. 패턴에는 구분자 문자와 다음 자리 표시자가 포함될 수 있다: <br>'H' - 24시간 형식의 시간.<br> 'HH' - 24시간 형식의 시간, 1자리 숫자는 0이 있는 경우. <br>'h' - 12시간 형식의 시간. <br>'hh' - 12시간 형식의 시간, 1자리 숫자는 0이 앞에 붙는 경우. <br>'MM' - 분. <br>'ss' - 초. <br>'TT' - 대문자 12시간 시계 주기 (AM/<br>PM). 'tt' - 소문자 12시간 시계 주기 (am/pm).",
      // [Auto-translated] "Overrides the symbol the region uses to separate the fractional part from the integer part of a displayed number in input masks."
      decimalSeparator: "입력 마스크에서 표시된 숫자의 소수 부분과 정수 부분을 구분하는 영역의 기호를 덮어씁니다.",
      // [Auto-translated] "Overrides the symbol the region uses to separate the digits of a large number into groups of three in input masks."
      thousandsSeparator: "입력 마스크에서 많은 숫자의 숫자를 세 개의 그룹으로 분리하는 영역의 기호를 덮어씁니다.",
      // [Auto-translated] "Overrides the region's currency symbol or code used in input masks."
      currencySymbol: "입력 마스크에 사용되는 지역의 통화 기호나 코드를 덮어씁니다.",
      // [Auto-translated] "Overrides the region's currency pattern used in input masks. The pattern can contain the following placeholders:<br>`@` - Currency symbol or code.<br>`#` - Number.<br>`-` - Position of the minus sign in negative values (if omitted, the minus sign is placed at the beginning)."
      currencyPattern: "입력 마스크에서 사용되는 지역의 통화 패턴을 덮어씁니다. 패턴에는 다음과 같은 자리 표시자가 포함될 수 있습니다: <br>'@' - 통화 기호 또는 코드.<br> '#' - 숫자. <br>'-' - 음수 값에서 마이너스 부호의 위치(생략 시 마이너스 부호는 처음에 배치됨)."
    },
    patternmask: {
      // "The pattern can contain string literals and the following placeholders: `9` - for a digit; `a` - for an upper- or lower-case letter; `#` - for a digit or an upper- or lower-case letter. Use backslash `\\` to escape a character."
      pattern: "패턴에는 문자열 리터럴과 다음 자리 표시자가 포함될 수 있습니다. '9' - 숫자의 경우; 'a' - 대문자 또는 소문자의 경우; '#' - 숫자 또는 대문자 또는 소문자의 경우. 백슬래시 '\\'를 사용하여 문자를 이스케이프합니다."
    },
    datetimemask: {
      // "The pattern can contain separator characters and the following placeholders:<br>`m` - Month number.<br>`mm` - Month number, with leading zero for single-digit values.<br>`d` - Day of the month.<br>`dd` - Day of the month, with leading zero for single-digit values.<br>`yy` - The last two digits of the year.<br>`yyyy` - Four-digit year.<br>`H` - Hours in 24-hour format.<br>`HH` - Hours in 24-hour format, with leading zero for single-digit values.<br>`h` - Hours in 12-hour format.<br>`hh` - Hours in 12-hour format, with leading zero for single-digit values.<br>`MM` - Minutes.<br>`ss` - Seconds.<br>`TT` - 12-hour clock period in upper case (AM/PM).<br>`tt` - 12-hour clock period in lower case (am/pm)."
      pattern: "패턴에는 구분 기호와 다음 자리 표시자가 포함될 수 있습니다<br>.'m' - 월 번호입니다.<br>'mm' - 월 숫자 값으로, 한 자리 값의 경우 앞에 0이 옵니다. <br>'d' - 해당 월의 일. <br>'dd' - 한 자리 값의 경우 앞에 0이 오는 월의 일입니다. <br>'yy' - 연도의 마지막 두 자리 숫자입니다. <br>'yyyy' - 4자리 연도입니다. <br>'H' - 24시간 형식의 시간입니다. <br>'HH' - 24시간 형식의 시간으로, 한 자리 값의 경우 앞에 0이 옵니다. <br>'h' - 12시간 형식의 시간입니다. <br>'hh' - 12시간 형식의 시간으로, 한 자리 값의 경우 앞에 0이 옵니다. <br>'MM' - 분. <br>'ss' - 초. <br>'TT' - 대문자로 된 12시간제 기간(AM/PM)입니다. <br>'tt' - 소문자로 된 12시간제 기간(오전/오후)입니다."
    },
    numericmask: {
      // "A symbol used to separate the fractional part from the integer part of a displayed number."
      decimalSeparator: "표시된 숫자의 정수 부분에서 소수 부분을 구분하는 데 사용되는 기호입니다.",
      // "A symbol used to separate the digits of a large number into groups of three."
      thousandsSeparator: "큰 숫자의 숫자를 3개의 그룹으로 구분하는 데 사용되는 기호입니다.",
      // "Limits how many digits to retain after the decimal point for a displayed number."
      precision: "표시된 숫자의 소수점 뒤에 유지할 자릿수를 제한합니다.",
      // [Auto-translated] "Displays trailing zeros in the fractional part up to the specified precision. For example, with a precision of 2, an input value of 1.2 is displayed as 1.20."
      showTrailingZeros: "명시된 정밀도까지 분수 부분의 뒤쪽 0을 표시합니다. 예를 들어, 정밀도가 2일 때는 입력값 1.2를 1.20으로 표시합니다."
    },
    currencymask: {
      // [Auto-translated] "A currency symbol or code displayed with the value. The region's symbol is used by default. Clear this property to display no symbol."
      currencySymbol: "값과 함께 표시되는 화폐 기호 또는 코드. 기본적으로 해당 지역의 기호가 사용됩니다. 이 속성을 지우면 기호가 표시되지 않습니다.",
      // [Auto-translated] "Specifies the positions of the number, currency symbol, and minus sign. The pattern can contain the following placeholders:<br>`@` - Currency symbol or code.<br>`#` - Number.<br>`-` - Position of the minus sign in negative values (if omitted, the minus sign is placed at the beginning)."
      currencyPattern: "숫자, 통화 기호, 마이너스 기호의 위치를 지정합니다. 패턴에는 다음과 같은 자리 표시자를 포함할 수 있습니다: <br>'@' - 통화 기호 또는 코드.<br> '#' - 숫자. <br>'-' - 음수 값에서의 마이너스 부호 위치(생략 시 마이너스 부호는 맨 앞에 위치)."
    },
    theme: {
      // "This setting applies only to questions outside of a panel."
      isPanelless: "이 설정은 패널 외부의 질문에만 적용됩니다.",
      // "Sets a supplementary color that highlights key survey elements."
      primaryColor: "주요 측량 요소를 강조하는 보조 색상을 설정합니다.",
      // "Adjusts the transparency of panels and question boxes relative to the survey background."
      panelBackgroundTransparency: "설문조사 배경을 기준으로 패널과 질문 상자의 투명도를 조정합니다.",
      // "Adjusts the transparency of input elements relative to the survey background."
      questionBackgroundTransparency: "현장조사 배경에 상대적인 입력 요소의 투명도를 조정합니다.",
      // "Sets the corner radius for all rectangular elements. Enable the Advanced Mode if you want to set individual corner radius values for input elements or panels and question boxes."
      cornerRadius: "모든 직사각형 요소의 구석 반지름을 설정합니다. Advanced Mode(고급 모드)를 활성화하면 입력 요소 또는 패널 및 질문 상자에 대한 개별 모서리 반경 값을 설정할 수 있습니다.",
      // [Auto-translated] "Sets the main background color of the survey."
      "--sjs2-color-utility-surface-survey": "설문조사의 주요 배경색을 설정합니다."
    },
    header: {
      // "The \"Same as container\" option auto-adjusts the header content area width to fit into the HTML element the survey is placed in."
      inheritWidthFrom: "\"컨테이너와 동일\" 옵션은 설문조사가 배치된 HTML 요소에 맞게 헤더 콘텐츠 영역 너비를 자동으로 조정합니다.",
      // [Auto-translated] "The width of the header area that contains the survey title and description, measured in pixels."
      textAreaWidth: "설문조사 제목과 설명이 포함된 헤더 영역의 너비로, 픽셀 단위로 측정됩니다.",
      // [Auto-translated] "When enabled, the top of the survey overlays the bottom of the header."
      overlapEnabled: "활성화하면 설문조사의 상단이 헤더의 하단에 오버레이됩니다.",
      // [Auto-translated] "When set to 0, the height is calculated automatically to accommodate the header's content."
      mobileHeight: "0으로 설정하면 헤더의 내용을 수용하기 위해 높이가 자동으로 계산됩니다."
    },
    // "The \"Same as container\" option auto-adjusts the progress bar area width to fit into the HTML element the survey is placed in."
    progressBarInheritWidthFrom: "\"컨테이너와 동일\" 옵션은 설문조사가 배치된 HTML 요소에 맞게 진행률 표시줄 영역 너비를 자동으로 조정합니다.",
    // [Auto-translated] "Used when the 'Survey layout' is set to 'Single input field per page'. In this layout, the matrix is split so that each input field appears on a separate page. Use the {rowIndex} placeholder to insert auto numbering, {rowTitle} or {rowName} to reference the row's title or ID, and {row.columnid} to include the value of a specific matrix column."
    singleInputTitleTemplate: "'설문조사 레이아웃'이 '페이지당 단일 입력 필드'로 설정된 경우에 사용됩니다. 이 레이아웃에서는 각 입력 필드가 별도의 페이지에 표시되도록 행렬이 분할됩니다. {rowIndex} 자리 표시자를 사용하여 자동 번호 매기기를 삽입하고, {rowTitle} 또는 {rowName}을 사용하여 행의 제목 또는 ID를 참조하고, {row.columnid}를 사용하여 특정 행렬 열의 값을 포함합니다."
  },
  // Properties
  p: {
    title: {
      // "title"
      name: "제목",
      // "Leave it empty, if it is the same as 'Name'"
      title: "'이름'과 같은 경우 비워 둡니다."
    },
    // [Auto-translated] "Allow multiple selection"
    multiSelect: "다중 선택 허용",
    // [Auto-translated] "Show image and video captions"
    showLabel: "이미지 및 비디오 캡션 표시",
    // [Auto-translated] "Swap the order of Yes and No"
    swapOrder: "예와 아니요의 순서를 바꿉니다.",
    // [Auto-translated] "Value"
    value: "값",
    // [Auto-translated] "Tab alignment"
    tabAlign: "탭 정렬",
    // [Auto-translated] "File source type"
    sourceType: "파일 소스 유형",
    // [Auto-translated] "Default camera"
    cameraFacingMode: "기본 카메라",
    // [Auto-translated] "Fit to container"
    fitToContainer: "컨테이너에 맞추기",
    // [Auto-translated] "Set value expression"
    setValueExpression: "설정 값 표현식",
    // "Description"
    description: "설명", // Auto-generated string
    // [Auto-translated] "Logo fit"
    logoFit: "로고 핏",
    // [Auto-translated] "Pages"
    pages: "페이지", // Auto-generated string
    // [Auto-translated] "Questions"
    questions: "질문", // Auto-generated string
    // "Triggers"
    triggers: "트리거",
    // [Auto-translated] "Custom variables"
    calculatedValues: "사용자 지정 변수",
    // [Auto-translated] "Survey id"
    surveyId: "설문조사 ID", // Auto-generated string
    // [Auto-translated] "Survey post id"
    surveyPostId: "설문조사 게시물 ID", // Auto-generated string
    // [Auto-translated] "Survey show data saving"
    surveyShowDataSaving: "설문 조사 쇼 데이터 저장", // Auto-generated string
    // [Auto-translated] "Question description alignment"
    questionDescriptionLocation: "질문 설명 정렬",
    // [Auto-translated] "Progress bar type"
    progressBarType: "진행률 표시줄 유형", // Auto-generated string
    // [Auto-translated] "Show table of contents (TOC)"
    showTOC: "목차(목차) 표시",
    // [Auto-translated] "TOC alignment"
    tocLocation: "목차 정렬",
    // [Auto-translated] "Question title pattern"
    questionTitlePattern: "질문 제목 패턴", // Auto-generated string
    // [Auto-translated] "Survey width mode"
    widthMode: "측량 폭 모드",
    // [Auto-translated] "Show brand info"
    showBrandInfo: "브랜드 정보 표시", // Auto-generated string
    // [Auto-translated] "Use display values in dynamic texts"
    useDisplayValuesInDynamicTexts: "동적 텍스트에서 표시 값 사용Use display values in dynamic texts",
    // "Visible if"
    visibleIf: "조건 충족시 보기", // Auto-generated string
    // [Auto-translated] "Default value expression"
    defaultValueExpression: "기본값 표현식",
    // [Auto-translated] "Required if"
    requiredIf: "다음과 같은 경우 필수입니다.", // Auto-generated string
    // [Auto-translated] "Reset value if"
    resetValueIf: "다음과 같은 경우 값을 재설정합니다.",
    // [Auto-translated] "Set value if"
    setValueIf: "다음과 같은 경우 값을 설정합니다.",
    // "Validation rules"
    validators: "유효성 검사기",
    // [Auto-translated] "Bindings"
    bindings: "바인딩", // Auto-generated string
    // [Auto-translated] "Render as"
    renderAs: "렌더링 형식", // Auto-generated string
    // [Auto-translated] "Attach original items"
    attachData: "원본 항목 첨부", // Auto-generated string
    // "Choices"
    choices: "선택",
    // "Choices by url"
    choicesByUrl: "URL을 통한 선택", // Auto-generated string
    // "Currency"
    currency: "화폐", // Auto-generated string
    // [Auto-translated] "Cell hint"
    cellHint: "셀 힌트", // Auto-generated string
    // [Auto-translated] "Total maximum fraction digits"
    totalMaximumFractionDigits: "총 최대 자릿수", // Auto-generated string
    // [Auto-translated] "Total minimum fraction digits"
    totalMinimumFractionDigits: "총 최소 자릿수", // Auto-generated string
    // "Columns"
    columns: "열", // Auto-generated string
    // [Auto-translated] "Detail elements"
    detailElements: "세부 요소", // Auto-generated string
    // [Auto-translated] "Allow adaptive actions"
    allowAdaptiveActions: "적응형 작업 허용", // Auto-generated string
    // [Auto-translated] "Default row value"
    defaultRowValue: "기본 행 값", // Auto-generated string
    // [Auto-translated] "Auto-expand new row details"
    detailPanelShowOnAdding: "새 행 세부 정보 자동 확장",
    // [Auto-translated] "Choices lazy load enabled"
    choicesLazyLoadEnabled: "선택 지연 로드 사용", // Auto-generated string
    // [Auto-translated] "Choices lazy load page size"
    choicesLazyLoadPageSize: "선택 지연 로드 페이지 크기", // Auto-generated string
    // [Auto-translated] "Input field component"
    inputFieldComponent: "입력 필드 구성 요소", // Auto-generated string
    // [Auto-translated] "Item component"
    itemComponent: "항목 구성 요소", // Auto-generated string
    // [Auto-translated] "Min"
    min: "분", // Auto-generated string
    // [Auto-translated] "Max"
    max: "최대", // Auto-generated string
    // [Auto-translated] "Min value expression"
    minValueExpression: "최소값 표현식", // Auto-generated string
    // [Auto-translated] "Max value expression"
    maxValueExpression: "최대값 표현식", // Auto-generated string
    // [Auto-translated] "Step"
    step: "걸음", // Auto-generated string
    // [Auto-translated] "Items for auto-suggest"
    dataList: "자동 제안 항목",
    // "Input field width (in characters)"
    inputSize: "항목 크기",
    // [Auto-translated] "Item label width"
    itemTitleWidth: "항목 레이블 너비",
    // [Auto-translated] "Input value alignment"
    inputTextAlignment: "입력 값 정렬",
    // [Auto-translated] "Elements"
    elements: "요소", // Auto-generated string
    // [Auto-translated] "Content"
    content: "콘텐츠", // Auto-generated string
    // [Auto-translated] "Navigation title"
    navigationTitle: "탐색 제목", // Auto-generated string
    // [Auto-translated] "Navigation description"
    navigationDescription: "탐색 설명", // Auto-generated string
    // [Auto-translated] "Long tap"
    longTap: "길게 탭하기", // Auto-generated string
    // [Auto-translated] "Expand input field dynamically"
    autoGrow: "입력 필드를 동적으로 확장",
    // [Auto-translated] "Enable resize handle"
    allowResize: "크기 조정 핸들 사용",
    // [Auto-translated] "Accept carriage return"
    acceptCarriageReturn: "캐리지 리턴 수락", // Auto-generated string
    // [Auto-translated] "Display mode"
    displayMode: "디스플레이 모드",
    // [Auto-translated] "Rate type"
    rateType: "비율 유형", // Auto-generated string
    // "Label"
    label: "라벨", // Auto-generated string
    // [Auto-translated] "Content mode"
    contentMode: "콘텐츠 모드",
    // [Auto-translated] "Image and thumbnail fit"
    imageFit: "이미지와 썸네일 맞춤",
    // [Auto-translated] "Alt text"
    altText: "대체 텍스트",
    // [Auto-translated] "Height"
    height: "높이", // Auto-generated string
    // [Auto-translated] "Height on smartphones"
    mobileHeight: "스마트폰의 높이",
    // [Auto-translated] "Pen color"
    penColor: "펜 색상", // Auto-generated string
    // [Auto-translated] "Background color"
    backgroundColor: "배경색",
    // [Auto-translated] "Template elements"
    templateElements: "템플릿 요소", // Auto-generated string
    // [Auto-translated] "Operator"
    operator: "연산자", // Auto-generated string
    // "Is variable"
    isVariable: "변수로 사용", // Auto-generated string
    // [Auto-translated] "Run expression"
    runExpression: "표현식 실행", // Auto-generated string
    // [Auto-translated] "Show caption"
    showCaption: "캡션 표시", // Auto-generated string
    // [Auto-translated] "Icon name"
    iconName: "아이콘 이름", // Auto-generated string
    // [Auto-translated] "Icon size"
    iconSize: "아이콘 크기", // Auto-generated string
    // [Auto-translated] "Precision"
    precision: "정밀", // Auto-generated string
    // [Auto-translated] "Matrix drag handle area"
    matrixDragHandleArea: "매트릭스 끌기 핸들 영역", // Auto-generated string
    // [Auto-translated] "Background image"
    backgroundImage: "배경 이미지",
    // [Auto-translated] "Background image fit"
    backgroundImageFit: "배경 이미지 맞춤", // Auto-generated string
    // [Auto-translated] "Background image attachment"
    backgroundImageAttachment: "배경 이미지 첨부", // Auto-generated string
    // [Auto-translated] "Background opacity"
    backgroundOpacity: "배경 불투명도", // Auto-generated string
    // [Auto-translated] "Enable rank dropdown"
    rankDropdownEnabled: "랭크 드롭다운 활성화",
    // [Auto-translated] "Allow selective ranking"
    selectToRankEnabled: "선택적 순위 허용",
    // [Auto-translated] "Ranking area alignment"
    selectToRankAreasLayout: "순위 영역 정렬",
    // [Auto-translated] "Text to show if all options are selected"
    selectToRankEmptyRankedAreaText: "모든 옵션이 선택된 경우 표시할 텍스트",
    // [Auto-translated] "Placeholder text for the ranking area"
    selectToRankEmptyUnrankedAreaText: "순위 영역의 자리 표시자 텍스트",
    // [Auto-translated] "Allow camera access"
    allowCameraAccess: "카메라 액세스 허용", // Auto-generated string
    // [Auto-translated] "Rating icon color mode"
    scaleColorMode: "등급 아이콘 색상 모드",
    // [Auto-translated] "Smileys color scheme"
    rateColorMode: "스마일리 색 구성표",
    // [Auto-translated] "Copy display value"
    copyDisplayValue: "표시 값 복사", // Auto-generated string
    // [Auto-translated] "Column span"
    effectiveColSpan: "열 범위",
    // [Auto-translated] "Progress bar area width"
    progressBarInheritWidthFrom: "진행률 표시줄 영역 너비",
    // [Auto-translated] "Theme name"
    themeName: "테마 이름"
  },
  theme: {
    // "Advanced mode"
    advancedMode: "어드밴스드 모드",
    // "Page"
    pageTitle: "페이지 제목 글꼴",
    // "Question box"
    questionTitle: "질문 제목 글꼴",
    // "Input element"
    editorPanel: "입력 요소",
    // [Auto-translated] "Lines"
    lines: "라인",
    // [Auto-translated] "Default"
    primaryDefaultColor: "기본값",
    // [Auto-translated] "Hover"
    primaryDarkColor: "호버",
    // [Auto-translated] "Selected"
    primaryLightColor: "선택한",
    // "Corner radius"
    cornerRadius: "코너 반경",
    // [Auto-translated] "Default background"
    backcolor: "기본 배경",
    // [Auto-translated] "Hover background"
    hovercolor: "배경 가리키기",
    // [Auto-translated] "Font color"
    fontColor: "글꼴 색상",
    // [Auto-translated] "Background color"
    backgroundColor: "배경색",
    // [Auto-translated] "Default color"
    primaryForecolor: "기본 색상",
    // [Auto-translated] "Disabled color"
    primaryForecolorLight: "비활성화 된 색상",
    // [Auto-translated] "Darker"
    borderDefault: "어두운",
    // [Auto-translated] "Lighter"
    borderLight: "라이터",
    // [Auto-translated] "Font family"
    fontFamily: "글꼴 모음",
    // [Auto-translated] "Regular"
    fontWeightRegular: "일반",
    // "Heavy"
    fontWeightHeavy: "아주 굵게",
    // [Auto-translated] "Semi-bold"
    fontWeightSemiBold: "세미 볼드(Semi-bold)",
    // "Bold"
    fontWeightBold: "굵게",
    // [Auto-translated] "Color"
    color: "색",
    // [Auto-translated] "Placeholder color"
    placeholderColor: "자리 표시자 색",
    // [Auto-translated] "Size"
    size: "크기",
    // [Auto-translated] "Line height"
    lineHeight: "노선 높이",
    // [Auto-translated] "Opacity"
    opacity: "불투명도",
    // [Auto-translated] "X"
    boxShadowX: "X",
    // [Auto-translated] "Y"
    boxShadowY: "Y",
    // [Auto-translated] "Add Shadow Effect"
    boxShadowAddRule: "그림자 효과 추가",
    // [Auto-translated] "Blur"
    boxShadowBlur: "흐리게",
    // [Auto-translated] "Spread"
    boxShadowSpread: "전파",
    // [Auto-translated] "Drop"
    boxShadowDrop: "방울",
    // [Auto-translated] "Inner"
    boxShadowInner: "내부",
    names: {
      // [Auto-translated] "Default"
      default: "기본값",
      // [Auto-translated] "Contrast"
      contrast: "대조",
      // [Auto-translated] "Borderless"
      borderless: "국경",
      // [Auto-translated] "Flat"
      flat: "플랫",
      // [Auto-translated] "Plain"
      plain: "평야",
      // [Auto-translated] "Soft"
      soft: "부드럽게",
      // [Auto-translated] "3D"
      threedimensional: ".3D",
      // [Auto-translated] "Monochrome"
      monochrome: "단색"
    },
    colors: {
      // [Auto-translated] "Teal"
      teal: "청록",
      // [Auto-translated] "Blue"
      blue: "파랑",
      // [Auto-translated] "Purple"
      purple: "보라색",
      // [Auto-translated] "Orchid"
      orchid: "난초",
      // [Auto-translated] "Tulip"
      tulip: "튤립",
      // [Auto-translated] "Brown"
      brown: "갈색",
      // [Auto-translated] "Green"
      green: "녹색",
      // [Auto-translated] "Gray"
      gray: "회색"
    }
  },
  creatortheme: {
    // [Auto-translated] "Primary"
    "--sjs-primary-background-500": "본래의",
    // [Auto-translated] "Secondary"
    "--sjs-secondary-background-500": "보조",
    // [Auto-translated] "UI elements"
    userInterfaceBaseUnit: "UI 요소",
    // [Auto-translated] "Font"
    fontScale: "글꼴",
    names: {

    }
  },
  preset: {
    names: {
      // [Auto-translated] "Basic"
      basic: "기본",
      // [Auto-translated] "Advanced"
      advanced: "고급",
      // [Auto-translated] "Expert"
      expert: "전문가"
    },
    // [Auto-translated] "Preset applied"
    presetApplied: "프리셋 적용"
  },
  // Results of survey-core/linter, shown in the JSON tab. A message key is composed as
  linter: {
    // [Auto-translated] "Line: {0}. "
    lineNumber: "라인: {0}.", // {0} 1-based line number, prefixes an entry of the error list
    fixes: {
      "choices/dead-source": {
        // [Auto-translated] "Use the suggested name"
        setName: "제안된 이름을 사용하세요"
      },
      "choices/duplicate": {
        // [Auto-translated] "Remove the repeated item"
        removeItem: "반복되는 항목을 제거하세요"
      },
      "element/unknown-type": {
        // [Auto-translated] "Use the suggested type"
        setType: "추천된 유형을 사용하세요"
      },
      "expression/unknown-function": {
        // [Auto-translated] "Use the suggested function"
        renameFunction: "제안된 기능을 사용하세요"
      },
      "mask/mismatch": {
        // [Auto-translated] "Use the suggested mask"
        setMaskType: "추천된 마스크를 사용하세요"
      },
      "name/duplicate": {
        // [Auto-translated] "Give the element a free name"
        renameElement: "원소에 자유로운 이름을 붙이세요"
      },
      "name/reserved": {
        // [Auto-translated] "Give the element a free name"
        renameElement: "원소에 자유로운 이름을 붙이세요"
      },
      "property/dead": {
        // [Auto-translated] "Remove the property"
        removeKey: "부동산을 제거하세요"
      },
      "property/invalid-value": {
        // [Auto-translated] "Use the nearest allowed value"
        clampToRange: "가장 가까운 허용 값을 사용하세요",
        // [Auto-translated] "Remove the property"
        removeKey: "부동산을 제거하세요",
        // [Auto-translated] "Use the suggested value"
        useAllowedValue: "권장 값을 사용하세요"
      },
      "property/not-an-array": {
        // [Auto-translated] "Turn the value into a list"
        wrapInArray: "값을 리스트로 변환하세요"
      },
      "property/required": {
        // [Auto-translated] "Give the element a name"
        setName: "원소에 이름을 붙이세요"
      },
      "property/unknown": {
        // [Auto-translated] "Remove the property"
        removeKey: "부동산을 제거하세요",
        // [Auto-translated] "Rename the property"
        renameKey: "부동산 이름 변경"
      },
      "reference/unknown": {
        // [Auto-translated] "Use the suggested name"
        renameReference: "제안된 이름을 사용하세요",
        // [Auto-translated] "Use the suggested name"
        setKeyName: "제안된 이름을 사용하세요"
      },
      "trigger/unknown-target": {
        // [Auto-translated] "Use the suggested name"
        setName: "제안된 이름을 사용하세요"
      },
      "trigger/unknown-type": {
        // [Auto-translated] "Use the suggested type"
        setType: "추천된 유형을 사용하세요"
      },
      "validator/unknown-type": {
        // [Auto-translated] "Use the suggested type"
        setType: "추천된 유형을 사용하세요"
      }
    },
    messages: {
      "expression/syntax": {
        // [Auto-translated] "The expression \"{expression}\" cannot be parsed."
        unparsable: "\"{expression}\"이라는 표현은 구식 해석이 불가능합니다."
      },
      "reference/unknown": {
        // [Auto-translated] "\"{name}\" is not found - no question, panel, page, calculated value, or variable with that name exists."
        notFound: "\"{name}\"는 찾지 못했으며, 해당 이름으로 질문, 패널, 페이지, 계산된 값, 변수가 존재하지 않습니다.",
        // [Auto-translated] "\"{segment}\" is not found in {containerType} \"{root}\" (reference: {name})."
        inContainer: "\"{segment}\"는 {containerType} \"{root}\" (참고: {name})에서 찾을 수 없습니다.",
        // [Auto-translated] "\"{segment}\" is not found in the \"{scopePrefix}\" scope (reference: {name})."
        scopedUnknown: "\"{segment}\"는 \"{scopePrefix}\" 범위(참조: {name})에는 존재하지 않습니다.",
        // [Auto-translated] "The keyName of \"{name}\" names \"{key}\" - \"{name}\" has no {keyNoun} with that name, so duplicate-key validation never runs."
        keyNameNotFound: "\"{name}\"의 키이름은 \"{key}\"라고 명명되며, \"{name}\"에는 해당 이름이 붙은 {keyNoun}이 없으므로 중복 키 검증은 실행되지 않습니다.",
        // [Auto-translated] "\"{name}\" is not found."
        functionArgNotFound: "\"{name}\"는 찾지 못했습니다."
      },
      "reference/self": {
        // [Auto-translated] "The {prop} of \"{name}\" references the element itself (reference: {reference})."
        selfReference: "\"{name}\"의 {prop}는 해당 요소 자체를 참조합니다 (참조: {reference})."
      },
      "name/duplicate": {
        // [Auto-translated] "The name \"{name}\" is duplicated."
        elementNames: "\"{name}\"이라는 이름이 중복되어 있습니다.",
        // [Auto-translated] "The calculated value name \"{name}\" is already used by another calculated value."
        calculatedValueNames: "계산된 값 이름 \"{name}\"은 이미 다른 계산 값에 의해 사용되고 있습니다.",
        // [Auto-translated] "The calculated value \"{name}\" shares its name with another element, so one of them shadows the other."
        calculatedValueShadowsElement: "계산된 값 \"{name}\"은 다른 원소와 이름을 공유하므로 한 원소가 다른 원소를 그림자처럼 감추게 됩니다."
      },
      "name/shadowing": {
        // [Auto-translated] "The {nameKindText} \"{name}\" of this {ownerText} is also the built-in survey variable {{builtIn}} - the survey answers {{name}} first, so this one is unreachable in expressions."
        builtInVariable: "이 {ownerText}의 {nameKindText} \"{name}\"은 내장된 설문조사 변수 {{builtIn}}이기도 합니다 - 설문조사가 먼저 {{name}}에 답하기 때문에 이 변수는 표현식에서 접근할 수 없습니다.",
        // [Auto-translated] "The valueName \"{valueName}\" of \"{name}\" shares the value of {otherType} \"{otherName}\", which has no valueName of its own - \"{otherName}\" treats the fields \"{name}\" adds as unknown, and clearIncorrectValues() deletes them. Set its valueName to \"{valueName}\" too."
        valueNameShadowsElement: "\"{name}\"의 valueName \"{valueName}\"는 {otherType} \"{otherName}\"의 값을 공유하며, {otherName}은 자체 값Name이 없습니다. \"{otherName}\"은 \"{name}\"이 추가된 필드를 미확인으로 처리하며, clearIncorrectValues()가 이를 삭제합니다. 값Name도 \"{valueName}\"로 설정하세요.",
        // [Auto-translated] "The row \"{key}\" of matrixdropdown \"{otherName}\" is also {sharedKeyText} \"{name}\" sharing its value - a cell object and a single value cannot both live under one key; the runtime keeps one and deletes the other."
        dropdownRowConflict: "matrix dropdown의 \"{key}\" 행은 {sharedKeyText} \"{name}\"도 값을 공유합니다 - 셀 객체와 단일 값이 모두 하나의 키 아래에 존재할 수 없습니다; 런타임은 한 값을 유지하고 다른 하나를 삭제합니다.",
        // [Auto-translated] "The {type} \"{name}\" shares the data key \"{dataKey}\" with {otherType} \"{otherName}\" - it keeps {shapeText} there, while \"{otherName}\" keeps {otherShapeText}; one cannot hold the other's value, so clearIncorrectValues() deletes it."
        valueShapeConflict: "{type} \"{name}\"는 {otherType} \"{otherName}\"과 데이터 키 \"{dataKey}\"를 공유하며, {shapeText}를 유지하고, \"{otherName}\"은 {otherShapeText}를 유지합니다; 한 가지 값은 다른 쪽의 값을 유지할 수 없으므로 clearIncorrectValues()가 이를 삭제합니다.",
        // [Auto-translated] "The data key \"{dataName}\" is also the comment key of \"{base}\" (its data key plus \"{suffix}\") - one write silently overwrites the other."
        commentKeyCollision: "데이터 키 \"{dataName}\"은 또한 \"{base}\"의 주석 키이기도 하며(데이터 키와 \"{suffix}\"\") - 한 쓰기가 다른 것을 조용히 덮어씁니다.",
        // [Auto-translated] "The data key \"{dataName}\" is also the totals key of \"{base}\" (its data key plus \"{suffix}\") - one write silently overwrites the other."
        totalKeyCollision: "데이터 키 \"{dataName}\"은 또한 \"{base}\"의 전체 키이기도 하며(데이터 키와 \"{suffix}\"\") - 한 쓰기가 다른 쓰기를 조용히 덮어씁니다.",
        // [Auto-translated] "The {trigger} trigger sets the variable \"{name}\", which is also the data key of question \"{questionName}\" - the variable answers {{name}} from then on, not the question."
        variableShadowsQuestion: "{trigger} 트리거는 변수 \"{name}\"을 설정하는데, 이는 질문 \"{questionName}\"의 데이터 키이기도 합니다. - 이제부터는 변수가 질문이 아니라 {{name}}에 응답합니다."
      },
      "name/reserved": {
        // [Auto-translated] "The name \"{name}\" is reserved - a member of Object.prototype."
        questionName: "\"{name}\"라는 이름은 Object.prototype의 멤버로 예약되어 있습니다.",
        // [Auto-translated] "The valueName \"{valueName}\" of \"{name}\" is reserved - a member of Object.prototype."
        valueName: "\"{name}\"의 valueName \"{valueName}\"은 Object.prototype의 멤버로 예약되어 있습니다.",
        // [Auto-translated] "The column \"{name}\" of \"{matrixName}\" is reserved - a member of Object.prototype."
        columnName: "\"{matrixName}\"의 \"{name}\" 열은 Object.prototype의 멤버로 예약되어 있습니다.",
        // [Auto-translated] "The item \"{name}\" of \"{questionName}\" is reserved - a member of Object.prototype."
        itemName: "\"{questionName}\"의 항목 \"{name}\"은 Object.prototype의 멤버로 예약되어 있습니다.",
        // [Auto-translated] "The row \"{rowValue}\" of \"{name}\" is reserved - a member of Object.prototype."
        rowValue: "\"{name}\"의 \"{rowValue}\" 행은 Object.prototype의 멤버로 예약되어 있습니다.",
        // [Auto-translated] "The calculated value \"{name}\" is reserved - a member of Object.prototype."
        calculatedValueName: "계산된 값 \"{name}\"은 Object.prototype의 멤버로 예약되어 있습니다."
      },
      "element/unknown-type": {
        // [Auto-translated] "\"{name}\" has an unknown type \"{type}\"."
        unknownType: "\"{name}\"은 알 수 없는 타입 \"{type}\"을 가집니다.",
        // [Auto-translated] "\"{name}\" has no type - an element without a type is dropped."
        missingType: "\"{name}\"은 타입이 없으며, 타입이 없는 요소는 제외됩니다."
      },
      "property/unknown": {
        // [Auto-translated] "\"{key}\" is not a property of {ownerText} ({className})."
        unknownProperty: "\"{key}\"는 {ownerText} ({className})의 속성이 아닙니다."
      },
      "property/dead": {
        // [Auto-translated] "\"{key}\" of {ownerText} is not serializable - it takes effect on load, and is dropped from the JSON whenever the survey is saved again."
        notSerializable: "{ownerText}의 \"{key}\"는 직렬화가 불가능하며, 불러오면 작동하며, 설문조사가 다시 저장될 때마다 JSON에서 삭제됩니다.",
        // [Auto-translated] "\"{key}\" and \"{aliasKey}\" of {ownerText} are two names of one property - the run time applies them in the order the JSON writes them, so \"{winner}\" wins."
        aliasDuplicate: "{ownerText}의 \"{key}\"와 \"{aliasKey}\"는 하나의 속성에 대한 두 이름이며, 실행 시간이 JSON이 작성하는 순서대로 적용되므로 \"{winner}\"가 승리합니다.",
        // [Auto-translated] "\"{key}\" is set on \"{name}\", but inputType \"{inputType}\" has no bounds - the run time ignores it."
        inertMinMax: "\"{key}\"는 \"{name}\" 위에 설정되어 있지만, inputType \"{inputType}\"는 경계가 없어 런타임이 이를 무시합니다."
      },
      "property/invalid-value": {
        // [Auto-translated] "The {key} of {ownerText} is {valueText} - not one of the allowed values ({allowedText})."
        notInChoices: "{ownerText}의 {key}는 {valueText}이며, 허용된 값({allowedText}) 중 하나가 아닙니다.",
        // [Auto-translated] "The {key} of {ownerText} is {value}, outside its allowed range {rangeText}."
        outOfRange: "{ownerText}의 {key}는 {value}이며, 허용된 범위 {rangeText}를 벗어납니다.",
        // [Auto-translated] "The valueName \"{valueName}\" of \"{name}\" contains a \".\" - expressions read {{valueName}} as a path into \"{rootKey}\", so the data key itself can never be addressed."
        valueNameDotted: "\"{name}\"의 valueName \"{valueName}\"은 \".\"를 포함합니다. - 표현식은 {{valueName}}을 \"{rootKey}\"로 가는 경로로 읽기 때문에 데이터 키 자체는 절대 주소 지정할 수 없습니다."
      },
      "property/required": {
        // [Auto-translated] "{ownerText} has no \"{key}\" - the property is required for a {className}."
        missing: "{ownerText}에는 \"{key}\"가 없으며, {className}에 필요한 속성입니다.",
        // [Auto-translated] "The name of the {className} is {valueText}, not a string - the survey cannot load it."
        notAString: "{className}의 이름은 문자열이 아니라 {valueText}이며, 설문조사에서 불러올 수 없습니다."
      },
      "property/not-an-array": {
        // [Auto-translated] "The \"{key}\" of {ownerText} is not an array - the property holds a list, and the run time wraps the value into a one-item array."
        notAnArray: "{ownerText}의 \"{key}\"는 배열이 아니며, 이 속성은 리스트를 담고 실행 시간이 값을 하나의 항목 배열로 감싸줍니다."
      },
      "variable/collision": {
        // [Auto-translated] "The variable definition declares \"{variable}\", which is also the data key of question \"{name}\" - setting the variable deletes the answer stored under that key, and {{name}} answers the host value from then on."
        questionShadowed: "변수 정의는 \"{variable}\"을 선언하며, 이는 질문 \"{name}\"의 데이터 키이기도 합니다. 변수를 설정하면 해당 키에 저장된 답변이 삭제되고, {{name}}는 이후 호스트 값에 응답합니다.",
        // [Auto-translated] "The variable definition declares \"{variable}\", which is also the name of calculated value \"{name}\" - both write the same slot, and whichever runs last wins."
        calculatedValueShadowed: "변수 정의는 \"{variable}\"을 선언하며, 이는 계산된 값 \"{name}\"의 이름이기도 합니다. 두 변수는 같은 슬롯을 쓰고, 마지막에 나온 사람이 승리합니다."
      },
      "variable/preset": {
        // [Auto-translated] "variablePresets.definition is not a survey JSON object, so no variable is declared and no preset value can be checked."
        definitionNotAnObject: "variablePresets.definition은 설문조사 JSON 객체가 아니므로 변수가 선언되지 않고 프리셋 값을 확인할 수 없습니다.",
        // [Auto-translated] "variablePresets.presets is not an array, so no preset is declared."
        presetsNotAnArray: "variablePresets.presets는 배열이 아니므로 프리셋이 선언되지 않습니다.",
        // [Auto-translated] "Preset #{index} is not an object."
        presetNotAnObject: "프리셋 #{index}는 객체가 아닙니다.",
        // [Auto-translated] "Preset #{index} has no name, so nothing can reference it."
        presetNameMissing: "프리셋 #{index}에는 이름이 없어서 아무것도 참조할 수 없습니다.",
        // [Auto-translated] "Preset \"{preset}\" carries no variables object, so it sets nothing."
        presetVariablesNotAnObject: "프리셋 \"{preset}\"은 변수 객체를 포함하지 않으므로 아무것도 설정하지 않습니다.",
        // [Auto-translated] "Preset \"{preset}\" is declared twice - a lookup by that name answers with the first one."
        duplicateName: "프리셋 \"{preset}\"은 두 번 선언되며, 해당 이름으로 조회하면 첫 번째 선언으로 응답합니다.",
        // [Auto-translated] "Preset \"{preset}\" sets \"{variable}\", which the variable definition does not declare."
        unknownVariable: "프리셋 \"{preset}\"은 변수 정의에서 선언하지 않는 \"{variable}\"을 설정합니다.",
        // [Auto-translated] "Preset \"{preset}\" sets \"{variable}\" to a value the variable definition rejects: {errors}"
        invalidValue: "프리셋 \"{preset}\"은 변수 정의가 거부하는 값으로 \"{변수}를 설정합니다: {errors}"
      },
      "expression/unknown-function": {
        // [Auto-translated] "The function \"{functionName}\" is not registered."
        notRegistered: "함수 \"{functionName}\"은 등록되지 않습니다."
      },
      "cycle/calculated-value": {
        // [Auto-translated] "The calculated value \"{names}\" references itself in its own expression."
        self: "계산된 값 \"{names}\"는 자체 표현식에서 자신을 참조합니다.",
        // [Auto-translated] "Calculated values {names} depend on each other."
        loop: "계산된 값 {names}은 서로 다릅니다."
      },
      "cycle/trigger": {
        // [Auto-translated] "The trigger reacts to the value it sets itself (\"{setToName}\")."
        self: "트리거는 자신이 설정한 값(\"{setToName}\")에 반응합니다.",
        // [Auto-translated] "Triggers form a loop through the values they set: {setRoots}."
        loop: "트리거는 설정한 값들에 대해 루프를 형성합니다: {setRoots}."
      },
      "cycle/value-write": {
        // [Auto-translated] "The {label} computes the value it writes from that value itself - each run starts from the previous result, so the value depends on how many times it runs."
        self: "{label}은 그 값에서 직접 기록하는 값을 계산합니다 - 각 실행은 이전 결과에서 시작되므로 값은 실행 횟수에 따라 달라집니다.",
        // [Auto-translated] "The {label} only copies the value it writes, so it never sets a value."
        copiesItself: "{label}은 자신이 쓴 값만 복사하기 때문에 값을 설정하지 않습니다.",
        // [Auto-translated] "Values are written in a loop: {chain}. Each write reruns the expressions that read it, so the final values depend on the order the questions are answered in."
        loop: "값은 {chain} 루프 형식으로 작성됩니다. 각 쓰기는 읽은 표현식을 다시 실행하므로 최종 값은 질문에 대한 답변 순서에 따라 달라집니다."
      },
      "expression/unknown-choice": {
        // [Auto-translated] "The condition compares \"{name}\" to {values} - not among its choices. Available: {available}."
        notAmongChoices: "이 조건은 \"{name}\"과 {values}를 비교하며, 선택지에 포함되지 않습니다. 이용 가능: {available}.",
        // [Auto-translated] "The condition compares \"{name}\" to {values} - no choice value contains it. Available: {available}."
        noChoiceContains: "조건은 \"{name}\"과 {values}를 비교하며, 선택 값에는 이 조건이 포함되어 있지 않습니다. 이용 가능: {available}."
      },
      "expression/type-mismatch": {
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" ({questionType}) has no value to compare."
        "no-value": "조건은 \"{operator}\"를 \"{name}\"에 적용합니다: \"{recordName}\" ({questionType})는 비교할 값이 없습니다.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" holds {valueShapeText} - ordering and arithmetic operators do not apply to it."
        "non-scalar": "조건은 \"{operator}\"를 \"{name}\"에 적용합니다: \"{recordName}\"은 {valueShapeText}를 가지며, 순서 및 산술 연산자는 적용되지 않습니다.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is a boolean question - ordering operators do not apply to it."
        "boolean-ordering": "조건은 \"{operator}\"를 \"{name}\"에 적용합니다: \"{recordName}\"은 불리언 질문이며, 순서 연산자는 적용되지 않습니다.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is a text question - its value is a string, so numeric comparison relies on implicit conversion."
        "text-ordering": "조건은 \"{operator}\"를 \"{name}\"에 적용합니다: \"{recordName}\"은 텍스트 질문이며, 그 값은 문자열이므로 수치 비교는 암묵적 변환에 의존합니다.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" holds a date string - comparing it to the number {constValue} cannot hold."
        "date-vs-number": "조건은 \"{operator}\"를 \"{name}\"에 적용합니다: \"{recordName}\"은 날짜 문자열을 저장하며, {constValue}와 비교할 수 없습니다.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is numeric - comparing it to the string \"{constValue}\" cannot hold."
        "number-vs-string": "조건은 \"{operator}\"를 \"{name}\"에 적용합니다: \"{recordName}\"은 숫자 형식이며, 문자열 \"{constValue}\"와 비교하면 성립할 수 없습니다.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" holds an array of selected values, so \"=\" compares the whole array."
        "array-vs-scalar": "조건은 \"{operator}\"를 \"{name}\"에 적용합니다: \"{recordName}\"은 선택된 값들의 배열을 가지므로, \"=\"는 전체 배열을 비교합니다.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is a boolean question - comparing it to {constValue} cannot hold."
        "boolean-vs-const": "조건은 \"{operator}\"를 \"{name}\"에 적용합니다: \"{recordName}\"은 불리언 질문으로, {constValue}와 비교하는 것은 성립할 수 없습니다."
      },
      "expression/contradiction": {
        // [Auto-translated] "The {prop} \"{expression}\" is always false, so \"{name}\" is never shown."
        alwaysFalse: "{prop} \"{expression}\"는 항상 거짓이므로 \"{name}\"은 절대 표시되지 않습니다.",
        // [Auto-translated] "The {prop} \"{expression}\" never holds, because {facts}."
        alwaysFalseViaConstants: "{prop} \"{expression}\"은 {facts} 때문에 절대 성립하지 않습니다.",
        // [Auto-translated] "The {prop} \"{expression}\" never holds - no allowed value satisfies it: {facts}."
        outOfRange: "{prop} \"{expression}\"은 절대 성립하지 않으며, 허용된 값은 이를 만족하지 못합니다: {facts}.",
        // [Auto-translated] "The {prop} \"{expression}\" contradicts itself: {facts}."
        unsatisfiable: "{prop} \"{expression}\"는 스스로와 모순됩니다: {facts}."
      },
      "expression/meaningless-condition": {
        // [Auto-translated] "The {prop} \"{expression}\" is always true, so it decides nothing."
        alwaysTrue: "{prop} \"{expression}\"은 항상 참이므로 아무것도 결정하지 않습니다.",
        // [Auto-translated] "The {prop} \"{expression}\" is arithmetic, not a comparison, so it never gives a yes or no."
        notABoolean: "{prop} \"{expression}\"은 비교가 아니라 산술이므로 예 또는 아니오를 주지 않습니다.",
        // [Auto-translated] "Part of the {prop} \"{expression}\" has a result that is known upfront."
        meaninglessFragment: "{prop} \"{expression}\"의 일부는 사전에 알려진 결과를 가지고 있습니다.",
        // [Auto-translated] "The {prop} \"{expression}\" always holds, because {facts} - it decides nothing."
        alwaysTrueViaConstants: "{prop} \"{expression}\"은 항상 성립합니다. 왜냐하면 {facts} - 아무것도 결정하지 않기 때문입니다."
      },
      "expression/no-reference": {
        // [Auto-translated] "The {prop} \"{expression}\" does not read any question or variable."
        noReference: "{prop} \"{expression}\"은 어떤 질문이나 변수도 읽지 않습니다."
      },
      "value/not-a-choice": {
        // [Auto-translated] "The default value of \"{name}\" is {valuesText}, which it can never hold. Allowed: {availableText}."
        defaultValue: "\"{name}\"의 기본 값은 {valuesText}이며, 절대 유지할 수 없습니다. 허용: {availableText}.",
        // [Auto-translated] "The correct answer of \"{name}\" is {valuesText}, which it can never hold. Allowed: {availableText}."
        correctAnswer: "\"{name}\"의 정답은 {valuesText}이며, 절대 유지할 수 없습니다. 허용: {availableText}.",
        // [Auto-translated] "The trigger sets \"{name}\" to {valuesText}, which it can never hold. Allowed: {availableText}."
        triggerSetValue: "트리거는 \"{name}\"을 {valuesText}로 설정하며, 이 값을 유지할 수 없습니다. 허용: {availableText}.",
        // [Auto-translated] "The default row value sets \"{name}\" to {valuesText}, which it can never hold. Allowed: {availableText}."
        defaultRowValue: "기본 행 값은 \"{name}\"을 {valuesText}로 설정하며, 절대 유지할 수 없습니다. 허용: {availableText}.",
        // [Auto-translated] "The default panel value sets \"{name}\" to {valuesText}, which it can never hold. Allowed: {availableText}."
        defaultPanelValue: "기본 패널 값은 \"{name}\"을 {valuesText}로 설정하며, 이 값을 유지할 수 없습니다. 허용: {availableText}.",
        // [Auto-translated] "The {prop} of \"{name}\" names \"{key}\" - no such row. Available: {availableText}."
        unknownRowKey: "\"{name}\"의 {prop}은 \"{key}\"라고 명명되어 있는데, 그런 행은 없습니다. 사용 가능: {availableText}.",
        // [Auto-translated] "The {prop} of \"{name}\" names \"{key}\" - no such column. Available: {availableText}."
        unknownColumnKey: "\"{name}\"의 {prop}은 \"{key}\"를 명명하며, 그런 열은 없습니다. 이용 가능: {availableText}.",
        // [Auto-translated] "The {prop} of \"{name}\" names \"{key}\" - no such template question. Available: {availableText}."
        unknownQuestionKey: "\"{name}\"의 {prop}은 \"{key}\"를 명명합니다 - 그런 템플릿 질문은 없습니다. 이용 가능: {availableText}.",
        // [Auto-translated] "The copyvalue trigger copies \"{fromName}\" into \"{setToName}\", but \"{fromName}\" holds {sourceShapeText} and \"{setToName}\" holds {targetShapeText}."
        copyValueShape: "copyvalue 트리거는 \"{fromName}\"을 \"{setToName}\"으로 복사하지만, \"{fromName}\"은 {sourceShapeText}를, \"{setToName}\"은 {targetShapeText}를 유지합니다.",
        // [Auto-translated] "The copyvalue trigger copies \"{fromName}\" into \"{setToName}\", but no value of \"{fromName}\" is among the values \"{setToName}\" can hold. Allowed: {availableText}."
        copyValueNoOverlap: "copyvalue 트리거는 \"{fromName}\"을 \"{setToName}\"으로 복사하지만, \"{fromName}\"의 값을 가질 수 있는 값에는 포함되지 않습니다. 허용: {availableText}."
      },
      "choices/dead-source": {
        // [Auto-translated] "\"{name}\" copies its choices from \"{source}\", but no question with that name exists."
        missing: "\"{name}\"은 \"{source}\"에서 선택지를 복사한 것이지만, 그 이름에 의문이 없습니다.",
        // [Auto-translated] "\"{name}\" copies its choices from itself."
        self: "\"{name}\"은 자신의 선택지를 복사합니다.",
        // [Auto-translated] "\"{name}\" copies its choices from \"{source}\" ({sourceType}), which provides neither choices nor an array of values."
        "not-a-source": "\"{name}\"은 선택지도 값 배열도 제공하지 않는 \"{source}\"에서 선택지를 복사합니다.",
        // [Auto-translated] "\"{name}\" reads {prop} \"{field}\" from \"{source}\", but {sourceType} \"{source}\" has no such {fieldNoun}."
        "missing-field": "\"{name}\"는 \"{source}\"에서 {prop} \"{field}\"로 읽지만, {sourceType} \"{source}\"에는 그런 {fieldNoun}이 없습니다."
      },
      "choices/duplicate": {
        // [Auto-translated] "Another item of the {prop} of \"{name}\" already has the value {valueText} - the run time keeps both items."
        duplicateValue: "\"{name}\"의 {prop} 항목은 이미 {valueText} 값을 가지고 있으며, 런타임이 두 항목을 모두 유지합니다.",
        // [Auto-translated] "The choices of \"{name}\" contain {valueText} while {toggleProp} is on - it collides with the built-in {specialItemText} item."
        specialItemCollision: "\"{name}\" 선택지에는 {valueText}가 포함되어 있고 {toggleProp}이 켜져 있어 내장된 {specialItemText} 항목과 충돌합니다."
      },
      "trigger/unknown-target": {
        // [Auto-translated] "The {trigger} trigger targets page \"{name}\", which does not exist."
        pageNotFound: "{trigger} 트리거는 존재하지 않는 페이지 \"{name}\"을 대상으로 합니다.",
        // [Auto-translated] "The {trigger} trigger targets \"{name}\", but {containerType} \"{root}\" has no {segmentNoun} \"{segment}\"."
        segmentNotFound: "{trigger} 트리거는 \"{name}\"을 목표로 하지만, {containerType} \"{root}\"는 {segmentNoun} \"{segment}\"를 포함하지 않습니다.",
        // [Auto-translated] "The {trigger} trigger {verb} \"{name}\", but no {kindText} with that name exists."
        rootNotFound: "{trigger}는 {동사} \"{name}\"을 트리거하지만, 그 이름을 가진 {kindText}는 존재하지 않습니다."
      },
      "trigger/unknown-type": {
        // [Auto-translated] "The trigger type \"{type}\" is not known."
        unknownType: "트리거 유형 \"{type}\"은 알려져 있지 않습니다.",
        // [Auto-translated] "The trigger has no type."
        noType: "트리거에는 타입이 없습니다."
      },
      "validator/unknown-type": {
        // [Auto-translated] "The validator type \"{type}\" of \"{name}\" is not known."
        unknownType: "\"{name}\"의 검증자 타입 \"{type}\"은 알려져 있지 않습니다.",
        // [Auto-translated] "A validator of \"{name}\" has no type."
        noType: "\"{name}\"의 검증기는 타입이 없습니다."
      },
      "validator/dead": {
        // [Auto-translated] "The {validatorType} validator of \"{name}\" {effectText}: {causeText} ({questionType})."
        wrongValueShape: "{validatorType} \"{name}\" {effectText}: {causeText} ({questionType})의 검증자입니다.",
        // [Auto-translated] "The {validatorType} validator of \"{name}\" requires at least {min} and at most {max} - no answer satisfies it."
        minAboveMax: "\"{name}\"의 {validatorType} 검증기는 최소 {min}, 최대 {max}를 요구하며, 어떤 답변도 이를 만족하지 못합니다.",
        // [Auto-translated] "The answercount validator of \"{name}\" requires at least {minCount} answers, above the {selectable} choices that can be selected together."
        minCountAboveChoices: "\"{name}\"의 답변 개수 검증기는 {selectable} 선택지보다 최소 {minCount} 이��의 답변을 요구합니다.",
        // [Auto-translated] "The regex validator of \"{name}\" has a pattern the engine rejects: {error}."
        invalidRegex: "\"{name}\"의 정규 표현식 검증기는 엔진이 거부하는 패턴을 가집니다: {error}.",
        // [Auto-translated] "The expression validator of \"{name}\" has no expression, so it always passes."
        emptyExpression: "\"{name}\"의 표현식 검증기는 표현식이 없으므로 항상 통과됩니다."
      },
      "element/count-contradiction": {
        // [Auto-translated] "The {minProp} of \"{name}\" is {min}, above its {maxProp} of {max} - the run time silently adjusts one of them."
        minAboveMax: "\"{name}\"의 {minProp}은 {min}이며, {max}의 {maxProp} 위에 있습니다 - 실행 시간이 조용히 한 개를 조정합니다.",
        // [Auto-translated] "The {countProp} of \"{name}\" is {count}, {direction} its {boundProp} of {bound} - the run time clamps it."
        countOutOfBounds: "\"{name}\"의 {countProp}은 {count}, {direction} 즉 {bound}의 {boundProp} - 런타임이 이를 고정합니다.",
        // [Auto-translated] "The {stepProp} of \"{name}\" is {step}, but the range it steps through ({minProp}..{maxProp}) spans only {range} - the run time clamps it."
        stepAboveRange: "\"{name}\"의 {stepProp}은 {step}이지만, 그가 스텝하는 범위 ({minProp}.. {maxProp}) {range}만 스팬 - 런타임이 이를 제한합니다.",
        // "The minSelectedChoices of \"{name}\" is {min}, above the {selectable} choices that can be selected together - the question can never be answered."
        minAboveChoicesCount: "\"{name}\"의 minSelectedChoices는 {min}(으)로, 함께 선택할 수 있는 선택지 수({selectable})보다 커서 질문에 답할 수 없습니다."
      },
      "element/never-visible": {
        // "\"{name}\" can never become visible: its visibleIf reads {reads}, which {deadClause}, so the condition never holds."
        dependsOnDeadValue: "\"{name}\"은(는) 절대 표시될 수 없습니다: visibleIf는 {reads}를 읽고, {deadClause}이므로 이 조건은 성립하지 않습니다."
      },
      "mask/mismatch": {
        // "The maskType \"{maskType}\" of \"{name}\" is not a known mask - the run time falls back to no mask at all."
        unknownMaskType: "\"{name}\"의 maskType \"{maskType}\"은(는) 알 수 없는 마스크입니다. 런타임에서는 마스크 없이 동작합니다.",
        // [Auto-translated] "The maskSettings of \"{name}\" set \"{key}\", which is not a property of the \"{maskType}\" mask - the run time drops it silently."
        unknownSettingsKey: "\"{name}\"의 maskSettings는 \"{key}\"를 설정하는데, 이는 \"{maskType}\" 마스크의 속성이 아닙니다 - 런타임이 조용히 삭제합니다.",
        // [Auto-translated] "The maskSettings of \"{name}\" are set without a maskType - the run time keeps only \"saveMaskedValue\" and drops the rest."
        settingsWithoutMask: "\"{name}\"의 maskSettings는 maskType 없이 설정되어 있습니다. 런타임은 \"saveMaskedValue\"만 유지하고 나머지는 버립니다.",
        // "The {maskType} mask of \"{name}\" applies to no input: inputType \"{inputType}\" is masked only for text and tel."
        maskInertForInputType: "\"{name}\"의 {maskType} 마스크는 어떤 입력에도 적용되지 않습니다: 마스크는 inputType이 text나 tel일 때만 적용되는데, 현재 inputType은 \"{inputType}\"입니다.",
        // [Auto-translated] "The datetime mask of \"{name}\" sets min/max without a pattern - the bounds apply to the pattern's date parts, so without one they do nothing."
        minMaxWithoutPattern: "\"{name}\"의 datetime 마스크는 패턴 없이 최소/최대 값을 설정합니다 - 경계는 패턴의 날짜 부분에 적용되므로, 하나가 없으면 아무 일도 하지 않습니다.",
        // [Auto-translated] "The {maskType} mask of \"{name}\" allows at least {min} and at most {max} - no value satisfies it."
        minAboveMax: "\"{name}\"의 {maskType} 마스크는 최소 {min}, 최대 {max} - 어떤 값도 이를 만족하지 못합니다."
      },
      "page/empty": {
        // [Auto-translated] "The dynamic panel \"{name}\" has an empty template - its panels have nothing to render."
        emptyTemplate: "동적 패널 \"{name}\"은 비어 있는 템플릿을 가지고 있는데, 패널들은 렌더링할 것이 없습니다.",
        // [Auto-translated] "The {kindText} \"{name}\" has no elements."
        noElements: "{kindText} \"{name}\"에는 요소가 없습니다.",
        // [Auto-translated] "The {kindText} \"{name}\" has no elements that can ever render - every element is hidden, guarded by a condition that never holds, or empty."
        noRenderableElements: "{kindText} \"{name}\"에는 렌더링할 수 있는 요소가 전혀 없으며, 모든 요소는 숨겨져 있고, 결코 성립하지 않는 조건으로 보호되며, 빈 상태입니다.",
        // [Auto-translated] "The detail elements of \"{name}\" are never shown: its detailPanelMode is \"none\", which is the default."
        detailElementsHidden: "\"{name}\"의 세부 요소는 절대 표시되지 않습니다: 그 detailPanelMode는 기본값인 \"none\"입니다."
      }
    },
    // Clauses appended to a base message, in this order
    suffixes: {
      // [Auto-translated] "Position: {0}."
      atPosition: "위치: {0}.", // {0} character offset
      // [Auto-translated] "It was built from the legacy name, operator and value properties of the trigger."
      fromLegacyTrigger: "트리거의 레거시 이름, 연산자, 값 속성에서 빌드되었습니다.",
      // [Auto-translated] "Inside: {0}."
      inScope: "내부: {0}.", // {0} name of the namespace
      // [Auto-translated] "Did you mean \"{0}\"?"
      didYouMean: "\"{0}\"을 말한 거야?",
      // [Auto-translated] "If it is a custom component, pass its definition to the linter to enable full analysis."
      customComponentHint: "커스텀 컴포넌트라면 정의를 린터에 전달하여 완전한 분석을 가능하게 하세요.",
      // [Auto-translated] "Register the function before linting, or list it in the linter options."
      registerFunctionHint: "린팅 전에 함수를 등록하거나 린터 옵션에 기재하세요.",
      // [Auto-translated] "A misspelled type is silently dropped at run time, and a custom trigger is not covered by the target and cycle checks."
      triggerTypeDroppedHint: "오타 유형은 실행 시 조용히 삭제되며, 커스텀 트리거는 대상 및 사이클 체크에서 제외됩니다.",
      // [Auto-translated] "If it is a variable set at run time, list it in the linter options."
      knownVariablesHint: "런타임에 변수가 설정되어 있다면, 린터 옵션에 명시하세요.",
      // [Auto-translated] "The loop may be unreachable if the trigger conditions never hold together - verify the expressions."
      loopMayBeUnreachable: "트리거 조건이 맞지 않으면 루프에 도달할 수 없을 수 있습니다 - 표현식을 확인하세요.",
      // [Auto-translated] "A defaultValueExpression applies only until its question is answered."
      defaultValueExpressionNote: "defaultValueExpression은 질문에 답할 때까지만 적용됩니다.",
      // [Auto-translated] "In expression: {0}"
      inExpression: "표현: {0}", // {0} the expression the defect was found in
      // [Auto-translated] "Referenced in bindings."
      inBindings: "제본에서 언급됨.",
      // [Auto-translated] "Referenced in the choicesByUrl {0}."
      inChoicesByUrl: "choicesByURL {0}에서 언급됨.", // {0} the url or the path property
      // [Auto-translated] "Referenced in the \"{0}\" text."
      inText: "\"{0}\" 텍스트에 언급됨.", // {0} the localizable property the text belongs to
      // [Auto-translated] "{0}() reads that name from every entry of {1} \"{2}\"."
      functionArgInContainer: "{0} () {1} \"{2}\"의 모든 항목에서 그 이름을 읽습니다.",
      // [Auto-translated] "The {0}() argument names no question, panel or page."
      functionArgStandalone: "{0}() 주장은 질문, 패널, 페이지 이름을 포함하지 않는다.",
      // [Auto-translated] "The deserializer drops a key it does not know."
      deserializerDropsKey: "디직렬라이저가 모르는 키를 떨어뜨립니다.",
      // [Auto-translated] "The deserializer drops a validator it cannot resolve, so nothing validates."
      validatorDroppedHint: "디직렬라이저는 해결할 수 없는 검증기를 버리기 때문에 아무것도 검증되지 않습니다.",
      // [Auto-translated] "The inputType is \"{0}\"."
      validatorInputType: "inputType은 \"{0}\"입니다.",
      // [Auto-translated] "It is the data key of \"{0}\"."
      dataKeyOwner: "이는 \"{0}\"의 데이터 키입니다." // {0} the element that answers under it
    },
    // The facts a contradiction rests on. {ref} is a reference as an expression writes it,
    facts: {
      // [Auto-translated] ", "
      separator: ",",
      // [Auto-translated] " and "
      and: "그리고",
      // [Auto-translated] "{ref} is always {value}"
      constant: "{ref}는 항상 {value}입니다.",
      // [Auto-translated] "{ref} is {bounds}"
      range: "{ref}는 {경계}입니다",
      // [Auto-translated] "at least {0}"
      atLeast: "적어도 {0}",
      // [Auto-translated] "at most {0}"
      atMost: "최대 {0}",
      conflict: {
        // [Auto-translated] "{ref} cannot be both {values}"
        equalValues: "{ref}는 둘 다 {값}일 수 없습니다.",
        // [Auto-translated] "{ref} cannot be {value} and not be it"
        equalAndNotEqual: "{ref}는 {value}가 될 수 없고 또 'it'이 될 수 없다",
        // [Auto-translated] "{ref} cannot be empty and be {value}"
        emptyAndValue: "{ref}는 비어 있고 {value}일 수 없습니다.",
        // [Auto-translated] "{ref} cannot be empty and not empty"
        emptyAndNotEmpty: "{ref} 는 비어 있을 수 없고 비어 있지 않을 수 없다",
        // [Auto-translated] "{ref} cannot be above {min} and below {max}"
        impossibleBounds: "{ref}는 {min} 위에서 {max} 이하일 수 없습니다",
        // [Auto-translated] "{ref} is asked to be one of no value at all"
        emptySet: "{ref}는 전혀 가치 없는 존재가 되길 바란다"
      }
    },
    // Scope hints of reference/unknown. {0} is the expression variable the hint is about.
    hints: {
      // [Auto-translated] "\"{0}.\" references are only available inside a matrix cell or a matrix detail panel."
      rowScopePrefix: "\"{0}.\" 참조는 매트릭스 셀 또는 매트릭스 세부 패널 내에서만 제공됩니다.",
      // [Auto-translated] "\"{0}\" is only available inside a matrix cell or a matrix detail panel."
      rowScopeStandalone: "\"{0}\"은 매트릭스 셀 또는 매트릭스 디테일 패널 안에서만 사용할 수 있습니다.",
      // [Auto-translated] "\"{0}.\" references are only available inside a dynamic panel or a panel container."
      panelScopePrefix: "\"{0}.\" 참조는 동적 패널이나 패널 컨테이너 내에서만 제공됩니다.",
      // [Auto-translated] "\"{0}.\" references are only available inside a dynamic panel."
      panelSiblingPrefix: "\"{0}.\" 참조는 동적 패널 내에서만 가능합니다.",
      // [Auto-translated] "\"{0}\" is only available inside a dynamic panel."
      panelStandalone: "\"{0}\"은 다이내믹 패널 내부에서만 제공됩니다.",
      // [Auto-translated] "\"{0}\" is only available inside choice, row and column conditions."
      itemScope: "\"{0}\"은 선택, 행, 열의 조건 내에서만 사용할 수 있습니다.",
      // [Auto-translated] "\"{0}.\" references are only available inside a composite question."
      compositeScopePrefix: "\"{0}.\" 참조는 합성 질문 안에서만 사용할 수 있습니다.",
      // [Auto-translated] "\"{0}\" is not available inside an inArray filter, which runs against the item and then the survey."
      inArrayFilterScope: "\"{0}\"은 inArray 필터 내에서 제공되지 않으며, 이 필터는 아이템과 설문조사를 비교해 실행됩니다.",
      // [Auto-translated] "\"{0}\" is a column of this matrix - reference it with the row prefix."
      matrixColumn: "\"{0}\"는 이 행렬의 열이며, 행 접두사로 참조하세요.",
      // [Auto-translated] "\"{0}\" is a question of this dynamic panel - reference it with the panel prefix."
      panelQuestion: "\"{0}\"는 이 동적 패널의 질문으로, 패널 접두사로 참조합니다."
    },
    // Prose the linter reports as a "suggestion" instead of an identifier
    suggestions: {
      // [Auto-translated] "Set inputType: \"number\" on \"{0}\" if it collects numbers."
      setNumberInputType: "숫자를 수집하는 경우 입력 유형을 \"{0}\"에 설정하세요.",
      // [Auto-translated] "Use \"contains\" or \"anyof\" for multi-select values."
      useContainsOrAnyof: "다중 선택 값에는 \"contains\" 또는 \"anyof\"를 사용하세요."
    },
    // Terms the linter splices into a message as a raw code identifier
    terms: {
      containerKind: {
        // [Auto-translated] "page"
        page: "페이지",
        // [Auto-translated] "panel"
        panel: "패널"
      },
      // which of the three name properties shadows a built-in variable
      nameKind: {
        // [Auto-translated] "name"
        name: "이름",
        // [Auto-translated] "valueName"
        valueName: "valueName",
        // [Auto-translated] "name"
        calculatedValue: "이름"
      },
      // the owner of a shadowed name, when the finding carries no element type
      nameOwner: {
        // [Auto-translated] "calculated value"
        calculatedValue: "계산된 가치",
        // [Auto-translated] "element"
        default: "원소"
      },
      // the owner of a property, when the JSON gives it no name of its own
      owner: {
        // [Auto-translated] "the survey"
        survey: "조사",
        // [Auto-translated] "the {0}"
        className: "{0}"
      },
      specialItem: {
        // [Auto-translated] "Other"
        other: "기타",
        // [Auto-translated] "None"
        none: "전혀 없습니다",
        // [Auto-translated] "Refuse to answer"
        refuse: "대답하지 마세요",
        // [Auto-translated] "Don't know"
        dontknow: "모르겠어"
      },
      deadValidatorEffect: {
        // [Auto-translated] "never fires"
        neverFires: "절대 발사되지 않습니다",
        // [Auto-translated] "rejects every answer"
        rejectsEveryAnswer: "모든 답변을 거부한다",
        // [Auto-translated] "cannot validate"
        default: "검증할 수 없습니다"
      },
      // what the answer's shape does to the validator
      deadValidatorCause: {
        // [Auto-translated] "the question holds no answer to validate"
        noAnswer: "이 질문에는 검증할 답이 없습니다",
        // [Auto-translated] "a length is read off a text value, and this answer has none"
        textLength: "텍스트 값에서 길이가 읽히는데, 이 답변에는 길이가 없습니다",
        // [Auto-translated] "the answer is not a number and never can be"
        notANumber: "답은 숫자가 아니며, 결코 숫자일 수 없습니다",
        // [Auto-translated] "a number never matches an e-mail address"
        numberVsEmail: "번호는 이메일 주소와 일치하지 않습니다",
        // [Auto-translated] "the answer is not a list of values"
        notAList: "답은 가치 목록이 아닙니다",
        // [Auto-translated] "the answer is not a value it can check"
        default: "답은 확인할 수 있는 값이 아닙니다"
      },
      valueShape: {
        // [Auto-translated] "an array"
        array: "배열",
        // [Auto-translated] "an object"
        object: "객체"
      },
      dropdownRowSharer: {
        // [Auto-translated] "a row of matrix"
        matrix: "매트릭스의 한 줄로",
        // [Auto-translated] "an item of multipletext"
        multipletext: "다중 텍스트 항목",
        // [Auto-translated] "a row or item of a question"
        default: "질문의 한 행이나 항목"
      },
      sharedValueShape: {
        // [Auto-translated] "an array of objects"
        records: "객체들의 배열입니다",
        // [Auto-translated] "an object"
        object: "객체",
        // [Auto-translated] "a plain value"
        plain: "평범한 값",
        // [Auto-translated] "a value"
        default: "가치"
      },
      // the shapes the two ends of a copyvalue trigger hold
      copyShape: {
        // [Auto-translated] "an array of selected values"
        array: "선택된 값들의 배열입니다",
        // [Auto-translated] "a single value"
        scalar: "단일 값",
        // [Auto-translated] "a value"
        default: "가치"
      },
      // whether a row/panel count falls below its minimum or above its maximum
      countDirection: {
        // [Auto-translated] "below"
        below: "아래",
        // [Auto-translated] "above"
        above: "위"
      },
      // the verb of element/never-visible, by the number of questions the condition reads
      deadValueClause: {
        // [Auto-translated] "is never visible and never receives a value"
        one: "절대 보이지 않으며 값을 받지 않습니다",
        // [Auto-translated] "are never visible and never receive a value"
        many: "절대 보이지 않으며 값을 받지 않습니다"
      },
      targetKind: {
        // [Auto-translated] "question"
        question: "질문",
        // [Auto-translated] "question or variable"
        questionvalue: "질문 또는 변수",
        // [Auto-translated] "page"
        page: "페이지"
      },
      triggerVerb: {
        // [Auto-translated] "reads"
        fromName: "읽는 내용",
        // [Auto-translated] "navigates to"
        gotoName: "내비게이션",
        // [Auto-translated] "sets"
        default: "집합"
      },
      // no "operator" table on purpose: an operator stays the identifier the JSON spells,
      sourceField: {
        // [Auto-translated] "template question"
        paneldynamic: "템플릿 질문",
        // "column"
        default: "열"
      },
      // the noun for the container level an unknown trigger-target segment belongs to
      segmentNoun: {
        // [Auto-translated] "template question"
        paneldynamic: "템플릿 질문",
        // "column"
        matrixdynamic: "열",
        // [Auto-translated] "item"
        multipletext: "항목",
        // [Auto-translated] "row"
        matrix: "로우",
        // [Auto-translated] "row"
        matrixdropdownRow: "로우",
        // "column"
        matrixdropdownColumn: "열",
        // [Auto-translated] "field"
        default: "필드"
      }
    }
  },
  // Localized default JSON for new questions (see settings.toolbox.defaultJSON)
  defaultJson: {
    choices: [
      {
        value: "item1",
        // "Item 1"
        text: "항목 1"
      },
      {
        value: "item2",
        // "Item 2"
        text: "항목 2"
      },
      {
        value: "item3",
        // "Item 3"
        text: "항목 3"
      }
    ],
    columns: [
      {
        value: "column1",
        // "Column 1"
        text: "열 1"
      },
      {
        value: "column2",
        // "Column 2"
        text: "열 2"
      },
      {
        value: "column3",
        // "Column 3"
        text: "열 3"
      }
    ],
    rows: [
      {
        value: "row1",
        // "Row 1"
        text: "행 1"
      },
      {
        value: "row2",
        // "Row 2"
        text: "행 2"
      }
    ],
    matrixColumns: [
      {
        name: "column1",
        // "Column 1"
        title: "열 1"
      },
      {
        name: "column2",
        // "Column 2"
        title: "열 2"
      },
      {
        name: "column3",
        // "Column 3"
        title: "열 3"
      }
    ]
  },
  expressionFunctions: {
    age: {
      // [Auto-translated] "Calculates the number of full years since a birth date."
      description: "출생일로부터 완전한 연수를 계산합니다.",
      params: {
        // [Auto-translated] "The date of birth, usually read from a question such as {birthdate}."
        birthdate: "생년월일은 보통 {birthdate} 같은 질문에서 읽힌다."
      }
    },
    avg: {
      // [Auto-translated] "Calculates the average of numbers provided individually or in arrays."
      description: "개별 또는 배열로 제공되는 숫자의 평균을 계산합니다.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to average."
        values: "개별 숫자 또는 숫자 배열을 평균화합니다."
      }
    },
    avgInArray: {
      // [Auto-translated] "Calculates the average of the numbers from a specified data field in a collection of items."
      description: "지정된 데이터 필드에서 항목 집합의 숫자 평균을 계산합니다.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "'{orders}'로 참조된 다중 선택 매트릭스, 동적 매트릭스, 동적 패널 답변과 같이 읽어야 할 항목 모음입니다.",
        // [Auto-translated] "The quoted name of the data field to average, such as a matrix column or panel question named `'quantity'`."
        valueField: "평균을 위한 데이터 필드의 인용표 이름(예: 행렬 열이나 패널 질문 ''quantity').",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`."
        filter: "'{price} > 0'과 같이 필드 값으로 항목을 선택하는 식입니다."
      }
    },
    count: {
      // [Auto-translated] "Counts individual values and array items together, including items in nested arrays. Skips `null` and `undefined`."
      description: "중첩된 배열의 항목을 포함해 개별 값과 배열 항목을 함께 세는 값입니다. 'null'과 'undefined'는 건너뛸습니다.",
      params: {
        // [Auto-translated] "Individual values or arrays of values to count."
        values: "개별적인 값 또는 값 배열을 포함합니다."
      }
    },
    countInArray: {
      // [Auto-translated] "Counts how many items have a nonempty value in the specified data field."
      description: "지정된 데이터 필드에 비어 있지 않은 값이 있는 항목 수를 계산합니다.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "'{orders}'로 참조된 다중 선택 매트릭스, 동적 매트릭스, 동적 패널 답변과 같이 읽어야 할 항목 모음입니다.",
        // [Auto-translated] "The quoted name of the data field to check for a value, such as a matrix column or panel question named `'quantity'`."
        valueField: "''quantity'라는 이름의 행렬 열이나 패널 질문과 같은 값을 검사할 데이터 필드의 인용표 이름입니다.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`."
        filter: "'{price} > 0'과 같이 필드 값으로 항목을 선택하는 식입니다."
      }
    },
    currentDate: {
      // [Auto-translated] "Returns the current date and time."
      description: "현재 날짜와 시간을 반환합니다."
    },
    currentYear: {
      // [Auto-translated] "Obsolete. Use the year() function instead."
      description: "더 이상 사용되지 않음. 대신 year() 함수를 사용하세요."
    },
    dateAdd: {
      // [Auto-translated] "Shifts a date by a given number of time units."
      description: "날짜를 주어진 시간 단위만큼 이동시킵니다.",
      params: {
        // [Auto-translated] "The date to shift."
        date: "이동 날짜.",
        // [Auto-translated] "Number of units to add. Use a negative number to subtract."
        numberToAdd: "더할 단위 수. 빼려면 음수를 사용하세요.",
        // [Auto-translated] "Unit to add or subtract. Use 'days' (default), 'hours', 'minutes', 'seconds', 'months', or 'years'."
        interval: "더하기 또는 뺄셈할 단위. 'days'(기본값), 'hours', 'minutes', 'seconds', 'month', 또는 'years'를 사용하세요."
      }
    },
    dateDiff: {
      // [Auto-translated] "Measures the difference between two dates in the requested unit."
      description: "요청된 단위 내 두 날짜 간의 차이를 측정합니다.",
      params: {
        // [Auto-translated] "The start date for the comparison."
        fromDate: "비교를 위한 시작 날짜입니다.",
        // [Auto-translated] "The end date for the comparison."
        toDate: "비교의 종료일입니다.",
        // [Auto-translated] "Unit of the result. Use 'days' (default), 'hours', 'minutes', 'seconds', 'months', or 'years'."
        interval: "결과의 단위. 'days'(기본값), 'hours', 'minutes', 'seconds', 'month' 또는 'years'를 사용하세요."
      }
    },
    day: {
      // [Auto-translated] "Extracts the day of the month from a date as a number from 1 to 31."
      description: "날짜에서 1부터 31까지의 숫자로 월의 요일을 추출합니다.",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "{startDate}와 같은 날짜 값입니다. 오늘 날짜를 누락하거나 비워 있으면 사용합니다."
      }
    },
    diffDays: {
      // [Auto-translated] "Obsolete. Use the diffDays() function instead."
      description: "더 이상 사용되지 않음. 대신 diffDays() 함수를 사용하세요."
    },
    displayValue: {
      // [Auto-translated] "Looks up the display text for a question's answer."
      description: "질문 답변의 표시 텍스트를 조회합니다.",
      params: {
        // [Auto-translated] "The quoted name of the question, such as 'q1'."
        questionName: "인용된 질문 이름(예: 'q1').",
        // [Auto-translated] "The answer to look up, such as a choice's stored value. Uses the current answer if omitted or empty."
        value: "검색할 답, 예를 들어 선택지의 저장된 값. 누락되거나 비워 있으면 현재 답을 사용합니다."
      }
    },
    getComment: {
      // [Auto-translated] "Returns the comment a respondent entered for a question: the one of a given choice, or of the 'Other' item and the question comment."
      description: "응답자가 질문에 입력한 댓글을 반환합니다: 주어진 선택지에 대한 댓글 또는 '기타' 항목과 질문 댓글 중 댓글.",
      params: {
        // [Auto-translated] "Quoted: 'q1'"
        questionName: "인용: 'q1'"
      }
    },
    getDate: {
      // [Auto-translated] "Converts a value to a JavaScript Date."
      description: "값을 JavaScript 날짜로 변환합니다.",
      params: {
        // [Auto-translated] "A date question's answer or a date string, such as '2026-01-15'."
        value: "날짜 질문의 답변이나 날짜 문자열(예: '2026-01-15')."
      }
    },
    getYear: {
      // [Auto-translated] "Obsolete. Use the year() function instead."
      description: "더 이상 사용되지 않음. 대신 year() 함수를 사용하세요."
    },
    hasValue: {
      // [Auto-translated] "Returns true when the survey data holds the key, even when its value is empty (\"\", null, {} or []), and false when the key is missing."
      description: "설문조사 데이터에 키가 있을 때는 값이 비어 있어도 true를 반환하며(\"\", null, {} 또는 []), 키가 없으면 false를 반환합니다.",
      params: {
        // [Auto-translated] "A value name or a path, quoted: 'q1', 'panel.q1', 'matrix.row1.col1'"
        name: "값 이름 또는 경로, 인용표: 'q1', 'panel.q1', 'matrix.row1.col1'"
      }
    },
    iif: {
      // [Auto-translated] "Chooses between two values based on a condition."
      description: "조건에 따라 두 가지 값 중 하나를 선택합니다.",
      params: {
        // [Auto-translated] "An expression that determines which value to return."
        condition: "반환할 값을 결정하는 식입니다.",
        // [Auto-translated] "The result when the condition is truthy."
        valueIfTrue: "조건이 진실일 때의 결과입니다.",
        // [Auto-translated] "The result when the condition is falsy."
        valueIfFalse: "조건이 불가능했을 때의 결과."
      }
    },
    isContainerReady: {
      // [Auto-translated] "Returns true if every question in the specified page or panel passes validation."
      description: "지정된 페이지 또는 패널의 모든 질문이 검증을 통과하면 true를 반환합니다.",
      params: {
        // [Auto-translated] "The quoted name of the page or panel to validate, such as 'page1'."
        nameOfPanelOrPage: "검증할 페이지 또는 패널의 인용표 이름(예: 'page1')."
      }
    },
    isDisplayMode: {
      // [Auto-translated] "Returns true when the survey is in read-only display mode or preview mode."
      description: "설문조사가 읽기 전용 표시 모드나 미리보기 모드일 때 true를 반환합니다."
    },
    max: {
      // [Auto-translated] "Finds the largest number among individual arguments and array items."
      description: "개별 인수 및 배열 항목 중에서 가장 큰 개수를 찾습니다.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to compare."
        values: "비교할 개별 숫자 또는 숫자 배열."
      }
    },
    maxInArray: {
      // [Auto-translated] "Finds the largest number in a data field. Returns that number or a value from another field in the same item."
      description: "데이터 필드에서 가장 큰 숫자를 찾습니다. 해당 숫자 또는 동일 항목 내 다른 필드의 값을 반환합니다.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "'{orders}'로 참조된 다중 선택 매트릭스, 동적 매트릭스, 동적 패널 답변과 같이 읽어야 할 항목 모음입니다.",
        // [Auto-translated] "The quoted name of the data field to compare, such as a matrix column or panel question named `'price'`."
        valueField: "비교할 데이터 필드의 인용된 이름으로, 예를 들어 'price'라는 매트릭스 컬럼이나 패널 질문 등.",
        // [Auto-translated] "A quoted data field name or a filter expression. If you pass a field name, the result comes from the item with the largest number."
        returnFieldOrFilter: "따옴표로 묶인 데이터 필드 이름 또는 필터 식입니다. 필드 이름을 전달하면 결과는 숫자가 가장 큰 항목에서 옵니다.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`. Use this parameter when `returnFieldOrFilter` specifies a data field."
        filter: "'{price} > 0'과 같이 필드 값으로 항목을 선택하는 식입니다. 'returnFieldOrFilter'가 데이터 필드를 지정할 때 이 매개변수를 사용하세요."
      }
    },
    min: {
      // [Auto-translated] "Finds the smallest number among individual arguments and array items."
      description: "개별 인수 및 배열 항목 중에서 가장 작은 숫자를 찾습니다.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to compare."
        values: "비교할 개별 숫자 또는 숫자 배열."
      }
    },
    minInArray: {
      // [Auto-translated] "Finds the smallest number in a data field. Returns that number or a value from another field in the same item."
      description: "데이터 필드에서 가장 작은 숫자를 찾습니다. 해당 숫자 또는 동일 항목 내 다른 필드의 값을 반환합니다.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "'{orders}'로 참조된 다중 선택 매트릭스, 동적 매트릭스, 동적 패널 답변과 같이 읽어야 할 항목 모음입니다.",
        // [Auto-translated] "The quoted name of the data field to compare, such as a matrix column or panel question named `'price'`."
        valueField: "비교할 데이터 필드의 인용된 이름으로, 예를 들어 'price'라는 매트릭스 컬럼이나 패널 질문 등.",
        // [Auto-translated] "A quoted data field name or a filter expression. If you pass a field name, the result comes from the item with the smallest number."
        returnFieldOrFilter: "따옴표로 묶은 데이터 필드 이름 또는 필터 식입니다. 필드 이름을 전달하면 결과는 숫자가 가장 작은 항목에서 가져옵니다.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`. Use this parameter when `returnFieldOrFilter` specifies a data field."
        filter: "'{price} > 0'과 같이 필드 값으로 항목을 선택하는 식입니다. 'returnFieldOrFilter'가 데이터 필드를 지정할 때 이 매개변수를 사용하세요."
      }
    },
    month: {
      // [Auto-translated] "Extracts the month from a date as a number from 1 (January) to 12 (December)."
      description: "날짜에서 월을 1(1월)부터 12(12월)까지의 숫자로 추출합니다.",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "{startDate}와 같은 날짜 값입니다. 오늘 날짜를 누락하거나 비워 있으면 사용합니다."
      }
    },
    propertyValue: {
      // [Auto-translated] "Obsolete. Use a property reference such as `{$q1.visible}` instead."
      description: "더 이상 사용되지 않음. 대신 '{$q 1.visible}'과 같은 속성 참조를 사용하세요.",
      params: {
        // [Auto-translated] "The quoted name of the question, such as 'q1'."
        questionName: "인용된 질문 이름(예: 'q1').",
        // [Auto-translated] "The quoted name of the property to read, such as 'visible'."
        propertyName: "읽을 속성의 인용된 이름(예: '가시형')."
      }
    },
    round: {
      // [Auto-translated] "Rounds a number to the nearest value at the specified precision."
      description: "지정된 정밀도에서 가장 가까운 값으로 숫자를 반올림합니다.",
      params: {
        // [Auto-translated] "The number to round."
        num: "반올림할 숫자.",
        // [Auto-translated] "Number of decimal places. Defaults to 0 for rounding to a whole number."
        precision: "소수점 자리수. 정수로 반올림할 경우 기본값은 0입니다."
      }
    },
    substring: {
      // [Auto-translated] "Extracts a portion of text using zero-based character positions."
      description: "0 기반 문자 위치를 사용하여 텍스트의 일부를 추출합니다.",
      params: {
        // [Auto-translated] "The text to extract from. Numbers are converted to strings before characters are extracted."
        text: "추출할 텍스트. 숫자는 문자를 추출하기 전에 문자열로 변환됩니다.",
        // [Auto-translated] "Zero-based position of the first character to include."
        start: "처음 포함할 문자의 0기반 위치.",
        // [Auto-translated] "Zero-based position of the first character to leave out. Defaults to the end of the text."
        end: "가장 먼저 빠진 문자의 0기반 위치. 텍스트의 끝에 기본값을 둡니다."
      }
    },
    sum: {
      // [Auto-translated] "Adds numbers from individual arguments and arrays, including nested arrays."
      description: "중첩된 배열을 포함한 개별 인수와 배열에서 숫자를 추가합니다.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to add."
        values: "더할 개별 숫자 또는 숫자 배열."
      }
    },
    sumInArray: {
      // [Auto-translated] "Adds the numbers from a specified data field in a collection of items."
      description: "항목 모음 내 지정된 데이터 필드의 숫자를 더합니다.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "'{orders}'로 참조된 다중 선택 매트릭스, 동적 매트릭스, 동적 패널 답변과 같이 읽어야 할 항목 모음입니다.",
        // [Auto-translated] "The quoted name of the data field to sum, such as a matrix column or panel question named `'total'`."
        dataFieldName: "합산할 데이터 필드의 따옴표 이름으로, 예를 들어 행렬 열이나 패널 질문 'total' 같은 이름입니다.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`."
        filter: "'{price} > 0'과 같이 필드 값으로 항목을 선택하는 식입니다."
      }
    },
    today: {
      // [Auto-translated] "Returns today's date with the time set to `00:00:00.000`. You can add or subtract days."
      description: "오늘의 날짜를 반환하며, 시간은 '00:00:00.000'으로 설정되어 있습니다. 날짜를 추가하거나 빼 나갈 수 있습니다.",
      params: {
        // [Auto-translated] "Days to shift from today. Defaults to 0. Use -1 for yesterday."
        daysToAdd: "오늘부터 이동할 수 있는 날짜. 기본값은 0입니다. 어제는 -1을 사용하세요."
      }
    },
    trunc: {
      // [Auto-translated] "Discards digits beyond the specified number of decimal places."
      description: "지정된 소수점 자리수를 초과한 숫자는 버립니다.",
      params: {
        // [Auto-translated] "The number to truncate."
        num: "잘라낼 수 있습니다.",
        // [Auto-translated] "Number of decimal places to keep. Defaults to 0 to keep only the integer part."
        precision: "유지할 소수점 자리수의 수입니다. 정수 부분만 유지하려면 기본값은 0입니다."
      }
    },
    weekday: {
      // [Auto-translated] "Extracts the day of the week from a date as a number from 0 (Sunday) to 6 (Saturday)."
      description: "날짜에서 0(일요일)부터 6(토요일) 사이의 숫자로 요일을 추출합니다.",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "{startDate}와 같은 날짜 값입니다. 오늘 날짜를 누락하거나 비워 있으면 사용합니다."
      }
    },
    year: {
      // [Auto-translated] "Extracts the calendar year from a date."
      description: "날짜로부터 달력 연도를 추출합니다.",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "{startDate}와 같은 날짜 값입니다. 오늘 날짜를 누락하거나 비워 있으면 사용합니다."
      }
    }
  }
};
setupLocale({ localeCode: "ko", strings: koreanStrings });