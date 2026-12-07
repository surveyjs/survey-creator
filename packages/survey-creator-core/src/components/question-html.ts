import { QuestionHtmlModel, SurveyElement } from "survey-core";
import { QuestionAdornerViewModel } from "./question";

import "./question-html.scss";

export class QuestionHtmlAdornerViewModel extends QuestionAdornerViewModel {
  public get question(): QuestionHtmlModel {
    return this.surveyElement as QuestionHtmlModel;
  }

  protected attachElement(surveyElement: SurveyElement): void {
    super.attachElement(surveyElement);
    if (surveyElement instanceof QuestionHtmlModel) {
      (<any>surveyElement.locHtml).placeholder = "ed.htmlPlaceHolder";
    }
  }

  protected detachElement(surveyElement: SurveyElement): void {
    if (surveyElement instanceof QuestionHtmlModel) {
      delete (<any>surveyElement.locHtml).placeholder;
    }
    super.detachElement(surveyElement);
  }

  // The string editor is the content, including while html is empty.
  protected getIsEmptyElement(): boolean {
    return false;
  }

  // The design surface renders .svc-html-question. That is the element the collapse animation shrinks.
  protected getAnimatedElement(): HTMLElement {
    return this.rootElement?.querySelector(":scope .svc-html-question") as HTMLElement;
  }
}
