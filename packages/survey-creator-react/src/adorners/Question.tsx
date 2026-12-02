import { createQuestionAdorner, QuestionAdornerViewModel } from "survey-creator-core";
import * as React from "react";
import { ReactDragEvent, ReactMouseEvent } from "../events";
import { Base, PanelModel, Question, SurveyElementCore } from "survey-core";
import {
  SurveyActionBar,
  ReactElementFactory,
  SurveyQuestion,
  attachKey2click,
  SvgIcon,
  Popup,
  SurveyElementBase,
  TitleElement
} from "survey-react-ui";
import { CreatorModelElement } from "../ModelElement";

export interface QuestionAdornerComponentProps {
  element: React.JSX.Element;
  question: Question;
  componentData: any;
}

function QuestionElementContentFunc(props: { element: React.JSX.Element }): React.ReactElement {
  return props.element;
}

const QuestionElementContent = React.memo(QuestionElementContentFunc);
QuestionElementContent.displayName = "QuestionElementContent";

export class QuestionAdornerComponent<T extends QuestionAdornerViewModel = QuestionAdornerViewModel> extends CreatorModelElement<
  QuestionAdornerComponentProps,
  any
> {
  private modelValue: T;
  protected rootRef: React.RefObject<HTMLDivElement>;
  constructor(props: QuestionAdornerComponentProps) {
    super(props);
    this.rootRef = React.createRef();
  }
  protected createModel(props: QuestionAdornerComponentProps): void {
    if (this.model) {
      this.model.attachToUI(props.question, this.rootRef.current);
    } else {
      this.modelValue = this.createQuestionViewModel(props);
    }
  }
  protected createQuestionViewModel(props: any): T {
    return createQuestionAdorner(
      props.componentData,
      props.question,
      null
    ) as T;
  }
  protected getUpdatedModelProps(): string[] {
    return ["question", "componentData"];
  }
  public get model(): T {
    return this.modelValue;
  }
  protected getStateElement(): Base {
    return this.model;
  }

  renderElement(): React.JSX.Element {
    const allowInteractions = this.model.element
      .isInteractiveDesignElement;
    const titleForCollapsedState = this.renderQuestionTitle();
    const content = this.renderContent(allowInteractions);
    return (
      <div
        ref={this.rootRef}
        data-sv-drop-target-survey-element={this.model.element.name || null}
        className={this.model.rootCss()}
        onDoubleClick={e => { allowInteractions && this.model.dblclick(e.nativeEvent); e.stopPropagation(); }}
        onMouseLeave={e => allowInteractions && this.model.hover(e.nativeEvent, e.currentTarget)}
        onMouseOver={e => allowInteractions && this.model.hover(e.nativeEvent, e.currentTarget)}
      >
        {titleForCollapsedState}
        {content}
        {this.renderWysiwygMainToolbar()}
      </div>
    );
  }
  protected disableTabStop() {
    return true;
  }
  protected renderContent(allowInteractions: boolean): React.JSX.Element {
    var content = this.model.needToRenderContent ? this.renderElementContent() : null;
    //if (!allowInteractions) return <>{content}{this.renderFooter()}</>;
    return attachKey2click(
      <div
        className={this.model.css()}
        onClick={(e) => this.model.select(this.model, new ReactMouseEvent(e))}
      >
        <div className="svc-question__drop-indicator svc-question__drop-indicator--left"></div>
        <div className="svc-question__drop-indicator svc-question__drop-indicator--right"></div>
        <div className="svc-question__drop-indicator svc-question__drop-indicator--top"></div>
        <div className="svc-question__drop-indicator svc-question__drop-indicator--bottom"></div>
        {allowInteractions ? this.renderHeader() : null}
        {content}
        {this.model.needToRenderContent ? this.renderFooterFrame() : null}
      </div>,
      undefined, { disableTabStop: this.disableTabStop() });
  }
  protected renderHeader(): React.JSX.Element {
    return ReactElementFactory.Instance.createElement("svc-question-header", { model: this.model });
  }
  protected renderFooterFrame(): React.JSX.Element {
    const footer = this.renderFooter();
    if (!footer || !this.model.wysiwygMode) return footer;
    const className = "svc-question__footer" + (this.model.wysiwygFooterVisible ? " svc-question__footer--visible" : "");
    return <div className={className}>{footer}</div>;
  }
  protected renderFooter(): React.JSX.Element {
    if (this.model.wysiwygMode) return this.renderWysiwygFooter();
    const allowInteractions = this.model.element
      .isInteractiveDesignElement;
    return allowInteractions ? ReactElementFactory.Instance.createElement("svc-question-footer", { className: "svc-question__content-actions", model: this.model }) : null;
  }
  protected renderWysiwygFooter(): React.JSX.Element {
    const rating = this.renderWysiwygRatingActions();
    const addItem = this.renderWysiwygAddItemToolbar();
    if (!rating && !addItem) return null;
    return <>{rating}{addItem}</>;
  }
  protected renderWysiwygRatingActions(): React.JSX.Element {
    if (!this.model.wysiwygMode || !this.model.hasRatingFooterActions) return null;
    return (
      <div
        onClickCapture={(e) => this.model.select(this.model, new ReactMouseEvent(e), false)}
        onClick={(e) => this.model.select(this.model, new ReactMouseEvent(e))}
      >
        <SurveyActionBar model={this.model.ratingFooterActionContainer} handleClick={false}></SurveyActionBar>
      </div>
    );
  }
  protected renderWysiwygAddItemToolbar(): React.JSX.Element {
    if (!this.model.wysiwygMode || !this.model.element.isInteractiveDesignElement) return null;
    if (!this.model.addItemActionContainer.hasVisibleActions) return null;
    return (
      <div
        onClickCapture={(e) => this.model.select(this.model, new ReactMouseEvent(e), false)}
        onClick={(e) => this.model.select(this.model, new ReactMouseEvent(e))}
      >
        <SurveyActionBar model={this.model.addItemActionContainer} handleClick={false}></SurveyActionBar>
      </div>
    );
  }
  protected renderWysiwygMainToolbar(): React.JSX.Element {
    if (!this.model.wysiwygMode || !this.model.element.isInteractiveDesignElement) return null;
    return (
      <div
        className="svc-question__wysiwyg-toolbars"
        onClickCapture={(e) => this.model.select(this.model, new ReactMouseEvent(e), false)}
        onClick={(e) => this.model.select(this.model, new ReactMouseEvent(e))}
      >
        <div className="svc-question__wysiwyg-toolbar svc-question__wysiwyg-toolbar--main">
          <SurveyActionBar model={this.model.actionContainer} handleClick={false}></SurveyActionBar>
        </div>
      </div>
    );
  }
  protected renderCarryForwardBanner(): React.JSX.Element {
    if (!this.model.isBannerShowing) return null;
    return ReactElementFactory.Instance.createElement("svc-question-banner", this.model.createBannerParams());
  }

  protected renderQuestionTitle(): React.JSX.Element {
    if (!this.model.showHiddenTitle) return null;
    const element = this.model.element as Question | PanelModel;
    return (
      <div
        ref={node => node && (!this.model.renderedCollapsed ?
          node.setAttribute("inert", "") : node.removeAttribute("inert")
        )} className={this.model.cssCollapsedHiddenHeader} >
        {(
          element.hasTitle ?
            <TitleElement element={element} renderActions={false}></TitleElement> :
            <div
              className={this.model.cssCollapsedHiddenTitle} >
              <span className="svc-fake-title">{element.name}</span>
            </div>
        )}
      </div>
    );
  }

  protected renderElementContent(): React.JSX.Element {
    return (
      <>
        <QuestionElementContent element={this.props.element} />
        {this.renderElementPlaceholder()}
        {this.renderCarryForwardBanner()}
      </>
    );
  }
  componentDidMount() {
    super.componentDidMount();
    this.model.attachToUI(this.props.question, this.rootRef.current);
  }
  renderElementPlaceholder(): React.JSX.Element {
    if (!this.model.isEmptyElement) {
      return null;
    }
    return (
      <div className="svc-panel__placeholder_frame-wrapper">
        <div className="svc-panel__placeholder_frame">
          <div className="svc-panel__placeholder">
            {this.model.placeholderText}
          </div>
        </div>
      </div>
    );
  }
  componentWillUnmount(): void {
    super.componentWillUnmount();
    this.model.detachFromUI();
  }
}

ReactElementFactory.Instance.registerElement(
  "svc-question",
  (props: QuestionAdornerComponentProps) => {
    return React.createElement(QuestionAdornerComponent, props);
  }
);
