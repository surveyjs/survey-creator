import { Base, DomDocumentHelper, SurveyElement } from "survey-core";
import { ISurveyLintOptions } from "survey-core/linter";
import { SurveyCreatorModel } from "../../creator-base";
import { IExpressionCheckResult, IExpressionSite } from "../../expression-assistant/expression-check";
import { IAIToolExecutor } from "../transport/agent-loop";
import { AIAddress, AIRestrictions, AIToolCall, AIToolResult, AIValidationResult } from "../protocol/types";
import { getAIBundleLimits, getToolSchema, validateBySchema } from "../protocol/tools";
import { resolveAddress, toAddress } from "./addressing";
import { checkWrite } from "./restrictions";
import { validateExpressionWrite } from "./validation";
import { getExpressionContextFor, getOutline, getPropertySchema, listQuestions, readElement, searchElements } from "./read-tools";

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
  if (!result.ok || JSON.stringify(result).length <= max) return result;
  const data: any = result.data;
  if (Array.isArray(data)) {
    const list = data.slice();
    while(list.length > 0 && JSON.stringify(list).length > max - 50) list.pop();
    return { ok: true, data: { items: list, truncated: true } };
  }
  return { ok: true, data: { truncated: true, text: JSON.stringify(data).substring(0, max - 100) } };
}

// PROTOCOL sec. 4.4: args -> address -> restrictions -> execute; read tools never mutate the survey.
export function createAIToolExecutor(creator: SurveyCreatorModel, options: IAIToolExecutorOptions): IAIToolExecutor {
  const resolve = (address: AIAddress): any => {
    const r: any = resolveAddress(creator.survey, address);
    if (!r.ok) return err(r.error, r.error === "AMBIGUOUS" ? "The address matches several elements." : "Nothing found at this address.", { candidates: r.candidates });
    return r;
  };
  const execute = async (call: AIToolCall): Promise<AIToolResult> => {
    const schema = getToolSchema(call.name);
    if (!schema || schema.side !== "client") return err("INVALID_ARGS", "Unknown tool " + call.name);
    const args: any = call.args || {};
    const errors = validateBySchema(schema.inputSchema, args);
    if (errors.length > 0) return err("INVALID_ARGS", errors.slice(0, 5).join("; "));
    switch(call.name) {
      case "get_outline": {
        const outline = getOutline(creator, args.budget, args.page || undefined);
        return !!outline ? { ok: true, data: outline } : err("NOT_FOUND", "No page " + args.page);
      }
      case "get_element": {
        const r = resolve(args.address);
        return r.ok ? { ok: true, data: readElement(r.obj) } : r;
      }
      case "search_elements":
        return { ok: true, data: searchElements(creator, args.query, args.limit || 10) };
      case "list_questions": {
        const r = listQuestions(creator, options.site, args.filter, args.limit || 50);
        return r.ok ? { ok: true, data: r.data } : err("NOT_FOUND", (<any>r).message);
      }
      case "get_property_schema": {
        const s = getPropertySchema(args.type, args.property);
        return !!s ? { ok: true, data: s } : err("NOT_FOUND", "No property " + args.property + " on " + args.type);
      }
      case "get_expression_context": {
        const r = getExpressionContextFor(creator, args.address, args.property);
        return r.ok ? r : err(r.error, "Nothing found at this address.", { candidates: r.candidates });
      }
      case "set_property": {
        const r = resolve(args.address);
        if (!r.ok) return r;
        const allowed = checkWrite(creator, options.restrictions, options.site, r.obj, args.property, "setProperty");
        if (allowed !== true) return err("RESTRICTED", "This change is not allowed: " + allowed.reason + ".");
        const out = validateExpressionWrite(creator, r.obj, args.property, args.value, options.lintOptions);
        options.store.stage({ address: toAddress(r.obj), property: args.property, value: args.value, validation: out.result, check: out.check });
        return { ok: true, data: { staged: true, validation: out.result } };
      }
      case "select_element": {
        const r = resolve(args.address);
        if (!r.ok) return r;
        if (options.restrictions.allowedOperations.indexOf("select") < 0) return err("RESTRICTED", "This change is not allowed: not allowed by the application.");
        if (r.obj instanceof SurveyElement) {
          creator.selectElement(r.obj, args.property || undefined, !!args.property);
          highlightAIElement(creator, r.obj, true, true);
          setTimeout(() => highlightAIElement(creator, r.obj, false), 1500);
        }
        return { ok: true, data: { selected: toAddress(r.obj) } };
      }
    }
    return err("INVALID_ARGS", "The tool " + call.name + " is not executed by the client.");
  };
  return {
    isWrite: (name: string) => writeTools.indexOf(name) > -1,
    execute: async (call: AIToolCall) => {
      try {
        return capResult(await execute(call));
      } catch(e) {
        return err("INVALID_VALUE", (e && e.message) || String(e));
      }
    },
  };
}

// PROTOCOL sec. 7.2 Accept: a target changed since the snapshot is stale; otherwise the entry point's own
// write path runs once (one undo step).
export function acceptProposal(proposal: IAIProposal, writeValue: (v: string) => void, getCurrent: () => string, snapshot: string): "applied" | "stale" | "invalid" {
  if (!proposal || !proposal.validation || !proposal.validation.ok) return "invalid";
  if ((getCurrent() || "") !== (snapshot || "")) return "stale";
  writeValue(proposal.value);
  return "applied";
}
