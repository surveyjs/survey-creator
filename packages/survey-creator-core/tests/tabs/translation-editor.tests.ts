import { Action, QuestionMatrixDropdownModel, SurveyModel } from "survey-core";
import {
  Translation, TranslationEditor, TranslationItem, createExportCSVAction, createImportCSVAction
} from "../../src/components/tabs/translation";
import "survey-core/survey.i18n";
import { EmptySurveyCreatorOptions } from "../../src/creator-settings";
import { CreatorTester } from "../creator-tester";
import { TabTranslationPlugin } from "../../src/components/tabs/translation-plugin";
import { SurveyElementActionContainer } from "../../src/components/action-container-view-model";
import { parse } from "papaparse";
import { getLocaleCell, getLocaleColumnNames, getLocaleColumnTitles, getLocaleColumns, getStringMatrices } from "./translation-table-helper";

test("create locales question for edit translation", () => {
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
            choices: [{ value: "item1", text: { fr: "Item 1 fr" } }, "item2", "item3"]
          }
        ]
      }
    ]
  });
  const editor = new Translation(survey).createTranslationEditor("fr");
  const translation = editor.translation;
  expect(translation.isEditMode).toBeTruthy();
  expect(translation.locales).toHaveLength(2);
  expect(translation.locales[1]).toBe("fr");
  const root = translation.root;
  expect(root.groups).toHaveLength(1);
  expect(root.items).toHaveLength(1);
  const pagePropsGroup = root.groups[0];
  expect(pagePropsGroup.groups).toHaveLength(1);
  expect(pagePropsGroup.items).toHaveLength(1);
  const qGroup = pagePropsGroup.groups[0];
  expect(qGroup.groups).toHaveLength(1);
  expect(qGroup.items).toHaveLength(1);
  const itemsGroup = qGroup.groups[0];
  expect(itemsGroup.groups).toHaveLength(0);
  expect(itemsGroup.items).toHaveLength(2);
});
test("Auto-translate into the default locale: default locale is not in the 'Translate from' dropdown, issue#7815", () => {
  const survey = new SurveyModel({
    locale: "de",
    title: {
      de: "Beispielumfrage"
    },
    elements: [
      {
        type: "boolean",
        name: "question1",
        title: {
          de: "Magst du Fußball?" // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code
        }
      },
      {
        type: "boolean",
        name: "question2",
        title: {
          de: "Siehst du gern Sport im Fernsehen?"
        }
      }
    ]
  });
  const options = new EmptySurveyCreatorOptions();
  options.machineTranslationValue = true;
  let fromLocaleUsed = "";
  let toLocaleUsed: string = undefined;
  options.doMachineTranslation = (fromLocale, toLocale, strings, callback) => {
    fromLocaleUsed = fromLocale;
    toLocaleUsed = toLocale;
    callback(strings.map((str) => "en: " + str));
  };

  // The translation target is the default locale.
  const editor = new Translation(survey, options).createTranslationEditor("");
  expect(editor.fromLocales).toStrictEqual(["de"]);

  // The default locale is the target, so it is not shown in the "Translate from" dropdown; only "de" is available.
  const fromAction = editor.translation.stringsSurvey.navigationBar.getActionById("svc-translation-fromlocale");
  const dropdownIds = fromAction.popupModel.contentComponentData.model.actions.map((a) => a.id);
  expect(dropdownIds).not.toContain(null); // the default locale (id === null) is not present
  expect(dropdownIds).toStrictEqual(["de"]);

  // Auto-translate from "de" into the default locale.
  editor.setFromLocale("de");
  editor.doMachineTranslation();
  expect(fromLocaleUsed).toBe("de");
  expect(toLocaleUsed).toBe("en");

  // The translated strings are displayed in the editor matrices (default locale column) before applying.
  const translatedInMatrix: Array<any> = [];
  editor.translation.stringsSurvey.getAllQuestions().forEach((q) => {
    const matrix = <QuestionMatrixDropdownModel>q;
    const targetColumn = matrix.columns[matrix.columns.length - 1];
    expect(targetColumn.name).toBe("default");
    matrix.visibleRows.forEach((row) => translatedInMatrix.push(row.cells[matrix.columns.length - 1].question.value));
  });
  expect(translatedInMatrix).toContain("en: Magst du Fußball?"); // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code
  expect(translatedInMatrix).toContain("en: Siehst du gern Sport im Fernsehen?");

  editor.apply();

  expect(survey.getQuestionByName("question1").locTitle.getLocaleText("")).toBe("en: Magst du Fußball?"); // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code
  expect(survey.getQuestionByName("question2").locTitle.getLocaleText("")).toBe("en: Siehst du gern Sport im Fernsehen?");
});
test("Auto-translate window shows Source column immediately without the Default column, issue#7815", () => {
  const survey = new SurveyModel({
    elements: [
      {
        type: "text",
        name: "q1",
        title: { default: "title en", de: "title de" }
      }
    ]
  });
  const editor = new Translation(survey).createTranslationEditor("fr");
  const matrix = <QuestionMatrixDropdownModel>editor.translation.stringsSurvey.getAllQuestions()[0];

  // The default locale is not shown as a separate column; the Source column (default locale) is shown
  // immediately, read-only: an html cell.
  expect(getLocaleColumnNames(matrix)).toEqual(["default", "fr"]);
  expect(getLocaleColumns(matrix)[0].cellType).toBe("html");
  expect(getLocaleColumns(matrix)[1].cellType).toBe("default");
  expect(getLocaleColumnTitles(matrix)).toEqual(["Source: Default (English)", "Target: Français"]); // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code

  // Changing the "translate from" locale updates the Source column instead of adding a Default column.
  editor.setFromLocale("de");
  expect(getLocaleColumnNames(matrix)).toEqual(["de", "fr"]);
  expect(getLocaleColumns(matrix)[0].cellType).toBe("html");
  expect(getLocaleColumnTitles(matrix)).toEqual(["Source: Deutsch", "Target: Français"]); // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code
});
test("Auto-translate dialog persists the selected Translate from locale", () => {
  const survey = new SurveyModel({
    elements: [
      {
        type: "text",
        name: "q1",
        title: { default: "title en", de: "title de", fr: "title fr" }
      }
    ]
  });
  const options = new EmptySurveyCreatorOptions();
  const translation = new Translation(survey, options);
  let persisted: string | undefined;
  translation.getMachineTranslationFromLocale = () => persisted;
  translation.setMachineTranslationFromLocale = (locale) => { persisted = locale; };

  let editor = translation.createTranslationEditor("es");
  expect(editor.translation.stringsSurvey.navigationBar.getActionById("svc-translation-fromlocale").title).toBe("Default (English)");
  editor.setFromLocale("de");

  editor = translation.createTranslationEditor("es");
  let matrix = <QuestionMatrixDropdownModel>editor.translation.stringsSurvey.getAllQuestions()[0];
  expect(getLocaleColumnNames(matrix)[0]).toBe("de");
  expect(editor.translation.stringsSurvey.navigationBar.getActionById("svc-translation-fromlocale").title).toBe("Deutsch");
  expect(persisted).toBe("de");
});
test("Auto-translate dialog ignores persisted Translate from locale if it is no longer available", () => {
  const survey = new SurveyModel({
    elements: [
      {
        type: "text",
        name: "q1",
        title: { default: "title en", de: "title de" }
      }
    ]
  });
  const options = new EmptySurveyCreatorOptions();
  const translation = new Translation(survey, options);
  translation.getMachineTranslationFromLocale = () => "fr";
  const editor = translation.createTranslationEditor("es");
  const matrix = <QuestionMatrixDropdownModel>editor.translation.stringsSurvey.getAllQuestions()[0];
  expect(getLocaleColumnNames(matrix)[0]).toBe("default");
});
test("Auto-translate dialog ignores persisted Translate from locale if it matches the target locale", () => {
  const survey = new SurveyModel({
    elements: [
      {
        type: "text",
        name: "q1",
        title: { default: "title en", es: "title es" }
      }
    ]
  });
  const options = new EmptySurveyCreatorOptions();
  const translation = new Translation(survey, options);
  translation.getMachineTranslationFromLocale = () => "de";
  const editor = translation.createTranslationEditor("de");
  const matrix = <QuestionMatrixDropdownModel>editor.translation.stringsSurvey.getAllQuestions()[0];
  expect(getLocaleColumnNames(matrix)[0]).toBe("default");
});
test("Auto-translate dialog persists Translate from locale on translation plugin", () => {
  const creator = new CreatorTester();
  creator.onMachineTranslate.add(() => { });
  creator.JSON = {
    elements: [
      {
        type: "text",
        name: "q1",
        title: { default: "title en", de: "title de", fr: "title fr" }
      }
    ]
  };
  const tabTranslation = new TabTranslationPlugin(creator);
  tabTranslation.activate();
  let editor = tabTranslation.model.createTranslationEditor("es");
  editor.setFromLocale("de");
  expect(tabTranslation.machineTranslationFromLocale).toBe("de");

  tabTranslation.deactivate();
  tabTranslation.activate();
  editor = tabTranslation.model.createTranslationEditor("es");
  const matrix = <QuestionMatrixDropdownModel>editor.translation.stringsSurvey.getAllQuestions()[0];
  expect(getLocaleColumnNames(matrix)[0]).toBe("de");
  expect(tabTranslation.machineTranslationFromLocale).toBe("de");
});
test("onTranslationStringVisibility for editor, Bug#7094", () => {
  const creator = new CreatorTester();
  creator.JSON = {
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
  const translation = tabTranslation.model.createTranslationEditor("fr").translation;

  expect(translation.root.items).toHaveLength(2);
  expect(translation.root.groups).toHaveLength(2);
  expect(translation.root.groups[0].name).toEqual("page1");
  expect(translation.root.groups[0].items).toHaveLength(1);
  expect(translation.root.groups[0].items[0].name).toEqual("title");
  expect(translation.root.groups[1].name).toEqual("page2");
});
test("Apply changes on apply only", () => {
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
      }
    ]
  });
  const question1 = survey.getQuestionByName("question1");
  const editor = new Translation(survey).createTranslationEditor("fr");
  const translation = editor.translation;
  const pagePropsGroup = translation.root.groups[0];
  const qGroup = pagePropsGroup.groups[0];
  expect(qGroup.groups).toHaveLength(0);
  expect(qGroup.items).toHaveLength(1);
  const item = <TranslationItem>qGroup.items[0];
  item.values("fr").text = "Title fr";
  expect(question1.locTitle.getLocaleText("fr")).toBeFalsy();
  editor.apply();
  expect(question1.locTitle.getLocaleText("fr")).toBe("Title fr");
});
test("Default locale column should be read-only", () => {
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
      }
    ]
  });
  const editor = new Translation(survey).createTranslationEditor("fr");
  const translation = editor.translation;
  const matrix = <QuestionMatrixDropdownModel>translation.stringsSurvey.getAllQuestions()[0];
  expect(getLocaleColumns(matrix)).toHaveLength(2);
  // The read-only Source column is an html cell: plain text, not focusable.
  expect(getLocaleColumns(matrix)[0].cellType).toBe("html");
  expect(getLocaleColumns(matrix)[1].cellType).toBe("default");
});
test("Update data in original translation", () => {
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
      }
    ]
  });
  const originalTranslation = new Translation(survey, undefined, true);
  originalTranslation.addLocale("fr");
  originalTranslation.reset();
  let pagePropsGroup2 = originalTranslation.root.groups[0];
  let item2 = <TranslationItem>pagePropsGroup2.groups[0].items[0];
  expect(item2.values("fr").text).toBeFalsy();

  const editor = originalTranslation.createTranslationEditor("fr");
  const translation = editor.translation;
  let pagePropsGroup = translation.root.groups[0];
  let item = <TranslationItem>pagePropsGroup.groups[0].items[0];
  item.values("fr").text = "Title fr";
  editor.apply();

  pagePropsGroup2 = originalTranslation.root.groups[0];
  item2 = <TranslationItem>pagePropsGroup2.groups[0].items[0];
  expect(item2.values("fr").text).toBe("Title fr");
});
test("Call do machine translation", () => {
  const survey = new SurveyModel({
    pages: [
      {
        name: "page1",
        elements: [
          {
            type: "text",
            name: "q1",
            description: "desc"
          }
        ]
      }
    ]
  });
  const q1 = survey.getQuestionByName("q1");
  const options = new EmptySurveyCreatorOptions();
  options.machineTranslationValue = true;
  let func_fromLocale: string = "";
  let func_toLocale: string = "";
  let func_strings: Array<string> = [];
  let func_res = false;
  let func_translated: Array<string>;
  options.doMachineTranslation = (fromLocale: string, toLocale: string, strings: Array<string>, callback: (translated: Array<string>) => void): void => {
    func_fromLocale = fromLocale;
    func_toLocale = toLocale;
    func_strings = strings;
    callback(func_res ? func_translated : []);
  };
  let editor = new Translation(survey, options).createTranslationEditor("fr");
  editor.doMachineTranslation();
  expect(func_fromLocale).toBe("en");
  expect(func_toLocale).toBe("fr");
  expect(func_strings).toHaveLength(2);
  expect(func_strings[0]).toBe("q1");
  expect(func_strings[1]).toBe("desc");
  editor.apply();
  expect(q1.locTitle.getLocaleText("fr")).toBeFalsy();
  editor = new Translation(survey, options).createTranslationEditor("fr");
  func_res = true;
  func_translated = ["Title fr", "desc fr"];
  editor.doMachineTranslation();
  expect(q1.locTitle.getLocaleText("fr")).toBeFalsy();
  const matrix = <QuestionMatrixDropdownModel>editor.translation.stringsSurvey.getAllQuestions()[0];
  expect(getLocaleCell(matrix, "fr").value).toBe("Title fr");
  editor.apply();
  expect(q1.locTitle.getLocaleText("fr")).toBe("Title fr");
});
test("Implement machine translation for Creator", () => {
  const creator = new CreatorTester();
  creator.JSON = {
    pages: [
      {
        name: "page1",
        elements: [
          {
            type: "text",
            name: "q1",
            description: "desc"
          }
        ]
      }
    ]
  };
  expect(creator.getHasMachineTranslation()).toBeFalsy();
  const tabTranslation = new TabTranslationPlugin(creator);
  tabTranslation.activate();
  let editor = tabTranslation.model.createTranslationEditor("fr");
  let actions = editor.translation.stringsSurvey.navigationBar.actions;
  expect(actions).toHaveLength(3);
  expect(actions[0].id).toBe("svc-translation-fromlocale");
  expect(actions[0].enabled).toBeFalsy();
  expect(actions[1].id).toBe("svc-translation-import");
  creator.onMachineTranslate.add((sender, options) => {
    options.callback(["Title fr", "Desc fr"]);
  });
  expect(creator.getHasMachineTranslation()).toBeTruthy();
  editor = tabTranslation.model.createTranslationEditor("fr");
  actions = editor.translation.stringsSurvey.navigationBar.actions;
  expect(actions).toHaveLength(4);
  expect(actions[0].id).toBe("svc-translation-fromlocale");
  expect(actions[0].enabled).toBeFalsy();
  expect(actions[1].id).toBe("svc-translation-machine");
  actions[1].action();
  editor.apply();
  const q1 = creator.survey.getQuestionByName("q1");
  expect(q1.locTitle.getLocaleText("fr")).toBe("Title fr");
  expect(q1.locDescription.getLocaleText("fr")).toBe("Desc fr");
});
test("Machine-translation dialog: the CSV items keep their ids, texts and icons; the v3.3.0 factories still build them", () => {
  const creator = new CreatorTester();
  creator.JSON = { pages: [{ name: "page1", elements: [{ type: "text", name: "q1", description: "desc" }] }] };
  const tabTranslation = new TabTranslationPlugin(creator);
  tabTranslation.activate();
  const editor = tabTranslation.model.createTranslationEditor("fr");
  const describe = (action: Action): any => ({
    id: action.id, iconName: action.iconName, iconSize: action.iconSize, title: action.title, tooltip: action.tooltip,
    mode: action.mode, component: action.component, needSeparator: !!action.needSeparator, appearance: action.appearance
  });
  const importItem = {
    id: "svc-translation-import", iconName: "icon-load", iconSize: "auto", title: "Import from CSV", tooltip: "Import from CSV",
    mode: "large", component: "sv-action-bar-item", needSeparator: false, appearance: {}
  };
  const exportItem = {
    id: "svc-translation-export", iconName: "icon-download", iconSize: "auto", title: "Export to CSV", tooltip: "Export to CSV",
    mode: "large", component: "sv-action-bar-item", needSeparator: false, appearance: {}
  };
  const bar = editor.translation.stringsSurvey.navigationBar;
  expect(describe(bar.getActionById("svc-translation-import"))).toEqual(importItem);
  expect(describe(bar.getActionById("svc-translation-export"))).toEqual(exportItem);
  expect(bar.getActionById("svc-translation-import").css).toBe("svc-action-bar-item--right");
  expect(bar.getActionById("svc-translation-export").css).toBe("svc-action-bar-item--right");

  let calls = 0;
  const callback = (): void => { calls++; };
  expect(describe(createImportCSVAction(callback, false, true))).toEqual(importItem);
  expect(describe(createExportCSVAction(callback, true))).toEqual(exportItem);
  // isInEditor defaults to false: the "small" mode of the former toolbar.
  expect(describe(createImportCSVAction(callback, true))).toEqual({ ...importItem, mode: "small", needSeparator: true });
  expect(describe(createExportCSVAction(callback))).toEqual({ ...exportItem, mode: "small" });
  // The constructor data keeps them too: an adaptive bar shows a copy built from it (Action.innerItem)
  // in its "more" menu.
  expect(describe(new Action(createImportCSVAction(callback, true)))).toEqual({ ...importItem, mode: "small", needSeparator: true });
  expect(describe(new Action(createExportCSVAction(callback)))).toEqual({ ...exportItem, mode: "small" });
  createImportCSVAction(callback, false).action();
  createExportCSVAction(callback).action();
  expect(calls).toBe(2);
});
test("Modify machine translation before apply, Bug#7340", () => {
  const creator = new CreatorTester();
  creator.JSON = {
    pages: [
      {
        name: "page1",
        elements: [
          {
            type: "text",
            name: "q1",
            description: "desc"
          }
        ]
      }
    ]
  };
  creator.onMachineTranslate.add((sender, options) => {
    options.callback(["Title fr", "Desc fr"]);
  });
  const tabTranslation = new TabTranslationPlugin(creator);
  tabTranslation.activate();
  const editor = tabTranslation.model.createTranslationEditor("fr");
  const actions = editor.translation.stringsSurvey.navigationBar.actions;
  const machineTranslationAction = actions.find(a => a.id === "svc-translation-machine");
  machineTranslationAction?.action();
  const matrix = <QuestionMatrixDropdownModel>editor.translation.stringsSurvey.getAllQuestions()[0];
  const cellQuestion = getLocaleCell(matrix, "fr");
  expect(cellQuestion.value).toBe("Title fr");
  cellQuestion.value = "Modified Title fr";
  editor.apply();
  const q1 = creator.survey.getQuestionByName("q1");
  expect(q1.locTitle.getLocaleText("fr")).toBe("Modified Title fr");
  expect(q1.locDescription.getLocaleText("fr")).toBe("Desc fr");
});
test("Show Edit action only if doMachineTranslation is set", () => {
  const survey = new SurveyModel({
    elements: [
      {
        type: "text",
        name: "q1",
      }
    ]
  });
  let translation = new Translation(survey);
  translation.addLocale("fr");
  let matrix = translation.localesQuestion;
  expect(matrix.visibleRows).toHaveLength(2);
  // The default locale can be moved, so row reordering is enabled and a drag cell is added.
  expect(matrix.allowRowReorder).toBeTruthy();
  let rows = matrix.renderedTable.rows;
  expect(rows).toHaveLength(2 * 2);
  expect(rows[1].cells).toHaveLength(4);
  // The default locale row has no actions when machine translation is off (it can't be removed).
  let cell = rows[1].cells[3];
  expect(cell.isActionsCell).toBeFalsy();
  cell = rows[3].cells[3];
  expect(cell.isActionsCell).toBeTruthy();
  expect(cell.item.value.actions).toHaveLength(1);
  expect(cell.item.value.actions[0].iconName).toBe("icon-delete");

  const options = new EmptySurveyCreatorOptions();
  options.machineTranslationValue = true;
  translation = new Translation(survey, options);
  translation.addLocale("fr");
  matrix = translation.localesQuestion;
  expect(matrix.visibleRows).toHaveLength(2);
  rows = matrix.renderedTable.rows;
  expect(rows).toHaveLength(2 * 2);
  expect(rows[1].cells).toHaveLength(4);
  // The default locale can be auto-translated, so it shows the translate action (but still no remove action).
  cell = rows[1].cells[3];
  expect(cell.isActionsCell).toBeTruthy();
  let defaultActions = cell.item.value.actions;
  expect(defaultActions).toHaveLength(1);
  expect(defaultActions[0].iconName).toBe("icon-language");
  cell = rows[3].cells[3];
  expect(cell.isActionsCell).toBeTruthy();
  const actions = cell.item.value.actions;
  expect(actions).toHaveLength(2);
  expect(actions[0].iconName).toBe("icon-language");
  expect(actions[1].iconName).toBe("icon-delete");
});
test("Machine translation from non default locale - UI", () => {
  const creator = new CreatorTester();
  creator.JSON = {
    pages: [
      {
        name: "page1",
        elements: [
          {
            type: "text",
            name: "q1",
            title: { de: "de: title", fr: "fr: title" },
            description: { de: "de: title" }
          },
          {
            type: "text",
            name: "q2",
            title: { default: "title", es: "es: title" },
            description: { default: "en: title" }
          }
        ]
      }
    ]
  };
  creator.onMachineTranslate.add((sender, options) => {
  });
  const tabTranslation = new TabTranslationPlugin(creator);
  tabTranslation.activate();
  const editor: TranslationEditor = tabTranslation.model.createTranslationEditor("es");
  expect(editor.fromLocales).toHaveLength(2);
  const actions = editor.translation.stringsSurvey.navigationBar.actions;
  expect(actions).toHaveLength(4);
  expect(actions[1].visible).toBeTruthy();

  expect(editor.translation.root.allLocItems).toHaveLength(3);
  expect(editor.translation.getVisibleLocales()).toHaveLength(1);
  let matrix = <QuestionMatrixDropdownModel>editor.translation.stringsSurvey.getAllQuestions()[0];
  // The default locale is not shown as a separate column; the Source column (default locale) is shown immediately.
  // The first row of the page group carries the header.
  expect(matrix.showHeader).toBe(true);
  expect(getLocaleColumnNames(matrix)).toEqual(["default", "es"]);
  expect(getLocaleColumnTitles(matrix)).toEqual(["Source: Default (English)", "Target: Español"]); // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code

  editor.setFromLocale("de");
  expect(editor.translation.getVisibleLocales()).toHaveLength(1);
  matrix = <QuestionMatrixDropdownModel>editor.translation.stringsSurvey.getAllQuestions()[0];
  expect(getLocaleColumnNames(matrix)).toEqual(["de", "es"]);
  expect(getLocaleColumnTitles(matrix)).toEqual(["Source: Deutsch", "Target: Español"]); // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code

  editor.setFromLocale("fr");
  expect(editor.translation.getVisibleLocales()).toHaveLength(1);
  matrix = <QuestionMatrixDropdownModel>editor.translation.stringsSurvey.getAllQuestions()[0];
  expect(getLocaleColumnNames(matrix)).toEqual(["fr", "es"]);
  expect(getLocaleColumnTitles(matrix)).toEqual(["Source: Français", "Target: Español"]); // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code

  editor.setFromLocale("");
  expect(editor.translation.getVisibleLocales()).toHaveLength(1);
  matrix = <QuestionMatrixDropdownModel>editor.translation.stringsSurvey.getAllQuestions()[0];
  expect(getLocaleColumnNames(matrix)).toEqual(["default", "es"]);
});
test("Machine translation from non default locale - onMachineTranslate", () => {
  const creator = new CreatorTester();
  const json = {
    pages: [
      {
        name: "page1",
        elements: [
          {
            type: "text",
            name: "q1",
            title: { de: "de: title", fr: "fr: title" },
            description: { de: "de: desc" }
          },
          {
            type: "text",
            name: "q2",
            title: { default: "title", es: "es: title" },
            description: { default: "en: title" }
          }
        ]
      }
    ]
  };
  let fromLocale = "";
  let fromStrings: any;
  creator.onMachineTranslate.add((sender, options) => {
    const translatedStrings = new Array<string>();
    fromLocale = options.fromLocale;
    fromStrings = options.strings;
    options.strings.forEach(str => { translatedStrings.push(options.toLocale + ": " + str); });
    options.callback(translatedStrings);
  });
  const createEditor = (): TranslationEditor => {
    creator.JSON = json;
    const tabTranslation = new TabTranslationPlugin(creator);
    tabTranslation.activate();
    return tabTranslation.model.createTranslationEditor("es");
  };
  let editor = createEditor();
  editor.doMachineTranslation();
  expect(fromLocale).toBe("en");
  expect(fromStrings).toStrictEqual(["q1", "en: title"]);

  editor = createEditor();
  editor.setFromLocale("fr");
  editor.doMachineTranslation();
  expect(fromLocale).toBe("fr");
  expect(fromStrings).toStrictEqual(["fr: title"]);

  editor = createEditor();
  editor.setFromLocale("de");
  editor.doMachineTranslation();
  expect(fromLocale).toBe("de");
  expect(fromStrings).toStrictEqual(["de: title", "de: desc"]);
});
test("Machine translation and cancel", () => {
  const creator = new CreatorTester();
  const json = {
    pages: [
      {
        name: "page1",
        elements: [
          {
            type: "text",
            name: "q1",
            title: "Title 1",
          }
        ]
      }
    ]
  };
  creator.onMachineTranslate.add((sender, options) => {
    const translatedStrings = new Array<string>();
    options.strings.forEach(str => { translatedStrings.push(options.toLocale + ": " + str); });
    options.callback(translatedStrings);
  });
  creator.JSON = json;
  const q = creator.survey.getQuestionByName("q1");
  const tabTranslation = new TabTranslationPlugin(creator);
  tabTranslation.activate();
  let editor = tabTranslation.model.createTranslationEditor("de");
  editor.doMachineTranslation();
  editor.cancel();
  expect(q.locTitle.getJson()).toStrictEqual("Title 1");
  editor = tabTranslation.model.createTranslationEditor("de");
  editor.doMachineTranslation();
  editor.apply();
  expect(q.locTitle.getJson()).toStrictEqual({
    default: "Title 1",
    de: "de: Title 1"
  });
  editor = tabTranslation.model.createTranslationEditor("fr");
  editor.doMachineTranslation();
  expect(q.locTitle.getJson()).toStrictEqual({
    default: "Title 1",
    de: "de: Title 1"
  });
  editor.cancel();
  expect(q.locTitle.getJson()).toStrictEqual({
    default: "Title 1",
    de: "de: Title 1"
  });
});
test("Modify translation strings survey in a dialog, remove actions", () => {
  const creator = new CreatorTester();
  const json = {
    pages: [
      {
        name: "page1",
        elements: [
          {
            type: "text",
            name: "q1",
            title: "Title 1",
          }
        ]
      }
    ]
  };
  creator.onMachineTranslate.add((sender, options) => { });
  creator.onSurveyInstanceCreated.add((sender, options) => {
    if (options.area === "translation-tab:table-popup-editor") {
      const actions = options.survey.navigationBar.actions;
      actions.splice(actions.length - 3, 3);
    }
  });
  creator.JSON = json;
  const tabTranslation = new TabTranslationPlugin(creator);
  tabTranslation.activate();
  const editor = tabTranslation.model.createTranslationEditor("de");
  const actions = editor.translation.stringsSurvey.navigationBar.actions;
  expect(actions).toHaveLength(1);
});

test("Check navigation bar in translation dialog", () => {
  let creator = new CreatorTester();
  let json: any = {
    pages: [
      {
        name: "page1",
        elements: [
          {
            type: "text",
            name: "q1",
            title: "Title 1",
          }
        ]
      }
    ]
  };
  creator.onMachineTranslate.add((sender, options) => { });
  creator.JSON = json;
  let tabTranslation = new TabTranslationPlugin(creator);
  tabTranslation.activate();
  let editor = tabTranslation.model.createTranslationEditor("de");
  let stringsSurvey = editor.translation.stringsSurvey;
  let navigationBar = stringsSurvey.navigationBar;
  expect(navigationBar).toBeInstanceOf(SurveyElementActionContainer);
  let fromLocaleAction = navigationBar.getActionById("svc-translation-fromlocale");
  expect(fromLocaleAction.location).toBe("start");
  expect(fromLocaleAction.component).toBe("svc-translate-from-action");
  expect(fromLocaleAction.data.additionalTitle).toBe("Translate from: ");
  expect(fromLocaleAction.data.additionalTitleCss).toBe("st-translation-machine-from__title");
  expect(fromLocaleAction.data.containerCss).toBe("st-translation-machine-from__container st-translation-machine-from__container--disabled");

  creator = new CreatorTester();
  json = {
    pages: [
      {
        name: "page1",
        elements: [
          {
            type: "text",
            name: "q1",
            title: { default: "title", es: "es: title" },
          }
        ]
      }
    ]
  };
  creator.onMachineTranslate.add((sender, options) => { });
  creator.JSON = json;
  tabTranslation = new TabTranslationPlugin(creator);
  tabTranslation.activate();
  editor = tabTranslation.model.createTranslationEditor("de");
  expect(editor.translation.stringsSurvey.navigationBar.getActionById("svc-translation-fromlocale").data.containerCss).toBe("st-translation-machine-from__container");
});
test("Do not swap languages in the property grid on auto-translation, Bug#6548", () => {
  const creator = new CreatorTester();
  creator.JSON = {
    pages: [
      {
        name: "page1",
        elements: [
          {
            type: "text",
            name: "q1",
            description: "desc"
          }
        ]
      }
    ]
  };
  creator.onMachineTranslate.add((sender, options) => {
    const translatedStrings = new Array<string>();
    options.strings.forEach(str => { translatedStrings.push(options.toLocale + ": " + str); });
    options.callback(translatedStrings);
  });
  const tabTranslation = new TabTranslationPlugin(creator);
  tabTranslation.activate();
  const translation = tabTranslation.model;
  translation.addLocale("fr");
  translation.addLocale("de");
  const question = translation.settingsSurvey.getQuestionByName("locales");
  expect(question.value).toHaveLength(3);
  expect(question.value[1]["name"]).toBe("fr");
  expect(question.value[2]["name"]).toBe("de");
  const editor = translation.createTranslationEditor("de");
  editor.doMachineTranslation();
  editor.apply();
  expect(question.value).toHaveLength(3);
  expect(question.value[1]["name"]).toBe("fr");
  expect(question.value[2]["name"]).toBe("de");
});
test("Machine translation, editor & export, Bug#7059", () => {
  const creator = new CreatorTester();
  creator.JSON = {
    pages: [
      {
        name: "page1",
        elements: [
          {
            type: "text",
            name: "q1",
            description: "desc"
          }
        ]
      }
    ]
  };
  expect(creator.getHasMachineTranslation()).toBeFalsy();
  creator.onMachineTranslate.add((sender, options) => {
    options.callback(["Title fr", "Desc fr"]);
  });
  const tabTranslation = new TabTranslationPlugin(creator);
  tabTranslation.activate();
  const translation = tabTranslation.model;
  const editor = translation.createTranslationEditor("fr");
  const actions = editor.translation.stringsSurvey.navigationBar.actions;
  expect(actions).toHaveLength(4);
  expect(actions[3].id).toBe("svc-translation-export");
  expect(actions[1].id).toBe("svc-translation-machine");
  actions[1].action();
  let exported = new Array<any>();
  parse(editor.translation.exportToCSV(), {
    complete: function (results, file) {
      exported = results.data;
    }
  });

  expect(exported).toHaveLength(3);
  expect(exported[0]).toEqual(["description ↓ - language →", "default", "fr"]); // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code
  expect(exported[1]).toEqual([
    "survey.page1.q1.title",
    "q1",
    "Title fr"
  ]);
  expect(exported[2]).toEqual([
    "survey.page1.q1.description",
    "desc",
    "Desc fr"
  ]);
  editor.cancel();
  parse(translation.exportToCSV(), {
    complete: function (results, file) {
      exported = results.data;
    }
  });

  expect(exported).toHaveLength(3);
  expect(exported[0]).toEqual(["description ↓ - language →", "default"]); // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code
  expect(exported[1]).toEqual([
    "survey.page1.q1.title",
    "q1"
  ]);
  expect(exported[2]).toEqual([
    "survey.page1.q1.description",
    "desc"
  ]);
});