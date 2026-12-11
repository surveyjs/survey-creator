import { Base, FilterAIFeature, ItemValue, MatrixDropdownColumn, PageModel, Question, SurveyModel, property } from "survey-core";
import { AIAgentLoop, AIConversation, buildFilterProtocolContext, FilterAIToolExecutor } from "survey-core/ai";
import type { AIRequestOutcome, IAIStepClient, IAIToolExecutor } from "survey-core/ai";
import { SurveyCreatorModel, editorLocalization, getExpressionLintOptions, IExpressionCheckResult, SurveyLogicItem } from "survey-creator-core";
import { getAIString } from "../ai-strings";
import { aiMaxInstructionsLength, getAIContextText } from "../ai-context-text";
import type { IAIContextDefinition, IAIContextTarget } from "../ai-contexts";
import { fireAIPluginEvent, getAIContextTokens, getAIPlugin } from "../ai-plugin-host";
import { AIAddress, AIContextType, AIErrorBody, AIRestrictions, AIPreviewRow, AIPropertyKind, AISampleResult, AIStepRequest, AIStepUserMessage, AIToolCall, AIValidationResult } from "../protocol/types";
import { resolveAddress } from "../tools/addressing";
import { buildAIExpressionContext } from "../tools/context-builder";
import { AIProposalStore, acceptProposal, createAIToolExecutor, highlightAIElement, IAIProposal } from "../tools/executor";
import { checkWrite, deriveRestrictions } from "../tools/restrictions";
import { validateExpressionWrite } from "../tools/validation";
import { AIChangeLog, buildAISurveyContext, deriveSurveyRestrictions, IAIChange } from "../tools/survey-tools";
import { createAISurveyToolExecutor, createAIPropertyToolExecutor } from "../tools/executor";
import { getAIPropertyKind, getAIPropertyValueKey, IAIPropertyKindHandler, IAIPropertyTarget } from "../kinds/property-kinds";
import { AIPropertyProposalStore, buildAIElementContext, buildAIPropertyContext, deriveElementRestrictions, derivePropertyRestrictions, getAIOwnerElement } from "../tools/property-tools";
import { getAILogicOpenExpression, highlightAIProperties, revealAIChanges, revealAILogicItem, revealAIProperties } from "./ai-reveal";

import "./ai-chat.scss";

export type AIChatState = "idle" | "sending" | "streaming" | "awaiting_choice" | "proposal" | "stale" | "applied" | "error" | "cancelled";

export interface IAIChatTarget {
  obj: Base;
  propertyName: string;
  // the readable rendering of an expression ("Reads as")
  getDisplayText?: (expression: string) => string;
  // the entry point's own write path: one undo step, validation as for typed input (expression context)
  writeValue?: (value: string) => void;
  focusEditor?: () => void;
  // the property context: the kind writes on Accept (one undo transaction)
  kind?: AIPropertyKind;
  logicItem?: SurveyLogicItem;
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
  // the property context: the changed parts of the value and the test answers (validators, mask)
  rows?: Array<AIPreviewRow>;
  samples?: Array<AISampleResult>;
  kind?: AIPropertyKind;
  // Accepted (written); the card offers "Show" to point at the change again
  applied?: boolean;
}
// The changes of one survey assistant request (apply mode): already in the survey, one undo step.
export interface IAIChatChangeItem { op: IAIChange["op"], text: string, address: AIAddress, properties?: Array<string> }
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
  applyBeyondText?: string;
}

// The engine behind the window; the protocol engine by default, a fake in unit tests.
export interface IAIChatEngine {
  run(input: { conversation: AIConversation, userText: string, answerTo?: AIStepUserMessage["answerTo"], model: AIChatModel }): Promise<AIRequestOutcome>;
  cancel(): void;
  readonly store: AIProposalStore;
  // the survey assistant's writes of the last request
  readonly changes?: AIChangeLog;
  // the property context's checked proposals
  readonly propertyStore?: AIPropertyProposalStore;
}

function format(name: string, ...args: Array<any>): string {
  const str: any = getAIString(name);
  return args.length > 0 ? str["format"].apply(str, args) : str;
}

// who asks, for the AI server's logs (never a gate): the creator's version where the build sets it
const aiClientName = "survey-creator";
function getCreatorVersion(): string {
  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  //@ts-ignore
  const v = `${process.env.VERSION}`;
  return !!v && v !== "undefined" ? v : undefined;
}

// The protocol engine: the agent loop (transport) and the tool executor over the creator.
export class AIProtocolEngine implements IAIChatEngine {
  public store = new AIProposalStore();
  public changes = new AIChangeLog();
  public propertyStore = new AIPropertyProposalStore();
  private loop: AIAgentLoop;
  constructor(private creator: SurveyCreatorModel, private stepClient?: IAIStepClient, private executorFactory?: (model: AIChatModel) => IAIToolExecutor) {}
  private createLoop(model: AIChatModel, executor: IAIToolExecutor, contextType: AIContextType): AIAgentLoop {
    const creator = this.creator;
    const plugin = getAIPlugin(creator);
    const isLocal = !this.stepClient && !!plugin && plugin.isLocal;
    const version = getCreatorVersion();
    return new AIAgentLoop({
      // a test's transport, else the plugin's: the AI server of serviceUrl, or the prompts built here and onPrompt
      stepClient: this.stepClient || (!!plugin ? plugin.createStepClient() : undefined),
      executor: executor,
      client: !!version ? { name: aiClientName, version: version } : { name: aiClientName },
      contextType: contextType,
      mode: contextType === "survey" || contextType === "element" ? "apply" : "propose",
      getFixAttempts: () => creator.aiFixAttempts,
      onStatus: s => model.setStatus(s.phase),
      // a prompt built here goes to onPrompt: there is no HTTP request to add headers to
      getHeaders: isLocal ? undefined : (request: AIStepRequest) => {
        const options = { request: request, headers: <{ [name: string]: string }>{}, cancel: false };
        if (!fireAIPluginEvent(creator, "onRequestSending", options)) return {};
        return options.cancel ? undefined : options.headers;
      },
    });
  }
  // The survey assistant: apply mode, the request's writes form one undo transaction.
  private async runSurvey(input: { conversation: AIConversation, userText: string, answerTo?: AIStepUserMessage["answerTo"], model: AIChatModel }): Promise<AIRequestOutcome> {
    const creator = this.creator;
    const model = input.model;
    const lintOptions = getExpressionLintOptions(creator);
    const context = buildAISurveyContext(creator, { contextTokens: getAIContextTokens(creator) * 2 });
    const restrictions = applyAIContextDefinition(deriveSurveyRestrictions(creator, context), <any>context, model);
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
  // The element assistant: apply mode like the survey's, the writes limited to the element.
  private async runElement(input: { conversation: AIConversation, userText: string, answerTo?: AIStepUserMessage["answerTo"], model: AIChatModel }): Promise<AIRequestOutcome> {
    const creator = this.creator;
    const model = input.model;
    const element: any = model.target.obj;
    const context = buildAIElementContext(creator, element, getAIContextTokens(creator) * 2);
    const restrictions = applyAIContextDefinition(deriveElementRestrictions(creator, element, context), <any>context, model);
    this.changes = new AIChangeLog();
    const executor = !!this.executorFactory ? this.executorFactory(model) :
      createAISurveyToolExecutor(creator, { restrictions: restrictions, changes: this.changes, lintOptions: getExpressionLintOptions(creator), scopeElement: element });
    this.loop = this.createLoop(model, executor, "element");
    creator.startUndoRedoTransaction("AI assistant: " + (element.name || element.getType()));
    try {
      return await this.loop.run({
        conversation: input.conversation, userText: input.userText, answerTo: input.answerTo,
        context: <any>context, restrictions: restrictions,
        locale: { ui: editorLocalization.currentLocale || "en", editing: creator.survey.locale || "" },
      });
    } finally {
      creator.stopUndoRedoTransaction();
    }
  }
  // The property assistant: propose mode; the kind checks every propose_value.
  private async runProperty(input: { conversation: AIConversation, userText: string, answerTo?: AIStepUserMessage["answerTo"], model: AIChatModel }): Promise<AIRequestOutcome> {
    const creator = this.creator;
    const model = input.model;
    const target = model.propertyTarget;
    const context = buildAIPropertyContext(creator, target, getAIContextTokens(creator));
    const restrictions = applyAIContextDefinition(derivePropertyRestrictions(creator, target, context), <any>context, model);
    this.propertyStore.clear();
    const executor = !!this.executorFactory ? this.executorFactory(model) :
      createAIPropertyToolExecutor(creator, { target: target, restrictions: restrictions, store: this.propertyStore });
    this.loop = this.createLoop(model, executor, "property");
    return this.loop.run({
      conversation: input.conversation, userText: input.userText, answerTo: input.answerTo,
      context: <any>context, restrictions: restrictions,
      locale: { ui: editorLocalization.currentLocale || "en", editing: creator.survey.locale || "" },
    });
  }
  // The filter assistant (a Filter Control preset's expression): propose mode; survey-core's filter part builds the
  // context from the control's fields and checks every propose_filter, as the control's own AI does.
  private async runFilter(input: { conversation: AIConversation, userText: string, answerTo?: AIStepUserMessage["answerTo"], model: AIChatModel }): Promise<AIRequestOutcome> {
    const creator = this.creator;
    const model = input.model;
    const control: any = (<any>model.target.obj).presetOwner;
    const current = model.currentValue;
    const context: any = buildFilterProtocolContext(control, current);
    // the application narrows a filter conversation as an expression one (onRequestRestrictions, onChatOpening, the
    // definition's operations); the definition's instructions go into the context
    const site = { obj: model.target.obj, propertyName: model.target.propertyName };
    const restrictions = applyAIContextDefinition(deriveRestrictions(creator, site, context), context, model);
    this.store.clear();
    const executor = !!this.executorFactory ? this.executorFactory(model) :
      restrictAIFilterWrites(creator, new FilterAIToolExecutor(new FilterAIFeature(() => control.getFilterFields()), !!current ? "modify" : "generate"), site, restrictions);
    this.loop = this.createLoop(model, executor, "filter");
    return this.loop.run({
      conversation: input.conversation, userText: input.userText, answerTo: input.answerTo, context: context, restrictions: restrictions,
      locale: { ui: editorLocalization.currentLocale || "en", editing: creator.survey.locale || "" },
    });
  }
  public async run(input: { conversation: AIConversation, userText: string, answerTo?: AIStepUserMessage["answerTo"], model: AIChatModel }): Promise<AIRequestOutcome> {
    if (input.model.contextType === "survey") return this.runSurvey(input);
    if (input.model.contextType === "element") return this.runElement(input);
    if (input.model.contextType === "property") return this.runProperty(input);
    if (input.model.contextType === "filter") return this.runFilter(input);
    const creator = this.creator;
    const model = input.model;
    const site = { obj: model.target.obj, propertyName: model.target.propertyName };
    const lintOptions = getExpressionLintOptions(creator);
    const context = buildAIExpressionContext(creator, site, { contextTokens: getAIContextTokens(creator), lintOptions: lintOptions });
    const restrictions = applyAIContextDefinition(deriveRestrictions(creator, site, context), <any>context, model);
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
  // the property context: the value key at request start (a value changed since then makes the proposal stale)
  private valueSnapshot: string;
  private lastRequest: { text: string, answerTo?: AIStepUserMessage["answerTo"] };
  private pendingAsk: IAIChatMessage;
  private engineValue: IAIChatEngine;
  private rateTimer: any;

  // contextType "expression": one property (target); "survey": the whole survey (the toolbar's assistant, no target)
  constructor(public readonly creator: SurveyCreatorModel, public readonly target: IAIChatTarget, engine?: IAIChatEngine,
    public readonly contextType: AIContextType = "expression") {
    super();
    this.engineValue = engine || new AIProtocolEngine(creator);
    if (this.isSurveyContext) {
      this.placeholder = getAIString(this.isExplainOnly ? "aiex.surveyPlaceholderExplainOnly" : "aiex.surveyPlaceholder");
      this.updateSurveyContext();
    } else if (this.isElementContext) {
      this.placeholder = getAIString(this.isExplainOnly ? "aiex.surveyPlaceholderExplainOnly" : "aiex.elementPlaceholder");
      this.examples = buildAIElementExamples(target.obj);
    } else if (this.isPropertyContext) {
      this.placeholder = getAIString(this.isExplainOnly ? "aiex.inputPlaceholderExplainOnly" : "aiex.propertyPlaceholder");
      this.examples = buildAIPropertyExamples(creator, this.propertyTarget);
    } else if (this.isFilterContext) {
      // no examples: the expression examples are built from the survey's questions, not from the filter's fields
      this.placeholder = getAIString(this.isExplainOnly ? "aiex.inputPlaceholderExplainOnly" : "aiex.filterPlaceholder");
    } else {
      this.placeholder = getAIString(this.isExplainOnly ? "aiex.inputPlaceholderExplainOnly" : "aiex.inputPlaceholder");
      this.examples = buildAIChatExamples(creator, target.obj, target.propertyName, this.currentValue);
    }
  }
  public getType(): string { return "aichatmodel"; }
  // the registry's context of this conversation (ai-contexts.ts) and the target it was opened for
  public contextDefinition: IAIContextDefinition;
  public contextTarget: IAIContextTarget;
  public setContextDefinition(def: IAIContextDefinition, target: IAIContextTarget): void {
    this.contextDefinition = def;
    this.contextTarget = target;
    if (!def) return;
    const t = this.getContextTarget();
    if (typeof def.suggestions === "function" && !this.hasMessages) {
      const list = def.suggestions(t);
      if (Array.isArray(list))this.examples = fillAISuggestions(this.creator, list, !!t ? t.element : undefined);
    }
    const placeholder = getAIContextText(def.placeholder, t);
    if (!!placeholder)this.placeholder = placeholder;
  }
  // the target with the current tab
  public getContextTarget(): IAIContextTarget {
    if (!this.contextTarget) return undefined;
    return Object.assign({}, this.contextTarget, { tab: this.creator.activeTab });
  }
  public get isSurveyContext(): boolean { return this.contextType === "survey"; }
  public get isElementContext(): boolean { return this.contextType === "element"; }
  public get isPropertyContext(): boolean { return this.contextType === "property"; }
  // a Filter Control preset's expression: an expression conversation whose variables are the control's fields
  public get isFilterContext(): boolean { return this.contextType === "filter"; }
  // survey and element: the changes go into the survey at once (changes card with Undo)
  public get isApplyMode(): boolean { return this.isSurveyContext || this.isElementContext; }
  public get propertyTarget(): IAIPropertyTarget {
    if (!this.isPropertyContext) return undefined;
    return { obj: this.target.obj, propertyName: this.target.propertyName, kind: this.target.kind, logicItem: this.target.logicItem,
      context: this.contextDefinition };
  }
  // the kind handler of this conversation: its own definition's members first
  public getPropertyKindHandler(): IAIPropertyKindHandler {
    const target = this.propertyTarget;
    return !!target ? getAIPropertyKind(target.kind, this.creator, target.context) : undefined;
  }
  public get engine(): IAIChatEngine { return this.engineValue; }
  public get key(): string { return this.isSurveyContext ? "survey" : getAIChatKey(this.target.obj, this.target.propertyName || this.contextType); }
  public get currentValue(): string {
    if (this.isSurveyContext || this.isElementContext || this.isPropertyContext) return "";
    const v = (<any>this.target.obj)[this.target.propertyName];
    return typeof v === "string" ? v : "";
  }
  public get isExplainOnly(): boolean {
    if (this.isSurveyContext) return !!this.creator.readOnly;
    if (this.isElementContext) return deriveElementRestrictions(this.creator, this.target.obj).readOnly;
    if (this.isPropertyContext) return derivePropertyRestrictions(this.creator, this.propertyTarget).readOnly;
    // an expression or a filter: the restrictions of the property
    const site = { obj: this.target.obj, propertyName: this.target.propertyName };
    return deriveRestrictions(this.creator, site).readOnly;
  }
  // the chip and the examples follow the selection and the tab (the survey assistant stays open across tabs)
  public updateSurveyContext(): void {
    if (!this.isSurveyContext || this.isDisposed) return;
    const sel: any = this.creator.selectedElement;
    const survey = this.creator.survey;
    let text = format("aiex.surveyChip", survey.title || survey.name || getAIString("aiex.elementSurvey"));
    if (!!sel && !(sel instanceof SurveyModel)) text += " " + String.fromCharCode(183) + " " + format("aiex.surveyChipSelected", getElementKindText(sel), getElementName(sel));
    this.surveyChipText = text;
    if (!this.hasMessages) {
      const def = this.contextDefinition;
      this.examples = !!def && typeof def.suggestions === "function" ?
        fillAISuggestions(this.creator, def.suggestions(this.getContextTarget()), undefined) : buildAISurveyExamples(this.creator);
    }
  }
  public get isBusy(): boolean { return this.state === "sending" || this.state === "streaming"; }
  public get canSend(): boolean { return !this.isBusy && !!(this.inputText || "").trim() && this.rateLimitSeconds <= 0; }
  public get chipText(): string {
    if (this.isSurveyContext) return this.surveyChipText;
    if (this.isElementContext) return format("aiex.elementChip", getElementKindText(this.target.obj), getElementName(this.target.obj), getElementKindText(this.target.obj).toLowerCase());
    if (this.isPropertyContext && this.target.kind === "logicItem") {
      const item = this.target.logicItem;
      return format("aiex.logicItemChip", !!item && !!item.expression ? item.expression : getAIString("aiex.logicItemNew"));
    }
    return format("aiex.contextChip", getElementKindText(this.target.obj), getElementName(this.target.obj),
      editorLocalization.getPropertyName(this.target.propertyName) || this.target.propertyName);
  }
  public get title(): string { return getAIString("aiex.chatTitle"); }
  public get hasMessages(): boolean { return this.messages.length > 0; }
  public get latestProposal(): IAIChatMessage {
    for (let i = this.messages.length - 1; i >= 0; i--) {
      if (this.messages[i].kind === "proposal") return this.messages[i];
    }
    return undefined;
  }
  public getText(name: string): string { return getAIString("aiex." + name); }

  public setStatus(phase: string): void {
    if (this.state === "sending")this.state = "streaming";
    this.statusText = getAIString(statusKeys[phase] || "aiex.statusThinking");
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
    let answerTo: AIStepUserMessage["answerTo"] = undefined;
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
  private async runRequest(text: string, answerTo?: AIStepUserMessage["answerTo"]): Promise<void> {
    this.lastActivity = Date.now();
    this.lastRequest = { text: text, answerTo: answerTo };
    this.closeOpenProposals();
    this.snapshot = this.currentValue;
    if (this.isPropertyContext)this.valueSnapshot = getAIPropertyValueKey(this.creator, this.propertyTarget);
    this.state = "sending";
    this.statusText = getAIString("aiex.statusThinking");
    let outcome: AIRequestOutcome;
    try {
      outcome = await this.engine.run({ conversation: this.conversation, userText: text, answerTo: answerTo, model: this });
    } catch(e) {
      outcome = { kind: "error", error: { code: "INTERNAL", message: (e && e.message) || String(e) } };
    }
    if (this.isDisposed) return;
    this.lastActivity = Date.now();
    if (this.isApplyMode)this.addChangesCard(outcome);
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
    revealAIChanges(this.creator, changes.items);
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
      // the Logic tab rebuilds its items: the open item is opened again
      const openExpression = tab === "logic" ? getAILogicOpenExpression(this.creator) : undefined;
      try { plugin.update(); } catch{ /* a tab that cannot rebuild keeps its view */ }
      if (!!openExpression) revealAILogicItem(this.creator, openExpression, false);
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
    revealAIChanges(this.creator, [item]);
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
        const beyond = args.kind === "info" && !this.isApplyMode && this.canApplyBeyond;
        this.addMessage({ kind: "reply", text: String(args.text || ""), replyKind: args.kind, showApplyBeyond: beyond,
          applyBeyondText: beyond ? format("aiex.applyBeyondHint", getElementKindText(this.applyBeyondElement).toLowerCase()) : undefined });
        this.state = "idle";
        return;
      }
      case "proposal":
      case "blocked": {
        if (this.isPropertyContext) {
          this.addMessage({ kind: "proposal", proposal: this.createKindProposal(outcome.kind === "blocked") });
          this.state = "proposal";
          return;
        }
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
        this.statusText = getAIString("aiex.statusStopped");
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
    if (!!check && !check.isComplete) findings.push({ severity: "error", text: getAIString("aiex.notChecked") });
    return {
      value: value, current: this.snapshot || "", displayText: this.getDisplayText(value), findings: findings,
      blocked: blocked || !validation.ok, fixedAutomatically: validation.attempt > 1, stale: false, closed: false, note: note || undefined,
    };
  }
  private createKindProposal(blocked: boolean): IAIChatProposal {
    const staged = !!this.engine.propertyStore ? this.engine.propertyStore.latest : undefined;
    const check = !!staged ? staged.check : undefined;
    const findings: Array<IAIChatFinding> = !!check ? check.findings.map(f => ({ severity: f.severity, text: f.message })) : [];
    return {
      value: !!staged ? <any>staged.value : undefined, current: "", displayText: "", findings: findings,
      blocked: blocked || !staged || !staged.validation.ok, fixedAutomatically: !!staged && staged.validation.attempt > 1, stale: false, closed: false,
      note: !!staged && !!staged.summary ? staged.summary : undefined,
      rows: !!check ? check.rows : [], samples: !!check ? check.samples : undefined, kind: this.target.kind,
    };
  }
  // "Apply beyond this property": the same request in a conversation about the whole element
  public onApplyBeyond: (element: Base, text: string) => void;
  public get applyBeyondElement(): Base {
    if (this.isApplyMode || this.isFilterContext || !this.target) return undefined;
    const owner = this.isPropertyContext && this.target.kind === "logicItem" ? undefined : getAIOwnerElement(this.target.obj);
    return !!owner && !(owner instanceof SurveyModel) ? owner : undefined;
  }
  public get canApplyBeyond(): boolean { return !!this.onApplyBeyond && !!this.applyBeyondElement; }
  public applyBeyond(): void {
    if (!this.canApplyBeyond) return;
    const text = !!this.lastRequest ? this.lastRequest.text : "";
    this.onApplyBeyond(this.applyBeyondElement, text);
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
    else if (code === "RATE_LIMITED") { key = "aiex.errorRateLimit"; canRetry = true; } else if (["PROTOCOL_UNSUPPORTED", "BUNDLE_UNAVAILABLE", "CONTEXT_TYPE_UNSUPPORTED"].indexOf(code) > -1) key = "aiex.errorSetup";
    else if (code === "STEP_LIMIT") { key = "aiex.errorTooLong"; canRetry = true; } else canRestart = true;
    const text = code === "RATE_LIMITED" ? format(key, error.retryAfterSec || 10) : getAIString(key);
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
    if (this.isPropertyContext) return this.acceptKind(msg);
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
    // the panel stays open with the applied card; the next message starts a new protocol conversation
    this.endConversation();
    if (!!this.target.focusEditor)this.target.focusEditor();
    return true;
  }
  private acceptKind(msg: IAIChatMessage): boolean {
    const target = this.propertyTarget;
    if (getAIPropertyValueKey(this.creator, target) !== this.valueSnapshot) {
      this.updateMessage(msg, { proposal: Object.assign({}, msg.proposal, { stale: true }) });
      this.state = "stale";
      return false;
    }
    const kind = getAIPropertyKind(target.kind, this.creator, target.context);
    this.creator.startUndoRedoTransaction("AI: " + target.propertyName);
    try {
      kind.write(this.creator, target, msg.proposal.value);
    } finally {
      this.creator.stopUndoRedoTransaction();
    }
    this.updateMessage(msg, { proposal: Object.assign({}, msg.proposal, { closed: true, applied: true }) });
    this.state = "applied";
    this.endConversation();
    this.appliedValue = msg.proposal.value;
    // the Logic tab rebuilds (the written item is opened below); the property grid follows the object by itself
    if (target.kind !== "logicItem")this.refreshActiveTab();
    else {
      const plugin: any = this.creator.getPlugin("logic");
      if (this.creator.activeTab === "logic" && !!plugin && typeof plugin.update === "function") plugin.update();
    }
    this.revealApplied();
    if (!!this.onAccepted)this.onAccepted();
    return true;
  }
  private appliedValue: any;
  // points at what the accepted proposal changed: the property in the property grid, the item in the Logic tab
  public revealApplied(): void {
    if (!this.isPropertyContext) return;
    const target = this.propertyTarget;
    if (target.kind === "logicItem") {
      revealAILogicItem(this.creator, !!this.appliedValue ? this.appliedValue.expression : "");
      return;
    }
    revealAIProperties(this.creator, target.obj, this.getTargetPropertyNames());
  }
  private getTargetPropertyNames(): Array<string> {
    const target = this.propertyTarget;
    return target.kind === "mask" ? ["maskType", "maskSettings"] : [target.propertyName];
  }
  // the proposal card is hovered: its property is outlined in the property grid
  public highlightTarget(on: boolean): void {
    if (!this.isPropertyContext || this.propertyTarget.kind === "logicItem") return;
    highlightAIProperties(this.creator, this.propertyTarget.obj, this.getTargetPropertyNames(), on);
  }
  // the host refreshes its view after a property write (the logic tab rebuilds, the property grid re-reads)
  public onAccepted: () => void;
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
    this.state = "idle";
    if (!!this.target.focusEditor)this.target.focusEditor();
  }
  public tryAgain(): void {
    if (!this.lastRequest || this.isBusy || this.rateLimitSeconds > 0) return;
    this.addMessage({ kind: "user", text: this.lastRequest.text });
    this.runRequest(this.lastRequest.text, this.lastRequest.answerTo);
  }
  // in the AI panel: the panel starts over with a new survey conversation (the strong context and its suggestions go)
  public onNewConversation: () => void;
  public newConversation(): void {
    this.stop();
    if (!!this.onNewConversation) {
      this.onNewConversation();
      return;
    }
    this.conversation = new AIConversation();
    this.messages = [];
    if (this.isSurveyContext)this.examples = buildAISurveyExamples(this.creator);
    if (this.isPropertyContext)this.examples = buildAIPropertyExamples(this.creator, this.propertyTarget);
    if (this.isElementContext)this.examples = buildAIElementExamples(this.target.obj);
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
  // the survey conversation: the selected question, panel or page can become an element conversation
  public onFocusElement: (element: Base) => void;
  public get focusElement(): Base {
    if (!this.isSurveyContext) return undefined;
    const sel: any = this.creator.selectedElement;
    return !!sel && !(sel instanceof SurveyModel) && (sel instanceof Question || sel.isPanel || sel.isPage) ? sel : undefined;
  }
  public get focusElementText(): string {
    const el = this.focusElement;
    return !!el ? format("aiex.focusElement", getElementKindText(el).toLowerCase()) : "";
  }
  public focusOnElement(): void {
    const el = this.focusElement;
    if (!!el && !!this.onFocusElement)this.onFocusElement(el);
  }
  // the panel sets it for a property conversation: the chip's close button goes back to the whole survey
  public onLeaveContext: () => void;
  public get canLeaveContext(): boolean { return !!this.onLeaveContext; }
  public leaveContext(): void {
    if (!!this.onLeaveContext)this.onLeaveContext();
  }
  private static nextChatId = 1;
  public readonly chatId: number = AIChatModel.nextChatId++;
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
  if (obj instanceof SurveyModel) return getAIString("aiex.elementSurvey");
  if (obj instanceof PageModel) return getAIString("aiex.elementPage");
  if (obj instanceof MatrixDropdownColumn) return getAIString("aiex.elementColumn");
  if (obj instanceof ItemValue) return getAIString("aiex.elementChoice");
  if (obj.getType && obj.getType() === "calculatedvalue") return getAIString("aiex.elementCalculatedValue");
  if (obj.getType && obj.getType() === "filterpreset") return getAIString("aiex.elementFilterPreset");
  if (obj.isPanel) return getAIString("aiex.elementPanel");
  if (obj instanceof Question) return getAIString("aiex.elementQuestion");
  if (obj.getType && obj.getType().indexOf("validator") > -1) return getAIString("aiex.elementValidator");
  if (obj.getType && obj.getType().indexOf("trigger") > -1) return getAIString("aiex.elementTrigger");
  return obj.getType ? obj.getType() : "";
}
function getElementName(obj: any): string {
  if (obj instanceof SurveyModel) return obj.title || "";
  if (obj instanceof ItemValue) return String(obj.value);
  const owner: any = obj.errorOwner;
  if (!obj.name && !!owner && !!owner.name) return owner.name;
  return obj.name || "";
}

// A context's suggestions: keys of the AI strings ("aiex.exItemsSort") or plain texts, filled with the survey's
// names ({q1}, {q2}, {c1}, {p1}); a suggestion that cannot be filled is dropped. At most 6.
export function fillAISuggestions(creator: SurveyCreatorModel, list: Array<string>, obj?: any): Array<string> {
  return (list || []).map(k => typeof k === "string" && k.indexOf("aiex.") === 0 ? getAIString(k) : k)
    .map(text => fillExample(creator, text, obj)).filter(t => !!t).slice(0, 6);
}
// survey-core's filter executor does not know the application's restrictions: a propose_filter they do not allow is
// refused here, as the expression executor refuses a set_property
function restrictAIFilterWrites(creator: SurveyCreatorModel, executor: IAIToolExecutor, site: { obj: Base, propertyName: string },
  restrictions: AIRestrictions): IAIToolExecutor {
  return {
    isWrite: (name: string) => executor.isWrite(name),
    execute: (call, ctx) => {
      if (executor.isWrite(call.name)) {
        const allowed = checkWrite(creator, restrictions, site, site.obj, site.propertyName);
        if (allowed !== true) return Promise.resolve({ ok: false, error: "RESTRICTED", message: "This change is not allowed: " + allowed.reason + "." });
      }
      return executor.execute(call, ctx);
    }
  };
}
// The registry's context narrows what the AI may do (its operations) and adds its instructions to the context.
export function applyAIContextDefinition(restrictions: AIRestrictions, context: any, model: AIChatModel): AIRestrictions {
  if (!model) return restrictions;
  // onChatOpening's narrowing applies with or without a definition
  const removed: Array<string> = (<any>model).removedOperations;
  if (Array.isArray(removed)) restrictions.allowedOperations = restrictions.allowedOperations.filter(op => removed.indexOf(op) < 0);
  const def = model.contextDefinition;
  if (!def) return restrictions;
  const target = model.getContextTarget();
  if (typeof def.operations === "function") {
    const ops = def.operations(target);
    if (Array.isArray(ops)) restrictions.allowedOperations = restrictions.allowedOperations.filter(op => ops.indexOf(op) > -1);
  }
  const instructions = getAIContextText(def.instructions, target, aiMaxInstructionsLength);
  if (!!instructions && !!context) context.instructions = instructions;
  return restrictions;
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
  if (isSet) res.push(getAIString("aiex.explainExample"));
  keys.forEach(key => {
    let text = getAIString("aiex." + key);
    if (text.indexOf("{q1}") > -1) { if (!q1) return; text = text.replace(/\{q1\}/g, q1.name); }
    if (text.indexOf("{q2}") > -1) { if (!q2 || !c1) return; text = text.replace(/\{q2\}/g, q2.name).replace(/\{c1\}/g, c1); }
    if (text.indexOf("{q2}") > -1 && !!q1 && text.indexOf("{c1}") < 0) text = text.replace(/\{q2\}/g, q1.name);
    res.push(text);
  });
  return res.slice(0, 4);
}

function fillExample(creator: SurveyCreatorModel, text: string, obj?: any): string {
  const questions: Array<any> = creator.survey.getAllQuestions(false, false);
  const q1: any = questions.filter(q => q !== obj)[0];
  const q2: any = questions.filter(q => q !== obj && q !== q1 && Array.isArray(q.choices) && q.choices.length > 0)[0];
  if (text.indexOf("{q1}") > -1) { if (!q1) return undefined; text = text.replace(/\{q1\}/g, q1.name); }
  if (text.indexOf("{q2}") > -1) { if (!q2) return undefined; text = text.replace(/\{q2\}/g, q2.name).replace(/\{c1\}/g, q2.choices[0].text); }
  if (text.indexOf("{c1}") > -1) {
    const withChoices: any = questions.filter(q => q !== obj && Array.isArray(q.choices) && q.choices.length > 0)[0];
    if (!withChoices) return undefined;
    text = text.replace(/\{c1\}/g, withChoices.choices[0].text);
  }
  if (text.indexOf("{p1}") > -1) {
    const page: any = creator.survey.pages[0];
    if (!page) return undefined;
    text = text.replace(/\{p1\}/g, page.title || page.name);
  }
  return text;
}
export function buildAIPropertyExamples(creator: SurveyCreatorModel, target: IAIPropertyTarget): Array<string> {
  const kind = getAIPropertyKind(target.kind, creator, target.context);
  if (!kind) return [];
  return kind.examples(creator, target).map(k => fillExample(creator, getAIString(k), target.obj)).filter(t => !!t).slice(0, 4);
}
export function buildAIElementExamples(obj: any): Array<string> {
  const keys = obj.isPanel || obj.isPage ? ["exElementPanel", "exElementPanel2", "exElementExplain"] : ["exElementQuestion", "exElementQuestion2", "exElementExplain"];
  return keys.map(k => getAIString("aiex." + k));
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
    let text = getAIString("aiex." + key);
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
    return { op: r.op, text: text, address: r.address, properties: r.op === "update" ? r.props : undefined };
  });
}
function getKindText(kind: string): string {
  const keys: { [kind: string]: string } = { survey: "elementSurvey", page: "elementPage", panel: "elementPanel", question: "elementQuestion",
    column: "elementColumn", calculatedValue: "elementCalculatedValue" };
  return !!keys[kind] ? getAIString("aiex." + keys[kind]) : kind;
}

// The AI panel holds one conversation at a time (ai-chat-panel.ts).
export function getAIChatSession(creator: SurveyCreatorModel): AIChatModel {
  const panel: any = getAIPlugin(creator)?.panel;
  return !!panel ? panel.chat : undefined;
}

// The AI button of an expression editor: the docked AI panel starts a new conversation about this property.
export function openAIChat(creator: SurveyCreatorModel, target: IAIChatTarget, engine?: IAIChatEngine): AIChatModel {
  const panel: any = getAIPlugin(creator)?.panel;
  return !!panel ? panel.openExpression(target, engine) : undefined;
}
