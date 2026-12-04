import { QuestionHtmlAdornerViewModel, QuestionAdornerViewModel } from "survey-creator-core";
import * as React from "react";
import { ReactElementFactory, SurveyElementBase } from "survey-react-ui";
import {
  QuestionAdornerComponent,
  QuestionAdornerComponentProps
} from "./Question";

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
    return (
      <>
        <div className="svc-html-question" id={this.htmlModel.question.renderedId}>
          {SurveyElementBase.renderLocString(this.htmlModel.question.locHtml)}
        </div>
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
