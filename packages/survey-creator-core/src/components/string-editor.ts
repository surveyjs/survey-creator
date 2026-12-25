import { ActionContainer, Base, LocalizableString, Serializer, JsonObjectProperty, property, ItemValue, ComputedUpdater, Event as SurveyEvent, Question, QuestionMultipleTextModel, MultipleTextItemModel, QuestionMatrixModel, QuestionMatrixDropdownModel, MatrixDropdownColumn, QuestionMatrixDynamicModel, QuestionSelectBase, QuestionImagePickerModel, QuestionHtmlModel, EventBase, CharacterCounter, toCssClasses } from "survey-core";
import { SurveyCreatorModel } from "../creator-base";
import { editorLocalization } from "../editorLocalization";
import { clearNewLines } from "../utils/utils";
import { getNextColumnTitle, getNextItemText, getNextItemValue, getNextValue } from "../utils/creator-utils";
import { getNodeSelection, select } from "../utils/html-element-utils";
import { ItemValueWrapperViewModel } from "./item-value";
import { QuestionAdornerViewModel } from "./question";
import { QuestionRatingAdornerViewModel } from "./question-rating";
import { DomDocumentHelper, DomWindowHelper, SurveyModel } from "survey-core";
import { getTranslationSurface, ITranslationSurface } from "./tabs/translation-surface";

export abstract class StringItemsNavigatorBase {
  constructor(protected question: any) { }
  protected abstract getItemLocString(items: any, item: any): LocalizableString;
  protected abstract getItemSets(): Array<any>;
  protected abstract addNewItem(creator: SurveyCreatorModel, items: any, text?: string): void;
  protected abstract getItemsPropertyName(items: any): string;
  // Choice questions already show a "new item" row: Enter on the last choice focuses that row
  // and waits until the user finishes typing, instead of creating the next choice at once.
  protected focusNewItemRow(): boolean {
    const question = this.question;
    if (!(question instanceof QuestionSelectBase) || !question.newItem) return false;
    if (!question.visibleChoices.some(choice => choice === question.newItem)) return false;
    const connector = StringEditorConnector.get(question.newItem.locText);
    connector.setAutoFocus();
    connector.activateEditor();
    return true;
  }
  private static createItemsNavigator(question: any): StringItemsNavigatorBase {
    if (question instanceof QuestionImagePickerModel) return null;
    if (question instanceof QuestionMultipleTextModel) return new StringItemsNavigatorMultipleText(question);
    if (question instanceof QuestionMatrixDropdownModel) return new StringItemsNavigatorMatrixDropdown(question);
    if (question instanceof QuestionMatrixDynamicModel) return new StringItemsNavigatorMatrixDynamic(question);
    if (question instanceof QuestionMatrixModel) return new StringItemsNavigatorMatrix(question);
    if (question instanceof QuestionSelectBase) return new StringItemsNavigatorSelectBase(question);
    return null;
  }

  protected addNewItems(creator: SurveyCreatorModel, items: any, startIndex: number, itemsToAdd: string[]) {
    let newItems = items.slice();
    const createNewItem = (text: any): ItemValue => {
      const val = creator.inplaceEditChoiceValues ? text : getNextItemValue(creator.getChoicesItemBaseTitle(), newItems);
      if (this.question.createItemValue) return this.question.createItemValue(val, text);
      return new ItemValue(val, text);
    };

    newItems.splice(startIndex, 1);
    itemsToAdd.forEach((item, offset) => {
      if (creator.maxChoices <= 0 || newItems.length < creator.maxChoices) {
        newItems.splice(startIndex + offset, 0, createNewItem(item));
      }
    });
    this.question[this.getItemsPropertyName(items)] = newItems;
  }
  private setEventsForItem(creator: SurveyCreatorModel, items: any[], item: any) {
    const connector = StringEditorConnector.get(this.getItemLocString(items, item));
    connector.allowLineBreaksOnEdit = true;
    connector.onEditComplete.clear();
    connector.onEditComplete.add(() => {
      const itemIndex = items.indexOf(item);
      if (itemIndex >= 0 && itemIndex < items.length - 1) {
        StringEditorConnector.get(this.getItemLocString(items, items[itemIndex + 1])).activateEditor();
      }
      if (itemIndex == items.length - 1) {
        if (this.focusNewItemRow()) return;
        this.addNewItem(creator, items);
        StringEditorConnector.get(this.getItemLocString(items, items[items.length - 1])).setAutoFocus();
        StringEditorConnector.get(this.getItemLocString(items, items[items.length - 1])).activateEditor();
      }
    });

    connector.onBackspaceEmptyString.clear();
    connector.onBackspaceEmptyString.add(() => {
      const itemIndex = items.indexOf(item);
      let itemToFocus: MultipleTextItemModel = null;
      if (itemIndex !== -1) {
        const propertyName = this.getItemsPropertyName(items);
        const property = Serializer.findProperty(this.question.getType(), propertyName);
        if (property && !creator.onCollectionItemDeletingCallback(this.question, property, items, item)) return;
        if (itemIndex == 0 && items.length >= 2) itemToFocus = items[1];
        if (itemIndex > 0) itemToFocus = items[itemIndex - 1];
        if (itemToFocus) {
          const connector = StringEditorConnector.get(this.getItemLocString(items, itemToFocus));
          connector.setAutoFocus();
          connector.activateEditor();
        }
        items.splice(itemIndex, 1);
      }
    });

    connector.onTextChanging.clear();
    connector.onTextChanging.add((sender, options) => {
      let lines = options.value.split(/\r?\n/).map(line => (line || "").trim()).filter(line => !!line);
      if (lines.length <= 1) return;
      options.cancel = true;
      const itemIndex = items.indexOf(item);
      this.addNewItems(creator, items, itemIndex, lines);
      let focusedItemIndex = itemIndex + lines.length;
      if (focusedItemIndex >= items.length) focusedItemIndex = items.length - 1;
      StringEditorConnector.get(this.getItemLocString(items, items[focusedItemIndex])).setAutoFocus();
      StringEditorConnector.get(this.getItemLocString(items, items[focusedItemIndex])).activateEditor();
    });
  }

  public static setQuestion(questionAdorner: QuestionAdornerViewModel): boolean {
    const question = questionAdorner.element as Question;
    const navigator = StringItemsNavigatorBase.createItemsNavigator(question);
    if (navigator) {
      const creator = questionAdorner.creator;
      const titleConnector: StringEditorConnector = StringEditorConnector.get(question.locTitle);
      let allItemSets = navigator.getItemSets();
      let activeChoices = allItemSets[0];
      if (!titleConnector.hasEditCompleteHandler) {
        titleConnector.onEditComplete.add(() => {
          if (activeChoices.length) StringEditorConnector.get(navigator.getItemLocString(activeChoices, activeChoices[0])).activateEditor();
        });
        titleConnector.hasEditCompleteHandler = true;
      }
      allItemSets.forEach((activeChoices) => {
        activeChoices.forEach(item => {
          navigator.setEventsForItem(creator, activeChoices, item);
        });
        const itemsPropertyName = navigator.getItemsPropertyName(activeChoices);
        question.onPropertyChanged.add((sender: any, options: any) => {
          if (options.name == itemsPropertyName) {
            activeChoices.forEach(item => {
              navigator.setEventsForItem(creator, activeChoices, item);
            });
          }
        });
      });
    }
    return !!navigator;
  }
}

class StringItemsNavigatorSelectBase extends StringItemsNavigatorBase {
  protected getItemLocString(items: any, item: any) {
    return item.locText;
  }
  protected getItemSets() {
    return [this.question.choices];
  }
  protected addNewItem(creator: SurveyCreatorModel, items: any, text: string = null) {
    if (creator.maxChoices && items.length >= creator.maxChoices) return;
    const itemValue = creator.createNewItemValue(this.question);
    if (!!text) itemValue.value = text;
  }
  protected getItemsPropertyName(items: any) {
    return "choices";
  }
}

class StringItemsNavigatorMultipleText extends StringItemsNavigatorBase {
  protected getItemLocString(items: any, item: any) {
    return item.locTitle;
  }
  protected getItemSets() {
    return [this.question.items];
  }
  protected addNewItem(creator: SurveyCreatorModel, items: any, text: string = null) {
    this.question.addItem(text || getNextValue("text", items.map(i => i.name)) as string);
  }
  protected getItemsPropertyName(items: any) {
    return "items";
  }
  protected addNewItems(creator: SurveyCreatorModel, items: any, startIndex: number, itemsToAdd: string[]) {
    let newItems = items.slice(0, startIndex).concat(itemsToAdd.map(text => new MultipleTextItemModel(text))).concat(items.slice(startIndex + 1));
    this.question[this.getItemsPropertyName(items)] = newItems;
  }
}
class StringItemsNavigatorMatrix extends StringItemsNavigatorBase {
  protected getItemLocString(items: any, item: any) {
    return item.locText;
  }
  protected getItemSets() {
    return [this.question.columns, this.question.rows];
  }
  protected addNewItem(creator: SurveyCreatorModel, items: any, text: string = null) {
    let titleBase: string;
    let propertyName: string;
    if (items == this.question.columns) {
      if (creator.maxColumns && items.length >= creator.maxColumns) return;
      titleBase = "Column "; propertyName = "columns";
    }
    if (items == this.question.rows) {
      if (creator.maximumRowsCount && items.length >= creator.maximumRowsCount) return;
      titleBase = "Row "; propertyName = "rows";
    }
    const newItem = new ItemValue(getNextValue(titleBase, items.map(i => i.value)) as string);
    const nextText = getNextItemText(items);
    if (nextText) newItem.text = nextText;
    items.push(text || newItem);
    creator.onItemValueAddedCallback(
      this.question,
      propertyName,
      newItem,
      items
    );
  }
  protected getItemsPropertyName(items: any) {
    if (items == this.question.columns) return "columns";
    if (items == this.question.rows) return "rows";
  }
}
class StringItemsNavigatorMatrixDropdown extends StringItemsNavigatorMatrix {
  protected getItemLocString(items: any, item: any) {
    if (items == this.question.columns) return item.locTitle;
    return item.locText;
  }
  protected addNewItem(creator: SurveyCreatorModel, items: any, text: string = null) {
    if (items == this.question.columns) {
      if (creator.maxColumns && items.length >= creator.maxColumns) return;
      var column = new MatrixDropdownColumn(text || getNextValue("Column ", items.map(i => i.value)) as string);
      column.title = getNextColumnTitle(items);
      this.question.columns.push(column);
      creator.onMatrixDropdownColumnAddedCallback(this.question, column, this.question.columns);
    }
    if (items == this.question.rows) super.addNewItem(creator, items, text);
  }
  protected addNewItems(creator: SurveyCreatorModel, items: any, startIndex: number, itemsToAdd: string[]) {
    if (items == this.question.columns) {
      let newItems = items.slice(0, startIndex).concat(itemsToAdd.map(text => new MatrixDropdownColumn(text))).concat(items.slice(startIndex + 1));
      this.question[this.getItemsPropertyName(items)] = newItems;
    } else {
      super.addNewItems(creator, items, startIndex, itemsToAdd);
    }
  }
}
class StringItemsNavigatorMatrixDynamic extends StringItemsNavigatorMatrixDropdown {
  protected getItemSets() {
    return [this.question.columns];
  }
}

const specialChoiceShowProps: { [key: string]: string } = {
  noneItem: "showNoneItem",
  otherItem: "showOtherItem",
  selectAllItem: "showSelectAllItem",
  refuseItem: "showRefuseItem",
  dontKnowItem: "showDontKnowItem"
};
function getSpecialChoiceShowProp(question: QuestionSelectBase, item: ItemValue): string {
  for (const key in specialChoiceShowProps) {
    if ((question as any)[key] === item) return specialChoiceShowProps[key];
  }
  return undefined;
}

export class StringEditorConnector {
  public static get(locString: LocalizableString): StringEditorConnector {
    if (!locString["_stringEditorConnector"]) locString["_stringEditorConnector"] = new StringEditorConnector(locString);
    return locString["_stringEditorConnector"];
  }
  public setAutoFocus() { this.focusOnEditor = true; }

  public hasEditCompleteHandler = false;

  public allowLineBreaksOnEdit = false;

  public focusOnEditor: boolean;
  public activateEditor(): void {
    this.onDoActivate.fire(this.locString, {});
  }
  public onDoActivate: EventBase<LocalizableString, any> = new EventBase<LocalizableString, any>();
  public onTextChanging: EventBase<StringEditorViewModelBase, any> = new EventBase<StringEditorViewModelBase, any>();
  public onEditComplete: EventBase<StringEditorViewModelBase, any> = new EventBase<StringEditorViewModelBase, any>();
  public onBackspaceEmptyString: EventBase<StringEditorViewModelBase, any> = new EventBase<StringEditorViewModelBase, any>();
  constructor(private locString: LocalizableString) {
  }
}
export class StringEditorViewModelBase extends Base {

  private blurredByEscape: boolean = false;
  private focusedProgram: boolean = false;
  protected valueBeforeEdit: string;
  // HTML snapshot for Escape. Kept separate from valueBeforeEdit so plain text never flows into innerHTML.
  protected markupBeforeEdit: string;
  // Set by getClearedText when the value being edited is markup (rich text or markdown HTML), not DOM text.
  protected markupToRestore: string;
  // What the element holds once it is focused, to tell whether the user has typed anything
  private contentOnFocus: string;
  private connector: StringEditorConnector;

  public getEditorElement: () => HTMLElement;
  public characterCounter = new CharacterCounter();

  @property() errorText: string;
  @property() focused: boolean;
  @property({ defaultValue: true }) editAsText: boolean;
  // Filled in by RichStringEditorViewModel. Plain editors stay at "none" and never attach an editor.
  @property({ defaultValue: "none" }) richTextMode: "none" | "inline" | "block";
  @property() richTextToolbar: ActionContainer;
  @property({ defaultValue: false }) richTextToolbarOpen: boolean;
  // The muted look of an untranslated string of a translation pane (see isUntranslatedString), kept
  // as a property so that a renderer that tracks the view model's properties only (Vue) re-renders
  // the class when the text is written outside this editor: undo, Auto-translate All, a dialog.
  @property({ defaultValue: false }) private isUntranslated: boolean;
  compostionInProgress: boolean;

  constructor(protected locString: LocalizableString, protected creator?: SurveyCreatorModel) {
    super();
    this.locString = locString;
    this.updateEditorMode();
    this.addCreatorEvents();
    // The renderers listen through setLocString, which they call right after creating the model.
    this.updateIsUntranslated();
  }
  private onLocaleChanged = () => {
    this.resetPropertyValue("placeholderValue");
  };
  public afterRender() {
    if (this.connector.focusOnEditor) {
      if (this.activate())this.connector.focusOnEditor = false;
    }
  }

  public detachFromUI() {
    this.detachEditor();
    this.removeCreatorEvents();
    this.removeLocStringEvents();
    this.connector?.onDoActivate.remove(this.activate);
    this.getEditorElement = undefined;
    this.blurEditor = undefined;
  }

  public dispose(): void {
    this.creator?.onLocaleChanded.remove(this.onLocaleChanged);
    super.dispose();
    this.detachFromUI();
  }
  private addCreatorEvents() {
    this.creator?.onLocaleChanded.add(this.onLocaleChanged);
  }
  private removeCreatorEvents() {
    this.creator?.onLocaleChanded.remove(this.onLocaleChanged);
  }
  // Only a string of a translation pane can be untranslated: the designer's plain editors do not listen.
  // A rich editor listens to re-check its mode (listensToStringChanges).
  private addLocStringEvents() {
    this.removeLocStringEvents();
    if (this.canBeUntranslated || this.listensToStringChanges()) {
      this.locString.onStringChanged.add(this.onLocStringChanged);
    }
    this.updateIsUntranslated();
  }
  private removeLocStringEvents() {
    this.locString?.onStringChanged.remove(this.onLocStringChanged);
  }
  private onLocStringChanged = () => {
    this.updateIsUntranslated();
    this.onLocStringTextChanged();
  };
  protected listensToStringChanges(): boolean {
    return false;
  }
  protected onLocStringTextChanged(): void {}
  private updateIsUntranslated() {
    this.isUntranslated = this.isUntranslatedString;
  }
  public activate = () => {
    const element = this.getEditorElement();
    if (element && element.offsetParent != null) {
      element.focus({ preventScroll: true });
      select(element);
      return true;
    }
    return false;
  };

  public setLocString(locString: LocalizableString) {
    const locStringChanged = this.locString !== locString;
    this.removeCreatorEvents();
    this.removeLocStringEvents();
    this.connector?.onDoActivate.remove(this.activate);
    this.locString = locString;
    if (locStringChanged) {
      this.resetPropertyValue("placeholderValue");
    }
    this.connector = StringEditorConnector.get(locString);
    this.connector.onDoActivate.add(this.activate);
    this.addCreatorEvents();
    this.updateEditorMode();
    this.addLocStringEvents();
  }
  public checkConstraints(event: any) {
    if (event.keyCode == 13 && !this.locString.allowLineBreaks) {
      event.preventDefault();
    }

    if (event.ctrlKey || event.metaKey) {
      // Ctrl+Z/Ctrl+Y are blocked for the browser: Creator undo applies to the committed value (see executeUndoRedoShortcut).
      const blocked = this.getBlockedKeyCodes();
      if (blocked.indexOf(event.keyCode) !== -1) {
        event.stopImmediatePropagation();
        event.preventDefault();
      }
    }
  }

  public blurEditor: () => void;

  public onClick(event: any) {
    event.stopPropagation();
    // Frame clicks focus the editor on click, after mouseup, so select-all runs here.
    if (this.justFocused && this.focusedEditor) {
      select(this.focusedEditor);
    }
    // The next gesture must place the caret.
    this.justFocused = false;
  }

  public onFocus(event: any): void {
    const text = this.locString.hasHtml ? event.target.innerHTML : event.target.innerText;
    // The focus that comes back after a rejected edit continues that edit: it keeps the value it started from.
    const isFocusReturned = this.focusedProgram;
    this.focusedProgram = false;
    if (!isFocusReturned) {
      this.rememberValueBeforeEdit(event, text);
    }
    if (this.maxLength > 0) {
      this.characterCounter.updateRemainingCharacterCounter(text, this.maxLength);
    }
    if (this.creator) {
      this.creator.selectFromStringEditor = true;
      if (!!this.creator.onStringEditorFocusedCallback) {
        this.creator.onStringEditorFocusedCallback(this.locString);
      }
    }

    if (this.locString.hasHtml && this.editAsText) {
      event.target.innerText = event.target.textContent = this.locString.calculatedText;
    }

    event.target.parentElement.click();
    event.target.spellcheck = true;
    this.focused = true;
    this.justFocused = true;
    this.focusedEditor = event.target;
    this.onEditorFocused(event.target);
    // The focus returned to a rejected text: it is still a change
    this.contentOnFocus = isFocusReturned ? undefined : event.target.innerHTML;
  }
  // Plain editing also blocks Ctrl+B/Ctrl+I. Rich text leaves those to the editor.
  protected getBlockedKeyCodes(): number[] {
    return [89, 90, 66, 73];
  }
  protected rememberValueBeforeEdit(event: any, text: string): void {
    if (this.locString.hasHtml) {
      this.markupBeforeEdit = event.target.innerHTML;
    } else {
      this.markupBeforeEdit = undefined;
      this.valueBeforeEdit = text;
    }
  }
  protected updateEditorMode(): void {
    this.checkMarkdownToTextConversion(this.locString.owner, this.locString.name);
  }
  protected onEditorFocused(_element: HTMLElement): void {}
  protected detachEditor(): void {}
  protected shouldCancelBlur(_event: any): boolean {
    return false;
  }
  public get richTextContentClass(): string {
    return "";
  }
  // The question's own content class (sd-html) of an html question edited in the translation form
  // view. It goes on the editable text and not around the editor: survey-core's .sd-html styles every
  // button, div and span inside it, so the rich text toolbar and its link popup have to stay outside.
  public get contentCss(): string {
    const owner = <any>this.locString.owner;
    if (!(owner instanceof QuestionHtmlModel) || this.locString !== owner.locHtml || !this.isTranslationSurfaceString) return "";
    return owner.renderCssRoot || "";
  }
  protected checkMarkdownToTextConversion(element, name): void {
    if (!this.creator) return;
    const options = {
      element: element,
      text: <any>null,
      name: name,
      html: "",
    };
    this.creator.onHtmlToMarkdown.fire(this.creator, options);
    this.editAsText = (options.text === null);
  }

  public onCompositionStart(event: any): void {
    this.compostionInProgress = true;
  }
  public onBeforeInput(event: any): void {
    if (!this.compostionInProgress && this.maxLength > 0) {
      const currentValue = event.target.innerText;
      const insertedData = event.data || "";
      const selectionLength = getNodeSelection(event.target)?.toString().length || 0;
      const newValueLength = currentValue.length + insertedData.length - selectionLength;
      if (newValueLength > this.maxLength) {
        event.preventDefault();
      }
    }
  }
  public onInput(event: any): void {
    if (this.maxLength > 0) {
      this.characterCounter.updateRemainingCharacterCounter(this.getCounterText(event.target), this.maxLength);
    }
    if (this.editAsText && !this.compostionInProgress) {
      const options = { value: event.target?.innerText, cancel: null };
      if (this.connector)this.connector.onTextChanging.fire(this, options);
      if (options.cancel) return;
      if (this.maxLength >= 0 && event.target.innerText.length > this.maxLength) {
        event.target.innerText = event.target.innerText.substring(0, this.maxLength);
      }
    }
  }
  public onCompositionEnd(event: any): void {
    this.compostionInProgress = false;
    this.onInput(event);
  }

  protected restoresMarkup(): boolean {
    return !!this.locString.hasHtml;
  }
  // Rich mode and markdown both display markup. Plain strings display text.
  // Callers must pass markup here, not text read from the DOM: text written to innerHTML is parsed as HTML.
  private restoreEditorContent(target: HTMLElement, value: string): void {
    if (!target) return;
    if (this.restoresMarkup()) {
      target.innerHTML = value;
    } else {
      target.innerText = value;
    }
  }
  private restoreEditorText(target: HTMLElement, text: string): void {
    if (!target) return;
    target.innerText = text;
  }
  private restoreCanceledEdit(target: HTMLElement): void {
    if (this.markupBeforeEdit !== undefined) {
      this.restoreEditorContent(target, this.markupBeforeEdit);
    } else {
      this.restoreEditorText(target, this.valueBeforeEdit);
    }
  }
  // Escape has to put the previous text back before blur. React 19 does not deliver onBlur
  // when blur() is called from a keydown handler, so waiting for blur leaves the typed text on screen.
  private completeEscape(target: HTMLElement): void {
    this.blurredByEscape = false;
    this.detachEditor();
    this.restoreCanceledEdit(target);
    this.errorText = null;
    this.focused = false;
    getNodeSelection(target)?.removeAllRanges();
  }
  private isEscapeKey(event: KeyboardEvent): boolean {
    return event.key === "Escape" || event.keyCode === 27;
  }
  public onBlur(event: any): void {
    if (this.blurredByEscape) {
      this.completeEscape(event.target);
      return;
    }
    if (this.shouldCancelBlur(event)) return;
    this.detachEditor();

    const newChoiceQuestion = this.newChoiceQuestion;
    if (newChoiceQuestion) {
      this.addChoiceFromNewItem(newChoiceQuestion, this.getClearedText(event.target));
      event.target.innerText = this.locString.renderedHtml;
      this.errorText = null;
      this.focused = false;
      window?.getSelection().removeAllRanges();
      return;
    }

    const unaddedSpecialChoice = this.creator ? this.unaddedSpecialChoice : null;
    if (unaddedSpecialChoice) {
      this.addSpecialChoiceFromEdit(unaddedSpecialChoice, this.getClearedText(event.target));
      event.target.innerText = this.locString.renderedHtml;
      this.errorText = null;
      this.focused = false;
      window?.getSelection().removeAllRanges();
      return;
    }

    let clearedText = this.getClearedText(event.target);
    this.errorText = this.getErrorTextOnChanged(clearedText);

    // An untranslated string of a translation pane shows a text that is not its own (the source
    // language's one): leaving it unchanged must not store that text as the translation.
    const isShownTextUnchanged = (!this.locString.text || this.isUntranslatedString) && clearedText == this.locString.calculatedText ||
      this.isEditedMarkupUnchanged(event.target);
    if (this.locString.text != clearedText && !isShownTextUnchanged) {
      if (!this.errorText) {
        if (this.isFocusMovingToAddQuestionButton(event)) {
          const text = clearedText;
          const target = event?.target;
          setTimeout(() => this.setValueIntoLocStr(text, target), 0);
        } else {
          this.setValueIntoLocStr(clearedText, event?.target);
        }
      } else {
        this.creator?.notify(this.errorText, "error");
        this.focusedProgram = true;
        if (this.markupToRestore !== undefined) {
          this.restoreEditorContent(event.target, this.markupToRestore);
        } else {
          this.restoreEditorText(event.target, clearedText);
        }
        event.target.focus();
        return;
      }
    } else {
      // html markup is not markdown, so hasHtml stays false. Write it back as HTML.
      this.restoreEditorContent(event.target, this.locString.renderedHtml);
      this.locString.strChanged();
    }
    this.focused = false;
    getNodeSelection(event.target)?.removeAllRanges();
  }

  // The "new item" row of a choice question (question.newItem): its text is a placeholder,
  // and editing it adds a choice with the typed text
  private get newChoiceQuestion(): QuestionSelectBase {
    const item = this.locString.owner;
    if (!(item instanceof ItemValue) || !item.isGhost) return null;
    const question = item.locOwner;
    return question instanceof QuestionSelectBase && question.newItem === item ? question : null;
  }
  private newChoiceAdded: boolean = false;
  private addChoiceFromNewItem(question: QuestionSelectBase, text: string): void {
    this.newChoiceAdded = false;
    if (!this.creator || !text || text === this.locString.renderedHtml) return;
    if (!this.creator.isCanModifyProperty(question.newItem, this.locString.name)) return;
    const choices = question.choices;
    let value: any = this.creator.getNextItemValue(question);
    if (this.creator.inplaceEditChoiceValues) {
      value = !!ItemValue.getItemByValue(choices, text) ? getNextItemValue(text, choices) : text;
    }
    const item = question.createItemValue(value);
    if (!this.creator.inplaceEditChoiceValues) item.text = text;
    // One push: adding the choice with its text is a single undo step
    choices.push(item);
    this.creator.onItemValueAddedCallback(question, "choices", item, choices);
    // The "new item" row offers the next value and text
    question.newItem.value = this.creator.getNextItemValue(question);
    const nextText = getNextItemText(question.choices);
    if (nextText) question.newItem.text = nextText;
    this.newChoiceAdded = true;
  }

  // None / Other / Select All (and the same kind of built-in rows) that are shown but not added yet
  private get unaddedSpecialChoice(): { question: QuestionSelectBase, item: ItemValue, showProp: string } {
    const item = this.locString.owner;
    if (!(item instanceof ItemValue)) return null;
    const question = item.locOwner;
    if (!(question instanceof QuestionSelectBase) || question.isItemInList(item)) return null;
    const showProp = getSpecialChoiceShowProp(question, item);
    return !!showProp ? { question, item, showProp } : null;
  }
  private addSpecialChoiceFromEdit(specialChoice: { question: QuestionSelectBase, item: ItemValue, showProp: string }, text: string): void {
    if (!this.creator || !text || text === this.locString.renderedHtml) return;
    if (!this.creator.isCanModifyProperty(specialChoice.item, this.locString.name)) return;
    this.creator.startUndoRedoTransaction();
    this.setValueIntoLocStr(text, undefined);
    specialChoice.question[specialChoice.showProp] = true;
    this.creator.stopUndoRedoTransaction();
  }

  private isFocusMovingToAddQuestionButton(event: any): boolean {
    const related = event && event.relatedTarget;
    return !!related && typeof related.closest === "function" && !!related.closest(".svc-surface-btn__title-button");
  }
  // The rich text editor rewrites the markup it stores (tags, spaces between them), so its text
  // cannot be compared with the shown one.
  protected isEditedMarkupUnchanged(_target: HTMLElement): boolean {
    return false;
  }
  protected readEditedMarkup(_target: HTMLElement): string | undefined {
    return undefined;
  }
  // The text the character counter measures while typing.
  protected getCounterText(target: HTMLElement): string {
    return this.getClearedText(target);
  }
  private getClearedText(target: HTMLElement): string {
    this.markupToRestore = undefined;
    const editedMarkup = this.readEditedMarkup(target);
    if (editedMarkup !== undefined) return editedMarkup;
    let html = target.innerHTML;
    // innerText depends on layout: on blur a single-line editor loses "white-space: pre-wrap" (it is set on :focus-within only)
    // and the browser drops trailing spaces from innerText. Line breaks are removed from single-line strings anyway,
    // so read the layout-independent textContent for them.
    let text = !this.locString.allowLineBreaks && typeof target.textContent === "string" ? target.textContent : target.innerText;
    let mdText = null;
    if (this.creator && this.creator.trimValues && this.isInplaceForEditValues) {
      html = html.trim();
      text = text.trim();
    }
    if (!this.editAsText && this.creator) {
      const options = {
        element: <Base><any>this.locString.owner,
        text: <any>null,
        name: this.locString.name,
        html: html
      };
      this.creator.onHtmlToMarkdown.fire(this.creator, options);
      mdText = options.text;
    }
    // markup is only HTML or markdown produced as markup. textContent/innerText stay out of it,
    // so a rejected edit can write markup back with innerHTML without parsing typed text as HTML.
    let markup: string = undefined;
    if (mdText) {
      markup = mdText;
    } else if (this.locString.hasHtml && !this.editAsText) {
      markup = html;
      const txt = clearNewLines(markup);
      if (!this.locString.allowLineBreaks || !txt) {
        markup = txt;
      }
    }
    const owner = this.locString.owner as any;
    if (markup !== undefined) {
      const changingOptions = {
        obj: owner,
        propertyName: this.locString.name,
        value: this.locString.text,
        newValue: markup,
        doValidation: false
      };
      if (this.creator)this.creator.onValueChangingCallback(changingOptions);
      this.markupToRestore = changingOptions.newValue;
      return this.markupToRestore;
    }
    let clearedText = text;
    const txt = clearNewLines(clearedText);
    if (!this.locString.allowLineBreaks || !txt) {
      clearedText = txt;
    }
    const changingOptions = {
      obj: owner,
      propertyName: this.locString.name,
      value: this.locString.text,
      newValue: clearedText,
      doValidation: false
    };
    if (this.creator)this.creator.onValueChangingCallback(changingOptions);
    return changingOptions.newValue;
  }
  private getErrorTextOnChanged(clearedText: string): string {
    if (!this.creator) return "";
    const owner = this.locString.owner as any;
    let res = this.creator.onGetErrorTextOnValidationCallback(this.locString.name, owner, clearedText);
    if (!!res || !!clearedText) return res;
    const propJSON = owner.getPropertyByName && owner.getPropertyByName(this.locString.name);
    if (propJSON && propJSON.isRequired) return editorLocalization.getString("pe.propertyIsEmpty");
    return "";
  }
  protected get isInplaceForEditValues(): boolean {
    return !!this.creator && this.creator.inplaceEditChoiceValues &&
      this.locString.owner instanceof ItemValue &&
      !this.isTranslationSurfaceString &&
      ["noneText", "otherText", "selectAllText"].indexOf(this.locString.name) === -1;
  }
  // True for a string of a translation side-by-side pane copy: an edit there is always a
  // locale-text edit, never a choice-value one, whatever creator.inplaceEditChoiceValues says.
  private get isTranslationSurfaceString(): boolean {
    return !!this.getTranslationSurface();
  }
  // True for a string of the translation side-by-side target pane that has no text in the
  // language being translated into: the pane shows the source text in its place, muted.
  private get isUntranslatedString(): boolean {
    return this.canBeUntranslated && this.getTranslationSurface().isUntranslatedString(this.locString);
  }
  private get canBeUntranslated(): boolean {
    const surface = this.getTranslationSurface();
    return !!surface && !!surface.isUntranslatedString;
  }
  // The translation surface the string is shown on: the survey of its owner (the survey itself, the
  // question of a choice, or an element).
  private getTranslationSurface(): ITranslationSurface {
    const owner = <any>this.locString.owner;
    if (!owner) return undefined;
    let survey: SurveyModel;
    if (owner.isSurvey) survey = owner;
    else if (!!owner.locOwner) survey = owner.locOwner.survey;
    else survey = owner.survey;
    return getTranslationSurface(survey);
  }
  private setValueIntoLocStr(clearedText: any, target: HTMLElement): void {
    if (this.isInplaceForEditValues) {
      const itemValue = <ItemValue>this.locString.owner;
      if (itemValue.value !== clearedText) {
        if (!!itemValue.locOwner && !!itemValue.ownerPropertyName) {
          const choices = itemValue.locOwner[itemValue.ownerPropertyName];
          if (Array.isArray(choices) && !!ItemValue.getItemByValue(choices, clearedText)) {
            clearedText = getNextItemValue(clearedText, choices);
            if (!!target) {
              target.innerText = clearedText;
            }
          }
        }
        itemValue.value = clearedText;
      }
    } else {
      const oldStoreDefaultText = this.locString.storeDefaultText;
      this.locString.storeDefaultText = false;
      this.locString.text = clearedText;
      this.locString.storeDefaultText = oldStoreDefaultText;
    }
  }
  public done(event: Event): void {
    event.stopImmediatePropagation();
    event.preventDefault();
  }

  public onPaste(event: ClipboardEvent): void {
    if (this.editAsText) {
      const window = DomWindowHelper.getWindow();
      const document = DomDocumentHelper.getDocument();
      event.preventDefault();
      if (!window || !document) return;
      // get text representation of clipboard
      let text = event.clipboardData.getData("text/plain");
      if (!this.locString.allowLineBreaks && !this.connector?.allowLineBreaksOnEdit) text = clearNewLines(text);
      // insert text manually

      const rootNode = (event.target as HTMLElement).getRootNode() as Document | ShadowRoot;
      const isShadowDom = rootNode instanceof ShadowRoot;
      const selection = isShadowDom ? (rootNode as any).getSelection() : window.getSelection();
      if (!selection || !selection.rangeCount) return;
      selection.deleteFromDocument();
      selection.getRangeAt(0).insertNode(document.createTextNode(text));
      selection.collapseToEnd();
      this.getEditorElement().dispatchEvent(new Event("input", { bubbles: true }));
    }
  }
  public onKeyDownCapture(event: KeyboardEvent): void {
    if (!this.shouldInterceptEnter(event)) return;
    event.stopImmediatePropagation();
    this.onKeyDown(event);
  }
  // Plain Enter commits the string. Rich text keeps Enter inside inline text and list items.
  protected shouldInterceptEnter(_event: KeyboardEvent): boolean {
    return false;
  }
  protected shouldCommitEnter(event: KeyboardEvent): boolean {
    return event.keyCode === 13 && !event.shiftKey;
  }
  public onKeyDown(event: KeyboardEvent): boolean {
    if (this.shouldCommitEnter(event)) {
      // Stop the browser before blur. A contenteditable applies Enter while the key is down,
      // and that turns the markup written on blur into visible source.
      this.done(event);
      this.blurEditor();
      if (this.newChoiceAdded) {
        // Enter on the "new item" row added a choice: stay on the row to type the next one
        this.newChoiceAdded = false;
        this.connector.setAutoFocus();
        this.connector.activateEditor();
      } else if (!event.ctrlKey && !event.metaKey) {
        this.connector.onEditComplete.fire(this, {});
      }
    }
    if (this.isEscapeKey(event)) {
      const target = event.target as HTMLElement;
      // Stop the key before restoring. A contenteditable can put the typed text back when the key ends.
      this.done(event);
      this.blurredByEscape = true;
      this.detachEditor();
      this.restoreCanceledEdit(target);
      this.blurEditor();
      // onBlur clears the flag when it runs. React 19 skips that blur, so finish the cancel on the next turn.
      setTimeout(() => {
        if (!this.blurredByEscape) return;
        const active = target && target.ownerDocument ? target.ownerDocument.activeElement : null;
        if (active === target) {
          this.blurredByEscape = false;
          return;
        }
        this.completeEscape(target);
      }, 0);
    }
    if (event.keyCode === 8 && !clearNewLines((event.target as any).innerText)) {
      this.done(event);
      this.connector.onBackspaceEmptyString.fire(this, {});
    }
    this.checkConstraints(event);
    this.executeUndoRedoShortcut(event);
    return true;
  }
  // Ctrl+Z / Ctrl+Y undo and redo from inside the editor. The typed text is committed first, so it is a step
  // of the Creator's undo stack like any other: Ctrl+Z takes it back and Ctrl+Y returns it.
  private executeUndoRedoShortcut(event: KeyboardEvent): void {
    if (!this.creator || [89, 90].indexOf(event.keyCode) < 0) return;
    const shortcuts = this.creator.findSuitableShortcuts(event);
    if (shortcuts.length === 0) return;
    this.leaveEditorForUndoRedo(<HTMLElement>event.target);
    // The text is rejected: it stays in the editor for the user to correct
    if (!!this.errorText) return;
    shortcuts.forEach(shortcut => shortcut.execute(this.creator.selectedElement));
    // The renderers can replace the element with the text, so the focus returns after they have updated.
    // There is no editor to return to when the undo has removed it
    setTimeout(() => {
      const element = !!this.getEditorElement ? this.getEditorElement() : undefined;
      if (!element) return;
      // An undo of the text typed just now brings back the text rendered last: the renderers see no
      // change and leave the typed text in the element
      this.restoreEditorContent(element, this.locString.renderedHtml);
      this.activate();
    }, 0);
  }
  private leaveEditorForUndoRedo(target: HTMLElement): void {
    const isUntouched = this.contentOnFocus !== undefined && target.innerHTML === this.contentOnFocus;
    if (!isUntouched) {
      this.blurEditor();
      return;
    }
    // A blur can change a text nobody has typed in (rich text normalizes its markup). The undo would take
    // back this change only, and never get to the previous ones: the editor is left as by Escape
    this.blurredByEscape = true;
    this.blurEditor();
    if (this.blurredByEscape)this.completeEscape(target);
  }
  public onKeyUp(event: KeyboardEvent): boolean {
    const rootNode = (event.target as HTMLElement).getRootNode() as Document | ShadowRoot;
    if (event.keyCode === 9 && event.target === rootNode.activeElement) {
      select(event.target as HTMLElement);
    }
    return true;
  }
  private justFocused = false;
  private focusedEditor: HTMLElement;
  public onMouseUp(event: MouseEvent): boolean {
    if (this.justFocused) {
      this.justFocused = false;
      const selection = getNodeSelection(event.target as Node);
      if (!selection) return false;
      if (selection.focusNode && (selection.focusNode.parentElement !== event.target) || selection.toString().length == 0) {
        select(event.target as HTMLElement);
      }
      return false;
    }
    return true;
  }
  public findProperty() {
    if (!(<any>this.locString.owner).getType) return undefined;
    const ownerType: string = (<any>this.locString.owner).getType();
    if (!this.locString.name) return undefined;
    const property: JsonObjectProperty = Serializer.findProperty(ownerType, this.locString.name);
    return property;
  }
  public get maxLength(): number {
    const property: JsonObjectProperty = this.findProperty();
    if (!property || property.maxLength <= 0) return -1;
    return property.maxLength;
  }
  @property() placeholderValue: string;
  public get placeholder(): string {
    if (this.placeholderValue !== undefined) return this.placeholderValue;
    const propPlaceholder = this.findProperty()?.placeholder;
    if (!!propPlaceholder) {
      (<any>this.locString).placeholder = propPlaceholder;
    }
    if (!(<any>this.locString).placeholder) {
      this.placeholderValue = "";
      return "";
    }
    var re = /\{([^}]+)\}/g;
    this.placeholderValue = <any>new ComputedUpdater<string>(() => {
      let locPlaceholder: any = (<any>this.locString).placeholder;
      if (typeof locPlaceholder === "function") {
        locPlaceholder = locPlaceholder();
      }
      let result = editorLocalization.getString(locPlaceholder);
      let match = re.exec(result);
      while(match != null) {
        result = result.replace(re, propertyName => {
          const propertyValue = this.locString.owner && this.locString.owner[match[1]];
          return "" + propertyValue;
        });
        match = re.exec(result);
      }
      return result;
    });
    return this.placeholderValue;
  }
  public get contentEditable(): boolean {
    if (!this.creator) return true;
    return this.creator.isCanModifyProperty(<any>this.locString.owner, this.locString.name);
  }
  public get tabIndex(): number {
    return this.contentEditable ? 0 : null;
  }
  public get showCharacterCounter(): boolean {
    return this.maxLength !== -1;
  }
  public get getCharacterCounterClass(): string {
    return "svc-remaining-character-counter";
  }

  public className(text: any): string {
    return toCssClasses(
      "svc-string-editor",
      text == "" && this.placeholder == "" && "svc-string-editor--hidden",
      !this.contentEditable && "svc-string-editor--readonly",
      !!this.errorText && "svc-string-editor--error",
      !!this.locString.allowLineBreaks && "svc-string-editor--multiline",
      this.isUntranslated && "svc-string-editor--untranslated"
    );
  }
}
