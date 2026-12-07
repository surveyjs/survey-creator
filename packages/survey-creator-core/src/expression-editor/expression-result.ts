import {
  Base, ConditionRunner, ExpressionRunner, FunctionFactory, Helpers, ItemValue, MatrixDropdownColumn, SurveyModel,
  VariableGetterContext, settings as surveySettings
} from "survey-core";
import { getLocString } from "../editorLocalization";
import { getCellChoices, getScopeFrames, IExpressionScopeFrame } from "../expression-assistant/expression-context";
import { getExpressionResultData, IExpressionResultData } from "../utils/survey-data";
import { IExpressionEditorOwner } from "./expression-editor-types";
import type { TabTestPlugin } from "../components/tabs/test-plugin";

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
export class ExpressionResultEvaluator {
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
// question its item conditions with each item. The innermost scope frame says which.
function getContextValues(values: any, obj: any, propertyName: string): { [name: string]: any } {
  if (!obj) return {};
  const name = (propertyName || "").toLowerCase();
  // a total expression runs in the totals row: {row} holds the totals
  if (obj instanceof MatrixDropdownColumn && name === "totalexpression") {
    const vars = surveySettings.expressionVariables;
    return !!obj.colOwner ? { [vars.row]: getTotals(values, obj.colOwner), [vars.matrix]: getMatrixRows(values, obj.colOwner) } : {};
  }
  const frames = getScopeFrames({ obj: obj, propertyName: propertyName });
  const res = getFrameValues(values, frames[0], obj, name);
  // an item condition without items runs with the frame around it
  return res !== undefined ? res : getFrameValues(values, frames[1], obj, name) || {};
}
function getFrameValues(values: any, frame: IExpressionScopeFrame, obj: any, name: string): { [name: string]: any } {
  if (!frame) return {};
  if (frame.kind === "row") return !!frame.question ? getRowValues(values, frame.question) : {};
  if (frame.kind === "panel") return getPanelValues(values, frame.question);
  return getFirstItemValues(values, obj, name);
}
// The values of the first item an item condition runs with; undefined when there is none
function getFirstItemValues(values: any, obj: any, name: string): { [name: string]: any } {
  if (obj instanceof ItemValue) return getItemValues(obj.value);
  if (obj instanceof MatrixDropdownColumn) {
    // the first choice the author listed, as for a question: choicesOrder sorts only what a cell shows
    const items = getConditionItems(obj, name);
    if (items.length > 0) return getItemValues(items[0].value);
    const choices = getCellChoices(obj.colOwner, obj);
    return !!choices && choices.length > 0 ? getItemValues(choices[0].value) : {};
  }
  if (obj.isDescendantOf && obj.isDescendantOf("matrixdropdownbase")) {
    // a matrix runs its rowsVisibleIf with each row, its columnsVisibleIf with each column
    if (name === "rowsvisibleif") return getRowValues(values, obj);
    if (name === "columnsvisibleif") return obj.columns.length > 0 ? getItemValues(obj.columns[0].name) : {};
  }
  const items = getConditionItems(obj, name);
  return items.length > 0 ? getItemValues(items[0].value) : undefined;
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
// The totals row: the one a running survey stored, or each column's total expression run over the rows
// as {matrix}. Columns go in order, so a total reads the totals before it as {row.<column>}.
function getTotals(values: any, matrix: any): { [name: string]: any } {
  const stored = getValue(values, matrix.getValueName() + surveySettings.matrix.totalsSuffix);
  if (!!stored && typeof stored === "object") return stored;
  const rows = getMatrixRows(values, matrix);
  const vars = surveySettings.expressionVariables;
  const res: { [name: string]: any } = {};
  matrix.columns.forEach((column: MatrixDropdownColumn) => {
    const total = runTotal(getTotalExpression(column), { [vars.matrix]: rows, [vars.row]: res }, values);
    // survey-core leaves an empty total out of the totals row
    if (!Helpers.isValueEmpty(total)) res[column.name] = total;
  });
  return res;
}
// The rows of a matrix as an array: {matrix} in its rows and its totals row
function getMatrixRows(values: any, matrix: any): Array<any> {
  const value = getValue(values, matrix.getValueName());
  return Array.isArray(value) ? value : (!!value && typeof value === "object" ? Object.keys(value).map(key => value[key]) : []);
}
// survey-core's MatrixDropdownTotalCell.getTotalExpression, which needs a cell; a copy until survey-core
// builds it from a column
function getTotalExpression(column: MatrixDropdownColumn): string {
  if (!!column.totalExpression) return column.totalExpression;
  if (column.totalType == "none") return "''";
  const funcName = column.totalType + "InArray";
  return FunctionFactory.Instance.hasFunction(funcName) ? funcName + "({matrix}, '" + column.name + "')" : "";
}
// undefined when the total can't run here: no expression, a syntax error, an unknown or async function
function runTotal(expression: string, totalValues: { [name: string]: any }, values: any): any {
  if (!expression) return undefined;
  try {
    const runner = new ExpressionRunner(expression);
    if (!runner.canRun() || runner.isAsync) return undefined;
    if ((runner.getFunctionNames() || []).some(name => !FunctionFactory.Instance.hasFunction(name))) return undefined;
    return runner.runValues(totalValues, { context: new VariableGetterContext(values) });
  } catch{
    return undefined;
  }
}
// Names are case-insensitive, as in a survey
function getValue(values: any, name: string): any {
  if (!values || !name) return undefined;
  if (values[name] !== undefined) return values[name];
  const lower = name.toLowerCase();
  const key = Object.keys(values).filter(k => k.toLowerCase() === lower)[0];
  return key !== undefined ? values[key] : undefined;
}

function getConditionItems(question: any, name: string): Array<ItemValue> {
  let items: any = question.choices;
  if (name === "rowsvisibleif") items = question.rows;
  if (name === "columnsvisibleif") items = question.columns;
  return Array.isArray(items) ? items.filter((item: any) => item instanceof ItemValue) : [];
}

// The result line of one editor. The answers are read on the first run and kept until release(), so the
// lists opening as the user types reuse them.
export class ExpressionResultLine {
  private evaluator: ExpressionResultEvaluator;

  constructor(private owner: IExpressionEditorOwner) {
  }
  public canRun(text: string, readOnly: boolean): boolean {
    const owner = this.owner;
    const options = owner.options;
    return !readOnly && !!options && !!options.expressionsValidateSyntax && !!owner.obj && !!owner.survey && !!text.trim();
  }
  // The line's text: the result, or that it is computed when the survey runs, or that running failed
  public run(text: string): string {
    const owner = this.owner;
    if (!this.evaluator)this.evaluator = new ExpressionResultEvaluator(owner.survey, this.getPreviewData());
    const result = this.evaluator.run(text, owner.obj, owner.propertyName, owner.isCondition);
    return formatExpressionResult(result, this.evaluator.isDefaultAnswers);
  }
  public release(): void {
    if (!!this.evaluator)this.evaluator.dispose();
    this.evaluator = undefined;
  }
  // The answers of the last Preview run, read through the test plugin; none: the default answers
  // The options are the creator in the product; ISurveyCreatorOptions has no getPlugin.
  private getPreviewData(): IExpressionResultData {
    const creator = <{ getPlugin?: (name: string) => unknown }>this.owner.options;
    const plugin = !!creator && typeof creator.getPlugin === "function" ? <TabTestPlugin>creator.getPlugin("test") : undefined;
    return !!plugin && typeof plugin.getPreviewDataForExpressionEditor === "function" ? plugin.getPreviewDataForExpressionEditor() : undefined;
  }
}
