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
});
