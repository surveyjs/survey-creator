import { settings as surveySettings, SurveyElement } from "survey-core";
import { CreatorTester } from "./creator-tester";
import { PageAdorner } from "../src/components/page";
import { QuestionAdornerViewModel } from "../src/components/question";
import { SurveyElementAdornerBase } from "../src/components/survey-element-adorner-base";

const nestedJson = {
  pages: [
    {
      name: "page1",
      elements: [
        {
          type: "panel", name: "panel1",
          elements: [
            {
              type: "panel", name: "panel2",
              elements: [{ type: "text", name: "q_inner" }]
            },
            { type: "text", name: "q_panel" }
          ]
        },
        { type: "text", name: "q_page" }
      ]
    },
    {
      name: "page2",
      elements: [{ type: "text", name: "q_page2" }]
    }
  ]
};

function createCreator() {
  const creator = new CreatorTester();
  creator.JSON = nestedJson;
  const survey = creator.survey;
  const page1 = new PageAdorner(creator, survey.pages[0]);
  const page2 = new PageAdorner(creator, survey.pages[1]);
  const panel1 = new QuestionAdornerViewModel(creator, survey.getPanelByName("panel1") as any, undefined as any);
  const panel2 = new QuestionAdornerViewModel(creator, survey.getPanelByName("panel2") as any, undefined as any);
  const qInner = new QuestionAdornerViewModel(creator, survey.getQuestionByName("q_inner"), undefined as any);
  const qPanel = new QuestionAdornerViewModel(creator, survey.getQuestionByName("q_panel"), undefined as any);
  const qPage = new QuestionAdornerViewModel(creator, survey.getQuestionByName("q_page"), undefined as any);
  const qPage2 = new QuestionAdornerViewModel(creator, survey.getQuestionByName("q_page2"), undefined as any);
  const all = { page1, page2, panel1, panel2, qInner, qPanel, qPage, qPage2 };
  return { creator, survey, adorners: all };
}

function collapsedState(adorners: { [name: string]: SurveyElementAdornerBase }) {
  const res: { [name: string]: boolean } = {};
  Object.keys(adorners).forEach(key => res[key] = !!adorners[key].collapsed);
  return res;
}

// Replaces the adorner's AnimationBoolean.sync with a stub that does not render the new state,
// emulating a running (not yet finished) expand/collapse animation. `finish` completes it as AnimationBoolean does.
function freezeAnimation(adorner: SurveyElementAdornerBase) {
  const animation = adorner["animationCollapsed"];
  const calls: Array<boolean> = [];
  animation.sync = (val: boolean) => { calls.push(val); };
  return {
    calls,
    finish: () => { animation["update"](calls[calls.length - 1]); }
  };
}

function mockRect(el: HTMLElement, rect: { top: number, left: number, bottom: number, right: number }) {
  (el as any).getBoundingClientRect = () => ({ ...rect, width: rect.right - rect.left, height: rect.bottom - rect.top, x: rect.left, y: rect.top });
}

beforeEach(() => {
  surveySettings.animationEnabled = false;
});
afterEach(() => {
  surveySettings.animationEnabled = true;
});

describe("ExpandCollapseManager: nested tree", () => {
  test("collapse-all / expand-all updates every nesting level", () => {
    const { creator, adorners } = createCreator();
    const manager = creator.expandCollapseManager;

    manager.expandCollapseElements("collapse-all", true);
    Object.keys(adorners).forEach(key => {
      expect(adorners[key].collapsed, key).toBe(true);
      expect(adorners[key].renderedCollapsed, key).toBe(true);
    });

    manager.expandCollapseElements("expand-all", false);
    Object.keys(adorners).forEach(key => {
      expect(adorners[key].collapsed, key).toBe(false);
      expect(adorners[key].renderedCollapsed, key).toBe(false);
    });
  });

  test("onElementGetExpandCollapseState is raised once per element, parents before children", () => {
    const { creator, survey } = createCreator();
    const log: Array<string> = [];
    creator.onElementGetExpandCollapseState.add((_, options) => {
      log.push(options.element.name);
    });
    creator.expandCollapseManager.expandCollapseElements("collapse-all", true);

    expect(log.slice().sort()).toEqual(
      ["page1", "page2", "panel1", "panel2", "q_inner", "q_panel", "q_page", "q_page2"].sort()
    );
    const idx = (name: string) => log.indexOf(name);
    expect(idx("page1")).toBeLessThan(idx("panel1"));
    expect(idx("page1")).toBeLessThan(idx("q_page"));
    expect(idx("panel1")).toBeLessThan(idx("panel2"));
    expect(idx("panel1")).toBeLessThan(idx("q_panel"));
    expect(idx("panel2")).toBeLessThan(idx("q_inner"));
    expect(idx("page2")).toBeLessThan(idx("q_page2"));
    expect(survey.pages.length).toBe(2);
  });

  test("event handler can override the state of nested elements", () => {
    const { creator, adorners } = createCreator();
    creator.onElementGetExpandCollapseState.add((_, options) => {
      if (options.element.name === "q_inner") options.collapsed = false;
    });
    creator.expandCollapseManager.expandCollapseElements("collapse-all", true);
    expect(adorners.panel2.collapsed).toBe(true);
    expect(adorners.qInner.collapsed).toBe(false);
    expect(adorners.qPanel.collapsed).toBe(true);
  });

  test("children are processed when a parent has no adorner", () => {
    const creator = new CreatorTester();
    creator.JSON = nestedJson;
    const survey = creator.survey;
    // no adorner for page1 and panel1
    const panel2 = new QuestionAdornerViewModel(creator, survey.getPanelByName("panel2") as any, undefined as any);
    const qInner = new QuestionAdornerViewModel(creator, survey.getQuestionByName("q_inner"), undefined as any);
    expect(SurveyElementAdornerBase.GetAdorner(survey.pages[0])).toBeFalsy();

    creator.expandCollapseManager.expandCollapseElements("collapse-all", true);
    expect(panel2.collapsed).toBe(true);
    expect(qInner.collapsed).toBe(true);
  });

  test("children are processed when a parent already has the target state", () => {
    const { creator, adorners } = createCreator();
    adorners.page1.collapsed = true;
    creator.expandCollapseManager.expandCollapseElements("collapse-all", true);
    expect(adorners.page1.collapsed).toBe(true);
    expect(adorners.panel1.collapsed).toBe(true);
    expect(adorners.panel2.collapsed).toBe(true);
    expect(adorners.qInner.collapsed).toBe(true);
    expect(adorners.qPage.collapsed).toBe(true);
  });

  test("allowExpandCollapse = false on a parent does not block its children", () => {
    const { creator, adorners } = createCreator();
    adorners.panel1.allowExpandCollapse = false;
    creator.expandCollapseManager.expandCollapseElements("collapse-all", true);
    expect(adorners.panel1.collapsed).toBeFalsy();
    expect(adorners.panel2.collapsed).toBe(true);
    expect(adorners.qPanel.collapsed).toBe(true);
  });

  test("explicit elements list: only the passed elements and the subtree built from them are affected", () => {
    const { creator, survey, adorners } = createCreator();
    const elements: Array<SurveyElement> = [survey.getPanelByName("panel2") as any, survey.getQuestionByName("q_page") as any];
    creator.expandCollapseManager.expandCollapseElements("collapse-all", true, elements);
    expect(collapsedState(adorners)).toEqual({
      page1: false, page2: false, panel1: false, panel2: true,
      qInner: false, qPanel: false, qPage: true, qPage2: false
    });
  });

  test("drag-start collapses only the passed pages, not their content", () => {
    const { creator, survey, adorners } = createCreator();
    creator.collapseAllPagesOnDragStart(survey.getQuestionByName("q_page2"));
    expect(collapsedState(adorners)).toEqual({
      page1: true, page2: false, panel1: false, panel2: false,
      qInner: false, qPanel: false, qPage: false, qPage2: false
    });
  });

  test("designerStateManager receives the state of every element", () => {
    const { creator, survey } = createCreator();
    const stateManager = creator.designerStateManager;
    expect(stateManager).toBeTruthy();
    creator.expandCollapseManager.expandCollapseElements("collapse-all", true);
    expect(stateManager.getElementState(survey.pages[0]).collapsed).toBe(true);
    expect(stateManager.getElementState(survey.getPanelByName("panel2") as any).collapsed).toBe(true);
    expect(stateManager.getElementState(survey.getQuestionByName("q_inner")).collapsed).toBe(true);
  });
});

describe("ExpandCollapseManager: lock questions", () => {
  test("locked questions keep their state on collapse-all / expand-all (nested)", () => {
    const { creator, adorners } = createCreator();
    const manager = creator.expandCollapseManager;
    manager.lockQuestions(true);

    manager.expandCollapseElements("collapse-all", true);
    expect(adorners.page1.collapsed).toBe(true);
    expect(adorners.panel1.collapsed).toBe(true);
    expect(adorners.panel2.collapsed).toBe(true);
    expect(adorners.qInner.collapsed).toBeFalsy();
    expect(adorners.qPanel.collapsed).toBeFalsy();
    expect(adorners.qPage.collapsed).toBeFalsy();

    manager.lockQuestions(false);
    manager.expandCollapseElements("collapse-all", true);
    manager.lockQuestions(true);
    manager.expandCollapseElements("expand-all", false);
    expect(adorners.page1.collapsed).toBe(false);
    expect(adorners.qInner.collapsed).toBe(true);
    expect(adorners.qPage.collapsed).toBe(true);
  });

  test("locked questions are not raised in onElementGetExpandCollapseState", () => {
    const { creator } = createCreator();
    const names: Array<string> = [];
    creator.onElementGetExpandCollapseState.add((_, options) => names.push(options.element.name));
    creator.expandCollapseManager.lockQuestions(true);
    creator.expandCollapseManager.expandCollapseElements("collapse-all", true);
    expect(names.filter(n => n.indexOf("q_") === 0)).toEqual([]);
  });
});

describe("ExpandCollapseManager: animated parent (rendered state of descendants is blocked)", () => {
  const descendantsOfPage1 = ["panel1", "panel2", "qInner", "qPanel", "qPage"];

  test("collapse: descendants get the state immediately and are rendered after the parent finished collapsing", () => {
    const { creator, adorners } = createCreator();
    const page1 = freezeAnimation(adorners.page1);

    creator.expandCollapseManager.expandCollapseElements("collapse-all", true);
    expect(adorners.page1.collapsed).toBe(true);
    expect(page1.calls).toEqual([false]);
    descendantsOfPage1.forEach(key => {
      expect(adorners[key].collapsed, key).toBe(true);
      expect(adorners[key].renderedCollapsed, key).toBe(false);
      expect(adorners[key].isRenderedCollapsedBlocked, key).toBe(true);
    });
    // other page is not blocked
    expect(adorners.qPage2.renderedCollapsed).toBe(true);
    expect(adorners.qPage2.isRenderedCollapsedBlocked).toBe(false);

    page1.finish();
    descendantsOfPage1.forEach(key => {
      expect(adorners[key].renderedCollapsed, key).toBe(true);
      expect(adorners[key].isRenderedCollapsedBlocked, key).toBe(false);
    });
  });

  test("collapse: descendants are rendered without animations on release", () => {
    surveySettings.animationEnabled = true;
    const { creator, adorners } = createCreator();
    const page1 = freezeAnimation(adorners.page1);
    const allowedOnRender: { [name: string]: boolean } = {};
    ["panel1", "panel2", "qInner"].forEach(key => {
      adorners[key].enableOnElementRerenderedEvent();
      adorners[key].registerFunctionOnPropertyValueChanged("_renderedCollapsed", () => {
        allowedOnRender[key] = adorners[key].animationAllowed;
      });
    });
    creator.expandCollapseManager.expandCollapseElements("collapse-all", true);
    expect(allowedOnRender).toEqual({});
    page1.finish();
    expect(allowedOnRender).toEqual({ panel1: false, panel2: false, qInner: false });
    expect(adorners.panel1.animationAllowed).toBe(true);
  });

  test("collapse: release happens once", () => {
    const { creator, adorners } = createCreator();
    const page1 = freezeAnimation(adorners.page1);
    creator.expandCollapseManager.expandCollapseElements("collapse-all", true);
    page1.finish();
    adorners.qPage.blockRenderedCollapsed();
    page1.finish();
    expect(adorners.qPage.isRenderedCollapsedBlocked).toBe(true);
    adorners.qPage.releaseRenderedCollapsed();
    expect(adorners.qPage.isRenderedCollapsedBlocked).toBe(false);
  });

  test("expand: descendants are expanded (without animation) before the parent", () => {
    surveySettings.animationEnabled = true;
    const { creator, adorners } = createCreator();
    creator.expandCollapseManager.expandCollapseElements("collapse-all", true);
    Object.keys(adorners).forEach(key => adorners[key].enableOnElementRerenderedEvent());

    const order: Array<string> = [];
    const allowed: { [name: string]: boolean } = {};
    Object.keys(adorners).forEach(key => {
      adorners[key].registerFunctionOnPropertyValueChanged("collapsed", () => {
        order.push(key);
        allowed[key] = adorners[key].animationAllowed;
      });
    });
    creator.expandCollapseManager.expandCollapseElements("expand-all", false);

    expect(order.indexOf("qInner")).toBeLessThan(order.indexOf("page1"));
    expect(order.indexOf("panel1")).toBeLessThan(order.indexOf("page1"));
    expect(order.indexOf("qPage2")).toBeLessThan(order.indexOf("page2"));
    expect(allowed.page1).toBe(true);
    expect(allowed.page2).toBe(true);
    expect(allowed.panel1).toBe(false);
    expect(allowed.qInner).toBe(false);
    Object.keys(adorners).forEach(key => expect(adorners[key].collapsed, key).toBe(false));
  });

  test("locked questions are respected while the parent is collapsing", () => {
    const { creator, adorners } = createCreator();
    const page1 = freezeAnimation(adorners.page1);
    creator.expandCollapseManager.lockQuestions(true);
    creator.expandCollapseManager.expandCollapseElements("collapse-all", true);
    page1.finish();
    expect(adorners.panel1.collapsed).toBe(true);
    expect(adorners.panel1.renderedCollapsed).toBe(true);
    expect(adorners.qInner.collapsed).toBeFalsy();
    expect(adorners.qInner.renderedCollapsed).toBe(false);
    expect(adorners.qPage.collapsed).toBeFalsy();
  });

  test("expand-all during a pending collapse: children stay expanded when the parent collapse settles", () => {
    const { creator, adorners } = createCreator();
    const page1 = freezeAnimation(adorners.page1);
    const manager = creator.expandCollapseManager;

    manager.expandCollapseElements("collapse-all", true);
    manager.expandCollapseElements("expand-all", false);
    expect(adorners.page1.collapsed).toBe(false);
    descendantsOfPage1.forEach(key => expect(adorners[key].collapsed, key).toBe(false));

    // AnimationBoolean settles the cancelled collapse (and then the expand)
    page1.finish();
    descendantsOfPage1.forEach(key => {
      expect(adorners[key].collapsed, key).toBe(false);
      expect(adorners[key].renderedCollapsed, key).toBe(false);
      expect(adorners[key].isRenderedCollapsedBlocked, key).toBe(false);
    });
  });

  test("button expand of a child while the parent is collapsing is rendered on release", () => {
    const { creator, adorners } = createCreator();
    const page1 = freezeAnimation(adorners.page1);
    creator.expandCollapseManager.expandCollapseElements("collapse-all", true);
    adorners.qPage["expandCollapseAction"].action();
    expect(adorners.qPage.collapsed).toBe(false);
    page1.finish();
    expect(adorners.qPage.renderedCollapsed).toBe(false);
    expect(adorners.panel1.renderedCollapsed).toBe(true);
  });
});

describe("ExpandCollapseManager: parent is already collapsing", () => {
  const clickButton = (adorner: SurveyElementAdornerBase) => adorner["expandCollapseAction"].action();

  test("collapse-all while the page is collapsing by its button: descendants are rendered after the page finished", () => {
    const { creator, adorners } = createCreator();
    const page1 = freezeAnimation(adorners.page1);
    clickButton(adorners.page1);
    expect(adorners.page1.collapsed).toBe(true);
    expect(adorners.page1.renderedCollapsed).toBe(false);

    creator.expandCollapseManager.expandCollapseElements("collapse-all", true);
    descendantsOfPage1().forEach(key => {
      expect(adorners[key].collapsed, key).toBe(true);
      expect(adorners[key].renderedCollapsed, key).toBe(false);
      expect(adorners[key].isRenderedCollapsedBlocked, key).toBe(true);
    });
    expect(adorners.qPage2.renderedCollapsed).toBe(true);

    page1.finish();
    descendantsOfPage1().forEach(key => {
      expect(adorners[key].renderedCollapsed, key).toBe(true);
      expect(adorners[key].isRenderedCollapsedBlocked, key).toBe(false);
    });
  });

  test("collapse-all while the page is collapsing by its button, then button expand: descendants render expanded state", () => {
    const { creator, adorners } = createCreator();
    const page1 = freezeAnimation(adorners.page1);
    clickButton(adorners.page1);
    creator.expandCollapseManager.expandCollapseElements("collapse-all", true);
    clickButton(adorners.page1);
    creator.expandCollapseManager.expandCollapseElements("expand-all", false);
    page1.finish();
    descendantsOfPage1().forEach(key => {
      expect(adorners[key].collapsed, key).toBe(false);
      expect(adorners[key].renderedCollapsed, key).toBe(false);
      expect(adorners[key].isRenderedCollapsedBlocked, key).toBe(false);
    });
  });

  test("two requests while the page is collapsing: descendants are released after both", () => {
    const { creator, survey, adorners } = createCreator();
    const page1 = freezeAnimation(adorners.page1);
    creator.expandCollapseManager.expandCollapseElements("collapse-all", true);
    creator.expandCollapseManager.expandCollapseElements("collapse-all", true, [survey.pages[0], survey.getQuestionByName("q_page")]);
    expect(adorners.qPage.isRenderedCollapsedBlocked).toBe(true);
    page1.finish();
    descendantsOfPage1().forEach(key => {
      expect(adorners[key].isRenderedCollapsedBlocked, key).toBe(false);
      expect(adorners[key].renderedCollapsed, key).toBe(true);
    });
  });

  test("page already rendered collapsed: descendants are updated without blocking", () => {
    const { creator, adorners } = createCreator();
    adorners.page1.collapsed = true;
    expect(adorners.page1.renderedCollapsed).toBe(true);
    creator.expandCollapseManager.expandCollapseElements("collapse-all", true);
    descendantsOfPage1().forEach(key => {
      expect(adorners[key].isRenderedCollapsedBlocked, key).toBe(false);
      expect(adorners[key].renderedCollapsed, key).toBe(true);
    });
  });

  test("a page kept collapsed by the event during expand-all while it is collapsing: descendants wait for it", () => {
    const { creator, adorners } = createCreator();
    freezeAnimation(adorners.page1);
    clickButton(adorners.page1);
    creator.onElementGetExpandCollapseState.add((_, options) => {
      if (options.element.name === "page1") options.collapsed = true;
    });
    creator.expandCollapseManager.expandCollapseElements("expand-all", false);
    expect(adorners.panel1.isRenderedCollapsedBlocked).toBe(true);
  });
});

describe("ExpandCollapseManager: descendants are released when the parent rendered state never changes", () => {
  test("parent is already rendered collapsed", () => {
    const { creator, adorners } = createCreator();
    adorners.page1["_renderedCollapsed"] = true; // e.g. the expand of the page is not rendered yet
    creator.expandCollapseManager.expandCollapseElements("collapse-all", true);
    expect(adorners.panel1.isRenderedCollapsedBlocked).toBe(false);
    expect(adorners.panel1.renderedCollapsed).toBe(true);
    expect(adorners.qPage.renderedCollapsed).toBe(true);
  });

  test("parent collapse is superseded by expand before it is rendered (debounced sync)", () => {
    surveySettings.animationEnabled = true;
    const { creator, adorners } = createCreator();
    // emulate an animated (asynchronous) sync of the parent
    adorners.page1["isExpandCollapseAnimationEnabled"] = () => true;
    adorners.page1.enableOnElementRerenderedEvent();
    creator.expandCollapseManager.expandCollapseElements("collapse-all", true);
    expect(adorners.panel1.isRenderedCollapsedBlocked).toBe(true);
    creator.expandCollapseManager.expandCollapseElements("expand-all", false);
    return Promise.resolve().then(() => {
      expect(adorners.page1.renderedCollapsed).toBe(false);
      descendantsOfPage1().forEach(key => {
        expect(adorners[key].isRenderedCollapsedBlocked, key).toBe(false);
        expect(adorners[key].renderedCollapsed, key).toBe(false);
      });
    });
  });

  test("parent is still collapsing from a previous request: its children wait for it", () => {
    const { creator, survey, adorners } = createCreator();
    const page1 = freezeAnimation(adorners.page1);
    creator.expandCollapseManager.expandCollapseElements("collapse-all", true, [survey.pages[0]]);
    expect(adorners.panel1.isRenderedCollapsedBlocked).toBe(false); // only page1 is in the request, no descendants
    creator.expandCollapseManager.expandCollapseElements("collapse-all", true);
    expect(adorners.panel1.isRenderedCollapsedBlocked).toBe(true);
    expect(adorners.panel1.renderedCollapsed).toBe(false);
    page1.finish();
    descendantsOfPage1().forEach(key => {
      expect(adorners[key].isRenderedCollapsedBlocked, key).toBe(false);
      expect(adorners[key].renderedCollapsed, key).toBe(true);
    });
  });

  test("nested collapsing parent inside a collapsing page: released in a chain", () => {
    const { creator, survey, adorners } = createCreator();
    const page1 = freezeAnimation(adorners.page1);
    creator.expandCollapseManager.expandCollapseElements("collapse-all", true);
    expect(adorners.panel2.isRenderedCollapsedBlocked).toBe(true);
    // collapse panel1's subtree again: panel1 is blocked, so its own update comes only on release
    adorners.panel1.collapsed = false;
    creator.expandCollapseManager.expandCollapseElements("collapse-all", true, [survey.getPanelByName("panel1") as any, survey.getPanelByName("panel2") as any, survey.getQuestionByName("q_inner")]);
    expect(adorners.panel2.isRenderedCollapsedBlocked).toBe(true);
    page1.finish();
    ["panel1", "panel2", "qInner"].forEach(key => {
      expect(adorners[key].isRenderedCollapsedBlocked, key).toBe(false);
      expect(adorners[key].renderedCollapsed, key).toBe(true);
    });
  });

  test("parent adorner is disposed during the animation", () => {
    const { creator, adorners } = createCreator();
    freezeAnimation(adorners.page1);
    creator.expandCollapseManager.expandCollapseElements("collapse-all", true);
    expect(adorners.panel1.isRenderedCollapsedBlocked).toBe(true);
    adorners.page1.dispose();
    descendantsOfPage1().forEach(key => {
      expect(adorners[key].isRenderedCollapsedBlocked, key).toBe(false);
      expect(adorners[key].renderedCollapsed, key).toBe(true);
    });
  });

  test("a disposed descendant adorner is released safely", () => {
    const { creator, adorners } = createCreator();
    const page1 = freezeAnimation(adorners.page1);
    creator.expandCollapseManager.expandCollapseElements("collapse-all", true);
    adorners.qPage.dispose();
    expect(() => page1.finish()).not.toThrow();
    expect(adorners.panel1.renderedCollapsed).toBe(true);
  });
});

function descendantsOfPage1() {
  return ["panel1", "panel2", "qInner", "qPanel", "qPage"];
}

describe("SurveyElementAdornerBase: expand/collapse animation is enabled only for visible elements", () => {
  function setup() {
    surveySettings.animationEnabled = true;
    const creator = new CreatorTester();
    creator.JSON = { elements: [{ type: "text", name: "q1" }] };
    const adorner = new QuestionAdornerViewModel(creator, creator.survey.getQuestionByName("q1"), undefined as any);
    adorner.enableOnElementRerenderedEvent();
    const options = adorner["getExpandCollapseAnimationOptions"]();
    const creatorRoot = document.createElement("div");
    const adornerRoot = document.createElement("div");
    mockRect(creatorRoot, { top: 0, left: 0, bottom: 500, right: 800 });
    return { creator, adorner, options, creatorRoot, adornerRoot };
  }

  test("no root elements -> disabled", () => {
    const { creator, adorner, options, creatorRoot, adornerRoot } = setup();
    expect(options.isAnimationEnabled()).toBe(false);
    creator["_rootElementValue"] = creatorRoot;
    expect(options.isAnimationEnabled()).toBe(false);
    creator["_rootElementValue"] = undefined;
    adorner.rootElement = adornerRoot;
    expect(options.isAnimationEnabled()).toBe(false);
  });

  test("inside / partially inside the creator -> enabled", () => {
    const { creator, adorner, options, creatorRoot, adornerRoot } = setup();
    creator["_rootElementValue"] = creatorRoot;
    adorner.rootElement = adornerRoot;
    mockRect(adornerRoot, { top: 100, left: 10, bottom: 200, right: 700 });
    expect(options.isAnimationEnabled()).toBe(true);
    mockRect(adornerRoot, { top: 450, left: 10, bottom: 600, right: 700 });
    expect(options.isAnimationEnabled()).toBe(true);
    mockRect(adornerRoot, { top: -100, left: 10, bottom: 1, right: 700 });
    expect(options.isAnimationEnabled()).toBe(true);
  });

  test("outside the creator -> disabled", () => {
    const { creator, adorner, options, creatorRoot, adornerRoot } = setup();
    creator["_rootElementValue"] = creatorRoot;
    adorner.rootElement = adornerRoot;
    mockRect(adornerRoot, { top: 600, left: 10, bottom: 700, right: 700 });
    expect(options.isAnimationEnabled()).toBe(false);
    mockRect(adornerRoot, { top: 500, left: 10, bottom: 700, right: 700 });
    expect(options.isAnimationEnabled()).toBe(false);
    mockRect(adornerRoot, { top: -300, left: 10, bottom: 0, right: 700 });
    expect(options.isAnimationEnabled()).toBe(false);
    mockRect(adornerRoot, { top: 100, left: 900, bottom: 200, right: 1000 });
    expect(options.isAnimationEnabled()).toBe(false);
  });

  test("the design surface scroll area is used as the visible area when available", () => {
    const { creator, adorner, options, creatorRoot, adornerRoot } = setup();
    creator["_rootElementValue"] = creatorRoot;
    const scroller = document.createElement("div");
    scroller.className = "sv-scroll__scroller";
    mockRect(scroller, { top: 100, left: 200, bottom: 400, right: 800 });
    scroller.appendChild(adornerRoot);
    creatorRoot.appendChild(scroller);
    adorner.rootElement = adornerRoot;

    mockRect(adornerRoot, { top: 150, left: 250, bottom: 250, right: 700 });
    expect(options.isAnimationEnabled()).toBe(true);
    // inside the creator, but scrolled above the design surface (behind the top toolbar)
    mockRect(adornerRoot, { top: 0, left: 250, bottom: 100, right: 700 });
    expect(options.isAnimationEnabled()).toBe(false);
    // inside the creator, but below the design surface
    mockRect(adornerRoot, { top: 420, left: 250, bottom: 480, right: 700 });
    expect(options.isAnimationEnabled()).toBe(false);
  });

  test("blocked animations / global setting still disable it for visible elements", () => {
    const { creator, adorner, options, creatorRoot, adornerRoot } = setup();
    creator["_rootElementValue"] = creatorRoot;
    adorner.rootElement = adornerRoot;
    mockRect(adornerRoot, { top: 100, left: 10, bottom: 200, right: 700 });
    adorner.blockAnimations();
    expect(options.isAnimationEnabled()).toBe(false);
    adorner.releaseAnimations();
    surveySettings.animationEnabled = false;
    expect(options.isAnimationEnabled()).toBe(false);
  });

  test("off-screen collapse is applied synchronously and does not leave expandCollapseAnimationRunning set", () => {
    const { creator, adorner, creatorRoot, adornerRoot } = setup();
    creator["_rootElementValue"] = creatorRoot;
    adorner.rootElement = adornerRoot;
    mockRect(adornerRoot, { top: 900, left: 10, bottom: 1000, right: 700 });
    expect(adorner.animationAllowed).toBe(true);

    adorner.collapsed = true;
    expect(adorner.renderedCollapsed).toBe(true);
    expect(adorner.expandCollapseAnimationRunning).toBe(false);

    adorner.collapsed = false;
    expect(adorner.renderedCollapsed).toBe(false);
    expect(adorner.expandCollapseAnimationRunning).toBe(false);
  });
});
