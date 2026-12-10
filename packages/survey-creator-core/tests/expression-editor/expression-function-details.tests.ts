import { ExpressionEditorModel } from "../../src/expression-editor/expression-editor";
import { ExpressionPickerModel } from "../../src/expression-editor/expression-picker";
import { IExpressionFunctionDescription } from "../../src/expression-editor/expression-editor-types";
import { createCreator, createEditor } from "./helpers";

const json = { elements: [{ type: "text", name: "target" }] };

function openPicker(editor: ExpressionEditorModel, actionId: string): ExpressionPickerModel {
  const action = editor.toolbar.getActionById(actionId);
  action.action(action, true);
  return action.popupModel.contentComponentData.model;
}

const full: IExpressionFunctionDescription = {
  name: "fn", signature: "fn(herd: array)", description: "Counts the unicorns",
  parameters: [{ name: "herd", text: "herd: array", description: "The herd" }], returnType: "number", resultText: "Returns: number"
};

describe("Expression editor: a function's details", () => {
  let editor: ExpressionEditorModel;
  beforeEach(() => {
    editor = createEditor(createCreator(json), "target", "defaultValueExpression");
  });
  test("collapsed: the description only; expanded: the signature, the description, the parameters and the result", () => {
    const details = editor.functionDetails;
    expect(details.expanded).toBe(false);
    expect(details.canToggle(full)).toBe(true);
    expect(details.getView(full)).toEqual({ description: "Counts the unicorns", parameters: [] });
    const toggle = details.toggleAction;
    expect(toggle.title).toBe("Show details");
    expect(toggle.ariaExpanded).toBe(false);
    toggle.action(toggle, true);
    expect(details.expanded).toBe(true);
    expect(details.getView(full)).toEqual({
      signature: "fn(herd: array)", description: "Counts the unicorns",
      parameters: [{ name: "herd", text: "herd: array", description: "The herd" }], resultText: "Returns: number"
    });
    expect(toggle.title).toBe("Hide details");
    expect(toggle.ariaExpanded).toBe(true);
    toggle.action(toggle, true);
    expect(details.expanded).toBe(false);
    expect(toggle.title).toBe("Show details");
  });
  test("no description: the signature, and no toggle", () => {
    const details = editor.functionDetails;
    const noDescription: IExpressionFunctionDescription = {
      name: "fn", signature: "fn(first)", parameters: [{ name: "first", text: "first" }], returnType: "number", resultText: "Returns: number"
    };
    expect(details.canToggle(noDescription)).toBe(false);
    expect(details.getView(noDescription)).toEqual({ signature: "fn(first)", parameters: [] });
    // expanded by another function: still the signature only
    details.expanded = true;
    expect(details.getView(noDescription)).toEqual({ signature: "fn(first)", parameters: [] });
  });
  test("a description and nothing more: no toggle", () => {
    const details = editor.functionDetails;
    const descriptionOnly: IExpressionFunctionDescription = { name: "fn", description: "Described only", parameters: [] };
    expect(details.canToggle(descriptionOnly)).toBe(false);
    expect(details.getView(descriptionOnly)).toEqual({ description: "Described only", parameters: [] });
    expect(details.canToggle(undefined)).toBe(false);
    expect(details.getView(undefined)).toBeUndefined();
  });
  test("the suggestions and the pickers share the state", () => {
    const functions = openPicker(editor, "expression-insert-function");
    const variables = openPicker(editor, "expression-insert-variable");
    expect(functions.functionDetails).toBe(editor.functionDetails);
    expect(variables.functionDetails).toBe(editor.functionDetails);
    functions.functionDetails.toggleAction.action(functions.functionDetails.toggleAction, true);
    expect(editor.functionDetails.expanded).toBe(true);
  });
  test("the toggle is the smallest tertiary button", () => {
    expect(editor.functionDetails.toggleAction.appearance).toEqual({ style: "brand", mode: "tertiary", size: "xx-small" });
  });
  test("the popups keep their width while the rows change: the expanded details make them wider", () => {
    const expandedCss = "svc-expression-editor__popup--details-expanded";
    const suggestions = editor.suggestionsPopup;
    const functions = editor.toolbar.getActionById("expression-insert-function").popupModel;
    const variables = editor.toolbar.getActionById("expression-insert-variable").popupModel;
    [suggestions, functions, variables].forEach(popup => expect(popup.cssClass.split(" ")).not.toContain(expandedCss));
    editor.functionDetails.toggle();
    [suggestions, functions].forEach(popup => expect(popup.cssClass.split(" ")).toContain(expandedCss));
    // the variable picker shows no function's details
    expect(variables.cssClass.split(" ")).not.toContain(expandedCss);
    // the other classes stay
    expect(suggestions.cssClass.split(" ")).toContain("svc-expression-editor__suggestions");
    expect(functions.cssClass.split(" ")).toContain("svc-expression-editor__picker-popup");
    editor.functionDetails.toggle();
    [suggestions, functions, variables].forEach(popup => expect(popup.cssClass.split(" ")).not.toContain(expandedCss));
  });
  test("popups created while the details are expanded are wide", () => {
    editor.functionDetails.expanded = true;
    const expandedCss = "svc-expression-editor__popup--details-expanded";
    expect(editor.suggestionsPopup.cssClass.split(" ")).toContain(expandedCss);
    expect(editor.toolbar.getActionById("expression-insert-function").popupModel.cssClass.split(" ")).toContain(expandedCss);
    expect(editor.toolbar.getActionById("expression-insert-variable").popupModel.cssClass.split(" ")).not.toContain(expandedCss);
  });
  test("an open popup is measured again on toggling: its width and height change", () => {
    const functions = editor.toolbar.getActionById("expression-insert-function").popupModel;
    const variables = editor.toolbar.getActionById("expression-insert-variable").popupModel;
    openPicker(editor, "expression-insert-function");
    openPicker(editor, "expression-insert-variable");
    const measured: Array<string> = [];
    functions.recalculatePositionAfterRender = () => measured.push("functions");
    variables.recalculatePositionAfterRender = () => measured.push("variables");
    editor.functionDetails.toggle();
    expect(measured).toEqual(["functions"]);
  });
});
