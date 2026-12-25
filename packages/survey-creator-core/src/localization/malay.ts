import { setupLocale } from "survey-creator-core";

export var msStrings = {
  // survey templates
  survey: {
    // "Duplicate"
    duplicate: "Pendua"
  },
  // Creator tabs
  tabs: {
    // "Preview"
    preview: "Uji Tinjauan",
    // "Themes"
    theme: "Tema",
    // "Translations"
    translation: "Terjemahan",
    // "Designer"
    designer: "Pereka Bentuk Tinjauan",
    // "JSON Editor"
    json: "Editor JSON",
    // "Logic"
    logic: "Logik Tinjauan"
  },
  // Question types
  qt: {
    // "Default"
    default: "Lalai",
    // "Checkboxes"
    checkbox: "Kotak semak",
    // "Long Text"
    comment: "Komen",
    // [Auto-translated] "Rich Text"
    richtext: "Teks Kaya",
    // "Image Picker"
    imagepicker: "Pemilih imej",
    // "Ranking"
    ranking: "Kedudukan",
    // "Image"
    image: "Imej",
    // "Dropdown"
    dropdown: "Juntai bawah",
    // [Auto-translated] "Multi-Select Dropdown"
    tagbox: "Juntai Bawah Berbilang Pilihan",
    // "File Upload"
    file: "Fail",
    // [Auto-translated] "HTML"
    html: "HTML",
    // "Single-Select Matrix"
    matrix: "Matriks (pilihan tunggal)",
    // "Multi-Select Matrix"
    matrixdropdown: "Matriks (pilihan berbilang)",
    // "Dynamic Matrix"
    matrixdynamic: "Matriks (baris dinamik)",
    // "Multiple Textboxes"
    multipletext: "Teks Berbilang",
    // [Auto-translated] "Panel"
    panel: "Panel",
    // "Dynamic Panel"
    paneldynamic: "Panel (panel dinamik)",
    // "Radio Button Group"
    radiogroup: "Kumpulan radio",
    // "Rating Scale"
    rating: "Penarafan",
    // [Auto-translated] "Slider"
    slider: "Penggelongsor",
    // "Single-Line Input"
    text: "Input Tunggal",
    // [Auto-translated] "Yes/No (Boolean)"
    boolean: "Ya/Tidak (Boolean)",
    // "Expression (read-only)"
    expression: "Ekspresi (baca sahaja)",
    // "Signature"
    signaturepad: "Pad tandatangan",
    // [Auto-translated] "Filter"
    filter: "Penapis",
    // [Auto-translated] "Button Group"
    buttongroup: "Kumpulan Butang"
  },
  toolboxCategories: {
    // "General"
    general: "Umum",
    // "Choice Questions"
    choice: "Soalan Pilihan",
    // "Text Input Questions"
    text: "Soalan Input Teks",
    // "Containers"
    containers: "Bekas",
    // "Matrix Questions"
    matrix: "Soalan Matriks",
    // [Auto-translated] "Misc"
    misc: "Pelbagai"
  },
  // Strings in SurveyJS Creator
  ed: {
    // "Default ({0})"
    defaultLocale: "Lalai ({0})",
    // "Settings"
    settings: "Tetapan Tinjauan",
    // "Open settings"
    settingsTooltip: "Buka tetapan tinjauan",
    // [Auto-translated] "Survey Settings"
    surveySettings: "Seting Tinjauan",
    // [Auto-translated] "Survey settings"
    surveySettingsTooltip: "Tetapan tinjauan",
    // [Auto-translated] "Theme Settings"
    themeSettings: "Seting Tema",
    // [Auto-translated] "Theme settings"
    themeSettingsTooltip: "Tetapan tema",
    // [Auto-translated] "Creator Settings"
    creatorSettingTitle: "Tetapan Pencipta",
    // "Show Panel"
    showPanel: "Tunjukkan Panel",
    // "Hide Panel"
    hidePanel: "Sembunyikan Panel",
    // [Auto-translated] "Select previous"
    prevSelected: "Pilih sebelumnya",
    // [Auto-translated] "Select next"
    nextSelected: "Pilih seterusnya",
    // [Auto-translated] "Focus previous"
    prevFocus: "Fokus sebelum ini",
    // [Auto-translated] "Focus next"
    nextFocus: "Fokus seterusnya",
    // [Auto-translated] "Survey"
    surveyTypeName: "Kaji selidik",
    // [Auto-translated] "Page"
    pageTypeName: "Laman",
    // "page"
    newPageName: "halaman",
    // "question"
    newQuestionName: "soalan",
    // [Auto-translated] "panel"
    newPanelName: "Panel",
    // "Preview Survey Again"
    testSurveyAgain: "Uji Tinjauan Semula",
    // "You had to navigate to"
    navigateToMsg: "Anda perlu navigasi ke:",
    // "Save Survey"
    saveSurvey: "Simpan Tinjauan",
    // "Save Survey"
    saveSurveyTooltip: "Simpan Tinjauan",
    // [Auto-translated] "Save Theme"
    saveTheme: "Simpan Tema",
    // [Auto-translated] "Save Theme"
    saveThemeTooltip: "Simpan Tema",
    // [Auto-translated] "Hide errors"
    jsonHideErrors: "Sembunyikan ralat",
    // [Auto-translated] "Show errors"
    jsonShowErrors: "Tunjukkan ralat",
    // [Auto-translated] "Fix error"
    jsonFixError: "Betulkan ralat",
    // [Auto-translated] "The survey JSON must be an object."
    jsonRootNotObject: "JSON tinjauan mesti menjadi objek.",
    // "Undo"
    undo: "Buat Asal",
    // "Redo"
    redo: "Buat Semula",
    // [Auto-translated] "Expand"
    expandTooltip: "Mengembangkan",
    // [Auto-translated] "Collapse"
    collapseTooltip: "Runtuh",
    // "Expand All"
    expandAllTooltip: "Kembangkan Semua",
    // "Collapse All"
    collapseAllTooltip: "Runtuhkan Semua",
    // [Auto-translated] "Zoom In"
    zoomInTooltip: "Zum Masuk",
    // [Auto-translated] "Zoom to 100%"
    zoom100Tooltip: "Zum kepada 100%",
    // [Auto-translated] "Zoom Out"
    zoomOutTooltip: "Zum Keluar",
    // [Auto-translated] "Lock expand/collapse state for questions"
    lockQuestionsTooltip: "Kunci keadaan kembangkan/runtuhkan untuk soalan",
    // [Auto-translated] "Show more"
    showMoreChoices: "Tunjuk lebih banyak",
    // [Auto-translated] "Show less"
    showLessChoices: "Tunjukkan kurang",
    // [Auto-translated] "Unknown function: \"{0}\"."
    expressionUnknownFunction: "Fungsi tidak diketahui: \"{0}\".",
    // [Auto-translated] "Unknown functions: \"{0}\"."
    expressionUnknownFunctions: "Fungsi tidak diketahui: \"{0}\".",
    // [Auto-translated] "Unknown variable: \"{0}\"."
    expressionUnknownVariable: "Pembolehubah tidak diketahui: \"{0}\".",
    // [Auto-translated] "Unknown variables: \"{0}\"."
    expressionUnknownVariables: "Pembolehubah tidak diketahui: \"{0}\".",
    // [Auto-translated] "Syntax error."
    expressionSyntaxError: "Ralat sintaks.",
    // [Auto-translated] "Semantic error."
    expressionSemanticsError: "Ralat semantik.",
    // [Auto-translated] "Did you mean {0}?"
    expressionDidYouMean: "Maksud kamu {0}?",
    // [Auto-translated] "Insert question or variable"
    expressionInsertVariable: "Masukkan soalan atau pembolehubah",
    // [Auto-translated] "Insert function"
    expressionInsertFunction: "Fungsi Sisipkan",
    // [Auto-translated] "Type to search..."
    expressionPickerSearchPlaceholder: "Taip untuk mencari...",
    // [Auto-translated] "Suggestions"
    expressionSuggestions: "Cadangan",
    // [Auto-translated] "Returns: {0}"
    expressionFunctionReturns: "Pemulangan: {0}", // {0} the function's return type
    // [Auto-translated] "Show details"
    expressionShowDetails: "Tunjukkan butiran",
    // [Auto-translated] "Hide details"
    expressionHideDetails: "Sembunyikan butiran",
    // "Toolbox"
    toolbox: "Kotak Alat",
    // [Auto-translated] "Search"
    toolboxSearch: "Carian",
    // [Auto-translated] "Type to search..."
    toolboxFilteredTextPlaceholder: "Taip untuk mencari...",
    // [Auto-translated] "No results found"
    toolboxNoResultsFound: "Tiada keputusan ditemui",
    // [Auto-translated] "No properties to display"
    propertyGridEmptySurveyText: "Tiada sifat untuk dipaparkan",
    // [Auto-translated] "Type to search..."
    propertyGridFilteredTextPlaceholder: "Taip untuk mencari...",
    // [Auto-translated] "No results found"
    propertyGridNoResultsFound: "Tiada keputusan ditemui",
    // [Auto-translated] "Start configuring your form"
    propertyGridPlaceholderTitle: "Mula mengkonfigurasi borang anda",
    // [Auto-translated] "Click any category icon to explore survey settings. Additional settings will become available once you add a survey element to the design surface."
    propertyGridPlaceholderDescription: "Klik mana-mana ikon kategori untuk meneroka tetapan tinjauan. Seting tambahan akan tersedia sebaik sahaja anda menambah elemen tinjauan pada permukaan reka bentuk.",
    // "Survey Results "
    surveyResults: "Keputusan Tinjauan: ",
    // "As Table"
    surveyResultsTable: "Sebagai Jadual",
    // "As JSON"
    surveyResultsJson: "Sebagai JSON",
    // "Question Title"
    resultsTitle: "Tajuk Soalan",
    // "Question Name"
    resultsName: "Nama Soalan",
    // "Answer Value"
    resultsValue: "Nilai Jawapan",
    // "Display Value"
    resultsDisplayValue: "Nilai Paparan",
    // "Modified"
    modified: "Diubah suai",
    // "Saving"
    saving: "Menyimpan",
    // "Saved"
    saved: "Disimpan",
    // "Error! Editor content is not saved."
    saveError: "Ralat! Kandungan editor tidak disimpan.",
    // [Auto-translated] "Theme Settings"
    themePropertyGridTitle: "Seting Tema",
    // [Auto-translated] "Add Language"
    addLanguageTooltip: "Tambah Bahasa",
    // [Auto-translated] "Languages"
    translationLanguages: "Bahasa-bahasa",
    // [Auto-translated] "Are you certain you wish to delete all strings for this language?"
    translationDeleteLanguage: "Adakah anda pasti ingin memadam semua rentetan untuk bahasa ini?",
    // "Select language to translate"
    translationAddLanguage: "Pilihan bahasa untuk diterjemah",
    // "All Strings"
    translationShowAllStrings: "Tunjukkan semua rentetan",
    // [Auto-translated] "Used Strings Only"
    translationShowUsedStringsOnly: "Rentetan yang Digunakan Sahaja",
    // [Auto-translated] "Used Strings"
    translationUsedStrings: "Tali Terpakai",
    // [Auto-translated] "Strings to show"
    translationStringsFilter: "Tali untuk dipamerkan",
    // "All Pages"
    translationShowAllPages: "Tunjukkan semua halaman",
    // "No strings to translate. Please change the filter."
    translationNoStrings: "Tiada rentetan untuk diterjemah. Sila ubah penapis.",
    // "Export to CSV"
    translationExportToSCVButton: "Eksport kepada CSV",
    // "Import from CSV"
    translationImportFromSCVButton: "Import daripada CSV",
    // [Auto-translated] "Auto-translate All"
    translateUsigAI: "Terjemahkan Secara automatik Semua",
    // [Auto-translated] "Translate from: "
    translateUsigAIFrom: "Terjemah daripada: ",
    // [Auto-translated] "Translate remaining strings"
    translateRemainingStrings: "Terjemahkan rentetan yang tinggal",
    // [Auto-translated] "Untranslated strings"
    translationDialogTitle: "Rentetan tidak diterjemahkan",
    // "Merge {0} with default locale"
    translationMergeLocaleWithDefault: "Gabung {0} dengan tempatan lalai",
    // [Auto-translated] "Translation..."
    translationPlaceHolder: "Penterjemahan...",
    // [Auto-translated] "Source: "
    translationSource: "Sumber: ",
    // [Auto-translated] "Target: "
    translationTarget: "Sasaran: ",
    // [Auto-translated] "Element"
    translationColumnElement: "Elemen",
    // [Auto-translated] "String"
    translationColumnString: "Rentetan",
    // [Auto-translated] "Source language"
    translationSourceLanguage: "Bahasa sumber",
    // [Auto-translated] "Target language"
    translationTargetLanguage: "Bahasa sasaran",
    // [Auto-translated] "{0} of {1} strings translated"
    translationProgress: "{0} rentetan {1} diterjemahkan",
    // [Auto-translated] "Are you certain you wish to delete all translated strings for the selected language?"
    translationClearProgress: "Adakah anda pasti ingin memadam semua rentetan terjemahan untuk bahasa yang dipilih?",
    // [Auto-translated] "Form"
    translationSideBySideViewForm: "Bentuk",
    // [Auto-translated] "Grid"
    translationSideBySideViewGrid: "Grid",
    // [Auto-translated] "View"
    translationView: "Lihat",
    // [Auto-translated] "Translate Manually"
    translationTranslateManually: "Terjemah Secara Manual",
    // [Auto-translated] "Clear All"
    translationClearAll: "Kosongkan semua",
    // [Auto-translated] "Clear all translations for {0}?"
    translationClearAllTitle: "Bersihkan semua terjemahan untuk {0}?",
    // [Auto-translated] "You can restore these translations with Undo."
    translationClearAllMessage: "Anda boleh memulihkan terjemahan ini dengan “Buat Asal”.",
    // [Auto-translated] "Actions"
    translationActions: "Tindakan",
    // [Auto-translated] "Download as CSV"
    translationDownloadCSV: "Muat turun sebagai CSV",
    // [Auto-translated] "Translate strings"
    translateStrings: "Terjemahkan rentetan",
    // [Auto-translated] "Survey Strings"
    translationSurveyStrings: "rentetan tinjauan",
    // [Auto-translated] "No strings to translate"
    translationStateNothingToTranslate: "Tiada rentetan untuk diterjemah",
    // [Auto-translated] "All strings are translated"
    translationStateAllTranslated: "Semua rentetan diterjemahkan",
    // [Auto-translated] "{0} strings are not translated"
    translationStateUntranslated: "{0} rentetan tidak diterjemahkan",
    // [Auto-translated] "YouTube links are not supported."
    translationYouTubeNotSupported: "Pautan YouTube tidak disokong.",
    // [Auto-translated] "Export"
    themeExportButton: "Eksport",
    // [Auto-translated] "Import"
    themeImportButton: "Import",
    // [Auto-translated] "Export"
    surveyJsonExportButton: "Eksport",
    // [Auto-translated] "Import"
    surveyJsonImportButton: "Import",
    // [Auto-translated] "Copy to clipboard"
    surveyJsonCopyButton: "Salin ke papan keratan",
    // [Auto-translated] "Format JSON"
    surveyJsonFormatButton: "Format JSON",
    // [Auto-translated] "Reset theme settings to default"
    themeResetButton: "Mengeset semula seting tema kepada lalai",
    // [Auto-translated] "Do you really want to reset the theme? All your customizations will be lost."
    themeResetConfirmation: "Adakah anda benar-benar mahu menetapkan semula tema? Semua penyesuaian anda akan hilang.",
    // [Auto-translated] "Yes, reset the theme"
    themeResetConfirmationOk: "Ya, tetapkan semula tema",
    // "Add Question"
    addNewQuestion: "Tambahkan soalan",
    // [Auto-translated] "Select question type"
    selectQuestionType: "Pilih jenis soalan",
    // "Select page..."
    selectPage: "Pilih halaman...",
    // [Auto-translated] "Choices are copied from"
    carryForwardChoicesCopied: "Pilihan disalin daripada",
    // [Auto-translated] "Choices are loaded from a web service."
    choicesLoadedFromWebText: "Pilihan dimuatkan dari perkhidmatan web.",
    // [Auto-translated] "Go to settings"
    choicesLoadedFromWebLinkText: "Pergi ke seting",
    // [Auto-translated] "Preview of loaded choice options"
    choicesLoadedFromWebPreviewTitle: "Pratonton pilihan pilihan yang dimuatkan",
    // [Auto-translated] "Edit expression"
    expressionBannerLinkText: "Edit ungkapan",
    // [Auto-translated] "HTML content will be here."
    htmlPlaceHolder: "Kandungan HTML akan berada di sini.",
    // [Auto-translated] "Drop a question from the toolbox here."
    panelPlaceHolder: "Lepaskan soalan dari kotak alat di sini.",
    // [Auto-translated] "The survey is empty. Drag an element from the toolbox or click the button below."
    surveyPlaceHolder: "Tinjauan itu kosong. Seret elemen dari kotak alat atau klik butang di bawah.",
    // [Auto-translated] "The page is empty. Drag an element from the toolbox or click the button below."
    pagePlaceHolder: "Halaman kosong. Seret elemen dari kotak alat atau klik butang di bawah.",
    // [Auto-translated] "Drag and drop an image here or click the button below and choose an image to upload"
    imagePlaceHolder: "Seret dan lepaskan imej di sini atau klik butang di bawah dan pilih imej untuk dimuat naik",
    // "Click the \"Add Question\" button below to start creating your form."
    surveyPlaceHolderMobile: "Klik butang \"Tambah Soalan\" di bawah untuk mula membuat borang anda.",
    // [Auto-translated] "Your form is empty"
    surveyPlaceholderTitle: "Borang anda kosong",
    // [Auto-translated] "Your form is empty"
    surveyPlaceholderTitleMobile: "Borang anda kosong",
    // [Auto-translated] "Drag an element from the toolbox or click the button below."
    surveyPlaceholderDescription: "Seret elemen daripada kotak alat atau klik butang di bawah.",
    // [Auto-translated] "Drag an element from the toolbox or click the button below."
    surveyPlaceholderDescriptionMobile: "Seret elemen daripada kotak alat atau klik butang di bawah.",
    // [Auto-translated] "No preview"
    previewPlaceholderTitle: "Tiada pratonton",
    // [Auto-translated] "No preview"
    previewPlaceholderTitleMobile: "Tiada pratonton",
    // [Auto-translated] "The survey doesn't contain any visible elements."
    previewPlaceholderDescription: "Tinjauan tidak mengandungi sebarang elemen yang boleh dilihat.",
    // [Auto-translated] "The survey doesn't contain any visible elements."
    previewPlaceholderDescriptionMobile: "Tinjauan tidak mengandungi sebarang elemen yang boleh dilihat.",
    // [Auto-translated] "No strings to translate"
    translationsPlaceholderTitle: "Tiada tali untuk diterjemahkan",
    // [Auto-translated] "No strings to translate"
    translationsPlaceholderTitleMobile: "Tiada tali untuk diterjemahkan",
    // [Auto-translated] "Add elements to your form or change the strings filter in the toolbar."
    translationsPlaceholderDescription: "Tambah elemen pada borang anda atau tukar penapis rentetan dalam bar alat.",
    // [Auto-translated] "Add elements to your form or change the strings filter in the toolbar."
    translationsPlaceholderDescriptionMobile: "Tambah elemen pada borang anda atau tukar penapis rentetan dalam bar alat.",
    // "Click the \"Add Question\" button below to add a new element to the page."
    pagePlaceHolderMobile: "Klik butang \"Tambah Soalan\" di bawah untuk menambah elemen baru ke halaman.",
    // "Click the \"Add Question\" button below to add a new element to the panel."
    panelPlaceHolderMobile: "Klik butang \"Tambah Soalan\" di bawah untuk menambah elemen baru ke panel.",
    // [Auto-translated] "Click the button below and choose an image to upload"
    imagePlaceHolderMobile: "Klik butang di bawah dan pilih imej untuk dimuat naik",
    // [Auto-translated] "Choose Image"
    imageChooseImage: "Pilih Imej",
    // [Auto-translated] "Add {0}"
    addNewTypeQuestion: "Tambah {0}", // {0} is localizable question type
    // [Auto-translated] "[LOGO]"
    chooseLogoPlaceholder: "[LOGO]",
    // [Auto-translated] "Upload logo"
    chooseLogoAriaLabel: "Muat naik logo",
    // [Auto-translated] "Item "
    choices_Item: "Perkara ",
    // [Auto-translated] "Select a file"
    selectFile: "Pilih fail",
    // [Auto-translated] "Remove the file"
    removeFile: "Mengalih keluar fail",
    lg: {
      // [Auto-translated] "Add New Rule"
      addNewItem: "Tambah peraturan baru",
      // [Auto-translated] "Create a rule to customize the flow of the survey."
      empty_tab: "Cipta peraturan untuk menyesuaikan aliran tinjauan.",
      // [Auto-translated] "No logical rules"
      logicPlaceholderTitle: "Tiada peraturan logik",
      // [Auto-translated] "No logical rules"
      logicPlaceholderTitleMobile: "Tiada peraturan logik",
      // [Auto-translated] "Create a rule to customize the flow of the survey."
      logicPlaceholderDescription: "Buat peraturan untuk menyesuaikan aliran tinjauan.",
      // [Auto-translated] "Create a rule to customize the flow of the survey."
      logicPlaceholderDescriptionMobile: "Buat peraturan untuk menyesuaikan aliran tinjauan.",
      // "Show/hide page"
      page_visibilityName: "Kebolehlihatan halaman",
      // [Auto-translated] "Enable/disable page"
      page_enableName: "Dayakan/lumpuhkan halaman",
      // [Auto-translated] "Make page required"
      page_requireName: "Buat halaman diperlukan",
      // "Show/hide panel"
      panel_visibilityName: "Kebolehlihatan panel",
      // "Enable/disable panel"
      panel_enableName: "Dayakan/Lumpuhkan panel",
      // [Auto-translated] "Make panel required"
      panel_requireName: "Jadikan panel diperlukan",
      // "Show/hide question"
      question_visibilityName: "Kebolehlihatan soalan",
      // "Enable/disable question"
      question_enableName: "Dayakan/Lumpuhkan soalan",
      // "Make question required"
      question_requireName: "Pilihan soalan diperlukan",
      // [Auto-translated] "Reset question value"
      question_resetValueName: "Mengeset semula nilai soalan",
      // [Auto-translated] "Set question value"
      question_setValueName: "Mengesetkan nilai soalan",
      // [Auto-translated] "Show/hide column"
      column_visibilityName: "Tunjukkan/sembunyikan lajur",
      // [Auto-translated] "Enable/disable column"
      column_enableName: "Dayakan/lumpuhkan lajur",
      // [Auto-translated] "Make column required"
      column_requireName: "Jadikan lajur diperlukan",
      // [Auto-translated] "Reset column value"
      column_resetValueName: "Mengeset semula nilai lajur",
      // [Auto-translated] "Set column value"
      column_setValueName: "Mengesetkan nilai lajur",
      // "Complete survey"
      trigger_completeName: "Lengkapkan tinjauan",
      // "Set answer"
      trigger_setvalueName: "Tetapkan nilai soalan",
      // "Copy answer"
      trigger_copyvalueName: "Salin nilai soalan",
      // "Skip to question"
      trigger_skipName: "Langkau kepada soalan",
      // "Run expression"
      trigger_runExpressionName: "Jalankan ekspresi tersuai",
      // "Set \"Thank You\" page markup"
      completedHtmlOnConditionName: "Teks 'Halaman terima kasih' tersuai",
      // "Make the page visible when the logical expression evaluates to true. Otherwise, keep the page invisible."
      page_visibilityDescription: "Jadikan halaman boleh dilihat apabila ekspresi logik mengembalikan nilai benar. Jika tidak, biarkan tersembunyi.",
      // "Make the page visible when the logical expression evaluates to true. Otherwise, keep the panel invisible."
      panel_visibilityDescription: "Jadikan panel boleh dilihat apabila ekspresi logik mengembalikan nilai benar. Jika tidak, biarkan tersembunyi.",
      // "Make the panel and all elements inside it enabled when the logical expression evaluates to true. Otherwise, keep them disabled."
      panel_enableDescription: "Jadikan panel dan semua elemen dalamnya didayakan apabila ekspresi logik mengembalikan nilai benar. Jika tidak, biarkan lumpuh.",
      // "Make the question visible when the logical expression evaluates to true. Otherwise, keep the question invisible."
      question_visibilityDescription: "Jadikan soalan boleh dilihat apabila ekspresi logik mengembalikan nilai benar. Jika tidak, biarkan tersembunyi.",
      // "Make the question enabled when the logical expression evaluates to true. Otherwise, keep the question disabled."
      question_enableDescription: "Jadikan soalan didayakan apabila ekspresi logik mengembalikan nilai benar. Jika tidak, biarkan lumpuh.",
      // "Question becomes required when the logical expression evaluates to true."
      question_requireDescription: "Soalan diperlukan apabila ekspresi logik mengembalikan nilai benar.",
      // "When the logical expression evaluates to true, the survey ends, and the respondent sees the \"Thank you\" page."
      trigger_completeDescription: "Apabila ekspresi logik mengembalikan nilai benar, maka tinjauan akan lengkap dan pengguna akhir akan melihat 'Halaman terima kasih'.",
      // "When question values used in the logical expression are changed, and the expression evaluates to true, the specified value is assigned to the selected question."
      trigger_setvalueDescription: "Apabila nilai soalan, yang digunakan dalam ekspresi logik, berubah dan ekspresi logik mengembalikan nilai benar, maka nilai ditetapkan kepada soalan yang dipilih.",
      // "When question values used in the logical expression are changed, and the expression evaluates to true, the value of the selected question is copied to another question."
      trigger_copyvalueDescription: "Apabila nilai soalan, yang digunakan dalam ekspresi logik, berubah dan ekspresi logik mengembalikan nilai benar, maka nilai salah satu soalan yang dipilih akan disalin kepada satu lagi soalan yang dipilih.",
      // "When the logical expression evaluates to true, the survey focuses/jumps to the selected question."
      trigger_skipDescription: "Apabila ekspresi logik mengembalikan nilai benar, maka tinjauan melangkau kepada / fokus pada soalan yang dipilih.",
      // "When the logical expression evaluates to true, the survey evaluates another expression. Optionally, the result of the latter expression can be assigned as a value to the selected question"
      trigger_runExpressionDescription: "Apabila ekspresi mengembalikan nilai benar, maka ekspresi tersuai akan dilaksanakan. Anda boleh menetapkan keputusan ekspresi ini kepada soalan yang dipilih secara pilihan",
      // "If the logical expression evaluates to true, the \"Thank You\" page displays the specified content."
      completedHtmlOnConditionDescription: "Apabila ekspresi logik mengembalikan nilai benar, maka teks lalai untuk 'Halaman terima kasih' berubah kepada teks yang diberikan.",
      // [Auto-translated] "New rule"
      itemEmptyExpressionText: "Peraturan baru",
      // "make page {0} visible"
      page_visibilityText: "Jadikan halaman {0} boleh dilihat", // {0} page name
      // "make panel {0} visible"
      panel_visibilityText: "Jadikan panel {0} boleh dilihat", // {0} panel name
      // "make panel {0} enable"
      panel_enableText: "Jadikan panel {0} didayakan", // {0} panel name
      // "make question {0} visible"
      question_visibilityText: "Jadikan soalan {0} boleh dilihat", // {0} question name
      // "make question {0} enable"
      question_enableText: "Jadikan soalan {0} didayakan", // {0} question name
      // "make question {0} required"
      question_requireText: "Jadikan soalan {0} diperlukan", // {0} question name
      // [Auto-translated] "reset value for question: {0}"
      question_resetValueText: "Tetapkan semula nilai untuk soalan: {0}", // {0} question name.
      // [Auto-translated] "assign value: {1} to question: {0}"
      question_setValueText: "Berikan nilai: {1} kepada soalan: {0}", // {0} question name and {1} setValueExpression
      // [Auto-translated] "make column {0} of question {1} visible"
      column_visibilityText: "menjadikan {0} lajur soalan {1} kelihatan", // {0} column name, {1} question name
      // [Auto-translated] "make column {0} of question {1} enable"
      column_enableText: "menjadikan lajur {0} soalan {1} mendayakan", // {0} column name, {1} question name
      // [Auto-translated] "make column {0} of question {1} required"
      column_requireText: "menjadikan lajur {0} soalan {1} diperlukan", // {0} column name, {1} question name
      // [Auto-translated] "reset cell value for column: {0}"
      column_resetValueText: "Set semula nilai sel untuk lajur: {0}", // {0} column name
      // [Auto-translated] "assign cell value: {1} to column: {0}"
      column_setValueText: "Peruntukkan nilai sel: {1} kepada lajur: {0}", // {0} column name and {1} setValueExpression
      // [Auto-translated] "An expression whose result will be assigned to the target question."
      setValueExpressionPlaceholder: "Ungkapan yang hasilnya akan diberikan kepada soalan sasaran.",
      // [Auto-translated] "Enter a value..."
      calculatedValuePlaceholder: "Masukkan nilai...",
      // "survey becomes completed"
      trigger_completeText: "Tinjauan dilengkapkan",
      // "set into question: {0} value {1}"
      trigger_setvalueText: "Tetapkan kepada soalan: {0} nilai {1}", // {0} question name, {1} setValue
      // [Auto-translated] "clear question value: {0}"
      trigger_setvalueEmptyText: "nilai soalan yang jelas: {0}", // {0} question name
      // "copy into question: {0} value from question {1}"
      trigger_copyvalueText: "Salin kepada soalan: {0} nilai daripada soalan {1}", // {0} and {1} question names
      // "survey skip to the question {0}"
      trigger_skipText: "Tinjauan melangkau ke soalan {0}", // {0} question name
      // "run expression: '{0}'"
      trigger_runExpressionText1: "Jalankan ekspresi: '{0}'", // {0} the expression
      // " and set its result into question: {0}"
      trigger_runExpressionText2: " dan tetapkan keputusannya kepada soalan: {0}", // {0} question name
      // "show custom text for the \"Thank You\" page."
      completedHtmlOnConditionText: "Tunjukkan teks tersuai untuk 'Halaman terima kasih'.",
      // [Auto-translated] "All Questions"
      showAllQuestions: "Semua Soalan",
      // [Auto-translated] "All Action Types"
      showAllActionTypes: "Semua Jenis Tindakan",
      // "Condition(s)"
      conditions: "Syarat",
      // "Action(s)"
      actions: "Tindakan",
      // "Define action(s)"
      actionsEditorTitle: "Takrifkan tindakan",
      // "Delete Action"
      deleteAction: "Padamkan tindakan",
      // "Add Action"
      addNewAction: "Tambahkan tindakan baharu",
      // "Select action..."
      selectedActionCaption: "Pilih tindakan untuk ditambahkan...",
      // "The logic expression is empty or invalid. Please correct it."
      expressionInvalid: "Ekspresi logik kosong atau tidak sah. Sila betulkannya.",
      // "Please fix issues in your action(s)."
      actionInvalid: "Sila baiki masalah dalam tindakan anda.",
      // [Auto-translated] "Logical rules are incomplete"
      uncompletedRule_title: "Peraturan logik tidak lengkap",
      // [Auto-translated] "You have not completed some of the logical rules. If you leave the tab now, the changes will be lost. Do you still want to leave the tab without completing the changes?"
      uncompletedRule_text: "Anda belum menyelesaikan beberapa peraturan logik. Jika anda meninggalkan tab sekarang, perubahan akan hilang. Adakah anda masih mahu meninggalkan tab tanpa melengkapkan perubahan?",
      // [Auto-translated] "Yes"
      uncompletedRule_apply: "Ya",
      // [Auto-translated] "No, I want to complete the rules"
      uncompletedRule_cancel: "Tidak, saya mahu melengkapkan peraturan"
    }
  },
  // Host application variables
  vp: {
    // [Auto-translated] "Variable preset"
    selectorTitle: "Pratetap pembolehubah",
    // [Auto-translated] "None"
    noPreset: "Tiada",
    // [Auto-translated] "View variable values"
    view: "Lihat nilai pembolehubah",
    // [Auto-translated] "Variable values"
    viewTitle: "Nilai pembolehubah",
    // [Auto-translated] "Manage presets"
    edit: "Urus pratetap",
    // [Auto-translated] "Variable Presets"
    editorTitle: "Pratetap Pembolehubah",
    // [Auto-translated] "Preset"
    presetName: "Pratetap",
    // [Auto-translated] "Description"
    presetDescription: "Penerangan",
    // [Auto-translated] "Add preset"
    addPreset: "Tambah pratetap",
    // [Auto-translated] "New preset"
    newPresetName: "Pratetap baru",
    // [Auto-translated] "Delete preset"
    deletePreset: "Padam pratetap",
    // [Auto-translated] "Back"
    back: "Kembali",
    // [Auto-translated] "A preset with this name already exists"
    presetNameIsNotUnique: "Pratetap dengan nama ini sudah wujud",
    // [Auto-translated] "Enter a preset name"
    presetNameIsEmpty: "Masukkan nama pratetap",
    // [Auto-translated] "Preset"
    listNameColumn: "Pratetap",
    // [Auto-translated] "Description"
    listDescriptionColumn: "Penerangan"
  },
  // AI assistant for expressions and conditions
  aiex: {
    // [Auto-translated] "Expression Assistant"
    title: "Pembantu Ekspresi",
    // [Auto-translated] "Write with AI"
    actionTitle: "Tulis dengan AI",
    // [Auto-translated] "Describe what the expression should do"
    promptTitle: "Terangkan apa yang sepatutnya dilakukan oleh ungkapan tersebut",
    // [Auto-translated] "For example: show this question when the respondent is 18 or older"
    promptPlaceholder: "Sebagai contoh: tunjukkan soalan ini apabila responden berumur 18 tahun atau lebih",
    // [Auto-translated] "Describe the condition in words"
    promptLineTitle: "Terangkan keadaan dalam kata-kata",
    // [Auto-translated] "Generate"
    generate: "jana",
    // [Auto-translated] "Refine"
    refine: "memperjelas",
    // [Auto-translated] "Explain"
    explain: "Terangkan",
    // [Auto-translated] "Stop"
    stop: "Berhenti",
    // [Auto-translated] "Accept"
    accept: "Terima",
    // [Auto-translated] "Reject"
    reject: "Tolak",
    // [Auto-translated] "Apply fix: {0}"
    applyFix: "Gunakan pembaikan: {0}",
    // [Auto-translated] "Current expression"
    currentExpression: "Ungkapan semasa",
    // [Auto-translated] "Suggested expression"
    newExpression: "Ungkapan yang dicadangkan",
    // [Auto-translated] "Reads as"
    readsAs: "Dibaca sebagai",
    // [Auto-translated] "The assistant's explanation"
    explanation: "Penjelasan pembantu",
    // [Auto-translated] "Check results"
    findings: "Semak keputusan",
    // [Auto-translated] "Error"
    severityError: "Ralat",
    // [Auto-translated] "Warning"
    severityWarning: "Amaran",
    // [Auto-translated] "Info"
    severityInfo: "Maklumat",
    // [Auto-translated] "in \"{0}\""
    inAction: "Dalam \"{0}\"",
    // [Auto-translated] "Describe the expression and select Generate."
    statusReady: "Terangkan ungkapan dan pilih Jana.",
    // [Auto-translated] "Waiting for the assistant..."
    statusLoading: "Menunggu pembantu...",
    // [Auto-translated] "The request was cancelled."
    statusCancelled: "Permintaan itu dibatalkan.",
    // [Auto-translated] "The assistant reported: {0}"
    statusError: "Pembantu melaporkan: {0}",
    // [Auto-translated] "The assistant did not suggest an expression."
    statusEmpty: "Pembantu itu tidak mencadangkan ekspresi.",
    // [Auto-translated] "Review the suggested expression."
    statusReview: "Semak ungkapan yang dicadangkan.",
    // [Auto-translated] "The assistant explained the current expression."
    statusExplained: "Pembantu itu menerangkan ekspresi semasa.",
    // [Auto-translated] "The suggested expression has errors and cannot be accepted."
    blockedByErrors: "Ungkapan yang dicadangkan mempunyai ralat dan tidak boleh diterima.",
    // [Auto-translated] "The suggested expression could not be checked for every place it is written to, so it cannot be accepted."
    notChecked: "Ungkapan yang dicadangkan tidak dapat diperiksa untuk setiap tempat ia ditulis, jadi ia tidak boleh diterima.",
    // [Auto-translated] "Add an action to the rule before asking the assistant."
    noActions: "Tambah tindakan ke dalam peraturan sebelum bertanya kepada pembantu.",
    // [Auto-translated] "The first suggestion had errors and was corrected automatically."
    fixedAutomatically: "Cadangan pertama mempunyai ralat dan diperbetulkan secara automatik."
  },
  // Property Editors
  pe: {
    panel: {
      // [Auto-translated] "Panel name"
      name: "Nama panel",
      // [Auto-translated] "Panel title"
      title: "Tajuk panel",
      // [Auto-translated] "Panel description"
      description: "Penerangan panel",
      // [Auto-translated] "Make the panel visible if"
      visibleIf: "Jadikan panel kelihatan jika",
      // [Auto-translated] "Make the panel required if"
      requiredIf: "Buat panel diperlukan jika",
      // [Auto-translated] "Question order within the panel"
      questionOrder: "Tertib soalan dalam panel",
      // [Auto-translated] "Move the panel to page"
      page: "Alihkan panel ke halaman",
      // [Auto-translated] "Display the panel on a new line"
      startWithNewLine: "Paparkan panel pada baris baru",
      // [Auto-translated] "Panel collapse state"
      state: "Keadaan keruntuhan panel",
      // [Auto-translated] "Inline panel width"
      width: "Lebar panel sebaris",
      // [Auto-translated] "Minimum panel width"
      minWidth: "Lebar panel minimum",
      // [Auto-translated] "Maximum panel width"
      maxWidth: "Lebar panel maksimum",
      // [Auto-translated] "Number this panel"
      showNumber: "Nombor panel ini"
    },
    panellayoutcolumn: {
      // [Auto-translated] "Effective width, %"
      effectiveWidth: "Lebar berkesan, %",
      // [Auto-translated] "Question title width, px"
      questionTitleWidth: "Lebar tajuk soalan, px"
    },
    paneldynamic: {
      // [Auto-translated] "Panel name"
      name: "Nama panel",
      // [Auto-translated] "Panel title"
      title: "Tajuk panel",
      // [Auto-translated] "Panel description"
      description: "Penerangan panel",
      // [Auto-translated] "Entry display mode"
      displayMode: "Mod paparan kemasukan",
      // [Auto-translated] "Make the panel visible if"
      visibleIf: "Jadikan panel kelihatan jika",
      // [Auto-translated] "Make the panel required if"
      requiredIf: "Buat panel diperlukan jika",
      // [Auto-translated] "Move the panel to page"
      page: "Mengalihkan panel ke halaman",
      // [Auto-translated] "Display the panel on a new line"
      startWithNewLine: "Paparkan panel pada baris baru",
      // [Auto-translated] "Panel collapse state"
      state: "Keadaan panel runtuh",
      // [Auto-translated] "Inline panel width"
      width: "Lebar panel sebaris",
      // [Auto-translated] "Minimum panel width"
      minWidth: "Lebar panel minimum",
      // [Auto-translated] "Maximum panel width"
      maxWidth: "Lebar panel maksimum",
      // [Auto-translated] "Confirm entry removal"
      confirmDelete: "Sahkan penyingkiran penyertaan",
      // [Auto-translated] "Entry description pattern"
      templateDescription: "Corak penerangan entri",
      // [Auto-translated] "Entry title pattern"
      templateTitle: "Corak tajuk penyertaan",
      // [Auto-translated] "Entry title placeholder"
      templateTitlePlaceholder: "Tempat letak tajuk penyertaan",
      // [Auto-translated] "Empty panel text"
      noEntriesText: "Teks panel kosong",
      // [Auto-translated] "Tab title pattern"
      templateTabTitle: "Corak tajuk tab",
      // [Auto-translated] "Tab title placeholder"
      tabTitlePlaceholder: "Ruang letak tajuk tab",
      // [Auto-translated] "Make an individual entry visible if"
      templateVisibleIf: "Jadikan entri individu boleh dilihat jika",
      // [Auto-translated] "Number the panel"
      showNumber: "Nombor panel",
      // [Auto-translated] "Panel title alignment"
      titleLocation: "Penjajaran tajuk panel",
      // [Auto-translated] "Panel description alignment"
      descriptionLocation: "Penjajaran perihalan panel",
      // [Auto-translated] "Question title alignment"
      templateQuestionTitleLocation: "Penjajaran tajuk soalan",
      // [Auto-translated] "Question title width"
      templateQuestionTitleWidth: "Lebar tajuk soalan",
      // [Auto-translated] "Error message alignment"
      templateErrorLocation: "Penjajaran mesej ralat",
      // [Auto-translated] "New entry location"
      newPanelPosition: "Lokasi kemasukan baharu",
      // [Auto-translated] "Entries per page"
      pageSize: "Entri setiap halaman",
      // [Auto-translated] "Allow users to sort entries"
      allowSort: "Benarkan pengguna menyusun entri",
      // [Auto-translated] "Prevent duplicate responses in the following question"
      keyName: "Elakkan respons pendua dalam soalan berikut"
    },
    question: {
      // [Auto-translated] "Question name"
      name: "Nama soalan",
      // [Auto-translated] "Question title"
      title: "Tajuk soalan",
      // [Auto-translated] "Question description"
      description: "Penerangan soalan",
      // [Auto-translated] "Show the title and description"
      showTitle: "Tunjukkan tajuk dan perihalan",
      // [Auto-translated] "Make the question visible if"
      visibleIf: "Jadikan soalan kelihatan jika",
      // [Auto-translated] "Make the question required if"
      requiredIf: "Jadikan soalan diperlukan jika",
      // [Auto-translated] "Move the question to page"
      page: "Alihkan soalan ke halaman",
      // [Auto-translated] "Question box collapse state"
      state: "Keadaan kotak soalan runtuh",
      // [Auto-translated] "Number this question"
      showNumber: "Nombor soalan ini",
      // [Auto-translated] "Question title alignment"
      titleLocation: "Penjajaran tajuk soalan",
      // [Auto-translated] "Question description alignment"
      descriptionLocation: "Penjajaran perihalan soalan",
      // [Auto-translated] "Error message alignment"
      errorLocation: "Penjajaran mesej ralat",
      // [Auto-translated] "Increase the inner indent"
      indent: "Tingkatkan lekukan dalam",
      // [Auto-translated] "Inline question width"
      width: "Lebar soalan sebaris",
      // [Auto-translated] "Minimum question width"
      minWidth: "Lebar soalan minimum",
      // [Auto-translated] "Maximum question width"
      maxWidth: "Lebar soalan maksimum",
      // [Auto-translated] "Update input field value"
      textUpdateMode: "Kemas kini nilai medan input"
    },
    signaturepad: {
      // [Auto-translated] "Signature area width"
      signatureWidth: "Lebar kawasan tandatangan",
      // [Auto-translated] "Signature area height"
      signatureHeight: "Ketinggian kawasan tandatangan",
      // [Auto-translated] "Auto-scale the signature area"
      signatureAutoScaleEnabled: "Menskalakan kawasan tandatangan secara automatik",
      // [Auto-translated] "Show a placeholder within signature area"
      showPlaceholder: "Tunjukkan ruang letak dalam kawasan tandatangan",
      // [Auto-translated] "Placeholder text"
      placeholder: "Teks ruang letak",
      // [Auto-translated] "Placeholder text in read-only or preview mode"
      placeholderReadOnly: "Teks ruang letak dalam mod baca sahaja atau pratonton",
      // [Auto-translated] "Show the Clear button within signature area"
      allowClear: "Tunjukkan butang Kosongkan dalam kawasan tandatangan",
      // [Auto-translated] "Minimum stroke width"
      penMinWidth: "Lebar strok minimum",
      // [Auto-translated] "Maximum stroke width"
      penMaxWidth: "Lebar strok maksimum",
      // [Auto-translated] "Stroke color"
      penColor: "Warna strok"
    },
    comment: {
      // [Auto-translated] "Input field height (in lines)"
      rows: "Ketinggian medan input (dalam garisan)"
    },
    // "Question numbering"
    showQuestionNumbers: "Tunjukkan nombor soalan",
    // "Question indexing type"
    questionStartIndex: "Indeks mula soalan (1, 2 atau 'A', 'a')",
    expression: {
      // [Auto-translated] "Expression name"
      name: "Nama ungkapan",
      // [Auto-translated] "Expression title"
      title: "Tajuk ungkapan",
      // [Auto-translated] "Expression description"
      description: "Perihalan ungkapan",
      // [Auto-translated] "Expression"
      expression: "Ungkapan"
    },
    trigger: {
      // [Auto-translated] "Expression"
      expression: "Ungkapan"
    },
    calculatedvalue: {
      // [Auto-translated] "Expression"
      expression: "Ungkapan"
    },
    filter: {
      // [Auto-translated] "Question to filter"
      targetQuestion: "Soalan untuk ditapis",
      // [Auto-translated] "Filter fields"
      fields: "Medan penapis",
      // [Auto-translated] "Show quick filters"
      showQuickFilters: "Tunjukkan penapis pantas",
      // [Auto-translated] "Show search bar"
      showSearchBar: "Tunjukkan bar carian",
      // [Auto-translated] "Fields to search"
      searchFields: "Medan untuk dicari",
      // [Auto-translated] "Search placeholder text"
      searchPlaceholder: "Cari teks tempat letak",
      // [Auto-translated] "Show the All Filters button"
      showAllFiltersButton: "Paparkan butang Semua Penapis",
      // [Auto-translated] "Filter presets"
      presets: "Pratetap penapis",
      // [Auto-translated] "Default preset"
      defaultPreset: "Pratetap lalai",
      // [Auto-translated] "Show presets"
      showPresets: "Tunjukkan pratetap",
      // [Auto-translated] "Allow users to edit presets"
      allowEditPresets: "Benarkan pengguna mengedit pratetap",
      // [Auto-translated] "Allow users to add presets"
      allowAddPresets: "Benarkan pengguna menambah pratetap",
      // [Auto-translated] "Allow users to delete presets"
      allowDeletePresets: "Benarkan pengguna memadam pratetap"
    },
    filterpreset: {
      // [Auto-translated] "Preset name"
      name: "Nama pratetap",
      // [Auto-translated] "Preset title"
      title: "Tajuk pratetap",
      // [Auto-translated] "Filter expression"
      expression: "Ekspresi penapis",
      // [Auto-translated] "Allow users to edit this preset"
      allowEdit: "Benarkan pengguna mengedit pratetap ini",
      // [Auto-translated] "Allow users to delete this preset"
      allowDelete: "Benarkan pengguna memadam pratetap ini"
    },
    filterfield: {
      // [Auto-translated] "Field name"
      name: "Nama medan",
      // [Auto-translated] "Field title"
      title: "Gelaran medan",
      // [Auto-translated] "Available operators"
      operators: "Pengendali yang tersedia",
      // [Auto-translated] "Show in quick filters"
      showInQuickFilters: "Tunjukkan dalam penapis pantas"
    },
    sortcriterion: {
      // [Auto-translated] "Sort by"
      field: "Susun mengikut",
      // [Auto-translated] "Order"
      direction: "Pesanan"
    },
    urlconditionitem: {
      // [Auto-translated] "Expression"
      expression: "Ungkapan"
    },
    htmlconditionitem: {
      // [Auto-translated] "Expression"
      expression: "Ungkapan"
    },
    // survey templates
    survey: {
      // [Auto-translated] "Survey title"
      title: "Tajuk tinjauan",
      // [Auto-translated] "Survey description"
      description: "Penerangan tinjauan",
      // [Auto-translated] "Make the survey read-only"
      readOnly: "Jadikan tinjauan baca sahaja",
      // [Auto-translated] "Regional formats"
      regionalFormat: "Format serantau"
    },
    page: {
      // [Auto-translated] "Page name"
      name: "Nama halaman",
      // [Auto-translated] "Page title"
      title: "Tajuk halaman",
      // [Auto-translated] "Page description"
      description: "Perihalan halaman",
      // [Auto-translated] "Make the page visible if"
      visibleIf: "Jadikan halaman kelihatan jika",
      // [Auto-translated] "Make the page required if"
      requiredIf: "Jadikan halaman diperlukan jika",
      // [Auto-translated] "Time limit to complete the page"
      timeLimit: "Had masa untuk melengkapkan halaman",
      // [Auto-translated] "Question order on the page"
      questionOrder: "Tertib soalan pada halaman"
    },
    matrixdropdowncolumn: {
      // [Auto-translated] "Column name"
      name: "Nama lajur",
      // [Auto-translated] "Column title"
      title: "Tajuk lajur",
      // [Auto-translated] "Prevent duplicate responses"
      isUnique: "Elakkan tindak balas pendua",
      // [Auto-translated] "Column width"
      width: "Lebar lajur",
      // [Auto-translated] "Minimum column width"
      minWidth: "Lebar lajur minimum",
      // [Auto-translated] "Input field height (in lines)"
      rows: "Ketinggian medan input (dalam garisan)",
      // [Auto-translated] "Make the column visible if"
      visibleIf: "Jadikan lajur kelihatan jika",
      // [Auto-translated] "Make the column required if"
      requiredIf: "Jadikan lajur diperlukan jika",
      // [Auto-translated] "Each option in a separate column"
      showInMultipleColumns: "Setiap opsyen dalam lajur berasingan",
      // [Auto-translated] "Allow sorting by this column"
      allowSort: "Benarkan pengisihan mengikut lajur ini"
    },
    matrixcolumn: {
      // [Auto-translated] "Clear others in the same row"
      isExclusive: "Kosongkan yang lain dalam baris yang sama"
    },
    multipletextitem: {
      // [Auto-translated] "Name"
      name: "Nama",
      // [Auto-translated] "Title"
      title: "Tajuk"
    },
    masksettings: {
      // [Auto-translated] "Save masked value in survey results"
      saveMaskedValue: "Simpan nilai bertopeng dalam hasil tinjauan"
    },
    regionalformat: {
      // [Auto-translated] "Region"
      locale: "Wilayah",
      // [Auto-translated] "Date pattern"
      datePattern: "Corak tarikh",
      // [Auto-translated] "Time pattern"
      timePattern: "Corak masa",
      // [Auto-translated] "Decimal separator"
      decimalSeparator: "Pemisah perpuluhan",
      // [Auto-translated] "Thousands separator"
      thousandsSeparator: "Pemisah ribuan",
      // [Auto-translated] "Currency symbol"
      currencySymbol: "Simbol mata wang",
      // [Auto-translated] "Currency pattern"
      currencyPattern: "Corak mata wang"
    },
    patternmask: {
      // [Auto-translated] "Value pattern"
      pattern: "Corak nilai"
    },
    datetimemask: {
      // [Auto-translated] "Minimum value"
      min: "Nilai minimum",
      // [Auto-translated] "Maximum value"
      max: "Nilai maksimum"
    },
    numericmask: {
      // [Auto-translated] "Allow negative values"
      allowNegativeValues: "Benarkan nilai negatif",
      // [Auto-translated] "Thousands separator"
      thousandsSeparator: "Pemisah beribu-ribu",
      // [Auto-translated] "Decimal separator"
      decimalSeparator: "Pemisah perpuluhan",
      // [Auto-translated] "Value precision"
      precision: "Ketepatan nilai",
      // [Auto-translated] "Show trailing zeros"
      showTrailingZeros: "Tunjukkan sifar di belakang",
      // [Auto-translated] "Minimum value"
      min: "Nilai minimum",
      // [Auto-translated] "Maximum value"
      max: "Nilai maksimum"
    },
    currencymask: {
      // [Auto-translated] "Currency symbol"
      currencySymbol: "Simbol mata wang",
      // [Auto-translated] "Currency pattern"
      currencyPattern: "Corak mata wang"
    },
    // [Auto-translated] "Clear others when selected"
    isExclusive: "Kosongkan yang lain apabila dipilih",
    // [Auto-translated] "Display both text and value"
    showValue: "Paparkan kedua-dua teks dan nilai",
    // [Auto-translated] "Require user to enter a comment"
    isCommentRequired: "Memerlukan pengguna memasukkan komen",
    // "Display area height"
    imageHeight: "Tinggi imej",
    // "Display area width"
    imageWidth: "Lebar imej",
    // "Join identifier"
    valueName: "Nama nilai",
    // [Auto-translated] "Default display value for dynamic texts"
    defaultDisplayValue: "Nilai paparan lalai untuk teks dinamik",
    // [Auto-translated] "Label alignment"
    rateDescriptionLocation: "Penjajaran label",
    // [Auto-translated] "Cell error message alignment"
    cellErrorLocation: "Penjajaran mesej ralat sel",
    // [Auto-translated] "Enabled"
    enabled: "Didayakan",
    // [Auto-translated] "Disabled"
    disabled: "Kurang upaya",
    // [Auto-translated] "Inherit"
    inherit: "Mewarisi",
    // [Auto-translated] "Clear"
    clear: "Jelas",
    // [Auto-translated] "Set"
    set: "Set",
    // [Auto-translated] "Change"
    change: "Menukar",
    // [Auto-translated] "Close"
    close: "Tutup",
    // "Delete"
    delete: "Padam",
    // "Add New"
    addNew: "Tambah Baharu",
    // "Click to add an item..."
    addItem: "Klik untuk menambahkan item...",
    // [Auto-translated] "Click to remove the item..."
    removeItem: "Klik untuk mengalih keluar item...",
    // [Auto-translated] "Add {0}"
    addItemAriaLabel: "Tambah {0}",
    // [Auto-translated] "Remove {0}"
    removeItemAriaLabel: "Buang {0}",
    // [Auto-translated] "Drag the item"
    dragItem: "Seret item",
    // [Auto-translated] "Expand nested choices"
    expandNestedChoices: "Kembangkan pilihan bersarang",
    // [Auto-translated] "Collapse nested choices"
    collapseNestedChoices: "Runtuhkan pilihan bersarang",
    // [Auto-translated] "Expand nested choices of {0}"
    expandNestedChoicesAriaLabel: "Kembangkan pilihan bersarang {0}",
    // [Auto-translated] "Collapse nested choices of {0}"
    collapseNestedChoicesAriaLabel: "Runtuhkan pilihan bersarang {0}",
    // [Auto-translated] "Show description"
    showDescription: "Tunjukkan penerangan",
    // [Auto-translated] "Hide description"
    hideDescription: "Sembunyikan penerangan",
    // [Auto-translated] "Edit"
    edit: "Suntingan",
    // [Auto-translated] "Done"
    doneEditing: "Dilakukan",
    // [Auto-translated] "Value is empty"
    emptyValue: "Nilai kosong",
    // "Manual Entry"
    fastEntry: "Entri Pantas",
    // [Auto-translated] "Value '{0}' is not unique"
    fastEntryNonUniqueError: "Nilai '{0}' tidak unik",
    // [Auto-translated] "Please limit the number of items from {0} to {1}"
    fastEntryChoicesCountError: "Sila hadkan bilangan item dari {0} hingga {1}",
    // [Auto-translated] "Please enter at least {0} items"
    fastEntryChoicesMinCountError: "Sila masukkan sekurang-kurangnya {0} item",
    // [Auto-translated] "Enter the list of choice options and their IDs in the following format:\n\nid|option\n\nA choice option ID is not visible to respondents and can be used in conditional rules."
    fastEntryPlaceholder: "Masukkan senarai pilihan pilihan dan ID mereka dalam format berikut:\n\nid|pilihan\n\nID pilihan pilihan tidak boleh dilihat oleh responden dan boleh digunakan dalam peraturan bersyarat.",
    // "Please select the action"
    conditionActionEmpty: "Sila pilih tindakan",
    // "Select a question..."
    conditionSelectQuestion: "Pilih soalan...",
    // "Select a page..."
    conditionSelectPage: "Pilih halaman...",
    // "Select a panel..."
    conditionSelectPanel: "Pilih panel...",
    // "Press ctrl+space to get expression completion hint"
    aceEditorHelp: "Tekan ctrl+space untuk mendapatkan petunjuk lengkapan ekspresi",
    // [Auto-translated] "Preview answers before submitting"
    showPreviewBeforeComplete: "Pratonton jawapan sebelum menghantar",
    // [Auto-translated] "Enabled by a condition"
    overridingPropertyPrefix: "Didayakan oleh syarat",
    // [Auto-translated] "Reset"
    resetToDefaultCaption: "Set semula",
    // "Please enter a value"
    propertyIsEmpty: "Sila masukkan nilai",
    // "Please enter a unique value"
    propertyIsNoUnique: "Sila masukkan nilai unik",
    // "Please enter a unique name"
    propertyNameIsNotUnique: "Sila masukkan nama unik",
    // "Do not use reserved words: \"item\", \"choice\", \"panel\", \"row\"."
    propertyNameIsIncorrect: "Jangan gunakan perkataan terpelihara: \"item\", \"pilihan\", \"panel\", \"baris\".",
    // "You don't have any items yet"
    listIsEmpty: "Tambahkan item baharu",
    // [Auto-translated] "No choices"
    "listIsEmpty@choices": "Tiada pilihan",
    // [Auto-translated] "No custom rating values"
    "listIsEmpty@rateValues": "Tiada nilai penilaian tersuai",
    // [Auto-translated] "No custom labels"
    "listIsEmpty@customLabels": "Tiada label tersuai",
    // [Auto-translated] "No areas"
    "listIsEmpty@areas": "Tiada kawasan",
    // [Auto-translated] "No columns"
    "listIsEmpty@columns": "Tiada lajur",
    // [Auto-translated] "No layout columns"
    "listIsEmpty@gridLayoutColumns": "Tiada lajur susun atur",
    // [Auto-translated] "No rows"
    "listIsEmpty@rows": "Tiada baris",
    // [Auto-translated] "No validation rules"
    "listIsEmpty@validators": "Tiada peraturan pengesahan",
    // [Auto-translated] "No custom variables"
    "listIsEmpty@calculatedValues": "Tiada pembolehubah tersuai",
    // [Auto-translated] "No triggers"
    "listIsEmpty@triggers": "Tiada pencetus",
    // [Auto-translated] "No conditional markup"
    "listIsEmpty@completedHtmlOnCondition": "Tiada markup bersyarat",
    // [Auto-translated] "No links"
    "listIsEmpty@navigateToUrlOnCondition": "Tiada pautan",
    // [Auto-translated] "No pages"
    "listIsEmpty@pages": "Tiada halaman",
    // [Auto-translated] "No sort levels"
    "listIsEmpty@sortCriteria": "Tiada tahap pengisihan",
    // [Auto-translated] "No presets"
    "listIsEmpty@filterPresets": "Tiada pratetap",
    // [Auto-translated] "No fields"
    "listIsEmpty@filterFields": "Tiada medan",
    // [Auto-translated] "Add choice"
    "addNew@choices": "Tambah pilihan",
    // [Auto-translated] "Add rating value"
    "addNew@rateValues": "Tambah nilai penarafan",
    // [Auto-translated] "Add label"
    "addNew@customLabels": "Tambah label",
    // [Auto-translated] "Add area"
    "addNew@areas": "Tambah kawasan",
    // [Auto-translated] "Add column"
    "addNew@columns": "Tambah lajur",
    // [Auto-translated] "Add row"
    "addNew@rows": "Tambah baris",
    // [Auto-translated] "Add rule"
    "addNew@validators": "Tambah peraturan",
    // [Auto-translated] "Add variable"
    "addNew@calculatedValues": "Tambah pembolehubah",
    // [Auto-translated] "Add trigger"
    "addNew@triggers": "Tambah pencetus",
    // [Auto-translated] "Add markup"
    "addNew@completedHtmlOnCondition": "Tambah markup",
    // [Auto-translated] "Add link"
    "addNew@navigateToUrlOnCondition": "Tambah pautan",
    // [Auto-translated] "Add page"
    "addNew@pages": "Tambah halaman",
    // [Auto-translated] "Add sort level"
    "addNew@sortCriteria": "Tambah tahap pengisihan",
    // [Auto-translated] "Add preset"
    "addNew@filterPresets": "Tambah pratetap",
    // [Auto-translated] "Add field"
    "addNew@filterFields": "Medan Tambah",
    // "Value"
    value: "Nilai",
    // "Text"
    text: "Teks",
    // "Image or video file URL"
    imageLink: "Pautan Imej",
    // [Auto-translated] "URL"
    url: "URL",
    // "Path to data"
    path: "Laluan",
    choicesbyurl: {
      // [Auto-translated] "Web service URL"
      url: "URL perkhidmatan web",
      // [Auto-translated] "Get value to store from the following property"
      valueName: "Dapatkan nilai untuk disimpan daripada hartanah berikut"
    },
    // "Get value to display from the following property"
    titleName: "Nama tajuk",
    // [Auto-translated] "Get file URLs from the following property"
    imageLinkName: "Dapatkan URL fail daripada sifat berikut",
    // "Accept empty response"
    allowEmptyResponse: "Benarkan respons kosong",
    // "Survey Title"
    surveyTitlePlaceholder: "Tajuk tinjauan input di sini",
    // "Page {num}"
    pageTitlePlaceholder: "Tajuk halaman input di sini",
    // [Auto-translated] "Panel Title"
    panelTitlePlaceholder: "Tajuk Panel",
    // [Auto-translated] "Start Page"
    startPageTitlePlaceholder: "Halaman Permulaan",
    // "Description"
    descriptionPlaceholder: "Masukkan perihalan",
    // "Description"
    surveyDescriptionPlaceholder: "Masukkan perihalan tinjauan",
    // "Description"
    pageDescriptionPlaceholder: "Masukkan perihalan halaman",
    // [Auto-translated] "Wrap choices"
    textWrapEnabled: "Pilihan balut",
    // "Enable the \"Other\" option"
    showOtherItem: "Ada item lain",
    // "Rename the \"Other\" option"
    otherText: "Teks item lain",
    // "Enable the \"None\" option"
    showNoneItem: "Tiada item",
    // [Auto-translated] "Enable the \"Refuse to Answer\" option"
    showRefuseItem: "Dayakan pilihan \"Tolak Menjawab\"",
    // [Auto-translated] "Enable the \"Don't Know\" option"
    showDontKnowItem: "Dayakan pilihan \"Tidak Tahu\"",
    // "Rename the \"None\" option"
    noneText: "Tiada teks item",
    // "Enable the \"Select All\" option"
    showSelectAllItem: "Telah pilih semua item",
    // "Rename the \"Select All\" option"
    selectAllText: "Pilih semua teks item",
    // "Minimum value for auto-generated items"
    choicesMin: "Nilai minimum untuk item auto dijana",
    // "Maximum value for auto-generated items"
    choicesMax: "Nilai maksimum untuk item auto dijana",
    // "Step value for auto-generated items"
    choicesStep: "Perbezaan antara item auto dijana",
    // "Name"
    name: "Nama",
    // "Title"
    title: "Tajuk",
    // "Cell input type"
    cellType: "Jenis sel",
    // "Column count"
    colCount: "Kiraan lajur",
    // "Choice order"
    choicesOrder: "Pilih susunan pilihan",
    // [Auto-translated] "Allow custom choices"
    allowCustomChoices: "Benarkan pilihan tersuai",
    // [Auto-translated] "\"Create Custom Choice\" command text"
    createCustomChoiceText: "Teks arahan \"Buat Pilihan Tersuai\"",
    // "Visible"
    visible: "Boleh dilihat?",
    // "Required"
    isRequired: "Diperlukan?",
    // [Auto-translated] "Require a positive answer"
    requireTrue: "Memerlukan jawapan positif",
    // [Auto-translated] "Mark as required"
    markRequired: "Tandakan mengikut keperluan",
    // [Auto-translated] "Remove the required mark"
    removeRequiredMark: "Mengalih keluar tanda yang diperlukan",
    // "Require an answer in each row"
    eachRowRequired: "Perlukan jawapan untuk semua baris",
    // [Auto-translated] "Prevent duplicate responses in rows"
    eachRowUnique: "Mengelakkan respons pendua dalam baris",
    // "Error message for required questions"
    requiredErrorText: "Teks ralat diperlukan",
    // [Auto-translated] "Error message when Yes is required"
    requireTrueErrorText: "Mesej ralat apabila Ya diperlukan",
    // "Display the question on a new line"
    startWithNewLine: "Mulakan dengan baris baharu?",
    // "Rows"
    rows: "Kiraan baris",
    // "Columns"
    cols: "Kiraan lajur",
    // "Placeholder text within input field"
    placeholder: "Ruang letak input",
    // "Show preview area"
    showPreview: "Tunjukkan kawasan pratonton",
    // "Store file content in JSON result as text"
    storeDataAsText: "Simpan kandungan fail dalam keputusan JSON sebagai teks",
    // "Maximum file size (in bytes)"
    maxSize: "Maksimum saiz fail dalam bait",
    // [Auto-translated] "Maximum number of files"
    maxFiles: "Bilangan fail maksimum",
    // "Row count"
    rowCount: "Kiraan baris",
    // [Auto-translated] "Rows per page"
    pageSize: "Baris setiap halaman",
    // [Auto-translated] "Allow users to sort rows"
    allowSort: "Benarkan pengguna menyusun baris",
    // [Auto-translated] "Maximum sort levels"
    maxSortLevel: "Tahap pengisihan maksimum",
    // [Auto-translated] "Default sort order"
    sortCriteria: "Susunan pengisihan lalai",
    // [Auto-translated] "Show sort bar"
    showSortBar: "Tunjukkan bar pengisihan",
    // "Columns layout"
    columnLayout: "Tataletak lajur",
    // "\"Add Row\" button alignment"
    addRowButtonLocation: "Tambahkan lokasi butang baris",
    // [Auto-translated] "Transpose rows to columns"
    transposeData: "Mengubah urutan baris kepada lajur",
    // "\"Add Row\" button text"
    addRowText: "Tambahkan teks butang baris",
    // "\"Remove Row\" button text"
    removeRowText: "Alih keluar teks butang baris",
    // [Auto-translated] "Input field title pattern"
    singleInputTitleTemplate: "Corak tajuk medan input",
    // "Minimum rating value"
    rateMin: "Kadar minimum",
    // "Maximum rating value"
    rateMax: "Kadar maksimum",
    // "Step value"
    rateStep: "Langkah kadar",
    // "Minimum value label"
    minRateDescription: "Perihalan kadar minimum",
    // "Maximum value label"
    maxRateDescription: "Perihalan kadar maksimum",
    // "Input type"
    inputType: "Jenis input",
    // "Default Answer"
    defaultValue: "Nilai lalai",
    // "Default texts"
    cellsDefaultRow: "Teks sel lalai",
    // "Maximum character limit"
    maxLength: "Panjang maksimum",
    // [Auto-translated] "and"
    and: "Dan",
    // [Auto-translated] "or"
    or: "Atau",
    // "Remove"
    remove: "Alih keluar",
    // "Add Condition"
    addCondition: "Tambahkan syarat",
    // [Auto-translated] "Select a question to start configuring conditions."
    emptyLogicPopupMessage: "Pilih soalan untuk mula mengkonfigurasi syarat.",
    // [Auto-translated] "If"
    if: "Jika",
    // [Auto-translated] "then"
    then: "Kemudian",
    // [Auto-translated] "Target question"
    setToName: "Soalan sasaran",
    // [Auto-translated] "Question to copy answer from"
    fromName: "Soalan untuk menyalin jawapan daripada",
    // [Auto-translated] "Question to skip to"
    gotoName: "Soalan untuk melangkau ke",
    // [Auto-translated] "Rule is incorrect"
    ruleIsNotSet: "Peraturan tidak betul",
    // [Auto-translated] "Add to the survey results"
    includeIntoResult: "Tambah pada hasil tinjauan",
    // [Auto-translated] "Calculate only on survey completion"
    calculateOnComplete: "Kira hanya selepas selesai tinjauan",
    // "Make the title and description visible"
    showTitle: "Tunjukkan/sembunyikan tajuk",
    // "Select a survey language"
    locale: "Bahasa lalai",
    // "Select device type"
    simulator: "Pilih peranti",
    // "Switch to landscape orientation"
    landscapeOrientation: "Landskap",
    // [Auto-translated] "Switch to portrait orientation"
    portraitOrientation: "Bertukar kepada orientasi potret",
    // "Clear hidden question values"
    clearInvisibleValues: "Kosongkan nilai tersembunyi",
    // "Limit to one response"
    cookieName: "Nama kuki (untuk melumpuhkan perlaksanaan tinjauan dua kali secara setempat)",
    // "Auto-save survey progress on page change"
    partialSendEnabled: "Hantar keputusan tinjauan pada halaman seterusnya",
    // "Save the \"Other\" option value as a separate property"
    storeOthersAsComment: "Simpan nilai 'lain-lain' dalam medan berasingan",
    // "Show page titles"
    showPageTitles: "Tunjukkan tajuk halaman",
    // "Show page numbers"
    showPageNumbers: "Tunjukkan nombor halaman",
    // "\"Previous Page\" button text"
    pagePrevText: "Teks butang halaman sebelumnya",
    // "\"Next Page\" button text"
    pageNextText: "Teks butang halaman seterusnya",
    // "\"Complete Survey\" button text"
    completeText: "Teks butang lengkapkan",
    // "\"Review Answers\" button text"
    previewText: "Teks butang pratonton",
    // [Auto-translated] "Show the preview page in navigation"
    showPreviewInNavigation: "Paparkan halaman pratonton dalam navigasi",
    // [Auto-translated] "Preview page title in navigation"
    previewNavigationTitle: "Pratonton tajuk halaman dalam navigasi",
    // "\"Edit Answer\" button text"
    editText: "Edit teks butang",
    // "\"Start Survey\" button text"
    startSurveyText: "Teks butang mulakan",
    // "Show navigation buttons"
    showNavigationButtons: "Tunjukkan butang navigasi (navigasi lalai)",
    // [Auto-translated] "Navigation buttons alignment"
    navigationButtonsLocation: "Penjajaran butang navigasi",
    // "Show the \"Previous Page\" button"
    showPrevButton: "Tunjukkan butang sebelumnya (pengguna boleh kembali ke halaman seterusnya)",
    // "First page is a start page"
    firstPageIsStartPage: "Halaman pertama dalam tinjauan ialah halaman permulaan.",
    // "Show the \"Thank You\" page"
    showCompletePage: "Tunjukkan halaman lengkap pada hujung (HTML dilengkapkan)",
    // "Auto-advance to the next page"
    autoAdvanceEnabled: "Selepas menjawab semua soalan, pergi ke halaman seterusnya secara automatik",
    // [Auto-translated] "Complete the survey automatically"
    autoAdvanceAllowComplete: "Lengkapkan tinjauan secara automatik",
    // "Show the progress bar"
    showProgressBar: "Tunjukkan bar perkembangan",
    // [Auto-translated] "Progress bar alignment"
    progressBarLocation: "Penjajaran bar kemajuan",
    // "Question title alignment"
    questionTitleLocation: "Lokasi tajuk soalan",
    // "Question title width"
    questionTitleWidth: "Lebar tajuk soalan",
    // "Required symbol(s)"
    requiredMark: "Soalan memerlukan simbol",
    // "Question title template, default is: '{no}. {require} {title}'"
    questionTitleTemplate: "Templat tajuk soalan, lalai ialah: '{tidak}. {perlukan} {tajuk}'",
    // "Error message alignment"
    questionErrorLocation: "Lokasi ralat soalan",
    // "Focus first question on a new page"
    autoFocusFirstQuestion: "Fokus soalan pertama pada perubahan halaman",
    // [Auto-translated] "Enable choice shortcuts"
    choiceShortcutsEnabled: "Aktifkan pintasan pilihan",
    // [Auto-translated] "Show formatting toolbar"
    toolbarVisibility: "Tunjukkan bar alat pemformatan",
    // [Auto-translated] "Show keyboard hints"
    showKeyboardHints: "Tunjukkan petunjuk papan kekunci",
    // "Question order"
    questionOrder: "Susunan elemen pada halaman",
    // "Time limit to complete the survey"
    timeLimit: "Masa maksimum untuk menyelesaikan tinjauan",
    // "Time limit to complete one page"
    timeLimitPerPage: "Masa maksimum untuk menyelesaikan halaman dalam tinjauan",
    // [Auto-translated] "Use a timer"
    showTimer: "Gunakan pemasa",
    // "Timer alignment"
    timerLocation: "Tunjukkan panel pemasa",
    // "Timer mode"
    timerInfoMode: "Tunjukkan mod panel pemasa",
    // "Enable entry addition"
    allowAddPanel: "Benarkan menambahkan panel",
    // "Enable entry removal"
    allowRemovePanel: "Benarkan alih keluar panel",
    // "\"Add Entry\" button text"
    addPanelText: "Menambahkan teks panel",
    // "\"Remove Entry\" button text"
    removePanelText: "Mengalih keluar teks panel",
    // "Show all elements on one page"
    isSinglePage: "Tunjukkan semua elemen pada satu halaman",
    // "HTML markup"
    html: "HTML",
    // [Auto-translated] "Answer"
    setValue: "Jawapan",
    // [Auto-translated] "Storage format"
    dataFormat: "Format storan",
    // [Auto-translated] "Enable row addition"
    allowAddRows: "Dayakan penambahan baris",
    // [Auto-translated] "Enable row removal"
    allowRemoveRows: "Dayakan penyingkiran baris",
    // [Auto-translated] "Enable row reordering"
    allowRowReorder: "Dayakan penyusunan semula baris",
    // [Auto-translated] "Does not apply if you specify the exact display area width or height."
    responsiveImageSizeHelp: "Tidak digunakan jika anda menentukan lebar atau ketinggian kawasan paparan yang tepat.",
    // [Auto-translated] "Minimum display area width"
    minImageWidth: "Lebar kawasan paparan minimum",
    // [Auto-translated] "Maximum display area width"
    maxImageWidth: "Lebar kawasan paparan maksimum",
    // [Auto-translated] "Minimum display area height"
    minImageHeight: "Ketinggian kawasan paparan minimum",
    // [Auto-translated] "Maximum display area height"
    maxImageHeight: "Ketinggian kawasan paparan maksimum",
    // "Minimum value"
    minValue: "Nilai minimum",
    // "Maximum value"
    maxValue: "Nilai maksimum",
    // [Auto-translated] "Case insensitive"
    caseInsensitive: "Tidak sensitif huruf besar",
    // "Minimum length (in characters)"
    minLength: "Panjang minimum",
    // "Allow digits"
    allowDigits: "Benarkan digit",
    // "Minimum count"
    minCount: "Bilangan minimum",
    // "Maximum count"
    maxCount: "Bilangan maksimum",
    // "Regular expression"
    regex: "Ekspresi biasa",
    surveyvalidator: {
      // [Auto-translated] "Notification message for invalid input"
      text: "Mesej pemberitahuan untuk input tidak sah",
      // [Auto-translated] "Valid when"
      expression: "Sah apabila",
      // [Auto-translated] "Notification type"
      notificationType: "Jenis pemberitahuan",
      // [Auto-translated] "Maximum length (in characters)"
      maxLength: "Panjang maksimum (dalam aksara)"
    },
    // "Total row header"
    totalText: "Jumlah teks",
    // "Aggregation method"
    totalType: "Jumlah jenis",
    // "Total value expression"
    totalExpression: "Jumlah ekspresi",
    // "Total value display format"
    totalDisplayStyle: "Jumlah gaya paparan",
    // "Currency"
    totalCurrency: "Jumlah mata wang",
    // "Formatted string"
    totalFormat: "Jumlah format",
    // [Auto-translated] "Survey logo"
    logo: "Logo tinjauan",
    // [Auto-translated] "Survey layout"
    questionsOnPageMode: "Susun atur tinjauan",
    // [Auto-translated] "Restrict answer length"
    maxTextLength: "Hadkan panjang jawapan",
    // [Auto-translated] "Restrict comment length"
    maxCommentLength: "Hadkan panjang komen",
    // [Auto-translated] "Comment area height (in lines)"
    commentAreaRows: "Komen ketinggian kawasan (dalam garisan)",
    // [Auto-translated] "Auto-expand text areas"
    autoGrowComment: "Kembangkan kawasan teks secara automatik",
    // [Auto-translated] "Allow users to resize text areas"
    allowResizeComment: "Benarkan pengguna mensaiz semula kawasan teks",
    // "Update input field values"
    textUpdateMode: "Mengemas kini nilai soalan teks",
    // [Auto-translated] "Input mask type"
    maskType: "Input jenis topeng",
    // [Auto-translated] "Set focus on the first invalid answer"
    autoFocusFirstError: "Mengesetkan fokus pada jawapan tidak sah yang pertama",
    // [Auto-translated] "Run validation"
    checkErrorsMode: "Jalankan pengesahihan",
    // [Auto-translated] "Validate empty fields on lost focus"
    validateVisitedEmptyFields: "Sahkan medan kosong pada fokus yang hilang",
    // [Auto-translated] "Redirect to an external link after submission"
    navigateToUrl: "Lencongkan ke pautan luaran selepas penyerahan",
    // [Auto-translated] "Dynamic external link"
    navigateToUrlOnCondition: "Pautan luaran dinamik",
    // [Auto-translated] "Markup to show if the user already filled out this survey"
    completedBeforeHtml: "Penanda untuk menunjukkan sama ada pengguna telah mengisi tinjauan ini",
    // [Auto-translated] "\"Thank You\" page markup"
    completedHtml: "Penanda halaman \"Terima kasih\"",
    // [Auto-translated] "Dynamic \"Thank You\" page markup"
    completedHtmlOnCondition: "Penanda halaman \"Terima kasih\" dinamik",
    // [Auto-translated] "Markup to show while survey model is loading"
    loadingHtml: "Penanda untuk ditunjukkan semasa model tinjauan sedang dimuatkan",
    // [Auto-translated] "Comment area text"
    commentText: "Teks kawasan komen",
    // [Auto-translated] "Autocomplete type"
    autocomplete: "Jenis autolengkap",
    // "Label for \"True\""
    labelTrue: "Label \"Benar\"",
    // "Label for \"False\""
    labelFalse: "Label \"Palsu\"",
    // "Show the Clear button"
    allowClear: "Tunjukkan kapsyen pilihan",
    // [Auto-translated] "Search mode"
    searchMode: "Mod carian",
    // [Auto-translated] "Display format"
    displayStyle: "Format paparan",
    // [Auto-translated] "Formatted string"
    format: "Rentetan yang diformatkan",
    // [Auto-translated] "Maximum fractional digits"
    maximumFractionDigits: "Nombor pecahan maksimum",
    // [Auto-translated] "Minimum fractional digits"
    minimumFractionDigits: "Digit pecahan minimum",
    // [Auto-translated] "Display grouping separators"
    useGrouping: "Paparkan pemisah perkumpulan",
    // [Auto-translated] "Enable multiple file upload"
    allowMultiple: "Dayakan muat naik berbilang fail",
    // [Auto-translated] "Preview uploaded images"
    allowImagesPreview: "Pratonton imej yang dimuat naik",
    // [Auto-translated] "Accepted file categories"
    acceptedCategories: "Kategori fail yang diterima",
    // [Auto-translated] "Additional file extensions"
    acceptedTypes: "Sambungan fail tambahan",
    // [Auto-translated] "Wait for upload to complete"
    waitForUpload: "Tunggu muat naik selesai",
    // [Auto-translated] "Row details alignment"
    detailPanelMode: "Penjajaran butiran baris",
    // [Auto-translated] "Minimum number of rows"
    minRowCount: "Bilangan baris minimum",
    // [Auto-translated] "Maximum number of rows"
    maxRowCount: "Bilangan maksimum baris",
    // [Auto-translated] "Row count expression"
    rowCountExpression: "Ungkapan kiraan baris",
    // "Confirm row removal"
    confirmDelete: "Sahkan pemadaman baris",
    // [Auto-translated] "Confirmation message"
    confirmDeleteText: "Mesej pengesahan",
    // [Auto-translated] "Initial number of entries"
    panelCount: "Bilangan awal penyertaan",
    // [Auto-translated] "Minimum number of entries"
    minPanelCount: "Bilangan penyertaan minimum",
    // [Auto-translated] "Maximum number of entries"
    maxPanelCount: "Bilangan maksimum penyertaan",
    // [Auto-translated] "Entry count expression"
    panelCountExpression: "Ungkapan kiraan entri",
    // [Auto-translated] "Initial entry state"
    panelsState: "Keadaan kemasukan awal",
    // [Auto-translated] "\"Previous Entry\" button text"
    prevPanelText: "Teks butang \"Entri Sebelumnya\"",
    // [Auto-translated] "\"Next Entry\" button text"
    nextPanelText: "Teks butang \"Entri Seterusnya\"",
    // [Auto-translated] "\"Remove Entry\" button alignment"
    removePanelButtonLocation: "Penjajaran butang \"Alih Keluar Penyertaan\"",
    // [Auto-translated] "Hide the question if it has no rows"
    hideIfRowsEmpty: "Sembunyikan soalan jika ia tidak mempunyai baris",
    // [Auto-translated] "Hide columns if there are no rows"
    hideColumnsIfEmpty: "Menyembunyikan lajur jika tiada baris",
    // [Auto-translated] "Custom rating values"
    rateValues: "Nilai penilaian tersuai",
    // [Auto-translated] "Rating count"
    rateCount: "Kiraan penilaian",
    // [Auto-translated] "Rating configuration"
    autoGenerate: "Konfigurasi penarafan",
    slider: {
      // [Auto-translated] "Min value"
      min: "Nilai minimum",
      // [Auto-translated] "Max value"
      max: "Nilai maksimum",
      // [Auto-translated] "Step value"
      step: "Nilai langkah",
      // [Auto-translated] "Show scale labels"
      showLabels: "Tunjukkan label skala",
      // [Auto-translated] "Show tooltips"
      tooltipVisibility: "Tunjukkan petua alat",
      // [Auto-translated] "Allow thumb crossing"
      allowSwap: "Benarkan lintasan ibu jari",
      // [Auto-translated] "Number of auto-generated labels"
      labelCount: "Bilangan label yang dijana secara automatik",
      // [Auto-translated] "Min value expression"
      minValueExpression: "Ungkapan nilai min",
      // [Auto-translated] "Max value expression"
      maxValueExpression: "Ungkapan nilai maksimum",
      // [Auto-translated] "Scale labels configuration"
      autoGenerate: "Konfigurasi label skala",
      // [Auto-translated] "Slider type"
      sliderType: "Jenis gelangsar",
      // [Auto-translated] "Min range length"
      minRangeLength: "Panjang julat minimum",
      // [Auto-translated] "Max range length"
      maxRangeLength: "Panjang julat maksimum",
      // [Auto-translated] "Custom labels"
      customLabels: "Label tersuai",
      // [Auto-translated] "Label format"
      labelFormat: "Format label",
      // [Auto-translated] "Tooltip format"
      tooltipFormat: "Format petua alat"
    },
    imagemap: {
      // [Auto-translated] "Image URL"
      imageLink: "URL Imej",
      // [Auto-translated] "Areas"
      areas: "Kawasan",
      // [Auto-translated] "Allow multiple selections"
      multiSelect: "Benarkan berbilang pilihan",
      // [Auto-translated] "Value property name"
      valuePropertyName: "Nama harta nilai",
      // [Auto-translated] "Shape"
      shape: "Bentuk",
      // [Auto-translated] "Idle fill color"
      idleFillColor: "Warna isian terbiar",
      // [Auto-translated] "Idle stroke color"
      idleStrokeColor: "Warna strok terbiar",
      // [Auto-translated] "Idle stroke width"
      idleStrokeWidth: "Lebar strok terbiar",
      // [Auto-translated] "Hover fill color"
      hoverFillColor: "Warna isian tuding",
      // [Auto-translated] "Hover stroke color"
      hoverStrokeColor: "Warna strok tuding",
      // [Auto-translated] "Hover stroke width"
      hoverStrokeWidth: "Lebar strok hover",
      // [Auto-translated] "Selected fill color"
      selectedFillColor: "Warna isian yang dipilih",
      // [Auto-translated] "Selected stroke color"
      selectedStrokeColor: "Warna strok terpilih",
      // [Auto-translated] "Selected stroke width"
      selectedStrokeWidth: "Lebar strok yang dipilih",
      // [Auto-translated] "Maximum selected areas"
      maxSelectedAreas: "Kawasan maksimum yang dipilih",
      // [Auto-translated] "Minimum selected areas"
      minSelectedAreas: "Kawasan terpilih minimum"
    },
    imagemaparea: {
      // [Auto-translated] "Value"
      value: "Nilai",
      // [Auto-translated] "Shape"
      shape: "Bentuk",
      // [Auto-translated] "Coordinates"
      coords: "Koordinat",
      // [Auto-translated] "Idle fill color"
      idleFillColor: "Warna isian terbiar",
      // [Auto-translated] "Idle stroke color"
      idleStrokeColor: "Warna strok terbiar",
      // [Auto-translated] "Idle stroke width"
      idleStrokeWidth: "Lebar strok terbiar",
      // [Auto-translated] "Hover fill color"
      hoverFillColor: "Warna isian tuding",
      // [Auto-translated] "Hover stroke color"
      hoverStrokeColor: "Warna strok tuding",
      // [Auto-translated] "Hover stroke width"
      hoverStrokeWidth: "Lebar strok hover",
      // [Auto-translated] "Selected fill color"
      selectedFillColor: "Warna isian yang dipilih",
      // [Auto-translated] "Selected stroke color"
      selectedStrokeColor: "Warna strok terpilih",
      // [Auto-translated] "Selected stroke width"
      selectedStrokeWidth: "Lebar strok yang dipilih"
    },
    file: {
      // [Auto-translated] "Image height"
      imageHeight: "Ketinggian imej",
      // [Auto-translated] "Image width"
      imageWidth: "Lebar imej",
      // [Auto-translated] "Confirm file deletion"
      confirmDelete: "Sahkan pemadaman fail"
    },
    // [Auto-translated] "Hide the question if it has no choices"
    hideIfChoicesEmpty: "Sembunyikan soalan jika ia tidak mempunyai pilihan",
    // "Minimum width"
    minWidth: "Lebar minimum (dalam nilai diterima CSS)",
    // "Maximum width"
    maxWidth: "Lebar maksimum (dalam nilai diterima CSS)",
    // "Width"
    width: "Lebar (dalam nilai diterima CSS)",
    // [Auto-translated] "Show column headers"
    showHeader: "Tunjukkan pengepala lajur",
    // [Auto-translated] "Show horizontal scrollbar"
    horizontalScroll: "Menunjukkan bar skrol mendatar",
    // [Auto-translated] "Minimum column width"
    columnMinWidth: "Lebar lajur minimum",
    // [Auto-translated] "Row header width"
    rowTitleWidth: "Lebar pengepala baris",
    // "Value to store when \"True\" is selected"
    valueTrue: "Nilai \"Benar\"",
    // "Value to store when \"False\" is selected"
    valueFalse: "Nilai \"Palsu\"",
    // "\"Value is below minimum\" error message"
    minErrorText: "Mesej ralat \"Nilai adalah di bawah minimum\"",
    // "\"Value exceeds maximum\" error message"
    maxErrorText: "Mesej ralat \"Nilai melebihi maksimum\"",
    // [Auto-translated] "\"Value does not match step size\" error message"
    stepErrorText: "Mesej ralat \"Nilai tidak sepadan dengan saiz langkah\"",
    // "\"Empty comment\" error message"
    otherErrorText: "Mesej ralat \"komen kosong\"",
    // "Error message for duplicate responses"
    keyDuplicationError: "Mesej ralat \"Nilai kunci bukan unik\"",
    // [Auto-translated] "Minimum choices to select"
    minSelectedChoices: "Pilihan minimum untuk dipilih",
    // [Auto-translated] "Maximum choices to select"
    maxSelectedChoices: "Pilihan maksimum untuk dipilih",
    // [Auto-translated] "Logo width"
    logoWidth: "Lebar logo",
    // [Auto-translated] "Logo height"
    logoHeight: "Ketinggian logo",
    // "Read-only"
    readOnly: "Baca sahaja",
    // [Auto-translated] "Read-only mode"
    readOnlyMode: "Mod baca sahaja",
    // [Auto-translated] "Disable the read-only mode if"
    enableIf: "Lumpuhkan mod baca sahaja jika",
    // "\"No rows\" message"
    noRowsText: "Mesej \"Tiada baris\"",
    // [Auto-translated] "Separate special choices"
    separateSpecialChoices: "Pilihan khas yang berasingan",
    // [Auto-translated] "Copy choices from the following question"
    choicesFromQuestion: "Salin pilihan daripada soalan berikut",
    // [Auto-translated] "Which choice options to copy"
    choicesFromQuestionMode: "Pilihan pilihan mana yang hendak disalin",
    // [Auto-translated] "Use values from the following matrix column or panel question as choice IDs"
    choiceValuesFromQuestion: "Gunakan nilai daripada lajur matriks atau soalan panel berikut sebagai ID pilihan",
    // [Auto-translated] "Use values from the following matrix column or panel question as choice texts"
    choiceTextsFromQuestion: "Gunakan nilai daripada lajur matriks atau soalan panel berikut sebagai teks pilihan",
    // [Auto-translated] "Display page titles in the progress bar"
    progressBarShowPageTitles: "Paparkan tajuk halaman dalam bar kemajuan",
    // [Auto-translated] "Display navigation text in the progress bar"
    progressBarShowNavigationText: "Paparkan teks navigasi dalam bar kemajuan",
    // [Auto-translated] "Navigation text alignment"
    progressBarNavigationTextLocation: "Penjajaran teks navigasi",
    // [Auto-translated] "Display page numbers in the progress bar"
    progressBarShowPageNumbers: "Paparkan nombor halaman dalam bar kemajuan",
    // [Auto-translated] "Add a comment box"
    showCommentArea: "Tambah kotak komen",
    // [Auto-translated] "Placeholder text for the comment box"
    commentPlaceholder: "Teks ruang letak untuk kotak komen",
    // [Auto-translated] "Show the labels as extreme values"
    displayRateDescriptionsAsExtremeItems: "Tunjukkan label sebagai nilai yang melampau",
    // [Auto-translated] "Row order"
    rowOrder: "Tertib baris",
    // [Auto-translated] "Nested column count"
    columnColCount: "Kiraan lajur tersarang",
    // [Auto-translated] "Correct Answer"
    correctAnswer: "Jawapan yang betul",
    // [Auto-translated] "Default Values"
    defaultPanelValue: "Nilai Lalai",
    // [Auto-translated] "Cell Texts"
    cells: "Teks sel",
    // [Auto-translated] "Select a file or paste a file link..."
    fileInputPlaceholder: "Pilih fail atau tampal pautan fail...",
    // "Prevent duplicate responses in the following column"
    keyName: "Lajur utama",
    itemvalue: {
      // [Auto-translated] "Make the option visible if"
      visibleIf: "Jadikan opsyen kelihatan jika",
      // [Auto-translated] "Make the option selectable if"
      enableIf: "Jadikan opsyen boleh dipilih jika"
    },
    "itemvalue@rows": {
      // [Auto-translated] "Make the row visible if"
      visibleIf: "Jadikan baris kelihatan jika",
      // [Auto-translated] "Make the row editable if"
      enableIf: "Jadikan baris boleh diedit jika"
    },
    imageitemvalue: {
      // "Alt text"
      text: "Teks alt"
    },
    // "Logo alignment"
    logoPosition: "Kedudukan logo",
    // [Auto-translated] "Preview mode"
    previewMode: "Mod pratonton",
    // [Auto-translated] "Enable grid layout"
    gridLayoutEnabled: "Dayakan susun atur grid",
    // [Auto-translated] "Grid columns"
    gridLayoutColumns: "Lajur grid",
    // [Auto-translated] "Mask settings"
    maskSettings: "Tetapan topeng",
    // [Auto-translated] "Row details error message alignment"
    detailErrorLocation: "Penjajaran mesej ralat butiran baris",
    // Creator tabs
    tabs: {
      // "General"
      general: "Umum",
      // "HTML Editor"
      html: "Editor HTML",
      // "Columns"
      columns: "Lajur",
      // "Rows"
      rows: "Baris",
      // [Auto-translated] "Entries"
      entries: "Penyertaan",
      // "Choice Options"
      choices: "Pilihan",
      // "Items"
      items: "Item",
      // "Visible If"
      visibleIf: "Boleh Dilihat Jika",
      // "Editable If"
      enableIf: "Dayakan Jika",
      // "Required If"
      requiredIf: "Diperlukan Jika",
      // "Rating Values"
      rateValues: "Nilai Kadar",
      // [Auto-translated] "Slider Settings"
      sliderSettings: "Tetapan Gelangsar",
      // [Auto-translated] "Filter Settings"
      filterSettings: "Tetapan Penapis",
      // [Auto-translated] "Filter Presets"
      filterPresets: "Pratetap Penapis",
      // "Choices from a Web Service"
      choicesByUrl: "Pilihan daripada Web",
      // "Numbering"
      numbering: "Nombor",
      // "Validators"
      validators: "Pengesah",
      // "Navigation"
      navigation: "Navigasi",
      // "Question Settings"
      question: "Soalan",
      // "Pages"
      pages: "Halaman",
      // [Auto-translated] "Regional Formats"
      regionalFormat: "Format Serantau",
      // "Quiz Mode"
      timer: "Pemasa/Kuiz",
      // "Calculated Values"
      calculatedValues: "Nilai Dikira",
      // "Triggers"
      triggers: "Pencetus",
      // "Title template"
      templateTitle: "Tajuk templat",
      // "Totals"
      totals: "Jumlah",
      // "Conditions"
      logic: "Logik",
      // [Auto-translated] "Input Mask Settings"
      mask: "Seting Topeng Input",
      layout: {
        // [Auto-translated] "Panel Layout"
        panel: "Susun atur panel",
        // [Auto-translated] "Layout"
        question: "Susun atur",
        // [Auto-translated] "Layout"
        base: "Susun atur"
      },
      // [Auto-translated] "Data"
      data: "Data",
      // "Validation"
      validation: "Pengesahan",
      // "Individual Cell Texts"
      cells: "Sel",
      // "\"Thank You\" Page"
      showOnCompleted: "Tunjukkan pada Dilengkapkan",
      // "Logo in the Survey Header"
      logo: "Logo dalam Tajuk Tinjauan",
      // [Auto-translated] "Expression"
      expression: "Ungkapan",
      // [Auto-translated] "Question Settings"
      questionSettings: "Seting Soalan",
      // "Header"
      header: "Pengepala",
      // "Background"
      background: "Latar belakang",
      // "Appearance"
      appearance: "Penampilan",
      // [Auto-translated] "Accent colors"
      accentColors: "Warna aksen",
      // [Auto-translated] "Surface background"
      surfaceBackground: "Latar belakang permukaan",
      // [Auto-translated] "Scaling"
      scaling: "Penskalaan",
      // "Others"
      others: "Lain-lain"
    },
    // "Items"
    items: "[ Item: {0} ]",
    // [Auto-translated] "Make choices visible if"
    choicesVisibleIf: "Jadikan pilihan kelihatan jika",
    // [Auto-translated] "Make choices selectable if"
    choicesEnableIf: "Buat pilihan boleh dipilih jika",
    // [Auto-translated] "Increase the inner indent"
    innerIndent: "Tingkatkan lekukan dalam",
    // [Auto-translated] "Use answers from the last entry as default"
    copyDefaultValueFromLastEntry: "Gunakan jawapan daripada entri terakhir sebagai lalai",
    // [Auto-translated] "Type expression here..."
    emptyExpressionPlaceHolder: "Taip ungkapan di sini...",
    // [Auto-translated] "Clear hidden question values"
    clearIfInvisible: "Jelas nilai soalan tersembunyi",
    // [Auto-translated] "Store values in the following property"
    valuePropertyName: "Simpan nilai dalam sifat berikut",
    // [Auto-translated] "Enable search-as-you-type"
    searchEnabled: "Dayakan carian semasa anda menaip",
    // [Auto-translated] "Hide selected items"
    hideSelectedItems: "Menyembunyikan item terpilih",
    // [Auto-translated] "Collapse the dropdown upon selection"
    closeOnSelect: "Runtuhkan juntai bawah semasa pemilihan",
    // [Auto-translated] "Vertical alignment within cells"
    verticalAlign: "Penjajaran menegak dalam sel",
    // [Auto-translated] "Alternate row colors"
    alternateRows: "Warna baris alternatif",
    // [Auto-translated] "Make columns visible if"
    columnsVisibleIf: "Jadikan lajur kelihatan jika",
    // [Auto-translated] "Make rows visible if"
    rowsVisibleIf: "Jadikan baris kelihatan jika",
    // [Auto-translated] "Placeholder text for the comment box"
    otherPlaceholder: "Teks ruang letak untuk kotak komen",
    // [Auto-translated] "Placeholder text for Local file"
    filePlaceholder: "Teks ruang letak untuk fail Tempatan",
    // [Auto-translated] "Placeholder text for Camera"
    photoPlaceholder: "Teks ruang letak untuk Kamera",
    // [Auto-translated] "Placeholder text for Local file or Camera"
    fileOrPhotoPlaceholder: "Teks ruang letak untuk fail Tempatan atau Kamera",
    // [Auto-translated] "Rating icon"
    rateType: "Ikon penilaian",
    // [Auto-translated] "Ex.: https://api.example.com/books"
    url_placeholder: "Ex.: https://api.example.com/books",
    // [Auto-translated] "Ex.: categories.fiction"
    path_placeholder: "Ex.: categories.fiction",
    // [Auto-translated] "Ex.: a)"
    questionStartIndex_placeholder: "Ex.: a)",
    // [Auto-translated] "Ex.: 6in"
    width_placeholder: "Ex.: 6in",
    // [Auto-translated] "Ex.: 600px"
    minWidth_placeholder: "Ex.: 600px",
    // [Auto-translated] "Ex.: 50%"
    maxWidth_placeholder: "Ex.: 50%",
    // "auto"
    imageHeight_placeholder: "Auto",
    // "auto"
    imageWidth_placeholder: "Auto",
    // [Auto-translated] "Ex.: 100px"
    itemTitleWidth_placeholder: "Cth.: 100px",
    theme: {
      // [Auto-translated] "Theme"
      themeName: "Tema",
      // [Auto-translated] "Question appearance"
      isPanelless: "Penampilan soalan",
      // [Auto-translated] "Background and corner radius"
      editorPanel: "Latar belakang dan jejari sudut",
      // [Auto-translated] "Background and corner radius"
      questionPanel: "Latar belakang dan jejari sudut",
      // [Auto-translated] "Accent color"
      primaryColor: "Warna aksen",
      // [Auto-translated] "Panel and question box opacity"
      panelBackgroundTransparency: "Kelegapan panel dan kotak soalan",
      // [Auto-translated] "Input element opacity"
      questionBackgroundTransparency: "Kelegapan elemen input",
      // [Auto-translated] "Survey font size"
      fontSize: "Saiz fon tinjauan",
      // [Auto-translated] "Survey scale factor"
      scale: "Faktor skala tinjauan",
      // [Auto-translated] "Corner radius"
      cornerRadius: "Jejari penjuru",
      // [Auto-translated] "Advanced mode"
      advancedMode: "Mod lanjutan",
      // [Auto-translated] "Title font"
      pageTitle: "Fon tajuk",
      // [Auto-translated] "Description font"
      pageDescription: "Fon penerangan",
      // [Auto-translated] "Title font"
      questionTitle: "Fon tajuk",
      // [Auto-translated] "Description font"
      questionDescription: "Fon penerangan",
      // [Auto-translated] "Font"
      inputContent: "Fon",
      // [Auto-translated] "Opacity"
      backgroundOpacity: "Kelegapan", // Auto-generated string
      // [Auto-translated] "Survey font family"
      "--sjs2-typography-font-family-text": "Keluarga fon tinjauan",
      // [Auto-translated] "Background color"
      "--sjs2-color-utility-surface-survey": "Warna latar belakang",
      // [Auto-translated] "Accent background colors"
      "--sjs2-color-project-brand-600": "Warna latar belakang aksen",
      // [Auto-translated] "Accent foreground colors"
      "--sjs2-color-fg-brand-on-primary": "Warna latar depan aksen",
      // [Auto-translated] "Error message colors"
      "--sjs2-color-bg-alert-primary": "Warna mesej ralat",
      // [Auto-translated] "Shadow effects"
      "--sjs2-border-effect-surface-default": "Kesan bayang-bayang",
      // [Auto-translated] "Shadow effects"
      "--sjs2-border-effect-component-formbox-default": "Kesan bayang-bayang",
      // [Auto-translated] "Colors"
      "--sjs2-color-component-input-default-line": "Warna"
    },
    "header@header": {
      // [Auto-translated] "View"
      headerView: "Lihat",
      // [Auto-translated] "Logo alignment"
      logoPosition: "Penjajaran logo",
      // [Auto-translated] "Survey title font"
      surveyTitle: "Fon tajuk tinjauan",
      // [Auto-translated] "Survey description font"
      surveyDescription: "Fon perihalan tinjauan",
      // [Auto-translated] "Survey title font"
      headerTitle: "Fon tajuk tinjauan",
      // [Auto-translated] "Survey description font"
      headerDescription: "Fon perihalan tinjauan",
      // [Auto-translated] "Content area width"
      inheritWidthFrom: "Lebar kawasan kandungan",
      // [Auto-translated] "Text width"
      textAreaWidth: "Lebar teks",
      // [Auto-translated] "Background color"
      backgroundColorSwitch: "Warna latar belakang",
      // [Auto-translated] "Background image"
      backgroundImage: "Imej latar belakang",
      // [Auto-translated] "Opacity"
      backgroundImageOpacity: "Kelegapan",
      // [Auto-translated] "Overlap"
      overlapEnabled: "Bertindih",
      // [Auto-translated] "Logo alignment"
      logoPositionX: "Penjajaran logo",
      // [Auto-translated] "Survey title alignment"
      titlePositionX: "Penjajaran tajuk tinjauan",
      // [Auto-translated] "Survey description alignment"
      descriptionPositionX: "Penjajaran penerangan tinjauan"
    }
  },
  // Property values
  pv: {
    // [Auto-translated] "true"
    "true": "Benar",
    // [Auto-translated] "false"
    "false": "Palsu",
    // [Auto-translated] "Local file"
    file: "Fail tempatan",
    // [Auto-translated] "Camera"
    camera: "Kamera",
    // [Auto-translated] "Local file or Camera"
    "file-camera": "Fail atau Kamera tempatan",
    // "Inherit"
    inherit: "warisi",
    // "Inherit"
    default: "lalai",
    // "Initial"
    initial: "awal",
    // "Random"
    random: "rawak",
    // "Collapsed"
    collapsed: "kuncup",
    // "Expanded"
    expanded: "kembang",
    // "None"
    none: "tiada",
    // "Ascending"
    asc: "tertib menaik",
    // "Descending"
    desc: "menurun",
    // [Auto-translated] "Selected"
    selected: "Dipilih",
    // [Auto-translated] "Unselected"
    unselected: "Tidak dipilih",
    // [Auto-translated] "decimal"
    decimal: "Perpuluhan",
    // [Auto-translated] "currency"
    currency: "Mata wang",
    // [Auto-translated] "percent"
    percent: "Peratus",
    // "First panel is expanded"
    firstExpanded: "Pertama dikembangkan",
    // "Hide question numbers"
    off: "mati",
    // "List"
    list: "senarai",
    // [Auto-translated] "Carousel"
    carousel: "Carousel",
    // [Auto-translated] "Tabs"
    tab: "Tab",
    // "Horizontal"
    horizontal: "mendatar",
    // "Vertical"
    vertical: "menegak",
    // "Top"
    top: "atas",
    // "Bottom"
    bottom: "bawah",
    // "Top and bottom"
    topBottom: "atas dan bawah",
    // "Left"
    left: "baki",
    // [Auto-translated] "Right"
    right: "Kanan",
    // [Auto-translated] "Center"
    center: "Pusat",
    // [Auto-translated] "Left and right"
    leftRight: "Kiri dan kanan",
    // [Auto-translated] "Middle"
    middle: "Tengah",
    // [Auto-translated] "color"
    color: "Warna",
    // [Auto-translated] "date"
    date: "Tarikh",
    // [Auto-translated] "datetime"
    datetime: "masa tarikh",
    // [Auto-translated] "datetime-local"
    "datetime-local": "tarikh-tempatan",
    // [Auto-translated] "email"
    email: "E-mel",
    // [Auto-translated] "month"
    month: "Bulan",
    // [Auto-translated] "number"
    number: "Nombor",
    // [Auto-translated] "password"
    password: "Kata laluan",
    // [Auto-translated] "range"
    range: "Pelbagai",
    // [Auto-translated] "tel"
    tel: "Tel",
    // [Auto-translated] "text"
    text: "Teks",
    // [Auto-translated] "time"
    time: "Masa",
    // [Auto-translated] "url"
    url: "Url",
    // [Auto-translated] "week"
    week: "Minggu",
    // "Hidden"
    hidden: "tersembunyi",
    // [Auto-translated] "Contain"
    contain: "Mengandungi",
    // [Auto-translated] "Cover"
    cover: "Perlindungan",
    // [Auto-translated] "Fill"
    fill: "Mengisi",
    // [Auto-translated] "Next"
    next: "Seterusnya",
    // [Auto-translated] "Last"
    last: "Terakhir",
    // "Upon survey completion"
    onComplete: "Pada selesai",
    // "When question gets hidden"
    onHidden: "Pada tersembunyi",
    // [Auto-translated] "When question or its panel/page gets hidden"
    onHiddenContainer: "Apabila soalan atau panel/halamannya disembunyikan",
    clearInvisibleValues: {
      // [Auto-translated] "Never"
      none: "Tidak pernah"
    },
    clearIfInvisible: {
      // [Auto-translated] "Never"
      none: "Tidak pernah"
    },
    readOnlyMode: {
      // [Auto-translated] "Read-only"
      readonly: "Baca sahaja",
      // [Auto-translated] "View"
      view: "Lihat"
    },
    // [Auto-translated] "Radio buttons"
    radio: "Butang radio",
    inputType: {
      // [Auto-translated] "Color"
      color: "Warna",
      // [Auto-translated] "Date"
      date: "Tarikh",
      // [Auto-translated] "Date and Time"
      "datetime-local": "Tarikh dan Masa",
      // [Auto-translated] "Email"
      email: "E-mel",
      // [Auto-translated] "Month"
      month: "Bulan",
      // [Auto-translated] "Number"
      number: "Nombor",
      // [Auto-translated] "Password"
      password: "Kata laluan",
      // [Auto-translated] "Range"
      range: "Pelbagai",
      // [Auto-translated] "Phone Number"
      tel: "Nombor Telefon",
      // [Auto-translated] "Text"
      text: "Teks",
      // [Auto-translated] "Time"
      time: "Masa",
      // [Auto-translated] "URL"
      url: "URL",
      // [Auto-translated] "Week"
      week: "Minggu"
    },
    sliderType: {
      // [Auto-translated] "Single-Value"
      single: "Nilai Tunggal",
      // [Auto-translated] "Range"
      range: "Pelbagai"
    },
    tooltipVisibility: {
      // [Auto-translated] "Auto"
      auto: "Auto",
      // [Auto-translated] "Always"
      always: "Sentiasa",
      // [Auto-translated] "Never"
      never: "Tidak pernah"
    },
    notificationType: {
      // [Auto-translated] "Error"
      error: "Ralat",
      // [Auto-translated] "Warning"
      warning: "Amaran",
      // [Auto-translated] "Informational"
      info: "Bermaklumat"
    },
    cameraFacingMode: {
      // [Auto-translated] "Front"
      user: "Hadapan",
      // [Auto-translated] "Rear"
      environment: "Belakang"
    },
    acceptedCategories: {
      // [Auto-translated] "Images"
      image: "Imej",
      // [Auto-translated] "Videos"
      video: "Video",
      // [Auto-translated] "Audio"
      audio: "Audio",
      // [Auto-translated] "Documents"
      document: "Dokumen",
      // [Auto-translated] "Archives"
      archive: "Arkib",
      // [Auto-translated] "Custom"
      custom: "Tersuai"
    },
    autocomplete: {
      // [Auto-translated] "Full Name"
      name: "Nama Penuh",
      // [Auto-translated] "Prefix"
      "honorific-prefix": "Awalan",
      // [Auto-translated] "First Name"
      "given-name": "Nama Pertama",
      // [Auto-translated] "Middle Name"
      "additional-name": "Nama Tengah",
      // [Auto-translated] "Last Name"
      "family-name": "Nama keluarga",
      // [Auto-translated] "Suffix"
      "honorific-suffix": "Akhiran",
      // [Auto-translated] "Nickname"
      nickname: "Nama samaran",
      // [Auto-translated] "Job Title"
      "organization-title": "Tajuk pekerjaan",
      // [Auto-translated] "User Name"
      username: "Nama pengguna",
      // [Auto-translated] "New Password"
      "new-password": "Kata Laluan Baru",
      // [Auto-translated] "Current Password"
      "current-password": "Kata Laluan Semasa",
      // [Auto-translated] "Organization Name"
      organization: "Nama Organisasi",
      // [Auto-translated] "Full Street Address"
      "street-address": "Alamat Jalan Penuh",
      // [Auto-translated] "Address Line 1"
      "address-line1": "Baris Alamat 1",
      // [Auto-translated] "Address Line 2"
      "address-line2": "Baris Alamat 2",
      // [Auto-translated] "Address Line 3"
      "address-line3": "Baris Alamat 3",
      // [Auto-translated] "Level 4 Address"
      "address-level4": "Alamat Tahap 4",
      // [Auto-translated] "Level 3 Address"
      "address-level3": "Alamat Tahap 3",
      // [Auto-translated] "Level 2 Address"
      "address-level2": "Alamat Tahap 2",
      // [Auto-translated] "Level 1 Address"
      "address-level1": "Alamat Tahap 1",
      // [Auto-translated] "Country Code"
      country: "Kod Negara",
      // [Auto-translated] "Country Name"
      "country-name": "Nama Negara",
      // [Auto-translated] "Postal Code"
      "postal-code": "Poskod",
      // [Auto-translated] "Cardholder Name"
      "cc-name": "Nama Pemegang Kad",
      // [Auto-translated] "Cardholder First Name"
      "cc-given-name": "Nama Pertama Pemegang Kad",
      // [Auto-translated] "Cardholder Middle Name"
      "cc-additional-name": "Nama Tengah Pemegang Kad",
      // [Auto-translated] "Cardholder Last Name"
      "cc-family-name": "Nama Keluarga Pemegang Kad",
      // [Auto-translated] "Credit Card Number"
      "cc-number": "Nombor Kad Kredit",
      // [Auto-translated] "Expiration Date"
      "cc-exp": "Tarikh Tamat Tempoh",
      // [Auto-translated] "Expiration Month"
      "cc-exp-month": "Bulan Tamat Tempoh",
      // [Auto-translated] "Expiration Year"
      "cc-exp-year": "Tahun tamat tempoh",
      // [Auto-translated] "Card Security Code"
      "cc-csc": "Kod Keselamatan Kad",
      // [Auto-translated] "Credit Card Type"
      "cc-type": "Jenis Kad Kredit",
      // [Auto-translated] "Transaction Currency"
      "transaction-currency": "Mata Wang Transaksi",
      // [Auto-translated] "Transaction Amount"
      "transaction-amount": "Jumlah Transaksi",
      // [Auto-translated] "Preferred Language"
      language: "Bahasa Pilihan",
      // [Auto-translated] "Birthday"
      bday: "Birthday",
      // [Auto-translated] "Birthday Day"
      "bday-day": "Hari Lahir",
      // [Auto-translated] "Birthday Month"
      "bday-month": "Bulan Hari Lahir",
      // [Auto-translated] "Birthday Year"
      "bday-year": "Tahun Hari Lahir",
      // [Auto-translated] "Gender"
      sex: "Jantina",
      // [Auto-translated] "Website URL"
      url: "URL laman web",
      // [Auto-translated] "Profile Photo"
      photo: "Gambar Profil",
      // [Auto-translated] "Telephone Number"
      tel: "Nombor telefon",
      // [Auto-translated] "Country Code for Phone"
      "tel-country-code": "Kod Negara untuk Telefon",
      // [Auto-translated] "National Telephone Number"
      "tel-national": "Nombor Telefon Kebangsaan",
      // [Auto-translated] "Area Code"
      "tel-area-code": "Kod Kawasan",
      // [Auto-translated] "Local Phone Number"
      "tel-local": "Nombor Telefon Tempatan",
      // [Auto-translated] "Local Phone Prefix"
      "tel-local-prefix": "Awalan Telefon Tempatan",
      // [Auto-translated] "Local Phone Suffix"
      "tel-local-suffix": "Akhiran Telefon Tempatan",
      // [Auto-translated] "Phone Extension"
      "tel-extension": "Sambungan Telefon",
      // [Auto-translated] "Email Address"
      email: "Alamat Emel",
      // [Auto-translated] "Instant Messaging Protocol"
      impp: "Protokol Pemesejan Segera"
    },
    maskType: {
      // [Auto-translated] "None"
      none: "Tiada",
      // [Auto-translated] "Pattern"
      pattern: "Corak",
      // [Auto-translated] "Numeric"
      numeric: "Angka",
      // [Auto-translated] "Date and Time"
      datetime: "Tarikh dan Masa",
      // [Auto-translated] "Currency"
      currency: "Mata wang"
    },
    inputTextAlignment: {
      // [Auto-translated] "Auto"
      auto: "Auto",
      // [Auto-translated] "Left"
      left: "Kiri",
      // [Auto-translated] "Right"
      right: "Kanan"
    },
    // "All"
    all: "semua",
    // "Page"
    page: "halaman",
    // "Survey"
    survey: "tinjauan",
    // "When switching to the next page"
    onNextPage: "Pada halaman berikutnya",
    // "After an answer is changed"
    onValueChanged: "Pada nilai berubah",
    questionsOnPageMode: {
      // [Auto-translated] "Original structure"
      standard: "Struktur asal",
      // [Auto-translated] "Show all questions on one page"
      singlePage: "Tunjukkan semua soalan pada satu halaman",
      // [Auto-translated] "Show single question per page"
      questionPerPage: "Menunjukkan soalan tunggal bagi setiap halaman",
      // [Auto-translated] "Show single input field per page"
      inputPerPage: "Tunjukkan medan input tunggal setiap halaman"
    },
    // [Auto-translated] "Show all questions"
    allQuestions: "Tunjukkan semua soalan",
    // [Auto-translated] "Show answered questions only"
    answeredQuestions: "Tunjukkan soalan yang dijawab sahaja",
    // "Completed pages"
    pages: "halaman",
    // "Answered questions"
    questions: "soalan",
    // "Answered required questions"
    requiredQuestions: "soalan diperlukan",
    // "Valid answers"
    correctQuestions: "soalan betul",
    // "Completed pages (button UI)"
    buttons: "butang",
    // "Under the input field"
    underInput: "input di bawah",
    // "Under the question title"
    underTitle: "tajuk di bawah",
    // [Auto-translated] "On lost focus"
    onBlur: "Mengenai kehilangan fokus",
    // [Auto-translated] "While typing"
    onTyping: "Semasa menaip",
    // [Auto-translated] "Under the row"
    underRow: "Di bawah baris",
    // [Auto-translated] "Under the row, display one section only"
    underRowSingle: "Di bawah baris, paparkan satu bahagian sahaja",
    // [Auto-translated] "Auto"
    auto: "Auto",
    // [Auto-translated] "Always"
    always: "Sentiasa",
    timerInfoMode: {
      // "Both"
      combined: "Kedua-duanya"
    },
    addRowButtonLocation: {
      // [Auto-translated] "Based on matrix layout"
      default: "Berdasarkan susun atur matriks"
    },
    panelsState: {
      // [Auto-translated] "Locked"
      default: "Dikunci",
      // [Auto-translated] "Collapse all"
      collapsed: "Runtuhkan semua",
      // [Auto-translated] "Expand all"
      expanded: "Kembangkan semua",
      // [Auto-translated] "First expanded"
      firstExpanded: "Mula-mula diperluaskan"
    },
    widthMode: {
      // [Auto-translated] "Static"
      static: "Statik",
      // [Auto-translated] "Responsive"
      responsive: "Responsif"
    },
    contentMode: {
      // [Auto-translated] "Image"
      image: "Imej",
      // [Auto-translated] "Video"
      video: "Video",
      // [Auto-translated] "YouTube"
      youtube: "Youtube"
    },
    displayMode: {
      // [Auto-translated] "Buttons"
      buttons: "Butang",
      // [Auto-translated] "Dropdown"
      dropdown: "Dropdown",
      // [Auto-translated] "Segmented toggle"
      segmented: "Togol bersegmen",
      // [Auto-translated] "Radio buttons"
      radio: "Butang radio",
      // [Auto-translated] "Checkbox"
      checkbox: "Kotak semak",
      // [Auto-translated] "Switch"
      switch: "Tukar",
      // [Auto-translated] "Custom"
      custom: "Tersuai"
    },
    rateColorMode: {
      // [Auto-translated] "Default"
      default: "Lalai",
      // [Auto-translated] "Scale"
      scale: "Skala"
    },
    scaleColorMode: {
      // [Auto-translated] "Monochrome"
      monochrome: "Monokrom",
      // [Auto-translated] "Colored"
      colored: "Berwarna"
    },
    autoGenerate: {
      // [Auto-translated] "Auto-generate"
      "true": "Jana secara automatik",
      // [Auto-translated] "Manual"
      "false": "Manual"
    },
    rateType: {
      // [Auto-translated] "Labels"
      labels: "Label",
      // [Auto-translated] "Stars"
      stars: "Bintang",
      // [Auto-translated] "Smileys"
      smileys: "Smileys"
    },
    state: {
      // [Auto-translated] "Locked"
      default: "Dikunci"
    },
    showQuestionNumbers: {
      // [Auto-translated] "Auto-numbering"
      default: "Penomboran automatik",
      // [Auto-translated] "Auto-numbering"
      on: "Penomboran automatik",
      // [Auto-translated] "Reset on each page"
      onPage: "Mengeset semula pada setiap halaman",
      // [Auto-translated] "Reset on each panel"
      onpanel: "Tetapkan semula pada setiap panel",
      // [Auto-translated] "Recursive numbering"
      recursive: "Penomboran rekursif",
      // [Auto-translated] "No numbering"
      off: "Tiada penomboran"
    },
    descriptionLocation: {
      // [Auto-translated] "Under the question title"
      underTitle: "Di bawah tajuk soalan",
      // [Auto-translated] "Under the input field"
      underInput: "Di bawah medan input"
    },
    selectToRankAreasLayout: {
      // [Auto-translated] "Next to choices"
      horizontal: "Di sebelah pilihan",
      // [Auto-translated] "Above choices"
      vertical: "Pilihan di atas"
    },
    displayStyle: {
      // [Auto-translated] "Decimal"
      decimal: "Perpuluhan",
      // [Auto-translated] "Currency"
      currency: "Mata wang",
      // [Auto-translated] "Percentage"
      percent: "Peratusan",
      // [Auto-translated] "Date"
      date: "Tarikh"
    },
    totalDisplayStyle: {
      // [Auto-translated] "Decimal"
      decimal: "Perpuluhan",
      // [Auto-translated] "Currency"
      currency: "Mata wang",
      // [Auto-translated] "Percentage"
      percent: "Peratusan",
      // [Auto-translated] "Date"
      date: "Tarikh"
    },
    rowOrder: {
      // [Auto-translated] "Original"
      initial: "Asal"
    },
    questionOrder: {
      // [Auto-translated] "Original"
      initial: "Asal"
    },
    progressBarLocation: {
      // [Auto-translated] "Top"
      top: "Atas",
      // [Auto-translated] "Bottom"
      bottom: "Bawah",
      // [Auto-translated] "Top and bottom"
      topbottom: "Atas dan bawah",
      // [Auto-translated] "Above the header"
      aboveheader: "Di atas pengepala",
      // [Auto-translated] "Below the header"
      belowheader: "Di bawah pengepala",
      // [Auto-translated] "Hidden"
      off: "Tersembunyi"
    },
    progressBarNavigationTextLocation: {
      // [Auto-translated] "Inline"
      inline: "Sebaris"
    },
    // [Auto-translated] "Sum"
    sum: "Jumlah",
    // [Auto-translated] "Count"
    count: "Kiraan",
    // [Auto-translated] "Min"
    min: "Min",
    // [Auto-translated] "Max"
    max: "Max",
    // [Auto-translated] "Avg"
    avg: "Pur",
    searchMode: {
      // [Auto-translated] "Contains"
      contains: "Mengandungi",
      // [Auto-translated] "Starts with"
      startsWith: "Bermula dengan"
    },
    backgroundImageFit: {
      // [Auto-translated] "Auto"
      auto: "Auto",
      // [Auto-translated] "Cover"
      cover: "Perlindungan",
      // [Auto-translated] "Contain"
      contain: "Mengandungi",
      // [Auto-translated] "Stretch"
      fill: "Regangan",
      // [Auto-translated] "Tile"
      tile: "Jubin"
    },
    backgroundImageAttachment: {
      // [Auto-translated] "Fixed"
      fixed: "Tetap",
      // [Auto-translated] "Scroll"
      scroll: "Tatal"
    },
    headerView: {
      // [Auto-translated] "Basic"
      basic: "Asas",
      // [Auto-translated] "Advanced"
      advanced: "Lanjutan"
    },
    inheritWidthFrom: {
      // [Auto-translated] "Same as survey"
      survey: "Sama seperti tinjauan",
      // [Auto-translated] "Same as container"
      container: "Sama seperti bekas"
    },
    backgroundColorSwitch: {
      // [Auto-translated] "None"
      none: "Tiada",
      // [Auto-translated] "Accent color"
      accentColor: "Warna aksen",
      // [Auto-translated] "Custom"
      custom: "Tersuai"
    },
    colorPalette: {
      // [Auto-translated] "Light"
      light: "Cahaya",
      // [Auto-translated] "Dark"
      dark: "Gelap"
    },
    isPanelless: {
      // [Auto-translated] "Default"
      "false": "Lalai",
      // [Auto-translated] "Without Panels"
      "true": "Tanpa Panel"
    },
    progressBarInheritWidthFrom: {
      // [Auto-translated] "Same as survey"
      survey: "Sama seperti tinjauan",
      // [Auto-translated] "Same as container"
      container: "Sama seperti bekas"
    },
    toolbarVisibility: {
      // [Auto-translated] "Always"
      always: "Sentiasa",
      // [Auto-translated] "When the editor has focus"
      onFocus: "Apabila editor mempunyai fokus",
      // [Auto-translated] "When text is selected"
      onTextSelection: "Apabila teks dipilih",
      // [Auto-translated] "Never (keyboard shortcuts only)"
      never: "Tidak pernah (pintasan papan kekunci sahaja)"
    },
    showKeyboardHints: {
      // [Auto-translated] "Inherit"
      auto: "mewarisi",
      // [Auto-translated] "Hide"
      "false": "sembunyikan",
      // [Auto-translated] "Show"
      "true": "Tunjuk"
    }
  },
  // Regions of the "Regional Formats" category. Unlike survey languages, a region can be
  regionLocales: {
    // [Auto-translated] "Arabic"
    ar: "Bahasa Arab",
    // [Auto-translated] "Bulgarian"
    bg: "Bahasa Bulgaria",
    // [Auto-translated] "Catalan"
    ca: "Bahasa Catalonia",
    // [Auto-translated] "Czech"
    cs: "Bahasa Czech",
    // [Auto-translated] "Welsh"
    cy: "Bahasa Welsh",
    // [Auto-translated] "Danish"
    da: "Bahasa Denmark",
    // [Auto-translated] "German"
    de: "Bahasa Jerman",
    // [Auto-translated] "Greek"
    el: "Bahasa Yunani",
    // [Auto-translated] "English"
    en: "Bahasa Inggeris",
    // [Auto-translated] "English (Australia)"
    "en-AU": "Bahasa Inggeris (Australia)",
    // [Auto-translated] "English (Canada)"
    "en-CA": "Bahasa Inggeris (Kanada)",
    // [Auto-translated] "English (United Kingdom)"
    "en-GB": "Bahasa Inggeris (United Kingdom)",
    // [Auto-translated] "English (Ireland)"
    "en-IE": "Bahasa Inggeris (Ireland)",
    // [Auto-translated] "English (India)"
    "en-IN": "Bahasa Inggeris (India)",
    // [Auto-translated] "English (New Zealand)"
    "en-NZ": "Bahasa Inggeris (New Zealand)",
    // [Auto-translated] "English (South Africa)"
    "en-ZA": "Bahasa Inggeris (Afrika Selatan)",
    // [Auto-translated] "Spanish"
    es: "Bahasa Sepanyol",
    // [Auto-translated] "Estonian"
    et: "Bahasa Estonia",
    // [Auto-translated] "Basque"
    eu: "Bahasa Basque",
    // [Auto-translated] "Persian"
    fa: "Bahasa Parsi",
    // [Auto-translated] "Finnish"
    fi: "Bahasa Finland",
    // [Auto-translated] "Filipino"
    fil: "Bahasa Filipino",
    // [Auto-translated] "French"
    fr: "Bahasa Perancis",
    // [Auto-translated] "French (Canada)"
    "fr-CA": "Perancis (Kanada)",
    // [Auto-translated] "French (Switzerland)"
    "fr-CH": "Perancis (Switzerland)",
    // [Auto-translated] "Hebrew"
    he: "Bahasa Ibrani",
    // [Auto-translated] "Hindi"
    hi: "Bahasa Hindi",
    // [Auto-translated] "Croatian"
    hr: "Bahasa Croatia",
    // [Auto-translated] "Haitian Creole"
    ht: "Bahasa Kreol Haiti",
    // [Auto-translated] "Hungarian"
    hu: "Bahasa Hungary",
    // [Auto-translated] "Indonesian"
    id: "Bahasa Indonesia",
    // [Auto-translated] "Icelandic"
    is: "Bahasa Iceland",
    // [Auto-translated] "Italian"
    it: "Bahasa Itali",
    // [Auto-translated] "Japanese"
    ja: "Bahasa Jepun",
    // [Auto-translated] "Georgian"
    ka: "Bahasa Georgia",
    // [Auto-translated] "Kazakh"
    kk: "Bahasa Kazakh",
    // [Auto-translated] "Korean"
    ko: "Bahasa Korea",
    // [Auto-translated] "Lithuanian"
    lt: "Bahasa Lithuania",
    // [Auto-translated] "Latvian"
    lv: "Bahasa Latvia",
    // [Auto-translated] "Macedonian"
    mk: "Bahasa  Macedonia",
    // [Auto-translated] "Burmese"
    mm: "Burma",
    // [Auto-translated] "Malay"
    ms: "Bahasa Melayu",
    // [Auto-translated] "Dutch"
    nl: "Bahasa Belanda",
    // [Auto-translated] "Dutch (Belgium)"
    "nl-BE": "Belanda (Belgium)",
    // [Auto-translated] "Norwegian"
    no: "Bahasa Norway",
    // [Auto-translated] "Polish"
    pl: "Bahasa Poland",
    // [Auto-translated] "Portuguese"
    pt: "Bahasa Portugal",
    // [Auto-translated] "Portuguese (Brazil)"
    "pt-BR": "Portugis (Brazil)",
    // [Auto-translated] "Romanian"
    ro: "Bahasa Romania",
    // [Auto-translated] "Russian"
    ru: "Bahasa Rusia",
    // [Auto-translated] "Slovak"
    sk: "Bahasa Slovak",
    // [Auto-translated] "Slovenian"
    sl: "Bahasa Slovenia",
    // [Auto-translated] "Serbian"
    sr: "Bahasa Serbia",
    // [Auto-translated] "Swedish"
    sv: "Bahasa Sweden",
    // [Auto-translated] "Swahili"
    sw: "Swahili",
    // [Auto-translated] "Telugu"
    tel: "Bahasa Telugu",
    // [Auto-translated] "Tajik"
    tg: "Tajik",
    // [Auto-translated] "Thai"
    th: "Bahasa Thai",
    // [Auto-translated] "Turkish"
    tr: "Bahasa Turki",
    // [Auto-translated] "Ukrainian"
    uk: "Bahasa Ukraine",
    // [Auto-translated] "Urdu"
    ur: "Bahasa Urdu",
    // [Auto-translated] "Vietnamese"
    vi: "Bahasa Vietnam",
    // [Auto-translated] "Chinese"
    zh: "Bahasa Cina",
    // [Auto-translated] "Chinese (Simplified)"
    "zh-CN": "Cina (Dipermudahkan)",
    // [Auto-translated] "Chinese (Traditional)"
    "zh-TW": "Cina (Tradisional)"
  },
  // Operators
  op: {
    // "Empty"
    empty: "kosong",
    // "Not empty"
    notempty: "tidak kosong",
    // "Equals"
    equal: "sama dengan",
    // "Does not equal"
    notequal: "tidak sama dengan",
    // "Contains"
    contains: "mengandungi",
    // "Does not contain"
    notcontains: "tidak mengandungi",
    // "Any of"
    anyof: "sebarang",
    // [Auto-translated] "None of"
    noneof: "Tiada satu pun daripada",
    // "All of"
    allof: "semua",
    // "Greater than"
    greater: "lebih besar",
    // "Less than"
    less: "kurang",
    // "Greater than or equal to"
    greaterorequal: "lebih besar atau sama dengan",
    // "Less than or equal to"
    lessorequal: "kurang atau sama dengan",
    // [Auto-translated] "and"
    and: "Dan",
    // [Auto-translated] "or"
    or: "Atau"
  },
  // Preview (Survey)
  ts: {
    // "Select the page to test it"
    selectPage: "Pilih halaman untuk mengujinya:",
    // "Show invisible elements"
    showInvisibleElements: "Pilih elemen tersembunyi",
    // [Auto-translated] "Hide invisible elements"
    hideInvisibleElements: "Sembunyikan unsur tidak kelihatan",
    // [Auto-translated] "Previous"
    prevPage: "Sebelumnya",
    // [Auto-translated] "Next"
    nextPage: "Seterusnya"
  },
  validators: {
    // "Answer count"
    answercountvalidator: "kiraan jawapan",
    // "Email"
    emailvalidator: "e-mel",
    // "Expression"
    expressionvalidator: "ekspresi",
    // "Number"
    numericvalidator: "numerik",
    // "Regex"
    regexvalidator: "regex",
    // "Text"
    textvalidator: "teks"
  },
  triggers: {
    // "Complete survey"
    completetrigger: "lengkapkan tinjauan",
    // "Set answer"
    setvaluetrigger: "tetapkan nilai",
    // "Copy answer"
    copyvaluetrigger: "salin nilai",
    // "Skip to question"
    skiptrigger: "langkau kepada soalan",
    // "Run expression"
    runexpressiontrigger: "jalankan ekspresi",
    // "change visibility (deprecated)"
    visibletrigger: "ubah kebolehlihatan (tidak digunakan lagi)"
  },
  peplaceholder: {
    regionalformat: {
      // [Auto-translated] "Same as survey language"
      locale: "Sama seperti bahasa tinjauan"
    },
    patternmask: {
      // [Auto-translated] "Ex.: +1(999)-999-99-99"
      pattern: "Cth.: +1(999)-999-99-99"
    },
    datetimemask: {
      // [Auto-translated] "Ex.: mm/dd/yyyy HH:MM:ss"
      pattern: "Cth.: mm/dd/yyyy HH:MM:ss"
    },
    panelbase: {
      // [Auto-translated] "Ex.: 200px"
      questionTitleWidth: "Ex.: 200px"
    },
    panellayoutcolumn: {
      // "Ex.: 30%"
      effectiveWidth: "Cth.: 30%",
      // "Ex.: 200px"
      questionTitleWidth: "Cth.: 200px"
    }
  },
  pehelp: {
    panel: {
      // "A panel ID that is not visible to respondents."
      name: "ID panel yang tidak kelihatan kepada responden.",
      // [Auto-translated] "Type a panel subtitle."
      description: "Taipkan sari kata panel.",
      // "Use the magic wand icon to set a conditional rule that determines panel visibility."
      visibleIf: "Gunakan ikon tongkat ajaib untuk menetapkan peraturan bersyarat yang menentukan keterlihatan panel.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the panel."
      enableIf: "Gunakan ikon tongkat ajaib untuk menetapkan peraturan bersyarat yang melumpuhkan mod baca sahaja untuk panel.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "Gunakan ikon tongkat ajaib untuk menetapkan peraturan bersyarat yang menghalang penyerahan tinjauan melainkan sekurang-kurangnya satu soalan tersarang mempunyai jawapan.",
      // [Auto-translated] "Applies to all questions within this panel. When set to \"Hidden\", it also hides question descriptions. If you want to override this setting, define title alignment rules for individual questions. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default). "
      questionTitleLocation: "Terpakai kepada semua soalan dalam panel ini. Apabila ditetapkan kepada \"Tersembunyi\", ia juga menyembunyikan perihalan soalan. Jika anda mahu mengatasi tetapan ini, takrifkan peraturan penjajaran tajuk untuk soalan individu. Opsyen \"Warisi\" menggunakan tetapan peringkat halaman (jika ditetapkan) atau peringkat tinjauan (\"Atas\" secara lalai). ",
      // [Auto-translated] "Sets consistent width for question titles when they are aligned to the left of their question boxes. Accepts CSS values (px, %, in, pt, etc.)."
      questionTitleWidth: "Menetapkan lebar yang konsisten untuk tajuk soalan apabila ia dijajarkan di sebelah kiri kotak soalan mereka. Menerima nilai CSS (px, %, dalam, pt, dll.).",
      // "Sets the location of an error message in relation to all questions within the panel. The \"Inherit\" option applies the page-level (if set) or survey-level setting."
      questionErrorLocation: "Mengesetkan lokasi mesej ralat berhubung dengan semua soalan dalam panel. Opsyen \"Warisan\" menggunakan aras halaman (jika set) atau seting aras tinjauan.",
      // [Auto-translated] "Keeps the original order of questions or randomizes them. The \"Inherit\" option applies the page-level (if set) or survey-level setting."
      questionOrder: "Mengekalkan susunan asal soalan atau rawaknya. Opsyen \"Warisi\" menggunakan tetapan peringkat halaman (jika ditetapkan) atau peringkat tinjauan.",
      // "Repositions the panel to the end of a selected page."
      page: "Meletakkan semula panel di hujung halaman yang dipilih.",
      // [Auto-translated] "Adds space or margin between the panel content and the left border of the panel box."
      innerIndent: "Menambah ruang atau jidar antara kandungan panel dan sempadan kiri kotak panel.",
      // "Unselect to display the panel in one line with the previous question or panel. The setting doesn't apply if the panel is the first element in your form."
      startWithNewLine: "Nyahpilih untuk memaparkan panel dalam satu baris dengan soalan atau panel sebelumnya. Seting tidak digunakan jika panel ialah elemen pertama dalam borang anda.",
      // "Choose from: \"Expanded\" - the panel is displayed in full and can be collapsed; \"Collapsed\" - the panel displays only the title and description and can be expanded; \"Locked\" - the panel is displayed in full and cannot be collapsed."
      state: "Pilih daripada: \"Diperluaskan\" - panel dipaparkan sepenuhnya dan boleh runtuh; \"Runtuh\" - panel hanya memaparkan tajuk dan keterangan dan boleh diperluaskan; \"Dikunci\" - panel dipaparkan sepenuhnya dan tidak boleh runtuh.",
      // [Auto-translated] "Sets the width of the panel in proportion to other survey elements in the same line. Accepts CSS values (px, %, in, pt, etc.)."
      width: "Menetapkan lebar panel mengikut perkadaran dengan elemen tinjauan lain dalam baris yang sama. Menerima nilai CSS (px, %, dalam, pt, dll.).",
      // [Auto-translated] "Assigns numbers to questions nested within this panel."
      showQuestionNumbers: "Memberikan nombor kepada soalan yang bersarang dalam panel ini.",
      // [Auto-translated] "Specifies how many columns this panel spans within the grid layout."
      effectiveColSpan: "Menentukan bilangan lajur panel ini merangkumi dalam tataletak grid.",
      // [Auto-translated] "This table lets you configure each grid column within the panel. It automatically sets the width percentage for each column based on the maximum number of elements in a row. To customize the grid layout, manually adjust these values and define the title width for all questions in each column."
      gridLayoutColumns: "Jadual ini membolehkan anda mengkonfigurasi setiap lajur grid dalam panel. Ia secara automatik menetapkan peratusan lebar untuk setiap lajur berdasarkan bilangan maksimum elemen dalam baris. Untuk menyesuaikan tataletak grid, laraskan nilai ini secara manual dan takrifkan lebar tajuk untuk semua soalan dalam setiap lajur.",
      // [Auto-translated] "Specifies how questions inside this panel appear when they are read-only. \"Read-Only\" displays the questions with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the parent panel, page, or survey (\"Read-Only\" by default)."
      readOnlyMode: "Menentukan bagaimana soalan dalam panel ini muncul apabila ia hanya baca. \"Baca Hanya\" memaparkan soalan dengan kawalan input biasa mereka, tetapi dinyahaktifkan untuk penyuntingan. \"Lihat\" memaparkan jawapan sebagai teks atau elemen bukan interaktif lain. \"Warisan\" menggunakan mod yang ditetapkan untuk panel induk, halaman, atau tinjauan (\"Baca Hanya\" secara lalai)."
    },
    paneldynamic: {
      // "A panel ID that is not visible to respondents."
      name: "ID panel yang tidak kelihatan kepada responden.",
      // "Type a panel subtitle."
      description: "Taipkan sari kata panel.",
      // "Use the magic wand icon to set a conditional rule that determines panel visibility."
      visibleIf: "Gunakan ikon tongkat ajaib untuk menetapkan peraturan bersyarat yang menentukan keterlihatan panel.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the panel."
      enableIf: "Gunakan ikon tongkat ajaib untuk menetapkan peraturan bersyarat yang melumpuhkan mod baca sahaja untuk panel.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "Gunakan ikon tongkat ajaib untuk menetapkan peraturan bersyarat yang menghalang penyerahan tinjauan melainkan sekurang-kurangnya satu soalan tersarang mempunyai jawapan.",
      // "Applies to all questions within this dynamic panel. If you want to override this setting, define title alignment rules for individual questions. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default)."
      templateQuestionTitleLocation: "Digunakan untuk semua soalan dalam panel ini. Jika anda ingin mengubah seting ini, takrifkan peraturan penjajaran tajuk untuk soalan individu. Pilihan \"Warisan\" menggunakan peringkat halaman (jika ditetapkan) atau tetapan peringkat tinjauan (\"Atas\" secara lalai).",
      // "Sets consistent width for question titles when they are aligned to the left of their question boxes. Accepts CSS values (px, %, in, pt, etc.)."
      templateQuestionTitleWidth: "Menetapkan lebar yang konsisten untuk tajuk soalan apabila ia diselaraskan ke sebelah kiri kotak soalan mereka. Menerima nilai CSS (px, %, dalam, pt, dll.).",
      // "Sets the location of an error message in relation to a question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default)."
      templateErrorLocation: "Mengesetkan lokasi mesej ralat berhubung dengan soalan dengan input tidak sah. Pilih antara: \"Atas\" - teks ralat diletakkan di bahagian atas kotak soalan; \"Bawah\" - teks ralat diletakkan di bahagian bawah kotak soalan. Pilihan \"Warisan\" menggunakan peringkat halaman (jika ditetapkan) atau tetapan peringkat tinjauan (\"Atas\" secara lalai).",
      // "Sets the location of an error message in relation to all questions within the panel. The \"Inherit\" option applies the page-level (if set) or survey-level setting."
      errorLocation: "Mengesetkan lokasi mesej ralat berhubung dengan semua soalan dalam panel. Opsyen \"Warisan\" menggunakan aras halaman (jika set) atau seting aras tinjauan.",
      // "Repositions the panel to the end of a selected page."
      page: "Meletakkan semula panel di hujung halaman yang dipilih.",
      // [Auto-translated] "Adds space or margin between the panel content and the left border of the panel box."
      indent: "Menambah ruang atau margin antara kandungan panel dan sempadan kiri kotak panel.",
      // "Unselect to display the panel in one line with the previous question or panel. The setting doesn't apply if the panel is the first element in your form."
      startWithNewLine: "Nyahpilih untuk memaparkan panel dalam satu baris dengan soalan atau panel sebelumnya. Seting tidak digunakan jika panel ialah elemen pertama dalam borang anda.",
      // "Choose from: \"Expanded\" - the panel is displayed in full and can be collapsed; \"Collapsed\" - the panel displays only the title and description and can be expanded; \"Locked\" - the panel is displayed in full and cannot be collapsed."
      state: "Pilih daripada: \"Diperluaskan\" - panel dipaparkan sepenuhnya dan boleh runtuh; \"Runtuh\" - panel hanya memaparkan tajuk dan keterangan dan boleh diperluaskan; \"Dikunci\" - panel dipaparkan sepenuhnya dan tidak boleh runtuh.",
      // "Sets the width of the panel in proportion to other survey elements in the same line. Accepts CSS values (px, %, in, pt, etc.)."
      width: "Mengesetkan lebar panel mengikut kadar unsur tinjauan lain dalam baris yang sama. Menerima nilai CSS (px, %, dalam, pt, dll.).",
      // "Type in a template for entry titles. Use {panelIndex} for the entry's general position and {visiblePanelIndex} for its order among visible entries. Insert these placeholders into the pattern to add automatic numbering."
      templateTitle: "Taipkan templat untuk tajuk panel dinamik. Gunakan {panelIndex} untuk kedudukan umum panel dan {visiblePanelIndex} untuk pesanannya di kalangan panel yang kelihatan. Masukkan ruang letak ini ke dalam corak untuk menambah penomboran automatik.",
      // [Auto-translated] "A fallback text for entry titles that applies when the entry title pattern doesn't produce a meaningful value. Use {panelIndex} for the entry's general position and {visiblePanelIndex} for its order among visible entries."
      templateTitlePlaceholder: "Teks sandaran untuk tajuk entri yang digunakan apabila corak tajuk entri tidak menghasilkan nilai yang bermakna. Gunakan {panelIndex} untuk kedudukan umum entri dan {visiblePanelIndex} untuk susunannya antara entri yang kelihatan.",
      // "Type in a template for tab titles. Use {panelIndex} for an entry's general position and {visiblePanelIndex} for its order among visible entries. Insert these placeholders into the pattern to add automatic numbering."
      templateTabTitle: "Taipkan templat untuk tajuk tab. Gunakan {panelIndex} untuk kedudukan umum panel dan {visiblePanelIndex} untuk pesanannya di kalangan panel yang boleh dilihat. Masukkan ruang letak ini ke dalam corak untuk menambah penomboran automatik.",
      // "A fallback text for tab titles that applies when the tab title pattern doesn't produce a meaningful value."
      tabTitlePlaceholder: "Teks sandaran untuk tajuk tab yang digunakan apabila corak tajuk tab tidak menghasilkan nilai yang bermakna.",
      // "This setting allows you to control the visibility of individual entries within the dynamic panel. Use the `{panel}` placeholder to reference the current entry in your expression."
      templateVisibleIf: "Tetapan ini membolehkan anda mengawal penglihatan panel individu dalam panel dinamik. Gunakan ruang letak '{panel}' untuk merujuk panel semasa dalam ungkapan anda.",
      // "This setting is automatically inherited by all questions within this dynamic panel. If you want to override this setting, define title alignment rules for individual questions. The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Top\" by default)."
      titleLocation: "Tetapan ini diwarisi secara automatik oleh semua soalan dalam panel ini. Jika anda ingin mengubah seting ini, takrifkan peraturan penjajaran tajuk untuk soalan individu. Pilihan \"Warisan\" menggunakan peringkat halaman (jika ditetapkan) atau tetapan peringkat tinjauan (\"Atas\" secara lalai).",
      // "The \"Inherit\" option applies the page-level (if set) or survey-level setting (\"Under the panel title\" by default)."
      descriptionLocation: "Opsyen \"Warisan\" menggunakan aras halaman (jika ditetapkan) atau seting aras tinjauan (\"Di bawah tajuk panel\" secara lalai).",
      // "Defines the position of a newly added entry. By default, new entries are added to the end. Select \"Next\" to insert a new entry after the current one."
      newPanelPosition: "Mentakrifkan kedudukan panel yang baru ditambah. Secara lalai, panel baru ditambahkan ke hujungnya. Pilih \"Seterusnya\" untuk memasukkan panel baru selepas yang semasa.",
      // [Auto-translated] "Duplicates answers from the last entry and assigns them to the next added entry."
      copyDefaultValueFromLastEntry: "Menduplikasi jawapan daripada entri terakhir dan menugaskannya kepada entri tambahan seterusnya.",
      // "Reference a question name to require a user to provide a unique response for this question in each entry."
      keyName: "Rujukan nama soalan untuk memerlukan pengguna memberikan jawapan yang unik untuk soalan ini dalam setiap panel.",
      // [Auto-translated] "Triggers a confirmation prompt before removing an entry."
      confirmDelete: "Mencetuskan gesaan pengesahan sebelum mengalih keluar entri.",
      // [Auto-translated] "Specify an expression that calculates the number of entries. This expression overrides the \"Initial number of entries\" setting and is reevaluated whenever the values it references change. The result is limited by the \"Minimum number of entries\" and \"Maximum number of entries\" settings. While this expression is set, respondents cannot add or remove entries manually."
      panelCountExpression: "Tentukan ungkapan yang mengira bilangan entri. Ungkapan ini menggantikan tetapan \"Bilangan awal entri\" dan dinilai semula setiap kali nilai yang dirujuk berubah. Keputusan dihadkan oleh tetapan \"Bilangan minimum entri\" dan \"Bilangan maksimum entri\". Semasa ungkapan ini ditetapkan, responden tidak boleh menambah atau mengeluarkan entri secara manual.",
      // [Auto-translated] "Specifies the number of entries displayed on each page of the panel. `0` disables pagination and displays all entries."
      pageSize: "Menentukan bilangan entri yang dipaparkan pada setiap halaman panel. '0' mematikan penpaginahan dan memaparkan semua entri.",
      // [Auto-translated] "Allows respondents to sort entries using the sort bar."
      allowSort: "Membolehkan responden menyusun entri menggunakan bar pengisihan.",
      // [Auto-translated] "Defines the initial entry order. Respondents can change it if sorting is allowed. When sorting by multiple questions, each question sorts entries within the order established by the preceding question. Drag questions to change their priority."
      sortCriteria: "Mentakrifkan susunan kemasukan awal. Responden boleh mengubahnya jika penyusunan dibenarkan. Apabila menyusun mengikut beberapa soalan, setiap soalan menyusun entri mengikut susunan yang ditetapkan oleh soalan sebelumnya. Seret soalan untuk menukar keutamaannya.",
      // [Auto-translated] "Assigns numbers to questions nested within the dynamic panel."
      showQuestionNumbers: "Memperuntukkan nombor kepada soalan yang bersarang dalam panel dinamik."
    },
    matrixdynamic: {
      // [Auto-translated] "Allows respondents to sort rows by clicking column headers or using the sort bar."
      allowSort: "Membolehkan responden menyusun baris dengan mengklik tajuk lajur atau menggunakan bar pengisihan.",
      // [Auto-translated] "Defines the initial row order. Respondents can change it if sorting is allowed. When sorting by multiple columns, each column sorts rows within the order established by the preceding column. Drag columns to change their priority."
      sortCriteria: "Mentakrifkan susunan baris awal. Responden boleh mengubahnya jika penyusunan dibenarkan. Apabila menyusun mengikut beberapa lajur, setiap lajur menyusun baris mengikut susunan yang ditetapkan oleh lajur sebelumnya. Seret lajur untuk menukar keutamaan mereka.",
      // [Auto-translated] "\"Auto\" displays the sort bar only when the matrix has no sortable column headers: the headers are hidden, the matrix uses the mobile layout, or rows are transposed to columns. \"Always\" displays the sort bar even when sortable column headers are visible."
      showSortBar: "\"Auto\" memaparkan bar pengisihan hanya apabila matriks tiada pengepala lajur yang boleh diuruskan: pengepala disembunyikan, matriks menggunakan susun atur mudah alih, atau baris ditukar ke lajur. \"Sentiasa\" memaparkan bar pengisihan walaupun pengepala lajur boleh disusun kelihatan.",
      // [Auto-translated] "Specify an expression that calculates the number of rows. This expression overrides the \"Initial number of rows\" setting and is reevaluated whenever the values it references change. The result is limited by the \"Minimum number of rows\" and \"Maximum number of rows\" settings. While this expression is set, respondents cannot add or remove rows manually."
      rowCountExpression: "Tentukan ungkapan yang mengira bilangan baris. Ungkapan ini menggantikan tetapan \"Bilangan baris awal\" dan akan dinilai semula setiap kali nilai yang dirujuknya berubah. Hasilnya dihadkan oleh tetapan \"Bilangan minimum baris\" dan \"Bilangan maksimum baris\". Walaupun ungkapan ini ditetapkan, responden tidak boleh menambah atau membuang baris secara manual.",
      // [Auto-translated] "Triggers a confirmation prompt before removing a row."
      confirmDelete: "Mencetuskan gesaan pengesahan sebelum mengalih keluar baris.",
      // [Auto-translated] "Automatically expands the detail section when a new row is added to the matrix."
      detailPanelShowOnAdding: "Mengembangkan bahagian butiran secara automatik apabila baris baharu ditambah pada matriks."
    },
    // [Auto-translated] "Specifies the number of rows displayed on each page of the matrix. `0` disables pagination and displays all rows."
    pageSize: "Menentukan bilangan baris yang dipaparkan pada setiap halaman matriks. '0' mematikan penpaginahan dan memaparkan semua baris.",
    // [Auto-translated] "Specifies how many fields a respondent can sort by at once."
    maxSortLevel: "Menentukan berapa banyak medan yang boleh disusun oleh responden pada satu masa.",
    // "Duplicates answers from the last row and assigns them to the next added dynamic row."
    copyDefaultValueFromLastEntry: "Pendua jawapan dari baris terakhir dan menguntukkannya ke baris dinamik tambahan seterusnya.",
    // [Auto-translated] "This setting allows you to assign a default answer value based on an expression. The expression can include basic calculations - `{q1_id} + {q2_id}`, Boolean expressions, such as `{age} > 60`, and functions: `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc. The value determined by this expression serves as the initial default value that can be overridden by a respondent's manual input."
    defaultValueExpression: "Seting ini membolehkan anda memperuntukkan nilai jawapan lalai berdasarkan ungkapan. Ungkapan ini boleh termasuk pengiraan asas - '{q1_id} + {q2_id}', ungkapan Boolean, seperti '{age} > 60', dan fungsi: 'iif()', 'hari ini()', 'umur()', 'min()', 'max()', 'avg()', dsb. Nilai yang ditentukan oleh ungkapan ini berfungsi sebagai nilai lalai awal yang boleh diubah oleh input manual responden.",
    // "Use the magic wand icon to set a conditional rule that determines when a respondent's input is reset to the value based on the \"Default value expression\" or \"Set value expression\" or to the \"Default answer\" value (if either is set)."
    resetValueIf: "Gunakan ikon tongkat ajaib untuk mengesetkan peraturan bersyarat yang menentukan masa input responden ditetapkan semula kepada nilai berdasarkan \"Ungkapan nilai lalai\" atau \"Setkan ungkapan nilai\" atau kepada nilai \"Jawapan lalai\" (jika sama ada ditetapkan).",
    // "Use the magic wand icon to set a conditional rule that determines when to run the \"Set value expression\" and dynamically assign the resulting value as a response."
    setValueIf: "Gunakan ikon tongkat ajaib untuk menetapkan peraturan bersyarat yang menentukan masa untuk menjalankan \"Tetapkan ungkapan nilai\" dan secara dinamik memperuntukkan nilai yang terhasil sebagai respons.",
    // "Specify an expression that defines the value to be set when the conditions in the \"Set value if\" rule are met. The expression can include basic calculations - `{q1_id} + {q2_id}`, Boolean expressions, such as `{age} > 60`, and functions: `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc. The value determined by this expression can be overridden by a respondent's manual input."
    setValueExpression: "Tentukan ungkapan yang mentakrifkan nilai yang akan disetkan apabila syarat dalam peraturan \"Set nilai jika\" dipenuhi. Ungkapan ini boleh termasuk pengiraan asas - '{q1_id} + {q2_id}', ungkapan Boolean, seperti '{age} > 60', dan fungsi: 'iif()', 'hari ini()', 'umur()', 'min()', 'max()', 'avg()', dsb. Nilai yang ditentukan oleh ungkapan ini boleh diubah oleh input manual responden.",
    // "Survey Creator allows you to manually adjust the inline widths of form elements to control the layout. If this doesn't produce the desired outcome, you can enable the grid layout, which structures form elements using a column-based system. To configure layout columns, select a page or panel and use the \"Question Settings\" → \"Grid columns\" table. To adjust how many columns a question spans, select it and set the desired value in the \"Layout\" → \"Column span\" field."
    gridLayoutEnabled: "Pencipta Tinjauan membolehkan anda melaraskan lebar sebaris elemen borang secara manual untuk mengawal reka letak. Jika ini tidak menghasilkan hasil yang diingini, anda boleh mendayakan reka letak grid, yang menstrukturkan elemen membentuk menggunakan sistem berasaskan lajur. Untuk mengkonfigurasi lajur reka letak, pilih halaman atau panel dan gunakan jadual \"Tetapan Soalan\" → \"Lajur Grid\". Untuk melaraskan bilangan lajur rentang soalan, pilihnya dan tetapkan nilai yang dikehendaki dalam medan \"Reka Letak\" → \"Rentang lajur\".",
    question: {
      // "A question ID that is not visible to respondents."
      name: "ID soalan yang tidak dapat dilihat oleh responden.",
      // "Type a question subtitle."
      description: "Taipkan sari kata soalan.",
      // "Use the magic wand icon to set a conditional rule that determines question visibility."
      visibleIf: "Gunakan ikon tongkat ajaib untuk menetapkan peraturan bersyarat yang menentukan keterlihatan soalan.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the question."
      enableIf: "Gunakan ikon tongkat ajaib untuk menetapkan peraturan bersyarat yang melumpuhkan mod baca sahaja untuk soalan itu.",
      // "Use the magic wand icon to set a conditional rule that prevents survey advancing or submission unless the question received an answer."
      requiredIf: "Gunakan ikon tongkat ajaib untuk menetapkan peraturan bersyarat yang menghalang tinjauan memajukan atau menyerahkan melainkan soalan itu mendapat jawapan.",
      // [Auto-translated] "Unselect to display the question in one line with the previous question or panel. The setting doesn't apply if the question is the first element in your form."
      startWithNewLine: "Nyahpilih untuk memaparkan soalan dalam satu baris dengan soalan atau panel sebelumnya. Seting tidak digunakan jika soalan ialah unsur pertama dalam borang anda.",
      // "Repositions the question to the end of a selected page."
      page: "Letakkan semula soalan ke hujung halaman yang dipilih.",
      // "Choose from: \"Expanded\" - the question box is displayed in full and can be collapsed; \"Collapsed\" - the question box displays only the title and description and can be expanded; \"Locked\" - the question box is displayed in full and cannot be collapsed."
      state: "Pilih daripada: \"Diperluaskan\" - kotak soalan dipaparkan sepenuhnya dan boleh runtuh; \"Runtuh\" - kotak soalan hanya memaparkan tajuk dan keterangan dan boleh diperluaskan; \"Dikunci\" - kotak soalan dipaparkan sepenuhnya dan tidak boleh runtuh.",
      // "Overrides title alignment rules defined on a panel, page, or survey level. When set to \"Hidden\", it also hides question descriptions. The \"Inherit\" option applies any higher-level settings (if set) or survey-level setting (\"Top\" by default)."
      titleLocation: "Mengatasi peraturan penjajaran tajuk yang ditakrifkan pada panel, halaman atau tahap tinjauan. Opsyen \"Warisan\" menggunakan sebarang seting aras lebih tinggi (jika ditetapkan) atau seting aras tinjauan (\"Atas\" secara lalai).",
      // "The \"Inherit\" option applies the survey-level setting (\"Under the question title\" by default)."
      descriptionLocation: "Opsyen \"Warisan\" menggunakan seting aras tinjauan (\"Di bawah tajuk soalan\" secara lalai).",
      // "Sets the location of an error message in relation to the question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box. The \"Inherit\" option applies the survey-level setting (\"Top\" by default)."
      errorLocation: "Mengesetkan lokasi mesej ralat berhubung dengan soalan dengan input tidak sah. Pilih antara: \"Atas\" - teks ralat diletakkan di bahagian atas kotak soalan; \"Bawah\" - teks ralat diletakkan di bahagian bawah kotak soalan. Pilihan \"Warisan\" menggunakan tetapan peringkat tinjauan (\"Atas\" secara lalai).",
      // "Adds space or margin between the question content and the left border of the question box."
      indent: "Menambah ruang atau jidar antara kandungan soalan dan sempadan kiri kotak soalan.",
      // "Sets the width of the question in proportion to other survey elements in the same line. Accepts CSS values (px, %, in, pt, etc.)."
      width: "Menetapkan lebar soalan mengikut kadar unsur tinjauan lain dalam baris yang sama. Menerima nilai CSS (px, %, dalam, pt, dll.).",
      // "Choose from: \"On lost focus\" - the value is updated when the input field loses focus; \"While typing\" - the value is updated in real-time, as users are typing. The \"Inherit\" option applies the survey-level setting (\"On lost focus\" by default)."
      textUpdateMode: "Pilih daripada: \"Pada fokus yang hilang\" - nilai dikemas kini apabila medan input kehilangan fokus; \"Semasa menaip\" - nilai dikemas kini dalam masa nyata, semasa pengguna menaip. Pilihan \"Warisan\" menggunakan seting peringkat tinjauan (\"Pada fokus yang hilang\" secara lalai).",
      // [Auto-translated] "You can use any web service as a data source for multiple-choice questions. To populate choice values, enter the URL of the service providing the data."
      url: "Anda boleh menggunakan mana-mana perkhidmatan web sebagai sumber data untuk soalan pelbagai pilihan. Untuk mengisi nilai pilihan, masukkan URL perkhidmatan yang menyediakan data.",
      // [Auto-translated] "A comparison operation used to filter the drop-down list."
      searchMode: "Operasi perbandingan yang digunakan untuk menapis senarai juntai bawah.",
      // [Auto-translated] "Long texts in choice options will automatically generate line breaks to fit within the drop-down menu. Unselect if you want the texts to clip."
      textWrapEnabled: "Teks panjang dalam pilihan pilihan akan menjana pemisah baris secara automatik agar muat dalam menu lungsur. Nyahpilih jika anda mahu teks klip.",
      // [Auto-translated] "Specifies how many columns this question spans within the grid layout."
      effectiveColSpan: "Menentukan bilangan lajur soalan ini merangkumi dalam reka letak grid.",
      // [Auto-translated] "Specifies how the question appears when it is read-only. \"Read-Only\" displays the question with its usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the parent panel, page, or survey (\"Read-Only\" by default)."
      readOnlyMode: "Menentukan bagaimana soalan muncul apabila ia hanya dibaca. \"Baca Hanya\" memaparkan soalan dengan kawalan input biasa, tetapi dinyahaktifkan untuk penyuntingan. \"Lihat\" memaparkan jawapan sebagai teks atau elemen bukan interaktif lain. \"Mewarisi\" menggunakan mod yang ditetapkan untuk panel induk, halaman, atau tinjauan (\"Baca Hanya\" secara lalai).",
      // [Auto-translated] "Displays hints for available keyboard actions below this question. The \"Inherit\" option applies the survey-level setting."
      showKeyboardHints: "Memaparkan petunjuk untuk tindakan papan kekunci yang tersedia di bawah soalan ini. Pilihan \"Warisi\" menggunakan tetapan tahap tinjauan."
    },
    surveyvalidator: {
      // "Use the magic wand icon to define when the question's value is considered valid."
      expression: "Gunakan ikon tongkat ajaib untuk menentukan bila nilai soalan dianggap sah.",
      // [Auto-translated] "Errors block progress until resolved. Warnings highlight issues but allow to continue. Informational notes offer additional context or neutral guidance. When using warnings or informational notes, we recommend enabling immediate validation: \"Survey\" → \"Validation\" → \"Run validation\" → \"After an answer has changed\"."
      notificationType: "Ralat menyekat kemajuan sehingga diselesaikan. Amaran menyerlahkan isu tetapi membenarkan untuk diteruskan. Nota maklumat menawarkan konteks tambahan atau panduan neutral. Apabila menggunakan amaran atau nota maklumat, kami mengesyorkan agar mendayakan pengesahan segera: \"Tinjauan\" → \"Pengesahan\" → \"Jalankan pengesahan\" → \"Selepas jawapan berubah\"."
    },
    signaturepad: {
      // "Sets the width of the displayed signature area and the resulting image."
      signatureWidth: "Mengesetkan lebar kawasan tandatangan yang dipaparkan dan imej yang terhasil.",
      // "Sets the height of the displayed signature area and the resulting image."
      signatureHeight: "Mengesetkan ketinggian kawasan tandatangan yang dipaparkan dan imej yang terhasil.",
      // "Select if you want the signature area to fill all available space within the question box while maintaining the default 3:2 aspect ratio. When custom width and height values are set, the setting will keep the aspect ratio of these dimensions."
      signatureAutoScaleEnabled: "Pilih jika anda inginkan kawasan tandatangan mengisi semua ruang yang tersedia dalam kotak soalan sambil mengekalkan nisbah aspek 3:2 lalai. Apabila nilai lebar dan ketinggian tersuai ditetapkan, seting akan mengekalkan nisbah aspek dimensi ini."
    },
    file: {
      // "Specifies the display height of uploaded images in the preview and the actual height of images taken with the camera. In single file upload mode, the display height is limited by the preview area; in multiple file upload mode, it is limited by the thumbnail area."
      imageHeight: "Menentukan ketinggian paparan imej yang dimuat naik dalam pratonton dan ketinggian sebenar imej yang diambil dengan kamera. Dalam mod muat naik fail tunggal, ketinggian paparan dihadkan oleh kawasan pratonton; Dalam mod muat naik berbilang fail, ia dihadkan oleh kawasan lakaran kecil.",
      // "Specifies the display width of uploaded images in the preview and the actual width of images taken with the camera. In single file upload mode, the display width is limited by the preview area; in multiple file upload mode, it is limited by the thumbnail area."
      imageWidth: "Menentukan lebar paparan imej yang dimuat naik dalam pratonton dan lebar sebenar imej yang diambil dengan kamera. Dalam mod muat naik fail tunggal, lebar paparan dihadkan oleh kawasan pratonton; Dalam mod muat naik berbilang fail, ia dihadkan oleh kawasan lakaran kecil.",
      // [Auto-translated] "Displays thumbnail previews for uploaded files when possible. Unselect if you want to show file icons instead."
      allowImagesPreview: "Memaparkan pratonton lakaran kecil untuk fail yang dimuat naik apabila boleh. Nyahpilih jika anda mahu menunjukkan ikon fail.",
      // [Auto-translated] "Triggers a prompt asking to confirm the file deletion."
      confirmDelete: "Mencetuskan gesaan yang meminta untuk mengesahkan pemadaman fail."
    },
    image: {
      // "The \"Auto\" option automatically determines the suitable mode for display - Image, Video, or YouTube - based on the source URL provided."
      contentMode: "Pilihan \"Auto\" secara automatik menentukan mod yang sesuai untuk paparan - Imej, Video atau YouTube - berdasarkan URL sumber yang disediakan."
    },
    imagepicker: {
      // [Auto-translated] "Overrides the minimum and maximum height values."
      imageHeight: "Mengatasi nilai ketinggian minimum dan maksimum.",
      // [Auto-translated] "Overrides the minimum and maximum width values."
      imageWidth: "Mengatasi nilai lebar minimum dan maksimum.",
      // [Auto-translated] "\"Value\" serves as an item ID used in conditional rules; \"Text\" is displayed to respondents."
      choices: "\"Nilai\" berfungsi sebagai ID item yang digunakan dalam peraturan bersyarat; \"Teks\" dipaparkan kepada responden.",
      // "Choose between \"Image\" and \"Video\" to set the content mode of the media selector. If \"Image\" is selected, ensure that all options provided are image files in the following formats: JPEG, GIF, PNG, APNG, SVG, BMP, ICO. Similarly, if \"Video\" is selected, ensure that all options are direct links to video files in the following formats: MP4, MOV, WMV, FLV, AVI, MKV. Please note that YouTube links are not supported for video options."
      contentMode: "Pilih antara \"Imej\" dan \"Video\" untuk menetapkan mod kandungan pemilih media. Jika \"Imej\" dipilih, pastikan semua pilihan yang disediakan adalah fail imej dalam format berikut: JPEG, GIF, PNG, APNG, SVG, BMP, ICO. Begitu juga, jika \"Video\" dipilih, pastikan semua pilihan adalah pautan langsung ke fail video dalam format berikut: MP4, MOV, WMV, FLV, AVI, MKV. Sila ambil perhatian bahawa pautan YouTube tidak disokong untuk pilihan video."
    },
    comment: {
      // [Auto-translated] "Sets the number of displayed lines in the input field. If the input takes up more lines, the scroll bar will appear."
      rows: "Menetapkan bilangan baris yang dipaparkan dalam medan input. Jika input mengambil lebih banyak baris, bar tatal akan muncul."
    },
    // survey templates
    survey: {
      // "Select if you want to prevent respondents from filling out your survey."
      readOnly: "Pilih jika anda mahu menghalang responden daripada mengisi tinjauan anda.",
      // [Auto-translated] "Specifies how read-only questions appear, including on the preview page. \"Read-Only\" (default) displays questions with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements."
      readOnlyMode: "Menentukan bagaimana soalan baca sahaja dipaparkan, termasuk pada halaman pratonton. \"Baca Hanya\" (lalai) memaparkan soalan dengan kawalan input biasa mereka, tetapi dinyahaktifkan untuk penyuntingan. \"Lihat\" memaparkan jawapan sebagai teks atau elemen bukan interaktif lain.",
      // "Sets the location of the progress bar. The \"Auto\" value displays the progress bar above or below the survey header."
      progressBarLocation: "Menetapkan lokasi bar kemajuan. Nilai \"Auto\" memaparkan bar kemajuan di atas atau di bawah pengepala tinjauan."
    },
    filter: {
      // [Auto-translated] "Select a Multi-Select Matrix or Dynamic Matrix to filter its rows, or a Dynamic Panel to filter its entries."
      targetQuestion: "Pilih Multi-Select Matrix atau Dynamic Matrix untuk menapis barisnya, atau Panel Dynamic untuk menapis entri-entrinya.",
      // [Auto-translated] "When you select a question under **Question to filter**, Survey Creator adds its visible matrix columns or panel questions as filter fields. Remove fields to exclude them from filtering and search. You can also add fields based on hidden columns or questions."
      fields: "Apabila anda memilih soalan di bawah **Soalan untuk ditapis**, Pencipta Tinjauan menambah lajur matriks yang kelihatan atau soalan panel sebagai medan penapis. Buang medan untuk mengecualikannya daripada penapisan dan carian. Anda juga boleh menambah medan berdasarkan lajur atau soalan tersembunyi.",
      // [Auto-translated] "The preset applied when the survey starts."
      defaultPreset: "Pratetap digunakan apabila tinjauan bermula.",
      // [Auto-translated] "The search bar looks for matches in the selected fields. Leave empty to search in all available fields."
      searchFields: "Bar carian mencari padanan dalam medan yang dipilih. Biarkan kosong untuk mencari dalam semua medan yang tersedia."
    },
    filterpreset: {
      // [Auto-translated] "Use field names in curly brackets, for example: {price} < 20 and {category} anyof ['Beverages']."
      expression: "Gunakan nama medan dalam kurungan kerinting, contohnya: {price} < 20 dan {category} mana-mana ['Minuman']."
    },
    filterfield: {
      // [Auto-translated] "Select the operators users can apply when filtering by this field. Leave empty to offer all operators supported by the field type."
      operators: "Pilih operator yang boleh digunakan oleh pengguna semasa menapis mengikut medan ini. Biarkan kosong untuk menawarkan semua operator yang disokong oleh jenis medan."
    },
    matrixdropdowncolumn: {
      // "A column ID that is not visible to respondents."
      name: "ID lajur yang tidak kelihatan kepada responden.",
      // "When enabled for a column, a respondent is required to provide a unique response for each question within this column."
      isUnique: "Apabila didayakan untuk lajur, responden dikehendaki memberikan respons unik untuk setiap soalan dalam lajur ini.",
      // "Sets the number of displayed lines in the input field. If the input takes up more lines, the scroll bar will appear."
      rows: "Mengesetkan bilangan baris yang dipaparkan dalam medan input. Jika input mengambil lebih banyak baris, bar skrol akan muncul.",
      // "Use the magic wand icon to set a conditional rule that determines column visibility."
      visibleIf: "Gunakan ikon tongkat ajaib untuk mengesetkan peraturan bersyarat yang menentukan keterlihatan lajur.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the column."
      enableIf: "Gunakan ikon tongkat ajaib untuk mengesetkan peraturan bersyarat yang menyahdayakan mod baca sahaja untuk lajur.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "Gunakan ikon tongkat ajaib untuk menetapkan peraturan bersyarat yang menghalang penyerahan tinjauan melainkan sekurang-kurangnya satu soalan tersarang mempunyai jawapan.",
      // "When selected, creates an individual column for each choice option."
      showInMultipleColumns: "Apabila dipilih, cipta lajur individu untuk setiap opsyen pilihan.",
      // [Auto-translated] "Arranges choice options in a multi-column layout. When set to 0, the options are displayed in a single line. When set to -1, the actual value is inherited from the \"Nested column count\" property of the parent matrix."
      colCount: "Menyusun pilihan pilihan dalam susun atur berbilang lajur. Apabila ditetapkan kepada 0, pilihan dipaparkan dalam satu baris. Apabila ditetapkan kepada -1, nilai sebenar diwarisi daripada sifat \"Kiraan lajur bersarang\" matriks induk.",
      // [Auto-translated] "Specifies how cells in this column appear when they are read-only. \"Read-Only\" displays the cells with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the matrix or survey (\"Read-Only\" by default)."
      readOnlyMode: "Menentukan bagaimana sel dalam lajur ini muncul apabila ia hanya baca. \"Baca Hanya\" memaparkan sel dengan kawalan input biasa mereka, tetapi dinyahaktifkan untuk penyuntingan. \"Lihat\" memaparkan jawapan sebagai teks atau elemen bukan interaktif lain. \"Warisan\" menggunakan mod yang ditetapkan untuk matriks atau tinjauan (\"Baca Hanya\" secara lalai)."
    },
    slider: {
      // "The lowest number that users can select."
      min: "Nombor terendah yang boleh dipilih oleh pengguna.",
      // "The highest number that users can select."
      max: "Nombor tertinggi yang boleh dipilih oleh pengguna.",
      // "The interval between selectable scale values. For example, a step of 5 will allow users to select 0, 5, 10, etc."
      step: "Selang antara nilai skala yang boleh dipilih. Sebagai contoh, langkah 5 akan membolehkan pengguna memilih 0, 5, 10, dsb.",
      // "The minimum distance between the slider thumbs a user can set."
      minRangeLength: "Jarak minimum antara ibu jari gelangsar yang boleh ditetapkan oleh pengguna.",
      // "The maximum distance between the slider thumbs a user can set."
      maxRangeLength: "Jarak maksimum antara ibu jari gelangsar yang boleh ditetapkan oleh pengguna.",
      // "Specifies how many scale labels to generate. A value of -1 means the number is calculated automatically based on the Min value and Max value."
      labelCount: "Menentukan bilangan label skala untuk dijana. Nilai -1 bermakna nombor dikira secara automatik berdasarkan nilai Min dan nilai Maks.",
      // "Use `{0}` as a placeholder for the actual value."
      labelFormat: "Gunakan '{0}' sebagai ruang letak untuk nilai sebenar.",
      // "Allows you to define custom labels at specific values and optionally assign corresponding text to them (e.g., 0 = \"Poor\", 100 = \"Excellent\")."
      customLabels: "Membolehkan anda mentakrifkan label tersuai pada nilai tertentu dan secara pilihan menetapkan teks yang sepadan kepada mereka (cth., 0 = \"Miskin\", 100 = \"Cemerlang\").",
      // "Use `{0}` as a placeholder for the actual value."
      tooltipFormat: "Gunakan '{0}' sebagai ruang letak untuk nilai sebenar.",
      // "Allows users to move one thumb past the other."
      allowSwap: "Membolehkan pengguna menggerakkan satu ibu jari melepasi yang lain.",
      // [Auto-translated] "Displays a button that clears the selected slider value and sets it to undefined."
      allowClear: "Memaparkan butang yang mengosongkan nilai gelangsar yang dipilih dan menetapkannya kepada tidak ditentukan.",
      // "Defines the slider's minimum value dynamically using an expression. Supports basic calculations (e.g, `{q1_id} + {q2_id}`), Boolean logic (e.g., `{age} > 60`), and functions like `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, and more."
      minValueExpression: "Mentakrifkan nilai minimum gelangsar secara dinamik menggunakan ungkapan. Menyokong pengiraan asas (cth, '{q1_id} + {q2_id}'), logik Boolean (cth., '{age} > 60'), dan fungsi seperti 'iif()', 'today()', 'age()', 'min()', 'max()', 'avg()', dan banyak lagi.",
      // "Defines the slider's maximum value dynamically using an expression. Supports basic calculations (e.g, `{q1_id} + {q2_id}`), Boolean logic (e.g., `{age} > 60`), and functions like `iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, and more."
      maxValueExpression: "Mentakrifkan nilai maksimum gelangsar secara dinamik menggunakan ungkapan. Menyokong pengiraan asas (cth, '{q1_id} + {q2_id}'), logik Boolean (cth., '{age} > 60'), dan fungsi seperti 'iif()', 'today()', 'age()', 'min()', 'max()', 'avg()', dan banyak lagi."
    },
    // [Auto-translated] "Makes this choice exclusive. When selected by a user, it will automatically deselect all other options in the question."
    isExclusive: "Menjadikan pilihan ini eksklusif. Apabila dipilih oleh pengguna, ia akan menyahpilih semua pilihan lain dalam soalan secara automatik.",
    matrixcolumn: {
      // [Auto-translated] "Makes checkboxes in this column exclusive. When selected by a user, they will automatically deselect all other checkboxes in the same row."
      isExclusive: "Menjadikan kotak semak dalam lajur ini eksklusif. Apabila dipilih oleh pengguna, mereka akan menyahpilih semua kotak semak lain dalam baris yang sama secara automatik."
    },
    // [Auto-translated] "Select if uppercase and lowercase letters in the regular expression must be treated as equivalent."
    caseInsensitive: "Pilih jika huruf besar dan huruf kecil dalam ungkapan biasa mesti dianggap sebagai setara.",
    // "Choose from: \"Static\" - sets a fixed width; \"Responsive\" - makes the survey occupy the full width of the screen; \"Auto\" - applies either of the two depending on the question types used."
    widthMode: "Pilih daripada: \"Statik\" - menetapkan lebar tetap; \"Responsif\" - membuat tinjauan menduduki lebar penuh skrin; \"Auto\" - terpakai salah satu daripada kedua-duanya bergantung kepada jenis soalan yang digunakan.",
    // [Auto-translated] "Assign a unique cookie value for your survey. The cookie will be set in a respondent's browser upon survey completion to prevent repetitive survey submissions."
    cookieName: "Berikan nilai kuki unik untuk tinjauan anda. Kuki akan ditetapkan dalam penyemak imbas responden selepas tinjauan selesai untuk mengelakkan penyerahan tinjauan berulang.",
    // [Auto-translated] "Paste an image link (no size limits) or click the folder icon to browse a file from your computer (up to 64KB)."
    logo: "Tampal pautan imej (tiada had saiz) atau klik ikon folder untuk menyemak lalu fail daripada komputer anda (sehingga 64KB).",
    // [Auto-translated] "Sets a logo width in CSS units (px, %, in, pt, etc.)."
    logoWidth: "Menetapkan lebar logo dalam unit CSS (px, %, in, pt, dll.).",
    // [Auto-translated] "Sets a logo height in CSS units (px, %, in, pt, etc.)."
    logoHeight: "Menetapkan ketinggian logo dalam unit CSS (px, %, in, pt, dll.).",
    // "Choose from: \"None\" - image maintains its original size; \"Contain\" - image is resized to fit while maintaining its aspect ratio; \"Cover\" - image fills the entire box while maintaining its aspect ratio; \"Fill\" - image is stretched to fill the box without maintaining its aspect ratio."
    logoFit: "Pilih daripada: \"Tiada\" - imej mengekalkan saiz asalnya; \"Mengandungi\" - imej diubah saiznya agar sesuai sambil mengekalkan nisbah aspeknya; \"Cover\" - imej mengisi keseluruhan kotak sambil mengekalkan nisbah aspeknya; \"Isian\" - imej diregangkan untuk mengisi kotak tanpa mengekalkan nisbah aspeknya.",
    // [Auto-translated] "Select if you want the survey to auto-advance to the next page once a respondent has answered all questions on the current page. This feature won't apply if the last question on the page is open-ended or allows multiple answers."
    autoAdvanceEnabled: "Pilih jika anda mahu tinjauan maju secara automatik ke halaman seterusnya sebaik sahaja responden telah menjawab semua soalan pada halaman semasa. Ciri ini tidak akan digunakan jika soalan terakhir pada halaman adalah terbuka atau membenarkan berbilang jawapan.",
    // [Auto-translated] "Select if you want the survey to complete automatically after a respondent answers all questions."
    autoAdvanceAllowComplete: "Pilih jika anda mahu tinjauan selesai secara automatik selepas responden menjawab semua soalan.",
    // [Auto-translated] "Sets the visibility of navigation buttons on a page."
    showNavigationButtons: "Menetapkan keterlihatan butang navigasi pada halaman.",
    // [Auto-translated] "Sets the location of navigation buttons on a page."
    navigationButtonsLocation: "Menetapkan lokasi butang navigasi pada halaman.",
    // [Auto-translated] "Enable the preview page with all or answered questions only."
    showPreviewBeforeComplete: "Dayakan halaman pratonton dengan semua atau menjawab soalan sahaja.",
    // [Auto-translated] "Adds the preview page as the last step to the table of contents and to the progress bar of the \"Completed pages\" type."
    showPreviewInNavigation: "Menambah halaman pratonton sebagai langkah terakhir ke jadual kandungan dan ke bar kemajuan jenis \"Halaman Selesai\".",
    // "Applies to all questions within the survey. This setting can be overridden by title alignment rules at lower levels: panel, page, or question. A lower-level setting will override those on a higher level."
    questionTitleLocation: "Digunakan untuk semua soalan dalam tinjauan. Tetapan ini boleh diubah oleh peraturan penjajaran tajuk pada tahap yang lebih rendah: panel, halaman atau soalan. Tetapan peringkat rendah akan mengatasi mereka yang berada pada tahap yang lebih tinggi.",
    // [Auto-translated] "A symbol or a sequence of symbols indicating that an answer is required."
    requiredMark: "Simbol atau urutan simbol yang menunjukkan bahawa jawapan diperlukan.",
    // [Auto-translated] "Enter a number or letter with which you want to start numbering."
    questionStartIndex: "Masukkan nombor atau huruf yang anda ingin mulakan penomboran.",
    // "Sets the location of an error message in relation to the question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box."
    questionErrorLocation: "Mengesetkan lokasi mesej ralat berhubung dengan soalan dengan input tidak sah. Pilih antara: \"Atas\" - teks ralat diletakkan di bahagian atas kotak soalan; \"Bawah\" - teks ralat diletakkan di bahagian bawah kotak soalan.",
    // [Auto-translated] "Select if you want the first input field on each page ready for text entry."
    autoFocusFirstQuestion: "Pilih jika anda inginkan medan input pertama pada setiap halaman sedia untuk entri teks.",
    // [Auto-translated] "Displays letters (A, B, C, ...) next to choices in Radio Button Group, Checkboxes, and Image Picker questions. Respondents can select choices by pressing the corresponding letter keys. You can override this setting for individual questions."
    choiceShortcutsEnabled: "Memaparkan huruf (A, B, C, ...) di sebelah pilihan dalam soalan Kumpulan Butang Radio, Kotak Semak, dan Pemilih Imej. Responden boleh memilih pilihan dengan menekan kekunci huruf yang sepadan. Anda boleh menggantikan tetapan ini untuk soalan individu.",
    checkboxbase: {
      // [Auto-translated] "Displays letters (A, B, C, ...) next to choices and lets respondents select them by pressing the corresponding letter keys. The \"Inherit\" option uses the survey-level setting."
      choiceShortcutsEnabled: "Memaparkan huruf (A, B, C, ...) di sebelah pilihan dan membolehkan responden memilihnya dengan menekan kekunci huruf yang sepadan. Pilihan \"Warisi\" menggunakan tetapan tahap tinjauan."
    },
    // [Auto-translated] "Displays hints for available keyboard actions below questions. You can override this setting for individual questions."
    showKeyboardHints: "Memaparkan petunjuk untuk tindakan papan kekunci yang tersedia di bawah soalan. Anda boleh mengatasi tetapan ini untuk soalan individu.",
    // "Keeps the original order of questions or randomizes them. The effect of this setting is only visible in the Preview tab."
    questionOrder: "Mengekalkan susunan soalan asal atau rawak mereka. Kesan seting ini hanya kelihatan dalam tab Pratonton.",
    // [Auto-translated] "For text entry questions only."
    maxTextLength: "Untuk soalan entri teks sahaja.",
    // [Auto-translated] "For question comments only."
    maxCommentLength: "Untuk komen soalan sahaja.",
    // [Auto-translated] "Sets the number of displayed lines in text areas for question comments. If the input takes up more lines, the scroll bar appears."
    commentAreaRows: "Mengesetkan bilangan baris yang dipaparkan dalam kawasan teks untuk komen soalan. Jika input mengambil lebih banyak baris, bar tatal muncul.",
    // [Auto-translated] "Select if you want question comments and Long Text questions to auto-grow in height based on the entered text length."
    autoGrowComment: "Pilih jika anda inginkan komen soalan dan soalan Teks Panjang untuk mengembangkan ketinggian automatik berdasarkan panjang teks yang dimasukkan.",
    // [Auto-translated] "For question comments and Long Text questions only."
    allowResizeComment: "Untuk komen soalan dan soalan Teks Panjang sahaja.",
    // [Auto-translated] "Custom variables serve as intermediate or auxiliary variables used in form calculations. They take respondent inputs as source values. Each custom variable has a unique name and an expression it's based on."
    calculatedValues: "Pemboleh ubah tersuai berfungsi sebagai pemboleh ubah perantaraan atau tambahan yang digunakan dalam pengiraan borang. Mereka mengambil input responden sebagai nilai sumber. Setiap pemboleh ubah tersuai mempunyai nama unik dan ungkapan yang berdasarkannya.",
    // [Auto-translated] "Select if you wish the calculated value of the expression to be saved along with survey results."
    includeIntoResult: "Pilih jika anda ingin nilai terhitung ungkapan disimpan bersama-sama dengan hasil tinjauan.",
    // [Auto-translated] "When selected, the value stays empty until the respondent completes the survey. Leave this setting off if the value needs to update as answers change, or if a condition, trigger, or other expression uses it during the survey."
    calculateOnComplete: "Apabila dipilih, nilai kekal kosong sehingga responden melengkapkan tinjauan. Biarkan tetapan ini dimatikan jika nilai perlu dikemas kini apabila jawapan berubah, atau jika syarat, pencetus, atau ungkapan lain menggunakannya semasa tinjauan.",
    // "A trigger is an event or condition that is based on an expression. Once the expression is evaluated to \"true\", a trigger sets off an action. Such an action can optionally have a target question it affects."
    triggers: "Pencetus ialah peristiwa atau keadaan yang berdasarkan ungkapan. Sebaik sahaja ungkapan dinilai kepada \"benar\", pencetus akan mematikan tindakan. Tindakan sedemikian secara pilihan boleh mempunyai soalan sasaran yang mempengaruhinya.",
    // [Auto-translated] "Choose whether or not to clear values for questions hidden by conditional logic and when to do it."
    clearInvisibleValues: "Pilih sama ada atau tidak untuk mengosongkan nilai untuk soalan yang tersembunyi oleh logik bersyarat dan bila untuk melakukannya.",
    // "Choose from: \"On lost focus\" - the value is updated when the input field loses focus; \"While typing\" - the value is updated in real-time, as users are typing."
    textUpdateMode: "Pilih daripada: \"Pada fokus yang hilang\" - nilai dikemas kini apabila medan input kehilangan fokus; \"Semasa menaip\" - nilai dikemas kini dalam masa nyata, semasa pengguna menaip.",
    // [Auto-translated] "The left value serves as a column ID used in conditional rules, the right value is displayed to respondents."
    columns: "Nilai kiri berfungsi sebagai ID lajur yang digunakan dalam peraturan bersyarat, nilai kanan dipaparkan kepada responden.",
    // "The left value serves as a row ID used in conditional rules, the right value is displayed to respondents."
    rows: "Nilai kiri berfungsi sebagai ID baris yang digunakan dalam peraturan bersyarat, nilai kanan dipaparkan kepada responden.",
    // [Auto-translated] "Accepts CSS values (px, %, in, pt, etc.)."
    columnMinWidth: "Menerima nilai CSS (px, %, dalam, pt, dll.).",
    // [Auto-translated] "Accepts CSS values (px, %, in, pt, etc.)."
    rowTitleWidth: "Menerima nilai CSS (px, %, dalam, pt, dll.).",
    // [Auto-translated] "Visible only if at least one column displays total values set with \"Aggregation method\" or \"Total value expression\"."
    totalText: "Boleh dilihat hanya jika sekurang-kurangnya satu lajur memaparkan jumlah nilai yang ditetapkan dengan \"Kaedah pengagregatan\" atau \"Jumlah nilai ungkapan\".",
    // "Sets the location of an error message in relation to a cell with invalid input. The \"Inherit\" option applies the setting from the \"Error message alignment\" property."
    cellErrorLocation: "Mengesetkan lokasi mesej ralat berhubung dengan sel dengan input tidak sah. Opsyen \"Warisan\" menggunakan seting daripada sifat \"Penjajaran mesej ralat\".",
    // "Sets the location of error messages for questions nested in detail sections. The \"Inherit\" option applies the setting from the \"Error message alignment\" property."
    detailErrorLocation: "Menetapkan lokasi mesej ralat untuk soalan yang bersarang dalam bahagian terperinci. Pilihan \"Mewarisi\" menggunakan tetapan daripada sifat \"Penjajaran mesej ralat\".",
    // "When the \"Prevent duplicate responses\" property is enabled, a respondent attempting to submit a duplicate entry will receive the following error message."
    keyDuplicationError: "Apabila sifat \"Mencegah respons pendua\" didayakan, responden yang cuba menyerahkan entri pendua akan menerima mesej ralat berikut.",
    matrixdropdown: {
      // [Auto-translated] "When the \"Prevent duplicate responses\" property is enabled for a matrix column, a respondent attempting to submit a duplicate entry will receive the following error message."
      keyDuplicationError: "Apabila sifat \"Cegah respons pendua\" didayakan untuk lajur matriks, responden yang cuba menyerahkan entri pendua akan menerima mesej ralat berikut."
    },
    // [Auto-translated] "Allows you to calculate total values based on an expression. The expression can include basic calculations (`{q1_id} + {q2_id}`), Boolean expressions (`{age} > 60`) and functions ('iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc.)."
    totalExpression: "Membolehkan anda mengira jumlah nilai berdasarkan ungkapan. Ungkapan ini boleh termasuk pengiraan asas ('{q1_id} + {q2_id}'), Ungkapan Boolean ('{age} > 60') dan fungsi ('iif()', 'hari ini()', 'umur()', 'min()', 'max()', 'avg()', dll.).",
    // "Reference a column ID to require a user to provide a unique response for each question within the specified column."
    keyName: "Jika lajur yang ditentukan mengandungi nilai yang sama, tinjauan akan membuang ralat \"Nilai kunci bukan unik\".",
    // "Type a subtitle."
    description: "Taipkan sari kata.",
    // [Auto-translated] "Choose a language to begin creating your survey. To add a translation, switch to a new language and translate the original text here or in the Translations tab."
    locale: "Pilih bahasa untuk mula mencipta tinjauan anda. Untuk menambah terjemahan, tukar kepada bahasa baru dan terjemahkan teks asal di sini atau dalam tab Terjemahan.",
    // "Sets the location of a detail section in relation to a row. Choose from: \"None\" - no detail section is added; \"Under the row\" - a detail section is placed under each row of the matrix; \"Under the row, display one detail section only\" - a detail section is displayed under a single row only, the remaining sections are collapsed."
    detailPanelMode: "Mengesetkan lokasi seksyen butiran berhubung dengan baris. Pilih daripada: \"Tiada\" - tiada pengembangan ditambah; \"Di bawah baris\" - pengembangan baris diletakkan di bawah setiap baris matriks; \"Di bawah baris, paparkan pengembangan satu baris sahaja\" - pengembangan dipaparkan di bawah satu baris sahaja, pengembangan baris yang tinggal runtuh.",
    // "Choose from: \"None\" - image maintains its original size; \"Contain\" - image is resized to fit while maintaining its aspect ratio; \"Cover\" - image fills the entire box while maintaining its aspect ratio; \"Fill\" - image is stretched to fill the box without maintaining its aspect ratio."
    imageFit: "Pilih daripada: \"Tiada\" - imej mengekalkan saiz asalnya; \"Mengandungi\" - imej diubah saiznya agar sesuai sambil mengekalkan nisbah aspeknya; \"Cover\" - imej mengisi keseluruhan kotak sambil mengekalkan nisbah aspeknya; \"Isian\" - imej diregangkan untuk mengisi kotak tanpa mengekalkan nisbah aspeknya.",
    // "The \"Inherit\" option applies a survey-level setting (\"Disabled\" by default)."
    autoGrow: "Secara beransur-ansur meningkatkan ketinggian medan input apabila data dimasukkan. Membatalkan seting \"Ketinggian medan input (dalam garisan)\".",
    // [Auto-translated] "The \"Inherit\" option applies a survey-level setting (\"Enabled\" by default)."
    allowResize: "Pilihan \"Warisi\" menggunakan tetapan peringkat tinjauan (\"Didayakan\" secara lalai).",
    // [Auto-translated] "A time interval in seconds after which the survey auto-advances to the \"Thank You\" page. When set to 0, counts the time spent on the survey."
    timeLimit: "Selang masa dalam beberapa saat selepas itu tinjauan maju secara automatik ke halaman \"Terima kasih\". Apabila ditetapkan kepada 0, mengira masa yang dihabiskan untuk tinjauan.",
    // [Auto-translated] "A time interval in seconds after which the survey auto-advances to the next page. Hides the \"Previous\" navigation button. When set to 0, counts the time spent on the current page."
    timeLimitPerPage: "Selang masa dalam beberapa saat selepas itu tinjauan maju secara automatik ke halaman seterusnya. Menyembunyikan butang navigasi \"Sebelumnya\". Apabila ditetapkan kepada 0, mengira masa yang dihabiskan pada halaman semasa.",
    // [Auto-translated] "Enable this option to trigger validation when a user focuses on an empty input field and then leaves it without making any changes."
    validateVisitedEmptyFields: "Dayakan pilihan ini untuk mencetuskan pengesahan apabila pengguna memfokuskan pada medan input kosong dan kemudian meninggalkannya tanpa membuat sebarang perubahan.",
    page: {
      // "A page ID that is not visible to respondents."
      name: "ID halaman yang tidak dapat dilihat oleh responden.",
      // "Type a page subtitle."
      description: "Taipkan sari kata halaman.",
      // "A caption displayed on a navigation button in the progress bar or table of contents (TOC). If you leave this field empty, the navigation button will use the page title or page name. To enable the progress bar or TOC, go to \"Survey\" → \"Navigation\"."
      navigationTitle: "Kapsyen yang dipaparkan pada butang navigasi dalam bar kemajuan atau jadual kandungan (TOC). Jika anda membiarkan medan ini kosong, butang navigasi akan menggunakan tajuk halaman atau nama halaman. Untuk mendayakan bar kemajuan atau TOC, pergi ke \"Tinjauan\" → \"Navigasi\".",
      // "A time interval in seconds after which the survey auto-advances to the next page. Hides the \"Previous\" navigation button. When set to 0, counts the time spent on the current page."
      timeLimit: "Selang masa dalam beberapa saat selepas itu tinjauan secara automatik maju ke halaman seterusnya.",
      // "Use the magic wand icon to set a conditional rule that determines page visibility."
      visibleIf: "Gunakan ikon tongkat ajaib untuk menetapkan peraturan bersyarat yang menentukan keterlihatan halaman.",
      // [Auto-translated] "Use the magic wand icon to set a conditional rule that disables the read-only mode for the page."
      enableIf: "Gunakan ikon tongkat ajaib untuk menetapkan peraturan bersyarat yang menyahdayakan mod baca sahaja untuk halaman.",
      // "Use the magic wand icon to set a conditional rule that prevents survey submission unless at least one nested question has an answer."
      requiredIf: "Gunakan ikon tongkat ajaib untuk menetapkan peraturan bersyarat yang menghalang penyerahan tinjauan melainkan sekurang-kurangnya satu soalan tersarang mempunyai jawapan.",
      // "Applies to all questions within this page. When set to \"Hidden\", it also hides question descriptions. If you want to override this setting, define title alignment rules for individual questions or panels. The \"Inherit\" option applies the survey-level setting (\"Top\" by default)."
      questionTitleLocation: "Digunakan untuk semua soalan dalam halaman ini. Jika anda ingin mengubah seting ini, takrifkan peraturan penjajaran tajuk untuk soalan atau panel individu. Pilihan \"Warisan\" menggunakan tetapan peringkat tinjauan (\"Atas\" secara lalai).",
      // [Auto-translated] "Sets consistent width for question titles when they are aligned to the left of their question boxes. Accepts CSS values (px, %, in, pt, etc.)."
      questionTitleWidth: "Menetapkan lebar yang konsisten untuk tajuk soalan apabila ia dijajarkan di sebelah kiri kotak soalan mereka. Menerima nilai CSS (px, %, dalam, pt, dll.).",
      // "Sets the location of an error message in relation to the question with invalid input. Choose between: \"Top\" - an error text is placed at the top of the question box; \"Bottom\" - an error text is placed at the bottom of the question box. The \"Inherit\" option applies the survey-level setting (\"Top\" by default)."
      questionErrorLocation: "Mengesetkan lokasi mesej ralat berhubung dengan soalan dengan input tidak sah. Pilih antara: \"Atas\" - teks ralat diletakkan di bahagian atas kotak soalan; \"Bawah\" - teks ralat diletakkan di bahagian bawah kotak soalan. Pilihan \"Warisan\" menggunakan tetapan peringkat tinjauan (\"Atas\" secara lalai).",
      // "Keeps the original order of questions or randomizes them. The \"Inherit\" option applies the survey-level setting (\"Original\" by default). The effect of this setting is only visible in the Preview tab."
      questionOrder: "Mengekalkan susunan soalan asal atau rawak mereka. Pilihan \"Warisan\" menggunakan seting peringkat tinjauan (\"Asal\" secara lalai). Kesan seting ini hanya kelihatan dalam tab Pratonton.",
      // "Sets the visibility of navigation buttons on the page. The \"Inherit\" option applies the survey-level setting, which defaults to \"Visible\"."
      showNavigationButtons: "Mengesetkan keterlihatan butang navigasi pada halaman. Opsyen \"Warisan\" menggunakan seting aras tinjauan, yang lalai kepada \"Boleh Dilihat\".",
      // [Auto-translated] "This table lets you configure each grid column on the page. It automatically sets the width percentage for each column based on the maximum number of elements in a row. To customize the grid layout, manually adjust these values and define the title width for all questions in each column."
      gridLayoutColumns: "Jadual ini membolehkan anda mengkonfigurasi setiap lajur grid pada halaman. Ia secara automatik menetapkan peratusan lebar untuk setiap lajur berdasarkan bilangan maksimum elemen dalam baris. Untuk menyesuaikan tataletak grid, laraskan nilai ini secara manual dan takrifkan lebar tajuk untuk semua soalan dalam setiap lajur.",
      // [Auto-translated] "Specifies how questions on this page appear when they are read-only. \"Read-Only\" displays the questions with their usual input controls, but disabled for editing. \"View\" displays answers as text or other non-interactive elements. \"Inherit\" uses the mode set for the survey (\"Read-Only\" by default)."
      readOnlyMode: "Menentukan bagaimana soalan pada halaman ini muncul apabila ia hanya baca. \"Baca Hanya\" memaparkan soalan dengan kawalan input biasa mereka, tetapi dinyahaktifkan untuk penyuntingan. \"Lihat\" memaparkan jawapan sebagai teks atau elemen bukan interaktif lain. \"Warisan\" menggunakan mod yang ditetapkan untuk tinjauan (\"Baca Hanya\" secara lalai)."
    },
    // [Auto-translated] "Sets the location of a timer on a page."
    timerLocation: "Menetapkan lokasi pemasa pada halaman.",
    // "Choose from: \"Locked\" - users cannot expand or collapse entries; \"Collapse all\" - all entries start in a collapsed state; \"Expand all\" - all entries start in an expanded state; \"First expanded\" - only the first entry is initially expanded. Applies if \"Entry display mode\" is set to \"List\" and the \"Entry title pattern\" property is specified."
    panelsState: "Pilih daripada: \"Dikunci\" - pengguna tidak boleh mengembangkan atau meruntuhkan panel; \"Runtuhkan semua\" - semua panel bermula dalam keadaan runtuh; \"Kembangkan semua\" - semua panel bermula dalam keadaan yang diperluaskan; \"Pertama diperluaskan\" - hanya panel pertama yang pada mulanya diperluaskan.",
    // [Auto-translated] "Enter a shared property name within the array of objects that contains the image or video file URLs you want to display in the choice list."
    imageLinkName: "Masukkan nama sifat dikongsi dalam tatasusunan objek yang mengandungi URL fail imej atau video yang anda ingin paparkan dalam senarai pilihan.",
    // "The left value serves as an item ID used in conditional rules, the right value is displayed to respondents."
    choices: "Nilai kiri berfungsi sebagai ID item yang digunakan dalam peraturan bersyarat, nilai yang betul dipaparkan kepada responden.",
    // [Auto-translated] "Type a user-friendly title to display."
    title: "Taipkan tajuk mesra pengguna untuk dipaparkan.",
    // [Auto-translated] "Ensures that users won't complete the survey until files are uploaded."
    waitForUpload: "Memastikan pengguna tidak akan melengkapkan tinjauan sehingga fail dimuat naik.",
    // [Auto-translated] "Accepts CSS values (px, %, in, pt, etc.)."
    minWidth: "Menerima nilai CSS (px, %, dalam, pt, dll.).",
    // [Auto-translated] "Accepts CSS values (px, %, in, pt, etc.)."
    maxWidth: "Menerima nilai CSS (px, %, dalam, pt, dll.).",
    // "Accepts CSS values (px, %, in, pt, etc.)."
    width: "Menerima nilai CSS (px, %, dalam, pt, dll.).",
    // [Auto-translated] "A join identifier is a custom key that you can assign to several questions to link them together and sync their values. These values will be merged into a single array or object and stored in survey results using the key as the property name."
    valueName: "Pengecam sertai ialah kunci tersuai yang boleh anda tetapkan kepada beberapa soalan untuk memautkannya bersama dan menyegerakkan nilainya. Nilai-nilai ini akan digabungkan ke dalam tatasusunan atau objek tunggal dan disimpan dalam hasil tinjauan menggunakan kunci sebagai nama sifat.",
    // [Auto-translated] "A value displayed in HTML questions and in the dynamic titles and descriptions of survey elements when the question value is empty."
    defaultDisplayValue: "Nilai yang dipaparkan dalam soalan HTML dan dalam tajuk dinamik dan perihalan elemen tinjauan apabila nilai soalan kosong.",
    // [Auto-translated] "In single- and multiple-selection question types, each choice option has an ID and display value. When selected, this setting shows a display value instead of an ID value in HTML questions and dynamic titles and descriptions of survey elements."
    useDisplayValuesInDynamicTexts: "Dalam jenis soalan pilihan tunggal dan berbilang pilihan, setiap pilihan pilihan mempunyai ID dan nilai paparan. Apabila dipilih, seting ini menunjukkan nilai paparan dan bukannya nilai ID dalam soalan HTML dan tajuk dinamik serta perihalan unsur tinjauan.",
    // "Choose whether or not to clear question values hidden by conditional logic and when to do it. The \"Inherit\" option applies the survey-level setting (\"Upon survey completion\" by default)."
    clearIfInvisible: "Pilih sama ada untuk mengosongkan nilai soalan yang tersembunyi oleh logik bersyarat dan bila untuk melakukannya. Pilihan \"Warisan\" menggunakan tetapan peringkat tinjauan (\"Setelah selesai tinjauan\" secara lalai).",
    // "Choose from: \"All\" - copies all choice options from the selected question; \"Selected\" - dynamically copies only selected choice options; \"Unselected\" - dynamically copies only unselected choice options. The \"None\" and \"Other\" options are copied by default if enabled in the source question."
    choicesFromQuestionMode: "Pilih daripada: \"Semua\" - menyalin semua pilihan pilihan daripada soalan yang dipilih; \"Dipilih\" - secara dinamik hanya menyalin pilihan pilihan yang dipilih; \"Tidak dipilih\" - secara dinamik menyalin hanya pilihan pilihan yang tidak dipilih. Pilihan \"Tiada\" dan \"Lain-lain\" disalin secara lalai jika didayakan dalam soalan sumber.",
    // [Auto-translated] "In single- and multiple-selection question types, each choice option has an ID and display value. This setting specifies which matrix column or panel question should provide the IDs."
    choiceValuesFromQuestion: "Dalam jenis soalan pilihan tunggal dan berbilang pilihan, setiap pilihan pilihan mempunyai ID dan nilai paparan. Seting ini menentukan lajur matriks atau soalan panel yang harus menyediakan ID.",
    // [Auto-translated] "In single- and multiple-selection question types, each choice option has an ID and display value. This setting specifies which matrix column or panel question should provide the display texts."
    choiceTextsFromQuestion: "Dalam jenis soalan pilihan tunggal dan berbilang pilihan, setiap pilihan pilihan mempunyai ID dan nilai paparan. Seting ini menentukan lajur matriks atau soalan panel yang harus menyediakan teks paparan.",
    // [Auto-translated] "Select to let respondents add their own choices if the desired option isn't available in the dropdown. Custom choices will only be stored temporarily for the duration of the current browser session."
    allowCustomChoices: "Pilih untuk membenarkan responden menambah pilihan mereka sendiri jika pilihan yang dikehendaki tidak tersedia dalam menu lungsur. Pilihan tersuai hanya akan disimpan buat sementara waktu sepanjang sesi penyemak imbas semasa.",
    // [Auto-translated] "When selected, users can include additional input in a separate comment box."
    showOtherItem: "Apabila dipilih, pengguna boleh memasukkan input tambahan dalam kotak komen berasingan.",
    // "Displays each special choice option (\"None\", \"Other\", \"Select All\") on a new line, even when using a multiple-column layout."
    separateSpecialChoices: "Memaparkan setiap pilihan pilihan khas (\"Tiada\", \"Lain\", \"Pilih Semua\") pada baris baru, walaupun menggunakan tataletak berbilang lajur.",
    // [Auto-translated] "Specify the location within the service dataset where the target array of objects is located. Leave empty if the URL already points to the array."
    path: "Tentukan lokasi dalam set data perkhidmatan yang lokasi tatasusunan sasaran objek. Biarkan kosong jika URL telah menuding ke tatasusunan.",
    choicesbyurl: {
      // "Enter a uniform property name within the array of objects whose value will be stored as a response in survey results."
      valueName: " "
    },
    // [Auto-translated] "Enter a uniform property name within the array of objects that contains the values you want to display in the choice list."
    titleName: "Masukkan nama sifat seragam dalam tatasusunan objek yang mengandungi nilai yang anda ingin paparkan dalam senarai pilihan.",
    // [Auto-translated] "Select to allow the service to return an empty response or array."
    allowEmptyResponse: "Pilih untuk membenarkan perkhidmatan mengembalikan respons atau tatasusunan kosong.",
    // [Auto-translated] "Use the magic wand icon to set a conditional rule that determines the visibility of all choice options."
    choicesVisibleIf: "Gunakan ikon tongkat ajaib untuk menetapkan peraturan bersyarat yang menentukan keterlihatan semua pilihan pilihan.",
    // [Auto-translated] "The left value serves as an item ID used in conditional rules, the right value is displayed to respondents."
    rateValues: "Nilai kiri berfungsi sebagai ID item yang digunakan dalam peraturan bersyarat, nilai yang betul dipaparkan kepada responden.",
    rating: {
      // "\"Auto\" selects between the \"Buttons\" and \"Dropdown\" modes based on the available width. When the width is insufficient to display buttons, the question displays a dropdown."
      displayMode: "\"Auto\" memilih antara mod \"Butang\" dan \"Dropdown\" berdasarkan lebar yang tersedia. Apabila lebar tidak mencukupi untuk memaparkan butang, soalan memaparkan menu lungsur."
    },
    // [Auto-translated] "Allows you to connect questions that produce results in different formats. When such questions are linked together using a join identifier, this shared property stores selected question values."
    valuePropertyName: "Membolehkan anda menyambungkan soalan yang menghasilkan hasil dalam format yang berbeza. Apabila soalan tersebut dipautkan bersama menggunakan pengecam cantuman, sifat kongsi ini menyimpan nilai soalan terpilih.",
    // [Auto-translated] "Select if you want to update the drop-down menu contents to match the search query that a user is typing in the input field."
    searchEnabled: "Pilih jika anda ingin mengemas kini kandungan menu juntai bawah agar sepadan dengan pertanyaan carian yang pengguna menaip dalam medan input.",
    // [Auto-translated] "A value to save in survey results when respondents give a positive answer."
    valueTrue: "Nilai untuk menyimpan hasil tinjauan apabila responden memberikan jawapan yang positif.",
    // [Auto-translated] "A value to save in survey results when respondents give a negative answer."
    valueFalse: "Nilai untuk menyimpan hasil tinjauan apabila responden memberikan jawapan negatif.",
    // [Auto-translated] "It's not recommended that you disable this option as it overrides the Preview image and makes it hard for a user to understand whether the files have been uploaded."
    showPreview: "Anda tidak disyorkan untuk menyahdayakan pilihan ini kerana ia mengatasi imej Pratonton dan menyukarkan pengguna untuk memahami sama ada fail telah dimuat naik.",
    // [Auto-translated] "Adds a dropdown to each ranked choice to set its position without dragging."
    rankDropdownEnabled: "Menambah menu lungsur pada setiap pilihan berperingkat untuk menetapkan kedudukannya tanpa menyeret.",
    // [Auto-translated] "Enable to rank only selected choices. Users will drag selected items from the choice list to order them within the ranking area."
    selectToRankEnabled: "Membolehkan untuk menilai pilihan yang dipilih sahaja. Pengguna akan menyeret item terpilih dari senarai pilihan untuk memesannya dalam kawasan kedudukan.",
    // [Auto-translated] "Enter a list of choices that will be suggested to the respondent during input."
    dataList: "Masukkan senarai pilihan yang akan dicadangkan kepada responden semasa input.",
    // [Auto-translated] "The setting only resizes the input fields and doesn't affect the width of the question box."
    inputSize: "Seting hanya mengubah saiz medan input dan tidak mempengaruhi lebar kotak soalan.",
    // [Auto-translated] "Sets consistent width for all item labels. Accepts CSS values (px, %, in, pt, etc.)."
    itemTitleWidth: "Menetapkan lebar yang konsisten untuk semua label item. Menerima nilai CSS (px, %, dalam, pt, dll.).",
    // "Select how to align input value within the field. The default setting \"Auto\" aligns the input value to the right if currency or numeric masking is applied and to the left if not."
    inputTextAlignment: "Pilih cara untuk menjajarkan nilai input dalam medan. Seting lalai \"Auto\" menjajarkan nilai input ke kanan jika mata wang atau topeng angka digunakan dan ke kiri jika tidak.",
    // [Auto-translated] "Serves as a substitute when the image cannot be displayed on a user's device and for accessibility purposes."
    altText: "Berfungsi sebagai pengganti apabila imej tidak boleh dipaparkan pada peranti pengguna dan untuk tujuan kebolehcapaian.",
    // "Defines the color of the selected emoji when the Rating icon type is set to \"Smileys\". Choose between: \"Default\" - the selected emoji appears in default survey color; \"Scale\" - the selected emoji inherits color from the rating scale."
    rateColorMode: "Mentakrifkan warna emoji yang dipilih apabila jenis ikon Penarafan ditetapkan kepada \"Smileys\". Pilih antara: \"Lalai\" - emoji yang dipilih muncul dalam warna tinjauan lalai; \"Skala\" - emoji yang dipilih mewarisi warna dari skala penarafan.",
    expression: {
      // "An expression ID that is not visible to respondents."
      name: "ID ungkapan yang tidak kelihatan kepada responden.",
      // "Type an expression subtitle."
      description: "Taipkan sari kata ungkapan.",
      // "An expression can include basic calculations (`{q1_id} + {q2_id}`), conditions (`{age} > 60`), and functions ('iif()`, `today()`, `age()`, `min()`, `max()`, `avg()`, etc.)."
      expression: "Ungkapan boleh termasuk pengiraan asas ('{q1_id} + {q2_id}'), syarat ('{age} > 60'), dan fungsi ('iif()', 'hari ini()', 'umur()', 'min()', 'max()', 'pur()', dll.)."
    },
    // "Select to store the \"Other\" option value as a separate property in survey results."
    storeOthersAsComment: "Pilih untuk menyimpan nilai pilihan \"Lain-lain\" sebagai harta berasingan dalam hasil tinjauan.",
    // [Auto-translated] "Use {0} as a placeholder for the actual value."
    format: "Gunakan {0} sebagai ruang letak untuk nilai sebenar.",
    // [Auto-translated] "Select \"Custom\" to add your own file extensions on top of the predefined categories."
    acceptedCategories: "Pilih \"Tersuai\" untuk menambah sambungan fail anda sendiri di atas kategori yang telah ditetapkan.",
    // [Auto-translated] "Enter file extensions separated by commas (e.g., .csv, .xml)."
    acceptedTypes: "Masukkan sambungan fail yang dipisahkan dengan koma (cth, .csv, .xml).",
    // [Auto-translated] "Arranges choice options in a multi-column layout. When set to 0, the options are displayed in a single line. Applies only to columns with \"Cell input type\" set to Radio Button Group or Checkboxes."
    columnColCount: "Menyusun pilihan pilihan dalam susun atur berbilang lajur. Apabila ditetapkan kepada 0, pilihan dipaparkan dalam satu baris. Digunakan hanya untuk lajur dengan \"Jenis input sel\" ditetapkan kepada Kumpulan Butang Radio atau Kotak Semak.",
    // [Auto-translated] "Select the data type that the user's browser can retrieve. This data is sourced either from past values entered by the user or from pre-configured values if any have been saved by the user for autocompletion."
    autocomplete: "Pilih jenis data yang boleh diambil oleh penyemak imbas pengguna. Data ini diperoleh sama ada daripada nilai lepas yang dimasukkan oleh pengguna atau daripada nilai prakonfigurasi jika ada yang telah disimpan oleh pengguna untuk pelengkapan automatik.",
    // "Applies when \"File source type\" is \"Local file\" or when camera is unavailable"
    filePlaceholder: "Digunakan apabila \"Jenis sumber\" ialah \"Fail tempatan\" atau apabila kamera tidak tersedia",
    // "Applies when \"File source type\" is \"Camera\"."
    photoPlaceholder: "Digunakan apabila \"Jenis sumber\" ialah \"Kamera\".",
    // "Applies when \"File source type\" is \"Local file or camera\"."
    fileOrPhotoPlaceholder: "Digunakan apabila \"Jenis sumber\" ialah \"Fail atau kamera tempatan\".",
    // "Arranges choice options in a multi-column layout. When set to 0, the options are displayed in a single line."
    colCount: "Mengatur pilihan pilihan dalam susun atur berbilang lajur. Apabila ditetapkan kepada 0, pilihan dipaparkan dalam satu baris.",
    multipletext: {
      // [Auto-translated] "Arranges text boxes in a multi-column layout."
      colCount: "Menyusun kotak teks dalam susun atur berbilang lajur."
    },
    masksettings: {
      // "Select if you want to store the question value with an applied mask in survey results."
      saveMaskedValue: "Pilih jika anda ingin menyimpan nilai soalan dengan topeng yang digunakan dalam hasil tinjauan."
    },
    regionalformat: {
      // [Auto-translated] "A region whose formats apply to date-time, numeric, and currency input masks. If not specified, the survey language is used."
      locale: "Wilayah yang formatnya digunakan untuk topeng tarikh-masa, nombor, dan mata wang. Jika tidak dinyatakan, bahasa tinjauan digunakan.",
      // [Auto-translated] "Overrides the region's date format used in input masks. The pattern can contain separator characters and the following placeholders:<br>`m` - Month number.<br>`mm` - Month number, with a leading zero for single-digit values.<br>`d` - Day of the month.<br>`dd` - Day of the month, with a leading zero for single-digit values.<br>`yy` - The last two digits of the year.<br>`yyyy` - Four-digit year."
      datePattern: "Mengatasi format tarikh rantau yang digunakan dalam topeng input. Corak boleh mengandungi aksara pemisah dan tempat letak berikut: <br>'m' - Nombor bulan.<br> 'mm' - Nombor bulan, dengan sifar di hadapan untuk nilai satu digit. <br>'d' - Hari dalam bulan. <br>'dd' - Hari dalam bulan, dengan sifar di hadapan untuk nilai satu digit. <br>'yy' - Dua digit terakhir dalam tahun. <br>'yyyy' - Tahun empat digit.",
      // [Auto-translated] "Overrides the region's time format used in input masks. The pattern can contain separator characters and the following placeholders:<br>`H` - Hours in 24-hour format.<br>`HH` - Hours in 24-hour format, with a leading zero for single-digit values.<br>`h` - Hours in 12-hour format.<br>`hh` - Hours in 12-hour format, with a leading zero for single-digit values.<br>`MM` - Minutes.<br>`ss` - Seconds.<br>`TT` - 12-hour clock period in uppercase (AM/PM).<br>`tt` - 12-hour clock period in lowercase (am/pm)."
      timePattern: "Menggantikan format masa rantau yang digunakan dalam topeng input. Corak ini boleh mengandungi aksara pemisah dan tempat letak berikut: <br>'H' - Jam dalam format 24 jam.<br> 'HH' - Jam dalam format 24 jam, dengan sifar di hadapan untuk nilai satu digit. <br>'h' - Jam dalam format 12 jam. <br>'hh' - Jam dalam format 12 jam, dengan sifar di hadapan untuk nilai satu digit. <br>'MM' - Minit. <br>'ss' - <br>Saat. 'TT' - Tempoh jam 12 jam dalam huruf besar (AM/PM). <br>'tt' - Tempoh jam 12 jam dalam huruf kecil (AM/PM).",
      // [Auto-translated] "Overrides the symbol the region uses to separate the fractional part from the integer part of a displayed number in input masks."
      decimalSeparator: "Menggantikan simbol yang digunakan oleh wilayah untuk memisahkan bahagian pecahan daripada bahagian integer nombor yang dipaparkan dalam topeng input.",
      // [Auto-translated] "Overrides the symbol the region uses to separate the digits of a large number into groups of three in input masks."
      thousandsSeparator: "Menggantikan simbol yang digunakan oleh wilayah untuk memisahkan digit nombor besar kepada kumpulan tiga dalam topeng input.",
      // [Auto-translated] "Overrides the region's currency symbol or code used in input masks."
      currencySymbol: "Menggantikan simbol mata wang rantau atau kod yang digunakan dalam topeng input.",
      // [Auto-translated] "Overrides the region's currency pattern used in input masks. The pattern can contain the following placeholders:<br>`@` - Currency symbol or code.<br>`#` - Number.<br>`-` - Position of the minus sign in negative values (if omitted, the minus sign is placed at the beginning)."
      currencyPattern: "Menggantikan corak mata wang rantau yang digunakan dalam topeng input. Corak boleh mengandungi tempat berikut: <br>'@' - Simbol atau kod mata wang.<br> '#' - Nombor. <br>'-' - Kedudukan tanda tolak dalam nilai negatif (jika diabaikan, tanda tolak diletakkan di permulaan)."
    },
    patternmask: {
      // "The pattern can contain string literals and the following placeholders: `9` - for a digit; `a` - for an upper- or lower-case letter; `#` - for a digit or an upper- or lower-case letter. Use backslash `\\` to escape a character."
      pattern: "Corak boleh mengandungi literal rentetan dan ruang letak berikut: '9' - untuk digit; 'a' - untuk huruf besar atau kecil; '#' - untuk digit atau huruf besar atau huruf kecil. Gunakan tindak balas '\\' untuk melarikan diri daripada watak."
    },
    datetimemask: {
      // "The pattern can contain separator characters and the following placeholders:<br>`m` - Month number.<br>`mm` - Month number, with leading zero for single-digit values.<br>`d` - Day of the month.<br>`dd` - Day of the month, with leading zero for single-digit values.<br>`yy` - The last two digits of the year.<br>`yyyy` - Four-digit year.<br>`H` - Hours in 24-hour format.<br>`HH` - Hours in 24-hour format, with leading zero for single-digit values.<br>`h` - Hours in 12-hour format.<br>`hh` - Hours in 12-hour format, with leading zero for single-digit values.<br>`MM` - Minutes.<br>`ss` - Seconds.<br>`TT` - 12-hour clock period in upper case (AM/PM).<br>`tt` - 12-hour clock period in lower case (am/pm)."
      pattern: "Corak boleh mengandungi aksara pemisah dan ruang letak berikut:<br>'m' - Nombor bulan.<br>'mm' - Nombor bulan, dengan sifar awalan untuk nilai satu digit. <br>'d' - Hari dalam bulan. <br>'dd' - Hari dalam bulan, dengan sifar utama untuk nilai satu digit. <br>'yy' - Dua digit terakhir tahun ini. <br>'yyyy' - Tahun empat angka. <br>'H' - Jam dalam format 24 jam. <br>'HH' - Jam dalam format 24 jam, dengan sifar utama untuk nilai satu digit. <br>'h' - Jam dalam format 12 jam. <br>'hh' - Jam dalam format 12 jam, dengan sifar utama untuk nilai satu digit. <br>'MM' - Minit. <br>'ss' - Saat. <br>'TT' - Tempoh jam 12 jam dalam kes atas (AM / PM). <br>'TT' - Tempoh jam 12 jam dalam kes yang lebih rendah (AM / PM)."
    },
    numericmask: {
      // "A symbol used to separate the fractional part from the integer part of a displayed number."
      decimalSeparator: "Simbol yang digunakan untuk memisahkan bahagian pecahan daripada bahagian integer bagi nombor yang dipaparkan.",
      // "A symbol used to separate the digits of a large number into groups of three."
      thousandsSeparator: "Simbol yang digunakan untuk memisahkan digit nombor besar ke dalam kumpulan tiga.",
      // "Limits how many digits to retain after the decimal point for a displayed number."
      precision: "Hadkan bilangan digit untuk dikekalkan selepas titik perpuluhan bagi nombor yang dipaparkan.",
      // [Auto-translated] "Displays trailing zeros in the fractional part up to the specified precision. For example, with a precision of 2, an input value of 1.2 is displayed as 1.20."
      showTrailingZeros: "Memaparkan sifar di belakang dalam bahagian pecahan sehingga ketepatan yang ditentukan. Sebagai contoh, dengan ketepatan 2, nilai input 1.2 dipaparkan sebagai 1.20."
    },
    currencymask: {
      // [Auto-translated] "A currency symbol or code displayed with the value. The region's symbol is used by default. Clear this property to display no symbol."
      currencySymbol: "Simbol mata wang atau kod yang dipaparkan bersama nilai tersebut. Simbol wilayah digunakan secara lalai. Kosongkan sifat ini untuk tidak memaparkan sebarang simbol.",
      // [Auto-translated] "Specifies the positions of the number, currency symbol, and minus sign. The pattern can contain the following placeholders:<br>`@` - Currency symbol or code.<br>`#` - Number.<br>`-` - Position of the minus sign in negative values (if omitted, the minus sign is placed at the beginning)."
      currencyPattern: "Menentukan kedudukan nombor, simbol mata wang, dan tanda tolak. Corak boleh mengandungi tempat berikut: <br>'@' - Simbol atau kod mata wang.<br> '#' - Nombor. <br>'-' - Kedudukan tanda tolak dalam nilai negatif (jika diabaikan, tanda tolak diletakkan di permulaan)."
    },
    theme: {
      // "This setting applies only to questions outside of a panel."
      isPanelless: "Tetapan ini hanya digunakan pada soalan di luar panel.",
      // "Sets a supplementary color that highlights key survey elements."
      primaryColor: "Menetapkan warna tambahan yang menyerlahkan elemen tinjauan utama.",
      // "Adjusts the transparency of panels and question boxes relative to the survey background."
      panelBackgroundTransparency: "Melaraskan ketelusan panel dan kotak soalan berbanding dengan latar belakang tinjauan.",
      // "Adjusts the transparency of input elements relative to the survey background."
      questionBackgroundTransparency: "Melaraskan ketelusan elemen input berbanding dengan latar belakang tinjauan.",
      // "Sets the corner radius for all rectangular elements. Enable the Advanced Mode if you want to set individual corner radius values for input elements or panels and question boxes."
      cornerRadius: "Menetapkan jejari sudut untuk semua elemen segi empat tepat. Dayakan Mod Lanjutan jika anda ingin menetapkan nilai jejari sudut individu untuk elemen input atau panel dan kotak soalan.",
      // [Auto-translated] "Sets the main background color of the survey."
      "--sjs2-color-utility-surface-survey": "Menetapkan warna latar belakang utama tinjauan."
    },
    header: {
      // "The \"Same as container\" option auto-adjusts the header content area width to fit into the HTML element the survey is placed in."
      inheritWidthFrom: "Pilihan \"Sama seperti bekas\" melaraskan secara automatik lebar kawasan kandungan pengepala agar sesuai dengan elemen HTML tempat tinjauan diletakkan.",
      // [Auto-translated] "The width of the header area that contains the survey title and description, measured in pixels."
      textAreaWidth: "Lebar kawasan pengepala yang mengandungi tajuk dan perihalan tinjauan, diukur dalam piksel.",
      // [Auto-translated] "When enabled, the top of the survey overlays the bottom of the header."
      overlapEnabled: "Apabila didayakan, bahagian atas tinjauan menindih bahagian bawah pengepala.",
      // [Auto-translated] "When set to 0, the height is calculated automatically to accommodate the header's content."
      mobileHeight: "Apabila ditetapkan kepada 0, ketinggian dikira secara automatik untuk menampung kandungan pengepala."
    },
    // "The \"Same as container\" option auto-adjusts the progress bar area width to fit into the HTML element the survey is placed in."
    progressBarInheritWidthFrom: "Pilihan \"Sama seperti bekas\" melaraskan lebar kawasan bar kemajuan secara automatik agar sesuai dengan elemen HTML yang diletakkan dalam tinjauan.",
    // [Auto-translated] "Used when the 'Survey layout' is set to 'Single input field per page'. In this layout, the matrix is split so that each input field appears on a separate page. Use the {rowIndex} placeholder to insert auto numbering, {rowTitle} or {rowName} to reference the row's title or ID, and {row.columnid} to include the value of a specific matrix column."
    singleInputTitleTemplate: "Digunakan apabila 'Susun atur tinjauan' ditetapkan kepada 'Medan input tunggal setiap halaman'. Dalam susun atur ini, matriks dibahagikan supaya setiap medan input muncul pada halaman yang berasingan. Gunakan ruang letak {rowIndex} untuk memasukkan penomboran automatik, {rowTitle} atau {rowName} untuk merujuk tajuk atau ID baris dan {row.columnid} untuk memasukkan nilai lajur matriks tertentu."
  },
  // Properties
  p: {
    title: {
      // "title"
      name: "tajuk",
      // "Leave it empty, if it is the same as 'Name'"
      title: "Biarkan kosong, jika sama seperti 'Nama'"
    },
    // "Allow multiple selection"
    multiSelect: "Pilih berbilang",
    // "Show image and video captions"
    showLabel: "Tunjukkan label",
    // [Auto-translated] "Swap the order of Yes and No"
    swapOrder: "Tukar pesanan Ya dan Tidak",
    // [Auto-translated] "Value"
    value: "Nilai",
    // [Auto-translated] "Tab alignment"
    tabAlign: "Penjajaran tab",
    // [Auto-translated] "File source type"
    sourceType: "Jenis sumber fail",
    // [Auto-translated] "Default camera"
    cameraFacingMode: "Kamera lalai",
    // [Auto-translated] "Fit to container"
    fitToContainer: "Muat ke bekas",
    // [Auto-translated] "Set value expression"
    setValueExpression: "Mengesetkan ungkapan nilai",
    // "Description"
    description: "perihalan", // Auto-generated string
    // "Logo fit"
    logoFit: "Muat logo",
    // "Pages"
    pages: "halaman", // Auto-generated string
    // [Auto-translated] "Questions"
    questions: "Soalan", // Auto-generated string
    // "Triggers"
    triggers: "pencetus",
    // "Custom variables"
    calculatedValues: "Nilai dikira",
    // [Auto-translated] "Survey id"
    surveyId: "Id tinjauan", // Auto-generated string
    // [Auto-translated] "Survey post id"
    surveyPostId: "Id siaran tinjauan", // Auto-generated string
    // [Auto-translated] "Survey show data saving"
    surveyShowDataSaving: "Tinjauan menunjukkan penjimatan data", // Auto-generated string
    // "Question description alignment"
    questionDescriptionLocation: "Lokasi perihalan soalan",
    // "Progress bar type"
    progressBarType: "Jenis bar perkembangan", // Auto-generated string
    // [Auto-translated] "Show table of contents (TOC)"
    showTOC: "Tunjukkan jadual kandungan (TOC)",
    // [Auto-translated] "TOC alignment"
    tocLocation: "Penjajaran TOC",
    // "Question title pattern"
    questionTitlePattern: "Corak tajuk soalan", // Auto-generated string
    // "Survey width mode"
    widthMode: "Mod lebar",
    // [Auto-translated] "Show brand info"
    showBrandInfo: "Tunjukkan maklumat jenama", // Auto-generated string
    // "Use display values in dynamic texts"
    useDisplayValuesInDynamicTexts: "Guna nilai paparan dalam tajuk",
    // "Visible if"
    visibleIf: "Boleh dilihat jika", // Auto-generated string
    // "Default value expression"
    defaultValueExpression: "Ekspresi nilai lalai",
    // "Required if"
    requiredIf: "Diperlukan jika", // Auto-generated string
    // [Auto-translated] "Reset value if"
    resetValueIf: "Mengeset semula nilai jika",
    // [Auto-translated] "Set value if"
    setValueIf: "Setkan nilai jika",
    // "Validation rules"
    validators: "Pengesah",
    // "Bindings"
    bindings: "ikatan", // Auto-generated string
    // [Auto-translated] "Render as"
    renderAs: "Render sebagai", // Auto-generated string
    // [Auto-translated] "Attach original items"
    attachData: "Lampirkan item asal", // Auto-generated string
    // "Choices"
    choices: "pilihan",
    // "Choices by url"
    choicesByUrl: "Pilihan melalui URL", // Auto-generated string
    // "Currency"
    currency: "mata wang", // Auto-generated string
    // [Auto-translated] "Cell hint"
    cellHint: "Petunjuk sel", // Auto-generated string
    // [Auto-translated] "Total maximum fraction digits"
    totalMaximumFractionDigits: "Jumlah digit pecahan maksimum", // Auto-generated string
    // [Auto-translated] "Total minimum fraction digits"
    totalMinimumFractionDigits: "Jumlah digit pecahan minimum", // Auto-generated string
    // "Columns"
    columns: "lajur", // Auto-generated string
    // [Auto-translated] "Detail elements"
    detailElements: "Unsur terperinci", // Auto-generated string
    // [Auto-translated] "Allow adaptive actions"
    allowAdaptiveActions: "Benarkan tindakan penyesuaian", // Auto-generated string
    // "Default row value"
    defaultRowValue: "Nilai baris lalai", // Auto-generated string
    // [Auto-translated] "Auto-expand new row details"
    detailPanelShowOnAdding: "Kembangkan butiran baris baharu secara automatik",
    // [Auto-translated] "Choices lazy load enabled"
    choicesLazyLoadEnabled: "Pilihan beban malas didayakan", // Auto-generated string
    // [Auto-translated] "Choices lazy load page size"
    choicesLazyLoadPageSize: "Pilihan malas memuatkan saiz halaman", // Auto-generated string
    // [Auto-translated] "Input field component"
    inputFieldComponent: "Komponen medan input", // Auto-generated string
    // [Auto-translated] "Item component"
    itemComponent: "Komponen item", // Auto-generated string
    // "Min"
    min: "min", // Auto-generated string
    // "Max"
    max: "maks", // Auto-generated string
    // "Min value expression"
    minValueExpression: "Ekspresi nilai min", // Auto-generated string
    // "Max value expression"
    maxValueExpression: "Ekspresi nilai maks", // Auto-generated string
    // "Step"
    step: "langkah", // Auto-generated string
    // "Items for auto-suggest"
    dataList: "Senarai data",
    // "Input field width (in characters)"
    inputSize: "Saiz item",
    // [Auto-translated] "Item label width"
    itemTitleWidth: "Lebar label item",
    // [Auto-translated] "Input value alignment"
    inputTextAlignment: "Penjajaran nilai input",
    // [Auto-translated] "Elements"
    elements: "Unsur", // Auto-generated string
    // [Auto-translated] "Content"
    content: "Kandungan", // Auto-generated string
    // "Navigation title"
    navigationTitle: "Tajuk navigasi", // Auto-generated string
    // "Navigation description"
    navigationDescription: "Perihalan navigasi", // Auto-generated string
    // [Auto-translated] "Long tap"
    longTap: "Ketuk panjang", // Auto-generated string
    // "Expand input field dynamically"
    autoGrow: "Auto besarkan",
    // [Auto-translated] "Enable resize handle"
    allowResize: "Dayakan pemegang ubah saiz",
    // [Auto-translated] "Accept carriage return"
    acceptCarriageReturn: "Terima pulangan pengangkutan", // Auto-generated string
    // [Auto-translated] "Display mode"
    displayMode: "Mod paparan",
    // [Auto-translated] "Rate type"
    rateType: "Jenis kadar", // Auto-generated string
    // "Label"
    label: "label", // Auto-generated string
    // "Content mode"
    contentMode: "Mod kandungan",
    // "Image and thumbnail fit"
    imageFit: "Muat imej",
    // [Auto-translated] "Alt text"
    altText: "Teks alt",
    // "Height"
    height: "tinggi", // Auto-generated string
    // [Auto-translated] "Height on smartphones"
    mobileHeight: "Ketinggian pada telefon pintar",
    // "Pen color"
    penColor: "Warna pen", // Auto-generated string
    // "Background color"
    backgroundColor: "Warna latar belakang",
    // [Auto-translated] "Template elements"
    templateElements: "Unsur templat", // Auto-generated string
    // [Auto-translated] "Operator"
    operator: "Pengendali", // Auto-generated string
    // [Auto-translated] "Is variable"
    isVariable: "Adakah pembolehubah", // Auto-generated string
    // [Auto-translated] "Run expression"
    runExpression: "Jalankan ungkapan", // Auto-generated string
    // "Show caption"
    showCaption: "Tunjukkan kapsyen", // Auto-generated string
    // "Icon name"
    iconName: "Nama ikon", // Auto-generated string
    // "Icon size"
    iconSize: "Saiz ikon", // Auto-generated string
    // [Auto-translated] "Precision"
    precision: "Ketepatan", // Auto-generated string
    // [Auto-translated] "Matrix drag handle area"
    matrixDragHandleArea: "Kawasan pemegang seretan matriks", // Auto-generated string
    // [Auto-translated] "Background image"
    backgroundImage: "Imej latar belakang",
    // [Auto-translated] "Background image fit"
    backgroundImageFit: "Kesesuaian imej latar belakang", // Auto-generated string
    // [Auto-translated] "Background image attachment"
    backgroundImageAttachment: "Lampiran imej latar belakang", // Auto-generated string
    // [Auto-translated] "Background opacity"
    backgroundOpacity: "Kelegapan latar belakang", // Auto-generated string
    // [Auto-translated] "Enable rank dropdown"
    rankDropdownEnabled: "Aktifkan lungsur pangkat",
    // [Auto-translated] "Allow selective ranking"
    selectToRankEnabled: "Benarkan kedudukan terpilih",
    // [Auto-translated] "Ranking area alignment"
    selectToRankAreasLayout: "Penjajaran kawasan kedudukan",
    // [Auto-translated] "Text to show if all options are selected"
    selectToRankEmptyRankedAreaText: "Teks untuk ditunjukkan jika semua opsyen dipilih",
    // [Auto-translated] "Placeholder text for the ranking area"
    selectToRankEmptyUnrankedAreaText: "Teks ruang letak untuk kawasan penarafan",
    // [Auto-translated] "Allow camera access"
    allowCameraAccess: "Benarkan capaian kamera", // Auto-generated string
    // [Auto-translated] "Rating icon color mode"
    scaleColorMode: "Mod warna ikon penilaian",
    // [Auto-translated] "Smileys color scheme"
    rateColorMode: "Skema warna Smileys",
    // [Auto-translated] "Copy display value"
    copyDisplayValue: "Nilai paparan salin", // Auto-generated string
    // [Auto-translated] "Column span"
    effectiveColSpan: "Rentang lajur",
    // [Auto-translated] "Progress bar area width"
    progressBarInheritWidthFrom: "Lebar kawasan bar kemajuan",
    // [Auto-translated] "Theme name"
    themeName: "Nama tema"
  },
  theme: {
    // "Advanced mode"
    advancedMode: "Mod lanjutan",
    // "Page"
    pageTitle: "Fon tajuk halaman",
    // "Question box"
    questionTitle: "Fon tajuk soalan",
    // "Input element"
    editorPanel: "Unsur input",
    // [Auto-translated] "Lines"
    lines: "Garisan",
    // [Auto-translated] "Default"
    primaryDefaultColor: "Lalai",
    // [Auto-translated] "Hover"
    primaryDarkColor: "Hover",
    // [Auto-translated] "Selected"
    primaryLightColor: "Dipilih",
    // "Corner radius"
    cornerRadius: "Jejari penjuru",
    // [Auto-translated] "Default background"
    backcolor: "Latar belakang lalai",
    // [Auto-translated] "Hover background"
    hovercolor: "Latarbelakang penuding",
    // [Auto-translated] "Font color"
    fontColor: "Warna fon",
    // [Auto-translated] "Background color"
    backgroundColor: "Warna latar belakang",
    // [Auto-translated] "Default color"
    primaryForecolor: "Warna lalai",
    // [Auto-translated] "Disabled color"
    primaryForecolorLight: "Warna dinyahdayakan",
    // [Auto-translated] "Darker"
    borderDefault: "Gelap",
    // [Auto-translated] "Lighter"
    borderLight: "Lebih ringan",
    // [Auto-translated] "Font family"
    fontFamily: "Keluarga fon",
    // [Auto-translated] "Regular"
    fontWeightRegular: "Tetap",
    // [Auto-translated] "Heavy"
    fontWeightHeavy: "Berat",
    // [Auto-translated] "Semi-bold"
    fontWeightSemiBold: "Separa berani",
    // [Auto-translated] "Bold"
    fontWeightBold: "Berani",
    // [Auto-translated] "Color"
    color: "Warna",
    // [Auto-translated] "Placeholder color"
    placeholderColor: "Warna ruang letak",
    // [Auto-translated] "Size"
    size: "Saiz",
    // [Auto-translated] "Line height"
    lineHeight: "Ketinggian garisan",
    // [Auto-translated] "Opacity"
    opacity: "Kelegapan",
    // [Auto-translated] "X"
    boxShadowX: "X",
    // [Auto-translated] "Y"
    boxShadowY: "Y",
    // [Auto-translated] "Add Shadow Effect"
    boxShadowAddRule: "Menambah Kesan Bayang",
    // [Auto-translated] "Blur"
    boxShadowBlur: "Kabur",
    // [Auto-translated] "Spread"
    boxShadowSpread: "Penyebaran",
    // [Auto-translated] "Drop"
    boxShadowDrop: "Singgah",
    // [Auto-translated] "Inner"
    boxShadowInner: "Dalaman",
    names: {
      // [Auto-translated] "Default"
      default: "Lalai",
      // [Auto-translated] "Contrast"
      contrast: "Sebaliknya",
      // [Auto-translated] "Borderless"
      borderless: "Tanpa sempadan",
      // [Auto-translated] "Flat"
      flat: "Rata",
      // [Auto-translated] "Plain"
      plain: "Biasa",
      // [Auto-translated] "Soft"
      soft: "Lembut",
      // [Auto-translated] "3D"
      threedimensional: ".3D",
      // [Auto-translated] "Monochrome"
      monochrome: "Monokrom"
    },
    colors: {
      // [Auto-translated] "Teal"
      teal: "Teal",
      // [Auto-translated] "Blue"
      blue: "Blue",
      // [Auto-translated] "Purple"
      purple: "Ungu",
      // [Auto-translated] "Orchid"
      orchid: "Orchid",
      // [Auto-translated] "Tulip"
      tulip: "Tulip",
      // [Auto-translated] "Brown"
      brown: "Brown",
      // [Auto-translated] "Green"
      green: "Hijau",
      // [Auto-translated] "Gray"
      gray: "Kelabu"
    }
  },
  creatortheme: {
    // [Auto-translated] "Primary"
    "--sjs-primary-background-500": "Utama",
    // [Auto-translated] "Secondary"
    "--sjs-secondary-background-500": "Menengah",
    // [Auto-translated] "UI elements"
    userInterfaceBaseUnit: "Elemen UI",
    // [Auto-translated] "Font"
    fontScale: "Fon",
    names: {

    }
  },
  preset: {
    names: {
      // [Auto-translated] "Basic"
      basic: "Asas",
      // [Auto-translated] "Advanced"
      advanced: "Lanjutan",
      // [Auto-translated] "Expert"
      expert: "Pakar"
    },
    // [Auto-translated] "Preset applied"
    presetApplied: "Pratetap digunakan"
  },
  // Results of survey-core/linter, shown in the JSON tab. A message key is composed as
  linter: {
    // [Auto-translated] "Line: {0}. "
    lineNumber: "Baris: {0}.", // {0} 1-based line number, prefixes an entry of the error list
    fixes: {
      "choices/dead-source": {
        // [Auto-translated] "Use the suggested name"
        setName: "Gunakan nama yang dicadangkan"
      },
      "choices/duplicate": {
        // [Auto-translated] "Remove the repeated item"
        removeItem: "Buang item yang diulang"
      },
      "element/unknown-type": {
        // [Auto-translated] "Use the suggested type"
        setType: "Gunakan jenis yang dicadangkan"
      },
      "expression/unknown-function": {
        // [Auto-translated] "Use the suggested function"
        renameFunction: "Gunakan fungsi yang dicadangkan"
      },
      "mask/mismatch": {
        // [Auto-translated] "Use the suggested mask"
        setMaskType: "Gunakan topeng yang dicadangkan"
      },
      "name/duplicate": {
        // [Auto-translated] "Give the element a free name"
        renameElement: "Berikan elemen nama percuma"
      },
      "name/reserved": {
        // [Auto-translated] "Give the element a free name"
        renameElement: "Berikan elemen nama percuma"
      },
      "property/dead": {
        // [Auto-translated] "Remove the property"
        removeKey: "Buang sifat tersebut"
      },
      "property/invalid-value": {
        // [Auto-translated] "Use the nearest allowed value"
        clampToRange: "Gunakan nilai yang dibenarkan terdekat",
        // [Auto-translated] "Remove the property"
        removeKey: "Buang sifat tersebut",
        // [Auto-translated] "Use the suggested value"
        useAllowedValue: "Gunakan nilai yang dicadangkan"
      },
      "property/not-an-array": {
        // [Auto-translated] "Turn the value into a list"
        wrapInArray: "Tukar nilai menjadi senarai"
      },
      "property/required": {
        // [Auto-translated] "Give the element a name"
        setName: "Berikan elemen itu nama"
      },
      "property/unknown": {
        // [Auto-translated] "Remove the property"
        removeKey: "Buang sifat tersebut",
        // [Auto-translated] "Rename the property"
        renameKey: "Tukar nama hartanah"
      },
      "reference/unknown": {
        // [Auto-translated] "Use the suggested name"
        renameReference: "Gunakan nama yang dicadangkan",
        // [Auto-translated] "Use the suggested name"
        setKeyName: "Gunakan nama yang dicadangkan"
      },
      "trigger/unknown-target": {
        // [Auto-translated] "Use the suggested name"
        setName: "Gunakan nama yang dicadangkan"
      },
      "trigger/unknown-type": {
        // [Auto-translated] "Use the suggested type"
        setType: "Gunakan jenis yang dicadangkan"
      },
      "validator/unknown-type": {
        // [Auto-translated] "Use the suggested type"
        setType: "Gunakan jenis yang dicadangkan"
      }
    },
    messages: {
      "expression/syntax": {
        // [Auto-translated] "The expression \"{expression}\" cannot be parsed."
        unparsable: "Ungkapan \"{expression}\" tidak boleh diuraikan."
      },
      "reference/unknown": {
        // [Auto-translated] "\"{name}\" is not found - no question, panel, page, calculated value, or variable with that name exists."
        notFound: "\"{name}\" tidak ditemui - tiada soalan, panel, halaman, nilai terhitung, atau pembolehubah dengan nama itu wujud.",
        // [Auto-translated] "\"{segment}\" is not found in {containerType} \"{root}\" (reference: {name})."
        inContainer: "\"{segment}\" tidak ditemui dalam {containerType} \"{root}\" (rujukan: {name}).",
        // [Auto-translated] "\"{segment}\" is not found in the \"{scopePrefix}\" scope (reference: {name})."
        scopedUnknown: "\"{segment}\" tidak terdapat dalam skop \"{scopePrefix}\" (rujukan: {name}).",
        // [Auto-translated] "The keyName of \"{name}\" names \"{key}\" - \"{name}\" has no {keyNoun} with that name, so duplicate-key validation never runs."
        keyNameNotFound: "KeyName bagi \"{name}\" menamakan \"{key}\" - \"{name}\" tidak mempunyai {keyNoun} dengan nama itu, jadi pengesahan duplicate-key tidak pernah dijalankan.",
        // [Auto-translated] "\"{name}\" is not found."
        functionArgNotFound: "\"{name}\" tidak dijumpai."
      },
      "reference/self": {
        // [Auto-translated] "The {prop} of \"{name}\" references the element itself (reference: {reference})."
        selfReference: "{prop} dalam \"{name}\" merujuk kepada elemen itu sendiri (rujukan: {rujukan})."
      },
      "name/duplicate": {
        // [Auto-translated] "The name \"{name}\" is duplicated."
        elementNames: "Nama \"{name}\" diduplikasi.",
        // [Auto-translated] "The calculated value name \"{name}\" is already used by another calculated value."
        calculatedValueNames: "Nama nilai terkira \"{name}\" sudah digunakan oleh nilai terkira lain.",
        // [Auto-translated] "The calculated value \"{name}\" shares its name with another element, so one of them shadows the other."
        calculatedValueShadowsElement: "Nilai yang dikira \"{name}\" berkongsi namanya dengan elemen lain, jadi salah satu daripadanya membayangi elemen yang lain."
      },
      "name/shadowing": {
        // [Auto-translated] "The {nameKindText} \"{name}\" of this {ownerText} is also the built-in survey variable {{builtIn}} - the survey answers {{name}} first, so this one is unreachable in expressions."
        builtInVariable: "{nameKindText} \"{name}\" dalam {ownerText} ini juga merupakan pembolehubah tinjauan terbina dalam {{builtIn}} - tinjauan menjawab {{name}} terlebih dahulu, jadi yang ini tidak boleh dicapai dalam ungkapan.",
        // [Auto-translated] "The valueName \"{valueName}\" of \"{name}\" shares the value of {otherType} \"{otherName}\", which has no valueName of its own - \"{otherName}\" treats the fields \"{name}\" adds as unknown, and clearIncorrectValues() deletes them. Set its valueName to \"{valueName}\" too."
        valueNameShadowsElement: "valueName \"{valueName}\" dalam \"{name}\" berkongsi nilai {otherType} \"{otherName}\", yang tidak mempunyai valueName sendiri - \"{otherName}\" menganggap medan \"{name}\" ditambah sebagai tidak diketahui, dan clearIncorrectValues() memadamkannya. Tetapkan valueName-nya kepada \"{valueName}\" juga.",
        // [Auto-translated] "The row \"{key}\" of matrixdropdown \"{otherName}\" is also {sharedKeyText} \"{name}\" sharing its value - a cell object and a single value cannot both live under one key; the runtime keeps one and deletes the other."
        dropdownRowConflict: "Baris \"{key}\" dalam matrixdropdown \"{otherName}\" juga {sharedKeyText} \"{name}\" berkongsi nilainya - objek sel dan satu nilai tidak boleh berada di bawah satu kunci; runtime mengekalkan satu dan memadam yang lain.",
        // [Auto-translated] "The {type} \"{name}\" shares the data key \"{dataKey}\" with {otherType} \"{otherName}\" - it keeps {shapeText} there, while \"{otherName}\" keeps {otherShapeText}; one cannot hold the other's value, so clearIncorrectValues() deletes it."
        valueShapeConflict: "{type} \"{name}\" berkongsi kunci data \"{dataKey}\" dengan {otherType} \"{otherName}\" - ia mengekalkan {shapeText} di situ, manakala \"{otherName}\" mengekalkan {otherShapeText}; satu tidak boleh memegang nilai yang lain, jadi clearIncorrectValues() akan memadamkannya.",
        // [Auto-translated] "The data key \"{dataName}\" is also the comment key of \"{base}\" (its data key plus \"{suffix}\") - one write silently overwrites the other."
        commentKeyCollision: "Kunci data \"{dataName}\" juga merupakan kunci komen bagi \"{base}\" (kunci datanya ditambah \"{akhiran}\") - satu penulisan menulis secara senyap menimpa yang lain.",
        // [Auto-translated] "The data key \"{dataName}\" is also the totals key of \"{base}\" (its data key plus \"{suffix}\") - one write silently overwrites the other."
        totalKeyCollision: "Kunci data \"{dataName}\" juga merupakan kunci jumlah bagi \"{base}\" (kunci datanya ditambah \"{akhiran}\") - satu penulisan menulis secara senyap menimpa yang lain.",
        // [Auto-translated] "The {trigger} trigger sets the variable \"{name}\", which is also the data key of question \"{questionName}\" - the variable answers {{name}} from then on, not the question."
        variableShadowsQuestion: "Pencetus {trigger} menetapkan pembolehubah \"{name}\", yang juga merupakan kunci data bagi soalan \"{questionName}\" - pembolehubah akan menjawab {{name}} selepas itu, bukan soalan."
      },
      "name/reserved": {
        // [Auto-translated] "The name \"{name}\" is reserved - a member of Object.prototype."
        questionName: "Nama \"{name}\" dikhaskan - ahli Object.prototype.",
        // [Auto-translated] "The valueName \"{valueName}\" of \"{name}\" is reserved - a member of Object.prototype."
        valueName: "ValueName \"{valueName}\" bagi \"{name}\" adalah terpelihara - ahli Object.prototype.",
        // [Auto-translated] "The column \"{name}\" of \"{matrixName}\" is reserved - a member of Object.prototype."
        columnName: "Lajur \"{name}\" dalam \"{matrixName}\" adalah terpelihara - ahli Object.prototype.",
        // [Auto-translated] "The item \"{name}\" of \"{questionName}\" is reserved - a member of Object.prototype."
        itemName: "Item \"{name}\" dalam \"{questionName}\" adalah terpelihara - ahli Object.prototype.",
        // [Auto-translated] "The row \"{rowValue}\" of \"{name}\" is reserved - a member of Object.prototype."
        rowValue: "Baris \"{rowValue}\" dalam \"{name}\" adalah terpelihara - ahli Object.prototype.",
        // [Auto-translated] "The calculated value \"{name}\" is reserved - a member of Object.prototype."
        calculatedValueName: "Nilai yang dikira \"{name}\" dikhaskan - ahli Object.prototype."
      },
      "element/unknown-type": {
        // [Auto-translated] "\"{name}\" has an unknown type \"{type}\"."
        unknownType: "\"{name}\" mempunyai jenis tidak diketahui \"{type}\".",
        // [Auto-translated] "\"{name}\" has no type - an element without a type is dropped."
        missingType: "\"{name}\" tidak mempunyai jenis - elemen tanpa jenis akan dibuang."
      },
      "property/unknown": {
        // [Auto-translated] "\"{key}\" is not a property of {ownerText} ({className})."
        unknownProperty: "\"{key}\" bukan sifat {ownerText} ({className})."
      },
      "property/dead": {
        // [Auto-translated] "\"{key}\" of {ownerText} is not serializable - it takes effect on load, and is dropped from the JSON whenever the survey is saved again."
        notSerializable: "\"{key}\" dalam {ownerText} tidak boleh disirikan - ia berkesan semasa dimuatkan, dan akan dibuang dari JSON setiap kali tinjauan disimpan semula.",
        // [Auto-translated] "\"{key}\" and \"{aliasKey}\" of {ownerText} are two names of one property - the run time applies them in the order the JSON writes them, so \"{winner}\" wins."
        aliasDuplicate: "\"{key}\" dan \"{aliasKey}\" dalam {ownerText} adalah dua nama bagi satu sifat - masa jalan menggunakannya mengikut susunan JSON menulisnya, jadi \"{winner}\" menang.",
        // [Auto-translated] "\"{key}\" is set on \"{name}\", but inputType \"{inputType}\" has no bounds - the run time ignores it."
        inertMinMax: "\"{key}\" ditetapkan pada \"{name}\", tetapi inputType \"{inputType}\" tiada batasan - masa jalan mengabaikannya."
      },
      "property/invalid-value": {
        // [Auto-translated] "The {key} of {ownerText} is {valueText} - not one of the allowed values ({allowedText})."
        notInChoices: "{key} bagi {ownerText} ialah {valueText} - bukan salah satu nilai yang dibenarkan ({allowedText}).",
        // [Auto-translated] "The {key} of {ownerText} is {value}, outside its allowed range {rangeText}."
        outOfRange: "{key} bagi {ownerText} ialah {value}, di luar julat yang dibenarkan {rangeText}.",
        // [Auto-translated] "The valueName \"{valueName}\" of \"{name}\" contains a \".\" - expressions read {{valueName}} as a path into \"{rootKey}\", so the data key itself can never be addressed."
        valueNameDotted: "ValueName \"{valueName}\" dalam \"{name}\" mengandungi \".\" - ungkapan yang dibaca {{valueName}} sebagai laluan ke \"{rootKey}\", jadi kunci data itu sendiri tidak boleh dialamatkan."
      },
      "property/required": {
        // [Auto-translated] "{ownerText} has no \"{key}\" - the property is required for a {className}."
        missing: "{ownerText} tidak mempunyai \"{key}\" - sifat ini diperlukan untuk {className}.",
        // [Auto-translated] "The name of the {className} is {valueText}, not a string - the survey cannot load it."
        notAString: "Nama {className} ialah {valueText}, bukan rentetan - tinjauan tidak boleh memuatkannya."
      },
      "property/not-an-array": {
        // [Auto-translated] "The \"{key}\" of {ownerText} is not an array - the property holds a list, and the run time wraps the value into a one-item array."
        notAnArray: "\"{key}\" dalam {ownerText} bukan array - sifat ini memegang senarai, dan masa jalan membungkus nilai tersebut menjadi array satu item."
      },
      "variable/collision": {
        // [Auto-translated] "The variable definition declares \"{variable}\", which is also the data key of question \"{name}\" - setting the variable deletes the answer stored under that key, and {{name}} answers the host value from then on."
        questionShadowed: "Definisi pembolehubah mengisytiharkan \"{pembolehubah}\", yang juga merupakan kunci data bagi soalan \"{name}\" - menetapkan pembolehubah akan memadam jawapan yang disimpan di bawah kunci itu, dan {{name}} menjawab nilai hos selepas itu.",
        // [Auto-translated] "The variable definition declares \"{variable}\", which is also the name of calculated value \"{name}\" - both write the same slot, and whichever runs last wins."
        calculatedValueShadowed: "Definisi pembolehubah mengisytiharkan \"{variable}\", yang juga merupakan nama nilai terkira \"{name}\" - kedua-duanya menulis slot yang sama, dan yang terakhir berlari menang."
      },
      "variable/preset": {
        // [Auto-translated] "variablePresets.definition is not a survey JSON object, so no variable is declared and no preset value can be checked."
        definitionNotAnObject: "variablePresets.definition bukan objek JSON tinjauan, jadi tiada pembolehubah diisytiharkan dan tiada nilai pratetap boleh diperiksa.",
        // [Auto-translated] "variablePresets.presets is not an array, so no preset is declared."
        presetsNotAnArray: "variablePresets.presets bukan satu tatasusunan, jadi tiada preset diisytiharkan.",
        // [Auto-translated] "Preset #{index} is not an object."
        presetNotAnObject: "Pratetap #{index} bukan objek.",
        // [Auto-translated] "Preset #{index} has no name, so nothing can reference it."
        presetNameMissing: "Pratetap #{index} tiada nama, jadi tiada apa yang boleh merujuknya.",
        // [Auto-translated] "Preset \"{preset}\" carries no variables object, so it sets nothing."
        presetVariablesNotAnObject: "Pratetap \"{preset}\" membawa objek tiada pembolehubah, jadi ia tidak menetapkan apa-apa.",
        // [Auto-translated] "Preset \"{preset}\" is declared twice - a lookup by that name answers with the first one."
        duplicateName: "Pratetap \"{preset}\" diisytiharkan dua kali - carian dengan nama itu menjawab dengan yang pertama.",
        // [Auto-translated] "Preset \"{preset}\" sets \"{variable}\", which the variable definition does not declare."
        unknownVariable: "Pratetap \"{preset}\" menetapkan \"{variable}\", yang tidak diisytiharkan oleh definisi pembolehubah.",
        // [Auto-translated] "Preset \"{preset}\" sets \"{variable}\" to a value the variable definition rejects: {errors}"
        invalidValue: "Praset \"{preset}\" menetapkan \"{variable}\" kepada nilai yang ditolak oleh definisi pembolehubah: {errors}"
      },
      "expression/unknown-function": {
        // [Auto-translated] "The function \"{functionName}\" is not registered."
        notRegistered: "Fungsi \"{functionName}\" tidak didaftarkan."
      },
      "cycle/calculated-value": {
        // [Auto-translated] "The calculated value \"{names}\" references itself in its own expression."
        self: "Nilai yang dikira \"{names}\" merujuk dirinya sendiri dalam ungkapannya sendiri.",
        // [Auto-translated] "Calculated values {names} depend on each other."
        loop: "Nilai yang dikira {nama} bergantung antara satu sama lain."
      },
      "cycle/trigger": {
        // [Auto-translated] "The trigger reacts to the value it sets itself (\"{setToName}\")."
        self: "Pencetus bertindak balas kepada nilai yang ditetapkan sendiri (\"{setToName}\").",
        // [Auto-translated] "Triggers form a loop through the values they set: {setRoots}."
        loop: "Pencetus membentuk gelung melalui nilai yang mereka tetapkan: {setRoots}."
      },
      "cycle/value-write": {
        // [Auto-translated] "The {label} computes the value it writes from that value itself - each run starts from the previous result, so the value depends on how many times it runs."
        self: "{label} mengira nilai yang ditulis daripada nilai itu sendiri - setiap larian bermula dari hasil sebelumnya, jadi nilai bergantung pada berapa kali ia dijalankan.",
        // [Auto-translated] "The {label} only copies the value it writes, so it never sets a value."
        copiesItself: "{label} hanya menyalin nilai yang ditulisnya, jadi ia tidak pernah menetapkan nilai.",
        // [Auto-translated] "Values are written in a loop: {chain}. Each write reruns the expressions that read it, so the final values depend on the order the questions are answered in."
        loop: "Nilai-nilai ditulis dalam gelung: {chain}. Setiap penulisan menjalankan semula ungkapan yang membacanya, jadi nilai akhir bergantung pada urutan soalan dijawab."
      },
      "expression/unknown-choice": {
        // [Auto-translated] "The condition compares \"{name}\" to {values} - not among its choices. Available: {available}."
        notAmongChoices: "Syarat ini membandingkan \"{name}\" dengan {values} - bukan antara pilihannya. Tersedia: {tersedia}.",
        // [Auto-translated] "The condition compares \"{name}\" to {values} - no choice value contains it. Available: {available}."
        noChoiceContains: "Syarat ini membandingkan \"{name}\" dengan {values} - tiada nilai pilihan yang mengandungi syarat tersebut. Tersedia: {tersedia}."
      },
      "expression/type-mismatch": {
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" ({questionType}) has no value to compare."
        "no-value": "Syarat ini menggunakan \"{operator}\" kepada \"{name}\": \"{recordName}\" ({questionType}) tiada nilai untuk dibandingkan.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" holds {valueShapeText} - ordering and arithmetic operators do not apply to it."
        "non-scalar": "Syarat ini menggunakan \"{operator}\" kepada \"{name}\": \"{recordName}\" memegang {valueShapeText} - operator susunan dan aritmetik tidak terpakai kepadanya.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is a boolean question - ordering operators do not apply to it."
        "boolean-ordering": "Syarat ini terpakai \"{operator}\" kepada \"{name}\": \"{recordName}\" adalah soalan boolean - operator susunan tidak terpakai kepadanya.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is a text question - its value is a string, so numeric comparison relies on implicit conversion."
        "text-ordering": "Syarat ini menggunakan \"{operator}\" kepada \"{name}\": \"{recordName}\" adalah soalan teks - nilainya adalah rentetan, jadi perbandingan nombor bergantung pada penukaran tersirat.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" holds a date string - comparing it to the number {constValue} cannot hold."
        "date-vs-number": "Syarat ini menggunakan \"{operator}\" kepada \"{name}\": \"{recordName}\" memegang rentetan tarikh - membandingkannya dengan nombor yang tidak dapat dipegang oleh {constValue}.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is numeric - comparing it to the string \"{constValue}\" cannot hold."
        "number-vs-string": "Syarat ini menggunakan \"{operator}\" kepada \"{name}\": \"{recordName}\" adalah berangka - jika dibandingkan dengan rentetan \"{constValue}\" tidak boleh dipenuhi.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" holds an array of selected values, so \"=\" compares the whole array."
        "array-vs-scalar": "Syarat ini menggunakan \"{operator}\" kepada \"{name}\": \"{recordName}\" memegang tatasusunan nilai yang dipilih, jadi \"=\" membandingkan keseluruhan tatasusunan.",
        // [Auto-translated] "The condition applies \"{operator}\" to \"{name}\": \"{recordName}\" is a boolean question - comparing it to {constValue} cannot hold."
        "boolean-vs-const": "Syarat ini terpakai \"{operator}\" kepada \"{name}\": \"{recordName}\" adalah soalan boolean - membandingkannya dengan {constValue} tidak boleh diterima."
      },
      "expression/contradiction": {
        // [Auto-translated] "The {prop} \"{expression}\" is always false, so \"{name}\" is never shown."
        alwaysFalse: "{prop} \"{expression}\" sentiasa palsu, jadi \"{name}\" tidak pernah dipaparkan.",
        // [Auto-translated] "The {prop} \"{expression}\" never holds, because {facts}."
        alwaysFalseViaConstants: "{prop} \"{ekspresi}\" tidak pernah berlaku, kerana {facts}.",
        // [Auto-translated] "The {prop} \"{expression}\" never holds - no allowed value satisfies it: {facts}."
        outOfRange: "{prop} \"{ekspresi}\" tidak pernah sah - tiada nilai yang dibenarkan memenuhinya: {facts}.",
        // [Auto-translated] "The {prop} \"{expression}\" contradicts itself: {facts}."
        unsatisfiable: "{prop} \"{ekspresi}\" bercanggah dengan dirinya sendiri: {facts}."
      },
      "expression/meaningless-condition": {
        // [Auto-translated] "The {prop} \"{expression}\" is always true, so it decides nothing."
        alwaysTrue: "{prop} \"{ekspresi}\" sentiasa benar, jadi ia tidak memutuskan apa-apa.",
        // [Auto-translated] "The {prop} \"{expression}\" is arithmetic, not a comparison, so it never gives a yes or no."
        notABoolean: "{prop} \"{ekspresi}\" adalah aritmetik, bukan perbandingan, jadi ia tidak pernah memberikan ya atau tidak.",
        // [Auto-translated] "Part of the {prop} \"{expression}\" has a result that is known upfront."
        meaninglessFragment: "Sebahagian daripada {prop} \"{ekspresi}\" mempunyai hasil yang diketahui dari awal.",
        // [Auto-translated] "The {prop} \"{expression}\" always holds, because {facts} - it decides nothing."
        alwaysTrueViaConstants: "{prop} \"{ekspresi}\" sentiasa berlaku, kerana {facts} - ia tidak menentukan apa-apa."
      },
      "expression/no-reference": {
        // [Auto-translated] "The {prop} \"{expression}\" does not read any question or variable."
        noReference: "{prop} \"{ekspresi}\" tidak membaca sebarang soalan atau pembolehubah."
      },
      "value/not-a-choice": {
        // [Auto-translated] "The default value of \"{name}\" is {valuesText}, which it can never hold. Allowed: {availableText}."
        defaultValue: "Nilai lalai \"{name}\" ialah {valuesText}, yang tidak akan pernah dipegang. Dibenarkan: {availableText}.",
        // [Auto-translated] "The correct answer of \"{name}\" is {valuesText}, which it can never hold. Allowed: {availableText}."
        correctAnswer: "Jawapan yang betul untuk \"{name}\" ialah {valuesText}, yang mana ia tidak pernah boleh tahan. Dibenarkan: {availableText}.",
        // [Auto-translated] "The trigger sets \"{name}\" to {valuesText}, which it can never hold. Allowed: {availableText}."
        triggerSetValue: "Pencetus menetapkan \"{name}\" kepada {valuesText}, yang mana ia tidak pernah boleh tahan. Dibenarkan: {availableText}.",
        // [Auto-translated] "The default row value sets \"{name}\" to {valuesText}, which it can never hold. Allowed: {availableText}."
        defaultRowValue: "Nilai baris lalai menetapkan \"{name}\" kepada {valuesText}, yang tidak pernah boleh dipegang. Dibenarkan: {availableText}.",
        // [Auto-translated] "The default panel value sets \"{name}\" to {valuesText}, which it can never hold. Allowed: {availableText}."
        defaultPanelValue: "Nilai panel lalai menetapkan \"{name}\" kepada {valuesText}, yang mana ia tidak pernah boleh tahan. Dibenarkan: {availableText}.",
        // [Auto-translated] "The {prop} of \"{name}\" names \"{key}\" - no such row. Available: {availableText}."
        unknownRowKey: "{prop} bagi \"{name}\" menamakan \"{key}\" - tiada baris sedemikian. Tersedia: {availableText}.",
        // [Auto-translated] "The {prop} of \"{name}\" names \"{key}\" - no such column. Available: {availableText}."
        unknownColumnKey: "{prop} bagi \"{name}\" menamakan \"{key}\" - tiada lajur sedemikian. Tersedia: {availableText}.",
        // [Auto-translated] "The {prop} of \"{name}\" names \"{key}\" - no such template question. Available: {availableText}."
        unknownQuestionKey: "{prop} bagi \"{name}\" menamakan \"{key}\" - tiada soalan templat seperti itu. Tersedia: {availableText}.",
        // [Auto-translated] "The copyvalue trigger copies \"{fromName}\" into \"{setToName}\", but \"{fromName}\" holds {sourceShapeText} and \"{setToName}\" holds {targetShapeText}."
        copyValueShape: "Pencetus copyvalue menyalin \"{fromName}\" ke dalam \"{setToName}\", tetapi \"{fromName}\" memegang {sourceShapeText} dan \"{setToName}\" memegang {targetShapeText}.",
        // [Auto-translated] "The copyvalue trigger copies \"{fromName}\" into \"{setToName}\", but no value of \"{fromName}\" is among the values \"{setToName}\" can hold. Allowed: {availableText}."
        copyValueNoOverlap: "Pencetus nilai salinan menyalin \"{fromName}\" ke dalam \"{setToName}\", tetapi tiada nilai \"{fromName}\" antara nilai yang boleh dipegang oleh \"{setToName}\". Dibenarkan: {availableText}."
      },
      "choices/dead-source": {
        // [Auto-translated] "\"{name}\" copies its choices from \"{source}\", but no question with that name exists."
        missing: "\"{name}\" menyalin pilihannya dari \"{source}\", tetapi tiada soalan dengan nama itu wujud.",
        // [Auto-translated] "\"{name}\" copies its choices from itself."
        self: "\"{name}\" menyalin pilihannya dari dirinya sendiri.",
        // [Auto-translated] "\"{name}\" copies its choices from \"{source}\" ({sourceType}), which provides neither choices nor an array of values."
        "not-a-source": "\"{name}\" menyalin pilihannya daripada \"{source}\" ({sourceType}), yang tidak menyediakan pilihan mahupun tatasusunan nilai.",
        // [Auto-translated] "\"{name}\" reads {prop} \"{field}\" from \"{source}\", but {sourceType} \"{source}\" has no such {fieldNoun}."
        "missing-field": "\"{name}\" bermaksud {prop} \"{field}\" daripada \"{source}\", tetapi {sourceType} \"{source}\" tidak mempunyai {fieldNoun} seperti itu."
      },
      "choices/duplicate": {
        // [Auto-translated] "Another item of the {prop} of \"{name}\" already has the value {valueText} - the run time keeps both items."
        duplicateValue: "Satu lagi item dalam {prop} \"{name}\" sudah mempunyai nilai {valueText} - masa jalan mengekalkan kedua-dua item.",
        // [Auto-translated] "The choices of \"{name}\" contain {valueText} while {toggleProp} is on - it collides with the built-in {specialItemText} item."
        specialItemCollision: "Pilihan \"{name}\" mengandungi {valueText} semasa {toggleProp} dihidupkan - ia bertembung dengan item terbina dalam {specialItemText}."
      },
      "trigger/unknown-target": {
        // [Auto-translated] "The {trigger} trigger targets page \"{name}\", which does not exist."
        pageNotFound: "Pencetus {trigger} menyasarkan halaman \"{name}\", yang tidak wujud.",
        // [Auto-translated] "The {trigger} trigger targets \"{name}\", but {containerType} \"{root}\" has no {segmentNoun} \"{segment}\"."
        segmentNotFound: "Pencetus {trigger} menyasarkan \"{name}\", tetapi {containerType} \"{root}\" tidak mempunyai {segmentNoun} \"{segment}\".",
        // [Auto-translated] "The {trigger} trigger {verb} \"{name}\", but no {kindText} with that name exists."
        rootNotFound: "{trigger} mencetuskan {kata kerja} \"{name}\", tetapi tiada {kindText} dengan nama itu wujud."
      },
      "trigger/unknown-type": {
        // [Auto-translated] "The trigger type \"{type}\" is not known."
        unknownType: "Jenis pencetus \"{type}\" tidak diketahui.",
        // [Auto-translated] "The trigger has no type."
        noType: "Pencetus itu tiada jenis."
      },
      "validator/unknown-type": {
        // [Auto-translated] "The validator type \"{type}\" of \"{name}\" is not known."
        unknownType: "Jenis validator \"{type}\" bagi \"{name}\" tidak diketahui.",
        // [Auto-translated] "A validator of \"{name}\" has no type."
        noType: "Validator bagi \"{name}\" tidak mempunyai jenis."
      },
      "validator/dead": {
        // [Auto-translated] "The {validatorType} validator of \"{name}\" {effectText}: {causeText} ({questionType})."
        wrongValueShape: "Validator {validatorType} bagi \"{name}\" {effectText}: {causeText} ({questionType}).",
        // [Auto-translated] "The {validatorType} validator of \"{name}\" requires at least {min} and at most {max} - no answer satisfies it."
        minAboveMax: "Validator {validatorType} bagi \"{name}\" memerlukan sekurang-kurangnya {min} dan paling banyak {max} - tiada jawapan yang memuaskannya.",
        // [Auto-translated] "The answercount validator of \"{name}\" requires at least {minCount} answers, above the {selectable} choices that can be selected together."
        minCountAboveChoices: "Validator answercount bagi \"{name}\" memerlukan sekurang-kurangnya jawapan {minCount}, di atas pilihan {selectable} yang boleh dipilih bersama.",
        // [Auto-translated] "The regex validator of \"{name}\" has a pattern the engine rejects: {error}."
        invalidRegex: "Validator regex bagi \"{name}\" mempunyai corak yang ditolak oleh enjin: {error}.",
        // [Auto-translated] "The expression validator of \"{name}\" has no expression, so it always passes."
        emptyExpression: "Validator ungkapan \"{name}\" tidak mempunyai ungkapan, jadi ia sentiasa dilepaskan."
      },
      "element/count-contradiction": {
        // [Auto-translated] "The {minProp} of \"{name}\" is {min}, above its {maxProp} of {max} - the run time silently adjusts one of them."
        minAboveMax: "{minProp} bagi \"{name}\" ialah {min}, di atas {maxProp} bagi {max} - masa larian secara senyap melaraskan salah satu daripadanya.",
        // [Auto-translated] "The {countProp} of \"{name}\" is {count}, {direction} its {boundProp} of {bound} - the run time clamps it."
        countOutOfBounds: "{countProp} bagi \"{name}\" ialah {count}, {direction} ialah {boundProp} bagi {bound} - masa larian mengetatnya.",
        // [Auto-translated] "The {stepProp} of \"{name}\" is {step}, but the range it steps through ({minProp}..{maxProp}) spans only {range} - the run time clamps it."
        stepAboveRange: "{stepProp} bagi \"{name}\" ialah {step}, tetapi julat yang dilaluinya ({minProp}.. {maxProp}) hanya merangkumi {julat} - masa larian mengetatnya.",
        // [Auto-translated] "The minSelectedChoices of \"{name}\" is {min}, above the {selectable} choices that can be selected together - the question can never be answered."
        minAboveChoicesCount: "MinSelectedChoices bagi \"{name}\" ialah {min}, di atas pilihan {selectable} yang boleh dipilih bersama - soalan ini tidak akan pernah dijawab."
      },
      "element/never-visible": {
        // [Auto-translated] "\"{name}\" can never become visible: its visibleIf reads {reads}, which {deadClause}, so the condition never holds."
        dependsOnDeadValue: "\"{name}\" tidak akan pernah menjadi kelihatan: visibleIf membaca {reads}, yang mana {deadClause}, jadi syarat ini tidak pernah berlaku."
      },
      "mask/mismatch": {
        // [Auto-translated] "The maskType \"{maskType}\" of \"{name}\" is not a known mask - the run time falls back to no mask at all."
        unknownMaskType: "Jenis topeng \"{maskType}\" dalam \"{name}\" bukanlah topeng yang diketahui - masa jalan kembali kepada tiada topeng langsung.",
        // [Auto-translated] "The maskSettings of \"{name}\" set \"{key}\", which is not a property of the \"{maskType}\" mask - the run time drops it silently."
        unknownSettingsKey: "Tetapan masking \"{name}\" menetapkan \"{key}\", yang bukan sifat topeng \"{maskType}\" - masa jalan akan menghilangkannya secara senyap.",
        // [Auto-translated] "The maskSettings of \"{name}\" are set without a maskType - the run time keeps only \"saveMaskedValue\" and drops the rest."
        settingsWithoutMask: "Tetapan masking \"{name}\" ditetapkan tanpa maskType - masa jalan hanya mengekalkan \"saveMaskedValue\" dan membuang selebihnya.",
        // [Auto-translated] "The {maskType} mask of \"{name}\" applies to no input: inputType \"{inputType}\" is masked only for text and tel."
        maskInertForInputType: "Topeng {maskType} bagi \"{name}\" tidak terpakai kepada sebarang input: inputType \"{inputType}\" hanya disembunyikan untuk teks dan tel.",
        // [Auto-translated] "The datetime mask of \"{name}\" sets min/max without a pattern - the bounds apply to the pattern's date parts, so without one they do nothing."
        minMaxWithoutPattern: "Topeng datetime bagi \"{name}\" menetapkan min/max tanpa corak - had terpakai kepada bahagian tarikh corak, jadi tanpa satu ia tidak melakukan apa-apa.",
        // [Auto-translated] "The {maskType} mask of \"{name}\" allows at least {min} and at most {max} - no value satisfies it."
        minAboveMax: "Topeng {maskType} bagi \"{name}\" membenarkan sekurang-kurangnya {min} dan paling banyak {max} - tiada nilai yang memuaskannya."
      },
      "page/empty": {
        // [Auto-translated] "The dynamic panel \"{name}\" has an empty template - its panels have nothing to render."
        emptyTemplate: "Panel dinamik \"{name}\" mempunyai templat kosong - panelnya tiada apa-apa untuk dipaparkan.",
        // [Auto-translated] "The {kindText} \"{name}\" has no elements."
        noElements: "{kindText} \"{name}\" tidak mempunyai elemen.",
        // [Auto-translated] "The {kindText} \"{name}\" has no elements that can ever render - every element is hidden, guarded by a condition that never holds, or empty."
        noRenderableElements: "{kindText} \"{name}\" tidak mempunyai elemen yang boleh dipaparkan - setiap elemen tersembunyi, dilindungi oleh syarat yang tidak pernah berlaku, atau kosong.",
        // [Auto-translated] "The detail elements of \"{name}\" are never shown: its detailPanelMode is \"none\", which is the default."
        detailElementsHidden: "Elemen perincian \"{name}\" tidak pernah dipaparkan: detailPanelMode adalah \"none\", yang merupakan lalai."
      }
    },
    // Clauses appended to a base message, in this order
    suffixes: {
      // [Auto-translated] "Position: {0}."
      atPosition: "Kedudukan: {0}.", // {0} character offset
      // [Auto-translated] "It was built from the legacy name, operator and value properties of the trigger."
      fromLegacyTrigger: "Ia dibina daripada nama legasi, operator dan sifat nilai pencetus.",
      // [Auto-translated] "Inside: {0}."
      inScope: "Di dalam: {0}.", // {0} name of the namespace
      // [Auto-translated] "Did you mean \"{0}\"?"
      didYouMean: "Maksud kamu \"{0}\"?",
      // [Auto-translated] "If it is a custom component, pass its definition to the linter to enable full analysis."
      customComponentHint: "Jika ia adalah komponen tersuai, serahkan definisinya kepada linter untuk membolehkan analisis penuh.",
      // [Auto-translated] "Register the function before linting, or list it in the linter options."
      registerFunctionHint: "Daftarkan fungsi sebelum linting, atau senaraikan dalam pilihan linter.",
      // [Auto-translated] "A misspelled type is silently dropped at run time, and a custom trigger is not covered by the target and cycle checks."
      triggerTypeDroppedHint: "Jenis yang salah eja akan dijatuhkan secara senyap semasa masa jalan, dan pencetus tersuai tidak dilindungi oleh pemeriksaan sasaran dan kitaran.",
      // [Auto-translated] "If it is a variable set at run time, list it in the linter options."
      knownVariablesHint: "Jika ia adalah pembolehubah yang ditetapkan semasa masa jalan, senaraikan dalam pilihan linter.",
      // [Auto-translated] "The loop may be unreachable if the trigger conditions never hold together - verify the expressions."
      loopMayBeUnreachable: "Gelung mungkin tidak dapat dicapai jika syarat pencetus tidak pernah kekal bersama - sahkan ekspresi tersebut.",
      // [Auto-translated] "A defaultValueExpression applies only until its question is answered."
      defaultValueExpressionNote: "DefaultValueExpression hanya terpakai sehingga soalannya dijawab.",
      // [Auto-translated] "In expression: {0}"
      inExpression: "Dalam ungkapan: {0}", // {0} the expression the defect was found in
      // [Auto-translated] "Referenced in bindings."
      inBindings: "Dirujuk dalam ikatan.",
      // [Auto-translated] "Referenced in the choicesByUrl {0}."
      inChoicesByUrl: "Dirujuk dalam {0} choicesByUrl.", // {0} the url or the path property
      // [Auto-translated] "Referenced in the \"{0}\" text."
      inText: "Dirujuk dalam teks \"{0}\".", // {0} the localizable property the text belongs to
      // [Auto-translated] "{0}() reads that name from every entry of {1} \"{2}\"."
      functionArgInContainer: "{0} () membaca nama itu daripada setiap entri {1} \"{2}\".",
      // [Auto-translated] "The {0}() argument names no question, panel or page."
      functionArgStandalone: "Argumen {0}() tidak menamakan soalan, panel atau halaman.",
      // [Auto-translated] "The deserializer drops a key it does not know."
      deserializerDropsKey: "Deserializer menjatuhkan kekunci yang tidak dikenali.",
      // [Auto-translated] "The deserializer drops a validator it cannot resolve, so nothing validates."
      validatorDroppedHint: "Deserializer menjatuhkan validator yang tidak dapat diselesaikan, jadi tiada apa yang disahkan.",
      // [Auto-translated] "The inputType is \"{0}\"."
      validatorInputType: "InputType ialah \"{0}\".",
      // [Auto-translated] "It is the data key of \"{0}\"."
      dataKeyOwner: "Ia adalah kunci data bagi \"{0}\"." // {0} the element that answers under it
    },
    // The facts a contradiction rests on. {ref} is a reference as an expression writes it,
    facts: {
      // [Auto-translated] ", "
      separator: ",",
      // [Auto-translated] " and "
      and: "dan",
      // [Auto-translated] "{ref} is always {value}"
      constant: "{ref} sentiasa {value}",
      // [Auto-translated] "{ref} is {bounds}"
      range: "{ref} ialah {bounds}",
      // [Auto-translated] "at least {0}"
      atLeast: "sekurang-kurangnya {0}",
      // [Auto-translated] "at most {0}"
      atMost: "paling banyak {0}",
      conflict: {
        // [Auto-translated] "{ref} cannot be both {values}"
        equalValues: "{ref} tidak boleh kedua-duanya {nilai}",
        // [Auto-translated] "{ref} cannot be {value} and not be it"
        equalAndNotEqual: "{ref} tidak boleh menjadi {value} dan bukan ia",
        // [Auto-translated] "{ref} cannot be empty and be {value}"
        emptyAndValue: "{ref} tidak boleh kosong dan menjadi {value}",
        // [Auto-translated] "{ref} cannot be empty and not empty"
        emptyAndNotEmpty: "{ref} tidak boleh kosong dan tidak kosong",
        // [Auto-translated] "{ref} cannot be above {min} and below {max}"
        impossibleBounds: "{ref} tidak boleh berada di atas {min} dan di bawah {max}",
        // [Auto-translated] "{ref} is asked to be one of no value at all"
        emptySet: "{ref} diminta untuk menjadi satu yang tidak bernilai langsung"
      }
    },
    // Scope hints of reference/unknown. {0} is the expression variable the hint is about.
    hints: {
      // [Auto-translated] "\"{0}.\" references are only available inside a matrix cell or a matrix detail panel."
      rowScopePrefix: "Rujukan \"{0}.\" hanya tersedia di dalam sel matriks atau panel perincian matriks.",
      // [Auto-translated] "\"{0}\" is only available inside a matrix cell or a matrix detail panel."
      rowScopeStandalone: "\"{0}\" hanya tersedia di dalam sel matriks atau panel perincian matriks.",
      // [Auto-translated] "\"{0}.\" references are only available inside a dynamic panel or a panel container."
      panelScopePrefix: "Rujukan \"{0}.\" hanya tersedia di dalam panel dinamik atau bekas panel.",
      // [Auto-translated] "\"{0}.\" references are only available inside a dynamic panel."
      panelSiblingPrefix: "Rujukan \"{0}.\" hanya tersedia di dalam panel dinamik.",
      // [Auto-translated] "\"{0}\" is only available inside a dynamic panel."
      panelStandalone: "\"{0}\" hanya tersedia di dalam panel dinamik.",
      // [Auto-translated] "\"{0}\" is only available inside choice, row and column conditions."
      itemScope: "\"{0}\" hanya tersedia dalam syarat pilihan, baris dan lajur.",
      // [Auto-translated] "\"{0}.\" references are only available inside a composite question."
      compositeScopePrefix: "Rujukan \"{0}.\" hanya tersedia dalam soalan komposit.",
      // [Auto-translated] "\"{0}\" is not available inside an inArray filter, which runs against the item and then the survey."
      inArrayFilterScope: "\"{0}\" tidak tersedia di dalam penapis inArray, yang dijalankan terhadap item dan kemudian tinjauan.",
      // [Auto-translated] "\"{0}\" is a column of this matrix - reference it with the row prefix."
      matrixColumn: "\"{0}\" ialah lajur dalam matriks ini - rujuknya dengan awalan baris.",
      // [Auto-translated] "\"{0}\" is a question of this dynamic panel - reference it with the panel prefix."
      panelQuestion: "\"{0}\" adalah persoalan panel dinamik ini - rujuk dengan awalan panel."
    },
    // Prose the linter reports as a "suggestion" instead of an identifier
    suggestions: {
      // [Auto-translated] "Set inputType: \"number\" on \"{0}\" if it collects numbers."
      setNumberInputType: "Tetapkan inputType: \"number\" pada \"{0}\" jika ia mengumpul nombor.",
      // [Auto-translated] "Use \"contains\" or \"anyof\" for multi-select values."
      useContainsOrAnyof: "Gunakan \"contains\" atau \"anyof\" untuk nilai pemilihan berganda."
    },
    // Terms the linter splices into a message as a raw code identifier
    terms: {
      containerKind: {
        // [Auto-translated] "page"
        page: "halaman",
        // [Auto-translated] "panel"
        panel: "panel"
      },
      // which of the three name properties shadows a built-in variable
      nameKind: {
        // [Auto-translated] "name"
        name: "nama",
        // [Auto-translated] "valueName"
        valueName: "valueName",
        // [Auto-translated] "name"
        calculatedValue: "nama"
      },
      // the owner of a shadowed name, when the finding carries no element type
      nameOwner: {
        // [Auto-translated] "calculated value"
        calculatedValue: "nilai yang dikira",
        // [Auto-translated] "element"
        default: "elemen"
      },
      // the owner of a property, when the JSON gives it no name of its own
      owner: {
        // [Auto-translated] "the survey"
        survey: "tinjauan",
        // [Auto-translated] "the {0}"
        className: "{0}"
      },
      specialItem: {
        // [Auto-translated] "Other"
        other: "Lain-lain",
        // [Auto-translated] "None"
        none: "Tiada",
        // [Auto-translated] "Refuse to answer"
        refuse: "Tolak untuk menjawab",
        // [Auto-translated] "Don't know"
        dontknow: "Tak tahu"
      },
      deadValidatorEffect: {
        // [Auto-translated] "never fires"
        neverFires: "tidak pernah menembak",
        // [Auto-translated] "rejects every answer"
        rejectsEveryAnswer: "menolak setiap jawapan",
        // [Auto-translated] "cannot validate"
        default: "tidak dapat mengesahkan"
      },
      // what the answer's shape does to the validator
      deadValidatorCause: {
        // [Auto-translated] "the question holds no answer to validate"
        noAnswer: "Soalan tidak mempunyai jawapan untuk disahkan",
        // [Auto-translated] "a length is read off a text value, and this answer has none"
        textLength: "panjang dibaca daripada nilai teks, dan jawapan ini tiada",
        // [Auto-translated] "the answer is not a number and never can be"
        notANumber: "Jawapannya bukan nombor dan tidak pernah boleh menjadi",
        // [Auto-translated] "a number never matches an e-mail address"
        numberVsEmail: "nombor tidak pernah sepadan dengan alamat e-mel",
        // [Auto-translated] "the answer is not a list of values"
        notAList: "Jawapannya bukan senarai nilai",
        // [Auto-translated] "the answer is not a value it can check"
        default: "Jawapannya bukan nilai yang boleh diperiksa"
      },
      valueShape: {
        // [Auto-translated] "an array"
        array: "satu tatasusunan",
        // [Auto-translated] "an object"
        object: "sebuah objek"
      },
      dropdownRowSharer: {
        // [Auto-translated] "a row of matrix"
        matrix: "satu baris matriks",
        // [Auto-translated] "an item of multipletext"
        multipletext: "item berbilang teks",
        // [Auto-translated] "a row or item of a question"
        default: "satu baris atau item dalam soalan"
      },
      sharedValueShape: {
        // [Auto-translated] "an array of objects"
        records: "satu array objek",
        // [Auto-translated] "an object"
        object: "sebuah objek",
        // [Auto-translated] "a plain value"
        plain: "nilai biasa",
        // [Auto-translated] "a value"
        default: "nilai"
      },
      // the shapes the two ends of a copyvalue trigger hold
      copyShape: {
        // [Auto-translated] "an array of selected values"
        array: "satu tatasusunan nilai yang dipilih",
        // [Auto-translated] "a single value"
        scalar: "satu nilai tunggal",
        // [Auto-translated] "a value"
        default: "nilai"
      },
      // whether a row/panel count falls below its minimum or above its maximum
      countDirection: {
        // [Auto-translated] "below"
        below: "di bawah",
        // [Auto-translated] "above"
        above: "di atas"
      },
      // the verb of element/never-visible, by the number of questions the condition reads
      deadValueClause: {
        // [Auto-translated] "is never visible and never receives a value"
        one: "tidak pernah kelihatan dan tidak pernah menerima nilai",
        // [Auto-translated] "are never visible and never receive a value"
        many: "tidak pernah kelihatan dan tidak pernah menerima nilai"
      },
      targetKind: {
        // [Auto-translated] "question"
        question: "soalan",
        // [Auto-translated] "question or variable"
        questionvalue: "soalan atau pembolehubah",
        // [Auto-translated] "page"
        page: "halaman"
      },
      triggerVerb: {
        // [Auto-translated] "reads"
        fromName: "membaca",
        // [Auto-translated] "navigates to"
        gotoName: "menavigasi ke",
        // [Auto-translated] "sets"
        default: "set"
      },
      // no "operator" table on purpose: an operator stays the identifier the JSON spells,
      sourceField: {
        // [Auto-translated] "template question"
        paneldynamic: "soalan templat",
        // [Auto-translated] "column"
        default: "lajur"
      },
      // the noun for the container level an unknown trigger-target segment belongs to
      segmentNoun: {
        // [Auto-translated] "template question"
        paneldynamic: "soalan templat",
        // [Auto-translated] "column"
        matrixdynamic: "lajur",
        // [Auto-translated] "item"
        multipletext: "item",
        // [Auto-translated] "row"
        matrix: "baris",
        // [Auto-translated] "row"
        matrixdropdownRow: "baris",
        // [Auto-translated] "column"
        matrixdropdownColumn: "lajur",
        // [Auto-translated] "field"
        default: "medan"
      }
    }
  },
  // Localized default JSON for new questions (see settings.toolbox.defaultJSON)
  defaultJson: {
    choices: [
      {
        value: "item1",
        // "Item 1"
        text: "Perkara 1"
      },
      {
        value: "item2",
        // "Item 2"
        text: "Perkara 2"
      },
      {
        value: "item3",
        // "Item 3"
        text: "Perkara 3"
      }
    ],
    columns: [
      {
        value: "column1",
        // "Column 1"
        text: "Lajur 1"
      },
      {
        value: "column2",
        // "Column 2"
        text: "Lajur 2"
      },
      {
        value: "column3",
        // "Column 3"
        text: "Lajur 3"
      }
    ],
    rows: [
      {
        value: "row1",
        // "Row 1"
        text: "Baris 1"
      },
      {
        value: "row2",
        // "Row 2"
        text: "Baris 2"
      }
    ],
    matrixColumns: [
      {
        name: "column1",
        // "Column 1"
        title: "Lajur 1"
      },
      {
        name: "column2",
        // "Column 2"
        title: "Lajur 2"
      },
      {
        name: "column3",
        // "Column 3"
        title: "Lajur 3"
      }
    ]
  },
  expressionFunctions: {
    age: {
      // [Auto-translated] "Calculates the number of full years since a birth date."
      description: "Mengira bilangan tahun penuh sejak tarikh lahir.",
      params: {
        // [Auto-translated] "The date of birth, usually read from a question such as {birthdate}."
        birthdate: "Tarikh lahir, biasanya dibaca daripada soalan seperti {tarikh lahir}."
      }
    },
    avg: {
      // [Auto-translated] "Calculates the average of numbers provided individually or in arrays."
      description: "Mengira purata nombor yang disediakan secara individu atau dalam tatasusunan.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to average."
        values: "Nombor individu atau susunan nombor untuk purata."
      }
    },
    avgInArray: {
      // [Auto-translated] "Calculates the average of the numbers from a specified data field in a collection of items."
      description: "Mengira purata nombor daripada medan data tertentu dalam koleksi item.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "Koleksi item untuk dibaca, seperti Matriks Multi-Pilih, Matriks Dinamik, atau Jawapan Panel Dinamik yang dirujuk sebagai '{order}'.",
        // [Auto-translated] "The quoted name of the data field to average, such as a matrix column or panel question named `'quantity'`."
        valueField: "Nama medan data yang dipetik untuk purata, seperti lajur matriks atau soalan panel bernama ''kuantiti''.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`."
        filter: "Ungkapan yang memilih item berdasarkan nilai medannya, seperti '{price} > 0'."
      }
    },
    count: {
      // [Auto-translated] "Counts individual values and array items together, including items in nested arrays. Skips `null` and `undefined`."
      description: "Mengira nilai individu dan item tatasusunan bersama-sama, termasuk item dalam tatasusunan bersarang. Melangkau 'null' dan 'undefined'.",
      params: {
        // [Auto-translated] "Individual values or arrays of values to count."
        values: "Nilai individu atau susunan nilai untuk dikira."
      }
    },
    countInArray: {
      // [Auto-translated] "Counts how many items have a nonempty value in the specified data field."
      description: "Mengira berapa banyak item yang mempunyai nilai tidak kosong dalam medan data yang ditentukan.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "Koleksi item untuk dibaca, seperti Matriks Multi-Pilih, Matriks Dinamik, atau Jawapan Panel Dinamik yang dirujuk sebagai '{order}'.",
        // [Auto-translated] "The quoted name of the data field to check for a value, such as a matrix column or panel question named `'quantity'`."
        valueField: "Nama medan data yang dipetik untuk diperiksa nilai, seperti lajur matriks atau soalan panel bernama ''quantity''.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`."
        filter: "Ungkapan yang memilih item berdasarkan nilai medannya, seperti '{price} > 0'."
      }
    },
    currentDate: {
      // [Auto-translated] "Returns the current date and time."
      description: "Mengembalikan tarikh dan masa semasa."
    },
    currentYear: {
      // [Auto-translated] "Obsolete. Use the year() function instead."
      description: "Sudah lapuk. Gunakan fungsi year() sebagai gantinya."
    },
    dateAdd: {
      // [Auto-translated] "Shifts a date by a given number of time units."
      description: "Mengalihkan tarikh mengikut bilangan unit masa yang diberikan.",
      params: {
        // [Auto-translated] "The date to shift."
        date: "Tarikh untuk berubah.",
        // [Auto-translated] "Number of units to add. Use a negative number to subtract."
        numberToAdd: "Bilangan unit untuk ditambah. Gunakan nombor negatif untuk ditolak.",
        // [Auto-translated] "Unit to add or subtract. Use 'days' (default), 'hours', 'minutes', 'seconds', 'months', or 'years'."
        interval: "Unit untuk menambah atau tolak. Gunakan 'hari' (lalai), 'jam', 'minit', 'saat', 'bulan', atau 'tahun'."
      }
    },
    dateDiff: {
      // [Auto-translated] "Measures the difference between two dates in the requested unit."
      description: "Mengukur perbezaan antara dua tarikh dalam unit yang diminta.",
      params: {
        // [Auto-translated] "The start date for the comparison."
        fromDate: "Tarikh mula untuk perbandingan.",
        // [Auto-translated] "The end date for the comparison."
        toDate: "Tarikh tamat untuk perbandingan.",
        // [Auto-translated] "Unit of the result. Use 'days' (default), 'hours', 'minutes', 'seconds', 'months', or 'years'."
        interval: "Unit keputusan. Gunakan 'hari' (lalai), 'jam', 'minit', 'saat', 'bulan', atau 'tahun'."
      }
    },
    day: {
      // [Auto-translated] "Extracts the day of the month from a date as a number from 1 to 31."
      description: "Mengekstrak hari dalam bulan daripada tarikh sebagai nombor dari 1 hingga 31.",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "Nilai tarikh, seperti {startDate}. Menggunakan tarikh hari ini jika diabaikan atau kosong."
      }
    },
    diffDays: {
      // [Auto-translated] "Obsolete. Use the diffDays() function instead."
      description: "Usang. Gunakan fungsi diffDays() sebagai gantinya."
    },
    displayValue: {
      // [Auto-translated] "Looks up the display text for a question's answer."
      description: "Mencari teks paparan untuk jawapan soalan.",
      params: {
        // [Auto-translated] "The quoted name of the question, such as 'q1'."
        questionName: "Nama soalan yang dipetik, seperti 'q1'.",
        // [Auto-translated] "The answer to look up, such as a choice's stored value. Uses the current answer if omitted or empty."
        value: "Jawapan untuk dicari, seperti nilai simpanan pilihan. Menggunakan jawapan semasa jika diabaikan atau kosong."
      }
    },
    getComment: {
      // [Auto-translated] "Returns the comment a respondent entered for a question: the one of a given choice, or of the 'Other' item and the question comment."
      description: "Mengembalikan komen yang dimasukkan oleh responden untuk soalan: soalan pilihan yang diberikan, atau item 'Lain' dan komen soalan.",
      params: {
        // [Auto-translated] "Quoted: 'q1'"
        questionName: "Dipetik: 'q1'"
      }
    },
    getDate: {
      // [Auto-translated] "Converts a value to a JavaScript Date."
      description: "Menukar nilai kepada Tarikh JavaScript.",
      params: {
        // [Auto-translated] "A date question's answer or a date string, such as '2026-01-15'."
        value: "Jawapan soalan tarikh atau rentetan tarikh, seperti '2026-01-15'."
      }
    },
    getYear: {
      // [Auto-translated] "Obsolete. Use the year() function instead."
      description: "Sudah lapuk. Gunakan fungsi year() sebagai gantinya."
    },
    hasValue: {
      // [Auto-translated] "Returns true when the survey data holds the key, even when its value is empty (\"\", null, {} or []), and false when the key is missing."
      description: "Mengembalikan true apabila data tinjauan memegang kunci, walaupun nilainya kosong (\"\", null, {} atau []), dan false apabila kunci hilang.",
      params: {
        // [Auto-translated] "A value name or a path, quoted: 'q1', 'panel.q1', 'matrix.row1.col1'"
        name: "Nama nilai atau laluan, dipetik: 'q1', 'panel.q1', 'matrix.row1.col1'"
      }
    },
    iif: {
      // [Auto-translated] "Chooses between two values based on a condition."
      description: "Memilih antara dua nilai berdasarkan satu syarat.",
      params: {
        // [Auto-translated] "An expression that determines which value to return."
        condition: "Satu ungkapan yang menentukan nilai mana yang akan dikembalikan.",
        // [Auto-translated] "The result when the condition is truthy."
        valueIfTrue: "Hasilnya apabila keadaan itu benar.",
        // [Auto-translated] "The result when the condition is falsy."
        valueIfFalse: "Keputusan apabila keadaan itu adalah palsu."
      }
    },
    isContainerReady: {
      // [Auto-translated] "Returns true if every question in the specified page or panel passes validation."
      description: "Mengembalikan true jika setiap soalan dalam halaman atau panel yang ditentukan lulus pengesahan.",
      params: {
        // [Auto-translated] "The quoted name of the page or panel to validate, such as 'page1'."
        nameOfPanelOrPage: "Nama halaman atau panel yang dipetik untuk disahkan, seperti 'halaman1'."
      }
    },
    isDisplayMode: {
      // [Auto-translated] "Returns true when the survey is in read-only display mode or preview mode."
      description: "Mengembalikan true apabila tinjauan berada dalam mod paparan baca sahaja atau mod pratonton."
    },
    max: {
      // [Auto-translated] "Finds the largest number among individual arguments and array items."
      description: "Mencari bilangan terbesar antara argumen individu dan item tatasusunan.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to compare."
        values: "Nombor individu atau susunan nombor untuk dibandingkan."
      }
    },
    maxInArray: {
      // [Auto-translated] "Finds the largest number in a data field. Returns that number or a value from another field in the same item."
      description: "Mencari nombor terbesar dalam medan data. Mengembalikan nombor tersebut atau nilai dari medan lain dalam item yang sama.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "Koleksi item untuk dibaca, seperti Matriks Multi-Pilih, Matriks Dinamik, atau Jawapan Panel Dinamik yang dirujuk sebagai '{order}'.",
        // [Auto-translated] "The quoted name of the data field to compare, such as a matrix column or panel question named `'price'`."
        valueField: "Nama medan data yang dipetik untuk dibandingkan, seperti lajur matriks atau soalan panel bernama ''price''.",
        // [Auto-translated] "A quoted data field name or a filter expression. If you pass a field name, the result comes from the item with the largest number."
        returnFieldOrFilter: "Nama medan data yang dipetik atau ungkapan penapis. Jika anda menghantar nama medan, hasilnya datang daripada item dengan nombor terbesar.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`. Use this parameter when `returnFieldOrFilter` specifies a data field."
        filter: "Ungkapan yang memilih item berdasarkan nilai medan mereka, seperti '{price} > 0'. Gunakan parameter ini apabila 'returnFieldOrFilter' menentukan medan data."
      }
    },
    min: {
      // [Auto-translated] "Finds the smallest number among individual arguments and array items."
      description: "Mencari bilangan terkecil antara argumen individu dan item tatasusunan.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to compare."
        values: "Nombor individu atau susunan nombor untuk dibandingkan."
      }
    },
    minInArray: {
      // [Auto-translated] "Finds the smallest number in a data field. Returns that number or a value from another field in the same item."
      description: "Mencari nombor terkecil dalam medan data. Mengembalikan nombor itu atau nilai dari medan lain dalam item yang sama.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "Koleksi item untuk dibaca, seperti Matriks Multi-Pilih, Matriks Dinamik, atau Jawapan Panel Dinamik yang dirujuk sebagai '{order}'.",
        // [Auto-translated] "The quoted name of the data field to compare, such as a matrix column or panel question named `'price'`."
        valueField: "Nama medan data yang dipetik untuk dibandingkan, seperti lajur matriks atau soalan panel bernama ''price''.",
        // [Auto-translated] "A quoted data field name or a filter expression. If you pass a field name, the result comes from the item with the smallest number."
        returnFieldOrFilter: "Nama medan data yang dipetik atau ungkapan penapis. Jika anda menghantar nama medan, hasilnya datang daripada item dengan nombor terkecil.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`. Use this parameter when `returnFieldOrFilter` specifies a data field."
        filter: "Ungkapan yang memilih item berdasarkan nilai medan mereka, seperti '{price} > 0'. Gunakan parameter ini apabila 'returnFieldOrFilter' menentukan medan data."
      }
    },
    month: {
      // [Auto-translated] "Extracts the month from a date as a number from 1 (January) to 12 (December)."
      description: "Mengekstrak bulan dari tarikh sebagai nombor dari 1 (Januari) hingga 12 (Disember).",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "Nilai tarikh, seperti {startDate}. Menggunakan tarikh hari ini jika diabaikan atau kosong."
      }
    },
    propertyValue: {
      // [Auto-translated] "Obsolete. Use a property reference such as `{$q1.visible}` instead."
      description: "Usang. Gunakan rujukan sifat seperti '{$q 1.visible}' sebagai gantinya.",
      params: {
        // [Auto-translated] "The quoted name of the question, such as 'q1'."
        questionName: "Nama soalan yang dipetik, seperti 'q1'.",
        // [Auto-translated] "The quoted name of the property to read, such as 'visible'."
        propertyName: "Nama yang dipetik bagi harta yang akan dibaca, seperti 'visible'."
      }
    },
    round: {
      // [Auto-translated] "Rounds a number to the nearest value at the specified precision."
      description: "Membundarkan nombor kepada nilai terdekat pada ketepatan yang ditentukan.",
      params: {
        // [Auto-translated] "The number to round."
        num: "Nombor untuk dibundarkan.",
        // [Auto-translated] "Number of decimal places. Defaults to 0 for rounding to a whole number."
        precision: "Bilangan tempat perpuluhan. Lalai kepada 0 untuk membundarkan kepada nombor bulat."
      }
    },
    substring: {
      // [Auto-translated] "Extracts a portion of text using zero-based character positions."
      description: "Mengekstrak sebahagian teks menggunakan kedudukan aksara berasaskan sifar.",
      params: {
        // [Auto-translated] "The text to extract from. Numbers are converted to strings before characters are extracted."
        text: "Teks yang hendak diekstrak. Nombor ditukar kepada rentetan sebelum aksara diekstrak.",
        // [Auto-translated] "Zero-based position of the first character to include."
        start: "Kedudukan berasaskan sifar bagi watak pertama yang dimasukkan.",
        // [Auto-translated] "Zero-based position of the first character to leave out. Defaults to the end of the text."
        end: "Kedudukan berasaskan sifar bagi aksara pertama yang ditinggalkan. Secara lalai di hujung teks."
      }
    },
    sum: {
      // [Auto-translated] "Adds numbers from individual arguments and arrays, including nested arrays."
      description: "Menambah nombor daripada argumen dan array individu, termasuk array bersarang.",
      params: {
        // [Auto-translated] "Individual numbers or arrays of numbers to add."
        values: "Nombor individu atau susunan nombor untuk ditambah."
      }
    },
    sumInArray: {
      // [Auto-translated] "Adds the numbers from a specified data field in a collection of items."
      description: "Menambah nombor dari medan data yang ditentukan dalam koleksi item.",
      params: {
        // [Auto-translated] "The collection of items to read, such as a Multi-Select Matrix, Dynamic Matrix, or Dynamic Panel answer referenced as `{orders}`."
        question: "Koleksi item untuk dibaca, seperti Matriks Multi-Pilih, Matriks Dinamik, atau Jawapan Panel Dinamik yang dirujuk sebagai '{order}'.",
        // [Auto-translated] "The quoted name of the data field to sum, such as a matrix column or panel question named `'total'`."
        dataFieldName: "Nama medan data yang dipetik untuk dijumlahkan, seperti lajur matriks atau soalan panel bernama ''total''.",
        // [Auto-translated] "An expression that selects items by their field values, such as `{price} > 0`."
        filter: "Ungkapan yang memilih item berdasarkan nilai medannya, seperti '{price} > 0'."
      }
    },
    today: {
      // [Auto-translated] "Returns today's date with the time set to `00:00:00.000`. You can add or subtract days."
      description: "Mengembalikan tarikh hari ini dengan masa ditetapkan kepada '00:00:00.000'. Anda boleh menambah atau menolak hari.",
      params: {
        // [Auto-translated] "Days to shift from today. Defaults to 0. Use -1 for yesterday."
        daysToAdd: "Hari untuk beralih dari hari ini. Lalai kepada 0. Gunakan -1 untuk semalam."
      }
    },
    trunc: {
      // [Auto-translated] "Discards digits beyond the specified number of decimal places."
      description: "Buang digit melebihi bilangan tempat perpuluhan yang ditetapkan.",
      params: {
        // [Auto-translated] "The number to truncate."
        num: "Nombor yang perlu dipotong.",
        // [Auto-translated] "Number of decimal places to keep. Defaults to 0 to keep only the integer part."
        precision: "Bilangan tempat perpuluhan untuk disimpan. Lalai kepada 0 untuk mengekalkan hanya bahagian integer."
      }
    },
    weekday: {
      // [Auto-translated] "Extracts the day of the week from a date as a number from 0 (Sunday) to 6 (Saturday)."
      description: "Mengekstrak hari dalam minggu daripada tarikh sebagai nombor dari 0 (Ahad) hingga 6 (Sabtu).",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "Nilai tarikh, seperti {startDate}. Menggunakan tarikh hari ini jika diabaikan atau kosong."
      }
    },
    year: {
      // [Auto-translated] "Extracts the calendar year from a date."
      description: "Mengekstrak tahun kalendar daripada tarikh.",
      params: {
        // [Auto-translated] "A date value, such as {startDate}. Uses today's date if omitted or empty."
        date: "Nilai tarikh, seperti {startDate}. Menggunakan tarikh hari ini jika diabaikan atau kosong."
      }
    }
  }
};

setupLocale({ localeCode: "ms", strings: msStrings });