import { ILocalizableString, SurveyModel } from "survey-core";

// A translation surface: a pane survey of the side-by-side form view. The string editor reads it:
// a choice edit there is always a locale-text edit, never a choice-value one (whatever
// creator.inplaceEditChoiceValues says), and the target pane renders an untranslated string muted.
export interface ITranslationSurface {
  // Whether the string has no text in the language being translated into (the pane shows the source
  // text in its place). The target pane only: the source pane has no untranslated strings.
  isUntranslatedString?: (locStr: ILocalizableString) => boolean;
}

const surfaces = new WeakMap<SurveyModel, ITranslationSurface>();

export function setTranslationSurface(survey: SurveyModel, surface: ITranslationSurface): void {
  surfaces.set(survey, surface);
}
export function removeTranslationSurface(survey: SurveyModel): void {
  surfaces.delete(survey);
}
// The surface of the survey, undefined for any other survey (the designer's, the preview's).
export function getTranslationSurface(survey: SurveyModel): ITranslationSurface {
  return !!survey ? surfaces.get(survey) : undefined;
}
