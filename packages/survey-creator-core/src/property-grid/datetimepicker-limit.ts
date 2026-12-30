import { Base, JsonObjectProperty, Question } from "survey-core";
import { PropertyGridEditor, PropertyGridEditorCollection } from "./index";
import { ISurveyCreatorOptions } from "../creator-settings";

const limitHandlerKey = "datetimepickerLimit";
// The min and max editors are the same picker as the question being edited.
export const datetimePickerLimitCopiedSettings = ["pickerType", "timeView", "datePattern", "timePattern", "timeStep", "firstDayOfWeek"];
const watchedProperties = datetimePickerLimitCopiedSettings.concat(["min", "max"]);

// min and max are picked with a datetimepicker that uses the edited question's picker settings.
// The min editor stops at the current max, the max editor starts at the current min.
export class PropertyGridEditorDateTimePickerLimit extends PropertyGridEditor {
  public fit(prop: JsonObjectProperty): boolean {
    return prop.classInfo?.name === "datetimepicker" && (prop.name === "min" || prop.name === "max");
  }
  public getJSON(obj: Base, prop: JsonObjectProperty, options: ISurveyCreatorOptions): any {
    const json: any = { type: "datetimepicker", allowClear: false };
    this.applyLimits(obj, json, prop.name);
    return json;
  }
  public onCreated(obj: Base, question: Question, prop: JsonObjectProperty, options: ISurveyCreatorOptions): void {
    const key = this.getHandlerKey(question);
    const update = (): void => {
      this.applyLimits(obj, question, prop.name);
    };
    update();
    watchedProperties.forEach(name => {
      obj.registerFunctionOnPropertyValueChanged(name, update, key);
    });
  }
  public onDisposing(obj: Base, question: Question, prop: JsonObjectProperty): void {
    const key = this.getHandlerKey(question);
    watchedProperties.forEach(name => {
      obj.unRegisterFunctionOnPropertyValueChanged(name, key);
    });
  }
  private getHandlerKey(question: Question): string {
    return limitHandlerKey + question.uniqueId;
  }
  private applyLimits(obj: Base, target: any, propName: string): void {
    datetimePickerLimitCopiedSettings.forEach(name => {
      target[name] = obj[name];
    });
    if (propName === "min") {
      target.max = obj["max"];
    }
    if (propName === "max") {
      target.min = obj["min"];
    }
  }
}

PropertyGridEditorCollection.register(new PropertyGridEditorDateTimePickerLimit());
