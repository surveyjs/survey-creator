import { AdaptiveActionContainer, Base, QuestionHtmlModel, property } from "survey-core";

export const translationHtmlComponentName = "svc-translation-html-question";

// Implemented by TranslationSideBySide.
export interface ITranslationHtmlOwner {
  isHtmlQuestionEditable(question: QuestionHtmlModel): boolean;
}

// The model behind an html question of the target pane. The question has no title row, so its
// translate action is rendered next to the content. The content is the string editor, or the
// rendered html, read-only, when it cannot be edited in place (see isHtmlQuestionEditable).
export class TranslationHtmlViewModel extends Base {
  @property({ defaultValue: false }) isEditable: boolean;
  // An html question without a text in any locale has nothing to translate.
  @property({ defaultValue: false }) showActions: boolean;
  private questionValue: QuestionHtmlModel;
  private owner: ITranslationHtmlOwner;
  private updateState = (): void => {
    const locHtml = this.question.locHtml;
    this.showActions = !locHtml.isEmpty;
    this.isEditable = this.showActions && !!this.owner && this.owner.isHtmlQuestionEditable(this.question);
  };
  constructor(question: QuestionHtmlModel, owner: ITranslationHtmlOwner) {
    super();
    this.attachToUI(question, owner);
  }
  public get question(): QuestionHtmlModel {
    return this.questionValue;
  }
  public get actions(): AdaptiveActionContainer {
    return this.question.getTitleToolbar();
  }
  public attachToUI(question: QuestionHtmlModel, owner: ITranslationHtmlOwner): void {
    this.detachFromUI();
    this.questionValue = question;
    this.owner = owner;
    question.locHtml.onStringChanged.add(this.updateState);
    this.updateState();
  }
  public detachFromUI(): void {
    if (!!this.questionValue) {
      this.questionValue.locHtml.onStringChanged.remove(this.updateState);
    }
  }
  public dispose(): void {
    this.detachFromUI();
    super.dispose();
  }
}
