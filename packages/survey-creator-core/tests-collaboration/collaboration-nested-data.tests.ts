import { PanelModel } from "survey-core";
import { CreatorTester } from "../tests/creator-tester";
import { CollaborationPlugin } from "../src/plugins/collaboration";
import { IJournalRecord, JournalOp } from "../src/plugins/collaboration/journal/journal-record";
import { IPresencePeerEntry, IPresenceState } from "../src/plugins/collaboration/presence";

const twoAddressesJson = (dataNesting: string): any => ({
  dataNesting: dataNesting,
  pages: [
    {
      name: "page1",
      elements: [
        { type: "panel", name: "panel1", valueName: "address", elements: [{ type: "text", name: "street" }, { type: "text", name: "city" }] },
        { type: "panel", name: "panel2", valueName: "billing", elements: [{ type: "text", name: "zip" }] }
      ]
    },
    { name: "page2", elements: [{ type: "text", name: "q2" }] }
  ]
});

function wire(from: CollaborationPlugin, to: CollaborationPlugin): void {
  const send = (sender: any, options: { record: IJournalRecord }): void => {
    to.apply(JSON.stringify([options.record]));
  };
  from.onRecordAdded.add(send);
  from.onRecordChanged.add(send);
}
function makeCreators(json: any, wired: boolean = true) {
  const creatorA = new CreatorTester();
  const creatorB = new CreatorTester();
  creatorA.JSON = JSON.parse(JSON.stringify(json));
  creatorB.JSON = JSON.parse(JSON.stringify(json));
  const pluginA = new CollaborationPlugin(creatorA, { presence: false, bar: false });
  creatorA.addPlugin("collaboration", pluginA);
  const pluginB = new CollaborationPlugin(creatorB, { presence: false, bar: false });
  creatorB.addPlugin("collaboration", pluginB);
  if (wired) {
    wire(pluginA, pluginB);
    wire(pluginB, pluginA);
  }
  return { creatorA, creatorB, pluginA, pluginB };
}
// The way the designer's drag and drop moves an element: one undo transaction, one elementMoved record.
function dragInto(creator: CreatorTester, name: string, target: PanelModel): void {
  const el: any = creator.survey.getQuestionByName(name);
  creator.startUndoRedoTransaction("drag drop");
  creator.survey.startMovingQuestion();
  el.parent.elements.splice(el.parent.elements.indexOf(el), 1);
  target.elements.splice(0, 0, el);
  creator.survey.stopMovingQuestion();
  creator.stopUndoRedoTransaction();
}

const peer = (clientId: string, loc: string, name: string): IPresencePeerEntry => ({
  clientId,
  name: `User ${clientId}`,
  state: <IPresenceState>{
    tab: "designer", sel: { loc, name }, lock: true, focus: null, trLoc: null, cur: null
  }
});
function createLockCreator(json: any): { creator: CreatorTester, plugin: CollaborationPlugin } {
  const creator = new CreatorTester();
  creator.JSON = json;
  const plugin = new CollaborationPlugin(creator, { bar: false });
  creator.addPlugin("collaboration", plugin);
  plugin.setClientId("b");
  return { creator, plugin };
}
// Focuses a string editor inside the designer adorner of the named element and returns how often it was blurred.
function focusEditorOf(name: string, check: (focus: () => number) => void): void {
  const adorner = document.createElement("div");
  adorner.setAttribute("data-sv-drop-target-survey-element", name);
  const editor = document.createElement("span");
  editor.className = "svc-string-editor";
  const input = document.createElement("input");
  editor.appendChild(input);
  adorner.appendChild(editor);
  document.body.appendChild(adorner);
  try {
    let blurred = 0;
    input.blur = () => { blurred++; };
    check(() => {
      input.dispatchEvent(new FocusEvent("focusin", { bubbles: true }));
      return blurred;
    });
  } finally {
    adorner.remove();
  }
}

describe("the collaboration plugin finds an element inside a nesting container (nested data, survey-library #12233)", () => {
  test("an inner question moved into another nesting panel is applied on the peer, which keeps its instance", () => {
    const { creatorA, creatorB, pluginA } = makeCreators(twoAddressesJson("auto"));
    expect(creatorB.survey.getQuestionByName("street")).toBeFalsy();
    const streetB = creatorB.survey.getQuestionByName("panel1.street");
    dragInto(creatorA, "panel1.street", <PanelModel>creatorA.survey.getPanelByName("panel2"));
    expect(pluginA.records).toHaveLength(1);
    expect(pluginA.records[0].op).toEqual(JournalOp.ElementMoved);
    expect(creatorB.JSON).toEqual(creatorA.JSON);
    expect(creatorB.survey.getQuestionByName("panel2.street")).toBe(streetB);
  });
  test("an add record that arrives before its remove relocates the existing inner question on the peer", () => {
    ["auto", "none"].forEach(dataNesting => {
      const { creatorA, creatorB, pluginA, pluginB } = makeCreators(twoAddressesJson(dataNesting), false);
      const cityPath = dataNesting === "none" ? "city" : "panel1.city";
      const cityB = creatorB.survey.getQuestionByName(cityPath);
      // Outside an undo transaction a move is an "add here" and a "remove there" record, in either order.
      creatorA.survey.getQuestionByName(cityPath).page = creatorA.survey.pages[1];
      const records = pluginA.records.slice();
      expect(records.map(r => r.op)).toEqual([JournalOp.ArrayChanged, JournalOp.ArrayChanged]);
      pluginB.apply(JSON.stringify(records.reverse()));
      expect(creatorB.JSON).toEqual(creatorA.JSON);
      expect(creatorB.survey.getQuestionByName("city")).toBe(cityB);
    });
  });
  test("an inner panel moved to another page is applied on the peer", () => {
    const json = twoAddressesJson("auto");
    json.pages[0].elements[0].elements.push({ type: "panel", name: "inner", elements: [{ type: "text", name: "apartment" }] });
    const { creatorA, creatorB } = makeCreators(json);
    const innerB = creatorB.survey.getPanelByName("panel1.inner");
    const inner = creatorA.survey.getPanelByName("panel1.inner");
    creatorA.startUndoRedoTransaction("drag drop");
    (<any>inner.parent).elements.splice((<any>inner.parent).elements.indexOf(inner), 1);
    creatorA.survey.pages[1].elements.splice(0, 0, inner);
    creatorA.stopUndoRedoTransaction();
    expect(creatorB.JSON).toEqual(creatorA.JSON);
    expect(creatorB.survey.getPanelByName("inner")).toBe(innerB);
  });
  test("a question moved out of a dynamic panel's template is applied on the peer, which keeps its instance", () => {
    const json = twoAddressesJson("auto");
    json.pages[0].elements.push({ type: "paneldynamic", name: "dp", templateElements: [{ type: "text", name: "phone" }] });
    const { creatorA, creatorB } = makeCreators(json);
    const phoneB = creatorB.survey.getQuestionByName("dp.phone");
    dragInto(creatorA, "dp.phone", <PanelModel>creatorA.survey.getPanelByName("panel2"));
    expect(creatorB.JSON).toEqual(creatorA.JSON);
    expect(creatorB.survey.getQuestionByName("panel2.phone")).toBe(phoneB);
  });
  test("a peer does not move another container's question with the same name", () => {
    // survey-core allows one name in two name scopes, and the Creator keeps such a JSON as it is.
    const json = twoAddressesJson("auto");
    json.pages[0].elements[1].elements.push({ type: "text", name: "street" });
    json.pages[0].elements.push({ type: "panel", name: "panel3", elements: [] });
    const { creatorA, creatorB } = makeCreators(json);
    const firstStreetB = creatorB.survey.getQuestionByName("panel1.street");
    dragInto(creatorA, "panel2.street", <PanelModel>creatorA.survey.getPanelByName("panel3"));
    expect((<PanelModel>creatorA.survey.getPanelByName("panel3")).elements.map(el => el.name)).toEqual(["street"]);
    expect(creatorB.survey.getQuestionByName("panel1.street")).toBe(firstStreetB);
    expect(firstStreetB.parent.name).toBe("panel1");
  });
  test("a question moved to another page applies on the peer when pages are name scopes", () => {
    const { creatorA, creatorB } = makeCreators(twoAddressesJson("page"));
    expect(creatorB.survey.getQuestionByName("q2")).toBeFalsy();
    const q2B = creatorB.survey.getQuestionByName("page2.q2");
    dragInto(creatorA, "page2.q2", <PanelModel>creatorA.survey.getPanelByName("page1.panel2"));
    expect(creatorB.JSON).toEqual(creatorA.JSON);
    expect(creatorB.survey.getQuestionByName("page1.panel2.q2")).toBe(q2B);
  });
  test("without nesting, a question moved into another panel is applied on the peer as before", () => {
    const { creatorA, creatorB } = makeCreators(twoAddressesJson("none"));
    const streetB = creatorB.survey.getQuestionByName("street");
    dragInto(creatorA, "street", <PanelModel>creatorA.survey.getPanelByName("panel2"));
    expect(creatorB.JSON).toEqual(creatorA.JSON);
    expect(creatorB.survey.getQuestionByName("street")).toBe(streetB);
    expect(streetB.parent.name).toBe("panel2");
  });
  test("the caret is refused inside the editor of a held inner question", () => {
    const { plugin } = createLockCreator(twoAddressesJson("auto"));
    try {
      focusEditorOf("street", focus => {
        expect(focus()).toBe(0);
        plugin.upsertPeer(peer("a", "/pages/page1/elements/panel1/elements/street", "street"));
        expect(focus()).toBe(1);
      });
    } finally {
      plugin.dispose();
    }
  });
  test("without nesting, the caret is refused inside the editor of a held question in a panel as before", () => {
    const { plugin } = createLockCreator(twoAddressesJson("none"));
    try {
      focusEditorOf("street", focus => {
        expect(focus()).toBe(0);
        plugin.upsertPeer(peer("a", "/pages/page1/elements/panel1/elements/street", "street"));
        expect(focus()).toBe(1);
      });
    } finally {
      plugin.dispose();
    }
  });
});
