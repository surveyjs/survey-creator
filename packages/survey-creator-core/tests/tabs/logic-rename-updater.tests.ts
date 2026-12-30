import { Base, ItemValue, SurveyModel } from "survey-core";
import { IRenameUpdaterOwner, RenameUpdater } from "../../src/components/tabs/logic-rename-updater";
import { SurveyLogic } from "../../src/components/tabs/logic";
import { EmptySurveyCreatorOptions, settings } from "../../src/creator-settings";
import { JournalApplier } from "../../src/plugins/collaboration/journal/journal-applier";
import { CreatorTester } from "../creator-tester";

interface IUpdaterTester {
  updater: RenameUpdater;
  state: { survey: SurveyModel, isCreating: boolean, isUndoRedo: boolean, logicCount: number, runWithoutUndoRedoCount: number };
  survey: SurveyModel;
  q: (name: string) => any;
  // Sets a name, valueName or targetQuestion and tells the updater, as the creator's undo-redo controller does.
  change: (obj: Base, propertyName: string, value: any) => void;
  // Sets an item's value and tells the updater, as the creator's notifySurveyPropertyChanged does.
  changeItemValue: (item: ItemValue, value: any) => void;
}
const createUpdater = (json: any): IUpdaterTester => {
  const state = { survey: new SurveyModel(json), isCreating: false, isUndoRedo: false, logicCount: 0, runWithoutUndoRedoCount: 0 };
  const owner: IRenameUpdaterOwner = {
    get survey(): SurveyModel { return state.survey; },
    creatorOptions: new EmptySurveyCreatorOptions(),
    getAllQuestions: () => state.survey.getAllQuestions(false, true),
    isCreatingNewElement: () => state.isCreating,
    isProcessingUndoRedo: () => state.isUndoRedo,
    runWithoutUndoRedo: (func: () => void) => { state.runWithoutUndoRedoCount++; func(); },
    createSurveyLogic: () => { state.logicCount++; return new SurveyLogic(state.survey); }
  };
  const updater = new RenameUpdater(owner);
  const res: IUpdaterTester = {
    updater, state, survey: state.survey,
    q: (name: string): any => state.survey.getQuestionByName(name),
    change: (obj: Base, propertyName: string, value: any): void => {
      const oldValue = obj[propertyName];
      obj[propertyName] = value;
      updater.onNameChanged(obj, propertyName, oldValue);
    },
    changeItemValue: (item: ItemValue, value: any): void => {
      const oldValue = item.value;
      item.value = value;
      updater.onPropertyChanged(item, "value", value, oldValue);
    }
  };
  return res;
};

describe("RenameUpdater", () => {
  test("a renamed question: its name in a visibleIf, a trigger and a calculated value", () => {
    const { q, change, survey } = createUpdater({
      elements: [{ type: "text", name: "q1" }, { type: "text", name: "q3", visibleIf: "{q1} = 1" }],
      triggers: [{ type: "setvalue", expression: "{q1} = 2", setToName: "q3", setValue: 1 }],
      calculatedValues: [{ name: "cv", expression: "{q1} + 1" }]
    });
    change(q("q1"), "name", "q2");
    expect(q("q3").visibleIf, "#1").toBe("{q2} = 1");
    expect(survey.triggers[0].expression, "#2").toBe("{q2} = 2");
    expect(survey.calculatedValues[0].expression, "#3").toBe("{q2} + 1");
  });
  test("valueName set, changed and cleared; a name under a valueName changes nothing", () => {
    const { q, change } = createUpdater({ elements: [{ type: "text", name: "q1" }, { type: "text", name: "q2", visibleIf: "{q1} = 1" }] });
    const q1 = q("q1");
    change(q1, "valueName", "v1");
    expect(q("q2").visibleIf, "#1: set").toBe("{v1} = 1");
    change(q1, "valueName", "v2");
    expect(q("q2").visibleIf, "#2: changed").toBe("{v2} = 1");
    change(q1, "valueName", "");
    expect(q("q2").visibleIf, "#3: cleared, back to the name").toBe("{q1} = 1");
    change(q1, "valueName", "v3");
    change(q1, "name", "q5");
    expect(q("q2").visibleIf, "#4: the valueName is the key").toBe("{v3} = 1");
  });
  test("a renamed matrix column: {row.col1} and {matrix.row1.col1}", () => {
    const { q, change } = createUpdater({ elements: [
      { type: "matrixdropdown", name: "matrix", rows: ["row1"], columns: [{ name: "col1" }, { name: "col2", visibleIf: "{row.col1} = 1" }] },
      { type: "text", name: "q2", visibleIf: "{matrix.row1.col1} = 1" }] });
    const matrix = q("matrix");
    change(matrix.columns[0], "name", "col3");
    expect(matrix.columns[1].visibleIf, "#1").toBe("{row.col3} = 1");
    expect(q("q2").visibleIf, "#2").toBe("{matrix.row1.col3} = 1");
  });
  test("a changed choice value, rate value and matrix row and column value", () => {
    const { q, changeItemValue } = createUpdater({ elements: [
      { type: "radiogroup", name: "q1", choices: ["item1", "item2"] },
      { type: "rating", name: "q2", rateValues: [1, 2] },
      { type: "matrix", name: "q3", rows: ["r1"], columns: ["c1"] },
      { type: "text", name: "q4", visibleIf: "{q1} = 'item1' and {q2} = 1 and {q3.r1} = 'c1'" }] });
    changeItemValue(q("q1").choices[0], "item3");
    changeItemValue(q("q2").rateValues[0], 5);
    changeItemValue(q("q3").rows[0], "r2");
    expect(q("q4").visibleIf, "#1").toBe("(({q1} = 'item3') and ({q2} = 5)) and ({q3.r2} = 'c1')");
    changeItemValue(q("q3").columns[0], "c2");
    expect(q("q4").visibleIf, "#2").toBe("(({q1} = 'item3') and ({q2} = 5)) and ({q3.r2} = 'c2')");
  });
  test("choicesFromQuestion follows a renamed select question", () => {
    const { q, change } = createUpdater({ elements: [
      { type: "dropdown", name: "q1", choices: [1] }, { type: "dropdown", name: "q2", choicesFromQuestion: "q1" },
      { type: "text", name: "t1" }, { type: "dropdown", name: "q3", choicesFromQuestion: "t1" }] });
    change(q("q1"), "name", "q5");
    expect(q("q2").choicesFromQuestion, "#1").toBe("q5");
    change(q("t1"), "name", "t2");
    expect(q("q3").choicesFromQuestion, "#2: not a select question").toBe("t1");
  });
  test("a Filter Control's targetQuestion follows its renamed target; its fields stay", () => {
    const { q, change } = createUpdater({ elements: [
      { type: "matrixdynamic", name: "m1", columns: [{ name: "a" }] },
      { type: "filter", name: "f", targetQuestion: "m1", fields: [{ name: "a", title: "A" }] }] });
    change(q("m1"), "name", "m2");
    expect(q("f").toJSON(), "#1").toEqual({ name: "f", targetQuestion: "m2", fields: [{ name: "a", title: "A" }] });
  });
  test("fields entries follow a renamed field: name, valueName and a nested {address.city} entry", () => {
    const { q, change } = createUpdater({ elements: [
      { type: "paneldynamic", name: "p", templateElements: [{ type: "text", name: "a" }, { type: "text", name: "b" },
        { type: "multipletext", name: "address", items: [{ name: "city" }] }] },
      { type: "filter", name: "f", targetQuestion: "p", fields: [{ name: "a" }, { name: "b" }, { name: "address.city" }] }] });
    const template = q("p").template;
    change(template.getQuestionByName("a"), "name", "a2");
    change(template.getQuestionByName("b"), "valueName", "bv");
    change(template.getQuestionByName("address"), "name", "addr");
    expect(q("f").toJSON().fields, "#1").toEqual([{ name: "a2" }, { name: "bv" }, { name: "addr.city" }]);
    change(template.getQuestionByName("b"), "valueName", "");
    expect(q("f").toJSON().fields, "#2: a cleared valueName").toEqual([{ name: "a2" }, { name: "b" }, { name: "addr.city" }]);
  });
  test("a new targetQuestion replaces fields; a target rename and undo or redo do not", () => {
    const { q, change, state } = createUpdater({ elements: [
      { type: "matrixdynamic", name: "m1", columns: [{ name: "a" }] },
      { type: "matrixdynamic", name: "m2", columns: [{ name: "c" }, { name: "d" }] },
      { type: "filter", name: "f", targetQuestion: "m1", fields: [{ name: "a", title: "A" }] }] });
    const f = q("f");
    change(f, "targetQuestion", "m2");
    expect(f.toJSON().fields, "#1").toEqual([{ name: "c" }, { name: "d" }]);
    expect(state.runWithoutUndoRedoCount, "#2: fields were defined").toBe(0);
    change(q("m2"), "name", "m3");
    expect([f.targetQuestion, f.toJSON().fields], "#3: a target rename").toEqual(["m3", [{ name: "c" }, { name: "d" }]]);
    state.isUndoRedo = true;
    change(f, "targetQuestion", "m1");
    expect([f.targetQuestion, f.toJSON().fields], "#4: undo or redo").toEqual(["m1", [{ name: "c" }, { name: "d" }]]);
    state.isUndoRedo = false;
    change(f, "targetQuestion", "");
    expect(f.fields.length, "#5: no target, no entries").toBe(0);
  });
  test("a new targetQuestion of fields left out writes the old target's fields first, outside undo-redo", () => {
    const { q, change, state } = createUpdater({ elements: [
      { type: "matrixdynamic", name: "m1", columns: [{ name: "a" }, { name: "b" }] },
      { type: "matrixdynamic", name: "m2", columns: [{ name: "c" }] },
      { type: "filter", name: "f", targetQuestion: "m1" }] });
    change(q("f"), "targetQuestion", "m2");
    expect(q("f").toJSON().fields, "#1").toEqual([{ name: "c" }]);
    expect(state.runWithoutUndoRedoCount, "#2").toBe(1);
  });
  test("a new targetQuestion and undo or redo, through a creator", () => {
    const creator = new CreatorTester();
    creator.JSON = { elements: [
      { type: "matrixdynamic", name: "m1", columns: [{ name: "a" }, { name: "b" }] },
      { type: "matrixdynamic", name: "m2", columns: [{ name: "c" }] },
      { type: "filter", name: "f", targetQuestion: "m1" }] };
    const f: any = creator.survey.getQuestionByName("f");
    f.targetQuestion = "m2";
    expect(f.toJSON().fields, "#1").toEqual([{ name: "c" }]);
    creator.undo();
    expect([f.targetQuestion, f.toJSON().fields], "#2: undo brings back the old target's fields, written").toEqual(["m1", [{ name: "a" }, { name: "b" }]]);
    creator.redo();
    expect([f.targetQuestion, f.toJSON().fields], "#3").toEqual(["m2", [{ name: "c" }]]);
  });
  test("a renamed filterpreset stays the defaultPreset", () => {
    const { q, change } = createUpdater({ elements: [{ type: "filter", name: "f", presets: [{ name: "a" }, { name: "b" }], defaultPreset: "a" }] });
    const f = q("f");
    change(f.presets[1], "name", "c");
    expect(f.defaultPreset, "#1: another preset").toBe("a");
    change(f.presets[0], "name", "d");
    expect(f.defaultPreset, "#2").toBe("d");
  });
  test("nothing is rewritten while a new element is created", () => {
    const { q, change, state } = createUpdater({ elements: [
      { type: "dropdown", name: "q1", choices: [1] }, { type: "dropdown", name: "q2", choicesFromQuestion: "q1", visibleIf: "{q1} = 1" }] });
    state.isCreating = true;
    change(q("q1"), "name", "q3");
    expect([q("q2").visibleIf, q("q2").choicesFromQuestion], "#1").toEqual(["{q1} = 1", "q1"]);
    expect(state.logicCount, "#2").toBe(0);
  });
  test("nothing is rewritten when the updateExpressionsOnChanging flag for the case is off", () => {
    const { q, change, changeItemValue } = createUpdater({ elements: [
      { type: "radiogroup", name: "q1", choices: ["item1"] },
      { type: "matrixdropdown", name: "matrix", rows: ["row1"], columns: [{ name: "col1" }] },
      { type: "text", name: "q4", visibleIf: "{q1} = 'item1' and {matrix.row1.col1} = 1" }] });
    const flags = settings.logic.updateExpressionsOnChanging;
    flags.questionName = false;
    flags.columnName = false;
    flags.choiceValue = false;
    try {
      changeItemValue(q("q1").choices[0], "item2");
      change(q("matrix").columns[0], "name", "col2");
      change(q("q1"), "name", "q2");
      expect(q("q4").visibleIf).toBe("{q1} = 'item1' and {matrix.row1.col1} = 1");
    } finally {
      flags.questionName = true;
      flags.columnName = true;
      flags.choiceValue = true;
    }
  });
  test("a deleted question leaves expressions; updateExpressionsOnDeleting.question on and off", () => {
    const { q, updater, state } = createUpdater({ elements: [
      { type: "text", name: "q1" }, { type: "text", name: "q2", visibleIf: "{q1} = 1 and {q3} = 2" }, { type: "text", name: "q3" },
      { type: "panel", name: "p1", elements: [{ type: "text", name: "q4" }] }, { type: "text", name: "q5", visibleIf: "{q4} = 1" }] });
    updater.onRemoved(q("q1"), null);
    expect(q("q2").visibleIf, "#1").toBe("({q3} == 2)");
    expect(state.logicCount, "#2: a fresh logic, not the cached one").toBe(0);
    updater.onRemoved(state.survey.getPanelByName("p1"), null);
    expect(q("q5").visibleIf, "#3: the questions of a panel").toBe("");
    settings.logic.updateExpressionsOnDeleting.question = false;
    try {
      updater.onRemoved(q("q3"), null);
      expect(q("q2").visibleIf, "#4: the flag off").toBe("({q3} == 2)");
    } finally {
      settings.logic.updateExpressionsOnDeleting.question = true;
    }
  });
  test("the cached logic: reused across renames, dropped after an expression property or an array changes, rebuilt for a new survey", () => {
    const tester = createUpdater({ elements: [{ type: "text", name: "q1" }, { type: "text", name: "q2", visibleIf: "{q1} = 1" }] });
    const { q, change, updater, state } = tester;
    change(q("q1"), "name", "q3");
    change(q("q3"), "name", "q4");
    expect([state.logicCount, q("q2").visibleIf], "#1: reused").toEqual([1, "{q4} = 1"]);
    updater.onPropertyChanged(q("q2"), "title", "abc", undefined);
    change(q("q4"), "name", "q5");
    expect(state.logicCount, "#2: a title keeps it").toBe(1);
    q("q2").visibleIf = "{q5} = 3";
    updater.onPropertyChanged(q("q2"), "visibleIf", "{q5} = 3", "{q5} = 1");
    change(q("q5"), "name", "q6");
    expect([state.logicCount, q("q2").visibleIf], "#3: an expression drops it").toEqual([2, "{q6} = 3"]);
    updater.onPropertyChanged(state.survey, "triggers", [], []);
    change(q("q6"), "name", "q7");
    expect(state.logicCount, "#4: an array drops it").toBe(3);
    state.survey = new SurveyModel({ elements: [{ type: "text", name: "q1" }, { type: "text", name: "q2", visibleIf: "{q1} = 1" }] });
    change(state.survey.getQuestionByName("q1"), "name", "q3");
    expect([state.logicCount, state.survey.getQuestionByName("q2").visibleIf], "#5: a new survey").toEqual([4, "{q3} = 1"]);
    updater.clearLogic();
    change(state.survey.getQuestionByName("q3"), "name", "q4");
    expect(state.logicCount, "#6: clearLogic drops it").toBe(5);
  });
  test("the cached logic: the expressions a rename rewrites do not drop it", () => {
    const { q, change, updater, state } = createUpdater({ elements: [{ type: "text", name: "q1" }, { type: "text", name: "q2", visibleIf: "{q1} = 1" }] });
    state.survey.onPropertyValueChangedCallback = (name: string, oldValue: any, newValue: any, sender: Base) => {
      updater.onPropertyChanged(sender, name, newValue, oldValue);
    };
    change(q("q1"), "name", "q3");
    change(q("q3"), "name", "q4");
    expect([state.logicCount, q("q2").visibleIf]).toEqual([1, "{q4} = 1"]);
  });
  test("an item value rewrites nothing: not of choices, rateValues, columns or rows, with no owner, or from an empty value", () => {
    const { q, updater, state } = createUpdater({ elements: [
      { type: "slider", name: "q1", customLabels: [{ value: 10, text: "a" }] }, { type: "radiogroup", name: "r", choices: ["x"] },
      { type: "text", name: "q2", visibleIf: "{q1} = 10 and {r} = 'x'" }] });
    const label = q("q1").customLabels[0];
    label.value = 20;
    updater.onPropertyChanged(label, "value", 20, 10);
    const free = new ItemValue("a");
    free.value = "b";
    updater.onPropertyChanged(free, "value", "b", "a");
    const choice = q("r").choices[0];
    choice.value = "y";
    updater.onPropertyChanged(choice, "value", "y", "");
    expect([state.logicCount, q("q2").visibleIf]).toEqual([0, "{q1} = 10 and {r} = 'x'"]);
  });
  test("a matrix column renamed from an empty name rewrites nothing", () => {
    const { q, updater, state } = createUpdater({ elements: [
      { type: "matrixdropdown", name: "m", rows: ["r1"], columns: [{ name: "c1" }] }, { type: "text", name: "q2", visibleIf: "{m.r1.c1} = 1" }] });
    const column = q("m").columns[0];
    column.name = "c2";
    updater.onNameChanged(column, "name", "");
    expect([state.logicCount, q("q2").visibleIf]).toEqual([0, "{m.r1.c1} = 1"]);
  });
  test("fields entries follow a matrix column's valueName; a name under a valueName changes nothing", () => {
    const { q, change } = createUpdater({ elements: [
      { type: "matrixdynamic", name: "m", columns: [{ name: "c" }] },
      { type: "filter", name: "f", targetQuestion: "m", fields: [{ name: "c" }] }] });
    const column = q("m").columns[0];
    change(column, "valueName", "x");
    expect(q("f").toJSON().fields, "#1").toEqual([{ name: "x" }]);
    change(column, "name", "c2");
    expect(q("f").toJSON().fields, "#2").toEqual([{ name: "x" }]);
    change(column, "valueName", "");
    expect(q("f").toJSON().fields, "#3: cleared, back to the name").toEqual([{ name: "c2" }]);
  });
  test("the cached logic, through a creator: applying journal records drops it", () => {
    const creator = new CreatorTester();
    creator.JSON = { elements: [{ type: "text", name: "t1" }] };
    creator.survey.getQuestionByName("t1").name = "t2";
    expect(creator.logicCreatedId, "#1").toBe(1);
    new JournalApplier(creator, <any>{ isApplying: false }).apply([]);
    creator.survey.getQuestionByName("t2").name = "t3";
    expect(creator.logicCreatedId, "#2").toBe(2);
  });
  test("the cached logic, through a creator: a rename that rewrites an expression drops it, other changes keep it", () => {
    const creator = new CreatorTester();
    creator.JSON = { elements: [{ type: "text", name: "q1" }, { type: "text", name: "q2", visibleIf: "{q1} = 1" }, { type: "text", name: "t1" }] };
    creator.survey.getQuestionByName("t1").name = "t2";
    creator.survey.getQuestionByName("t2").name = "t3";
    expect(creator.logicCreatedId, "#1: nothing rewritten, reused").toBe(1);
    creator.survey.getQuestionByName("q1").name = "q3";
    creator.survey.getQuestionByName("t3").name = "t4";
    expect(creator.logicCreatedId, "#2: the rewritten visibleIf drops it").toBe(2);
    creator.survey.getQuestionByName("q2").title = "abc";
    creator.survey.getQuestionByName("t4").name = "t5";
    expect(creator.logicCreatedId, "#3").toBe(2);
  });
  test("Bug#8299: renamed choice values, through a creator: quoted texts, a negated condition, no error on the next rename", () => {
    const creator = new CreatorTester();
    creator.JSON = { elements: [
      { type: "radiogroup", name: "q1", choices: [1, 2] },
      { type: "text", name: "a", visibleIf: "{q1} = 1" },
      { type: "text", name: "b", visibleIf: "!({q1} = 1)" },
      { type: "text", name: "c", visibleIf: "{q1} = 2" }] };
    const q = (name: string): any => creator.survey.getQuestionByName(name);
    q("q1").choices[0].value = "yes";
    q("q1").choices[1].value = "very good";
    expect([q("a").visibleIf, q("b").visibleIf, q("c").visibleIf], "#1").toEqual(["{q1} = 'yes'", "! ({q1} = 'yes')", "{q1} = 'very good'"]);
    q("q1").choices[1].value = "excellent";
    q("q1").choices[0].value = "01";
    expect([q("a").visibleIf, q("b").visibleIf, q("c").visibleIf], "#2").toEqual(["{q1} = '01'", "! ({q1} = '01')", "{q1} = 'excellent'"]);
  });
});
