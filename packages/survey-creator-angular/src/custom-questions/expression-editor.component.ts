import { Component, ElementRef, ViewChild } from "@angular/core";
import { AngularComponentFactory, QuestionAngular, SurveyBaseProviders } from "survey-angular-ui";
import { IExpressionEditTextUpdatedEvent, QuestionExpressionEditModel } from "survey-creator-core";
import { ExpressionEditorMirrorComponent } from "./expression-editor-mirror.component";

@Component({
  templateUrl: "./expression-editor.component.html",
  providers: SurveyBaseProviders
})
export class QuestionExpressionEditComponent extends QuestionAngular<QuestionExpressionEditModel> {
  @ViewChild("textarea") textareaRef!: ElementRef<HTMLTextAreaElement>;
  @ViewChild("anchor") anchorRef!: ElementRef<HTMLDivElement>;
  @ViewChild("problem") problemRef!: ElementRef<HTMLDivElement>;
  @ViewChild(ExpressionEditorMirrorComponent) mirrorComponent!: ExpressionEditorMirrorComponent;
  private resizeObserver: ResizeObserver | undefined;
  private resizeFrame: number | undefined;
  private caretTimer: number | undefined;
  // the textarea and the model it was set up for (showModel)
  private shownTextarea: HTMLTextAreaElement | undefined;
  private shownModel: QuestionExpressionEditModel | undefined;

  // The component may get a new question: question ids are counted per survey, so the next property grid's
  // question has the id of the last one, and survey-angular-ui passes it to this component
  protected override onModelChanged(): void {
    super.onModelChanged();
    const previous = this.previousModel;
    if (!!previous) {
      previous.onEditorTextUpdated.remove(this.onTextUpdated);
      previous.onEditorRemoved();
    }
    this.model.ensureEditor();
    this.model.onEditorTextUpdated.add(this.onTextUpdated);
  }
  private get textarea(): HTMLTextAreaElement {
    return this.textareaRef?.nativeElement;
  }
  private get mirror(): HTMLElement {
    return this.mirrorComponent?.element;
  }
  public get rootClass(): string {
    return this.model.editorRootClass;
  }
  protected override afterViewInit(): void {
    super.afterViewInit();
    this.showModel();
  }
  protected override afterViewChecked(): void {
    super.afterViewChecked();
    this.showModel();
  }
  // the caret anchor and the problem are measured after the view is updated
  protected override afterUpdate(isSync: boolean = false): void {
    super.afterUpdate(isSync);
    this.showModel();
    this.updateAnchors();
  }
  // Sets the textarea up for the model, once per textarea and model: the first render, a new question
  // in the same textarea, or a new textarea
  private showModel(): void {
    const textarea = this.textarea;
    if (!textarea || (textarea === this.shownTextarea && this.model === this.shownModel)) return;
    const isNewTextarea = textarea !== this.shownTextarea;
    this.shownTextarea = textarea;
    this.shownModel = this.model;
    // the textarea is not bound to the text: typing re-renders the mirror only
    const editor = this.model.editor;
    textarea.value = !!editor ? editor.text : "";
    this.model.updateMirror(textarea, this.mirror);
    this.fitHeight();
    this.updateAnchors();
    if (isNewTextarea)this.observeTextarea(textarea);
  }
  private observeTextarea(textarea: HTMLTextAreaElement): void {
    if (typeof ResizeObserver === "undefined") return;
    if (!this.resizeObserver) {
      // a new width wraps the text again: the height and the mirror follow. In the next frame: a new
      // height inside the callback would make the browser report a ResizeObserver loop
      this.resizeObserver = new ResizeObserver(() => {
        if (this.resizeFrame !== undefined) return;
        this.resizeFrame = requestAnimationFrame(() => {
          this.resizeFrame = undefined;
          if (!this.textarea) return;
          this.model.updateMirror(this.textarea, this.mirror);
          this.fitHeight();
          this.updateAnchors();
        });
      });
    }
    this.resizeObserver.disconnect();
    this.resizeObserver.observe(textarea);
  }
  override ngOnDestroy(): void {
    this.model?.onEditorTextUpdated.remove(this.onTextUpdated);
    this.model?.onEditorRemoved();
    this.resizeObserver?.disconnect();
    this.resizeObserver = undefined;
    if (this.resizeFrame !== undefined) cancelAnimationFrame(this.resizeFrame);
    this.resizeFrame = undefined;
    if (this.caretTimer !== undefined) window.clearTimeout(this.caretTimer);
    this.caretTimer = undefined;
    super.ngOnDestroy();
  }
  private onTextUpdated = (_: QuestionExpressionEditModel, options: IExpressionEditTextUpdatedEvent): void => {
    const textarea = this.textarea;
    if (!textarea) return;
    if (textarea.value !== options.text) textarea.value = options.text;
    if (options.focus) {
      textarea.focus();
      textarea.setSelectionRange(options.selectionStart, options.selectionEnd);
    }
    this.fitHeight();
  };
  private fitHeight(): void {
    this.model.fitHeight(this.textarea);
    this.model.fitToolbarRow(this.textarea, this.mirror);
    this.model.syncMirrorScroll(this.textarea, this.mirror);
  }
  // the mirror is rendered: the suggestions, the signature hint and the problem follow the text
  public onMirrorRendered(): void {
    this.model.syncMirrorScroll(this.textarea, this.mirror);
    this.updateAnchors();
  }
  private updateAnchors(): void {
    this.model.fitToolbarRow(this.textarea, this.mirror);
    this.model.updateCaretAnchor(this.mirror, this.anchorRef?.nativeElement);
    this.model.updateProblemAnchor(this.mirror, this.problemRef?.nativeElement);
  }
  public onInput(event: Event): void {
    this.model.onInput(event);
    this.fitHeight();
  }
  public onKeyDown(event: KeyboardEvent): void {
    if (this.model.onEditorKeyDown(event)) return;
    // a held key repeats keydowns with no keyup: the caret is read after the browser has moved it
    if (this.caretTimer !== undefined) return;
    this.caretTimer = window.setTimeout(() => {
      this.caretTimer = undefined;
      this.onCaretChanged();
    });
  }
  public onCaretChanged(): void {
    const textarea = this.textarea;
    if (!textarea) return;
    this.model.onEditorCaretChanged(textarea.selectionStart, textarea.selectionEnd);
  }
  public onScroll(): void {
    this.model.syncMirrorScroll(this.textarea, this.mirror);
    this.updateAnchors();
  }
  public onMouseMove(event: MouseEvent): void {
    const problem = this.problemRef?.nativeElement;
    // the pointer went from the underline to the message: keep it open
    if (!!problem && problem.contains(event.target as Node)) return;
    this.model.updateHoveredProblem(this.mirror, event.clientX, event.clientY);
  }
  public onMouseLeave(): void {
    this.model.hoveredProblemIndex = -1;
  }
  // a click in a popup must not take the focus from the textarea
  public preventFocusLoss(event: MouseEvent): void {
    event.preventDefault();
  }
  // a click on a toolbar button keeps the focus in the textarea; a click in its picker keeps its default
  public onToolbarMouseDown(event: MouseEvent): void {
    this.model.onToolbarMouseDown(event);
  }
  public trackByIndex(index: number): number {
    return index;
  }
}
AngularComponentFactory.Instance.registerComponent("expressionedit-question", QuestionExpressionEditComponent);
