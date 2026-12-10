import { EventBase, settings as surveySettings } from "survey-core";
import { SurveyCreatorModel } from "survey-creator-core";

// What the AI code reads from the registered plugin (creator.getPlugin("ai")). A separate module, so the chat,
// the tools and the plugin class do not import each other.
export interface IAIPluginHost {
  serviceUrl: string;
  enabled: boolean;
  contextTokens: number;
  panel: any;
  onRequestSending: EventBase<any, any>;
  onRequestRestrictions: EventBase<any, any>;
  onChatOpening: EventBase<any, any>;
}

export const aiPluginName = "ai";

export function getAIPlugin(creator: SurveyCreatorModel): IAIPluginHost {
  if (!creator || typeof creator.getPlugin !== "function") return undefined;
  return <any>creator.getPlugin(aiPluginName, false);
}
// The plugin's AI server: its own serviceUrl, else survey-core's settings.ai.serviceUrl (the server a Filter Control
// in Preview asks too); "" - no AI server, no AI button. Set settings.ai.serviceUrl before the plugin is created, or
// call the plugin's refresh() after a change: the buttons re-evaluate on the plugin's own changes.
export function getAIServiceUrl(plugin: { serviceUrl: string }): string {
  if (!plugin) return "";
  return plugin.serviceUrl || surveySettings.ai.serviceUrl || "";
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
