import { FilterEditorHolder, FilterPreset, IAction, IDialogOptions, Question, filterPresetDialogComponentName, settings, surveyLocalization } from "survey-core";
import { ISurveyCreatorOptions } from "../creator-settings";
import { editorLocalization, getLocString } from "../editorLocalization";

// The Filter Control as the dialog below reads it: survey-core's QuestionFilterModel.
interface IFilterPresetDialogControl {
  cssClasses: any;
  getAllFieldKeys(): Array<string>;
  createDesignPresetDialog(presetName: string): any;
}

// survey-core's Edit Preset dialog (sv-filter-preset-dialog) on an authored preset, in Creator's popup:
// the author picks the fields and their conditions instead of typing the expression. The dialog writes
// the preset itself on Apply (createDesignPresetDialog); Creator makes that one undo step.
export function showFilterPresetDialog(preset: FilterPreset, options: ISurveyCreatorOptions): void {
  const control = <IFilterPresetDialogControl><any>preset.presetOwner;
  if (!control || !settings.showDialog) return;
  const prevLocale = surveyLocalization.currentLocale;
  surveyLocalization.currentLocale = editorLocalization.locale;
  try {
    const dialog = control.createDesignPresetDialog(preset.name);
    if (!dialog) return;
    const holder = new FilterEditorHolder();
    holder.cssClasses = control.cssClasses;
    holder.presetDialog = dialog;
    const popup = settings.showDialog(<IDialogOptions>{
      componentName: filterPresetDialogComponentName,
      data: { holder: holder },
      onApply: (): boolean => {
        options.startUndoRedoTransaction("filterPresetDialog");
        try {
          return dialog.apply();
        } finally {
          options.stopUndoRedoTransaction();
        }
      },
      onCancel: (): void => { },
      onHide: (): void => {
        holder.dispose();
        dialog.dispose();
      },
      title: dialog.title,
      cssClass: "svc-property-editor svc-creator-popup",
      displayMode: options.isMobileView ? "overlay" : "popup"
    }, options.rootElement);
    dialog.onEnterKey = (): void => { popup.apply(); };
  } finally {
    surveyLocalization.currentLocale = prevLocale;
  }
}

// The button in the title of a preset's expression that opens the dialog: disabled while the control has
// no fields to filter by (no target question, no fields) and while the grid is read-only.
export function createFilterPresetDialogAction(preset: FilterPreset, question: Question, options: ISurveyCreatorOptions): IAction {
  const control = <IFilterPresetDialogControl><any>preset.presetOwner;
  if (!control) return undefined;
  return {
    id: "property-grid-filter-preset-dialog",
    iconName: "icon-wizard",
    iconSize: "auto",
    title: getLocString("pe.edit"),
    showTitle: false,
    enabled: !question.isReadOnly && control.getAllFieldKeys().length > 0,
    action: (): void => { showFilterPresetDialog(preset, options); }
  };
}
