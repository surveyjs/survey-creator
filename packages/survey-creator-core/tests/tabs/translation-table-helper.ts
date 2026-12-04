import { MatrixDropdownColumn, PanelModel, Question, QuestionMatrixDropdownModel, SurveyModel } from "survey-core";
import { TranslationBase, TranslationItem } from "../../src/components/tabs/translation";
import {
  TranslationTable, translationTableGroupPanelNamePrefix, translationTableQuestionColumnName, translationTableStringColumnName
} from "../../src/components/tabs/translation-table";
import { editorLocalization } from "../../src/editorLocalization";

// Lookups of the strings table (TranslationTable), shared by the tests of both modes and of the
// dialogs: a string is a one-row matrix, found by its localizable string (or its matrix name), and a
// cell is read by its locale column, whatever the html columns before it (Question, String). A page
// group is a panel of the table survey.

function getSurvey(owner: TranslationBase | SurveyModel): SurveyModel {
  return owner instanceof SurveyModel ? owner : owner.stringsSurvey;
}
export function getRowItem(matrix: QuestionMatrixDropdownModel): TranslationItem {
  return TranslationTable.getRowItem(matrix);
}
// The string matrices, in the table order.
export function getStringMatrices(owner: TranslationBase | SurveyModel): Array<QuestionMatrixDropdownModel> {
  return <Array<QuestionMatrixDropdownModel>>getSurvey(owner).getAllQuestions().filter((q: any) => !!getRowItem(q));
}
export function findStringMatrix(owner: TranslationBase | SurveyModel, locStr: any): QuestionMatrixDropdownModel {
  return getStringMatrices(owner).filter(matrix => getRowItem(matrix).locString === locStr)[0];
}
// By the matrix name: the full name of the string's group in the translation tree plus its index.
export function getStringMatrix(owner: TranslationBase | SurveyModel, name: string): QuestionMatrixDropdownModel {
  return <QuestionMatrixDropdownModel>getSurvey(owner).getQuestionByName(name);
}
export function getStringMatrixNames(owner: TranslationBase | SurveyModel): Array<string> {
  return getStringMatrices(owner).map(matrix => matrix.name);
}
export function isLocaleColumn(column: MatrixDropdownColumn): boolean {
  return column.name !== translationTableQuestionColumnName && column.name !== translationTableStringColumnName;
}
// The column's role, as its header title shows it ("Source: English", "Target: Deutsch").
export function isSourceColumn(column: MatrixDropdownColumn): boolean {
  return column.title.indexOf(editorLocalization.getString("ed.translationSource")) === 0;
}
export function getLocaleColumns(matrix: QuestionMatrixDropdownModel): Array<MatrixDropdownColumn> {
  return matrix.columns.filter(isLocaleColumn);
}
export function getLocaleColumnNames(matrix: QuestionMatrixDropdownModel): Array<string> {
  return getLocaleColumns(matrix).map(column => column.name);
}
export function getLocaleColumnTitles(matrix: QuestionMatrixDropdownModel): Array<string> {
  return getLocaleColumns(matrix).map(column => column.title);
}
// The cell question of a column: a locale column ("default" for the default locale), or Question / String.
export function getLocaleCell(matrix: QuestionMatrixDropdownModel, columnName: string): any {
  const cell = matrix.visibleRows[0].cells.filter(c => c.column.name === columnName)[0];
  return !!cell ? <Question>cell.question : undefined;
}
export function getLocaleCells(matrix: QuestionMatrixDropdownModel): Array<any> {
  return matrix.visibleRows[0].cells.filter(c => isLocaleColumn(<MatrixDropdownColumn>c.column)).map(c => c.question);
}
// The html of the Question cell (the element name, in the element's first row) and of the String cell.
export function getQuestionCellHtml(matrix: QuestionMatrixDropdownModel): string {
  return getLocaleCell(matrix, translationTableQuestionColumnName).html;
}
export function getStringCellHtml(matrix: QuestionMatrixDropdownModel): string {
  return getLocaleCell(matrix, translationTableStringColumnName).html;
}
// The page groups of the table: a collapsible panel per page, named after it ("" for a survey without
// pages), in the table order.
function getGroupPanels(owner: TranslationBase | SurveyModel): Array<PanelModel> {
  return <Array<PanelModel>>getSurvey(owner).pages[0].elements
    .filter(el => el.isPanel && el.name.indexOf(translationTableGroupPanelNamePrefix) === 0);
}
export function getGroupPanel(owner: TranslationBase | SurveyModel, pageName: string): PanelModel {
  return getGroupPanels(owner).filter(panel => panel.name === translationTableGroupPanelNamePrefix + pageName)[0];
}
export function getGroupNames(owner: TranslationBase | SurveyModel): Array<string> {
  return getGroupPanels(owner).map(panel => panel.name.substring(translationTableGroupPanelNamePrefix.length));
}
// A group is shown expanded, or with no header at all (the only group, state "default").
export function isGroupExpanded(owner: TranslationBase | SurveyModel, pageName: string): boolean {
  const panel = getGroupPanel(owner, pageName);
  return !!panel && panel.state !== "collapsed";
}
// The "{translated}/{total}" of a group: its panel description.
export function getGroupCountText(owner: TranslationBase | SurveyModel, pageName: string): string {
  const panel = getGroupPanel(owner, pageName);
  return !!panel ? panel.description : "";
}
