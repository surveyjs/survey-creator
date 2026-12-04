import { QuestionCommentModel, QuestionMatrixDropdownModel, SurveyModel } from "survey-core";
import { Translation } from "../../src/components/tabs/translation";
import { TranslationSideBySide } from "../../src/components/tabs/translation-side-by-side";
import { TabTranslationPlugin } from "../../src/components/tabs/translation-plugin";
import { getDefaultLocaleName } from "../../src/survey-helper";
import { translationTableQuestionColumnName, translationTableStringColumnName } from "../../src/components/tabs/translation-table";
import { getLocaleColumnNames, getLocaleColumnTitles, getRowItem, isSourceColumn } from "./translation-table-helper";
import { CreatorTester } from "../creator-tester";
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

function findMatrix(survey: SurveyModel, contextName: string, itemName: string): QuestionMatrixDropdownModel {
  return <QuestionMatrixDropdownModel>survey.getAllQuestions().filter((matrix: any) => {
    const item = getRowItem(matrix);
    return !!item && item.name === itemName && !!item.context && item.context.name === contextName;
  })[0];
}
function getCell(matrix: QuestionMatrixDropdownModel, columnName: string): QuestionCommentModel {
  const index = matrix.columns.map(column => column.name).indexOf(columnName);
  return <QuestionCommentModel>matrix.visibleRows[0].cells[index].question;
}
function createSideBySideGrid(): TranslationSideBySide {
  const creator = new CreatorTester({ showTranslationTab: true, translationMode: "sideBySide", translationSideBySideView: "grid" });
  creator.JSON = JSON.parse(JSON.stringify(json));
  creator.activeTab = "translation";
  return <TranslationSideBySide>(<TabTranslationPlugin>creator.getPlugin("translation")).model;
}

describe("TranslationTable", () => {
  test("a rebuilt strings survey: the previous one no longer writes its edits", () => {
    const survey = new SurveyModel(json);
    const translation = new Translation(survey);
    translation.reset();
    const oldSurvey = translation.stringsSurvey;
    // Found before the rebuild: the table knows the strings of its current survey only.
    const oldMatrix = findMatrix(oldSurvey, "q1", "title");
    translation.reset();
    expect(translation.stringsSurvey).not.toBe(oldSurvey);
    const locTitle = survey.getQuestionByName("q1").locTitle;
    getCell(oldMatrix, getDefaultLocaleName()).value = "Old survey";
    expect(locTitle.getLocaleText("")).toBe("Question 1");
    getCell(findMatrix(translation.stringsSurvey, "q1", "title"), getDefaultLocaleName()).value = "New survey";
    expect(locTitle.getLocaleText("")).toBe("New survey");
  });
  test("no header survey: the first row of the page group is the header, its columns follow the languages", () => {
    const translation = new Translation(new SurveyModel(json));
    translation.reset();
    expect((<any>translation).stringsHeaderSurvey).toBeUndefined();
    const matrix = findMatrix(translation.stringsSurvey, "q1", "title");
    expect(matrix.showHeader).toBe(true);
    translation.addLocale("fr");
    expect(getLocaleColumnNames(matrix)).toEqual([getDefaultLocaleName(), "de", "fr"]);
  });
  test("the column titles: the pair, the source alone, the target alone", () => {
    const model = createSideBySideGrid();
    expect((<any>model).stringsHeaderSurvey).toBeUndefined();
    model.targetLocale = "de";
    expect(getLocaleColumnTitles(findMatrix(model.stringsSurvey, "q1", "title"))).toEqual(["Source: Default (English)", "Target: Deutsch"]);
    model.targetLocale = "";
    expect(getLocaleColumnTitles(findMatrix(model.stringsSurvey, "q1", "title"))).toEqual(["Source: Default (English)"]);
    model.sourceLocale = "de";
    model.targetLocale = "de";
    expect(getLocaleColumnTitles(findMatrix(model.stringsSurvey, "q1", "title"))).toEqual(["Target: Deutsch"]);
  });
  test("the lookups by a cell and by a string: getCellItem, focusCell", () => {
    const translation = new Translation(new SurveyModel(json));
    translation.reset();
    const matrix = findMatrix(translation.stringsSurvey, "q1", "title");
    const cell = getCell(matrix, "de");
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
    const creator = new CreatorTester({ showTranslationTab: true, translationMode: "sideBySide", translationSideBySideView: "grid" });
    creator.JSON = JSON.parse(JSON.stringify(htmlJSON));
    creator.activeTab = "translation";
    const model = <TranslationSideBySide>(<TabTranslationPlugin>creator.getPlugin("translation")).model;
    model.targetLocale = "de";
    return model;
  }
  function findMatrixByLocString(survey: SurveyModel, locString: any): QuestionMatrixDropdownModel {
    return <QuestionMatrixDropdownModel>survey.getAllQuestions().filter((matrix: any) => {
      const item = getRowItem(matrix);
      return !!item && item.locString === locString;
    })[0];
  }
  function getHtml(matrix: QuestionMatrixDropdownModel, columnName: string): string {
    return (<any>getCell(matrix, columnName)).html;
  }
  function getSourceColumnName(matrix: QuestionMatrixDropdownModel): string {
    return matrix.columns.filter(isSourceColumn)[0].name;
  }
  test("html cells: the grid view escapes the Question and String cells; the editable Source cell keeps the text", () => {
    const model = createHtmlGrid();
    const question = <any>model.survey.getQuestionByName(elementName);
    const titleMatrix = findMatrixByLocString(model.stringsSurvey, question.locTitle);
    expect(getHtml(titleMatrix, translationTableQuestionColumnName)).toBe("&lt;img src=x onerror=alert(1)&gt;");
    const choiceMatrix = findMatrixByLocString(model.stringsSurvey, question.choices[0].locText);
    // The String cell of a choice: the group path, then the choice value.
    expect(getHtml(choiceMatrix, translationTableStringColumnName)).toBe("Choices: " + escapedMarkup);
    // The grid view's Source cell is an editor: its value is the text itself.
    const source = getCell(titleMatrix, getSourceColumnName(titleMatrix));
    expect(source.getType()).toBe("comment");
    expect(source.value).toBe(markup);
  });
  test("html cells: the read-only Source cell of the Untranslated strings dialog escapes the text, a newline becomes <br>", () => {
    const model = createHtmlGrid();
    const question = <any>model.survey.getQuestionByName(elementName);
    model.showUntranslatedStringsDialog();
    const survey = model.untranslatedStringsModel.stringsSurvey;
    const titleMatrix = findMatrixByLocString(survey, question.locTitle);
    expect(getCell(titleMatrix, getSourceColumnName(titleMatrix)).getType()).toBe("html");
    expect(getHtml(titleMatrix, getSourceColumnName(titleMatrix))).toBe(escapedMarkup);
    expect(getHtml(titleMatrix, translationTableQuestionColumnName)).toBe("&lt;img src=x onerror=alert(1)&gt;");
    const descriptionMatrix = findMatrixByLocString(survey, question.locDescription);
    expect(getHtml(descriptionMatrix, getSourceColumnName(descriptionMatrix))).toBe("Line 1<br>Line &lt;2&gt;");
    model.hideUntranslatedStringsDialog();
  });
});
