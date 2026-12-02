
import { SimpleChanges } from "@angular/core";
import { ChangeDetectorRef, Component, ElementRef, Input, ViewChild, ViewContainerRef } from "@angular/core";
import { AngularComponentFactory, BaseAngular, EmbeddedViewContentComponent, SurveyBaseProviders } from "survey-angular-ui";
import { ItemValue, PageModel, PanelModel, Question, QuestionSelectBase, SurveyModel } from "survey-core";
import { SurveyCreatorModel, ItemValueWrapperViewModel, QuestionAdornerViewModel } from "survey-creator-core";
import { CreatorModelComponent, compareComponentData } from "../creator-model.component";

@Component({
  selector: "svc-item-value",
  templateUrl: "./item-value.component.html",
  styles: [":host { display: none; }"],
  providers: SurveyBaseProviders
})
export class ItemValueDesignerComponent extends CreatorModelComponent<ItemValueWrapperViewModel> {
  @Input() componentName!: string;
  @Input() componentData!: any;
  @ViewChild("container", { read: ElementRef }) container!: ElementRef<HTMLDivElement>;
  public adorner!: ItemValueWrapperViewModel;
  private prevItem!: ItemValue;
  private get creator(): SurveyCreatorModel {
    return this.componentData.data.creator;
  }
  public get question(): QuestionSelectBase {
    return this.componentData.question;
  }
  public get item(): ItemValue {
    return this.componentData.model;
  }
  public get wysiwygChoices(): boolean {
    const plugin = this.creator?.getPlugin("designer", false) as { wysiwygMode?: boolean };
    const question = this.question;
    return !!plugin?.wysiwygMode && !!question && !question.isDescendantOf("imagepicker")
      && (question.isDescendantOf("radiogroup") || question.isDescendantOf("checkbox") || question.isDescendantOf("dropdown"));
  }
  public onBlur(event: any) {
    this.adorner.onFocusOut(event);
  }
  public getPanelComponentName(panel: PanelModel): string {
    const survey = this.creator.survey;
    if (!!survey) {
      const name = survey.getElementWrapperComponentName(panel);
      if (!!name) {
        return name;
      }
    }
    return "panel";
  }
  public getPanelComponentData(panel: PanelModel): any {
    const survey = this.creator.survey;
    let data: any;
    if (!!survey) {
      data = survey.getElementWrapperComponentData(panel);
    }
    return {
      componentName: "panel",
      componentData: {
        model: panel,
        data: data
      }
    };
  }

  private setupContainer() {
    if (this.item && this.container?.nativeElement) {
      this.item.setRootElement(this.container.nativeElement);
    }
  }
  private cleanContainer(item: ItemValue) {
    if (!!item) {
      item.setRootElement(undefined as any);
    }
  }

  protected createModel(): void {
    if (this.componentData) {
      this.adorner?.dispose();
      this.adorner = new ItemValueWrapperViewModel(this.creator, this.question, this.item);
      if (this.prevItem !== this.item) {
        this.setupContainer();
        this.cleanContainer(this.prevItem);
        this.prevItem = this.item;
      }
    }
  }
  protected override shouldUpdateModel(changes: SimpleChanges) {
    return compareComponentData(changes, ["creator", "question", "model"], "componentData");
  }
  protected getModel(): ItemValueWrapperViewModel {
    return this.adorner;
  }
  override ngOnDestroy(): void {
    super.ngOnDestroy();
    this.adorner.dispose();
    this.cleanContainer(this.item);
  }
  protected override afterViewInit(): void {
    this.setupContainer();
  }
}

AngularComponentFactory.Instance.registerComponent("svc-item-value", ItemValueDesignerComponent);
