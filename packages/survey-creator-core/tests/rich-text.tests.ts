import { describe, expect, test } from "vitest";
import { LocalizableString, QuestionCommentModel, QuestionHtmlModel, QuestionMatrixDropdownModel, QuestionTextBase, Serializer } from "survey-core";
import { Translation } from "../src/components/tabs/translation";
import { TranslationTable } from "../src/components/tabs/translation-table";
import { editorLocalization } from "../src/editorLocalization";
import { PropertyGridEditorCollection } from "../src/property-grid";
import { CreatorTester } from "./creator-tester";
import { createStringEditorViewModel, RichStringEditorViewModel } from "../src/components/rich-string-editor";

class RichTextQuestionStub extends QuestionCommentModel {
  public getType(): string { return "richtext"; }
}
if (!Serializer.findClass("richtext")) {
  Serializer.addClass("richtext", [], () => new RichTextQuestionStub(""), "comment");
}

const richTextAreas = [
  "designer-tab", "preview-tab", "theme-tab", "translation-tab:source-survey",
  "translation-tab:target-survey", "matrix-cell-question-popup-editor"
];

function keyEvent(keyCode: number, extra: { ctrlKey?: boolean, target: HTMLElement }): any {
  const event = {
    keyCode: keyCode,
    ctrlKey: !!extra.ctrlKey,
    metaKey: false,
    shiftKey: false,
    target: extra.target,
    prevented: false,
    stopped: false,
    preventDefault: () => { event.prevented = true; },
    stopImmediatePropagation: () => { event.stopped = true; }
  };
  return event;
}

// The setup sample: the customer attaches rendering only to the listed areas.
// The marker makes it obvious which surveys received the handler.
function attachSampleHandler(creator: CreatorTester): (sender: any, options: any) => void {
  const handler = (_sender: any, options: any): void => {
    options.html = "RICH:" + options.text;
  };
  creator.onSurveyInstanceCreated.add((_sender, options) => {
    if (richTextAreas.indexOf(options.area) > -1) {
      options.survey.onTextMarkdown.add(handler);
    }
  });
  return handler;
}

function withExampleTypes(run: () => void): void {
  const surveyDescription = Serializer.findProperty("survey", "description");
  const pageDescription = Serializer.findProperty("page", "description");
  const questionTitle = Serializer.findProperty("question", "title");
  const questionDescription = Serializer.findProperty("question", "description");
  const choiceText = Serializer.findProperty("itemvalue", "text");
  const previous = [surveyDescription.type, pageDescription.type, questionTitle.type, questionDescription.type, choiceText.type];
  surveyDescription.type = "html";
  pageDescription.type = "html";
  questionTitle.type = "inlinehtml";
  questionDescription.type = "text";
  choiceText.type = "inlinehtml";
  PropertyGridEditorCollection.clearHash();
  try {
    run();
  } finally {
    surveyDescription.type = previous[0];
    pageDescription.type = previous[1];
    questionTitle.type = previous[2];
    questionDescription.type = previous[3];
    choiceText.type = previous[4];
    PropertyGridEditorCollection.clearHash();
  }
}

const htmlSurvey = {
  title: "<strong>Survey</strong>",
  elements: [
    { type: "text", name: "q", title: "<em>Q</em>" },
    { type: "radiogroup", name: "choices", choices: [{ value: "bold", text: "<strong>Bold</strong> choice" }, "Plain choice"] }
  ]
};

describe("rich text editing", () => {
  test("enableRichTextEdit is on by default and follows the creator option", () => {
    const creator = new CreatorTester();
    expect(creator.enableRichTextEdit).toBe(true);
    creator.enableRichTextEdit = false;
    expect(creator.enableRichTextEdit).toBe(false);

    const disabled = new CreatorTester({ enableRichTextEdit: false });
    expect(disabled.enableRichTextEdit).toBe(false);
  });

  test("onTextMarkdown does not change enableRichTextEdit", () => {
    const creator = new CreatorTester();
    attachSampleHandler(creator);
    creator.JSON = htmlSurvey;
    expect(creator.survey.onTextMarkdown.isEmpty).toBe(false);
    expect(creator.enableRichTextEdit).toBe(true);
    creator.survey.onTextMarkdown.clear();
    expect(creator.enableRichTextEdit).toBe(true);
  });

  test("an onHtmlToMarkdown handler does not change enableRichTextEdit", () => {
    const creator = new CreatorTester();
    creator.onHtmlToMarkdown.add((_sender, options) => {
      options.text = options.html;
    });
    creator.JSON = { elements: [{ type: "text", name: "q", title: "Plain" }] };
    expect(creator.enableRichTextEdit).toBe(true);

    creator.survey.onTextMarkdown.add(() => { });
    expect(creator.enableRichTextEdit).toBe(true);
    creator.survey.onTextMarkdown.clear();
    expect(creator.enableRichTextEdit).toBe(true);
  });

  test("sample wiring renders HTML on designer, preview, theme and popup surveys, and not on internal surveys", () => {
    const creator = new CreatorTester();
    attachSampleHandler(creator);
    creator.JSON = htmlSurvey;

    const question = creator.survey.getQuestionByName("q");
    expect(creator.enableRichTextEdit).toBe(true);
    expect(creator.survey.locTitle.renderedHtml).toBe("RICH:<strong>Survey</strong>");
    expect(question.locTitle.renderedHtml).toBe("RICH:<em>Q</em>");
    expect(creator.survey.getQuestionByName("choices").choices[0].locText.renderedHtml).toBe("RICH:<strong>Bold</strong> choice");
    expect(creator.survey.getQuestionByName("choices").choices[1].locText.renderedHtml).toBe("RICH:Plain choice");

    const preview = creator.createSurvey(htmlSurvey, "preview");
    expect(preview.locTitle.renderedHtml).toBe("RICH:<strong>Survey</strong>");
    expect(preview.getQuestionByName("q").locTitle.renderedHtml).toBe("RICH:<em>Q</em>");

    const theme = creator.createSurvey(htmlSurvey, "theme");
    expect(theme.locTitle.renderedHtml).toBe("RICH:<strong>Survey</strong>");

    const popup = creator.createSurvey(htmlSurvey, "modal-question-editor");
    expect(popup.getQuestionByName("q").locTitle.renderedHtml).toBe("RICH:<em>Q</em>");

    const translationSource = creator.createSurvey(htmlSurvey, "translation_source");
    expect(translationSource.locTitle.renderedHtml).toBe("RICH:<strong>Survey</strong>");
    const translationTarget = creator.createSurvey(htmlSurvey, "translation_target");
    expect(translationTarget.getQuestionByName("q").locTitle.renderedHtml).toBe("RICH:<em>Q</em>");

    const translationTable = creator.createSurvey(htmlSurvey, "translation_strings");
    expect(translationTable.getQuestionByName("q").locTitle.hasHtml).toBe(false);
    expect(translationTable.getQuestionByName("q").locTitle.renderedHtml).not.toContain("RICH:");

    creator.selectElement(question);
    const propertyGrid = creator.propertyGrid;
    const titleEditor = propertyGrid.getQuestionByName("title");
    expect(titleEditor.value).toBe("<em>Q</em>");
    expect(titleEditor.locTitle.renderedHtml).not.toContain("RICH:");
    expect(propertyGrid.getSurveyMarkdownHtml(titleEditor, "<strong>x</strong>", "title", undefined)).toBeNull();
    expect(propertyGrid.getSurveyMarkdownHtml(titleEditor, "**bold**", "description", undefined)).toContain("spg-bold");
  });

  test("rich string editor is created only for inline and block strings", () => {
    withExampleTypes(() => {
      const creator = new CreatorTester();
      creator.JSON = {
        title: "Survey",
        description: "<p>About</p>",
        elements: [{ type: "text", name: "q", title: "Title" }]
      };
      const question = creator.survey.getQuestionByName("q");
      expect(createStringEditorViewModel(creator.survey.locTitle, creator)).not.toBeInstanceOf(RichStringEditorViewModel);
      expect(createStringEditorViewModel(question.locTitle, creator)).toBeInstanceOf(RichStringEditorViewModel);
      expect(createStringEditorViewModel(creator.survey.locDescription, creator)).toBeInstanceOf(RichStringEditorViewModel);
      creator.enableRichTextEdit = false;
      expect(createStringEditorViewModel(creator.survey.locDescription, creator)).not.toBeInstanceOf(RichStringEditorViewModel);
    });
  });

  test("string editor follows the example property types", () => {
    withExampleTypes(() => {
      const creator = new CreatorTester();
      creator.JSON = {
        title: "Survey",
        description: "<p>About</p>",
        pages: [{
          name: "page1",
          description: "<p>Page</p>",
          elements: [
            { type: "text", name: "q", title: "Title <em>i</em>", description: "Plain <em>text</em>" },
            { type: "radiogroup", name: "colors", choices: [{ value: "red", text: "<strong>Red</strong>" }] }
          ]
        }]
      };
      const question = creator.survey.getQuestionByName("q");
      const choice = creator.survey.getQuestionByName("colors").choices[0];

      expect(createStringEditorViewModel(creator.survey.locTitle, creator).richTextMode).toBe("none");
      expect(createStringEditorViewModel(creator.survey.locDescription, creator).richTextMode).toBe("block");
      expect(createStringEditorViewModel(creator.survey.pages[0].locDescription, creator).richTextMode).toBe("block");
      const title = createStringEditorViewModel(question.locTitle, creator);
      expect(title.richTextMode).toBe("inline");
      expect(title.editAsText).toBe(false);
      expect(createStringEditorViewModel(question.locDescription, creator).richTextMode).toBe("none");
      expect(createStringEditorViewModel(choice.locText, creator).richTextMode).toBe("inline");

      creator.survey.onTextMarkdown.add(() => { });
      expect(createStringEditorViewModel(creator.survey.locTitle, creator).richTextMode).toBe("none");
      // The choice string edits the plain choice value then.
      creator.inplaceEditChoiceValues = true;
      expect(createStringEditorViewModel(choice.locText, creator).richTextMode).toBe("none");
      creator.enableRichTextEdit = false;
      expect(createStringEditorViewModel(creator.survey.locDescription, creator).richTextMode).toBe("none");
    });
  });

  test("rich string editor saves sanitized HTML, and an onHtmlToMarkdown handler overrides it", () => {
    const creator = new CreatorTester();
    creator.JSON = { elements: [{ type: "text", name: "q", title: "old" }] };
    const editorModel = createStringEditorViewModel(creator.survey.locCompletedHtml, creator);
    editorModel.setLocString(creator.survey.locCompletedHtml);

    editorModel.onBlur({ target: { innerHTML: "<em>word</em>", innerText: "word", textContent: "word" } });
    expect(creator.survey.completedHtml).toBe("<em>word</em>");

    editorModel.onBlur({ target: { innerHTML: "Tom & Jerry", innerText: "Tom & Jerry", textContent: "Tom & Jerry" } });
    expect(creator.survey.completedHtml).toBe("Tom & Jerry");

    editorModel.onBlur({ target: { innerHTML: "<br>", innerText: "", textContent: "" } });
    expect(creator.survey.locCompletedHtml.text).toBe("");

    editorModel.onBlur({ target: { innerHTML: "<p>a</p><p>b</p>", innerText: "ab", textContent: "ab" } });
    expect(creator.survey.completedHtml).toBe("<p>a</p><p>b</p>");

    Serializer.addProperty("survey", { name: "promo:inlinehtml" });
    try {
      const loc = new LocalizableString(creator.survey, false, "promo");
      const inline = createStringEditorViewModel(loc, creator);
      inline.onBlur({ target: { innerHTML: "<p>a</p><p>b</p>", innerText: "ab", textContent: "ab" } });
      expect(loc.text).toBe("a<br>b");
    } finally {
      Serializer.removeProperty("survey", "promo");
    }

    creator.onHtmlToMarkdown.add((_sender, options) => {
      options.text = String(options.html).toUpperCase();
    });
    const overridden = createStringEditorViewModel(creator.survey.locCompletedHtml, creator);
    overridden.setLocString(creator.survey.locCompletedHtml);
    overridden.onBlur({ target: { innerHTML: "<em>word</em>", innerText: "word", textContent: "word" } });
    expect(creator.survey.completedHtml).toBe("<EM>WORD</EM>");

    const untouched = new CreatorTester();
    untouched.JSON = { elements: [{ type: "text", name: "q", title: "keep" }] };
    const plain = createStringEditorViewModel(untouched.survey.getQuestionByName("q").locTitle, untouched);
    plain.onBlur({ target: { innerHTML: "<em>word</em>", innerText: "word", textContent: "word" } });
    expect(untouched.survey.getQuestionByName("q").title).toBe("word");
  });

  test("rich string editor allows Ctrl+B/Ctrl+I, takes Ctrl+Z from the browser, and Enter commits outside a list item", () => {
    const creator = new CreatorTester();
    creator.JSON = { elements: [{ type: "text", name: "q", title: "Title" }] };
    const model = createStringEditorViewModel(creator.survey.locCompletedHtml, creator);
    model.setLocString(creator.survey.locCompletedHtml);
    const element = document.createElement("div");
    let blurred = false;
    model.blurEditor = () => { blurred = true; };

    const bold = keyEvent(66, { ctrlKey: true, target: element });
    model.onKeyDown(bold);
    expect(bold.prevented).toBe(false);
    const undo = keyEvent(90, { ctrlKey: true, target: element });
    model.onKeyDown(undo);
    expect(undo.prevented).toBe(true);
    // Ctrl+Z leaves the editor for a moment, to commit the text
    blurred = false;

    const plainCreator = new CreatorTester();
    plainCreator.JSON = { elements: [{ type: "text", name: "q", title: "Title" }] };
    const plain = createStringEditorViewModel(plainCreator.survey.getQuestionByName("q").locTitle, plainCreator);
    plain.setLocString(plainCreator.survey.getQuestionByName("q").locTitle);
    const plainBold = keyEvent(66, { ctrlKey: true, target: element });
    plain.onKeyDown(plainBold);
    expect(plainBold.prevented).toBe(true);

    element.innerHTML = "<ul><li>item</li></ul>";
    document.body.appendChild(element);
    const range = document.createRange();
    range.selectNodeContents(element.querySelector("li"));
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    const enter = keyEvent(13, { target: element });
    model.onKeyDown(enter);
    model.onKeyDownCapture(enter);
    expect(blurred).toBe(false);

    selection.removeAllRanges();
    const commit = keyEvent(13, { target: element });
    model.onKeyDownCapture(commit);
    expect(blurred).toBe(true);
    expect(commit.stopped).toBe(true);

    model.onFocus({ target: element });
    expect(model.richTextToolbar).toBeTruthy();
    model.onBlur({ target: element, relatedTarget: null });
    expect(model.richTextToolbar).toBeUndefined();

    withExampleTypes(() => {
      const inlineCreator = new CreatorTester();
      inlineCreator.JSON = { elements: [{ type: "text", name: "q", title: "Title" }] };
      const title = inlineCreator.survey.getQuestionByName("q").locTitle;
      const inline = createStringEditorViewModel(title, inlineCreator);
      inline.setLocString(title);
      let inlineBlurred = false;
      inline.blurEditor = () => { inlineBlurred = true; };
      const inlineEnter = keyEvent(13, { target: element });
      inline.onKeyDownCapture(inlineEnter);
      inline.onKeyDown(inlineEnter);
      expect(inline.richTextMode).toBe("inline");
      expect(inlineBlurred).toBe(false);
      expect(inlineEnter.stopped).toBe(false);
    });
    element.remove();
  });

  test("Ctrl+Z in a rich editor: an untouched text is not committed, a typed one is one step, #8306", () => {
    const creator = new CreatorTester();
    creator.JSON = { elements: [{ type: "html", name: "q", html: "<p>Hello</p>" }, { type: "text", name: "q2", title: "Old" }] };
    const question = creator.survey.getQuestionByName("q");
    const q2 = creator.survey.getQuestionByName("q2");
    q2.title = "New";
    const model = createStringEditorViewModel(question.locHtml, creator);
    model.setLocString(question.locHtml);
    const element = document.createElement("div");
    element.innerHTML = "<p>Hello</p>";
    document.body.appendChild(element);
    model.blurEditor = () => model.onBlur({ target: element, relatedTarget: null });
    const press = (keyCode: number): void => { model.onKeyDown(keyEvent(keyCode, { ctrlKey: true, target: element })); };

    // Leaving the editor writes "Hello": the undo would take back this change only, and again on every press
    model.onFocus({ target: element });
    press(90);
    expect(question.html).toBe("<p>Hello</p>");
    expect(q2.title).toBe("Old");
    expect(creator.undoRedoManager.canUndo()).toBe(false);
    model.onFocus({ target: element });
    press(89);
    expect(q2.title).toBe("New");

    model.onFocus({ target: element });
    element.innerHTML = "<p>Hello <strong>there</strong></p>";
    press(90);
    expect(question.html).toBe("<p>Hello</p>");
    expect(q2.title).toBe("New");
    model.onFocus({ target: element });
    press(89);
    expect(question.html).toBe("Hello <strong>there</strong>");
    element.remove();
  });

  test("Enter on rich html keeps the markup rendered", () => {
    const creator = new CreatorTester();
    creator.JSON = { elements: [{ type: "html", name: "q", html: "<p>Hello</p>" }] };
    const question = creator.survey.getQuestionByName("q");
    const model = createStringEditorViewModel(question.locHtml, creator);
    model.setLocString(question.locHtml);
    expect(model.richTextMode).toBe("block");
    expect(question.locHtml.hasHtml).toBe(false);

    const element = document.createElement("div");
    element.innerHTML = "<p>Hello</p>";
    document.body.appendChild(element);
    model.blurEditor = () => model.onBlur({ target: element, relatedTarget: null });
    model.onKeyDownCapture(keyEvent(13, { target: element }));

    expect(question.html).toBe("Hello");
    expect(element.querySelector("p")?.textContent).toBe("Hello");
    expect(element.textContent).not.toContain("<");

    element.innerHTML = "<p>Hello <strong>there</strong></p>";
    model.onKeyDownCapture(keyEvent(13, { target: element }));
    expect(question.html).toBe("Hello <strong>there</strong>");
    expect(element.querySelector("strong")?.textContent).toBe("there");
    element.remove();
  });

  test("string editor keeps the rich toolbar closed until text is selected", async () => {
    const creator = new CreatorTester();
    creator.JSON = { completedHtml: "Hello world" };
    const model = createStringEditorViewModel(creator.survey.locCompletedHtml, creator);
    model.setLocString(creator.survey.locCompletedHtml);
    const element = document.createElement("div");
    element.innerHTML = "Hello world";
    document.body.appendChild(element);
    model.onFocus({ target: element });
    expect(model.richTextToolbar).toBeTruthy();
    expect(model.richTextToolbarOpen).toBe(false);
    expect(model.richTextContentClass).toBe("sd-rich-text sd-rich-text--toolbar-on-selection");

    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(element);
    selection.removeAllRanges();
    selection.addRange(range);
    document.dispatchEvent(new Event("selectionchange"));
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(model.richTextToolbarOpen).toBe(true);
    expect(model.richTextContentClass).toBe("sd-rich-text sd-rich-text--toolbar-on-selection sd-rich-text--toolbar-open");

    selection.removeAllRanges();
    document.dispatchEvent(new Event("selectionchange"));
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(model.richTextToolbarOpen).toBe(false);
    expect(model.richTextContentClass).toBe("sd-rich-text sd-rich-text--toolbar-on-selection");

    model.onBlur({ target: element, relatedTarget: null });
    expect(model.richTextToolbar).toBeUndefined();
    expect(model.richTextToolbarOpen).toBe(false);
    selection.addRange(range);
    document.dispatchEvent(new Event("selectionchange"));
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(model.richTextToolbarOpen).toBe(false);
    element.remove();
  });

  test("without the sample handler, rich editing does not render HTML strings", () => {
    const creator = new CreatorTester();
    creator.JSON = htmlSurvey;
    expect(creator.enableRichTextEdit).toBe(true);
    expect(creator.survey.locTitle.hasHtml).toBe(false);
    expect(creator.survey.getQuestionByName("q").locTitle.hasHtml).toBe(false);
    expect(creator.survey.locTitle.renderedHtml).not.toContain("RICH:");
  });

  test("property grid uses a richtext question for the example html and inlinehtml properties", () => {
    withExampleTypes(() => {
      const creator = new CreatorTester();
      creator.JSON = {
        pages: [{ name: "page1", elements: [{ type: "text", name: "q" }, { type: "radiogroup", name: "colors", choices: ["red"] }] }]
      };
      const question = creator.survey.getQuestionByName("q");
      const choice = creator.survey.getQuestionByName("colors").choices[0];
      const json = (obj: any, className: string, name: string) => {
        return PropertyGridEditorCollection.getJSON(obj, Serializer.findProperty(className, name), creator);
      };

      expect(json(creator.survey, "survey", "title").type).toBe("text");

      const surveyDescription = json(creator.survey, "survey", "description");
      expect(surveyDescription.type).toBe("richtext");
      expect(surveyDescription.acceptCarriageReturn).toBe(true);

      const pageDescription = json(creator.survey.pages[0], "page", "description");
      expect(pageDescription.type).toBe("richtext");
      expect(pageDescription.acceptCarriageReturn).toBe(true);

      const questionTitle = json(question, "question", "title");
      expect(questionTitle.type).toBe("richtext");
      expect(questionTitle.acceptCarriageReturn).toBe(false);
      expect(questionTitle.rows).toBe(1);
      expect(questionTitle.allowResize).toBe(false);

      const questionDescription = json(question, "question", "description");
      expect(questionDescription.type).toBe("comment");
      expect(questionDescription.acceptCarriageReturn).toBeUndefined();

      const choiceText = json(choice, "itemvalue", "text");
      expect(choiceText.type).toBe("richtext");
      expect(choiceText.acceptCarriageReturn).toBe(false);

      const plain = new CreatorTester({ enableRichTextEdit: false });
      const plainDescription = PropertyGridEditorCollection.getJSON(plain.survey, Serializer.findProperty("survey", "description"), plain);
      expect(plainDescription.type).toBe("comment");
      expect(plainDescription.allowResize).toBe(true);
      expect(plainDescription.autoGrow).toBe(false);
    });
  });

  test("property grid follows a property type changed after its editor was cached", () => {
    const description = Serializer.findProperty("survey", "description");
    const previous = description.type;
    PropertyGridEditorCollection.clearHash();
    try {
      const creator = new CreatorTester();
      const before = PropertyGridEditorCollection.getJSON(creator.survey, description, creator);
      expect(before.type).toBe("comment");

      description.type = "html";
      const after = PropertyGridEditorCollection.getJSON(creator.survey, description, creator);
      expect(after.type).toBe("richtext");
      expect(after.acceptCarriageReturn).toBe(true);
    } finally {
      description.type = previous;
      PropertyGridEditorCollection.clearHash();
    }
  });

  test("a rich text property editor keeps the reset to default action", () => {
    Serializer.addProperty("survey", {
      name: "test:html",
      default: "default",
      category: "general",
      visibleIndex: 1
    });
    PropertyGridEditorCollection.clearHash();
    try {
      const creator = new CreatorTester();
      creator.JSON = {};
      creator.selectElement(creator.survey);
      const editor = creator.propertyGrid.getQuestionByName("test") as QuestionTextBase;
      expect(editor.getType()).toBe("richtext");
      const resetAction = editor.inputActionsContainer.getActionById("reset");
      expect(resetAction.title).toBe(editorLocalization.getString("pe.resetToDefaultCaption"));
      expect(resetAction.iconSize).toBe(16);
      expect(resetAction.getActionBarItemCss()).toContain("sd-action--x-small");
      expect(resetAction.enabled).toBeFalsy();

      creator.survey.setPropertyValue("test", "some_value");
      expect(editor.value).toBe("some_value");
      expect(resetAction.enabled).toBeTruthy();

      resetAction.action();
      expect(creator.survey.getPropertyValue("test")).toBe("default");
      expect(resetAction.enabled).toBeFalsy();
    } finally {
      Serializer.removeProperty("survey", "test");
      PropertyGridEditorCollection.clearHash();
    }
  });

  test("translation cells follow the example property types and store HTML unchanged", () => {
    withExampleTypes(() => {
      const creator = new CreatorTester();
      creator.JSON = {
        title: "Survey",
        description: "<p>Done</p>",
        pages: [{
          name: "page1",
          description: "<p>Page</p>",
          elements: [
            {
              type: "text",
              name: "q",
              title: { default: "Title <em>i</em>" },
              description: { default: "Desc <strong>d</strong>", de: "Beschreibung" }
            },
            {
              type: "radiogroup",
              name: "colors",
              choices: [{ value: "red", text: "<strong>Red</strong>" }]
            }
          ]
        }]
      };
      const translation = new Translation(creator.survey, creator);
      translation.reset();
      const surveyTitle = cellsFor(translation, "survey", "title");
      const surveyDescription = cellsFor(translation, "survey", "description");
      const pageDescription = cellsFor(translation, "page", "description");
      const questionTitle = cellsFor(translation, "text", "title");
      const questionDescription = cellsFor(translation, "text", "description");
      const choice = cellsFor(translation, "choiceitem", "text");

      expect(surveyTitle[0].getType()).toBe("comment");
      expect(surveyTitle[0].acceptCarriageReturn).toBe(false);
      expect(surveyDescription[0].getType()).toBe("richtext");
      expect(surveyDescription[0].acceptCarriageReturn).toBe(true);
      expect(pageDescription[0].getType()).toBe("richtext");
      expect(pageDescription[0].acceptCarriageReturn).toBe(true);
      expect(questionTitle[0].getType()).toBe("richtext");
      expect(questionTitle[0].acceptCarriageReturn).toBe(false);
      expect(questionDescription[0].getType()).toBe("comment");
      expect(questionDescription[0].acceptCarriageReturn).toBe(true);
      expect(choice[0].getType()).toBe("richtext");
      expect(choice[0].acceptCarriageReturn).toBe(false);

      const emptyTitle = questionTitle.filter(cell => !cell.value)[0];
      expect(emptyTitle).toBeTruthy();
      expect(emptyTitle.placeholder.indexOf("<")).toBe(-1);
      expect(emptyTitle.placeholder).toContain("Title");

      const question = creator.survey.getQuestionByName("q");
      const deCell = questionDescription.filter(cell => cell.value === "Beschreibung")[0];
      expect(deCell).toBeTruthy();
      deCell.value = "<em>Hallo</em>";
      expect(question.locDescription.getLocaleText("de")).toBe("<em>Hallo</em>");

      const csv = translation.exportToCSV();
      expect(csv).toContain("<em>Hallo</em>");
      translation.importFromNestedArray(parseCsv(csv));
      expect(creator.survey.getQuestionByName("q").locDescription.getLocaleText("de")).toBe("<em>Hallo</em>");

      translation.readOnly = true;
      translation.reset();
      expect(cellsFor(translation, "text", "title")[0].getType()).toBe("richtext");
      expect(cellsFor(translation, "text", "title")[0].isReadOnly).toBe(true);
    });
  });

  test("rejected plain text is not written back as HTML", () => {
    const creator = new CreatorTester();
    creator.survey.onTextMarkdown.add((_, options) => {
      options.html = "<b>" + options.text + "</b>";
    });
    creator.survey.title = "Hello";
    creator.onPropertyDisplayCustomError.add((_, options) => {
      options.error = "bad";
    });
    const editor = createStringEditorViewModel(creator.survey.locTitle, creator);
    expect(creator.survey.locTitle.hasHtml).toBe(true);
    expect(editor.editAsText).toBe(true);

    const htmlWrites: string[] = [];
    const target: any = {
      innerText: "Hello",
      textContent: "Hello",
      parentElement: { click: () => { } },
      focus: () => { },
      setAttribute: () => { },
      removeAttribute: () => { }
    };
    Object.defineProperty(target, "innerHTML", {
      get: () => "<b>Hello</b>",
      set: (value: string) => { htmlWrites.push(value); },
      configurable: true
    });
    editor.onFocus({ target });
    target.innerText = "Hello <img src=x onerror=alert(1)>";
    target.textContent = target.innerText;
    editor.onBlur({ target });

    expect(htmlWrites).toEqual([]);
    expect(target.innerText).toBe("Hello <img src=x onerror=alert(1)>");
    expect(creator.survey.title).toBe("Hello");
  });

  test("rejected rich text is written back as markup", () => {
    const creator = new CreatorTester();
    creator.JSON = { elements: [{ type: "html", name: "q", html: "<p>Hello</p>" }] };
    creator.onPropertyDisplayCustomError.add((_, options) => {
      options.error = "bad";
    });
    const question = creator.survey.getQuestionByName("q");
    const model = createStringEditorViewModel(question.locHtml, creator);
    model.setLocString(question.locHtml);
    const element = document.createElement("div");
    element.innerHTML = "<p>Hello</p>";
    document.body.appendChild(element);
    model.onFocus({ target: element });
    element.innerHTML = "<p>Hello <strong>there</strong></p>";
    model.onBlur({ target: element, relatedTarget: null });

    expect(question.html).toBe("<p>Hello</p>");
    expect(element.querySelector("strong")?.textContent).toBe("there");
    expect(element.textContent).not.toContain("<");
    element.remove();
  });

  test("Escape restores rich markup, not the visible text", () => {
    const creator = new CreatorTester();
    creator.JSON = { elements: [{ type: "html", name: "q", html: "<p>Hello</p>" }] };
    const question = creator.survey.getQuestionByName("q");
    const model = createStringEditorViewModel(question.locHtml, creator);
    model.setLocString(question.locHtml);
    const element = document.createElement("div");
    element.innerHTML = "<p>Hello</p>";
    document.body.appendChild(element);
    model.onFocus({ target: element });
    element.innerHTML = "<p>Changed</p>";
    model.blurEditor = () => model.onBlur({ target: element, relatedTarget: null });
    model.onKeyDown(keyEvent(27, { target: element }));

    expect(question.html).toBe("<p>Hello</p>");
    expect(element.querySelector("p")?.textContent).toBe("Hello");
    element.remove();
  });

  test("Escape restores rich markup when blur does not report back", async () => {
    const creator = new CreatorTester();
    creator.JSON = { elements: [{ type: "html", name: "q", html: "<p>Hello</p>" }] };
    const question = creator.survey.getQuestionByName("q");
    const model = createStringEditorViewModel(question.locHtml, creator);
    model.setLocString(question.locHtml);
    const element = document.createElement("div");
    element.innerHTML = "<p>Hello</p>";
    document.body.appendChild(element);
    model.onFocus({ target: element });
    element.innerHTML = "<p>Changed</p>";
    model.blurEditor = () => { };
    model.onKeyDown(keyEvent(27, { target: element }));

    expect(question.html).toBe("<p>Hello</p>");
    expect(element.querySelector("p")?.textContent).toBe("Hello");
    await new Promise((resolve) => setTimeout(resolve, 0));
    element.innerHTML = "<p>Saved</p>";
    model.onBlur({ target: element, relatedTarget: null });
    expect(question.html).toContain("Saved");
    expect(question.html).not.toContain("Hello");
    element.remove();
  });

  test("an html string with markup the rich editor drops is edited as plain source, and leaving it keeps the markup", () => {
    const tableHtml = "<h2 style=\"color:red\">Hi</h2><img src=\"a.png\"><table><tbody><tr><td>1</td></tr></tbody></table>";
    const creator = new CreatorTester();
    creator.JSON = {
      completedHtml: "<p class=\"done\">Done</p>",
      elements: [
        { type: "html", name: "rich", html: tableHtml },
        { type: "html", name: "simple", html: "<p><strong>Hi</strong></p>" }
      ]
    };
    const rich = <QuestionHtmlModel>creator.survey.getQuestionByName("rich");
    const simple = <QuestionHtmlModel>creator.survey.getQuestionByName("simple");

    const editor = createStringEditorViewModel(rich.locHtml, creator);
    expect(editor).not.toBeInstanceOf(RichStringEditorViewModel);
    expect(editor.richTextMode).toBe("none");
    editor.setLocString(rich.locHtml);
    // The plain editor shows the source as text, so leaving it reads the source back.
    editor.onBlur({ target: { innerHTML: "", innerText: tableHtml, textContent: tableHtml } });
    expect(rich.html).toBe(tableHtml);

    expect(createStringEditorViewModel(creator.survey.locCompletedHtml, creator).richTextMode).toBe("none");
    expect(createStringEditorViewModel(simple.locHtml, creator).richTextMode).toBe("block");
  });

  test("markup the rich editor drops in any locale keeps the string plain", () => {
    const creator = new CreatorTester();
    creator.JSON = {
      elements: [{ type: "html", name: "q", html: { default: "<p>Hi</p>", de: "<p>Hallo</p><table><tbody><tr><td>1</td></tr></tbody></table>" } }]
    };
    const question = <QuestionHtmlModel>creator.survey.getQuestionByName("q");
    expect(createStringEditorViewModel(question.locHtml, creator).richTextMode).toBe("none");
  });

  test("a rich string editor turns plain when its string gets markup the rich editor drops", () => {
    const creator = new CreatorTester();
    creator.JSON = { elements: [{ type: "html", name: "q", html: "<p>Hi</p>" }] };
    const question = <QuestionHtmlModel>creator.survey.getQuestionByName("q");
    const editor = createStringEditorViewModel(question.locHtml, creator);
    editor.setLocString(question.locHtml);
    expect(editor.richTextMode).toBe("block");

    question.html = "<p>Hi</p><img src=\"a.png\">";
    expect(editor.richTextMode).toBe("none");
    editor.onBlur({ target: { innerHTML: "", innerText: question.html, textContent: question.html } });
    expect(question.html).toBe("<p>Hi</p><img src=\"a.png\">");

    question.html = "<p>Hi</p>";
    expect(editor.richTextMode).toBe("block");
    editor.detachFromUI();
  });

  test("property grid edits html of an html question as source, whatever markup it has", () => {
    const creator = new CreatorTester();
    creator.JSON = {
      elements: [
        { type: "html", name: "rich", html: "<table><tbody><tr><td>1</td></tr></tbody></table>" },
        { type: "html", name: "simple", html: "<p><em>Hi</em></p>" }
      ]
    };
    const htmlProperty = Serializer.findProperty("html", "html");
    const rich = PropertyGridEditorCollection.getJSON(creator.survey.getQuestionByName("rich"), htmlProperty, creator);
    expect(rich.type).toBe("comment");
    const simple = PropertyGridEditorCollection.getJSON(creator.survey.getQuestionByName("simple"), htmlProperty, creator);
    expect(simple.type).toBe("comment");
  });

  test("an html question has the same wrapper whatever its markup is: the wrapper switches to the rendered html", () => {
    const creator = new CreatorTester();
    creator.JSON = {
      elements: [
        { type: "html", name: "rich", html: "<div style=\"padding:4px\">Hi</div>" },
        { type: "html", name: "simple", html: "<p>Hi</p>" },
        { type: "html", name: "empty" }
      ]
    };
    const wrapper = (name: string): string => creator.survey.getElementWrapperComponentName(creator.survey.getQuestionByName(name));
    const names = ["rich", "simple", "empty"];
    names.forEach(name => expect(wrapper(name)).toBe("svc-html-question"));
    creator.enableRichTextEdit = false;
    names.forEach(name => expect(wrapper(name)).toBe("svc-question"));
  });

  test("a choice edited as its value stays plain text with inplaceEditChoiceValues", () => {
    withExampleTypes(() => {
      const creator = new CreatorTester({ inplaceEditChoiceValues: true });
      creator.trimValues = true;
      creator.JSON = { elements: [{ type: "radiogroup", name: "colors", choices: ["red"] }] };
      const choice = creator.survey.getQuestionByName("colors").choices[0];
      const editor = createStringEditorViewModel(choice.locText, creator);
      editor.setLocString(choice.locText);
      expect(editor.richTextMode).toBe("none");

      editor.onBlur({ target: { innerHTML: "Item 1&nbsp;", innerText: "Item 1 ", textContent: "Item 1 " } });
      expect(choice.value).toBe("Item 1");
      expect(choice.text).toBe("Item 1");
      editor.detachFromUI();
    });
  });

  test("a rich new item row adds a choice only when edited and restores its markup", () => {
    withExampleTypes(() => {
      const creator = new CreatorTester();
      creator.JSON = { elements: [{ type: "checkbox", name: "q1", choices: ["Item 1"] }] };
      const question = creator.survey.getQuestionByName("q1");
      question.visibleChoices;
      const newItem = question.newItem;
      // Markdown is shown as markup and stored as its source, so the two differ even when nothing is typed
      creator.survey.onTextMarkdown.add((_sender, options) => { options.html = options.text.replace(/\*\*(.*)\*\*/, "<strong>$1</strong>"); });
      creator.onHtmlToMarkdown.add((_sender, options) => { options.text = options.html.replace(/<strong>(.*)<\/strong>/, "**$1**"); });
      newItem.text = "Item **2**";
      const editor = createStringEditorViewModel(newItem.locText, creator);
      editor.setLocString(newItem.locText);
      expect(editor.richTextMode).toBe("inline");
      const element = document.createElement("div");
      element.innerHTML = newItem.locText.renderedHtml;
      document.body.appendChild(element);
      try {
        editor.onFocus({ target: element });
        editor.onBlur({ target: element, relatedTarget: null });
        expect(question.choices.length, "untouched markup is not a choice").toBe(1);
        expect(element.innerHTML).toBe(newItem.locText.renderedHtml);

        editor.onFocus({ target: element });
        element.innerHTML = "<strong>Apple</strong>";
        editor.onBlur({ target: element, relatedTarget: null });
        expect(question.choices.length).toBe(2);
        expect(question.choices[1].text).toBe("**Apple**");
        expect(element.innerHTML).toBe(newItem.locText.renderedHtml);
      } finally {
        element.remove();
        editor.dispose();
      }
    });
  });

  test("the character counter of a rich string counts the visible text, not the markup", () => {
    Serializer.addProperty("survey", { name: "promo:html", maxLength: 20 });
    try {
      const creator = new CreatorTester();
      const loc = new LocalizableString(creator.survey, false, "promo");
      const editor = createStringEditorViewModel(loc, creator);
      expect(editor.richTextMode).toBe("block");
      editor.onInput({ target: { innerHTML: "<p><strong>ab</strong></p>", innerText: "ab", textContent: "ab" } });
      expect(editor.characterCounter.remainingCharacterCounter).toBe("2/20");
      editor.detachFromUI();
    } finally {
      Serializer.removeProperty("survey", "promo");
    }
  });
});

function cellsFor(translation: Translation, ownerType: string, propertyName: string): QuestionCommentModel[] {
  const found: QuestionCommentModel[] = [];
  translation.stringsSurvey.getAllQuestions().forEach(question => {
    if (!(question instanceof QuestionMatrixDropdownModel)) return;
    const item = TranslationTable.getRowItem(question);
    const type = item && item.context && item.context.getType && item.context.getType();
    const locName = item && item.locString && item.locString.name;
    if (type !== ownerType || locName !== propertyName) return;
    question.visibleRows.forEach(visible => {
      visible.cells.forEach(cell => {
        if (cell.question instanceof QuestionCommentModel) found.push(cell.question);
      });
    });
  });
  return found;
}

function parseCsv(csv: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let value = "";
  let quoted = false;
  const text = csv.replace(/^\uFEFF/, "");
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (quoted) {
      if (char === "\"" && text[i + 1] === "\"") {
        value += "\"";
        i++;
      } else if (char === "\"") {
        quoted = false;
      } else {
        value += char;
      }
    } else if (char === "\"") {
      quoted = true;
    } else if (char === ",") {
      row.push(value);
      value = "";
    } else if (char === "\n") {
      row.push(value);
      rows.push(row);
      row = [];
      value = "";
    } else if (char !== "\r") {
      value += char;
    }
  }
  if (value.length > 0 || row.length > 0) {
    row.push(value);
    rows.push(row);
  }
  return rows;
}
