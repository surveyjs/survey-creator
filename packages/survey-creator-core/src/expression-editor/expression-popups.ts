import { Action, IAction, ListModel, PopupModel, getActionDropdownButtonTarget } from "survey-core";
import { getLocString } from "../editorLocalization";
import { IExpressionSuggestion } from "./expression-editor-types";
import { ISuggestionEntry } from "./expression-suggestion-source";
import { ExpressionPickerKind, ExpressionPickerModel } from "./expression-picker";
import { ExpressionFunctionDetails, updateDetailsExpandedCss } from "./expression-function-details";

// The survey-core list and popup models of the editor, as the editor sets them up: the suggestions popup at the
// caret and the toolbar's pickers. The model owns them and their state.

// The rows of the suggestions list
export function toListActions(items: Array<IExpressionSuggestion>): Array<IAction> {
  return items.map(item => <IAction>{ id: item.id, title: item.title, data: item });
}

// survey-core's list drops its focused row when the pointer moves over it. The suggestions' focused row is the
// textarea's: Enter accepts it and its details (with Show details) show under the list, so the pointer on its way
// to those details would hide them. The pointer's row has its hover style; the keys keep theirs.
class ExpressionSuggestionsListModel extends ListModel<Action> {
  public onMouseMove(event: MouseEvent): void { }
}

export function createSuggestionsList(onSelect: (item: IExpressionSuggestion) => void, locOwner: any): ListModel<Action> {
  return new ExpressionSuggestionsListModel(<any>{
    items: [],
    onSelectionChanged: (action: Action) => onSelect(action.data),
    allowSelection: false,
    searchEnabled: false,
    listRole: "listbox",
    listItemRole: "option",
    // a listbox's accessible name
    listAriaLabel: getLocString("ed.expressionSuggestions"),
    locOwner: locOwner
  });
}

// onHidden: the popup has hidden, for any reason
export function createSuggestionsPopup(list: ListModel<Action>, onHidden: () => void): PopupModel {
  const popup = new PopupModel("sv-list", { model: list }, {
    // sv-dropdown-popup: the popup's root takes no room, so it does not cover the page with a click-outside layer
    showPointer: false, cssClass: "svc-expression-editor__suggestions sv-dropdown-popup",
    // the renderers make the caret's line the target: "center" with the fixed mode opens the list at the
    // caret, under the line or above it when there is no room, and narrows it at the window's edge
    horizontalPosition: "center"
  });
  popup.positionMode = "fixed";
  // the textarea keeps the focus while the list is open: neither the list nor the popup takes it
  popup.isFocusedContent = false;
  popup.isFocusedContainer = false;
  skipStaleHiding(popup);
  popup.onVisibilityChanged.add((_, options: { isVisible: boolean }) => {
    if (!options.isVisible) onHidden();
  });
  return popup;
}

// PopupModel.onHiding refreshes the list when a hide ends, after its animation. When the list has opened again
// by then (" " closed it, "{" opened it), that refresh would drop the new list's focused row: a hide that ends
// while the popup is visible skips it. This replaces a survey-core member, which survey-core can rename with no
// compile error here: a test checks that PopupModel still has an onHiding to wrap. The real fix is a PopupModel
// option (a survey-library issue).
function skipStaleHiding(popup: PopupModel): void {
  const onHiding = popup.onHiding;
  popup.onHiding = () => {
    if (!popup.isVisible) onHiding.call(popup);
  };
}

export interface IToolbarListOptions {
  id: string;
  iconName: string;
  // a localization string name
  titleName: string;
  visible: boolean;
  locOwner: any;
  kind: ExpressionPickerKind;
  // the editor's: the picker shows a function's details as the suggestions do
  functionDetails: ExpressionFunctionDetails;
  // the picker opens: the entries it lists
  onOpen: () => Array<ISuggestionEntry>;
  onClose: () => void;
  // the popup has hidden and given the focus back to the element it took the focus from;
  // byPicker: the picker's Apply or Cancel hid it, not a click elsewhere
  onHidden: (byPicker: boolean) => void;
  onSelect: (item: IExpressionSuggestion) => void;
}

// A toolbar button that opens a picker (ExpressionPickerModel) under it: a search box, the list, the highlighted
// row's details and Cancel / Apply. Apply, or a double click on a row, inserts the row and closes the popup; the host
// takes the focus back to its input after Apply and Cancel.
export function createToolbarListAction(options: IToolbarListOptions): IAction {
  const title = getLocString(options.titleName);
  let hidingByPicker = false;
  const hideByPicker = () => {
    hidingByPicker = true;
    popup.hide();
  };
  const picker = new ExpressionPickerModel({
    kind: options.kind, title: title, locOwner: options.locOwner, functionDetails: options.functionDetails,
    onApply: (item: IExpressionSuggestion) => {
      options.onSelect(item);
      hideByPicker();
    },
    onCancel: () => hideByPicker()
  });
  const popup = new PopupModel("svc-expression-editor-picker", { model: picker }, {
    showPointer: false,
    cssClass: "svc-creator-popup svc-expression-editor__picker-popup",
    onHide: () => {
      const byPicker = hidingByPicker;
      hidingByPicker = false;
      options.onHidden(byPicker);
    },
    onDispose: () => picker.dispose()
  });
  // the function picker is wider while a function's details are expanded
  if (options.kind === "functions") updateDetailsExpandedCss(popup, options.functionDetails.expanded);
  popup.getTargetCallback = getActionDropdownButtonTarget;
  // the search box takes the focus when the popup shows
  popup.isFocusedContent = true;
  // survey-core adds its own Cancel to the footer of a dropdown shown as an overlay (a phone): the picker has its
  // own bar
  popup.onFooterActionsCreated.add((_, footer: { actions: Array<IAction> }) => {
    footer.actions = [];
  });
  popup.onVisibilityChanged.add((_, visibility: { isVisible: boolean }) => {
    if (visibility.isVisible) {
      hidingByPicker = false;
      picker.open(options.onOpen());
    } else {
      picker.close();
      options.onClose();
    }
  });
  return new Action({
    id: options.id, iconName: options.iconName, iconSize: "auto", title: title, ariaLabel: title, showTitle: false,
    visible: options.visible, component: "sv-action-bar-item-dropdown", popupModel: popup,
    action: () => popup.show()
  });
}
