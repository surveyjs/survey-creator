import {
  Base,
  ItemValue,
  property,
  QuestionSelectBase,
  Serializer,
  JsonObjectProperty,
  DragOrClickHelper,
  Helpers,
  ITargets,
  PanelModelBase,
  Action,
  ComputedUpdater,
  AnimationBoolean,
  ChoiceItem,
  isAnimationEnabled,
  prepareElementForVerticalAnimation,
  cleanHtmlElementAfterAnimation,
  getIdSelector,
  classesToSelector
} from "survey-core";
import { SurveyCreatorModel } from "../creator-base";
import { DragDropChoices } from "survey-core";
import "./item-value.scss";
import { getLocString } from "../editorLocalization";
import { getNextItemText } from "../utils/creator-utils";
import { ICollectionItemAllowOperations } from "../creator-settings";
import { StringEditorConnector } from "./string-editor";
import { ExpandCollapseManager, IExpandCollapseChoice } from "../expand-collapse-manager";
import { SurveyHelper } from "../survey-helper";
import { DomDocumentHelper } from "survey-core";
import { SurveyElementAdornerBase } from "./survey-element-adorner-base";

const specificChoices = {
  "noneItem": "showNoneItem",
  "otherItem": "showOtherItem",
  "selectAllItem": "showSelectAllItem",
  "refuseItem": "showRefuseItem",
  "dontKnowItem": "showDontKnowItem"
};

export class ItemValueWrapperViewModel extends Base implements IExpandCollapseChoice {
  @property({ defaultValue: false }) isNew: boolean;
  @property({ defaultValue: false }) isDragging: boolean;
  @property({ defaultValue: false }) isDragDropGhost: boolean;
  @property({ defaultValue: false }) isDragDropMoveDown: boolean;
  @property({ defaultValue: false }) isDragDropMoveUp: boolean;
  @property({ defaultValue: null }) ghostPosition: string; // need fot image-item-value
  constructor(
    public creator: SurveyCreatorModel,
    public question: QuestionSelectBase,
    public item: ItemValue
  ) {
    super();
    this.item.onExpandPanelAtDesign.add(this.onExpandPanelAtDesign);
    this.item.locText.onStringChanged.add(this.onItemTextChanged);
    this.onItemTextChanged();
    this.updateIsNew(question, item);
    for (let key in specificChoices) {
      this.registerOnPropertyChanged(key, specificChoices[key]);
    }
    if (this.isNew) {
      question.renderedChoicesChangedCallback = () => {
        this.updateNewItemValue();
      };
      this.updateNewItemValue();
    }
    this.dragDropHelper.onGhostPositionChanged.add(
      this.handleDragDropGhostPositionChanged
    );
    this.dragOrClickHelper = new DragOrClickHelper(this.startDragItemValue);

    this.collectionProperty = Serializer.findProperty(question.getType(), this.collectionPropertyName);
    this.updatePermissions();
    this.setupShowPanel();
    // The permissions may change while the item is rendered: the creator
    // tells when to recompute them.
    this.creator.onPermissionsChanged.add(this.onPermissionsChangedHandler);
  }

  private dragOrClickHelper: DragOrClickHelper;
  // Properties, not fields: the rendered row follows them.
  @property() private allowItemOperations: ICollectionItemAllowOperations;
  @property({ defaultValue: true }) protected canTouchItems: boolean;
  private onPermissionsChangedHandler = (): void => this.updatePermissions();
  private updatePermissions(): void {
    const operations: ICollectionItemAllowOperations = { allowDelete: undefined, allowEdit: undefined, allowAdd: undefined, allowDrag: undefined };
    this.creator.onCollectionItemAllowingCallback(this.question.ownerObj || this.question,
      this.collectionProperty,
      this.question.visibleChoices,
      this.item,
      operations
    );
    if (operations.allowDelete === undefined) {
      operations.allowDelete = true;
    }
    if (operations.allowAdd === undefined) {
      operations.allowAdd = true;
    }
    if (operations.allowDrag === undefined) {
      operations.allowDrag = true;
    }
    this.allowItemOperations = operations;
    this.updateIsNewVisibility();
    this.canTouchItems = this.creator.isCanModifyProperty(this.question, "choices");
  }
  private focusCameFromDown: boolean = false;
  private collectionProperty: JsonObjectProperty;

  get canBeDragged(): boolean {
    return !this.isNew && this.question.choices.indexOf(this.item) > -1;
  }
  private isBanStartDrag(pointerDownEvent: PointerEvent): boolean {
    if (!this.isDraggable) return true;
    const isContentEditable = (<HTMLElement>pointerDownEvent.target).getAttribute("contenteditable") === "true";
    return isContentEditable || !this.canBeDragged;
  }
  private updateNewItemValue() {
    if (!this.creator || !this.question || !this.question.newItem) return;
    this.question.newItem.value = this.creator.getNextItemValue(this.question);
    const nextText = getNextItemText(this.question.choices);
    if (nextText) {
      this.question.newItem.text = nextText;
    }
  }
  private registerOnPropertyChanged(itemName: string, propertyName: string): void {
    if (this.question[itemName] === this.item) {
      const question = this.question;
      const item = this.item;
      const updateFromProperty = () => {
        this.updateIsNew(question, item);
      };
      question.registerFunctionOnPropertyValueChanged(propertyName, updateFromProperty);
    }
  }
  private get collectionPropertyName(): string {
    return !!this.item.ownerPropertyName ? this.item.ownerPropertyName : "choices";
  }

  onPointerDown(pointerDownEvent: PointerEvent) {
    if (this.isBanStartDrag(pointerDownEvent)) return true;
    this.dragOrClickHelper.onPointerDown(pointerDownEvent);
    return false;
  }

  startDragItemValue = (pointerDownEvent: PointerEvent, targets: ITargets) => {
    this.dragDropHelper.startDrag(pointerDownEvent, this.item, this.question, targets.currentTarget);
  };

  private get dragDropHelper(): DragDropChoices {
    return this.creator.dragDropChoices;
  }
  private get expandCollapseManager(): ExpandCollapseManager {
    return this.creator.expandCollapseManager;
  }
  public dispose(): void {
    this.creator.onPermissionsChanged.remove(this.onPermissionsChangedHandler);
    super.dispose();
    this.dragDropHelper.onGhostPositionChanged.remove(
      this.handleDragDropGhostPositionChanged
    );
    if (this.item) {
      this.item.onExpandPanelAtDesign.remove(this.onExpandPanelAtDesign);
      this.item.locText.onStringChanged.remove(this.onItemTextChanged);
    }
    if (this.canShowPanel()) {
      this.expandCollapseManager.disposeChoice(this.item, this);
    }
  }

  private getGhostPosition(item: any): string {
    if (this.dragDropHelper.dropTarget !== item) return null;
    return this.dragDropHelper.isBottom ? "bottom" : "top";
  }
  private handleDragDropGhostPositionChanged = () => {
    this.ghostPosition = this.getGhostPosition(this.item);
    this.isDragDropGhost = this.item === this.dragDropHelper.draggedElement;

    if (this.item === this.dragDropHelper.prevDropTarget) {
      this.isDragDropMoveDown = (<any>this.item).isDragDropMoveDown;
      this.isDragDropMoveUp = (<any>this.item).isDragDropMoveUp;
    } else {
      this.isDragDropMoveDown = false;
      this.isDragDropMoveUp = false;
    }
  };
  get isDraggable() {
    return this.allowItemOperations.allowDrag !== false && this.isDraggableItem(this.item);
  }
  public isDraggableItem(item: ItemValue) {
    if (this.creator.readOnly || !this.canTouchItems) return false;
    return this.question.choices.indexOf(item) !== -1;
  }
  private getSpecificProp(model: ItemValueWrapperViewModel): string {
    for (let key in specificChoices) {
      if (model.question[key] === model.item) return specificChoices[key];
    }
    return undefined;
  }

  // add/remove re-check the permissions: they may have changed after the
  // buttons were rendered.
  public add(model: ItemValueWrapperViewModel) {
    if (!model.allowAdd) return;
    const propName = this.getSpecificProp(model);
    if (propName) {
      model.question[propName] = true;
      return;
    }
    this.addNewItem(model.item, model.question, model.creator);
    this.updateIsNew(model.question, model.item);
  }
  public addNewItem(item: ItemValue, question: QuestionSelectBase, creator: SurveyCreatorModel) {
    item.value = "newitem";
    const itemValue = creator.createNewItemValue(question);
    this.updateNewItemValue();
    StringEditorConnector.get(itemValue.locText).setAutoFocus();
  }

  public remove(model: ItemValueWrapperViewModel) {
    if (!model.allowRemove) return;
    const propName = this.getSpecificProp(model);
    if (propName) {
      model.question[propName] = false;
      return;
    }
    const choices = model.question.choices;
    var index = choices.indexOf(model.item);
    if (!this.creator.onCollectionItemDeletingCallback(model.question, this.collectionProperty, choices, model.item)) return;
    var indexToFocus = this.findNextElementIndexToRemove(index);
    model.question.choices.splice(index, 1);
    this.focusNextElementToRemove(indexToFocus);
    this.updateIsNew(model.question, model.item);
  }

  public onFocusOut = (event: any) => {
    this.question["_lastActiveItemValueIndex"] = this.question.choices.indexOf(this.item);
  };
  private findNextElementIndexToRemove(index) {
    let indexToFocus = 0;
    if (this.question.choices.length > 0) {
      if (index < this.question["_lastActiveItemValueIndex"]) {
        indexToFocus = index - 1;
      } else {
        indexToFocus = index;
      }
      if (indexToFocus < 0) indexToFocus = 0;
      if (indexToFocus >= this.question.choices.length - 2) indexToFocus = this.question.choices.length - 2;
    }
    return indexToFocus;
  }
  private focusNextElementToRemove(index) {
    setTimeout(() => {
      const root = this.creator.rootElement?.getRootNode() || DomDocumentHelper.getDocument();
      if (!(root instanceof Document || root instanceof ShadowRoot)) return;
      const el = root.querySelector(getIdSelector(this.question.renderedId));
      if (!el) return;
      const buttons = el.querySelectorAll(".svc-item-value-controls__remove");
      (buttons[index] as HTMLElement)?.focus();
    }, 100
    );
  }
  private updateIsNew(question: QuestionSelectBase, item: ItemValue) {
    this.isNew = !question.isItemInList(item) && !this.isAutoGeneratedItem(item);
    this.updateIsNewVisibility();
  }
  private updateIsNewVisibility(): void {
    if (this.isNew) {
      this.item.setIsVisible(!(this.allowItemOperations?.allowAdd === false));
    }
  }
  protected onFocusAction(event: FocusEvent): void {
    const adorner = this.question.getPropertyValue(SurveyElementAdornerBase.AdornerValueName);
    if (adorner) {
      adorner.select(adorner, event);
    }
  }
  private addActionValue?: Action;
  public get addAction(): Action {
    if (!this.addActionValue) {
      this.addActionValue = new Action({
        id: "add",
        iconName: "icon-add_16x16",
        iconSize: "auto",
        innerCss: "svc-item-value-controls__button svc-item-value-controls__add",
        showTitle: false,
        appearance: { size: "x-small", style: "brand", mode: "tertiary" },
        title: new ComputedUpdater(() => this.tooltip) as unknown as string,
        ariaLabel: new ComputedUpdater(() => this.actionAriaLabel) as unknown as string,
        onFocus: (_, event: FocusEvent) => {
          this.onFocusAction(event);
        },
        action: () => {
          this.add(this);
        }
      });
    }
    return this.addActionValue;
  }
  private removeActionValue?: Action;
  public get removeAction(): Action {
    if (!this.removeActionValue) {
      this.removeActionValue = new Action({
        id: "remove",
        showTitle: false,
        iconName: "icon-remove_16x16",
        innerCss: "svc-item-value-controls__button svc-item-value-controls__remove",
        appearance: { size: "x-small", style: "alert", mode: "tertiary" },
        iconSize: "auto",
        title: new ComputedUpdater(() => this.tooltip) as unknown as string,
        ariaLabel: new ComputedUpdater(() => this.actionAriaLabel) as unknown as string,
        onFocus: (_, event: FocusEvent) => {
          this.onFocusAction(event);
          event.currentTarget.removeEventListener("focusout", this.onFocusOut);
          event.currentTarget.addEventListener("focusout", this.onFocusOut);
        },
        action: () => {
          this.remove(this);
        }
      });
    }
    return this.removeActionValue;
  }
  private expandPanelActionValue?: Action;
  public get expandPanelAction(): Action {
    if (!this.expandPanelActionValue) {
      this.expandPanelActionValue = new Action({
        id: "expandPanel",
        showTitle: false,
        iconName: new ComputedUpdater(() => this.showPanel ? "icon-collapsepanel-16x16" : "icon-expandpanel-16x16") as unknown as string,
        innerCss: "svc-item-value-controls__button svc-item-value-controls__add svc-choice-elements-button",
        appearance: { style: "brand", size: "x-small", mode: "tertiary" },
        iconSize: "auto",
        title: new ComputedUpdater(() => this.expandPanelTooltip) as unknown as string,
        ariaLabel: new ComputedUpdater(() => this.expandPanelAriaLabel) as unknown as string,
        onFocus: (_, event: FocusEvent) => {
          this.onFocusAction(event);
        },
        action: () => {
          this.togglePanel();
        }
      });
    }
    return this.expandPanelActionValue;
  }

  get allowRemove() {
    const minChoices = this.creator.minChoices;
    if (minChoices > 0 && minChoices >= this.question.choices.length) return false;
    const isNew = !this.question.isItemInList(this.item);
    const isAutoGenerated = this.isAutoGeneratedItem(this.item);
    return !this.creator.readOnly && this.canTouchItems && (this.allowItemOperations.allowDelete) && !isNew && !isAutoGenerated;
  }
  get tooltip() {
    return getLocString(this.isNew ? "pe.addItem" : "pe.removeItem");
  }
  get dragTooltip() {
    return getLocString("pe.dragItem");
  }
  get expandPanelTooltip() {
    return getLocString(this.showPanel ? "pe.collapseNestedChoices" : "pe.expandNestedChoices");
  }
  // item.text is not reactive. The None/Other/Select All text belongs to the question,
  // so the item's locText notifies about every text change.
  @property() private itemText: string;
  private onItemTextChanged = (): void => {
    this.itemText = this.item.text;
  };
  get actionAriaLabel(): string {
    return this.getAriaLabel(this.isNew ? "pe.addItemAriaLabel" : "pe.removeItemAriaLabel");
  }
  get expandPanelAriaLabel(): string {
    return this.getAriaLabel(this.showPanel ? "pe.collapseNestedChoicesAriaLabel" : "pe.expandNestedChoicesAriaLabel");
  }
  private getAriaLabel(strName: string): string {
    return this.itemText ? getLocString(strName)["format"](this.itemText) : undefined;
  }
  get allowAdd() {
    const isNew = !this.question.isItemInList(this.item);
    const isAutoGenerated = this.isAutoGeneratedItem(this.item);
    return !this.creator.readOnly && this.canTouchItems && (this.allowItemOperations.allowAdd) && isNew && !isAutoGenerated;
  }
  public select(model: ItemValueWrapperViewModel, event: Event | undefined) {
    if (model.question.inMatrixMode) return;
    model.creator.selectElement(model.question, "choices", false);
    // A choice that is not added yet (the "new item" row, None, Other, Select All): a click on its
    // check box, radio button or ranking marker (index circle, rank button) adds it, as the add button does
    if (model.allowAdd && this.isDecoratorClick(model, event)) {
      model.add(model);
    }
    event && event.stopPropagation();
  }
  private isDecoratorClick(model: ItemValueWrapperViewModel, event: Event | undefined): boolean {
    const target = <HTMLElement>event?.target;
    const cssClasses = model.question.cssClasses || {};
    const decorators = [cssClasses.materialDecorator, cssClasses.itemIndex, cssClasses.itemRankDropdown].filter(css => !!css);
    return !!target && typeof target.closest === "function" && decorators.some(css => !!target.closest(classesToSelector(css)));
  }
  private isAutoGeneratedItem(item: ItemValue): boolean {
    const val = item.value;
    if (!Helpers.isNumber(val)) return false;
    const min = this.question.choicesMin;
    const max = this.question.choicesMax;
    if (!Helpers.isNumber(min) || !Helpers.isNumber(max) || min === max && min === 0) return false;
    return val >= min && val <= max;
  }
  private canShowPanelValue: boolean = undefined;
  public canShowPanel(): boolean {
    if (this.canShowPanelValue === undefined) {
      this.canShowPanelValue = this.calcCanShowPanel();
    }
    return this.canShowPanelValue;
  }
  private calcCanShowPanel(): boolean {
    if (!this.item.supportElements) return false;
    const level = this.creator.maxChoiceContentNestingLevel;
    if (level <= 0) return false;
    if (this.question.isBuiltInChoice(this.item)) return false;
    let parent = this.question.parent;
    let index = 0;
    while(!!parent && index < level && SurveyHelper.isChoiceItemPanel(parent as PanelModelBase)) {
      index++;
      parent = parent.parent;
    }
    return !!parent && index < level;
  }
  @property() private renderedShowPanelValue: boolean;
  private panelAnimationValue?: AnimationBoolean;
  private get panelAnimation(): AnimationBoolean | undefined {
    if (!this.panelAnimationValue && this.question.supportElementsInChoice()) {
      const baseOptions = {
        onBeforeRunAnimation: prepareElementForVerticalAnimation,
        onAfterRunAnimation: cleanHtmlElementAfterAnimation
      };
      const cssClasses = this.question.getCssClassesForCommentPanelAnimation("panel");
      this.panelAnimationValue = new AnimationBoolean({
        getEnterOptions() {
          return { cssClass: cssClasses.onEnter, ...baseOptions };
        },
        getLeaveOptions() {
          return { cssClass: cssClasses.onLeave, ...baseOptions };
        },
        getAnimatedElement: () => {
          return this.question.getWrapperElement()?.querySelector(getIdSelector(this.item.panel.renderedId))?.parentElement?.parentElement as HTMLElement;
        },
        isAnimationEnabled: () => {
          return isAnimationEnabled() && this.creator.animationAllowed;
        },
        getRerenderEvent: () => {
          return this.onElementRerendered;
        },
      }, (val) => this.renderedShowPanelValue = val, () => this.renderedShowPanelValue);
    }
    return this.panelAnimationValue;
  }
  public set renderedShowPanel(val: boolean) {
    if (this.panelAnimation) {
      const panel = (this.item as ChoiceItem).panel;
      panel.forceRenderRows(panel.visibleRows);
      this.panelAnimation.sync(val);
    } else {
      this.renderedShowPanelValue = val;
    }
  }
  public get renderedShowPanel(): boolean {
    return this.renderedShowPanelValue;
  }
  public get showPanel(): boolean {
    return this.getPropertyValue("showPanel", false);
  }
  public set showPanel(val: boolean) {
    if (val && !this.canShowPanel()) return;
    if (val) {
      this.item.panel.onFirstRendering();
    }
    this.expandCollapseManager.setChoicesState(this.item, val, this);
    this.expandCollapse(val);
    this.renderedShowPanel = val;
  }
  public expandCollapse(val: boolean): void {
    this.setPropertyValue("showPanel", val);
  }
  public togglePanel(): void {
    this.showPanel = !this.showPanel;
  }
  private onExpandPanelAtDesign = () => {
    this.showPanel = true;
  };
  private setupShowPanel() {
    const state = this.expandCollapseManager.isChoiceExpanded(this.item);
    if (state) {
      this.showPanel = true;
    }
  }
}
