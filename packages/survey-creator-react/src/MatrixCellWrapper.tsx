import * as React from "react";
import { QuestionSelectBase, Base, ItemValue, SurveyModel } from "survey-core";
import { MatrixCellWrapperViewModel, toggleHovered } from "survey-creator-core";
import {
  attachKey2click,
  ReactElementFactory,
  SvgIcon
} from "survey-react-ui";
import { CreatorModelElement } from "./ModelElement";
import { ExpressionBanner } from "./adorners/QuestionBanner";

interface MatrixCellAdornerComponentProps {
  element: React.JSX.Element;
  componentData: any;
  question: QuestionSelectBase;
  cell: any;
}

export class MatrixCellAdornerComponent extends CreatorModelElement<
  MatrixCellAdornerComponentProps,
  any
> {
  model: MatrixCellWrapperViewModel;
  private expressionColumnRef = React.createRef<HTMLDivElement>();
  protected createModel(props: any): void {
    const data = props.componentData;
    let prevIsSelected = false;
    if (!!this.model) {
      prevIsSelected = this.model.isSelected;
      this.model.dispose();
    }
    this.model = new MatrixCellWrapperViewModel(
      data.creator,
      data.element,
      data.question,
      data.row,
      data.column || data.element.cell?.column,
    );
    this.model.isSelected = prevIsSelected;
  }
  protected getUpdatedModelProps(): Array<string | { name: string, deepEqual?: boolean }> {
    return [{ name: "componentData", deepEqual: true }];
  }
  componentDidMount(): void {
    super.componentDidMount();
    this.model.afterRenderExpressionColumn(this.expressionColumnRef.current);
  }
  componentWillUnmount(): void {
    super.componentWillUnmount();
    this.model.dispose();
  }
  componentDidUpdate(prevProps: any, prevState: any) {
    super.componentDidUpdate(prevProps, prevState);
    const data = this.props.componentData;
    this.model.templateData = data.element;
    this.model.row = data.row;
    this.model.column = data.column || data.element?.cell?.column;
    this.model.question = data.question;
    this.model.afterRenderExpressionColumn(this.expressionColumnRef.current);
  }
  protected getStateElement(): Base {
    return this.model;
  }

  renderElement(): React.JSX.Element {
    let controls = null;
    if (!!this.model.isSupportCellEditor) {
      controls = <div className="svc-matrix-cell__question-controls">
        {ReactElementFactory.Instance.createElement("sv-action-bar-item", {
          item: this.model.editAction,
        })}
      </div>;
    }
    return (
      <div
        className={"svc-matrix-cell"}
        tabIndex={-1}
        key={this.props.element.key}
        onClick={(e: any) => !this.props.question && this.model.selectContext(this.model, e)}
        onMouseOut={e => this.model.hover(e.nativeEvent, e.currentTarget)}
        onMouseOver={e => this.model.hover(e.nativeEvent, e.currentTarget)}
      >
        <div className={"svc-matrix-cell--selected" + (this.model.isSelected ? " svc-visible" : "")}></div>

        {this.model.isExpressionCell && this.model.column ?
          <div ref={this.expressionColumnRef} className={"svc-matrix-cell__expression-column" + (this.model.isMergedExpressionColumn ? " svc-matrix-cell__expression-column--merged" : "")}
            data-expression-column={this.model.expressionColumnKey}>
            {this.model.showExpressionColumnEditor &&
              <div className="svc-matrix-cell__expression-editor" onClick={e => e.stopPropagation()}>
                <ExpressionBanner model={this.model.expressionColumnBanner} />
              </div>}
          </div> : this.props.element}

        {controls}
      </div>
    );
  }
}

ReactElementFactory.Instance.registerElement(
  "svc-matrix-cell",
  (props: MatrixCellAdornerComponentProps) => {
    return React.createElement(MatrixCellAdornerComponent, props);
  }
);
