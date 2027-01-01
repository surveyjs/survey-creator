import { CreatorTester } from "../tests/creator-tester";
import { SurveyHelper } from "../src/survey-helper";
import { IPresenceState } from "../src/plugins/collaboration/presence";
import { CollaborationPlugin } from "../src/plugins/collaboration";

// A question name is unique only inside its Dynamic Panel or matrix, so several
// designer nodes may hold the same name. A peer's marker has to be on the
// element the peer is really at.

const surveyQuestion = { type: "text", name: "city" };
const panelQuestion = { type: "paneldynamic", name: "a", templateElements: [{ type: "text", name: "city" }] };
const matrixQuestion = {
  type: "matrixdynamic", name: "m", detailPanelMode: "underRow",
  columns: [{ name: "city", cellType: "text" }], detailElements: [{ type: "text", name: "city" }]
};
const PATHS = ["page1/city", "page1/a/city", "page1/m/city"];
const ORDERS: Array<[string, Array<any>]> = [
  ["the survey question goes first", [surveyQuestion, panelQuestion, matrixQuestion]],
  ["the survey question goes last", [matrixQuestion, panelQuestion, surveyQuestion]]
];

interface IDesigner {
  creator: CreatorTester;
  plugin: CollaborationPlugin;
  paths: () => Array<string>;
  node: (path: string) => HTMLElement;
  element: (path: string) => any;
  // Shows the state as a peer's one; the marked elements are returned by their paths.
  showPeer: (state: Partial<IPresenceState>) => void;
  cursorAt: () => string;
  editorsAt: () => Array<string>;
  ringsAt: () => Array<string>;
  dispose: () => void;
}

// Mounts the designer the way the renderers do: every page, panel and question
// has a node with its name, inside the node of its owner. The boxes are 100x20,
// one under another.
function createDesigner(elements: Array<any>): IDesigner {
  const creator = new CreatorTester();
  creator.JSON = { pages: [{ name: "page1", elements: elements }] };
  creator.survey.getAllQuestions().filter((q: any) => q.name === "m").forEach((q: any) => q.visibleRows[0].showDetailPanel());
  const plugin = new CollaborationPlugin(creator, { bar: false });
  creator.addPlugin("collaboration", plugin);
  const root = document.createElement("div");
  root.innerHTML = "<div id=\"scrollableDiv-designer\"></div>";
  const container = <HTMLElement>root.firstElementChild;
  container.getBoundingClientRect = () => <any>{ left: 0, top: 0, width: 100, height: 1000 };
  const nodes = new Map<string, HTMLElement>();
  const mount = (element: any, host: HTMLElement): void => {
    const node = document.createElement("div");
    if (element.name) node.setAttribute("data-sv-drop-target-survey-element", element.name);
    const css = element.isPage ? "svc-page__content" : "svc-question__content";
    node.innerHTML = "<div class=\"" + css + "\"><span class=\"svc-string-editor\"><input></span></div>";
    if (element.name) {
      const top = nodes.size * 20;
      node.getBoundingClientRect = () => <any>{ left: 0, top: top, width: 100, height: 20 };
      nodes.set(SurveyHelper.getElementPath(element).join("/"), node);
    }
    host.appendChild(node);
    SurveyHelper.getElements(element, true).filter(el => SurveyHelper.isPanelOrQuestion(el))
      .forEach(el => mount(el, <HTMLElement>node.firstElementChild));
  };
  creator.survey.pages.forEach(page => mount(page, container));
  document.body.appendChild(root);
  creator.setRootElement(root);

  const overlay = (<any>plugin.presence).overlay;
  const pathOf = (el: Element): string => {
    const owner = el.closest("[data-sv-drop-target-survey-element]");
    return Array.from(nodes.keys()).filter(path => nodes.get(path) === owner)[0];
  };
  const marked = (selector: string): Array<string> =>
    Array.from(container.querySelectorAll(selector + "[data-collab-focus]")).map(pathOf);
  return {
    creator, plugin,
    paths: () => Array.from(nodes.keys()),
    node: path => <HTMLElement>nodes.get(path),
    element: path => SurveyHelper.findElementByPath(creator.survey, path.split("/")),
    showPeer: state => {
      const peerState = { tab: "designer", sel: null, focus: null, cur: null, ...JSON.parse(JSON.stringify(state)) };
      plugin.upsertPeer({ clientId: "peer", name: "Peer", state: peerState });
      overlay.render();
    },
    cursorAt: () => {
      const style = overlay.artifacts.get("peer").cursor.style;
      if (style.display === "none") return "";
      return Array.from(nodes.keys())[Math.floor(parseInt(style.top) / 20)];
    },
    editorsAt: () => marked(".svc-string-editor"),
    ringsAt: () => marked(".svc-question__content"),
    dispose: () => {
      root.remove();
      plugin.dispose();
    }
  };
}

// The plugin resets its state, the cursor included, in the first animation frame after it is created.
// The frame can be late, so wait for it: the callbacks run in the order they are requested.
// The mouse is captured with a throttle.
async function hover(node: HTMLElement): Promise<void> {
  await new Promise(resolve => requestAnimationFrame(resolve));
  const rect = node.getBoundingClientRect();
  node.dispatchEvent(new MouseEvent("mousemove", { bubbles: true, clientX: 50, clientY: rect.top + 10 }));
  await new Promise(resolve => setTimeout(resolve, 70));
}
function focusEditor(node: HTMLElement): void {
  (<HTMLElement>node.querySelector("input")).dispatchEvent(new FocusEvent("focusin", { bubbles: true }));
}

ORDERS.forEach(([order, elements]) => {
  test("presence, equal names: a peer's cursor is on the element under the peer's mouse, " + order, async (): Promise<any> => {
    const designer = createDesigner(elements);
    try {
      const res: Array<string> = [];
      for (const path of PATHS) {
        await hover(designer.node(path));
        designer.showPeer({ cur: designer.plugin.getState().cur });
        res.push(designer.cursorAt());
      }
      expect(res).toEqual(PATHS);
    } finally {
      designer.dispose();
    }
  });
  test("presence, equal names: the editor ring is on the text the peer edits, " + order, (): any => {
    const designer = createDesigner(elements);
    try {
      PATHS.forEach(path => {
        focusEditor(designer.node(path));
        designer.showPeer({ focus: designer.plugin.getState().focus });
        expect(designer.editorsAt()).toEqual([path]);
      });
    } finally {
      designer.dispose();
    }
  });
  test("presence, equal names: the selection ring and the padlock are on the element the peer holds, " + order, (): any => {
    const designer = createDesigner(elements);
    const { creator, plugin } = designer;
    try {
      ["page1/city", "page1/a/city"].forEach(path => {
        creator.selectElement(designer.element(path));
        const sel = plugin.getState().sel;
        creator.selectElement(creator.survey);
        designer.showPeer({ sel: sel, lock: true });
        expect(designer.ringsAt()).toEqual([path]);
        expect((<Element>designer.node(path).firstElementChild).hasAttribute("data-collab-lock")).toBeTruthy();
        expect(PATHS.filter(p => plugin.presence.lockGuard.isLocked(designer.element(p)))).toEqual([path]);
        plugin.removePeer("peer");
      });
    } finally {
      designer.dispose();
    }
  });
});

test("presence, equal names: a selected column rings its matrix, not a question with the column's name", (): any => {
  const designer = createDesigner([surveyQuestion, matrixQuestion]);
  try {
    designer.showPeer({ sel: { loc: "/pages/page1/elements/m/columns/city", name: "city" } });
    expect(designer.ringsAt()).toEqual(["page1/m"]);
  } finally {
    designer.dispose();
  }
});

test("presence, equal names: an element that is not rendered here does not mark another one", async (): Promise<any> => {
  const designer = createDesigner([surveyQuestion, panelQuestion]);
  const { creator, plugin } = designer;
  try {
    const node = designer.node("page1/a/city");
    await hover(node);
    focusEditor(node);
    creator.selectElement(designer.element("page1/a/city"));
    const { cur, focus, sel } = JSON.parse(JSON.stringify(plugin.getState()));
    expect([!!cur, !!focus, !!sel]).toEqual([true, true, true]);
    // The panel is collapsed on this side
    node.remove();
    designer.showPeer({ cur: cur, focus: focus });
    expect(designer.cursorAt()).toBe("");
    expect(designer.editorsAt()).toEqual([]);
    // The nearest rendered owner stands for the selected element
    designer.showPeer({ sel: sel });
    expect(designer.ringsAt()).toEqual(["page1/a"]);
  } finally {
    designer.dispose();
  }
});

test("presence, equal names: a sender that does not share the path is resolved by name", (): any => {
  const designer = createDesigner([surveyQuestion, panelQuestion]);
  try {
    designer.showPeer({
      cur: { a: { s: "el", n: "city" }, x: 0.5, y: 0.5 },
      focus: { area: "edit", scope: "el", name: "city", idx: 0 }
    });
    expect(designer.cursorAt()).toBe("page1/city");
    expect(designer.editorsAt()).toEqual(["page1/city"]);
  } finally {
    designer.dispose();
  }
});

// The panel of a choice has a generated name: it differs between the clients.
const choiceQuestion = { type: "radiogroup", name: "r", choices: [
  { value: 1, elements: [{ type: "text", name: "c1" }, { type: "panel", name: "p", elements: [{ type: "text", name: "c2" }] }] },
  { value: 2, elements: [{ type: "text", name: "c3" }] }] };
const choiceInPanel = { type: "paneldynamic", name: "a", templateElements: [{ type: "checkbox", name: "city", choices: [{ value: 1, elements: [{ type: "text", name: "c1" }] }] }] };

test("presence, two clients: the markers are on the elements inside the choices", async (): Promise<any> => {
  const elements = [surveyQuestion, choiceQuestion, choiceInPanel];
  const isChoicePanel = (path: string): boolean => /choicePanel_\w+$/.test(path);
  // The place by the names that both clients have: the question stands for the panel of its choice
  const toCommon = (path: string): string => path.split("/").filter(name => !isChoicePanel(name)).join("/");
  const states: Array<any> = [];
  // One after another: a document has one designer
  const sender = createDesigner(elements);
  const paths = sender.paths().filter(path => path !== "page1");
  try {
    for (const path of paths) {
      await hover(sender.node(path));
      focusEditor(sender.node(path));
      states.push(JSON.parse(JSON.stringify(sender.plugin.getState())));
    }
  } finally {
    sender.dispose();
  }
  const receiver = createDesigner(elements);
  try {
    const receiverPaths = receiver.paths().filter(path => path !== "page1");
    expect(paths.filter(path => !isChoicePanel(path)).map(toCommon)).toEqual(["page1/city", "page1/r", "page1/r/c1", "page1/r/p", "page1/r/p/c2", "page1/r/c3", "page1/a", "page1/a/city", "page1/a/city/c1"]);
    expect(receiverPaths.map(toCommon)).toEqual(paths.map(toCommon));
    expect(receiverPaths.filter(isChoicePanel)).not.toEqual(paths.filter(isChoicePanel));
    paths.forEach((path, index) => {
      receiver.showPeer({ cur: states[index].cur, focus: states[index].focus });
      expect(receiver.editorsAt(), "editor, " + path).toEqual([receiverPaths[index]]);
      expect(toCommon(receiver.cursorAt()), "cursor, " + path).toBe(toCommon(path));
    });
  } finally {
    receiver.dispose();
  }
});
