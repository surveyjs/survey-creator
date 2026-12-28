import { getExpressionTokens, IExpressionToken } from "../../src/expression-editor/expression-tokens";
import {
  getAcceptedText, getCallAt, getCaretContext, getContextKey, getListedValues, getNameEnd, getPrevSignificant, getTypedText,
  getValueContext, ICaretContext, isSuggestionTrigger
} from "../../src/expression-editor/expression-caret";
import { IExpressionSuggestion } from "../../src/expression-editor/expression-editor-types";
import { getFixChange } from "../../src/expression-editor/expression-problems";
import { SurveyModel } from "survey-core";
import { ExpressionEditorModel } from "../../src/expression-editor/expression-editor";
import { createOwner } from "./helpers";

// "|" in the text marks the caret
function parse(textWithCaret: string): { text: string, caret: number, tokens: Array<IExpressionToken> } {
  const caret = textWithCaret.indexOf("|");
  const text = textWithCaret.slice(0, caret) + textWithCaret.slice(caret + 1);
  return { text: text, caret: caret, tokens: getExpressionTokens(text).significant };
}
function context(textWithCaret: string, explicit?: boolean): ICaretContext {
  const p = parse(textWithCaret);
  return getCaretContext(p.text, p.tokens, p.caret, !!explicit);
}
// the context without its variable token: the variable's text instead
function brief(res: ICaretContext): any {
  if (!res) return res;
  const copy: any = { ...res };
  if (!!res.variable) copy.variable = res.variable.text;
  return copy;
}
function call(textWithCaret: string): { name: string, parameterIndex: number } {
  const p = parse(textWithCaret);
  return getCallAt(p.tokens, p.caret);
}

describe("Expression editor: tokens carry their bracket matches and operator names", () => {
  test("a bracket's matchIndex is its pair among the significant tokens", () => {
    const tokens = getExpressionTokens("f( (1), [2, [3]] )").significant;
    expect(tokens.map(t => t.text)).toEqual(["f", "(", "(", "1", ")", ",", "[", "2", ",", "[", "3", "]", "]", ")"]);
    expect(tokens.map(t => t.matchIndex)).toEqual([undefined, 13, 4, undefined, 2, undefined, 12, undefined, undefined, 11, undefined, 9, 6, 1]);
  });
  test("a bracket with no pair has matchIndex -1; a closing bracket closes the last open one of either kind", () => {
    expect(getExpressionTokens("]( [").significant.map(t => t.matchIndex)).toEqual([-1, -1, -1]);
    expect(getExpressionTokens("(]").significant.map(t => t.matchIndex)).toEqual([1, 0]);
  });
  test("an operator token has its name; other tokens have none", () => {
    const tokens = getExpressionTokens("{a} >= 1 && {b} AnyOf [2] or {c} *= 'x' and(1)").significant;
    expect(tokens.filter(t => t.type === "operator").map(t => t.text + ":" + t.operatorName)).toEqual([
      ">=:greaterorequal", "&&:and", "AnyOf:anyof", "or:or", "*=:contains", "and:and"
    ]);
    expect(tokens.filter(t => t.type !== "operator").every(t => t.operatorName === undefined)).toBe(true);
  });
  test("the significant tokens are the tokens without whitespace", () => {
    const res = getExpressionTokens(" {a}  =\t1 ");
    expect(res.all.map(t => t.type)).toEqual(["whitespace", "variable", "whitespace", "operator", "whitespace", "number", "whitespace"]);
    expect(res.significant).toEqual(res.all.filter(t => t.type !== "whitespace"));
  });
});

describe("Expression editor: the caret context", () => {
  test("in a variable: its name before the caret filters, the whole variable is replaced", () => {
    expect(brief(context("{|"))).toEqual({ kind: "variables", from: 0, to: 1, filter: "", isVariableStart: true });
    expect(brief(context("{fr|"))).toEqual({ kind: "variables", from: 0, to: 3, filter: "fr", isVariableStart: false });
    expect(brief(context("{fr|uit} = 1"))).toEqual({ kind: "variables", from: 0, to: 7, filter: "fr", isVariableStart: false });
    // a name typed before its end delimiter ends at a space or an operator character
    expect(brief(context("{fr|uit = 1"))).toEqual({ kind: "variables", from: 0, to: 6, filter: "fr", isVariableStart: false });
  });
  test("after a variable: its operators", () => {
    expect(brief(context("{fruit} |"))).toEqual({ kind: "operators", from: 8, to: 8, filter: "", variable: "{fruit}" });
    expect(brief(context("{fruit} co|"))).toEqual({ kind: "operators", from: 8, to: 10, filter: "co", variable: "{fruit}" });
  });
  test("after an operator that takes a choice value: the values", () => {
    expect(brief(context("{fruit} = |"))).toEqual({
      kind: "values", from: 10, to: 10, filter: "", variable: "{fruit}", listedValues: [], wrapInArray: false
    });
    expect(brief(context("{fruit} anyof |")).wrapInArray).toBe(true);
    expect(brief(context("{fruit} anyof [|"))).toEqual({
      kind: "values", from: 15, to: 15, filter: "", variable: "{fruit}", listedValues: [], wrapInArray: false
    });
    // in a quoted value: the whole string is replaced, its text before the caret filters
    expect(brief(context("{fruit} = 'ap|ple'"))).toEqual({
      kind: "values", from: 10, to: 17, filter: "ap", variable: "{fruit}", listedValues: [], wrapInArray: false
    });
    expect(context("{fruit} > |").kind).toBe("identifiers");
  });
  test("in an unclosed quoted value: the word at the caret is replaced, not the text after it", () => {
    // the string token runs to the end of the text
    expect(brief(context("{fruit} = 'a| and {age} > 1"))).toEqual({
      kind: "values", from: 10, to: 12, filter: "a", variable: "{fruit}", listedValues: [], wrapInArray: false
    });
    expect(context("{fruit} = 'ap|ple and {age} > 1").to).toBe(16);
    expect(context("{fruit} = '| and {age} > 1").to).toBe(11);
    // at the end of the text: up to its end
    expect(context("{fruit} = 'ap|").to).toBe(13);
    expect(context("{fruit} = 'ap|ple").to).toBe(16);
  });
  test("in an array of values: the values listed already, not those of a nested array", () => {
    expect(context("{fruit} anyof ['a', |]").listedValues).toEqual(["a"]);
    expect(context("{fruit} anyof ['A', ['b'], 2, |, 'it\\'s', true]").listedValues).toEqual(["a", "2", "it's", "true"]);
    // the value being typed is not listed
    expect(context("{fruit} anyof ['a', 'b|']").listedValues).toEqual(["a"]);
    // a parenthesis between the array's start and the caret: no values
    expect(context("{fruit} anyof [(1), |").kind).toBe("identifiers");
  });
  test("identifiers elsewhere; none after a digit or in a call's empty argument, unless asked for", () => {
    expect(brief(context("ii|"))).toEqual({ kind: "identifiers", from: 0, to: 2, filter: "ii" });
    expect(brief(context("i|if"))).toEqual({ kind: "identifiers", from: 0, to: 3, filter: "i" });
    expect(context("1|")).toBeUndefined();
    expect(context("iif(|")).toBeUndefined();
    expect(brief(context("iif(|", true))).toEqual({ kind: "identifiers", from: 4, to: 4, filter: "" });
    expect(context("iif(1, a|").filter).toBe("a");
  });
});

describe("Expression editor: the caret's helpers", () => {
  test("getCallAt: the innermost call and the parameter at the caret", () => {
    expect(call("iif(|")).toEqual({ name: "iif", parameterIndex: 0 });
    expect(call("iif(1, 2|")).toEqual({ name: "iif", parameterIndex: 1 });
    expect(call("iif(1, sum(2, 3), |")).toEqual({ name: "iif", parameterIndex: 2 });
    expect(call("iif(1, sum(2, |")).toEqual({ name: "sum", parameterIndex: 1 });
    // an array or a group in the call: its commas are its own
    expect(call("iif([1, 2|")).toEqual({ name: "iif", parameterIndex: 0 });
    expect(call("iif(1, ({a} + 1|")).toEqual({ name: "iif", parameterIndex: 1 });
  });
  test("getCallAt: no call", () => {
    expect(call("iif(1, 2)|")).toBeUndefined();
    expect(call("(1, 2|")).toBeUndefined();
    // a space between the name and "(": not a call
    expect(call("iif (1|")).toBeUndefined();
    // a closing bracket with no open one
    expect(call("iif(1, 2)), |")).toBeUndefined();
  });
  test("getValueContext and getListedValues", () => {
    const p = parse("{c} noneof ['x', \"y\", |]");
    const res = getValueContext(p.tokens, p.caret);
    expect(res.kind).toBe("values");
    expect(res.variable.text).toBe("{c}");
    expect(res.listedValues).toEqual(["x", "y"]);
    const open = p.tokens.map(t => t.text).indexOf("[");
    expect(getListedValues(p.tokens, open, p.caret)).toEqual(["x", "y"]);
    // the value at pos is skipped
    expect(getListedValues(p.tokens, open, p.text.indexOf("'x'") + 1)).toEqual(["y"]);
    expect(getValueContext(p.tokens, 0)).toBeUndefined();
  });
  test("getPrevSignificant and getNameEnd", () => {
    const p = parse("{a} = | 1");
    expect(getPrevSignificant(p.tokens, p.caret).text).toBe("=");
    expect(getPrevSignificant(p.tokens, 0)).toBeUndefined();
    expect(getNameEnd("{ab cd", 2, 6)).toBe(3);
    expect(getNameEnd("{ab=1", 1, 5)).toBe(3);
    expect(getNameEnd("{abc", 1, 4)).toBe(4);
  });
});

describe("Expression editor: typing and accepting", () => {
  test("getTypedText: the text inserted at the caret, nothing for other changes", () => {
    expect(getTypedText("{a} ", 4, "{a} =", 5)).toBe("=");
    expect(getTypedText("ab", 1, "aXYb", 3)).toBe("XY");
    expect(getTypedText("abc", 3, "ab", 2)).toBeUndefined();
    expect(getTypedText("abc", 3, "abcd", 2)).toBeUndefined();
    expect(getTypedText("abc", 3, "xbcd", 4)).toBeUndefined();
  });
  test("isSuggestionTrigger: a variable's start, two identifier characters, the values after an operator", () => {
    const trigger = (textWithCaret: string, typed: string): boolean => {
      const p = parse(textWithCaret);
      return isSuggestionTrigger(p.tokens, getCaretContext(p.text, p.tokens, p.caret, false), typed, p.caret);
    };
    expect(trigger("{|", "{")).toBe(true);
    expect(trigger("i|", "i")).toBe(false);
    expect(trigger("ii|", "i")).toBe(true);
    expect(trigger("{fruit} = |", " ")).toBe(true);
    expect(trigger("{fruit} =|", "=")).toBe(true);
    // a second space after the operator, or a paste of the whole text: no
    expect(trigger("{fruit} =  |", " ")).toBe(false);
    expect(trigger("ii|", undefined)).toBe(false);
  });
  test("getContextKey: one key per list kind and start; the values and operators of a variable share it", () => {
    const key = (textWithCaret: string): string => {
      const p = parse(textWithCaret);
      return getContextKey(getCaretContext(p.text, p.tokens, p.caret, false));
    };
    expect(key("{fr|")).toBe("variables:0");
    expect(key("{fruit} = 'a|")).toBe("values:0");
    expect(key("{fruit} co|")).toBe("operators:0");
    expect(key("1 + ii|")).toBe("identifiers:4");
  });
  test("getAcceptedText: a function call that is there already, the spaces around an operator", () => {
    const fn: IExpressionSuggestion = { id: "function:iif", title: "iif", insertText: "iif()", kind: "function", caretOffset: 4 };
    const op: IExpressionSuggestion = { id: "operator:equal", title: "=", insertText: "= ", kind: "operator" };
    const accept = (textWithCaret: string, item: IExpressionSuggestion): any => {
      const p = parse(textWithCaret);
      return getAcceptedText(p.text, getCaretContext(p.text, p.tokens, p.caret, true), item);
    };
    expect(accept("ii|", fn)).toEqual({ insertText: "iif()", caretOffset: 4 });
    expect(accept("ii|(1)", fn)).toEqual({ insertText: "iif", caretOffset: 4 });
    expect(accept("{a} |", op)).toEqual({ insertText: "= ", caretOffset: undefined });
    expect(accept("{a} | 1", op)).toEqual({ insertText: "=", caretOffset: 2 });
  });
  test("getFixChange: the range a fix replaces", () => {
    expect(getFixChange("{agr} = 1", "{agree} = 1")).toEqual({ from: 4, to: 4, text: "ee" });
    expect(getFixChange("iff(1)", "iif(1)")).toEqual({ from: 1, to: 2, text: "i" });
    expect(getFixChange("abc", "abc")).toEqual({ from: 3, to: 3, text: "" });
  });
});

describe("Expression editor: review fixes of the split", () => {
  test("the listed values count square brackets only, whatever parentheses the array holds", () => {
    // a nested "[" closed by ")": the nested array runs to the outer "]", so 'blue' is not listed
    expect(context("{colors} anyof ['red', |[ 'green' ), 'blue']").listedValues).toEqual(["red"]);
    // a "(" in a nested array: its "]" still closes the nested array, so 'green' is listed
    expect(context("{colors} anyof ['red', |, [(], 'green']").listedValues).toEqual(["red", "green"]);
  });
  test("an Object.prototype name is not a function: no signature help", () => {
    const editor = new ExpressionEditorModel(createOwner(new SurveyModel(), undefined, "expression"));
    ["toString", "valueOf", "hasOwnProperty", "constructor", "__proto__"].forEach(name => {
      editor.setText(name + "(1", name.length + 2);
      expect(editor.getSignatureHelp(), name).toBeUndefined();
    });
    editor.setText("iif(1", 5);
    expect(editor.getSignatureHelp().name).toBe("iif");
    editor.dispose();
  });
});
