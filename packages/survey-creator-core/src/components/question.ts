import {
  SurveyElement,
  SurveyTemplateRendererTemplateData,
  property,
  QuestionHtmlModel,
  PanelModelBase,
  Action,
  ActionContainer,
  Question,
  ItemValue,
  Serializer,
  JsonObject,
  IAction,
  ComputedUpdater,
  DragOrClickHelper,
  QuestionSelectBase,
  createDropdownActionModel,
  toCssClasses,
  QuestionPanelDynamicModel,
  ListModel,
  Helpers,
  PanelModel,
  classesToSelector,
  QuestionFactory,
  PopupModel,
  QuestionCompositeModel,
  QuestionMatrixDynamicModel,
  Base,
  defaultActionBarCss,
  AnimationBoolean,
  cleanHtmlElementAfterAnimation,
  prepareElementForVerticalAnimation
} from "survey-core";
import { SurveyCreatorModel, isContentElement } from "../creator-base";
import { editorLocalization, getLocString } from "../editorLocalization";
import { QuestionConverter } from "../questionconverter";
import { IPortableEvent } from "../utils/events";
import { SurveyElementActionContainer } from "./action-container-view-model";
import { SurveyElementAdornerBase } from "./survey-element-adorner-base";
import "./question.scss";
import { settings } from "../creator-settings";
import { StringItemsNavigatorBase } from "./string-editor";
import { getNextItemText } from "../utils/creator-utils";
import { DragDropSurveyElements } from "../dragdrop-survey-elements";
import { DropIndicatorPosition } from "../drag-drop-enums";
import { QuestionToolbox, QuestionToolboxItem } from "../toolbox";
import { SurveyHelper } from "../survey-helper";
import type { TabDesignerPlugin } from "./tabs/designer-plugin";
import { QuestionRatingAdornerViewModel } from "./question-rating";
import { DomDocumentHelper } from "survey-core";

export interface QuestionBannerParams {
  text: string;
  actionText: string;
  onClick: () => void;
}

const maxExpressionBannerTextLength = 100;

interface IConvertToSelection {
  item?: QuestionToolboxItem;
  // The item whose subitems make the input type list; subitemsWithDefault: the list starts with its default subitem.
  subitemsOwner?: QuestionToolboxItem;
  subitemsWithDefault?: boolean;
  // The selected subitem; the item itself when isDefaultSubitem is true.
  subitem?: QuestionToolboxItem;
  isDefaultSubitem?: boolean;
}

export class QuestionAdornerViewModel extends SurveyElementAdornerBase {
  @property({ defaultValue: false }) wysiwygMode: boolean;
  @property({ defaultValue: false }) wysiwygFooterVisible: boolean;
  @property({ defaultValue: "" }) _currentAddQuestionType: string;
  get currentAddQuestionType(): string {
    return this._currentAddQuestionType;
  }
  set currentAddQuestionType(val: string) {
    if (!this.creator || this.creator.rememberLastQuestionType) {
      this._currentAddQuestionType = val;
    }
  }

  placeholderComponent: string;
  placeholderComponentData: any;

  private dragOrClickHelper: DragOrClickHelper;
  constructor(
    creator: SurveyCreatorModel,
    surveyElement: SurveyElement,
    public templateData: SurveyTemplateRendererTemplateData
  ) {
    super(creator, surveyElement);
    this.checkActionProperties();
    this.dragOrClickHelper = new DragOrClickHelper(this.startDragSurveyElement);
    StringItemsNavigatorBase.setQuestion(this);
  }
  protected onElementTypeRestrictionChanged(elType: string): void {
    super.onElementTypeRestrictionChanged(elType);
    if (this.currentAddQuestionType === elType) {
      this.currentAddQuestionType = "";
    }
  }
  protected canSelectElement(): boolean {
    return super.canSelectElement() && this.surveyElement.isInteractiveDesignElement;
  }
  select(model: QuestionAdornerViewModel, event: IPortableEvent, stopEvent = true) {
    const document = DomDocumentHelper.getDocument();
    if (!model.canSelectElement()) return;
    const creator = model.creator;
    const selEl = model.surveyElement;
    const el: any = document?.activeElement;
    if (creator.selectedElement !== selEl && !!el && !!el.blur && el.tagName.toLocaleLowerCase() === "input") {
      el.blur();
    }
    // A toolbar button stops the click. Selecting on the way down must leave the event going,
    // or that button's action never runs. The content click and the toolbar's own click stop it.
    if (stopEvent) {
      event.stopPropagation();
      event.cancelBubble = true;
    }
    creator.selectElement(selEl, undefined, false);
    return true;
  }
  // A Filter Control's button clicked in the designer. Its click never reaches select(): an action
  // stops the event. Any button selects the control; a preset's chip also opens the preset - its row
  // in the presets matrix ("items") with the details open.
  private onFilterDesignClick(item?: Base): void {
    if (!this.canSelectElement()) return;
    if (!item) {
      this.creator.selectElement(this.surveyElement, undefined, false);
      return;
    }
    this.creator.selectElement(this.surveyElement, "items", false);
    // The sidebar keeps one callback to run once it shows, and this one takes the place of the
    // grid's own: it goes to the category of "items" itself.
    this.creator.sidebar.executeOnExpand(() => {
      const grid = this.creator.propertyGrid;
      const matrix = <QuestionMatrixDynamicModel>grid?.getQuestionByName("items");
      if (!matrix) return;
      const category = this.creator.showOneCategoryInPropertyGrid ? matrix.page?.name : (<any>matrix.parent)?.name;
      if (!!category) {
        this.creator.activatePropertyGridCategory(category);
      }
      const row = matrix.visibleRows.filter(r => r.editingObj === item)[0];
      if (!!row && !row.isDetailPanelShowing) {
        row.showDetailPanel();
      }
    });
  }

  rootCss() {
    const isStartWithNewLine = this.surveyElement.isQuestion && !(<Question>this.surveyElement).startWithNewLine;
    return toCssClasses(
      super.getCss(),
      "svc-question__adorner",
      !!this.creator.isElementSelected(this.surveyElement) && "svc-question__adorner--selected",
      this.renderedCollapsed && "svc-question__adorner--collapsed",
      isStartWithNewLine && "svc-question__adorner--start-with-new-line",
      "svc-question__adorner--collapse-" + this.creator.expandCollapseButtonVisibility
    );
  }

  css() {
    const isInsideCollapsed = this.dropIndicatorPosition === DropIndicatorPosition.Inside && this.collapsed;

    if (!this.surveyElement.isInteractiveDesignElement) {
      // Non-interactive nested elements (e.g. a choice content panel) don't render the full
      // adorner chrome, but they still act as drop targets. Emit the drag-over classes so the
      // drop highlight appears when an element is dragged over them.
      return toCssClasses(
        isInsideCollapsed && "svc-question__content--collapsed-drag-over-inside",
        this.dropIndicatorPosition === DropIndicatorPosition.Inside && !this.collapsed && "svc-question__content--drag-over-inside",
        this.dropIndicatorPosition === DropIndicatorPosition.Top && "svc-question__content--drag-over-top",
        this.dropIndicatorPosition === DropIndicatorPosition.Bottom && "svc-question__content--drag-over-bottom"
      );
    }

    if (isInsideCollapsed) {
      this.dragIn();
    } else {
      this.dragOut();
    }

    let result: string = toCssClasses(
      "svc-question__content",
      this.surveyElement instanceof QuestionCompositeModel && "svc-question__content--composite-question",
      typeof this.surveyElement.getType === "function" && "svc-question__content--" + this.surveyElement.getType(),
      !!this.creator.isElementSelected(this.surveyElement) && "svc-question__content--selected",
      this.isEmptyElement && "svc-question__content--empty",
      this.isEmptyTemplate && "svc-question__content--empty-template",
      this.renderedCollapsed && "svc-question__content--collapsed",
      (!this.surveyElement.hasTitle || (!this.surveyElement.isPanel && (this.surveyElement as Question).getTitleLocation() === "hidden")) && "svc-question__content--title-hidden",
      !!(this.surveyElement as Question).hasTitleOnBottom && "svc-question__content--title-bottom",
      this.isBeingDragged && "svc-question__content--dragged",
      isInsideCollapsed && "svc-question__content--collapsed-drag-over-inside",
      this.dropIndicatorPosition === DropIndicatorPosition.Inside && !this.collapsed && "svc-question__content--drag-over-inside",
      this.dropIndicatorPosition === DropIndicatorPosition.Top && "svc-question__content--drag-over-top",
      this.dropIndicatorPosition === DropIndicatorPosition.Bottom && "svc-question__content--drag-over-bottom",
      this.dropIndicatorPosition === DropIndicatorPosition.Right && "svc-question__content--drag-over-right",
      this.dropIndicatorPosition === DropIndicatorPosition.Left && "svc-question__content--drag-over-left"
    );

    if (!isInsideCollapsed && this.creator) {
      result = this.creator.getElementAddornerCssCallback(this.surveyElement, result);
    }
    return result;
  }

  private get isTitleLeft() {
    return (!this.surveyElement.isPanel && (this.surveyElement as Question).getTitleLocation() === "left");
  }
  protected getAnimatedElement() {
    const cssClasses = this.surveyElement.isPanel ? this.surveyElement.cssClasses.panel : this.surveyElement.cssClasses;
    let cssContent = cssClasses.content;
    if (this.surveyElement.isDescendantOf("rating")) {
      cssContent = "svc-rating-question-content";
    }
    if (this.isTitleLeft) {
      return this.rootElement?.querySelector(`:scope ${classesToSelector((this.surveyElement as Question).getRootCss())}`);
    }
    if (cssContent) {
      return this.rootElement?.querySelector(`:scope ${classesToSelector(cssContent)}`) as HTMLElement;
    }
    return null;
  }

  protected getInnerAnimatedElements(): Array<HTMLElement> {
    const cssRoot = this.surveyElement.isPanel ? (this.surveyElement as PanelModel).getContainerCss() : (this.surveyElement as Question).getRootCss();
    const cssDescription = (this.surveyElement as unknown as Question | PanelModel).cssDescription;
    const selectorArray = [
      `:scope > .svc-question__content > *:not(.svc-question__drag-area):not(${classesToSelector(cssRoot)})`,
    ];
    if (!this.isTitleLeft && cssDescription) selectorArray.push(`:scope ${classesToSelector(cssDescription)}`);
    const res = [].slice.call(this.rootElement?.querySelectorAll(selectorArray.join(",")));
    res.push(this.rootElement);
    return res;
  }

  protected expandWithDragIn() {
    super.expandWithDragIn();
    this.dropIndicatorPosition = null;
    this.creator.dragDropSurveyElements.dropTarget = null;
  }
  public get isBannerShowing(): boolean {
    return !!(this.isUsingCarryForward || this.isUsingRestfull || this.isMessagePanelVisible || this.isExpressionQuestion);
  }
  // An Expression question renders nothing in the designer (its value is calculated at runtime),
  // so its banner shows the expression instead.
  private get isExpressionQuestion(): boolean {
    const el: any = this.surveyElement;
    return !!el && el.isQuestion && el.isDescendantOf("expression") && !isContentElement(el);
  }
  // Stored on the adorner: the renderers re-render on the adorner's property changes, not on the question's.
  public get expressionBannerText(): string {
    return this.getPropertyValue("expressionBannerText", undefined, () => this.getExpressionBannerText());
  }
  private updateExpressionBannerText(): void {
    this.setPropertyValue("expressionBannerText", this.getExpressionBannerText());
  }
  private getExpressionBannerText(): string {
    // JSON can store the expression as a number or a boolean
    const expression: string = String((<any>this.surveyElement)?.expression ?? "").replace(/\s+/g, " ").trim();
    if (expression.length <= maxExpressionBannerTextLength) return expression;
    return expression.substring(0, maxExpressionBannerTextLength - 3) + "...";
  }
  private get isUsingCarryForward(): boolean {
    return (<any>this.element)?.isUsingCarryForward;
  }
  private get isUsingRestfull(): boolean {
    return (<any>this.element)?.isUsingRestful;
  }
  private get isMessagePanelVisible(): boolean {
    return (this.element)?.getPropertyValue("isMessagePanelVisible");
  }
  get cssCollapsedHiddenHeader(): string {
    const css = toCssClasses(
      (this.element as PanelModel | Question).cssHeader,
      "svc-element__header--hidden",
      !this.needToRenderContent && "svc-element__header--lazy"
    );
    return css;
  }
  get cssCollapsedHiddenTitle(): string {
    return this.element.cssTitle + " svc-element__title--hidden";
  }
  public createBannerParams(): QuestionBannerParams {
    return this.createCarryForwardParams() || this.createUsingRestfulParams() || this.createCustomMessagePanel() || this.createExpressionParams();
  }
  private createExpressionParams(): QuestionBannerParams {
    if (!this.isExpressionQuestion) return null;
    return {
      text: this.expressionBannerText || this.creator.getLocString("ed.expressionBannerPlaceholder"),
      // An empty actionText renders the banner without a link.
      actionText: this.canEditExpression() ? this.creator.getLocString("ed.expressionBannerLinkText") : "",
      onClick: () => {
        if (!this.canEditExpression()) return;
        if (!this.creator.showSidebar) {
          this.creator.setShowSidebar(true, true);
        }
        this.creator.selectElement(this.surveyElement, "expression");
      }
    };
  }
  private canEditExpression(): boolean {
    const creator = this.creator;
    const el = this.surveyElement;
    if (!el || creator.readOnly || !creator.isSidebarVisible) return false;
    // setSidebarEnabled(false) collapses the sidebar and keeps it closed: the link must not reopen it.
    const designer = creator.getPlugin<TabDesignerPlugin>("designer", false);
    if (!!designer && !designer.isSidebarEnabled) return false;
    const prop = Serializer.findProperty(el.getType(), "expression");
    return SurveyHelper.isPropertyVisible(el, prop, creator) && creator.isCanModifyProperty(el, "expression");
  }
  private createCarryForwardParams(): QuestionBannerParams {
    if (!this.isUsingCarryForward) return null;
    const name = (<any>this.element)?.choicesFromQuestion;
    if (!name) return null;
    const question = this.creator.survey.getQuestionByName(name);
    if (!question) return null;
    return {
      actionText: this.creator.getObjectDisplayName(question, "designer-tab:carry-forward-banner", "carry-forward"),
      text: this.creator.getLocString("ed.carryForwardChoicesCopied"),
      onClick: () => { this.creator.selectElement(question); }
    };
  }
  private createUsingRestfulParams(): QuestionBannerParams {
    if (!this.isUsingRestfull) return null;
    return {
      actionText: this.creator.getLocString("ed.choicesLoadedFromWebLinkText"),
      text: this.creator.getLocString("ed.choicesLoadedFromWebText"),
      onClick: () => { this.creator.selectElement(this.element, "choicesByUrl"); }
    };
  }
  private createCustomMessagePanel(): QuestionBannerParams {
    if (!this.isMessagePanelVisible) return null;
    const res: any = {
      question: this.element,
      actionText: "",
      messageText: "",
      onClick: () => { }
    };
    if (this.creator) {
      this.creator.onCreateCustomMessagePanel.fire(this.creator, res);
    }
    res.text = res.messageText;
    return res;
  }
  // Whether the choices could change when the placeholder items were last
  // evaluated - by the question itself (it recalculates them when its choices
  // or its container change) or on a permissions change the creator reports.
  private optionItemsModifiable: boolean;
  private wysiwygModeListener: (value: boolean) => void;
  private wysiwygSubscribed: boolean;
  // The dynamic panel template is not selectable. Its footer follows the dynamic panel.
  // No initializer: attachElement runs in the base constructor, before field initializers.
  private wysiwygFooterSelectionTarget: SurveyElement;
  // No initializer: attachElement runs in the base constructor, before the
  // fields of this class are initialized. Created on the first subscription,
  // kept so that remove() gets the same function.
  private permissionsChangedHandler: () => void;
  private canModifyChoices(): boolean {
    return !this.creator.readOnly && this.creator.isCanModifyProperty(this.surveyElement, "choices");
  }
  private setCanShowOptionItemCallback(): void {
    const question = <QuestionSelectBase>this.surveyElement;
    question.setCanShowOptionItemCallback((item: ItemValue): boolean => {
      // Placeholder items exist to add them: none while choices cannot change,
      // and none in WYSIWYG mode (enabled items still render through hasItem).
      // A dropdown draws None, Other and New in its popup, so they stay in its visible choices.
      this.optionItemsModifiable = this.canModifyChoices();
      const inDropdownPopup = this.isWysiwygChoicePopup();
      if (((this.wysiwygMode && this.isWysiwygOptionQuestion() && !inDropdownPopup) || !this.optionItemsModifiable)) return false;
      if (item !== question.newItem) return true;
      return this.creator.maxChoices < 1 || question.choices.length < this.creator.maxChoices;
    });
  }
  private updateOptionItems(): void {
    // A newer adorner of the same element owns its callback.
    const question: any = this.surveyElement;
    if (!question || question.isDisposed || SurveyElementAdornerBase.GetAdorner(question) !== this) return;
    const canModify = this.canModifyChoices();
    if (canModify === this.optionItemsModifiable) return;
    this.optionItemsModifiable = canModify;
    // Setting the callback recalculates the visible choices.
    this.setCanShowOptionItemCallback();
  }
  public detachFromUI(): void {
    // detachElement is skipped for an element that is disposed or adorned by
    // a newer adorner by now.
    this.creator.onPermissionsChanged.remove(this.permissionsChangedHandler);
    this.unsubscribeWysiwygMode();
    super.detachFromUI();
  }
  protected detachElement(surveyElement: SurveyElement): void {
    if (surveyElement) {
      if (this.surveyElement instanceof QuestionHtmlModel) {
        surveyElement.unRegisterFunctionOnPropertyValueChanged("html", "isEmptyAdorner");
      }
      if (this.surveyElement instanceof PanelModelBase) {
        surveyElement.unRegisterFunctionOnPropertiesValueChanged(["rows", "elements"], "isEmptyAdorner");
      }
      surveyElement.unRegisterFunctionOnPropertyValueChanged("isRequired", "isRequiredAdorner");
      surveyElement.unRegisterFunctionOnPropertyValueChanged("expression", "expressionBannerAdorner");
      surveyElement.unRegisterFunctionOnPropertiesValueChanged(["inputType", "rateType"], "inputTypeAdorner");
      if (!!surveyElement["setCanShowOptionItemCallback"]) {
        (<any>surveyElement).setCanShowOptionItemCallback(undefined);
        this.creator.onPermissionsChanged.remove(this.permissionsChangedHandler);
      }
      this.unsubscribeWysiwygMode();
      if (!!surveyElement["setDesignItemClickCallback"]) {
        (<any>surveyElement).setDesignItemClickCallback(undefined);
      }
      delete (<any>surveyElement.locDescription).placeholder;
    }
    this.unsubscribeWysiwygFooterSelection();
    this.disposeRatingFooterAdorner();
    this.resetPropertyValue("isEmptyElement");
    this.resetPropertyValue("expressionBannerText");
    super.detachElement(this.element);
  }
  protected attachElement(surveyElement: SurveyElement): void {
    this.wysiwygMode = this.readWysiwygMode();
    this.subscribeWysiwygMode();
    super.attachElement(surveyElement);
    if (surveyElement) {
      if (
        surveyElement.isQuestion &&
        !!surveyElement["setCanShowOptionItemCallback"]
      ) {
        this.optionItemsModifiable = this.canModifyChoices();
        this.setCanShowOptionItemCallback();
        if (!this.permissionsChangedHandler) {
          this.permissionsChangedHandler = () => this.updateOptionItems();
        }
        this.creator.onPermissionsChanged.add(this.permissionsChangedHandler);
      }
      // The Filter Control: its buttons clicked in the designer select it, a preset's chip opens the preset
      if (!!surveyElement["setDesignItemClickCallback"]) {
        (<any>surveyElement).setDesignItemClickCallback((item?: Base): void => { this.onFilterDesignClick(item); });
      }
      if (this.surveyElement instanceof QuestionHtmlModel) {
        surveyElement.registerFunctionOnPropertyValueChanged("html", (newValue: any) => {
          this.updateIsEmptyElement();
        }, "isEmptyAdorner");
      }
      if (this.surveyElement instanceof PanelModelBase) {
        surveyElement.registerFunctionOnPropertiesValueChanged(["rows", "elements"], (newValue: any) => {
          this.updateIsEmptyElement();
        }, "isEmptyAdorner");
      }
      surveyElement.registerFunctionOnPropertyValueChanged("isRequired", (newValue: any) => {
        if (this.isActionContainerCreated) {
          const requiredAction = this.actionContainer.getActionById("isrequired");
          this.updateRequiredAction(requiredAction);
        }
      }, "isRequiredAdorner");
      // The text cached for the previous element stays when its detach was skipped (a newer adorner owns it)
      this.resetPropertyValue("expressionBannerText");
      if (this.isExpressionQuestion) {
        surveyElement.registerFunctionOnPropertyValueChanged("expression", () => {
          this.updateExpressionBannerText();
        }, "expressionBannerAdorner");
      }
      (<any>surveyElement.locDescription).placeholder = "pe.descriptionPlaceholder";
      this.subscribeWysiwygFooterSelection();
      this.syncWysiwygFooter();
    }
  }
  get isDraggable() {
    return true;
  }
  get hoverDelay(): number {
    if (this.creator["animationEnabled"]) {
      return this.creator.pageHoverDelay;
    }
    return 0;
  }
  public hover(event: MouseEvent, element: HTMLElement | any) {
    if (!this.surveyElement || !this.surveyElement.isInteractiveDesignElement) {
      return;
    }
    super.hover(event, element);
  }
  protected createActionContainer(): SurveyElementActionContainer {
    const actionContainer = super.createActionContainer();

    const defaultCssClasses = {
      ...defaultActionBarCss,
      root: "svc-survey-element-toolbar " + defaultActionBarCss.root,
    };

    actionContainer.sizeMode = "small";
    actionContainer.setActionsAppearance({ style: "brand", mode: "tertiary-muted", size: "x-small" });
    actionContainer.cssClasses = defaultCssClasses;
    (<SurveyElementActionContainer>actionContainer).dotsItem.css += " svc-survey-element-toolbar__dots-item";
    return actionContainer;
  }
  protected updateActionsPropertiesCore(): void {
    super.updateActionsPropertiesCore();
    if (this.isActionContainerCreated) {
      this.updateActionsLocations();
      this.applyWysiwygToolbarState();
    }
  }
  protected isSettingsVisible(options: any, operationsAllow: boolean): boolean {
    if (this.wysiwygMode && options.allowShowSettings === undefined && this.creator.removeSidebar !== true) {
      return options.allowEdit !== undefined ? operationsAllow && !!options.allowEdit : true;
    }
    return super.isSettingsVisible(options, operationsAllow);
  }
  protected updateActionsVisibility(isTop: boolean): void {
    super.updateActionsVisibility(isTop);
    if (!isTop) {
      this.updateActionsLocations();
    }
  }
  private updateActionsLocations(): void {
    const actions = this.actionContainer.getVisibleActions();
    let switchToStartLocation = false;
    for (var i = actions.length - 1; i >= 0; i--) {
      if (actions[i].id === "convertTo" || actions[i].id === "convertInputType") {
        actions[i].css = "svc-dropdown-action--convertTo";
        if (!switchToStartLocation) {
          actions[i].css += " svc-dropdown-action--convertTo-last";
        }
        switchToStartLocation = true;
      }
      if (!actions[i].innerItem.location) actions[i].innerItem.location = switchToStartLocation ? "start" : "end";
    }
  }
  protected updateElementAllowOptions(options: any, operationsAllow: boolean) {
    super.updateElementAllowOptions(options, operationsAllow);
    this.updateActionVisibility("convertTo", operationsAllow && options.allowChangeType);
    this.updateActionVisibilityByProp("isrequired", "isRequired", operationsAllow && options.allowChangeRequired);
    this.updateActionVisibilityByProp("convertInputType", "inputType", options.allowChangeInputType);
    this.updateActionVisibilityByProp("convertInputType", "rateType", options.allowChangeInputType);
  }
  private updateActionVisibilityByProp(actionName: string, propName: string, allow: boolean): void {
    const prop = Serializer.findProperty(this.surveyElement.getType(), propName);
    if (!prop) return;
    const isPropReadOnly = this.creator.onIsPropertyReadOnlyCallback(this.surveyElement, prop, prop.readOnly, null, null);
    this.updateActionVisibility(actionName, allow && !isPropReadOnly);
  }
  get isEmptyElement(): boolean {
    return this.getPropertyValue("isEmptyElement", undefined, () => this.getIsEmptyElement());
  }
  set isEmptyElement(val: boolean) {
    this.setPropertyValue("isEmptyElement", val);
  }
  protected getIsEmptyElement(): boolean {
    if (this.surveyElement instanceof QuestionHtmlModel) {
      return !this.surveyElement.html;
    }
    if (this.surveyElement instanceof PanelModelBase) {
      const panel = this.surveyElement as any as PanelModelBase;
      return !panel.rows || panel.rows.length <= 0 || panel.elements.length === 0;
    }
    return false;
  }
  protected updateIsEmptyElement() {
    this.isEmptyElement = this.getIsEmptyElement();
  }
  public get isEmptyTemplate(): boolean {
    if (this.surveyElement instanceof QuestionPanelDynamicModel) {
      return this.surveyElement.templateElements.length == 0;
    }
    return false;
  }

  public get showHiddenTitle() {
    return (!this.element.hasTitle || this.isTitleLeft || !this.needToRenderContent) && this.element.isInteractiveDesignElement;
  }
  public get placeholderText(): string {
    if (this.surveyElement instanceof QuestionHtmlModel) {
      return getLocString("ed.htmlPlaceHolder");
    }
    if (this.creator.isMobileView)
      return getLocString("ed.panelPlaceHolderMobile");
    return getLocString("ed.panelPlaceHolder");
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

  private getConvertToTypes(): Array<QuestionToolboxItem> {
    return this.creator.getAvailableToolboxItems(this.element, false);
  }

  private buildDefaultJsonMap(availableItems: QuestionToolboxItem[]) {
    const defaultJsons = {};
    function addItemJson(toolboxItem: QuestionToolboxItem) {
      const type = toolboxItem.json?.type || toolboxItem.id;
      if (toolboxItem.json) {
        const json = toolboxItem.json;
        if (!defaultJsons[type]) defaultJsons[type] = [];
        defaultJsons[type].push(json);
      }
    }
    availableItems.forEach((toolboxItem: QuestionToolboxItem) => {
      addItemJson(toolboxItem);
      (toolboxItem.items || []).forEach((toolboxSubitem: QuestionToolboxItem) => {
        addItemJson(toolboxSubitem);
      });
    });
    return defaultJsons;
  }
  private convertQuestion(questionType: string, json: any, defaultJsons: any) {
    const type = json?.type || questionType;
    let newJson = {};
    (defaultJsons[type] || []).forEach((djson) => {
      if (this.jsonIsCorresponded(djson)) {
        newJson = { ...json };
        Object.keys(djson).forEach(p => {
          if (p != "type" && !newJson.hasOwnProperty(p)) newJson[p] = undefined;
        });
      }
    });
    this.creator.convertCurrentQuestion(type, newJson);
  }
  public getConvertToTypesActions(): Array<IAction> {
    const availableItems = this.getConvertToTypes();
    const defaultJsons = this.buildDefaultJsonMap(availableItems);
    const newItems = [];
    let lastItem = null;
    availableItems.forEach((item: QuestionToolboxItem) => {
      const needSeparator = lastItem && item.category != lastItem.category;
      const action = this.creator.createIActionBarItemByClass(item, needSeparator, (questionType: string, json?: any) => {
        this.convertQuestion(questionType, json, defaultJsons);
      });
      lastItem = item;
      newItems.push(action);
    });
    return newItems;
  }
  private get currentType(): string {
    return this.surveyElement.getType();
  }

  private createConvertToAction() {
    // const actions = this.getConvertToTypesActions();
    // const allowChangeType: boolean = actions.length > 0;
    // const selItem = this.getSelectedItem(actions, this.currentType);
    // let actionTitle = !!selItem ? selItem.title : editorLocalization.getString("qt." + this.currentType);
    const availableItems = this.creator.getAvailableToolboxItems(this.element, false);
    const currItem = availableItems.filter(item => item.name === this.currentType)[0];

    const actionData: IAction = {
      id: "convertTo",
      css: "sv-action--convertTo",
      enabled: true,
      visibleIndex: 0,
      title: !!currItem ? currItem.title : editorLocalization.getString("qt." + this.currentType),
      iconName: "icon-chevron_16x16",
      iconSize: "auto"
    };
    const newAction = this.createDropdownModel({
      actionData: actionData,
      items: [],
      updateListModel: (listModel: ListModel) => {
        this.updateQuestionTypeOrSubtypeListModel(listModel, false);
      }
    });
    newAction.iconName = <any>new ComputedUpdater(() => {
      if (newAction.mode === "small") {
        return this.creator.toolbox.getItemByName(this.element.getType())?.iconName;
      }
      return "icon-chevron_16x16";
    });
    newAction.disableHide = true;
    return newAction;
  }
  public static checkForNeedDefaultSubitems(items: QuestionToolboxItem[]) {
    items.filter(i => i.needDefaultSubitem === undefined).forEach((item: QuestionToolboxItem) => {
      item.needDefaultSubitem = false;
      if (item.items?.length > 0) {
        item.needDefaultSubitem = true;
        item.items.forEach(subitem => {
          const question = QuestionFactory.Instance.createQuestion(item.json.type, "question");
          if (QuestionAdornerViewModel.jsonsAreCompatible(question, subitem.json)) item.needDefaultSubitem = false;
        });
      }
    });
  }

  private static jsonsAreCompatible(element: SurveyElement, json: any): boolean {
    let question = element;
    let jsonElement: SurveyElement;
    const keys = Object.keys(json);
    for (let i = 0; i < keys.length; i++) {
      const p = keys[i];
      if (p === "type") continue;
      let propertyValue = question.getPropertyValue(p);
      if (propertyValue === undefined) {
        propertyValue = p === "type" ? question.getType() : question.getDefaultPropertyValue(p);
      }
      let jsonValue = json[p];
      // Choices, rows, columns, etc. are stored as ItemValue/MatrixColumn objects while the json holds
      // plain objects or strings, so compare both values serialized the same way.
      if (Helpers.isValueObject(propertyValue)) {
        if (!jsonElement) {
          jsonElement = Serializer.createClass(question.getType());
          jsonElement?.fromJSON(json);
        }
        if (jsonElement) {
          propertyValue = QuestionAdornerViewModel.getPropertyJsonValue(question, p);
          jsonValue = QuestionAdornerViewModel.getPropertyJsonValue(jsonElement, p);
        }
      }
      if (!Helpers.isTwoValueEquals(jsonValue, propertyValue)) return false;
    }
    return true;
  }
  private static getPropertyJsonValue(element: SurveyElement, name: string): any {
    const prop = Serializer.findProperty(element.getType(), name);
    if (!prop) return element.getPropertyValue(name);
    const res = {};
    new JsonObject().valueToJson(element, res, prop);
    return res[name];
  }
  private jsonIsCorresponded(json: any) {
    return QuestionAdornerViewModel.jsonsAreCompatible(this.element, json);
  }

  private toolboxItemIsCorresponded(toolboxItem: QuestionToolboxItem, someItemSelectedAlready: boolean) {
    const elementType = this.element.getType();
    const json = toolboxItem.json;
    if (toolboxItem.id == elementType || toolboxItem.json.type == elementType) {
      return !someItemSelectedAlready || this.jsonIsCorresponded(json);
    }
  }

  private cleanDefaultsFromJson(type: any, toolboxItemJson: any) {
    const question = QuestionFactory.Instance.createQuestion(type, "question");
    if (!question) return toolboxItemJson;
    question.fromJSON(toolboxItemJson);
    const json = question.toJSON();
    json["type"] = type;
    delete json.name;
    return json;
  }
  protected allowExpandCollapseByDblClick(element: any) {
    return element.classList.contains("svc-question__content") ||
      element.closest(".svc-question__drag-area") && !element.closest(".svc-question__top-actions") ||
      element.closest(".sd-element__header") && !element.closest(".svc-string-editor");
  }

  // Finds the toolbox item, subitem list and subitem that match the element, without creating actions.
  // The order rules are those the lists have always used: the first item of the element type matches
  // by type, later ones by json too; a later match keeps the earlier subitem and subitem list unless it
  // has its own; with subitems shown, the last matching subitem wins and an item that needs a default
  // subitem selects it (the item itself) when none of its subitems matches.
  private findConvertToSelection(availableItems: Array<QuestionToolboxItem>): IConvertToSelection {
    QuestionAdornerViewModel.checkForNeedDefaultSubitems(availableItems);
    const showSubitems = this.creator.toolbox.showSubitems;
    const res: IConvertToSelection = {};
    availableItems.forEach((item: QuestionToolboxItem) => {
      if (this.toolboxItemIsCorresponded(item, !!res.item)) {
        res.item = item;
        if (item.items) {
          res.subitemsOwner = item;
          res.subitemsWithDefault = false;
        }
      }
      if (item.items?.length > 0 && showSubitems) {
        let subitem: QuestionToolboxItem = undefined;
        item.items.forEach(sub => {
          if (this.toolboxItemIsCorresponded(sub, !!res.item)) subitem = sub;
        });
        const isDefaultSubitem = !subitem && !!item.needDefaultSubitem && res.item === item;
        if (isDefaultSubitem) subitem = item;
        if (subitem) {
          res.item = item;
          res.subitem = subitem;
          res.isDefaultSubitem = isDefaultSubitem;
          res.subitemsOwner = item;
          res.subitemsWithDefault = !!item.needDefaultSubitem;
        }
      }
    });
    return res;
  }
  private getConvertInputTypeTitle(selection: IConvertToSelection, propName: string, propValue: any): string {
    return selection.subitem?.title || editorLocalization.getPropertyValueInEditor(propName, propValue) || "SUBTYPE";
  }

  protected updateQuestionTypeOrSubtypeListModel(listModel: ListModel, subtypeOnly: boolean) {
    const availableItems = this.getConvertToTypes();
    const selection = this.findConvertToSelection(availableItems);
    const defaultJsons = this.buildDefaultJsonMap(availableItems);

    const toolboxItemToAction = (item, needSeparator = false) => {
      return this.creator.createIActionBarItemByClass(item, needSeparator, (questionType, json) => { this.convertQuestion(questionType, json, defaultJsons); });
    };
    const createDefaultSubaction = (item: QuestionToolboxItem) => {
      const defaultSubaction = toolboxItemToAction(item);
      defaultSubaction.id = item.name + "-default";
      defaultSubaction.iconName = undefined;
      defaultSubaction.markerIconName = undefined;
      defaultSubaction.items = [];
      defaultSubaction.component = undefined;
      return defaultSubaction;
    };
    // A matched subitem is selected as the toolbox item itself, the default one as its action.
    const getSelectedSubaction = (defaultSubaction?: IAction): IAction => {
      if (!selection.isDefaultSubitem) return selection.subitem;
      return defaultSubaction || createDefaultSubaction(selection.subitem);
    };

    if (subtypeOnly) {
      const owner = selection.subitemsOwner;
      if (!owner) return;
      const subactions: Array<IAction> = owner.items.map(subitem => toolboxItemToAction(subitem));
      let defaultSubaction: IAction = undefined;
      if (selection.subitemsWithDefault) {
        defaultSubaction = createDefaultSubaction(owner);
        subactions.unshift(defaultSubaction);
      }
      listModel.setItems(subactions);
      listModel.selectedItem = getSelectedSubaction(selection.subitem === owner ? defaultSubaction : undefined);
      return true;
    }

    const newItems: Array<IAction> = [];
    let lastItem: QuestionToolboxItem;
    let selectedAction: IAction;
    let selectedSubaction: IAction;
    availableItems.forEach((item: QuestionToolboxItem) => {
      const needSeparator = lastItem && item.category != lastItem.category;
      const action = toolboxItemToAction(item, needSeparator);
      if (item === selection.item) selectedAction = action;
      if (item.items?.length > 0 && this.creator.toolbox.showSubitems) {
        const subactions = item.items.map(subitem => toolboxItemToAction(subitem));
        let defaultSubaction: IAction = undefined;
        if (item.needDefaultSubitem) {
          defaultSubaction = createDefaultSubaction(item);
          subactions.unshift(defaultSubaction);
        }
        action.setSubItems({ items: subactions });
        if (item === selection.subitem && selection.isDefaultSubitem) selectedSubaction = defaultSubaction;
      }
      lastItem = item;
      newItems.push(action);
    });
    if (selection.subitem && !selection.isDefaultSubitem) selectedSubaction = getSelectedSubaction();
    const _listModel = selectedAction?.popupModel?.contentComponentData.model;
    if (_listModel) _listModel.selectedItem = selectedSubaction;
    listModel.setItems(newItems);
    listModel.selectedItem = selectedAction;
  }

  private createConvertInputType() {
    if (!this.surveyElement || this.surveyElement.isPanel) {
      return null;
    }
    // The list is built when the popup opens; here only whether the action exists and its title.
    const selection = this.findConvertToSelection(this.getConvertToTypes());
    const owner = selection.subitemsOwner;
    const subitemsCount = !owner ? 0 : owner.items.length + (selection.subitemsWithDefault ? 1 : 0);
    const propName = QuestionToolbox.getSubTypePropertyName(this.surveyElement.getType());
    if (subitemsCount === 0 || (!selection.subitem && !propName)) return null;
    const actionData: IAction = {
      id: "convertInputType",
      visibleIndex: 1,
      title: this.getConvertInputTypeTitle(selection, propName, this.surveyElement.getPropertyValue(propName)),
      disableShrink: true,
      iconName: "icon-chevron_16x16"
    };
    const newAction = this.createDropdownModel({
      actionData: actionData,
      items: [],
      updateListModel: (listModel: ListModel) => {
        this.updateQuestionTypeOrSubtypeListModel(listModel, true);
      }
    });
    this.surveyElement.registerFunctionOnPropertiesValueChanged(
      [propName],
      (newValue) => {
        const popup = newAction.popupModel;
        if (popup.isVisible) {
          const list = popup.contentComponentData.model;
          this.updateQuestionTypeOrSubtypeListModel(list, true);
          newAction.title = list.selectedItem?.title || editorLocalization.getPropertyValueInEditor(propName, newValue) || "SUBTYPE";
        } else {
          // A closed popup rebuilds its list when it opens.
          newAction.title = this.getConvertInputTypeTitle(this.findConvertToSelection(this.getConvertToTypes()), propName, newValue);
        }
      },
      "inputTypeAdorner"
    );
    return newAction;
  }
  private getSelectedItem(actions: IAction[], id: string): IAction {
    const selectedItems = actions.filter(item => item.id === id);
    return selectedItems.length > 0 ? selectedItems[0] : undefined;
  }
  private createDropdownModel(options: { actionData: IAction, items: Array<IAction>, updateListModel: (listModel: ListModel) => void }): Action {
    const newAction = createDropdownActionModel({
      id: options.actionData.id,
      iconName: options.actionData.iconName,
      iconSize: "auto",
      title: options.actionData.title,
      enabled: options.actionData.enabled,
      visibleIndex: options.actionData.visibleIndex,
      disableShrink: options.actionData.disableShrink,
      location: "start",
      action: (newType) => {
      },
    }, {
      items: [],
      allowSelection: true,
      horizontalPosition: "center",
      cssClass: "svc-creator-popup",
    }, this.creator);
    newAction.popupModel.onVisibilityChanged.add((_: PopupModel, opt: { model: PopupModel, isVisible: boolean }) => {
      if (opt.isVisible) {
        const listModel = newAction.popupModel.contentComponentData.model;
        options.updateListModel(listModel);
        listModel.flushUpdates();
        newAction.popupModel.isFocusedContent = listModel.showFilter;
      }
    });
    const listModel = newAction.popupModel.contentComponentData.model;
    // options.updateListModel(listModel);
    if (listModel.selectedItem) newAction.title = listModel.selectedItem.title;
    newAction.popupModel.displayMode = this.creator.isTouch ? "overlay" : "popup";
    return newAction;
  }

  private updateRequiredAction(requiredAction: Action) {
    if (!requiredAction) return;
    const isRequired = (this.surveyElement as Question)?.isRequired;
    requiredAction.ariaChecked = isRequired;
    requiredAction.active = isRequired;
    requiredAction.innerItem.title = isRequired ? this.creator.getLocString("pe.removeRequiredMark") : this.creator.getLocString("pe.markRequired");
  }

  private createRequiredAction() {
    (<Question>this.surveyElement).isRequired;
    const actionSetup = {
      id: "isrequired",
      ariaRole: "checkbox",
      css: "svc-action-bar-item--right sv-action--isrequired",
      innerCss: "svc-required-action",
      visibleIndex: 20,
      iconName: "icon-required",
      iconSize: "auto",
      action: () => {
        if (
          this.creator.isCanModifyProperty(
            <any>this.surveyElement,
            "isRequired"
          )
        ) {
          (this.surveyElement as Question).isRequired = this.getUpdatedPropertyValue("isRequired", !(this.surveyElement as Question)?.isRequired);
        }
      }
    };
    const innerAction = new Action(actionSetup);
    const requiredAction = new Action(actionSetup);
    requiredAction.title = this.creator.getLocString("pe.isRequired");
    requiredAction.innerItem = innerAction;
    this.updateRequiredAction(requiredAction);
    return requiredAction;
  }
  protected getUpdatedPropertyValue(propName: string, newValue: any): any {
    const options = {
      obj: this.element,
      propertyName: propName,
      value: this.element[propName],
      newValue: newValue,
      doValidation: false
    };
    this.creator.onValueChangingCallback(options);
    return options.newValue;
  }
  private readWysiwygMode(): boolean {
    const plugin = this.creator?.getPlugin<TabDesignerPlugin>("designer", false);
    return !!plugin?.wysiwygMode;
  }
  private subscribeWysiwygMode(): void {
    if (this.wysiwygSubscribed) return;
    const plugin = this.creator?.getPlugin<TabDesignerPlugin>("designer", false);
    if (!plugin) return;
    if (!this.wysiwygModeListener) {
      this.wysiwygModeListener = (value: boolean) => this.setWysiwygMode(value);
    }
    plugin.subscribeWysiwygMode(this.wysiwygModeListener);
    this.wysiwygSubscribed = true;
  }
  private unsubscribeWysiwygMode(): void {
    if (!this.wysiwygSubscribed) return;
    this.creator?.getPlugin<TabDesignerPlugin>("designer", false)?.unsubscribeWysiwygMode(this.wysiwygModeListener);
    this.wysiwygSubscribed = false;
  }
  public setWysiwygMode(value: boolean): void {
    if (this.wysiwygMode === value) return;
    this.wysiwygMode = value;
    this.onWysiwygModeChanged();
  }
  protected onWysiwygModeChanged(): void {
    if (!!this.surveyElement && !!(<any>this.surveyElement)["setCanShowOptionItemCallback"]) {
      this.setCanShowOptionItemCallback();
    }
    if (this.surveyElement && this.isActionContainerCreated) {
      this.updateActionsContainer(this.surveyElement);
      this.updateActionsProperties();
    } else {
      this.updateAddItemActionContainer();
    }
    this.syncWysiwygSurface();
    this.syncWysiwygFooter();
  }
  protected onElementSelectedChanged(isSelected: boolean): void {
    super.onElementSelectedChanged(isSelected);
    this.syncWysiwygFooter(isSelected);
  }
  // Same height and fade animation as expanding and collapsing a question.
  private wysiwygFooterAnimationValue: AnimationBoolean;
  private getWysiwygFooterAnimation(): AnimationBoolean {
    if (!this.wysiwygFooterAnimationValue) {
      this.wysiwygFooterAnimationValue = new AnimationBoolean({
        getEnterOptions: () => ({
          cssClass: this.getExpandingCssClassName(),
          onBeforeRunAnimation: prepareElementForVerticalAnimation,
          onAfterRunAnimation: cleanHtmlElementAfterAnimation
        }),
        getLeaveOptions: () => ({
          cssClass: this.getCollapsingCssClassName(),
          onBeforeRunAnimation: prepareElementForVerticalAnimation,
          onAfterRunAnimation: cleanHtmlElementAfterAnimation
        }),
        getAnimatedElement: () => this.getWysiwygFooterElement(),
        isAnimationEnabled: () => this.animationAllowed && this.wysiwygMode,
        getRerenderEvent: () => this.onElementRerendered
      }, (val) => {
        this.wysiwygFooterVisible = val;
      }, () => this.wysiwygFooterVisible);
    }
    return this.wysiwygFooterAnimationValue;
  }
  private getWysiwygFooterElement(): HTMLElement {
    // A dynamic panel template has no svc-question__content class. Its footer is still the content div's child.
    return this.rootElement?.querySelector(":scope > div > .svc-question__footer") as HTMLElement;
  }
  // A normal panel is selected itself. A dynamic panel template is selected with its parent question.
  private getWysiwygFooterSelectionTarget(): SurveyElement {
    const element = this.surveyElement;
    if (!element?.isPanel || element.isInteractiveDesignElement) return element;
    const parent = (element as PanelModel).parentQuestion;
    if (parent && Serializer.isDescendantOf(parent.getType(), "paneldynamic") && (parent as QuestionPanelDynamicModel).template === element) {
      return parent;
    }
    return element;
  }
  private subscribeWysiwygFooterSelection(): void {
    this.unsubscribeWysiwygFooterSelection();
    const target = this.getWysiwygFooterSelectionTarget();
    if (!target || target === this.surveyElement) return;
    this.wysiwygFooterSelectionTarget = target;
    target.registerFunctionOnPropertyValueChanged("isSelectedInDesigner", () => {
      this.syncWysiwygFooter();
    }, "wysiwygFooterSelected");
  }
  private unsubscribeWysiwygFooterSelection(): void {
    const target = this.wysiwygFooterSelectionTarget;
    this.wysiwygFooterSelectionTarget = undefined;
    if (!target || target.isDisposed) return;
    target.unRegisterFunctionOnPropertyValueChanged("isSelectedInDesigner", "wysiwygFooterSelected");
  }
  protected isWysiwygFooterSelected(isSelected?: boolean): boolean {
    const target = this.getWysiwygFooterSelectionTarget();
    const ownTarget = !target || target === this.surveyElement;
    if (!ownTarget) return !!this.creator?.isElementSelected(target);
    return isSelected !== undefined ? isSelected : !!this.creator?.isElementSelected(this.surveyElement);
  }
  // A dynamic panel template follows its question. Every other footer follows its own element,
  // and only an interactive element can show that footer by being selected itself.
  protected allowsWysiwygFooter(ownTarget: boolean): boolean {
    if (!ownTarget) return true;
    return !!this.surveyElement?.isInteractiveDesignElement;
  }
  protected syncWysiwygFooter(isSelected?: boolean): void {
    if (this.isDisposed) return;
    const target = this.getWysiwygFooterSelectionTarget();
    const ownTarget = !target || target === this.surveyElement;
    const selected = this.isWysiwygFooterSelected(isSelected);
    const show = selected && this.wysiwygMode && this.allowsWysiwygFooter(ownTarget);
    this.getWysiwygFooterAnimation().sync(show);
  }
  protected updateActionsContainer(surveyElement: SurveyElement): void {
    super.updateActionsContainer(surveyElement);
    this.applyWysiwygToolbarState();
    this.updateAddItemActionContainer();
  }
  public getActionById(id: string): Action {
    return super.getActionById(id) || this.addItemActionContainerValue?.getActionById(id);
  }
  public dispose(): void {
    this.wysiwygFooterAnimationValue?.cancel();
    this.wysiwygFooterAnimationValue = undefined;
    this.disposeRatingFooterAdorner();
    const container = this.addItemActionContainerValue;
    this.addItemActionContainerValue = undefined;
    if (container && !container.isDisposed) {
      container.dispose();
    }
    super.dispose();
  }
  protected syncWysiwygSurface(): void { }
  private isWysiwygOptionQuestion(): boolean {
    const element = this.surveyElement;
    if (!element) return false;
    // Image picker inherits the choice base and keeps its own item layout.
    // Ranking inherits checkbox and uses the same item footer, with number circles.
    if (element.isDescendantOf("imagepicker")) return false;
    return element.isDescendantOf("radiogroup") || element.isDescendantOf("checkbox") || element.isDescendantOf("dropdown");
  }
  // A dropdown or tagbox draws None, Other and New in its popup. The question footer is not that list.
  private isWysiwygChoicePopup(): boolean {
    const element = this.surveyElement;
    return !!element && (element.isDescendantOf("dropdown") || element.isDescendantOf("tagbox"));
  }
  private showsAddItemToolbar(): boolean {
    return this.isWysiwygOptionQuestion() && !this.isWysiwygChoicePopup();
  }
  private isRatingQuestion(): boolean {
    return !!this.surveyElement && this.surveyElement.isDescendantOf("rating");
  }
  // Rating +/- stay on the scale outside WYSIWYG. In WYSIWYG they are the question footer.
  private ratingFooterAdornerValue: QuestionRatingAdornerViewModel;
  public get ratingFooterActionContainer(): ActionContainer {
    if (!this.isRatingQuestion()) return undefined;
    if (!this.ratingFooterAdornerValue || this.ratingFooterAdornerValue.isDisposed) {
      this.ratingFooterAdornerValue = new QuestionRatingAdornerViewModel(this.creator, this.surveyElement, null);
      this.ratingFooterAdornerValue.rateActionsContainer.containerCss = "svc-question__rating-actions";
    }
    return this.ratingFooterAdornerValue.rateActionsContainer;
  }
  public get hasRatingFooterActions(): boolean {
    if (!this.isRatingQuestion()) return false;
    return !!this.ratingFooterActionContainer?.hasVisibleActions;
  }
  private disposeRatingFooterAdorner(): void {
    const adorner = this.ratingFooterAdornerValue;
    this.ratingFooterAdornerValue = undefined;
    if (adorner && !adorner.isDisposed) adorner.dispose();
  }
  private isPlainCheckbox(): boolean {
    const element = this.surveyElement;
    return !!element && element.isDescendantOf("checkbox") && !element.isDescendantOf("tagbox");
  }
  private canEnableOptionProperty(question: QuestionSelectBase, propName: string): boolean {
    if ((<any>question)[propName] === true) return false;
    const prop = Serializer.findProperty(question.getType(), propName);
    if (!prop) return false;
    if (!SurveyHelper.isPropertyVisible(question, prop, this.creator)) return false;
    return this.creator.isCanModifyProperty(question, propName);
  }
  private canAddChoice(question: QuestionSelectBase): boolean {
    if (!question || !question.choices) return false;
    const prop = Serializer.findProperty(question.getType(), "choices");
    if (!prop) return false;
    if (!SurveyHelper.isPropertyVisible(question, prop, this.creator)) return false;
    if (!this.creator.isCanModifyProperty(question, "choices")) return false;
    return this.creator.maxChoices < 1 || question.choices.length < this.creator.maxChoices;
  }
  private getNextChoiceTitle(question: QuestionSelectBase): string {
    const nextText = getNextItemText(question.choices);
    if (nextText) return nextText;
    return "" + this.creator.getNextItemValue(question);
  }
  private getAddOptionEntries(): Array<{ id: string, title: string, apply: () => void }> {
    if (!this.isWysiwygOptionQuestion()) return [];
    const question = <QuestionSelectBase>this.surveyElement;
    const entries: Array<{ id: string, title: string, apply: () => void }> = [];
    if (this.canAddChoice(question)) {
      entries.push({
        id: "choice",
        title: this.getNextChoiceTitle(question),
        apply: () => { this.creator.createNewItemValue(question); }
      });
    }
    const specials: Array<{ id: string, prop: string, title: string, checkboxOnly?: boolean }> = [
      { id: "selectAll", prop: "showSelectAllItem", title: "ed.addOptionSelectAll", checkboxOnly: true },
      { id: "none", prop: "showNoneItem", title: "ed.addOptionNone" },
      { id: "other", prop: "showOtherItem", title: "ed.addOptionOther" },
      { id: "refuse", prop: "showRefuseItem", title: "ed.addOptionRefuse" },
      { id: "dontKnow", prop: "showDontKnowItem", title: "ed.addOptionDontKnow" },
    ];
    specials.forEach(item => {
      if (item.checkboxOnly && !this.isPlainCheckbox()) return;
      if (!this.canEnableOptionProperty(question, item.prop)) return;
      entries.push({
        id: item.id,
        title: getLocString(item.title),
        apply: () => { (<any>question)[item.prop] = true; }
      });
    });
    return entries;
  }
  private getAddOptionItemActions(): Array<IAction> {
    return this.getAddOptionEntries().map(entry => new Action({
      id: entry.id,
      title: entry.title,
      action: () => entry.apply()
    }));
  }
  private hasAddOptionItems(): boolean {
    return this.getAddOptionEntries().length > 0;
  }
  private addItemActionContainerValue: ActionContainer;
  public get addItemActionContainer(): ActionContainer {
    if (!this.addItemActionContainerValue) {
      this.addItemActionContainerValue = this.createAddItemActionContainer();
    }
    return this.addItemActionContainerValue;
  }
  private createAddItemActionContainer(): ActionContainer {
    const container = new ActionContainer();
    container.sizeMode = "small";
    // "small" uses the same type size as choice labels. "x-small" is a step smaller.
    container.setActionsAppearance({ style: "brand", mode: "tertiary", size: "small" });
    container.containerCss = "svc-question__add-item";
    container.cssClasses = {
      ...defaultActionBarCss,
      root: "svc-survey-element-toolbar " + defaultActionBarCss.root,
    };
    this.updateAddItemActionContainer(container);
    return container;
  }
  private updateAddItemActionContainer(container: ActionContainer = this.addItemActionContainerValue): void {
    if (!container || container.isDisposed) return;
    const current = container.getActionById("addOptionItem");
    if (this.wysiwygMode && this.showsAddItemToolbar()) {
      if (!current) {
        container.setItems([this.createAddOptionItemAction()]);
      } else {
        current.title = this.creator.getLocString("pe.addNew");
      }
      return;
    }
    if (container.actions.length === 0) return;
    const actions = container.actions.slice();
    container.setItems([]);
    actions.forEach(action => action.dispose());
  }
  private createAddOptionItemAction(): Action {
    const action = this.createDropdownModel({
      actionData: {
        id: "addOptionItem",
        title: this.creator.getLocString("pe.addNew"),
        //iconName: "icon-add_16x16",
        //iconSize: 16,
        visibleIndex: 0,
        enabled: true,
        showTitle: true
      },
      items: [],
      updateListModel: (listModel: ListModel) => {
        listModel.setItems(this.getAddOptionItemActions());
      }
    });
    // A titled dropdown action is renamed to the chosen entry. This button always stays "Add item".
    const listModel = <ListModel>action.popupModel.contentComponentData.model;
    const onSelectionChanged = listModel.onSelectionChanged;
    listModel.onSelectionChanged = (item: Action) => {
      if (onSelectionChanged) onSelectionChanged(item);
      action.title = this.creator.getLocString("pe.addNew");
    };
    action.visible = <any>new ComputedUpdater(() => this.wysiwygMode && this.hasAddOptionItems());
    action.showTitle = true;
    return action;
  }
  private applyWysiwygToolbarState(): void {
    if (!this.isActionContainerCreated) return;
    const container = this.actionContainer;
    if (container.forceIconMode !== this.wysiwygMode) {
      container.setForceIconMode(this.wysiwygMode);
    }
    if (!this.wysiwygMode) return;
    // Converters stay left of the separator. Copy, Required and Delete follow it.
    const left: { [id: string]: number } = { convertTo: 0, convertInputType: 1 };
    const right: { [id: string]: number } = { duplicate: 10, isrequired: 11, delete: 12, settings: 13 };
    let customIndex = 20;
    container.actions.forEach(action => {
      if (left[action.id] !== undefined) {
        action.visibleIndex = left[action.id];
        return;
      }
      if (right[action.id] !== undefined) {
        action.visibleIndex = right[action.id];
        return;
      }
      action.visibleIndex = customIndex++;
    });
    // visibleIndex is applied after the bar was sorted, so sort again or Copy stays left of the separator.
    container.setItems(container.actions);
    const visible = container.actions.filter(action => action.visible !== false);
    let hasPrevious = false;
    let separatorPlaced = false;
    visible.forEach(action => {
      const inLeft = left[action.id] !== undefined;
      action.needSeparator = !inLeft && hasPrevious && !separatorPlaced;
      if (!inLeft) separatorPlaced = true;
      hasPrevious = true;
    });
  }
  protected buildActions(items: Array<Action>): void {
    super.buildActions(items);
    let element = this.surveyElement;
    items.push(this.createConvertToAction());
    const inputTypeConverter = this.createConvertInputType();
    if (!!inputTypeConverter) {
      items.push(inputTypeConverter);
    }
    if (typeof element["isRequired"] !== "undefined" && !!element.getType
      && SurveyHelper.isPropertyVisible(element, Serializer.findProperty(element.getType(), "isRequired"), this.creator)) {
      items.push(this.createRequiredAction());
    }
  }
  protected duplicate(): void {
    setTimeout(() => {
      this.creator.copyQuestion(this.surveyElement, true);
    }, 1);
  }
  addNewQuestion = () => {
    this.creator.addNewQuestionInPage((type) => { }, this.surveyElement instanceof PanelModelBase ? this.surveyElement : null,
      this.currentAddQuestionType || this.creator.defaultAddQuestionType);
  };
  questionTypeSelectorModel = this.creator.getQuestionTypeSelectorModel((type) => { this.currentAddQuestionType = type; }, this.surveyElement);
  public get addNewQuestionText(): string {
    if (!this.currentAddQuestionType && this.creator)
      return this.creator.getLocString("ed.addNewQuestion");
    return !!this.creator ? this.creator.getAddNewQuestionText(this.currentAddQuestionType) : "";
  }
}
