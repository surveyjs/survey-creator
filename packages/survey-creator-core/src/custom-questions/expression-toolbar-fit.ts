// Internal: not exported from the package's entry.

// The buttons of the expression editor's toolbar (ExpressionEditorModel.toolbar), which fitToolbar fits in the
// editor's textarea and in the banner's read-only field. expression-editor.scss keeps room for as many by default
// ($expression-editor-toolbar-button-count); a test checks that the two and the toolbar agree.
export const expressionToolbarButtonCount = 2;

// A length token as an element's computed style gives it, in px: a px length, or a calc() of one px length
// multiplied and divided by numbers. A browser gives the theme's tokens as calc()s with the base unit substituted but not
// computed: "calc(8px * 5)". Anything else gives undefined, and the caller uses the token's default.
export function parsePxLength(value: string): number {
  // operands at even indexes, operators between them
  const parts = (value || "").trim().replace(/^calc\((.*)\)$/i, "$1").split(/([*/])/);
  let res = 1;
  let pxCount = 0;
  for (let i = 0; i < parts.length; i += 2) {
    const match = /^\s*(-?(?:\d+\.?\d*|\.\d+))(px)?\s*$/.exec(parts[i]);
    if (!match) return undefined;
    const num = parseFloat(match[1]);
    if (!!match[2]) pxCount++;
    if (parts[i - 1] !== "/") res *= num;
    // a division by a length or by zero is no length
    else if (!match[2] && num !== 0) res /= num;
    else return undefined;
  }
  return pxCount === 1 ? res : undefined;
}
