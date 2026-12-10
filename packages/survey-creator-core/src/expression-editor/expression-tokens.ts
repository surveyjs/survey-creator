import { expressionOperatorSpellings, settings as surveySettings } from "survey-core";

export type ExpressionTokenType = "variable" | "function" | "operator" | "keyword" | "string" | "number" |
  "bracket" | "punctuation" | "whitespace" | "unknown";

export interface IExpressionToken {
  type: ExpressionTokenType;
  start: number;
  end: number;
  text: string;
  // a bracket: the index of its matching bracket among the significant tokens (not in the array with the
  // whitespace), -1 when it has none. A closing bracket matches the last open one of either kind, as the
  // signature help has always read them.
  matchIndex?: number;
  // an operator: its name in survey-core's spellings table ("equal", "anyof")
  operatorName?: string;
}

export interface IExpressionTokens {
  // every token, whitespace too: they cover the text with no gaps
  all: Array<IExpressionToken>;
  // the same tokens without the whitespace
  significant: Array<IExpressionToken>;
}

export interface IExpressionOperatorSpellings {
  // lower-cased word spellings ("contains", "anyof") and symbols ("=", "!=") to the operator name
  words: { [spelling: string]: string };
  symbols: Array<{ spelling: string, name: string }>;
}

// Every spelling the parser reads, from survey-core's table. getExpressionOperators, which the suggestions
// use, leaves out the ones the AI isn't taught: the parser still reads "negate {a}" as a negation.
export function getExpressionOperatorSpellings(): IExpressionOperatorSpellings {
  const res: IExpressionOperatorSpellings = { words: {}, symbols: [] };
  Object.keys(expressionOperatorSpellings).forEach(name => {
    expressionOperatorSpellings[name].forEach(spelling => {
      if (isWordSpelling(spelling)) res.words[spelling.toLowerCase()] = name;
      else res.symbols.push({ spelling: spelling, name: name });
    });
  });
  // the longest symbol first: ">=" before ">"
  res.symbols.sort((a, b) => b.spelling.length - a.spelling.length);
  return res;
}

// "anyof", "and": an operator spelled as a word, not as symbols
export function isWordSpelling(spelling: string): boolean {
  return /^[a-zA-Z_]+$/.test(spelling);
}

export function getVariableDelimiters(): { start: string, end: string } {
  const delimiters = surveySettings.expressionVariableDelimiters;
  return { start: delimiters.start || "{", end: delimiters.end || "}" };
}

// The prefix of an element property reference: "$" in {$q1.visible}; empty when the setting turns them off
export function getElementPropertyPrefix(): string {
  return surveySettings.expressionElementPropertyPrefix || "";
}

// The name a variable token holds, without its delimiters
export function getTokenVariableName(token: IExpressionToken): string {
  const delimiters = getVariableDelimiters();
  let text = token.text.substring(delimiters.start.length);
  if (isClosedVariable(token)) text = text.substring(0, text.length - delimiters.end.length);
  return text.trim();
}

export function isClosedVariable(token: IExpressionToken): boolean {
  if (!token || token.type !== "variable") return false;
  const delimiters = getVariableDelimiters();
  return token.text.length >= delimiters.start.length + delimiters.end.length &&
    token.text.substring(token.text.length - delimiters.end.length) === delimiters.end;
}

export function isClosedString(token: IExpressionToken): boolean {
  if (!token || token.type !== "string") return false;
  const quote = token.text[0];
  // a bare word is a string constant too
  if (quote !== "'" && quote !== "\"") return true;
  // the parser escapes only a backslash before a quote: a quote after a backslash never closes the string
  return token.text.length >= 2 && token.text[token.text.length - 1] === quote && token.text[token.text.length - 2] !== "\\";
}

export function isWordChar(ch: string): boolean {
  return !!ch && /[a-zA-Z0-9_]/.test(ch);
}
function isLetter(ch: string): boolean {
  return !!ch && /[a-zA-Z_]/.test(ch);
}
function isDigit(ch: string): boolean {
  return !!ch && ch >= "0" && ch <= "9";
}
// the whitespace the parser skips; any other space character is an unknown token there
function isWhitespace(ch: string): boolean {
  return ch === " " || ch === "\t" || ch === "\n" || ch === "\r";
}

const keywords = ["true", "false", "null", "undefined"];

// Splits the text into tokens that cover it with no gaps. Follows the lexical rules of survey-core's
// expression parser, but never fails: an unclosed string or variable runs to the end of the text.
export function tokenizeExpression(text: string, spellings?: IExpressionOperatorSpellings): Array<IExpressionToken> {
  return getExpressionTokens(text, spellings).all;
}
export function getExpressionTokens(text: string, spellings?: IExpressionOperatorSpellings): IExpressionTokens {
  const res: IExpressionTokens = { all: [], significant: [] };
  if (!text) return res;
  const ops = spellings || getExpressionOperatorSpellings();
  const delimiters = getVariableDelimiters();
  const len = text.length;
  // the significant indexes of the brackets not closed yet
  const openBrackets: Array<number> = [];
  let pos = 0;
  const push = (type: ExpressionTokenType, end: number, operatorName?: string) => {
    const token: IExpressionToken = { type: type, start: pos, end: end, text: text.substring(pos, end) };
    res.all.push(token);
    pos = end;
    if (type === "whitespace") return;
    const index = res.significant.length;
    res.significant.push(token);
    if (type === "operator") token.operatorName = operatorName;
    if (type !== "bracket") return;
    token.matchIndex = -1;
    if (token.text === "(" || token.text === "[") {
      openBrackets.push(index);
    } else if (openBrackets.length > 0) {
      const open = openBrackets.pop();
      token.matchIndex = open;
      res.significant[open].matchIndex = index;
    }
  };
  while(pos < len) {
    const ch = text[pos];
    if (isWhitespace(ch)) {
      let end = pos + 1;
      while(end < len && isWhitespace(text[end])) end++;
      push("whitespace", end);
      continue;
    }
    if (text.startsWith(delimiters.start, pos)) {
      push("variable", getVariableEnd(text, pos, delimiters));
      continue;
    }
    if (ch === "'" || ch === "\"") {
      let end = pos + 1;
      while(end < len && text[end] !== ch) {
        end += text[end] === "\\" && (text[end + 1] === "'" || text[end + 1] === "\"") ? 2 : 1;
      }
      push("string", Math.min(len, end + 1));
      continue;
    }
    if (isDigit(ch)) {
      push("number", getNumberEnd(text, pos));
      continue;
    }
    if (isLetter(ch)) {
      let end = pos + 1;
      while(end < len && isWordChar(text[end])) end++;
      const word = text.substring(pos, end).toLowerCase();
      let type: ExpressionTokenType = "string";
      // "and(" after an operand is the operator and a group, as the parser reads it
      if (text[end] === "(" && !(ops.words[word] && isOperand(res.significant[res.significant.length - 1]))) type = "function";
      else if (keywords.indexOf(word) > -1) type = "keyword";
      else if (!!ops.words[word]) type = "operator";
      push(type, end, ops.words[word]);
      continue;
    }
    const symbol = ops.symbols.filter(item => text.startsWith(item.spelling, pos))[0];
    if (!!symbol) {
      push("operator", pos + symbol.spelling.length, symbol.name);
      continue;
    }
    if ("()[]".indexOf(ch) > -1) {
      push("bracket", pos + 1);
      continue;
    }
    push(ch === "," ? "punctuation" : "unknown", pos + 1);
  }
  return res;
}

function isOperand(token: IExpressionToken): boolean {
  if (!token) return false;
  return ["variable", "number", "string", "keyword"].indexOf(token.type) > -1 || token.text === ")" || token.text === "]";
}

// A variable ends after its end delimiter. Without one, it ends where the next variable starts or at
// the end of the text: the parser reads a name as [^{}]+.
function getVariableEnd(text: string, pos: number, delimiters: { start: string, end: string }): number {
  const nameStart = pos + delimiters.start.length;
  const endIndex = text.indexOf(delimiters.end, nameStart);
  const nextStart = delimiters.start === delimiters.end ? -1 : text.indexOf(delimiters.start, nameStart);
  if (endIndex > -1 && (nextStart < 0 || endIndex < nextStart)) return endIndex + delimiters.end.length;
  return nextStart > -1 ? nextStart : text.length;
}

function getNumberEnd(text: string, pos: number): number {
  const len = text.length;
  let end = pos;
  if (text[pos] === "0" && text[pos + 1] === "x") {
    end = pos + 2;
    while(end < len && isDigit(text[end])) end++;
    return end > pos + 2 ? end : pos + 1;
  }
  while(end < len && isDigit(text[end])) end++;
  if (text[end] === "." && isDigit(text[end + 1])) {
    end++;
    while(end < len && isDigit(text[end])) end++;
  }
  if (text[end] === "e" || text[end] === "E") {
    let expEnd = end + 1;
    if (text[expEnd] === "+" || text[expEnd] === "-") expEnd++;
    if (isDigit(text[expEnd])) {
      while(expEnd < len && isDigit(text[expEnd])) expEnd++;
      end = expEnd;
    }
  }
  return end;
}
