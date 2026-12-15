// Internal: not exported from the package's entry.

// The buttons of the expression editor's toolbar (ExpressionEditorModel.toolbar), for an input with no engine to
// count them: the banner's read-only field. expression-editor.scss keeps room for as many by default
// ($expression-editor-toolbar-button-count); a test checks that the two and the toolbar agree.
export const expressionToolbarButtonCount = 2;

const pxOperandRegex = /^(-?(?:\d+\.?\d*|\.\d+))(px)?$/;

// A length token as an element's computed style gives it, in px: a px length, or a calc() of one px length and
// numbers joined by * and /. A browser gives the theme's tokens as calc()s with the base unit substituted but not
// computed: "calc(8px * 5)". Anything else gives undefined, and the caller uses the token's default.
export function parsePxLength(value: string): number {
  if (!value) return undefined;
  let text = value.trim();
  const calc = /^calc\((.*)\)$/i.exec(text);
  if (!!calc) text = calc[1].trim();
  // operands at even indexes, operators between them
  const parts = text.split(/\s*([*/])\s*/);
  let res: number = undefined;
  let hasPx = false;
  for (let i = 0; i < parts.length; i += 2) {
    const match = pxOperandRegex.exec(parts[i]);
    if (!match) return undefined;
    const operator = i > 0 ? parts[i - 1] : "";
    const isPx = !!match[2];
    // one length: px * px or a division by px is no length
    if (isPx && (hasPx || operator === "/")) return undefined;
    hasPx = hasPx || isPx;
    const num = parseFloat(match[1]);
    if (!operator) res = num;
    else if (operator === "*") res *= num;
    else if (num === 0) return undefined;
    else res /= num;
  }
  return hasPx ? res : undefined;
}
