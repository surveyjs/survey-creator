import { ExpressionSuggestionsKind, IExpressionSuggestion } from "./expression-editor-types";
import {
  getElementPropertyPrefix, getVariableDelimiters, IExpressionToken, isClosedString, isClosedVariable, isWordChar
} from "./expression-tokens";

// What the text says at the caret. Pure functions of the text and its tokens: the tokens here are the
// significant ones (no whitespace).

export interface ICaretContext {
  kind: ExpressionSuggestionsKind;
  from: number;
  to: number;
  filter: string;
  variable?: IExpressionToken;
  listedValues?: Array<string>;
  wrapInArray?: boolean;
  // the caret is right after the start delimiter of a variable
  isVariableStart?: boolean;
}

// operators the right side of which is a choice value
const valueOperators = ["equal", "notequal", "contains", "notcontains", "anyof", "noneof", "allof"];
const arrayOperators = ["anyof", "noneof", "allof"];
// characters that end a variable name being typed before its end delimiter
const nameStopChars = "{}(),'\"=!<>+*/%^&|";

// The list the caret is in, if any. explicit: Ctrl+Space, which opens identifiers inside a call's parentheses too.
export function getCaretContext(text: string, tokens: Array<IExpressionToken>, caret: number, explicit: boolean): ICaretContext {
  const delimiters = getVariableDelimiters();
  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i];
    if (t.start >= caret) break;
    if (t.type === "variable") {
      const nameStart = t.start + delimiters.start.length;
      const isClosed = isClosedVariable(t);
      const nameEnd = isClosed ? t.end - delimiters.end.length : t.end;
      if (caret < nameStart || caret > nameEnd) continue;
      const filter = text.substring(nameStart, caret).replace(/^\s+/, "");
      const to = isClosed ? t.end : getNameEnd(text, caret, t.end);
      const prefix = getElementPropertyPrefix();
      if (!!prefix && filter.indexOf(prefix) === 0) {
        // {$q1.visible}: the element name, up to the dot before the property; the property stays
        const dot = text.indexOf(".", caret);
        const elementTo = dot > -1 && dot < nameEnd ? dot : to;
        const elementFilter = filter.substring(prefix.length);
        if (elementFilter.indexOf(".") > -1) return undefined;
        return { kind: "elements", from: t.start, to: elementTo, filter: elementFilter, isVariableStart: !elementFilter };
      }
      return { kind: "variables", from: t.start, to: to, filter: filter, isVariableStart: caret === nameStart };
    }
    if (t.type === "string" && (t.text[0] === "'" || t.text[0] === "\"") && (caret < t.end || !isClosedString(t))) {
      const valueContext = getValueContext(tokens, t.start);
      if (!valueContext) return undefined;
      valueContext.from = t.start;
      // an unclosed string runs to the end of the text: only the word being typed is replaced
      valueContext.to = isClosedString(t) ? t.end : getWordEnd(text, caret);
      valueContext.filter = text.substring(t.start + 1, caret);
      return valueContext;
    }
  }
  let wordStart = caret;
  while(wordStart > 0 && isWordChar(text[wordStart - 1])) wordStart--;
  const wordEnd = getWordEnd(text, caret);
  const prefix = text.substring(wordStart, caret);
  const valueContext = getValueContext(tokens, wordStart);
  if (!!valueContext) {
    valueContext.from = wordStart;
    valueContext.to = wordEnd;
    valueContext.filter = prefix;
    return valueContext;
  }
  if (!!prefix && /[0-9]/.test(prefix[0])) return undefined;
  const prev = getPrevSignificant(tokens, wordStart);
  if (!!prev && isClosedVariable(prev)) {
    return { kind: "operators", from: wordStart, to: wordEnd, filter: prefix, variable: prev };
  }
  if (!prefix && !explicit && !!getCallAt(tokens, caret)) return undefined;
  return { kind: "identifiers", from: wordStart, to: wordEnd, filter: prefix };
}

// What a list is for: its kind and where it starts; the values and operators of one variable
export function getContextKey(context: ICaretContext): string {
  return context.kind + ":" + (!!context.variable ? context.variable.start : context.from);
}

// The text typed at the caret, when the change is an insertion there
export function getTypedText(oldText: string, oldCaret: number, newText: string, newCaret: number): string {
  const count = newText.length - oldText.length;
  if (count <= 0 || newCaret - count < 0) return undefined;
  const start = newCaret - count;
  if (newText.substring(0, start) !== oldText.substring(0, start)) return undefined;
  if (newText.substring(newCaret) !== oldText.substring(start)) return undefined;
  return newText.substring(start, newCaret);
}

// When the list opens on its own: after the start delimiter of a variable (and the element prefix: "{$"), after two identifier
// characters, after an operator that takes choice values (or the first space after it)
export function isSuggestionTrigger(tokens: Array<IExpressionToken>, context: ICaretContext, typed: string, caret: number): boolean {
  if (!typed) return false;
  const last = typed[typed.length - 1];
  if ((context.kind === "variables" || context.kind === "elements") && context.isVariableStart) return true;
  if (context.filter.length >= 2 && isWordChar(last)) return true;
  if (context.kind !== "values" || !!context.filter) return false;
  if (!!typed.trim()) return true;
  const prev = getPrevSignificant(tokens, caret);
  return !!prev && prev.end === caret - typed.length;
}

// What accepting the item puts over the context's range, and where the caret goes in it
export function getAcceptedText(text: string, context: ICaretContext, item: IExpressionSuggestion): { insertText: string, caretOffset: number } {
  let insertText = item.insertText;
  let caretOffset = item.caretOffset;
  if (item.kind === "function" && text[context.to] === "(") {
    // the call is there already: rename it and step into its parentheses
    insertText = item.title;
    caretOffset = insertText.length + 1;
  }
  if (item.kind === "element" && text[context.to] === ".") {
    // the property is there already: rename the element and step after the dot
    insertText = getVariableDelimiters().start + getElementPropertyPrefix() + item.title;
    caretOffset = insertText.length + 1;
  }
  if (item.kind === "operator") {
    if (/\s/.test(text[context.to] || "") && /\s$/.test(insertText)) {
      insertText = insertText.substring(0, insertText.length - 1);
      caretOffset = insertText.length + 1;
    }
    if (context.from > 0 && !/\s/.test(text[context.from - 1])) {
      insertText = " " + insertText;
      if (caretOffset !== undefined) caretOffset++;
    }
  }
  return { insertText: insertText, caretOffset: caretOffset };
}

// The end of a variable name typed before its end delimiter
export function getNameEnd(text: string, pos: number, max: number): number {
  while(pos < max && !/\s/.test(text[pos]) && nameStopChars.indexOf(text[pos]) < 0) pos++;
  return pos;
}
function getWordEnd(text: string, pos: number): number {
  while(pos < text.length && isWordChar(text[pos])) pos++;
  return pos;
}

// The last token that ends at pos or before it
export function getPrevSignificant(tokens: Array<IExpressionToken>, pos: number): IExpressionToken {
  return tokens[getPrevIndex(tokens, pos)];
}

// The variable and the operator before pos, when a choice value goes there:
// "{q} = |", "{q} anyof [|", "{q} anyof ['a', |]"
export function getValueContext(tokens: Array<IExpressionToken>, pos: number): ICaretContext {
  const index = getPrevIndex(tokens, pos);
  if (index < 0) return undefined;
  let wrapInArray = false;
  let listedValues: Array<string> = [];
  let opIndex = index;
  const t = tokens[index];
  if (t.text === "[" || t.type === "punctuation") {
    // the "[" that holds pos: one not closed before pos. A parenthesis on the way back means no array of values.
    let open = index;
    for (; open >= 0; open--) {
      const tk = tokens[open];
      if (tk.text === "(" || tk.text === ")") return undefined;
      if (tk.text === "[" && (tk.matchIndex < 0 || tk.matchIndex > index)) break;
    }
    if (open < 0) return undefined;
    opIndex = open - 1;
    listedValues = getListedValues(tokens, open, pos);
  }
  const opName = !!tokens[opIndex] ? tokens[opIndex].operatorName : undefined;
  if (valueOperators.indexOf(opName) < 0) return undefined;
  const variable = tokens[opIndex - 1];
  if (!isClosedVariable(variable)) return undefined;
  if (opIndex === index && arrayOperators.indexOf(opName) > -1) wrapInArray = true;
  return { kind: "values", from: pos, to: pos, filter: "", variable: variable, listedValues: listedValues, wrapInArray: wrapInArray };
}

// The values of the array that starts at tokens[open], lower-cased, except the one being typed at pos.
// The values of a nested array are not its own. Only square brackets count here: the array ends at the first
// "]" that closes it, whatever parentheses are in between. matchIndex can't say that, as it pairs brackets of
// either kind ("[ ... )"), so this keeps its own count.
export function getListedValues(tokens: Array<IExpressionToken>, open: number, pos: number): Array<string> {
  const res: Array<string> = [];
  let depth = 0;
  for (let i = open + 1; i < tokens.length; i++) {
    const t = tokens[i];
    if (t.text === "[") depth++;
    if (t.text === "]") {
      if (depth === 0) break;
      depth--;
    }
    if (depth > 0 || t.start <= pos && pos <= t.end) continue;
    if (t.type === "string" || t.type === "number" || t.type === "keyword") res.push(unquote(t.text).toLowerCase());
  }
  return res;
}

// The innermost function call whose parentheses hold pos, and the index of the parameter at pos
export function getCallAt(tokens: Array<IExpressionToken>, pos: number): { name: string, parameterIndex: number } {
  let commas = 0;
  for (let i = getPrevIndex(tokens, pos); i >= 0; i--) {
    const t = tokens[i];
    if (t.text === ")" || t.text === "]") {
      // a closed group or array: skipped; a closing bracket with no open one: no call holds pos
      if (t.matchIndex < 0) return undefined;
      i = t.matchIndex;
    } else if (t.text === "(" || t.text === "[") {
      const fn = tokens[i - 1];
      if (t.text === "(" && !!fn && fn.type === "function" && fn.end === t.start) return { name: fn.text, parameterIndex: commas };
      // an array or a group inside the call: the commas so far are its own
      commas = 0;
    } else if (t.type === "punctuation") commas++;
  }
  return undefined;
}

// The index of the last token that ends at pos or before it; -1 when there is none
function getPrevIndex(tokens: Array<IExpressionToken>, pos: number): number {
  let res = -1;
  for (let i = 0; i < tokens.length && tokens[i].end <= pos; i++) res = i;
  return res;
}

function unquote(text: string): string {
  const quote = text[0];
  if (quote !== "'" && quote !== "\"") return text;
  let res = text.substring(1);
  if (res[res.length - 1] === quote) res = res.substring(0, res.length - 1);
  return res.replace(/\\(['"])/g, "$1");
}
