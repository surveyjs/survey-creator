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
    expect(textarea.getAttribute("role")).toBe("combobox");
    expect(textarea.getAttribute("aria-expanded")).toBe("false");
    expect(container.querySelectorAll(".svc-expression-token--variable")).toHaveLength(2);
    const buttons = container.querySelectorAll(".svc-expression-editor__toolbar button");
    expect(Array.from(buttons).map(b => b.getAttribute("aria-label"))).toEqual(["Insert question or variable", "Insert function"]);
    expect(html()).toMatchSnapshot();
  });
  test("the open suggestions show the expression's result under the list", () => {
    const question = createQuestion("defaultValueExpression");
    const textarea = render(question);
    act(() => {
      textarea.focus();
    });
    type(textarea, "1 + 2 ");
    act(() => {
      Simulate.keyDown(textarea, { key: " ", ctrlKey: true });
    });
    expect(question.editor.isSuggestionsVisible).toBe(true);
    const result = container.querySelector(".svc-expression-editor__result");
    expect(result).toBeTruthy();
    expect(result.textContent).toBe("Result with default answers: 3");
    // the line is not a row of the list
    expect(result.closest("[role='listbox']")).toBeFalsy();
    keyDown(textarea, "Escape");
    expect(question.editor.isSuggestionsVisible).toBe(false);
    expect(container.querySelector(".svc-expression-editor__result")).toBeFalsy();
  });
  test("a focused function shows its parameters between its description and the result", () => {
    FunctionFactory.Instance.register({
      name: "testParamsDescr", func: () => 1, description: "Test description", returnType: "number",
      parameters: [{ name: "first", description: "The first value" }, { name: "second" }, { name: "third", description: "The third value" }]
    });
    try {
      const question = createQuestion("defaultValueExpression");
      const textarea = render(question);
      act(() => {
        textarea.focus();
      });
      type(textarea, "1 + testParamsDe");
      expect(question.editor.suggestionsList.focusedItem.id).toBe("function:testParamsDescr");
      const description = container.querySelector(".svc-expression-editor__suggestion-description");
      const parameters = container.querySelector(".svc-expression-editor__suggestion-parameters");
      expect(description.textContent).toBe("Test description");
      expect(Array.from(parameters.children).map(p => p.textContent)).toEqual(["first: The first value", "third: The third value"]);
      expect(description.nextElementSibling).toBe(parameters);
      const result = container.querySelector(".svc-expression-editor__result");
      expect(result).toBeTruthy();
      expect(parameters.nextElementSibling).toBe(result);
    } finally {
      FunctionFactory.Instance.unregister("testParamsDescr");
    }
  });
  test("the result line follows the text once it settles", () => {
    jest.useFakeTimers();
    try {
      const question = createQuestion("defaultValueExpression");
      const textarea = render(question);
      act(() => {
        textarea.focus();
      });
      type(textarea, "{age} + a");
      act(() => {
        Simulate.keyDown(textarea, { key: " ", ctrlKey: true });
      });
      const first = container.querySelector(".svc-expression-editor__result").textContent;
      type(textarea, "{age} + ag");
      expect(question.editor.isSuggestionsVisible).toBe(true);
      expect(container.querySelector(".svc-expression-editor__result").textContent).toBe(first);
      act(() => {
        jest.advanceTimersByTime(1000);
      });
      const second = container.querySelector(".svc-expression-editor__result").textContent;
      expect(second).toBe(question.editor.resultText);
      expect(second).not.toBe(first);
    } finally {
      jest.useRealTimers();
    }
  });
  test("the editor with the suggestions open", () => {
    const question = createQuestion();
    const textarea = render(question);
    act(() => {
      textarea.focus();
    });
    type(textarea, "{");
    expect(question.editor.isSuggestionsVisible).toBe(true);
    expect(textarea.getAttribute("aria-expanded")).toBe("true");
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
    const list = action.popupModel.contentComponentData.model;
    act(() => {
      action.popupModel.show();
    });
    const iif = list.actions.filter(a => a.title === "iif")[0];
    act(() => {
      list.onItemClick(iif);
    });
    expect(question.value).toBe("1 + iif()");
    expect(textarea.value).toBe("1 + iif()");
    expect(document.activeElement).toBe(textarea);
    expect(textarea.selectionStart).toBe(question.editor.selectionStart);
    expect(textarea.selectionStart).toBe(8);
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
  test("without a property grid owner it renders a plain textarea", () => {
    const question = new QuestionExpressionEditModel("q");
    act(() => {
      ReactDOM.render(ReactQuestionFactory.Instance.createQuestion("expressionedit", { question: question, creator: {}, isDisplayMode: false }), container);
    });
    expect(container.querySelector("textarea")).toBeTruthy();
    expect(container.querySelector(".svc-expression-editor")).toBeNull();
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
