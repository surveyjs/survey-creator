import { Base, Question } from "survey-core";

// Whether an object is the scope element or inside it (nested elements, template elements, columns, choices,
// validators of the element and of what it contains).
export function isInAIElementScope(scopeElement: any, obj: any): boolean {
  for (let el = obj, i = 0; !!el && i < 30; i++) {
    if (el === scopeElement) return true;
    if (el === scopeElement.template) return true;
    el = el.parentQuestion || el.colOwner || el.errorOwner || el.locOwner || el.parent || (el.isPanel && el.parentQuestion);
  }
  return false;
}
export function isElementInsideScope(scopeElement: any, obj: any): boolean {
  return obj !== scopeElement && isInAIElementScope(scopeElement, obj);
}
export function isAIElementTarget(obj: Base): boolean {
  return obj instanceof Question || (<any>obj).isPanel || (<any>obj).isPage;
}
