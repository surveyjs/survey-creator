import { settings as surveySettings } from "survey-core";
import { DragDropSurveyElements } from "../src/dragdrop-survey-elements";
import { SurveyLogic } from "../src/components/tabs/logic";
import { SurveyLogicUI } from "../src/components/tabs/logic-ui";
import { CreatorTester } from "./creator-tester";
import { DropIndicatorPosition } from "../src/drag-drop-enums";

const allForms = "{city} = 1 and {panel.city} = 2 and {row.city} = 3";
const witness = (name: string): any => ({ type: "text", name, visibleIf: allForms });
const city = (): any => ({ type: "dropdown", name: "city", choices: ["a", "b"] });
// The name city in the survey, two templates, a nested template, two detail panels and a column.
// A witness in every scope reads all three forms of it.
const getJSON = (): any => ({
  pages: [{ name: "page1", elements: [
    city(), witness("wSurvey"),
    { type: "paneldynamic", name: "pd1", panelCount: 1, templateElements: [city(), witness("wPd1"),
      { type: "paneldynamic", name: "pdNested", panelCount: 1, templateElements: [city(), witness("wNested")] }] },
    { type: "paneldynamic", name: "pd2", panelCount: 1, templateElements: [city(), { type: "panel", name: "panelIn2", elements: [witness("wPd2")] }] },
    { type: "matrixdynamic", name: "m1", rowCount: 1, columns: [{ name: "c1" }], detailPanelMode: "underRow", detailElements: [city(), witness("wM1")] },
    { type: "matrixdynamic", name: "m2", rowCount: 1, columns: [{ name: "c1" }], detailPanelMode: "underRow", detailElements: [city(), witness("wM2")] },
    { type: "matrixdynamic", name: "m3", rowCount: 1, columns: [{ name: "city" }, { name: "wColumn", visibleIf: allForms }],
      detailPanelMode: "underRow", detailElements: [witness("wM3")] }
  ] }]
});
const createCreator = (json: any = getJSON()): CreatorTester => {
  const creator = new CreatorTester();
  creator.JSON = json;
  // A detail panel has no survey, and notifies nobody, until it is shown
  creator.survey.getAllQuestions().forEach((q: any) => {
    if (q.detailPanelMode === "underRow") q.visibleRows[0].showDetailPanel();
  });
  return creator;
};
const getScopes = (creator: CreatorTester): any => {
  const q = (name: string): any => creator.survey.pages[0].elements.filter((el: any) => el.name === name)[0];
  const pdNested = q("pd1").template.elements.filter((el: any) => el.name === "pdNested")[0];
  return { survey: creator.survey.pages[0], pd1: q("pd1").template, nested: pdNested.template, pd2: q("pd2").template,
    m1: q("m1").detailPanel, m2: q("m2").detailPanel, m3: q("m3") };
};
const find = (container: any, name: string): any => (container.isQuestion ? container.columns : container.elements).filter((el: any) => el.name === name)[0];
const getWitnesses = (creator: CreatorTester): any => {
  const s = getScopes(creator);
  return {
    survey: find(s.survey, "wSurvey").visibleIf, pd1: find(s.pd1, "wPd1").visibleIf, nested: find(s.nested, "wNested").visibleIf,
    pd2: find(find(s.pd2, "panelIn2"), "wPd2").visibleIf, m1: find(s.m1, "wM1").visibleIf, m2: find(s.m2, "wM2").visibleIf,
    m3Column: find(s.m3, "wColumn").visibleIf, m3Detail: find(s.m3.detailPanel, "wM3").visibleIf
  };
};
const getExpected = (changes: any, common: string = allForms): any => {
  const res: any = {};
  ["survey", "pd1", "nested", "pd2", "m1", "m2", "m3Column", "m3Detail"].forEach(key => { res[key] = changes[key] || common; });
  return res;
};
const panelRenamed = "{city} = 1 and {panel.town} = 2 and {row.city} = 3";
const rowRenamed = "{city} = 1 and {panel.city} = 2 and {row.town} = 3";
const surveyRenamed = "{town} = 1 and {panel.city} = 2 and {row.city} = 3";
const scopedRenames: Array<[string, any]> = [
  ["pd1", { pd1: panelRenamed }], ["nested", { nested: panelRenamed }], ["pd2", { pd2: panelRenamed }],
  ["m1", { m1: rowRenamed }], ["m2", { m2: rowRenamed }], ["m3", { m3Column: rowRenamed, m3Detail: rowRenamed }]
];

describe("Rename in a name scope", () => {
  test("a survey question renames the bare name everywhere and no record's name", () => {
    const creator = createCreator();
    find(getScopes(creator).survey, "city").name = "town";
    expect(getWitnesses(creator)).toEqual(getExpected({}, surveyRenamed));
    creator.undo();
    expect(getWitnesses(creator), "one undo").toEqual(getExpected({}));
  });
  test.each(scopedRenames)("a question or a column of %s renames only in its own record", (scope: string, changes: any) => {
    const creator = createCreator();
    find(getScopes(creator)[scope], "city").name = "town";
    expect(getWitnesses(creator)).toEqual(getExpected(changes));
  });
  test("valueName follows the same scope", () => {
    const creator = createCreator();
    find(getScopes(creator).pd1, "city").valueName = "town";
    expect(getWitnesses(creator), "a template").toEqual(getExpected({ pd1: panelRenamed }));
    find(getScopes(creator).survey, "city").valueName = "town";
    expect(getWitnesses(creator), "the survey").toEqual(getExpected({ pd1: "{town} = 1 and {panel.town} = 2 and {row.city} = 3" }, surveyRenamed));
  });
  test("triggers and calculated values read survey questions only", () => {
    const json = getJSON();
    json.triggers = [{ type: "setvalue", expression: "{city} = 1", setToName: "city", setValue: 1 }];
    json.calculatedValues = [{ name: "calc", expression: "{city} + 1" }];
    const creator = createCreator(json);
    const get = (): any => [creator.survey.triggers[0].expression, creator.survey.triggers[0]["setToName"], creator.survey.calculatedValues[0].expression];
    find(getScopes(creator).pd1, "city").name = "town";
    find(getScopes(creator).m1, "city").name = "town";
    expect(get(), "records").toEqual(["{city} = 1", "city", "{city} + 1"]);
    find(getScopes(creator).survey, "city").name = "town";
    expect(get(), "the survey").toEqual(["{town} = 1", "town", "{town} + 1"]);
  });
  test("choicesFromQuestion: a bare name is the survey's question, panel. and row. are the record's own", () => {
    const from = (name: string, source: string): any => ({ type: "dropdown", name, choicesFromQuestion: source });
    const creator = createCreator({ elements: [
      { type: "dropdown", name: "s", choices: [1] }, from("a", "s"),
      { type: "paneldynamic", name: "pd1", panelCount: 1, templateElements: [{ type: "dropdown", name: "s", choices: [1] }, from("a", "s"), from("b", "panel.s")] },
      { type: "paneldynamic", name: "pd2", panelCount: 1, templateElements: [{ type: "dropdown", name: "s", choices: [1] }, from("b", "panel.s")] },
      { type: "matrixdynamic", name: "m1", rowCount: 1, columns: [{ name: "c", cellType: "dropdown" }, { name: "c2", cellType: "dropdown", choicesFromQuestion: "s" }],
        detailPanelMode: "underRow", detailElements: [{ type: "dropdown", name: "s", choices: [1] }, from("b", "row.s"), from("d", "row.c")] }
    ] });
    const q = (name: string): any => creator.survey.getQuestionByName(name);
    const get = (): any => {
      const m1 = q("m1");
      return [q("a").choicesFromQuestion, find(q("pd1").template, "a").choicesFromQuestion, find(q("pd1").template, "b").choicesFromQuestion,
        find(q("pd2").template, "b").choicesFromQuestion, m1.columns[1].choicesFromQuestion, find(m1.detailPanel, "b").choicesFromQuestion, find(m1.detailPanel, "d").choicesFromQuestion];
    };
    find(q("pd1").template, "s").name = "p";
    expect(get(), "a template").toEqual(["s", "s", "panel.p", "panel.s", "s", "row.s", "row.c"]);
    find(q("m1").detailPanel, "s").name = "r";
    expect(get(), "a detail panel").toEqual(["s", "s", "panel.p", "panel.s", "s", "row.r", "row.c"]);
    q("m1").columns[0].name = "col";
    expect(get(), "a column").toEqual(["s", "s", "panel.p", "panel.s", "s", "row.r", "row.col"]);
    creator.survey.pages[0].elements[0].name = "t";
    expect(get(), "the survey").toEqual(["t", "t", "panel.p", "panel.s", "t", "row.r", "row.col"]);
  });
  test("targetQuestion of a Filter Control follows the target of its own scope", () => {
    const target = (): any => ({ type: "matrixdynamic", name: "m", rowCount: 1, columns: [{ name: "c" }] });
    const creator = createCreator({ elements: [target(), { type: "filter", name: "f", targetQuestion: "m" },
      { type: "paneldynamic", name: "pd", panelCount: 1, templateElements: [target(), { type: "filter", name: "f1", targetQuestion: "panel.m" }, { type: "filter", name: "f2", targetQuestion: "m" }] }] });
    const template = (<any>creator.survey.getQuestionByName("pd")).template;
    const get = (): any => [creator.survey.getQuestionByName("f")["targetQuestion"], find(template, "f1").targetQuestion, find(template, "f2").targetQuestion];
    find(template, "m").name = "t";
    expect(get(), "a template").toEqual(["m", "panel.t", "m"]);
    creator.survey.pages[0].elements[0].name = "s";
    expect(get(), "the survey").toEqual(["s", "panel.t", "s"]);
  });
  test("rowsVisibleIf reads its own rows and the panel around the matrix; the choices of a matrix read its rows", () => {
    const matrix = (name: string): any => ({ type: "matrixdropdown", name, rows: ["r"], columns: [{ name: "c", cellType: "dropdown" }],
      choices: [{ value: 1, visibleIf: "{row.city} = 1" }], rowsVisibleIf: "{row.city} = 1 and {panel.city} = 1", detailPanelMode: "underRow", detailElements: [city()] });
    const creator = createCreator({ elements: [{ type: "paneldynamic", name: "pd", panelCount: 1, templateElements: [city(), matrix("m1"), matrix("m2")] }] });
    const template = (<any>creator.survey.getQuestionByName("pd")).template;
    const m1 = find(template, "m1");
    const m2 = find(template, "m2");
    const get = (): any => [m1.rowsVisibleIf, m1.choices[0].visibleIf, m2.rowsVisibleIf, m2.choices[0].visibleIf];
    m1.visibleRows[0]?.showDetailPanel();
    m1.detailPanel.setSurveyImpl(creator.survey);
    find(m1.detailPanel, "city").name = "town";
    expect(get(), "a detail panel").toEqual(["{row.town} = 1 and {panel.city} = 1", "{row.town} = 1", "{row.city} = 1 and {panel.city} = 1", "{row.city} = 1"]);
    find(template, "city").name = "place";
    expect(get(), "the template").toEqual(["{row.town} = 1 and {panel.place} = 1", "{row.town} = 1", "{row.city} = 1 and {panel.place} = 1", "{row.city} = 1"]);
  });
  test("the conditions of matrix rows read the names of the row", () => {
    const creator = createCreator({ elements: [{ type: "matrixdropdown", name: "m", columns: [{ name: "col" }], detailPanelMode: "underRow", detailElements: [{ type: "text", name: "city" }],
      rows: [{ value: "r1", visibleIf: "{row.city} = 1", enableIf: "{row.city} = 2 and {row.col} = 3" }] }] });
    const matrix = <any>creator.survey.getQuestionByName("m");
    const get = (): any => [matrix.rows[0].visibleIf, matrix.rows[0].enableIf];
    find(matrix.detailPanel, "city").name = "town";
    matrix.columns[0].name = "total";
    expect(get(), "rename").toEqual(["{row.town} = 1", "{row.town} = 2 and {row.total} = 3"]);
    find(matrix.detailPanel, "town").valueName = "val";
    expect(get(), "valueName").toEqual(["{row.val} = 1", "{row.val} = 2 and {row.total} = 3"]);
    find(matrix.detailPanel, "town").valueName = "";
    creator.deleteElement(find(matrix.detailPanel, "town"));
    expect(get(), "delete").toEqual(["", "({row.total} == 3)"]);
  });
  test("a matrix in a template reads {panel.}, a Dynamic Panel in a detail panel reads {row.} of the record around it", () => {
    const creator = createCreator({ elements: [
      { type: "paneldynamic", name: "pd", panelCount: 1, templateElements: [city(),
        { type: "matrixdropdown", name: "m", rows: ["r"], columns: [{ name: "c", cellType: "dropdown", visibleIf: "{panel.city} = 1" }], choices: [{ value: 1, visibleIf: "{panel.city} = 1" }],
          detailPanelMode: "underRow", detailElements: [{ type: "text", name: "d", visibleIf: "{panel.city} = 1" }] },
        { type: "paneldynamic", name: "inner", panelCount: 1, templateElements: [{ type: "text", name: "w", visibleIf: "{panel.city} = 1" }] }] },
      { type: "matrixdynamic", name: "mm", rowCount: 1, columns: [{ name: "c" }], detailPanelMode: "underRow", detailElements: [city(),
        { type: "paneldynamic", name: "inRow", panelCount: 1, templateElements: [{ type: "text", name: "w", visibleIf: "{row.city} = 1" }] }] }] });
    const template = (<any>creator.survey.getQuestionByName("pd")).template;
    const m = find(template, "m");
    find(template, "city").name = "town";
    expect([m.columns[0].visibleIf, m.choices[0].visibleIf, find(m.detailPanel, "d").visibleIf], "the template").toEqual(["{panel.town} = 1", "{panel.town} = 1", "{panel.town} = 1"]);
    expect(find(find(template, "inner").template, "w").visibleIf, "a nested template has its own {panel.}").toBe("{panel.city} = 1");
    const detailPanel = (<any>creator.survey.getQuestionByName("mm")).detailPanel;
    find(detailPanel, "city").name = "town";
    expect(find(find(detailPanel, "inRow").template, "w").visibleIf, "the detail panel").toBe("{row.town} = 1");
  });
  test("a question in a choice of a template question is in the template's scope", () => {
    const creator = createCreator({ elements: [{ type: "text", name: "city" }, { type: "text", name: "w", visibleIf: allForms },
      { type: "paneldynamic", name: "pd", panelCount: 1, templateElements: [
        { type: "radiogroup", name: "r", choices: [{ value: 1, elements: [{ type: "text", name: "city" }, witness("w1")] }] }, witness("w2")] }] });
    const template = (<any>creator.survey.getQuestionByName("pd")).template;
    const choicePanel = find(template, "r").choices[0].panel;
    find(choicePanel, "city").name = "town";
    expect([creator.survey.getQuestionByName("w").visibleIf, find(choicePanel, "w1").visibleIf, find(template, "w2").visibleIf])
      .toEqual([allForms, panelRenamed, panelRenamed]);
  });
  test("a question moved together with its choice panel reads its new scope", () => {
    const creator = createCreator({ elements: [
      { type: "radiogroup", name: "r", choices: [{ value: 1, elements: [{ type: "text", name: "inner" }] }] },
      { type: "text", name: "w", visibleIf: "{inner} = 1" },
      { type: "paneldynamic", name: "pd", panelCount: 1, templateElements: [{ type: "text", name: "w1", visibleIf: "{panel.inner} = 1 and {inner} = 1" }] }] });
    const template = (<any>creator.survey.getQuestionByName("pd")).template;
    const r: any = creator.survey.getQuestionByName("r");
    const inner = r.choices[0].panel.elements[0];
    creator.survey.startMovingQuestion();
    creator.survey.pages[0].removeElement(r);
    template.addElement(r);
    creator.survey.stopMovingQuestion();
    inner.name = "inner2";
    expect([creator.survey.getQuestionByName("w").visibleIf, find(template, "w1").visibleIf]).toEqual(["{inner} = 1", "{panel.inner2} = 1 and {inner} = 1"]);
  });
  test("a changed choice value is rewritten in the question's own scope", () => {
    const exp = "{city} = 'a' and {panel.city} = 'a' and {row.city} = 'a'";
    const json = getJSON();
    const setExp = (els: Array<any>): void => els.forEach(el => {
      if (!!el.visibleIf) el.visibleIf = exp;
      setExp([].concat(el.elements || [], el.templateElements || [], el.detailElements || [], el.columns || []));
    });
    setExp(json.pages[0].elements);
    const texts: any = { survey: "(({city} = 'x') and ({panel.city} = 'a')) and ({row.city} = 'a')",
      panel: "(({city} = 'a') and ({panel.city} = 'x')) and ({row.city} = 'a')", row: "(({city} = 'a') and ({panel.city} = 'a')) and ({row.city} = 'x')" };
    const check = (scope: string, changes: any, common: string = exp): void => {
      const creator = createCreator(json);
      find(getScopes(creator)[scope], "city").choices[0].value = "x";
      expect(getWitnesses(creator), scope).toEqual(getExpected(changes, common));
    };
    check("survey", {}, texts.survey);
    check("pd1", { pd1: texts.panel });
    check("nested", { nested: texts.panel });
    check("m1", { m1: texts.row });
  });
  test("a matrix in a template and a survey matrix of the same name keep their own cell references", () => {
    const matrix = (): any => ({ type: "matrixdropdown", name: "m", rows: ["r1"], columns: [{ name: "c", cellType: "dropdown", choices: ["a", "b"] }] });
    const exp = "{m.r1.c} = 'a' and {panel.m.r1.c} = 'a'";
    const creator = createCreator({ elements: [matrix(), { type: "text", name: "w", visibleIf: exp },
      { type: "paneldynamic", name: "pd", panelCount: 1, templateElements: [matrix(), { type: "text", name: "w1", visibleIf: exp }] }] });
    const template = (<any>creator.survey.getQuestionByName("pd")).template;
    const get = (): any => [creator.survey.getQuestionByName("w").visibleIf, find(template, "w1").visibleIf];
    find(template, "m").columns[0].name = "d";
    expect(get(), "a column").toEqual([exp, "{m.r1.c} = 'a' and {panel.m.r1.d} = 'a'"]);
    find(template, "m").rows[0].value = "r2";
    expect(get(), "a row").toEqual([exp, "{m.r1.c} = 'a' and {panel.m.r2.d} = 'a'"]);
    find(template, "m").columns[0].choices[0].value = "x";
    expect(get(), "a choice").toEqual([exp, "({m.r1.c} = 'a') and ({panel.m.r2.d} = 'x')"]);
  });
  test("SurveyLogic.renameQuestion and removeQuestion called with names only mean a survey question", () => {
    const creator = createCreator();
    new SurveyLogic(creator.survey).renameQuestion("city", "town");
    expect(getWitnesses(creator), "rename").toEqual(getExpected({}, surveyRenamed));
    new SurveyLogic(creator.survey).removeQuestion("town");
    expect(getWitnesses(creator), "remove").toEqual(getExpected({}, "(({panel.city} == 2) and ({row.city} == 3))"));
  });
  test("the names of a copied panel follow in all three forms; a record inside it reads only the bare one", () => {
    const creator = createCreator({ elements: [{ type: "paneldynamic", name: "pd", panelCount: 1, templateElements: [
      { type: "panel", name: "panel1", elements: [{ type: "text", name: "q1" },
        { type: "text", name: "q2", visibleIf: "{q1} = 1 and {panel.q1} = 1 and {row.q1} = 1" },
        { type: "paneldynamic", name: "inner", panelCount: 1, templateElements: [{ type: "text", name: "q3", visibleIf: "{q1} = 1 and {panel.q1} = 1" }] },
        { type: "matrixdropdown", name: "m", rows: ["r"], columns: [{ name: "q1" }], rowsVisibleIf: "{row.q1} = 1 and {panel.q1} = 1" }] }] }] });
    const template = (<any>creator.survey.getQuestionByName("pd")).template;
    const copy: any = creator.copyElement(find(template, "panel1"));
    const newName = copy.elements[0].name;
    expect(newName).not.toBe("q1");
    expect(copy.elements[1].visibleIf).toBe("{" + newName + "} = 1 and {panel." + newName + "} = 1 and {row." + newName + "} = 1");
    expect(copy.elements[2].templateElements[0].visibleIf).toBe("{" + newName + "} = 1 and {panel.q1} = 1");
    expect(copy.elements[3].rowsVisibleIf, "the rows of the matrix are a record inside").toBe("{row.q1} = 1 and {panel." + newName + "} = 1");
  });
});

describe("A rename and a deletion agree on what refers to a name", () => {
  // {panel.} is a name of the record only inside a Dynamic Panel, {row.} only inside a matrix
  const createPanelAndRow = (): any => {
    const visibleIf = "{panel.a} = 1 and {row.a} = 1 and {panel} = 1";
    const b = (): any => ({ type: "text", name: "b", visibleIf });
    const creator = createCreator({ elements: [{ type: "text", name: "panel" }, { type: "text", name: "row" },
      { type: "paneldynamic", name: "pd", templateElements: [{ type: "text", name: "a" }, b(),
        { type: "matrixdynamic", name: "mIn", rowCount: 1, columns: [{ name: "a" }, { name: "b", visibleIf }] }] },
      { type: "matrixdynamic", name: "m", rowCount: 1, columns: [{ name: "a" }], detailPanelMode: "underRow", detailElements: [b()] }] });
    const q = (name: string): any => creator.survey.getQuestionByName(name);
    return { creator, q, get: () => [find(q("pd").template, "b").visibleIf, find(q("m").detailPanel, "b").visibleIf, find(q("pd").template, "mIn").columns[1].visibleIf] };
  };
  test("renaming a survey question named panel or row keeps the names of the records", () => {
    const { q, get } = createPanelAndRow();
    q("panel").name = "town";
    q("row").name = "street";
    expect(get()).toEqual(["{panel.a} = 1 and {street.a} = 1 and {town} = 1", "{town.a} = 1 and {row.a} = 1 and {town} = 1", "{panel.a} = 1 and {row.a} = 1 and {town} = 1"]);
  });
  test("deleting a survey question named panel or row keeps the names of the records", () => {
    const { creator, q, get } = createPanelAndRow();
    creator.deleteElement(q("panel"));
    creator.deleteElement(q("row"));
    expect(get()).toEqual(["({panel.a} == 1)", "({row.a} == 1)", "(({panel.a} == 1) and ({row.a} == 1))"]);
  });
  test("an item of Multiple Textboxes is not a name of the survey", () => {
    const create = (): CreatorTester => createCreator({ elements: [{ type: "text", name: "a" }, { type: "multipletext", name: "mt", items: [{ name: "a.b" }] },
      { type: "text", name: "w", visibleIf: "{a.b} = 1 and {c} = 2" }] });
    const renamed = create();
    renamed.survey.getQuestionByName("a").name = "d";
    expect(renamed.survey.getQuestionByName("w").visibleIf, "rename").toBe("{d.b} = 1 and {c} = 2");
    const deleted = create();
    deleted.deleteElement(deleted.survey.getQuestionByName("a"));
    expect(deleted.survey.getQuestionByName("w").visibleIf, "delete").toBe("({c} == 2)");
  });
  test("renaming a question keeps the names that start with its name and a dot", () => {
    const creator = createCreator({ calculatedValues: [{ name: "address.total", expression: "1" }], elements: [{ type: "text", name: "address" }, { type: "text", name: "address.city" },
      { type: "text", name: "w", visibleIf: "{address.city} = 1 and {address.total} = 2 and {address.zip} = 3" }] });
    creator.survey.getQuestionByName("address").name = "place";
    expect(creator.survey.getQuestionByName("w").visibleIf).toBe("{address.city} = 1 and {address.total} = 2 and {place.zip} = 3");
  });
  test("a new name that starts with the old one and a dot is written once", () => {
    const creator = createCreator({ elements: [{ type: "text", name: "city" }, { type: "text", name: "w", visibleIf: "{city} = 1 and {city.row1} = 2" }] });
    creator.survey.getQuestionByName("city").name = "city.a";
    expect(creator.survey.getQuestionByName("w").visibleIf).toBe("{city.a} = 1 and {city.a.row1} = 2");
  });
  test("outside of the records {panel.r1.c} is a path in a survey question named panel", () => {
    const create = (): CreatorTester => createCreator({ elements: [{ type: "matrixdropdown", name: "panel", rows: ["r1"], columns: [{ name: "c" }] },
      { type: "text", name: "w", visibleIf: "{panel.r1.c} = 1 and {a} = 1" }] });
    const renamed = create();
    renamed.survey.getQuestionByName("panel").name = "m";
    expect(renamed.survey.getQuestionByName("w").visibleIf, "rename").toBe("{m.r1.c} = 1 and {a} = 1");
    const deleted = create();
    deleted.deleteElement(deleted.survey.getQuestionByName("panel"));
    expect(deleted.survey.getQuestionByName("w").visibleIf, "delete").toBe("({a} == 1)");
  });
});

describe("Logic items in name scopes", () => {
  test("the rules of two detail panels, and of two matrices of the same name, are separate items", () => {
    const creator = createCreator({ elements: [
      { type: "matrixdynamic", name: "m1", columns: [{ name: "c1" }], detailPanelMode: "underRow", detailElements: [{ type: "text", name: "a", visibleIf: "{row.c1} = 1" }] },
      { type: "matrixdynamic", name: "m2", columns: [{ name: "c1" }], detailPanelMode: "underRow", detailElements: [{ type: "text", name: "b", visibleIf: "{row.c1} = 1" }] }] });
    const items = new SurveyLogic(creator.survey).items;
    expect(items.map(item => item.actions.map(action => (<any>action.element).name))).toEqual([["a"], ["b"]]);
  });
  test("the rules of two detail panels are separate items with other delimiters of names", () => {
    const delimiters = surveySettings.expressionVariableDelimiters;
    surveySettings.expressionVariableDelimiters = { start: "[[", end: "]]" };
    try {
      const matrix = (name: string, inner: string): any => ({ type: "matrixdynamic", name, columns: [{ name: "c1" }], detailPanelMode: "underRow", detailElements: [{ type: "text", name: inner, visibleIf: "[[row.c1]] = 1" }] });
      const items = new SurveyLogic(createCreator({ elements: [matrix("m1", "a"), matrix("m2", "b")] }).survey).items;
      expect(items.map(item => item.actions.map(action => (<any>action.element).name))).toEqual([["a"], ["b"]]);
    } finally {
      surveySettings.expressionVariableDelimiters = delimiters;
    }
  });
  test("the text of a Set value rule names its own question", () => {
    const question = (title: string): any => ({ type: "text", name: "city", title, setValueIf: "{a} = 1", setValueExpression: "1" });
    const creator = createCreator({ elements: [question("Survey"), { type: "paneldynamic", name: "pd", templateElements: [question("Template"), { type: "text", name: "zip", setValueIf: "{a} = 1" }] }] });
    creator.useElementTitles = true;
    const texts = [].concat(...new SurveyLogic(creator.survey, creator).items.map(item => item.actions.map(action => action.text)));
    expect(texts.map((text: string) => ["Survey", "Template", "zip"].filter(name => text.indexOf(name) > -1))).toEqual([["Survey"], ["Template"], ["zip"]]);
  });
  test("a rule of a column and the same rule of a detail question stay two items", () => {
    const creator = createCreator({ elements: [{ type: "matrixdynamic", name: "m1", columns: [{ name: "c1" }, { name: "c2", visibleIf: "{row.c1} = 1" }],
      detailPanelMode: "underRow", detailElements: [{ type: "text", name: "a", visibleIf: "{row.c1} = 1" }] }] });
    expect(new SurveyLogic(creator.survey).items).toHaveLength(2);
  });
  test("a rule that reads survey questions only is one item for the survey, a template panel and a detail panel", () => {
    const visibleIf = "{q1} = 1";
    const creator = createCreator({ elements: [{ type: "text", name: "s", visibleIf },
      { type: "paneldynamic", name: "pd", templateElements: [{ type: "panel", name: "p", visibleIf }] },
      { type: "matrixdynamic", name: "m", columns: [{ name: "c" }], detailPanelMode: "underRow", detailElements: [{ type: "text", name: "d", visibleIf }] }] });
    const items = new SurveyLogic(creator.survey).items;
    expect(items.map(item => item.actions.map(action => (<any>action.element).name))).toEqual([["s", "p", "d"]]);
  });
  test("the Logic tab doesn't list the elements of a nested template", () => {
    const items = new SurveyLogic(createCreator().survey).items;
    const names = [].concat(...items.map(item => item.actions.map(action => (<any>action.element).name)));
    expect(names.sort()).toEqual(["wColumn", "wM1", "wM2", "wM3", "wPd1", "wPd2", "wSurvey"]);
  });
});

describe("The rule editor of the Logic tab finds an element in its name scope", () => {
  const rule = "{a} = 1";
  const inner = (visibleIf?: string): any => [{ type: "text", name: "city", visibleIf }, { type: "panel", name: "address", visibleIf, elements: [{ type: "text", name: "zip", visibleIf }] }];
  // city, address and zip in the survey, a template and two detail panels
  const createLogic = (visibleIfs: any = {}): { creator: CreatorTester, logic: SurveyLogicUI, get: (scope: string, name: string) => any } => {
    const matrix = (name: string): any => ({ type: "matrixdynamic", name, columns: [{ name: "c" }], detailPanelMode: "underRow", detailElements: inner(visibleIfs[name]) });
    const creator = new CreatorTester({ showLogicTab: true });
    creator.JSON = { elements: [{ type: "text", name: "a" }, matrix("m1"), matrix("m2"),
      { type: "paneldynamic", name: "pd", templateElements: inner(visibleIfs.pd) }, ...inner(visibleIfs.survey)] };
    const q = (name: string): any => creator.survey.getQuestionByName(name);
    const containers = { survey: creator.survey.pages[0], pd: q("pd").template, m1: q("m1").detailPanel, m2: q("m2").detailPanel };
    const get = (scope: string, name: string): any => name === "zip" ? find(find(containers[scope], "address"), name) : find(containers[scope], name);
    return { creator, logic: new SurveyLogicUI(creator.survey, creator), get };
  };
  const getSelector = (logic: SurveyLogicUI, index: number = 0): any => logic.itemEditor.panels[index].getQuestionByName("elementSelector");
  const selectType = (logic: SurveyLogicUI, name: string): Array<string> => {
    logic.itemEditor.panels[0].getQuestionByName("logicTypeName").value = name;
    return getSelector(logic).choices.map((item: any) => item.value);
  };
  const scopes = ["survey", "pd", "m1", "m2"];
  const names = ["city", "address", "zip"];
  const getOwners = (get: (scope: string, name: string) => any, expression: string): Array<string> => {
    const res = [];
    scopes.forEach(scope => names.forEach(name => { if (get(scope, name).visibleIf === expression) res.push(scope + "." + name); }));
    return res;
  };

  test("the questions of a detail panel are listed with their matrix", () => {
    const { logic } = createLogic();
    logic.addNew();
    const values = selectType(logic, "question_visibility");
    expect(values.length).toBe(new Set(values).size);
    ["city", "zip", "pd.city", "pd.zip", "m1.city", "m1.zip", "m2.city", "m2.zip"].forEach(name => expect(values).toContain(name));
  });
  test("the panels of a template and of a detail panel are listed with their question", () => {
    const { logic } = createLogic();
    logic.addNew();
    expect(selectType(logic, "panel_visibility")).toEqual(["address", "m1.address", "m2.address", "pd.address"]);
  });
  test("a new rule goes to the selected element", () => {
    const { logic, get } = createLogic();
    logic.addNew();
    logic.expressionEditor.text = rule;
    selectType(logic, "question_visibility");
    getSelector(logic).value = "m1.city";
    expect(logic.saveEditableItem()).toBe(true);
    expect(getOwners(get, rule)).toEqual(["m1.city"]);
  });
  test.each(scopes)("an edited rule stays on its elements: %s", (scope: string) => {
    const { logic, get } = createLogic({ [scope]: rule });
    logic.items.slice().forEach(item => {
      logic.editItem(item);
      logic.expressionEditor.text = "{a} = 2";
      expect(logic.saveEditableItem()).toBe(true);
    });
    expect(getOwners(get, "{a} = 2")).toEqual(names.map(name => scope + "." + name));
    expect(getOwners(get, rule)).toEqual([]);
  });
  test.each([["pd", "panel"], ["m1", "row"]])("a rule that reads the names of a record is edited in the record: %s", (scope: string, form: string) => {
    const { creator, logic } = createLogic({ [scope]: "{" + form + ".city} = 1" });
    const selected = [];
    logic.items.forEach(item => {
      logic.editItem(item);
      expect(logic.itemEditor.context).toBe(creator.survey.getQuestionByName(scope));
      logic.itemEditor.panels.forEach((_, index) => selected.push(getSelector(logic, index).value));
    });
    expect(selected.sort()).toEqual([scope + ".address", scope + ".city", scope + ".zip"]);
    expect(selectType(logic, "panel_visibility")).toEqual([scope + ".address"]);
  });
  test("the text editor of a rule of a detail question reads the names of the row", () => {
    const { logic, get } = createLogic({ m1: rule });
    logic.editItem(logic.items[0]);
    expect((<any>logic.expressionEditor).createTextEditorScope().obj).toBe(get("m1", "city"));
  });
  test("a panel type is offered for the panels of a template; in a record without panels it is not", () => {
    const creator = new CreatorTester({ showLogicTab: true });
    creator.JSON = { elements: [
      { type: "paneldynamic", name: "pd1", templateElements: [{ type: "text", name: "q1", visibleIf: "{panel.q2} = 1" }, { type: "text", name: "q2" }] },
      { type: "paneldynamic", name: "pd2", templateElements: [{ type: "panel", name: "address", elements: [{ type: "text", name: "q1" }] }] }] };
    const logic = new SurveyLogicUI(creator.survey, creator);
    const getTypes = (): Array<string> => (<any>logic.itemEditor.panels[0].getQuestionByName("logicTypeName")).choices.map((item: any) => item.value);
    logic.addNew();
    expect(getTypes()).toContain("panel_visibility");
    logic.editItem(logic.items[0]);
    expect(getTypes()).toContain("question_visibility");
    expect(getTypes()).not.toContain("panel_visibility");
  });
  test("the question filter lists the matrix of a detail question", () => {
    const { logic } = createLogic({ m1: rule });
    expect(logic.getUsedQuestions().map(q => q.name)).toEqual(["a", "m1"]);
  });
});

describe("Delete in a name scope", () => {
  const removed: any = { survey: "(({panel.city} == 2) and ({row.city} == 3))", panel: "(({city} == 1) and ({row.city} == 3))", row: "(({city} == 1) and ({panel.city} == 2))" };
  test("a survey question clears the bare name everywhere and no record's name", () => {
    const creator = createCreator();
    creator.deleteElement(find(getScopes(creator).survey, "city"));
    expect(getWitnesses(creator)).toEqual(getExpected({}, removed.survey));
    creator.undo();
    expect(getWitnesses(creator), "one undo").toEqual(getExpected({}));
  });
  test.each([["pd1", "panel"], ["nested", "panel"], ["pd2", "panel"], ["m1", "row"], ["m2", "row"]])("a question of %s clears only its own record", (scope: string, form: string) => {
    const creator = createCreator();
    creator.deleteElement(find(getScopes(creator)[scope], "city"));
    expect(getWitnesses(creator)).toEqual(getExpected({ [scope]: removed[form] }));
  });
  test("a deleted panel of a template clears the names of its questions in the template", () => {
    const creator = createCreator({ elements: [{ type: "text", name: "city" }, { type: "text", name: "w", visibleIf: allForms },
      { type: "paneldynamic", name: "pd", panelCount: 1, templateElements: [{ type: "panel", name: "p", elements: [{ type: "text", name: "city" }] }, witness("w1")] }] });
    const template = (<any>creator.survey.getQuestionByName("pd")).template;
    creator.deleteElement(find(template, "p"));
    expect([creator.survey.getQuestionByName("w").visibleIf, find(template, "w1").visibleIf]).toEqual([allForms, removed.panel]);
  });
  test("a survey question named panel or row doesn't clear the names of the records", () => {
    const creator = createCreator({ elements: [{ type: "text", name: "panel" }, { type: "text", name: "row" }, { type: "text", name: "w", visibleIf: "{panel} = 1 and {row} = 1 and {a} = 1" },
      { type: "paneldynamic", name: "pd", templateElements: [{ type: "matrixdynamic", name: "m", columns: [{ name: "a" }, { name: "b", visibleIf: "{panel.a} = 1 and {row.a} = 1" }] }] }] });
    creator.deleteElement(creator.survey.getQuestionByName("panel"));
    creator.deleteElement(creator.survey.getQuestionByName("row"));
    expect(creator.survey.getQuestionByName("w").visibleIf).toBe("({a} == 1)");
    expect((<any>creator.survey.getQuestionByName("pd")).templateElements[0].columns[1].visibleIf).toBe("{panel.a} = 1 and {row.a} = 1");
  });
  test("clears what a rename rewrites: a path, another letter case, choicesFromQuestion and targetQuestion", () => {
    const creator = createCreator({ elements: [
      { type: "matrixdropdown", name: "m", rows: ["r1"], columns: [{ name: "c" }] }, { type: "dropdown", name: "s", choices: [1] },
      { type: "text", name: "w", visibleIf: "{M.r1.c} = 1 and {S} = 1 and {mm.r1.c} = 2" },
      { type: "filter", name: "f", targetQuestion: "m" },
      { type: "paneldynamic", name: "pd", panelCount: 1, templateElements: [{ type: "dropdown", name: "s", choices: [1] },
        { type: "dropdown", name: "a", choicesFromQuestion: "s" }, { type: "dropdown", name: "b", choicesFromQuestion: "panel.s" }] }] });
    const template = (<any>creator.survey.getQuestionByName("pd")).template;
    const page = creator.survey.pages[0];
    creator.deleteElement(find(template, "s"));
    expect([find(template, "a").choicesFromQuestion, !!find(template, "b").choicesFromQuestion], "a template").toEqual(["s", false]);
    creator.deleteElement(find(page, "s"));
    expect(!!find(template, "a").choicesFromQuestion, "the survey").toBe(false);
    creator.deleteElement(find(page, "m"));
    expect(find(page, "w").visibleIf).toBe("({mm.r1.c} == 2)");
    expect(!!find(page, "f").targetQuestion).toBe(false);
  });
  test("undo brings back a Filter Control's target and no fields list the control didn't have", () => {
    const creator = createCreator({ elements: [{ type: "matrixdynamic", name: "m", columns: [{ name: "a" }] }, { type: "filter", name: "f", targetQuestion: "m" }] });
    const json = creator.JSON;
    creator.deleteElement(creator.survey.getQuestionByName("m"));
    expect(creator.survey.getQuestionByName("f").toJSON()).toEqual({ name: "f" });
    creator.undo();
    expect(creator.JSON).toEqual(json);
  });
  test("a name that starts with the deleted one and a dot is of another element", () => {
    const kept = "{address.city} = 1 and {Address.City.x} = 2 and {address.total} = 3";
    const creator = createCreator({ calculatedValues: [{ name: "address.total", expression: "1" }], elements: [
      { type: "text", name: "address" }, { type: "text", name: "address.city" }, { type: "text", name: "w", visibleIf: kept }, { type: "text", name: "w2", visibleIf: "{address.zip} = 1" },
      { type: "paneldynamic", name: "pd", panelCount: 1, templateElements: [{ type: "text", name: "a" }, { type: "text", name: "a.b" }, { type: "text", name: "w3", visibleIf: "{panel.a.b} = 1" }] },
      { type: "matrixdynamic", name: "m", rowCount: 1, columns: [{ name: "a.b" }], detailPanelMode: "underRow", detailElements: [{ type: "text", name: "a" }, { type: "text", name: "w4", visibleIf: "{row.a.b} = 1" }] }] });
    const q = (name: string): any => creator.survey.getQuestionByName(name);
    creator.deleteElement(q("address"));
    expect([q("w").visibleIf, !!q("w2").visibleIf], "the survey").toEqual([kept, false]);
    creator.deleteElement(find(q("pd").template, "a"));
    expect(find(q("pd").template, "w3").visibleIf, "a template").toBe("{panel.a.b} = 1");
    creator.deleteElement(find(q("m").detailPanel, "a"));
    expect(find(q("m").detailPanel, "w4").visibleIf, "a column").toBe("{row.a.b} = 1");
  });
  test.each([
    ["{panel.city} = 1 and {panel.b} notempty", "{panel.b} notempty"], ["{panel.b} empty or {panel.city} = 1", "{panel.b} empty"],
    ["{panel.city} = 1 and isContainerReady({panel.b})", "isContainerReady({panel.b})"], ["{panel.city} = 1 and {panel.b}", "{panel.b}"],
    ["{panel.city} = {panel.b}", undefined], ["{panel.city} + 1 > 2", undefined]
  ])("the rest of an and/or stays: %s", (expression: string, rest: string) => {
    const creator = createCreator({ elements: [{ type: "paneldynamic", name: "pd", panelCount: 1, templateElements: [city(), { type: "text", name: "b" }, { type: "text", name: "w", visibleIf: expression }] }] });
    const template = (<any>creator.survey.getQuestionByName("pd")).template;
    creator.deleteElement(find(template, "city"));
    expect(find(template, "w").visibleIf || undefined).toBe(rest);
  });
});

describe("An element is found by its place", () => {
  const attr = "data-sv-drop-target-survey-element";
  const createNode = (names: Array<string>): HTMLElement => {
    let res: HTMLElement;
    names.forEach((name, index) => {
      const node = document.createElement("div");
      node.setAttribute(attr, name);
      if (index === 0) node.setAttribute("data-sv-drop-target-page", name);
      if (!!res) res.appendChild(node);
      res = node;
    });
    return res;
  };
  const getDropTarget = (creator: CreatorTester, names: Array<string>): any => {
    const helper: any = new DragDropSurveyElements(creator.survey, creator);
    helper.draggedElement = creator.survey.getQuestionByName("wSurvey");
    return helper.getDropTargetByNode(createNode(names), null);
  };
  test("a drop next to one of the equal names", () => {
    const creator = createCreator();
    const s = getScopes(creator);
    expect(getDropTarget(creator, ["page1", "city"]) === find(s.survey, "city"), "the survey").toBe(true);
    expect(getDropTarget(creator, ["page1", "pd1", "city"]) === find(s.pd1, "city"), "a template").toBe(true);
    expect(getDropTarget(creator, ["page1", "pd1", "pdNested", "city"]) === find(s.nested, "city"), "a nested template").toBe(true);
    expect(getDropTarget(creator, ["page1", "pd2", "city"]) === find(s.pd2, "city"), "the second template").toBe(true);
    expect(getDropTarget(creator, ["page1", "m2", "city"]) === find(s.m2, "city"), "a detail panel").toBe(true);
    expect(getDropTarget(creator, ["page1"]) === creator.survey.pages[0], "a page").toBe(true);
  });
  test("a drop into a choice that has no elements yet", () => {
    const radio = (name: string): any => ({ type: "radiogroup", name, choices: [{ value: 1, showChoicePanel: true }, { value: 2, elements: [{ type: "text", name: "c" + name }] }] });
    const creator = createCreator({ elements: [{ type: "text", name: "wSurvey" }, radio("r"), { type: "paneldynamic", name: "pd", templateElements: [radio("rIn")] }] });
    const inPanel = find((<any>creator.survey.getQuestionByName("pd")).template, "rIn");
    [[creator.survey.getQuestionByName("r"), ["page1", "r"]], [inPanel, ["page1", "pd", "rIn"]]].forEach(([question, path]: any) => {
      question.choices.forEach((item: any) => {
        expect(getDropTarget(creator, path.concat(item.panel.name)) === item.panel, path.join("/") + ", " + item.value).toBe(true);
      });
    });
  });
  test("a drop next to a template question that is named as a page", () => {
    const creator = createCreator({ pages: [{ name: "page1", elements: [{ type: "text", name: "wSurvey" },
      { type: "paneldynamic", name: "pd", templateElements: [{ type: "text", name: "page1" }] }] }] });
    expect(getDropTarget(creator, ["page1", "pd", "page1"]) === (<any>creator.survey.getQuestionByName("pd")).templateElements[0]).toBe(true);
  });
  test.each(["pd2", "m1"])("undo restores a question of a disposed template or detail panel: %s", (scope: string) => {
    const creator = createCreator();
    find(getScopes(creator)[scope], "city").delete();
    creator.survey.getQuestionByName(scope).delete();
    creator.undo();
    creator.undo();
    expect(creator.undoRedoManager.isProcessingUndoRedo).toBe(false);
    const question = <any>creator.survey.getQuestionByName(scope);
    expect(question.getPanelInDesignMode().elements).toHaveLength(1);
  });
  // A collaborator's rename is not in the undo history
  const renameOutsideOfHistory = (creator: CreatorTester, element: any, name: string): void => {
    creator.undoRedoManager.suspend();
    element.name = name;
    creator.undoRedoManager.resume();
  };
  const createPanels = (): CreatorTester => createCreator({ elements: [{ type: "panel", name: "pOut", elements: [
    { type: "panel", name: "p", elements: [{ type: "text", name: "q1" }] }, { type: "text", name: "q2" }] }, { type: "text", name: "q3" }] });
  test.each([["the panel", ["p"]], ["the panel around it", ["pOut"]], ["both", ["p", "pOut"]]])("undo restores a question of a disposed panel after a rename outside of the history: %s", (_: string, names: Array<string>) => {
    const creator = createPanels();
    const panel = creator.survey.getPanelByName("p");
    creator.survey.getQuestionByName("q1").delete();
    names.forEach(name => renameOutsideOfHistory(creator, creator.survey.getPanelByName(name), name + "New"));
    panel.delete();
    const json = creator.JSON;
    creator.undo();
    creator.undo();
    const restored = (<any>creator.survey.pages[0].elements[0]).elements[0];
    expect([restored.name, restored.elements.map((el: any) => el.name)]).toEqual([names[0] === "p" ? "pNew" : "p", ["q1"]]);
    creator.redo();
    creator.redo();
    expect(creator.JSON, "redo").toEqual(json);
  });
  test("undo of a change in a panel whose place is unknown changes nothing, redo works", () => {
    const creator = createPanels();
    creator.survey.getQuestionByName("q1").delete();
    creator.survey.getPanelByName("p").delete();
    creator.survey.getPanelByName("pOut").delete();
    const json = creator.JSON;
    // A disposed panel is created again without its elements: there is no p in pOut
    [1, 2, 3].forEach(() => creator.undo());
    expect((<any>creator.survey.pages[0].elements[0]).elements.map((el: any) => el.name)).toEqual(["p"]);
    [1, 2, 3].forEach(() => creator.redo());
    expect(creator.JSON, "redo").toEqual(json);
  });
  test("undo and redo of a change in a question that isn't in the survey anymore do nothing", () => {
    const creator = createCreator();
    const question = find(getScopes(creator).pd1, "city");
    question.choices.splice(1, 1);
    creator.undoRedoManager.suspend();
    question.delete();
    creator.undoRedoManager.resume();
    const json = creator.JSON;
    creator.undo();
    creator.redo();
    creator.undo();
    expect(creator.undoRedoManager.isProcessingUndoRedo).toBe(false);
    expect(creator.JSON, "the survey's city is not changed instead").toEqual(json);
  });
  test("undo of a change in a disposed template question finds the question that took its place", () => {
    const creator = createCreator();
    const get = (scope: string): any => find(getScopes(creator)[scope], "city").choices.map((item: any) => item.value);
    const question = find(getScopes(creator).pd1, "city");
    question.choices.splice(1, 1);
    question.delete();
    expect(question.isDisposed).toBeTruthy();
    creator.undo();
    creator.undo();
    expect([get("survey"), get("pd1"), get("pd2")]).toEqual([["a", "b"], ["a", "b"], ["a", "b"]]);
  });
});

describe("A name is unique in its scope", () => {
  const typeName = (creator: CreatorTester, obj: any, name: string): boolean => {
    creator.selectElement(obj);
    const editor = creator["designerPropertyGrid"].survey.getQuestionByName("name");
    editor.value = name;
    return !editor.hasErrors() && obj.name === name;
  };
  test("a typed name is refused in its own scope and accepted in another one", () => {
    const creator = createCreator();
    const s = getScopes(creator);
    expect(typeName(creator, find(s.pd1, "wPd1"), "City"), "taken in the template").toBe(false);
    expect(typeName(creator, find(s.survey, "wSurvey"), "city"), "taken in the survey").toBe(false);
    expect(typeName(creator, find(s.survey, "wSurvey"), "wPd1"), "taken in a template only").toBe(true);
    expect(typeName(creator, find(s.pd1, "wPd1"), "pd2"), "taken in the survey only").toBe(true);
    expect(typeName(creator, find(s.nested, "wNested"), "pdNested"), "taken in the outer template only").toBe(true);
    expect(typeName(creator, find(s.m1, "wM1"), "wM2"), "taken in another detail panel only").toBe(true);
  });
  test("an ordinary panel doesn't open a scope, and a page name is taken in the survey only", () => {
    const creator = createCreator();
    const s = getScopes(creator);
    expect(typeName(creator, find(find(s.pd2, "panelIn2"), "wPd2"), "city"), "a panel in a template").toBe(false);
    expect(typeName(creator, find(s.survey, "wSurvey"), "page1"), "the survey").toBe(false);
    expect(typeName(creator, find(s.pd1, "wPd1"), "page1"), "a template").toBe(true);
  });
  test("a column and a detail question can't have the same name", () => {
    const creator = createCreator();
    const s = getScopes(creator);
    const m1 = <any>creator.survey.getQuestionByName("m1");
    expect(typeName(creator, m1.columns[0], "City"), "a column").toBe(false);
    expect(typeName(creator, find(s.m1, "city"), "c1"), "a detail question").toBe(false);
    expect(typeName(creator, m1.columns[0], "wSurvey"), "a column named as a survey question").toBe(true);
  });
  test("an added question keeps the name another scope has; a taken one becomes a name nobody has", () => {
    const creator = createCreator();
    const s = getScopes(creator);
    s.pd1.addNewQuestion("text", "city1");
    expect(s.nested.addNewQuestion("text", "wSurvey").name).toBe("wSurvey");
    expect(s.pd2.addNewQuestion("text", "city").name).toBe("city2");
    expect(s.m1.addNewQuestion("text", "c1").name, "a column has it").toBe("c2");
  });
  test("onGenerateNewName can refuse a name that is used elsewhere", () => {
    const creator = createCreator();
    creator.onGenerateNewName.add((_, options) => {
      if (creator.survey.getAllQuestions(false, true).some(q => q !== options.element && q.name === options.name)) options.name += "_new";
    });
    const s = getScopes(creator);
    expect(typeName(creator, find(s.pd1, "wPd1"), "wSurvey"), "typed").toBe(false);
    expect(s.pd1.addNewQuestion("text", "wSurvey").name, "added").toBe("wSurvey_new");
  });
  test("a copied Dynamic Panel gets a new name; the names inside it stay with their expressions", () => {
    const creator = createCreator();
    const pd1 = creator.survey.getQuestionByName("pd1");
    const copy: any = creator.copyQuestion(pd1);
    expect(copy.name).toBe("question1");
    expect(copy.toJSON().templateElements).toEqual(pd1.toJSON().templateElements);
    expect(getWitnesses(creator)).toEqual(getExpected({}));
  });
  test("a copied matrix with a detail panel gets a new name; the names inside it stay with their expressions", () => {
    const creator = createCreator();
    const m1 = creator.survey.getQuestionByName("m1");
    const copy: any = creator.copyQuestion(m1);
    expect(copy.name).toBe("question1");
    expect(copy.toJSON().detailElements).toEqual(m1.toJSON().detailElements);
    expect(copy.toJSON().columns).toEqual(m1.toJSON().columns);
  });
  test("a copied panel renames its questions and the ones in its choices, but not the ones of a template inside it", () => {
    const creator = createCreator({ elements: [{ type: "panel", name: "p", elements: [{ type: "text", name: "a" },
      { type: "radiogroup", name: "r", choices: [{ value: 1, elements: [{ type: "text", name: "inChoice", visibleIf: "{a} = 1" }] }] },
      { type: "paneldynamic", name: "pd", templateElements: [{ type: "text", name: "a", visibleIf: "{a} = 1 and {panel.b} = 1" }, { type: "text", name: "b" }] }] }] });
    const copy: any = creator.copyQuestion(creator.survey.getPanelByName("p"));
    expect(copy.elements.map((el: any) => el.name)).toEqual(["question1", "question2", "question4"]);
    const inChoice = copy.elements[1].choices[0].panel.elements[0];
    expect([inChoice.name, inChoice.visibleIf]).toEqual(["question3", "{question1} = 1"]);
    expect(copy.elements[2].templateElements.map((el: any) => [el.name, el.visibleIf])).toEqual([["a", "{question1} = 1 and {panel.b} = 1"], ["b", undefined]]);
  });
  test("a matrix in a copied template panel reads the new names of the panel", () => {
    const creator = createCreator({ elements: [{ type: "paneldynamic", name: "pd", panelCount: 1, templateElements: [{ type: "panel", name: "p", elements: [city(),
      { type: "matrixdropdown", name: "m", rows: ["r"], columns: [{ name: "c", cellType: "dropdown" }], choices: [{ value: 1, visibleIf: "{panel.city} = 1" }] }] }] }] });
    const copy: any = creator.copyQuestion(find((<any>creator.survey.getQuestionByName("pd")).template, "p"));
    expect(copy.elements[1].choices[0].visibleIf).toBe("{panel." + copy.elements[0].name + "} = 1");
  });
  test("valueName follows its question when the new names cross the old ones", () => {
    const creator = createCreator({ pages: [{ name: "page1" }] });
    const page: any = creator.createNewElement({ type: "page", name: "page1", elements: [{ type: "text", name: "question2" }, { type: "text", name: "question1" },
      { type: "text", name: "a", valueName: "question2" }, { type: "text", name: "b", valueName: "question1" }] });
    const names = page.elements.map((el: any) => el.name);
    expect(names.slice(0, 2)).toEqual(["question1", "question2"]);
    expect([page.elements[2].valueName, page.elements[3].valueName]).toEqual(["question1", "question2"]);
  });
  test("a Dynamic Panel converted to a panel: its questions get names the survey doesn't have", () => {
    const creator = createCreator({ elements: [city(), { type: "paneldynamic", name: "pd", templateElements: [city(), { type: "text", name: "free" }] }] });
    const json = creator.JSON;
    const types: Array<string> = [];
    creator.onModified.add((_, options) => { types.push(options.type); });
    creator.selectElement(creator.survey.getQuestionByName("pd"));
    creator.convertCurrentQuestion("panel");
    expect((<any>creator.survey.pages[0].elements[1]).elements.map((el: any) => el.name)).toEqual(["city1", "free"]);
    expect(types).toContain("QUESTION_CONVERTED");
    const converted = creator.JSON;
    creator.undo();
    expect(creator.JSON, "undo").toEqual(json);
    creator.redo();
    expect(creator.JSON, "redo").toEqual(converted);
  });
  test("a merged survey renames only what the survey itself has", () => {
    const creator = createCreator();
    creator.addCollectionItemsJson({ pages: [{ name: "page2", elements: [city(), { type: "text", name: "w2", visibleIf: allForms },
      { type: "text", name: "wPd1" },
      { type: "paneldynamic", name: "pdNew", templateElements: [city(), witness("w3")] },
      { type: "matrixdynamic", name: "mNew", columns: [{ name: "city" }], detailPanelMode: "underRow", detailElements: [witness("wM1")] }] }] });
    const elements: Array<any> = creator.survey.pages[1].elements;
    const renamed = "{question1} = 1 and {panel.city} = 2 and {row.city} = 3";
    expect(elements.map(el => el.name)).toEqual(["question1", "w2", "wPd1", "pdNew", "mNew"]);
    expect(elements[1].visibleIf).toBe(renamed);
    expect(elements[3].templateElements.map((el: any) => [el.name, el.visibleIf])).toEqual([["city", undefined], ["w3", renamed]]);
    expect([elements[4].columns[0].name, elements[4].detailElements[0].name, elements[4].detailElements[0].visibleIf]).toEqual(["city", "wM1", renamed]);
    expect(getWitnesses(creator)).toEqual(getExpected({}));
  });
});

describe("Drag and drop into another name scope", () => {
  const drag = (creator: CreatorTester, element: any, target: any, location: DropIndicatorPosition = DropIndicatorPosition.Bottom): void => {
    const helper: any = creator.dragDropSurveyElements;
    helper.onDragStart.fire({ draggedElement: element }, {});
    helper.draggedElement = element;
    helper.parentElement = creator.survey.pages[0];
    helper.dropTarget = target;
    helper.dragOverIndicatorElement = target;
    helper.dragOverLocation = location;
    helper.doDrop();
    helper.onDragEnd.fire({}, { draggedElement: element, fromElement: element });
  };
  test("a taken name is replaced; one undo restores the place and the name", () => {
    const creator = createCreator();
    const json = creator.JSON;
    const s = getScopes(creator);
    const moved = find(s.survey, "city");
    drag(creator, moved, find(s.pd1, "wPd1"));
    expect(s.pd1.elements.map((el: any) => el.name)).toEqual(["city", "wPd1", "city1", "pdNested"]);
    expect(s.pd1.elements[2] === moved).toBe(true);
    expect(find(s.survey, "city")).toBeFalsy();
    expect(getWitnesses(creator), "a move doesn't rewrite").toEqual(getExpected({}));
    const movedJSON = creator.JSON;
    creator.undo();
    expect(creator.JSON, "undo").toEqual(json);
    creator.redo();
    expect(creator.JSON, "redo").toEqual(movedJSON);
  });
  test("from a template to the survey, to the columns of a matrix, and inside an empty template", () => {
    const creator = createCreator({ elements: [city(), { type: "paneldynamic", name: "pd1", templateElements: [city(), { type: "text", name: "c1" }] },
      { type: "paneldynamic", name: "pd2" }, { type: "matrixdynamic", name: "m", columns: [{ name: "c1" }], detailPanelMode: "underRow", detailElements: [{ type: "text", name: "d" }] }] });
    const q = (name: string): any => creator.survey.getQuestionByName(name);
    drag(creator, find(q("pd1").template, "city"), q("m"));
    expect(creator.survey.pages[0].elements.map((el: any) => el.name)).toEqual(["city", "pd1", "pd2", "m", "city1"]);
    drag(creator, find(q("pd1").template, "c1"), q("m").detailElements[0]);
    expect(q("m").detailElements.map((el: any) => el.name)).toEqual(["d", "c2"]);
    drag(creator, q("city"), q("pd2"), DropIndicatorPosition.Inside);
    expect(q("pd2").templateElements.map((el: any) => el.name), "a free name stays").toEqual(["city"]);
  });
  test("every element of a moved panel is checked, a template inside it is not", () => {
    const creator = createCreator({ elements: [
      { type: "panel", name: "p", elements: [city(), { type: "text", name: "free", visibleIf: "{city} = 1" }, { type: "paneldynamic", name: "pdIn", templateElements: [city()] }] },
      { type: "paneldynamic", name: "pd", templateElements: [city(), { type: "panel", name: "p" }] }] });
    const template = (<any>creator.survey.getQuestionByName("pd")).template;
    const panel = creator.survey.getPanelByName("p");
    drag(creator, panel, template.elements[1]);
    expect(template.elements.map((el: any) => el.name)).toEqual(["city", "p", "p1"]);
    expect(panel.elements.map((el: any) => [el.name, el.visibleIf])).toEqual([["city1", undefined], ["free", "{city} = 1"], ["pdIn", undefined]]);
    expect((<any>panel.elements[2]).templateElements[0].name).toBe("city");
  });
  test("onGenerateNewName returns the same name for every moved element", () => {
    const creator = createCreator({ elements: [{ type: "panel", name: "p", elements: [{ type: "text", name: "a" }, { type: "text", name: "b" }] },
      { type: "paneldynamic", name: "pd", templateElements: [{ type: "text", name: "a" }, { type: "text", name: "b" }] }] });
    creator.onGenerateNewName.add((_, options) => { options.name = "fixed"; });
    const panel = creator.survey.getPanelByName("p");
    drag(creator, panel, (<any>creator.survey.getQuestionByName("pd")).templateElements[1]);
    expect(panel.elements.map((el: any) => el.name)).toEqual(["fixed", "fixed1"]);
  });
  test("a rename still updates expressions after a handler has thrown during a drop", () => {
    const creator = createCreator();
    const s = getScopes(creator);
    const handler = (): void => { throw new Error("handler"); };
    creator.onGenerateNewName.add(handler);
    expect(() => drag(creator, find(s.survey, "city"), find(s.pd1, "wPd1"))).toThrow("handler");
    creator.onGenerateNewName.remove(handler);
    find(s.survey, "city").name = "town";
    expect(find(s.survey, "wSurvey").visibleIf).toBe(surveyRenamed);
  });
  test("a move inside its scope keeps the name", () => {
    const creator = createCreator();
    const s = getScopes(creator);
    drag(creator, find(s.pd2, "city"), find(find(s.pd2, "panelIn2"), "wPd2"));
    expect(find(s.pd2, "panelIn2").elements.map((el: any) => el.name)).toEqual(["wPd2", "city"]);
  });
});

describe("The page editor of the Property Grid moves an element out of its name scope", () => {
  const setPage = (creator: CreatorTester, element: any, page: string): void => {
    creator.selectElement(element);
    (<any>creator).designerPropertyGrid.survey.getQuestionByName("page").value = page;
  };
  const create = (): CreatorTester => createCreator({ pages: [
    { name: "page1", elements: [city(), { type: "text", name: "w", visibleIf: "{city} = 1" },
      { type: "paneldynamic", name: "pd", templateElements: [city(), { type: "panel", name: "p", elements: [{ type: "text", name: "w" }, { type: "text", name: "free", visibleIf: "{panel.city} = 1" }] }] }] },
    { name: "page2", elements: [{ type: "text", name: "x" }] }] });
  test.each([["a question", "city", ["x", "city1"], []], ["a panel", "p", ["x", "p"], ["w1", "free"]]])("%s gets names that the survey doesn't have; one undo restores all", (_: string, name: string, names: Array<string>, inner: Array<string>) => {
    const creator = create();
    const json = creator.JSON;
    const template = (<any>creator.survey.getQuestionByName("pd")).template;
    const element = find(template, name);
    setPage(creator, element, "page2");
    expect(creator.survey.pages[1].elements.map(el => el.name)).toEqual(names);
    expect(creator.survey.pages[1].elements[1] === element).toBe(true);
    expect((element.elements || []).map((el: any) => el.name)).toEqual(inner);
    expect(creator.survey.getQuestionByName("w").visibleIf, "a move doesn't rewrite").toBe("{city} = 1");
    const moved = creator.JSON;
    creator.undo();
    expect(creator.JSON, "undo").toEqual(json);
    creator.redo();
    expect(creator.JSON, "redo").toEqual(moved);
  });
  test("a question of the survey keeps its name, the next change is another undo step", () => {
    const creator = create();
    const json = creator.JSON;
    const question = creator.survey.getQuestionByName("city");
    setPage(creator, question, "page2");
    expect(creator.survey.pages[1].elements.map(el => el.name)).toEqual(["x", "city"]);
    question.title = "City";
    creator.undo();
    expect(question.title).toBe("city");
    expect(question.page.name).toBe("page2");
    creator.undo();
    expect(creator.JSON).toEqual(json);
  });
});

describe("Elements with equal names are collapsed separately in the designer", () => {
  const getCollapsed = (creator: CreatorTester): any => {
    const s = getScopes(creator);
    return [s.survey, s.pd1, s.nested, s.m1].map(container => creator.designerStateManager.getElementCollapsed(find(container, "city")));
  };
  test("a collapsed element of a template", () => {
    const creator = createCreator();
    creator.designerStateManager.setElementCollapsed(find(getScopes(creator).pd1, "city"), true);
    expect(getCollapsed(creator)).toEqual([false, true, false, false]);
    creator.designerStateManager.setElementCollapsed(find(getScopes(creator).survey, "city"), true);
    creator.designerStateManager.setElementCollapsed(find(getScopes(creator).pd1, "city"), false);
    expect(getCollapsed(creator)).toEqual([true, false, false, false]);
  });
  test("the state of a template element is kept when the survey is created again", () => {
    const creator = createCreator();
    creator.designerStateManager.setElementCollapsed(find(getScopes(creator).pd1, "city"), true);
    const json = creator.JSON;
    creator.JSON = json;
    expect(getCollapsed(creator)).toEqual([false, true, false, false]);
  });
  test("a moved element takes its state to another scope", () => {
    const creator = createCreator({ elements: [{ type: "text", name: "a" }, { type: "paneldynamic", name: "pd", templateElements: [{ type: "text", name: "b" }] }] });
    const question: any = creator.survey.getQuestionByName("a");
    creator.designerStateManager.setElementCollapsed(question, true);
    creator.survey.startMovingQuestion();
    question.parent.removeElement(question);
    (<any>creator.survey.getQuestionByName("pd")).template.addElement(question);
    creator.survey.stopMovingQuestion();
    expect(creator.designerStateManager.getElementCollapsed(question)).toBe(true);
    const json = creator.JSON;
    creator.JSON = json;
    expect(creator.designerStateManager.getElementCollapsed(find((<any>creator.survey.getQuestionByName("pd")).template, "a"))).toBe(true);
  });
});
