import { ChangeDetectorRef, Component, ElementRef, Input, SimpleChanges, ViewChild, ViewContainerRef, ViewEncapsulation } from "@angular/core";
import { AngularComponentFactory, BaseAngular, EmbeddedViewContentComponent, SurveyBaseProviders } from "survey-angular-ui";
import { PageModel, PanelModel, Question, SurveyModel } from "survey-core";
import { SurveyCreatorModel, QuestionAdornerViewModel, createQuestionAdorner } from "survey-creator-core";
import { CreatorModelComponent, compareComponentData } from "./creator-model.component";

@Component({
  selector: "svc-question",
  templateUrl: "./question.component.html",
  styles: [":host { display: none; }"],
  providers: SurveyBaseProviders
})
export class QuestionDesignerComponent<T extends QuestionAdornerViewModel = QuestionAdornerViewModel> extends CreatorModelComponent<T> {
  @Input() componentName!: string;
  @Input() componentData!: any;
  @ViewChild("container", { read: ElementRef }) container!: ElementRef<HTMLDivElement>;
  public adorner!: T;
  protected get creator(): SurveyCreatorModel {
    return this.componentData.data;
  }
  public get model(): Question | PanelModel {
    return this.componentData.model;
  }
  protected createModel(): void {
    if (this.componentData) {
      this.adorner = createQuestionAdorner(this.creator, this.model, <any>null) as T;
    }
  }
  protected override shouldUpdateModel(changes: SimpleChanges) {
    return compareComponentData(changes, ["model", "creator"], "componentData");
  }
  protected getModel(): T {
    return this.adorner;
  }
  public get placeholderComponent(): string {
    return "";
  }
  public get placeholderComponentData(): any {
    return null;
  }
  public get showPlaceholderComponent(): boolean {
    return false;
  }
  public get showElementContent(): boolean {
    return true;
  }
  public get showAdornerComponent(): boolean {
    return !!this.adornerComponent;
  }
  public selectQuestionType(event: any) {
    event.stopPropagation();
    this.adorner.questionTypeSelectorModel?.action(this.adorner.questionTypeSelectorModel, event);
  }
  public addNewQuestion(event: any) {
    event.stopPropagation();
    this.adorner.addNewQuestion();
  }
  private wysiwygToolbarCapture: { element: HTMLElement, listener: (event: MouseEvent) => void };
  public override afterUpdate(): void {
    super.afterUpdate();
    if (this.adorner && this.container?.nativeElement) {
      this.adorner.rootElement = this.container.nativeElement;
    }
    this.attachWysiwygToolbarCapture();
  }
  // A toolbar button stops the click, so select on the way down and let the action run.
  private attachWysiwygToolbarCapture(): void {
    this.detachWysiwygToolbarCapture();
    const element = this.container?.nativeElement?.querySelector(".svc-question__wysiwyg-toolbars") as HTMLElement;
    if (!element || !this.adorner) return;
    const listener = (event: MouseEvent) => this.adorner.select(this.adorner, event, false);
    element.addEventListener("click", listener, true);
    this.wysiwygToolbarCapture = { element, listener };
  }
  private detachWysiwygToolbarCapture(): void {
    const capture = this.wysiwygToolbarCapture;
    if (!capture) return;
    capture.element.removeEventListener("click", capture.listener, true);
    this.wysiwygToolbarCapture = undefined;
  }
  override ngOnDestroy(): void {
    this.detachWysiwygToolbarCapture();
    super.ngOnDestroy();
    this.adorner.dispose();
  }
  adornerComponent = "";
}

AngularComponentFactory.Instance.registerComponent("svc-question", QuestionDesignerComponent);

