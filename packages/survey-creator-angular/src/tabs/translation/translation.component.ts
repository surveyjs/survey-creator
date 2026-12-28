import { Component, Input } from "@angular/core";
import { AngularComponentFactory, BaseAngular, SurveyBaseProviders } from "survey-angular-ui";
import { TranslationBase, TranslationSideBySide } from "survey-creator-core";

@Component({
  selector: "svc-tab-translation",
  templateUrl: "./translation.component.html",
  styles: [":host { display: none; }"],
  providers: SurveyBaseProviders
})
export class TranslationTabComponent extends BaseAngular<TranslationBase> {
  @Input() model!: TranslationBase;

  protected getModel(): TranslationBase {
    return this.model;
  }
  public get sideBySideModel(): TranslationSideBySide | undefined {
    return this.model.isSideBySideForm ? <TranslationSideBySide>this.model : undefined;
  }
  // The strings-grid model: the tab model itself in the default mode and in the side-by-side grid view.
  public get stringsModel(): TranslationBase | undefined {
    return this.sideBySideModel ? undefined : this.model;
  }
  // The strings survey is fully recreated on reset(). Its elements keep deterministic ids across
  // instances, so *ngFor's element trackBy would reuse the disposed survey's (lazy-skeleton) rows.
  // Keying the survey-content by the per-instance elementIdPrefix forces Angular to recreate it.
  public trackStringsSurveyBy(_: number, survey: any): string {
    return survey?.elementIdPrefix || "";
  }
}
AngularComponentFactory.Instance.registerComponent("svc-tab-translation", TranslationTabComponent);

