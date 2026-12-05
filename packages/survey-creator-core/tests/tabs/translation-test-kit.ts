import { ItemValue, QuestionDropdownModel, settings as surveySettings } from "survey-core";
import { Translation, TranslationBase } from "../../src/components/tabs/translation";
import { TranslationSideBySide, getTranslationLocaleProgress } from "../../src/components/tabs/translation-side-by-side";
import { TabTranslationPlugin } from "../../src/components/tabs/translation-plugin";
import { CreatorTester } from "../creator-tester";

// The unit-test toolkit of the translation tab: the creators of each mode, the plugin and model
// getters, the side panel, a stand-in for settings.showDialog, the confirm dialog's texts, a blur of
// an inline string editor and a ResizeObserver stand-in. The strings table lookups are in
// translation-table-helper.ts, re-exported here, so a test imports one module.
export * from "./translation-table-helper";

// The creator options of each mode. "sideBySide form" is the side-by-side mode's default view.
export const translationModeOptions = {
  "multipleLanguages": {},
  "sideBySide form": { translationMode: "sideBySide" },
  "sideBySide grid": { translationMode: "sideBySide", translationSideBySideView: "grid" }
};
export type TranslationTestMode = keyof typeof translationModeOptions;

// A creator with the translation tab active over a copy of the JSON (the survey takes ownership of
// the loaded object, so a copy keeps the tests independent). beforeActivate runs before the JSON is
// loaded: the handlers of the events the designer survey or the tab raise go there.
export function createTranslationCreator(options: any = {}, json: any = {}, beforeActivate?: (creator: CreatorTester) => void): CreatorTester {
  const creator = new CreatorTester(Object.assign({ showTranslationTab: true }, options));
  if (!!beforeActivate) beforeActivate(creator);
  creator.JSON = JSON.parse(JSON.stringify(json));
  creator.activeTab = "translation";
  return creator;
}
export function createTranslationCreatorInMode(mode: TranslationTestMode, json: any, beforeActivate?: (creator: CreatorTester) => void): CreatorTester {
  return createTranslationCreator(translationModeOptions[mode], json, beforeActivate);
}
export function createMultipleLanguagesCreator(json: any, beforeActivate?: (creator: CreatorTester) => void): CreatorTester {
  return createTranslationCreatorInMode("multipleLanguages", json, beforeActivate);
}
export function createSideBySideFormCreator(json: any, beforeActivate?: (creator: CreatorTester) => void): CreatorTester {
  return createTranslationCreatorInMode("sideBySide form", json, beforeActivate);
}
export function createSideBySideGridCreator(json: any, beforeActivate?: (creator: CreatorTester) => void): CreatorTester {
  return createTranslationCreatorInMode("sideBySide grid", json, beforeActivate);
}

export function getTranslationPlugin(creator: CreatorTester): TabTranslationPlugin {
  return <TabTranslationPlugin>creator.getPlugin("translation");
}
export function getTranslationModel(creator: CreatorTester): TranslationBase {
  return getTranslationPlugin(creator).model;
}
export function getMultipleLanguagesModel(creator: CreatorTester): Translation {
  return <Translation>getTranslationModel(creator);
}
export function getSideBySideModel(creator: CreatorTester): TranslationSideBySide {
  return <TranslationSideBySide>getTranslationModel(creator);
}

// The side panel of the side-by-side mode: the settings survey's questions, the progress text and
// the buttons (the footer actions of its panels), by id.
export function getSettingsQuestion(creator: CreatorTester, name: string): QuestionDropdownModel {
  return <QuestionDropdownModel>getSideBySideModel(creator).settingsSurvey.getQuestionByName(name);
}
export function getProgressText(creator: CreatorTester): string {
  return (<any>getSettingsQuestion(creator, "translationProgress")).html;
}
export function getSettingsAction(creator: CreatorTester, id: string): any {
  return getSideBySideModel(creator).getSettingsAction(id);
}
// The share of the survey translated into a language, as the target dropdown list shows it:
// absent for a language nothing is translated into.
export function getTargetProgress(creator: CreatorTester, locale: string): string {
  const choice = getSettingsQuestion(creator, "targetLocale").choices.filter((item: ItemValue) => item.value === locale)[0];
  return !!choice ? getTranslationLocaleProgress(choice) : undefined;
}

// A stand-in for what settings.showDialog returns: the options it was given, survey-core's footer
// actions (by default [cancel, apply]; a custom dialog's own list otherwise) and a model whose hide()
// reports back through onHide.
export interface IFakeDialog {
  options: any;
  locale: string;
  footerToolbar: { actions: Array<any>, getActionById: (id: string) => any };
  model: { hide: () => void, focusFirstInputSelector?: string };
}
export const defaultDialogActions: Array<{ id: string, title: string }> = [{ id: "cancel", title: "Cancel" }, { id: "apply", title: "Apply" }];
function createFakeDialog(options: any, actionList: Array<{ id: string, title: string }>): IFakeDialog {
  const actions = actionList.map(action => Object.assign({}, action));
  return {
    options: options,
    locale: "",
    footerToolbar: { actions: actions, getActionById: (id: string): any => actions.filter(action => action.id === id)[0] },
    model: { hide: (): void => { if (!!options.onHide) options.onHide(); } }
  };
}
// Replaces settings.showDialog while fn runs: every dialog shown is recorded, in order. The original
// is restored afterwards, also when fn throws.
export function withFakeDialog(fn: (dialogs: Array<IFakeDialog>) => void, actions: Array<{ id: string, title: string }> = defaultDialogActions): void {
  const origin = surveySettings.showDialog;
  const dialogs: Array<IFakeDialog> = [];
  surveySettings.showDialog = (options: any): any => {
    const dialog = createFakeDialog(options, actions);
    dialogs.push(dialog);
    return dialog;
  };
  try {
    fn(dialogs);
  } finally {
    surveySettings.showDialog = origin;
  }
}

// The texts of a showConfirmDialog alert (src/utils/confirm-dialog.ts): the icon, then the title and
// the message, found by their component and class.
export interface IConfirmDialogContent { iconName: string, iconClass: string, title: string, message: string }
export function getConfirmDialogContent(dialog: IFakeDialog): IConfirmDialogContent {
  const fail = (what: string): never => {
    throw new Error("getConfirmDialogContent: the confirm dialog has no " + what + "; its layout in src/utils/confirm-dialog.ts has changed.");
  };
  const content = !!dialog.options.data && dialog.options.data.model;
  const elements: Array<any> = !!content && Array.isArray(content.elements) ? content.elements : fail("content container");
  const icon = elements.filter(el => el.componentName === "sv-svg-icon")[0] || fail("sv-svg-icon element");
  const container = elements.filter(el => el.componentName === "svc-component-container")[0] || fail("title container");
  const texts: Array<any> = container.componentData.model.elements;
  const getText = (textClass: string): string => {
    const text = texts.filter(el => !!el.componentData && el.componentData.textClass === textClass)[0] || fail("\"" + textClass + "\" text");
    return text.componentData.locStr.textOrHtml;
  };
  return {
    iconName: icon.componentData.iconName,
    iconClass: icon.componentData.className,
    title: getText("svc-creator-confirm-dialog__title"),
    message: getText("svc-creator-confirm-dialog__message")
  };
}

// Leaves an inline string editor (StringEditorViewModelBase) with the text typed into it.
export function blurWith(editor: { onBlur: (event: any) => void }, text: string): void {
  editor.onBlur({ target: { innerText: text, textContent: text, innerHTML: text } });
}

// jsdom has no ResizeObserver: a stand-in that records what is observed, installed as a global while
// fn runs (vi.stubGlobal) and removed afterwards.
export interface IResizeObserverLog { instances: number, observed: Array<HTMLElement>, unobserved: Array<HTMLElement>, disconnected: number }
export function withFakeResizeObserver(fn: (log: IResizeObserverLog) => void): void {
  const log: IResizeObserverLog = { instances: 0, observed: [], unobserved: [], disconnected: 0 };
  class FakeResizeObserver {
    constructor(public callback: () => void) { log.instances++; }
    observe(node: HTMLElement): void { log.observed.push(node); }
    unobserve(node: HTMLElement): void { log.unobserved.push(node); }
    disconnect(): void { log.disconnected++; }
  }
  vi.stubGlobal("ResizeObserver", FakeResizeObserver);
  try {
    fn(log);
  } finally {
    vi.unstubAllGlobals();
  }
}
