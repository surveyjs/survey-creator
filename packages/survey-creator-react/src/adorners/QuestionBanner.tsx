import { ExpressionBannerModel, QuestionBannerParams } from "survey-creator-core";
import { Base } from "survey-core";
import * as React from "react";
import { ReactElementFactory, SurveyElementBase } from "survey-react-ui";
import { ActionButton } from "../ActionButton";
import { SurveyQuestionExpressionEdit } from "../custom-questions/ExpressionEditor";

// Redraws on the changes of the expression banner's model: the edit mode, the field's text and its problem.
// The model keeps the focus, the keys and the toolbar fit: the component calls its hooks.
export class QuestionBanner extends SurveyElementBase<QuestionBannerParams, any> {
  private fieldRef: React.RefObject<HTMLDivElement> = React.createRef();

  private get banner(): ExpressionBannerModel {
    return this.props.expression;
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
  // After every render: the adorner can pass a new banner to the same component
  private afterRender(): void {
    const banner = this.banner;
    if (!banner) return;
    const field = this.fieldRef.current;
    if (!!field) {
      banner.afterRenderField(field, field.firstElementChild as HTMLElement);
    } else {
      banner.beforeDestroyField();
    }
    banner.afterRenderEditor();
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
          <SurveyQuestionExpressionEdit question={editor} isDisplayMode={false}></SurveyQuestionExpressionEdit>
        </div>
      );
    }
    // the field shows as many lines as the editor grows to
    const style = { "--ctr-expression-banner-max-rows": banner.fieldMaxRows } as React.CSSProperties;
    // a field that can't start the edit mode is plain text
    const isEditable = banner.isFieldEditable;
    return (
      <div className="svc-expression-banner">
        <div ref={this.fieldRef} className={banner.fieldCss} role={isEditable ? "button" : undefined} tabIndex={isEditable ? 0 : undefined}
          aria-label={isEditable ? banner.fieldLabel : undefined} aria-describedby={isEditable ? banner.textId : undefined}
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
