import { Base, DomDocumentHelper, SurveyElement } from "survey-core";
import { ISurveyLintOptions } from "survey-core/linter";
import { SurveyCreatorModel, IExpressionCheckResult, IExpressionSite } from "survey-creator-core";
import { IAIToolExecutor } from "../transport/agent-loop";
import { AIAddress, AIRestrictions, AIToolCall, AIToolResult, AIValidationResult } from "../protocol/types";
import { getAIBundleLimits, getToolSchema, validateBySchema } from "../protocol/tools";
import { resolveAddress, toAddress } from "./addressing";
import { checkWrite } from "./restrictions";
import { validateExpressionWrite } from "./validation";
import { getClassSchema, getExpressionContextFor, getOutline, getPropertySchema, listQuestions, readElement, searchElements, similarTypes } from "./read-tools";
import { addElements, AIChangeLog, moveElement, removeElements, updateElements } from "./survey-tools";
import { AIPropertyProposalStore, executeProposeValue } from "./property-tools";
import { IAIPropertyTarget } from "../kinds/property-kinds";

export interface IAIProposal {
  address: AIAddress;
  property: string;
  value: string;
  validation: AIValidationResult;
  check?: IExpressionCheckResult;
}

// The staged proposals of one request (PROTOCOL sec. 7.2): the survey is never written before Accept; the
// latest staged value is the proposal.
export class AIProposalStore {
  public proposals: Array<IAIProposal> = [];
  public get latest(): IAIProposal { return this.proposals[this.proposals.length - 1]; }
  public stage(p: IAIProposal): void { this.proposals.push(p); }
  public clear(): void { this.proposals = []; }
}

export const aiHighlightCss = "svc-ai-highlight";

// Outlines an element in the designer without selecting it (ask_user option hover, select_element).
export function highlightAIElement(creator: SurveyCreatorModel, obj: Base, on: boolean, scroll: boolean = false): void {
  const doc: any = DomDocumentHelper.getDocument();
  const name: string = !!obj ? (<any>obj).name : "";
  if (!doc || !doc.querySelectorAll || !name) return;
  const nodes: Array<any> = Array.prototype.slice.call(doc.querySelectorAll("[data-sv-drop-target-survey-element]"))
    .filter((n: any) => n.getAttribute("data-sv-drop-target-survey-element") === name);
  nodes.forEach(n => {
    if (on) n.classList.add(aiHighlightCss); else n.classList.remove(aiHighlightCss);
  });
  if (on && scroll && nodes.length > 0 && typeof nodes[0].scrollIntoView === "function") {
    nodes[0].scrollIntoView({ block: "nearest", behavior: "auto" });
  }
}

export interface IAIToolExecutorOptions {
  site: IExpressionSite;
  restrictions: AIRestrictions;
  store: AIProposalStore;
  lintOptions: ISurveyLintOptions;
}

const writeTools = ["set_property"];

function err(error: any, message: string, details?: any): AIToolResult {
  const res: any = { ok: false, error: error, message: message };
  if (details !== undefined) res.details = details;
  return res;
}

function capResult(result: AIToolResult): AIToolResult {
  const max = getAIBundleLimits().caps.toolResultBytes || 16384;
  if (JSON.stringify(result).length <= max) return result;
  if (!result.ok) {
    const r: any = result;
    return { ok: false, error: r.error, message: r.message, details: { truncated: true, text: JSON.stringify(r.details).substring(0, max - 600) } };
  }
  const data: any = result.data;
  if (Array.isArray(data)) {
    const list = data.slice();
    while(list.length > 0 && JSON.stringify(list).length > max - 50) list.pop();
    return { ok: true, data: { items: list, truncated: true } };
  }
  return { ok: true, data: { truncated: true, text: JSON.stringify(data).substring(0, max - 100) } };
}

function resolveFor(creator: SurveyCreatorModel, address: AIAddress): any {
  const r: any = resolveAddress(creator.survey, address);
  if (!r.ok) return err(r.error, r.error === "AMBIGUOUS" ? "The address matches several elements." : "Nothing found at this address.", { candidates: r.candidates });
  return r;
}

function checkArgs(call: AIToolCall): AIToolResult | undefined {
  const schema = getToolSchema(call.name);
  if (!schema || schema.side !== "client") return err("INVALID_ARGS", "Unknown tool " + call.name);
  const errors = validateBySchema(schema.inputSchema, call.args || {});
  if (errors.length > 0) return err("INVALID_ARGS", errors.slice(0, 5).join("; "));
  return undefined;
}

// The read and navigation tools of both contexts; undefined when the call is not one of them.
export function executeAIReadTool(creator: SurveyCreatorModel, call: AIToolCall, restrictions: AIRestrictions, site?: IExpressionSite): AIToolResult {
  const args: any = call.args || {};
  switch(call.name) {
    case "get_outline": {
      const outline = getOutline(creator, args.budget, args.page || undefined);
      return !!outline ? { ok: true, data: outline } : err("NOT_FOUND", "No page " + args.page);
    }
    case "get_element": {
      const r = resolveFor(creator, args.address);
      return r.ok ? { ok: true, data: readElement(r.obj) } : r;
    }
    case "search_elements":
      return { ok: true, data: searchElements(creator, args.query, args.limit || 10) };
    case "list_questions": {
      if (!site) return err("INVALID_ARGS", "list_questions needs an expression target.");
      const r = listQuestions(creator, site, args.filter, args.limit || 50);
      return r.ok ? { ok: true, data: r.data } : err("NOT_FOUND", (<any>r).message);
    }
    case "get_property_schema": {
      if (!args.property) {
        const c = getClassSchema(args.type);
        if (!!c) return { ok: true, data: c };
        const similar = similarTypes(args.type);
        return err("NOT_FOUND", "No element or object type " + args.type + "." + (similar.length > 0 ? " Similar: " + similar.join(", ") + "." : ""));
      }
      const s = getPropertySchema(args.type, args.property);
      return !!s ? { ok: true, data: s } : err("NOT_FOUND", "No property " + args.property + " on " + args.type);
    }
    case "get_expression_context": {
      const r = getExpressionContextFor(creator, args.address, args.property);
      return r.ok ? r : err(r.error, "Nothing found at this address.", { candidates: r.candidates });
    }
    case "select_element": {
      const r = resolveFor(creator, args.address);
      if (!r.ok) return r;
      if (restrictions.allowedOperations.indexOf("select") < 0) return err("RESTRICTED", "This change is not allowed: not allowed by the application.");
      if (r.obj instanceof SurveyElement) {
        creator.selectElement(r.obj, args.property || undefined, !!args.property);
        highlightAIElement(creator, r.obj, true, true);
        setTimeout(() => highlightAIElement(creator, r.obj, false), 1500);
      }
      return { ok: true, data: { selected: toAddress(r.obj) } };
    }
  }
  return undefined;
}

function wrapExecutor(isWrite: (name: string) => boolean, execute: (call: AIToolCall) => Promise<AIToolResult>): IAIToolExecutor {
  return {
    isWrite: isWrite,
    execute: async (call: AIToolCall) => {
      try {
        return capResult(await execute(call));
      } catch(e) {
        return err("INVALID_VALUE", (e && e.message) || String(e));
      }
    },
  };
}

// PROTOCOL sec. 4.4: args -> address -> restrictions -> execute; read tools never mutate the survey.
export function createAIToolExecutor(creator: SurveyCreatorModel, options: IAIToolExecutorOptions): IAIToolExecutor {
  return wrapExecutor((name: string) => writeTools.indexOf(name) > -1, async (call: AIToolCall): Promise<AIToolResult> => {
    const invalid = checkArgs(call);
    if (!!invalid) return invalid;
    const args: any = call.args || {};
    if (call.name === "set_property") {
      const r = resolveFor(creator, args.address);
      if (!r.ok) return r;
      const allowed = checkWrite(creator, options.restrictions, options.site, r.obj, args.property, "setProperty");
      if (allowed !== true) return err("RESTRICTED", "This change is not allowed: " + allowed.reason + ".");
      const out = validateExpressionWrite(creator, r.obj, args.property, args.value, options.lintOptions);
      options.store.stage({ address: toAddress(r.obj), property: args.property, value: args.value, validation: out.result, check: out.check });
      return { ok: true, data: { staged: true, validation: out.result } };
    }
    const res = executeAIReadTool(creator, call, options.restrictions, options.site);
    return res !== undefined ? res : err("INVALID_ARGS", "The tool " + call.name + " is not executed by the client.");
  });
}

export interface IAISurveyToolExecutorOptions {
  restrictions: AIRestrictions;
  changes: AIChangeLog;
  lintOptions: ISurveyLintOptions;
  // called after every write that changed the survey (the chat refreshes the active tab)
  onChanged?: () => void;
  // the element context: writes only inside this element
  scopeElement?: any;
}
const surveyWriteTools = ["add_elements", "update_elements", "remove_elements", "move_element"];

// The survey assistant's executor (apply mode): writes go into the survey at once.
export function createAISurveyToolExecutor(creator: SurveyCreatorModel, options: IAISurveyToolExecutorOptions): IAIToolExecutor {
  return wrapExecutor((name: string) => surveyWriteTools.indexOf(name) > -1, async (call: AIToolCall): Promise<AIToolResult> => {
    const invalid = checkArgs(call);
    if (!!invalid) return invalid;
    const args: any = call.args || {};
    const count = options.changes.changes.length;
    let res: AIToolResult;
    switch(call.name) {
      case "add_elements": res = addElements(creator, args, options); break;
      case "update_elements": res = updateElements(creator, args, options); break;
      case "remove_elements": res = removeElements(creator, args, options); break;
      case "move_element": res = moveElement(creator, args, options); break;
      default: res = executeAIReadTool(creator, call, options.restrictions);
    }
    if (options.changes.changes.length !== count && !!options.onChanged) options.onChanged();
    return res !== undefined ? res : err("INVALID_ARGS", "The tool " + call.name + " is not executed by the client.");
  });
}

// PROTOCOL sec. 7.2 Accept: a target changed since the snapshot is stale; otherwise the entry point's own
// write path runs once (one undo step).
export function acceptProposal(proposal: IAIProposal, writeValue: (v: string) => void, getCurrent: () => string, snapshot: string): "applied" | "stale" | "invalid" {
  if (!proposal || !proposal.validation || !proposal.validation.ok) return "invalid";
  if ((getCurrent() || "") !== (snapshot || "")) return "stale";
  writeValue(proposal.value);
  return "applied";
}

export interface IAIPropertyToolExecutorOptions {
  target: IAIPropertyTarget;
  restrictions: AIRestrictions;
  store: AIPropertyProposalStore;
}
// The property context's executor (propose mode): propose_value is checked by the kind and staged.
export function createAIPropertyToolExecutor(creator: SurveyCreatorModel, options: IAIPropertyToolExecutorOptions): IAIToolExecutor {
  return wrapExecutor((name: string) => name === "propose_value", async (call: AIToolCall): Promise<AIToolResult> => {
    const invalid = checkArgs(call);
    if (!!invalid) return invalid;
    if (call.name === "propose_value") return executeProposeValue(creator, options.target, options.restrictions, options.store, call);
    const res = executeAIReadTool(creator, call, options.restrictions);
    return res !== undefined ? res : err("INVALID_ARGS", "The tool " + call.name + " is not executed by the client.");
  });
}
