import { Component } from "@angular/core";
import { AngularComponentFactory, SurveyBaseProviders } from "survey-angular-ui";
import { createQuestionAdorner } from "survey-creator-core";
import { QuestionDesignerComponent } from "./question.component";

@Component({
  selector: "svc-widget-question",
  templateUrl: "./question-widget.component.html",
  styles: [":host { display: none; }"],
  providers: SurveyBaseProviders
})
export class QuestionWidgetDesignerComponent extends QuestionDesignerComponent {
  protected override createModel(): void {
    if (this.componentData) {
      this.adorner = createQuestionAdorner(this.creator, this.model, <any>null);
    }
  }
}

AngularComponentFactory.Instance.registerComponent("svc-widget-question", QuestionWidgetDesignerComponent);