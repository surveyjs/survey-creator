import { QuestionBannerParams, QuestionExpressionEditModel } from "survey-creator-core";
import * as React from "react";
import { ReactElementFactory } from "survey-react-ui";
import { ActionButton } from "../ActionButton";
import { SurveyQuestionExpressionEdit } from "../custom-questions/ExpressionEditor";

export class QuestionBanner extends React.Component<QuestionBannerParams, any> {
  private fieldRef: React.RefObject<HTMLDivElement> = React.createRef();
  // the editor the focus was put in: once per edit session
  private focusedEditor: QuestionExpressionEditModel;
  // the edit mode was left with a key: the focus goes back to the field
  private isFieldFocusPending: boolean = false;

  componentDidMount(): void {
    this.updateFocus();
  }
  componentDidUpdate(): void {
    this.updateFocus();
  }
  private updateFocus(): void {
    const editor = this.props.expressionEditor;
    if (!!editor) {
      if (editor !== this.focusedEditor) {
        this.focusedEditor = editor;
        this.props.expressionAdorner.focusExpressionEditor();
      }
      return;
    }
    this.focusedEditor = undefined;
    if (this.isFieldFocusPending) {
      this.isFieldFocusPending = false;
      this.fieldRef.current?.focus();
    }
  }
  private onFieldClick = (): void => {
    this.props.expressionAdorner.startExpressionEditing();
  };
  private onFieldKeyDown = (event: React.KeyboardEvent<HTMLDivElement>): void => {
    if (event.key !== "Enter" && event.key !== " " && event.key !== "Spacebar") return;
    // Space would scroll the page
    event.preventDefault();
    this.props.expressionAdorner.startExpressionEditing();
  };
  private onEditorKeyDown = (event: React.KeyboardEvent<HTMLDivElement>): void => {
    if (this.props.expressionAdorner.onExpressionEditorKeyDown(event)) {
      this.isFieldFocusPending = true;
    }
  };
  private onEditorBlur = (event: React.FocusEvent<HTMLDivElement>): void => {
    this.props.expressionAdorner.onExpressionEditorFocusOut(event, event.currentTarget);
  };
  // a click on the link keeps the focus in the open editor
  private onLinkMouseDown = (event: React.MouseEvent): void => {
    if (!!this.props.expressionEditor) event.preventDefault();
  };

  render(): React.JSX.Element {
    return (
      <div className="svc-carry-forward-panel-wrapper"><div className="svc-carry-forward-panel">
        {!!this.props.expressionAdorner ? this.renderExpression() : <span>{this.props.text}{" "}</span>}
        {this.props.actionText ?
          <span className="svc-carry-forward-panel__link" onMouseDown={this.onLinkMouseDown}>
            <ActionButton click={() => this.props.onClick()} text={this.props.actionText}></ActionButton>
          </span> : null}
      </div></div>);
  }
  protected renderExpression(): React.JSX.Element {
    const editor = this.props.expressionEditor;
    if (!!editor) {
      return (
        <div className="svc-expression-banner" onKeyDown={this.onEditorKeyDown} onBlur={this.onEditorBlur}>
          {/* the editor's own survey: the question component renders only with a creator, and this one uses none of it */}
          <SurveyQuestionExpressionEdit question={editor} creator={editor.survey} isDisplayMode={false}></SurveyQuestionExpressionEdit>
        </div>
      );
    }
    return (
      <div className="svc-expression-banner">
        <div ref={this.fieldRef} className={this.props.expressionFieldCss} role="button" tabIndex={0}
          aria-label={this.props.actionText} aria-describedby={this.props.expressionTextId}
          onClick={this.onFieldClick} onKeyDown={this.onFieldKeyDown}>
          <div className={this.props.expressionTextCss} id={this.props.expressionTextId}>{this.props.text}</div>
        </div>
      </div>
    );
  }
}

ReactElementFactory.Instance.registerElement(
  "svc-question-banner",
  (props: QuestionBannerParams) => {
    return React.createElement(QuestionBanner, props);
  }
);
