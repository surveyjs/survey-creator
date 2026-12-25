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
export class QuestionHtmlDesignerComponent extends QuestionDesignerComponent<QuestionHtmlAdornerViewModel> {
  protected override createModel(): void {
    if (this.componentData) {
      this.adorner = new QuestionHtmlAdornerViewModel(this.creator, this.model, <any>null);
    }
  }
  public override get showElementContent(): boolean {
    return !this.adorner.isHtmlEditable;
  }
  public override get showAdornerComponent(): boolean {
    return this.adorner.isHtmlEditable;
  }
  public override adornerComponent = "svc-html-question-adorner";
}

AngularComponentFactory.Instance.registerComponent("svc-html-question", QuestionHtmlDesignerComponent);

// The in-place editor of an html question. The designer renders it in the question adorner, which has
// no question root, so the element gets the question's id. The translation form view renders it
// inside the question, without an adorner model.
@Component({
  selector: "svc-html-question-adorner",
  templateUrl: "./question-html.component.html",
  styles: [":host { display: none; }"]
})
export class QuestionHtmlAdornerDesignerComponent extends EmbeddedViewContentComponent {
  @Input() adorner?: QuestionHtmlAdornerViewModel;
  @Input() question!: any;
}

AngularComponentFactory.Instance.registerComponent("svc-html-question-adorner", QuestionHtmlAdornerDesignerComponent);
