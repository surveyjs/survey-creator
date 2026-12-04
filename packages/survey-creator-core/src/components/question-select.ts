import {
  Action,
  ActionContainer,
  ComputedUpdater,
  IAction,
  ItemValue,
  ListModel,
  QuestionSelectBase,
  Serializer,
  SurveyElement,
  SurveyTemplateRendererTemplateData
} from "survey-core";
import { SurveyCreatorModel } from "../creator-base";
import { getLocString } from "../editorLocalization";
import { SurveyHelper } from "../survey-helper";
import { getNextItemText } from "../utils/creator-utils";
import { QuestionAdornerViewModel } from "./question";
import { SurveyElementAdornerBase } from "./survey-element-adorner-base";

export class QuestionSelectAdornerViewModel extends QuestionAdornerViewModel {
  // Whether the choices could change when the placeholder items were last
  // evaluated - by the question itself (it recalculates them when its choices
  // or its container change) or on a permissions change the creator reports.
  private optionItemsModifiable: boolean;
  // No initializer: attachElement runs in the base constructor, before the
  // fields of this class are initialized. Created on the first subscription,
  // kept so that remove() gets the same function.
  private permissionsChangedHandler: () => void;

  constructor(
    creator: SurveyCreatorModel,
    surveyElement: SurveyElement,
    templateData: SurveyTemplateRendererTemplateData
  ) {
    super(creator, surveyElement, templateData);
  }

  private canModifyChoices(): boolean {
    return !this.creator.readOnly && this.creator.isCanModifyProperty(this.surveyElement, "choices");
  }
  protected setCanShowOptionItemCallback(): void {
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
    this.creator.onPermissionsChanged.remove(this.permissionsChangedHandler);
    super.detachFromUI();
  }
  protected detachElement(surveyElement: SurveyElement): void {
    if (surveyElement && !!surveyElement["setCanShowOptionItemCallback"]) {
      (<any>surveyElement).setCanShowOptionItemCallback(undefined);
      this.creator.onPermissionsChanged.remove(this.permissionsChangedHandler);
    }
    super.detachElement(surveyElement);
  }
  protected attachElement(surveyElement: SurveyElement): void {
    super.attachElement(surveyElement);
    if (surveyElement && surveyElement.isQuestion && !!surveyElement["setCanShowOptionItemCallback"]) {
      this.optionItemsModifiable = this.canModifyChoices();
      this.setCanShowOptionItemCallback();
      if (!this.permissionsChangedHandler) {
        this.permissionsChangedHandler = () => this.updateOptionItems();
      }
      this.creator.onPermissionsChanged.add(this.permissionsChangedHandler);
    }
  }
  protected onWysiwygModeChanged(): void {
    if (!!this.surveyElement && !!(<any>this.surveyElement)["setCanShowOptionItemCallback"]) {
      this.setCanShowOptionItemCallback();
    }
    super.onWysiwygModeChanged();
  }
  protected isWysiwygOptionQuestion(): boolean {
    const element = this.surveyElement;
    if (!element) return false;
    // Image picker inherits the choice base and keeps its own item layout.
    // Ranking inherits checkbox and uses the same item footer, with number circles.
    if (element.isDescendantOf("imagepicker")) return false;
    return element.isDescendantOf("radiogroup") || element.isDescendantOf("checkbox") || element.isDescendantOf("dropdown");
  }
  // A dropdown or tagbox draws None, Other and New in its popup. The question footer is not that list.
  protected isWysiwygChoicePopup(): boolean {
    const element = this.surveyElement;
    return !!element && (element.isDescendantOf("dropdown") || element.isDescendantOf("tagbox"));
  }
  protected showsAddItemToolbar(): boolean {
    return this.isWysiwygOptionQuestion() && !this.isWysiwygChoicePopup();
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
  protected updateAddItemActionContainer(container: ActionContainer = this.addItemActionContainerValue): void {
    if (!container || container.isDisposed) return;
    const current = container.getActionById("addOptionItem");
    if (this.wysiwygMode && this.showsAddItemToolbar()) {
      if (!current) {
        container.setItems([this.createAddOptionItemAction()]);
      } else if (!this.isRankingQuestion()) {
        current.title = this.creator.getLocString("pe.newItem");
      }
      return;
    }
    if (container.actions.length === 0) return;
    const actions = container.actions.slice();
    container.setItems([]);
    actions.forEach(action => action.dispose());
  }
  private isRankingQuestion(): boolean {
    const element = this.surveyElement;
    return !!element && element.isDescendantOf("ranking");
  }
  private createRankingAddItemAction(): Action {
    return new Action({
      id: "addOptionItem",
      iconName: "icon-add_16x16",
      iconSize: "auto",
      showTitle: true,
      visibleIndex: 0,
      enabled: true,
      innerCss: "svc-item-value-controls__button svc-item-value-controls__add",
      appearance: { size: "x-small", style: "brand", mode: "tertiary" },
      title: new ComputedUpdater(() => this.getRankingAddItemTitle()) as unknown as string,
      visible: new ComputedUpdater(() => {
        const question = <QuestionSelectBase>this.surveyElement;
        return this.wysiwygMode && !!question && this.canAddChoice(question);
      }) as unknown as boolean,
      action: () => {
        const question = <QuestionSelectBase>this.surveyElement;
        if (!question || !this.canAddChoice(question)) return;
        this.creator.createNewItemValue(question);
      }
    });
  }
  // Same text as the new row outside WYSIWYG: the next "Item N".
  private getRankingAddItemTitle(): string {
    const question = <QuestionSelectBase>this.surveyElement;
    if (!question) return "";
    return this.getNextChoiceTitle(question);
  }
  private createAddOptionItemAction(): Action {
    if (this.isRankingQuestion()) return this.createRankingAddItemAction();
    const action = this.createDropdownModel({
      actionData: {
        id: "addOptionItem",
        iconName: "icon-add_16x16",
        title: this.creator.getLocString("pe.newItem"),
        visibleIndex: 0,
        enabled: true,
        showTitle: true
      },
      items: [],
      updateListModel: (listModel: ListModel) => {
        listModel.setItems(this.getAddOptionItemActions());
      }
    });
    // A titled dropdown action is renamed to the chosen entry. This button always stays "New item".
    const listModel = <ListModel>action.popupModel.contentComponentData.model;
    const onSelectionChanged = listModel.onSelectionChanged;
    listModel.onSelectionChanged = (item: Action) => {
      if (onSelectionChanged) onSelectionChanged(item);
      action.title = this.creator.getLocString("pe.newItem");
    };
    action.visible = <any>new ComputedUpdater(() => this.wysiwygMode && this.hasAddOptionItems());
    action.showTitle = true;
    action.iconName = "icon-add_16x16";
    action.iconSize = "auto";
    // The plus from a normal choice row. The title is the new-item label beside it.
    action.innerCss = "svc-item-value-controls__button svc-item-value-controls__add";
    action.appearance = { size: "x-small", style: "brand", mode: "tertiary" };
    return action;
  }
}
