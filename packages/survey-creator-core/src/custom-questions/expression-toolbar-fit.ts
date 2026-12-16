import { DomDocumentHelper } from "survey-core";

// Internal: not exported from the package's entry.

// The buttons of the expression editor's toolbar (ExpressionEditorModel.toolbar), which fitExpressionToolbar fits in
// the editor's textarea and in the banner's read-only field. expression-editor.scss keeps room for as many by default
// ($expression-editor-toolbar-button-count); a test checks that the two and the toolbar agree.
export const expressionToolbarButtonCount = 2;

// The toolbar's geometry, as expression-editor.scss draws it: a button (--sjs2-size-x500) and the toolbar's padding on
// each side (--sjs2-spacing-x050). fitExpressionToolbar reads both tokens from the input; these are their defaults in
// base units (--sjs2-base-unit-size for the button, --sjs2-base-unit-spacing for the padding). The buttons hide, the
// function button first, while the text has less room than toolbarMinTextWidthUnits beside them.
const toolbarButtonUnits = 5;
const toolbarSidePaddingUnits = 0.5;
const toolbarMinTextWidthUnits = 16;
// the base unit's size when the input's style has no --sjs2-base-unit-size
const defaultBaseUnit = 8;
const toolbarButtonCountVariable = "--ctr-expression-editor-toolbar-button-count";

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

// The toolbar buttons an input (the editor's textarea, the banner's read-only field) has room for: the text
// keeps toolbarMinTextWidthUnits. Sets the number on the input, whose padding keeps room for them
// (expression-editor.scss). Undefined for an input that is not laid out (no width): it keeps the number it has.
export function fitExpressionToolbar(input: HTMLElement): number {
  if (!input || !input.offsetWidth) return undefined;
  const style: any = DomDocumentHelper.getComputedStyle(input);
  if (!style) return undefined;
  const unit = parseFloat(style.getPropertyValue("--sjs2-base-unit-size")) || defaultBaseUnit;
  // the theme's tokens, as the SCSS draws the toolbar with them
  let button = parsePxLength(style.getPropertyValue("--sjs2-size-x500"));
  if (button === undefined) button = toolbarButtonUnits * unit;
  let sidePadding = parsePxLength(style.getPropertyValue("--sjs2-spacing-x050"));
  if (sidePadding === undefined) sidePadding = toolbarSidePaddingUnits * (parseFloat(style.getPropertyValue("--sjs2-base-unit-spacing")) || unit);
  // the padding at the input's start: the end's has the toolbar's room in it
  const padding = parseFloat(style.direction === "rtl" ? style.paddingRight : style.paddingLeft) || 0;
  const borders = (parseFloat(style.borderLeftWidth) || 0) + (parseFloat(style.borderRightWidth) || 0);
  const width = input.offsetWidth - borders - 2 * padding;
  let res = expressionToolbarButtonCount;
  while(res > 0 && width - res * button - 2 * sidePadding < toolbarMinTextWidthUnits * unit) res--;
  // a resize of the height alone fits again: the same number changes no style
  if (input.style.getPropertyValue(toolbarButtonCountVariable) !== String(res)) {
    input.style.setProperty(toolbarButtonCountVariable, String(res));
  }
  return res;
}
