// The public surface of the AI assistant plugin (entries/ai.ts ships it as its own bundle).
export { CreatorAIPlugin, getCreatorAIPlugin } from "./ai-plugin";
export type { ICreatorAIPluginOptions } from "./ai-plugin";
export { getAIPlugin, aiPluginName } from "./ai-plugin-host";
export { getAIString, registerAIStrings, aiEnglishStrings, getAILocales } from "./ai-strings";
export type { IAIPluginHost } from "./ai-plugin-host";
// Creator AI protocol (PROTO): wire types, tool schemas, transport, tool layer and the AI chat window
export type * from "./protocol/types";
export { aiProtocolVersion, getAIBundleVersion, getAIBundleLimits, getToolSchemas, getToolSchema, validateBySchema } from "./protocol/tools";
export { parseSSE, parseSSEFrame } from "./transport/sse-parser";
export { AIStepClient } from "./transport/step-client";
export { AIAgentLoop, AIConversation, createAIId } from "./transport/agent-loop";
export type { IAIToolExecutor, IAIAgentLoopOptions, AIRequestOutcome } from "./transport/agent-loop";
export { resolveAddress, toAddress, hashExpression } from "./tools/addressing";
export { buildAIExpressionContext, buildOutline, estimateTokens } from "./tools/context-builder";
export { deriveRestrictions, narrowRestrictions, checkWrite } from "./tools/restrictions";
export { validateExpressionWrite } from "./tools/validation";
export { createAIToolExecutor, AIProposalStore, acceptProposal, highlightAIElement } from "./tools/executor";
export { AIChatModel, AIProtocolEngine, openAIChat, getAIChatSession, buildAIChatExamples, buildAISurveyExamples, describeAIChanges } from "./chat/ai-chat-model";
export type { IAIChatTarget, IAIChatMessage, IAIChatOption, IAIChatProposal, IAIChatEngine, AIChatState, IAIChatChanges, IAIChatChangeItem } from "./chat/ai-chat-model";
export { AIChatPanelModel, openAISurveyChat, aiChatPanelTabs } from "./chat/ai-chat-panel";
export {
  AIChangeLog, buildAISurveyContext, deriveSurveyRestrictions, addElements, updateElements, removeElements, moveElement, getAIAllowedElementTypes,
} from "./tools/survey-tools";
export type { IAIChange, IAISurveyWriteOptions } from "./tools/survey-tools";
export { createAISurveyToolExecutor, executeAIReadTool, createAIPropertyToolExecutor } from "./tools/executor";
// PROTO: the strong contexts "property" (property kinds) and "element"
export { aiPropertyKinds, getAIPropertyKind, findAIPropertyKind, getAIPropertyValueKey } from "./kinds/property-kinds";
export type { IAIPropertyKindHandler, IAIPropertyTarget, IAIKindCheck } from "./kinds/property-kinds";
export {
  buildAIPropertyContext, derivePropertyRestrictions, buildAIElementContext, deriveElementRestrictions, AIPropertyProposalStore, executeProposeValue,
} from "./tools/property-tools";
export { isInAIElementScope, isElementInsideScope } from "./tools/scope";
export { addAIPropertyTitleAction, addAIElementAction, openAILogicItem } from "./chat/ai-entry-points";
export { revealAIProperties, revealAILogicItem, revealAIChanges, highlightAIProperties, flashAINodes, aiFlashCss } from "./chat/ai-reveal";
export { buildAIPropertyExamples, buildAIElementExamples } from "./chat/ai-chat-model";
export { AIContextRegistry, getBuiltInAIContexts, getAIContextText, aiCustomContextPriority, aiMaxInstructionsLength } from "./ai-contexts";
export type { AIEntryPoint, IAIContextTarget, IAIContextDefinition } from "./ai-contexts";
export { aiDefaultTabs } from "./ai-plugin";
export type { IAIContextButtonShowingEvent, IAIChatOpeningEvent } from "./ai-plugin";
export { fillAISuggestions, applyAIContextDefinition } from "./chat/ai-chat-model";
export { openAIContext } from "./chat/ai-entry-points";
