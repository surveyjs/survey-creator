import { ActionContainer, Base, LocalizableString, Serializer, JsonObjectProperty, property, ItemValue, ComputedUpdater, Event as SurveyEvent, Question, QuestionMultipleTextModel, MultipleTextItemModel, QuestionMatrixModel, QuestionMatrixDropdownModel, MatrixDropdownColumn, QuestionMatrixDynamicModel, QuestionSelectBase, QuestionImagePickerModel, EventBase, CharacterCounter, toCssClasses, RichText, type IRichTextEditorHandle } from "survey-core";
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
  private valueBeforeEdit: string;
  // HTML snapshot for Escape. Kept separate from valueBeforeEdit so plain text never flows into innerHTML.
  private markupBeforeEdit: string;
  // Set by getClearedText when the value being edited is markup (rich text or markdown HTML), not DOM text.
  private markupToRestore: string;
  private connector: StringEditorConnector;

  public getEditorElement: () => HTMLElement;
  public characterCounter = new CharacterCounter();

  @property() errorText: string;
  @property() focused: boolean;
  @property({ defaultValue: true }) editAsText: boolean;
  @property({ defaultValue: "none" }) richTextMode: "none" | "inline" | "block";
  @property() richTextToolbar: ActionContainer;
  @property({ defaultValue: false }) richTextToolbarOpen: boolean;
  private richTextDetach: () => void;
  // The muted look of an untranslated string of a translation pane (see isUntranslatedString), kept
  // as a property so that a renderer that tracks the view model's properties only (Vue) re-renders
  // the class when the text is written outside this editor: undo, Auto-translate All, a dialog.
  @property({ defaultValue: false }) private isUntranslated: boolean;
  compostionInProgress: boolean;

  constructor(private locString: LocalizableString, private creator?: SurveyCreatorModel) {
    super();
    this.locString = locString;
    this.updateRichTextMode();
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
    this.detachRichTextEditor();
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
  // Only a string of a translation pane can be untranslated: the designer's editors do not listen.
  private addLocStringEvents() {
    this.removeLocStringEvents();
    if (this.canBeUntranslated) {
      this.locString.onStringChanged.add(this.onLocStringChanged);
    }
    this.updateIsUntranslated();
  }
  private removeLocStringEvents() {
    this.locString?.onStringChanged.remove(this.onLocStringChanged);
  }
  private onLocStringChanged = () => {
    this.updateIsUntranslated();
  };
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
    this.updateRichTextMode();
    this.addLocStringEvents();
  }
  public checkConstraints(event: any) {
    if (event.keyCode == 13 && !this.locString.allowLineBreaks) {
      event.preventDefault();
    }

    if (event.ctrlKey || event.metaKey) {
      // Ctrl+Z/Ctrl+Y stay blocked: Creator undo applies to the committed value.
      // In rich mode Ctrl+B/Ctrl+I are left for the rich text editor.
      const blocked = this.richTextMode === "none" ? [89, 90, 66, 73] : [89, 90];
      if (blocked.indexOf(event.keyCode) !== -1) {
        event.stopImmediatePropagation();
        event.preventDefault();
      }
    }
  }

  public blurEditor: () => void;

  public onClick(event: any) {
    event.stopPropagation();
  }

  public onFocus(event: any): void {
    const text = this.locString.hasHtml ? event.target.innerHTML : event.target.innerText;
    if (!this.focusedProgram) {
      if (this.richTextMode !== "none" || this.locString.hasHtml) {
        this.markupBeforeEdit = event.target.innerHTML;
      } else {
        this.markupBeforeEdit = undefined;
        this.valueBeforeEdit = text;
      }
      this.focusedProgram = false;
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
    this.attachRichTextEditor(event.target);
  }

  private updateRichTextMode(): void {
    const mode = this.resolveRichTextMode();
    if (mode !== this.richTextMode) {
      this.detachRichTextEditor();
      this.richTextMode = mode;
    }
    if (mode !== "none") {
      this.editAsText = false;
    } else {
      this.checkMarkdownToTextConversion(this.locString.owner, this.locString.name);
    }
  }
  private resolveRichTextMode(): "none" | "inline" | "block" {
    if (!this.creator?.enableRichTextEdit) return "none";
    return RichText.getStringEditMode(this.locString.owner as unknown as Base, this.locString.name, this.locString);
  }
  private attachRichTextEditor(element: HTMLElement): void {
    if (this.richTextMode === "none" || this.richTextDetach || !element || !this.creator?.enableRichTextEdit) return;
    // Focus attaches the editor. The toolbar stays hidden until text is selected.
    let handle: IRichTextEditorHandle;
    handle = RichText.attachEditor(element, {
      mode: this.richTextMode,
      onState: () => {
        if (!this.richTextDetach) return;
        this.richTextToolbarOpen = !!handle.toolbarOpen;
      }
    });
    this.richTextToolbar = handle.toolbar;
    this.richTextToolbarOpen = !!handle.toolbarOpen;
    this.richTextDetach = () => handle.detach();
  }
  public get richTextContentClass(): string {
    if (this.richTextMode === "none") return "";
    return "sd-rich-text sd-rich-text--toolbar-on-selection" + (this.richTextToolbarOpen ? " sd-rich-text--toolbar-open" : "");
  }
  private detachRichTextEditor(): void {
    const detach = this.richTextDetach;
    this.richTextDetach = undefined;
    if (detach) detach();
    if (this.richTextToolbar)this.richTextToolbar = undefined;
    if (this.richTextToolbarOpen)this.richTextToolbarOpen = false;
  }
  private isFocusWithinRichText(event: any): boolean {
    const next = event?.relatedTarget as HTMLElement;
    const current = event?.target as HTMLElement;
    if (!next || !current || typeof current.closest !== "function" || typeof next.closest !== "function") return false;
    const box = current.closest(".sd-rich-text");
    return !!box && box.contains(next);
  }
  private isCaretInListItem(root: HTMLElement): boolean {
    const selection = getNodeSelection(root);
    if (!selection || selection.rangeCount === 0 || !root) return false;
    let node: Node = selection.anchorNode;
    while(node && node !== root) {
      if (node.nodeType === 1 && (node as HTMLElement).tagName === "LI") return true;
      node = node.parentNode;
    }
    return false;
  }
  private getRichClearedText(target: HTMLElement): string {
    const html = target.innerHTML;
    const options = {
      element: <Base><any>this.locString.owner,
      text: <any>null,
      name: this.locString.name,
      html: html
    };
    this.creator.onHtmlToMarkdown.fire(this.creator, options);
    let clearedText: string;
    if (options.text !== null) {
      clearedText = options.text;
    } else {
      clearedText = RichText.sanitizeHtml(html, { inline: this.richTextMode === "inline" }) || "";
    }
    const changingOptions = {
      obj: this.locString.owner as any,
      propertyName: this.locString.name,
      value: this.locString.text,
      newValue: clearedText,
      doValidation: false
    };
    this.creator.onValueChangingCallback(changingOptions);
    return changingOptions.newValue;
  }
  private checkMarkdownToTextConversion(element, name): void {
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
      var text: string = this.getClearedText(event.target);
      this.characterCounter.updateRemainingCharacterCounter(text, this.maxLength);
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

  // Rich mode and markdown both display markup. Plain strings display text.
  // Callers must pass markup here, not text read from the DOM: text written to innerHTML is parsed as HTML.
  private restoreEditorContent(target: HTMLElement, value: string): void {
    if (!target) return;
    if (this.richTextMode !== "none" || this.locString.hasHtml) {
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
    this.detachRichTextEditor();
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
    if (this.isFocusWithinRichText(event)) return;
    this.detachRichTextEditor();

    let clearedText = this.getClearedText(event.target);
    this.errorText = this.getErrorTextOnChanged(clearedText);

    // An untranslated string of a translation pane shows a text that is not its own (the source
    // language's one): leaving it unchanged must not store that text as the translation.
    const isShownTextUnchanged = (!this.locString.text || this.isUntranslatedString) && clearedText == this.locString.calculatedText;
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

  private isFocusMovingToAddQuestionButton(event: any): boolean {
    const related = event && event.relatedTarget;
    return !!related && typeof related.closest === "function" && !!related.closest(".svc-surface-btn__title-button");
  }
  private getClearedText(target: HTMLElement): string {
    this.markupToRestore = undefined;
    if (this.richTextMode !== "none" && this.creator?.enableRichTextEdit) {
      this.markupToRestore = this.getRichClearedText(target);
      return this.markupToRestore;
    }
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
  private get isInplaceForEditValues(): boolean {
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
    // Inline Enter inserts a <br> and stays in the string. Block Enter commits,
    // except Shift+Enter and a caret inside a list item, which the editor handles.
    if (this.richTextMode !== "block" || event.keyCode !== 13 || event.shiftKey) return;
    if (this.isCaretInListItem(event.target as HTMLElement)) return;
    event.stopImmediatePropagation();
    this.onKeyDown(event);
  }
  public onKeyDown(event: KeyboardEvent): boolean {
    if (event.keyCode === 13 && !event.shiftKey && this.richTextMode !== "inline") {
      if (this.richTextMode === "block" && this.isCaretInListItem(event.target as HTMLElement)) {
        return true;
      }
      // Stop the browser before blur. A contenteditable applies Enter while the key is down,
      // and that turns the markup written on blur into visible source.
      this.done(event);
      this.blurEditor();
      if (!event.ctrlKey && !event.metaKey) {
        this.connector.onEditComplete.fire(this, {});
      }
    }
    if (this.isEscapeKey(event)) {
      const target = event.target as HTMLElement;
      // Stop the key before restoring. A contenteditable can put the typed text back when the key ends.
      this.done(event);
      this.blurredByEscape = true;
      this.detachRichTextEditor();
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
    return true;
  }
  public onKeyUp(event: KeyboardEvent): boolean {
    const rootNode = (event.target as HTMLElement).getRootNode() as Document | ShadowRoot;
    if (event.keyCode === 9 && event.target === rootNode.activeElement) {
      select(event.target as HTMLElement);
    }
    return true;
  }
  private justFocused = false;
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
