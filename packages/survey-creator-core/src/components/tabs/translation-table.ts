import {
  ItemValue, LocalizableString, MatrixDropdownColumn, PageModel, PanelModel, PanelModelBase, Question,
  QuestionCommentModel, QuestionMatrixDropdownModel, Serializer, SurveyModel, ILocalizableString, Helpers,
  settings as surveySettings
} from "survey-core";
import { editorLocalization } from "../../editorLocalization";
import { setSurveyJSONForPropertyGrid } from "../../property-grid/index";
import { translationCss } from "./translation-theme";
import { escapeHtmlMultiline } from "../../utils/html";
import type { TranslationGroup, TranslationItem } from "./translation-base";
import { isTranslationElement } from "./translation-tree-walk";

// The strings survey of the translation tab, in both modes, and of its dialogs: a one-row matrix per
// string, with the locale columns. The table builds it, fills the values, handles the cell editing
// (placeholders, the write path) and keeps the page groups collapsible. The layouts:
// - "pages" (the tab in both modes, the machine-translation dialog, the "Untranslated strings"
//   dialog): a collapsible group per page, its description is "{translated}/{total}" when the table
//   has a single target language; two html columns go before the locale columns: Element (the
//   element name, in the first row of the element only - a matrix has no rowspan, see
//   onUpdateMatrixCellCss) and String. A table with a single group shows it without its header
//   (see isSingleGroup);
// - "element" (the element strings dialog): the rows of a single element, no groups and no Element
//   column. The rows of nested elements keep their place and the group path in the String column.
// The owner (TranslationBase) keeps the translation tree, the locales and the writes.

export const translationTableElementColumnName = "svc-translation-element";
export const translationTableStringColumnName = "svc-translation-string";
// The class of the table survey's root: the table styles in translation.scss are scoped to it.
export const translationTableRootCss = "st-translation-table";

// The locale columns of the table and their roles, given by the owner (TranslationBase.getTableLocales).
export interface ITranslationTableLocales {
  // The locales of the locale columns, in their order ("" is the default locale).
  columns: Array<string>;
  // The locale the targets are translated from: the Source column when it is shown, and the text an
  // empty Target cell shows, muted - also when its column is not shown.
  source: string;
  // The locales of the Target columns; every other locale column is the Source one. The side-by-side
  // models give one target or none, the multiple-languages tab every shown locale but the default one.
  targets: Array<string>;
}

export interface ITranslationTableOptions {
  // "pages" by default, see the layouts above.
  layout?: "pages" | "element";
  // Only the items it accepts get a row. The rows are taken once, when the table is built for the
  // first time: an item that stops passing the filter after an edit keeps its row, also over a
  // rebuild (a reset) and a refill: an "element" table given a filter would keep its first rows over
  // the Used/All strings switch. The group counts are counted over the rows.
  filter?: (item: TranslationItem) => boolean;
  // The Source column is plain text (an html cell): it is not focusable and Tab skips it.
  sourceReadOnly?: boolean;
}

// What the table needs from the translation model it shows (TranslationBase implements it).
export interface ITranslationTableOwner {
  readonly survey: SurveyModel;
  getTableLocales(): ITranslationTableLocales;
  getLocaleColumnName(locale: string): string;
  // The text of the string in a target locale, the one the group count measures.
  getTargetText(item: TranslationItem, locale: string): string;
  getLocaleName(locale: string): string;
  createTabSurvey(json: any, reason: string, onCreating: (survey: SurveyModel) => void, area?: string): SurveyModel;
  getStringsCellPlaceholder(item: TranslationItem, columnName: string): string;
  getProcessedTranslationItemText(locale: string, locString: ILocalizableString, newText: string, context: any): string;
  // "inline" / "block" when the string's editable cells are rich text, "none" otherwise.
  getRichTextMode(item: TranslationItem): "none" | "inline" | "block";
  setItemLocText(item: TranslationItem, locale: string, text: string): void;
}

interface ITranslationTableRow {
  item: TranslationItem;
  matrixName: string;
  // The String column: the item text prefixed with the path of the groups below its element.
  text?: string;
  elementName?: string;
  elementObj?: any;
  isElementFirst?: boolean;
  isElementLast?: boolean;
  isGroupFirst?: boolean;
  isGroupLast?: boolean;
}
interface ITranslationTableGroup {
  // The page name; "" for the single group of the element layout and of a survey without pages.
  name: string;
  title: string;
  rows: Array<ITranslationTableRow>;
  panel?: PanelModel;
}

// The "translated / total" counts. The design uses two formats on purpose (Figma, Translation page): the
// language list items read "9 / 23", the page group headers and the form view's translate actions "0/3".
export function formatTranslationCount(translated: number, total: number): string {
  return translated + "/" + total;
}
export function formatTranslationLocaleProgress(translated: number, total: number): string {
  return translated + " / " + total;
}
// The name of a page group's panel is the prefix and the page name.
export const translationTableGroupPanelNamePrefix = "svc-translation-group-";
// The class of the only group of a "pages" table: translation.scss hides its header bar.
export const translationSingleGroupCss = "st-translation-group--single";

// A locale column of the string matrices, worked out from the owner's locales once for a group's rows
// (and once for a column update), not for each matrix.
interface ITranslationTableLocaleColumn {
  name: string;
  locale: string;
  isSource: boolean;
  // The header title of the design: "Source: English", "Target: Deutsch".
  title: string;
}

// The table of each table survey, for getRowItem.
const tablesBySurvey = new WeakMap<SurveyModel, TranslationTable>();

export class TranslationTable {
  // The string a string matrix of a table survey shows: for code that has the table survey only
  // (the collaboration plugin, through the survey instance events). The table's current survey only:
  // a rebuild (a reset) detaches the old survey, whose matrices answer undefined then.
  public static getRowItem(matrix: Question): TranslationItem {
    const table = !!matrix ? tablesBySurvey.get(<SurveyModel>matrix.survey) : undefined;
    const row = !!table ? table.getRowByMatrix(matrix) : undefined;
    return !!row ? row.item : undefined;
  }
  private surveyValue: SurveyModel;
  private groups: Array<ITranslationTableGroup> = [];
  private rowsByMatrixName: { [name: string]: ITranslationTableRow } = {};
  // The locale columns of the string matrices by column name (see getLocaleColumns).
  private localeColumnsByName: { [name: string]: ITranslationTableLocaleColumn } = {};
  // The matrices whose cells exist: survey-core creates them when a matrix is rendered, so the
  // matrices of a collapsed page have none until it is expanded (see updateCells).
  private matricesWithCells: Set<string> = new Set<string>();
  // The strings the frozen rows were taken for, by the real localizable string: a reset rebuilds
  // the translation tree, so the items are new objects then.
  private frozenLocStrings: Set<any>;
  private pendingScrollPageName: string;
  private isSingleGroupValue: boolean = false;

  constructor(private owner: ITranslationTableOwner, private options: ITranslationTableOptions = {}) { }

  public get survey(): SurveyModel {
    return this.surveyValue;
  }
  public get layout(): "pages" | "element" {
    return this.options.layout || "pages";
  }
  // Builds the table survey over the tree. afterFill runs once the rows are in, still inside the
  // survey creation (the instance-created event sees the filled table).
  public createSurvey(root: TranslationGroup, afterFill?: (survey: SurveyModel) => void, area?: string,
    reason: string = "translation_strings"): SurveyModel {
    // widthMode is fixed to what "auto" resolves to here (every strings-grid matrix needs a responsive
    // width): with "auto", endLoadingFromJson computes it by reading every element of the grid under a
    // dependency collector, which takes most of the build time on a large survey.
    const json = { autoGrowComment: true, allowResizeComment: false, widthMode: "responsive" };
    setSurveyJSONForPropertyGrid(json, false);
    const survey = this.owner.createTabSurvey(json, reason, (survey: SurveyModel): void => {
      survey.lazyRenderEnabled = true;
      survey.skeletonComponentName = "sd-translation-line-skeleton";
      survey.startLoadingFromJson();
      survey.css = translationCss;
      survey.addNewPage("page");
      this.builtPagePanels = [];
      this.setupSurvey(survey, root);
      if (!!afterFill) afterFill(survey);
      this.expandFirstPageIfNone();
      this.builtPagePanels = undefined;
      survey.data = this.getSurveyData();
      survey.endLoadingFromJson();
    }, area);
    survey.currentPage = survey.pages[0];
    return survey;
  }
  private setupSurvey(survey: SurveyModel, root: TranslationGroup): void {
    this.detachSurvey();
    this.surveyValue = survey;
    tablesBySurvey.set(survey, this);
    survey.css.root += " " + translationTableRootCss + " " + translationTableRootCss + "--" + this.layout;
    survey.onMatrixCellCreating.add(this.onMatrixCellCreating);
    survey.onMatrixCellCreated.add(this.onMatrixCellCreated);
    survey.onMatrixCellValueChanging.add(this.onMatrixCellValueChanging);
    survey.onMatrixCellValueChanged.add(this.onMatrixCellValueChanged);
    survey.onUpdateMatrixCellCss.add(this.onUpdateMatrixCellCss);
    survey.onUpdatePanelCssClasses.add(this.onUpdatePanelCssClasses);
    survey.onUpdateQuestionCssClasses.add(this.onUpdateQuestionCssClasses);
    survey.onAfterRenderSurvey.add(this.onAfterRenderSurvey);
    this.groups = this.createGroups(root);
    this.isSingleGroupValue = this.layout === "pages" && this.groups.length === 1;
    this.groups.forEach(group => this.addGroup(survey.pages[0], group));
    this.freezeRows();
  }
  public dispose(): void {
    this.detachSurvey();
  }
  private detachSurvey(): void {
    const survey = this.surveyValue;
    if (!survey) return;
    this.matricesWithCells.clear();
    survey.onMatrixCellCreating.remove(this.onMatrixCellCreating);
    survey.onMatrixCellCreated.remove(this.onMatrixCellCreated);
    survey.onMatrixCellValueChanging.remove(this.onMatrixCellValueChanging);
    survey.onMatrixCellValueChanged.remove(this.onMatrixCellValueChanged);
    survey.onUpdateMatrixCellCss.remove(this.onUpdateMatrixCellCss);
    survey.onUpdatePanelCssClasses.remove(this.onUpdatePanelCssClasses);
    survey.onUpdateQuestionCssClasses.remove(this.onUpdateQuestionCssClasses);
    survey.onAfterRenderSurvey.remove(this.onAfterRenderSurvey);
    if (tablesBySurvey.get(survey) === this) tablesBySurvey.delete(survey);
    this.pendingScrollPageName = undefined;
    this.surveyValue = undefined;
    this.groups = [];
    this.isSingleGroupValue = false;
    this.rowsByMatrixName = {};
    this.localeColumnsByName = {};
  }

  // --- the matrices ----------------------------------------------------------------------------

  // The one-row matrix of a string, with the locale columns.
  private addStringsMatrix(container: PanelModelBase, row: ITranslationTableRow): QuestionMatrixDropdownModel {
    this.rowsByMatrixName[row.matrixName] = row;
    const matrix = <QuestionMatrixDropdownModel>Serializer.createClass("matrixdropdown");
    matrix.cellType = "comment";
    matrix.titleLocation = "hidden";
    matrix.name = row.matrixName;
    matrix.showHeader = false;
    container.addQuestion(matrix);
    // The row title is hidden, but it is the cells' accessible name: the String column's text, with the
    // group path ("col1: Choices: A"), in the layouts that have one.
    matrix.rows.push(new ItemValue(row.item.name, row.text || row.item.text));
    return matrix;
  }
  // The value of a string matrix: its only row, named after the string.
  private getMatrixData(matrix: QuestionMatrixDropdownModel): any {
    const res = {};
    const item = this.rowsByMatrixName[matrix.name].item;
    const value = item.toJSON();
    if (!Helpers.isValueEmpty(value)) {
      res[item.name] = value;
    }
    return res;
  }
  // The values of the string matrices. The values of the other questions an owner adds to the survey
  // (the filter of the element strings dialog) are kept: the result replaces the whole survey data.
  private getSurveyData(): any {
    const res = {};
    this.surveyValue.getAllQuestions().forEach((question: Question) => {
      if (!!this.rowsByMatrixName[question.name]) {
        res[question.name] = this.getMatrixData(<QuestionMatrixDropdownModel>question);
      } else if (!question.isEmpty()) {
        res[question.getValueName()] = question.value;
      }
    });
    return res;
  }
  // The matrix values follow the real survey's strings (the owner calls it after they changed).
  public updateData(): void {
    const survey = this.surveyValue;
    if (!survey) return;
    survey.data = this.getSurveyData();
    this.updateCells();
  }

  // --- the rows of the "pages" and "element" layouts -------------------------------------------

  private createGroups(root: TranslationGroup): Array<ITranslationTableGroup> {
    if (!root) return [];
    if (this.layout === "element") {
      const rows: Array<ITranslationTableRow> = [];
      this.addElementRows(root, "", rows);
      return [{ name: "", title: "", rows: this.filterRows(rows) }];
    }
    const res: Array<ITranslationTableGroup> = [];
    const rootObj = root.obj;
    if (!!rootObj && rootObj.isPage) {
      const rows: Array<ITranslationTableRow> = [];
      this.addElementRows(root, rootObj.name, rows);
      this.pushGroup(res, rootObj.name, rootObj.title || rootObj.name, rows);
      return res;
    }
    // Rooted on the survey: the survey's own strings (and its non-page groups - completedHtmlOnCondition,
    // triggers, ...) open the first page group, under "survey" in the Element column.
    const surveyRows: Array<ITranslationTableRow> = [];
    const pageGroups: Array<TranslationGroup> = [];
    this.addElementRows(root, root.name, surveyRows, pageGroups);
    const pages: Array<PageModel> = !!rootObj && Array.isArray(rootObj.pages) ? rootObj.pages : [];
    pages.forEach((page, index) => {
      const rows: Array<ITranslationTableRow> = index === 0 ? surveyRows.slice() : [];
      const pageGroup = pageGroups.filter(group => group.obj === page)[0];
      if (!!pageGroup)this.addElementRows(pageGroup, page.name, rows);
      this.pushGroup(res, page.name, page.title || page.name, rows);
    });
    // A survey without pages yet (a title only) still lists its own strings.
    if (pages.length === 0) {
      this.pushGroup(res, "", (!!rootObj && rootObj.title) || editorLocalization.getString("ed.surveyTypeName"), surveyRows);
    }
    return res;
  }
  private pushGroup(groups: Array<ITranslationTableGroup>, name: string, title: string, rows: Array<ITranslationTableRow>): void {
    rows = this.filterRows(rows);
    if (rows.length === 0) return;
    groups.push({ name: name, title: title, rows: rows });
  }
  // The rows of an element: its own strings and those of its non-element groups (choices, columns,
  // validators, ...), then the nested elements, each a section of its own. Pages are collected
  // instead when pageGroups is passed (the survey root).
  private addElementRows(group: TranslationGroup, elementName: string, rows: Array<ITranslationTableRow>,
    pageGroups?: Array<TranslationGroup>): void {
    const nested: Array<TranslationGroup> = [];
    // The "element" layout has no Element column: a nested element is walked in place, its name
    // becomes a part of the path, as for any other group.
    const isElementLayout = this.layout === "element";
    const walk = (current: TranslationGroup, path: string): void => {
      current.items.forEach((child, index) => {
        if (child.isGroup) return;
        const item = <TranslationItem>child;
        rows.push({
          item: item, matrixName: current.fullName + index, text: (!!path ? path + ": " : "") + item.text,
          elementName: elementName, elementObj: group.obj
        });
      });
      current.groups.forEach(child => {
        const obj = child.obj;
        if (!!pageGroups && !!obj && obj.isPage) {
          pageGroups.push(child);
        } else if (isTranslationElement(obj) && !isElementLayout) {
          nested.push(child);
        } else {
          walk(child, (!!path ? path + ": " : "") + child.text);
        }
      });
    };
    walk(group, "");
    nested.forEach(child => this.addElementRows(child, child.obj.name, rows));
  }
  private filterRows(rows: Array<ITranslationTableRow>): Array<ITranslationTableRow> {
    const filter = this.options.filter;
    let res = rows;
    if (!!this.frozenLocStrings) {
      res = rows.filter(row => this.frozenLocStrings.has(row.item.locString));
    } else if (!!filter) {
      res = rows.filter(row => filter(row.item));
    }
    this.markRows(res);
    return res;
  }
  // Freezes the rows of the first build (see the filter option).
  private freezeRows(): void {
    if (!this.options.filter || !!this.frozenLocStrings) return;
    const set = new Set<any>();
    this.groups.forEach(group => group.rows.forEach(row => set.add(row.item.locString)));
    this.frozenLocStrings = set;
  }
  private markRows(rows: Array<ITranslationTableRow>): void {
    rows.forEach((row, index) => {
      const prev = rows[index - 1];
      const next = rows[index + 1];
      row.isElementFirst = !prev || prev.elementObj !== row.elementObj;
      row.isElementLast = !next || next.elementObj !== row.elementObj;
      row.isGroupFirst = !prev;
      row.isGroupLast = !next;
    });
  }

  // --- the groups of the "pages" and "element" layouts -----------------------------------------

  // Builds the rows over another tree in the same survey: a shown dialog keeps rendering the survey it
  // was opened with (the used/all strings switch of the element strings dialog). The "element" layout
  // only: its rows are the only elements it adds, so the questions of the owner stay.
  public refill(root: TranslationGroup): void {
    const survey = this.surveyValue;
    if (!survey || this.layout !== "element") return;
    this.clearGroupRows();
    this.groups = this.createGroups(root);
    this.groups.forEach(group => this.addGroup(survey.pages[0], group));
  }
  private addGroup(page: PageModel, group: ITranslationTableGroup): void {
    if (this.layout === "element") {
      this.addRowMatrices(page, group);
      return;
    }
    const panel = <PanelModel>Serializer.createClass("panel");
    panel.name = translationTableGroupPanelNamePrefix + group.name;
    page.addElement(panel);
    // A text of its own, not processed by the table survey (a page title can hold placeholders).
    panel.locTitle.onGetTextCallback = (): string => group.title;
    panel.title = group.title;
    group.panel = panel;
    this.setupPagePanel(panel, group.name);
    this.addRowMatrices(panel, group);
    this.updateGroupCount(group);
  }
  // The string matrices of the "element" layout's group: the page's other elements are the owner's.
  private clearGroupRows(): void {
    const page = this.surveyValue.pages[0];
    [].concat(page.elements).forEach((el: any) => {
      if (!this.rowsByMatrixName[el.name]) return;
      page.removeElement(el);
      delete this.rowsByMatrixName[el.name];
      this.matricesWithCells.delete(el.name);
      el.dispose();
    });
  }
  private addRowMatrices(container: PanelModelBase, group: ITranslationTableGroup): void {
    const localeColumns = this.getLocaleColumns();
    group.rows.forEach(row => {
      const matrix = this.addStringsMatrix(container, row);
      // The header row of the group is the header of its first row's table.
      matrix.showHeader = !!row.isGroupFirst;
      this.addColumns(matrix, localeColumns);
      // The rows of a refill come after the survey was built: they get their values here.
      if (!this.surveyValue.isLoadingFromJson) matrix.value = this.getMatrixData(matrix);
    });
  }
  // The "pages" table shows exactly one group (Figma 6959:15258): a survey with one page or no pages,
  // the page filter on one page, or one page with strings in the current mode. That group has no
  // header bar and cannot be collapsed. The table is rebuilt on every change that can change the
  // number of groups (a reset), so it is decided once per build.
  public get isSingleGroup(): boolean {
    return this.isSingleGroupValue;
  }
  private getGroupPanel(pageName: string): PanelModel {
    const group = this.groups.filter(gr => gr.name === pageName)[0];
    return !!group ? group.panel : undefined;
  }
  // The locale the counts measure: the single target when the table shows exactly two languages, the
  // source and one target (or the target alone, when it is the source language too). Undefined when
  // there is no target, more than one, or no Source column (the default locale hidden in the
  // multiple-languages tab).
  private getCountLocale(): string {
    const locales = this.owner.getTableLocales();
    if (locales.targets.length !== 1 || locales.columns.indexOf(locales.source) < 0) return undefined;
    return locales.targets[0];
  }
  // The "{translated}/{total}" of a group's rows, rendered as the panel description next to the title.
  private updateGroupCount(group: ITranslationTableGroup, countLocale: string = this.getCountLocale()): void {
    if (!group.panel) return;
    if (countLocale === undefined) {
      group.panel.description = "";
      return;
    }
    const translated = group.rows.filter(row => !!this.owner.getTargetText(row.item, countLocale)).length;
    group.panel.description = formatTranslationCount(translated, group.rows.length);
  }
  public updateCounts(): void {
    const countLocale = this.getCountLocale();
    this.groups.forEach(group => this.updateGroupCount(group, countLocale));
  }
  // Scrolls the group into the view, at once or once the table survey is rendered (it is rebuilt on
  // a reset, so the request usually comes first). survey-core's scrollElementToTop renders the lazy
  // elements on its way.
  public scrollGroupIntoView(pageName: string): void {
    const panel = this.getGroupPanel(pageName);
    if (!panel) return;
    const survey = this.surveyValue;
    if (!!survey && !!survey.rootElement) {
      this.pendingScrollPageName = undefined;
      survey.scrollElementToTop(panel, undefined, undefined, panel.id);
      return;
    }
    this.pendingScrollPageName = pageName;
  }
  // The survey's root element is assigned after this event, so it is passed to the scroll.
  private onAfterRenderSurvey = (_: SurveyModel, options: any): void => {
    const pageName = this.pendingScrollPageName;
    const panel = !!pageName ? this.getGroupPanel(pageName) : undefined;
    this.pendingScrollPageName = undefined;
    const survey = this.surveyValue;
    if (!!panel && !!survey) survey.scrollElementToTop(panel, undefined, undefined, panel.id, false, undefined, options.htmlElement);
  };

  // --- page collapse ---------------------------------------------------------------------------

  // The page groups of the "pages" layout collapse.
  // survey-core does not render the content of a collapsed panel, but its string matrices are built
  // (see TranslationBase.canShowAllPages). The expanded state is kept by page name, so it outlives the
  // table survey (rebuilt on every reset); a new survey drops it (resetPageState). A fresh state
  // expands the first page only.
  private expandedPages: { [pageName: string]: boolean };
  // Whether a page panel was expanded or collapsed since the state was created.
  private isExpandedPagesTouched: boolean = false;
  // The page panels of the survey being built (see expandFirstPageIfNone).
  private builtPagePanels: Array<{ pageName: string, panel: PanelModel }>;
  private getExpandedPages(): { [pageName: string]: boolean } {
    if (!this.expandedPages) {
      this.expandedPages = {};
      const pages = !!this.owner.survey ? this.owner.survey.pages : [];
      if (pages.length > 0)this.expandedPages[pages[0].name] = true;
    }
    return this.expandedPages;
  }
  public isPageExpanded(pageName: string): boolean {
    return !!this.getExpandedPages()[pageName];
  }
  // Expands the page on the next build; with no state yet, it is the only expanded page.
  public markPageExpanded(pageName: string): void {
    if (!this.expandedPages)this.expandedPages = {};
    this.expandedPages[pageName] = true;
  }
  public resetPageState(): void {
    this.expandedPages = undefined;
    this.isExpandedPagesTouched = false;
  }
  private setupPagePanel(panel: PanelModel, pageName: string): void {
    setChevronExpandIcon(panel);
    // The only group is not collapsible ("default": no toggle, the content is rendered), whatever
    // state is stored for its page. The stored state is kept for a later build with more groups.
    if (this.isSingleGroup) {
      panel.state = "default";
    } else {
      panel.state = this.isPageExpanded(pageName) ? "expanded" : "collapsed";
    }
    panel.registerFunctionOnPropertyValueChanged("state", () => {
      if (this.isSingleGroup) return;
      this.getExpandedPages()[pageName] = !panel.isCollapsed;
      this.isExpandedPagesTouched = true;
    });
    if (!!this.builtPagePanels)this.builtPagePanels.push({ pageName: pageName, panel: panel });
  }
  // The state names no page with a panel (a page without strings): the first panel is expanded,
  // until a panel has been expanded or collapsed by hand. survey-core runs no property callbacks
  // while the survey is being built, so the state is written here. The only group ("default", not
  // collapsed) is shown anyway: nothing is written for it, the stored state is kept for a later build
  // with more groups.
  private expandFirstPageIfNone(): void {
    const panels = this.builtPagePanels;
    if (this.isExpandedPagesTouched || !panels || panels.length === 0 || panels.some(info => !info.panel.isCollapsed)) return;
    panels[0].panel.expand();
    this.getExpandedPages()[panels[0].pageName] = true;
  }

  // --- columns and cells -----------------------------------------------------------------------

  // The owner's locale columns with their roles (see ITranslationTableLocales) and titles. They are
  // kept by column name for the cells: the columns of every string matrix follow the last call.
  private getLocaleColumns(): Array<ITranslationTableLocaleColumn> {
    const locales = this.owner.getTableLocales();
    const sourceTitle = editorLocalization.getString("ed.translationSource");
    const targetTitle = editorLocalization.getString("ed.translationTarget");
    const res = locales.columns.map(locale => {
      const isSource = locales.targets.indexOf(locale) < 0;
      const title = (isSource ? sourceTitle : targetTitle) + this.owner.getLocaleName(locale);
      return { name: this.owner.getLocaleColumnName(locale), locale: locale, isSource: isSource, title: title };
    });
    this.localeColumnsByName = {};
    res.forEach(info => this.localeColumnsByName[info.name] = info);
    return res;
  }
  private getLocaleColumn(column: any): ITranslationTableLocaleColumn {
    return !!column ? this.localeColumnsByName[column.name] : undefined;
  }
  // The Element and String columns, then the locale columns. The columns have no width: translation.scss
  // sizes them, also in the mobile view - the data cells by their classes (see onUpdateMatrixCellCss),
  // the header cells by their position.
  private addColumns(matrix: QuestionMatrixDropdownModel, localeColumns: Array<ITranslationTableLocaleColumn>): void {
    if (this.layout === "pages") {
      matrix.columns.push(this.createTextColumn(translationTableElementColumnName, "ed.translationColumnElement"));
    }
    matrix.columns.push(this.createTextColumn(translationTableStringColumnName, "ed.translationColumnString"));
    localeColumns.forEach(info => {
      const column = matrix.addColumn(info.name, info.title);
      if (info.isSource && this.options.sourceReadOnly) column.cellType = "html";
    });
  }
  private createTextColumn(name: string, titleName: string): MatrixDropdownColumn {
    const column = createHtmlColumn(name);
    column.title = editorLocalization.getString(titleName);
    return column;
  }
  // The columns and the counts follow the languages (the owner calls it when they change).
  public updateColumns(): void {
    const localeColumns = this.getLocaleColumns();
    this.forEachMatrix(matrix => {
      matrix.beginUpdate();
      matrix.columns = [];
      this.addColumns(matrix, localeColumns);
      matrix.endUpdate();
    });
    this.updateCounts();
  }
  // The texts the cells show besides the matrix values (the html cells and the placeholders), and
  // the counts: updateData calls it after the values are updated. Cells created later get their
  // texts in onMatrixCellCreated, so the matrices without cells are left alone: reading their rows
  // would create the cells of every collapsed group.
  public updateCells(): void {
    this.forEachMatrix((matrix, row) => {
      if (!this.matricesWithCells.has(matrix.name)) return;
      matrix.visibleRows[0].cells.forEach(cell => {
        const cellQuestion = cell.question;
        if (cellQuestion instanceof QuestionCommentModel) {
          cellQuestion.placeholder = this.owner.getStringsCellPlaceholder(row.item, cell.column.name);
        } else {
          this.updateHtmlCell(cellQuestion, <MatrixDropdownColumn>cell.column, row);
        }
      });
    });
    this.updateCounts();
  }
  private forEachMatrix(fn: (matrix: QuestionMatrixDropdownModel, row: ITranslationTableRow) => void): void {
    const survey = this.surveyValue;
    if (!survey) return;
    survey.getAllQuestions().forEach((question: Question) => {
      const row = this.rowsByMatrixName[question.name];
      if (!!row) fn(<QuestionMatrixDropdownModel>question, row);
    });
  }
  private getRowByMatrix(matrix: any): ITranslationTableRow {
    return !!matrix ? this.rowsByMatrixName[matrix.name] : undefined;
  }
  private updateHtmlCell(cellQuestion: Question, column: MatrixDropdownColumn, row: ITranslationTableRow): void {
    let text: string;
    if (column.name === translationTableElementColumnName) {
      text = row.isElementFirst ? row.elementName : "";
    } else if (column.name === translationTableStringColumnName) {
      text = row.text;
    } else {
      // A read-only Source cell has no placeholder: a string that stores no text of its own (a choice
      // shown by its value, a question by its name) shows the text it is displayed by instead.
      const info = this.getLocaleColumn(column);
      if (!info) return;
      text = row.item.getSourceText(info.locale) || row.item.getTextToTranslateFrom(info.locale);
    }
    (<any>cellQuestion).html = escapeHtmlMultiline(text, false);
  }
  private setupCommentCell(cellQuestion: QuestionCommentModel, item: TranslationItem, columnName: string): void {
    cellQuestion.placeholder = this.owner.getStringsCellPlaceholder(item, columnName);
    cellQuestion.maxLength = item.maxLength;
    const loc = item.locString;
    const isMultiLine = loc.getIsMultiple();
    cellQuestion.acceptCarriageReturn = isMultiLine || (<LocalizableString>loc).allowLineBreaks;
    if (!isMultiLine) {
      cellQuestion.rows = 1;
    }
    const mode = this.owner.getRichTextMode(item);
    if (mode !== "none") {
      cellQuestion.acceptCarriageReturn = mode === "block";
    }
  }
  // Editable locale cells of a rich-text string are rich-text questions. Html cells (Element,
  // String, a read-only Source) stay as they are.
  private onMatrixCellCreating = (_: SurveyModel, options: any): void => {
    if (options.cellType === "html") return;
    const row = this.getRowByMatrix(options.question);
    if (!row) return;
    if (this.owner.getRichTextMode(row.item) !== "none") options.cellType = "richtext";
  };
  private onMatrixCellCreated = (_: SurveyModel, options: any): void => {
    const row = this.getRowByMatrix(options.question);
    if (!row) return;
    this.matricesWithCells.add(options.question.name);
    const cellQuestion = <Question>options.cellQuestion;
    if (cellQuestion instanceof QuestionCommentModel) {
      this.setupCommentCell(cellQuestion, row.item, options.columnName);
      return;
    }
    if (cellQuestion.getType() !== "html") return;
    // The texts are shown as they are: the table survey must not process the "{...}" they can hold.
    (<any>cellQuestion).ignoreHtmlProgressing = true;
    this.updateHtmlCell(cellQuestion, options.column, row);
  };
  private onMatrixCellValueChanging = (_: SurveyModel, options: any): void => {
    const row = this.getRowByMatrix(options.question);
    if (!row) return;
    options.value = this.owner.getProcessedTranslationItemText(options.columnName, row.item.locString, options.value, row.item.context);
  };
  private onMatrixCellValueChanged = (_: SurveyModel, options: any): void => {
    const row = this.getRowByMatrix(options.question);
    if (!row) return;
    this.owner.setItemLocText(row.item, options.columnName, options.value);
    // An edit can change what the other cells of the row show as their placeholder.
    options.row.cells.forEach(cell => {
      if (cell.question instanceof QuestionCommentModel) {
        cell.question.placeholder = this.owner.getStringsCellPlaceholder(row.item, cell.column.name);
      }
    });
    // The edit moves the count of the row's group.
    const group = this.groups.filter(gr => gr.rows.indexOf(row) > -1)[0];
    if (!!group)this.updateGroupCount(group);
  };
  // Classes of the data cells: the column, the emulated Element span (no bottom border inside an
  // element's rows, an empty cell after its first row) and the last row of a group (the group's own
  // border closes the table).
  private onUpdateMatrixCellCss = (_: SurveyModel, options: any): void => {
    const row = this.getRowByMatrix(options.question);
    if (!row || !options.column) return;
    const name = options.column.name;
    let css = "st-translation-table__cell";
    if (name === translationTableElementColumnName) {
      css += " st-translation-table__cell--element";
      if (!row.isElementLast) css += " st-translation-table__cell--span";
      // A row after the element's first one: its Element cell is empty (the emulated span).
      if (!row.isElementFirst) css += " st-translation-table__cell--continued";
    } else if (name === translationTableStringColumnName) {
      css += " st-translation-table__cell--string";
    } else {
      const info = this.getLocaleColumn(options.column);
      css += !!info && info.isSource ? " st-translation-table__cell--source" : " st-translation-table__cell--target";
    }
    if (row.isGroupLast) css += " st-translation-table__cell--last";
    options.css = (options.css || "") + " " + css;
  };
  // The "element" layout has no group panel to draw the table border: the first and the last string
  // matrix close it (see translation.scss).
  private onUpdateQuestionCssClasses = (_: SurveyModel, options: any): void => {
    if (this.layout !== "element") return;
    const row = this.getRowByMatrix(options.question);
    if (!row) return;
    let css = " st-translation-table__row";
    if (row.isGroupFirst) css += " st-translation-table__row--first";
    if (row.isGroupLast) css += " st-translation-table__row--last";
    options.cssClasses.mainRoot += css;
  };
  private onUpdatePanelCssClasses = (_: SurveyModel, options: any): void => {
    if ((options.panel.name || "").indexOf(translationTableGroupPanelNamePrefix) !== 0) return;
    options.cssClasses.panel.container += " st-translation-group";
    if (this.isSingleGroup) options.cssClasses.panel.container += " " + translationSingleGroupCss;
  };
  public get rowItems(): Array<TranslationItem> {
    const res: Array<TranslationItem> = [];
    this.groups.forEach(group => group.rows.forEach(row => res.push(row.item)));
    return res;
  }
  // The string a cell of the table survey edits (the question is the cell's).
  public getCellItem(cellQuestion: Question): TranslationItem {
    const row = !!cellQuestion ? this.getRowByMatrix(cellQuestion.parentQuestion) : undefined;
    return !!row ? row.item : undefined;
  }
  // The question of the string's first Target cell, or of its last cell when the table has no target
  // (the Source column alone). Resolved by the localizable string, not by the item: an item of another
  // tree (the used-strings tree) is not the item the rows carry. Reading it creates the row's cells.
  public getTargetCellQuestion(locStr: ILocalizableString): Question {
    let res: Question;
    this.forEachMatrix((matrix, row) => {
      if (!!res || row.item.locString !== locStr) return;
      const cells = matrix.visibleRows[0].cells;
      const target = cells.filter(cell => {
        const info = this.getLocaleColumn(cell.column);
        return !!info && !info.isSource;
      })[0];
      res = (target || cells[cells.length - 1]).question;
    });
    return res;
  }
  public focusCell(locStr: ILocalizableString): void {
    const question = this.getTargetCellQuestion(locStr);
    if (!!question) question.focus();
  }
}

// survey-core workarounds: survey-core has no supported way for these yet.

// The page groups show the creator's chevron, down when collapsed; survey-core draws a plus/minus and
// has no per-survey or per-panel option for this icon (settings.customIcons is global).
function setChevronExpandIcon(panel: PanelModel): void {
  Object.defineProperty(panel, "titleExpandableSvgIconName", {
    get: (): string => panel.isExpanded ? "icon-chevronup-24x24" : "icon-chevrondown-24x24",
    configurable: true
  });
}
// A column with cellType "html", built with one template question. A column without a matrix builds
// its template for settings.matrix.defaultCellType ("dropdown", with all of its properties), then a
// second one when cellType is set; the constructor takes no cell type. Every string matrix gets two
// such columns, so the global default is "html" while the column is created.
function createHtmlColumn(name: string): MatrixDropdownColumn {
  const defaultCellType = surveySettings.matrix.defaultCellType;
  surveySettings.matrix.defaultCellType = "html";
  let column: MatrixDropdownColumn;
  try {
    column = new MatrixDropdownColumn(name);
  } finally {
    surveySettings.matrix.defaultCellType = defaultCellType;
  }
  column.cellType = "html";
  return column;
}
