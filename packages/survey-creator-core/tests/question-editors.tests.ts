import { QuestionRatingModel, Event, QuestionCheckboxModel, QuestionMatrixDropdownModel, QuestionSelectBase, MatrixDropdownColumn, Helpers } from "survey-core";
import { MatrixCellWrapperViewModel, MatrixCellWrapperEditSurvey } from "../src/components/matrix-cell";
import { QuestionRatingAdornerViewModel } from "../src/components/question-rating";
import { CreatorTester } from "./creator-tester";
import { SurveyHelper } from "../src/survey-helper";
import { ItemValueWrapperViewModel } from "../src/components/item-value";

test("QuestionRatingAdornerViewModel add/remove items w/o ratingItems", () => {
  const ratingQuestion = new QuestionRatingModel("q1");
  const ratingEditor = new QuestionRatingAdornerViewModel(new CreatorTester(), ratingQuestion, <any>{});

  expect(ratingQuestion.rateMin).toEqual(1);
  expect(ratingQuestion.rateMax).toEqual(5);

  ratingEditor.removeItem(ratingEditor);
  expect(ratingQuestion.rateMin).toEqual(1);
  expect(ratingQuestion.rateMax).toEqual(4);

  ratingEditor.addItem(ratingEditor);
  ratingEditor.addItem(ratingEditor);
  expect(ratingQuestion.rateMin).toEqual(1);
  expect(ratingQuestion.rateMax).toEqual(6);
});

test("QuestionRatingAdornerViewModel add/remove rateValues", () => {
  const ratingQuestion = new QuestionRatingModel("q1");
  ratingQuestion.rateValues = ["item1", "item2", "item3"];
  const ratingEditor = new QuestionRatingAdornerViewModel(new CreatorTester(), ratingQuestion, <any>{});

  expect(ratingQuestion.rateValues).toHaveLength(3);

  ratingEditor.removeItem(ratingEditor);
  expect(ratingQuestion.rateValues).toHaveLength(2);

  ratingEditor.addItem(ratingEditor);
  ratingEditor.addItem(ratingEditor);
  expect(ratingQuestion.rateValues).toHaveLength(4);
  expect(ratingQuestion.rateValues[2].value).toEqual("item3");
  expect(ratingQuestion.rateValues[3].value).toEqual("item4");
});

test("MatrixCellWrapperViewModel select context", () => {
  const creator: any = {
    selectedElement: undefined,
    selectedProperty: undefined,
    selectElement: undefined,
    onElementSelected: new Event()
  };
  creator.selectElement = (element: any, property?: string, focus?: boolean) => {
    creator.selectedElement = element;
    creator.selectedProperty = property;
  };
  const event: any = {
    stopPropagation: () => { }
  };

  let cellWrapper = new MatrixCellWrapperViewModel(creator, null, null, null, null);

  const row = { data: {} };
  cellWrapper.row = row;
  cellWrapper.selectContext(cellWrapper, event);
  expect(creator.selectedElement).toBe(row.data);
  expect(creator.selectedProperty).toBe("rows");

  const column = { getType: () => "itemvalue", locOwner: {}, ownerPropertyName: "columns" };
  cellWrapper.row = undefined;
  cellWrapper.column = column;
  cellWrapper.selectContext(cellWrapper, event);
  expect(creator.selectedElement).toBe(column.locOwner);
  expect(creator.selectedProperty).toBe("columns");

  cellWrapper.row = undefined;
  cellWrapper.column = undefined;
  cellWrapper.templateData = { getType: () => "something" };
  cellWrapper.selectContext(cellWrapper, event);
  expect(creator.selectedElement).toBe(cellWrapper.templateData);
  expect(creator.selectedProperty).toBe(undefined);
});
test("Helpers.isSupportCellEditor", () => {
  expect(SurveyHelper.isSupportCellEditor("text")).toBeFalsy();
  expect(SurveyHelper.isSupportCellEditor("comment")).toBeFalsy();
  expect(SurveyHelper.isSupportCellEditor("file")).toBeFalsy();
  expect(SurveyHelper.isSupportCellEditor("checkbox")).toBeTruthy();
  expect(SurveyHelper.isSupportCellEditor("dropdown")).toBeTruthy();
  expect(SurveyHelper.isSupportCellEditor("radiogroup")).toBeTruthy();
  expect(SurveyHelper.isSupportCellEditor("rating")).toBeTruthy();
  expect(SurveyHelper.isSupportCellEditor("boolean")).toBeTruthy();
});
test("MatrixCellWrapperViewModel.isSupportCellEditor", () => {
  const creator: any = {
    selectedElement: undefined,
    selectedProperty: undefined,
    selectElement: undefined,
    onElementSelected: new Event()
  };
  creator.selectElement = (element: any, property?: string, focus?: boolean) => {
    creator.selectedElement = element;
    creator.selectedProperty = property;
  };
  const event: any = {
    stopPropagation: () => { }
  };

  let cellWrapper = new MatrixCellWrapperViewModel(creator, null, null, null, null);
  expect(cellWrapper.isSupportCellEditor).toBeFalsy();
  const column = new MatrixDropdownColumn("q1");
  cellWrapper = new MatrixCellWrapperViewModel(creator, null, column.templateQuestion, null, null);
  expect(cellWrapper.isSupportCellEditor).toBeTruthy();
  column.cellType = "text";
  cellWrapper = new MatrixCellWrapperViewModel(creator, null, column.templateQuestion, null, null);
  expect(cellWrapper.isSupportCellEditor).toBeFalsy();
  column.cellType = "comment";
  cellWrapper = new MatrixCellWrapperViewModel(creator, null, column.templateQuestion, null, null);
  expect(cellWrapper.isSupportCellEditor).toBeFalsy();
  column.cellType = "dropdown";
  cellWrapper = new MatrixCellWrapperViewModel(creator, null, column.templateQuestion, null, null);
  expect(cellWrapper.isSupportCellEditor).toBeTruthy();
});

test("Special choices editability", (): any => {
  let creator = new CreatorTester();
  creator.JSON = {
    "pages": [
      {
        "name": "page1",
        "elements": [
          {
            "type": "checkbox",
            "name": "q0",
            "choices": [
              "item1",
              "item2"
            ]
          }
        ]
      }
    ]
  };

  const q0 = <QuestionCheckboxModel>creator.survey.getQuestionByName("q0");
  expect(creator.isCanModifyProperty(q0.choices[0], "text")).toBeTruthy();
  expect(creator.isCanModifyProperty(q0.selectAllItem, "text")).toBeFalsy();
  expect(creator.isCanModifyProperty(q0.noneItem, "text")).toBeFalsy();
  expect(creator.isCanModifyProperty(q0.otherItem, "text")).toBeFalsy();

  q0.showSelectAllItem = true;
  expect(creator.isCanModifyProperty(q0.selectAllItem, "text")).toBeTruthy();
  q0.showNoneItem = true;
  expect(creator.isCanModifyProperty(q0.noneItem, "text")).toBeTruthy();
  q0.showOtherItem = true;
  expect(creator.isCanModifyProperty(q0.otherItem, "text")).toBeTruthy();
});

test("Edit matrix cell question", (): any => {
  let creator = new CreatorTester();
  creator.JSON = {
    "elements": [
      {
        "type": "matrixdropdown",
        "name": "q1",
        "columns": [{ name: "column1", cellType: "radiogroup" }],
        "choices": ["item1", "item2"],
        "rows": ["row1", "row2"]
      }
    ]
  };
  let modifiedCounter = 0;
  let stateCounter = 0;
  let type;
  let columnName;
  creator.onModified.add((sender, options) => {
    if (options.type === "MATRIX_CELL_EDITOR") {
      modifiedCounter++;
      type = options.type;
      columnName = options.column.name;
    }
  });
  creator.onStateChanged.add((sender, options) => {
    stateCounter++;
  });
  const matrix = <QuestionMatrixDropdownModel>creator.survey.getQuestionByName("q1");
  let question = matrix.visibleRows[0].cells[0].question;
  let editSurvey = new MatrixCellWrapperEditSurvey(creator, question, matrix.columns[0]);
  const editQuestion = <QuestionSelectBase>editSurvey.question;
  expect(editQuestion.getType()).toEqual("radiogroup");
  expect(editQuestion.inMatrixMode).toBeTruthy();
  let objType = "";
  creator.onCollectionItemAllowOperations.add((sender, options) => {
    objType = options.element.getType();
  });
  editQuestion.choices = [1, 2, 3, 4];
  expect(creator.state).toBeFalsy();
  new ItemValueWrapperViewModel(creator, editQuestion, editQuestion.choices[0]);
  expect(objType).toBe("matrixdropdowncolumn");
  editSurvey.apply();
  expect(matrix.columns[0].choices).toHaveLength(4);
  expect(matrix.columns[0].cellType).toEqual("radiogroup");
  expect(creator.state).toBe("modified");
  expect(modifiedCounter).toBe(1);
  expect(stateCounter).toBeGreaterThan(0);
  expect(type).toBe("MATRIX_CELL_EDITOR");
  expect(columnName).toBe("column1");

  stateCounter = 0;
  question = matrix.visibleRows[0].cells[0].question;
  editSurvey = new MatrixCellWrapperEditSurvey(creator, question, editQuestion.choices[0]);
  editSurvey.apply();
  expect(modifiedCounter).toBe(1);
  expect(stateCounter).toBe(0);
});
test("Edit matrix cell question & selectAll, other and none", (): any => {
  let creator = new CreatorTester();
  creator.JSON = {
    "elements": [
      {
        "type": "matrixdropdown",
        "name": "q1",
        "columns": [{ name: "column1", cellType: "checkbox" }],
        "choices": ["item1", "item2"],
        "rows": ["row1", "row2"]
      }
    ]
  };
  const matrix = <QuestionMatrixDropdownModel>creator.survey.getQuestionByName("q1");
  let question = matrix.visibleRows[0].cells[0].question;
  let editSurvey = new MatrixCellWrapperEditSurvey(creator, question, matrix.columns[0]);
  let editQuestion = <QuestionCheckboxModel>editSurvey.question;
  expect(editQuestion.getType()).toEqual("checkbox");
  editQuestion.showSelectAllItem = true;
  editQuestion.showNoneItem = true;
  editQuestion.showOtherItem = true;
  editSurvey.apply();
  const columnQuestion = <QuestionCheckboxModel>matrix.columns[0].templateQuestion;
  expect(columnQuestion.showSelectAllItem).toBeTruthy();
  expect(columnQuestion.showNoneItem).toBeTruthy();
  expect(columnQuestion.showOtherItem).toBeTruthy();

  question = matrix.visibleRows[0].cells[0].question;
  editSurvey = new MatrixCellWrapperEditSurvey(creator, question, matrix.columns[0]);
  editQuestion = <QuestionCheckboxModel>editSurvey.question;
  expect(editQuestion.showSelectAllItem).toBeTruthy();
  expect(editQuestion.showNoneItem).toBeTruthy();
  expect(editQuestion.showOtherItem).toBeTruthy();
  editQuestion.showSelectAllItem = false;
  editQuestion.showNoneItem = false;
  editQuestion.showOtherItem = false;
  editSurvey.apply();
  expect(columnQuestion.showSelectAllItem).toBeFalsy();
  expect(columnQuestion.showNoneItem).toBeFalsy();
  expect(columnQuestion.showOtherItem).toBeFalsy();
});
test("QuestionRatingAdornerViewModel add rateValues and call onItemValueAdded event", () => {
  const creator = new CreatorTester();
  let valueFromCallback;
  creator.onItemValueAdded.add((sender, options) => {
    valueFromCallback = options.newItem.value;
    options.newItem.value = "newItem1";
    options.newItem.text = "New Item 1";
  });
  const ratingQuestion = new QuestionRatingModel("q1");
  ratingQuestion.rateValues = ["item1", "item2", "item3"];
  const ratingEditor = new QuestionRatingAdornerViewModel(creator, ratingQuestion, <any>{});
  ratingEditor.addItem(ratingEditor);
  expect(ratingQuestion.rateValues).toHaveLength(4);
  expect(valueFromCallback).toEqual("item4");
  expect(ratingQuestion.rateValues[3].value).toEqual("newItem1");
  expect(ratingQuestion.rateValues[3].text).toEqual("New Item 1");
});
test("Edit matrix cell question & showInMultipleColumns, #5750", (): any => {
  let creator = new CreatorTester();
  creator.JSON = {
    "elements": [
      {
        "type": "matrixdropdown",
        "name": "q1",
        "columns": [{ name: "column1", cellType: "checkbox", showInMultipleColumns: true, choices: [1, 2, 3, 4] }],
        "rows": ["row1", "row2"]
      }
    ]
  };
  const matrix = <QuestionMatrixDropdownModel>creator.survey.getQuestionByName("q1");
  let question = matrix.visibleRows[0].cells[0].question;
  let editSurvey = new MatrixCellWrapperEditSurvey(creator, question, matrix.columns[0]);
  let editQuestion = <QuestionCheckboxModel>editSurvey.question;
  expect(editQuestion.getType()).toEqual("checkbox");
  editQuestion.choices = [1, 2, 3, 4, 5];
  editSurvey.apply();
  const columnQuestion = matrix.columns[0];
  expect(columnQuestion.cellType).toEqual("checkbox");
  expect(columnQuestion.showInMultipleColumns).toBeTruthy();
  expect(columnQuestion.choices).toHaveLength(5);
});
test("Edit matrix cell question & showInMultipleColumns, #5750", (): any => {
  const creator = new CreatorTester();
  creator.JSON = {
    "elements": [
      {
        "type": "matrixdropdown",
        "name": "q1",
        "columns": [{ name: "column1", cellType: "checkbox", showNoneItem: true, choices: [1, 2, 3, 4] }],
        "rows": ["row1", "row2"]
      }
    ]
  };
  const matrix = <QuestionMatrixDropdownModel>creator.survey.getQuestionByName("q1");
  creator.selectElement(matrix.columns[0]);
  expect(creator.propertyGrid.getQuestionByName("showNoneItem").value).toBeTruthy();
  let question = matrix.visibleRows[0].cells[0].question;
  let editSurvey = new MatrixCellWrapperEditSurvey(creator, question, matrix.columns[0]);
  let editQuestion = <QuestionCheckboxModel>editSurvey.question;
  expect(editQuestion.getType()).toEqual("checkbox");
  editQuestion.choices = [1, 2];
  editQuestion.showNoneItem = false;
  editSurvey.apply();
  expect(creator.propertyGrid.getQuestionByName("showNoneItem").value).toBeFalsy();
  expect(matrix.columns[0].choices).toHaveLength(2);
});
test("Edit matrix cell question & default cellType, #5976", (): any => {
  const creator = new CreatorTester();
  creator.JSON = {
    "elements": [
      {
        "type": "matrixdropdown",
        "name": "q1",
        "columns": [{ name: "column1" }],
        "rows": ["row1", "row2"],
        choices: [1, 2, 3, 4]
      }
    ]
  };
  const matrix = <QuestionMatrixDropdownModel>creator.survey.getQuestionByName("q1");
  creator.selectElement(matrix.columns[0]);
  let question = matrix.visibleRows[0].cells[0].question;
  let editSurvey = new MatrixCellWrapperEditSurvey(creator, question, matrix.columns[0]);
  let editQuestion = <QuestionCheckboxModel>editSurvey.question;
  expect(editQuestion.getType()).toEqual("dropdown");
  editQuestion.choices = [1, 2];
  editSurvey.apply();
  expect(matrix.columns[0].cellType).toBe("dropdown");
  expect(matrix.columns[0].choices).toHaveLength(2);
});
test("Edit matrix cell question & survey locale", (): any => {
  const creator = new CreatorTester();
  creator.JSON = {
    locale: "de",
    "elements": [
      {
        "type": "matrixdropdown",
        "name": "q1",
        "columns": [{ name: "column1" }],
        "rows": ["row1", "row2"],
        choices: [1, 2, 3, 4]
      }
    ]
  };
  const matrix = <QuestionMatrixDropdownModel>creator.survey.getQuestionByName("q1");
  creator.selectElement(matrix.columns[0]);
  let question = matrix.visibleRows[0].cells[0].question;
  let editSurvey = new MatrixCellWrapperEditSurvey(creator, question, matrix.columns[0]);
  expect(editSurvey.survey.locale).toEqual("de");
});
test("MatrixCellWrapperViewModel shows the column's expression in an Expression cell", () => {
  const creator = new CreatorTester();
  creator.JSON = {
    elements: [{
      type: "matrixdropdown", name: "q1", rows: ["row1"],
      columns: [{ name: "col1", cellType: "text", totalType: "sum" }, { name: "col2", cellType: "expression", totalType: "sum" }]
    }]
  };
  const matrix = <QuestionMatrixDropdownModel>creator.survey.getQuestionByName("q1");
  const row = matrix.visibleRows[0];
  const createWrapper = (cellIndex: number, cellRow = row) => {
    const cell = cellRow.cells[cellIndex];
    return new MatrixCellWrapperViewModel(creator, { cell: cell }, cell.question, cellRow, cell.column);
  };
  const exprCell = createWrapper(1);
  expect(exprCell.isExpressionCell).toBeTruthy();
  expect(exprCell.expressionText).toBe("No expression set");
  expect(exprCell.isExpressionEmpty).toBeTruthy();

  let changes = 0;
  exprCell.registerFunctionOnPropertyValueChanged("expressionText", () => changes++);
  matrix.columns[1].expression = "{row.col1} * 2";
  expect(changes).toBe(1);
  expect(exprCell.expressionText).toBe("{row.col1} * 2");
  expect(exprCell.isExpressionEmpty).toBeFalsy();

  const textCell = createWrapper(0);
  expect(textCell.isExpressionCell).toBeFalsy();
  // the cells of the total row are Expression questions too: they show their totals at runtime
  const totalCell = createWrapper(1, matrix.visibleTotalRow);
  expect(totalCell.isExpressionCell).toBeFalsy();

  exprCell.dispose();
  matrix.columns[1].expression = "{row.col1} * 3";
  expect(changes).toBe(1);
  textCell.dispose();
  totalCell.dispose();
});

test("Matrix Expression column has one editor for all its data rows", () => {
  const creator = new CreatorTester();
  creator.JSON = {
    elements: [{
      type: "matrixdropdown", name: "matrix", rows: ["row1", "row2", "row3"],
      columns: [{ name: "hours", cellType: "text" }, { name: "cost", cellType: "expression", expression: "{row.hours} * 2" }]
    }]
  };
  const matrix = <QuestionMatrixDropdownModel>creator.survey.getQuestionByName("matrix");
  const column = matrix.columns[1];
  const wrappers = matrix.visibleRows.map(row => {
    const cell = row.cells[1];
    return new MatrixCellWrapperViewModel(creator, { cell }, cell.question, row, column);
  });
  expect(wrappers.map(wrapper => wrapper.showExpressionColumnEditor)).toEqual([true, false, false]);
  expect(wrappers[1].expressionColumnBanner).toBeUndefined();
  const banner = wrappers[0].expressionColumnBanner;
  expect(banner.fieldText).toBe("{row.hours} * 2");
  banner.startEditing();
  expect(banner.editor.editorOwner.obj).toBe(column);
  banner.editor.editor.setText("{row.hours} * 3");
  banner.commitEditing();
  expect(column["expression"]).toBe("{row.hours} * 3");
  expect(matrix.visibleRows.map(row => row.cells[1].question["expression"])).toEqual(["{row.hours} * 3", "{row.hours} * 3", "{row.hours} * 3"]);
  expect(banner.fieldText).toBe("{row.hours} * 3");
  creator.undo();
  expect(column["expression"]).toBe("{row.hours} * 2");
  column["expression"] = "";
  expect(banner.fieldText).toBe("No expression set");
  expect(banner.textCss).toContain("svc-expression-banner__text--placeholder");
  banner.startEditing();
  banner.editor.editor.setText("{row.hours} * 4");
  banner.cancelEditing();
  expect(column["expression"]).toBe("");
  wrappers.forEach(wrapper => wrapper.dispose());
  creator.dispose();
});
