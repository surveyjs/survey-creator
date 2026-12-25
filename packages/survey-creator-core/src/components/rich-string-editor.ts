import { Base, LocalizableString, RichText, type IRichTextEditorHandle } from "survey-core";
import { SurveyCreatorModel } from "../creator-base";
import { getNodeSelection } from "../utils/html-element-utils";
import { CreatorRichTextEditMode, getCreatorRichTextEditMode } from "../utils/rich-text";
import { StringEditorViewModelBase } from "./string-editor";

export class RichStringEditorViewModel extends StringEditorViewModelBase {
  private richTextDetach: () => void;

  protected getBlockedKeyCodes(): number[] {
    // Ctrl+B/Ctrl+I stay with the rich text editor. Ctrl+Z/Ctrl+Y stay blocked.
    return this.richTextMode === "none" ? [89, 90, 66, 73] : [89, 90];
  }
  protected rememberValueBeforeEdit(event: any, text: string): void {
    if (this.richTextMode !== "none" || this.locString.hasHtml) {
      this.markupBeforeEdit = event.target.innerHTML;
    } else {
      this.markupBeforeEdit = undefined;
      this.valueBeforeEdit = text;
    }
  }
  protected updateEditorMode(): void {
    const mode = this.resolveRichTextMode();
    if (mode !== this.richTextMode) {
      this.detachEditor();
      this.richTextMode = mode;
    }
    if (mode !== "none") {
      this.editAsText = false;
    } else {
      this.checkMarkdownToTextConversion(this.locString.owner, this.locString.name);
    }
  }
  protected onEditorFocused(element: HTMLElement): void {
    this.attachRichTextEditor(element);
  }
  public get richTextContentClass(): string {
    if (this.richTextMode === "none") return "";
    return "sd-rich-text sd-rich-text--toolbar-on-selection" + (this.richTextToolbarOpen ? " sd-rich-text--toolbar-open" : "");
  }
  protected detachEditor(): void {
    const detach = this.richTextDetach;
    this.richTextDetach = undefined;
    if (detach) detach();
    if (this.richTextToolbar)this.richTextToolbar = undefined;
    if (this.richTextToolbarOpen)this.richTextToolbarOpen = false;
  }
  protected shouldCancelBlur(event: any): boolean {
    return this.isFocusWithinRichText(event);
  }
  protected restoresMarkup(): boolean {
    return this.richTextMode !== "none" || super.restoresMarkup();
  }
  protected readEditedMarkup(target: HTMLElement): string | undefined {
    if (this.richTextMode === "none" || !this.creator?.enableRichTextEdit) return undefined;
    this.markupToRestore = this.getRichClearedText(target);
    return this.markupToRestore;
  }
  protected isEditedMarkupUnchanged(target: HTMLElement): boolean {
    if (this.richTextMode === "none" || this.markupBeforeEdit === undefined) return false;
    return this.sanitizeMarkup(target.innerHTML) === this.sanitizeMarkup(this.markupBeforeEdit);
  }
  private sanitizeMarkup(html: string): string {
    return RichText.sanitizeHtml(html, { inline: this.richTextMode === "inline" }) || "";
  }
  protected shouldInterceptEnter(event: KeyboardEvent): boolean {
    // Inline Enter inserts a <br> and stays in the string. Block Enter commits,
    // except Shift+Enter and a caret inside a list item, which the editor handles.
    if (this.richTextMode !== "block" || event.keyCode !== 13 || event.shiftKey) return false;
    return !this.isCaretInListItem(event.target as HTMLElement);
  }
  protected shouldCommitEnter(event: KeyboardEvent): boolean {
    if (event.keyCode !== 13 || event.shiftKey || this.richTextMode === "inline") return false;
    if (this.richTextMode === "block" && this.isCaretInListItem(event.target as HTMLElement)) return false;
    return true;
  }

  // A string can get markup the rich editor drops after the editor is created (undo, an API call).
  protected listensToStringChanges(): boolean {
    return true;
  }
  protected onLocStringTextChanged(): void {
    this.updateEditorMode();
  }
  // The counter measures what the user sees, the way onBeforeInput limits it, not the stored markup.
  protected getCounterText(target: HTMLElement): string {
    if (this.richTextMode === "none") return super.getCounterText(target);
    return target.innerText || "";
  }
  // With inplaceEditChoiceValues a choice string edits the choice value, which is plain text.
  private resolveRichTextMode(): CreatorRichTextEditMode {
    if (this.isInplaceForEditValues) return "none";
    return getRichTextEditMode(this.locString, this.creator);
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
      clearedText = this.sanitizeMarkup(html);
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
}

export function createStringEditorViewModel(locString: LocalizableString, creator?: SurveyCreatorModel): StringEditorViewModelBase {
  if (getRichTextEditMode(locString, creator) !== "none") return new RichStringEditorViewModel(locString, creator);
  return new StringEditorViewModelBase(locString, creator);
}
function getRichTextEditMode(locString: LocalizableString, creator: SurveyCreatorModel | undefined): CreatorRichTextEditMode {
  if (!locString) return "none";
  return getCreatorRichTextEditMode(locString.owner as unknown as Base, locString.name, locString, creator);
}
