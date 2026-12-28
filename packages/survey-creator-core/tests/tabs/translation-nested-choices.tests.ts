import { ChoiceItem, PanelModel, QuestionCheckboxModel, QuestionRadiogroupModel, SurveyModel } from "survey-core";
import { Translation, TranslationGroup, TranslationItem } from "../../src/components/tabs/translation";
import { getTranslationElementByKey, getTranslationElementKey } from "../../src/components/tabs/translation-tree-walk";
import { CreatorTester } from "../creator-tester";
import {
  createMultipleLanguagesCreator, createSideBySideFormCreator, createSideBySideGridCreator, findStringMatrix, getMultipleLanguagesModel,
  getProgressText, getSettingsAction, getSideBySideModel, getTargetCell, withFakeDialog
} from "./translation-test-kit";
import { parse } from "papaparse";
import "survey-core/survey.i18n";

// Issue #8269: the strings of the questions and panels nested in choices (choices[].elements).
const nestedJSON = {
  locale: "de",
  elements: [
    {
      type: "radiogroup",
      name: "q1",
      title: { default: "Q1 title", de: "Q1 Titel" },
      choices: [
        {
          value: "a",
          text: { default: "Choice A", de: "Wahl A" },
          elements: [
            { type: "text", name: "nestedQ", title: "Nested question" },
            {
              type: "panel",
              name: "nestedPanel",
              title: "Nested panel",
              elements: [
                { type: "comment", name: "deepQ", title: "Deep question", description: "Deep desc" }
              ]
            }
          ]
        },
        { value: "b", text: "Choice B" }
      ]
    }
  ]
};
// Choices without elements only: nothing may create a choice panel.
const flatJSON = {
  locale: "de",
  elements: [
    { type: "radiogroup", name: "q1", title: "Q1 title", choices: [{ value: "a", text: "Choice A" }, "b"] },
    { type: "checkbox", name: "q2", title: "Q2 title", choices: ["c", { value: "d", text: "Choice D" }] }
  ]
};
// A select question inside a choice panel, with a choice that has elements of its own.
const recursiveJSON = {
  locale: "de",
  elements: [
    {
      type: "radiogroup", name: "q1", title: "Q1 title",
      choices: [
        {
          value: "a", text: "Choice A",
          elements: [{
            type: "checkbox", name: "innerQ", title: "Inner checkbox",
            choices: [{ value: "x", text: "Choice X", elements: [{ type: "text", name: "deepestQ", title: "Deepest question" }] }, "y"]
          }]
        }
      ]
    }
  ]
};

function copyJSON(json: any): any {
  return JSON.parse(JSON.stringify(json));
}
function createSurvey(json: any = nestedJSON): SurveyModel {
  return new SurveyModel(copyJSON(json));
}
function createRoot(survey: SurveyModel): TranslationGroup {
  const translation = new Translation(survey);
  translation.showAllStrings = false;
  translation.reset();
  return translation.root;
}
function getGroup(parent: TranslationGroup, name: string): TranslationGroup {
  return parent.groups.filter(group => group.name === name)[0];
}
function getQ1Group(root: TranslationGroup): TranslationGroup {
  return getGroup(getGroup(root, "page1"), "q1");
}
// The four strings of the nested elements, in the tree order.
function getNestedLocStrings(survey: SurveyModel): Array<any> {
  const deepQ = survey.getQuestionByName("deepQ");
  return [
    survey.getQuestionByName("nestedQ").locTitle,
    getNestedPanel(survey).locTitle,
    deepQ.locTitle,
    deepQ.locDescription
  ];
}
function getNestedPanel(survey: SurveyModel): PanelModel {
  return survey.getPanelByName("nestedPanel");
}
function getChoices(survey: SurveyModel, name: string): Array<ChoiceItem> {
  return (<QuestionRadiogroupModel>survey.getQuestionByName(name)).choices;
}
function expectNoChoicePanels(survey: SurveyModel): void {
  ["q1", "q2"].forEach(name => getChoices(survey, name).forEach((choice: ChoiceItem) => {
    // isPanelCreated, not panel: the panel getter creates the panel this checks is never created.
    expect(choice.isPanelCreated, name + "." + choice.value).toBe(false);
  }));
}
function parseCSV(csv: string): Array<Array<string>> {
  let res: Array<Array<string>>;
  parse(csv, { complete: (results: any) => { res = results.data; } });
  return res;
}
function translateNested(survey: SurveyModel, prefix: string = "de: "): void {
  getNestedLocStrings(survey).forEach(locStr => locStr.setLocaleText("de", prefix + locStr.getLocaleText("")));
}

test("tree: the elements of a choice panel are groups of the select question, after its choices", () => {
  const survey = createSurvey();
  const q1Group = getQ1Group(createRoot(survey));
  // D1: the choices first, then the elements of choice "a", element by element. The internal choice
  // panel has no group of its own.
  expect(q1Group.groups.map(group => group.name)).toEqual(["choices", "nestedQ", "nestedPanel"]);
  const nestedPanelGroup = getGroup(q1Group, "nestedPanel");
  expect(nestedPanelGroup.locItems.map(item => item.name)).toEqual(["title"]);
  expect(nestedPanelGroup.groups.map(group => group.name)).toEqual(["deepQ"]);
  expect(getGroup(nestedPanelGroup, "deepQ").locItems.map(item => item.name)).toEqual(["title", "description"]);
  expect(getGroup(q1Group, "nestedQ").obj).toBe(survey.getQuestionByName("nestedQ"));
  expect(q1Group.allLocItems.map(item => item.locString)).toEqual(
    [survey.getQuestionByName("q1").locTitle, getChoices(survey, "q1")[0].locText, getChoices(survey, "q1")[1].locText].concat(getNestedLocStrings(survey)));
});

test("multiple languages table lists the nested strings under q1, after its choices", () => {
  const creator = createMultipleLanguagesCreator(nestedJSON);
  const model = getMultipleLanguagesModel(creator);
  const survey = creator.survey;
  const q1 = survey.getQuestionByName("q1");
  const strings = [q1.locTitle, getChoices(survey, "q1")[0].locText, getChoices(survey, "q1")[1].locText].concat(getNestedLocStrings(survey));
  const matrices = strings.map(locStr => findStringMatrix(model, locStr));
  matrices.forEach((matrix, index) => expect(matrix, "string #" + index).toBeTruthy());
  const allMatrices = model.stringsSurvey.getAllQuestions();
  const positions = matrices.map(matrix => allMatrices.indexOf(matrix));
  expect(positions).toEqual([].concat(positions).sort((a, b) => a - b));
});

test("CSV: the nested strings are exported under the dotted path of the D1 groups and imported back", () => {
  const survey = createSurvey();
  const translation = new Translation(survey);
  const rows = parseCSV(translation.exportToCSV());
  const keys = rows.map(row => row[0]);
  expect(keys).toEqual(expect.arrayContaining([
    "survey.page1.q1.title", "survey.page1.q1.choices.a", "survey.page1.q1.choices.b",
    "survey.page1.q1.nestedQ.title", "survey.page1.q1.nestedPanel.title",
    "survey.page1.q1.nestedPanel.deepQ.title", "survey.page1.q1.nestedPanel.deepQ.description"
  ]));
  expect(keys.indexOf("survey.page1.q1.nestedQ.title")).toBeGreaterThan(keys.indexOf("survey.page1.q1.choices.b"));
  expect(rows.filter(row => row[0] === "survey.page1.q1.nestedPanel.deepQ.description")[0][1]).toBe("Deep desc");
  translation.importFromNestedArray([
    ["description ↓ - language →", "default", "de"], // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code
    ["survey.page1.q1.nestedQ.title", "Nested question", "Verschachtelte Frage"],
    ["survey.page1.q1.nestedPanel.title", "Nested panel", "Verschachteltes Panel"],
    ["survey.page1.q1.nestedPanel.deepQ.title", "Deep question", "Tiefe Frage"],
    ["survey.page1.q1.nestedPanel.deepQ.description", "Deep desc", "Tiefe Beschreibung"]
  ]);
  expect(getNestedLocStrings(survey).map(locStr => locStr.getLocaleText("de")))
    .toEqual(["Verschachtelte Frage", "Verschachteltes Panel", "Tiefe Frage", "Tiefe Beschreibung"]);
});

test("progress counts the nested strings: 100% only after they are translated", () => {
  const creator = createSideBySideFormCreator(nestedJSON);
  // q1's title and choice A are translated; choice B and the four nested strings are not.
  expect(getProgressText(creator)).toBe("2 of 7 strings translated");
  getChoices(creator.survey, "q1")[1].locText.setLocaleText("de", "Wahl B");
  expect(getProgressText(creator)).toBe("3 of 7 strings translated");
  translateNested(creator.survey);
  expect(getProgressText(creator)).toBe("7 of 7 strings translated");
});

test("side-by-side grid: the nested strings are editable rows, an edit reaches the survey", () => {
  const creator = createSideBySideGridCreator(nestedJSON);
  const model = getSideBySideModel(creator);
  getNestedLocStrings(creator.survey).forEach((locStr, index) => {
    const matrix = findStringMatrix(model, locStr);
    expect(matrix, "string #" + index).toBeTruthy();
    const cell = getTargetCell(matrix);
    expect(cell.isReadOnly).toBeFalsy();
    cell.value = "de " + index;
    expect(locStr.getLocaleText("de")).toBe("de " + index);
  });
});

test("form view: both panes expand the choice panels that have elements and keep them expanded", () => {
  const creator = createSideBySideFormCreator(nestedJSON);
  const model = getSideBySideModel(creator);
  const expectExpanded = (): void => {
    [model.sourceSurvey, model.targetSurvey].forEach((pane, paneIndex) => {
      const choices = getChoices(pane, "q1");
      expect(choices[0].isPanelShowing, "pane #" + paneIndex + " choice a").toBe(true);
      expect(choices[1].isPanelShowing, "pane #" + paneIndex + " choice b").toBe(false);
      expect(choices[1].isPanelCreated, "pane #" + paneIndex + " choice b panel").toBe(false);
      // The panel is first-rendered: it has the rows of nestedQ and nestedPanel to render.
      expect(choices[0].createdPanel.rows.map(row => row.elements.map(el => el.name)), "pane #" + paneIndex + " rows").toEqual([["nestedQ"], ["nestedPanel"]]);
    });
    // The lazily rendered rows of the choice panels are paired across the panes.
    const sourceRow = getChoices(model.sourceSurvey, "q1")[0].createdPanel.rows[1];
    const targetRow = getChoices(model.targetSurvey, "q1")[0].createdPanel.rows[1];
    sourceRow.isNeedRender = false;
    targetRow.isNeedRender = false;
    sourceRow.isNeedRender = true;
    expect(targetRow.isNeedRender).toBe(true);
  };
  expectExpanded();
  // A value change runs survey-core's updateItemIsPanelShowing.
  model.targetSurvey.setValue("q1", "b");
  model.sourceSurvey.getQuestionByName("q1").value = "b";
  expectExpanded();
  model.targetSurvey.clearValue("q1");
  expectExpanded();
  // A structural change rebuilds the panes.
  const oldTarget = model.targetSurvey;
  creator.survey.pages[0].addNewQuestion("text", "q2");
  expect(model.targetSurvey).not.toBe(oldTarget);
  expectExpanded();
  model.targetLocale = "fr";
  expectExpanded();
  // The designer survey is not changed.
  expect(getChoices(creator.survey, "q1")[0].isPanelShowing).toBe(false);
  expect(getChoices(creator.survey, "q1")[1].isPanelCreated).toBe(false);
});

test("form view: a nested element is translated in place like any other one", () => {
  const creator = createSideBySideFormCreator(copyJSON(Object.assign({}, nestedJSON, {
    elements: [Object.assign({}, nestedJSON.elements[0], {
      choices: [{ value: "a", elements: [{ type: "text", name: "untitledQ" }, { type: "panel", name: "nestedPanel", title: "Nested panel", elements: [{ type: "text", name: "deepQ" }] }] }]
    })]
  })));
  const model = getSideBySideModel(creator);
  const target = model.targetSurvey;
  // An untitled nested question shows its name and hosts the translate action.
  const untitledQ = target.getQuestionByName("untitledQ");
  expect(untitledQ.locTitle.renderedHtml).toBe("untitledQ");
  expect(untitledQ.getTitleActions().filter((action: any) => action.id === "svc-translate-question")).toHaveLength(1);
  // A nested panel gets the title placeholder and the translate action, as a top-level panel does.
  const nestedPanel = <PanelModel>target.getQuestionByName("deepQ").parent;
  expect((<any>nestedPanel.locTitle).placeholder).toBe("pe.panelTitlePlaceholder");
  expect(nestedPanel.getTitleActions().filter((action: any) => action.id === "svc-translate-panel")).toHaveLength(1);
  // An edit in the target pane reaches the survey.
  target.getQuestionByName("untitledQ").locTitle.setLocaleText("de", "Ohne Titel");
  expect(creator.survey.getQuestionByName("untitledQ").locTitle.getLocaleText("de")).toBe("Ohne Titel");
  nestedPanel.locTitle.setLocaleText("de", "Verschachteltes Panel");
  expect(getNestedPanel(creator.survey).locTitle.getLocaleText("de")).toBe("Verschachteltes Panel");
});

test("form view: the translation states and the strings dialogs of nested elements", () => {
  withFakeDialog(() => {
    const creator = createSideBySideFormCreator(nestedJSON);
    const model = getSideBySideModel(creator);
    const target = model.targetSurvey;
    expect(model.getElementTranslationState(target.getQuestionByName("nestedQ"))).toBe("untranslated");
    const panePanel = <PanelModel>target.getQuestionByName("deepQ").parent;
    expect(model.getElementTranslationState(panePanel)).toBe("untranslated");
    // The key of a nested panel resolves back to it, so its state and its dialog survive a rebuild.
    expect(getTranslationElementByKey(creator.survey, getTranslationElementKey(panePanel))).toBe(getNestedPanel(creator.survey));
    model.showPanelStringsDialog(panePanel);
    expect(model.elementStringsModel.element).toBe(getNestedPanel(creator.survey));
    getNestedPanel(creator.survey).locTitle.setLocaleText("de", "Panel de");
    expect(model.elementStringsModel).toBeTruthy();
    expect(model.getElementTranslationState(model.targetSurvey.getQuestionByName("deepQ").parent)).toBe("translated");
    model.hideElementStringsDialog();
    // The question dialog of q1 keeps its whole subtree; the page dialog drops the nested elements.
    model.showQuestionStringsDialog(target.getQuestionByName("q1"));
    const q1Strings = model.elementStringsModel.root.allLocItems.map(item => item.locString);
    getNestedLocStrings(creator.survey).forEach((locStr, index) => expect(q1Strings.indexOf(locStr), "q1 dialog #" + index).toBeGreaterThan(-1));
    model.hideElementStringsDialog();
    model.showPageStringsDialog(target.pages[0]);
    const pageStrings = model.elementStringsModel.root.allLocItems.map(item => item.locString);
    getNestedLocStrings(creator.survey).forEach((locStr, index) => expect(pageStrings.indexOf(locStr), "page dialog #" + index).toBe(-1));
    model.hideElementStringsDialog();
  });
});

test("auto-translate and Clear all reach the nested strings; Clear all is one undo step", () => {
  const calls: Array<Array<string>> = [];
  const creator = createSideBySideFormCreator(nestedJSON, tester => tester.onMachineTranslate.add((_, options) => {
    calls.push([].concat(options.strings));
    options.callback(options.strings.map(str => "de: " + str));
  }));
  const model = getSideBySideModel(creator);
  getSettingsAction(creator, "svc-translation-auto-translate-all").action();
  expect(calls).toHaveLength(1);
  expect(calls[0]).toEqual(expect.arrayContaining(["Nested question", "Nested panel", "Deep question", "Deep desc"]));
  expect(getNestedLocStrings(creator.survey).map(locStr => locStr.getLocaleText("de")))
    .toEqual(["de: Nested question", "de: Nested panel", "de: Deep question", "de: Deep desc"]);
  expect(getProgressText(creator)).toBe("7 of 7 strings translated");
  withFakeDialog(dialogs => {
    model.getSettingsAction("svc-translation-clear-all").action();
    dialogs.forEach(dialog => dialog.options.onApply());
  });
  getNestedLocStrings(creator.survey).forEach(locStr => expect(locStr.getLocaleText("de")).toBeFalsy());
  expect(getProgressText(creator)).toBe("0 of 7 strings translated");
  creator.undo();
  expect(getNestedLocStrings(creator.survey).map(locStr => locStr.getLocaleText("de")))
    .toEqual(["de: Nested question", "de: Nested panel", "de: Deep question", "de: Deep desc"]);
  expect(creator.survey.getQuestionByName("q1").locTitle.getLocaleText("de")).toBe("Q1 Titel");
});

test("machine translation (startMachineTranslationTo) reaches the nested strings", () => {
  const creator = new CreatorTester();
  const calls: Array<Array<string>> = [];
  creator.onMachineTranslate.add((_, options) => {
    calls.push([].concat(options.strings));
    options.callback(options.strings.map(str => "fr: " + str));
  });
  creator.JSON = copyJSON(nestedJSON);
  creator.startMachineTranslationTo(["fr"]);
  expect(calls).toHaveLength(1);
  expect(calls[0]).toEqual(expect.arrayContaining(["Nested question", "Nested panel", "Deep question", "Deep desc"]));
  expect(getNestedLocStrings(creator.survey).map(locStr => locStr.getLocaleText("fr")))
    .toEqual(["fr: Nested question", "fr: Nested panel", "fr: Deep question", "fr: Deep desc"]);
});

test("no choice panel is created by the tree, the counters, the CSV export or the machine translation", () => {
  const survey = createSurvey(flatJSON);
  createRoot(survey);
  new Translation(survey).exportToCSV();
  expectNoChoicePanels(survey);
  const creator = createSideBySideFormCreator(flatJSON, tester => tester.onMachineTranslate.add((_, options) => {
    options.callback(options.strings.map(str => "fr: " + str));
  }));
  expect(getProgressText(creator)).toBe("0 of 6 strings translated");
  getSideBySideModel(creator).exportToCSV();
  creator.startMachineTranslationTo(["fr"]);
  expectNoChoicePanels(creator.survey);
  const model = getSideBySideModel(creator);
  expectNoChoicePanels(model.sourceSurvey);
  expectNoChoicePanels(model.targetSurvey);
});

test("an empty created choice panel adds no group, no string and no element key", () => {
  const creator = new CreatorTester({ showTranslationTab: true, translationMode: "sideBySide" });
  creator.JSON = copyJSON(flatJSON);
  // The designer's expand-panel action creates the panel through item.panel and adds nothing.
  const choice = getChoices(creator.survey, "q1")[0];
  expect(choice.panel.elements).toHaveLength(0);
  creator.activeTab = "translation";
  const model = getSideBySideModel(creator);
  expect(getProgressText(creator)).toBe("0 of 6 strings translated");
  const keys: Array<string> = [];
  const collect = (group: TranslationGroup): void => {
    const key = getTranslationElementKey(group.obj);
    if (!!key) keys.push(key);
    group.groups.forEach(collect);
  };
  collect(createRoot(creator.survey));
  expect(keys).toEqual(["survey", "page:page1", "question:q1", "question:q2"]);
  expect(model.sourceSurvey.getQuestionByName("q1").choices[0].isPanelShowing).toBe(false);
  expect(getChoices(model.targetSurvey, "q1")[0].isPanelShowing).toBe(false);
  // The CSV export (all strings) has no key below q1 but its own strings and its choices.
  const q1Keys = parseCSV(model.exportToCSV()).map(row => row[0]).filter(key => key.indexOf("survey.page1.q1.") === 0);
  expect(q1Keys).toContain("survey.page1.q1.choices.a");
  q1Keys.filter(key => key.indexOf("survey.page1.q1.choices.") !== 0).forEach(key => expect(key.split(".")).toHaveLength(4));
});

test("recursion: a select question inside a choice panel lists the elements of its own choices", () => {
  const survey = createSurvey(recursiveJSON);
  const q1Group = getQ1Group(createRoot(survey));
  expect(q1Group.groups.map(group => group.name)).toEqual(["choices", "innerQ"]);
  const innerGroup = getGroup(q1Group, "innerQ");
  expect(innerGroup.groups.map(group => group.name)).toEqual(["choices", "deepestQ"]);
  expect(getGroup(innerGroup, "deepestQ").locItems[0].locString).toBe(survey.getQuestionByName("deepestQ").locTitle);
  const keys = parseCSV(new Translation(survey).exportToCSV()).map(row => row[0]);
  expect(keys).toContain("survey.page1.q1.innerQ.deepestQ.title");
  // Both panes expand the inner choice panel as well.
  const creator = createSideBySideFormCreator(recursiveJSON);
  const model = getSideBySideModel(creator);
  [model.sourceSurvey, model.targetSurvey].forEach(pane => {
    expect((<QuestionCheckboxModel>pane.getQuestionByName("innerQ")).choices[0].isPanelShowing).toBe(true);
  });
  // q1's title, choice A, innerQ's title, choices X and y, deepestQ's title.
  expect(getProgressText(creator)).toBe("0 of 6 strings translated");
});

test("onTranslationStringVisibility and the page scope apply to the nested strings", () => {
  const creator = createSideBySideGridCreator(copyJSON({
    locale: "de",
    pages: [
      { name: "page1", elements: nestedJSON.elements },
      { name: "page2", elements: [{ type: "text", name: "q2", title: "Q2 title" }] }
    ]
  }), tester => tester.onTranslationStringVisibility.add((_, options) => {
    if ((<any>options.obj).name === "deepQ" && options.propertyName === "description") options.visible = false;
  }));
  const model = getSideBySideModel(creator);
  const deepQ = creator.survey.getQuestionByName("deepQ");
  expect(findStringMatrix(model, deepQ.locTitle)).toBeTruthy();
  expect(findStringMatrix(model, deepQ.locDescription)).toBeFalsy();
  model.filteredPage = creator.survey.pages[1];
  expect(findStringMatrix(model, deepQ.locTitle)).toBeFalsy();
  model.filteredPage = creator.survey.pages[0];
  expect(findStringMatrix(model, deepQ.locTitle)).toBeTruthy();
  expect(findStringMatrix(model, creator.survey.getQuestionByName("nestedQ").locTitle)).toBeTruthy();
});

test("moving a nested element to another choice keeps its CSV key", () => {
  const survey = createSurvey();
  const keyOf = (): Array<string> => parseCSV(new Translation(survey).exportToCSV()).map(row => row[0]).filter(key => key.indexOf("nestedQ") > -1);
  expect(keyOf()).toEqual(["survey.page1.q1.nestedQ.title"]);
  const nestedQ = survey.getQuestionByName("nestedQ");
  const choices = getChoices(survey, "q1");
  choices[0].createdPanel.removeElement(nestedQ);
  choices[1].panel.addElement(nestedQ);
  expect(keyOf()).toEqual(["survey.page1.q1.nestedQ.title"]);
});

test("the translation item of a nested string writes through the item path", () => {
  const survey = createSurvey();
  const nestedQGroup = getGroup(getQ1Group(createRoot(survey)), "nestedQ");
  const item = <TranslationItem>nestedQGroup.locItems[0];
  item.values("de");
  item.setLocText("de", "Verschachtelte Frage");
  expect(survey.getQuestionByName("nestedQ").locTitle.getLocaleText("de")).toBe("Verschachtelte Frage");
});

test("unnamed nested elements of two choices get CSV keys of their own", () => {
  const survey = createSurvey({
    elements: [{
      type: "radiogroup", name: "q1",
      choices: [
        { value: "a", elements: [{ type: "panel", name: "", title: "Panel of a" }] },
        { value: "b", elements: [{ type: "panel", name: "", title: "Panel of b" }] }
      ]
    }]
  });
  const rows = parseCSV(new Translation(survey).exportToCSV());
  const titleOf = (key: string): string => (rows.filter(row => row[0] === key)[0] || [])[1];
  expect(titleOf("survey.page1.q1.choices[0][0].title")).toBe("Panel of a");
  expect(titleOf("survey.page1.q1.choices[1][0].title")).toBe("Panel of b");
});

test("form view: the choice panels of a dynamic panel template are expanded and their rows paired", () => {
  const creator = createSideBySideFormCreator({
    locale: "de",
    elements: [{
      type: "paneldynamic", name: "dp",
      templateElements: [{
        type: "radiogroup", name: "tq",
        choices: [{ value: "a", elements: [{ type: "text", name: "tq1", title: "Template nested" }, { type: "text", name: "tq2" }] }]
      }]
    }]
  });
  const model = getSideBySideModel(creator);
  const getItem = (pane: SurveyModel): ChoiceItem => (<any>pane.getQuestionByName("dp")).template.getQuestionByName("tq").choices[0];
  [model.sourceSurvey, model.targetSurvey].forEach(pane => {
    expect(getItem(pane).isPanelShowing).toBe(true);
    expect(getItem(pane).createdPanel.rows).toHaveLength(2);
  });
  const sourceRow = getItem(model.sourceSurvey).createdPanel.rows[1];
  const targetRow = getItem(model.targetSurvey).createdPanel.rows[1];
  sourceRow.isNeedRender = false;
  targetRow.isNeedRender = false;
  targetRow.isNeedRender = true;
  expect(sourceRow.isNeedRender).toBe(true);
});

test("form view: a panel in a choice of a dynamic panel template opens its strings dialog and its rows are paired", () => {
  const creator = createSideBySideFormCreator({
    locale: "de",
    elements: [{
      type: "paneldynamic", name: "dp",
      templateElements: [{
        type: "radiogroup", name: "tq",
        choices: [{ value: "a", elements: [{ type: "panel", name: "tp", title: "Template nested panel", elements: [{ type: "text", name: "tq1" }] }] }]
      }]
    }]
  });
  const model = getSideBySideModel(creator);
  const getPanel = (survey: SurveyModel): PanelModel =>
    (<any>survey.getQuestionByName("dp")).template.getQuestionByName("tq").choices[0].createdPanel.elements[0];
  model.showPanelStringsDialog(getPanel(model.targetSurvey));
  expect(model.elementStringsModel?.element === getPanel(creator.survey)).toBe(true);
  model.hideElementStringsDialog();
  const sourceRow = getPanel(model.sourceSurvey).rows[0];
  const targetRow = getPanel(model.targetSurvey).rows[0];
  sourceRow.isNeedRender = false;
  targetRow.isNeedRender = false;
  targetRow.isNeedRender = true;
  expect(sourceRow.isNeedRender).toBe(true);
});

test("form view: the expanded choice panels are rendered (renderedIsPanelShowing) in both panes", async () => {
  const creator = createSideBySideFormCreator(nestedJSON);
  const model = getSideBySideModel(creator);
  // The rendered state follows through survey-core's animation, after a tick.
  await new Promise(resolve => setTimeout(resolve, 0));
  [model.sourceSurvey, model.targetSurvey].forEach(pane => {
    expect(getChoices(pane, "q1")[0].renderedIsPanelShowing).toBe(true);
    expect(getChoices(pane, "q1")[1].renderedIsPanelShowing).toBeFalsy();
  });
});
