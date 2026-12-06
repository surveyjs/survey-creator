import { ExpressionRunner, ConditionRunner, FunctionFactory, MatrixDropdownColumn, QuestionMatrixDynamicModel } from "survey-core";
import { CreatorTester } from "../creator-tester";
import { ExpressionEditorModel } from "../../src/expression-editor/expression-editor";
import { QuestionExpressionEditModel } from "../../src/custom-questions/question-expression-edit";
import { TabTestPlugin } from "../../src/components/tabs/test-plugin";
import { getExpressionResultData } from "../../src/utils/survey-data";

export * from "../../src/property-grid/condition-survey";
// registers the property grid's expression and condition editors
export * from "../../src/property-grid/condition";

const json = {
  elements: [
    { type: "text", name: "age", inputType: "number", defaultValue: 5 },
    { type: "text", name: "q1" },
    { type: "radiogroup", name: "fruit", choices: ["apple", "banana"] },
    {
      type: "matrixdynamic", name: "m", rowCount: 1, defaultValue: [{ price: 10 }],
      columns: [{ name: "price", cellType: "text" }, { name: "qty", cellType: "text" }]
    },
    {
      type: "paneldynamic", name: "kids", panelCount: 1, defaultValue: [{ kidAge: 7 }],
      templateElements: [{ type: "text", name: "kidAge" }, { type: "text", name: "kidName" }]
    }
  ]
};
function createCreator(): CreatorTester {
  const creator = new CreatorTester();
  creator.JSON = json;
  return creator;
}
function createEditor(creator: CreatorTester, obj: any, propertyName: string): ExpressionEditorModel {
  return new ExpressionEditorModel({ survey: creator.survey, obj: obj, propertyName: propertyName,
    isCondition: propertyName.toLowerCase().indexOf("if") > 0, options: creator });
}
// Types the text with the caret at its end, then presses Ctrl+Space
function openWith(editor: ExpressionEditorModel, text: string): void {
  editor.setText(text, text.length);
  editor.onKeyDown({ key: " ", ctrlKey: true });
}
function runPreview(creator: CreatorTester, values: { [name: string]: any }, variables?: { [name: string]: any }): void {
  creator.switchTab("test");
  const survey = (<TabTestPlugin>creator.getPlugin("test")).model.survey;
  Object.keys(values).forEach(name => survey.setValue(name, values[name]));
  Object.keys(variables || {}).forEach(name => survey.setVariable(name, variables[name]));
  creator.switchTab("designer");
}

describe("expression editor: the result in the suggestions", () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  test("uses the data of the last Preview run", () => {
    const creator = createCreator();
    runPreview(creator, { age: 30 }, { bonus: 2 });
    const editor = createEditor(creator, creator.survey.getQuestionByName("q1"), "defaultValueExpression");
    openWith(editor, "{age} + {bonus} ");
    expect(editor.isSuggestionsVisible).toBe(true);
    expect(editor.resultText).toBe("Result: 32");
    editor.dispose();
  });
  test("uses the default answers when Preview hasn't run", () => {
    const creator = createCreator();
    const editor = createEditor(creator, creator.survey.getQuestionByName("q1"), "visibleIf");
    openWith(editor, "{age} > 3 ");
    expect(editor.resultText).toBe("Result with default answers: true");
    openWith(editor, "{age} > 6 ");
    expect(editor.resultText).toBe("Result with default answers: false");
    editor.dispose();
  });
  test("the Preview data is kept for the survey it was taken from", () => {
    const creator = createCreator();
    runPreview(creator, { age: 30 });
    const plugin = creator.getPlugin<TabTestPlugin>("test");
    expect(plugin.getPreviewDataForExpressionEditor().data.age).toBe(30);
    creator.JSON = json;
    expect(plugin.getPreviewDataForExpressionEditor()).toBeUndefined();
    const editor = createEditor(creator, creator.survey.getQuestionByName("q1"), "defaultValueExpression");
    openWith(editor, "{age} ");
    expect(editor.resultText).toBe("Result with default answers: 5");
    editor.dispose();
  });
  test("a disposed test plugin doesn't hear a new designer survey", () => {
    const creator = createCreator();
    runPreview(creator, { age: 30 });
    const plugin = creator.getPlugin<TabTestPlugin>("test");
    plugin.dispose();
    creator.JSON = json;
    expect(plugin.getPreviewDataForExpressionEditor().data.age).toBe(30);
  });
  test("getExpressionResultData copies the data and the variables", () => {
    const creator = createCreator();
    creator.survey.setVariable("bonus", { n: 2 });
    const res = getExpressionResultData(creator.survey);
    expect(res.data.age).toBe(5);
    expect(res.variables.bonus).toEqual({ n: 2 });
    expect(res.variables.bonus).not.toBe(creator.survey.getVariable("bonus"));
  });
  test("calculated values: computed by the designer survey for the default answers, by Preview for its data", () => {
    const creator = new CreatorTester();
    creator.JSON = {
      calculatedValues: [{ name: "double", expression: "{age} * 2" }],
      elements: [{ type: "text", name: "age", inputType: "number", defaultValue: 5 }, { type: "text", name: "q1" }]
    };
    const editor = createEditor(creator, creator.survey.getQuestionByName("q1"), "defaultValueExpression");
    openWith(editor, "{double} + 1 ");
    expect(editor.resultText).toBe("Result with default answers: 11");
    editor.dispose();
    runPreview(creator, { age: 30 });
    const previewEditor = createEditor(creator, creator.survey.getQuestionByName("q1"), "defaultValueExpression");
    openWith(previewEditor, "{double} + 1 ");
    expect(previewEditor.resultText).toBe("Result: 61");
    previewEditor.dispose();
  });
  test("a matrix column's condition runs with the first row", () => {
    const creator = createCreator();
    const matrix = <QuestionMatrixDynamicModel>creator.survey.getQuestionByName("m");
    const column: MatrixDropdownColumn = matrix.getColumnByName("qty");
    const editor = createEditor(creator, column, "visibleIf");
    openWith(editor, "{row.price} > 5 ");
    expect(editor.resultText).toBe("Result with default answers: true");
    openWith(editor, "{row.price} ");
    expect(editor.resultText).toBe("Result with default answers: false");
    editor.dispose();
    runPreview(creator, { m: [{ price: 3 }] });
    const previewEditor = createEditor(creator, (<QuestionMatrixDynamicModel>creator.survey.getQuestionByName("m")).getColumnByName("qty"), "visibleIf");
    openWith(previewEditor, "{row.price} > 5 ");
    expect(previewEditor.resultText).toBe("Result: false");
    previewEditor.dispose();
  });
  test("a dynamic panel's template question runs with the first panel", () => {
    const creator = createCreator();
    const kids: any = creator.survey.getQuestionByName("kids");
    const kidName = kids.template.getQuestionByName("kidName");
    const editor = createEditor(creator, kidName, "defaultValueExpression");
    openWith(editor, "{panel.kidAge} * 2 ");
    expect(editor.resultText).toBe("Result with default answers: 14");
    editor.dispose();
  });
  test("an item condition runs with the first item", () => {
    const creator = createCreator();
    const editor = createEditor(creator, creator.survey.getQuestionByName("fruit"), "choicesVisibleIf");
    openWith(editor, "{item} = 'apple' ");
    expect(editor.resultText).toBe("Result with default answers: true");
    editor.dispose();
  });
  test("matrix row, column and total expressions run with the context the runtime gives them", () => {
    const creator = new CreatorTester();
    creator.JSON = {
      elements: [
        {
          type: "matrixdropdown", name: "md", rows: ["r1", "r2"], defaultValue: { r1: { price: 10 }, r2: { price: 5 } },
          columns: [
            { name: "price", cellType: "text", totalType: "sum" },
            { name: "size", cellType: "dropdown", choices: ["s", "m"] }
          ],
          detailPanelMode: "underRow", detailElements: [{ type: "text", name: "note" }]
        }
      ]
    };
    const matrix: any = creator.survey.getQuestionByName("md");
    const check = (obj: any, propertyName: string, text: string, expected: string): void => {
      const editor = createEditor(creator, obj, propertyName);
      openWith(editor, text);
      expect(editor.resultText, propertyName + ": " + text).toBe("Result with default answers: " + expected);
      editor.dispose();
    };
    check(matrix, "rowsVisibleIf", "{row.price} > 5 ", "true");
    check(matrix, "columnsVisibleIf", "{item} = 'price' ", "true");
    check(matrix.getColumnByName("price"), "totalExpression", "{row.price} ", "15");
    check(matrix.getColumnByName("size"), "choicesVisibleIf", "{item} = 's' ", "true");
    check(matrix.detailPanel.getQuestionByName("note"), "defaultValueExpression", "{row.price} ", "10");
  });
  test("a total expression reads the totals of the column's totalExpression, and the totals before it", () => {
    const creator = new CreatorTester();
    creator.JSON = {
      elements: [
        {
          type: "matrixdynamic", name: "m", rowCount: 2, defaultValue: [{ a: 1 }, { a: 4 }],
          columns: [
            { name: "a", cellType: "text", totalType: "sum" },
            { name: "b", cellType: "text", totalExpression: "sumInArray({matrix}, 'a') * 2" },
            { name: "c", cellType: "text", totalExpression: "{row.a} + {row.b}" },
            { name: "d", cellType: "text", totalType: "max" }
          ]
        }
      ]
    };
    const matrix: any = creator.survey.getQuestionByName("m");
    const check = (text: string, expected: string): void => {
      const editor = createEditor(creator, matrix.getColumnByName("d"), "totalExpression");
      openWith(editor, text);
      expect(editor.resultText, text).toBe("Result with default answers: " + expected);
      editor.dispose();
    };
    check("{row.b} ", "10");
    check("{row.c} ", "15");
    check("{row.a} ", "5");
    check("sumInArray({matrix}, 'a') * 2 ", "10");
    // d has no values: no total, as in a running survey
    check("{row} ", "{\"a\":5,\"b\":10,\"c\":15}");
  });
  test("a column's item condition runs with the first choice its author listed, or the matrix's first one", () => {
    const creator = new CreatorTester();
    creator.JSON = {
      elements: [
        {
          type: "matrixdynamic", name: "m", rowCount: 1, choices: [1, 2, 3],
          columns: [
            { name: "other", cellType: "dropdown", showOtherItem: true },
            { name: "sorted", cellType: "dropdown", choices: ["x", "y"], choicesOrder: "desc", showNoneItem: true }
          ]
        }
      ]
    };
    const matrix: any = creator.survey.getQuestionByName("m");
    const check = (columnName: string, text: string): void => {
      const editor = createEditor(creator, matrix.getColumnByName(columnName), "choicesVisibleIf");
      openWith(editor, text);
      expect(editor.resultText, columnName + ": " + text).toBe("Result with default answers: true");
      editor.dispose();
    };
    check("other", "{item} = 1 ");
    check("sorted", "{item} = 'x' ");
  });
  test("the survey isn't copied; its answers are read once per focus", () => {
    const creator = createCreator();
    const editor = createEditor(creator, creator.survey.getQuestionByName("q1"), "defaultValueExpression");
    const toJSON = vi.spyOn(creator.survey, "toJSON");
    const reads = vi.spyOn(creator.survey, "getVariableNames");
    openWith(editor, "age ");
    editor.closeSuggestions();
    openWith(editor, "age + agent ");
    editor.closeSuggestions();
    expect(editor.resultText).toBeFalsy();
    expect(reads).toHaveBeenCalledTimes(1);
    // the input is focused again: the survey may have changed since
    editor.invalidateLists();
    openWith(editor, "age ");
    expect(reads).toHaveBeenCalledTimes(2);
    editor.releaseResultValues();
    openWith(editor, "age + 1 ");
    expect(reads).toHaveBeenCalledTimes(3);
    expect(toJSON).not.toHaveBeenCalled();
    editor.dispose();
  });
  test("a pending run is dropped on dispose, read-only and a hide from outside", () => {
    vi.useFakeTimers();
    const creator = createCreator();
    const runs = vi.spyOn(ExpressionRunner.prototype, "runContext");
    const editor = createEditor(creator, creator.survey.getQuestionByName("q1"), "defaultValueExpression");
    openWith(editor, "{age} + a");
    expect(runs).toHaveBeenCalledTimes(1);
    editor.setText("{age} + ag", 10);
    editor.suggestionsPopup.hide();
    expect(editor.isSuggestionsVisible).toBe(false);
    expect(editor.resultText).toBeFalsy();
    openWith(editor, "{age} + a");
    editor.setText("{age} + ag", 10);
    editor.readOnly = true;
    expect(editor.resultText).toBeFalsy();
    editor.readOnly = false;
    openWith(editor, "{age} + a");
    editor.setText("{age} + ag", 10);
    editor.dispose();
    vi.advanceTimersByTime(1000);
    expect(runs).toHaveBeenCalledTimes(3);
  });
  test("the survey's own expressions don't run; long values are cut; nested data keeps its keys", () => {
    const ownRun = vi.fn();
    FunctionFactory.Instance.register("throwOwnFunc", () => {
      ownRun();
      throw new Error("failed");
    });
    try {
      const creator = new CreatorTester();
      creator.JSON = { elements: [{ type: "text", name: "q1" }, { type: "expression", name: "e1", expression: "throwOwnFunc()" }] };
      ownRun.mockClear();
      const editor = createEditor(creator, creator.survey.getQuestionByName("q1"), "defaultValueExpression");
      openWith(editor, "1 + 1 ");
      expect(editor.isSuggestionsVisible).toBe(true);
      expect(editor.resultText).toBe("Result with default answers: 2");
      expect(ownRun).not.toHaveBeenCalled();
      editor.dispose();
    } finally {
      FunctionFactory.Instance.unregister("throwOwnFunc");
    }
    const creator = new CreatorTester();
    creator.JSON = {
      elements: [
        { type: "text", name: "long", defaultValue: "x".repeat(300) },
        { type: "multipletext", name: "mt", items: [{ name: "surveyId" }, { name: "b" }], defaultValue: { surveyId: 1, b: 2 } }
      ]
    };
    const editor = createEditor(creator, creator.survey.getQuestionByName("long"), "defaultValueExpression");
    openWith(editor, "{long} ");
    expect(editor.resultText.length).toBeLessThan(140);
    expect(editor.resultText.endsWith(String.fromCharCode(0x2026))).toBe(true);
    openWith(editor, "{mt.surveyId} ");
    expect(editor.resultText).toBe("Result with default answers: 1");
    editor.dispose();
  });
  test("an async function isn't run", () => {
    const run = vi.fn();
    FunctionFactory.Instance.register("asyncResultFunc", function () {
      run();
      this.returnResult(1);
    }, true);
    try {
      const creator = createCreator();
      const editor = createEditor(creator, creator.survey.getQuestionByName("q1"), "defaultValueExpression");
      openWith(editor, "asyncResultFunc() ");
      expect(editor.resultText).toBe("Result: computed when the survey runs");
      expect(run).not.toHaveBeenCalled();
      editor.dispose();
    } finally {
      FunctionFactory.Instance.unregister("asyncResultFunc");
    }
  });
  test("a throwing function shows an error and logs nothing", () => {
    FunctionFactory.Instance.register("throwResultFunc", () => {
      throw new Error("failed");
    });
    const logs = ["log", "warn", "error", "info"].map(name => vi.spyOn(console, <any>name).mockImplementation(() => {}));
    try {
      const creator = createCreator();
      const editor = createEditor(creator, creator.survey.getQuestionByName("q1"), "defaultValueExpression");
      openWith(editor, "throwResultFunc() ");
      expect(editor.resultText).toBe("Result: error");
      openWith(editor, "unknownResultFunc() ");
      expect(editor.resultText).toBe("Result: error");
      logs.forEach(spy => expect(spy).not.toHaveBeenCalled());
      editor.dispose();
    } finally {
      FunctionFactory.Instance.unregister("throwResultFunc");
    }
  });
  test("the designer survey doesn't change", () => {
    const creator = createCreator();
    runPreview(creator, { age: 30, q1: "a" }, { bonus: 2 });
    const survey = creator.survey;
    const data = JSON.stringify(survey.data);
    const surveyJson = JSON.stringify(creator.JSON);
    const variables = survey.getVariableNames().slice();
    const matrix = <QuestionMatrixDynamicModel>survey.getQuestionByName("m");
    const editor = createEditor(creator, matrix.getColumnByName("qty"), "defaultValueExpression");
    // the expression runs outside any survey: a function gets none to write to
    const surveys: Array<any> = [];
    FunctionFactory.Instance.register("writeResultFunc", function () {
      surveys.push(this.survey);
      if (!!this.survey)this.survey.setValue("q1", "changed");
      return 1;
    });
    try {
      openWith(editor, "writeResultFunc() + {row.price} ");
      expect(editor.resultText).toBe("Result: 11");
      expect(surveys).toEqual([undefined]);
    } finally {
      FunctionFactory.Instance.unregister("writeResultFunc");
    }
    editor.closeSuggestions();
    expect(JSON.stringify(survey.data)).toBe(data);
    expect(JSON.stringify(creator.JSON)).toBe(surveyJson);
    expect(survey.getVariableNames()).toEqual(variables);
    editor.dispose();
  });
  test("runs once per opening and once per settled text change", () => {
    vi.useFakeTimers();
    const creator = createCreator();
    const editor = createEditor(creator, creator.survey.getQuestionByName("q1"), "defaultValueExpression");
    const runs: Array<string> = [];
    const runContext = ExpressionRunner.prototype.runContext;
    vi.spyOn(ExpressionRunner.prototype, "runContext").mockImplementation(function (...args: Array<any>) {
      runs.push(this.expression);
      return runContext.apply(this, args);
    });
    openWith(editor, "{age} + a");
    expect(editor.isSuggestionsVisible).toBe(true);
    expect(runs).toEqual(["{age} + a"]);
    // typing on in the same list: nothing runs until the text settles
    editor.setText("{age} + ag", 10);
    editor.setText("{age} + age", 11);
    expect(editor.isSuggestionsVisible).toBe(true);
    expect(runs).toEqual(["{age} + a"]);
    vi.advanceTimersByTime(1000);
    expect(runs).toEqual(["{age} + a", "{age} + age"]);
    // the caret moves, the text is the same: nothing runs
    editor.setCaret(9);
    vi.advanceTimersByTime(1000);
    expect(runs).toHaveLength(2);
    // closed: a pending run is dropped and the line goes
    editor.setText("{age} + ages", 12);
    editor.closeSuggestions();
    vi.advanceTimersByTime(1000);
    expect(runs).toHaveLength(2);
    expect(editor.resultText).toBeFalsy();
    editor.dispose();
  });
  test("no line when the text doesn't parse, the list is closed, the editor is read-only or syntax checks are off", () => {
    const creator = createCreator();
    const editor = createEditor(creator, creator.survey.getQuestionByName("q1"), "visibleIf");
    const runs = vi.spyOn(ConditionRunner.prototype, "runContext");
    openWith(editor, "{age} > ");
    expect(editor.isSuggestionsVisible).toBe(true);
    expect(editor.resultText).toBeFalsy();
    expect(runs).not.toHaveBeenCalled();
    editor.setText("{age} > 1 ", 10);
    expect(editor.isSuggestionsVisible).toBe(false);
    expect(editor.resultText).toBeFalsy();
    creator.expressionsValidateSyntax = false;
    openWith(editor, "{age} > 1 ");
    expect(editor.isSuggestionsVisible).toBe(true);
    expect(editor.resultText).toBeFalsy();
    creator.expressionsValidateSyntax = true;
    openWith(editor, "{age} > 1 ");
    expect(editor.resultText).toBe("Result with default answers: true");
    editor.readOnly = true;
    expect(editor.resultText).toBeFalsy();
    expect(editor.requestSuggestions()).toBe(false);
    expect(editor.resultText).toBeFalsy();
    editor.dispose();
  });
  test("values: text, empty, arrays", () => {
    const creator = createCreator();
    const editor = createEditor(creator, creator.survey.getQuestionByName("age"), "defaultValueExpression");
    openWith(editor, "'abc' ");
    expect(editor.resultText).toBe("Result with default answers: 'abc'");
    openWith(editor, "{q1} ");
    expect(editor.resultText).toBe("Result with default answers: empty");
    openWith(editor, "[1, 'a'] ");
    expect(editor.resultText).toBe("Result with default answers: [1,\"a\"]");
    editor.dispose();
  });
  test("the property grid's expression editor shows the line", () => {
    const creator = createCreator();
    creator.selectQuestionByName("q1");
    const question = <QuestionExpressionEditModel>creator.propertyGrid.getQuestionByName("visibleIf");
    const editor = question.ensureEditor();
    question.onInput({ target: { value: "{age} = 5 ", selectionStart: 10, selectionEnd: 10 } });
    question.onEditorKeyDown({ key: " ", ctrlKey: true, preventDefault: () => {}, stopPropagation: () => {} });
    expect(editor.isSuggestionsVisible).toBe(true);
    expect(editor.resultText).toBe("Result with default answers: true");
  });
});
