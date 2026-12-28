import {
  CalculatedValue, ExpressionValidator, HtmlConditionItem, QuestionCheckboxBase, QuestionDropdownModel, QuestionMatrixDropdownModel, QuestionMatrixDynamicModel,
  QuestionMatrixModel, QuestionMultipleTextModel, QuestionRatingModel, QuestionTextModel, QuestionBooleanModel, Serializer, SurveyModel,
  SurveyTriggerRunExpression, UrlConditionItem, settings as surveySettings,
  ItemValue,
  QuestionCheckboxModel,
  QuestionImagePickerModel,
  QuestionSliderModel,
  ActionContainer,
  QuestionRadiogroupModel,
  QuestionPanelDynamicModel
} from "survey-core";
import { PropertyGridModelTester } from "./property-grid.base";
import { PropertyGridEditorMatrixMutlipleTextItems } from "../../src/property-grid/matrices";
import { EmptySurveyCreatorOptions, settings as settingsCreator } from "../../src/creator-settings";
import { SurveyTriggerComplete } from "survey-core";
import { CreatorBase } from "../../src/creator-base";
import { FastEntryEditor } from "../../src/property-grid/fast-entry";
import { min } from "lodash";
export * from "../../src/property-grid/matrices";
export * from "../../src/property-grid/bindings";
export * from "../../src/property-grid/condition";
export * from "../../src/property-grid/restfull";
export * from "../../src/property-grid/theme-settings";

test("Validators property editor, v2", () => {
  var question = new QuestionTextModel("q1");
  question.inputType = "number";
  question.validators.push(new ExpressionValidator());
  var propertyGrid = new PropertyGridModelTester(question);
  var validatorsQuestion = <QuestionMatrixDynamicModel>(
    propertyGrid.survey.getQuestionByName("validators")
  );
  expect(validatorsQuestion).toBeTruthy(); //visibleIf is here
  expect(validatorsQuestion.columns).toHaveLength(1);
  expect(validatorsQuestion.visibleRows).toHaveLength(1);
  var validatorTypeQuestion = <QuestionDropdownModel>(
    validatorsQuestion.visibleRows[0].cells[0].question
  );
  expect(validatorTypeQuestion.getType()).toEqual("dropdown");
  expect(validatorTypeQuestion.allowClear).toBeFalsy();
  expect(validatorTypeQuestion.value).toEqual("expressionvalidator");
  var validatorCount = question.getSupportedValidators().length;
  expect(validatorTypeQuestion.choices).toHaveLength(validatorCount);
  validatorsQuestion.addRow();
  expect(question.validators).toHaveLength(2);
  expect(question.validators[1].getType()).toEqual("expressionvalidator");

  validatorTypeQuestion.value = "numericvalidator";
  expect(question.validators[0].getType()).toEqual("numericvalidator");
  expect(question.validators[1].getType()).toEqual("expressionvalidator");
  expect(validatorsQuestion.visibleRows[0].cells[0].value).toEqual(
    "numericvalidator"
  );
  expect(validatorsQuestion.visibleRows[1].cells[0].value).toEqual(
    "expressionvalidator"
  );
  validatorsQuestion.visibleRows[1].showDetailPanel();
  validatorsQuestion.visibleRows[1].detailPanel.getQuestionByName(
    "text"
  ).value = "validator2 text";
  expect(question.validators[1].text).toEqual("validator2 text");
  validatorTypeQuestion = <QuestionDropdownModel>(
    validatorsQuestion.visibleRows[1].cells[0].question
  );
  validatorTypeQuestion.value = "numericvalidator";
  expect(
    validatorsQuestion.visibleRows[1].detailPanel.getQuestionByName("text")
      .value
  ).toEqual("validator2 text");
  expect(
    validatorsQuestion.visibleRows[1].detailPanel.getQuestionByName("minValue")
  ).toBeTruthy();
  expect(question.validators[0].getType()).toEqual("numericvalidator");
  expect(question.validators[1].getType()).toEqual("numericvalidator");
});
test("Validators property editor for column", () => {
  var matrix = new QuestionMatrixDynamicModel("q1");
  var column = matrix.addColumn("col1");
  column.cellType = "text";
  (<any>column).inputType = "number";
  column.validators.push(new ExpressionValidator());
  var propertyGrid = new PropertyGridModelTester(column);
  var validatorsQuestion = <QuestionMatrixDynamicModel>(
    propertyGrid.survey.getQuestionByName("validators")
  );
  expect(validatorsQuestion).toBeTruthy(); //visibleIf is here
  expect(validatorsQuestion.columns).toHaveLength(1);
  expect(validatorsQuestion.visibleRows).toHaveLength(1);
  var validatorTypeQuestion = <QuestionDropdownModel>(
    validatorsQuestion.visibleRows[0].cells[0].question
  );
  expect(validatorTypeQuestion.getType()).toEqual("dropdown");
  expect(validatorTypeQuestion.allowClear).toBeFalsy();
  expect(validatorTypeQuestion.value).toEqual("expressionvalidator");
  var validatorCount = column.templateQuestion.getSupportedValidators().length;
  expect(validatorTypeQuestion.choices).toHaveLength(validatorCount);
  validatorsQuestion.addRow();
  expect(column.validators).toHaveLength(2);
  expect(column.validators[1].getType()).toEqual("expressionvalidator");

  validatorTypeQuestion.value = "numericvalidator";
  expect(column.validators[0].getType()).toEqual("numericvalidator");
  expect(column.validators[1].getType()).toEqual("expressionvalidator");
  expect(validatorsQuestion.visibleRows[0].cells[0].value).toEqual(
    "numericvalidator"
  );
  expect(validatorsQuestion.visibleRows[1].cells[0].value).toEqual(
    "expressionvalidator"
  );
  validatorsQuestion.visibleRows[1].showDetailPanel();
  validatorsQuestion.visibleRows[1].detailPanel.getQuestionByName(
    "text"
  ).value = "validator2 text";
  expect(column.validators[1].text).toEqual("validator2 text");
  validatorTypeQuestion = <QuestionDropdownModel>(
    validatorsQuestion.visibleRows[1].cells[0].question
  );
  validatorTypeQuestion.value = "numericvalidator";
  expect(
    validatorsQuestion.visibleRows[1].detailPanel.getQuestionByName("text")
      .value
  ).toEqual("validator2 text");
  expect(
    validatorsQuestion.visibleRows[1].detailPanel.getQuestionByName("minValue")
  ).toBeTruthy();
  expect(column.validators[0].getType()).toEqual("numericvalidator");
  expect(column.validators[1].getType()).toEqual("numericvalidator");
});
test("Question doesn't have expression validator, bug#4378", () => {
  const oldArray: Array<string> = [];
  surveySettings.supportedValidators.question.forEach(val => oldArray.push(val));
  surveySettings.supportedValidators.question = [];
  const question = new QuestionTextModel("q1");
  question.inputType = "number";
  const propertyGrid = new PropertyGridModelTester(question);
  var validatorsQuestion = <QuestionMatrixDynamicModel>(
    propertyGrid.survey.getQuestionByName("validators")
  );
  expect(validatorsQuestion).toBeTruthy(); //visibleIf is here
  expect(validatorsQuestion.columns).toHaveLength(1);
  expect(validatorsQuestion.visibleRows).toHaveLength(0);
  validatorsQuestion.addRow();
  expect(question.validators).toHaveLength(1);
  expect(question.validators[0].getType()).toEqual("numericvalidator");
  surveySettings.supportedValidators.question = oldArray;
});
test("Triggers property editor", () => {
  var survey = new SurveyModel();
  survey.triggers.push(new SurveyTriggerRunExpression());
  var propertyGrid = new PropertyGridModelTester(survey);
  var triggersQuestion = <QuestionMatrixDynamicModel>(
    propertyGrid.survey.getQuestionByName("triggers")
  );
  expect(triggersQuestion).toBeTruthy(); //visibleIf is here
  expect(triggersQuestion.visibleRows).toHaveLength(1);
  var triggerTypeQuestion = triggersQuestion.visibleRows[0].cells[0].question;
  expect(triggerTypeQuestion.getType()).toEqual("dropdown");
  expect(triggerTypeQuestion.value).toEqual("runexpressiontrigger");
  expect(triggerTypeQuestion.choices).toHaveLength(5);
  triggersQuestion.addRow();
  expect(survey.triggers).toHaveLength(2);
  expect(survey.triggers[1].getType()).toEqual("runexpressiontrigger");

  triggerTypeQuestion.value = "completetrigger";
  expect(survey.triggers[0].getType()).toEqual("completetrigger");
  expect(survey.triggers[1].getType()).toEqual("runexpressiontrigger");
  expect(triggersQuestion.visibleRows[0].cells[0].value).toEqual(
    "completetrigger"
  );
  expect(triggersQuestion.visibleRows[1].cells[0].value).toEqual(
    "runexpressiontrigger"
  );
  triggersQuestion.visibleRows[1].showDetailPanel();
  triggersQuestion.visibleRows[1].detailPanel.getQuestionByName(
    "expression"
  ).value = "{q1} = 1";
  expect(survey.triggers[1].expression).toEqual("{q1} = 1");
  triggerTypeQuestion = <QuestionDropdownModel>(
    triggersQuestion.visibleRows[1].cells[0].question
  );
  expect(triggerTypeQuestion.allowClear).toBeFalsy();
  triggerTypeQuestion.value = "completetrigger";
  expect(
    triggersQuestion.visibleRows[1].detailPanel.getQuestionByName("expression")
      .value
  ).toEqual("{q1} = 1");
  expect(survey.triggers[0].getType()).toEqual("completetrigger");
  expect(survey.triggers[1].getType()).toEqual("completetrigger");
});

test("Triggers property editor after remove trigger class", () => {
  const runexpressiontriggerClass = Serializer.findClass("runexpressiontrigger");
  Serializer.removeClass("runexpressiontrigger");

  const survey = new SurveyModel();
  const propertyGrid = new PropertyGridModelTester(survey);
  const triggersQuestion = <QuestionMatrixDynamicModel>(propertyGrid.survey.getQuestionByName("triggers"));
  expect(triggersQuestion).toBeTruthy(); //visibleIf is here
  expect(triggersQuestion.visibleRows).toHaveLength(0);
  triggersQuestion.addRow();
  expect(triggersQuestion.visibleRows).toHaveLength(1);
  const triggerTypeQuestion = triggersQuestion.visibleRows[0].cells[0].question;
  expect(triggerTypeQuestion.getType()).toEqual("dropdown");
  expect(triggerTypeQuestion.value).toEqual("completetrigger");
  expect(triggerTypeQuestion.choices).toHaveLength(4);

  const props: any = [];
  runexpressiontriggerClass.properties.forEach(prop => props.push({ name: prop.name + ":" + prop.type }));
  Serializer.addClass(runexpressiontriggerClass.name, props, runexpressiontriggerClass.creator, runexpressiontriggerClass.parentName);
});

test("Hide triggers based on settings.logic.invisibleTriggers, #6031", () => {
  settingsCreator.logic.invisibleTriggers = ["skip", "complete"];

  const survey = new SurveyModel();
  const propertyGrid = new PropertyGridModelTester(survey);
  const triggersQuestion = <QuestionMatrixDynamicModel>(propertyGrid.survey.getQuestionByName("triggers"));
  triggersQuestion.addRow();
  expect(triggersQuestion.visibleRows).toHaveLength(1);
  const triggerTypeQuestion = triggersQuestion.visibleRows[0].cells[0].question;
  expect(triggerTypeQuestion.getType()).toEqual("dropdown");
  expect(ItemValue.getItemByValue(triggerTypeQuestion.choices, "runexpressiontrigger")).toBeTruthy();
  expect(ItemValue.getItemByValue(triggerTypeQuestion.choices, "completetrigger")).toBeFalsy();
  expect(ItemValue.getItemByValue(triggerTypeQuestion.choices, "skiptrigger")).toBeFalsy();

  settingsCreator.logic.invisibleTriggers = [];
});

test("calculatedValues property editor", () => {
  var survey = new SurveyModel();
  survey.calculatedValues.push(new CalculatedValue("var1", "{q1}=1"));
  var propertyGrid = new PropertyGridModelTester(survey);
  var calcValuesQuestion = <QuestionMatrixDynamicModel>(
    propertyGrid.survey.getQuestionByName("calculatedValues")
  );
  expect(calcValuesQuestion).toBeTruthy();
  expect(calcValuesQuestion.useCaseSensitiveComparison).toEqual(false);
  expect(calcValuesQuestion.visibleRows).toHaveLength(1);
  expect(calcValuesQuestion.columns).toHaveLength(2);
  expect(calcValuesQuestion.columns[0].cellType).toEqual("text");
  expect(calcValuesQuestion.columns[1].cellType).toEqual("text");
  calcValuesQuestion.visibleRows[0].showDetailPanel();
  var expQ =
    calcValuesQuestion.visibleRows[0].detailPanel.getQuestionByName(
      "expression"
    );
  expect(expQ).toBeTruthy();
  expect(expQ.value).toEqual("{q1}=1");
  expQ.value = "{q1}=2";
  expect(survey.calculatedValues[0].expression).toEqual("{q1}=2");
  calcValuesQuestion.addRow();
  expect(survey.calculatedValues).toHaveLength(2);
  expect(survey.calculatedValues[1].name).toEqual("var2");
});
test("calculatedValues property editor: calculateOnComplete in the detail panel", () => {
  // survey-core may still hide calculateOnComplete in its Serializer (visible: false); show it for the test
  const prop = Serializer.findProperty("calculatedvalue", "calculateOnComplete");
  const oldVisible = prop.visible;
  prop.visible = true;
  try {
    const survey = new SurveyModel({
      calculatedValues: [{ name: "var1", expression: "{q1} + 1", includeIntoResult: true }]
    });
    const propertyGrid = new PropertyGridModelTester(survey);
    const matrix = <QuestionMatrixDynamicModel>propertyGrid.survey.getQuestionByName("calculatedValues");
    const row = matrix.visibleRows[0];
    row.showDetailPanel();
    const panel = row.detailPanel;
    const names = panel.questions.map(q => q.name);
    expect(names.indexOf("calculateOnComplete")).toBe(names.indexOf("includeIntoResult") + 1);
    const question = panel.getQuestionByName("calculateOnComplete");
    expect(question.getType()).toBe("boolean");
    expect(question.title).toBe("Calculate only on survey completion");
    expect(question.description).toBe("When selected, the value stays empty until the respondent completes the survey. Leave this setting off if the value needs to update as answers change, or if a condition, trigger, or other expression uses it during the survey.");
    expect(question.value).toBe(false);
    question.value = true;
    expect(survey.calculatedValues[0].calculateOnComplete).toBe(true);
    expect(survey.toJSON().calculatedValues[0].calculateOnComplete).toBe(true);
  } finally {
    prop.visible = oldVisible;
  }
});

test("htmlConditions property editor", () => {
  var survey = new SurveyModel();
  survey.completedHtmlOnCondition.push(new HtmlConditionItem("{q1}=1"));
  var propertyGrid = new PropertyGridModelTester(survey);
  var htmlConditionsQuestion = <QuestionMatrixDynamicModel>(
    propertyGrid.survey.getQuestionByName("completedHtmlOnCondition")
  );
  expect(htmlConditionsQuestion).toBeTruthy();
  expect(htmlConditionsQuestion.visibleRows).toHaveLength(1);
  htmlConditionsQuestion.visibleRows[0].showDetailPanel();
  var expQ =
    htmlConditionsQuestion.visibleRows[0].detailPanel.getQuestionByName(
      "expression"
    );
  expect(expQ).toBeTruthy();
  expect(expQ.value).toEqual("{q1}=1");
  expQ.value = "{q1}=2";
  expect(survey.completedHtmlOnCondition[0].expression).toEqual("{q1}=2");
  htmlConditionsQuestion.addRow();
  expect(survey.completedHtmlOnCondition).toHaveLength(2);
});
test("urlconditions property editor", () => {
  var survey = new SurveyModel();
  survey.navigateToUrlOnCondition.push(new UrlConditionItem("{q1}=1", "url1"));
  var propertyGrid = new PropertyGridModelTester(survey);
  var urlConditionsQuestion = <QuestionMatrixDynamicModel>(
    propertyGrid.survey.getQuestionByName("navigateToUrlOnCondition")
  );
  expect(urlConditionsQuestion).toBeTruthy();
  expect(urlConditionsQuestion.visibleRows).toHaveLength(1);
  urlConditionsQuestion.visibleRows[0].showDetailPanel();
  var expQ =
    urlConditionsQuestion.visibleRows[0].detailPanel.getQuestionByName(
      "expression"
    );
  expect(expQ).toBeTruthy();
  expect(expQ.value).toEqual("{q1}=1");
  expQ.value = "{q1}=2";
  expect(survey.navigateToUrlOnCondition[0].expression).toEqual("{q1}=2");
  urlConditionsQuestion.addRow();
  expect(survey.navigateToUrlOnCondition).toHaveLength(2);
});
test("QuestionMultipleTextModel column titles", () => {
  const question = new QuestionMultipleTextModel("q1");
  const propertyGrid = new PropertyGridModelTester(question);
  const itemsQuestion = <QuestionMatrixDynamicModel>(
    propertyGrid.survey.getQuestionByName("items")
  );
  expect(itemsQuestion).toBeTruthy();
  const columns = itemsQuestion.columns;
  expect(columns).toHaveLength(2);
  expect(columns[0].name).toEqual("name");
  expect(columns[1].name).toEqual("title");
  expect(columns[0].title).toEqual("Name");
  expect(columns[1].title).toEqual("Title");
});
test("QuestionMultipleTextModel items property editor", () => {
  var question = new QuestionMultipleTextModel("q1");
  question.addItem("item1", "Item 1");
  var propertyGrid = new PropertyGridModelTester(question);
  var itemsQuestion = <QuestionMatrixDynamicModel>(
    propertyGrid.survey.getQuestionByName("items")
  );
  expect(itemsQuestion).toBeTruthy();
  var rows = itemsQuestion.visibleRows;
  expect(rows).toHaveLength(1);
  var nameQuestion = rows[0].getQuestionByName("name");
  expect(nameQuestion.value).toEqual("item1");
  nameQuestion.value = "item11";
  expect(question.items[0].name).toEqual("item11");
  question.items[0].name = "item1";
  propertyGrid.obj = rows[0].editingObj;
  var titleQ = propertyGrid.survey.getQuestionByName("title");
  expect(titleQ).toBeTruthy();
  expect(titleQ.value).toEqual("Item 1");
  titleQ.value = "item 2";
  propertyGrid.obj = question;
  expect(question.items[0].title).toEqual("item 2");
  itemsQuestion = <QuestionMatrixDynamicModel>(propertyGrid.survey.getQuestionByName("items"));
  var rows = itemsQuestion.visibleRows;
  expect(rows).toHaveLength(1);
  itemsQuestion.addRow();
  expect(question.items).toHaveLength(2);
  expect(question.items[1].name).toEqual("item2");
});
test("QuestionMultipleTextModel items property editor + validators editor, #1", () => {
  var multipleQuestion = new QuestionMultipleTextModel("q1");
  var textItem = multipleQuestion.addItem("item1", "Item 1");
  textItem.inputType = "number";
  var propertyGrid = new PropertyGridModelTester(multipleQuestion);
  var itemsQuestion = <QuestionMatrixDynamicModel>(
    propertyGrid.survey.getQuestionByName("items")
  );
  expect(itemsQuestion).toBeTruthy();
  var rows = itemsQuestion.visibleRows;
  propertyGrid.obj = rows[0].editingObj;
  var validatorsQuestion = <QuestionMatrixDynamicModel>propertyGrid.survey.getQuestionByName("validators");
  expect(validatorsQuestion).toBeTruthy(); //visibleIf is here
  expect(validatorsQuestion.columns).toHaveLength(1);
  expect(validatorsQuestion.visibleRows).toHaveLength(0);
  validatorsQuestion.addRow();
  expect(validatorsQuestion.visibleRows).toHaveLength(1);
  expect(validatorsQuestion.visibleRows[0].editingObj.getType()).toEqual(
    "expressionvalidator"
  );
  expect(textItem.validators).toHaveLength(1);
  expect(textItem.validators[0].getType()).toEqual("expressionvalidator");
  var validatorTypeQuestion = <QuestionDropdownModel>(
    validatorsQuestion.visibleRows[0].cells[0].question
  );
  expect(validatorTypeQuestion.getType()).toEqual("dropdown");
  expect(validatorTypeQuestion.allowClear).toBeFalsy();
  expect(validatorTypeQuestion.value).toEqual("expressionvalidator");
  var validatorCount = textItem.editor.getSupportedValidators().length;
  expect(validatorTypeQuestion.choices).toHaveLength(validatorCount);
  validatorsQuestion.addRow();
  expect(textItem.validators).toHaveLength(2);
  expect(textItem.validators[1].getType()).toEqual("expressionvalidator");
  expect(validatorsQuestion.visibleRows[1].editingObj.getType()).toEqual(
    "expressionvalidator"
  );
  validatorsQuestion.visibleRows[0].editingObj["data"] = "test";
  expect(textItem.validators[0]["data"]).toEqual("test");
  validatorTypeQuestion = <QuestionDropdownModel>(
    validatorsQuestion.visibleRows[0].cells[0].question
  );
  validatorTypeQuestion.value = "numericvalidator";
  expect(textItem.validators[0].getType()).toEqual("numericvalidator");
  expect(textItem.validators[1].getType()).toEqual("expressionvalidator");
  expect(validatorsQuestion.visibleRows[0].cells[0].value).toEqual(
    "numericvalidator"
  );
  expect(validatorsQuestion.visibleRows[0].editingObj["data"]).toBeFalsy();
  validatorsQuestion.visibleRows[0].showDetailPanel();
  expect(
    validatorsQuestion.visibleRows[0].detailPanel.getQuestionByName("minValue")
  ).toBeTruthy();
  expect(validatorsQuestion.visibleRows[1].cells[0].value).toEqual(
    "expressionvalidator"
  );
  validatorsQuestion.visibleRows[1].showDetailPanel();
  validatorsQuestion.visibleRows[1].detailPanel.getQuestionByName(
    "text"
  ).value = "validator2 text";
  expect(textItem.validators[1].text).toEqual("validator2 text");
  validatorTypeQuestion = <QuestionDropdownModel>(
    validatorsQuestion.visibleRows[1].cells[0].question
  );
  validatorTypeQuestion.value = "numericvalidator";
  expect(
    validatorsQuestion.visibleRows[1].detailPanel.getQuestionByName("text")
      .value
  ).toEqual("validator2 text");
  expect(textItem.validators[0].getType()).toEqual("numericvalidator");
  expect(textItem.validators[1].getType()).toEqual("numericvalidator");
});
test("textitem[] property editor", () => {
  const question = new QuestionMultipleTextModel("q1");
  const textItem = question.addItem("item1", "Item 1");
  const propertyGrid = new PropertyGridModelTester(question);
  const itemsQuestion = <QuestionMatrixDynamicModel>(
    propertyGrid.survey.getQuestionByName("items")
  );
  expect(itemsQuestion).toBeTruthy(); //"choices property editor created");
  expect(itemsQuestion.getType()).toEqual("matrixdynamic"); //"It is a matrix");
  expect(itemsQuestion.rowCount).toEqual(1);
  expect(itemsQuestion.renderedTable.rows[0].cells).toHaveLength(4);
  expect(itemsQuestion.renderedTable.rows[0].cells[1].question.value).toEqual("item1");
  expect(itemsQuestion.renderedTable.rows[0].cells[2].question.value).toEqual("Item 1");
  textItem.title = "not Item 1";
  expect(itemsQuestion.renderedTable.rows[0].cells[2].question.value).toEqual("not Item 1");
});
test("check multiple text items editing by Manual Entry", () => {
  const question = new QuestionMultipleTextModel("q1");
  const textItem = question.addItem("item1", "Item 1");
  const propertyGrid = new PropertyGridModelTester(question);
  const itemsQuestion = <QuestionMatrixDynamicModel>(
    propertyGrid.survey.getQuestionByName("items")
  );
  expect(itemsQuestion.rowCount).toEqual(1);
  expect(itemsQuestion.renderedTable.rows[0].cells[1].question.value).toEqual("item1");
  expect(itemsQuestion.renderedTable.rows[0].cells[2].question.value).toEqual("Item 1");
  const propertyEditor = new PropertyGridEditorMatrixMutlipleTextItems();
  const fastEntry: any = propertyEditor.createPropertyEditorSetup(propertyGrid.obj, (<any>itemsQuestion).property,
    itemsQuestion, new EmptySurveyCreatorOptions());
  let fastEntryValue: string = fastEntry.commentValue.value;
  expect(fastEntryValue).toEqual("item1|Item 1");
  fastEntry.commentValue.value = "notitem1|not Item 1\nitem2|Item 2";
  fastEntry.apply();
  expect(itemsQuestion.rowCount).toEqual(2);
  expect(itemsQuestion.renderedTable.rows[0].cells[1].question.value).toEqual("notitem1");
  expect(itemsQuestion.renderedTable.rows[0].cells[2].question.value).toEqual("not Item 1");
  expect(itemsQuestion.renderedTable.rows[2].cells[1].question.value).toEqual("item2");
  expect(itemsQuestion.renderedTable.rows[2].cells[2].question.value).toEqual("Item 2");
});
test("QuestionMultipleTextModel items property editor + validators editor, #2", () => {
  var multipleQuestion = new QuestionMultipleTextModel("q1");
  var textItem = multipleQuestion.addItem("item1");
  var propertyGrid = new PropertyGridModelTester(multipleQuestion);
  var itemsQuestion = <QuestionMatrixDynamicModel>(
    propertyGrid.survey.getQuestionByName("items")
  );
  expect(itemsQuestion).toBeTruthy();
  const row = itemsQuestion.visibleRows[0];
  const cell = row.cells[1];
  expect(cell.question.value).toBeFalsy();
  expect(cell.question.placeholder).toBe("item1");
  row.showDetailPanel();
  expect(cell.question.value).toBeFalsy();
  expect(cell.question.placeholder).toBe("item1");
  row.hideDetailPanel();
  expect(cell.question.value).toBeFalsy();
  expect(cell.question.placeholder).toBe("item1");
});
test("QuestionCheckbox choices placeholder", () => {
  const question = new QuestionCheckboxModel("q1");
  question.choices = ["item1", "item2", "item3"];
  var propertyGrid = new PropertyGridModelTester(question);
  var choicesQuestion = <QuestionMatrixDynamicModel>(
    propertyGrid.survey.getQuestionByName("choices")
  );
  expect(choicesQuestion).toBeTruthy();
  const row = choicesQuestion.visibleRows[0];
  expect(row.getQuestionByName("text").placeholder).toBe("item1");
  row.getQuestionByName("value").value = "item111";
  expect(row.getQuestionByName("text").placeholder).toBe("item111");
});
test("QuestionCheckbox choices placeholder after FastEntryEditor, Bug#7180", () => {
  const question = new QuestionCheckboxModel("q1");
  question.choices = ["item1", "item2", "item3"];
  var propertyGrid = new PropertyGridModelTester(question);
  var choicesQuestion = <QuestionMatrixDynamicModel>(
    propertyGrid.survey.getQuestionByName("choices")
  );
  expect(choicesQuestion).toBeTruthy();
  const row1 = choicesQuestion.visibleRows[0];
  expect(row1.getQuestionByName("value").value).toBe("item1");
  const textQ1 = row1.getQuestionByName("text");
  expect(textQ1.placeholder).toBe("item1");

  const prop = Serializer.findProperty("checkbox", "choices");
  const fastEntry = new FastEntryEditor(question.choices, propertyGrid.options, prop.className, ["value"]);//, "text", "visibleIf", "enableIf"]);
  fastEntry.comment.value = "item1_1\nitem2_2\nitem3_3";
  fastEntry.apply();
  const row2 = choicesQuestion.visibleRows[0];
  expect(row2.getQuestionByName("value").value).toBe("item1_1");
  const textQ2 = row2.getQuestionByName("text");
  expect(textQ2.value).toBeFalsy();
  expect(textQ2.placeholder).toBe("item1_1");
  row2.getQuestionByName("value").value = "item111";
  expect(textQ2.placeholder).toBe("item111");
});
test("ImagePicker choices columns & detail panel", () => {
  const question = new QuestionImagePickerModel("q1");
  question.choices = ["item1"];
  var propertyGrid = new PropertyGridModelTester(question);
  var choicesQuestion = <QuestionMatrixDynamicModel>(
    propertyGrid.survey.getQuestionByName("choices")
  );
  expect(choicesQuestion).toBeTruthy();
  expect(choicesQuestion.columns).toHaveLength(3);
  expect(choicesQuestion.columns[0].name).toBe("value");
  expect(choicesQuestion.columns[1].name).toBe("text");
  expect(choicesQuestion.columns[2].name).toBe("imageLink");
  const row = choicesQuestion.visibleRows[0];
  row.showDetailPanel();
  expect(row.detailPanel.questions).toHaveLength(5);
  const imageLinkQuestion = row.detailPanel.getQuestionByName("imageLink");
  expect(imageLinkQuestion).toBeTruthy();
});
test("Triggers property editor, Bug #4454", () => {
  var survey = new SurveyModel();
  const completeTrigger = new SurveyTriggerComplete();
  completeTrigger.expression = "{q1} = 1";
  survey.triggers.push(completeTrigger);
  var propertyGrid = new PropertyGridModelTester(survey);
  var triggersQuestion = <QuestionMatrixDynamicModel>(
    propertyGrid.survey.getQuestionByName("triggers")
  );
  expect(triggersQuestion).toBeTruthy(); //visibleIf is here
  const rows = triggersQuestion.visibleRows;
  expect(rows).toHaveLength(1);
  rows[0].showDetailPanel();
  triggersQuestion.addRow();
  expect(survey.triggers).toHaveLength(2);
  expect(survey.triggers[1].getType()).toEqual("runexpressiontrigger");
  expect(rows[1].isDetailPanelShowing).toBeTruthy();
  expect(rows[0].isDetailPanelShowing).toBeFalsy();
  expect(rows[1].detailPanel.questions).toHaveLength(3);
  expect(rows[1].detailPanel.getQuestionByName("expression").value).toBeFalsy();
});
test("editor base check for unique property value and correct error in another editor, Bug#4165", () => {
  const question = new QuestionMatrixDynamicModel("q1");
  question.addColumn("column1");
  question.addColumn("column2");
  question.addColumn("column3");

  const propertyGrid = new PropertyGridModelTester(question);
  const columnsQuestion = <QuestionMatrixDynamicModel>(
    propertyGrid.survey.getQuestionByName("columns")
  );
  const rows = columnsQuestion.visibleRows;

  const column1Name = rows[0].getQuestionByColumnName("name");
  const column2Name = rows[1].getQuestionByColumnName("name");
  column2Name.value = "column1";
  expect(column2Name.errors).toHaveLength(1);
  column1Name.value = "column5";
  expect(column2Name.errors).toHaveLength(0);
});
test("Several errors in choices, Bug #4701", () => {
  const q = new QuestionCheckboxBase("q1");
  q.choices = ["item1", "item2", "item3"];
  var propertyGrid = new PropertyGridModelTester(q);
  const qChoices = <QuestionMatrixDynamicModel>propertyGrid.survey.getQuestionByName("choices");
  const rows = qChoices.visibleRows;
  expect(rows).toHaveLength(3);
  expect(rows[0].cells[0].value).toBe("item1");
  expect(rows[1].cells[0].value).toBe("item2");
  expect(rows[2].cells[0].value).toBe("item3");

  const row1Q = rows[1].cells[0].question;
  const row2Q = rows[2].cells[0].question;

  row1Q.clearValue();
  row2Q.value = "item1";
  expect(row1Q.errors).toHaveLength(1);
  expect(row2Q.errors).toHaveLength(1);
  row1Q.value = "item4";
  expect(row1Q.errors).toHaveLength(0);
  expect(row2Q.errors).toHaveLength(1);
  row2Q.value = "item5";
  expect(row1Q.errors).toHaveLength(0);
  expect(row2Q.errors).toHaveLength(0);

  row1Q.clearValue();
  row2Q.value = "item1";
  expect(row1Q.errors).toHaveLength(1);
  expect(row2Q.errors).toHaveLength(1);
  row2Q.value = "item5";
  expect(row1Q.errors).toHaveLength(1);
  expect(row2Q.errors).toHaveLength(0);
  row1Q.value = "item4";
  expect(row1Q.errors).toHaveLength(0);
  expect(row2Q.errors).toHaveLength(0);
});
test("Apply value correctly after errors, Bug #5915", () => {
  const q = new QuestionCheckboxBase("q1");
  q.choices = ["item1", "item2", "item3"];
  var propertyGrid = new PropertyGridModelTester(q);
  const qChoices = <QuestionMatrixDynamicModel>propertyGrid.survey.getQuestionByName("choices");
  const rows = qChoices.visibleRows;
  expect(rows).toHaveLength(3);
  rows[1].cells[0].value = "item1";
  rows[0].cells[0].value = "item2";
  expect(q.choices[0].value).toBe("item2");
  expect(q.choices[1].value).toBe("item1");
});
test("Show text column in itemvalue (choices) if inplaceEditChoiceValues is false (default)", () => {
  const q = new QuestionCheckboxBase("q1");
  q.choices = ["item1", "item2", "item3"];
  const propertyGrid = new PropertyGridModelTester(q);
  const qProperty = <QuestionMatrixDynamicModel>propertyGrid.survey.getQuestionByName("choices");
  expect(qProperty.columns).toHaveLength(2);
  expect(qProperty.columns[0].name).toBe("value");
  expect(qProperty.columns[1].name).toBe("text");
});
test("Hide text column in itemvalue (choices) if inplaceEditChoiceValues is true", () => {
  const q = new QuestionCheckboxBase("q1");
  q.choices = ["item1", "item2", "item3"];
  const options = new EmptySurveyCreatorOptions();
  options.inplaceEditChoiceValues = true;
  const propertyGrid = new PropertyGridModelTester(q, options);
  const qProperty = <QuestionMatrixDynamicModel>propertyGrid.survey.getQuestionByName("choices");
  expect(qProperty.columns).toHaveLength(1);
  expect(qProperty.columns[0].name).toBe("value");
});
test("Hide text column in itemvalue (rateValues) if inplaceEditChoiceValues is true", () => {
  const q = new QuestionRatingModel("q1");
  q.rateValues = ["item1", "item2", "item3"];
  const options = new EmptySurveyCreatorOptions();
  options.inplaceEditChoiceValues = true;
  const propertyGrid = new PropertyGridModelTester(q, options);
  const qProperty = <QuestionMatrixDynamicModel>propertyGrid.survey.getQuestionByName("rateValues");
  expect(qProperty.columns).toHaveLength(2);
  expect(qProperty.columns[0].name).toBe("icon");
  expect(qProperty.columns[1].name).toBe("value");
});
test("itemvalue.icon: items do not get an own icon accessor", () => {
  const item = new ItemValue(1);
  expect(Object.prototype.hasOwnProperty.call(item, "icon")).toBe(false);
  expect(item.icon).toBe("");

  const q = new QuestionCheckboxModel("q1");
  q.choices = [1];
  expect(Object.prototype.hasOwnProperty.call(q.choices[0], "icon")).toBe(false);
  expect(q.choices[0].icon).toBe("");
});
test("itemvalue.icon: one regular property shared by the item classes", () => {
  const prop = Serializer.findProperty("itemvalue", "icon");
  expect(prop.isCustom).toBe(false);
  expect(prop.visible).toBe(true);
  expect(prop.readOnly).toBe(true);
  expect(prop.isSerializable).toBe(false);
  expect(prop.visibleIndex).toBe(0);
  expect(prop.classInfo.name).toBe("itemvalue");

  expect(Serializer.findProperty("choiceitem", "icon")).toBe(prop);
  expect(Serializer.findProperty("ratingitem", "icon")).toBe(prop);
  expect(Serializer.findClass("itemvalue").properties.filter(p => p.name === "icon")).toHaveLength(1);
});
test("itemvalue.icon: rateValues grid shows the smiley column for smileys only", () => {
  const getGrid = (q: QuestionRatingModel) =>
    <QuestionMatrixDynamicModel>new PropertyGridModelTester(q).survey.getQuestionByName("rateValues");

  const smileys = new QuestionRatingModel("q1");
  smileys.rateType = "smileys";
  smileys.rateValues = [1, 2, 3];
  const smileysGrid = getGrid(smileys);
  expect(smileysGrid.columns.map(c => c.name)).toEqual(["icon", "value", "text"]);
  expect(smileysGrid.columns[0].cellType).toBe("html");
  const rows = smileysGrid.visibleRows;
  expect(rows[0].cells[0].question.isVisible).toBe(true);
  expect(rows[0].cells[0].question.html).toBe("<div class=\"spg-smiley-icon\"><svg><use xlink:href=\"#icon-smiley-rate4-24x24\"></use></svg></div>");
  expect(rows[1].cells[0].question.html).toBe("<div class=\"spg-smiley-icon\"><svg><use xlink:href=\"#icon-smiley-rate6-24x24\"></use></svg></div>");

  const labels = new QuestionRatingModel("q2");
  labels.rateType = "labels";
  labels.rateValues = [1, 2, 3];
  const labelsGrid = getGrid(labels);
  expect(labelsGrid.columns[0].name).toBe("icon");
  expect(labelsGrid.visibleRows[0].cells[0].question.isVisible).toBe(false);
  expect(labelsGrid.columns[0].hasVisibleCell).toBe(false);
});
test("itemvalue.icon: other item matrices do not list the icon column", () => {
  const getColumns = (q: any, propName: string) =>
    (<QuestionMatrixDynamicModel>new PropertyGridModelTester(q).survey.getQuestionByName(propName)).columns.map(c => c.name);

  expect(getColumns(new QuestionCheckboxModel("q1"), "choices")).toEqual(["value", "text"]);
  expect(getColumns(new QuestionMatrixModel("q2"), "rows")).toEqual(["value", "text"]);
  expect(getColumns(new QuestionMatrixModel("q3"), "columns")).toEqual(["value", "text"]);
  expect(getColumns(new QuestionImagePickerModel("q4"), "choices")).toEqual(["value", "text", "imageLink"]);
});
test("Hide text column in itemvalue (matrixdropdown.rows) if inplaceEditChoiceValues is true", () => {
  const q = new QuestionMatrixDropdownModel("q1");
  q.rows = ["item1", "item2", "item3"];
  const options = new EmptySurveyCreatorOptions();
  options.inplaceEditChoiceValues = true;
  const propertyGrid = new PropertyGridModelTester(q, options);
  const qProperty = <QuestionMatrixDynamicModel>propertyGrid.survey.getQuestionByName("rows");
  expect(qProperty.columns).toHaveLength(1);
  expect(qProperty.columns[0].name).toBe("value");
});
test("Hide text column in itemvalue (matrix.columns) if inplaceEditChoiceValues is true", () => {
  const q = new QuestionMatrixModel("q1");
  q.columns = ["item1", "item2", "item3"];
  const options = new EmptySurveyCreatorOptions();
  options.inplaceEditChoiceValues = true;
  const propertyGrid = new PropertyGridModelTester(q, options);
  const qProperty = <QuestionMatrixDynamicModel>propertyGrid.survey.getQuestionByName("columns");
  expect(qProperty.columns).toHaveLength(1);
  expect(qProperty.columns[0].name).toBe("value");
});
test("Add custom boolean property to choices, Bug#6004", () => {
  Serializer.addProperty("itemvalue", "isDeleted:boolean");

  const q = new QuestionMatrixModel("q1");
  q.columns = ["item1", "item2", "item3"];
  const propertyGrid = new PropertyGridModelTester(q);
  const qProperty = <QuestionMatrixDynamicModel>propertyGrid.survey.getQuestionByName("columns");
  expect(qProperty.columns).toHaveLength(3);
  expect(qProperty.columns[2].name).toBe("isDeleted");
  const qCell = <QuestionBooleanModel>qProperty.visibleRows[0].getQuestionByName("isDeleted");
  expect(qCell).toBeTruthy();
  expect(qCell.name).toBe("isDeleted");
  expect(qCell.getType()).toBe("boolean");
  expect(qCell.isLabelRendered).toBeFalsy();

  Serializer.removeProperty("itemvalue", "isDeleted");
});
test("itemvalue[] custom dropdown property add locationInTable, Bug#6677", () => {
  Serializer.addProperty("itemvalue", { name: "prop1", category: "general", locationInTable: "column" });
  Serializer.addProperty("itemvalue", { name: "prop2", category: "general", locationInTable: "detail" });
  Serializer.addProperty("itemvalue", { name: "prop3", category: "general", locationInTable: "both" });
  Serializer.addProperty("itemvalue", { name: "prop4", category: "general" });

  var question = new QuestionDropdownModel("q1");
  question.choices = [1, 2, 3];
  var propertyGrid = new PropertyGridModelTester(question);
  var choicesQuestion = <QuestionMatrixDynamicModel>(
    propertyGrid.survey.getQuestionByName("choices")
  );
  expect(choicesQuestion.getColumnByName("prop1")).toBeTruthy();
  expect(choicesQuestion.getColumnByName("prop2")).toBeFalsy();
  expect(choicesQuestion.getColumnByName("prop3")).toBeTruthy();
  expect(choicesQuestion.getColumnByName("prop4")).toBeTruthy();
  const row = choicesQuestion.visibleRows[0];
  row.showDetailPanel();
  expect(row.detailPanel.getQuestionByName("prop1")).toBeFalsy();
  expect(row.detailPanel.getQuestionByName("prop2")).toBeTruthy();
  expect(row.detailPanel.getQuestionByName("prop3")).toBeTruthy();
  expect(row.detailPanel.getQuestionByName("prop4")).toBeFalsy();

  Serializer.removeProperty("itemvalue", "prop1");
  Serializer.removeProperty("itemvalue", "prop2");
  Serializer.removeProperty("itemvalue", "prop3");
  Serializer.removeProperty("itemvalue", "prop4");
});

test("dropdown question inside detail panel", () => {
  const question = new QuestionTextModel("q1");
  question.choices = [1, 2, 3];
  const propertyGrid = new PropertyGridModelTester(question, new CreatorBase({}));
  const validatorsQuestion = <QuestionMatrixDynamicModel>propertyGrid.survey.getQuestionByName("validators");
  validatorsQuestion.addRow();
  const dropdownInsideCell = <QuestionDropdownModel>validatorsQuestion.visibleRows[0].cells[0].question;
  const dropdownInsideDetail = <QuestionDropdownModel>validatorsQuestion.visibleRows[0].detailPanel.getQuestionByName("notificationType");
  expect(dropdownInsideCell.popupModel.setWidthByTarget).toBe(true);
  expect(dropdownInsideDetail.popupModel.setWidthByTarget).toBe(true);
  dropdownInsideCell.popupModel.toggleVisibility();
  dropdownInsideDetail.popupModel.toggleVisibility();
  expect(dropdownInsideCell.popupModel.setWidthByTarget).toBe(false);
  expect(dropdownInsideDetail.popupModel.setWidthByTarget).toBe(true);
});
test("QuestionCheckbox choices options.trimValues, Issue#7180", () => {
  const question = new QuestionCheckboxModel("q1");
  question.choices = ["item1", "item2", "item3"];
  const options = new EmptySurveyCreatorOptions();
  options.trimValues = true;
  var propertyGrid = new PropertyGridModelTester(question, options);
  var choicesQuestion = <QuestionMatrixDynamicModel>(
    propertyGrid.survey.getQuestionByName("choices")
  );
  const row1 = choicesQuestion.visibleRows[0];
  const valueQ = row1.getQuestionByName("value");
  expect(valueQ.value).toBe("item1");
  valueQ.value = "  item1  ";
  expect(valueQ.value).toBe("item1");
  expect(question.choices[0].value).toBe("item1");
  valueQ.value = "  item11  ";
  expect(valueQ.value).toBe("item11");
  expect(question.choices[0].value).toBe("item11");
});
test("QuestionSlider customLabels & min/max properties, Bug#7250", () => {
  const survey = new SurveyModel({
    elements: [
      {
        type: "slider",
        name: "q1",
        min: 10,
        max: 50,
        customLabels: [10, 20, 30, 40, 50]
      }]
  });
  const question = survey.getQuestionByName("q1");
  var propertyGrid = new PropertyGridModelTester(question);
  var customLabelsQuestion = <QuestionMatrixDynamicModel>(
    propertyGrid.survey.getQuestionByName("customLabels")
  );
  const cell1Value = customLabelsQuestion.visibleRows[0].getQuestionByColumnName("value");
  const cell2Value = customLabelsQuestion.visibleRows[1].getQuestionByColumnName("value");
  expect(cell1Value.value).toBe(10);
  cell1Value.value = 5;
  expect(question.customLabels[0].value).toBe(10);
  expect(cell1Value.value).toBe(5);
  expect(cell1Value.errors).toHaveLength(1);
  expect(cell1Value.errors[0].getText()).toBe("The value should not be less than 10");
  cell1Value.value = 15;
  expect(question.customLabels[0].value).toBe(15);
  expect(cell1Value.value).toBe(15);
  expect(cell1Value.errors).toHaveLength(0);

  expect(cell2Value.value).toBe(20);
  cell2Value.value = 55;
  expect(question.customLabels[1].value).toBe(20);
  expect(cell2Value.value).toBe(55);
  expect(cell2Value.errors).toHaveLength(1);
  expect(cell2Value.errors[0].getText()).toBe("The value should not be greater than 50");
  cell2Value.value = 45;
  expect(question.customLabels[1].value).toBe(45);
  expect(cell2Value.value).toBe(45);
  expect(cell2Value.errors).toHaveLength(0);
});
test("choices options.minChoices, Bug#7374, Bug#7375", () => {
  const question = new QuestionRadiogroupModel("q1");
  question.choices = ["item1", "item2", "item3"];
  const options = new EmptySurveyCreatorOptions();
  options.minChoices = 2;
  var propertyGrid = new PropertyGridModelTester(question, options);
  var choicesQuestion = <QuestionMatrixDynamicModel>(
    propertyGrid.survey.getQuestionByName("choices")
  );
  const isRowHasRemoveButton = (index: number): boolean => {
    const rows = choicesQuestion.renderedTable.rows;
    const cells = rows[index * 2].cells;
    const item = cells[cells.length - 1].item;
    if (!item) return false;
    const container = <ActionContainer>(item.value);
    return !!container.getActionById("remove-row");
  };
  expect(choicesQuestion.visibleRows).toHaveLength(3);
  expect(isRowHasRemoveButton(0)).toBe(true);
  expect(isRowHasRemoveButton(2)).toBe(true);
  question.choices = [];
  expect(choicesQuestion.visibleRows).toHaveLength(2);
  expect(question.choices).toHaveLength(2);
  expect(isRowHasRemoveButton(0)).toBe(false);
  expect(isRowHasRemoveButton(1)).toBe(false);
  question.choices = ["item1", "item2", "item3"];
  expect(choicesQuestion.visibleRows).toHaveLength(3);
  expect(isRowHasRemoveButton(0)).toBe(true);
  expect(isRowHasRemoveButton(2)).toBe(true);
});

function showDetailAndGetDetailRow(matrix: QuestionMatrixDynamicModel) {
  const renderedRow = matrix.renderedTable.rows[0];
  const container = <ActionContainer>renderedRow.cells[renderedRow.cells.length - 1].item.value;
  container.getActionById("show-detail").action();
  const detailRows = matrix.renderedTable.rows.filter(r => r.isDetailRow);
  expect(detailRows).toHaveLength(1);
  return { rowColSpans: renderedRow.cells.reduce((sum, cell) => sum + cell.colSpans, 0), detailRow: detailRows[0] };
}
test("Validators property editor: the detail row renders the detail panel, #8029", () => {
  const question = new QuestionCheckboxModel("q1");
  question.fromJSON({ validators: [{ type: "answercount", maxCount: 3 }] });
  const propertyGrid = new PropertyGridModelTester(question);
  const matrix = <QuestionMatrixDynamicModel>propertyGrid.survey.getQuestionByName("validators");
  expect(matrix.allowRowReorder).toBe(false);
  const { rowColSpans, detailRow } = showDetailAndGetDetailRow(matrix);
  const row = matrix.visibleRows[0];
  expect(row.detailPanel.getQuestionByName("maxCount").value).toBe(3);
  expect(detailRow.cells).toHaveLength(1);
  expect(detailRow.cells[0].panel).toBe(row.detailPanel);
  expect(detailRow.cells[0].colSpans).toBe(rowColSpans);
});
test("Choices property editor: the detail row renders the detail panel, #8029", () => {
  const question = new QuestionCheckboxModel("q1");
  question.choices = [1, 2];
  const propertyGrid = new PropertyGridModelTester(question);
  const matrix = <QuestionMatrixDynamicModel>propertyGrid.survey.getQuestionByName("choices");
  expect(matrix.allowRowReorder).toBe(true);
  const { rowColSpans, detailRow } = showDetailAndGetDetailRow(matrix);
  expect(detailRow.cells).toHaveLength(1);
  expect(detailRow.cells[0].panel).toBe(matrix.visibleRows[0].detailPanel);
  expect(detailRow.cells[0].colSpans).toBe(rowColSpans);
});
test("pageSize property editor category for matrices and dynamic panel", () => {
  // pageSize is hidden in survey-core's Serializer until the pager UI ships
  const props = [Serializer.findProperty("matrixdropdownbase", "pageSize"), Serializer.findProperty("paneldynamic", "pageSize")];
  props.forEach(prop => prop.visible = true);
  const checkPageSize = (obj: any, title: string, description: string, category: string = "general") => {
    const propertyGrid = new PropertyGridModelTester(obj);
    const pageSizeQuestion = propertyGrid.survey.getPanelByName(category).getQuestionByName("pageSize");
    expect(pageSizeQuestion, obj.getType()).toBeTruthy();
    expect(pageSizeQuestion.title, obj.getType()).toBe(title);
    expect(pageSizeQuestion.description, obj.getType()).toBe(description);
    pageSizeQuestion.value = 5;
    expect(obj.pageSize, obj.getType()).toBe(5);
  };
  const rowsHelp = "Specifies the number of rows displayed on each page of the matrix. `0` disables pagination and displays all rows.";
  checkPageSize(new QuestionMatrixDynamicModel("q1"), "Rows per page", rowsHelp, "rows");
  checkPageSize(new QuestionMatrixDropdownModel("q1"), "Rows per page", rowsHelp, "rows");
  checkPageSize(new QuestionPanelDynamicModel("q1"), "Entries per page",
    "Specifies the number of entries displayed on each page of the panel. `0` disables pagination and displays all entries.", "entries");
  props.forEach(prop => prop.visible = false);
});
test("property grid matrix sets renderTableColCount", () => {
  const question = new QuestionDropdownModel("q1");
  question.choices = [1, 2, 3];
  const propertyGrid = new PropertyGridModelTester(question);
  const choicesQuestion = <QuestionMatrixDynamicModel>propertyGrid.survey.getQuestionByName("choices");
  expect(choicesQuestion.renderTableColCount).toBe(true);
  expect(choicesQuestion.getRootStyle()).toEqual({ "--sd-table-col-count": 2 });
});
