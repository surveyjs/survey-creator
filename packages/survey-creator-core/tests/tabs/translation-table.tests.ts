import { QuestionMatrixDropdownModel, SurveyModel } from "survey-core";
import { Translation } from "../../src/components/tabs/translation";
import { TranslationSideBySide } from "../../src/components/tabs/translation-side-by-side";
import { getDefaultLocaleName } from "../../src/survey-helper";
import {
  createSideBySideGridCreator, findStringMatrix, findStringMatrixByContext, getLocaleCell, getLocaleColumnNames,
  getLocaleColumnTitles, getQuestionCellHtml, getSideBySideModel, getSourceCell, getStringCellHtml
} from "./translation-test-kit";
import "survey-core/survey.i18n";

// The strings survey builder of both translation modes (TranslationTable). The layouts are tested
// through the models (translation.tests.ts, translation-side-by-side-grid.tests.ts); these tests
// cover what the table does on its own: the survey it replaces, the header row, the column titles
// and the lookups.

const json = {
  pages: [
    {
      name: "page1",
      elements: [{ type: "text", name: "q1", title: { default: "Question 1", de: "Frage 1" } }]
    }
  ]
};

function findTitleMatrix(survey: SurveyModel): QuestionMatrixDropdownModel {
  return findStringMatrixByContext(survey, "q1", "title");
}
function createSideBySideGrid(): TranslationSideBySide {
  return getSideBySideModel(createSideBySideGridCreator(json));
}

describe("TranslationTable", () => {
  test("a rebuilt strings survey: the previous one no longer writes its edits", () => {
    const survey = new SurveyModel(json);
    const translation = new Translation(survey);
    translation.reset();
    const oldSurvey = translation.stringsSurvey;
    // Found before the rebuild: the table knows the strings of its current survey only.
    const oldMatrix = findTitleMatrix(oldSurvey);
    translation.reset();
    expect(translation.stringsSurvey).not.toBe(oldSurvey);
    const locTitle = survey.getQuestionByName("q1").locTitle;
    getLocaleCell(oldMatrix, getDefaultLocaleName()).value = "Old survey";
    expect(locTitle.getLocaleText("")).toBe("Question 1");
    getLocaleCell(findTitleMatrix(translation.stringsSurvey), getDefaultLocaleName()).value = "New survey";
    expect(locTitle.getLocaleText("")).toBe("New survey");
  });
  test("no header survey: the first row of the page group is the header, its columns follow the languages", () => {
    const translation = new Translation(new SurveyModel(json));
    translation.reset();
    const matrix = findTitleMatrix(translation.stringsSurvey);
    expect(matrix.showHeader).toBe(true);
    translation.addLocale("fr");
    expect(getLocaleColumnNames(matrix)).toEqual([getDefaultLocaleName(), "de", "fr"]);
  });
  test("the column titles: the pair, the source alone, the target alone", () => {
    const model = createSideBySideGrid();
    model.targetLocale = "de";
    expect(getLocaleColumnTitles(findTitleMatrix(model.stringsSurvey))).toEqual(["Source: Default (English)", "Target: Deutsch"]);
    model.targetLocale = "";
    expect(getLocaleColumnTitles(findTitleMatrix(model.stringsSurvey))).toEqual(["Source: Default (English)"]);
    model.sourceLocale = "de";
    model.targetLocale = "de";
    expect(getLocaleColumnTitles(findTitleMatrix(model.stringsSurvey))).toEqual(["Target: Deutsch"]);
  });
  test("the lookups by a cell and by a string: getCellItem, focusCell", () => {
    const translation = new Translation(new SurveyModel(json));
    translation.reset();
    const matrix = findTitleMatrix(translation.stringsSurvey);
    const cell = getLocaleCell(matrix, "de");
    const item = translation.stringsTable.getCellItem(cell);
    expect(item.name).toBe("title");
    expect(translation.stringsTable.getCellItem(undefined)).toBeUndefined();
    const focused: Array<string> = [];
    matrix.visibleRows[0].cells.forEach(c => c.question.focus = (): any => focused.push(c.column.name));
    translation.stringsTable.focusCell(item.locString);
    expect(focused).toEqual(["de"]);
  });
});

// The Question cell, the String cell and the read-only Source cell are html questions: the survey
// text they show (titles, choice values, element names) must reach them escaped, never as markup.
describe("TranslationTable: html cells", () => {
  const markup = "<b>Q1</b> & \"x\" 'y'";
  // The cells put the text between tags: the quotes stay as they are.
  const escapedMarkup = "&lt;b&gt;Q1&lt;/b&gt; &amp; \"x\" 'y'";
  const elementName = "<img src=x onerror=alert(1)>";
  const htmlJSON = {
    pages: [
      {
        name: "page1",
        elements: [{
          type: "radiogroup", name: elementName, title: markup, description: "Line 1\nLine <2>",
          choices: [{ value: markup, text: "Item 1" }]
        }]
      }
    ]
  };
  function createHtmlGrid(): TranslationSideBySide {
    const model = getSideBySideModel(createSideBySideGridCreator(htmlJSON));
    model.targetLocale = "de";
    return model;
  }
  test("html cells: the grid view escapes the Question and String cells; the editable Source cell keeps the text", () => {
    const model = createHtmlGrid();
    const question = <any>model.survey.getQuestionByName(elementName);
    const titleMatrix = findStringMatrix(model.stringsSurvey, question.locTitle);
    expect(getQuestionCellHtml(titleMatrix)).toBe("&lt;img src=x onerror=alert(1)&gt;");
    const choiceMatrix = findStringMatrix(model.stringsSurvey, question.choices[0].locText);
    // The String cell of a choice: the group path, then the choice value.
    expect(getStringCellHtml(choiceMatrix)).toBe("Choices: " + escapedMarkup);
    // The grid view's Source cell is an editor: its value is the text itself.
    const source = getSourceCell(titleMatrix);
    expect(source.getType()).toBe("comment");
    expect(source.value).toBe(markup);
  });
  test("html cells: the read-only Source cell of the Untranslated strings dialog escapes the text, a newline becomes <br>", () => {
    const model = createHtmlGrid();
    const question = <any>model.survey.getQuestionByName(elementName);
    model.showUntranslatedStringsDialog();
    const survey = model.untranslatedStringsModel.stringsSurvey;
    const titleMatrix = findStringMatrix(survey, question.locTitle);
    expect(getSourceCell(titleMatrix).getType()).toBe("html");
    expect(getSourceCell(titleMatrix).html).toBe(escapedMarkup);
    expect(getQuestionCellHtml(titleMatrix)).toBe("&lt;img src=x onerror=alert(1)&gt;");
    const descriptionMatrix = findStringMatrix(survey, question.locDescription);
    expect(getSourceCell(descriptionMatrix).html).toBe("Line 1<br>Line &lt;2&gt;");
    model.hideUntranslatedStringsDialog();
  });
});
