import {
  Base, ConditionRunner, ExpressionRunner, FunctionFactory, Helpers, ItemValue, MatrixDropdownColumn, SurveyModel
} from "survey-core";
import { getLocString } from "../editorLocalization";
import { isItemConditionSite } from "../expression-assistant/expression-context";

// The answers an expression's result is computed with: the data and the variables of a survey
export interface IExpressionResultData {
  data: { [name: string]: any };
  variables: { [name: string]: any };
}

export function getExpressionResultData(survey: SurveyModel): IExpressionResultData {
  const variables: { [name: string]: any } = {};
  // calculated values are variables the copy computes itself
  const calculated = survey.calculatedValues.map(item => (item.name || "").toLowerCase());
  survey.getVariableNames().forEach(name => {
    if (calculated.indexOf((name || "").toLowerCase()) < 0) variables[name] = Helpers.getUnbindValue(survey.getVariable(name));
  });
  return { data: Helpers.getUnbindValue(survey.data), variables: variables };
}

// a value, or the line says the result is computed when the survey runs, or that running failed
export type ExpressionResultKind = "value" | "async" | "error";
export interface IExpressionResult {
  kind: ExpressionResultKind;
  value?: any;
}

// Properties that load something when a running survey is created: the copy must not. The survey's
// own are at the root; choicesByUrl is on questions and columns.
const loadingSurveyProperties = ["surveyId", "surveyPostId"];
const elementArrayProperties = ["pages", "elements", "templateElements", "detailElements", "columns"];
const maxValueLength = 100;

// A throwaway running copy of the edited survey with the answers loaded. The expression runs in it
// with the context the runtime gives the edited object: the designer survey never sees the run.
// Creating the copy runs the survey's own expressions, as Preview does: a warning or an async call
// of theirs happens then too.
export class ExpressionResultSurvey {
  private survey: SurveyModel;
  private error: boolean = false;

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
      // no copy (the survey's own expressions threw): no line, the expression is not to blame
      const survey = this.getSurvey();
      if (!survey) return undefined;
      const target = findInCopy(survey, obj);
      const context = getRunContext(survey, target, obj, propertyName) || survey.getValueGetterContext();
      const properties: any = survey.getFilteredProperties();
      if (!!target && target.isQuestion) properties.question = target;
      return { kind: "value", value: runner.runContext(context, properties) };
    } catch{
      return { kind: "error" };
    }
  }
  private getSurvey(): SurveyModel {
    if (!this.survey && !this.error) {
      try {
        const json = this.designSurvey.toJSON();
        removeProperties(json);
        const survey = new SurveyModel(json);
        this.survey = survey;
        survey.locale = this.designSurvey.locale;
        if (!!this.answers) {
          const variables = this.answers.variables || {};
          Object.keys(variables).forEach(name => survey.setVariable(name, Helpers.getUnbindValue(variables[name])));
          survey.data = Helpers.getUnbindValue(this.answers.data || {});
        }
      } catch{
        // a function of the survey's own expressions threw while the copy was created
        this.error = true;
        this.disposeSurvey();
      }
    }
    return this.survey;
  }
  public dispose(): void {
    this.disposeSurvey();
  }
  private disposeSurvey(): void {
    if (!!this.survey)this.survey.dispose();
    this.survey = undefined;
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
  return text.length > maxValueLength ? text.substring(0, maxValueLength) + "\u2026" : text;
}

function removeProperties(json: any): void {
  if (!json) return;
  loadingSurveyProperties.forEach(name => delete json[name]);
  removeChoicesByUrl(json);
}
function removeChoicesByUrl(json: any): void {
  if (!json || typeof json !== "object") return;
  delete json.choicesByUrl;
  elementArrayProperties.forEach(name => {
    if (Array.isArray(json[name])) json[name].forEach((item: any) => removeChoicesByUrl(item));
  });
}

// The object of the copy that stands where obj stands in the designer survey
function findInCopy(survey: SurveyModel, obj: any): any {
  if (!obj) return undefined;
  if (obj.isSurvey) return survey;
  if (obj instanceof ItemValue) {
    const owner: any = obj.locOwner;
    const prop = obj.ownerPropertyName;
    const copyOwner = findInCopy(survey, owner);
    if (!copyOwner || !prop || !Array.isArray(owner[prop]) || !Array.isArray(copyOwner[prop])) return undefined;
    return copyOwner[prop][owner[prop].indexOf(obj)];
  }
  if (obj instanceof MatrixDropdownColumn) {
    const matrix = findInCopy(survey, obj.colOwner);
    return !!matrix && !!matrix.getColumnByName ? matrix.getColumnByName(obj.name) : undefined;
  }
  if (obj.isPage) return survey.getPageByName(obj.name);
  if (obj.isQuestion || obj.isPanel) {
    const detailMatrix = getDetailPanelMatrix(obj);
    if (!!detailMatrix) {
      // an element of a matrix's detail panel: the template one, it runs with the first row
      const matrix = findInCopy(survey, detailMatrix);
      return !!matrix && !!matrix.detailPanel ? matrix.detailPanel.getQuestionByName(obj.name) || matrix.detailPanel.getElementByName(obj.name) : undefined;
    }
    const parentQuestion = obj.parentQuestion;
    if (!!parentQuestion) {
      // a template element of a dynamic panel: the one in the first panel
      const host = findInCopy(survey, parentQuestion);
      if (!host || host.getType() !== "paneldynamic") return undefined;
      const panel = host.panels[0] || host.template;
      return !!panel ? panel.getQuestionByName(obj.name) || panel.getElementByName(obj.name) : undefined;
    }
    return obj.isQuestion ? survey.getQuestionByName(obj.name) : survey.getPanelByName(obj.name);
  }
  // a validator runs with its question
  if (!!obj.errorOwner) return findInCopy(survey, obj.errorOwner);
  return undefined;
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

// The context the runtime runs the property with. A matrix runs its row expressions with each row, a
// dynamic panel its template ones with each panel, a question its item conditions with each item: the
// first one stands for them all, as getDesignRowContext does in the designer.
function getRunContext(survey: SurveyModel, target: any, obj: any, propertyName: string): any {
  if (!target) return undefined;
  const name = (propertyName || "").toLowerCase();
  const isItemCondition = !(obj instanceof ItemValue) && isItemConditionSite(obj, propertyName);
  if (target instanceof MatrixDropdownColumn) {
    const matrix: any = target.colOwner;
    if (!matrix) return undefined;
    if (name === "totalexpression") return matrix.visibleTotalRow?.getValueGetterContext();
    if (isItemCondition) {
      // the column's choices are its cells' choices
      const row = matrix.visibleRows?.[0];
      const cell: any = !!row ? row.getQuestionByColumnName(target.name) : undefined;
      const item = !!cell && Array.isArray(cell.choices) ? cell.choices[0] : undefined;
      if (!!item) return item.getValueGetterContext();
    }
    return matrix.getDesignRowContext();
  }
  const detailMatrix = getDetailPanelMatrix(obj);
  if (!!detailMatrix) {
    const matrix: any = findInCopy(survey, detailMatrix);
    return !!matrix ? matrix.getDesignRowContext() : undefined;
  }
  if (target.isDescendantOf && target.isDescendantOf("matrixdropdownbase")) {
    if (name === "rowsvisibleif") return target.getDesignRowContext();
    if (name === "columnsvisibleif") return target.columns[0]?.getValueGetterContext();
  }
  if (isItemCondition) {
    const items = getConditionItems(target, name);
    if (items.length > 0) return items[0].getValueGetterContext();
  }
  if (target.getType && target.getType() === "paneldynamic" && name.indexOf("template") === 0) {
    const panel = target.panels[0];
    if (!!panel && !!panel.data && !!panel.data.getValueGetterContext) return panel.data.getValueGetterContext();
  }
  return target.getValueGetterContext();
}

function getConditionItems(question: any, name: string): Array<ItemValue> {
  let items: any = question.choices;
  if (name === "rowsvisibleif") items = question.rows;
  if (name === "columnsvisibleif") items = question.columns;
  return Array.isArray(items) ? items.filter((item: any) => item instanceof ItemValue) : [];
}
