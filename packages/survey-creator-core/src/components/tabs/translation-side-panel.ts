import { Action, IAction, IActionAppearance, PanelModel, Question, QuestionHtmlModel, SurveyModel } from "survey-core";
import { editorLocalization } from "../../editorLocalization";

// Internal helpers of the Translation tab's side panel (the settings survey) and of its CSV commands.
// The entry does not re-export this module: nothing here is public API.

// The side panel of the Translation tab renders its buttons as the footer actions of a panel: a panel
// is the one survey element that renders a row of actions as buttons. It needs a visible element to be
// shown, which is the html question with the text above its buttons.
// The "Actions" group with the CSV buttons is the same in both modes (see TranslationBase.setupCsvActionsPanel).
export const translationActionsPanelName = "translationActions";
export const translationActionsCaptionName = "translationActionsCaption";
export function getTranslationActionsPanelJSON(): any {
  return {
    type: "panel",
    name: translationActionsPanelName,
    // An html question has no title, so the caption is its text.
    elements: [{ type: "html", name: translationActionsCaptionName }]
  };
}
// The look of the side panel buttons: survey-core's medium actions (48px high), stretched to the
// panel width by translation.scss.
export function getTranslationPanelButtonAppearance(style: "brand" | "neutral", mode: "primary" | "secondary"): IActionAppearance {
  return { style: style, mode: mode, size: "medium" };
}
// A side panel button. The title is assigned from editorLocalization, which keeps it in the creator UI locale.
export function createTranslationPanelButton(id: string, titleName: string, appearance: IActionAppearance,
  action: () => void, iconName?: string): Action {
  return new Action({
    id: id,
    title: editorLocalization.getString(titleName),
    iconName: iconName,
    iconSize: "auto",
    appearance: appearance,
    action: action
  });
}
// Turns a settings survey panel into a group of stacked buttons. The texts of its html questions
// are creator strings, shown as they are (the settings survey does not process them).
export function setupTranslationButtonsPanel(survey: SurveyModel, panelName: string, getActions: () => Array<Action>): void {
  const panel = <PanelModel>survey.getPanelByName(panelName);
  if (!panel) return;
  panel.questions.forEach((question: Question) => {
    if (question instanceof QuestionHtmlModel) question.ignoreHtmlProgressing = true;
  });
  // The buttons are stacked by translation.scss: an adaptive container would measure them as a
  // row and move the ones that do not fit into its "more" menu.
  panel.allowAdaptiveActions = false;
  panel.onGetFooterActionsCallback = getActions;
  panel.onGetFooterToolbarCssCallback = (): string => "st-language-settings__buttons";
  survey.onUpdatePanelCssClasses.add((_, options) => {
    if (options.panel.name === panelName) {
      options.cssClasses.panel.container += " st-language-settings__group";
    }
  });
}

export interface ITranslationCsvActionInfo {
  id: string;
  titleName: string;
  iconName: string;
}
// The CSV import and download commands in their two places. Each place keeps its own ids, texts and
// icons: the ids are public (the side panel ones replace the removed toolbar actions, the dialog ones
// stay), and a VRT snapshot shows the dialog's (translation-auto-translate-popup*.png).
export const translationCsvActions = {
  // The "Actions" group of the side panel, both modes.
  sidePanel: {
    import: <ITranslationCsvActionInfo>{ id: "svc-translation-import-csv", titleName: "ed.translationImportFromSCVButton", iconName: "icon-import-24x24" },
    download: <ITranslationCsvActionInfo>{ id: "svc-translation-download-csv", titleName: "ed.translationDownloadCSV", iconName: "icon-download-24x24" }
  },
  // The navigation bar of the multiple-languages machine-translation dialog.
  dialog: {
    import: <ITranslationCsvActionInfo>{ id: "svc-translation-import", titleName: "ed.translationImportFromSCVButton", iconName: "icon-load" },
    export: <ITranslationCsvActionInfo>{ id: "svc-translation-export", titleName: "ed.translationExportToSCVButton", iconName: "icon-download" }
  }
};
// The one factory of the CSV commands. The two kinds keep their own title mechanism, like the other
// buttons and items of their place:
// - With an appearance: a side panel button (see createTranslationPanelButton), no tooltip.
// - Without: an item of the dialog's navigation bar, which gives its items their look
//   (createStringsHeaderNavigationBar). Its title is also its tooltip, both resolved by name. itemData
//   goes into the constructor data: survey-core reuses that data (Action.innerItem) for the copy an
//   adaptive bar shows in its "more" menu.
export function createTranslationCsvAction(info: ITranslationCsvActionInfo, action: () => void, appearance?: IActionAppearance,
  itemData?: Partial<IAction>): Action {
  if (!!appearance) return createTranslationPanelButton(info.id, info.titleName, appearance, action, info.iconName);
  return new Action({
    id: info.id,
    iconName: info.iconName,
    iconSize: "auto",
    locTitleName: info.titleName,
    locTooltipName: info.titleName,
    component: "sv-action-bar-item",
    action: action,
    ...itemData
  });
}
