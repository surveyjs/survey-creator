import { Helpers, JsonObject, Serializer, SurveyModel, settings } from "survey-core";
import { SurveyCreatorModel, SurveyHelper } from "survey-creator-core";
import {
  IJournalApplyResult,
  IJournalArrayChangedPayload,
  IJournalArrayItemRemoved,
  IJournalElementConvertedPayload,
  IJournalElementMovedPayload,
  IJournalElementRemovedPayload,
  IJournalElementReorderedPayload,
  IJournalFullSnapshotPayload,
  IJournalPropertyChangedPayload,
  IJournalRecord,
  JournalOp,
  JournalSyncError
} from "./journal-record";
import { deserializeValue, findItemByIdentity, isSerializedSurveyObj, resolveElementContainer, resolveLocator, splitPointer } from "./journal-locator";
import { JournalRecorder } from "./journal-recorder";
import { JournalStackGuard } from "./journal-stack-guard";

export interface IJournalApplyOptions {
  // When `true`, `apply` throws on the first failed record instead of
  // collecting per-record errors. Default is `false`.
  strict?: boolean;
}

// Applies journal records produced by a `JournalRecorder` of another creator
// instance to this creator's survey. Application is idempotent. Undo stacks
// are strictly local: applied records bypass this creator's undo-redo
// entirely (the whole batch runs under the controller's `ignoreChanges`), so
// only the author of a change can undo it - a local undo travels to peers as
// an ordinary inverse record. The bypass also keeps remote values from
// merging into a local typing transaction and from triggering local-edit side
// effects (modified state, autosave). Echo into the journal itself is
// suppressed via `recorder.isApplying` - still required, because some
// `onModified` paths are driven by survey events outside the suppressed
// pipeline (e.g. PAGE_ADDED).
export class JournalApplier {
  // The items inserted by an arrayChanged record -> its seq: an elementMoved record may replace it, see applyElementMoved
  private insertedItems: WeakMap<any, number> = new WeakMap();
  constructor(private creator: SurveyCreatorModel, private recorder: JournalRecorder, private guard?: JournalStackGuard) { }

  public apply(input: IJournalRecord | Array<IJournalRecord> | string, options: IJournalApplyOptions = {}): Array<IJournalApplyResult> {
    const records = this.normalizeInput(input);
    const results: Array<IJournalApplyResult> = [];
    const ctrl = this.creator.undoRedoController;
    const prevIgnoreChanges = !!ctrl && ctrl.ignoreChanges;
    this.recorder.isApplying = true;
    if (!!ctrl) ctrl.ignoreChanges = true;
    // The manager is replaced on every survey rebuild (fullSnapshot) - attach
    // the local-stack guard lazily before each batch.
    if (!!this.guard)this.guard.attach();
    try {
      for (let i = 0; i < records.length; i++) {
        const record = records[i];
        try {
          this.applyRecord(record);
          results.push({ seq: record.seq, success: true });
        } catch(e) {
          if (options.strict) throw e;
          const result: IJournalApplyResult = { seq: record.seq, success: false, error: !!e && e.message ? e.message : "" + e };
          if (!!e && !!e.name) result.errorName = e.name;
          results.push(result);
        }
      }
    } finally {
      if (!!ctrl) ctrl.ignoreChanges = prevIgnoreChanges;
      this.recorder.isApplying = false;
      // The suppressed pipeline is what invalidated the logic-tab cache for
      // remote edits before; reset it so the next local rename does not
      // rewrite expressions from a stale model.
      (<any>this.creator).renameUpdater.clearLogic();
    }
    return results;
  }

  public normalizeInput(input: IJournalRecord | Array<IJournalRecord> | string): Array<IJournalRecord> {
    if (typeof input === "string") {
      const parsed = JSON.parse(input);
      return Array.isArray(parsed) ? parsed : [parsed];
    }
    return Array.isArray(input) ? input : [input];
  }
  private get survey(): SurveyModel {
    return this.creator.survey;
  }
  private applyRecord(record: IJournalRecord): void {
    // Plain in-place mutations: apply() suspends the undo-redo pipeline for
    // the whole batch, so nothing here enters the local undo stack. A
    // fullSnapshot still resets the local undo history - the survey rebuild
    // replaces the undo-redo manager.
    switch(record.op) {
      case JournalOp.PropertyChanged:
        this.applyPropertyChanged(<IJournalPropertyChangedPayload>record.payload);
        break;
      case JournalOp.ArrayChanged:
        this.applyArrayChanged(<IJournalArrayChangedPayload>record.payload, record.seq);
        break;
      case JournalOp.ElementRemoved:
        this.applyElementRemoved(<IJournalElementRemovedPayload>record.payload);
        break;
      case JournalOp.ElementReordered:
        this.applyElementReordered(<IJournalElementReorderedPayload>record.payload);
        break;
      case JournalOp.ElementConverted:
        this.applyElementConverted(<IJournalElementConvertedPayload>record.payload);
        break;
      case JournalOp.ElementMoved:
        this.applyElementMoved(<IJournalElementMovedPayload>record.payload, record.seq);
        break;
      case JournalOp.FullSnapshot:
        this.creator.JSON = (<IJournalFullSnapshotPayload>record.payload).json;
        break;
      default:
        throw new Error("Unknown journal operation: " + (<any>record).op);
    }
  }

  private applyPropertyChanged(payload: IJournalPropertyChangedPayload): void {
    const value = deserializeValue(payload.value);
    // Per-locale localizable target ".../<locProp>/<locale>": set just that
    // locale (localizable properties are leaf strings, so a segment past one
    // can only be a locale). Resolve the owner two segments up.
    const outer = splitPointer(payload.target);
    const inner = splitPointer(outer.container);
    const locOwner: any = resolveLocator(inner.container, this.survey);
    if (!!locOwner && typeof locOwner.getType === "function") {
      const locProp = Serializer.getOriginalProperty(locOwner, inner.key);
      if (!!locProp && locProp.isLocalizable && !!locProp.serializationProperty && !!locOwner[locProp.serializationProperty]) {
        locOwner[locProp.serializationProperty].setLocaleText(outer.key, value);
        return;
      }
    }
    const obj = resolveLocator(outer.container, this.survey);
    if (!obj) throw new Error("Cannot resolve target: " + JSON.stringify(payload.target));
    const prop = Serializer.getOriginalProperty(obj, outer.key);
    // Whole-dictionary change of a localizable property: apply as a per-locale
    // diff via setLocaleText. locStr.setJson would replace the values silently
    // (no change notifications), leaving the receiver's UI rendering stale
    // strings.
    if (!!prop && prop.isLocalizable && !!prop.serializationProperty && !!obj[prop.serializationProperty]) {
      this.applyLocalizableValue(obj[prop.serializationProperty], value);
      return;
    }
    if (!!prop) {
      prop.setValue(obj, value, new JsonObject());
    } else {
      obj[outer.key] = value;
    }
    // The suspended pipeline is what used to force re-rendering of all
    // localizable strings on a locale switch (survey-core itself never calls
    // locStrsChanged for it) - compensate here.
    if (outer.key === "locale" && obj === this.survey) {
      this.creator.updateElementsOnLocaleChanged(obj, "locale");
    }
  }
  private applyLocalizableValue(locStr: any, value: any): void {
    const dict: any = {};
    if (value !== null && value !== undefined) {
      if (typeof value === "object" && !Array.isArray(value)) {
        for (const loc in value) {
          dict[loc] = value[loc];
        }
      } else {
        dict[settings.localization.defaultLocaleName] = value;
      }
    }
    const existing: Array<string> = locStr.getLocales();
    for (let i = 0; i < existing.length; i++) {
      if (dict[existing[i]] === undefined) locStr.setLocaleText(existing[i], undefined);
    }
    for (const loc in dict) {
      const text = Array.isArray(dict[loc]) ? dict[loc].join("\n") : dict[loc];
      if (locStr.getLocaleText(loc) !== text) locStr.setLocaleText(loc, text);
    }
  }
  private applyArrayChanged(payload: IJournalArrayChangedPayload, seq: number): void {
    const array: any = resolveLocator(payload.target, this.survey);
    if (!Array.isArray(array)) throw new Error("Cannot resolve array: " + JSON.stringify(payload.target));
    if (Array.isArray(payload.fullValue)) {
      const items = payload.fullValue.map(item => deserializeValue(item));
      // The old instances are replaced wholesale - local undo entries
      // referencing them are dead from now on.
      if (!!this.guard) {
        for (let i = 0; i < array.length; i++)this.guard.markRemoved(array[i]);
      }
      array.splice.apply(array, (<Array<any>>[0, array.length]).concat(items));
      for (let i = 0; i < items.length; i++)this.ensureFirstRendering(items[i]);
      return;
    }
    for (let i = 0; i < payload.removed.length; i++) {
      const index = this.findRemovedIndex(array, payload.removed[i]);
      if (index > -1)this.removeArrayItem(array, index);
    }
    for (let i = 0; i < payload.added.length; i++) {
      const added = payload.added[i];
      if (this.isItemPresent(array, added.item)) continue;
      const index = added.index >= 0 ? Math.min(added.index, array.length) : array.length;
      if (this.tryMoveExistingElement(payload.target, array, added.item, index)) continue;
      const item = deserializeValue(added.item);
      array.splice(index, 0, item);
      this.restoreName(item, added.item);
      if (!!item && typeof item === "object")this.insertedItems.set(item, seq);
      this.ensureFirstRendering(item);
    }
  }
  // The creator renames an added question whose name another scope has
  private restoreName(item: any, serializedItem: any): void {
    const name = serializedItem?.json?.name;
    if (!name || !item.parent || item.name === name) return;
    if (!this.findInScope(name, SurveyHelper.getNameScope(item))) item.name = name;
  }
  private findInScope(name: string, scope: any): any {
    return [].concat(this.survey.getAllQuestions(false, true), this.survey.getAllPanels(false, true))
      .filter(el => el.name === name && !!el.parent && SurveyHelper.getNameScope(el) === scope)[0];
  }
  // The element a move takes: in its array, or elsewhere in the same name scope as a peer may have moved it meanwhile
  private findMovedElement(from: string, name: string): any {
    const array: any = resolveLocator(from, this.survey);
    const element = Array.isArray(array) ? findItemByIdentity(array, name) : undefined;
    if (!!element) return element;
    for (let path = splitPointer(from).container; !!path; path = splitPointer(path).container) {
      const container: any = resolveElementContainer(path, this.survey);
      if (!!container && !Array.isArray(container)) return this.findInScope(name, SurveyHelper.getNameScope(container));
      // The template is gone together with its question, and so are its names
      if (splitPointer(path).key === "template") return undefined;
    }
    return this.findInScope(name, null);
  }
  private applyElementMoved(payload: IJournalElementMovedPayload, seq: number): void {
    const array: any = resolveLocator(payload.to, this.survey);
    if (!Array.isArray(array)) {
      throw new JournalSyncError("Cannot apply element move: destination array not found: " + JSON.stringify(payload.to));
    }
    // This very record has been applied as an addition: the original takes the place of the copy. The name is checked
    // as every peer numbers its own records.
    const copy = array.filter(item => this.insertedItems.get(item) === seq && item.name === payload.key)[0];
    if (!copy && !!findItemByIdentity(array, payload.key)) return; // already moved - no-op for idempotency
    const existing: any = this.findMovedElement(payload.from, String(payload.key));
    if (!!copy) {
      if (!existing || existing === copy) return;
      this.removeArrayItem(array, array.indexOf(copy));
    }
    if (!existing) {
      throw new JournalSyncError("Cannot apply element move: \"" + payload.key + "\" not found (from " + JSON.stringify(payload.from) + " to " + JSON.stringify(payload.to) + ")");
    }
    const dest: any = resolveElementContainer(splitPointer(payload.to).container, this.survey);
    if (!dest || typeof dest.addElement !== "function") {
      throw new JournalSyncError("Cannot apply element move: destination container not found: " + JSON.stringify(payload.to));
    }
    this.relocateElement(existing, dest, payload.index, array.length);
  }
  private tryMoveExistingElement(target: string, array: Array<any>, serializedItem: any, index: number): boolean {
    // A cross-container move normally travels as a single elementMoved record,
    // but programmatic moves outside an undo transaction (e.g. `q.page = otherPage`
    // in user code - two single-action changes) still produce an "add here" +
    // "remove there" pair of array records. Applying such an add by
    // deserializing a copy would duplicate the element's name while the
    // original still lives in the old container (the creator renames the
    // duplicate on insert) - relocate the existing instance instead, so the
    // receiver reproduces a true move and the element keeps its state.
    if (!isSerializedSurveyObj(serializedItem) || !serializedItem.json) return false;
    const name = serializedItem.json.name;
    if (!name) return false;
    const dest: any = resolveElementContainer(splitPointer(target).container, this.survey);
    if (!dest || typeof dest.addElement !== "function") return false;
    // Another scope has its own element with this name
    const existing: any = this.findInScope(name, SurveyHelper.getNameScope(dest));
    if (!existing) return false;
    const parent: any = existing.parent;
    if (typeof parent.removeElement !== "function" || parent.elements === array) return false;
    this.relocateElement(existing, dest, index, array.length);
    return true;
  }
  private relocateElement(existing: any, dest: any, index: number, arrayLength: number): void {
    // The same move primitives the creator's drag&drop uses (doDrop):
    // isMovingQuestion suppresses onQuestionAdded, so the receiver does not
    // treat the relocation as adding a new question (no unique-name pass, no
    // creator.onQuestionAdded for subscribers).
    const parent: any = existing.parent;
    this.survey.startMovingQuestion();
    try {
      if (!!parent && typeof parent.removeElement === "function") parent.removeElement(existing);
      dest.addElement(existing, Math.min(index, arrayLength));
    } finally {
      this.survey.stopMovingQuestion();
    }
  }
  private findRemovedIndex(array: Array<any>, removed: IJournalArrayItemRemoved): number {
    if (removed.key !== undefined) {
      const item = findItemByIdentity(array, removed.key);
      return array.indexOf(item);
    }
    if (removed.matchJSON !== undefined) {
      for (let i = 0; i < array.length; i++) {
        const item = array[i];
        const json = !!item && typeof item.toJSON === "function" ? { type: item.getType(), json: item.toJSON() } : item;
        if (Helpers.isTwoValueEquals(json, removed.matchJSON)) return i;
      }
    }
    return -1;
  }
  private isItemPresent(array: Array<any>, serializedItem: any): boolean {
    if (isSerializedSurveyObj(serializedItem)) {
      const key = serializedItem.json && (serializedItem.json.name !== undefined ? serializedItem.json.name : serializedItem.json.value);
      if (key !== undefined) return !!findItemByIdentity(array, key);
      return false;
    }
    return array.indexOf(serializedItem) > -1;
  }
  private removeArrayItem(array: Array<any>, index: number): void {
    const item = array[index];
    if (!!this.guard)this.guard.markRemoved(item);
    // Survey elements clean up after themselves (unregister nested questions
    // from the survey, detach from the parent) in delete() - a bare splice
    // would leave stale name registrations behind. This is the same call
    // the creator's own deleteObjectCore uses.
    if (!!item && (item.isPage === true || item.isPanel === true || item.isQuestion === true) && typeof item.delete === "function") {
      item.delete(false);
      const rest = array.indexOf(item);
      if (rest > -1) array.splice(rest, 1);
      return;
    }
    array.splice(index, 1);
  }
  private applyElementRemoved(payload: IJournalElementRemovedPayload): void {
    const element: any = resolveLocator(payload.target, this.survey);
    if (!element) return; // already removed - no-op for idempotency
    if (!!this.guard)this.guard.markRemoved(element);
    if (typeof element.delete === "function") {
      element.delete(false);
      return;
    }
    const parent = element.parent;
    if (!!parent && typeof parent.removeElement === "function") {
      parent.removeElement(element);
    }
  }
  private applyElementReordered(payload: IJournalElementReorderedPayload): void {
    const array: any = resolveLocator(payload.target, this.survey);
    if (!Array.isArray(array)) throw new Error("Cannot resolve array: " + JSON.stringify(payload.target));
    let element = payload.key !== undefined ? findItemByIdentity(array, payload.key) : array[payload.indexFrom];
    if (!element) element = array[payload.indexFrom];
    if (!element) return;
    const from = array.indexOf(element);
    if (from < 0) return;
    array.splice(from, 1);
    array.splice(Math.min(payload.indexTo, array.length), 0, element);
  }
  private applyElementConverted(payload: IJournalElementConvertedPayload): void {
    const existing: any = resolveLocator(payload.target, this.survey);
    // Idempotency: skip only if the element already matches the record exactly.
    // Same type alone is not enough a subtype conversion (e.g. text -> text
    // with a different inputType) keeps the type but changes the JSON.
    if (!!existing && existing.getType() === payload.element.type &&
      JSON.stringify(existing.toJSON()) === JSON.stringify(payload.element.json)) return;
    const newElement: any = deserializeValue(payload.element);
    if (!newElement || typeof newElement.getType !== "function") {
      throw new Error("Cannot rehydrate converted element: " + JSON.stringify(payload.target));
    }
    if (!!existing && !!existing.parent && Array.isArray(existing.parent.elements)) {
      // The conversion replaces the instance - local undo entries referencing
      // the old one are dead from now on.
      if (!!this.guard)this.guard.markRemoved(existing);
      const array = existing.parent.elements;
      const index = array.indexOf(existing);
      array.splice(index, 1);
      array.splice(index, 0, newElement);
      this.ensureFirstRendering(newElement);
      return;
    }
    // The element is gone: insert into the array named by the target's container.
    const { container } = splitPointer(payload.target);
    const array: any = resolveLocator(container, this.survey);
    if (!Array.isArray(array)) {
      throw new Error("Cannot resolve array for converted element: " + JSON.stringify(payload.target));
    }
    const index = payload.index >= 0 ? Math.min(payload.index, array.length) : array.length;
    array.splice(index, 0, newElement);
    this.ensureFirstRendering(newElement);
  }
  // `Page/Panel.addElement()` calls `element.onFirstRendering()` when the
  // container is already painted. We insert with a bare `elements.splice` (an
  // exact index, and idempotency), which goes through `onAddElement`: that one
  // builds the row but never fires the first rendering. A composite's
  // `contentPanel` then keeps `rows === []` - the shell is there, the nested
  // content is not, until some later `addElement`. Match what addElement does.
  // A no-op for the non-element arrays (choices, columns, triggers, ...): their
  // items have neither `parent` nor `onFirstRendering`.
  private ensureFirstRendering(item: any): void {
    const parent: any = !!item ? item.parent : undefined;
    if (!parent || parent.wasRendered !== true) return;
    if (typeof item.onFirstRendering === "function") item.onFirstRendering();
  }
}
