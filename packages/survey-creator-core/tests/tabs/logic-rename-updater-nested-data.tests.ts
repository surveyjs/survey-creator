import { Base, Question, SurveyModel } from "survey-core";
import { IRenameUpdaterOwner, RenameUpdater } from "../../src/components/tabs/logic-rename-updater";
import { SurveyLogic } from "../../src/components/tabs/logic";
import { EmptySurveyCreatorOptions, settings } from "../../src/creator-settings";

interface IUpdaterTester {
  updater: RenameUpdater;
  survey: SurveyModel;
  q: (name: string) => any;
  // Sets a name or valueName and tells the updater, as the creator's undo-redo controller does. survey-core calls
  // the data-key callback inside the set, before the value changes.
  change: (obj: Base, propertyName: string, value: any) => void;
}
const createUpdater = (json: any): IUpdaterTester => {
  const survey = new SurveyModel(json);
  const owner: IRenameUpdaterOwner = {
    survey,
    creatorOptions: new EmptySurveyCreatorOptions(),
    getAllQuestions: () => survey.getAllQuestions(false, true, true),
    isCreatingNewElement: () => false,
    isProcessingUndoRedo: () => false,
    runWithoutUndoRedo: (func: () => void) => func(),
    createSurveyLogic: () => new SurveyLogic(survey)
  };
  const updater = new RenameUpdater(owner);
  // the creator wires the callback the same way where it sets up the designer survey
  survey.onDataKeyChangingCallback = (el: Base, oldKey: string, newKey: string): void => updater.onDataKeyChanging(el, oldKey, newKey);
  return {
    updater, survey,
    q: (name: string): any => survey.getQuestionByName(name),
    change: (obj: Base, propertyName: string, value: any): void => {
      const oldValue = obj[propertyName];
      obj[propertyName] = value;
      updater.onNameChanged(obj, propertyName, oldValue);
    }
  };
};
const addressPanel = (extra?: any): any => Object.assign({
  type: "panel", name: "panel1", valueName: "address", elements: [
    { type: "dropdown", name: "kind", choices: ["home", "work"] },
    { type: "text", name: "street" },
    { type: "text", name: "city", valueName: "town" }
  ]
}, extra || {});
const surveyJson = (q1VisibleIf: string, extra?: any, panelExtra?: any): any => Object.assign({
  dataNesting: "auto",
  elements: [addressPanel(panelExtra), { type: "text", name: "q1", visibleIf: q1VisibleIf }]
}, extra || {});

describe("RenameUpdater (nested data, survey-library #12233)", () => {
  test("\"auto\": a question's data key changes, only the variables that read it before the change follow", () => {
    const { q, change } = createUpdater({ dataNesting: "auto", elements: [
      addressPanel({ elements: [{ type: "dropdown", name: "kind", choices: ["home"], visibleIf: "{street} = 3" }, { type: "text", name: "street" }] }),
      { type: "text", name: "street" },
      { type: "text", name: "q1", visibleIf: "{street} = 1 and {address.street} = 2" }] });
    change(q("panel1.street"), "name", "road");
    expect(q("panel1.kind").visibleIf, "inside the container").toBe("{road} = 3");
    expect(q("q1").visibleIf, "the root {street} reads the top-level street").toBe("{street} = 1 and {address.road} = 2");
  });
  test("a question's name changes while it has a valueName: nothing is rewritten; its valueName change follows", () => {
    const { q, change } = createUpdater(surveyJson("{city} = 1 and {address.town} = 2"));
    change(q("panel1.city"), "name", "place");
    expect(q("q1").visibleIf, "name").toBe("{city} = 1 and {address.town} = 2");
    change(q("panel1.place"), "valueName", "village");
    expect(q("q1").visibleIf, "valueName").toBe("{city} = 1 and {address.village} = 2");
  });
  test("a record question's name changes while it has a valueName: {panel.x} that reads another question stays", () => {
    const { q, change } = createUpdater(surveyJson("{q1} = 0", {}, { elements: [
      { type: "paneldynamic", name: "dp", templateElements: [
        { type: "text", name: "x", valueName: "v" }, { type: "text", name: "z", valueName: "x" },
        { type: "text", name: "y", visibleIf: "{panel.x} = 1 and {panel.v} = 2" }] }] }));
    const template = q("panel1.dp").template;
    change(template.getQuestionByName("x"), "name", "x2");
    expect(template.getQuestionByName("y").visibleIf).toBe("{panel.x} = 1 and {panel.v} = 2");
  });
  test("a question inside a dynamic panel or a matrix detail panel: {panel.x} and {row.x} follow, {x} that reads nothing stays", () => {
    const { q, change } = createUpdater(surveyJson("{x} = 3", {}, { elements: [
      { type: "paneldynamic", name: "dp", templateElements: [
        { type: "text", name: "x" }, { type: "text", name: "y", visibleIf: "{panel.x} = 1 and {x} = 2" }] },
      { type: "matrixdynamic", name: "md", columns: [{ name: "c" }], detailPanelMode: "underRow", detailElements: [
        { type: "text", name: "x" }, { type: "text", name: "y", visibleIf: "{row.x} = 1 and {x} = 2" }] }] }));
    const template = q("panel1.dp").template;
    change(template.getQuestionByName("x"), "name", "x2");
    expect(template.getQuestionByName("y").visibleIf, "dynamic panel").toBe("{panel.x2} = 1 and {x} = 2");
    const detail = q("panel1.md").detailPanel;
    change(detail.getQuestionByName("x"), "name", "x2");
    expect(detail.getQuestionByName("y").visibleIf, "detail panel").toBe("{row.x2} = 1 and {x} = 2");
    expect(q("q1").visibleIf, "the root").toBe("{x} = 3");
  });
  test("a question inside a dynamic panel renamed with updateExpressionsOnChanging.questionName off: {panel.x} stays", () => {
    const { q, change } = createUpdater(surveyJson("{q1} = 0", {}, { elements: [
      { type: "paneldynamic", name: "dp", templateElements: [
        { type: "text", name: "x" }, { type: "text", name: "y", visibleIf: "{panel.x} = 1" }] }] }));
    const template = q("panel1.dp").template;
    settings.logic.updateExpressionsOnChanging.questionName = false;
    try {
      change(template.getQuestionByName("x"), "name", "x2");
    } finally {
      settings.logic.updateExpressionsOnChanging.questionName = true;
    }
    expect(template.getQuestionByName("y").visibleIf).toBe("{panel.x} = 1");
  });
  test("a panel's key changes: its valueName, and its name in a by-name mode; {address.street} follows", () => {
    const byValueName = createUpdater(surveyJson("{address.street} = 1 and {street} = 2 and {address} notempty"));
    byValueName.change(byValueName.survey.getPanelByName("panel1"), "valueName", "addr");
    expect(byValueName.q("q1").visibleIf, "valueName").toBe("{addr.street} = 1 and {street} = 2 and {addr} notempty");
    const byName = createUpdater(surveyJson("{panel1.street} = 1 and {street} = 2", { dataNesting: "panel" }, { valueName: undefined }));
    byName.change(byName.survey.getPanelByName("panel1"), "name", "panelX");
    expect(byName.q("q1").visibleIf, "name in \"panel\" mode").toBe("{panelX.street} = 1 and {street} = 2");
  });
  test("a dotted key is one key: renaming the panel \"a.b\" rewrites {a.b.x}, which then reads x under a > b", () => {
    const { q, survey, change } = createUpdater({ dataNesting: "auto", elements: [
      { type: "panel", name: "a", valueName: "a", elements: [
        { type: "panel", name: "b", valueName: "b", elements: [{ type: "text", name: "x" }] }] },
      { type: "panel", name: "p2", valueName: "a.b", elements: [{ type: "text", name: "x2", valueName: "x" }] },
      { type: "text", name: "q1", visibleIf: "{a.b.x} = 1" }] });
    expect(survey.getQuestionByVariable("a.b.x").question.name).toBe("x2");
    change(survey.getAllPanels().filter(p => p.name === "p2")[0], "valueName", "zz");
    expect(q("q1").visibleIf).toBe("{zz.x} = 1");
  });
  test("a panel that starts or stops nesting rewrites nothing (no data-key callback)", () => {
    const starts = createUpdater(surveyJson("{street} = 1 and {panel1.street} = 2", {}, { valueName: undefined }));
    starts.change(starts.survey.getPanelByName("panel1"), "valueName", "address");
    expect(starts.q("q1").visibleIf, "starts").toBe("{street} = 1 and {panel1.street} = 2");
    const stops = createUpdater(surveyJson("{address.street} = 1 and {street} = 2"));
    stops.change(stops.survey.getPanelByName("panel1"), "valueName", "");
    expect(stops.q("q1").visibleIf, "stops").toBe("{address.street} = 1 and {street} = 2");
  });
  test("a renamed panel rewrites choicesFromQuestion, targetQuestion and gotoName through it; a name relative to its owner stays", () => {
    const { q, survey, change } = createUpdater({ dataNesting: "auto", pages: [
      { name: "page1", elements: [{ type: "text", name: "q1" },
        { type: "dropdown", name: "q2", choicesFromQuestion: "panel1.kind" },
        { type: "filter", name: "f", targetQuestion: "panel1.m1" }] },
      { name: "page2", elements: [addressPanel({ elements: [
        { type: "dropdown", name: "kind", choices: ["a"] }, { type: "text", name: "street" },
        { type: "matrixdynamic", name: "m1", columns: [{ name: "c1" }] },
        // relative to its owner: not through panel1's name
        { type: "dropdown", name: "kind2", choicesFromQuestion: "kind" }] })] }],
    triggers: [{ type: "skip", expression: "{q1} = 1", gotoName: "panel1.street" }] });
    change(survey.getPanelByName("panel1"), "name", "panel2");
    expect([q("q2").choicesFromQuestion, q("f").targetQuestion, survey.triggers[0]["gotoName"], q("panel2.kind2").choicesFromQuestion])
      .toEqual(["panel2.kind", "panel2.m1", "panel2.street", "kind"]);
  });
  test("a renamed panel keeps the fields of a Filter Control whose target goes through it", () => {
    const { q, survey, updater } = createUpdater({ dataNesting: "auto", pages: [
      { name: "page1", elements: [
        { type: "filter", name: "f", targetQuestion: "panel1.m1", fields: [{ name: "c1", title: "Custom" }, { name: "extra" }] },
        { type: "filter", name: "g", targetQuestion: "panel1.m1" }] },
      { name: "page2", elements: [addressPanel({ elements: [
        { type: "matrixdynamic", name: "m1", columns: [{ name: "c1" }, { name: "c2", visible: false }] }] })] }] });
    // as the undo-redo controller: the targetQuestion set inside the rename reaches the updater too
    survey.onPropertyValueChangedCallback = (name: string, oldValue: any, newValue: any, sender: Base): void => updater.onNameChanged(sender, name, oldValue);
    const before = JSON.stringify([q("f").toJSON().fields, q("g").isFieldsDefined]);
    survey.getPanelByName("panel1").name = "panel2";
    expect(q("f").targetQuestion).toBe("panel2.m1");
    expect(JSON.stringify([q("f").toJSON().fields, q("g").isFieldsDefined])).toBe(before);
  });
  test("the data-key callback with no change after it (the set threw) is applied only to the change it announced", () => {
    // The callback announces street -> road and the set does not happen. A later change by setPropertyValue (no
    // callback) then reaches the updater.
    const check = (newName: string, beforeChange?: (survey: SurveyModel) => void): string => {
      const { q, survey, updater } = createUpdater(surveyJson("{address.street} = 1", {}, { elements: [{ type: "text", name: "street" },
        { type: "paneldynamic", name: "dp", templateElements: [{ type: "text", name: "street" }] }] }));
      const street: Question = q("panel1.street");
      updater.onDataKeyChanging(street, "street", "road");
      if (!!beforeChange) beforeChange(survey);
      street.setPropertyValue("name", newName);
      updater.onNameChanged(street, "name", "street");
      return q("q1").visibleIf;
    };
    expect(check("road"), "the change the callback announced").toBe("{address.road} = 1");
    expect(check("avenue"), "a change to another key").toBe("{address.street} = 1");
    // a later callback drops it, even one that looks nothing up (a record question)
    expect(check("road", survey => survey.onDataKeyChangingCallback((<any>survey.getQuestionByName("panel1.dp")).template.getQuestionByName("street"), "street", "road")),
      "a later callback").toBe("{address.street} = 1");
  });
});
