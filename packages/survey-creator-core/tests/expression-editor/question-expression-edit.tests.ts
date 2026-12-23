import { onTestFinished } from "vitest";
import { PropertyAccessTracker, QuestionTextModel, Serializer, SurveyTriggerRunExpression } from "survey-core";
import { CreatorTester } from "../creator-tester";
import { settings } from "../../src/creator-settings";
import { QuestionExpressionEditModel } from "../../src/custom-questions/question-expression-edit";
import { PropertyGridEditorExpression } from "../../src/property-grid/condition";
import { PropertyGridModelTester } from "../property-grid/property-grid.base";
import { editorLocalization } from "../../src/editorLocalization";
import { createCreator, input } from "./helpers";

import "../../src/property-grid/condition-survey";

const zeroWidthSpace = String.fromCharCode(0x200b);
const json = {
  elements: [
    { type: "radiogroup", name: "fruit", choices: ["apple", "banana"] },
    { type: "text", name: "age", inputType: "number" },
    { type: "text", name: "q1" }
  ]
};
// rendered: what the React renderer does, it creates the engine when it renders the question
function getEditorQuestion(creator: CreatorTester, questionName: string, propertyName: string, rendered: boolean = true): QuestionExpressionEditModel {
  creator.selectQuestionByName(questionName);
  const question = <QuestionExpressionEditModel>creator.propertyGrid.getQuestionByName(propertyName);
  if (rendered) question.ensureEditor();
  return question;
}
function createElement(contentHeight: number): any {
  const element: any = {
    style: { height: "", overflowY: "" },
    scrollTop: 0,
    // at least the client height: the height without the borders (2px)
    get scrollHeight() { return Math.max(contentHeight, (parseFloat(element.style.height) || 0) - 2); }
  };
  return element;
}
const computedStyle = (): any => ({
  lineHeight: "20px", paddingTop: "4px", paddingBottom: "4px", borderTopWidth: "1px", borderBottomWidth: "1px", boxSizing: "border-box"
});

describe("expressionedit question", () => {
  test("expression and condition properties create expressionedit", () => {
    const question = new QuestionTextModel("q1");
    const propertyGrid = new PropertyGridModelTester(question);
    const condition = <QuestionExpressionEditModel>propertyGrid.survey.getQuestionByName("visibleIf");
    const expression = <QuestionExpressionEditModel>propertyGrid.survey.getQuestionByName("defaultValueExpression");
    expect(condition.getType()).toBe("expressionedit");
    expect(expression.getType()).toBe("expressionedit");
    expect(condition instanceof QuestionExpressionEditModel).toBeTruthy();
    expect(condition.rows).toBe(2);
    expect(condition.autoGrow).toBe(true);
    expect(condition.allowResize).toBe(false);
    expect(condition.renderedAutoGrow).toBe(true);
    expect(condition.renderedAllowResize).toBe(false);
    condition.ensureEditor();
    expression.ensureEditor();
    expect(condition.editor.owner.obj).toBe(question);
    expect(condition.editor.owner.propertyName).toBe("visibleIf");
    expect(condition.editor.owner.isCondition).toBe(true);
    expect(expression.editor.owner.isCondition).toBe(false);
  });
  test("the class is registered with comment as its parent", () => {
    expect(Serializer.findClass("expressionedit").parentName).toBe("comment");
    const question = <QuestionExpressionEditModel>Serializer.createClass("expressionedit", { name: "q" });
    expect(question.getType()).toBe("expressionedit");
    expect(question.isDescendantOf("comment")).toBe(true);
    expect(question.autoGrow).toBe(true);
    expect(question.allowResize).toBe(false);
  });
  test("the engine is created by ensureEditor only, and only with an owner", () => {
    const question = new QuestionExpressionEditModel("q");
    expect(question.ensureEditor()).toBeUndefined();
    expect(question.editor).toBeUndefined();
    const creator = createCreator(json, true);
    const pgQuestion = getEditorQuestion(creator, "q1", "visibleIf", false);
    expect(pgQuestion.editor).toBeUndefined();
    expect(pgQuestion.visibleProblems).toEqual([]);
    expect(pgQuestion.getMirrorSegments()).toEqual([]);
    expect(pgQuestion.hasToolbar).toBe(false);
    expect(pgQuestion.editor).toBeUndefined();
    const editor = pgQuestion.ensureEditor();
    expect(editor).toBeTruthy();
    expect(pgQuestion.editor).toBe(editor);
    expect(pgQuestion.ensureEditor()).toBe(editor);
    expect(editor.owner.survey).toBe(creator.survey);
  });
  test("the engine starts with the value, and typing goes to the engine", () => {
    const creator = createCreator(json, true);
    creator.survey.getQuestionByName("q1").visibleIf = "{age} > 1";
    const question = getEditorQuestion(creator, "q1", "visibleIf");
    expect(question.editor.text).toBe("{age} > 1");
    expect(question.editor.isSuggestionsVisible).toBe(false);
    input(question, "{age} > 1 and {");
    expect(question.editor.text).toBe("{age} > 1 and {");
    expect(question.editorText).toBe("{age} > 1 and {");
    expect(question.editor.isSuggestionsVisible).toBe(true);
    expect(question.editor.problems).toHaveLength(0);
  });
  test("the editor's root class marks an open popup: the suggestions or a toolbar picker", () => {
    const creator = createCreator(json, true);
    const question = getEditorQuestion(creator, "q1", "defaultValueExpression");
    const root = question.textAreaModel.getCssClasses().root;
    const closedClass = root + " svc-expression-editor svc-expression-editor--with-toolbar";
    const openClass = closedClass + " svc-expression-editor--popup-open";
    expect(question.editorRootClass).toBe(closedClass);
    input(question, "{");
    expect(question.editor.isSuggestionsVisible).toBe(true);
    expect(question.editorRootClass).toBe(openClass);
    question.editor.suggestionsPopup.hide();
    expect(question.editorRootClass).toBe(closedClass);
    const picker = question.editor.toolbar.actions[0].popupModel;
    picker.show();
    expect(question.editorRootClass).toBe(openClass);
    picker.hide();
    expect(question.editorRootClass).toBe(closedClass);
    question.readOnly = true;
    expect(question.editorRootClass).toBe(question.textAreaModel.getCssClasses().root + " svc-expression-editor");
  });
  test("validation messages are unchanged", () => {
    const creator = createCreator(json, true);
    const question = getEditorQuestion(creator, "q1", "visibleIf");
    const editor = new PropertyGridEditorExpression();
    const q1 = creator.survey.getQuestionByName("q1");
    const prop = Serializer.findProperty("question", "visibleIf");
    question.value = "{unknown} = 1";
    expect(question.errors).toHaveLength(1);
    expect(question.errors[0].text).toBe(editor.validateValue(q1, question, prop, "{unknown} = 1", creator));
    expect(question.errors[0].text).toBe(editorLocalization.getString("ed.expressionUnknownVariable")["format"]("unknown"));
    question.value = "{age} = ";
    expect(question.errors).toHaveLength(1);
    expect(question.errors[0].text).toBe(editorLocalization.getString("ed.expressionSyntaxError"));
    question.value = "{age} = 1";
    expect(question.errors).toHaveLength(0);
  });
  test("the \\n escape round-trip", () => {
    const creator = createCreator(json, true);
    const q1 = creator.survey.getQuestionByName("q1");
    q1.defaultValueExpression = "'a\nb'";
    const question = getEditorQuestion(creator, "q1", "defaultValueExpression");
    expect(question.value).toBe("'a\\nb'");
    expect(question.editor.text).toBe("'a\\nb'");
    question.editor.setCaret(7);
    question.editor.insert(" + 'c\\td'");
    expect(q1.defaultValueExpression).toBe("'a\nb' + 'c\td'");
    expect(question.value).toBe("'a\\nb' + 'c\\td'");
    expect(question.editor.text).toBe("'a\\nb' + 'c\\td'");
  });
  test("an insert writes the value once and makes one undo step, whatever textUpdateMode is", () => {
    const creator = createCreator(json, true);
    const q1 = creator.survey.getQuestionByName("q1");
    const question = getEditorQuestion(creator, "q1", "visibleIf");
    expect(question.textUpdateMode).toBe("onBlur");
    let changes = 0;
    q1.registerFunctionOnPropertyValueChanged("visibleIf", () => changes++, "test");
    input(question, "{age}");
    expect(q1.visibleIf).toBeFalsy();
    question.editor.insert(" > 18");
    expect(changes).toBe(1);
    expect(q1.visibleIf).toBe("{age} > 18");
    expect(question.value).toBe("{age} > 18");
    expect(question.editor.text).toBe("{age} > 18");
    creator.undo();
    expect(q1.visibleIf).toBeFalsy();
    expect(question.value).toBeFalsy();
    expect(question.editor.text).toBe("");
  });
  test("an insert asks the renderer to focus and put the caret where the engine says", () => {
    const creator = createCreator(json, true);
    const question = getEditorQuestion(creator, "q1", "visibleIf");
    const log: Array<any> = [];
    question.onEditorTextUpdated.add((_, options) => log.push(options));
    input(question, "iif");
    question.editor.acceptSuggestion(question.editor.getSuggestions().items.filter(item => item.title === "iif")[0]);
    expect(log).toEqual([{ text: "iif()", selectionStart: 4, selectionEnd: 4, focus: true }]);
  });
  test("an outside value change resets the engine", () => {
    const creator = createCreator(json, true);
    const q1 = creator.survey.getQuestionByName("q1");
    const question = getEditorQuestion(creator, "q1", "visibleIf");
    const log: Array<any> = [];
    question.onEditorTextUpdated.add((_, options) => log.push(options));
    input(question, "{");
    expect(question.editor.isSuggestionsVisible).toBe(true);
    q1.visibleIf = "{fruit} = 'apple'";
    expect(question.value).toBe("{fruit} = 'apple'");
    expect(question.editor.text).toBe("{fruit} = 'apple'");
    expect(question.editor.selectionStart).toBe(17);
    expect(question.editor.isSuggestionsVisible).toBe(false);
    expect(question.editorText).toBe("{fruit} = 'apple'");
    expect(log).toEqual([{ text: "{fruit} = 'apple'", selectionStart: 17, selectionEnd: 17, focus: false }]);
    question.value = "{age} > 1";
    expect(question.editor.text).toBe("{age} > 1");
  });
  test("typing in onTyping mode does not reset the engine", () => {
    const creator = createCreator(json, true);
    const question = getEditorQuestion(creator, "q1", "visibleIf");
    question.textUpdateMode = "onTyping";
    let resets = 0;
    question.onEditorTextUpdated.add(() => resets++);
    input(question, "{ag", 3);
    expect(question.value).toBe("{ag");
    expect(question.editor.isSuggestionsVisible).toBe(true);
    expect(resets).toBe(0);
  });
  test("problems follow the committed value", () => {
    const creator = createCreator(json, true);
    const question = getEditorQuestion(creator, "q1", "visibleIf");
    question.value = "{agee} > 1";
    expect(question.visibleProblems).toHaveLength(1);
    expect(question.visibleProblems[0].start).toBe(0);
    expect(question.visibleProblems[0].end).toBe(6);
    expect(question.visibleProblems[0].fixes.map(f => f.text)).toEqual(["{age} > 1"]);
    // with an error the value follows the typing (onTyping): the ranges move with the text
    expect(question.textUpdateMode).toBe("onTyping");
    input(question, "x{agee} > 1", 1);
    expect(question.visibleProblems.map(p => [p.start, p.end])).toEqual([[1, 7]]);
    // typed but not committed (onBlur): the old ranges no longer fit the text
    question.value = "{age} > 1";
    expect(question.textUpdateMode).toBe("onBlur");
    input(question, "{agee} > 1", 5);
    expect(question.value).toBe("{age} > 1");
    question.editor.validate();
    expect(question.visibleProblems).toHaveLength(0);
    question.applyFix({ title: "", text: "{age} > 1" });
    expect(question.value).toBe("{age} > 1");
    expect(question.visibleProblems).toHaveLength(0);
  });
  test("the active problem: hovered first, then the one at the caret while focused", () => {
    const creator = createCreator(json, true);
    const question = getEditorQuestion(creator, "q1", "visibleIf");
    question.value = "{agee} > 1 or {fruitt} = 1";
    expect(question.visibleProblems).toHaveLength(2);
    question.editor.setCaret(2);
    expect(question.activeProblem).toBeUndefined();
    question.onFocus({});
    expect(question.activeProblem).toBe(question.visibleProblems[0]);
    question.editor.setCaret(9);
    expect(question.activeProblem).toBeUndefined();
    question.hoveredProblemIndex = 1;
    expect(question.activeProblem).toBe(question.visibleProblems[1]);
    question.hoveredProblemIndex = -1;
    question.onBlur({ target: { value: question.value } });
    expect(question.activeProblem).toBeUndefined();
  });
  test("read-only means no toolbar and no suggestions", () => {
    const creator = createCreator(json, true);
    creator.logicAllowTextEditExpressions = false;
    const condition = getEditorQuestion(creator, "q1", "visibleIf");
    expect(condition.isInputReadOnly).toBe(true);
    expect(condition.editor.readOnly).toBe(true);
    expect(condition.editor.toolbar.actions.every(a => !a.visible)).toBe(true);
    input(condition, "{");
    expect(condition.editor.isSuggestionsVisible).toBe(false);
    expect(condition.editor.getSuggestions()).toBeUndefined();
    expect(condition.hasToolbar).toBe(false);
    const expression = <QuestionExpressionEditModel>creator.propertyGrid.getQuestionByName("defaultValueExpression");
    expression.ensureEditor();
    expect(expression.editor.readOnly).toBe(false);
    expect(expression.hasToolbar).toBe(true);
    expect(expression.editor.toolbar.actions.map(a => a.ariaLabel)).toEqual(["Insert question or variable", "Insert function"]);
    expression.readOnly = true;
    expect(expression.editor.readOnly).toBe(true);
    expect(expression.hasToolbar).toBe(false);
    expression.readOnly = false;
    expect(expression.editor.readOnly).toBe(false);
  });
  describe("fitToolbarRow: the toolbar shares the last row of the text or takes a row of its own", () => {
    // A 300px wide box: 4px of the root's padding around the input, 8px of the input's padding around 20px lines.
    // The toolbar is 88px x 44px, at the bottom end of the root.
    const rowHeight = "20px";
    const scrollingRowHeight = "40px";
    function createBox(options: { rows: number, textRow: number, textEnd: number, hasToolbar?: boolean, isRtl?: boolean, isScrolling?: boolean }) {
      const setRect = (el: HTMLElement, left: number, top: number, width: number, height: number) => {
        el.getBoundingClientRect = () => <any>{ left, top, width, height, right: left + width, bottom: top + height };
        Object.defineProperty(el, "offsetWidth", { get: () => width });
        Object.defineProperty(el, "offsetHeight", { get: () => height });
      };
      const root = document.createElement("div");
      root.innerHTML = "<div><div><span></span><span></span></div><textarea></textarea></div>" +
        (options.hasToolbar === false ? "" : "<div class='svc-expression-editor__toolbar'></div>");
      root.style.paddingBottom = "4px";
      const field = <HTMLElement>root.firstElementChild;
      const mirror = <HTMLElement>field.firstElementChild;
      const textarea = <HTMLTextAreaElement>field.lastElementChild;
      textarea.style.cssText = "line-height: 20px; padding: 8px; border-width: 0; direction: " + (options.isRtl ? "rtl" : "ltr");
      const height = options.rows * 20 + 16;
      setRect(textarea, 0, 0, 300, height);
      Object.defineProperty(textarea, "clientHeight", { get: () => height });
      Object.defineProperty(textarea, "scrollHeight", { get: () => options.isScrolling ? height + 40 : height });
      setRect(<HTMLElement>mirror.lastElementChild, options.textEnd, 8 + options.textRow * 20 + 2, 0, 16);
      const toolbar = <HTMLElement>root.querySelector(".svc-expression-editor__toolbar");
      if (!!toolbar) setRect(toolbar, options.isRtl ? 0 : 212, height + 4 - 44, 88, 44);
      document.body.appendChild(root);
      onTestFinished(() => root.remove());
      return { field, mirror, textarea };
    }
    function getToolbarRow(options: { rows: number, textRow: number, textEnd: number, hasToolbar?: boolean, isRtl?: boolean, isScrolling?: boolean }): string {
      const { field, mirror, textarea } = createBox(options);
      new QuestionExpressionEditModel("q").fitToolbarRow(textarea, mirror);
      return field.style.marginBottom;
    }
    test("the last row has room for the buttons: they share it", () => {
      expect(getToolbarRow({ rows: 1, textRow: 0, textEnd: 212 })).toBe("");
      expect(getToolbarRow({ rows: 3, textRow: 2, textEnd: 50 })).toBe("");
    });
    test("the text of the last row reaches the buttons: one row more", () => {
      expect(getToolbarRow({ rows: 1, textRow: 0, textEnd: 213 })).toBe(rowHeight);
      expect(getToolbarRow({ rows: 3, textRow: 2, textEnd: 290 })).toBe(rowHeight);
    });
    test("the text ends above the last row: the buttons are on an empty row", () => {
      expect(getToolbarRow({ rows: 2, textRow: 0, textEnd: 290 })).toBe("");
      expect(getToolbarRow({ rows: 5, textRow: 3, textEnd: 290 })).toBe("");
    });
    test("the text scrolls: any row can be the last one, the buttons are always below the input and its scrollbar", () => {
      expect(getToolbarRow({ rows: 5, textRow: 6, textEnd: 50, isScrolling: true })).toBe(scrollingRowHeight);
      expect(getToolbarRow({ rows: 5, textRow: 6, textEnd: 290, isScrolling: true })).toBe(scrollingRowHeight);
    });
    test("right-to-left: the buttons are on the left", () => {
      expect(getToolbarRow({ rows: 1, textRow: 0, textEnd: 88, isRtl: true })).toBe("");
      expect(getToolbarRow({ rows: 1, textRow: 0, textEnd: 87, isRtl: true })).toBe(rowHeight);
    });
    test("the suggestions open under the caret's line, or under the buttons on the row next to it", () => {
      const getTargetHeight = (rows: number, caretRow: number): string => {
        const { field, mirror } = createBox({ rows: rows, textRow: caretRow, textEnd: 50 });
        mirror.style.lineHeight = "20px";
        const caret = <HTMLElement>mirror.firstElementChild;
        caret.className = "svc-expression-editor__caret";
        caret.getBoundingClientRect = () => <any>{ left: 50, top: 8 + caretRow * 20 + 2, height: 16 };
        mirror.getBoundingClientRect = () => <any>{ left: 0, top: 0 };
        const anchor = document.createElement("div");
        anchor.innerHTML = "<div class='svc-expression-editor__popup-target'></div>";
        field.appendChild(anchor);
        new QuestionExpressionEditModel("q").updateCaretAnchor(mirror, anchor);
        expect(anchor.style.height).toBe("20px");
        return (<HTMLElement>anchor.firstElementChild).style.height;
      };
      // the caret's row has the buttons
      expect(getTargetHeight(1, 0)).toBe("");
      expect(getTargetHeight(2, 1)).toBe("");
      // the next row has them: from the line's top (8px) to the toolbar's bottom (2 * 20 + 16 + 4)
      expect(getTargetHeight(2, 0)).toBe("52px");
      // they are farther: the list stays at the caret
      expect(getTargetHeight(3, 0)).toBe("");
    });
    test("no toolbar: no row for it, and the row it had goes away", () => {
      expect(getToolbarRow({ rows: 1, textRow: 0, textEnd: 290, hasToolbar: false })).toBe("");
      const question = new QuestionExpressionEditModel("q");
      const { field, mirror, textarea } = createBox({ rows: 1, textRow: 0, textEnd: 290 });
      question.fitToolbarRow(textarea, mirror);
      expect(field.style.marginBottom).toBe(rowHeight);
      field.nextElementSibling.remove();
      question.fitToolbarRow(textarea, mirror);
      expect(field.style.marginBottom).toBe("");
      expect(() => question.fitToolbarRow(undefined, undefined)).not.toThrow();
    });
  });
  test("keys go to the engine first", () => {
    const creator = createCreator(json, true);
    const question = getEditorQuestion(creator, "q1", "visibleIf");
    input(question, "{");
    let prevented = 0;
    const event = (key: string): any => ({ key: key, preventDefault: () => prevented++, stopPropagation: () => { } });
    expect(question.onEditorKeyDown(event("ArrowDown"))).toBe(true);
    expect(prevented).toBe(1);
    expect(question.editor.suggestionsList.focusedItem.id).toBe("variable:fruit");
    expect(question.onEditorKeyDown(event("Enter"))).toBe(true);
    expect(prevented).toBe(2);
    expect(question.value).toBe("{fruit}");
    expect(question.onEditorKeyDown(event("a"))).toBe(false);
    expect(prevented).toBe(2);
  });
  test("blur closes the suggestions, focus drops the cached lists", () => {
    const creator = createCreator(json, true);
    const question = getEditorQuestion(creator, "q1", "visibleIf");
    question.onFocus({});
    expect(question.isEditorFocused).toBe(true);
    input(question, "{");
    expect(question.editor.isSuggestionsVisible).toBe(true);
    // the textarea keeps the focus while the list is open
    expect(question.editor.suggestionsPopup.isFocusedContent).toBe(false);
    expect(question.editor.suggestionsPopup.isFocusedContainer).toBe(false);
    question.onBlur({ target: { value: "{" } });
    expect(question.isEditorFocused).toBe(false);
    expect(question.editor.isSuggestionsVisible).toBe(false);
  });
  test("a hide that ends after the list opened again keeps the new list's focused row", () => {
    const creator = createCreator(json, true);
    const question = getEditorQuestion(creator, "q1", "visibleIf");
    input(question, "{age} an");
    expect(question.editor.isSuggestionsVisible).toBe(true);
    input(question, "{age} and ");
    expect(question.editor.isSuggestionsVisible).toBe(false);
    input(question, "{age} and {");
    const list = question.editor.suggestionsList;
    expect(list.focusedItem.id).toBe("variable:age");
    // the end of the first hide's animation
    question.editor.suggestionsPopup.onHiding();
    expect(list.focusedItem.id).toBe("variable:age");
    question.editor.closeSuggestions();
    question.editor.suggestionsPopup.onHiding();
    expect(list.focusedItem).toBeUndefined();
  });
  test("the caret is passed to the engine only when it moves", () => {
    const creator = createCreator(json, true);
    const question = getEditorQuestion(creator, "q1", "visibleIf");
    input(question, "{");
    question.onEditorKeyDown(<any>{ key: "ArrowDown", preventDefault: () => { } });
    expect(question.editor.suggestionsList.focusedItem.id).toBe("variable:fruit");
    // keyup after ArrowDown: the caret did not move, the focused row stays
    question.onEditorCaretChanged(1, 1);
    expect(question.editor.suggestionsList.focusedItem.id).toBe("variable:fruit");
    input(question, "{} > 1", 1);
    question.onEditorCaretChanged(6, 6);
    expect(question.editor.selectionStart).toBe(6);
    expect(question.editor.isSuggestionsVisible).toBe(false);
  });
  test("the expressionEditorMaxRows setting is honored by the model", () => {
    expect(settings.propertyGrid.expressionEditorMaxRows).toBe(5);
    const creator = createCreator(json, true);
    const question = getEditorQuestion(creator, "q1", "visibleIf");
    expect(question.maxRows).toBe(5);
    // 1 line of content: never below rows (2)
    let element = createElement(28);
    question.fitHeight(element, computedStyle);
    expect(element.style.height).toBe("50px");
    expect(element.style.overflowY).toBe("hidden");
    // 5 lines
    element = createElement(108);
    question.fitHeight(element, computedStyle);
    expect(element.style.height).toBe("110px");
    expect(element.style.overflowY).toBe("hidden");
    // 30 lines: stops at 5 and scrolls
    element = createElement(608);
    question.fitHeight(element, computedStyle);
    expect(element.style.height).toBe("110px");
    expect(element.style.overflowY).toBe("auto");
    const old = settings.propertyGrid.expressionEditorMaxRows;
    try {
      settings.propertyGrid.expressionEditorMaxRows = 4;
      expect(question.maxRows).toBe(4);
      element = createElement(608);
      question.fitHeight(element, computedStyle);
      expect(element.style.height).toBe("90px");
      // never below rows
      settings.propertyGrid.expressionEditorMaxRows = 1;
      expect(question.maxRows).toBe(2);
    } finally {
      settings.propertyGrid.expressionEditorMaxRows = old;
    }
    question.autoGrow = false;
    element = createElement(608);
    question.fitHeight(element, computedStyle);
    expect(element.style.height).toBe("");
  });
  test("mirror segments: a renderer that tracks what they read redraws on the text and on the problems found on blur", () => {
    const creator = createCreator(json, true);
    const question = getEditorQuestion(creator, "q1", "visibleIf");
    question.value = "{age} > 1";
    // onBlur: the typed text is not committed, its problems are not found yet
    input(question, "{agee} > 1", 5);
    expect(question.visibleProblems).toHaveLength(0);
    const changed: Array<string> = [];
    const tracker = new PropertyAccessTracker((model, options) => changed.push((model === question ? "question." : "editor.") + options.name));
    tracker.startTracking();
    question.getMirrorSegments();
    tracker.stopTracking();
    tracker.subscribe();
    // the text is committed on blur and its problem is found: the mirror underlines it
    question.value = "{agee} > 1";
    expect(question.visibleProblems).toHaveLength(1);
    expect(changed).toContain("editor.problems");
    // a typed text with the caret where it was
    changed.splice(0, changed.length);
    input(question, "{agee} > 2", 5);
    expect(changed).toContain("question.editorText");
    tracker.unsubscribe();
  });
  test("mirror segments: tokens, problems and the caret marker", () => {
    const creator = createCreator(json, true);
    const question = getEditorQuestion(creator, "q1", "visibleIf");
    question.value = "{agee} > 1";
    question.editor.setCaret(3);
    const segments = question.getMirrorSegments();
    expect(segments.map(s => s.text).join("")).toBe("{agee} > 1" + zeroWidthSpace);
    expect(segments.map(s => [s.text, s.type, s.problemIndex, !!s.isCaret])).toEqual([
      ["{ag", "variable", 0, false],
      ["", undefined, undefined, true],
      ["ee}", "variable", 0, false],
      [" ", "whitespace", undefined, false],
      [">", "operator", undefined, false],
      [" ", "whitespace", undefined, false],
      ["1", "number", undefined, false],
      [zeroWidthSpace, undefined, undefined, false]
    ]);
    expect(segments[0].cssClass).toBe("svc-expression-token svc-expression-token--variable svc-expression-editor__problem");
  });
  test("the signature hint marks the current parameter", () => {
    const creator = createCreator(json, true);
    const question = getEditorQuestion(creator, "q1", "defaultValueExpression");
    input(question, "iif({age} > 1, ");
    expect(question.signatureHint).toBeUndefined();
    question.onFocus({});
    const hint = question.signatureHint;
    expect(hint.parts.map(p => p.text).join("").replace(/\u00A0/g, " ")).toBe(question.editor.getSignatureHelp().signature);
    expect(hint.parts.filter(p => p.isCurrent).map(p => p.text)).toEqual([hint.parts.filter(p => p.isCurrent)[0].text]);
    expect(hint.parts.filter(p => p.isCurrent)[0].text.indexOf(question.editor.getSignatureHelp().parameters[1].name)).toBe(0);
    input(question, "{age} > 1");
    expect(question.signatureHint).toBeUndefined();
  });
  test("a renderer mounted again over the focused input (React StrictMode) keeps the focus state and the signature hint", () => {
    const creator = createCreator(json, true);
    const question = getEditorQuestion(creator, "q1", "defaultValueExpression");
    const textarea = document.createElement("textarea");
    document.body.appendChild(textarea);
    try {
      textarea.focus();
      question.onFocus({ target: textarea });
      input(question, "iif({age} > 1, ");
      expect(question.signatureHint).toBeTruthy();
      // StrictMode unmounts and mounts the component again over the same input: it gets no new focus event
      question.onEditorRemoved();
      expect(question.isEditorFocused).toBe(false);
      expect(question.signatureHint).toBeUndefined();
      question.onEditorMounted(textarea);
      expect(question.isEditorFocused).toBe(true);
      expect(question.signatureHint).toBeTruthy();
      // an input that doesn't have the focus: the state stays
      question.onEditorRemoved();
      textarea.blur();
      question.onEditorMounted(textarea);
      expect(question.isEditorFocused).toBe(false);
      expect(question.signatureHint).toBeUndefined();
      question.onEditorMounted(undefined);
      expect(question.isEditorFocused).toBe(false);
    } finally {
      textarea.remove();
    }
  });
  test("the signature hint wraps only between parameters", () => {
    const creator = createCreator(json, true);
    const question = getEditorQuestion(creator, "q1", "defaultValueExpression");
    input(question, "iif({age} > 1, ");
    question.onFocus({});
    const texts = question.signatureHint.parts.map(p => p.text);
    // the separators are the only places a line can break: a parameter and the return type keep their spaces non-breaking
    texts.forEach(text => {
      if (text !== ", ") expect(text.indexOf(" "), text).toBe(-1);
    });
    expect(texts.filter(text => text === ", ").length).toBe(question.editor.getSignatureHelp().parameterTexts.length - 1);
    expect(texts[texts.length - 1]).toBe(")" + (question.editor.getSignatureHelp().returnType ? ":\u00A0" + question.editor.getSignatureHelp().returnType : ""));
  });
  test("a11y: list and row ids, aria-activedescendant and aria-describedby; the root's aria-expanded is survey-core's", () => {
    const creator = createCreator(json, true);
    creator.JSON = { elements: [{ type: "text", name: "my question" }, { type: "text", name: "other question" }, { type: "text", name: "q1" }] };
    const question = getEditorQuestion(creator, "q1", "visibleIf");
    // the question's root element renders ariaExpanded: the list does not set it (the textarea is a textbox, with no aria-expanded)
    expect(question.ariaExpanded).toBeFalsy();
    expect(question.ariaActiveDescendant).toBeUndefined();
    input(question, "{");
    expect(question.ariaExpanded).toBeFalsy();
    expect(question.suggestionsListId).toBe(question.inputId + "_suggestions");
    expect(question.editor.suggestionsList.elementId).toBe(question.suggestionsListId);
    const ids = question.editor.suggestionsList.actions.map(a => a.elementId);
    expect(ids[0]).toBe(question.suggestionsListId + "_0");
    expect(ids.every(id => id.indexOf(" ") < 0)).toBe(true);
    expect(question.ariaActiveDescendant).toBe(ids[0]);
    question.onEditorKeyDown(<any>{ key: "ArrowDown", preventDefault: () => { } });
    expect(question.ariaActiveDescendant).toBe(ids[1]);
    question.onFocus({});
    input(question, "iif(");
    expect(question.editorAriaDescribedBy.split(" ").indexOf(question.signatureHintId)).toBeGreaterThan(-1);
  });
  test("a11y: aria-controls names the suggestions list only while it is shown", () => {
    const creator = createCreator(json, true);
    creator.JSON = { elements: [{ type: "text", name: "my question" }, { type: "text", name: "q1" }] };
    const question = getEditorQuestion(creator, "q1", "visibleIf");
    question.ensureEditor();
    expect(question.ariaControls).toBeUndefined();
    input(question, "{");
    expect(question.editor.isSuggestionsVisible).toBe(true);
    expect(question.ariaControls).toBe(question.suggestionsListId);
    question.onEditorKeyDown(<any>{ key: "Escape", preventDefault: () => { }, stopPropagation: () => { } });
    expect(question.editor.isSuggestionsVisible).toBe(false);
    expect(question.ariaControls).toBeUndefined();
  });
  test("a trigger's runExpression gets the edited survey", () => {
    const creator = createCreator(json, true);
    creator.JSON = { elements: [{ type: "text", name: "q1" }], triggers: [{ type: "runexpression", expression: "{q1} = 1" }] };
    const trigger = <SurveyTriggerRunExpression>creator.survey.triggers[0];
    const propertyGrid = new PropertyGridModelTester(trigger, creator);
    const question = <QuestionExpressionEditModel>propertyGrid.survey.getQuestionByName("runExpression");
    expect(question.getType()).toBe("expressionedit");
    question.ensureEditor();
    expect(question.editor.owner.survey).toBe(creator.survey);
    expect(question.editor.owner.obj).toBe(trigger);
  });
  test("an expression column of a matrix editor stays a text cell", () => {
    const creator = createCreator(json, true);
    creator.JSON = { elements: [{ type: "text", name: "q1" }], calculatedValues: [{ name: "var1", expression: "{q1} + 1" }] };
    const propertyGrid = new PropertyGridModelTester(creator.survey, creator);
    const matrix: any = propertyGrid.survey.getQuestionByName("calculatedValues");
    expect(matrix).toBeTruthy();
    const column = matrix.getColumnByName("expression");
    expect(column).toBeTruthy();
    expect(column.cellType).toBe("text");
  });
  test("a value the host changes while an insert writes it goes back to the engine", () => {
    const creator = createCreator(json, true);
    creator.onPropertyValueChanging.add((_, options) => {
      if (options.propertyName === "visibleIf" && typeof options.newValue === "string") options.newValue = options.newValue.replace("{agee}", "{age}");
    });
    const question = getEditorQuestion(creator, "q1", "visibleIf");
    const events: Array<any> = [];
    question.onEditorTextUpdated.add((_, options) => events.push(options));
    question.editor.insert("{agee} > 1");
    expect(creator.survey.getQuestionByName("q1").visibleIf).toBe("{age} > 1");
    expect(question.value).toBe("{age} > 1");
    expect(question.editor.text).toBe("{age} > 1");
    expect(question.editorText).toBe("{age} > 1");
    expect(events).toHaveLength(1);
    expect(events[0].text).toBe("{age} > 1");
    expect(events[0].focus).toBe(true);
    expect(question.visibleProblems).toHaveLength(0);
  });
  test("without a rendered engine, typing, the caret and keys do not create it (the Angular and Vue fallbacks)", () => {
    const creator = createCreator(json, true);
    const question = getEditorQuestion(creator, "q1", "visibleIf", false);
    question.onFocus({});
    input(question, "{");
    question.onEditorCaretChanged(1);
    question.onEditorKeyDown({ key: "ArrowDown" });
    // the textarea's blur commits the text (onBlur mode)
    question.textAreaModel.onTextAreaBlur({ target: { value: "{age}" } });
    expect(question["editorValue"]).toBeUndefined();
    expect(question.value).toBe("{age}");
  });
  test("the caret anchor moving repositions the open list, only when it moved", () => {
    const creator = createCreator(json, true);
    const question = getEditorQuestion(creator, "q1", "visibleIf");
    const mirror = document.createElement("div");
    const marker = document.createElement("span");
    marker.className = "svc-expression-editor__caret";
    mirror.appendChild(marker);
    const anchor = document.createElement("div");
    let left = 10;
    marker.getBoundingClientRect = () => <any>{ left: left, right: left, top: 0, bottom: 20, height: 20, width: 0 };
    const recalc = vi.spyOn(question.editor.suggestionsPopup, "recalculatePosition");
    question.updateCaretAnchor(mirror, anchor);
    expect(recalc).not.toHaveBeenCalled();
    input(question, "{");
    expect(question.editor.isSuggestionsVisible).toBe(true);
    question.updateCaretAnchor(mirror, anchor);
    expect(recalc).not.toHaveBeenCalled();
    left = 30;
    question.updateCaretAnchor(mirror, anchor);
    expect(recalc).toHaveBeenCalledTimes(1);
    expect(recalc).toHaveBeenCalledWith(false);
    question.updateCaretAnchor(mirror, anchor);
    expect(recalc).toHaveBeenCalledTimes(1);
    question.editor.closeSuggestions();
    left = 50;
    question.updateCaretAnchor(mirror, anchor);
    expect(recalc).toHaveBeenCalledTimes(1);
  });
  test("the active problem's fixes, none when read-only", () => {
    const creator = createCreator(json, true);
    const question = getEditorQuestion(creator, "q1", "visibleIf");
    question.value = "{agee} > 1";
    expect(question.activeProblemFixes).toEqual([]);
    question.onFocus({});
    question.editor.setCaret(2);
    expect(question.activeProblemFixes.map(fix => fix.text)).toEqual(["{age} > 1"]);
    question.readOnly = true;
    expect(question.activeProblem).toBeTruthy();
    expect(question.activeProblemFixes).toEqual([]);
    question.readOnly = false;
    expect(question.activeProblemFixes.map(fix => fix.text)).toEqual(["{age} > 1"]);
  });
  test("the active problem and the signature hint are reactive, and typing alone doesn't change them", () => {
    const creator = createCreator(json, true);
    creator.survey.getQuestionByName("q1").defaultValueExpression = "{agee} + 1";
    const question = getEditorQuestion(creator, "q1", "defaultValueExpression");
    const changes: Array<string> = [];
    ["activeProblem", "signatureHint"].forEach(name => question.registerFunctionOnPropertyValueChanged(name, () => changes.push(name), "test"));
    question.onFocus({});
    question.onEditorCaretChanged(2);
    expect(changes).toEqual(["activeProblem"]);
    expect(question.activeProblem).toBe(question.visibleProblems[0]);
    changes.length = 0;
    input(question, "{agee} + 1 + 2");
    expect(question.activeProblem).toBeUndefined();
    changes.length = 0;
    input(question, "{agee} + 1 + 23");
    expect(changes).toEqual([]);
    input(question, "{agee} + 1 + iif(");
    expect(changes).toEqual(["signatureHint"]);
    expect(question.signatureHint.parts[0].text).toBe("iif(");
    changes.length = 0;
    input(question, "{agee} + 1 + iif(1");
    expect(changes).toEqual([]);
    // the caret goes to the next parameter
    input(question, "{agee} + 1 + iif(1, 2");
    expect(changes).toEqual(["signatureHint"]);
    expect(question.signatureHint.parts.filter(p => p.isCurrent)[0].text.indexOf("valueIfTrue")).toBe(0);
  });
  test("the active problem follows a read-only change whose problems are the same", () => {
    const creator = createCreator(json, true);
    const question = getEditorQuestion(creator, "q1", "visibleIf");
    question.value = "{age} >";
    question.onFocus({});
    question.onEditorCaretChanged(7);
    expect(question.activeProblemIndex).toBe(0);
    question.readOnly = true;
    expect(question.activeProblemIndex).toBe(0);
    question.readOnly = false;
    expect(question.activeProblemIndex).toBe(0);
    question.forceIsInputReadOnly = true;
    expect(question.activeProblemIndex).toBe(0);
  });
  test("a key typed in onTyping mode changes the active problem once", () => {
    const creator = createCreator(json, true);
    const question = getEditorQuestion(creator, "q1", "defaultValueExpression");
    // the property grid switches to it while the value has errors
    question.textUpdateMode = "onTyping";
    question.onFocus({});
    input(question, "{age} >");
    const changes: Array<string> = [];
    question.registerFunctionOnPropertyValueChanged("activeProblem", () => {
      const p = question.activeProblem;
      changes.push(!!p ? p.start + "-" + p.end : "none");
    }, "test");
    input(question, "{age} > ");
    expect(changes).toEqual(["6-8"]);
    changes.length = 0;
    input(question, "{age} > 1");
    expect(changes).toEqual(["none"]);
  });
  test("the host's read-only rule: logicAllowTextEditExpressions for conditions, creator.readOnly for every property", () => {
    let creator = createCreator(json, true);
    creator.logicAllowTextEditExpressions = false;
    expect(getEditorQuestion(creator, "q1", "visibleIf").editor.readOnly).toBe(true);
    expect(getEditorQuestion(creator, "q1", "defaultValueExpression").editor.readOnly).toBe(false);
    creator = createCreator(json, true);
    creator.readOnly = true;
    expect(getEditorQuestion(creator, "q1", "defaultValueExpression").editor.readOnly).toBe(true);
    expect(getEditorQuestion(creator, "q1", "visibleIf").editor.readOnly).toBe(true);
  });
  test("the focus moving from the input to a problem's fix keeps the problem open", () => {
    const creator = createCreator(json, true);
    const question = getEditorQuestion(creator, "q1", "visibleIf");
    question.value = "{agee} > 1";
    question.onFocus({});
    question.editor.setCaret(2);
    expect(question.activeProblem).toBe(question.visibleProblems[0]);
    const fixButton = { closest: (selector: string) => selector === ".svc-expression-editor__problem-popup" ? {} : null };
    const outside = { closest: () => null };
    question.onBlur({ target: { value: question.value }, relatedTarget: fixButton });
    expect(question.isEditorFocused).toBe(true);
    expect(question.activeProblem).toBe(question.visibleProblems[0]);
    // from one fix to the next
    question.onProblemBlur({ relatedTarget: fixButton });
    expect(question.activeProblem).toBe(question.visibleProblems[0]);
    question.onProblemBlur({ relatedTarget: outside });
    expect(question.isEditorFocused).toBe(false);
    expect(question.activeProblem).toBeUndefined();
    question.onFocus({});
    question.onBlur({ target: { value: question.value }, relatedTarget: outside });
    expect(question.isEditorFocused).toBe(false);
    question.onFocus({});
    question.onBlur({ target: { value: question.value } });
    expect(question.isEditorFocused).toBe(false);
  });
  // a click on a row of a toolbar button's picker, then on Apply
  function applyPickerRow(action: any, id: string): void {
    const picker = action.popupModel.contentComponentData.model;
    picker.list.onItemClick(picker.list.actions.filter(a => a.id === id)[0]);
    picker.apply();
  }
  // what the renderer does on a click on a toolbar button: the list opens and its search box takes the focus
  function openToolbarList(question: QuestionExpressionEditModel, text: string, actionId: string): any {
    question.onFocus({});
    input(question, text);
    const action = question.editor.toolbar.getActionById(actionId);
    action.action(action, true);
    question.textAreaModel.onTextAreaBlur({ target: { value: text }, relatedTarget: {} });
    return action;
  }
  test("a toolbar list takes the focus: the typed text is neither committed nor validated", () => {
    const creator = createCreator(json, true);
    const question = getEditorQuestion(creator, "q1", "visibleIf");
    const action = openToolbarList(question, "1 < ", "expression-insert-variable");
    expect(question.value).toBeUndefined();
    expect(question.errors).toHaveLength(0);
    expect(question.visibleProblems).toHaveLength(0);
    applyPickerRow(action, "variable:age");
    expect(question.editor.text).toBe("1 < {age}");
    expect(question.editorText).toBe("1 < {age}");
    expect(question.value).toBeUndefined();
    expect(question.errors).toHaveLength(0);
  });
  test("the picker's Apply does not commit or validate the text: the input's blur does", () => {
    const creator = createCreator(json, true);
    const question = getEditorQuestion(creator, "q1", "visibleIf");
    const action = openToolbarList(question, "{age} > 1 ", "expression-insert-variable");
    const log: Array<any> = [];
    question.onEditorTextUpdated.add((_, options) => log.push(options));
    applyPickerRow(action, "variable:age");
    action.popupModel.onHiding();
    expect(question.editor.text).toBe("{age} > 1 {age}");
    expect(question.value).toBeUndefined();
    expect(question.errors).toHaveLength(0);
    expect(question.visibleProblems).toHaveLength(0);
    expect(log.map(e => e.focus)).toEqual([true, true]);
    // the renderer focuses the input; the text is committed and validated when it is left
    question.onFocus({});
    expect(question.value).toBeUndefined();
    expect(question.errors).toHaveLength(0);
    question.textAreaModel.onTextAreaBlur({ target: { value: "{age} > 1 {age}" } });
    expect(question.value).toBe("{age} > 1 {age}");
    expect(question.errors).toHaveLength(1);
  });
  test("the picker's Cancel neither commits nor validates the text, and gives the focus back to the input", () => {
    const creator = createCreator(json, true);
    const question = getEditorQuestion(creator, "q1", "visibleIf");
    const action = openToolbarList(question, "{age} > ", "expression-insert-variable");
    const log: Array<any> = [];
    question.onEditorTextUpdated.add((_, options) => log.push(options));
    action.popupModel.contentComponentData.model.cancel();
    expect(action.popupModel.isVisible).toBe(false);
    action.popupModel.onHiding();
    expect(question.value).toBeUndefined();
    expect(question.errors).toHaveLength(0);
    expect(log).toEqual([{ text: "{age} > ", selectionStart: 8, selectionEnd: 8, focus: true }]);
    question.onFocus({});
    question.textAreaModel.onTextAreaBlur({ target: { value: "{age} > " } });
    expect(question.value).toBe("{age} > ");
    expect(question.errors).toHaveLength(1);
  });
  test("a toolbar list hides after a choice: the renderer focuses the input again, with the caret after the insert", () => {
    const creator = createCreator(json, true);
    const question = getEditorQuestion(creator, "q1", "visibleIf");
    const action = openToolbarList(question, "1 < ", "expression-insert-variable");
    const log: Array<any> = [];
    question.onEditorTextUpdated.add((_, options) => log.push(options));
    applyPickerRow(action, "variable:age");
    expect(log).toEqual([{ text: "1 < {age}", selectionStart: 9, selectionEnd: 9, focus: true }]);
    // the popup gives the focus back to the element it took it from (the toolbar button), then reports the hide
    question.textAreaModel.onTextAreaBlur({ target: { value: "1 < {age}" }, relatedTarget: {} });
    action.popupModel.onHiding();
    expect(log).toHaveLength(2);
    expect(log[1]).toEqual({ text: "1 < {age}", selectionStart: 9, selectionEnd: 9, focus: true });
    // the renderer focuses it; a list closed with no choice after it does not take the focus
    question.onFocus({});
    action.action(action, true);
    action.popupModel.hide();
    action.popupModel.onHiding();
    expect(log).toHaveLength(2);
  });
  test("a toolbar list closes with no choice: the focus is back in the input, the text is committed on its blur", () => {
    const creator = createCreator(json, true);
    const question = getEditorQuestion(creator, "q1", "visibleIf");
    const action = openToolbarList(question, "{age} > ", "expression-insert-function");
    // Esc: the popup gives the focus back to the input before it reports the hide
    action.popupModel.hide();
    question.onFocus({});
    action.popupModel.onHiding();
    expect(question.value).toBeUndefined();
    expect(question.errors).toHaveLength(0);
    question.textAreaModel.onTextAreaBlur({ target: { value: "{age} > " } });
    expect(question.value).toBe("{age} > ");
    expect(question.errors).toHaveLength(1);
  });
  test("a toolbar list closes with the focus gone elsewhere: the text is committed and validated", () => {
    const creator = createCreator(json, true);
    const question = getEditorQuestion(creator, "q1", "visibleIf");
    const action = openToolbarList(question, "{age} > ", "expression-insert-variable");
    action.popupModel.hide();
    action.popupModel.onHiding();
    expect(question.value).toBe("{age} > ");
    expect(question.errors).toHaveLength(1);
  });
  test("a toolbar list opened from the keyboard: the input takes the focus back first, so the list returns it there", () => {
    const creator = createCreator(json, true);
    const question = getEditorQuestion(creator, "q1", "visibleIf");
    question.onFocus({});
    input(question, "{age} > ");
    // Tab to the toolbar button, Enter
    question.textAreaModel.onTextAreaBlur({ target: { value: "{age} > " }, relatedTarget: {} });
    const log: Array<any> = [];
    question.onEditorTextUpdated.add((_, options) => log.push(options));
    const action = question.editor.toolbar.getActionById("expression-insert-variable");
    action.action(action, true);
    expect(action.popupModel.isVisible).toBe(true);
    expect(log).toEqual([{ text: "{age} > ", selectionStart: 8, selectionEnd: 8, focus: true }]);
    action.popupModel.hide();
    action.popupModel.onHiding();
    // a click on the button: the input has the focus already
    log.splice(0, log.length);
    question.onFocus({});
    action.action(action, true);
    expect(action.popupModel.isVisible).toBe(true);
    expect(log).toHaveLength(0);
  });
  test("a mousedown on the toolbar keeps the focus in the input, also inside a popup; in its picker it does not", () => {
    const creator = createCreator(json, true);
    const question = getEditorQuestion(creator, "q1", "visibleIf");
    const create = (parent: HTMLElement, tagName: string, className?: string): HTMLElement => {
      const el = document.createElement(tagName);
      if (className) el.className = className;
      parent.appendChild(el);
      return el;
    };
    // the condition popup holds the editor, and the toolbar holds the picker's popup
    const conditionPopup = create(document.body, "div", "sv-popup");
    const toolbar = create(conditionPopup, "div", "svc-expression-editor__toolbar");
    const button = create(toolbar, "button");
    const icon = create(button, "span");
    const search = create(create(toolbar, "div", "sv-popup"), "input");
    const isPrevented = (target: any): boolean => {
      let prevented = false;
      question.onToolbarMouseDown({ target: target, currentTarget: toolbar, preventDefault: () => prevented = true });
      return prevented;
    };
    expect(isPrevented(button)).toBe(true);
    expect(isPrevented(icon)).toBe(true);
    expect(isPrevented(toolbar)).toBe(true);
    expect(isPrevented(search)).toBe(false);
    // the property grid: no popup around the toolbar
    document.body.appendChild(toolbar);
    expect(isPrevented(button)).toBe(true);
    expect(isPrevented(search)).toBe(false);
    expect(isPrevented(undefined)).toBe(true);
    toolbar.remove();
    conditionPopup.remove();
  });
});
