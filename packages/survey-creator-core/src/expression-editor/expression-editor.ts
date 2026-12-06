import {
  Action, ActionContainer, Base, ConditionsParser, EventBase, ExpressionErrorType, FunctionFactory, IAction, IFunctionParameter,
  IFunctionRegistration, ListModel, PopupModel, Question, Scope, SurveyModel, createDropdownActionModel, getConditionOperatorNames,
  getExpressionFunctions, getExpressionOperators, getExpressionScopePrefix, isQuestionTypeInList, property,
  IExpressionContextOperator
} from "survey-core";
import { ISurveyCreatorOptions } from "../creator-settings";
import { editorLocalization, getLocString } from "../editorLocalization";
import { buildConditionQuestionList } from "../property-grid/condition-question-list";
import { creatorInternalFunctions, getCellChoices, getMatrixEntryCellQuestion, isItemConditionSite } from "../expression-assistant/expression-context";
import { levenshteinDistance } from "../utils/utils";
import {
  getExpressionOperatorSpellings, getTokenVariableName, getVariableDelimiters, IExpressionOperatorSpellings, IExpressionToken,
  isClosedString, isClosedVariable, isWordChar, tokenizeExpression
} from "./expression-tokens";
import { validateExpressionText } from "./expression-validation";
import { ExpressionResultSurvey, IExpressionResultData, formatExpressionResult } from "./expression-result";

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

export type ExpressionSuggestionItemKind = "variable" | "function" | "operator" | "keyword" | "value";
export type ExpressionSuggestionsKind = "variables" | "identifiers" | "operators" | "values";

export interface IExpressionSuggestion {
  id: string;
  title: string;
  insertText: string;
  kind: ExpressionSuggestionItemKind;
  description?: string;
  detail?: string;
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
}

interface ISuggestionEntry {
  item: IExpressionSuggestion;
  // lower-cased texts the filter matches
  keys: Array<string>;
}

interface ICaretContext {
  kind: ExpressionSuggestionsKind;
  from: number;
  to: number;
  filter: string;
  variable?: IExpressionToken;
  listedValues?: Array<string>;
  wrapInArray?: boolean;
  // the caret is right after the start delimiter of a variable
  isVariableStart?: boolean;
}

const maxSuggestionCount = 50;
// the result runs again when the text has not changed for this long while the list is open
const resultDelay = 300;
const maxFixCount = 3;
// operators the right side of which is a choice value
const valueOperators = ["equal", "notequal", "contains", "notcontains", "anyof", "noneof", "allof"];
const arrayOperators = ["anyof", "noneof", "allof"];
// characters that end a variable name being typed before its end delimiter
const nameStopChars = "{}(),'\"=!<>+*/%^&|";

// A parameter as survey-core's getSignature (ai/expression-context.ts) writes it in the functions' signatures.
// A copy until survey-core exports a formatter.
function formatParameter(p: IFunctionParameter): string {
  return (p.isRest ? "..." : "") + p.name + (p.optional ? "?" : "") + (!!p.type ? ": " + p.type : "");
}

export class ExpressionEditorModel extends Base {
  private textValue: string = "";
  private tokensValue: Array<IExpressionToken>;
  private tokensText: string;
  private spellingsValue: IExpressionOperatorSpellings;
  private validatedText: string;
  // the lists of one popup opening
  private variableEntries: Array<ISuggestionEntry>;
  private variableQuestions: { [name: string]: Question };
  private functionEntries: Array<ISuggestionEntry>;
  private identifierEntries: Array<ISuggestionEntry>;
  private operatorsValue: Array<IExpressionContextOperator>;
  // per variable name, lower-cased: its operators and its raw choice values
  private variableOperators: { [name: string]: Array<ISuggestionEntry> };
  private variableChoices: { [name: string]: Array<{ value: any, text: string }> };
  private registrations: { [name: string]: IFunctionRegistration };
  // the context the suggestions are shown for; the popup is hidden while nothing matches
  private activeContext: ICaretContext;
  // the context the user closed the list in (Esc): typing there does not open it again
  private dismissedKey: string;
  // the popup hides because nothing matches: the suggestions stay active
  private hidingForNoItems = new Scope();
  private suggestionsListValue: ListModel<Action>;
  private suggestionsPopupValue: PopupModel;
  private toolbarValue: ActionContainer;
  // the survey copy the result runs in: kept from the first run until the input loses the focus, so
  // the lists opening as the user types reuse it
  private resultSurvey: ExpressionResultSurvey;
  private resultForText: string;
  private resultTimer: ReturnType<typeof setTimeout>;

  public onTextChanged: EventBase<ExpressionEditorModel, { text: string, selectionStart: number, selectionEnd: number }> =
    this.addEvent<ExpressionEditorModel, { text: string, selectionStart: number, selectionEnd: number }>();

  @property({ defaultValue: 0 }) selectionStart: number;
  @property({ defaultValue: 0 }) selectionEnd: number;
  @property({ defaultValue: false, onSet: (val: boolean, target: ExpressionEditorModel) => target.onReadOnlyChanged() }) readOnly: boolean;
  @property({ defaultValue: [] }) problems: Array<IExpressionProblem>;
  // the line under the open suggestions: the expression's result
  @property() resultText: string;

  constructor(public owner: IExpressionEditorOwner) {
    super();
    const options = owner.options;
    this.readOnly = !!options && (!!options.readOnly || owner.isCondition && options.logicAllowTextEditExpressions === false);
  }
  public getType(): string {
    return "expressioneditor";
  }
  public get text(): string {
    return this.textValue;
  }
  public get tokens(): Array<IExpressionToken> {
    if (this.tokensText !== this.textValue || !this.tokensValue) {
      this.tokensValue = tokenizeExpression(this.textValue, this.spellings);
      this.tokensText = this.textValue;
    }
    return this.tokensValue;
  }
  private get spellings(): IExpressionOperatorSpellings {
    if (!this.spellingsValue)this.spellingsValue = getExpressionOperatorSpellings();
    return this.spellingsValue;
  }

  // The renderer calls it on every input. Typing may open, filter or close the suggestions.
  public setText(text: string, caret?: number): void {
    text = text || "";
    const oldText = this.textValue;
    const oldCaret = this.selectionStart;
    this.textValue = text;
    if (caret === undefined) caret = text.length;
    this.setCaretCore(caret, caret);
    if (oldText === text) {
      this.updateSuggestionsOnCaret();
      return;
    }
    this.updateSuggestionsOnTyping(this.getTypedText(oldText, oldCaret, text, this.selectionStart));
    if (this.isSuggestionsVisible && this.resultForText !== text)this.scheduleResult();
  }
  // A text set from outside (the question's value): no suggestions for it, the caret at its end
  public resetText(text: string): void {
    this.closeSuggestions();
    this.dismissedKey = undefined;
    this.textValue = text || "";
    this.setCaretCore(this.textValue.length);
  }
  public setCaret(start: number, end?: number): void {
    this.setCaretCore(start, end);
    this.updateSuggestionsOnCaret();
  }
  private setCaretCore(start: number, end?: number): void {
    const len = this.textValue.length;
    start = Math.max(0, Math.min(len, start || 0));
    end = end === undefined ? start : Math.max(start, Math.min(len, end));
    this.selectionStart = start;
    this.selectionEnd = end;
  }
  // The text typed at the caret, when the change is an insertion there
  private getTypedText(oldText: string, oldCaret: number, newText: string, newCaret: number): string {
    const count = newText.length - oldText.length;
    if (count <= 0 || newCaret - count < 0) return undefined;
    const start = newCaret - count;
    if (newText.substring(0, start) !== oldText.substring(0, start)) return undefined;
    if (newText.substring(newCaret) !== oldText.substring(start)) return undefined;
    return newText.substring(start, newCaret);
  }

  public insert(text: string, options?: IExpressionInsertOptions): void {
    if (this.readOnly) return;
    text = text || "";
    const from = options?.from !== undefined ? options.from : this.selectionStart;
    const to = options?.to !== undefined ? options.to : this.selectionEnd;
    const caretOffset = options?.caretOffset !== undefined ? options.caretOffset : text.length;
    const newText = this.textValue.substring(0, from) + text + this.textValue.substring(to);
    this.textValue = newText;
    this.setCaretCore(from + caretOffset);
    this.closeSuggestions();
    this.onTextChanged.fire(this, { text: newText, selectionStart: this.selectionStart, selectionEnd: this.selectionEnd });
  }

  // Suggestions
  public getSuggestions(): IExpressionSuggestions {
    if (this.readOnly) return undefined;
    const context = this.getCaretContext(false);
    const items = !!context ? this.getContextItems(context) : [];
    return items.length > 0 ? { kind: context.kind, from: context.from, to: context.to, items: items } : undefined;
  }
  public get suggestionsList(): ListModel<Action> {
    if (!this.suggestionsListValue) {
      this.suggestionsListValue = new ListModel<Action>(<any>{
        items: [],
        onSelectionChanged: (action: Action) => this.acceptSuggestion(action.data),
        allowSelection: false,
        searchEnabled: false,
        listRole: "listbox",
        listItemRole: "option",
        locOwner: this.owner.options
      });
    }
    return this.suggestionsListValue;
  }
  public get suggestionsPopup(): PopupModel {
    if (!this.suggestionsPopupValue) {
      this.suggestionsPopupValue = new PopupModel("sv-list", { model: this.suggestionsList }, {
        // sv-dropdown-popup: the popup's root takes no room, so it does not cover the page with a click-outside layer
        showPointer: false, cssClass: "svc-expression-editor__suggestions sv-dropdown-popup",
        // the renderers make the caret's line the target: "center" with the fixed mode opens the list at the
        // caret, under the line or above it when there is no room, and narrows it at the window's edge
        horizontalPosition: "center"
      });
      this.suggestionsPopupValue.positionMode = "fixed";
      // the textarea keeps the focus while the list is open: neither the list nor the popup takes it
      this.suggestionsPopupValue.isFocusedContent = false;
      this.suggestionsPopupValue.isFocusedContainer = false;
      // A hide ends after its animation, and PopupModel.onHiding then refreshes the list, which drops
      // its focused row. When the list has opened again by then (" " closed it, "{" opened it), the
      // new list keeps its focused row.
      const popup = this.suggestionsPopupValue;
      const onHiding = popup.onHiding;
      popup.onHiding = () => {
        if (!popup.isVisible) onHiding.call(popup);
      };
      this.suggestionsPopupValue.onVisibilityChanged.add((_, options: { isVisible: boolean }) => {
        if (!options.isVisible)this.clearResult();
        // hidden from outside (a click elsewhere): the suggestions end
        if (!options.isVisible && !this.hidingForNoItems.isActive)this.closeSuggestions();
      });
    }
    return this.suggestionsPopupValue;
  }
  public get isSuggestionsVisible(): boolean {
    return !!this.suggestionsPopupValue && this.suggestionsPopupValue.isVisible;
  }
  // Ctrl+Space: opens the list wherever the caret is
  public requestSuggestions(): boolean {
    if (this.readOnly) return false;
    this.closeSuggestions();
    const context = this.getCaretContext(true);
    if (!context) return false;
    this.dismissedKey = undefined;
    return this.showSuggestions(context);
  }
  public closeSuggestions(): void {
    const isActive = !!this.activeContext;
    this.activeContext = undefined;
    if (this.isSuggestionsVisible)this.suggestionsPopup.hide();
    if (isActive)this.releaseLists();
    this.clearResult();
  }
  // Accepts the item, or the focused item of the list
  public acceptSuggestion(item?: IExpressionSuggestion): void {
    if (this.readOnly) return;
    const context = this.activeContext || this.getCaretContext(true);
    if (!item && this.isSuggestionsVisible) {
      const focused = this.suggestionsList.focusedItem || this.suggestionsList.visibleItems[0];
      item = !!focused ? focused.data : undefined;
    }
    if (!item || !context) return;
    const text = this.textValue;
    let insertText = item.insertText;
    let caretOffset = item.caretOffset;
    if (item.kind === "function" && text[context.to] === "(") {
      // the call is there already: rename it and step into its parentheses
      insertText = item.title;
      caretOffset = insertText.length + 1;
    }
    if (item.kind === "operator") {
      if (/\s/.test(text[context.to] || "") && /\s$/.test(insertText)) {
        insertText = insertText.substring(0, insertText.length - 1);
        caretOffset = insertText.length + 1;
      }
      if (context.from > 0 && !/\s/.test(text[context.from - 1])) {
        insertText = " " + insertText;
        if (caretOffset !== undefined) caretOffset++;
      }
    }
    this.insert(insertText, { from: context.from, to: context.to, caretOffset: caretOffset });
    if (item.kind === "operator") {
      // an operator that takes values: show the values
      const next = this.getCaretContext(false);
      if (!!next && next.kind === "values")this.showSuggestions(next);
    }
  }
  // Makes the context active and shows its items. The lists are built once per activation: a
  // context without matches stays active with the popup hidden, so typing on reuses them.
  private showSuggestions(context: ICaretContext): boolean {
    if (!this.activeContext)this.releaseLists();
    this.activeContext = context;
    const items = this.getContextItems(context);
    if (items.length === 0) {
      if (this.isSuggestionsVisible)this.hidingForNoItems.run(() => this.suggestionsPopup.hide());
      return false;
    }
    const list = this.suggestionsList;
    const prevCount = list.actions.length;
    list.setItems(items.map(item => <IAction>{ id: item.id, title: item.title, data: item }));
    list.flushUpdates();
    // the rows' ids are for aria-activedescendant: a name or a value may hold a space, an index may not
    if (!!list.elementId) list.actions.forEach((action, index) => action.elementId = list.elementId + "_" + index);
    if (!this.isSuggestionsVisible) {
      // a new opening: the line is there when the list first shows
      this.runResult();
      this.suggestionsPopup.show();
    } else if (prevCount !== list.actions.length) {
      // a list that had to be shorter where it opened keeps that height: it is measured again
      this.suggestionsPopup.recalculatePositionAfterRender(true);
    }
    list.focusedItem = list.actions[0];
    return true;
  }
  private updateSuggestionsOnCaret(): void {
    if (!this.activeContext) return;
    const context = this.getCaretContext(false);
    if (this.isSameContext(context))this.showSuggestions(context);
    else this.closeSuggestions();
  }
  private updateSuggestionsOnTyping(typed: string): void {
    if (this.readOnly) return;
    const context = this.getCaretContext(false);
    if (!!this.activeContext && this.isSameContext(context)) {
      this.showSuggestions(context);
      return;
    }
    this.closeSuggestions();
    if (!context) return;
    const key = this.getContextKey(context);
    if (key === this.dismissedKey) return;
    this.dismissedKey = undefined;
    if (this.isTrigger(context, typed))this.showSuggestions(context);
  }
  // What a list is for: its kind and where it starts; the values and operators of one variable
  private getContextKey(context: ICaretContext): string {
    return context.kind + ":" + (!!context.variable ? context.variable.start : context.from);
  }
  private isSameContext(context: ICaretContext): boolean {
    return !!context && !!this.activeContext && this.getContextKey(context) === this.getContextKey(this.activeContext);
  }
  // When the list opens on its own: after the start delimiter of a variable, after two identifier
  // characters, after an operator that takes choice values (or the first space after it)
  private isTrigger(context: ICaretContext, typed: string): boolean {
    if (!typed) return false;
    const last = typed[typed.length - 1];
    if (context.kind === "variables" && context.isVariableStart) return true;
    if (context.filter.length >= 2 && isWordChar(last)) return true;
    if (context.kind !== "values" || !!context.filter) return false;
    if (!!typed.trim()) return true;
    const prev = this.getPrevSignificant(this.selectionStart);
    return !!prev && prev.end === this.selectionStart - typed.length;
  }

  private getCaretContext(explicit: boolean): ICaretContext {
    const text = this.textValue;
    const caret = this.selectionStart;
    const tokens = this.tokens;
    const delimiters = getVariableDelimiters();
    for (let i = 0; i < tokens.length; i++) {
      const t = tokens[i];
      if (t.start >= caret) break;
      if (t.type === "variable") {
        const nameStart = t.start + delimiters.start.length;
        const isClosed = isClosedVariable(t);
        const nameEnd = isClosed ? t.end - delimiters.end.length : t.end;
        if (caret < nameStart || caret > nameEnd) continue;
        return {
          kind: "variables", from: t.start, to: isClosed ? t.end : this.getNameEnd(caret, t.end),
          filter: text.substring(nameStart, caret).replace(/^\s+/, ""), isVariableStart: caret === nameStart
        };
      }
      if (t.type === "string" && (t.text[0] === "'" || t.text[0] === "\"") && (caret < t.end || !isClosedString(t))) {
        const valueContext = this.getValueContext(t.start);
        if (!valueContext) return undefined;
        valueContext.from = t.start;
        valueContext.to = t.end;
        valueContext.filter = text.substring(t.start + 1, caret);
        return valueContext;
      }
    }
    let wordStart = caret;
    while(wordStart > 0 && isWordChar(text[wordStart - 1])) wordStart--;
    let wordEnd = caret;
    while(wordEnd < text.length && isWordChar(text[wordEnd])) wordEnd++;
    const prefix = text.substring(wordStart, caret);
    const valueContext = this.getValueContext(wordStart);
    if (!!valueContext) {
      valueContext.from = wordStart;
      valueContext.to = wordEnd;
      valueContext.filter = prefix;
      return valueContext;
    }
    if (!!prefix && /[0-9]/.test(prefix[0])) return undefined;
    const prev = this.getPrevSignificant(wordStart);
    if (!!prev && isClosedVariable(prev)) {
      return { kind: "operators", from: wordStart, to: wordEnd, filter: prefix, variable: prev };
    }
    if (!prefix && !explicit && !!this.getCallAt(caret)) return undefined;
    return { kind: "identifiers", from: wordStart, to: wordEnd, filter: prefix };
  }
  // The end of a variable name typed before its end delimiter
  private getNameEnd(pos: number, max: number): number {
    const text = this.textValue;
    while(pos < max && !/\s/.test(text[pos]) && nameStopChars.indexOf(text[pos]) < 0) pos++;
    return pos;
  }
  private getSignificantTokens(): Array<IExpressionToken> {
    return this.tokens.filter(t => t.type !== "whitespace");
  }
  private getPrevSignificant(pos: number): IExpressionToken {
    const tokens = this.getSignificantTokens();
    let res: IExpressionToken = undefined;
    for (let i = 0; i < tokens.length && tokens[i].end <= pos; i++) res = tokens[i];
    return res;
  }
  private getOperatorName(token: IExpressionToken): string {
    if (!token || token.type !== "operator") return undefined;
    const spellings = this.spellings;
    const word = spellings.words[token.text.toLowerCase()];
    if (!!word) return word;
    const symbol = spellings.symbols.filter(s => s.spelling === token.text)[0];
    return !!symbol ? symbol.name : undefined;
  }
  // The variable and the operator before pos, when a choice value goes there:
  // "{q} = |", "{q} anyof [|", "{q} anyof ['a', |]"
  private getValueContext(pos: number): ICaretContext {
    const tokens = this.getSignificantTokens();
    let index = -1;
    for (let i = 0; i < tokens.length && tokens[i].end <= pos; i++) index = i;
    if (index < 0) return undefined;
    let wrapInArray = false;
    let listedValues: Array<string> = [];
    let opIndex = index;
    const t = tokens[index];
    if (t.text === "[" || t.type === "punctuation") {
      let depth = 0;
      let open = index;
      for (; open >= 0; open--) {
        const tk = tokens[open];
        if (tk.text === "]") depth++;
        else if (tk.text === "[") {
          if (depth === 0) break;
          depth--;
        } else if (tk.text === "(" || tk.text === ")") return undefined;
      }
      if (open < 0) return undefined;
      opIndex = open - 1;
      listedValues = this.getListedValues(tokens, open, pos);
    }
    const opName = this.getOperatorName(tokens[opIndex]);
    if (valueOperators.indexOf(opName) < 0) return undefined;
    const variable = tokens[opIndex - 1];
    if (!isClosedVariable(variable)) return undefined;
    if (opIndex === index && arrayOperators.indexOf(opName) > -1) wrapInArray = true;
    return { kind: "values", from: pos, to: pos, filter: "", variable: variable, listedValues: listedValues, wrapInArray: wrapInArray };
  }
  // The values of the array that starts at tokens[open], except the one being typed at pos
  private getListedValues(tokens: Array<IExpressionToken>, open: number, pos: number): Array<string> {
    const res: Array<string> = [];
    let depth = 0;
    for (let i = open + 1; i < tokens.length; i++) {
      const t = tokens[i];
      if (t.text === "[") depth++;
      if (t.text === "]") {
        if (depth === 0) break;
        depth--;
      }
      if (depth > 0 || t.start <= pos && pos <= t.end) continue;
      if (t.type === "string" || t.type === "number" || t.type === "keyword") res.push(unquote(t.text).toLowerCase());
    }
    return res;
  }

  private getContextItems(context: ICaretContext): Array<IExpressionSuggestion> {
    if (context.kind === "variables") return filterEntries(this.getVariableEntries(), context.filter);
    if (context.kind === "identifiers") return filterEntries(this.getIdentifierEntries(), context.filter);
    if (context.kind === "operators") return filterEntries(this.getOperatorEntries(context.variable), context.filter);
    return filterEntries(this.getValueEntries(context), context.filter);
  }
  private getVariableEntries(): Array<ISuggestionEntry> {
    if (!this.variableEntries)this.buildVariables();
    return this.variableEntries;
  }
  // The question that holds the variable's value: a matrix entry ({row.col}, {m[0].col}) names the
  // matrix in the condition list, its value is the column's cell
  private getVariableQuestion(token: IExpressionToken): Question {
    const question = this.getEntryQuestion(token);
    return getMatrixEntryCellQuestion(question, getTokenVariableName(token)) || question;
  }
  private getEntryQuestion(token: IExpressionToken): Question {
    if (!this.variableQuestions)this.buildVariables();
    return this.variableQuestions[getTokenVariableName(token).toLowerCase()];
  }
  private buildVariables(): void {
    const owner = this.owner;
    const options = owner.options;
    const hash: { [name: string]: Question } = {};
    const entries = buildConditionQuestionList(owner.survey, owner.obj, owner.propertyName, null, options, undefined, hash,
      (name: string) => options?.variablePresetsModel?.getVariableQuestion(name));
    const delimiters = getVariableDelimiters();
    const res: Array<ISuggestionEntry> = [];
    const createEntry = (name: string, title: string): ISuggestionEntry => {
      const item: IExpressionSuggestion = { id: "variable:" + name, title: title || name, insertText: delimiters.start + name + delimiters.end, kind: "variable" };
      if (item.title !== name) item.detail = name;
      return { item: item, keys: [item.title.toLowerCase(), name.toLowerCase()] };
    };
    if (isItemConditionSite(owner.obj, owner.propertyName)) {
      res.push(createEntry(getExpressionScopePrefix("item"), undefined));
    }
    entries.forEach(entry => {
      if (!entry.value) return;
      res.push(createEntry(entry.value, entry.text));
    });
    this.variableEntries = res;
    this.variableQuestions = {};
    Object.keys(hash).forEach(name => this.variableQuestions[name.toLowerCase()] = hash[name]);
  }
  private getFunctionEntries(): Array<ISuggestionEntry> {
    if (!this.functionEntries) {
      this.functionEntries = getExpressionFunctions(creatorInternalFunctions).map(fn => {
        const reg = this.getRegistration(fn.name);
        const hasNoParameters = !!reg && Array.isArray(reg.parameters) && reg.parameters.length === 0;
        const item: IExpressionSuggestion = {
          id: "function:" + fn.name, title: fn.name, insertText: fn.name + "()", kind: "function",
          caretOffset: fn.name.length + (hasNoParameters ? 2 : 1)
        };
        if (!!fn.signature) item.detail = fn.signature;
        if (!!fn.description) item.description = fn.description;
        return { item: item, keys: [fn.name.toLowerCase()] };
      });
    }
    return this.functionEntries;
  }
  private getIdentifierEntries(): Array<ISuggestionEntry> {
    if (!this.identifierEntries) {
      const res = [].concat(this.getFunctionEntries());
      this.getOperators().forEach(op => {
        const word = op.spellings.filter(s => /^[a-zA-Z_]+$/.test(s))[0];
        if (!word) return;
        res.push(this.createOperatorEntry(op, word));
      });
      ["true", "false"].forEach(word => {
        res.push({ item: { id: "keyword:" + word, title: word, insertText: word, kind: "keyword" }, keys: [word] });
      });
      this.identifierEntries = res;
    }
    return this.identifierEntries;
  }
  private getOperators(): Array<IExpressionContextOperator> {
    if (!this.operatorsValue)this.operatorsValue = getExpressionOperators();
    return this.operatorsValue;
  }
  private createOperatorEntry(op: IExpressionContextOperator, spelling: string): ISuggestionEntry {
    const item: IExpressionSuggestion = { id: "operator:" + op.name, title: spelling, insertText: spelling + " ", kind: "operator" };
    const description = editorLocalization.getString("op." + op.name);
    if (!!description && description !== "op." + op.name) item.description = description;
    return { item: item, keys: op.spellings.map(s => s.toLowerCase()) };
  }
  // The operators the question of the variable takes; every operator for an unknown variable
  private getOperatorEntries(variable: IExpressionToken): Array<ISuggestionEntry> {
    if (!this.variableOperators)this.variableOperators = {};
    const key = getTokenVariableName(variable).toLowerCase();
    if (!this.variableOperators[key])this.variableOperators[key] = this.createOperatorEntries(variable);
    return this.variableOperators[key];
  }
  private createOperatorEntries(variable: IExpressionToken): Array<ISuggestionEntry> {
    const question = this.getVariableQuestion(variable);
    const type = !!question && !!question.getType ? question.getType() : undefined;
    const conditionOperators = getConditionOperatorNames();
    const options = this.owner.options;
    return this.getOperators().filter(op => {
      if (op.name === "negate") return false;
      let res = isQuestionTypeInList(type, op.questionTypes);
      if (!!question && !!options && conditionOperators.indexOf(op.name) > -1) {
        res = options.isConditionOperatorEnabled(getTokenVariableName(variable), question, op.name, res);
      }
      return res;
    }).map(op => this.createOperatorEntry(op, op.spellings[0]));
  }
  // The items are made on each call: quoting and the brackets depend on the caret. The choices are
  // read once per list.
  private getValueEntries(context: ICaretContext): Array<ISuggestionEntry> {
    if (!this.variableChoices)this.variableChoices = {};
    const key = getTokenVariableName(context.variable).toLowerCase();
    if (!this.variableChoices[key])this.variableChoices[key] = this.getVariableChoices(context.variable);
    const values = this.variableChoices[key];
    const listed = context.listedValues || [];
    return values.filter(choice => listed.indexOf(String(choice.value).toLowerCase()) < 0).map(choice => {
      const valueText = String(choice.value);
      const quoted = quoteValue(choice.value);
      const title = !!choice.text ? String(choice.text) : valueText;
      const item: IExpressionSuggestion = {
        id: "value:" + valueText, title: title, insertText: context.wrapInArray ? "[" + quoted + "]" : quoted, kind: "value"
      };
      if (context.wrapInArray) item.caretOffset = item.insertText.length - 1;
      if (title !== valueText) item.detail = quoted;
      return { item: item, keys: [title.toLowerCase(), valueText.toLowerCase()] };
    });
  }
  private getVariableChoices(variable: IExpressionToken): Array<{ value: any, text: string }> {
    const question: any = this.getVariableQuestion(variable);
    if (!question || !question.getType) return [];
    let values: Array<{ value: any, text: string }> = [];
    if (question.getType() === "boolean") {
      values = [question.valueTrue, question.valueFalse].map((val, index) => {
        const value = val !== undefined && val !== null && val !== "" ? val : index === 0;
        return { value: value, text: String(value) };
      });
    } else {
      values = getCellChoices(this.getEntryQuestion(variable), question) || [];
    }
    return values;
  }
  private getRegistration(name: string): IFunctionRegistration {
    if (!this.registrations) {
      this.registrations = {};
      FunctionFactory.Instance.getRegistrations().forEach(reg => {
        if (creatorInternalFunctions.indexOf(reg.name) < 0)this.registrations[reg.name] = reg;
      });
    }
    // function names are case-sensitive, as in FunctionFactory.hasFunction
    return this.registrations[name || ""];
  }
  // Drops the lists and the last validation, so the next popup opening and the next validate() build
  // them again. The model does not watch the survey: its host calls this when the survey changes.
  public invalidateLists(): void {
    this.releaseLists();
    this.validatedText = undefined;
    this.releaseResultSurvey();
  }
  private releaseLists(): void {
    this.variableEntries = undefined;
    this.variableQuestions = undefined;
    this.functionEntries = undefined;
    this.identifierEntries = undefined;
    this.operatorsValue = undefined;
    this.variableOperators = undefined;
    this.variableChoices = undefined;
    this.registrations = undefined;
    this.spellingsValue = undefined;
  }
  private isAnyPopupVisible(): boolean {
    return this.isSuggestionsVisible || !!this.toolbarValue && this.toolbarValue.actions.some(a => !!a.popupModel && a.popupModel.isVisible);
  }

  // The result: one run per list opening and per settled text change, never per key
  private get canShowResult(): boolean {
    const options = this.owner.options;
    return !this.readOnly && !!options && !!options.expressionsValidateSyntax && !!this.owner.obj && !!this.owner.survey;
  }
  private scheduleResult(): void {
    this.cancelResultTimer();
    this.resultTimer = setTimeout(() => {
      this.resultTimer = undefined;
      if (this.isSuggestionsVisible && this.resultForText !== this.textValue)this.runResult();
    }, resultDelay);
  }
  private runResult(): void {
    this.cancelResultTimer();
    const text = this.textValue;
    this.resultForText = text;
    if (!this.canShowResult || !text.trim()) {
      this.resultText = undefined;
      return;
    }
    if (!this.resultSurvey)this.resultSurvey = new ExpressionResultSurvey(this.owner.survey, this.getPreviewData());
    const owner = this.owner;
    const result = this.resultSurvey.run(text, owner.obj, owner.propertyName, owner.isCondition);
    const hadLine = !!this.resultText;
    this.resultText = formatExpressionResult(result, this.resultSurvey.isDefaultAnswers);
    // the open list got or lost a line: it is measured again
    if (this.isSuggestionsVisible && hadLine !== !!this.resultText)this.suggestionsPopup.recalculatePositionAfterRender(true);
  }
  // The answers of the last Preview run, read through the test plugin; none: the default answers
  private getPreviewData(): IExpressionResultData {
    const creator: any = this.owner.options;
    const plugin = !!creator && typeof creator.getPlugin === "function" ? creator.getPlugin("test") : undefined;
    return !!plugin && typeof plugin.getPreviewData === "function" ? plugin.getPreviewData() : undefined;
  }
  private cancelResultTimer(): void {
    if (this.resultTimer !== undefined) clearTimeout(this.resultTimer);
    this.resultTimer = undefined;
  }
  private clearResult(): void {
    this.cancelResultTimer();
    this.resultForText = undefined;
    this.resultText = undefined;
  }
  // The input lost the focus: the survey copy goes. The next focus makes a new one with the survey and
  // the Preview answers of then.
  public releaseResultSurvey(): void {
    if (!!this.resultSurvey)this.resultSurvey.dispose();
    this.resultSurvey = undefined;
  }

  // Signature help
  public getSignatureHelp(): IExpressionSignatureHelp {
    const call = this.getCallAt(this.selectionStart);
    if (!call) return undefined;
    const reg = this.getRegistration(call.name);
    if (!reg) return undefined;
    const entry = this.getFunctionEntries().filter(e => e.item.title === reg.name)[0];
    const parameters = Array.isArray(reg.parameters) ? reg.parameters.map(p => ({ ...p })) : [];
    let index = call.parameterIndex;
    const last = parameters[parameters.length - 1];
    if (!!last && last.isRest && index >= parameters.length) index = parameters.length - 1;
    const res: IExpressionSignatureHelp = {
      name: reg.name, signature: !!entry && !!entry.item.detail ? entry.item.detail : reg.name + "()", parameters: parameters,
      parameterTexts: parameters.map(p => formatParameter(p)), parameterIndex: index
    };
    // survey-core's signature has no return type when the parameters aren't described
    if (Array.isArray(reg.parameters) && !!reg.returnType) res.returnType = reg.returnType;
    if (!!reg.description) res.description = reg.description;
    return res;
  }
  // The innermost function call whose parentheses hold pos, and the index of the parameter at pos
  private getCallAt(pos: number): { name: string, parameterIndex: number } {
    const tokens = this.getSignificantTokens();
    let depth = 0;
    let commas = 0;
    let i = -1;
    for (let k = 0; k < tokens.length && tokens[k].end <= pos; k++) i = k;
    for (; i >= 0; i--) {
      const t = tokens[i];
      if (t.text === ")" || t.text === "]") depth++;
      else if (t.text === "(" || t.text === "[") {
        if (depth > 0) {
          depth--;
          continue;
        }
        const fn = tokens[i - 1];
        if (t.text === "(" && !!fn && fn.type === "function" && fn.end === t.start) return { name: fn.text, parameterIndex: commas };
        // an array or a group inside the call: the commas so far are its own
        commas = 0;
      } else if (t.type === "punctuation" && depth === 0) commas++;
    }
    return undefined;
  }

  // Problems
  public validate(): Array<IExpressionProblem> {
    const text = this.textValue;
    if (this.validatedText === text) return this.problems;
    this.validatedText = text;
    const isPopupVisible = this.isAnyPopupVisible();
    const problems = this.createProblems(text);
    if (!isPopupVisible)this.releaseLists();
    this.problems = problems;
    return problems;
  }
  private createProblems(text: string): Array<IExpressionProblem> {
    const owner = this.owner;
    const summary = validateExpressionText(owner.obj, owner.propertyName, text, owner.options, owner.isCondition);
    if (!summary) return [];
    if (summary.errorType === ExpressionErrorType.SyntaxError) {
      const range = this.getSyntaxErrorRange();
      return [{ start: range.start, end: range.end, message: summary.message, fixes: [] }];
    }
    if (summary.errorType === ExpressionErrorType.SemanticError) {
      return [{ start: 0, end: text.length, message: summary.message, fixes: [] }];
    }
    const isFunction = summary.errorType === ExpressionErrorType.UnknownFunction;
    const res: Array<IExpressionProblem> = [];
    const keys: Array<string> = [];
    summary.names.forEach(name => {
      // variable names are case-insensitive ({a} and {A} are one name, marked once); function names are not
      const key = isFunction ? (name || "") : (name || "").toLowerCase();
      if (keys.indexOf(key) > -1) return;
      keys.push(key);
      const tokens = this.tokens.filter(t => isFunction ? t.type === "function" && t.text === key
        : t.type === "variable" && getTokenVariableName(t).toLowerCase() === key);
      const message = getLocString(isFunction ? "ed.expressionUnknownFunction" : "ed.expressionUnknownVariable")["format"](name);
      const fixes = this.getNameFixes(name, tokens, isFunction);
      if (tokens.length === 0) {
        res.push({ start: 0, end: text.length, message: message, fixes: fixes });
      }
      tokens.forEach(t => res.push({ start: t.start, end: t.end, message: message, fixes: fixes }));
    });
    return res.sort((a, b) => a.start - b.start);
  }
  // From the parser's error position to the end of the token there. A position in a space moves to
  // the next token; a position at the end of the text marks the last token, so the range is never empty.
  private getSyntaxErrorRange(): { start: number, end: number } {
    const text = this.textValue;
    const parser = new ConditionsParser();
    parser.parseExpression(text);
    const at = !!parser.error ? parser.error.at : undefined;
    if (typeof at !== "number") return { start: 0, end: text.length };
    const pos = Math.min(text.length, toTextOffset(text, at));
    const next = this.getSignificantTokens().filter(t => t.end > pos)[0];
    if (!!next) return { start: Math.max(pos, next.start), end: next.end };
    const prev = this.getPrevSignificant(pos);
    return { start: !!prev ? prev.start : 0, end: text.length };
  }
  private getNameFixes(name: string, tokens: Array<IExpressionToken>, isFunction: boolean): Array<IExpressionProblemFix> {
    if (tokens.length === 0) return [];
    const candidates = isFunction ? this.getFunctionEntries().map(e => e.item.title)
      : this.getVariableEntries().map(e => e.item.id.substring("variable:".length));
    const delimiters = getVariableDelimiters();
    return getNearestNames(name, candidates).map(candidate => {
      let text = this.textValue;
      for (let i = tokens.length - 1; i >= 0; i--) {
        const t = tokens[i];
        const replacement = isFunction ? candidate : delimiters.start + candidate + delimiters.end;
        text = text.substring(0, t.start) + replacement + text.substring(t.end);
      }
      return { title: getLocString("ed.expressionDidYouMean")["format"](candidate), text: text };
    });
  }
  public applyFix(fix: IExpressionProblemFix): void {
    if (!fix || this.readOnly) return;
    const oldText = this.textValue;
    const newText = fix.text;
    let prefix = 0;
    while(prefix < oldText.length && prefix < newText.length && oldText[prefix] === newText[prefix]) prefix++;
    let suffix = 0;
    while(suffix < oldText.length - prefix && suffix < newText.length - prefix &&
      oldText[oldText.length - 1 - suffix] === newText[newText.length - 1 - suffix]) suffix++;
    this.insert(newText.substring(prefix, newText.length - suffix), { from: prefix, to: oldText.length - suffix });
  }

  // Toolbar
  public get toolbar(): ActionContainer {
    if (!this.toolbarValue) {
      this.toolbarValue = new ActionContainer();
      this.toolbarValue.setItems([
        this.createToolbarAction("expression-insert-variable", "icon-codeeditor-24x24", "ed.expressionInsertVariable", () => this.getVariableEntries()),
        this.createToolbarAction("expression-insert-function", "icon-toolbox-expression-24x24", "ed.expressionInsertFunction", () => this.getFunctionEntries())
      ]);
      this.onReadOnlyChanged();
    }
    return this.toolbarValue;
  }
  private createToolbarAction(id: string, iconName: string, titleName: string, getEntries: () => Array<ISuggestionEntry>): IAction {
    let entries: Array<ISuggestionEntry> = [];
    const toActions = (items: Array<IExpressionSuggestion>): Array<IAction> => items.map(item => <IAction>{ id: item.id, title: item.title, data: item });
    const action = createDropdownActionModel({
      id: id, iconName: iconName, iconSize: "auto", title: getLocString(titleName), ariaLabel: getLocString(titleName), showTitle: false,
      visible: !this.readOnly
    }, {
      items: [],
      searchEnabled: true,
      allowSelection: false,
      cssClass: "svc-creator-popup",
      onSelectionChanged: (item: IAction) => {
        const suggestion: IExpressionSuggestion = item.data;
        if (!!suggestion)this.insert(suggestion.insertText, { caretOffset: suggestion.caretOffset });
      },
      // the list holds at most maxSuggestionCount items, filtered here; the list shows all it holds
      onFilterStringChangedCallback: (text: string) => list.setItems(toActions(filterEntries(entries, text))),
      onTextSearchCallback: () => true
    }, <any>this.owner.options);
    const list: ListModel = action.popupModel.contentComponentData.model;
    list.forceShowFilter = true;
    // the popup was created with the list empty, so without the search box: it focuses the search box on show
    action.popupModel.isFocusedContent = true;
    action.popupModel.onVisibilityChanged.add((_, options: { isVisible: boolean }) => {
      if (options.isVisible) {
        this.closeSuggestions();
        this.releaseLists();
        entries = getEntries();
        list.setItems(toActions(filterEntries(entries, list.filterString)));
        list.flushUpdates();
      } else {
        entries = [];
        this.releaseLists();
      }
    });
    return action;
  }
  private onReadOnlyChanged(): void {
    if (this.readOnly) {
      this.closeSuggestions();
      this.releaseResultSurvey();
    }
    if (!this.toolbarValue) return;
    this.toolbarValue.actions.forEach(action => action.visible = !this.readOnly);
  }

  // Keyboard: returns true when the key is handled, so the renderer prevents its default action
  public onKeyDown(event: IExpressionEditorKeyEvent): boolean {
    if (this.readOnly || !event) return false;
    // an IME composition owns its keys (Enter confirms a candidate, the arrows pick one)
    if (event.isComposing || event.keyCode === 229 || !!event.nativeEvent && event.nativeEvent.isComposing) return false;
    const key = event.key;
    if ((key === " " || key === "Spacebar") && (event.ctrlKey || event.metaKey) && !event.altKey) {
      this.requestSuggestions();
      return true;
    }
    if (!this.isSuggestionsVisible) return false;
    const list = this.suggestionsList;
    switch(key) {
      case "ArrowDown":
      case "ArrowUp":
        // Shift+Arrow selects text
        if (event.shiftKey || event.ctrlKey || event.metaKey || event.altKey) return false;
        if (key === "ArrowDown") list.focusNextVisibleItem();
        else list.focusPrevVisibleItem();
        // the focus stays in the input: the list does not scroll by itself
        list.scrollToFocusedItem();
        return true;
      case "Enter":
      case "Tab":
        if (event.shiftKey || event.ctrlKey || event.metaKey || event.altKey) return false;
        this.acceptSuggestion();
        return true;
      case "Escape":
      case "Esc":
        this.dismissedKey = this.getContextKey(this.activeContext);
        this.closeSuggestions();
        return true;
    }
    return false;
  }

  public dispose(): void {
    this.clearResult();
    this.releaseResultSurvey();
    if (!!this.suggestionsPopupValue)this.suggestionsPopupValue.dispose();
    if (!!this.suggestionsListValue)this.suggestionsListValue.dispose();
    if (!!this.toolbarValue) {
      this.toolbarValue.actions.forEach(action => action.dispose());
      this.toolbarValue.dispose();
    }
    this.suggestionsPopupValue = undefined;
    this.suggestionsListValue = undefined;
    this.toolbarValue = undefined;
    this.releaseLists();
    super.dispose();
  }
}

// Case-insensitive "contains", prefix matches first, at most maxSuggestionCount items
function filterEntries(entries: Array<ISuggestionEntry>, filter: string): Array<IExpressionSuggestion> {
  const text = (filter || "").toLowerCase();
  if (!text) return entries.slice(0, maxSuggestionCount).map(e => e.item);
  const prefixed: Array<IExpressionSuggestion> = [];
  const contained: Array<IExpressionSuggestion> = [];
  for (let i = 0; i < entries.length && prefixed.length < maxSuggestionCount; i++) {
    const keys = entries[i].keys;
    if (keys.some(k => k.indexOf(text) === 0)) prefixed.push(entries[i].item);
    else if (keys.some(k => k.indexOf(text) > 0)) contained.push(entries[i].item);
  }
  return prefixed.concat(contained).slice(0, maxSuggestionCount);
}

// Up to maxFixCount names within an edit distance that grows with the name's length, nearest first
function getNearestNames(name: string, candidates: Array<string>): Array<string> {
  const key = (name || "").toLowerCase();
  if (!key) return [];
  const maxDistance = Math.max(1, Math.min(3, Math.floor(key.length / 3)));
  const found: Array<{ name: string, distance: number }> = [];
  candidates.forEach(candidate => {
    if (!candidate || candidate === name || found.some(f => f.name === candidate)) return;
    // a name that differs only in case (IIF for iif) is the nearest
    const distance = levenshteinDistance(key, candidate.toLowerCase());
    if (distance <= maxDistance) found.push({ name: candidate, distance: distance });
  });
  return found.sort((a, b) => a.distance - b.distance).slice(0, maxFixCount).map(f => f.name);
}

// survey-core's string literals know only the \' and \" escapes; any other backslash is a literal
// character, so backslashes must not be escaped (a\b would read back as a\\b)
function quoteValue(value: any): string {
  if (typeof value === "number" || typeof value === "boolean") return String(value);
  return "'" + String(value).replace(/'/g, "\\'") + "'";
}

function unquote(text: string): string {
  const quote = text[0];
  if (quote !== "'" && quote !== "\"") return text;
  let res = text.substring(1);
  if (res[res.length - 1] === quote) res = res.substring(0, res.length - 1);
  return res.replace(/\\(['"])/g, "$1");
}

// survey-core's parser reads multi-character variable delimiters as "{" and "}": maps an offset in
// that text back to the editor's text
function toTextOffset(text: string, at: number): number {
  const delimiters = getVariableDelimiters();
  if (delimiters.start.length === 1 && delimiters.end.length === 1) return at;
  let pos = 0;
  let parsed = 0;
  while(pos < text.length && parsed < at) {
    if (text.startsWith(delimiters.start, pos)) pos += delimiters.start.length;
    else if (text.startsWith(delimiters.end, pos)) pos += delimiters.end.length;
    else pos++;
    parsed++;
  }
  return pos;
}
