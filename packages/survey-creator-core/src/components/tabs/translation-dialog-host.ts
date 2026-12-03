import { DomDocumentHelper, IDialogOptions, PopupBaseViewModel, SurveyModel, settings as surveySettings, surveyLocalization } from "survey-core";
import { ISurveyCreatorOptions } from "../../creator-settings";
import { editorLocalization } from "../../editorLocalization";
import type { TranslationBase } from "./translation-base";

// The element that has the input focus, inside an open shadow root as well (survey-core's
// getActiveElement, which the package does not export).
function getFocusedElement(): HTMLElement {
  const doc = DomDocumentHelper.getDocument();
  let element: any = !!doc ? doc.activeElement : undefined;
  while(!!element && !!element.shadowRoot && !!element.shadowRoot.activeElement) {
    element = element.shadowRoot.activeElement;
  }
  return element;
}

// The show/hide lifecycle of a side-by-side translation dialog whose cells write at once: a modal
// "survey-widget" with a close button and a single Done. It holds the open model and its popup; one
// model at a time - showing another one replaces it. Closing disposes the model and calls onClosed.
// Internal to the translation tab: not exported from the package entry.
export class TranslationDialogHost<T extends TranslationBase> {
  private modelValue: T;
  private popupValue: PopupBaseViewModel;
  // The control that had the focus when the dialog opened (the translate action, Translate manually).
  // survey-core's popup gives the focus back to the element that has it when the popup is shown, but
  // the element strings dialog has already focused its first untranslated cell by then: React, Vue
  // and Angular mount the cells before the popup (see TranslationElementStrings.focusItem). The popup
  // gives the focus back to that cell, which goes away with the dialog, and the focus falls to the
  // page body. So the host gives it back to the opener itself when the dialog closes.
  private opener: HTMLElement;
  // The element the dialog is rendered into (the popup's container). The popup forgets it before it
  // reports the hiding, while the dialog is still in the DOM: the renderer removes it afterwards.
  private dialogElement: HTMLElement;
  constructor(private cssClass: string, private onClosed: () => void) { }
  // The model of the open dialog, or undefined while none is open.
  public get model(): T {
    return this.modelValue;
  }
  public get popup(): PopupBaseViewModel {
    return this.popupValue;
  }
  // The survey is built once the model is the open one (an onSurveyInstanceCreated handler sees it).
  public show(model: T, getSurvey: (model: T) => SurveyModel, title: string, options: ISurveyCreatorOptions): void {
    // A dialog opened from inside the one it replaces (through the API) keeps that one's opener: the
    // focused cell goes away with the replaced dialog.
    const focused = getFocusedElement();
    const opener = this.isInDialog(focused) ? this.opener : focused;
    this.hide();
    this.modelValue = model;
    this.opener = opener;
    const survey = getSurvey(model);
    // No dialog implementation at all (a headless environment): the model is still the open one,
    // so the tab keeps working through its API.
    if (!surveySettings.showDialog) return;
    // The dialog is creator UI, not survey content: it is built while the library's current locale
    // is the creator's one, so its own strings (the footer button, the close icon) are not resolved
    // in the language being translated into. The locale is given back even if a custom dialog throws.
    const prevLocale = surveyLocalization.currentLocale;
    surveyLocalization.currentLocale = editorLocalization.currentLocale;
    try {
      const popup: PopupBaseViewModel = surveySettings.showDialog(<IDialogOptions>{
        componentName: "survey-widget",
        data: { model: survey },
        title: title,
        showCloseButton: true,
        onApply: (): boolean => true,
        onHide: () => this.onHidden(model),
        cssClass: this.cssClass,
        displayMode: options.isMobileView ? "overlay" : "popup"
      }, options.rootElement);
      this.popupValue = popup;
      this.dialogElement = popup.container;
      // Close and Done do the same: a single Done, the apply action (the primary one); the other
      // footer actions are dropped. A custom dialog without an apply action keeps its own footer.
      const apply = popup.footerToolbar.getActionById("apply");
      if (!!apply) {
        const actions = popup.footerToolbar.actions;
        actions.splice(0, actions.length, apply);
        apply.title = editorLocalization.getString("pe.doneEditing");
      }
      popup.locale = editorLocalization.locale;
    } finally {
      surveyLocalization.currentLocale = prevLocale;
    }
  }
  public hide(): void {
    const popup = this.popupValue;
    this.popupValue = undefined;
    // A dialog closed by its owner gives no focus back (see restoreFocus), also when the popup
    // reports its hiding at once.
    this.opener = undefined;
    // Hiding reports back through onHide, which closes the model; the call below is what closes a
    // model shown without a dialog at all.
    if (!!popup) popup.model.hide();
    this.close();
    this.dialogElement = undefined;
  }
  // The dialog is gone - by its own button or because the owner closed it. A dialog that has already
  // been replaced by a newer one reports here as well, and its model is not the open one.
  private onHidden(model: T): void {
    if (this.modelValue !== model) return;
    const opener = this.opener;
    this.popupValue = undefined;
    this.close();
    this.restoreFocus(opener);
  }
  // Called after the popup has given the focus back itself: the opener gets it only when the focus
  // is lost - on the page body, on an element that is gone, or still in the closed dialog (the popup
  // gives it back to the dialog's own cell when it closes with no leave animation: the mobile
  // overlay, reduced motion). A dialog closed by the owner (replaced by another one, the tab goes
  // away) gives nothing back.
  private restoreFocus(opener: HTMLElement): void {
    const focused = getFocusedElement();
    const isLost = !focused || !focused.isConnected || focused === focused.ownerDocument.body || this.isInDialog(focused);
    this.dialogElement = undefined;
    if (!opener || !opener.isConnected || typeof opener.focus !== "function") return;
    if (isLost) {
      opener.focus({ preventScroll: true });
    }
  }
  // The popup's container, or - for a custom showDialog that has none - an element with the dialog's
  // own class.
  private isInDialog(element: HTMLElement): boolean {
    if (!element) return false;
    if (!!this.dialogElement && this.dialogElement.contains(element)) return true;
    const dialogClass = this.cssClass.split(" ").filter(name => name.indexOf("st-") === 0).pop();
    return !!dialogClass && typeof element.closest === "function" && !!element.closest("." + dialogClass);
  }
  private close(): void {
    const model = this.modelValue;
    this.opener = undefined;
    if (!model) return;
    this.modelValue = undefined;
    model.dispose();
    this.onClosed();
  }
}
