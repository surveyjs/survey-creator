import { Base, JsonObjectProperty, Serializer } from "survey-core";
import type { SurveyCreatorModel, SurveyLogicItem } from "survey-creator-core";
import { AIContextType, AIOperation } from "./protocol/types";
import { aiPropertyKinds, IAIKindCheck, IAIPropertyKindHandler, IAIPropertyTarget } from "./kinds/property-kinds";
import { isAIElementTarget } from "./tools/scope";
import { buildAIChatExamples, buildAISurveyExamples } from "./chat/ai-chat-model";

export { aiMaxInstructionsLength, getAIContextText } from "./ai-context-text";

// The places a button of the AI plugin lives in.
export type AIEntryPoint = "toolbar" | "element" | "propertyTitle" | "linkEditor" | "logicRow" | "logicNew";

// What an entry point is about: the creator's tab, the element (a question, panel, page, column, the survey...) and
// the property.
export interface IAIContextTarget {
  creator: SurveyCreatorModel;
  tab: string;
  entryPoint: AIEntryPoint;
  element?: Base;
  propertyName?: string;
  property?: JsonObjectProperty;
  logicItem?: SurveyLogicItem;
}

// One AI context: where its button shows, what the server talks about (contextType, propertyKind), the suggestions
// of the empty chat and the operations the AI may run. Property contexts also carry their kind's value handling.
export interface IAIContextDefinition {
  name: string;
  contextType: AIContextType;
  propertyKind?: string;
  entryPoints: Array<AIEntryPoint>;
  tabs?: Array<string>;
  priority?: number;
  fits(target: IAIContextTarget): boolean;
  suggestions?(target: IAIContextTarget): Array<string>;
  operations?(target: IAIContextTarget): Array<AIOperation>;
  instructions?: string | ((target: IAIContextTarget) => string);
  placeholder?: string | ((target: IAIContextTarget) => string);
  getValue?(creator: SurveyCreatorModel, target: IAIPropertyTarget): any;
  getKindInfo?(creator: SurveyCreatorModel, target: IAIPropertyTarget): any;
  check?(creator: SurveyCreatorModel, target: IAIPropertyTarget, value: any, tests?: { valid?: Array<string>, invalid?: Array<string> }): IAIKindCheck;
  write?(creator: SurveyCreatorModel, target: IAIPropertyTarget, value: any): void;
  needsVariables?: boolean;
}

// the properties the built-in property:text context fits (widen with ai.contexts.modify("property:text", { fits }))
export const aiTextProperties = ["title", "description", "html", "completedHtml", "completedBeforeHtml", "loadingHtml",
  "placeholder", "requiredErrorText", "navigationTitle", "navigationDescription"];

// The element context's suggestions by type (keys of the AI strings): the closest known type wins.
const elementSuggestionKeys: Array<{ type: string, keys: Array<string> }> = [
  { type: "rating", keys: ["exElementRating1", "exElementRating2"] },
  { type: "slider", keys: ["exElementSlider1", "exElementSlider2"] },
  { type: "matrixdropdownbase", keys: ["exElementMatrixDropdown1", "exElementMatrixDropdown2"] },
  { type: "matrix", keys: ["exElementMatrix1", "exElementMatrix2"] },
  { type: "paneldynamic", keys: ["exElementPanelDynamic1", "exElementPanelDynamic2"] },
  { type: "selectbase", keys: ["exElementChoices1", "exElementChoices2"] },
  { type: "text", keys: ["exElementText1", "exElementText2"] },
];
export function getAIElementSuggestions(element: any): Array<string> {
  if (!element) return [];
  let keys: Array<string>;
  if (element.isPage) keys = ["exElementPage1", "exElementPage2"];
  else if (element.isPanel) keys = ["exElementPanel", "exElementPanel2"];
  else {
    const type = element.getType();
    const found = elementSuggestionKeys.filter(e => e.type === type || Serializer.isDescendantOf(type, e.type))[0];
    keys = !!found ? found.keys : ["exElementQuestion", "exElementQuestion2"];
  }
  return keys.concat(["exElementExplain"]).map(k => "aiex." + k);
}

// custom definitions come before the built-ins unless they say otherwise
export const aiCustomContextPriority = 100;

export class AIContextRegistry {
  private definitions: Array<IAIContextDefinition> = [];
  private order = 0;
  private orders = new Map<IAIContextDefinition, number>();
  // the plugin re-evaluates its buttons
  public onChanged: () => void;

  // same name replaces; a definition without a priority is a custom one (above the built-ins)
  public register(def: IAIContextDefinition, isBuiltIn: boolean = false): IAIContextDefinition {
    if (!def || !def.name) return undefined;
    if (def.priority === undefined) def.priority = isBuiltIn ? 0 : aiCustomContextPriority;
    this.removeByName(def.name);
    this.definitions.push(def);
    this.orders.set(def, this.order++);
    this.changed();
    return def;
  }
  public get(name: string): IAIContextDefinition {
    return this.definitions.filter(d => d.name === name)[0];
  }
  // a shallow merge into the live definition
  public modify(name: string, changes: Partial<IAIContextDefinition>): IAIContextDefinition {
    const def = this.get(name);
    if (!def) return undefined;
    Object.keys(changes || {}).forEach(key => { (<any>def)[key] = (<any>changes)[key]; });
    this.changed();
    return def;
  }
  public remove(name: string): boolean {
    const res = this.removeByName(name);
    if (res)this.changed();
    return res;
  }
  // by priority (higher first), then by registration order
  public getAll(): Array<IAIContextDefinition> {
    return this.definitions.slice().sort((a, b) => (b.priority || 0) - (a.priority || 0) || this.orders.get(a) - this.orders.get(b));
  }
  // the first definition that fits the target: its entry point, its tabs, its fits()
  public find(target: IAIContextTarget, filter?: (def: IAIContextDefinition) => boolean): IAIContextDefinition {
    const all = this.getAll();
    for (let i = 0; i < all.length; i++) {
      const def = all[i];
      if (!!filter && !filter(def)) continue;
      if ((def.entryPoints || []).indexOf(target.entryPoint) < 0) continue;
      if (Array.isArray(def.tabs) && def.tabs.indexOf(target.tab) < 0) continue;
      try {
        if (def.fits(target)) return def;
      } catch(e) {
        continue;
      }
    }
    return undefined;
  }
  // the property-kind handler of a property context (the chat and the tools read and write values through it)
  public findByPropertyKind(kind: string): IAIContextDefinition {
    return this.getAll().filter(d => d.contextType === "property" && d.propertyKind === kind)[0];
  }
  // live definitions: assigning a member is seen at once, but buttons only re-evaluate on notify()
  public notify(): void { this.changed(); }
  private removeByName(name: string): boolean {
    const def = this.get(name);
    if (!def) return false;
    this.definitions.splice(this.definitions.indexOf(def), 1);
    this.orders.delete(def);
    return true;
  }
  private changed(): void {
    if (!!this.onChanged)this.onChanged();
  }
}

// ---------- built-in definitions ----------

const designerOperations: Array<AIOperation> = ["setProperty", "addElement", "removeElement", "moveElement", "select"];

function propertyOf(target: IAIContextTarget): JsonObjectProperty {
  if (!!target.property) return target.property;
  if (!target.element || !target.element.getType || !target.propertyName) return undefined;
  return Serializer.findProperty(target.element.getType(), target.propertyName);
}
function isExpressionProperty(prop: JsonObjectProperty): boolean {
  return !!prop && (prop.type === "condition" || prop.type === "expression");
}
// a Filter Control preset's expression: its variables are the fields of the records the control (presetOwner) filters
function isFilterPresetExpression(target: IAIContextTarget): boolean {
  const el: any = target.element;
  return !!el && typeof el.getType === "function" && el.getType() === "filterpreset" && target.propertyName === "expression" && !!el.presetOwner;
}
// the property kind handler as a definition: the kind's members plus the definition's own
function kindDefinition(kind: IAIPropertyKindHandler, entryPoints: Array<AIEntryPoint>, fits?: (target: IAIContextTarget) => boolean): IAIContextDefinition {
  return {
    name: "property:" + kind.kind,
    contextType: "property",
    propertyKind: kind.kind,
    entryPoints: entryPoints,
    fits: fits || ((target: IAIContextTarget) => {
      const prop = propertyOf(target);
      return !!prop && !isExpressionProperty(prop) && kind.fits(target.element, prop);
    }),
    getValue: kind.getValue,
    getKindInfo: kind.getKindInfo,
    check: kind.check,
    write: kind.write,
    needsVariables: kind.needsVariables,
    // the suggestions of a kind are keys of the AI strings (the chat localizes and fills them)
    suggestions: (target: IAIContextTarget) => kind.examples(target.creator, toPropertyTarget(target, kind.kind)),
    operations: () => ["setProperty", "select"],
  };
}
export function toPropertyTarget(target: IAIContextTarget, kind: string): IAIPropertyTarget {
  return { obj: target.element, propertyName: target.propertyName, kind: <any>kind, logicItem: target.logicItem };
}

export function getBuiltInAIContexts(): Array<IAIContextDefinition> {
  const res: Array<IAIContextDefinition> = [];
  res.push({
    name: "survey",
    contextType: "survey",
    entryPoints: ["toolbar"],
    fits: () => true,
    // by tab, filled with names from the survey (and the selected question)
    suggestions: (target: IAIContextTarget) => buildAISurveyExamples(target.creator),
    operations: (target: IAIContextTarget) => target.tab === "designer" ? designerOperations.slice() :
      target.tab === "logic" || target.tab === "translation" ? ["setProperty", "select"] : ["select"],
  });
  res.push({
    name: "element",
    contextType: "element",
    entryPoints: ["element"],
    fits: (target: IAIContextTarget) => !!target.element && isAIElementTarget(target.element),
    suggestions: (target: IAIContextTarget) => getAIElementSuggestions(target.element),
    // page and panel: everything; a dynamic panel adds to its template; another question: its own properties
    operations: (target: IAIContextTarget) => {
      const el: any = target.element;
      if (!el) return ["select"];
      return el.isPage || el.isPanel || el.getType() === "paneldynamic" ? designerOperations.slice() : ["setProperty", "select"];
    },
  });
  res.push({
    name: "expression",
    contextType: "expression",
    entryPoints: ["propertyTitle"],
    fits: (target: IAIContextTarget) => isExpressionProperty(propertyOf(target)),
    suggestions: (target: IAIContextTarget) => {
      const v = !!target.element ? (<any>target.element)[target.propertyName] : undefined;
      return buildAIChatExamples(target.creator, target.element, target.propertyName, typeof v === "string" ? v : "");
    },
    operations: () => ["setProperty", "select"],
  });
  res.push({
    name: "filter",
    contextType: "filter",
    entryPoints: ["propertyTitle"],
    fits: (target: IAIContextTarget) => isFilterPresetExpression(target),
    operations: () => ["setProperty"],
  });
  aiPropertyKinds.forEach(kind => {
    if (kind.kind === "logicItem") return;
    const entryPoints: Array<AIEntryPoint> = kind.kind === "value" ? ["propertyTitle", "linkEditor"] : ["propertyTitle"];
    const def = kindDefinition(kind, entryPoints);
    // texts: a short whitelist (an AI button on every localizable property was noise, report #4)
    if (kind.kind === "text") {
      const fits = def.fits;
      def.fits = (target: IAIContextTarget) => aiTextProperties.indexOf(target.propertyName) > -1 && fits(target);
    }
    res.push(def);
  });
  const logicKind = aiPropertyKinds.filter(k => k.kind === "logicItem")[0];
  if (!!logicKind) res.push(kindDefinition(logicKind, ["logicRow", "logicNew"], () => true));
  return res;
}
