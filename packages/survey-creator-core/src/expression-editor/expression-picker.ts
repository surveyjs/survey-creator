import { Action, ActionContainer, Base, IAction, ListModel, LocalizableString, property } from "survey-core";
import { getLocString } from "../editorLocalization";
import { createReadOnlyLocString } from "../utils/actions";
import { IExpressionEditorKeyEvent, IExpressionFunctionDescription, IExpressionSuggestion } from "./expression-editor-types";
import { filterPickerEntries, ISuggestionEntry } from "./expression-suggestion-source";
import { ExpressionFunctionDetails } from "./expression-function-details";

export type ExpressionPickerKind = "variables" | "functions";

export interface IExpressionPickerOptions {
  kind: ExpressionPickerKind;
  // the toolbar button's title: the search box's accessible name
  title: string;
  locOwner: any;
  // the editor's: which parts of a function's details show; the picker does not own it
  functionDetails: ExpressionFunctionDetails;
  onApply: (item: IExpressionSuggestion) => void;
  onCancel: () => void;
}

let pickerCounter = 0;

// The content of a toolbar button's popup: a search box, the matching rows, the highlighted row's details and
// Cancel / Apply. A click on a row highlights it; nothing is inserted until Apply (or Enter in the search box, or a
// double click on a row).
// The popup fills it with open() when it shows and empties it with close() when it hides.
export class ExpressionPickerModel extends Base {
  private entries: Array<ISuggestionEntry> = [];
  private listValue: ListModel<Action>;
  private footerValue: ActionContainer;
  // the row a double click started on
  private pressedItem: Action;
  public readonly elementId: string;

  @property({ defaultValue: "", onSet: (_: string, target: ExpressionPickerModel) => target.updateItems() }) filterText: string;
  @property() highlightedItem: Action;
  // the highlighted variable's title, as the details show it: rendered through the markdown of the element that owns
  // it (the survey's onTextMarkdown), so a title with markup shows as the designer shows it, not as its source
  @property() locVariableTitle: LocalizableString;

  constructor(private options: IExpressionPickerOptions) {
    super();
    this.elementId = "svc-expression-picker-" + (++pickerCounter);
    this.listValue = new ListModel<Action>(<any>{
      items: [],
      onSelectionChanged: (action: Action) => this.highlight(action),
      allowSelection: true,
      // the picker's own search box drives the list
      searchEnabled: false,
      listRole: "listbox",
      listItemRole: "option",
      listAriaLabel: options.title,
      locOwner: options.locOwner
    });
    this.listValue.elementId = this.listId;
    // a function's row is drawn as in the suggestions: its icon and its name. A variable's row keeps survey-core's:
    // the suggestions' row would add the name it already shows.
    if (options.kind === "functions")this.listValue.itemComponent = "svc-expression-editor-suggestion";
    this.footerValue = new ActionContainer();
    this.footerValue.locOwner = options.locOwner;
    // survey-core's Cancel / Apply, as its dropdown footer and the modal dialogs draw them
    this.footerValue.setItems([
      {
        id: "expression-picker-cancel", locTitleName: "modalCancelButtonText", action: () => this.cancel(),
        appearance: { style: "brand", mode: "tertiary", size: "small" }
      },
      {
        id: "expression-picker-apply", locTitleName: "modalApplyButtonText", enabled: false, action: () => this.apply(),
        appearance: { style: "brand", mode: "primary", size: "small" }
      }
    ]);
  }
  public getType(): string {
    return "expressionpicker";
  }
  public get kind(): ExpressionPickerKind {
    return this.options.kind;
  }
  public get title(): string {
    return this.options.title;
  }
  public get list(): ListModel<Action> {
    return this.listValue;
  }
  public get footer(): ActionContainer {
    return this.footerValue;
  }
  public get listId(): string {
    return this.elementId + "_list";
  }
  public get searchPlaceholder(): string {
    return getLocString("ed.expressionPickerSearchPlaceholder");
  }
  public get highlightedSuggestion(): IExpressionSuggestion {
    return !!this.highlightedItem ? this.highlightedItem.data : undefined;
  }
  // the details of the highlighted row: a function's description, or a variable's title
  public get functionDescription(): IExpressionFunctionDescription {
    const item = this.highlightedSuggestion;
    return !!item ? item.functionDescription : undefined;
  }
  public get functionDetails(): ExpressionFunctionDetails {
    return this.options.functionDetails;
  }
  public get variableTitle(): string {
    const item = this.highlightedSuggestion;
    return !!item ? item.variableTitle : undefined;
  }
  public get activeDescendant(): string {
    return !!this.highlightedItem ? this.highlightedItem.elementId : undefined;
  }

  // The popup shows: the entries it lists, with an empty search
  public open(entries: Array<ISuggestionEntry>): void {
    this.entries = entries || [];
    if (!!this.filterText)this.filterText = "";
    else this.updateItems();
  }
  public close(): void {
    this.entries = [];
    this.filterText = "";
    this.updateItems();
  }
  // Every match, prefix matches first; the first one is highlighted
  private updateItems(): void {
    if (!this.listValue) return;
    this.pressedItem = undefined;
    const list = this.listValue;
    const matches = filterPickerEntries(this.entries, this.filterText);
    // a row shows a variable's name or path, or a function's name
    // the rows are no Tab stops: the search box keeps the focus and points at the highlighted row (aria-activedescendant)
    list.setItems(matches.map(entry => <IAction>{
      id: entry.item.id, title: entry.name || entry.item.title, data: entry.item, disableTabStop: true
    }));
    list.flushUpdates();
    // the rows' ids are for aria-activedescendant: a name may hold a space, an index may not
    list.actions.forEach((action, index) => action.elementId = this.elementId + "_item" + index);
    this.highlight(list.actions[0]);
    list.scrollToFocusedItem();
  }
  // the highlighted row is the list's selected row (aria-selected) and its focused one: the list scrolls to it
  private highlight(action: Action): void {
    this.highlightedItem = action;
    this.locVariableTitle = this.createLocVariableTitle();
    this.listValue.selectedItem = action;
    this.listValue.focusedItem = action;
    this.footerValue.getActionById("expression-picker-apply").enabled = !!action;
  }
  private createLocVariableTitle(): LocalizableString {
    const item = this.highlightedSuggestion;
    if (!item || !item.variableTitle) return undefined;
    const locStr = createReadOnlyLocString(item.variableTitleOwner, true, "title");
    locStr.text = item.variableTitle;
    return locStr;
  }
  private moveHighlight(step: number): void {
    const actions = this.listValue.actions;
    if (actions.length === 0) return;
    let index = actions.indexOf(this.highlightedItem);
    index = index < 0 ? (step > 0 ? 0 : actions.length - 1) : (index + step + actions.length) % actions.length;
    this.highlight(actions[index]);
    this.listValue.scrollToFocusedItem();
  }

  public apply(): void {
    const item = this.highlightedSuggestion;
    if (!item) return;
    this.options.onApply(item);
  }
  public cancel(): void {
    this.options.onCancel();
  }

  // A double click applies the row it started on, not the one under the pointer at its end: the first click shows the
  // row's details under the list, and they can cover the row or make the list scroll before the second click.
  // detail is the click's number, 2 for the second mousedown of a double click.
  public onMouseDown(event: { target: any, detail: number }): void {
    if (event.detail > 1) return;
    this.pressedItem = this.getItemByElement(event.target);
  }
  public onDoubleClick(event: { stopPropagation: () => void }): void {
    // the editor can be inside a question on the design surface, which a double click collapses
    event.stopPropagation();
    const item = this.pressedItem;
    this.pressedItem = undefined;
    if (!item) return;
    this.highlight(item);
    this.apply();
  }
  private getItemByElement(element: any): Action {
    const row = !!element && typeof element.closest === "function" ? element.closest("[role='option']") : null;
    return !!row ? this.listValue.actions.filter(action => action.elementId === row.id)[0] : undefined;
  }

  // The search box's keys: returns true when the key is handled, so the renderer prevents its default action
  public onSearchKeyDown(event: IExpressionEditorKeyEvent): boolean {
    if (!event) return false;
    if (event.isComposing || event.keyCode === 229 || !!event.nativeEvent && event.nativeEvent.isComposing) return false;
    const hasModifiers = event.shiftKey || event.ctrlKey || event.metaKey || event.altKey;
    switch(event.key) {
      case "ArrowDown":
      case "ArrowUp":
        if (hasModifiers) return false;
        this.moveHighlight(event.key === "ArrowDown" ? 1 : -1);
        return true;
      case "Enter":
        if (hasModifiers) return false;
        this.apply();
        return true;
      case "Escape":
      case "Esc":
        this.cancel();
        return true;
    }
    return false;
  }

  // the popup disposes it, and the editor's toolbar disposes the popup more than once
  public dispose(): void {
    if (this.isDisposed) return;
    this.entries = [];
    this.pressedItem = undefined;
    this.listValue.dispose();
    this.footerValue.dispose();
    this.listValue = undefined;
    this.footerValue = undefined;
    super.dispose();
  }
}
