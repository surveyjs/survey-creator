import { Action, Base, ComputedUpdater, IAction, Question } from "survey-core";
import { SurveyCreatorModel, SurveyLogicItem } from "survey-creator-core";
import { getAIString } from "../ai-strings";
import { getAIPlugin, getAIServiceUrl } from "../ai-plugin-host";
import type { AIEntryPoint, IAIContextDefinition, IAIContextTarget } from "../ai-contexts";
import { AIChatPanelModel } from "./ai-chat-panel";

// The AI buttons of the plugin. Every entry point builds a target, asks the plugin's visibility pipeline
// (options, the context registry, onContextButtonShowing) and opens the AI panel with the fitting context.

const aiIcon = "icon-ai-24x24";

// what the entry points read from the plugin (CreatorAIPlugin)
interface IAIEntryPointHost {
  panel: AIChatPanelModel;
  enabled: boolean;
  serviceUrl: string;
  createTarget(entryPoint: AIEntryPoint, element?: Base, propertyName?: string, logicItem?: SurveyLogicItem): IAIContextTarget;
  findContext(target: IAIContextTarget): IAIContextDefinition;
  isContextButtonVisible(target: IAIContextTarget): boolean;
}
function hostOf(creator: SurveyCreatorModel): IAIEntryPointHost {
  return <any>getAIPlugin(creator);
}
export function isAIPanelAvailable(creator: SurveyCreatorModel): boolean {
  const plugin = hostOf(creator);
  return !!plugin && plugin.enabled !== false && !!getAIServiceUrl(plugin) && !!plugin.panel;
}
// the target with the current tab (the pipeline runs again when the tab changes)
function visibleUpdater(creator: SurveyCreatorModel, make: () => IAIContextTarget): any {
  return new ComputedUpdater<boolean>(() => {
    const plugin = hostOf(creator);
    return !!plugin && plugin.isContextButtonVisible(make());
  });
}

// The property grid: a property a property context fits (choices, columns, validators, mask, texts, default
// value, a custom context...) gets the AI title action; conditions and expressions keep theirs (condition.ts).
export function addAIPropertyTitleAction(creator: SurveyCreatorModel, obj: Base, question: Question, actions: Array<IAction>): void {
  const plugin = hostOf(creator);
  if (!plugin || !plugin.panel || !obj || !question) return;
  const prop: any = (<any>question).property;
  if (!prop) return;
  if (actions.some(a => a.id === "property-grid-expression-assistant" || a.id === "property-grid-ai-property")) return;
  const entryPoint: AIEntryPoint = question.getType() === "linkvalue" ? "linkEditor" : "propertyTitle";
  const make = () => plugin.createTarget(entryPoint, obj, prop.name);
  const def = plugin.findContext(make());
  // the expression context's button is the released expression assistant's (creator.expressionAssistantProvider)
  if (!def || def.contextType === "expression") return;
  const action: IAction = {
    id: "property-grid-ai-property",
    iconName: aiIcon,
    iconSize: "auto",
    title: getAIString("propertyActionTitle"),
    showTitle: false,
    enabled: !question.isReadOnly,
    visible: visibleUpdater(creator, make),
    // the property grid follows the object after Accept (no rebuild: the categories keep their state)
    action: () => { openAIContext(creator, make()); },
  };
  actions.push(action);
  // a link editor (default / correct answer) has no title: its renderer shows the action next to the link
  if (entryPoint === "linkEditor") {
    // appended: other plugins may add their own actions to the link editor
    const others = ((<any>question).extraActions || []).filter((a: any) => a.id !== action.id);
    (<any>question).extraActions = others.concat([new Action(action)]);
  }
}

// Opens the panel with the context that fits the target now (the button may be older than a registry change).
export function openAIContext(creator: SurveyCreatorModel, target: IAIContextTarget): any {
  const plugin = hostOf(creator);
  if (!plugin || !plugin.panel) return undefined;
  const def = plugin.findContext(target);
  if (!def) return undefined;
  const panel = plugin.panel;
  if (def.contextType === "survey") return panel.open();
  if (def.contextType === "element") {
    creator.selectElement(target.element);
    return panel.openElement(target.element, undefined, undefined, def, target);
  }
  if (def.contextType === "property") {
    const kind = def.propertyKind;
    const propertyName = target.entryPoint === "logicRow" || target.entryPoint === "logicNew" ? "logicItem" :
      kind === "mask" ? "maskSettings" : target.propertyName;
    const obj = target.entryPoint === "logicRow" || target.entryPoint === "logicNew" ? creator.survey : target.element;
    return panel.openProperty({ obj: obj, propertyName: propertyName, kind: <any>kind, logicItem: target.logicItem }, undefined, def, target);
  }
  return undefined;
}

// The designer: every question, panel and page gets an AI action in its adorner bar (the whole element).
export function addAIElementAction(creator: SurveyCreatorModel, element: any, actions: Array<IAction>): void {
  const plugin = hostOf(creator);
  if (!plugin || !plugin.panel || !element) return;
  if (actions.some(a => a.id === "svc-ai-element")) return;
  const make = () => plugin.createTarget("element", element);
  if (!plugin.findContext(make())) return;
  actions.push(new Action({
    id: "svc-ai-element",
    iconName: aiIcon,
    iconSize: "auto",
    title: getAIString("elementActionTitle"),
    showTitle: false,
    visibleIndex: 5,
    visible: visibleUpdater(creator, make),
    // the adorner bar is narrow next to the property grid and the AI panel: keep the AI button out of the "..." menu
    disableHide: true,
    action: () => { openAIContext(creator, make()); },
  }));
}

// The Logic tab: one item (a condition and its actions) is a property-context target of the logicItem kind.
export function openAILogicItem(creator: SurveyCreatorModel, item: SurveyLogicItem): void {
  const plugin = hostOf(creator);
  if (!plugin) return;
  openAIContext(creator, plugin.createTarget(!!item ? "logicRow" : "logicNew", creator.survey, "logicItem", item));
}
export function createAILogicRowAction(creator: SurveyCreatorModel, getItem: () => SurveyLogicItem): IAction {
  const plugin = hostOf(creator);
  if (!plugin || !plugin.panel) return undefined;
  const make = () => plugin.createTarget("logicRow", creator.survey, "logicItem", getItem());
  if (!plugin.findContext(make())) return undefined;
  return new Action({
    id: "svc-ai-logic-item",
    iconName: aiIcon,
    iconSize: "auto",
    showTitle: false,
    location: "end",
    visibleIndex: 4,
    visible: visibleUpdater(creator, make),
    tooltip: getAIString("logicItemActionTitle"),
    innerCss: "sl-table__action-button",
    action: () => openAIContext(creator, make()),
  });
}
export function createAILogicNewAction(creator: SurveyCreatorModel): Action {
  const plugin = hostOf(creator);
  const make = () => plugin.createTarget("logicNew", creator.survey, "logicItem", undefined);
  return new Action({
    id: "svd-logic-ai-new",
    title: getAIString("logicItemNew") + " (AI)",
    tooltip: getAIString("logicItemActionTitle"),
    component: "sv-action-bar-item",
    visible: visibleUpdater(creator, make),
    action: () => openAIContext(creator, make()),
  });
}
