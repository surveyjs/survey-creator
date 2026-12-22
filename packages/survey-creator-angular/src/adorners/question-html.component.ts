import { Component, Input } from "@angular/core";
import { AngularComponentFactory, EmbeddedViewContentComponent, SurveyBaseProviders } from "survey-angular-ui";
import { QuestionHtmlAdornerViewModel } from "survey-creator-core";
import { QuestionDesignerComponent } from "../question.component";

@Component({
  selector: "svc-html-question",
  templateUrl: "../question.component.html",
  styles: [":host { display: none; }"],
  providers: SurveyBaseProviders
})
export class QuestionHtmlDesignerComponent extends QuestionDesignerComponent {
  protected override createModel(): void {
    if (this.componentData) {
      this.adorner = new QuestionHtmlAdornerViewModel(this.creator, this.model, <any>null);
    }
  }
  public override get showElementContent(): boolean {
    return false;
  }
  public override adornerComponent = "svc-html-question-adorner";
}

AngularComponentFactory.Instance.registerComponent("svc-html-question", QuestionHtmlDesignerComponent);

@Component({
  selector: "svc-html-question-adorner",
  templateUrl: "./question-html.component.html",
  styles: [":host { display: none; }"]
})
export class QuestionHtmlAdornerDesignerComponent extends EmbeddedViewContentComponent {
  @Input() adorner!: QuestionHtmlAdornerViewModel;
  @Input() question!: any;
}

AngularComponentFactory.Instance.registerComponent("svc-html-question-adorner", QuestionHtmlAdornerDesignerComponent);
