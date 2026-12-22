import {
  Base, ItemValue, JsonObject, MatrixDropdownColumn, PageModel, Question, Serializer, SurveyElement, SurveyModel,
} from "survey-core";
import { ISurveyLintOptions } from "survey-core/linter";
import { SurveyCreatorModel, editorLocalization } from "survey-creator-core";
import { fireAIPluginEvent, hasAIPluginEvent } from "../ai-plugin-host";
import { AIAddress, AIOperation, AIRestrictions, AISurveyContext, AIToolResult } from "../protocol/types";
import { addressFailureMessage, getAllQuestionsDeep, resolveAddress, resolvePage, toAddress } from "./addressing";
import { estimateTokens } from "./context-builder";
import { findPropertyOf, isNestedObjectClass, ownPropertiesOf } from "./read-tools";
import { isPropertyShownForAI, isPropertyWritableForAI, narrowRestrictions } from "./restrictions";
import { validateExpressionWrite } from "./validation";
import { isElementInsideScope, isInAIElementScope } from "./scope";

// The survey-wide assistant (contextType "survey", apply mode): the context, the restrictions and the write tools.
// Writes go into the survey at once; the chat model groups one request's writes into one undo transaction.

export interface IAIChange {
  op: "add" | "update" | "remove" | "move";
  kind: string;
  name: string;
  address: AIAddress;
  properties?: Array<string>;
  parent?: string;
  locale?: string;
}

export class AIChangeLog {
  public changes: Array<IAIChange> = [];
  public add(change: IAIChange): void { this.changes.push(change); }
  public clear(): void { this.changes = []; }
  public get isEmpty(): boolean { return this.changes.length === 0; }
}

const lower = (s: any): string => String(s === undefined || s === null ? "" : s).toLowerCase();

export function getAIElementKind(obj: any): string {
  if (!obj) return "";
  if (obj instanceof SurveyModel || obj.isSurvey) return "survey";
  if (obj instanceof PageModel || obj.isPage) return "page";
  if (obj instanceof MatrixDropdownColumn) return "column";
  if (obj.isPanel) return "panel";
  if (obj instanceof Question) return "question";
  const type: string = obj.getType ? obj.getType() : "";
  if (type === "calculatedvalue") return "calculatedValue";
  return type;
}

// The element types the author can add: the toolbox items, plus pages unless the page editing is restricted.
export function getAIAllowedElementTypes(creator: SurveyCreatorModel): Array<string> {
  const res: Array<string> = [];
  const add = (t: string) => { if (!!t && res.indexOf(t) < 0) res.push(t); };
  const toolbox: any = creator.toolbox;
  (!!toolbox ? toolbox.items : []).forEach((item: any) => {
    if (item.visible === false) return;
    add(!!item.json && !!item.json.type ? item.json.type : item.name);
  });
  if (creator.pageEditMode !== "single") add("page");
  return res;
}

export interface IAISurveyContextOptions {
  contextTokens?: number;
}

// at most this many pages in the summary; the rest are counted
const summaryPages = 30;
// The survey context: a summary that does not grow with the survey; the model reads the survey itself with
// search_elements, get_outline and get_element
export function buildAISurveyContext(creator: SurveyCreatorModel, options: IAISurveyContextOptions = {}): AISurveyContext {
  const survey = creator.survey;
  const budget = options.contextTokens > 0 ? options.contextTokens : 12000;
  const json = survey.toJSON();
  const pages = survey.pages.slice(0, summaryPages).map(p => {
    const title = typeof p.title === "string" && p.title !== p.name ? p.title.substring(0, 60) : "";
    return !!title ? { name: p.name, title: title, questions: p.questions.length } : { name: p.name, questions: p.questions.length };
  });
  const context: AISurveyContext = {
    kind: "survey",
    creatorTab: creator.activeTab || "designer",
    survey: { pageCount: survey.pages.length, questionCount: getAllQuestionsDeep(survey).length, pages: pages },
    questionTypes: getAIAllowedElementTypes(creator),
    locales: {
      creator: editorLocalization.currentLocale || "en",
      survey: (<any>json).locale || "",
      editing: survey.locale || "",
      used: survey.getUsedLocales().slice(0, 20),
    },
    budget: { contextTokens: budget, used: 0 },
  };
  if (typeof survey.title === "string" && !!survey.title) context.survey.title = survey.title;
  const sel: any = creator.selectedElement;
  if (!!sel && !(sel instanceof SurveyModel) && !!sel.getType) {
    context.selection = { address: toAddress(sel), type: sel.getType(), name: sel.name || "" };
    if (typeof sel.title === "string" && sel.title !== sel.name) context.selection.title = sel.title;
  }
  if (survey.pages.length > summaryPages) context.survey.pagesOmitted = survey.pages.length - summaryPages;
  context.budget.used = estimateTokens(context);
  return context;
}

export function deriveSurveyRestrictions(creator: SurveyCreatorModel, context?: AISurveyContext): AIRestrictions {
  const readOnly = !!creator.readOnly;
  const base: AIRestrictions = {
    mode: "apply",
    scope: { kind: "survey" },
    writableProperties: readOnly ? [] : ["*"],
    allowedOperations: readOnly ? ["select"] : ["setProperty", "addElement", "removeElement", "moveElement", "select"],
    readOnly: readOnly,
  };
  (<any>base).allowedElementTypes = !!context ? context.questionTypes.slice() : getAIAllowedElementTypes(creator);
  if (!hasAIPluginEvent(creator, "onRequestRestrictions")) return base;
  const proposed: AIRestrictions = JSON.parse(JSON.stringify(base));
  fireAIPluginEvent(creator, "onRequestRestrictions", { restrictions: proposed, context: context, element: creator.survey, propertyName: undefined, contextType: "survey" });
  const res: any = narrowRestrictions(base, proposed);
  const types: Array<string> = (<any>proposed).allowedElementTypes;
  res.allowedElementTypes = Array.isArray(types) ? (<any>base).allowedElementTypes.filter((t: string) => types.indexOf(t) > -1) : (<any>base).allowedElementTypes;
  return res;
}

function canDo(restrictions: AIRestrictions, op: AIOperation): boolean {
  return !restrictions.readOnly && restrictions.allowedOperations.indexOf(op) > -1;
}
// "restricted": the application does not let the assistant change the property. "hidden": the property does not
// apply to the object's current values (maskType while inputType is "number"); another property of the same call
// may make it apply.
function propertyWriteState(creator: SurveyCreatorModel, restrictions: AIRestrictions, obj: Base, prop: any): "ok" | "restricted" | "hidden" {
  if (!canDo(restrictions, "setProperty")) return "restricted";
  const list = restrictions.writableProperties.map(lower);
  if (list.indexOf("*") < 0 && list.indexOf(lower(prop.name)) < 0) return "restricted";
  if (!isPropertyWritableForAI(creator, obj, prop.name)) return "restricted";
  if (prop.visible !== false && !!prop.visibleIf && !prop.isVisible("", obj)) return "hidden";
  return isPropertyShownForAI(creator, obj, prop.name) ? "ok" : "restricted";
}
function hiddenPropertyMessage(obj: any, prop: any): string {
  const deps: Array<string> = (Array.isArray(prop.dependsOn) ? prop.dependsOn : []).filter((d: any) => typeof d === "string");
  const type: string = obj.getType();
  if (deps.length === 0) return prop.name + " does not apply to this " + type + " with its current properties." + schemaHint(type);
  return prop.name + " does not apply to this " + type + " while " + deps.map(d => d + " is " + JSON.stringify(obj[d])).join(" and ") +
    ": it depends on " + deps.join(", ") + ". If the request needs " + prop.name + ", change " + deps.join(", ") + " in the same change." + schemaHint(type);
}
// The order JSON loading uses: the properties a property depends on first (inputType, then maskType, then maskSettings).
function orderByDependsOn(obj: any, names: Array<string>): Array<string> {
  const res: Array<string> = [];
  const visit = (name: string, path: Array<string>) => {
    if (res.indexOf(name) > -1 || path.indexOf(name) > -1) return;
    const prop: any = findPropertyOf(obj, name);
    const deps: Array<string> = !!prop && Array.isArray(prop.dependsOn) ? prop.dependsOn : [];
    deps.forEach(d => {
      const key = names.filter(n => lower(n) === lower(d))[0];
      if (!!key) visit(key, path.concat([name]));
    });
    res.push(name);
  };
  names.forEach(n => visit(n, []));
  return res;
}

// Where to read a class's properties: get_property_schema without a property lists them from the metadata.
function schemaHint(className: string): string {
  return !!Serializer.findClass(className) ? " Call get_property_schema({type: \"" + lower(className) + "\"}) for its properties." : "";
}
// The class's own properties and those of its bases up to the ones every question or panel shares (name, visible,
// width...): what tells the class apart. All of them when nothing is left.
function propertyNamesOf(className: string): string {
  const names: Array<string> = ownPropertiesOf(className).map((p: any) => p.name);
  if (names.length === 0) Serializer.getProperties(className).forEach((p: any) => { if (p.visible !== false) names.push(p.name); });
  return names.slice(0, 30).join(", ");
}
// A property the object does not have but its nested objects do: totalType of a matrix's columns, pattern of a
// text question's maskSettings (patternmask).
function nestedPropertyHint(className: string, propName: string): string {
  const res: Array<string> = [];
  Serializer.getProperties(className).forEach((p: any) => {
    const cls: string = p.className || p.baseClassName;
    if (res.length > 0 || !isNestedObjectClass(cls)) return;
    const candidates = [cls].concat(Serializer.getChildrenClasses(cls, true).map((c: any) => c.name));
    const owner = candidates.filter(c => !!Serializer.findProperty(c, propName))[0];
    if (!owner) return;
    const address = p.name === "columns" ? " For one column use the address {kind: \"column\", matrix, name}." :
      p.name === "choices" ? " For one choice use the address {kind: \"choice\", question, value}." : "";
    res.push(" " + propName + " is a property of " + (p.isArray ? "the items of " : "") + p.name + " (" + owner + ")." + address + schemaHint(owner));
  });
  return res.join("");
}
// Properties whose names share a word with an unknown one, in the class and in its nested objects: showTotals ->
// totalText, and totalType... of the columns; inputMask -> inputType, maskType, maskSettings. An edit distance finds
// none of them (showTotals -> showTitle).
const commonNameWords = ["show", "has", "allow", "enable", "use", "set", "get", "can", "display", "value", "text", "type", "name", "title"];
function nameWords(name: string): Array<string> {
  return String(name || "").replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z0-9]+/)
    .map(w => w.length > 3 && w[w.length - 1] === "s" ? w.substring(0, w.length - 1) : w)
    .filter(w => w.length >= 3 && commonNameWords.indexOf(w) < 0);
}
function relatedPropertiesHint(className: string, propName: string): string {
  const words = nameWords(propName);
  if (words.length === 0) return "";
  const related = (cls: string): Array<string> => Serializer.getProperties(cls)
    .filter((p: any) => p.visible !== false && p.name !== propName && nameWords(p.name).some(w => words.indexOf(w) > -1)).map((p: any) => p.name);
  const parts: Array<string> = [];
  const own = related(className);
  if (own.length > 0) parts.push(own.slice(0, 6).join(", "));
  Serializer.getProperties(className).forEach((p: any) => {
    const cls: string = p.className || p.baseClassName;
    if (parts.length > 3 || !isNestedObjectClass(cls)) return;
    const names: Array<string> = [];
    [cls].concat(Serializer.getChildrenClasses(cls, true).map((c: any) => c.name))
      .forEach(c => related(c).forEach(n => { if (names.indexOf(n) < 0) names.push(n); }));
    if (names.length > 0) parts.push("in " + p.name + " (" + cls + "): " + names.slice(0, 6).join(", "));
  });
  return parts.length > 0 ? " Related: " + parts.join("; ") + "." : "";
}
function choicesHint(obj: any, prop: any): string {
  const choices = !!prop && typeof prop.getChoices === "function" ? prop.getChoices(obj, () => { }) : undefined;
  if (!Array.isArray(choices) || choices.length === 0) return "";
  return " Allowed: " + choices.slice(0, 20).map((c: any) => JSON.stringify(typeof c === "object" && c !== null && "value" in c ? c.value : c)).join(", ") + ".";
}
// survey-core's JSON errors with what helps to fix them: similar names and the properties of the class (a similar name
// alone misleads: "mask" in patternmask is close to saveMaskedValue, the property is pattern), the allowed values, the
// guide section to load.
function explainJsonError(e: any): string {
  const message: string = e.message || e.description || String(e);
  if (e.type === "unknownproperty" && !!e.className && !!Serializer.findClass(e.className)) {
    const similar = similarProperties(e.className, e.propertyName);
    const nested = nestedPropertyHint(e.className, e.propertyName);
    return message + nested + (!!nested ? "" : relatedPropertiesHint(e.className, e.propertyName)) + (similar.length > 0 ? " Similar: " + similar.join(", ") + "." : "") + " Properties of " + e.className + ": " + propertyNamesOf(e.className) + "." +
      (!!nested ? "" : schemaHint(e.className));
  }
  if (e.type === "incorrectvalue" && !!e.property) return message + choicesHint(e.element, e.property);
  return message;
}

interface IAIProblem { at?: string, property?: string, message: string, findings?: Array<any> }

// Every condition and expression of an element and of what it contains (nested elements, dynamic panel template,
// matrix columns, validators, choices), checked by the shipped validation at its place in the survey.
function collectExpressionSites(obj: any, res: Array<{ obj: Base, property: string, at: string }> = [], at: string = ""): Array<{ obj: Base, property: string, at: string }> {
  if (!obj || !obj.getType) return res;
  const here = at || obj.name || obj.getType();
  Serializer.getPropertiesByObj(obj).forEach(prop => {
    if (prop.type !== "condition" && prop.type !== "expression") return;
    if (!prop.isVisible("", obj)) return;
    const v = obj[prop.name];
    if (typeof v === "string" && !!v.trim()) res.push({ obj: obj, property: prop.name, at: here });
  });
  const children: Array<any> = [];
  if (Array.isArray(obj.elements)) children.push(...obj.elements);
  if (!!obj.template && Array.isArray(obj.template.elements)) children.push(...obj.template.elements);
  children.forEach(ch => collectExpressionSites(ch, res, ch.name));
  if (Array.isArray(obj.columns) && obj.columns.length > 0 && obj.columns[0] instanceof MatrixDropdownColumn) {
    obj.columns.forEach((c: any) => collectExpressionSites(c, res, here + "." + c.name));
  }
  if (Array.isArray(obj.validators)) obj.validators.forEach((v: any, i: number) => collectExpressionSites(v, res, here + ".validators[" + i + "]"));
  ["choices", "rows"].forEach(list => {
    if (Array.isArray(obj[list])) obj[list].forEach((item: any) => { if (item instanceof ItemValue) collectExpressionSites(item, res, here + "." + list + "[" + item.value + "]"); });
  });
  if (Array.isArray(obj.calculatedValues)) obj.calculatedValues.forEach((c: any) => collectExpressionSites(c, res, "calculatedValues." + c.name));
  if (Array.isArray(obj.triggers)) obj.triggers.forEach((t: any, i: number) => collectExpressionSites(t, res, "triggers[" + i + "]"));
  return res;
}

function lintSites(creator: SurveyCreatorModel, sites: Array<{ obj: Base, property: string, at: string }>, lintOptions: ISurveyLintOptions): Array<IAIProblem> {
  const problems: Array<IAIProblem> = [];
  sites.forEach(s => {
    const out = validateExpressionWrite(creator, s.obj, s.property, (<any>s.obj)[s.property], lintOptions);
    if (out.result.ok) return;
    const findings = out.result.findings.filter(f => f.severity === "error");
    problems.push({ at: s.at, property: s.property, message: "The " + s.property + " expression is not valid: " + (<any>s.obj)[s.property],
      findings: (findings.length > 0 ? findings : out.result.findings).slice(0, 4) });
  });
  return problems;
}

function jsonErrors(json: any, obj: Base): Array<string> {
  const jsonObj = new JsonObject();
  jsonObj.toObject(json, obj);
  return (jsonObj.errors || []).slice(0, 6).map(explainJsonError);
}

function editDistance(a: string, b: string): number {
  const row: Array<number> = [];
  for (let j = 0; j <= b.length; j++) row.push(j);
  for (let i = 1; i <= a.length; i++) {
    let prev = row[0];
    row[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const cur = row[j];
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
  }
  return row[b.length];
}
// close property names for a misspelled one ("requried" -> isRequired): edit distance, with and without an "is" prefix
function similarProperties(type: string, name: string): Array<string> {
  const w = lower(name);
  const score = (n: string): number => {
    const l = lower(n);
    if (l.indexOf(w) > -1 || w.indexOf(l) > -1) return 0;
    return Math.min(editDistance(w, l), l.indexOf("is") === 0 ? editDistance(w, l.substring(2)) : 100);
  };
  return Serializer.getPropertiesByObj(Serializer.createClass(type) || {}).map(p => ({ n: p.name, s: score(p.name) }))
    .filter(x => x.s <= Math.max(2, Math.floor(w.length / 3))).sort((a, b) => a.s - b.s).slice(0, 5).map(x => x.n);
}

function resolveContainer(survey: SurveyModel, address: AIAddress): { ok: true, container: any, isSurvey: boolean, name: string } | { ok: false, result: AIToolResult } {
  const r: any = resolveAddress(survey, address);
  if (!r.ok) return { ok: false, result: { ok: false, error: r.error, message: "Parent address: " + addressFailureMessage(r), details: { candidates: r.candidates } } };
  const obj: any = r.obj;
  if (obj instanceof SurveyModel) return { ok: true, container: obj, isSurvey: true, name: "survey" };
  if (obj.isPage || obj.isPanel) return { ok: true, container: obj, isSurvey: false, name: obj.name };
  if (obj.getType() === "paneldynamic") return { ok: true, container: obj.template, isSurvey: false, name: obj.name };
  return { ok: false, result: { ok: false, error: "INVALID_ARGS", message: "The parent must be the survey, a page, a panel or a dynamic panel; " + obj.name + " is a " + obj.getType() + "." } };
}

// Where add_elements and move_element put an element: into parent at index, or next to an anchor element (after or
// before it, in the anchor's own page, panel or dynamic panel template). Models name the anchor ("after country") but
// often not its page; with parent and index they put the element on the wrong page.
interface IAIPlacement { ok: true, container: any, isSurvey: boolean, name: string, anchor?: any, side?: "after" | "before" }
function resolvePlacement(survey: SurveyModel, args: any): IAIPlacement | { ok: false, result: AIToolResult } {
  const given = ["parent", "after", "before"].filter(k => args[k] !== undefined && args[k] !== null);
  if (given.length !== 1) {
    return { ok: false, result: fail("INVALID_ARGS", "Give exactly one of parent (with index), after or before; this call has " + (given.length > 0 ? given.join(", ") : "none") + ".") };
  }
  if (given[0] === "parent") return resolveContainer(survey, args.parent);
  if (typeof args.index === "number") return { ok: false, result: fail("INVALID_ARGS", "index goes with parent; after and before put the element right next to that element.") };
  const side: "after" | "before" = given[0] === "after" ? "after" : "before";
  const r: any = resolveAddress(survey, args[side]);
  if (!r.ok) return { ok: false, result: fail(r.error, "The " + side + " address: " + addressFailureMessage(r), { candidates: r.candidates }) };
  const anchor: any = r.obj;
  if (anchor.isPage) return { ok: true, container: survey, isSurvey: true, name: "survey", anchor: anchor, side: side };
  const container: any = isSurveyElement(anchor) ? anchor.parent : undefined;
  if (!container) return { ok: false, result: fail("INVALID_ARGS", side + " takes a question, panel or page; " + (anchor.name || anchor.getType()) + " is a " + anchor.getType() + ".") };
  const name = !!anchor.parentQuestion ? anchor.parentQuestion.name : container.name;
  return { ok: true, container: container, isSurvey: false, name: name, anchor: anchor, side: side };
}
// puts el next to the placement's anchor (after it, or after the previous element of the same call)
function insertAtAnchor(survey: SurveyModel, place: IAIPlacement, el: any, after: any): void {
  if (place.isSurvey) {
    survey.addPage(el, place.side === "after" ? survey.pages.indexOf(after) + 1 : survey.pages.indexOf(place.anchor));
  } else if (place.side === "after") {
    place.container.insertElementAfter(el, after);
  } else {
    place.container.insertElementBefore(el, place.anchor);
  }
}

function fail(error: any, message: string, details?: any): AIToolResult {
  const res: any = { ok: false, error: error, message: message };
  if (details !== undefined) res.details = details;
  return res;
}

export interface IAISurveyWriteOptions {
  restrictions: AIRestrictions;
  changes: AIChangeLog;
  lintOptions: ISurveyLintOptions;
  // the element context: writes only to this element and what it contains
  scopeElement?: any;
}
const outOfScope = (): AIToolResult => fail("RESTRICTED", "This change is not allowed: outside the element this conversation is about.");
function inScope(options: IAISurveyWriteOptions, obj: any, strictlyInside: boolean = false): boolean {
  const scope = options.scopeElement;
  if (!scope) return true;
  return strictlyInside ? isElementInsideScope(scope, obj) : isInAIElementScope(scope, obj);
}

export function addElements(creator: SurveyCreatorModel, args: any, options: IAISurveyWriteOptions): AIToolResult {
  if (!canDo(options.restrictions, "addElement")) return fail("RESTRICTED", "This change is not allowed: not allowed by the application.");
  const survey = creator.survey;
  const parent = resolvePlacement(survey, args);
  if (parent.ok === false) return parent.result;
  if (!inScope(options, parent.container)) return outOfScope();
  // with after, each element goes after the previous one of this call, so they keep their order
  let previous: any = parent.anchor;
  const allowed: Array<string> = (<any>options.restrictions).allowedElementTypes || [];
  const added: Array<any> = [];
  const failed: Array<any> = [];
  let index: number = typeof args.index === "number" ? args.index : -1;
  const existing: Array<string> = getAllQuestionsDeep(survey).map(q => lower(q.name)).concat(survey.getAllPanels(false, true).map((p: any) => lower(p.name)));
  (args.elements || []).forEach((json: any, i: number) => {
    const type = !!json && typeof json.type === "string" ? lower(json.type) : "";
    const problem = (message: string, extra?: any) => failed.push(Object.assign({ index: i, name: !!json ? json.name : undefined, message: message }, extra || {}));
    if (!type) return problem("Every element needs a type.");
    if (parent.isSurvey !== (type === "page")) return problem(parent.isSurvey ? "Only pages can be added to the survey; add questions to a page." : "A page can only be added to the survey.");
    if (!Serializer.findClass(type)) return problem("Unknown element type " + json.type + ".");
    if (allowed.length > 0 && allowed.indexOf(type) < 0) return problem("The type " + json.type + " is not available here. Available: " + allowed.join(", ") + ".", { error: "RESTRICTED" });
    const loadErrors = jsonErrors(json, Serializer.createClass(type));
    if (loadErrors.length > 0) return problem("The JSON has errors: " + loadErrors.join(" "));
    const el: any = creator.createNewElement(Object.assign({}, json, { type: type }));
    if (!el) return problem("The element could not be created.");
    const taken = getNestedNames(el).filter(n => existing.indexOf(lower(n)) > -1);
    if (taken.length > 0) return problem("These names are already used in the survey: " + taken.join(", ") + ". Choose other names.");
    if (!!parent.anchor) {
      insertAtAnchor(survey, parent, el, previous);
    } else if (parent.isSurvey) {
      survey.addPage(el, index > -1 ? Math.min(index, survey.pages.length) : survey.pages.length);
    } else {
      parent.container.addElement(el, index > -1 ? Math.min(index, parent.container.elements.length) : -1);
    }
    const problems = lintSites(creator, collectExpressionSites(el), options.lintOptions);
    if (problems.length > 0) {
      if (parent.isSurvey) survey.removePage(el); else parent.container.removeElement(el);
      return problem("Not added: its logic has errors.", { problems: problems });
    }
    if (index > -1) index++;
    if (parent.side === "after") previous = el;
    getNestedNames(el).forEach(n => existing.push(lower(n)));
    existing.push(lower(el.name));
    const entry: any = { name: el.name, type: el.getType(), address: toAddress(el) };
    if (!!json.name && lower(json.name) !== lower(el.name)) entry.note = "The name " + json.name + " was taken; the element is named " + el.name + ".";
    added.push(entry);
    options.changes.add({ op: "add", kind: getAIElementKind(el), name: el.name, address: toAddress(el), parent: parent.name });
  });
  if (failed.length > 0) {
    const restricted = failed.length > 0 && failed.every(f => f.error === "RESTRICTED");
    return fail(restricted ? "RESTRICTED" : "INVALID_VALUE", added.length > 0 ? "Some elements were not added; the others are in the survey." : "No element was added.", { added: added, failed: failed });
  }
  return { ok: true, data: { added: added } };
}

// Array properties of serializable objects (columns, validators, triggers, calculatedValues, pages...): the JSON is
// loaded into a temporary owner of the same type and the created objects are assigned, so the survey sees one change.
function isObjectArrayProperty(obj: any, prop: any): boolean {
  if (!Array.isArray(obj[prop.name])) return false;
  const className: string = prop.className || prop.baseClassName || "";
  return !!className && lower(className) !== "itemvalue" && !(obj[prop.name][0] instanceof ItemValue) &&
    !Serializer.isDescendantOf(className, "itemvalue");
}
function setPropertyValue(obj: any, prop: any, value: any): Array<string> {
  if (value === null) {
    if (typeof obj.resetPropertyValue === "function") obj.resetPropertyValue(prop.name); else obj[prop.name] = undefined;
    return [];
  }
  if (Array.isArray(value) && isObjectArrayProperty(obj, prop)) {
    const temp: any = obj instanceof SurveyModel ? new SurveyModel() : Serializer.createClass(obj.getType());
    const errors = jsonErrors({ [prop.name]: value }, temp);
    if (errors.length > 0) return errors;
    const created = temp[prop.name].slice();
    temp[prop.name].splice(0, temp[prop.name].length);
    obj[prop.name] = created;
    return [];
  }
  // a value outside the property's choices: survey-core's JSON loading reports it too (validatePropertyValues)
  if (!Array.isArray(value) && !prop.isArray && !prop.validateValue(obj, value)) {
    return ["The value " + JSON.stringify(value) + " is not one of the values of " + prop.name + "." + choicesHint(obj, prop)];
  }
  if (!!value && typeof value === "object" && !Array.isArray(value) && !!prop.className) {
    // an object property (maskSettings...) is loaded the way survey JSON is: on a temporary object with the same values
    // of the properties it depends on first, so a value with errors leaves the element as it was
    const temp: any = obj instanceof SurveyModel ? new SurveyModel() : Serializer.createClass(obj.getType());
    if (!!temp) {
      (Array.isArray(prop.dependsOn) ? prop.dependsOn : []).forEach((d: string) => { if (obj[d] !== undefined) temp[d] = obj[d]; });
      const check = new JsonObject();
      check.valueToObj(value, temp, prop, { [prop.name]: value });
      if (check.errors.length > 0) return check.errors.slice(0, 6).map(explainJsonError);
    }
    new JsonObject().valueToObj(value, obj, prop, { [prop.name]: value });
    return [];
  }
  obj[prop.name] = value;
  return [];
}
function setLocalizedValue(obj: any, prop: any, value: any, locale: string): string {
  if (Array.isArray(obj[prop.name]) && (obj[prop.name].length === 0 || obj[prop.name][0] instanceof ItemValue)) {
    if (!Array.isArray(value)) return "With a locale, " + prop.name + " takes a list of {value, text}.";
    const missing: Array<any> = [];
    value.forEach((v: any) => {
      const item: ItemValue = obj[prop.name].filter((it: ItemValue) => lower(it.value) === lower(!!v && typeof v === "object" ? v.value : v))[0];
      if (!item || !v || typeof v.text !== "string") { missing.push(!!v && typeof v === "object" ? v.value : v); return; }
      item.locText.setLocaleText(locale, v.text);
    });
    return missing.length > 0 ? "No item with the value " + missing.join(", ") + " in " + prop.name + "." : "";
  }
  if (!prop.isLocalizable) return "The property " + prop.name + " is not a text; it has no translations.";
  if (typeof value !== "string") return "A translation must be a string.";
  // a matrix column keeps its title in locTitle (the property's serializationProperty), not in getLocalizableString
  const loc = (typeof obj.getLocalizableString === "function" ? obj.getLocalizableString(prop.name) : undefined) ||
    (!!prop.serializationProperty ? obj[prop.serializationProperty] : undefined);
  if (!loc) return "The property " + prop.name + " has no translations here.";
  loc.setLocaleText(locale, value);
  return "";
}

// update_elements {select}: the elements of a page (its name, title or number) or of a panel or dynamic panel, on every
// level, a dynamic panel's template included - its questions, or the elements of the given types ("panel": panels)
function selectElements(survey: SurveyModel, select: any): { ok: boolean, elements?: Array<any>, error?: string, message?: string, details?: any } {
  if (!select.page && !select.container) {
    return { ok: false, error: "INVALID_ARGS", message: "select needs page (its name, title or number) or container (a panel or a dynamic panel)." };
  }
  let root: any;
  if (!!select.page) {
    const p: any = resolvePage(survey, select.page);
    if (!p.ok) return { ok: false, error: "NOT_FOUND", message: p.message, details: { pages: p.pages } };
    root = p.page;
  }
  if (!!select.container) {
    const r: any = resolveAddress(survey, { kind: "element", name: select.container });
    if (!r.ok) return { ok: false, error: r.error, message: addressFailureMessage(r), details: { candidates: r.candidates } };
    const type = r.obj.getType();
    if (type !== "panel" && type !== "paneldynamic") return { ok: false, error: "INVALID_ARGS", message: select.container + " is a " + type + "; container is a panel or a dynamic panel." };
    let page: any = r.obj;
    while(!!page && !page.isPage) page = page.parent || page.parentQuestion;
    if (!!root && page !== root) return { ok: false, error: "NOT_FOUND", message: select.container + " is not on the page " + root.name + "." };
    root = r.obj;
  }
  const types: Array<string> = Array.isArray(select.types) && select.types.length > 0 ? select.types.map(lower) : undefined;
  const elements: Array<any> = [];
  const walk = (list: Array<any>): void => (list || []).forEach(el => {
    if (!!types ? types.indexOf(lower(el.getType())) > -1 : el instanceof Question) elements.push(el);
    if (el.getType() === "paneldynamic" && !!el.template) walk(el.template.elements);
    else if (Array.isArray(el.elements)) walk(el.elements);
  });
  walk(root.getType() === "paneldynamic" ? root.template.elements : root.elements);
  return { ok: true, elements: elements };
}

export function updateElements(creator: SurveyCreatorModel, args: any, options: IAISurveyWriteOptions): AIToolResult {
  if (!canDo(options.restrictions, "setProperty")) return fail("RESTRICTED", "This change is not allowed: not allowed by the application.");
  const survey = creator.survey;
  // either changes (an address and properties each) or select with properties (the same properties for every element)
  const hasChanges = Array.isArray(args.changes) && args.changes.length > 0;
  const hasSelect = !!args.select && typeof args.select === "object";
  if (hasChanges === hasSelect) {
    return fail("INVALID_ARGS", "Give either changes (an address and properties for each element) or select with properties (the same properties for every selected element).");
  }
  let selected: Array<any>;
  if (hasSelect) {
    const names = !!args.properties && typeof args.properties === "object" ? Object.keys(args.properties) : [];
    if (names.length === 0) return fail("INVALID_ARGS", "select needs properties: the values to set on every selected element.");
    const forbidden = names.filter(n => n === "type" || n === "name" || ["elements", "pages", "templateElements", "questions"].indexOf(n) > -1);
    if (forbidden.length > 0) return fail("INVALID_ARGS", "select does not set " + forbidden.join(", ") + ": give each element its own change.");
    const s = selectElements(survey, args.select);
    if (!s.ok) return fail(s.error, s.message, s.details);
    if (s.elements.length === 0) return fail("NOT_FOUND", "The selection has no elements" + (Array.isArray(args.select.types) && args.select.types.length > 0 ? " of the types " + args.select.types.join(", ") : "") + ".");
    selected = s.elements;
  }
  const locale: string = typeof args.locale === "string" && !!args.locale ? args.locale : "";
  const problems: Array<IAIProblem> = [];
  let restricted = 0;
  // the written properties per object, in the order the objects were first written
  const written: Array<{ obj: any, properties: Array<string> }> = [];
  const markWritten = (obj: any, name: string) => {
    let entry = written.filter(w => w.obj === obj)[0];
    if (!entry) { entry = { obj: obj, properties: [] }; written.push(entry); }
    if (entry.properties.indexOf(name) < 0) entry.properties.push(name);
  };
  // a property that does not apply to the object's current values is written after all the others: they may make it apply
  const hidden: Array<{ obj: any, at: string, name: string, prop: any, value: any }> = [];
  const write = (obj: any, at: string, name: string, prop: any, value: any, lastTry: boolean): void => {
    const state = propertyWriteState(creator, options.restrictions, obj, prop);
    if (state === "restricted") {
      restricted++;
      problems.push({ at: at, property: name, message: "RESTRICTED: this property cannot be changed here." });
      return;
    }
    if (state === "hidden") {
      if (lastTry) problems.push({ at: at, property: name, message: hiddenPropertyMessage(obj, prop) });
      else hidden.push({ obj: obj, at: at, name: name, prop: prop, value: value });
      return;
    }
    if (!!locale) {
      const error = setLocalizedValue(obj, prop, value, locale);
      if (!!error) problems.push({ at: at, property: name, message: error }); else markWritten(obj, prop.name);
      return;
    }
    if (prop.type === "condition" || prop.type === "expression") {
      if (value !== null && typeof value !== "string") { problems.push({ at: at, property: name, message: "An expression must be a string." }); return; }
      if (typeof value === "string" && !!value.trim()) {
        const out = validateExpressionWrite(creator, obj, prop.name, value, options.lintOptions);
        if (!out.result.ok) {
          problems.push({ at: at, property: name, message: "The expression is not valid; nothing was written.", findings: out.result.findings.slice(0, 4) });
          return;
        }
      }
    }
    const dropped = droppedValuesInLogic(survey, obj, prop, value);
    if (dropped.length > 0) {
      problems.push({ at: at, property: name, message: "Not changed: the survey's logic uses the values " + dropped.join(", ") + " of " + (obj.name || name) +
        ", which this list drops. Keep them; to translate the texts, pass locale." });
      return;
    }
    const isObjectArray = Array.isArray(value) && isObjectArrayProperty(obj, prop);
    const previous = isObjectArray ? obj[prop.name].map((o: any) => Object.assign({ type: o.getType() }, o.toJSON())) : undefined;
    const errors = setPropertyValue(obj, prop, value);
    if (errors.length > 0) { problems.push({ at: at, property: name, message: "The value has errors: " + errors.join(" ") }); return; }
    if (isObjectArray) {
      // conditions inside the new objects are checked where they now are; a list with errors is put back
      const sites: Array<any> = [];
      obj[prop.name].forEach((o: any, i: number) => collectExpressionSites(o, sites, prop.name + "[" + i + "]"));
      const lint = lintSites(creator, sites, options.lintOptions);
      if (lint.length > 0) {
        setPropertyValue(obj, prop, previous);
        problems.push({ at: at, property: name, message: "Not changed: the new " + name + " have logic errors.", findings: <any>lint });
        return;
      }
    }
    markWritten(obj, prop.name);
  };
  const changeObject = (obj: any, at: string, props: any, names: Array<string>): void => {
    orderByDependsOn(obj, names).forEach(name => {
      const value = props[name];
      if (name === "type" && obj instanceof Question) {
        if (value === obj.getType()) return;
        problems.push({ at: at, property: name, message: "The type cannot be changed with update_elements; remove the question and add a new one." });
        return;
      }
      if (["elements", "pages", "templateElements", "questions"].indexOf(name) > -1) {
        problems.push({ at: at, property: name, message: "Child elements are not changed with update_elements; use add_elements, remove_elements and move_element." });
        return;
      }
      const prop: any = findPropertyOf(obj, name);
      if (!prop) {
        const similar = similarProperties(obj.getType(), name);
        const nested = nestedPropertyHint(obj.getType(), name);
        problems.push({ at: at, property: name, message: obj.getType() + " has no property " + name + "." + nested + (!!nested ? "" : relatedPropertiesHint(obj.getType(), name)) +
          (similar.length > 0 ? " Similar: " + similar.join(", ") + "." : "") + (!!nested ? "" : schemaHint(obj.getType())) });
        return;
      }
      write(obj, at, name, prop, value, false);
    });
  };
  // the selection: each element gets the properties that apply to it (an html question has isRequired, hidden);
  // one without some of them is skipped for those
  const skipped: Array<string> = [];
  const appliesTo = (obj: any, name: string): boolean => {
    const prop = findPropertyOf(obj, name);
    return !!prop && prop.visible !== false && prop.isVisible("", obj);
  };
  if (hasSelect) {
    const props: any = args.properties;
    const names = Object.keys(props);
    let outside = 0;
    selected.forEach(obj => {
      if (!inScope(options, obj)) { outside++; return; }
      const own = names.filter(n => appliesTo(obj, n));
      if (own.length < names.length) skipped.push(obj.name + " (" + obj.getType() + ")");
      changeObject(obj, JSON.stringify(toAddress(obj)), props, own);
    });
    if (outside > 0) {
      restricted++;
      problems.push({ at: "select", message: "RESTRICTED: " + outside + " selected elements are outside the element this conversation is about." });
    }
    names.filter(n => !selected.some(obj => appliesTo(obj, n))).forEach(n => {
      const similar = selected.some(obj => !!findPropertyOf(obj, n)) ? [] : similarProperties(selected[0].getType(), n);
      problems.push({ at: "select", property: n, message: "The property " + n + " applies to none of the " + selected.length + " selected elements." +
        (similar.length > 0 ? " Similar: " + similar.join(", ") + "." : "") });
    });
  }
  (hasSelect ? [] : args.changes).forEach((change: any) => {
    const r: any = resolveAddress(survey, change.address);
    const at = JSON.stringify(change.address);
    if (!r.ok) { problems.push({ at: at, message: addressFailureMessage(r), findings: r.candidates }); return; }
    const obj: any = r.obj;
    if (!inScope(options, obj)) { restricted++; problems.push({ at: at, message: "RESTRICTED: outside the element this conversation is about." }); return; }
    const props: any = change.properties || {};
    changeObject(obj, at, props, Object.keys(props));
  });
  hidden.forEach(h => write(h.obj, h.at, h.name, h.prop, h.value, true));
  written.forEach(w => options.changes.add({ op: "update", kind: getAIElementKind(w.obj), name: getChangeName(w.obj), address: toAddress(w.obj), properties: w.properties, locale: locale || undefined }));
  if (hasSelect) {
    // a selection can be large: the result counts and samples, within the protocol's size of a tool result
    const data: any = { selected: selected.length, applied: written.length, sample: written.slice(0, 20).map(w => toAddress(w.obj)) };
    if (skipped.length > 0) data.skipped = { count: skipped.length, names: skipped.slice(0, 20) };
    if (problems.length === 0) return { ok: true, data: data };
    return fail(restricted === problems.length ? "RESTRICTED" : "INVALID_VALUE",
      written.length > 0 ? "Some elements were not changed; the others are in the survey." : "Nothing was changed.",
      Object.assign(data, { problems: problems.slice(0, 10), problemCount: problems.length }));
  }
  const applied = written.map(w => ({ address: toAddress(w.obj), properties: w.properties }));
  if (problems.length > 0) {
    return fail(restricted === problems.length ? "RESTRICTED" : "INVALID_VALUE",
      applied.length > 0 ? "Some properties were not changed; the others are in the survey." : "Nothing was changed.", { applied: applied, problems: problems });
  }
  return { ok: true, data: { applied: applied } };
}

// The values of a choice list (choices, rows, columns as {value, text}) that a new list drops while a condition or
// expression of the survey compares the element with them: {pets} contains 'Dog' breaks when Dog becomes Hund, which
// models do when they translate without a locale.
function droppedValuesInLogic(survey: SurveyModel, obj: any, prop: any, value: any): Array<string> {
  if (!Array.isArray(value) || !Array.isArray(obj[prop.name]) || isObjectArrayProperty(obj, prop)) return [];
  const before: Array<string> = obj[prop.name].filter((i: any) => i instanceof ItemValue).map((i: ItemValue) => String(i.value));
  const after: Array<string> = value.map((v: any) => String(v !== null && typeof v === "object" ? v.value : v));
  const dropped = before.filter(v => after.indexOf(v) < 0);
  if (dropped.length === 0 || !obj.name) return [];
  const sites: Array<{ obj: Base, property: string, at: string }> = [];
  collectExpressionSites(survey, sites, "survey");
  survey.pages.forEach((p: any) => collectExpressionSites(p, sites, p.name));
  const texts = sites.map(x => String((<any>x.obj)[x.property] || "")).filter(t => t.indexOf(obj.name) > -1);
  return dropped.filter(v => texts.some(t => t.indexOf("'" + v + "'") > -1 || t.indexOf("\"" + v + "\"") > -1));
}

// the names of the questions and panels inside a new element (the element's own name is checked by createNewElement)
function getNestedNames(el: any): Array<string> {
  const res: Array<string> = [];
  const walk = (list: Array<any>) => (list || []).forEach(e => { res.push(e.name); walk(e.elements); if (!!e.template) walk(e.template.elements); });
  walk(el.elements);
  if (!!el.template) walk(el.template.elements);
  return res;
}

function getChangeName(obj: any): string {
  if (obj instanceof SurveyModel) return obj.title || "survey";
  return obj.name || "";
}

function isInSurvey(survey: SurveyModel, el: any): boolean {
  if (!el || el.isDisposed) return false;
  if (el.isPage) return survey.pages.indexOf(el) > -1;
  return getAllQuestionsDeep(survey).indexOf(el) > -1 || survey.getAllPanels(false, true).indexOf(el) > -1;
}

export function removeElements(creator: SurveyCreatorModel, args: any, options: IAISurveyWriteOptions): AIToolResult {
  if (!canDo(options.restrictions, "removeElement")) return fail("RESTRICTED", "This change is not allowed: not allowed by the application.");
  const survey = creator.survey;
  const removed: Array<any> = [];
  const problems: Array<IAIProblem> = [];
  let restricted = 0;
  (args.addresses || []).forEach((address: AIAddress) => {
    const r: any = resolveAddress(survey, address);
    const at = JSON.stringify(address);
    if (!r.ok) { problems.push({ at: at, message: addressFailureMessage(r), findings: r.candidates }); return; }
    const el: any = r.obj;
    if (!isSurveyElement(el)) { problems.push({ at: at, message: "Only questions, panels and pages can be removed; use update_elements for lists." }); return; }
    if (!inScope(options, el, true)) { restricted++; problems.push({ at: at, message: "RESTRICTED: outside the element this conversation is about." }); return; }
    if (creator.getElementAllowOperations(el).allowDelete === false) { restricted++; problems.push({ at: at, message: "RESTRICTED: this element cannot be removed here." }); return; }
    const kind = getAIElementKind(el);
    const name = el.name;
    creator.deleteElement(el);
    if (isInSurvey(survey, el)) { restricted++; problems.push({ at: at, message: "RESTRICTED: the application kept this element." }); return; }
    removed.push({ name: name, kind: kind });
    options.changes.add({ op: "remove", kind: kind, name: name, address: address });
  });
  if (problems.length > 0) {
    return fail(restricted === problems.length ? "RESTRICTED" : "INVALID_VALUE", removed.length > 0 ? "Some elements were not removed." : "Nothing was removed.", { removed: removed, problems: problems });
  }
  return { ok: true, data: { removed: removed } };
}

export function moveElement(creator: SurveyCreatorModel, args: any, options: IAISurveyWriteOptions): AIToolResult {
  if (!canDo(options.restrictions, "moveElement")) return fail("RESTRICTED", "This change is not allowed: not allowed by the application.");
  const survey = creator.survey;
  const r: any = resolveAddress(survey, args.address);
  if (!r.ok) return fail(r.error, addressFailureMessage(r), { candidates: r.candidates });
  const el: any = r.obj;
  if (!isSurveyElement(el)) return fail("INVALID_ARGS", "Only questions, panels and pages can be moved.");
  if (!inScope(options, el, true)) return outOfScope();
  if (creator.getElementAllowOperations(el).allowDragging === false && !el.isPage) return fail("RESTRICTED", "This change is not allowed: this element cannot be moved here.");
  const parent = resolvePlacement(survey, args);
  if (parent.ok === false) return parent.result;
  if (!inScope(options, parent.container)) return outOfScope();
  if (parent.isSurvey !== !!el.isPage) {
    return fail("INVALID_ARGS", el.isPage ? "A page moves within the survey: use parent {kind: \"survey\"} or a page as after or before." :
      "A question or panel moves into a page, panel or dynamic panel, or next to a question or panel.");
  }
  if (parent.anchor === el) return fail("INVALID_ARGS", "An element cannot be moved next to itself.");
  if (!parent.isSurvey && (parent.container === el || (el.isPanel && typeof el.containsElement === "function" && el.containsElement(parent.container)))) {
    return fail("INVALID_ARGS", "An element cannot be moved into itself.");
  }
  if (parent.isSurvey) {
    const pages = survey.pages;
    const from = pages.indexOf(el);
    if (!!parent.anchor) {
      pages.splice(from, 1);
      pages.splice(pages.indexOf(parent.anchor) + (parent.side === "after" ? 1 : 0), 0, el);
    } else {
      const to = typeof args.index === "number" ? Math.min(args.index, pages.length - 1) : pages.length - 1;
      if (from !== to) { pages.splice(from, 1); pages.splice(to, 0, el); }
    }
  } else {
    survey.startMovingQuestion();
    try {
      const oldParent: any = el.parent;
      if (!!parent.anchor) {
        if (!!oldParent) oldParent.removeElement(el);
        if (parent.side === "after") parent.container.insertElementAfter(el, parent.anchor); else parent.container.insertElementBefore(el, parent.anchor);
      } else {
        let to = typeof args.index === "number" ? args.index : -1;
        if (oldParent === parent.container && to > oldParent.elements.indexOf(el)) to--;
        if (!!oldParent) oldParent.removeElement(el);
        parent.container.addElement(el, to > -1 ? Math.min(to, parent.container.elements.length) : -1);
      }
    } finally {
      survey.stopMovingQuestion();
    }
  }
  options.changes.add({ op: "move", kind: getAIElementKind(el), name: el.name, address: toAddress(el), parent: parent.name });
  return { ok: true, data: { moved: toAddress(el), parent: parent.name, index: parent.isSurvey ? survey.pages.indexOf(el) : parent.container.elements.indexOf(el) } };
}

function isSurveyElement(obj: any): boolean {
  return obj instanceof SurveyElement;
}
