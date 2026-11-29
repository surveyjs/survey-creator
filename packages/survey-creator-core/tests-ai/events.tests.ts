import { CreatorAIPlugin } from "survey-creator-core/ai";
import { CreatorTester } from "../tests/creator-tester";
import { PropertyGridModelTester } from "../tests/property-grid/property-grid.base";
import { QuestionAdornerViewModel } from "../src/components/question";

export * from "../src/property-grid/condition-survey";
export * from "../src/components/link-value";
export * from "../src/property-grid/values";

const json = {
  pages: [{
    name: "page1", elements: [
      { type: "text", name: "age", inputType: "number" },
      { type: "dropdown", name: "country", choices: ["us", "de"] },
    ]
  }],
};
function create(options: any = {}): { creator: CreatorTester, ai: CreatorAIPlugin } {
  const creator = new CreatorTester({ showLogicTab: true });
  creator.JSON = json;
  const ai = new CreatorAIPlugin(creator, Object.assign({ serviceUrl: "http://ai.test/ai" }, options));
  return { creator, ai };
}
const shows = (action: any): boolean => !!action && action.visible;
function adornerAction(creator: CreatorTester, name: string): any {
  return new QuestionAdornerViewModel(creator, creator.survey.getQuestionByName(name), <any>{}).actionContainer.getActionById("svc-ai-element");
}
function titleAction(creator: CreatorTester, name: string, propertyName: string): any {
  const grid = new PropertyGridModelTester(creator.survey.getQuestionByName(name), creator);
  return grid.survey.getQuestionByName(propertyName).getTitleToolbar().getActionById("property-grid-ai-property");
}

describe("AI plugin events (P7 acceptance 4)", () => {
  test("onContextButtonShowing receives the entry point, the context and the property", () => {
    const { creator, ai } = create();
    const calls: Array<any> = [];
    ai.onContextButtonShowing.add((_, o) => { calls.push(Object.assign({}, o, { contextName: o.context.name })); });
    shows(creator.toolbar.getActionById("svc-ai-assistant"));
    shows(adornerAction(creator, "age"));
    shows(titleAction(creator, "country", "choices"));
    const toolbar = calls.filter(c => c.entryPoint === "toolbar")[0];
    expect(toolbar.contextName).toBe("survey");
    expect(toolbar.contextType).toBe("survey");
    expect(toolbar.tab).toBe("designer");
    expect(toolbar.visible).toBe(true);
    const element = calls.filter(c => c.entryPoint === "element")[0];
    expect(element.contextName).toBe("element");
    expect(element.element.name).toBe("age");
    const choices = calls.filter(c => c.entryPoint === "propertyTitle" && c.propertyName === "choices")[0];
    expect(choices.contextName).toBe("property:itemvalues");
    expect(choices.contextType).toBe("property");
    expect(choices.propertyKind).toBe("itemvalues");
    expect(choices.element.name).toBe("country");
  });
  test("visible = false hides one entry point only", () => {
    const { creator, ai } = create();
    ai.onContextButtonShowing.add((_, o) => { if (o.entryPoint === "element" && o.element.name === "age") o.visible = false; });
    expect(shows(adornerAction(creator, "age"))).toBe(false);
    expect(shows(adornerAction(creator, "country"))).toBe(true);
    expect(shows(creator.toolbar.getActionById("svc-ai-assistant"))).toBe(true);
    expect(shows(titleAction(creator, "country", "choices"))).toBe(true);
  });
  test("visible = true shows a button the options hid, but never one no definition fits", () => {
    const { creator, ai } = create({ elements: ["dropdown"] });
    expect(shows(adornerAction(creator, "age"))).toBe(false);
    ai.onContextButtonShowing.add((_, o) => { o.visible = true; });
    ai.refresh();
    expect(shows(adornerAction(creator, "age"))).toBe(true);
    // no definition fits "title" of a text question when the text context is gone
    ai.contexts.remove("property:text");
    expect(shows(titleAction(creator, "age", "title"))).toBe(false);
    // enabled / serviceUrl are not options the event can override
    ai.updateOptions({ enabled: false });
    expect(shows(adornerAction(creator, "country"))).toBe(false);
  });
  test("onChatOpening: context, target, suggestions, operations, placeholder; allow = false keeps it closed", () => {
    const { creator, ai } = create();
    const opened: Array<any> = [];
    ai.onChatOpening.add((_, o) => {
      opened.push(o);
      if (o.context.name === "property:itemvalues") o.allow = false;
      if (o.context.name === "element") { o.suggestions = ["Only this one"]; o.placeholder = "Ask about it"; }
    });
    adornerAction(creator, "age").action();
    const el = opened[0];
    expect(el.context.name).toBe("element");
    expect(el.contextType).toBe("element");
    expect(el.target.entryPoint).toBe("element");
    expect(el.target.element.name).toBe("age");
    expect(el.operations).toEqual(["setProperty", "select"]);
    expect(ai.panel.chat.examples).toEqual(["Only this one"]);
    expect(ai.panel.chat.placeholder).toBe("Ask about it");
    const chat = ai.panel.chat;
    titleAction(creator, "country", "choices").action();
    expect(opened[1].context.name).toBe("property:itemvalues");
    expect(ai.panel.chat).toBe(chat);
  });
});
