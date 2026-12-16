import { Component, ElementRef, Input, ViewChild } from "@angular/core";
import { BaseAngular, SurveyBaseProviders } from "survey-angular-ui";
import { ExpressionBannerModel } from "survey-creator-core";

// survey-angular-ui's Key2ClickDirective keeps its key listeners on the adorner's content, though the adorner turns
// them off (disableTabStop): on keydown it prevents these keys, and on keyup it clicks or blurs the focused element
const key2clickKeys = ["Enter", " ", "Spacebar", "Escape", "Esc"];

// An Expression question's banner: its expression in a read-only field that turns into the editor in place.
// svc-question-banner gets new params on every check of the adorner, so it can't redraw on the banner's changes:
// this component does. The model keeps the focus, the keys and the toolbar fit: the component calls its hooks.
@Component({
  selector: "svc-expression-banner",
  templateUrl: "./expression-banner.component.html",
  styles: [":host { display: none; }"],
  providers: SurveyBaseProviders
})
export class ExpressionBannerComponent extends BaseAngular<ExpressionBannerModel> {
  @Input() model!: ExpressionBannerModel;
  @ViewChild("field") fieldRef?: ElementRef<HTMLDivElement>;
  @ViewChild("text") textRef?: ElementRef<HTMLDivElement>;

  protected getModel(): ExpressionBannerModel {
    return this.model;
  }
  // After every render of the banner's views: the first one, a new banner and the banner's own redraws.
  // Not in ngAfterViewChecked: Angular calls it when the adorner redraws, and the banner's views, which are detached,
  // may not show the banner's last change yet (the editor's focus would go before the editor renders).
  protected override afterUpdate(isSync: boolean = false): void {
    super.afterUpdate(isSync);
    this.afterRender();
  }
  override ngOnDestroy(): void {
    super.ngOnDestroy();
    this.model?.beforeDestroyField();
  }
  // After every render: the adorner can pass a new banner to the same component
  private afterRender(): void {
    const banner = this.model;
    if (!banner) return;
    const field = this.fieldRef?.nativeElement;
    if (!!field) {
      banner.afterRenderField(field, this.textRef?.nativeElement as HTMLElement);
    } else {
      banner.beforeDestroyField();
    }
    banner.afterRenderEditor();
  }
  public onEditorKeyDown(event: KeyboardEvent): void {
    this.model.onEditorKeyDown(event);
    // Space and Enter type in the textarea (the creator's shortcuts skip a textarea for them)
    if (key2clickKeys.indexOf(event.key) > -1) event.stopPropagation();
  }
  // Decided after the current change detection: Angular removes a destroyed view's nodes before its ngOnDestroy, where
  // the adorner disposes the banner, and Chrome fires focusout on the focused textarea as it goes (still connected,
  // with no relatedTarget). By then the banner is disposed, and the text being edited is dropped, not committed.
  public onEditorFocusOut(event: FocusEvent): void {
    const banner = this.model;
    const container = event.currentTarget as HTMLElement;
    queueMicrotask(() => banner.onEditorFocusOut(event, container));
  }
  // the keyup of the key that closed the editor comes to the field: it must not click or blur it
  public onKeyUp(event: KeyboardEvent): void {
    event.stopPropagation();
  }
}
