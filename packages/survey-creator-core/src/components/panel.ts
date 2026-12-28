import { Action, ActionContainer, ComputedUpdater, IActionAppearance, property, SurveyElement } from "survey-core";
import { QuestionAdornerViewModel } from "./question";
import { notShortCircuitAnd } from "../utils/utils";

export class PanelAdornerViewModel extends QuestionAdornerViewModel {
  // No initializer: attachElement runs from the base constructor, before field initializers.
  private panelSelectionHandler: () => void;
  private panelSelectionSubscribed: boolean;
  protected attachElement(surveyElement: SurveyElement): void {
    super.attachElement(surveyElement);
    this.subscribePanelSelection();
  }
  protected detachElement(surveyElement: SurveyElement): void {
    this.unsubscribePanelSelection();
    super.detachElement(surveyElement);
  }
  // Add Question stays visible while this panel is selected, and while a question that belongs directly to it is selected.
  // A choice panel is not selectable, so that question is what opens its footer.
  protected isWysiwygFooterSelected(isSelected?: boolean): boolean {
    if (super.isWysiwygFooterSelected(isSelected)) return true;
    return this.isDirectQuestionSelected();
  }
  protected allowsWysiwygFooter(ownTarget: boolean): boolean {
    if (super.allowsWysiwygFooter(ownTarget)) return true;
    return this.isDirectQuestionSelected();
  }
  private isDirectQuestionSelected(): boolean {
    const selected = this.creator?.selectedElement;
    if (!selected || !(<any>selected).isQuestion) return false;
    return (<any>selected).parent === this.surveyElement;
  }
  private subscribePanelSelection(): void {
    if (this.panelSelectionSubscribed || !this.creator) return;
    if (!this.panelSelectionHandler) {
      this.panelSelectionHandler = () => this.syncWysiwygFooter();
    }
    this.creator.onElementSelected.add(this.panelSelectionHandler);
    this.panelSelectionSubscribed = true;
  }
  private unsubscribePanelSelection(): void {
    if (!this.panelSelectionSubscribed) return;
    this.creator?.onElementSelected.remove(this.panelSelectionHandler);
    this.panelSelectionSubscribed = false;
  }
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