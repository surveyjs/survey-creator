import * as React from "react";
import {
  ReactQuestionFactory,
  SurveyQuestionElementBase
} from "survey-react-ui";
import { editorLocalization, QuestionLinkValueModel } from "survey-creator-core";
import { ActionButton } from "./ActionButton";

export class SurveyQuestionLinkValue extends SurveyQuestionElementBase {
  protected get question(): QuestionLinkValueModel {
    return this.questionBase as QuestionLinkValueModel;
  }
  protected renderClear(): React.JSX.Element {
    const showClear = (this.questionBase as any).showClear;
    if (!this.questionBase.isReadOnly && showClear) {
      return (
        <ActionButton
          classes={this.question.linkClearButtonCssClasses}
          click={() => this.question.doClearClick()}
          text={editorLocalization.getString("pe.clear")}
        ></ActionButton>
      );
    } else {
      return null;
    }
  }
  // PROTO: a link editor has no title, so the AI action of its property (default / correct answer) sits next to it
  protected renderAI(): React.JSX.Element {
    const ai: any = (this.question as any).aiAction;
    if (!ai) return null;
    return (
      <ActionButton classes={"svc-link__button svc-question-link__ai-button"} click={() => ai.action()}
        text={ai.title} title={ai.title} disabled={this.questionBase.isReadOnly}></ActionButton>
    );
  }
  protected renderElement(): React.JSX.Element {
    return (
      <>
        <ActionButton
          classes={this.question.linkSetButtonCssClasses}
          click={() => this.question.doLinkClick()}
          selected={this.question.isSelected}
          disabled={!this.question.isClickable}
          text={this.question.linkValueText}
          title={this.question.tooltip}
          iconName={this.question.iconName}
        ></ActionButton>
        {this.renderClear()}
        {this.renderAI()}
      </>
    );
  }
}

ReactQuestionFactory.Instance.registerQuestion("linkvalue", (props) => {
  return React.createElement(SurveyQuestionLinkValue, props);
});
