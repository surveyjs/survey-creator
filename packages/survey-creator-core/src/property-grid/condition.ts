import { Base, ConditionsParser, JsonObjectProperty, Operand, Question, ExpressionErrorType } from "survey-core";
import {
  PropertyGridEditorCollection,
  IPropertyEditorSetup,
  PropertyGridEditor,
  PropertyGridEditorText
} from "./index";
import { ConditionEditor } from "./condition-survey";
import { ISurveyCreatorOptions } from "../creator-settings";
import { getLocString } from "../editorLocalization";
import { ExpressionToDisplayText } from "../expressionToDisplayText";
import { createExpressionAssistantTitleAction, getExpressionAssistantCreator } from "../expression-assistant/expression-assistant";
import { createFilterExpressionFeature } from "../expression-assistant/filter-expression-feature";
import { createFilterPresetDialogAction } from "./filter-preset-dialog";

export class PropertyGridEditorExpression extends PropertyGridEditor {
  public fit(prop: JsonObjectProperty): boolean {
    return prop.type == "expression";
  }
  public getJSON(
    obj: Base,
    prop: JsonObjectProperty,
    options: ISurveyCreatorOptions
  ): any {
    return {
      type: "comment",
      allowClear: false,
      rows: 2
    };
  }
  public validateValue(obj: Base, question: Question, prop: JsonObjectProperty, val: any, options: ISurveyCreatorOptions): string {

    if (!val || !options.expressionsValidateSyntax) return "";
    const result = obj.validateExpression(prop.name, val, {
      variables: options.expressionsValidateVariables,
      functions: options.expressionsValidateFunctions,
      semantics: options.expressionsValidateSemantics
    });

    if (result) {

      const errors = result.errors.reduce((acc, error) => {
        if (!acc[error.errorType]) { acc[error.errorType] = []; }
        acc[error.errorType].push(error);
        return acc;
      }, {});

      if (errors[ExpressionErrorType.SyntaxError]) {
        return getLocString("ed.expressionSyntaxError");
      }

      if (errors[ExpressionErrorType.SemanticError]) {
        return getLocString("ed.expressionSemanticsError");
      }

      if (errors[ExpressionErrorType.UnknownFunction]) {
        const functionNames = errors[ExpressionErrorType.UnknownFunction].map((e) => e.functionName).filter((e, i, a) => a.indexOf(e) === i);
        return getLocString("ed.expressionUnknownFunction" + (functionNames.length > 1 ? "s" : ""))["format"](functionNames.join(", "));
      }

      if (errors[ExpressionErrorType.UnknownVariable]) {
        const variableNames = errors[ExpressionErrorType.UnknownVariable].map((e) => e.variableName).filter((e, i, a) => a.indexOf(e) === i);
        return getLocString("ed.expressionUnknownVariable" + (variableNames.length > 1 ? "s" : ""))["format"](variableNames.join(", "));
      }
    }

    return "";
  }
  public onAfterSetValue(obj: Base, question: Question, prop: JsonObjectProperty, options: ISurveyCreatorOptions): void {
    question.textUpdateMode = question.isEmpty() ? "onBlur" : "onTyping";
    const error = this.validateValue(obj, question, prop, question.value, options);
    if (error) {
      question.addError(error);
    }
    this.updateTextUpdateMode(question);
  }
  public clearPropertyValue(obj: Base, prop: JsonObjectProperty, question: Question, options: ISurveyCreatorOptions): void {
    question.clearValue();
  }
  // The expression assistant's action, when the application handles creator.onAIExpressionRequest.
  // Added here rather than through onPropertyEditorUpdateTitleActions, which fires after it: that
  // event stays the host's way to hide or move the action.
  public onGetQuestionTitleActions(obj: Base, options: any, creatorOptions: ISurveyCreatorOptions): void {
    const action = createExpressionAssistantTitleAction(obj, options.question, (expression: string): string => {
      const survey = (<any>obj).getSurvey ? (<any>obj).getSurvey() : undefined;
      return !!survey ? new ExpressionToDisplayText(survey, getExpressionAssistantCreator(obj)).toDisplayText(expression) : expression;
    });
    if (!!action) options.actions.push(action);
  }
  public onCreated(obj: Base, question: Question, prop: JsonObjectProperty, options: ISurveyCreatorOptions): void {
    question.valueToDataCallback = (val: any): any => {
      return this.processExpression(val, true);
    };
    question.valueFromDataCallback = (val: any): any => {
      return this.processExpression(val, false);
    };
    question.registerFunctionOnPropertiesValueChanged(["errors"], () => {
      this.updateTextUpdateMode(question);
    });
  }
  private updateTextUpdateMode(question: Question) {
    question.textUpdateMode = question.errors.length > 0 ? "onTyping" : "onBlur";
  }
  private processExpression(val: string, valueToData: boolean): string {
    if (!val) return val;
    const operand = new ConditionsParser().parseExpression(val);
    if (!operand) return val;
    const list = new Array<Operand>();
    operand.addOperandsToList(list);
    const replacedText = new Array<any>();
    for (let i = 0; i < list.length; i++) {
      const op = list[i];
      if (op.getType() === "const") {
        const constVal = (<any>op).correctValue;
        if (typeof constVal === "string") {
          const newVal = valueToData ? this.valueToData(constVal) : this.valueFromData(constVal);
          if (newVal !== constVal) {
            replacedText.push({ oldText: constVal, newText: newVal });
          }
        }
      }
    }
    replacedText.forEach((item) => {
      val = val.replace(item.oldText, item.newText);
    });
    return val;
  }
  private valueToData(val: string): string {
    if (!val) return val;
    return val.replace(/\\n/g, "\n")
      .replace(/\\r/g, "\r")
      .replace(/\\t/g, "\t");
  }
  private valueFromData(val: string): string {
    if (!val) return val;
    return val.replace(/\n/g, "\\n")
      .replace(/\r/g, "\\r")
      .replace(/\t/g, "\\t");
  }
}
export class PropertyGridEditorCondition extends PropertyGridEditorExpression {
  public fit(prop: JsonObjectProperty): boolean {
    return prop.type == "condition";
  }
  public getJSON(
    obj: Base,
    prop: JsonObjectProperty,
    options: ISurveyCreatorOptions
  ): any {
    return {
      type: "comment",
      allowClear: false,
      rows: 2,
    };
  }
  public canClearPropertyValue(obj: Base, prop: JsonObjectProperty, question: Question, options: ISurveyCreatorOptions): boolean {
    return options.logicAllowTextEditExpressions !== false;
  }
  public onSetup(obj: Base, question: Question, prop: JsonObjectProperty, options: ISurveyCreatorOptions) {
    if (options.logicAllowTextEditExpressions === false) {
      question.forceIsInputReadOnly = true;
    }
  }
  public createPropertyEditorSetup(
    obj: Base,
    prop: JsonObjectProperty,
    question: Question,
    options: ISurveyCreatorOptions
  ): IPropertyEditorSetup {
    return new ConditionEditor((<any>obj).getSurvey(), obj, options, prop.name);
  }
}

// A Filter Control preset's expression (filterpreset.expression): a plain text box the author types
// the filter in, with two actions over it - survey-core's Edit Preset dialog, where the author picks the
// fields and their conditions instead (createFilterPresetDialogAction), and the expression assistant
// with the filter's own AI part, since its variables are the records' fields (createFilterExpressionFeature).
export class PropertyGridEditorFilterPresetExpression extends PropertyGridEditorText {
  public fit(prop: JsonObjectProperty): boolean {
    return prop.type === "text" && prop.name === "expression" && !!prop.classInfo && prop.classInfo.name === "filterpreset";
  }
  public onGetQuestionTitleActions(obj: Base, options: any, creatorOptions: ISurveyCreatorOptions): void {
    // obj is the grid's object (the control); the preset is the object of the matrix detail panel's question
    const item: any = options.question.obj;
    if (!item || !item.presetOwner) return;
    const dialogAction = createFilterPresetDialogAction(item, options.question, creatorOptions);
    if (!!dialogAction) options.actions.push(dialogAction);
    const action = createExpressionAssistantTitleAction(item, options.question, undefined, createFilterExpressionFeature(item.presetOwner));
    if (!!action) options.actions.push(action);
  }
}

PropertyGridEditorCollection.register(new PropertyGridEditorExpression());
PropertyGridEditorCollection.register(new PropertyGridEditorCondition());
PropertyGridEditorCollection.register(new PropertyGridEditorFilterPresetExpression());
