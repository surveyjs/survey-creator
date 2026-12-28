import { settings } from "survey-core";

export interface INameReferenceOptions {
  // {address.city} is a path in the question "address", unless there is an element named "address.city"
  otherNames?: Array<string>;
  // The expression runs in a record: {panel.city} and {row.city} are names of the record there,
  // not a path in a survey question named "panel" or "row"
  isInRecord?: boolean;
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
  if (options.isInRecord && (name === "panel" || name === "row") && variable.indexOf(name + ".") === 0) return false;
  return !(options.otherNames || []).some(other => other.length > name.length && isNameOrPath(variable, other.toLowerCase()));
}
