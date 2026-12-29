import { Base, PanelModel, Question, SurveyModel } from "survey-core";
import { getTranslationElementByKey, getTranslationElementKey } from "../../src/components/tabs/translation-tree-walk";
import { createSideBySideFormCreator, getSideBySideModel } from "./translation-test-kit";

// The form view's translate buttons of the elements in a dynamic panel template and in a matrix
// detail panel. survey.getQuestionByName and getPanelByName do not find these elements, and their
// names repeat: every owner here has a question named "name".
const templateJSON = {
  locale: "de",
  elements: [
    { type: "text", name: "name", title: { default: "Page name", de: "Seite" } },
    {
      type: "paneldynamic", name: "dp1", templateElements: [
        { type: "text", name: "name", title: "Dp1 name", description: "Dp1 description" },
        { type: "panel", name: "panel", title: "Dp1 panel", elements: [{ type: "text", name: "inPanel", title: "In panel" }] },
        { type: "paneldynamic", name: "inner", templateElements: [{ type: "text", name: "name", title: "Inner name" }] },
        {
          type: "radiogroup", name: "select", choices: [
            { value: "a", elements: [{ type: "text", name: "inChoice", title: "In choice" }, { type: "panel", name: "choicePanel", title: "Choice panel", elements: [{ type: "text", name: "deep" }] }] }
          ]
        }
      ]
    },
    {
      type: "paneldynamic", name: "dp2", templateElements: [
        { type: "text", name: "name", title: "Dp2 name" },
        { type: "panel", name: "panel", title: "Dp2 panel", elements: [{ type: "text", name: "inPanel", title: "In panel 2" }] }
      ]
    },
    {
      type: "matrixdynamic", name: "matrix", rowCount: 1, columns: [{ name: "col1" }], detailPanelMode: "underRow",
      detailElements: [
        { type: "text", name: "name", title: "Detail name" },
        { type: "panel", name: "panel", title: "Detail panel", elements: [{ type: "text", name: "inPanel", title: "In panel 3" }] }
      ]
    }
  ]
};
function createCreator(json: any = templateJSON): any {
  return createSideBySideFormCreator(JSON.parse(JSON.stringify(json)));
}
// Every question and panel of the survey, the ones in the templates included, in the JSON order.
function getElements(survey: SurveyModel): Array<Question | PanelModel> {
  return (<Array<any>>survey.getAllQuestions(false, true)).concat(survey.getAllPanels(false, true))
    .filter(el => el.name !== "col1");
}
function getByTitle(survey: SurveyModel, title: string): any {
  return getElements(survey).filter(el => (<any>el.locTitle).getLocaleText("") === title)[0];
}
function getTranslateAction(element: any): any {
  return element.getTitleActions().filter((action: any) => action.id.indexOf("svc-translate-") === 0)[0];
}

test("form view: the translate button of a template element opens the strings of this element", () => {
  const creator = createCreator();
  const model = getSideBySideModel(creator);
  // The elements of a detail panel get their title actions once a row shows it.
  (<any>model.targetSurvey.getQuestionByName("matrix")).visibleRows[0].showDetailPanel();
  const paneElements = getElements(model.targetSurvey);
  const realElements = getElements(creator.survey);
  expect(paneElements).toHaveLength(19);
  expect(realElements).toHaveLength(19);
  paneElements.forEach((element, index) => {
    const id = index + ": " + element.name;
    getTranslateAction(element).action();
    expect(!!model.elementStringsModel, id).toBe(true);
    expect(model.elementStringsModel.element === realElements[index], id).toBe(true);
    model.hideElementStringsDialog();
  });
});

test("form view: elements with the same name in different templates have states of their own", () => {
  const creator = createCreator();
  const model = getSideBySideModel(creator);
  const getCount = (title: string): number => model.getElementUntranslatedCount(getByTitle(model.targetSurvey, title));
  const getButtonTitle = (title: string): string => getTranslateAction(getByTitle(model.targetSurvey, title)).title;
  // The page question is translated, and the first template has a description as well.
  expect(["Page name", "Dp1 name", "Dp2 name", "Inner name", "Detail name"].map(getCount)).toEqual([0, 2, 1, 1, 1]);
  expect(getButtonTitle("Page name")).toBe("");
  expect(getButtonTitle("Dp1 name")).toBe("0/2");
  expect(getButtonTitle("Dp2 name")).toBe("0/1");
  getByTitle(creator.survey, "Dp1 name").locTitle.setLocaleText("de", "Dp1 Name");
  expect(["Page name", "Dp1 name", "Dp2 name", "Inner name", "Detail name"].map(getCount)).toEqual([0, 1, 1, 1, 1]);
  expect(getButtonTitle("Dp1 name")).toBe("1/2");
  expect(getButtonTitle("Dp2 name")).toBe("0/1");
});

test("form view: the dialog of a template element stays open on an edit and closes when the owner is deleted", () => {
  const creator = createCreator();
  const model = getSideBySideModel(creator);
  getTranslateAction(getByTitle(model.targetSurvey, "Dp2 name")).action();
  const real = getByTitle(creator.survey, "Dp2 name");
  real.locTitle.setLocaleText("de", "Dp2 Name");
  expect(model.elementStringsModel?.element === real).toBe(true);
  expect(getByTitle(model.targetSurvey, "Dp2 name").locTitle.getLocaleText("de")).toBe("Dp2 Name");
  creator.survey.getQuestionByName("dp2").delete();
  expect(model.elementStringsModel).toBeFalsy();
});

test("form view: a template panel with a description only has a title row with the translate button", () => {
  const creator = createCreator({
    locale: "de",
    elements: [{
      type: "paneldynamic", name: "dp", templateElements: [
        { type: "panel", name: "described", description: "Description", elements: [{ type: "text", name: "q1" }] },
        { type: "panel", name: "plain", elements: [{ type: "text", name: "q2" }] }
      ]
    }]
  });
  const model = getSideBySideModel(creator);
  [model.sourceSurvey, model.targetSurvey].forEach(pane => {
    const [described, plain] = <Array<PanelModel>>pane.getAllPanels(false, true);
    expect(described.hasTitle).toBe(true);
    expect(plain.hasTitle).toBe(false);
  });
  const [described, plain] = <Array<PanelModel>>model.targetSurvey.getAllPanels(false, true);
  expect(!!getTranslateAction(described)).toBe(true);
  expect(getTranslateAction(plain)).toBeFalsy();
});

test("form view: a template panel keeps its title row when its page is rendered later", () => {
  const creator = createCreator({
    locale: "de",
    pages: [
      { name: "page1", elements: [{ type: "text", name: "q1" }] },
      {
        name: "page2", elements: [{
          type: "paneldynamic", name: "dp", panelCount: 1, templateElements: [
            { type: "panel", name: "described", description: "Description", elements: [{ type: "text", name: "q2" }] }
          ]
        }]
      }
    ]
  });
  const model = getSideBySideModel(creator);
  model.selectedPageName = "page2";
  // The renderer does it: the dynamic panel attaches its template to the survey again.
  [model.sourceSurvey, model.targetSurvey].forEach(pane => pane.getPageByName("page2").onFirstRendering());
  [model.sourceSurvey, model.targetSurvey].forEach(pane => {
    expect((<PanelModel>pane.getAllPanels(false, true)[0]).hasTitle).toBe(true);
  });
});

test("the key of a template element is unique and resolves back to the element", () => {
  const survey = createCreator().survey;
  const elements: Array<Base> = getElements(survey);
  const keys = elements.map(el => getTranslationElementKey(el));
  expect(new Set(keys).size).toBe(elements.length);
  elements.forEach((el, index) => expect(getTranslationElementByKey(survey, keys[index]) === el, keys[index]).toBe(true));
});
