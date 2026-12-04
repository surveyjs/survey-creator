import { Base, PanelModel, QuestionCompositeModel, QuestionDropdownModel, QuestionMatrixDynamicModel, SurveyModel } from "survey-core";
import { CreatorTester } from "../creator-tester";
import { PropertyGridModelTester } from "./property-grid.base";
import { QuestionAdornerViewModel } from "../../src/components/question";
import { TextareaJsonEditorModel } from "../../src/components/tabs/json-editor-textarea";
import { SurveyLogicUI } from "../../src/components/tabs/logic-ui";
import { ConditionEditor } from "../../src/property-grid/condition-survey";
// registers the value editor the Logic tab builds for a trigger
import "../../src/property-grid/values";

const addressPanel = (extra?: any): any => Object.assign({
  type: "panel", name: "panel1", valueName: "address", elements: [
    { type: "dropdown", name: "kind", choices: ["home", "work"] },
    { type: "text", name: "street" },
    { type: "text", name: "city", valueName: "town" }
  ]
}, extra || {});
const surveyJson = (mode: string = "auto", extra?: any): any => Object.assign({
  dataNesting: mode,
  elements: [addressPanel(), { type: "text", name: "q1" }, { type: "dropdown", name: "q2" }]
}, extra || {});
const twoPagesJson = (mode: string = "auto"): any => ({
  dataNesting: mode,
  pages: [
    { name: "page1", elements: [{ type: "text", name: "q1" }, { type: "dropdown", name: "q2" }] },
    { name: "page2", elements: [addressPanel()] }
  ]
});

function getEditor(obj: Base, propertyName: string): QuestionDropdownModel {
  const grid = new PropertyGridModelTester(obj);
  return <QuestionDropdownModel>grid.survey.getQuestionByName(propertyName);
}
function getValues(obj: Base, propertyName: string): Array<string> {
  return getEditor(obj, propertyName).choices.map(item => item.value);
}
function lintFindings(json: any): Array<any> {
  const creator = new CreatorTester();
  const editor = new TextareaJsonEditorModel(creator);
  editor.text = JSON.stringify(json, null, 2);
  editor.processErrors(editor.text);
  return editor.linter.findings;
}
function createCreator(json: any): CreatorTester {
  const creator = new CreatorTester();
  creator.JSON = json;
  return creator;
}
// What every question picker offers and writes in a survey
function pickerTexts(json: any): any {
  const survey = new SurveyModel(Object.assign({}, json, { triggers: [
    { type: "setvalue", expression: "{q1} = 1" },
    { type: "copyvalue", expression: "{q1} = 1" },
    { type: "skip", expression: "{q1} = 1" },
    { type: "runexpression", expression: "{q1} = 1" }] }));
  const filterSurvey = new SurveyModel(Object.assign({}, json, {
    elements: [addressPanel({ elements: [{ type: "matrixdynamic", name: "m1", columns: [{ name: "c1" }] }] }),
      { type: "matrixdynamic", name: "m0", columns: [{ name: "c1" }] }, { type: "filter", name: "f" }]
  }));
  return {
    choicesFromQuestion: getValues(survey.getQuestionByName("q2"), "choicesFromQuestion"),
    setToName: getValues(survey.triggers[0], "setToName"),
    fromName: getValues(survey.triggers[1], "fromName"),
    gotoName: getValues(survey.triggers[2], "gotoName"),
    runSetToName: getValues(survey.triggers[3], "setToName"),
    targetQuestion: getValues(filterSurvey.getQuestionByName("f"), "targetQuestion")
  };
}

describe("property editors that name a question (nested data, survey-library #12233)", () => {
  test("each editor offers an inner question by the text that finds it from the survey", () => {
    expect(pickerTexts(surveyJson())).toEqual({
      choicesFromQuestion: ["panel1.kind"],
      // sorted by the question's name: city, kind, q1, q2, street
      setToName: ["address.town", "address.kind", "q1", "q2", "address.street"],
      fromName: ["address.town", "address.kind", "q1", "q2", "address.street"],
      gotoName: ["panel1.city", "panel1.kind", "q1", "q2", "panel1.street"],
      runSetToName: ["address.town", "address.kind", "q1", "q2", "address.street"],
      targetQuestion: ["m0", "panel1.m1"]
    });
  });
  test("\"none\": every editor offers what it offers today", () => {
    expect(pickerTexts(surveyJson("none"))).toEqual({
      choicesFromQuestion: ["kind"],
      setToName: ["town", "kind", "q1", "q2", "street"],
      fromName: ["town", "kind", "q1", "q2", "street"],
      gotoName: ["city", "kind", "q1", "q2", "street"],
      runSetToName: ["town", "kind", "q1", "q2", "street"],
      targetQuestion: ["m0", "m1"]
    });
  });
  test("choicesFromQuestion written by the editor copies the inner question's choices", () => {
    const survey = new SurveyModel(surveyJson());
    const q2 = <QuestionDropdownModel>survey.getQuestionByName("q2");
    getEditor(q2, "choicesFromQuestion").value = "panel1.kind";
    expect(q2.choicesFromQuestion).toBe("panel1.kind");
    expect(q2.visibleChoices.map(c => c.value)).toEqual(["home", "work"]);
  });
  test("a Filter Control's targetQuestion written by the editor finds the inner matrix", () => {
    const survey = new SurveyModel({ dataNesting: "auto", elements: [
      addressPanel({ elements: [{ type: "matrixdynamic", name: "m1", columns: [{ name: "c1" }] }] }), { type: "filter", name: "f" }] });
    const f = survey.getQuestionByName("f");
    getEditor(f, "targetQuestion").value = "panel1.m1";
    expect(f["targetQuestion"]).toBe("panel1.m1");
    expect(f["filterTarget"]).toBe(survey.getQuestionByName("panel1.m1"));
  });
  test("a setvalue trigger written by the editor writes into the inner question", () => {
    const survey = new SurveyModel(surveyJson("auto", { triggers: [{ type: "setvalue", expression: "{q1} = 1", setValue: "x" }] }));
    getEditor(survey.triggers[0], "setToName").value = "address.street";
    expect(survey.triggers[0]["setToName"]).toBe("address.street");
    survey.setValue("q1", 1);
    expect(survey.data).toEqual({ q1: 1, address: { street: "x" } });
  });
  test("a skip trigger written by the editor goes to the inner question", () => {
    const survey = new SurveyModel(Object.assign(twoPagesJson(), { triggers: [{ type: "skip", expression: "{q1} = 1" }] }));
    getEditor(survey.triggers[0], "gotoName").value = "panel1.street";
    expect(survey.triggers[0]["gotoName"]).toBe("panel1.street");
    survey.setValue("q1", 1);
    expect(survey.currentPage.name).toBe("page2");
  });
  test("the JSON tab's linter reports nothing for what the editors wrote", () => {
    const json = surveyJson();
    json.elements.push({ type: "dropdown", name: "q3", choicesFromQuestion: "panel1.kind" });
    json.triggers = [
      { type: "setvalue", expression: "{q1} = 1", setToName: "address.street", setValue: "x" },
      { type: "copyvalue", expression: "{q1} = 1", setToName: "address.town", fromName: "address.street" },
      { type: "skip", expression: "{q1} = 1", gotoName: "panel1.street" },
      { type: "runexpression", expression: "{q1} = 1", runExpression: "1", setToName: "address.kind" }
    ];
    expect(lintFindings(json).map(f => f.ruleId + ": " + f.text)).toEqual([]);
  });
  test("the carry-forward banner names an inner source, also one written relative to its owner", () => {
    const json = surveyJson();
    json.elements.push({ type: "dropdown", name: "q3", choicesFromQuestion: "panel1.kind" });
    json.elements[0].elements.push({ type: "dropdown", name: "kind2", choicesFromQuestion: "kind" });
    const creator = createCreator(json);
    const kind = creator.survey.getQuestionByName("panel1.kind");
    const check = (name: string): void => {
      const banner = new QuestionAdornerViewModel(creator, creator.survey.getQuestionByName(name), undefined);
      expect(banner.isBannerShowing, name).toBe(true);
      const params = banner.createBannerParams();
      expect(params.actionText, name).toBe("kind");
      params.onClick();
      expect(creator.selectedElement, name).toBe(kind);
    };
    check("q3");
    check("panel1.kind2");
  });
  test("the Logic tab opens a setvalue action on an inner question: the value editor is the question's, and the texts name it", () => {
    const json = surveyJson("auto", { triggers: [
      { type: "setvalue", expression: "{q1} = 1", setToName: "address.kind", setValue: "work" },
      { type: "copyvalue", expression: "{q1} = 2", setToName: "address.town", fromName: "address.street" },
      { type: "skip", expression: "{q1} = 3", gotoName: "panel1.street" }
    ] });
    json.elements[0].elements[0].title = "Kind of address";
    const survey = new SurveyModel(json);
    const logic = new SurveyLogicUI(survey);
    expect(logic.items.map(item => item.actions[0].text)).toEqual([
      "set into question: {kind} value work",
      "copy into question: {city} value from question {street}",
      "survey skip to the question {street}"
    ]);
    logic.editItem(logic.items[0]);
    const panel = logic.itemEditor.panels[0];
    const triggerQuestionsPanel = <PanelModel>panel.getElementByName("triggerQuestionsPanel");
    const triggerEditorPanel = <PanelModel>panel.getElementByName("triggerEditorPanel");
    expect(triggerQuestionsPanel.getQuestionByName("setToName").value).toBe("address.kind");
    const setValue = <QuestionDropdownModel>triggerEditorPanel.getQuestionByName("setValue");
    expect(setValue.getType()).toBe("dropdown");
    expect(setValue.choices.map(c => c.value)).toEqual(["home", "work"]);
    expect(setValue.title).toBe("Kind of address");
    expect(setValue.value).toBe("work");
  });
  test("a binding is offered and written by the value name, which survey-core matches", () => {
    const json = surveyJson();
    json.elements.push({ type: "matrixdynamic", name: "m", rowCount: 2, columns: [{ name: "c1" }] });
    const survey = new SurveyModel(json);
    const matrix = <QuestionMatrixDynamicModel>survey.getQuestionByName("m");
    const bindings = <QuestionCompositeModel>new PropertyGridModelTester(matrix).survey.getQuestionByName("bindings");
    const editor = <QuestionDropdownModel>bindings.contentPanel.questions[0];
    expect(editor.choices.map(item => item.value)).toEqual(["town", "kind", "m", "q1", "q2", "street"]);
    editor.value = "street";
    expect(matrix.bindings.getValueNameByPropertyName("rowCount")).toBe("street");
    survey.getQuestionByName("panel1.street").value = 4;
    expect(matrix.rowCount).toBe(4);
  });
  test("a container's valueName change leaves gotoName, a path of names, as it is; setToName follows", () => {
    const json = surveyJson("panel");
    json.elements[0].name = "address";
    delete json.elements[0].valueName;
    json.triggers = [{ type: "skip", expression: "{q1} = 1", gotoName: "address.street" },
      { type: "setvalue", expression: "{q1} = 2", setToName: "address.street", setValue: "x" }];
    const creator = createCreator(json);
    creator.survey.getPanelByName("address").valueName = "addr";
    expect(creator.survey.triggers.map(t => t["gotoName"] || t["setToName"])).toEqual(["address.street", "addr.street"]);
    creator.survey.getPanelByName("address").name = "home";
    expect(creator.survey.triggers.map(t => t["gotoName"] || t["setToName"])).toEqual(["home.street", "addr.street"]);
    creator.undo();
    creator.undo();
    expect(creator.survey.triggers.map(t => t["gotoName"] || t["setToName"])).toEqual(["address.street", "address.street"]);
  });
  test("a top-level question renamed in a nesting survey: gotoName and choicesFromQuestion follow as today", () => {
    const json = surveyJson();
    json.elements[1] = { type: "dropdown", name: "q1", choices: ["a"] };
    json.elements[2].choicesFromQuestion = "q1";
    json.triggers = [{ type: "skip", expression: "{q2} = 1", gotoName: "q1" }];
    const creator = createCreator(json);
    creator.survey.getQuestionByName("q1").name = "q1new";
    expect(creator.survey.getQuestionByName("q2")["choicesFromQuestion"]).toBe("q1new");
    expect(creator.survey.triggers[0]["gotoName"]).toBe("q1new");
    creator.undo();
    expect(creator.survey.getQuestionByName("q2")["choicesFromQuestion"]).toBe("q1");
    expect(creator.survey.triggers[0]["gotoName"]).toBe("q1");
  });
  test("the condition editor gives a question that copies choices from an inner question those choices", () => {
    const json = surveyJson();
    json.elements[2].choicesFromQuestion = "panel1.kind";
    json.elements[1].visibleIf = "{q2} = 'home'";
    const survey = new SurveyModel(json);
    const editor = new ConditionEditor(survey, survey.getQuestionByName("q1"), undefined, "visibleIf");
    const value = <QuestionDropdownModel>editor.panel.panels[0].getQuestionByName("questionValue");
    expect(value.getType()).toBe("dropdown");
    expect(value.choices.map(c => c.value)).toEqual(["home", "work"]);
    expect(value.value).toBe("home");
    expect(editor.text).toBe("{q2} = 'home'");
  });
  test("renaming panel1 rewrites the stored paths of names through it, in the rename's undo step", () => {
    const json = twoPagesJson();
    json.pages[0].elements[1].choicesFromQuestion = "panel1.kind";
    json.pages[0].elements.push({ type: "filter", name: "f", targetQuestion: "panel1.m1" });
    json.pages[1].elements[0].elements.push({ type: "matrixdynamic", name: "m1", columns: [{ name: "c1" }] });
    // relative to its owner: not through panel1's name
    json.pages[1].elements[0].elements.push({ type: "dropdown", name: "kind2", choicesFromQuestion: "kind" });
    json.triggers = [{ type: "skip", expression: "{q1} = 1", gotoName: "panel1.street" },
      { type: "setvalue", expression: "{q1} = 2", setToName: "address.street", setValue: "x" }];
    const creator = createCreator(json);
    const texts = (): Array<string> => [
      creator.survey.getQuestionByName("q2")["choicesFromQuestion"],
      creator.survey.getQuestionByName("f")["targetQuestion"],
      creator.survey.triggers[0]["gotoName"],
      creator.survey.triggers[1]["setToName"],
      creator.survey.getAllQuestions().filter(q => q.name === "kind2")[0]["choicesFromQuestion"]];
    creator.survey.getPanelByName("panel1").name = "home";
    expect(texts()).toEqual(["home.kind", "home.m1", "home.street", "address.street", "kind"]);
    creator.undo();
    expect(creator.survey.getPanelByName("panel1")).toBeTruthy();
    expect(texts()).toEqual(["panel1.kind", "panel1.m1", "panel1.street", "address.street", "kind"]);
    creator.redo();
    expect(texts()).toEqual(["home.kind", "home.m1", "home.street", "address.street", "kind"]);
  });
  test("renaming an inner question rewrites the stored path of names that reaches it", () => {
    const json = surveyJson();
    json.elements[2].choicesFromQuestion = "panel1.kind";
    json.triggers = [{ type: "skip", expression: "{q1} = 1", gotoName: "panel1.street" }];
    const creator = createCreator(json);
    creator.survey.getQuestionByName("panel1.kind").name = "kindX";
    creator.survey.getQuestionByName("panel1.street").name = "road";
    expect(creator.survey.getQuestionByName("q2")["choicesFromQuestion"]).toBe("panel1.kindX");
    expect(creator.survey.triggers[0]["gotoName"]).toBe("panel1.road");
    creator.undo();
    creator.undo();
    expect(creator.survey.getQuestionByName("q2")["choicesFromQuestion"]).toBe("panel1.kind");
    expect(creator.survey.triggers[0]["gotoName"]).toBe("panel1.street");
  });
  test("the choicesFromQuestion editor leaves out a question that copies from the edited one through a path", () => {
    const json = surveyJson();
    json.elements[0].elements[0].choicesFromQuestion = "q2";
    json.elements.push({ type: "dropdown", name: "q3", choicesFromQuestion: "panel1.kind" });
    json.elements.push({ type: "dropdown", name: "q4" });
    const survey = new SurveyModel(json);
    // kind copies from q2 and q3 from kind: both would make a circle
    expect(getValues(survey.getQuestionByName("q2"), "choicesFromQuestion")).toEqual(["q4"]);
    // the current source stays listed
    expect(getValues(survey.getQuestionByName("q3"), "choicesFromQuestion")).toEqual(["panel1.kind", "q2", "q4"]);
  });
});
