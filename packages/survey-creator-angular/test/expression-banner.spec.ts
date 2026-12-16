import { Component } from "@angular/core";
import { ComponentFixture, TestBed } from "@angular/core/testing";
import { QuestionAdornerViewModel, SurveyCreatorModel } from "survey-creator-core";
import { SurveyCreatorModule } from "../src/angular-ui.module";

// The adorners of the Expression questions, as the designer renders them: an adorner renders into an embedded view
// next to its host element, here inside this component's host
@Component({
  selector: "svc-test-expression-banners",
  template: "<svc-question *ngFor=\"let data of items\" [componentName]=\"'expression-question'\" [componentData]=\"data\"></svc-question>"
})
class ExpressionBannersHostComponent {
  public items: Array<any> = [];
}

// An Expression question's banner in the designer: its expression edited in place
describe("Expression banner in the designer", () => {
  let fixture: ComponentFixture<ExpressionBannersHostComponent> | undefined;
  // the document the adorners render into
  let root: Document;
  // The creator's CSS is not loaded here: the editor's textarea keeps the browser's default width (about 20
  // characters), too narrow for the toolbar's buttons (QuestionExpressionEditModel.fitToolbar). It takes the
  // banner's width, as in the designer.
  const inputWidthStyle = document.createElement("style");
  inputWidthStyle.textContent = ".svc-expression-editor__input { width: 100%; }";
  beforeAll(() => document.head.appendChild(inputWidthStyle));
  afterAll(() => inputWidthStyle.remove());
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [SurveyCreatorModule], declarations: [ExpressionBannersHostComponent] }).compileComponents();
  });
  afterEach(() => {
    fixture?.destroy();
    fixture = undefined;
  });

  function createCreator(): SurveyCreatorModel {
    const creator = new SurveyCreatorModel({});
    creator.JSON = {
      elements: [
        { type: "text", name: "price" },
        { type: "expression", name: "total", expression: "{price} * 2" },
        { type: "expression", name: "other", expression: "{price} + 1" }
      ]
    };
    return creator;
  }
  async function render(creator: SurveyCreatorModel = createCreator()): Promise<SurveyCreatorModel> {
    fixture = TestBed.createComponent(ExpressionBannersHostComponent);
    const host = fixture.nativeElement as HTMLElement;
    // At the top of the window: a focus doesn't scroll the page, and a scroll of the page would close a picker
    // (survey-core hides a dropdown popup on scroll)
    host.style.cssText = "position: fixed; left: 0; top: 0; width: 600px;";
    root = host.getRootNode() as Document;
    await show(creator, ["total", "other"]);
    return creator;
  }
  // the adorners of these questions: the others are unmounted
  async function show(creator: SurveyCreatorModel, names: Array<string>): Promise<void> {
    const host = (fixture as ComponentFixture<ExpressionBannersHostComponent>).componentInstance;
    host.items = names.map(name => host.items.filter(data => data.model.name === name)[0] || { model: creator.survey.getQuestionByName(name), data: creator });
    fixture?.detectChanges();
    await settle();
  }
  // the components render the model's changes after a microtask (the update manager)
  async function settle(): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, 0));
    await fixture?.whenStable();
    await new Promise(resolve => setTimeout(resolve, 0));
  }
  function adornerOf(creator: SurveyCreatorModel, name: string): QuestionAdornerViewModel {
    return QuestionAdornerViewModel.GetAdorner<QuestionAdornerViewModel>(creator.survey.getQuestionByName(name));
  }
  function bannerOf(name: string): HTMLElement {
    return root.querySelector("[data-sv-drop-target-survey-element=\"" + name + "\"] .svc-carry-forward-panel") as HTMLElement;
  }
  function fieldOf(name: string): HTMLElement {
    return bannerOf(name).querySelector(".svc-expression-banner__field") as HTMLElement;
  }
  function textOf(name: string): HTMLElement {
    return fieldOf(name).querySelector(".svc-expression-banner__text") as HTMLElement;
  }
  function textareaOf(name: string): HTMLTextAreaElement {
    return bannerOf(name).querySelector("textarea") as HTMLTextAreaElement;
  }
  function classes(element: Element): Array<string> {
    return Array.from(element.classList).sort();
  }
  // key2click reads the key code: a KeyboardEvent's init has no keyCode in every browser
  function keyEvent(type: string, key: string, init: KeyboardEventInit = {}): KeyboardEvent {
    const event = new KeyboardEvent(type, { key: key, bubbles: true, cancelable: true, ...init });
    const code = ({ "Enter": 13, " ": 32, "Escape": 27 } as any)[key] || 0;
    Object.defineProperty(event, "keyCode", { get: () => code });
    Object.defineProperty(event, "which", { get: () => code });
    return event;
  }
  async function keyDown(element: HTMLElement, key: string, init: KeyboardEventInit = {}): Promise<KeyboardEvent> {
    const event = keyEvent("keydown", key, init);
    element.dispatchEvent(event);
    await settle();
    return event;
  }
  async function keyUp(element: HTMLElement, key: string): Promise<KeyboardEvent> {
    const event = keyEvent("keyup", key);
    element.dispatchEvent(event);
    await settle();
    return event;
  }
  async function click(element: HTMLElement): Promise<void> {
    element.click();
    await settle();
  }
  async function type(textarea: HTMLTextAreaElement, text: string): Promise<void> {
    textarea.value = text;
    textarea.setSelectionRange(text.length, text.length);
    textarea.dispatchEvent(new Event("input", { bubbles: true }));
    await settle();
  }

  it("the idle field", async () => {
    await render();
    const field = fieldOf("total");
    expect(field.getAttribute("role")).toBe("button");
    expect(field.getAttribute("tabindex")).toBe("0");
    // the name contains the text the field shows
    expect(field.getAttribute("aria-label")).toBe("Edit expression: {price} * 2");
    expect(field.getAttribute("aria-describedby")).toBeNull();
    expect(classes(field)).toEqual(["sd-comment", "sd-formbox", "svc-expression-banner__field"]);
    // the expression: the field's only child
    const text = textOf("total");
    expect(field.children.length).toBe(1);
    expect(field.firstElementChild).toBe(text);
    expect(text.tagName).toBe("DIV");
    expect(text.textContent).toBe("{price} * 2");
    expect(classes(text)).toEqual(["sd-comment__input", "sd-formbox__input", "svc-expression-banner__text"]);
    // the field grows with the text up to the lines the editor grows to
    expect(text.style.getPropertyValue("--ctr-expression-banner-max-rows")).toBe("10");
    const wrapper = field.parentElement as HTMLElement;
    expect(wrapper.tagName).toBe("DIV");
    expect(wrapper.className).toBe("svc-expression-banner");
    expect(wrapper.parentElement).toBe(bannerOf("total"));
    expect((bannerOf("total").parentElement as HTMLElement).className).toBe("svc-carry-forward-panel-wrapper");
    expect(bannerOf("total").querySelector("textarea")).toBeNull();
    // no action under the field: the field opens the editor
    expect(bannerOf("total").querySelector(".svc-carry-forward-panel__link")).toBeNull();
  });
  it("the editor", async () => {
    await render();
    await click(fieldOf("total"));
    expect(fieldOf("total")).toBeNull();
    const textarea = textareaOf("total");
    const wrapper = bannerOf("total").querySelector(".svc-expression-banner") as HTMLElement;
    expect(wrapper.tagName).toBe("DIV");
    expect(wrapper.className).toBe("svc-expression-banner");
    expect(wrapper.contains(textarea)).toBe(true);
    const editor = wrapper.querySelector(".svc-expression-editor") as HTMLElement;
    expect(classes(editor)).toEqual(["sd-comment", "sd-formbox", "svc-expression-editor", "svc-expression-editor--with-toolbar"]);
    expect(classes(textarea)).toEqual(["sd-comment__input", "sd-formbox__input", "svc-expression-editor__input"]);
    expect(textarea.getAttribute("rows")).toBe("1");
    expect(textarea.getAttribute("aria-label")).toBe("Expression");
    expect(textarea.readOnly).toBe(false);
    expect(textarea.value).toBe("{price} * 2");
    const buttons = Array.from(wrapper.querySelectorAll(".svc-expression-editor__toolbar button"));
    expect(buttons.map(b => b.getAttribute("aria-label"))).toEqual(["Insert question or variable", "Insert function"]);
  });
  it("the field after an invalid commit has the error style", async () => {
    const creator = await render();
    const total = creator.survey.getQuestionByName("total");
    await click(fieldOf("total"));
    await type(textareaOf("total"), "{price} *");
    await keyDown(textareaOf("total"), "Enter", { ctrlKey: true });
    expect(textareaOf("total")).toBeNull();
    expect(total.expression).toBe("{price} * 2");
    expect(classes(fieldOf("total"))).toEqual(["sd-comment", "sd-formbox", "sd-formbox--error", "svc-expression-banner__field"]);
    expect(textOf("total").textContent).toBe("{price} *");
  });
  it("a creator that can't edit shows the field as text: no button, no tab stop, no editor on a click", async () => {
    const creator = createCreator();
    creator.readOnly = true;
    await render(creator);
    const field = fieldOf("total");
    expect(field.textContent).toBe("{price} * 2");
    expect(field.getAttribute("role")).toBeNull();
    expect(field.getAttribute("tabindex")).toBeNull();
    expect(field.getAttribute("aria-label")).toBeNull();
    await click(field);
    expect(fieldOf("total")).toBe(field);
    expect(textareaOf("total")).toBeNull();
    const enter = await keyDown(fieldOf("total"), "Enter");
    expect(enter.defaultPrevented).toBe(true);
    expect(textareaOf("total")).toBeNull();
  });
  it("a click on the field opens the editor, selects the question and focuses the textarea at the end", async () => {
    const creator = await render();
    await click(fieldOf("total"));
    expect(creator.selectedElement).toBe(creator.survey.getQuestionByName("total"));
    const textarea = textareaOf("total");
    expect(textarea).toBeTruthy();
    expect(document.activeElement).toBe(textarea);
    expect(textarea.selectionStart).toBe(textarea.value.length);
    expect(textarea.selectionEnd).toBe(textarea.value.length);
  });
  it("Enter and Space on the field open the editor and focus the textarea", async () => {
    const creator = await render();
    const adorner = adornerOf(creator, "total");
    const enter = await keyDown(fieldOf("total"), "Enter");
    expect(enter.defaultPrevented).toBe(true);
    expect(document.activeElement).toBe(textareaOf("total"));
    expect(creator.selectedElement).toBe(creator.survey.getQuestionByName("total"));

    adorner.expressionBanner.cancelEditing();
    await settle();
    const space = await keyDown(fieldOf("total"), " ");
    expect(space.defaultPrevented).toBe(true);
    expect(document.activeElement).toBe(textareaOf("total"));
  });
  // survey-angular-ui's key2click on the adorner's content keeps its key listeners, though the adorner turns it off
  // (disableTabStop): it would prevent Space, Enter and Esc and turn the keyup of Space and Enter into a click
  it("Space and Enter in the textarea keep their default action, and their keyup doesn't click", async () => {
    await render();
    await click(fieldOf("total"));
    const textarea = textareaOf("total");
    let clickCount = 0;
    textarea.addEventListener("click", () => clickCount++);
    expect((await keyDown(textarea, " ")).defaultPrevented).toBe(false);
    expect((await keyDown(textarea, "Enter")).defaultPrevented).toBe(false);
    expect((await keyDown(textarea, "Delete")).defaultPrevented).toBe(false);
    await keyUp(textarea, " ");
    await keyUp(textarea, "Enter");
    expect(clickCount).toBe(0);
    expect(textareaOf("total")).toBe(textarea);
    expect(document.activeElement).toBe(textarea);
  });
  it("the keyup of the key that closed the editor doesn't blur or click the field", async () => {
    const creator = await render();
    const total = creator.survey.getQuestionByName("total");
    // the key that opens the editor reaches key2click
    await keyDown(fieldOf("total"), "Enter");
    await keyDown(textareaOf("total"), "Escape");
    expect(document.activeElement).toBe(fieldOf("total"));
    await keyUp(fieldOf("total"), "Escape");
    expect(document.activeElement).toBe(fieldOf("total"));

    await keyDown(fieldOf("total"), "Enter");
    await type(textareaOf("total"), "{price} * 3");
    await keyDown(textareaOf("total"), "Enter", { ctrlKey: true });
    expect(total.expression).toBe("{price} * 3");
    await keyUp(fieldOf("total"), "Enter");
    expect(textareaOf("total")).toBeNull();
    expect(document.activeElement).toBe(fieldOf("total"));
  });
  it("Esc closes the editor with no change and gives the focus back to the field, Ctrl+Enter commits", async () => {
    const creator = await render();
    const total = creator.survey.getQuestionByName("total");
    await click(fieldOf("total"));
    await type(textareaOf("total"), "{price} * 3");
    expect((await keyDown(textareaOf("total"), "Escape")).defaultPrevented).toBe(true);
    expect(textareaOf("total")).toBeNull();
    expect(total.expression).toBe("{price} * 2");
    expect(document.activeElement).toBe(fieldOf("total"));

    await click(fieldOf("total"));
    await type(textareaOf("total"), "{price} * 3");
    expect((await keyDown(textareaOf("total"), "Enter", { ctrlKey: true })).defaultPrevented).toBe(true);
    expect(total.expression).toBe("{price} * 3");
    expect(fieldOf("total").textContent).toBe("{price} * 3");
    expect(document.activeElement).toBe(fieldOf("total"));
  });
  it("the focus leaving the editor commits the text", async () => {
    const creator = await render();
    const total = creator.survey.getQuestionByName("total");
    await click(fieldOf("total"));
    const textarea = textareaOf("total");
    await type(textarea, "{price} * 4");
    // to the editor's toolbar: the editor stays
    const toolbarButton = bannerOf("total").querySelector(".svc-expression-editor__toolbar button") as HTMLElement;
    expect(toolbarButton).toBeTruthy();
    toolbarButton.focus();
    await settle();
    expect(textareaOf("total")).toBe(textarea);
    expect(total.expression).toBe("{price} * 2");
    // to the other banner's field
    fieldOf("other").focus();
    await settle();
    expect(textareaOf("total")).toBeNull();
    expect(total.expression).toBe("{price} * 4");
  });
  it("a focus move into a picker doesn't commit the text", async () => {
    const creator = await render();
    const total = creator.survey.getQuestionByName("total");
    const banner = adornerOf(creator, "total").expressionBanner;
    await click(fieldOf("total"));
    const textarea = textareaOf("total");
    await type(textarea, "{price} * 5");
    banner.editor.editor.toolbar.getActionById("expression-insert-function").popupModel.show();
    await settle();
    const search = bannerOf("total").querySelector(".svc-expression-editor__picker-search-input") as HTMLInputElement;
    expect(search).toBeTruthy();
    search.focus();
    await settle();
    expect(textareaOf("total")).toBe(textarea);
    expect(total.expression).toBe("{price} * 2");
  });
  it("a double-click in the textarea doesn't collapse the question", async () => {
    const creator = await render();
    const adorner = adornerOf(creator, "total");
    await click(fieldOf("total"));
    const collapsed = adorner.collapsed;
    textareaOf("total").dispatchEvent(new MouseEvent("dblclick", { bubbles: true, cancelable: true }));
    await settle();
    expect(adorner.collapsed).toBe(collapsed);
    expect(document.activeElement).toBe(textareaOf("total"));
  });
  it("a pointer drag in the textarea doesn't start dragging the question, the drag area does", async () => {
    const creator = await render();
    const adorner = adornerOf(creator, "total");
    await click(fieldOf("total"));
    const onPointerDown = spyOn(adorner, "onPointerDown");
    textareaOf("total").dispatchEvent(new MouseEvent("pointerdown", { bubbles: true, cancelable: true }));
    expect(onPointerDown).not.toHaveBeenCalled();
    const dragArea = root.querySelector("[data-sv-drop-target-survey-element=\"total\"] .svc-question__drag-area") as HTMLElement;
    dragArea.dispatchEvent(new MouseEvent("pointerdown", { bubbles: true, cancelable: true }));
    expect(onPointerDown).toHaveBeenCalledTimes(1);
  });

  // jsdom lays out nothing, a browser lays out with no creator styles here: the width and the resize observer are the test's
  type ObserverEntry = { callback: () => void, elements: Array<Element>, options: any, disconnected: boolean };
  function stubResizeObserver(observers: Array<ObserverEntry>): () => void {
    const win: any = window;
    const prevResizeObserver = win.ResizeObserver;
    win.ResizeObserver = class {
      private entry: ObserverEntry;
      constructor(callback: () => void) {
        this.entry = { callback: callback, elements: [], options: undefined, disconnected: false };
        observers.push(this.entry);
      }
      observe(element: Element, options: any) { this.entry.elements.push(element); this.entry.options = options; }
      unobserve() {}
      disconnect() { this.entry.disconnected = true; }
    };
    return () => win.ResizeObserver = prevResizeObserver;
  }
  it("the idle field keeps room for the toolbar buttons the editor shows at its width", async () => {
    let width = 300;
    spyOnProperty(HTMLElement.prototype, "offsetWidth", "get").and.callFake(() => width);
    const observers: Array<ObserverEntry> = [];
    const restore = stubResizeObserver(observers);
    try {
      const creator = await render();
      const count = (name: string) => textOf(name).style.getPropertyValue("--ctr-expression-editor-toolbar-button-count");
      const observer = observers.filter(o => o.elements[0] === textOf("total"))[0];
      expect(observer.options).toEqual({ box: "border-box" });
      // a browser calls the observer once the field is laid out: the first fit
      observer.callback();
      expect(count("total")).toBe("2");
      // no padding with no styles: the text keeps 128px beside a 40px button and the toolbar's 8px padding
      width = 176;
      observer.callback();
      expect(count("total")).toBe("1");
      width = 175;
      observer.callback();
      expect(count("total")).toBe("0");
      // the field renders a new text: the max-rows binding keeps the count
      const text = textOf("total");
      creator.survey.getQuestionByName("total").expression = "{price} * 5";
      await settle();
      expect(textOf("total")).toBe(text);
      expect(text.textContent).toBe("{price} * 5");
      expect(count("total")).toBe("0");
      expect(text.style.getPropertyValue("--ctr-expression-banner-max-rows")).toBe("10");
      // the editor takes the field's place: the field's observer goes
      await click(fieldOf("total"));
      expect(observer.disconnected).toBe(true);
    } finally {
      restore();
    }
  });
  it("unmounting the adorner disconnects the observer and drops the text being edited", async () => {
    const observers: Array<ObserverEntry> = [];
    const restore = stubResizeObserver(observers);
    try {
      const creator = await render();
      let modifiedCount = 0;
      creator.onModified.add(() => modifiedCount++);
      const observer = observers.filter(o => o.elements[0] === textOf("total"))[0];
      expect(observer.disconnected).toBe(false);
      await show(creator, ["other"]);
      expect(observer.disconnected).toBe(true);

      const other = creator.survey.getQuestionByName("other");
      const banner = adornerOf(creator, "other").expressionBanner;
      await click(fieldOf("other"));
      await type(textareaOf("other"), "{price} + 9");
      await show(creator, []);
      expect(banner.isDisposed).toBe(true);
      expect(banner.editor).toBeUndefined();
      expect(other.expression).toBe("{price} + 1");
      expect(modifiedCount).toBe(0);
    } finally {
      restore();
    }
  });
});
