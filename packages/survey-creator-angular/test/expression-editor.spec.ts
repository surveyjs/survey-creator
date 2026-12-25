import { ComponentFixture, TestBed } from "@angular/core/testing";
import { FunctionFactory } from "survey-core";
import { ActionBarComponent, PopupComponent, SurveyComponent } from "survey-angular-ui";
import { QuestionExpressionEditModel, SurveyCreatorModel, SurveyLogicUI } from "survey-creator-core";
import { SurveyCreatorModule } from "../src/angular-ui.module";
import { QuestionExpressionEditComponent } from "../src/custom-questions/expression-editor.component";
import { ExpressionEditorMirrorComponent } from "../src/custom-questions/expression-editor-mirror.component";

describe("Expression editor (expressionedit)", () => {
  let fixture: ComponentFixture<any> | undefined;
  // The creator's CSS is not loaded here: a textarea keeps the browser's default width (about 20 characters).
  // It takes the host's width, as in the property grid.
  const inputWidthStyle = document.createElement("style");
  inputWidthStyle.textContent = ".svc-expression-editor__input { width: 100%; }";
  beforeAll(() => document.head.appendChild(inputWidthStyle));
  afterAll(() => inputWidthStyle.remove());
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [SurveyCreatorModule] }).compileComponents();
  });
  afterEach(() => {
    const host = fixture?.nativeElement as HTMLElement;
    fixture?.destroy();
    fixture = undefined;
    host?.remove();
  });
  // A host at the top of the window: focusing the textarea does not scroll the page, and a scroll of the page
  // would close the suggestions (survey-core hides a dropdown popup on scroll)
  function attach(): void {
    const host = fixture!.nativeElement as HTMLElement;
    host.style.cssText = "position: fixed; left: 0; top: 0; width: 600px;";
    document.body.appendChild(host);
  }

  function createCreator(): SurveyCreatorModel {
    const creator = new SurveyCreatorModel({});
    creator.expressionsValidateVariables = true;
    creator.JSON = {
      elements: [
        { type: "radiogroup", name: "fruit", choices: ["apple", "banana"] },
        { type: "text", name: "age", inputType: "number" },
        { type: "text", name: "q1" }
      ]
    };
    return creator;
  }
  function createQuestion(propertyName: string = "visibleIf"): QuestionExpressionEditModel {
    const creator = createCreator();
    creator.selectElement(creator.survey.getQuestionByName("q1"));
    return creator.propertyGrid.getQuestionByName(propertyName) as QuestionExpressionEditModel;
  }
  // the engine and survey-core render their changes after a microtask (the update manager) or a timeout (the popups)
  async function settle(): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, 0));
    await fixture?.whenStable();
    await new Promise(resolve => setTimeout(resolve, 0));
  }
  function root(): HTMLElement {
    return fixture!.nativeElement as HTMLElement;
  }
  async function render(question: QuestionExpressionEditModel): Promise<HTMLTextAreaElement> {
    fixture = TestBed.createComponent(QuestionExpressionEditComponent);
    attach();
    fixture.componentInstance.model = question;
    fixture.detectChanges();
    await settle();
    return root().querySelector("textarea") as HTMLTextAreaElement;
  }
  async function type(textarea: HTMLTextAreaElement, text: string): Promise<void> {
    textarea.value = text;
    textarea.setSelectionRange(text.length, text.length);
    textarea.dispatchEvent(new Event("input", { bubbles: true }));
    await settle();
  }
  async function keyDown(element: HTMLElement, key: string, init: KeyboardEventInit = {}): Promise<KeyboardEvent> {
    const event = new KeyboardEvent("keydown", { key: key, bubbles: true, cancelable: true, ...init });
    element.dispatchEvent(event);
    await settle();
    return event;
  }
  function mouseDown(element: Element): MouseEvent {
    const event = new MouseEvent("mousedown", { bubbles: true, cancelable: true });
    element.dispatchEvent(event);
    return event;
  }
  function query<T extends Element = HTMLElement>(selector: string): T {
    return root().querySelector(selector) as T;
  }
  function queryAll(selector: string): Array<HTMLElement> {
    return Array.from(root().querySelectorAll(selector));
  }
  // the function description's lines: signature, description, a line per parameter, result; not the toggle
  function functionLines(container: Element): Array<string> {
    const fn = container.querySelector(".svc-expression-editor__function");
    if (!fn) return [];
    const lines: Array<string> = [];
    Array.from(fn.children).forEach(child => {
      if (child.classList.contains("svc-expression-editor__function-actions")) return;
      if (child.classList.contains("svc-expression-editor__function-parameters")) {
        Array.from(child.children).filter(p => p.tagName === "DIV").forEach(p => lines.push(Array.from(p.children).map(c => c.textContent).join(" | ")));
      } else {
        lines.push(child.textContent as string);
      }
    });
    return lines;
  }
  function withFunction(json: any, func: () => Promise<void>): () => Promise<void> {
    return async () => {
      FunctionFactory.Instance.register({ func: () => 1, ...json });
      try {
        await func();
      } finally {
        FunctionFactory.Instance.unregister(json.name);
      }
    };
  }
  const descrFunction = {
    name: "testParamsDescr", description: "Test description", returnType: "number",
    parameters: [{ name: "first", type: "number", description: "The first value" }, { name: "second" }, { name: "third", optional: true, description: "The third value" }]
  };
  const pickerFunction = {
    name: "testPickerFn", description: "Counts the unicorns", returnType: "number",
    parameters: [{ name: "herd", type: "array", description: "The herd" }]
  };
  async function showPicker(question: QuestionExpressionEditModel, id: string, search?: string): Promise<HTMLInputElement> {
    question.editor.toolbar.getActionById(id).popupModel.show();
    await settle();
    const input = query<HTMLInputElement>(".svc-expression-editor__picker-search-input");
    if (search !== undefined) {
      input.value = search;
      input.dispatchEvent(new Event("input", { bubbles: true }));
      await settle();
    }
    return input;
  }

  it("the toolbar's row is fitted when the editor renders and when its text changes", async () => {
    const question = createQuestion();
    const fitToolbarRow = spyOn(question, "fitToolbarRow").and.callThrough();
    const textarea = await render(question);
    const mirror = query<HTMLElement>(".svc-expression-editor__mirror");
    expect(fitToolbarRow).toHaveBeenCalledWith(textarea, mirror);
    fitToolbarRow.calls.reset();
    await type(textarea, "{age} > 1");
    expect(fitToolbarRow).toHaveBeenCalledWith(textarea, mirror);
  });
  it("the closed editor", async () => {
    const question = createQuestion();
    question.value = "{age} > 18 and iif({fruit} = 'apple', 1, 2) = 1";
    const textarea = await render(question);
    expect(textarea.value).toBe("{age} > 18 and iif({fruit} = 'apple', 1, 2) = 1");
    // a textbox: ARIA in HTML allows no role on a textarea
    expect(textarea.getAttribute("role")).toBeNull();
    expect(textarea.getAttribute("aria-haspopup")).toBe("listbox");
    expect(textarea.getAttribute("aria-autocomplete")).toBe("list");
    expect(textarea.hasAttribute("aria-expanded")).toBe(false);
    // the list is not in the DOM before it opens: nothing to name
    expect(textarea.hasAttribute("aria-controls")).toBe(false);
    expect(queryAll(".svc-expression-token--variable").length).toBe(2);
    const buttons = queryAll(".svc-expression-editor__toolbar button");
    expect(buttons.map(b => b.getAttribute("aria-label"))).toEqual(["Insert question or variable", "Insert function"]);
  });
  it("a focused function shows its name in the row and its description under the list, the rest on demand", withFunction(descrFunction, async () => {
    const question = createQuestion("defaultValueExpression");
    const textarea = await render(question);
    textarea.focus();
    await type(textarea, "1 + testParamsDe");
    expect(question.editor.suggestionsList.focusedItem.id).toBe("function:testParamsDescr");
    const row = query("#" + question.suggestionsListId + "_0 .svc-expression-editor__suggestion");
    expect(row.textContent).toBe("testParamsDescr");
    expect(row.querySelector(".svc-expression-editor__suggestion-detail")).toBeNull();
    const details = () => query(".svc-expression-editor__suggestion-details");
    expect(functionLines(details())).toEqual(["Test description"]);
    const toggle = details().querySelector(".svc-expression-editor__function-toggle") as HTMLButtonElement;
    expect(toggle.textContent?.trim()).toBe("Show details");
    expect(toggle.getAttribute("aria-expanded")).toBe("false");
    toggle.click();
    await settle();
    expect(question.editor.isSuggestionsVisible).toBe(true);
    expect(functionLines(details())).toEqual([
      "testParamsDescr(first: number, second, third?)",
      "Test description",
      "first: number | The first value",
      "second",
      "third? | The third value",
      "Returns: number"
    ]);
    const expandedToggle = details().querySelector(".svc-expression-editor__function-toggle") as HTMLButtonElement;
    expect(expandedToggle.textContent?.trim()).toBe("Hide details");
    expect(expandedToggle.getAttribute("aria-expanded")).toBe("true");
    expect(query(".svc-expression-editor__suggestion-description")).toBeNull();
  }));
  it("a focused operator shows its description", async () => {
    const question = createQuestion();
    const textarea = await render(question);
    textarea.focus();
    await type(textarea, "{age} ");
    await keyDown(textarea, " ", { ctrlKey: true });
    expect(question.editor.suggestionsList.focusedItem.data.kind).toBe("operator");
    expect(query(".svc-expression-editor__suggestion-description").textContent).toBeTruthy();
    expect(query(".svc-expression-editor__function")).toBeNull();
  });
  it("the editor with the suggestions open", async () => {
    const question = createQuestion();
    const textarea = await render(question);
    textarea.focus();
    await type(textarea, "{");
    expect(question.editor.isSuggestionsVisible).toBe(true);
    expect(textarea.hasAttribute("aria-expanded")).toBe(false);
    expect(textarea.getAttribute("aria-controls")).toBe(question.suggestionsListId);
    expect(query("#" + question.suggestionsListId)).toBeTruthy();
    expect(textarea.getAttribute("aria-activedescendant")).toBe(question.suggestionsListId + "_0");
    expect(query("#" + question.suggestionsListId + "_0")).toBeTruthy();
  });
  it("typing re-renders the mirror, not the editor, its toolbar or its popup", async () => {
    const question = createQuestion();
    question.value = "{age} > 1";
    const textarea = await render(question);
    textarea.focus();
    await settle();
    const renders = (type: any) => spyOn(type.prototype, "afterUpdate").and.callThrough();
    const editor = renders(QuestionExpressionEditComponent);
    const mirror = renders(ExpressionEditorMirrorComponent);
    const toolbar = renders(ActionBarComponent);
    const popup = renders(PopupComponent);
    await type(textarea, "{age} > 12");
    await type(textarea, "{age} > 123");
    expect(query(".svc-expression-editor__mirror").textContent).toContain("{age} > 123");
    expect(mirror).toHaveBeenCalledTimes(2);
    expect(editor).not.toHaveBeenCalled();
    expect(toolbar).not.toHaveBeenCalled();
    expect(popup).not.toHaveBeenCalled();
  });
  it("typing shows and moves the signature hint, and a problem at the caret in onTyping mode", async () => {
    const question = createQuestion("defaultValueExpression");
    question.textUpdateMode = "onTyping";
    const textarea = await render(question);
    textarea.focus();
    await type(textarea, "iif(");
    const current = () => query(".svc-expression-editor__signature-current")?.textContent;
    expect(query(".svc-expression-editor__signature")).toBeTruthy();
    expect(current()).toContain("condition");
    expect((textarea.getAttribute("aria-describedby") as string).split(" ")).toContain(question.signatureHintId);
    await type(textarea, "iif(1, ");
    expect(current()).toContain("valueIfTrue");
    await type(textarea, "1 >");
    expect(query(".svc-expression-editor__signature")).toBeNull();
    expect(question.editor.isSuggestionsVisible).toBe(false);
    expect(query(".svc-expression-editor__problem-popup").textContent).toContain("Syntax error");
    await type(textarea, "1 > 2");
    expect(query(".svc-expression-editor__problem-popup")).toBeNull();
  });
  it("a problem underline", async () => {
    const question = createQuestion();
    question.value = "{agee} > 1";
    await render(question);
    const underlined = queryAll(".svc-expression-editor__problem");
    expect(underlined.map(el => el.textContent).join("")).toBe("{agee}");
    expect(underlined[0].getAttribute("data-problem-index")).toBe("0");
  });
  it("a problem's fixes show while it is hovered, and a fix replaces the text", async () => {
    const question = createQuestion();
    question.value = "{agee} > 1";
    const textarea = await render(question);
    question.hoveredProblemIndex = 0;
    await settle();
    const popup = query(".svc-expression-editor__problem-popup");
    expect(popup.textContent).toContain("Unknown variable");
    expect(popup.getAttribute("role")).toBe("group");
    expect((textarea.getAttribute("aria-describedby") as string).split(" ")).toContain(question.problemId);
    const fix = query<HTMLButtonElement>(".svc-expression-editor__fix");
    expect(fix.textContent).toBe("Did you mean age?");
    // a click in the problem's box keeps the focus in the textarea
    expect(mouseDown(fix).defaultPrevented).toBe(true);
    fix.click();
    await settle();
    expect(question.value).toBe("{age} > 1");
    expect(textarea.value).toBe("{age} > 1");
    expect(query(".svc-expression-editor__problem")).toBeNull();
  });
  it("Tab from the input reaches the fixes of the problem at the caret", async () => {
    const question = createQuestion();
    question.value = "{agee} > 1";
    const textarea = await render(question);
    textarea.focus();
    textarea.setSelectionRange(2, 2);
    textarea.dispatchEvent(new Event("select", { bubbles: true }));
    await settle();
    const fix = query<HTMLButtonElement>(".svc-expression-editor__fix");
    expect(fix).toBeTruthy();
    fix.focus();
    await settle();
    expect(query(".svc-expression-editor__fix")).toBe(fix);
    fix.blur();
    await settle();
    expect(query(".svc-expression-editor__problem-popup")).toBeNull();
  });
  it("read-only: a problem shows its message without fixes", async () => {
    const question = createQuestion();
    question.value = "{agee} > 1";
    question.readOnly = true;
    await render(question);
    question.hoveredProblemIndex = 0;
    await settle();
    expect(query(".svc-expression-editor__problem-popup").textContent).toContain("Unknown variable");
    expect(query(".svc-expression-editor__fix")).toBeNull();
  });
  it("Up, Down, Enter and Esc reach the engine", async () => {
    const question = createQuestion();
    const textarea = await render(question);
    textarea.focus();
    await type(textarea, "{");
    const list = question.editor.suggestionsList;
    expect(list.focusedItem.id).toBe("variable:age");
    await keyDown(textarea, "ArrowDown");
    expect(list.focusedItem.id).toBe("variable:fruit");
    expect(textarea.getAttribute("aria-activedescendant")).toBe(question.suggestionsListId + "_1");
    await keyDown(textarea, "ArrowUp");
    expect(list.focusedItem.id).toBe("variable:age");
    await keyDown(textarea, "Escape");
    expect(question.editor.isSuggestionsVisible).toBe(false);
    question.editor.requestSuggestions();
    await settle();
    await keyDown(textarea, "ArrowDown");
    await keyDown(textarea, "Enter");
    expect(question.value).toBe("{fruit}");
    expect(textarea.value).toBe("{fruit}");
    expect(textarea.selectionStart).toBe(7);
  });
  it("a key the engine does not handle is not prevented", async () => {
    const question = createQuestion();
    const textarea = await render(question);
    const event = await keyDown(textarea, "a");
    expect(event.defaultPrevented).toBe(false);
  });
  it("a key held down moves the caret before it is released", async () => {
    const question = createQuestion();
    const textarea = await render(question);
    textarea.focus();
    await type(textarea, "{age} > 12");
    expect(question.editor.selectionStart).toBe(10);
    // auto-repeat: keydowns and no keyup. The browser moves the caret after the keydown, with no select event
    // (setSelectionRange fires one)
    root().addEventListener("select", event => event.stopPropagation(), true);
    const arrowLeft = () => textarea.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowLeft", bubbles: true, cancelable: true }));
    arrowLeft();
    textarea.setSelectionRange(9, 9);
    arrowLeft();
    textarea.setSelectionRange(8, 8);
    await settle();
    expect(question.editor.selectionStart).toBe(8);
  });
  it("a click on the toolbar keeps the focus in the textarea, a click in its picker does not", async () => {
    const question = createQuestion();
    await render(question);
    const button = query(".svc-expression-editor__toolbar button");
    expect(mouseDown(button).defaultPrevented).toBe(true);
    const search = await showPicker(question, "expression-insert-variable");
    expect(search.closest(".svc-expression-editor__toolbar")).toBeTruthy();
    expect(mouseDown(search).defaultPrevented).toBe(false);
  });
  it("in a popup (the condition popup) too: a click on the toolbar keeps the focus in the textarea", async () => {
    const question = createQuestion();
    await render(question);
    document.body.classList.add("sv-popup");
    try {
      expect(mouseDown(query(".svc-expression-editor__toolbar button")).defaultPrevented).toBe(true);
      const search = await showPicker(question, "expression-insert-variable");
      expect(mouseDown(search).defaultPrevented).toBe(false);
    } finally {
      document.body.classList.remove("sv-popup");
    }
  });
  it("a click in the suggestions and the signature hint keeps the focus in the textarea", async () => {
    const question = createQuestion("defaultValueExpression");
    const textarea = await render(question);
    textarea.focus();
    await type(textarea, "iif(");
    expect(mouseDown(query(".svc-expression-editor__signature")).defaultPrevented).toBe(true);
    await type(textarea, "iif({");
    expect(question.editor.isSuggestionsVisible).toBe(true);
    expect(mouseDown(query("#" + question.suggestionsListId + "_0")).defaultPrevented).toBe(true);
  });
  it("an insert from the toolbar keeps the focus and puts the caret where the engine says", async () => {
    const question = createQuestion("defaultValueExpression");
    const textarea = await render(question);
    textarea.focus();
    await type(textarea, "1 + ");
    textarea.blur();
    const picker = question.editor.toolbar.getActionById("expression-insert-function").popupModel.contentComponentData.model;
    await showPicker(question, "expression-insert-function");
    const iif = picker.list.actions.filter((a: any) => a.title === "iif")[0];
    picker.list.onItemClick(iif);
    picker.apply();
    await settle();
    expect(textarea.value).toBe("1 + iif()");
    expect(document.activeElement).toBe(textarea);
    expect(textarea.selectionStart).toBe(question.editor.selectionStart);
    expect(textarea.selectionStart).toBe(8);
    expect(question.value).not.toBe("1 + iif()");
    textarea.blur();
    await settle();
    expect(question.value).toBe("1 + iif()");
  });
  it("a value set from outside updates the textarea", async () => {
    const question = createQuestion();
    const textarea = await render(question);
    question.value = "{fruit} = 'apple'";
    await settle();
    expect(textarea.value).toBe("{fruit} = 'apple'");
    expect(queryAll(".svc-expression-token--string").length).toBe(1);
  });
  it("a new question rendered in place of the old one gets its own editor", async () => {
    const creator = new SurveyCreatorModel({});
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
    await render(first);
    // a new grid survey: its question has the id of the old one, and the component gets it as its new model
    const second = getQuestion("e2");
    expect(second).not.toBe(first);
    expect(second.id).toBe(first.id);
    fixture!.componentInstance.model = second;
    fixture!.detectChanges();
    await settle();
    expect(second.editor).toBeTruthy();
    expect(query(".svc-expression-editor")).toBeTruthy();
    const textarea = query<HTMLTextAreaElement>("textarea");
    expect(textarea.value).toBe("dateDiff({d1}, {d2}, 'days')");
    expect(queryAll(".svc-expression-token--variable").length).toBe(2);
    await type(textarea, "dateDiff({d1}, {d2}, 'days') + 1");
    expect(query(".svc-expression-editor__mirror").textContent).toContain("+ 1");
  });
  it("without a property grid owner it renders a plain textarea", async () => {
    const question = new QuestionExpressionEditModel("q");
    await render(question);
    expect(query("textarea")).toBeTruthy();
    expect(query(".svc-expression-editor")).toBeNull();
  });
  it("the function picker: the search box, the rows, the highlighted function's description and Cancel / Apply", withFunction(pickerFunction, async () => {
    const question = createQuestion("defaultValueExpression");
    await render(question);
    const action = question.editor.toolbar.getActionById("expression-insert-function");
    const search = await showPicker(question, "expression-insert-function");
    const picker = query(".svc-expression-editor__picker--functions");
    expect(picker).toBeTruthy();
    expect(search.getAttribute("aria-label")).toBe("Insert function");
    expect(search.getAttribute("placeholder")).toBe("Type to search...");
    expect(Array.from(picker.querySelectorAll(".svc-expression-editor__picker-footer button")).map(b => b.textContent?.trim())).toEqual(["Cancel", "Apply"]);
    search.value = "unicorn";
    search.dispatchEvent(new Event("input", { bubbles: true }));
    await settle();
    const rows = Array.from(picker.querySelectorAll("[role='option']"));
    expect(rows.map(r => r.textContent)).toEqual(["testPickerFn"]);
    expect(search.getAttribute("aria-activedescendant")).toBe(rows[0].id);
    expect(rows[0].getAttribute("aria-selected")).toBe("true");
    const details = () => picker.querySelector(".svc-expression-editor__picker-details") as HTMLElement;
    expect(functionLines(details())).toEqual(["Counts the unicorns"]);
    (details().querySelector(".svc-expression-editor__function-toggle") as HTMLButtonElement).click();
    await settle();
    expect(functionLines(details())).toEqual([
      "testPickerFn(herd: array)", "Counts the unicorns", "herd: array | The herd", "Returns: number"
    ]);
    const enter = await keyDown(search, "Enter");
    expect(enter.defaultPrevented).toBe(true);
    expect(question.editor.text).toBe("testPickerFn()");
    expect(question.value).toBeFalsy();
    expect(action.popupModel.isVisible).toBe(false);
  }));
  it("a function with no description: its signature, with no toggle", withFunction({ name: "testNoDescrFn", returnType: "number", parameters: [{ name: "herd" }] }, async () => {
    const question = createQuestion("defaultValueExpression");
    await render(question);
    await showPicker(question, "expression-insert-function", "testNoDescrFn");
    const details = query(".svc-expression-editor__picker-details");
    expect(functionLines(details)).toEqual(["testNoDescrFn(herd)"]);
    expect(details.querySelector(".svc-expression-editor__function-toggle")).toBeNull();
  }));
  it("the variable picker with the mouse: a click on a row highlights it, Apply inserts it, Cancel closes", async () => {
    const question = createQuestion();
    const textarea = await render(question);
    const action = question.editor.toolbar.getActionById("expression-insert-variable");
    await showPicker(question, "expression-insert-variable");
    const picker = query(".svc-expression-editor__picker--variables");
    const rows = Array.from(picker.querySelectorAll("[role='option']"));
    expect(picker.querySelector("[role='listbox']")!.getAttribute("aria-label")).toBe("Insert question or variable");
    // the search box keeps the focus: the rows are no Tab stops, nor is the list's scroller
    expect(rows.every(r => r.getAttribute("tabindex") === "-1")).toBe(true);
    expect(picker.querySelector(".svc-expression-editor__picker-list")!.getAttribute("tabindex")).toBe("-1");
    const fruit = rows.filter(r => r.textContent === "fruit")[0] as HTMLElement;
    fruit.click();
    await settle();
    expect(question.value).toBeFalsy();
    expect(fruit.getAttribute("aria-selected")).toBe("true");
    const buttons = (): Array<HTMLButtonElement> => queryAll(".svc-expression-editor__picker-footer button") as Array<HTMLButtonElement>;
    buttons()[1].click();
    await settle();
    expect(question.editor.text).toBe("{fruit}");
    expect(question.value).toBeFalsy();
    expect(action.popupModel.isVisible).toBe(false);
    await showPicker(question, "expression-insert-variable");
    buttons()[0].click();
    await settle();
    expect(action.popupModel.isVisible).toBe(false);
    expect(question.editor.text).toBe("{fruit}");
    expect(document.activeElement).toBe(textarea);
  });
  it("the variable picker: the highlighted row's title; Esc closes it with no change", async () => {
    const question = createQuestion();
    const textarea = await render(question);
    // the picker reads the survey when it opens
    question.editor.owner.survey.getQuestionByName("age").title = "Your age";
    const action = question.editor.toolbar.getActionById("expression-insert-variable");
    const search = await showPicker(question, "expression-insert-variable", "your");
    const picker = query(".svc-expression-editor__picker--variables");
    expect(Array.from(picker.querySelectorAll("[role='option']")).map(r => r.textContent)).toEqual(["age"]);
    expect(picker.querySelector(".svc-expression-editor__picker-title")!.textContent).toBe("Your age");
    // nor is the details' scroller a Tab stop
    expect(picker.querySelector(".svc-expression-editor__picker-details")!.getAttribute("tabindex")).toBe("-1");
    let reachedPopup = false;
    picker.closest(".sv-popup")!.addEventListener("keydown", () => reachedPopup = true);
    const esc = await keyDown(search, "Escape");
    expect(esc.defaultPrevented).toBe(true);
    // the picker has closed the popup: Esc does not reach it
    expect(reachedPopup).toBe(false);
    expect(action.popupModel.isVisible).toBe(false);
    expect(question.value).toBeFalsy();
    expect(document.activeElement).toBe(textarea);
  });
  it("read-only: no toolbar", async () => {
    const question = createQuestion();
    question.readOnly = true;
    await render(question);
    expect(query(".svc-expression-editor__toolbar")).toBeNull();
    expect(query(".svc-expression-editor--with-toolbar")).toBeNull();
  });
  it("the Logic tab's text mode renders the expression editor in the rule's survey", async () => {
    const creator = new SurveyCreatorModel({});
    creator.JSON = {
      elements: [
        { type: "text", name: "age", inputType: "number" },
        { type: "text", name: "q2", visibleIf: "{age} + 1 > 20" }
      ]
    };
    const logic = new SurveyLogicUI(creator.survey, creator);
    logic.editItem(logic.items[0]);
    const editor = logic.expressionEditor;
    fixture = TestBed.createComponent(SurveyComponent);
    attach();
    fixture.componentInstance.model = editor.editSurvey;
    fixture.detectChanges();
    await settle();
    const textarea = query<HTMLTextAreaElement>(".svc-logic-question-text-editor .svc-expression-editor__input");
    expect(textarea).toBeTruthy();
    expect(textarea.value).toBe("{age} + 1 > 20");
    expect(query(".svc-logic-question-text-editor .svc-expression-editor__toolbar")).toBeTruthy();
    await type(textarea, "{age} + 2 > 20");
    expect(editor.text).toBe("{age} + 2 > 20");
    editor.editSurvey.readOnly = true;
    await settle();
    expect(query(".svc-logic-question-text-editor .svc-expression-editor__toolbar")).toBeNull();
  });
  it("an editor removed while focused is not focused any more", async () => {
    const question = createQuestion();
    const textarea = await render(question);
    textarea.focus();
    await settle();
    expect(question.isEditorFocused).toBe(true);
    const host = root();
    fixture!.destroy();
    fixture = undefined;
    host.remove();
    expect(question.isEditorFocused).toBe(false);
  });

  // The states the renderers must draw with the same markup (React, Angular and Vue): Karma has no snapshots,
  // so each state checks its parts and the order of its blocks
  describe("markup", () => {
    // Angular's own attributes (the component styles' scope) are not part of the markup
    function outerHTML(el: Element): string {
      return el.outerHTML.replace(/ _ngcontent-[\w-]+=""/g, "");
    }
    function blocks(selector: string): Array<string> {
      const el = query(selector);
      return !el ? [] : Array.from(el.children).map(c => c.tagName.toLowerCase() + "." + (c.getAttribute("class") || "").split(" ")[0]);
    }
    it("the closed editor with a problem", async () => {
      const question = createQuestion();
      question.value = "{agee} > 1";
      await render(question);
      question.hoveredProblemIndex = 0;
      await settle();
      expect(blocks(".svc-expression-editor")).toEqual(["div.svc-expression-editor__field", "div.svc-expression-editor__toolbar"]);
      // the components' hidden host elements aside
      expect(blocks(".svc-expression-editor__field").filter(b => b.indexOf("svc-") !== 0)).toEqual([
        "div.svc-expression-editor__mirror", "textarea.sd-formbox__input", "div.svc-expression-editor__anchor", "div.svc-expression-editor__problem-popup"
      ]);
      expect(Array.from(query(".svc-expression-editor__mirror").children).map(outerHTML)).toEqual([
        "<span class=\"svc-expression-token svc-expression-token--variable svc-expression-editor__problem\" data-problem-index=\"0\">{agee}</span>",
        "<span class=\"svc-expression-token svc-expression-token--whitespace\"> </span>",
        "<span class=\"svc-expression-token svc-expression-token--operator\">&gt;</span>",
        "<span class=\"svc-expression-token svc-expression-token--whitespace\"> </span>",
        "<span class=\"svc-expression-token svc-expression-token--number\">1</span>",
        "<span class=\"svc-expression-editor__caret\"></span>",
        "<span>\u200b</span>"
      ]);
      expect(blocks(".svc-expression-editor__problem-popup")).toEqual(["div.svc-expression-editor__problem-message", "button.svc-expression-editor__fix"]);
    });
    it("the suggestions open on variables", async () => {
      const question = createQuestion();
      const textarea = await render(question);
      textarea.focus();
      await type(textarea, "{");
      const rows = queryAll("#" + question.suggestionsListId + " [role='option']");
      expect(rows.map(r => r.querySelector(".svc-expression-editor__suggestion-title")?.textContent)).toEqual(["age", "fruit"]);
      expect(query(".svc-expression-editor__suggestions .sv-popup__content > .sv-list__container")).toBeTruthy();
    });
    it("the suggestions with a focused function, collapsed and expanded", withFunction(descrFunction, async () => {
      const question = createQuestion("defaultValueExpression");
      const textarea = await render(question);
      textarea.focus();
      await type(textarea, "1 + testParamsDe");
      expect(blocks(".svc-expression-editor__suggestion-details .svc-expression-editor__function")).toEqual([
        "div.svc-expression-editor__function-description", "div.svc-expression-editor__function-actions"
      ]);
      query(".svc-expression-editor__function-toggle").click();
      await settle();
      expect(blocks(".svc-expression-editor__suggestion-details .svc-expression-editor__function")).toEqual([
        "div.svc-expression-editor__function-signature", "div.svc-expression-editor__function-description",
        "div.svc-expression-editor__function-parameters", "div.svc-expression-editor__function-result", "div.svc-expression-editor__function-actions"
      ]);
    }));
    it("the signature hint", async () => {
      const question = createQuestion("defaultValueExpression");
      const textarea = await render(question);
      textarea.focus();
      await type(textarea, "iif(1, ");
      const hint = query(".svc-expression-editor__signature");
      expect(hint.parentElement!.classList.contains("svc-expression-editor__anchor")).toBe(true);
      expect(hint.getAttribute("role")).toBe("tooltip");
      expect(Array.from(hint.children).map(outerHTML)).toEqual([
        // a line breaks only at a separator: the spaces of a parameter and of the return type are non-breaking
        "<span>iif(</span>", "<span>condition:&nbsp;condition</span>", "<span>, </span>",
        "<span class=\"svc-expression-editor__signature-current\">valueIfTrue:&nbsp;any</span>", "<span>, </span>",
        "<span>valueIfFalse:&nbsp;any</span>", "<span>):&nbsp;any</span>"
      ]);
    });
    it("the variable picker with a highlighted row and its title", async () => {
      const question = createQuestion();
      await render(question);
      question.editor.owner.survey.getQuestionByName("age").title = "Your age";
      await showPicker(question, "expression-insert-variable", "your");
      expect(blocks(".svc-expression-editor__picker")).toEqual([
        "div.svc-expression-editor__picker-search", "div.svc-expression-editor__picker-list",
        "div.svc-expression-editor__picker-details", "div.svc-expression-editor__picker-footer"
      ]);
    });
    it("the function picker with a highlighted function, collapsed and expanded", withFunction(pickerFunction, async () => {
      const question = createQuestion("defaultValueExpression");
      await render(question);
      await showPicker(question, "expression-insert-function", "unicorn");
      expect(blocks(".svc-expression-editor__picker-details .svc-expression-editor__function")).toEqual([
        "div.svc-expression-editor__function-description", "div.svc-expression-editor__function-actions"
      ]);
      query(".svc-expression-editor__picker-details .svc-expression-editor__function-toggle").click();
      await settle();
      expect(blocks(".svc-expression-editor__picker-details .svc-expression-editor__function")).toEqual([
        "div.svc-expression-editor__function-signature", "div.svc-expression-editor__function-description",
        "div.svc-expression-editor__function-parameters", "div.svc-expression-editor__function-result", "div.svc-expression-editor__function-actions"
      ]);
    }));
  });
});
