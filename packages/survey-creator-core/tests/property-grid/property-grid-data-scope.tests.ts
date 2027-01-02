import { JsonObjectProperty, Serializer } from "survey-core";
import { enStrings } from "../../src/localization/english";
import { CreatorTester } from "../creator-tester";

// The library registers both properties with visible: false until the feature is complete
const properties = (): Array<JsonObjectProperty> => ["dataScopeEnabled", "valueName"].map(name => Serializer.findProperty("panelbase", name));
const showProperties = (): void => {
  const [dataScopeEnabled, valueName] = properties();
  dataScopeEnabled.visible = valueName.visible = true;
  valueName.visibleIf = (obj: any): boolean => obj.dataScopeEnabled;
};
const hideProperties = (): void => {
  const [dataScopeEnabled, valueName] = properties();
  dataScopeEnabled.visible = valueName.visible = false;
  valueName.visibleIf = undefined;
};
const select = (type: "panel" | "page"): { creator: CreatorTester, obj: any, survey: any } => {
  const creator = new CreatorTester();
  creator.JSON = { pages: [{ name: "page1", elements: [{ type: "panel", name: "delivery", elements: [{ type: "text", name: "city" }] }] }, { name: "page2", elements: [{ type: "text", name: "zip" }] }] };
  const obj = type === "page" ? creator.survey.pages[1] : creator.survey.getPanelByName("delivery");
  creator.selectElement(obj);
  return { creator, obj, survey: creator["designerPropertyGrid"].survey };
};

describe("Data scope of a panel and a page in the Property Grid", () => {
  beforeEach(() => showProperties());
  afterEach(() => hideProperties());
  test.each(["panel", "page"])("both editors are in the Data category: %s", (type: any) => {
    const { survey } = select(type);
    const category = survey.getQuestionByName("dataScopeEnabled").parent;
    expect([category.name, ...category.elements.map((el: any) => el.name)]).toEqual(["data", "dataScopeEnabled", "valueName"]);
    expect(survey.getQuestionByName("dataScopeEnabled").getType()).toBe("boolean");
  });
  test.each(["panel", "page"])("valueName is shown while dataScopeEnabled is on: %s", (type: any) => {
    const { creator, obj, survey } = select(type);
    const [dataScopeEnabled, valueName] = ["dataScopeEnabled", "valueName"].map(name => survey.getQuestionByName(name));
    expect([dataScopeEnabled.isVisible, valueName.isVisible]).toEqual([true, false]);
    dataScopeEnabled.value = true;
    expect([obj.dataScopeEnabled, valueName.isVisible]).toEqual([true, true]);
    valueName.value = "bill";
    expect(obj.valueName).toBe("bill");
    creator.undo();
    creator.undo();
    expect([obj.dataScopeEnabled, obj.valueName, valueName.isVisible]).toEqual([false, "", false]);
  });
  test("titles and hints", () => {
    const hint = (type: string): string => "Stores this " + type + "'s answers in an object keyed by its name. Question names must be unique within this scope and can be reused in other scopes.";
    (["panel", "page"] as Array<"panel" | "page">).forEach(type => {
      const editor = select(type).survey.getQuestionByName("dataScopeEnabled");
      expect([editor.title, editor.description]).toEqual(["Enable data scope", hint(type)]);
    });
  });
  test("valueName of a question stays as it is", () => {
    const { creator } = select("panel");
    creator.selectElement(creator.survey.getQuestionByName("city"));
    const editor = creator["designerPropertyGrid"].survey.getQuestionByName("valueName");
    expect([editor.isVisible, editor.title, editor.description]).toEqual([true, "Join identifier", (<any>enStrings.pehelp).valueName]);
  });
});
test("Data scope properties are not in the Property Grid while the library hides them", () => {
  ["panel", "page"].forEach((type: any) => {
    const { survey } = select(type);
    expect(["dataScopeEnabled", "valueName"].map(name => survey.getQuestionByName(name))).toEqual([null, null]);
    expect(survey.getAllPanels().concat(survey.pages).some((el: any) => el.name === "data" && el.isVisible)).toBe(false);
  });
});
