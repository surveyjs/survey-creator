import { Base, DomDocumentHelper, EventBase, ITextArea, QuestionCommentModel, QuestionFactory, Scope, Serializer, SurveyModel, property } from "survey-core";
import { ISurveyCreatorOptions, settings } from "../creator-settings";
import { ExpressionEditorModel, IExpressionEditorOwner, IExpressionProblem, IExpressionProblemFix } from "../expression-editor/expression-editor";
import { ExpressionTokenType } from "../expression-editor/expression-tokens";
import "../components/expression-editor.scss";

export interface IExpressionEditTextUpdatedEvent {
  text: string;
  selectionStart: number;
  selectionEnd: number;
  // true after an insert, a fix or an accepted suggestion: the renderer focuses the input and sets the caret
  focus: boolean;
}

export interface IExpressionEditSegment {
  text: string;
  type?: ExpressionTokenType;
  problemIndex?: number;
  // the zero-width marker the renderer measures the caret position with
  isCaret?: boolean;
  cssClass?: string;
}

export interface IExpressionEditSignatureHint {
  parts: Array<{ text: string, isCurrent?: boolean }>;
  description?: string;
}

const caretClass = "svc-expression-editor__caret";
const zeroWidthSpace = String.fromCharCode(0x200b);
const problemClass = "svc-expression-editor__problem";
const problemPopupClass = "svc-expression-editor__problem-popup";
function isInProblemPopup(element: any): boolean {
  return !!element && typeof element.closest === "function" && !!element.closest("." + problemPopupClass);
}
const mirrorStyleProps = [
  "boxSizing", "fontFamily", "fontSize", "fontWeight", "fontStyle", "fontVariant", "fontStretch", "letterSpacing", "wordSpacing",
  "lineHeight", "textTransform", "textIndent", "tabSize", "whiteSpace", "wordBreak", "overflowWrap",
  "paddingTop", "paddingRight", "paddingBottom", "paddingLeft", "borderTopWidth", "borderRightWidth", "borderBottomWidth", "borderLeftWidth"
];

export class QuestionExpressionEditModel extends QuestionCommentModel {
  private editorValue: ExpressionEditorModel;
  // Set before the engine is created (setEditorOwner, or the condition editor, whose owner's object
  // follows the edited rule)
  public editorOwner: IExpressionEditorOwner;
  private settingValueFromEditor = new Scope();
  // a text change in progress: the active problem and the signature hint are found once, at its end,
  // not while the caret has moved and the problems are not checked yet
  private changingEditorText = new Scope();
  // the text the engine's problems were found for
  private problemsText: string;
  // where updateCaretAnchor put the anchor last: the open list moves only when the anchor did
  private caretAnchorPosition: string;

  public onEditorTextUpdated: EventBase<QuestionExpressionEditModel, IExpressionEditTextUpdatedEvent> =
    this.addEvent<QuestionExpressionEditModel, IExpressionEditTextUpdatedEvent>();

  // the engine's text: the renderers redraw the mirror when it changes
  @property({ defaultValue: "" }) editorText: string;
  @property({ defaultValue: false }) isEditorFocused: boolean;
  @property({ defaultValue: -1 }) hoveredProblemIndex: number;
  // The hovered problem, or the one at the caret while the input has the focus and no list is open:
  // a text being typed has a problem at its end, and the list is what to look at then.
  // Kept up to date by updateEditorState, so a renderer redraws when it changes, not on every key.
  @property() activeProblem: IExpressionProblem;
  // The function call the caret is in, with the current parameter marked; kept as activeProblem is
  @property() signatureHint: IExpressionEditSignatureHint;
  // The engine's isPopupVisible, here so a renderer that watches the question redraws the root class (editorRootClass)
  @property({ defaultValue: false }) isEditorPopupVisible: boolean;

  constructor(name: string) {
    super(name);
    this.autoGrow = true;
    this.allowResize = false;
    this.registerFunctionOnPropertyValueChanged("forceIsInputReadOnly", () => this.updateEditorReadOnly());
    this.registerPropertyChangedHandlers(["editorText", "isEditorFocused", "hoveredProblemIndex"], () => this.updateEditorState());
  }
  public getType(): string {
    return "expressionedit";
  }
  protected getCssType(): string {
    return "comment";
  }

  // The property grid calls it in onCreated. The engine is created later, by ensureEditor.
  public setEditorOwner(obj: Base, propertyName: string, isCondition: boolean, options: ISurveyCreatorOptions): void {
    const survey: SurveyModel = (<any>obj)?.getSurvey?.() || (<any>options)?.survey;
    this.editorOwner = { survey: survey, obj: obj, propertyName: propertyName, isCondition: isCondition, options: options };
  }
  // The one place the engine is created: a renderer that shows it calls this. Every other member reads
  // the engine as it is and does nothing without it, so a renderer that shows only the textarea
  // never builds lists for a popup nobody shows.
  public ensureEditor(): ExpressionEditorModel {
    if (!this.editorValue && !!this.editorOwner && !this.isDisposed) {
      const editor = new ExpressionEditorModel(this.editorOwner);
      this.editorValue = editor;
      editor.readOnly = this.isInputReadOnly;
      editor.suggestionsList.elementId = this.suggestionsListId;
      // a row shows its detail dimmed after the title; the list shows the focused row's description under it
      editor.suggestionsList.itemComponent = "svc-expression-editor-suggestion";
      editor.suggestionsPopup.contentComponentName = "svc-expression-editor-suggestions";
      editor.suggestionsPopup.contentComponentData = { model: editor.suggestionsList, question: this };
      editor.suggestionsPopup.onVisibilityChanged.add(() => this.updateEditorState());
      // the problems and read-only change through updateProblems and updateEditorReadOnly, which update the state
      editor.registerPropertyChangedHandlers(["selectionStart"], () => this.updateEditorState());
      editor.registerPropertyChangedHandlers(["isPopupVisible"], () => this.isEditorPopupVisible = editor.isPopupVisible);
      editor.resetText(this.getEditorValueText());
      editor.onTextChanged.add((_, options) => this.onEngineTextChanged(options));
      editor.onToolbarListHidden.add((_, options) => this.onToolbarListHidden(options.byPicker));
      editor.onToolbarListShowing.add(() => this.onToolbarListShowing());
      this.updateProblems();
      this.editorText = editor.text;
    }
    return this.editorValue;
  }
  public get editor(): ExpressionEditorModel {
    return this.editorValue;
  }
  private getEditorValueText(): string {
    const val = this.value;
    return val === undefined || val === null ? "" : String(val);
  }
  // an insert, a fix or an accepted suggestion: the value is written right away, one undo step.
  // A picker's choice is not: the text is in progress, as a typed one, and is committed when the input is left.
  private onEngineTextChanged(options: { text: string, selectionStart: number, selectionEnd: number, commit: boolean }): void {
    if (!options.commit) {
      this.changeEditorText(() => this.syncEditorText(true));
      return;
    }
    this.settingValueFromEditor.run(() => this.value = options.text);
    // the host may change the value on its way (onPropertyValueChanging): the engine takes what was stored
    const text = this.getEditorValueText();
    this.changeEditorText(() => {
      if (this.editorValue.text !== text)this.editorValue.resetText(text);
      this.syncEditorText(true);
    });
  }
  // A toolbar list takes the focus to its search box: the blur of the input does not commit the text, so
  // a text in progress is not validated on a click on a toolbar button. A choice inserts into the text and
  // does not commit it either; the text is committed when the input is left (onToolbarListHidden).
  protected getTextAreaOptions(): ITextArea {
    const options = super.getTextAreaOptions();
    const onTextAreaChange = options.onTextAreaChange;
    options.onTextAreaChange = (event: any) => {
      if (!!this.editorValue && this.editorValue.isToolbarListVisible) return;
      if (!!onTextAreaChange) onTextAreaChange(event);
    };
    return options;
  }
  // A toolbar list opens. When it hides, it gives the focus back to the element that had it when it showed, and
  // that must be the input: survey-core may do it after onToolbarListHidden has focused the input (when its hide
  // ends with an animation, or a second popup view hides it, as under React's StrictMode), and the input would lose
  // the focus to the toolbar button. Opened from the keyboard, the button has the focus: the input takes it first.
  private onToolbarListShowing(): void {
    const editor = this.editorValue;
    if (!editor || this.isReadOnly || this.isEditorFocused) return;
    this.onEditorTextUpdated.fire(this, { text: editor.text, selectionStart: editor.selectionStart, selectionEnd: editor.selectionEnd, focus: true });
  }
  // A mousedown on the toolbar keeps the focus in the input, so the input doesn't lose it (and commit and validate
  // the text) before a picker opens. A picker is drawn inside the toolbar: a mousedown in it (its search box, a row,
  // its buttons) keeps its default. The toolbar itself can be in a popup (the condition popup): only a popup
  // inside the toolbar is a picker.
  public onToolbarMouseDown(event: { target: any, currentTarget: any, preventDefault: () => void }): void {
    const target = event.target;
    const toolbar = event.currentTarget;
    const popup = !!target && typeof target.closest === "function" ? target.closest(".sv-popup") : null;
    const isInPicker = !!popup && popup !== toolbar && !!toolbar && typeof toolbar.contains === "function" && toolbar.contains(popup);
    if (!isInPicker) event.preventDefault();
  }
  // The picker's Apply or Cancel (Enter, Esc) closed the list: the user goes on editing, so the text is neither
  // committed nor validated. The list gave the focus back to the input (it has it when the list opens): the
  // renderer focuses it again, with the caret after an insert.
  // A click elsewhere closed it: the input commits the text on its blur when it has the focus back, and the
  // text is committed now when the focus went elsewhere.
  private onToolbarListHidden(byPicker: boolean): void {
    const editor = this.editorValue;
    if (!editor || this.isReadOnly) return;
    if (byPicker) {
      this.onEditorTextUpdated.fire(this, { text: editor.text, selectionStart: editor.selectionStart, selectionEnd: editor.selectionEnd, focus: true });
      return;
    }
    if (this.isEditorFocused) return;
    const text = editor.text;
    if (text !== this.getEditorValueText())this.value = text;
  }
  protected setQuestionValue(newValue: any, updateIsAnswered: boolean = true): void {
    super.setQuestionValue(newValue, updateIsAnswered);
    const editor = this.editorValue;
    if (!editor || this.settingValueFromEditor.isActive) return;
    const text = this.getEditorValueText();
    if (editor.text === text) {
      this.updateProblems();
      return;
    }
    // a value set from outside: AI accept, undo, the condition popup
    this.changeEditorText(() => {
      editor.resetText(text);
      this.syncEditorText(false);
    });
  }
  // The engine's text changed as a whole: focus is true when the renderer focuses the input and sets the caret
  private syncEditorText(focus: boolean): void {
    const editor = this.editorValue;
    // the problems first: a renderer redraws on editorText and must see the new ones
    this.updateProblems();
    this.editorText = editor.text;
    this.onEditorTextUpdated.fire(this, { text: editor.text, selectionStart: editor.selectionStart, selectionEnd: editor.selectionEnd, focus: focus });
  }
  private updateProblems(): void {
    const editor = this.editorValue;
    if (!editor) return;
    // the value differs from the text while the user types in onBlur mode: nothing to validate yet
    if (editor.text !== this.getEditorValueText()) return;
    editor.validate();
    this.problemsText = editor.text;
    this.updateEditorState();
  }
  public get visibleProblems(): Array<IExpressionProblem> {
    const editor = this.editorValue;
    if (!editor) return [];
    // Read and used before the check, so a renderer tracking the properties it reads redraws when they change.
    // A read whose value is used only in the branch would be moved into it by a minifier that treats getters
    // as pure (Angular's production build): the mirror would not redraw when the problems are found on blur.
    const problems = editor.problems;
    return problems.length > 0 && this.problemsText === editor.text ? problems : [];
  }
  public get activeProblemIndex(): number {
    return this.visibleProblems.indexOf(this.activeProblem);
  }
  // The fixes a renderer shows for the active problem: none when the input is read-only
  public get activeProblemFixes(): Array<IExpressionProblemFix> {
    const problem = this.activeProblem;
    const editor = this.editorValue;
    return !!problem && !!editor && !editor.readOnly ? problem.fixes : [];
  }
  public applyFix(fix: IExpressionProblemFix): void {
    if (!!this.editorValue)this.editorValue.applyFix(fix);
  }
  // Called on every change the active problem and the signature hint depend on: the engine's caret,
  // problems, read-only and list visibility, and the question's text, focus and hovered problem
  private updateEditorState(): void {
    if (this.changingEditorText.isActive) return;
    this.activeProblem = this.findActiveProblem();
    this.signatureHint = this.findSignatureHint();
  }
  private changeEditorText(func: () => void): void {
    this.changingEditorText.run(func);
    this.updateEditorState();
  }
  private findActiveProblem(): IExpressionProblem {
    const problems = this.visibleProblems;
    if (this.hoveredProblemIndex > -1 && this.hoveredProblemIndex < problems.length) return problems[this.hoveredProblemIndex];
    const editor = this.editorValue;
    if (!editor || !this.isEditorFocused || editor.isSuggestionsVisible) return undefined;
    const caret = editor.selectionStart;
    return problems.filter(p => p.start <= caret && caret <= p.end)[0];
  }
  private findSignatureHint(): IExpressionEditSignatureHint {
    const editor = this.editorValue;
    if (!editor || !this.isEditorFocused || editor.readOnly) return undefined;
    const help = editor.getSignatureHelp();
    if (!help) return undefined;
    // the hint wraps in a narrow field: a line breaks only at the space of a ", " separator, so a parameter
    // ("format?: string") and the return type keep their spaces non-breaking
    const keepTogether = (text: string): string => text.replace(/ /g, "\u00A0");
    const parts: Array<{ text: string, isCurrent?: boolean }> = [{ text: help.name + "(" }];
    help.parameterTexts.forEach((param, index) => {
      if (index > 0) parts.push({ text: ", " });
      const text = keepTogether(param);
      parts.push(index === help.parameterIndex ? { text: text, isCurrent: true } : { text: text });
    });
    parts.push({ text: keepTogether(")" + (!!help.returnType ? ": " + help.returnType : "")) });
    const res: IExpressionEditSignatureHint = { parts: parts };
    if (!!help.description) res.description = help.description;
    return res;
  }

  // Input, caret and keys use the engine only when a renderer has created it (ensureEditor)
  public onInput(event: any): void {
    const editor = this.editorValue;
    const target = event?.target;
    if (!editor || !target) {
      super.onInput(event);
      return;
    }
    // onTyping mode: super.onInput writes the value, and the problems are found for the new text
    this.changeEditorText(() => {
      editor.setText(target.value, target.selectionStart);
      this.editorText = editor.text;
      super.onInput(event);
    });
  }
  // keyup, mouseup and select: the caret may have moved
  public onEditorCaretChanged(start: number, end?: number): void {
    const editor = this.editorValue;
    if (!editor) return;
    if (end === undefined) end = start;
    if (editor.selectionStart === start && editor.selectionEnd === end) return;
    editor.setCaret(start, end);
  }
  // returns true when the engine handles the key: the renderer has its default action prevented here
  public onEditorKeyDown(event: any): boolean {
    const editor = this.editorValue;
    if (!!editor && editor.onKeyDown(event)) {
      event.preventDefault?.();
      event.stopPropagation?.();
      return true;
    }
    this.onKeyDown(event);
    return false;
  }
  public onFocus(event: any): void {
    super.onFocus(event);
    this.isEditorFocused = true;
    // the survey may have changed since the last focus
    this.invalidateEditor();
  }
  // The survey or the owner's scope changed: the lists are read again and the text is checked again
  public invalidateEditor(): void {
    if (!this.editorValue) return;
    this.editorValue.invalidateLists();
    this.updateProblems();
  }
  protected onBlurCore(event: any): void {
    super.onBlurCore(event);
    // Tab to a fix of the problem at the caret: the problem stays open until the focus leaves its box
    this.isEditorFocused = isInProblemPopup(event?.relatedTarget);
    this.endEditorSession();
  }
  // The renderer calls it when its input leaves the page: a removed input gets no blur, and a rule
  // editor of the Logic tab is shown again later with the same question
  public onEditorRemoved(): void {
    if (this.isDisposed) return;
    this.isEditorFocused = false;
    this.hoveredProblemIndex = -1;
    this.endEditorSession();
  }
  // The renderer calls it when its input is on the page. A component mounted again over the same input (React
  // StrictMode unmounts and mounts it again in development; onEditorRemoved ran meanwhile) gets no new focus event
  // if the input kept the focus: the focus state is read from the page. The banner focuses the input right after
  // the first mount, before StrictMode's second one.
  public onEditorMounted(input: HTMLElement): void {
    if (this.isDisposed || !input || this.isEditorFocused) return;
    const root = <Document | ShadowRoot>(input.getRootNode ? input.getRootNode() : input.ownerDocument);
    if (!!root && root.activeElement === input)this.isEditorFocused = true;
  }
  // The input is left: the suggestions close
  private endEditorSession(): void {
    if (!this.editorValue) return;
    this.editorValue.closeSuggestions();
  }
  // The renderer calls it when the focus leaves an element of the problem's box
  public onProblemBlur(event: any): void {
    if (!isInProblemPopup(event?.relatedTarget))this.isEditorFocused = false;
  }
  protected onReadOnlyChanged(): void {
    super.onReadOnlyChanged();
    this.updateEditorReadOnly();
  }
  private updateEditorReadOnly(): void {
    if (!this.editorValue) return;
    this.editorValue.readOnly = this.isInputReadOnly;
    // the engine has found its problems again, maybe equal to the old ones and with no change event
    this.updateEditorState();
  }
  public get hasToolbar(): boolean {
    return !!this.editorValue && !this.editorValue.readOnly;
  }
  // The renderers' root element. --popup-open: the suggestions or a picker is open, and the editor stacks over the
  // designer's overlay scrollbar (expression-editor.scss), which would otherwise be drawn over the popup
  public get editorRootClass(): string {
    return this.textAreaModel.getCssClasses().root + " svc-expression-editor" +
      (this.hasToolbar ? " svc-expression-editor--with-toolbar" : "") +
      (this.isEditorPopupVisible ? " svc-expression-editor--popup-open" : "");
  }

  // Auto-grow: never below rows, scrolls past maxRows
  public get maxRows(): number {
    return QuestionExpressionEditModel.getMaxRows(this.rows);
  }
  public static getMaxRows(rows: number): number {
    return Math.max(rows || 1, settings.propertyGrid.expressionEditorMaxRows || 0);
  }
  public fitHeight(element: HTMLElement, getComputedStyle?: (el: Element) => any): void {
    if (!element || !this.renderedAutoGrow) return;
    const style = !!getComputedStyle ? getComputedStyle(element) : DomDocumentHelper.getComputedStyle(element);
    const lineHeight = parseFloat(style.lineHeight);
    if (!lineHeight) return;
    const padding = (parseFloat(style.paddingTop) || 0) + (parseFloat(style.paddingBottom) || 0);
    const border = (parseFloat(style.borderTopWidth) || 0) + (parseFloat(style.borderBottomWidth) || 0);
    const isBorderBox = style.boxSizing === "border-box";
    const extra = isBorderBox ? padding + border : 0;
    const minHeight = (this.rows || 1) * lineHeight + extra;
    const maxHeight = this.maxRows * lineHeight + extra;
    const scrollTop = element.scrollTop;
    // The textarea is shrunk to measure its content. The parent keeps its height meanwhile, so the page
    // or the popup around it doesn't get shorter and lose its scroll position.
    const parent = element.parentElement;
    const parentMinHeight = !!parent ? parent.style.minHeight : undefined;
    if (!!parent) parent.style.minHeight = element.offsetHeight + "px";
    element.style.height = minHeight + "px";
    // scrollHeight holds the padding, not the border
    const contentHeight = element.scrollHeight + (isBorderBox ? border : -padding);
    element.style.height = Math.min(maxHeight, Math.max(minHeight, contentHeight)) + "px";
    element.style.overflowY = contentHeight > maxHeight + 0.5 ? "auto" : "hidden";
    if (!!parent) parent.style.minHeight = parentMinHeight;
    element.scrollTop = scrollTop;
  }

  // The mirror behind the transparent textarea: token spans, problem underlines and the caret marker
  public getMirrorSegments(): Array<IExpressionEditSegment> {
    const editor = this.editorValue;
    if (!editor) return [];
    // editorText, the engine's text: the engine's own is not reactive, and a renderer tracking the properties
    // it reads redraws the mirror when this one changes. It is used, not only read: a minifier that treats getters
    // as pure (Angular's production build) drops a read whose value is not used.
    const text = this.editorText;
    const tokens = editor.tokens;
    const problems = this.visibleProblems;
    const caret = editor.selectionStart;
    const bounds: Array<number> = [0, text.length];
    tokens.forEach(t => bounds.push(t.start, t.end));
    problems.forEach(p => bounds.push(p.start, p.end));
    bounds.push(caret);
    bounds.sort((a, b) => a - b);
    const points = bounds.filter((b, i) => (i === 0 || b !== bounds[i - 1]) && b >= 0 && b <= text.length);
    const res: Array<IExpressionEditSegment> = [];
    let tokenIndex = 0;
    for (let i = 0; i < points.length; i++) {
      const start = points[i];
      if (start === caret) res.push({ text: "", isCaret: true, cssClass: caretClass });
      if (i === points.length - 1) break;
      const end = points[i + 1];
      while(tokenIndex < tokens.length && tokens[tokenIndex].end <= start) tokenIndex++;
      const token = tokens[tokenIndex];
      const segment: IExpressionEditSegment = { text: text.substring(start, end) };
      if (!!token && token.start <= start) segment.type = token.type;
      const problemIndex = problems.findIndex(p => p.start <= start && end <= p.end);
      if (problemIndex > -1) segment.problemIndex = problemIndex;
      segment.cssClass = this.getSegmentCss(segment);
      res.push(segment);
    }
    // a trailing line break takes a line in the textarea: the mirror needs a character there
    res.push({ text: zeroWidthSpace });
    return res;
  }
  private getSegmentCss(segment: IExpressionEditSegment): string {
    const classes: Array<string> = [];
    if (!!segment.type) classes.push("svc-expression-token", "svc-expression-token--" + segment.type);
    if (segment.problemIndex !== undefined) classes.push(problemClass);
    return classes.length > 0 ? classes.join(" ") : undefined;
  }

  // A11y
  public get suggestionsListId(): string {
    return this.inputId + "_suggestions";
  }
  public get signatureHintId(): string {
    return this.inputId + "_signature";
  }
  public get problemId(): string {
    return this.inputId + "_problem";
  }
  // the list is in the DOM only once it has been shown: the textarea names it only while it is shown
  public get ariaControls(): string {
    const editor = this.editorValue;
    return !!editor && editor.isSuggestionsVisible ? this.suggestionsListId : undefined;
  }
  public get ariaActiveDescendant(): string {
    const editor = this.editorValue;
    if (!editor || !editor.isSuggestionsVisible) return undefined;
    const item = editor.suggestionsList.focusedItem;
    return !!item ? item.elementId : undefined;
  }
  public get editorAriaDescribedBy(): string {
    const ids: Array<string> = [];
    if (!!this.a11y_input_ariaDescribedBy) ids.push(this.a11y_input_ariaDescribedBy);
    if (!!this.signatureHint) ids.push(this.signatureHintId);
    if (!!this.activeProblem) ids.push(this.problemId);
    return ids.length > 0 ? ids.join(" ") : undefined;
  }

  // DOM helpers the renderers share. The mirror copies the textarea's metrics, so the text in both
  // wraps at the same places.
  public updateMirror(textarea: HTMLTextAreaElement, mirror: HTMLElement): void {
    if (!textarea || !mirror) return;
    const style: any = DomDocumentHelper.getComputedStyle(textarea);
    if (!style) return;
    const mirrorStyle: any = mirror.style;
    mirrorStyleProps.forEach(name => mirrorStyle[name] = style[name]);
    const borders = (parseFloat(style.borderLeftWidth) || 0) + (parseFloat(style.borderRightWidth) || 0);
    const scrollbarWidth = Math.max(0, textarea.offsetWidth - textarea.clientWidth - borders);
    if (scrollbarWidth > 0) mirrorStyle.paddingRight = (parseFloat(style.paddingRight) || 0) + scrollbarWidth + "px";
    this.syncMirrorScroll(textarea, mirror);
  }
  // The toolbar is at the bottom end of the editor, over the last row of the text, and the text takes the whole width.
  // When the text of the last row reaches the buttons, they get a row of their own under it. The height stays the same
  // when that text wraps then: its next line takes the buttons' row. When the text scrolls (more than maxRows rows),
  // any row can be the last one: the buttons are always below the textarea and its scrollbar.
  // The renderers call it after the textarea's height is set and after the mirror renders: the mirror, which has the
  // text where the textarea has it, tells where the text ends. The row is the bottom margin of the field, the
  // textarea's parent: it changes neither the text's wrapping nor the textarea's size.
  public fitToolbarRow(textarea: HTMLTextAreaElement, mirror: HTMLElement): void {
    const field = textarea?.parentElement;
    if (!field || !mirror) return;
    const height = this.getToolbarRowHeight(textarea, mirror, field.parentElement);
    const margin = height > 0 ? height + "px" : "";
    if (field.style.marginBottom !== margin) field.style.marginBottom = margin;
  }
  private getToolbarRowHeight(textarea: HTMLTextAreaElement, mirror: HTMLElement, root: HTMLElement): number {
    const toolbar = <HTMLElement>root?.querySelector(".svc-expression-editor__toolbar");
    // the zero-width segment that ends the mirror's text
    const textEnd = mirror.lastElementChild;
    if (!toolbar || !toolbar.offsetWidth || !textEnd) return 0;
    if (textarea.scrollHeight > textarea.clientHeight + 1) {
      return toolbar.offsetHeight - (parseFloat(DomDocumentHelper.getComputedStyle(root)?.paddingBottom) || 0);
    }
    const style: any = DomDocumentHelper.getComputedStyle(textarea);
    const lineHeight = parseFloat(style?.lineHeight) || 0;
    const end = textEnd.getBoundingClientRect();
    const lastRowBottom = textarea.getBoundingClientRect().bottom - (parseFloat(style?.paddingBottom) || 0) - (parseFloat(style?.borderBottomWidth) || 0);
    // the text ends above the last row (a textarea has at least its rows): the buttons are on an empty row
    if (end.bottom < lastRowBottom - lineHeight) return 0;
    const buttons = toolbar.getBoundingClientRect();
    const isUnderButtons = style?.direction === "rtl" ? end.left < buttons.right : end.right > buttons.left;
    return isUnderButtons ? lineHeight : 0;
  }
  public syncMirrorScroll(textarea: HTMLTextAreaElement, mirror: HTMLElement): void {
    if (!textarea || !mirror) return;
    mirror.scrollTop = textarea.scrollTop;
    mirror.scrollLeft = textarea.scrollLeft;
  }
  // Moves the anchor of the suggestions and the signature hint to the caret marker. The caret went to
  // another line or the text scrolled: the open list follows it.
  public updateCaretAnchor(mirror: HTMLElement, anchor: HTMLElement): void {
    if (!mirror || !anchor) return;
    const marker = <HTMLElement>mirror.querySelector("." + caretClass);
    if (!marker) return;
    // the rects already take the mirror's scroll into account
    const mirrorRect = mirror.getBoundingClientRect();
    const rect = marker.getBoundingClientRect();
    const style: any = DomDocumentHelper.getComputedStyle(mirror);
    const lineHeight = parseFloat(style?.lineHeight) || rect.height;
    // an empty inline box is as tall as the font, centered in its line: half the leading is above it
    const lineTop = rect.top - mirrorRect.top - (lineHeight - rect.height) / 2;
    anchor.style.left = mirror.offsetLeft + rect.left - mirrorRect.left + "px";
    anchor.style.top = mirror.offsetTop + lineTop + "px";
    anchor.style.height = lineHeight + "px";
    const targetHeight = this.getSuggestionsTargetHeight(mirror, mirrorRect.top + lineTop, lineHeight);
    const target = <HTMLElement>anchor.querySelector(".svc-expression-editor__popup-target");
    if (!!target) target.style.height = targetHeight > lineHeight ? targetHeight + "px" : "";
    const position = anchor.style.left + "," + anchor.style.top + "," + targetHeight;
    const editor = this.editorValue;
    if (position !== this.caretAnchorPosition && !!editor && editor.isSuggestionsVisible) editor.suggestionsPopup.recalculatePosition(false);
    this.caretAnchorPosition = position;
    // the signature hint starts at the caret and stays inside the field
    const hint = <HTMLElement>anchor.querySelector(".svc-expression-editor__signature");
    const field = <HTMLElement>anchor.offsetParent;
    if (!!hint && !!field && !!field.clientWidth) {
      hint.style.maxWidth = field.clientWidth + "px";
      const overflow = anchor.offsetLeft + hint.offsetWidth - field.clientWidth;
      hint.style.left = (overflow > 0 ? -Math.min(overflow, anchor.offsetLeft) : 0) + "px";
    }
  }
  // The list opens under its target, the caret's line. When the toolbar is on the next row, the target holds that row
  // too: the list would cover the buttons.
  private getSuggestionsTargetHeight(mirror: HTMLElement, lineTop: number, lineHeight: number): number {
    const toolbar = <HTMLElement>mirror.parentElement?.parentElement?.querySelector(".svc-expression-editor__toolbar");
    if (!toolbar || !toolbar.offsetWidth) return lineHeight;
    const rect = toolbar.getBoundingClientRect();
    const rowsBelow = ((rect.top + rect.bottom) / 2 - lineTop - lineHeight) / lineHeight;
    return rowsBelow > 0 && rowsBelow < 1.5 ? rect.bottom - lineTop : lineHeight;
  }
  // The problem under the pointer, from the underlined spans of the mirror
  public updateHoveredProblem(mirror: HTMLElement, clientX: number, clientY: number): void {
    let index = -1;
    if (!!mirror) {
      const spans = mirror.querySelectorAll("[data-problem-index]");
      for (let i = 0; i < spans.length && index < 0; i++) {
        const rects = spans[i].getClientRects();
        for (let k = 0; k < rects.length; k++) {
          const r = rects[k];
          if (clientX >= r.left && clientX <= r.right && clientY >= r.top && clientY <= r.bottom) {
            index = parseInt(spans[i].getAttribute("data-problem-index"));
            break;
          }
        }
      }
    }
    this.hoveredProblemIndex = index;
  }
  // Puts the problem's message under the first line of its underline
  public updateProblemAnchor(mirror: HTMLElement, element: HTMLElement): void {
    if (!mirror || !element) return;
    const span = <HTMLElement>mirror.querySelector("[data-problem-index=\"" + this.activeProblemIndex + "\"]");
    if (!span) return;
    // a wrapped span has a rect per line: offsetTop/offsetHeight would cover all of them
    const rect = span.getClientRects()[0];
    if (!rect) return;
    const mirrorRect = mirror.getBoundingClientRect();
    element.style.left = mirror.offsetLeft + rect.left - mirrorRect.left + "px";
    element.style.top = mirror.offsetTop + rect.bottom - mirrorRect.top + "px";
  }

  public dispose(): void {
    if (!!this.editorValue)this.editorValue.dispose();
    this.editorValue = undefined;
    super.dispose();
  }
}

Serializer.addClass("expressionedit", [
  { name: "rows:number", default: 2 },
  { name: "autoGrow:boolean", default: true },
  { name: "allowResize:boolean", default: false }
], () => new QuestionExpressionEditModel(""), "comment");

QuestionFactory.Instance.registerQuestion("expressionedit", name => {
  return new QuestionExpressionEditModel(name);
}, false);
