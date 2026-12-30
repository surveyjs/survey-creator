import { Base, JsonObjectProperty, Question } from "survey-core";
import { PropertyGridEditorCollection, PropertyGridEditorString } from "./index";
import { ISurveyCreatorOptions } from "../creator-settings";
import { editorLocalization } from "../editorLocalization";

const pickerTypeHandlerKey = "datetimepickerRangeText";
const timeTitles: { [propName: string]: string } = {
  rangeStartLabel: "startTimeLabel",
  rangeEndLabel: "endTimeLabel",
  rangeStartPlaceholder: "startTimePlaceholder",
  rangeEndPlaceholder: "endTimePlaceholder"
};

// The texts of the start and end fields. Their titles say "date", and "time" while the picker selects only a time.
export class PropertyGridEditorDateTimePickerRangeText extends PropertyGridEditorString {
  public fit(prop: JsonObjectProperty): boolean {
    return prop.classInfo?.name === "datetimepicker" && !!timeTitles[prop.name];
  }
  public isDefault(): boolean {
    return false;
  }
  public onCreated(obj: Base, question: Question, prop: JsonObjectProperty, options: ISurveyCreatorOptions): void {
    super.onCreated(obj, question, prop, options);
    if (!!prop.displayName) return;
    const dateTitle = question.title;
    const update = (): void => {
      question.title = obj["pickerType"] === "time"
        ? editorLocalization.getPropertyNameInEditor("datetimepicker", timeTitles[prop.name])
        : dateTitle;
    };
    update();
    obj.registerFunctionOnPropertyValueChanged("pickerType", update, this.getHandlerKey(question));
  }
  public onDisposing(obj: Base, question: Question, prop: JsonObjectProperty): void {
    obj.unRegisterFunctionOnPropertyValueChanged("pickerType", this.getHandlerKey(question));
  }
  private getHandlerKey(question: Question): string {
    return pickerTypeHandlerKey + question.uniqueId;
  }
}

PropertyGridEditorCollection.register(new PropertyGridEditorDateTimePickerRangeText());
