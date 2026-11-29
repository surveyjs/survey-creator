import { Action, Base, EventBase, property } from "survey-core";
import { SurveyCreatorModel } from "../../creator-base";
import { ICreatorPlugin, IExpressionAssistantTarget } from "../../creator-settings";
import { AIChatPanelModel } from "./chat/ai-chat-panel";
import { openAIChat } from "./chat/ai-chat-model";
import { addAIElementAction, addAIPropertyTitleAction, createAILogicNewAction, createAILogicRowAction, isAIPanelAvailable } from "./chat/ai-entry-points";
import { aiPluginName } from "./ai-plugin-host";

export interface ICreatorAIPluginOptions {
  // the AI server of the Creator AI protocol (PROTOCOL.md); no AI button shows without it
  serviceUrl?: string;
  // a global switch for every AI entry point (default: true)
  enabled?: boolean;
  // the token budget of the context a conversation sends (default: 6000)
  contextTokens?: number;
}

// The AI assistant as a plugin: every AI button, the toolbar action and the docked panel come from here; the
// creator carries no AI code. Registers itself as creator.getPlugin("ai").
//
// ```ts
// const ai = new CreatorAIPlugin(creator, { serviceUrl: "/api/ai" });
// ai.onRequestSending.add((_, o) => { o.headers["Authorization"] = "Bearer ..."; });
// ai.dispose(); // or creator.removePlugin("ai")
// ```
export class CreatorAIPlugin extends Base implements ICreatorPlugin {
  // a background plugin: never the creator's current tab
  public model: Base = undefined;
  public panel: AIChatPanelModel;
  @property({ defaultValue: "" }) serviceUrl: string;
  @property({ defaultValue: true }) enabled: boolean;
  @property({ defaultValue: 6000 }) contextTokens: number;
  // fired before every step is sent to serviceUrl: { request, headers, cancel }
  public onRequestSending: EventBase<CreatorAIPlugin, any> = new EventBase<CreatorAIPlugin, any>();
  // narrows what the AI may do: { restrictions, context, element, propertyName }; widening is ignored
  public onRequestRestrictions: EventBase<CreatorAIPlugin, any> = new EventBase<CreatorAIPlugin, any>();
  // a conversation starts: { contextType, propertyKind, target, examples, placeholder, allow }
  public onChatOpening: EventBase<CreatorAIPlugin, any> = new EventBase<CreatorAIPlugin, any>();
  private unsubscribers: Array<() => void> = [];
  private isPluginDisposed = false;

  constructor(public readonly creator: SurveyCreatorModel, options: ICreatorAIPluginOptions = {}) {
    super();
    this.updateOptions(options);
    // registered first: the panel's computed visibility reads the plugin through creator.getPlugin("ai")
    creator.addPlugin(aiPluginName, this);
    this.panel = new AIChatPanelModel(creator);
    this.addToolbarAction(this.panel.toolbarAction);
    creator.layoutPanels.push({ id: aiPluginName, component: "svc-ai-chat-panel", model: this.panel });
    this.subscribe(creator.onElementGetActions, (_, options) => addAIElementAction(creator, options.element, options.actions));
    this.subscribe(creator.onPropertyEditorUpdateTitleActions, (_, options) => addAIPropertyTitleAction(creator, options.obj, options.editor, options.titleActions));
    // a link editor (default / correct answer) has no title: its action goes into the editor's extraActions
    this.subscribe(creator.onPropertyEditorCreated, (_, options) => {
      if (!!options.editor && options.editor.getType() === "linkvalue") addAIPropertyTitleAction(creator, options.obj, options.editor, []);
    });
    this.subscribe(creator.onLogicGetActions, (_, options) => {
      if (options.kind === "row") {
        const action = createAILogicRowAction(creator, options.getItem);
        if (!!action) options.actions.push(action);
      } else {
        options.actions.push(createAILogicNewAction(creator));
      }
    });
    creator.expressionAssistantProvider = {
      isAvailable: () => isAIPanelAvailable(creator),
      open: (target: IExpressionAssistantTarget) => { openAIChat(creator, target); }
    };
  }
  public getType(): string { return "creatoraiplugin"; }
  public updateOptions(options: ICreatorAIPluginOptions): void {
    if (!options) return;
    if (options.serviceUrl !== undefined)this.serviceUrl = options.serviceUrl;
    if (options.enabled !== undefined)this.enabled = options.enabled;
    if (options.contextTokens !== undefined)this.contextTokens = options.contextTokens;
  }
  public activate(): void { }
  public deactivate(): boolean { return true; }

  private subscribe<T>(event: EventBase<SurveyCreatorModel, T>, handler: (sender: SurveyCreatorModel, options: T) => void): void {
    event.add(handler);
    this.unsubscribers.push(() => event.remove(handler));
  }
  // before the side bar's expand action, where the creator put it when it owned the AI
  private addToolbarAction(action: Action): void {
    const actions = this.creator.toolbar.actions;
    const expand = !!this.creator.sidebar ? this.creator.sidebar.getExpandAction() : undefined;
    const index = !!expand ? actions.indexOf(<any>expand) : -1;
    if (index > -1) actions.splice(index, 0, action); else actions.push(action);
    this.unsubscribers.push(() => {
      const i = this.creator.toolbar.actions.indexOf(action);
      if (i > -1)this.creator.toolbar.actions.splice(i, 1);
    });
  }
  public dispose(): void {
    if (this.isPluginDisposed) return;
    this.isPluginDisposed = true;
    const creator = this.creator;
    this.unsubscribers.forEach(u => u());
    this.unsubscribers = [];
    const panels = creator.layoutPanels;
    for (let i = panels.length - 1; i >= 0; i--) {
      if (panels[i].model === this.panel) panels.splice(i, 1);
    }
    if (!!creator.expressionAssistantProvider && creator.getPlugin(aiPluginName, false) === <any>this) creator.expressionAssistantProvider = undefined;
    if (creator.getPlugin(aiPluginName, false) === <any>this) creator.removePlugin(aiPluginName);
    if (!!this.panel)this.panel.dispose();
    this.panel = undefined;
    this.onRequestSending.clear();
    this.onRequestRestrictions.clear();
    this.onChatOpening.clear();
    super.dispose();
  }
}

export function getCreatorAIPlugin(creator: SurveyCreatorModel): CreatorAIPlugin {
  return <any>creator.getPlugin(aiPluginName, false);
}
