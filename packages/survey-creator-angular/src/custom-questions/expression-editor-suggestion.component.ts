import { Component, Input } from "@angular/core";
import { Action, ListModel } from "survey-core";
import { AngularComponentFactory, BaseAngular, SurveyBaseProviders } from "survey-angular-ui";
import { IExpressionSuggestion } from "survey-creator-core";

// A row of the suggestions: a function's or an operator's icon, the title, with the detail (a signature or a value)
// dimmed after it
@Component({
  selector: "svc-expression-editor-suggestion",
  templateUrl: "./expression-editor-suggestion.component.html",
  styles: [":host { display: none }"],
  providers: SurveyBaseProviders
})
export class ExpressionEditorSuggestionComponent extends BaseAngular<Action> {
  @Input() model!: Action;
  @Input() listModel!: ListModel;
  protected getModel(): Action {
    return this.model;
  }
  public get detail(): string | undefined {
    const suggestion: IExpressionSuggestion = this.model?.data;
    return !!suggestion ? suggestion.detail : undefined;
  }
  public get iconName(): string | undefined {
    const suggestion: IExpressionSuggestion = this.model?.data;
    return !!suggestion ? suggestion.iconName : undefined;
  }
}
AngularComponentFactory.Instance.registerComponent("svc-expression-editor-suggestion", ExpressionEditorSuggestionComponent);
