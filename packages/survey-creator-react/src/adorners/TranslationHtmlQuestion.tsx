import * as React from "react";
import { Base, QuestionHtmlModel } from "survey-core";
import { TranslationHtmlViewModel, translationHtmlComponentName } from "survey-creator-core";
import { ReactElementFactory } from "survey-react-ui";
import { QuestionAdornerComponentProps } from "./Question";
import { QuestionHtmlContent } from "./QuestionHtml";
import { CreatorModelElement } from "../ModelElement";

// An html question in the target pane of the translation form view: the designer's editor (or the
// rendered html when it cannot be edited in place) and the translate action next to it.
export class TranslationHtmlQuestionComponent extends CreatorModelElement<
  QuestionAdornerComponentProps,
  any
> {
  private modelValue: TranslationHtmlViewModel;
  public get model(): TranslationHtmlViewModel {
    return this.modelValue;
  }
  protected createModel(props: any): void {
    const question = props.question as QuestionHtmlModel;
    const translation = props.componentData ? props.componentData.translation : undefined;
    if (!this.modelValue) {
      this.modelValue = new TranslationHtmlViewModel(question, translation);
    } else {
      this.modelValue.attachToUI(question, translation);
    }
  }
  protected getUpdatedModelProps(): string[] {
    return ["question", "componentData"];
  }
  protected getStateElement(): Base {
    return this.model;
  }
  componentDidMount(): void {
    super.componentDidMount();
    this.createModel(this.props);
  }
  componentWillUnmount(): void {
    super.componentWillUnmount();
    this.model?.detachFromUI();
  }

  renderElement(): React.JSX.Element {
    const question = this.model.question;
    return (
      <div className="st-html-question">
        <div className={this.model.contentCss} onClick={(event) => this.model.onContentClick(event)}>
          {this.model.isEditable ?
            <div className={question.cssContent || undefined} role="presentation">
              <QuestionHtmlContent question={question}></QuestionHtmlContent>
            </div>
            : this.props.element}
        </div>
        {this.model.showActions ?
          ReactElementFactory.Instance.createElement("sv-action-bar", { model: this.model.actions }) : null}
      </div>
    );
  }
}

ReactElementFactory.Instance.registerElement(
  translationHtmlComponentName,
  (props: QuestionAdornerComponentProps) => {
    return React.createElement(TranslationHtmlQuestionComponent, props);
  }
);
