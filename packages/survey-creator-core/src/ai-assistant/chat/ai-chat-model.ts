import { Base, IDialogOptions, ItemValue, MatrixDropdownColumn, PageModel, Question, SurveyModel, property, settings as surveySettings } from "survey-core";
import { SurveyCreatorModel } from "../../creator-base";
import { editorLocalization, getLocString } from "../../editorLocalization";
import { getExpressionLintOptions, IExpressionCheckResult } from "../../expression-assistant/expression-check";
import { AIAddress, AIContextType, AIErrorBody, AIStepRequest, AIToolCall, AIUserMessage, AIValidationResult } from "../protocol/types";
import { getAIBundleVersion } from "../protocol/tools";
import { AIAgentLoop, AIConversation, AIRequestOutcome, IAIToolExecutor } from "../transport/agent-loop";
import { AIStepClient } from "../transport/step-client";
import { resolveAddress } from "../tools/addressing";
import { buildAIExpressionContext } from "../tools/context-builder";
import { AIProposalStore, acceptProposal, createAIToolExecutor, highlightAIElement, IAIProposal } from "../tools/executor";
import { deriveRestrictions } from "../tools/restrictions";
import { validateExpressionWrite } from "../tools/validation";
import { AIChangeLog, buildAISurveyContext, deriveSurveyRestrictions, IAIChange } from "../tools/survey-tools";
import { createAISurveyToolExecutor } from "../tools/executor";

import "./ai-chat.scss";

export type AIChatState = "idle" | "sending" | "streaming" | "awaiting_choice" | "proposal" | "stale" | "applied" | "error" | "cancelled";

export interface IAIChatTarget {
  obj: Base;
  propertyName: string;
  // the readable rendering of an expression ("Reads as")
  getDisplayText?: (expression: string) => string;
  // the entry point's own write path: one undo step, validation as for typed input
  writeValue: (value: string) => void;
  focusEditor?: () => void;
}

export interface IAIChatOption { id: string, label: string, address?: AIAddress }
export interface IAIChatFinding { severity: string, text: string, fix?: { title: string, expression: string } }
export interface IAIChatProposal {
  value: string;
  current: string;
  displayText: string;
  findings: Array<IAIChatFinding>;
  blocked: boolean;
  fixedAutomatically: boolean;
  stale: boolean;
  closed: boolean;
  note?: string;
}
// The changes of one survey assistant request (apply mode): already in the survey, one undo step.
export interface IAIChatChangeItem { op: IAIChange["op"], text: string, address: AIAddress }
export interface IAIChatChanges {
  items: Array<IAIChatChangeItem>;
  transaction: any;
  undone: boolean;
  kept: boolean;
  stale: boolean;
}
export interface IAIChatMessage {
  id: number;
  kind: "user" | "reply" | "ask" | "proposal" | "changes" | "error" | "note";
  changes?: IAIChatChanges;
  text?: string;
  replyKind?: string;
  callId?: string;
  options?: Array<IAIChatOption>;
  answered?: boolean;
  proposal?: IAIChatProposal;
  error?: { code: string, canRetry: boolean, canRestart: boolean };
  showApplyBeyond?: boolean;
}

// The engine behind the window; the protocol engine by default, a fake in unit tests.
export interface IAIChatEngine {
  run(input: { conversation: AIConversation, userText: string, answerTo?: AIUserMessage["answerTo"], model: AIChatModel }): Promise<AIRequestOutcome>;
  cancel(): void;
  readonly store: AIProposalStore;
  // the survey assistant's writes of the last request
  readonly changes?: AIChangeLog;
}

function format(name: string, ...args: Array<any>): string {
  const str: any = getLocString(name);
  return args.length > 0 ? str["format"].apply(str, args) : str;
}

function getCreatorVersion(): string {
  const v = `${process.env.VERSION}`;
  if (!!v && v !== "undefined") return v;
  return getAIBundleVersion().split("+")[0];
}

// The protocol engine: the agent loop (transport) and the tool executor over the creator.
export class AIProtocolEngine implements IAIChatEngine {
  public store = new AIProposalStore();
  public changes = new AIChangeLog();
  private loop: AIAgentLoop;
  constructor(private creator: SurveyCreatorModel, private client?: AIStepClient, private executorFactory?: (model: AIChatModel) => IAIToolExecutor) {}
  private createLoop(model: AIChatModel, executor: IAIToolExecutor, contextType: AIContextType): AIAgentLoop {
    const creator = this.creator;
    return new AIAgentLoop({
      serviceUrl: creator.aiServiceUrl,
      client: this.client,
      executor: executor,
      contextType: contextType,
      mode: contextType === "survey" ? "apply" : "propose",
      getFixAttempts: () => creator.aiFixAttempts,
      versions: { creator: getCreatorVersion(), bundle: getAIBundleVersion() },
      onStatus: s => model.setStatus(s.phase),
      getHeaders: (request: AIStepRequest) => {
        if (creator.onAIRequestSending.isEmpty) return {};
        const options = { request: request, headers: <{ [name: string]: string }>{}, cancel: false };
        creator.onAIRequestSending.fire(creator, options);
        return options.cancel ? undefined : options.headers;
      },
    });
  }
  // The survey assistant: apply mode, the request's writes form one undo transaction.
  private async runSurvey(input: { conversation: AIConversation, userText: string, answerTo?: AIUserMessage["answerTo"], model: AIChatModel }): Promise<AIRequestOutcome> {
    const creator = this.creator;
    const model = input.model;
    const lintOptions = getExpressionLintOptions(creator);
    const context = buildAISurveyContext(creator, { contextTokens: creator.aiContextTokens * 2 });
    const restrictions = deriveSurveyRestrictions(creator, context);
    this.store.clear();
    this.changes = new AIChangeLog();
    const executor = !!this.executorFactory ? this.executorFactory(model) :
      createAISurveyToolExecutor(creator, { restrictions: restrictions, changes: this.changes, lintOptions: lintOptions });
    this.loop = this.createLoop(model, executor, "survey");
    creator.startUndoRedoTransaction("AI assistant");
    try {
      return await this.loop.run({
        conversation: input.conversation, userText: input.userText, answerTo: input.answerTo,
        context: context, restrictions: restrictions,
        locale: { ui: editorLocalization.currentLocale || "en", editing: creator.survey.locale || "" },
      });
    } finally {
      creator.stopUndoRedoTransaction();
    }
  }
  public async run(input: { conversation: AIConversation, userText: string, answerTo?: AIUserMessage["answerTo"], model: AIChatModel }): Promise<AIRequestOutcome> {
    if (input.model.contextType === "survey") return this.runSurvey(input);
    const creator = this.creator;
    const model = input.model;
    const site = { obj: model.target.obj, propertyName: model.target.propertyName };
    const lintOptions = getExpressionLintOptions(creator);
    const context = buildAIExpressionContext(creator, site, { contextTokens: creator.aiContextTokens, lintOptions: lintOptions });
    const restrictions = deriveRestrictions(creator, site, context);
    this.store.clear();
    const executor = !!this.executorFactory ? this.executorFactory(model) :
      createAIToolExecutor(creator, { site: site, restrictions: restrictions, store: this.store, lintOptions: lintOptions });
    this.loop = this.createLoop(model, executor, "expression");
    return this.loop.run({
      conversation: input.conversation, userText: input.userText, answerTo: input.answerTo,
      context: context, restrictions: restrictions,
      locale: { ui: editorLocalization.currentLocale || "en", editing: creator.survey.locale || "" },
    });
  }
  public cancel(): void {
    if (!!this.loop)this.loop.cancel();
  }
}

const statusKeys: { [phase: string]: string } = {
  thinking: "aiex.statusThinking", loading_instructions: "aiex.statusLoadingInstructions", validating_output: "aiex.statusThinking",
  reading_survey: "aiex.statusReading", validating: "aiex.statusValidating", retrying: "aiex.statusRetrying", navigating: "aiex.statusNavigating",
  applying: "aiex.statusApplying",
};

// The AI chat window of UX.md (strong context, propose mode). Framework independent: renderers only render it.
export class AIChatModel extends Base {
  @property({ defaultValue: "idle" }) state: AIChatState;
  @property({ defaultValue: "" }) statusText: string;
  @property({ defaultValue: "" }) inputText: string;
  @property({ defaultValue: [] }) messages: Array<IAIChatMessage>;
  @property({ defaultValue: [] }) examples: Array<string>;
  @property({ defaultValue: "" }) placeholder: string;
  @property({ defaultValue: 0 }) rateLimitSeconds: number;
  @property({ defaultValue: "" }) surveyChipText: string;
  public conversation = new AIConversation();
  public lastActivity = Date.now();
  public onClose: () => void;
  private nextId = 1;
  private snapshot: string;
  private lastRequest: { text: string, answerTo?: AIUserMessage["answerTo"] };
  private pendingAsk: IAIChatMessage;
  private engineValue: IAIChatEngine;
  private rateTimer: any;

  // contextType "expression": one property (target); "survey": the whole survey (the toolbar's assistant, no target)
  constructor(public readonly creator: SurveyCreatorModel, public readonly target: IAIChatTarget, engine?: IAIChatEngine,
    public readonly contextType: AIContextType = "expression") {
    super();
    this.engineValue = engine || new AIProtocolEngine(creator);
    if (this.isSurveyContext) {
      this.placeholder = getLocString(this.isExplainOnly ? "aiex.surveyPlaceholderExplainOnly" : "aiex.surveyPlaceholder");
      this.updateSurveyContext();
    } else {
      this.placeholder = getLocString(this.isExplainOnly ? "aiex.inputPlaceholderExplainOnly" : "aiex.inputPlaceholder");
      this.examples = buildAIChatExamples(creator, target.obj, target.propertyName, this.currentValue);
    }
  }
  public getType(): string { return "aichatmodel"; }
  public get isSurveyContext(): boolean { return this.contextType === "survey"; }
  public get engine(): IAIChatEngine { return this.engineValue; }
  public get key(): string { return this.isSurveyContext ? "survey" : getAIChatKey(this.target.obj, this.target.propertyName); }
  public get currentValue(): string {
    if (this.isSurveyContext) return "";
    const v = (<any>this.target.obj)[this.target.propertyName];
    return typeof v === "string" ? v : "";
  }
  public get isExplainOnly(): boolean {
    if (this.isSurveyContext) return !!this.creator.readOnly;
    const site = { obj: this.target.obj, propertyName: this.target.propertyName };
    return deriveRestrictions(this.creator, site).readOnly;
  }
  // the chip and the examples follow the selection and the tab (the survey assistant stays open across tabs)
  public updateSurveyContext(): void {
    if (!this.isSurveyContext || this.isDisposed) return;
    const sel: any = this.creator.selectedElement;
    const survey = this.creator.survey;
    let text = format("aiex.surveyChip", survey.title || survey.name || getLocString("aiex.elementSurvey"));
    if (!!sel && !(sel instanceof SurveyModel)) text += " " + String.fromCharCode(183) + " " + format("aiex.surveyChipSelected", getElementKindText(sel), getElementName(sel));
    this.surveyChipText = text;
    if (!this.hasMessages)this.examples = buildAISurveyExamples(this.creator);
  }
  public get isBusy(): boolean { return this.state === "sending" || this.state === "streaming"; }
  public get canSend(): boolean { return !this.isBusy && !!(this.inputText || "").trim() && this.rateLimitSeconds <= 0; }
  public get chipText(): string {
    if (this.isSurveyContext) return this.surveyChipText;
    return format("aiex.contextChip", getElementKindText(this.target.obj), getElementName(this.target.obj),
      editorLocalization.getPropertyName(this.target.propertyName) || this.target.propertyName);
  }
  public get title(): string { return getLocString("aiex.chatTitle"); }
  public get hasMessages(): boolean { return this.messages.length > 0; }
  public get latestProposal(): IAIChatMessage {
    for (let i = this.messages.length - 1; i >= 0; i--) {
      if (this.messages[i].kind === "proposal") return this.messages[i];
    }
    return undefined;
  }
  public getText(name: string): string { return getLocString("aiex." + name); }

  public setStatus(phase: string): void {
    if (this.state === "sending")this.state = "streaming";
    this.statusText = getLocString(statusKeys[phase] || "aiex.statusThinking");
  }

  private addMessage(msg: Partial<IAIChatMessage>): IAIChatMessage {
    const res = <IAIChatMessage>Object.assign({ id: this.nextId++ }, msg);
    this.messages = [].concat(this.messages, [res]);
    return res;
  }
  private updateMessage(msg: IAIChatMessage, changes: Partial<IAIChatMessage>): void {
    const updated = Object.assign({}, msg, changes);
    this.messages = this.messages.map(m => m.id === msg.id ? updated : m);
  }
  private closeOpenProposals(): void {
    this.messages = this.messages.map(m => m.kind === "proposal" && !m.proposal.closed ? Object.assign({}, m, { proposal: Object.assign({}, m.proposal, { closed: true }) }) : m);
  }

  public sendExample(text: string): void {
    this.send(text);
  }
  public send(text?: string): void {
    if (this.isBusy || this.rateLimitSeconds > 0) return;
    const userText = ((text === undefined ? this.inputText : text) || "").trim();
    if (!userText) return;
    let answerTo: AIUserMessage["answerTo"] = undefined;
    if (!!this.pendingAsk) {
      answerTo = { toolCallId: this.pendingAsk.callId };
      this.updateMessage(this.pendingAsk, { answered: true });
      this.pendingAsk = undefined;
    }
    this.addMessage({ kind: "user", text: userText });
    this.inputText = "";
    this.runRequest(userText, answerTo);
  }
  public chooseOption(msg: IAIChatMessage, option: IAIChatOption): void {
    if (this.isBusy || !msg || msg.answered) return;
    this.highlightOption(option, false);
    this.updateMessage(msg, { answered: true });
    this.pendingAsk = undefined;
    this.addMessage({ kind: "user", text: option.label });
    this.runRequest(option.label, { toolCallId: msg.callId, optionId: option.id });
  }
  public highlightOption(option: IAIChatOption, on: boolean): void {
    if (!option || !option.address) return;
    const r = resolveAddress(this.creator.survey, option.address);
    if (r.ok) highlightAIElement(this.creator, r.obj, on, on);
  }
  private async runRequest(text: string, answerTo?: AIUserMessage["answerTo"]): Promise<void> {
    this.lastActivity = Date.now();
    this.lastRequest = { text: text, answerTo: answerTo };
    this.closeOpenProposals();
    this.snapshot = this.currentValue;
    this.state = "sending";
    this.statusText = getLocString("aiex.statusThinking");
    let outcome: AIRequestOutcome;
    try {
      outcome = await this.engine.run({ conversation: this.conversation, userText: text, answerTo: answerTo, model: this });
    } catch(e) {
      outcome = { kind: "error", error: { code: "INTERNAL", message: (e && e.message) || String(e) } };
    }
    if (this.isDisposed) return;
    this.lastActivity = Date.now();
    if (this.isSurveyContext)this.addChangesCard(outcome);
    this.handleOutcome(outcome);
  }
  // apply mode: the request's changes are in the survey; the card lists them and offers Undo (one undo step)
  private addChangesCard(outcome: AIRequestOutcome): void {
    const log = this.engine.changes;
    if (!log || log.isEmpty) return;
    const mgr: any = this.creator.undoRedoManager;
    const changes: IAIChatChanges = {
      items: describeAIChanges(log.changes), transaction: !!mgr ? mgr.peekTransaction(true) : undefined, undone: false, kept: false, stale: false,
    };
    const reply: any = outcome.kind === "reply" ? outcome.call.args || {} : undefined;
    this.closeOpenChanges();
    this.addMessage({ kind: "changes", changes: changes, text: !!reply ? String(reply.text || "") : undefined });
    this.refreshActiveTab();
    this.updateSurveyContext();
    if (outcome.kind === "reply") (<any>outcome).shownInChanges = true;
  }
  private closeOpenChanges(): void {
    this.messages = this.messages.map(m => m.kind === "changes" && !m.changes.undone && !m.changes.kept && !m.changes.stale ?
      Object.assign({}, m, { changes: Object.assign({}, m.changes, { kept: true }) }) : m);
  }
  // the logic, translation and preview tabs build their own view of the survey: rebuild it after a change
  public refreshActiveTab(): void {
    const tab = this.creator.activeTab;
    if (!tab || tab === "designer") return;
    const plugin: any = this.creator.getPlugin(tab);
    if (!!plugin && typeof plugin.update === "function") {
      try { plugin.update(); } catch{ /* a tab that cannot rebuild keeps its view */ }
    }
  }
  public undoChanges(msg: IAIChatMessage): boolean {
    if (!msg || !msg.changes || msg.changes.undone || msg.changes.kept || this.isBusy) return false;
    const mgr: any = this.creator.undoRedoManager;
    if (!mgr || !msg.changes.transaction || mgr.peekTransaction(true) !== msg.changes.transaction) {
      this.updateMessage(msg, { changes: Object.assign({}, msg.changes, { stale: true }) });
      return false;
    }
    this.creator.undo();
    this.updateMessage(msg, { changes: Object.assign({}, msg.changes, { undone: true }) });
    this.refreshActiveTab();
    this.updateSurveyContext();
    return true;
  }
  public keepChanges(msg: IAIChatMessage): void {
    if (!msg || !msg.changes || msg.changes.undone) return;
    this.updateMessage(msg, { changes: Object.assign({}, msg.changes, { kept: true }) });
  }
  public selectChange(item: IAIChatChangeItem): void {
    if (!item || item.op === "remove") return;
    const r = resolveAddress(this.creator.survey, item.address);
    if (r.ok && this.creator.activeTab === "designer")this.creator.selectElement(r.obj);
  }
  public highlightChange(item: IAIChatChangeItem, on: boolean): void {
    if (!item || item.op === "remove") return;
    const r = resolveAddress(this.creator.survey, item.address);
    if (r.ok) highlightAIElement(this.creator, r.obj, on, on);
  }
  private handleOutcome(outcome: AIRequestOutcome): void {
    this.statusText = "";
    switch(outcome.kind) {
      case "ask_user": {
        const args: any = outcome.call.args || {};
        const options: Array<IAIChatOption> = (args.options || []).map((o: any) => ({ id: String(o.id), label: String(o.label), address: o.address || undefined }));
        this.pendingAsk = this.addMessage({ kind: "ask", text: String(args.question || ""), callId: outcome.call.id, options: options });
        this.state = "awaiting_choice";
        return;
      }
      case "reply": {
        const args: any = outcome.call.args || {};
        if ((<any>outcome).shownInChanges) { this.state = "idle"; return; }
        this.addMessage({ kind: "reply", text: String(args.text || ""), replyKind: args.kind, showApplyBeyond: args.kind === "info" && !this.isSurveyContext });
        this.state = "idle";
        return;
      }
      case "proposal":
      case "blocked": {
        const staged = this.engine.store.latest;
        const reply: any = !!outcome.reply ? outcome.reply.args : undefined;
        this.addMessage({ kind: "proposal", proposal: this.createProposal(outcome.value, outcome.validation, staged, outcome.kind === "blocked", !!reply ? String(reply.text || "") : undefined) });
        this.state = "proposal";
        return;
      }
      case "cancelled": {
        // the aborted request's user bubble goes back to the input box (UX.md sec. 2.7)
        const last = this.messages[this.messages.length - 1];
        if (!!last && last.kind === "user") {
          this.messages = this.messages.slice(0, this.messages.length - 1);
          this.inputText = last.text;
        }
        this.state = "cancelled";
        this.statusText = getLocString("aiex.statusStopped");
        this.state = "idle";
        return;
      }
      case "error":
        this.showError(outcome.error);
        return;
    }
  }
  private createProposal(value: string, validation: AIValidationResult, staged: IAIProposal, blocked: boolean, note?: string): IAIChatProposal {
    const check: IExpressionCheckResult = !!staged ? staged.check : undefined;
    const findings: Array<IAIChatFinding> = !!check ? check.findings.map(f => ({ severity: f.severity, text: f.text, fix: f.fix })) :
      (validation.findings || []).map(f => ({ severity: f.severity, text: f.message }));
    if (!!check && !check.isComplete) findings.push({ severity: "error", text: getLocString("aiex.notChecked") });
    return {
      value: value, current: this.snapshot || "", displayText: this.getDisplayText(value), findings: findings,
      blocked: blocked || !validation.ok, fixedAutomatically: validation.attempt > 1, stale: false, closed: false, note: note || undefined,
    };
  }
  private getDisplayText(expression: string): string {
    if (!expression || !this.target.getDisplayText) return "";
    try {
      const text = this.target.getDisplayText(expression) || "";
      return text !== expression ? text : "";
    } catch{
      return "";
    }
  }
  private showError(error: AIErrorBody): void {
    const code = error.code;
    let key = "aiex.errorGeneric";
    let canRetry = false;
    let canRestart = false;
    if (code === "LLM_UNAVAILABLE" || code === "TIMEOUT") { key = "aiex.errorUnavailable"; canRetry = true; } else if (code === "AUTH_FAILED") key = "aiex.errorAuth";
    else if (code === "RATE_LIMITED") { key = "aiex.errorRateLimit"; canRetry = true; } else if (["VERSION_MISMATCH", "PROTOCOL_UNSUPPORTED", "BUNDLE_UNAVAILABLE", "CONTEXT_TYPE_UNSUPPORTED"].indexOf(code) > -1) key = "aiex.errorSetup";
    else if (code === "STEP_LIMIT") { key = "aiex.errorTooLong"; canRetry = true; } else canRestart = true;
    const text = code === "RATE_LIMITED" ? format(key, error.retryAfterSec || 10) : getLocString(key);
    this.addMessage({ kind: "error", text: text, error: { code: code, canRetry: canRetry, canRestart: canRestart } });
    if (code === "HISTORY_TAMPERED")this.conversation = new AIConversation();
    if (code === "RATE_LIMITED")this.startRateLimit(error.retryAfterSec || 10);
    this.state = "error";
  }
  private startRateLimit(seconds: number): void {
    this.rateLimitSeconds = seconds;
    if (!!this.rateTimer) clearInterval(this.rateTimer);
    this.rateTimer = setInterval(() => {
      this.rateLimitSeconds = Math.max(0, this.rateLimitSeconds - 1);
      if (this.rateLimitSeconds <= 0) { clearInterval(this.rateTimer); this.rateTimer = undefined; }
    }, 1000);
  }

  public stop(): void {
    if (!this.isBusy) return;
    this.engine.cancel();
  }
  public accept(): boolean {
    const msg = this.latestProposal;
    if (!msg || msg.proposal.closed || msg.proposal.blocked) return false;
    const staged: IAIProposal = { address: undefined, property: this.target.propertyName, value: msg.proposal.value, validation: <any>{ ok: true } };
    const res = acceptProposal(staged, v => this.target.writeValue(v), () => this.currentValue, this.snapshot);
    if (res === "stale") {
      this.updateMessage(msg, { proposal: Object.assign({}, msg.proposal, { stale: true }) });
      this.state = "stale";
      return false;
    }
    if (res !== "applied") return false;
    this.updateMessage(msg, { proposal: Object.assign({}, msg.proposal, { closed: true }) });
    this.state = "applied";
    this.endConversation();
    this.close();
    if (!!this.target.focusEditor)this.target.focusEditor();
    return true;
  }
  public reviewAgain(): void {
    if (!this.lastRequest) return;
    this.closeOpenProposals();
    this.addMessage({ kind: "user", text: this.lastRequest.text });
    this.runRequest(this.lastRequest.text);
  }
  public reject(): void {
    const msg = this.latestProposal;
    if (!!msg && !msg.proposal.closed)this.updateMessage(msg, { proposal: Object.assign({}, msg.proposal, { closed: true }) });
    this.state = "idle";
  }
  // a one-click fix of the check: applied in the window and checked again, no request
  public applyFix(fix: { title: string, expression: string }): void {
    const msg = this.latestProposal;
    if (!msg || !fix) return;
    const out = validateExpressionWrite(this.creator, this.target.obj, this.target.propertyName, fix.expression, getExpressionLintOptions(this.creator));
    const staged: IAIProposal = { address: undefined, property: this.target.propertyName, value: fix.expression, validation: out.result, check: out.check };
    const proposal = this.createProposal(fix.expression, Object.assign({}, out.result, { attempt: 1 }), staged, false);
    this.updateMessage(msg, { proposal: proposal });
    this.state = "proposal";
  }
  // writes the blocked value into the editor as typed input; the property grid shows its error
  public editInEditor(): void {
    const msg = this.latestProposal;
    if (!msg) return;
    this.target.writeValue(msg.proposal.value);
    this.updateMessage(msg, { proposal: Object.assign({}, msg.proposal, { closed: true }) });
    this.close();
    if (!!this.target.focusEditor)this.target.focusEditor();
  }
  public tryAgain(): void {
    if (!this.lastRequest || this.isBusy || this.rateLimitSeconds > 0) return;
    this.addMessage({ kind: "user", text: this.lastRequest.text });
    this.runRequest(this.lastRequest.text, this.lastRequest.answerTo);
  }
  public newConversation(): void {
    this.stop();
    this.conversation = new AIConversation();
    this.messages = [];
    if (this.isSurveyContext)this.examples = buildAISurveyExamples(this.creator);
    this.pendingAsk = undefined;
    this.lastRequest = undefined;
    this.state = "idle";
    this.statusText = "";
  }
  public endConversation(): void {
    this.conversation = new AIConversation();
    this.ended = true;
  }
  public ended = false;
  public close(): void {
    if (!!this.onClose)this.onClose();
  }
  // Enter sends, Shift+Enter is a newline, Esc stops a running request (a second Esc closes), Up recalls
  public onInputKeyDown(event: { key: string, shiftKey?: boolean, preventDefault: () => void, stopPropagation?: () => void }): void {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      this.send();
      return;
    }
    if (event.key === "Escape" && this.isBusy) {
      event.preventDefault();
      if (!!event.stopPropagation) event.stopPropagation();
      this.stop();
      return;
    }
    if (event.key === "ArrowUp" && !this.inputText && !!this.lastRequest) {
      event.preventDefault();
      this.inputText = this.lastRequest.text;
    }
  }
  private disposeCallbacks: Array<() => void> = [];
  public addDisposeCallback(func: () => void): void { this.disposeCallbacks.push(func); }
  public dispose(): void {
    this.stop();
    if (!!this.rateTimer) clearInterval(this.rateTimer);
    this.disposeCallbacks.forEach(f => f());
    this.disposeCallbacks = [];
    super.dispose();
  }
}

export function getAIChatKey(obj: Base, propertyName: string): string {
  return (<any>obj).id + "#" + (obj.getType ? obj.getType() : "") + "#" + ((<any>obj).name || "") + "#" + propertyName;
}

function getElementKindText(obj: any): string {
  if (obj instanceof SurveyModel) return getLocString("aiex.elementSurvey");
  if (obj instanceof PageModel) return getLocString("aiex.elementPage");
  if (obj instanceof MatrixDropdownColumn) return getLocString("aiex.elementColumn");
  if (obj instanceof ItemValue) return getLocString("aiex.elementChoice");
  if (obj.getType && obj.getType() === "calculatedvalue") return getLocString("aiex.elementCalculatedValue");
  if (obj.isPanel) return getLocString("aiex.elementPanel");
  if (obj instanceof Question) return getLocString("aiex.elementQuestion");
  if (obj.getType && obj.getType().indexOf("validator") > -1) return getLocString("aiex.elementValidator");
  if (obj.getType && obj.getType().indexOf("trigger") > -1) return getLocString("aiex.elementTrigger");
  return obj.getType ? obj.getType() : "";
}
function getElementName(obj: any): string {
  if (obj instanceof SurveyModel) return obj.title || "";
  if (obj instanceof ItemValue) return String(obj.value);
  const owner: any = obj.errorOwner;
  if (!obj.name && !!owner && !!owner.name) return owner.name;
  return obj.name || "";
}

// Example requests of UX.md sec. 6, filled with the names of the questions before the target.
export function buildAIChatExamples(creator: SurveyCreatorModel, obj: Base, propertyName: string, currentValue: string): Array<string> {
  const survey = creator.survey;
  const all: Array<any> = survey.getAllQuestions(false, false);
  const targetQuestion: any = obj instanceof Question ? obj : (<any>obj).colOwner || (<any>obj).errorOwner || (<any>obj).locOwner;
  const index = all.indexOf(targetQuestion);
  const before = (index > 0 ? all.slice(0, index).reverse() : all.filter(q => q !== targetQuestion));
  const q1: any = before.filter(q => q !== targetQuestion)[0];
  const q2: any = before.filter(q => q !== targetQuestion && Array.isArray(q.choices) && q.choices.length > 0)[0];
  const c1 = !!q2 ? q2.choices[0].text : undefined;
  const prop = (propertyName || "").toLowerCase();
  const isSet = !!currentValue;
  const isValidator = !!obj.getType && obj.getType().indexOf("validator") > -1;
  let keys: Array<string>;
  if (isValidator) keys = isSet ? ["exValidatorSet1"] : ["exValidatorEmpty1", "exValidatorEmpty2"];
  else if (prop === "visibleif") keys = isSet ? ["exVisibleIfSet1", "exVisibleIfSet2"] : ["exVisibleIfEmpty1", "exVisibleIfEmpty2", "exVisibleIfEmpty3"];
  else if (prop === "enableif") keys = isSet ? ["exVisibleIfSet1"] : ["exEnableIfEmpty1", "exEnableIfEmpty2"];
  else if (prop === "requiredif") keys = isSet ? ["exRequiredIfSet1"] : ["exRequiredIfEmpty1", "exRequiredIfEmpty2"];
  else if (prop === "defaultvalueexpression") keys = isSet ? ["exDefaultSet1"] : ["exDefaultEmpty1", "exDefaultEmpty2"];
  else if (prop === "expression") keys = isSet ? ["exExpressionSet1"] : ["exExpressionEmpty1", "exExpressionEmpty2"];
  else if (prop.indexOf("visibleif") > 0 || prop.indexOf("enableif") > 0) keys = isSet ? [] : ["exItemEmpty1"];
  else keys = isSet ? [] : ["exVisibleIfEmpty1"];
  const res: Array<string> = [];
  if (isSet) res.push(getLocString("aiex.explainExample"));
  keys.forEach(key => {
    let text = getLocString("aiex." + key);
    if (text.indexOf("{q1}") > -1) { if (!q1) return; text = text.replace(/\{q1\}/g, q1.name); }
    if (text.indexOf("{q2}") > -1) { if (!q2 || !c1) return; text = text.replace(/\{q2\}/g, q2.name).replace(/\{c1\}/g, c1); }
    if (text.indexOf("{q2}") > -1 && !!q1 && text.indexOf("{c1}") < 0) text = text.replace(/\{q2\}/g, q1.name);
    res.push(text);
  });
  return res.slice(0, 4);
}

// The survey assistant's examples: by tab, filled with names from the survey.
export function buildAISurveyExamples(creator: SurveyCreatorModel): Array<string> {
  const survey = creator.survey;
  const questions: Array<any> = survey.getAllQuestions(false, false);
  const sel: any = creator.selectedElement;
  const q1: any = sel instanceof Question ? sel : questions[0];
  const withChoices: any = questions.filter(q => Array.isArray(q.choices) && q.choices.length > 0 && q !== q1)[0];
  const page: any = survey.pages[0];
  const tab = creator.activeTab;
  const keys: Array<string> = tab === "logic" ? ["exSurveyLogic1", "exSurveyLogic2", "exSurveyLogic3"] :
    tab === "translation" ? ["exSurveyTranslation1", "exSurveyTranslation2"] :
      tab === "preview" ? ["exSurveyPreview1", "exSurveyLogic1"] :
        questions.length === 0 ? ["exSurveyEmpty1", "exSurveyEmpty2"] : ["exSurveyDesigner1", "exSurveyDesigner2", "exSurveyDesigner3", "exSurveyDesigner4"];
  const res: Array<string> = [];
  keys.forEach(key => {
    let text = getLocString("aiex." + key);
    if (text.indexOf("{q1}") > -1) { if (!q1) return; text = text.replace(/\{q1\}/g, q1.name); }
    if (text.indexOf("{q2}") > -1) { if (!withChoices) return; text = text.replace(/\{q2\}/g, withChoices.name).replace(/\{c1\}/g, withChoices.choices[0].text); }
    if (text.indexOf("{p1}") > -1) { if (!page) return; text = text.replace(/\{p1\}/g, page.title || page.name); }
    res.push(text);
  });
  return res.slice(0, 4);
}

export function describeAIChanges(changes: Array<IAIChange>): Array<IAIChatChangeItem> {
  const res: Array<IAIChatChangeItem & { key: string, props: Array<string>, locale?: string, kind: string, name: string, parent?: string }> = [];
  changes.forEach(c => {
    const key = c.op + "#" + c.kind + "#" + c.name + "#" + (c.locale || "");
    const same = c.op === "update" ? res.filter(r => r.key === key)[0] : undefined;
    if (!!same) {
      (c.properties || []).forEach(p => { if (same.props.indexOf(p) < 0) same.props.push(p); });
      return;
    }
    res.push({ key: key, op: c.op, text: "", address: c.address, props: (c.properties || []).slice(), locale: c.locale, kind: c.kind, name: c.name, parent: c.parent });
  });
  return res.map(r => {
    const kind = getKindText(r.kind);
    let text: string;
    if (r.op === "add") text = format("aiex.changeAdded", kind, r.name);
    else if (r.op === "remove") text = format("aiex.changeRemoved", kind, r.name);
    else if (r.op === "move") text = format("aiex.changeMoved", kind, r.name, r.parent || "");
    else {
      const props = r.props.map(p => editorLocalization.getPropertyName(p) || p).join(", ");
      text = format(!!r.locale ? "aiex.changeTranslated" : "aiex.changeUpdated", kind, r.name, props, r.locale || "");
    }
    return { op: r.op, text: text, address: r.address };
  });
}
function getKindText(kind: string): string {
  const keys: { [kind: string]: string } = { survey: "elementSurvey", page: "elementPage", panel: "elementPanel", question: "elementQuestion",
    column: "elementColumn", calculatedValue: "elementCalculatedValue" };
  return !!keys[kind] ? getLocString("aiex." + keys[kind]) : kind;
}

// One conversation per creator; reopening the same element + property continues it (UX.md sec. 5).
const sessions: Array<{ creator: SurveyCreatorModel, model: AIChatModel }> = [];
const conversationTimeout = 30 * 60 * 1000;

export function getAIChatSession(creator: SurveyCreatorModel): AIChatModel {
  const s = sessions.filter(x => x.creator === creator)[0];
  return !!s ? s.model : undefined;
}

export function openAIChat(creator: SurveyCreatorModel, target: IAIChatTarget, engine?: IAIChatEngine): AIChatModel {
  let model = getAIChatSession(creator);
  const key = getAIChatKey(target.obj, target.propertyName);
  const expired = !!model && (model.ended || model.isDisposed || Date.now() - model.lastActivity > conversationTimeout);
  if (!!model && (model.key !== key || expired)) {
    model.dispose();
    sessions.splice(sessions.indexOf(sessions.filter(x => x.model === model)[0]), 1);
    model = undefined;
  }
  if (!model) {
    const created = new AIChatModel(creator, target, engine);
    model = created;
    sessions.push({ creator: creator, model: created });
    // a tab switch stops a running request and closes the window; the conversation stays (UX.md sec. 5 rule 6)
    const onTab = () => { created.stop(); created.close(); };
    creator.onActiveTabChanged.add(onTab);
    created.addDisposeCallback(() => creator.onActiveTabChanged.remove(onTab));
  } else {
    // the entry point's callbacks belong to the editor that opened the window now
    Object.assign(model.target, target);
  }
  const opening = { contextType: "expression", target: { element: target.obj, propertyName: target.propertyName },
    examples: model.examples.slice(), placeholder: model.placeholder, allow: true };
  if (!creator.onAIChatOpening.isEmpty) {
    creator.onAIChatOpening.fire(creator, opening);
    if (!opening.allow) return undefined;
    model.examples = (opening.examples || []).slice(0, 6);
    model.placeholder = opening.placeholder || model.placeholder;
  }
  showAIChatPopup(creator, model);
  return model;
}

function showAIChatPopup(creator: SurveyCreatorModel, model: AIChatModel): void {
  if (!surveySettings.showDialog) return;
  const popup: any = surveySettings.showDialog(<IDialogOptions>{
    componentName: "svc-ai-chat",
    data: { model: model },
    onApply: (): boolean => false,
    onCancel: (): void => { model.stop(); },
    onHide: (): void => { model.onClose = undefined; model.stop(); },
    cssClass: "svc-ai-chat-popup svc-creator-popup",
    title: model.title,
    displayMode: creator.isMobileView ? "overlay" : "popup",
    isFocusedContent: true,
    showCloseButton: true,
  }, creator.rootElement);
  if (!!popup && !!popup.footerToolbar) {
    popup.footerToolbar.actions.forEach((a: any) => { a.visible = false; });
  }
  model.onClose = () => {
    const m = !!popup ? popup.model : undefined;
    if (!!m) m.isVisible = false;
  };
}
