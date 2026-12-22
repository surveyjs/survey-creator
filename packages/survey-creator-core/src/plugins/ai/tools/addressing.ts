import {
  Base, CalculatedValue, ItemValue, MatrixDropdownColumn, PageModel, PanelModel, Question, SurveyModel, SurveyTrigger, SurveyValidator,
} from "survey-core";
import { AIAddress } from "../protocol/types";

export type AIResolveResult =
  | { ok: true, obj: Base }
  | { ok: false, error: "NOT_FOUND" | "AMBIGUOUS", candidates: Array<AIAddress> }
  | { ok: false, error: "INVALID_ARGS", message: string, candidates: Array<AIAddress> };

const lower = (s: any): string => String(s === undefined || s === null ? "" : s).toLowerCase();

// The fields of each address kind. The tool schemas list the fields of every kind in one object, so a model can mix
// them: {kind: "page", name: "about", question: "hasKids"} is an error, it must not resolve to the page.
const addressFields: { [kind: string]: Array<string> } = {
  survey: [], page: ["name"], element: ["name"], templateElement: ["container", "name"], column: ["matrix", "name"],
  calculatedValue: ["name"], choice: ["question", "value", "list"], validator: ["owner", "index", "type"],
  trigger: ["index", "type", "expressionHash"],
};
function addressFieldsProblem(a: any): string {
  const fields = addressFields[a.kind];
  if (!fields) return "";
  const extra = Object.keys(a).filter(k => k !== "kind" && fields.indexOf(k) < 0 && a[k] !== undefined);
  if (extra.length === 0) return "";
  return "An address of kind " + a.kind + " takes " + (fields.length > 0 ? "{" + fields.join(", ") + "}" : "no other fields") +
    "; this one also has " + extra.join(", ") + ". Use the kind of the object you mean: element {name}, templateElement {container, name}, " +
    "column {matrix, name}, page {name}, choice {question, value, list?}.";
}
// The message of a failed resolveAddress, for the tool results
export function addressFailureMessage(r: any): string {
  if (!!r && typeof r.message === "string" && !!r.message) return r.message;
  return !!r && r.error === "AMBIGUOUS" ? "The address matches several elements." : "Nothing found at this address.";
}

// A short, synchronous, stable hash of a trigger's expression: FNV-1a 32-bit as 8 hex characters.
// (PROTOCOL sec. 5 names SHA-1; it is async in browsers, and the guard only needs to notice a reorder.)
export function hashExpression(text: string): string {
  let h = 0x811c9dc5;
  const s = text || "";
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return ("00000000" + h.toString(16)).slice(-8);
}

// Every question of the survey, including the questions of dynamic panel templates and nested panels.
export function getAllQuestionsDeep(survey: SurveyModel): Array<Question> {
  const res: Array<Question> = [];
  // getAllQuestions(includeNested) may already list a template's questions: each question once
  const add = (q: Question) => {
    if (res.indexOf(q) > -1) return;
    res.push(q);
    if (q.getType() === "paneldynamic" && !!(<any>q).template) {
      (<any>q).template.questions.forEach((tq: Question) => add(tq));
    }
  };
  survey.getAllQuestions(false, true).forEach((q: Question) => add(q));
  return res;
}

function nameCandidates(names: Array<{ name: string, address: AIAddress }>, wanted: string): Array<AIAddress> {
  const w = lower(wanted);
  const scored = names.map(n => {
    const nm = lower(n.name);
    let score = 0;
    if (nm === w) score = 100;
    else if (nm.indexOf(w) > -1 || w.indexOf(nm) > -1) score = 50;
    else {
      let p = 0;
      while(p < nm.length && p < w.length && nm[p] === w[p]) p++;
      score = p;
    }
    return { score: score, address: n.address };
  }).filter(s => s.score > 0);
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, 5).map(s => s.address);
}

function elementCandidates(survey: SurveyModel, name: string): Array<AIAddress> {
  const list = getAllQuestionsDeep(survey).map(q => ({ name: q.name, address: toAddress(q) }));
  survey.getAllPanels(false, true).forEach((p: any) => list.push({ name: p.name, address: toAddress(p) }));
  return nameCandidates(list, name);
}

function notFound(candidates: Array<AIAddress> = []): AIResolveResult {
  return { ok: false, error: "NOT_FOUND", candidates: candidates };
}

// A page as a request names it: its name, its title or its number from 1 ("4" - "the fourth page"), in that order.
// The page address ({kind: "page", name}) stays by name; get_outline and the selection of update_elements take this.
export function resolvePage(survey: SurveyModel, ref: any): { ok: true, page: PageModel, number: number } | { ok: false, message: string, pages: Array<string> } {
  const pages = survey.pages;
  const wanted = lower(ref).trim();
  const titleOf = (p: PageModel): string => typeof p.title === "string" && p.title !== p.name ? p.title : "";
  let page = pages.filter(p => lower(p.name) === wanted)[0] || pages.filter(p => !!titleOf(p) && lower(titleOf(p)) === wanted)[0];
  if (!page && /^\d+$/.test(wanted)) page = pages[parseInt(wanted, 10) - 1];
  if (!!page) return { ok: true, page: page, number: pages.indexOf(page) + 1 };
  return {
    ok: false, message: "No page " + JSON.stringify(ref) + ": give its name, its title or its number (1-" + pages.length + ").",
    pages: pages.slice(0, 30).map((p, i) => (i + 1) + ". " + p.name + (!!titleOf(p) ? " - " + titleOf(p).substring(0, 40) : "")),
  };
}

export function resolveAddress(survey: SurveyModel, address: AIAddress): AIResolveResult {
  if (!address || typeof address !== "object") return notFound();
  const a: any = address;
  const fieldsProblem = addressFieldsProblem(a);
  if (!!fieldsProblem) return { ok: false, error: "INVALID_ARGS", message: fieldsProblem, candidates: [] };
  switch(address.kind) {
    case "survey": return { ok: true, obj: survey };
    case "page": {
      const page = survey.pages.filter(p => lower(p.name) === lower(a.name))[0];
      return !!page ? { ok: true, obj: page } : notFound(nameCandidates(survey.pages.map(p => ({ name: p.name, address: toAddress(p) })), a.name));
    }
    case "element": {
      const matches: Array<Base> = [];
      getAllQuestionsDeep(survey).forEach(q => { if (lower(q.name) === lower(a.name)) matches.push(q); });
      survey.getAllPanels(false, true).forEach((p: any) => { if (lower(p.name) === lower(a.name)) matches.push(p); });
      if (matches.length === 1) return { ok: true, obj: matches[0] };
      // a survey-level element wins over a dynamic panel template's question of the same name
      const top = matches.filter((m: any) => !m.parentQuestion);
      if (top.length === 1) return { ok: true, obj: top[0] };
      if (matches.length > 1) return { ok: false, error: "AMBIGUOUS", candidates: matches.slice(0, 5).map(m => toAddress(m)) };
      return notFound(elementCandidates(survey, a.name));
    }
    case "templateElement": {
      const container: any = survey.getQuestionByName(a.container, true);
      if (!container || container.getType() !== "paneldynamic") return notFound(elementCandidates(survey, a.container));
      const el = container.template.elements.concat(container.template.questions)
        .filter((e: any) => lower(e.name) === lower(a.name))[0];
      return !!el ? { ok: true, obj: el } : notFound(container.template.questions.map((q: Question) => toAddress(q)).slice(0, 5));
    }
    case "column": {
      const matrix: any = survey.getQuestionByName(a.matrix, true);
      if (!matrix || !Array.isArray(matrix.columns) || typeof matrix.getColumnByName !== "function") return notFound(elementCandidates(survey, a.matrix));
      const col = matrix.columns.filter((c: MatrixDropdownColumn) => lower(c.name) === lower(a.name))[0];
      return !!col ? { ok: true, obj: col } : notFound(matrix.columns.slice(0, 5).map((c: MatrixDropdownColumn) => toAddress(c)));
    }
    case "calculatedValue": {
      const cv = survey.calculatedValues.filter(c => lower(c.name) === lower(a.name))[0];
      return !!cv ? { ok: true, obj: cv } : notFound(survey.calculatedValues.slice(0, 5).map(c => toAddress(c)));
    }
    case "choice": {
      const q: any = survey.getQuestionByName(a.question, true);
      const list: Array<ItemValue> = !!q ? q[a.list || "choices"] : undefined;
      if (!Array.isArray(list)) return notFound(elementCandidates(survey, a.question));
      const item = list.filter(i => lower(i.value) === lower(a.value))[0];
      return !!item ? { ok: true, obj: item } : notFound(list.slice(0, 5).map(i => toAddress(i)));
    }
    case "validator": {
      const owner = resolveAddress(survey, a.owner);
      if (!owner.ok) return owner;
      const validators: Array<SurveyValidator> = (<any>owner.obj).validators || [];
      const v = validators[a.index];
      if (!!v && v.getType() === a.type) return { ok: true, obj: v };
      return notFound(validators.slice(0, 5).map(val => toAddress(val)));
    }
    case "trigger": {
      const t = survey.triggers[a.index];
      if (!!t && t.getType() === a.type && hashExpression(t.expression) === a.expressionHash) return { ok: true, obj: t };
      return notFound(survey.triggers.slice(0, 5).map(tr => toAddress(tr)));
    }
    default:
      // logicItem and translation: parsed, not resolved in PROTO
      return notFound();
  }
}

export function toAddress(obj: any): AIAddress {
  if (!obj) return { kind: "survey" };
  if (obj instanceof SurveyModel || obj.isSurvey) return { kind: "survey" };
  if (obj instanceof PageModel || obj.isPage) return { kind: "page", name: obj.name };
  if (obj instanceof MatrixDropdownColumn) return { kind: "column", matrix: obj.colOwner ? (<any>obj.colOwner).name : "", name: obj.name };
  if (obj instanceof CalculatedValue) return { kind: "calculatedValue", name: obj.name };
  if (obj instanceof ItemValue) {
    const owner: any = obj.locOwner;
    const list: any = obj.ownerPropertyName === "rows" || obj.ownerPropertyName === "columns" ? obj.ownerPropertyName : undefined;
    const res: any = { kind: "choice", question: !!owner ? owner.name : "", value: obj.value };
    if (!!list) res.list = list;
    return res;
  }
  if (obj instanceof SurveyValidator) {
    const owner: any = (<any>obj).errorOwner || (<any>obj).owner;
    const ownerAddress = toAddress(owner);
    const index = !!owner && Array.isArray(owner.validators) ? owner.validators.indexOf(obj) : 0;
    return { kind: "validator", owner: ownerAddress, index: index, type: obj.getType() };
  }
  if (obj instanceof SurveyTrigger) {
    const survey: any = (<any>obj).owner && (<any>obj).owner.getSurvey ? (<any>obj).owner.getSurvey() : (<any>obj).owner;
    const index = !!survey && Array.isArray(survey.triggers) ? survey.triggers.indexOf(obj) : 0;
    return { kind: "trigger", index: index, type: obj.getType(), expressionHash: hashExpression(obj.expression) };
  }
  const parentQuestion: any = obj.parentQuestion;
  if (!!parentQuestion && parentQuestion.getType() === "paneldynamic" && (obj instanceof Question || obj instanceof PanelModel)) {
    return { kind: "templateElement", container: parentQuestion.name, name: obj.name };
  }
  return { kind: "element", name: obj.name };
}

export function addressToText(address: AIAddress): string {
  const a: any = address || {};
  switch(a.kind) {
    case "templateElement": return a.container + "." + a.name;
    case "column": return a.matrix + "." + a.name;
    case "choice": return a.question + "[" + a.value + "]";
    case "survey": return "survey";
    default: return a.name || a.kind;
  }
}
