import { Component, Input } from "@angular/core";
import { BaseAngular, SurveyBaseProviders } from "survey-angular-ui";
import { ExpressionFunctionDetails, IExpressionFunctionDescription, IExpressionFunctionDetailsView } from "survey-creator-core";

// A function's details under the suggestions and in the function picker: its description, and its signature,
// parameters and result once the toggle shows them (without a description: its signature, with no toggle)
@Component({
  selector: "svc-expression-function-description",
  templateUrl: "./expression-function-description.component.html",
  styles: [":host { display: none }"],
  providers: SurveyBaseProviders
})
export class ExpressionFunctionDescriptionComponent extends BaseAngular<ExpressionFunctionDetails> {
  @Input() description!: IExpressionFunctionDescription;
  @Input() details!: ExpressionFunctionDetails;
  protected getModel(): ExpressionFunctionDetails {
    return this.details;
  }
  public get view(): IExpressionFunctionDetailsView {
    return this.details.getView(this.description);
  }
  public trackByIndex(index: number): number {
    return index;
  }
}
