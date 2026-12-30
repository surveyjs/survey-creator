import { Base, JsonObjectProperty, Question } from "survey-core";
import { PropertyGridEditorCollection, PropertyGridEditorString } from "./index";
import { ISurveyCreatorOptions } from "../creator-settings";

const pickerTypeHandlerKey = "datetimepickerRangeText";

export class PropertyGridEditorDateTimePickerRangeText extends PropertyGridEditorString {
  public fit(prop: JsonObjectProperty): boolean {
    return prop.classInfo?.name === "datetimepicker" && prop.name === "rangeErrorText";
  }
  public isDefault(): boolean {
    return false;
  }
  public onCreated(obj: Base, question: Question, prop: JsonObjectProperty, options: ISurveyCreatorOptions): void {
    super.onCreated(obj, question, prop, options);
    // The default range error changes with the picker type without a change to the stored text.
    obj.registerFunctionOnPropertyValueChanged("pickerType", () => {
      question.updateValueFromSurvey(prop.getPropertyValue(obj));
    }, this.getHandlerKey(question));
  }
  public onDisposing(obj: Base, question: Question, prop: JsonObjectProperty): void {
    obj.unRegisterFunctionOnPropertyValueChanged("pickerType", this.getHandlerKey(question));
  }
  private getHandlerKey(question: Question): string {
    return pickerTypeHandlerKey + question.uniqueId;
  }
}

PropertyGridEditorCollection.register(new PropertyGridEditorDateTimePickerRangeText());
