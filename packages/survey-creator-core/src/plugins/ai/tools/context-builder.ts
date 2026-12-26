import { IExpressionVariable, PageModel, Serializer } from "survey-core";
import { ISurveyLintOptions } from "survey-core/linter";
import { SurveyCreatorModel, IExpressionSite, buildExpressionContext, ConditionEditor } from "survey-creator-core";
import { AIExpressionContext, AIOutline, AIOutlineElement, AIPageOutline, AIPageOutlineElement } from "../protocol/types";
import { toAddress } from "./addressing";

export const aiDefaultContextTokens = 6000;

export function estimateTokens(value: any): number {
  return Math.ceil(JSON.stringify(value === undefined ? null : value).length / 4);
}

const cut = (text: string, max: number): string => !text ? text : text.length <= max ? text : text.substring(0, max - 1) + "...";

function getPageOf(obj: any): PageModel {
  for (let el = obj, i = 0; !!el && i < 100; i++) {
    if (el.isPage) return el;
    el = el.parent || el.parentQuestion || el.colOwner || el.locOwner || el.errorOwner;
  }
  return undefined;
}

function isConditionSite(site: IExpressionSite): boolean {
  const prop = Serializer.findProperty(site.obj.getType(), site.propertyName);
  return !!prop && prop.type === "condition";
}

// the conditions and expressions an element of get_outline shows
const logicProperties = ["visibleIf", "enableIf", "requiredIf", "expression", "defaultValueExpression", "setValueIf", "setValueExpression",
  "resetValueIf", "choicesVisibleIf", "choicesEnableIf"];

// Outline of the survey, breadth first, within a token budget (PROTOCOL sec. 3.2, sec. 3.3 rule 5); withLogic: each
// element with the conditions and expressions it has (get_outline: the survey assistant does not see the JSON).
function describeElement(el: any, withLogic: boolean): AIOutlineElement {
  const res: AIOutlineElement = { name: el.name, type: el.getType() };
  const title = typeof el.title === "string" && el.title !== el.name ? el.title : undefined;
  if (!!title) res.title = cut(title, 40);
  if (Array.isArray(el.columns) && el.columns.length > 0 && typeof el.columns[0].name === "string") {
    res.columns = el.columns.map((c: any) => c.name);
  }
  if (withLogic) {
    logicProperties.forEach(name => {
      const v = Serializer.findProperty(el.getType(), name) ? el[name] : undefined;
      if (typeof v === "string" && !!v) (res.logic = res.logic || {})[name] = cut(v, 120);
    });
  }
  return res;
}

// get_outline {page, from}: the page's elements in document order on every level (panels in panels, a dynamic
// panel's template) from the position from on, as many as fit the budget - at least one, so reading on with next
// always moves. A dynamic panel's template elements carry their templateElement address.
export function buildPageOutline(page: PageModel, number: number, budgetTokens: number, from: number = 0): AIPageOutline {
  const flat: Array<{ el: any, parent?: string, container?: string }> = [];
  const walk = (elements: Array<any>, parent?: string, container?: string): void => (elements || []).forEach(el => {
    flat.push({ el: el, parent: parent, container: container });
    if (el.getType() === "paneldynamic" && !!el.template) walk(el.template.elements, el.name, el.name);
    else if (Array.isArray(el.elements)) walk(el.elements, el.name, container);
  });
  walk(page.elements);
  const res: AIPageOutline = { page: { name: page.name, number: number }, total: flat.length, elements: [] };
  if (typeof page.title === "string" && !!page.title && page.title !== page.name) res.page.title = cut(page.title, 60);
  let i = Math.max(0, Math.floor(from) || 0);
  for (; i < flat.length; i++) {
    const item: AIPageOutlineElement = describeElement(flat[i].el, true);
    if (!!flat[i].parent) item.parent = flat[i].parent;
    if (!!flat[i].container) item.address = { kind: "templateElement", container: flat[i].container, name: item.name };
    // 5: the comma before the item and the next that may follow
    if (res.elements.length > 0 && estimateTokens(res) + estimateTokens(item) + 5 > budgetTokens) break;
    res.elements.push(item);
  }
  if (i < flat.length) res.next = i;
  return res;
}

export function buildOutline(creator: SurveyCreatorModel, budgetTokens: number, pageName?: string, withLogic: boolean = false): AIOutline {
  const survey = creator.survey;
  const pages = survey.pages.filter(p => !pageName || p.name.toLowerCase() === pageName.toLowerCase());
  const outline: AIOutline = { pages: [], omitted: { pages: 0, elements: 0 } };
  const describe = (el: any): AIOutlineElement => describeElement(el, withLogic);
  const countAll = (els: Array<any>): number => els.reduce((n, el) => n + 1 + countAll(el.elements || (el.template ? el.template.elements : []) || []), 0);
  let total = 0;
  pages.forEach(p => { total += countAll(p.elements); });
  // level 1: pages; level 2: their top-level elements; level 3: nested elements
  for (const page of pages) {
    const item = { name: page.name, title: page.title && page.title !== page.name ? cut(page.title, 40) : undefined, elements: <Array<AIOutlineElement>>[] };
    if (!item.title) delete item.title;
    if (estimateTokens(outline) + estimateTokens(item) > budgetTokens) { outline.omitted.pages++; continue; }
    outline.pages.push(item);
  }
  let added = 0;
  const nested: Array<{ el: any, target: AIOutlineElement }> = [];
  outline.pages.forEach(outlinePage => {
    const page = survey.getPageByName(outlinePage.name);
    for (const el of page.elements) {
      const d = describe(el);
      if (estimateTokens(outline) + estimateTokens(d) > budgetTokens) break;
      outlinePage.elements.push(d);
      added++;
      const children = (<any>el).elements || ((<any>el).template ? (<any>el).template.elements : undefined);
      if (Array.isArray(children) && children.length > 0) nested.push({ el: el, target: d });
    }
  });
  nested.forEach(n => {
    const children = n.el.elements || n.el.template.elements;
    for (const child of children) {
      const d = describe(child);
      if (estimateTokens(outline) + estimateTokens(d) > budgetTokens) break;
      if (!n.target.elements) n.target.elements = [];
      n.target.elements.push(d);
      added++;
    }
  });
  outline.omitted.elements = Math.max(0, total - added);
  return outline;
}

export interface IAIContextOptions {
  contextTokens?: number;
  lintOptions?: ISurveyLintOptions;
  editor?: ConditionEditor;
  creatorTab?: string;
}

// The expression context of PROTOCOL sec. 3.1: the shipped buildExpressionContext output plus the protocol
// fields, cut to the token budget (sec. 3.3). buildExpressionContext itself is unchanged.
export function buildAIExpressionContext(creator: SurveyCreatorModel, site: IExpressionSite, options: IAIContextOptions = {}): AIExpressionContext {
  const obj: any = site.obj;
  const currentValue: string = obj[site.propertyName] || "";
  const built = buildExpressionContext(creator, [site], currentValue, options.editor, options.lintOptions);
  const base = built.context;
  const contextTokens = options.contextTokens > 0 ? options.contextTokens : aiDefaultContextTokens;
  const isCondition = base.target.isCondition || isConditionSite(site);
  const context: AIExpressionContext = <any>Object.assign({}, base, {
    target: Object.assign({}, base.target, {
      address: toAddress(obj),
      propertyName: site.propertyName,
      currentValue: currentValue,
      propertyKind: isCondition ? "condition" : "expression",
    }),
    creatorTab: options.creatorTab || creator.activeTab || "designer",
    budget: { contextTokens: contextTokens, used: 0 },
  });
  context.truncated = Object.assign({}, base.truncated);
  applyBudget(creator, context, site);
  context.budget.used = estimateTokens(context);
  return context;
}

function orderVariables(variables: Array<IExpressionVariable>, site: IExpressionSite, currentValue: string, pageOrder: Array<string>): Array<IExpressionVariable> {
  const page = getPageOf(site.obj);
  const pageName = !!page ? page.name : undefined;
  const text = (currentValue || "").toLowerCase();
  const rank = (v: IExpressionVariable): number => {
    if (!!pageName && v.page === pageName) return 0;
    if (!!text && text.indexOf("{" + v.name.toLowerCase()) > -1) return 1;
    return 2;
  };
  return variables.map((v, i) => ({ v: v, i: i, r: rank(v), p: pageOrder.indexOf(v.page) }))
    .sort((a, b) => a.r - b.r || a.p - b.p || a.i - b.i).map(x => x.v);
}

function applyBudget(creator: SurveyCreatorModel, context: AIExpressionContext, site: IExpressionSite): void {
  const budget = context.budget.contextTokens;
  const fits = () => estimateTokens(context) <= budget;
  context.examples = (context.examples || []).slice(0, 5);
  if (fits()) return;
  // rule 2: built-in function signatures go first, then descriptions
  context.functions = context.functions.map(f => f.isCustom ? f : { name: f.name, isCustom: false, isAsync: f.isAsync });
  if (fits()) return;
  // rule 3: variables ordered by closeness; choices cut to 20, then to 0, then variables dropped
  const pageOrder = creator.survey.pages.map(p => p.name);
  const ordered = orderVariables(context.variables, site, context.target.currentValue, pageOrder);
  context.variables = ordered;
  const cutChoices = (max: number) => {
    context.variables.forEach(v => {
      ["choices", "rows"].forEach(key => {
        const list: Array<any> = (<any>v)[key];
        if (Array.isArray(list) && list.length > max) {
          if (max === 0) delete (<any>v)[key]; else (<any>v)[key] = list.slice(0, max);
          context.truncated.choices = true;
        }
      });
    });
  };
  cutChoices(20);
  if (fits()) return;
  cutChoices(0);
  if (fits()) return;
  // keep about 70 % of the budget for variables, the rest for the outline
  const variableBudget = Math.floor(budget * 0.7);
  while(context.variables.length > 0 && estimateTokens(context) > variableBudget) {
    context.variables.pop();
    context.truncated.variables = true;
  }
  if (context.truncated.variables) {
    const left = Math.max(200, budget - estimateTokens(context) - 20);
    context.outline = buildOutline(creator, left);
  }
  while(!fits() && context.examples.length > 0) {
    context.examples.pop();
    context.truncated.examples = true;
  }
}
