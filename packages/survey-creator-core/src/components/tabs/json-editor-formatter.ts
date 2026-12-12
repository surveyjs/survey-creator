import { SurveyJSON5 } from "../../json5";

export interface IJsonFormatEdit {
  start: number;
  end: number;
  text: string;
}

type JsonTokenKind = "open" | "close" | "comma" | "colon" | "lineComment" | "blockComment" | "value";
interface IJsonToken {
  kind: JsonTokenKind;
  start: number;
  end: number;
}

function isWhiteSpace(ch: string): boolean {
  return /\s/.test(ch);
}
function isDelimiter(text: string, index: number): boolean {
  const ch = text[index];
  if ("{}[],:\"'".indexOf(ch) > -1 || isWhiteSpace(ch)) return true;
  return ch === "/" && (text[index + 1] === "/" || text[index + 1] === "*");
}
function scanString(text: string, start: number): number {
  const quote = text[start];
  let index = start + 1;
  while(index < text.length) {
    const ch = text[index];
    if (ch === "\\") {
      index += 2;
      continue;
    }
    if (ch === quote) return index + 1;
    index++;
  }
  return -1;
}
function tokenize(text: string): Array<IJsonToken> {
  const tokens: Array<IJsonToken> = [];
  const punctuation: { [ch: string]: JsonTokenKind } = { "{": "open", "[": "open", "}": "close", "]": "close", ",": "comma", ":": "colon" };
  let index = 0;
  while(index < text.length) {
    const ch = text[index];
    const start = index;
    if (isWhiteSpace(ch)) {
      index++;
      continue;
    }
    if (punctuation[ch]) {
      tokens.push({ kind: punctuation[ch], start: start, end: start + 1 });
      index++;
      continue;
    }
    if (ch === "\"" || ch === "'") {
      index = scanString(text, start);
      if (index < 0) return undefined;
      tokens.push({ kind: "value", start: start, end: index });
      continue;
    }
    if (ch === "/" && text[index + 1] === "/") {
      while(index < text.length && text[index] !== "\n" && text[index] !== "\r") index++;
      tokens.push({ kind: "lineComment", start: start, end: index });
      continue;
    }
    if (ch === "/" && text[index + 1] === "*") {
      const end = text.indexOf("*/", index + 2);
      if (end < 0) return undefined;
      index = end + 2;
      tokens.push({ kind: "blockComment", start: start, end: index });
      continue;
    }
    index++;
    while(index < text.length && !isDelimiter(text, index)) index++;
    tokens.push({ kind: "value", start: start, end: index });
  }
  return tokens;
}
function isComment(token: IJsonToken): boolean {
  return token.kind === "lineComment" || token.kind === "blockComment";
}
function hasLineBreak(text: string): boolean {
  return text.indexOf("\n") > -1 || text.indexOf("\r") > -1;
}

// Only the white space between tokens changes: strings, numbers, keys and comments stay as they
// are written, so the text means what it meant before. Indents as JSON.stringify does, which makes
// a text the creator has produced need no edits at all.
export function getJsonFormatEdits(text: string, indentation: number | string): Array<IJsonFormatEdit> {
  if (!text) return undefined;
  try {
    new SurveyJSON5().parse(text);
  } catch{
    return undefined;
  }
  const tokens = tokenize(text);
  if (!tokens || tokens.length === 0) return undefined;
  const indent = typeof indentation === "number" ? " ".repeat(indentation) : (indentation || "");
  const eol = text.indexOf("\r\n") > -1 ? "\r\n" : "\n";
  const newLine = (depth: number): string => eol + indent.repeat(Math.max(depth, 0));
  const edits: Array<IJsonFormatEdit> = [];
  const addEdit = (start: number, end: number, value: string): void => {
    if (text.substring(start, end) !== value) {
      edits.push({ start: start, end: end, text: value });
    }
  };
  addEdit(0, tokens[0].start, "");
  let depth = tokens[0].kind === "open" ? 1 : 0;
  let lastNonComment: IJsonToken = isComment(tokens[0]) ? undefined : tokens[0];
  let commentStartsLine = true;
  for (let i = 1; i < tokens.length; i++) {
    const prev = tokens[i - 1];
    const cur = tokens[i];
    const gap = text.substring(prev.end, cur.start);
    if (cur.kind === "close") depth--;
    let value: string;
    if (prev.kind === "lineComment") {
      value = newLine(depth);
    } else if (cur.kind === "comma" || cur.kind === "colon") {
      value = "";
    } else if (isComment(cur)) {
      value = hasLineBreak(gap) ? newLine(depth) : " ";
    } else if (prev.kind === "colon") {
      value = " ";
    } else if (prev.kind === "open" && cur.kind === "close") {
      value = "";
    } else if (prev.kind === "open" || prev.kind === "comma" || cur.kind === "close") {
      value = newLine(depth);
    } else if (prev.kind === "blockComment") {
      // a comment that trails "{", "[" or "," on their line leaves the next token its own line;
      // one that leads a line stays in front of the token it comments
      const isTrailing = !commentStartsLine && !!lastNonComment && (lastNonComment.kind === "open" || lastNonComment.kind === "comma");
      value = hasLineBreak(gap) || isTrailing ? newLine(depth) : " ";
    } else {
      value = hasLineBreak(gap) ? newLine(depth) : " ";
    }
    addEdit(prev.end, cur.start, value);
    if (isComment(cur)) {
      commentStartsLine = hasLineBreak(value);
    } else {
      lastNonComment = cur;
    }
    if (cur.kind === "open") depth++;
  }
  addEdit(tokens[tokens.length - 1].end, text.length, "");
  return edits;
}

// true: the texts differ in the white space between tokens at most, the way a formatting leaves them
export function hasSameJsonTokens(text: string, other: string): boolean {
  if (text === other) return true;
  const tokens = tokenize(text);
  const otherTokens = tokenize(other);
  if (!tokens || !otherTokens || tokens.length !== otherTokens.length) return false;
  for (let i = 0; i < tokens.length; i++) {
    if (text.substring(tokens[i].start, tokens[i].end) !== other.substring(otherTokens[i].start, otherTokens[i].end)) return false;
  }
  return true;
}

export function applyJsonFormatEdits(text: string, edits: Array<IJsonFormatEdit>): string {
  let res = "";
  let index = 0;
  edits.forEach(edit => {
    res += text.substring(index, edit.start) + edit.text;
    index = edit.end;
  });
  return res + text.substring(index);
}

// An offset inside the white space an edit replaces keeps its distance from the token before it,
// as far as the new white space reaches
export function mapOffsetThroughJsonFormatEdits(offset: number, edits: Array<IJsonFormatEdit>): number {
  let shift = 0;
  for (let i = 0; i < edits.length; i++) {
    const edit = edits[i];
    if (edit.end <= offset) {
      shift += edit.text.length - (edit.end - edit.start);
      continue;
    }
    if (edit.start < offset) {
      return edit.start + shift + Math.min(offset - edit.start, edit.text.length);
    }
    break;
  }
  return offset + shift;
}
