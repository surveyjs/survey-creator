import { Serializer, SurveyModel, surveyLocalization, Base, QuestionDropdownModel, PanelModel, QuestionMatrixDropdownModel, QuestionTextModel, QuestionCommentModel, ListModel, LocalizableString, Action, IAction, ItemValue, QuestionMatrixDynamicModel, QuestionMatrixModel, PanelModelBase, ComponentCollection, settings as coreSettings } from "survey-core";
import { Translation, TranslationGroup, TranslationItem } from "../../src/components/tabs/translation";
import {
  countRootBuilds, createTreeOnceCreator, getModelSnapshot, getTranslationModel, getTranslationPlugin, getTreeOnceJSON, getTreeSnapshot
} from "./translation-tree-once-helper";
import { treeOnceBaseline } from "./translation-tree-once-baseline";
import {
  TranslationTestMode, createMultipleLanguagesCreator, createTranslationCreatorInMode, findStringMatrix, findStringMatrixByContext, getGroupPanel, getLocaleCell, getLocaleCells,
  getLocaleColumnNames, getLocaleColumns, getLocaleColumnTitles, getMultipleLanguagesModel, getQuestionCellHtml, getRowItem,
  getSettingsAction, getSideBySideModel, getStringMatrices, getStringMatrix, getStringMatrixNames, getTargetCell, withFakeDialog
} from "./translation-test-kit";
import { TabTranslationPlugin } from "../../src/components/tabs/translation-plugin";
import { EmptySurveyCreatorOptions, settings } from "../../src/creator-settings";
import { CreatorTester } from "../creator-tester";
import { setEditorLocaleStrings } from "../editor-locale-stub";
import { parse } from "papaparse";
import "survey-core/survey.i18n";
import { editorLocalization } from "../../src/editorLocalization";
export * from "../../src/localization/russian";
export * from "../../src/localization/french";

test("Fire callback on base objects creation", () => {
  const survey = new SurveyModel();
  survey.addNewPage("p1");
  const q = survey.pages[0].addNewQuestion("text", "q1");
  q.title = "some value";
  const cretorHash = {};
  const translation = new Translation(survey, null);
  translation.reset();
  translation.makeObservable((obj: Base) => {
    const type = obj.getType();
    if (!cretorHash[type]) {
      cretorHash[type] = 0;
    }
    cretorHash[type] = cretorHash[type] + 1;
  });
  expect(cretorHash["translation"]).toEqual(1);
  expect(cretorHash["translationgroup"]).toEqual(3);
  expect(cretorHash["translationitem"]).toEqual(1);
  expect(cretorHash["translationitemstring"]).toBeFalsy();
  let group = translation.root.groups[0];
  expect(group.items).toHaveLength(1);
  expect(group.items[0].name).toEqual("q1");
  group = group.groups[0];
  expect(group.items[0].name).toEqual("title");
  const val = group.locItems[0].values("");
  expect(cretorHash["translationitemstring"]).toEqual(1);
});

test("settingsSurvey layout", () => {
  const survey = new SurveyModel({
    pages: [
      {
        name: "page1",
        elements: [
          {
            type: "text",
            name: "question1",
            title: "Question 1"
          }
        ]
      }
    ]
  });
  const translation = new Translation(survey);
  // The languages matrix and the Actions group (its caption and the CSV buttons).
  expect(translation.settingsSurvey.getAllPanels().map(panel => panel.name)).toEqual(["translationActions"]);
  expect(translation.settingsSurvey.getAllQuestions().map(q => q.name)).toEqual(["locales", "translationActionsCaption"]);
  const question = <QuestionMatrixDynamicModel>translation.settingsSurvey.getQuestionByName("locales");
  expect(question.title).toBe("Languages");
  expect(question.showHeader).toBeFalsy();
  expect(question.allowAddRows).toBeFalsy();
});

test("create available locales", () => {
  const survey = new SurveyModel({
    pages: [
      {
        name: "page1",
        elements: [
          {
            type: "checkbox",
            name: "question1",
            title: {
              default: "question 1",
              fr: "quéstion 1", // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code
              it: "quéstion 1", // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code
              es: "quéstion 1" // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code
            },
            choices: ["item1", "item2", "item3"]
          }
        ]
      }
    ]
  });
  surveyLocalization.supportedLocales = ["fr", "de"];
  const translation = new Translation(survey);
  translation.reset();
  expect(translation.getSelectedLocales()).toHaveLength(3);
  expect(translation.getSurveyLocales()[0]).toHaveLength(4);
  translation.addLocale("de");
  expect(translation.getSelectedLocales()).toHaveLength(4);
  surveyLocalization.supportedLocales = [];
});
test("create locales question", () => {
  const survey = new SurveyModel({
    pages: [
      {
        name: "page1",
        elements: [
          {
            type: "checkbox",
            name: "question1",
            title: {
              default: "question 1",
              fr: "quéstion 1", // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code
              it: "quéstion 1", // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code
              es: "quéstion 1" // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code
            },
            choices: ["item1", "item2", "item3"]
          }
        ]
      }
    ]
  });
  surveyLocalization.supportedLocales = ["fr", "de"];
  const translation = new Translation(survey);
  translation.reset();
  expect(translation.locales).toHaveLength(4);
  expect(translation.localesQuestion.allowRowReorder).toBeTruthy();
  const visChoices = translation.getVisibleLocales();
  expect(visChoices).toHaveLength(3);
  expect(visChoices[0]).toEqual("fr");
  expect(visChoices[1]).toEqual("it");
  expect(visChoices[2]).toEqual("es");
  surveyLocalization.supportedLocales = [];
});

test("Recreated strings survey uses a distinct element id space so React remounts it", () => {
  const survey = new SurveyModel({ elements: [
    { type: "text", name: "q1", title: "Q1" },
    { type: "radiogroup", name: "q3", choices: ["Item 1", "Item 2", "Item 3"] }
  ] });
  const translation = new Translation(survey);
  const collectRenderKeys = (s: SurveyModel): string[] => {
    const keys: string[] = [];
    (s.getAllQuestions().filter(q => q.getType() === "matrixdropdown") as QuestionMatrixDropdownModel[]).forEach(m => {
      (<any>m).renderedTable.renderedRows.forEach((rr: any) => {
        keys.push("row" + rr.id);
        rr.cells.forEach((c: any) => keys.push("cell" + c.id));
      });
    });
    return keys;
  };
  translation.reset();
  const survey1 = translation.stringsSurvey;
  const keys1 = collectRenderKeys(survey1);
  // The translation editor's Apply handler (and showAllStrings, import, ...) calls reset(), which
  // fully recreates the strings survey.
  translation.reset();
  const survey2 = translation.stringsSurvey;
  expect(survey2).not.toBe(survey1);
  const keys2 = collectRenderKeys(survey2);
  // With deterministic per-survey ids the two instances emit identical row/cell ids, so React
  // (which keys matrix rows/cells by id) reuses the stale lazy-rendered rows of the disposed survey
  // and the cell textareas never render. Distinct id spaces make the keys differ and force a remount.
  expect(keys1.length).toBeGreaterThan(0);
  expect(keys2.some(k => keys1.indexOf(k) !== -1)).toBe(false);
});
test("The strings survey has a fixed responsive width mode and does not compute it over its elements", () => {
  const survey = new SurveyModel({ pages: [
    { name: "page1", elements: [{ type: "panel", name: "panel1", elements: [{ type: "text", name: "q1", title: "Q1" }] }] },
    { name: "page2", elements: [{ type: "radiogroup", name: "q2", choices: ["Item 1", "Item 2"] }] }
  ] });
  const translation = new Translation(survey);
  const spy = vi.spyOn(PanelModelBase.prototype, "needResponsiveWidth");
  let contexts: Array<any>;
  try {
    translation.reset();
    contexts = spy.mock.contexts.slice();
  } finally {
    spy.mockRestore();
  }
  const stringsSurvey = translation.stringsSurvey;
  // The header survey (a single matrix) still resolves "auto" - only the grid no longer walks its elements.
  expect(contexts.filter(panel => panel.survey === stringsSurvey)).toHaveLength(0);
  expect(stringsSurvey.widthMode).toBe("responsive");
  // "auto" resolved to the same value: every strings-grid matrix needs a responsive width.
  expect(stringsSurvey.calculatedWidthMode).toBe("responsive");
  expect(stringsSurvey.getAllQuestions().length).toBeGreaterThan(0);
});
test("stringsSurvey - one question in survey", () => {
  const survey = new SurveyModel({
    pages: [
      {
        name: "page1",
        elements: [
          {
            type: "checkbox",
            name: "question1",
            title: {
              default: "question 1",
              fr: "quéstion 1", // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code
              it: "quéstion 1", // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code
              es: "quéstion 1" // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code
            },
            choices: ["item1", "item2", "item3"]
          }
        ]
      }
    ]
  });
  const translation = new Translation(survey);
  translation.reset();
  expect(translation.stringsSurvey.pages).toHaveLength(1);
  const page = translation.stringsSurvey.pages[0];
  expect(page.elements).toHaveLength(1);
  const pagePanel = <PanelModel>page.elements[0];
  expect(pagePanel).toBe(getGroupPanel(translation, "page1"));
  // The page group holds the strings of its elements in a row each: the question title, then its choices.
  expect(getStringMatrixNames(translation)).toEqual(["page1_question1_props0", "question1_choices0", "question1_choices1", "question1_choices2"]);
  expect(pagePanel.elements).toHaveLength(4);
  const question1Props = getStringMatrix(translation, "page1_question1_props0");
  expect(getQuestionCellHtml(question1Props)).toEqual("question1");
  expect(question1Props.titleLocation).toEqual("hidden");
  expect(getLocaleColumns(question1Props)).toHaveLength(4);
  expect(getLocaleColumnNames(question1Props)[0]).toEqual("default");
  expect(getLocaleColumnTitles(question1Props)[0]).toEqual("Source: Default (English)");
  expect(question1Props.rows).toHaveLength(1);
  expect(question1Props.rows[0].value).toEqual("title");
  expect(question1Props.rows[0].text).toEqual("Question title");
  const choicesProps1 = getStringMatrix(translation, "question1_choices0");
  expect(getLocaleColumns(choicesProps1)).toHaveLength(4);
  expect(getLocaleColumnNames(choicesProps1)[0]).toEqual("default");
  expect(getLocaleColumnTitles(choicesProps1)[0]).toEqual("Source: Default (English)");
  expect(getLocaleColumnNames(choicesProps1)[1]).toEqual("fr");
  expect(getLocaleColumnTitles(choicesProps1)[1]).toEqual("Target: Français"); // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code
  expect(choicesProps1.rows).toHaveLength(1);
  expect(choicesProps1.rows[0].value).toEqual("item1");
  expect(choicesProps1.rows[0].text).toEqual("Choices: Item 1");
  const choicesProps2 = getStringMatrix(translation, "question1_choices2");
  expect(choicesProps2.rows).toHaveLength(1);
  expect(choicesProps2.rows[0].value).toEqual("item3");
  expect(choicesProps2.rows[0].text).toEqual("Choices: Item 3");
  expect(question1Props.value).toEqual({
    title: {
      default: "question 1",
      fr: "quéstion 1", // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code
      it: "quéstion 1", // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code
      es: "quéstion 1" // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code
    }
  });
  expect(getLocaleCell(question1Props, "fr").getType()).toEqual("comment");
  expect(getLocaleCell(question1Props, "fr").value).toEqual("quéstion 1"); // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code
  const translationItem: TranslationItem = getRowItem(question1Props);
  expect(translationItem.getLocText("fr")).toEqual("quéstion 1"); // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code
  getLocaleCell(question1Props, "fr").value = "changed fr";
  expect(translationItem.getLocText("fr")).toEqual("changed fr");
});

test("stringsSurvey - check properties text, should use pe. from localization instead of p.", () => {
  const testLocale = editorLocalization.getLocale("test_locale");
  testLocale.pe.rating = {
    title: "test rating title"
  };
  testLocale.pe.minRateDescription = "test rating min description";
  editorLocalization.currentLocale = "test_locale";
  const survey = new SurveyModel({
    pages: [
      {
        name: "page1",
        elements: [
          {
            "type": "rating",
            "name": "nps_score",
            "minRateDescription": "(Most unlikely)",
          },
        ]
      }
    ]
  });
  const translation = new Translation(survey);
  translation.reset();
  expect(translation.stringsSurvey.pages).toHaveLength(1);
  const matrices = getStringMatrices(translation);
  const question1Props = matrices[0];
  expect(question1Props.rows[0].text).toEqual("test rating title");
  const question2Props = matrices[1];
  expect(question2Props.rows[0].text).toEqual("test rating min description");
  editorLocalization.currentLocale = "";
});

test("Add/remove columns on adding/removing locales", () => {
  const survey = new SurveyModel({
    pages: [
      {
        name: "page1",
        elements: [
          {
            type: "text",
            name: "question1"
          }
        ]
      },
      {
        name: "page2",
        elements: [
          {
            type: "text",
            name: "question2"
          }
        ]
      }
    ]
  });
  const translation = new Translation(survey);
  translation.reset();
  const matrix = <QuestionMatrixDropdownModel>(
    translation.stringsSurvey.getAllQuestions()[0]
  );
  expect(getLocaleColumns(matrix)).toHaveLength(1);
  translation.addLocale("de");
  expect(getLocaleColumns(matrix)).toHaveLength(2);
});
test("stringsSurvey and filterPage", () => {
  const survey = new SurveyModel({
    pages: [
      {
        name: "page1",
        elements: [
          {
            type: "text",
            name: "question1",
            title: "Question 1"
          }
        ]
      },
      {
        name: "page2",
        elements: [
          {
            type: "text",
            name: "question2",
            title: "Question 2"
          }
        ]
      }
    ]
  });
  const translation = new Translation(survey);
  translation.reset();
  expect(translation.stringsSurvey.getAllQuestions()).toHaveLength(2);
  translation.filteredPage = survey.pages[0];
  expect(translation.stringsSurvey.getAllQuestions()).toHaveLength(1);
});
test("stringsSurvey and filterPage + one page", () => {
  const survey = new SurveyModel({
    pages: [
      {
        name: "page1",
        elements: [
          {
            type: "text",
            name: "question1",
            title: "Question 1"
          }
        ]
      }
    ]
  });
  const translation = new Translation(survey);
  translation.reset();
  expect(translation.stringsSurvey.getAllQuestions()).toHaveLength(1);
  translation.filteredPage = survey.pages[0];
  expect(translation.stringsSurvey.getAllQuestions()).toHaveLength(1);
});
test("filterPage by the first page shows the survey strings", () => {
  const survey = new SurveyModel({
    title: "Survey Title",
    completedHtml: "Completed",
    pages: [
      { name: "page1", elements: [{ type: "text", name: "question1", title: "Question 1" }] },
      { name: "page2", elements: [{ type: "text", name: "question2", title: "Question 2" }] }
    ]
  });
  const translation = new Translation(survey);
  translation.reset();
  const getNames = (): Array<string> => translation.root.allLocItems.map(item => (!!item.context && !!item.context["name"] ? item.context["name"] : "survey") + "." + item.name);
  expect(getNames()).toEqual(["survey.title", "survey.completedHtml", "question1.title", "question2.title"]);
  translation.filteredPage = survey.pages[0];
  expect(translation.root.obj).toBe(survey);
  expect(getNames()).toEqual(["survey.title", "survey.completedHtml", "question1.title"]);
  translation.filteredPage = survey.pages[1];
  expect(translation.root.obj).toBe(survey.pages[1]);
  expect(getNames()).toEqual(["question2.title"]);
});
test("Translation show All strings and property visibility, #1", () => {
  const creator = new CreatorTester();
  creator.JSON = {
    completedHtml: "Test",
    pages: [
      {
        title: "title1",
        elements: [{ type: "checkbox", name: "question1" }]
      }
    ]
  };
  creator.onPropertyShowing.add((sender, options) => {
    options.show = ["title", "completedHtml"].indexOf(options.property.name) > -1;
  });
  const tabTranslation = new TabTranslationPlugin(creator);
  tabTranslation.activate();
  const translation = tabTranslation.model;
  translation.reset();
  expect(translation.root.locItems).toHaveLength(1);
  translation.showAllStrings = true;
  expect(translation.root.locItems).toHaveLength(2);
});
test("Translation tab & onPropertyShowing errror. We should not have errors, #5869", () => {
  const creator = new CreatorTester();
  creator.JSON = {
    elements: [{ type: "checkbox", name: "question1", choices: ["item1", "item2"] }]
  };
  creator.onPropertyShowing.add((sender, options) => {
    if (options.element.getType() == "survey") {
      options.show = options.property.name == "title";
    }
  });
  const tabTranslation = new TabTranslationPlugin(creator);
  tabTranslation.activate();
  const translation = tabTranslation.model;
  translation.reset();
  expect(translation.root.locItems).toHaveLength(0);
});
test("Translation make translation observable", () => {
  const creator = new CreatorTester();
  creator.JSON = {
    completedHtml: "Test",
    pages: [
      {
        title: "title1",
        elements: [{ type: "checkbox", name: "question1" }]
      }
    ]
  };
  const tabTranslation = new TabTranslationPlugin(creator);
  tabTranslation.activate();
  const translation = tabTranslation.model;
  translation.makeObservable((obj: Base) => {
    obj["tag"] = "Hello!";
  });
  expect(translation["tag"]).toEqual("Hello!");
  expect(translation.root.locItems[0]["tag"]).toEqual("Hello!");
  expect(translation.root.locItems[0].values("en")["tag"]).toEqual("Hello!");
});
test("Translation update filterPageActiontitle after activated, #1", () => {
  let creator = new CreatorTester();
  creator.JSON = {
    completedHtml: "Test",
    pages: [
      {
        name: "page1",
        elements: [{ type: "checkbox", name: "question1" }]
      },
    ]
  };
  const tabTranslationPlugin = new TabTranslationPlugin(creator);
  const filterPageAction = tabTranslationPlugin["filterPageAction"];
  const filterPageList = <ListModel>(filterPageAction.data);
  tabTranslationPlugin.activate();
  expect(filterPageAction.title).toEqual("All Pages");
  expect(filterPageList.selectedItem.title).toEqual("All Pages");
  tabTranslationPlugin.model.filteredPage = creator.survey.pages[0];
  expect(filterPageAction.title).toEqual("page1");

  tabTranslationPlugin.deactivate();
  tabTranslationPlugin.activate();
  expect(filterPageAction.title).toEqual("All Pages");
  expect(filterPageList.selectedItem.title).toEqual("All Pages");
});
test("Translation update filterStringsAction after activated", () => {
  let creator = new CreatorTester();
  creator.JSON = {
    completedHtml: "Test",
    pages: [
      {
        name: "page1",
        elements: [{ type: "checkbox", name: "question1" }]
      },
    ]
  };
  const tabTranslationPlugin = new TabTranslationPlugin(creator);
  const filterStringsAction = tabTranslationPlugin["filterStringsAction"];
  const filterStringsList = <ListModel>filterStringsAction.data;
  tabTranslationPlugin.activate();
  expect(filterStringsAction.title).toEqual("Used Strings Only");
  expect(filterStringsList.selectedItem.title).toEqual("Used Strings Only");
  tabTranslationPlugin.model.showAllStrings = true;
  expect(filterStringsAction.title).toEqual("All Strings");

  tabTranslationPlugin.deactivate();
  tabTranslationPlugin.activate();

  expect(filterStringsAction.title).toEqual("Used Strings Only");
  expect(filterStringsList.selectedItem.title).toEqual("Used Strings Only");
});
test("Translation filterPage action content and visiblity after activate", () => {
  let creator = new CreatorTester();
  creator.JSON = {
    completedHtml: "Test",
    pages: [
      {
        name: "page1",
        title: "page1",
        elements: [{ type: "checkbox", name: "question1" }]
      },
      {
        name: "page2",
        title: "page2",
        elements: [{ type: "checkbox", name: "question1" }]
      }
    ]
  };
  const tabTranslationPlugin = new TabTranslationPlugin(creator);
  const filterPageAction = <Action>tabTranslationPlugin["filterPageAction"];
  const pageList = <ListModel>filterPageAction.data;
  tabTranslationPlugin.activate();
  expect(pageList.actions.map((action: Action) => action.title)).toEqual(["All Pages", "page1", "page2"]);
  expect(filterPageAction.visible).toBeTruthy();
  tabTranslationPlugin.deactivate();
  creator.survey.removePage(creator.survey.getPageByName("page2"));
  tabTranslationPlugin.activate();
  expect(pageList.actions.map((action: Action) => action.title)).toEqual(["All Pages", "page1"]);
  expect(filterPageAction.visible).toBeFalsy();
});

test("No header survey: the first row of each page group carries the header", () => {
  const survey = new SurveyModel({
    pages: [
      {
        name: "page1",
        elements: [
          {
            type: "text",
            name: "question1"
          }
        ]
      },
      {
        name: "page2",
        elements: [
          {
            type: "text",
            name: "question2"
          }
        ]
      }
    ]
  });
  const translation = new Translation(survey);
  translation.reset();
  const stringsMatrix = getStringMatrix(translation, "page1_question1_props0");
  const headerMatrix = getStringMatrix(translation, "page2_question2_props0");
  expect(stringsMatrix.showHeader).toBe(true);
  expect(headerMatrix.showHeader).toBe(true);
  expect(getLocaleColumns(stringsMatrix)).toHaveLength(1);
  expect(getLocaleColumns(headerMatrix)).toHaveLength(1);

  translation.addLocale("de");
  expect(getLocaleColumns(stringsMatrix)).toHaveLength(2);
  expect(getLocaleColumns(headerMatrix)).toHaveLength(2);
});

test("Actions mode small", () => {
  const creator = new CreatorTester();
  const tabTranslation = new TabTranslationPlugin(creator);
  const actions = tabTranslation.createActions();
  // The page and strings filters and the merge action; the CSV actions are side panel buttons.
  expect(actions.length).toBe(3);
  actions.forEach(action => expect(action.mode).toBe("small"));
});

test("Make invisible locales in language selector, that has been already choosen", () => {
  const survey = new SurveyModel({
    pages: [
      {
        name: "page1",
        elements: [
          {
            type: "text",
            name: "question1"
          }
        ]
      },
      {
        name: "page2",
        elements: [
          {
            type: "text",
            name: "question2"
          }
        ]
      }
    ]
  });
  surveyLocalization.supportedLocales = ["en", "fr", "de", "se"];
  const translation = new Translation(survey);
  const list = translation["addLanguageAction"].data;
  expect(translation.chooseLanguageActions).toHaveLength(4);
  expect(translation.chooseLanguageActions[0].id).toEqual("en");
  expect(translation.chooseLanguageActions[1].id).toEqual("fr");
  expect(translation.chooseLanguageActions[0].visible).toBeFalsy();
  expect(list.actions[0].visible).toBeFalsy();
  expect(translation.chooseLanguageActions[1].visible).toBeTruthy();
  expect(list.actions[1].visible).toBeTruthy();
  translation.addLocale("fr");
  expect(translation.chooseLanguageActions[1].visible).toBeFalsy();
  expect(list.actions[1].visible).toBeFalsy();
  surveyLocalization.supportedLocales = [];
});
test("A language selector shows 'No data to display'", () => {
  surveyLocalization.supportedLocales = ["en", "fr"];
  const creator = new CreatorTester();
  creator.JSON = {
    pages: [
      {
        name: "page1",
        elements: [{ type: "text", name: "question1" }]
      },
      {
        name: "page2",
        elements: [{ type: "text", name: "question2" }]
      }
    ]
  };
  const tabTranslation = new TabTranslationPlugin(creator);
  tabTranslation.activate();
  const translation = tabTranslation.model;
  const question = <QuestionMatrixDynamicModel>translation.settingsSurvey.getQuestionByName("locales");

  const addLanguageAction = translation["addLanguageAction"];
  const list = translation["addLanguageAction"].data;
  list.flushUpdates();
  expect(translation["isChooseLanguageEnabled"]).toBeTruthy();
  expect(addLanguageAction.popupModel.isVisible).toBeFalsy();
  expect(list.isEmpty).toBeFalsy();

  addLanguageAction.action();
  list.flushUpdates();
  expect(addLanguageAction.popupModel.isVisible).toBeTruthy();
  expect(list.isEmpty).toBeFalsy();
  expect(list.actions[1].visible).toBeTruthy();

  list.onItemClick(list.actions[1]);
  list.flushUpdates();
  expect(addLanguageAction.popupModel.isVisible).toBeFalsy();
  expect(list.isEmpty).toBeTruthy();

  question.removeRow(1, false);
  list.flushUpdates();
  expect(list.isEmpty).toBeFalsy();

  addLanguageAction.action();
  list.flushUpdates();
  expect(addLanguageAction.popupModel.isVisible).toBeTruthy();
  expect(list.isEmpty).toBeFalsy();
  expect(list.actions[1].visible).toBeTruthy();

  surveyLocalization.supportedLocales = [];
});
test("Add language popup search placeholder uses creator locale, not survey default locale", () => {
  const prevDefault = surveyLocalization.defaultLocale;
  try {
    surveyLocalization.defaultLocale = "de";
    surveyLocalization.supportedLocales = ["en", "fr", "de"];
    const creator = new CreatorTester();
    creator.JSON = { elements: [{ type: "text", name: "q1" }] };
    const tabTranslation = new TabTranslationPlugin(creator);
    tabTranslation.activate();
    const list = <ListModel>tabTranslation.model["addLanguageAction"].data;
    expect(list.filterStringPlaceholder).toBe("Type to search...");
  } finally {
    surveyLocalization.defaultLocale = prevDefault;
    surveyLocalization.supportedLocales = [];
  }
});
test("Make invisible locales in language selector, that has been already choosen", () => {
  const survey = new SurveyModel({
    pages: [
      {
        name: "page1",
        elements: [
          {
            type: "text",
            name: "question1",
            title: {
              default: "Question 1",
              "de": "Question 1, de"
            }
          }
        ]
      },
      {
        name: "page2",
        elements: [
          {
            type: "text",
            name: "question2"
          }
        ]
      }
    ]
  });
  surveyLocalization.supportedLocales = ["en", "fr", "de"];
  const translation = new Translation(survey);
  translation.reset();
  const locales = translation.locales;
  expect(locales).toHaveLength(2);
  expect(locales[0]).toEqual("");
  expect(locales[1]).toEqual("de");
  const langList = translation.chooseLanguageActions;
  expect(langList).toHaveLength(3);
  expect(langList[0].id).toEqual("en");
  expect(langList[1].id).toEqual("fr");
  expect(langList[2].id).toEqual("de");
  expect(langList[0].visible).toBeFalsy();
  expect(langList[1].visible).toBeTruthy();
  expect(langList[2].visible).toBeFalsy();
});

test("Make add language button disabled if there are no options", () => {
  const survey = new SurveyModel({
    pages: [
      {
        name: "page1",
        elements: [
          {
            type: "text",
            name: "question1"
          }
        ]
      },
      {
        name: "page2",
        elements: [
          {
            type: "text",
            name: "question2"
          }
        ]
      }
    ]
  });
  surveyLocalization.supportedLocales = ["en"];
  let translation = new Translation(survey);
  expect(translation["isChooseLanguageEnabled"]).toEqual(false);
  surveyLocalization.supportedLocales = ["fr", "de", "se"];
  translation = new Translation(survey);
  expect(translation["isChooseLanguageEnabled"]).toEqual(true);
  translation.addLocale("fr");
  expect(translation["isChooseLanguageEnabled"]).toEqual(true);
  translation.addLocale("de");
  expect(translation["isChooseLanguageEnabled"]).toEqual(true);
  translation.addLocale("se");
  expect(translation["isChooseLanguageEnabled"]).toEqual(false);
  surveyLocalization.supportedLocales = [];
});

test("stringsSurvey - text question dataList property, default", () => {
  const oldValue = settings.translation.sortByName;
  settings.translation.sortByName = true;
  const survey = new SurveyModel({
    elements: [
      {
        type: "text",
        name: "question1",
        dataList: {
          default: ["Item1", "Item2"],
        }
      }
    ]
  });
  const translation = new Translation(survey);
  translation.reset();
  expect(translation.stringsSurvey.pages).toHaveLength(1);
  const page = translation.stringsSurvey.pages[0];
  expect(page.elements).toHaveLength(1);
  const pagePanel = <PanelModel>page.elements[0];
  expect(pagePanel.elements).toHaveLength(2);
  expect(getStringMatrixNames(translation)).toEqual(["page1_question1_props0", "page1_question1_props1"]);
  const question1Props = getStringMatrix(translation, "page1_question1_props0");
  expect(getQuestionCellHtml(question1Props)).toEqual("question1");
  expect(getLocaleColumnNames(question1Props)).toEqual(["default"]);
  expect(question1Props.rows).toHaveLength(1);
  expect(question1Props.rows[0].value).toEqual("dataList");
  const cellQuestion = <QuestionCommentModel>getLocaleCell(question1Props, "default");
  expect(cellQuestion.acceptCarriageReturn).toBeTruthy();
  expect(cellQuestion.value).toEqual("Item1\nItem2");
  cellQuestion.value = "Item1\nItem2\nItem3";
  const question = <QuestionTextModel>survey.getAllQuestions()[0];
  expect(question.dataList).toHaveLength(3);
  expect(question.dataList[2]).toEqual("Item3");

  settings.translation.sortByName = oldValue;
});
test("stringsSurvey - use question's name instead of question's title in title of translation group", () => {
  const survey = new SurveyModel({
    elements: [
      {
        type: "text",
        name: "question1",
        title: "Question 1"
      }
    ]
  });
  const translation = new Translation(survey);
  translation.reset();
  // The Element column names the element.
  const matrix = getStringMatrices(translation)[0];
  expect(getQuestionCellHtml(matrix)).toEqual("question1");
});
test("stringsSurvey - text question dataList property, several locales", () => {
  const oldValue = settings.translation.sortByName;
  settings.translation.sortByName = true;

  const survey = new SurveyModel({
    elements: [
      {
        type: "text",
        name: "question1",
        dataList: {
          default: ["Item1", "Item2"],
          de: ["Item1-de", "Item2-de"],
        }
      }
    ]
  });
  const translation = new Translation(survey);
  translation.reset();
  expect(translation.stringsSurvey.pages).toHaveLength(1);
  expect(getStringMatrices(translation)).toHaveLength(2);
  const question1Props = getStringMatrix(translation, "page1_question1_props0");
  expect(getLocaleColumnNames(question1Props)).toEqual(["default", "de"]);
  expect(question1Props.rows).toHaveLength(1);
  expect(question1Props.rows[0].value).toEqual("dataList");
  const cellQuestionDefault = <QuestionCommentModel>getLocaleCell(question1Props, "default");
  expect(cellQuestionDefault.acceptCarriageReturn).toBeTruthy();
  expect(cellQuestionDefault.value).toEqual("Item1\nItem2");
  const cellQuestionDe = <QuestionCommentModel>getLocaleCell(question1Props, "de");
  expect(cellQuestionDe.acceptCarriageReturn).toBeTruthy();
  expect(cellQuestionDe.value).toEqual("Item1-de\nItem2-de");
  cellQuestionDe.value = "Item1-de\nItem2-de\nItem3-de";
  const textQuestion = <QuestionTextModel>survey.getAllQuestions()[0];
  expect(textQuestion.locDataList.getJson()).toEqual({
    default: ["Item1", "Item2"],
    de: ["Item1-de", "Item2-de", "Item3-de"],
  });

  settings.translation.sortByName = oldValue;
});
test("acceptCarriageReturn for text properties", () => {
  const survey = new SurveyModel({
    elements: [
      {
        type: "text",
        name: "question1",
        title: { default: "title-en", de: "title-de" },
        placeholder: { default: "placeholder-en", de: "placeholder-de" }
      }
    ]
  });
  const translation = new Translation(survey);
  translation.reset();
  expect(translation.stringsSurvey.pages).toHaveLength(1);
  const page = translation.stringsSurvey.pages[0];
  expect(page.elements).toHaveLength(1);
  const matrices = getStringMatrices(translation);
  expect(matrices).toHaveLength(2);
  expect(getQuestionCellHtml(matrices[0])).toEqual("question1");
  let cells = getLocaleCells(matrices[0]);
  expect((<QuestionCommentModel>cells[0]).acceptCarriageReturn).toBeTruthy();
  expect((<QuestionCommentModel>cells[1]).acceptCarriageReturn).toBeTruthy();
  cells = getLocaleCells(matrices[1]);
  expect((<QuestionCommentModel>cells[0]).acceptCarriageReturn).toBeFalsy();
  expect((<QuestionCommentModel>cells[1]).acceptCarriageReturn).toBeFalsy();
});
test("Respect property maxLength attrigute in stringsSurvey comment questions", () => {
  Serializer.findProperty("question", "title").maxLength = 10;
  Serializer.findProperty("page", "title").maxLength = 20;
  Serializer.findProperty("survey", "title").maxLength = 30;
  const survey = new SurveyModel({
    title: "Survey title",
    pages: [
      {
        title: "Page title",
        elements: [
          {
            type: "text",
            name: "question1",
            title: "Question title"
          }
        ]
      }
    ]
  });
  const translation = new Translation(survey);
  translation.reset();
  // The survey strings open the first page group, then the page's own strings, then its elements'.
  const [surveyProps, pageProps, questionProps] = getStringMatrices(translation);
  expect((<QuestionCommentModel>getLocaleCells(surveyProps)[0]).maxLength).toEqual(30);
  expect((<QuestionCommentModel>getLocaleCells(pageProps)[0]).maxLength).toEqual(20);
  expect((<QuestionCommentModel>getLocaleCells(questionProps)[0]).maxLength).toEqual(10);

  Serializer.findProperty("question", "title").maxLength = -1;
  Serializer.findProperty("page", "title").maxLength = -1;
  Serializer.findProperty("survey", "title").maxLength = -1;
});

const surveyJson = {
  "title": "Survey title",
  "pages": [
    {
      "name": "page1",
      "elements": [
        {
          "type": "text",
          "name": "question1"
        }
      ],
      "title": "Page1 title"
    },
    {
      "name": "page2",
      "elements": [
        {
          "type": "text",
          "name": "question2"
        }
      ]
    }
  ]
};
test("translationStringVisibilityCallback", () => {
  const oldValue = settings.translation.sortByName;
  settings.translation.sortByName = true;

  const survey = new SurveyModel(surveyJson);

  const translation = new Translation(survey, null);
  translation.reset();
  expect(translation.root.items).toHaveLength(3);
  expect(translation.root.groups).toHaveLength(2);
  expect(translation.root.groups[0].name).toEqual("page1");
  expect(translation.root.groups[0].items).toHaveLength(2);
  expect(translation.root.groups[0].groups).toHaveLength(1);
  expect(translation.root.groups[0].groups[0].name).toEqual("question1");
  expect(translation.root.groups[0].groups[0].items[0].name).toEqual("title");
  expect(translation.root.groups[0].items[1].name).toEqual("title");
  expect(translation.root.groups[1].name).toEqual("page2");
  expect(translation.root.items[2].name).toEqual("title");

  translation.translationStringVisibilityCallback = (obj: Base, propertyName: string, visible: boolean) => {
    if (obj.getType() == "survey" && propertyName === "title") return false;
    if (obj["name"] === "question1" && propertyName === "title") return false;
    return true;
  };
  translation.reset();
  expect(translation.root.items).toHaveLength(2);
  expect(translation.root.groups).toHaveLength(2);
  expect(translation.root.groups[0].name).toEqual("page1");
  expect(translation.root.groups[0].items).toHaveLength(1);
  expect(translation.root.groups[0].items[0].name).toEqual("title");
  expect(translation.root.groups[1].name).toEqual("page2");

  settings.translation.sortByName = oldValue;
});

test("onTranslationStringVisibility", () => {
  const creator = new CreatorTester();
  creator.JSON = surveyJson;
  creator.onTranslationStringVisibility.add((sender, options) => {
    if (options.element.getType() == "survey" && options.propertyName === "title") {
      options.visible = false;
    } else if (options.element["name"] === "question1" && options.propertyName === "title") {
      options.visible = false;
    } else {
      options.visible = true;
    }
  });
  const tabTranslation = new TabTranslationPlugin(creator);
  tabTranslation.activate();
  const translation = tabTranslation.model;

  expect(translation.root.items).toHaveLength(2);
  expect(translation.root.groups).toHaveLength(2);
  expect(translation.root.groups[0].name).toEqual("page1");
  expect(translation.root.groups[0].items).toHaveLength(1);
  expect(translation.root.groups[0].items[0].name).toEqual("title");
  expect(translation.root.groups[1].name).toEqual("page2");
});
test("onTranslationStringVisibility for itemvalues", (): void => {
  Serializer.addProperty("survey", { name: "surveyItems:itemvalues" });
  const creator = new CreatorTester();
  creator.JSON = {
    title: "Survey title",
    surveyItems: [
      { value: 1, text: "Item 1" },
      { value: 2, text: "Item 2" }
    ]
  };
  creator.onTranslationStringVisibility.add((sender, options) => {
    if (options.propertyName === "surveyItems") {
      options.visible = false;
    }
  });
  const tabTranslation = new TabTranslationPlugin(creator);
  tabTranslation.activate();
  const translation = tabTranslation.model;

  expect(translation.root.items).toHaveLength(1);
  expect(translation.root.items[0].name).toEqual("title");
  Serializer.removeProperty("survey", "surveyItems");
});
test("empty title placeholders", () => {
  const survey = new SurveyModel({
    "pages": [
      {
        "name": "page1",
        "elements": [
          {
            "type": "text",
            "name": "question1",
            "title": {
              "da": "test"
            }
          }
        ]
      }
    ]
  });
  const translation = new Translation(survey);
  translation.reset();
  expect(translation.stringsSurvey.pages).toHaveLength(1);
  expect(getStringMatrixNames(translation)).toEqual(["page1_question1_props0"]);
  const question1Props = getStringMatrix(translation, "page1_question1_props0");
  expect(getQuestionCellHtml(question1Props)).toEqual("question1");
  expect(getLocaleColumnNames(question1Props)).toEqual(["default", "da"]);
  expect(question1Props.rows).toHaveLength(1);
  expect(question1Props.rows[0].value).toEqual("title");
  let cellQuestion1 = <QuestionCommentModel>getLocaleCell(question1Props, "default");
  let cellQuestion2 = <QuestionCommentModel>getLocaleCell(question1Props, "da");
  expect(cellQuestion1.placeholder).toEqual("question1");
  expect(cellQuestion1.value).toBeFalsy();
  expect(cellQuestion2.placeholder).toEqual("question1");
  expect(cellQuestion2.value).toEqual("test");

  cellQuestion1.value = "Question 1";
  cellQuestion1 = <QuestionCommentModel>getLocaleCell(question1Props, "default");
  cellQuestion2 = <QuestionCommentModel>getLocaleCell(question1Props, "da");
  expect(cellQuestion1.placeholder).toEqual("question1");
  expect(cellQuestion1.value).toEqual("Question 1");
  expect(cellQuestion2.placeholder).toEqual("Question 1");
  expect(cellQuestion2.value).toEqual("test");

  cellQuestion1 = <QuestionCommentModel>getLocaleCell(question1Props, "default");
  cellQuestion2 = <QuestionCommentModel>getLocaleCell(question1Props, "da");
  cellQuestion1.value = "";
  expect(cellQuestion1.placeholder).toEqual("question1");
  expect(cellQuestion1.value).toEqual("");
  expect(cellQuestion2.placeholder).toEqual("question1");
  expect(cellQuestion2.value).toEqual("test");
});

test("init placeholders", () => {
  const survey = new SurveyModel({
    "pages": [
      {
        "name": "page1",
        "elements": [
          {
            "type": "text",
            "name": "question1",
            "title": {
              "default": "Question 1",
              "da": "Q 1"
            }
          }
        ]
      }
    ]
  });
  const translation = new Translation(survey);
  translation.reset();
  expect(translation.stringsSurvey.pages).toHaveLength(1);
  expect(getStringMatrixNames(translation)).toEqual(["page1_question1_props0"]);
  const question1Props = getStringMatrix(translation, "page1_question1_props0");
  expect(getQuestionCellHtml(question1Props)).toEqual("question1");
  expect(getLocaleColumnNames(question1Props)).toEqual(["default", "da"]);
  expect(question1Props.rows).toHaveLength(1);
  expect(question1Props.rows[0].value).toEqual("title");
  const cellQuestion1 = <QuestionCommentModel>getLocaleCell(question1Props, "default");
  const cellQuestion2 = <QuestionCommentModel>getLocaleCell(question1Props, "da");
  expect(cellQuestion1.placeholder).toEqual("question1");
  expect(cellQuestion1.value).toEqual("Question 1");
  expect(cellQuestion2.placeholder).toEqual("Question 1");
  expect(cellQuestion2.value).toEqual("Q 1");

  cellQuestion1.value = "";
  expect(cellQuestion1.placeholder).toEqual("question1");
  expect(cellQuestion1.value).toEqual("");
  expect(cellQuestion2.placeholder).toEqual("question1");
  expect(cellQuestion2.value).toEqual("Q 1");
});
test("init placeholders for choices", () => {
  const survey = new SurveyModel({
    "elements": [
      {
        "type": "checkbox",
        "name": "question1",
        "choices": [
          {
            "value": 1,
            "text": {
              "default": "Item 1",
              "da": "I 1"
            }
          }
        ]
      }
    ]
  });
  const translation = new Translation(survey);
  translation.reset();
  expect(translation.stringsSurvey.pages).toHaveLength(1);
  expect(getStringMatrixNames(translation)).toEqual(["page1_question1_props0", "question1_choices0"]);
  const choicesProps = getStringMatrix(translation, "question1_choices0");
  expect(getLocaleColumns(choicesProps)).toHaveLength(2);
  const cellQuestion1 = <QuestionCommentModel>getLocaleCell(choicesProps, "default");
  const cellQuestion2 = <QuestionCommentModel>getLocaleCell(choicesProps, "da");
  expect(cellQuestion1.placeholder).toEqual("1");
  expect(cellQuestion1.value).toEqual("Item 1");
  expect(cellQuestion2.placeholder).toEqual("Item 1");
  expect(cellQuestion2.value).toEqual("I 1");

  cellQuestion1.value = "";
  expect(cellQuestion1.placeholder).toEqual("1");
  expect(cellQuestion1.value).toEqual("");
  expect(cellQuestion2.placeholder).toEqual("1");
  expect(cellQuestion2.value).toEqual("I 1");
});
test("Placeholder for different elements, Issue#7333", () => {
  const survey = new SurveyModel({
    "completedHtmlOnCondition": [
      {
        "expression": "{nps-score} <= 6 or {rebuy} = false",
        "html": "Exit one"
      }
    ],
    "pages": [
      {
        "name": "page1",
        "elements": [
          {
            "type": "checkbox",
            "name": "q1",
            "description": "Q1 description",
            "otherPlaceholder": "Please specify",
            "otherText": "Other features"
          },
          {
            "type": "text",
            "name": "q2",
            "placeholder": "Enter your email here"
          }
        ]
      }
    ]
  });
  const translation = new Translation(survey);
  translation.reset();
  translation.addLocale("de");
  expect(translation.stringsSurvey.pages).toHaveLength(1);
  const page = translation.stringsSurvey.pages[0];
  // A single page group: the survey's completedHtmlOnCondition opens it, then q1's four strings and q2's two.
  expect(page.elements).toHaveLength(1);
  const matrices = getStringMatrices(translation);
  expect(matrices).toHaveLength(7);
  const checkPlaceholder = (matrix: QuestionMatrixDropdownModel, expectedPlaceholder: string) => {
    const cellQuestion = <QuestionCommentModel>getLocaleCell(matrix, "de");
    expect(cellQuestion.placeholder).toEqual(expectedPlaceholder);
  };
  checkPlaceholder(matrices[0], "Exit one");
  checkPlaceholder(matrices[1], "q1");
  checkPlaceholder(matrices[2], "Q1 description");
  checkPlaceholder(matrices[3], "Please specify");
  checkPlaceholder(matrices[4], "Other features");
  checkPlaceholder(matrices[5], "q2");
  checkPlaceholder(matrices[6], "Enter your email here");
});

test("localize placeholders", () => {
  const survey = new SurveyModel({
    "pages": [
      {
        "name": "page1",
        "elements": [
          {
            "type": "text",
            "name": "question1",
            "title": {
              "default": "Question 1",
              "ru": "Q 1"
            }
          }
        ]
      }
    ]
  });

  const translation = new Translation(survey);
  translation.reset();
  translation.showAllStrings = true;
  expect(translation.stringsSurvey.pages).toHaveLength(1);
  const page = translation.stringsSurvey.pages[0];
  // One page group: the survey's 12 strings open it, then the page's own strings, then question1's.
  expect(page.elements).toHaveLength(1);
  const names = getStringMatrixNames(translation);
  expect(names.slice(0, 13)).toEqual(["survey_props0", "survey_props1", "survey_props2", "survey_props3", "survey_props4",
    "survey_props5", "survey_props6", "survey_props7", "survey_props8", "survey_props9", "survey_props10", "survey_props11", "page1_props0"]);
  const surveyProps = getStringMatrix(translation, "survey_props0");
  // The Source cell keeps the "Translation..." placeholder; an empty Target cell shows the source text,
  // which is empty here.
  expect((<QuestionCommentModel>getLocaleCell(surveyProps, "default")).placeholder).toEqual("Translation...");
  expect((<QuestionCommentModel>getLocaleCell(surveyProps, "ru")).placeholder).toEqual("");
  const page1Props = getStringMatrix(translation, "page1_props0");
  expect(getLocaleColumnNames(page1Props)).toEqual(["default", "ru"]);
  expect(page1Props.rows).toHaveLength(1);
  expect(page1Props.rows[0].value).toEqual("title");

  const cellQuestion1 = <QuestionCommentModel>getLocaleCell(page1Props, "default");
  const cellQuestion2 = <QuestionCommentModel>getLocaleCell(page1Props, "ru");
  expect(cellQuestion1.placeholder).toEqual("Translation...");
  expect(cellQuestion1.value).toBeFalsy();
  expect(cellQuestion2.placeholder).toEqual("");
  expect(cellQuestion2.value).toBeFalsy();

  const survey_props0 = getStringMatrix(translation, "survey_props0");
  expect(getLocaleColumnNames(survey_props0)).toEqual(["default", "ru"]);
  expect(survey_props0.rows).toHaveLength(1);
  expect(survey_props0.rows[0].value).toEqual("title");
  const survey_props11 = getStringMatrix(translation, "survey_props10");
  expect(survey_props11.rows).toHaveLength(1);
  expect(survey_props11.rows[0].value).toEqual("editText");

  const surveyCell1 = <QuestionCommentModel>getLocaleCell(survey_props11, "default");
  const surveyCell2 = <QuestionCommentModel>getLocaleCell(survey_props11, "ru");
  expect(surveyCell1.placeholder).toEqual("Edit");
  expect(surveyCell1.value).toBeFalsy();
  // An empty Target cell shows the source text: the library's English text, not its Russian one.
  expect(surveyCell2.placeholder).toEqual("Edit");
  expect(surveyCell2.value).toBeFalsy();
});
test("localize placeholders, default locale is 'fr'", () => {
  const survey = new SurveyModel({
    "pages": [
      {
        "name": "page1",
        "elements": [
          {
            "type": "text",
            "name": "question1"
          }
        ]
      }
    ]
  });
  const prevLoc = surveyLocalization.defaultLocale;
  surveyLocalization.defaultLocale = "fr";
  const translation = new Translation(survey);
  translation.reset();
  translation.showAllStrings = true;
  expect(translation.stringsSurvey.pages).toHaveLength(1);
  const page = translation.stringsSurvey.pages[0];
  expect(page.elements).toHaveLength(1);
  const surveyProps = getStringMatrices(translation)[0];
  expect(surveyProps.name).toEqual("survey_props0");
  expect((<QuestionCommentModel>getLocaleCells(surveyProps)[0]).placeholder).toEqual("Traduction...");
  surveyLocalization.defaultLocale = prevLoc;
});

test("Default column should show the text of the non-default locale, Bug#7802", () => {
  const prevLoc = surveyLocalization.defaultLocale;
  const prevDefName = coreSettings.localization.defaultLocaleName;
  surveyLocalization.defaultLocale = "de";
  coreSettings.localization.defaultLocaleName = "de";
  try {
    const survey = new SurveyModel({
      "elements": [
        {
          "type": "boolean",
          "name": "question2",
          "title": { "en": "\"question2\" from de to  en" }
        },
        {
          "type": "boolean",
          "name": "question1",
          "title": { "de": "Magst du Fußball?", "en": "\"Magst du Fußball?\" from de to  en" } // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code
        }
      ]
    });
    const translation = new Translation(survey);
    translation.reset();
    // The title row of each question, in the page group.
    const getCell = (questionIndex: number, colIndex: number): QuestionCommentModel => {
      return <QuestionCommentModel>getLocaleCells(getStringMatrices(translation)[questionIndex])[colIndex];
    };
    const getColumns = (questionIndex: number): Array<string> => {
      return getLocaleColumnNames(getStringMatrices(translation)[questionIndex]);
    };

    expect(getColumns(0)).toEqual(["de", "en"]);
    expect(getColumns(1)).toEqual(["de", "en"]);

    // question2 has only the "en" title, the default ("de") column stays empty
    expect(getCell(0, 0).value).toBeFalsy();
    expect(getCell(0, 0).placeholder).toEqual("question2");
    expect(getCell(0, 1).value).toEqual("\"question2\" from de to  en");

    // question1 has the German title, the default ("de") column should show it
    expect(getCell(1, 0).value).toEqual("Magst du Fußball?"); // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code
    expect(getCell(1, 1).value).toEqual("\"Magst du Fußball?\" from de to  en"); // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code
  } finally {
    surveyLocalization.defaultLocale = prevLoc;
    coreSettings.localization.defaultLocaleName = prevDefName;
  }
});
test("init placeholders for dialects", () => {
  const survey = new SurveyModel({
    "elements": [
      {
        "type": "text",
        "name": "question1",
        "title": {
          "default": "Question 1",
          "en-GB": "Question GB",
          "pt": "Question pt",
          "pt-br": "Question br",
        }
      }
    ]
  });
  const translation = new Translation(survey);
  translation.reset();
  expect(translation.stringsSurvey.pages).toHaveLength(1);
  const page = translation.stringsSurvey.pages[0];
  expect(page.elements).toHaveLength(1);
  const pagePanel = <PanelModel>page.elements[0];
  expect(pagePanel.elements).toHaveLength(1);
  const question1Props = getStringMatrix(translation, "page1_question1_props0");
  expect(getQuestionCellHtml(question1Props)).toEqual("question1");
  expect(getLocaleColumnNames(question1Props)).toEqual(["default", "en-GB", "pt", "pt-br"]);
  expect(question1Props.rows).toHaveLength(1);
  expect(question1Props.rows[0].value).toEqual("title");
  const [cellQuestion1, cellQuestion2, cellQuestion3, cellQuestion4] = <Array<QuestionCommentModel>>getLocaleCells(question1Props);
  expect(cellQuestion1.placeholder).toEqual("question1");
  expect(cellQuestion1.value).toEqual("Question 1");
  expect(cellQuestion2.placeholder).toEqual("Question 1");
  expect(cellQuestion2.value).toEqual("Question GB");
  expect(cellQuestion3.placeholder).toEqual("Question 1");
  expect(cellQuestion3.value).toEqual("Question pt");
  expect(cellQuestion4.placeholder).toEqual("Question pt");
  expect(cellQuestion4.value).toEqual("Question br");

  cellQuestion1.value = "Question 11";
  expect(cellQuestion2.placeholder).toEqual("Question 11");
  expect(cellQuestion3.placeholder).toEqual("Question 11");
  expect(cellQuestion4.placeholder).toEqual("Question pt");
  cellQuestion3.value = "Question pt1";
  expect(cellQuestion2.placeholder).toEqual("Question 11");
  expect(cellQuestion3.placeholder).toEqual("Question 11");
  expect(cellQuestion4.placeholder).toEqual("Question pt1");
});
test("init placeholders for for itemvalue array, Bug#6839", () => {
  const survey = new SurveyModel({
    elements: [
      {
        type: "radiogroup",
        name: "question1",
        choices: ["item1"]
      },
      {
        type: "matrix",
        name: "question2",
        columns: ["col1"],
        rows: ["row1"]
      }
    ]
  });
  const getPlaceholder = (question: QuestionMatrixDropdownModel, cellIndex): string => {
    return getLocaleCells(question)[cellIndex].placeholder;
  };
  const translation = new Translation(survey);
  translation.reset();
  translation.addLocale("de");
  expect(translation.stringsSurvey.pages).toHaveLength(1);
  const page = translation.stringsSurvey.pages[0];
  expect(page.elements).toHaveLength(1);
  expect(getStringMatrixNames(translation)).toEqual(["page1_question1_props0", "question1_choices0",
    "page1_question2_props0", "question2_columns0", "question2_rows0"]);
  const question1Choices = getStringMatrix(translation, "question1_choices0");
  expect(getQuestionCellHtml(getStringMatrix(translation, "page1_question2_props0"))).toEqual("question2");
  expect(getLocaleColumnNames(question1Choices)).toEqual(["default", "de"]);
  expect(question1Choices.rows).toHaveLength(1);
  expect(question1Choices.rows[0].value).toEqual("item1");
  expect(getPlaceholder(question1Choices, 0)).toEqual("item1");
  expect(getPlaceholder(question1Choices, 1)).toEqual("item1");

  const question2Columns = getStringMatrix(translation, "question2_columns0");
  const question3Rows = getStringMatrix(translation, "question2_rows0");
  expect(question2Columns.rows[0].value).toEqual("col1");
  expect(getPlaceholder(question2Columns, 0)).toEqual("col1");
  expect(getPlaceholder(question2Columns, 1)).toEqual("col1");
  expect(question3Rows.rows[0].value).toEqual("row1");
  expect(getPlaceholder(question3Rows, 0)).toEqual("row1");
  expect(getPlaceholder(question3Rows, 1)).toEqual("row1");
});

test("Test settings.translation.maximumSelectedLocales", () => {
  const oldMaximumSelectedLocales = settings.translation.maximumSelectedLocales;
  settings.translation.maximumSelectedLocales = 2;
  var survey = new SurveyModel({
    elements: [
      {
        type: "text",
        name: "question1",
        title: {
          default: "title en",
          de: "title de",
          fr: "title fr",
          es: "title es",
          it: "title it"
        }
      }
    ]
  });
  const translation = new Translation(survey);
  translation.reset();
  expect(translation.localesQuestion.visibleRows).toHaveLength(4 + 1);
  const visLocales = translation.getSelectedLocales();
  expect(visLocales).toHaveLength(2);
  expect(visLocales[0]).toEqual("de");
  expect(visLocales[1]).toEqual("fr");
  settings.translation.maximumSelectedLocales = oldMaximumSelectedLocales;
});
test("Translation show All strings and property visibility, #2", () => {
  const creator = new CreatorTester();
  creator.JSON = {
    elements: [
      {
        type: "text",
        name: "question1",
        title: {
          default: "title en",
          de: "title de",
          fr: "title fr",
          es: "title es",
          it: "title it"
        }
      }
    ]
  };
  creator.onTranslationLocaleInitiallySelected.add((sender, options) => {
    options.isSelected = options.locale === "de";
  });
  const tabTranslation = new TabTranslationPlugin(creator);
  tabTranslation.activate();
  const translation = tabTranslation.model;
  expect(translation.localesQuestion.visibleRows).toHaveLength(4 + 1);
  const selLocales = translation.getSelectedLocales();
  expect(selLocales).toHaveLength(1);
  expect(selLocales[0]).toEqual("de");
});
test("LogicPlugin: creator.readOnly", () => {
  const creator = new CreatorTester({ showTranslationTab: true });
  creator.readOnly = true;
  creator.JSON = {
    elements: [
      { type: "text", name: "q1" },
      { type: "text", name: "q2" },
    ]
  };
  const translationPlugin = <TabTranslationPlugin>(creator.getPlugin("translation"));
  translationPlugin.activate();
  expect(translationPlugin.model.readOnly).toBeTruthy();
  expect(translationPlugin.model.stringsSurvey.mode).toEqual("display");
  const firstQuestion = translationPlugin.model.stringsSurvey.getAllQuestions()[0];
  expect(firstQuestion.isReadOnly).toBeTruthy();
});
test("Translation: the open tab follows creator.readOnly changes", () => {
  const creator = new CreatorTester({ showTranslationTab: true });
  creator.JSON = {
    elements: [
      { type: "text", name: "q1" },
      { type: "text", name: "q2" },
    ]
  };
  creator.activeTab = "translation";
  const translationPlugin = <TabTranslationPlugin>(creator.getPlugin("translation"));
  expect(translationPlugin.model.readOnly).toBeFalsy();
  expect(translationPlugin.model.stringsSurvey.mode).toEqual("edit");

  creator.readOnly = true;
  expect(translationPlugin.model.readOnly).toBeTruthy();
  expect(translationPlugin.model.stringsSurvey.mode).toEqual("display");
  expect(translationPlugin.model.settingsSurvey.mode).toEqual("display");

  creator.readOnly = false;
  expect(translationPlugin.model.readOnly).toBeFalsy();
  expect(translationPlugin.model.stringsSurvey.mode).toEqual("edit");

  creator.activeTab = "designer";
  expect(translationPlugin.model).toBeUndefined();
  creator.readOnly = true;
  creator.activeTab = "translation";
  expect(translationPlugin.model.readOnly).toBeTruthy();
});
test("Translation check all locale name are capitalized", () => {
  surveyLocalization.locales["test_locale"] = {};
  surveyLocalization.localeNames["test_locale"] = "test locale name";
  const survey = new SurveyModel({
    "elements": [
      {
        "type": "text",
        "name": "question1",
      }
    ]
  });

  const translation = new Translation(survey);
  translation.reset();
  const testLocaleAction = translation.chooseLanguageActions.filter((item: IAction) => item.id === "test_locale")[0];
  expect(testLocaleAction.title).toEqual("Test Locale Name");
  translation.addLocale("test_locale");
  const val = translation.localesQuestion.visibleRows[1].cells[1].value;
  expect(val).toEqual("Test Locale Name");
  translation.setSelectedLocales(["test_locale"]);
  const testLocaleColumn = getLocaleColumns(getStringMatrices(translation)[0])[1];
  expect(testLocaleColumn.title).toEqual("Target: Test Locale Name");
  surveyLocalization.locales["test_locale"] = undefined;
  surveyLocalization.localeNames["test_locale"] = undefined;
});
test("Change filterPageAction to all pages on changing survey", () => {
  const json = {
    pages: [
      {
        name: "page1",
        elements: [{ type: "text", name: "question1" }]
      },
      {
        name: "page2",
        elements: [{ type: "text", name: "question2" }]
      }
    ]
  };
  let creator = new CreatorTester({ showTranslationTab: true });
  creator.JSON = json;
  const tabTranslationPlugin = <TabTranslationPlugin>creator.getPlugin("translation");
  const filterPageAction = tabTranslationPlugin["filterPageAction"];
  creator.activeTab = "translation";
  expect(filterPageAction.title).toEqual("All Pages");
  tabTranslationPlugin.model.filteredPage = creator.survey.pages[0];
  expect(filterPageAction.title).toEqual("page1");
  creator.JSON = json;
  expect(filterPageAction.title).toEqual("All Pages");
});
test("CSV import into a page-scoped grid skips the strings the visibility callback hides", () => {
  const survey = new SurveyModel({
    pages: [
      { name: "page1", elements: [{ type: "text", name: "q1", title: "Question 1" }] },
      { name: "page2", elements: [{ type: "text", name: "q2", title: "Question 2" }, { type: "text", name: "q3", title: "Question 3" }] }
    ]
  });
  const translation = new Translation(survey);
  translation.translationStringVisibilityCallback = (obj: Base, propertyName: string, visible: boolean): boolean =>
    (<any>obj).name === "q2" && propertyName === "title" ? false : visible;
  translation.reset();
  translation.filteredPage = survey.pages[0];
  // The import covers the whole survey (q1 is on the scoped page, q2 and q3 are not), but never a
  // string the tab hides.
  translation.importFromNestedArray([
    ["description ↓ - language →", "default", "de"], // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code
    ["survey.page1.q1.title", "Question 1", "Frage 1"],
    ["survey.page2.q2.title", "Question 2", "Frage 2"],
    ["survey.page2.q3.title", "Question 3", "Frage 3"]
  ]);
  expect(survey.getQuestionByName("q1").locTitle.getLocaleText("de")).toBe("Frage 1");
  expect(survey.getQuestionByName("q2").locTitle.getLocaleText("de")).toBeFalsy();
  expect(survey.getQuestionByName("q3").locTitle.getLocaleText("de")).toBe("Frage 3");
});
test("Import from array, onTraslationItemImport", () => {
  let creator = new CreatorTester({ showTranslationTab: true });
  creator.JSON = {
    elements: [
      {
        type: "text",
        name: "q1",
        title: "q1"
      }
    ]
  };
  let counter = 0;
  creator.onTranslationImported.add((sender, options) => {
    counter++;
  });
  creator.onTranslationImportItem.add((sender, options) => {
    if (["default", "", "en", "de"].indexOf(options.locale) < 0) options.text = undefined;
  });
  creator.onTranslationImportItem.add((sender, options) => {
    if (["default", "", "en", "de"].indexOf(options.locale) < 0) options.text = undefined;
  });
  creator.activeTab = "translation";
  const tabTranslationPlugin = <TabTranslationPlugin>creator.getPlugin("translation");
  const translation: Translation = tabTranslationPlugin.model;

  translation.importFromNestedArray([
    ["description ↓ - language →", "default", "dex", "de"], // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code
    ["survey.page1.title", "page en", "test", "page de"],
    ["survey.page1.q1.title", "q1 en", "test", "q1 de"]
  ]);
  expect(counter).toEqual(1);
  expect(translation.localesQuestion.visibleRows).toHaveLength(1 + 1);
  // The default locale can be moved, so reordering is enabled once there is at least one more locale.
  expect(translation.localesQuestion.allowRowReorder).toBeTruthy();
  const page = creator.survey.pages[0];
  const question = creator.survey.getQuestionByName("q1");
  expect(page.locTitle.getLocaleText("")).toEqual("page en");
  expect(page.locTitle.getLocaleText("de")).toEqual("page de");
  expect(page.locTitle.getLocaleText("dex")).toBeFalsy();
  expect(question.locTitle.getLocaleText("")).toEqual("q1 en");
  expect(question.locTitle.getLocaleText("de")).toEqual("q1 de");
  expect(question.locTitle.getLocaleText("dex")).toBeFalsy();
});
const survey = new SurveyModel({
  "pages": [
    {
      "name": "page1",
      "elements": [
        {
          "type": "text",
          "name": "question1",
          "title": {
            "default": "Question 1",
            "ru": "Q 1"
          }
        }
      ]
    }
  ]
});

test("Reset on changing creator.JSON, #1", () => {
  let creator = new CreatorTester({ showTranslationTab: true });
  const json = {
    elements: [
      {
        type: "text",
        name: "q1",
        title: "q1"
      }
    ]
  };
  creator.JSON = json;

  const tabTranslationPlugin = <TabTranslationPlugin>creator.getPlugin("translation");
  creator.activeTab = "translation";
  const translation: Translation = tabTranslationPlugin.model;
  translation.reset();
  translation.addLocale("de");
  translation.showAllStrings = true;
  expect(translation.stringsSurvey.pages).toHaveLength(1);
  let page = translation.stringsSurvey.pages[0];
  expect(page.elements).toHaveLength(1);
  // The survey's 12 strings, then the page's 4, then q1's.
  let names = getStringMatrixNames(translation);
  expect(names[12]).toEqual("page1_props0");
  expect(getQuestionCellHtml(getStringMatrix(translation, "page1_q1_props0"))).toEqual("q1");
  let page1Props = getStringMatrix(translation, "page1_props0");
  expect(getLocaleColumns(page1Props)).toHaveLength(2);

  let cellQuestion1 = <QuestionCommentModel>getLocaleCell(page1Props, "default");
  let cellQuestion2 = <QuestionCommentModel>getLocaleCell(page1Props, "de");
  expect(cellQuestion1.value).toBeFalsy();
  expect(cellQuestion2.value).toBeFalsy();
  cellQuestion1.value = "Default title";
  cellQuestion2.value = "De title";
  let surveyQuestion = creator.survey.pages[0];
  expect(surveyQuestion.locTitle.text).toEqual("Default title");
  expect(surveyQuestion.locTitle.getLocaleText("de")).toEqual("De title");

  translation.addLocale("fr");
  expect(getLocaleColumns(page1Props)).toHaveLength(3);
  translation.removeLocale("fr");
  creator.JSON = json;
  expect(translation.getSelectedLocales()).toHaveLength(0);
  page = translation.stringsSurvey.pages[0];
  expect(page.elements).toHaveLength(1);
  names = getStringMatrixNames(translation);
  expect(names[12]).toEqual("page1_props0");
  expect(getQuestionCellHtml(getStringMatrix(translation, "page1_q1_props0"))).toEqual("q1");
  page1Props = getStringMatrix(translation, "page1_props0");
  expect(getLocaleColumns(page1Props)).toHaveLength(1);

  cellQuestion1 = <QuestionCommentModel>getLocaleCell(page1Props, "default");
  expect(cellQuestion1.value).toBeFalsy();
});

test("Reset on changing creator.JSON, #2", () => {
  const creator = new CreatorTester({ showTranslationTab: true });
  creator.activeTab = "translation";
  const action = creator.getActionBarItem("svd-translation-merge_locale_withdefault");
  expect(action).toBeTruthy();
  expect(action.title).toEqual("Merge en with default locale");
  expect(action.tooltip).toEqual("Merge en with default locale");
  let restoreDe = () => { };
  if (!editorLocalization.locales["de"]) {
    restoreDe = setEditorLocaleStrings("de", {
      ed: { translationMergeLocaleWithDefault: "Verschmelze {0} mit der Standardsprache" }
    });
  }
  try {
    creator.locale = "de";
    expect(action.title).toEqual("Verschmelze en mit der Standardsprache");
    expect(action.tooltip).toEqual("Verschmelze en mit der Standardsprache");
    creator.locale = "";
  } finally {
    restoreDe();
  }
});
test("Export dialect languages", () => {
  const survey: SurveyModel = new SurveyModel({
    "elements": [
      {
        "type": "text",
        "name": "question1",
        "title": {
          "default": "Question 1",
          "en-GB": "Question GB",
          "de": "Question de",
          "pt": "Question pt",
          "pt-br": "Question br",
        }
      },
      {
        "type": "text",
        "name": "question2",
        "title": {
          "default": "Question 2",
          "pt": "Question pt2",
        }
      }
    ]
  });
  const translation: Translation = new Translation(survey);
  let exported;
  parse(translation.exportToCSV(), {
    complete: function (results, file) {
      exported = results.data;
    }
  });

  expect(exported).toHaveLength(3);
  expect(exported[0]).toEqual(["description ↓ - language →", "default", "en-GB", "de", "pt", "pt-br"]); // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code
  expect(exported[1]).toEqual([
    "survey.page1.question1.title",
    "Question 1",
    "Question GB",
    "Question de",
    "Question pt",
    "Question br",
  ]);
  expect(exported[2]).toEqual([
    "survey.page1.question2.title",
    "Question 2",
    "Question 2",
    "",
    "Question pt2",
    "Question pt2",
  ]);
});
test("creator.onTranslationExportItem", () => {
  const creator = new CreatorTester({ showTranslationTab: true });
  creator.onTranslationExportItem.add((sender, options) => {
    if (!options.text) {
      options.text = options.locString.getLocaleText("");
    }
  });
  creator.JSON = {
    "elements": [
      {
        "type": "text",
        "name": "question1",
        "title": {
          "default": "Question 1",
          "de": "Question de",
        }
      },
      {
        "type": "text",
        "name": "question2",
        "title": {
          "default": "Question 2",
          "pt": "Question pt",
        }
      }
    ]
  };
  const tabTranslation = new TabTranslationPlugin(creator);
  tabTranslation.activate();
  const translation: Translation = tabTranslation.model;
  let exported;
  parse(translation.exportToCSV(), {
    complete: function (results, file) {
      exported = results.data;
    }
  });

  expect(exported).toHaveLength(3);
  expect(exported[0]).toEqual(["description ↓ - language →", "default", "de", "pt"]); // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code
  expect(exported[1]).toEqual([
    "survey.page1.question1.title",
    "Question 1",
    "Question de",
    "Question 1",
  ]);
  expect(exported[2]).toEqual([
    "survey.page1.question2.title",
    "Question 2",
    "Question 2",
    "Question pt",
  ]);
});
test("Construction -> Reset -> Dispose", () => {
  const creator = new CreatorTester({ showTranslationTab: true });
  const tabTranslation = new TabTranslationPlugin(creator);
  expect(tabTranslation.model).toBeUndefined();
  tabTranslation.activate();
  const translation: Translation = tabTranslation.model;
  expect(translation.stringsSurvey).toBeDefined();
  tabTranslation.deactivate();
  expect(translation.stringsSurvey).toBeUndefined();
  expect(tabTranslation.model).toBeUndefined();
});
test("Check onTranlationItemChanging event", () => {
  const creator = new CreatorTester({ showTranslationTab: true });
  let log = "";
  creator.JSON = {
    "elements": [
      {
        "type": "text",
        "name": "question1",
        "title": {
          "default": "Question 1",
          "de": "Question de",
        }
      }
    ]
  };
  const surveyQuestion = creator.survey.getAllQuestions()[0];
  creator.onTranslationItemChanging.add((_, opt) => {
    log += "->called";
    opt.newText += "_changed_text";
    expect(opt.locale).toBe("de");
    expect(opt.locString).toBe(surveyQuestion.locTitle);
    expect(opt.obj).toBe(surveyQuestion);
  });
  const tabTranslation = new TabTranslationPlugin(creator);
  tabTranslation.activate();
  const translation: Translation = tabTranslation.model;
  const question1Props = findStringMatrix(translation, surveyQuestion.locTitle);
  const cellQuestion = getLocaleCell(question1Props, "de");
  cellQuestion.value = "changed_de";
  expect(surveyQuestion.locTitle.getLocaleText("de")).toBe("changed_de_changed_text");
  expect(cellQuestion.value).toBe("changed_de_changed_text");
  //check that event callback is called once
  expect(log).toBe("->called");
});
test("Make add language button disabled if there are no options", () => {
  const survey = new SurveyModel({
    pages: [
      {
        name: "page1",
        elements: [
          {
            type: "text",
            name: "question1",
            title: {
              de: "Title de"
            },
            dataList: {
              default: ["Item1", "Item2"],
              de: ["Item1-de", "Item2-de"],
            }
          }
        ]
      },
      {
        name: "page2",
        title: {
          de: "Page title de"
        },
        elements: [
          {
            type: "text",
            name: "question2"
          }
        ]
      }
    ]
  });
  let translation = new Translation(survey);
  translation.reset();
  expect(translation.locales).toHaveLength(2);
  expect(translation.locales[1]).toEqual("de");
  translation.deleteLocaleStrings("de");
  translation = new Translation(survey);
  translation.reset();
  expect(translation.locales).toHaveLength(1);
});
test("choices with 0 value", () => {
  const survey = new SurveyModel({
    "elements": [
      {
        "type": "checkbox",
        "name": "question1",
        "choices": [{ "value": 0, text: "Item 1" }, { "value": 1, text: "Item 2" }]
      }
    ]
  });
  const translation = new Translation(survey);
  translation.reset();
  expect(translation.stringsSurvey.pages).toHaveLength(1);
  const page = translation.stringsSurvey.pages[0];
  expect(page.elements).toHaveLength(1);
  expect(getStringMatrixNames(translation)).toEqual(["page1_question1_props0", "question1_choices0", "question1_choices1"]);
  const choicesProps = getStringMatrix(translation, "question1_choices0");
  expect(choicesProps.visibleRows).toHaveLength(1);
  const cellQuestion1 = <QuestionCommentModel>getLocaleCell(choicesProps, "default");
  expect(cellQuestion1.value).toEqual("Item 1");
});
test("Translation doesnt' work with matrix dynamic and matrix dropdown qestion types. Bug #4450", () => {
  const survey = new SurveyModel({
    "elements": [
      {
        "type": "matrixdynamic",
        "name": "question1",
        "columns": [
          {
            "name": "col1",
            "title": "Column 1"
          }
        ]
      },
      {
        "type": "matrixdropdown",
        "name": "question2",
        "columns": [
          {
            "name": "col1"
          }
        ],
        "rows": [
          "Row 1",
          "Row 2"
        ]
      }
    ]
  });
  const translation = new Translation(survey);
  translation.reset();
  expect(translation.stringsSurvey.pages).toHaveLength(1);
  const page = translation.stringsSurvey.pages[0];
  expect(page.elements).toHaveLength(1);
  // question1: its title and its column's title; question2: its title, its column's title and two rows.
  expect(getStringMatrixNames(translation)).toEqual(["page1_question1_props0", "question1_col1_props0",
    "page1_question2_props0", "question2_col1_props0", "question2_rows0", "question2_rows1"]);
  const columnsProps = getStringMatrix(translation, "question1_col1_props0");
  expect(getQuestionCellHtml(columnsProps)).toEqual("");
  expect(columnsProps.rows[0].text).toEqual("col1: Column title");
  expect(columnsProps.visibleRows).toHaveLength(1);
  const cellQuestion1 = <QuestionCommentModel>getLocaleCell(columnsProps, "default");
  expect(cellQuestion1.value).toEqual("Column 1");
});
test("Translation doesnt' work with two matrix dropdown & choices. Bug #4473", () => {
  const survey = new SurveyModel({
    "elements": [
      {
        "type": "matrixdropdown",
        "name": "question1",
        "columns": [
          {
            "name": "col1",
            "cellType": "dropdown",
            "choices": [
              {
                "value": "A",
                "text": {
                  "de": "A (german)",
                  "default": "A"
                }
              },
              {
                "value": "B",
                "text": {
                  "de": "B (German)",
                  "default": "B"
                }
              }
            ]
          }
        ],
        "rows": [
          "Row 1"
        ]
      },
      {
        "type": "matrixdropdown",
        "name": "question2",
        "columns": [
          {
            "name": "col1",
            "cellType": "dropdown",
            "choices": [
              "A",
              "B"
            ]
          }
        ],
        "rows": [
          "Row 1"
        ]
      }
    ]
  });
  const translation = new Translation(survey);
  translation.reset();
  expect(translation.stringsSurvey.pages).toHaveLength(1);
  const page = translation.stringsSurvey.pages[0];
  expect(page.elements).toHaveLength(1);
  const columnsChoices = getStringMatrix(translation, "question1_col1_props_choices0");
  expect(columnsChoices.rows[0].text).toEqual("col1: Choices: A");
  expect(columnsChoices.visibleRows).toHaveLength(1);
  const cells = getLocaleCells(columnsChoices);
  expect(cells[0].value).toEqual("A");
  expect(cells[1].value).toEqual("A (german)");
});
test("The default locale can be hidden but not removed", () => {
  const survey = new SurveyModel();
  const translation = new Translation(survey);
  translation.reset();
  translation.addLocale("de");
  const question = translation.localesQuestion;
  const rows = question.visibleRows;
  const checkQuestion1 = rows[0].cells[0].question;
  expect(checkQuestion1.value).toBeTruthy();
  // The default locale can be hidden (the checkbox is enabled), but can't be removed.
  expect(checkQuestion1.isReadOnly).toBeFalsy();
  const checkQuestion2 = rows[1].cells[0].question;
  expect(checkQuestion2.value).toBeTruthy();
  expect(checkQuestion2.isReadOnly).toBeFalsy();
  expect(question.canRemoveRow(rows[0])).toBeFalsy();
  expect(question.canRemoveRow(rows[1])).toBeTruthy();
});
test("Default locale can be hidden, moved, auto-translated but not removed, issue#7815", () => {
  const options = new EmptySurveyCreatorOptions();
  options.machineTranslationValue = true;
  const survey = new SurveyModel({ elements: [{ type: "text", name: "q1", title: { default: "en", de: "de" } }] });
  const translation = new Translation(survey, options);
  translation.reset();
  translation.addLocale("de");
  const matrix = translation.localesQuestion;
  // The header row is the first row of the page group.
  const getHeaderColumnNames = (): Array<string> => getLocaleColumnNames(getStringMatrices(translation)[0]);

  // The default locale checkbox is enabled (can be hidden), but the row can't be removed.
  const defaultRow = matrix.visibleRows[0];
  expect(defaultRow.cells[0].question.value).toBeTruthy();
  expect(defaultRow.cells[0].question.isReadOnly).toBeFalsy();
  expect(matrix.canRemoveRow(defaultRow)).toBeFalsy();
  expect(matrix.canRemoveRow(matrix.visibleRows[1])).toBeTruthy();

  // The default locale can be auto-translated (the translate action is shown on its row).
  const rows = matrix.renderedTable.rows;
  const defaultActions = rows[1].cells[rows[1].cells.length - 1].item.value.actions;
  expect(defaultActions).toHaveLength(1);
  expect(defaultActions[0].iconName).toBe("icon-language");

  // The default locale can be moved: the column order follows the row order.
  expect(getHeaderColumnNames()).toStrictEqual(["default", "de"]);
  matrix.value = [
    { isSelected: true, name: "de", displayName: "Deutsch" }, // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code
    { isSelected: true, name: "", displayName: "Default (English)" }
  ];
  expect(getHeaderColumnNames()).toStrictEqual(["de", "default"]);

  // The default locale can be hidden: hiding it removes its column.
  matrix.value = [
    { isSelected: true, name: "de", displayName: "Deutsch" }, // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code
    { isSelected: false, name: "", displayName: "Default (English)" }
  ];
  expect(getHeaderColumnNames()).toStrictEqual(["de"]);
});
test("Unselecting the last selected locale selects the default locale, issue#7815", () => {
  const survey = new SurveyModel({ elements: [{ type: "text", name: "q1", title: { default: "en", de: "de" } }] });
  const translation = new Translation(survey);
  translation.reset();
  translation.addLocale("de");
  const matrix = translation.localesQuestion;

  // Both the default locale and "de" are selected: the default checkbox can be unselected.
  expect(matrix.visibleRows[0].cells[0].question.value).toBeTruthy();
  expect(matrix.visibleRows[1].cells[0].question.value).toBeTruthy();
  expect(matrix.visibleRows[0].cells[0].question.isReadOnly).toBeFalsy();

  // Hide the default locale, leaving "de" as the only selected locale.
  matrix.visibleRows[0].cells[0].question.value = false;
  expect([...translation.locales]).toStrictEqual(["de"]);

  // Unselect the last selected locale ("de"): the default locale is selected automatically.
  matrix.visibleRows[1].cells[0].question.value = false;
  expect(matrix.visibleRows[0].cells[0].question.value).toBeTruthy();
  expect([...translation.locales]).toStrictEqual([""]);

  // The default locale is now the only selected locale: it can't be unselected.
  expect(matrix.visibleRows[0].cells[0].question.isReadOnly).toBeTruthy();
});
test("Unselecting the default locale then the last locale re-selects and disables the default locale checkbox, issue#7815", () => {
  const survey = new SurveyModel({ elements: [{ type: "text", name: "q1", title: { default: "en", de: "de" } }] });
  const translation = new Translation(survey);
  translation.reset();
  translation.addLocale("de");
  const matrix = translation.localesQuestion;

  // Two selected locales: the default locale and "de". Both checkbox cells are set.
  expect(matrix.visibleRows[0].cells[0].question.value).toBe(true);
  expect(matrix.visibleRows[1].cells[0].question.value).toBe(true);

  // The user unselects the default locale first ("de" is still selected, so it is allowed).
  matrix.visibleRows[0].cells[0].question.value = false;
  expect(matrix.visibleRows[0].cells[0].question.value).toBe(false);
  expect([...translation.locales]).toStrictEqual(["de"]);

  // The user then unselects the second locale ("de").
  matrix.visibleRows[1].cells[0].question.value = false;

  // The checkbox cell in the default locale row becomes selected and disabled.
  const defaultCheckbox = matrix.visibleRows[0].cells[0].question;
  expect(defaultCheckbox.value).toBe(true);
  expect(defaultCheckbox.isReadOnly).toBe(true);
  expect([...translation.locales]).toStrictEqual([""]);
});
test("The default locale can be moved and hidden", () => {
  const survey = new SurveyModel({ elements: [{ type: "text", name: "q1", title: { default: "en", de: "de" } }] });
  const translation = new Translation(survey);
  translation.reset();
  translation.addLocale("de");
  // The header row is the first row of the page group.
  const getHeaderColumnNames = (): Array<string> => getLocaleColumnNames(getStringMatrices(translation)[0]);

  expect([...translation.locales]).toStrictEqual(["", "de"]);
  expect(getHeaderColumnNames()).toStrictEqual(["default", "de"]);

  // Move the default locale after "de"
  translation.localesQuestion.value = [
    { isSelected: true, name: "de", displayName: "Deutsch" }, // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code
    { isSelected: true, name: "", displayName: "Default (English)" }
  ];
  expect([...translation.locales]).toStrictEqual(["de", ""]);
  expect(getHeaderColumnNames()).toStrictEqual(["de", "default"]);

  // Hide the default locale
  translation.localesQuestion.value = [
    { isSelected: true, name: "de", displayName: "Deutsch" }, // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code
    { isSelected: false, name: "", displayName: "Default (English)" }
  ];
  expect([...translation.locales]).toStrictEqual(["de"]);
  expect(getHeaderColumnNames()).toStrictEqual(["de"]);
});
test("The default locale can't be unselected or removed when it is the only locale", () => {
  const survey = new SurveyModel();
  const translation = new Translation(survey);
  translation.reset();
  const question = translation.localesQuestion;
  const rows = question.visibleRows;
  expect(rows).toHaveLength(1);
  const checkQuestion1 = rows[0].cells[0].question;
  expect(checkQuestion1.value).toBeTruthy();
  // The default locale is the only selected locale, so it can't be unselected.
  expect(checkQuestion1.isReadOnly).toBeTruthy();
  expect(question.canRemoveRow(rows[0])).toBeFalsy();
});
test("Test settings.translation.maximumSelectedLocales in matrix dynamic", () => {
  const oldMaximumSelectedLocales = settings.translation.maximumSelectedLocales;
  settings.translation.maximumSelectedLocales = 2;
  var survey = new SurveyModel({
    elements: [
      {
        type: "text",
        name: "question1",
        title: {
          default: "title en",
          de: "title de",
          fr: "title fr",
          es: "title es",
          it: "title it"
        }
      }
    ]
  });
  const translation = new Translation(survey);
  translation.reset();
  const question = translation.localesQuestion;
  expect(question.visibleRows).toHaveLength(4 + 1);
  const visLocales = translation.getSelectedLocales();
  expect(visLocales).toHaveLength(2);
  expect(visLocales[0]).toEqual("de");
  expect(visLocales[1]).toEqual("fr");
  let rows = question.visibleRows;
  let checkQuestion3 = rows[2].cells[0].question;
  let checkQuestion4 = rows[3].cells[0].question;
  expect(checkQuestion3.value).toBeTruthy();
  expect(checkQuestion3.isReadOnly).toBeFalsy();
  expect(checkQuestion4.value).toBeFalsy();
  expect(checkQuestion4.isReadOnly).toBeTruthy();

  checkQuestion3.value = false;
  expect(checkQuestion3.value).toBeFalsy();
  expect(checkQuestion3.isReadOnly).toBeFalsy();
  expect(checkQuestion4.value).toBeFalsy();
  expect(checkQuestion4.isReadOnly).toBeFalsy();

  rows = question.visibleRows;
  checkQuestion3 = rows[2].cells[0].question;
  checkQuestion4 = rows[3].cells[0].question;
  checkQuestion4.value = true;
  expect(checkQuestion3.value).toBeFalsy();
  expect(checkQuestion3.isReadOnly).toBeTruthy();
  expect(checkQuestion4.value).toBeTruthy();
  expect(checkQuestion4.isReadOnly).toBeFalsy();

  settings.translation.maximumSelectedLocales = oldMaximumSelectedLocales;
});
test("Remove locale strings from translation via remove row", () => {
  const survey = new SurveyModel({
    pages: [
      {
        name: "page2",
        title: {
          de: "Page title de"
        }
      }
    ]
  });
  let translation = new Translation(survey);
  translation.reset();
  expect(translation.locales).toHaveLength(2);
  expect(translation.locales[1]).toEqual("de");
  const question = translation.localesQuestion;
  expect(question.visibleRows).toHaveLength(2);
  const deLocaleAction = translation.chooseLanguageActions.filter((item: IAction) => item.id === "de")[0];
  expect(deLocaleAction.visible).toBeFalsy();
  question.removeRow(1, false);
  expect(question.visibleRows).toHaveLength(1);
  expect(survey.toJSON()).toStrictEqual({
    pages: [
      {
        name: "page2",
      }
    ]
  });
  expect(deLocaleAction.visible).toBeTruthy();
  expect(translation.locales).toHaveLength(1);
});
test("Remove locale strings from translation via remove row, unchecked locale", () => {
  const survey = new SurveyModel({
    pages: [
      {
        name: "page2",
        title: {
          de: "Page title de"
        },
        description: {
          "default": "a",
          de: ""
        }
      }
    ]
  });
  let translation = new Translation(survey);
  translation.reset();
  expect(translation.locales).toHaveLength(2);
  expect(translation.locales[1]).toEqual("de");
  const question = translation.localesQuestion;
  expect(question.visibleRows).toHaveLength(2);
  let matrix = <QuestionMatrixDropdownModel>(translation.stringsSurvey.getAllQuestions()[0]);
  expect(getLocaleColumns(matrix)).toHaveLength(2);
  question.visibleRows[1].cells[0].question.value = false;
  matrix = <QuestionMatrixDropdownModel>(translation.stringsSurvey.getAllQuestions()[0]);
  expect(getLocaleColumns(matrix)).toHaveLength(1);
  question.removeRow(1, false);
  expect(survey.toJSON()).toStrictEqual({
    pages: [
      {
        name: "page2", description: "a"
      }
    ]
  });
  expect(translation.locales).toHaveLength(1);
});
test("Translation update filterPageActiontitle after activated, #2", () => {
  let creator = new CreatorTester();
  creator.JSON = {
    pages: [
      {
        name: "page2",
        title: {
          de: "Page title de"
        },
        description: {
          "default": "a",
          de: ""
        }
      }
    ]
  };
  const tabTranslationPlugin = new TabTranslationPlugin(creator);
  tabTranslationPlugin.activate();
  let counter = 0;
  creator.onModified.add((sender, options) => {
    counter++;
  });
  const question = tabTranslationPlugin.model.localesQuestion;
  expect(question.visibleRows).toHaveLength(2);
  question.removeRow(1, false);
  expect(counter).toBe(2);
});
test("Set correct locale to settings survey", () => {
  const creator = new CreatorTester();
  creator.locale = "fr";
  const tabTranslation = new TabTranslationPlugin(creator);
  tabTranslation.activate();
  const translation = tabTranslation.model;
  expect(translation.settingsSurvey.locale).toBe("fr");
});
test("If panel title then don't include it for 'Use string only' mode, Bug #5236", () => {
  const survey = new SurveyModel({
    elements: [
      { type: "panel", name: "p1", elements: [{ type: "text", name: "q1 " }] }
    ]
  });
  const translation: Translation = new Translation(survey);
  translation.reset();
  expect(translation.root.allLocItems).toHaveLength(1);
  survey.getPanelByName("p1").title = "panel title";
  translation.reset();
  expect(translation.root.allLocItems).toHaveLength(2);
});
test("Translation: readOnly & onMachineTranslate", () => {
  let creator = new CreatorTester({ showTranslationTab: true });
  creator.onActiveTabChanging.add((sender, options) => {
    creator.readOnly = options.tabName !== "translation";
  });
  creator.onMachineTranslate.add((sender, options) => { });
  creator.JSON = {
    pages: [
      {
        name: "page2",
        title: "Page title"
      }
    ]
  };
  creator.activeTab = "translation";
  expect(creator.readOnly).toBeFalsy();
  const tabTranslationPlugin: TabTranslationPlugin = creator.getPlugin("translation");
  const translation = tabTranslationPlugin.model;
  expect(translation.localesQuestion.visibleRows).toHaveLength(1);
  translation.addLocale("de");
  expect(translation.localesQuestion.visibleRows).toHaveLength(2);
  creator.activeTab = "designer";
  expect(creator.readOnly).toBeTruthy();
});

test("Complex value text in TranslationItem", () => {
  const survey = new SurveyModel({});
  const translation: Translation = new Translation(survey);

  const itemValueJson = {
    value:
      "Les attentes concernant l'évaluation ont été clairement expliquées (type d'évaluation, durée, délais, critères d'évaluation, etc.)", // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code
    text: {
      en: "Expectations regarding assessment have been explained (assessment mode, length, deadlines, correction criteria, etc.).",
    },
  };
  const itemValue = new ItemValue(itemValueJson.value);
  itemValue.fromJSON(itemValueJson);
  const ti = new TranslationItem(
    itemValue.value,
    itemValue.locText,
    itemValue.value,
    translation,
    itemValue
  );

  expect(ti.localizableName).toBe(itemValueJson.value);
  expect(ti.text).toBe(itemValueJson.value);
});
test("TranslationItem.getUntranslatedText: the text being translated, unless the locale has a text of its own or of its root language", () => {
  const survey = new SurveyModel({
    elements: [{ type: "text", name: "q1", title: { default: "Name", fr: "Nom", pt: "Nome" } }]
  });
  const translation: Translation = new Translation(survey);
  const question = survey.getQuestionByName("q1");
  const ti = new TranslationItem("title", question.locTitle, "", translation, question);

  expect(ti.getUntranslatedText("de", "fr")).toBe("Nom");
  expect(ti.getUntranslatedText("de", "")).toBe("Name");
  expect(ti.getUntranslatedText("fr", "")).toBe("");
  expect(ti.getUntranslatedText("pt-br", "fr")).toBe("");
  expect(ti.getUntranslatedText("", "fr")).toBe("");
  question.locTitle.setLocaleText("de", "Vorname");
  expect(ti.getUntranslatedText("de", "fr")).toBe("");
});
test("Store locales order", () => {
  const survey1 = new SurveyModel({
    pages: [
      {
        name: "page1",
        elements: [
          {
            type: "checkbox",
            name: "question1",
            title: {
              default: "question 1",
              fr: "quéstion 1", // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code
              it: "quéstion 1", // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code
              es: "quéstion 1" // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code
            },
            choices: ["item1", "item2", "item3"]
          }
        ]
      }
    ]
  });
  const options = new EmptySurveyCreatorOptions();
  const translation1 = new Translation(survey1, options);
  translation1.reset();
  expect(translation1.locales).toHaveLength(4);
  let visChoices1 = translation1.getVisibleLocales();
  expect(visChoices1).toHaveLength(3);
  expect(visChoices1[0]).toEqual("fr");
  expect(visChoices1[1]).toEqual("it");
  expect(visChoices1[2]).toEqual("es");
  const val = translation1.localesQuestion.value;
  const rowVal = val[2];
  val.splice(2, 1);
  val.splice(1, 0, rowVal);
  translation1.localesQuestion.value = val;
  visChoices1 = translation1.getVisibleLocales();
  expect(visChoices1).toHaveLength(3);
  expect(visChoices1[0]).toEqual("it");
  expect(visChoices1[1]).toEqual("fr");
  expect(visChoices1[2]).toEqual("es");
  const survey2 = new SurveyModel({
    pages: [
      {
        name: "page1",
        elements: [
          {
            type: "checkbox",
            name: "question1",
            title: {
              es: "quéstion 1", // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code
              default: "question 1",
              de: "question de",
              fr: "quéstion 1", // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code
              it: "quéstion 1" // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code
            },
            choices: ["item1", "item2", "item3"]
          }
        ]
      }
    ]
  });
  const translation2 = new Translation(survey2, options);
  translation2.reset();
  expect(translation2.locales).toHaveLength(5);
  let visChoices2 = translation2.getVisibleLocales();
  expect(visChoices2).toHaveLength(4);
  expect(visChoices2[0]).toEqual("it");
  expect(visChoices2[1]).toEqual("fr");
  expect(visChoices2[2]).toEqual("es");
  expect(visChoices2[3]).toEqual("de");
});
test("Change translation list actions titles on changing locale", (): any => {
  editorLocalization.currentLocale = "";
  const deutschStrings: any = {
    ed: {
      translationShowAllStrings: "Show All de",
      translationShowUsedStringsOnly: "Used Strings Only de"
    }
  };
  const restoreDe = setEditorLocaleStrings("de", deutschStrings);
  try {
    const creator = new CreatorTester({ showTranslationTab: true });
    // Due creating on request we need to set active tab to translation
    creator.activeTab = "translation";
    creator.activeTab = "designer";
    const dropdownAction = creator.getActionBarItem("svc-translation-show-all-strings");
    expect(dropdownAction).toBeTruthy();
    expect(dropdownAction.visible).toBeFalsy();
    const listModel = <ListModel>dropdownAction.popupModel.contentComponentData.model;
    const actions = listModel.actions;
    expect(actions).toHaveLength(2);
    expect(actions[0].title).toBe("All Strings");
    expect(actions[1].title).toBe("Used Strings Only");
    creator.locale = "de";
    creator.activeTab = "translation";
    expect(dropdownAction.visible).toBeTruthy();
    expect(actions).toHaveLength(2);
    expect(actions[0].title).toBe("Show All de");
    expect(actions[1].title).toBe("Used Strings Only de");
    creator.locale = "";
  } finally {
    restoreDe();
  }
});
test("Creator read-only", (): any => {
  const creator = new CreatorTester({ showTranslationTab: true });
  creator.JSON = {
    pages: [
      {
        name: "page1",
        elements: [
          {
            type: "text",
            name: "question1",
            title: {
              default: "question 1",
              de: "question de",
            }
          }
        ]
      }
    ]
  };
  creator.readOnly = true;
  creator.activeTab = "translation";
  const tabTranslationPlugin: TabTranslationPlugin = creator.getPlugin("translation");
  const translation = tabTranslationPlugin.model;
  expect(translation.stringsSurvey.mode).toBe("display");
  expect(translation.settingsSurvey.mode).toBe("display");
  const action = translation.getCsvActions().filter(item => item.id === "svc-translation-import-csv")[0];
  expect(action.enabled).toBeFalsy();
});
// The Actions group (the CSV buttons) of every mode: translation-table-modes.tests.ts.
test("Side panel of the multiple-languages tab: the languages, then the Actions group", (): any => {
  const creator = createMultipleLanguagesCreator({
    elements: [{ type: "text", name: "question1", title: { default: "question 1", de: "question de" } }]
  });
  const survey = getMultipleLanguagesModel(creator).settingsSurvey;
  expect(survey.getAllQuestions().map(q => q.name)).toEqual(["locales", "translationActionsCaption"]);
});
test("onTranslationStringVisibility for imageLink, Issue #5734", (): void => {
  const creator = new CreatorTester();
  creator.JSON = {
    "elements": [
      {
        "type": "imagepicker",
        "name": "question1",
        "choices": [
          {
            "value": "spanishUrl",
            "imageLink": {
              "default": "abc",
              "es": "abc-es"
            }
          },
          {
            "value": "Image 2",
            "imageLink": "edf"
          }
        ]
      }
    ]
  };
  let isFiredCorrectly = false;
  creator.onTranslationStringVisibility.add((sender, options) => {
    if (options.propertyName === "imageLink") {
      if (!options.visible) isFiredCorrectly = true;
      options.visible = true;
    }
  });
  const tabTranslation = new TabTranslationPlugin(creator);
  tabTranslation.activate();
  const translation = tabTranslation.model;
  expect(isFiredCorrectly).toBeTruthy();
  const items = translation.root.groups[0].groups[0].groups[0].items;
  expect(items).toHaveLength(4);
  expect(items[1].name).toBe("spanishUrl.imageLink");
});
test("Translate matrix cells, Bug#8759", () => {
  const survey = new SurveyModel({
    elements: [
      {
        type: "matrix",
        name: "q1",
        columns: ["col1", "col2"],
        rows: ["row1", "row2"],
        cells: {
          "default": {
            "col1": "col1_default",
            "col2": "col2_default"
          },
          row1: { col1: "row1_col1" },
          row2: { col2: "row2_col2" }
        }
      }
    ]
  });
  const translation = new Translation(survey);
  translation.reset();
  let group = translation.root.groups[0];
  expect(group.items).toHaveLength(1);
  expect(group.items[0].name).toEqual("q1");
  group = group.groups[0];
  expect(group.groups).toHaveLength(3);
  group = group.groups[2];
  expect(group.name).toBe("cells");
  expect(group.text).toBe("Cells");
  expect(group.items).toHaveLength(6);//2 default values
  const item = <TranslationItem>group.items[3 + 2];
  expect(item.text).toBe("Row 2, Col 2");
  expect(item.getLocText("")).toBe("row2_col2");
  item.setLocText("de", "de_row2_col2");
  const matrix = <QuestionMatrixModel>survey.getQuestionByName("q1");
  const locstr = matrix.cells.getCellDisplayLocText("row2", matrix.columns[1]);
  expect(locstr).toBeTruthy();
  expect(locstr.getLocaleText("de")).toBe("de_row2_col2");
});
test("Merge undo/redo into one transaction", () => {
  const creator = new CreatorTester({ showTranslationTab: true });
  creator.JSON = {
    pages: [
      {
        name: "page1",
        title: { de: "Page title de" },
        description: { de: "De" },
        elements: [
          {
            type: "text",
            name: "question1",
            title: {
              default: "question 1",
              de: "question de",
            },
            description: { de: "DE" }
          }
        ]
      }
    ]
  };
  const tabTranslation = new TabTranslationPlugin(creator);
  tabTranslation.activate();
  const translation = tabTranslation.model;
  expect(creator.undoRedoManager.canUndo()).toBeFalsy();
  const json = creator.JSON;
  translation.deleteLocaleStrings("de");
  expect(creator.undoRedoManager.canUndo()).toBeTruthy();
  expect(creator.survey.getQuestionByName("question1").locTitle.getJson()).toBe("question 1");
  creator.undoRedoManager.undo();
  expect(creator.undoRedoManager.canUndo()).toBeFalsy();
  // The undo restores the German strings, the default texts stay
  expect(creator.JSON).toEqual(json);
  expect(creator.survey.getQuestionByName("question1").locTitle.getJson()).toEqual({ default: "question 1", de: "question de" });
});
test("Change translation sidebar caption in the code, Bug#7154", () => {
  const creator = new CreatorTester({ showTranslationTab: true });
  const sidebar = creator.sidebar.addPage("translation");
  sidebar.locTitleName = "ed.translationLanguages";
  expect(sidebar.caption).toBe("Languages");
  sidebar.caption = "test title";
  expect(sidebar.caption).toBe("test title");
  sidebar.caption = "";
  expect(sidebar.caption).toBe("Languages");
});
test("Error on getting placeholder, Bug#7327", () => {
  const creator = new CreatorTester({ showTranslationTab: true });
  creator.JSON = {
    elements: [
      {
        type: "matrix",
        name: "q1",
        columns: [
          {
            value: "c1",
            text: {
              default: "Column 1",
              de: "Column 1 (DE)"
            }
          }
        ],
        rows: [
          {
            value: "r1",
            text: {
              default: "Row 1",
              de: "Row 1 (DE)"
            }
          }
        ],
        cells: {
          default: {
            c1: "Zelltext 1"
          },
          r1: {}
        }
      }
    ]
  };
  const tabTranslation = new TabTranslationPlugin(creator);
  tabTranslation.activate();
  const translation = tabTranslation.model;
  const placeholders: string[] = [];
  translation.root.allLocItems.forEach(item => placeholders.push(item.getPlaceholder("de")));
  expect(placeholders).toStrictEqual(["q1", "Column 1", "Row 1", "Zelltext 1", "Zelltext 1"]);
});

test("Import translations from CSV should not throw error, Issue#7790", () => {
  const survey = new SurveyModel({
    pages: [
      {
        name: "page1",
        elements: [
          {
            type: "text",
            name: "question1",
            title: {
              default: "Question 1",
              fr: "Question 1 FR",
              de: "Question 1 DE"
            }
          },
          {
            type: "text",
            name: "question2",
            title: {
              default: "Question 2",
              fr: "Question 2 FR"
            }
          }
        ]
      }
    ]
  });

  const translation = new Translation(survey);
  translation.reset();

  // Export to CSV
  let csvData: string[][] = [];
  parse(translation.exportToCSV(), {
    complete: function (results) {
      csvData = results.data;
    }
  });

  // Verify export has data
  expect(csvData.length).toBeGreaterThan(1);

  // Import the CSV data back - this should not throw an error
  expect(() => {
    translation.importFromNestedArray(JSON.parse(JSON.stringify(csvData)));
  }).not.toThrow();

  // Verify that translations are still accessible after import
  expect(translation.root).toBeDefined();
  expect(translation.root.allLocItems.length).toBeGreaterThan(0);
});

test("Import translations via TabTranslationPlugin should not throw error, Issue#7790", () => {
  const creator = new CreatorTester({ showTranslationTab: true });
  creator.JSON = {
    pages: [
      {
        name: "page1",
        elements: [
          {
            type: "text",
            name: "question1",
            title: {
              default: "Question 1",
              fr: "Question 1 FR",
              de: "Question 1 DE"
            }
          },
          {
            type: "text",
            name: "question2",
            title: {
              default: "Question 2",
              fr: "Question 2 FR"
            }
          }
        ]
      }
    ]
  };

  const tabTranslation = new TabTranslationPlugin(creator);
  tabTranslation.activate();
  const translation: Translation = tabTranslation.model;

  // Export to CSV
  let csvData: string[][] = [];
  parse(translation.exportToCSV(), {
    complete: function (results) {
      csvData = results.data;
    }
  });

  // Verify export has data
  expect(csvData.length).toBeGreaterThan(1);

  // Import the CSV data back - this should not throw an error
  // This is the critical test - the import should work with the full UI context
  expect(() => {
    translation.importFromNestedArray(JSON.parse(JSON.stringify(csvData)));
  }).not.toThrow();

  // Verify that translations are still accessible after import
  expect(translation.root).toBeDefined();
  expect(translation.stringsSurvey).toBeDefined();
});

test("TranslationEditor with imported translations should not throw error, Issue#7790", () => {
  const survey = new SurveyModel({
    pages: [
      {
        name: "page1",
        elements: [
          {
            type: "text",
            name: "question1",
            title: {
              default: "Question 1",
              fr: "Question 1 FR",
              de: "Question 1 DE"
            }
          }
        ]
      }
    ]
  });

  const translation = new Translation(survey, null);
  translation.reset();

  // Export to CSV
  let csvData: string[][] = [];
  parse(translation.exportToCSV(), {
    complete: function (results) {
      csvData = results.data;
    }
  });

  // Import the CSV data back
  translation.importFromNestedArray(JSON.parse(JSON.stringify(csvData)));

  // Create a TranslationEditor - this should not throw an error
  // The constructor sets the Source column and calls updateFromLocaleAction(), which reads the
  // strings survey's navigation bar
  expect(() => {
    const editor = translation.createTranslationEditor("fr");
  }).not.toThrow();
});

test("Import after creating TranslationEditor should not throw error, Issue#7790", () => {
  const survey = new SurveyModel({
    pages: [
      {
        name: "page1",
        elements: [
          {
            type: "text",
            name: "question1",
            title: {
              default: "Question 1",
              fr: "Question 1 FR",
              de: "Question 1 DE"
            }
          },
          {
            type: "text",
            name: "question2",
            title: {
              default: "Question 2",
              fr: "Question 2 FR"
            }
          }
        ]
      }
    ]
  });

  const translation = new Translation(survey, null);
  translation.reset();

  // Create a TranslationEditor first (simulates opening the auto-translate dialog)
  const editor = translation.createTranslationEditor("fr");

  // Export to CSV from the original translation
  let csvData: string[][] = [];
  parse(translation.exportToCSV(), {
    complete: function (results) {
      csvData = results.data;
    }
  });

  // Now import while the editor exists - this should not throw an error
  // This simulates the scenario in the issue where import is called
  // while the Auto-Translate dialog is open
  expect(() => {
    translation.importFromNestedArray(JSON.parse(JSON.stringify(csvData)));
  }).not.toThrow();

  expect(translation.root).toBeDefined();
  expect(translation.stringsSurvey).toBeDefined();
});

const externalChangeJSON = {
  pages: [
    {
      name: "page1",
      elements: [
        { type: "text", name: "q1", title: { default: "Question 1", de: "Frage 1" } },
        { type: "text", name: "q2", title: { default: "Question 2", de: "Frage 2" } }
      ]
    }
  ]
};
test("default mode: an external localizable string change refreshes the grid cells", () => {
  const creator = createMultipleLanguagesCreator(externalChangeJSON);
  const matrix = findStringMatrixByContext(getMultipleLanguagesModel(creator), "q1", "title");
  creator.survey.getQuestionByName("q1").locTitle.setLocaleText("de", "Frage 1 neu");
  expect(getLocaleCell(matrix, "de").value).toBe("Frage 1 neu");
});

test("default mode: an external structural change rebuilds the strings grid", () => {
  const creator = createMultipleLanguagesCreator(externalChangeJSON);
  const model = getMultipleLanguagesModel(creator);
  expect(findStringMatrixByContext(model, "q3", "title")).toBeFalsy();
  creator.survey.pages[0].addNewQuestion("text", "q3");
  const updatedModel = getMultipleLanguagesModel(creator);
  expect(findStringMatrixByContext(updatedModel, "q3", "title")).toBeTruthy();
  expect(findStringMatrixByContext(updatedModel, "q1", "title")).toBeTruthy();
});

test("Do not remove a just added locale on removing another locale, Bug#7904", () => {
  const oldMaximumSelectedLocales = settings.translation.maximumSelectedLocales;
  settings.translation.maximumSelectedLocales = 4;
  const survey = new SurveyModel({
    elements: [
      {
        type: "text",
        name: "question1",
        title: {
          default: "title en",
          de: "title de",
          fr: "title fr",
          it: "title it",
          es: "title es"
        }
      }
    ]
  });
  const translation = new Translation(survey);
  translation.reset();
  const question = translation.localesQuestion;
  expect(translation.getSelectedLocales()).toStrictEqual(["de", "fr", "it", "es"]);
  translation.addLocale("pt");
  expect(translation.getVisibleLocales()).toStrictEqual(["de", "fr", "it", "es", "pt"]);
  // The maximum is reached, so the added "pt" locale is visible but not selected
  expect(translation.getSelectedLocales()).toStrictEqual(["de", "fr", "it", "es"]);
  // Remove the "de" locale to free a space for "pt"
  question.removeRow(1, false);
  // The added "pt" locale should stay in the languages list
  expect(translation.getVisibleLocales()).toStrictEqual(["fr", "it", "es", "pt"]);
  expect(translation.getSelectedLocales()).toStrictEqual(["fr", "it", "es"]);
  // Select the "pt" locale, there is a space for it now
  const ptRowIndex = question.value.map(v => v.name).indexOf("pt");
  question.visibleRows[ptRowIndex].cells[0].question.value = true;
  expect(translation.getSelectedLocales()).toStrictEqual(["fr", "it", "es", "pt"]);
  expect([...translation.locales]).toStrictEqual(["", "fr", "it", "es", "pt"]);
  settings.translation.maximumSelectedLocales = oldMaximumSelectedLocales;
});

test("Keep locales selection on removing a locale, Bug#7904", () => {
  const oldMaximumSelectedLocales = settings.translation.maximumSelectedLocales;
  settings.translation.maximumSelectedLocales = 4;
  const survey = new SurveyModel({
    elements: [
      {
        type: "text",
        name: "question1",
        title: {
          default: "title en",
          de: "title de",
          fr: "title fr",
          it: "title it",
          es: "title es",
          pt: "title pt",
          nl: "title nl"
        }
      }
    ]
  });
  const translation = new Translation(survey);
  translation.reset();
  const question = translation.localesQuestion;
  // The first maximumSelectedLocales locales are selected
  expect(translation.getSelectedLocales()).toStrictEqual(["de", "fr", "it", "es"]);
  expect(translation.getVisibleLocales()).toStrictEqual(["de", "fr", "it", "es", "pt", "nl"]);
  // Unselect the "de" locale and select the "pt" locale, value rows are: ["", "de", "fr", "it", "es", "pt", "nl"]
  question.visibleRows[1].cells[0].question.value = false;
  question.visibleRows[5].cells[0].question.value = true;
  expect(translation.getSelectedLocales()).toStrictEqual(["fr", "it", "es", "pt"]);
  // Remove the "nl" locale
  question.removeRow(6, false);
  expect(translation.getVisibleLocales()).toStrictEqual(["de", "fr", "it", "es", "pt"]);
  // The selection should not be reset: "de" should stay unselected and "pt" should stay selected
  expect(translation.getSelectedLocales()).toStrictEqual(["fr", "it", "es", "pt"]);
  expect([...translation.locales]).toStrictEqual(["", "fr", "it", "es", "pt"]);
  settings.translation.maximumSelectedLocales = oldMaximumSelectedLocales;
});

test("checking a locale shows texts applied to the survey while it was unchecked", () => {
  const survey = new SurveyModel({
    elements: [
      {
        type: "text",
        name: "question1",
        title: { default: "title-en", de: "title-de" }
      }
    ]
  });
  const translation = new Translation(survey);
  translation.reset();
  const matrix = <QuestionMatrixDropdownModel>translation.stringsSurvey.getAllQuestions()[0];
  expect(getLocaleColumns(matrix)).toHaveLength(2);

  translation.setSelectedLocales([]);
  expect(getLocaleColumns(matrix)).toHaveLength(1);

  // The survey gets a new "de" text while the locale is unchecked (this is how
  // a collaborative peer's translation lands in the model).
  survey.getQuestionByName("question1").locTitle.setLocaleText("de", "title-de-2");

  // Re-checking the locale must show the fresh text, not an empty column.
  translation.setSelectedLocales(["de"]);
  expect(getLocaleColumns(matrix)).toHaveLength(2);
  const deCell = matrix.visibleRows[0].cells.filter((cell) => cell.column.name === "de")[0];
  expect(deCell.question.value).toEqual("title-de-2");
});

test("Page filter dropdown renders page titles with markdown, as the preview tab page selector does", () => {
  const creator = new CreatorTester();
  creator.onSurveyInstanceSetupHandlers.add((sender, options) => {
    if (options.area === "designer-tab") {
      options.survey.onTextMarkdown.add((_, mdOptions) => {
        if (mdOptions.text.indexOf("<i>") > -1) {
          mdOptions.html = mdOptions.text + "#markup";
        }
      });
    }
  });
  creator.JSON = {
    pages: [
      { name: "page1", title: "<i>Page 1</i>", elements: [{ type: "text", name: "q1" }] },
      { name: "page2", title: "<i>Page 2</i>", elements: [{ type: "text", name: "q2" }] }
    ]
  };
  const tabTranslationPlugin = new TabTranslationPlugin(creator);
  tabTranslationPlugin.activate();
  const filterPageAction = tabTranslationPlugin["filterPageAction"];
  const filterPageList = <ListModel>(filterPageAction.data);
  expect(filterPageList.actions.map(item => item.locTitle?.textOrHtml))
    .toEqual(["All Pages", "<i>Page 1</i>#markup", "<i>Page 2</i>#markup"]);
  expect(filterPageAction.locTitle?.textOrHtml).toEqual("All Pages");

  tabTranslationPlugin.model.filteredPage = creator.survey.pages[1];
  expect(filterPageAction.locTitle?.textOrHtml).toEqual("<i>Page 2</i>#markup");

  tabTranslationPlugin.model.filteredPage = null;
  expect(filterPageAction.locTitle?.textOrHtml).toEqual("All Pages");
});

test("Page filter dropdown shows page titles, it does not edit them: no inplace string editor", () => {
  const creator = new CreatorTester();
  creator.JSON = {
    pages: [
      { name: "page1", title: "Page 1", elements: [{ type: "text", name: "q1" }] },
      { name: "page2", title: "Page 2", elements: [{ type: "text", name: "q2" }] }
    ]
  };
  const tabTranslationPlugin = new TabTranslationPlugin(creator);
  tabTranslationPlugin.activate();
  const filterPageAction = tabTranslationPlugin["filterPageAction"];
  const filterPageList = <ListModel>(filterPageAction.data);
  // The pages and the survey belong to the designer survey, which renders its own strings with
  // the inplace editor - the editor replaces the rendered markdown with the source text once
  // focused.
  const defaultRenderer = LocalizableString.defaultRenderer;
  expect(filterPageList.actions.map(item => item.locTitle?.renderAs))
    .toEqual([defaultRenderer, defaultRenderer, defaultRenderer]);
  expect(filterPageAction.locTitle?.renderAs).toEqual(defaultRenderer);

  tabTranslationPlugin.model.filteredPage = creator.survey.pages[1];
  expect(filterPageAction.locTitle?.renderAs).toEqual(defaultRenderer);
});

describe("Translation tree is built once: default mode", () => {
  // The state recorded on the commit before the change, when the tree was built twice per reset.
  const EXPECTED = treeOnceBaseline.defaultMode;
  const getUpdateSnapshot = (creator: CreatorTester): any => {
    const action = creator.toolbar.getActionById("svc-translation-filter-page");
    const selected = (<ListModel>action.data).selectedItem;
    return {
      model: getModelSnapshot(getTranslationModel(creator)),
      action: { title: action.title, selected: !!selected ? selected.id : null }
    };
  };
  const filters: Array<{ name: string, apply: (creator: CreatorTester) => void }> = [
    { name: "undefined", apply: () => { } },
    { name: "null", apply: (creator) => { getTranslationModel(creator).filteredPage = null; } },
    { name: "first page", apply: (creator) => { getTranslationModel(creator).filteredPage = creator.survey.pages[0]; } },
    { name: "later page", apply: (creator) => { getTranslationModel(creator).filteredPage = creator.survey.pages[1]; } }
  ];

  test("the tree and the strings survey: all pages, the first page, a later page", () => {
    const creator = createTreeOnceCreator();
    const model = getTranslationModel(creator);
    expect(getModelSnapshot(model)).toEqual(EXPECTED.all);
    model.filteredPage = creator.survey.pages[0];
    expect(getModelSnapshot(model)).toEqual(EXPECTED.firstPage);
    model.filteredPage = creator.survey.pages[1];
    expect(getModelSnapshot(model)).toEqual(EXPECTED.laterPage);
  });
  test("the root is built once per activation and per update", () => {
    const creator = createTreeOnceCreator({}, false);
    const plugin = getTranslationPlugin(creator);
    const counts: any = {};
    counts.activation = countRootBuilds(creator, () => { creator.activeTab = "translation"; });
    counts.firstUpdate = countRootBuilds(creator, () => { plugin.update(); });
    counts.laterUpdate = countRootBuilds(creator, () => { plugin.update(); });
    // A new JSON updates the active tab's plugin twice (SurveyCreatorModel.updatePlugin ignores
    // the plugin name), so it is two update() calls.
    counts.json = countRootBuilds(creator, () => { creator.JSON = getTreeOnceJSON(); });
    const page = creator.survey.pages[1];
    getTranslationModel(creator).filteredPage = page;
    counts.jsonWithLaterPage = countRootBuilds(creator, () => { creator.JSON = getTreeOnceJSON(); }, [page]);
    // Before the change: 2, 4, 2, 4 and 4 (plus 2 builds rooted on the old survey's page).
    const once = { main: 1, used: 0, copy: 0, page: 0, other: 0 };
    const twice = { main: 2, used: 0, copy: 0, page: 0, other: 0 };
    expect(counts).toEqual({ activation: once, firstUpdate: once, laterUpdate: once, json: twice, jsonWithLaterPage: twice });
  });
  test("update() with a new survey: the same state whatever the page filter was", () => {
    filters.forEach(filter => {
      const creator = createTreeOnceCreator();
      filter.apply(creator);
      const oldPages = creator.survey.pages.slice();
      creator.JSON = getTreeOnceJSON();
      expect(creator.survey.pages[0]).not.toBe(oldPages[0]);
      expect(getUpdateSnapshot(creator), filter.name).toEqual(EXPECTED.update);
    });
  });
  test("a single update() clears the page filter: the same state whatever the filter was", () => {
    filters.forEach(filter => {
      const creator = createTreeOnceCreator();
      filter.apply(creator);
      getTranslationPlugin(creator).update();
      expect(getUpdateSnapshot(creator), filter.name).toEqual(EXPECTED.update);
    });
  });
  test("a root built by hand (new + setAsRoot + reset) is the same as the model's", () => {
    const creator = createTreeOnceCreator();
    const model = getTranslationModel(creator);
    const root = new TranslationGroup("survey", creator.survey, model);
    root.setAsRoot();
    root.reset();
    expect(root.isRoot).toBeTruthy();
    expect(getTreeSnapshot(root)).toEqual(getTreeSnapshot(model.root));
    expect(getTreeSnapshot(root)).toEqual(EXPECTED.all.tree);
  });
});

describe("Translation tab: no \"All Pages\" on a large survey", () => {
  // Elements (questions and panels): page1 3, page2 2, page3 1. The "de" strings live on page2 only.
  const getLargeJSON = (): any => ({
    pages: [
      { name: "page1", elements: [{ type: "panel", name: "panel1", elements: [{ type: "text", name: "q1", title: "Question 1" }] }, { type: "text", name: "q2" }] },
      { name: "page2", elements: [{ type: "text", name: "q3", title: { default: "Question 3", de: "Frage 3" } }, { type: "text", name: "q4" }] },
      { name: "page3", elements: [{ type: "text", name: "q5", title: "Question 5" }] }
    ]
  });
  let savedMax: number;
  beforeEach(() => {
    savedMax = settings.translation.maxElementsForAllPages;
    settings.translation.maxElementsForAllPages = 5;
  });
  afterEach(() => {
    settings.translation.maxElementsForAllPages = savedMax;
  });
  const createCreator = (options: any = {}, json: any = getLargeJSON()): CreatorTester => {
    const creator = new CreatorTester(Object.assign({ showTranslationTab: true }, options));
    creator.JSON = json;
    return creator;
  };
  const getFilterAction = (creator: CreatorTester): Action => <Action>creator.toolbar.getActionById("svc-translation-filter-page");
  const getFilterItemIds = (creator: CreatorTester): Array<any> => (<ListModel>getFilterAction(creator).data).actions.map(item => item.id);
  const getSelectedFilterId = (creator: CreatorTester): any => {
    const selected = (<ListModel>getFilterAction(creator).data).selectedItem;
    return !!selected ? selected.id : undefined;
  };
  const getStringsOwnerNames = (model: any): Array<string> =>
    getStringMatrices(model).map(matrix => getRowItem(matrix).context.name);

  test("above the limit the tab opens on the first page, built once, with no \"All Pages\" item", () => {
    const creator = createCreator();
    const builds = countRootBuilds(creator, () => { creator.activeTab = "translation"; });
    const model = getTranslationModel(creator);
    expect(model.canShowAllPages).toBe(false);
    expect(model.filteredPage.name).toBe("page1");
    // The first page keeps the survey as the root, cut down to page1.
    expect(builds).toEqual({ main: 1, used: 0, copy: 0, page: 0, other: 0 });
    expect(getFilterItemIds(creator)).toEqual(["page1", "page2", "page3"]);
    expect(getSelectedFilterId(creator)).toBe("page1");
    expect(getFilterAction(creator).title).toBe("page1");
    const names = getStringsOwnerNames(model);
    expect(names.indexOf("q1") > -1).toBe(true);
    expect(names.indexOf("q3") > -1).toBe(false);
  });
  test("at the limit, on a single page or with the limit off, \"All Pages\" stays", () => {
    settings.translation.maxElementsForAllPages = 6;
    let creator = createCreator();
    creator.activeTab = "translation";
    expect(getTranslationModel(creator).filteredPage).toBeFalsy();
    expect(getFilterItemIds(creator)[0]).toBe(null);

    settings.translation.maxElementsForAllPages = 1;
    creator = createCreator({}, { elements: [{ type: "text", name: "q1" }, { type: "text", name: "q2" }] });
    creator.activeTab = "translation";
    expect(getTranslationModel(creator).canShowAllPages).toBe(true);
    expect(getTranslationModel(creator).filteredPage).toBeFalsy();

    settings.translation.maxElementsForAllPages = 0;
    creator = createCreator();
    creator.activeTab = "translation";
    expect(getTranslationModel(creator).filteredPage).toBeFalsy();
    expect(getFilterItemIds(creator)).toEqual([null, "page1", "page2", "page3"]);
  });
  test("the questions and panels nested in choices are counted", () => {
    // q1, nestedQ, nestedPanel and deepQ on page1, q2 on page2: 5 elements.
    const json = {
      pages: [
        {
          name: "page1", elements: [{
            type: "radiogroup", name: "q1",
            choices: [{ value: "a", elements: [{ type: "text", name: "nestedQ" }, { type: "panel", name: "nestedPanel", elements: [{ type: "text", name: "deepQ" }] }] }, "b"]
          }]
        },
        { name: "page2", elements: [{ type: "text", name: "q2" }] }
      ]
    };
    settings.translation.maxElementsForAllPages = 4;
    let creator = createCreator({}, json);
    creator.activeTab = "translation";
    expect(getTranslationModel(creator).canShowAllPages).toBe(false);
    settings.translation.maxElementsForAllPages = 5;
    creator = createCreator({}, json);
    creator.activeTab = "translation";
    expect(getTranslationModel(creator).canShowAllPages).toBe(true);
  });
  test("nested panels and questions are counted", () => {
    const json = { pages: [
      { name: "p1", elements: [{ type: "panel", name: "pn1", elements: [{ type: "panel", name: "pn2", elements: [{ type: "text", name: "q1" }, { type: "text", name: "q2" }] }] }] },
      { name: "p2", elements: <Array<any>>[{ type: "text", name: "q3" }] }
    ] };
    let creator = createCreator({}, JSON.parse(JSON.stringify(json)));
    creator.activeTab = "translation";
    expect(getTranslationModel(creator).canShowAllPages).toBe(true); // 5 elements
    json.pages[1].elements.push({ type: "text", name: "q4" });
    creator = createCreator({}, json);
    creator.activeTab = "translation";
    expect(getTranslationModel(creator).canShowAllPages).toBe(false); // 6 elements
  });
  test("the element count does not build the rows of the pages", () => {
    const creator = createCreator();
    const pages = creator.survey.pages;
    expect(pages[2].wasRendered).toBe(false);
    creator.activeTab = "translation";
    expect(getTranslationModel(creator).canShowAllPages).toBe(false);
    expect(pages[2].wasRendered).toBe(false);
  });
  test("the element count is the same without the rows of the pages", () => {
    ComponentCollection.Instance.add({
      name: "translationcountcomposite",
      elementsJSON: [{ type: "text", name: "item1" }, { type: "text", name: "item2" }]
    });
    const json = { pages: [
      { name: "p1", elements: [{ type: "text", name: "first" }] },
      { name: "p2", elements: [
        { type: "panel", name: "pn1", elements: [{ type: "multipletext", name: "mt", items: [{ name: "i1" }, { name: "i2" }] }] },
        { type: "paneldynamic", name: "pd", panelCount: 2, templateElements: [{ type: "text", name: "pdq1" }, { type: "panel", name: "pdpn", elements: [{ type: "text", name: "pdq2" }] }] },
        { type: "paneldynamic", name: "outer", templateElements: [
          { type: "paneldynamic", name: "inner", templateElements: [{ type: "text", name: "deep" }] },
          { type: "matrixdropdown", name: "tm", rows: ["r1"], columns: [{ name: "c1", cellType: "text" }] }
        ] }
      ] },
      { name: "p3", elements: [
        { type: "matrixdynamic", name: "md", rowCount: 2, columns: [{ name: "c1", cellType: "text" }, { name: "c2", cellType: "dropdown" }] },
        { type: "matrixdropdown", name: "mdd", rows: ["r1", "r2"], columns: [{ name: "c1", cellType: "text" }] },
        { type: "translationcountcomposite", name: "comp" },
        { type: "checkbox", name: "chk", choices: [{ value: 1, elements: [{ type: "text", name: "chkq" }] }, 2] }
      ] }
    ] };
    const expected = createCreator({}, json).survey;
    const count = expected.getAllQuestions(false, false, true).length + expected.getAllPanels().length;
    expect(count > 12).toBe(true);

    settings.translation.maxElementsForAllPages = count;
    let creator = createCreator({}, json);
    expect(creator.survey.pages[2].wasRendered).toBe(false);
    creator.activeTab = "translation";
    expect(getTranslationModel(creator).canShowAllPages).toBe(true);

    settings.translation.maxElementsForAllPages = count - 1;
    creator = createCreator({}, json);
    creator.activeTab = "translation";
    expect(getTranslationModel(creator).canShowAllPages).toBe(false);

    // The pages that have rendered are not counted twice.
    creator = createCreator({}, json);
    creator.survey.pages.forEach(page => page.onFirstRendering());
    creator.activeTab = "translation";
    expect(getTranslationModel(creator).canShowAllPages).toBe(false);
    settings.translation.maxElementsForAllPages = count;
    expect(getTranslationModel(creator).canShowAllPages).toBe(true);
    ComponentCollection.Instance.clear();
  });
  test("the selected page is kept on creator.JSON while it exists, otherwise the first page is shown", () => {
    const creator = createCreator();
    creator.activeTab = "translation";
    const model = getTranslationModel(creator);
    model.filteredPage = creator.survey.getPageByName("page3");
    creator.JSON = getLargeJSON();
    expect(model.filteredPage).toBe(creator.survey.getPageByName("page3"));
    expect(getSelectedFilterId(creator)).toBe("page3");
    expect(getFilterItemIds(creator)).toEqual(["page1", "page2", "page3"]);
    const json = getLargeJSON();
    json.pages.splice(2, 1);
    json.pages[0].elements.push({ type: "text", name: "q6" });
    creator.JSON = json;
    expect(model.filteredPage).toBe(creator.survey.pages[0]);
    expect(getSelectedFilterId(creator)).toBe("page1");
    expect(getFilterItemIds(creator)).toEqual(["page1", "page2"]);
  });
  test("deleting the shown page shows the first page", () => {
    // The survey keeps 4 elements after the deletion - still above the limit.
    settings.translation.maxElementsForAllPages = 3;
    const creator = createCreator();
    creator.activeTab = "translation";
    const model = getTranslationModel(creator);
    model.filteredPage = creator.survey.getPageByName("page2");
    creator.survey.removePage(creator.survey.getPageByName("page2"));
    expect(model.filteredPage).toBe(creator.survey.pages[0]);
    expect(getSelectedFilterId(creator)).toBe("page1");
  });
  test("an edit in a page shown later writes to its string, and undo restores it", () => {
    const creator = createCreator();
    creator.activeTab = "translation";
    const model = getTranslationModel(creator);
    model.filteredPage = creator.survey.getPageByName("page3");
    const q5 = creator.survey.getQuestionByName("q5");
    const matrix = findStringMatrix(model, q5.locTitle);
    getLocaleCell(matrix, "default").value = "New title";
    expect(q5.title).toBe("New title");
    creator.undo();
    expect(q5.title).toBe("Question 5");
  });
  test("the locales list, CSV export, locale deletion and merge cover the whole survey", () => {
    const creator = createCreator();
    creator.activeTab = "translation";
    const model = <Translation>getTranslationModel(creator);
    expect(model.filteredPage.name).toBe("page1");
    expect(model.locales.slice()).toEqual(["", "de"]);
    const csv = model.exportToCSV();
    expect(csv.indexOf("survey.page2.q3.title") > -1).toBe(true);
    expect(csv.indexOf("Frage 3") > -1).toBe(true);
    const q3 = creator.survey.getQuestionByName("q3");
    model.deleteLocaleStrings("de");
    expect(q3.locTitle.getLocaleText("de")).toBeFalsy();
    expect(q3.locTitle.getLocaleText("")).toBe("Question 3");

    const q1 = creator.survey.getQuestionByName("q1");
    q1.locTitle.setLocaleText("en", "English question 1");
    q3.locTitle.setLocaleText("en", "English question 3");
    model.reset();
    expect(model.canMergeLocaleWithDefault).toBe(true);
    model.mergeLocaleWithDefault();
    expect(q1.locTitle.getLocaleText("")).toBe("English question 1");
    expect(q3.locTitle.getLocaleText("")).toBe("English question 3");
  });
  test("side-by-side grid view: the same rule", () => {
    const creator = createCreator({ translationMode: "sideBySide", translationSideBySideView: "grid" });
    creator.activeTab = "translation";
    const model = getTranslationModel(creator);
    expect(model.isSideBySideGrid).toBe(true);
    expect(model.filteredPage.name).toBe("page1");
    expect(getFilterItemIds(creator)).toEqual(["page1", "page2", "page3"]);
    model.filteredPage = creator.survey.getPageByName("page2");
    creator.JSON = getLargeJSON();
    expect(model.filteredPage).toBe(creator.survey.getPageByName("page2"));
  });
  test("a model the tab did not create is not limited", () => {
    const creator = createCreator();
    const translation = new Translation(creator.survey, creator);
    translation.reset();
    expect(translation.canShowAllPages).toBe(true);
    expect(translation.filteredPage).toBeFalsy();
  });
});

describe("Translation tab: a large survey builds the strings of one page", () => {
  // Every question has a title, so it is a used string and the default filter shows it.
  const getPagesJSON = (pageCount: number): any => {
    const pages = [];
    for (let p = 1; p <= pageCount; p++) {
      const elements = [];
      for (let q = 1; q <= 10; q++) {
        elements.push({ type: "text", name: "p" + p + "q" + q, title: "Question " + p + "." + q });
      }
      pages.push({ name: "page" + p, elements: elements });
    }
    return { title: "Survey title", pages: pages };
  };
  const getBuiltStrings = (pageCount: number, options: any = {}): any => {
    const creator = new CreatorTester(Object.assign({ showTranslationTab: true }, options));
    creator.JSON = getPagesJSON(pageCount);
    const spy = vi.spyOn(<any>TranslationGroup.prototype, "fillItems");
    try {
      creator.activeTab = "translation";
      const model = getTranslationModel(creator);
      return {
        matrices: model.stringsSurvey.getAllQuestions().length,
        items: model.root.allLocItems.length,
        groups: spy.mock.contexts.filter((group: any) => group.translation === model).length,
        page: !!model.filteredPage ? model.filteredPage.name : undefined
      };
    } finally {
      spy.mockRestore();
    }
  };
  test("the default element limit is 500", () => {
    expect(settings.translation.maxElementsForAllPages).toBe(500);
  });
  test("the strings built do not grow with the number of pages", () => {
    const expected = { matrices: 11, items: 11, groups: 12, page: "page1" };
    const n = getBuiltStrings(60);
    const n2 = getBuiltStrings(120);
    expect(n).toEqual(expected);
    expect(n2).toEqual(n);
  });
  test("side-by-side grid view: the strings built do not grow with the number of pages", () => {
    const options = { translationMode: "sideBySide", translationSideBySideView: "grid" };
    const expected = { matrices: 11, items: 11, groups: 12, page: "page1" };
    const n = getBuiltStrings(60, options);
    const n2 = getBuiltStrings(120, options);
    expect(n).toEqual(expected);
    expect(n2).toEqual(n);
  });
  test("below the limit the strings of all pages are built", () => {
    expect(getBuiltStrings(4)).toEqual({ matrices: 41, items: 41, groups: 45, page: undefined });
  });
});

// The page group behaviours both modes share (the expanded state across rebuilds, choosing a page,
// the first page without strings) run once per mode in translation-table-modes.tests.ts.
describe("Translation tab: collapsible page panels", () => {
  const getJSON = (): any => ({
    pages: [
      { name: "page1", elements: [{ type: "text", name: "q1", title: "Question 1" }, { type: "checkbox", name: "q2", choices: ["item1", "item2"] }] },
      { name: "page2", elements: [{ type: "text", name: "q3", title: "Question 3" }] },
      { name: "page3", elements: [{ type: "text", name: "q4", title: "Question 4" }] }
    ]
  });
  const createCreator = (): CreatorTester => createMultipleLanguagesCreator(getJSON());
  // The page groups of the table.
  const getPagePanel = (creator: CreatorTester, pageName: string): PanelModel =>
    getGroupPanel(getTranslationModel(creator), pageName);
  const getStates = (creator: CreatorTester): Array<string> =>
    ["page1", "page2", "page3"].map(name => !!getPagePanel(creator, name) ? getPagePanel(creator, name).state : "none");

  test("a fresh state expands the first page only; the other pages keep their strings", () => {
    const creator = createCreator();
    expect(getStates(creator)).toEqual(["expanded", "collapsed", "collapsed"]);
    // The page groups hold the string rows only: there are no nested element panels.
    const nestedPanels = getPagePanel(creator, "page1").elements.filter(el => el.isPanel);
    expect(nestedPanels).toHaveLength(0);
    // q1 title, q2 title and two choices; q3; q4.
    expect(["page1", "page2", "page3"].map(name => getPagePanel(creator, name).questions.length)).toEqual([4, 1, 1]);
    expect(getPagePanel(creator, "page2").isVisible).toBe(true);
    // The creator's chevron instead of survey-core's plus/minus.
    expect(getPagePanel(creator, "page1").titleExpandableSvgIconName).toBe("icon-chevronup-24x24");
    expect(getPagePanel(creator, "page2").titleExpandableSvgIconName).toBe("icon-chevrondown-24x24");
  });
  test("a cell edit in a collapsed page is written and the page stays collapsed", () => {
    const creator = createCreator();
    const matrix = findStringMatrixByContext(getTranslationModel(creator), "q3", "title");
    getLocaleCell(matrix, "default").value = "New title";
    expect(creator.survey.getQuestionByName("q3").title).toBe("New title");
    expect(getPagePanel(creator, "page2").state).toBe("collapsed");
  });
});

describe("Undo/redo of a translation writes the text into its own locale, Bug#8274", () => {
  const surveyJSON = {
    title: { default: "Survey en", de: "Survey de", fr: "Survey fr" },
    pages: [{
      name: "page1",
      elements: [{ type: "text", name: "q1", title: { default: "q1 en", de: "q1 de", fr: "q1 fr" } }]
    }]
  };
  const createCreator = (json: any = surveyJSON): { creator: CreatorTester, translation: Translation } => {
    const creator = createMultipleLanguagesCreator(json);
    return { creator, translation: getMultipleLanguagesModel(creator) };
  };
  const getQ1Title = (creator: CreatorTester): any => creator.survey.getQuestionByName("q1").locTitle.getJson();
  test("delete de and fr back to back: two undos restore fr, then de; two redos delete them again; English never changes", () => {
    const { creator, translation } = createCreator();
    translation.deleteLocaleStrings("de");
    translation.deleteLocaleStrings("fr");
    expect(creator.survey.locTitle.getJson()).toBe("Survey en");
    expect(getQ1Title(creator)).toBe("q1 en");
    creator.undo();
    expect(creator.survey.locTitle.getJson(), "undo #1, survey title").toEqual({ default: "Survey en", fr: "Survey fr" });
    expect(getQ1Title(creator), "undo #1, q1 title").toEqual({ default: "q1 en", fr: "q1 fr" });
    creator.undo();
    expect(creator.JSON, "undo #2").toEqual(surveyJSON);
    expect(creator.undoRedoManager.canUndo()).toBeFalsy();
    creator.redo();
    expect(creator.survey.locTitle.getJson(), "redo #1, survey title").toEqual({ default: "Survey en", fr: "Survey fr" });
    expect(getQ1Title(creator), "redo #1, q1 title").toEqual({ default: "q1 en", fr: "q1 fr" });
    creator.redo();
    expect(creator.survey.locTitle.getJson(), "redo #2, survey title").toBe("Survey en");
    expect(getQ1Title(creator), "redo #2, q1 title").toBe("q1 en");
    expect(creator.survey.locale).toBe("");
  });
  test("edit a translation in the Translations tab: undo restores it, redo applies it again", () => {
    const { creator, translation } = createCreator({ elements: [{ type: "text", name: "q1", title: { default: "q1 en", de: "q1 de" } }] });
    const q1 = creator.survey.getQuestionByName("q1");
    const item = new TranslationItem("title", q1.locTitle, "", translation, q1);
    item.setLocText("de", "q1 de edited");
    expect(q1.locTitle.getJson()).toEqual({ default: "q1 en", de: "q1 de edited" });
    creator.undo();
    expect(q1.locTitle.getJson(), "undo").toEqual({ default: "q1 en", de: "q1 de" });
    creator.redo();
    expect(q1.locTitle.getJson(), "redo").toEqual({ default: "q1 en", de: "q1 de edited" });
  });
  // Removes the locale's row of the languages matrix, as the remove button does
  const removeLocaleRow = (translation: Translation, locale: string): void => {
    const question = translation.localesQuestion;
    const index = question.value.map((item: any) => item.name).indexOf(locale);
    expect(index, "the locale has a row: " + locale).toBeGreaterThan(0);
    question.removeRow(index, false);
  };
  test("delete a locale in the Translations tab, undo it in the Designer tab: the locale is back in the Translations tab", () => {
    const { creator, translation } = createCreator();
    expect(translation.locales.slice()).toEqual(["", "de", "fr"]);
    removeLocaleRow(translation, "de");
    expect(translation.locales.slice()).toEqual(["", "fr"]);
    expect(creator.survey.locTitle.getJson()).toEqual({ default: "Survey en", fr: "Survey fr" });
    creator.activeTab = "designer";
    creator.undo();
    expect(creator.survey.locale).toBe("");
    expect(creator.JSON).toEqual(surveyJSON);
    creator.activeTab = "translation";
    const newTranslation = getMultipleLanguagesModel(creator);
    expect(newTranslation.locales.slice().sort()).toEqual(["", "de", "fr"]);
    expect(newTranslation.getVisibleLocales().slice().sort()).toEqual(["de", "fr"]);
  });
  test("delete a locale and undo it in the Translations tab: the locale is back in the tab", () => {
    const { creator, translation } = createCreator();
    removeLocaleRow(translation, "fr");
    expect(translation.locales.slice()).toEqual(["", "de"]);
    creator.undo();
    expect(creator.survey.locale).toBe("");
    expect(creator.JSON).toEqual(surveyJSON);
    const model = getMultipleLanguagesModel(creator);
    expect(model.locales.slice().sort()).toEqual(["", "de", "fr"]);
    expect(model.getVisibleLocales().slice().sort()).toEqual(["de", "fr"]);
  });
  test("delete every locale but English, then undo: English keeps its texts", () => {
    const { creator, translation } = createCreator();
    translation.deleteLocaleStrings("fr");
    translation.deleteLocaleStrings("de");
    creator.undo();
    expect(creator.survey.title).toBe("Survey en");
    expect(creator.survey.locTitle.getJson()).toEqual({ default: "Survey en", de: "Survey de" });
    expect(getQ1Title(creator)).toEqual({ default: "q1 en", de: "q1 de" });
    expect(creator.survey.locale).toBe("");
  });
  test("delete a locale, undo: matrix column title, dynamic panel template title, custom question inherited property", () => {
    ComponentCollection.Instance.add({ name: "text8274", inheritBaseProps: ["placeholder"], questionJSON: { type: "text" } });
    try {
      const json = { pages: [{ name: "page1", elements: [
        { type: "matrixdropdown", name: "m1", columns: [{ name: "col1", title: { default: "c1 en", de: "c1 de" } }] },
        { type: "matrixdynamic", name: "m2", columns: [{ name: "col1", cellType: "text", placeholder: { default: "ph en", de: "ph de" } }] },
        { type: "paneldynamic", name: "pd1", templateTitle: { default: "tt en", de: "tt de" }, templateDescription: { default: "td en", de: "td de" } },
        { type: "text8274", name: "cq1", placeholder: { default: "p en", de: "p de" } }
      ] }] };
      const creator = new CreatorTester();
      creator.JSON = json;
      creator.deleteLocaleStrings("de");
      expect(JSON.stringify(creator.JSON).indexOf(" de\""), "no German text is left").toBe(-1);
      creator.undo();
      expect(creator.JSON, "undo").toEqual(json);
      creator.redo();
      expect(JSON.stringify(creator.JSON).indexOf(" de\""), "redo").toBe(-1);
      const column = (<any>creator.survey.getQuestionByName("m1")).columns[0];
      column.locTitle.setLocaleText("de", "c1 de edited");
      creator.undo();
      expect(column.locTitle.getJson(), "a column title edit in another locale").toBe("c1 en");
    } finally {
      ComponentCollection.Instance.clear();
    }
  });
  test("SurveyCreatorModel.deleteLocaleStrings is one undo step", () => {
    const creator = new CreatorTester();
    creator.JSON = surveyJSON;
    creator.deleteLocaleStrings("de");
    creator.deleteLocaleStrings("fr");
    expect(creator.survey.locTitle.getJson()).toBe("Survey en");
    creator.undo();
    expect(creator.survey.locTitle.getJson()).toEqual({ default: "Survey en", fr: "Survey fr" });
    expect(getQ1Title(creator)).toEqual({ default: "q1 en", fr: "q1 fr" });
    creator.undo();
    expect(creator.JSON).toEqual(surveyJSON);
    expect(creator.undoRedoManager.canUndo()).toBeFalsy();
  });
});

describe("Undo and Redo buttons and shortcuts in the Translations tab, #8306", () => {
  const surveyJSON = {
    title: { default: "Survey en", de: "Survey de" },
    pages: [
      { name: "page1", elements: [{ type: "text", name: "q1", title: { default: "q1 en", de: "q1 de" } }] },
      { name: "page2", elements: [{ type: "text", name: "q3", title: { default: "q3 en", de: "q3 de" } }] }
    ]
  };
  const modes: Array<TranslationTestMode> = ["multipleLanguages", "sideBySide form", "sideBySide grid"];
  const createCreator = (mode: TranslationTestMode): CreatorTester => {
    const creator = createTranslationCreatorInMode(mode, surveyJSON);
    if (mode !== "multipleLanguages") getSideBySideModel(creator).targetLocale = "de";
    return creator;
  };
  const isSideBySideForm = (mode: TranslationTestMode): boolean => mode === "sideBySide form";
  const getAction = (creator: CreatorTester, id: string): Action => creator.toolbar.getActionById(id);
  const clickAction = (creator: CreatorTester, id: string): void => {
    const action = getAction(creator, id);
    expect(action.isVisible, id + " is visible").toBeTruthy();
    action.action();
  };
  const clickUndo = (creator: CreatorTester): void => clickAction(creator, "action-undo");
  const clickRedo = (creator: CreatorTester): void => clickAction(creator, "action-redo");
  const pressKey = (creator: CreatorTester, keyCode: number): void => {
    creator["onKeyDownHandler"](<any>{ keyCode: keyCode, ctrlKey: true, target: { tagName: "div" } });
  };
  // Whether the tab shows the question's strings: the strings matrices, or the source pane of the form view
  const hasQuestionRows = (creator: CreatorTester, mode: TranslationTestMode, name: string): boolean => {
    if (isSideBySideForm(mode)) {
      const model = getSideBySideModel(creator);
      return !!model.sourceSurvey && !!model.sourceSurvey.getQuestionByName(name);
    }
    return !!findStringMatrixByContext(getTranslationModel(creator), name, "title");
  };
  // The tab's list of languages: the languages matrix, or the translated languages of the side-by-side mode
  const getLanguages = (creator: CreatorTester, mode: TranslationTestMode): Array<string> => {
    if (mode === "multipleLanguages") return getMultipleLanguagesModel(creator).locales.slice().sort();
    return getSideBySideModel(creator)["getTranslatedLocales"]().slice().sort();
  };
  // Deletes German in the tab: the remove button of the languages matrix, or Clear all of the side panel
  const deleteGerman = (creator: CreatorTester, mode: TranslationTestMode): void => {
    if (mode === "multipleLanguages") {
      const question = getMultipleLanguagesModel(creator).localesQuestion;
      question.removeRow(question.value.map((item: any) => item.name).indexOf("de"), false);
      return;
    }
    withFakeDialog(dialogs => {
      getSettingsAction(creator, "svc-translation-clear-all").action();
      expect(dialogs[0].options.onApply()).toBeTruthy();
    });
  };
  const getGermanTitles = (creator: CreatorTester): string => [creator.survey.locTitle, creator.survey.getQuestionByName("q1").locTitle]
    .map(locStr => locStr.getLocaleText("de") || "").join("|");

  modes.forEach(mode => {
    describe(mode, () => {
      test("the toolbar starts with Undo and Redo, then the tab's actions", () => {
        const creator = createCreator(mode);
        const ids = creator.toolbar.visibleActions.map(a => a.id);
        expect(ids.slice(0, 3)).toEqual(["action-undo", "action-redo", "svc-translation-filter-page"]);
        expect(ids.filter(id => id.indexOf("action-") === 0)).toEqual(["action-undo", "action-redo"]);
      });
      test("delete a language, the toolbar's Undo brings it back and Redo deletes it again", () => {
        const creator = createCreator(mode);
        const languages = getLanguages(creator, mode);
        expect(languages.indexOf("de")).toBeGreaterThan(-1);
        deleteGerman(creator, mode);
        expect(getGermanTitles(creator)).toBe("|");
        clickUndo(creator);
        expect(getGermanTitles(creator), "undo").toBe("Survey de|q1 de");
        expect(getLanguages(creator, mode), "undo: the language is listed").toEqual(languages);
        clickRedo(creator);
        expect(getGermanTitles(creator), "redo").toBe("|");
      });
      test("delete a language, Ctrl+Z brings it back and Ctrl+Y deletes it again", () => {
        const creator = createCreator(mode);
        const languages = getLanguages(creator, mode);
        deleteGerman(creator, mode);
        pressKey(creator, 90);
        expect(getGermanTitles(creator), "Ctrl+Z").toBe("Survey de|q1 de");
        expect(getLanguages(creator, mode), "Ctrl+Z: the language is listed").toEqual(languages);
        pressKey(creator, 89);
        expect(getGermanTitles(creator), "Ctrl+Y").toBe("|");
      });
      test("edit a translation, the toolbar's Undo shows the old text in the tab", () => {
        const creator = createCreator(mode);
        const q1 = creator.survey.getQuestionByName("q1");
        if (isSideBySideForm(mode)) {
          const target = getSideBySideModel(creator).targetSurvey.getQuestionByName("q1");
          target.locTitle.text = "q1 de edited";
          expect(q1.locTitle.getLocaleText("de")).toBe("q1 de edited");
          clickUndo(creator);
          expect(q1.locTitle.getLocaleText("de")).toBe("q1 de");
          expect(getSideBySideModel(creator).targetSurvey.getQuestionByName("q1").locTitle.getLocaleText("de")).toBe("q1 de");
          return;
        }
        const matrix = findStringMatrix(getTranslationModel(creator), q1.locTitle);
        const getCell = (): any => mode === "multipleLanguages" ? getLocaleCell(matrix, "de") : getTargetCell(matrix);
        getCell().value = "q1 de edited";
        expect(q1.locTitle.getLocaleText("de")).toBe("q1 de edited");
        clickUndo(creator);
        expect(q1.locTitle.getLocaleText("de")).toBe("q1 de");
        expect(getCell().value).toBe("q1 de");
      });
      test("a question added and a question deleted in the Designer: an undo in the tab updates its rows", () => {
        const creator = createCreator(mode);
        creator.activeTab = "designer";
        creator.survey.pages[0].addNewQuestion("text", "q2");
        creator.activeTab = "translation";
        expect(hasQuestionRows(creator, mode, "q2")).toBeTruthy();
        clickUndo(creator);
        expect(creator.survey.getQuestionByName("q2")).toBeFalsy();
        expect(hasQuestionRows(creator, mode, "q2"), "undo of an added question").toBeFalsy();
        clickRedo(creator);
        expect(hasQuestionRows(creator, mode, "q2"), "redo of an added question").toBeTruthy();
        creator.activeTab = "designer";
        creator.deleteElement(creator.survey.getQuestionByName("q1"));
        creator.activeTab = "translation";
        expect(hasQuestionRows(creator, mode, "q1")).toBeFalsy();
        clickUndo(creator);
        expect(hasQuestionRows(creator, mode, "q1"), "undo of a deleted question").toBeTruthy();
      });
      test("the buttons are enabled by the shared undo stack", () => {
        const creator = createCreator(mode);
        const state = (): string => getAction(creator, "action-undo").enabled + "|" + getAction(creator, "action-redo").enabled;
        expect(state(), "a new survey").toBe("false|false");
        creator.activeTab = "designer";
        creator.survey.title = "Survey edited";
        creator.activeTab = "translation";
        expect(state(), "a change in the Designer").toBe("true|false");
        deleteGerman(creator, mode);
        expect(state(), "a change in the tab").toBe("true|false");
        clickUndo(creator);
        expect(state(), "one undo").toBe("true|true");
        clickUndo(creator);
        expect(state(), "two undos").toBe("false|true");
      });
      test("an undo that removes the selected element: the survey is selected without focus, the sidebar stays on the languages", () => {
        const creator = createCreator(mode);
        creator.activeTab = "designer";
        const q2 = creator.survey.pages[0].addNewQuestion("text", "q2");
        creator.selectElement(q2, "title");
        const propertyGrid: any = creator["designerPropertyGrid"];
        propertyGrid.currentlySelectedProperty = "title";
        creator.activeTab = "translation";
        const sidebarPage = creator.sidebar.activePage;
        const focusLog: Array<string> = [];
        const selectProperty = propertyGrid.selectProperty;
        propertyGrid.selectProperty = function (name: string, focus: boolean) {
          focusLog.push(name + ":" + focus);
          return selectProperty.call(this, name, focus);
        };
        clickUndo(creator);
        expect(creator.selectedElement).toBe(creator.survey);
        expect(creator.sidebar.activePage).toBe(sidebarPage);
        // The property grid of the Designer is asked to select the property without focusing its editor
        expect(focusLog).toEqual(["title:false"]);
      });
    });
  });
});
