import { ListModel, PanelModel } from "survey-core";
import { TranslationBase, TranslationGroup } from "../../src/components/tabs/translation";
import { TranslationSideBySide } from "../../src/components/tabs/translation-side-by-side";
import { TranslationTable, translationTableQuestionColumnName, translationTableStringColumnName } from "../../src/components/tabs/translation-table";
import { getDefaultLocaleName } from "../../src/survey-helper";
import { CreatorTester } from "../creator-tester";
import {
  TranslationTestMode, createTranslationCreatorInMode, findStringMatrix, findStringMatrixByContext, getCellClasses, getCellClass,
  getGroupNames, getGroupPanel, getItemKeys, getQuestionCellHtml, getStringCellHtml, getStringMatrices, getTranslationModel,
  isGroupExpanded, isSingleGroupPanel
} from "./translation-test-kit";
import "survey-core/survey.i18n";

// The strings table (TranslationTable) behaves the same in the multiple-languages tab and in the
// side-by-side grid view: these tests run once per mode. What only one mode does stays in its own
// file (translation.tests.ts, translation-multiple-languages-table.tests.ts,
// translation-side-by-side-grid.tests.ts).

// page1: q1 (with a German title) and q2 with two choices; page2: q3; page3: q4.
const threePagesJSON = {
  pages: [
    {
      name: "page1",
      elements: [
        { type: "text", name: "q1", title: { default: "Question 1", de: "Frage 1" } },
        { type: "checkbox", name: "q2", choices: [{ value: "item1", text: "Item 1" }, "item2"] }
      ]
    },
    { name: "page2", elements: [{ type: "text", name: "q3", title: "Question 3" }] },
    { name: "page3", elements: [{ type: "text", name: "q4", title: "Question 4" }] }
  ]
};
const twoPagesJSON = { pages: threePagesJSON.pages.slice(0, 2) };
const onePageJSON = { pages: threePagesJSON.pages.slice(0, 1) };
// The first page has no strings: a panel without a title.
const emptyFirstPageJSON = {
  pages: [
    { name: "page1", elements: [{ type: "panel", name: "panel1" }] },
    { name: "page2", elements: [{ type: "text", name: "q4", title: "Question 4" }] }
  ]
};

// The multiple-languages tab shows the default locale and German (the survey has a German string);
// the side-by-side grid gets German as its target language.
function createCreator(mode: TranslationTestMode, json: any): CreatorTester {
  const creator = createTranslationCreatorInMode(mode, json);
  const model = getTranslationModel(creator);
  if (model.isSideBySide) (<TranslationSideBySide>model).targetLocale = "de";
  return creator;
}
// The state of each page's group ("none": no group for the page).
function getStates(model: TranslationBase, pageNames: Array<string> = ["page1", "page2", "page3"]): Array<string> {
  return pageNames.map(name => !!getGroupPanel(model, name) ? getGroupPanel(model, name).state : "none");
}

describe.each<{ mode: TranslationTestMode }>([{ mode: "multipleLanguages" }, { mode: "sideBySide grid" }])("translation table, $mode", ({ mode }) => {
  describe("page groups", () => {
    test("the expanded state survives a rebuild and the page filter; a new survey drops it", () => {
      const creator = createCreator(mode, threePagesJSON);
      const model = getTranslationModel(creator);
      getGroupPanel(model, "page1").collapse();
      getGroupPanel(model, "page3").expand();
      expect(model.stringsTable.isPageExpanded("page1")).toBe(false);
      expect(model.stringsTable.isPageExpanded("page3")).toBe(true);
      model.reset();
      expect(getStates(model)).toEqual(["collapsed", "collapsed", "expanded"]);
      model.filteredPage = creator.survey.getPageByName("page1");
      model.filteredPage = null;
      expect(getStates(model)).toEqual(["collapsed", "collapsed", "expanded"]);
      creator.JSON = JSON.parse(JSON.stringify(threePagesJSON));
      expect(getStates(getTranslationModel(creator))).toEqual(["expanded", "collapsed", "collapsed"]);
    });
    test("with every page collapsed by hand, a rebuild keeps them collapsed", () => {
      const model = getTranslationModel(createCreator(mode, threePagesJSON));
      getGroupPanel(model, "page1").collapse();
      model.reset();
      expect(getStates(model)).toEqual(["collapsed", "collapsed", "collapsed"]);
    });
    test("choosing a page in the page dropdown shows its group alone, with no header; All Pages brings the groups back as they were", () => {
      const creator = createCreator(mode, threePagesJSON);
      const model = getTranslationModel(creator);
      expect(getGroupNames(model)).toEqual(["page1", "page2", "page3"]);
      const list = <ListModel>creator.toolbar.getActionById("svc-translation-filter-page").data;
      list.onItemClick(list.actions.filter(item => item.id === "page2")[0]);
      expect(model.filteredPage.name).toBe("page2");
      // A page other than the first is the root: its group is the only one, not collapsible.
      expect(getGroupNames(model)).toEqual(["page2"]);
      expect(getStates(model)).toEqual(["none", "default", "none"]);
      expect(getItemKeys(model)).toEqual(["q3.title"]);
      getGroupPanel(model, "page2").toggleState();
      expect(isGroupExpanded(model, "page2")).toBe(true);
      // Back on All Pages, the groups are as they were: choosing a page stored nothing.
      list.onItemClick(list.actions.filter(item => item.id === null)[0]);
      expect(model.filteredPage).toBeFalsy();
      expect(getGroupNames(model)).toEqual(["page1", "page2", "page3"]);
      expect(getStates(model)).toEqual(["expanded", "collapsed", "collapsed"]);
      // The first page keeps the survey as the root, so it is a panel.
      getGroupPanel(model, "page1").collapse();
      model.filteredPage = creator.survey.getPageByName("page1");
      expect(getStates(model)).toEqual(["default", "none", "none"]);
    });
    test("a fresh state expands the first page with strings when the first page has none", () => {
      const json = JSON.parse(JSON.stringify(threePagesJSON));
      json.pages[0].elements = [{ type: "panel", name: "panel1" }];
      expect(getStates(getTranslationModel(createCreator(mode, json)))).toEqual(["none", "expanded", "collapsed"]);
    });
    test("the first page has no strings: the only group stores nothing; Show all strings opens the first page", () => {
      const model = getTranslationModel(createCreator(mode, emptyFirstPageJSON));
      // The only group: shown with no header, and nothing is stored for it.
      expect(getGroupNames(model)).toEqual(["page2"]);
      expect(getGroupPanel(model, "page2").state).toBe("default");
      expect(isSingleGroupPanel(model, "page2")).toBe(true);
      expect(model.stringsTable.isPageExpanded("page2")).toBe(false);
      const matrices = getStringMatrices(model);
      expect(matrices.map(matrix => [getQuestionCellHtml(matrix), getStringCellHtml(matrix)])).toEqual([["q4", "Question title"]]);
      // With page1's strings shown too, the first page is page1 (the stored state).
      model.showAllStrings = true;
      expect(getGroupNames(model)).toEqual(["page1", "page2"]);
      expect(isSingleGroupPanel(model, "page2")).toBe(false);
      expect(getStates(model, ["page1", "page2"])).toEqual(["expanded", "collapsed"]);
      // A group collapsed by hand stays collapsed over a rebuild.
      getGroupPanel(model, "page1").collapse();
      model.reset();
      expect(getGroupPanel(model, "page1").state).toBe("collapsed");
      // Used strings only again: one group, with the class.
      model.showAllStrings = false;
      expect(isSingleGroupPanel(model, "page2")).toBe(true);
    });
  });

  // A table that shows exactly one page group has no group header: the group is always shown,
  // cannot be collapsed, and the expanded state stored for its page is kept for the next time the
  // table has more groups.
  describe("single page group", () => {
    // The translation tab builds a new model each time it is activated: a page added in the
    // designer is in the next model's table.
    const addPageInDesigner = (creator: CreatorTester, pageName: string): TranslationBase => {
      creator.activeTab = "designer";
      const page = creator.survey.addNewPage(pageName);
      page.addNewQuestion("text", pageName + "q1").title = "Question on " + pageName;
      creator.activeTab = "translation";
      return getTranslationModel(creator);
    };

    test("a one-page survey: the class is set, the group is shown and has no toggle", () => {
      const model = getTranslationModel(createCreator(mode, onePageJSON));
      expect(getGroupNames(model)).toEqual(["page1"]);
      expect(model.stringsTable.isSingleGroup).toBe(true);
      const panel = getGroupPanel(model, "page1");
      expect(isSingleGroupPanel(model, "page1")).toBe(true);
      // Not collapsible: survey-core's "default" state renders the content and gives the title no
      // button role, tab stop or aria-expanded.
      expect(panel.state).toBe("default");
      expect(isGroupExpanded(model, "page1")).toBe(true);
      expect(panel.titleAriaRole).toBeUndefined();
      expect(panel.titleAriaExpanded).toBeUndefined();
      expect(panel.titleTabIndex).toBeUndefined();
      panel.toggleState();
      expect(isGroupExpanded(model, "page1")).toBe(true);
      expect(panel.state).toBe("default");
      // The region keeps the page title as its name (aria-labelledby the hidden title).
      expect(panel.ariaLabelledBy).toBe(panel.ariaTitleId);
      expect(panel.title).toBe("page1");
    });
    test("a two-page survey keeps the group headers", () => {
      const model = getTranslationModel(createCreator(mode, twoPagesJSON));
      expect(model.stringsTable.isSingleGroup).toBe(false);
      expect(isSingleGroupPanel(model, "page1")).toBe(false);
      expect(isSingleGroupPanel(model, "page2")).toBe(false);
      expect(getGroupPanel(model, "page1").state).toBe("expanded");
      expect(getGroupPanel(model, "page2").state).toBe("collapsed");
      expect(getGroupPanel(model, "page1").titleAriaExpanded).toBe("true");
      expect(getGroupPanel(model, "page2").titleAriaExpanded).toBe("false");
    });
    test("shown although its page was stored collapsed; back with two groups, the page is as it was", () => {
      const creator = createCreator(mode, twoPagesJSON);
      const model = getTranslationModel(creator);
      getGroupPanel(model, "page1").collapse();
      expect(model.stringsTable.isPageExpanded("page1")).toBe(false);
      // A page removed while the tab is open (external code, a collaborator): the table is rebuilt.
      const page2 = creator.survey.getPageByName("page2");
      creator.survey.removePage(page2);
      expect(getGroupNames(model)).toEqual(["page1"]);
      expect(isSingleGroupPanel(model, "page1")).toBe(true);
      expect(isGroupExpanded(model, "page1")).toBe(true);
      // The stored state is not overwritten.
      expect(model.stringsTable.isPageExpanded("page1")).toBe(false);
      // Two groups again: their headers and the stored state come back.
      creator.survey.addPage(page2);
      expect(getGroupNames(model)).toEqual(["page1", "page2"]);
      expect(isSingleGroupPanel(model, "page1")).toBe(false);
      expect(getGroupPanel(model, "page1").state).toBe("collapsed");
    });
    test("a page added in the designer takes the class away", () => {
      const creator = createCreator(mode, onePageJSON);
      expect(isSingleGroupPanel(getTranslationModel(creator), "page1")).toBe(true);
      const model = addPageInDesigner(creator, "page2");
      expect(getGroupNames(model)).toEqual(["page1", "page2"]);
      expect(model.stringsTable.isSingleGroup).toBe(false);
      expect(isSingleGroupPanel(model, "page1")).toBe(false);
      expect(getGroupPanel(model, "page1").state).toBe("expanded");
      expect(getGroupPanel(model, "page2").state).toBe("collapsed");
    });
    test("the page filter toggles the class, and the state stored for All Pages comes back", () => {
      const creator = createCreator(mode, twoPagesJSON);
      const model = getTranslationModel(creator);
      getGroupPanel(model, "page1").collapse();
      expect(isSingleGroupPanel(model, "page1")).toBe(false);
      model.filteredPage = creator.survey.getPageByName("page2");
      expect(getGroupNames(model)).toEqual(["page2"]);
      expect(isSingleGroupPanel(model, "page2")).toBe(true);
      expect(isGroupExpanded(model, "page2")).toBe(true);
      model.filteredPage = creator.survey.getPageByName("page1");
      expect(isSingleGroupPanel(model, "page1")).toBe(true);
      expect(isGroupExpanded(model, "page1")).toBe(true);
      model.filteredPage = null;
      expect(getGroupNames(model)).toEqual(["page1", "page2"]);
      expect(isSingleGroupPanel(model, "page1")).toBe(false);
      expect(isSingleGroupPanel(model, "page2")).toBe(false);
      expect(getGroupPanel(model, "page1").state).toBe("collapsed");
      expect(getGroupPanel(model, "page2").state).toBe("collapsed");
    });
  });

  describe("rows and cells", () => {
    test("the cell classes: Question, String, Source and Target; an element name spans its rows; the last row closes the group", () => {
      const creator = createCreator(mode, threePagesJSON);
      const model = getTranslationModel(creator);
      const root = model.stringsSurvey.css.root;
      expect(root).toContain("st-translation-table");
      expect(root).toContain("st-translation-table--pages");
      const classes = getCellClasses(findStringMatrixByContext(model, "q1", "title"));
      expect(classes[translationTableQuestionColumnName]).toContain("st-translation-table__cell--question");
      expect(classes[translationTableStringColumnName]).toContain("st-translation-table__cell--string");
      expect(classes[getDefaultLocaleName()]).toContain("st-translation-table__cell--source");
      expect(classes["de"]).toContain("st-translation-table__cell--target");
      // q2's rows: its title and two choices, the last rows of page1's group. The span: no bottom
      // border on the Question cell inside an element's rows.
      const q2 = <any>creator.survey.getQuestionByName("q2");
      const q2Matrices = [q2.locTitle, q2.choices[0].locText, q2.choices[1].locText].map(locStr => findStringMatrix(model, locStr));
      expect(getCellClass(q2Matrices[0], translationTableQuestionColumnName)).toContain("st-translation-table__cell--span");
      expect(getCellClass(q2Matrices[1], translationTableQuestionColumnName)).toContain("st-translation-table__cell--span");
      expect(getCellClass(q2Matrices[2], translationTableQuestionColumnName)).not.toContain("st-translation-table__cell--span");
      expect(getCellClass(q2Matrices[2], translationTableQuestionColumnName)).toContain("st-translation-table__cell--question");
      expect(getCellClass(q2Matrices[2], "de")).toContain("st-translation-table__cell--target");
      // The last row of the group: the group's border closes the table.
      expect(getCellClass(q2Matrices[2], "de")).toContain("st-translation-table__cell--last");
      expect(getCellClass(q2Matrices[1], "de")).not.toContain("st-translation-table__cell--last");
    });
    test("the element layout: no groups, no Question column and no single-group class", () => {
      const creator = createCreator(mode, onePageJSON);
      const model = getTranslationModel(creator);
      const table = new TranslationTable(model, { layout: "element" });
      const survey = table.createSurvey(new TranslationGroup("q2", creator.survey.getQuestionByName("q2"), model));
      expect(survey.getAllPanels()).toHaveLength(0);
      const matrices = getStringMatrices(survey);
      expect(matrices.map(getStringCellHtml)).toEqual(["Question title", "Choices: Item 1", "Choices: Item 2"]);
      expect(matrices[0].columns.map(col => col.name)).toEqual([translationTableStringColumnName, getDefaultLocaleName(), "de"]);
      expect(table.isSingleGroup).toBe(false);
    });
  });
});

test("translation table: the multiple-languages tab and the side-by-side grid render the same root and cell classes", () => {
  const getClasses = (mode: TranslationTestMode): { root: string, cells: { [columnName: string]: string } } => {
    const model = getTranslationModel(createCreator(mode, threePagesJSON));
    return { root: model.stringsSurvey.css.root, cells: getCellClasses(findStringMatrixByContext(model, "q1", "title")) };
  };
  expect(getClasses("multipleLanguages")).toEqual(getClasses("sideBySide grid"));
});

// The side panel's Actions group of both modes, and of both side-by-side views.
describe.each<{ mode: TranslationTestMode }>([
  { mode: "multipleLanguages" }, { mode: "sideBySide form" }, { mode: "sideBySide grid" }
])("translation CSV buttons, $mode", ({ mode }) => {
  const getCsvPanel = (creator: CreatorTester): PanelModel => getTranslationModel(creator).settingsSurvey.getPanelByName("translationActions");
  const getCsvToolbar = (creator: CreatorTester): any => (<any>getCsvPanel(creator)).getFooterToolbar();

  test("the Actions group holds Import from CSV and Download as CSV; the toolbar has no CSV actions", () => {
    const creator = createCreator(mode, threePagesJSON);
    expect(creator.toolbar.getActionById("svc-translation-import")).toBeFalsy();
    expect(creator.toolbar.getActionById("svc-translation-export")).toBeFalsy();
    const model = getTranslationModel(creator);
    expect((<any>model.settingsSurvey.getQuestionByName("translationActionsCaption")).html).toBe("Actions");
    expect(getCsvPanel(creator).getContainerCss()).toContain("st-language-settings__group");
    const toolbar = getCsvToolbar(creator);
    expect(toolbar.actions.map((action: any) => action.id)).toEqual(["svc-translation-import-csv", "svc-translation-download-csv"]);
    expect(toolbar.actions.map((action: any) => action.title)).toEqual(["Import from CSV", "Download as CSV"]);
    expect(toolbar.actions.map((action: any) => action.iconName)).toEqual(["icon-import-24x24", "icon-download-24x24"]);
    toolbar.actions.forEach((action: any) => expect(action.getActionBarItemCss()).toContain("sd-action--neutral sd-action--secondary sd-action--medium"));
  });
  test("the CSV buttons export and import every locale", () => {
    const creator = createCreator(mode, threePagesJSON);
    const model = getTranslationModel(creator);
    let exported = false;
    let imported = false;
    model.exportToCSVFileUI = (): void => { exported = true; };
    model.importFromCSVFileDOM = (): void => { imported = true; };
    const toolbar = getCsvToolbar(creator);
    toolbar.getActionById("svc-translation-download-csv").action();
    toolbar.getActionById("svc-translation-import-csv").action();
    expect(exported).toBeTruthy();
    expect(imported).toBeTruthy();
  });
  test("Import from CSV follows the creator's read-only state while the tab is open; Download as CSV stays enabled", () => {
    const creator = createCreator(mode, threePagesJSON);
    const toolbar = getCsvToolbar(creator);
    const importCsv = toolbar.getActionById("svc-translation-import-csv");
    const downloadCsv = toolbar.getActionById("svc-translation-download-csv");
    expect(importCsv.enabled).toBeTruthy();
    expect(downloadCsv.enabled).not.toBe(false);
    creator.readOnly = true;
    expect(importCsv.enabled).toBeFalsy();
    expect(downloadCsv.enabled).not.toBe(false);
    creator.readOnly = false;
    expect(importCsv.enabled).toBeTruthy();
    // The disposed model stops following it.
    creator.activeTab = "designer";
    creator.readOnly = true;
    expect(importCsv.enabled).toBeTruthy();
  });
});
