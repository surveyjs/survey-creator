import { ConditionsParser, Operand } from "survey-core";

// An expression's string constants keep line breaks and tabs. An editor shows them as the \n, \r and \t
// escapes, so the text stays on its lines: the property grid and the designer's in-place editor.
export function expressionToEditorText(val: string): string {
  return processStringConstants(val, false, /[\n\r\t]/);
}
export function editorTextToExpression(val: string): string {
  return processStringConstants(val, true, /\\[nrt]/);
}
// candidates: a text with none of them has nothing to replace, and is not parsed
function processStringConstants(val: string, valueToData: boolean, candidates: RegExp): string {
  if (!val || !candidates.test(val)) return val;
  const operand = new ConditionsParser().parseExpression(val);
  if (!operand) return val;
  const list = new Array<Operand>();
  operand.addOperandsToList(list);
  const replacedText = new Array<any>();
  for (let i = 0; i < list.length; i++) {
    const op = list[i];
    if (op.getType() === "const") {
      const constVal = (<any>op).correctValue;
      if (typeof constVal === "string") {
        const newVal = valueToData ? unescapeText(constVal) : escapeText(constVal);
        if (newVal !== constVal) {
          replacedText.push({ oldText: constVal, newText: newVal });
        }
      }
    }
  }
  replacedText.forEach((item) => {
    val = val.replace(item.oldText, item.newText);
  });
  return val;
}
function unescapeText(val: string): string {
  if (!val) return val;
  return val.replace(/\\n/g, "\n")
    .replace(/\\r/g, "\r")
    .replace(/\\t/g, "\t");
}
function escapeText(val: string): string {
  if (!val) return val;
  return val.replace(/\n/g, "\\n")
    .replace(/\r/g, "\\r")
    .replace(/\t/g, "\\t");
}
