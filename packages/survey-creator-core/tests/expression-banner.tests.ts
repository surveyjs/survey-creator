import { QuestionAdornerViewModel } from "../src/components/question";
import { CalculatedValue, ItemValue, Serializer, SurveyModel } from "survey-core";
import { CreatorTester } from "./creator-tester";
import { onTestFinished, vi } from "vitest";
import { ExpressionEditorModel } from "../src/expression-editor/expression-editor";
import { ExpressionBannerModel } from "../src/components/expression-banner";
import { TabDesignerPlugin } from "../src/components/tabs/designer-plugin";
// registers the property grid's expression editor
import "../src/property-grid/condition";
import { settings as creatorSettings } from "../src/creator-settings";
import * as toolbarFit from "../src/custom-questions/expression-toolbar-fit";
import { expressionToolbarButtonCount, fitExpressionToolbar, parsePxLength } from "../src/custom-questions/expression-toolbar-fit";
import * as fs from "fs";
import * as path from "path";
import { createExpressionAdorner, typeInExpressionEditor, useFakeFocusTimers } from "./expression-banner-helpers";

test("Expression question: the banner shows a placeholder when the expression is empty", (): any => {
  const creator = new CreatorTester();
  creator.JSON = { elements: [{ type: "expression", name: "q1" }] };
  const q1 = creator.survey.getQuestionByName("q1");
  const adorner = new QuestionAdornerViewModel(creator, q1, <any>undefined);
  expect(adorner.isBannerShowing).toBe(true);
  const params = adorner.createBannerParams();
  expect(params.text).toBe("Type expression here...");
  expect(params.expression.fieldText).toBe("Type expression here...");
});
test("Expression question: only the placeholder has the placeholder's class", (): any => {
  const creator = new CreatorTester();
  creator.JSON = { elements: [{ type: "expression", name: "q1" }] };
  const q1 = creator.survey.getQuestionByName("q1");
  const adorner = new QuestionAdornerViewModel(creator, q1, <any>undefined);
  const banner = adorner.expressionBanner;
  const placeholderCss = "svc-expression-banner__text--placeholder";
  expect(banner.textCss).toContain(placeholderCss);
  q1.expression = "{a} + 1";
  expect(banner.textCss).not.toContain(placeholderCss);
  q1.expression = "";
  expect(banner.textCss).toContain(placeholderCss);
  // the text of an invalid edit is the user's, not the placeholder
  banner.startEditing();
  expect(banner.editor.placeholder).toBe("Type expression here...");
  typeInExpressionEditor(adorner, "{a} +");
  banner.commitEditing();
  expect(q1.expression).toBeFalsy();
  expect(banner.fieldText).toBe("{a} +");
  expect(banner.textCss).not.toContain(placeholderCss);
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
test("Expression question: the banner field is a button only when its expression can be edited", (): any => {
  const creator = new CreatorTester();
  let canShowExpression = true;
  creator.onPropertyShowing.add((_, options) => {
    if (options.property.name === "expression") options.show = canShowExpression;
  });
  creator.JSON = { elements: [{ type: "expression", name: "q1", expression: "1 + 1" }] };
  const banner = new QuestionAdornerViewModel(creator, creator.survey.getQuestionByName("q1"), <any>undefined).expressionBanner;
  const fieldAttributes = () => ({ role: banner.fieldRole, tabIndex: banner.fieldTabIndex, ariaLabel: banner.fieldAriaLabel });
  expect(banner.isFieldEditable).toBe(true);
  expect(fieldAttributes()).toEqual({ role: "button", tabIndex: 0, ariaLabel: "Edit expression: 1 + 1" });
  // read on each render: it follows canEdit
  canShowExpression = false;
  expect(banner.isFieldEditable).toBe(false);
  expect(fieldAttributes()).toEqual({ role: undefined, tabIndex: undefined, ariaLabel: undefined });
  canShowExpression = true;
  expect(banner.isFieldEditable).toBe(true);
  expect(fieldAttributes()).toEqual({ role: "button", tabIndex: 0, ariaLabel: "Edit expression: 1 + 1" });

  // a read-only creator reloads the survey: the new adorner's banner is not editable
  creator.readOnly = true;
  const readOnlyBanner = new QuestionAdornerViewModel(creator, creator.survey.getQuestionByName("q1"), <any>undefined).expressionBanner;
  expect(readOnlyBanner.isFieldEditable).toBe(false);
  expect(readOnlyBanner.fieldText).toBe("1 + 1");
});
test("Expression question: a permissions change makes the banner field render again, until the banner is disposed", (): any => {
  const creator = new CreatorTester();
  let allowEdit = false;
  creator.onElementAllowOperations.add((_, options) => {
    options.allowEdit = allowEdit;
  });
  creator.JSON = { elements: [{ type: "expression", name: "q1", expression: "1 + 1" }] };
  const adorner = new QuestionAdornerViewModel(creator, creator.survey.getQuestionByName("q1"), <any>undefined);
  const banner = adorner.expressionBanner;
  expect(banner.isFieldEditable).toBe(false);
  // a renderer redraws on the banner's property changes: a host's answers have none, notifyPermissionsChanged has
  let changedCount = 0;
  banner.onPropertyChanged.add(() => changedCount++);
  allowEdit = true;
  creator.notifyPermissionsChanged();
  expect(changedCount).toBe(1);
  expect(banner.isFieldEditable).toBe(true);

  adorner.dispose();
  creator.notifyPermissionsChanged();
  expect(changedCount).toBe(1);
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
  // the editor renders and takes the focus
  adorner.expressionBanner.afterRenderEditor();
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
  adorner.expressionBanner.afterRenderEditor();
  typeInExpressionEditor(adorner, "3");
  adorner.expressionBanner.onEditorFocusOut({ target: textarea, relatedTarget: null }, container);
  expect(adorner.expressionBanner.isEditing).toBe(false);
  expect(question.expression).toBe("3");
});
test("Expression question: the focus leaving the field as the editor replaces it doesn't end the edit", (): any => {
  useFakeFocusTimers();
  const { question, adorner } = createExpressionAdorner({ elements: [{ type: "expression", name: "q1", expression: "1" }] });
  const banner = adorner.expressionBanner;
  // preact reuses the banner's element: its focusout listener is on before the focused field goes,
  // and Chrome fires focusout on the field while it is still in the element
  const container = document.createElement("div");
  const field = document.createElement("div");
  container.appendChild(field);
  document.body.appendChild(container);
  onTestFinished(() => container.remove());
  banner.startEditing();
  banner.onEditorFocusOut({ target: field, relatedTarget: null }, container);
  expect(banner.isEditing).toBe(true);
  // the editor renders and takes the focus: from now on the focus leaving it ends the edit
  banner.afterRenderEditor();
  typeInExpressionEditor(adorner, "2");
  banner.onEditorFocusOut({ target: field, relatedTarget: null }, container);
  expect(banner.isEditing).toBe(false);
  expect(question.expression).toBe("2");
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
  // the banner checks the text, then the property grid's editor checks it again to show its error
  expect(log).toEqual(["expression: 13", "expression: 13"]);
  expect(creator.propertyGrid.getQuestionByName("expression").errors[0].text).toBe("Not 13");
  expect(question.expression).toBe("1");
  expect(question.errored_expression).toBe("13");
  expect(adorner.createBannerParams().expression.fieldCss).toContain("sd-formbox--error");
  adorner.expressionBanner.startEditing();
  typeInExpressionEditor(adorner, "12");
  adorner.expressionBanner.commitEditing();
  expect(question.expression).toBe("12");
});
test("Expression question: the banner field shows the host's onPropertyDisplayCustomError for a loaded expression", (): any => {
  const creator = new CreatorTester();
  creator.onPropertyDisplayCustomError.add((_, options) => {
    if (options.propertyName === "expression" && options.value === "13") options.error = "Not 13";
  });
  creator.JSON = { elements: [{ type: "expression", name: "q1", expression: "13" }] };
  const question = creator.survey.getQuestionByName("q1");
  const banner = new QuestionAdornerViewModel(creator, question, <any>undefined).expressionBanner;
  expect(banner.fieldCss).toContain("sd-formbox--error");
  question.expression = "12";
  expect(banner.fieldCss).not.toContain("sd-formbox--error");
});
test("Expression question: the banner passes onPropertyDisplayCustomError the editor's text with the \\n escapes, as the property grid does", (): any => {
  useFakeFocusTimers();
  const { creator, question, adorner } = createExpressionAdorner({ elements: [{ type: "expression", name: "q1", expression: "1" }] });
  const log: Array<string> = [];
  creator.onPropertyDisplayCustomError.add((_, options) => {
    log.push(options.value);
    if (options.value === "'a\\nb'") options.error = "No line breaks";
  });
  adorner.expressionBanner.startEditing();
  typeInExpressionEditor(adorner, "'a\\nb'");
  adorner.expressionBanner.commitEditing();
  expect(log.length > 0).toBe(true);
  log.forEach(value => expect(value).toBe("'a\\nb'"));
  expect(question.expression).toBe("1");
  expect(question.errored_expression).toBe("'a\\nb'");
  expect(creator.propertyGrid.getQuestionByName("expression").errors[0].text).toBe("No line breaks");

  // the idle field checks the property's value as the editor shows it
  question.expression = "'a\nb'";
  expect(question.errored_expression).toBeUndefined();
  expect(adorner.expressionBanner.fieldCss).toContain("sd-formbox--error");
  question.expression = "'a'";
  expect(adorner.expressionBanner.fieldCss).not.toContain("sd-formbox--error");
});
test("Expression question: switching the tab from code commits the in-place edit", (): any => {
  useFakeFocusTimers();
  const { creator, question, adorner } = createExpressionAdorner({
    elements: [{ type: "text", name: "a" }, { type: "expression", name: "q1", expression: "1" }]
  });
  const banner = adorner.expressionBanner;
  banner.startEditing();
  typeInExpressionEditor(adorner, "{a} + 2");
  creator.switchTab("json");
  expect(banner.isEditing).toBe(false);
  expect(question.expression).toBe("{a} + 2");
  expect(creator.text).toContain("{a} + 2");

  // an invalid text is kept, as on a blur
  creator.switchTab("designer");
  banner.startEditing();
  typeInExpressionEditor(adorner, "{a} +");
  creator.switchTab("test");
  expect(banner.isEditing).toBe(false);
  expect(question.expression).toBe("{a} + 2");
  expect(question.errored_expression).toBe("{a} +");
  creator.switchTab("designer");

  // a canceled tab change keeps the edit open
  banner.startEditing();
  typeInExpressionEditor(adorner, "{a} + 3");
  creator.onActiveTabChanging.add((_, options) => { options.allow = false; });
  creator.switchTab("json");
  expect(creator.activeTab).toBe("designer");
  expect(banner.isEditing).toBe(true);
  expect(question.expression).toBe("{a} + 2");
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
test("Expression question: the in-place edit ends at once when a permissions change or a disabled sidebar locks the expression", (): any => {
  useFakeFocusTimers();
  let allowEdit = true;
  const { creator, question, adorner } = createExpressionAdorner({ elements: [{ type: "expression", name: "q1", expression: "1 + 1" }] });
  creator.onElementAllowOperations.add((_, options) => {
    options.allowEdit = allowEdit;
  });
  const banner = adorner.expressionBanner;
  let modifiedCount = 0;
  creator.onModified.add(() => modifiedCount++);

  // a collaborator locks the question: the editor closes, nothing is written or kept
  banner.startEditing();
  typeInExpressionEditor(adorner, "5");
  allowEdit = false;
  creator.notifyPermissionsChanged();
  expect(banner.isEditing).toBe(false);
  expect(banner.isFieldEditable).toBe(false);
  expect(question.expression).toBe("1 + 1");
  expect(question.errored_expression).toBeUndefined();
  expect(banner.fieldText).toBe("1 + 1");
  // a permissions change that keeps the expression editable keeps the edit
  allowEdit = true;
  creator.notifyPermissionsChanged();
  banner.startEditing();
  typeInExpressionEditor(adorner, "6");
  creator.notifyPermissionsChanged();
  expect(banner.isEditing).toBe(true);
  banner.commitEditing();
  expect(question.expression).toBe("6");
  expect(modifiedCount).toBe(1);

  // the sidebar is disabled
  banner.startEditing();
  typeInExpressionEditor(adorner, "7");
  creator.setSidebarEnabled(false);
  expect(banner.isEditing).toBe(false);
  expect(question.expression).toBe("6");
  expect(modifiedCount).toBe(1);
  creator.setSidebarEnabled(true);
  expect(banner.isFieldEditable).toBe(true);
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
  otherAdorner.expressionBanner.cancelEditing();

  // a cancelled edit is not committed when another one starts
  typeInExpressionEditor(adorner2, "20");
  adorner2.expressionBanner.cancelEditing();
  adorner1.expressionBanner.startEditing();
  expect(q2.expression).toBe("2");
  // a banner disposed in the edit mode: its text is dropped, and the next edit starts
  adorner2.expressionBanner.startEditing();
  expect(adorner1.expressionBanner.isEditing).toBe(false);
  typeInExpressionEditor(adorner2, "30");
  adorner2.dispose();
  adorner1.expressionBanner.startEditing();
  expect(adorner1.expressionBanner.isEditing).toBe(true);
  expect(q2.expression).toBe("2");
  adorner1.expressionBanner.cancelEditing();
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

// The renderer hooks: a renderer renders the field and the editor and calls the model from these points
function createBannerField(): { field: HTMLElement, text: HTMLElement } {
  const field = document.createElement("div");
  field.tabIndex = 0;
  const text = document.createElement("div");
  field.appendChild(text);
  document.body.appendChild(field);
  onTestFinished(() => field.remove());
  return { field, text };
}
// jsdom has no ResizeObserver: the stub records what is observed
function useStubResizeObserver(): Array<{ callback: () => void, elements: Array<Element>, options: any, disconnected: boolean }> {
  const observers: Array<{ callback: () => void, elements: Array<Element>, options: any, disconnected: boolean }> = [];
  const win: any = window;
  const prevResizeObserver = win.ResizeObserver;
  win.ResizeObserver = class {
    private entry: any;
    constructor(callback: () => void) {
      this.entry = { callback: callback, elements: [], options: undefined, disconnected: false };
      observers.push(this.entry);
    }
    observe(element: Element, options: any) { this.entry.elements.push(element); this.entry.options = options; }
    disconnect() { this.entry.disconnected = true; }
  };
  onTestFinished(() => { win.ResizeObserver = prevResizeObserver; });
  return observers;
}
test("Expression question: Enter, Space and Spacebar on the banner field start the edit mode", (): any => {
  useFakeFocusTimers();
  const { adorner } = createExpressionAdorner({ elements: [{ type: "expression", name: "q1", expression: "1" }] });
  const banner = adorner.expressionBanner;
  ["Tab", "a", "Escape", "ArrowDown", "Delete"].forEach(key => {
    let prevented = 0;
    expect(banner.onFieldKeyDown({ key: key, preventDefault: () => prevented++ })).toBe(false);
    expect(prevented).toBe(0);
    expect(banner.isEditing).toBe(false);
  });
  ["Enter", " ", "Spacebar"].forEach(key => {
    let prevented = 0;
    // Space would scroll the page
    expect(banner.onFieldKeyDown({ key: key, preventDefault: () => prevented++ })).toBe(true);
    expect(prevented).toBe(1);
    expect(banner.isEditing).toBe(true);
    banner.cancelEditing();
  });
});
test("Expression question: the banner field gets the focus back after Esc and Ctrl+Enter, not after a blur", (): any => {
  useFakeFocusTimers();
  const { adorner } = createExpressionAdorner({ elements: [{ type: "expression", name: "q1", expression: "1" }] });
  const banner = adorner.expressionBanner;
  const outside = document.createElement("button");
  document.body.appendChild(outside);
  onTestFinished(() => outside.remove());
  const leaveBy = (end: () => void): HTMLElement => {
    banner.startEditing();
    banner.afterRenderEditor();
    outside.focus();
    end();
    // the field renders again in the editor's place
    const { field, text } = createBannerField();
    banner.afterRenderField(field, text);
    return field;
  };
  let field = leaveBy(() => expect(banner.onEditorKeyDown({ key: "Escape" })).toBe(true));
  expect(document.activeElement).toBe(field);
  banner.beforeDestroyField();

  field = leaveBy(() => expect(banner.onEditorKeyDown({ key: "Enter", ctrlKey: true })).toBe(true));
  expect(document.activeElement).toBe(field);
  // the focus went back once: the next render of the field leaves it where it is
  outside.focus();
  banner.afterRenderField(field, field.firstElementChild as HTMLElement);
  expect(document.activeElement).toBe(outside);
  banner.beforeDestroyField();

  // the focus left the editor for another element: it stays there
  field = leaveBy(() => banner.onEditorFocusOut({ target: outside, relatedTarget: outside }, document.createElement("div")));
  expect(banner.isEditing).toBe(false);
  expect(document.activeElement).toBe(outside);
  banner.beforeDestroyField();
  // a key the banner doesn't handle
  field = leaveBy(() => {
    expect(banner.onEditorKeyDown({ key: "Enter" })).toBe(false);
    banner.cancelEditing();
  });
  expect(document.activeElement).toBe(outside);
});
test("Expression question: afterRender hooks the field while it shows and the editor while it does", (): any => {
  const { adorner } = createExpressionAdorner({ elements: [{ type: "expression", name: "q1", expression: "1" }] });
  const banner = adorner.expressionBanner;
  const afterRenderField = vi.spyOn(banner, "afterRenderField");
  const beforeDestroyField = vi.spyOn(banner, "beforeDestroyField");
  const afterRenderEditor = vi.spyOn(banner, "afterRenderEditor");
  const { field, text } = createBannerField();
  banner.afterRender(field, text);
  expect(afterRenderField).toHaveBeenCalledWith(field, text);
  expect(afterRenderEditor).toHaveBeenCalledTimes(1);
  vi.clearAllMocks();
  // the editor in the field's place: no field to hook
  banner.afterRender();
  expect(afterRenderField).toHaveBeenCalledTimes(0);
  expect(beforeDestroyField).toHaveBeenCalledTimes(1);
  expect(afterRenderEditor).toHaveBeenCalledTimes(1);
  adorner.dispose();
});
test("Expression question: the banner focuses the editor once per edit session", (): any => {
  useFakeFocusTimers();
  const { adorner } = createExpressionAdorner({ elements: [{ type: "expression", name: "q1", expression: "1 + 1" }] });
  const banner = adorner.expressionBanner;
  // no editor: nothing to focus
  banner.afterRenderEditor();
  const focusEvents: Array<any> = [];
  const startSession = () => {
    banner.startEditing();
    banner.editor.onEditorTextUpdated.add((_, options) => { if (options.focus) focusEvents.push(options); });
  };
  startSession();
  banner.afterRenderEditor();
  expect(focusEvents).toEqual([{ text: "1 + 1", selectionStart: 5, selectionEnd: 5, focus: true }]);
  // the editor renders again in the same session: the focus is where the user put it
  banner.afterRenderEditor();
  banner.afterRenderEditor();
  expect(focusEvents.length).toBe(1);
  banner.cancelEditing();
  banner.afterRenderEditor();
  expect(focusEvents.length).toBe(1);

  startSession();
  banner.afterRenderEditor();
  expect(focusEvents.length).toBe(2);
  banner.afterRenderEditor();
  expect(focusEvents.length).toBe(2);
});
test("Expression question: the banner field fits the toolbar on render and on resize, until it goes", (): any => {
  const observers = useStubResizeObserver();
  const fitSpy = vi.spyOn(toolbarFit, "fitExpressionToolbar");
  onTestFinished(() => fitSpy.mockRestore());
  const { adorner } = createExpressionAdorner({ elements: [{ type: "expression", name: "q1", expression: "1" }] });
  const banner = adorner.expressionBanner;
  const { field, text } = createBannerField();
  banner.afterRenderField(field, text);
  // the observer's first call, before the paint, makes the first fit
  expect(fitSpy).toHaveBeenCalledTimes(0);
  expect(observers.length).toBe(1);
  // the padding fitExpressionToolbar sets changes the content box, not the border box
  expect(observers[0].elements).toEqual([text]);
  expect(observers[0].options).toEqual({ box: "border-box" });
  observers[0].callback();
  expect(fitSpy).toHaveBeenCalledTimes(1);
  expect(fitSpy).toHaveBeenLastCalledWith(text);
  // the same field rendered again: nothing new to observe
  banner.afterRenderField(field, text);
  expect(observers.length).toBe(1);
  expect(fitSpy).toHaveBeenCalledTimes(1);

  // a new field in its place: the old observer goes with it
  const second = createBannerField();
  banner.afterRenderField(second.field, second.text);
  expect(observers[0].disconnected).toBe(true);
  expect(observers.length).toBe(2);
  expect(observers[1].elements).toEqual([second.text]);
  banner.beforeDestroyField();
  expect(observers[1].disconnected).toBe(true);
  banner.beforeDestroyField();

  // dispose disconnects the observer with no beforeDestroyField
  const third = createBannerField();
  banner.afterRenderField(third.field, third.text);
  expect(observers.length).toBe(3);
  adorner.dispose();
  expect(banner.isDisposed).toBe(true);
  expect(observers[2].disconnected).toBe(true);
  // a renderer that calls the hook after the banner is disposed observes nothing
  banner.afterRenderField(third.field, third.text);
  expect(observers.length).toBe(3);
  expect(fitSpy).toHaveBeenCalledTimes(1);
});
test("Expression question: the banner field gets the focus when it renders while the edit ends, not after a key of the editor's list", (): any => {
  useFakeFocusTimers();
  const { adorner } = createExpressionAdorner({ elements: [{ type: "text", name: "a" }, { type: "expression", name: "q1", expression: "1" }] });
  const banner = adorner.expressionBanner;
  const outside = document.createElement("button");
  document.body.appendChild(outside);
  onTestFinished(() => outside.remove());
  // a renderer that renders the field as soon as the edit mode turns off
  let rendered: HTMLElement;
  banner.registerFunctionOnPropertyValueChanged("editor", () => {
    if (!!banner.editor) return;
    const { field, text } = createBannerField();
    rendered = field;
    banner.afterRenderField(field, text);
    banner.beforeDestroyField();
  }, "test");
  banner.startEditing();
  outside.focus();
  expect(banner.onEditorKeyDown({ key: "Escape" })).toBe(true);
  expect(document.activeElement).toBe(rendered);
  banner.unRegisterFunctionOnPropertyValueChanged("editor", "test");

  // Esc closes the open list of variables: the edit goes on, and the field doesn't take the focus later
  banner.startEditing();
  banner.editor.onFocus({});
  typeInExpressionEditor(adorner, "1 + ");
  typeInExpressionEditor(adorner, "1 + {");
  expect(banner.editor.editor.isSuggestionsVisible).toBe(true);
  expect(banner.onEditorKeyDown({ key: "Escape" })).toBe(false);
  expect(banner.isEditing).toBe(true);
  outside.focus();
  banner.cancelEditing();
  const { field, text } = createBannerField();
  banner.afterRenderField(field, text);
  expect(document.activeElement).toBe(outside);
});
test("Expression question: with no ResizeObserver the banner field fits the toolbar once", (): any => {
  const win: any = window;
  const prevResizeObserver = win.ResizeObserver;
  delete win.ResizeObserver;
  onTestFinished(() => { win.ResizeObserver = prevResizeObserver; });
  const fitSpy = vi.spyOn(toolbarFit, "fitExpressionToolbar");
  onTestFinished(() => fitSpy.mockRestore());
  const { adorner } = createExpressionAdorner({ elements: [{ type: "expression", name: "q1", expression: "1" }] });
  const banner = adorner.expressionBanner;
  const { field, text } = createBannerField();
  banner.afterRenderField(field, text);
  expect(fitSpy).toHaveBeenCalledTimes(1);
  expect(fitSpy).toHaveBeenLastCalledWith(text);
  banner.beforeDestroyField();
  adorner.dispose();
});

// The errored text cache: the property grid and the banner share it
test("Expression question: the property grid's editor shows the text of an invalid in-place edit", (): any => {
  useFakeFocusTimers();
  const { creator, question, adorner } = createExpressionAdorner({
    elements: [{ type: "text", name: "a" }, { type: "expression", name: "q1", expression: "{a} + 1" }]
  });
  adorner.expressionBanner.startEditing();
  const gridEditor = creator.propertyGrid.getQuestionByName("expression");
  expect(gridEditor.value).toBe("{a} + 1");
  typeInExpressionEditor(adorner, "{a} +");
  adorner.expressionBanner.commitEditing();
  expect(question.errored_expression).toBe("{a} +");
  expect(gridEditor.value).toBe("{a} +");
  expect(gridEditor.errors).toHaveLength(1);
});
test("Expression question: the banner and the property grid share the errored text both ways, and a valid value drops it on both", (): any => {
  useFakeFocusTimers();
  const { creator, question, adorner } = createExpressionAdorner({
    elements: [{ type: "text", name: "a" }, { type: "expression", name: "q1", expression: "{a} + 1" }]
  });
  let modifiedCount = 0;
  creator.onModified.add(() => modifiedCount++);
  const banner = adorner.expressionBanner;
  creator.selectElement(question);
  const gridEditor = creator.propertyGrid.getQuestionByName("expression");
  const isFieldErrored = (): boolean => banner.fieldCss.indexOf("sd-formbox--error") > -1;
  expect(isFieldErrored()).toBe(false);

  // the grid writes the text: the idle banner shows it with the error style
  gridEditor.value = "{a} *";
  expect(question.expression).toBe("{a} + 1");
  expect(question.errored_expression).toBe("{a} *");
  expect(banner.fieldText).toBe("{a} *");
  expect(isFieldErrored()).toBe(true);
  // the grid's valid text is the property's value: nothing is written, the banner shows the value again
  gridEditor.value = "{a} + 1";
  expect(question.errored_expression).toBeUndefined();
  expect(banner.fieldText).toBe("{a} + 1");
  expect(isFieldErrored()).toBe(false);
  expect(gridEditor.errors).toHaveLength(0);
  expect(modifiedCount).toBe(0);
  // a valid value from the grid drops it on both
  gridEditor.value = "{a} *";
  expect(isFieldErrored()).toBe(true);
  gridEditor.value = "{a} * 2";
  expect(question.expression).toBe("{a} * 2");
  expect(question.errored_expression).toBeUndefined();
  expect(banner.fieldText).toBe("{a} * 2");
  expect(isFieldErrored()).toBe(false);
  expect(modifiedCount).toBe(1);

  // the grid's text again: the banner's next edit starts from it
  gridEditor.value = "{a} -";
  expect(banner.fieldText).toBe("{a} -");
  banner.startEditing();
  expect(banner.editor.editor.text).toBe("{a} -");
  // a valid value from the banner drops it on both
  typeInExpressionEditor(adorner, "{a} - 3");
  banner.commitEditing();
  expect(question.expression).toBe("{a} - 3");
  expect(question.errored_expression).toBeUndefined();
  expect(gridEditor.value).toBe("{a} - 3");
  expect(gridEditor.errors).toHaveLength(0);
  expect(isFieldErrored()).toBe(false);
  expect(modifiedCount).toBe(2);

  // the banner writes the text: the grid's editor shows it with its error
  banner.startEditing();
  typeInExpressionEditor(adorner, "{a} /");
  banner.commitEditing();
  expect(gridEditor.value).toBe("{a} /");
  expect(gridEditor.errors).toHaveLength(1);
  // the banner's valid text is the property's value: nothing is written, the grid shows the value again
  banner.startEditing();
  typeInExpressionEditor(adorner, "{a} - 3");
  banner.commitEditing();
  expect(question.errored_expression).toBeUndefined();
  expect(gridEditor.value).toBe("{a} - 3");
  expect(gridEditor.errors).toHaveLength(0);
  expect(isFieldErrored()).toBe(false);

  // the errored text of either side adds no undo step, no onModified and nothing to the JSON
  expect(modifiedCount).toBe(2);
  banner.startEditing();
  typeInExpressionEditor(adorner, "{a} %");
  banner.commitEditing();
  gridEditor.value = "{a} ^";
  expect(question.errored_expression).toBe("{a} ^");
  expect(banner.fieldText).toBe("{a} ^");
  expect(modifiedCount).toBe(2);
  expect(JSON.stringify(creator.JSON)).not.toContain("errored");
  creator.undo();
  expect(question.expression).toBe("{a} * 2");
  expect(question.errored_expression).toBeUndefined();
  expect(banner.fieldText).toBe("{a} * 2");
  expect(isFieldErrored()).toBe(false);
  expect(gridEditor.value).toBe("{a} * 2");
  expect(gridEditor.errors).toHaveLength(0);
});
test("Expression question: a kept text that a new name made valid is written by an edit with nothing typed", (): any => {
  useFakeFocusTimers();
  const { creator, question, adorner } = createExpressionAdorner({
    elements: [{ type: "text", name: "a" }, { type: "expression", name: "q1", expression: "{a} + 1" }]
  });
  creator.expressionsValidateVariables = true;
  const banner = adorner.expressionBanner;
  banner.startEditing();
  typeInExpressionEditor(adorner, "{x} + 1");
  banner.commitEditing();
  expect(question.errored_expression).toBe("{x} + 1");
  creator.survey.calculatedValues.push(new CalculatedValue("x", "1"));
  // the field shows text that is not saved: it keeps the error style
  expect(banner.fieldCss).toContain("sd-formbox--error");
  banner.startEditing();
  banner.commitEditing();
  expect(question.expression).toBe("{x} + 1");
  expect(question.errored_expression).toBeUndefined();
  expect(banner.fieldCss).not.toContain("sd-formbox--error");
});

// The problem flag follows the survey's structure. By default the creator removes a deleted question from the
// expressions that refer to it (settings.logic.updateExpressionsOnDeleting): these tests keep the expressions.
function keepExpressionsOnDeleting(): void {
  creatorSettings.logic.updateExpressionsOnDeleting.question = false;
  onTestFinished(() => { creatorSettings.logic.updateExpressionsOnDeleting.question = true; });
}
test("Expression question: deleting a question the expression refers to sets the banner's problem flag", (): any => {
  const { creator, adorner } = createExpressionAdorner({
    elements: [{ type: "text", name: "a" }, { type: "text", name: "b" }, { type: "expression", name: "q1", expression: "{a} + 1" }]
  });
  keepExpressionsOnDeleting();
  creator.expressionsValidateVariables = true;
  const banner = adorner.expressionBanner;
  expect(banner.fieldCss).not.toContain("sd-formbox--error");
  creator.deleteElement(creator.survey.getQuestionByName("a"));
  expect(banner.fieldCss).toContain("sd-formbox--error");
  creator.undo();
  expect(banner.fieldCss).not.toContain("sd-formbox--error");
});
test("Expression question: a new calculated value or a rename that makes an unknown name valid clears the banner's problem flag", (): any => {
  const creator = new CreatorTester();
  creator.JSON = {
    elements: [{ type: "text", name: "a" }, { type: "expression", name: "q1", expression: "{x} + 1" }, { type: "expression", name: "q2", expression: "{y} + 1" }]
  };
  creator.expressionsValidateVariables = true;
  const banner1 = new QuestionAdornerViewModel(creator, creator.survey.getQuestionByName("q1"), <any>undefined).expressionBanner;
  const banner2 = new QuestionAdornerViewModel(creator, creator.survey.getQuestionByName("q2"), <any>undefined).expressionBanner;
  expect(banner1.fieldCss).toContain("sd-formbox--error");
  expect(banner2.fieldCss).toContain("sd-formbox--error");
  creator.survey.calculatedValues.push(new CalculatedValue("x", "1"));
  expect(banner1.fieldCss).not.toContain("sd-formbox--error");
  expect(banner2.fieldCss).toContain("sd-formbox--error");
  // a question renamed to the unknown name
  creator.survey.getQuestionByName("a").name = "y";
  expect(banner2.fieldCss).not.toContain("sd-formbox--error");
});
test("Expression question: a new or renamed matrix row, matrix column or multiple text item clears the banner's problem flag", (): any => {
  const creator = new CreatorTester();
  creator.JSON = {
    elements: [
      { type: "matrixdropdown", name: "m", rows: ["r1"], columns: [{ name: "c1" }] },
      { type: "multipletext", name: "mt", items: [{ name: "item1" }] },
      { type: "expression", name: "q1", expression: "{m.r2.c1} + 1" },
      { type: "expression", name: "q2", expression: "{m.r3.c1} + 1" },
      { type: "expression", name: "q3", expression: "{m.r1.c2} + 1" },
      { type: "expression", name: "q4", expression: "{mt.item2} + 1" }
    ]
  };
  creator.expressionsValidateVariables = true;
  const banners = ["q1", "q2", "q3", "q4"].map(name =>
    new QuestionAdornerViewModel(creator, creator.survey.getQuestionByName(name), <any>undefined).expressionBanner);
  banners.forEach(banner => expect(banner.fieldCss).toContain("sd-formbox--error"));
  const matrix = creator.survey.getQuestionByName("m");
  // a new row
  matrix.rows.push(new ItemValue("r2"));
  expect(banners[0].fieldCss).not.toContain("sd-formbox--error");
  expect(banners[1].fieldCss).toContain("sd-formbox--error");
  // a renamed row: the expression that names it follows the rename, the one that named the new name gets valid
  matrix.rows[1].value = "r3";
  expect(banners[1].fieldCss).not.toContain("sd-formbox--error");
  expect(creator.survey.getQuestionByName("q1").expression).toBe("{m.r3.c1} + 1");
  expect(banners[0].fieldCss).not.toContain("sd-formbox--error");
  // a new column
  matrix.addColumn("c2");
  expect(banners[2].fieldCss).not.toContain("sd-formbox--error");
  // a new multiple text item
  creator.survey.getQuestionByName("mt").addItem("item2");
  expect(banners[3].fieldCss).not.toContain("sd-formbox--error");
});
test("Expression question: an unrelated property change doesn't check the banner's problem flag again", (): any => {
  const { creator, question, adorner } = createExpressionAdorner({
    elements: [{ type: "text", name: "a" }, { type: "expression", name: "q1", expression: "{a} + 1" }]
  });
  creator.expressionsValidateVariables = true;
  const banner = adorner.expressionBanner;
  const spy = vi.spyOn(question, "validateExpression");
  onTestFinished(() => spy.mockRestore());
  banner.fieldCss;
  expect(spy).toHaveBeenCalledTimes(1);
  const a = creator.survey.getQuestionByName("a");
  a.title = "A";
  a.isRequired = true;
  question.title = "Total";
  creator.survey.title = "Survey";
  banner.fieldCss;
  expect(spy).toHaveBeenCalledTimes(1);
});
test("Expression question: deleting a question checks the problem flag of the banners that render again, once each", (): any => {
  keepExpressionsOnDeleting();
  const creator = new CreatorTester();
  const elements: Array<any> = [{ type: "text", name: "a" }, { type: "text", name: "b" }];
  for (let i = 1; i <= 200; i++) elements.push({ type: "expression", name: "q" + i, expression: "{a} + " + i });
  creator.JSON = { elements: elements };
  creator.expressionsValidateVariables = true;
  const questions = creator.survey.getAllQuestions().filter(q => q.getType() === "expression");
  const adorners = questions.map(q => new QuestionAdornerViewModel(creator, q, <any>undefined));
  const spies = questions.map(q => vi.spyOn(q, "validateExpression"));
  onTestFinished(() => spies.forEach(s => s.mockRestore()));
  const validationCount = (): number => spies.reduce((sum, s) => sum + s.mock.calls.length, 0);
  // every banner renders once
  adorners.forEach(a => a.expressionBanner.fieldCss);
  expect(validationCount()).toBe(200);
  // an unrelated question goes: the flags are reset, nothing is checked until a banner renders again
  creator.deleteElement(creator.survey.getQuestionByName("b"));
  expect(validationCount()).toBe(200);
  // 20 banners render again, some of them twice
  for (let i = 0; i < 20; i++) {
    adorners[i].expressionBanner.fieldCss;
    adorners[i].expressionBanner.fieldCss;
  }
  expect(validationCount()).toBe(220);
  // the referenced question goes: the rendered banners show the problem
  creator.deleteElement(creator.survey.getQuestionByName("a"));
  expect(adorners[0].expressionBanner.fieldCss).toContain("sd-formbox--error");
  expect(adorners[199].expressionBanner.fieldCss).toContain("sd-formbox--error");
  expect(validationCount()).toBe(222);
  adorners.forEach(a => a.dispose());
  const designer = creator.getPlugin<TabDesignerPlugin>("designer", false);
  expect(designer["expressionBanners"].size).toBe(0);
});

// The editor's classes follow the designer survey
test("Expression question: the banner field and its editor get the designer survey's comment classes", (): any => {
  useFakeFocusTimers();
  const creator = new CreatorTester();
  creator.onSurveyInstanceCreated.add((_, options) => {
    if (options.area !== "designer-tab") return;
    options.survey.css = { comment: { root: "my-comment", onError: "my-comment--error" } };
  });
  creator.JSON = { elements: [{ type: "expression", name: "q1", expression: "1 +" }] };
  const question = creator.survey.getQuestionByName("q1");
  const designerComment = creator.survey.css.comment;
  const designerCss = JSON.stringify(creator.survey.css);
  const mergeSpy = vi.spyOn(SurveyModel.prototype, "mergeValues");
  onTestFinished(() => mergeSpy.mockRestore());
  const adorner = new QuestionAdornerViewModel(creator, question, <any>undefined);
  const banner = adorner.expressionBanner;
  // the field: an expression with an error
  expect(banner.fieldCss).toContain("my-comment");
  expect(banner.fieldCss).toContain("my-comment--error");
  // nothing is copied until the edit starts
  expect(mergeSpy).not.toHaveBeenCalled();
  banner.startEditing();
  const editor = banner.editor;
  expect(editor.textAreaModel.getCssClasses().root).toContain("my-comment");
  expect(editor.textAreaModel.getCssClasses().root).not.toContain("my-comment--error");
  editor.addError("Error");
  expect(editor.textAreaModel.getCssClasses().root).toContain("my-comment--error");
  // the copy leaves the designer survey and the default classes as they are
  expect(editor.survey).not.toBe(creator.survey);
  expect(creator.survey.css.comment).toBe(designerComment);
  expect(JSON.stringify(creator.survey.css)).toBe(designerCss);
  expect(new SurveyModel().css.comment.root).not.toContain("my-comment");
  banner.cancelEditing();
  expect(JSON.stringify(creator.survey.css)).toBe(designerCss);
});
function createFitInput(): { input: HTMLElement, setWidth: (width: number) => void } {
  const input = document.createElement("div");
  input.style.paddingLeft = "16px";
  input.style.borderWidth = "0";
  input.style.setProperty("--sjs2-base-unit-size", "8px");
  document.body.appendChild(input);
  onTestFinished(() => input.remove());
  let width = 0;
  Object.defineProperty(input, "offsetWidth", { get: () => width });
  return { input, setWidth: (val: number) => width = val };
}
test("Expression toolbar fit: the button size and the toolbar's padding come from the theme's tokens", (): any => {
  const { input, setWidth } = createFitInput();
  const fit = () => fitExpressionToolbar(input);
  // the defaults: 2 buttons need 16 + 128 + 2 * 40 + 2 * 4 + 16 = 248px
  setWidth(248);
  expect(fit()).toBe(2);
  setWidth(247);
  expect(fit()).toBe(1);
  // a 48px button and 8px of padding on each side: 2 buttons need 16 + 128 + 2 * 48 + 2 * 8 + 16 = 272px, one 224px.
  // A browser gives the theme's tokens as calc()s with the base unit in them
  const tokens = [["48px", "8px"], ["calc(8px * 6)", "calc(8px * 1)"], ["calc(96px / 2)", "calc(0.5 * 16px)"]];
  for (const [size, spacing] of tokens) {
    input.style.setProperty("--sjs2-size-x500", size);
    input.style.setProperty("--sjs2-spacing-x050", spacing);
    setWidth(271);
    expect(fit(), size).toBe(1);
    expect(input.style.getPropertyValue("--ctr-expression-editor-toolbar-button-count")).toBe("1");
    setWidth(272);
    expect(fit(), size).toBe(2);
    setWidth(223);
    expect(fit(), size).toBe(0);
    setWidth(224);
    expect(fit(), size).toBe(1);
  }
  // only the button's size changes: 2 buttons need 16 + 128 + 2 * 48 + 2 * 4 + 16 = 264px
  input.style.removeProperty("--sjs2-spacing-x050");
  setWidth(263);
  expect(fit()).toBe(1);
  setWidth(264);
  expect(fit()).toBe(2);
  // tokens the fit can't read: the defaults in base units, the padding's in the spacing unit if there is one
  input.style.setProperty("--sjs2-size-x500", "3rem");
  input.style.setProperty("--sjs2-spacing-x050", "calc(1rem + 2px)");
  setWidth(247);
  expect(fit()).toBe(1);
  setWidth(248);
  expect(fit()).toBe(2);
  // a 12px spacing unit: 6px of padding on each side, 2 buttons need 16 + 128 + 2 * 40 + 2 * 6 + 16 = 252px
  input.style.setProperty("--sjs2-base-unit-spacing", "12px");
  setWidth(251);
  expect(fit()).toBe(1);
  setWidth(252);
  expect(fit()).toBe(2);
});
test("Expression toolbar fit: a length token in px", (): any => {
  expect(parsePxLength("40px")).toBe(40);
  expect(parsePxLength(" 4.5px ")).toBe(4.5);
  expect(parsePxLength("calc(8px * 5)")).toBe(40);
  expect(parsePxLength("calc(8px * 0.50)")).toBe(4);
  expect(parsePxLength("calc(0.5 * 8px)")).toBe(4);
  expect(parsePxLength("calc(10px * 3 / 2)")).toBe(15);
  // what the fit can't read
  expect(parsePxLength("")).toBeUndefined();
  expect(parsePxLength(undefined)).toBeUndefined();
  expect(parsePxLength("5")).toBeUndefined();
  expect(parsePxLength("2.5rem")).toBeUndefined();
  expect(parsePxLength("calc(8px * 2px)")).toBeUndefined();
  expect(parsePxLength("calc(2 / 8px)")).toBeUndefined();
  expect(parsePxLength("calc(8px / 0)")).toBeUndefined();
  expect(parsePxLength("calc(8px + 2px)")).toBeUndefined();
  expect(parsePxLength("calc(var(--sjs2-base-unit-size) * 5)")).toBeUndefined();
  expect(parsePxLength("calc(8px * (5))")).toBeUndefined();
});
test("Expression toolbar fit: the button count of expression-editor.scss is the constant, and the engine's toolbar has as many", (): any => {
  const scss = fs.readFileSync(path.resolve(__dirname, "../src/components/expression-editor.scss"), "utf8");
  const match = /\$expression-editor-toolbar-button-count:\s*(\d+)\s*;/.exec(scss);
  expect(match).toBeTruthy();
  expect(Number(match[1])).toBe(expressionToolbarButtonCount);
  const { adorner } = createExpressionAdorner({ elements: [{ type: "expression", name: "q1", expression: "1" }] });
  adorner.expressionBanner.startEditing();
  expect(adorner.expressionBanner.editor.ensureEditor().toolbar.actions.length).toBe(expressionToolbarButtonCount);
  adorner.expressionBanner.cancelEditing();
});
test("Expression toolbar fit: the editor's fit is a call of its own, updateMirror only syncs the mirror", (): any => {
  const { adorner } = createExpressionAdorner({ elements: [{ type: "expression", name: "q1", expression: "1" }] });
  const banner = adorner.expressionBanner;
  banner.startEditing();
  const question = banner.editor;
  const engine = question.ensureEditor();
  const { input: textarea, setWidth } = createFitInput();
  const mirror = document.createElement("div");
  const countOnInput = () => textarea.style.getPropertyValue("--ctr-expression-editor-toolbar-button-count");
  // one button needs 16 + 128 + 40 + 2 * 4 + 16 = 208px
  setWidth(220);
  question.updateMirror(<HTMLTextAreaElement>textarea, mirror);
  expect(engine.toolbarButtonLimit).toBeUndefined();
  expect(countOnInput()).toBe("");
  // the mirror still copies the textarea's metrics
  expect(mirror.style.paddingLeft).toBe("16px");
  question.fitEditorToolbar(textarea);
  expect(engine.toolbarButtonLimit).toBe(1);
  expect(countOnInput()).toBe("1");
  expect(engine.toolbar.actions.filter(a => a.visible).map(a => a.id)).toEqual(["expression-insert-variable"]);
  // nothing to fit: no textarea, or no toolbar
  expect(() => question.fitEditorToolbar(undefined)).not.toThrow();
  expect(engine.toolbarButtonLimit).toBe(1);
  question.readOnly = true;
  setWidth(400);
  question.fitEditorToolbar(textarea);
  expect(engine.toolbarButtonLimit).toBe(1);
  banner.cancelEditing();
});
