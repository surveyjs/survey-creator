import { Action, ActionContainer, Base, EventBase, IAction, ListModel, PopupModel, Scope, property } from "survey-core";
import { getExpressionTokens, IExpressionToken, IExpressionTokens } from "./expression-tokens";
import {
  IExpressionEditorKeyEvent, IExpressionEditorOwner, IExpressionInsertOptions, IExpressionProblem, IExpressionProblemFix,
  IExpressionSignatureHelp, IExpressionSuggestion, IExpressionSuggestions
} from "./expression-editor-types";
import {
  getAcceptedText, getCallAt, getCaretContext, getContextKey, getTypedText, ICaretContext, isSuggestionTrigger
} from "./expression-caret";
import { ExpressionSuggestionSource, ISuggestionEntry } from "./expression-suggestion-source";
import { createSuggestionsList, createSuggestionsPopup, createToolbarListAction, toListActions } from "./expression-popups";
import { createExpressionProblems, getFixChange } from "./expression-problems";
import { ExpressionResultLine } from "./expression-result";
import { ExpressionPickerKind } from "./expression-picker";
import { ExpressionFunctionDetails, updateDetailsExpandedCss } from "./expression-function-details";

export * from "./expression-editor-types";
export * from "./expression-picker";
export * from "./expression-function-details";

// the result runs again when the text has not changed for this long while the list is open
const resultDelay = 300;

export class ExpressionEditorModel extends Base {
  private textValue: string = "";
  private tokensValue: IExpressionTokens;
  private tokensText: string;
  private validatedText: string;
  private source: ExpressionSuggestionSource;
  // the context the suggestions are shown for; the popup is hidden while nothing matches
  private activeContext: ICaretContext;
  // the context the user closed the list in (Esc): typing there does not open it again
  private dismissedKey: string;
  // the popup hides because nothing matches: the suggestions stay active
  private hidingForNoItems = new Scope();
  private suggestionsListValue: ListModel<Action>;
  private suggestionsPopupValue: PopupModel;
  private toolbarValue: ActionContainer;
  private functionDetailsValue: ExpressionFunctionDetails;
  // the answers read for the result stay until the input loses the focus
  private resultLine: ExpressionResultLine;
  private resultForText: string;
  private resultTimer: ReturnType<typeof setTimeout>;

  // commit: false for a text in progress (a picker's choice), which the host commits later
  public onTextChanged: EventBase<ExpressionEditorModel, { text: string, selectionStart: number, selectionEnd: number, commit: boolean }> =
    this.addEvent<ExpressionEditorModel, { text: string, selectionStart: number, selectionEnd: number, commit: boolean }>();
  // a toolbar list has hidden, after the focus went back to where it was before the list opened;
  // byPicker: the picker's Apply or Cancel (Enter, Esc) closed it, not a click elsewhere
  public onToolbarListHidden: EventBase<ExpressionEditorModel, { byPicker: boolean }> = this.addEvent<ExpressionEditorModel, { byPicker: boolean }>();
  // a toolbar list opens: the host's input takes the focus, so the list gives it back there when it hides
  public onToolbarListShowing: EventBase<ExpressionEditorModel, {}> = this.addEvent<ExpressionEditorModel, {}>();

  @property({ defaultValue: 0 }) selectionStart: number;
  @property({ defaultValue: 0 }) selectionEnd: number;
  @property({ defaultValue: false, onSet: (val: boolean, target: ExpressionEditorModel) => {
    target.onReadOnlyChanged();
    target.revalidate();
  } }) readOnly: boolean;
  @property({ defaultValue: [] }) problems: Array<IExpressionProblem>;
  // the line under the open suggestions: the expression's result
  @property() resultText: string;

  // readOnly is the host's: the question sets it from its isInputReadOnly
  constructor(public owner: IExpressionEditorOwner) {
    super();
    this.source = new ExpressionSuggestionSource(owner);
    this.resultLine = new ExpressionResultLine(owner);
  }
  public getType(): string {
    return "expressioneditor";
  }
  public get text(): string {
    return this.textValue;
  }
  public get tokens(): Array<IExpressionToken> {
    return this.getTokens().all;
  }
  // the tokens without whitespace, which the caret's functions read
  private get significantTokens(): Array<IExpressionToken> {
    return this.getTokens().significant;
  }
  private getTokens(): IExpressionTokens {
    if (this.tokensText !== this.textValue || !this.tokensValue) {
      this.tokensValue = getExpressionTokens(this.textValue, this.source.spellings);
      this.tokensText = this.textValue;
    }
    return this.tokensValue;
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
    this.updateSuggestionsOnTyping(getTypedText(oldText, oldCaret, text, this.selectionStart));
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
    this.onTextChanged.fire(this, {
      text: newText, selectionStart: this.selectionStart, selectionEnd: this.selectionEnd, commit: options?.commit !== false
    });
  }

  // Suggestions
  public getSuggestions(): IExpressionSuggestions {
    if (this.readOnly) return undefined;
    const context = this.getCaretContext(false);
    const items = !!context ? this.source.getItems(context) : [];
    return items.length > 0 ? { kind: context.kind, from: context.from, to: context.to, items: items } : undefined;
  }
  public get suggestionsList(): ListModel<Action> {
    if (!this.suggestionsListValue) {
      this.suggestionsListValue = createSuggestionsList(item => this.acceptSuggestion(item), this.owner.options);
    }
    return this.suggestionsListValue;
  }
  public get suggestionsPopup(): PopupModel {
    if (!this.suggestionsPopupValue) {
      this.suggestionsPopupValue = createSuggestionsPopup(this.suggestionsList, () => {
        this.clearResult();
        // hidden from outside (a click elsewhere): the suggestions end
        if (!this.hidingForNoItems.isActive)this.closeSuggestions();
      });
      updateDetailsExpandedCss(this.suggestionsPopupValue, this.functionDetails.expanded);
    }
    return this.suggestionsPopupValue;
  }
  public get isSuggestionsVisible(): boolean {
    return !!this.suggestionsPopupValue && this.suggestionsPopupValue.isVisible;
  }
  // The line under the open suggestions: the expression's result, but not while a function's row is focused.
  // The function's description says what it returns, as the function picker's does.
  public get suggestionsResultText(): string {
    const focused = !!this.suggestionsListValue ? this.suggestionsListValue.focusedItem : undefined;
    const item: IExpressionSuggestion = !!focused ? focused.data : undefined;
    return !!item && item.kind === "function" ? undefined : this.resultText;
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
    const accepted = getAcceptedText(this.textValue, context, item);
    this.insert(accepted.insertText, { from: context.from, to: context.to, caretOffset: accepted.caretOffset });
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
    const items = this.source.getItems(context);
    if (items.length === 0) {
      if (this.isSuggestionsVisible)this.hidingForNoItems.run(() => this.suggestionsPopup.hide());
      return false;
    }
    const list = this.suggestionsList;
    const prevCount = list.actions.length;
    list.setItems(toListActions(items));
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
    const key = getContextKey(context);
    if (key === this.dismissedKey) return;
    this.dismissedKey = undefined;
    if (isSuggestionTrigger(this.significantTokens, context, typed, this.selectionStart))this.showSuggestions(context);
  }
  private isSameContext(context: ICaretContext): boolean {
    return !!context && !!this.activeContext && getContextKey(context) === getContextKey(this.activeContext);
  }
  private getCaretContext(explicit: boolean): ICaretContext {
    return getCaretContext(this.textValue, this.significantTokens, this.selectionStart, explicit);
  }
  // every function, operator and keyword, unfiltered (tests read it)
  private getIdentifierEntries(): Array<ISuggestionEntry> {
    return this.source.getIdentifierEntries();
  }

  // The lists (names, functions, operators, values) are read on first use and dropped:
  // - when the suggestions start and when they end, and when a toolbar picker opens and when it closes, so a list
  //   shows the survey of its opening and typing in an open list doesn't read them again;
  // - after a validation while no list is open: its "Did you mean" fixes read them;
  // - on invalidateLists() and dispose().
  private releaseLists(): void {
    this.source.release();
  }
  // Drops the lists and the last validation, so the next popup opening and the next validate() build
  // them again. The model does not watch the survey: its host calls this when the survey changes.
  public invalidateLists(): void {
    this.releaseLists();
    this.validatedText = undefined;
    this.releaseResultValues();
  }
  private isAnyPopupVisible(): boolean {
    return this.isSuggestionsVisible || this.isToolbarListVisible;
  }
  public get isToolbarListVisible(): boolean {
    return !!this.toolbarValue && this.toolbarValue.actions.some(a => !!a.popupModel && a.popupModel.isVisible);
  }

  // The result: one run per list opening and per settled text change, never per key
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
    if (!this.resultLine.canRun(text, this.readOnly)) {
      this.resultText = undefined;
      return;
    }
    const hadLine = !!this.resultText;
    this.resultText = this.resultLine.run(text);
    // the open list got or lost a line: it is measured again
    if (this.isSuggestionsVisible && hadLine !== !!this.resultText)this.suggestionsPopup.recalculatePositionAfterRender(true);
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
  // The input lost the focus: the answers read for the result go. The next run reads the survey and
  // the Preview answers of then.
  public releaseResultValues(): void {
    this.resultLine.release();
  }

  // Signature help
  public getSignatureHelp(): IExpressionSignatureHelp {
    const call = getCallAt(this.significantTokens, this.selectionStart);
    return !!call ? this.source.getSignatureHelp(call.name, call.parameterIndex) : undefined;
  }

  // Problems
  public validate(): Array<IExpressionProblem> {
    const text = this.textValue;
    if (this.validatedText === text) return this.problems;
    this.validatedText = text;
    const isPopupVisible = this.isAnyPopupVisible();
    const problems = createExpressionProblems(this.owner, text, this.getTokens(), this.readOnly ? undefined : this.source);
    if (!isPopupVisible)this.releaseLists();
    this.problems = problems;
    return problems;
  }
  // The fixes depend on readOnly: problems found before it changed are found again
  private revalidate(): void {
    if (this.validatedText === undefined) return;
    this.validatedText = undefined;
    this.validate();
  }
  public applyFix(fix: IExpressionProblemFix): void {
    if (!fix || this.readOnly) return;
    const change = getFixChange(this.textValue, fix.text);
    this.insert(change.text, { from: change.from, to: change.to });
  }

  // a function's details: the suggestions and the pickers show the same parts
  public get functionDetails(): ExpressionFunctionDetails {
    if (!this.functionDetailsValue) {
      this.functionDetailsValue = new ExpressionFunctionDetails();
      this.functionDetailsValue.registerFunctionOnPropertyValueChanged("expanded", () => this.onDetailsExpandedChanged());
    }
    return this.functionDetailsValue;
  }
  // the popups that show a function's details take their other width; an open one is measured again, for its
  // new width and height
  private onDetailsExpandedChanged(): void {
    const expanded = this.functionDetails.expanded;
    const popups: Array<PopupModel> = [];
    if (!!this.suggestionsPopupValue) popups.push(this.suggestionsPopupValue);
    const functionPicker = !!this.toolbarValue ? this.toolbarValue.getActionById("expression-insert-function") : undefined;
    if (!!functionPicker) popups.push(functionPicker.popupModel);
    popups.forEach(popup => {
      updateDetailsExpandedCss(popup, expanded);
      if (popup.isVisible) popup.recalculatePositionAfterRender(true);
    });
  }

  // Toolbar
  public get toolbar(): ActionContainer {
    if (!this.toolbarValue) {
      this.toolbarValue = new ActionContainer();
      // the input keeps room for these buttons: $expression-editor-toolbar-button-count in expression-editor.scss
      this.toolbarValue.setItems([
        this.createToolbarAction("expression-insert-variable", "icon-codeeditor-24x24", "ed.expressionInsertVariable", "variables",
          () => this.source.getVariableEntries()),
        this.createToolbarAction("expression-insert-function", "icon-toolbox-expression-24x24", "ed.expressionInsertFunction", "functions",
          () => this.source.getFunctionEntries())
      ]);
      this.onReadOnlyChanged();
    }
    return this.toolbarValue;
  }
  private createToolbarAction(id: string, iconName: string, titleName: string, kind: ExpressionPickerKind,
    getEntries: () => Array<ISuggestionEntry>): IAction {
    return createToolbarListAction({
      id: id, iconName: iconName, titleName: titleName, visible: !this.readOnly, locOwner: this.owner.options, kind: kind,
      functionDetails: this.functionDetails,
      onOpen: () => {
        // the list opens with the lists read again; ending active suggestions drops them already
        if (!this.activeContext)this.releaseLists();
        this.closeSuggestions();
        this.onToolbarListShowing.fire(this, {});
        return getEntries();
      },
      onClose: () => this.releaseLists(),
      onHidden: (byPicker: boolean) => this.onToolbarListHidden.fire(this, { byPicker: byPicker }),
      // the choice is not committed: the user goes on editing, and the text is validated when the input is left
      onSelect: (item: IExpressionSuggestion) => this.insert(item.insertText, { caretOffset: item.caretOffset, commit: false })
    });
  }
  private onReadOnlyChanged(): void {
    if (this.readOnly) {
      this.closeSuggestions();
      this.releaseResultValues();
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
        this.dismissedKey = getContextKey(this.activeContext);
        this.closeSuggestions();
        return true;
    }
    return false;
  }

  public dispose(): void {
    this.clearResult();
    this.releaseResultValues();
    if (!!this.suggestionsPopupValue)this.suggestionsPopupValue.dispose();
    if (!!this.suggestionsListValue)this.suggestionsListValue.dispose();
    // the container disposes its actions and their popups
    if (!!this.toolbarValue)this.toolbarValue.dispose();
    if (!!this.functionDetailsValue)this.functionDetailsValue.dispose();
    this.functionDetailsValue = undefined;
    this.suggestionsPopupValue = undefined;
    this.suggestionsListValue = undefined;
    this.toolbarValue = undefined;
    this.releaseLists();
    super.dispose();
  }
}
