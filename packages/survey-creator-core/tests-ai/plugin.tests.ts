import { ActionContainer, settings as surveySettings } from "survey-core";
import { CreatorTester } from "../tests/creator-tester";
import { PropertyGridModelTester } from "../tests/property-grid/property-grid.base";
import { QuestionAdornerViewModel } from "../src/components/question";
import { SurveyLogicUI } from "../src/components/tabs/logic-ui";
import { CreatorAIPlugin } from "../src/plugins/ai/ai-plugin";
import { getAIChatSession } from "../src/plugins/ai/chat/ai-chat-model";

export * from "../src/property-grid/condition-survey";
export * from "../src/components/link-value";
export * from "../src/property-grid/values";

const json = {
  pages: [{
    name: "page1", elements: [
      { type: "text", name: "age", inputType: "number" },
      { type: "dropdown", name: "country", choices: ["us", "de"] },
      { type: "panel", name: "panel1", elements: [{ type: "text", name: "inner" }] },
    ]
  }],
  triggers: [{ type: "complete", expression: "{age} > 10" }],
};
const creatorEvents = ["onElementGetActions", "onPropertyEditorUpdateTitleActions", "onPropertyEditorCreated", "onLogicGetActions",
  "onSelectedElementChanged", "onActiveTabChanged"];

function adornerIds(creator: CreatorTester, name: string): Array<string> {
  const el: any = name === "page1" ? creator.survey.getPageByName(name) : creator.survey.getQuestionByName(name) || creator.survey.getPanelByName(name);
  const adorner = new QuestionAdornerViewModel(creator, el, <any>{});
  const ids = adorner.actionContainer.actions.map(a => a.id);
  adorner.dispose();
  return ids;
}
function titleIds(creator: CreatorTester, name: string, propertyName: string): Array<string> {
  const grid = new PropertyGridModelTester(creator.survey.getQuestionByName(name), creator);
  return grid.survey.getQuestionByName(propertyName).getTitleActions().map((a: any) => a.id);
}
function linkExtraIds(creator: CreatorTester, name: string, propertyName: string): Array<string> {
  const grid = new PropertyGridModelTester(creator.survey.getQuestionByName(name), creator);
  const q: any = grid.survey.getQuestionByName(propertyName);
  return (q.extraActions || []).map((a: any) => a.id);
}
function logicIds(creator: CreatorTester): { row: Array<string>, content: Array<string> } {
  const logic = new SurveyLogicUI(creator.survey, creator);
  const content = (<any>logic).createContentActions().filter((a: any) => a.visible !== false).map((a: any) => a.id);
  const row: Array<any> = [];
  creator.onLogicGetActionsCallback("row", row, () => logic.items[0]);
  return { row: row.map(a => a.id), content: content };
}
function eventCounts(creator: CreatorTester): Array<number> {
  return creatorEvents.map(name => (<any>creator)[name].length);
}

describe("AI plugin: add and remove (P7 acceptance 1, 2)", () => {
  let savedShowDialog: any;
  let dialogs: Array<any>;
  beforeEach(() => {
    savedShowDialog = surveySettings.showDialog;
    dialogs = [];
    surveySettings.showDialog = <any>((options: any) => {
      const footerToolbar = new ActionContainer();
      footerToolbar.setItems([{ id: "cancel", title: "Cancel" }, { id: "apply", title: "Apply" }]);
      const popup = { options: options, footerToolbar: footerToolbar };
      dialogs.push(popup);
      return popup;
    });
  });
  afterEach(() => { surveySettings.showDialog = savedShowDialog; });

  test("1. without the plugin: no AI action anywhere; the released expression assistant works as on master", () => {
    const creator = new CreatorTester({ showLogicTab: true });
    creator.JSON = json;
    expect((<any>creator).aiChatPanel).toBeUndefined();
    expect((<any>creator).aiServiceUrl).toBeUndefined();
    expect(creator.getPlugin("ai", false)).toBeUndefined();
    expect(creator.toolbar.getActionById("svc-ai-assistant")).toBeFalsy();
    expect(creator.layoutPanels.length).toBe(0);
    expect(adornerIds(creator, "age")).not.toContain("svc-ai-element");
    expect(titleIds(creator, "country", "choices")).not.toContain("property-grid-ai-property");
    expect(linkExtraIds(creator, "age", "defaultValue")).toEqual([]);
    expect(logicIds(creator).row).toEqual([]);
    expect(logicIds(creator).content).not.toContain("svd-logic-ai-new");
    // no handler: no expression AI button
    expect(titleIds(creator, "age", "visibleIf")).not.toContain("property-grid-expression-assistant");
    // with an onAIExpressionRequest handler: the button opens the released dialog
    creator.onAIExpressionRequest.add(() => { });
    const grid = new PropertyGridModelTester(creator.survey.getQuestionByName("age"), creator);
    const action = grid.survey.getQuestionByName("visibleIf").getTitleActions().filter((a: any) => a.id === "property-grid-expression-assistant")[0];
    expect(action).toBeDefined();
    action.action();
    expect(dialogs).toHaveLength(1);
    expect(dialogs[0].options.componentName).toBe("survey");
  });

  test("2. with the plugin every entry point shows its button; dispose removes all and leaves no handler", () => {
    const creator = new CreatorTester({ showLogicTab: true });
    creator.JSON = json;
    const before = eventCounts(creator);
    const ai = new CreatorAIPlugin(creator, { serviceUrl: "http://ai.test/ai" });
    expect(creator.getPlugin("ai")).toBe(ai);
    // toolbar + docked panel slot
    const toolbar = creator.toolbar.getActionById("svc-ai-assistant");
    expect(toolbar).toBeTruthy();
    expect(toolbar.visible).toBe(true);
    expect(creator.layoutPanels.map(p => p.component)).toEqual(["svc-ai-chat-panel"]);
    expect(creator.layoutPanels[0].model).toBe(ai.panel);
    // element adorners: question, panel, page
    expect(adornerIds(creator, "age")).toContain("svc-ai-element");
    expect(adornerIds(creator, "panel1")).toContain("svc-ai-element");
    expect(adornerIds(creator, "page1")).toContain("svc-ai-element");
    // property title action (choices) and link editor (defaultValue)
    expect(titleIds(creator, "country", "choices")).toContain("property-grid-ai-property");
    expect(linkExtraIds(creator, "age", "defaultValue")).toEqual(["property-grid-ai-property"]);
    // logic tab: row and "new item"
    const logic = logicIds(creator);
    expect(logic.row).toEqual(["svc-ai-logic-item"]);
    expect(logic.content).toContain("svd-logic-ai-new");
    // expression editor: the provider answers, the AI panel opens an expression conversation
    const grid = new PropertyGridModelTester(creator.survey.getQuestionByName("age"), creator);
    const exprAction = grid.survey.getQuestionByName("visibleIf").getTitleActions().filter((a: any) => a.id === "property-grid-expression-assistant")[0];
    expect(exprAction).toBeDefined();
    exprAction.action();
    expect(dialogs).toHaveLength(0);
    expect(getAIChatSession(creator).contextType).toBe("expression");

    ai.dispose();
    expect(creator.getPlugin("ai", false)).toBeUndefined();
    expect(creator.toolbar.getActionById("svc-ai-assistant")).toBeFalsy();
    expect(creator.layoutPanels.length).toBe(0);
    expect(creator.expressionAssistantProvider).toBeUndefined();
    expect(adornerIds(creator, "age")).not.toContain("svc-ai-element");
    expect(titleIds(creator, "country", "choices")).not.toContain("property-grid-ai-property");
    expect(linkExtraIds(creator, "age", "defaultValue")).toEqual([]);
    expect(logicIds(creator).row).toEqual([]);
    expect(logicIds(creator).content).not.toContain("svd-logic-ai-new");
    expect(titleIds(creator, "age", "visibleIf")).not.toContain("property-grid-expression-assistant");
    expect(eventCounts(creator)).toEqual(before);
  });

  test("2. creator.removePlugin(\"ai\") disposes the plugin", () => {
    const creator = new CreatorTester();
    const ai = new CreatorAIPlugin(creator, { serviceUrl: "http://ai.test/ai" });
    creator.removePlugin("ai");
    expect(ai.isDisposed).toBe(true);
    expect(creator.getPlugin("ai", false)).toBeUndefined();
    expect(creator.toolbar.getActionById("svc-ai-assistant")).toBeFalsy();
  });
});

describe("AI plugin created after the designer rendered (P8 E4 finding)", () => {
  test("adorners built before the plugin get its button; dispose removes it from them", () => {
    const creator = new CreatorTester();
    creator.JSON = json;
    const q = creator.survey.getQuestionByName("age");
    const adorner = new QuestionAdornerViewModel(creator, q, <any>{});
    const ids = () => adorner.actionContainer.actions.map(a => a.id);
    expect(ids()).not.toContain("svc-ai-element");
    const ai = new CreatorAIPlugin(creator, { serviceUrl: "http://ai.test/ai" });
    expect(ids()).toContain("svc-ai-element");
    ai.dispose();
    expect(ids()).not.toContain("svc-ai-element");
    adorner.dispose();
  });
});
