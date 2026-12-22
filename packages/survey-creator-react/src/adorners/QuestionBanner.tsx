import { ExpressionBannerModel, QuestionBannerParams } from "survey-creator-core";
import { Base } from "survey-core";
import * as React from "react";
import { ReactElementFactory, SurveyElementBase } from "survey-react-ui";
import { ActionButton } from "../ActionButton";
import { SurveyQuestionExpressionEdit } from "../custom-questions/ExpressionEditor";

// Redraws on the changes of the expression banner's model: the edit mode, the field's text and its problem.
// The model keeps the focus, the keys and the toolbar fit: the component calls its hooks.
export class ExpressionBanner extends SurveyElementBase<{ model: ExpressionBannerModel }, any> {
  private fieldRef: React.RefObject<HTMLDivElement> = React.createRef();
  private textRef: React.RefObject<HTMLDivElement> = React.createRef();

  private get banner(): ExpressionBannerModel {
    return this.props.model;
  }
  protected getStateElement(): Base {
    return this.banner;
  }
  componentDidMount(): void {
    super.componentDidMount();
    this.afterRender();
  }
  componentDidUpdate(prevProps: any, prevState: any): void {
    super.componentDidUpdate(prevProps, prevState);
    this.afterRender();
  }
  componentWillUnmount(): void {
    super.componentWillUnmount();
    this.banner?.beforeDestroyField();
  }
  private afterRender(): void {
    this.banner?.afterRender(this.fieldRef.current, this.textRef.current);
  }
  private onFieldClick = (): void => {
    this.banner.startEditing();
  };
  private onFieldKeyDown = (event: React.KeyboardEvent<HTMLDivElement>): void => {
    this.banner.onFieldKeyDown(event);
  };
  private onEditorKeyDown = (event: React.KeyboardEvent<HTMLDivElement>): void => {
    this.banner.onEditorKeyDown(event);
  };
  private onEditorBlur = (event: React.FocusEvent<HTMLDivElement>): void => {
    this.banner.onEditorFocusOut(event, event.currentTarget);
  };
  protected renderElement(): React.JSX.Element {
    const banner = this.banner;
    const editor = banner.editor;
    if (!!editor) {
      return (
        <div className="svc-expression-banner" onKeyDown={this.onEditorKeyDown} onBlur={this.onEditorBlur}>
          <SurveyQuestionExpressionEdit question={editor} isDisplayMode={false}></SurveyQuestionExpressionEdit>
        </div>
      );
    }
    // the field shows as many lines as the editor grows to
    const style = { "--ctr-expression-banner-max-rows": banner.fieldMaxRows } as React.CSSProperties;
    return (
      <div className="svc-expression-banner">
        <div ref={this.fieldRef} className={banner.fieldCss} role={banner.fieldRole} tabIndex={banner.fieldTabIndex}
          aria-label={banner.fieldAriaLabel}
          onClick={this.onFieldClick} onKeyDown={this.onFieldKeyDown}>
          <div ref={this.textRef} className={banner.textCss} style={style}>{banner.fieldText}</div>
        </div>
      </div>
    );
  }
}

export class QuestionBanner extends SurveyElementBase<QuestionBannerParams, any> {
  protected renderElement(): React.JSX.Element {
    return (
      <div className="svc-carry-forward-panel-wrapper"><div className="svc-carry-forward-panel">
        {!!this.props.expression ? <ExpressionBanner model={this.props.expression} /> : <span>{this.props.text}{" "}</span>}
        {this.props.actionText ?
          <span className="svc-carry-forward-panel__link">
            <ActionButton click={() => this.props.onClick()} text={this.props.actionText}></ActionButton>
          </span> : null}
      </div></div>);
  }
}

ReactElementFactory.Instance.registerElement(
  "svc-question-banner",
  (props: QuestionBannerParams) => {
    return React.createElement(QuestionBanner, props);
  }
);
