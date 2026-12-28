import { LocalizableString, QuestionHtmlModel, SurveyElement, property } from "survey-core";
import { getCreatorRichTextEditMode } from "../utils/rich-text";
import { QuestionAdornerViewModel } from "./question";

import "./question-html.scss";

export class QuestionHtmlAdornerViewModel extends QuestionAdornerViewModel {
  // The html is edited in place only as rich text. Markup the rich text editor would drop is rendered by
  // the question, and the property grid edits its source. The markup can change while the question is on
  // the design surface (the property grid, undo), so the renderers switch the content by this property.
  @property({ defaultValue: false }) isHtmlEditable: boolean;
  // No initializers: attachElement runs in the base constructor, before the fields of this class are initialized.
  private trackedLocHtml: LocalizableString;
  private htmlChangedHandler: () => void;

  public get question(): QuestionHtmlModel {
    return this.surveyElement as QuestionHtmlModel;
  }

  protected attachElement(surveyElement: SurveyElement): void {
    super.attachElement(surveyElement);
    if (surveyElement instanceof QuestionHtmlModel) {
      (<any>surveyElement.locHtml).placeholder = "ed.htmlPlaceHolder";
      this.trackHtml(surveyElement.locHtml);
    }
  }
  public detachFromUI(): void {
    // detachElement is skipped for an element that is disposed or adorned by a newer adorner by now.
    this.untrackHtml();
    super.detachFromUI();
  }
  private trackHtml(locHtml: LocalizableString): void {
    this.untrackHtml();
    if (!this.htmlChangedHandler) {
      this.htmlChangedHandler = () => this.updateIsHtmlEditable();
    }
    this.trackedLocHtml = locHtml;
    locHtml.onStringChanged.add(this.htmlChangedHandler);
    this.updateIsHtmlEditable();
  }
  private untrackHtml(): void {
    this.trackedLocHtml?.onStringChanged.remove(this.htmlChangedHandler);
    this.trackedLocHtml = undefined;
  }
  private updateIsHtmlEditable(): void {
    this.isHtmlEditable = getCreatorRichTextEditMode(this.question, "html", this.question.locHtml, this.creator) !== "none";
    this.updateIsEmptyElement();
  }

  protected detachElement(surveyElement: SurveyElement): void {
    if (surveyElement instanceof QuestionHtmlModel) {
      delete (<any>surveyElement.locHtml).placeholder;
    }
    super.detachElement(surveyElement);
  }

  // The string editor is the content, including while html is empty.
  protected getIsEmptyElement(): boolean {
    return !this.isHtmlEditable && super.getIsEmptyElement();
  }

  // The design surface renders .svc-html-question for the string editor. That is the element the collapse
  // animation shrinks.
  protected getAnimatedElement(): HTMLElement {
    if (!this.isHtmlEditable) return super.getAnimatedElement() as HTMLElement;
    return this.rootElement?.querySelector(":scope .svc-html-question") as HTMLElement;
  }
}
