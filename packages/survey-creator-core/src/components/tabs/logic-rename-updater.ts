import { Base, Helpers as SurveyHelpers, ItemValue, MatrixDropdownColumn, Question, Serializer, SurveyModel } from "survey-core";
import { ISurveyCreatorOptions, settings } from "../../creator-settings";
import { ObjType, SurveyHelper } from "../../survey-helper";
import { SurveyLogic } from "./logic";

// What the updater needs from the creator. The creator builds it from closures, so its protected members stay
// protected and an override of them still takes effect. isObjQuestion is not here: the updater has its own copy
// of that serializer check.
export interface IRenameUpdaterOwner {
  readonly survey: SurveyModel;
  readonly creatorOptions: ISurveyCreatorOptions;
  getAllQuestions(): Array<Question>;
  isCreatingNewElement(): boolean;
  isProcessingUndoRedo(): boolean;
  runWithoutUndoRedo(func: () => void): void;
  createSurveyLogic(): SurveyLogic;
}

// Rewrites what still points to an old name after a name, a value name or a choice value changes, and what
// points to a deleted question.
export class RenameUpdater {
  constructor(private owner: IRenameUpdaterOwner) {}

  public onNameChanged(obj: Base, propertyName: string, oldValue: any): void {
    if (this.owner.isCreatingNewElement()) return;
    if (this.isObjQuestion(obj)) {
      if (propertyName === "name" && !obj["valueName"]) {
        this.updateLogicOnQuestionNameChanged(oldValue, obj["name"]);
      }
      if (propertyName === "valueName") {
        const oldName = !!oldValue ? oldValue : obj["name"];
        const newName = !!obj["valueName"] ? obj["valueName"] : obj["name"];
        this.updateLogicOnQuestionNameChanged(oldName, newName);
      }
      if (propertyName === "name" && obj.isDescendantOf("selectbase")) {
        this.updateChoicesFromQuestionOnColumnNameChanged(oldValue, obj["name"]);
      }
      // A question a Filter Control can filter (survey-core finds the source by the same duck typing)
      if (propertyName === "name" && typeof obj["setControlFilter"] === "function") {
        this.updateFilterTargetOnQuestionNameChanged(oldValue, obj["name"]);
      }
    }
    if (propertyName === "name" && obj.isDescendantOf("matrixdropdowncolumn")) {
      this.updateLogicOnColumnNameChanged(obj, oldValue, obj["name"]);
    }
    // A Filter Control's fields entry names a field of its target by its key (valueName || name), a nested one
    // by its path ({address.city}): a changed key keeps its entries, in the same undo step.
    if ((propertyName === "name" || propertyName === "valueName") && (obj.isDescendantOf("matrixdropdowncolumn") || this.isObjQuestion(obj))) {
      this.updateFilterFieldsOnKeyChanged(obj, propertyName, oldValue);
    }
    // A Filter Control's fields entries are of its target question: a new one gets the entries of its visible
    // fields, in the same undo step - not a rename of the target (updateFilterTargetOnQuestionNameChanged), not
    // undo or redo, which bring the entries back with the step. Fields left out are written first, as the old
    // target's visible fields, outside the undo history: undo brings back that list (survey-library spec G).
    if (propertyName === "targetQuestion" && obj.isDescendantOf("filter") && oldValue !== obj["targetQuestion"] &&
      !this.isRenamingFilterTarget && !this.owner.isProcessingUndoRedo()) {
      this.replaceFilterFields(obj, oldValue);
    }
    // A Filter Control's defaultPreset names a preset: a renamed default preset stays the default one,
    // in the same undo step as the rename.
    if (propertyName === "name" && obj.getType() === "filterpreset") {
      const owner = obj["presetOwner"];
      if (!!oldValue && !!owner && owner["defaultPreset"] === oldValue) {
        owner["defaultPreset"] = obj["name"];
      }
    }
  }
  public onPropertyChanged(obj: Base, propertyName: string, newValue: any, oldValue: any): void {
    this.clearSurveyLogicForUpdate(obj, propertyName, newValue);
    this.updateSurveyLogicValues(obj, propertyName, oldValue);
  }
  public onRemoved(obj: any): void {
    if (!settings.logic.updateExpressionsOnDeleting.question) return;
    var objType = SurveyHelper.getObjectType(obj);
    var questions;
    if (objType == ObjType.Question) {
      questions = [obj];
    } else {
      var questions = obj.questions;
    }
    if (!questions) return;
    var logic = new SurveyLogic(<any>this.owner.survey, <any>this.owner.creatorOptions);
    for (var i = 0; i < questions.length; i++) {
      logic.removeQuestion(questions[i].getValueName());
    }
  }
  public clearLogic(): void {
    this.surveyLogicForUpdate = undefined;
  }
  private surveyLogicForUpdate: SurveyLogic;
  private surveyLogicRenaming: boolean;
  private getSurveyLogicForUpdate(): SurveyLogic {
    if (!!this.surveyLogicForUpdate && this.surveyLogicForUpdate.survey !== this.owner.survey) {
      this.surveyLogicForUpdate = undefined;
    }
    if (!this.surveyLogicForUpdate) {
      this.surveyLogicForUpdate = this.owner.createSurveyLogic();
    }
    return this.surveyLogicForUpdate;
  }
  private clearSurveyLogicForUpdate(obj: Base, propertyName: string, value: any): void {
    if (this.surveyLogicRenaming || !this.surveyLogicForUpdate || !obj || !propertyName) return;
    if (this.needClearSurveyLogicForUpdate(obj, propertyName, value)) {
      this.surveyLogicForUpdate = undefined;
    }
  }
  private needClearSurveyLogicForUpdate(obj: Base, propertyName: string, value: any): boolean {
    if (Array.isArray(value)) {
      return true;
    }
    const prop = Serializer.findProperty(obj.getType(), propertyName);
    return !!prop && ["expression", "condition", "questionvalue", "question"].indexOf(prop.type) > -1;
  }
  private updateSurveyLogicValues(obj: Base, propertyName: string, oldValue: any): void {
    if (!obj || !propertyName || SurveyHelpers.isValueEmpty(oldValue)) return;
    if (propertyName === "value" && obj.isDescendantOf("itemvalue")) {
      this.updateSurveyLogicItemValue(<ItemValue>obj, oldValue);
    }
  }
  private updateSurveyLogicItemValue(item: ItemValue, oldValue: any): void {
    if (!item.locOwner || !settings.logic.updateExpressionsOnChanging.choiceValue) return;
    if (["choices", "rateValues", "columns", "rows"].indexOf(item.ownerPropertyName) < 0) return;
    this.surveyLogicRenaming = true;
    const logicUpdater = this.getSurveyLogicForUpdate();
    if (item.ownerPropertyName === "rows") {
      logicUpdater.renameRowValue(item, oldValue);
    } else {
      logicUpdater.renameItemValue(item, oldValue);
    }
    this.surveyLogicRenaming = false;
  }
  private updateLogicOnQuestionNameChanged(oldName: string, newName: string) {
    if (oldName === newName || !settings.logic.updateExpressionsOnChanging.questionName) return;
    this.surveyLogicRenaming = true;
    this.getSurveyLogicForUpdate().renameQuestion(oldName, newName);
    this.surveyLogicRenaming = false;
  }
  private updateLogicOnColumnNameChanged(column: Base, oldName: string, newName: string) {
    if (!oldName || oldName === newName || !settings.logic.updateExpressionsOnChanging.columnName) return;
    this.surveyLogicRenaming = true;
    this.getSurveyLogicForUpdate().renameColumn(<MatrixDropdownColumn>column, oldName);
    this.surveyLogicRenaming = false;
  }
  private updateChoicesFromQuestionOnColumnNameChanged(oldName: string, newName: string) {
    const questions = this.owner.getAllQuestions();
    questions.forEach(q => {
      if (q.choicesFromQuestion === oldName) {
        q.choicesFromQuestion = newName;
      }
    });
  }
  private isRenamingFilterTarget: boolean = false;
  private updateFilterTargetOnQuestionNameChanged(oldName: string, newName: string) {
    if (!oldName || oldName === newName) return;
    this.isRenamingFilterTarget = true;
    try {
      this.owner.getAllQuestions().forEach(q => {
        if (q.isDescendantOf("filter") && q["targetQuestion"] === oldName) {
          q["targetQuestion"] = newName;
        }
      });
    } finally {
      this.isRenamingFilterTarget = false;
    }
  }
  private replaceFilterFields(filter: any, oldTarget: string): void {
    if (!filter.isFieldsDefined && !!oldTarget) {
      this.owner.runWithoutUndoRedo(() => { filter.fields = this.getFilterFieldEntries(filter, oldTarget); });
    }
    filter.fields = !!filter.targetQuestion ? this.getFilterFieldEntries(filter, filter.targetQuestion) : [];
  }
  // An entry per visible field of the target, named by its valueName: definitions the setter makes entries of.
  private getFilterFieldEntries(filter: any, target: string): Array<any> {
    return filter.getTargetFilterFields(target, true).map((field: any): any => ({ name: field.valueName }));
  }
  private updateFilterFieldsOnKeyChanged(obj: Base, propertyName: string, oldValue: any): void {
    const valueName = obj["valueName"];
    if (propertyName === "name" && !!valueName) return;
    const name = obj["name"];
    const oldKey = propertyName === "name" ? oldValue : (oldValue || name);
    const newKey = propertyName === "name" ? name : (valueName || name);
    if (!oldKey || !newKey || oldKey === newKey) return;
    const question = obj.isDescendantOf("matrixdropdowncolumn") ? obj["templateQuestion"] : obj;
    this.owner.getAllQuestions().forEach((filter: any) => {
      if (!filter.isDescendantOf("filter") || !filter.isFieldsDefined) return;
      const owns = filter.getTargetFilterFields().some((field: any): boolean => this.isFilterFieldOf(field.templateQuestion, question));
      if (!owns) return;
      filter.fields.forEach((entry: any) => {
        if (entry.name === oldKey) {
          entry.name = newKey;
        } else if (!!entry.name && entry.name.indexOf(oldKey + ".") === 0) {
          entry.name = newKey + entry.name.substring(oldKey.length);
        }
      });
    });
  }
  // Whether a field of a target is the question renamed or lies in it (an item of a renamed Multiple Textboxes).
  private isFilterFieldOf(fieldQuestion: any, question: any): boolean {
    let q = fieldQuestion;
    while(!!q) {
      if (q === question) return true;
      q = q.parentQuestion;
    }
    return false;
  }
  // The creator's isObjQuestion: a serializer check, not the question's own isDescendantOf.
  private isObjQuestion(obj: Base): boolean {
    var classInfo = Serializer.findClass(obj.getType());
    while(!!classInfo && !!classInfo.parentName) {
      if (classInfo.name === "question") return true;
      classInfo = Serializer.findClass(classInfo.parentName);
    }
    return !!classInfo && classInfo.name === "question";
  }
}
