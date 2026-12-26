import { Base, Serializer, SurveyElement, SurveyModel } from "survey-core";
import { SurveyCreatorModel, editorLocalization } from "survey-creator-core";
import { fireAIPluginEvent, hasAIPluginEvent } from "../ai-plugin-host";
import { AIAddress, AIElementContext, AIPropertyContext, AIRestrictions, AIToolCall, AIToolResult, AIValidationResult } from "../protocol/types";
import { getAIPropertyKind, IAIKindCheck, IAIPropertyTarget } from "../kinds/property-kinds";
import { getAllQuestionsDeep, toAddress } from "./addressing";
import { buildOutline, estimateTokens } from "./context-builder";
import { jsonWithin } from "./read-tools";
import { isPropertyShownForAI, isPropertyWritableForAI, narrowRestrictions } from "./restrictions";
import { getAIAllowedElementTypes } from "./survey-tools";

// PROTO: the "property" context (one property of a non-expression kind, propose mode) and the "element" context
// (one question, panel or page as a whole, apply mode, writes limited to the element).

const cut = (text: string, max: number): string => !text ? text : text.length <= max ? text : text.substring(0, max - 1) + "...";

function locales(creator: SurveyCreatorModel): AIPropertyContext["locales"] {
  const survey = creator.survey;
  return { creator: editorLocalization.currentLocale || "en", survey: survey.locale || "", editing: survey.locale || "", used: survey.getUsedLocales().slice(0, 20) };
}

export function getAIOwnerElement(obj: any): any {
  for (let el = obj, i = 0; !!el && i < 20; i++) {
    if (el instanceof SurveyElement || el instanceof SurveyModel) return el;
    el = el.colOwner || el.errorOwner || el.locOwner || el.owner || el.parent;
  }
  return undefined;
}

// the questions a text can pipe ({name}) or a logic item can test, nearest first, within a token budget
export function buildAIVariables(creator: SurveyCreatorModel, budgetTokens: number): AIPropertyContext["variables"] {
  const res: AIPropertyContext["variables"] = [];
  let used = 0;
  for (const q of getAllQuestionsDeep(creator.survey)) {
    const item: any = { name: q.name, type: q.getType() };
    if (typeof q.title === "string" && q.title !== q.name) item.title = cut(q.title, 50);
    const choices: Array<any> = (<any>q).choices;
    // a choice is its value, or {value, text} when the text differs (authors name choices by their texts)
    if (Array.isArray(choices) && choices.length > 0) item.choices = choices.slice(0, 15).map((c: any) => c.text !== String(c.value) ? { value: c.value, text: cut(c.text, 30) } : c.value);
    used += estimateTokens(item);
    if (used > budgetTokens) break;
    res.push(item);
  }
  creator.survey.calculatedValues.forEach((c: any) => res.push({ name: c.name, type: "calculatedvalue" }));
  return res;
}

export function getAIPropertyTargetAddress(target: IAIPropertyTarget): AIAddress {
  if (target.kind === "logicItem") {
    const first: any = !!target.logicItem ? target.logicItem.actions.filter(a => !!a.element && !!a.logicType)[0] : undefined;
    if (!first) return { kind: "logicItem", id: "new" };
    const owner = toAddress(first.element);
    return { kind: "logicItem", id: owner.kind + ":" + ((<any>owner).name || (<any>owner).index || "") + "#" + first.logicType.propertyName };
  }
  return toAddress(target.obj);
}

export function buildAIPropertyContext(creator: SurveyCreatorModel, target: IAIPropertyTarget, contextTokens: number): AIPropertyContext {
  const kind = getAIPropertyKind(target.kind, creator, target.context);
  const obj: any = target.obj;
  const prop = Serializer.findProperty(obj.getType(), target.propertyName);
  const owner = getAIOwnerElement(obj);
  const context: AIPropertyContext = {
    kind: "property",
    propertyKind: target.kind,
    creatorTab: creator.activeTab || "designer",
    target: {
      address: getAIPropertyTargetAddress(target),
      type: obj.getType(),
      name: obj.name || "",
      propertyName: target.propertyName,
      propertyType: !!prop ? prop.type : target.kind,
      currentValue: kind.getValue(creator, target),
    },
    locales: locales(creator),
    budget: { contextTokens: contextTokens, used: 0 },
  };
  if (typeof obj.title === "string" && obj.title !== obj.name) context.target.title = cut(obj.title, 80);
  if (target.kind === "text") context.target.locale = creator.survey.locale || "default";
  if (!!kind.getKindInfo) context.kindInfo = kind.getKindInfo(creator, target);
  if (!!owner && !(owner instanceof SurveyModel) && target.kind !== "logicItem") {
    const json: any = Object.assign({ type: owner.getType() }, owner.toJSON());
    if (estimateTokens(json) < contextTokens / 3) context.element = json;
    else context.element = { type: owner.getType(), name: owner.name, truncated: true };
  }
  if (kind.needsVariables) context.variables = buildAIVariables(creator, Math.floor(contextTokens / 3));
  const left = contextTokens - estimateTokens(context);
  if (left > 600) context.outline = buildOutline(creator, Math.min(left - 100, Math.floor(contextTokens / 4)));
  context.budget.used = estimateTokens(context);
  return context;
}

export function derivePropertyRestrictions(creator: SurveyCreatorModel, target: IAIPropertyTarget, context?: AIPropertyContext): AIRestrictions {
  let readOnly = !!creator.readOnly;
  if (target.kind !== "logicItem") {
    const prop = target.kind === "mask" ? "maskType" : target.propertyName;
    readOnly = readOnly || !isPropertyShownForAI(creator, target.obj, prop) || !isPropertyWritableForAI(creator, target.obj, prop);
  }
  const base: AIRestrictions = {
    mode: "propose",
    scope: { kind: "property", address: getAIPropertyTargetAddress(target), property: target.propertyName },
    writableProperties: readOnly ? [] : [target.propertyName],
    allowedOperations: readOnly ? ["select"] : ["setProperty", "select"],
    readOnly: readOnly,
  };
  if (!hasAIPluginEvent(creator, "onRequestRestrictions")) return base;
  const proposed: AIRestrictions = JSON.parse(JSON.stringify(base));
  fireAIPluginEvent(creator, "onRequestRestrictions", { restrictions: proposed, context: context, element: target.obj, propertyName: target.propertyName, contextType: "property", propertyKind: target.kind });
  return narrowRestrictions(base, proposed);
}

export interface IAIPropertyProposal {
  value: any;
  check: IAIKindCheck;
  validation: AIValidationResult;
  summary?: string;
}
export class AIPropertyProposalStore {
  public proposals: Array<IAIPropertyProposal> = [];
  public get latest(): IAIPropertyProposal { return this.proposals[this.proposals.length - 1]; }
  public stage(p: IAIPropertyProposal): void { this.proposals.push(p); }
  public clear(): void { this.proposals = []; }
}

// propose_value: the kind's check runs on the value (and on the model's test answers); the latest checked value is
// the proposal. Nothing is written before Accept.
export function executeProposeValue(creator: SurveyCreatorModel, target: IAIPropertyTarget, restrictions: AIRestrictions,
  store: AIPropertyProposalStore, call: AIToolCall): AIToolResult {
  if (restrictions.readOnly || restrictions.allowedOperations.indexOf("setProperty") < 0) {
    return { ok: false, error: "RESTRICTED", message: "This change is not allowed: not allowed by the application." };
  }
  const args: any = call.args || {};
  const kind = getAIPropertyKind(target.kind, creator, target.context);
  const check = kind.check(creator, target, args.value, args.tests || undefined);
  const validation: AIValidationResult = { ok: check.ok, stage: "kind", findings: check.findings, attempt: 0, attemptsLeft: 0 };
  store.stage({ value: check.value, check: check, validation: validation, summary: typeof args.summary === "string" ? args.summary : undefined });
  const data: any = { staged: true, validation: validation };
  if (!!check.samples && check.samples.length > 0) data.tests = check.samples;
  return { ok: true, data: data };
}

// ---------- element context ----------

// The element context: the element's JSON within the budget; the rest of the survey the model reads with the tools
export function buildAIElementContext(creator: SurveyCreatorModel, element: any, contextTokens: number): AIElementContext {
  const survey = creator.survey;
  const fit = jsonWithin(Object.assign({ type: element.getType() }, element.toJSON()), Math.floor(contextTokens * 2 / 3));
  const context: AIElementContext = {
    kind: "element",
    creatorTab: creator.activeTab || "designer",
    element: { address: toAddress(element), type: element.getType(), name: element.name || "", json: fit.json },
    survey: { pageCount: survey.pages.length, questionCount: getAllQuestionsDeep(survey).length },
    questionTypes: getAIAllowedElementTypes(creator),
    locales: locales(creator),
    budget: { contextTokens: contextTokens, used: 0 },
  };
  if (!!fit.omitted) context.element.omitted = fit.omitted;
  if (typeof element.title === "string" && element.title !== element.name) context.element.title = cut(element.title, 80);
  if (typeof survey.title === "string" && !!survey.title) context.survey.title = survey.title;
  context.budget.used = estimateTokens(context);
  return context;
}

export function deriveElementRestrictions(creator: SurveyCreatorModel, element: any, context?: AIElementContext): AIRestrictions {
  const allow = creator.getElementAllowOperations(element);
  const readOnly = !!creator.readOnly || allow.allowEdit === false;
  const ops: Array<any> = ["setProperty", "select"];
  if (element.isPanel || element.isPage || element.getType() === "paneldynamic") ops.push("addElement", "removeElement", "moveElement");
  const base: AIRestrictions = {
    mode: "apply",
    scope: { kind: "element", address: toAddress(element) },
    writableProperties: readOnly ? [] : ["*"],
    allowedOperations: readOnly ? ["select"] : ops,
    readOnly: readOnly,
  };
  (<any>base).allowedElementTypes = !!context ? context.questionTypes.slice() : getAIAllowedElementTypes(creator);
  if (!hasAIPluginEvent(creator, "onRequestRestrictions")) return base;
  const proposed: AIRestrictions = JSON.parse(JSON.stringify(base));
  fireAIPluginEvent(creator, "onRequestRestrictions", { restrictions: proposed, context: context, element: element, propertyName: undefined, contextType: "element" });
  const res: any = narrowRestrictions(base, proposed);
  res.allowedElementTypes = (<any>base).allowedElementTypes;
  return res;
}

export { isInAIElementScope, isElementInsideScope, isAIElementTarget } from "./scope";
