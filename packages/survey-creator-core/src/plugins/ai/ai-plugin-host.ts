import { EventBase } from "survey-core";
import type { AIPromptEventBase, IAIStepClient } from "survey-core/ai";
import { SurveyCreatorModel } from "survey-creator-core";

// What the AI code reads from the registered plugin (creator.getPlugin("ai")). A separate module, so the chat,
// the tools and the plugin class do not import each other.
export interface IAIPluginHost {
  serviceUrl: string;
  enabled: boolean;
  contextTokens: number;
  panel: any;
  // true: the plugin has prompts - the prompt is built here and onPrompt sends it to the application's model
  readonly isLocal: boolean;
  onPrompt: AIPromptEventBase<any>;
  onRequestSending: EventBase<any, any>;
  onRequestRestrictions: EventBase<any, any>;
  onChatOpening: EventBase<any, any>;
  // an AI server, or prompts with an onPrompt handler
  isServiceAvailable(): boolean;
  // the transport of a conversation's steps: the AI server of serviceUrl, or the prompts and onPrompt
  createStepClient(): IAIStepClient;
}

export const aiPluginName = "ai";

export function getAIPlugin(creator: SurveyCreatorModel): IAIPluginHost {
  if (!creator || typeof creator.getPlugin !== "function") return undefined;
  return <any>creator.getPlugin(aiPluginName, false);
}
// an AI server, or prompts with an onPrompt handler: without either no AI button shows
export function isAIServiceAvailable(plugin: IAIPluginHost): boolean {
  return !!plugin && plugin.isServiceAvailable();
}
export function getAIContextTokens(creator: SurveyCreatorModel): number {
  const plugin = getAIPlugin(creator);
  return !!plugin && plugin.contextTokens > 0 ? plugin.contextTokens : 6000;
}
// fires a plugin event (sender: the plugin); false when nobody listens
export function fireAIPluginEvent(creator: SurveyCreatorModel, name: "onRequestSending" | "onRequestRestrictions" | "onChatOpening", options: any): boolean {
  const plugin = getAIPlugin(creator);
  const event: EventBase<any, any> = !!plugin ? plugin[name] : undefined;
  if (!event || event.isEmpty) return false;
  event.fire(plugin, options);
  return true;
}
export function hasAIPluginEvent(creator: SurveyCreatorModel, name: "onRequestSending" | "onRequestRestrictions" | "onChatOpening"): boolean {
  const plugin = getAIPlugin(creator);
  const event: EventBase<any, any> = !!plugin ? plugin[name] : undefined;
  return !!event && !event.isEmpty;
}
