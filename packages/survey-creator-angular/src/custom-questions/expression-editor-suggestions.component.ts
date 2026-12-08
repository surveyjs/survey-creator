import { Component, Input } from "@angular/core";
import { ListModel } from "survey-core";
import { AngularComponentFactory, BaseAngular, SurveyBaseProviders } from "survey-angular-ui";
import { ExpressionEditorModel, IExpressionFunctionDescription, IExpressionSuggestion, QuestionExpressionEditModel } from "survey-creator-core";

// The list, the focused row's details (a function's description, an operator's) and the expression's result,
// which a focused function's row does not show
@Component({
  selector: "svc-expression-editor-suggestions",
  templateUrl: "./expression-editor-suggestions.component.html",
  styles: [":host { display: none }"],
  providers: SurveyBaseProviders
})
export class ExpressionEditorSuggestionsComponent extends BaseAngular<ListModel> {
  @Input() model!: ListModel;
  @Input() question!: QuestionExpressionEditModel;
  protected getModel(): ListModel {
    return this.model;
  }
  private get suggestion(): IExpressionSuggestion | undefined {
    const focused = this.model.focusedItem;
    return !!focused ? focused.data : undefined;
  }
  public get functionDescription(): IExpressionFunctionDescription | undefined {
    return this.suggestion?.functionDescription;
  }
  public get description(): string | undefined {
    return this.suggestion?.description;
  }
  public get editor(): ExpressionEditorModel | undefined {
    return this.question?.editor;
  }
  public get result(): string | undefined {
    return this.editor?.suggestionsResultText;
  }
}
AngularComponentFactory.Instance.registerComponent("svc-expression-editor-suggestions", ExpressionEditorSuggestionsComponent);
