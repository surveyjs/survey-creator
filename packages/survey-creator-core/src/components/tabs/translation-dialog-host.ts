import { IDialogOptions, PopupBaseViewModel, SurveyModel, settings as surveySettings, surveyLocalization } from "survey-core";
import { ISurveyCreatorOptions } from "../../creator-settings";
import { editorLocalization } from "../../editorLocalization";
import type { TranslationBase } from "./translation-base";

// The show/hide lifecycle of a side-by-side translation dialog whose cells write at once: a modal
// "survey-widget" with a close button and a single Done. It holds the open model and its popup; one
// model at a time - showing another one replaces it. Closing disposes the model and calls onClosed.
// Internal to the translation tab: not exported from the package entry.
export class TranslationDialogHost<T extends TranslationBase> {
  private modelValue: T;
  private popupValue: PopupBaseViewModel;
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
    this.hide();
    this.modelValue = model;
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
    // Hiding reports back through onHide, which closes the model; the call below is what closes a
    // model shown without a dialog at all.
    if (!!popup) popup.model.hide();
    this.close();
  }
  // The dialog is gone - by its own button or because the owner closed it. A dialog that has already
  // been replaced by a newer one reports here as well, and its model is not the open one.
  private onHidden(model: T): void {
    if (this.modelValue !== model) return;
    this.popupValue = undefined;
    this.close();
  }
  private close(): void {
    const model = this.modelValue;
    if (!model) return;
    this.modelValue = undefined;
    model.dispose();
    this.onClosed();
  }
}
