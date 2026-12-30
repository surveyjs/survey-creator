import { Base, JsonObjectProperty, Question, QuestionSelectBase } from "survey-core";
import { editorLocalization } from "../editorLocalization";
import { PropertyGridEditorCollection, PropertyGridEditorDropdown } from "./index";

class PropertyGridEditorDateTimePickerFirstDayOfWeek extends PropertyGridEditorDropdown {
  public fit(prop: JsonObjectProperty): boolean {
    return prop.name === "firstDayOfWeek" && prop.classInfo?.name === "datetimepicker";
  }

  protected setChoices(obj: Base, question: Question, prop: JsonObjectProperty): void {
    super.setChoices(obj, question, prop);
    const format = this.createWeekdayFormatter();
    (<QuestionSelectBase>question).choices.forEach(choice => {
      // January 1, 2023 was a Sunday, which corresponds to a choice value of 0.
      choice.text = format.format(new Date(Date.UTC(2023, 0, 1 + Number(choice.value))));
    });
  }

  private createWeekdayFormatter(): Intl.DateTimeFormat {
    const options: Intl.DateTimeFormatOptions = { weekday: "long", timeZone: "UTC" };
    try {
      return new Intl.DateTimeFormat([editorLocalization.locale, "en"], options);
    } catch{
      // Custom editor locale names need not be valid Intl locale identifiers.
      return new Intl.DateTimeFormat("en", options);
    }
  }
}

PropertyGridEditorCollection.register(new PropertyGridEditorDateTimePickerFirstDayOfWeek());
