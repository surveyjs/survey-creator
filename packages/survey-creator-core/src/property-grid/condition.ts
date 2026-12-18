import { Base, ConditionsParser, JsonObjectProperty, Operand, Question } from "survey-core";
import {
  PropertyGridEditorCollection,
  IPropertyEditorSetup,
  PropertyGridEditor,
  PropertyGridEditorText
} from "./index";
import { ConditionEditor } from "./condition-survey";
import { ISurveyCreatorOptions } from "../creator-settings";
import { ExpressionToDisplayText } from "../expressionToDisplayText";
import { createExpressionAssistantTitleAction, getExpressionAssistantCreator } from "../expression-assistant/expression-assistant";
import { createFilterExpressionFeature } from "../expression-assistant/filter-expression-feature";
import { createFilterPresetDialogAction } from "./filter-preset-dialog";
import { validateExpressionText } from "../expression-editor/expression-validation";
import { QuestionExpressionEditModel } from "../custom-questions/question-expression-edit";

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
      type: "expressionedit",
      allowClear: false,
      rows: 2
    };
  }
  public validateValue(obj: Base, question: Question, prop: JsonObjectProperty, val: any, options: ISurveyCreatorOptions): string {
    const res = validateExpressionText(obj, prop.name, val, options);
    return !!res ? res.message : "";
  }
  public onAfterSetValue(obj: Base, question: Question, prop: JsonObjectProperty, options: ISurveyCreatorOptions): void {
    question.textUpdateMode = question.isEmpty() ? "onBlur" : "onTyping";
    const error = this.validateValue(obj, question, prop, question.value, options);
    // A detail panel's question holds its value when the panel is set up, and the matrix runs this again when it shows the panel.
    if (error && !question.errors.some(err => err.text === error)) {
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
    if (question instanceof QuestionExpressionEditModel) {
      question.setEditorOwner(obj, prop.name, prop.type === "condition", options);
    }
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
      type: "expressionedit",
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
