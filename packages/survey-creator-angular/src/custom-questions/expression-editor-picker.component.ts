import { Component, Input } from "@angular/core";
import { AngularComponentFactory, BaseAngular, SurveyBaseProviders } from "survey-angular-ui";
import { ExpressionPickerModel } from "survey-creator-core";

// A toolbar button's picker: the search box, the list, the highlighted row's details and Cancel / Apply
@Component({
  selector: "svc-expression-editor-picker",
  templateUrl: "./expression-editor-picker.component.html",
  styles: [":host { display: none }"],
  providers: SurveyBaseProviders
})
export class ExpressionEditorPickerComponent extends BaseAngular<ExpressionPickerModel> {
  @Input() model!: ExpressionPickerModel;
  protected getModel(): ExpressionPickerModel {
    return this.model;
  }
  public onSearchInput(event: Event): void {
    this.model.filterText = (event.target as HTMLInputElement).value;
  }
  public onSearchKeyDown(event: KeyboardEvent): void {
    if (!this.model.onSearchKeyDown(event)) return;
    event.preventDefault();
    // the popup closes on Esc too: the picker has closed it already
    event.stopPropagation();
  }
}
AngularComponentFactory.Instance.registerComponent("svc-expression-editor-picker", ExpressionEditorPickerComponent);
