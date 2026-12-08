import { Component, ElementRef, EventEmitter, Input, Output, ViewChild } from "@angular/core";
import { BaseAngular, SurveyBaseProviders } from "survey-angular-ui";
import { IExpressionEditSegment, QuestionExpressionEditModel } from "survey-creator-core";

// The layer behind the textarea: token colors, problem underlines and the caret marker
@Component({
  selector: "svc-expression-editor-mirror",
  templateUrl: "./expression-editor-mirror.component.html",
  styles: [":host { display: none }"],
  providers: SurveyBaseProviders
})
export class ExpressionEditorMirrorComponent extends BaseAngular<QuestionExpressionEditModel> {
  @Input() question!: QuestionExpressionEditModel;
  @Output() rendered = new EventEmitter<HTMLElement>();
  @ViewChild("mirror") mirrorRef!: ElementRef<HTMLDivElement>;
  protected getModel(): QuestionExpressionEditModel {
    return this.question;
  }
  public get element(): HTMLElement {
    return this.mirrorRef?.nativeElement;
  }
  public getSegments(): Array<IExpressionEditSegment> {
    // the text is not a reactive property of the engine: editorText follows it
    this.question.editorText;
    return this.question.getMirrorSegments();
  }
  public trackByIndex(index: number): number {
    return index;
  }
  protected override afterUpdate(isSync: boolean = false): void {
    super.afterUpdate(isSync);
    this.rendered.emit(this.element);
  }
}
