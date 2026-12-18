import { Action, Base, ComputedUpdater, property } from "survey-core";
import { SurveyCreatorModel } from "survey-creator-core";
import { getAIString } from "../ai-strings";
import { fireAIPluginEvent, getAIPlugin, isAIServiceAvailable } from "../ai-plugin-host";
import { AIChatModel, IAIChatEngine, IAIChatTarget } from "./ai-chat-model";
import type { AIEntryPoint, IAIContextDefinition, IAIContextTarget } from "../ai-contexts";

// The tabs the AI panel works in: they show the survey itself (JSON and theme have their own editors).
export const aiChatPanelTabs = ["designer", "logic", "translation", "preview"];

// The docked AI panel: the one AI chat of the creator. It holds one conversation at a time - about the whole survey
// (the toolbar's AI button, contextType "survey"), about one element (the element's AI button, "element"), or about
// one property (the AI button of a property editor: "expression" for conditions, "property" for the other kinds;
// every click starts a new conversation). It stays open across tabs. Framework independent.
export class AIChatPanelModel extends Base {
  @property({ defaultValue: false }) visible: boolean;
  @property() chat: AIChatModel;
  // the engine of new survey conversations (unit tests pass a fake transport)
  public engineFactory: () => IAIChatEngine;
  public toolbarAction: Action;
  constructor(public readonly creator: SurveyCreatorModel) {
    super();
    this.toolbarAction = new Action({
      id: "svc-ai-assistant",
      iconName: "icon-ai-24x24",
      title: getAIString("aiex.chatTitle"),
      tooltip: getAIString("aiex.panelTooltip"),
      showTitle: false,
      // the plugin's visibility pipeline for the toolbar entry point (options, registry, onContextButtonShowing)
      visible: <any>new ComputedUpdater<boolean>(() => {
        const plugin: any = getAIPlugin(this.creator);
        return !!plugin && plugin.isContextButtonVisible(plugin.createTarget("toolbar"));
      }),
      active: <any>new ComputedUpdater<boolean>(() => this.visible),
      action: () => this.toggle(),
    });
  }
  public getType(): string { return "aichatpanelmodel"; }
  public get isAvailable(): boolean {
    const plugin: any = getAIPlugin(this.creator);
    if (!plugin || plugin.enabled === false || !isAIServiceAvailable(plugin)) return false;
    // a tab the options allow, or one where the toolbar button shows (onContextButtonShowing may show it)
    return plugin.isTabAllowed(this.creator.activeTab) || plugin.isContextButtonVisible(plugin.createTarget("toolbar"));
  }
  public get isShown(): boolean { return this.visible && this.isAvailable && !!this.chat; }
  public get title(): string { return getAIString("aiex.chatTitle"); }
  public get closeText(): string { return getAIString("aiex.panelClose"); }

  // the toolbar: shows the current conversation, or starts one about the survey
  public open(): AIChatModel {
    if (!this.isAvailable) return undefined;
    if (!this.chat || this.chat.isDisposed) {
      if (!this.setChat(this.createSurveyChat())) return undefined;
    }
    if (this.chat.isSurveyContext)this.chat.updateSurveyContext();
    this.visible = true;
    return this.chat;
  }
  // a new conversation about the whole survey (the chip's close button of a property conversation)
  public startSurveyConversation(): AIChatModel {
    // "New conversation" and leaving a context: only where the survey assistant's button may show
    if (!this.canOpen(this.targetOf("toolbar"))) return undefined;
    if (!this.setChat(this.createSurveyChat())) return undefined;
    this.visible = true;
    return this.chat;
  }
  // the AI button of an expression editor: always a new conversation about that property - "filter" for a Filter
  // Control preset's expression (its variables are the control's fields), else "expression"
  public openExpression(target: IAIChatTarget, engine?: IAIChatEngine): AIChatModel {
    const contextTarget = this.targetOf("propertyTitle", target.obj, target.propertyName);
    const plugin: any = getAIPlugin(this.creator);
    const def: IAIContextDefinition = !!plugin && !!contextTarget ? plugin.findContext(contextTarget) : undefined;
    const chat = new AIChatModel(this.creator, target, engine, !!def && def.contextType === "filter" ? "filter" : "expression");
    this.setContext(chat, def, contextTarget);
    if (!this.setChat(chat)) return undefined;
    this.visible = true;
    return chat;
  }
  // the AI button of another property editor (choices, validators, a text...) or a Logic tab item: a new
  // conversation about that property, checked by its kind
  public openProperty(target: IAIChatTarget, engine?: IAIChatEngine, context?: IAIContextDefinition, contextTarget?: IAIContextTarget): AIChatModel {
    const chat = new AIChatModel(this.creator, target, engine || (!!this.engineFactory ? this.engineFactory() : undefined), "property");
    this.setContext(chat, context, contextTarget || this.targetOf("propertyTitle", target.obj, target.propertyName, target.logicItem));
    if (!this.setChat(chat)) return undefined;
    this.visible = true;
    return chat;
  }
  // the AI button of a question, panel or page (or "Apply beyond this property"): a conversation about the whole
  // element; text is sent at once
  public openElement(element: Base, text?: string, engine?: IAIChatEngine, context?: IAIContextDefinition, contextTarget?: IAIContextTarget): AIChatModel {
    // also from inside a chat (focus an element, "Apply beyond this property"): only where its button may show
    if (!context && !this.canOpen(contextTarget || this.targetOf("element", element))) return undefined;
    const chat = new AIChatModel(this.creator, { obj: element, propertyName: undefined }, engine || (!!this.engineFactory ? this.engineFactory() : undefined), "element");
    this.setContext(chat, context, contextTarget || this.targetOf("element", element));
    if (!this.setChat(chat)) return undefined;
    this.visible = true;
    if (!!text) chat.send(text);
    return chat;
  }
  // a running request goes on while the panel is closed: its changes land in the survey and stay listed
  public close(): void {
    this.visible = false;
  }
  public toggle(): void {
    if (this.visible)this.close(); else this.open();
  }

  private createSurveyChat(): AIChatModel {
    const chat = new AIChatModel(this.creator, undefined, !!this.engineFactory ? this.engineFactory() : undefined, "survey");
    this.setContext(chat, undefined, this.targetOf("toolbar"));
    return chat;
  }
  private canOpen(target: IAIContextTarget): boolean {
    const plugin: any = getAIPlugin(this.creator);
    return !!plugin && !!target && plugin.isContextButtonVisible(target);
  }
  private targetOf(entryPoint: AIEntryPoint, element?: Base, propertyName?: string, logicItem?: any): IAIContextTarget {
    const plugin: any = getAIPlugin(this.creator);
    return !!plugin ? plugin.createTarget(entryPoint, element, propertyName, logicItem) : undefined;
  }
  // the context definition of the conversation (the registry's first fit when not given): its suggestions,
  // placeholder, operations and instructions
  private setContext(chat: AIChatModel, context: IAIContextDefinition, target: IAIContextTarget): void {
    const plugin: any = getAIPlugin(this.creator);
    if (!context && !!plugin && !!target) context = plugin.findContext(target);
    chat.setContextDefinition(context, target);
  }
  // the plugin's onChatOpening may adjust the examples and the placeholder, or keep the chat from opening
  private setChat(chat: AIChatModel): boolean {
    const creator = this.creator;
    // the plugin's onChatOpening: change the suggestions and the placeholder, narrow the operations, or keep the
    // conversation from starting (allow = false)
    const ctxTarget: any = chat.getContextTarget() || {};
    const target = Object.assign({}, ctxTarget, chat.isSurveyContext ? { element: creator.survey, propertyName: undefined } :
      { element: chat.target.obj, propertyName: chat.target.propertyName });
    const def = chat.contextDefinition;
    const allOps: Array<string> = ["setProperty", "addElement", "removeElement", "moveElement", "select"];
    // every operation the conversation may run on any tab (the survey assistant stays open across tabs)
    let initialOps: Array<string> = allOps;
    if (!!def && typeof def.operations === "function") {
      const base = chat.getContextTarget();
      initialOps = allOps.filter(op => ["designer", "logic", "translation", "preview"].some(tab => {
        const ops = def.operations(Object.assign({}, base, { tab: tab }));
        return Array.isArray(ops) && ops.indexOf(<any>op) > -1;
      }));
    }
    const suggestions = chat.examples.slice();
    const opening: any = {
      context: def, contextType: chat.contextType, propertyKind: chat.isPropertyContext ? chat.target.kind : undefined, target: target,
      suggestions: suggestions, examples: suggestions, operations: initialOps.slice(), placeholder: chat.placeholder, allow: true
    };
    if (fireAIPluginEvent(creator, "onChatOpening", opening)) {
      if (!opening.allow) {
        chat.dispose();
        return false;
      }
      const list = opening.suggestions !== suggestions ? opening.suggestions : opening.examples;
      chat.examples = (list || []).slice(0, 6);
      chat.placeholder = opening.placeholder || chat.placeholder;
      // narrow only: the operations the handler removed stay out for the whole conversation (a survey chat changes
      // tab: the tab's own operations come from the definition at each request)
      if (Array.isArray(opening.operations)) (<any>chat).removedOperations = initialOps.filter(op => opening.operations.indexOf(op) < 0);
    }
    const old = this.chat;
    if (!!old && old !== chat && !old.isDisposed) old.dispose();
    chat.onClose = () => this.close();
    chat.onNewConversation = () => this.startSurveyConversation();
    if (chat.isSurveyContext) {
      chat.onFocusElement = (element: Base) => { this.openElement(element); };
      const update = () => chat.updateSurveyContext();
      creator.onSelectedElementChanged.add(update);
      creator.onActiveTabChanged.add(update);
      chat.addDisposeCallback(() => {
        creator.onSelectedElementChanged.remove(update);
        creator.onActiveTabChanged.remove(update);
      });
      chat.updateSurveyContext();
    } else {
      // a tab switch stops a running request about a property; the conversation stays (UX.md sec. 5 rule 6)
      const onTab = () => chat.stop();
      creator.onActiveTabChanged.add(onTab);
      chat.addDisposeCallback(() => creator.onActiveTabChanged.remove(onTab));
      chat.onLeaveContext = () => this.startSurveyConversation();
      if (!chat.isElementContext) chat.onApplyBeyond = (element: Base, text: string) => { this.openElement(element, text); };
    }
    this.chat = chat;
    return true;
  }
  public dispose(): void {
    if (!!this.chat)this.chat.dispose();
    super.dispose();
  }
}

export function openAISurveyChat(creator: SurveyCreatorModel): AIChatModel {
  const panel: AIChatPanelModel = getAIPlugin(creator)?.panel;
  return !!panel ? panel.open() : undefined;
}
