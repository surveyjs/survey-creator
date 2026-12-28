import { ConditionsParser, FunctionFactory, SurveyModel, settings as surveySettings } from "survey-core";
import { CreatorTester } from "../creator-tester";
import {
  ExpressionEditorModel, IExpressionSuggestions
} from "../../src/expression-editor/expression-editor";
import { tokenizeExpression, IExpressionToken } from "../../src/expression-editor/expression-tokens";
import { PropertyGridEditorExpression } from "../../src/property-grid/condition";
import { editorLocalization } from "../../src/editorLocalization";
import { ExpressionPickerModel } from "../../src/expression-editor/expression-picker";
import { createCreator, createEditor, createOwner } from "./helpers";

import "../../src/property-grid/condition-survey";

// "|" in the text marks the caret
function type(editor: ExpressionEditorModel, textWithCaret: string): void {
  const caret = textWithCaret.indexOf("|");
  editor.setText(textWithCaret.slice(0, caret) + textWithCaret.slice(caret + 1), caret);
}
// types the text one character at a time at the end of the current text
function typeChars(editor: ExpressionEditorModel, chars: string): void {
  for (let i = 0; i < chars.length; i++) {
    const text = editor.text + chars[i];
    editor.setText(text, text.length);
  }
}
function tokenText(tokens: Array<IExpressionToken>): Array<string> {
  return tokens.filter(t => t.type !== "whitespace").map(t => t.type + ":" + t.text);
}
function ids(res: IExpressionSuggestions): Array<string> {
  return !res ? [] : res.items.map(item => item.id);
}
function titles(res: IExpressionSuggestions): Array<string> {
  return !res ? [] : res.items.map(item => item.title);
}
function key(name: string, ctrlKey?: boolean): any {
  return { key: name, ctrlKey: !!ctrlKey };
}

const fruitJson = {
  elements: [
    { type: "radiogroup", name: "fruit", title: "Favorite fruit", choices: [{ value: "apple", text: "Apple" }, "banana", { value: "o'neil", text: "O'Neil" }] },
    { type: "checkbox", name: "colors", choices: ["red", "green", "blue"] },
    { type: "rating", name: "score" },
    { type: "boolean", name: "agree" },
    { type: "text", name: "age", inputType: "number" },
    { type: "text", name: "target" },
  ]
};

describe("Expression editor: tokens", () => {
  test("tokens cover the whole text with no gaps", () => {
    const text = "iif({age} >= 18, 'adult', \"kid\") and {fruit} anyof ['apple', 2.5] or !{agree} notempty";
    const tokens = tokenizeExpression(text);
    let pos = 0;
    tokens.forEach(t => {
      expect(t.start).toBe(pos);
      expect(t.end).toBeGreaterThan(t.start);
      expect(t.text).toBe(text.substring(t.start, t.end));
      pos = t.end;
    });
    expect(pos).toBe(text.length);
    expect(tokenText(tokens)).toEqual([
      "function:iif", "bracket:(", "variable:{age}", "operator:>=", "number:18", "punctuation:,", "string:'adult'", "punctuation:,",
      "string:\"kid\"", "bracket:)", "operator:and", "variable:{fruit}", "operator:anyof", "bracket:[", "string:'apple'", "punctuation:,",
      "number:2.5", "bracket:]", "operator:or", "operator:!", "variable:{agree}", "operator:notempty"
    ]);
  });
  test("word and symbol operators come from getExpressionOperators, keywords are recognized", () => {
    const tokens = tokenizeExpression("{a} contains 'x' && {b} notcontain 1 || {c} *= 'y' and {d} <> true or {e} == false");
    expect(tokenText(tokens)).toEqual([
      "variable:{a}", "operator:contains", "string:'x'", "operator:&&", "variable:{b}", "operator:notcontain", "number:1", "operator:||",
      "variable:{c}", "operator:*=", "string:'y'", "operator:and", "variable:{d}", "operator:<>", "keyword:true", "operator:or",
      "variable:{e}", "operator:==", "keyword:false"
    ]);
    expect(tokenText(tokenizeExpression("{a} EMPTY or {b} AnyOf [1]"))).toEqual([
      "variable:{a}", "operator:EMPTY", "operator:or", "variable:{b}", "operator:AnyOf", "bracket:[", "number:1", "bracket:]"
    ]);
  });
  test("an unclosed string or variable runs to the end of the text", () => {
    expect(tokenText(tokenizeExpression("{a} = 'abc"))).toEqual(["variable:{a}", "operator:=", "string:'abc"]);
    expect(tokenText(tokenizeExpression("{a} = 'it\\'s"))).toEqual(["variable:{a}", "operator:=", "string:'it\\'s"]);
    expect(tokenText(tokenizeExpression("{a} = {ab"))).toEqual(["variable:{a}", "operator:=", "variable:{ab"]);
    expect(tokenText(tokenizeExpression("{ab and {c} = 1"))).toEqual(["variable:{ab and ", "variable:{c}", "operator:=", "number:1"]);
    expect(tokenText(tokenizeExpression("}#"))).toEqual(["unknown:}", "unknown:#"]);
    expect(tokenizeExpression("")).toEqual([]);
  });
  test("respects custom variable delimiters", () => {
    surveySettings.expressionVariableDelimiters = { start: "{{", end: "}}" };
    try {
      expect(tokenText(tokenizeExpression("{{a}} = 1 and {{b.c}} empty and {{d"))).toEqual([
        "variable:{{a}}", "operator:=", "number:1", "operator:and", "variable:{{b.c}}", "operator:empty", "operator:and", "variable:{{d"
      ]);
    } finally {
      surveySettings.expressionVariableDelimiters = { start: "{", end: "}" };
    }
  });
  test("negate: a word before an operand is the operator, before ( a function call, as the parser reads them", () => {
    const word: any = new ConditionsParser().parseExpression("negate {a}");
    expect(word.getType()).toBe("unary");
    expect(word.operatorName).toBe("negate");
    const call: any = new ConditionsParser().parseExpression("negate({a})");
    expect(call.getType()).toBe("function");
    expect(tokenText(tokenizeExpression("negate {a}"))).toEqual(["operator:negate", "variable:{a}"]);
    expect(tokenText(tokenizeExpression("negate({a})"))).toEqual(["function:negate", "bracket:(", "variable:{a}", "bracket:)"]);
  });
  test("the model tokenizes only when the text changes", () => {
    const editor = new ExpressionEditorModel(createOwner(new SurveyModel(), undefined, "expression"));
    editor.setText("{a} + 1", 0);
    const tokens = editor.tokens;
    editor.setCaret(3);
    expect(editor.tokens).toBe(tokens);
    editor.setText("{a} + 1", 2);
    expect(editor.tokens).toBe(tokens);
    editor.setText("{a} + 2", 2);
    expect(editor.tokens).not.toBe(tokens);
    expect(tokenText(editor.tokens)).toEqual(["variable:{a}", "operator:+", "number:2"]);
  });
});

describe("Expression editor: suggestions", () => {
  test("inside {: the condition list, filtered by name and title, prefix matches first", () => {
    const creator = createCreator(fruitJson);
    const editor = createEditor(creator, "target", "visibleIf");
    type(editor, "{|");
    let res = editor.getSuggestions();
    expect(res.kind).toBe("variables");
    expect(res.from).toBe(0);
    expect(res.to).toBe(1);
    expect(ids(res)).toEqual(["variable:age", "variable:agree", "variable:colors", "variable:fruit", "variable:score"]);
    expect(res.items[0].insertText).toBe("{age}");
    expect(res.items[0].kind).toBe("variable");
    type(editor, "{|} = 1");
    res = editor.getSuggestions();
    expect(res.from).toBe(0);
    expect(res.to).toBe(2);
    type(editor, "{AG|");
    expect(ids(editor.getSuggestions())).toEqual(["variable:age", "variable:agree"]);
    type(editor, "{re|");
    expect(ids(editor.getSuggestions())).toEqual(["variable:agree", "variable:score"]);
  });
  test("useElementTitles: the title is shown, both title and name match", () => {
    const creator = createCreator(fruitJson);
    creator.useElementTitles = true;
    const editor = createEditor(creator, "target", "visibleIf");
    type(editor, "{favor|");
    let res = editor.getSuggestions();
    expect(ids(res)).toEqual(["variable:fruit"]);
    expect(res.items[0].title).toBe("Favorite fruit");
    expect(res.items[0].insertText).toBe("{fruit}");
    type(editor, "{fru|");
    res = editor.getSuggestions();
    expect(ids(res)).toEqual(["variable:fruit"]);
  });
  test("a host filters the list through onConditionGetQuestionList; the editor argument is undefined", () => {
    const creator = createCreator(fruitJson);
    const editors = [];
    creator.onConditionGetQuestionList.add((sender, options) => {
      editors.push(options.editor);
      options.list = options.list.filter(item => item.name !== "score");
    });
    const editor = createEditor(creator, "target", "visibleIf");
    type(editor, "{|");
    expect(ids(editor.getSuggestions())).toEqual(["variable:age", "variable:agree", "variable:colors", "variable:fruit"]);
    expect(editors).toHaveLength(1);
    expect(editors[0]).toBeUndefined();
  });
  test("calculated values and variable presets are listed", () => {
    const creator = new CreatorTester({ variablePresets: { presets: [{ name: "p1", variables: { userRole: "admin" } }] } } as any);
    creator.JSON = { calculatedValues: [{ name: "total", expression: "1 + 1" }], elements: [{ type: "text", name: "q1" }, { type: "text", name: "q2" }] };
    const editor = createEditor(creator, "q2", "visibleIf");
    type(editor, "{|");
    const res = ids(editor.getSuggestions());
    expect(res).toContain("variable:q1");
    expect(res).toContain("variable:total");
    expect(res).toContain("variable:userRole");
    expect(res).not.toContain("variable:q2");
  });
  test("a matrix column's condition offers {row.*}", () => {
    const creator = createCreator({ elements: [{ type: "matrixdynamic", name: "m", columns: [{ name: "c1" }, { name: "c2", cellType: "dropdown", choices: ["x", "y"] }] }] });
    const column = (<any>creator.survey.getQuestionByName("m")).columns[0];
    const editor = createEditor(creator, column, "visibleIf");
    type(editor, "{row|");
    expect(ids(editor.getSuggestions())).toEqual(["variable:row.c2"]);
    type(editor, "{row.c2} = |");
    const res = editor.getSuggestions();
    expect(res.kind).toBe("values");
    expect(ids(res)).toEqual(["value:x", "value:y"]);
  });
  test("a select cell without choices of its own offers the matrix's choices, then its Other item", () => {
    const creator = createCreator({ elements: [{ type: "matrixdynamic", name: "m", choices: [1, 2], columns: [{ name: "c1" }, { name: "c2", cellType: "dropdown", showOtherItem: true }] }] });
    const column = (<any>creator.survey.getQuestionByName("m")).columns[0];
    const editor = createEditor(creator, column, "visibleIf");
    type(editor, "{row.c2} = |");
    expect(ids(editor.getSuggestions())).toEqual(["value:1", "value:2", "value:other"]);
  });
  test("a select cell with choicesByUrl and a detail panel question get no matrix choices, as survey-core gives them none", () => {
    const creator = createCreator({ elements: [{ type: "matrixdynamic", name: "m", choices: [1, 2], detailPanelMode: "underRow",
      columns: [{ name: "c1" }, { name: "c2", cellType: "dropdown", choicesByUrl: { url: "http://example.com/x" } }],
      detailElements: [{ type: "dropdown", name: "d" }] }] });
    const column = (<any>creator.survey.getQuestionByName("m")).columns[0];
    const editor = createEditor(creator, column, "visibleIf");
    type(editor, "{row.c2} = |");
    expect(ids(editor.getSuggestions())).toEqual([]);
    type(editor, "{row.d} = |");
    expect(ids(editor.getSuggestions())).toEqual([]);
  });
  test("a dynamic panel's template question offers {panel.*}", () => {
    const creator = createCreator({ elements: [{ type: "paneldynamic", name: "pd", templateElements: [{ type: "text", name: "t1" }, { type: "text", name: "t2" }] }] });
    const t2 = (<any>creator.survey.getQuestionByName("pd")).template.getQuestionByName("t2");
    const editor = createEditor(creator, t2, "visibleIf");
    type(editor, "{panel.|");
    expect(ids(editor.getSuggestions())).toEqual(["variable:panel.t1"]);
  });
  test("an item condition offers {item}", () => {
    const creator = createCreator({ elements: [{ type: "checkbox", name: "q1", choices: ["a", "b"] }, { type: "text", name: "q2" }] });
    const q1 = creator.survey.getQuestionByName("q1");
    let editor = createEditor(creator, q1, "choicesVisibleIf");
    type(editor, "{it|");
    expect(ids(editor.getSuggestions())).toEqual(["variable:item"]);
    editor = createEditor(creator, (<any>q1).choices[0], "visibleIf");
    type(editor, "{it|");
    expect(ids(editor.getSuggestions())).toEqual(["variable:item"]);
    editor = createEditor(creator, q1, "visibleIf");
    type(editor, "{it|");
    expect(ids(editor.getSuggestions())).toEqual([]);
  });
  test("custom delimiters: the variable list opens after the start delimiter and inserts both delimiters", () => {
    surveySettings.expressionVariableDelimiters = { start: "{{", end: "}}" };
    try {
      const creator = createCreator(fruitJson);
      const editor = createEditor(creator, "target", "visibleIf");
      typeChars(editor, "{");
      expect(editor.isSuggestionsVisible).toBe(false);
      typeChars(editor, "{");
      expect(editor.isSuggestionsVisible).toBe(true);
      typeChars(editor, "fr");
      const res = editor.getSuggestions();
      expect(res.from).toBe(0);
      expect(res.to).toBe(4);
      expect(res.items[0].insertText).toBe("{{fruit}}");
      editor.acceptSuggestion();
      expect(editor.text).toBe("{{fruit}}");
      expect(editor.selectionStart).toBe(9);
    } finally {
      surveySettings.expressionVariableDelimiters = { start: "{", end: "}" };
    }
  });
  test("{$: the survey, then the pages, panels and questions, for an element property reference", () => {
    const creator = createCreator({
      pages: [
        { name: "page1", elements: [
          { type: "text", name: "q1" },
          { type: "panel", name: "panel1", elements: [{ type: "text", name: "q2" }] },
          { type: "paneldynamic", name: "dp", templateElements: [{ type: "text", name: "inner" }] }
        ] },
        { name: "page2", elements: [{ type: "text", name: "q3" }] }
      ]
    });
    const editor = createEditor(creator, "q3", "visibleIf");
    typeChars(editor, "{");
    expect(editor.getSuggestions().kind).toBe("variables");
    typeChars(editor, "$");
    expect(editor.isSuggestionsVisible).toBe(true);
    let res = editor.getSuggestions();
    expect(res.kind).toBe("elements");
    expect(res.from).toBe(0);
    expect(res.to).toBe(2);
    expect(titles(res)).toEqual(["survey", "page1", "q1", "panel1", "q2", "dp", "page2", "q3"]);
    expect(res.items[0].kind).toBe("element");
    expect(res.items[0].insertText).toBe("{$survey.}");
    typeChars(editor, "pa");
    expect(editor.suggestionsList.actions.map(a => a.id)).toEqual(["element:page1", "element:panel1", "element:page2"]);
    editor.acceptSuggestion();
    expect(editor.text).toBe("{$page1.}");
    expect(editor.selectionStart).toBe(8);
    expect(editor.isSuggestionsVisible).toBe(false);
    typeChars(editor, "v");
    expect(editor.getSuggestions()).toBeUndefined();
  });
  test("{$: accepting an element inside a reference keeps its property", () => {
    const creator = createCreator(fruitJson);
    const editor = createEditor(creator, "target", "visibleIf");
    type(editor, "{$fr|uitt.isVisible} = true");
    const res = editor.getSuggestions();
    expect(res.kind).toBe("elements");
    expect(res.to).toBe(8);
    expect(titles(res)).toEqual(["fruit"]);
    editor.acceptSuggestion(res.items[0]);
    expect(editor.text).toBe("{$fruit.isVisible} = true");
    expect(editor.selectionStart).toBe(8);
    type(editor, "{$fr|} = 1");
    editor.requestSuggestions();
    editor.acceptSuggestion();
    expect(editor.text).toBe("{$fruit.} = 1");
    expect(editor.selectionStart).toBe(8);
  });
  test("{$ with custom delimiters and an empty element property prefix", () => {
    surveySettings.expressionVariableDelimiters = { start: "{{", end: "}}" };
    try {
      const creator = createCreator(fruitJson);
      const editor = createEditor(creator, "target", "visibleIf");
      typeChars(editor, "{{$ag");
      expect(editor.suggestionsList.actions.map(a => a.id)).toEqual(["element:agree", "element:age", "element:page1"]);
      editor.acceptSuggestion();
      expect(editor.text).toBe("{{$agree.}}");
      expect(editor.selectionStart).toBe(9);
    } finally {
      surveySettings.expressionVariableDelimiters = { start: "{", end: "}" };
    }
    surveySettings.expressionElementPropertyPrefix = "";
    try {
      const creator = createCreator(fruitJson);
      const editor = createEditor(creator, "target", "visibleIf");
      type(editor, "{$|");
      expect(editor.getSuggestions()).toBeUndefined();
    } finally {
      surveySettings.expressionElementPropertyPrefix = "$";
    }
  });
  test("an identifier outside braces: functions, word operators, true and false", () => {
    const creator = createCreator(fruitJson);
    const editor = createEditor(creator, "target", "visibleIf");
    type(editor, "ii|");
    let res = editor.getSuggestions();
    expect(res.kind).toBe("identifiers");
    expect(res.from).toBe(0);
    expect(res.to).toBe(2);
    const iif = res.items.filter(item => item.id === "function:iif")[0];
    expect(iif.title).toBe("iif");
    expect(iif.kind).toBe("function");
    expect(iif.insertText).toBe("iif()");
    // the row shows the name only, as the function picker's does; the signature is in its description
    expect(iif.detail).toBeUndefined();
    expect(iif.functionDescription.signature.indexOf("iif(")).toBe(0);
    expect(iif.caretOffset).toBe(4);
    expect(iif.functionDescription.description).toBeTruthy();
    expect(iif.description).toBeUndefined();
    type(editor, "tr|");
    expect(ids(editor.getSuggestions())).toContain("keyword:true");
    type(editor, "any|");
    res = editor.getSuggestions();
    expect(ids(res)[0]).toBe("operator:anyof");
    type(editor, "propertyVisib|");
    expect(ids(editor.getSuggestions())).toEqual([]);
  });
  test("a function's and an operator's row show their icons; true, false, variables and values show none", () => {
    const creator = createCreator(fruitJson);
    const editor = createEditor(creator, "target", "visibleIf");
    type(editor, "|");
    const icons: { [id: string]: string } = {};
    editor.getSuggestions().items.forEach(item => icons[item.id] = item.iconName);
    expect(icons["function:iif"]).toBe("icon-toolbox-expression-24x24");
    expect(icons["operator:and"]).toBe("icon-expression-operator-24x24");
    expect(icons["keyword:true"]).toBeUndefined();
    // the function icon is the Insert function button's
    expect(editor.toolbar.getActionById("expression-insert-function").iconName).toBe(icons["function:iif"]);
    type(editor, "{fruit} |");
    const operators = editor.getSuggestions().items;
    expect(operators.length > 0).toBe(true);
    operators.forEach(item => expect(item.iconName).toBe("icon-expression-operator-24x24"));
    type(editor, "{fruit} = |");
    const values = editor.getSuggestions();
    expect(values.kind).toBe("values");
    values.items.forEach(item => expect(item.iconName).toBeUndefined());
    type(editor, "{fr|");
    editor.getSuggestions().items.forEach(item => expect(item.iconName).toBeUndefined());
  });
  test("prefix matches come first, at most 50 items", () => {
    for (let i = 0; i < 60; i++) {
      FunctionFactory.Instance.register("zzTestFunc" + i, () => 1);
    }
    FunctionFactory.Instance.register("aZzTest", () => 1);
    try {
      const editor = new ExpressionEditorModel(createOwner(new SurveyModel(), undefined, "expression"));
      type(editor, "zztest|");
      const res = editor.getSuggestions();
      expect(res.items).toHaveLength(50);
      expect(ids(res)[0]).toBe("function:zzTestFunc0");
      type(editor, "zztestfunc59|");
      expect(ids(editor.getSuggestions())).toEqual(["function:zzTestFunc59"]);
      type(editor, "aZz|");
      expect(ids(editor.getSuggestions())).toEqual(["function:aZzTest"]);
    } finally {
      for (let i = 0; i < 60; i++) {
        FunctionFactory.Instance.unregister("zzTestFunc" + i);
      }
      FunctionFactory.Instance.unregister("aZzTest");
    }
  });
  test("after a complete variable: the operators the question type takes", () => {
    const creator = createCreator(fruitJson);
    const editor = createEditor(creator, "target", "visibleIf");
    type(editor, "{colors} |");
    let res = editor.getSuggestions();
    expect(res.kind).toBe("operators");
    let list = ids(res);
    expect(list).toContain("operator:allof");
    expect(list).toContain("operator:contains");
    expect(list).not.toContain("operator:greater");
    expect(list).not.toContain("operator:negate");
    type(editor, "{age}|");
    list = ids(editor.getSuggestions());
    expect(list).toContain("operator:greater");
    expect(list).toContain("operator:contains");
    expect(list).not.toContain("operator:allof");
    expect(list).not.toContain("operator:anyof");
    type(editor, "{unknownQuestion} |");
    list = ids(editor.getSuggestions());
    expect(list).toContain("operator:allof");
    expect(list).toContain("operator:greater");
    type(editor, "{fruit} any|");
    res = editor.getSuggestions();
    expect(ids(res)).toEqual(["operator:anyof"]);
    expect(res.from).toBe(8);
    expect(res.items[0].title).toBe("anyof");
    type(editor, "{fruit} != 'apple' |");
    expect(editor.getSuggestions().kind).toBe("identifiers");
  });
  test("after an operator: the choice values, quoted the way the expression needs", () => {
    const creator = createCreator(fruitJson);
    const editor = createEditor(creator, "target", "visibleIf");
    type(editor, "{fruit} = |");
    let res = editor.getSuggestions();
    expect(res.kind).toBe("values");
    expect(res.from).toBe(10);
    expect(titles(res)).toEqual(["Apple", "banana", "O'Neil"]);
    expect(res.items.map(item => item.insertText)).toEqual(["'apple'", "'banana'", "'o\\'neil'"]);
    expect(res.items[0].detail).toBe("'apple'");
    expect(res.items[1].detail).toBeUndefined();
    expect(res.items[0].kind).toBe("value");
    type(editor, "{fruit} != 'ap|");
    res = editor.getSuggestions();
    expect(ids(res)).toEqual(["value:apple"]);
    expect(res.from).toBe(11);
    expect(res.to).toBe(14);
    type(editor, "{fruit} contains ban|");
    expect(ids(editor.getSuggestions())).toEqual(["value:banana"]);
    type(editor, "{score} = |");
    expect(ids(editor.getSuggestions())).toEqual(["value:1", "value:2", "value:3", "value:4", "value:5"]);
    expect(editor.getSuggestions().items[0].insertText).toBe("1");
    type(editor, "{agree} = |");
    expect(editor.getSuggestions().items.map(item => item.insertText)).toEqual(["true", "false"]);
    type(editor, "{age} = |");
    expect(editor.getSuggestions()).toBeFalsy();
  });
  test("inside [...]: values already listed are left out", () => {
    const creator = createCreator(fruitJson);
    const editor = createEditor(creator, "target", "visibleIf");
    type(editor, "{colors} anyof [|");
    let res = editor.getSuggestions();
    expect(res.kind).toBe("values");
    expect(ids(res)).toEqual(["value:red", "value:green", "value:blue"]);
    type(editor, "{colors} allof ['red', |]");
    expect(ids(editor.getSuggestions())).toEqual(["value:green", "value:blue"]);
    type(editor, "{colors} allof ['red', |, 'blue']");
    expect(ids(editor.getSuggestions())).toEqual(["value:green"]);
    type(editor, "{colors} anyof |");
    res = editor.getSuggestions();
    expect(res.items[0].insertText).toBe("['red']");
    expect(res.items[0].caretOffset).toBe(6);
  });
  test("inside a function's parentheses: no list, but the signature and the current parameter", () => {
    FunctionFactory.Instance.register({
      name: "testSig", func: () => 1, description: "Test description", returnType: "number",
      parameters: [{ name: "first", type: "number" }, { name: "second" }, { name: "rest", isRest: true }]
    });
    try {
      const editor = new ExpressionEditorModel(createOwner(new SurveyModel(), undefined, "expression"));
      type(editor, "testSig(|)");
      expect(editor.getSuggestions()).toBeFalsy();
      let help = editor.getSignatureHelp();
      expect(help.name).toBe("testSig");
      expect(help.signature).toBe("testSig(first: number, second, ...rest): number");
      expect(help.description).toBe("Test description");
      expect(help.parameterIndex).toBe(0);
      expect(help.parameters.map(p => p.name)).toEqual(["first", "second", "rest"]);
      type(editor, "testSig(1, iif(2, 3)|");
      help = editor.getSignatureHelp();
      expect(help.name).toBe("testSig");
      expect(help.parameterIndex).toBe(1);
      type(editor, "testSig('a,b', [1, 2], |)");
      expect(editor.getSignatureHelp().parameterIndex).toBe(2);
      type(editor, "testSig(1, 2, 3, 4, |)");
      expect(editor.getSignatureHelp().parameterIndex).toBe(2);
      type(editor, "testSig(1, iif(|");
      help = editor.getSignatureHelp();
      expect(help.name).toBe("iif");
      expect(help.parameterIndex).toBe(0);
      type(editor, "testSig(1)|");
      expect(editor.getSignatureHelp()).toBeFalsy();
      type(editor, "{a} = 1|");
      expect(editor.getSignatureHelp()).toBeFalsy();
    } finally {
      FunctionFactory.Instance.unregister("testSig");
    }
  });
  test("a function with visible: false is not suggested, but a call of it keeps its signature and is no problem", () => {
    FunctionFactory.Instance.register({
      name: "testObsoleteFn", func: () => 1, visible: false, returnType: "number", parameters: [{ name: "first", type: "number" }]
    });
    FunctionFactory.Instance.register({ name: "testObsoleteFm", func: () => 1, parameters: [{ name: "first", type: "number" }] });
    try {
      const editor = new ExpressionEditorModel(createOwner(new SurveyModel(), undefined, "expression"));
      type(editor, "testObsolete|");
      expect(ids(editor.getSuggestions())).toEqual(["function:testObsoleteFm"]);
      ["diffDays", "propertyValue"].forEach(name => {
        type(editor, name + "|");
        expect(ids(editor.getSuggestions()), name).not.toContain("function:" + name);
      });
      type(editor, "testObsoleteFn(|)");
      expect(editor.getSignatureHelp().signature).toBe("testObsoleteFn(first: number): number");
      const creatorEditor = createEditor(createCreator(fruitJson), "target", "defaultValueExpression");
      creatorEditor.setText("testObsoleteFn(1) + diffDays('2026-01-01', '2026-01-02')", 0);
      creatorEditor.validate();
      expect(creatorEditor.problems).toHaveLength(0);
      // a typo is not fixed to a hidden name
      creatorEditor.setText("testObsoleteFx(1)", 0);
      creatorEditor.validate();
      expect(creatorEditor.problems[0].fixes.map(f => f.text)).toEqual(["testObsoleteFm(1)"]);
    } finally {
      FunctionFactory.Instance.unregister("testObsoleteFn");
      FunctionFactory.Instance.unregister("testObsoleteFm");
    }
  });
  test("a function's suggestion holds its full description: signature, description, parameters, result", () => {
    FunctionFactory.Instance.register({
      name: "testParamsDescr", func: () => 1, description: "Test description", returnType: "number",
      parameters: [
        { name: "first", type: "number", description: "The first value" },
        { name: "second" },
        { name: "rest", isRest: true, optional: true, description: "Other values" }
      ]
    });
    FunctionFactory.Instance.register({ name: "testNoParamsDescr", func: () => 1, parameters: [{ name: "first" }] });
    try {
      const editor = new ExpressionEditorModel(createOwner(new SurveyModel(), undefined, "expression"));
      type(editor, "testParamsDe|");
      const item = editor.getSuggestions().items.filter(i => i.id === "function:testParamsDescr")[0];
      expect(item.functionDescription).toEqual({
        name: "testParamsDescr",
        signature: "testParamsDescr(first: number, second, ...rest?)",
        description: "Test description",
        parameters: [
          { name: "first", text: "first: number", description: "The first value" },
          { name: "second", text: "second" },
          { name: "rest", text: "...rest?", description: "Other values" }
        ],
        returnType: "number",
        resultText: "Returns: number"
      });
      // the row shows the name only; the signature hint keeps survey-core's signature, with the return type
      expect(item.detail).toBeUndefined();
      type(editor, "testParamsDescr(|");
      expect(editor.getSignatureHelp().signature).toBe("testParamsDescr(first: number, second, ...rest?): number");
      type(editor, "testNoParamsDe|");
      const noDescr = editor.getSuggestions().items.filter(i => i.id === "function:testNoParamsDescr")[0];
      // no description and no return type: no such lines
      expect(noDescr.functionDescription).toEqual({
        name: "testNoParamsDescr", signature: "testNoParamsDescr(first)", parameters: [{ name: "first", text: "first" }]
      });
    } finally {
      FunctionFactory.Instance.unregister("testParamsDescr");
      FunctionFactory.Instance.unregister("testNoParamsDescr");
    }
  });
  test("nothing inside a string that does not hold a value", () => {
    const editor = new ExpressionEditorModel(createOwner(new SurveyModel(), undefined, "expression"));
    type(editor, "'ab|c'");
    expect(editor.getSuggestions()).toBeFalsy();
    type(editor, "12|");
    expect(editor.getSuggestions()).toBeFalsy();
  });
});

describe("Expression editor: when the list opens", () => {
  test("the open list is measured again when its rows change, not on every key", () => {
    const creator = createCreator(fruitJson);
    const editor = createEditor(creator, "target", "visibleIf");
    const calls: Array<boolean> = [];
    editor.suggestionsPopup.recalculatePositionAfterRender = (isResetHeight: boolean) => { calls.push(isResetHeight); };
    typeChars(editor, "{");
    expect(editor.suggestionsList.actions.length).toBe(5);
    // the popup measures itself when it opens
    expect(calls).toEqual([]);
    typeChars(editor, "a");
    // fewer rows: a list placed where it had to be shorter gets its height again
    expect(editor.suggestionsList.actions.length).toBeLessThan(5);
    expect(calls).toEqual([true]);
    typeChars(editor, "g");
    expect(calls).toEqual([true]);
  });
  test("after {, after two identifier characters, after an operator that takes values", () => {
    const creator = createCreator(fruitJson);
    const editor = createEditor(creator, "target", "visibleIf");
    typeChars(editor, "{");
    expect(editor.isSuggestionsVisible).toBe(true);
    expect(editor.suggestionsList.actions.length).toBe(5);
    expect(editor.suggestionsList.focusedItem.id).toBe("variable:age");
    typeChars(editor, "fr");
    expect(editor.isSuggestionsVisible).toBe(true);
    expect(editor.suggestionsList.actions.map(a => a.id)).toEqual(["variable:fruit"]);
    editor.acceptSuggestion();
    expect(editor.text).toBe("{fruit}");
    expect(editor.isSuggestionsVisible).toBe(false);
    typeChars(editor, " ");
    expect(editor.isSuggestionsVisible).toBe(false);
    typeChars(editor, "=");
    expect(editor.isSuggestionsVisible).toBe(true);
    expect(editor.suggestionsList.actions.map(a => a.id)).toEqual(["value:apple", "value:banana", "value:o'neil"]);
    typeChars(editor, " ");
    expect(editor.isSuggestionsVisible).toBe(true);
    editor.onKeyDown(key("Escape"));
    expect(editor.isSuggestionsVisible).toBe(false);
    typeChars(editor, "'apple' a");
    expect(editor.isSuggestionsVisible).toBe(false);
    typeChars(editor, "n");
    expect(editor.isSuggestionsVisible).toBe(true);
    expect(editor.suggestionsList.actions.map(a => a.id)).toEqual(["operator:anyof", "operator:and"]);
    typeChars(editor, "d ");
    expect(editor.isSuggestionsVisible).toBe(false);
  });
  test("the list closes when the caret leaves the completed part", () => {
    const creator = createCreator(fruitJson);
    const editor = createEditor(creator, "target", "visibleIf");
    typeChars(editor, "{fr");
    expect(editor.isSuggestionsVisible).toBe(true);
    editor.setCaret(0);
    expect(editor.isSuggestionsVisible).toBe(false);
  });
  test("Ctrl+Space opens the list anywhere; it does nothing when read-only", () => {
    const creator = createCreator(fruitJson);
    const editor = createEditor(creator, "target", "visibleIf");
    type(editor, "|");
    expect(editor.onKeyDown(key(" ", true))).toBe(true);
    expect(editor.isSuggestionsVisible).toBe(true);
    expect(editor.suggestionsList.actions.some(a => a.id === "function:iif")).toBe(true);
    editor.closeSuggestions();
    type(editor, "iif(|)");
    editor.requestSuggestions();
    expect(editor.isSuggestionsVisible).toBe(true);
    editor.closeSuggestions();
    editor.readOnly = true;
    expect(editor.onKeyDown(key(" ", true))).toBe(false);
    expect(editor.isSuggestionsVisible).toBe(false);
    typeChars(editor, "{");
    expect(editor.isSuggestionsVisible).toBe(false);
  });
  test("a visibility handler that throws while the list hides for no matches doesn't keep a hide from outside from closing it", () => {
    const creator = createCreator(fruitJson);
    const editor = createEditor(creator, "target", "visibleIf");
    typeChars(editor, "{fr");
    expect(editor.isSuggestionsVisible).toBe(true);
    const throwing = (_: any, options: { isVisible: boolean }) => {
      if (!options.isVisible) throw new Error("visibility handler");
    };
    editor.suggestionsPopup.onVisibilityChanged.add(throwing);
    expect(() => typeChars(editor, "x")).toThrow("visibility handler");
    editor.suggestionsPopup.onVisibilityChanged.remove(throwing);
    expect(editor.isSuggestionsVisible).toBe(false);
    editor.setText("{fr", 3);
    expect(editor.isSuggestionsVisible).toBe(true);
    const close = vi.spyOn(editor, "closeSuggestions");
    editor.suggestionsPopup.hide();
    expect(close).toHaveBeenCalledTimes(1);
    editor.dispose();
  });
  test("the full list is built once per opening; typing does not rebuild it", () => {
    const creator = createCreator(fruitJson);
    let calls = 0;
    creator.onConditionGetQuestionList.add(() => { calls++; });
    const editor = createEditor(creator, "target", "visibleIf");
    typeChars(editor, "{");
    expect(calls).toBe(1);
    typeChars(editor, "fr");
    editor.onKeyDown(key("ArrowDown"));
    typeChars(editor, "u");
    expect(calls).toBe(1);
    editor.closeSuggestions();
    editor.setText("{fruit} = 'apple' and {", 23);
    expect(editor.isSuggestionsVisible).toBe(true);
    expect(calls).toBe(2);
  });
});

describe("Expression editor: insert and caret", () => {
  test("insert replaces the selection and raises onTextChanged once", () => {
    const editor = new ExpressionEditorModel(createOwner(new SurveyModel(), undefined, "expression"));
    const changes = [];
    editor.onTextChanged.add((sender, options) => changes.push(options.text + "|" + options.selectionStart));
    editor.setText("{a} + {b}", 6);
    editor.setCaret(6, 9);
    editor.insert("{c}");
    expect(editor.text).toBe("{a} + {c}");
    expect(editor.selectionStart).toBe(9);
    expect(editor.selectionEnd).toBe(9);
    expect(changes).toEqual(["{a} + {c}|9"]);
    editor.setCaret(0);
    editor.insert("iif()", { caretOffset: 4 });
    expect(editor.text).toBe("iif(){a} + {c}");
    expect(editor.selectionStart).toBe(4);
    expect(changes).toHaveLength(2);
  });
  test("accepting a function puts the caret inside the parentheses; the token being completed is replaced", () => {
    const creator = createCreator(fruitJson);
    const editor = createEditor(creator, "target", "visibleIf");
    const changes = [];
    editor.onTextChanged.add((sender, options) => changes.push(options.text));
    type(editor, "ii| + 1");
    editor.requestSuggestions();
    const item = editor.getSuggestions().items.filter(i => i.id === "function:iif")[0];
    editor.acceptSuggestion(item);
    expect(editor.text).toBe("iif() + 1");
    expect(editor.selectionStart).toBe(4);
    expect(changes).toEqual(["iif() + 1"]);
    expect(editor.isSuggestionsVisible).toBe(false);
  });
  test("accepting a variable inside an existing one replaces it with its closing brace", () => {
    const creator = createCreator(fruitJson);
    const editor = createEditor(creator, "target", "visibleIf");
    type(editor, "{fr|uitt} = 1");
    editor.requestSuggestions();
    editor.acceptSuggestion();
    expect(editor.text).toBe("{fruit} = 1");
    expect(editor.selectionStart).toBe(7);
  });
  test("an unclosed variable is completed up to the end of its name only", () => {
    const creator = createCreator(fruitJson);
    const editor = createEditor(creator, "target", "visibleIf");
    type(editor, "{fr| and {age} > 1");
    editor.requestSuggestions();
    editor.acceptSuggestion();
    expect(editor.text).toBe("{fruit} and {age} > 1");
  });
  test("accepting an operator that takes values opens the values", () => {
    const creator = createCreator(fruitJson);
    const editor = createEditor(creator, "target", "visibleIf");
    type(editor, "{fruit} |");
    editor.requestSuggestions();
    const item = editor.getSuggestions().items.filter(i => i.id === "operator:equal")[0];
    expect(item.title).toBe("=");
    editor.acceptSuggestion(item);
    expect(editor.text).toBe("{fruit} = ");
    expect(editor.isSuggestionsVisible).toBe(true);
    expect(editor.suggestionsList.actions[0].id).toBe("value:apple");
    editor.onKeyDown(key("Enter"));
    expect(editor.text).toBe("{fruit} = 'apple'");
  });
  test("accepting a value inside [...] and after anyof without a bracket", () => {
    const creator = createCreator(fruitJson);
    const editor = createEditor(creator, "target", "visibleIf");
    type(editor, "{colors} anyof |");
    editor.requestSuggestions();
    editor.acceptSuggestion();
    expect(editor.text).toBe("{colors} anyof ['red']");
    expect(editor.selectionStart).toBe(21);
    editor.setText("{colors} anyof ['red', ]", 23);
    editor.requestSuggestions();
    editor.acceptSuggestion();
    expect(editor.text).toBe("{colors} anyof ['red', 'green']");
  });
  test("accepting a value typed in an unclosed string keeps the text after it", () => {
    const creator = createCreator(fruitJson);
    const editor = createEditor(creator, "target", "visibleIf");
    type(editor, "{fruit} = 'a| and {age} > 1");
    editor.requestSuggestions();
    editor.acceptSuggestion(editor.getSuggestions().items.filter(i => i.id === "value:apple")[0]);
    expect(editor.text).toBe("{fruit} = 'apple' and {age} > 1");
  });
});

describe("Expression editor: problems", () => {
  function getRanges(editor: ExpressionEditorModel): Array<string> {
    return editor.problems.map(p => editor.text.substring(p.start, p.end) + ":" + p.message);
  }
  test("no problems for a valid expression or with expressionsValidateSyntax off", () => {
    const creator = createCreator(fruitJson);
    const editor = createEditor(creator, "target", "visibleIf");
    editor.setText("{fruit} = 'apple'", 0);
    expect(editor.validate()).toEqual([]);
    creator.expressionsValidateSyntax = false;
    editor.setText("{fruit} = = 'apple'", 0);
    expect(editor.validate()).toEqual([]);
  });
  test("a syntax error starts at the parser's position and ends at that token's end", () => {
    const creator = createCreator(fruitJson);
    const editor = createEditor(creator, "target", "visibleIf");
    editor.setText("{age} > 1 and = 2", 0);
    editor.validate();
    expect(getRanges(editor)).toEqual(["=:" + editorLocalization.getString("ed.expressionSyntaxError")]);
    expect(editor.problems[0].start).toBe(14);
    editor.setText("{age} > ", 0);
    editor.validate();
    expect(editor.problems).toHaveLength(1);
    expect(editor.problems[0].end).toBe(8);
    expect(editor.problems[0].start).toBeLessThan(8);
  });
  test("a syntax error position with custom delimiters", () => {
    surveySettings.expressionVariableDelimiters = { start: "{{", end: "}}" };
    try {
      const creator = createCreator(fruitJson);
      const editor = createEditor(creator, "target", "visibleIf");
      editor.setText("{{age}} > 1 and = 2", 0);
      editor.validate();
      expect(getRanges(editor)).toEqual(["=:" + editorLocalization.getString("ed.expressionSyntaxError")]);
    } finally {
      surveySettings.expressionVariableDelimiters = { start: "{", end: "}" };
    }
  });
  test("unknown variables and functions mark every token with that name, with Did you mean fixes", () => {
    const creator = createCreator(fruitJson);
    creator.expressionsValidateVariables = true;
    const editor = createEditor(creator, "target", "visibleIf");
    editor.setText("{frut} = 'apple' or {FRUT} = 'banana' or {age} > 1", 0);
    editor.validate();
    const message = editorLocalization.getString("ed.expressionUnknownVariable")["format"]("frut");
    expect(getRanges(editor)).toEqual(["{frut}:" + message, "{FRUT}:" + message]);
    const fixes = editor.problems[0].fixes;
    expect(fixes[0].title).toBe(editorLocalization.getString("ed.expressionDidYouMean")["format"]("fruit"));
    expect(fixes[0].text).toBe("{fruit} = 'apple' or {fruit} = 'banana' or {age} > 1");
    expect(fixes.length).toBeLessThanOrEqual(3);
    const changes = [];
    editor.onTextChanged.add((sender, options) => changes.push(options.text));
    editor.applyFix(fixes[0]);
    expect(editor.text).toBe("{fruit} = 'apple' or {fruit} = 'banana' or {age} > 1");
    expect(changes).toHaveLength(1);
  });
  test("an unknown function: every call is marked, the fix renames them all", () => {
    const creator = createCreator(fruitJson);
    const editor = createEditor(creator, "target", "defaultValueExpression");
    editor.setText("iff({age} > 1, 1, 2) + iff(1, 2, 3)", 0);
    editor.validate();
    const fnMessage = editorLocalization.getString("ed.expressionUnknownFunction")["format"]("iff");
    expect(getRanges(editor)).toEqual(["iff:" + fnMessage, "iff:" + fnMessage]);
    const fix = editor.problems[0].fixes.filter(f => f.text === "iif({age} > 1, 1, 2) + iif(1, 2, 3)")[0];
    expect(fix.title).toBe(editorLocalization.getString("ed.expressionDidYouMean")["format"]("iif"));
    editor.applyFix(fix);
    expect(editor.text).toBe("iif({age} > 1, 1, 2) + iif(1, 2, 3)");
  });
  test("a semantic error marks the whole text", () => {
    const creator = createCreator(fruitJson);
    const editor = createEditor(creator, "target", "visibleIf");
    editor.setText("1 = 1", 0);
    editor.validate();
    expect(getRanges(editor)).toEqual(["1 = 1:" + editorLocalization.getString("ed.expressionSemanticsError")]);
  });
  test("validate does nothing when the text did not change", () => {
    const creator = createCreator(fruitJson);
    const editor = createEditor(creator, "target", "visibleIf");
    editor.setText("{fruit} = = 1", 0);
    const problems = editor.validate();
    expect(problems).toHaveLength(1);
    expect(editor.validate()).toBe(problems);
  });
  test("validateValue returns the same strings as before", () => {
    const creator = createCreator(fruitJson);
    creator.expressionsValidateVariables = true;
    const q = creator.survey.getQuestionByName("target");
    const prop = <any>{ name: "visibleIf" };
    const pgEditor = new PropertyGridEditorExpression();
    const validate = (text: string) => pgEditor.validateValue(q, undefined, prop, text, creator);
    expect(validate("")).toBe("");
    expect(validate("{fruit} = 'apple'")).toBe("");
    expect(validate("{fruit} = = 1")).toBe("Syntax error.");
    expect(validate("1 = 1")).toBe("Semantic error.");
    expect(validate("iff(1, 2, 3) or {a} = 1")).toBe("Unknown function: \"iff\".");
    expect(validate("iff(1) or iff2(1)")).toBe("Unknown functions: \"iff, iff2\".");
    expect(validate("{a} = 1 or {a} = 2")).toBe("Unknown variable: \"a\".");
    expect(validate("{a} = 1 or {b} = 2")).toBe("Unknown variables: \"a, b\".");
    creator.expressionsValidateSyntax = false;
    expect(validate("{fruit} = = 1")).toBe("");
  });
});

// The names and the rewriting come from survey-core's ExpressionNameFixer, tested in survey-library.
// These check only what the editor hands it: the candidates of the site, the count and the settings.
describe("Expression editor: Did you mean fixes", () => {
  function fixTexts(editor: ExpressionEditorModel, index: number = 0): Array<string> {
    return editor.problems[index].fixes.map(f => f.text);
  }
  test("a column condition gets {row.*} names, and the rest of the text stays", () => {
    const creator = createCreator({ elements: [{ type: "text", name: "q1" },
      { type: "matrixdynamic", name: "m", columns: [{ name: "col1" }, { name: "col2" }] }] });
    creator.expressionsValidateVariables = true;
    const column = (<any>creator.survey.getQuestionByName("m")).columns[1];
    const editor = createEditor(creator, column, "visibleIf");
    editor.setText("{row.colx} = 1 and {q1} = 'a b'", 0);
    editor.validate();
    expect(editor.problems).toHaveLength(1);
    expect(editor.problems[0].fixes.map(f => f.title)).toEqual([editorLocalization.getString("ed.expressionDidYouMean")["format"]("row.col1")]);
    expect(fixTexts(editor)).toEqual(["{row.col1} = 1 and {q1} = 'a b'"]);
  });
  test("a dynamic panel's template question gets {panel.*} names", () => {
    const creator = createCreator({ elements: [{ type: "paneldynamic", name: "pd", templateElements: [{ type: "text", name: "name1" }, { type: "text", name: "t2" }] }] });
    creator.expressionsValidateVariables = true;
    const t2 = (<any>creator.survey.getQuestionByName("pd")).template.getQuestionByName("t2");
    const editor = createEditor(creator, t2, "visibleIf");
    editor.setText("{panel.namex} notempty", 0);
    editor.validate();
    expect(editor.problems).toHaveLength(1);
    expect(fixTexts(editor)).toEqual(["{panel.name1} notempty"]);
  });
  test("a function typo gets the function", () => {
    const creator = createCreator(fruitJson);
    const editor = createEditor(creator, "target", "defaultValueExpression");
    editor.setText("iff({age} > 1, 1, 2)", 0);
    editor.validate();
    expect(fixTexts(editor)).toContain("iif({age} > 1, 1, 2)");
  });
  test("two unknown names each get their own fixes", () => {
    const creator = createCreator(fruitJson);
    creator.expressionsValidateVariables = true;
    const editor = createEditor(creator, "target", "visibleIf");
    editor.setText("{frut} = 'apple' and {agee} > 1", 0);
    editor.validate();
    expect(editor.problems.map(p => editor.text.substring(p.start, p.end))).toEqual(["{frut}", "{agee}"]);
    expect(fixTexts(editor, 0)).toEqual(["{fruit} = 'apple' and {agee} > 1"]);
    // "agree" is one edit away too
    expect(fixTexts(editor, 1)).toContain("{frut} = 'apple' and {age} > 1");
  });
  test("up to three fixes", () => {
    const creator = createCreator({ elements: [{ type: "text", name: "qa1" }, { type: "text", name: "qa2" }, { type: "text", name: "qa3" }, { type: "text", name: "qa4" }, { type: "text", name: "target" }] });
    creator.expressionsValidateVariables = true;
    const editor = createEditor(creator, "target", "visibleIf");
    editor.setText("{qa} = 1", 0);
    editor.validate();
    expect(editor.problems[0].fixes).toHaveLength(3);
  });
  test("a read-only editor gets no fixes", () => {
    const creator = createCreator(fruitJson);
    creator.expressionsValidateVariables = true;
    const editor = createEditor(creator, "target", "visibleIf");
    editor.setText("{frut} = 'apple'", 0);
    editor.validate();
    expect(fixTexts(editor)).toEqual(["{fruit} = 'apple'"]);
    editor.readOnly = true;
    expect(editor.problems).toHaveLength(1);
    expect(fixTexts(editor)).toEqual([]);
    editor.setText("{frut} = 'banana'", 0);
    editor.validate();
    expect(editor.problems).toHaveLength(1);
    expect(fixTexts(editor)).toEqual([]);
    editor.readOnly = false;
    expect(fixTexts(editor)).toEqual(["{fruit} = 'banana'"]);
  });
  test("custom delimiters round-trip", () => {
    surveySettings.expressionVariableDelimiters = { start: "{{", end: "}}" };
    try {
      const creator = createCreator(fruitJson);
      creator.expressionsValidateVariables = true;
      const editor = createEditor(creator, "target", "visibleIf");
      editor.setText("{{frut}} = 'apple' and {{age}} > 1", 0);
      editor.validate();
      expect(editor.problems).toHaveLength(1);
      expect(fixTexts(editor)).toEqual(["{{fruit}} = 'apple' and {{age}} > 1"]);
    } finally {
      surveySettings.expressionVariableDelimiters = { start: "{", end: "}" };
    }
  });
});

describe("Expression editor: toolbar", () => {
  test("two actions; each opens a picker that inserts the highlighted row at the caret on Apply", () => {
    const creator = createCreator(fruitJson);
    const editor = createEditor(creator, "target", "visibleIf");
    expect(editor.toolbar.actions.map(a => a.id)).toEqual(["expression-insert-variable", "expression-insert-function"]);
    const variableAction = editor.toolbar.getActionById("expression-insert-variable");
    expect(variableAction.iconName).toBe("icon-codeeditor-24x24");
    expect(variableAction.title).toBe(editorLocalization.getString("ed.expressionInsertVariable"));
    expect(editor.toolbar.getActionById("expression-insert-function").iconName).toBe("icon-toolbox-expression-24x24");
    editor.setText("{age} > 1 and ", 14);
    variableAction.action();
    expect(variableAction.popupModel.contentComponentName).toBe("svc-expression-editor-picker");
    const picker: ExpressionPickerModel = variableAction.popupModel.contentComponentData.model;
    expect(variableAction.popupModel.isVisible).toBe(true);
    expect(picker.kind).toBe("variables");
    expect(picker.list.actions.map(a => a.id)).toEqual(["variable:age", "variable:agree", "variable:colors", "variable:fruit", "variable:score"]);
    picker.filterText = "fru";
    expect(picker.list.actions.map(a => a.id)).toEqual(["variable:fruit"]);
    expect(picker.highlightedItem.id).toBe("variable:fruit");
    // a click highlights a row and inserts nothing
    picker.list.onItemClick(picker.list.actions[0]);
    expect(editor.text).toBe("{age} > 1 and ");
    expect(variableAction.popupModel.isVisible).toBe(true);
    picker.footer.getActionById("expression-picker-apply").action();
    expect(editor.text).toBe("{age} > 1 and {fruit}");
    expect(editor.selectionStart).toBe(21);
    expect(variableAction.popupModel.isVisible).toBe(false);
  });
  test("a click on an action opens its picker with the focus in the search box", () => {
    const creator = createCreator(fruitJson);
    const editor = createEditor(creator, "target", "visibleIf");
    editor.toolbar.actions.forEach(action => {
      action.action(action, true);
      const popup = action.popupModel;
      expect(popup.isVisible, action.id).toBe(true);
      expect(popup.contentComponentData.model.getType(), action.id).toBe("expressionpicker");
      expect(popup.isFocusedContent, action.id).toBe(true);
      // the picker is a popup under the button, not a modal
      expect(popup.isModal, action.id).toBe(false);
      popup.hide();
    });
  });
  test("the function action inserts a function with the caret inside and replaces the selection", () => {
    const creator = createCreator(fruitJson);
    const editor = createEditor(creator, "target", "visibleIf");
    editor.setText("{age} + abc", 8);
    editor.setCaret(8, 11);
    const action = editor.toolbar.getActionById("expression-insert-function");
    action.action();
    const picker: ExpressionPickerModel = action.popupModel.contentComponentData.model;
    expect(picker.kind).toBe("functions");
    expect(picker.list.actions.some(a => a.id === "function:propertyVisibleIf")).toBe(false);
    picker.list.onItemClick(picker.list.actions.filter(a => a.id === "function:iif")[0]);
    picker.apply();
    expect(editor.text).toBe("{age} + iif()");
    expect(editor.selectionStart).toBe(12);
  });
  test("the actions are hidden when the editor is read-only", () => {
    const creator = createCreator(fruitJson);
    const editor = createEditor(creator, "target", "visibleIf");
    expect(editor.readOnly).toBe(false);
    expect(editor.toolbar.actions.every(a => a.visible)).toBe(true);
    editor.readOnly = true;
    expect(editor.toolbar.actions.every(a => !a.visible)).toBe(true);
    editor.readOnly = false;
    expect(editor.toolbar.actions.every(a => a.visible)).toBe(true);
  });
  // the host (the question) sets it: QuestionExpressionEditModel's tests check the rule
  test("readOnly is false until the host sets it, whatever the options say", () => {
    const creator = createCreator(fruitJson);
    creator.logicAllowTextEditExpressions = false;
    creator.readOnly = true;
    expect(createEditor(creator, "target", "visibleIf").readOnly).toBe(false);
    expect(createEditor(creator, "target", "defaultValueExpression").readOnly).toBe(false);
  });
  test("no suggestion has a detail equal to its title", () => {
    const creator = createCreator({
      elements: [
        { type: "radiogroup", name: "fruit", title: "fruit", choices: [{ value: "x", text: "'x'" }, { value: 1, text: "1" }, { value: "apple", text: "Apple" }, "banana"] },
        { type: "text", name: "age", title: "Age" },
        { type: "boolean", name: "agree" },
        { type: "text", name: "target" }
      ]
    });
    creator.useElementTitles = true;
    const editor = createEditor(creator, "target", "visibleIf");
    const items: Array<{ title: string, detail?: string }> = [];
    const collect = (text: string): void => {
      type(editor, text);
      const res = editor.getSuggestions();
      expect(res, text).toBeTruthy();
      items.push(...res.items);
    };
    collect("{|");
    collect("{fruit} |");
    collect("{fruit} = |");
    collect("{agree} = |");
    collect("{fruit} anyof [|");
    editor.toolbar.actions.forEach(action => {
      action.action();
      items.push(...action.popupModel.contentComponentData.model.list.actions.map((a: any) => a.data));
      action.popupModel.hide();
    });
    // every function, operator and keyword: the list shows the first ones
    items.push(...editor["getIdentifierEntries"]().map((e: any) => e.item));
    expect(items.some(item => !!item.detail)).toBe(true);
    expect(items.filter(item => item.detail === item.title).map(item => item.title)).toEqual([]);
  });
});

describe("Expression editor: keys", () => {
  test("Up and Down move, Enter and Tab accept, Esc closes; with no list every key passes", () => {
    const creator = createCreator(fruitJson);
    const editor = createEditor(creator, "target", "visibleIf");
    type(editor, "|");
    expect(editor.onKeyDown(key("Enter"))).toBe(false);
    expect(editor.onKeyDown(key("ArrowDown"))).toBe(false);
    expect(editor.onKeyDown(key("Tab"))).toBe(false);
    expect(editor.onKeyDown(key("Escape"))).toBe(false);
    typeChars(editor, "{");
    expect(editor.suggestionsList.focusedItem.id).toBe("variable:age");
    expect(editor.onKeyDown(key("ArrowDown"))).toBe(true);
    expect(editor.suggestionsList.focusedItem.id).toBe("variable:agree");
    expect(editor.onKeyDown(key("ArrowDown"))).toBe(true);
    expect(editor.onKeyDown(key("ArrowUp"))).toBe(true);
    expect(editor.suggestionsList.focusedItem.id).toBe("variable:agree");
    expect(editor.onKeyDown(key("Tab"))).toBe(true);
    expect(editor.text).toBe("{agree}");
    expect(editor.isSuggestionsVisible).toBe(false);
    typeChars(editor, " or {");
    expect(editor.onKeyDown(key("Escape"))).toBe(true);
    expect(editor.isSuggestionsVisible).toBe(false);
    expect(editor.onKeyDown(key("Enter"))).toBe(false);
    expect(editor.text).toBe("{agree} or {");
  });
  test("clicking a suggestion accepts it", () => {
    const creator = createCreator(fruitJson);
    const editor = createEditor(creator, "target", "visibleIf");
    typeChars(editor, "{sc");
    editor.suggestionsList.onItemClick(editor.suggestionsList.actions[0]);
    expect(editor.text).toBe("{score}");
  });
  test("the pointer moving over the list keeps the focused row: its details stay, so Show details can be clicked", () => {
    const creator = createCreator(fruitJson);
    const editor = createEditor(creator, "target", "visibleIf");
    typeChars(editor, "{");
    expect(editor.onKeyDown(key("ArrowDown"))).toBe(true);
    expect(editor.suggestionsList.focusedItem.id).toBe("variable:agree");
    editor.suggestionsList.onMouseMove(<any>{ target: undefined });
    expect(editor.suggestionsList.focusedItem.id).toBe("variable:agree");
    // Enter accepts the row the keys chose, not the first one
    expect(editor.onKeyDown(key("Enter"))).toBe(true);
    expect(editor.text).toBe("{agree}");
  });
});

describe("Expression editor: review fixes", () => {
  test("tokens: an operator word after an operand is an operator even before (", () => {
    expect(tokenText(tokenizeExpression("{a} = 1 and({b} = 2)"))).toEqual([
      "variable:{a}", "operator:=", "number:1", "operator:and", "bracket:(", "variable:{b}", "operator:=", "number:2", "bracket:)"
    ]);
    expect(tokenText(tokenizeExpression("and(1, 2)"))).toEqual(["function:and", "bracket:(", "number:1", "punctuation:,", "number:2", "bracket:)"]);
  });
  test("tokens: only the parser's whitespace and escapes", () => {
    expect(tokenText(tokenizeExpression("{a} =\u00a01"))).toEqual(["variable:{a}", "operator:=", "unknown:\u00a0", "number:1"]);
    // a backslash escapes only a quote: 'x\' and 'a\\' are unclosed, 'C:\temp' is closed
    expect(tokenText(tokenizeExpression("{a} = 'x\\' + 1"))).toEqual(["variable:{a}", "operator:=", "string:'x\\' + 1"]);
    expect(tokenText(tokenizeExpression("'a\\\\' = 1"))).toEqual(["string:'a\\\\' = 1"]);
    expect(tokenText(tokenizeExpression("'C:\\temp' = 1"))).toEqual(["string:'C:\\temp'", "operator:=", "number:1"]);
  });
  test("unknown functions are case-sensitive; a case-only typo gets its fix", () => {
    const creator = createCreator(fruitJson);
    const editor = createEditor(creator, "target", "defaultValueExpression");
    editor.setText("iif(1, 2, 3) + IIF(1, 2, 3)", 0);
    editor.validate();
    expect(editor.problems.map(p => p.start + "-" + p.end)).toEqual(["15-18"]);
    expect(editor.problems[0].fixes[0].text).toBe("iif(1, 2, 3) + iif(1, 2, 3)");
    editor.setText("IIF(1, 2, 3)", 4);
    expect(editor.getSignatureHelp()).toBeFalsy();
  });
  test("accepting a function that already has its parenthesis", () => {
    const creator = createCreator(fruitJson);
    const editor = createEditor(creator, "target", "visibleIf");
    type(editor, "ii|f(1, 2, 3)");
    editor.requestSuggestions();
    editor.acceptSuggestion(editor.getSuggestions().items.filter(i => i.id === "function:iif")[0]);
    expect(editor.text).toBe("iif(1, 2, 3)");
    expect(editor.selectionStart).toBe(4);
  });
  test("accepting an operator before a space does not double it", () => {
    const creator = createCreator(fruitJson);
    const editor = createEditor(creator, "target", "visibleIf");
    type(editor, "{fruit} | 'apple'");
    editor.requestSuggestions();
    editor.acceptSuggestion(editor.getSuggestions().items.filter(i => i.id === "operator:equal")[0]);
    expect(editor.text).toBe("{fruit} = 'apple'");
    expect(editor.selectionStart).toBe(10);
  });
  test("signature help skips arrays and grouping parentheses", () => {
    const editor = new ExpressionEditorModel(createOwner(new SurveyModel(), undefined, "expression"));
    type(editor, "iif([1, 2|");
    expect(editor.getSignatureHelp().parameterIndex).toBe(0);
    type(editor, "iif(1, ({a} + 1|");
    expect(editor.getSignatureHelp().name).toBe("iif");
    expect(editor.getSignatureHelp().parameterIndex).toBe(1);
  });
  test("values after notcontains and noneof", () => {
    const creator = createCreator(fruitJson);
    const editor = createEditor(creator, "target", "visibleIf");
    type(editor, "{colors} notcontains |");
    expect(ids(editor.getSuggestions())).toEqual(["value:red", "value:green", "value:blue"]);
    type(editor, "{colors} noneof ['green', |]");
    expect(ids(editor.getSuggestions())).toEqual(["value:red", "value:blue"]);
  });
  test("typing does not rebuild the values or the operators of one opening", () => {
    const creator = createCreator(fruitJson);
    let operatorCalls = 0;
    creator.onGetConditionOperator.add(() => { operatorCalls++; });
    const editor = createEditor(creator, "target", "visibleIf");
    const fruit: any = creator.survey.getQuestionByName("colors");
    let choiceCalls = 0;
    const getValueChoices = fruit.getValueChoices.bind(fruit);
    fruit.getValueChoices = () => { choiceCalls++; return getValueChoices(); };
    editor.setText("{colors} ", 9);
    editor.requestSuggestions();
    const calls = operatorCalls;
    expect(calls).toBeGreaterThan(0);
    typeChars(editor, "an");
    typeChars(editor, "y");
    expect(operatorCalls).toBe(calls);
    editor.closeSuggestions();
    editor.setText("{colors} anyof ", 15);
    editor.requestSuggestions();
    const choices = choiceCalls;
    expect(editor.getSuggestions().items[0].insertText).toBe("['red']");
    typeChars(editor, "[");
    expect(editor.isSuggestionsVisible).toBe(true);
    expect(editor.suggestionsList.actions[0].data.insertText).toBe("'red'");
    typeChars(editor, "'r");
    expect(editor.suggestionsList.actions.map(a => a.id)).toEqual(["value:red", "value:green"]);
    expect(choiceCalls).toBe(choices);
  });
  test("invalidateLists makes validate run again", () => {
    const creator = createCreator(fruitJson);
    creator.expressionsValidateVariables = true;
    const editor = createEditor(creator, "target", "visibleIf");
    editor.setText("{zzz} = 1", 0);
    expect(editor.validate()).toHaveLength(1);
    creator.survey.pages[0].addNewQuestion("text", "zzz");
    expect(editor.validate()).toHaveLength(1);
    editor.invalidateLists();
    expect(editor.validate()).toHaveLength(0);
  });
});

describe("Expression editor: review fixes of the question step", () => {
  test("the suggestions popup is a dropdown popup: it does not cover the page", () => {
    const creator = createCreator(fruitJson);
    const editor = createEditor(creator, "target", "visibleIf");
    expect(editor.suggestionsPopup.cssClass.split(" ")).toEqual(["svc-expression-editor__suggestions", "sv-dropdown-popup"]);
    // at the caret's line: under it, or above it when there is no room
    expect(editor.suggestionsPopup.horizontalPosition).toBe("center");
    expect(editor.suggestionsPopup.positionMode).toBe("fixed");
  });
  test("Up and Down scroll the focused row into view", () => {
    const creator = createCreator(fruitJson);
    const editor = createEditor(creator, "target", "visibleIf");
    typeChars(editor, "{");
    let scrolled = 0;
    editor.suggestionsList.scrollToFocusedItem = () => { scrolled++; };
    editor.onKeyDown(key("ArrowDown"));
    expect(scrolled).toBe(1);
    editor.onKeyDown(key("ArrowUp"));
    expect(scrolled).toBe(2);
  });
  test("keys of an IME composition and Shift/Ctrl/Alt/Meta+Up/Down pass to the input", () => {
    const creator = createCreator(fruitJson);
    const editor = createEditor(creator, "target", "visibleIf");
    typeChars(editor, "{");
    expect(editor.suggestionsList.focusedItem.id).toBe("variable:age");
    expect(editor.onKeyDown({ key: "Enter", isComposing: true })).toBe(false);
    expect(editor.onKeyDown({ key: "ArrowDown", keyCode: 229 })).toBe(false);
    // React's synthetic event keeps isComposing on the native event
    expect(editor.onKeyDown({ key: "Enter", nativeEvent: { isComposing: true } })).toBe(false);
    expect(editor.onKeyDown({ key: "ArrowDown", shiftKey: true })).toBe(false);
    expect(editor.onKeyDown({ key: "ArrowUp", ctrlKey: true })).toBe(false);
    expect(editor.onKeyDown({ key: "ArrowDown", altKey: true })).toBe(false);
    expect(editor.onKeyDown({ key: "ArrowDown", metaKey: true })).toBe(false);
    expect(editor.text).toBe("{");
    expect(editor.isSuggestionsVisible).toBe(true);
    expect(editor.suggestionsList.focusedItem.id).toBe("variable:age");
  });
});
