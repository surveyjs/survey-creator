import { SurveyElement, SurveyTemplateRendererTemplateData } from "survey-core";
import { SurveyCreatorModel } from "../creator-base";
import { QuestionAdornerViewModel } from "./question";
import { QuestionDropdownAdornerViewModel } from "./question-dropdown";
import { QuestionRatingQuestionAdornerViewModel } from "./question-rating-question";
import { QuestionSelectAdornerViewModel } from "./question-select";

export function createQuestionAdorner(
  creator: SurveyCreatorModel,
  surveyElement: SurveyElement,
  templateData: SurveyTemplateRendererTemplateData
): QuestionAdornerViewModel {
  if (!surveyElement) {
    return new QuestionAdornerViewModel(creator, surveyElement, templateData);
  }
  if (surveyElement.isDescendantOf("rating")) {
    return new QuestionRatingQuestionAdornerViewModel(creator, surveyElement, templateData);
  }
  if (surveyElement.isDescendantOf("dropdown") || surveyElement.isDescendantOf("tagbox")) {
    return new QuestionDropdownAdornerViewModel(creator, surveyElement, templateData);
  }
  if (surveyElement.isQuestion && !!(<any>surveyElement)["setCanShowOptionItemCallback"]) {
    return new QuestionSelectAdornerViewModel(creator, surveyElement, templateData);
  }
  return new QuestionAdornerViewModel(creator, surveyElement, templateData);
}
