import { Action, Base, ComputedUpdater, property } from "survey-core";
import { SurveyCreatorModel } from "../../creator-base";
import { getLocString } from "../../editorLocalization";
import { AIChatModel, IAIChatEngine } from "./ai-chat-model";

// The tabs the survey assistant works in: they show the survey itself (JSON and theme have their own editors).
export const aiChatPanelTabs = ["designer", "logic", "translation", "preview"];

// The docked AI panel of the toolbar (the survey assistant, contextType "survey"). It stays open across tabs,
// so the author sees the changes in the designer while chatting. Framework independent.
export class AIChatPanelModel extends Base {
  @property({ defaultValue: false }) visible: boolean;
  @property() chat: AIChatModel;
  public engineFactory: () => IAIChatEngine;
  public toolbarAction: Action;
  constructor(public readonly creator: SurveyCreatorModel) {
    super();
    this.toolbarAction = new Action({
      id: "svc-ai-assistant",
      iconName: "icon-ai-24x24",
      title: getLocString("aiex.chatTitle"),
      tooltip: getLocString("aiex.panelTooltip"),
      showTitle: false,
      visible: <any>new ComputedUpdater<boolean>(() => this.isAvailable),
      active: <any>new ComputedUpdater<boolean>(() => this.visible),
      action: () => this.toggle(),
    });
  }
  public getType(): string { return "aichatpanelmodel"; }
  public get isAvailable(): boolean {
    const creator = this.creator;
    return creator.aiEnabled !== false && !!creator.aiServiceUrl && aiChatPanelTabs.indexOf(creator.activeTab) > -1;
  }
  public get isShown(): boolean { return this.visible && this.isAvailable; }
  public get title(): string { return getLocString("aiex.chatTitle"); }
  public get closeText(): string { return getLocString("aiex.panelClose"); }
  public get newConversationText(): string { return getLocString("aiex.newConversation"); }

  public open(): AIChatModel {
    if (!this.isAvailable) return undefined;
    const creator = this.creator;
    if (!this.chat || this.chat.isDisposed) {
      const chat = new AIChatModel(creator, undefined, !!this.engineFactory ? this.engineFactory() : undefined, "survey");
      const update = () => chat.updateSurveyContext();
      creator.onSelectedElementChanged.add(update);
      creator.onActiveTabChanged.add(update);
      chat.addDisposeCallback(() => {
        creator.onSelectedElementChanged.remove(update);
        creator.onActiveTabChanged.remove(update);
      });
      chat.onClose = () => this.close();
      this.chat = chat;
    }
    const opening = { contextType: "survey", target: { element: creator.survey, propertyName: undefined },
      examples: this.chat.examples.slice(), placeholder: this.chat.placeholder, allow: true };
    if (!creator.onAIChatOpening.isEmpty) {
      creator.onAIChatOpening.fire(creator, opening);
      if (!opening.allow) return undefined;
      this.chat.examples = (opening.examples || []).slice(0, 6);
      this.chat.placeholder = opening.placeholder || this.chat.placeholder;
    }
    this.chat.updateSurveyContext();
    this.visible = true;
    return this.chat;
  }
  // a running request goes on: its changes land in the survey and are listed when the panel opens again
  public close(): void {
    this.visible = false;
  }
  public toggle(): void {
    if (this.visible)this.close(); else this.open();
  }
  public dispose(): void {
    if (!!this.chat)this.chat.dispose();
    super.dispose();
  }
}

export function openAISurveyChat(creator: SurveyCreatorModel): AIChatModel {
  const panel: AIChatPanelModel = (<any>creator).aiChatPanel;
  return !!panel ? panel.open() : undefined;
}
