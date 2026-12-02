import { Base, ILocalizableString, JsonObjectProperty, LocalizableString, Serializer, SurveyModel, settings as surveySettings } from "survey-core";
import { TranslationGroup, TranslationItem } from "./translation-base";

// Pairs the localizable strings of a survey with their counterparts in copies of that survey
// (the side-by-side panes render two copies built from the survey JSON). A copy carries no link
// back to the original, so the survey and the copy are walked side by side - the objects of their
// array properties (pages, elements, choices, columns, ...) by index, a named element by its name
// when the index does not match - and the strings of every pair of objects are paired. Only the
// strings of the translation tree are kept, keyed by object identity.
//
// The first copy is the editable one: its strings are the ones a UI forwards back to the survey,
// so they are the only ones mapped in the copy -> item direction.
export class TranslationCopiesMap {
  private byEditableCopy = new Map<ILocalizableString, TranslationItem>();
  private byRealLocStr = new Map<ILocalizableString, Array<ILocalizableString>>();

  public build(realRoot: TranslationGroup, editableCopy: SurveyModel, ...copies: Array<SurveyModel>): void {
    this.clear();
    if (!realRoot) return;
    const copyStrings = [editableCopy].concat(copies)
      .filter(copy => !!copy)
      .map(copy => TranslationCopiesMap.pairStrings(realRoot.obj, copy));
    realRoot.allLocItems.forEach((item: TranslationItem) => {
      const res = new Array<ILocalizableString>();
      copyStrings.forEach((strings: Map<ILocalizableString, ILocalizableString>, index: number) => {
        const copyLocStr = strings.get(item.locString);
        if (!copyLocStr) return;
        if (index === 0 && editableCopy) {
          this.byEditableCopy.set(copyLocStr, item);
        }
        res.push(copyLocStr);
      });
      if (res.length > 0) {
        this.byRealLocStr.set(item.locString, res);
      }
    });
  }
  public clear(): void {
    this.byEditableCopy = new Map<ILocalizableString, TranslationItem>();
    this.byRealLocStr = new Map<ILocalizableString, Array<ILocalizableString>>();
  }
  // The translation item of the survey behind a string of the editable copy.
  public getItemByEditableCopy(copyLocStr: ILocalizableString): TranslationItem {
    return !!copyLocStr ? this.byEditableCopy.get(copyLocStr) : undefined;
  }
  public getEditableCopies(): Array<ILocalizableString> {
    const res = new Array<ILocalizableString>();
    this.byEditableCopy.forEach((_: TranslationItem, copy: ILocalizableString) => res.push(copy));
    return res;
  }
  public getCopies(realLocStr: ILocalizableString): Array<ILocalizableString> {
    return !!realLocStr ? this.byRealLocStr.get(realLocStr) : undefined;
  }
  public getEditableCopy(realLocStr: ILocalizableString): ILocalizableString {
    const copies = this.getCopies(realLocStr);
    return !!copies ? copies.filter(copy => this.byEditableCopy.has(copy))[0] : undefined;
  }
  // A string the map does not know is a sign that the trees drifted apart (an element was added
  // or removed) - the caller rebuilds the copies then.
  public hasReal(realLocStr: ILocalizableString): boolean {
    return !!this.getCopies(realLocStr);
  }
  // Pushes the survey string's whole JSON (every locale) into its copies. Returns false when the
  // string is not mapped, so a caller can use it as the drift check as well.
  public mirrorIntoCopies(realLocStr: ILocalizableString): boolean {
    const copies = this.getCopies(realLocStr);
    if (!copies) return false;
    const json = (<LocalizableString>realLocStr).getJson();
    copies.forEach(copy => {
      (<LocalizableString>copy).setJson(json);
      // A LocalizableStrings (a text question's dataList) has no strChanged: its setJson notifies.
      if (typeof (<any>copy).strChanged === "function") (<LocalizableString>copy).strChanged();
    });
    return true;
  }
  // The strings of the survey object (the tree root: the survey or a page) paired with those of
  // the copy.
  private static pairStrings(realRoot: Base, copy: SurveyModel): Map<ILocalizableString, ILocalizableString> {
    const res = new Map<ILocalizableString, ILocalizableString>();
    const root = <any>realRoot;
    const copyRoot = root instanceof SurveyModel ? copy : (root.isPage ? copy.getPageByName(root.name) : undefined);
    TranslationCopiesMap.pairObjects(root, copyRoot, res);
    return res;
  }
  // The same objects and properties a translation tree reads (TranslationGroup.fillItems): the
  // localizable strings of an object, the objects of its array properties and its matrix cells, and
  // only the strings of a choice - a choice's own arrays (its nested elements) are not read, as their
  // getters create the objects (a choice panel).
  private static pairObjects(real: any, copy: any, res: Map<ILocalizableString, ILocalizableString>, isItemValue: boolean = false): void {
    if (!real || !copy || typeof real.getType !== "function" || typeof copy.getType !== "function") return;
    if (real.getType() !== copy.getType()) return;
    Serializer.getPropertiesByObj(real).forEach((prop: JsonObjectProperty) => {
      if (prop.isSerializable === false) return;
      if (prop.isLocalizable && !!prop.serializationProperty) {
        const realLocStr = real[prop.serializationProperty];
        const copyLocStr = copy[prop.serializationProperty];
        if (!!realLocStr && !!copyLocStr) res.set(realLocStr, copyLocStr);
      } else if (isItemValue) {
        return;
      } else if (prop.type === "cells") {
        TranslationCopiesMap.pairCells(real, copy, prop, res);
      } else if (prop.isArray || prop.isCustom) {
        TranslationCopiesMap.pairArrays(real[prop.name], copy[prop.name], res);
      }
    });
  }
  private static pairArrays(real: any, copy: any, res: Map<ILocalizableString, ILocalizableString>): void {
    if (!Array.isArray(real) || !Array.isArray(copy)) return;
    if (TranslationCopiesMap.isItemValueArray(real)) {
      real.forEach((item: any, index: number) => TranslationCopiesMap.pairObjects(item, copy[index], res, true));
      return;
    }
    real.forEach((item: any, index: number) => {
      let copyItem = copy[index];
      // A named element is looked up by its name if the arrays do not line up.
      const isElement = !!item && (item.isQuestion || item.isPanel || item.isPage);
      if (isElement && !!copyItem && copyItem.name !== item.name) {
        copyItem = copy.filter((el: any) => !!el && el.name === item.name)[0];
      }
      TranslationCopiesMap.pairObjects(item, copyItem, res);
    });
  }
  // The test of TranslationGroup.isItemValueArray.
  private static isItemValueArray(val: Array<any>): boolean {
    const item = val[0];
    return !!item && !!item.getType && !!item.setData && !!item.setLocText;
  }
  // The cell texts of a single matrix (the cells property): the default row and every row, by column
  // (see TranslationGroup.createMatrixCellsGroupCore).
  private static pairCells(real: any, copy: any, prop: JsonObjectProperty, res: Map<ILocalizableString, ILocalizableString>): void {
    const realCells = real[prop.name];
    const copyCells = copy[prop.name];
    if (!realCells || !copyCells || realCells.isEmpty || !Array.isArray(real.columns) || !Array.isArray(copy.columns)) return;
    const rows = [surveySettings.matrix.defaultRowName].concat((real.rows || []).map((row: any) => row.value));
    real.columns.forEach((column: any, index: number) => {
      const copyColumn = copy.columns[index];
      if (!copyColumn) return;
      rows.forEach((row: any) => {
        const realLocStr = realCells.getCellDisplayLocText(row, column);
        const copyLocStr = copyCells.getCellDisplayLocText(row, copyColumn);
        if (!!realLocStr && !!copyLocStr) res.set(realLocStr, copyLocStr);
      });
    });
  }
}
