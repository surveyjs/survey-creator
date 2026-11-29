import React from "react";
import ReactDOM from "react-dom";
import TestRenderer from "react-test-renderer";
import { Base } from "survey-core";
import { ReactElementFactory } from "survey-react-ui";
import { SurveyCreator, SurveyCreatorComponent } from "../src/SurveyCreator";
import { CreatorAIPlugin } from "survey-creator-core/ai";
import "../src/ai-chat/AIChat";

// creator.layoutPanels: the generic slot a plugin docks its panel into (the AI plugin docks "svc-ai-chat-panel")
describe("Creator layout panels", () => {
  beforeAll(() => {
    ReactDOM.createPortal = jest.fn((element) => element);
  });

  test("no AI markup without a plugin", () => {
    const creator = new SurveyCreator({ showLogicTab: true });
    const renderer = TestRenderer.create(<SurveyCreatorComponent creator={creator} />);
    const ai = renderer.root.findAll(n => typeof n.props.className === "string" && n.props.className.indexOf("svc-ai-chat") > -1);
    expect(ai).toHaveLength(0);
    expect((creator as any).aiChatPanel).toBeUndefined();
  });

  test("a panel in creator.layoutPanels is rendered by its component name with its model", () => {
    const rendered: Array<any> = [];
    ReactElementFactory.Instance.registerElement("test-layout-panel", (props: any) => {
      rendered.push(props.model);
      return React.createElement("div", { className: "test-layout-panel" });
    });
    const creator = new SurveyCreator({});
    const model = new Base();
    creator.layoutPanels.push({ id: "test", component: "test-layout-panel", model: model });
    const renderer = TestRenderer.create(<SurveyCreatorComponent creator={creator} />);
    expect(renderer.root.findAll(n => n.props.className === "test-layout-panel")).toHaveLength(1);
    expect(rendered[rendered.length - 1]).toBe(model);
    TestRenderer.act(() => { creator.layoutPanels.splice(0, 1); });
    expect(renderer.root.findAll(n => n.props.className === "test-layout-panel")).toHaveLength(0);
  });

  test("the AI plugin's panel renders through the slot; dispose removes it", () => {
    const creator = new SurveyCreator({});
    const ai = new CreatorAIPlugin(creator, { serviceUrl: "http://ai.test/ai" });
    const renderer = TestRenderer.create(<SurveyCreatorComponent creator={creator} />);
    const panels = () => renderer.root.findAll(n => typeof n.props.className === "string" && n.props.className.split(" ").indexOf("svc-ai-chat-panel") > -1);
    expect(panels()).toHaveLength(0);
    TestRenderer.act(() => { ai.panel.open(); });
    expect(panels().length).toBeGreaterThan(0);
    TestRenderer.act(() => { ai.dispose(); });
    expect(panels()).toHaveLength(0);
  });
});
