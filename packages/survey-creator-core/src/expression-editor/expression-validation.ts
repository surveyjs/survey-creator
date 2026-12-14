import { Base, ExpressionErrorType, ExpressionRunner, IExpressionValidationOptions, Serializer } from "survey-core";
import { ISurveyCreatorOptions } from "../creator-settings";
import { getLocString } from "../editorLocalization";

export interface IExpressionValidationSummary {
  // the error category reported: the first one found of syntax, semantics, unknown functions, unknown variables
  errorType: ExpressionErrorType;
  // the unknown function or variable names, without duplicates
  names: Array<string>;
  message: string;
}

// The check behind the property grid's expression editors (PropertyGridEditorExpression.validateValue)
// and the expression editor's problems. Returns undefined when the text has no error or the
// expressionsValidateSyntax option is off.
// isCondition: the text is a condition though obj has no condition property of that name (a Logic tab
// rule checked against the survey), so it gets the checks of a condition too
export function validateExpressionText(obj: Base, propertyName: string, text: string, options: ISurveyCreatorOptions, isCondition?: boolean): IExpressionValidationSummary {
  if (!text || !obj || !options || !options.expressionsValidateSyntax) return undefined;
  const validationOptions: IExpressionValidationOptions = {
    variables: options.expressionsValidateVariables,
    functions: options.expressionsValidateFunctions,
    semantics: options.expressionsValidateSemantics
  };
  const prop = !!propertyName ? Serializer.findProperty(obj.getType(), propertyName) : undefined;
  const result = isCondition && (!prop || prop.type !== "condition")
    ? { errors: new ExpressionRunner(text).validate(obj.getValueGetterContext(), validationOptions, true) }
    : obj.validateExpression(propertyName, text, validationOptions);
  if (!result || result.errors.length === 0) return undefined;
  const errors = result.errors.reduce((acc, error) => {
    if (!acc[error.errorType]) { acc[error.errorType] = []; }
    acc[error.errorType].push(error);
    return acc;
  }, {});
  if (errors[ExpressionErrorType.SyntaxError]) {
    return { errorType: ExpressionErrorType.SyntaxError, names: [], message: getLocString("ed.expressionSyntaxError") };
  }
  if (errors[ExpressionErrorType.SemanticError]) {
    return { errorType: ExpressionErrorType.SemanticError, names: [], message: getLocString("ed.expressionSemanticsError") };
  }
  if (errors[ExpressionErrorType.UnknownFunction]) {
    const names = getUniqueNames(errors[ExpressionErrorType.UnknownFunction].map((e) => e.functionName));
    return {
      errorType: ExpressionErrorType.UnknownFunction, names: names,
      message: getLocString("ed.expressionUnknownFunction" + (names.length > 1 ? "s" : ""))["format"](names.join(", "))
    };
  }
  if (errors[ExpressionErrorType.UnknownVariable]) {
    const names = getUniqueNames(errors[ExpressionErrorType.UnknownVariable].map((e) => e.variableName));
    return {
      errorType: ExpressionErrorType.UnknownVariable, names: names,
      message: getLocString("ed.expressionUnknownVariable" + (names.length > 1 ? "s" : ""))["format"](names.join(", "))
    };
  }
  return undefined;
}

function getUniqueNames(names: Array<string>): Array<string> {
  return names.filter((e, i, a) => a.indexOf(e) === i);
}
