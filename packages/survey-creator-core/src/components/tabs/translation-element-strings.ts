import {
  Base, DomDocumentHelper, ILocalizableOwner, ILocalizableString, ItemValue, LocalizableString, Question,
  QuestionButtonGroupModel, Serializer, SurveyModel
} from "survey-core";
import { ISurveyCreatorOptions } from "../../creator-settings";
import { editorLocalization } from "../../editorLocalization";
import { isTranslationElement } from "./translation-tree-walk";
import { TranslationTable } from "./translation-table";
import { TranslationBase } from "./translation-base";

// The Used Strings / All Strings button group of the element strings dialog and its values.
export const translationStringsFilterName = "svc-translation-strings-filter";
const translationStringsFilterUsed = "used";
const translationStringsFilterAll = "all";

// How long the strings dialog keeps trying to put the focus into the editor it was asked to open
// (see TranslationElementStrings.focusItem): a rendered dialog serves the request at once, and a
// slow one within a few frames - after a second of waiting the string is not being rendered at all.
const focusCellAttemptDelay = 50;
const focusCellMaxAttempts = 20;

// The text of an html string, for a place that renders plain text only (the element strings dialog
// title). Parsed into an inert document: nothing in it loads or runs. Without DOMParser (no DOM, so
// nothing is rendered) it is the given fallback text: markup is never stripped by a regular
// expression, which leaves fragments of nested or broken tags behind.
function getHtmlText(html: string, fallbackText: string): string {
  if (typeof DOMParser === "undefined") return fallbackText;
  return new DOMParser().parseFromString(html, "text/html").body.textContent || "";
}

// The model of the element strings dialog: a translation scoped to a single element of the real
// survey (the survey itself, a page, a panel or a question). Its survey is the grid view's table in
// the "element" layout (String / Source / Target, no groups), with the Used Strings / All Strings
// switch above the rows. The rows bind to the real localizable strings (a column's choices are the
// column templateQuestion's own items), never to the pane copies, and the cells write at once.
export class TranslationElementStrings extends TranslationBase {
  constructor(survey: SurveyModel, private elementValue: Base, options: ISurveyCreatorOptions = null) {
    super(survey, options, true);
  }
  public get element(): Base {
    return this.elementValue;
  }
  // The title of the element the dialog edits, in the language it is translated from (not the edited
  // survey's current language, which is the target one), then in the default language, as the
  // survey shows a missing translation. Without a title: the element's name, or the survey's type name.
  public get elementTitle(): string {
    const element = <any>this.element;
    const locTitle: LocalizableString = element.locTitle;
    const text = !!locTitle ? locTitle.getLocaleText(this.sourceLocale || "") || locTitle.getLocaleText("") : "";
    if (!!text) return text;
    return element === <any>this.survey ? editorLocalization.getString("ed.surveyTypeName") : element.name;
  }
  // The dialog title. A popup title is plain text, so a title the application renders as markdown
  // (through the markdown event of the edited survey) shows the text of that markup, not its syntax.
  public get elementTitleText(): string {
    const text = this.elementTitle;
    const html = (<ILocalizableOwner><any>this.element).getMarkdownHtml(text, "title");
    return !!html ? getHtmlText(html, text) : text;
  }
  // Set by the owner - the all/used strings choice is kept for the next element.
  public onShowAllStringsChanged: (value: boolean) => void;
  protected createStringsTable(): TranslationTable {
    return new TranslationTable(this, { layout: "element" });
  }
  // The dialog's survey, built once by buildDialogSurvey. The strings survey of the base class is
  // never built for this model (see hasStringsSurveyUI): a shown dialog keeps rendering the survey it
  // was opened with, so the filter switch rebuilds the rows inside it (see reset).
  private dialogSurveyValue: SurveyModel;
  public get dialogSurvey(): SurveyModel {
    return this.dialogSurveyValue;
  }
  protected get hasStringsSurveyUI(): boolean {
    return false;
  }
  // onSurveyInstanceCreated gets the reason (and so the area) the dialog has always had.
  public buildDialogSurvey(): SurveyModel {
    if (!this.dialogSurveyValue && !this.isDisposed) {
      this.dialogSurveyValue = this.stringsTable.createSurvey(this.root, (survey: SurveyModel): void => {
        // A dialog holds a few strings: every row renders at once, so a string can get the focus.
        survey.lazyRenderEnabled = false;
        survey.pages[0].addElement(this.createStringsFilterQuestion(), 0);
        survey.onValueChanged.add(this.onDialogSurveyValueChanged);
      }, undefined, "translation_element_strings");
    }
    return this.dialogSurveyValue;
  }
  // The Used Strings / All Strings switch: a button group, which is a radio group for the keyboard.
  // An element with no stored strings shows all of them and cannot switch back: the used-strings list
  // is empty there (see TranslationSideBySide.createElementStringsModel). The choice is disabled by
  // its enableIf, because survey-core enables every choice without one when it runs the conditions.
  private createStringsFilterQuestion(): QuestionButtonGroupModel {
    const question = <QuestionButtonGroupModel>Serializer.createClass("buttongroup");
    question.name = translationStringsFilterName;
    // The title is not shown, but it is the group's accessible name (a hidden title falls back to the name).
    question.title = editorLocalization.getString("ed.translationStringsFilter");
    question.titleLocation = "hidden";
    // A mode is always chosen: in a narrow dialog the switch renders as a dropdown, which could be cleared.
    question.allowClear = false;
    const used = new ItemValue(translationStringsFilterUsed, editorLocalization.getString("ed.translationUsedStrings"));
    if (!this.hasUsedStrings) used.enableIf = "false";
    const all = new ItemValue(translationStringsFilterAll, editorLocalization.getString("ed.translationShowAllStrings"));
    question.choices = [used, all];
    question.value = this.showAllElementStrings ? translationStringsFilterAll : translationStringsFilterUsed;
    return question;
  }
  public get stringsFilterQuestion(): QuestionButtonGroupModel {
    const survey = this.dialogSurveyValue;
    return !!survey ? <QuestionButtonGroupModel>survey.getQuestionByName(translationStringsFilterName) : undefined;
  }
  private onDialogSurveyValueChanged = (_: SurveyModel, options: any): void => {
    if (options.name !== translationStringsFilterName || this.isDisposed) return;
    this.showAllElementStrings = options.value === translationStringsFilterAll;
  };
  // The first row whose target has no text of its own, among the strings isCounted accepts: the dialog
  // puts the focus there when it opens.
  public getFirstUntranslatedLocString(isCounted?: (locStr: ILocalizableString) => boolean): ILocalizableString {
    const target = this.targetLocale || "";
    if (!target) return undefined;
    const item = this.stringsTable.rowItems.filter(rowItem =>
      !this.getTargetText(rowItem, target) && (!isCounted || isCounted(rowItem.locString)))[0];
    return !!item ? item.locString : undefined;
  }
  // Puts the input focus into the dialog's editor of a string: the target cell of its row.
  public focusItem(locStr: ILocalizableString): void {
    const question = this.getItemCellQuestion(locStr);
    if (!question || this.isDisposed) return;
    // The cell is usually not in the DOM yet: the model is created and focused in one step, and
    // the dialog renders it afterwards. The request is kept until the input has the focus - every
    // framework whose matrix cells report themselves as rendered (react/vue/angular, see their
    // MatrixDropdownCell components) tries it again as soon as the cell is there, and the
    // retries below cover the ones that report nothing and a cell that renders later still.
    if (this.focusCell !== question) {
      this.stopFocusCell();
      this.focusCell = question;
      question.onAfterRenderElement.add(this.onFocusCellRendered);
    }
    this.focusCellAttempts = focusCellMaxAttempts;
    this.focusCellInput();
  }
  // The id of the input of the dialog's editor of a string.
  public getItemInputId(locStr: ILocalizableString): string {
    const question = this.getItemCellQuestion(locStr);
    return !!question ? question.inputId : undefined;
  }
  // The cell whose input is still owed the focus, and what is left of the waiting for it.
  private focusCell: Question;
  private focusCellAttempts: number = 0;
  private focusCellTimer: any;
  private onFocusCellRendered = (sender: any): void => {
    if (sender === this.focusCell) {
      this.focusCellInput();
    }
  };
  private focusCellInput(): void {
    const question = this.focusCell;
    if (!question || this.isDisposed) return;
    question.focusInputElement(false);
    // Served, or given up on: a cell that never renders must not keep the timer alive.
    if (this.isFocusCellFocused() || this.focusCellAttempts-- <= 0) {
      this.stopFocusCell();
      return;
    }
    if (!this.focusCellTimer) {
      this.focusCellTimer = setTimeout(() => {
        this.focusCellTimer = undefined;
        this.focusCellInput();
      }, focusCellAttemptDelay);
    }
  }
  private isFocusCellFocused(): boolean {
    const question = this.focusCell;
    if (!question) return false;
    const root: any = (<any>question.survey)?.rootElement?.getRootNode() || DomDocumentHelper.getDocument();
    const active = !!root ? root.activeElement : undefined;
    return !!active && active.id === question.inputId;
  }
  private stopFocusCell(): void {
    if (!!this.focusCellTimer) {
      clearTimeout(this.focusCellTimer);
      this.focusCellTimer = undefined;
    }
    if (!this.focusCell) return;
    this.focusCell.onAfterRenderElement.remove(this.onFocusCellRendered);
    this.focusCell = undefined;
  }
  private getItemCellQuestion(locStr: ILocalizableString): Question {
    return !!locStr && !!this.dialogSurveyValue ? this.stringsTable.getTargetCellQuestion(locStr) : undefined;
  }
  protected getRootTranslationObj(): { obj: Base, name: string } {
    return { obj: this.elementValue, name: (<any>this.elementValue).name || "survey" };
  }
  // The survey/page/panel dialogs cover only the element's own strings - the nested survey
  // elements carry translate actions of their own. The question dialog keeps its whole
  // subtree (column choices, template elements): those strings cannot be reached elsewhere.
  public canShowElementGroupCore(obj: Base): boolean {
    if ((<any>this.elementValue).isQuestion) return true;
    return !isTranslationElement(obj);
  }
  // Cleared when the element has no stored strings and the dialog fell back to the
  // all-strings mode (see createElementStringsModel).
  public hasUsedStrings: boolean = true;
  // The all/used strings filter of the element dialogs - deliberately not the base
  // showAllStrings, which is the strings grid's own reactive filter (the tab toolbar drives it,
  // and its onSet resets the model behind the caller's back). This one belongs to the element
  // dialogs alone: it is a plain field, it applies the change itself in one step, and its
  // value is handed to the owner to open the next element's dialog with.
  private showAllElementStringsValue: boolean = false;
  public get showAllElementStrings(): boolean {
    return this.showAllElementStringsValue;
  }
  public set showAllElementStrings(val: boolean) {
    if (this.showAllElementStringsValue === val) return;
    // The owner is told first: it stores the choice, and the next element's dialog opens in the
    // mode the user has just chosen.
    if (!!this.onShowAllStringsChanged)this.onShowAllStringsChanged(val);
    this.applyShowAllElementStrings(val);
  }
  // The empty-element fallback (see createElementStringsModel): the same switch without the
  // storing - it is not a choice the user made.
  public forceShowAllElementStrings(): void {
    this.hasUsedStrings = false;
    this.applyShowAllElementStrings(true);
  }
  private applyShowAllElementStrings(val: boolean): void {
    this.showAllElementStringsValue = val;
    // The tree filter is read off the base property (see TranslationGroup.showAllStrings), so
    // it follows - set directly, because its reactive onSet would reset the model a second time.
    this.setPropertyValueDirectly("showAllStrings", val);
    // Before the first reset there is no tree and no survey to rebuild yet.
    if (!!this.root) {
      this.reset();
    }
    // A switch made through the model, not by the button group, shows on the button group too. Its
    // value change comes back to the setter above, which finds nothing to do.
    const question = this.stringsFilterQuestion;
    if (!!question) question.value = val ? translationStringsFilterAll : translationStringsFilterUsed;
  }
  // The all/used strings switch rebuilds the tree; the rows of the shown survey follow it.
  public reset(alwaysReset: boolean = true): void {
    super.reset(alwaysReset);
    if (!!this.dialogSurveyValue) {
      this.stopFocusCell();
      this.stringsTable.refill(this.root);
    }
  }
  // A real-survey string edited elsewhere (Autotranslate all, undo/redo, the panes) shows up in the
  // cells right away - the dialog and the panes edit the same strings.
  public updateMatrixData(): void {
    this.updateStringsSurveyData();
  }
  // A locale switch does not rebuild the panes (as long as a target language stays selected), so the
  // open dialog follows it here: the table rebuilds its locale columns on either change (see
  // TranslationBase.onPropertyValueChanged). The rows are the element's strings and belong to no
  // language.
  public updateLocales(sourceLocale: string, targetLocale: string): void {
    if (this.isDisposed) return;
    this.sourceLocale = sourceLocale;
    this.targetLocale = targetLocale;
  }
  // Whether the dialog covers the string - the owner asks before it treats an unmapped string change
  // as a structural one (see TranslationSideBySide.onCreatorSurveyPropertyChangedCore).
  public hasLocString(locStr: ILocalizableString): boolean {
    if (!locStr || !this.root) return false;
    return this.root.allLocItems.some(item => item.locString === locStr);
  }
  public dispose(): void {
    this.stopFocusCell();
    const survey = this.dialogSurveyValue;
    this.dialogSurveyValue = undefined;
    if (!!survey) survey.onValueChanged.remove(this.onDialogSurveyValueChanged);
    super.dispose();
    if (!!survey) survey.dispose();
  }
}
