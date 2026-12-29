import { Action, ArrayChanges, Base, ComputedUpdater, property, EventBase, ILocalizableStringChange } from "survey-core";
import { SurveyCreatorModel } from "../../creator-base";
import { IUndoRedoChange, UndoRedoAction, UndoRedoManager } from "./undo-redo-manager";
import { notShortCircuitAnd } from "../../utils/utils";

export class UndoRedoController extends Base {
  private undoAction: Action;
  private redoAction: Action;
  public ignoreChanges: boolean;

  private onSurveyPropertyValueChangedCallback(
    name: string,
    oldValue: any,
    newValue: any,
    sender: Base,
    arrayChanges: ArrayChanges,
    locChange?: ILocalizableStringChange
  ) {
    if (this.ignoreChanges || !this.undoRedoManager || !this.undoRedoManager.isCorrectProperty(sender, name)) {
      return;
    }
    // A localizable string change is recorded with the texts of the locale it changed
    const locale = !!locChange ? locChange.locale : undefined;
    if (!!locChange) {
      oldValue = locChange.oldValue;
      newValue = locChange.newValue;
    }
    const canUndoRedoMerge = this.undoRedoManager.tryMergeTransaction(sender, name, newValue, locale);
    if (!canUndoRedoMerge) {
      this.undoRedoManager.startTransaction(name + " changed");
      this.undoRedoManager.onPropertyValueChanged(
        name,
        oldValue,
        newValue,
        sender,
        arrayChanges,
        locale
      );
      this.creator.updateElementsOnLocaleChanged(sender, name);
      this.creator.updateConditionsOnNameChanged(sender, name, oldValue);
      this.undoRedoManager.stopTransaction();
    } else {
      this.creator.notifySurveyPropertyChanged({
        name: name,
        target: sender,
        oldValue: UndoRedoAction.getReportedValue(oldValue, locale),
        newValue: UndoRedoAction.getReportedValue(newValue, locale)
      });
    }
  }

  constructor(private creator: SurveyCreatorModel) {
    super();
    this.updateSurvey();
  }
  @property() public undoRedoManager: UndoRedoManager = undefined;
  public updateSurvey(): void {
    const surveyModel = this.creator.survey;
    if (!!surveyModel) {
      surveyModel.onPropertyValueChangedCallback = (
        name: string,
        oldValue: any,
        newValue: any,
        sender: Base,
        arrayChanges: ArrayChanges,
        locChange?: ILocalizableStringChange
      ) => {
        this.onSurveyPropertyValueChangedCallback(
          name,
          oldValue,
          newValue,
          sender,
          arrayChanges,
          locChange
        );
      };
    }
    this.undoRedoManager = new UndoRedoManager();
    this.undoRedoManager.changesFinishedCallback = (actions: UndoRedoAction[], isUndo: boolean) => {
      if (this.notifySurveyMoveItem(actions, isUndo)) return;
      let reportedActions: UndoRedoAction[] = [];
      for (let i = actions.length - 1; i >= 0; i--) {
        if (!!actions[i]) reportedActions.push(actions[i]);
      }
      // The collaboration journal addresses an object by its name or value after the change: an undo or redo
      // reports a name or value change before the changes of the object it has renamed
      if (this.undoRedoManager.isFinishingUndoRedo) {
        const isRename = (action: UndoRedoAction): boolean => {
          const propertyName = action.getChanges(isUndo).propertyName;
          return propertyName === "name" || propertyName === "value";
        };
        reportedActions = reportedActions.filter(action => isRename(action)).concat(reportedActions.filter(action => !isRename(action)));
      }
      reportedActions.forEach(action => {
        const changes = action.getChanges(isUndo);
        // The collaboration journal records a localizable string change by lastChangedLoc: the action's own locale
        const locStr = changes.locale !== undefined ? action.getLocalizableString() : undefined;
        if (!!locStr) locStr.lastChangedLoc = changes.locale;
        this.creator.notifySurveyPropertyChanged({
          name: changes.propertyName,
          target: changes.object,
          oldValue: changes.oldValue,
          newValue: changes.newValue
        });
      });
    };
    this.undoRedoManager.canUndoRedoCallback = () => {
      this.updateUndeRedoActions();
    };
    this.updateUndeRedoActions();
  }
  private notifySurveyMoveItem(actions: UndoRedoAction[], isUndo: boolean): boolean {
    if (actions.length !== 2) return false;
    const act1 = actions[0];
    const act2 = actions[1];
    if (!act1 || !act2) return false;
    const changes1 = act1.getChanges(isUndo);
    const changes2 = act2.getChanges(isUndo);
    if (changes1.object !== changes2.object || changes1.propertyName !== changes2.propertyName) return false;
    const act1Del = act1.getDeletedElement(isUndo);
    const act1Ins = act1.getInsertedElement(isUndo);
    const act2Del = act2.getDeletedElement(isUndo);
    const act2Ins = act2.getInsertedElement(isUndo);
    if (act1Del === act1Ins || (act1Del !== act2Ins && act1Ins !== act2Del)) return false;
    const indexFrom = act1Del ? act1.getIndex() : act2.getIndex();
    const indexTo = act1Ins ? act1.getIndex() : act2.getIndex();
    if (indexFrom === indexTo && !!act1Del && !!act2Ins && !act1Ins && !act2Del) {
      this.creator.notifySurveyItemConverted(!isUndo ? act2Ins : act1Del, !isUndo ? act1Del : act2Ins);
    } else {
      this.creator.notifySurveyItemMoved({
        arrayName: changes1.propertyName,
        parent: changes1.object,
        element: act1Del ? act1Del : act1Ins,
        indexFrom: !isUndo ? indexFrom : indexTo,
        indexTo: !isUndo ? indexTo : indexFrom
      });
    }
    return true;
  }
  private selectElementAfterUndo() {
    this.selectElementAfterUndoCore(this.creator.selectedElement);
  }
  private selectElementAfterUndoCore(obj: Base) {
    // Outside the Designer (for example, in the Translations tab) the selection follows the survey, but the focus stays in the tab
    const focus = this.creator.activeTab === "designer";
    if (
      !!obj &&
      !obj.isDisposed &&
      !!obj.getSurvey() &&
      (!this.creator.isObjQuestion(obj) || !!obj["parent"])
    ) {
      this.creator.selectElement(obj, undefined, focus);
      return;
    }
    this.creator.selectElement(this.creator.survey, undefined, focus);
  }
  // The tabs that show the Undo and Redo buttons. The Theme tab has its own undo stack and buttons
  private isUndoRedoTab(): boolean {
    const tab = this.creator.activeTab;
    return tab === "designer" || tab === "translation";
  }
  public undo() {
    if (!this.undoRedoManager) return;
    this.undoRedoManager.suspend();
    const canUndo = this.undoRedoManager.canUndo();
    var options = { canUndo: canUndo, allow: canUndo };
    this.onBeforeUndo.fire(this.creator, options);
    this.creator.onBeforeUndo.fire(this.creator, options);
    if (options.allow) {
      this.undoRedoManager.undo();
      this.selectElementAfterUndo();
    }
    this.undoRedoManager.resume();
  }
  public redo() {
    if (!this.undoRedoManager) return;
    const canRedo = this.undoRedoManager.canRedo();
    const options = { canRedo: canRedo, allow: canRedo };
    this.onBeforeRedo.fire(this.creator, options);
    this.creator.onBeforeRedo.fire(this.creator, options);
    if (options.allow) {
      const item = this.undoRedoManager.redo();
      this.selectElementAfterUndo();
    }
  }
  startTransaction(name: string = "") {
    this.undoRedoManager && this.undoRedoManager.startTransaction(name);
  }
  stopTransaction() {
    this.undoRedoManager && this.undoRedoManager.stopTransaction();
  }

  public createActions() {
    const items: Array<Action> = [];
    this.undoAction = new Action({
      id: "action-undo",
      css: "sv-action--action-undo",
      iconName: "icon-undo",
      iconSize: "auto",
      locTitleName: "ed.undo",
      showTitle: false,
      visible: <any>new ComputedUpdater(() => this.isUndoRedoTab()),
      // In the mobile footer, the separator follows the Designer's tab buttons; the Translations tab has none
      needSeparator: <any>new ComputedUpdater<boolean>(() => {
        return notShortCircuitAnd(this.creator.isMobileView, this.creator.activeTab === "designer");
      }),
      action: () => this.undo()
    });
    this.redoAction = new Action({
      id: "action-redo",
      css: "sv-action--action-redo",
      iconName: "icon-redo",
      iconSize: "auto",
      locTitleName: "ed.redo",
      showTitle: false,
      visible: <any>new ComputedUpdater(() => this.isUndoRedoTab()),
      action: () => this.redo()
    });
    items.push(this.undoAction);
    items.push(this.redoAction);
    this.updateUndeRedoActions();
    return items;
  }
  private updateUndeRedoActions() {
    if (!!this.undoAction) {
      this.undoAction.enabled = this.undoRedoManager.canUndo();
      this.redoAction.enabled = this.undoRedoManager.canRedo();
    }
  }

  /**
   * The event is called before undo happens.
   * options.canUndo a boolean value. It is true by default. Set it false to hide prevent undo operation.
   */
  public onBeforeUndo: EventBase<SurveyCreatorModel, any> = new EventBase<SurveyCreatorModel, any>();
  /**
    * The event is called before redo happens.
    * options.canRedo a boolean value. It is true by default. Set it false to hide prevent redo operation.
    */
  public onBeforeRedo: EventBase<SurveyCreatorModel, any> = new EventBase<SurveyCreatorModel, any>();
}
