import { QuestionAdornerViewModel } from "../src/components/question";
import { Serializer } from "survey-core";
import { CreatorTester } from "./creator-tester";
import { onTestFinished, vi } from "vitest";
import { ExpressionEditorModel } from "../src/expression-editor/expression-editor";
import { ExpressionBannerModel } from "../src/components/expression-banner";
import { TabDesignerPlugin } from "../src/components/tabs/designer-plugin";

// In-place editing of an Expression question's expression in its banner
function createExpressionAdorner(json: any, name: string = "q1"): { creator: CreatorTester, question: any, adorner: QuestionAdornerViewModel } {
  const creator = new CreatorTester();
  creator.JSON = json;
  const question = creator.survey.getQuestionByName(name);
  const adorner = new QuestionAdornerViewModel(creator, question, <any>undefined);
  return { creator, question, adorner };
}
function typeInExpressionEditor(adorner: QuestionAdornerViewModel, text: string): void {
  adorner.expressionBanner.editor.onInput({ target: { value: text, selectionStart: text.length } });
}
function useFakeFocusTimers(): void {
  // selecting the question starts the focus timers of the creator and the grid: they must not run after the test
  vi.useFakeTimers();
  onTestFinished(() => {
    vi.clearAllTimers();
    vi.useRealTimers();
  });
}
test("Expression question: the banner shows a placeholder when the expression is empty", (): any => {
  const creator = new CreatorTester();
  creator.JSON = { elements: [{ type: "expression", name: "q1" }] };
  const q1 = creator.survey.getQuestionByName("q1");
  const adorner = new QuestionAdornerViewModel(creator, q1, <any>undefined);
  expect(adorner.isBannerShowing).toBe(true);
  const params = adorner.createBannerParams();
  expect(params.text).toBe("No expression set");
  expect(params.expression.fieldText).toBe("No expression set");
});
test("Expression question: the banner shortens long and multiline expressions", (): any => {
  const creator = new CreatorTester();
  const longExpression = "iif({q1} > 10, " + "{a} + ".repeat(30) + "{b}, 0)";
  creator.JSON = { elements: [{ type: "expression", name: "q1", expression: "iif({a} > 1,\n    {b},\n\t{c})" }] };
  const q1 = creator.survey.getQuestionByName("q1");
  const adorner = new QuestionAdornerViewModel(creator, q1, <any>undefined);
  expect(adorner.createBannerParams().text).toBe("iif({a} > 1, {b}, {c})");
  q1.expression = longExpression;
  const text = adorner.createBannerParams().text;
  expect(longExpression.length > 100).toBe(true);
  expect(text.length).toBe(100);
  expect(text).toBe(longExpression.substring(0, 97) + "...");
});
test("Expression question: the banner field shows the whole expression, up to the editor's max rows", (): any => {
  const creator = new CreatorTester();
  const longExpression = "iif({q1} > 10, " + "{a} + ".repeat(30) + "{b}, 0)";
  creator.JSON = { elements: [{ type: "expression", name: "q1", expression: "iif({a} > 1,\n    {b},\n\t{c})" }] };
  const q1 = creator.survey.getQuestionByName("q1");
  const adorner = new QuestionAdornerViewModel(creator, q1, <any>undefined);
  // the field keeps the line breaks, as the editor does: the text stays in place when the editor opens
  expect(adorner.createBannerParams().expression.fieldText).toBe("iif({a} > 1,\n    {b},\n\t{c})");
  let changedCount = 0;
  adorner.expressionBanner.registerFunctionOnPropertyValueChanged("fieldText", () => changedCount++);
  q1.expression = longExpression;
  expect(changedCount).toBe(1);
  expect(adorner.createBannerParams().expression.fieldText).toBe(longExpression);
  adorner.expressionBanner.startEditing();
  expect(adorner.expressionBanner.editor.editor.text).toBe(longExpression);
  expect(adorner.createBannerParams().expression.fieldMaxRows).toBe(adorner.expressionBanner.editor.maxRows);
  expect(adorner.expressionBanner.editor.maxRows).toBe(10);
  adorner.expressionBanner.cancelEditing();

  // a string literal's line break: the editor's \n escape
  q1.expression = "'a\nb'";
  expect(adorner.createBannerParams().expression.fieldText).toBe("'a\\nb'");
});
test("Expression question: the banner field is not editable when the expression property is hidden or the creator is read-only", (): any => {
  const creator = new CreatorTester();
  let canShowExpression = false;
  creator.onPropertyShowing.add((_, options) => {
    if (options.property.name === "expression") options.show = canShowExpression;
  });
  creator.JSON = { elements: [{ type: "expression", name: "q1", expression: "1 + 1" }] };
  const q1 = creator.survey.getQuestionByName("q1");
  const adorner = new QuestionAdornerViewModel(creator, q1, <any>undefined);
  let params = adorner.createBannerParams();
  expect(adorner.isBannerShowing).toBe(true);
  expect(params.text).toBe("1 + 1");
  expect(params.expression.canEdit()).toBe(false);

  canShowExpression = true;
  expect(adorner.expressionBanner.canEdit()).toBe(true);

  creator.removeSidebar = true;
  expect(adorner.expressionBanner.canEdit()).toBe(false);
  creator.removeSidebar = false;
  expect(adorner.expressionBanner.canEdit()).toBe(true);

  creator.readOnly = true;
  params = adorner.createBannerParams();
  expect(params.text).toBe("1 + 1");
  expect(params.expression.canEdit()).toBe(false);
});
test("Expression question: the banner field is not editable while the sidebar is disabled", (): any => {
  const creator = new CreatorTester();
  creator.JSON = { elements: [{ type: "text", name: "q1" }, { type: "expression", name: "q2", expression: "1 + 1" }] };
  const q1 = creator.survey.getQuestionByName("q1");
  const q2 = creator.survey.getQuestionByName("q2");
  creator.selectElement(q1);
  const adorner = new QuestionAdornerViewModel(creator, q2, <any>undefined);
  creator.setSidebarEnabled(false);
  expect(creator.showSidebar).toBe(false);
  const params = adorner.createBannerParams();
  expect(params.text).toBe("1 + 1");
  expect(params.expression.canEdit()).toBe(false);
  adorner.expressionBanner.startEditing();
  expect(adorner.expressionBanner.isEditing).toBe(false);
  expect(creator.showSidebar).toBe(false);
  expect(creator.selectedElementName).toBe("q1");

  creator.setSidebarEnabled(true);
  expect(adorner.expressionBanner.canEdit()).toBe(true);
});
test("Expression question: the banner field is not editable when the expression cannot be modified", (): any => {
  const creator = new CreatorTester();
  let expressionReadOnly = true;
  let allowEdit = true;
  creator.onPropertyGetReadOnly.add((_, options) => {
    if (options.property.name === "expression") options.readOnly = expressionReadOnly;
  });
  creator.onElementAllowOperations.add((_, options) => {
    options.allowEdit = allowEdit;
  });
  creator.JSON = { elements: [{ type: "expression", name: "q1", expression: "1 + 1" }] };
  const q1 = creator.survey.getQuestionByName("q1");
  const adorner = new QuestionAdornerViewModel(creator, q1, <any>undefined);
  expect(adorner.expressionBanner.canEdit()).toBe(false);

  expressionReadOnly = false;
  expect(adorner.expressionBanner.canEdit()).toBe(true);

  allowEdit = false;
  expect(adorner.expressionBanner.canEdit()).toBe(false);
});
test("Expression question: the banner field is not editable when the expression property is invisible or read-only in metadata", (): any => {
  const prop = Serializer.findProperty("expression", "expression");
  const { visible, readOnly } = prop;
  onTestFinished(() => {
    prop.visible = visible;
    prop.readOnly = readOnly;
  });
  const creator = new CreatorTester();
  creator.JSON = { elements: [{ type: "text", name: "q1" }, { type: "expression", name: "q2", expression: "1 + 1" }] };
  const q1 = creator.survey.getQuestionByName("q1");
  const q2 = creator.survey.getQuestionByName("q2");
  creator.selectElement(q1);
  const adorner = new QuestionAdornerViewModel(creator, q2, <any>undefined);
  expect(adorner.expressionBanner.canEdit()).toBe(true);

  prop.visible = false;
  let params = adorner.createBannerParams();
  expect(params.text).toBe("1 + 1");
  expect(params.expression.canEdit()).toBe(false);
  adorner.expressionBanner.startEditing();
  expect(adorner.expressionBanner.isEditing).toBe(false);
  expect(creator.selectedElementName).toBe("q1");

  prop.visible = true;
  prop.readOnly = true;
  params = adorner.createBannerParams();
  expect(params.text).toBe("1 + 1");
  expect(params.expression.canEdit()).toBe(false);
  adorner.expressionBanner.startEditing();
  expect(adorner.expressionBanner.isEditing).toBe(false);
  expect(creator.selectedElementName).toBe("q1");

  prop.readOnly = false;
  expect(adorner.expressionBanner.canEdit()).toBe(true);
});
test("Expression question: the banner field follows the expression property's visibleIf and enableIf", (): any => {
  useFakeFocusTimers();
  const prop = Serializer.findProperty("expression", "expression");
  const { visibleIf, enableIf, overridingProperty } = prop;
  onTestFinished(() => {
    prop.visibleIf = visibleIf;
    prop.enableIf = enableIf;
    prop.overridingProperty = overridingProperty;
  });
  let isVisible = true;
  let isEnabled = true;
  let checkedObj: any;
  prop.visibleIf = (obj: any): boolean => { checkedObj = obj; return isVisible; };
  prop.enableIf = (obj: any): boolean => { checkedObj = obj; return isEnabled; };
  const creator = new CreatorTester();
  creator.JSON = { elements: [{ type: "text", name: "q1" }, { type: "expression", name: "q2", expression: "1 + 1" }] };
  const q1 = creator.survey.getQuestionByName("q1");
  const q2 = creator.survey.getQuestionByName("q2");
  creator.selectElement(q1);
  const adorner = new QuestionAdornerViewModel(creator, q2, <any>undefined);
  expect(adorner.expressionBanner.canEdit()).toBe(true);
  expect(checkedObj).toBe(q2);

  isVisible = false;
  expect(adorner.expressionBanner.canEdit()).toBe(false);
  adorner.expressionBanner.startEditing();
  expect(adorner.expressionBanner.isEditing).toBe(false);
  expect(creator.selectedElementName).toBe("q1");

  isVisible = true;
  isEnabled = false;
  expect(adorner.expressionBanner.canEdit()).toBe(false);
  adorner.expressionBanner.startEditing();
  expect(adorner.expressionBanner.isEditing).toBe(false);
  expect(creator.selectedElementName).toBe("q1");

  isEnabled = true;
  expect(adorner.expressionBanner.canEdit()).toBe(true);

  // a set overriding property disables the editor in the property grid
  prop.overridingProperty = "readOnly";
  q2.readOnly = true;
  expect(adorner.expressionBanner.canEdit()).toBe(false);
  q2.readOnly = false;
  expect(adorner.expressionBanner.canEdit()).toBe(true);

  adorner.expressionBanner.startEditing();
  expect(adorner.expressionBanner.isEditing).toBe(true);
  expect(creator.selectedElementName).toBe("q2");

  // the property became disabled while editing: the typed text is dropped
  typeInExpressionEditor(adorner, "2 + 2");
  isEnabled = false;
  adorner.expressionBanner.commitEditing();
  expect(adorner.expressionBanner.isEditing).toBe(false);
  expect(q2.expression).toBe("1 + 1");
});
test("Expression question: the banner shows an expression stored as a number", (): any => {
  const creator = new CreatorTester();
  creator.JSON = { elements: [{ type: "expression", name: "q1", expression: 5 }] };
  const q1 = creator.survey.getQuestionByName("q1");
  const adorner = new QuestionAdornerViewModel(creator, q1, <any>undefined);
  expect(adorner.createBannerParams().text).toBe("5");
});
test("Expression question: clicking the banner field starts the edit mode, a commit makes one undo step", (): any => {
  useFakeFocusTimers();
  const { creator, question, adorner } = createExpressionAdorner({
    elements: [{ type: "text", name: "a" }, { type: "expression", name: "q1", expression: "{a} + 1" }]
  });
  let modifiedCount = 0;
  creator.onModified.add(() => modifiedCount++);
  const changing: Array<string> = [];
  creator.onBeforePropertyChanged.add((_, options) => {
    if (options.propertyName === "expression") changing.push(options.oldValue + " -> " + options.newValue);
  });
  expect(creator.undoRedoManager.canUndo()).toBe(false);
  let params = adorner.createBannerParams();
  expect(params.expression).toBe(adorner.expressionBanner);
  expect(params.expression.editor).toBeFalsy();
  expect(adorner.expressionBanner.isEditing).toBe(false);

  adorner.expressionBanner.startEditing();
  expect(adorner.expressionBanner.isEditing).toBe(true);
  // the element is selected too, without taking the focus
  expect(creator.selectedElementName).toBe("q1");
  const editor = adorner.expressionBanner.editor;
  expect(editor.getType()).toBe("expressionedit");
  expect(editor.editorOwner.obj).toBe(question);
  expect(editor.editorOwner.propertyName).toBe("expression");
  expect(editor.editor.text).toBe("{a} + 1");
  params = adorner.createBannerParams();
  expect(params.expression.editor).toBe(editor);
  // a second start keeps the same editor
  adorner.expressionBanner.startEditing();
  expect(adorner.expressionBanner.editor).toBe(editor);

  typeInExpressionEditor(adorner, "{a} * 2");
  // nothing is written while the user types
  expect(question.expression).toBe("{a} + 1");
  expect(modifiedCount).toBe(0);
  adorner.expressionBanner.commitEditing();
  expect(adorner.expressionBanner.isEditing).toBe(false);
  expect(editor.isDisposed).toBe(true);
  expect(question.expression).toBe("{a} * 2");
  expect(adorner.createBannerParams().text).toBe("{a} * 2");
  expect(modifiedCount).toBe(1);
  expect(changing).toEqual(["{a} + 1 -> {a} * 2"]);

  creator.undo();
  expect(question.expression).toBe("{a} + 1");
  expect(adorner.createBannerParams().text).toBe("{a} + 1");
  expect(creator.undoRedoManager.canUndo()).toBe(false);
});
test("Expression question: the in-place commit takes the value onBeforePropertyChanged sets and skips an unchanged text", (): any => {
  useFakeFocusTimers();
  const { creator, question, adorner } = createExpressionAdorner({ elements: [{ type: "expression", name: "q1", expression: "1 + 1" }] });
  let modifiedCount = 0;
  creator.onModified.add(() => modifiedCount++);
  adorner.expressionBanner.startEditing();
  adorner.expressionBanner.commitEditing();
  expect(modifiedCount).toBe(0);
  expect(creator.undoRedoManager.canUndo()).toBe(false);

  creator.onBeforePropertyChanged.add((_, options) => {
    if (options.propertyName === "expression") options.newValue = options.newValue + " + 0";
  });
  adorner.expressionBanner.startEditing();
  typeInExpressionEditor(adorner, "2");
  adorner.expressionBanner.commitEditing();
  expect(question.expression).toBe("2 + 0");
  expect(modifiedCount).toBe(1);
});
test("Expression question: the in-place editor keeps the \\n escapes of the property grid", (): any => {
  useFakeFocusTimers();
  const { question, adorner } = createExpressionAdorner({ elements: [{ type: "expression", name: "q1" }] });
  question.expression = "'a\nb'";
  adorner.expressionBanner.startEditing();
  expect(adorner.expressionBanner.editor.editor.text).toBe("'a\\nb'");
  typeInExpressionEditor(adorner, "'c\\td'");
  adorner.expressionBanner.commitEditing();
  expect(question.expression).toBe("'c\td'");
});
test("Expression question: Esc cancels the in-place edit with no undo step and no change event", (): any => {
  useFakeFocusTimers();
  const { creator, question, adorner } = createExpressionAdorner({ elements: [{ type: "text", name: "a" }, { type: "expression", name: "q1", expression: "1 + 1" }] });
  let modifiedCount = 0;
  creator.onModified.add(() => modifiedCount++);
  let changingCount = 0;
  creator.onBeforePropertyChanged.add(() => changingCount++);
  adorner.expressionBanner.startEditing();
  const editor = adorner.expressionBanner.editor;
  typeInExpressionEditor(adorner, "1 + 2");
  let prevented = 0;
  const event = { key: "Escape", preventDefault: () => prevented++, stopPropagation: () => { } };
  expect(adorner.expressionBanner.onEditorKeyDown(event)).toBe(true);
  expect(prevented).toBe(1);
  expect(adorner.expressionBanner.isEditing).toBe(false);
  expect(editor.isDisposed).toBe(true);
  expect(question.expression).toBe("1 + 1");
  expect(adorner.createBannerParams().text).toBe("1 + 1");
  expect(modifiedCount).toBe(0);
  expect(changingCount).toBe(0);
  expect(creator.undoRedoManager.canUndo()).toBe(false);

  // the next session starts from the property's value
  adorner.expressionBanner.startEditing();
  expect(adorner.expressionBanner.editor.editor.text).toBe("1 + 1");
  // the keys go to the editor while its suggestions are open
  adorner.expressionBanner.editor.onFocus({});
  // a "{" typed after the text opens the list of variables
  typeInExpressionEditor(adorner, "1 + ");
  typeInExpressionEditor(adorner, "1 + {");
  expect(adorner.expressionBanner.editor.editor.isSuggestionsVisible).toBe(true);
  expect(adorner.expressionBanner.onEditorKeyDown({ key: "Escape" })).toBe(false);
  expect(adorner.expressionBanner.isEditing).toBe(true);
});
test("Expression question: Ctrl+Enter commits the in-place edit, Enter does not", (): any => {
  useFakeFocusTimers();
  const { question, adorner } = createExpressionAdorner({ elements: [{ type: "expression", name: "q1", expression: "1" }] });
  adorner.expressionBanner.startEditing();
  typeInExpressionEditor(adorner, "2");
  expect(adorner.expressionBanner.onEditorKeyDown({ key: "Enter" })).toBe(false);
  expect(adorner.expressionBanner.onEditorKeyDown({ key: "Enter", shiftKey: true })).toBe(false);
  expect(adorner.expressionBanner.isEditing).toBe(true);
  expect(adorner.expressionBanner.onEditorKeyDown({ key: "Enter", ctrlKey: true })).toBe(true);
  expect(adorner.expressionBanner.isEditing).toBe(false);
  expect(question.expression).toBe("2");

  adorner.expressionBanner.startEditing();
  typeInExpressionEditor(adorner, "3");
  expect(adorner.expressionBanner.onEditorKeyDown({ key: "Enter", metaKey: true })).toBe(true);
  expect(question.expression).toBe("3");
  expect(adorner.expressionBanner.onEditorKeyDown({ key: "Escape" })).toBe(false);
});
test("Expression question: the in-place edit is committed when the focus leaves the editor", (): any => {
  useFakeFocusTimers();
  const { question, adorner } = createExpressionAdorner({ elements: [{ type: "expression", name: "q1", expression: "1" }] });
  const container = document.createElement("div");
  const textarea = document.createElement("textarea");
  const toolbarButton = document.createElement("button");
  container.appendChild(textarea);
  container.appendChild(toolbarButton);
  const outside = document.createElement("button");
  document.body.appendChild(container);
  document.body.appendChild(outside);
  onTestFinished(() => {
    container.remove();
    outside.remove();
  });
  adorner.expressionBanner.startEditing();
  typeInExpressionEditor(adorner, "2");
  // the focus moves within the editor: to its toolbar, a picker or a fix
  adorner.expressionBanner.onEditorFocusOut({ target: textarea, relatedTarget: toolbarButton }, container);
  expect(adorner.expressionBanner.isEditing).toBe(true);
  // an element removed by a redraw loses the focus to nowhere
  const removed = document.createElement("button");
  adorner.expressionBanner.onEditorFocusOut({ target: removed, relatedTarget: null }, container);
  expect(adorner.expressionBanner.isEditing).toBe(true);
  expect(question.expression).toBe("1");

  adorner.expressionBanner.onEditorFocusOut({ target: toolbarButton, relatedTarget: outside }, container);
  expect(adorner.expressionBanner.isEditing).toBe(false);
  expect(question.expression).toBe("2");

  // a click on the page's empty space
  adorner.expressionBanner.startEditing();
  typeInExpressionEditor(adorner, "3");
  adorner.expressionBanner.onEditorFocusOut({ target: textarea, relatedTarget: null }, container);
  expect(adorner.expressionBanner.isEditing).toBe(false);
  expect(question.expression).toBe("3");
});
test("Expression question: an invalid in-place edit is kept, not written, as in the property grid", (): any => {
  useFakeFocusTimers();
  const { creator, question, adorner } = createExpressionAdorner({
    elements: [{ type: "text", name: "a" }, { type: "expression", name: "q1", expression: "{a} + 1" }]
  });
  let modifiedCount = 0;
  creator.onModified.add(() => modifiedCount++);
  const fieldCss = adorner.createBannerParams().expression.fieldCss;
  expect(fieldCss).toContain("svc-expression-banner__field");
  expect(fieldCss).toContain("sd-formbox");
  expect(fieldCss).not.toContain("sd-formbox--error");
  expect(adorner.createBannerParams().expression.textCss).toContain("sd-formbox__input");
  adorner.expressionBanner.startEditing();
  typeInExpressionEditor(adorner, "{a} +");
  adorner.expressionBanner.commitEditing();
  expect(adorner.expressionBanner.isEditing).toBe(false);
  // the property grid's place for the text: its editor shows it too
  expect(question.expression).toBe("{a} + 1");
  expect(question.errored_expression).toBe("{a} +");
  expect(modifiedCount).toBe(0);
  expect(creator.undoRedoManager.canUndo()).toBe(false);
  let params = adorner.createBannerParams();
  expect(params.text).toBe("{a} +");
  expect(params.expression.fieldCss).toContain("sd-formbox--error");
  // the next edit starts from it; nothing typed keeps it
  adorner.expressionBanner.startEditing();
  expect(adorner.expressionBanner.editor.editor.text).toBe("{a} +");
  adorner.expressionBanner.commitEditing();
  expect(question.errored_expression).toBe("{a} +");
  // a valid text is written and drops it
  adorner.expressionBanner.startEditing();
  typeInExpressionEditor(adorner, "{a} + 2");
  adorner.expressionBanner.commitEditing();
  expect(question.expression).toBe("{a} + 2");
  expect(question.errored_expression).toBeUndefined();
  params = adorner.createBannerParams();
  expect(params.text).toBe("{a} + 2");
  expect(params.expression.fieldCss).not.toContain("sd-formbox--error");
  expect(modifiedCount).toBe(1);

  // a value set elsewhere replaces the kept text
  adorner.expressionBanner.startEditing();
  typeInExpressionEditor(adorner, "{a} *");
  adorner.expressionBanner.commitEditing();
  expect(question.errored_expression).toBe("{a} *");
  question.expression = "{a} * 3";
  expect(question.errored_expression).toBeUndefined();
  expect(adorner.createBannerParams().text).toBe("{a} * 3");
  expect(adorner.createBannerParams().expression.fieldCss).not.toContain("sd-formbox--error");

  // an expression from the JSON: the editor's checks mark it
  question.expression = "{unknown} + 1";
  expect(adorner.createBannerParams().expression.fieldCss).not.toContain("sd-formbox--error");
  // unknown variables only with expressionsValidateVariables. The flag is checked again when the
  // expression changes, not on each render.
  creator.expressionsValidateVariables = true;
  question.expression = "{unknown} + 2";
  expect(adorner.createBannerParams().expression.fieldCss).toContain("sd-formbox--error");
});
test("Expression question: the host's onPropertyDisplayCustomError blocks an in-place edit", (): any => {
  useFakeFocusTimers();
  const { creator, question, adorner } = createExpressionAdorner({ elements: [{ type: "expression", name: "q1", expression: "1" }] });
  const log: Array<string> = [];
  creator.onPropertyDisplayCustomError.add((_, options) => {
    log.push(options.propertyName + ": " + options.value);
    if (options.value === "13") options.error = "Not 13";
  });
  adorner.expressionBanner.startEditing();
  typeInExpressionEditor(adorner, "13");
  adorner.expressionBanner.commitEditing();
  expect(log).toEqual(["expression: 13"]);
  expect(question.expression).toBe("1");
  expect(question.errored_expression).toBe("13");
  expect(adorner.createBannerParams().expression.fieldCss).toContain("sd-formbox--error");
  adorner.expressionBanner.startEditing();
  typeInExpressionEditor(adorner, "12");
  adorner.expressionBanner.commitEditing();
  expect(question.expression).toBe("12");
});
test("Expression question: no in-place edit when the expression cannot be edited", (): any => {
  let expressionReadOnly = true;
  const { creator, adorner } = createExpressionAdorner({ elements: [{ type: "text", name: "q0" }, { type: "expression", name: "q1", expression: "1 + 1" }] });
  creator.onPropertyGetReadOnly.add((_, options) => {
    if (options.property.name === "expression") options.readOnly = expressionReadOnly;
  });
  creator.selectElement(creator.survey.getQuestionByName("q0"));
  useFakeFocusTimers();
  const checkNoEditing = () => {
    const params = adorner.createBannerParams();
    expect(params.expression.canEdit()).toBe(false);
    const selected = creator.selectedElement;
    adorner.expressionBanner.startEditing();
    expect(adorner.expressionBanner.isEditing).toBe(false);
    expect(adorner.expressionBanner.editor).toBeFalsy();
    expect(creator.selectedElement).toBe(selected);
  };
  checkNoEditing();
  expressionReadOnly = false;
  creator.readOnly = true;
  checkNoEditing();
  creator.readOnly = false;
  creator.setSidebarEnabled(false);
  checkNoEditing();
  creator.setSidebarEnabled(true);
  expect(adorner.expressionBanner.canEdit()).toBe(true);

  // editing is no longer allowed when the edit is committed: the text is dropped
  adorner.expressionBanner.startEditing();
  typeInExpressionEditor(adorner, "5");
  expressionReadOnly = true;
  adorner.expressionBanner.commitEditing();
  expect(adorner.expressionBanner.isEditing).toBe(false);
  expect(creator.survey.getQuestionByName("q1").expression).toBe("1 + 1");
});
test("Expression question: only one banner is in the edit mode at a time", (): any => {
  useFakeFocusTimers();
  const creator = new CreatorTester();
  creator.JSON = {
    elements: [
      { type: "expression", name: "q1", expression: "1" },
      { type: "expression", name: "q2", expression: "2" }
    ]
  };
  const q1 = creator.survey.getQuestionByName("q1");
  const q2 = creator.survey.getQuestionByName("q2");
  const adorner1 = new QuestionAdornerViewModel(creator, q1, <any>undefined);
  const adorner2 = new QuestionAdornerViewModel(creator, q2, <any>undefined);
  adorner1.expressionBanner.startEditing();
  typeInExpressionEditor(adorner1, "10");
  const editor1 = adorner1.expressionBanner.editor;
  adorner2.expressionBanner.startEditing();
  expect(adorner1.expressionBanner.isEditing).toBe(false);
  expect(editor1.isDisposed).toBe(true);
  expect(q1.expression).toBe("10");
  expect(adorner2.expressionBanner.isEditing).toBe(true);
  expect(creator.selectedElementName).toBe("q2");

  // another creator's banner is not affected
  const { adorner: otherAdorner } = createExpressionAdorner({ elements: [{ type: "expression", name: "q1", expression: "1" }] });
  otherAdorner.expressionBanner.startEditing();
  expect(adorner2.expressionBanner.isEditing).toBe(true);
  expect(otherAdorner.expressionBanner.isEditing).toBe(true);
  // the designer tab holds the session
  const designer = creator.getPlugin<TabDesignerPlugin>("designer", false);
  expect(designer.editingExpressionBanner).toBe(adorner2.expressionBanner);
  otherAdorner.expressionBanner.cancelEditing();
  adorner2.expressionBanner.cancelEditing();
  expect(designer.editingExpressionBanner).toBeUndefined();
});
test("Expression question: idle banners create no expression editor engine", (): any => {
  useFakeFocusTimers();
  const creator = new CreatorTester();
  const elements: Array<any> = [];
  for (let i = 1; i <= 20; i++) elements.push({ type: "expression", name: "q" + i, expression: "{q1} + " + i });
  creator.JSON = { elements: elements };
  const engineSpy = vi.spyOn(ExpressionEditorModel.prototype, "resetText");
  onTestFinished(() => engineSpy.mockRestore());
  const adorners = creator.survey.getAllQuestions().map(q => new QuestionAdornerViewModel(creator, q, <any>undefined));
  adorners.forEach(a => {
    const params = a.createBannerParams();
    expect(params.expression).toBe(a.expressionBanner);
    expect(params.expression.editor).toBeFalsy();
  });
  expect(engineSpy).not.toHaveBeenCalled();
  adorners[3].expressionBanner.startEditing();
  expect(adorners[3].expressionBanner.editor.editor).toBeTruthy();
  expect(engineSpy).toHaveBeenCalledTimes(1);
  expect(adorners.filter(a => !!a.expressionBanner.editor).length).toBe(1);
});
test("Expression question: an in-place session with nothing typed keeps a value set meanwhile", (): any => {
  useFakeFocusTimers();
  const { creator, question, adorner } = createExpressionAdorner({ elements: [{ type: "expression", name: "q1", expression: "1" }] });
  adorner.expressionBanner.startEditing();
  // a collaborator or code changes the value while the editor is open
  question.expression = "2";
  let modifiedCount = 0;
  creator.onModified.add(() => modifiedCount++);
  adorner.expressionBanner.commitEditing();
  expect(question.expression).toBe("2");
  expect(modifiedCount).toBe(0);
  // text typed in the session is written
  adorner.expressionBanner.startEditing();
  typeInExpressionEditor(adorner, "3");
  question.expression = "4";
  adorner.expressionBanner.commitEditing();
  expect(question.expression).toBe("3");
});
test("Expression question: the banner field's problem flag is checked when the expression changes, not on each render", (): any => {
  const { question, adorner } = createExpressionAdorner({ elements: [{ type: "expression", name: "q1", expression: "1 +" }] });
  const spy = vi.spyOn(question, "validateExpression");
  onTestFinished(() => spy.mockRestore());
  // the renderer reads the field's classes on each render
  adorner.createBannerParams().expression.fieldCss;
  adorner.createBannerParams().expression.fieldCss;
  adorner.createBannerParams().expression.fieldCss;
  expect(spy).toHaveBeenCalledTimes(1);
  question.expression = "1 + 2";
  expect(adorner.createBannerParams().expression.fieldCss).not.toContain("sd-formbox--error");
  expect(spy).toHaveBeenCalledTimes(2);
  expect(adorner.createBannerParams().expression.textId).toBe(question.id + "_expression_banner");
});
test("Expression question: the params always carry the banner, with no action, and don't call canEdit", (): any => {
  const { creator, adorner } = createExpressionAdorner({ elements: [{ type: "expression", name: "q1", expression: "1 + 1" }] });
  const spy = vi.spyOn(ExpressionBannerModel.prototype, "canEdit");
  onTestFinished(() => spy.mockRestore());
  creator.readOnly = true;
  const params = adorner.createBannerParams();
  expect(params.expression).toBe(adorner.expressionBanner);
  expect(params.text).toBe("1 + 1");
  expect("actionText" in params).toBe(false);
  expect("onClick" in params).toBe(false);
  expect(spy).not.toHaveBeenCalled();
});
