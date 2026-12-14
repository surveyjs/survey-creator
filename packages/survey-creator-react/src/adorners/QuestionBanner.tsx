import { ExpressionBannerModel, QuestionBannerParams, QuestionExpressionEditModel } from "survey-creator-core";
import { Base } from "survey-core";
import * as React from "react";
import { ReactElementFactory, SurveyElementBase } from "survey-react-ui";
import { ActionButton } from "../ActionButton";
import { SurveyQuestionExpressionEdit } from "../custom-questions/ExpressionEditor";

// Redraws on the changes of the expression banner's model: the edit mode, the field's text and its problem
export class QuestionBanner extends SurveyElementBase<QuestionBannerParams, any> {
  private fieldRef: React.RefObject<HTMLDivElement> = React.createRef();
  // the editor the focus was put in: once per edit session
  private focusedEditor: QuestionExpressionEditModel;
  // the edit mode was left with a key: the focus goes back to the field
  private isFieldFocusPending: boolean = false;

  private get banner(): ExpressionBannerModel {
    return this.props.expression;
  }
  protected getStateElement(): Base {
    return this.banner;
  }
  componentDidMount(): void {
    super.componentDidMount();
    this.updateFocus();
  }
  componentDidUpdate(prevProps: any, prevState: any): void {
    super.componentDidUpdate(prevProps, prevState);
    this.updateFocus();
  }
  private updateFocus(): void {
    const editor = this.banner?.editor;
    if (!!editor) {
      if (editor !== this.focusedEditor) {
        this.focusedEditor = editor;
        this.banner.focusEditor();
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
    this.banner.startEditing();
  };
  private onFieldKeyDown = (event: React.KeyboardEvent<HTMLDivElement>): void => {
    if (event.key !== "Enter" && event.key !== " " && event.key !== "Spacebar") return;
    // Space would scroll the page
    event.preventDefault();
    this.banner.startEditing();
  };
  private onEditorKeyDown = (event: React.KeyboardEvent<HTMLDivElement>): void => {
    if (this.banner.onEditorKeyDown(event)) {
      this.isFieldFocusPending = true;
    }
  };
  private onEditorBlur = (event: React.FocusEvent<HTMLDivElement>): void => {
    this.banner.onEditorFocusOut(event, event.currentTarget);
  };
  protected renderElement(): React.JSX.Element {
    return (
      <div className="svc-carry-forward-panel-wrapper"><div className="svc-carry-forward-panel">
        {!!this.banner ? this.renderExpression(this.banner) : <span>{this.props.text}{" "}</span>}
        {this.props.actionText ?
          <span className="svc-carry-forward-panel__link">
            <ActionButton click={() => this.props.onClick()} text={this.props.actionText}></ActionButton>
          </span> : null}
      </div></div>);
  }
  protected renderExpression(banner: ExpressionBannerModel): React.JSX.Element {
    const editor = banner.editor;
    if (!!editor) {
      return (
        <div className="svc-expression-banner" onKeyDown={this.onEditorKeyDown} onBlur={this.onEditorBlur}>
          {/* the editor's own survey: the question component renders only with a creator, and this one uses none of it */}
          <SurveyQuestionExpressionEdit question={editor} creator={editor.survey} isDisplayMode={false}></SurveyQuestionExpressionEdit>
        </div>
      );
    }
    // the field shows as many lines as the editor grows to
    const style = { "--ctr-expression-banner-max-rows": banner.fieldMaxRows } as React.CSSProperties;
    return (
      <div className="svc-expression-banner">
        <div ref={this.fieldRef} className={banner.fieldCss} role="button" tabIndex={0}
          aria-label={banner.fieldLabel} aria-describedby={banner.textId}
          onClick={this.onFieldClick} onKeyDown={this.onFieldKeyDown}>
          <div className={banner.textCss} id={banner.textId} style={style}>{banner.fieldText}</div>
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
