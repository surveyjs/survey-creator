import {
  ArrayChanges,
  Base,
  JsonObjectProperty,
  LocalizableString,
  LocalizableStrings,
  Serializer,
  SurveyModel
} from "survey-core";
import { EditableObject } from "../../editable-object";
import { SurveyHelper } from "../../survey-helper";

export interface IUndoRedoChange {
  object: any;
  propertyName: string;
  oldValue: any;
  newValue: any;
  // Set for a localizable string change: oldValue/newValue are the texts in this locale
  locale?: string;
}

export class UndoRedoManager {
  constructor() { }
  public onPropertyValueChanged(
    name: string,
    oldValue: any,
    newValue: any,
    sender: Base,
    arrayChanges: ArrayChanges,
    locale?: string
  ) {
    if (EditableObject.isCopyObject(sender)) return;
    if (this.isIgnoring) return;
    if (sender["ignoreUndoRedo"] === true) return;

    let transaction = this._preparingTransaction;
    let action = arrayChanges
      ? new UndoRedoArrayAction(name, sender, arrayChanges)
      : new UndoRedoAction(name, oldValue, newValue, sender, locale);

    if (!transaction) {
      transaction = new Transaction(name);
      transaction.addAction(action);
      this._addTransaction(transaction);
      return;
    }

    transaction.addAction(action);
  }
  public isCorrectProperty(sender: Base, propertyName: string): boolean {
    var prop: JsonObjectProperty = Serializer.getOriginalProperty(sender, propertyName);
    return !!prop && prop.isSerializable;
  }
  public tryMergeTransaction(sender: Base, propertyName: string, newValue: any, locale?: string): boolean {
    if (propertyName === "name") return false; //TODO check on
    // The last transaction is a committed one: a change made while another transaction is being prepared
    // belongs to that one, and a change made by an undo or redo is not an edit
    if (this.transactionCounter > 0 || this._isExecuting) return false;
    const lastTransaction = this._getCurrentTransaction();
    if (!lastTransaction || lastTransaction.actions.length == 0) return false;
    // The last actions may be changes of other locales of the same string (translations cleared with the source text)
    const actions = lastTransaction.actions;
    for (let i = actions.length - 1; i >= 0; i--) {
      const action = actions[i];
      if (!(action instanceof UndoRedoAction) || !action.isPropertyOf(sender, propertyName)) return false;
      // Only the last change of the same locale can take the edit: an older one would be redone before a newer one
      if (action.locale === locale) return action.tryMerge(sender, propertyName, newValue, locale);
    }
    return false;
  }
  private _ignoreChanges = false;
  private _isExecuting = false;
  private _preparingTransaction: Transaction = null;
  private _transactions: Transaction[] = [];
  private _currentTransactionIndex: number = -1;

  public isCopyObject(sender: Base) { }
  private _cutOffTail() {
    if (this._currentTransactionIndex + 1 !== this._transactions.length) {
      this._transactions.length = this._currentTransactionIndex + 1;
    }
  }
  private get isIgnoring(): boolean {
    return this._ignoreChanges || this._isExecuting;
  }
  private _addTransaction(transaction: Transaction) {
    if (transaction.isEmpty()) return;

    this._cutOffTail();
    if (this._transactions[this._currentTransactionIndex] !== transaction) {
      this._transactions.push(transaction);
      this._currentTransactionIndex++;
    }
    this.canUndoRedoCallback();
  }
  private _getCurrentTransaction() {
    const index = this._currentTransactionIndex;
    const currentTransaction = this._transactions[index];
    return currentTransaction;
  }
  private _getNextTransaction() {
    const index = this._currentTransactionIndex;
    const nextTransaction = this._transactions[index + 1];
    return nextTransaction;
  }
  private notifyingTransaction: Transaction;
  private notifyChangesFinished(transaction: Transaction, isUndo: boolean = false, start: number = 0, end?: number) {
    if (transaction.actions.length > start) {
      const prev = this.notifyingTransaction;
      this.notifyingTransaction = transaction;
      try {
        // A change made while the actions are reported joins the transaction (see stopTransaction): it is reported after them
        const actions = transaction.actions;
        let reported = start;
        while(reported < (end ?? actions.length) && !!this.changesFinishedCallback) {
          const count = end ?? actions.length;
          this.changesFinishedCallback(actions.slice(reported, count), isUndo);
          reported = count;
        }
      } finally {
        this.notifyingTransaction = prev;
      }
      // this.changesFinishedCallback(transaction.actions[0].getChanges(isUndo));
    }
  }
  canUndoRedoCallback() { }
  private transactionCounter = 0;
  startTransaction(name: string) {
    if (this.isIgnoring) return;
    this.transactionCounter++;
    if (this._preparingTransaction) return;
    this._preparingTransaction = new Transaction(name);
  }
  stopTransaction() {
    if (this.isIgnoring) return;
    if (this.transactionCounter > 0) {
      this.transactionCounter--;
    }
    if (!this._preparingTransaction || this.transactionCounter > 0) return;
    // A change made while this transaction's changes are reported joins it: the transaction stays open, it is not reported again
    if (this._preparingTransaction === this.notifyingTransaction) return;
    this._addTransaction(this._preparingTransaction);
    if (this.transactionCounter === 0) {
      this.notifyChangesFinished(this._preparingTransaction, false, this._preparingTransaction.movedNamesCount);
    }
    this._preparingTransaction = null;
  }
  // The open transaction has renamed the elements it is about to move to another name scope. The collaboration journal
  // addresses an element by its place and name when a change is reported, so the names are reported before the move,
  // and undone after it.
  public reportMovedNames(): void {
    const transaction = this._preparingTransaction;
    if (!transaction || this.isIgnoring) return;
    transaction.movedNamesCount = transaction.actions.length;
    this.notifyChangesFinished(transaction, false, 0, transaction.movedNamesCount);
  }
  // An undo or redo changes the names of moved elements: it doesn't rewrite expressions, as the move didn't
  public isChangingMovedNames: boolean = false;
  setUndoCallbackForTransaction(callback: () => void) {
    if (!this._preparingTransaction) return;
    this._preparingTransaction.undoCallback = callback;
  }
  public get isProcessingUndoRedo(): boolean {
    return this._isExecuting === true;
  }
  // True while the changes an undo or redo has made are reported (changesFinishedCallback)
  public isFinishingUndoRedo: boolean = false;
  private notifyUndoRedoFinished(transaction: Transaction, isUndo: boolean, start: number, end: number): void {
    this.isFinishingUndoRedo = true;
    try {
      this.notifyChangesFinished(transaction, isUndo, start, end);
    } finally {
      this.isFinishingUndoRedo = false;
    }
  }
  private executeTransaction(transaction: Transaction, isUndo: boolean): void {
    this._currentTransactionIndex += isUndo ? -1 : 1;
    const execute = (start?: number, end?: number): void => {
      this._isExecuting = true;
      this.isChangingMovedNames = end > 0;
      if (isUndo) {
        transaction.rollback(start, end);
      } else {
        transaction.apply(start, end);
      }
      this.isChangingMovedNames = false;
      this._isExecuting = false;
      this.canUndoRedoCallback();
      this.notifyUndoRedoFinished(transaction, isUndo, start, end);
    };
    const count = transaction.movedNamesCount;
    if (count > 0 && !isUndo) execute(0, count);
    execute(count);
    if (count > 0 && isUndo) execute(0, count);
  }
  canUndo() {
    return !!this._getCurrentTransaction();
  }
  undo() {
    if (this._dropInvalidTransactions(true)) return;
    const currentTransaction = this._getCurrentTransaction();
    if (!this.canUndo()) return;
    this.executeTransaction(currentTransaction, true);
  }
  canRedo() {
    return !!this._getNextTransaction();
  }
  redo() {
    if (this._dropInvalidTransactions(false)) return;
    const nextTransaction = this._getNextTransaction();
    if (!this.canRedo()) return;
    this.executeTransaction(nextTransaction, false);
  }
  // Optional validity gate consulted before a transaction is undone/redone.
  // When it returns `false`, undo()/redo() consumes the transaction without
  // executing it (and without notifying changesFinishedCallback) instead of
  // rolling it back / re-applying it. Undefined means every transaction is
  // valid (single-creator behavior is unchanged).
  public isTransactionValidCallback: (transaction: Transaction, isUndo: boolean) => boolean;
  // The transaction the next undo() (isUndo) or redo() would run, without
  // running it; undefined when the stack has nothing in that direction. Lets
  // an `onBeforeUndo`/`onBeforeRedo` handler decide on the step's content.
  public peekTransaction(isUndo: boolean): Transaction {
    return isUndo ? this._getCurrentTransaction() : this._getNextTransaction();
  }
  private _dropInvalidTransactions(isUndo: boolean): boolean {
    if (!this.isTransactionValidCallback) return false;
    let dropped = false;
    let transaction = isUndo ? this._getCurrentTransaction() : this._getNextTransaction();
    while(!!transaction && !this.isTransactionValidCallback(transaction, isUndo)) {
      this._transactions.splice(this._currentTransactionIndex + (isUndo ? 0 : 1), 1);
      if (isUndo)this._currentTransactionIndex--;
      dropped = true;
      transaction = isUndo ? this._getCurrentTransaction() : this._getNextTransaction();
    }
    if (dropped)this.canUndoRedoCallback();
    return dropped;
  }
  suspend() {
    this._ignoreChanges = true;
  }
  resume() {
    this._ignoreChanges = false;
  }
  public changesFinishedCallback: (changes: UndoRedoAction[], isUndo: boolean) => void;
}

export class Transaction {
  constructor(private _name: string) { }

  private _actions: UndoRedoAction[] = [];

  public undoCallback: () => void = () => {};
  // The number of the first actions that are reported and undone apart, see UndoRedoManager.reportMovedNames
  public movedNamesCount: number = 0;

  apply(start: number = 0, end?: number) {
    const actions = this._actions.slice(start, end);
    for (let index = 0; index < actions.length; index++) {
      const action = actions[index];
      action.apply();
    }
  }

  rollback(start: number = 0, end?: number) {
    const actions = this._actions.slice(start, end);
    for (let index = actions.length - 1; index >= 0; index--) {
      const action = actions[index];
      action.rollback();
    }
    if (start === 0)this.undoCallback();
  }

  addAction(action: any) {
    this._actions.push(action);
  }

  isEmpty(): boolean {
    return this._actions.length === 0;
  }

  get actions() {
    return this._actions;
  }
}

export interface IUndoRedoAction {
  apply: () => void;
  rollback: () => void;
  getChanges(): IUndoRedoChange;
  tryMerge(sender: Base, propertyName: string, newValue: any, locale?: string): boolean;
}

export class UndoRedoAction implements IUndoRedoAction {
  static maximumMergeTime = 1000;
  private tickCount: number;
  constructor(
    private _propertyName: string,
    private _oldValue: any,
    private _newValue: any,
    private _sender: Base,
    // A localizable string change: the locale the values are written to, whatever the current locale is
    private _locale?: string
  ) {
    this.tickCount = new Date().getTime();
    if (!!this.stringList)this._newValue = { ...this._newValue };
  }
  // A list of strings (dataList) reports its texts by locale, and the new value is its live storage
  private get stringList(): LocalizableStrings {
    const prop = Serializer.getOriginalProperty(this._sender, this._propertyName);
    const res = this._sender[prop?.serializationProperty];
    return res instanceof LocalizableStrings ? res : undefined;
  }

  apply(): void {
    this.setValue(this._newValue);
  }

  rollback(): void {
    this.setValue(this._oldValue);
  }
  private setValue(value: any): void {
    const locStr = this._locale !== undefined ? this.getLocalizableString() : undefined;
    if (!!locStr) {
      locStr.setLocaleText(this._locale, value);
    } else if (!!this.stringList) {
      const list = this.stringList;
      list.getLocales().concat(Object.keys(value)).forEach(loc => list.setValue(loc, value[loc]));
    } else {
      this._sender[this._propertyName] = value;
    }
  }
  public getLocalizableString(): LocalizableString {
    return this._sender.getLocalizableString(this._propertyName);
  }
  public get locale(): string {
    return this._locale;
  }
  public isPropertyOf(sender: Base, propertyName: string): boolean {
    return sender === this._sender && propertyName === this._propertyName;
  }

  getChanges(isUndo: boolean = false): IUndoRedoChange {
    return {
      object: this._sender,
      propertyName: this._propertyName,
      oldValue: UndoRedoAction.getReportedValue(isUndo ? this._newValue : this._oldValue, this._locale),
      newValue: UndoRedoAction.getReportedValue(isUndo ? this._oldValue : this._newValue, this._locale),
      locale: this._locale
    };
  }
  // A missing text in a locale is reported as an empty one, as the property reports it
  public static getReportedValue(value: any, locale: string): any {
    return locale !== undefined && value === undefined ? "" : value;
  }
  getDeletedElement(isUndo: boolean): any { return undefined; }
  getInsertedElement(isUndo: boolean): any { return undefined; }
  getIndex(): number { return -1; }
  tryMerge(sender: Base, propertyName: string, newValue: any, locale?: string): boolean {
    if (!this.isPropertyOf(sender, propertyName) || locale !== this._locale || newValue == this._oldValue) return false;
    const prop = Serializer.getOriginalProperty(sender, propertyName);
    if (!prop || (prop.type !== "string" && prop.type !== "text")) return false;
    if (new Date().getTime() - this.tickCount > UndoRedoAction.maximumMergeTime) return false;
    this._newValue = newValue;
    return true;
  }
}

export class UndoRedoArrayAction implements IUndoRedoAction {
  private survey: SurveyModel;
  private _index: number = 0;
  private _itemsToAdd: any[] = [];
  private _deletedItems: any[] = [];
  // The elements around the sender: another object is in this place once the sender is disposed.
  // Elements, not names: a rename that is not in the history (a collaborator's one) changes the names.
  private _senderChain: Array<any>;

  constructor(
    private _propertyName: string,
    private _sender: Base,
    arrayChanges: ArrayChanges
  ) {
    this.survey = <SurveyModel>_sender.getSurvey();
    this._index = arrayChanges.index;
    this._itemsToAdd = arrayChanges.itemsToAdd;
    this._deletedItems = arrayChanges.deletedItems;
    this._senderChain = SurveyHelper.getElementChain(_sender);
  }
  apply(): void {
    this.rollback();
  }
  rollback(): void {
    const sender = this.getSenderElement();
    // The sender isn't in the survey anymore. It stays known: the action is still reported and can be redone.
    if (!sender) return;
    this._sender = sender;
    const array = this._sender[this._propertyName];
    const index = this._index;
    const deleteCount = this._itemsToAdd.length;
    const itemsToAdd = this.getItemsToAdd();

    this._deletedItems = array.splice.apply(
      array,
      [index, deleteCount].concat(itemsToAdd)
    );
    this._itemsToAdd = [].concat(itemsToAdd);
  }
  getChanges(): IUndoRedoChange {
    return {
      object: this._sender,
      propertyName: this._propertyName,
      oldValue: this._deletedItems,
      newValue: this._itemsToAdd
    };
  }
  getDeletedElement(isUndo: boolean): any { return this.getMovedElement(this._deletedItems, this._itemsToAdd, isUndo); }
  getInsertedElement(isUndo: boolean): any { return this.getMovedElement(this._itemsToAdd, this._deletedItems, isUndo); }
  getIndex(): number { return this._index; }
  private getMovedElement(items1: any[], items2: any[], isUndo: boolean) : any {
    const items = isUndo ? items2 : items1;
    if (Array.isArray(items) && items.length === 1) return items[0];
    return undefined;
  }
  tryMerge(sender: Base, propertyName: string, newValue: any): boolean {
    return false;
  }
  private getSenderElement(): Base {
    if (!this._sender.isDisposed || !this.survey) return this._sender;
    if (this._sender["isPage"] === true) {
      if (this.survey.pages.length === 0) return this.survey.addNewPage();
      return this.survey.getPageByName(this._sender["name"]);
    }
    if (!SurveyHelper.isPanelOrQuestion(this._sender)) return this._sender;
    const path = this._senderChain.map(el => el.name).filter(name => !!name);
    const inPlace = SurveyHelper.findElementByPath(this.survey, path);
    // An element deeper in the place, in a nested template, has another path
    const isInPlace = !!inPlace && SurveyHelper.getElementPath(inPlace).join("\n") === path.join("\n");
    const res = isInPlace ? inPlace : this.findSingleElement(path[path.length - 1]);
    // The panel of a template and a detail panel have no name, their path ends with the question
    return this._sender["isPanel"] && res?.isQuestion ? res.getPanelInDesignMode() : res;
  }
  // The elements around the sender are disposed too and their names are not known. An element with the sender's name is
  // the right one if there is no other: names are equal in different name scopes.
  private findSingleElement(name: string): any {
    const res = new Set<any>();
    for (let level = SurveyHelper.getInnerElements(this.survey.pages); level.length > 0; level = SurveyHelper.getInnerElements(level)) {
      level.filter(el => el.name === name).forEach(el => res.add(el));
    }
    return res.size === 1 ? Array.from(res)[0] : undefined;
  }
  private getItemsToAdd(): Array<any> {
    const res = [];
    for (let i = 0; i < this._deletedItems.length; i ++) {
      let obj = this._deletedItems[i];
      if (!!obj && obj.isDisposed && obj.getType) {
        const json = obj.toJSON();
        obj = Serializer.createClass(obj.getType());
        obj.fromJSON(json);
      }
      res.push(obj);
    }
    return res;
  }
}
