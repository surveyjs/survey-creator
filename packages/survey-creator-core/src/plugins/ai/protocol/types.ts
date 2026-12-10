import type { AIContextType, AIMode, IExpressionContext, IExpressionVariable } from "survey-core";

// The wire types of the SurveyJS AI protocol come from survey-core (its protocol client); this file adds the
// types of Survey Creator's contexts, addressing and restrictions.
export type {
  AIContextType, AIMode, AIClientInfo, AIStepRequest, AIStepMessage, AIStepUserMessage, AIStepAssistantMessage, AIStepToolResultMessage,
  AIToolCall, AIToolErrorCode, AIToolResult, AIErrorCode, AIErrorBody, AIServerStatusPhase, AIStreamEvent, AIValidationFinding, AIValidationResult,
} from "survey-core";

// The property kinds of the "property" context: each has its own instructions, check, preview and write.
export type AIPropertyKind = "itemvalues" | "columns" | "validators" | "mask" | "text" | "value" | "logicItem";
export type AIClientStatusPhase = "reading_survey" | "validating" | "retrying" | "navigating";

// sec. 5 addressing
export type AIAddress =
  | { kind: "survey" }
  | { kind: "page", name: string }
  | { kind: "element", name: string }
  | { kind: "templateElement", container: string, name: string }
  | { kind: "column", matrix: string, name: string }
  | { kind: "calculatedValue", name: string }
  | { kind: "choice", question: string, value: string | number, list?: "choices" | "rows" | "columns" }
  | { kind: "validator", owner: AIAddress, index: number, type: string }
  | { kind: "trigger", index: number, type: string, expressionHash: string }
  | { kind: "logicItem", id: string }
  | { kind: "translation", locale: string, owner: AIAddress, path: string };

// sec. 3 context
export interface AIOutlineElement {
  name: string;
  type: string;
  title?: string;
  elements?: Array<AIOutlineElement>;
  columns?: Array<string>;
}
export interface AIOutline {
  pages: Array<{ name: string, title?: string, elements: Array<AIOutlineElement> }>;
  omitted: { pages: number, elements: number };
}

export type AICreatorTab = "designer" | "logic" | "test" | "translation" | "json" | "theme";

export interface AIExpressionContext extends IExpressionContext {
  target: IExpressionContext["target"] & {
    address: AIAddress,
    propertyName: string,
    currentValue: string,
    propertyKind: "condition" | "expression",
  };
  creatorTab: AICreatorTab | string;
  outline?: AIOutline;
  budget: { contextTokens: number, used: number }; // the application's instructions for this context (a registry definition's instructions, max 2000 chars)
  instructions?: string;
}

// The survey context (weak context): the whole survey, for the survey-wide assistant of the toolbar.
export interface AISurveyContext {
  kind: "survey";
  creatorTab: AICreatorTab | string;
  selection?: { address: AIAddress, type: string, name: string, title?: string };
  survey: { json?: any, outline?: AIOutline, truncated: boolean, title?: string, pageCount: number, questionCount: number };
  questionTypes: Array<string>;
  locales: { creator: string, survey: string, editing: string, used: Array<string> };
  budget: { contextTokens: number, used: number }; // the application's instructions for this context (a registry definition's instructions, max 2000 chars)
  instructions?: string;
}

// The property context (strong): one property of one object that is not an expression. currentValue is JSON.
export interface AIPropertyContext {
  kind: "property";
  propertyKind: AIPropertyKind;
  creatorTab: AICreatorTab | string;
  target: {
    address: AIAddress,
    type: string,
    name: string,
    title?: string,
    propertyName: string,
    propertyType: string,
    currentValue: any,
    // text: the locale the author edits; translations go into other locales of the same string
    locale?: string,
  };
  // the owner element's JSON (cut), so the model sees what the property belongs to
  element?: any;
  // the kind's own facts (allowed validator types, mask types, the question's choices, logic action types...)
  kindInfo?: any;
  // questions the value may refer to ({name} in texts, names in logic), cut to the budget
  variables?: Array<{ name: string, type: string, title?: string, choices?: Array<any> }>;
  locales: { creator: string, survey: string, editing: string, used: Array<string> };
  outline?: AIOutline;
  budget: { contextTokens: number, used: number }; // the application's instructions for this context (a registry definition's instructions, max 2000 chars)
  instructions?: string;
}

// The element context (strong, many properties): one question, panel or page with what it contains.
export interface AIElementContext {
  kind: "element";
  creatorTab: AICreatorTab | string;
  element: { address: AIAddress, type: string, name: string, title?: string, json: any };
  survey: { outline?: AIOutline, title?: string, pageCount: number, questionCount: number };
  variables?: Array<{ name: string, type: string, title?: string, choices?: Array<any> }>;
  questionTypes: Array<string>;
  locales: { creator: string, survey: string, editing: string, used: Array<string> };
  budget: { contextTokens: number, used: number }; // the application's instructions for this context (a registry definition's instructions, max 2000 chars)
  instructions?: string;
}

// A row of the proposal card: one changed part of the value (an item, a column, a locale...). The renderer draws
// rows of every kind the same way.
export interface AIPreviewRow {
  label: string;
  before?: string;
  after?: string;
  status: "added" | "removed" | "changed" | "same";
}
// A test value run through a validator or mask by the client (propose_value's tests).
export interface AISampleResult {
  input: string;
  expected: "valid" | "invalid";
  actual: "valid" | "invalid";
  // the mask: the formatted input; the validators: the error text respondents see
  output?: string;
  message?: string;
  ok: boolean;
}

// sec. 6 restrictions
export type AIOperation = "setProperty" | "addElement" | "removeElement" | "moveElement" | "select";
export interface AIRestrictions {
  mode: AIMode;
  scope: { kind: "property", address: AIAddress, property: string } | { kind: "element", address: AIAddress } | { kind: "survey" };
  writableProperties: Array<string>;
  allowedOperations: Array<AIOperation>;
  readOnly: boolean;
  note?: string;
}

// sec. 4.1 tool schema
export type AIToolKind = "read" | "write" | "navigate" | "conversation" | "instructions";
export interface AIToolSchema {
  name: string;
  description: string;
  side: "client" | "server";
  kind: AIToolKind;
  modes: Array<AIMode>;
  contextTypes: Array<AIContextType>;
  inputSchema: any;
  outputSchema?: any;
  caps: { [name: string]: number };
}

// sec. 8.2 manifest (the part the browser carries)
export interface AIBundleLimits { maxSteps: number, maxLoadsPerStep: number, caps: { [name: string]: number } }
export interface AIBundleContext {
  root: string;
  always: Array<string>;
  loadable: { [name: string]: string };
  tools: Array<string>;
  // files the server adds to the system prompt by a field of the request's context (property: one per propertyKind)
  variants?: { key: string, files: { [value: string]: string } };
  // overrides of the manifest limits for this context
  limits?: { maxSteps?: number, maxLoadsPerStep?: number, caps?: { [name: string]: number } };
}
export interface AIBundleManifest {
  bundleVersion: string;
  protocol: Array<string>;
  creatorRange: string;
  guideVersion: string;
  contexts: { [contextType: string]: AIBundleContext };
  limits: AIBundleLimits;
  hashes: { [path: string]: string };
}

export type AIListedQuestion = IExpressionVariable & { address: AIAddress };
