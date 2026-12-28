import { Base, ItemValue, JsonObjectProperty, LocalizableString, MatrixCells, PanelModel, Serializer, SurveyModel, settings as surveySettings } from "survey-core";

// One walk over the objects of a survey that hold translatable strings. The translation tree
// (TranslationGroup) builds its groups and items from it, and the copies map (TranslationCopiesMap)
// pairs the same objects with their copies in the side-by-side panes. A new rule goes here, so the
// two cannot drift apart.

// A page, a panel or a question: an element with a name of its own.
export function isTranslationElement(obj: any): boolean {
  return !!obj && (!!obj.isPage || !!obj.isPanel || !!obj.isQuestion);
}
// The question whose template an element belongs to: a dynamic panel, a matrix with a detail panel.
function getTemplateOwner(element: any): any {
  let root = element;
  while(!!root.parent) root = root.parent;
  const owner = root.selectedElementInDesign;
  return owner !== root ? owner : undefined;
}
// The name of an element. The names in different templates repeat ("name" in two dynamic panels), so an
// element of a template has the names of the template owners before its own.
const templateOwnerSeparator = "\n";
function getElementKeyName(element: any): string {
  const owner = getTemplateOwner(element);
  return !!owner ? getElementKeyName(owner) + templateOwnerSeparator + element.name : element.name;
}
// The key of the survey or of an element, by its name (see getElementKeyName): "survey", "page:<name>",
// "panel:<name>", "question:<name>". It stays the same for a copy of the element (the side-by-side
// panes) and for an element that was replaced (an undo, a JSON reload). Undefined for any other object.
export function getTranslationElementKey(obj: any): string {
  if (!obj) return undefined;
  if (obj instanceof SurveyModel) return "survey";
  if (obj.isPage) return "page:" + obj.name;
  if (obj.isPanel) return "panel:" + getElementKeyName(obj);
  if (obj.isQuestion) return "question:" + getElementKeyName(obj);
  return undefined;
}
// The survey object a getTranslationElementKey key stands for.
export function getTranslationElementByKey(survey: SurveyModel, key: string): Base {
  if (!key || !survey) return undefined;
  if (key === "survey") return survey;
  const index = key.indexOf(":");
  const type = key.substring(0, index);
  const name = key.substring(index + 1);
  if (type === "page") return survey.getPageByName(name);
  const isPanel = type === "panel";
  const element = <any>(isPanel ? survey.getPanelByName(name) : survey.getQuestionByName(name));
  if (!!element && getTranslationElementKey(element) === key) return element;
  // The survey does not find the elements of a template by name. The includeDesignTime flag lists them.
  const elements = <Array<any>>(isPanel ? survey.getAllPanels(false, true) : survey.getAllQuestions(false, true));
  return elements.filter(el => getTranslationElementKey(el) === key)[0];
}
// A panel among the elements of a choice (choices[].elements), at any depth.
function isInChoicePanel(panel: any): boolean {
  for (let parent = panel.parent; !!parent; parent = parent.parent) {
    if (!!parent["choiceItem"]) return true;
  }
  return false;
}
// survey.getAllPanels() with the panels nested in choices. Not getAllPanels(false, false, true): it
// builds the rows of every page, which the designer defers until a page renders, and lists the panels
// of the dynamic panel items and of the opened detail panels as well. The includeDesignTime flag adds
// the panels of the dynamic panel templates, so only the ones in choices are taken from that list.
export function getAllTranslationPanels(survey: SurveyModel): Array<PanelModel> {
  const nestedPanels = survey.getAllPanels(false, true).filter(isInChoicePanel);
  return <Array<PanelModel>>survey.getAllPanels().concat(nestedPanels);
}
// The questions and panels of a choice's panel (choices[].elements). Empty for an item value that
// is not a choice, for a choice of a question that does not support elements in choices (the
// dropdown, the tagbox, the ranking: survey-core does not render them and getAllQuestions does
// not list them, though getQuestionByName finds them), for a choice that has no panel and for an
// empty one. Read through createdPanel: the panel getter (and item.elements, which reads it)
// creates the panel and links it to the survey.
export function getChoiceElements(item: any): Array<Base> {
  if (!item || !item.supportElements) return [];
  const panel = <PanelModel>item.createdPanel;
  return !!panel ? <Array<Base>><any>panel.elements : [];
}

// Choices, rows, rate values, ...: the tree lists an item value's strings, not its own arrays.
export function isItemValueArray(val: any): boolean {
  return !!val && Array.isArray(val) && val.length > 0 && !!val[0] &&
    !!val[0]["getType"] && !!val[0]["setData"] && !!val[0]["setLocText"];
}
function isTranslatableString(prop: JsonObjectProperty): boolean {
  return !prop.readOnly && prop.visible && prop.isSerializable && prop.isLocalizable;
}
// Only an array property can hold the objects of the tree: reading every other property runs its
// getter (and its default value lookup) for nothing. survey-core flags the arrays ("xxx[]" types,
// baseClassName); a custom property may be declared without the flag.
function isTranslatableArray(prop: JsonObjectProperty): boolean {
  return prop.isSerializable !== false && (prop.isArray || prop.isCustom);
}
// The localizable string properties of an object. No property getter is read: the tree filters
// the list further (empty strings, onTranslationStringVisibility) before it reads the strings.
export function getTranslatableStringProperties(obj: Base): Array<JsonObjectProperty> {
  return Serializer.getPropertiesByObj(obj).filter(prop => isTranslatableString(prop));
}

export interface IItemValueStringsVisitor {
  // The item's text. It is listed whatever the flags of the "text" property: an item without a
  // text is shown by its value. Returns false to skip the item's other strings.
  onText(item: ItemValue, index: number): boolean;
  // The item's translatable string properties (the text among them, unless it is hidden or
  // read-only). Read only for an item onText kept.
  onStrings(item: ItemValue, props: Array<JsonObjectProperty>, index: number): void;
}
export function forEachItemValueString(items: Array<ItemValue>, visitor: IItemValueStringsVisitor): void {
  items.forEach((item: ItemValue, index: number) => {
    if (visitor.onText(item, index)) {
      visitor.onStrings(item, getTranslatableStringProperties(item), index);
    }
  });
}

export interface ITranslationTreeVisitor {
  // The object's own localizable string properties (see getTranslatableStringProperties), all at
  // once and before anything else.
  onStrings(props: Array<JsonObjectProperty>): void;
  // A non-empty array of item values (see forEachItemValueString). Their own arrays are never
  // read: a getter there creates the object it returns (a choice's panel).
  onItemValues(prop: JsonObjectProperty, items: Array<ItemValue>): void;
  // A question or a panel of a choice's panel (see getChoiceElements), right after the array
  // of item values the choice belongs to, choice by choice, element by element. The internal
  // choice panel itself is not reported: it has no strings of its own (its JSON is the elements).
  onChoiceElement(prop: JsonObjectProperty, item: ItemValue, itemIndex: number, element: Base, elementIndex: number): void;
  // An object of any other non-empty array (a page, an element, a column, a validator, ...).
  onObject(prop: JsonObjectProperty, obj: Base, index: number): void;
  // The cells of a single matrix, after the arrays. Empty cells are reported as well.
  onCells(prop: JsonObjectProperty, cells: MatrixCells): void;
}
// The children of one object, in the order the tree lists them. The walk does not recurse: a
// visitor goes down by calling it again for an object it gets.
export function forEachTranslatableChild(obj: Base, visitor: ITranslationTreeVisitor): void {
  if (!obj || typeof obj.getType !== "function") return;
  const strings = new Array<JsonObjectProperty>();
  const arrays = new Array<JsonObjectProperty>();
  const cells = new Array<JsonObjectProperty>();
  Serializer.getPropertiesByObj(obj).forEach(prop => {
    if (isTranslatableString(prop)) strings.push(prop);
    if (isTranslatableArray(prop)) arrays.push(prop);
    if (prop.type === "cells") cells.push(prop);
  });
  visitor.onStrings(strings);
  arrays.forEach(prop => {
    const value = obj[prop.name];
    if (!Array.isArray(value) || value.length === 0) return;
    if (isItemValueArray(value)) {
      visitor.onItemValues(prop, value);
      value.forEach((item: ItemValue, itemIndex: number) => {
        getChoiceElements(item).forEach((element: Base, elementIndex: number) =>
          visitor.onChoiceElement(prop, item, itemIndex, element, elementIndex));
      });
      return;
    }
    value.forEach((child: any, index: number) => {
      if (!!child && !!child.getType) visitor.onObject(prop, child, index);
    });
  });
  cells.forEach(prop => {
    const value = obj[prop.name];
    if (!!value) visitor.onCells(prop, value);
  });
}
// The cell texts of a single matrix that has any: the default row first (row is undefined),
// then every row, column by column.
export function forEachMatrixCell(matrix: any, cells: MatrixCells,
  callback: (rowValue: any, row: ItemValue, column: any, columnIndex: number, locStr: LocalizableString) => void): void {
  if (!cells || cells.isEmpty) return;
  const visitRow = (rowValue: any, row: ItemValue): void => {
    matrix.columns.forEach((column: any, columnIndex: number) => {
      const locStr = cells.getCellDisplayLocText(rowValue, column);
      if (!!locStr) callback(rowValue, row, column, columnIndex, locStr);
    });
  };
  visitRow(surveySettings.matrix.defaultRowName, undefined);
  matrix.rows.forEach((row: ItemValue) => visitRow(row.value, row));
}
