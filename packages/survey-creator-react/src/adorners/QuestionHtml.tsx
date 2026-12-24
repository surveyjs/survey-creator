import { QuestionHtmlModel } from "survey-core";
import { QuestionHtmlAdornerViewModel, QuestionAdornerViewModel } from "survey-creator-core";
import * as React from "react";
import { ReactElementFactory, SurveyElementBase } from "survey-react-ui";
import {
  QuestionAdornerComponent,
  QuestionAdornerComponentProps
} from "./Question";

// The in-place editor of an html question. The designer renders it in the question adorner, which has
// no question root, so the element gets the question's id. The translation form view renders it
// inside the question, without an adorner model.
export function QuestionHtmlContent(props: { question: QuestionHtmlModel, model?: QuestionHtmlAdornerViewModel }): React.JSX.Element {
  return (
    <div className="svc-html-question" id={props.model ? props.question.renderedId : undefined}>
      {SurveyElementBase.renderLocString(props.question.locHtml)}
    </div>
  );
}

export class QuestionHtmlAdornerComponent extends QuestionAdornerComponent {
  protected createQuestionViewModel(props: any): QuestionAdornerViewModel {
    return new QuestionHtmlAdornerViewModel(
      props.componentData,
      props.question as any,
      null);
  }
  public get htmlModel(): QuestionHtmlAdornerViewModel {
    return this.model as QuestionHtmlAdornerViewModel;
  }
  protected renderElementContent(): React.JSX.Element {
    if (!this.htmlModel.isHtmlEditable) return super.renderElementContent();
    return (
      <>
        <QuestionHtmlContent question={this.htmlModel.question} model={this.htmlModel}></QuestionHtmlContent>
        {this.renderCarryForwardBanner()}
      </>
    );
  }
}

ReactElementFactory.Instance.registerElement(
  "svc-html-question",
  (props: QuestionAdornerComponentProps) => {
    return React.createElement(QuestionHtmlAdornerComponent, props);
  }
);
