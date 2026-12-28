import { settings } from "survey-core";

export interface INameReferenceOptions {
  // {address.city} is a path in the question "address", unless there is an element named "address.city"
  otherNames?: Array<string>;
  // The name is "panel" or "row" and the expression runs in such a record: {panel.city} is a name of the record there,
  // not a path in a survey question named "panel"
  isRecordName?: boolean;
}

function isNameOrPath(variable: string, name: string): boolean {
  return variable === name || [".", "[", settings.matrix.totalsSuffix + "."].some(postfix => variable.indexOf(name + postfix) === 0);
}

// Whether a variable of an expression refers to the name: {city}, {city.row1}, {city[0].q1} and {city-total.col1}.
// A rename rewrites and a deletion clears the same variables, so both ask here.
export function isNameReference(variable: string, name: string, options: INameReferenceOptions = {}): boolean {
  variable = variable.toLowerCase();
  name = name.toLowerCase();
  if (!isNameOrPath(variable, name)) return false;
  if (options.isRecordName && variable.indexOf(name + ".") === 0) return false;
  return !(options.otherNames || []).some(other => other.length > name.length && isNameOrPath(variable, other.toLowerCase()));
}

// Whether the expression reads names of a record: {panel.city} or {row.city}
export function hasRecordNames(expression: string): boolean {
  const start = escapeForRegExp(settings.expressionVariableDelimiters.start);
  return new RegExp(start + "\\s*(panel|row)\\.", "i").test(expression);
}

export function escapeForRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
