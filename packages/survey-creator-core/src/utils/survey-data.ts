import { Helpers, SurveyModel } from "survey-core";

// The answers an expression's result is computed with: the data and the variables of a survey, its
// calculated values among the variables. The test tab keeps them from its last run; the expression
// editor reads them.
export interface IExpressionResultData {
  data: { [name: string]: any };
  variables: { [name: string]: any };
}

export function getExpressionResultData(survey: SurveyModel): IExpressionResultData {
  const variables: { [name: string]: any } = {};
  survey.getVariableNames().forEach(name => variables[name] = Helpers.getUnbindValue(survey.getVariable(name)));
  return { data: Helpers.getUnbindValue(survey.data), variables: variables };
}
