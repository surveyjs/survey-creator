import { QuestionBannerParams } from "survey-creator-core";
import * as React from "react";
import { ReactElementFactory } from "survey-react-ui";
import { ActionButton } from "../ActionButton";

export class QuestionBanner extends React.Component<QuestionBannerParams, any> {
  render(): React.JSX.Element {
    return (
      <div className="svc-carry-forward-panel-wrapper"><div className="svc-carry-forward-panel">
        {this.props.title ?
          <div className="svc-question-banner__text">
            <span className="svc-question-banner__title">{this.props.title}</span>
            <span>{this.props.text}</span>
          </div> : <span>{this.props.text}{" "}</span>}
        {this.props.buttonAction ?
          <div className="svc-carry-forward-panel__action">
            {ReactElementFactory.Instance.createElement("sv-action-bar-item", { item: this.props.buttonAction })}
          </div> : this.props.actionText ?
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

