import { MatrixDropdownColumn, PanelModel, Question, QuestionMatrixDropdownModel, SurveyModel } from "survey-core";
import { TranslationBase, TranslationItem } from "../../src/components/tabs/translation";
import {
  TranslationTable, translationSingleGroupCss, translationTableGroupPanelNamePrefix, translationTableQuestionColumnName,
  translationTableStringColumnName
} from "../../src/components/tabs/translation-table";
import { editorLocalization } from "../../src/editorLocalization";

// Lookups of the strings table (TranslationTable), shared by the tests of both modes and of the
// dialogs: a string is a one-row matrix, found by its localizable string, by the name of the object
// that owns it or by its matrix name, and a cell is read by its column name, never by its position. A
// page group is a panel of the table survey. Import them through translation-test-kit.ts.

function getSurvey(owner: TranslationBase | SurveyModel): SurveyModel {
  return !owner || owner instanceof SurveyModel ? <SurveyModel>owner : owner.stringsSurvey;
}
export function getRowItem(matrix: QuestionMatrixDropdownModel): TranslationItem {
  return TranslationTable.getRowItem(matrix);
}
// The string matrices, in the table order (none without a table survey: a closed dialog).
export function getStringMatrices(owner: TranslationBase | SurveyModel): Array<QuestionMatrixDropdownModel> {
  const survey = getSurvey(owner);
  return !!survey ? <Array<QuestionMatrixDropdownModel>>survey.getAllQuestions().filter((q: any) => !!getRowItem(q)) : [];
}
export function findStringMatrix(owner: TranslationBase | SurveyModel, locStr: any): QuestionMatrixDropdownModel {
  return getStringMatrices(owner).filter(matrix => getRowItem(matrix).locString === locStr)[0];
}
// "<element name>.<property name>" of a string: "q1.title", ".title" for the survey's own strings.
export function getItemKey(matrix: QuestionMatrixDropdownModel): string {
  const item = getRowItem(matrix);
  const contextName = !!item.context && item.context.name !== undefined ? item.context.name : "";
  return contextName + "." + item.name;
}
export function getItemKeys(owner: TranslationBase | SurveyModel): Array<string> {
  return getStringMatrices(owner).map(getItemKey);
}
// By the name of the object that owns the string (a question, a page) and the item name ("title").
export function findStringMatrixByContext(owner: TranslationBase | SurveyModel, contextName: string, itemName: string): QuestionMatrixDropdownModel {
  return getStringMatrices(owner).filter(matrix => {
    const item = getRowItem(matrix);
    return item.name === itemName && !!item.context && item.context.name === contextName;
  })[0];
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
// The Source cell, and the Target cell of a table with one target language (the side-by-side grid
// and dialogs, the machine-translation dialog). A table with several targets: use getLocaleCell.
export function getSourceCell(matrix: QuestionMatrixDropdownModel): any {
  const column = getLocaleColumns(matrix).filter(isSourceColumn)[0];
  return !!column ? getLocaleCell(matrix, column.name) : undefined;
}
export function getTargetCell(matrix: QuestionMatrixDropdownModel): any {
  const columns = getLocaleColumns(matrix).filter(column => !isSourceColumn(column));
  if (columns.length > 1) throw new Error("getTargetCell: " + columns.length + " Target columns, use getLocaleCell");
  return columns.length === 1 ? getLocaleCell(matrix, columns[0].name) : undefined;
}
// The classes of the rendered cells of the string row, by column name (see getLocaleCell).
export function getCellClasses(matrix: QuestionMatrixDropdownModel): { [columnName: string]: string } {
  const row = matrix.renderedTable.rows.filter((r: any) => !r.isErrorsRow && r.cells.some((cell: any) => !!cell.cell))[0];
  const res: { [columnName: string]: string } = {};
  row.cells.forEach((cell: any) => { if (!!cell.cell) res[cell.cell.column.name] = cell.className; });
  return res;
}
export function getCellClass(matrix: QuestionMatrixDropdownModel, columnName: string): string {
  return getCellClasses(matrix)[columnName];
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
// The only group of a table has no header (Figma 6959:15258): its panel has the single-group class.
export function isSingleGroupPanel(owner: TranslationBase | SurveyModel, pageName: string): boolean {
  return getGroupPanel(owner, pageName).getContainerCss().indexOf(translationSingleGroupCss) > -1;
}
// The "{translated}/{total}" of a group: its panel description.
export function getGroupCountText(owner: TranslationBase | SurveyModel, pageName: string): string {
  const panel = getGroupPanel(owner, pageName);
  return !!panel ? panel.description : "";
}
