// @vitest-environment node
// The creator on a server: Node without a DOM, so there is no document, window, Document or ShadowRoot.
import { CreatorTester } from "./creator-tester";
import { SurveyCreatorModel } from "../src/creator-base";
import { editorLocalization } from "../src/editorLocalization";
import { ThemeTabPlugin } from "../src/components/tabs/theme-plugin";
import { TabTestPlugin } from "../src/components/tabs/test-plugin";
import { calculateThemeVariables } from "../src/utils/utils";
import { isDocumentOrShadowRoot } from "../src/utils/root-node";
import "../src/localization/german";
import "../src/localization/french";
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
