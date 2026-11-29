import { Action, Base, IAction, Question } from "survey-core";
import { SurveyCreatorModel } from "../../../creator-base";
import { getAIPlugin } from "../ai-plugin-host";
import { getLocString } from "../../../editorLocalization";
import { findAIPropertyKind } from "../kinds/property-kinds";
import { isAIElementTarget } from "../tools/scope";
import { SurveyLogicItem } from "../../../components/tabs/logic-items";
import { AIChatPanelModel } from "./ai-chat-panel";

// PROTO: the AI buttons of the strong contexts. Every entry point only builds a target and opens the AI panel.

const aiIcon = "icon-ai-24x24";

export function isAIPanelAvailable(creator: SurveyCreatorModel): boolean {
  const plugin = getAIPlugin(creator);
  return !!plugin && plugin.enabled !== false && !!plugin.serviceUrl && !!plugin.panel;
}
function panelOf(creator: SurveyCreatorModel): AIChatPanelModel {
  return getAIPlugin(creator).panel;
}

// The property grid: a property of a non-expression kind (choices, columns, validators, mask, text, value) gets
// the AI title action; conditions and expressions keep theirs (condition.ts).
export function addAIPropertyTitleAction(creator: SurveyCreatorModel, obj: Base, question: Question, actions: Array<IAction>): void {
  if (!isAIPanelAvailable(creator) || !obj || !question) return;
  const prop: any = (<any>question).property;
  if (!prop) return;
  if (actions.some(a => a.id === "property-grid-expression-assistant" || a.id === "property-grid-ai-property")) return;
  const kind = findAIPropertyKind(obj, prop.name);
  if (!kind) return;
  const propertyName = kind.kind === "mask" ? "maskSettings" : prop.name;
  const action: IAction = {
    id: "property-grid-ai-property",
    iconName: aiIcon,
    iconSize: "auto",
    title: getLocString("aiex.propertyActionTitle"),
    showTitle: false,
    enabled: !question.isReadOnly,
    // the property grid follows the object after Accept (no rebuild: the categories keep their state)
    action: () => { panelOf(creator).openProperty({ obj: obj, propertyName: propertyName, kind: kind.kind }); },
  };
  actions.push(action);
  // a link editor (default / correct answer) has no title: its renderer shows the action next to the link
  if (question.getType() === "linkvalue") (<any>question).extraActions = [action];
}

// The designer: every question, panel and page gets an AI action in its adorner bar (the whole element).
export function addAIElementAction(creator: SurveyCreatorModel, element: any, actions: Array<Action>): void {
  if (!isAIPanelAvailable(creator) || !element || !isAIElementTarget(element)) return;
  if (actions.some(a => a.id === "svc-ai-element")) return;
  actions.push(new Action({
    id: "svc-ai-element",
    iconName: aiIcon,
    iconSize: "auto",
    title: getLocString("aiex.elementActionTitle"),
    showTitle: false,
    visibleIndex: 5,
    // the adorner bar is narrow next to the property grid and the AI panel: keep the AI button out of the "..." menu
    disableHide: true,
    action: () => {
      creator.selectElement(element);
      panelOf(creator).openElement(element);
    },
  }));
}

// The Logic tab: one item (a condition and its actions) is a property-context target of the logicItem kind.
export function openAILogicItem(creator: SurveyCreatorModel, item: SurveyLogicItem): void {
  if (!isAIPanelAvailable(creator)) return;
  panelOf(creator).openProperty({ obj: creator.survey, propertyName: "logicItem", kind: "logicItem", logicItem: item });
}
export function createAILogicRowAction(creator: SurveyCreatorModel, getItem: () => SurveyLogicItem): IAction {
  if (!isAIPanelAvailable(creator)) return undefined;
  return new Action({
    id: "svc-ai-logic-item",
    iconName: aiIcon,
    iconSize: "auto",
    showTitle: false,
    location: "end",
    visibleIndex: 4,
    tooltip: getLocString("aiex.logicItemActionTitle"),
    innerCss: "sl-table__action-button",
    action: () => openAILogicItem(creator, getItem()),
  });
}
export function createAILogicNewAction(creator: SurveyCreatorModel): Action {
  return new Action({
    id: "svd-logic-ai-new",
    title: getLocString("aiex.logicItemNew") + " (AI)",
    tooltip: getLocString("aiex.logicItemActionTitle"),
    component: "sv-action-bar-item",
    visible: isAIPanelAvailable(creator),
    action: () => openAILogicItem(creator, undefined),
  });
}
