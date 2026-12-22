import { Base, MatrixDropdownColumn, QuestionExpressionModel, QuestionMatrixDropdownModelBase, Serializer, SurveyModel, toCssClasses } from "survey-core";
import type { SurveyCreatorModel } from "../creator-base";
import type { TabDesignerPlugin } from "./tabs/designer-plugin";
import { editorLocalization } from "../editorLocalization";
import { SurveyHelper } from "../survey-helper";
import { QuestionExpressionEditModel } from "../custom-questions/question-expression-edit";
import { editorTextToExpression, expressionToEditorText } from "../expression-editor/expression-text-escapes";
import { validateExpressionText } from "../expression-editor/expression-validation";
import { fitExpressionToolbar } from "../custom-questions/expression-toolbar-fit";
import { addErroredValueListener, getErroredValue, removeErroredValueListener, setErroredValue } from "../property-grid/errored-value-cache";

// the in-place editor's rows: it grows from them as the expression gets longer
const editorRows = 1;
// the property the banner shows and edits
const propertyName = "expression";

// An Expression question renders nothing in the designer (its value is calculated at runtime), so its banner
// shows the expression instead: the whole expression in a read-only field that turns into the editor in place
// when the property can be edited (canEdit, checked when the edit starts; isFieldEditable on each render).
// The question's adorner creates the model for an Expression question and disposes it when it lets the question go.
// The renderer shows the field (fieldText, fieldCss, textCss, fieldRole, fieldTabIndex, fieldAriaLabel) and starts
// the edit mode from it (a click calls startEditing, keys go to onFieldKeyDown), shows the editor question while the
// edit mode is on, and passes the editor's keys and focus changes here. The model keeps the focus and the toolbar fit:
// the renderer calls afterRender after every render and beforeDestroyField when the banner unmounts.
export class ExpressionBannerModel extends Base {
  // the editor's text when the edit mode started
  private editStartText: string;
  // the edit mode started: the focus goes to the editor once it renders
  private isEditorFocusPending: boolean = false;
  // the edit mode was left with a key: the focus goes back to the field once it renders again
  private isFieldFocusPending: boolean = false;
  // the field's text keeps room for the toolbar buttons the editor shows at its width
  private fieldTextElement: HTMLElement;
  private fieldTextResizeObserver: ResizeObserver;

  // selectQuestion: the adorner selects the question when the edit mode starts, if it can
  constructor(public readonly creator: SurveyCreatorModel, public readonly question: QuestionExpressionModel, private selectQuestion: () => void, private readonly column?: MatrixDropdownColumn) {
    super();
    addErroredValueListener(this.owner, this.onErroredValueChanged);
    this.owner.registerFunctionOnPropertyValueChanged(propertyName, () => this.onExpressionChanged(), this.expressionListenerKey);
    creator.onPermissionsChanged.add(this.onPermissionsChanged);
    this.designer?.registerExpressionBanner(this);
  }
  private get owner(): QuestionExpressionModel | MatrixDropdownColumn {
    return this.column || this.question;
  }
  public getType(): string {
    return "expressionbanner";
  }
  // The field shows the whole expression, with its line breaks, as the editor shows it: the text stays in place
  // when the editor takes the field's place. The placeholder while there is no expression. It is stored:
  // the renderers redraw on the model's property changes, not on the question's.
  public get fieldText(): string {
    return this.fieldTextValue || this.placeholder;
  }
  private get fieldTextValue(): string {
    return this.getPropertyValue("fieldText", undefined, () => this.getEditorText());
  }
  public get placeholder(): string {
    return this.creator.getLocString("ed.expressionBannerPlaceholder");
  }
  // The field's accessible name: what it does, then the text it shows. A button's name has to contain its visible
  // text (WCAG 2.5.3 Label in Name, axe label-content-name-mismatch), so speech input can name it by what it shows.
  // The key's name is from the time the banner had a link to the property grid: every language has a translation
  // of it, and its text names the field too.
  public get fieldLabel(): string {
    return this.creator.getLocString("ed.expressionBannerLinkText") + ": " + this.fieldText;
  }
  // The field's attributes: it is a button (role, tab stop, label) only when a click can start the edit mode.
  // Otherwise it is plain text, so a screen reader doesn't announce a button that does nothing.
  public get fieldRole(): string {
    return this.isFieldEditable ? "button" : undefined;
  }
  public get fieldTabIndex(): number {
    return this.isFieldEditable ? 0 : undefined;
  }
  public get fieldAriaLabel(): string {
    return this.isFieldEditable ? this.fieldLabel : undefined;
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
    return toCssClasses(this.getCommentCss().control, "svc-expression-banner__text", !this.fieldTextValue && "svc-expression-banner__text--placeholder");
  }
  public get editor(): QuestionExpressionEditModel {
    return this.getPropertyValue("editor");
  }
  public get isEditing(): boolean {
    return !!this.editor;
  }
  // The field's attributes read it on each render. Not stored: the renderers follow the creator's and the question's
  // properties canEdit reads. The host events' answers (onElementAllowOperations, onPropertyShowing,
  // onPropertyGetReadOnly) have no notifications of their own: a host whose answers change calls
  // notifyPermissionsChanged, which changes permissionsRevision.
  public get isFieldEditable(): boolean {
    this.getPropertyValue("permissionsRevision");
    return this.canEdit();
  }
  public canEdit(): boolean {
    const creator = this.creator;
    const el = this.owner;
    if (creator.readOnly || !creator.isSidebarVisible) return false;
    // Banners live on the designer tab: it holds the edit session.
    // setSidebarEnabled(false) collapses the sidebar and keeps it closed: no property is edited then.
    const designer = this.designer;
    if (!designer || !designer.isSidebarEnabled) return false;
    const prop = this.column ? Serializer.getPropertiesByObj(el).find(p => p.name === propertyName) : Serializer.findProperty(el.getType(), propertyName);
    if (this.column) {
      const matrix = <QuestionMatrixDropdownModelBase>this.column.colOwner;
      if (!matrix || !this.column.templateQuestion.isDescendantOf("expression") || !creator.isCanModifyProperty(matrix, "columns")) return false;
      if (prop && creator.onIsPropertyReadOnlyCallback(el, prop, prop.readOnly, matrix, Serializer.findProperty(matrix.getType(), "columns"))) return false;
    }
    if (!SurveyHelper.isPropertyVisible(el, prop, creator) || !creator.isCanModifyProperty(el, propertyName)) return false;
    // the property grid hides the editor by the property's visibleIf and disables it by its enableIf
    // (propertyVisibleIf, propertyEnableIf): the field follows them
    if (!prop.isVisible("", el) || !prop.isEnable(el)) return false;
    return !prop.overridingProperty || !(<any>el)[prop.overridingProperty];
  }
  // Called when the expression may have become editable, or stopped being so (onPermissionsChanged, a disabled sidebar):
  // the field renders again. An edit the expression no longer allows ends at once, so the user sees the editor close:
  // its text could not be written when the focus leaves it (commitEditing).
  public updatePermissions(): void {
    this.setPropertyValue("permissionsRevision", (this.getPropertyValue("permissionsRevision") || 0) + 1);
    if (this.isEditing && !this.canEdit()) {
      this.cancelEditing();
    }
  }
  // The designer tab calls it when a question, panel or calculated value is added, removed or renamed:
  // the problem flag is checked again when it is next read, once the change is complete
  public resetProblem(): void {
    this.resetPropertyValue("hasProblem");
  }

  public startEditing(): void {
    if (this.isEditing || this.isDisposed || !this.canEdit()) return;
    // one edit at a time: the designer commits the edit of another banner
    this.designer.beginExpressionBannerEdit(this);
    this.selectQuestion();
    const editor = this.createEditor();
    this.isEditorFocusPending = true;
    this.setPropertyValue("editor", editor);
  }
  // Writes the text through the path of a property grid edit: onBeforePropertyChanged, one undo step,
  // onModified. As in the property grid, text with an error (the editor's checks, onPropertyDisplayCustomError)
  // is not written: it is kept for the next edit, and the field shows it with the error style.
  public commitEditing(): void {
    const editor = this.editor;
    if (!editor) return;
    const text = editor.editor.text;
    const startText = this.editStartText;
    this.endEditing();
    // Nothing typed: a value set meanwhile (by a collaborator, by code) stays. A kept text is checked again
    // (a new question or calculated value may have made it valid); a value set meanwhile has dropped it.
    if (text === startText && this.erroredExpression === undefined) return;
    const el = this.owner;
    // editing is no longer allowed with no notification (a host's answer that changed without
    // notifyPermissionsChanged): the text is dropped
    if (el.isDisposed || !this.canEdit()) return;
    const oldValue = el[propertyName];
    const newValue = editorTextToExpression(text);
    // The text is checked as the editor shows it, with its \n escapes: the property grid checks its editor's
    // text, so a host's onPropertyDisplayCustomError gets the same value from both.
    // The cache's listeners update the text, and the property grid's editor.
    if (!!this.getError(text)) {
      setErroredValue(el, propertyName, text);
      return;
    }
    setErroredValue(el, propertyName, undefined);
    if (newValue === String(oldValue ?? "")) return;
    const options = { obj: el, propertyName: propertyName, value: oldValue, newValue: newValue, doValidation: false };
    this.creator.onValueChangingCallback(options);
    el[propertyName] = options.newValue;
  }
  // The property keeps its value
  public cancelEditing(): void {
    this.endEditing();
  }
  // The field's keys: Enter and Space start the edit mode. Returns true when the key is handled.
  public onFieldKeyDown(event: { key: string, preventDefault?: () => void }): boolean {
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
    if (!editor) return false;
    const engine = editor.editor;
    // a list of the editor is open: the key is the list's
    if ((engine.isSuggestionsVisible || engine.isToolbarListVisible)) return false;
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
    // The editor hasn't had the focus yet: the focus can't leave it. A renderer may attach the container's listener
    // before it removes the focused field (preact reuses the banner's element), and Chrome fires focusout on the field
    // as it goes, while it is still in the container.
    if (!this.isEditing || this.isEditorFocusPending) return;
    const next = event.relatedTarget;
    if (!!next) {
      if (!!container && container.contains(next)) return;
    } else if (!!event.target && event.target.isConnected === false) {
      // an element removed by a redraw (a closed picker's search box): the focus didn't go anywhere
      return;
    }
    this.commitEditing();
  }
  // The renderer calls it after every render: field and text while the idle field shows, none while the editor does
  // (a renderer may pass a new banner to the same component)
  public afterRender(field?: HTMLElement, text?: HTMLElement): void {
    if (!!field) {
      this.afterRenderField(field, text);
    } else {
      this.beforeDestroyField();
    }
    this.afterRenderEditor();
  }
  // The renderer calls it after the idle field renders: field is the element with the field's keys, text the element
  // with fieldText and textCss. The text keeps room for the toolbar buttons the editor shows at the field's width,
  // and again when it resizes. The observer watches the border box: the padding fitExpressionToolbar sets changes the
  // content box, so it doesn't trigger the observer again. The observer's first call makes the first fit, before the
  // paint: with no ResizeObserver (jsdom) it is made here, once.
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
    if (typeof ResizeObserver === "undefined") {
      fitExpressionToolbar(text);
      return;
    }
    this.fieldTextResizeObserver = new ResizeObserver(() => fitExpressionToolbar(text));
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
    if (!this.isEditorFocusPending || !this.editor) return;
    this.isEditorFocusPending = false;
    this.focusEditor();
  }
  // The text being edited is dropped: the property keeps the committed value
  public dispose(): void {
    this.endEditing();
    this.beforeDestroyField();
    removeErroredValueListener(this.owner, this.onErroredValueChanged);
    this.creator.onPermissionsChanged.remove(this.onPermissionsChanged);
    this.owner.unRegisterFunctionOnPropertyValueChanged(propertyName, this.expressionListenerKey);
    this.designer?.unregisterExpressionBanner(this);
    super.dispose();
  }

  // the banner's own key: a newer adorner's banner may listen to the same question until this one is disposed
  private get expressionListenerKey(): string {
    return "expressionBanner" + this.uniqueId;
  }
  private get designer(): TabDesignerPlugin {
    return this.creator.getPlugin<TabDesignerPlugin>("designer", false);
  }
  private focusEditor(): void {
    const editor = this.editor;
    const engine = editor.editor;
    const length = engine.text.length;
    editor.onEditorTextUpdated.fire(editor, { text: engine.text, selectionStart: length, selectionEnd: length, focus: true });
  }
  private onExpressionChanged(): void {
    if (this.erroredExpression !== undefined) {
      // a new value replaces the text that was not written; the cache's listener updates the text
      setErroredValue(this.owner, propertyName, undefined);
    } else {
      this.updateText();
    }
  }
  private onPermissionsChanged = (): void => {
    this.updatePermissions();
  };
  // the text of an edit that was not written changed: here, or in the property grid
  private onErroredValueChanged = (obj: Base, changedPropertyName: string): void => {
    if (changedPropertyName !== propertyName) return;
    this.updateText();
  };
  private updateText(): void {
    this.setPropertyValue("fieldText", this.getEditorText());
    this.resetProblem();
  }
  // Whether the expression has a problem the editor marks: the field shows it. Stored as the text is,
  // checked again when the expression changes, not on each render.
  private get hasProblem(): boolean {
    return this.getPropertyValue("hasProblem", undefined, () => this.calcHasProblem());
  }
  // the value is checked as the editor shows it, as commitEditing checks a text
  private calcHasProblem(): boolean {
    if (this.erroredExpression !== undefined) return true;
    const text = this.getEditorText();
    return !!text && !!this.getError(text);
  }
  // The text of an edit that was not written for an error: the property grid keeps it in the same place
  // and shows it in its editor (errored-value-cache)
  private get erroredExpression(): string {
    return getErroredValue(this.owner, propertyName);
  }
  // the property's value as text: JSON can store the expression as a number or a boolean
  private get expression(): string {
    return String(this.owner[propertyName] ?? "");
  }
  // the editor's text
  private getEditorText(): string {
    const errored = this.erroredExpression;
    return errored !== undefined ? errored : expressionToEditorText(this.expression);
  }
  // The property grid's check of its editor's text (PropertyGridModel.validateQuestionValue): the host's error wins
  private getError(value: string): string {
    const el = this.owner;
    const error = validateExpressionText(el, propertyName, value, this.creator);
    const customError = this.creator.onGetErrorTextOnValidationCallback(propertyName, el, value);
    return customError || (!!error ? error.message : "");
  }
  private getCommentCss(): { root?: string, control?: string, onError?: string } {
    return (<SurveyModel>this.owner.getSurvey())?.css?.comment || {};
  }
  private createEditor(): QuestionExpressionEditModel {
    const el = this.owner;
    const editor = new QuestionExpressionEditModel(propertyName);
    // A survey of its own gives the editor the classes of a comment box. They are copied from the designer
    // survey, as the idle field reads them there, so a host's classes stay when the field turns into the editor.
    // The copy is the editor survey's own: the designer survey keeps its classes.
    const survey = new SurveyModel();
    // a question removed from the designer survey (a reloaded survey) has none
    const designerSurvey = <SurveyModel>el.getSurvey();
    if (!!designerSurvey) survey.css = designerSurvey.css;
    editor.setSurveyImpl(survey);
    editor.titleLocation = "hidden";
    editor.title = editorLocalization.getPropertyNameInEditor(el.getType(), propertyName);
    // a short expression stays on one line, as in the idle field; a longer one grows up to maxRows
    editor.rows = editorRows;
    editor.textUpdateMode = "onBlur";
    editor.value = this.getEditorText();
    editor.setEditorOwner(el, propertyName, false, this.creator);
    this.editStartText = editor.ensureEditor().text;
    return editor;
  }
  private endEditing(): void {
    const editor = this.editor;
    if (!editor) return;
    this.setPropertyValue("editor", undefined);
    this.designer?.endExpressionBannerEdit(this);
    this.editStartText = undefined;
    this.isEditorFocusPending = false;
    const survey = <SurveyModel>editor.survey;
    editor.dispose();
    survey.dispose();
  }
}
