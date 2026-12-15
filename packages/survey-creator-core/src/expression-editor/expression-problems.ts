import { ConditionsParser, ExpressionErrorType, settings as surveySettings } from "survey-core";
import { ExpressionNameFixer } from "survey-core/linter";
import { getLocString } from "../editorLocalization";
import { validateExpressionText } from "./expression-validation";
import { getPrevSignificant } from "./expression-caret";
import { getTokenVariableName, getVariableDelimiters, IExpressionToken, IExpressionTokens } from "./expression-tokens";
import { IExpressionEditorOwner, IExpressionProblem, IExpressionProblemFix } from "./expression-editor-types";

const maxFixCount = 3;

// The names a "Did you mean" fix offers: the names the editor suggests at this site
export interface IExpressionFixNames {
  getVariableNames(): Array<string>;
  getFunctionNames(): Array<string>;
}

// The problems of the text, each with its range. fixNames: none when the input is read-only, so no fixes.
export function createExpressionProblems(owner: IExpressionEditorOwner, text: string, tokens: IExpressionTokens,
  fixNames: IExpressionFixNames): Array<IExpressionProblem> {
  const summary = validateExpressionText(owner.obj, owner.propertyName, text, owner.options, owner.isCondition);
  if (!summary) return [];
  if (summary.errorType === ExpressionErrorType.SyntaxError) {
    const range = getSyntaxErrorRange(text, tokens.significant);
    return [{ start: range.start, end: range.end, message: summary.message, fixes: [] }];
  }
  if (summary.errorType === ExpressionErrorType.SemanticError) {
    return [{ start: 0, end: text.length, message: summary.message, fixes: [] }];
  }
  const isFunction = summary.errorType === ExpressionErrorType.UnknownFunction;
  const res: Array<IExpressionProblem> = [];
  const keys: Array<string> = [];
  summary.names.forEach(name => {
    // variable names are case-insensitive ({a} and {A} are one name, marked once); function names are not
    const key = isFunction ? (name || "") : (name || "").toLowerCase();
    if (keys.indexOf(key) > -1) return;
    keys.push(key);
    const nameTokens = tokens.all.filter(t => isFunction ? t.type === "function" && t.text === key
      : t.type === "variable" && getTokenVariableName(t).toLowerCase() === key);
    const message = getLocString(isFunction ? "ed.expressionUnknownFunction" : "ed.expressionUnknownVariable")["format"](name);
    const fixes = !!fixNames ? getNameFixes(text, name, isFunction, fixNames) : [];
    if (nameTokens.length === 0) {
      res.push({ start: 0, end: text.length, message: message, fixes: fixes });
    }
    nameTokens.forEach(t => res.push({ start: t.start, end: t.end, message: message, fixes: fixes }));
  });
  return res.sort((a, b) => a.start - b.start);
}

// From the parser's error position to the end of the token there. A position in a space moves to
// the next token; a position at the end of the text marks the last token, so the range is never empty.
function getSyntaxErrorRange(text: string, tokens: Array<IExpressionToken>): { start: number, end: number } {
  const parser = new ConditionsParser();
  parser.parseExpression(text);
  const at = !!parser.error ? parser.error.at : undefined;
  if (typeof at !== "number") return { start: 0, end: text.length };
  const pos = Math.min(text.length, toTextOffset(text, at));
  const next = tokens.filter(t => t.end > pos)[0];
  if (!!next) return { start: Math.max(pos, next.start), end: next.end };
  const prev = getPrevSignificant(tokens, pos);
  return { start: !!prev ? prev.start : 0, end: text.length };
}

// The names and the rewriting are survey-core's, shared with the JSON tab's linter. The editor
// picks the candidates: the names it suggests at this site.
function getNameFixes(text: string, name: string, isFunction: boolean, fixNames: IExpressionFixNames): Array<IExpressionProblemFix> {
  const delimiters = getVariableDelimiters();
  const fixer = new ExpressionNameFixer({
    expressionVariableStartDelimiter: delimiters.start,
    expressionVariableEndDelimiter: delimiters.end,
    expressionDisableConversionChar: surveySettings.expressionDisableConversionChar
  });
  const fixes = isFunction
    ? fixer.fixFunction(text, name, fixNames.getFunctionNames(), maxFixCount)
    : fixer.fixReference(text, name, fixNames.getVariableNames(), maxFixCount);
  return fixes.map(fix => ({ title: getLocString("ed.expressionDidYouMean")["format"](fix.name), text: fix.text }));
}

// The change a fix makes: the range of oldText it replaces and the text it puts there, so the caret lands
// after the change and not at the text's end
export function getFixChange(oldText: string, newText: string): { from: number, to: number, text: string } {
  let prefix = 0;
  while(prefix < oldText.length && prefix < newText.length && oldText[prefix] === newText[prefix]) prefix++;
  let suffix = 0;
  while(suffix < oldText.length - prefix && suffix < newText.length - prefix &&
    oldText[oldText.length - 1 - suffix] === newText[newText.length - 1 - suffix]) suffix++;
  return { from: prefix, to: oldText.length - suffix, text: newText.substring(prefix, newText.length - suffix) };
}

// survey-core's parser reads multi-character variable delimiters as "{" and "}": maps an offset in
// that text back to the editor's text
export function toTextOffset(text: string, at: number): number {
  const delimiters = getVariableDelimiters();
  if (delimiters.start.length === 1 && delimiters.end.length === 1) return at;
  let pos = 0;
  let parsed = 0;
  while(pos < text.length && parsed < at) {
    if (text.startsWith(delimiters.start, pos)) pos += delimiters.start.length;
    else if (text.startsWith(delimiters.end, pos)) pos += delimiters.end.length;
    else pos++;
    parsed++;
  }
  return pos;
}
