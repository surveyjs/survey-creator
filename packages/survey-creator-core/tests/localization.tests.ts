import { editorLocalization, defaultStrings, getLocaleStrings } from "../src/editorLocalization";
import { CreatorTester } from "./creator-tester";
import { SurveyCreatorModel } from "../src/creator-base";
import { setEditorLocaleStrings } from "./editor-locale-stub";
import { Action, Serializer, surveyLocalization } from "survey-core";
export * from "../src/localization/italian";
export * from "../src/localization/french";
import { enStrings } from "../src/localization/english";

test("Get nested property", () => {
  expect(editorLocalization.getString("qt.text")).toEqual("Single-Line Input");
  expect(editorLocalization.getString("qt.text1")).toEqual("text1");
  expect(editorLocalization.getString("qt1.text")).toEqual("text");
});
test("Get property name and title", () => {
  expect(editorLocalization.getPropertyName("text_name")).toEqual("Name");
  expect(editorLocalization.getPropertyTitle("text_name")).toEqual("");
  expect(editorLocalization.getPropertyName("text_title")).toEqual(defaultStrings.p.title.name);
  expect(editorLocalization.getPropertyTitle("text_title")).toEqual(defaultStrings.p.title.title);
});
test("Get property name from pe. based on class name", () => {
  const pe: any = defaultStrings.pe;
  pe.testProperty = "All";
  pe.testProperty2 = "All2";
  const pe_survey = pe.survey;
  const pe_question = pe.question;
  const pe_text = pe.text;
  pe.survey = { testProperty: "Survey" };
  pe.question = { testProperty: "Question", testProperty2: "Question2", testProperty3: "Question3" };
  pe.text = { testProperty: "Text" };

  expect(editorLocalization.getPropertyNameInEditor("base", "testProperty")).toEqual("All");
  expect(editorLocalization.getPropertyNameInEditor("page", "testProperty")).toEqual("All");
  expect(editorLocalization.getPropertyNameInEditor("survey", "testProperty")).toEqual("Survey");
  expect(editorLocalization.getPropertyNameInEditor("question", "testProperty")).toEqual("Question");
  expect(editorLocalization.getPropertyNameInEditor("matrix", "testProperty")).toEqual("Question");
  expect(editorLocalization.getPropertyNameInEditor("text", "testProperty")).toEqual("Text");
  expect(editorLocalization.getPropertyNameInEditor("survey", "showTOC")).toEqual("Show table of contents (TOC)");

  expect(editorLocalization.getPropertyNameInEditor("base", "testProperty2")).toEqual("All2");
  expect(editorLocalization.getPropertyNameInEditor("page", "testProperty2")).toEqual("All2");
  expect(editorLocalization.getPropertyNameInEditor("survey", "testProperty2")).toEqual("All2");
  expect(editorLocalization.getPropertyNameInEditor("question", "testProperty2")).toEqual("Question2");
  expect(editorLocalization.getPropertyNameInEditor("matrix", "testProperty2")).toEqual("Question2");
  expect(editorLocalization.getPropertyNameInEditor("text", "testProperty2")).toEqual("Question2");
  expect(editorLocalization.getPropertyNameInEditor("matrix", "testProperty3")).toEqual("Question3");
  expect(editorLocalization.getPropertyNameInEditor("text", "testProperty3")).toEqual("Question3");

  expect(editorLocalization.getPropertyNameInEditor("expression", "format")).toEqual("Formatted string");
  pe.survey = pe_survey;
  pe.question = pe_question;
  pe.text = pe_text;
});
test("Get property description from peHelp. based on class name", () => {
  const peHelp: any = defaultStrings.pehelp;
  peHelp.testProperty = "Help_All";
  peHelp.testProperty2 = "Help_All2";
  peHelp.survey = { testProperty: "Help_Survey" };
  peHelp.question = { testProperty: "Help_Question", testProperty2: "Help_Question2", testProperty3: "Help_Question3" };
  peHelp["question@row"] = { testProperty: "Help_Question@Row" };
  peHelp.text = { testProperty: "Help_Text" };
  expect(editorLocalization.getPropertyHelpInEditor("base", "testProperty")).toEqual("Help_All");
  expect(editorLocalization.getPropertyHelpInEditor("page", "testProperty")).toEqual("Help_All");
  expect(editorLocalization.getPropertyHelpInEditor("survey", "testProperty")).toEqual("Help_Survey");
  expect(editorLocalization.getPropertyHelpInEditor("question", "testProperty")).toEqual("Help_Question");
  expect(editorLocalization.getPropertyHelpInEditor("matrix", "testProperty")).toEqual("Help_Question");
  expect(editorLocalization.getPropertyHelpInEditor("text", "testProperty")).toEqual("Help_Text");

  expect(editorLocalization.getPropertyHelpInEditor("base", "testProperty2")).toEqual("Help_All2");
  expect(editorLocalization.getPropertyHelpInEditor("page", "testProperty2")).toEqual("Help_All2");
  expect(editorLocalization.getPropertyHelpInEditor("survey", "testProperty2")).toEqual("Help_All2");
  expect(editorLocalization.getPropertyHelpInEditor("question", "testProperty2")).toEqual("Help_Question2");
  expect(editorLocalization.getPropertyHelpInEditor("matrix", "testProperty2")).toEqual("Help_Question2");
  expect(editorLocalization.getPropertyHelpInEditor("text", "testProperty2")).toEqual("Help_Question2");
  expect(editorLocalization.getPropertyHelpInEditor("matrix", "testProperty3")).toEqual("Help_Question3");
  expect(editorLocalization.getPropertyHelpInEditor("text", "testProperty3")).toEqual("Help_Question3");
  expect(editorLocalization.getPropertyHelpInEditor("text", "test", "expression")).toBeFalsy();
  expect(editorLocalization.getPropertyHelpInEditor("dropdown", "valueName", "string")).toBeTruthy();
  expect(editorLocalization.getPropertyHelpInEditor("choicesByUrl", "valueName", "string")).toBeTruthy();

  expect(editorLocalization.getPropertyHelpInEditor("question@row", "testProperty")).toEqual("Help_Question@Row");
  expect(editorLocalization.getPropertyHelpInEditor("question@row", "testProperty2")).toEqual("Help_Question2");
  expect(editorLocalization.getPropertyHelpInEditor("text@row", "testProperty")).toEqual("Help_Text");
});
test("Get property placeholder", () => {
  defaultStrings.pe["valueName_placeholder"] = "pl_val1";
  const definition: any = { question: { description: "pl_val2" } };
  defaultStrings.peplaceholder = definition;
  expect(editorLocalization.getPropertyPlaceholder("checkbox", "valueName")).toEqual("pl_val1");
  expect(editorLocalization.getPropertyPlaceholder("checkbox", "description")).toEqual("pl_val2");
});
test("Get value name from pv. based on property name", () => {
  const pv: any = defaultStrings.pv;
  pv.testValue = "All";
  pv.questionOrder = { testValue: "Question" };
  expect(editorLocalization.getPropertyValueInEditor("questionOrder", "testValue")).toEqual("Question");
  expect(editorLocalization.getPropertyValueInEditor("noQuestionOrder", "testValue")).toEqual("All");
});
test("getProperty function breaks on word automatically", () => {
  expect(editorLocalization.getProperty("someGoodProperty")).toEqual("Some good property");
  expect(editorLocalization.getPropertyName("title")).toEqual("Title");
  expect(editorLocalization.getPropertyName("title", "My title")).toEqual("My title");
  editorLocalization.camelCaseBreaking = false;
  expect(editorLocalization.getProperty("aGoodProperty")).toEqual("aGoodProperty");
  editorLocalization.camelCaseBreaking = true;
});
test("add de localization", () => {
  const deutschStrings = {
    p: {
      isRequired: "Wird benötigt", // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code
    },
  };
  const restoreDe = setEditorLocaleStrings("de", deutschStrings);
  const savedCurrentLocale = editorLocalization.currentLocale;
  try {
    editorLocalization.currentLocale = "de";
    expect(editorLocalization.getString("p.isRequired")).toEqual(deutschStrings.p.isRequired);
    expect(editorLocalization.getString("op.empty")).toEqual(defaultStrings.op.empty);
  } finally {
    // getLocale() falls back to "en", not to defaultLocale, so a stale current "de" breaks tests that switch defaultLocale
    editorLocalization.currentLocale = savedCurrentLocale;
    restoreDe();
  }
});
test("change default ('en') locale", () => {
  const enStrings = defaultStrings;
  enStrings.p.isRequired = "some new text";

  editorLocalization.locales["en"] = enStrings;
  editorLocalization.currentLocale = "en";

  expect(editorLocalization.getString("p.isRequired")).toEqual(enStrings.p.isRequired);
});

test("change string to empty string", () => {
  var enStrings = defaultStrings;
  var prevValue = enStrings.ed.addNewQuestion;
  enStrings.ed.addNewQuestion = "";

  expect(editorLocalization.getString("ed.addNewQuestion")).toEqual("");
  enStrings.ed.addNewQuestion = prevValue;
});

test("getPropertyNameInEditor", () => {
  expect(editorLocalization.getPropertyNameInEditor("rating", "rateMin")).toEqual("Minimum rating value");
  expect(editorLocalization.getPropertyNameInEditor("question", "someGoodProperty")).toEqual("Some good property");
  expect(editorLocalization.getPropertyNameInEditor("question", "title")).toEqual("Question title");
});

test("getPropertyNameInEditor, go to p, if pe is emtpy", () => {
  var enStrings = defaultStrings;
  enStrings.p["isRequired2"] = "some new text";

  editorLocalization.locales["en"] = enStrings;
  editorLocalization.currentLocale = "en";

  expect(editorLocalization.getPropertyNameInEditor("question", "isRequired2")).toEqual("some new text");
});
test("getPropertyValue and convertToCamelCase", () => {
  expect(editorLocalization.getPropertyValue("file")).toEqual("Local file");
  expect(editorLocalization.convertToCamelCase("onTop")).toEqual("On top");
  expect(editorLocalization.convertToCamelCase("USD")).toEqual("USD");
  expect(editorLocalization.convertToCamelCase("USD", true)).toEqual("USD");
  expect(editorLocalization.getPropertyValue("USD")).toEqual("USD");
});
test("getPropertyValue and spaces", () => {
  expect(editorLocalization.convertToCamelCase("Top")).toEqual("Top");
  expect(editorLocalization.convertToCamelCase("On top")).toEqual("On top");
  expect(editorLocalization.convertToCamelCase("On Top")).toEqual("On Top");
  expect(editorLocalization.convertToCamelCase("My First Option")).toEqual("My First Option");
  expect(editorLocalization.getPropertyValue("Another test")).toEqual("Another test");
  expect(editorLocalization.convertToCamelCase("showTOC")).toEqual("Show TOC");
});
test("Update innerItem on changign title", (): any => {
  const item: any = {
    id: "test",
    locTitleName: "tabs.designer",
    locTooltipName: "tabs.designer"
  };
  const action = new Action(item);
  expect(action.locTitle.text).toEqual("Designer");
  expect(action.title).toEqual("Designer");
  expect(action.tooltip).toEqual("Designer");
});
test("Change Creator locale property", (): any => {
  const deutschStrings: any = {
    ed: {
      logic: "Logik",
      saveSurvey: "Umfrage speichern"
    },
    pe: {
      title: "Titel",
      format: "Format de",
      survey: {
        title: "Survey titel",
      }
    },
    qt: {
      text: "Text"
    },
    toolboxCategories: {
      choice: "Choices de"
    }
  };
  const restoreDe = setEditorLocaleStrings("de", deutschStrings);
  try {
    const creator = new CreatorTester({ showLogicTab: true, showTranslationTab: true });
    creator.toolbox.showCategoryTitles = true;
    creator.JSON = { pages: [{ name: "page1", elements: [{ type: "text", name: "q1" }, { type: "expression", name: "q2" }] }] };
    const tabButton = creator.tabs.filter(item => item.title === "Logic")[0];
    const tabPreview = creator.tabs.filter(item => item.title === "Preview")[0];
    const textQuestion = creator.toolbox.actions.filter(item => item.title === "Single-Line Input")[0];
    const saveAction = creator.toolbar.actions.filter(item => item.title === "Save Survey")[0];
    const choiceCategory = creator.toolbox.categories.filter(item => item.name === "choice")[0];
    expect(tabPreview).toBeTruthy();
    const surveyTitle = creator.propertyGrid.getQuestionByName("title").title;

    creator.locale = "de";
    expect(creator.propertyGrid.getQuestionByName("title").title).toEqual("Survey titel");
    expect(tabButton.title).toEqual("Logik");
    expect(textQuestion.title).toEqual("Text");
    expect(choiceCategory.title).toEqual("Choices de");
    expect(textQuestion.locTitle.renderedHtml).toEqual("Text");
    expect(saveAction.locTitle.text).toEqual("Umfrage speichern");
    creator.selectElement(creator.survey.getQuestionByName("q2"));
    expect(creator.propertyGrid.getQuestionByName("format").title).toEqual("Format de");
    creator.selectElement(creator.survey);

    creator.locale = "";
    expect(creator.propertyGrid.getQuestionByName("title").title).toEqual(surveyTitle);
    expect(tabButton.title).toEqual("Logic");
    expect(choiceCategory.title).toEqual("Choice Questions");
    expect(textQuestion.title).toEqual("Single-Line Input");
    expect(textQuestion.locTitle.renderedHtml).toEqual("Single-Line Input");
    expect(saveAction.title).toEqual("Save Survey");
  } finally {
    restoreDe();
  }
});
test("Check creator license localization", (): any => {
  const creator = new CreatorTester({});
  expect(creator.licenseText).toBe(editorLocalization.locales["en"].survey.license);
});
test("getPropertyValue autoGenerate and boolean", () => {
  expect(editorLocalization.getPropertyValueInEditor("autoGenerate", true)).toEqual("Auto-generate");
  expect(editorLocalization.getPropertyValueInEditor("autoGenerate", false)).toEqual("Manual");
  const deutschStrings: any = {
    pv: {
      autoGenerate: {
        "true": "Generieren",
        "false": "Manuell Eintragen"
      }
    }
  };
  const restoreDe = setEditorLocaleStrings("de", deutschStrings);
  try {
    editorLocalization.currentLocale = "de";
    expect(editorLocalization.getPropertyValueInEditor("autoGenerate", true)).toEqual("Generieren");
    expect(editorLocalization.getPropertyValueInEditor("autoGenerate", false)).toEqual("Manuell Eintragen");
    editorLocalization.currentLocale = "";
  } finally {
    restoreDe();
  }
});
test("it and it-custom translation", () => {
  const customStrings: any = {
    qt: {
      checkbox: "Checkbox-it-custom"
    }
  };
  editorLocalization.locales["it-custom"] = customStrings;
  editorLocalization.currentLocale = "it-custom";
  expect(editorLocalization.getString("qt.checkbox")).toEqual("Checkbox-it-custom");
  expect(editorLocalization.getString("qt.text")).toEqual("Testo semplice");
  editorLocalization.currentLocale = "";
});
test("it and it-custom translation", () => {
  expect(editorLocalization.defaultLocale).toEqual("en");
  expect(editorLocalization.getLocale().qt.text).toEqual("Single-Line Input");
  editorLocalization.defaultLocale = "it";
  expect(editorLocalization.getLocale().qt.text).toEqual("Testo semplice");
  const customStrings: any = {
    qt: {
      checkbox: "Checkbox-it-custom"
    }
  };
  editorLocalization.locales["custom"] = customStrings;
  editorLocalization.currentLocale = "custom";
  expect(editorLocalization.getString("qt.checkbox")).toEqual("Checkbox-it-custom");
  expect(editorLocalization.getString("qt.text")).toEqual("Testo semplice");
  editorLocalization.defaultLocale = "en";
});
test("Get property name from pe. based on class name", () => {
  editorLocalization.currentLocale = "";
  editorLocalization.defaultLocale = "fr";
  expect(editorLocalization.getPropertyNameInEditor("survey", "title")).toEqual("Titre du questionnaire");
  editorLocalization.defaultLocale = "it";
  expect(editorLocalization.getPropertyNameInEditor("survey", "title")).toEqual("Titolo del sondaggio");
  editorLocalization.defaultLocale = "en";
});
test("Support preset locale strings", () => {
  editorLocalization.currentLocale = "";
  editorLocalization.defaultLocale = "en";
  expect(editorLocalization.getString("qt.text")).toEqual("Single-Line Input");
  editorLocalization.getLocale().pe.survey.title = "Survey title";
  expect(editorLocalization.getPropertyNameInEditor("survey", "title")).toEqual("Survey title");
  editorLocalization.defaultLocale = "fr";
  expect(editorLocalization.getString("qt.text")).toEqual("Champ de saisie");
  expect(editorLocalization.getPropertyNameInEditor("survey", "title")).toEqual("Titre du questionnaire");
  editorLocalization.defaultLocale = "it";
  expect(editorLocalization.getString("qt.text")).toEqual("Testo semplice");
  expect(editorLocalization.getPropertyNameInEditor("survey", "title")).toEqual("Titolo del sondaggio");

  editorLocalization.presetStrings = {
    en: { qt: { text: "Text - en preset" }, pe: { survey: { title: "Survey title - en preset" } } },
    fr: { qt: { text: "Text - fr preset" }, pe: { survey: { title: "Survey title - fr preset" } } },
    it: { qt: { text: "Text - it preset" }, pe: { survey: { title: "Survey title - it preset" } } }
  };
  editorLocalization.defaultLocale = "";
  expect(editorLocalization.getString("qt.text")).toEqual("Text - en preset");
  expect(editorLocalization.getPropertyNameInEditor("survey", "title")).toEqual("Survey title - en preset");
  editorLocalization.defaultLocale = "fr";
  expect(editorLocalization.getString("qt.text")).toEqual("Text - fr preset");
  expect(editorLocalization.getPropertyNameInEditor("survey", "title")).toEqual("Survey title - fr preset");
  editorLocalization.defaultLocale = "it";
  expect(editorLocalization.getString("qt.text")).toEqual("Text - it preset");
  expect(editorLocalization.getPropertyNameInEditor("survey", "title")).toEqual("Survey title - it preset");

  editorLocalization.defaultLocale = "";
  editorLocalization.presetStrings = undefined;
  expect(editorLocalization.getString("qt.text")).toEqual("Single-Line Input");
  expect(editorLocalization.getPropertyNameInEditor("survey", "title")).toEqual("Survey title");
  editorLocalization.defaultLocale = "fr";
  expect(editorLocalization.getString("qt.text")).toEqual("Champ de saisie");
  expect(editorLocalization.getPropertyNameInEditor("survey", "title")).toEqual("Titre du questionnaire");
  editorLocalization.defaultLocale = "it";
  expect(editorLocalization.getString("qt.text")).toEqual("Testo semplice");
  expect(editorLocalization.getPropertyNameInEditor("survey", "title")).toEqual("Titolo del sondaggio");

  editorLocalization.defaultLocale = "";
});
test("All properties should be in English translation", () => {
  const classes = ["survey", "matrixdropdown", "calculatedvalue", "choicesByUrl", "multipletextitem", "sortcriterion", "filterpreset", "filterfield"];
  const addClasses = (baseClassName: string): void => {
    classes.push(baseClassName);
    Serializer.getChildrenClasses(baseClassName, true).forEach((qType) => {
      if (["linkvalue", "color"].indexOf(qType.name) < 0) {
        classes.push(qType.name);
      }
    });
  };
  addClasses("panelbase");
  addClasses("question");
  addClasses("expressionitem");
  addClasses("itemvalue");
  addClasses("trigger");
  addClasses("surveyvalidator");
  addClasses("masksettings");
  const errors = new Array<any>();
  const englishStrings = enStrings;
  const checkPropertyDisplayName = (className: string, propertyName: string): void => {
    if (!!englishStrings.p[propertyName]) return;
    if (!!englishStrings.pe[propertyName]) return;
    let cl: any = Serializer.findClass(className);
    if (cl.parentName) {
      if (!!cl.parentName && Serializer.findProperty(cl.parentName, propertyName)) return;
    }
    while(!!cl) {
      const tClass = englishStrings.pe[cl.name];
      if (tClass && !!tClass[propertyName]) return;
      cl = !!cl.parentName ? Serializer.findClass(cl.parentName) : undefined;
    }
    errors.push({ className: className, propertyName: propertyName });
  };
  classes.forEach((className) => {
    Serializer.getProperties(className).forEach((prop) => {
      if (prop.visible !== false) {
        checkPropertyDisplayName(className, prop.name);
      }
    });
  });
  if (errors.length > 0) {
    //eslint-disable-next-line no-console
    console.log("error ", errors[0]);
  }
  expect(errors).toHaveLength(0);
});
test("getLocaleStrings function, Bug#6754", () => {
  expect(getLocaleStrings("en").qt.text).toEqual("Single-Line Input");
  expect(getLocaleStrings("it").qt.text).toEqual("Testo semplice");
  editorLocalization.defaultLocale = "it";
  expect(getLocaleStrings("").qt.text).toEqual("Testo semplice");
  expect(getLocaleStrings("en").qt.text).toEqual("Single-Line Input");
  expect(getLocaleStrings("it").qt.text).toEqual("Testo semplice");
  editorLocalization.defaultLocale = "en";
});
test("creator.sidebar.header.title & creator.locale, bug#7130", () => {
  const creator = new CreatorTester({ showTranslationTab: true });
  expect(creator.sidebar.header.title).toBe("Survey Settings");
  creator.locale = "fr";
  creator.JSON = {};
  expect(creator.sidebar.header.title).toBe("Paramètres du sondage"); // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code
  creator.activeTab = "translation";
  expect(creator.sidebar.header.title).toBe("Traduction");
  creator.locale = "en";
  expect(creator.sidebar.header.title).toBe("Languages");
});
test("Preset strings", () => {
  editorLocalization.presetStrings = {
    en: {
      qt: { text: "Text - en preset" }, pe: { survey: { title: "Survey title - en preset" } },
      pehelp: { panel: { description: "Some code" } } }
  };
  expect(editorLocalization.getString("qt.text")).toEqual("Text - en preset");
  expect(editorLocalization.getPropertyNameInEditor("survey", "title")).toEqual("Survey title - en preset");
  expect(editorLocalization.getPropertyHelpInEditor("panel", "description")).toEqual("Some code");
  expect(editorLocalization.getPropertyHelpInEditor("panel", "name")).toEqual("A panel ID that is not visible to respondents.");
  editorLocalization.presetStrings = undefined;
});
test("Navigation text alignment labels start with a capital letter", () => {
  expect(editorLocalization.getPropertyValueInEditor("progressBarNavigationTextLocation", "top")).toEqual("Top");
  expect(editorLocalization.getPropertyValueInEditor("progressBarNavigationTextLocation", "bottom")).toEqual("Bottom");
  expect(editorLocalization.getPropertyValueInEditor("progressBarNavigationTextLocation", "inline")).toEqual("Inline");
});

test("onGetExternalString: a key the creator doesn't have gives an empty string", () => {
  const getExternal = (name: string, locale: string): string => surveyLocalization.onGetExternalString(name, locale);
  const restoreDe = setEditorLocaleStrings("de", { ed: { addNewQuestion: "Add question (de)" } });
  try {
    expect(getExternal("ed.someMissingString", "")).toBe("");
    expect(getExternal("expressionFunctions.age.params.birthdate", "")).toBe("");
    expect(getExternal("expressionFunctions.age.description", "de")).toBe("");
    expect(getExternal("someMissingTopLevelString", "de")).toBe("");
    expect(getExternal("", "de")).toBe("");
  } finally {
    restoreDe();
  }
});
test("onGetExternalString: an object value gives an empty string", () => {
  const getExternal = (name: string, locale: string): string => surveyLocalization.onGetExternalString(name, locale);
  const restoreDe = setEditorLocaleStrings("de", {
    expressionFunctions: { age: { description: "Age (de)", params: { birthdate: "Birth date (de)" } } }
  });
  try {
    expect(getExternal("expressionFunctions.age", "de")).toBe("");
    expect(getExternal("expressionFunctions.age.params", "de")).toBe("");
    expect(getExternal("pe.tabs", "")).toBe("");
  } finally {
    restoreDe();
  }
});
test("onGetExternalString: existing strings", () => {
  const getExternal = (name: string, locale: string): string => surveyLocalization.onGetExternalString(name, locale);
  const restoreDe = setEditorLocaleStrings("de", {
    topLevelString: "Top level (de)",
    ed: { addNewQuestion: "Add question (de)", testSurvey: "Preview (old key, de)" },
    expressionFunctions: { age: { description: "Age (de)", params: { birthdate: "Birth date (de)" } } }
  });
  try {
    expect(getExternal("ed.addNewQuestion", "de")).toBe("Add question (de)");
    expect(getExternal("expressionFunctions.age.description", "de")).toBe("Age (de)");
    expect(getExternal("expressionFunctions.age.params.birthdate", "de")).toBe("Birth date (de)");
    expect(getExternal("topLevelString", "de")).toBe("Top level (de)");
    // A key the locale lacks falls back to the creator English
    expect(getExternal("ed.addNewTypeQuestion", "de")).toBe(enStrings.ed.addNewTypeQuestion);
    // A string equal to its own last key segment is still found
    expect(enStrings.pe.and).toBe("and");
    expect(getExternal("pe.and", "")).toBe("and");
    expect(getExternal("pe.and", "de")).toBe("and");
    // Renamed keys: the old key in a locale still answers the new one
    expect(getExternal("tabs.preview", "de")).toBe("Preview (old key, de)");
    expect(getExternal("tabs.preview", "")).toBe(enStrings.tabs.preview);
  } finally {
    restoreDe();
  }
});

test("A new creator inherits the locale of the previous creator in a browser", () => {
  const savedLocale = editorLocalization.currentLocale;
  try {
    editorLocalization.currentLocale = "";
    new SurveyCreatorModel().locale = "fr";
    const second = new SurveyCreatorModel();
    expect(second.locale).toBe("fr");
    expect(second.toolbox.getItemByName("comment").title).toBe("Commentaire");
  } finally {
    editorLocalization.currentLocale = savedLocale;
  }
});
