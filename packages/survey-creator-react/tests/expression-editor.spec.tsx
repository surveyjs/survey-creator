// The package targets React 17, ReactDOM.render is the API to mount into a real DOM node here.
/* eslint-disable react/no-deprecated */
import React from "react";
import ReactDOM from "react-dom";
import { act, Simulate } from "react-dom/test-utils";
import { QuestionExpressionEditModel, SurveyLogicUI } from "survey-creator-core";
import { FunctionFactory } from "survey-core";
import { Popup, ReactQuestionFactory, Survey, SurveyActionBar } from "survey-react-ui";
import { SurveyCreator } from "../src/SurveyCreator";
import { ExpressionEditorMirror, SurveyQuestionExpressionEdit } from "../src/custom-questions/ExpressionEditor";

describe("Expression editor (expressionedit)", () => {
  let container: HTMLDivElement;
  beforeEach(() => {
    container = document.createElement("div");
    document.body.appendChild(container);
  });
  afterEach(() => {
    ReactDOM.unmountComponentAtNode(container);
    document.body.removeChild(container);
  });

  function createQuestion(propertyName: string = "visibleIf"): QuestionExpressionEditModel {
    const creator = new SurveyCreator({});
    creator.expressionsValidateVariables = true;
    creator.JSON = {
      elements: [
        { type: "radiogroup", name: "fruit", choices: ["apple", "banana"] },
        { type: "text", name: "age", inputType: "number" },
        { type: "text", name: "q1" }
      ]
    };
    creator.selectElement(creator.survey.getQuestionByName("q1"));
    return creator.propertyGrid.getQuestionByName(propertyName) as QuestionExpressionEditModel;
  }
  function render(question: QuestionExpressionEditModel): HTMLTextAreaElement {
    act(() => {
      ReactDOM.render(ReactQuestionFactory.Instance.createQuestion("expressionedit", { question: question, creator: {}, isDisplayMode: false }), container);
    });
    return container.querySelector("textarea");
  }
  function type(textarea: HTMLTextAreaElement, text: string): void {
    act(() => {
      textarea.value = text;
      textarea.setSelectionRange(text.length, text.length);
      Simulate.change(textarea);
    });
  }
  function keyDown(textarea: HTMLTextAreaElement, key: string): void {
    act(() => {
      Simulate.keyDown(textarea, { key: key });
    });
  }
  // ids hold global counters: the snapshots must not depend on the tests run before
  function html(): string {
    return container.innerHTML.replace(/sq_\d+/g, "sq_N").replace(/sv-popup-\d+/g, "sv-popup-N").replace(/sv-action_\d+/g, "sv-action_N");
  }

  test("the closed editor", () => {
    const question = createQuestion();
    question.value = "{age} > 18 and iif({fruit} = 'apple', 1, 2) = 1";
    const textarea = render(question);
    expect(textarea.value).toBe("{age} > 18 and iif({fruit} = 'apple', 1, 2) = 1");
    // a textbox: ARIA in HTML allows no role on a textarea
    expect(textarea.getAttribute("role")).toBeNull();
    expect(textarea.getAttribute("aria-haspopup")).toBe("listbox");
    expect(textarea.getAttribute("aria-autocomplete")).toBe("list");
    expect(textarea.hasAttribute("aria-expanded")).toBe(false);
    // the list is not in the DOM before it opens: nothing to name
    expect(textarea.hasAttribute("aria-controls")).toBe(false);
    expect(container.querySelectorAll(".svc-expression-token--variable")).toHaveLength(2);
    const buttons = container.querySelectorAll(".svc-expression-editor__toolbar button");
    expect(Array.from(buttons).map(b => b.getAttribute("aria-label"))).toEqual(["Insert question or variable", "Insert function"]);
    expect(html()).toMatchSnapshot();
  });
  // the function description's lines: signature, description, a line per parameter, result; not the toggle
  function functionLines(root: Element): Array<string> {
    const fn = root.querySelector(".svc-expression-editor__function");
    if (!fn) return [];
    const lines: Array<string> = [];
    Array.from(fn.children).forEach(child => {
      if (child.classList.contains("svc-expression-editor__function-actions")) return;
      if (child.classList.contains("svc-expression-editor__function-parameters")) {
        Array.from(child.children).forEach(p => lines.push(Array.from(p.children).map(c => c.textContent).join(" | ")));
      } else {
        lines.push(child.textContent);
      }
    });
    return lines;
  }
  test("a focused function shows its name in the row and its description under the list, the rest on demand", () => {
    FunctionFactory.Instance.register({
      name: "testParamsDescr", func: () => 1, description: "Test description", returnType: "number",
      parameters: [{ name: "first", type: "number", description: "The first value" }, { name: "second" }, { name: "third", optional: true, description: "The third value" }]
    });
    try {
      const question = createQuestion("defaultValueExpression");
      const textarea = render(question);
      act(() => {
        textarea.focus();
      });
      type(textarea, "1 + testParamsDe");
      expect(question.editor.suggestionsList.focusedItem.id).toBe("function:testParamsDescr");
      const row = container.querySelector("#" + question.suggestionsListId + "_0 .svc-expression-editor__suggestion");
      expect(row.textContent).toBe("testParamsDescr");
      expect(row.querySelector(".svc-expression-editor__suggestion-detail")).toBeNull();
      const details = container.querySelector(".svc-expression-editor__suggestion-details");
      expect(functionLines(details)).toEqual(["Test description"]);
      const toggle = details.querySelector(".svc-expression-editor__function-toggle") as HTMLButtonElement;
      expect(toggle.textContent).toBe("Show details");
      expect(toggle.getAttribute("aria-expanded")).toBe("false");
      act(() => {
        toggle.click();
      });
      expect(question.editor.isSuggestionsVisible).toBe(true);
      expect(functionLines(details)).toEqual([
        "testParamsDescr(first: number, second, third?)",
        "Test description",
        "first: number | The first value",
        "second",
        "third? | The third value",
        "Returns: number"
      ]);
      expect(toggle.textContent).toBe("Hide details");
      expect(toggle.getAttribute("aria-expanded")).toBe("true");
      expect(container.querySelector(".svc-expression-editor__suggestion-description")).toBeNull();
    } finally {
      FunctionFactory.Instance.unregister("testParamsDescr");
    }
  });
  test("a focused operator shows its description", () => {
    const question = createQuestion();
    const textarea = render(question);
    act(() => {
      textarea.focus();
    });
    type(textarea, "{age} ");
    act(() => {
      Simulate.keyDown(textarea, { key: " ", ctrlKey: true });
    });
    expect(question.editor.suggestionsList.focusedItem.data.kind).toBe("operator");
    expect(container.querySelector(".svc-expression-editor__suggestion-description").textContent).toBeTruthy();
    expect(container.querySelector(".svc-expression-editor__function")).toBeNull();
  });
  test("the editor with the suggestions open", () => {
    const question = createQuestion();
    const textarea = render(question);
    act(() => {
      textarea.focus();
    });
    type(textarea, "{");
    expect(question.editor.isSuggestionsVisible).toBe(true);
    expect(textarea.hasAttribute("aria-expanded")).toBe(false);
    expect(textarea.getAttribute("aria-controls")).toBe(question.suggestionsListId);
    const list = container.querySelector("#" + question.suggestionsListId);
    expect(list).toBeTruthy();
    expect(textarea.getAttribute("aria-activedescendant")).toBe(question.suggestionsListId + "_0");
    expect(container.querySelector("#" + question.suggestionsListId + "_0")).toBeTruthy();
    expect(html()).toMatchSnapshot();
  });
  test("typing re-renders the mirror, not the editor, its toolbar or its popup", () => {
    const question = createQuestion();
    question.value = "{age} > 1";
    const textarea = render(question);
    act(() => {
      textarea.focus();
    });
    const renders = (type: any) => jest.spyOn(type.prototype, "renderElement");
    const editor = renders(SurveyQuestionExpressionEdit);
    const mirror = renders(ExpressionEditorMirror);
    const toolbar = renders(SurveyActionBar);
    const popup = renders(Popup);
    type(textarea, "{age} > 12");
    type(textarea, "{age} > 123");
    expect(container.querySelector(".svc-expression-editor__mirror").textContent).toContain("{age} > 123");
    expect(mirror).toHaveBeenCalledTimes(2);
    expect(editor).not.toHaveBeenCalled();
    expect(toolbar).not.toHaveBeenCalled();
    expect(popup).not.toHaveBeenCalled();
    jest.restoreAllMocks();
  });
  test("typing shows and moves the signature hint, and a problem at the caret in onTyping mode", () => {
    const question = createQuestion("defaultValueExpression");
    question.textUpdateMode = "onTyping";
    const textarea = render(question);
    act(() => {
      textarea.focus();
    });
    type(textarea, "iif(");
    const current = () => container.querySelector(".svc-expression-editor__signature-current")?.textContent;
    expect(container.querySelector(".svc-expression-editor__signature")).toBeTruthy();
    expect(current()).toContain("condition");
    expect(textarea.getAttribute("aria-describedby").split(" ")).toContain(question.signatureHintId);
    type(textarea, "iif(1, ");
    expect(current()).toContain("valueIfTrue");
    type(textarea, "1 >");
    expect(container.querySelector(".svc-expression-editor__signature")).toBeNull();
    expect(question.editor.isSuggestionsVisible).toBe(false);
    expect(container.querySelector(".svc-expression-editor__problem-popup").textContent).toContain("Syntax error");
    type(textarea, "1 > 2");
    expect(container.querySelector(".svc-expression-editor__problem-popup")).toBeNull();
  });
  test("a problem underline", () => {
    const question = createQuestion();
    question.value = "{agee} > 1";
    render(question);
    const underlined = container.querySelectorAll(".svc-expression-editor__problem");
    expect(Array.from(underlined).map(el => el.textContent).join("")).toBe("{agee}");
    expect(underlined[0].getAttribute("data-problem-index")).toBe("0");
    expect(html()).toMatchSnapshot();
  });
  test("a problem's fixes show while it is hovered, and a fix replaces the text", () => {
    const question = createQuestion();
    question.value = "{agee} > 1";
    const textarea = render(question);
    act(() => {
      question.hoveredProblemIndex = 0;
    });
    const popup = container.querySelector(".svc-expression-editor__problem-popup");
    expect(popup.textContent).toContain("Unknown variable");
    // it holds buttons: a group, not a tooltip
    expect(popup.getAttribute("role")).toBe("group");
    expect(textarea.getAttribute("aria-describedby").split(" ")).toContain(question.problemId);
    const fix = container.querySelector(".svc-expression-editor__fix") as HTMLButtonElement;
    expect(fix.textContent).toBe("Did you mean age?");
    act(() => {
      fix.click();
    });
    expect(question.value).toBe("{age} > 1");
    expect(textarea.value).toBe("{age} > 1");
    expect(container.querySelector(".svc-expression-editor__problem")).toBeNull();
  });
  test("Tab from the input reaches the fixes of the problem at the caret", () => {
    const question = createQuestion();
    question.value = "{agee} > 1";
    const textarea = render(question);
    act(() => {
      textarea.focus();
      textarea.setSelectionRange(2, 2);
      Simulate.select(textarea);
    });
    const fix = container.querySelector(".svc-expression-editor__fix") as HTMLButtonElement;
    expect(fix).toBeTruthy();
    act(() => {
      Simulate.blur(textarea, { relatedTarget: fix } as any);
    });
    expect(container.querySelector(".svc-expression-editor__fix")).toBe(fix);
    act(() => {
      Simulate.blur(fix, { relatedTarget: document.body } as any);
    });
    expect(container.querySelector(".svc-expression-editor__problem-popup")).toBeNull();
  });
  test("read-only: a problem shows its message without fixes", () => {
    const question = createQuestion();
    question.value = "{agee} > 1";
    question.readOnly = true;
    render(question);
    act(() => {
      question.hoveredProblemIndex = 0;
    });
    expect(container.querySelector(".svc-expression-editor__problem-popup").textContent).toContain("Unknown variable");
    expect(container.querySelector(".svc-expression-editor__fix")).toBeNull();
  });
  test("Up, Down, Enter and Esc reach the engine", () => {
    const question = createQuestion();
    const textarea = render(question);
    act(() => {
      textarea.focus();
    });
    type(textarea, "{");
    const list = question.editor.suggestionsList;
    expect(list.focusedItem.id).toBe("variable:age");
    keyDown(textarea, "ArrowDown");
    expect(list.focusedItem.id).toBe("variable:fruit");
    expect(textarea.getAttribute("aria-activedescendant")).toBe(question.suggestionsListId + "_1");
    keyDown(textarea, "ArrowUp");
    expect(list.focusedItem.id).toBe("variable:age");
    keyDown(textarea, "Escape");
    expect(question.editor.isSuggestionsVisible).toBe(false);
    act(() => {
      question.editor.requestSuggestions();
    });
    keyDown(textarea, "ArrowDown");
    keyDown(textarea, "Enter");
    expect(question.value).toBe("{fruit}");
    expect(textarea.value).toBe("{fruit}");
    expect(textarea.selectionStart).toBe(7);
  });
  test("a key the engine does not handle is not prevented", () => {
    const question = createQuestion();
    const textarea = render(question);
    let prevented = false;
    act(() => {
      Simulate.keyDown(textarea, { key: "a", preventDefault: () => prevented = true } as any);
    });
    expect(prevented).toBe(false);
  });
  function mouseDown(element: Element): MouseEvent {
    const event = new MouseEvent("mousedown", { bubbles: true, cancelable: true });
    act(() => {
      element.dispatchEvent(event);
    });
    return event;
  }
  test("a click on the toolbar keeps the focus in the textarea, a click in its picker does not", () => {
    const question = createQuestion();
    render(question);
    expect(mouseDown(container.querySelector(".svc-expression-editor__toolbar button")).defaultPrevented).toBe(true);
    act(() => {
      question.editor.toolbar.getActionById("expression-insert-variable").popupModel.show();
    });
    const search = container.querySelector(".svc-expression-editor__picker-search-input");
    expect(search.closest(".svc-expression-editor__toolbar")).toBeTruthy();
    expect(mouseDown(search).defaultPrevented).toBe(false);
  });
  test("in a popup (the condition popup) too: a click on the toolbar keeps the focus in the textarea", () => {
    const question = createQuestion();
    render(question);
    document.body.classList.add("sv-popup");
    try {
      expect(mouseDown(container.querySelector(".svc-expression-editor__toolbar button")).defaultPrevented).toBe(true);
      act(() => {
        question.editor.toolbar.getActionById("expression-insert-variable").popupModel.show();
      });
      expect(mouseDown(container.querySelector(".svc-expression-editor__picker-search-input")).defaultPrevented).toBe(false);
    } finally {
      document.body.classList.remove("sv-popup");
    }
  });
  test("a click in the suggestions, the signature hint and the problem keeps the focus in the textarea", () => {
    const question = createQuestion("defaultValueExpression");
    const textarea = render(question);
    act(() => {
      textarea.focus();
    });
    type(textarea, "iif(");
    expect(mouseDown(container.querySelector(".svc-expression-editor__signature")).defaultPrevented).toBe(true);
    type(textarea, "iif({");
    expect(question.editor.isSuggestionsVisible).toBe(true);
    expect(mouseDown(container.querySelector("#" + question.suggestionsListId + "_0")).defaultPrevented).toBe(true);
    act(() => {
      question.value = "{agee} > 1";
      question.hoveredProblemIndex = 0;
    });
    expect(mouseDown(container.querySelector(".svc-expression-editor__fix")).defaultPrevented).toBe(true);
  });
  test("an insert from the toolbar keeps the focus and puts the caret where the engine says", () => {
    const question = createQuestion("defaultValueExpression");
    const textarea = render(question);
    act(() => {
      textarea.focus();
    });
    type(textarea, "1 + ");
    // the toolbar's list takes the focus while it is open
    act(() => {
      textarea.blur();
    });
    const action = question.editor.toolbar.getActionById("expression-insert-function");
    const picker = action.popupModel.contentComponentData.model;
    act(() => {
      action.popupModel.show();
    });
    const iif = picker.list.actions.filter(a => a.title === "iif")[0];
    act(() => {
      picker.list.onItemClick(iif);
    });
    act(() => {
      picker.apply();
    });
    expect(textarea.value).toBe("1 + iif()");
    expect(document.activeElement).toBe(textarea);
    expect(textarea.selectionStart).toBe(question.editor.selectionStart);
    expect(textarea.selectionStart).toBe(8);
    // the choice is committed when the input is left
    expect(question.value).not.toBe("1 + iif()");
    act(() => {
      textarea.blur();
    });
    expect(question.value).toBe("1 + iif()");
  });
  test("a value set from outside updates the textarea", () => {
    const question = createQuestion();
    const textarea = render(question);
    act(() => {
      question.value = "{fruit} = 'apple'";
    });
    expect(textarea.value).toBe("{fruit} = 'apple'");
    expect(container.querySelectorAll(".svc-expression-token--string")).toHaveLength(1);
  });
  test("an invalid value set after rendering shows its underline", () => {
    const question = createQuestion();
    render(question);
    // outside act(): React 17 renders each change at once, as it does for a change from outside a React event
    question.value = "{agee} > 1";
    expect(Array.from(container.querySelectorAll(".svc-expression-editor__problem")).map(el => el.textContent).join("")).toBe("{agee}");
  });
  test("a new question rendered in place of the old one gets its own editor", () => {
    const creator = new SurveyCreator({});
    creator.JSON = {
      elements: [
        { type: "expression", name: "e1", expression: "age({d1})" },
        { type: "expression", name: "e2", expression: "dateDiff({d1}, {d2}, 'days')" },
        { type: "text", name: "d1", inputType: "date" },
        { type: "text", name: "d2", inputType: "date" }
      ]
    };
    const getQuestion = (name: string): QuestionExpressionEditModel => {
      creator.selectElement(creator.survey.getQuestionByName(name));
      return creator.propertyGrid.getQuestionByName("expression") as QuestionExpressionEditModel;
    };
    const first = getQuestion("e1");
    render(first);
    // a new grid survey: its question has the id of the old one, the key a renderer gives it
    const second = getQuestion("e2");
    expect(second).not.toBe(first);
    expect(second.id).toBe(first.id);
    const textarea = render(second);
    expect(second.editor).toBeTruthy();
    expect(container.querySelector(".svc-expression-editor")).toBeTruthy();
    expect(textarea.value).toBe("dateDiff({d1}, {d2}, 'days')");
    expect(container.querySelectorAll(".svc-expression-token--variable")).toHaveLength(2);
    type(textarea, "dateDiff({d1}, {d2}, 'days') + 1");
    expect(container.querySelector(".svc-expression-editor__mirror").textContent).toContain("+ 1");
  });
  test("without a property grid owner it renders a plain textarea", () => {
    const question = new QuestionExpressionEditModel("q");
    act(() => {
      ReactDOM.render(ReactQuestionFactory.Instance.createQuestion("expressionedit", { question: question, creator: {}, isDisplayMode: false }), container);
    });
    expect(container.querySelector("textarea")).toBeTruthy();
    expect(container.querySelector(".svc-expression-editor")).toBeNull();
  });
  test("it renders with no creator: it needs only the question", () => {
    const question = createQuestion();
    question.value = "{age} > 1";
    act(() => {
      ReactDOM.render(React.createElement(SurveyQuestionExpressionEdit, { question: question, isDisplayMode: false }), container);
    });
    const textarea = container.querySelector("textarea");
    expect(textarea).toBeTruthy();
    expect(textarea.value).toBe("{age} > 1");
    expect(container.querySelector(".svc-expression-editor")).toBeTruthy();
  });
  test("the function picker: the search box, the rows, the highlighted function's description and Cancel / Apply", () => {
    FunctionFactory.Instance.register({
      name: "testPickerFn", func: () => 1, description: "Counts the unicorns", returnType: "number",
      parameters: [{ name: "herd", type: "array", description: "The herd" }]
    });
    try {
      const question = createQuestion("defaultValueExpression");
      render(question);
      const action = question.editor.toolbar.getActionById("expression-insert-function");
      act(() => {
        action.popupModel.show();
      });
      const root = container.querySelector(".svc-expression-editor__picker--functions");
      expect(root).toBeTruthy();
      const search = root.querySelector(".svc-expression-editor__picker-search-input") as HTMLInputElement;
      expect(search.getAttribute("aria-label")).toBe("Insert function");
      expect(search.getAttribute("placeholder")).toBe("Type to search...");
      expect(Array.from(root.querySelectorAll(".svc-expression-editor__picker-footer button")).map(b => b.textContent)).toEqual(["Cancel", "Apply"]);
      act(() => {
        search.value = "unicorn";
        Simulate.change(search);
      });
      const rows = root.querySelectorAll("[role='option']");
      expect(Array.from(rows).map(r => r.textContent)).toEqual(["testPickerFn"]);
      expect(search.getAttribute("aria-activedescendant")).toBe(rows[0].id);
      expect(rows[0].getAttribute("aria-selected")).toBe("true");
      const details = root.querySelector(".svc-expression-editor__picker-details");
      expect(functionLines(details)).toEqual(["Counts the unicorns"]);
      act(() => {
        (details.querySelector(".svc-expression-editor__function-toggle") as HTMLButtonElement).click();
      });
      expect(functionLines(details)).toEqual([
        "testPickerFn(herd: array)", "Counts the unicorns", "herd: array | The herd", "Returns: number"
      ]);
      act(() => {
        Simulate.keyDown(search, { key: "Enter" });
      });
      // the choice is inserted, not committed: the input commits it when it is left
      expect(question.editor.text).toBe("testPickerFn()");
      expect(question.value).toBeFalsy();
      expect(action.popupModel.isVisible).toBe(false);
    } finally {
      FunctionFactory.Instance.unregister("testPickerFn");
    }
  });
  test("a function with no description: its signature, with no toggle", () => {
    FunctionFactory.Instance.register({ name: "testNoDescrFn", func: () => 1, returnType: "number", parameters: [{ name: "herd" }] });
    try {
      const question = createQuestion("defaultValueExpression");
      render(question);
      const action = question.editor.toolbar.getActionById("expression-insert-function");
      act(() => {
        action.popupModel.show();
      });
      const root = container.querySelector(".svc-expression-editor__picker--functions");
      const search = root.querySelector(".svc-expression-editor__picker-search-input") as HTMLInputElement;
      act(() => {
        search.value = "testNoDescrFn";
        Simulate.change(search);
      });
      const details = root.querySelector(".svc-expression-editor__picker-details");
      expect(functionLines(details)).toEqual(["testNoDescrFn(herd)"]);
      expect(details.querySelector(".svc-expression-editor__function-toggle")).toBeNull();
    } finally {
      FunctionFactory.Instance.unregister("testNoDescrFn");
    }
  });
  test("the variable picker with the mouse: a click on a row highlights it, Apply inserts it, Cancel closes", () => {
    const question = createQuestion();
    render(question);
    const action = question.editor.toolbar.getActionById("expression-insert-variable");
    act(() => {
      action.popupModel.show();
    });
    let root = container.querySelector(".svc-expression-editor__picker--variables");
    const rows = Array.from(root.querySelectorAll("[role='option']"));
    expect(root.querySelector("[role='listbox']").getAttribute("aria-label")).toBe("Insert question or variable");
    // the search box keeps the focus: the rows are no Tab stops
    expect(rows.every(r => r.getAttribute("tabindex") === "-1")).toBe(true);
    // nor is the list's scroller, which a browser makes one when nothing in it is focusable
    expect(root.querySelector(".svc-expression-editor__picker-list").getAttribute("tabindex")).toBe("-1");
    const fruit = rows.filter(r => r.textContent === "fruit")[0];
    act(() => {
      Simulate.click(fruit.querySelector(".sv-list__item-body") || fruit);
    });
    expect(question.value).toBeFalsy();
    expect(fruit.getAttribute("aria-selected")).toBe("true");
    const buttons = (): Array<HTMLButtonElement> => Array.from(container.querySelectorAll(".svc-expression-editor__picker-footer button"));
    act(() => {
      Simulate.click(buttons()[1]);
    });
    expect(question.editor.text).toBe("{fruit}");
    expect(question.value).toBeFalsy();
    expect(action.popupModel.isVisible).toBe(false);
    act(() => {
      action.popupModel.show();
    });
    root = container.querySelector(".svc-expression-editor__picker--variables");
    act(() => {
      Simulate.click(buttons()[0]);
    });
    expect(action.popupModel.isVisible).toBe(false);
    expect(question.editor.text).toBe("{fruit}");
  });
  test("the variable picker: the highlighted row's title; Esc closes it with no change", () => {
    const question = createQuestion();
    render(question);
    // the picker reads the survey when it opens
    question.editor.owner.survey.getQuestionByName("age").title = "Your age";
    const action = question.editor.toolbar.getActionById("expression-insert-variable");
    act(() => {
      action.popupModel.show();
    });
    const root = container.querySelector(".svc-expression-editor__picker--variables");
    const search = root.querySelector(".svc-expression-editor__picker-search-input") as HTMLInputElement;
    act(() => {
      search.value = "your";
      Simulate.change(search);
    });
    expect(Array.from(root.querySelectorAll("[role='option']")).map(r => r.textContent)).toEqual(["age"]);
    expect(root.querySelector(".svc-expression-editor__picker-title").textContent).toBe("Your age");
    let prevented = false;
    act(() => {
      Simulate.keyDown(search, { key: "Escape", preventDefault: () => prevented = true } as any);
    });
    expect(prevented).toBe(true);
    expect(action.popupModel.isVisible).toBe(false);
    expect(question.value).toBeFalsy();
  });
  test("a narrow editor hides the function button, then the variable button, on mount and on resize", () => {
    // jsdom lays out nothing: the width, the resize observer and the frame are the test's
    let width = 300;
    const widthSpy = jest.spyOn(HTMLElement.prototype, "offsetWidth", "get").mockImplementation(() => width);
    const callbacks: Array<() => void> = [];
    const win: any = window;
    const prevResizeObserver = win.ResizeObserver;
    win.ResizeObserver = class {
      constructor(callback: () => void) { callbacks.push(callback); }
      observe() { }
      disconnect() { }
    };
    const frames: Array<FrameRequestCallback> = [];
    const frameSpy = jest.spyOn(window, "requestAnimationFrame").mockImplementation((callback: FrameRequestCallback) => frames.push(callback));
    try {
      const question = createQuestion();
      const textarea = render(question);
      const buttons = () => Array.from(container.querySelectorAll(".svc-expression-editor__toolbar .sd-action-bar__item:not(.sd-action-bar__item--hidden) button")).map(el => el.getAttribute("aria-label"));
      const resize = (val: number) => {
        width = val;
        act(() => {
          callbacks.forEach(callback => callback());
          frames.splice(0).forEach(callback => callback(0));
        });
      };
      expect(buttons()).toEqual(["Insert question or variable", "Insert function"]);
      expect(textarea.style.getPropertyValue("--ctr-expression-editor-toolbar-button-count")).toBe("2");
      // no padding in jsdom: the text keeps 128px beside a 40px button and the toolbar's 8px padding
      resize(215);
      expect(buttons()).toEqual(["Insert question or variable"]);
      expect(textarea.style.getPropertyValue("--ctr-expression-editor-toolbar-button-count")).toBe("1");
      resize(175);
      expect(buttons()).toEqual([]);
      resize(400);
      expect(buttons()).toEqual(["Insert question or variable", "Insert function"]);
    } finally {
      win.ResizeObserver = prevResizeObserver;
      widthSpy.mockRestore();
      frameSpy.mockRestore();
    }
  });
  test("read-only: no toolbar", () => {
    const question = createQuestion();
    question.readOnly = true;
    render(question);
    expect(container.querySelector(".svc-expression-editor__toolbar")).toBeNull();
    expect(container.querySelector(".svc-expression-editor--with-toolbar")).toBeNull();
  });
  test("the Logic tab's text mode renders the expression editor in the rule's survey", () => {
    const creator = new SurveyCreator({});
    creator.JSON = {
      elements: [
        { type: "text", name: "age", inputType: "number" },
        { type: "text", name: "q2", visibleIf: "{age} + 1 > 20" }
      ]
    };
    const logic = new SurveyLogicUI(creator.survey, creator);
    logic.editItem(logic.items[0]);
    const editor = logic.expressionEditor;
    act(() => {
      ReactDOM.render(<Survey model={editor.editSurvey}></Survey>, container);
    });
    const textarea = container.querySelector(".svc-logic-question-text-editor .svc-expression-editor__input") as HTMLTextAreaElement;
    expect(textarea).toBeTruthy();
    expect(textarea.value).toBe("{age} + 1 > 20");
    expect(container.querySelector(".svc-logic-question-text-editor .svc-expression-editor__toolbar")).toBeTruthy();
    type(textarea, "{age} + 2 > 20");
    expect(editor.text).toBe("{age} + 2 > 20");
    act(() => {
      editor.editSurvey.readOnly = true;
    });
    expect(container.querySelector(".svc-logic-question-text-editor .svc-expression-editor__toolbar")).toBeNull();
  });
  test("an editor removed while focused is not focused any more", () => {
    const question = createQuestion();
    const textarea = render(question);
    act(() => {
      Simulate.focus(textarea);
    });
    expect(question.isEditorFocused).toBe(true);
    act(() => {
      ReactDOM.unmountComponentAtNode(container);
    });
    expect(question.isEditorFocused).toBe(false);
  });
});

// The states the renderers must draw with the same markup (React, Angular and Vue)
describe("Expression editor markup", () => {
  let container: HTMLDivElement;
  beforeEach(() => {
    container = document.createElement("div");
    document.body.appendChild(container);
  });
  afterEach(() => {
    ReactDOM.unmountComponentAtNode(container);
    document.body.removeChild(container);
  });
  function createQuestion(propertyName: string = "visibleIf"): QuestionExpressionEditModel {
    const creator = new SurveyCreator({});
    creator.expressionsValidateVariables = true;
    creator.JSON = {
      elements: [
        { type: "radiogroup", name: "fruit", choices: ["apple", "banana"] },
        { type: "text", name: "age", inputType: "number" },
        { type: "text", name: "q1" }
      ]
    };
    creator.selectElement(creator.survey.getQuestionByName("q1"));
    return creator.propertyGrid.getQuestionByName(propertyName) as QuestionExpressionEditModel;
  }
  function render(question: QuestionExpressionEditModel): HTMLTextAreaElement {
    act(() => {
      ReactDOM.render(ReactQuestionFactory.Instance.createQuestion("expressionedit", { question: question, creator: {}, isDisplayMode: false }), container);
    });
    return container.querySelector("textarea");
  }
  function type(textarea: HTMLTextAreaElement, text: string): void {
    act(() => {
      textarea.focus();
      textarea.value = text;
      textarea.setSelectionRange(text.length, text.length);
      Simulate.change(textarea);
    });
  }
  function html(): string {
    return container.innerHTML
      .replace(/sq_\d+/g, "sq_N").replace(/sv-popup-\d+/g, "sv-popup-N").replace(/sv-action_\d+/g, "sv-action_N")
      .replace(/svc-expression-picker-\d+/g, "svc-expression-picker-N");
  }
  function withFunction(json: any, func: () => void): () => void {
    return () => {
      FunctionFactory.Instance.register({ func: () => 1, ...json });
      try {
        func();
      } finally {
        FunctionFactory.Instance.unregister(json.name);
      }
    };
  }
  function showPicker(question: QuestionExpressionEditModel, id: string, search: string): void {
    act(() => {
      question.editor.toolbar.getActionById(id).popupModel.show();
    });
    const input = container.querySelector(".svc-expression-editor__picker-search-input") as HTMLInputElement;
    act(() => {
      input.value = search;
      Simulate.change(input);
    });
  }
  function click(selector: string): void {
    act(() => {
      (container.querySelector(selector) as HTMLElement).click();
    });
  }
  test("the closed editor with a problem", () => {
    const question = createQuestion();
    question.value = "{agee} > 1";
    render(question);
    act(() => {
      question.hoveredProblemIndex = 0;
    });
    expect(html()).toMatchSnapshot();
  });
  test("the suggestions open on variables", () => {
    const question = createQuestion();
    type(render(question), "{");
    expect(html()).toMatchSnapshot();
  });
  test("the suggestions with a focused function, collapsed and expanded", withFunction({
    name: "testParamsDescr", description: "Test description", returnType: "number",
    parameters: [{ name: "first", type: "number", description: "The first value" }, { name: "second" }, { name: "third", optional: true, description: "The third value" }]
  }, () => {
    const question = createQuestion("defaultValueExpression");
    type(render(question), "1 + testParamsDe");
    expect(html()).toMatchSnapshot();
    click(".svc-expression-editor__function-toggle");
    expect(html()).toMatchSnapshot();
  }));
  test("the signature hint", () => {
    const question = createQuestion("defaultValueExpression");
    type(render(question), "iif(1, ");
    expect(html()).toMatchSnapshot();
  });
  test("the variable picker with a highlighted row and its title", () => {
    const question = createQuestion();
    render(question);
    question.editor.owner.survey.getQuestionByName("age").title = "Your age";
    showPicker(question, "expression-insert-variable", "your");
    expect(html()).toMatchSnapshot();
  });
  test("the function picker with a highlighted function, collapsed and expanded", withFunction({
    name: "testPickerFn", description: "Counts the unicorns", returnType: "number",
    parameters: [{ name: "herd", type: "array", description: "The herd" }]
  }, () => {
    const question = createQuestion("defaultValueExpression");
    render(question);
    showPicker(question, "expression-insert-function", "unicorn");
    expect(html()).toMatchSnapshot();
    click(".svc-expression-editor__picker-details .svc-expression-editor__function-toggle");
    expect(html()).toMatchSnapshot();
  }));
});
