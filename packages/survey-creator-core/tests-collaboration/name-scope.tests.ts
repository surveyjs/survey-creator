import { Serializer } from "survey-core";
import { CreatorTester } from "../tests/creator-tester";
import { SurveyLogic } from "../src/components/tabs/logic";
import { CollaborationPlugin } from "../src/plugins/collaboration";
import { logicRuleKey } from "../src/plugins/collaboration/presence";
import { IJournalRecord, JournalOp } from "../src/plugins/collaboration/journal/journal-record";

// The same name in the survey and in the templates of dynamic panels: the journal and the locks find an element by its place.
const getJSON = (): any => ({ pages: [{ name: "page1", elements: [
  { type: "text", name: "city", title: "survey" },
  { type: "paneldynamic", name: "pd1", templateElements: [{ type: "text", name: "city", title: "pd1" }, { type: "text", name: "zip", title: "zip" }] },
  { type: "paneldynamic", name: "pd2", templateElements: [{ type: "text", name: "other" }] }
] }] });
function createCreator(json: any, isPresence: boolean): { creator: CreatorTester, plugin: CollaborationPlugin } {
  const creator = new CreatorTester();
  creator.JSON = json;
  const plugin = new CollaborationPlugin(creator, isPresence ? { bar: false } : { presence: false, bar: false });
  creator.addPlugin("collaboration", plugin);
  return { creator, plugin };
}
// Every record is applied on the peer as soon as it is recorded or changed
function createLivePair(json: () => any = getJSON) {
  const a = createCreator(json(), false);
  const b = createCreator(json(), false);
  const send = (_: any, options: { record: IJournalRecord }): void => {
    b.plugin.apply(JSON.stringify([options.record])).forEach(res => expect(res.error).toBeUndefined());
  };
  a.plugin.onRecordAdded.add(send);
  a.plugin.onRecordChanged.add(send);
  return { a: a.creator, b: b.creator, pluginA: a.plugin, pluginB: b.plugin };
}
const page = (creator: CreatorTester): any => creator.survey.pages[0];
const pd = (creator: CreatorTester, name: string): any => page(creator).elements.filter((el: any) => el.name === name)[0].template;
const find = (container: any, name: string): any => container.elements.filter((el: any) => el.name === name)[0];
const titles = (container: any): Array<string> => container.elements.map((el: any) => el.name + ":" + el.title);
const move = (creator: CreatorTester, element: any, to: any, index: number): void => {
  creator.startUndoRedoTransaction("drag drop");
  creator.survey.startMovingQuestion();
  element.parent.removeElement(element);
  to.addElement(element, index);
  creator.survey.stopMovingQuestion();
  creator.stopUndoRedoTransaction();
};

describe("journal: equal names in different scopes", () => {
  const pagePath = "/pages/page1/elements";
  test("a question added to a template doesn't move the survey's question of the same name", () => {
    const { b, pluginB } = createLivePair();
    const cityB = find(page(b), "city");
    const res = pluginB.apply(<any>{ v: 1, seq: 1, timestamp: 0, op: JournalOp.ArrayChanged, payload: {
      target: pagePath + "/pd2/template/elements", added: [{ index: 0, item: { type: "text", json: { name: "city", title: "pd2" } } }], removed: [] } });
    expect(res[0].success).toBe(true);
    expect(find(page(b), "city") === cityB, "the survey's one stays").toBe(true);
    expect(titles(pd(b, "pd2"))).toEqual(["city:pd2", "other:other"]);
    expect(titles(pd(b, "pd1"))).toEqual(["city:pd1", "zip:zip"]);
  });
  test("a moved question is taken from the place it is moved from", () => {
    const { a, b, pluginA } = createLivePair();
    const cityB = find(pd(b, "pd1"), "city");
    move(a, find(pd(a, "pd1"), "city"), pd(a, "pd2"), 1);
    expect(pluginA.records.map(r => r.op)).toEqual([JournalOp.ElementMoved]);
    expect(titles(pd(b, "pd2"))).toEqual(["other:other", "city:pd1"]);
    expect(titles(pd(b, "pd1"))).toEqual(["zip:zip"]);
    expect(find(page(b), "city").title).toBe("survey");
    expect(find(pd(b, "pd2"), "city") === cityB, "the peer keeps its instance").toBe(true);
    expect(b.JSON).toEqual(a.JSON);
  });
  test("a question moved from the survey into a template leaves nothing behind", () => {
    const { a, b } = createLivePair();
    const cityB = find(page(b), "city");
    move(a, find(page(a), "city"), pd(a, "pd2"), 0);
    expect(b.JSON).toEqual(a.JSON);
    expect(find(pd(b, "pd2"), "city") === cityB, "the peer keeps its instance").toBe(true);
    a.undo();
    expect(b.JSON).toEqual(a.JSON);
    expect(titles(page(b))[0]).toBe("city:survey");
  });
  test("the page editor of the Property Grid moves a question to the survey under a free name", () => {
    const { a, b, pluginA } = createLivePair(() => ({ pages: [getJSON().pages[0], { name: "page2", elements: [{ type: "text", name: "x" }] }] }));
    const cityB = find(pd(b, "pd1"), "city");
    const json = a.JSON;
    a.selectElement(find(pd(a, "pd1"), "city"));
    (<any>a).designerPropertyGrid.survey.getQuestionByName("page").value = "page2";
    expect(titles(a.survey.pages[1])).toEqual(["x:x", "city1:pd1"]);
    expect(pluginA.records.map(r => r.op)).toEqual([JournalOp.PropertyChanged, JournalOp.ElementMoved]);
    expect(b.JSON).toEqual(a.JSON);
    expect(b.survey.pages[1].elements[1] === cityB, "the peer keeps its instance").toBe(true);
    a.undo();
    expect(a.JSON, "undo").toEqual(json);
    expect(b.JSON, "undo of the peer").toEqual(json);
    a.redo();
    expect(b.JSON, "redo").toEqual(a.JSON);
    expect(titles(b.survey.pages[1])).toEqual(["x:x", "city1:pd1"]);
  });
  test("a move finds the question that the peer has moved within its scope meanwhile", () => {
    const { b, pluginB } = createLivePair(() => ({ pages: [{ name: "page1", elements: [{ type: "paneldynamic", name: "pd1", templateElements: [{ type: "text", name: "city", title: "pd1" }] }, { type: "text", name: "city", title: "survey" }] }, { name: "page2" }, { name: "page3" }] }));
    move(b, b.survey.pages[0].elements[1], b.survey.pages[1], 0);
    const res = pluginB.apply(<any>{ v: 1, seq: 1, timestamp: 0, op: JournalOp.ElementMoved, payload: { from: pagePath, to: "/pages/page3/elements", index: 0, key: "city" } });
    expect(res[0].success).toBe(true);
    expect(titles(b.survey.pages[2])).toEqual(["city:survey"]);
    expect(b.survey.pages[1].elements).toHaveLength(0);
    expect(titles(pd(b, "pd1"))).toEqual(["city:pd1"]);
  });
  test("a move out of a deleted Dynamic Panel or matrix doesn't take the survey's question of the same name", () => {
    const { b, pluginB } = createLivePair(() => ({ pages: [{ name: "page1", elements: [{ type: "text", name: "city", title: "survey" }] }, { name: "page2" }] }));
    ["/pd1/template/elements", "/m1/detailPanel/elements"].forEach(from => {
      const res = pluginB.apply(<any>{ v: 1, seq: 1, timestamp: 0, op: JournalOp.ElementMoved, payload: { from: pagePath + from, to: "/pages/page2/elements", index: 0, key: "city" } });
      expect(res[0].success, from).toBe(false);
      expect(titles(page(b)), from).toEqual(["city:survey"]);
    });
  });
  test("records of two peers with the same number don't replace each other's questions", () => {
    const elements = (name: string, ...names: Array<string>): any => ({ name, elements: names.map(name => ({ type: "text", name })) });
    const { b, pluginB } = createLivePair(() => ({ pages: [elements("page1", "q1", "q2"), elements("page2", "q3")] }));
    const target = "/pages/page2/elements";
    pluginB.apply(<any>[
      { v: 1, seq: 1, timestamp: 0, op: JournalOp.ArrayChanged, payload: { target, added: [{ index: 1, item: { type: "text", json: { name: "added" } } }], removed: [] } },
      { v: 1, seq: 1, timestamp: 0, op: JournalOp.ElementMoved, payload: { from: pagePath, to: target, index: 1, key: "q1" } }]);
    expect(b.survey.pages[1].elements.map(el => el.name)).toEqual(["q3", "q1", "added"]);
  });
  test("a question added to a template and a deleted question of the same name are not a move", () => {
    const { a, b, pluginA } = createLivePair();
    a.survey.startMovingQuestion();
    const added = Serializer.createClass("text");
    added.fromJSON({ name: "city", title: "pd2" });
    pd(a, "pd2").addElement(added);
    a.survey.stopMovingQuestion();
    find(page(a), "city").delete(false);
    expect(pluginA.records.filter(r => r.op === JournalOp.ElementMoved)).toHaveLength(0);
    expect(titles(page(b)).map(title => title.split(":")[0])).toEqual(["pd1", "pd2"]);
    expect(titles(pd(b, "pd2"))).toEqual(["other:other", "city:pd2"]);
  });
});

describe("journal: drag and drop into a scope that has the name", () => {
  const drag = (creator: CreatorTester, moved: any, target: any): void => {
    const helper: any = creator.dragDropSurveyElements;
    helper.onDragStart.fire({ draggedElement: moved }, {});
    helper.draggedElement = moved;
    helper.parentElement = page(creator);
    helper.dropTarget = helper.dragOverIndicatorElement = target;
    helper.dragOverLocation = "bottom";
    helper.doDrop();
    helper.onDragEnd.fire({}, { draggedElement: moved, fromElement: moved });
  };
  test("a peer gets the new names of a panel and its questions", () => {
    const text = (name: string, title: string): any => ({ type: "text", name, title });
    const { a, b } = createLivePair(() => ({ pages: [{ name: "page1", elements: [
      { type: "panel", name: "p", elements: [text("x", "survey"), text("y", "survey")] },
      { type: "paneldynamic", name: "pd1", templateElements: [text("x", "pd1"), text("y", "pd1"), { type: "panel", name: "p", elements: [text("z", "pd1")] }] }] }] }));
    const panel = find(page(a), "p");
    drag(a, panel, find(pd(a, "pd1"), "y"));
    expect([panel.name].concat(titles(panel))).toEqual(["p1", "x1:survey", "y1:survey"]);
    expect(b.JSON, "drop").toEqual(a.JSON);
    a.undo();
    expect(b.JSON, "undo").toEqual(a.JSON);
    a.redo();
    expect(b.JSON, "redo").toEqual(a.JSON);
  });
  test("onGenerateNewName returns a name of the survey", () => {
    const { a, b } = createLivePair(() => ({ pages: [{ name: "page1", elements: [{ type: "text", name: "z", title: "Z" }, { type: "text", name: "q", title: "Q" },
      { type: "paneldynamic", name: "pd1", templateElements: [{ type: "text", name: "q", title: "pd1" }] }] }] }));
    a.onGenerateNewName.add((_, options) => { options.name = "z"; });
    drag(a, find(page(a), "q"), find(pd(a, "pd1"), "q"));
    expect(titles(pd(a, "pd1"))).toEqual(["q:pd1", "z1:Q"]);
    expect(b.JSON).toEqual(a.JSON);
  });
  test("a peer gets the new name and the new place", () => {
    const { a, b } = createLivePair();
    drag(a, find(page(a), "city"), find(pd(a, "pd1"), "zip"));
    expect(titles(pd(a, "pd1"))).toEqual(["city:pd1", "zip:zip", "city1:survey"]);
    expect(b.JSON).toEqual(a.JSON);
    a.undo();
    expect(titles(page(a))[0]).toBe("city:survey");
    expect(b.JSON).toEqual(a.JSON);
    a.redo();
    expect(titles(pd(a, "pd1"))).toEqual(["city:pd1", "zip:zip", "city1:survey"]);
    expect(b.JSON).toEqual(a.JSON);
  });
});

describe("locks: equal names in different scopes", () => {
  test("the same rule in two detail panels, in a column and in the survey has different keys", () => {
    const rule = (name: string): any => ({ type: "text", name, visibleIf: "{row.c1} = 1" });
    const matrix = (name: string): any => ({ type: "matrixdynamic", name, columns: [{ name: "c1" }, { name: "c2", visibleIf: "{row.c1} = 1" }],
      detailPanelMode: "underRow", detailElements: [rule("d" + name)] });
    const { creator } = createCreator({ elements: [rule("q"), matrix("m1"), matrix("m2")] }, true);
    const keys = new SurveyLogic(creator.survey).items.map(item => logicRuleKey(item));
    expect(keys.sort()).toEqual(["@m1|{row.c1} = 1", "@m2|{row.c1} = 1", "m1|{row.c1} = 1", "m2|{row.c1} = 1", "|{row.c1} = 1"]);
  });
  const holdCity = () => {
    const { creator, plugin } = createCreator(getJSON(), true);
    plugin.setClientId("b");
    const loc = "/pages/page1/elements/pd1/template/elements/city";
    plugin.upsertPeer(<any>{ clientId: "a", name: "User a", state: { tab: "designer", sel: { loc, name: "city" }, lock: true, focus: null, trLoc: null, cur: null } });
    return creator;
  };
  const createEditor = (names: Array<string>): HTMLElement => {
    const root = document.createElement("div");
    let parent = root;
    names.forEach(name => {
      const node = document.createElement("div");
      node.setAttribute("data-sv-drop-target-survey-element", name);
      parent.appendChild(node);
      parent = node;
    });
    const editor = document.createElement("span");
    editor.className = "svc-string-editor";
    editor.tabIndex = 0;
    parent.appendChild(editor);
    document.body.appendChild(root);
    return editor;
  };
  test("the caret is refused in the held question only", () => {
    const creator = holdCity();
    const held = createEditor(["page1", "pd1", "city"]);
    const free = createEditor(["page1", "city"]);
    held.focus();
    expect(document.activeElement === held, "the held one").toBe(false);
    free.focus();
    expect(document.activeElement === free, "the survey's one").toBe(true);
    creator.dispose();
    document.body.innerHTML = "";
  });
  test("undo of a step on the survey's question is allowed", () => {
    const creator = holdCity();
    creator.deleteElement(find(page(creator), "city"));
    expect(find(page(creator), "city")).toBeFalsy();
    creator.undo();
    expect(titles(page(creator))[0]).toBe("city:survey");
  });
});
