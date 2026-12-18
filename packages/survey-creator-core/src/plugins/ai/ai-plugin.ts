import { Action, Base, EventBase, property, Serializer, SurveyModel } from "survey-core";
import { SurveyCreatorModel, ICreatorPlugin, IExpressionAssistantTarget, SurveyLogicItem } from "survey-creator-core";
import { AIChatPanelModel } from "./chat/ai-chat-panel";
import { openAIChat } from "./chat/ai-chat-model";
import { addAIElementAction, addAIPropertyTitleAction, createAILogicNewAction, createAILogicRowAction } from "./chat/ai-entry-points";
import { aiPluginName } from "./ai-plugin-host";
import { AILocalStepClient, AIPromptEventBase, AIStepClient, mergeAIPrompts, SurveyAIPlugin } from "survey-core/ai";
import type { AIPromptBundle, AIPromptSet, IAIStepClient, ISurveyAIPluginOptions } from "survey-core/ai";
import { AIContextRegistry, AIEntryPoint, getBuiltInAIContexts, IAIContextDefinition, IAIContextTarget } from "./ai-contexts";

export interface ICreatorAIPluginOptions {
  // the AI server of the SurveyJS AI protocol (survey-ai-server): it builds the prompts, the creator sends its contexts
  serviceUrl?: string;
  // the prompts ([surveyCorePrompts, creatorPrompts] of survey-core/ai/prompts and survey-creator-core/ai/prompts): the
  // creator builds them and onPrompt sends them to the application's model; they win over serviceUrl. No AI button
  // shows without serviceUrl or prompts with an onPrompt handler, and none for a context type the prompts lack
  prompts?: AIPromptBundle | Array<AIPromptBundle>;
  // a global switch for every AI entry point (default: true)
  enabled?: boolean;
  // the token budget of the context a conversation sends (default: 6000)
  contextTokens?: number;
  // true: every context; or a list of context names ("survey", "element", "expression", "property:itemvalues") and
  // context types ("property" = every property context)
  contexts?: boolean | Array<string>;
  // the tabs any AI button shows in (default: designer, logic, translation, preview)
  tabs?: Array<string>;
  // the elements whose buttons show (element adorners and their property editors): class names (descendants
  // included; "survey" for the survey's own properties) or a function
  elements?: Array<string> | ((element: Base) => boolean);
  // the properties whose buttons show: { className: [propertyNames] } (descendant classes included) or a function
  properties?: { [className: string]: Array<string> } | ((obj: Base, propertyName: string) => boolean);
}

export interface IAIContextButtonShowingEvent {
  context: IAIContextDefinition;
  contextType: string;
  propertyKind: string;
  entryPoint: AIEntryPoint;
  tab: string;
  element: Base;
  propertyName: string;
  visible: boolean;
}
export interface IAIChatOpeningEvent {
  context: IAIContextDefinition;
  contextType: string;
  propertyKind: string;
  // the entry point's target, with element and propertyName (the survey for the toolbar's conversation)
  target: IAIContextTarget;
  // the suggestions of the empty chat (max 6); examples is the same list (the PROTO 2 name)
  suggestions: Array<string>;
  examples: Array<string>;
  // the operations the AI may run in this conversation; a handler may only remove some
  operations: Array<string>;
  placeholder: string;
  allow: boolean;
}

export const aiDefaultTabs = ["designer", "logic", "translation", "preview"];
// the entry points that belong to an element (the elements / properties options filter them)
const elementEntryPoints: Array<AIEntryPoint> = ["element", "propertyTitle", "linkEditor"];
const propertyEntryPoints: Array<AIEntryPoint> = ["propertyTitle", "linkEditor"];

// The AI assistant as a plugin: every AI button, the toolbar action and the docked panel come from here; the
// creator carries no AI code. Registers itself as creator.getPlugin("ai").
//
// ```ts
// const ai = new CreatorAIPlugin(creator, { serviceUrl: "/api/ai", tabs: ["designer"], elements: ["dropdown"] });
// ai.contexts.modify("element", { suggestions: t => ["Make it shorter"] });
// ai.dispose(); // or creator.removePlugin("ai")
// ```
export class CreatorAIPlugin extends Base implements ICreatorPlugin {
  // a background plugin: never the creator's current tab
  public model: Base = undefined;
  public panel: AIChatPanelModel;
  public readonly contexts: AIContextRegistry = new AIContextRegistry();
  @property({ defaultValue: "" }) serviceUrl: string;
  @property({ defaultValue: true }) enabled: boolean;
  @property({ defaultValue: 6000 }) contextTokens: number;
  // bumped by every change of the options or the registry: the buttons' visibility re-evaluates
  @property({ defaultValue: 0 }) visibilityVersion: number;
  // fired before every step is sent to serviceUrl: { request, headers, cancel }
  public onRequestSending: EventBase<CreatorAIPlugin, any> = new EventBase<CreatorAIPlugin, any>();
  // raised with the prompt of every model call when the plugin has prompts: send it to a model and pass the model's
  // tool calls (or an error text) to callback. Without a handler the creator offers no AI
  public readonly onPrompt: AIPromptEventBase<CreatorAIPlugin> = new AIPromptEventBase<CreatorAIPlugin>();
  // narrows what the AI may do: { restrictions, context, element, propertyName }; widening is ignored
  public onRequestRestrictions: EventBase<CreatorAIPlugin, any> = new EventBase<CreatorAIPlugin, any>();
  // a conversation starts: { context, contextType, propertyKind, target, suggestions, operations, placeholder, allow };
  // operations can only narrow, allow = false keeps the conversation from starting
  public onChatOpening: EventBase<CreatorAIPlugin, IAIChatOpeningEvent> = new EventBase<CreatorAIPlugin, IAIChatOpeningEvent>();
  // the last word on every AI button, each time an entry point builds or re-evaluates it (cheap: no suggestions here).
  // visible = false hides it; visible = true shows one the options hid, if a context definition fits the target.
  // (adding or removing a handler re-evaluates the buttons)
  public onContextButtonShowing: EventBase<CreatorAIPlugin, IAIContextButtonShowingEvent> =
    this.addEvent<CreatorAIPlugin, IAIContextButtonShowingEvent>(() => this.refresh());
  private pluginOptions: ICreatorAIPluginOptions = {};
  private promptSet: AIPromptSet;
  private previewPlugin: SurveyAIPlugin;
  private provider: any;
  private unsubscribers: Array<() => void> = [];
  private isPluginDisposed = false;

  constructor(public readonly creator: SurveyCreatorModel, options: ICreatorAIPluginOptions = {}) {
    super();
    // every built-in context goes through the same register call a developer uses
    getBuiltInAIContexts().forEach(def => this.contexts.register(def, true));
    this.contexts.onChanged = () => this.refresh();
    // adding or removing an onPrompt handler shows or hides the AI buttons
    this.onPrompt.onCallbacksChanged = () => this.refresh();
    this.updateOptions(options);
    // one AI plugin per creator: a second one replaces the first
    const previous: any = creator.getPlugin(aiPluginName, false);
    if (!!previous && previous !== this && typeof previous.dispose === "function") previous.dispose();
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
    // a Filter Control in Preview asks AI through this plugin's AI server or prompts
    this.subscribe(creator.onSurveyInstanceCreated, (_, options) => {
      if (options.area === "preview-tab")this.attachToPreview(options.survey);
    });
    // adorners the designer built before the plugin existed get its button
    creator.refreshElementActions();
    this.provider = creator.expressionAssistantProvider = {
      isAvailable: (target?: { obj: Base, propertyName: string }) => {
        if (!target) return this.enabled !== false && this.isServiceAvailable();
        return this.isContextButtonVisible(this.createTarget("propertyTitle", target.obj, target.propertyName));
      },
      open: (target: IExpressionAssistantTarget) => { openAIChat(creator, target); }
    };
  }
  public getType(): string { return "creatoraiplugin"; }
  public get options(): ICreatorAIPluginOptions { return this.pluginOptions; }
  // a shallow merge; every AI button re-evaluates at once. A mistake in the prompt bundles throws before anything changes
  public updateOptions(options: ICreatorAIPluginOptions): void {
    if (!options) return;
    const promptSet = options.prompts === undefined ? this.promptSet : !!options.prompts ? mergeAIPrompts(options.prompts) : undefined;
    this.pluginOptions = Object.assign({}, this.pluginOptions, options);
    this.promptSet = promptSet;
    if (options.serviceUrl !== undefined)this.serviceUrl = options.serviceUrl;
    if (options.enabled !== undefined)this.enabled = options.enabled;
    if (options.contextTokens !== undefined)this.contextTokens = options.contextTokens;
    this.refresh();
  }
  // true: the plugin has prompts - the prompt is built here and onPrompt sends it
  public get isLocal(): boolean {
    return !!this.promptSet;
  }
  // an AI server, or prompts with an onPrompt handler
  public isServiceAvailable(): boolean {
    return this.isLocal ? !this.onPrompt.isEmpty : !!this.serviceUrl;
  }
  // the prompts have the context type (an AI server answers for its own)
  public hasPromptContext(contextType: string): boolean {
    return !this.isLocal || Object.prototype.hasOwnProperty.call(this.promptSet.contexts, contextType);
  }
  // the transport of a conversation's steps
  public createStepClient(): IAIStepClient {
    if (this.isLocal) return new AILocalStepClient(this.promptSet, (prompt, request, signal) => this.onPrompt.send(this, prompt, request, signal));
    return new AIStepClient(this.serviceUrl);
  }
  // A Filter Control in Preview offers AI: the plugin is on, Preview is one of its tabs, and it has an AI server or
  // prompts with the filter context and an onPrompt handler.
  public isPreviewAIAvailable(): boolean {
    return !this.isPluginDisposed && this.enabled !== false && this.isTabAllowed("test") && this.isServiceAvailable() && this.hasPromptContext("filter");
  }
  // The Preview's survey gets a SurveyAIPlugin of the same AI server or prompts (the next Preview takes new options);
  // its steps go through this plugin's onRequestSending and onPrompt (contextType "filter").
  private attachToPreview(survey: SurveyModel): void {
    this.detachPreview();
    if (!this.serviceUrl && !this.isLocal) return;
    const plugin = new AIPreviewSurveyPlugin(survey, { serviceUrl: this.serviceUrl, prompts: this.pluginOptions.prompts }, this);
    plugin.onRequestSending.add((_, options) => this.onRequestSending.fire(this, options));
    plugin.onPrompt.add((_, options) => {
      this.onPrompt.send(this, options.prompt, options.request, options.signal)
        .then(answer => options.callback(answer), (e: Error) => options.callback({ error: e.message }));
    });
    this.previewPlugin = plugin;
  }
  private detachPreview(): void {
    if (!!this.previewPlugin)this.previewPlugin.dispose();
    this.previewPlugin = undefined;
  }
  // re-evaluates every AI button (after a change of a live definition, for example)
  public refresh(): void {
    this.visibilityVersion = this.visibilityVersion + 1;
  }
  public isTabAllowed(tab: string): boolean {
    const tabs = Array.isArray(this.pluginOptions.tabs) ? this.pluginOptions.tabs : aiDefaultTabs;
    return tabs.indexOf(tab) > -1 || tab === "test" && tabs.indexOf("preview") > -1;
  }
  public createTarget(entryPoint: AIEntryPoint, element?: Base, propertyName?: string, logicItem?: SurveyLogicItem): IAIContextTarget {
    const target: IAIContextTarget = { creator: this.creator, tab: this.creator.activeTab, entryPoint: entryPoint };
    if (!!element) target.element = element;
    if (!!propertyName) {
      target.propertyName = propertyName;
      if (!!element && typeof element.getType === "function") target.property = Serializer.findProperty(element.getType(), propertyName);
    }
    if (!!logicItem) target.logicItem = logicItem;
    return target;
  }
  // the first registered definition that fits the target (entry point, the definition's tabs, fits) among the
  // ones the contexts option allows; else the first of all (onContextButtonShowing may still show its button)
  public findContext(target: IAIContextTarget): IAIContextDefinition {
    if (this.isPluginDisposed || !target) return undefined;
    return this.contexts.find(target, def => this.isContextAllowed(def)) || this.contexts.find(target);
  }
  private isContextAllowed(def: IAIContextDefinition): boolean {
    const contexts = this.pluginOptions.contexts;
    if (contexts === false) return false;
    if (!Array.isArray(contexts)) return true;
    return contexts.indexOf(def.name) > -1 || contexts.indexOf(def.contextType) > -1;
  }
  // The visibility pipeline of every entry point: enabled -> serviceUrl or prompts -> contexts -> the prompts' context types -> tabs -> elements ->
  // properties -> the registry (entry points, tabs, fits) -> onContextButtonShowing.
  public isContextButtonVisible(target: IAIContextTarget): boolean {
    // read first: a change of the options or of the registry re-runs every computed visibility
    if (this.visibilityVersion < 0) return false;
    if (this.isPluginDisposed || !target || this.enabled === false || !this.isServiceAvailable()) return false;
    const def = this.findContext(target);
    if (!def || !this.hasPromptContext(def.contextType)) return false;
    const visible = this.passesOptions(target, def);
    if (this.onContextButtonShowing.isEmpty) return visible;
    const options: IAIContextButtonShowingEvent = {
      context: def, contextType: def.contextType, propertyKind: def.propertyKind, entryPoint: target.entryPoint, tab: target.tab,
      element: target.element, propertyName: target.propertyName, visible: visible
    };
    this.onContextButtonShowing.fire(this, options);
    return !!options.visible;
  }
  private passesOptions(target: IAIContextTarget, def: IAIContextDefinition): boolean {
    const opt = this.pluginOptions;
    if (!this.isContextAllowed(def)) return false;
    if (!this.isTabAllowed(target.tab)) return false;
    if (elementEntryPoints.indexOf(target.entryPoint) > -1 && !!target.element && opt.elements !== undefined) {
      if (!this.isElementAllowed(target.element)) return false;
    }
    if (propertyEntryPoints.indexOf(target.entryPoint) > -1 && !!target.element && !!target.propertyName && opt.properties !== undefined) {
      if (!this.isPropertyAllowed(target.element, target.propertyName)) return false;
    }
    return true;
  }
  private isElementAllowed(element: Base): boolean {
    const elements = this.pluginOptions.elements;
    if (typeof elements === "function") return !!elements(element);
    if (!Array.isArray(elements)) return true;
    const type = element instanceof SurveyModel ? "survey" : element.getType();
    return elements.some(name => name === type || Serializer.isDescendantOf(type, name));
  }
  private isPropertyAllowed(obj: Base, propertyName: string): boolean {
    const properties = this.pluginOptions.properties;
    if (typeof properties === "function") return !!properties(obj, propertyName);
    if (!properties) return true;
    const type = obj instanceof SurveyModel ? "survey" : obj.getType();
    return Object.keys(properties).some(className => (className === type || Serializer.isDescendantOf(type, className)) &&
      Array.isArray(properties[className]) && properties[className].indexOf(propertyName) > -1);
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
      action.dispose();
    });
  }
  public dispose(): void {
    if (this.isPluginDisposed) return;
    this.isPluginDisposed = true;
    const creator = this.creator;
    this.unsubscribers.forEach(u => u());
    this.unsubscribers = [];
    this.detachPreview();
    const panels = creator.layoutPanels;
    for (let i = panels.length - 1; i >= 0; i--) {
      if (panels[i].model === this.panel) panels.splice(i, 1);
    }
    const isRegistered = creator.getPlugin(aiPluginName, false) === <any>this;
    // creator.removePlugin unregisters before it calls dispose: compare the provider itself
    if (creator.expressionAssistantProvider === this.provider) creator.expressionAssistantProvider = undefined;
    // buttons built before dispose (an open property grid, adorners) hide at once; adorners drop the action
    this.refresh();
    creator.refreshElementActions();
    if (isRegistered) creator.removePlugin(aiPluginName);
    if (!!this.panel)this.panel.dispose();
    this.panel = undefined;
    this.contexts.onChanged = undefined;
    this.onPrompt.onCallbacksChanged = undefined;
    this.onPrompt.clear();
    this.onRequestSending.clear();
    this.onRequestRestrictions.clear();
    this.onChatOpening.clear();
    this.onContextButtonShowing.clear();
    super.dispose();
  }
}

// The SurveyAIPlugin of the Preview's survey: it offers AI while the creator's plugin does, so its forwarding onPrompt
// handler shows no AI button the creator's own onPrompt cannot serve.
class AIPreviewSurveyPlugin extends SurveyAIPlugin {
  constructor(survey: SurveyModel, options: ISurveyAIPluginOptions, private owner: CreatorAIPlugin) {
    super(survey, options);
  }
  public isFilterAIAvailable(): boolean {
    return super.isFilterAIAvailable() && this.owner.isPreviewAIAvailable();
  }
}

export function getCreatorAIPlugin(creator: SurveyCreatorModel): CreatorAIPlugin {
  return <any>creator.getPlugin(aiPluginName, false);
}
