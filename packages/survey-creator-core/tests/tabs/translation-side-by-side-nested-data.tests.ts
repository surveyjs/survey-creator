import { PanelModel, Question, SurveyModel } from "survey-core";
import { TranslationSideBySide } from "../../src/components/tabs/translation-side-by-side";
import { TabTranslationPlugin } from "../../src/components/tabs/translation-plugin";
import { CreatorTester } from "../creator-tester";
import "survey-core/survey.i18n";

const nestedJson = (dataNesting: string): any => ({
  locale: "de",
  dataNesting: dataNesting,
  pages: [
    {
      name: "page1",
      elements: [
        {
          type: "panel", name: "panel1", valueName: "address", title: { default: "Address", de: "Adresse" },
          elements: [
            { type: "text", name: "street", title: "Street" },
            {
              type: "panel", name: "inner", description: "Inner description",
              elements: [{ type: "text", name: "apartment", title: { default: "Apartment", de: "Wohnung" } }]
            }
          ]
        },
        { type: "text", name: "q1", title: { default: "Question 1", de: "Frage 1" } }
      ]
    }
  ]
});

function createSideBySideCreator(json: any): CreatorTester {
  const creator = new CreatorTester({ showTranslationTab: true, translationMode: "sideBySide" });
  creator.JSON = json;
  creator.activeTab = "translation";
  return creator;
}
function getModel(creator: CreatorTester): TranslationSideBySide {
  return <TranslationSideBySide>(<TabTranslationPlugin>creator.getPlugin("translation")).model;
}
// Found by the name alone, in any name scope: the tests read the same element in each mode.
function findQuestion(survey: SurveyModel, name: string): Question {
  return survey.getAllQuestions(false, true).filter(q => q.name === name)[0];
}
function findPanel(survey: SurveyModel, name: string): PanelModel {
  return <PanelModel>survey.getAllPanels(false, true).filter(p => p.name === name)[0];
}
const emptySpace = String.fromCharCode(160);

describe("the side-by-side translation view finds an element inside a nesting container (nested data, survey-library #12233)", () => {
  describe.each(["auto", "page", "none"])("dataNesting: %s", (dataNesting: string) => {
    test("the strings dialog opens for an inner question and an inner panel", () => {
      const creator = createSideBySideCreator(nestedJson(dataNesting));
      const model = getModel(creator);
      model.showQuestionStringsDialog(findQuestion(model.targetSurvey, "street"));
      expect(model.elementStringsModel.element).toBe(findQuestion(creator.survey, "street"));
      model.showPanelStringsDialog(findPanel(model.targetSurvey, "inner"));
      expect(model.elementStringsModel.element).toBe(findPanel(creator.survey, "inner"));
      model.hideElementStringsDialog();
    });
    test("the strings dialog of an inner question stays open while its strings are edited", () => {
      const creator = createSideBySideCreator(nestedJson(dataNesting));
      const model = getModel(creator);
      const street = findQuestion(creator.survey, "street");
      model.showElementStringsDialog(street);
      street.locTitle.setLocaleText("de", "Strasse");
      expect(model.elementStringsModel).toBeTruthy();
      expect(model.elementStringsModel.element).toBe(street);
      model.hideElementStringsDialog();
    });
    test("a title edited in the target pane reaches the real inner question", () => {
      const creator = createSideBySideCreator(nestedJson(dataNesting));
      const model = getModel(creator);
      findQuestion(model.targetSurvey, "street").locTitle.text = "Strasse";
      const street = findQuestion(creator.survey, "street");
      expect(street.locTitle.getLocaleText("de")).toBe("Strasse");
      expect(street.locTitle.getLocaleText("")).toBe("Street");
    });
    test("an inner element's translation counts", () => {
      const creator = createSideBySideCreator(nestedJson(dataNesting));
      const model = getModel(creator);
      const target = model.targetSurvey;
      expect(model.getElementUntranslatedCount(findQuestion(target, "street"))).toBe(1);
      expect(model.getElementTranslationState(findQuestion(target, "apartment"))).toBe("translated");
      expect(model.getElementUntranslatedCount(findPanel(target, "inner"))).toBe(1);
      findQuestion(creator.survey, "street").locTitle.setLocaleText("de", "Strasse");
      expect(model.getElementTranslationState(findQuestion(target, "street"))).toBe("translated");
    });
    test("the progress link scrolls the target pane to an inner question", () => {
      const creator = createSideBySideCreator(nestedJson(dataNesting));
      const model = getModel(creator);
      const scrolled: Array<any> = [];
      model.targetSurvey.scrollElementToTop = (element: any): void => { scrolled.push(element); };
      model.selectFirstUntranslatedString();
      expect(model.elementStringsModel.element).toBe(findQuestion(creator.survey, "street"));
      expect(scrolled).toEqual([findQuestion(model.targetSurvey, "street")]);
      model.hideElementStringsDialog();
    });
    test("the source pane keeps an empty space under the empty title of an inner panel", () => {
      const creator = createSideBySideCreator(nestedJson(dataNesting));
      const model = getModel(creator);
      expect((<any>findPanel(model.targetSurvey, "inner").locTitle).placeholder).toBe("pe.panelTitlePlaceholder");
      expect(findPanel(model.sourceSurvey, "inner").locTitle.renderedHtml).toBe(emptySpace);
    });
    test("a row of an inner panel that renders in one pane makes its counterpart render too", () => {
      const creator = createSideBySideCreator(nestedJson(dataNesting));
      const model = getModel(creator);
      const sourceRows = findPanel(model.sourceSurvey, "inner").rows;
      const targetRows = findPanel(model.targetSurvey, "inner").rows;
      expect(sourceRows).toHaveLength(1);
      targetRows[0].isNeedRender = false;
      sourceRows[0].isNeedRender = false;
      sourceRows[0].isNeedRender = true;
      expect(targetRows[0].isNeedRender).toBe(true);
    });
  });
  test("the panes pair the rows of two inner questions with one name in two containers apart", () => {
    // survey-core allows one name in two name scopes, and the Creator keeps such a JSON as it is.
    const json = nestedJson("auto");
    json.pages[0].elements.push({ type: "panel", name: "panel2", valueName: "billing", elements: [{ type: "text", name: "street", title: "Billing street" }] });
    const creator = createSideBySideCreator(json);
    const model = getModel(creator);
    [model.sourceSurvey, model.targetSurvey].forEach(survey => {
      ["panel1.street", "panel2.street"].forEach(path => {
        survey.afterRenderQuestion(survey.getQuestionByName(path), document.createElement("div"));
      });
    });
    const equalizer = model.rowEqualizer;
    expect(equalizer.hasPair("question:panel1.street")).toBe(true);
    expect(equalizer.hasPair("question:panel2.street")).toBe(true);
    expect(equalizer.getNode("question:panel1.street", 0)).not.toBe(equalizer.getNode("question:panel2.street", 0));
  });
});
