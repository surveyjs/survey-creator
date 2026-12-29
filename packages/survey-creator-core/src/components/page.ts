import { ActionContainer, classesToSelector, ComputedUpdater, toCssClasses, DragOrClickHelper, IAction, PageModel, property, QuestionRowModel, SurveyModel } from "survey-core";
import { SurveyCreatorModel } from "../creator-base";
import { IPortableMouseEvent } from "../utils/events";
import { SurveyElementActionContainer } from "./action-container-view-model";
import { SurveyElementAdornerBase } from "./survey-element-adorner-base";
import { getLocString } from "../editorLocalization";
import { SurveyHelper } from "../survey-helper";
import type { QuestionToolboxItem } from "../toolbox";
import { settings } from "../creator-settings";
import { DragDropSurveyElements } from "../dragdrop-survey-elements";
import { DropIndicatorPosition } from "../drag-drop-enums";
import { defaultActionBarCss } from "survey-core";

import "./page.scss";
import "./surface-btn.scss";

function hasElementOnSameLine(elements: Array<any>): boolean {
  return elements.some(el => el.startWithNewLine === false || hasElementOnSameLine(getNestedElements(el)));
}
function getNestedElements(element: any): Array<any> {
  if (!!element.contentPanel) return element.contentPanel.elements;
  return (element.contentQuestion || element).getElementsInDesign(false);
}

export class PageAdorner extends SurveyElementAdornerBase<PageModel> {
  @property({ defaultValue: false }) isSelected: boolean;
  @property({ defaultValue: true }) isPageLive: boolean;
  @property() showPlaceholder: boolean;
  // Only the footer's add-question button reads it, and the footer is not rendered while the page
  // shows the loading placeholder, so build it on first read.
  private questionTypeSelectorModelValue: any;
  public get questionTypeSelectorModel(): any {
    if (!this.questionTypeSelectorModelValue) {
      this.questionTypeSelectorModelValue = this.creator.getQuestionTypeSelectorModel(
        this.prepareQuestionType
      );
    }
    return this.questionTypeSelectorModelValue;
  }
  private prepareQuestionType = (type: string): void => {
    this.currentAddQuestionType = type;
    this.addGhostPage(false);
    this.creator.survey.currentPage = this.page;
  };
  public addQuestionFromPicker(item: QuestionToolboxItem): void {
    this.creator.currentAddQuestionType = item.typeName;
    this.creator.addNewQuestionInPage(this.prepareQuestionType, null, item.typeName, item.json);
  }
  private dragOrClickHelper: DragOrClickHelper;
  @property({ defaultValue: "" }) _currentAddQuestionType: string;
  get currentAddQuestionType(): string {
    return this._currentAddQuestionType;
  }
  set currentAddQuestionType(val: string) {
    if (!this.creator || this.creator.rememberLastQuestionType) {
      this._currentAddQuestionType = val;
    }
  }

  @property({ defaultValue: false }) isVisibleInViewPort: boolean;
  @property() private ariaLabelValue: string;
  // The container is not a tab stop: the group role and a short name give screen readers the page context
  // when focus moves to an element inside. The ghost page is not a page yet, so it gets neither.
  public get ariaRole(): string {
    return this.isGhost ? undefined : "group";
  }
  public get ariaLabel(): string {
    return this.isGhost ? undefined : this.ariaLabelValue;
  }
  private updateAriaLabel(): void {
    this.ariaLabelValue = !!this.page ? SurveyHelper.getObjectName(this.page, true) : undefined;
  }
  @property({
    defaultValue: !settings.pageContentLazyRendering,
    // Not onSet: it runs after the subscribers are notified, and the content would render without rows.
    onSetting(val, target: PageAdorner) {
      if (val) {
        target.buildPageRows();
      }
      return val;
    }
  }) needRenderContent: boolean;

  protected updateShowPlaceholder(visibleRows?: Array<QuestionRowModel>) {
    const page = this.page;
    const isEmpty = page.wasRendered ? (visibleRows || page.visibleRows).length === 0 : page.elements.length === 0;
    this.showPlaceholder = !this.isGhost && isEmpty;
  }
  private buildPageRows(): void {
    const page = this.page;
    if (this.isDisposed || !page || page.isDisposed) return;
    page.onFirstRendering();
    this.updateShowPlaceholder();
  }
  // Rows are not only for rendering. survey-core reads them for the survey width mode (needResponsiveWidth),
  // for startWithNewLine of the next element when an element leaves a row (updateRowsRemoveElementFromRow)
  // and for the grid columns (generateColumns drops the columns of a panel without rows). These pages keep their rows.
  // startWithNewLine set on a page without rows can come from API or a remote operation only: a selection builds the rows.
  private canDeferPageRows(page: PageModel): boolean {
    return !(<SurveyModel>page.survey).gridLayoutEnabled && !hasElementOnSameLine(page.elements);
  }

  constructor(creator: SurveyCreatorModel, page: PageModel) {
    super(creator, page);
    this.dragOrClickHelper = new DragOrClickHelper(this.startDragSurveyElement);
    this.creator.onPropertyChanged.add(this.creatorPropertyChanged);
  }
  public dispose() {
    this.creator.onPropertyChanged.remove(this.creatorPropertyChanged);
    super.dispose();
    if (!!this.questionTypeSelectorModelValue && !this.questionTypeSelectorModelValue.isDisposed) {
      this.questionTypeSelectorModelValue.dispose();
    }
    if (!!this._footerActionsBar && !this._footerActionsBar.isDisposed) {
      this._footerActionsBar.dispose();
    }
  }
  protected onElementTypeRestrictionChanged(elType: string): void {
    super.onElementTypeRestrictionChanged(elType);
    if (this.currentAddQuestionType === elType) {
      this.currentAddQuestionType = "";
    }
  }
  protected updateActionVisibility(id: string, isVisible: boolean) {
    super.updateActionVisibility(id, !this.isGhost && isVisible);
  }
  protected getAllowExpandCollapse(options: any): boolean {
    return !this.isGhost && super.getAllowExpandCollapse(options);
  }
  protected attachElement(surveyElement: PageModel): void {
    super.attachElement(surveyElement);
    this.dropIndicatorPosition = null;

    if (!!surveyElement) {
      surveyElement["surveyChangedCallback"] = () => {
        this.isPageLive = !!surveyElement.survey;
      };
      if (this.isGhost) {
        this.addGhostPageSubsribes(surveyElement);
      }
      surveyElement.registerFunctionOnPropertiesValueChanged(["visibleRows"], (newValue: Array<QuestionRowModel>) => {
        this.updateShowPlaceholder(newValue);
      }, "updatePlaceholder");
      surveyElement.registerFunctionOnPropertiesValueChanged(["title", "name"], () => {
        this.updateAriaLabel();
      }, "ariaLabel");
      this.updateAriaLabel();
      // visibleRows of a page without rows stays empty and does not fire
      surveyElement.registerFunctionOnPropertiesValueChanged(["elements"], () => {
        if (!surveyElement.wasRendered) {
          this.updateShowPlaceholder();
        }
      }, "updatePlaceholder");
      this.updateShowPlaceholder();
      const needRenderContent = this.calcNeedRenderContent(surveyElement);
      // Building the rows builds the rows of every nested panel, so a page whose content does not render does not build them.
      if (needRenderContent || surveyElement.wasRendered || !this.canDeferPageRows(surveyElement)) {
        surveyElement.onFirstRendering();
      } else {
        this.creator.survey.registerFunctionOnPropertyValueChanged("gridLayoutEnabled", (newValue: boolean) => {
          if (newValue) {
            this.buildPageRows();
          }
        }, "pageRows" + surveyElement.uniqueId);
      }
      surveyElement.updateCustomWidgets();
      surveyElement.setWasShown(true);
      this.checkActionProperties();
      if (this.creator.pageEditMode !== "single") {
        (<any>surveyElement.locTitle).placeholder = () => { return surveyElement.isStartPage ? "pe.startPageTitlePlaceholder" : "pe.pageTitlePlaceholder"; };
        (<any>surveyElement.locDescription).placeholder = "pe.pageDescriptionPlaceholder";
      }
      this.needRenderContent = needRenderContent;
    }
  }
  private calcNeedRenderContent(surveyElement: PageModel): boolean {
    if (!settings.pageContentLazyRendering || this.isGhost) return true;
    if (this.creator.pageEditMode !== "standard") return true;
    return !surveyElement || !surveyElement.survey || surveyElement.survey.pages.length <= 5;
  }

  protected detachElement(surveyElement: PageModel): void {
    if (!!surveyElement) {
      delete (<any>surveyElement.locTitle).placeholder;
      delete (<any>surveyElement.locDescription).placeholder;
      this.creator.survey.unRegisterFunctionOnPropertyValueChanged("gridLayoutEnabled", "pageRows" + surveyElement.uniqueId);
      surveyElement.unRegisterFunctionOnPropertiesValueChanged(["elements"], "updatePlaceholder");
      surveyElement.unRegisterFunctionOnPropertiesValueChanged(["title", "description"], "add_ghost");
      surveyElement.unRegisterFunctionOnPropertiesValueChanged(["visibleRows"], "updatePlaceholder");
      surveyElement.unRegisterFunctionOnPropertiesValueChanged(["title", "name"], "ariaLabel");
      surveyElement["surveyChangedCallback"] = undefined;
    }
    super.detachElement(surveyElement);
    if (!this.isDisposed) {
      this.dropIndicatorPosition = null;
    }
  }

  private visibilityObserver?: IntersectionObserver;
  private disposeVisibilityObserver(): void {
    if (!!this.visibilityObserver) {
      if (!!this.rootElement) {
        this.visibilityObserver.unobserve(this.rootElement);
      }
      this.visibilityObserver.disconnect();
      this.visibilityObserver = undefined;
    }
  }
  public setRootElement(rootElement: HTMLElement) {
    // The UI layer may call it repeatedly (on every change detection cycle in Angular, on re-attach
    // in React/Vue). Keep the existing observer for the same element, otherwise every call leaks one.
    if (this.rootElement === rootElement && !!this.visibilityObserver) return;
    this.disposeVisibilityObserver();
    this.rootElement = rootElement;
    if (!rootElement) return;
    if (typeof IntersectionObserver === "undefined") {
      // There is no way to detect whether the page becomes visible, render the content at once
      // instead of showing the loading placeholder forever.
      this.needRenderContent = true;
      return;
    }
    this.visibilityObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          this.isVisibleInViewPort = true;
          const el = this.element;
          if ((!!el && !el.isDisposed && (!el.survey || !(el.survey as SurveyModel).isLazyRenderingSuspended)) && !this.needRenderContent) {
            setTimeout(() => this.needRenderContent = true, 1);
          }
        } else {
          this.isVisibleInViewPort = false;
        }
      });
    },
    { root: null, });
    this.visibilityObserver.observe(this.rootElement);
  }
  public forceCheckVisibility() {
    if (!!this.visibilityObserver && !!this.rootElement) {
      this.visibilityObserver.unobserve(this.rootElement);
      this.visibilityObserver.observe(this.rootElement);
    }
  }

  public attachToUI(surveyElement: PageModel, rootElement?: HTMLElement) {
    super.attachToUI(surveyElement, rootElement);
    if (!!rootElement) {
      this.setRootElement(rootElement);
    }
  }
  public detachFromUI() {
    this.isVisibleInViewPort = false;
    this.disposeVisibilityObserver();
    super.detachFromUI();
    this.needRenderContent = false;
  }

  protected onElementSelectedChanged(isSelected: boolean) {
    super.onElementSelectedChanged(isSelected);
    this.isSelected = isSelected;
    if (isSelected && this.creator.pageEditMode === "bypage" && this.surveyElement !== this.creator.selectedElement) {
      this.setSurveyElement(<PageModel>this.creator.selectedElement);
    }
    if (isSelected) {
      this.onPageSelected();
    }
  }
  private patchPageForDragDrop(page: PageModel, addGhostPage: () => void) {
    // need for the drag drop see https://github.com/surveyjs/survey-library/blob/871492817561de11f934ebdf50481770300a396a/src/dragdrop/survey-elements.ts#L266
    page["_isGhost"] = true;
    page["_addGhostPageViewModel"] = () => {
      delete page["_isGhost"];
      delete page["_addGhostPageViewModel"];
      addGhostPage();
    };
  }
  @property({
    onSet(val, target: PageAdorner, prevVal) {
      if (val != prevVal) {
        target.updateShowPlaceholder();
        target.updateActionsProperties();
        if (val && target.surveyElement) {
          target.addGhostPageSubsribes(target.surveyElement);
          target.needRenderContent = true;
        }
      }
    },
  }) isGhost: boolean;
  private addGhostPageSubsribes(surveyElement: PageModel) {
    surveyElement.registerFunctionOnPropertiesValueChanged(
      ["title", "description"],
      () => {
        this.addGhostPage();
        this.updateShowPlaceholder();
      },
      "add_ghost"
    );
    this.patchPageForDragDrop(this.surveyElement, this.addGhostPage);
  }
  // The loading indicator rotates only while the page is in the viewport, off-screen placeholders stay static
  // so they don't repaint every frame.
  public get loadingContentCss(): string {
    return toCssClasses("svc-page__loading-content", this.isVisibleInViewPort && "svc-page__loading-content--visible");
  }
  public get placeholderText(): string {
    if (this.creator.isMobileView)
      return getLocString("ed.pagePlaceHolderMobile");
    return getLocString("ed.pagePlaceHolder");
  }
  protected isOperationsAllow(): boolean {
    return super.isOperationsAllow() && !this.isGhost && this.creator.pageEditMode !== "single" && this.creator.allowModifyPages;
  }
  protected getPage(): PageModel {
    return this.surveyElement as PageModel;
  }
  get page(): PageModel {
    return this.getPage();
  }

  protected createActionContainer(): SurveyElementActionContainer {
    const container = super.createActionContainer();
    container.alwaysShrink = this.creator.isMobileView;
    container.sizeMode = "small";
    container.setActionsAppearance({ style: "brand", mode: "tertiary-muted", size: "x-small" });
    container.cssClasses = this.containerCssClasses();
    container.dotsItem.iconSize = "auto";
    return container;
  }

  protected createTopActionContainer(): ActionContainer {
    const container = super.createTopActionContainer();
    container.setActionsAppearance({ style: "brand", mode: "tertiary-muted", size: "x-small" });
    container.cssClasses = { ...this.containerCssClasses() };
    container.cssClasses.root += " svc-page-toolbar--collapse";
    return container;
  }
  private containerCssClasses(): any {
    return {
      ...defaultActionBarCss,
      root: "svc-page-toolbar " + defaultActionBarCss.root,
    };
  }
  protected allowExpandCollapseByDblClick(element: any) {
    return element.classList.contains("svc-page__content") ||
      element.classList.contains("sd-page") ||
      element.classList.contains("svc-page-toolbar") ||
      element.classList.contains("svc-page__content-actions") ||
      element.closest(".svc-question__drag-area") && !element.closest(".svc-page__content-actions") ||
      (element.closest(".sd-page__title") || element.closest(".sd-page__description")) && !element.closest(".svc-string-editor");
  }

  protected getExpandCollapseAction(): IAction {
    const action = super.getExpandCollapseAction();
    action.needSeparator = true;
    return action;
  }

  private addGhostPage = (selectCurrentPage: boolean = true) => {
    const currentPage = this.page;
    if (this.isGhost) {
      const alreadyAdded = this.creator.survey.pages.indexOf(currentPage) > -1;
      if (!alreadyAdded) {
        const addedPage = !!this.creator.addPage(currentPage, selectCurrentPage, () => {
          currentPage.unRegisterFunctionOnPropertiesValueChanged(["title", "description"], "add_ghost");
          currentPage.name = SurveyHelper.getNewPageName(this.creator.survey.pages);
          return true;
        });
        if (addedPage) {
          this.creator.survey.currentPage = currentPage;
        }
      } else {
        this.creator.survey.currentPage = currentPage;
      }
    }
    if (selectCurrentPage) {
      this.creator.selectElement(currentPage);
    }
  };

  addNewQuestion = (model: PageAdorner, event: IPortableMouseEvent, type?: string) => {
    const isGhost = this.isGhost;
    const page = this.page;
    this.creator.addNewQuestionInPage((type) => {
      this.addGhostPage(false);
      this.creator.survey.currentPage = this.page;
    }, null, type || this.currentAddQuestionType || this.creator.defaultAddQuestionType);
  };
  select(model: PageAdorner, event: IPortableMouseEvent) {
    if (!model.isGhost) {
      if (model.creator.pageEditMode !== "single") {
        model.creator.selectElement(model.page, undefined, false);
        this.onPageSelected();
      } else {
        model.creator.selectElement(model.creator.survey, undefined, false);
      }
    }
    event.stopPropagation();
    event.cancelBubble = true;
  }

  get css(): string {
    const isShowAddQuestionButton = !!this.creator && !this.creator.showAddQuestionButton;
    const isGhostEmpty = this.isGhost && this.creator.survey.pages.length > 0;
    const isInsideCollapsed = this.dropIndicatorPosition === DropIndicatorPosition.Inside && this.collapsed;

    let result: string = toCssClasses(
      super.getCss(),
      this.isBeingDragged && "svc-page__content--dragged",
      this.dropIndicatorPosition === DropIndicatorPosition.Top && "svc-question__content--drag-over-top",
      this.dropIndicatorPosition === DropIndicatorPosition.Bottom && "svc-question__content--drag-over-bottom",
      isInsideCollapsed && "svc-page__content--collapsed-drag-over-inside",
      this.dropIndicatorPosition === DropIndicatorPosition.Inside && this.showPlaceholder && "svc-question__content--drag-over-inside",
      this.dropIndicatorPosition === DropIndicatorPosition.Inside && !!isGhostEmpty && "svc-page--drag-over-empty",
      this.dropIndicatorPosition === DropIndicatorPosition.Inside && !!isGhostEmpty && isShowAddQuestionButton && "svc-page--drag-over-empty-no-add-button",
      (this.allowExpandCollapse || !!this.page["isGhost"]) && "svc-page__content--collapse-" + this.creator.expandCollapseButtonVisibility,
      (this.allowExpandCollapse || !!this.page["isGhost"]) && (this.renderedCollapsed || !!this.page["isGhost"]) && "svc-page__content--collapsed",
      (this.allowExpandCollapse || !!this.page["isGhost"]) && this.expandCollapseAnimationRunning && "svc-page__content--animation-running",
      !!this.isGhost && "svc-page__content--new",
      !this.isGhost && !!this.isSelected && "svc-page__content--selected",
      !this.isGhost && this.page.survey?.showEmptyTitlesInDesignMode === false && "svc-page__content--no-header"
    );

    if (isInsideCollapsed) {
      this.dragIn();
    } else {
      this.dragOut();
    }

    return result;
  }

  private creatorPropertyChanged = (sender, options) => {
    if (options.name === "isMobileView" && this.isActionContainerCreated) {
      this.actionContainer.alwaysShrink = options.newValue;
    }
    // Only turn the content on. The already rendered content should never fall back to the loading
    // placeholder: the intersection observer reports changes only and may not fire again.
    if (options.name === "pageEditMode" && !this.needRenderContent && this.calcNeedRenderContent(this.surveyElement)) {
      this.needRenderContent = true;
    }
  };
  public hoverStopper(event: MouseEvent, element: HTMLElement | any) {
    event["__svc_question_processed"] = true;
  }

  protected duplicate(): void {
    var newElement = this.creator.copyPage(this.page);
    this.creator.selectElement(newElement);
  }
  protected delete(): void {
    this.creator.deleteElement(this.page);
  }
  public get addNewQuestionText(): string {
    if (!this.currentAddQuestionType && this.creator)
      return this.creator.getLocString("ed.addNewQuestion");
    return !!this.creator ? this.creator.getAddNewQuestionText(this.currentAddQuestionType) : "";
  }
  private _footerActionsBar: ActionContainer;
  public get footerActionsBar(): ActionContainer {
    if (!this._footerActionsBar) {
      this._footerActionsBar = new ActionContainer();
      this._footerActionsBar.containerCss = "svc-page__footer";
      this._footerActionsBar.cssClasses = {
        item: "sd-action sd-action--border svc-surface-btn",
        itemAppearancePrefix: "",
        itemTypeSelector: "svc-surface-btn__selector",
      };
      let footerActions: Array<IAction> = [{
        css: "svc-add-new-question-action",
        visible: <boolean><unknown>(new ComputedUpdater<boolean>(() => this.showAddQuestionButton)),
        component: "svc-add-new-question-btn",
        data: this
      }];
      footerActions = this.creator.getUpdatedPageAdornerFooterActions(this, footerActions);
      this.footerActionsBar.setItems(footerActions);
    }
    return this._footerActionsBar;
  }
  protected getAnimatedElement() {
    const cssClasses = this.surveyElement.cssClasses.page;
    if (cssClasses?.description) {
      return this.rootElement?.querySelector(`:scope ${classesToSelector(cssClasses.description)}`) as HTMLElement;
    }
    return null;
  }

  protected getInnerAnimatedElements() {
    const cssClasses = this.surveyElement.cssClasses;
    if (cssClasses.pageRow) return [].slice.call(this.rootElement?.querySelectorAll(`:scope .svc-page__footer, :scope .svc-page__placeholder_frame, :scope ${classesToSelector(this.surveyElement.cssContent)} > .svc-row`));
    return null;
  }
  public onPageSelected() { }
  protected getAllowDragging(options: any): boolean {
    return this.creator.allowDragPages && super.getAllowDragging(options);
  }
  private get dragDropHelper(): DragDropSurveyElements {
    return this.creator.dragDropSurveyElements;
  }
  onPointerDown(pointerDownEvent: PointerEvent) {
    this.dragOrClickHelper.onPointerDown(pointerDownEvent);
  }
  startDragSurveyElement = (event: PointerEvent) => {
    const element = <any>this.surveyElement;
    const isElementSelected = this.creator.selectedElement === element;
    this.dragDropHelper.startDragSurveyElement(event, element, isElementSelected);
    return true;
  };
  get dropTargetName(): string {
    if (!this.isGhost && !!this.page) {
      return this.page.name;
    }
    return null;
  }
}
