import {
  AIAssistantMessage, AIContextType, AIErrorBody, AIExpressionContext, AIMessage, AIMode, AIRestrictions, AIStepRequest, AIStreamEvent,
  AISurveyContext, AIToolCall, AIToolResult, AIUserMessage, AIValidationResult,
} from "../protocol/types";
import { aiProtocolVersion, getAIBundleLimits } from "../protocol/tools";
import { AIStepClient, isAbortError } from "./step-client";

export interface IAIToolExecutor {
  execute(call: AIToolCall, ctx: { requestId: string, attempt: number, signal: AbortSignal }): Promise<AIToolResult>;
  isWrite(name: string): boolean;
}

export interface IAIAgentLoopOptions {
  serviceUrl: string;
  client?: AIStepClient;
  executor: IAIToolExecutor;
  getFixAttempts: () => number;
  // returns the headers of a step; undefined cancels the step (the plugin's onRequestSending: options.cancel)
  getHeaders?: (request: AIStepRequest) => Promise<{ [name: string]: string }> | { [name: string]: string };
  versions: { creator: string, bundle: string };
  onStatus: (s: { phase: string, tool?: string }) => void;
  mode?: AIMode;
  contextType?: AIContextType;
}

export type AIRequestOutcome =
  | { kind: "ask_user", call: AIToolCall }
  | { kind: "reply", call: AIToolCall }
  | { kind: "proposal", value: string, validation: AIValidationResult, reply?: AIToolCall }
  | { kind: "blocked", value: string, validation: AIValidationResult, reply?: AIToolCall }
  | { kind: "cancelled" }
  | { kind: "error", error: AIErrorBody };

export class AIConversation {
  public messages: Array<AIMessage> = [];
  constructor(public conversationId: string = createAIId()) {}
}

export function createAIId(): string {
  const c: any = typeof globalThis !== "undefined" ? (<any>globalThis).crypto : undefined;
  if (!!c && typeof c.randomUUID === "function") return c.randomUUID();
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, ch => {
    const r = Math.random() * 16 | 0;
    return (ch === "x" ? r : (r & 0x3 | 0x8)).toString(16);
  });
}

const setupErrors = ["VERSION_MISMATCH", "PROTOCOL_UNSUPPORTED", "BUNDLE_UNAVAILABLE", "CONTEXT_TYPE_UNSUPPORTED"];

// Runs one author request: steps until the server asks the author, replies, or a write passes (or fails
// after the cap) the validation. PROTOCOL sec. 2.2 "Client loop rule" and sec. 7.3.
export class AIAgentLoop {
  private controller: AbortController;
  private client: AIStepClient;
  constructor(private options: IAIAgentLoopOptions) {
    this.client = options.client || new AIStepClient(options.serviceUrl);
  }
  public get isRunning(): boolean { return !!this.controller; }
  public cancel(): void {
    if (!!this.controller)this.controller.abort();
  }
  public async run(input: {
    conversation: AIConversation, userText: string, context?: AIExpressionContext | AISurveyContext, restrictions?: AIRestrictions,
    answerTo?: AIUserMessage["answerTo"], locale: AIStepRequest["locale"],
  }): Promise<AIRequestOutcome> {
    const conversation = input.conversation;
    const startLength = conversation.messages.length;
    const controller = new AbortController();
    this.controller = controller;
    const userMessage: AIUserMessage = { role: "user", text: input.userText || "" };
    if (!!input.context) userMessage.context = input.context;
    if (!!input.restrictions) userMessage.restrictions = input.restrictions;
    if (!!input.answerTo) userMessage.answerTo = input.answerTo;
    conversation.messages.push(userMessage);
    const requestId = createAIId();
    const contextType: AIContextType = this.options.contextType || "expression";
    const mode: AIMode = this.options.mode || "propose";
    const maxSteps = getAIBundleLimits(contextType).maxSteps;
    let attempt = 0;
    const rollback = (): AIRequestOutcome => {
      conversation.messages.splice(startLength);
      return { kind: "cancelled" };
    };
    try {
      for (let step = 0; step < maxSteps; step++) {
        if (controller.signal.aborted) return rollback();
        const request: AIStepRequest = {
          protocol: <any>aiProtocolVersion,
          creatorVersion: this.options.versions.creator,
          bundleVersion: this.options.versions.bundle,
          contextType: contextType,
          mode: mode,
          requestId: requestId,
          conversationId: conversation.conversationId,
          step: step,
          locale: input.locale,
          messages: conversation.messages.slice(),
        };
        let headers: { [name: string]: string } = {};
        if (!!this.options.getHeaders) {
          headers = await this.options.getHeaders(request);
          if (headers === undefined) return rollback();
        }
        this.options.onStatus({ phase: step === 0 ? "thinking" : attempt > 0 ? "retrying" : "thinking" });
        const collected = await this.sendStep(request, headers, controller.signal);
        if (controller.signal.aborted) return rollback();
        if (!!collected.error) {
          conversation.messages.splice(startLength);
          this.reportError(collected.error);
          return { kind: "error", error: collected.error };
        }
        if (!collected.assistant) {
          conversation.messages.splice(startLength);
          return { kind: "error", error: { code: "INTERNAL", message: "The step ended without an assistant message." } };
        }
        conversation.messages.push(collected.assistant);
        if (!!collected.askUser) return { kind: "ask_user", call: collected.askUser };

        let lastWrite: { value: string, validation: AIValidationResult } = undefined;
        let failedWrites = 0;
        for (const call of collected.toolCalls) {
          if (controller.signal.aborted) return rollback();
          const isWrite = this.options.executor.isWrite(call.name);
          if (isWrite) attempt++;
          this.options.onStatus({ phase: isWrite ? (mode === "apply" ? "applying" : "validating") : call.name === "select_element" ? "navigating" : "reading_survey", tool: call.name });
          let result: AIToolResult;
          try {
            result = await this.options.executor.execute(call, { requestId: requestId, attempt: attempt, signal: controller.signal });
          } catch(e) {
            if (controller.signal.aborted) return rollback();
            result = { ok: false, error: "INVALID_VALUE", message: (e && e.message) || String(e) };
          }
          if (isWrite && !result.ok) failedWrites++;
          if (mode !== "apply" && isWrite && result.ok && !!result.data && !!result.data.validation) {
            const validation: AIValidationResult = result.data.validation;
            validation.attempt = attempt;
            validation.attemptsLeft = Math.max(0, this.options.getFixAttempts() + 1 - attempt);
            lastWrite = { value: call.args.value, validation: validation };
          }
          conversation.messages.push({ role: "tool", toolCallId: call.id, name: call.name, result: result });
        }
        if (mode === "apply") {
          // apply mode: the writes are in the survey; a reply composed before a failed write is not shown, the
          // model gets the results and replies again
          if (failedWrites > 0 && !!collected.reply && step < maxSteps - 1) {
            conversation.messages.push({ role: "tool", toolCallId: collected.reply.id, name: "reply",
              result: { ok: false, error: "CANCELLED", message: "Not shown to the author: a change failed. Fix it, then reply again." } });
            this.options.onStatus({ phase: "retrying" });
            continue;
          }
          if (!!collected.reply) return { kind: "reply", call: collected.reply };
          if (collected.toolCalls.length === 0) {
            conversation.messages.splice(startLength);
            return { kind: "error", error: { code: "INTERNAL", message: "The step produced nothing to act on." } };
          }
          continue;
        }
        if (!!lastWrite) {
          if (lastWrite.validation.ok) return { kind: "proposal", value: lastWrite.value, validation: lastWrite.validation, reply: collected.reply };
          if (lastWrite.validation.attemptsLeft <= 0) return { kind: "blocked", value: lastWrite.value, validation: lastWrite.validation, reply: collected.reply };
          this.options.onStatus({ phase: "retrying" });
          continue;
        }
        if (!!collected.reply) return { kind: "reply", call: collected.reply };
        if (collected.toolCalls.length === 0) {
          conversation.messages.splice(startLength);
          return { kind: "error", error: { code: "INTERNAL", message: "The step produced nothing to act on." } };
        }
      }
      conversation.messages.splice(startLength);
      return { kind: "error", error: { code: "STEP_LIMIT", message: "The request took too many steps." } };
    } catch(e) {
      if (isAbortError(e) || controller.signal.aborted) return rollback();
      conversation.messages.splice(startLength);
      return { kind: "error", error: { code: "INTERNAL", message: (e && e.message) || String(e) } };
    } finally {
      if (this.controller === controller)this.controller = undefined;
    }
  }
  private async sendStep(request: AIStepRequest, headers: { [name: string]: string }, signal: AbortSignal) {
    const res = { toolCalls: <Array<AIToolCall>>[], askUser: <AIToolCall>undefined, reply: <AIToolCall>undefined,
      assistant: <AIAssistantMessage>undefined, error: <AIErrorBody>undefined };
    await this.client.send(request, { signal: signal, headers: headers }, (e: AIStreamEvent) => {
      switch(e.type) {
        case "status": this.options.onStatus({ phase: e.phase }); break;
        case "tool_call": res.toolCalls.push(e.call); break;
        case "ask_user": res.askUser = e.call; break;
        case "reply": res.reply = e.call; break;
        case "assistant": res.assistant = e.message; break;
        case "error": res.error = e.error; break;
      }
    });
    return res;
  }
  private reportError(error: AIErrorBody): void {
    if (setupErrors.indexOf(error.code) < 0) return;
    // eslint-disable-next-line no-console
    console.error("SurveyJS AI assistant: " + error.code + " - " + error.message +
      (!!error.supported ? " Supported: " + JSON.stringify(error.supported) : "") +
      " Update the AI server so it loads the ai-bundle of this survey-creator-core version.");
  }
}
