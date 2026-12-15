import { Base, Question, Serializer, SurveyModel, toCssClasses } from "survey-core";
import type { SurveyCreatorModel } from "../creator-base";
import type { TabDesignerPlugin } from "./tabs/designer-plugin";
import { editorLocalization } from "../editorLocalization";
import { SurveyHelper } from "../survey-helper";
import { QuestionExpressionEditModel } from "../custom-questions/question-expression-edit";
import { editorTextToExpression, expressionToEditorText } from "../expression-editor/expression-text-escapes";
import { validateExpressionText } from "../expression-editor/expression-validation";
import { addErroredValueListener, getErroredValue, removeErroredValueListener, setErroredValue } from "../property-grid/errored-value-cache";

const maxTextLength = 100;
// the in-place editor's rows: it grows from them as the expression gets longer
const editorRows = 1;

// An Expression question renders nothing in the designer (its value is calculated at runtime), so its banner
// shows the expression instead: a one-line summary (text), and the whole expression in a read-only field that
// turns into the editor in place when the property can be edited (canEdit, checked when the edit starts).
// The question's adorner creates the model for an Expression question and disposes it when it lets the question go.
// The renderer shows the field (fieldText, fieldCss, textCss) and starts the edit mode from it (a click calls
// startEditing, keys go to onFieldKeyDown), shows the editor question while the edit mode is on, and passes the
// editor's keys and focus changes here. The model keeps the focus and the toolbar fit: the renderer calls
// afterRenderField / beforeDestroyField when the field mounts and goes, and afterRenderEditor after the editor renders.
export class ExpressionBannerModel extends Base {
  // the editor's text when the edit mode started
  private editStartText: string;
  // the editor the focus was put in: once per edit session
  private focusedEditor: QuestionExpressionEditModel;
  // the edit mode was left with a key: the focus goes back to the field once it renders again
  private isFieldFocusPending: boolean = false;
  // the field's text keeps room for the toolbar buttons the editor shows at its width
  private fieldTextElement: HTMLElement;
  private fieldTextResizeObserver: ResizeObserver;

  // selectQuestion: the adorner selects the question when the edit mode starts, if it can
  constructor(public readonly creator: SurveyCreatorModel, public readonly question: Question, private selectQuestion: () => void) {
    super();
    addErroredValueListener(question, this.onErroredValueChanged);
    this.designer?.expressionBanners.add(this);
  }
  public getType(): string {
    return "expressionbanner";
  }
  // The one-line summary of the expression. Stored, as the field's text is: the renderers redraw on the model's
  // property changes, not on the question's.
  public get text(): string {
    return this.getPropertyValue("text", undefined, () => this.getText());
  }
  // The field shows the whole expression, with its line breaks, as the editor shows it: the text stays in place
  // when the editor takes the field's place. The placeholder while there is no expression.
  public get fieldText(): string {
    return this.getPropertyValue("fieldText", undefined, () => this.getEditorText()) || this.placeholder;
  }
  public get placeholder(): string {
    return this.creator.getLocString("ed.expressionBannerPlaceholder");
  }
  // The field's accessible name. The key's name is from the time the banner had a link to the property grid:
  // every language has a translation of it, and its text names the field too
  public get fieldLabel(): string {
    return this.creator.getLocString("ed.expressionBannerLinkText");
  }
  // the most lines the field shows: the editor grows up to as many (QuestionExpressionEditModel.maxRows)
  public get fieldMaxRows(): number {
    return QuestionExpressionEditModel.getMaxRows(editorRows);
  }
  // The idle field looks like the editor's field: the classes of a comment box, as the editor gets them
  public get fieldCss(): string {
    const css = this.getCommentCss();
    return toCssClasses(css.root, "svc-expression-banner__field", this.hasProblem && css.onError);
  }
  public get textCss(): string {
    return toCssClasses(this.getCommentCss().control, "svc-expression-banner__text");
  }
  // the id of the field's text: the expression describes the field (aria-describedby)
  public get textId(): string {
    return this.question.id + "_expression_banner";
  }
  public get editor(): QuestionExpressionEditModel {
    return this.getPropertyValue("editor");
  }
  public get isEditing(): boolean {
    return !!this.editor;
  }
  public canEdit(): boolean {
    const creator = this.creator;
    const el: any = this.question;
    if (!el || creator.readOnly || !creator.isSidebarVisible) return false;
    // Banners live on the designer tab: it holds the edit session.
    // setSidebarEnabled(false) collapses the sidebar and keeps it closed: no property is edited then.
    const designer = this.designer;
    if (!designer || !designer.isSidebarEnabled) return false;
    const prop = Serializer.findProperty(el.getType(), "expression");
    if (!SurveyHelper.isPropertyVisible(el, prop, creator) || !creator.isCanModifyProperty(el, "expression")) return false;
    // the property grid hides the editor by the property's visibleIf and disables it by its enableIf
    // (propertyVisibleIf, propertyEnableIf): the field follows them
    if (!prop.isVisible("", el) || !prop.isEnable(el)) return false;
    return !prop.overridingProperty || !el[prop.overridingProperty];
  }
  // The adorner calls it when the question's expression changes
  public onExpressionChanged(): void {
    if (this.erroredExpression !== undefined) {
      // a new value replaces the text that was not written; the cache's listener updates the text
      setErroredValue(this.question, "expression", undefined);
    } else {
      this.updateText();
    }
  }
  // The designer tab calls it when a question, panel or calculated value is added, removed or renamed:
  // the problem flag is checked again when it is next read
  public resetProblem(): void {
    this.resetPropertyValue("hasProblem");
  }

  public startEditing(): void {
    if (this.isEditing || this.isDisposed || !this.canEdit()) return;
    const designer = this.designer;
    const editingBanner = designer.editingExpressionBanner;
    if (!!editingBanner && editingBanner !== this) editingBanner.commitEditing();
    this.selectQuestion();
    const editor = this.createEditor();
    designer.editingExpressionBanner = this;
    this.setPropertyValue("editor", editor);
  }
  // Writes the text through the path of a property grid edit: onBeforePropertyChanged, one undo step,
  // onModified. As in the property grid, text with an error (the editor's checks, onPropertyDisplayCustomError)
  // is not written: it is kept for the next edit, and the field shows it with the error style.
  public commitEditing(): void {
    const editor = this.editor;
    if (!editor) return;
    const engine = editor.editor;
    const text = !!engine ? engine.text : (editor.value || "");
    const startText = this.editStartText;
    this.endEditing();
    // Nothing typed: a value set meanwhile (by a collaborator, by code) stays. A kept text is checked again
    // (a new question or calculated value may have made it valid); a value set meanwhile has dropped it.
    if (text === startText && this.erroredExpression === undefined) return;
    const el: any = this.question;
    // editing is no longer allowed (a collaboration lock, a read-only creator): the text is dropped
    if (!el || el.isDisposed || !this.canEdit()) return;
    const oldValue = el.expression;
    const newValue = editorTextToExpression(text);
    // the cache's listeners update the text, and the property grid's editor
    if (!!this.getError(newValue)) {
      setErroredValue(el, "expression", text);
      return;
    }
    setErroredValue(el, "expression", undefined);
    if (newValue === String(oldValue ?? "")) return;
    const options = { obj: el, propertyName: "expression", value: oldValue, newValue: newValue, doValidation: false };
    this.creator.onValueChangingCallback(options);
    el.expression = options.newValue;
  }
  // The property keeps its value
  public cancelEditing(): void {
    this.endEditing();
  }
  // The field's keys: Enter and Space start the edit mode. Returns true when the key is handled.
  public onFieldKeyDown(event: { key: string, preventDefault?: () => void }): boolean {
    if (!event) return false;
    const key = event.key;
    if (key !== "Enter" && key !== " " && key !== "Spacebar") return false;
    // Space would scroll the page
    event.preventDefault?.();
    this.startEditing();
    return true;
  }
  // The keys the editor doesn't handle itself (it stops them): Esc cancels, Ctrl+Enter commits, and the focus goes
  // back to the field once it renders again (afterRenderField). Returns true when the key is handled.
  public onEditorKeyDown(event: { key: string, ctrlKey?: boolean, metaKey?: boolean, shiftKey?: boolean, altKey?: boolean, preventDefault?: () => void, stopPropagation?: () => void }): boolean {
    const editor = this.editor;
    if (!editor || !event) return false;
    const engine = editor.editor;
    // a list of the editor is open: the key is the list's
    if (!!engine && (engine.isSuggestionsVisible || engine.isToolbarListVisible)) return false;
    const key = event.key;
    const isCtrl = !!event.ctrlKey || !!event.metaKey;
    const isCancel = (key === "Escape" || key === "Esc") && !isCtrl && !event.shiftKey && !event.altKey;
    const isCommit = key === "Enter" && isCtrl && !event.shiftKey && !event.altKey;
    if (!isCancel && !isCommit) return false;
    // set before the edit ends: a renderer may render the field again while it ends
    this.isFieldFocusPending = true;
    if (isCancel) {
      this.cancelEditing();
    } else {
      this.commitEditing();
    }
    event.preventDefault?.();
    event.stopPropagation?.();
    return true;
  }
  // The renderer calls it when the focus leaves an element of the editor: container holds the textarea,
  // the toolbar with its pickers and the problem's box. The edit is committed when the focus leaves it.
  public onEditorFocusOut(event: { target?: any, relatedTarget?: any }, container: HTMLElement): void {
    if (!this.isEditing || !event) return;
    const next = event.relatedTarget;
    if (!!next) {
      if (!!container && container.contains(next)) return;
    } else if (!!event.target && event.target.isConnected === false) {
      // an element removed by a redraw (a closed picker's search box): the focus didn't go anywhere
      return;
    }
    this.commitEditing();
  }
  // The renderer calls it after the idle field renders: field is the element with the field's keys, text the element
  // with fieldText and textCss. The text keeps room for the toolbar buttons the editor shows at the field's width,
  // and again when it resizes. The observer watches the border box: the padding fitToolbar sets changes the content
  // box, so it doesn't trigger the observer again. With no ResizeObserver (jsdom) only this first fit runs.
  // The same elements again change nothing but the focus: a renderer may call it after every render.
  public afterRenderField(field: HTMLElement, text: HTMLElement): void {
    if (this.isDisposed) return;
    if (this.isFieldFocusPending && !!field) {
      this.isFieldFocusPending = false;
      field.focus();
    }
    if (text === this.fieldTextElement) return;
    this.beforeDestroyField();
    if (!text) return;
    this.fieldTextElement = text;
    QuestionExpressionEditModel.fitToolbar(text);
    if (typeof ResizeObserver === "undefined") return;
    this.fieldTextResizeObserver = new ResizeObserver(() => QuestionExpressionEditModel.fitToolbar(text));
    this.fieldTextResizeObserver.observe(text, { box: "border-box" });
  }
  // The renderer calls it before the idle field goes (the editor takes its place, the banner unmounts)
  public beforeDestroyField(): void {
    this.fieldTextResizeObserver?.disconnect();
    this.fieldTextResizeObserver = undefined;
    this.fieldTextElement = undefined;
  }
  // The renderer calls it after the editor renders, the first time and on redraws: the focus goes to the textarea,
  // with the caret at the end, once per edit session
  public afterRenderEditor(): void {
    const editor = this.editor;
    if (!editor || editor === this.focusedEditor) return;
    this.focusedEditor = editor;
    this.focusEditor();
  }
  // The text being edited is dropped: the property keeps the committed value
  public dispose(): void {
    this.endEditing();
    this.beforeDestroyField();
    removeErroredValueListener(this.question, this.onErroredValueChanged);
    this.designer?.expressionBanners.delete(this);
    super.dispose();
  }

  private get designer(): TabDesignerPlugin {
    return this.creator.getPlugin<TabDesignerPlugin>("designer", false);
  }
  private focusEditor(): void {
    const editor = this.editor;
    const engine = editor?.editor;
    if (!engine) return;
    const length = engine.text.length;
    editor.onEditorTextUpdated.fire(editor, { text: engine.text, selectionStart: length, selectionEnd: length, focus: true });
  }
  // the text of an edit that was not written changed: here, or in the property grid
  private onErroredValueChanged = (obj: Base, propertyName: string): void => {
    if (propertyName !== "expression") return;
    this.updateText();
  };
  private updateText(): void {
    this.setPropertyValue("text", this.getText());
    this.setPropertyValue("fieldText", this.getEditorText());
    this.resetPropertyValue("hasProblem");
  }
  // Whether the expression has a problem the editor marks: the field shows it. Stored as the text is,
  // checked again when the expression changes, not on each render.
  private get hasProblem(): boolean {
    return this.getPropertyValue("hasProblem", undefined, () => this.calcHasProblem());
  }
  private calcHasProblem(): boolean {
    if (this.erroredExpression !== undefined) return true;
    const expression = (<any>this.question).expression;
    if (expression === undefined || expression === null || expression === "") return false;
    return !!validateExpressionText(this.question, "expression", String(expression), this.creator);
  }
  // The text of an edit that was not written for an error: the property grid keeps it in the same place
  // and shows it in its editor (errored-value-cache)
  private get erroredExpression(): string {
    return getErroredValue(this.question, "expression");
  }
  private getText(): string {
    const errored = this.erroredExpression;
    // JSON can store the expression as a number or a boolean
    const source = errored !== undefined ? editorTextToExpression(errored) : (<any>this.question).expression;
    const expression: string = String(source ?? "").replace(/\s+/g, " ").trim();
    if (expression.length <= maxTextLength) return expression;
    return expression.substring(0, maxTextLength - 3) + "...";
  }
  // the editor's text
  private getEditorText(): string {
    const errored = this.erroredExpression;
    if (errored !== undefined) return errored;
    const expression = (<any>this.question).expression;
    return expressionToEditorText(expression === undefined || expression === null ? "" : String(expression));
  }
  // The property grid's check of a value (PropertyGridModel.validateQuestionValue): the host's error wins
  private getError(value: string): string {
    const el = this.question;
    const error = validateExpressionText(el, "expression", value, this.creator);
    const customError = this.creator.onGetErrorTextOnValidationCallback("expression", el, value);
    return customError || (!!error ? error.message : "");
  }
  private getCommentCss(): { root?: string, control?: string, onError?: string } {
    const survey: any = this.question.getSurvey();
    const css = !!survey && typeof survey.getCss === "function" ? survey.getCss() : undefined;
    return (!!css && css.comment) || {};
  }
  private createEditor(): QuestionExpressionEditModel {
    const el: any = this.question;
    const editor = new QuestionExpressionEditModel("expression");
    // A survey of its own gives the editor the classes of a comment box. They are copied from the designer
    // survey, as the idle field reads them there, so a host's classes stay when the field turns into the editor.
    // The copy is the editor survey's own: the designer survey keeps its classes.
    const survey = new SurveyModel();
    const designerSurvey: any = el.getSurvey();
    if (!!designerSurvey && !!designerSurvey.css) survey.css = designerSurvey.css;
    editor.setSurveyImpl(survey);
    editor.titleLocation = "hidden";
    editor.title = editorLocalization.getPropertyNameInEditor(el.getType(), "expression");
    // a short expression stays on one line, as in the idle field; a longer one grows up to maxRows
    editor.rows = editorRows;
    editor.textUpdateMode = "onBlur";
    editor.value = this.getEditorText();
    editor.setEditorOwner(el, "expression", false, this.creator);
    this.editStartText = editor.ensureEditor().text;
    return editor;
  }
  private endEditing(): void {
    const editor = this.editor;
    if (!editor) return;
    const designer = this.designer;
    if (designer?.editingExpressionBanner === this) designer.editingExpressionBanner = undefined;
    this.setPropertyValue("editor", undefined);
    this.editStartText = undefined;
    this.focusedEditor = undefined;
    const survey = <SurveyModel>editor.survey;
    editor.dispose();
    if (!!survey) survey.dispose();
  }
}
