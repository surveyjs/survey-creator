import { Base, Serializer, SurveyModel } from "survey-core";
import { CreatorTester } from "../creator-tester";
import { EmptySurveyCreatorOptions, ISurveyCreatorOptions } from "../../src/creator-settings";
import { ExpressionEditorModel } from "../../src/expression-editor/expression-editor";
import { IExpressionEditorOwner } from "../../src/expression-editor/expression-editor-types";
import { QuestionExpressionEditModel } from "../../src/custom-questions/question-expression-edit";

export function createCreator(json: any, validateVariables: boolean = false): CreatorTester {
  const creator = new CreatorTester();
  if (validateVariables) creator.expressionsValidateVariables = true;
  creator.JSON = json;
  return creator;
}

// The property grid's rule (PropertyGridEditorExpression.onCreated): the property's type is "condition".
// getPropertiesByObj, as the grid does: a column's cell type properties (choicesVisibleIf) are dynamic.
function isConditionProperty(obj: any, propertyName: string): boolean {
  if (!obj) return false;
  const prop = Serializer.getPropertiesByObj(obj).filter(p => p.name === propertyName)[0];
  return !!prop && prop.type === "condition";
}

export function createOwner(survey: SurveyModel, obj: any, propertyName: string, options?: ISurveyCreatorOptions): IExpressionEditorOwner {
  return { survey: survey, obj: obj, propertyName: propertyName, isCondition: isConditionProperty(obj, propertyName),
    options: options || new EmptySurveyCreatorOptions() };
}

// obj: the edited object, or the name of a question in the creator's survey
export function createEditor(creator: CreatorTester, obj: Base | string, propertyName: string): ExpressionEditorModel {
  const target = typeof obj === "string" ? creator.survey.getQuestionByName(obj) : obj;
  if (!target) throw new Error("No question named " + obj);
  return new ExpressionEditorModel(createOwner(creator.survey, target, propertyName, creator));
}

// what the renderer passes to the question on input; the caret is at the end unless given
export function input(question: QuestionExpressionEditModel, text: string, caret?: number): void {
  const pos = caret === undefined ? text.length : caret;
  question.onInput({ target: { value: text, selectionStart: pos, selectionEnd: pos } });
}
