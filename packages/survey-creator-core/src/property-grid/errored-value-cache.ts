import { Base } from "survey-core";

// The text of a condition or expression edit that was not written for an error: kept on the edited object,
// under errored_<propertyName>, for the next edit. Not a serializable property, so it is not in the JSON, adds
// no undo step and raises no onModified. The property grid and the designer's in-place expression editor
// (ExpressionBannerModel) both read and write it, and each listens to the other's changes.
export type ErroredValueListener = (obj: Base, propertyName: string) => void;

const listeners = new WeakMap<Base, Array<ErroredValueListener>>();

function getErroredPropertyName(propertyName: string): string {
  return "errored_" + propertyName;
}
export function getErroredValue(obj: Base, propertyName: string): any {
  return !!obj ? (<any>obj)[getErroredPropertyName(propertyName)] : undefined;
}
// undefined drops the text. The listeners of obj are notified when the text changes.
export function setErroredValue(obj: Base, propertyName: string, value: any): void {
  if (!obj) return;
  const name = getErroredPropertyName(propertyName);
  const objAny: any = obj;
  if (value === undefined) {
    if (!(name in objAny)) return;
    delete objAny[name];
  } else {
    if (objAny[name] === value) return;
    objAny[name] = value;
  }
  const objListeners = listeners.get(obj);
  if (!objListeners) return;
  // a listener may remove itself
  objListeners.slice().forEach(listener => listener(obj, propertyName));
}
export function addErroredValueListener(obj: Base, listener: ErroredValueListener): void {
  if (!obj) return;
  let objListeners = listeners.get(obj);
  if (!objListeners) {
    objListeners = [];
    listeners.set(obj, objListeners);
  }
  objListeners.push(listener);
}
export function removeErroredValueListener(obj: Base, listener: ErroredValueListener): void {
  const objListeners = !!obj ? listeners.get(obj) : undefined;
  if (!objListeners) return;
  const index = objListeners.indexOf(listener);
  if (index > -1) objListeners.splice(index, 1);
  if (objListeners.length === 0) listeners.delete(obj);
}
