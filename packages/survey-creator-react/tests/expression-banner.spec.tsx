// The package targets React 17, ReactDOM.render is the API to mount into a real DOM node here.
/* eslint-disable react/no-deprecated */
import React from "react";
import ReactDOM from "react-dom";
import { act, Simulate } from "react-dom/test-utils";
import { QuestionAdornerViewModel } from "survey-creator-core";
import { SurveyCreator } from "../src/SurveyCreator";
import { CreatorSurveyPageComponent } from "../src/adorners/Page";
// registers the adorners of the design surface
import "../src/adorners/Question";
import "../src/adorners/QuestionHeader";
import "../src/adorners/QuestionFooter";
import "../src/adorners/QuestionBanner";

// An Expression question's banner in the designer: its expression edited in place
describe("Expression banner in the designer", () => {
  let container: HTMLDivElement;
  beforeEach(() => {
    // selecting a question starts the creator's focus timers
    jest.useFakeTimers();
    container = document.createElement("div");
    document.body.appendChild(container);
  });
  afterEach(() => {
    act(() => {
      ReactDOM.unmountComponentAtNode(container);
    });
    document.body.removeChild(container);
    jest.clearAllTimers();
    jest.useRealTimers();
  });

  function render(readOnly: boolean = false): SurveyCreator {
    const creator = new SurveyCreator({});
    creator.readOnly = readOnly;
    creator.JSON = {
      elements: [
        { type: "text", name: "price" },
        { type: "expression", name: "total", expression: "{price} * 2" },
        { type: "expression", name: "other", expression: "{price} + 1" }
      ]
    };
    const survey = creator.survey;
    act(() => {
      ReactDOM.render(React.createElement(CreatorSurveyPageComponent as any, { creator, survey, page: survey.pages[0], isGhost: false }), container);
    });
    return creator;
  }
  function adornerOf(creator: SurveyCreator, name: string): QuestionAdornerViewModel {
    return QuestionAdornerViewModel.GetAdorner<QuestionAdornerViewModel>(creator.survey.getQuestionByName(name));
  }
  function bannerOf(name: string): HTMLElement {
    return container.querySelector("[data-sv-drop-target-survey-element=\"" + name + "\"] .svc-carry-forward-panel") as HTMLElement;
  }
  function fieldOf(name: string): HTMLElement {
    return bannerOf(name).querySelector(".svc-expression-banner__field") as HTMLElement;
  }
  function textareaOf(name: string): HTMLTextAreaElement {
    return bannerOf(name).querySelector("textarea") as HTMLTextAreaElement;
  }
  // ids hold global counters: the snapshots must not depend on the tests run before
  function html(element: HTMLElement): string {
    return element.outerHTML.replace(/sq_\d+/g, "sq_N").replace(/sv-popup-\d+/g, "sv-popup-N").replace(/sv-action_\d+/g, "sv-action_N");
  }
  function keyDown(element: HTMLElement, init: KeyboardEventInit): KeyboardEvent {
    const event = new KeyboardEvent("keydown", { bubbles: true, cancelable: true, ...init });
    act(() => {
      element.dispatchEvent(event);
    });
    return event;
  }

  test("the idle field", () => {
    render();
    const field = fieldOf("total");
    expect(field.getAttribute("role")).toBe("button");
    expect(field.getAttribute("tabindex")).toBe("0");
    expect(field.getAttribute("aria-label")).toBe("Edit expression");
    // the expression describes the field
    expect(container.querySelector("#" + field.getAttribute("aria-describedby")).textContent).toBe("{price} * 2");
    expect(field.textContent).toBe("{price} * 2");
    expect(bannerOf("total").querySelector("textarea")).toBeNull();
    // no action under the field: the field opens the editor
    expect(bannerOf("total").querySelector(".svc-carry-forward-panel__link")).toBeNull();
    // the field grows with the text up to the lines the editor grows to
    const text = container.querySelector("#" + field.getAttribute("aria-describedby")) as HTMLElement;
    expect(text.style.getPropertyValue("--ctr-expression-banner-max-rows")).toBe("10");
    expect(html(bannerOf("total"))).toMatchSnapshot();
  });
  test("a creator that can't edit shows the field as text: no button, no tab stop, no editor on a click", () => {
    render(true);
    const field = fieldOf("total");
    expect(field.textContent).toBe("{price} * 2");
    expect(field.getAttribute("role")).toBeNull();
    expect(field.getAttribute("tabindex")).toBeNull();
    expect(field.getAttribute("aria-label")).toBeNull();
    expect(field.getAttribute("aria-describedby")).toBeNull();
    act(() => {
      Simulate.click(field);
    });
    expect(textareaOf("total")).toBeNull();
    expect(fieldOf("total")).toBe(field);
  });
  test("the idle field keeps room for the toolbar buttons the editor shows at its width", () => {
    // jsdom lays out nothing: the width and the resize observer are the test's
    let width = 300;
    const widthSpy = jest.spyOn(HTMLElement.prototype, "offsetWidth", "get").mockImplementation(() => width);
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
    try {
      render();
      const count = (name: string) => (fieldOf(name).firstElementChild as HTMLElement).style.getPropertyValue("--ctr-expression-editor-toolbar-button-count");
      const observer = observers.filter(o => o.elements[0] === fieldOf("total").firstElementChild)[0];
      expect(observer.options).toEqual({ box: "border-box" });
      // a browser calls the observer once the field is laid out: the first fit
      observer.callback();
      expect(count("total")).toBe("2");
      // no padding in jsdom: the text keeps 128px beside a 40px button and the toolbar's 8px padding
      width = 176;
      observer.callback();
      expect(count("total")).toBe("1");
      width = 175;
      observer.callback();
      expect(count("total")).toBe("0");
      // the editor takes the field's place: the field's observer goes
      act(() => {
        Simulate.click(fieldOf("total"));
      });
      expect(observer.disconnected).toBe(true);
    } finally {
      win.ResizeObserver = prevResizeObserver;
      widthSpy.mockRestore();
    }
  });
  test("a click on the field opens the editor, selects the question and focuses the textarea at the end", () => {
    const creator = render();
    act(() => {
      Simulate.click(fieldOf("total"));
    });
    expect(creator.selectedElement?.name).toBe("total");
    const textarea = textareaOf("total");
    expect(textarea).toBeTruthy();
    expect(fieldOf("total")).toBeNull();
    expect(textarea.value).toBe("{price} * 2");
    expect(document.activeElement).toBe(textarea);
    expect(textarea.selectionStart).toBe(textarea.value.length);
    expect(textarea.selectionEnd).toBe(textarea.value.length);
    expect(html(bannerOf("total"))).toMatchSnapshot();
  });
  test("Enter and Space on the field open the editor and focus the textarea", () => {
    const creator = render();
    const adorner = adornerOf(creator, "total");
    const enter = keyDown(fieldOf("total"), { key: "Enter" });
    expect(enter.defaultPrevented).toBe(true);
    expect(document.activeElement).toBe(textareaOf("total"));
    expect(creator.selectedElement?.name).toBe("total");

    act(() => {
      adorner.expressionBanner.cancelEditing();
    });
    const space = keyDown(fieldOf("total"), { key: " " });
    expect(space.defaultPrevented).toBe(true);
    expect(document.activeElement).toBe(textareaOf("total"));
  });
  test("Space and Enter in the textarea keep their default action", () => {
    render();
    act(() => {
      Simulate.click(fieldOf("total"));
    });
    const textarea = textareaOf("total");
    expect(keyDown(textarea, { key: " " }).defaultPrevented).toBe(false);
    expect(keyDown(textarea, { key: "Enter" }).defaultPrevented).toBe(false);
    expect(keyDown(textarea, { key: "Delete", keyCode: 46 }).defaultPrevented).toBe(false);
    expect(textareaOf("total")).toBe(textarea);
  });
  test("Esc closes the editor with no change and gives the focus back to the field, Ctrl+Enter commits", () => {
    const creator = render();
    const total = creator.survey.getQuestionByName("total");
    act(() => {
      Simulate.click(fieldOf("total"));
    });
    let textarea = textareaOf("total");
    act(() => {
      textarea.value = "{price} * 3";
      Simulate.change(textarea);
    });
    expect(keyDown(textarea, { key: "Escape" }).defaultPrevented).toBe(true);
    expect(textareaOf("total")).toBeNull();
    expect(total.expression).toBe("{price} * 2");
    expect(document.activeElement).toBe(fieldOf("total"));

    act(() => {
      Simulate.click(fieldOf("total"));
    });
    textarea = textareaOf("total");
    act(() => {
      textarea.value = "{price} * 3";
      Simulate.change(textarea);
    });
    expect(keyDown(textarea, { key: "Enter", ctrlKey: true }).defaultPrevented).toBe(true);
    expect(total.expression).toBe("{price} * 3");
    expect(fieldOf("total").textContent).toBe("{price} * 3");
    expect(document.activeElement).toBe(fieldOf("total"));
  });
  test("the focus leaving the editor commits the text", () => {
    const creator = render();
    const total = creator.survey.getQuestionByName("total");
    act(() => {
      Simulate.click(fieldOf("total"));
    });
    const textarea = textareaOf("total");
    act(() => {
      textarea.value = "{price} * 4";
      Simulate.change(textarea);
    });
    // to the editor's toolbar: the editor stays
    const toolbarButton = bannerOf("total").querySelector(".svc-expression-editor__toolbar button") as HTMLElement;
    expect(toolbarButton).toBeTruthy();
    act(() => {
      toolbarButton.focus();
    });
    expect(textareaOf("total")).toBe(textarea);
    expect(total.expression).toBe("{price} * 2");
    // to the other banner's field
    act(() => {
      fieldOf("other").focus();
    });
    expect(textareaOf("total")).toBeNull();
    expect(total.expression).toBe("{price} * 4");
  });
  test("a click in the textarea of an unselected question selects it and keeps the focus in the textarea", () => {
    const creator = render();
    act(() => {
      Simulate.click(fieldOf("total"));
    });
    const textarea = textareaOf("total");
    expect(document.activeElement).toBe(textarea);
    act(() => {
      creator.selectElement(creator.survey.getQuestionByName("price"), undefined, false);
    });
    expect(creator.selectedElement?.name).toBe("price");
    expect(document.activeElement).toBe(textarea);
    act(() => {
      textarea.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
      jest.runOnlyPendingTimers();
    });
    expect(creator.selectedElement?.name).toBe("total");
    // the same textarea: the editor is not mounted again
    expect(textareaOf("total")).toBe(textarea);
    expect(document.activeElement).toBe(textarea);
  });
  test("a double-click in the textarea doesn't collapse the question", () => {
    const creator = render();
    const adorner = adornerOf(creator, "total");
    act(() => {
      Simulate.click(fieldOf("total"));
    });
    const collapsed = adorner.collapsed;
    act(() => {
      textareaOf("total").dispatchEvent(new MouseEvent("dblclick", { bubbles: true, cancelable: true }));
    });
    expect(adorner.collapsed).toBe(collapsed);
    expect(document.activeElement).toBe(textareaOf("total"));
  });
  test("a pointer drag in the textarea doesn't start dragging the question, the drag area does", () => {
    const creator = render();
    const adorner = adornerOf(creator, "total");
    act(() => {
      Simulate.click(fieldOf("total"));
    });
    const onPointerDown = jest.spyOn(adorner, "onPointerDown");
    act(() => {
      textareaOf("total").dispatchEvent(new MouseEvent("pointerdown", { bubbles: true, cancelable: true }));
    });
    expect(onPointerDown).not.toHaveBeenCalled();
    const dragArea = container.querySelector("[data-sv-drop-target-survey-element=\"total\"] .svc-question__drag-area");
    act(() => {
      dragArea.dispatchEvent(new MouseEvent("pointerdown", { bubbles: true, cancelable: true }));
    });
    expect(onPointerDown).toHaveBeenCalledTimes(1);
    onPointerDown.mockRestore();
  });
});
