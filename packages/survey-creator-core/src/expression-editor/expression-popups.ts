import { Action, IAction, ListModel, PopupModel, createDropdownActionModel } from "survey-core";
import { getLocString } from "../editorLocalization";
import { IExpressionSuggestion } from "./expression-editor-types";
import { filterEntries, ISuggestionEntry } from "./expression-suggestion-source";

// The survey-core list and popup models of the editor, as the editor sets them up: the suggestions popup at the
// caret and the toolbar's dropdown lists. The model owns them and their state.

// The rows of a list of suggestions: the suggestions list and the toolbar's lists
export function toListActions(items: Array<IExpressionSuggestion>): Array<IAction> {
  return items.map(item => <IAction>{ id: item.id, title: item.title, data: item });
}

export function createSuggestionsList(onSelect: (item: IExpressionSuggestion) => void, locOwner: any): ListModel<Action> {
  return new ListModel<Action>(<any>{
    items: [],
    onSelectionChanged: (action: Action) => onSelect(action.data),
    allowSelection: false,
    searchEnabled: false,
    listRole: "listbox",
    listItemRole: "option",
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
  // the list opens: the entries it lists
  onOpen: () => Array<ISuggestionEntry>;
  onClose: () => void;
  // the popup has hidden and given the focus back to the element it took the focus from
  onHidden: () => void;
  onSelect: (item: IExpressionSuggestion) => void;
}

// A toolbar button that opens a list of entries with a search box
export function createToolbarListAction(options: IToolbarListOptions): IAction {
  let entries: Array<ISuggestionEntry> = [];
  const title = getLocString(options.titleName);
  const action = createDropdownActionModel({
    id: options.id, iconName: options.iconName, iconSize: "auto", title: title, ariaLabel: title, showTitle: false,
    visible: options.visible
  }, {
    items: [],
    searchEnabled: true,
    allowSelection: false,
    cssClass: "svc-creator-popup",
    onSelectionChanged: (item: IAction) => {
      if (!!item.data) options.onSelect(item.data);
    },
    // the list holds at most maxSuggestionCount items, filtered here; the list shows all it holds
    onFilterStringChangedCallback: (text: string) => list.setItems(toListActions(filterEntries(entries, text))),
    onTextSearchCallback: () => true,
    onHide: () => options.onHidden()
  }, options.locOwner);
  const list: ListModel = action.popupModel.contentComponentData.model;
  list.forceShowFilter = true;
  // the popup was created with the list empty, so without the search box: it focuses the search box on show
  action.popupModel.isFocusedContent = true;
  action.popupModel.onVisibilityChanged.add((_, visibility: { isVisible: boolean }) => {
    if (visibility.isVisible) {
      entries = options.onOpen();
      list.setItems(toListActions(filterEntries(entries, list.filterString)));
      list.flushUpdates();
    } else {
      entries = [];
      options.onClose();
    }
  });
  return action;
}
