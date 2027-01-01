import { DomWindowHelper, QuestionDropdownModel } from "survey-core";
import { DefaultDark, DefaultLight } from "survey-core/themes";
import { TabDesignerPlugin } from "../../src/components/tabs/designer-plugin";
import { CreatorThemeModel } from "../../src/creator-theme/creator-theme-model";
import { CreatorThemes, PredefinedCreatorThemes, registerCreatorTheme } from "../../src/creator-theme/creator-themes";
import { CreatorTester } from "../creator-tester";
import { legacyCssVariables } from "../../src/themes/legacy-vars";
import { mockDomWindowGetComputedStyleFromInlineStyles, mockGetRGBaColorIdentity, restoreGetRGBaColorMock } from "../tabs/theme-test-mocks";

beforeEach(() => {
  mockGetRGBaColorIdentity();
  mockDomWindowGetComputedStyleFromInlineStyles();
});
afterEach(() => {
  restoreGetRGBaColorMock();
  (DomWindowHelper.getWindow as any).mockRestore?.();
});

test("onCreatorThemePropertyChanged event", (): any => {
  const creator: CreatorTester = new CreatorTester();
  const designerPlugin: TabDesignerPlugin = <TabDesignerPlugin>creator.getPlugin("designer");
  const themeModel = designerPlugin["themeModel"] as CreatorThemeModel;
  let modificationsLog = "";
  creator.onCreatorThemePropertyChanged.add((s, o) => {
    modificationsLog += `->THEME_MODIFIED ${o.name} - ${o.value}`;
  });
  expect(modificationsLog).toBe("");

  themeModel["--sjs2-color-project-brand-600"] = "#ff0000";
  expect(modificationsLog).toBe(
    "->THEME_MODIFIED --sjs2-color-project-brand-600 - #ff0000"
  );
});

test("registerCreatorTheme function", (): any => {
  const customThemeFamily = "custom";
  const customThemeFullName = "custom-light";
  const customCssVariables = {
    "--sjs2-color-project-brand-600": "red",
    "--sjs2-color-utility-surface-designer": "orange",
  };

  registerCreatorTheme({
    themeName: customThemeFamily,
    cssVariables: { ...customCssVariables }
  });

  try {
    const creator: CreatorTester = new CreatorTester();
    const designerPlugin: TabDesignerPlugin = <TabDesignerPlugin>creator.getPlugin("designer");
    const themeChooser = designerPlugin["themePropertyGridViewModel"].survey.getQuestionByName("themeName") as QuestionDropdownModel;
    expect(themeChooser.choices).toHaveLength(2);
    expect(themeChooser.choices[1].value).toBe(customThemeFamily);
    //expect(creator.creatorTheme).toBeUndefined();
    //expect(creator.themeVariables).toStrictEqual({});

    themeChooser.value = customThemeFamily;
    expect(creator.creatorTheme.themeName).toBe(customThemeFamily);
    expect(creator.creatorTheme.colorPalette).toBeUndefined();
    // themeVariables always carries the static box-shadow reset variables on top
    // of the applied theme, so only the theme's own keys are asserted here.
    expect(creator.themeVariables).toMatchObject({ ...customCssVariables });
  } finally {
    PredefinedCreatorThemes.splice(PredefinedCreatorThemes.indexOf(customThemeFamily), 1);
    delete CreatorThemes[customThemeFullName];
  }
});

test("check legacy vars has no ambiguous values", (): any => {
  const legacyVars: any = legacyCssVariables;
  const duplicatedKeys: any[] = [];
  const valuesHash: { [key: string]: boolean } = {};
  for (const key in legacyVars) {
    const value = legacyVars[key];
    if (valuesHash[value] && !duplicatedKeys.includes(key)) {
      duplicatedKeys.push(key);
    }
    valuesHash[value] = true;
  }
  expect(duplicatedKeys).toHaveLength(0);
});

describe("applyCreatorTheme and the values of the stylesheet", () => {
  const brand = CreatorThemeModel.varColorProjectBrand;
  const surface = CreatorThemeModel.varColorUtilitySurface;
  const unitSize = CreatorThemeModel.varBaseUnitSize;
  beforeEach(() => {
    mockDomWindowGetComputedStyleFromInlineStyles({ [brand]: "#19B394", [surface]: "#EDF9F7", [unitSize]: "8px" });
  });
  const getPlugin = (creator: CreatorTester): TabDesignerPlugin => creator.getPlugin<TabDesignerPlugin>("designer");
  const getThemeModel = (creator: CreatorTester): CreatorThemeModel => getPlugin(creator)["themeModel"];
  const getStyles = (creator: CreatorTester): any => ({
    root: creator.themeVariables, surface: getPlugin(creator).model.surfaceCssVariables
  });

  test("DefaultLight does not copy them into the styles", () => {
    const creator = new CreatorTester();
    const styles = getStyles(creator);
    creator.applyCreatorTheme(DefaultLight);
    expect(getStyles(creator)).toEqual(styles);
    expect(creator.themeVariables[brand]).toBeUndefined();
  });
  test("creatorTheme still has them", () => {
    const creator = new CreatorTester();
    creator.applyCreatorTheme(DefaultLight);
    expect(creator.creatorTheme.themeName).toBe("default");
    expect(creator.creatorTheme.cssVariables).toMatchObject({ [brand]: "#19B394", [surface]: "#EDF9F7" });
  });
  test("Switching from DefaultDark back to DefaultLight restores the styles", () => {
    const creator = new CreatorTester();
    const styles = getStyles(creator);
    creator.applyCreatorTheme(DefaultDark);
    expect(Object.keys(creator.themeVariables).length).toBeGreaterThan(Object.keys(styles.root).length);
    expect(getThemeModel(creator).isLight).toBe(false);
    creator.applyCreatorTheme(DefaultLight);
    expect(getStyles(creator)).toEqual(styles);
    expect(getThemeModel(creator).isLight).toBe(true);
  });
  test("The unit sizes of the design surface return to the default ones after another theme", () => {
    const creator = new CreatorTester();
    const model = getPlugin(creator).model;
    creator.applyCreatorTheme({ themeName: "custom", cssVariables: { [unitSize]: "6px" } });
    expect(model.unitDictionary[unitSize]).toBe(6);
    creator.applyCreatorTheme(DefaultLight);
    expect(model.unitDictionary[unitSize]).toBe(8);
  });
  test("A color edited after DefaultLight goes into the styles and into the saved theme", () => {
    const creator = new CreatorTester();
    creator.applyCreatorTheme(DefaultLight);
    getThemeModel(creator)[brand] = "#ff0000";
    expect(creator.themeVariables[brand]).toBe("#ff0000");
    expect(getStyles(creator).surface[brand]).toBe("#ff0000");
    expect(creator.creatorTheme.cssVariables[brand]).toBe("#ff0000");
    expect(creator.creatorTheme.cssVariables[surface]).toBeTruthy();
  });
  test("Editing a color after DefaultLight adds only this color to the styles", () => {
    const creator = new CreatorTester();
    const styles = getStyles(creator);
    creator.applyCreatorTheme(DefaultLight);
    getThemeModel(creator)[surface] = "#ff0000";
    expect(getStyles(creator)).toEqual({ root: { ...styles.root, [surface]: "#ff0000" }, surface: { ...styles.surface, [surface]: "#ff0000" } });
    expect(creator.creatorTheme.cssVariables).toMatchObject({ [brand]: "#19B394", [surface]: "#ff0000", [unitSize]: "8px" });
  });
  test("A default theme with own variables adds only these variables", () => {
    const creator = new CreatorTester();
    const styles = getStyles(creator);
    creator.applyCreatorTheme({ themeName: "default", cssVariables: { [brand]: "#ff0000" } });
    expect(getStyles(creator)).toEqual({ root: { ...styles.root, [brand]: "#ff0000" }, surface: { ...styles.surface, [brand]: "#ff0000" } });
  });
  test("The variables of a registered default theme are applied", () => {
    const savedTheme = CreatorThemes["default-light"];
    try {
      registerCreatorTheme({ themeName: "default", colorPalette: "light", cssVariables: { [brand]: "#0000ff" } });
      const creator = new CreatorTester();
      creator.applyCreatorTheme({ themeName: "default" });
      expect(creator.themeVariables[brand]).toBe("#0000ff");
    } finally {
      CreatorThemes["default-light"] = savedTheme;
    }
  });
  test("The variables that an onCreatorThemeSelected handler sets are kept", () => {
    const creator = new CreatorTester();
    creator.onCreatorThemeSelected.add(sender => { sender.themeVariables = { [brand]: "#00ff00" }; });
    creator.applyCreatorTheme(DefaultLight);
    expect(creator.themeVariables[brand]).toBe("#00ff00");
  });
});
