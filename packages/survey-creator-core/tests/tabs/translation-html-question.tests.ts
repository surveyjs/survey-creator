import { LocalizableString, QuestionHtmlModel, QuestionMatrixDropdownModel, SurveyModel } from "survey-core";
import { createStringEditorViewModel } from "../../src/components/rich-string-editor";
import { TranslationHtmlViewModel, translationHtmlComponentName } from "../../src/components/tabs/translation-html";
import { TranslationSideBySide } from "../../src/components/tabs/translation-side-by-side";
import { CreatorTester } from "../creator-tester";
import {
  createSideBySideFormCreator, createSideBySideGridCreator, getSideBySideModel
} from "./translation-test-kit";
import { findStringMatrix } from "./translation-table-helper";
import "survey-core/survey.i18n";

const tableHtml = "<table><tbody><tr><td>Cell</td></tr></tbody></table>";

function createHtmlCreator(html: any, beforeActivate?: (creator: CreatorTester) => void): CreatorTester {
  return createSideBySideFormCreator({ locale: "de", elements: [{ type: "html", name: "q1", html: html }] }, beforeActivate);
}
function getPaneQuestion(survey: SurveyModel): QuestionHtmlModel {
  return <QuestionHtmlModel>survey.getQuestionByName("q1");
}
function getHtmlJSON(creator: CreatorTester): any {
  return creator.JSON.pages[0].elements[0].html;
}
function createViewModel(model: TranslationSideBySide): TranslationHtmlViewModel {
  return new TranslationHtmlViewModel(getPaneQuestion(model.targetSurvey), model);
}
// Focuses the string in an editor over a DOM element, applies the change and leaves it.
function editInPlace(creator: CreatorTester, locStr: LocalizableString, change?: (element: HTMLElement) => void): void {
  const editor = createStringEditorViewModel(locStr, creator);
  const parent = document.createElement("div");
  const element = document.createElement("div");
  parent.appendChild(element);
  document.body.appendChild(parent);
  try {
    element.innerHTML = locStr.renderedHtml;
    editor.getEditorElement = () => element;
    editor.onFocus({ target: element });
    if (!!change) change(element);
    editor.onBlur({ target: element });
  } finally {
    editor.dispose();
    parent.remove();
  }
}

test("html question: the target pane renders it with the translation component, the source pane as it is", () => {
  const model = getSideBySideModel(createHtmlCreator("<p>Terms</p>"));
  const target = getPaneQuestion(model.targetSurvey);
  expect(model.targetSurvey.getQuestionContentWrapperComponentName(target)).toBe(translationHtmlComponentName);
  expect((<any>model.targetSurvey.getElementWrapperComponentData(target)).translation).toBe(model);
  expect(model.sourceSurvey.getQuestionContentWrapperComponentName(getPaneQuestion(model.sourceSurvey))).not.toBe(translationHtmlComponentName);
});
test("html question: the template of a dynamic panel is translated in place as well", () => {
  const creator = createSideBySideFormCreator({
    locale: "de", elements: [{
      type: "paneldynamic", name: "p", panelCount: 1,
      templateElements: [{ type: "html", name: "q1", html: "<p>Terms</p>" }, { type: "text", name: "q2" }]
    }]
  });
  const model = getSideBySideModel(creator);
  const getElements = (survey: SurveyModel): Array<any> => (<any>survey.getQuestionByName("p")).template.elements;
  const inner = <QuestionHtmlModel>getElements(model.targetSurvey)[0];
  expect(model.targetSurvey.getQuestionContentWrapperComponentName(inner)).toBe(translationHtmlComponentName);
  editInPlace(creator, inner.locHtml, el => el.innerHTML = "<p>Bedingungen</p>");
  expect(creator.JSON.pages[0].elements[0].templateElements[0].html).toEqual({ default: "<p>Terms</p>", de: "Bedingungen" });
  const [html, text] = getElements(creator.survey);
  expect(!!model.getElementTranslationState(html)).toBe(!!model.getElementTranslationState(text));
});
test("html question: the view model offers the translate action with the element's state", () => {
  const creator = createHtmlCreator("<p>Terms</p>");
  const model = getSideBySideModel(creator);
  const viewModel = createViewModel(model);
  expect(viewModel.showActions).toBe(true);
  expect(viewModel.actions.actions.map(action => action.id)).toEqual(["svc-translate-question"]);
  expect(model.getElementTranslationState(creator.survey.getQuestionByName("q1"))).toBe("untranslated");
  editInPlace(creator, getPaneQuestion(model.targetSurvey).locHtml, el => el.innerHTML = "<p>Bedingungen</p>");
  expect(model.getElementTranslationState(creator.survey.getQuestionByName("q1"))).toBe("translated");
  viewModel.dispose();
});
test("html question: no translate action while there is no text in any locale", () => {
  const model = getSideBySideModel(createHtmlCreator(undefined));
  const viewModel = createViewModel(model);
  expect(viewModel.showActions).toBe(false);
  expect(viewModel.isEditable).toBe(false);
  getPaneQuestion(model.targetSurvey).locHtml.setJson({ default: "<p>Terms</p>" });
  getPaneQuestion(model.targetSurvey).locHtml.strChanged();
  expect(viewModel.showActions).toBe(true);
  expect(viewModel.isEditable).toBe(true);
  viewModel.dispose();
});
test("html question: only the markup the rich editor keeps is edited in place", () => {
  const isEditable = (html: any, beforeActivate?: (creator: CreatorTester) => void): boolean => {
    const viewModel = createViewModel(getSideBySideModel(createHtmlCreator(html, beforeActivate)));
    const res = viewModel.isEditable;
    expect(viewModel.showActions).toBe(true);
    viewModel.dispose();
    return res;
  };
  expect(isEditable("<p>Terms</p>")).toBe(true);
  expect(isEditable("Terms")).toBe(true);
  expect(isEditable(tableHtml)).toBe(false);
  expect(isEditable("<h1>Terms</h1>")).toBe(false);
  expect(isEditable({ default: "<p>Terms</p>", de: tableHtml })).toBe(false);
  expect(isEditable("<p>Terms</p>", creator => creator.enableRichTextEdit = false)).toBe(false);
  expect(isEditable("<p>Terms</p>", creator => creator.onAllowInplaceEdit.add((_, options) => {
    if (options.propertyName === "html") options.allow = false;
  }))).toBe(false);
});
test("html question: a table written in the dialog makes the pane read-only", () => {
  const creator = createHtmlCreator("<p>Terms</p>");
  const viewModel = createViewModel(getSideBySideModel(creator));
  expect(viewModel.isEditable).toBe(true);
  (<QuestionHtmlModel>creator.survey.getQuestionByName("q1")).locHtml.setLocaleText("de", tableHtml);
  expect(viewModel.isEditable).toBe(false);
  viewModel.dispose();
});
test("html question: read-only html is muted until it is translated", () => {
  const creator = createHtmlCreator(tableHtml);
  const viewModel = createViewModel(getSideBySideModel(creator));
  const locHtml = (<QuestionHtmlModel>creator.survey.getQuestionByName("q1")).locHtml;
  expect(viewModel.isEditable).toBe(false);
  expect(viewModel.contentCss).toBe("st-html-question__content st-html-question__content--read-only st-html-question__content--untranslated");
  locHtml.setLocaleText("de", tableHtml.replace("Cell", "Zelle"));
  expect(viewModel.contentCss).toBe("st-html-question__content st-html-question__content--read-only");
  creator.undo();
  expect(viewModel.contentCss).toContain("st-html-question__content--untranslated");
  viewModel.dispose();
});
test("html question: the content of an editable or an empty question has no read-only look", () => {
  [undefined, "<p>Terms</p>"].forEach(html => {
    const viewModel = createViewModel(getSideBySideModel(createHtmlCreator(html)));
    expect(viewModel.contentCss).toBe("st-html-question__content");
    viewModel.dispose();
  });
});
test("html question: a click on read-only html opens the strings dialog, a link in it is not followed", () => {
  const click = (html: any): { prevented: number, opened: Array<string> } => {
    const model = getSideBySideModel(createHtmlCreator(html));
    const res = { prevented: 0, opened: <Array<string>>[] };
    model.showQuestionStringsDialog = question => { res.opened.push(question.name); };
    const viewModel = createViewModel(model);
    viewModel.onContentClick({ preventDefault: () => { res.prevented++; } });
    viewModel.dispose();
    return res;
  };
  expect(click(tableHtml)).toEqual({ prevented: 1, opened: ["q1"] });
  expect(click({ default: tableHtml, de: tableHtml })).toEqual({ prevented: 1, opened: ["q1"] });
  expect(click("<p>Terms</p>")).toEqual({ prevented: 0, opened: [] });
  expect(click(undefined)).toEqual({ prevented: 0, opened: [] });
});
test("html question: an in-place edit is stored in the target language, undo takes it back", () => {
  const creator = createHtmlCreator("<p>Buy {hours} hours</p>");
  const locHtml = getPaneQuestion(getSideBySideModel(creator).targetSurvey).locHtml;
  editInPlace(creator, locHtml, el => el.innerHTML = "<p>Kaufen Sie {hours} <b>Stunden</b></p>");
  expect(getHtmlJSON(creator)).toEqual({ default: "<p>Buy {hours} hours</p>", de: "Kaufen Sie {hours} <strong>Stunden</strong>" });
  creator.undo();
  expect(getHtmlJSON(creator)).toBe("<p>Buy {hours} hours</p>");
  expect(getPaneQuestion(getSideBySideModel(creator).targetSurvey).locHtml.renderedHtml).toBe("<p>Buy {hours} hours</p>");
});
test("html question: the editable text gets the content class, only in the target pane", () => {
  const creator = createHtmlCreator("<p>Terms</p>");
  const question = getPaneQuestion(getSideBySideModel(creator).targetSurvey);
  const getContentCss = (locStr: LocalizableString): string => {
    const editor = createStringEditorViewModel(locStr, creator);
    const res = editor.contentCss;
    editor.dispose();
    return res;
  };
  expect(question.renderCssRoot).toContain("sd-html");
  expect(getContentCss(question.locHtml)).toBe(question.renderCssRoot);
  expect(getContentCss(question.locTitle)).toBe("");
  expect(getContentCss((<QuestionHtmlModel>creator.survey.getQuestionByName("q1")).locHtml)).toBe("");
});
test("html question: leaving the text unchanged stores nothing", () => {
  [
    "<p>Terms</p>", "<p>Hello <b>bold</b></p>", "<p>One</p>\n<p>Two</p>", "<div>One</div>", "Plain", "<ul><li>One</li></ul>",
    { default: "<p>Terms</p>", de: "<p>Hallo <b>Welt</b></p>" }
  ].forEach(html => {
    const creator = createHtmlCreator(html);
    editInPlace(creator, getPaneQuestion(getSideBySideModel(creator).targetSurvey).locHtml);
    expect(getHtmlJSON(creator)).toEqual(html);
  });
});
test("html question: clearing a translation in place removes it", () => {
  const creator = createHtmlCreator({ default: "<p>Terms</p>", de: "<p>Bedingungen</p>" });
  editInPlace(creator, getPaneQuestion(getSideBySideModel(creator).targetSurvey).locHtml, el => el.innerHTML = "");
  expect(getHtmlJSON(creator)).toBe("<p>Terms</p>");
});
test("strings tables: markup the rich editor drops is edited as source, in the dialog and in the grid", () => {
  const getTypes = (matrix: QuestionMatrixDropdownModel): Array<string> => matrix.visibleRows[0].cells.map(cell => cell.question.getType());
  [{ html: tableHtml, type: "comment" }, { html: "<p>Terms</p>", type: "richtext" }].forEach(item => {
    const creator = createHtmlCreator(item.html);
    const dialog = getSideBySideModel(creator).createElementStringsModel(creator.survey.getQuestionByName("q1"));
    const matrix = <QuestionMatrixDropdownModel>dialog.buildDialogSurvey().getAllQuestions().filter(q => q.isDescendantOf("matrixdropdown"))[0];
    const targetCell = matrix.visibleRows[0].cells[matrix.visibleRows[0].cells.length - 1].question;
    expect(targetCell.getType()).toBe(item.type);
    if (item.type === "comment") {
      expect((<any>targetCell).placeholder).toBe(tableHtml);
      const translated = tableHtml.replace("Cell", "Zelle");
      targetCell.value = translated;
      expect(getHtmlJSON(creator)).toEqual({ default: tableHtml, de: translated });
    }
    dialog.dispose();

    const gridCreator = createSideBySideGridCreator({ locale: "de", elements: [{ type: "html", name: "q1", html: item.html }] });
    const gridMatrix = findStringMatrix(getSideBySideModel(gridCreator), (<QuestionHtmlModel>gridCreator.survey.getQuestionByName("q1")).locHtml);
    expect(getTypes(gridMatrix)).toEqual(["html", "html", item.type, item.type]);
  });
});
