import {
  Base, ConditionRunner, ExpressionRunner, FunctionFactory, Helpers, ItemValue, MatrixDropdownColumn, SurveyModel,
  VariableGetterContext, settings as surveySettings
} from "survey-core";
import { getLocString } from "../editorLocalization";
import { isItemConditionSite } from "../expression-assistant/expression-context";

// The answers an expression's result is computed with: the data and the variables of a survey, its
// calculated values among the variables
export interface IExpressionResultData {
  data: { [name: string]: any };
  variables: { [name: string]: any };
}

export function getExpressionResultData(survey: SurveyModel): IExpressionResultData {
  const variables: { [name: string]: any } = {};
  survey.getVariableNames().forEach(name => variables[name] = Helpers.getUnbindValue(survey.getVariable(name)));
  return { data: Helpers.getUnbindValue(survey.data), variables: variables };
}

// a value, or the line says the result is computed when the survey runs, or that running failed
export type ExpressionResultKind = "value" | "async" | "error";
export interface IExpressionResult {
  kind: ExpressionResultKind;
  value?: any;
}

const maxValueLength = 100;

// Runs the expression outside any survey, on the answers as plain values: the answers of the last
// Preview run, or the default answers the designer survey holds in design mode (default values and
// their expressions, calculated values). The names the runtime gives the edited object's context
// ({row}, {panel}, {item}, ...) hold the values of the first row, panel or item. The cost does not
// grow with the survey's elements, and the designer survey never sees the run.
// Not available outside a survey: what is read through a question rather than a value
// (displayValue('q1'), sumInArray('m', 'col'), {q1-unwrapped}, {self.title}), and in the default
// answers the values of expression questions, which run only in a running survey.
export class ExpressionResultSurvey {
  private values: { [name: string]: any };

  constructor(private designSurvey: SurveyModel, private answers: IExpressionResultData) {
  }
  public get isDefaultAnswers(): boolean {
    return !this.answers;
  }
  public run(text: string, obj: Base, propertyName: string, isCondition: boolean): IExpressionResult {
    try {
      const runner = isCondition ? new ConditionRunner(text) : new ExpressionRunner(text);
      if (!runner.canRun()) return undefined;
      // survey-core warns in the console about an unknown function it runs
      if ((runner.getFunctionNames() || []).some(name => !FunctionFactory.Instance.hasFunction(name))) return { kind: "error" };
      if (runner.isAsync) return { kind: "async" };
      const values = this.getValues();
      // the context names first, then the answers
      const value = runner.runValues(getContextValues(values, obj, propertyName), { context: new VariableGetterContext(values) });
      return { kind: "value", value: value };
    } catch{
      return { kind: "error" };
    }
  }
  // The data and the variables in one object, read once per focus: a variable goes first, as in a survey
  private getValues(): { [name: string]: any } {
    if (!this.values) {
      const answers = this.answers || getExpressionResultData(this.designSurvey);
      this.values = Object.assign({}, Helpers.getUnbindValue(answers.data || {}), Helpers.getUnbindValue(answers.variables || {}));
    }
    return this.values;
  }
  public dispose(): void {
    this.values = undefined;
  }
}

export function formatExpressionResult(result: IExpressionResult, isDefaultAnswers: boolean): string {
  if (!result) return undefined;
  if (result.kind === "async") return getLocString("ed.expressionResultAsync");
  if (result.kind === "error") return getLocString("ed.expressionResultError");
  const format = getLocString(isDefaultAnswers ? "ed.expressionResultDefault" : "ed.expressionResult");
  return format["format"](formatValue(result.value));
}

function formatValue(value: any): string {
  if (Helpers.isValueEmpty(value)) return getLocString("ed.expressionResultEmpty");
  if (typeof value === "string") return cutText("'" + value + "'");
  if (value instanceof Date) {
    const isDate = value.getHours() === 0 && value.getMinutes() === 0 && value.getSeconds() === 0 && value.getMilliseconds() === 0;
    return isDate ? value.toLocaleDateString() : value.toLocaleString();
  }
  let res: string;
  if (typeof value === "object") {
    try {
      res = JSON.stringify(value);
    } catch{
      res = String(value);
    }
  } else {
    res = String(value);
  }
  return cutText(res);
}
function cutText(text: string): string {
  return text.length > maxValueLength ? text.substring(0, maxValueLength) + String.fromCharCode(0x2026) : text;
}

// The context names the runtime gives obj's property, with the values of the first row, panel or item:
// a matrix runs its row expressions with each row, a dynamic panel its template ones with each panel, a
// question its item conditions with each item, as getDesignRowContext does in the designer.
function getContextValues(values: any, obj: any, propertyName: string): { [name: string]: any } {
  if (!obj) return {};
  if (obj instanceof ItemValue) return getItemValues(obj.value);
  const name = (propertyName || "").toLowerCase();
  const isItemCondition = isItemConditionSite(obj, propertyName);
  if (obj instanceof MatrixDropdownColumn) {
    const matrix: any = obj.colOwner;
    if (!matrix) return {};
    if (name === "totalexpression") return { [surveySettings.expressionVariables.row]: getTotals(values, matrix) };
    if (isItemCondition) {
      // the column's choices are its cells' choices; a column without its own shows the matrix's
      const choices: any = Array.isArray((<any>obj).choices) && (<any>obj).choices.length > 0 ? (<any>obj).choices : matrix.choices;
      return Array.isArray(choices) && choices.length > 0 ? getItemValues(choices[0].value) : {};
    }
    return getRowValues(values, matrix);
  }
  const detailMatrix = getDetailPanelMatrix(obj);
  if (!!detailMatrix) return getRowValues(values, detailMatrix);
  if (obj.isDescendantOf && obj.isDescendantOf("matrixdropdownbase")) {
    if (name === "rowsvisibleif") return getRowValues(values, obj);
    if (name === "columnsvisibleif") return obj.columns.length > 0 ? getItemValues(obj.columns[0].name) : {};
  }
  if (isItemCondition) {
    const items = getConditionItems(obj, name);
    if (items.length > 0) return getItemValues(items[0].value);
  }
  if (obj.getType && obj.getType() === "paneldynamic" && name.indexOf("template") === 0) return getPanelValues(values, obj);
  const parentQuestion = obj.parentQuestion;
  if (!!parentQuestion && parentQuestion.getType() === "paneldynamic") return getPanelValues(values, parentQuestion);
  return {};
}
function getItemValues(value: any): { [name: string]: any } {
  const vars = surveySettings.expressionVariables;
  return { [vars.item]: value, [vars.choice]: value };
}
// survey-core counts rowIndex from 1 and panelIndex from 0
function getRowValues(values: any, matrix: any): { [name: string]: any } {
  const vars = surveySettings.expressionVariables;
  const res: { [name: string]: any } = { [vars.rowIndex]: 1, [vars.visibleRowIndex]: 1 };
  const value = getValue(values, matrix.getValueName());
  if (matrix.getType() === "matrixdropdown") {
    const row: ItemValue = matrix.rows[0];
    res[vars.row] = !!row && !!value && typeof value === "object" ? getValue(value, String(row.value)) || {} : {};
    if (!!row) {
      res[vars.item] = res[vars.rowName] = res[vars.rowValue] = row.value;
      res[vars.rowTitle] = row.text;
    }
  } else {
    res[vars.row] = Array.isArray(value) && !!value[0] ? value[0] : {};
  }
  return res;
}
function getPanelValues(values: any, panelDynamic: any): { [name: string]: any } {
  const vars = surveySettings.expressionVariables;
  const value = getValue(values, panelDynamic.getValueName());
  return { [vars.panel]: Array.isArray(value) && !!value[0] ? value[0] : {}, [vars.panelIndex]: 0, [vars.visiblePanelIndex]: 0 };
}
// The total row: the one a running survey stored, or computed from the rows by the columns' totalType
function getTotals(values: any, matrix: any): { [name: string]: any } {
  const stored = getValue(values, matrix.getValueName() + surveySettings.matrix.totalsSuffix);
  if (!!stored && typeof stored === "object") return stored;
  const value = getValue(values, matrix.getValueName());
  const rows: Array<any> = Array.isArray(value) ? value : (!!value && typeof value === "object" ? Object.keys(value).map(key => value[key]) : []);
  const res: { [name: string]: any } = {};
  matrix.columns.forEach((column: MatrixDropdownColumn) => {
    const type = column.totalType;
    if (!type || type === "none") return;
    const cells = rows.map(row => !!row && typeof row === "object" ? row[column.name] : undefined).filter(v => !Helpers.isValueEmpty(v));
    if (type === "count") {
      res[column.name] = cells.length;
      return;
    }
    const numbers = cells.map(v => Number(v)).filter(v => !isNaN(v));
    if (numbers.length === 0) return;
    if (type === "sum") res[column.name] = numbers.reduce((a, b) => a + b, 0);
    if (type === "avg") res[column.name] = numbers.reduce((a, b) => a + b, 0) / numbers.length;
    if (type === "min") res[column.name] = Math.min(...numbers);
    if (type === "max") res[column.name] = Math.max(...numbers);
  });
  return res;
}
// Names are case-insensitive, as in a survey
function getValue(values: any, name: string): any {
  if (!values || !name) return undefined;
  if (values[name] !== undefined) return values[name];
  const lower = name.toLowerCase();
  const key = Object.keys(values).filter(k => k.toLowerCase() === lower)[0];
  return key !== undefined ? values[key] : undefined;
}

// The matrix whose detail panel holds el, as expression-context's getExpressionCheckInput finds it
function getDetailPanelMatrix(el: any): any {
  for (let i = 0; !!el && i < 100; i++) {
    const parent: any = el.parent;
    if (!parent) return undefined;
    const owner: any = parent.selectedElementInDesign;
    if (!!owner && owner !== parent && owner.isDescendantOf && owner.isDescendantOf("matrixdropdownbase") && owner.detailPanel === parent) return owner;
    el = parent;
  }
  return undefined;
}

function getConditionItems(question: any, name: string): Array<ItemValue> {
  let items: any = question.choices;
  if (name === "rowsvisibleif") items = question.rows;
  if (name === "columnsvisibleif") items = question.columns;
  return Array.isArray(items) ? items.filter((item: any) => item instanceof ItemValue) : [];
}
