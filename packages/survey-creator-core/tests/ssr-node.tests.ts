// @vitest-environment node
// The creator on a server: Node without a DOM, so there is no document, window, Document or ShadowRoot.
import { ActionContainer, Base } from "survey-core";
import { CreatorTester } from "./creator-tester";
import { SurveyCreatorModel } from "../src/creator-base";
import { editorLocalization } from "../src/editorLocalization";
import { ThemeTabPlugin } from "../src/components/tabs/theme-plugin";
import { TabTestPlugin } from "../src/components/tabs/test-plugin";
import { calculateThemeVariables } from "../src/utils/utils";
import { isDocumentOrShadowRoot } from "../src/utils/root-node";
import "../src/localization/german";
import "../src/localization/french";
import { TabDesignerPlugin } from "../src/components/tabs/designer-plugin";
import { PageAdorner } from "../src/components/page";
import { PanelAdornerViewModel } from "../src/components/panel";
import { QuestionAdornerViewModel } from "../src/components/question";
import { QuestionImageAdornerViewModel } from "../src/components/question-image";
import { QuestionRatingAdornerViewModel } from "../src/components/question-rating";
import { ImageItemValueWrapperViewModel } from "../src/components/image-item-value";
import { LogoImageViewModel } from "../src/components/header/logo-image";
import { createTranslationCreatorInMode, findStringMatrix, getSideBySideModel, getTargetCell, getTranslationModel, TranslationTestMode } from "./tabs/translation-test-kit";
export { QuestionFileEditorModel } from "../src/custom-questions/question-file";
export { QuestionSpinEditorModel } from "../src/custom-questions/question-spin-editor";
export { QuestionColorModel } from "../src/custom-questions/question-color";
export { createColor } from "../src/components/tabs/theme-custom-questions/color-alpha";
export * from "../src/components/tabs/theme-custom-questions/shadow-effects";
export * from "../src/property-grid/theme-settings";
export * from "../src/property-grid/header-settings";

function createCreator(): CreatorTester {
  const creator = new CreatorTester({ showThemeTab: true });
  creator.JSON = { elements: [{ type: "text", name: "q1" }] };
  return creator;
}

test("There is no DOM in this file", () => {
  expect(typeof document).toBe("undefined");
  expect(typeof Document).toBe("undefined");
  expect(typeof ShadowRoot).toBe("undefined");
});

test("isDocumentOrShadowRoot returns false without a DOM", () => {
  expect(isDocumentOrShadowRoot(undefined)).toBe(false);
  expect(isDocumentOrShadowRoot({})).toBe(false);
});

test("The Preview tab opens without a DOM", () => {
  const creator = createCreator();
  creator.switchTab("preview");
  expect(creator.activeTab).toBe("preview");
  const simulator = (<TabTestPlugin>creator.getPlugin("preview")).model.simulator;
  expect(() => simulator.resetZoomParameters()).not.toThrow();
});

test("The Theme tab opens unmodified without a DOM", () => {
  const creator = createCreator();
  creator.switchTab("theme");
  const plugin = <ThemeTabPlugin>creator.getPlugin("theme");
  expect(plugin.isModified).toBe(false);
  expect(plugin.themeModel.undoRedoManager.canUndo()).toBe(false);
  expect(creator.theme.cssVariables || {}).toEqual({});
});

test("calculateThemeVariables normalizes the border effects without a DOM", () => {
  expect(calculateThemeVariables({
    "--sjs2-border-effect-surface-default": "0px 1px 2px rgba(0, 0, 0, 0.15)",
    "--sjs2-border-effect-component-formbox-default": "inset 0px 1px 2px 0px rgba(0, 0, 0, 0.15), 0 3px 4px 0 #ffffff",
    "--sjs2-border-effect-empty": "",
    "--sjs2-base-unit-size": "8px"
  })).toEqual({
    "--sjs2-border-effect-surface-default": "0px 1px 2px 0px rgba(0, 0, 0, 0.15)",
    "--sjs2-border-effect-component-formbox-default": "inset 0px 1px 2px 0px rgba(0, 0, 0, 0.15),0px 3px 4px 0px #ffffff",
    "--sjs2-border-effect-empty": "",
    "--sjs2-base-unit-size": "8px"
  });
});

// CreatorTester resets the locale in its constructor, so these tests create SurveyCreatorModel.
describe("The UI locale of a new creator without a DOM", () => {
  const english = { tab: "Designer", tool: "Long Text", propertyGrid: "General" };
  const german = { tab: "Konstrukteur", tool: "Kommentar", propertyGrid: "Allgemein" };
  function getTexts(creator: SurveyCreatorModel): any {
    return {
      tab: creator.tabs.filter(tab => tab.id === "designer")[0].title,
      tool: creator.toolbox.getItemByName("comment").title,
      propertyGrid: creator["designerPropertyGrid"].survey.getPageByName("general").title
    };
  }
  beforeEach(() => { editorLocalization.currentLocale = ""; });
  afterEach(() => { editorLocalization.currentLocale = ""; });

  test("does not come from the previous creator", () => {
    const first = new SurveyCreatorModel();
    first.locale = "de";
    expect(getTexts(first)).toEqual(german);
    const second = new SurveyCreatorModel();
    expect(second.locale).toBe("");
    expect(getTexts(second)).toEqual(english);
  });
  test("is the locale of the application, whatever the previous creator set", () => {
    editorLocalization.currentLocale = "de";
    new SurveyCreatorModel().locale = "fr";
    expect(getTexts(new SurveyCreatorModel())).toEqual(german);
  });
  test("is the locale of the application when the previous creator already set the same one", () => {
    new SurveyCreatorModel().locale = "de";
    editorLocalization.currentLocale = "de";
    expect(getTexts(new SurveyCreatorModel())).toEqual(german);
  });
  test("can be set to the locale of the previous creator", () => {
    new SurveyCreatorModel().locale = "de";
    const second = new SurveyCreatorModel();
    second.locale = "de";
    expect(second.locale).toBe("de");
    expect(getTexts(second)).toEqual(german);
  });
});

describe("Element ids on a server", () => {
  const surveyJSON = {
    title: "Survey", logo: "logo.png",
    pages: [
      { name: "page1", elements: [
        { type: "text", name: "q1" },
        { type: "panel", name: "panel1", elements: [{ type: "text", name: "q2" }] },
        { type: "image", name: "image1", imageLink: "image.png" },
        { type: "imagepicker", name: "picker1", choices: [{ value: 1, imageLink: "image.png" }] },
        { type: "rating", name: "rating1" }] },
      { name: "page2", elements: [{ type: "text", name: "q3" }] }]
  };
  type Containers = { [name: string]: ActionContainer };
  const createFullCreator = (): CreatorTester => {
    const creator = new CreatorTester({ showLogicTab: true, showThemeTab: true, showJSONEditorTab: true });
    creator.JSON = JSON.parse(JSON.stringify(surveyJSON));
    return creator;
  };
  // The containers of a tab that reach the HTML, apart from the ones that a survey owns
  const getTabContainers: { [tab: string]: (creator: CreatorTester) => Containers } = {
    designer: creator => {
      const survey = creator.survey;
      const plugin = creator.getPlugin<TabDesignerPlugin>("designer");
      const picker = <any>survey.getQuestionByName("picker1");
      const question = new QuestionAdornerViewModel(creator, survey.getQuestionByName("q1"), <any>undefined);
      const page = new PageAdorner(creator, survey.pages[0]);
      const panel = new PanelAdornerViewModel(creator, <any>survey.getPanelByName("panel1"), <any>undefined);
      const image = new QuestionImageAdornerViewModel(creator, <any>survey.getQuestionByName("image1"), <any>undefined);
      const rating = new QuestionRatingAdornerViewModel(creator, <any>survey.getQuestionByName("rating1"), <any>undefined);
      const item = new ImageItemValueWrapperViewModel(creator, picker, picker.choices[0], undefined, <any>undefined);
      return {
        "tabs": creator.tabbedMenu,
        "question": question.actionContainer, "question top": question.topActionContainer,
        "page": page.actionContainer, "page top": page.topActionContainer, "page footer": page.footerActionsBar,
        "panel": panel.actionContainer, "panel add question": panel.addQuestionActionsContainer,
        "image": image.imageActionsContainer, "rating": rating.rateActionsContainer,
        "image item": item.actionsContainer, "image item top": item.topActionsContainer,
        "logo": new LogoImageViewModel(creator, <any>undefined).actionsContainer,
        "surface": plugin.model.surfaceToolbar,
        "sidebar tabs top": plugin["tabControlModel"].topToolbar, "sidebar tabs bottom": plugin["tabControlModel"].bottomToolbar
      };
    },
    preview: creator => {
      const model = (<TabTestPlugin>creator.getPlugin("preview")).model;
      return { "pages": model.pages, "test again": model.contentActionsContainer };
    },
    theme: creator => {
      const model = (<ThemeTabPlugin>creator.getPlugin("theme")).model;
      return { "pages": model.pages };
    },
    logic: creator => ({ "add new": (<any>creator.getPlugin("logic")).model.contentActionsContainer }),
    json: creator => {
      const model = (<any>creator.getPlugin("json", false)).model;
      model.text = "{ \"elements\": [{ \"type\": \"unknown\", \"name\": \"q1\" }] }";
      model.processErrors(model.text);
      return { "error": model.errorList.actions[0].data.actions };
    }
  };
  const openTab = (tab: string, creator: CreatorTester = createFullCreator()): Containers => {
    if (creator.activeTab !== tab) creator.switchTab(tab);
    return { "toolbar": creator.toolbar, "footer": creator.footerToolbar, "sidebar header": creator.sidebar.header.toolbar, ...getTabContainers[tab](creator) };
  };
  const getIds = (containers: Containers): Containers | any => {
    const res = {};
    Object.keys(containers).forEach(name => { res[name] = containers[name].getAllActions().map(action => action.renderedId); });
    return res;
  };
  const tabs = Object.keys(getTabContainers);

  test.each(tabs)("The actions of the %s tab take their ids from the creator", (tab) => {
    const containers = openTab(tab);
    const ids = getIds(containers);
    expect(ids["sidebar header"].length).toBeGreaterThan(0);
    const wrong = Object.keys(ids).filter(name => ids[name].some(id => !/^svc-sv-action_\d+$/.test(id)));
    expect(wrong).toEqual([]);
    // The toolbar and the footer share actions
    const actions = Array.from(new Set([].concat(...Object.keys(containers).map(name => containers[name].getAllActions()))));
    expect(new Set(actions.map(action => action.renderedId)).size).toBe(actions.length);
  });

  test.each(tabs)("Creators created one after the other have the same action ids in the %s tab", (tab) => {
    const ids = getIds(openTab(tab));
    Base.defaultIdGenerator.next("sv-action");
    expect(getIds(openTab(tab))).toEqual(ids);
  });

  test("Creators of two overlapping requests have the same action ids", () => {
    const creators = [createFullCreator(), createFullCreator()];
    const ids = creators.map(creator => openTab("designer", creator)).map(getIds);
    expect(ids[1]).toEqual(ids[0]);
  });

  test.each(<Array<TranslationTestMode>>["multipleLanguages", "sideBySide form", "sideBySide grid"])(
    "Creators have the same id prefixes in the Translation tab, %s", (mode) => {
      const getPrefixes = (): Array<string> => {
        const model = <any>getTranslationModel(createTranslationCreatorInMode(mode, { locale: "de", elements: [{ type: "text", name: "q1", title: { default: "Q", de: "F" } }] }));
        return [model.settingsSurvey, model.stringsSurvey, model.sourceSurvey, model.targetSurvey].filter(survey => !!survey).map(survey => survey.elementIdPrefix);
      };
      const prefixes = getPrefixes();
      expect(prefixes.length).toBeGreaterThan(1);
      expect(new Set(prefixes).size).toBe(prefixes.length);
      expect(getPrefixes()).toEqual(prefixes);
    });

  test("Successive Translation dialogs of one creator do not share element ids", () => {
    const creator = createTranslationCreatorInMode("sideBySide form", { locale: "de", elements: [{ type: "text", name: "q1", title: { default: "Question 1", de: "Frage 1" } }] });
    const model = getSideBySideModel(creator);
    const showDialog = (): string => {
      model.showQuestionStringsDialog(model.targetSurvey.getQuestionByName("q1"));
      return getTargetCell(findStringMatrix(model.elementStringsSurvey, creator.survey.getQuestionByName("q1").locTitle)).inputId;
    };
    const firstId = showDialog();
    expect(firstId).toBeTruthy();
    expect(showDialog()).not.toBe(firstId);
  });
});
