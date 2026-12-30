import { Action, ActionContainer, ComputedUpdater, IActionAppearance, property, SurveyElement } from "survey-core";
import { QuestionAdornerViewModel } from "./question";
import { notShortCircuitAnd } from "../utils/utils";

export class PanelAdornerViewModel extends QuestionAdornerViewModel {
  protected createAddQuestionActions(): Array<Action> {
    this.questionTypeSelectorModel.css = "svc-panel__question-type-selector";
    this.questionTypeSelectorModel.visible = new ComputedUpdater(() => notShortCircuitAnd(!this.isEmptyElement, !this.isCompact)) as unknown as boolean;
    return [
      new Action({
        id: "add",
        iconName: new ComputedUpdater(() => this.isCompact ? "icon-add_24x24" : "") as unknown as string,
        showTitle: new ComputedUpdater(() => !this.isCompact) as unknown as boolean,
        title: this.creator.getLocString("ed.addNewQuestion"),
        // In an empty panel the button is the main call to action (secondary); once the panel has
        // questions, it is tertiary, as the other actions of the container
        appearance: new ComputedUpdater(() => ({ mode: this.isEmptyElement ? "secondary" : "tertiary" })) as unknown as Partial<IActionAppearance>,
        action: () => {
          this.addNewQuestion();
        }
      }),
      this.questionTypeSelectorModel
    ];
  }
  protected createAddQuestionActionContainer(): ActionContainer {
    const container = new ActionContainer();
    container.elementIdOwner = this.creator.getElementIdOwner();
    container.setActionsAppearance({ style: "brand", mode: "tertiary", size: "small" });
    container.setItems(this.createAddQuestionActions());
    container.containerCss = "svc-panel__add-new-question-container";
    container.flushUpdates();
    return container;
  }

  private addQuestionActionsContainerValue?: ActionContainer;
  public get addQuestionActionsContainer(): ActionContainer {
    if (!this.addQuestionActionsContainerValue) {
      this.addQuestionActionsContainerValue = this.createAddQuestionActionContainer();
    }
    return this.addQuestionActionsContainerValue;
  }
  @property() private isCompact: boolean = false;
  private resizeObserver: ResizeObserver;
  protected onRootElementChanged(): void {
    if (!!this.rootElement) {
      const htmlElement = this.rootElement.querySelector(".svc-question__content") as HTMLElement || this.rootElement;
      if (!htmlElement) return;
      const resizer = this.resizeObserver = new ResizeObserver((entries) => {
        const entry = entries[0];
        if (entry.contentBoxSize[0].inlineSize <= 176) {
          this.isCompact = true;
        } else {
          this.isCompact = false;
        }
      }
      );
      resizer.observe(htmlElement);
    } else {
      this.resizeObserver?.disconnect();
      this.resizeObserver = undefined;
    }
  }
}