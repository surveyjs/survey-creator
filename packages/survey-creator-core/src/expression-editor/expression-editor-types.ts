import { Base, IFunctionParameter, ILocalizableOwner, SurveyModel } from "survey-core";
import { ISurveyCreatorOptions } from "../creator-settings";

// The editor's public types. expression-editor.ts exports them again, so the package exports what it always did.

export interface IExpressionEditorOwner {
  // the edited survey (creator.survey), not the property grid survey
  survey: SurveyModel;
  // the object that holds the property: a question, a column, an item value, a trigger, ...
  obj: Base;
  propertyName: string;
  // prop.type === "condition"
  isCondition: boolean;
  // the creator: the validate* options, useElementTitles, readOnly and the events
  options: ISurveyCreatorOptions;
}

export type ExpressionSuggestionItemKind = "variable" | "element" | "function" | "operator" | "keyword" | "value";
// elements: the names an element property reference ({$q1.visible}) starts with
export type ExpressionSuggestionsKind = "variables" | "elements" | "identifiers" | "operators" | "values";

// A function as the suggestions and the function picker describe it, built once from its registration
export interface IExpressionFunctionDescription {
  name: string;
  // the name and the parameters, without the return type: "iif(condition: boolean, valueIfTrue, valueIfFalse)".
  // Not set when the registration does not list the parameters: they are unknown.
  signature?: string;
  description?: string;
  // text: the parameter as the signature shows it ("...values", "format?: string")
  parameters: Array<{ name: string, text: string, description?: string }>;
  returnType?: string;
  // the localized line for returnType ("Returns: number"); not set without a returnType
  resultText?: string;
}

export interface IExpressionSuggestion {
  id: string;
  title: string;
  insertText: string;
  kind: ExpressionSuggestionItemKind;
  // an operator's description
  description?: string;
  // a function: its full description
  functionDescription?: IExpressionFunctionDescription;
  // a variable: the title path of its question or column, when it differs from its name
  variableTitle?: string;
  // a variable: the element whose markdown renders variableTitle (the survey's onTextMarkdown), as the designer
  // renders the title: its question, or the survey
  variableTitleOwner?: ILocalizableOwner;
  // dimmed after the title: a variable's name, a value's literal. A function's row shows its name only.
  detail?: string;
  // the icon before the title in the suggestions: a function's and an operator's
  iconName?: string;
  // where the caret goes in insertText; its end when not set
  caretOffset?: number;
}

export interface IExpressionSuggestions {
  kind: ExpressionSuggestionsKind;
  // the range accepting an item replaces
  from: number;
  to: number;
  items: Array<IExpressionSuggestion>;
}

export interface IExpressionSignatureHelp {
  name: string;
  signature: string;
  description?: string;
  parameters: Array<IFunctionParameter>;
  // each parameter as the signature shows it: "...values", "format?: string"
  parameterTexts: Array<string>;
  returnType?: string;
  // the parameter the caret is in; a rest parameter takes every index from its own on
  parameterIndex: number;
}

export interface IExpressionProblemFix {
  title: string;
  // the whole text with the fix applied
  text: string;
}

export interface IExpressionProblem {
  start: number;
  end: number;
  message: string;
  fixes: Array<IExpressionProblemFix>;
}

export interface IExpressionEditorKeyEvent {
  key: string;
  ctrlKey?: boolean;
  metaKey?: boolean;
  altKey?: boolean;
  shiftKey?: boolean;
  isComposing?: boolean;
  keyCode?: number;
  nativeEvent?: { isComposing?: boolean };
}

export interface IExpressionInsertOptions {
  // the range to replace; the selection when not set
  from?: number;
  to?: number;
  // where the caret goes in the inserted text; its end when not set
  caretOffset?: number;
  // false: the text stays in progress, as a typed one, and the host commits it later (a picker's choice)
  commit?: boolean;
}
