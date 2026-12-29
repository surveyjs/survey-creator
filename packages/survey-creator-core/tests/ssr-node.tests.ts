// @vitest-environment node
// The creator on a server: Node without a DOM, so there is no document, window, Document or ShadowRoot.
import { CreatorTester } from "./creator-tester";
import { ThemeTabPlugin } from "../src/components/tabs/theme-plugin";
import { TabTestPlugin } from "../src/components/tabs/test-plugin";
import { calculateThemeVariables } from "../src/utils/utils";
import { isDocumentOrShadowRoot } from "../src/utils/root-node";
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
