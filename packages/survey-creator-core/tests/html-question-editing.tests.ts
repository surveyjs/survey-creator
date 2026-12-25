import { afterEach, describe, expect, test } from "vitest";
import { Base, LocalizableString, QuestionCommentModel, QuestionHtmlModel, Serializer } from "survey-core";
import { QuestionHtmlAdornerViewModel } from "../src/components/question-html";
import { createStringEditorViewModel } from "../src/components/rich-string-editor";
import { CreatorTester } from "./creator-tester";

const linkHtml = "<p>See <a href=\"https://example.com/en\">policy</a></p>";
const tableHtml = "<table><tbody><tr><td>1</td></tr></tbody></table>";

interface IEditedString {
  focus(): void;
  blur(): void;
  escape(): void;
  element: HTMLElement;
}
// The string in an editor over a DOM element, as a renderer shows it.
function withEditor(creator: CreatorTester, locStr: LocalizableString, run: (edited: IEditedString) => void): void {
  const editor = createStringEditorViewModel(locStr, creator);
  const parent = document.createElement("div");
  const element = document.createElement("div");
  element.tabIndex = 0;
  parent.appendChild(element);
  document.body.appendChild(parent);
  const render = () => { element.innerHTML = locStr.renderedHtml; };
  try {
    render();
    editor.setLocString(locStr);
    editor.getEditorElement = () => element;
    element.addEventListener("focus", () => editor.onFocus({ target: element }));
    run({
      element: element,
      focus: () => element.focus(),
      blur: () => {
        element.blur();
        editor.onBlur({ target: element, relatedTarget: null });
      },
      escape: () => {
        editor.blurEditor = () => editor.onBlur({ target: element, relatedTarget: null });
        editor.onKeyDown(<any>{ keyCode: 27, key: "Escape", target: element, preventDefault: () => { }, stopImmediatePropagation: () => { } });
      }
    });
  } finally {
    editor.dispose();
    parent.remove();
  }
}
function createCreator(html: any, locale?: string): CreatorTester {
  const creator = new CreatorTester();
  const json: any = { elements: [{ type: "html", name: "q1", html: html }] };
  if (!!locale) json.locale = locale;
  creator.JSON = json;
  return creator;
}
function getQuestion(creator: CreatorTester): QuestionHtmlModel {
  return <QuestionHtmlModel>creator.survey.getQuestionByName("q1");
}
function getGridEditor(creator: CreatorTester, obj: Base, name: string): QuestionCommentModel {
  creator.selectElement(obj);
  return <QuestionCommentModel>creator.designerPropertyGrid.survey.getQuestionByName(name);
}
function getHtml(creator: CreatorTester): any {
  return creator.JSON.pages[0].elements[0].html;
}

describe("design surface: a rich string that is not edited stays as it is", () => {
  const htmls: Array<any> = [
    "<p>Terms</p>", "<p>Hello <b>bold</b></p>", "<p>One</p>\n<p>Two</p>", "<ul><li>One</li></ul>", linkHtml, "Plain"
  ];
  ["", "de"].forEach(locale => {
    test("focus and blur store nothing, survey locale: '" + locale + "'", () => {
      htmls.forEach(html => {
        const creator = createCreator(html, locale);
        const json = creator.JSON;
        withEditor(creator, getQuestion(creator).locHtml, edited => {
          edited.focus();
          edited.blur();
        });
        expect(creator.JSON).toEqual(json);
        expect(creator.undoRedoManager.canUndo()).toBe(false);
      });
    });
  });
  test("focus and blur store nothing in a rich title", () => {
    const property = Serializer.findProperty("question", "title");
    const type = property.type;
    property.type = "inlinehtml";
    try {
      const creator = new CreatorTester();
      creator.JSON = { elements: [{ type: "text", name: "q1", title: "Your <b>name</b>" }] };
      withEditor(creator, creator.survey.getQuestionByName("q1").locTitle, edited => {
        edited.element.innerHTML = "Your <b>name</b>";
        edited.focus();
        edited.blur();
      });
      expect(creator.survey.getQuestionByName("q1").title).toBe("Your <b>name</b>");
      expect(creator.undoRedoManager.canUndo()).toBe(false);
    } finally {
      property.type = type;
    }
  });
  test("a real edit is stored in the current language, one undo takes it back", () => {
    const creator = createCreator(linkHtml, "de");
    withEditor(creator, getQuestion(creator).locHtml, edited => {
      edited.focus();
      edited.element.innerHTML = "<p>Hallo <b>Welt</b></p>";
      edited.blur();
    });
    expect(getHtml(creator)).toEqual({ default: linkHtml, de: "Hallo <strong>Welt</strong>" });
    creator.undo();
    expect(getHtml(creator)).toBe(linkHtml);
  });
  test("the text is cleared", () => {
    const creator = createCreator("<p>Terms</p>");
    withEditor(creator, getQuestion(creator).locHtml, edited => {
      edited.focus();
      edited.element.innerHTML = "";
      edited.blur();
    });
    expect(getQuestion(creator).html).toBeFalsy();
  });
  test("an edit after a rejected one is compared with the text it started from", () => {
    const creator = createCreator("<p>One</p>");
    creator.onPropertyDisplayCustomError.add((_, options) => {
      if (options.value.indexOf("bad") > -1) options.error = "bad";
    });
    withEditor(creator, getQuestion(creator).locHtml, edited => {
      const edit = (html: string): void => {
        edited.element.innerHTML = html;
        edited.blur();
      };
      edited.focus();
      edit("<p>bad</p>");
      expect(getQuestion(creator).html).toBe("<p>One</p>");
      edit("<p>Two</p>");
      expect(getQuestion(creator).html).toBe("Two");
      // Back to the first text: it is a change of "Two", and Escape restores "Two" as well.
      edited.focus();
      edited.element.innerHTML = "Three";
      edited.escape();
      expect(edited.element.textContent).toBe("Two");
      edited.element.blur();
      edited.focus();
      edit("<p>One</p>");
      expect(getQuestion(creator).html).toBe("One");
    });
  });
});

describe("design surface: the question switches between the editor and the rendered html with its markup", () => {
  function withAdorner(creator: CreatorTester, run: (adorner: QuestionHtmlAdornerViewModel) => void): void {
    const adorner = new QuestionHtmlAdornerViewModel(creator, getQuestion(creator), <any>undefined);
    try {
      run(adorner);
    } finally {
      adorner.dispose();
    }
  }
  test("the source is changed in the property grid, then undo and redo", () => {
    [undefined, "<p>Terms</p>"].forEach(html => {
      const creator = createCreator(html);
      withAdorner(creator, adorner => {
        expect(adorner.isHtmlEditable).toBe(true);
        getGridEditor(creator, getQuestion(creator), "html").value = tableHtml;
        expect(adorner.isHtmlEditable).toBe(false);
        expect(adorner.isEmptyElement).toBe(false);
        creator.undo();
        expect(adorner.isHtmlEditable).toBe(true);
        creator.redo();
        expect(adorner.isHtmlEditable).toBe(false);
        getGridEditor(creator, getQuestion(creator), "html").value = linkHtml;
        expect(adorner.isHtmlEditable).toBe(true);
      });
    });
  });
  test("markup of any language counts", () => {
    const creator = createCreator({ default: "<p>Terms</p>", de: tableHtml });
    withAdorner(creator, adorner => {
      expect(adorner.isHtmlEditable).toBe(false);
      getQuestion(creator).locHtml.setLocaleText("de", "<p>Hallo</p>");
      expect(adorner.isHtmlEditable).toBe(true);
    });
  });
  test("the adorner follows its current question only", () => {
    const creator = new CreatorTester();
    creator.JSON = { elements: [{ type: "html", name: "q1", html: "<p>One</p>" }, { type: "html", name: "q2", html: tableHtml }] };
    const q2 = <QuestionHtmlModel>creator.survey.getQuestionByName("q2");
    const subscriptions = getQuestion(creator).locHtml.onStringChanged.length;
    withAdorner(creator, adorner => {
      adorner.attachToUI(q2);
      expect(adorner.isHtmlEditable).toBe(false);
      expect(getQuestion(creator).locHtml.onStringChanged.length).toBe(subscriptions);
      getQuestion(creator).html = "<p>Two</p>";
      expect(adorner.isHtmlEditable).toBe(false);
      q2.html = "<p>Two</p>";
      expect(adorner.isHtmlEditable).toBe(true);
    });
    expect(q2.locHtml.onStringChanged.length).toBe(subscriptions);
  });
  test("the collapse animation shrinks the element that is shown", () => {
    const creator = createCreator("<p>Terms</p>");
    withAdorner(creator, adorner => {
      const root = document.createElement("div");
      const content = getQuestion(creator).cssClasses.content.split(" ")[0];
      root.innerHTML = "<div class=\"svc-html-question\"></div><div class=\"" + getQuestion(creator).cssClasses.content + "\"></div>";
      adorner.rootElement = root;
      expect(adorner["getAnimatedElement"]().className).toBe("svc-html-question");
      getQuestion(creator).html = tableHtml;
      expect(adorner["getAnimatedElement"]().className).toContain(content);
    });
  });
  test("there is no in-place editor with enableRichTextEdit: false", () => {
    const creator = createCreator("<p>Terms</p>");
    creator.enableRichTextEdit = false;
    withAdorner(creator, adorner => {
      expect(adorner.isHtmlEditable).toBe(false);
      expect(adorner.isEmptyElement).toBe(false);
      getQuestion(creator).html = "";
      expect(adorner.isEmptyElement).toBe(true);
    });
  });
});

describe("property grid: html of an html question is edited as source", () => {
  test("whatever its markup is", () => {
    [undefined, linkHtml, "<p>Terms</p>", tableHtml].forEach(html => {
      const creator = createCreator(html);
      const editor = getGridEditor(creator, getQuestion(creator), "html");
      expect(editor.getType()).toBe("comment");
      expect(editor.value || undefined).toBe(html);
    });
  });
  test("the source is stored as it is typed", () => {
    [linkHtml, tableHtml].forEach(html => {
      const creator = createCreator(undefined);
      getGridEditor(creator, getQuestion(creator), "html").value = html;
      expect(getHtml(creator)).toBe(html);
    });
  });
  test("other html properties keep the rich text editor, and the design surface does as well", () => {
    const creator = createCreator("<p>Terms</p>");
    creator.survey.completedHtml = "<p>Done</p>";
    expect(getGridEditor(creator, creator.survey, "completedHtml").getType()).toBe("richtext");
    expect(createStringEditorViewModel(getQuestion(creator).locHtml, creator).richTextMode).toBe("block");
  });
});

describe("property grid: a string without a translation shows the default language text as a placeholder", () => {
  const descriptionProperty = Serializer.findProperty("question", "description");
  const descriptionType = descriptionProperty.type;
  afterEach(() => { descriptionProperty.type = descriptionType; });

  test("html of an html question: the source", () => {
    const creator = createCreator(linkHtml, "de");
    const editor = getGridEditor(creator, getQuestion(creator), "html");
    expect(editor.value).toBeFalsy();
    expect(editor.renderedPlaceholder).toBe(linkHtml);
    expect(editor.inputActionsContainer.getActionById("reset")).toBeFalsy();

    const translated = createCreator({ default: linkHtml, de: "<p>Hallo</p>" }, "de");
    expect(getGridEditor(translated, getQuestion(translated), "html").value).toBe("<p>Hallo</p>");
  });
  test("a description: plain, and rich without its tags", () => {
    ["text", "html"].forEach(type => {
      if (type === "html") descriptionProperty.type = "html";
      const creator = new CreatorTester();
      creator.JSON = { locale: "de", elements: [{ type: "text", name: "q1", description: type === "html" ? "Your <b>name</b>" : "Your name" }] };
      const editor = getGridEditor(creator, creator.survey.getQuestionByName("q1"), "description");
      expect(editor.getType()).toBe(type === "html" ? "richtext" : "comment");
      expect(editor.renderedPlaceholder).toBe("Your name");
    });
  });
  test("there is none in the default language", () => {
    [undefined, linkHtml].forEach(html => {
      const creator = createCreator(html);
      expect(getGridEditor(creator, getQuestion(creator), "html").renderedPlaceholder).toBeFalsy();
      expect(getGridEditor(creator, getQuestion(creator), "html").inputActionsContainer.getActionById("reset")).toBeFalsy();
    });
  });
  test("a name that stands in for an empty text is not a placeholder", () => {
    ["", "de"].forEach(locale => {
      const creator = new CreatorTester();
      creator.JSON = { locale: locale, pages: [{ name: "page1", elements: [{ type: "text", name: "q1" }] }] };
      expect(getGridEditor(creator, creator.survey.pages[0], "navigationTitle").renderedPlaceholder).toBeFalsy();
    });
  });
  test("title keeps its placeholder", () => {
    const creator = new CreatorTester();
    creator.JSON = { locale: "de", elements: [{ type: "text", name: "q1", title: "Your name" }] };
    const editor = getGridEditor(creator, creator.survey.getQuestionByName("q1"), "title");
    expect(editor.renderedPlaceholder).toBe("Your name");
  });
});
