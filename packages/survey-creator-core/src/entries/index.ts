export let Version: string;
Version = `${process.env.VERSION}`;

//should be loaded before other styles for easier override
export { enStrings } from "../localization/english";
export { editorLocalization, defaultStrings, getLocaleStrings } from "../editorLocalization";
export { editorLocalization as localization } from "../editorLocalization";
export * from "../creator-settings";
export * from "../localizable-json";

export type { ICreatorOptions } from "../creator-options";

export * from "../creator-events-api";
export * from "../variable-presets";
export * from "../variable-presets-editor";
export * from "../creator-base";
export * from "../tabbed-menu";
export * from "../creator-responsivity-manager";

export * from "../dom-helper";
export * from "../components/tabs/json-editor-ace";
export * from "../components/tabs/json-editor-monaco";
export * from "../components/tabs/json-editor-linter";
export * from "../components/tabs/json-editor-plugin";
export * from "../components/tabs/json-editor-textarea";
export * from "../components/tabs/test";
export * from "../components/tabs/test-plugin";
export * from "../components/tabs/theme-custom-questions/color-alpha";
export * from "../components/tabs/theme-custom-questions/shadow-effects";
export * from "../components/tabs/theme-custom-questions/font-settings";
export * from "../components/tabs/theme-custom-questions/background-corner-radius";
export * from "../components/tabs/themes";
export * from "../components/tabs/theme-builder";
export * from "../components/tabs/theme-plugin";
export { registerSurveyTheme } from "../components/tabs/theme-model";
export * from "../components/tabs/theme-model-definition";
export * from "../components/tabs/logic";
export * from "../components/tabs/translation";
export * from "../components/tabs/translation-dropdown";
export * from "../components/tabs/translation-side-by-side";
export * from "../components/tabs/translation-theme";
export * from "../components/tabs/translation-plugin";
export * from "../components/tabs/designer";
export * from "../components/tabs/designer-plugin";
export * from "../components/tabs/logic-ui";
export * from "../components/tabs/logic-plugin";
export * from "../components/tabs/logic-theme";
export * from "../components/tabs/container-tab";

export * from "../components/toolbox/toolbox-tool";
export * from "../components/toolbox/toolbox-search-manager";
export * from "../components/page-navigator/page-navigator";
export * from "../components/page";
export * from "../components/row";
export * from "../components/question";
export * from "../components/panel";
export * from "../components/dropdown-choices";
export * from "../components/question-dropdown";
export * from "../components/question-image";
export * from "../components/question-rating";
export * from "../components/item-value";
export * from "../components/image-item-value";
export * from "../components/matrix-cell";
export * from "../components/simulator";
export * from "../components/results";
export * from "../components/header/logo-image";
export * from "../components/string-editor";
export * from "../components/embedded-survey";
export * from "../components/link-value";
export * from "../components/search-manager";
export * from "../editorLocalization";
export * from "../json5";

//custom questions for property grid
export * from "../custom-questions/question-spin-editor";
export * from "../custom-questions/question-color";
export * from "../custom-questions/question-file";

export * from "../property-grid";
export * from "../property-grid/condition";
export * from "../property-grid/matrices";
export * from "../property-grid/bindings";
export * from "../property-grid/property-grid-view-model";
export * from "../property-grid/object-selector";
export * from "../property-grid/restfull";
export * from "../property-grid/regional-format";
export * from "../property-grid/theme-settings";
export * from "../property-grid/values";
export * from "../property-grid/search-manager";
export * from "../property-grid/maskSettings";
export * from "../property-grid/header-settings";
export * from "../property-grid/boolean-display-mode";
export { propertyGridCss } from "../property-grid-theme/property-grid";
export { checkExpression, getExpressionLintOptions } from "../expression-assistant/expression-check";
export type {
  IExpressionSite, IExpressionCheckPending, IExpressionCheckFinding, IExpressionCheckResult,
} from "../expression-assistant/expression-check";
export { getLintPath } from "../expression-assistant/lint-paths";
// Creator's own buildExpressionSystemPrompt(context), with Creator's texts; survey-core exports one with the same name
export { buildExpressionContext, buildExpressionSystemPrompt } from "../expression-assistant/expression-context";
// shipped from survey-creator-core before they moved to survey-core
export { buildExpressionInstruction, parseExpressionResponse, expressionGuideVersion, expressionGuideSections, getExpressionGuideText } from "survey-core";
export type {
  IExpressionContext, IExpressionVariable, IExpressionContextFunction, IExpressionContextOperator, IExpressionContextChoice,
  IExpressionResponse, IExpressionGuideSection, IExpressionGuideExample,
} from "survey-core";
export { ExpressionAssistant, showExpressionAssistant } from "../expression-assistant/expression-assistant";
export type { IExpressionAssistantOptions, IExpressionAssistantInput, ExpressionAssistantStatus } from "../expression-assistant/expression-assistant";
// Creator AI protocol (PROTO): wire types, tool schemas, transport, tool layer and the AI chat window
export type * from "../ai-assistant/protocol/types";
export { aiProtocolVersion, getAIBundleVersion, getAIBundleLimits, getToolSchemas, getToolSchema, validateBySchema } from "../ai-assistant/protocol/tools";
export { parseSSE, parseSSEFrame } from "../ai-assistant/transport/sse-parser";
export { AIStepClient } from "../ai-assistant/transport/step-client";
export { AIAgentLoop, AIConversation, createAIId } from "../ai-assistant/transport/agent-loop";
export type { IAIToolExecutor, IAIAgentLoopOptions, AIRequestOutcome } from "../ai-assistant/transport/agent-loop";
export { resolveAddress, toAddress, hashExpression } from "../ai-assistant/tools/addressing";
export { buildAIExpressionContext, buildOutline, estimateTokens } from "../ai-assistant/tools/context-builder";
export { deriveRestrictions, narrowRestrictions, checkWrite } from "../ai-assistant/tools/restrictions";
export { validateExpressionWrite } from "../ai-assistant/tools/validation";
export { createAIToolExecutor, AIProposalStore, acceptProposal, highlightAIElement } from "../ai-assistant/tools/executor";
export { AIChatModel, AIProtocolEngine, openAIChat, getAIChatSession, buildAIChatExamples, buildAISurveyExamples, describeAIChanges } from "../ai-assistant/chat/ai-chat-model";
export type { IAIChatTarget, IAIChatMessage, IAIChatOption, IAIChatProposal, IAIChatEngine, AIChatState, IAIChatChanges, IAIChatChangeItem } from "../ai-assistant/chat/ai-chat-model";
export { AIChatPanelModel, openAISurveyChat, aiChatPanelTabs } from "../ai-assistant/chat/ai-chat-panel";
export {
  AIChangeLog, buildAISurveyContext, deriveSurveyRestrictions, addElements, updateElements, removeElements, moveElement, getAIAllowedElementTypes,
} from "../ai-assistant/tools/survey-tools";
export type { IAIChange, IAISurveyWriteOptions } from "../ai-assistant/tools/survey-tools";
export { createAISurveyToolExecutor, executeAIReadTool, createAIPropertyToolExecutor } from "../ai-assistant/tools/executor";
// PROTO: the strong contexts "property" (property kinds) and "element"
export { aiPropertyKinds, getAIPropertyKind, findAIPropertyKind, getAIPropertyValueKey } from "../ai-assistant/kinds/property-kinds";
export type { IAIPropertyKindHandler, IAIPropertyTarget, IAIKindCheck } from "../ai-assistant/kinds/property-kinds";
export {
  buildAIPropertyContext, derivePropertyRestrictions, buildAIElementContext, deriveElementRestrictions, AIPropertyProposalStore, executeProposeValue,
} from "../ai-assistant/tools/property-tools";
export { isInAIElementScope, isElementInsideScope } from "../ai-assistant/tools/scope";
export { addAIPropertyTitleAction, addAIElementAction, openAILogicItem } from "../ai-assistant/chat/ai-entry-points";
export { revealAIProperties, revealAILogicItem, revealAIChanges, highlightAIProperties, flashAINodes, aiFlashCss } from "../ai-assistant/chat/ai-reveal";
export { buildAIPropertyExamples, buildAIElementExamples } from "../ai-assistant/chat/ai-chat-model";
export * from "../questionconverter";
export * from "../svgbundle";
export * from "../textWorker";
export * from "../toolbox";
export * from "../components/side-bar/side-bar-model";
export * from "../components/side-bar/side-bar-header-model";
export * from "../components/side-bar/side-bar-page-model";
export * from "../components/side-bar/tab-control-model";
export * from "../components/switcher/switcher";
export * from "../components/component-container/component-container";
export * from "../components/variables-viewer/variables-viewer";
export * from "../utils/events";
export * from "../utils/utils";
export * from "../utils/html-element-utils";
export * from "../utils/color-utils";
export * from "../utils/creator-utils";
export * from "../utils/confirm-dialog";
export * from "../question-editor/definition";
export * from "../question-editor/properties";
export * from "../survey-helper";
export * from "../utils/resizer";
export * from "../plugins/undo-redo";
export * from "../plugins/undo-redo/undo-redo-manager";
// Collaboration ships separately - see src/entries/collaboration.ts and the
// "survey-creator-core/collaboration" export. Keeping it out of this entry is
// what keeps its JS and SCSS out of the default bundle.
export * from "../pages-controller";
export * from "../creator-theme/creator-themes";
export * from "../creator-theme/creator-theme-model-definition";
export * from "../creator-theme/creator-theme-model";
export * from "../ui-presets-creator/presets-base";
export * from "../ui-presets-creator/presets";
export * from "../ui-presets-creator/presets-properties";
export * from "../ui-presets-creator/presets-tabs";
export * from "../ui-presets-creator/presets-toolbox";
export * from "../dragdrop-survey-elements";

import "../components/search.scss";
import "../components/component-container/component-container.scss";
import "../components/icon-item.scss";
import "../components/property-panel/property-panel-item.scss";
import "../components/property-panel/property-panel.scss";
import "../components/tabbed-menu/tabbed-menu-item.scss";
import "../components/tabbed-menu/tabbed-menu.scss";
import "../components/toolbox/toolbox-tool.scss";
import "../components/question-dropdown.scss";
import "../components/toolbox/toolbox.scss";
import "../components/toolbox/toolbox-search.scss";
import "../components/toolbox/toolbox-right.scss";
import "../components/toolbox/toolbox-animation.scss";
import "../components/side-bar/side-bar.scss";
import "../components/side-bar/tab-control.scss";
import "../property-grid-theme/property-grid.scss";
import "../utils/layout.scss";
import "../utils/confirmation.scss";

import "../presets-theme/presets.scss";
import "../reduced-motion.scss";

import { settings, checkLibraryVersion } from "survey-core";

checkLibraryVersion(`${process.env.VERSION}`, "survey-creator-core");