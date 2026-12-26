import { Base, ItemValue, Question, Serializer, SurveyModel } from "survey-core";
import { SurveyCreatorModel, buildExpressionContext } from "survey-creator-core";
import { AIAddress, AIListedQuestion } from "../protocol/types";
import { getAllQuestionsDeep, resolveAddress, resolvePage, toAddress } from "./addressing";
import { buildOutline, buildPageOutline, estimateTokens } from "./context-builder";

const lower = (s: any): string => String(s === undefined || s === null ? "" : s).toLowerCase();

function pageName(obj: any): string {
  for (let el = obj, i = 0; !!el && i < 100; i++) {
    if (el.isPage) return el.name;
    el = el.parent || el.parentQuestion || el.colOwner;
  }
  return undefined;
}
// A JSON within a token budget: its largest properties are left out, the largest first, and named in omitted
// (get_element's properties reads them); with properties, only those, whatever their size
export function jsonWithin(json: any, budgetTokens: number, properties?: Array<string>): { json: any, omitted?: Array<string> } {
  const src = json || {};
  // the properties asked for, or all of them; either way within the budget (type and name of a whole JSON stay)
  const wanted = Array.isArray(properties) && properties.length > 0 ? properties.map(lower) : undefined;
  const res: any = {};
  Object.keys(src).forEach(k => { if (!wanted || wanted.indexOf(lower(k)) > -1) res[k] = src[k]; });
  const kept = !wanted ? ["type", "name"] : [];
  const omitted: Array<string> = [];
  while(estimateTokens(res) > budgetTokens) {
    const keys = Object.keys(res).filter(k => kept.indexOf(k) < 0);
    if (keys.length === 0) break;
    const largest = keys.reduce((a, b) => estimateTokens(res[b]) > estimateTokens(res[a]) ? b : a);
    delete res[largest];
    omitted.push(largest);
  }
  return omitted.length > 0 ? { json: res, omitted: omitted } : { json: res };
}

// get_element: the object's JSON within the context budget (the survey: its own properties, without its pages)
export function readElement(obj: any, budgetTokens: number, properties?: Array<string>): any {
  const res: any = { address: toAddress(obj), type: obj.getType(), name: obj.name };
  if (typeof obj.title === "string" && !!obj.title && obj.title !== obj.name) res.title = obj.title;
  const page = pageName(obj);
  if (!!page) res.page = page;
  let json: any = typeof obj.toJSON === "function" ? obj.toJSON() : {};
  if (obj instanceof SurveyModel) {
    json = Object.assign({}, json);
    delete json.pages;
  }
  const fit = jsonWithin(json, Math.max(100, budgetTokens - estimateTokens(res) - 20), properties);
  res.json = fit.json;
  if (!!fit.omitted) res.omitted = fit.omitted;
  return res;
}

function matchesQuery(q: any, query: string): number {
  const w = lower(query).trim();
  if (!w) return 0;
  let score = 0;
  const name = lower(q.name);
  if (name === w) score = Math.max(score, 100);
  else if (name.indexOf(w) > -1) score = Math.max(score, 70);
  const loc = q.locTitle;
  const titles: Array<string> = [];
  if (!!loc) {
    titles.push(lower(q.title));
    const values = typeof loc.getJson === "function" ? loc.getJson() : undefined;
    if (!!values && typeof values === "object") Object.keys(values).forEach(k => titles.push(lower(values[k])));
  }
  if (titles.some(t => t.indexOf(w) > -1)) score = Math.max(score, 60);
  const words = w.split(/\s+/).filter(x => x.length > 2);
  if (words.length > 1 && words.every(word => name.indexOf(word) > -1 || titles.some(t => t.indexOf(word) > -1))) score = Math.max(score, 50);
  if (Array.isArray(q.choices) && q.choices.some((c: ItemValue) => lower(c.text).indexOf(w) > -1 || lower(c.value).indexOf(w) > -1)) score = Math.max(score, 30);
  return score;
}

export function searchElements(creator: SurveyCreatorModel, query: string, limit: number = 10): Array<any> {
  const survey = creator.survey;
  const all: Array<any> = [].concat(getAllQuestionsDeep(survey), survey.getAllPanels(false, true));
  return all.map(el => ({ el: el, score: matchesQuery(el, query) })).filter(x => x.score > 0)
    .sort((a, b) => b.score - a.score).slice(0, Math.min(limit || 10, 20))
    .map(x => ({ address: toAddress(x.el), type: x.el.getType(), name: x.el.name, title: x.el.title !== x.el.name ? x.el.title : undefined, page: pageName(x.el), score: x.score }));
}

export function listQuestions(creator: SurveyCreatorModel, site: { obj: Base, propertyName: string }, filter: any, limit: number = 50): { ok: true, data: Array<AIListedQuestion> } | { ok: false, message: string } {
  filter = filter || {};
  const survey = creator.survey;
  // the page by its name, title or number
  const page = !!filter.page ? resolvePage(survey, filter.page) : undefined;
  if (!!page && !page.ok) return { ok: false, message: (<any>page).message };
  const pageFilter = !!page && page.ok ? page.page.name : "";
  const { context } = buildExpressionContext(creator, [<any>site], "", undefined, undefined);
  const byName: { [name: string]: Question } = {};
  getAllQuestionsDeep(survey).forEach(q => { byName[lower(q.name)] = q; });
  if (!!filter.container && !byName[lower(filter.container)]) return { ok: false, message: "No container " + filter.container };
  const res = context.variables.filter(v => {
    if (!!pageFilter && lower(v.page) !== lower(pageFilter)) return false;
    if (Array.isArray(filter.type) && filter.type.length > 0 && filter.type.map(lower).indexOf(lower(v.type)) < 0) return false;
    if (Array.isArray(filter.valueType) && filter.valueType.length > 0 && filter.valueType.map(lower).indexOf(lower(v.valueType)) < 0) return false;
    if (filter.hasChoices === true && !(Array.isArray(v.choices) && v.choices.length > 0)) return false;
    if (!!filter.container && lower(v.name).indexOf(lower(filter.container) + ".") !== 0 && lower(v.name).indexOf(lower(filter.container) + "[") !== 0) return false;
    return true;
  }).slice(0, Math.min(limit || 50, 100)).map(v => {
    const q = byName[lower(v.name)];
    return Object.assign({}, v, { address: !!q ? toAddress(q) : <AIAddress>{ kind: "element", name: v.name } });
  });
  return { ok: true, data: res };
}

export function getPropertySchema(type: string, property: string): any {
  const prop = Serializer.findProperty(type, property);
  if (!prop) return undefined;
  const res: any = {
    type: type, property: prop.name, valueType: prop.type, isCondition: prop.type === "condition", isExpression: prop.type === "expression",
    isLocalizable: !!prop.isLocalizable,
  };
  const choices = prop.getChoices ? prop.getChoices(null) : undefined;
  if (Array.isArray(choices) && choices.length > 0) res.choices = choices.slice(0, 50).map((c: any) => typeof c === "object" && c !== null && "value" in c ? c.value : c);
  if (prop.defaultValue !== undefined) res.default = prop.defaultValue;
  return res;
}

// A property of an object, including the dynamic ones: a matrix column has the properties of its cellType's question
// type (choices of a dropdown column), which Serializer.findProperty(type, name) does not see.
export function findPropertyOf(obj: any, name: string): any {
  if (!obj || typeof obj.getType !== "function") return undefined;
  const prop = Serializer.findProperty(obj.getType(), name);
  if (!!prop) return prop;
  return Serializer.getPropertiesByObj(obj).filter((p: any) => p.name === name)[0];
}

// The properties that tell a type apart: its own and those of its bases up to the ones every question or panel shares
// (name, title, visibleIf...). Only the properties shown to authors (visible !== false).
const sharedBaseClasses = ["question", "panelbase", "surveyelement", "base"];
export function ownPropertiesOf(className: string): Array<any> {
  const res: Array<any> = [];
  const names: Array<string> = [];
  for (let cls: any = Serializer.findClass(className); !!cls; cls = !!cls.parentName ? Serializer.findClass(cls.parentName) : undefined) {
    if (cls.name !== lower(className) && sharedBaseClasses.indexOf(cls.name) > -1) break;
    (cls.properties || []).forEach((p: any) => {
      if (p.visible === false || names.indexOf(p.name) > -1) return;
      names.push(p.name);
      res.push(p);
    });
  }
  return res;
}
// A class of nested objects (columns, choices, validators, triggers, maskSettings...), not of survey elements:
// elements, templateElements or detailElements would name every question type.
export function isNestedObjectClass(cls: string): boolean {
  return !!cls && ["question", "panelbase", "panel", "page", "survey"].indexOf(cls) < 0 &&
    !Serializer.isDescendantOf(cls, "question") && !Serializer.isDescendantOf(cls, "panelbase");
}
function describeProperty(p: any): any {
  const res: any = { name: p.name, type: p.type };
  let choices: any;
  try { choices = p.getChoices ? p.getChoices(null, () => { }) : undefined; } catch{ choices = undefined; }
  if (Array.isArray(choices) && choices.length > 0) res.choices = choices.slice(0, 20).map((c: any) => typeof c === "object" && c !== null && "value" in c ? c.value : c);
  if (p.defaultValue !== undefined && p.defaultValue !== null && p.defaultValue !== "") res.default = p.defaultValue;
  if (p.isLocalizable) res.localizable = true;
  const nested: string = p.className || p.baseClassName;
  if (isNestedObjectClass(nested)) {
    res[p.isArray ? "itemClass" : "objectClass"] = nested;
    const subclasses = Serializer.getChildrenClasses(nested, true).map((c: any) => c.name);
    if (subclasses.length > 0) res.subclasses = subclasses.slice(0, 12);
  }
  return res;
}
// get_property_schema without a property: the type's properties from survey-core's metadata, so the custom
// properties of the application are there too, and the nested objects' classes to ask about next.
export function getClassSchema(type: string): any {
  const cls: any = Serializer.findClass(type);
  if (!cls) return undefined;
  const props = ownPropertiesOf(cls.name);
  const res: any = { type: cls.name, properties: props.slice(0, 100).map(describeProperty) };
  if (props.length > 100) res.truncated = true;
  const bases: Array<string> = [];
  for (let p: any = !!cls.parentName ? Serializer.findClass(cls.parentName) : undefined; !!p; p = !!p.parentName ? Serializer.findClass(p.parentName) : undefined) bases.push(p.name);
  if (bases.length > 0) res.baseTypes = bases;
  const shared = sharedBaseClasses.filter(b => b !== cls.name && bases.indexOf(b) > -1)[0];
  if (!!shared && shared !== "base") res.note = "The properties every " + shared + " has (name, title, visibleIf...) are left out: get_property_schema({type: \"" + shared + "\"}) lists them.";
  // a matrix column takes the properties of the question type named by its cellType
  let instance: any;
  try { instance = Serializer.createClass(cls.name); } catch{ instance = undefined; }
  if (!!instance && typeof instance.getDynamicPropertyName === "function") {
    const key = instance.getDynamicPropertyName();
    res.dynamicProperties = "A " + cls.name + " also has the properties of the question type in its " + key +
      " (a dropdown " + key + " adds choices): get_property_schema({type: \"<that type>\"}) lists them.";
  }
  return res;
}
// element and nested object types close to an unknown one, for the NOT_FOUND result
export function similarTypes(type: string): Array<string> {
  const w = lower(type);
  const names: Array<string> = [];
  ["question", "panelbase", "itemvalue", "matrixdropdowncolumn", "surveytrigger", "surveyvalidator", "masksettings", "calculatedvalue"].forEach(base => {
    if (!!Serializer.findClass(base) && names.indexOf(base) < 0) names.push(base);
    Serializer.getChildrenClasses(base, true).forEach((c: any) => { if (names.indexOf(c.name) < 0) names.push(c.name); });
  });
  return names.filter(n => !!w && (n.indexOf(w) > -1 || w.indexOf(n) > -1)).slice(0, 8);
}

export function getExpressionContextFor(creator: SurveyCreatorModel, address: AIAddress, property: string): any {
  const r = resolveAddress(creator.survey, address);
  if (!r.ok) return r;
  const { context } = buildExpressionContext(creator, [{ obj: r.obj, propertyName: property }], (<any>r.obj)[property] || "", undefined, undefined);
  return {
    ok: true,
    data: { scopes: context.scopes, functions: context.functions.map(f => f.name), variables: { total: context.variables.length, returned: 0 }, container: context.target.container },
  };
}

// get_outline: without a page, the pages and their elements with the logic they have; with a page (its name, title or
// number), that page's elements on every level from the position from on, and next to read on
export function getOutline(creator: SurveyCreatorModel, budget: number, page?: string, from?: number): any {
  if (page === undefined || page === null || page === "") return { ok: true, data: buildOutline(creator, budget, undefined, true) };
  const r = resolvePage(creator.survey, page);
  const missing: any = r;
  if (!r.ok) return { ok: false, error: "NOT_FOUND", message: missing.message, details: { pages: missing.pages } };
  return { ok: true, data: buildPageOutline(r.page, r.number, budget, from) };
}
