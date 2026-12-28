import { Base, ILocalizableString, ItemValue, JsonObjectProperty, LocalizableString, MatrixCells, SurveyModel } from "survey-core";
import { TranslationGroup, TranslationItem } from "./translation-base";
import { forEachItemValueString, forEachMatrixCell, forEachTranslatableChild, getChoiceElements, isTranslationElement } from "./translation-tree-walk";

// Pairs the localizable strings of a survey with their counterparts in copies of that survey
// (the side-by-side panes render two copies built from the survey JSON). A copy carries no link
// back to the original, so the survey and the copy are walked side by side - the objects of their
// array properties (pages, elements, choices, columns, ...) by index, a named element by its name
// when the index does not match, the elements of a choice (choices[].elements) in the copy's choice
// at the same index - and the strings of every pair of objects are paired. Only the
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
      .map(copy => TranslationCopiesMap.pairRoot(realRoot.obj, copy));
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
  private static pairRoot(realRoot: Base, copy: SurveyModel): Map<ILocalizableString, ILocalizableString> {
    const res = new Map<ILocalizableString, ILocalizableString>();
    const root = <any>realRoot;
    const copyRoot = root instanceof SurveyModel ? copy : (root.isPage ? copy.getPageByName(root.name) : undefined);
    TranslationCopiesMap.pairObjects(root, copyRoot, res);
    return res;
  }
  private static isSameType(real: any, copy: any): boolean {
    return !!real && !!copy && typeof real.getType === "function" && typeof copy.getType === "function" &&
      real.getType() === copy.getType();
  }
  private static pairObjects(real: Base, copy: any, res: Map<ILocalizableString, ILocalizableString>): void {
    if (!TranslationCopiesMap.isSameType(real, copy)) return;
    // The array the objects of one property are looked up in, read once per property.
    let copyArrayProp: JsonObjectProperty;
    let copyArray: Array<any>;
    const getCopyArray = (prop: JsonObjectProperty): Array<any> => {
      if (copyArrayProp !== prop) {
        copyArrayProp = prop;
        copyArray = Array.isArray(copy[prop.name]) ? copy[prop.name] : undefined;
      }
      return copyArray;
    };
    forEachTranslatableChild(real, {
      onStrings: (props: Array<JsonObjectProperty>): void => TranslationCopiesMap.pairStrings(real, copy, props, res),
      onItemValues: (prop: JsonObjectProperty, items: Array<ItemValue>): void => {
        const copyItems = getCopyArray(prop);
        if (!copyItems) return;
        forEachItemValueString(items, {
          onText: (item: ItemValue, index: number): boolean => {
            const copyItem = copyItems[index];
            if (!TranslationCopiesMap.isSameType(item, copyItem)) return false;
            res.set(item.locText, copyItem.locText);
            return true;
          },
          onStrings: (item: ItemValue, props: Array<JsonObjectProperty>, index: number): void =>
            TranslationCopiesMap.pairStrings(item, copyItems[index], props, res)
        });
      },
      // The element of the copy's choice at the same index: the same element index, then the name.
      onChoiceElement: (prop: JsonObjectProperty, item: ItemValue, itemIndex: number, element: Base, elementIndex: number): void => {
        const copyItems = getCopyArray(prop);
        const copyItem = !!copyItems ? copyItems[itemIndex] : undefined;
        if (!TranslationCopiesMap.isSameType(item, copyItem)) return;
        TranslationCopiesMap.pairElement(element, getChoiceElements(copyItem), elementIndex, res);
      },
      onObject: (prop: JsonObjectProperty, obj: any, index: number): void => {
        const copyItems = getCopyArray(prop);
        if (!copyItems) return;
        TranslationCopiesMap.pairElement(obj, copyItems, index, res);
      },
      onCells: (prop: JsonObjectProperty, cells: MatrixCells): void => {
        const copyCells = <MatrixCells>copy[prop.name];
        if (!copyCells || copyCells.isEmpty) return;
        forEachMatrixCell(real, cells, (rowValue: any, row: ItemValue, column: any, columnIndex: number, locStr: LocalizableString) => {
          const copyColumn = (<any>copy).columns[columnIndex];
          const copyLocStr = !!copyColumn ? copyCells.getCellDisplayLocText(rowValue, copyColumn) : undefined;
          if (!!copyLocStr) res.set(locStr, copyLocStr);
        });
      }
    });
  }
  private static pairElement(obj: any, copyItems: Array<any>, index: number, res: Map<ILocalizableString, ILocalizableString>): void {
    let copyItem = copyItems[index];
    // A named element is looked up by its name if the arrays do not line up.
    if (isTranslationElement(obj) && !!copyItem && copyItem.name !== obj.name) {
      copyItem = copyItems.filter((el: any) => !!el && el.name === obj.name)[0];
    }
    TranslationCopiesMap.pairObjects(obj, copyItem, res);
  }
  private static pairStrings(real: any, copy: any, props: Array<JsonObjectProperty>, res: Map<ILocalizableString, ILocalizableString>): void {
    props.forEach((prop: JsonObjectProperty) => {
      if (!prop.serializationProperty) return;
      const realLocStr = real[prop.serializationProperty];
      const copyLocStr = copy[prop.serializationProperty];
      if (!!realLocStr && !!copyLocStr) res.set(realLocStr, copyLocStr);
    });
  }
}
