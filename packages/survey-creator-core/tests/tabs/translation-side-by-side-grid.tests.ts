import { ListModel, Question, QuestionCommentModel, QuestionMatrixDropdownModel, SurveyModel } from "survey-core";
import { TranslationSideBySide } from "../../src/components/tabs/translation-side-by-side";
import { TranslationItem } from "../../src/components/tabs/translation";
import { TranslationTable, translationTableStringColumnName } from "../../src/components/tabs/translation-table";
import { StringEditorConnector, StringEditorViewModelBase } from "../../src/components/string-editor";
import { getDefaultLocaleName } from "../../src/survey-helper";
import { CreatorTester } from "../creator-tester";
import {
  createMultipleLanguagesCreator, createSideBySideFormCreator, createSideBySideGridCreator, findStringMatrix,
  findStringMatrixByContext, getGroupCountText, getGroupNames, getGroupPanel, getItemKey, getItemKeys, getLocaleCell,
  getLocaleColumnNames, getLocaleColumnTitles, getQuestionCellHtml, getSideBySideModel, getSourceCell, getStringCellHtml,
  getStringMatrices, getTargetCell, getTranslationModel, getTranslationPlugin, isGroupExpanded, isSingleGroupPanel
} from "./translation-test-kit";
import "survey-core/survey.i18n";

const gridJSON = {
  locale: "de",
  pages: [
    {
      name: "page1",
      elements: [
        { type: "text", name: "q1", title: { default: "Question 1", de: "Frage 1" } },
        { type: "checkbox", name: "q2", choices: [{ value: "item1", text: "Item 1" }, "item2"] }
      ]
    },
    {
      name: "page2",
      elements: [{ type: "text", name: "q4", title: "Question 4" }]
    }
  ]
};

function createGridCreator(json: any = gridJSON, beforeActivate?: (creator: CreatorTester) => void): CreatorTester {
  return createSideBySideGridCreator(json, beforeActivate);
}
function createFormCreator(json: any = gridJSON): CreatorTester {
  return createSideBySideFormCreator(json);
}
function getListItems(creator: CreatorTester, actionId: string): Array<any> {
  const action = creator.toolbar.getActionById(actionId);
  return (<ListModel>action.data).actions;
}
// The matrix of an element's title ("q1": q1's title).
function findTitleMatrix(owner: TranslationSideBySide | SurveyModel, contextName: string): QuestionMatrixDropdownModel {
  return findStringMatrixByContext(owner, contextName, "title");
}

test("grid view: activate creates the grid model, no survey copies, toolbar and property grid composition", () => {
  const creator = createGridCreator();
  const model = getSideBySideModel(creator);
  expect(model).toBeTruthy();
  expect(model.isSideBySide).toBeTruthy();
  expect(model.isSideBySideGrid).toBeTruthy();
  expect(model.stringsSurvey).toBeTruthy();
  expect(model.sourceSurvey).toBeFalsy();
  expect(model.targetSurvey).toBeFalsy();
  expect(model.showAllStrings).toBeFalsy();
  const sidebarPage = creator.sidebar.pages.filter(page => page.id === "translation")[0];
  expect(sidebarPage.visible).toBeTruthy();
  expect(sidebarPage.componentData).toBe(model.settingsSurvey);
  expect(model.settingsSurvey.getQuestionByName("viewMode").value).toBe("grid");
  expect(model.settingsSurvey.getQuestionByName("sourceLocale").value).toBe("default");
  expect(model.settingsSurvey.getQuestionByName("targetLocale").value).toBe("de");
  expect(creator.toolbar.getActionById("svc-translation-filter-page").visible).toBeTruthy();
  expect(creator.toolbar.getActionById("svc-translation-show-all-strings").visible).toBeTruthy();
  expect(creator.toolbar.getActionById("svc-translation-import")).toBeFalsy();
  expect(creator.toolbar.getActionById("svc-translation-export")).toBeFalsy();
  expect(creator.toolbar.getActionById("svd-translation-merge_locale_withdefault").visible).toBeFalsy();
  // The locale selectors and the view switcher live in the property grid, not in the toolbar.
  expect(creator.toolbar.getActionById("svc-translation-source-locale")).toBeFalsy();
  expect(creator.toolbar.getActionById("svc-translation-destination-locale")).toBeFalsy();
  expect(creator.toolbar.getActionById("svc-translation-side-by-side-view")).toBeFalsy();
});

test("grid view: the creator option defaults to the form view", () => {
  const model = getSideBySideModel(createFormCreator());
  expect(model.isSideBySideGrid).toBeFalsy();
  expect(model.sourceSurvey).toBeTruthy();
  expect(model.stringsSurvey).toBeFalsy();
});

test("grid view: a source column and a target column, both editable", () => {
  const creator = createGridCreator();
  const model = getSideBySideModel(creator);
  const matrix = findTitleMatrix(model, "q1");
  expect(matrix).toBeTruthy();
  expect(matrix.columns).toHaveLength(4);
  expect(getLocaleColumnNames(matrix)).toEqual([getDefaultLocaleName(), "de"]);
  expect(matrix.getColumnByName(getDefaultLocaleName()).readOnly).toBeFalsy();
  expect(matrix.getColumnByName("de").readOnly).toBeFalsy();
  const sourceCell = <QuestionCommentModel>getSourceCell(matrix);
  const targetCell = <QuestionCommentModel>getTargetCell(matrix);
  expect(sourceCell).toBe(getLocaleCell(matrix, getDefaultLocaleName()));
  expect(targetCell).toBe(getLocaleCell(matrix, "de"));
  expect(sourceCell.isReadOnly).toBeFalsy();
  expect(sourceCell.value).toBe("Question 1");
  expect(targetCell.isReadOnly).toBeFalsy();
  expect(targetCell.value).toBe("Frage 1");

  // The header row is the first row of the page group: its locale columns carry the titles.
  expect(matrix.showHeader).toBe(true);
  expect(getLocaleColumnTitles(matrix)).toEqual(["Source: Default (English)", "Target: Deutsch"]);
});

test("grid view: a single source column when no target language is selected", () => {
  const json = JSON.parse(JSON.stringify(gridJSON));
  delete json.locale;
  const creator = createGridCreator(json);
  const model = getSideBySideModel(creator);
  expect(model.sourceLocale || "").toBe("");
  expect(model.targetLocale || "").toBe("");
  const matrix = findTitleMatrix(model, "q1");
  expect(matrix.columns).toHaveLength(3);
  expect(getLocaleColumnNames(matrix)).toEqual([getDefaultLocaleName()]);
  expect(matrix.getColumnByName(getDefaultLocaleName()).readOnly).toBeFalsy();
  expect(getLocaleColumnTitles(matrix)).toEqual(["Source: Default (English)"]);
});

test("grid view: clearing the target language drops the target column, selecting one restores it", () => {
  const creator = createGridCreator();
  const model = getSideBySideModel(creator);
  expect(findTitleMatrix(model, "q1").columns).toHaveLength(4);

  model.targetLocale = "";
  let matrix = findTitleMatrix(model, "q1");
  expect(matrix.columns).toHaveLength(3);
  expect(getLocaleColumnNames(matrix)).toEqual([getDefaultLocaleName()]);
  expect(getSourceCell(matrix).value).toBe("Question 1");
  expect(getLocaleColumnTitles(matrix)).toEqual(["Source: Default (English)"]);

  model.targetLocale = "de";
  matrix = findTitleMatrix(model, "q1");
  expect(matrix.columns).toHaveLength(4);
  expect(getLocaleColumnNames(matrix)).toEqual([getDefaultLocaleName(), "de"]);
  expect(getLocaleCell(matrix, "de").value).toBe("Frage 1");
  expect(getLocaleColumnTitles(matrix)).toEqual(["Source: Default (English)", "Target: Deutsch"]);
});

test("grid view: used strings only by default, the toolbar dropdown switches to all strings", () => {
  const creator = createGridCreator();
  const model = getSideBySideModel(creator);
  expect(getItemKeys(model).indexOf("q1.description")).toBe(-1);
  model.showAllStrings = true;
  expect(getItemKeys(model).indexOf("q1.description")).toBeGreaterThan(-1);
  model.showAllStrings = false;
  expect(getItemKeys(model).indexOf("q1.description")).toBe(-1);
});

test("grid view: the page dropdown shows All Pages plus the pages and scopes the grid via filteredPage", () => {
  const creator = createGridCreator();
  const model = getSideBySideModel(creator);
  expect(getListItems(creator, "svc-translation-filter-page").map(item => item.id))
    .toEqual([null, "page1", "page2"]);
  // "All Pages" is the default: no page filter, the grid covers the whole survey.
  expect(model.filteredPage).toBeFalsy();
  expect(model.root.obj).toBe(creator.survey);
  expect(getItemKeys(model).indexOf("q1.title")).toBeGreaterThan(-1);
  // page2's group is collapsed, its rows are there.
  expect(isGroupExpanded(model, "page2")).toBe(false);
  expect(getItemKeys(model).indexOf("q4.title")).toBeGreaterThan(-1);
  model.filteredPage = creator.survey.getPageByName("page2");
  expect(model.root.obj.name).toBe("page2");
  expect(getItemKeys(model).indexOf("q4.title")).toBeGreaterThan(-1);
  expect(getItemKeys(model).indexOf("q1.title")).toBe(-1);
  expect(creator.toolbar.getActionById("svc-translation-filter-page").title).toBe("page2");
  model.filteredPage = null;
  expect(model.root.obj).toBe(creator.survey);
  expect(getItemKeys(model).indexOf("q1.title")).toBeGreaterThan(-1);
});

test("grid view: target cell edits write the target locale", () => {
  const creator = createGridCreator();
  const model = getSideBySideModel(creator);
  const matrix = findTitleMatrix(model, "q1");
  getTargetCell(matrix).value = "Frage 1 neu";
  const realQuestion = creator.survey.getQuestionByName("q1");
  expect(realQuestion.locTitle.getLocaleText("de")).toBe("Frage 1 neu");
  expect(realQuestion.locTitle.getLocaleText("")).toBe("Question 1");
});

test("grid view: onTranslationItemChanging applies to grid edits", () => {
  const creator = createGridCreator();
  creator.onTranslationItemChanging.add((sender, options) => {
    options.newText = options.newText + "!";
  });
  const model = getSideBySideModel(creator);
  const matrix = findTitleMatrix(model, "q1");
  getTargetCell(matrix).value = "Frage 1 neu";
  const realQuestion = creator.survey.getQuestionByName("q1");
  expect(realQuestion.locTitle.getLocaleText("de")).toBe("Frage 1 neu!");
});

test("grid view: changing the target locale re-runs the column setup and keeps values", () => {
  const creator = createGridCreator();
  const model = getSideBySideModel(creator);
  const stringsSurvey = model.stringsSurvey;
  model.targetLocale = "fr";
  // The strings survey is kept, only its columns and data are updated.
  expect(model.stringsSurvey).toBe(stringsSurvey);
  let matrix = findTitleMatrix(model, "q1");
  expect(matrix.columns).toHaveLength(4);
  expect(getLocaleColumnNames(matrix)).toEqual([getDefaultLocaleName(), "fr"]);
  expect(getTargetCell(matrix).value).toBeFalsy();
  model.targetLocale = "de";
  matrix = findTitleMatrix(model, "q1");
  expect(getLocaleColumnNames(matrix)).toEqual([getDefaultLocaleName(), "de"]);
  expect(getTargetCell(matrix).value).toBe("Frage 1");
});

test("grid view: survey-level strings show up under All Pages once they get a value", () => {
  const creator = createGridCreator();
  const model = getSideBySideModel(creator);
  // Used-strings mode: no survey-level string has a value yet.
  expect(getItemKeys(model).indexOf(".title")).toBe(-1);
  creator.survey.title = "My Survey";
  model.reset();
  expect(getItemKeys(model).indexOf(".title")).toBeGreaterThan(-1);
});

test("grid view: the first page scope keeps the survey strings, the other pages drop them", () => {
  const creator = createGridCreator();
  const model = getSideBySideModel(creator);
  creator.survey.title = "My Survey";
  model.reset();
  model.filteredPage = creator.survey.getPageByName("page1");
  expect(model.root.obj).toBe(creator.survey);
  expect(getItemKeys(model).indexOf(".title")).toBeGreaterThan(-1);
  expect(getItemKeys(model).indexOf("q1.title")).toBeGreaterThan(-1);
  expect(getItemKeys(model).indexOf("q4.title")).toBe(-1);
  model.filteredPage = creator.survey.getPageByName("page2");
  expect(model.root.obj.name).toBe("page2");
  expect(getItemKeys(model).indexOf(".title")).toBe(-1);
  expect(getItemKeys(model).indexOf("q4.title")).toBeGreaterThan(-1);
});

test("grid view: CSV export covers the whole survey regardless of the page scope", () => {
  const creator = createGridCreator();
  const model = getSideBySideModel(creator);
  model.filteredPage = creator.survey.getPageByName("page1");
  expect(model.root.obj).toBe(creator.survey);
  const csv = model.exportToCSV();
  expect(csv.indexOf("q1.title")).toBeGreaterThan(-1);
  expect(csv.indexOf("q4.title")).toBeGreaterThan(-1);
});

test("view switcher: the property grid button group switches between the form and grid views keeping locales", () => {
  const creator = createFormCreator();
  const formModel = getSideBySideModel(creator);
  const viewQuestion = formModel.settingsSurvey.getQuestionByName("viewMode");
  expect(viewQuestion.value).toBe("form");
  expect(formModel.isSideBySideGrid).toBeFalsy();
  formModel.sourceLocale = "fr";

  viewQuestion.value = "grid";
  expect(creator.translationSideBySideView).toBe("grid");
  // The same model rebuilds its editing surface in place.
  expect(getTranslationPlugin(creator).model).toBe(formModel);
  expect(formModel.isSideBySideGrid).toBeTruthy();
  expect(formModel.stringsSurvey).toBeTruthy();
  expect(formModel.sourceSurvey).toBeFalsy();
  expect(formModel.showAllStrings).toBeFalsy();
  expect(formModel.sourceLocale).toBe("fr");
  expect(formModel.targetLocale).toBe("de");
  expect(formModel.settingsSurvey.getQuestionByName("sourceLocale").value).toBe("fr");
  expect(creator.toolbar.getActionById("svc-translation-show-all-strings").visible).toBeTruthy();

  viewQuestion.value = "form";
  expect(creator.translationSideBySideView).toBe("form");
  expect(getTranslationPlugin(creator).model).toBe(formModel);
  expect(formModel.isSideBySideGrid).toBeFalsy();
  expect(formModel.sourceSurvey).toBeTruthy();
  expect(formModel.targetSurvey).toBeTruthy();
  expect(formModel.showAllStrings).toBeTruthy();
  expect(formModel.sourceLocale).toBe("fr");
  expect(formModel.targetLocale).toBe("de");
  // The all/used strings filter belongs to the grid view only.
  expect(creator.toolbar.getActionById("svc-translation-show-all-strings").visible).toBeFalsy();
});

test("view switcher: absent in the default translation mode, present in the side-by-side property grid", () => {
  const model = getTranslationModel(createMultipleLanguagesCreator(gridJSON));
  // The default mode shows the languages matrix; no view switcher, no locale dropdowns.
  expect(model.settingsSurvey.getQuestionByName("locales")).toBeTruthy();
  expect(model.settingsSurvey.getQuestionByName("viewMode")).toBeFalsy();
  expect(model.settingsSurvey.getQuestionByName("sourceLocale")).toBeFalsy();

  const sideBySideCreator = createGridCreator();
  const sideBySideModel = getSideBySideModel(sideBySideCreator);
  expect(sideBySideModel.settingsSurvey.getQuestionByName("locales")).toBeFalsy();
  expect(sideBySideModel.settingsSurvey.getQuestionByName("viewMode")).toBeTruthy();
  expect(sideBySideModel.settingsSurvey.getQuestionByName("sourceLocale")).toBeTruthy();
  expect(sideBySideModel.settingsSurvey.getQuestionByName("targetLocale")).toBeTruthy();
});

function switchView(creator: CreatorTester, view: string): void {
  getSideBySideModel(creator).settingsSurvey.getQuestionByName("viewMode").value = view;
}
// Records the grid cell questions whose input focus is requested during the callback.
function trackCommentFocus(): { focused: Array<Question>, restore: () => void } {
  const focused: Array<Question> = [];
  const origFocus = QuestionCommentModel.prototype.focus;
  QuestionCommentModel.prototype.focus = function (this: any): void { focused.push(this); };
  return { focused, restore: () => { QuestionCommentModel.prototype.focus = origFocus; } };
}

test("selection sync: the string focused in the form view gets the input focus in the grid view", () => {
  const creator = createFormCreator();
  const model = getSideBySideModel(creator);
  // The inline string editors of the target pane report their focus through this callback.
  creator.onStringEditorFocusedCallback(model.targetSurvey.getQuestionByName("q4").locTitle);
  const tracker = trackCommentFocus();
  try {
    switchView(creator, "grid");
    expect(tracker.focused).toHaveLength(1);
    expect(tracker.focused[0]).toBe(getTargetCell(findTitleMatrix(model, "q4")));
  } finally {
    tracker.restore();
  }
  // The grid opens scoped to the selected string's page; the page selector shows it.
  expect(model.filteredPage.name).toBe("page2");
  expect(creator.toolbar.getActionById("svc-translation-filter-page").title).toBe("page2");
});

test("selection sync: StringEditorViewModelBase.onFocus reports the focused string to the creator", () => {
  const creator = createFormCreator();
  const model = getSideBySideModel(creator);
  const copyLocStr = model.targetSurvey.getQuestionByName("q1").locTitle;
  const editor = new StringEditorViewModelBase(copyLocStr, creator);
  editor.onFocus({ target: { innerText: "Frage 1", parentElement: { click: (): void => { } } } });
  const tracker = trackCommentFocus();
  try {
    switchView(creator, "grid");
    const matrix = findTitleMatrix(model, "q1");
    expect(tracker.focused).toHaveLength(1);
    expect(tracker.focused[0]).toBe(getTargetCell(matrix));
  } finally {
    tracker.restore();
  }
  expect(model.filteredPage.name).toBe("page1");
  editor.dispose();
});

test("selection sync: the grid cell focus drives the form view page and auto-focuses the same string's editor", () => {
  const creator = createGridCreator();
  const model = getSideBySideModel(creator);
  getGroupPanel(model, "page2").expand();
  const matrix = findTitleMatrix(model, "q4");
  // The UI reports the DOM focus of a grid cell through the survey.
  model.stringsSurvey.whenQuestionFocusIn(<Question>getTargetCell(matrix));
  switchView(creator, "form");
  expect(model.selectedPageName).toBe("page2");
  expect(model.sourceSurvey.currentPage.name).toBe("page2");
  expect(model.targetSurvey.currentPage.name).toBe("page2");
  expect(creator.toolbar.getActionById("svc-translation-filter-page").title).toBe("page2");
  const copyLocStr = model.targetSurvey.getQuestionByName("q4").locTitle;
  expect(StringEditorConnector.get(copyLocStr).focusOnEditor).toBeTruthy();
});

test("selection sync: a page-scoped grid follows the string focused in the form view", () => {
  const creator = createGridCreator();
  const model = getSideBySideModel(creator);
  model.filteredPage = creator.survey.getPageByName("page1");
  switchView(creator, "form");
  model.selectedPageName = "page2";
  creator.onStringEditorFocusedCallback(model.targetSurvey.getQuestionByName("q4").locTitle);
  const tracker = trackCommentFocus();
  try {
    switchView(creator, "grid");
    expect(model.filteredPage.name).toBe("page2");
    const matrix = findTitleMatrix(model, "q4");
    expect(tracker.focused).toHaveLength(1);
    expect(tracker.focused[0]).toBe(getTargetCell(matrix));
  } finally {
    tracker.restore();
  }
});

test("selection sync: without a focused string the views keep the same page", () => {
  const creator = createGridCreator();
  const model = getSideBySideModel(creator);
  model.filteredPage = creator.survey.getPageByName("page2");
  switchView(creator, "form");
  // The form view opens on the page the grid was scoped to.
  expect(model.selectedPageName).toBe("page2");
  // Navigating the panes to another page moves the grid scope there on the way back.
  model.selectedPageName = "page1";
  switchView(creator, "grid");
  expect(model.filteredPage.name).toBe("page1");
  expect(creator.toolbar.getActionById("svc-translation-filter-page").title).toBe("page1");
  switchView(creator, "form");
  expect(model.selectedPageName).toBe("page1");
  // A grid left on "All Pages" comes back on "All Pages", with the panes' page group expanded.
  switchView(creator, "grid");
  model.filteredPage = null;
  switchView(creator, "form");
  expect(model.selectedPageName).toBe("page1");
  model.selectedPageName = "page2";
  switchView(creator, "grid");
  expect(model.filteredPage).toBeFalsy();
  expect(isGroupExpanded(model, "page2")).toBe(true);
  // The group is scrolled to once the table survey is rendered.
  const survey = model.stringsSurvey;
  const spy = vi.spyOn(survey, "scrollElementToTop").mockImplementation((): any => undefined);
  survey.onAfterRenderSurvey.fire(survey, <any>{ survey: survey, htmlElement: document.createElement("div") });
  expect(spy).toHaveBeenCalledTimes(1);
  expect(spy.mock.calls[0][0]).toBe(getGroupPanel(model, "page2"));
});

test("grid view: replacing the survey rebuilds the grid for the new survey", () => {
  const creator = createGridCreator();
  const model = getSideBySideModel(creator);
  model.filteredPage = creator.survey.getPageByName("page2");
  const json = JSON.parse(JSON.stringify(gridJSON));
  json.pages[0].elements[0].name = "q1new";
  creator.JSON = json;
  // Back to the "All Pages" default over the new survey.
  expect(getSideBySideModel(creator)).toBe(model);
  expect(model.filteredPage).toBeFalsy();
  expect(model.root.obj).toBe(creator.survey);
  expect(getItemKeys(model).indexOf("q1new.title")).toBeGreaterThan(-1);
});

describe("grid view: the grouped table", () => {
  // The Question and String cells of a row.
  const getRowsText = (matrix: QuestionMatrixDropdownModel): Array<string> => [getQuestionCellHtml(matrix), getStringCellHtml(matrix)];
  const getPageMatrices = (model: TranslationSideBySide, pageName: string): Array<QuestionMatrixDropdownModel> =>
    getStringMatrices(model).filter(matrix => getGroupPanel(model, pageName).elements.indexOf(matrix) > -1);
  const getPageItemKeys = (model: TranslationSideBySide, pageName: string): Array<string> => getPageMatrices(model, pageName).map(getItemKey);

  test("a group per page with the page title and the {translated}/{total} count", () => {
    const creator = createGridCreator();
    const model = getSideBySideModel(creator);
    expect(getGroupNames(model)).toEqual(["page1", "page2"]);
    const page1 = getGroupPanel(model, "page1");
    const page2 = getGroupPanel(model, "page2");
    expect(page1.parent).toBe(model.stringsSurvey.pages[0]);
    expect(page1.title).toBe("page1");
    // q1 title (translated), q2 title, two choices.
    expect(page1.description).toBe("1/4");
    expect(page2.description).toBe("0/1");
    expect(getGroupCountText(model, "page2")).toBe("0/1");
    // No target language - nothing to count.
    model.targetLocale = "";
    expect(page1.description).toBe("");
    model.targetLocale = "de";
    expect(page1.description).toBe("1/4");
  });
  test("a group shows the page title when the page has one", () => {
    const json = JSON.parse(JSON.stringify(gridJSON));
    json.pages[1].title = "Second page";
    const model = getSideBySideModel(createGridCreator(json));
    expect(getGroupPanel(model, "page2").title).toBe("Second page");
  });
  // The cell classes (the span, the last row): translation-table-modes.tests.ts.
  test("the Question, String, Source and Target columns: the element name spans its rows", () => {
    const creator = createGridCreator();
    const model = getSideBySideModel(creator);
    const q2 = findTitleMatrix(model, "q2");
    const page1Matrices = getPageMatrices(model, "page1");
    const q2Matrices = page1Matrices.slice(page1Matrices.indexOf(q2));
    expect(q2Matrices).toHaveLength(3);
    expect(q2Matrices.map(getRowsText)).toEqual([["q2", "Question title"], ["", "Choices: Item 1"], ["", "Choices: Item 2"]]);
    const matrix = q2Matrices[0];
    expect(matrix.columns.map(col => col.name)).toEqual(["svc-translation-question", "svc-translation-string", getDefaultLocaleName(), "de"]);
    expect(matrix.columns.map(col => col.title)).toEqual(["Question", "String", "Source: Default (English)", "Target: Deutsch"]);
    expect(matrix.visibleRows[0].cells.map(cell => cell.question.getType())).toEqual(["html", "html", "comment", "comment"]);
    // The header row of a group is the first row's header.
    expect(getStringMatrices(model)[0].showHeader).toBe(true);
    expect(matrix.showHeader).toBe(false);
  });
  test("an untranslated target shows the source text as its placeholder", () => {
    const creator = createGridCreator();
    const model = getSideBySideModel(creator);
    getGroupPanel(model, "page2").expand();
    expect((<QuestionCommentModel>getTargetCell(findTitleMatrix(model, "q4"))).placeholder).toBe("Question 4");
    const q1Target = <QuestionCommentModel>getTargetCell(findTitleMatrix(model, "q1"));
    q1Target.value = "";
    expect(creator.survey.getQuestionByName("q1").locTitle.getLocaleText("de")).toBeFalsy();
    expect(q1Target.placeholder).toBe("Question 1");
  });
  test("survey-level strings open the first page group under \"survey\"", () => {
    const json = JSON.parse(JSON.stringify(gridJSON));
    json.title = "My Survey";
    const model = getSideBySideModel(createGridCreator(json));
    const first = getStringMatrices(model)[0];
    expect(getRowsText(first)).toEqual(["survey", "Survey title"]);
    expect(getGroupPanel(model, "page1").elements[0]).toBe(first);
    expect(getGroupPanel(model, "page1").description).toBe("1/5");
  });
  test("collapse and expand: a collapsed group keeps its rows, their cells are not created", () => {
    // The matrices whose cells survey-core creates, from the table survey's creation on.
    const withCells: Array<string> = [];
    const creator = createGridCreator(gridJSON, tester => tester.onSurveyInstanceCreated.add((_, options) => {
      if (options.area === "translation-tab:table") {
        options.survey.onMatrixCellCreated.add((__, cellOptions) => withCells.push(cellOptions.question.name));
      }
    }));
    const model = getSideBySideModel(creator);
    const page1 = getGroupPanel(model, "page1");
    const page2 = getGroupPanel(model, "page2");
    expect(page1.state).toBe("expanded");
    expect(page2.state).toBe("collapsed");
    expect(getPageItemKeys(model, "page2")).toEqual(["q4.title"]);
    expect(getStringMatrices(model)).toHaveLength(5);
    // survey-core renders no content of a collapsed panel, so its matrices get no cells, and the
    // value updates leave them alone too.
    const q4 = findTitleMatrix(model, "q4");
    model.updateStringsSurveyData();
    expect(withCells.indexOf(q4.name)).toBe(-1);
    page2.expand();
    expect(model.stringsTable.isPageExpanded("page2")).toBe(true);
    page1.collapse();
    expect(model.stringsTable.isPageExpanded("page1")).toBe(false);
    expect(getStringMatrices(model)).toHaveLength(5);
    page1.expand();
    const matrix = findTitleMatrix(model, "q1");
    expect(getTargetCell(matrix).value).toBe("Frage 1");
    expect(getSourceCell(matrix).value).toBe("Question 1");
    // The recording above sees the cells a matrix gets.
    expect(withCells).toContain(matrix.name);
  });
  // The page filter, a rebuild and a new survey: translation-table-modes.tests.ts.
  test("the expanded state survives the view switch", () => {
    const creator = createGridCreator();
    const model = getSideBySideModel(creator);
    getGroupPanel(model, "page2").expand();
    switchView(creator, "form");
    switchView(creator, "grid");
    expect(model.filteredPage).toBeFalsy();
    expect(getGroupPanel(model, "page1").state).toBe("expanded");
    expect(getGroupPanel(model, "page2").state).toBe("expanded");
  });
  test("entering the grid view scoped to the current page stores nothing for its group", () => {
    const creator = createFormCreator();
    const model = getSideBySideModel(creator);
    model.selectedPageName = "page2";
    switchView(creator, "grid");
    // Never left on "All Pages" before: scoped to the page, as before. Its group is the only one,
    // shown with no header, so nothing is stored for it (see "single page group").
    expect(model.filteredPage.name).toBe("page2");
    expect(getGroupPanel(model, "page2").state).toBe("default");
    model.filteredPage = null;
    expect(getGroupPanel(model, "page1").state).toBe("expanded");
    expect(getGroupPanel(model, "page2").state).toBe("collapsed");
  });
  test("many pages: every group but the first one is collapsed", () => {
    const pages: Array<any> = [];
    for (let p = 1; p <= 60; p++) {
      pages.push({ name: "page" + p, elements: [{ type: "text", name: "p" + p + "q1", title: "Question " + p }] });
    }
    const creator = createGridCreator({ locale: "de", pages: pages });
    const model = getSideBySideModel(creator);
    expect(model.filteredPage).toBeFalsy();
    expect(getGroupNames(model)).toHaveLength(60);
    expect(getGroupNames(model).filter(name => isGroupExpanded(model, name))).toEqual(["page1"]);
    expect(getStringMatrices(model)).toHaveLength(60);
  });
  test("the All strings toggle changes the rows and the counts", () => {
    const creator = createGridCreator();
    const model = getSideBySideModel(creator);
    expect(getPageItemKeys(model, "page1").indexOf("q1.description")).toBe(-1);
    const usedCount = getGroupPanel(model, "page1").description;
    model.showAllStrings = true;
    expect(getPageItemKeys(model, "page1").indexOf("q1.description")).toBeGreaterThan(-1);
    const total = getPageItemKeys(model, "page1").length;
    expect(total).toBeGreaterThan(4);
    expect(getGroupPanel(model, "page1").description).toBe("1/" + total);
    model.showAllStrings = false;
    expect(getGroupPanel(model, "page1").description).toBe(usedCount);
  });
  test("a target edit updates the group count and the form view's title action", () => {
    const creator = createGridCreator();
    const model = getSideBySideModel(creator);
    getTargetCell(findTitleMatrix(model, "q2")).value = "Frage 2";
    expect(creator.survey.getQuestionByName("q2").locTitle.getLocaleText("de")).toBe("Frage 2");
    expect(getGroupPanel(model, "page1").description).toBe("2/4");
    switchView(creator, "form");
    const action = model.targetSurvey.getQuestionByName("q2").getTitleActions().filter((a: any) => a.id === "svc-translate-question")[0];
    expect(action.title).toBe("1/3");
  });
  test("a Source cell edit writes the source locale", () => {
    const creator = createGridCreator();
    const model = getSideBySideModel(creator);
    const matrix = findTitleMatrix(model, "q1");
    getSourceCell(matrix).value = "Question 1 new";
    expect(creator.survey.getQuestionByName("q1").locTitle.getLocaleText("")).toBe("Question 1 new");
    expect(creator.survey.getQuestionByName("q1").locTitle.getLocaleText("de")).toBe("Frage 1");
  });
  test("the group to show is scrolled into the view once the table survey is rendered", () => {
    const creator = createGridCreator();
    const model = getSideBySideModel(creator);
    getGroupPanel(model, "page2").expand();
    model.stringsTable.scrollGroupIntoView("page2");
    const survey = model.stringsSurvey;
    const spy = vi.spyOn(survey, "scrollElementToTop").mockImplementation((): any => undefined);
    // Not the panel's own render: a group below the first lazily rendered rows is a skeleton until
    // it is scrolled to, and survey-core's scrollElementToTop renders it on its way.
    const root = document.createElement("div");
    survey.onAfterRenderSurvey.fire(survey, <any>{ survey: survey, htmlElement: root });
    expect(spy).toHaveBeenCalledTimes(1);
    expect(spy.mock.calls[0][0]).toBe(getGroupPanel(model, "page2"));
    expect(spy.mock.calls[0][6]).toBe(root);
    // A served request is gone: the next render scrolls nothing.
    survey.onAfterRenderSurvey.fire(survey, <any>{ survey: survey, htmlElement: root });
    expect(spy).toHaveBeenCalledTimes(1);
    // A rebuilt table drops a request it has not served.
    model.stringsTable.scrollGroupIntoView("page2");
    model.reset();
    const rebuilt = model.stringsSurvey;
    const rebuiltSpy = vi.spyOn(rebuilt, "scrollElementToTop").mockImplementation((): any => undefined);
    rebuilt.onAfterRenderSurvey.fire(rebuilt, <any>{ survey: rebuilt, htmlElement: root });
    expect(rebuiltSpy).not.toHaveBeenCalled();
  });
  test("a survey without pages lists its own strings in a group of their own", () => {
    const model = getSideBySideModel(createGridCreator({ locale: "de", title: "My survey" }));
    expect(model.isEmpty).toBe(false);
    expect(getGroupNames(model)).toEqual([""]);
    expect(getGroupPanel(model, "").title).toBe("My survey");
    expect(getGroupPanel(model, "").state).toBe("default");
    expect(getStringMatrices(model).map(matrix => getRowsText(matrix))).toEqual([["survey", "Survey title"]]);
  });
  test("the html cells show their text as it is: no placeholder processing", () => {
    const json = JSON.parse(JSON.stringify(gridJSON));
    json.title = "Page {pageno} of {pagecount}";
    json.pages[0].elements[1].choices[0] = { value: "{pageno}", text: "Item {pageno}" };
    const creator = createGridCreator(json);
    const model = getSideBySideModel(creator);
    const stringCells = getStringMatrices(model).map(matrix => getLocaleCell(matrix, translationTableStringColumnName));
    // The String texts come from the item display names; the html cells do not process them either.
    expect(stringCells.every(cell => cell.ignoreHtmlProgressing === true)).toBe(true);
    const table = new TranslationTable(model, { sourceReadOnly: true });
    const survey = table.createSurvey(model.root);
    const sourceCell = getSourceCell(getStringMatrices(survey)[0]);
    expect(sourceCell.getType()).toBe("html");
    expect((<any>sourceCell).locHtml.renderedHtml).toBe("Page {pageno} of {pagecount}");
  });
  test("a new survey forgets how the grid was left: the next entry is scoped to the page", () => {
    const creator = createGridCreator();
    const model = getSideBySideModel(creator);
    switchView(creator, "form");
    creator.JSON = JSON.parse(JSON.stringify(gridJSON));
    model.selectedPageName = "page2";
    switchView(creator, "grid");
    expect(model.filteredPage.name).toBe("page2");
  });
  test("the \"translation-tab:table\" area fires for the table survey", () => {
    const areas: Array<any> = [];
    const creator = createGridCreator(gridJSON, tester => tester.onSurveyInstanceCreated.add((_, options) => {
      if (options.area === "translation-tab:table") {
        areas.push({ groups: options.survey.getAllPanels().length, css: options.survey.css.root });
      }
    }));
    expect(areas).toEqual([{ groups: 2, css: "st-root-modern st-translation-table st-translation-table--pages" }]);
    getSideBySideModel(creator).showAllStrings = true;
    expect(areas).toHaveLength(2);
  });
});

describe("the translation table model: options for the dialogs", () => {
  const createTable = (options: any): { table: TranslationTable, survey: SurveyModel, creator: CreatorTester } => {
    const creator = createGridCreator();
    const model = getSideBySideModel(creator);
    const table = new TranslationTable(model, options);
    const survey = table.createSurvey(model.root);
    return { table, survey, creator };
  };
  const isUntranslated = (item: TranslationItem): boolean => !item.locString.getLocaleText("de");
  test("the filter predicate: only the strings it accepts get a row, the counts are over the rows", () => {
    const { survey } = createTable({ filter: isUntranslated });
    expect(getItemKeys(survey).indexOf("q1.title")).toBe(-1);
    expect(getItemKeys(survey).indexOf("q4.title")).toBeGreaterThan(-1);
    expect(getGroupCountText(survey, "page1")).toBe("0/3");
  });
  test("the filter's rows are frozen: a row that stops passing it stays, the counts follow the edits", () => {
    const { table, survey, creator } = createTable({ filter: isUntranslated });
    getTargetCell(findTitleMatrix(survey, "q4")).value = "Frage 4";
    expect(creator.survey.getQuestionByName("q4").locTitle.getLocaleText("de")).toBe("Frage 4");
    expect(getItemKeys(survey).indexOf("q4.title")).toBeGreaterThan(-1);
    expect(getGroupCountText(survey, "page2")).toBe("1/1");
    // A rebuild of the table (a reset) keeps the frozen rows.
    const rebuilt = table.createSurvey(getSideBySideModel(creator).root);
    expect(getItemKeys(rebuilt).indexOf("q4.title")).toBeGreaterThan(-1);
    expect(getGroupCountText(rebuilt, "page2")).toBe("1/1");
  });
  test("the source read-only option: plain text, not an input", () => {
    const { survey, creator } = createTable({ sourceReadOnly: true });
    const matrix = findTitleMatrix(survey, "q1");
    expect(matrix.visibleRows[0].cells.map(cell => cell.question.getType())).toEqual(["html", "html", "html", "comment"]);
    expect(getSourceCell(matrix).html).toBe("Question 1");
    expect(getTargetCell(matrix).value).toBe("Frage 1");
    // A choice with no text of its own: it has no placeholder there, so the plain text is the value
    // the choice is displayed by.
    const item2 = (<any>creator.survey.getQuestionByName("q2")).choices[1].locText;
    expect(getSourceCell(findStringMatrix(survey, item2)).html).toBe("item2");
  });
});

// A table that shows exactly one page group has no group header (Figma 6959:15258). The rule itself
// is tested in both modes (translation-table-modes.tests.ts); these are the grid view's own cases.
describe("grid view: single page group", () => {
  const onePageJSON = { locale: "de", pages: [gridJSON.pages[0]] };

  test("single page group: a form view round trip on a page scope keeps the state stored for All Pages", () => {
    const creator = createGridCreator();
    const model = getSideBySideModel(creator);
    getGroupPanel(model, "page2").expand();
    getGroupPanel(model, "page2").collapse();
    model.filteredPage = creator.survey.getPageByName("page2");
    switchView(creator, "form");
    switchView(creator, "grid");
    expect(model.filteredPage.name).toBe("page2");
    expect(isSingleGroupPanel(model, "page2")).toBe(true);
    model.filteredPage = null;
    expect(getGroupPanel(model, "page1").state).toBe("expanded");
    expect(getGroupPanel(model, "page2").state).toBe("collapsed");
  });
  test("single page group: the \"Untranslated strings\" dialog on a one-page survey", () => {
    const creator = createGridCreator(onePageJSON);
    const model = getSideBySideModel(creator);
    model.showUntranslatedStringsDialog();
    const dialogModel = model.untranslatedStringsModel;
    expect(getGroupNames(dialogModel)).toEqual(["page1"]);
    expect(isSingleGroupPanel(dialogModel, "page1")).toBe(true);
    expect(isGroupExpanded(dialogModel, "page1")).toBe(true);
    model.hideUntranslatedStringsDialog();
  });
});
