import { MatrixDropdownColumn, QuestionMatrixDynamicModel } from "survey-core";
import { CreatorTester } from "../creator-tester";
import { QuestionExpressionEditModel } from "../../src/custom-questions/question-expression-edit";
import { ConditionEditor } from "../../src/property-grid/condition-survey";
import { SurveyLogicUI } from "../../src/components/tabs/logic-ui";
import { TabLogicPlugin } from "../../src/components/tabs/logic-plugin";
import { editorLocalization } from "../../src/editorLocalization";
import { createCreator, input } from "./helpers";

import "../../src/property-grid/condition";

// The text editor of the condition popup and of the Logic tab's rule editor is an expressionedit

const json = {
  elements: [
    {
      type: "matrixdynamic", name: "m", cellType: "text",
      columns: [{ name: "c1" }, { name: "c2", visibleIf: "{row.c1} = 1" }, { name: "c3", visibleIf: "{q1} > 7" }, { name: "c4", visibleIf: "{q1} > 5" }]
    },
    { type: "text", name: "q1" },
    { type: "text", name: "q2", visibleIf: "{q1} = 1" },
    { type: "text", name: "q3", visibleIf: "{q1} + 1 > 2" },
    { type: "text", name: "q4", visibleIf: "{q1} > 7" }
  ]
};
function variableIds(question: QuestionExpressionEditModel): Array<string> {
  const suggestions = question.editor.getSuggestions();
  return !!suggestions ? suggestions.items.map(item => item.id).filter(id => id.indexOf("variable:") === 0) : [];
}
// rendered: the renderer creates the engine
function textEditorOf(editor: ConditionEditor): QuestionExpressionEditModel {
  const question = <QuestionExpressionEditModel><any>editor.textEditor;
  question.ensureEditor();
  return question;
}
function getColumn(creator: CreatorTester, name: string): MatrixDropdownColumn {
  return (<QuestionMatrixDynamicModel>creator.survey.getQuestionByName("m")).getColumnByName(name);
}
function editRule(creator: CreatorTester, expression: string): SurveyLogicUI {
  const logic = new SurveyLogicUI(creator.survey, creator);
  logic.editItem(logic.items.filter(item => item.expression === expression)[0]);
  return logic;
}

describe("the condition editor's text editor", () => {
  test("the popup's text mode is an expressionedit scoped to the condition's object", () => {
    const creator = createCreator(json, true);
    const column = getColumn(creator, "c2");
    const editor = new ConditionEditor(creator.survey, column, creator, "visibleIf");
    expect(editor.isModal).toBe(true);
    editor.setIsFastEntry(true);
    const question = textEditorOf(editor);
    expect(question.visible).toBe(true);
    expect(question.getType()).toBe("expressionedit");
    expect(question instanceof QuestionExpressionEditModel).toBe(true);
    expect(question.textUpdateMode).toBe("onTyping");
    expect(question.editor.owner.obj).toBe(column);
    expect(question.editor.owner.propertyName).toBe("visibleIf");
    expect(question.editor.owner.isCondition).toBe(true);
    expect(question.editor.owner.survey).toBe(creator.survey);
    expect(question.editor.text).toBe("{row.c1} = 1");
    input(question, "{row.");
    expect(variableIds(question)).toEqual(["variable:row.c1", "variable:row.c3", "variable:row.c4"]);
  });
  test("the Logic tab's text mode is scoped to the element of a rule inside a matrix", () => {
    const creator = createCreator(json, true);
    const logic = editRule(creator, "{row.c1} = 1");
    expect(logic.expressionEditor.context.name).toBe("m");
    logic.toggleExpressionEditorIsFastEntry();
    const question = textEditorOf(logic.expressionEditor);
    expect(question.visible).toBe(true);
    expect(question.getType()).toBe("expressionedit");
    expect(question.editor.owner.obj).toBe(getColumn(creator, "c2"));
    expect(question.editor.owner.propertyName).toBe("visibleIf");
    expect(question.editor.text).toBe("{row.c1} = 1");
    input(question, "{row.");
    expect(variableIds(question)).toEqual(["variable:row.c1", "variable:row.c3", "variable:row.c4"]);
    // a known name has no problem
    input(question, "{row.c1} = 2");
    expect(question.visibleProblems).toEqual([]);
  });
  test("the Logic tab's text mode of a survey-level rule offers the survey's names", () => {
    const creator = createCreator(json, true);
    const logic = editRule(creator, "{q1} + 1 > 2");
    // the builder can't show it: the text editor is open
    const question = textEditorOf(logic.expressionEditor);
    expect(question.visible).toBe(true);
    expect(question.editor.owner.obj).toBe(creator.survey);
    input(question, "{");
    const ids = variableIds(question);
    expect(ids.indexOf("variable:q1")).toBeGreaterThan(-1);
    // the rule's own target is a name too: another action of the rule may use it
    expect(ids.indexOf("variable:q3")).toBeGreaterThan(-1);
    // no names of a matrix row or a panel: the rule has no context
    expect(ids.filter(id => id.indexOf("row.") > -1)).toEqual([]);
    input(question, "{q11} > 2");
    expect(question.visibleProblems.length).toBe(1);
    expect(question.visibleProblems[0].fixes[0].text).toBe("{q1} > 2");
    // checked as a condition: a condition that is always the same is a problem
    input(question, "1 = 1");
    expect(question.visibleProblems.length).toBe(1);
    expect(question.visibleProblems[0].message).toBe(editorLocalization.getString("ed.expressionSemanticsError"));
  });
  test("a rule whose actions are all in one matrix offers its row names, even without {row.} in the text", () => {
    const creator = createCreator(json, true);
    const logic = editRule(creator, "{q1} > 5");
    expect(logic.expressionEditor.context).toBeFalsy();
    logic.toggleExpressionEditorIsFastEntry();
    const question = textEditorOf(logic.expressionEditor);
    expect(question.editor.owner.obj).toBe(getColumn(creator, "c4"));
    input(question, "{row.");
    expect(variableIds(question)).toEqual(["variable:row.c1", "variable:row.c2", "variable:row.c3"]);
    input(question, "{row.c1} = 1 and {q1} > 1");
    expect(question.visibleProblems).toEqual([]);
  });
  test("a rule with actions inside and outside a matrix takes the survey", () => {
    const creator = createCreator(json, true);
    const editor = new ConditionEditor(creator.survey, null, creator);
    editor.isModal = false;
    const q4 = creator.survey.getQuestionByName("q4");
    let sites: Array<any> = [{ obj: getColumn(creator, "c3"), propertyName: "visibleIf" }, { obj: q4, propertyName: "visibleIf" }];
    editor.getExpressionCheckInput = () => <any>{ sites: sites };
    editor.text = "{q1} + 7 > 1";
    const question = textEditorOf(editor);
    expect(question.editor.owner.obj).toBe(creator.survey);
    // the scope is found again on the next focus: the rule's actions may have changed
    sites = [sites[0]];
    question.onFocus({});
    expect(question.editor.owner.obj).toBe(getColumn(creator, "c3"));
  });
  test("an insert in the popup and Apply write one undo step", () => {
    const creator = createCreator(json, true);
    const q2 = creator.survey.getQuestionByName("q2");
    const editor = new ConditionEditor(creator.survey, q2, creator, "visibleIf");
    editor.setIsFastEntry(true);
    const question = textEditorOf(editor);
    let changes = 0;
    q2.registerFunctionOnPropertyValueChanged("visibleIf", () => changes++, "test");
    input(question, "{q1} = 1 or ");
    question.editor.insert("{q3} = 2");
    expect(question.value).toBe("{q1} = 1 or {q3} = 2");
    expect(editor.text).toBe("{q1} = 1 or {q3} = 2");
    // nothing is written before Apply
    expect(changes).toBe(0);
    expect(editor.apply()).toBe(true);
    expect(changes).toBe(1);
    expect(q2.visibleIf).toBe("{q1} = 1 or {q3} = 2");
    creator.undo();
    expect(q2.visibleIf).toBe("{q1} = 1");
    creator.redo();
    expect(q2.visibleIf).toBe("{q1} = 1 or {q3} = 2");
  });
  test("switching rows, text and rows again keeps the text", () => {
    const creator = createCreator(json, true);
    const logic = editRule(creator, "{q1} = 1");
    const editor = logic.expressionEditor;
    const question = textEditorOf(editor);
    expect(question.visible).toBe(false);
    logic.toggleExpressionEditorIsFastEntry();
    expect(question.visible).toBe(true);
    expect(question.editor.text).toBe("{q1} = 1");
    input(question, "{q1} = 2");
    expect(editor.text).toBe("{q1} = 2");
    logic.toggleExpressionEditorIsFastEntry();
    expect(question.visible).toBe(false);
    expect(editor.panel.panels[0].getQuestionByName("questionValue").value).toBe(2);
    expect(editor.text).toBe("{q1} = 2");
    logic.toggleExpressionEditorIsFastEntry();
    expect(question.visible).toBe(true);
    expect(question.value).toBe("{q1} = 2");
    expect(question.editor.text).toBe("{q1} = 2");
    expect(logic.saveEditableItem()).toBe(true);
    expect(creator.survey.getQuestionByName("q2").visibleIf).toBe("{q1} = 2");
  });
  test("the popup: rows, text and rows again keep the text", () => {
    const creator = createCreator(json, true);
    const q2 = creator.survey.getQuestionByName("q2");
    const editor = new ConditionEditor(creator.survey, q2, creator, "visibleIf");
    editor.setIsFastEntry(true);
    const question = textEditorOf(editor);
    input(question, "{q1} = 3");
    editor.setIsFastEntry(false);
    expect(question.visible).toBe(false);
    expect(editor.text).toBe("{q1} = 3");
    editor.setIsFastEntry(true);
    expect(question.editor.text).toBe("{q1} = 3");
  });
  test("isReady, the title and canShowBuilder follow typed text", () => {
    const creator = createCreator(json, true);
    const logic = editRule(creator, "{q1} = 1");
    logic.toggleExpressionEditorIsFastEntry();
    const question = textEditorOf(logic.expressionEditor);
    input(question, "{q1} + 1 > 2");
    expect(logic.expressionEditor.isReady).toBe(true);
    expect(logic.expressionEditorCanShowBuilder).toBe(false);
    input(question, "{q1} = 5");
    expect(logic.expressionEditorCanShowBuilder).toBe(true);
    expect(logic.expressionEditor.title).toBe("{q1} = 5");
    input(question, "{q1} = ");
    expect(logic.expressionEditor.isReady).toBe(false);
  });
  test("an accepted AI expression reaches the text editor's engine", () => {
    const creator = createCreator(json, true);
    const logic = editRule(creator, "{q1} = 1");
    const editor = logic.expressionEditor;
    const question = textEditorOf(editor);
    let accepted: boolean;
    editor.onExpressionAssistantAccepted = (isTextEditor: boolean) => accepted = isTextEditor;
    editor.setTextFromAssistant("{q1} + 2 > 4");
    expect(accepted).toBe(true);
    expect(question.visible).toBe(true);
    expect(question.editor.text).toBe("{q1} + 2 > 4");
  });
  test("the Logic tab in read-only mode: no toolbar, no suggestions", () => {
    const creator = createCreator(json, true);
    creator.readOnly = true;
    const logic = editRule(creator, "{q1} + 1 > 2");
    const question = textEditorOf(logic.expressionEditor);
    expect(question.visible).toBe(true);
    expect(question.isInputReadOnly).toBe(true);
    expect(question.editor.readOnly).toBe(true);
    expect(question.hasToolbar).toBe(false);
    input(question, "{");
    expect(question.editor.getSuggestions()).toBeUndefined();
    expect(question.editor.isSuggestionsVisible).toBe(false);
  });
  test("a rule made read-only after its editor is shown", () => {
    const creator = createCreator(json, true);
    const logic = editRule(creator, "{q1} + 1 > 2");
    const question = textEditorOf(logic.expressionEditor);
    expect(question.hasToolbar).toBe(true);
    logic.readOnly = true;
    expect(question.editor.readOnly).toBe(true);
    expect(question.hasToolbar).toBe(false);
    logic.readOnly = false;
    expect(question.editor.readOnly).toBe(false);
    expect(question.hasToolbar).toBe(true);
  });
  test("the text editor starts as tall as the comment box was and grows up to the max rows", () => {
    const creator = createCreator(json, true);
    const editor = new ConditionEditor(creator.survey, creator.survey.getQuestionByName("q2"), creator, "visibleIf");
    const question = textEditorOf(editor);
    expect(question.rows).toBe(5);
    expect(question.renderedAutoGrow).toBe(true);
    expect(question.maxRows).toBe(10);
  });
  test("fitHeight keeps the parent's height while it measures, so nothing around it scrolls", () => {
    const question = new QuestionExpressionEditModel("q");
    question.rows = 2;
    const parent = { style: { minHeight: "" } };
    let minHeightWhileMeasuring: string;
    const element: any = {
      parentElement: parent, offsetHeight: 120, scrollTop: 30,
      style: { height: "120px", overflowY: "" },
      get scrollHeight() { minHeightWhileMeasuring = parent.style.minHeight; return 70; }
    };
    question.fitHeight(element, () => ({ lineHeight: "20px", paddingTop: "4px", paddingBottom: "4px", borderTopWidth: "1px", borderBottomWidth: "1px", boxSizing: "border-box" }));
    expect(minHeightWhileMeasuring).toBe("120px");
    expect(parent.style.minHeight).toBe("");
    expect(element.style.height).toBe("72px");
    expect(element.scrollTop).toBe(30);
  });
  test("a rule editor removed while focused doesn't show its problem when it is shown again", () => {
    const creator = createCreator(json, true);
    const logic = editRule(creator, "{q1} + 1 > 2");
    const question = textEditorOf(logic.expressionEditor);
    question.onFocus({});
    input(question, "{q11} > 2 or ");
    // the text ends with an operator: a syntax error at the caret
    expect(question.activeProblem).toBeTruthy();
    input(question, "{q11} > 2 or {");
    expect(question.editor.isSuggestionsVisible).toBe(true);
    // the detail panel is hidden: the input leaves the page without a blur
    question.onEditorRemoved();
    expect(question.isEditorFocused).toBe(false);
    expect(question.editor.isSuggestionsVisible).toBe(false);
    expect(question.activeProblem).toBeUndefined();
  });
  test("the problem at the caret waits while the suggestions are open", () => {
    const creator = createCreator(json, true);
    const logic = editRule(creator, "{q1} + 1 > 2");
    const question = textEditorOf(logic.expressionEditor);
    question.onFocus({});
    input(question, "{q1} > 2 or ");
    input(question, "{q1} > 2 or {");
    expect(question.visibleProblems.length).toBe(1);
    expect(question.editor.isSuggestionsVisible).toBe(true);
    expect(question.activeProblem).toBeUndefined();
    // a hovered problem still shows
    question.hoveredProblemIndex = 0;
    expect(question.activeProblem).toBe(question.visibleProblems[0]);
    question.hoveredProblemIndex = -1;
    question.editor.closeSuggestions();
    expect(question.activeProblem).toBe(question.visibleProblems[0]);
  });
  test("logicAllowTextEditExpressions: false gives a read-only text editor", () => {
    const creator = createCreator(json, true);
    creator.logicAllowTextEditExpressions = false;
    const logic = editRule(creator, "{q1} + 1 > 2");
    const question = textEditorOf(logic.expressionEditor);
    expect(question.visible).toBe(true);
    expect(question.isInputReadOnly).toBe(true);
    expect(question.editor.readOnly).toBe(true);
    expect(question.hasToolbar).toBe(false);
    input(question, "{");
    expect(question.editor.getSuggestions()).toBeUndefined();

    const popup = new ConditionEditor(creator.survey, creator.survey.getQuestionByName("q2"), creator, "visibleIf");
    popup.setIsFastEntry(true);
    expect(textEditorOf(popup).isInputReadOnly).toBe(true);
    expect(textEditorOf(popup).hasToolbar).toBe(false);
    // the rows stay editable
    expect(popup.editSurvey.readOnly).toBe(false);
  });
  describe("the problems follow a new scope without a focus", () => {
    const priceJson = { elements: [
      { type: "matrixdynamic", name: "m", cellType: "text", columns: [{ name: "price" }, { name: "c2" }] },
      { type: "text", name: "q1", visibleIf: "{row.price} + 1 > 2" }] };
    function createRuleEditor(creator: CreatorTester, sites: () => Array<any>): { editor: ConditionEditor, question: QuestionExpressionEditModel } {
      const editor = new ConditionEditor(creator.survey, null, creator);
      editor.isModal = false;
      editor.getExpressionCheckInput = () => <any>{ sites: sites() };
      editor.text = "{row.price} + 1 > 2";
      const question = textEditorOf(editor);
      expect(question.visible).toBe(true);
      expect(question.visibleProblems.map(p => p.message)).toEqual([editorLocalization.getString("ed.expressionUnknownVariable")["format"]("row.price")]);
      return { editor, question };
    }
    test("the same text set again", () => {
      const creator = createCreator(priceJson, true);
      let sites: Array<any> = [];
      const { editor, question } = createRuleEditor(creator, () => sites);
      sites = [{ obj: getColumn(creator, "c2"), propertyName: "visibleIf" }];
      editor.text = "{row.price} + 1 > 2";
      expect(question.editor.owner.obj).toBe(getColumn(creator, "c2"));
      expect(question.visibleProblems).toEqual([]);
    });
    test("the builder, then the text mode again", () => {
      const creator = createCreator(priceJson, true);
      let sites: Array<any> = [];
      const { editor, question } = createRuleEditor(creator, () => sites);
      sites = [{ obj: getColumn(creator, "c2"), propertyName: "visibleIf" }];
      editor.setIsFastEntry(false);
      editor.setIsFastEntry(true);
      expect(question.visibleProblems).toEqual([]);
    });
    test("the Logic tab: the rule's action moves to a matrix column", () => {
      const creator = createCreator(priceJson, true);
      const plugin = <TabLogicPlugin>creator.getPlugin("logic");
      plugin.activate();
      const logic = plugin.model;
      logic.editItem(logic.items[0]);
      const question = textEditorOf(logic.expressionEditor);
      expect(question.visible).toBe(true);
      expect(question.visibleProblems).toHaveLength(1);
      const panel = logic.itemEditor.panels[0];
      panel.getQuestionByName("logicTypeName").value = "column_visibility";
      panel.getQuestionByName("elementSelector").value = "m.c2";
      // compared by reference: a failed toBe on a survey element breaks vitest's diff
      expect(question.editor.owner.obj === getColumn(creator, "c2")).toBe(true);
      expect(question.visibleProblems).toEqual([]);
    });
  });
});
