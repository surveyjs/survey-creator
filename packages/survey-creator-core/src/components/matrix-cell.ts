import {
  SurveyModel,
  Base,
  Question,
  QuestionExpressionModel,
  settings,
  MatrixDropdownColumn,
  property,
  QuestionMatrixDropdownModelBase,
  Helpers,
  IDialogOptions,
  PopupBaseViewModel,
  surveyLocalization,
  Serializer,
  Action,
  getLocaleString,
} from "survey-core";
import { defaultCss } from "survey-core";
import { SurveyCreatorModel } from "../creator-base";
import { toggleHovered } from "../utils/html-element-utils";
import { SurveyHelper } from "../survey-helper";
import { editorLocalization } from "../editorLocalization";
import { expressionToEditorText } from "../expression-editor/expression-text-escapes";

import { ExpressionBannerModel } from "./expression-banner";

import "./matrix-cell.scss";

export class MatrixCellWrapperEditSurvey {
  private surveyValue: SurveyModel;
  private creator: SurveyCreatorModel;
  constructor(creator: SurveyCreatorModel, private cellQuestion: Question, private column: MatrixDropdownColumn, model?: Base) {
    this.creator = creator;
    let questionJSON = cellQuestion.toJSON();
    questionJSON.type = cellQuestion.getType();
    this.surveyValue = creator.createSurvey({ elements: [questionJSON] }, "modal-question-editor", model, (survey: SurveyModel): void => {
      survey.css = defaultCss;
      survey.setDesignMode(true);
      (<any>survey).isPopupEditorContent = true;
      survey.showQuestionNumbers = "none";
      survey.questionTitleLocation = "hidden";
      survey.locale = cellQuestion.getSurvey()?.getLocale();
    });
    this.question.setSurveyImpl(this.survey);
    this.question.inMatrixMode = true;
    this.question.ownerObj = this.column;
  }
  public get survey(): SurveyModel { return this.surveyValue; }
  public get question(): Question { return this.survey.getAllQuestions()[0]; }
  public apply(): void {
    const matrix = <QuestionMatrixDropdownModelBase>this.cellQuestion.parentQuestion;
    const column: MatrixDropdownColumn = matrix.getColumnByName(this.cellQuestion.name);
    const columnJSON = column.toJSON();
    const prevCellType = columnJSON["cellType"];
    const questionJSON = this.question.toJSON();
    const qType = this.question.getType();
    if (!!prevCellType) {
      questionJSON.cellType = prevCellType;
    }
    if (Helpers.isTwoValueEquals(questionJSON, columnJSON)) return;
    for (let key in columnJSON) {
      if (!!Serializer.findProperty(qType, key) && questionJSON[key] === undefined && (columnJSON[key] === true || columnJSON[key] === false)) {
        questionJSON[key] = !columnJSON[key];
      }
    }
    if (column.cellType === "default") {
      column.cellType = qType;
    }
    for (let key in questionJSON) {
      if (!Helpers.isTwoValueEquals(questionJSON[key], columnJSON[key])) {
        column[key] = questionJSON[key];
      }
    }
    matrix.onColumnCellTypeChanged(column);
    this.creator.setModified({ type: "MATRIX_CELL_EDITOR", column: column });
  }
}

export class MatrixCellWrapperViewModel extends Base {
  private questionValue: Question;
  private expressionBannerValue: ExpressionBannerModel;
  private expressionColumnRoot: HTMLElement;
  private expressionColumnResizeObserver: ResizeObserver;
  private expressionColumnMutationObserver: MutationObserver;
  constructor(public creator: SurveyCreatorModel, public templateData: any, question: Question, public row: any, public column: any) {
    super();
    this.question = question;
    creator.onElementSelected.add(this.onSelectionChanged);
  }
  @property() isSelected: boolean;

  // The renderers may pass the wrapper another cell question
  public get question(): Question {
    return this.questionValue;
  }
  public set question(val: Question) {
    if (val === this.questionValue) return;
    this.unbindExpression();
    this.disposeExpressionColumn();
    this.questionValue = val;
    this.bindExpression();
  }
  // An Expression cell renders nothing in the designer (its value is calculated at runtime),
  // so the cell shows the column's expression instead, as the banner of an Expression question does.
  // The cells of the total row are Expression questions too, with no parent question: they show the totals.
  public get isExpressionCell(): boolean {
    const q: any = this.question;
    if (!q || typeof q.isDescendantOf !== "function" || !q.isDescendantOf("expression")) return false;
    const matrix = <QuestionMatrixDropdownModelBase>q.parentQuestion;
    return !!matrix && (!matrix.hasTotal || q.data !== matrix.visibleTotalRow);
  }
  // Keep the table's usual cells and widths. The first Expression cell contains the editor for the
  // whole column; the remaining cells reserve the same space as ordinary inputs. Mobile/transposed
  // tables and expanded detail panels retain their individual cell layout.
  public get isMergedExpressionColumn(): boolean {
    const matrix = <QuestionMatrixDropdownModelBase>this.question?.parentQuestion;
    return this.isExpressionCell && !!this.row && !!this.column && !matrix.isMobile &&
      matrix.isColumnLayoutHorizontal && !matrix.visibleRows.some(row => row.isDetailPanelShowing);
  }
  public get showExpressionColumnEditor(): boolean {
    if (!this.isExpressionCell || !this.column) return false;
    if (!this.isMergedExpressionColumn) return true;
    const matrix = <QuestionMatrixDropdownModelBase>this.question.parentQuestion;
    const first = matrix.renderedTable.renderedRows.find(row => !!row.row && !row.isDetailRow && !row.isErrorsRow && !row.isGhostRow);
    return first?.row === this.row;
  }
  public get expressionColumnKey(): string {
    return this.column ? String(this.column.uniqueId) : undefined;
  }
  public get expressionColumnBanner(): ExpressionBannerModel {
    if (!this.showExpressionColumnEditor) return undefined;
    if (!this.expressionBannerValue) {
      this.expressionBannerValue = new ExpressionBannerModel(this.creator, <QuestionExpressionModel>this.question, () => {
        if (this.creator.selectedElement !== this.column) this.creator.selectElement(this.column, undefined, false);
      }, this.column);
    }
    return this.expressionBannerValue;
  }
  // The merged editor is out of the table's intrinsic sizing: even a long expression cannot widen
  // its column or make the first row taller. Measure the actual row slots, including theme spacing.
  public afterRenderExpressionColumn(root?: HTMLElement): void {
    if (!this.showExpressionColumnEditor) {
      this.disposeExpressionColumn();
      return;
    }
    if (!this.isMergedExpressionColumn) root = undefined;
    if (root !== this.expressionColumnRoot) {
      this.disconnectExpressionColumnLayout();
      if (!root) return;
      this.expressionColumnRoot = root;
      const body = root.closest("tbody");
      if (body && typeof ResizeObserver !== "undefined") {
        this.expressionColumnResizeObserver = new ResizeObserver(() => this.updateExpressionColumnHeight());
        this.expressionColumnResizeObserver.observe(body);
        this.expressionColumnResizeObserver.observe(root);
      }
      if (body && typeof MutationObserver !== "undefined") {
        this.expressionColumnMutationObserver = new MutationObserver(() => this.updateExpressionColumnHeight());
        this.expressionColumnMutationObserver.observe(body, { childList: true });
      }
    }
    this.updateExpressionColumnHeight();
  }
  private updateExpressionColumnHeight(): void {
    const root = this.expressionColumnRoot;
    const body = root?.closest("tbody");
    if (!body) return;
    const table = body.closest("table");
    const slots = Array.from(body.querySelectorAll<HTMLElement>(".svc-matrix-cell__expression-column")).filter(slot =>
      slot.dataset.expressionColumn === this.expressionColumnKey && slot.closest("table") === table);
    slots.forEach(slot => {
      this.expressionColumnResizeObserver?.observe(slot);
      const row = slot.closest("tr");
      if (row) this.expressionColumnResizeObserver?.observe(row);
    });
    const last = slots[slots.length - 1];
    if (!last || !root.offsetHeight) return;
    const rect = root.getBoundingClientRect();
    // Designer zoom scales DOM rectangles but not the CSS height.
    const scale = rect.height / root.offsetHeight || 1;
    const height = Math.max(root.offsetHeight, (last.getBoundingClientRect().bottom - rect.top) / scale);
    root.style.setProperty("--ctr-matrix-expression-height", height + "px");
  }
  private disconnectExpressionColumnLayout(): void {
    this.expressionColumnResizeObserver?.disconnect();
    this.expressionColumnMutationObserver?.disconnect();
    this.expressionColumnRoot?.style.removeProperty("--ctr-matrix-expression-height");
    this.expressionColumnResizeObserver = undefined;
    this.expressionColumnMutationObserver = undefined;
    this.expressionColumnRoot = undefined;
  }
  private disposeExpressionColumn(): void {
    this.disconnectExpressionColumnLayout();
    this.expressionBannerValue?.dispose();
    this.expressionBannerValue = undefined;
  }

  // Stored: the renderers redraw on the wrapper's property changes, not on the cell question's
  public get expressionText(): string {
    return this.getPropertyValue("expressionText", undefined, () => this.calcExpressionText());
  }
  public get isExpressionEmpty(): boolean {
    return !this.getExpression();
  }
  public get expressionCss(): string {
    return "svc-matrix-cell__expression" + (this.isExpressionEmpty ? " svc-matrix-cell__expression--empty" : "");
  }
  private getExpression(): string {
    return this.isExpressionCell ? String((<any>this.question).expression ?? "") : "";
  }
  private calcExpressionText(): string {
    if (!this.isExpressionCell) return "";
    return expressionToEditorText(this.getExpression()) || this.creator.getLocString("ed.expressionBannerPlaceholder");
  }
  private get expressionListenerKey(): string {
    return "matrixCellExpression" + this.uniqueId;
  }
  private bindExpression(): void {
    this.resetPropertyValue("expressionText");
    if (!this.isExpressionCell) return;
    this.question.registerFunctionOnPropertyValueChanged("expression", () => {
      this.setPropertyValue("expressionText", this.calcExpressionText());
    }, this.expressionListenerKey);
  }
  private unbindExpression(): void {
    this.questionValue?.unRegisterFunctionOnPropertyValueChanged?.("expression", this.expressionListenerKey);
  }

  private onSelectionChanged = (sender, options) => {
    if (this.context && this.context.getPropertyValue) {
      this.isSelected = this.creator.isElementSelected(this.context);
    } else {
      this.isSelected = false;
    }
  };

  public editQuestion(model: MatrixCellWrapperViewModel) {
    const editSurvey = new MatrixCellWrapperEditSurvey(model.creator, model.question, model.column, this);
    editSurvey.question.cellOwner = model;

    const prevCurrentLocale = surveyLocalization.currentLocale;
    const locale = editorLocalization.currentLocale;
    surveyLocalization.currentLocale = locale;
    const popupModel: PopupBaseViewModel = settings.showDialog(
      <IDialogOptions>{
        componentName: "svc-question-editor-content",
        data: {
          survey: editSurvey.survey,
          creator: this.creator,
          style: { ...this.creator.defaultSurfaceCssVariables }
        },
        onApply: () => {
          editSurvey.apply();
          return true;
        },
        cssClass: "svc-matrix-cell__popup svc-creator-popup",
        title: model.question.name,
        displayMode: this.creator.isMobileView ? "overlay" : "popup"
      }, model.creator.rootElement
    );
    popupModel.locale = locale;
    surveyLocalization.currentLocale = prevCurrentLocale;

    model.creator.selectElement(model.column);
  }
  get context() {
    return this.row || this.column || this.templateData;
  }
  public selectContext(model: MatrixCellWrapperViewModel, event: MouseEvent) {
    if (!!model.row) {
      model.creator.selectElement(model.row.data, "rows", false);
      event.stopPropagation();
      return;
    }
    if (typeof model.context.getType !== "function") {
      return;
    }
    const contextType = model.context.getType();
    if (Serializer.isDescendantOf(contextType, "itemvalue")) {
      model.creator.selectElement(model.context.locOwner, model.context.ownerPropertyName, false);
    } else {
      model.creator.selectElement(model.context);
    }
    event.stopPropagation();
  }
  public get isSupportCellEditor(): boolean {
    if (!this.question || !this.question.getType) return false;
    return SurveyHelper.isSupportCellEditor(this.question.getType());
  }
  public hover(event: MouseEvent, element: HTMLElement | any) {
    if (!this.row && this.context && this.context.getPropertyValue && this.context.getType && !this.context.isDescendantOf("itemvalue")) {
      toggleHovered(event, element);
    }
  }
  private editActionValue?: Action;
  public get editAction(): Action {
    if (!this.editActionValue) {
      this.editActionValue = new Action({
        id: "edit",
        showTitle: false,
        title: editorLocalization.getString("ed.edit"),
        iconName: "icon-edit_16x16",
        innerCss: "svc-matrix-cell__question-controls-button",
        appearance: { style: "brand", size: "medium", mode: "quaternary-surface", showBorder: true },
        action: () => this.editQuestion(this)
      });
    }
    return this.editActionValue;
  }
  public dispose(): void {
    this.unbindExpression();
    this.disposeExpressionColumn();
    this.creator.onElementSelected.remove(this.onSelectionChanged);
    super.dispose();
  }
}
