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
  // a link editor has no title: actions a plugin adds to its property (extraActions) sit next to the link
  protected renderExtraActions(): Array<React.JSX.Element> {
    const actions: Array<any> = (this.question.extraActions || []).filter((a: any) => a.visible !== false);
    return actions.map(action => (
      <ActionButton key={action.id} classes={"svc-link__button svc-question-link__extra-button"} click={() => action.action()}
        text={action.title} title={action.title} disabled={this.questionBase.isReadOnly}></ActionButton>
    ));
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
        {this.renderExtraActions()}
      </>
    );
  }
}

ReactQuestionFactory.Instance.registerQuestion("linkvalue", (props) => {
  return React.createElement(SurveyQuestionLinkValue, props);
});
