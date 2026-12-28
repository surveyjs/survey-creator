import { Component, Input, TemplateRef } from "@angular/core";
import { CreatorModelComponent } from "../creator-model.component";
import { AngularComponentFactory, SurveyBaseProviders } from "survey-angular-ui";
import { TranslationHtmlViewModel } from "survey-creator-core";
import { QuestionHtmlModel } from "survey-core";

// An html question in the target pane of the translation form view: the designer's editor (or the
// rendered html when it cannot be edited in place) and the translate action next to it.
@Component({
  selector: "svc-translation-html-question",
  templateUrl: "./translation-html-question.component.html",
  styles: [":host { display: none; }"],
  providers: SurveyBaseProviders
})
export class TranslationHtmlQuestionComponent extends CreatorModelComponent<TranslationHtmlViewModel> {
  @Input() componentName!: string;
  @Input() componentData!: any;
  @Input() contentTempl!: TemplateRef<any>;
  public adorner!: TranslationHtmlViewModel;

  public get question(): QuestionHtmlModel {
    return this.componentData.model;
  }
  protected createModel(): void {
    if (this.componentData) {
      if (!!this.adorner) {
        this.adorner.dispose();
      }
      this.adorner = new TranslationHtmlViewModel(
        this.componentData.model,
        this.componentData.data ? this.componentData.data.translation : undefined
      );
    }
  }
  protected override getPropertiesToTrack(): string[] {
    return ["componentData"];
  }
  protected getModel(): TranslationHtmlViewModel {
    return this.adorner;
  }
  override ngOnDestroy(): void {
    super.ngOnDestroy();
    if (!!this.adorner) {
      this.adorner.dispose();
    }
  }
}

AngularComponentFactory.Instance.registerComponent("svc-translation-html-question", TranslationHtmlQuestionComponent);
