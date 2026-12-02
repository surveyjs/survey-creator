import {
  ActionContainer,
  SurveyElement,
  SurveyTemplateRendererTemplateData
} from "survey-core";
import { SurveyCreatorModel } from "../creator-base";
import { QuestionAdornerViewModel } from "./question";
import { QuestionRatingAdornerViewModel } from "./question-rating";

// Question chrome for rating in WYSIWYG. Distinct from QuestionRatingAdornerViewModel,
// which is the rate +/- helper used both on the scale and in this footer.
export class QuestionRatingQuestionAdornerViewModel extends QuestionAdornerViewModel {
  // Rating +/- stay on the scale outside WYSIWYG. In WYSIWYG they are the question footer.
  private ratingFooterAdornerValue: QuestionRatingAdornerViewModel;

  constructor(
    creator: SurveyCreatorModel,
    surveyElement: SurveyElement,
    templateData: SurveyTemplateRendererTemplateData
  ) {
    super(creator, surveyElement, templateData);
  }

  public get ratingFooterActionContainer(): ActionContainer {
    if (!this.ratingFooterAdornerValue || this.ratingFooterAdornerValue.isDisposed) {
      this.ratingFooterAdornerValue = new QuestionRatingAdornerViewModel(this.creator, this.surveyElement, null);
      this.ratingFooterAdornerValue.rateActionsContainer.containerCss = "svc-question__rating-actions";
    }
    return this.ratingFooterAdornerValue.rateActionsContainer;
  }
  public get hasRatingFooterActions(): boolean {
    return !!this.ratingFooterActionContainer?.hasVisibleActions;
  }
  protected disposeRatingFooterAdorner(): void {
    const adorner = this.ratingFooterAdornerValue;
    this.ratingFooterAdornerValue = undefined;
    if (adorner && !adorner.isDisposed) adorner.dispose();
  }
}
