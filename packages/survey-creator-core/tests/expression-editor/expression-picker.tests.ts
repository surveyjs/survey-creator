import { FunctionFactory, IAction } from "survey-core";
import { ExpressionEditorModel } from "../../src/expression-editor/expression-editor";
import { ExpressionPickerModel } from "../../src/expression-editor/expression-picker";
import { CreatorTester } from "../creator-tester";
import { createCreator, createEditor } from "./helpers";

const json = {
  elements: [
    { type: "text", name: "age", title: "Your age" },
    { type: "text", name: "income", title: "Monthly salary" },
    {
      type: "matrixdropdown", name: "m", title: "Products",
      columns: [{ name: "price", title: "Unit price", cellType: "text" }], rows: [{ value: "r1", text: "Apples" }]
    },
    { type: "text", name: "target" }
  ],
  calculatedValues: [{ name: "total", expression: "1" }]
};

function openPicker(editor: ExpressionEditorModel, actionId: string): ExpressionPickerModel {
  const action = editor.toolbar.getActionById(actionId);
  action.action(action, true);
  return action.popupModel.contentComponentData.model;
}
function rowIds(picker: ExpressionPickerModel): Array<string> {
  return picker.list.actions.map(a => a.id);
}
function key(name: string, options?: any): any {
  return { key: name, ...options };
}

describe("Expression editor: the variable picker", () => {
  let creator: CreatorTester;
  let editor: ExpressionEditorModel;
  beforeEach(() => {
    creator = createCreator(json);
    editor = createEditor(creator, "target", "visibleIf");
  });
  test("rows show names and paths; the search matches the title; the details show the highlighted row's title", () => {
    const picker = openPicker(editor, "expression-insert-variable");
    expect(picker.list.actions.map(a => a.title)).toEqual(["age", "income", "m.r1.price", "total"]);
    expect(picker.highlightedItem.id).toBe("variable:age");
    expect(picker.variableTitle).toBe("Your age");
    expect(picker.functionDescription).toBeUndefined();
    picker.filterText = "salary";
    expect(rowIds(picker)).toEqual(["variable:income"]);
    expect(picker.variableTitle).toBe("Monthly salary");
    // a matrix cell: its title path, as the condition list builds it with the titles on
    picker.filterText = "unit price";
    expect(rowIds(picker)).toEqual(["variable:m.r1.price"]);
    expect(picker.variableTitle).toBe("Products.Apples.Unit price");
    // a calculated value has no title other than its name: no details
    picker.filterText = "tot";
    expect(rowIds(picker)).toEqual(["variable:total"]);
    expect(picker.variableTitle).toBeUndefined();
  });
  test("the titles are there when the creator shows titles: rows still show the names", () => {
    creator.useElementTitles = true;
    const picker = openPicker(editor, "expression-insert-variable");
    // in the condition list's order: sorted by the shown texts, the titles
    expect(picker.list.actions.map(a => a.title)).toEqual(["income", "m.r1.price", "total", "age"]);
    picker.filterText = "salary";
    expect(picker.variableTitle).toBe("Monthly salary");
    picker.filterText = "income";
    expect(rowIds(picker)).toEqual(["variable:income"]);
  });
  test("the details render the title through the survey's markdown, as the designer shows it", () => {
    const survey = creator.survey;
    survey.getQuestionByName("age").title = "Your <em>age</em>";
    const calls: Array<string> = [];
    survey.onTextMarkdown.add((_, options) => {
      if (options.name !== "title") return;
      calls.push(options.element.name + ": " + options.text);
      if (options.text.indexOf("<") > -1) options.html = options.text;
    });
    const picker = openPicker(editor, "expression-insert-variable");
    expect(picker.variableTitle).toBe("Your <em>age</em>");
    expect(picker.locVariableTitle.hasHtml).toBe(true);
    expect(picker.locVariableTitle.renderedHtml).toBe("Your <em>age</em>");
    // the question that holds the variable renders its title
    expect(calls).toContain("age: Your <em>age</em>");
    // a title without markup: plain text
    picker.filterText = "salary";
    expect(picker.locVariableTitle.hasHtml).toBe(false);
    expect(picker.locVariableTitle.renderedHtml).toBe("Monthly salary");
    // no title other than the name: no details
    picker.filterText = "tot";
    expect(picker.locVariableTitle).toBeUndefined();
  });
  test("prefix matches come first; nothing matches: nothing highlighted, Apply disabled", () => {
    const picker = openPicker(editor, "expression-insert-variable");
    const apply = picker.footer.getActionById("expression-picker-apply");
    expect(apply.enabled).toBe(true);
    // "total" starts with "t"; "Monthly salary" and "Unit price" only contain it
    picker.filterText = "t";
    expect(rowIds(picker)).toEqual(["variable:total", "variable:income", "variable:m.r1.price"]);
    picker.filterText = "zzz";
    expect(rowIds(picker)).toEqual([]);
    expect(picker.highlightedItem).toBeUndefined();
    expect(apply.enabled).toBe(false);
    expect(picker.onSearchKeyDown(key("Enter"))).toBe(true);
    expect(editor.text).toBe("");
    expect(editor.toolbar.getActionById("expression-insert-variable").popupModel.isVisible).toBe(true);
  });
  test("the keys: Up and Down move the highlight around, Enter applies, Esc cancels", () => {
    editor.setText("1 < ", 4);
    const action = editor.toolbar.getActionById("expression-insert-variable");
    let picker = openPicker(editor, "expression-insert-variable");
    expect(picker.onSearchKeyDown(key("ArrowDown"))).toBe(true);
    expect(picker.highlightedItem.id).toBe("variable:income");
    expect(picker.list.selectedItem.id).toBe("variable:income");
    expect(picker.activeDescendant).toBe(picker.list.actions[1].elementId);
    expect(picker.onSearchKeyDown(key("ArrowUp"))).toBe(true);
    expect(picker.onSearchKeyDown(key("ArrowUp"))).toBe(true);
    expect(picker.highlightedItem.id).toBe("variable:total");
    expect(picker.onSearchKeyDown(key("ArrowDown"))).toBe(true);
    expect(picker.highlightedItem.id).toBe("variable:age");
    // Shift+Arrow selects text in the search box; a composition owns its keys; other keys type
    expect(picker.onSearchKeyDown(key("ArrowDown", { shiftKey: true }))).toBe(false);
    expect(picker.onSearchKeyDown(key("Enter", { isComposing: true }))).toBe(false);
    expect(picker.onSearchKeyDown(key("a"))).toBe(false);
    expect(picker.onSearchKeyDown(key("Escape"))).toBe(true);
    expect(action.popupModel.isVisible).toBe(false);
    expect(editor.text).toBe("1 < ");
    picker = openPicker(editor, "expression-insert-variable");
    picker.onSearchKeyDown(key("ArrowDown"));
    expect(picker.onSearchKeyDown(key("Enter"))).toBe(true);
    expect(editor.text).toBe("1 < {income}");
    expect(editor.selectionStart).toBe(12);
    expect(action.popupModel.isVisible).toBe(false);
  });
  test("Cancel closes with no change; the next opening starts with an empty search and the first row", () => {
    const action = editor.toolbar.getActionById("expression-insert-variable");
    let picker = openPicker(editor, "expression-insert-variable");
    const cancel = picker.footer.getActionById("expression-picker-cancel");
    expect(cancel.title).toBe("Cancel");
    expect(picker.footer.getActionById("expression-picker-apply").title).toBe("Apply");
    picker.filterText = "sal";
    cancel.action();
    expect(action.popupModel.isVisible).toBe(false);
    expect(editor.text).toBe("");
    expect(rowIds(picker)).toEqual([]);
    picker = openPicker(editor, "expression-insert-variable");
    expect(picker.filterText).toBe("");
    expect(rowIds(picker)).toHaveLength(4);
    expect(picker.highlightedItem.id).toBe("variable:age");
  });
  test("survey-core's own footer (a dropdown shown as an overlay) is removed: the picker has its own bar", () => {
    const popup = editor.toolbar.getActionById("expression-insert-variable").popupModel;
    expect(popup.updateFooterActions([<IAction>{ id: "cancel" }])).toEqual([]);
  });
  test("the editor disposes its pickers once its toolbar is there", () => {
    const picker = openPicker(editor, "expression-insert-variable");
    expect(() => editor.dispose()).not.toThrow();
    expect(picker.isDisposed).toBe(true);
  });
  test("the list is named by the button; the rows are no Tab stops: the search box keeps the focus", () => {
    const picker = openPicker(editor, "expression-insert-variable");
    expect(picker.list.listAriaLabel).toBe("Insert question or variable");
    expect(picker.list.actions.every(a => a.disableTabStop)).toBe(true);
  });
  test("the rows' ids are unique and hold no spaces", () => {
    const picker = openPicker(editor, "expression-insert-variable");
    const ids = picker.list.actions.map(a => a.elementId);
    expect(ids.every(id => !!id && id.indexOf(" ") < 0)).toBe(true);
    expect(new Set(ids).size).toBe(ids.length);
    expect(picker.listId.indexOf(picker.elementId)).toBe(0);
  });
  describe("a double click", () => {
    let picker: ExpressionPickerModel;
    let root: HTMLElement;
    let details: HTMLElement;
    // the picker as the renderers draw it: a row's DOM id is its action's elementId
    beforeEach(() => {
      editor.setText("1 < ", 4);
      picker = openPicker(editor, "expression-insert-variable");
      root = document.createElement("div");
      picker.list.actions.forEach(action => {
        const row = document.createElement("li");
        row.setAttribute("role", "option");
        row.id = action.elementId;
        row.appendChild(document.createElement("span"));
        root.appendChild(row);
      });
      details = document.createElement("div");
      root.appendChild(details);
    });
    const rowContent = (index: number): Element => root.children[index].firstElementChild;
    const isPickerVisible = (): boolean => editor.toolbar.getActionById("expression-insert-variable").popupModel.isVisible;
    // the browser's order: mousedown (detail: the click's number), click, mousedown, click, dblclick
    const doubleClick = (first: Element, second: Element): number => {
      let stopped = 0;
      [first, second].forEach((target, index) => {
        picker.onMouseDown(<any>{ target: target, detail: index + 1 });
        const action = picker.list.actions.filter(a => a.elementId === target.parentElement.id)[0];
        if (!!action) picker.list.onItemClick(action);
      });
      picker.onDoubleClick(<any>{ target: second, stopPropagation: () => stopped++ });
      return stopped;
    };
    test("on a row applies it and closes the picker; the designer under the picker doesn't get it", () => {
      expect(doubleClick(rowContent(1), rowContent(1))).toBe(1);
      expect(editor.text).toBe("1 < {income}");
      expect(editor.selectionStart).toBe(12);
      expect(isPickerVisible()).toBe(false);
    });
    test("applies the row it started on when the first click moves the rows or the details cover the row", () => {
      doubleClick(rowContent(1), rowContent(2));
      expect(editor.text).toBe("1 < {income}");
      editor.setText("1 < ", 4);
      openPicker(editor, "expression-insert-variable");
      picker.list.actions.forEach((action, index) => root.children[index].id = action.elementId);
      doubleClick(rowContent(3), details);
      expect(editor.text).toBe("1 < {total}");
    });
    test("that starts outside the rows applies nothing", () => {
      expect(doubleClick(details, details)).toBe(1);
      doubleClick(details, rowContent(1));
      // a row clicked before, and then a double click elsewhere
      picker.onMouseDown(<any>{ target: rowContent(1), detail: 1 });
      doubleClick(details, details);
      expect(editor.text).toBe("1 < ");
      expect(isPickerVisible()).toBe(true);
    });
    test("applies nothing when the list has changed since its first click", () => {
      picker.onMouseDown(<any>{ target: rowContent(1), detail: 1 });
      picker.filterText = "tot";
      picker.onDoubleClick(<any>{ target: rowContent(1), stopPropagation: () => { } });
      expect(editor.text).toBe("1 < ");
      expect(isPickerVisible()).toBe(true);
    });
  });
});

describe("Expression editor: the function picker", () => {
  test("a row shows the function icon, as in the suggestions; the variable picker's rows keep survey-core's", () => {
    const editor = createEditor(createCreator(json), "target", "defaultValueExpression");
    const picker = openPicker(editor, "expression-insert-function");
    expect(picker.list.itemComponent).toBe("svc-expression-editor-suggestion");
    const iif = picker.list.actions.filter(a => a.id === "function:iif")[0];
    expect(iif.data.iconName).toBe("icon-toolbox-expression-24x24");
    // the icon is the row's, not survey-core's: the row keeps the list's height
    expect(iif.iconName).toBeFalsy();
    expect(openPicker(editor, "expression-insert-variable").list.itemComponent).not.toBe("svc-expression-editor-suggestion");
  });
  test("the search matches the description; the details show the full description", () => {
    FunctionFactory.Instance.register({
      name: "testPickerFn", func: () => 1, description: "Counts the unicorns", returnType: "number",
      parameters: [{ name: "herd", type: "array", description: "The herd" }]
    });
    try {
      const editor = createEditor(createCreator(json), "target", "defaultValueExpression");
      const picker = openPicker(editor, "expression-insert-function");
      expect(picker.list.actions.some(a => a.id === "function:iif")).toBe(true);
      picker.filterText = "unicorn";
      expect(rowIds(picker)).toEqual(["function:testPickerFn"]);
      expect(picker.list.actions[0].title).toBe("testPickerFn");
      expect(picker.variableTitle).toBeUndefined();
      expect(picker.functionDescription).toEqual({
        name: "testPickerFn", signature: "testPickerFn(herd: array)", description: "Counts the unicorns",
        parameters: [{ name: "herd", text: "herd: array", description: "The herd" }], returnType: "number", resultText: "Returns: number"
      });
      picker.apply();
      expect(editor.text).toBe("testPickerFn()");
      expect(editor.selectionStart).toBe("testPickerFn(".length);
      // the suggestions at the caret match the names only
      editor.setText("unicorn", 7);
      editor.requestSuggestions();
      expect((editor.getSuggestions()?.items || []).some(item => item.id === "function:testPickerFn")).toBe(false);
    } finally {
      FunctionFactory.Instance.unregister("testPickerFn");
    }
  });
  test("a function registered without its parameters: no signature; nothing but its name: no details", () => {
    FunctionFactory.Instance.register("testPickerNoParams", () => 1);
    FunctionFactory.Instance.register({ name: "testPickerDescribed", func: () => 1, description: "Described only" });
    try {
      const editor = createEditor(createCreator(json), "target", "defaultValueExpression");
      const picker = openPicker(editor, "expression-insert-function");
      picker.filterText = "testPickerNoParams";
      expect(picker.highlightedItem.id).toBe("function:testPickerNoParams");
      expect(picker.functionDescription).toBeUndefined();
      picker.filterText = "testPickerDescribed";
      expect(picker.functionDescription).toEqual({ name: "testPickerDescribed", description: "Described only", parameters: [] });
    } finally {
      FunctionFactory.Instance.unregister("testPickerNoParams");
      FunctionFactory.Instance.unregister("testPickerDescribed");
    }
  });
  test("a function with visible: false is not listed; visible: true or not set is listed", () => {
    FunctionFactory.Instance.register({ name: "testPickerObsolete", func: () => 1, visible: false });
    FunctionFactory.Instance.register({ name: "testPickerVisible", func: () => 1, visible: true });
    try {
      const editor = createEditor(createCreator(json), "target", "defaultValueExpression");
      const picker = openPicker(editor, "expression-insert-function");
      const all = rowIds(picker);
      expect(all).toContain("function:dateDiff");
      expect(all).toContain("function:testPickerVisible");
      ["testPickerObsolete", "diffDays", "propertyValue"].forEach(name => expect(all, name).not.toContain("function:" + name));
    } finally {
      FunctionFactory.Instance.unregister("testPickerObsolete");
      FunctionFactory.Instance.unregister("testPickerVisible");
    }
  });
  test("every match is listed: the caret suggestions keep their limit of 50", () => {
    for (let i = 0; i < 60; i++) {
      FunctionFactory.Instance.register("zzPickerFunc" + i, () => 1);
    }
    try {
      const editor = createEditor(createCreator(json), "target", "defaultValueExpression");
      const picker = openPicker(editor, "expression-insert-function");
      picker.filterText = "zzPicker";
      expect(rowIds(picker)).toHaveLength(60);
      editor.setText("zzPicker", 8);
      expect(editor.getSuggestions().items).toHaveLength(50);
    } finally {
      for (let i = 0; i < 60; i++) {
        FunctionFactory.Instance.unregister("zzPickerFunc" + i);
      }
    }
  });
});
